// Converts Abi's raw /assets into web-friendly files in /public/assets.
//   - Images  -> WebP (quality 80, capped at 2400px wide, never upscaled)
//   - Videos  -> 720px-wide H.264 MP4, CRF 26, AAC, +faststart
//   - Posters -> first-frame JPG for each video (or a matching thumbnail)
// Idempotent: existing outputs are skipped unless FORCE=1 is set.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "assets");
const OUT = path.join(ROOT, "public", "assets");
const FORCE = process.env.FORCE === "1";

mkdirSync(OUT, { recursive: true });

// [source file in /assets, output name in /public/assets]
const images = [
  ["tech-pic-5.png", "tech-pic-5.webp"],
  ["services-page-carousel2.png", "services-page-carousel2.webp"],
  ["tech-pic-4.png", "tech-pic-4.webp"],
  ["tech-pic2.png", "tech-pic2.webp"],
  ["cyber-deck-thumbnail-hero.png", "cyber-deck-thumbnail-hero.webp"],
  ["about-me-background.png", "about-me-background.webp"],
  ["about-me-profile-pic.png", "about-me-profile-pic.webp"],
  ["about-me-1st-pic.jpg", "about-me-1st-pic.webp"],
  ["about-me-2nd-pic.png", "about-me-2nd-pic.webp"],
  ["audience-overview-background.JPG", "audience-overview-background.webp"],
  ["tech-pic-3.png", "tech-pic-3.webp"],
  ["services page.png", "services-page.webp"],
  ["tech-pic.png", "tech-pic.webp"],
  ["soundpeats-thumbnail.png", "soundpeats-thumbnail.webp"],
  ["metrics-performance background.png", "metrics-performance-background.webp"],
  ["services-background.JPG", "services-background.webp"],
  ["services-page-carousel-1.png", "services-page-carousel-1.webp"],
  ["codedex-carousel-1.png", "codedex-carousel-1.webp"],
  ["codedex-carousel-2.png", "codedex-carousel-2.webp"],
  ["me-pic.jpg", "me-pic.webp"],
];

const videos = [
  { src: "soundpeats-video.mov", out: "soundpeats-video.mp4", posterFromImage: "soundpeats-thumbnail.png" },
  { src: "codedex-main-video.mp4", out: "codedex-main-video.mp4" },
  { src: "codedex-talkinghead.mp4", out: "codedex-talkinghead.mp4" },
  { src: "codedex-shortform-video.mp4", out: "codedex-shortform-video.mp4" },
  { src: "jobright-ai-video.mp4", out: "jobright-ai-video.mp4" },
];

function ffmpeg(args) {
  execFileSync(ffmpegPath, ["-hide_banner", "-loglevel", "error", ...args], {
    stdio: ["ignore", "inherit", "inherit"],
  });
}

async function run() {
  console.log("== Images ==");
  for (const [src, out] of images) {
    const srcPath = path.join(SRC, src);
    const outPath = path.join(OUT, out);
    if (!existsSync(srcPath)) {
      console.warn(`  MISSING source: ${src}`);
      continue;
    }
    if (existsSync(outPath) && !FORCE) {
      console.log(`  skip ${out}`);
      continue;
    }
    await sharp(srcPath)
      .rotate() // respect EXIF orientation
      .resize({ width: 2400, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outPath);
    console.log(`  ok   ${out}`);
  }

  console.log("== Videos ==");
  for (const v of videos) {
    const srcPath = path.join(SRC, v.src);
    const outPath = path.join(OUT, v.out);
    const posterPath = path.join(OUT, v.out.replace(/\.mp4$/, "-poster.jpg"));
    if (!existsSync(srcPath)) {
      console.warn(`  MISSING source: ${v.src}`);
      continue;
    }

    if (existsSync(outPath) && !FORCE) {
      console.log(`  skip ${v.out}`);
    } else {
      console.log(`  encoding ${v.out} ...`);
      ffmpeg([
        "-y",
        "-i", srcPath,
        "-vf", "scale=720:-2",
        "-c:v", "libx264",
        "-profile:v", "high",
        "-pix_fmt", "yuv420p",
        "-crf", "26",
        "-preset", "fast",
        "-c:a", "aac",
        "-b:a", "128k",
        "-movflags", "+faststart",
        outPath,
      ]);
      console.log(`  ok   ${v.out}`);
    }

    // Poster
    if (existsSync(posterPath) && !FORCE) {
      console.log(`  skip ${path.basename(posterPath)}`);
    } else if (v.posterFromImage) {
      await sharp(path.join(SRC, v.posterFromImage))
        .rotate()
        .resize({ width: 720, withoutEnlargement: true })
        .jpeg({ quality: 82 })
        .toFile(posterPath);
      console.log(`  ok   ${path.basename(posterPath)} (from thumbnail)`);
    } else {
      ffmpeg(["-y", "-ss", "0.1", "-i", outPath, "-frames:v", "1", "-q:v", "4", posterPath]);
      console.log(`  ok   ${path.basename(posterPath)}`);
    }
  }

  console.log("Done.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
