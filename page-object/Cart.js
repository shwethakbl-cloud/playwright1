class Cart{
    constructor(page){
        this.page = page
        this.item = page.locator(".inventory_item_name")
        this.checkoutBtn = page.locator("#checkout")
      
    }
    async clickCheckout(){
        await this.item.waitFor();
        await this.checkoutBtn.click();
    }
}
module.exports = Cart;