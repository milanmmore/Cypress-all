Feature: Verify E2E flow of application

@sanity
    Scenario: E2E flow of Ecommerce product delivary

        Given I am on ecommerce page
        When I login to the application
        And I add item in card and checkout
        And validate total price limit
        Then Select the country and Sumbit

    Scenario Outline: E2E flow of Ecommerce
        Given I am on ecommerce page
        When login the application
            | UserName           | PassWord |
            | rahulshettyacademy | learning |
        And I add item in card and checkout
        And validate total price limit
        Then Select the country and Sumbit


