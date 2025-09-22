//Explain Cypress Architecture
// Cypress Architecture consists of several key components that work together to enable end-to-end testing of web applications. Here’s a breakdown of its architecture:
// 1. **Test Runner**: The Test Runner is the core component of Cypress. It provides a user interface where tests can be written, executed, and debugged. It runs in the browser and displays the results of the tests in real-time.
// 2. **Cypress Server**: The Cypress Server acts as a bridge between the Test Runner and the application being tested. It serves the test files and manages the communication between the Test Runner and the browser.
// 3. **Browser**: Cypress runs tests in a real browser environment, allowing it to interact with the application as a user would. It supports multiple browsers like Chrome, Firefox, and Edge.
// 4. **Command Queue**: Cypress uses a command queue to manage the execution of commands in a controlled manner. Each command is executed in the order it was added to the queue, ensuring that tests run predictably.
// 5. **Assertions**: Cypress provides built-in assertions that allow developers to verify the state of the application at various points during the test execution. These assertions are executed in the context of the application being tested.
// 6. **Plugins**: Cypress supports plugins that can extend its functionality. Plugins can be used to add custom commands, modify the behavior of tests, or integrate with other tools.
// 7. **Configuration**: Cypress allows for extensive configuration options, enabling developers to customize the behavior of tests, set environment variables, and define global settings.
// 8. **Network Control**: Cypress provides the ability to control network requests, allowing developers to stub or intercept HTTP requests and responses. This is useful for testing edge cases and simulating different server responses.
// 9. **Time Travel**: Cypress has a unique feature called time travel, which allows developers to see the state of the application at each step of the test execution. This makes debugging easier and helps identify issues quickly.
// 10. **Screenshots and Videos**: Cypress can automatically capture screenshots and videos of test runs, providing visual feedback that can be useful for debugging and reporting.
// Overall, Cypress Architecture is designed to provide a robust and user-friendly environment for writing and executing end-to-end tests, making it a popular choice among developers for testing web applications.
// Cypress Architecture is built to provide a seamless and efficient testing experience, allowing developers to focus on writing tests rather than managing the complexities of test execution.
// Cypress Architecture is designed to provide a seamless and efficient testing experience, allowing developers to focus on writing tests rather than managing the complexities of test execution.

//Behind this tool is a Node Server process. The Node Server proces and Cypress consistently syncronize, communicate and execute tasks on behalf of each other. Cyress also Operates at a network layer by altering and reading web traffic simulteneously.

//primary features of Cypress Architecture include:
// 1. **Real-time Reloads**: Cypress automatically reloads tests when changes are made, providing instant feedback.
// 2. **Automatic Waiting**: Cypress automatically waits for commands and assertions to complete, eliminating the need for manual waits or timeouts.
// 3. **Debugging Capabilities**: Cypress provides powerful debugging tools, including time travel, which allows developers to see the state of the application at each step of the test execution.
// 4. **Network Control**: Cypress allows developers to stub and intercept network requests, enabling testing of various scenarios without relying on the actual backend.
// 5. **Cross-Browser Testing**: Cypress supports multiple browsers, allowing developers to test their applications across different environments.
// 6. **Plugins and Custom Commands**: Cypress supports plugins and custom commands, enabling developers to extend its functionality and tailor it to their specific testing needs.
// 7. **Screenshots and Videos**: Cypress can capture screenshots and videos of test runs, providing visual feedback for debugging and reporting.
// 8. **Configuration Options**: Cypress offers extensive configuration options, allowing developers to customize the behavior of tests, set environment variables, and define global settings.
// 9. **Assertions**: Cypress provides built-in assertions that allow developers to verify the state of the application at various points during the test execution.
// 10. **Command Queue**: Cypress uses a command queue to manage the execution of commands in a controlled manner, ensuring predictable test runs.
// 11. **Time Travel**: Cypress allows developers to see the state of the application at each step of the test execution, making debugging easier and helping identify issues quickly.
// 12. **Test Runner**: The Test Runner provides a user interface for writing, executing, and debugging tests, making it easy to interact with the testing environment.
// 13. **Cypress Server**: The Cypress Server acts as a bridge between the Test Runner and the application being tested, managing communication and serving test files.
// 14. **Browser Support**: Cypress supports multiple browsers like Chrome, Firefox, and Edge, allowing developers to test their applications in different environments.
// 15. **Plugins**: Cypress supports plugins that can extend its functionality, allowing developers to add custom commands, modify test behavior, or integrate with other tools


//disadvatages of Cypress
// 1. **Limited Browser Support**: Cypress primarily supports Chrome, Firefox, and Edge, which may not be sufficient for applications that require testing in other browsers like Safari or Internet Explorer.
// 2. **No Native Mobile Testing**: Cypress is designed for web applications and does not support native mobile app testing, which may limit its use in mobile development environments.
// 3. **Single Origin Policy**: Cypress operates under the same-origin policy, which means it cannot test applications that require cross-origin requests without additional configuration.
// 4. **Steep Learning Curve**: While Cypress provides powerful features, it may have a steep learning curve for developers who are new to end-to-end testing or the Cypress framework itself.
// 5. **Limited Support for Shadow DOM**: Cypress has limited support for testing elements within the Shadow DOM, which may pose challenges for applications that heavily utilize this feature.
// 6. **Resource Intensive**: Cypress can be resource-intensive, especially for large test suites, which may lead to performance issues on lower-end machines.
// 7. **Limited Parallelization**: Cypress does not natively support parallel test execution, which can slow down the overall testing process for large applications.
// 8. **Dependency on Node.js**: Cypress requires a Node.js environment to run, which may not be suitable for all development setups or environments.
// 9. **Limited Community Support**: Compared to other testing frameworks, Cypress has a smaller community, which may result in fewer resources, plugins, and third-party integrations available for developers.
// 10. **No Built-in Reporting**: Cypress does not provide built-in reporting features, requiring developers to use third-party tools or plugins for test reporting and analysis.
// Cypress Architecture is designed to provide a robust and user-friendly environment for writing and executing end-to-end tests, making it a popular choice among developers for testing web applications.

