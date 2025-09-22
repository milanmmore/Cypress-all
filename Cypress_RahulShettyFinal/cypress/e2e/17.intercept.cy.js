///refrence types="cypress"

describe('Verify cypress intercept request', function () {
    it('cypress intercept request', function () {
        cy.intercept
            ({
                url: "https://jsonplaceholder.cypress.io/comments/1",
                method: "GET"

            }
            ).as('getRequest')

        cy.visit('https://example.cypress.io/commands/network-requests')
        cy.contains('Get Comment').click()
        cy.wait('@getRequest').its('response.statusCode').should('eql', 200)
    })


})