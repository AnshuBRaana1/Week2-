import {test, expect} from '@playwright/test'
test('Create salesforce individuals', async ({page}) => {
await page.goto('https://orgfarm-a40071d555-dev-ed.develop.my.salesforce.com');
expect(page.getByAltText('Salesforce login')).toBeVisible;
await page.getByRole('textbox', {name:'Username'}).fill('anshu4327.b3c1839365cf@agentforce.com');
await page.getByRole('button', {name:'Log In'}).click();
await page.getByRole('textbox', {name:'Password'}).fill('Anshu@123');
await page.getByRole('button', {name:'Log In'}).click();
await page.getByRole('button', { name: 'App Launcher' }).click();
await page.getByPlaceholder('Search apps and items...').fill('Individuals');
await page.locator("//one-app-launcher-menu-item//a[@data-label='Individuals']").click();
await page.getByRole('button',{name:'Individuals List'}).click();
await page.getByText('New Individual').click();
await page.getByPlaceholder('Last Name').fill('Chaudhary');
await page.getByText('Save').last().click();
expect(page.getByTitle('Chaudhary')).toBeVisible;
})