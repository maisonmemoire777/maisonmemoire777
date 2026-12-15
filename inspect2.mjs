import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });

  const info = await page.evaluate(() => {
    const main = document.querySelector('main');
    const shell = document.querySelector('.h-screen');
    const sidebar = document.querySelector('aside.fixed');
    const r = main ? main.getBoundingClientRect() : null;
    const sb = sidebar ? sidebar.getBoundingClientRect() : null;
    const bodyText = document.body.innerText;
    return {
      mainRect: r,
      sidebarRect: sb,
      mainScrollHeight: main ? main.scrollHeight : null,
      mainClientHeight: main ? main.clientHeight : null,
      bodyScrollHeight: document.body.scrollHeight,
      bodyClientHeight: document.body.clientHeight,
      hasMemoryChest: bodyText.includes('Memory Chest'),
      hasContinue: bodyText.includes('Continue Writing'),
      hasRecent: bodyText.includes('Recent Letters'),
      hasStats: bodyText.includes('Letters Written'),
    };
  });

  await page.screenshot({ path: 'dashboard_full.png', fullPage: true });
  writeFileSync('inspect_result.json', JSON.stringify({ info, errors }, null, 2));
  console.log('DONE');
  await browser.close();
})();