describe('Login and Subscribe spec', () => {
  it('Login and subscribe to newsletter', () => {
    cy.visit('https://ecommerce-playground.lambdatest.io/index.php?route=account/login')
    cy.get('.input-email').type("milanmmore2025@gmail.com")
    cy.get()

  })

    it('Api testing', () => {
    cy.request()
  })
})