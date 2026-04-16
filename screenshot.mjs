import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const screenshotDir = path.join(__dirname, 'temporary screenshots');

if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

// Find next available screenshot number
function nextScreenshotPath(label = '') {
  let n = 1;
  while (true) {
    const name = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`;
    const p = path.join(screenshotDir, name);
    if (!fs.existsSync(p)) return p;
    n++;
  }
}

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
// Scroll through to trigger IntersectionObserver animations
await page.evaluate(async () => {
  await new Promise(resolve => {
    const totalH = document.body.scrollHeight;
    let pos = 0;
    const step = 400;
    const timer = setInterval(() => {
      pos += step;
      window.scrollTo(0, pos);
      if (pos >= totalH) { clearInterval(timer); window.scrollTo(0, 0); resolve(); }
    }, 80);
  });
});
await new Promise(r => setTimeout(r, 600));

const outPath = nextScreenshotPath(label);
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();

console.log(`Screenshot saved: ${outPath}`);
