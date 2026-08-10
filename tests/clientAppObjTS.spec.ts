import { test, expect } from "@playwright/test";
import Login from "../page-object/Login";
import Dashboard from "../page-object/Dashboard"
import Cart from "../page-object/Cart";
import ShippingDetails from "../page-object/ShippingDetails";
import Summary from "../page-object/Summary";
import { customtest } from "../utilTS/testBase";
import { POManager } from "../page-objectTS/POManager";
//import json file, change to string and parse
const testdata = JSON.parse(JSON.stringify(require('../utilTS/placeordertestdata.json')));

for(const data of testdata){
    

test(`Automation of order Processing using Page Object Model for ${data.product}`, async ({page}) => {
    //create Objects
    //let login = new Login(page); //page is in constructor'
    let pomanager = new POManager(page)
    let login = pomanager.getLogin();
    await login.goto();
    await login.validLogin(data.username, data.password);

    //let dashboard = new Dashboard(page)
     let dashboard = pomanager.getDashboard();
    await dashboard.selectProduct(data.product);
    await dashboard.moveToCart();

    //let cart = new Cart(page);
    let cart = pomanager.getCart()
    await cart.clickCheckout();

   // let details = new ShippingDetails(page)
   let details = pomanager.getShippingDetails()
    await details.enterDetails("Shwetha", "Kumble", "575015")
    await details.clickContinue()

    //let summary = new Summary(page)
    let summary = pomanager.getSummary()
    await summary.findSummary()
    await summary.clickFinish()
    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
})
}

// customtest.only("Customised Testcases", async({page,testDataForOrder}) =>{ //page,testDataForOrder are fixtures
//     let pomanager = new POManager(page)
//     let login = pomanager.getLogin();
//     await login.goto();
//     await login.validLogin(testDataForOrder.username, testDataForOrder.password);

//     //let dashboard = new Dashboard(page)
//      let dashboard = pomanager.getDashboard();
//     await dashboard.selectProduct("Sauce Labs Backpack");
//     await dashboard.moveToCart();

//     //let cart = new Cart(page);
//     let cart = pomanager.getCart()
//     await cart.clickCheckout();

// })

customtest("Customised Testcases", async({page,testDataForOrder}) =>{ //page,testDataForOrder are fixtures
    let pomanager = new POManager(page)
    let login = pomanager.getLogin();
    await login.goto();
    await login.validLogin(testDataForOrder.username, testDataForOrder.password);

    //let dashboard = new Dashboard(page)
     let dashboard = pomanager.getDashboard();
    await dashboard.selectProduct("Sauce Labs Backpack");
    await dashboard.moveToCart();

    //let cart = new Cart(page);
    let cart = pomanager.getCart()
    await cart.clickCheckout();
})