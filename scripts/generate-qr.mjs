#!/usr/bin/env node
import fs from "fs";
import path from "path";
import QRCode from "qrcode";

const targetUrl = process.argv[2];
if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
  console.error("Usage: node scripts/generate-qr.mjs <https://url>");
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), "exports");
fs.mkdirSync(outDir, { recursive: true });

const pngPath = path.join(outDir, "qr-region-15-chiapas.png");
const svgPath = path.join(outDir, "qr-region-15-chiapas.svg");

await QRCode.toFile(pngPath, targetUrl, {
  type: "png",
  width: 1024,
  margin: 3,
  errorCorrectionLevel: "H",
  color: {
    dark: "#071A17",
    light: "#FFFFFF",
  },
});

const svgMarkup = await QRCode.toString(targetUrl, {
  type: "svg",
  width: 1024,
  margin: 3,
  errorCorrectionLevel: "H",
  color: {
    dark: "#071A17",
    light: "#FFFFFF",
  },
});

fs.writeFileSync(svgPath, svgMarkup, "utf8");
console.log("Generated QR PNG:", pngPath);
console.log("Generated QR SVG:", svgPath);
