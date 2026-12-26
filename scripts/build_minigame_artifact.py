#!/usr/bin/env python3
"""Bundle Settlers of Planet XXXXX: Colony Command into a single standalone,
offline, Issue-#55-safe interactive HTML artifact for LifeOS chat preview.

Rules enforced before writing output:
  - ZERO <dialog> elements
  - ZERO position: fixed / position:fixed
  - ZERO http:// or https:// external URLs
  - Includes all 3 owner decision buttons (data-lifeos-decision)
"""

from __future__ import annotations

import argparse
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

DECISION_CSS = """
/* In-flow Owner Review & Decision Card (Issue-#55-safe) */
.cc-decision-card {
  background: linear-gradient(135deg, #101933, #172342);
  border: 1px solid #355084;
  border-radius: 14px;
  padding: 14px;
  margin-top: 2px;
}
.cc-decision-card h2 {
  margin: 0 0 4px;
  font-size: 0.96rem;
  color: #f8fafc;
}
.cc-decision-card p {
  margin: 0 0 8px;
  font-size: 0.8rem;
  color: #b7c9ee;
}
.cc-note-box {
  width: 100%;
  min-height: 58px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid #334a78;
  background: #0b1224;
  color: #e6eefc;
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
  min-height: 62px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #334a78;
  background: #13203d;
  color: #e6eefc;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.cc-dec-btn.primary {
  border-color: #22d3ee;
  background: linear-gradient(135deg, #0e4a5f, #135d73);
  color: #ecfeff;
}
.cc-dec-btn:hover {
  border-color: #67e8f9;
}
.cc-dec-btn strong {
  font-size: 0.84rem;
}
.cc-dec-btn span {
  font-size: 0.74rem;
  color: #cbd5e1;
}
.cc-dec-feedback {
  margin-top: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #6ee7b7;
  min-height: 1.2em;
}
"""

DECISION_HTML = """
    <section class="cc-decision-card" aria-label="Owner review and decision">
      <h2>Owner Playtest Decision — Settlers of Planet XXXXX (#58)</h2>
      <p>Play a few turns above (try unlocking breakthrough tech or firing the 38° Rail-Lance), then choose how to proceed. Draft PR stays held until you approve.</p>
      <textarea id="ownerNote" class="cc-note-box" placeholder="Optional note: gameplay balance, controls, difficulty, or next book to add a mini-game to..."></textarea>
      <div class="cc-dec-grid">
        <button type="button" class="cc-dec-btn primary"
          data-lifeos-decision="approve_game_for_book"
          data-lifeos-label="Approve Mini-Game for Settlers of Planet XXXXX (Recommended)"
          data-lifeos-note="">
          <strong>Approve Game for Book</strong>
          <span>Keep Colony Command attached to Settlers of Planet XXXXX and clear it to ship with PR #57.</span>
        </button>
        <button type="button" class="cc-dec-btn"
          data-lifeos-decision="request_gameplay_tweaks"
          data-lifeos-label="Request Gameplay / Balance Tweaks"
          data-lifeos-note="">
          <strong>Request Gameplay Tweaks</strong>
          <span>Adjust difficulty pacing, controls, visuals, or canon mechanics per your note above.</span>
        </button>
        <button type="button" class="cc-dec-btn"
          data-lifeos-decision="expand_to_other_books"
          data-lifeos-label="Approve &amp; Expand Companion Mini-Games to Other Books"
          data-lifeos-note="">
          <strong>Expand to Other Books</strong>
          <span>Approve this reusable game-slot pattern and queue companion mini-games for additional books.</span>
        </button>
      </div>
      <div id="decFeedback" class="cc-dec-feedback" role="status" aria-live="polite"></div>
    </section>
"""

DECISION_JS = """
(function () {
  const noteEl = document.getElementById('ownerNote');
  const decBtns = document.querySelectorAll('[data-lifeos-decision]');
  const fb = document.getElementById('decFeedback');
  if (noteEl) {
    noteEl.addEventListener('input', () => {
      const val = noteEl.value.trim();
      decBtns.forEach((b) => b.setAttribute('data-lifeos-note', val));
    });
  }
  decBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lbl = btn.getAttribute('data-lifeos-label') || 'Decision';
      const note = noteEl ? noteEl.value.trim() : '';
      if (fb) {
        fb.textContent = 'Selected: ' + lbl + (note ? ' — Note: "' + note + '"' : '');
      }
      if (window.LifeOSArtifact && typeof window.LifeOSArtifact.submitDecision === 'function') {
        try {
          window.LifeOSArtifact.submitDecision({
            action_id: btn.getAttribute('data-lifeos-decision'),
            label: lbl,
            note,
            payload: { book: 'Settlers_of_Planet_XXXXX', game_id: 'colony-command' },
          });
        } catch (_err) {
          // Host bridge handles data-lifeos-decision clicks natively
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


def validate_issue_55_safe(html: str) -> None:
    lower = html.lower()
    if "<dialog" in lower:
        raise ValueError("Artifact contains forbidden <dialog> element (Issue #55).")
    if "position:fixed" in lower or "position: fixed" in lower:
        raise ValueError("Artifact contains forbidden position:fixed styling (Issue #55).")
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
    js_parts = [
        _strip_es_module_syntax((game_dir / name).read_text(encoding="utf-8"))
        for name in ("canon_data.js", "engine.js", "colony_map.js", "main.js")
    ]
    bundled_js = "(function () {\n'use strict';\n\n" + "\n\n".join(js_parts) + "\n})();\n" + DECISION_JS
    bundled_js = bundled_js.replace("</script", "<\\/script")

    out = _STYLESHEET_RE.sub(lambda _: f"<style>\n{css}\n{DECISION_CSS}\n</style>", index_html)
    out = _BACK_LINK_RE.sub(
        '<span class="cc-preview-pill">Companion Preview · Settlers of Planet XXXXX (#58)</span>',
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
