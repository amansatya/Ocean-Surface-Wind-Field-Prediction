# Machine Learning Module

## Project
India Regional Wind Field Prediction System

## Purpose

This module contains the machine-learning and scientific data
processing components used to develop and evaluate ocean-surface
wind-vector field prediction models.

The fundamental prediction variables are:

- U: eastward wind component
- V: northward wind component

Wind speed and meteorological wind direction will be derived
from the vector components using documented conventions.

## Module structure

| Directory          | Responsibility                                    |
|--------------------|---------------------------------------------------|
| configs/           | Model and experiment configurations               |
| scripts/           | Command-line entry points                         |
| src/ingestion/     | Reading and validating source data                |
| src/preprocessing/ | Cleaning, filtering and transforming observations |
| src/datasets/      | Dataset construction and data loading             |
| src/models/        | Model architectures                               |
| src/training/      | Training workflows                                |
| src/evaluation/    | Metrics and model evaluation                      |
| tests/             | Automated ML module tests                         |

## Scientific principles

1. Missing observations are never treated as zero wind.
2. Official quality flags must be respected.
3. Invalid observations must be masked.
4. Train, validation and test data must be split chronologically.
5. Data leakage must be prevented.
6. A persistence baseline must be established before complex models.
7. Evaluation must compare predictions with valid observations.
8. Model outputs must preserve units and geographic alignment.

## Current status

Initial project scaffold. No real dataset has been integrated.
No model has been trained.

## Planned development

1. Inspect and understand the source product.
2. Build a reliable ingestion pipeline.
3. Create the regional grid and processed datasets.
4. Implement persistence forecasting.
5. Establish evaluation metrics.
6. Develop and train an ML model.
7. Compare ML performance against the baseline.
8. Record results and model details in the model card.