# Decision 001 — Ocean-First Project Scope

Date: 2026-12-27
Status: Accepted

## Context

The project aims to develop an India-region wind-field prediction system using satellite-derived ocean-surface wind observations.

The intended geographical canvas includes the Arabian Sea, Bay of Bengal and Indian Ocean, together with mainland India as geographical context.

Ocean-surface wind observations and land-based atmospheric wind observations may represent different physical measurement levels and data sources.

## Decision

The initial project will focus on ocean-surface wind prediction.

The primary geographical study area includes:

- Arabian Sea.
- Bay of Bengal.
- Indian Ocean.
- Surrounding ocean regions where valid source observations exist.

Lakshadweep and Andaman and Nicobar coverage will depend on actual dataset availability.

Mainland India may be displayed as geographical map context.

Land-wind prediction is optional and is not part of the initial model scope.

## Rationale

An ocean-first approach maintains scientific consistency with the intended satellite-derived ocean wind source.

It avoids mixing physically different datasets before their characteristics, units, resolution and measurement levels are understood.

## Consequences

- Initial ingestion and preprocessing will prioritize ocean-surface wind observations.
- Prediction masks will follow valid source coverage.
- Land regions must not be presented as measured ocean observations.
- A separate land-wind dataset will be required if land prediction is introduced.
- Land and ocean products must remain separately identifiable.

## Future review

This decision may be revisited if a suitable land-wind dataset is identified and the user approves the additional scope.
