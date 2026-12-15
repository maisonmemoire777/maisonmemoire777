import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));
  page.on('requestfailed', (r) => errors.push('REQFAIL: ' + r.url() + ' ' + r.failure().errorText));

  try {
    await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle', timeout: 30000 });
  } catch (e) {
    console.log('NAV_ERR', e.message);
  }

  const html = await page.content();
  const bodyText = await page.evaluate(() => document.body.innerText);
  const hasMemoryChest = bodyText.includes('Memory Chest');
  const hasJournal = bodyText.includes('Good');
  const hasContinue = bodyText.includes('Continue Writing');
  const hasRecent = bodyText.includes('Recent Letters');
  const hasLettersWritten = bodyText.includes('Letters Written');

  console.log('=== BODY TEXT ===');
  console.log(bodyText.slice(0, 2000));
  console.log('=== FLAGS ===');
  console.log('hasMemoryChest:', hasMemoryChest);
  console.log('hasJournal:', hasJournal);
  console.log('hasContinue:', hasContinue);
  console.log('hasRecent:', hasRecent);
  console.log('hasLettersWritten:', hasLettersWritten);
  console.log('=== CONSOLE ERRORS ===');
  console.log(errors.join('\n'));

  await browser.close();
})();