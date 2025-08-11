exports.LoginPage = 
class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = "//input[@placeholder='Username']"
        this.passwordInput = "input[placeholder='Password']"
        this.loginBtn = "button[type='submit']"
    }

    async gotoLoginPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    async login(username, password) {
        await this.page.pause()
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginBtn);
    }
}