const{LoginPage} = require('./LoginPage');
const { DashboadPage } = require('./DashboardPage');

class POManager{

    constructor(page)
    {
        this.page = page;
        this.loginPgae = new LoginPage(this.page);
        this.dashboadPage = new DashboadPage(this.page);

    }

    getLoginPage()
    {
        return this.loginPgae;
    }

    getDashboardPage()
    {
        return this.dashboadPage;
    }

}

module.exports = {POManager};