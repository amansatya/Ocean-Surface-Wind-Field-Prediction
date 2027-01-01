# Decision 003 — Missing-Data and Validity Policy

Date: 2026-12-27
Status: Accepted

## Context

Satellite-derived wind observations may contain missing values, invalid measurements, quality-control failures and incomplete spatial coverage.

Treating missing observations as zero wind would introduce scientifically incorrect information.

## Decision

Missing observations must remain distinguishable from valid zero-wind observations.

The data pipeline must:

- Preserve source missing-value indicators.
- Preserve original quality flags.
- Apply documented quality-control rules.
- Maintain validity masks.
- Avoid replacing missing values with zero.
- Avoid presenting unsupported regions as measured observations.
- Preserve source-data provenance.

Any interpolation, gap filling or other missing-data treatment must be explicitly documented.

## Rationale

A missing observation does not imply that wind speed is zero.

Preserving validity information prevents missing measurements from silently influencing model training and evaluation.

## Consequences

- Scientific datasets must carry validity information.
- Invalid observations must be excluded or appropriately masked.
- Model losses and metrics must account for invalid locations.
- Observation and prediction coverage must be communicated.
- Spatial interpolation must be distinguished from real measurements.

## Future review

Specific quality thresholds and filtering rules will be established after inspecting the actual source-product documentation and sample files in Phases 1 and 3.
