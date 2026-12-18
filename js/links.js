(function (zoo) {
  const { architectures, areas, datasets, repositories, roles, loadModes, sslMethods, checkpoints } = zoo.models;
  const filterDefaults = {
    q: "", role: "", load_mode: "", area: "", repository: "", dataset: "", architecture: "", method: "", view: "models", sort: "registry", page: 1,
  };

  const sortOptions = {
    models: [
      ["registry", "Catalog order"], ["name", "Name A–Z"], ["name-desc", "Name Z–A"],
    ],
    checkpoints: [
      ["registry", "Catalog order"], ["name", "Alias A–Z"], ["name-desc", "Alias Z–A"],
      ["macs", "MACs (lowest first)"], ["macs-desc", "MACs (highest first)"],
      ["parameters", "Parameters (lowest first)"], ["parameters-desc", "Parameters (highest first)"],
    ],
  };

  function readFilters(params) {
    const role = params.get("role") || params.get("task");
    const legacyType = params.get("checkpoint_type");
    const trainingRole = legacyType === "finetuned" ? "downstream" : legacyType;
    const dataset = params.get("dataset");
    const oldDataset = checkpoints.find((checkpoint) => checkpoint.datasetInfo.code === dataset)?.dataset;
    const architecture = params.get("architecture");
    const oldArchitecture = checkpoints.find((checkpoint) => checkpoint.familyId === architecture)?.architecture;
    const view = params.get("view") === "checkpoints" ? "checkpoints" : filterDefaults.view;
    const sort = params.get("sort");
    return {
      q: [params.get("q"), params.get("target_task")].filter(Boolean).join(" "),
      role: roles.has(role) ? role : roles.has(trainingRole) ? trainingRole : "",
      load_mode: loadModes.has(params.get("load_mode")) ? params.get("load_mode") : loadModes.has(role) ? role : "",
      area: areas.has(params.get("area")) ? params.get("area") : "",
      repository: Object.hasOwn(repositories, params.get("repository")) ? params.get("repository") : "",
      dataset: datasets.has(dataset) ? dataset : oldDataset || "",
      architecture: architectures.has(architecture) ? architecture : oldArchitecture || "",
      method: sslMethods.has(params.get("method")) ? params.get("method") : "",
      view,
      sort: sortOptions[view].some(([value]) => value === sort) ? sort : filterDefaults.sort,
      page: Math.max(1, Number.parseInt(params.get("page"), 10) || 1),
    };
  }

  function filterParams(filters) {
    const params = new URLSearchParams();
    for (const [name, initial] of Object.entries(filterDefaults)) {
      const value = filters[name];
      if (value !== undefined && value !== initial) params.set(name, value);
    }
    return params;
  }

  function catalogUrl(filters = {}) {
    const query = filterParams(filters).toString();
    return query ? "index.html?" + query : "index.html";
  }

  function modelUrl(alias, version, filters = {}) {
    const params = new URLSearchParams({ model: alias });
    if (version !== undefined && version !== null) params.set("version", version);
    for (const [key, value] of filterParams(filters)) params.set(key, value);
    return "model.html?" + params;
  }

  function familyUrl(familyId, checkpoint, filters = {}, selection = {}) {
    const params = new URLSearchParams({ family: familyId });
    if (checkpoint) {
      params.set("model", checkpoint.alias);
      params.set("version", checkpoint.versionNumber);
    }
    if (selection.mode) params.set("mode", selection.mode);
    if (selection.example) params.set("example", selection.example);
    for (const [key, value] of filterParams(filters)) params.set(key, value);
    return "model.html?" + params;
  }

  zoo.links = { filterDefaults, sortOptions, readFilters, catalogUrl, modelUrl, familyUrl };
})(window.ModelZoo);
