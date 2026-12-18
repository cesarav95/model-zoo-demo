(async function (zoo) {
  const page = document.currentScript.dataset.page;
  const status = document.querySelector("[data-load-status]");
  try {
    const { loadRegistry } = await import("./registry.js");
    zoo.catalog = await loadRegistry();
    await import("./models.js");
    await import("./links.js");
    if (page === "model" || page === "usage") {
      await import("./examples.js");
      await import("./parameters.js");
    }
    await import(`./${page}.js`);
  } catch (error) {
    console.error("Model Zoo registry could not load", error);
    if (status) {
      status.hidden = false;
      status.setAttribute("role", "alert");
      status.textContent = "Could not load the registry from GitHub. Make sure the configured registry branch is published and accessible, then reload the page.";
    }
  }
})(window.ModelZoo);
