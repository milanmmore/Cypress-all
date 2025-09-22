///<reference types="cypress"/>

describe('Verify calender in cypress', () => {
    it('Verify calender in cypress', () => {
        let year = "2025"
        let month = '2'
        let day = "13"
        let expectedVal = [month, day, year]
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers')
        cy.get('.react-date-picker__calendar-button').click()
        cy.get('.react-calendar__navigation__label').click()
        cy.get('.react-calendar__navigation__label').click()
        cy.get('.react-calendar__decade-view__years__year').each(($el, index) => {
            if ($el.text().includes(year)) {
                cy.wrap($el).click()
            }
        })

        //cy.contains('button',year).click()
        cy.get('.react-calendar__year-view__months__month abbr').eq(Number(month) - 1).click()
        cy.contains('button', day).click()

        cy.get('.react-date-picker__inputGroup input:visible').each((el, index) => {
            let val = el.prop('value')
            cy.log(val)
            expect(val).to.eql(expectedVal[index])

        })

    })
})