(function (zoo) {
  const { hasOwn } = zoo.ui;
  const catalog = zoo.catalog;

  const roleDefinitions = {
    encoder: {
      label: "Encoder",
      icon: "layer-group",
      keywords: "Feature extraction",
      description: "Pretrained encoder for extracting feature representations.",
    },
    generator: {
      label: "Generator",
      icon: "wand-magic-sparkles",
      keywords: "Generation",
      description: "Pretrained model for generating synthetic data.",
    },
    classifier: {
      label: "Classifier",
      icon: "tags",
      keywords: "Classification",
      description: "Model that assigns inputs to classes defined by its training dataset.",
    },
    detection: {
      label: "Detector",
      icon: "magnifying-glass",
      keywords: "Detection",
      description: "Research model for identifying targets defined by its training dataset.",
    },
    model: {
      label: "Model",
      icon: "layer-group",
      description: "",
    },
  };

  const checkpointTypeLabels = {
    pretrained: "Pretrained",
    finetuned: "Fine-tuned",
  };

  const repositories = Object.fromEntries(Object.entries(catalog.repositories).map(
    ([id, repository]) => [id, {
      ...repository,
      title: repository.title || repository.repository_main.split(":")[0].split("/").pop(),
    }],
  ));

  function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  function roleInfo(key) {
    if (hasOwn(roleDefinitions, key)) return roleDefinitions[key];
    const label = key.replace(/[-_]+/g, " ").replace(/^./, (initial) => initial.toUpperCase());
    return { ...roleDefinitions.model, label };
  }

  function toCheckpoint(model, version, index) {
    const repository = repositories[version.repo_id];
    const area = version.research_area || model.research_area || repository.research_area || "";
    const targetTask = version.target_task || model.target_task || repository.target_task || "";
    const role = version.model_role || model.model_role || version.task || model.task || "model";
    const checkpointType = version.checkpoint_type || model.checkpoint_type || "";
    const dataset = version.dataset || model.dataset || "";
    const datasetName = version.dataset_name || model.dataset_name || dataset;
    const architectureKey = version.architecture || model.architecture || "";
    const architecture = version.architecture_name || model.architecture_name || architectureKey;
    const method = version.method || model.method;
    const title = version.title || model.title || [method, architecture].filter(Boolean).join(" ") || model.alias;
    const info = roleInfo(role);
    const description = version.description || model.description || info.description;
    const areaAliases = version.research_area_aliases ?? model.research_area_aliases ??
      (area === repository.research_area ? (repository.research_area_aliases ?? []) : []);
    const targetAliases = version.target_task_aliases ?? model.target_task_aliases ??
      (targetTask === repository.target_task ? (repository.target_task_aliases ?? []) : []);
    const targetCode = version.target_task_code || model.target_task_code ||
      (targetTask === repository.target_task ? repository.target_task_code : "") ||
      targetAliases.find((alias) => /^[A-Z][A-Z0-9-]+$/.test(alias)) || "";
    const displayTitle = [title, datasetName].filter(Boolean).join(" · ");

    return {
      alias: model.alias,
      version,
      versionNumber: index + 1,
      versionCount: model.versions.length,
      title,
      displayTitle,
      description,
      architecture,
      architectureKey,
      area,
      dataset,
      datasetName,
      repository,
      targetTask,
      targetCode,
      role,
      checkpointType,
      searchText: normalize([
        model.alias, version.entrypoint, title, description, area, ...areaAliases, targetTask, targetCode, ...targetAliases,
        dataset, datasetName, architecture, method, repository.title, repository.repository_main,
        repository.paper_title, info.label, info.keywords, checkpointTypeLabels[checkpointType],
      ].join(" ")),
    };
  }

  const checkpoints = catalog.models.flatMap((model) => model.versions.map(
    (version, index) => toCheckpoint(model, version, index),
  ));

  const roles = Object.fromEntries([...new Set(checkpoints.map((model) => model.role))].map(
    (key) => [key, roleInfo(key)],
  ));

  function checkpointRoleLabel(model) {
    const type = checkpointTypeLabels[model.checkpointType];
    const role = model.role === "generator" && model.repository.example_recipe === "har-diffusion"
      ? "Diffusion generator" : roles[model.role].label;
    return type ? `${type} ${role.toLowerCase()}` : role;
  }

  const areas = new Set(checkpoints.map((model) => model.area).filter(Boolean));
  const targetTasks = new Set(checkpoints.map((model) => model.targetTask).filter(Boolean));
  const registeredTargetNames = new Set([...targetTasks].map(normalize));
  const exampleTargetTasks = [
    "Alzheimer’s Disease Detection", "Stroke Detection", "Gait Analysis", "Sleep Staging",
  ].filter((name) => !registeredTargetNames.has(normalize(name)));
  const checkpointTypes = new Set(checkpoints.map((model) => model.checkpointType).filter(Boolean));
  const datasets = new Map(checkpoints.filter((model) => model.dataset).map(
    (model) => [model.dataset, model.datasetName],
  ));
  const architectures = new Map(checkpoints.filter((model) => model.architectureKey).map(
    (model) => [model.architectureKey, model.architecture],
  ));

  function filterCheckpoints(filters) {
    const query = normalize(filters.q);
    const terms = query ? query.split(" ") : [];
    const matches = checkpoints.filter((model) =>
      (!filters.role || model.role === filters.role) &&
      (!filters.area || model.area === filters.area) &&
      (!filters.target_task || model.targetTask === filters.target_task) &&
      (!filters.checkpoint_type || model.checkpointType === filters.checkpoint_type) &&
      (!filters.repository || model.version.repo_id === filters.repository) &&
      (!filters.dataset || model.dataset === filters.dataset) &&
      (!filters.architecture || model.architectureKey === filters.architecture) &&
      terms.every((term) => model.searchText.includes(term)),
    );
    if (filters.sort !== "registry") {
      const direction = filters.sort === "name-desc" ? -1 : 1;
      matches.sort((first, second) => direction * first.alias.localeCompare(second.alias));
    }
    return matches;
  }

  function repositoryUrl(repository) {
    return "https://github.com/" + repository.repository_main.split(":")[0];
  }

  zoo.models = {
    checkpointTypeLabels, repositories, normalize, checkpoints, roles, checkpointRoleLabel, areas, targetTasks, exampleTargetTasks, checkpointTypes, datasets, architectures, filterCheckpoints, repositoryUrl,
  };
})(window.ModelZoo);
