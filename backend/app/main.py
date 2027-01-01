"""
Main FastAPI application entry point.
"""

from fastapi import FastAPI

from app.api.health import router as health_router
from app.core.config import (
    APP_DESCRIPTION,
    APP_NAME,
    APP_VERSION,
)

app = FastAPI(
    title=APP_NAME,
    description=APP_DESCRIPTION,
    version=APP_VERSION,
)

# Initial health endpoint.
app.include_router(health_router)

# Future versioned API routes will use API_PREFIX.
# Example: observations, forecasts and metadata.
