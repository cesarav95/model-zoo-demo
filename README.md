# H.IAAC Model Zoo

A static catalog of research checkpoints. The first collection covers representation learning for human activity recognition. Load the published aliases using the [central Torch Hub registry](https://github.com/HubertPalo/test-hubconf2).

## Run locally

Open `index.html` directly for a file preview, or run this command from the project directory.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). If the server runs on a remote machine, run this command on your own computer and open the same URL there.

```sh
ssh -N -L 127.0.0.1:8000:127.0.0.1:8000 user@server
```

To host the demo, serve the HTML files and the `assets/`, `css/`, `data/`, and `js/` directories with a static server.

## Project layout

- `index.html` is the searchable catalog. `tasks.html` groups the published collections by target task, `repositories.html` lists the source repositories, and `usage.html` is the Torch Hub reference. `model.html` displays a checkpoint by its query-string alias.
- `js/header.js` renders the shared navigation and theme toggle into each page’s `data-site-header` element. It uses `assets/hiaac/logo.png` for the brand and browser tab icon.
- `css/site.css` adapts the H.IAAC visual identity for the catalog. `assets/hiaac/` contains the shared theme, logo, and fonts. Refresh that copy from `../track-it/shared/hiaac-theme/web/.` when the shared theme changes.
- `assets/icons.js` combines selected [Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/tree/7.3.1) SVG paths into a local sprite. The icons are by Fonticons, Inc. and are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [License notice](assets/fontawesome-LICENSE.txt)
- `data/catalog.js` contains the catalog snapshot and weight file URLs. `js/models.js` prepares metadata and applies filters, and `js/examples.js` generates usage examples.
- `js/catalog.js`, `js/model.js`, `js/tasks.js`, `js/repositories.js`, and `js/usage.js` handle the individual pages. `js/parameters.js` supplies the shared API reference, and `js/links.js` and `js/ui.js` share navigation and UI behaviors.

## Catalog sources

The [Torch Hub registry](../test-hubconf2/repositories.yaml) determines which aliases and versions appear. The [Benchmarking Encoders registry](../benchmarking-encoders-ssl-har/models.yaml) and [HAR Diffusion Representations registry](../HAR-Diffusion-Representations/benchmarks/scripts/config/models.yaml) provide the weight file locations. The catalog SHA-256 describes the model state. The diffusion registry MD5 describes the downloadable file.

Examples are based on [test.ipynb](../test-hubconf2/test.ipynb) and [test_diffusion_models.ipynb](../test-hubconf2/test_diffusion_models.ipynb). The catalog uses `HubertPalo/test-hubconf2` for all loading examples. The source repository entry points are retained as metadata.

The [SSL benchmark notebook](../benchmarking-encoders-ssl-har/ssl_har_model_zoo.ipynb) documents input preparation and feature extraction with DAGHAR windows. The benchmark [loader](../benchmarking-encoders-ssl-har/hubconf.py) defines loading options for its own entry points. The central aliases fix `role="pretrained"` and `head=False` in `repositories.yaml`.

## Add another research collection

Register the repository and its checkpoints in `repositories.yaml`, then regenerate the snapshot. Use `research_area` for the broad field and `target_task` for the downstream objective. Set these fields on the repository, model, or version. Use `target_task_code` for the short label on cards and `model_role` for the checkpoint's function. Set `checkpoint_type` to `pretrained` or `finetuned` when applicable.

Store `dataset` and `architecture` identifiers on the version, with optional `dataset_name` and `architecture_name` display names. Add `checkpoint_url` when the weights are available as a downloadable file. The catalog builds its filters from registered checkpoints. The examples on the home page illustrate possible target tasks.

New repositories get a generic loading example with their registered arguments. Add a repository-specific recipe when its input format or inference API is documented.

## Refresh the snapshot

To refresh the snapshot, run this command from `hiaac-model-hub/` in the research environment with PyYAML installed.

