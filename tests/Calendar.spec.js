const {test, expect, selectors} = require('@playwright/test');

test.only('Calendar Validation', async ({page})=>
    {  
        const monthNumber = '6';
        const date = '15';
        const year = '2027';
        const expectedList = [monthNumber, date, year];


        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers"); 
        // await page.getByRole("Link", {name: "Top Deals"}).click();
        await page.locator(".react-date-picker").click();
        await page.locator(".react-calendar__navigation__label").click();
        await page.locator(".react-calendar__navigation__label").click();
        await page.getByText(year).click();
        // await page.getByText(monthNumber).click();
        await page.locator(".react-calendar__tile").nth(Number(monthNumber)-1).click();
        await page.locator("//abbr[text()='"+date+"']").click();

        const input = page.locator(".react-date-picker__inputGroup__input");
        // input.nth(i).waitFor();
        const inputCount = await input.count();


        for(let i=0; i<inputCount; i++)
        {
            
            const value = await input.nth(i).inputValue();
            expect(value).toEqual(expectedList[i+1]);
            
        }

    });