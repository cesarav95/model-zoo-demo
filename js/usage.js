(function (zoo) {
  const { byId, element, setCode, pageReady } = zoo.ui;
  const { parameterGroups, renderParameters } = zoo.parameters;
  const { makeGuide, registry, registryUrl } = zoo.examples;
  const { familyUrl } = zoo.links;
  const { formatLabel } = zoo.models;

  if (matchMedia("(max-width: 49rem)").matches) {
    document.querySelectorAll(".guide-nav details").forEach((group) => { group.open = false; });
  }

  for (const { id, title, items } of parameterGroups) {
    const section = element("section", { className: "parameter-group" });
    section.id = id;
    const heading = element("header", { className: "parameter-heading" });
    heading.append(element("h3", { text: title }));
    const list = element("dl", { className: "parameter-list" });
    renderParameters(list, items);
    section.append(heading, list);
    byId("parameter-groups").append(section);
    const item = element("li");
    item.append(element("a", { text: title, href: `#${id}` }));
    byId("guide-parameters").append(item);
  }
  const registryLink = byId("reference-registry");
  registryLink.textContent = registry;
  registryLink.href = registryUrl;
  const examples = makeGuide();
  const requested = new URLSearchParams(location.search).get("example");
  const activeExample = examples.has(requested) ? requested : examples.keys().next().value;
  const nameCounts = new Map();
  for (const { example } of examples.values()) nameCounts.set(example.name, (nameCounts.get(example.name) || 0) + 1);
  for (const [key, { example }] of examples) {
    const item = element("li");
    const link = element("a", { text: example.name, href: `usage.html?example=${encodeURIComponent(key)}` });
    if (nameCounts.get(example.name) > 1 && example.model_ids?.length) {
      const names = example.model_ids.map((id) => zoo.catalog.models.models[id]?.name || formatLabel(id));
      link.append(element("span", { text: names.join(", "), className: "guide-example-scope" }));
    }
    if (key === activeExample) link.setAttribute("aria-current", "page");
    item.append(link);
    byId("guide-examples").append(item);
  }
  if (activeExample) {
    const { example, checkpoint, mode, code } = examples.get(activeExample);
    byId("guide-title").textContent = example.name;
    byId("guide-description").textContent = example.description;
    byId("guide-language").textContent = formatLabel(example.language);
    const requirements = new Set(["torch", "PyYAML", "packaging", ...(checkpoint?.repository.requirements ?? []), ...(example.requirements ?? [])]);
    byId("guide-requirements").textContent = [...requirements].join(", ");
    if (checkpoint) {
      const link = byId("guide-model");
      link.textContent = checkpoint.alias;
      link.href = familyUrl(checkpoint.familyId, checkpoint, {}, { mode, example: example.id });
      byId("guide-model-fact").hidden = false;
    }
    setCode(byId("guide-code"), code);
    byId("guide-content").hidden = false;
  }
  pageReady();
})(window.ModelZoo);
