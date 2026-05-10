(function () {
  var ADS_CLIENT = "ca-pub-6566192641888645";
  var ADS_SRC =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
    ADS_CLIENT;
  var loaded = false;

  function loadScript() {
    if (loaded) {
      return Promise.resolve();
    }

    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.async = true;
      s.src = ADS_SRC;
      s.crossOrigin = "anonymous";
      s.onload = function () {
        loaded = true;
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function renderAds() {
    var slots = document.querySelectorAll("ins.adsbygoogle");
    for (var i = 0; i < slots.length; i += 1) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        return;
      }
    }
  }

  function enableAds() {
    return loadScript().then(renderAds);
  }

  window.BeautifierAds = {
    enableAds: enableAds,
  };
})();
