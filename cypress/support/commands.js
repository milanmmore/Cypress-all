// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('loginBasicAuth', () => {
    cy.visit('https://authenticationtest.com/HTTPAuth', {
        auth: {
            username: 'user',
            password: 'pass'
        }
    })
})

Cypress.Commands.add('VerifyCountry', (country_code) => {
    switch (country_code) {
        case 'in':
            return 'India';
            break;
        case 'ca':
            return 'Canada (English)';
            break;
        case 'us':
            return 'United States';
            break;
        case 'uk':
            return 'United Kingdom';
            break;
        case 'au':
            return 'Australia';
            break;
        default:
            return 'India';
    }   
});
