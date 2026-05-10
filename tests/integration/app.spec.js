const app = require("../../assets/js/app.js");

describe("app integration", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <select id="languageSelect"><option value="json">json</option></select>
      <textarea id="inputCode"></textarea>
      <textarea id="outputCode"></textarea>
      <button id="btnFormat"></button>
      <button id="btnCopy"></button>
      <button id="btnClear"></button>
      <div id="consentBanner" hidden></div>
      <button id="consentAccept"></button>
      <button id="consentReject"></button>
    `;
  });

  it("retorna elementos esperados do DOM", () => {
    const elements = app.getElements();
    expect(elements.language).toBeTruthy();
    expect(elements.input).toBeTruthy();
    expect(elements.output).toBeTruthy();
  });

  it("aplica placeholder conforme linguagem selecionada", () => {
    const elements = app.getElements();
    elements.language.value = "json";
    app.applyPlaceholder(elements);
    expect(elements.input.placeholder).toContain("Beautifier");
  });
});
