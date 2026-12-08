(function (zoo) {
  const { hasOwn } = zoo.ui;
  const { architectures, areas, checkpointTypes, datasets, repositories, roles, targetTasks } = zoo.models;

  const filterDefaults = {
    q: "",
    role: "",
    area: "",
    target_task: "",
    checkpoint_type: "",
    repository: "",
    dataset: "",
    architecture: "",
    sort: "registry",
    page: 1,
  };

  function readCategory(options, name) {
    if (!name) return "";
    if (options.has(name)) return name;
    const key = name.toLowerCase();
    return [...options].find((option) => option.toLowerCase() === key) || "";
  }

  function readFilters(params) {
    const role = params.get("role") ?? params.get("task");
    const areaParam = params.get("area");
    const area = readCategory(areas, areaParam);
    const targetTask = readCategory(targetTasks, params.get("target_task") ?? (area ? "" : areaParam));
    const checkpointType = params.get("checkpoint_type");
    const repository = params.get("repository");
    const dataset = params.get("dataset");
    const architecture = params.get("architecture");
    const sort = params.get("sort");

    return {
      q: params.get("q") || "",
      role: hasOwn(roles, role) ? role : "",
      area,
      target_task: targetTask,
      checkpoint_type: checkpointTypes.has(checkpointType) ? checkpointType : "",
      repository: hasOwn(repositories, repository) ? repository : "",
      dataset: datasets.has(dataset) ? dataset : "",
      architecture: architectures.has(architecture) ? architecture : "",
      sort: ["name", "name-desc"].includes(sort) ? sort : filterDefaults.sort,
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

  zoo.links = {
    filterDefaults, readFilters, catalogUrl, modelUrl,
  };
})(window.ModelZoo);
