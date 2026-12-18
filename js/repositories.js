(function (zoo) {
  const { checkpoints, repositories, repositoryUrl, formatLabel } = zoo.models;
  const { catalogUrl } = zoo.links;
  const { byId, element, pageReady } = zoo.ui;
  const list = byId("repository-list");

  for (const [id, repository] of Object.entries(repositories)) {
    const registered = checkpoints.filter((checkpoint) => checkpoint.repository.id === id);
    const modelCount = new Set(registered.map((checkpoint) => checkpoint.familyId)).size;
    const article = element("article", { className: "repository" });
    const links = element("div", { className: "repo-links" });
    const publication = repository.publication ?? {};

    links.append(
      element("a", { text: `Browse ${modelCount} ${modelCount === 1 ? "model" : "models"}`, href: catalogUrl({ repository: id }), className: "button primary-button", iconName: "layer-group" }),
      element("a", { text: "Source code", href: repositoryUrl(repository), className: "button secondary-button", iconName: "code-branch" }),
    );
    if (repository.checkpoint_collection) links.append(element("a", { text: "Zenodo", href: repository.checkpoint_collection, className: "button secondary-button", iconName: "database" }));
    if (repository.benchmark_results) links.append(element("a", { text: "Benchmark results", href: repository.benchmark_results, className: "button secondary-button", iconName: "book-open" }));
    article.append(element("h2", { text: repository.title }), element("p", { text: repository.repository_main, className: "repo-slug" }));
    if (publication.title) {
      const paper = element("p", { className: "repo-paper" });
      const url = publication.url || (publication.doi ? `https://doi.org/${publication.doi}` : "");
      paper.append(url ? element("a", { text: publication.title, className: "text-link", href: url }) : publication.title);
      article.append(paper);
    } else if (repository.repository_description) article.append(element("p", { text: repository.repository_description, className: "repo-paper" }));
    if (publication.authors?.length) article.append(element("p", { text: publication.authors.join(", "), className: "repo-meta" }));
    const publicationMeta = [publication.venue || formatLabel(publication.type), publication.year, publication.volume && `Vol. ${publication.volume}`, publication.pages && `pp. ${publication.pages}`, publication.doi ? `DOI ${publication.doi}` : formatLabel(publication.status)].filter(Boolean);
    if (publicationMeta.length) article.append(element("p", { text: publicationMeta.join(" · "), className: "repo-meta" }));
    const metadata = [repository.research_area, `${registered.length} ${registered.length === 1 ? "checkpoint" : "checkpoints"}`, repository.requirements?.join(", ")].filter(Boolean);
    article.append(element("p", { text: metadata.join(" · "), className: "repo-meta" }), links);
    list.append(article);
  }
  pageReady();
})(window.ModelZoo);
