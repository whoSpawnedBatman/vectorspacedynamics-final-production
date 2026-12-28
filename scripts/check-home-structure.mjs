import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url));
const baseUrl = process.argv[2] ?? 'http://127.0.0.1:3077/';
const origin = new URL(baseUrl).origin;
const reference = join(process.cwd(), 'tests/fixtures/2026-12-12T16-14-21-411Z');
const output = join(process.cwd(), 'artifacts/migration-structure');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--in-process-gpu', '--disable-gpu'] });

const names = ['home-title', 'point-of-view', 'capabilities-title', 'partners-title', 'selected-work', 'research-direction', 'project-enquiry'];
const probes = [
  ['.nav-inner', 'navbar-container-contained', ['width']],
  ['.hero h1', 'heading-style-h1', ['fontSize', 'lineHeight', 'textAlign', 'maxWidth']],
  ['.hero-actions', 'button-group row-center', ['rowGap', 'columnGap', 'flexDirection', 'flexWrap']],
  ['.viewpoint', 'grid-content-block-2', ['width', 'columns', 'rowGap', 'columnGap']],
  ['.capability-grid', 'bento-row-1-1-tiled-last', ['width', 'columns', 'rowGap', 'columnGap']],
  ['.capability-card--lead .card-content', 'card-content-large', ['paddingTop', 'paddingLeft']],
  ['.project-grid', 'grid-column-3', ['width', 'columns', 'rowGap', 'columnGap']],
  ['.research', 'grid-column-2', ['width', 'columns', 'rowGap', 'columnGap']],
  ['.research-image', 'media-wrapper media-large media-container-border container-border-off media-fill', ['width', 'height']],
  ['.enquiry', 'grid-column-2', ['width', 'columns', 'rowGap', 'columnGap'], 1],
  ['.footer-groups', 'footer-menu-column-group', ['width', 'columns', 'rowGap', 'columnGap']],
];

function getValues(style, box) {
  return {
    width: box.width, height: box.height, fontSize: style.fontSize, lineHeight: style.lineHeight,
    textAlign: style.textAlign, maxWidth: style.maxWidth, rowGap: style.rowGap, columnGap: style.columnGap,
    columns: style.gridTemplateColumns === 'none' ? 0 : style.gridTemplateColumns.trim().split(/\s+/).filter(track => track !== '0px').length,
    paddingTop: style.paddingTop, paddingLeft: style.paddingLeft, paddingBottom: style.paddingBottom,
    flexDirection: style.flexDirection, flexWrap: style.flexWrap,
  };
}

function inspect(selector) {
  const el = document.querySelector(selector);
  if (!el) throw new Error('Missing element: ' + selector);
  const style = getComputedStyle(el);
  const box = el.getBoundingClientRect();
  return {
    width: box.width, height: box.height, fontSize: style.fontSize, lineHeight: style.lineHeight,
    textAlign: style.textAlign, maxWidth: style.maxWidth, rowGap: style.rowGap, columnGap: style.columnGap,
    columns: style.gridTemplateColumns === 'none' ? 0 : style.gridTemplateColumns.trim().split(/\s+/).filter(track => track !== '0px').length,
    paddingTop: style.paddingTop, paddingLeft: style.paddingLeft, paddingBottom: style.paddingBottom,
    flexDirection: style.flexDirection, flexWrap: style.flexWrap,
    x: box.x, y: box.y,
  };
}

const result = {};
try {
  for (const viewport of ['desktop', 'tablet', 'mobile']) {
    const m = JSON.parse(await readFile(join(reference, 'home', viewport, 'measurements.json'), 'utf8'));
    const { width, height } = m.viewport;
    const page = await browser.newPage({ viewport: { width, height } });
    await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const response = await page.goto(baseUrl, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    const read = selector => page.evaluate(inspect, selector);
    const records = [];
    function compare(description, keys, actual, expected) {
      for (const key of keys) {
        const a = actual[key], e = expected[key];
        const match = typeof e === 'number' ? Math.abs(a - e) < 1 : a === e;
        records.push({ description, field: key, expected: e, actual: a, match });
      }
    }
    const source = node => {
      const style = m.styles[node.style];
      const css = Object.fromEntries(Object.entries(style).map(([key, value]) =>
        [key.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), value]));
      return getValues(css, node.box);
    };
    const sectionNodes = m.nodes.filter(n => n.tag === 'section');
    assert.equal(await page.locator('main > section').count(), names.length);
    const localOrder = await page.locator('main > section').evaluateAll(nodes =>
      nodes.map(n => n.getAttribute('aria-labelledby')));
    assert.deepEqual(localOrder, names);
    for (const [i, id] of names.entries()) {
      compare(id, ['width', 'paddingTop', 'paddingBottom', 'paddingLeft'],
        await read('main > section:nth-child(' + (i + 1) + ')'), source(sectionNodes[i]));
    }
    compare('viewport hero', ['height'], await read('.hero'), source(sectionNodes[0]));
    compare('nav height', ['height'], await read('.nav-inner'), source(m.nodes.find(n => n.tag === 'nav')));
    for (const [selector, classes, keys, index = 0] of probes) {
      const candidates = m.nodes.filter(n => n.box.width && (n.classes === classes || n.classes?.includes(classes)));
      const node = selector === '.research-image' ? candidates.find(n => n.box.width === n.box.height) : candidates[index];
      assert.ok(node, 'Missing reference for ' + selector);
      compare(selector, keys, await read(selector), source(node));
    }
    if (viewport !== 'desktop') {
      const trigger = '.menu-toggle';
      compare('menu trigger', ['width', 'height'], await read(trigger), source(m.nodes.find(n => n.classes === 'nav-menu-button')));
      for (const [index, part] of ['top', 'middle', 'bottom'].entries()) {
        const expected = m.nodes.find(n => n.classes === 'nav-menu-icon-' + part).box;
        compare('menu icon ' + part, ['x', 'y', 'width', 'height'], await read(trigger + ' span:nth-child(' + (index + 1) + ')'),
          { ...expected, x: expected.viewportX, y: expected.viewportY });
      }
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
    }
    const menu = page.getByRole('button', { name: 'Capabilities' });
    await menu.focus();
    await menu.press('Enter');
    const link = page.getByRole('link', { name: /AI and Automation/ });
    assert.equal(await link.isVisible(), true);
    await page.keyboard.press('Escape');
    assert.equal(await link.isVisible(), false);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    result[viewport] = { checks: records.length, mismatches: records.filter(x => !x.match), measurements: records };
    await page.close();
  }
} finally {
  await browser.close();
  await writeFile(join(output, 'homepage.json'), JSON.stringify(result, null, 2) + '\n');
}
const failures = Object.values(result).flatMap(v => v.mismatches);
console.log(JSON.stringify({ results: Object.fromEntries(Object.entries(result).map(([k, v]) => [k, v.checks])), failures }, null, 2));
assert.equal(failures.length, 0, 'Homepage structural checks did not pass');
