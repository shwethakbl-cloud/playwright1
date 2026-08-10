class ShippingDetails{

    constructor(page){
        this.page = page
        this.fname = page.locator('#first-name')
        this.lname = page.locator('#last-name')
        this.pin = page.locator('#postal-code')
        this.ContBtn = page.locator('#continue')
        
      
    }
    async enterDetails(firstname, lastname, pin){
        await this.fname.fill(firstname);
        await this.lname.fill(lastname);
        await this.pin.fill(pin);         
}
async clickContinue(){
  await this.ContBtn.click();
}
}
module.exports = ShippingDetails;