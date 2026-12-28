import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright';
import sharp from 'sharp';

const { values } = parseArgs({ options: {
  url: { type: 'string', default: 'http://127.0.0.1:3077/' },
  offline: { type: 'boolean' },
  'software-rendering': { type: 'boolean' },
} });
const workspace = fileURLToPath(new URL('../../', import.meta.url));
const source = join(process.cwd(), 'tests/fixtures/2026-12-12T16-14-21-411Z/home');
const target = join(process.cwd(), 'artifacts/homepage-verification');
await mkdir(target, { recursive: true });
const report = {
  reference: '2026-12-12T16-14-21-411Z',
  externalNetworkDisabled: Boolean(values.offline),
  pixelThreshold: 16,
  results: {},
};

async function pixelComparison(originalPath, actualPath, directory) {
  const decode = file => sharp(file).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const [original, actual] = await Promise.all([decode(originalPath), decode(actualPath)]);
  const width = Math.max(original.info.width, actual.info.width);
  const height = Math.max(original.info.height, actual.info.height);
  const delta = Buffer.alloc(width * height * 3);
  let exact = 0;
  let aboveThreshold = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 3;
      const a = (y * original.info.width + x) * 3;
      const b = (y * actual.info.width + x) * 3;
      const missing = x >= original.info.width || x >= actual.info.width
        || y >= original.info.height || y >= actual.info.height;
      const distance = missing ? 255 : Math.max(
        Math.abs(original.data[a] - actual.data[b]),
        Math.abs(original.data[a + 1] - actual.data[b + 1]),
        Math.abs(original.data[a + 2] - actual.data[b + 2]),
      );
      if (distance === 0) exact++;
      if (distance > report.pixelThreshold) {
        aboveThreshold++;
        delta[i] = 255;
        delta[i + 1] = missing ? 166 : 40;
        delta[i + 2] = missing ? 0 : 45;
      } else {
        const gray = 205 + Math.round((original.data[a] + original.data[a + 1] + original.data[a + 2]) / 16);
        delta[i] = gray;
        delta[i + 1] = gray;
        delta[i + 2] = gray;
      }
    }
  }
  await Promise.all([
    sharp(delta, { raw: { width, height, channels: 3 } }).png().toFile(join(directory, 'pixel-diff.png')),
    sharp({ create: { width: original.info.width + 12 + actual.info.width, height, channels: 3, background: '#eeeeee' } })
      .composite([{ input: originalPath, left: 0, top: 0 }, { input: actualPath, left: original.info.width + 12, top: 0 }])
      .png().toFile(join(directory, 'side-by-side.png')),
  ]);
  return {
    reference: { width: original.info.width, height: original.info.height },
    implementation: { width: actual.info.width, height: actual.info.height },
    exactMatchPercent: Number((exact * 100 / (width * height)).toFixed(2)),
    overThresholdPercent: Number((aboveThreshold * 100 / (width * height)).toFixed(2)),
  };
}

const browser = await chromium.launch({
  channel: 'chrome',
  args: values['software-rendering'] ? ['--in-process-gpu', '--disable-gpu'] : [],
});
try {
  for (const name of ['desktop', 'tablet', 'mobile']) {
    const directory = join(target, name);
    await mkdir(directory, { recursive: true });
    const original = JSON.parse(await readFile(join(source, name, 'responsive.json'), 'utf8'));
    const { width, height } = original.viewport;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const failedResources = [];
    page.on('requestfailed', request => failedResources.push({
      url: request.url(), type: request.resourceType(), error: request.failure()?.errorText,
    }));
    if (values.offline) {
      await page.route('**/*', route => new URL(route.request().url()).origin === new URL(values.url).origin
        ? route.continue() : route.abort());
    }
    const response = await page.goto(values.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    if (!response?.ok()) throw new Error('Homepage returned HTTP ' + response?.status());
    await page.locator('h1').waitFor({ timeout: 15000 });
    const actual = await page.evaluate(async () => {
      for (const image of document.images) image.loading = 'eager';
      await Promise.race([
        Promise.allSettled([document.fonts.ready, ...[...document.images].map(image => image.decode())]),
        new Promise(resolve => setTimeout(resolve, 10000)),
      ]);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return {
        fonts: [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family),
        unavailableImages: [...document.images].filter(image => !image.naturalWidth).map(image => image.src),
        sections: [...document.querySelectorAll('main > section, footer')].map(node => {
          const box = node.getBoundingClientRect();
          return { y: box.y + scrollY, height: box.height };
        }),
        h1: (() => {
          const title = document.querySelector('h1');
          const box = title.getBoundingClientRect();
          return { y: box.y, height: box.height, font: getComputedStyle(title).fontSize };
        })(),
      };
    });
    const actualPath = join(directory, 'implementation.png');
    await page.screenshot({ path: actualPath, fullPage: true, scale: 'css', animations: 'disabled', timeout: 25000 });
    const pixels = await pixelComparison(join(source, name, 'full.png'), actualPath, directory);
    const referenceSections = original.landmarks.filter(node => node.tag === 'section' || node.tag === 'footer');
    const sections = actual.sections.map(({ y, height }, i) => ({
      section: referenceSections[i]?.text || 'Footer',
      referenceY: referenceSections[i]?.box.documentY,
      actualY: y,
      referenceHeight: referenceSections[i]?.box.height,
      actualHeight: height,
      yDelta: Number((y - referenceSections[i]?.box.documentY).toFixed(2)),
      heightDelta: Number((height - referenceSections[i]?.box.height).toFixed(2)),
    }));
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    if (name !== 'desktop') await nav.getByRole('button', { name: 'Open navigation menu' }).click();
    const menu = nav.getByRole('button', { name: 'Capabilities' });
    await menu.focus();
    await menu.press('Enter');
    const navLink = nav.getByRole('link', { name: /AI and Automation/ });
    if ((await navLink.getAttribute('href')) !== '/capabilities/ai-and-automation' || !await navLink.isVisible()) {
      throw new Error('Capabilities navigation did not open');
    }
    await page.keyboard.press('Escape');
    if (await navLink.isVisible()) throw new Error('Escape did not close the dropdown');
    report.results[name] = { ...pixels, fonts: actual.fonts, unavailableImages: actual.unavailableImages,
      failedResources, h1: actual.h1, sections, keyboardNavigation: 'passed' };
    console.log(name + ' ' + JSON.stringify(pixels));
    await page.close();
  }
} finally {
  await browser.close();
  await writeFile(join(target, 'metrics.json'), JSON.stringify(report, null, 2) + '\n');
}
