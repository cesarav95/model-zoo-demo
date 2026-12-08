(function (zoo) {
  const registry = "HubertPalo/test-hubconf2";
  const registryUrl = "https://github.com/" + registry;

  const deviceLine = 'device = "cuda" if torch.cuda.is_available() else "cpu"';

  function loadExample(model, {
    version = model.versionNumber,
    head = true,
    customEncoder = false,
    inference = [],
  } = {}) {
    const diffusion = model.repository.example_recipe === "har-diffusion";
    const benchmarkEncoder = model.repository.example_recipe === "benchmark-ssl";
    const classifier = diffusion && model.role === "classifier";
    let name = ["encoder", "generator", "classifier"].includes(model.role) ? model.role : "model";
    if (classifier && !head) name = "backbone";
    if (customEncoder) name = "encoder";

    const code = ["import torch", ""];
    if (diffusion) code.push(deviceLine, "");

    code.push(
      `${name} = torch.hub.load(`,
      `    "${registry}",`,
      `    "${model.alias}",`,
      "    trust_repo=True,",
      "    force_reload=True,",
      `    version=${JSON.stringify(version)},`,
    );
    if (classifier) code.push(`    head=${head ? "True" : "False"},`);
    if (customEncoder) {
      code.push(
        "    custom_encoder={",
        '        "diffusion_timestep": 0,',
        '        "encoder_depth": "50%",',
        '        "pass_strategy": "single",',
        "    },",
      );
    }
    if (diffusion) code.push("    device=device,");
    code.push(")", "");
    if (benchmarkEncoder) {
      code.push(
        "encoder.eval()",
        "# A batch of two DAGHAR windows: (batch, channels, samples)",
        "windows = torch.randn(2, 6, 60, dtype=torch.float32)",
        "with torch.inference_mode():",
        "    features = encoder(windows)",
        "print(features.shape)",
      );
    } else {
      code.push(...(inference.length ? inference : [`print(type(${name}).__name__)`]));
    }
    return code.join("\n");
  }

  const finetune = [
    "from pathlib import Path",
    "",
    "import lightning as L",
    "import torch",
    "from torchmetrics import Accuracy, F1Score",
    "",
    "from minerva.data.data_modules.har import MultiModalHARSeriesDataModule",
    "from minerva.pipelines.lightning_pipeline import SimpleLightningPipeline",
    "from minerva.transforms.transpose_transform import TransposeTransform",
    "",
    "# Set this to the directory containing the WISDM CSV splits.",
    'dataset_dir = Path("path/to/standardized_view/WISDM")',
    "data = MultiModalHARSeriesDataModule(",
    "    data_path=dataset_dir,",
    '    feature_prefixes=["accel-x", "accel-y", "accel-z", "gyro-x", "gyro-y", "gyro-z"],',
    '    label="standard activity code",',
    "    features_as_channels=True,",
    '    cast_to="float32",',
    "    transforms=[TransposeTransform(dim0=0, dim1=1)],",
    "    batch_size=64,",
    '    predict_split="test",',
    "    drop_last=False,",
    ")",
    "data.num_workers = 0",
    "",
    deviceLine,
    "model = torch.hub.load(",
    `    "${registry}",`,
    '    "DIFFUSIONTS_WISDM_CLASSIFIER",',
    "    head=True,",
    "    trust_repo=True,",
    "    force_reload=True,",
    '    version="latest",',
    "    device=device,",
    ")",
    "model.freeze_backbone = False",
    "model.learning_rate = 1e-4",
    "",
    "trainer = L.Trainer(",
    '    accelerator="gpu" if device == "cuda" else "cpu",',
    "    devices=1,",
    "    max_epochs=1,",
    "    logger=False,",
    "    enable_checkpointing=False,",
    ")",
    "pipeline = SimpleLightningPipeline(",
    "    model=model,",
    "    trainer=trainer,",
    "    classification_metrics={",
    '        "accuracy": Accuracy(task="multiclass", num_classes=6),',
    '        "f1_macro": F1Score(task="multiclass", num_classes=6, average="macro"),',
    "    },",
    "    seed=42,",
    "    save_run_status=False,",
    ")",
    'pipeline.run(data=data, task="fit")',
    'results = pipeline.run(data=data, task="evaluate")',
    'print(results["classification"])',
  ].join("\n");

  function makeGuide(modelsByAlias) {
    const guide = new Map();

    function add(key, alias, label, note, options = {}) {
      const model = modelsByAlias.get(alias);
      if (!model) return;
      guide.set(key, {
        label,
        alias,
        note,
        requirements: model.repository.requirements ?? [],
        code: loadExample(model, { version: "latest", ...options }),
      });
    }

    add("encoder", "LFR_TS2VEC_MS", "Extract features with an SSL encoder",
      "Load the LFR TS2Vec encoder trained on MotionSense and pass in two example DAGHAR windows. The output has shape (2, 60, 320), with 320 features per time step.");

    guide.set("list", {
      label: "List available aliases",
      note: "Query the central registry for published Torch Hub entry points.",
      requirements: [],
      code: [
        "import torch",
        "",
        `aliases = torch.hub.list("${registry}", trust_repo=True, force_reload=True)`,
        "print(aliases)",
      ].join("\n"),
    });

    add("generator", "DIFFWAVE_MS_GENERATOR", "Load a diffusion generator",
      "Load DiffWave pretrained on MotionSense and inspect the returned generator.");

    add("features", "BIODIFFUSION_MS_GENERATOR", "Extract diffusion features",
      "Configure a BioDiffusion encoder and check its output with input shaped (batch, channels, time).", {
        customEncoder: true,
        inference: [
          "x = torch.randn(2, 6, 60, device=device)",
          "with torch.inference_mode():",
          '    print("Encoder features:", encoder(x).shape)',
        ],
      });

    add("classifier", "DIFFUSIONTS_MS_CLASSIFIER", "Run a classifier",
      "Include the classification head to get logits. DiffusionTS expects input shaped (batch, time, channels).", {
        inference: [
          "x = torch.randn(2, 60, 6, device=device)",
          "with torch.inference_mode():",
          '    print("Classifier logits:", classifier(x).shape)',
        ],
      });

    add("backbone", "DIFFUSIONTS_KH_CLASSIFIER", "Load a classifier backbone",
      "Use the same DiffusionTS input layout to extract features with the registered, fine-tuned backbone.", {
        head: false,
        inference: [
          "x = torch.randn(2, 60, 6, device=device)",
          "with torch.inference_mode():",
          '    print("Backbone features:", backbone(x).shape)',
        ],
      });

    const wisdm = modelsByAlias.get("DIFFUSIONTS_WISDM_CLASSIFIER");
    if (wisdm) {
      guide.set("finetune", {
        label: "Fine-tune a WISDM classifier",
        alias: wisdm.alias,
        requirements: [...(wisdm.repository.requirements ?? []), "lightning", "torchmetrics"],
        code: finetune,
        note: "Continue training DiffusionTS for one epoch. Prepare train.csv, validation.csv, and test.csv, then point dataset_dir to their directory. The transform transposes windows to the DiffusionTS input layout.",
      });
    }

    return guide;
  }

  zoo.examples = {
    registry, registryUrl, loadExample, makeGuide,
  };
})(window.ModelZoo);
