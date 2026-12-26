"""Resolve optional book-attached companion mini-games safely (stdlib only).

Convention for any Interactive Library book:
  - Preferred: ``books/<Book>/meta.json`` defines a ``mini_game`` object:
      {
        "id": "colony-command",
        "title": "Colony Command",
        "subtitle": "18-Hour Reclamation Siege Survival",
        "entry": "game/index.html",
        "badge": "Colony Command"
      }
  - Fallback auto-discovery: ``books/<Book>/game/index.html`` (with optional
    ``books/<Book>/game/game.json`` providing ``id``, ``title``, ``subtitle``,
    and ``badge``).

Returns a normalized dict or ``None`` if no valid companion mini-game exists.
"""

from __future__ import annotations

import json
import os
import posixpath
import re
from typing import Any

DEFAULT_ENTRY = "game/index.html"
DEFAULT_DESCRIPTOR = "game/game.json"
_SCHEME_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")


def _is_safe_relative_entry(entry: str) -> bool:
    if not isinstance(entry, str):
        return False
    raw = entry.strip().replace("\\", "/")
    if not raw or raw.startswith("/") or raw.startswith("//"):
        return False
    if _SCHEME_RE.match(raw) or "\x00" in raw or "?" in raw or "#" in raw:
        return False
    parts = raw.split("/")
    if any(part in ("", ".", "..") for part in parts):
        return False
    norm = posixpath.normpath(raw)
    if norm.startswith("/") or norm.startswith("..") or norm != raw:
        return False
    return True


def _load_json_dict(path: str) -> dict[str, Any] | None:
    if not os.path.isfile(path):
        return None
    try:
        with open(path, "r", encoding="utf-8") as handle:
            data = json.load(handle)
    except (OSError, json.JSONDecodeError):
        return None
    return data if isinstance(data, dict) else None


def _pretty_slug(slug: str) -> str:
    return slug.replace("_", " ").replace("-", " ").strip().title() or "Mini-Game"


def resolve_book_mini_game(bookdir: str) -> dict[str, str] | None:
    """Return normalized companion mini-game metadata for ``bookdir`` or None."""
    if not bookdir or not os.path.isdir(bookdir):
        return None

    meta = _load_json_dict(os.path.join(bookdir, "meta.json")) or {}
    meta_game = meta.get("mini_game")
    if meta_game is False:
        return None

    explicit: dict[str, Any] | None = meta_game if isinstance(meta_game, dict) else None
    descriptor = _load_json_dict(os.path.join(bookdir, DEFAULT_DESCRIPTOR)) or {}

    if explicit is not None:
        entry = str(explicit.get("entry") or DEFAULT_ENTRY).strip().replace("\\", "/")
        merged = {**descriptor, **explicit}
    else:
        entry = str(descriptor.get("entry") or DEFAULT_ENTRY).strip().replace("\\", "/")
        merged = descriptor

    if not _is_safe_relative_entry(entry):
        return None

    entry_abs = os.path.join(bookdir, *entry.split("/"))
    if not os.path.isfile(entry_abs):
        return None

    real_root = os.path.realpath(bookdir)
    real_entry = os.path.realpath(entry_abs)
    if os.path.commonpath([real_root, real_entry]) != real_root:
        return None

    folder_slug = os.path.basename(os.path.normpath(bookdir))
    game_id = str(merged.get("id") or f"{folder_slug.lower()}-mini-game").strip()
    title = str(merged.get("title") or f"{_pretty_slug(folder_slug)} Mini-Game").strip()
    subtitle = str(merged.get("subtitle") or "").strip()
    badge = str(merged.get("badge") or title or "Mini-Game").strip()

    return {
        "id": game_id,
        "title": title,
        "subtitle": subtitle,
        "entry": entry,
        "badge": badge,
    }
