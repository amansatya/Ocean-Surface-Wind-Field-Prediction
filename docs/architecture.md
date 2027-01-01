# System Architecture
## India Regional Wind Field Prediction System

## 1. Purpose

This document describes the planned and currently established software architecture.

The application is designed to process satellite-derived ocean-surface wind observations, prepare scientific datasets, generate wind-vector forecasts and visualize them through a geospatial web application.

The architecture will evolve phase by phase as actual data requirements become known.

## 2. High-level architecture

```text
                  MOSDAC / SCAT-3
                         |
                         v
                 Data Acquisition
                         |
                         v
                    Raw Storage
                         |
                         v
              Scientific Preprocessing
                         |
                         v
                 Regional Grid Data
                         |
                         v
                ML Dataset Preparation
                         |
                         v
                 Model Training
                         |
                         v
                Forecast Generation
                         |
                         v
                  Forecast Storage
                         |
                         v
                  FastAPI Backend
                         |
                         v
               React Frontend
                         |
                         v
              Interactive India Map
```

The diagram represents the intended architecture. Data acquisition, preprocessing, training and forecast serving are future implementation stages.

## 3. Frontend

Technology:
- React
- TypeScript
- Vite
- Tailwind CSS v4
- MapLibre GL JS (planned)
- Deck.gl (planned)

Responsibilities:
- Dashboard interface.
- India-region geographical visualization.
- Observed and predicted wind layers.
- Wind speed and direction presentation.
- Forecast time selection.
- Regional exploration.
- Wind-flow animation.
- Model-performance presentation.

Current foundation:
- Vite React TypeScript application.
- Tailwind CSS v4 configuration.
- Initial landing page.
- ESLint configuration.
- Vitest and Testing Library setup.
- TypeScript checking and production build scripts.

Map integration and real forecast-data visualization are planned for later phases.

## 4. Backend

Technology:
- Python
- FastAPI
- Pydantic
- Uvicorn

Responsibilities:
- HTTP API.
- Request and response validation.
- Health monitoring.
- Future observation and forecast endpoints.
- Future metadata and model-metric endpoints.

Current structure:

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── api/
│   │   ├── __init__.py
│   │   └── health.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── health.py
│   ├── services/
│   │   ├── __init__.py
│   │   └── health_service.py
│   └── core/
│       ├── __init__.py
│       └── config.py
├── tests/
│   └── test_health.py
├── requirements.txt
└── ruff.toml
```

The initial health endpoint is:

`GET /health`

Development URL:

`http://127.0.0.1:8000/health`

The endpoint verifies that the backend application is running. It does not indicate that satellite data or forecasting services are operational.

## 5. Scientific data and ML subsystem

Planned technologies:

- Xarray
- NumPy
- Pandas
- NetCDF4
- h5py
- GeoPandas
- Shapely
- PyProj
- Rasterio where required
- PyTorch
- scikit-learn

Planned modules:

```text
ml/
├── configs/
├── scripts/
├── tests/
└── src/
    ├── ingestion/
    ├── preprocessing/
    ├── datasets/
    ├── models/
    ├── training/
    └── evaluation/
```

Responsibilities:

1. Acquire and inventory source data.
2. Inspect source schemas and metadata.
3. Apply quality control.
4. Convert and validate wind components.
5. Prepare spatial and temporal datasets.
6. Establish baseline forecasting.
7. Train and evaluate ML models.
8. Generate future gridded wind fields.

The final model architecture, input sequence length, forecast horizon and grid resolution remain dependent on Phase 1 data feasibility and subsequent experiments.

## 6. Wind-vector representation

The main scientific output consists of two components:

- U: eastward wind component.
- V: northward wind component.

Wind speed:

`speed = sqrt(U² + V²)`

Meteorological wind direction must be calculated using the appropriate conversion from vector components and expressed as the direction the wind comes from, clockwise from north.

The exact conversion implementation must be tested and documented when the source variables and conventions are confirmed.

## 7. Geographic architecture

The intended study area includes:

- Arabian Sea.
- Bay of Bengal.
- Indian Ocean.
- Mainland India as map context.
- Island regions where observations support coverage.

The prediction domain will follow valid source-data coverage and the scientifically justified grid.

Map zooming or interpolation must not be represented as additional physical measurement resolution.

Land-wind prediction is optional and requires a separately sourced dataset.

## 8. Storage architecture

Initial storage:

- Local filesystem.
- `data/raw/` for original source files.
- `data/interim/` for intermediate processing.
- `data/processed/` for validated processing outputs.
- `data/samples/` for permitted small samples or synthetic examples.

Raw and processed data directories are excluded from Git unless an explicitly approved, appropriately licensed small sample is added.

PostgreSQL/PostGIS may be considered later if application requirements justify it.

## 9. Configuration and secrets

- Shared Python environment: root `.venv/`.
- Backend dependencies: `backend/requirements.txt`.
- Frontend dependencies: `frontend/package.json`.
- Frontend lockfile: `frontend/package-lock.json`.
- Backend quality configuration: `backend/ruff.toml`.
- Environment template: root `.env.example`.
- Real credentials: local `.env` or an approved secret manager.

Real credentials must never be committed or logged.

## 10. Quality and automation

Backend:
- Ruff lint.
- Ruff formatting.
- pytest.

Frontend:
- ESLint.
- TypeScript checks.
- Vitest.
- Production build.

Automation:
- GitHub Actions workflow at `.github/workflows/ci.yml`.
- Separate backend and frontend quality jobs.
- Pull-request and branch-push triggers.

## 11. Development environment

The backend and frontend run independently during development.

Backend:

```powershell
cd backend
python -m uvicorn app.main:app --reload
```

Frontend:

```powershell
cd frontend
npm run dev
```

The expected development URLs are:

- Backend: `http://127.0.0.1:8000`
- Frontend: `http://localhost:5173`

Actual addresses depend on available ports and local configuration.

## 12. Future architecture considerations

The following are not yet implemented:

- MOSDAC ingestion automation.
- Scientific preprocessing pipeline.
- Regional grid generation.
- Model training and inference.
- Forecast storage and delivery.
- Production API endpoints.
- Interactive map integration.
- Forecast animation.
- Production deployment.

These components will be introduced in their corresponding roadmap phases rather than prematurely adding unnecessary services.
