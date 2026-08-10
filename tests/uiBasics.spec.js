// Jenkins
// download jenkins.war file
// right click downloads -> open in terminal
// type cmd to convert powershell to cmd prompt
// run this java -jar jenkins.war 75b418d32ea04b9c9f785814bdc0ed3f
//shwethakbl  TestPassword
//password is generated
//enter the password on localhost:8080 in browser -> install jenkins
//java -jar jenkins.war


//to install allure-playwright->npm i -D allure-playwright
// npx playwright test --grep @web --reporter=line,allure-playwright
// to install allure ->npm install -g allure-commandline --save -dev 
// to know allure version->allure --version
// to generate allure repot ->allure generate ./allure-results --clean
// to open allure report->allure open ./allure-report


const { test, expect } = require("@playwright/test"); //importing from playwright, its in package.json, expect we can import from playwright test file
const { fileURLToPath } = require("node:url");
//test.describe.configure({mode: 'parallel'}); // to make sequential
test.describe.configure({mode: 'serial'}); // to make sequential

test("First Playwright test", async function () {
    
})

//testcase has 2 parts title and function
//executing testcases using browser context

test("Browser context playwright test", async({browser})=>{ //browser is parameter of async function is called fixture
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://google.com")
    console.log(await page.title())
    await page.goto("https://www.saucedemo.com")

    const username = page.locator('#user-name')
    const password = page.locator('#password')
    const login = page.locator('#login-button')
    await username.fill("standarduser")
    await password.fill("secret_sauce")
      await login.click()
      console.log(await page.locator('.error-message-container.error').textContent())
      await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service")
      await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface:")//assertion printing part of the text
      await username.fill("") //clearing the usernmae
      await username.fill("standard_user")
      await login.click()
      const cardTitle = page.locator('.inventory_item_name')
      console.log(await cardTitle.first().textContent()) //indexing first as there are many class woith inventory_item_label
      console.log(await cardTitle.nth(1).textContent())
      console.log(await cardTitle.allTextContents())      
    //await page.pause()
})

//executing text using page context
test("Page context playwright test", async({page})=>{
    //print page title
    await page.goto("https://google.com")
    console.log(await page.title())
    await expect(page).toHaveTitle("Google")//check condition satisfies or not is an assertion
  
})

test("UI Controls", async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php')
    //await page.locator("//a[normalize-space()='Input form'").click()
    await page.locator("//a[normalize-space()='Input Form']").click()
    await page.locator("//a[normalize-space()='Checkbox Demo']").click()
    
    //checkbox
    await page.locator('#gridCheck').check() //check is for checkbox
    await expect(page.locator('#gridCheck')).toBeChecked(); //one type of asserttion
    expect(await page.locator('#gridCheck').isChecked().toBeTruthy) //ischecked this is true or not

    //Radio button
    await page.locator("//a[normalize-space()='Radio Buttons Demo']").click()
    await page.locator("#inlineRadio1").check()
    await expect (page.locator("#inlineRadio1")).toBeChecked

    //dropdown
    await page.locator("//a[normalize-space()='Select Input']").click()
    await page.locator("#single-input-field").selectOption("Red") //selectOption({index:1})
    await expect (page.locator("#single-input-field")).toHaveValue("Red")

    //form submit tab
    await page.locator("//a[normalize-space()='Form Submit']").click()
    await page.locator("#validationCustom01").fill('Shwetha')
    await page.locator("#validationCustom02").fill('Kumble')
    await page.locator("#validationCustomUsername").fill('shwethakbl1')
    await page.locator("#validationCustom03").fill('Mangalore')
    await page.locator('#validationCustom04').fill('Karnataka')
    await page.locator('#validationCustom05').fill('575015')
    await page.locator('#invalidCheck').check()
    await expect (page.locator('#invalidCheck')).toBeChecked()
    await page.locator('.btn.btn-primary').click()
    await expect(page.locator('#message-one')).toHaveText("Form has been submitted successfully!")


    //Simple form Demo tab
    await page.locator("//a[normalize-space()='Simple Form Demo']").click()
    await page.locator('#single-input-field').fill('Hello World')
    await page.locator('#button-one').click()
    await expect(page.locator('#message-one')).toHaveText('Your Message : Hello World')
    //await page.pause()

})

