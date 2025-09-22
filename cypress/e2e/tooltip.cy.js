describe('VArify Tooltip test in Cypress', () => {
    it('Testcase 1 - Tooltip text', () => {
        //add code here
        cy.visit('https://practice.expandtesting.com/tooltips');
        cy.get('#btn1').trigger('mouseover');
        cy.get('.tooltip-inner').should('be.visible').and('have.text', 'Tooltip on top');
    });
    it('Testcase 2 - Tooltip text', () => {
        //add code here
        cy.get('#btn2').trigger('mouseover');
        cy.get('.tooltip-inner').should('be.visible').and('have.text', 'Tooltip on right');
    });

});