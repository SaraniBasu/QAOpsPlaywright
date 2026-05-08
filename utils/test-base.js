const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder:
        {
             
    username : "John.does@gmail.com",
    password : "John@1234",
    productName : "ZARA COAT 3"
}
        
    }
)