import contextlib
import queue
import threading

import psycopg
from psycopg.adapt import Loader
from psycopg.rows import dict_row

from . import config

_POOL_SIZE = 8
_pool: "queue.Queue[psycopg.Connection]" = queue.Queue(maxsize=_POOL_SIZE)
_lock = threading.Lock()
_created = 0

class _JsonAsText(Loader):
    def load(self, data):
        return bytes(data).decode("utf-8")

def _new_connection():
    conn = psycopg.connect(
        host=config.PG_HOST,
        port=config.PG_PORT,
        user=config.PG_USERNAME,
        password=config.PG_PASSWORD,
        dbname=config.PG_DATABASE,
        options="-c search_path=%s" % config.PG_SEARCH_PATH,
        row_factory=dict_row,
        autocommit=True,
    )
    for t in ("json", "jsonb"):
        conn.adapters.register_loader(t, _JsonAsText)
    return conn

def _acquire():
    global _created
    try:
        conn = _pool.get_nowait()
        if conn.closed or conn.broken:
            conn = _new_connection()
        return conn
    except queue.Empty:
        with _lock:
            if _created < _POOL_SIZE:
                _created += 1
                return _new_connection()
        return _pool.get()

def _release(conn):
    try:
        _pool.put_nowait(conn)
    except queue.Full:
        conn.close()

@contextlib.contextmanager
def get_connection():
    conn = _acquire()
    try:
        yield conn
    finally:
        _release(conn)

def query(sql, params=None):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(sql, params or ())
            return cur.fetchall()

def query_one(sql, params=None):
    rows = query(sql, params)
    return rows[0] if rows else None

def execute(sql, params=None):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(sql, params or ())
            return cur.rowcount

def executemany(sql, seq_of_params):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.executemany(sql, seq_of_params)
            return cur.rowcount
