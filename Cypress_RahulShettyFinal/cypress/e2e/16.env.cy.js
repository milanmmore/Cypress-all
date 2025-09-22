///<reference types="cypress"/>

describe('Verify test 1', function () {
    it('Verify the basic test', function () {
        cy.visit(Cypress.env('url'))
        // cy.get('input[type="search"]').type('ca')
        // cy.wait(2000)
        // cy.get('.product:visible').should('have.length', 4)
    })
})