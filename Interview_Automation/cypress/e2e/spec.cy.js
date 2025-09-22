describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://GOOGLE.COM');
    console.log(cy.get('.lnXdpd').text());
  })

  
})