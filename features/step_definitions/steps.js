const { Given, When, Then } = require("@cucumber/cucumber");
const {POManager} = require('../../pageobjects/POManager');
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');

Given(
  "a login to Ecommerce application with {string} and {string}",
  {timeout: 100*1000}, async function (username, password) {     

        const loginPage = this.poManager.getLoginPage();    
        await loginPage.goTo("https://rahulshettyacademy.com/client/#/auth/login");
        await loginPage.validLogin(username, password);   

  }
);

When("Add {string} to cart", async function (productName) {
        this.dashboardPage = this.poManager.getDashboardPage();        
        // const products = page.locator(".card-body");       
        await this.dashboardPage.searchProductAddCart(productName);
        await this.dashboardPage.navigateToCart();
});

Then("verify {string} is displayed in the cart", function (string) {
  
});

When("Enter valid details and place the order", function () {
  
});

Then("Verify order in present in the order history", function () {
  

});

Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await this.page.locator("#username").fill(username);
    await this.page.locator("[type='password']").fill(password);
    await this.page.locator("#signInBtn").click();
         });
       
            Then('Verity error message is displayed', async function () {
       console.log(await this.page.locator("[style*='block']").textContent());
        await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
         });


  
