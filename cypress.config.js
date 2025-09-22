module.exports = {
  e2e: {
    env: {
      // Environment variables can be set here
      username : "user",
      password : "pass"
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('before:browser:launch', (browser = {}, launchOptions) => {
        // Example: Add a custom argument to the browser launch options
        if (browser.name === 'chrome') {
          launchOptions.args.push('--incognito');
        }
        return launchOptions;
      });

    },
  },
};
