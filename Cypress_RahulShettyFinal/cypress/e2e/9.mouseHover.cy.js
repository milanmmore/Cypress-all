///<reference types="cypress"/>

describe('Verify the mouse hover in cypress',()=>{
it('Verify mouse hover',()=>{
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
    cy.get('#mousehover').invoke('show')
        cy.contains('Top').click({force:true})
        cy.url().should('have.contain','top')
    
   
})
})