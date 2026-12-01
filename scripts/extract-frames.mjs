#!/usr/bin/env node
/**
 * Convert any MP4/MOV video into 60 scroll-scrubbable WebP frames for Hero or Culture journey.
 * Usage:
 *   node scripts/extract-frames.mjs path/to/video.mp4 hero
 *   node scripts/extract-frames.mjs path/to/video.mp4 cultura
 */
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const [videoPath, targetSlot = "hero"] = process.argv.slice(2);
if (!videoPath || !["hero", "cultura"].includes(targetSlot)) {
  console.error("Uso: node scripts/extract-frames.mjs <video.mp4> <hero|cultura>");
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), "public/frames", targetSlot);
fs.mkdirSync(outDir, { recursive: true });

// Probe duration so we evenly sample exactly 60 frames across the full clip
const durationStr = execFileSync("ffprobe", [
  "-v", "error",
  "-show_entries", "format=duration",
  "-of", "default=noprint_wrappers=1:nokey=1",
  videoPath,
]).toString().trim();

const duration = Math.max(1, parseFloat(durationStr) || 10);
const fps = (60 / duration).toFixed(4);

execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i", videoPath,
    "-vf", `fps=${fps},scale=960:540:force_original_aspect_ratio=increase,crop=960:540`,
    "-frames:v", "60",
    "-c:v", "libwebp",
    "-quality", "76",
    path.join(outDir, "frame_%03d.webp"),
  ],
  { stdio: "inherit" },
);

console.log(`Listo: 60 frames WebP generados en ${outDir}`);
