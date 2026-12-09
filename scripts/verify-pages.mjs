import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, glob, readFile, readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const home = 'https://nihat001.github.io/';
const required = new Set([
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'favicon.svg',
  'social-preview.png',
  'licenses/dm-sans.txt',
  'licenses/instrument-serif.txt',
]);
const cv = 'src/assets/cv/Nihat-Masimli-CV.pdf';
const [approvedCV] = await Array.fromAsync(glob(cv));
let cvCount = 0;
const media = new Set();
async function digest(file) {
  return createHash('sha256')
    .update(await readFile(file))
    .digest('hex');
}
for await (const source of glob([
  'src/assets/projects/*/gallery/*.webp',
  'src/assets/fonts/**/*.woff2',
  'src/assets/profile/nihat-masimli.webp',
])) {
  media.add(await digest(source));
}

const entries = await readdir('dist', { recursive: true, withFileTypes: true });
for (const entry of entries) {
  const file = join(entry.parentPath, entry.name);
  const name = relative('dist', file).split(sep).join('/');
  if (entry.isDirectory()) {
    assert(
      ['assets', 'licenses'].includes(name),
      `Unexpected directory: ${name}`,
    );
    continue;
  }
  assert(entry.isFile(), `Unexpected link or special file: ${name}`);
  if (required.delete(name)) continue;
  if (
    /^assets\/(?:index-[\w-]+\.(?:js|css)|knot\.worker-[\w-]+\.js)$/.test(name)
  )
    continue;
  const bundledMedia = /^assets\/[\w.-]+-[\w-]+\.(?:webp|woff2)$/.test(name);
  const bundledCV = /^assets\/Nihat-Masimli-CV-[\w-]+\.pdf$/.test(name);
  assert(bundledMedia || bundledCV, `Unexpected deployment file: ${name}`);
  if (bundledCV) {
    assert(approvedCV, 'No approved CV in the source tree');
    assert.equal(
      await digest(file),
      await digest(approvedCV),
      'Unexpected CV contents',
    );
    cvCount++;
  } else {
    assert(media.has(await digest(file)), `Unreviewed media source: ${name}`);
  }
}
assert.equal(
  required.size,
  0,
  `Missing deployment files: ${[...required].join(', ')}`,
);
assert.equal(
  cvCount,
  approvedCV ? 1 : 0,
  'Mismatch between source and deployed CV',
);

const html = await readFile('dist/index.html', 'utf8');
for (const attributes of [
  'name="robots" content="index,follow"',
  `rel="canonical" href="${home}"`,
  `property="og:url" content="${home}"`,
  `property="og:image" content="${home}social-preview.png"`,
  `name="twitter:image" content="${home}social-preview.png"`,
]) {
  assert(
    html.includes(attributes),
    `Missing production metadata: ${attributes}`,
  );
}
const person = JSON.parse(
  html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ??
    'null',
);
assert.equal(person?.['@type'], 'Person');
assert.equal(person.url, home);
assert.match(html, /src="\/assets\/index-[^"]+\.js"/);
// Vite places root-relative gallery, font and worker URLs inside its bundles.
for await (const file of glob(['dist/index.html', 'dist/assets/*.{js,css}'])) {
  const contents = await readFile(file, 'utf8');
  for (const [, asset] of contents.matchAll(
    /\/(assets\/[\w.-]+\.(?:js|css|woff2|webp|pdf))\b/g,
  )) {
    await access(join('dist', asset));
  }
}
const robots = await readFile('dist/robots.txt', 'utf8');
assert(robots.includes(`Sitemap: ${home}sitemap.xml`));
assert(
  (await readFile('dist/sitemap.xml', 'utf8')).includes(`<loc>${home}</loc>`),
);
