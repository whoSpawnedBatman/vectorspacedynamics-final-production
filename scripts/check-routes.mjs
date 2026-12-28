import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url));
const source = join(process.cwd(), 'tests/fixtures');
const capture = join(source, '2026-12-12T16-14-21-411Z');
const output = join(process.cwd(), 'artifacts/migration-structure');
const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:3077').origin;
const { routes } = JSON.parse(await readFile(join(source, 'routes.json'), 'utf8'));
const knownRoutes = new Set(routes.map(route => route.path));
await mkdir(output, { recursive: true });

const gridMap = [
  ['.viewpoint', 'grid-content-block-2'],
  ['.capability-grid', 'bento-row-1-1-tiled-last'],
  ['.project-grid', 'grid-column-3'],
  ['.research', 'grid-column-2'],
  ['.enquiry', 'grid-column-2'],
  ['.feature-list--two', 'grid-column-2'],
  ['.feature-list--three', 'grid-column-3'],
  ['.feature-list--cards', 'grid-column-card-2'],
  ['.feature-list--ruled', 'grid-column-1 list-divider'],
  ['.illustrated-list', 'grid-column-1 list-divider'],
  ['.process-list--four', 'timeline-list-4'],
  ['.process-list:not(.process-list--four)', 'timeline-list-3'],
  ['.partner-marks--grid', 'grid-column-card-4'],
];
const columns = value => value === 'none' ? 0 : value.split(/\s+/).filter(track => track !== '0px').length;
const basename = path => path === '/' ? 'home' : path.slice(1).replaceAll('/', '--');
const browser = await chromium.launch({ channel: 'chrome', args: ['--in-process-gpu', '--disable-gpu'] });
const result = [];
const errors = [];

function record(checks, label, expected, actual) {
  const match = typeof expected === 'number' ? Math.abs(expected - actual) < 1 : expected === actual;
  checks.push({ label, expected, actual, match });
}

