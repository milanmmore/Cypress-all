describe('Basic Auth', () => {
    it('TEstcase1', () => {
        cy.visit('https://authenticationtest.com/HTTPAuth',{
            auth: {
                username: 'user',   
                password: 'pass'
            }
        }) 
        cy.contains('Login Success').should('be.visible');
    });
    it('Testcase2', () => {
        cy.visit('https://user:pass@authenticationtest.com/HTTPAuth')
        cy.contains('Login Success').should('be.visible');
        cy.contains('Login Success').should('be.visible');
    });
    it('Testcase3', () => {
        cy.loginBasicAuth();
        cy.contains('Login Success').should('be.visible');
    });
    it('Testcase4', () => {
        cy.visit('https://authenticationtest.com/HTTPAuth',{
            auth: {
                user: Cypress.env('username'),
                pass: Cypress.env('password')
            }
        });
        cy.contains('Login Success').should('be.visible');
    });
});
