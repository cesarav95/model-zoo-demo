(function (zoo) {
  const { checkpoints, familiesById, preferredCheckpoint, repositoryUrl, formatLabel, roles, loadModes } = zoo.models;
  const { availableExamples, renderExample, registry, registryUrl } = zoo.examples;
  const { catalogUrl, familyUrl, readFilters } = zoo.links;
  const { checkpointParameters, renderParameters, pythonLiteral } = zoo.parameters;
  const { byId, element, setCode, setOptions, replaceContents, pageReady } = zoo.ui;

  const params = new URLSearchParams(location.search);
  const requestedAlias = params.get("model");
  const requestedVersion = params.get("version");
  const requestedFamily = params.get("family")?.split(":").pop();
  const matching = checkpoints.filter((checkpoint) => checkpoint.alias === requestedAlias &&
    (!requestedFamily || checkpoint.familyId === requestedFamily) &&
    (!requestedVersion || String(checkpoint.versionNumber) === requestedVersion));
  const requestedCheckpoint = matching[matching.length - 1];
  const family = familiesById.get(requestedFamily || requestedCheckpoint?.familyId);
  const filters = readFilters(params);
  let selected = requestedCheckpoint || (!requestedAlias && family ? preferredCheckpoint(family.checkpoints) : undefined);
  let selectedMode = params.get("mode") || filters.load_mode;
  let selectedExample = params.get("example");
  let selectedLanguage;

  const roleSelect = byId("checkpoint-role");
  const datasetSelect = byId("checkpoint-dataset");
  const variantSelect = byId("checkpoint-variant");
  const languageSelect = byId("example-language");

  function variantLabel(checkpoint) {
    return `${checkpoint.method.name} · ${checkpoint.repository.title} · ${checkpoint.alias}` +
      (checkpoint.versionCount > 1 ? ` · v${checkpoint.versionNumber}` : "");
  }

  function renderSelector() {
    const roleOptions = new Map(family.checkpoints.map((checkpoint) => [checkpoint.role, roles.get(checkpoint.role)]));
    setOptions(roleSelect, [...roleOptions]);
    roleSelect.value = selected.role;
    const roleCheckpoints = family.checkpoints.filter((checkpoint) => checkpoint.role === selected.role);
    const availableDatasets = new Map(roleCheckpoints.map((checkpoint) => [checkpoint.dataset, checkpoint]));
    const names = new Map();
    for (const checkpoint of availableDatasets.values()) names.set(checkpoint.datasetInfo.name, (names.get(checkpoint.datasetInfo.name) || 0) + 1);
    const datasetOptions = [...availableDatasets].map(([id, checkpoint]) => [id, names.get(checkpoint.datasetInfo.name) > 1 ? checkpoint.datasetName : checkpoint.datasetInfo.name]);
    setOptions(datasetSelect, datasetOptions.sort((first, second) => first[1].localeCompare(second[1], "en")));
    datasetSelect.value = selected.dataset;
    const variants = roleCheckpoints.filter((checkpoint) => checkpoint.dataset === selected.dataset);
    setOptions(variantSelect, variants.map((checkpoint) => [String(family.checkpoints.indexOf(checkpoint)), variantLabel(checkpoint)]));
    variantSelect.value = String(family.checkpoints.indexOf(selected));
    byId("checkpoint-variant-field").hidden = variants.length < 2;
    if (!selected.loadModes.includes(selectedMode)) selectedMode = selected.loadModes[0];
    renderModes();
    const directUrl = selected.version.checkpoint_url;
    const download = byId("checkpoint-link");
    byId("checkpoint-actions").hidden = !directUrl;
    if (directUrl) download.href = directUrl;
    else download.removeAttribute("href");
  }

  function modeLabel(mode) {
    return selected.repository.load_modes?.[selected.role]?.[mode]?.name || loadModes.get(mode) || formatLabel(mode);
  }

  function languageLabel(language) {
    const names = { javascript: "JavaScript", typescript: "TypeScript" };
    return names[language.toLowerCase()] || formatLabel(language);
  }

  function renderChoices(id, options, value, onSelect) {
    const group = byId(id);
    const restoreFocus = group.contains(document.activeElement);
    const buttons = options.map(([key, label]) => {
      const active = key === value;
      const button = element("button", { text: label });
      button.type = "button";
      button.value = key;
      button.setAttribute("aria-pressed", String(active));
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") !== "true") onSelect(key);
      });
      return button;
    });
    replaceContents(group, ...buttons);
    if (restoreFocus) buttons.find((button) => button.value === value)?.focus({ preventScroll: true });
  }

  function renderModes() {
    const options = selected.loadModes.map((mode) => [mode, modeLabel(mode)]);
    if (options.length === 1) {
      replaceContents(byId("load-mode-options"), element("span", { text: options[0][1], className: "single-mode" }));
      return;
    }
    renderChoices("load-mode-options", options, selectedMode, (mode) => {
      selectedMode = mode;
      selectedExample = undefined;
      for (const button of byId("load-mode-options").querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button.value === mode));
      }
      renderModel();
      updateUrl();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        byId("model-code").parentElement.animate(
          [{ opacity: .65 }, { opacity: 1 }],
          { duration: 160, easing: "ease-out" }
        );
      }
    });
  }

  function setFacts(id, facts) {
    const items = facts.filter(([, value]) => value !== undefined && value !== null && value !== "").map(([name, value]) => {
      const fact = element("div");
      const detail = element("dd");
      detail.append(String(value) === value || typeof value === "number" ? String(value) : value);
      fact.append(element("dt", { text: name }), detail);
      return fact;
    });
    replaceContents(byId(id), ...items);
  }

  function facetLink(text, filters) {
    if (!text || !Object.values(filters).some(Boolean)) return text || "";
    return element("a", { text, href: catalogUrl(filters) });
  }
  const labelList = (values = []) => values.map(formatLabel).join(", ");

  function renderDatasetDetails(checkpoint) {
    const profile = checkpoint.collection?.data_profile;
    const facts = [
      ["Research area", checkpoint.area], ["Architecture features", labelList(checkpoint.model.architecture_features)],
      ["Learning paradigm", formatLabel(checkpoint.method.learning_paradigm)], ["Pretraining objective", formatLabel(checkpoint.method.objective)],
      ["SSL method description", checkpoint.method.description], ["Data profile", profile?.name],
      ["Data description", profile?.description], ["Modality", formatLabel(profile?.modality)],
      ["Sensors", labelList(profile?.sensors)], ["Channels", profile?.channels?.join(", ")],
      ["Window samples", profile?.window_samples], ["Data format", profile?.dtype],
      ["Label column", profile?.label_column], ["Classes", profile?.num_classes],
      ["Task type", checkpoint.tasks.map((task) => formatLabel(task.task_type)).join(", ")],
      ["Prediction target", checkpoint.tasks.map((task) => formatLabel(task.prediction_target)).join(", ")],
      ["Task domain", checkpoint.tasks.map((task) => formatLabel(task.domain)).join(", ")],
      ["Task description", checkpoint.tasks.map((task) => task.description).filter(Boolean).join(" ")],
      ["Dataset source", checkpoint.collection?.data_url && element("a", { text: checkpoint.collection.name, href: checkpoint.collection.data_url })],
    ];
    setFacts("dataset-facts", facts);
    byId("dataset-details").hidden = !byId("dataset-facts").childElementCount;
  }

  function renderModel() {
    const { repository, role, version, versionNumber, alias, description, model } = selected;
    byId("model-header").dataset.role = selectedMode;
    byId("model-alias").textContent = selected.versionCount > 1 ? `${alias} · v${versionNumber}` : alias;
    byId("model-role").textContent = [roles.get(role), selectedMode && modeLabel(selectedMode)].filter(Boolean).join(" · ");
    byId("model-description").textContent = description || "";
    byId("model-description").hidden = !description;

    setFacts("model-facts", [
      ["Dataset", facetLink(selected.datasetName, { dataset: selected.dataset })],
      ["Dataset task", selected.tasks.map((task) => task.name).join(", ")],
      ["Data type", labelList(selected.datasetInfo.data_types)],
      ["SSL method", facetLink(selected.method.name, { method: selected.methodId })],
      ["Checkpoint role", facetLink(roles.get(role), { role })],
      ["Model type", formatLabel(model.model_type)],
      ["Architecture", facetLink(formatLabel(model.architecture_type), { architecture: model.architecture_type })],
      ["Source repository", element("a", { text: repository.title, href: repositoryUrl(repository) })],
      ["Source entry point", element("code", { text: version.entrypoint, className: "metadata-code" })],
      ["Alias version", String(versionNumber)],
      ["Dependencies", repository.requirements?.join(", ")],
    ]);
    renderDatasetDetails(selected);

    const registeredArgs = element("ul", { className: "registered-arguments" });
    registeredArgs.setAttribute("role", "list");
    for (const [key, value] of Object.entries(version.kwargs ?? {})) {
      const item = element("li");
      item.append(element("code", { text: `${key}=${pythonLiteral(value)}` }));
      registeredArgs.append(item);
    }
    setFacts("model-integrity", [
      ["Registered alias arguments", registeredArgs.childElementCount ? registeredArgs : "Default settings"],
      ["Model state SHA-256", version.checksum ? element("code", { text: version.checksum, className: "metadata-code" }) : "Unrecorded"],
    ]);
    const registryLink = byId("model-registry");
    registryLink.textContent = registry;
    registryLink.href = registryUrl;
    byId("model-reference").href = `usage.html#parameters-${repository.id}`;
    renderExampleSelection();
    byId("model-content").hidden = false;
  }

  function detailExamples() {
    const examples = availableExamples(selected, selectedMode);
    if (!["generator", "classifier"].includes(selectedMode)) return examples;
    // The registry lists the loading example before extended usage examples.
    const loadingExamples = new Map();
    for (const example of examples) {
      if (!loadingExamples.has(example.language)) loadingExamples.set(example.language, example);
    }
    return [...loadingExamples.values()];
  }

  function renderExampleSelection() {
    const examples = detailExamples();
    const example = examples.find((item) => item.id === selectedExample) ||
      examples.find((item) => item.language === selectedLanguage) || examples[0];
    selectedExample = example?.id;
    selectedLanguage = example?.language;

    const languages = [...new Set(examples.map((item) => item.language))];
    const languageExamples = examples.filter((item) => item.language === selectedLanguage);
    byId("example-field").hidden = languageExamples.length < 2;
    renderChoices("example-options", languageExamples.map((item) => [item.id, item.name]), selectedExample, (id) => {
      selectedExample = id;
      renderExampleSelection();
      updateUrl();
    });
    setOptions(languageSelect, languages.map((language) => [language, languageLabel(language)]));
    languageSelect.value = selectedLanguage || "";
    byId("code-language-field").hidden = languages.length < 2;
    byId("model-code-language").hidden = languages.length > 1;
    byId("model-code-panel").hidden = !example;

    const note = byId("example-note");
    note.hidden = false;
    note.textContent = example?.description || "No example is registered for this load mode.";
    if (example) {
      byId("model-code-language").textContent = languageLabel(example.language);
      const code = renderExample(example, selected);
      const codeTarget = byId("model-code");
      if (example.language.toLowerCase() === "python") setCode(codeTarget, code);
      else codeTarget.textContent = code;
    }
    renderParameters(byId("model-parameters"), checkpointParameters(selected, example));
  }

  function updateUrl() {
    history.replaceState(null, "", familyUrl(family.id, selected, filters, { mode: selectedMode, example: selectedExample }));
  }

  function selectCheckpoint(checkpoint) {
    selected = checkpoint;
    renderSelector();
    renderModel();
    updateUrl();
  }

  byId("back-to-models").href = catalogUrl(filters);
  if (filters.view === "checkpoints") byId("back-to-models").querySelector("span").textContent = "Back to checkpoints";
  if (selected && family) {
    document.title = `${family.title} | H.IAAC Model Zoo`;
    byId("model-title").textContent = family.title;
    const total = family.checkpoints.length;
    const repositoryNames = [...new Set(family.checkpoints.map((checkpoint) => checkpoint.repository.title))];
    byId("model-summary").textContent = `${repositoryNames.join(" · ")} · ${total} ${total === 1 ? "checkpoint" : "checkpoints"}`;
    renderSelector();
    renderModel();
    roleSelect.addEventListener("change", () => selectCheckpoint(preferredCheckpoint(family.checkpoints.filter((checkpoint) => checkpoint.role === roleSelect.value), selected)));
    datasetSelect.addEventListener("change", () => selectCheckpoint(preferredCheckpoint(family.checkpoints.filter((checkpoint) => checkpoint.role === selected.role && checkpoint.dataset === datasetSelect.value), selected)));
    variantSelect.addEventListener("change", () => selectCheckpoint(family.checkpoints[Number(variantSelect.value)]));
    languageSelect.addEventListener("change", () => {
      selectedLanguage = languageSelect.value;
      selectedExample = undefined;
      renderExampleSelection();
      updateUrl();
    });
  } else {
    document.title = "Model not found | H.IAAC Model Zoo";
    byId("missing-model").hidden = false;
  }
  pageReady();
})(window.ModelZoo);
