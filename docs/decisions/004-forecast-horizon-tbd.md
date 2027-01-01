# Decision 004 — Forecast Horizon Pending Data Feasibility

Date: 2026-12-27
Status: Pending / TBD

## Context

The project intends to predict future gridded ocean-surface wind-vector fields.

A useful forecast horizon depends on source-data cadence, temporal coverage, observation gaps, spatial coverage and available training sequences.

Selecting a forecast horizon before inspecting the actual dataset could result in an unsupported modelling objective.

## Decision

The final forecast horizon is not yet selected.

A 6–12 hour forecast horizon is a candidate to investigate, not an approved modelling specification.

The forecast horizon must be selected after Phase 1 data-feasibility analysis and subsequent dataset preparation.

## Rationale

The forecasting objective must be supported by actual observation frequency and sufficient temporal information.

The model must not assume regular observations if the source data is irregular or sparse.

## Consequences

- Do not hardcode a final forecast horizon into the model architecture.
- Inspect observation cadence and timestamp granularity.
- Assess temporal gaps and sequence availability.
- Compare candidate horizons using chronological evaluation.
- Record the final decision in a new or updated decision record when sufficient evidence exists.

## Future review

Review during:

- Phase 1: Product discovery and data feasibility.
- Phase 4: Regional grid and dataset preparation.
- Phase 5: Baseline forecasting and evaluation.

The final forecast horizon must be supported by documented evidence.
