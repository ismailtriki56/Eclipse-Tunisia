import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

async function downloadImage(url: string): Promise<Buffer> {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "EclipseTunisia/1.0 (https://github.com/ismailtriki56/Eclipse-Tunisia; ismail@example.com)",
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
  }
  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function processImage(
  buffer: Buffer,
  maxWidth: number = 2400,
  quality: number = 80
): Promise<Buffer> {
  const image = sharp(buffer);
  const metadata = await image.metadata();
  
  let outputBuffer: Buffer;
  if (metadata.width && metadata.width > maxWidth) {
    outputBuffer = await image
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  } else {
    outputBuffer = await image
      .webp({ quality, effort: 6 })
      .toBuffer();
  }
  return outputBuffer;
}

function getPublicPath(key: string, category: string = "destinations"): string {
  return path.join(PROJECT_ROOT, "public", "images", category, `${key}.webp`);
}

// Images to download - using thumb.wikimedia.org URLs that are likely real
const imagesToDownload: Array<{key: string; url: string; category: string}> = [
  // Real images that failed earlier but might work via thumb.wikimedia.org
  {key: "tozeurSunset", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tozeur_Oasis_at_sunset.jpg/1920px-Tozeur_Oasis_at_sunset.jpg", category: "destinations"},
  {key: "tozeurPalm", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Palm_tree_in_Tozeur%2C_Tunisia.JPG/1920px-Palm_tree_in_Tozeur%2C_Tunisia.JPG", category: "destinations"},
  {key: "sidiBouSaid", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Sidi_Bou_Said_02.jpg/1920px-Sidi_Bou_Said_02.jpg", category: "destinations"},
  {key: "sidiBouSaidCoast", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Sidi_Bou_Said_01.jpg/1920px-Sidi_Bou_Said_01.jpg", category: "destinations"},
  {key: "sidiBouSaidAlley", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sidi_Bou_Said_Allee.jpg/1920px-Sidi_Bou_Said_Allee.jpg", category: "destinations"},
  {key: "kairouanMosque", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Great_Mosque_of_Kairouan_Panorama_-_Grande_Mosqu%C3%A9e_de_Kairouan_Panorama.jpg/1920px-Great_Mosque_of_Kairouan_Panorama_-_Grande_Mosqu%C3%A9e_de_Kairouan_Panorama.jpg", category: "destinations"},
  {key: "mahdiaBeach", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_1.jpg/1920px-Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_1.jpg", category: "destinations"},
  {key: "djerbaBeach", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Djerba_beach-kleche.jpg/1920px-Djerba_beach-kleche.jpg", category: "destinations"},
];

async function main() {
  let processed = 0;
  let errors = 0;
  
  for (const {key, url, category} of imagesToDownload) {
    const publicPath = getPublicPath(key, category);
    
    // Create directory if needed
    const dir = path.dirname(publicPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Skip if already exists
    if (fs.existsSync(publicPath)) {
      console.log(`⏭️  ${key}: already exists locally`);
      processed++;
      continue;
    }
    
    try {
      console.log(`📥 Downloading ${key} from ${url}...`);
      const buffer = await downloadImage(url);
      
      console.log(`🔄 Processing ${key} to WebP...`);
      const webpBuffer = await processImage(buffer);
      
      fs.writeFileSync(publicPath, webpBuffer);
      
      console.log(`✅ ${key} saved to /images/${category}/${key}.webp (${webpBuffer.length} bytes)`);
      processed++;
    } catch (error) {
      console.error(`❌ Failed to process ${key}:`, error);
      errors++;
    }
  }
  
  console.log(`\n📊 Summary: ${processed} processed, ${errors} errors`);
}

main().catch(console.error);