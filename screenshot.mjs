import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
  await page.screenshot({ path: 'dashboard_full.png', fullPage: true });
  console.log('SAVED dashboard_full.png');

  // Check main element scroll height vs viewport
  const info = await page.evaluate(() => {
    const main = document.querySelector('main');
    const root = document.getElementById('root');
    const shell = document.querySelector('div.h-screen');
    return {
      mainScrollHeight: main ? main.scrollHeight : null,
      mainClientHeight: main ? main.clientHeight : null,
      mainScrollTop: main ? main.scrollTop : null,
      rootHeight: root ? root.offsetHeight : null,
      shellHeight: shell ? shell.offsetHeight : null,
      bodyScrollHeight: document.body.scrollHeight,
      bodyClientHeight: document.body.clientHeight,
      windowInnerHeight: window.innerHeight,
    };
  });
  console.log('INFO', JSON.stringify(info, null, 2));

  // Check if main is actually scrollable / has content
  const mainVisible = await page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return 'NO_MAIN';
    const r = main.getBoundingClientRect();
    return JSON.stringify({ top: r.top, left: r.left, width: r.width, height: r.height, scrollHeight: main.scrollHeight });
  });
  console.log('MAIN_RECT', mainVisible);

  await browser.close();
})();