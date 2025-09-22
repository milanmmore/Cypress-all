describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io');
    cy.get('#submit').should('be.visible');
  })
  it('passes', () => {
    cy.request("Fetch Data", () => {

    })
  })
})