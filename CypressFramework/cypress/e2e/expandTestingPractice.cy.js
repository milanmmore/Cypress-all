
import HomePage from '../pages/HomePage';
import InputPage from '../pages/InputPage';


describe('Expand Testing Practice Website', () => {
    const homePage = new HomePage();
    beforeEach(() => {
        homePage.visit('https://practice.expandtesting.com/');
    });

    it('should load HomePage', () => {
        homePage.title('Expand Testing Practice').should('be.visible');
    });

    it('Validate web Input', () => {
        
    });


})

    