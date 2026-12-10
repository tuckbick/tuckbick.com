// Generates the intro headshot variants from the site-level photo.
//
// Usage: node scripts/make-headshot.mjs
//
// Reads public/images/tucker.jpg (1080x1080, also used by the Open Graph tags),
// scales the whole photo down (no crop), and writes to public/images/:
//   tucker.headshot.webp / .jpg      207px  (1x; --headshot-width = --size-3 ≈ 128px × φ)
//   tucker.headshot@2x.webp / .jpg   414px  (2x, lower quality)
// The .jpg is what src/content/Intro/data.ts references.

import { resolve } from 'node:path';
import sharp from 'sharp';

const SOURCE = resolve('public/images/tucker.jpg');
const OUT_BASE = resolve('public/images/tucker.headshot');

// The 2x variant only displays on high-DPR screens, where compression artifacts are
// half the size, so it uses a lower quality (same as scripts/make-images.mjs).
const VARIANTS = [
    { suffix: '', size: 207, quality: 80 },
    { suffix: '@2x', size: 414, quality: 70 },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

const source = await sharp(SOURCE).rotate().toBuffer();

for (const { suffix, size, quality } of VARIANTS) {
    const resized = sharp(source).resize(size, size);
    const webp = await resized.clone().webp({ quality, effort: 6 }).toFile(`${OUT_BASE}${suffix}.webp`);
    const jpg = await resized.clone().jpeg({ quality, mozjpeg: true, progressive: true }).toFile(`${OUT_BASE}${suffix}.jpg`);
    console.log(`${size}px: webp ${kb(webp.size)} / jpg ${kb(jpg.size)}`);
}
