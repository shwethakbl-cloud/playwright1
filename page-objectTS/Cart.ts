import { Locator, Page } from "@playwright/test"; 

export class Cart{
    page: Page
    item: Locator
    checkoutBtn: Locator
    constructor(page : Page){
        this.page = page
        this.item = page.locator(".inventory_item_name")
        this.checkoutBtn = page.locator("#checkout")
      
    }
    async clickCheckout(){
        await this.item.waitFor();
        await this.checkoutBtn.click();
    }
}
//module.exports = Cart;