
const { defineConfig } = require("cypress");
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://naveenautomationlabs.com/opencart/",
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    setupNodeEvents(on, config) {
      // Apply grep plugin and update config
      config = require('@cypress/grep/src/plugin')(config);

      // Apply mochawesome plugin
      require('cypress-mochawesome-reporter/plugin')(on);

      // Ensure rerun.txt directory exists
      on('after:run', (results) => {
        const rerunPath = path.join(__dirname, '..', 'rerun.txt');
        try {
          if (results.totalFailed) {
            const failedSpecs = results.runs
              .filter(run => run.stats.failures > 0)
              .map(run => run.spec.name);
            fs.writeFileSync(rerunPath, failedSpecs.join('\n'));
            console.log(`Written failed specs to ${rerunPath}`);
          }
        } catch (err) {
          console.error('Error writing rerun.txt:', err);
        }
      });

      return config;
    },
  },
  
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports/mochawesome',
    overwrite: true,
    html: false,
    json: true,
    rerun: true, // This enables rerun.txt
    rerunFilename: 'rerun.txt' // Optional: default is rerun.txt
  },
  
  video: true,
  env: {
    grepFilterSpecs: true,
    loginPageurl: "index.php?route=account/login",
    registerPageUrl: "index.php?route=account/register"
  }
});
