#!/usr/bin/env python3
"""Build a single consolidated Issue-#55-safe & CSP-safe interactive HTML review
artifact for Interactive Library (#113): Public Book Minigames Nano Banana Art
& Gameplay Overhaul.

Contains:
  1. Compact header + collapsible Public Minigame Audit table
  2. In-flow tabbed switcher:
     - Tab 1: Settlers of Planet XXXXX — Colony Command (full playable War-Table)
     - Tab 2: The Paths of Magic — Runecaster (full playable obsidian altar)
     - Tab 3: Nano Banana Art Plates & 32 Sliced Medallions Gallery
  3. Duplicate-ID isolation (Colony Command IDs prefixed `cc_`; Runecaster untouched)
  4. In-flow Owner Decision Card (`approve_and_ship`, `request_revisions`)

Strictly enforces:
  - ZERO <dialog> elements
  - ZERO position: fixed / position:fixed
  - ZERO viewport-height CSS units (vh / dvh / lvh / svh)
  - ZERO roundRect( calls
  - ZERO http:// or https:// external URLs
  - ZERO duplicate HTML id="..." attributes
"""

from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path

try:
    from scripts.build_minigame_artifact import (
        ASSET_KEYS as CC_ASSET_KEYS,
        _strip_es_module_syntax,
        load_colony_assets_map,
    )
    from scripts.build_runecaster_artifact import (
        ASSET_KEYS as RC_ASSET_KEYS,
        load_runecaster_assets_map,
    )
except ImportError:
    from build_minigame_artifact import (  # type: ignore[no-redef]
        ASSET_KEYS as CC_ASSET_KEYS,
        _strip_es_module_syntax,
        load_colony_assets_map,
    )
    from build_runecaster_artifact import (  # type: ignore[no-redef]
        ASSET_KEYS as RC_ASSET_KEYS,
        load_runecaster_assets_map,
    )

REPO_ROOT = Path(__file__).resolve().parent.parent
CC_DIR = REPO_ROOT / "books" / "Settlers_of_Planet_XXXXX" / "game"
RC_DIR = REPO_ROOT / "books" / "Paths_of_Magic" / "game"
DEFAULT_OUT = Path("/var/lib/lifeos-v2/artifacts/interactive-library-minigames-113-preview.html")

_MAIN_RE = re.compile(r"<main\b[^>]*>([\s\S]*?)</main>", re.IGNORECASE)
_BACK_LINK_RE = re.compile(r'<a\s+id="backToBookLink"[^>]*>.*?</a>', re.DOTALL)
_ID_ATTR_RE = re.compile(r'\bid="([^"]+)"')
_VH_UNIT_RE = re.compile(r"\d+(?:\.\d+)?(?:d|l|s)?vh\b", re.IGNORECASE)
_ROUND_RECT_RE = re.compile(r"\broundrect\s*\(", re.IGNORECASE)


