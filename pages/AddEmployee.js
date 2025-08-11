exports.AddEmployeePage =
class AddEmployeePage {
    constructor(page) {
        this.page = page
        this.addEmployeeBtn = "//a[normalize-space()='Add Employee']"
        this.firstNameInput = "input[placeholder='First Name']"
        this.lastNameInput = "input[placeholder='Last Name']"
        this.saveBtn = "//button[normalize-space()='Save']"
        this.employeeId = "(//input[@class='oxd-input oxd-input--active'])[2]"
    }
async gotoAddEmployeePage(employees) {
    for (const { firstName, lastName, employeeId} of employees) {
        // Click Add Employee and wait for form
        await Promise.all([
            this.page.click(this.addEmployeeBtn),
            this.page.waitForSelector(this.firstNameInput, { state: 'visible' })
        ]);

        // Fill details
        await this.page.fill(this.firstNameInput, firstName);
        await this.page.fill(this.lastNameInput, lastName);
        await this.page.fill(this.employeeId, employeeId);

        // Save and wait for confirmation (Personal Details page)
        await Promise.all([
            this.page.click(this.saveBtn),
            this.page.waitForSelector('h6:has-text("Personal Details")', { state: 'visible' })
        ]);
    }
}

}