//What are the testing frameworks that Cypress supports?
// Cypress primarily supports its own testing framework, which is built around Mocha and Chai. However, it can also be integrated with other testing frameworks and libraries to enhance its functionality. Here are some of the key frameworks and libraries that Cypress supports or can be used with:
// 1. **Mocha**: Cypress uses Mocha as its default test runner, allowing developers to write tests using Mocha's syntax and features.
// 2. **Chai**: Chai is an assertion library that works seamlessly with Cypress, providing a rich set of assertions for testing.
// 3. **Sinon**: Sinon is a library for creating spies, mocks, and stubs, which can be used in conjunction with Cypress to test functions and methods.
// 4. **Jest**: While Cypress is not built on Jest, it can be used alongside Jest for unit testing and integration testing, allowing developers to leverage Jest's features for specific test cases.
// 5. **Cucumber**: Cypress can be integrated with Cucumber to write tests in a behavior-driven development (BDD) style, allowing for more readable and maintainable test cases.
// 6. **Ava**: Although not as common, Cypress can be used with Ava for running tests, especially for those who prefer its minimalistic approach.
// 7. **QUnit**: Cypress can also be used with QUnit, although this is less common compared to Mocha and Chai.
// 8. **Custom Commands**: Cypress allows developers to create custom commands, which can be used to extend its functionality and integrate with other libraries or frameworks.
// 9. **Plugins**: Cypress supports a wide range of plugins that can enhance its capabilities, including plugins for reporting, code coverage, and more.
// 10. **TypeScript**: Cypress has built-in support for TypeScript, allowing developers to write tests in TypeScript while leveraging its type-checking features.
// 11. **ESLint**: Cypress can be configured to work with ESLint for linting test code, ensuring code quality and consistency.
// 12. **Prettier**: Cypress can be integrated with Prettier for code formatting, ensuring that test code adheres to a consistent style.
// 13. **Webpack**: Cypress can be configured to work with Webpack, allowing developers to bundle their test code and dependencies efficiently.
// 14. **Babel**: Cypress can be used with Babel to transpile modern JavaScript code, enabling the use of the latest language features in tests.
// 15. **Cypress Testing Library**: This library provides additional utilities for testing React, Vue, and Angular applications, making it easier to write tests that interact with the DOM.
// 16. **Cypress Real Events**: This plugin allows Cypress to simulate real user interactions, such as mouse movements and keyboard events, providing a more realistic testing environment.
// 17. **Cypress Image Snapshot**: This plugin allows for visual regression testing by comparing screenshots of the application at different stages of development.
// 18. **Cypress Accessibility Testing**: This plugin enables accessibility testing within Cypress, helping developers ensure their applications are accessible to all users.
// 19. **Cypress Dashboard Service**: While not a testing framework, the Cypress Dashboard Service provides advanced features like parallel test execution, test analytics, and video recording of test runs.
// 20. **Cypress Studio**: This feature allows developers to record tests interactively, generating Cypress commands based on user interactions with the application.
// 21. **Cypress Component Testing**: Cypress supports component testing, allowing developers to test individual components in isolation, which is particularly useful for frameworks like React, Vue, and Angular.
// 22. **Cypress E2E Testing**: Cypress is primarily known for its end-to-end (E2E) testing capabilities, allowing developers to test entire user flows and interactions within the application.
// 23. **Cypress Unit Testing**: While Cypress is primarily an E2E testing tool, it can also be used for unit testing, especially for testing small functions or methods in isolation.
// 24. **Cypress Integration Testing**: Cypress can be used for integration testing, allowing developers to test how different parts of the application work together.
// 25. **Cypress Performance Testing**: While not its primary focus, Cypress can be used for basic performance testing by measuring the time taken for various actions and interactions within the application.
// 26. **Cypress Security Testing**: Cypress can be used for basic security testing, such as checking for vulnerabilities in the application or ensuring that sensitive data is handled securely.
// 27. **Cypress API Testing**: Cypress can be used to test APIs by making HTTP requests and verifying the responses, allowing developers to ensure that their backend services are functioning correctly.
// 28. **Cypress Visual Testing**: Cypress can be used for visual testing by capturing screenshots and comparing them to baseline images, ensuring that the UI remains consistent across changes.
// 29. **Cypress Data-Driven Testing**: Cypress can be used for data-driven testing by parameterizing tests with different sets of data, allowing developers to test various scenarios with minimal code duplication.
// 30. **Cypress Cross-Browser Testing**: Cypress supports cross-browser testing, allowing developers to run tests in different browsers to ensure compatibility and consistent behavior across environments.
// 31. **Cypress Continuous Integration (CI)**: Cypress can be integrated with CI/CD pipelines, allowing tests to be run automatically as part of the build process, ensuring that code changes do not break existing functionality.
// 32. **Cypress Code Coverage**: Cypress can be used with code coverage tools to measure the effectiveness of tests and identify untested code paths, helping developers improve test coverage.
// 33. **Cypress Test Reporting**: Cypress can be integrated with various reporting tools to generate detailed test reports, providing insights into test results and helping identify issues quickly.
// 34. **Cypress Test Data Management**: Cypress can be used to manage test data, allowing developers to create, update, and delete data as part of the testing process, ensuring that tests run with the correct data context.
// 35. **Cypress Test Environment Management**: Cypress allows developers to manage different test environments, enabling tests to run against various configurations and setups.
// 36. **Cypress Test Isolation**: Cypress provides features for test isolation, ensuring that tests do not interfere with each other and can run independently, which is crucial for maintaining test reliability.
// 37. **Cypress Test Parallelization**: Cypress supports parallel test execution, allowing tests to be run concurrently across multiple machines or processes, speeding up the overall testing process.
// 38. **Cypress Test Flakiness Management**: Cypress provides tools and techniques to manage test flakiness, helping developers identify and resolve issues that cause tests to fail intermittently.
// 39. **Cypress Test Maintenance**: Cypress provides features for test maintenance, allowing developers to easily update and refactor tests as the application evolves, ensuring that tests remain relevant and effective.
// 40. **Cypress Test Best Practices**: Cypress encourages best practices for writing tests, such as keeping tests small and focused, using descriptive names, and organizing tests logically, which helps maintain a clean and efficient test suite.
// 41. **Cypress Test Debugging**: Cypress provides powerful debugging tools, including time travel and detailed error messages, making it easier for developers to identify and fix issues in their tests.
// 42. **Cypress Test Scalability**: Cypress is designed to scale with the application, allowing developers to add new tests as the application grows without significant performance degradation.
// 43. **Cypress Test Collaboration**: Cypress supports collaboration among team members, allowing developers to share tests, configurations, and results easily, fostering a collaborative testing environment.
// 44. **Cypress Test Documentation**: Cypress encourages documentation of tests, making it easier for team members to understand the purpose and functionality of each test, which is crucial for maintaining a healthy test suite.
// 45. **Cypress Test Versioning**: Cypress supports versioning of tests, allowing developers to track changes over time and revert to previous versions if necessary, ensuring test stability.
// 46. **Cypress Test Customization**: Cypress allows for extensive customization of tests, enabling developers to tailor the testing framework to their specific needs and preferences.
// 47. **Cypress Test Automation**: Cypress is primarily an automation testing tool, allowing developers to automate end-to-end tests, reducing manual testing efforts and improving efficiency.
// 48. **Cypress Test Integration**: Cypress can be integrated with various tools and services, such as version control systems, issue trackers, and CI/CD platforms, enhancing the overall testing workflow.
// 49. **Cypress Test Security**: Cypress provides features for testing the security of web applications, allowing developers to identify vulnerabilities and ensure that their applications are secure.
// 50. **Cypress Test Community**: Cypress has a growing community of users and contributors, providing a wealth of resources, plugins, and support for developers using the framework.
// 51. **Cypress Test Ecosystem**: Cypress has a rich ecosystem of plugins, tools, and resources that enhance its capabilities and provide additional features for developers.
// 52. **Cypress Test Best Practices**: Cypress encourages best practices for writing and organizing tests, helping developers maintain a clean and efficient test suite.
// 53. **Cypress Test Performance**: Cypress is designed for high performance, allowing tests to run quickly and efficiently, even for large test suites.


