const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER_CONSOLE:', msg.text()));
  page.on('pageerror', error => console.log('BROWSER_ERROR:', error.message));
  page.on('requestfailed', request =>
    console.log('BROWSER_REQUEST_FAILED:', request.url(), request.failure()?.errorText)
  );

  await page.goto('http://localhost:4000', { waitUntil: 'networkidle' }).catch(e => console.log('GOTO_ERROR:', e));
  
  await new Promise(r => setTimeout(r, 5000));
  
  await browser.close();
})();
