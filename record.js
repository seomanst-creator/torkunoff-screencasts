// record.js
// Universal Playwright screencast recorder + FFmpeg MP4 converter
// Usage:
//   node record.js N48           (record single scene)
//   node record.js --headed N06  (record with visible browser window)
//   node record.js --block 3     (record entire block 1..4)
//   node record.js --all         (record all 49 scenes)

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { SCENES, SHEETS_URL } = require('./scenes/all_49_scenes');
const {
  waitReady,
  hideClutter,
  injectCursor,
  smoothMove,
  smoothClick,
  smoothScroll,
  highlightElement,
  blurElement,
} = require('./lib/helpers');
const { convertOne } = require('./lib/convert');

const RAW_DIR = path.join(__dirname, 'raw_videos');
const SHOTS_DIR = path.join(__dirname, 'screenshots');

async function recordScene(scene, headed = false) {
  if (!fs.existsSync(RAW_DIR)) fs.mkdirSync(RAW_DIR, { recursive: true });
  if (!fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

  const effectiveSheetsUrl = (process.env.SHEETS_URL && process.env.SHEETS_URL.trim()) || SHEETS_URL;
  const targetUrl = scene.url.startsWith('SHEETS_URL')
    ? scene.url.replace('SHEETS_URL', effectiveSheetsUrl)
    : scene.url;

  if (targetUrl.includes('YOUR_SHEET_ID')) {
    console.log(`[SKIP ${scene.id}] Замените SHEETS_URL в scenes/all_49_scenes.js на ссылку вашей Google Таблицы.`);
    return;
  }

  const isMobile = scene.mode === 'mobile';
  const viewport = isMobile
    ? { width: 390, height: 844 }
    : { width: 720, height: 1280 };

  const videoSize = isMobile
    ? { width: 780, height: 1688 }
    : { width: 720, height: 1280 };

  console.log(`\n>>> Recording [${scene.id}] ${scene.title} (${scene.mode})`);
  if (scene.note) console.log(`    Note: ${scene.note}`);

  const browser = await chromium.launch({ headless: !headed });
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 2,
    isMobile,
    hasTouch: isMobile,
    locale: 'ru-RU',
    ignoreHTTPSErrors: scene.ignoreHTTPSErrors === false ? false : true,
    recordVideo: { dir: RAW_DIR, size: videoSize },
  });

  const page = await context.newPage();

  if (scene.throttle4G) {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      downloadThroughput: (1.5 * 1024 * 1024) / 8,
      uploadThroughput: (750 * 1024) / 8,
      latency: 150,
    });
  }

  try {
    await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 25000 });
  } catch (err) {
    console.log(`    Navigation notice (${scene.id}): ${err.message.split('\n')[0]}`);
  }

  await waitReady(page);
  if (!scene.keepClutter) {
    await hideClutter(page);
  }
  await injectCursor(page);

  // Capture crisp 2x cover/thumbnail screenshot
  try {
    await page.screenshot({ path: path.join(SHOTS_DIR, `${scene.id}_cover.png`) });
  } catch (_) {}

  // Execute actions
  for (const act of scene.actions || []) {
    if (act.type === 'pause') {
      await page.waitForTimeout(act.ms || 1200);
    } else if (act.type === 'scroll') {
      await smoothScroll(page, act.y || 500, 20, 45);
    } else if (act.type === 'move') {
      await smoothMove(page, act.x, act.y, 25);
    } else if (act.type === 'click') {
      await smoothClick(page, act.selector || { x: act.x, y: act.y }, act.pause || 900);
    } else if (act.type === 'highlight') {
      await highlightElement(page, act.selector, act.label || '', act.color || '#dc2626', act.ms || 2000);
    } else if (act.type === 'blur') {
      await blurElement(page, act.selector);
    }
  }

  const video = page.video();
  await context.close();
  await browser.close();

  if (video) {
    const rawPath = await video.path();
    const namedWebm = path.join(RAW_DIR, `${scene.id}.webm`);
    if (fs.existsSync(namedWebm)) fs.unlinkSync(namedWebm);
    fs.renameSync(rawPath, namedWebm);
    try {
      convertOne(namedWebm, scene.id);
    } catch (e) {
      console.log(`    [FFmpeg warning] Убедитесь, что ffmpeg установлен. Сырой файл сохранён: ${namedWebm}`);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const headed = args.includes('--headed');
  const runAll = args.includes('--all');
  const blockIdx = args.indexOf('--block');
  const blockNum = blockIdx !== -1 ? Number(args[blockIdx + 1]) : null;
  const targetIds = args.filter(a => /^N\d+$/i.test(a)).map(a => a.toUpperCase());

  let queue = [];
  if (runAll) {
    queue = SCENES;
  } else if (blockNum) {
    queue = SCENES.filter(s => s.block === blockNum);
  } else if (targetIds.length > 0) {
    queue = SCENES.filter(s => targetIds.includes(s.id));
  } else {
    console.log('Использование:');
    console.log('  node record.js N48           — записать один ролик');
    console.log('  node record.js --headed N06  — записать с открытым окном браузера');
    console.log('  node record.js --block 3     — записать весь блок (1..4)');
    console.log('  node record.js --all         — записать все 49 роликов');
    return;
  }

  for (const scene of queue) {
    try {
      await recordScene(scene, headed);
    } catch (err) {
      console.error(`[ERROR ${scene.id}] Пропущено из-за ошибки: ${err.message}`);
    }
  }
  console.log('\nГотово! Все MP4 сохранены в папке output_mp4/, обложки — в screenshots/.');
}

main();