//components of Cypress?
// Cypress consists of several key components that work together to provide a comprehensive testing framework. Here are the main components of Cypress:
// 1. **Cypress Test Runner**: The Test Runner is the core component of Cypress, providing a user interface for writing, executing, and debugging tests. It runs in the browser and displays test results in real-time.
// 2. **Cypress Server**: The Cypress Server acts as a bridge between the Test Runner and the application being tested. It serves test files and manages communication between the Test Runner and the browser.
// 3. **Cypress Commands**: Cypress provides a rich set of built-in commands that allow developers to interact with the application being tested. These commands include actions like clicking buttons, filling out forms, and asserting conditions.
// 4. **Cypress Assertions**: Cypress includes built-in assertions that allow developers to verify the state of the application at various points during test execution. These assertions help ensure that the application behaves as expected.
// 5. **Cypress Plugins**: Cypress supports plugins that can extend its functionality. Plugins can be used to add custom commands, modify test behavior, or integrate with other tools and services.
// 6. **Cypress Configuration**: Cypress allows for extensive configuration options, enabling developers to customize the behavior of tests, set environment variables, and define global settings.
// 7. **Cypress Network Control**: Cypress provides the ability to control network requests, allowing developers to stub or intercept HTTP requests and responses. This is useful for testing edge cases and simulating different server responses.
// 8. **Cypress Time Travel**: Cypress has a unique feature called time travel, which allows developers to see the state of the application at each step of the test execution. This makes debugging easier and helps identify issues quickly.
// 9. **Cypress Screenshots and Videos**: Cypress can automatically capture screenshots and videos of test runs, providing visual feedback that can be useful for debugging and reporting.
// 10. **Cypress Command Queue**: Cypress uses a command queue to manage the execution of commands in a controlled manner. Each command is executed in the order it was added to the queue, ensuring predictable test runs.
// 11. **Cypress Test Files**: Cypress tests are written in JavaScript and stored in test files. These files can be organized into directories and can include multiple test cases.
// 12. **Cypress Fixtures**: Fixtures are static files that can be used to provide test data for Cypress tests. They can be JSON, CSV, or other formats and are useful for setting up test scenarios.
// 13. **Cypress Support Files**: Support files are used to define custom commands, global configurations, and other reusable code that can be shared across multiple test files.
// 14. **Cypress Dashboard Service**: The Cypress Dashboard Service provides advanced features like parallel test execution, test analytics, and video recording of test runs. It helps teams manage and monitor their test runs effectively.
// 15. **Cypress Component Testing**: Cypress supports component testing, allowing developers to test individual components in isolation, which is particularly useful for frameworks like React, Vue, and Angular.
// 16. **Cypress E2E Testing**: Cypress is primarily known for its end-to-end (E2E) testing capabilities, allowing developers to test entire user flows and interactions within the application.
// 17. **Cypress Unit Testing**: While Cypress is primarily an E2E testing tool, it can also be used for unit testing, especially for testing small functions or methods in isolation.
// 18. **Cypress Integration Testing**: Cypress can be used for integration testing, allowing developers to test how different parts of the application work together.
// 19. **Cypress Performance Testing**: While not its primary focus, Cypress can be used for basic performance testing by measuring the time taken for various actions and interactions within the application.
// 20. **Cypress Security Testing**: Cypress can be used for basic security testing, such as checking for vulnerabilities in the application or ensuring that sensitive data is handled securely.
// 21. **Cypress API Testing**: Cypress can be used to test APIs by making HTTP requests and verifying the responses, allowing developers to ensure that their backend services are functioning correctly.
// 22. **Cypress Visual Testing**: Cypress can be used for visual testing by capturing screenshots and comparing them to baseline images, ensuring that the UI remains consistent across changes.
// 23. **Cypress Data-Driven Testing**: Cypress can be used for data-driven testing by parameterizing tests with different sets of data, allowing developers to test various scenarios with minimal code duplication.
// 24. **Cypress Cross-Browser Testing**: Cypress supports cross-browser testing, allowing developers to run tests in different browsers to ensure compatibility and consistent behavior across environments.


//What selectors does Cypress support?
// Cypress supports a variety of selectors to interact with elements in the DOM. Here are the main types of selectors that Cypress supports:
// 1. **CSS Selectors**: Cypress supports standard CSS selectors, allowing developers to select elements based on their class, ID, attributes, and other CSS properties. For example:
// ```javascript
cy.get('.my-class'); // Selects elements with the class "my-class"
cy.get('#my-id'); // Selects the element with the ID "my-id"
cy.get('input[type="text"]'); // Selects input elements of type text
cy.get('button[disabled]'); // Selects disabled button elements
cy.get('div > p'); // Selects <p> elements that are direct children of <div>
cy.get('a[href^="https://"]'); // Selects <a> elements with href attributes starting with "https://"
cy.get('ul li:nth-child(2)'); // Selects the second <li> element within a <ul>
cy.get('input[name="username"]'); // Selects input elements with the name attribute "username"  
cy.get('form#login-form input'); // Selects input elements within a form with the ID "login-form"
cy.get('div[data-test="submit-button"]'); // Selects <div> elements with a data-test attribute of "submit-button"
cy.get('span[class*="highlight"]'); // Selects <span> elements with a class that contains "highlight"
cy.get('input[placeholder="Search"]'); // Selects input elements with a placeholder attribute of "Search"
cy.get('button:contains("Submit")'); // Selects button elements that contain the text "Submit"
cy.get('div[style*="background-color: red"]'); // Selects <div> elements with a style attribute containing "background-color: red"
cy.get('input[type="checkbox"]:checked'); // Selects checked checkbox input elements
cy.get('select option:selected'); // Selects selected options within a <select> element
cy.get('a[href$=".pdf"]'); // Selects <a> elements with href attributes ending with ".pdf"
cy.get('img[alt="Logo"]'); // Selects <img> elements with an alt attribute of "Logo"
cy.get('input[type="radio"][value="yes"]'); // Selects radio input elements with a value of "yes"
cy.get('div[class^="card-"]'); // Selects <div> elements with a class that starts
// with "card-"
cy.get('button[aria-label="Close"]'); // Selects button elements with an aria-label of "Close"
cy.get('input[data-cy="email-input"]'); // Selects input elements with a data-cy attribute of "email-input"
cy.get('div[role="alert"]'); // Selects <div> elements with a role attribute of "alert"
cy.get('span[title="Tooltip"]'); // Selects <span> elements with a title attribute of "Tooltip"
cy.get('input[autocomplete="off"]'); // Selects input elements with autocomplete set to "off"
cy.get('button[tabindex="0"]'); // Selects button elements with a tabindex of "0"

