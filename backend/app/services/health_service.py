"""
Service logic for the backend health endpoint.
"""

from app.core.config import APP_NAME, APP_VERSION


def get_health_status() -> dict[str, str]:
    """
    Return basic backend health information.

    This confirms that the application can respond to requests.
    It does not verify database, satellite-data, or ML-model health.
    """

    return {
        "status": "healthy",
        "message": "Backend API is running successfully.",
        "application": APP_NAME,
        "version": APP_VERSION,
    }
