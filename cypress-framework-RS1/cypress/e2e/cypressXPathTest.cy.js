describe('XPath Test Suite', () => {
    it('should find an element using XPath', () => {
        cy.visit('https://www.google.com/search?q=javascript+by+testers+talk');
        // Using XPath to find the search input field
        cy.xpath('#APjFqb').clear().type('API Testing by Testers Talk');

    });
    });
