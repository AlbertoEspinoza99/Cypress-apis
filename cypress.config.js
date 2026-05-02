const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    charts: true,
    reportPageTitle: "Reporte de Pruebas API - Restful Booker",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },

  e2e: {
    baseUrl: "https://restful-booker.herokuapp.com",
    specPattern: "cypress/e2e/api/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");
      cypressGrepPlugin(config);

      config.env = config.env || {};

      const credencialesPipeline = {
        username:
          process.env.CYPRESS_username ||
          process.env.CYPRESS_USERNAME ||
          process.env.CYPRESS_VALID_USER_EMAIL,
        password:
          process.env.CYPRESS_password ||
          process.env.CYPRESS_PASSWORD ||
          process.env.CYPRESS_VALID_USER_PASSWORD,
      };

      Object.entries(credencialesPipeline).forEach(([clave, valor]) => {
        if (!config.env[clave] && valor) {
          config.env[clave] = valor;
        }
      });

      return config;
    },
  },
});
