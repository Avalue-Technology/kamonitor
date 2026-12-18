import os
import re

_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
_ENV_PATH = os.path.join(_ROOT, ".env")

def _load_env(path=_ENV_PATH):
    values = {}
    if not os.path.exists(path):
        return values
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, val = line.partition("=")
            key = key.strip()
            val = val.strip()
            m = re.match(r'^(["\'])(.*)\1$', val)
            if m:
                val = m.group(2)
            values[key] = val
    return values

ENV = {**_load_env(), **os.environ}

PG_HOST, _, _port = ENV.get("PG_HOST", "127.0.0.1").partition(":")
PG_PORT = int(ENV.get("PG_PORT") or _port or 5432)
PG_DATABASE = ENV.get("PG_DATABASE", "kamonitor")
PG_USERNAME = ENV.get("PG_USERNAME")
PG_PASSWORD = ENV.get("PG_PASSWORD")
PG_SEARCH_PATH = ENV.get("PG_SEARCH_PATH", "enterprise,kamonitor")

LLM_API_BASE = ENV.get("LLM_API_BASE")
LLM_MODEL = ENV.get("LLM_MODEL")
OPENAI_API_KEY = ENV.get("OPENAI_API_KEY")

DEV_CORS_ORIGINS = ["http://localhost:8112", "http://127.0.0.1:8112"]

FRONTEND_DIST = os.path.join(_ROOT, "frontend", "dist")
