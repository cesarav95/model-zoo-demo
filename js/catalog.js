(function (zoo) {
  const { hasOwn } = zoo.ui;
  const {
    architectures, areas, checkpoints, checkpointRoleLabel, checkpointTypeLabels, checkpointTypes, datasets, exampleTargetTasks,
    filterCheckpoints, repositories, roles, targetTasks,
  } = zoo.models;
  const { catalogUrl, filterDefaults, modelUrl, readFilters } = zoo.links;
  const { byId, element, setOptions, replaceContents, pageReady } = zoo.ui;

  const pageSize = 12;
  const selectFilters = ["area", "target_task", "checkpoint_type", "repository", "dataset", "architecture"];
  const filterNames = ["role", ...selectFilters];
  const allRoles = Object.entries(roles);
  const search = byId("model-search");
  const facets = byId("facet-form");
  const sort = byId("sort-models");
  const grid = byId("model-grid");

  const roleCounts = Object.fromEntries(allRoles.map(
    ([key]) => [key, checkpoints.filter((model) => model.role === key).length],
  ));
  const targetCounts = [...targetTasks].map((target) => [
    target, checkpoints.filter((model) => model.targetTask === target).length,
  ]).sort((first, second) => second[1] - first[1]);

  let state = readFilters(new URLSearchParams(location.search));

  function updateFilters(changes) {
    state = { ...state, page: 1, ...changes };
    renderResults();
    if (location.protocol === "file:") return;

    const url = new URL(location.href);
    url.searchParams.delete("task");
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
    input.name = "role";
    input.value = key;
    const amount = element("span", { text: count, className: "role-option-count" });
    amount.setAttribute("aria-hidden", "true");
    option.append(input, element("span", { text: label }), amount);
    return option;
  }

  function createTargetRow(target, count) {
    const item = element("li");
    const button = element("button", { className: "registered-target" });
    button.type = "button";
    button.dataset.target = target;
    button.setAttribute("aria-pressed", "false");
    const unit = count === 1 ? "checkpoint" : "checkpoints";
    button.append(
      element("span", { text: target }),
      element("span", { text: `${count} ${unit}`, className: "target-count" }),
    );
    button.addEventListener("click", () => updateFilters({ target_task: state.target_task === target ? "" : target }));
    item.append(button);
    return item;
  }

  function renderOverview() {
    const allRepositories = Object.entries(repositories);
    byId("checkpoint-total").textContent = checkpoints.length;
    byId("dataset-total").textContent = datasets.size;
    byId("repository-total").textContent = allRepositories.length;
    byId("home-research-area").hidden = areas.size !== 1;
    byId("research-area-name").textContent = areas.size === 1 ? areas.values().next().value : "";
    replaceContents(byId("registered-targets"), ...targetCounts.map(([target, count]) => createTargetRow(target, count)));

    byId("target-examples").hidden = !exampleTargetTasks.length;
    replaceContents(byId("target-example-list"), ...exampleTargetTasks.map((name) => element("li", { text: name })));

    replaceContents(byId("role-filters"),
      createRoleOption("", "All roles", checkpoints.length),
      ...allRoles.map(([key, role]) => createRoleOption(key, role.label, roleCounts[key])),
    );
    const alphabetize = (options) => [...options].sort((first, second) => first[1].localeCompare(second[1], "en"));
    setOptions(byId("area-filter"), alphabetize([...areas].map((area) => [area, area])), "All research areas");
    setOptions(byId("target-task-filter"), alphabetize([...targetTasks].map((target) => [target, target])), "All target tasks");
    setOptions(byId("checkpoint-type-filter"), [...checkpointTypes].map((key) => [key, checkpointTypeLabels[key] || key]), "All checkpoints");
    setOptions(byId("repository-filter"), allRepositories.map(([key, repo]) => [key, repo.title]), "All repositories");
    setOptions(byId("dataset-filter"), alphabetize(datasets), "All datasets");
    setOptions(byId("architecture-filter"), alphabetize(architectures), "All architectures");
  }

  function createCard(model) {
    const card = byId("model-card").content.cloneNode(true);
    const link = card.querySelector("a");
    const version = model.versionCount > 1 ? model.versionNumber : undefined;
    link.href = modelUrl(model.alias, version, state);
    link.dataset.role = model.role;
    card.querySelector(".model-card-icon use").setAttribute("href", `#${roles[model.role].icon}`);
    card.querySelector("h3").textContent = model.displayTitle;
    card.querySelector(".model-alias").textContent = model.versionCount > 1
      ? `${model.alias} · v${model.versionNumber}` : model.alias;
    card.querySelector(".model-role").textContent = checkpointRoleLabel(model);
    const taskCode = card.querySelector(".model-target");
    taskCode.hidden = !model.targetCode;
    taskCode.textContent = model.targetCode;
    taskCode.title = model.targetTask;
    return card;
  }

  function setPageLink(id, page, enabled) {
    const link = byId(id);
    if (enabled) link.href = catalogUrl({ ...state, page });
    else link.removeAttribute("href");
    link.setAttribute("aria-disabled", String(!enabled));
  }

  function renderResults() {
    const filtered = filterCheckpoints(state);
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    state.page = Math.min(state.page, pages);
    const offset = (state.page - 1) * pageSize;
    const shown = filtered.slice(offset, offset + pageSize);

    if (search.value !== state.q) search.value = state.q;
    sort.value = state.sort;
    for (const radio of byId("role-filters").querySelectorAll("input")) radio.checked = radio.value === state.role;
    for (const name of selectFilters) facets.elements[name].value = state[name];
    byId("area-field").hidden = areas.size < 2 && !state.area;
    byId("target-task-field").hidden = targetTasks.size < 2 && !state.target_task;

    const activeFilters = filterNames.filter((name) => state[name]).length;
    byId("filter-count").hidden = !activeFilters;
    byId("filter-count").textContent = activeFilters;
    byId("reset-facets").hidden = !activeFilters;
    for (const button of byId("registered-targets").querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(state.target_task === button.dataset.target));
    }

    const noun = filtered.length === 1 ? "checkpoint" : "checkpoints";
    const range = pages > 1 ? ` · ${offset + 1}–${offset + shown.length}` : "";
    replaceContents(byId("result-status"), element("strong", { text: filtered.length }), ` ${noun}${range}`);
    replaceContents(grid, ...shown.map(createCard));
    byId("empty-state").hidden = Boolean(shown.length);
    byId("pagination").hidden = pages <= 1;
    setPageLink("previous-page", state.page - 1, state.page > 1);
    setPageLink("next-page", state.page + 1, state.page < pages);
    byId("page-status").textContent = `Page ${state.page} of ${pages}`;
  }

  function redirectLegacyLink() {
    const previousPages = { "#repositories": "repositories.html", "#usage": "usage.html" };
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
    byId("reset-search").addEventListener("click", () => {
      updateFilters(filterDefaults);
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
