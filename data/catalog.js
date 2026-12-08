// Snapshot of the Torch Hub registry and its upstream checkpoint URLs.
// See README.md for the sources and export command.
window.ModelZoo.catalog = {
  "repositories": {
    "benchmarking-encoders-2026": {
      "repository_main": "H-IAAC/benchmarking-encoders-ssl-har",
      "repository_description": "Encoders for the paper \"Benchmarking Encoders and Self-Supervised Learning for Smartphone-Based Human Activity Recognition\"",
      "publisher": "IEEEAccess",
      "publication_year": 2026,
      "author_in_charge": "Gustavo P. C. P. da Luz (GL)",
      "tag": "benchmarking-encoders",
      "paper_title": "Benchmarking Encoders and Self-Supervised Learning for Smartphone-Based Human Activity Recognition",
      "extra_parameters": [
        {
          "parameter_name": "role"
        },
        {
          "parameter_name": "head"
        }
      ],
      "requirements": [
        "minerva==0.3.10b0"
      ],
      "title": "Benchmarking Encoders",
      "checkpoint_collection": "https://zenodo.org/records/19301058",
      "research_area": "Representation Learning",
      "target_task": "Human Activity Recognition",
      "target_task_code": "HAR",
      "target_task_aliases": [
        "HAR"
      ],
      "example_recipe": "benchmark-ssl",
      "benchmark_results": "https://h-iaac.github.io/benchmarking-encoders-ssl-har/"
    },
    "har-diffusion-representations-2026": {
      "repository_main": "H-IAAC/HAR-Diffusion-Representations:main",
      "repository_description": "Diffusion models for the preprint \"Self-Supervised Diffusion Model Representations for Smartphone Human Activity Recognition\"",
      "publisher": null,
      "publication_year": 2026,
      "author_in_charge": "César Ernesto Achahui Vilca (CV)",
      "tag": "har-diffusion-representations",
      "paper_title": "Self-Supervised Diffusion Model Representations for Smartphone Human Activity Recognition",
      "extra_parameters": [
        {
          "parameter_name": "stage"
        },
        {
          "parameter_name": "head"
        },
        {
          "parameter_name": "custom_encoder"
        }
      ],
      "requirements": [
        "minerva==0.3.11b0"
      ],
      "title": "HAR Diffusion Representations",
      "checkpoint_collection": "https://zenodo.org/records/23174382",
      "research_area": "Representation Learning",
      "target_task": "Human Activity Recognition",
      "target_task_code": "HAR",
      "target_task_aliases": [
        "HAR"
      ],
      "publication_type": "Preprint",
      "example_recipe": "har-diffusion"
    }
  },
  "models": [
    {
      "alias": "DIET_RESNETSE5_KH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "diet_resnetse5_kh",
          "checksum": "8bf7ade99200a62d97e3521b12cc9ca437fb38e2a3d9577bc800069ff55c3a84",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/diet_resnetse5_kh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "DIET",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "resnetse5",
          "architecture_name": "ResNet-SE-5"
        }
      ]
    },
    {
      "alias": "DIET_RESNETSE5_UCI",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "diet_resnetse5_uci",
          "checksum": "939657016672808e83640daa21b65babeb8cb869943032b3f139462161b2c8a3",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/diet_resnetse5_uci_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "DIET",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "resnetse5",
          "architecture_name": "ResNet-SE-5"
        }
      ]
    },
    {
      "alias": "LFR_IMUTRANSFORMER_KH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_imutransformer_kh",
          "checksum": "d619099889084813a3f6651aaa7fe7a94c6fcbfdfcd1827a13ef35438a85cfd8",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_imutransformer_kh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "imutransformer",
          "architecture_name": "IMU Transformer"
        }
      ]
    },
    {
      "alias": "LFR_IMUTRANSFORMER_RWTHIGH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_imutransformer_rwthigh",
          "checksum": "4dcb11abf0823575bc3b512766fc2598c65d95364297f35e32db1e868a4dda68",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_imutransformer_rwthigh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "imutransformer",
          "architecture_name": "IMU Transformer"
        }
      ]
    },
    {
      "alias": "LFR_IMUTRANSFORMER_RWWAIST",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_imutransformer_rwwaist",
          "checksum": "f118aeb182a49b0ee6241182e7e5e8e40de2345382e5e48ae7ba3c5088fa558f",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_imutransformer_rwwaist_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "imutransformer",
          "architecture_name": "IMU Transformer"
        }
      ]
    },
    {
      "alias": "LFR_RESNETSE5_MS",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_resnetse5_ms",
          "checksum": "3618083d179f5c108e8895cc57415bf1afdc8ad3c58eb5291b581df6371c89e3",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_resnetse5_ms_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "resnetse5",
          "architecture_name": "ResNet-SE-5"
        }
      ]
    },
    {
      "alias": "LFR_TS2VEC_MS",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_ts2vec_ms",
          "checksum": "9e397bfc320a227f5ade9232d2288f1a7e5c21cdd71ae2da77aefb57eaae3b2c",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_ts2vec_ms_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "ts2vec",
          "architecture_name": "TS2Vec"
        }
      ]
    },
    {
      "alias": "LFR_TSTCC_MS",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_tstcc_ms",
          "checksum": "959861347c9642f1d2d45e385c88cb9409674e78d6ba44315f3c177c5a8850fa",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_tstcc_ms_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "tstcc",
          "architecture_name": "TS-TCC"
        }
      ]
    },
    {
      "alias": "LFR_TSTCC_RWTHIGH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "lfr_tstcc_rwthigh",
          "checksum": "ddb5b14dd79575bd9a69448b1a5d5f91452adc4d2b47da095fc28daafc7087ed",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/lfr_tstcc_rwthigh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "LFR",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "tstcc",
          "architecture_name": "TS-TCC"
        }
      ]
    },
    {
      "alias": "TFC_CNNPFF_KH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_cnnpff_kh",
          "checksum": "274aa5c633c05e78975a349914c8e47fa2bf3d51bd3f5f94dda5ea3f194a3317",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_cnnpff_kh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "cnnpff",
          "architecture_name": "CNN-PFF"
        }
      ]
    },
    {
      "alias": "TFC_CNNPFF_MS",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_cnnpff_ms",
          "checksum": "8de42b18002b93242ac97a4ed24b04b7a13d89809ced734afaf039a9ba26a932",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_cnnpff_ms_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "cnnpff",
          "architecture_name": "CNN-PFF"
        }
      ]
    },
    {
      "alias": "TFC_CNNPFF_RWTHIGH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_cnnpff_rwthigh",
          "checksum": "6ec5d15e988b41310f2362e43d9eff59f7deee304bf0ea4d84a98c36c42476ac",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_cnnpff_rwthigh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "cnnpff",
          "architecture_name": "CNN-PFF"
        }
      ]
    },
    {
      "alias": "TFC_CNNPFF_RWWAIST",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_cnnpff_rwwaist",
          "checksum": "d6897f905dd9232a33487a6a37fb255c85674aa97d43615822eb3bc7ab04a31f",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_cnnpff_rwwaist_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "cnnpff",
          "architecture_name": "CNN-PFF"
        }
      ]
    },
    {
      "alias": "TFC_CNNPFF_UCI",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_cnnpff_uci",
          "checksum": "08cd7a82c1aa0771e2bf3cc47d4ddc1e3982bb5320e743dc0949fd8e488b333f",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_cnnpff_uci_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "cnnpff",
          "architecture_name": "CNN-PFF"
        }
      ]
    },
    {
      "alias": "TFC_CNNPFF_WISDM",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_cnnpff_wisdm",
          "checksum": "db662fc4ffd5dd81c526ae95c9128a6821073d1bbd9d43743ea81f488ab09167",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_cnnpff_wisdm_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "cnnpff",
          "architecture_name": "CNN-PFF"
        }
      ]
    },
    {
      "alias": "TFC_IMUTRANSFORMER_MS",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_imutransformer_ms",
          "checksum": "7f81fb7042124c4624cd97bc52b22e810ab887e4293923ca7bad09311c41bcdd",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_imutransformer_ms_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "imutransformer",
          "architecture_name": "IMU Transformer"
        }
      ]
    },
    {
      "alias": "TFC_IMUTRANSFORMER_UCI",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_imutransformer_uci",
          "checksum": "5cce7ac2a611cfb5737967af2f486527d1ce052c0eb3d55173330fb896be5524",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_imutransformer_uci_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "imutransformer",
          "architecture_name": "IMU Transformer"
        }
      ]
    },
    {
      "alias": "TFC_IMUTRANSFORMER_WISDM",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_imutransformer_wisdm",
          "checksum": "bf9dabb30a091fa142cd9ffaeb0a51c0fff2c14aa19a9466aceb3496b3174ddd",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_imutransformer_wisdm_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "imutransformer",
          "architecture_name": "IMU Transformer"
        }
      ]
    },
    {
      "alias": "TFC_RESNETSE5_RWTHIGH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_resnetse5_rwthigh",
          "checksum": "adeaf32f984bdb95d0f4e46a5c0e1ac6cedf891c9b7dc7a938ddfb1a3ca501b9",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_resnetse5_rwthigh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "resnetse5",
          "architecture_name": "ResNet-SE-5"
        }
      ]
    },
    {
      "alias": "TFC_RESNETSE5_RWWAIST",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_resnetse5_rwwaist",
          "checksum": "6f0a854b77437cc1eddc1fdfc8e5c56d4844c21a08d38207c04ae433881d8021",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_resnetse5_rwwaist_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "resnetse5",
          "architecture_name": "ResNet-SE-5"
        }
      ]
    },
    {
      "alias": "TFC_RESNETSE5_WISDM",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_resnetse5_wisdm",
          "checksum": "0c95c3b5cc01a954fd06923f2693b12b60577a2896dc58540a5a4c46566b8f36",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_resnetse5_wisdm_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "resnetse5",
          "architecture_name": "ResNet-SE-5"
        }
      ]
    },
    {
      "alias": "TFC_RNN_KH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_rnn_kh",
          "checksum": "628ba25f3508d4f4a573beb4c1b576365d8343abfeaeb7affabe8b43d1b18357",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_rnn_kh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "rnn",
          "architecture_name": "RNN"
        }
      ]
    },
    {
      "alias": "TFC_RNN_MS",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_rnn_ms",
          "checksum": "7732150cd30a65f6e1f84700ef9331000dad4f24548774d6da1b8ed331f48564",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_rnn_ms_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "rnn",
          "architecture_name": "RNN"
        }
      ]
    },
    {
      "alias": "TFC_RNN_RWTHIGH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_rnn_rwthigh",
          "checksum": "6dee4362c32abcdf4c083fd2f166f89255fc3b994db44676ee241b1f4b5144f1",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_rnn_rwthigh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "rnn",
          "architecture_name": "RNN"
        }
      ]
    },
    {
      "alias": "TFC_RNN_RWWAIST",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_rnn_rwwaist",
          "checksum": "17d46f6d25fc5a464719bfe51d678f18b2b0fb7482541944c1edf6881ad467a6",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_rnn_rwwaist_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "rnn",
          "architecture_name": "RNN"
        }
      ]
    },
    {
      "alias": "TFC_RNN_UCI",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_rnn_uci",
          "checksum": "e9b341ad8d4eebf52cb3ea9a6e9df3bd5cabd28e3240931203ded0d77acc9c2a",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_rnn_uci_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "rnn",
          "architecture_name": "RNN"
        }
      ]
    },
    {
      "alias": "TFC_RNN_WISDM",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_rnn_wisdm",
          "checksum": "0844aee00eefffb79f75fb755433beb07536799bbefdf605a3b727676ff57e45",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_rnn_wisdm_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "rnn",
          "architecture_name": "RNN"
        }
      ]
    },
    {
      "alias": "TFC_TS2VEC_KH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_ts2vec_kh",
          "checksum": "3c38e50d0c486dfccc495f27762c4d4c5ab0ee6a148cc5683960a26d3f2e4b92",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_ts2vec_kh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "ts2vec",
          "architecture_name": "TS2Vec"
        }
      ]
    },
    {
      "alias": "TFC_TS2VEC_RWTHIGH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_ts2vec_rwthigh",
          "checksum": "8b2b9cbeba5458ff682f48e44536596f0f4eb605f49d073671332dc644f9589a",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_ts2vec_rwthigh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "ts2vec",
          "architecture_name": "TS2Vec"
        }
      ]
    },
    {
      "alias": "TFC_TS2VEC_RWWAIST",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_ts2vec_rwwaist",
          "checksum": "31f65b124bb0e4689f7ee631d2d498044a837c132845cb06f6b0cee74652d431",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_ts2vec_rwwaist_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "ts2vec",
          "architecture_name": "TS2Vec"
        }
      ]
    },
    {
      "alias": "TFC_TS2VEC_UCI",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_ts2vec_uci",
          "checksum": "afa074d2faa69d4072503a67fe1d2fd1fc9d5795a113c8c9ce98fe3e4140392d",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_ts2vec_uci_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "ts2vec",
          "architecture_name": "TS2Vec"
        }
      ]
    },
    {
      "alias": "TFC_TS2VEC_WISDM",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_ts2vec_wisdm",
          "checksum": "22df8f2e93a5550bc3baaf6281ba350626c3e5c38c48391c5b12af59f66ab3f9",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_ts2vec_wisdm_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "ts2vec",
          "architecture_name": "TS2Vec"
        }
      ]
    },
    {
      "alias": "TFC_TSTCC_KH",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_tstcc_kh",
          "checksum": "e49ac4c7325cd875356b392de491adb03d499037b62efb257acf7f5c6445ac47",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_tstcc_kh_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "tstcc",
          "architecture_name": "TS-TCC"
        }
      ]
    },
    {
      "alias": "TFC_TSTCC_RWWAIST",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_tstcc_rwwaist",
          "checksum": "ea038e5b64a05511ce6e36546a60d96dd47fa6578cd02097f8b31b452f3dd0a4",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_tstcc_rwwaist_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "tstcc",
          "architecture_name": "TS-TCC"
        }
      ]
    },
    {
      "alias": "TFC_TSTCC_UCI",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_tstcc_uci",
          "checksum": "fe74d1eeebdb8caf306c2d212ce0caaf9f61f0fd378c29a2426f9bac58180e62",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_tstcc_uci_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "tstcc",
          "architecture_name": "TS-TCC"
        }
      ]
    },
    {
      "alias": "TFC_TSTCC_WISDM",
      "versions": [
        {
          "repo_id": "benchmarking-encoders-2026",
          "entrypoint": "tfc_tstcc_wisdm",
          "checksum": "897758f8d6618de6126915795ec555bc79c3e1b40cfafc70364e72e2ad99f7fb",
          "kwargs": {
            "role": "pretrained",
            "head": false
          },
          "checkpoint_url": "https://zenodo.org/records/19301058/files/tfc_tstcc_wisdm_pretrained.ckpt",
          "model_role": "encoder",
          "checkpoint_type": "pretrained",
          "method": "TF-C",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "tstcc",
          "architecture_name": "TS-TCC"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_KH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-kh",
          "checksum": "3846bb734741ac38b7aa2afbfd53c490961b85cb07a45d180102b9dca2f6e364",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-kh-pretrained.ckpt",
          "checkpoint_md5": "0113fc7c4afb3a2b31a9bfc1db383963",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_MS_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-ms",
          "checksum": "0397ae4ca711f861639c61e9e55e9a2c9fbccc30cc4b9a18d9bb52dcfd9bb0d3",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-ms-pretrained.ckpt",
          "checkpoint_md5": "f700397ecfb3cec7e17b72367b266c93",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_RWTHIGH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-rw-thigh",
          "checksum": "70a46287f80b640793315363373e1ad2ca9d68a966f612609fe8b8f59d88c52d",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-rw-thigh-pretrained.ckpt",
          "checkpoint_md5": "cb511cda61f3b3dc9b9841e49d283c80",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_RWWAIST_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-rw-waist",
          "checksum": "edf7c5c9209521ef38b9993c625edb8811f8375be5241684f2a42a95bd35b49b",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-rw-waist-pretrained.ckpt",
          "checkpoint_md5": "7ee149b36430b4846cfea91a039c2517",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_UCI_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-uci",
          "checksum": "30ceb840e0e399f42e3bc06ae1c163421fb96a49616128d2a8307563fcc83c78",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-uci-pretrained.ckpt",
          "checkpoint_md5": "4fd62bf6f33636a01a5cfa4c1d8868f1",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_WISDM_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-wisdm",
          "checksum": "36e941094eccd3b00bb4911f3cac78d1052355ef2e9958a6dd9889593a309563",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-wisdm-pretrained.ckpt",
          "checkpoint_md5": "cd819e0ea66e3cf1e92a5a313a4b2278",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_KH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-kh",
          "checksum": "a06ea0730b60e0c8a20b25467e86c795da2d143740b63438171f7f014a2a2cb7",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-kh-t299-enc75-double-freeze-finetuned.ckpt",
          "checkpoint_md5": "15694be46176d5aaf48914176cf3b0b1",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_MS_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-ms",
          "checksum": "5c6aa23df207a61423086f9b236b104fb455f7ab3f9af0ca9d7947fe32ede664",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-ms-t0-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "c4001d3fea89eb16865e794e0339a798",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_RWTHIGH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-rw-thigh",
          "checksum": "87f74be9c9e3d2ad9dca67d6dd39b32c0ea06233b70d0bf1b05d8c512f7228c6",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-rw-thigh-t0-enc50-single-freeze-finetuned.ckpt",
          "checkpoint_md5": "8b98a86d6c0ce34428c07c2be4f06f54",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_RWWAIST_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-rw-waist",
          "checksum": "4eb8a2eeb2f2a380358bada2adb4c5019e4fd7d87ed5e00f45402abf4866dcce",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-rw-waist-t99-enc50-single-full-finetuned.ckpt",
          "checkpoint_md5": "8d30f8c0095b65153b375ee7a9e9d96a",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_UCI_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-uci",
          "checksum": "926efccb9d3509ca8324e652872ad68588dedc597442c5bbce5ba87ca3d899af",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-uci-t299-enc75-single-full-finetuned.ckpt",
          "checkpoint_md5": "d8ccd65bbec3a33a25eaca0fd5d945c4",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "DIFFWAVE_WISDM_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffwave-wisdm",
          "checksum": "548a56b197fa0a1c726643ee2ae61fcd99849c8694065957bd38e5ba6b0b2ae6",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffwave-wisdm-t0-enc100-single-full-finetuned.ckpt",
          "checkpoint_md5": "f00720897620b53134bbb0b3e42b3113",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "diffwave",
          "architecture_name": "DiffWave"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_KH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-kh",
          "checksum": "62c200164b3527412c239e52d38ea1d412ddfc7296cf5aff248d692964d0d482",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-kh-pretrained.ckpt",
          "checkpoint_md5": "46f117fd19b821db8f51ff29ee6376c8",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_MS_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-ms",
          "checksum": "06c7a077bdda45ce0637ecf0f7a2594240ebad0f03b9424b1edb31a5bc0f8a3f",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-ms-pretrained.ckpt",
          "checkpoint_md5": "9cd4f0e6e459404fa8606cc786491664",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_RWTHIGH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-rw-thigh",
          "checksum": "e8bba3eaba08efe2da46be9a3420590d7488acaf9256c43ec0ac738cd2a134e9",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-rw-thigh-pretrained.ckpt",
          "checkpoint_md5": "de7cf333e5166cb6552b2ff37750066e",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_RWWAIST_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-rw-waist",
          "checksum": "9b36a820146cec1235a5f302e7a18cb278a7717af1855c03f4d4f388c66441be",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-rw-waist-pretrained.ckpt",
          "checkpoint_md5": "a87d1f0d8d4fc693ae7618483ac4c330",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_UCI_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-uci",
          "checksum": "0749257e9eac7a663b329d1e75580ace8b9b5c8e4177ababe5ef968145ed6a25",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-uci-pretrained.ckpt",
          "checkpoint_md5": "750395ebfa7d14d3084a7ad4caf7e112",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_WISDM_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-wisdm",
          "checksum": "18c36480fdbccf2a11b987d227ed9f6840f4730e456b8d85b405dcf8f57741ba",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-wisdm-pretrained.ckpt",
          "checkpoint_md5": "203ee7d58b6b9b403d481fd7d871bae8",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_KH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-kh",
          "checksum": "0f01823319a3cb58179dc6ff767b644ec7a4ceb24bddefde0936ddeb3a133027",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-kh-t0-enc75-single-freeze-finetuned.ckpt",
          "checkpoint_md5": "23d10ff07da331d7f4861d7cc1654813",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_MS_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-ms",
          "checksum": "1cd193054b0327a8e86acfb569f941fe269e4c5d5f340a6b7f16c82f9b58c518",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-ms-t599-enc100-single-full-finetuned.ckpt",
          "checkpoint_md5": "0949d63acfed873cdcb5663c178e02b6",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_RWTHIGH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-rw-thigh",
          "checksum": "37a248f7d1752d22d8268caab485cd4b60efebf637cdfe2b0f0bb688040bc568",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-rw-thigh-t0-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "75f882f27466bf3701e4f9e4ed0e2a52",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_RWWAIST_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-rw-waist",
          "checksum": "6f999547610d86411d2e1ef35fdb2306128fd1d86e87314cbc8744fadd0099c0",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-rw-waist-t99-enc75-single-full-finetuned.ckpt",
          "checkpoint_md5": "21696f051e68d5dc020c9ec5c820cf2d",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_UCI_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-uci",
          "checksum": "43b700cab42d8988b3746d730c0a7f7b00c2cf0d020ce35c917a81df163b9551",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-uci-t899-enc50-single-full-finetuned.ckpt",
          "checkpoint_md5": "f1d4edf145d88e0b32bfb8d17167bb0a",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "BIODIFFUSION_WISDM_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "biodiffusion-wisdm",
          "checksum": "a654f69efd7344801a6ea4ad84c78b7f9f56f4e9a7f4cf9288347ed24792c460",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/biodiffusion-wisdm-t399-enc100-single-full-finetuned.ckpt",
          "checkpoint_md5": "d851e62f5691b320a5d6f6314dcf5568",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "biodiffusion",
          "architecture_name": "BioDiffusion"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_KH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-kh",
          "checksum": "c9b9bf94325a9852dc0e30a89337d513bbcb45f25563aaded0f7d8e61b88731e",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-kh-pretrained.ckpt",
          "checkpoint_md5": "bea79dae445d108a921074c73579a202",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_MS_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-ms",
          "checksum": "8a996a1c0956d215bc682ca4c0d82a3ee97e176ec5fcc5157235d6a5267a8a7c",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-ms-pretrained.ckpt",
          "checkpoint_md5": "6433f873c31ec64af5423cedd9b5516a",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_RWTHIGH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-rw-thigh",
          "checksum": "9dadd301fd853bd54df994d00846be031ef301b03dd3caaeb8e6205465b6b93e",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-rw-thigh-pretrained.ckpt",
          "checkpoint_md5": "6b42ea2e1ac86e97f195b03943cb31c1",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_RWWAIST_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-rw-waist",
          "checksum": "9edbeb5bdb304557d0775bfa2782819f4106eec88925ed86e992b4706a2b6f85",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-rw-waist-pretrained.ckpt",
          "checkpoint_md5": "a7c8bd4ca390af88a24907002caa10e5",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_UCI_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-uci",
          "checksum": "681865458ed5660b56495e93f405363e9dc04c72878ea6f0c1ae3514683175c0",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-uci-pretrained.ckpt",
          "checkpoint_md5": "90290f8cee2fb63d96ac3ca8a1ffcba5",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_WISDM_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-wisdm",
          "checksum": "fed6849c7fb2f10c9a8b18a04e4a3f558dba46a72142453685c19c90966bd0ab",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-wisdm-pretrained.ckpt",
          "checkpoint_md5": "e713b30fea93c238e70285f4c85d515b",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_KH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-kh",
          "checksum": "65cfecf56361072106a45b8ab826f0c88d9782225c5cf312873c69853d29c5ea",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-kh-t99-enc100-single-freeze-finetuned.ckpt",
          "checkpoint_md5": "36c968787f5b1219b84f30261cb45269",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_MS_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-ms",
          "checksum": "4baee662490c7efc3b10c89e65e5f208ceaf3437ab4457aa38075505756d5ab4",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-ms-t299-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "8be9ead87ba35beb198ac9c638d577e4",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_RWTHIGH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-rw-thigh",
          "checksum": "57443ff1dda4a71e177f3b92981a37c8258b74316eb63c2af7a598b77280a321",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-rw-thigh-t899-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "03004f1712c7d3f4a09ac00281c16d0f",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_RWWAIST_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-rw-waist",
          "checksum": "3db3370402441be71789d530b0fc33d45439749abcd3b53387951e83adc12062",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-rw-waist-t0-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "97d7150dd70f04f7e037e4dc28457a32",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_UCI_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-uci",
          "checksum": "ae42091c913f73a300bad18833b39e89e748b13735d99bcb8fe6862c179f1b71",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-uci-t0-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "1d180696205ac20fb7efd406a9e4ced1",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "DIFFUSIONTS_WISDM_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "diffusionts-wisdm",
          "checksum": "f2f4fd3edccea27f18537daf4c92befb8564dd1d4ec808c1a289bc581f43cf36",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/diffusionts-wisdm-t0-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "9996b83d5a57a09faedcc1e2ef9b5479",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "diffusionts",
          "architecture_name": "DiffusionTS"
        }
      ]
    },
    {
      "alias": "TS_LDM_KH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-kh",
          "checksum": "d8f9783c1d4469269382141a09c8059eafc533c1212ce76389e105b92a6b8625",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-kh-pretrained.ckpt",
          "checkpoint_md5": "f1c77dd5c80b314d0b3ce20ab2e7da0d",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_MS_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-ms",
          "checksum": "5f2c96949f2425d6504a0c03be7cbd3173d8db875523a6368e760d0eae1bbef0",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-ms-pretrained.ckpt",
          "checkpoint_md5": "cc4a407a6b6fa046589d7b7d3a16b1c7",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_RWTHIGH_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-rw-thigh",
          "checksum": "37f93af23a41b839a5ff20ed785d526c881028ad3503e1e4a462c9c94d4710b0",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-rw-thigh-pretrained.ckpt",
          "checkpoint_md5": "6a68146028593a28e3c6a2a6d172e76d",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_RWWAIST_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-rw-waist",
          "checksum": "4d810b00846a549034cc48ffc5ea8a204844049ece26f3732b0057815561dd5a",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-rw-waist-pretrained.ckpt",
          "checkpoint_md5": "fc12d76fa227658ac1aaa92a1a5e53f1",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_UCI_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-uci",
          "checksum": "f9f53fb1371ff5faece8fe2fa5348c4bda3f2b1a8ba653d89375fe6f356a805a",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-uci-pretrained.ckpt",
          "checkpoint_md5": "fc218aab3c91e192eab3c0f2a5bc9fc6",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_WISDM_GENERATOR",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-wisdm",
          "checksum": "a4004240b2c9f7ea69bf3b4e875cfc822d299718f3096ed7c5139b2918395290",
          "kwargs": {
            "stage": "generator"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-wisdm-pretrained.ckpt",
          "checkpoint_md5": "bdc6af5985fa2ef1035f01c01bfbbeda",
          "model_role": "generator",
          "checkpoint_type": "pretrained",
          "description": "Pretrained diffusion model for generating synthetic inertial sensor time series.",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_KH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-kh",
          "checksum": "38edff104fcb43fbad19c6b4f76bf5a80623b0c50b04f3eb471852db39903185",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-kh-t0-enc75-single-freeze-finetuned.ckpt",
          "checkpoint_md5": "983b78f5c62c15753dd1d1fd33a57893",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "KH",
          "dataset_name": "KuHar",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_MS_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-ms",
          "checksum": "981ad64a82cdf04a2b060366515556d0bf9fa5a9ebb6a155b7f9e8d9a229ecfc",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-ms-t0-enc75-double-full-finetuned.ckpt",
          "checkpoint_md5": "b6698024f7a482ae057f9478de540bb7",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "MS",
          "dataset_name": "MotionSense",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_RWTHIGH_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-rw-thigh",
          "checksum": "425ed5e18aba9f88565d3c43af62795c014f844a4498a94f5774dfd96ea6adf0",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-rw-thigh-t0-enc50-single-full-finetuned.ckpt",
          "checkpoint_md5": "69c3005731ac847fef7f715c2ee37250",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWTHIGH",
          "dataset_name": "RealWorld Thigh",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_RWWAIST_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-rw-waist",
          "checksum": "4e046ab2468519baa5f242c42eae6facb204dea7d88b041e34d08f38ec9bb908",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-rw-waist-t0-enc50-single-full-finetuned.ckpt",
          "checkpoint_md5": "405d44be1e29966d02c6008bbc13eb65",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "RWWAIST",
          "dataset_name": "RealWorld Waist",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_UCI_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-uci",
          "checksum": "6bc27cf73148ee23acfa85cf81af096d0437ab0d990ecbec18290463ba369d5f",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-uci-t899-enc50-double-full-finetuned.ckpt",
          "checkpoint_md5": "ed39b0c478594837348eee9596225411",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "UCI",
          "dataset_name": "UCI-HAR",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    },
    {
      "alias": "TS_LDM_WISDM_CLASSIFIER",
      "versions": [
        {
          "repo_id": "har-diffusion-representations-2026",
          "entrypoint": "ts_ldm-wisdm",
          "checksum": "9df261547f1d01dc519284d950d27d6d6b9c3bdb22ebd5098e41369bea314aa5",
          "kwargs": {
            "stage": "classifier"
          },
          "checkpoint_url": "https://zenodo.org/records/23174382/files/ts_ldm-wisdm-t699-enc100-double-full-finetuned.ckpt",
          "checkpoint_md5": "619acacc880059b3234b56afa2adcada",
          "model_role": "classifier",
          "checkpoint_type": "finetuned",
          "dataset": "WISDM",
          "dataset_name": "WISDM",
          "architecture": "ts_ldm",
          "architecture_name": "TS-LDM"
        }
      ]
    }
  ]
};
