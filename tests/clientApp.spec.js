const { test, expect } = require("@playwright/test");

test("@web Client App Login", async({page})=>{
 await page.goto("https://www.saucedemo.com");
 await page.locator('#user-name').fill("standard_user");
 await page.locator('#password').fill("secret_sauce");
 await page.locator("#login-button").click()

 await page.waitForLoadState("networkidle"); //to make the netwrk slow
 await page.locator('.inventory_item_name').first().waitFor(); 
 const titles = await page.locator('.inventory_item_name').allTextContents();
 console.log(titles)

 const product = page.locator(".inventory_item_name");
 const productName = 'Sauce Labs Backpack'
 const count = await product.count();
 console.log(count)
 for (let i=0; i<count; i++){
    console.log(1)
    if(await product.nth(i).textContent()===productName){ //checking textcontent is perfectly equal to product name
        await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click();
        break;
    }

 }
await page.locator(".shopping_cart_link").click();
await page.locator(".inventory_item_name").waitFor();
await page.locator("#checkout").click();
await page.locator("#first-name").fill("Shwetha");
await page.locator("#last-name").fill("Kumble");
await page.locator("#postal-code").fill("575015");
await page.locator("#continue").click();

await page.locator(".summary_info").waitFor();
await expect(page.locator(".summary_subtotal_label")).toHaveText("Item total: $29.99");
await page.locator("#finish").click();

await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")


 //await page.pause()
})