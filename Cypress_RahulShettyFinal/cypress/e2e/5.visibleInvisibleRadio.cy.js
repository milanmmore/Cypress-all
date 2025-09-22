///<reference types="cypress"/>

describe('verify visible,invisible and radio button in cypress',function(){
    it('verify visible and invisible element',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('#displayed-text').should('be.visible')
        cy.get('#hide-textbox').click()
        cy.get('#displayed-text').should('not.be.visible')
        cy.get('#show-textbox').click()
        cy.get('#displayed-text').should('be.visible')
    })

    it('verify Radio button in cypress',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('input[value="radio1"]').check().should('be.checked')
        cy.get('input[value="radio2"]').check().should('be.checked')
        cy.get('input[value="radio1"]').should('not.be.checked')
    })
})