# Data Dictionary
## India Regional Wind Field Prediction System

## 1. Purpose

This document defines the intended scientific variables, metadata and dataset conventions.

The exact MOSDAC / Oceansat-3 / SCAT-3 variable names, dimensions, units and quality flags must be confirmed from real source files during Phase 1.

No source-specific variable names or values are assumed in this preliminary version.

## 2. Main data categories

The project will distinguish:

1. Original satellite observations.
2. Intermediate scientific processing outputs.
3. Regional gridded datasets.
4. Model training and evaluation datasets.
5. Forecast products.

## 3. Core wind variables

| Standard name  | Meaning                                  | Units                               | Status  |
|----------------|------------------------------------------|-------------------------------------|---------|
| U              | Eastward wind component                  | m/s, subject to source verification | Planned |
| V              | Northward wind component                 | m/s, subject to source verification | Planned |
| Wind speed     | Magnitude of horizontal wind vector      | m/s                                 | Derived |
| Wind direction | Meteorological direction wind comes from | Degrees, 0–360                      | Derived |

Wind speed:

`sqrt(U² + V²)`

Wind direction will be calculated using a validated meteorological convention after confirming the source component definitions.

## 4. Spatial variables

| Standard field       | Description                             | Status            |
|----------------------|-----------------------------------------|-------------------|
| latitude             | Geographic latitude                     | Source name TBD   |
| longitude            | Geographic longitude                    | Source name TBD   |
| grid_latitude        | Latitude of regional grid cell          | Planned           |
| grid_longitude       | Longitude of regional grid cell         | Planned           |
| spatial_mask         | Valid geographical and data-domain mask | Planned           |
| observation_location | Source observation location             | Source schema TBD |

The source may contain swath coordinates, gridded coordinates or another representation. This will be established through actual file inspection.

## 5. Temporal variables

| Standard field               | Description                                | Status            |
|------------------------------|--------------------------------------------|-------------------|
| observation_time             | Time of source observation                 | Source schema TBD |
| file_time                    | Timestamp associated with source file      | TBD               |
| grid_time                    | Time assigned to a gridded observation     | Planned           |
| forecast_initialization_time | Time from which a forecast begins          | Planned           |
| forecast_valid_time          | Time represented by a forecast field       | Planned           |
| forecast_lead_time           | Time between initialization and valid time | Planned           |

Time zone, timestamp precision and whether timestamps are per-file, per-pixel or per-cell must be established during Phase 1.

## 6. Quality and validity variables

| Standard field    | Description                            | Status            |
|-------------------|----------------------------------------|-------------------|
| quality_flag      | Source quality indicator               | Source schema TBD |
| valid_mask        | Indicates usable observations          | Planned           |
| missing_mask      | Indicates missing observations         | Planned           |
| land_mask         | Identifies land versus ocean locations | Planned           |
| processing_status | Processing result for a data record    | Planned           |

Rules:

- Missing values must not be replaced with zero wind.
- Source quality flags must be preserved.
- Invalid observations must not be silently treated as valid.
- Land and ocean masks must be respected.
- Any interpolation or gridding operation must preserve validity information.

## 7. Source and provenance metadata

The following information should be retained whenever available:

| Metadata            | Description                            |
|---------------------|----------------------------------------|
| source_provider     | Data provider                          |
| satellite           | Satellite/platform identifier          |
| instrument          | Instrument or sensor identifier        |
| product_id          | Official product identifier            |
| processing_level    | Source processing level                |
| source_filename     | Original filename                      |
| file_format         | Original file format                   |
| file_size           | File size                              |
| download_time       | Local acquisition time                 |
| processing_time     | Processing execution time              |
| checksum            | File integrity identifier              |
| license_information | Applicable access and use restrictions |

Exact field names and availability depend on the source product.

## 8. Dataset organization

### Raw dataset

Location:

`data/raw/`

Contains original source files without modification.

### Intermediate dataset

Location:

`data/interim/`

Contains intermediate outputs such as inspected, quality-filtered or transformed observations.

### Processed dataset

Location:

`data/processed/`

Contains validated, model-ready datasets and other approved processing outputs.

### Sample dataset

Location:

`data/samples/`

Contains small permitted sample data or synthetic fixtures for development and testing.

Large source datasets and restricted data must not be committed to Git.

## 9. Forecast dataset structure

The intended forecast representation is a time-indexed spatial field.

Conceptual dimensions:

```text
forecast_time
latitude
longitude
```

Conceptual variables:

```text
U
V
wind_speed
wind_direction
valid_mask
```

This is a target logical representation, not a confirmed SCAT-3 file schema.

Additional dimensions, including ensemble, level or other source-specific dimensions, will only be introduced if justified by actual data.

## 10. Units and coordinate conventions

- Wind components should use a documented common unit.
- Geographic coordinates should have an explicitly documented CRS.
- Longitude convention must be confirmed and normalized consistently.
- Timestamps must use a documented time standard.
- Missing values and fill values must be handled using source metadata.
- Conversion between wind speed/direction and U/V must use a verified convention.

## 11. Outstanding Phase 1 questions

The following remain unresolved:

1. Exact MOSDAC product ID.
2. Product processing level.
3. Source file format.
4. Exact coordinate variable names.
5. Exact wind variable names.
6. Source wind units.
7. Quality flag definitions.
8. Spatial resolution.
9. Temporal coverage.
10. Observation cadence.
11. Swath versus gridded representation.
12. Timestamp granularity.
13. Actual coverage across the Arabian Sea and Bay of Bengal.
14. Access and redistribution restrictions.

These fields must be updated using official product documentation and real sample files.

## 12. Update policy

Update this dictionary whenever actual source metadata or processing decisions are confirmed.

Record source variable names separately from standardized internal names.

Do not remove provenance or validity information during transformation.
