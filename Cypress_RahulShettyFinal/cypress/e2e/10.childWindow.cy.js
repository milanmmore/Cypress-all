describe('Verify childWindow in cypress', () => {
    it('Verify new tab as child window', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('#opentab').then(function (el) {
            const url = el.prop('href')
            cy.visit(url)
            cy.origin(url, () => {
                cy.get('[href="about.html"]').first().click()
            })
        })
    })
})