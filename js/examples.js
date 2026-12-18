(function (zoo) {
  const { checkpoints, repositories } = zoo.models;
  const registry = zoo.catalog.hubRepository;
  const registryUrl = `https://github.com/${registry}`;

  function applicable(example, checkpoint) {
    return (!example.model_ids || example.model_ids.includes(checkpoint.familyId)) &&
      (!example.dataset_ids || example.dataset_ids.includes(checkpoint.dataset));
  }

  function availableExamples(checkpoint, mode) {
    const profile = checkpoint.repository.load_modes?.[checkpoint.role]?.[mode];
    return (profile?.examples ?? []).filter((example) => applicable(example, checkpoint));
  }

  function renderExample(example, checkpoint, version = checkpoint?.versionNumber) {
    if (!checkpoint) return example.code;
    return example.code.replaceAll("{{alias}}", checkpoint.alias).replaceAll("{{version}}", JSON.stringify(version));
  }

  function makeGuide() {
    const guide = new Map();
    function add(example, checkpoint, mode) {
      const key = guide.has(example.id) ? `${checkpoint?.repository.id || "common"}-${checkpoint?.role || "shared"}-${mode || "default"}-${example.id}` : example.id;
      guide.set(key, { example, checkpoint, mode, code: renderExample(example, checkpoint, "latest") });
    }
    for (const repository of Object.values(repositories)) {
      for (const [role, modes] of Object.entries(repository.load_modes ?? {})) {
        for (const [mode, profile] of Object.entries(modes)) {
          for (const example of profile.examples ?? []) {
            const eligible = checkpoints.filter((checkpoint) => checkpoint.repository.id === repository.id &&
              checkpoint.role === role && checkpoint.loadModes.includes(mode) && applicable(example, checkpoint));
            const alias = eligible.some((item) => item.alias === example.reference_alias) ? example.reference_alias : eligible[0]?.alias;
            const checkpoint = eligible.findLast((item) => item.alias === alias);
            if (checkpoint) add(example, checkpoint, mode);
          }
        }
      }
    }
    for (const example of zoo.catalog.common_examples ?? []) add(example);
    return guide;
  }

  zoo.examples = { registry, registryUrl, availableExamples, renderExample, makeGuide };
})(window.ModelZoo);
