import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

  const viewports = [
    { width: 1920, height: 1080, name: 'Desktop 1920x1080' },
    { width: 1440, height: 900, name: 'Desktop 1440x900' },
    { width: 1440, height: 600, name: 'Desktop short 1440x600' },
    { width: 1024, height: 768, name: 'Tablet 1024x768' },
    { width: 768, height: 1024, name: 'Tablet portrait 768x1024' },
    { width: 375, height: 667, name: 'Mobile 375x667' },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(500);

    const info = await page.evaluate(() => {
      const sidebar = document.querySelector('aside.fixed:not([style*="width: 300px"])');
      const main = document.querySelector('main');
      const bodyText = document.body.innerText;

      return {
        viewport: { width: window.innerWidth, height: window.innerHeight },
        sidebarRect: sidebar ? sidebar.getBoundingClientRect() : null,
        mainRect: main ? main.getBoundingClientRect() : null,
        mainScrollHeight: main ? main.scrollHeight : null,
        mainClientHeight: main ? main.clientHeight : null,
        bodyScrollHeight: document.body.scrollHeight,
        bodyClientHeight: document.body.clientHeight,
        hasMemoryChest: bodyText.includes('Memory Chest'),
        hasContinueWriting: bodyText.includes('Continue Writing'),
        hasRecentLetters: bodyText.includes('Recent Letters'),
        hasLettersWritten: bodyText.includes('Letters Written'),
        hasJournalPage: bodyText.includes('Good morning') || bodyText.includes('Good afternoon') || bodyText.includes('Good evening') || bodyText.includes('Good night'),
      };
    });

    console.log(`\n=== ${vp.name} ===`);
    console.log('Sidebar:', info.sidebarRect ? `x:${info.sidebarRect.x} y:${info.sidebarRect.y} w:${info.sidebarRect.width} h:${info.sidebarRect.height}` : 'NOT FOUND');
    console.log('Main:', info.mainRect ? `x:${info.mainRect.x} y:${info.mainRect.y} w:${info.mainRect.width} h:${info.mainRect.height}` : 'NOT FOUND');
    console.log('Main scrollHeight/clientHeight:', info.mainScrollHeight, '/', info.mainClientHeight);
    console.log('Body scrollHeight/clientHeight:', info.bodyScrollHeight, '/', info.bodyClientHeight);
    console.log('Content checks:', {
      memoryChest: info.hasMemoryChest,
      continueWriting: info.hasContinueWriting,
      recentLetters: info.hasRecentLetters,
      lettersWritten: info.hasLettersWritten,
      journalPage: info.hasJournalPage,
    });
  }

  // Test navigation routes
  console.log('\n=== Navigation tests ===');
  const routes = [
    '/dashboard',
    '/letters',
    '/letters/1',
    '/write-letter',
    '/write-letter/1',
    '/journal',
    '/gallery',
    '/timeline',
  ];

  for (const route of routes) {
    try {
      await page.goto(`http://localhost:5173${route}`, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(300);
      const hasContent = await page.evaluate(() => document.body.innerText.length > 50);
      console.log(`${route}: ${hasContent ? 'OK' : 'EMPTY'}`);
    } catch (e) {
      console.log(`${route}: ERROR - ${e.message}`);
    }
  }

  console.log('\n=== Console Errors ===');
  console.log(errors.length ? errors.join('\n') : 'None');

  await browser.close();
})();