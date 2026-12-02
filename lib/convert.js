// lib/convert.js
// Converts all Playwright .webm recordings in raw_videos/ into H.264 MP4 in output_mp4/
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const RAW_DIR = path.join(__dirname, '..', 'raw_videos');
const OUT_DIR = path.join(__dirname, '..', 'output_mp4');

function convertOne(webmPath, outName) {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const mp4Path = path.join(OUT_DIR, outName.endsWith('.mp4') ? outName : `${outName}.mp4`);
  const cmd = `ffmpeg -y -i "${webmPath}" -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart "${mp4Path}"`;
  console.log(`[FFmpeg] Converting -> ${mp4Path}`);
  execSync(cmd, { stdio: 'inherit' });
  return mp4Path;
}

if (require.main === module) {
  if (!fs.existsSync(RAW_DIR)) {
    console.log('No raw_videos/ folder found yet.');
    process.exit(0);
  }
  const files = fs.readdirSync(RAW_DIR).filter(f => f.endsWith('.webm'));
  for (const file of files) {
    const base = path.basename(file, '.webm');
    convertOne(path.join(RAW_DIR, file), base);
  }
  console.log(`Done. Converted ${files.length} files into output_mp4/`);
}

module.exports = { convertOne };
