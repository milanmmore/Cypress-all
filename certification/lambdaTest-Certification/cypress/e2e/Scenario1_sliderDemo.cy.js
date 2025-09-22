describe('lambdaTest Certification Scenario 1', () => {
  it('Moves slider to 95 and validates value 95 is shown', () => {
    // Step1 : Visit the LambdaTest slider demo page
    cy.visit('https://www.lambdatest.com/selenium-playground/')
    // Step 2: Click on “Drag & Drop Sliders”
    cy.contains('Drag & Drop Sliders').click();
    // Step 3: Find the slider with default value 15 and move it to 95
    cy.log("User Drag the Slider to 95");
    cy.get("input.sp__range[value='15']").invoke("val", "95").trigger("change");
    cy.log('Assert the Current State befor change:"15"');
    cy.get("#rangeSuccess").should("have.text", "15");
    cy.get("#rangeSuccess").invoke("val", "95").trigger("change");
    // Step 4: Validate the value of the slider is 95
    cy.log('Assert the Current State after change:"95"');
    cy.get("#rangeSuccess").should("have.text", "95");
  })
})
