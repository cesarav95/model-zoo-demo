const hubRepository = "HubertPalo/test-hubconf2";
const registryRef = "feat/model-registry";
const registryUrl = new URL(`https://raw.githubusercontent.com/${hubRepository}/refs/heads/${registryRef}/repositories.yaml`);

async function readYaml(url) {
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) throw new Error(`Could not read ${url.pathname} (HTTP ${response.status}).`);
  return window.jsyaml.load(await response.text(), { schema: window.jsyaml.JSON_SCHEMA });
}

export async function loadRegistry() {
  const registry = await readYaml(registryUrl);
  if (registry?.schema_version !== 1) throw new Error("Unsupported repository registry schema.");
  const files = Object.entries(registry.registry_files);
  const repositories = Object.entries(registry.repositories);
  const [entities, collections] = await Promise.all([
    Promise.all(files.map(async ([name, path]) => [name, await readYaml(new URL(path, registryUrl))])),
    Promise.all(repositories.map(async ([, repo]) => {
      const file = await readYaml(new URL(repo.checkpoint_registry, registryUrl));
      if (!Array.isArray(file?.checkpoints)) throw new Error(`Invalid checkpoint registry: ${repo.checkpoint_registry}.`);
      return file.checkpoints;
    })),
  ]);
  const catalog = { ...registry, ...Object.fromEntries(entities), checkpoints: collections.flat(), registryUrl, hubRepository };
  return catalog;
}
