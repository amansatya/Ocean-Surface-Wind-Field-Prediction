# India Regional Wind Field Prediction System
## Development Roadmap

## 1. Project objective

Build a development-first geospatial web application that processes historical satellite-derived ocean-surface wind observations, prepares scientific datasets, develops and evaluates machine-learning forecasting models, and visualizes predicted wind-vector fields across India and surrounding waters.

The primary prediction outputs are:

- U: Eastward wind component.
- V: Northward wind component.
- Wind speed derived from U and V.
- Meteorological wind direction derived from U and V.
- Forecast fields across future timestamps, subject to data feasibility.

The geographical study area includes:

- Arabian Sea
- Bay of Bengal
- Indian Ocean
- Mainland India as geographical context
- Lakshadweep and Andaman and Nicobar Islands, subject to actual observation coverage

## 2. Development principles

1. Inspect real source data before finalizing model design.
2. Preserve missing observations and quality information.
3. Never interpret missing wind observations as zero wind.
4. Preserve source timestamps, coordinates, units and provenance.
5. Use chronological training, validation and test splits.
6. Establish a persistence baseline before complex ML models.
7. Evaluate predictions only against valid comparable observations.
8. Do not claim physical resolution improvements from map zooming.
9. Keep ocean and land wind datasets distinguishable.
10. Do not claim operational or safety-critical forecasting capability.

## 3. Technology stack

| Layer                   | Technology                                       |
|-------------------------|--------------------------------------------------|
| Frontend                | React, TypeScript, Vite                          |
| Styling                 | Tailwind CSS v4                                  |
| Backend                 | Python, FastAPI, Pydantic                        |
| Scientific processing   | NumPy, Pandas, Xarray                            |
| Scientific file support | NetCDF4, h5py                                    |
| Geospatial processing   | GeoPandas, Shapely, PyProj, Rasterio as required |
| Machine learning        | PyTorch                                          |
| Baselines and metrics   | scikit-learn                                     |
| Map                     | MapLibre GL JS, Deck.gl                          |
| Testing                 | pytest, Ruff, Vitest, Playwright                 |
| Version control         | Git and GitHub                                   |
| Automation              | GitHub Actions                                   |
| Initial storage         | Local filesystem                                 |
| Possible future storage | PostgreSQL/PostGIS if justified                  |

Python dependencies are managed using pip and requirements.txt files. The shared Python virtual environment is located at the repository root.

## 4. Repository structure

```text
Ocean-Surface-Wind-Field-Prediction/
├── .github/
│   └── workflows/
│       └── ci.yml
├── backend/
│   ├── app/
│   ├── tests/
│   ├── requirements.txt
│   └── ruff.toml
├── data/
│   ├── raw/
│   ├── interim/
│   ├── processed/
│   └── samples/
├── docs/
│   ├── decisions/
│   ├── architecture.md
│   ├── data-dictionary.md
│   ├── model-card.md
│   ├── project-status.md
│   └── roadmap.md
├── frontend/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
├── ml/
├── notebooks/
├── .env.example
├── .gitignore
└── README.md
```

## 5. Phase-wise development plan

### Phase 0 — Project setup, repository and working agreements

Goal: Establish a reproducible development environment and safe repository workflow.

Tasks:
- Create and configure the GitHub repository.
- Establish the main + short-lived feature branch workflow.
- Configure Pull Requests to target main.
- Configure GitHub Actions for main and working branches.
- Create the initial repository structure.
- Prepare README and project documentation.
- Configure Git ignore rules and environment examples.
- Set up the Python virtual environment.
- Set up the React, TypeScript and Vite frontend.
- Configure backend and frontend testing.
- Configure Ruff.
- Configure GitHub Actions.
- Verify local backend and frontend startup.
- Review security and repository contents.
- Test reproducibility using a fresh clone.
- Complete Git commit, push and merge.

Implementation and local verification: Reported complete.

Git finalization: Pending.

### Phase 1 — MOSDAC product discovery and data feasibility

Goal: Determine whether accessible Oceansat-3 / SCAT-3 products can support the intended regional forecasting workflow.

Tasks:
- Inspect the MOSDAC catalogue and official product documentation.
- Identify exact product IDs and processing levels.
- Establish file formats, spatial coverage and temporal coverage.
- Verify nominal resolution and delivery latency.
- Confirm account permissions and ordering constraints.
- Review attribution and redistribution restrictions.
- Obtain representative samples from multiple dates and orbital passes.
- Inspect filenames, metadata, coordinates and timestamps.
- Identify wind variables, units and quality flags.
- Determine whether data is swath-based or gridded.
- Examine observation cadence and missing-data patterns.
- Assess possible forecast horizons.
- Prepare a data-feasibility report.

Exit criteria:
- At least one real product file can be read programmatically.
- Wind variables, coordinates, timestamps and units are understood.
- Quality metadata and missingness are understood.
- Coverage is quantified.
- Access and licensing constraints are documented.

### Phase 2 — Data ingestion pipeline

Goal: Build repeatable and traceable source-data acquisition.

Tasks:
- Implement the confirmed download or manual acquisition workflow.
- Manage credentials securely.
- Organize original files under data/raw/.
- Create a provenance manifest.
- Implement file discovery and integrity checks.
- Add duplicate detection and error handling.
- Test ingestion with permitted sample data.

### Phase 3 — Scientific data inspection and preprocessing

Goal: Convert source observations into scientifically valid analysis-ready data.

