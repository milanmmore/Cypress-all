///<reference types="cypress"/>

describe('Verify simple alert,confirm alert in cypress',()=>{
    it('verify simple alert',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.on('window:alert',(str)=>{
            expect (str).to.equal('Hello , share this practice page and share your knowledge')
            return true
        })
        cy.get('[id="alertbtn"]').click()
    })

    it('verify confirm alert by clicking ok',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.on('window:confirm',(str)=>{
            expect (str).to.equal('Hello , Are you sure you want to confirm?')
            return true
        })
        cy.get('[id="confirmbtn"]').click()
    })

    it('verify confirm alert by clicking cancel',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.on('window:confirm',(str)=>{
            expect (str).to.equal('Hello , Are you sure you want to confirm?')
            return false
        })
        cy.get('[id="confirmbtn"]').click()
    })

})