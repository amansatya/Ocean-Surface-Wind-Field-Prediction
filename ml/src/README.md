# ML Source Package

This directory contains reusable Python modules.

## Package responsibilities

- ingestion: source-file reading and metadata extraction.
- preprocessing: quality filtering and scientific transformations.
- datasets: dataset construction and model-ready loading.
- models: neural-network and baseline model definitions.
- training: training loops and checkpoint management.
- evaluation: metrics, comparisons and reports.

## Design principles

- Keep functions modular and testable.
- Keep data processing separate from model architecture.
- Preserve scientific metadata and provenance.
- Make missing-data handling explicit.
- Use clear input and output contracts.
- Avoid hardcoding source variable names before product inspection.