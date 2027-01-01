"""
Tests for the backend health endpoint.
"""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_success():
    response = client.get("/health")

    assert response.status_code == 200


def test_health_endpoint_returns_expected_data():
    response = client.get("/health")

    data = response.json()

    assert data["status"] == "healthy"
    assert data["message"] == "Backend API is running successfully."
    assert data["application"] == "India Regional Wind Field Prediction API"
    assert data["version"] == "0.1.0"