try {
  for (const viewport of ['desktop', 'tablet', 'mobile']) {
    for (const route of routes) {
      const name = basename(route.path);
      const sourceView = JSON.parse(await readFile(join(capture, name, viewport, 'measurements.json'), 'utf8'));
      const size = { width: sourceView.viewport.width, height: sourceView.viewport.height };
      const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
      await page.route('**/*', request => new URL(request.request().url()).origin === origin
        ? request.continue() : request.abort());
      try {
        const response = await page.goto(origin + route.path, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200, route.path);
        await page.locator('main > section').first().waitFor();
        const actual = await page.evaluate(async selectors => {
          for (const image of document.images) image.loading = 'eager';
          await Promise.race([
            Promise.allSettled([...document.images].map(image => image.decode())),
            new Promise(resolve => setTimeout(resolve, 5000)),
          ]);
          function sample(el) {
            const box = el.getBoundingClientRect();
            const css = getComputedStyle(el);
            const keys = ['width', 'background-color', 'padding-top', 'padding-bottom', 'padding-left',
              'grid-template-columns', 'column-gap', 'row-gap', 'font-size', 'font-weight', 'line-height', 'text-align'];
            return { y: box.y + scrollY, height: box.height, width: box.width, x: box.x, tag: el.tagName,
              css: Object.fromEntries(keys.map(key => [key, css.getPropertyValue(key)])) };
          }
          return {
            title: document.title,
            mainHeadingCount: document.querySelectorAll('main h1').length,
            overflowing: document.documentElement.scrollWidth > innerWidth,
            nav: sample(document.querySelector('header nav')),
            footer: sample(document.querySelector('footer')),
            internalLinks: [...document.links].filter(a =>
              a.origin === location.origin && a.pathname && a.getAttribute('href') !== '#').map(a => a.pathname),
            localPhotographs: [...document.querySelectorAll('main img[src$=".jpg"]')].map(img => ({
              src: img.getAttribute('src'), available: img.naturalWidth > 0,
            })),
            sections: [...document.querySelectorAll('main > section')].map(section => ({
              box: sample(section),
              heading: sample(section.querySelector('h1,h2')),
              headingText: section.querySelector('h1,h2').textContent.trim(),
              container: sample(section.querySelector('.site-container')),
              grids: selectors.flatMap(selector => [...section.querySelectorAll(selector)].map(el => ({
                selector, dimensions: sample(el),
              }))),
              mediaRows: [...section.querySelectorAll('.illustrated-row,.research')].map(el => {
                const image = sample(el.querySelector('img'));
                const text = sample(el.querySelector('h2,h3'));
                return image.y + image.height <= text.y + 1 ? 'image-first' :
                  image.x < text.x ? 'image-left' : 'image-right';
              }),
            })),
          };
        }, gridMap.map(([selector]) => selector));
        const checks = [];
        record(checks, 'one semantic H1', 1, actual.mainHeadingCount);
        record(checks, 'horizontal overflow', false, actual.overflowing);
        record(checks, 'local photography', true, actual.localPhotographs.every(asset => asset.available));
        record(checks, 'internal route targets', true, actual.internalLinks.every(path => knownRoutes.has(path)));

        const sourceSection = sourceView.nodes.filter(node => node.tag === 'section');
        record(checks, 'number of sections', sourceSection.length, actual.sections.length);
        const sectionChecks = [];
        for (const [i, expected] of sourceSection.entries()) {
          const rendered = actual.sections[i];
          if (!rendered) continue;
          const children = new Set([expected.id]);
          const descendants = sourceView.nodes.filter(node => {
            if (!children.has(node.parent)) return false;
            children.add(node.id);
            return true;
          });
          const css = sourceView.styles[expected.style];
          for (const key of ['background-color', 'padding-top', 'padding-bottom', 'padding-left']) {
            record(checks, 'section ' + (i + 1) + ' ' + key, css[key], rendered.box.css[key]);
          }
          const container = descendants.find(node => node.classes?.split(/\s+/).includes('container'));
          if (container) record(checks, 'section ' + (i + 1) + ' content width', container.box.width, rendered.container.width);
          const heading = descendants.find(node => ['h1', 'h2'].includes(node.tag));
          if (heading) {
            const headingCss = sourceView.styles[heading.style];
            for (const key of ['font-size', 'line-height', 'font-weight', 'text-align']) {
              record(checks, 'section ' + (i + 1) + ' heading ' + key, headingCss[key], rendered.heading.css[key]);
            }
          }
          if (expected.classes?.includes('section-100vh')) {
            record(checks, 'viewport hero min height', expected.box.height, rendered.box.height);
          }
          for (const { selector, dimensions } of rendered.grids) {
            const [, sourceClass] = gridMap.find(([candidate]) => candidate === selector);
            const grid = descendants.find(node => node.classes?.includes(sourceClass) && node.box.width > 0);
            if (!grid) throw new Error('No matching source grid for ' + selector);
            const gridCss = sourceView.styles[grid.style];
            record(checks, selector + ' columns', columns(gridCss['grid-template-columns']), columns(dimensions.css['grid-template-columns']));
            record(checks, selector + ' width', grid.box.width, dimensions.width);
          }
          const rows = descendants.filter(node => node.classes?.startsWith('media-row ') ||
            (node.classes === 'grid-column-2' && descendants.some(child => child.classes?.startsWith('media-column-stack-last'))));
          for (const [index, row] of rows.entries()) {
            if (!rendered.mediaRows.length) break;
            const image = descendants.find(n => n.id > row.id && n.tag === 'img' && n.box.width);
            const text = descendants.find(n => n.id > row.id && ['h2', 'h3'].includes(n.tag));
            if (!image || !text) continue;
            const order = image.box.documentY + image.box.height <= text.box.documentY + 1 ? 'image-first'
              : image.box.documentX < text.box.documentX ? 'image-left' : 'image-right';
            // The research split places the copy above its image on narrow screens.
            const expectedOrder = viewport !== 'desktop' && row.classes === 'grid-column-2' ? 'image-right' : order;
            record(checks, 'section ' + (i + 1) + ' image ' + (index + 1) + ' order', expectedOrder, rendered.mediaRows[index]);
          }
          sectionChecks.push({ heading: rendered.headingText, sourceHeight: expected.box.height,
            implementationHeight: rendered.box.height, heightDelta: Number((rendered.box.height - expected.box.height).toFixed(2)) });
        }
        const nav = sourceView.nodes.find(node => node.tag === 'nav');
        const footer = sourceView.nodes.find(node => node.tag === 'footer');
        record(checks, 'nav height', nav.box.height, actual.nav.height);
        record(checks, 'footer spacing', sourceView.styles[footer.style]['padding-top'], actual.footer.css['padding-top']);
        const screenshots = join(output, viewport);
        await mkdir(screenshots, { recursive: true });
        await page.screenshot({ path: join(screenshots, name + '.png'), fullPage: true, scale: 'css', animations: 'disabled' });
        if (route.path.endsWith('erp-and-crm')) {
          const summary = page.locator('.faq-list summary').first();
          await summary.focus();
          await summary.press('Enter');
          record(checks, 'FAQ keyboard expansion', true, await summary.locator('..').evaluate(details => details.open));
          await summary.press('Enter');
        }
        result.push({ route: route.path, viewport, checks: checks.length, mismatches: checks.filter(check => !check.match),
          sections: sectionChecks, screenshot: viewport + '/' + name + '.png' });
        console.log(viewport, route.path, checks.filter(check => !check.match).length + ' differences');
      } catch (error) {
        errors.push({ route: route.path, viewport, message: String(error) });
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
  await writeFile(join(output, 'routes.json'), JSON.stringify({ result, errors }, null, 2) + '\n');
}
const discrepancies = result.reduce((sum, page) => sum + page.mismatches.length, 0);
console.log({ completed: result.length, errors: errors.length, discrepancies });
if (errors.length || discrepancies || result.length !== routes.length * 3) process.exitCode = 1;
