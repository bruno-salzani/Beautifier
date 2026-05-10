(function () {
  var KEY = "beautifier-consent-v1";

  function getConsent() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setConsent(mode) {
    var payload = {
      mode: mode,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify(payload));
    return payload;
  }

  function clearConsent() {
    localStorage.removeItem(KEY);
  }

  window.BeautifierConsent = {
    getConsent: getConsent,
    setConsent: setConsent,
    clearConsent: clearConsent,
  };
})();
