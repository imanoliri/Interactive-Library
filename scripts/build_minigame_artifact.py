#!/usr/bin/env python3
"""Bundle Settlers of Planet XXXXX: Colony Command into a single standalone,
offline, Issue-#55-safe & WebView-safe interactive HTML artifact with inlined
Nano Banana board & medallion data URIs.

Rules enforced before writing output:
  - ZERO <dialog> elements
  - ZERO position: fixed / position:fixed
  - ZERO viewport-height CSS units (vh / dvh / lvh / svh)
  - ZERO ctx.roundRect( / roundRect( calls
  - ZERO http:// or https:// external URLs
  - Includes all 3 owner decision buttons (data-lifeos-decision)
"""

from __future__ import annotations

import argparse
import base64
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_GAME_DIR = REPO_ROOT / "books" / "Settlers_of_Planet_XXXXX" / "game"
DEFAULT_OUT = Path("/tmp/settlers_colony_command_artifact.html")

_IMPORT_RE = re.compile(
    r"^\s*import\s+[\s\S]*?\s+from\s+['\"][^'\"]+['\"]\s*;?\s*$",
    re.MULTILINE,
)
_EXPORT_PREFIX_RE = re.compile(r"^export\s+(?=(?:const|let|var|function|class)\b)", re.MULTILINE)
_BACK_LINK_RE = re.compile(
    r'<a\s+id="backToBookLink"[^>]*>.*?</a>',
    re.DOTALL,
)
_MODULE_SCRIPT_RE = re.compile(
    r'<script\s+type="module"\s+src="main\.js"\s*></script>',
)
_STYLESHEET_RE = re.compile(
    r'<link\s+rel="stylesheet"\s+href="styles\.css"\s*/?>',
)
_VH_UNIT_RE = re.compile(r"\d+(?:\.\d+)?(?:d|l|s)?vh\b", re.IGNORECASE)
_ROUND_RECT_RE = re.compile(r"\broundrect\s*\(", re.IGNORECASE)

ASSET_KEYS = (
    "mine",
    "reactor",
    "hydro",
    "shelter",
    "sortie",
    "sky_shield",
    "sinter_forge",
    "mantle_collar",
    "swarm_relay",
    "rail_lance",
    "overdrive",
    "harvester",
)

DECISION_CSS = """
/* In-flow Owner Review & Decision Card (Issue-#55-safe) */
.cc-decision-card {
  background: linear-gradient(135deg, #171d29, #1f2736);
  border: 1px solid rgba(212, 150, 68, 0.48);
  border-radius: 14px;
  padding: 14px;
  margin-top: 2px;
}
.cc-decision-card h2 {
  margin: 0 0 4px;
  font-size: 0.96rem;
  color: #fff6e6;
}
.cc-decision-card p {
  margin: 0 0 8px;
  font-size: 0.8rem;
  color: #b8c6db;
}
.cc-note-box {
  width: 100%;
  min-height: 58px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid #3c4658;
  background: #0d121b;
  color: #eef3fa;
  font-family: inherit;
  font-size: 0.82rem;
  resize: vertical;
  margin-bottom: 10px;
}
.cc-dec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
@media (min-width: 720px) {
  .cc-dec-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.cc-dec-btn {
  min-height: 48px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #455064;
  background: #171e2b;
  color: #eef3fa;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.cc-dec-btn span {
  font-size: 0.72rem;
  font-weight: 400;
  color: #b8c6db;
}
.cc-dec-btn.primary {
  border-color: #34d399;
  background: linear-gradient(135deg, #065f46, #047857);
  color: #ecfdf5;
}
.cc-dec-btn.primary span { color: #d1fae5; }
.cc-dec-btn.alt {
  border-color: #d49644;
  background: linear-gradient(135deg, #5c3a14, #7c4d19);
  color: #fef3c7;
}
.cc-dec-btn.alt span { color: #fde68a; }
.cc-dec-feedback {
  margin-top: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  background: rgba(16, 185, 129, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.45);
  color: #a7f3d0;
}
"""

DECISION_HTML = """
    <section class="cc-decision-card" aria-label="Owner review decision">
      <h2>Owner Playtest Decision — Settlers of Planet XXXXX (#58 / #113)</h2>
      <p>Play the illustrated War-Table mini-game above, then record your decision or optional notes below (in-flow, Issue-#55 safe).</p>
      <textarea id="reviewNotes" class="cc-note-box" placeholder="Optional feedback on art direction, difficulty, or pacing…"></textarea>
      <div class="cc-dec-grid">
        <button
          type="button"
          class="cc-dec-btn primary"
          data-lifeos-decision="approve_game_for_book"
          data-lifeos-label="Approve Mini-Game for Settlers of Planet XXXXX (Recommended)"
        >
          <strong>Approve Game for Book</strong>
          <span>Keep Colony Command attached to Settlers of Planet XXXXX and clear it to ship.</span>
        </button>
        <button
          type="button"
          class="cc-dec-btn"
          data-lifeos-decision="request_gameplay_tweaks"
          data-lifeos-label="Request Gameplay / Balance Tweaks"
        >
          <strong>Request Gameplay Tweaks</strong>
          <span>Keep this game iterating based on your notes before merging.</span>
        </button>
        <button
          type="button"
          class="cc-dec-btn alt"
          data-lifeos-decision="expand_to_other_books"
          data-lifeos-label="Approve &amp; Expand Companion Mini-Games to Other Books"
        >
          <strong>Approve &amp; Expand to Other Books</strong>
          <span>Approve this reusable War-Table pattern for additional books.</span>
        </button>
      </div>
      <div id="decFeedback" class="cc-dec-feedback cc-hidden" role="status" aria-live="polite"></div>
    </section>
"""

