import { Locator, Page } from "@playwright/test"; 

export class ShippingDetails{
       page: Page
       fname: Locator
       lname: Locator
       pin: Locator
       ContBtn: Locator 
     
    constructor(page: Page){
        this.page = page
        this.fname = page.locator('#first-name')
        this.lname = page.locator('#last-name')
        this.pin = page.locator('#postal-code')
        this.ContBtn = page.locator('#continue')
            
    }
    async enterDetails(firstname: string, lastname: string, pin: string){
        await this.fname.fill(firstname);
        await this.lname.fill(lastname);
        await this.pin.fill(pin);
        
}
async clickContinue(){
  await this.ContBtn.click();
}
}
//module.exports = ShippingDetails;