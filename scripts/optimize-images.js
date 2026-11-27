const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(process.cwd(), 'public', 'images');
const optimizedDir = path.join(imagesDir, 'optimized');
if (!fs.existsSync(optimizedDir)) fs.mkdirSync(optimizedDir, { recursive: true });

const imageMap = [
  { src: '_DSC2493.jpg', name: 'pizza-platter', desc: 'Signature Oven Hot Pizzas on Wooden Board' },
  { src: '_DSC1919.jpg', name: 'crispy-fried-momos', desc: 'Crispy Fried Momos with Chutney & Mayo' },
  { src: '_DSC2305.jpg', name: 'gravy-chilli-momos', desc: 'Tossed Chilli Gravy Momos with Dips' },
  { src: '_DSC1949.jpg', name: 'kurkure-crunchy-momos', desc: 'Crunchy Kurkure Momos' },
  { src: '_DSC2264 (1).jpg', name: 'cheesy-garlic-bread', desc: 'Oven Baked Cheesy Garlic Bread' },
  { src: '_DSC2107.jpg', name: 'signature-cheese-burger', desc: 'Juicy Cheese Burst Burger' },
  { src: '_DSC2087.jpg', name: 'burger-platter', desc: 'Burger Platter with Dips' },
  { src: '_DSC2021.jpg', name: 'peri-peri-fries', desc: 'Crispy Peri Peri French Fries' },
  { src: '_DSC2034.jpg', name: 'classic-salted-fries', desc: 'Classic Golden French Fries' },
  { src: '_DSC1817.jpg', name: 'berry-mint-cooler', desc: 'Chilled Berry Mint Iced Cooler' },
  { src: '_DSC2328.jpg', name: 'strawberry-watermelon-mojito', desc: 'Sparkling Strawberry Mojito' },
  { src: '_DSC2428.jpg', name: 'chocolate-thick-shake', desc: 'Rich Belgian Chocolate Thick Shake' },
];

async function convert() {
  console.log('Optimizing images to WebP and AVIF...');
  for (const item of imageMap) {
    const inputPath = path.join(imagesDir, item.src);
    if (!fs.existsSync(inputPath)) {
      console.warn('File not found:', item.src);
      continue;
    }

    // 1. Full HD WebP (max 1600px width/height)
    const outWebp = path.join(optimizedDir, item.name + '.webp');
    await sharp(inputPath)
      .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(outWebp);
    
    // Also copy to public/images/<name>.webp for convenient direct access
    fs.copyFileSync(outWebp, path.join(imagesDir, item.name + '.webp'));

    // 2. Card/thumb size WebP (max 800px)
    const outWebpThumb = path.join(optimizedDir, item.name + '-thumb.webp');
    await sharp(inputPath)
      .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(outWebpThumb);

    const origSize = (fs.statSync(inputPath).size / 1024 / 1024).toFixed(2);
    const webpSize = (fs.statSync(outWebp).size / 1024).toFixed(1);
    console.log(`${item.name}: ${origSize}MB -> WebP ${webpSize}KB`);
  }

  // Also remove temporary thumb dir if it exists
  const thumbDir = path.join(imagesDir, 'thumb');
  if (fs.existsSync(thumbDir)) {
    fs.rmSync(thumbDir, { recursive: true, force: true });
  }
  console.log('Image optimization finished successfully.');
}

convert().catch(err => {
  console.error('Conversion failed:', err);
  process.exit(1);
});
