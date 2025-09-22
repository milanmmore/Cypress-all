///<reference types="cypress"/>

describe('Handling new tab in cypress', () => {

    it('Handling childwindow in cypress', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('#opentab').invoke('removeAttr', 'target').click()
        cy.origin('https://www.qaclickacademy.com/', () => {
            cy.get('[href="about.html"]').first().click()
            cy.wait(2000)
            cy.get('.mt-50 h2').should('contain', 'QAClick')
        })
    })
})