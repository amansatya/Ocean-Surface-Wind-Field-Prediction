
# Data Directory
## India Regional Wind Field Prediction System

**Purpose:** Centralized organization of source, intermediate, processed and sample datasets.

**Primary candidate data source:** MOSDAC Oceansat-3 / SCAT-3 ocean-surface wind products.

**Status:** Initial structure created. Actual source data not yet inspected.

---

## 1. Overview

The `data/` directory contains the datasets used throughout the India Regional Wind Field Prediction System.

The project uses satellite-derived ocean-surface wind observations as its primary candidate data source.

These observations will eventually support:

- Scientific data inspection.
- Quality control and preprocessing.
- Regional spatial-grid preparation.
- Temporal dataset construction.
- Baseline forecasting.
- Machine learning model training.
- Forecast evaluation.
- Application visualization.

All data must be organized according to its processing stage.

---

## 2. Directory Structure

```text
data/
│
├── README.md
│
├── raw/
│
├── interim/
│
├── processed/
│
└── samples/
```

### 2.1 raw/

**Purpose:** Store original downloaded source datasets.

Expected contents:

- Original MOSDAC product files.
- Oceansat-3 / SCAT-3 source observations.
- Original source metadata, where supplied separately.
- Relevant source documentation, where permitted.

Rules:

- Preserve original files without modification.
- Do not overwrite downloaded source files.
- Retain original filenames.
- Record source product identifiers and acquisition information.
- Keep credentials and private account information outside this directory.
- Do not commit raw datasets to Git.

The exact source format and naming convention will be documented after Phase 1 data inspection.

### 2.2 interim/

**Purpose:** Store intermediate datasets generated during ingestion and preprocessing.

Possible contents:

- Extracted variables.
- Parsed coordinates and timestamps.
- Preliminary quality-control outputs.
- Converted wind components.
- Intermediate spatial representations.
- Temporary processing results.

Rules:

- Preserve a traceable relationship with source data.
- Document processing operations.
- Do not treat intermediate files as final model-ready datasets.
- Avoid storing unnecessary duplicate data.
- Do not commit generated intermediate datasets to Git.

### 2.3 processed/

**Purpose:** Store validated datasets prepared for scientific analysis and model development.

Possible contents:

- Quality-controlled wind observations.
- Regional gridded datasets.
- Time-indexed wind fields.
- Prepared training datasets.
- Validation and test datasets.
- Dataset metadata and processing manifests.

Rules:

- Preserve units and coordinate information.
- Retain validity and missing-data masks.
- Record processing versions.
- Maintain data provenance.
- Document grid configuration and temporal characteristics.
- Do not commit large generated datasets to Git.

### 2.4 samples/

**Purpose:** Store small sample datasets that support development, testing and demonstrations.

Permitted contents may include:

- Synthetic wind-field samples.
- Small publicly permitted datasets.
- Tiny sample files that can legally be redistributed.
- Minimal fixtures required by automated tests.

Rules:

- Verify redistribution permission before including real source data.
- Clearly label synthetic data.
- Never present synthetic samples as real satellite observations.
- Keep samples small.
- Include source attribution where required.

---

## 3. Data Source Information

### Primary candidate source

**Organization/platform:** MOSDAC

**Satellite:** Oceansat-3

**Instrument/product:** SCAT-3 ocean-surface wind observations.

**Product identifier:** TBD.

**Processing level:** TBD.

**File format:** TBD.

**Temporal coverage:** TBD.

**Spatial coverage:** TBD.

**Nominal spatial resolution:** TBD.

**Observation cadence:** TBD.

**Access and licensing conditions:** TBD.

These fields must be completed using official product documentation and actual sample files during Phase 1.

---

## 4. Scientific Data Handling Rules

The following rules apply to all datasets.

### 4.1 Preserve source data

Original source files must remain unchanged.

### 4.2 Preserve data provenance

Processed data must be traceable to its source files and processing operations.

### 4.3 Preserve missing-data information

Missing or invalid observations must never automatically be interpreted as zero wind.

Validity masks must be retained through preprocessing and dataset preparation.

### 4.4 Preserve quality information

Use official product quality flags according to their documentation.

### 4.5 Preserve coordinate and time information

Do not discard geographical coordinates, timestamps, units or coordinate reference information.

### 4.6 Maintain consistent wind representation

The fundamental wind-vector representation uses:

- U: Eastward wind component.
- V: Northward wind component.

Wind speed and meteorological direction may be derived from these components.

### 4.7 Prevent data leakage

Training, validation and test datasets must follow chronological separation.

Future observations must not leak into earlier training or validation periods.

---

## 5. Recommended Dataset Naming Convention

A consistent naming convention should be used as the project grows.

Proposed general format:

```text
[source]_[product]_[processing-stage]_[date-or-period]_[version].[extension]
```

Example placeholders:

```text
mosdac_scat3_raw_YYYYMMDD_v001.nc
mosdac_scat3_interim_YYYYMMDD_v001.nc
india_ocean_wind_processed_YYYYMM_v001.nc
```

These are naming examples only, not confirmed source filenames or formats.

Original source filenames should be retained in metadata even when processed files use a standardized project naming convention.

---

## 6. Data Provenance and Metadata

Where available, record:

- Source organization.
- Satellite and instrument.
- Product identifier.
- Processing level.
- Original filename.
- Download or acquisition date.
- Observation timestamps.
- Coordinate reference system.
- Wind variable names.
- Original units.
- Quality flag information.
- Processing script and version.
- Dataset creation date.
- Grid definition.
- Validity-mask information.

A machine-readable processing manifest may be introduced when the ingestion pipeline is implemented.

---

## 7. Data Security and Git Policy

The following directories are intended to remain excluded from version control:

- `raw/`
- `interim/`
- `processed/`

The `samples/` directory may contain only small, permitted sample files.

Never store the following in this directory:

- MOSDAC usernames or passwords.
- Authentication tokens.
- API credentials.
- Private account information.
- Restricted or non-redistributable datasets.

Large datasets and model artifacts must be stored outside Git.

---

## 8. Current Data Availability

| Dataset                      | Availability      | Status          |
|------------------------------|-------------------|-----------------|
| Original SCAT-3 observations | Not yet confirmed | Pending Phase 1 |
| Intermediate datasets        | Not created       | Pending         |
| Processed regional grid      | Not created       | Pending         |
| Training dataset             | Not created       | Pending         |
| Validation dataset           | Not created       | Pending         |
| Test dataset                 | Not created       | Pending         |
| Synthetic development sample | Optional          | Pending         |

No actual dataset coverage, temporal cadence or model-ready data availability is claimed at this stage.

---

## 9. Planned Data Workflow

```text
MOSDAC / SCAT-3 Source
          |
          v
       raw/
          |
          v
   Data Inspection
          |
          v
 Quality Control and
   Preprocessing
          |
          v
      interim/
          |
          v
 Regional Grid and
 Dataset Preparation
          |
          v
     processed/
          |
          v
 Training / Validation /
     Test Datasets
          |
          v
 Forecasting and
     Evaluation
```

Small permitted or synthetic examples used for development are maintained separately in `samples/`.

---

## 10. Future Updates

This document must be updated when:

- The exact SCAT-3 product is identified.
- Real source files are successfully inspected.
- Source variables and metadata are understood.
- Data coverage and cadence are measured.
- Preprocessing procedures are implemented.
- Regional grid configuration is finalized.
- Training and evaluation datasets are created.

All data-related decisions must remain consistent with the scientific principles documented in `docs/decisions/`.
