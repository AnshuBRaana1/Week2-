//Edit lead

import {test, expect} from '@playwright/test'
test('Launch browser and edit lead automation', async ({page}) => {
await page.goto('https://leaftaps.com/opentaps/control/main');
await page.getByRole('textbox',{name :'Username'}).fill('democsr2');
await page.getByRole('textbox',{name :'Password'}).fill('crmsfa');
await page.getByRole('button',{name :'Login'}).click();
await page.getByRole('link', {name :'CRM/SFA'}).click();
await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()
await page.getByRole('link',{name:'Create Lead'}).first().click();
await page.locator('//input[@id="createLeadForm_companyName"]').fill('mnj limited');
await page.locator('//input[@id="createLeadForm_firstName"]').fill('Ananya');
await page.locator('//input[@id="createLeadForm_lastName"]').fill('Chaudhary');
await page.locator('//input[@class="smallSubmit"]').click();
await page.getByRole('link', {name: 'Find leads'}).click();
await page.getByRole('textbox', {name: 'First name:'}).fill('Ananya');
await page.getByRole('button', {name : 'Find Leads'}).click();
await page.getByRole('link', {name: '10393'}).click();
await page.getByRole('link', {name: 'Edit'}).click();
await page.locator("//input[@id='updateLeadForm_companyName']").fill('hcl limited');
await page.getByRole('button', {name : 'Update'}).click();
})