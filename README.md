# H.IAAC Model Zoo

A static browser catalog that reads the H.IAAC model registry directly from `HubertPalo/test-hubconf2` on GitHub. Browse model families or individual checkpoints, filter by role and dataset, choose a load mode, and copy a Python example from the registry. The checkpoint view displays MACs and parameter counts when available and can sort by either metric.

## Run locally

From the `model-zoo-demo/` directory, start a static server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000/](http://localhost:8000/). The registry is loaded from the `feat/model-registry` branch on GitHub once that branch is published. Set `registryRef` in `js/registry.js` to change the source branch.

For testing a new registry branch in Torch Hub, use `HubertPalo/test-hubconf2:feat/model-registry` in the Python example after publishing that branch. The examples themselves are taken from the registry.

## Registry and frontend

The browser follows the file references in `repositories.yaml` from the configured GitHub branch, loading the model, dataset, SSL method, task and per-repository checkpoint definitions in parallel. There is no catalog snapshot to regenerate. Reload the page to see changes in the YAML files.

- `js/registry.js` loads and parses the registry with the local js-yaml library.
- `js/models.js` connects entities and groups checkpoints by model ID. The catalog builds its filters, model counts and dataset counts from these records.
- `js/examples.js` selects examples by repository, checkpoint role, load mode, model and dataset. It replaces the alias and version placeholders from the selected checkpoint.
- `js/parameters.js` combines the shared and repository parameter definitions with the registered arguments of the selected checkpoint.
- `js/catalog.js`, `js/model.js`, `js/repositories.js` and `js/usage.js` render the pages.
- `css/site.css` and `assets/hiaac/` contain the existing H.IAAC visual identity and theme. `assets/vendor/` contains js-yaml 4.1.1 and its license.

Zenodo checkpoint collections are linked from the Repositories page. The model detail displays an individual download link when a direct checkpoint URL is available in the registry.

The static site can also be published on GitHub Pages using the same registry URL. The repository remains the source of truth.