//cy.Request format for method 'GET'
cy.request('GET', '/api/users'); // Sends a GET request to the specified endpoint
cy.request({
  method: 'GET', // HTTP method (GET, POST, PUT, DELETE, etc.)
  url: 'https://api.example.com/data', // URL to send the request to
  headers: { // Optional headers
    'Content-Type': 'application/json',
    'Authorization': 'Bearer your_token_here'
  },
  body: { // Optional request body for POST/PUT requests
    key1: 'value1',
    key2: 'value2'
  },
  qs: { // Optional query string parameters
    param1: 'value1',
    param2: 'value2'
  },
  timeout: 10000, // Optional timeout in milliseconds
  failOnStatusCode: false // Prevents Cypress from failing the test on non-2xx status codes
}).then((response) => {
  // Handle the response here
  expect(response.status).to.eq(200); // Example assertion
});

//How will you access Shadow DOM Element in Cypress?
// Cypress provides a way to access Shadow DOM elements using the `shadow` command. Here’s how you can access Shadow DOM elements in Cypress:
cy.get('host-element').shadow().find('shadow-element'); // Accessing a shadow DOM element
// Example: Accessing a button inside a shadow DOM
cy.get('my-component').shadow().find('button.submit-button').click(); // Clicks a button inside a shadow DOM

//How to access an element inside an iframe in Cypress?
// Cypress does not have built-in support for iframes, but you can access elements inside an iframe using a custom command. Here’s how you can do it:
Cypress.Commands.add('getIframeBody', (iframeSelector) => {
  return cy.get(iframeSelector)
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap);
});
// Usage example:
cy.getIframeBody('iframe#my-iframe')
  .find('button#submit-button')
  .click(); // Clicks a button inside the iframe
// This custom command retrieves the body of the iframe and allows you to interact with elements inside it.
// Note: Make sure to handle any potential cross-origin issues when working with iframes, as Cypress may not be able to access iframes from different origins due to security restrictions.


//How to handle alerts in Cypress?
// Cypress provides built-in support for handling alerts, confirms, and prompts. You can use the `cy.on` command to listen for these events and handle them accordingly. Here’s how you can handle alerts in Cypress:
// Handling alerts
cy.on('window:alert', (text) => {
  expect(text).to.equal('Expected alert message'); // Assert the alert message
});
// Handling confirms
cy.on('window:confirm', (text) => {
  expect(text).to.equal('Expected confirm message'); // Assert the confirm message
  return true; // Return true to accept the confirm dialog
});
// Handling prompts
cy.on('window:prompt', (text) => {
  expect(text).to.equal('Expected prompt message'); // Assert the prompt message
  return 'Response to prompt'; // Return a response to the prompt dialog
});
// Example usage in a test
cy.visit('https://example.com');
cy.get('button#alert-button').click(); // Clicks a button that triggers an alert
cy.get('button#confirm-button').click(); // Clicks a button that triggers a confirm dialog
cy.get('button#prompt-button').click(); // Clicks a button that triggers a prompt dialog
// Note: Cypress automatically handles alerts, confirms, and prompts by default, so you may not need to explicitly handle them unless you want to assert their messages or perform specific actions based on their content.
//How to handle file uploads in Cypress?
// Cypress provides a way to handle file uploads using the `cy.fixture` command to load a file and the `cy.get` command to interact with the file input element. Here’s how you can handle file uploads in Cypress:
Cypress.Commands.add('uploadFile', (selector, fileName) => {
    cy.get(selector).then((input) => {
        cy.fixture(fileName).then((fileContent) => {
        const blob = Cypress.Blob.base64StringToBlob(fileContent, 'application/octet-stream');
        const file = new File([blob], fileName, { type: 'application/octet-stream' });
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        input[0].files = dataTransfer.files;
        cy.wrap(input).trigger('change', { force: true });
        });
    });
    }
);
// Usage example:
cy.visit('https://example.com');
cy.uploadFile('input[type="file"]', 'example.txt'); // Uploads a file named 'example.txt'
// Note: Make sure to place the file you want to upload in the `cypress/fixtures` directory, as Cypress will look for files in that location.

// How to handle network requests in Cypress?
// Cypress provides built-in support for handling network requests, allowing you to intercept, stub, and modify HTTP requests and responses. Here’s how you can handle network requests in Cypress:
// Intercepting network requests
cy.intercept('GET', '/api/users').as('getUsers'); // Intercepts GET requests to the specified endpoint
cy.visit('https://example.com');
cy.wait('@getUsers').then((interception) => {
  expect(interception.response.statusCode).to.equal(200); // Assert the response status code
});
// Stubbing network requests
cy.intercept('POST', '/api/users', {
  statusCode: 201,
  body: { id: 1, name: 'John Doe' } // Stubbed response
}).as('createUser');
cy.get('button#create-user').click(); // Clicks a button that triggers the POST request
cy.wait('@createUser').then((interception) => {
  expect(interception.response.body).to.have.property('id', 1); // Assert the response body
});
// Modifying network requests
cy.intercept('PUT', '/api/users/1', (req) => {
  req.body.name = 'Jane Doe'; // Modify the request body
}).as('updateUser');
cy.get('button#update-user').click(); // Clicks a button that triggers the PUT request
cy.wait('@updateUser').then((interception) => {
  expect(interception.request.body).to.have.property('name', 'Jane Doe'); // Assert the modified request body
});
// Handling network errors
cy.intercept('GET', '/api/users', {
  statusCode: 500,
  body: { error: 'Internal Server Error' } // Simulate a server error
}).as('getUsersError');
cy.visit('https://example.com');
cy.wait('@getUsersError').then((interception) => {
  expect(interception.response.statusCode).to.equal(500); // Assert the error status code
  expect(interception.response.body).to.have.property('error', 'Internal Server Error'); // Assert the error message
});
// Note: Cypress automatically waits for network requests to complete, so you can use the `cy.wait` command to wait for specific requests to finish before proceeding with assertions or further actions.

