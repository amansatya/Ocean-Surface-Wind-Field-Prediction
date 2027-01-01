# Decision 002 — Wind-Vector Prediction Output

Date: 2026-12-27
Status: Accepted

## Context

Ocean-surface wind is a vector quantity with both magnitude and direction.

Predicting only wind speed would discard directional information required for a meaningful wind-flow visualization.

## Decision

The primary model outputs will be:

- U: Eastward wind component.
- V: Northward wind component.

Wind speed and meteorological wind direction will be derived from these components for visualization and evaluation.

Wind speed is calculated as:

speed = sqrt(U² + V²)

Wind direction will use a verified meteorological convention representing the direction from which wind blows, measured clockwise from north.

## Rationale

Predicting U and V preserves directional information and supports:

- Wind-vector maps.
- Directional arrows.
- Animated particles and streamlines.
- Wind-speed visualization.
- Wind-direction visualization.
- Vector-based forecast evaluation.

## Consequences

- The scientific data pipeline must preserve component definitions and sign conventions.
- Source units must be verified.
- Direction conversion must be implemented and tested.
- Missing U or V values must be handled consistently.
- Both components must be evaluated separately.
- Derived speed and direction must not replace the original component fields.

## Future review

Review the implementation after actual SCAT-3 variable definitions and conventions are confirmed in Phase 1.
