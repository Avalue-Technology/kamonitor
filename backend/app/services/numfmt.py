from contextlib import contextmanager
from contextvars import ContextVar

NB = "\u00A0"
_lang = ContextVar("eli5_fmt_lang", default="zh-TW")

@contextmanager
def use_lang(lang):
    token = _lang.set(lang)
    try:
        yield
    finally:
        _lang.reset(token)

def is_de():
    return _lang.get() == "de"

def de_number(value, decimals=None):
    if decimals is None:
        text = str(value)
        if "e" in text or "E" in text:
            text = f"{value:f}"
        int_part, _, frac = text.partition(".")
    else:
        int_part, _, frac = f"{value:.{decimals}f}".partition(".")
    sign = "-" if int_part.startswith("-") else ""
    digits = int_part.lstrip("-")
    grouped = f"{int(digits):,}".replace(",", ".") if digits else "0"
    return f"{sign}{grouped}{',' + frac if frac else ''}"

def num(value, decimals=None):
    if is_de():
        return de_number(value, decimals)
    return str(value) if decimals is None else f"{value:.{decimals}f}"

def pct(value, decimals=None):
    if is_de():
        return f"{de_number(value, decimals)}{NB}%"
    return f"{num(value, decimals)}%"

def money_compact(amount):
    a = float(amount)
    sign = "-" if a < 0 else ""
    a = abs(a)
    if is_de():
        if a >= 1_000_000:
            return f"{sign}{de_number(a / 1_000_000, 1)}{NB}Mio.{NB}USD"
        if a >= 1_000:
            return f"{sign}{de_number(a / 1_000, 0)}{NB}Tsd.{NB}USD"
        return f"{sign}{de_number(a, 0)}{NB}USD"
    if a >= 1_000_000:
        return f"{sign}${a / 1_000_000:.1f}M"
    if a >= 1_000:
        return f"{sign}${a / 1_000:.0f}K"
    return f"{sign}${a:.0f}"
