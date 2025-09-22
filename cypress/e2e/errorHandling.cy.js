//****** How to Hanlde 4xx or 5xx calls in Cypress  ************//
describe('Error Handling in Cypress', () => {
    it('Testcase 1 - Handle 404 Error', () => {
        cy.request({
            method: 'GET',
            url: 'https://reqres.in/non-existent-page',
            failOnStatusCode: false // Prevent Cypress from failing the test on 404
        }).then((response) => {
            expect(response.status).to.eq(404);
            expect(response.body).to.include('Page not found');
        })
    });

    it('Testcase 2 - Handle 500 Error', () => {
        cy.intercept('GET', '/server-error', {
            statusCode: 500,
            body: 'Internal Server Error'
        }).as('get500');

        cy.visit('/server-error');
        cy.wait('@get500').its('response.statusCode').should('eq', 500);
    });
});
    it('Testcase 3 - Handle 404 Error', () => {
        cy.intercept('GET', '/non-existent-page', {
            statusCode: 404,
            body: 'Page not found'
        }).as('get404');

        cy.visit('/non-existent-page');
        cy.wait('@get404').its('response.statusCode').should('eq', 404);
    });

    it('Testcase 4 - Handle 500 Error', () => {
        cy.intercept('GET', '/server-error', {
            statusCode: 500,
            body: 'Internal Server Error'
        }).as('get500');

        cy.visit('/server-error');
        cy.wait('@get500').its('response.statusCode').should('eq', 500);
    });


