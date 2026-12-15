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

  console.log('=== Mobile 375x667 ===');
  
  // Check initial state - no drawer
  const hamburger = await page.$('button[aria-label="Open menu"]');
  console.log('Hamburger exists:', !!hamburger);
  
  // Open drawer
  await hamburger.click();
  await page.waitForTimeout(500);
  
  // Check drawer state
  const mobileDrawer = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        return a.getBoundingClientRect();
      }
    }
    return null;
  });
  console.log('Mobile drawer rect:', mobileDrawer);
  
  // Check mobile content scrolling
  const mobileScroll = await page.evaluate(() => {
    const asides = document.querySelectorAll('aside.fixed');
    for (const a of asides) {
      const style = window.getComputedStyle(a);
      if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
        const motionDiv = a.querySelector('div[style*="linear-gradient"]');
        const innerDiv = motionDiv?.querySelector('div.relative.z-10.flex');
        const allButtons = innerDiv?.querySelectorAll('button');
        let logoutBtn = null, musicBtn = null, profileBtn = null;
        if (allButtons) {
          for (const btn of allButtons) {
            const text = btn.textContent?.trim();
            if (text === 'Logout') logoutBtn = btn;
            if (text === 'Music') musicBtn = btn;
            if (text === 'Profile') profileBtn = btn;
          }
        }
        return {
          innerDivScrollHeight: innerDiv?.scrollHeight,
          innerDivClientHeight: innerDiv?.clientHeight,
          innerDivScrollTop: innerDiv?.scrollTop,
          logoutRect: logoutBtn ? logoutBtn.getBoundingClientRect() : null,
          musicRect: musicBtn ? musicBtn.getBoundingClientRect() : null,
          profileRect: profileBtn ? profileBtn.getBoundingClientRect() : null,
        };
      }
    }
    return {};
  });
  console.log('Mobile scroll info:', mobileScroll);
  
  // Test scrolling
  if (mobileScroll.innerDivScrollHeight > mobileScroll.innerDivClientHeight) {
    console.log('Mobile sidebar IS scrollable');
    await page.evaluate(() => {
      const asides = document.querySelectorAll('aside.fixed');
      for (const a of asides) {
        const style = window.getComputedStyle(a);
        if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
          const motionDiv = a.querySelector('div[style*="linear-gradient"]');
          const innerDiv = motionDiv?.querySelector('div.relative.z-10.flex');
          if (innerDiv) innerDiv.scrollTop = 200;
        }
      }
    });
    await page.waitForTimeout(200);
    const afterScroll = await page.evaluate(() => {
      const asides = document.querySelectorAll('aside.fixed');
      for (const a of asides) {
        const style = window.getComputedStyle(a);
        if (style.width === '300px' || style.maxWidth === '85vw' || style.width.includes('300')) {
          const motionDiv = a.querySelector('div[style*="linear-gradient"]');
          const innerDiv = motionDiv?.querySelector('div.relative.z-10.flex');
          const allButtons = innerDiv?.querySelectorAll('button');
          let logoutBtn = null, musicBtn = null, profileBtn = null;
          if (allButtons) {
            for (const btn of allButtons) {
              const text = btn.textContent?.trim();
              if (text === 'Logout') logoutBtn = btn;
              if (text === 'Music') musicBtn = btn;
              if (text === 'Profile') profileBtn = btn;
            }
          }
          return {
            innerDivScrollTop: innerDiv?.scrollTop,
            logoutRect: logoutBtn ? logoutBtn.getBoundingClientRect() : null,
            musicRect: musicBtn ? musicBtn.getBoundingClientRect() : null,
            profileRect: profileBtn ? profileBtn.getBoundingClientRect() : null,
          };
        }
      }
    });
    console.log('After scroll:', afterScroll);
  } else {
    console.log('Mobile sidebar NOT scrollable');
  }
  
  // Test close button
  const closeBtn = await page.$('button[aria-label="Close menu"]');
  console.log('Close button exists:', !!closeBtn);
  if (closeBtn) {
    await closeBtn.click();
    await page.waitForTimeout(500);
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
    console.log('Drawer after close button:', drawerAfterClose ? 'OPEN' : 'CLOSED');
  }
  
  // Test Escape key
  await hamburger.click();
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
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
  
  // Test backdrop click (click outside drawer - x: 320, y: 100)
  await hamburger.click();
  await page.waitForTimeout(500);
  await page.mouse.click(320, 100);
  await page.waitForTimeout(500);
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
  
  // Test nav click closes drawer
  await hamburger.click();
  await page.waitForTimeout(500);
  const lettersBtn = await page.$('button:has-text("Letters")');
  if (lettersBtn) {
    await lettersBtn.click();
    await page.waitForTimeout(500);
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
    console.log('Drawer after nav click:', drawerAfterNav ? 'OPEN' : 'CLOSED');
  }
  
  // Check body overflow
  const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
  console.log('Body overflow after all tests:', bodyOverflow);
  
  console.log('\n=== Console Errors ===');
  console.log(errors.length ? errors.join('\n') : 'None');

  await browser.close();
})();