// const base = require("@playwright/test") //importing base file
// exports.customtest= base.test.extend({  //object custometest in the subclass of testcases
// testDataForOrder:{
//   username: "standard_user",
//   password: "secret_sauce",
//   product: "Sauce Labs Backpack"
// }
// })

import {test as  basetest} from "@playwright/test" //importing base file
interface TestDataForOrder {
    username: string,
    password: string,
    product: string
}
export const customtest = basetest.extend<{ testDataForOrder: TestDataForOrder }>({   //object custometest in the subclass of testcases
    testDataForOrder: {
        username: "standard_user",
        password: "secret_sauce",
        product: "Sauce Labs Backpack"
    }
})