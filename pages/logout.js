exports.LogoutPage = 
class LogoutPage {
    constructor(page) {
        this.page = page
        this.profileMenu = ".oxd-icon.bi-caret-down-fill.oxd-userdropdown-icon"
        this.logoutBtn = "//a[normalize-space()='Logout']"
        this.dashboardBtn = "//span[normalize-space()='Dashboard']"
    }
    async logout() {
        await this.page.click(this.dashboardBtn);
        await this.page.waitForSelector(this.profileMenu, { state: 'visible' });
        await this.page.click(this.profileMenu);
        await this.page.waitForSelector(this.logoutBtn);
        await this.page.waitForTimeout(3000); // Wait for the dropdown to appear
        await this.page.click(this.logoutBtn);
    }
}