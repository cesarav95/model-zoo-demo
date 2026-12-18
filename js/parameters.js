(function (zoo) {
  const { element } = zoo.ui;
  const common = zoo.catalog.common_parameters ?? {};

  function pythonLiteral(value) {
    if (value === null) return "None";
    if (typeof value === "boolean") return value ? "True" : "False";
    if (Array.isArray(value)) return `[${value.map(pythonLiteral).join(", ")}]`;
    if (typeof value === "object") return `{${Object.entries(value).map(([key, item]) => `${JSON.stringify(key)}: ${pythonLiteral(item)}`).join(", ")}}`;
    return typeof value === "string" ? JSON.stringify(value) : String(value);
  }

  function parameterRows(definitions, checkpoint, prefix = "") {
    return Object.entries(definitions).flatMap(([name, definition]) => {
      const fullName = prefix + name;
      const fixed = !prefix && checkpoint && Object.hasOwn(checkpoint.version.kwargs ?? {}, name);
      const accepted = definition.accepted ?? {};
      const values = [...(accepted.values ?? accepted.examples ?? [])].map(pythonLiteral);
      if (accepted.source === "registered_versions") {
        if (checkpoint) values.push(...Array.from({ length: checkpoint.versionCount }, (_, index) => String(index + 1)));
        else values.push("1, 2, …");
      }
      if (accepted.min !== undefined && accepted.max !== undefined) values.push(`${accepted.min}–${accepted.max}`);
      const row = {
        name: fullName,
        type: Array.isArray(definition.type) ? definition.type.join(" or ") : definition.type,
        description: definition.description,
        initial: fixed ? pythonLiteral(checkpoint.version.kwargs[name]) : definition.required ? "" : pythonLiteral(definition.default ?? null),
        label: fixed ? "Fixed" : definition.required ? "Required" : "Default",
        values: fixed ? [] : values,
        acceptedDescription: fixed ? "" : accepted.description,
      };
      return [row, ...parameterRows(definition.properties ?? {}, checkpoint, `${fullName}.`)];
    });
  }

  function checkpointParameters(checkpoint, example) {
    const call = example?.code.match(/torch\.hub\.load\([\s\S]*?\n\)/)?.[0] || example?.code || "";
    const specific = Object.fromEntries(Object.entries(checkpoint.repository.parameters ?? {}).filter(([name]) => {
      const pattern = new RegExp(`(?:^|[,\\n(])\\s*${name}\\s*=`);
      return Object.hasOwn(checkpoint.version.kwargs ?? {}, name) || pattern.test(call);
    }));
    return parameterRows({ ...common, ...specific }, checkpoint);
  }

  function renderParameters(list, parameters) {
    list.replaceChildren();
    for (const { name, type, initial, label, description, values, acceptedDescription } of parameters) {
      const item = element("div", { className: "parameter-row" });
      const term = element("dt");
      term.append(element("code", { text: name, className: "parameter-name" }), element("span", { text: type, className: "parameter-type" }));
      const detail = element("dd");
      const settings = element("div", { className: "parameter-settings" });
      const initialSetting = element("div", { className: "parameter-setting" });
      initialSetting.append(element("span", { text: label, className: "parameter-setting-label" }));
      if (initial) initialSetting.append(element("code", { text: initial }));
      settings.append(initialSetting);
      if (values.length || acceptedDescription) {
        const accepted = element("div", { className: "parameter-setting" });
        const content = element("div");
        if (values.length) {
          const valueList = element("ul", { className: "parameter-values" });
          valueList.setAttribute("role", "list");
          for (const value of values) {
            const option = element("li");
            option.append(element("code", { text: value }));
            valueList.append(option);
          }
          content.append(valueList);
        }
        if (acceptedDescription) content.append(element("p", { text: acceptedDescription, className: "parameter-accepted-note" }));
        accepted.append(element("span", { text: "Accepted", className: "parameter-setting-label" }), content);
        settings.append(accepted);
      }
      detail.append(element("p", { text: description }), settings);
      item.append(term, detail);
      list.append(item);
    }
  }

  const parameterGroups = [
    { id: "loader-parameters", title: "Torch Hub and registry", items: parameterRows(common) },
    ...Object.values(zoo.models.repositories).map((repository) => ({
      id: `parameters-${repository.id}`, title: repository.title, items: parameterRows(repository.parameters ?? {}),
    })),
  ];
  zoo.parameters = { checkpointParameters, renderParameters, parameterGroups, pythonLiteral };
})(window.ModelZoo);
