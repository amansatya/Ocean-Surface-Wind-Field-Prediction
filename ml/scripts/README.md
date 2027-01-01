# ML Scripts

This directory contains command-line entry points for running
repeatable ML workflows.

## Planned scripts

| Script             | Purpose                      |
|--------------------|------------------------------|
| inspect_data.py    | Inspect available input data |
| prepare_dataset.py | Prepare model-ready datasets |
| train.py           | Train a selected model       |
| evaluate.py        | Evaluate model predictions   |
| predict.py         | Generate forecast fields     |

## Rules

- Scripts should call reusable functions from ml/src.
- Avoid duplicating scientific processing logic.
- Use explicit configuration files.
- Log the dataset version and experiment configuration.
- Do not overwrite original raw data.
- Keep generated data and model checkpoints outside Git.

## Current status

Scripts have not yet been implemented.