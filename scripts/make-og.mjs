/** Genera l'OG image locale (brief: asset in /public, no CDN esterni). */
import sharp from "sharp";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const src = path.join(ROOT, "src/assets/projects/casa-a2/03.jpg");
const out = path.join(ROOT, "public/og-default.jpg");

// tint navy per coerenza col design system
const navy = { r: 23, g: 30, b: 25 };

const base = await sharp(src)
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .toBuffer();

const overlay = Buffer.from(
  `<svg width="1200" height="630">
     <rect width="1200" height="630" fill="rgb(${navy.r},${navy.g},${navy.b})" fill-opacity="0.35"/>
     <text x="64" y="540" font-family="Arial Narrow, sans-serif" font-weight="700"
           font-size="88" letter-spacing="-2" fill="#ffffff">CASETTASTUDIO</text>
     <text x="66" y="590" font-family="Arial, sans-serif" font-size="26"
           letter-spacing="4" fill="#b7c6c2">ARCHITETTURA · INGEGNERIA · INTERIOR — VERONA</text>
   </svg>`,
);

await sharp(base)
  .composite([{ input: overlay }])
  .jpeg({ quality: 82 })
  .toFile(out);

console.log("✓ public/og-default.jpg");
