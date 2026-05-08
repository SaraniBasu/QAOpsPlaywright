const {test, expect, selectors} = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
const dataSet = JSON.parse(JSON.stringify(require("../utils/placeholderTestData.json")));
const {customtest} = require('../utils/test-base');

// test.describe.configure({mode: 'parallel'});
for(const data of dataSet)
{
    test(`Client app login for ${data.productName}`, async ({page})=>
    {      

        
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();        
        const dashboardPage = poManager.getDashboardPage();
        
        const products = page.locator(".card-body"); 

        

        await loginPage.goTo("https://rahulshettyacademy.com/client/#/auth/login");
        await loginPage.validLogin(data.username, data.password);   

        
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();
        

        
        


        // await page.locator("div li").first().waitFor();
        // const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        // await expect(bool).toBeTruthy();
        // await page.locator("text=Checkout").click();
        // await page.locator("[placeholder*='Country']").pressSequentially("ind");
        // const dropdown = page.locator(".ta-results");
        // await dropdown.waitFor();
        // const optionsCount = await dropdown.locator("button").count();
        // for(let i = 0; i < optionsCount; i++)
        // {
        //     const text = await dropdown.locator("button").nth(i).textContent();
        //     if(text.trim()==='India')
        //     {
        //         await dropdown.locator("button").nth(i).click();
        //         break;
        //     }
            

        // }
        // page.pause();
        // await page.locator(".field [type='text']").nth(1).fill("123");
        // await page.locator(".field [type='text']").nth(2).fill("John C");
        // await page.locator(".field [type='text']").nth(3).fill("ABCF12");
        


        // await expect(page.locator(".user__name  [type='text']").first()).toHaveText(username);
        // await page.locator(".action__submit").click();
        // await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
        // const orderId = await page.locator(".em-spacer-1 label").nth(1).textContent();        
        // console.log(orderId);
        // await page.pause();
        // await page.locator("[routerlink*='myorders']").first().waitFor();
        // await page.locator("[routerlink*='myorders']").first().click();
        // const orders = page.locator("[scope='row']");
        // await orders.first().waitFor();
        // const orderView = page.locator("text=View");
        // const orderCount = await orders.count();
        
        // for(let j=0; j<orderCount; j++)
        // {      
        //     const actualOrderIdText = await orders.nth(j).textContent();          
            
        //     if(orderId.includes(actualOrderIdText))
        //     {
        //         console.log("order ID "+ actualOrderIdText + " available in orders!!");
        //         await orderView.nth(j+1).click();
        //         break;
        //     }
        // }
    })
}

    customtest('Fixture Client app login for', async ({page, testDataForOrder})=>
    {              
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();        
        const dashboardPage = poManager.getDashboardPage();        
        const products = page.locator(".card-body");       

        await loginPage.goTo("https://rahulshettyacademy.com/client/#/auth/login");
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);   

        
        await dashboardPage.searchProductAddCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();
        

    });
