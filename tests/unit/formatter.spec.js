const formatter = require("../../assets/js/formatter.js");

describe("formatter", () => {
  it("formata JSON válido", () => {
    const result = formatter.formatCode({ code: '{"a":1}', language: "json" });
    expect(result.error).toBeNull();
    expect(result.formatted).toContain("\n");
  });

  it("retorna erro para JSON inválido", () => {
    const result = formatter.formatCode({ code: '{"a":', language: "json" });
    expect(result.error).toContain("Não foi possível");
  });

  it("bloqueia entrada muito grande", () => {
    const text = "a".repeat(200001);
    const result = formatter.formatCode({ code: text, language: "text" });
    expect(result.error).toContain("Entrada muito grande");
  });
});
