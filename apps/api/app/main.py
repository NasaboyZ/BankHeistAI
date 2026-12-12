import os

import psycopg
from fastapi import FastAPI

app = FastAPI(title="Bank Heist AI API", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "api"}


@app.get("/health/db")
def database_health() -> dict[str, str]:
    database_url = os.environ["DATABASE_URL"].replace("+psycopg", "")
    with psycopg.connect(database_url, connect_timeout=2) as connection:
        connection.execute("SELECT 1")
    return {"status": "ok", "service": "postgres"}