```sh
python3 - <<'PY'
import json
from pathlib import Path

import yaml


def read_yaml(path):
    return yaml.safe_load(Path(path).read_text(encoding="utf-8"))


catalog = read_yaml("../test-hubconf2/repositories.yaml")
encoders = read_yaml("../benchmarking-encoders-ssl-har/models.yaml")["models"]
families = read_yaml(
    "../HAR-Diffusion-Representations/benchmarks/scripts/config/models.yaml"
)["models"]
diffusion = {
    key: (architecture, checkpoint)
    for architecture, family in families.items()
    for key, checkpoint in family["checkpoints"].items()
}
dataset_names = {entry["dataset"].upper(): entry["dataset_name"] for entry in encoders.values()}
architecture_names = {
    "biodiffusion": "BioDiffusion",
    "cnnpff": "CNN-PFF",
    "diffusionts": "DiffusionTS",
    "diffwave": "DiffWave",
    "imutransformer": "IMU Transformer",
    "resnetse5": "ResNet-SE-5",
    "rnn": "RNN",
    "ts2vec": "TS2Vec",
    "ts_ldm": "TS-LDM",
    "tstcc": "TS-TCC",
}
method_names = {"diet": "DIET", "lfr": "LFR", "tfc": "TF-C"}
metadata = {
    "benchmarking-encoders-2026": ("Benchmarking Encoders", "19301058"),
    "har-diffusion-representations-2026": ("HAR Diffusion Representations", "23174382"),
}
for key, repo in catalog["repositories"].items():
    if key in metadata:
        title, record = metadata[key]
        repo.setdefault("title", title)
        repo.setdefault("checkpoint_collection", f"https://zenodo.org/records/{record}")
        repo.setdefault("research_area", "Representation Learning")
        repo.setdefault("target_task", "Human Activity Recognition")
        repo.setdefault("target_task_code", "HAR")
        repo.setdefault("target_task_aliases", ["HAR"])
        if key == "benchmarking-encoders-2026":
            repo.setdefault("example_recipe", "benchmark-ssl")
            repo.setdefault("benchmark_results", "https://h-iaac.github.io/benchmarking-encoders-ssl-har/")
        elif key == "har-diffusion-representations-2026":
            repo.setdefault("publication_type", "Preprint")
            repo.setdefault("example_recipe", "har-diffusion")

for model in catalog["models"]:
    for version in model["versions"]:
        args = version.get("kwargs", {})
        entrypoint = version["entrypoint"]
        if version["repo_id"] == "benchmarking-encoders-2026":
            record = encoders[entrypoint]
            architecture = record["encoder"]
            dataset = record["dataset"].upper()
            version["checkpoint_url"] = record["weights"][args["role"]]
            version.setdefault("model_role", "encoder")
            version.setdefault("checkpoint_type", "pretrained")
            version.setdefault("method", method_names[record["ssl"]])
        elif version["repo_id"] == "har-diffusion-representations-2026":
            architecture, checkpoint = diffusion[f"{entrypoint}-{args['stage']}"]
            dataset = checkpoint["dataset"].replace("-", "").upper()
            version["checkpoint_url"] = next(
                source["url"]
                for source in checkpoint["sources"]
                if source["provider"] == "zenodo" and source["url"]
            )
            if checkpoint.get("md5"):
                version["checkpoint_md5"] = checkpoint["md5"]
            version.setdefault("model_role", args["stage"])
            version.setdefault("checkpoint_type", "pretrained" if args["stage"] == "generator" else "finetuned")
            if args["stage"] == "generator":
                version.setdefault("description", "Pretrained diffusion model for generating synthetic inertial sensor time series.")
        else:
            continue

        version.setdefault("dataset", dataset)
        version.setdefault("dataset_name", dataset_names.get(dataset, dataset))
        version.setdefault("architecture", architecture)
        version.setdefault("architecture_name", architecture_names.get(architecture, architecture))

header = (
    "// Snapshot of the Torch Hub registry and its upstream checkpoint URLs.\n"
    "// See README.md for the sources and export command.\n"
)
Path("data/catalog.js").write_text(
    header + "window.ModelZoo.catalog = " + json.dumps(catalog, indent=2, ensure_ascii=False) + ";\n",
    encoding="utf-8",
)
PY
```
