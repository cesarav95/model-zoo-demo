(function (zoo) {
  const { element } = zoo.ui;

  const loader = [
    ["repo_or_dir", "str", null, 'GitHub repository that hosts the Model Zoo aliases.', ['"HubertPalo/test-hubconf2"']],
    ["model", "str", null, "Case-sensitive name of the checkpoint alias. Use torch.hub.list to discover published aliases.", ['"LFR_TS2VEC_MS"', "Any published alias"]],
    ["version", "str or int", '"latest"', "Selects an alias version. A number pins the checkpoint to that version. The latest option selects the last registered version.", ['"latest"', "1, 2, …"]],
    ["source", "str", '"github"', "Resolves the central registry through GitHub.", ['"github"']],
    ["trust_repo", "bool or str", '"check"', 'True adds the repository to the trusted list. False asks for confirmation. "check" prompts only when the repository is unfamiliar.', ["True", "False", '"check"']],
    ["force_reload", "bool", "False", "True refreshes the downloaded repository code. False reuses cached code when available.", ["True", "False"]],
    ["verbose", "bool", "True", "Set to False to suppress Torch Hub messages about cache hits.", ["True", "False"]],
    ["skip_validation", "bool", "False", "False checks whether the requested ref belongs to the GitHub repository owner. True skips that check.", ["True", "False"]],
  ];

  const alias = [
    ["stage", "str", "Alias-defined", "Selects a pretrained diffusion generator or a fine-tuned classifier checkpoint. The registry sets it from the selected alias.", ['"generator"', '"classifier"']],
    ["head", "bool", "False", "For a diffusion classifier, True includes the classification head and returns logits during inference. False loads the backbone.", ["True", "False"]],
    ["custom_encoder", "dict or None", "None", "For a diffusion generator, pass a dictionary to extract features with the settings below. None returns the generator.", ["None", "Encoder settings dictionary"]],
  ];

  const benchmark = [
    ["role", "str", '"pretrained"', "Loads the self-supervised weights from the benchmark checkpoint. The central registry sets this argument for every published SSL alias.", []],
    ["head", "bool", "False", "Returns the pretrained encoder. Its forward pass produces features, with a layout that depends on the backbone.", []],
  ];

  const encoder = [
    ["diffusion_timestep", "int", "0", "Sets the diffusion timestep used during feature extraction.", ["0–999"]],
    ["encoder_depth", "int, str or None", "None", "Selects the internal feature block. An integer or numeric string selects a block directly. A percentage uses the architecture mapping below.", ['"25%"', '"50%"', '"75%"', '"100%"', "Block index", "None"]],
    ["pass_strategy", "str", '"single"', 'Controls feature extraction. "single" uses one pass and "double" uses two passes.', ['"single"', '"double"']],
  ];

  const diffusion = [
    ["device", "str or torch.device", '"cpu"', 'Places the model on a PyTorch device. "auto" selects CUDA when available and CPU otherwise.', ['"cpu"', '"cuda"', '"cuda:0"', '"auto"', "torch.device"]],
    ["eval_mode", "bool", "True", "True puts the model in evaluation mode. False leaves its training state unchanged during preparation.", ["True", "False"]],
    ["output_dir", "str, Path or None", "None", "Sets the destination for downloaded diffusion weights. None uses the Torch Hub checkpoint cache.", ["Directory path", "None"]],
    ["pretrained", "bool", "True", "True loads published weights for the alias. False initializes the architecture without downloading those weights.", ["True", "False"]],
    ["weights_only", "bool", "True", "Controls checkpoint deserialization. True loads weights with PyTorch's restricted deserializer. False requests full deserialization.", ["True", "False"]],
  ];

  const parameterGroups = [
    { id: "loader-parameters", title: "Torch Hub and registry", scope: "All checkpoints", items: loader },
    { id: "benchmark-parameters", title: "Benchmark SSL encoders", scope: "Fixed by the central registry", items: benchmark },
    { id: "model-parameters", title: "Diffusion model options", scope: "Depends on the alias", items: alias },
    { id: "encoder-parameters", title: "Custom encoder settings", scope: "Diffusion generators", items: encoder },
    { id: "diffusion-parameters", title: "Diffusion loading options", scope: "Diffusion checkpoints", items: diffusion },
  ];

  function checkpointParameters(model) {
    const names = new Set(["version", "trust_repo", "force_reload", ...Object.keys(model.version.kwargs ?? {})]);
    if (model.repository.example_recipe === "benchmark-ssl") {
      return [...loader, ...benchmark].filter(([name]) => names.has(name));
    }
    if (model.repository.example_recipe === "har-diffusion") {
      names.add("device");
      names.add(model.role === "generator" ? "custom_encoder" : "head");
    }
    return [...loader, ...alias, ...diffusion].filter(([name]) => names.has(name));
  }

  function renderParameters(list, parameters) {
    for (const [name, type, initial, description, values] of parameters) {
      const item = element("div", { className: "parameter-row" });
      const term = element("dt");
      term.append(
        element("code", { text: name, className: "parameter-name" }),
        element("span", { text: type, className: "parameter-type" }),
      );
      const detail = element("dd");
      const settings = element("div", { className: "parameter-settings" });
      const initialSetting = element("div", { className: "parameter-setting" });
      initialSetting.append(element("span", {
        text: initial === null ? "Required" : values.length ? "Default" : "Fixed",
        className: "parameter-setting-label",
      }));
      if (initial !== null) initialSetting.append(element("code", { text: initial }));
      settings.append(initialSetting);
      if (values.length) {
        const accepted = element("div", { className: "parameter-setting" });
        const valueList = element("ul", { className: "parameter-values" });
        valueList.setAttribute("role", "list");
        for (const value of values) {
          const option = element("li");
          option.append(element("code", { text: value }));
          valueList.append(option);
        }
        accepted.append(element("span", { text: "Accepted", className: "parameter-setting-label" }), valueList);
        settings.append(accepted);
      }
      detail.append(element("p", { text: description }), settings);
      item.append(term, detail);
      list.append(item);
    }
  }

  zoo.parameters = { parameterGroups, checkpointParameters, renderParameters };
})(window.ModelZoo);
