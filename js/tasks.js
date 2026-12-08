(function (zoo) {
  const { checkpoints, exampleTargetTasks, targetTasks } = zoo.models;
  const { catalogUrl } = zoo.links;
  const { byId, element, replaceContents, pageReady } = zoo.ui;

  for (const target of targetTasks) {
    const models = checkpoints.filter((model) => model.targetTask === target);
    const areas = [...new Set(models.map((model) => model.area).filter(Boolean))];
    const datasets = new Set(models.map((model) => model.dataset).filter(Boolean));
    const repositories = new Set(models.map((model) => model.version.repo_id));
    const code = models.find((model) => model.targetCode)?.targetCode;
    const section = element("article", { className: "task-collection" });
    const heading = element("div", { className: "task-collection-heading" });
    heading.append(element("h2", { text: target }));
    if (code) heading.append(element("span", { text: code, className: "task-code" }));
    section.append(heading);
    if (areas.length) section.append(element("p", { text: areas.join(" · "), className: "task-areas" }));

    const stats = element("dl", { className: "task-stats" });
    for (const [label, count] of [
      ["Checkpoints", models.length], ["Datasets", datasets.size], ["Repositories", repositories.size],
    ]) {
      const item = element("div");
      item.append(element("dt", { text: label }), element("dd", { text: count }));
      stats.append(item);
    }
    section.append(stats, element("a", {
      text: "Browse checkpoints",
      href: catalogUrl({ target_task: target }),
      className: "button primary-button",
      iconName: "layer-group",
    }));
    byId("task-collections").append(section);
  }

  const ideas = byId("task-ideas");
  ideas.hidden = !exampleTargetTasks.length;
  replaceContents(byId("task-ideas-list"), ...exampleTargetTasks.map((name) => element("li", { text: name })));
  pageReady();
})(window.ModelZoo);
