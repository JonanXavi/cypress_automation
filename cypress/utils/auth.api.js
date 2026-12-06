export function getAuthToken() {
    cy.log('Authenticate Booking API');
    return cy.task('authenticateApi', null, { log: false });
}