Tasks:
- Inspect actual file schemas.
- Read source metadata and variables.
- Apply documented quality-control flags.
- Standardize units and timestamps.
- Handle missing observations correctly.
- Validate wind-component conventions.
- Preserve validity masks and provenance.

### Phase 4 — Regional grid and dataset preparation

Goal: Prepare a defensible India-region ocean grid and time-indexed dataset.

Tasks:
- Establish geographic domain and grid definition.
- Map valid observations to the selected grid.
- Preserve observation masks.
- Handle swath-to-grid mapping where required.
- Prepare temporal sequences.
- Document spatial and temporal coverage.

### Phase 5 — Baseline forecasting and evaluation

Goal: Establish trustworthy benchmark performance.

Tasks:
- Define chronological data splits.
- Implement persistence baseline.
- Calculate appropriate wind-vector metrics.
- Evaluate U and V independently.
- Evaluate derived speed and direction.
- Examine performance across regions and time.
- Document limitations.

### Phase 6 — ML model development and training

Goal: Develop and evaluate an ML model based on available evidence.

Tasks:
- Select an appropriate architecture after data inspection.
- Establish model inputs and outputs.
- Prepare training datasets.
- Train and validate models.
- Compare results against the baseline.
- Track configurations and model artifacts.
- Evaluate generalization.

### Phase 7 — Forecast generation and serving format

Goal: Generate consistent forecast products.

Tasks:
- Define forecast artifact structure.
- Generate future U/V fields.
- Preserve timestamps and grid metadata.
- Store validity masks and model provenance.
- Validate forecast outputs.
- Prepare serving-ready data.

### Phase 8 — Backend API development

Goal: Provide tested APIs for observations and forecasts.

Tasks:
- Implement observation endpoints.
- Implement forecast endpoints.
- Implement metadata endpoints.
- Implement model metrics endpoints.
- Validate requests and responses.
- Integrate forecast storage.
- Test API behavior.

### Phase 9 — Frontend foundation and regional map

Goal: Display regional observations and predictions.

Tasks:
- Develop dashboard layout.
- Integrate MapLibre.
- Display the India-region geographical canvas.
- Add wind-speed and direction layers.
- Connect frontend to backend APIs.
- Add loading and error states.

### Phase 10 — Animated wind-flow visualization

Goal: Visualize wind direction and movement.

Tasks:
- Add vector visualization.
- Implement particle or streamline animation.
- Encode wind speed and direction.
- Handle missing-data masks.
- Provide appropriate animation controls.

### Phase 11 — Enlarged regional exploration

Goal: Support detailed exploration of selected ocean regions.

Tasks:
- Add Arabian Sea exploration.
- Add Bay of Bengal exploration.
- Synchronize regional views with selected data.
- Preserve source-data resolution limitations.

### Phase 12 — Forecast timeline and comparison

Goal: Enable time-based forecast exploration.

Tasks:
- Add forecast time selection.
- Add timeline playback.
- Compare observations and predictions.
- Display quantitative model metrics.
- Clearly distinguish observed and predicted fields.

### Phase 13 — Optional land-wind coverage

Goal: Consider additional land-wind information only if a suitable separate source is identified.

Tasks:
- Identify a suitable dataset.
- Review licensing, resolution and cadence.
- Document physical differences between data sources.
- Keep land and ocean products separately attributed.
- Evaluate independently.

This phase is optional and requires evidence and approval.

### Phase 14 — Testing, hardening and performance

Goal: Improve reliability and performance.

Tasks:
- Scientific processing tests.
- Integration tests.
- Frontend tests.
- End-to-end tests.
- Missing-data and error handling.
- Reproducibility checks.
- Performance profiling.
- Accessibility checks.
- Security review.

### Phase 15 — Deployment, documentation and final delivery

Goal: Publish a reproducible demonstration.

Tasks:
- Configure deployment.
- Configure environment variables and CORS.
- Deploy backend and frontend.
- Configure forecast-data delivery.
- Run deployment smoke tests.
- Complete technical documentation.
- Document scientific limitations and attribution.
- Prepare a final demonstration and release.

## 6. Milestones

| Milestone | Phases | Expected result                                          |
|-----------|--------|----------------------------------------------------------|
| M0        | 0      | Reproducible repository and local application foundation |
| M1        | 1      | Real source-data feasibility established                 |
| M2        | 2–4    | Validated scientific data pipeline                       |
| M3        | 5      | Baseline forecasting benchmark                           |
| M4        | 6–7    | Evaluated model and forecast artifacts                   |
| M5        | 8–9    | API and regional map MVP                                 |
| M6        | 10–12  | Interactive wind visualization and forecast timeline     |
| M7        | 13–15  | Hardened and documented demonstration                    |

## 7. Current project position

Current phase: Phase 0 — Project setup.

Implementation status: Completed according to user-reported local verification.

Remaining Phase 0 work:
- Final Git commit.
- Push completed branch.
- Merge through a reviewed Pull Request into main after successful CI checks.
- Verify merged repository state.

Next phase: Phase 1 — MOSDAC product discovery and data feasibility.

## 8. Completion policy

A phase is not considered complete merely because implementation instructions have been provided.

Completion requires:
- Implementation evidence.
- Successful relevant tests.
- Documentation updates.
- Recorded decisions.
- Git status and branch verification.
- Explicit review of phase exit criteria.

Do not proceed to the next phase until its dependencies and completion requirements are understood.