// How to handle timeouts in Cypress?
// Cypress provides built-in support for handling timeouts, allowing you to specify how long to wait for commands and assertions to complete. Here’s how you can handle timeouts in Cypress:
// Setting global timeout
Cypress.config('defaultCommandTimeout', 10000); // Sets the default command timeout to 10 seconds
// Setting timeout for specific commands
cy.get('button#submit', { timeout: 5000 }) // Sets a timeout of 5 seconds for this command
  .click(); // Clicks the button if it appears within the specified timeout
// Setting timeout for assertions
cy.get('input#username')
  .should('have.value', 'testuser', { timeout: 3000 }) // Asserts that the input value is 'testuser' within 3 seconds
cy.get('div#message')
    .should('contain', 'Success', { timeout: 2000 }) // Asserts that the div contains 'Success' within 2 seconds
// Handling timeouts for network requests
cy.intercept('GET', '/api/data').as('getData');
cy.visit('https://example.com');
cy.wait('@getData', { timeout: 15000 }) // Waits for the network request to complete within 15 seconds
  .then((interception) => {
    expect(interception.response.statusCode).to.equal(200); // Assert the response status code
  });
// Handling timeouts for custom commands
Cypress.Commands.add('waitForElement', (selector, timeout = 5000) => {
  cy.get(selector, { timeout }).should('be.visible'); // Waits for the element to be visible within the specified timeout
});
// Usage example:
cy.waitForElement('button#load-more', 8000) // Waits for the button to be visible within 8 seconds
  .click(); // Clicks the button once it becomes visible
// Note: Cypress automatically retries commands and assertions until they pass or the specified timeout is reached, making it easier to handle asynchronous behavior in tests. You can also use the `cy.wait` command to pause test execution for a specific duration if needed.

// How to handle retries in Cypress?
// Cypress provides built-in support for retries, allowing you to automatically retry commands and assertions until they pass or the specified timeout is reached. Here’s how you can handle retries in Cypress:
// Global retry configuration
Cypress.config('retries', {
  runMode: 2, // Number of retries in run mode (default is 0)
  openMode: 0 // Number of retries in open mode (default is 0)
});
// Setting retries for specific commands
cy.get('button#submit', { retryOnStatusCodeFailure: true }) // Retries the command if the status code is not 2xx
  .click(); // Clicks the button, retrying if it fails due to a non-2xx status code
// Setting retries for specific assertions
cy.get('input#username')
  .should('have.value', 'testuser', { retryOnError: true }) // Retries the assertion if it fails
  .then(() => {
    // Additional actions after the assertion passes
  });
// Handling retries for network requests
cy.intercept('GET', '/api/data').as('getData');
cy.visit('https://example.com');
cy.wait('@getData', { retryOnError: true }) // Retries the network request if it fails
  .then((interception) => {
    expect(interception.response.statusCode).to.equal(200); // Assert the response status code
  });
// Handling retries for custom commands
Cypress.Commands.add('waitForElement', (selector, timeout = 5000) => {
  cy.get(selector, { timeout, retryOnError: true }) // Retries the command if it fails
    .should('be.visible'); // Asserts that the element is visible
});
// Usage example:
cy.waitForElement('button#load-more', 8000) // Waits for the button to be visible within 8 seconds, retrying if it fails
  .click(); // Clicks the button once it becomes visible
// Note: Cypress automatically retries commands and assertions until they pass or the specified timeout is reached. You can also use the `cy.wait` command to pause test execution for a specific duration if needed. Additionally, you can configure retries globally or for specific commands and assertions to improve test reliability in flaky environments.

// How to handle asynchronous operations in Cypress?
// Cypress is designed to handle asynchronous operations seamlessly, allowing you to write tests that interact with elements and perform actions without worrying about timing issues. Here’s how you can handle asynchronous operations in Cypress:
// Using built-in commands
cy.get('button#submit').click(); // Clicks a button asynchronously
cy.get('input#username').type('testuser'); // Types text into an input field asynchronously
cy.get('div#message').should('contain', 'Success'); // Asserts that a div contains specific text asynchronously
// Using `cy.wait` for explicit waits
cy.get('button#load-more').click(); // Clicks a button to load more content
cy.wait(2000); // Waits for 2 seconds to allow content to load
cy.get('div#content').should('have.length.greaterThan', 0); // Asserts that content has loaded
// Using `cy.intercept` for network requests
cy.intercept('GET', '/api/data').as('getData'); // Intercepts a network request
cy.visit('https://example.com');
cy.wait('@getData').then((interception) => {
  expect(interception.response.statusCode).to.equal(200); // Asserts the response status code
});
// Using `cy.then` for chaining commands
cy.get('input#username').type('testuser').then(() => {
  // Additional actions after typing
  cy.get('button#submit').click(); // Clicks the submit button
});
// Using custom commands for complex asynchronous operations
Cypress.Commands.add('submitForm', (username) => {
  cy.get('input#username').type(username);
  cy.get('button#submit').click();
});
// Usage example:
cy.submitForm('testuser').then(() => {
  cy.get('div#message').should('contain', 'Form submitted successfully'); // Asserts that the form was submitted successfully
});
// Using `async/await` for better readability (Cypress 10+)
// Cypress supports `async/await` syntax for better readability in tests. You can use it to handle asynchronous operations more naturally:
cy.get('button#submit').click();
cy.get('input#username').type('testuser');
cy.get('div#message').should('contain', 'Success');
// Note: Cypress automatically waits for commands and assertions to complete, so you don't need to use `setTimeout` or other manual waiting techniques. Cypress commands are queued and executed in order, ensuring that each command completes before the next one starts. This makes it easier to write reliable tests without worrying about timing issues
// and asynchronous behavior.

// How to handle dynamic content in Cypress?
// Cypress provides built-in support for handling dynamic content, allowing you to interact with elements that may change or load asynchronously. Here’s how you can handle dynamic content in Cypress:
// Using `cy.get` with retries
cy.get('div.dynamic-content', { timeout: 10000 }) // Waits for the dynamic content to appear within 10 seconds
  .should('be.visible'); // Asserts that the dynamic content is visible
