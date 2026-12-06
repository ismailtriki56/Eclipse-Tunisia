import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

async function main() {
  const inputPath = path.join(PROJECT_ROOT, "public", "hero", "eclipse.jpg");
  const outputPath = path.join(PROJECT_ROOT, "public", "hero", "eclipse.webp");
  
  if (!fs.existsSync(inputPath)) {
    console.error(`❌ Input file not found: ${inputPath}`);
    return;
  }
  
  try {
    console.log(`🔄 Converting ${inputPath} to WebP...`);
    const buffer = fs.readFileSync(inputPath);
    const webpBuffer = await sharp(buffer)
      .resize({ width: 2400, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toBuffer();
    
    fs.writeFileSync(outputPath, webpBuffer);
    
    console.log(`✅ Hero image converted to WebP: /hero/eclipse.webp (${webpBuffer.length} bytes)`);
  } catch (error) {
    console.error(`❌ Failed to convert hero image:`, error);
  }
}

main().catch(console.error);