(function (zoo) {
  const { checkpoints, checkpointRoleLabel, checkpointTypeLabels, repositoryUrl, roles } = zoo.models;
  const { loadExample, registry, registryUrl } = zoo.examples;
  const { catalogUrl, modelUrl, readFilters } = zoo.links;
  const { checkpointParameters, renderParameters } = zoo.parameters;
  const { byId, element, setCode, replaceContents, pageReady } = zoo.ui;

  const params = new URLSearchParams(location.search);
  const requestedAlias = params.get("model");
  const requestedVersion = params.get("version");
  const matchingModels = checkpoints.filter(
    (item) => item.alias === requestedAlias &&
      (!requestedVersion || String(item.versionNumber) === requestedVersion),
  );
  const model = matchingModels[matchingModels.length - 1];

  function setFacts(id, facts) {
    const items = facts.filter(([, value]) => value).map(([name, value]) => {
      const fact = element("div");
      const detail = element("dd");
      detail.append(value);
      fact.append(element("dt", { text: name }), detail);
      return fact;
    });
    replaceContents(byId(id), ...items);
  }

  function facetLink(text, filters) {
    if (!text || !Object.values(filters).some(Boolean)) return text || "";
    return element("a", { text, href: catalogUrl(filters) });
  }

  function renderModel(model) {
    const { repository, role, version, versionNumber, displayTitle, area, targetTask, alias, description } = model;
    const args = version.kwargs || {};
    const benchmarkEncoder = repository.example_recipe === "benchmark-ssl";
    const registeredVersion = model.versionCount > 1 ? versionNumber : undefined;

    document.title = `${displayTitle} | H.IAAC Model Zoo`;
    byId("model-header").dataset.role = role;
    byId("model-title").textContent = displayTitle;
    byId("model-alias").textContent = alias;
    byId("model-role").textContent = checkpointRoleLabel(model);
    byId("model-description").textContent = description;
    byId("model-description").hidden = !description;
    const download = byId("checkpoint-link");
    download.hidden = !version.checkpoint_url;
    if (version.checkpoint_url) download.href = version.checkpoint_url;

    setFacts("model-facts", [
      ["Dataset", facetLink(model.datasetName, { dataset: model.dataset })],
      ["Target Task", facetLink(targetTask, { target_task: targetTask })],
      ["Research Area", facetLink(area, { area })],
      ["Source Repository", element("a", { text: repository.title, href: repositoryUrl(repository) })],
      ["Architecture", facetLink(model.architecture, { architecture: model.architectureKey })],
      ["Model Role", facetLink(roles[role].label, { role })],
      ["Checkpoint Type", facetLink(checkpointTypeLabels[model.checkpointType], { checkpoint_type: model.checkpointType })],
      ["SSL Method", benchmarkEncoder && version.method],
      ["Source Entry Point", element("code", { text: version.entrypoint, className: "metadata-code" })],
      ["Alias Version", String(versionNumber)],
      ["Dependencies", repository.requirements?.join(", ")],
    ]);

    const registeredArgs = element("ul", { className: "registered-arguments" });
    registeredArgs.setAttribute("role", "list");
    for (const [key, value] of Object.entries(args)) {
      const pythonLiteral = value === null ? "None" : typeof value === "boolean" ? (value ? "True" : "False") : JSON.stringify(value);
      const item = element("li");
      item.append(element("code", { text: `${key}=${pythonLiteral}` }));
      registeredArgs.append(item);
    }
    const diffusionClassifier = role === "classifier" && repository.example_recipe === "har-diffusion";
    setFacts("model-integrity", [
      ["Registered Alias Arguments", registeredArgs.childElementCount ? registeredArgs : "Default settings"],
      ["Model State SHA-256", version.checksum ? element("code", { text: version.checksum, className: "metadata-code" }) : "Unrecorded"],
      ["Checkpoint File MD5", version.checkpoint_md5 && element("code", { text: version.checkpoint_md5, className: "metadata-code" })],
    ]);

    const registryLink = byId("model-registry");
    registryLink.textContent = registry;
    registryLink.href = registryUrl;
    byId("model-url").dataset.copyValue = new URL(modelUrl(alias, registeredVersion), location.href).href;
    const note = byId("example-note");
    note.hidden = !diffusionClassifier && !benchmarkEncoder;
    if (diffusionClassifier) {
      note.textContent = "This example includes the classification head. Set head=False to load the registered backbone.";
    } else if (benchmarkEncoder) {
      note.textContent = "Use float32 input shaped (batch, 6, 60) in DAGHAR channel order. The encoder returns features whose shape depends on the architecture.";
      const reference = byId("model-reference");
      reference.href = "usage.html#benchmark-parameters";
      reference.textContent = "SSL encoder reference";
    }
    setCode(byId("model-code"), loadExample(model));
    renderParameters(byId("model-parameters"), checkpointParameters(model));
    byId("model-content").hidden = false;
  }

  byId("back-to-models").href = catalogUrl(readFilters(params));

  if (model) {
    renderModel(model);
  } else {
    document.title = "Checkpoint not found | H.IAAC Model Zoo";
    byId("missing-model").hidden = false;
  }
  pageReady();
})(window.ModelZoo);