SHELL_CSS = """
.ov-wrap {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 12px 12px 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ov-header {
  background: linear-gradient(135deg, #131826, #1d2233 58%, #151822);
  border: 1px solid rgba(217, 177, 95, 0.5);
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: inset 0 1px 0 rgba(255, 232, 185, 0.14), 0 10px 28px rgba(0, 0, 0, 0.42);
}
.ov-header-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ov-title {
  margin: 0;
  font-size: 1.24rem;
  font-weight: 800;
  color: #fff6e3;
}
.ov-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid rgba(56, 224, 208, 0.55);
  background: #0d1420;
  color: #a5f3fc;
  font-size: 0.74rem;
  font-weight: 700;
  white-space: nowrap;
}
.ov-subtitle {
  margin: 4px 0 0;
  font-size: 0.82rem;
  color: #b4c0d6;
}
.ov-audit {
  margin-top: 10px;
  border: 1px solid #303a4f;
  border-radius: 11px;
  background: #0d121d;
  padding: 8px 10px;
}
.ov-audit summary {
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 700;
  color: #f3d5a5;
}
.ov-audit-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 8px;
  font-size: 0.75rem;
}
.ov-audit-table th,
.ov-audit-table td {
  text-align: left;
  padding: 6px 8px;
  border-top: 1px solid #232c3f;
  vertical-align: top;
}
.ov-audit-table th {
  color: #d9b15f;
  font-weight: 700;
}
.ov-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ov-tab {
  flex: 1 1 180px;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: 11px;
  border: 1px solid #384359;
  background: #121724;
  color: #dbe4f3;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
}
.ov-tab:hover {
  border-color: #d9b15f;
}
.ov-tab.is-active {
  border-color: #d9b15f;
  background: linear-gradient(135deg, #27324e, #1a3a4a);
  color: #fff6e3;
  box-shadow: 0 0 14px rgba(217, 177, 95, 0.2);
}
.ov-panel {
  min-width: 0;
}
.ov-gallery-card {
  background: linear-gradient(180deg, #131928, #0e1320);
  border: 1px solid rgba(217, 177, 95, 0.4);
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.ov-gallery-card h2 {
  margin: 0;
  font-size: 1rem;
  color: #fff6e3;
}
.ov-gallery-card h3 {
  margin: 4px 0 0;
  font-size: 0.86rem;
  color: #f3d5a5;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.ov-boards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
@media (min-width: 720px) {
  .ov-boards-grid {
    grid-template-columns: 1.3fr 0.9fr;
    align-items: start;
  }
}
.ov-board-box {
  background: #0a0f19;
  border: 1px solid #35415a;
  border-radius: 12px;
  overflow: hidden;
}
.ov-board-box img {
  display: block;
  width: 100%;
  height: auto;
}
.ov-board-cap {
  padding: 7px 10px;
  font-size: 0.74rem;
  color: #c7d3e8;
  border-top: 1px solid #263046;
}
.ov-token-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 8px;
}
.ov-token-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 9px 6px;
  border-radius: 10px;
  border: 1px solid #28324a;
  background: #0a0f1a;
  text-align: center;
}
.ov-token-tile img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}
.ov-token-tile span {
  font-size: 0.7rem;
  font-weight: 600;
  color: #e2e8f0;
  line-height: 1.2;
}
.ov-decision-card {
  background: linear-gradient(135deg, #141a2b, #1d253b);
  border: 1px solid rgba(217, 177, 95, 0.55);
  border-radius: 14px;
  padding: 14px 16px;
}
.ov-decision-card h2 {
  margin: 0 0 4px;
  font-size: 1rem;
  color: #fff6e3;
}
.ov-decision-card p {
  margin: 0 0 8px;
  font-size: 0.8rem;
  color: #c2cde0;
}
.ov-notes {
  width: 100%;
  min-height: 60px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid #3c4864;
  background: #0b101d;
  color: #f3ede0;
  font-family: inherit;
  font-size: 0.82rem;
  resize: vertical;
  margin-bottom: 10px;
}
.ov-dec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
@media (min-width: 640px) {
  .ov-dec-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.ov-dec-btn {
  min-height: 54px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid #455270;
  background: #171e30;
  color: #f3ede0;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ov-dec-btn.primary {
  border-color: #34d399;
  background: linear-gradient(135deg, #065f46, #047857);
  color: #ecfdf5;
}
.ov-dec-btn strong { font-size: 0.88rem; }
.ov-dec-btn span { font-size: 0.74rem; color: #dbeafe; }
.ov-dec-btn.primary span { color: #d1fae5; }
.ov-dec-feedback {
  margin-top: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(52, 211, 153, 0.45);
  color: #a7f3d0;
  font-size: 0.8rem;
  font-weight: 700;
}
.ov-hidden { display: none !important; }
"""


def _extract_main_inner(index_html: str) -> str:
    m = _MAIN_RE.search(index_html)
    if not m:
        raise ValueError("Could not extract <main> inner content")
    return m.group(1)


def _prefix_colony_ids(html_fragment: str, js_source: str) -> tuple[str, str]:
    prefixed_html = _ID_ATTR_RE.sub(lambda m: f'id="cc_{m.group(1)}"', html_fragment)
    prefixed_js = js_source.replace('id="playAgainBtn"', 'id="cc_playAgainBtn"')
    prefixed_js = prefixed_js.replace("document.getElementById(", "_ccEl(")
    helper = "function _ccEl(id) { return document.getElementById('cc_' + id); }\n"
    return prefixed_html, helper + prefixed_js


