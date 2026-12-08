(function (zoo) {
  const byId = (id) => document.getElementById(id);
  const hasOwn = (object, name) => Object.prototype.hasOwnProperty.call(object, name);

  const svgNamespace = "http://www.w3.org/2000/svg";

  function replaceContents(node, ...children) {
    node.textContent = "";
    node.append(...children);
  }

  function pageReady() {
    const status = document.querySelector("[data-load-status]");
    if (status) status.hidden = true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const status = document.querySelector("[data-load-status]:not([hidden])");
    if (status) status.textContent = "Some Model Zoo files could not load. Reload the page to try again.";
  });

  function element(tag, { text, className, href, iconName } = {}) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    if (href) node.href = href;
    if (iconName) {
      const icon = document.createElementNS(svgNamespace, "svg");
      icon.setAttribute("class", "icon");
      icon.setAttribute("aria-hidden", "true");
      icon.setAttribute("focusable", "false");
      const symbol = document.createElementNS(svgNamespace, "use");
      symbol.setAttribute("href", `#${iconName}`);
      icon.append(symbol);
      node.prepend(icon);
    }
    return node;
  }

  function setOptions(select, options, allLabel) {
    const items = options.map(([value, label]) => new Option(label, value));
    if (allLabel) items.unshift(new Option(allLabel, ""));
    replaceContents(select, ...items);
  }

  function setCode(target, code) {
    const tokens = /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(import|from|with|as|if|else|True|False|None)\b|\b(\d+(?:\.\d+)?(?:e-?\d+)?)\b/gm;
    const content = document.createDocumentFragment();
    const classes = ["code-comment", "code-string", "code-keyword", "code-number"];
    let cursor = 0;
    for (const match of code.matchAll(tokens)) {
      content.append(code.slice(cursor, match.index));
      const kind = match.slice(1).findIndex((group) => group !== undefined);
      content.append(element("span", { text: match[0], className: classes[kind] }));
      cursor = match.index + match[0].length;
    }
    content.append(code.slice(cursor));
    replaceContents(target, content);
  }

  function copyWithSelection(value) {
    const previousFocus = document.activeElement;
    const input = element("textarea", { className: "visually-hidden" });
    input.value = value;
    input.setAttribute("readonly", "");
    document.body.append(input);
    input.select();
    try {
      if (!document.execCommand("copy")) throw new Error("Clipboard unavailable");
    } finally {
      input.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  async function copy(value) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        return;
      } catch {
        // The browser can deny clipboard access in an embedded preview.
      }
    }
    copyWithSelection(value);
  }

  const copyTimers = new WeakMap();

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy-target]");
    if (!button) return;
    const target = byId(button.dataset.copyTarget);
    const status = byId("copy-feedback");
    const label = button.querySelector("[data-copy-label]");
    const symbol = button.querySelector("use");
    const originalLabel = button.dataset.originalLabel || label.textContent;
    const originalIcon = button.dataset.originalIcon || symbol.getAttribute("href");
    button.dataset.originalLabel = originalLabel;
    button.dataset.originalIcon = originalIcon;

    try {
      await copy(target.dataset.copyValue ?? target.textContent);
      label.textContent = "Copied";
      symbol.setAttribute("href", "#check");
      status.textContent = "Copied to the clipboard.";
    } catch {
      label.textContent = "Copy failed";
      symbol.setAttribute("href", "#circle-exclamation");
      status.textContent = "Could not copy. Select and copy the text manually.";
    }

    clearTimeout(copyTimers.get(button));
    copyTimers.set(button, setTimeout(() => {
      label.textContent = originalLabel;
      symbol.setAttribute("href", originalIcon);
    }, 2000));
  });

  zoo.ui = {
    byId, element, hasOwn, pageReady, replaceContents, setOptions, setCode,
  };
})(window.ModelZoo = window.ModelZoo || {});
