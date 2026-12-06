class AuthPage {
    locators = {
        logo: () => cy.get('div[class="login_logo"]'),
        usernameInput: () => cy.get('input[id="user-name"]', { log: false }),
        passwordInput: () => cy.get('input[id="password"]', { log: false }),
        errorMessage: () => cy.get('h3[data-test="error"]'),
        loginButton: () => cy.get('input[id="login-button"]'),
    };

    typeUsername(username) {
        this.locators.usernameInput().invoke({ log: false }, 'attr', 'type', 'password').type(username, { log: false });
    }

    typePassword(password) {
        this.locators.passwordInput().type(password, { log: false });
    }

    clickLoginButton() {
        this.locators.loginButton().click();
    }

    getErrorMessage() {
        return this.locators.errorMessage().invoke('text');
    }
}

module.exports = new AuthPage();
