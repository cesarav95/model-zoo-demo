(function (zoo) {
  const { checkpoints, repositories, repositoryUrl } = zoo.models;
  const { catalogUrl } = zoo.links;
  const { byId, element, pageReady } = zoo.ui;

  const list = byId("repository-list");

  for (const [id, repository] of Object.entries(repositories)) {
    const models = checkpoints.filter((model) => model.version.repo_id === id);
    const areas = [...new Set(models.map((model) => model.area).filter(Boolean))].join(", ");
    const targets = [...new Set(models.map((model) => model.targetTask).filter(Boolean))].join(", ");
    const article = element("article", { className: "repository" });
    const links = element("div", { className: "repo-links" });
    const publisher = repository.publisher === "IEEEAccess" ? "IEEE Access" : repository.publisher;

    links.append(
      element("a", {
        text: `Browse ${models.length} checkpoints`,
        href: catalogUrl({ repository: id }),
        className: "button primary-button",
        iconName: "layer-group",
      }),
      element("a", {
        text: "Source code",
        href: repositoryUrl(repository),
        className: "button secondary-button",
        iconName: "code-branch",
      }),
    );
    if (repository.checkpoint_collection) {
      links.append(element("a", {
        text: "Zenodo",
        href: repository.checkpoint_collection,
        className: "button secondary-button",
        iconName: "database",
      }));
    }
    if (repository.benchmark_results) {
      links.append(element("a", {
        text: "Benchmark results",
        href: repository.benchmark_results,
        className: "button secondary-button",
        iconName: "book-open",
      }));
    }
    article.append(
      element("h2", { text: repository.title }),
      element("p", { text: repository.repository_main, className: "repo-slug" }),
    );
    const paper = repository.paper_title || repository.repository_description;
    if (paper) article.append(element("p", { text: paper, className: "repo-paper" }));
    const metadata = [areas, targets, publisher || repository.publication_type,
      repository.publication_year, repository.requirements?.join(", ")].filter(Boolean);
    if (metadata.length) article.append(element("p", { text: metadata.join(" · "), className: "repo-meta" }));
    article.append(links);
    list.append(article);
  }
  pageReady();
})(window.ModelZoo);
