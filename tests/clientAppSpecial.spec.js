const { test, expect } = require("@playwright/test");

test("Client App Login", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", {name:"Login"}).click();
    await page.waitForLoadState("networkidle"); //to make the netwrk slow 
   
    const titles = await page.getByTestId("inventory-item-name").allTextContents()
    console.log(titles)

    const product = page.getByTestId("inventory-item-name");
    const count = await product.count();
    console.log(count)
    const productName = 'Sauce Labs Backpack'   
    for (let i=0; i<count; i++){
       if(await product.nth(i).textContent()===productName){ //checking textcontent is perfectly equal to product name
          await page.getByTestId("inventory-item").nth(i).getByRole("button",{name: "Add to cart"}).click();
        break;
    }

 }
  await page.getByTestId("shopping-cart-link").click()
  await page.getByTestId("inventory-item-name").waitFor();
  await page.getByRole("button",{name: "Checkout"}).click();
  await page.getByPlaceholder("First Name").fill("Shwetha");
  await page.getByPlaceholder("Last Name").fill("Kumble");
  await page.getByPlaceholder("Zip/Postal Code").fill("575015");
  await page.getByRole("button", {name: "Continue"}).click() 
  await page.locator(".summary_info").waitFor();
  await page.getByText("Price Total").waitFor();
  await expect(page.getByText("Item total: $29.99")).toBeVisible()
  await page.getByRole("button", {name: "finish"}).click();
  await expect(page.getByText("Thank you for your order!")).toBeVisible()
  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
  //await page.pause();
})