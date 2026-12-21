import { chromium, webkit, test } from '@playwright/test';

test('Launch Edge and WebKit browsers', async () => {
  // 1. Launch Microsoft Edge and open RedBus
  const edgeBrowser = await chromium.launch({ headless: false, channel: 'msedge' });
  const edgeContext = await edgeBrowser.newContext();
  const edgePage = await edgeContext.newPage();

  await edgePage.goto('https://www.redbus.in/');
  await edgePage.waitForTimeout(3000);
  console.log('Edge Page Title:', await edgePage.title());

  // 2. Launch WebKit and open Flipkart
  const webkitBrowser = await webkit.launch({ headless: false });
  const webkitContext = await webkitBrowser.newContext();
  const webkitPage = await webkitContext.newPage();

  await webkitPage.goto('https://flipkart.com');
  await webkitPage.waitForTimeout(3000);
  console.log('WebKit Page Title:', await webkitPage.title());

  // 3. Close both browser instances
  await edgeBrowser.close();
  await webkitBrowser.close();
  });

