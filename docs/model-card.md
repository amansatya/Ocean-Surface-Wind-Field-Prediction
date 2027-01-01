# Model Card
## India Regional Wind Field Prediction System

## 1. Model status

Status: Pre-model development.

No trained forecasting model is currently declared in this document.

The project is currently establishing its repository, application foundation and data-feasibility workflow.

Model architecture, training configuration and performance will be documented after the source dataset has been inspected and baseline experiments have been completed.

## 2. Intended purpose

The intended model will forecast gridded ocean-surface wind-vector fields across the India region and surrounding waters.

Primary prediction targets:

- U: Eastward wind component.
- V: Northward wind component.

Derived display variables:

- Wind speed.
- Meteorological wind direction.

Forecasts will be used in a development and demonstration geospatial application.

## 3. Intended geographical coverage

The intended geographical domain includes:

- Arabian Sea.
- Bay of Bengal.
- Indian Ocean.
- Other surrounding ocean areas where valid source observations support coverage.

Lakshadweep and Andaman and Nicobar coverage depends on actual data availability.

Land-wind forecasting is outside the initial ocean-only model scope.

## 4. Intended users

Potential users include:

- Students and researchers exploring satellite-derived ocean wind data.
- Developers working with scientific geospatial applications.
- Users examining historical and predicted wind-vector fields.
- Users evaluating model performance in an educational or research demonstration.

This model is not intended for operational or safety-critical decisions.

## 5. Data sources

Primary candidate source:

- MOSDAC Oceansat-3 / SCAT-3 satellite-derived ocean-surface wind observations.

The exact product, processing level, file format, temporal coverage, spatial resolution, quality information and licensing conditions are pending Phase 1 verification.

No model training dataset has yet been certified in this model card.

## 6. Prediction targets

| Target         | Description              | Status   |
|----------------|--------------------------|----------|
| U              | Eastward wind component  | Intended |
| V              | Northward wind component | Intended |
| Wind speed     | Derived from U and V     | Intended |
| Wind direction | Derived from U and V     | Intended |

The final units and sign conventions must be verified against the source data.

## 7. Candidate modelling approach

A model architecture has not been selected.

Potential approaches may include:

- Persistence baseline.
- Conventional machine-learning approaches.
- Spatial or spatiotemporal neural networks.
- Convolutional sequence models, if the data supports them.

Selection criteria:

- Available observation cadence.
- Spatial and temporal coverage.
- Dataset size.
- Validity and missingness patterns.
- Computational feasibility.
- Baseline performance.
- Generalization across time and geographic regions.

Complex models must not be selected merely because they are more sophisticated.

## 8. Baseline and evaluation strategy

A persistence baseline will be implemented before advanced ML models.

Data splitting must be chronological:

- Training period.
- Validation period.
- Test period.

Future observations must not leak into training or validation.

Candidate metrics:

- MAE for U.
- MAE for V.
- RMSE for U.
- RMSE for V.
- Wind-speed error.
- Circular direction error, where appropriate.
- Spatially and temporally stratified performance.

Evaluation must compare predictions and observations only at valid, comparable locations and times.

## 9. Missing-data handling

- Missing source observations must not be interpreted as zero wind.
- Quality flags must be retained.
- Invalid observations must be excluded or appropriately masked.
- Predictions over unsupported regions must not be presented as measured truth.
- Interpolation must be documented and distinguished from observation.

## 10. Limitations

Known project limitations:

- Source-product feasibility has not yet been established.
- Forecast horizon is not yet confirmed.
- Spatial grid resolution is not yet finalized.
- Model architecture is not yet selected.
- Model accuracy is not yet measured.
- Operational forecasting capability is not established.

## 11. Risks and responsible use

Potential risks include:

- Sparse satellite observation coverage.
- Irregular temporal sampling.
- Missing or poor-quality observations.
- Spatial interpolation artifacts.
- Data leakage.
- Overfitting.
- Poor generalization outside the training domain.
- Misinterpretation of derived wind direction.
- Confusion between ocean-surface observations and atmospheric land-wind data.

The application must communicate data coverage, prediction status and known limitations.

## 12. Performance reporting

Once a model is trained, this document must be updated with:

- Dataset identification.
- Training and validation periods.
- Test period.
- Input variables.
- Prediction targets.
- Model architecture.
- Training configuration.
- Baseline results.
- Model evaluation metrics.
- Geographic performance analysis.
- Known failure cases.
- Reproducibility information.

No performance claims should be added without measured results.

## 13. Model release status

Current status: No trained model released.

Next relevant milestone: Phase 5 — Baseline Forecasting and Evaluation.

Final architecture and training decisions will depend on evidence collected during Phases 1–4.
