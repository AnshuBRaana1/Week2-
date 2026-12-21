import {test, expect} from '@playwright/test'
test("Automate paragon app to learn locators", async ({page}) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm')
    //getByRole() locator
    await page.getByRole('link', {name: 'Forgot login info?'}).click();
    //getByAltText()loactor
    await page.getByAltText('ParaBank').click();
    //getByText()locator
    await page.getByText('Locations').first().click();
    //I am unable to write teh xpath for below points:
    //4. Click on the Search icon in the navigated page using getByRole() locator
    //5. Click on the Search textbox using getByPlaceholder() locator

})