def validate_consolidated_artifact(html: str) -> None:
    scrubbed = re.sub(r"data:image/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+", "", html)
    lower = scrubbed.lower()
    if "<dialog" in lower:
        raise ValueError("Consolidated artifact contains forbidden <dialog> element (Issue #55).")
    if "position:fixed" in lower or "position: fixed" in lower:
        raise ValueError("Consolidated artifact contains forbidden position:fixed styling (Issue #55).")
    if _VH_UNIT_RE.search(scrubbed):
        raise ValueError("Consolidated artifact contains forbidden vh/dvh/lvh/svh unit.")
    if _ROUND_RECT_RE.search(scrubbed):
        raise ValueError("Consolidated artifact contains forbidden roundRect() call.")
    if "http://" in lower or "https://" in lower:
        raise ValueError("Consolidated artifact contains external http(s) URL reference.")

    # Verify zero duplicate static IDs in actual HTML markup (outside <script> blocks)
    markup_only = re.sub(r"<script\b[^>]*>[\s\S]*?</script>", "", html, flags=re.IGNORECASE)
    markup_only = re.sub(r"<style\b[^>]*>[\s\S]*?</style>", "", markup_only, flags=re.IGNORECASE)
    ids = _ID_ATTR_RE.findall(markup_only)
    dupes = [k for k, v in Counter(ids).items() if v > 1]
    if dupes:
        raise ValueError(f"Consolidated artifact contains duplicate HTML IDs: {dupes}")

    for action_id in ("approve_and_ship", "request_revisions"):
        if f'data-lifeos-decision="{action_id}"' not in html:
            raise ValueError(f"Consolidated artifact missing required decision button: {action_id}")


def _pretty_token_label(key: str) -> str:
    cleaned = re.sub(r"^(?:rune|foe|ui)_", "", key)
    special = {
        "sky_shield": "Sky-Shield",
        "rail_lance": "Rail-Lance",
        "swarm_relay": "Swarm-Relay",
        "ward_heart": "Ward Heart",
        "trial_swords": "Trial Crest",
        "enderdragon": "Enderdragon",
    }
    if cleaned in special:
        return special[cleaned]
    return cleaned.replace("_", " ").title()


