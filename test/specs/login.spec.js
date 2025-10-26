import dashboardPage from "../pages/dashboard.page.js";
import loginPage from "../pages/login.page.js";

const validUsers = ['locked_out_user', 'visual_user', 'problem_user','performance_glitch_user','error_user'];

describe('Login Tests', () => {
    
    beforeEach(function() {
        console.log(`\n→ Starting test: ${this.currentTest.title}`);
    });

    afterEach(function() {
        const status = this.currentTest.state === 'passed' ? '✓' : '✗';
        console.log(`${status} Finished test: ${this.currentTest.title}\n`);
    });
    
    it('UC-1: should show error with empty credentials', async () => {
        // Given: User is on login page with filled credentials
        await loginPage.open();
        await loginPage.fillCredentials('test', '123');
        
        // When: User clears all fields and clicks login
        await loginPage.clearFields();
        await loginPage.loginButton.click();
        
        // Then: Error message should indicate username is required
        const error = await loginPage.getErrorText();
        expect(error).toContain('Username is required');
    });

    it('UC-2: should show error without password', async () => {
        // Given: User is on login page with filled credentials
        await loginPage.open();
        await loginPage.fillCredentials('usertest', '123123');
        
        // When: User clears password field and clicks login
        await loginPage.clearPassword();
        await loginPage.loginButton.click();
        
        // Then: Error message should indicate password is required
        const error = await loginPage.getErrorText();
        expect(error).toContain('Password is required');
    });

    // UC-3: Parametrized login tests with valid users
    validUsers.forEach((username) => {
        it(`UC-3: should validate user ${username}`, async () => {
            // Given: User is on login page
            await loginPage.open();
            // When: User attempts to login
            await loginPage.login(username,'secret_sauce');
            if (username === 'locked_out_user') { 
                const error = await loginPage.getErrorText();
                expect(error).toContain('Epic sadface: Sorry, this user has been locked out.');
            }
            else {
            // Then: Validate expected behavior for user type
            const pagetitle = await dashboardPage.pageTitle.isDisplayed();
            expect(pagetitle).toBe(true);
            const title = await dashboardPage.getTitle();
            expect(title).toContain('Swag Labs');
            }
        });
    });
});