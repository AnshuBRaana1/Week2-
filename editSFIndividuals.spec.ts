import {test, expect} from '@playwright/test'
test('edit salesforce individuals', async ({page}) => {
await page.goto('https://orgfarm-a40071d555-dev-ed.develop.my.salesforce.com');
expect(page.getByAltText('Salesforce login')).toBeVisible;
await page.getByRole('textbox', {name:'Username'}).fill('anshu4327.b3c1839365cf@agentforce.com');
await page.getByRole('button', {name:'Log In'}).click();
await page.getByRole('textbox', {name:'Password'}).fill('Anshu@123');
await page.getByRole('button', {name:'Log In'}).click();
await page.getByRole('button', { name: 'App Launcher' }).click();
await page.getByPlaceholder('Search apps and items...').fill('Individuals');
await page.locator("//one-app-launcher-menu-item//a[@data-label='Individuals']").click();
let individualSearch =page.getByPlaceholder('Search this list...');
await individualSearch.fill('Chaudhary');
await individualSearch.press('Enter');
await page.locator('.slds-button.slds-button--icon-x-small.slds-button--icon-border-filled').click();//please help me with this locator
await page.getByRole('menuitem', { name: 'Edit' }).click();
await page.getByRole('menuitem', { name: 'Edit' }).click();
await page.getByRole('combobox', { name: 'Salutation' }).click();
await page.getByRole('option', { name: 'Mr.' }).click();
})