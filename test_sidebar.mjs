import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

  // Test at different viewport heights
  const viewports = [
    { width: 1440, height: 900, name: 'Desktop 1440x900' },
    { width: 1440, height: 600, name: 'Desktop short 1440x600' },
    { width: 375, height: 667, name: 'Mobile 375x667' },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(500);

    const info = await page.evaluate(() => {
      const sidebar = document.querySelector('aside.fixed');
      const main = document.querySelector('main');
      const sidebarContent = document.querySelector('aside.fixed > div > div');
      const nav = document.querySelector('nav[aria-label="Main navigation"]');
      const footer = document.querySelector('div.mt-auto');
      const bodyText = document.body.innerText;

      return {
        viewport: { width: window.innerWidth, height: window.innerHeight },
        sidebarRect: sidebar ? sidebar.getBoundingClientRect() : null,
        mainRect: main ? main.getBoundingClientRect() : null,
        sidebarContentRect: sidebarContent ? sidebarContent.getBoundingClientRect() : null,
        navRect: nav ? nav.getBoundingClientRect() : null,
        footerRect: footer ? footer.getBoundingClientRect() : null,
        sidebarScrollHeight: sidebarContent ? sidebarContent.scrollHeight : null,
        sidebarClientHeight: sidebarContent ? sidebarContent.clientHeight : null,
        mainScrollHeight: main ? main.scrollHeight : null,
        mainClientHeight: main ? main.clientHeight : null,
        hasMemoryChest: bodyText.includes('Memory Chest'),
        hasContinueWriting: bodyText.includes('Continue Writing'),
        hasRecentLetters: bodyText.includes('Recent Letters'),
        hasLogout: bodyText.includes('Logout'),
        hasMusic: bodyText.includes('Music'),
        hasProfile: bodyText.includes('Profile'),
      };
    });

    console.log(`\n=== ${vp.name} ===`);
    console.log('Sidebar:', info.sidebarRect ? `x:${info.sidebarRect.x} y:${info.sidebarRect.y} w:${info.sidebarRect.width} h:${info.sidebarRect.height}` : 'NOT FOUND');
    console.log('Main:', info.mainRect ? `x:${info.mainRect.x} y:${info.mainRect.y} w:${info.mainRect.width} h:${info.mainRect.height}` : 'NOT FOUND');
    console.log('Sidebar content scrollHeight/clientHeight:', info.sidebarScrollHeight, '/', info.sidebarClientHeight);
    console.log('Main scrollHeight/clientHeight:', info.mainScrollHeight, '/', info.mainClientHeight);
    console.log('Footer visible:', info.footerRect ? `y:${info.footerRect.y} h:${info.footerRect.height}` : 'NOT FOUND');
    console.log('Content checks:', {
      memoryChest: info.hasMemoryChest,
      continueWriting: info.hasContinueWriting,
      recentLetters: info.hasRecentLetters,
      logout: info.hasLogout,
      music: info.hasMusic,
      profile: info.hasProfile,
    });
  }

  // Test mobile nav
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(500);

  const hamburger = await page.$('button[aria-label="Open menu"]');
  if (hamburger) {
    console.log('\n=== Mobile nav test ===');
    await hamburger.click();
    await page.waitForTimeout(300);

    const drawer = await page.$('aside.fixed[style*="width: 300px"], aside.fixed[style*="width: 300px"]');
    const mobileNav = await page.$('nav[aria-label="Main navigation"]');
    const closeBtn = await page.$('button[aria-label="Close menu"]');

    console.log('Drawer opened:', !!drawer);
    console.log('Close button exists:', !!closeBtn);

    if (mobileNav) {
      const navRect = await mobileNav.boundingBox();
      console.log('Mobile nav rect:', navRect);
    }

    // Test clicking a nav item closes drawer
    const lettersBtn = await page.$('button:has-text("Letters")');
    if (lettersBtn) {
      await lettersBtn.click();
      await page.waitForTimeout(300);
      const drawerAfter = await page.$('aside.fixed[style*="width: 300px"]');
      console.log('Drawer closed after nav click:', !drawerAfter);
    }

    // Test Escape key closes drawer
    await hamburger.click();
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    const drawerAfterEsc = await page.$('aside.fixed[style*="width: 300px"]');
    console.log('Drawer closed after Escape:', !drawerAfterEsc);
  }

  console.log('\n=== Console Errors ===');
  console.log(errors.length ? errors.join('\n') : 'None');

  await browser.close();
})();