// Using `cy.wait` for explicit waits
cy.get('button#load-more').click(); // Clicks a button to load more dynamic content
cy.wait(2000); // Waits for 2 seconds to allow dynamic content to load
cy.get('div#content').should('have.length.greaterThan', 0); // Asserts that dynamic content has loaded
// Using `cy.intercept` for network requests
cy.intercept('GET', '/api/data').as('getData'); // Intercepts a network request for dynamic content
cy.visit('https://example.com');
cy.wait('@getData').then((interception) => {
  expect(interception.response.statusCode).to.equal(200); // Asserts the response status code
  cy.get('div.dynamic-content').should('be.visible'); // Asserts that the dynamic content is visible
});
// Using `cy.contains` for dynamic text
cy.get('button#submit').click(); // Clicks a button that triggers dynamic content
cy.contains('div.dynamic-content', 'Expected Text', { timeout: 5000 }) // Waits for the dynamic content to contain specific text within 5 seconds
  .should('be.visible'); // Asserts that the dynamic content is visible
// Using `cy.then` for chaining commands
cy.get('input#username').type('testuser').then(() => {
  // Additional actions after typing
  cy.get('button#submit').click(); // Clicks the submit button
  cy.get('div.dynamic-content').should('contain', 'Success'); // Asserts that the dynamic content contains 'Success'
});
// Using custom commands for handling dynamic content
Cypress.Commands.add('waitForDynamicContent', (selector, timeout = 5000) => {
  cy.get(selector, { timeout }).should('be.visible'); // Waits for the dynamic content to be visible within the specified timeout
});
// Usage example:
cy.waitForDynamicContent('div.dynamic-content', 8000) // Waits for the dynamic content to be visible within 8 seconds
  .should('contain', 'Expected Text'); // Asserts that the dynamic content contains 'Expected Text'
// Note: Cypress automatically retries commands and assertions until they pass or the specified timeout is reached. You can also use the `cy.wait` command to pause test execution for a specific duration if needed. Additionally, you can use `cy.intercept` to intercept network requests that load dynamic content, allowing you to assert the response and ensure that the content is loaded correctly.

// How to handle pop-ups in Cypress?
// Cypress does not support handling browser pop-ups (like alert, confirm, and prompt) directly, as it runs in a controlled environment. However, you can handle these pop-ups using the `cy.on` command to listen for events. Here’s how you can handle pop-ups in Cypress:
cy.on('window:alert', (text) => {
    expect(text).to.equal('Expected alert message'); // Assert the alert message
}
);
cy.on('window:confirm', (text) => {
    expect(text).to.equal('Expected confirm message'); // Assert the confirm message
    return true; // Return true to accept the confirm dialog
});
cy.on('window:prompt', (text) => {
    expect(text).to.equal('Expected prompt message'); // Assert the prompt message
    return 'Response to prompt'; // Return a response to the prompt dialog
});
// Example usage in a test
cy.visit('https://example.com');
cy.get('button#alert-button').click(); // Clicks a button that triggers an alert
cy.get('button#confirm-button').click(); // Clicks a button that triggers a confirm dialog
cy.get('button#prompt-button').click(); // Clicks a button that triggers a prompt dialog
// Note: Cypress automatically handles alerts, confirms, and prompts by default, so you may not need to explicitly handle them unless you want to assert their messages or perform specific actions based on their content. If you need to test functionality that relies on pop-ups, consider using alternative approaches like mocking the behavior or using custom commands to simulate the expected interactions.
// How to handle file downloads in Cypress?
// Cypress does not have built-in support for handling file downloads directly, as it runs in a controlled environment and does not interact with the browser's download manager. However, you can handle file downloads by intercepting the network request and verifying the response. Here’s how you can handle file downloads in Cypress:
cy.intercept('GET', '/api/download').as('fileDownload'); // Intercepts the file download request
cy.visit('https://example.com');
cy.get('button#download-file').click(); // Clicks a button that triggers the file download
cy.wait('@fileDownload').then((interception) => {
  expect(interception.response.statusCode).to.equal(200); // Assert the response status code
  expect(interception.response.headers['content-type']).to.include('application/pdf'); // Assert the content type
  // You can also check the response body if needed
  // cy.writeFile('cypress/downloads/downloaded-file.pdf', interception.response.body, 'binary');
});
// Note: Since Cypress does not handle file downloads directly, you can use the `cy.writeFile` command to save the downloaded file to a specific location in your project. Make sure to create a directory (e.g., `cypress/downloads`) where you want to save the downloaded files.

// How to handle browser navigation in Cypress?
// Cypress provides built-in commands to handle browser navigation, allowing you to navigate between pages, go back and forward, and refresh the page. Here’s how you can handle browser navigation in Cypress:
cy.visit('https://example.com'); // Navigates to a specific URL
cy.get('a#link-to-page2').click(); // Clicks a link to navigate to another page
cy.url().should('include', '/page2'); // Asserts that the URL includes '/page2'
cy.go('back'); // Navigates back to the previous page
cy.url().should('include', '/page1'); // Asserts that the URL includes '/page1'
cy.go('forward'); // Navigates forward to the next page
cy.url().should('include', '/page2'); // Asserts that the URL includes '/page2' again
cy.reload(); // Refreshes the current page
cy.url().should('include', '/page2'); // Asserts that the URL remains the same after reload
// Note: Cypress automatically waits for page loads and updates the URL, so you don't need to add explicit waits for navigation commands. You can also use `cy.location()` to get the current URL or other location properties if needed.

// How to handle cookies in Cypress?
// Cypress provides built-in commands to handle cookies, allowing you to set, get, and clear cookies during tests. Here’s how you can handle cookies in Cypress:
cy.setCookie('cookieName', 'cookieValue'); // Sets a cookie with the specified name and value
cy.getCookie('cookieName').should('have.property', 'value', 'cookieValue'); // Asserts that the cookie has the expected value
cy.clearCookie('cookieName'); // Clears the specified cookie
cy.getCookies().should('have.length', 0); // Asserts that there are no cookies set
cy.clearCookies(); // Clears all cookies
// Example usage in a test
cy.visit('https://example.com');
cy.setCookie('session', '123456'); //
// Sets a session cookie
cy.getCookie('session').should('have.property', 'value','123456'); // Asserts that the session cookie has the expected value
cy.clearCookie('session'); // Clears the session cookie
cy.getCookies().should('have.length', 0); // Asserts that there are no cookies set
// Note: Cypress automatically handles cookies for the current domain, so you don't need to worry about cookie management across different domains. You can also use `cy.clearCookies()` to clear all cookies before or after tests to ensure a clean state.

