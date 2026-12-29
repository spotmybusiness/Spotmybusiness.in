/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const posts0to3 = require('./diagrams/posts-0-to-3');
const posts4to7 = require('./diagrams/posts-4-to-7');
const posts8to11 = require('./diagrams/posts-8-to-11');
const post12 = require('./diagrams/post-12');
const post13 = require('./diagrams/post-13');
const post14 = require('./diagrams/post-14');

const outputDir = path.join(__dirname, '..', 'public', 'images', 'blog');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const allDiagrams = [...posts0to3, ...posts4to7, ...posts8to11, ...post12, ...post13, ...post14];

async function generate() {
  console.log(`Rendering ${allDiagrams.length} HD 1600x900 blog diagrams...`);
  for (const item of allDiagrams) {
    const outPath = path.join(outputDir, item.file);
    await sharp(Buffer.from(item.svg), { density: 144 })
      .resize(1600, 900)
      .webp({ quality: 76, effort: 6 })
      .toFile(outPath);
    const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`Saved ${item.file} (${sizeKb} KB)`);
  }
}

generate().catch((err) => {
  console.error('Error generating HD blog diagrams:', err);
  process.exit(1);
});
