class LoginPage {

    constructor(page){
        this.page = page;
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signInButton = page.locator("#login");
    
    // await page.goto("https://rahulshettyacademy.com/client/#/auth/login");                        
        // await page.locator("#userEmail").fill(email);
        // await page.locator("#userPassword").fill("John@1234");        
        // await page.locator("#login").click();   }
}

    async goTo(url){
        await this.page.goto(url);
    }

    async  validLogin(username, passsword){
        await this.username.fill(username);
        await this.password.fill(passsword);
        await this. signInButton.click();
        await this.page.waitForLoadState('networkidle');        
        console.log("Login successful");
        
    }
}

module.exports = {LoginPage};