// How to handle local storage in Cypress?
// Cypress provides built-in commands to handle local storage, allowing you to set, get, and clear items in the browser's local storage. Here’s how you can handle local storage in Cypress:
cy.setLocalStorage('key', 'value'); // Sets an item in local storage with the specified key and value
cy.getLocalStorage('key').should('equal', 'value'); // Asserts that the item in local storage has the expected value
cy.clearLocalStorage('key'); // Clears the specified item from local storage
cy.getLocalStorage('key').should('be.null'); // Asserts that the item in local storage is cleared
cy.clearLocalStorage(); // Clears all items from local storage
// Example usage in a test
cy.visit('https://example.com');
cy.setLocalStorage('user', JSON.stringify({ id: 1, name: 'John Doe' })); // Sets a user object in local storage
cy.getLocalStorage('user').then((user) => {
  const parsedUser = JSON.parse(user);
  expect(parsedUser).to.have.property('id', 1); // Asserts that the user object has the expected id
  expect(parsedUser).to.have.property('name', 'John Doe'); // Asserts that the user object has the expected name
});
cy.clearLocalStorage('user'); // Clears the user item from local storage
cy.getLocalStorage('user').should('be.null'); // Asserts that the user item in local storage is cleared
cy.clearLocalStorage(); // Clears all items from local storage
// Note: Cypress automatically handles local storage for the current domain, so you don't need to worry about local storage management across different domains. You can also use `cy.clearLocalStorage()` to clear all items before or after tests to ensure a clean state.

// How to handle session storage in Cypress?
// Cypress provides built-in commands to handle session storage, allowing you to set, get, and clear items in the browser's session storage. Here’s how you can handle session storage in Cypress:
cy.setSession
Storage('key', 'value'); // Sets an item in session storage with the specified key and value
cy.getSessionStorage('key').should('equal', 'value'); // Asserts that the item in session storage has the expected value
cy.clearSessionStorage('key'); // Clears the specified item from session storage
cy.getSessionStorage('key').should('be.null'); // Asserts that the item in session storage is cleared
cy.clearSessionStorage(); // Clears all items from session storage
// Example usage in a test
cy.visit('https://example.com');
cy.setSessionStorage('user', JSON.stringify({ id: 1, name: 'John Doe' })); // Sets a user object in session storage
cy.getSessionStorage('user').then((user) => {
  const parsedUser = JSON.parse(user);
  expect(parsedUser).to.have.property('id', 1); // Asserts that the user object has the expected id
  expect(parsedUser).to.have.property('name', 'John Doe'); // Asserts that the user object has the expected name
});
cy.clearSessionStorage('user'); // Clears the user item from session storage
cy.getSessionStorage('user').should('be.null'); // Asserts that the user item in session storage is cleared
cy.clearSessionStorage(); // Clears all items from session storage
// Note: Cypress automatically handles session storage for the current domain, so you don't need to worry about session storage management across different domains. You can also use `cy.clearSessionStorage()` to clear all items before or after tests to ensure a clean state.

// How to handle custom commands in Cypress?
// Cypress allows you to create custom commands to encapsulate reusable logic and improve test readability. Here’s how you can handle custom commands in Cypress:
Cypress.Commands.add('login', (username, password) => {
  cy.get('input#username').type(username); // Types the username
  cy.get('input#password').type(password); // Types the password
  cy.get('button#login').click(); // Clicks the login button
});
// Usage example:
cy.visit('https://example.com');
cy.login('testuser', 'password123'); // Calls the custom login command
// You can also create custom commands that return values or perform assertions
Cypress.Commands.add('getUser', (userId) => {
  return cy.request(`GET`, `/api/users/${userId}`) // Makes a GET request to fetch user data
    .then((response) => {
      expect(response.status).to.equal(200); // Asserts the response status code
      return response.body; // Returns the user data
    });
});
// Usage example:
cy.getUser(1).then((user) => {
  expect(user).to.have.property('id', 1); // Asserts that the user has the expected id
  expect(user).to.have.property('name', 'John Doe'); // Asserts that the user has the expected name
});
// You can also create custom commands that handle complex interactions or workflows
Cypress.Commands.add('submitForm', (formData) => {
  cy.get('input#name').type(formData.name); // Types the name
  cy.get('input#email').type(formData.email); // Types the email
  cy.get('button#submit').click(); // Clicks the submit button
  cy.get('div#success-message').should('contain', 'Form submitted successfully'); // Asserts that the form was submitted successfully
});
// Usage example:
cy.visit('https://example.com');
cy.submitForm({ name: 'Jane Doe', email: 'milan@gmail.com' }); // Calls the custom submitForm command
// Note: Custom commands can be defined in the `cypress/support/commands.js` file, and they can be used throughout your tests. You can also chain custom commands with other Cypress commands to create more complex interactions and workflows.

//How will you change the base url dynamically?
// In Cypress, you can change the base URL dynamically by using environment variables or by modifying the `Cypress.config` object. Here’s how you can do it:
Cypress.config('baseUrl', 'https://new-base-url.com'); // Change the base URL dynamically
// Example usage in a test
cy.visit('/'); // Visits the new base URL
cy.get('h1').should('contain', 'Welcome to New Base URL'); // Asserts that the page contains the expected text
// You can also use environment variables to set the base URL dynamically
// In your `cypress.config.json` file, you can define an environment variable for the base URL:
{
  "env" : { 
   key : value
  }
}
{
  "env" : { 
    "ENV": "development", // Set the environment variable
    "baseUrl": "https://default-base-url.com" // Default base URL
  }
}
// Then, in your test, you can access the environment variable and set the base URL dynamically:
Cypress.config('baseUrl', Cypress.env('baseUrl')); // Set the base URL from the environment variable
// Example usage in a test
cy.visit('/'); // Visits the base URL defined in the environment variable
cy.get('h1').should('contain', 'Welcome to Default Base URL'); // Asserts that the page contains the expected text
// You can also change the base URL dynamically based on conditions or configurations in your tests:
if (Cypress.env('ENV') === 'staging') {
  Cypress.config('baseUrl', 'https://staging.example.com'); // Change the base URL for staging environment
}
else if (Cypress.env('ENV') === 'production') {
  Cypress.config('baseUrl', 'https://production.example.com'); // Change the base URL for production environment
} else {
  Cypress.config('baseUrl', 'https://development.example.com'); // Default base URL for development environment
}
// Example usage in a test
cy.visit('/'); // Visits the base URL based on the current environment
cy.get('h1').should('contain', 'Welcome to Environment Specific Base URL'); // Asserts that the page contains the expected text
// Note: Changing the base URL dynamically allows you to run tests against different environments (e.g., development, staging, production) without modifying the test code. You can also use environment variables to configure other settings in Cypress, making your tests more flexible and adaptable to different scenarios.


