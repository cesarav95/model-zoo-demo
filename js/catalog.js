(function (zoo) {
  const { hasOwn } = zoo.ui;
  const {
    architectures, areas, checkpoints, datasets, families,
    filterCheckpoints, filterFamilies, sortCheckpoints, preferredCheckpoint, repositories, roles, loadModes, sslMethods, formatLabel,
  } = zoo.models;
  const { catalogUrl, filterDefaults, sortOptions, familyUrl, modelUrl, readFilters } = zoo.links;
  const { byId, element, setOptions, replaceContents, pageReady } = zoo.ui;

  const pageSize = 12;
  const selectFilters = ["area", "role", "repository", "dataset", "architecture", "method"];
  const filterNames = ["load_mode", ...selectFilters];
  const allModes = [...loadModes];
  const search = byId("model-search");
  const facets = byId("facet-form");
  const sort = byId("sort-models");
  const grid = byId("model-grid");

  const compactNumber = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 2 });
  const fullNumber = new Intl.NumberFormat("en");

  let state = readFilters(new URLSearchParams(location.search));
  let renderedView;

  function updateFilters(changes) {
    state = { ...state, page: 1, ...changes };
    renderResults();
    if (location.protocol === "file:") return;

    const url = new URL(location.href);
    url.searchParams.delete("task");
    url.searchParams.delete("target_task");
    url.searchParams.delete("checkpoint_type");
    for (const [name, initial] of Object.entries(filterDefaults)) {
      if (state[name] === initial) url.searchParams.delete(name);
      else url.searchParams.set(name, state[name]);
    }
    if (url.href !== location.href) history.replaceState(null, "", url);
  }

  function createRoleOption(key, label, count) {
    const option = element("label", { className: "role-option" });
    const input = element("input");
    input.type = "radio";
    input.name = "load_mode";
    input.value = key;
    const amount = element("span", { text: count, className: "role-option-count" });
    amount.setAttribute("aria-hidden", "true");
    option.append(input, element("span", { text: label }), amount);
    return option;
  }

  function renderOverview() {
    const allRepositories = Object.entries(repositories);
    byId("model-total").textContent = families.length;
    byId("checkpoint-total").textContent = checkpoints.length;
    byId("dataset-total").textContent = datasets.size;
    byId("repository-total").textContent = allRepositories.length;
    byId("home-research-area").hidden = areas.size !== 1;
    byId("research-area-name").textContent = areas.size === 1 ? areas.values().next().value : "";
    const alphabetize = (options) => [...options].sort((first, second) => first[1].localeCompare(second[1], "en"));
    setOptions(byId("area-filter"), alphabetize([...areas].map((area) => [area, area])), "All research areas");
    setOptions(byId("checkpoint-type-filter"), [...roles], "All roles");
    setOptions(byId("method-filter"), alphabetize(sslMethods), "All SSL methods");
    setOptions(byId("repository-filter"), allRepositories.map(([key, repo]) => [key, repo.title]), "All repositories");
    setOptions(byId("dataset-filter"), alphabetize(datasets), "All datasets");
    setOptions(byId("architecture-filter"), alphabetize(architectures), "All architectures");
  }

  function renderViewControls() {
    if (renderedView === state.view) return;
    renderedView = state.view;
    const checkpointView = state.view === "checkpoints";
    byId("empty-state-title").textContent = checkpointView ? "No matching checkpoints" : "No matching models";
    document.querySelector('label[for="model-search"]').textContent = checkpointView ? "Search checkpoints" : "Search models";
    for (const button of byId("catalog-view").querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.value === state.view));
    }
    setOptions(sort, sortOptions[state.view]);
    replaceContents(byId("role-filters"),
      createRoleOption("", "All modes", checkpointView ? checkpoints.length : families.length),
      ...allModes.map(([key, name]) => {
        const count = checkpointView
          ? checkpoints.filter((checkpoint) => checkpoint.loadModes.includes(key)).length
          : families.filter((family) => family.checkpoints.some((checkpoint) => checkpoint.loadModes.includes(key))).length;
        return createRoleOption(key, name, count);
      }),
    );
  }

  function renderModeBadges(card, modes) {
    const list = card.querySelector(".model-meta");
    for (const mode of modes) {
      const label = element("li", { text: loadModes.get(mode) || formatLabel(mode), className: "role-badge" });
      label.dataset.role = mode;
      list.append(label);
    }
  }

  function createModelCard({ family, matches }) {
    const card = byId("model-card").content.cloneNode(true);
    const link = card.querySelector("a");
    const selected = preferredCheckpoint(matches);
    link.href = familyUrl(family.id, selected, state, { mode: state.load_mode });
    card.querySelector("h3").textContent = family.title;
    card.querySelector(".model-repository").textContent = [...new Set(family.checkpoints.map((checkpoint) => checkpoint.repository.title)), formatLabel(family.model.architecture_type)].filter(Boolean).join(" · ");
    const availableModes = new Set(family.checkpoints.flatMap((checkpoint) => checkpoint.loadModes));
    renderModeBadges(card, availableModes);
    const datasetCount = new Set(family.checkpoints.map((checkpoint) => checkpoint.dataset).filter(Boolean)).size;
    const total = family.checkpoints.length;
    const amount = matches.length === total ? String(total) : `${matches.length} of ${total}`;
    card.querySelector(".model-inventory").textContent = `${amount} ${total === 1 ? "checkpoint" : "checkpoints"}` +
      (datasetCount ? ` · ${datasetCount} ${datasetCount === 1 ? "dataset" : "datasets"}` : "");
    return card;
  }

  function createCheckpointCard(checkpoint) {
    const card = byId("checkpoint-card").content.cloneNode(true);
    card.querySelector("a").href = familyUrl(checkpoint.familyId, checkpoint, state, { mode: state.load_mode });
    card.querySelector("h3").textContent = checkpoint.title;
    const role = card.querySelector(".checkpoint-card-role");
    role.textContent = roles.get(checkpoint.role) || formatLabel(checkpoint.role);
    role.dataset.trainingRole = checkpoint.role;
    card.querySelector(".checkpoint-card-alias").textContent = checkpoint.alias +
      (checkpoint.versionCount > 1 ? ` · v${checkpoint.versionNumber}` : "");
    card.querySelector(".model-repository").textContent = [checkpoint.repository.title, formatLabel(checkpoint.architecture)].filter(Boolean).join(" · ");
    card.querySelector('[data-field="dataset"]').textContent = checkpoint.datasetName;
    card.querySelector('[data-field="method"]').textContent = checkpoint.method.name;
    renderModeBadges(card, checkpoint.loadModes);

    for (const [name, value] of Object.entries(checkpoint.computationalCost)) {
      const field = card.querySelector(`[data-metric="${name}"]`);
      field.textContent = value === null ? "—" : compactNumber.format(value);
      field.title = value === null ? "Not measured" : fullNumber.format(value);
      if (value === null) {
        field.classList.add("metric-missing");
        field.setAttribute("aria-label", "Not measured");
      }
    }
    return card;
  }

  function setPageLink(id, page, enabled) {
    const link = byId(id);
    if (enabled) link.href = catalogUrl({ ...state, page });
    else link.removeAttribute("href");
    link.setAttribute("aria-disabled", String(!enabled));
  }

  function renderResults() {
    renderViewControls();
    const checkpointView = state.view === "checkpoints";
    const matched = filterCheckpoints(state);
    const filtered = checkpointView ? sortCheckpoints(matched, state.sort) : filterFamilies(state, matched);
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    state.page = Math.min(state.page, pages);
    const offset = (state.page - 1) * pageSize;
    const shown = filtered.slice(offset, offset + pageSize);

    if (search.value !== state.q) search.value = state.q;
    sort.value = state.sort;
    for (const radio of byId("role-filters").querySelectorAll("input")) radio.checked = radio.value === state.load_mode;
    for (const name of selectFilters) facets.elements[name].value = state[name];
    byId("area-field").hidden = areas.size < 2 && !state.area;

    const activeFilters = filterNames.filter((name) => state[name]).length;
    byId("filter-count").hidden = !activeFilters;
    byId("filter-count").textContent = activeFilters;
    byId("reset-facets").hidden = !activeFilters;
    const modelCount = new Set(matched.map((checkpoint) => checkpoint.familyId)).size;
    const checkpointCount = matched.length;
    const modelLabel = `${modelCount} ${modelCount === 1 ? "model" : "models"}`;
    const checkpointLabel = `${checkpointCount} ${checkpointCount === 1 ? "checkpoint" : "checkpoints"}`;
    const range = pages > 1 ? ` · ${offset + 1}–${offset + shown.length}` : "";
    const [primary, secondary] = checkpointView ? [checkpointLabel, modelLabel] : [modelLabel, checkpointLabel];
    replaceContents(byId("result-status"), element("strong", { text: primary }), ` · ${secondary}${range}`);
    replaceContents(grid, ...shown.map(checkpointView ? createCheckpointCard : createModelCard));
    byId("empty-state").hidden = Boolean(shown.length);
    byId("pagination").hidden = pages <= 1;
    setPageLink("previous-page", state.page - 1, state.page > 1);
    setPageLink("next-page", state.page + 1, state.page < pages);
    byId("page-status").textContent = `Page ${state.page} of ${pages}`;
  }

  function redirectLegacyLink() {
    const previousPages = { "#repositories": "repositories.html", "#usage": "usage.html", "#tasks": "index.html" };
    if (hasOwn(previousPages, location.hash)) {
      location.replace(previousPages[location.hash]);
      return true;
    }
    const params = new URLSearchParams(location.hash.slice(1));
    if (!params.has("model")) return false;
    location.replace(modelUrl(params.get("model"), params.get("version"), state));
    return true;
  }

  if (!redirectLegacyLink()) {
    renderOverview();
    renderResults();
    pageReady();
    window.addEventListener("hashchange", redirectLegacyLink);

    if (matchMedia("(max-width: 49rem)").matches && !filterNames.some((name) => state[name])) {
      byId("filters-panel").open = false;
    }

    byId("search-form").addEventListener("submit", (event) => event.preventDefault());
    search.addEventListener("input", () => updateFilters({ q: search.value }));
    facets.addEventListener("change", ({ target }) => updateFilters({ [target.name]: target.value }));
    facets.addEventListener("reset", (event) => {
      event.preventDefault();
      updateFilters(Object.fromEntries(filterNames.map((name) => [name, ""])));
    });
    sort.addEventListener("change", () => updateFilters({ sort: sort.value }));
    byId("catalog-view").addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button || button.value === state.view) return;
      const view = button.value;
      const nextSort = sortOptions[view].some(([value]) => value === state.sort) ? state.sort : filterDefaults.sort;
      updateFilters({ view, sort: nextSort });
    });
    byId("reset-search").addEventListener("click", () => {
      updateFilters({ ...filterDefaults, view: state.view });
      search.focus({ preventScroll: true });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey &&
          !event.target.closest("input, select, textarea, [contenteditable]")) {
        event.preventDefault();
        search.focus();
      }
    });
  }
})(window.ModelZoo);
