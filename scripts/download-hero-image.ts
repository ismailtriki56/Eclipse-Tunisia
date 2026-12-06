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

async function main() {
  const url = "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2024_Total_Solar_Eclipse_Corona.jpg/1920px-2024_Total_Solar_Eclipse_Corona.jpg";
  const publicPath = path.join(PROJECT_ROOT, "public", "hero", "eclipse.webp");
  
  // Create directory if needed
  const dir = path.dirname(publicPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  try {
    console.log(`📥 Downloading hero image from ${url}...`);
    const buffer = await downloadImage(url);
    
    console.log(`🔄 Processing hero image to WebP...`);
    const webpBuffer = await processImage(buffer);
    
    fs.writeFileSync(publicPath, webpBuffer);
    
    console.log(`✅ Hero image saved to /hero/eclipse.webp (${webpBuffer.length} bytes)`);
  } catch (error) {
    console.error(`❌ Failed to process hero image:`, error);
  }
}

main().catch(console.error);