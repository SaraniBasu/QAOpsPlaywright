class DashboadPage{

    constructor(page)
    {
        this.page = page;
        this.products = page.locator(".card-body"); 
        this.productsTexts = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*=cart]");

        
        // await page.locator("card-body").filter({hasText: productName}).
        // getByRole("button",{name: "Add To Cart"}).click();
    }

    async searchProductAddCart(productName){
        
        
        await this.productsTexts.first().waitFor();
        const titles = await this.productsTexts.allTextContents();
        console.log(titles);        
        const count = await this.products.count();
        for(let i=0; i< count; i++)
        {
            if(await this.products.nth(i).locator("b").textContent() === productName)
            {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
        

    }

    async navigateToCart(){
        await this.cart.click();
    }
}

module.exports = {DashboadPage};