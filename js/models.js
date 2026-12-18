(function (zoo) {
  const catalog = zoo.catalog;
  const definitions = catalog.models.models;
  const datasetDefinitions = catalog.datasets.datasets;
  const collections = catalog.datasets.dataset_collections;
  const methods = catalog.ssl_methods.ssl_methods;
  const tasks = catalog.tasks.tasks;
  const labels = {
    cnn: "CNN", rnn: "RNN", unet: "U-Net", conv1d: "Conv1D", conv2d: "Conv2D",
    gru: "GRU", pretrained: "Pretrained", downstream: "Downstream",
  };

  function formatLabel(value) {
    return labels[value] || String(value || "").replace(/[-_]+/g, " ").replace(/^./, (letter) => letter.toUpperCase());
  }

  function normalize(value) {
    return String(value ?? "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  const repositories = Object.fromEntries(Object.entries(catalog.repositories).map(([id, repository]) => [id, {
    ...repository, id, title: repository.title || repository.repository_main.split(":")[0].split("/").pop(),
  }]));

  function toCheckpoint(checkpoint, version, index) {
    const model = definitions[checkpoint.model_id];
    const dataset = datasetDefinitions[checkpoint.dataset_id];
    const repository = repositories[version.repo_id];
    const collection = collections?.[dataset?.collection_id];
    const method = methods[checkpoint.ssl_method_id];
    if (!model || !dataset || !repository || !method) throw new Error(`Unresolved registry reference for ${checkpoint.alias}.`);
    const datasetTasks = (dataset.task_ids ?? []).map((id) => tasks[id]).filter(Boolean);
    const loadModes = checkpoint.load_mode ?? [];
    const modeNames = loadModes.map((mode) => repository.load_modes?.[checkpoint.role]?.[mode]?.name || formatLabel(mode));
    const datasetName = collection ? `${dataset.name} (${collection.name})` : dataset.name;
    const cost = checkpoint.computational_cost ?? {};
    const metric = (value) => Number.isFinite(value) && value >= 0 ? value : null;
    return {
      id: checkpoint.id, alias: checkpoint.alias, familyId: checkpoint.model_id,
      model, title: model.name, description: model.description, repository,
      version, versionNumber: index + 1, versionCount: checkpoint.versions.length,
      dataset: checkpoint.dataset_id, datasetName, datasetInfo: dataset, collection, tasks: datasetTasks,
      methodId: checkpoint.ssl_method_id, method, role: checkpoint.role, loadModes,
      computationalCost: { macs: metric(cost.macs), numParameters: metric(cost.num_parameters) },
      architecture: model.architecture_type, modelType: model.model_type, area: repository.research_area || "",
      searchText: normalize([
        checkpoint.alias, version.entrypoint, model.name, model.description, model.architecture_type,
        model.model_type, ...(model.architecture_features ?? []), dataset.name, dataset.code, collection?.name,
        ...(dataset.data_types ?? []), ...datasetTasks.flatMap((task) => [task.name, task.task_type]),
        method.name, method.full_name, method.learning_paradigm, method.description, checkpoint.role,
        ...modeNames, repository.title, repository.repository_main, repository.research_area, repository.publication?.title,
      ].join(" ")),
    };
  }

  const checkpoints = catalog.checkpoints.flatMap((checkpoint) => checkpoint.versions.map(
    (version, index) => toCheckpoint(checkpoint, version, index),
  ));

  const familiesById = new Map();
  for (const checkpoint of checkpoints) {
    if (!familiesById.has(checkpoint.familyId)) {
      familiesById.set(checkpoint.familyId, { id: checkpoint.familyId, title: checkpoint.title, model: checkpoint.model, checkpoints: [] });
    }
    familiesById.get(checkpoint.familyId).checkpoints.push(checkpoint);
  }
  const families = [...familiesById.values()];
  const roles = new Map(checkpoints.map((checkpoint) => [checkpoint.role, formatLabel(checkpoint.role)]));
  const loadModes = new Map(checkpoints.flatMap((checkpoint) => checkpoint.loadModes.map((mode) => [
    mode, checkpoint.repository.load_modes?.[checkpoint.role]?.[mode]?.name || formatLabel(mode),
  ])));
  const areas = new Set(checkpoints.map((checkpoint) => checkpoint.area).filter(Boolean));
  const datasets = new Map(checkpoints.map((checkpoint) => [checkpoint.dataset, checkpoint.datasetName]));
  const architectures = new Map(checkpoints.filter((checkpoint) => checkpoint.architecture).map((checkpoint) => [checkpoint.architecture, formatLabel(checkpoint.architecture)]));
  const sslMethods = new Map(checkpoints.map((checkpoint) => [checkpoint.methodId, checkpoint.method.name]));

  function filterCheckpoints(filters) {
    const terms = normalize(filters.q).split(" ").filter(Boolean);
    return checkpoints.filter((checkpoint) =>
      (!filters.role || checkpoint.role === filters.role) &&
      (!filters.load_mode || checkpoint.loadModes.includes(filters.load_mode)) &&
      (!filters.area || checkpoint.area === filters.area) &&
      (!filters.repository || checkpoint.repository.id === filters.repository) &&
      (!filters.dataset || checkpoint.dataset === filters.dataset) &&
      (!filters.architecture || checkpoint.architecture === filters.architecture) &&
      (!filters.method || checkpoint.methodId === filters.method) &&
      terms.every((term) => checkpoint.searchText.includes(term))
    );
  }

  function filterFamilies(filters, filtered = filterCheckpoints(filters)) {
    const matches = new Map();
    for (const checkpoint of filtered) {
      if (!matches.has(checkpoint.familyId)) matches.set(checkpoint.familyId, []);
      matches.get(checkpoint.familyId).push(checkpoint);
    }
    const results = families.filter((family) => matches.has(family.id)).map((family) => ({ family, matches: matches.get(family.id) }));
    if (filters.sort === "name" || filters.sort === "name-desc") {
      const direction = filters.sort === "name-desc" ? -1 : 1;
      results.sort((first, second) => direction * first.family.title.localeCompare(second.family.title, "en"));
    }
    return results;
  }

  function sortCheckpoints(filtered, sort) {
    if (sort === "registry") return filtered;
    const direction = sort.endsWith("-desc") ? -1 : 1;
    if (sort === "name" || sort === "name-desc") {
      return [...filtered].sort((first, second) => direction * first.alias.localeCompare(second.alias, "en", { numeric: true }));
    }

    const key = sort.startsWith("macs") ? "macs" : "numParameters";
    return [...filtered].sort((first, second) => {
      const a = first.computationalCost[key];
      const b = second.computationalCost[key];
      if (a === null) return b === null ? 0 : 1;
      if (b === null) return -1;
      return direction * (a - b);
    });
  }

  function preferredCheckpoint(options, previous) {
    if (options.includes(previous)) return previous;
    let candidates = options;
    if (previous) {
      for (const key of ["dataset", "role", "methodId"]) {
        const sameValue = candidates.filter((checkpoint) => checkpoint[key] === previous[key]);
        if (sameValue.length) candidates = sameValue;
      }
    }
    const first = candidates[0];
    return first && candidates.findLast((checkpoint) => checkpoint.alias === first.alias);
  }

  function repositoryUrl(repository) {
    return "https://github.com/" + repository.repository_main.split(":")[0];
  }

  zoo.models = {
    repositories, checkpoints, families, familiesById, roles, loadModes, areas, datasets, architectures, sslMethods,
    formatLabel, filterCheckpoints, filterFamilies, sortCheckpoints, preferredCheckpoint, repositoryUrl,
  };
})(window.ModelZoo);
