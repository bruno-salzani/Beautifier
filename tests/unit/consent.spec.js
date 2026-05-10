describe("consent module", () => {
  beforeEach(() => {
    localStorage.clear();
    delete window.BeautifierConsent;
    delete require.cache[require.resolve("../../assets/js/consent.js")];
    require("../../assets/js/consent.js");
  });

  it("persiste consentimento no localStorage", () => {
    const payload = window.BeautifierConsent.setConsent("accept");
    expect(payload.mode).toBe("accept");

    const stored = window.BeautifierConsent.getConsent();
    expect(stored.mode).toBe("accept");
    expect(stored.updatedAt).toBeTruthy();
  });

  it("remove consentimento salvo", () => {
    window.BeautifierConsent.setConsent("reject");
    window.BeautifierConsent.clearConsent();
    expect(window.BeautifierConsent.getConsent()).toBeNull();
  });
});
