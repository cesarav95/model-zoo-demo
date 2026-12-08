(function () {
  const header = document.querySelector("[data-site-header]");
  const logo = "assets/hiaac/logo.png";

  header.innerHTML = `
    <div class="shell header-inner">
      <a class="brand" href="index.html" aria-label="H.IAAC Model Zoo home">
        <img src="${logo}" class="hx-logo" alt="" width="200" height="200">
        <span class="brand-name">Model Zoo</span>
      </a>
      <nav class="site-nav" aria-label="Main navigation">
        <a href="index.html">
          <svg class="icon" aria-hidden="true" focusable="false"><use href="#layer-group"></use></svg>
          <span>Models</span>
        </a>
        <a href="tasks.html">
          <svg class="icon" aria-hidden="true" focusable="false"><use href="#bullseye"></use></svg>
          <span>Tasks</span>
        </a>
        <a href="repositories.html">
          <svg class="icon" aria-hidden="true" focusable="false"><use href="#code-branch"></use></svg>
          <span>Repositories</span>
        </a>
        <a href="usage.html">
          <svg class="icon" aria-hidden="true" focusable="false"><use href="#book-open"></use></svg>
          <span>Reference</span>
        </a>
      </nav>
      <button type="button" class="theme-toggle" data-hx-theme-toggle>
        <svg class="icon theme-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M20.5 14.1A8.8 8.8 0 0 1 9.9 3.5a8.8 8.8 0 1 0 10.6 10.6Z"></path>
        </svg>
        <svg class="icon theme-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>
        </svg>
      </button>
    </div>
  `;

  const page = location.pathname.split("/").pop() || "index.html";
  const checkpoint = page === "model.html";
  const section = checkpoint ? "index.html" : page;
  const activeLink = [...header.querySelectorAll(".site-nav a")].find((link) => link.getAttribute("href") === section);
  if (activeLink) activeLink.setAttribute("aria-current", checkpoint ? "location" : "page");

  const themeToggle = header.querySelector("[data-hx-theme-toggle]");
  function syncTheme() {
    const isDark = document.documentElement.dataset.theme === "dark";
    const action = isDark ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", action);
    themeToggle.title = action;
  }
  syncTheme();
  document.addEventListener("hiaac-theme", syncTheme);

  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/png";
  favicon.href = logo;
  document.head.append(favicon);

  header.hidden = false;
})();
