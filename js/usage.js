(function (zoo) {
  const { byId, element, setCode, pageReady } = zoo.ui;
  const { parameterGroups, renderParameters } = zoo.parameters;

  if (matchMedia("(max-width: 49rem)").matches) {
    document.querySelectorAll(".guide-nav details").forEach((group) => { group.open = false; });
  }

  for (const { id, title, scope, items } of parameterGroups) {
    const section = element("section", { className: "parameter-group" });
    section.id = id;
    const heading = element("header", { className: "parameter-heading" });
    heading.append(element("h3", { text: title }), element("span", { text: scope, className: "parameter-scope" }));
    const list = element("dl", { className: "parameter-list" });
    renderParameters(list, items);
    section.append(heading, list);
    if (id === "benchmark-parameters") section.append(byId("benchmark-input").content.cloneNode(true));
    if (id === "encoder-parameters") section.append(byId("encoder-block-mapping").content.cloneNode(true));
    byId("parameter-groups").append(section);
  }

  const { checkpoints } = zoo.models;
  const { makeGuide, registry, registryUrl } = zoo.examples;
  const { modelUrl } = zoo.links;
  const registryLink = byId("reference-registry");
  registryLink.textContent = registry;
  registryLink.href = registryUrl;

  const modelsByAlias = new Map(checkpoints.map((model) => [model.alias, model]));
  const examples = makeGuide(modelsByAlias);
  const requested = new URLSearchParams(location.search).get("example");
  const activeExample = examples.has(requested) ? requested : examples.keys().next().value;

  for (const [key, example] of examples) {
    const item = element("li");
    const link = element("a", { text: example.label, href: `usage.html?example=${key}` });
    if (key === activeExample) link.setAttribute("aria-current", "page");
    item.append(link);
    byId("guide-examples").append(item);
  }

  const example = examples.get(activeExample);
  byId("guide-title").textContent = example.label;
  byId("guide-description").textContent = example.note;
  byId("guide-requirements").textContent = ["torch", "PyYAML", "packaging", ...example.requirements].join(", ");
  if (example.alias) {
    const model = modelsByAlias.get(example.alias);
    const version = model.versionCount > 1 ? model.versionNumber : undefined;
    const link = byId("guide-model");
    link.textContent = model.alias;
    link.href = modelUrl(model.alias, version);
    byId("guide-model-fact").hidden = false;
  }
  setCode(byId("guide-code"), example.code);
  byId("guide-content").hidden = false;
  pageReady();
})(window.ModelZoo);
