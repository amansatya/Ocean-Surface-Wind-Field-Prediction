# ML Configurations

This directory stores configuration files for datasets, training
experiments, models and evaluation.

## Planned configuration files

- data.yaml
- training.yaml
- model.yaml
- evaluation.yaml

## Configuration principles

- Keep experiment settings outside Python source code.
- Record dataset versions and input paths.
- Record random seeds where applicable.
- Record model hyperparameters.
- Record training and validation settings.
- Do not store passwords, tokens or private credentials here.
- Do not assume forecast horizons until data feasibility is complete.

## Current status

No experiment configuration has been approved.

Configuration values will be introduced after source-data inspection.