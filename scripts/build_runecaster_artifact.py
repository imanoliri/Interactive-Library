#!/usr/bin/env python3
"""Bundle The Paths of Magic: Runecaster into a single standalone, offline,
Issue-#55-safe & WebView-safe interactive HTML artifact for LifeOS chat preview.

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
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_GAME_DIR = REPO_ROOT / "books" / "Paths_of_Magic" / "game"
DEFAULT_OUT = Path("/tmp/paths_of_magic_runecaster_artifact.html")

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

DECISION_CSS = """
/* In-flow Owner Playtest Decision Card (Issue-#55-safe) */
.rc-decision-card {
  background: linear-gradient(135deg, #101933, #172342);
  border: 1px solid #355084;
  border-radius: 14px;
  padding: 14px;
  margin-top: 2px;
}
.rc-decision-card h2 {
  margin: 0 0 4px;
  font-size: 0.96rem;
  color: #fff8eb;
}
.rc-decision-card p {
  margin: 0 0 8px;
  font-size: 0.8rem;
  color: #b7c9ee;
}
.rc-note-box {
  width: 100%;
  min-height: 56px;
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
.rc-dec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
@media (min-width: 720px) {
  .rc-dec-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.rc-dec-btn {
  min-height: 60px;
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
.rc-dec-btn.primary {
  border-color: #38bdf8;
  background: linear-gradient(135deg, #0c4a6e, #0284c7);
  color: #f0f9ff;
}
.rc-dec-btn:hover {
  border-color: #7dd3fc;
}
.rc-dec-btn strong {
  font-size: 0.84rem;
}
.rc-dec-btn span {
  font-size: 0.74rem;
  color: #cbd5e1;
}
.rc-dec-feedback {
  margin-top: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #6ee7b7;
  min-height: 1.2em;
}
"""

DECISION_HTML = """
    <section class="rc-decision-card" aria-label="Owner playtest decision">
      <h2>Owner Playtest Feedback — Runecaster (#78)</h2>
      <p>Trace Tide Wave and Flame Spire on rails above, then clear a few Encounter Mode trials (or test the Grimoire &amp; Practice tab). Share feedback below anytime.</p>
      <textarea id="ownerNote" class="rc-note-box" placeholder="Optional note: stroke feel, recognition leniency, timer pacing, or Norse rune ideas..."></textarea>
      <div class="rc-dec-grid">
        <button type="button" class="rc-dec-btn primary"
          data-lifeos-decision="approve_runecaster"
          data-lifeos-label="Approve Runecaster for The Paths of Magic (Recommended)"
          data-lifeos-note="">
          <strong>Approve Runecaster</strong>
          <span>Keep Runecaster attached to The Paths of Magic as shipped on main.</span>
        </button>
        <button type="button" class="rc-dec-btn"
          data-lifeos-decision="request_runecaster_tweaks"
          data-lifeos-label="Request Gameplay / Gesture Tweaks"
          data-lifeos-note="">
          <strong>Request Gesture Tweaks</strong>
          <span>Tune recognition leniency, on-rails visuals, timer pacing, or audio per your note.</span>
        </button>
        <button type="button" class="rc-dec-btn"
          data-lifeos-decision="expand_runecaster_to_norse_books"
          data-lifeos-label="Approve &amp; Reuse Runecaster in Norse / Magic Books"
          data-lifeos-note="">
          <strong>Expand to Norse / Magic Books</strong>
          <span>Queue themed Elder Futhark / spell variants for Valley of Dragons and other books.</span>
        </button>
      </div>
      <div id="decFeedback" class="rc-dec-feedback" role="status" aria-live="polite"></div>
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
            payload: { book: 'Paths_of_Magic', game_id: 'runecaster' },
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


def validate_runecaster_artifact(html: str) -> None:
    lower = html.lower()
    if "<dialog" in lower:
        raise ValueError("Artifact contains forbidden <dialog> element (Issue #55).")
    if "position:fixed" in lower or "position: fixed" in lower:
        raise ValueError("Artifact contains forbidden position:fixed styling (Issue #55).")
    if _VH_UNIT_RE.search(html):
        raise ValueError("Artifact contains forbidden vh/dvh unit (WebView iframe safety).")
    if _ROUND_RECT_RE.search(html):
        raise ValueError("Artifact contains forbidden roundRect() call (WebView safety).")
    if "http://" in lower or "https://" in lower:
        raise ValueError("Artifact contains external http(s) URL reference.")
    for action_id in (
        "approve_runecaster",
        "request_runecaster_tweaks",
        "expand_runecaster_to_norse_books",
    ):
        if f'data-lifeos-decision="{action_id}"' not in html:
            raise ValueError(f"Artifact missing required decision button: {action_id}")


def build_runecaster_artifact(game_dir: Path = DEFAULT_GAME_DIR) -> str:
    index_html = (game_dir / "index.html").read_text(encoding="utf-8")
    css = (game_dir / "styles.css").read_text(encoding="utf-8")
    js_parts = [
        _strip_es_module_syntax((game_dir / name).read_text(encoding="utf-8"))
        for name in ("runes_data.js", "recognizer.js", "engine.js", "sfx.js", "pad.js", "main.js")
    ]
    bundled_js = "(function () {\n'use strict';\n\n" + "\n\n".join(js_parts) + "\n})();\n" + DECISION_JS
    bundled_js = bundled_js.replace("</script", "<\\/script")

    out = _STYLESHEET_RE.sub(lambda _: f"<style>\n{css}\n{DECISION_CSS}\n</style>", index_html)
    out = _BACK_LINK_RE.sub(
        '<span class="rc-preview-pill">Companion Preview · The Paths of Magic (#78)</span>',
        out,
    )
    if "</main>" not in out:
        raise ValueError("Could not locate </main> insertion point in game index.html")
    out = out.replace("</main>", f"{DECISION_HTML}\n  </main>", 1)
    out = _MODULE_SCRIPT_RE.sub(lambda _: f"<script>\n{bundled_js}\n</script>", out)

    validate_runecaster_artifact(out)
    return out


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--game-dir", type=Path, default=DEFAULT_GAME_DIR)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args(argv)

    html = build_runecaster_artifact(args.game_dir)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(html, encoding="utf-8")
    print(f"Built Issue-#55-safe Runecaster artifact: {args.out} ({len(html)} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
