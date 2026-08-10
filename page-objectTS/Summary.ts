import { Locator, Page } from "@playwright/test"; 

export class Summary {
    page: Page
    summaryInfo: Locator
    subTotal: Locator
    finishBtn: Locator

    constructor(page : Page) {
        this.page = page;
        this.summaryInfo = page.locator(".summary_info");
        this.subTotal = page.locator(".summary_subtotal_label");
        this.finishBtn = page.locator("#finish");
    }

    async findSummary() {
        await this.summaryInfo.waitFor();
        console.log(await this.subTotal.textContent());
    }

    async clickFinish() {
        await this.finishBtn.click();
    }
}

//module.exports = Summary;