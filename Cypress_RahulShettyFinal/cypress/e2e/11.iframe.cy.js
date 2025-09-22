///<reference types="cypress"/>
///<reference types="cypress-iframe"/>
import 'cypress-iframe';

describe('Verify iframe in cypress', () => {
    it('Verify iframe in cypress', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.frameLoaded('#courses-iframe')
        cy.iframe().find('.main-menu [href="mentorship"]:visible').click()
        cy.iframe().find('.inner-box h1').should('have.text', 'Mentorship')
    })
})
