"""Run the restored UI and FastAPI together on loopback, with one shutdown path."""

import os
import signal
import subprocess
import sys
import time
from pathlib import Path

from outcomeos_api.config import Settings


def port(name: str, default: int) -> str:
    value = int(os.environ.get(name, default))
    if not 1 <= value <= 65535:
        raise SystemExit(f"Invalid {name}")
    return str(value)


def main() -> int:
    settings = Settings()
    if settings.app_env not in {"development", "test"}:
        raise SystemExit("The local launcher requires APP_ENV=development or test.")
    mode = "workspace" if "--workspace" in sys.argv else "sandbox"
    ui = port("FRONTEND_PORT", 3000)
    api = port("API_PORT", 8000)
    if ui == api:
        raise SystemExit("FRONTEND_PORT and API_PORT must be different.")
    env = dict(os.environ, FRONTEND_ORIGIN=f"http://127.0.0.1:{ui}")
    env.update(
        PERSISTENCE_BACKEND="json_sandbox" if mode == "sandbox" else "postgresql",
        DEMO_AUTH_ENABLED=str(mode == "sandbox"),
        MOCK_INTEGRATIONS_ENABLED=str(mode == "sandbox"),
    )
    frontend = Path("apps/frontend")
    print(f"OutcomeOS {mode} · http://127.0.0.1:{ui}/login", flush=True)
    processes: list[subprocess.Popen[bytes]] = []
    try:
        processes.append(
            subprocess.Popen(
                [
                    sys.executable,
                    "-m",
                    "uvicorn",
                    "outcomeos_api.main:app",
                    "--host",
                    "127.0.0.1",
                    "--port",
                    api,
                ],
                env=env,
            )
        )
        processes.append(
            subprocess.Popen(
                [
                    "node",
                    "node_modules/vite/bin/vite.js",
                    "dev",
                    "--config",
                    "vite.local.config.ts",
                    "--port",
                    ui,
                ],
                cwd=frontend,
                env=dict(os.environ, OUTCOMEOS_MODE=mode, API_PORT=api),
            )
        )
        while all(process.poll() is None for process in processes):
            time.sleep(0.2)
        return next(p.returncode for p in processes if p.returncode is not None)
    except KeyboardInterrupt:
        return 0
    finally:
        for process in processes:
            if process.poll() is None:
                process.terminate()
        for process in processes:
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()


if __name__ == "__main__":
    signal.signal(signal.SIGTERM, signal.default_int_handler)
    sys.exit(main())
