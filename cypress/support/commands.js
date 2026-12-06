import authPage from '../pages/auth/auth-page';

Cypress.Commands.add('login', (username, password) => {
    function submitLogin(username, password) {
        cy.visit(Cypress.config('baseUrl'));
        authPage.typeUsername(username);
        authPage.typePassword(password);
        authPage.clickLoginButton();
    }

    if (username !== undefined && password !== undefined) {
        submitLogin(username, password);
        return;
    }

    return cy.env(['USER', 'PASSWORD'], { log: false }).then(({ USER, PASSWORD }) => {
        submitLogin(USER, PASSWORD);
    });
});
