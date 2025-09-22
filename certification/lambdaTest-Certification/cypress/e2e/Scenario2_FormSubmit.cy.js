describe("Cypress 101 Assignment One", () => {
  it("Cypress Form Submit Test", () => {
    // Step1 : Visit the LambdaTest slider demo page
    cy.log("Visit to the Application and change port to Samsung Note 9");
    cy.visit('https://www.lambdatest.com/selenium-playground/')
    cy.viewport("samsung-note9");
     // Step 2: Click on “Input Forms”
    cy.log("Click on Input Form Submit");
    cy.contains("Input Form Submit").click();
    cy.get("[name='name']").type("test_name");
    // Step 4: Fill in the form with the following details
    cy.get("#inputEmail4").type("test_email@gmail.com");
    cy.get("[name='password']").type("password@123");
    cy.get("[name='company']").type("test_company");

    cy.get("[name='website']").type("www.test_Website_com");
    cy.get("[name='city']").type("test_city");
    cy.get("[name='address_line1']").type("test_address_line1");
    cy.get("[name='address_line2']").type("test_address_line2");
    cy.get("[id='inputState']").type("test_state");
    cy.get("[name='zip']").type("213234");
    // Step 5: Click on submit button ans assert the form gets Submitted
    cy.get('.bg-lambda-900').click();

    cy.get("p.success-msg").should(
      "have.text",
      "Thanks for contacting us, we will get back to you shortly."
    );
    // Step 7: Perform Lighthouse audit
    cy.log("Perform performance audit");
    cy.lighthouse({
      performance: 90,
      accessibility: 90,
      bestPractices: 90,
      seo: 90,
      pwa: 90,
    }); 
    //Close the browser tab and session after the test
    cy.log("Close the browser tab and session after the test");
    cy.window().then((win) => {
      win.close();
    });
    cy.clearLocalStorage();
    cy.clearCookies();
    }
    );

});