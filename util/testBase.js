const base = require("@playwright/test") //importing base file
exports.customtest= base.test.extend({  //object custometest in the subclass of testcases
testDataForOrder:{
  username: "standard_user",
  password: "secret_sauce",
  product: "Sauce Labs Backpack"
}
})