
const { defineConfig } = require("cypress");
const installLogsPrinter = require("cypress-terminal-report");
const { lighthouse, prepareAudit } = require("@cypress-audit/lighthouse");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.lambdatest.com/selenium-playground",
    setupNodeEvents(on, config) {
    // Terminal report plugin
    try {
      installLogsPrinter(on, config);
    } catch (error) {
      console.warn("Terminal report plugin failed to load:", error.message);
    }
 
    // Lighthouse plugin
    on("before:browser:launch", (browser = {}, launchOptions) => {
      prepareAudit(launchOptions);
    });

    on("task", {
      lighthouse: lighthouse(),
    });
    return config
  },
  video: true,
  screenshotOnRunFailure: true,
  },
});
