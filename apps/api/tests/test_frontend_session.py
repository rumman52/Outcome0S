from fastapi.testclient import TestClient

from outcomeos_api.config import Settings
from outcomeos_api.main import create_app


def test_sandbox_sign_out_expires_the_http_only_session() -> None:
    app = create_app(
        Settings(app_env="test", persistence_backend="json_sandbox", demo_auth_enabled=True)
    )
    with TestClient(app) as client:
        path = "/api/v1/dashboard"
        assert client.get(path).status_code == 401
        login = client.post("/api/v1/demo/sign-in")
        assert "httponly" in login.headers["set-cookie"].lower()
        assert client.get(path).status_code == 200
        assert client.post("/api/v1/demo/sign-out").status_code == 204
        assert "outcomeos_session" not in client.cookies
        assert client.get(path).status_code == 401
        assert client.get("/api/v1/evidence").status_code == 401


def test_postgres_does_not_mount_sandbox_sessions() -> None:
    with TestClient(
        create_app(Settings(app_env="test", persistence_backend="postgresql"))
    ) as client:
        for action in ("sign-in", "sign-out"):
            assert client.post("/api/v1/demo/" + action).status_code == 404
