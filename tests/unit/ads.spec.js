describe("ads module", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.body.innerHTML = '<ins class="adsbygoogle"></ins>';
    delete window.BeautifierAds;
    window.adsbygoogle = [];
    delete require.cache[require.resolve("../../assets/js/ads.js")];
    require("../../assets/js/ads.js");
  });

  it("expõe API de ativação", () => {
    expect(window.BeautifierAds).toBeTruthy();
    expect(typeof window.BeautifierAds.enableAds).toBe("function");
  });

  it("injeta script do AdSense ao ativar", async () => {
    await window.BeautifierAds.enableAds().catch(() => {});
    const script = document.head.querySelector(
      "script[src*='googlesyndication.com/pagead/js/adsbygoogle.js']",
    );
    expect(script).toBeTruthy();
    expect(script.getAttribute("crossorigin")).toBe("anonymous");
    expect(Array.isArray(window.adsbygoogle)).toBe(true);
  });
});
