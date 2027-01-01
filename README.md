# India Regional Wind Field Prediction System

A geospatial web application for exploring historical ocean-surface wind observations and developing machine-learning-based wind-field predictions across India and its surrounding waters.

## 1. Project Overview

The India Regional Wind Field Prediction System aims to ingest satellite-derived ocean-surface wind observations, process and organize the data, develop forecasting models, and visualize observed and predicted wind fields through an interactive web application.

The project initially focuses on Oceansat-3 / SCAT-3 data available through MOSDAC, subject to product availability and access verification.

The geographical study area includes:

- Arabian Sea
- Bay of Bengal
- Indian Ocean
- Lakshadweep region, subject to data coverage
- Andaman and Nicobar region, subject to data coverage

## 2. Project Objectives

1. Collect and organize historical satellite-derived ocean wind observations.
2. Inspect and preprocess scientific data while preserving quality information.
3. Develop a consistent regional wind-field representation.
4. Build baseline forecasting methods.
5. Develop and evaluate machine-learning models.
6. Predict future eastward and northward wind components.
7. Visualize wind speed, direction and flow patterns.
8. Provide an interactive India-region map and forecast timeline.
9. Compare predicted wind fields with available observations.

## 3. Core Prediction Variables

The fundamental model outputs are:

| Variable       | Description                                   |
|----------------|-----------------------------------------------|
| U              | Eastward wind component                       |
| V              | Northward wind component                      |
| Wind speed     | Derived from U and V                          |
| Wind direction | Meteorological direction derived from U and V |

Wind speed is calculated as:

\[
Speed = \sqrt{U^2 + V^2}
\]

Wind direction will follow a verified meteorological convention.

## 4. Technology Stack

| Component           | Technology                           |
|---------------------|--------------------------------------|
| Frontend            | React, TypeScript, Vite              |
| UI Styling          | Tailwind CSS                         |
| Backend             | Python, FastAPI, Pydantic            |
| Scientific Data     | NumPy, Pandas, Xarray                |
| Data Formats        | NetCDF4, HDF5                        |
| Geospatial          | GeoPandas, Shapely, PyProj, Rasterio |
| Machine Learning    | PyTorch, scikit-learn                |
| Interactive Mapping | MapLibre GL JS                       |
| Wind Visualization  | Deck.gl                              |
| Testing             | pytest, Ruff, Vitest, Playwright     |
| Version Control     | Git and GitHub                       |

Additional technologies will be introduced when required by the relevant development phase.

## 5. Repository Structure

```text
india-regional-wind-field/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
├── frontend/
├── ml/
│   ├── configs/
│   ├── scripts/
│   ├── tests/
│   └── src/
│       ├── ingestion/
│       ├── preprocessing/
│       ├── datasets/
│       ├── models/
│       ├── training/
│       └── evaluation/
├── notebooks/
├── data/
│   ├── raw/
│   ├── interim/
│   ├── processed/
│   └── samples/
├── docs/
│   └── decisions/
├── infra/
├── .github/
├── .env.example
├── .gitignore
└── README.md
```

## 6. Local Development Setup

### Prerequisites

- Git
- Python 3.11 or newer
- Node.js LTS and npm
- Visual Studio Code or another suitable code editor

### Clone the repository

```bash
git clone https://github.com/<your-username>/india-regional-wind-field.git
cd india-regional-wind-field
```

### Create and activate Python environment

Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

macOS / Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### Install backend dependencies

```bash
pip install -r backend/requirements.txt
```

### Start backend

```bash
cd backend
python -m uvicorn app.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

Health endpoint:

http://127.0.0.1:8000/health

### Start frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Use the local URL displayed by Vite.


### Backend code quality

Run these commands from the `backend/` directory.

Check Python linting:

```powershell
python -m ruff check .
```

Automatically fix supported lint issues:

```powershell
python -m ruff check . --fix
```

Format Python code:

```powershell
python -m ruff format .
```

Verify formatting:

```powershell
python -m ruff format --check .
```

Run backend tests:

```powershell
python -m pytest tests/ -v
```

## 7. Development Roadmap

The project is organized into 16 development phases:

| Phase | Description                                   |
|-------|-----------------------------------------------|
| 0     | Project and repository setup                  |
| 1     | MOSDAC product discovery and data feasibility |
| 2     | Data ingestion pipeline                       |
| 3     | Scientific data inspection and preprocessing  |
| 4     | Regional grid and dataset preparation         |
| 5     | Baseline forecasting and evaluation           |
| 6     | ML model development and training             |
| 7     | Forecast generation and serving format        |
| 8     | Backend API development                       |
| 9     | Frontend foundation and regional map          |
| 10    | Animated wind-flow visualization              |
| 11    | Enlarged regional exploration                 |
| 12    | Forecast timeline and comparison              |
| 13    | Optional land-wind coverage                   |
| 14    | Testing, hardening and performance            |
| 15    | Deployment, documentation and final delivery  |

See [docs/roadmap.md](docs/roadmap.md) for the detailed roadmap.

## 8. Scientific and Engineering Principles

- Missing observations must never be treated as zero wind.
- Preserve original data, metadata, timestamps, units and quality flags.
- Follow official product quality-control definitions.
- Avoid temporal data leakage through chronological dataset splitting.
- Establish a persistence baseline before complex ML models.
- Evaluate predictions only against valid and comparable observations.
- Do not claim improved physical resolution merely because a map is zoomed in.
- Distinguish ocean-surface wind predictions from any future land-wind products.
- Maintain reproducibility and record model configurations.
- Keep credentials and private datasets out of Git.

## 9. Project Limitations

The first release is intended as a development and demonstration platform.

It is not an operational or safety-critical weather forecasting system.

Ocean-wave prediction, global coverage, real-time alerts and land-wind prediction are not part of the initial approved scope.

## 10. Project Documentation

- [Architecture](docs/architecture.md)
- [Data Dictionary](docs/data-dictionary.md)
- [Model Card](docs/model-card.md)
- [Project Status](docs/project-status.md)
- [Data Organization](data/README.md)
- [Development Roadmap](docs/roadmap.md)

## 11. Current Project Status

**Current phase:** Phase 0 — Project and Repository Setup.

**Current development status:** Initial repository scaffolding and local development environment setup.

No real SCAT-3 dataset has yet been confirmed or processed through this initial scaffold. No trained forecasting model is available yet.

Progress will be updated as implementation and verification are completed.

## 12. License and Data Attribution

Project source-code licensing and satellite-data redistribution permissions must be confirmed before public release.

Refer to official MOSDAC and ISRO documentation for product access, attribution and data-use restrictions.

- https://mosdac.gov.in/
- https://www.isro.gov.in/