(function () {
  var placeholders = {
    json: '{"name":"Beautifier","enabled":true,"items":[1,2,3]}',
    javascript: 'function run(){const msg="ok";if(msg){console.log(msg);}}',
    html: "<div><h1>Beautifier</h1><p>CodeFormatter Pro</p></div>",
    css: "body{margin:0;padding:0;background:#0b1020;color:#fff;}",
    text: "Cole seu conteúdo aqui para limpeza básica de espaços e quebras.",
  };

  function setYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function getElements() {
    return {
      language: document.getElementById("languageSelect"),
      input: document.getElementById("inputCode"),
      output: document.getElementById("outputCode"),
      btnFormat: document.getElementById("btnFormat"),
      btnCopy: document.getElementById("btnCopy"),
      btnClear: document.getElementById("btnClear"),
      consentBanner: document.getElementById("consentBanner"),
      consentAccept: document.getElementById("consentAccept"),
      consentReject: document.getElementById("consentReject"),
    };
  }

  function applyPlaceholder(elements) {
    elements.input.placeholder =
      placeholders[elements.language.value] || placeholders.text;
  }

  function safeCopy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error("Clipboard indisponível"));
  }

  function handleFormat(elements) {
    var result = window.BeautifierFormatter.formatCode({
      code: elements.input.value,
      language: elements.language.value,
    });
    elements.output.value = result.formatted || "";
    window.BeautifierUI.updateStats(
      elements.input.value,
      elements.output.value,
    );
    window.BeautifierUI.setCopyEnabled(Boolean(elements.output.value));

    if (result.error) {
      window.BeautifierUI.setStatus(result.error, "error");
      window.BeautifierUI.showToast(result.error, "error");
      return;
    }

    window.BeautifierUI.setStatus("Formatação concluída.", "success");
    window.BeautifierUI.showToast("Código formatado com sucesso.", "success");
  }

  function handleCopy(elements) {
    if (!elements.output.value) return;
    safeCopy(elements.output.value)
      .then(function () {
        window.BeautifierUI.setStatus(
          "Saída copiada para a área de transferência.",
          "success",
        );
        window.BeautifierUI.showToast("Copiado com sucesso.", "success");
      })
      .catch(function () {
        window.BeautifierUI.setStatus(
          "Não foi possível copiar automaticamente.",
          "error",
        );
        window.BeautifierUI.showToast(
          "Falha ao copiar. Copie manualmente.",
          "error",
        );
      });
  }

  function handleClear(elements) {
    elements.input.value = "";
    elements.output.value = "";
    applyPlaceholder(elements);
    window.BeautifierUI.updateStats("", "");
    window.BeautifierUI.setCopyEnabled(false);
    window.BeautifierUI.setStatus("Campos limpos.", "success");
  }

  function setupConsent(elements) {
    if (!elements.consentBanner || !window.BeautifierConsent) return;
    var consent = window.BeautifierConsent.getConsent();
    if (!consent) {
      elements.consentBanner.hidden = false;
    }

    function applyConsent(mode) {
      window.BeautifierConsent.setConsent(mode);
      elements.consentBanner.hidden = true;
      if (mode === "accept" && window.BeautifierAds) {
        window.BeautifierAds.enableAds().catch(function () {
          window.BeautifierUI.setStatus(
            "Não foi possível carregar anúncios agora.",
            "error",
          );
        });
      }
    }

    if (consent && consent.mode === "accept" && window.BeautifierAds) {
      window.BeautifierAds.enableAds().catch(function () {});
    }

    if (elements.consentAccept) {
      elements.consentAccept.addEventListener("click", function () {
        applyConsent("accept");
      });
    }

    if (elements.consentReject) {
      elements.consentReject.addEventListener("click", function () {
        applyConsent("reject");
      });
    }
  }

  function init() {
    setYear();
    var elements = getElements();
    if (!elements.input || !elements.output || !elements.language) return;

    applyPlaceholder(elements);
    window.BeautifierUI.updateStats("", "");
    window.BeautifierUI.setCopyEnabled(false);
    setupConsent(elements);

    elements.language.addEventListener("change", function () {
      applyPlaceholder(elements);
    });
    elements.input.addEventListener("input", function () {
      window.BeautifierUI.updateStats(
        elements.input.value,
        elements.output.value,
      );
      window.BeautifierUI.setStatus("", null);
    });
    elements.btnFormat.addEventListener("click", function () {
      handleFormat(elements);
    });
    elements.btnCopy.addEventListener("click", function () {
      handleCopy(elements);
    });
    elements.btnClear.addEventListener("click", function () {
      handleClear(elements);
    });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      getElements: getElements,
      applyPlaceholder: applyPlaceholder,
    };
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
