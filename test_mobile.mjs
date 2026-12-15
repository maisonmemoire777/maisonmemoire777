import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

  // Test mobile viewport
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(500);

  console.log('=== Mobile 375x667 ===');
  
  // Check initial state - no drawer
  const hamburger = await page.$('button[aria-label="Open menu"]');
  console.log('Hamburger exists:', !!hamburger);
  
  // Open drawer
  await hamburger.click();
  await page.waitForTimeout(400);
  
  // Check drawer state
  const drawer = await page.$('aside.fixed:not([aria-label="Main navigation"])'); // mobile drawer
  const allAsides = await page.$$('aside.fixed');
  console.log('Total fixed asides:', allAsides.length);
  
  // Get drawer via motion.aside (the mobile one)
  const mobileDrawer = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      // Mobile drawer has width 300px or max-width 85vw
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        return a.getBoundingClientRect();
      }
    }
    return null;
  });
  console.log('Mobile drawer rect:', mobileDrawer);
  
  // Check mobile nav content
  const mobileNav = await page.$('nav[aria-label="Main navigation"]');
  const mobileNavRect = mobileNav ? await mobileNav.boundingBox() : null;
  console.log('Mobile nav rect:', mobileNavRect);
  
  // Check close button
  const closeBtn = await page.$('button[aria-label="Close menu"]');
  console.log('Close button exists:', !!closeBtn);
  
  // Check footer buttons in mobile drawer
  const mobileFooterButtons = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        const buttons = a.querySelectorAll('button');
        const result = {};
        for (const btn of buttons) {
          const text = btn.textContent?.trim();
          if (['Logout', 'Music', 'Profile'].includes(text)) {
            result[text] = btn.getBoundingClientRect();
          }
        }
        return result;
      }
    }
    return {};
  });
  console.log('Mobile footer buttons:', mobileFooterButtons);
  
  // Test clicking a nav item closes drawer
  const lettersBtn = await page.$('button:has-text("Letters")');
  if (lettersBtn) {
    await lettersBtn.click();
    await page.waitForTimeout(300);
    const drawerAfter = await page.evaluate(() => {
      const asides = document.querySelectorAll('aside.fixed');
      for (const a of asides) {
        const style = window.getComputedStyle(a);
        if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
          return a.getBoundingClientRect();
        }
      }
      return null;
    });
    console.log('Drawer after nav click:', drawerAfter ? 'OPEN' : 'CLOSED');
  }
  
  // Test Escape key closes drawer
  await hamburger.click();
  await page.waitForTimeout(300);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const drawerAfterEsc = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        return a.getBoundingClientRect();
      }
    }
    return null;
  });
  console.log('Drawer after Escape:', drawerAfterEsc ? 'OPEN' : 'CLOSED');
  
  // Test clicking backdrop closes drawer
  await hamburger.click();
  await page.waitForTimeout(300);
  await page.mouse.click(50, 50); // click on backdrop
  await page.waitForTimeout(300);
  const drawerAfterBackdrop = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        return a.getBoundingClientRect();
      }
    }
    return null;
  });
  console.log('Drawer after backdrop click:', drawerAfterBackdrop ? 'OPEN' : 'CLOSED');
  
  // Test background scrolling is prevented when drawer open
  await hamburger.click();
  await page.waitForTimeout(300);
  const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
  console.log('Body overflow when drawer open:', bodyOverflow);
  
  console.log('\n=== Console Errors ===');
  console.log(errors.length ? errors.join('\n') : 'None');

  await browser.close();
})();