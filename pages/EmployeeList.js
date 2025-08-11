exports.EmployeeListPage =
class EmployeeListPage { 
    constructor(page) {
        this.page = page
        this.employeeListMenu = "//a[normalize-space()='Employee List']"
        this.verifyKavithaR = "//div[contains(text(),'Kavitha')]"
        this.verifyKumarS = "//div[contains(text(),'Kumar')]"
        this.verifyPradeepP = "//div[contains(text(),'Pradeep')]"
        this.page2 = "//button[normalize-space()='2']"
    }

    async gotoEmployeeListPage() {
        await this.page.click(this.employeeListMenu);
         await this.page.evaluate(() => {
        window.scrollBy(0, 500);
    });
        await this.page.click(this.page2);
    }

    // Return locators for assertions
    get kavithaLocator() {
        return this.page.locator(this.verifyKavithaR);
    }
    get kumarLocator() {
        return this.page.locator(this.verifyKumarS);
    }
    get pradeepLocator() {
        return this.page.locator(this.verifyPradeepP);
    }
}