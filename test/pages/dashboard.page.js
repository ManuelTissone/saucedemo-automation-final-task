class DashboardPage {
    //Getters
    get pageTitle(){
        return $('//div[@class="app_logo"]');
    }
    //Methods
    async isDisplayed(){
        return await this.pageTitle.isDisplayed();
    }
    async getTitle(){
        return await this.pageTitle.getText();
    }
}

export default new DashboardPage();