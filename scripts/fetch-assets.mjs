import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const media = fileURLToPath(new URL('../public/media/vendor/', import.meta.url));
const cdn = 'https://cdn.prod.website-files.com/624380709031623bfe4aee60/';
const files = {
  'company-logo.svg': cdn + '6a867bf8f2c6aa13446fad58_company-logo.svg',
  'logoipsum-1.svg': cdn + '6aa7b1324a03cba1e85c4409_logoipsum-1.svg',
  'logoipsum-2.svg': cdn + '6aa7b132a538e0265f71e18a_logoipsum-2.svg',
  'logoipsum-3.svg': cdn + '6aa7b1324a80b7db80265c76_logoipsum-3.svg',
  'logoipsum-4.svg': cdn + '6aa7b13231b62b645e8a724a_logoipsum-4.svg',
  'logoipsum-5.svg': cdn + '6aa7b1322125ef805b68b6a4_logoipsum-5.svg',
  'space-grotesk.woff2': 'https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2',
  'ibm-plex-sans.woff2': 'https://fonts.gstatic.com/s/ibmplexsans/v23/zYXzKVElMYYaJe8bpLHnCwDKr932-G7dytD-Dmu1syxeKYY.woff2',
  'jetbrains-mono.woff2': 'https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbV2o-flEEny0FZhsfKu5WU4xD7OwE.woff2',
};
await mkdir(media, { recursive: true });
const results = await Promise.allSettled(Object.entries(files).map(async ([name, url]) => {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(name + ' returned HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  const valid = name.endsWith('.woff2')
    ? bytes.toString('ascii', 0, 4) === 'wOF2'
    : /<svg[\s>]/.test(bytes.toString('utf8', 0, 1024));
  if (!valid) throw new Error(name + ' had an unexpected file format');
  await writeFile(join(media, name), bytes);
  console.log(name + ' (' + bytes.length + ' bytes)');
}));
for (const result of results) {
  if (result.status === 'rejected') {
    console.error(result.reason);
    process.exitCode = 1;
  }
}