//Handling child window (popup)and new tab in Playwright, using for new tab and new browsers scenarios

test('Child Window and new tab', async({browser})=>{
    const context = await browser.newContext(); //creates a brand new isolated browser session
    const page = await context.newPage();//opens a new tab inside that context
    await page.goto("https://www.google.com")//navigate to new tab google 

    //opening new child window/popup
    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.evaluate(()=>window.open('https://www.saucedemo.com'))
    ])
    const newTab = await context.newPage(); //creating new tab
    await newTab.goto("https://github.com")
    console.log("Child window and new Tab opened Successfully")
    //await page.pause()

})

//Code Gen tool - one of the features of playwright npx playwright codegen https://www.saucedemo.com
   
test('codegen tool', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Shwetha');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('Kumble');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('01803');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  //await page.pause()
});

test('Special Locators', async({page}) => {
    await page.goto('https://selenium.qabible.in/index.php');
    //await page.locator(".nav-link").nth(1).click();
    await page.getByRole("link", {name:"Input Form"}).click()
    //await page.locator(".list-group-item").nth(1).click();
    await page.getByRole("link", {name:"Checkbox Demo"}).click()
    //checkbox
    await page.getByLabel("Click on this check box").check()
    //radio button
     await page.getByRole("link", {name:"Radio Buttons Demo"}).click()
     //await page.locator(".list-group-item").nth(2).click();
     await page.getByLabel("45 to 60").check()

     //select input
    //await page.locator("//a[normalize-space()='Select Input']").click();
    await page.getByRole("link", {name:"Select Input"}).click()
    await page.getByLabel("Select Color").selectOption("Red")

    //Form submit
    //await page.locator("//a[normalize-space()='Form Submit']").click();
    await page.getByRole("link", { name: 'Form Submit', exact: true }).click()//suggestion from error message exact:true
    await page.getByPlaceholder("First name").fill("Shwetha")
    await page.getByPlaceholder("Last name").fill("Kumble")
    await page.getByPlaceholder("Username").fill("shwethakbl")
    await page.getByPlaceholder("City").fill("Mangaluru")
    await page.getByPlaceholder("State").fill("Karnataka")
    await page.getByPlaceholder("Zip").fill("01803")
    await page.getByLabel("Agree to terms and conditions").check()
    await page.getByRole("button",{name:'Submit form'}).click()



    await page.getByRole("link", {name:"Simple Form Demo"}).click()
    //await page.getByLabel("Enter Message").fill("Hello World")
    await page.getByPlaceholder("Message").fill("Hello world!")
    await page.getByRole("button", {name: "Show Message"}).click()
    await expect(page.getByText("Your Message : Hello world")).toBeVisible()
    //await page.pause()
})

const date = 12;
const month = 11;
const year = 1997
test("Calendar Validation", async({page})=>{
 await page.goto("https://selenium.qabible.in/index.php")
 await page.locator(".nav-link").nth(2).click()
 await page.locator(".list-group-item").nth(0).click()
 await page.locator("#single-input-field").click()
 await page.locator(".datepicker-days th.datepicker-switch").click() //clicking current month and year in the date picker
 await page.locator(".datepicker-months th.datepicker-switch").click() //click on year in the date picker
 const targetYear = 1997
 while(true){
    const currentDecade = await page.locator(".datepicker-years th.datepicker-switch").textContent()
    console.log(currentDecade)
    const startDecade = parseInt(currentDecade.split('-')[0]) //to convert string into integer, 0th element storing into startdecade
    console.log(startDecade)
    if(targetYear>=startDecade && targetYear<=startDecade+9){
        break;
    }
    await page.locator(".datepicker-years th.prev").click()
 }
 await page.getByText(targetYear.toString(),{exact:true}).click()
 await page.locator(".month").nth(month-1).click();
 await page.getByText(date.toString(),{exact:true}).click()
 
 //await page.pause()
})



