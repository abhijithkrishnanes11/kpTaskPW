import { test, expect } from '@playwright/test';

test.describe("register",()=>{

  test.beforeEach(async ({ page }) => {
    await page.goto('https://keralaproperty.in/member/register/');
});


test("Verify page title", async ({ page }) => {
    await expect(page).toHaveTitle('Real Estate Website in Kerala - Buy ,Sell,Rent | Kerala Property');

});

test("Verify builder selection", async ({ page }) => {

    await page.locator('select').selectOption({ label: 'Builder' });

});

test("Verify registration form", async ({ page }) => {

    await page.locator('#utitle').fill('Abhijith');

    await page.locator('#umail').fill('abhij@gmail.com');

    await page.locator('#memberpass').fill("abc123");

    await page.locator('#repass').fill("abc123");

    await page.locator('#umobile').fill("12345567");

    await page.locator("#sub_regbutton").click();

    await page.screenshot({path:".//Screenshot//form.png",fullPage:true});
});
})