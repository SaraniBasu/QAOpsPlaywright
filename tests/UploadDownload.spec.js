const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');

async function writeExcelTest(searchText, replaceText, change, filePath)
{
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    
    const output = await readExcel(worksheet, searchText);
    const cell = worksheet.getCell(output.row, output.column+change.columnChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText){
let output = {row:-1, column:-1};
    worksheet.eachRow((row, rowNumber)=>
    {
        row.eachCell((cell, cellNumber) =>
        {
            if(cell.value === searchText)
            {
                output.row = rowNumber;
                output.column = cellNumber;
            }
            
        }

        )
    }

)
    return output;
}



test('Updload Download Excel Validation', async ({page})=>

{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    // const downloadPromise = page.waitForEvent('download');
    await page.pause();

    // await page.getByRole('button', {name: 'Download'}).click();
    // await downloadPromise;
    // writeExcelTest("Mango", 1000, {rowChange: 0, columnChange: 2}, "C:/Users/basus/Downloads/download.xlsx");
    // await page.locator('#fileinput').setInputFiles("C:/Users/basus/Downloads/download.xlsx");

    const textSearch = 'Mango';
    const updateValue = '299';
    // const textLocator = page.getByText(searchText);
    // const desiredRow = await page.getByRole('row').filter({has: textLocator});
    // await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedVal);

      const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);


}
)