///<reference types="cypress"/>

describe('Verify webTable in cypress', () => {
    it('Verify  Web Table from cypress', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('table[name="courses"] tr').each(($el, index, list) => {
            const txt = $el.find('td').eq(1).text()
            if (txt.includes('JMETER')) {
                cy.get('table[name="courses"] tr').eq(index).find('td').eq(2).then((price) => {
                    const coursePrice = price.text()
                    expect(coursePrice).to.contain(25)
                    expect(coursePrice).to.eql('25')
                })

            }
        })
    })
})