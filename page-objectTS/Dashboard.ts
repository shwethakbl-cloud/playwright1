import { Locator, Page } from "@playwright/test"

export class Dashboard {
    page: Page
    items: Locator
    product_item: Locator
    cart: Locator
    constructor(page : Page) {
        this.page = page
        this.items = page.locator('.inventory_item_name')
        this.product_item = page.locator(".inventory_item")
        this.cart = page.locator('.shopping_cart_link')
    }
    async selectProduct(productName : string) {
        await this.page.waitForLoadState("networkidle"); //to make the netwrk slow
        await this.items.first().waitFor();
        const titles = await this.items.allTextContents();
        console.log(titles)

        //  const product = this.items
        //  const productName = 'Sauce Labs Backpack'
        const count = await this.items.count();
        console.log(count)
        for (let i = 0; i < count; i++) {
            console.log(1)
            if (await this.items.nth(i).textContent() === productName) { //checking textcontent is perfectly equal to product name
                await this.product_item.nth(i).locator("text=Add to cart").click();
                break;
            }
        }
    }

    async moveToCart() {
        await this.cart.click();
    }
}
//module.exports = Dashboard