DECISION_JS = """
(function () {
  var noteEl = document.getElementById('reviewNotes');
  var fbEl = document.getElementById('decFeedback');
  var buttons = document.querySelectorAll('[data-lifeos-decision]');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var actionId = btn.getAttribute('data-lifeos-decision');
      var label = btn.getAttribute('data-lifeos-label') || actionId;
      var note = noteEl ? noteEl.value.trim() : '';
      if (fbEl) {
        fbEl.classList.remove('cc-hidden');
        fbEl.textContent = 'Selected: ' + label + (note ? ' · Note saved' : '');
      }
      if (window.LifeOSArtifact && typeof window.LifeOSArtifact.submitDecision === 'function') {
        try {
          window.LifeOSArtifact.submitDecision({
            action_id: actionId,
            label: label,
            note: note,
            payload: { book: 'Settlers_of_Planet_XXXXX', game_id: 'colony-command' },
          });
        } catch (_err) {
          // Non-fatal outside LifeOS WebView host
        }
      }
    });
  });
})();
"""


def _strip_es_module_syntax(source: str) -> str:
    cleaned = _IMPORT_RE.sub("", source)
    cleaned = _EXPORT_PREFIX_RE.sub("", cleaned)
    return cleaned.strip()


def _data_uri(path: Path, mime: str) -> str:
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def load_colony_assets_map(game_dir: Path = DEFAULT_GAME_DIR) -> dict[str, str]:
    assets: dict[str, str] = {
        "map": _data_uri(game_dir / "colony_map.jpg", "image/jpeg"),
    }
    tokens_dir = game_dir / "tokens"
    for key in ASSET_KEYS:
        assets[key] = _data_uri(tokens_dir / f"{key}.webp", "image/webp")
    return assets


def validate_issue_55_safe(html: str) -> None:
    scrubbed = re.sub(r"data:image/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+", "", html)
    lower = scrubbed.lower()
    if "<dialog" in lower:
        raise ValueError("Artifact contains forbidden <dialog> element (Issue #55).")
    if "position:fixed" in lower or "position: fixed" in lower:
        raise ValueError("Artifact contains forbidden position:fixed styling (Issue #55).")
    if _VH_UNIT_RE.search(scrubbed):
        raise ValueError("Artifact contains forbidden vh/dvh unit (WebView iframe safety).")
    if _ROUND_RECT_RE.search(scrubbed):
        raise ValueError("Artifact contains forbidden roundRect() call (WebView safety).")
    if "http://" in lower or "https://" in lower:
        raise ValueError("Artifact contains external http(s) URL reference.")
    for action_id in (
        "approve_game_for_book",
        "request_gameplay_tweaks",
        "expand_to_other_books",
    ):
        if f'data-lifeos-decision="{action_id}"' not in html:
            raise ValueError(f"Artifact missing required decision button: {action_id}")


def build_standalone_artifact(game_dir: Path = DEFAULT_GAME_DIR) -> str:
    index_html = (game_dir / "index.html").read_text(encoding="utf-8")
    css = (game_dir / "styles.css").read_text(encoding="utf-8")
    assets = load_colony_assets_map(game_dir)
    assets_js = f"window.__CC_ASSETS__ = {json.dumps(assets)};\n"
    js_parts = [
        _strip_es_module_syntax((game_dir / name).read_text(encoding="utf-8"))
        for name in (
            "canon_data.js",
            "engine.js",
            "colony_assets.js",
            "colony_fx.js",
            "colony_map.js",
            "main.js",
        )
    ]
    bundled_js = assets_js + "(function () {\n'use strict';\n\n" + "\n\n".join(js_parts) + "\n})();\n" + DECISION_JS
    bundled_js = bundled_js.replace("</script", "<\\/script")

    out = _STYLESHEET_RE.sub(lambda _: f"<style>\n{css}\n{DECISION_CSS}\n</style>", index_html)
    out = _BACK_LINK_RE.sub(
        '<span class="cc-preview-pill">Illustrated War-Table · Colony Command (#113)</span>',
        out,
    )
    if "</main>" not in out:
        raise ValueError("Could not locate </main> insertion point in game index.html")
    out = out.replace("</main>", f"{DECISION_HTML}\n  </main>", 1)
    out = _MODULE_SCRIPT_RE.sub(lambda _: f"<script>\n{bundled_js}\n</script>", out)

    validate_issue_55_safe(out)
    return out


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--game-dir", type=Path, default=DEFAULT_GAME_DIR)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args(argv)

    html = build_standalone_artifact(args.game_dir)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(html, encoding="utf-8")
    print(f"Built Issue-#55-safe artifact: {args.out} ({len(html)} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