def build_consolidated_artifact(cc_dir: Path = CC_DIR, rc_dir: Path = RC_DIR) -> str:
    cc_index = (cc_dir / "index.html").read_text(encoding="utf-8")
    rc_index = (rc_dir / "index.html").read_text(encoding="utf-8")
    cc_css = (cc_dir / "styles.css").read_text(encoding="utf-8")
    rc_css = (rc_dir / "styles.css").read_text(encoding="utf-8")

    # Strip standalone html/body backgrounds so wrapper controls page ground cleanly
    cc_css_clean = re.sub(r"html,\s*body\s*\{[^}]*\}", "", cc_css, count=1)
    rc_css_clean = re.sub(r"html,\s*body\s*\{[^}]*\}", "", rc_css, count=1)

    cc_assets = load_colony_assets_map(cc_dir)
    rc_assets = load_runecaster_assets_map(rc_dir)

    cc_body = _BACK_LINK_RE.sub(
        '<span class="cc-preview-pill">Illustrated War-Table · Colony Command (#113)</span>',
        _extract_main_inner(cc_index),
    )
    rc_body = _BACK_LINK_RE.sub(
        '<span class="rc-preview-pill">Illustrated Altar · Runecaster (#113)</span>',
        _extract_main_inner(rc_index),
    )

    cc_js_raw = "\n\n".join(
        _strip_es_module_syntax((cc_dir / name).read_text(encoding="utf-8"))
        for name in (
            "canon_data.js",
            "engine.js",
            "colony_assets.js",
            "colony_fx.js",
            "colony_map.js",
            "main.js",
        )
    )
    cc_body, cc_js = _prefix_colony_ids(cc_body, cc_js_raw)

    rc_js = "\n\n".join(
        _strip_es_module_syntax((rc_dir / name).read_text(encoding="utf-8"))
        for name in (
            "runes_data.js",
            "runecaster_assets.js",
            "recognizer.js",
            "engine.js",
            "sfx.js",
            "pad.js",
            "main.js",
        )
    )

    cc_tiles = "".join(
        f'<div class="ov-token-tile"><img data-ov-src="cc:{k}" alt="{_pretty_token_label(k)}" draggable="false" /><span>{_pretty_token_label(k)}</span></div>'
        for k in CC_ASSET_KEYS
    )
    rc_tiles = "".join(
        f'<div class="ov-token-tile"><img data-ov-src="rc:{k}" alt="{_pretty_token_label(k)}" draggable="false" /><span>{_pretty_token_label(k)}</span></div>'
        for k in RC_ASSET_KEYS
    )

    assets_js = (
        f"window.__CC_ASSETS__ = {json.dumps(cc_assets)};\n"
        f"window.__RC_ASSETS__ = {json.dumps(rc_assets)};\n"
    )
    cc_bundle = "(function () {\n'use strict';\n\n" + cc_js + "\n})();\n"
    rc_bundle = "(function () {\n'use strict';\n\n" + rc_js + "\n})();\n"

    shell_js = """
(function () {
  document.querySelectorAll('img[data-ov-src]').forEach(function (img) {
    var spec = img.getAttribute('data-ov-src') || '';
    var parts = spec.split(':');
    if (parts.length !== 2) return;
    var map = parts[0] === 'cc' ? window.__CC_ASSETS__ : window.__RC_ASSETS__;
    if (map && typeof map[parts[1]] === 'string') {
      img.setAttribute('src', map[parts[1]]);
    }
  });
  var tabs = document.querySelectorAll('[data-ov-tab]');
  var panels = {
    colony: document.getElementById('panel-colony'),
    runecaster: document.getElementById('panel-runecaster'),
    gallery: document.getElementById('panel-gallery'),
  };
  function activate(key) {
    tabs.forEach(function (btn) {
      var active = btn.getAttribute('data-ov-tab') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.keys(panels).forEach(function (k) {
      if (panels[k]) panels[k].hidden = (k !== key);
    });
    if (key === 'runecaster') {
      try { window.dispatchEvent(new Event('resize')); } catch (_err) {}
    }
  }
  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activate(btn.getAttribute('data-ov-tab'));
    });
  });

  var noteEl = document.getElementById('reviewNotes');
  var fbEl = document.getElementById('decFeedback');
  document.querySelectorAll('[data-lifeos-decision]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var actionId = btn.getAttribute('data-lifeos-decision');
      var label = btn.getAttribute('data-lifeos-label') || actionId;
      var note = noteEl ? noteEl.value.trim() : '';
      if (fbEl) {
        fbEl.classList.remove('ov-hidden');
        fbEl.textContent = 'Selected: ' + label + (note ? ' · Note recorded' : '');
      }
      if (window.LifeOSArtifact && typeof window.LifeOSArtifact.submitDecision === 'function') {
        try {
          window.LifeOSArtifact.submitDecision({
            action_id: actionId,
            label: label,
            note: note,
            payload: {
              issue: 113,
              run_id: 'run-31329f21',
              games: ['colony-command', 'runecaster'],
            },
          });
        } catch (_err) {
          // Non-fatal outside LifeOS WebView host
        }
      }
    });
  });
})();
"""

    full_js = (assets_js + cc_bundle + rc_bundle + shell_js).replace("</script", "<\\/script")

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Interactive Library (#113): Public Minigames Nano Banana Overhaul</title>
  <style>
html, body {{
  margin: 0;
  padding: 0;
  background: radial-gradient(circle at 18% 0%, rgba(217, 177, 95, 0.1), transparent 45%),
              radial-gradient(circle at 86% 8%, rgba(56, 224, 208, 0.08), transparent 42%),
              #090c14;
  color: #f3ede0;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.4;
  overflow-x: hidden;
}}
{cc_css_clean}
{rc_css_clean}
{SHELL_CSS}
  </style>
</head>
<body>
  <div class="ov-wrap">
    <header class="ov-header">
      <div class="ov-header-top">
        <h1 class="ov-title">Interactive Library (#113) — Nano Banana Minigame Overhaul</h1>
        <span class="ov-badge">review_only · 2 Boards · 32 Medallions</span>
      </div>
      <p class="ov-subtitle">Both public companion minigames on <code>main</code> upgraded to the Illustrated War-Table standard with bespoke Nano Banana boards, circular WebP medallions, atmospheric canvas FX, and tactile feedback.</p>
      <details class="ov-audit">
        <summary>Public Minigame Audit Across imanoliri/Interactive-Library (origin/main @ 781be69)</summary>
        <table class="ov-audit-table">
          <thead>
            <tr><th>Book / Module</th><th>Status</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Settlers of Planet XXXXX</strong> — Colony Command</td><td>Overhauled</td><td>Replaced schematic SVG + emojis with 1248×832 basalt basin War-Table, 12 circular WebP medallions, live Harvester beam, Sky-Shield dome, 0.47 Hz ripples, Swarm drones &amp; 38° Rail-Lance flash.</td></tr>
            <tr><td><strong>The Paths of Magic</strong> — Runecaster</td><td>Overhauled</td><td>Replaced flat gradient pad + emoji/text headers with 1024×1024 obsidian casting altar, 20 circular WebP medallions (7 runes, Grimoire, 10 foe portraits, Heart &amp; Trial crest), orbiting motes, callouts &amp; hidden-tab timer pause.</td></tr>
            <tr><td><strong>Dead City</strong> — Bramford Watch</td><td>Excluded</td><td>Already upgraded to Illustrated War-Table standard in #111 (used as visual reference).</td></tr>
            <tr><td><strong>Valley of Dragons I–VI</strong></td><td>No companion game</td><td>No <code>game/</code> slot exists on <code>origin/main</code> (legacy auto-copied <code>contents/</code> utilities only).</td></tr>
            <tr><td><strong>The Patrician / The Patrician II</strong></td><td>Unmerged PRs</td><td>Open PRs #69 and #60 are not merged to <code>main</code> and contain no <code>game/</code> directory.</td></tr>
            <tr><td><strong>Armagedón</strong></td><td>Excluded</td><td>Private manuscript — untouched and excluded per policy.</td></tr>
            <tr><td><strong>Legacy <code>scripts/contents/</code> &amp; <code>magic_combat_system.js</code></strong></td><td>Untouched</td><td>Preserved per repo rules (Magic Circle 10-node combat contract unchanged).</td></tr>
          </tbody>
        </table>
      </details>
    </header>

    <nav class="ov-tabs" role="tablist" aria-label="Overhaul preview tabs">
      <button type="button" class="ov-tab is-active" role="tab" aria-selected="true" data-ov-tab="colony">1. Colony Command (Five-X)</button>
      <button type="button" class="ov-tab" role="tab" aria-selected="false" data-ov-tab="runecaster">2. Runecaster (Paths of Magic)</button>
      <button type="button" class="ov-tab" role="tab" aria-selected="false" data-ov-tab="gallery">3. Art Plates &amp; 32 Medallions</button>
    </nav>

    <section id="panel-colony" class="ov-panel" role="tabpanel" aria-label="Colony Command preview">
      <div class="cc-shell" style="padding:0;">
{cc_body}
      </div>
    </section>

    <section id="panel-runecaster" class="ov-panel" role="tabpanel" aria-label="Runecaster preview" hidden>
      <div class="rc-shell" style="padding:0;">
{rc_body}
      </div>
    </section>

    <section id="panel-gallery" class="ov-panel" role="tabpanel" aria-label="Nano Banana Art Gallery" hidden>
      <div class="ov-gallery-card">
        <h2>Bespoke Nano Banana Art Plates &amp; Sliced Medallions</h2>
        <div class="ov-boards-grid">
          <figure class="ov-board-box" style="margin:0;">
            <img data-ov-src="cc:map" alt="Planet Five-X tactical basin board" draggable="false" />
            <figcaption class="ov-board-cap"><strong>Colony Command</strong> — <code>colony_map.jpg</code> (1248×832 JPEG, 218 KB)</figcaption>
          </figure>
          <figure class="ov-board-box" style="margin:0;">
            <img data-ov-src="rc:altar" alt="Obsidian elemental rune-casting altar" draggable="false" />
            <figcaption class="ov-board-cap"><strong>Runecaster</strong> — <code>runecaster_altar.jpg</code> (1024×1024 JPEG, 193 KB)</figcaption>
          </figure>
        </div>
        <h3>Colony Command — 12 Circular WebP Medallions (192×192)</h3>
        <div class="ov-token-grid">{cc_tiles}</div>
        <h3>Runecaster — 20 Circular WebP Medallions (192×192)</h3>
        <div class="ov-token-grid">{rc_tiles}</div>
      </div>
    </section>

    <section class="ov-decision-card" aria-label="Owner review decision">
      <h2>Owner Review Decision — Interactive Library (#113)</h2>
      <p>Play both upgraded minigames across tabs above and inspect the 34 art assets in Tab 3. Add optional notes before approving or requesting revisions.</p>
      <textarea id="reviewNotes" class="ov-notes" placeholder="Optional feedback on pin alignment, altar contrast, gameplay feel, or next books to upgrade..."></textarea>
      <div class="ov-dec-grid">
        <button type="button" class="ov-dec-btn primary"
          data-lifeos-decision="approve_and_ship"
          data-lifeos-label="Approve &amp; Ship (#113 Public Minigames Overhaul)">
          <strong>Approve &amp; Ship</strong>
          <span>Open PR, merge, and ship both Nano Banana overhauls to main.</span>
        </button>
        <button type="button" class="ov-dec-btn"
          data-lifeos-decision="request_revisions"
          data-lifeos-label="Request Revisions (#113)">
          <strong>Request Revisions</strong>
          <span>Keep branch review_only and iterate per your notes above.</span>
        </button>
      </div>
      <div id="decFeedback" class="ov-dec-feedback ov-hidden" role="status" aria-live="polite"></div>
    </section>
  </div>
  <script>
{full_js}
  </script>
</body>
</html>
"""
    validate_consolidated_artifact(html)
    return html


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args(argv)

    html = build_consolidated_artifact()
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(html, encoding="utf-8")
    print(f"Built consolidated #113 preview artifact: {args.out} ({len(html)} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
