
class HomePage {
    visit() {
        cy.visit('https://practice.expandtesting.com/');
    }
    getTitle() {
        return cy.contains('Expand Testing Practice');
    } 
}
    export default HomePage;
    