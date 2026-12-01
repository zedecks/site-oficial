import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE_LOGO = path.join(ROOT, 'assets', 'images', 'icone.png');
const OUT_DIR = path.join(ROOT, 'assets', 'favicon');

async function generateFavicons() {
  if (!fs.existsSync(SOURCE_LOGO)) {
    throw new Error(`Source logo not found: ${SOURCE_LOGO}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const targets = [
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'icon-192.png', size: 192 },
    { name: 'icon-512.png', size: 512 },
  ];

  // Trim transparent/white margins and center inside a square canvas
  const trimmedBuffer = await sharp(SOURCE_LOGO).trim().toBuffer();

  for (const target of targets) {
    const outPath = path.join(OUT_DIR, target.name);
    await sharp(trimmedBuffer)
      .resize(target.size, target.size, {
        fit: 'contain',
        background: { r: 3, g: 11, b: 23, alpha: 0 },
      })
      .png()
      .toFile(outPath);
    console.log(`Generated ${path.relative(ROOT, outPath)}`);
  }
}

generateFavicons().catch((err) => {
  console.error('Favicon generation failed:', err);
  process.exit(1);
});
