module.exports = {
  test: {
    globals: true,
    environment: "happy-dom",
    include: ["tests/unit/**/*.spec.js", "tests/integration/**/*.spec.js"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["assets/js/**/*.js"],
    },
  },
};
