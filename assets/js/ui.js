(function () {
  var toastTimer = null;

  function countLines(text) {
    if (!text) return 0;
    return text.split(/\r\n|\n/).length;
  }

  function statsText(text) {
    var lines = countLines(text || "");
    var chars = (text || "").length;
    return lines + " linhas · " + chars + " caracteres";
  }

  function setStatus(message, type) {
    var status = document.getElementById("statusMessage");
    if (!status) return;
    status.textContent = message || "";
    status.classList.remove("success", "error");
    if (type) status.classList.add(type);
  }

  function updateStats(inputValue, outputValue) {
    var inputStats = document.getElementById("inputStats");
    var outputStats = document.getElementById("outputStats");
    if (inputStats) inputStats.textContent = statsText(inputValue || "");
    if (outputStats) outputStats.textContent = statsText(outputValue || "");
  }

  function setCopyEnabled(enabled) {
    var btnCopy = document.getElementById("btnCopy");
    if (!btnCopy) return;
    btnCopy.disabled = !enabled;
  }

  function showToast(message, type) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("success", "error");
    if (type) toast.classList.add(type);
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  var api = {
    showToast: showToast,
    updateStats: updateStats,
    setStatus: setStatus,
    setCopyEnabled: setCopyEnabled,
    _internals: {
      countLines: countLines,
      statsText: statsText,
    },
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  if (typeof window !== "undefined") {
    window.BeautifierUI = api;
  }
})();
