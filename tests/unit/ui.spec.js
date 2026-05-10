describe("ui module", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <p id="statusMessage"></p>
      <p id="inputStats"></p>
      <p id="outputStats"></p>
      <button id="btnCopy"></button>
      <div id="toast"></div>
    `;
    delete window.BeautifierUI;
    delete require.cache[require.resolve("../../assets/js/ui.js")];
    require("../../assets/js/ui.js");
  });

  it("conta linhas corretamente", () => {
    expect(window.BeautifierUI._internals.countLines("a\nb\n")).toBe(3);
  });

  it("gera texto de stats", () => {
    const stats = window.BeautifierUI._internals.statsText("abc");
    expect(stats).toContain("linhas");
    expect(stats).toContain("caracteres");
  });

  it("atualiza status e stats", () => {
    window.BeautifierUI.setStatus("ok", "success");
    window.BeautifierUI.updateStats("a\nb", "x");

    expect(document.getElementById("statusMessage").textContent).toBe("ok");
    expect(
      document.getElementById("statusMessage").classList.contains("success"),
    ).toBe(true);
    expect(document.getElementById("inputStats").textContent).toContain(
      "2 linhas",
    );
    expect(document.getElementById("outputStats").textContent).toContain(
      "1 caracteres",
    );
  });

  it("habilita e desabilita botão de cópia", () => {
    window.BeautifierUI.setCopyEnabled(true);
    expect(document.getElementById("btnCopy").disabled).toBe(false);
    window.BeautifierUI.setCopyEnabled(false);
    expect(document.getElementById("btnCopy").disabled).toBe(true);
  });

  it("renderiza toast", () => {
    window.BeautifierUI.showToast("feito", "success");
    const toast = document.getElementById("toast");
    expect(toast.textContent).toBe("feito");
    expect(toast.classList.contains("show")).toBe(true);
  });
});
