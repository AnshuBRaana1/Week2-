import {test, expect} from '@playwright/test'
test('salesforce automated assignments', async ({page}) => {
await page.goto('https://orgfarm-a40071d555-dev-ed.develop.my.salesforce.com');
expect(page.getByAltText('Salesforce login')).toBeVisible;
await page.getByRole('textbox', {name:'Username'}).fill('anshu4327.b3c1839365cf@agentforce.com');
await page.getByRole('button', {name:'Log In'}).click();
await page.getByRole('textbox', {name:'Password'}).fill('Anshu@123');
await page.getByRole('button', {name:'Log In'}).click();
// create lead
await page.getByRole('button', { name: 'App Launcher' }).click();
await page.getByPlaceholder('Search apps and items...').fill('Sales');
await page.locator("//one-app-launcher-menu-item//a[@data-label='Sales']").click();
await page.getByTitle('Leads').click();
await page.locator("//button[@class='slds-button slds-button_neutral slds-button_first']").first().click();
// Step 1: Open the dropdown
await page.getByRole('combobox', { name: 'Salutation' }).click();
// Step 2: Select "Mrs." from the list
await page.getByRole('option', { name: 'Mrs.' }).click();
await page.getByPlaceholder('Last Name').fill('Arora');
await page.getByRole('textbox', {name:'Company'}).fill('TDS pvt.ltd.');
await page.getByRole('button', {name: 'Save'}).first().click();
// 1. Locate the "Search this list..." input box and enter the Lead's name
const listSearch = page.getByPlaceholder('Search...');
await listSearch.fill('Arora');
await listSearch.press('Enter');
})

