
class LoginPage {
    get usernameField() {
        return $('//*[@id="user-name"]');
    }
    get passwordField() {
        return $('//*[@id="password"]');
    }
    get loginButton () {
        return $('//*[@id="login-button"]');
    }
    get errorMsg() {
        return $('//h3[@data-test="error"]');
    }
    async open(){
        await browser.url('/');
    }
    //Metodo login
    async login(username, password) {
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
        await this.loginButton.click();
    }
    //Metodo Fill
    async fillCredentials(username, password) {
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
    }
    // Using .keys() instead of .clearValue() because SauceDemo's validation
    // only triggers on keyboard events, not programmatic DOM changes
    // Helper method to clear any field using keyboard simulation
    async clearField(field) {
        await field.click();
        await browser.keys(['Control', 'a']);
        await browser.keys('Backspace');
    }


    async clearFields() {
        await this.clearField(this.usernameField);
        await this.clearField(this.passwordField);
    }

    async clearPassword() {
        await this.clearField(this.passwordField);
    }
    
    //Metodo para tomar el errorText
    async getErrorText(){
        const error = await this.errorMsg.getText();
        return error;
    }
    async isErrorDisplayed(){
        const isVisible= await this.errorMsg.isDisplayed();
        return isVisible;
    }
}
export default new LoginPage();
