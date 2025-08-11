exports.PIMPage = 
class PIMPage {
    constructor(page) {
        this.page = page
        this.PIMMenu = "//span[normalize-space()='PIM']"
        this.verifyPIMPage = "//h6[normalize-space()='PIM']"
    }
    async gotoPIMPage() {
        await this.page.hover(this.PIMMenu);
        await this.page.click(this.PIMMenu);
        await this.page.waitForSelector(this.verifyPIMPage);
        await this.page.waitForTimeout(3000); // Wait for the PIM page to load
    }
}