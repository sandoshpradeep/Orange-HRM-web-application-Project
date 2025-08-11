const {test, expect} = require('@playwright/test');
import {LoginPage} from '../pages/Login.js';
import {LogoutPage} from '../pages/logout.js';
import {PIMPage} from '../pages/PIMmodule.js';
import {AddEmployeePage} from '../pages/AddEmployee.js';
import {EmployeeListPage} from '../pages/EmployeeList.js'; 

test('Test', async ({page}) => {
    // login
    const login = new LoginPage(page)
    await login.gotoLoginPage()
    await login.login('Admin', 'admin123')
    await page.waitForTimeout(5000);

    //PIMModule
    const pimPage = new PIMPage(page);
    await pimPage.gotoPIMPage();
    await page.waitForTimeout(3000);

    //AddEmployee
    const addEmployee = new AddEmployeePage(page);
    await addEmployee.gotoAddEmployeePage([
    { firstName: 'Kavitha', lastName: 'R', employeeId: 'EMP 001' },
    { firstName: 'Kumar', lastName: 'S', employeeId: 'EMP002' },
    { firstName: 'Pradeep', lastName: 'P', employeeId: 'EMP003' }]);
    await page.waitForTimeout(3000);

    // Verify employee added
    const employeeList = new EmployeeListPage(page);
    await employeeList.gotoEmployeeListPage();

    //Logout
    const logout = new LogoutPage(page);
    await logout.logout();
    await page.waitForTimeout(3000);
})