import 'cypress-iframe';
describe('iFrames Demo Test Suite', () => {
    it('should interact with elements inside an iframe', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
        
        // Access the iframe and its contents
        cy.get('#courses-iframe').then($iframe => {
            const $body = $iframe.contents().find('body');
            cy.wrap($body).find('.btn').contains('JOIN NOW').click(); // Click the button inside the iframe
        });
    });
});


