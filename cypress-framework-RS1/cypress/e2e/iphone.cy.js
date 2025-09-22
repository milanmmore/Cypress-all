
describe('Mobile Menu Test - iPhone 14', () => {
    it('should display mobile menu on iPhone 14', () => {
    cy.viewport('iphone-x'); // iPhone 14
    cy.visit('https://www.google.com/search?q=javascript+by+testers+talk'); // Visit the website
    cy.get('.mobile-menu').should('be.visible');
});
});