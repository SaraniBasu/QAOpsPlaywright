const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>
{
    const context =await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");                        
    await page.getByPlaceholder("email@example.com").fill("John.does@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("John@1234");        
    await page.getByRole("button", {name: "Login"}).click();
    console.log("Login successful");
    await page.waitForLoadState('networkidle');
    await context.storageState({path: "state.json"});
    webContext = await browser.newContext({storageState: 'state.json'});
})

test.only('Client app login', async ()=>
    {      

        const email = "John.does@gmail.com";
        const productName = "ZARA COAT 3";
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");                        

        const products = page.locator(".card-body");       
        
        // await page.waitForLoadState('networkidle');
        await products.locator("b").first().waitFor();
        const titles = await products.locator("b").allTextContents();
        console.log(titles);
        
        await page.locator("card-body").filter({hasText: productName});
        await page.getByRole("button",{name: "Add To Cart"}).click();

        // await page.locator("[routerlink*=cart]").click();
        await page.locator("div li").first().waitFor();
        const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        await expect(bool).toBeTruthy();
        await page.locator("text=Checkout").click();
        await page.locator("[placeholder*='Country']").pressSequentially("ind");
        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for(let i = 0; i < optionsCount; i++)
        {
            const text = await dropdown.locator("button").nth(i).textContent();
            if(text.trim()==='India')
            {
                await dropdown.locator("button").nth(i).click();
                break;
            }
            

        }
        page.pause();
        await page.locator(".field [type='text']").nth(1).fill("123");
        await page.locator(".field [type='text']").nth(2).fill("John C");
        await page.locator(".field [type='text']").nth(3).fill("ABCF12");
        


        await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email);
        await page.locator(".action__submit").click();
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
        const orderId = await page.locator(".em-spacer-1 label").nth(1).textContent();        
        console.log(orderId);
        await page.pause();
        await page.locator("[routerlink*='myorders']").first().waitFor();
        await page.locator("[routerlink*='myorders']").first().click();
        const orders = page.locator("[scope='row']");
        await orders.first().waitFor();
        const orderView = page.locator("text=View");
        const orderCount = await orders.count();
        
        for(let j=0; j<orderCount; j++)
        {      
            const actualOrderIdText = await orders.nth(j).textContent();          
            
            if(orderId.includes(actualOrderIdText))
            {
                console.log("order ID "+ actualOrderIdText + " available in orders!!");
                await orderView.nth(j+1).click();
                break;
            }
        }
    });