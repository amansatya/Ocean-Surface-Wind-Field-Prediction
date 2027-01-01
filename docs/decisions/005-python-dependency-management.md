# Decision 005 — Python Dependency Management

Date: 2027-01-01
Status: Accepted

## Context

The project requires a reproducible Python development environment for backend development, scientific data processing and machine-learning workflows.

Python dependencies must be easy to install, maintain and reproduce across development environments.

## Decision

The project will use pip with requirements.txt files for Python dependency management.

The following conventions are established:

1. A shared Python virtual environment will be maintained at the repository root as `.venv/`.
2. Backend dependencies will be maintained in `backend/requirements.txt`.
3. Future ML-specific dependencies may be maintained in `ml/requirements.txt` when required.
4. Dependencies will be installed using pip.
5. The virtual environment must not be committed to Git.
6. Dependency versions and constraints must be documented in the relevant requirements files.

The project will not use pyproject.toml as its primary Python dependency-management configuration.

Backend development tools such as Ruff will use their dedicated configuration file where appropriate.

## Rationale

This approach keeps dependency management straightforward and follows the selected development workflow.

A shared virtual environment also allows backend and ML development to use a common Python environment while keeping their dependency declarations organized.

## Consequences

- Backend dependencies are installed using:

  `python -m pip install -r backend/requirements.txt`

- The shared environment is activated from the repository root.
- ML-specific dependencies can be separated when the ML implementation begins.
- CI workflows must install the appropriate requirements files.
- Python dependency changes must be reflected in the relevant requirements file.

## Future review

Review dependency organization when the scientific processing and ML components introduce additional libraries or conflicting dependency requirements.
