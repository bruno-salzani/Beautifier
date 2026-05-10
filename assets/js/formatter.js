(function () {
  function normalizeLineSpacing(text) {
    return text
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map(function (line) {
        return line.replace(/[ \t]+$/g, "");
      })
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function prettifyJson(code) {
    var parsed = JSON.parse(code);
    return JSON.stringify(parsed, null, 2);
  }

  function formatCurlyLanguage(code) {
    var compact = code.replace(/\r\n/g, "\n");
    var withBreaks = compact
      .replace(/;/g, ";\n")
      .replace(/\{/g, "{\n")
      .replace(/\}/g, "\n}\n")
      .replace(/\n{2,}/g, "\n");

    var lines = withBreaks.split("\n");
    var indent = 0;
    var out = [];

    for (var i = 0; i < lines.length; i += 1) {
      var line = lines[i].trim();
      if (!line) continue;
      if (/^[}\]]/.test(line)) indent = Math.max(indent - 1, 0);
      out.push("  ".repeat(indent) + line);
      var openCount = (line.match(/[{[]/g) || []).length;
      var closeCount = (line.match(/[}\]]/g) || []).length;
      var delta = openCount - closeCount;
      if (delta > 0 && !/^[}\]]/.test(line)) indent += delta;
    }

    return out.join("\n");
  }

  function formatHtml(code) {
    var normalized = code.replace(/>\s*</g, "><").replace(/\r\n/g, "\n");
    var tokens = normalized.replace(/</g, "\n<").split("\n");
    var indent = 0;
    var out = [];

    for (var i = 0; i < tokens.length; i += 1) {
      var token = tokens[i].trim();
      if (!token) continue;
      if (/^<\//.test(token)) indent = Math.max(indent - 1, 0);
      out.push("  ".repeat(indent) + token);
      var isOpenTag = /^<[^!/][^>]*[^/]?>$/.test(token);
      var isSelfClosing =
        /\/>$/.test(token) || /^<(br|hr|img|input|meta|link)/i.test(token);
      if (isOpenTag && !isSelfClosing && !/^<\//.test(token)) indent += 1;
    }

    return out.join("\n");
  }

  function formatCode(args) {
    var code = (args && args.code) || "";
    var language = (args && args.language) || "text";

    if (!code.trim()) {
      return { formatted: "", error: "Cole algum conteúdo para formatar." };
    }

    if (code.length > 200000) {
      return {
        formatted: code,
        error: "Entrada muito grande para processamento seguro nesta página.",
      };
    }

    try {
      if (language === "json")
        return { formatted: prettifyJson(code), error: null };
      if (language === "javascript" || language === "css")
        return {
          formatted: normalizeLineSpacing(formatCurlyLanguage(code)),
          error: null,
        };
      if (language === "html")
        return {
          formatted: normalizeLineSpacing(formatHtml(code)),
          error: null,
        };
      return { formatted: normalizeLineSpacing(code), error: null };
    } catch {
      return {
        formatted: code,
        error: "Não foi possível formatar este conteúdo. Verifique a sintaxe.",
      };
    }
  }

  var api = {
    formatCode: formatCode,
    _internals: {
      normalizeLineSpacing: normalizeLineSpacing,
      formatCurlyLanguage: formatCurlyLanguage,
      formatHtml: formatHtml,
    },
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  if (typeof window !== "undefined") {
    window.BeautifierFormatter = api;
  }
})();
