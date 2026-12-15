import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(500);

  console.log('=== Mobile close tests (waiting for animation) ===');
  
  const hamburger = await page.$('button[aria-label="Open menu"]');
  
  // Test 1: Close button
  await hamburger.click();
  await page.waitForTimeout(500);
  const closeBtn = await page.$('button[aria-label="Close menu"]');
  await closeBtn.click();
  // Wait for exit animation (spring transition)
  await page.waitForTimeout(1000);
  
  const drawerAfterClose = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        return a.getBoundingClientRect();
      }
    }
    return null;
  });
  console.log('Drawer after close button (wait 1s):', drawerAfterClose ? 'OPEN' : 'CLOSED');
  
  // Test 2: Escape key
  await hamburger.click();
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1000);
  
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
  console.log('Drawer after Escape (wait 1s):', drawerAfterEsc ? 'OPEN' : 'CLOSED');
  
  // Test 3: Backdrop click (click outside - x: 320)
  await hamburger.click();
  await page.waitForTimeout(500);
  await page.mouse.click(320, 100);
  await page.waitForTimeout(1000);
  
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
  console.log('Drawer after backdrop click (wait 1s):', drawerAfterBackdrop ? 'OPEN' : 'CLOSED');
  
  // Test 4: Nav click
  await hamburger.click();
  await page.waitForTimeout(500);
  const lettersBtn = await page.$('button:has-text("Letters")');
  if (lettersBtn) {
    await lettersBtn.click();
    await page.waitForTimeout(1000);
    const drawerAfterNav = await page.evaluate(() => {
      const asides = document.querySelectorAll('aside.fixed');
      for (const a of asides) {
        const style = window.getComputedStyle(a);
        if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
          return a.getBoundingClientRect();
        }
      }
      return null;
    });
    console.log('Drawer after nav click (wait 1s):', drawerAfterNav ? 'OPEN' : 'CLOSED');
  }
  
  // Check isMobileOpen state via React DevTools would be ideal, but let's check if backdrop exists
  const backdrop = await page.evaluate(() => {
    const divs = document.querySelectorAll('div.fixed.inset-0');
    for (const d of divs) {
      const style = window.getComputedStyle(d);
      if (style.zIndex === '40' && style.backgroundColor.includes('rgba(0, 0, 0')) {
        return d.getBoundingClientRect();
      }
    }
    return null;
  });
  console.log('Backdrop exists after all:', !!backdrop);
  
  console.log('\n=== Console Errors ===');
  console.log(errors.length ? errors.join('\n') : 'None');

  await browser.close();
})();