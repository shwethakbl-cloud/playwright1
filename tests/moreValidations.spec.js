const { test, expect } = require("@playwright/test");
test("popup Validation", async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible()

    //Alerts
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator("#alert-modal").click();
    await page.locator(".list-group-item").nth(4).click();

     // alert box
     page.on('dialog' ,async dialog=>{ //await is not added here, so row number 19 executes first
        await page.waitForTimeout(3000);
        await dialog.dismiss();  // click on ok button 
        // await dialog.dismiss(); // for cancel button
     })  
    await page.locator(".btn.btn-warning").click()
    await page.locator("#others").hover()

    //Frames automation
    await page.goto("https://demoqa.com/frames")
    const framePage = page.frameLocator('#frame1')
    console.log(await framePage.locator("#sampleHeading").textContent());
    await expect(framePage.locator("#sampleHeading")).toHaveText("This is a sample page")
    //await page.pause()
})

test("Screenshot", async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await expect(page.locator('.error-message-container.error')).toBeHidden();
    await page.locator("#login-button").click()
    await expect(page.locator('.error-message-container.error')).toBeVisible();
    await page.locator('.error-message-container.error').screenshot({path:'error.png'})
    await page.screenshot({path: 'error1.png'})
    //await page.pause()
})

test("Visual Comparison", async({page})=>{
 await page.goto("https://www.saucedemo.com/")
 expect(await page.screenshot()).toMatchSnapshot('saucedemo.png');//will throw error first as there is no image to compare
})