//How will you define preserve cookies? Why are they important?
// In Cypress, you can define preserved cookies using the `Cypress.Cookies.preserveOnce` method. Preserving cookies is important for maintaining user sessions and state across tests, especially when you need to authenticate users or maintain a specific context throughout your test suite. Here’s how you can define preserved cookies:
Cypress.Cookies.preserveOnce('session_id', 'auth_token'); // Preserves specific cookies across tests
// Example usage in a test
cy.visit('https://example.com/login'); // Visits the login page
cy.get('input#username').type('testuser'); // Types the username
cy.get('input#password').type('password123'); // Types the password
cy.get('button#login').click(); // Clicks the login button
cy.getCookie('session_id').should('exist'); // Asserts that the session cookie exists
cy.getCookie('auth_token').should('exist'); // Asserts that the auth token cookie exists
// Preserving cookies for subsequent tests
Cypress.Cookies.preserveOnce('session_id', 'auth_token'); // Preserves the session and auth token cookies
cy.visit('https://example.com/dashboard'); // Visits the dashboard page
cy.get('h1').should('contain', 'Welcome to Dashboard'); // Asserts that the dashboard page is displayed
// Note: Preserving cookies is particularly useful when you have tests that require user authentication or when you need to maintain a specific state across multiple tests. By preserving cookies, you can avoid the need to log in or set up the same state repeatedly, which can speed up your test execution and improve reliability.
// You can also use the `Cypress.Cookies.defaults` method to set global cookie preservation rules for your test suite:
Cypress.Cookies.defaults({
  preserve: ['session_id', 'auth_token'] // Preserves these cookies globally for all tests
});

//how will get the first and last child of a chosen element?
// In Cypress, you can use the `first()` and `last()` commands to get the first and last child of a chosen element. Here’s how you can do it:
cy.get('ul#my-list li') // Selects all <li> elements within a <ul> with id 'my-list'
  .first() // Gets the first <li> element
  .should('contain', 'First Item'); // Asserts that the first item contains 'First Item'
cy.get('ul#my-list li') // Selects all <li> elements within a <ul> with id 'my-list'
    .last() // Gets the last <li> element
    .should('contain', 'Last Item'); // Asserts that the last item contains 'Last Item'
// You can also chain these commands with other Cypress commands for more complex interactions:
cy.get('ul#my-list li') // Selects all <li> elements within a <ul> with id 'my-list'
  .first() // Gets the first <li> element
  .click(); // Clicks the first item
cy.get('ul#my-list li') // Selects all <li> elements within a <ul> with id 'my-list'
  .last() // Gets the last <li> element
  .should('have.class', 'active'); // Asserts that the last item has the class 'active'
// Note: The `first()` and `last()` commands are useful for selecting specific elements within a collection, allowing you to perform actions or assertions on the first or last child of a chosen element. You can also use other commands like `eq(index)` to select an element at a specific index if needed.


//API TESTING IN CYPRESS
// Cypress provides built-in support for API testing, allowing you to make HTTP requests and assert the responses. Here’s how you can perform API testing in Cypress:
cy.request({
  method: 'GET', // Specify the HTTP method (GET, POST, PUT, DELETE, etc.)
  url: 'https://api.example.com/users', // Specify the API endpoint
  headers: {
    'Authorization': 'Bearer your_token_here' // Optional: Add headers if needed
  },
  qs: { // Optional: Add query parameters if needed
    page: 1,
    limit: 10
  }
}).then((response) => {
  // Handle the response here
  expect(response.status).to.eq(200); // Assert the response status code
  expect(response.body).to.be.an('array'); // Assert that the response body is an array
  expect(response.body[0]).to.have.property('id'); // Assert that the first item has an 'id' property
});
// Example of a POST request
cy.request({
  method: 'POST', // Specify the HTTP method
  url: 'https://api.example.com/users', // Specify the API endpoint
  body: { // Specify the request body
    name: 'John Doe',
    email: 'milan@gmail.com'
  },
  headers: {
    'Content-Type': 'application/json' // Specify the content type if needed
  }
}).then((response) => { 
  // Handle the response here
  expect(response.status).to.eq(201); // Assert the response status code
  expect(response.body).to.have.property('id'); // Assert that the response body has an 'id' property
  expect(response.body.name).to.eq('John Doe'); // Assert that the name matches
}
);
// Example of a PUT request
cy.request({
  method: 'PUT', // Specify the HTTP method
  url: 'https://api.example.com/users/1', // Specify the API endpoint with the user ID
  body: { // Specify the request body
    name: 'Jane Doe',
    email: 'milan@gmail.com'
  },
  headers: {
    'Content-Type': 'application/json' // Specify the content type if needed
  }
}).then((response) => {
  // Handle the response here
  expect(response.status).to.eq(200); // Assert the response status code
  expect(response.body.name).to.eq('Jane Doe'); // Assert that the name matches
}
);
// Example of a DELETE request
cy.request({
  method: 'DELETE', // Specify the HTTP method
  url: 'https://api.example.com/users/1', // Specify the API endpoint with the user ID
  headers: {
    'Authorizationn' : 'Bearer your_token_here' // Optional: Add headers if needed
    }
}).then((response) => {
    // Handle the response here
    expect(response.status).to.eq(204); // Assert the response status code (204 No Content)
    }
);
// Note: Cypress automatically waits for requests to complete, so you don't need to add explicit waits. You can also use `cy.intercept` to intercept and stub API requests for testing purposes, allowing you to control the responses and test different scenarios without relying on the actual API.
// Example of using `cy.intercept` to stub an API request
cy.intercept('GET', '/api/users', {
  statusCode: 200,
  body: [{ id: 1, name: 'John Doe', email: 'milan@gmail.com' }] // Stubbed response
}).as('getUsers'); // Alias the intercepted request
cy.visit('https://example.com'); // Visit the application
cy.wait('@getUsers').then((interception) => {
  expect(interception.response.statusCode).to.eq(200); // Assert the response status code
  expect(interception.response.body).to.be.an('array'); // Assert that the response body is an array
  expect(interception.response.body[0]).to.have.property('id'); // Assert that the first item has an 'id' property
});
Cypress.Commands.add(
    'uploadFile',
    (selector, fileName) => {
      cy.fixture(fileName, 'base64').then((fileContent) => {
        const input = cy.get(selector);
        const blob = Cypress.Blob.base64StringToBlob(fileContent, 'application/octet-stream');
        const file = new File([blob], fileName, { type: 'application/octet-stream' });
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        input[0].files = dataTransfer.files; // Set the files property of the input element
        input.trigger('change'); // Trigger the change event to notify Cypress of the file upload
        }
        );
    }
);
// Usage example:
cy.visit('https://example.com/upload'); // Visit the upload page
cy.uploadFile('input[type="file"]', 'example.txt'); // Upload a file using the custom command
// Note: Cypress provides powerful capabilities for API testing, allowing you to test the behavior of your application without relying on the UI. You can also use assertions to validate the response data, headers, and other properties to ensure that your API behaves as expected. Additionally, you can use `cy.intercept` to mock API responses and test different scenarios without hitting the actual API endpoints.





