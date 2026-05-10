const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 45000,
  use: {
    baseURL: "http://127.0.0.1:5510",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "python -m http.server 5510",
    port: 5510,
    reuseExistingServer: false,
  },
});
