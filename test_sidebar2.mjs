import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(500);

  const info = await page.evaluate(() => {
    const sidebars = document.querySelectorAll('aside.fixed');
    let desktopSidebar = null;
    for (const sb of sidebars) {
      const style = window.getComputedStyle(sb);
      if (style.width === '280px' || style.width.includes('280')) {
        desktopSidebar = sb;
        break;
      }
    }

    if (!desktopSidebar) {
      return { error: 'Desktop sidebar not found' };
    }

    const motionDiv = desktopSidebar.querySelector('div[style*="linear-gradient"]');
    const innerDiv = motionDiv?.querySelector('div.relative.z-10.flex');
    const nav = innerDiv?.querySelector('nav[aria-label="Main navigation"]');
    const footer = innerDiv?.querySelector('div.mt-auto');
    
    // Find buttons by text content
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

    const getRect = (el) => el ? el.getBoundingClientRect() : null;

    return {
      sidebarRect: getRect(desktopSidebar),
      motionDivRect: getRect(motionDiv),
      innerDivRect: getRect(innerDiv),
      navRect: getRect(nav),
      footerRect: getRect(footer),
      logoutRect: getRect(logoutBtn),
      musicRect: getRect(musicBtn),
      profileRect: getRect(profileBtn),
      innerDivScrollHeight: innerDiv?.scrollHeight,
      innerDivClientHeight: innerDiv?.clientHeight,
      innerDivScrollTop: innerDiv?.scrollTop,
      navScrollHeight: nav?.scrollHeight,
      navClientHeight: nav?.clientHeight,
      footerInInnerDiv: innerDiv?.contains(footer),
      logoutInInnerDiv: innerDiv?.contains(logoutBtn),
      innerDivStyle: innerDiv ? window.getComputedStyle(innerDiv).cssText : null,
    };
  });

  console.log('=== Desktop 1440x600 Detailed ===');
  console.log(JSON.stringify(info, null, 2));

  if (info.innerDivScrollHeight && info.innerDivScrollHeight > info.innerDivClientHeight) {
    console.log('\nSidebar IS scrollable!');
    await page.evaluate(() => {
      const sidebars = document.querySelectorAll('aside.fixed');
      for (const sb of sidebars) {
        const style = window.getComputedStyle(sb);
        if (style.width === '280px' || style.width.includes('280')) {
          const motionDiv = sb.querySelector('div[style*="linear-gradient"]');
          const innerDiv = motionDiv?.querySelector('div.relative.z-10.flex');
          if (innerDiv) innerDiv.scrollTop = 100;
        }
      }
    });
    await page.waitForTimeout(200);
    const afterScroll = await page.evaluate(() => {
      const sidebars = document.querySelectorAll('aside.fixed');
      for (const sb of sidebars) {
        const style = window.getComputedStyle(sb);
        if (style.width === '280px' || style.width.includes('280')) {
          const motionDiv = sb.querySelector('div[style*="linear-gradient"]');
          const innerDiv = motionDiv?.querySelector('div.relative.z-10.flex');
          const footer = innerDiv?.querySelector('div.mt-auto');
          const allButtons = innerDiv?.querySelectorAll('button');
          let logoutBtn = null;
          if (allButtons) {
            for (const btn of allButtons) {
              if (btn.textContent?.trim() === 'Logout') logoutBtn = btn;
            }
          }
          return {
            innerDivScrollTop: innerDiv?.scrollTop,
            footerRect: footer ? footer.getBoundingClientRect() : null,
            logoutRect: logoutBtn ? logoutBtn.getBoundingClientRect() : null,
          };
        }
      }
    });
    console.log('After scroll:', JSON.stringify(afterScroll, null, 2));
  } else {
    console.log('\nSidebar NOT scrollable - content fits or structure issue');
  }

  console.log('\n=== Console Errors ===');
  console.log(errors.length ? errors.join('\n') : 'None');

  await browser.close();
})();