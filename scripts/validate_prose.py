#!/usr/bin/env python3
"""Validate prose paragraph rhythm across Interactive Library manuscripts.

Catches choppy AI-style single-sentence narrative paragraph runs before books ship.
Baseline across published books (VoD I-IV, Paths of Magic): 3-8% single-sentence
narrative paragraphs, 0 runs of 3+ consecutive single-sentence narrative paragraphs.
"""

from __future__ import annotations

import argparse
import glob
import re
import sys
from pathlib import Path
from bs4 import BeautifulSoup

MAX_CONSECUTIVE_SINGLE_SENTENCE_NARR = 2
MAX_SINGLE_SENTENCE_NARR_RATIO = 0.25

_QUOTE_CHARS = ('"', "\u201c", "\u201d")
_SENT_SPLIT_RE = re.compile(r'[.!?]+["\u201d\'\u2019]?(?:\s+|$)')


def has_dialogue(text: str) -> bool:
    return any(ch in text for ch in _QUOTE_CHARS)


def sentence_count(text: str) -> int:
    parts = [s.strip() for s in _SENT_SPLIT_RE.split(text.strip()) if s.strip()]
    return len(parts)


def check_paragraphs(
    paragraphs: list[str],
    *,
    max_run_allowed: int = MAX_CONSECUTIVE_SINGLE_SENTENCE_NARR,
    max_ratio_allowed: float = MAX_SINGLE_SENTENCE_NARR_RATIO,
) -> tuple[list[str], dict]:
    """Audit a sequence of text paragraphs (excluding headings/images).

    Returns (errors, stats).
    """
    narr_total = 0
    narr_single = 0
    run = 0
    max_run = 0
    runs_over = 0
    run_samples: list[str] = []
    cur_run_texts: list[str] = []

    for text in paragraphs:
        t = text.strip()
        if not t:
            continue
        if has_dialogue(t):
            if run > max_run_allowed:
                runs_over += 1
                run_samples.append(" / ".join(cur_run_texts[:3]))
            run = 0
            cur_run_texts = []
            continue
        narr_total += 1
        if sentence_count(t) <= 1:
            narr_single += 1
            run += 1
            cur_run_texts.append(t[:70])
            if run > max_run:
                max_run = run
        else:
            if run > max_run_allowed:
                runs_over += 1
                run_samples.append(" / ".join(cur_run_texts[:3]))
            run = 0
            cur_run_texts = []

    if run > max_run_allowed:
        runs_over += 1
        run_samples.append(" / ".join(cur_run_texts[:3]))

    ratio = (narr_single / narr_total) if narr_total else 0.0
    errors: list[str] = []
    if max_run > max_run_allowed:
        sample = f" (e.g. {run_samples[0]!r})" if run_samples else ""
        errors.append(
            f"Found {runs_over} run(s) of >{max_run_allowed} consecutive single-sentence "
            f"narrative paragraphs (max run={max_run}){sample}"
        )
    if narr_total >= 10 and ratio > max_ratio_allowed:
        errors.append(
            f"Single-sentence narrative paragraph ratio {ratio:.1%} exceeds "
            f"{max_ratio_allowed:.0%} ({narr_single}/{narr_total})"
        )
    stats = {
        "paragraphs": len(paragraphs),
        "narrative": narr_total,
        "single_sentence_narrative": narr_single,
        "ratio": ratio,
        "max_run": max_run,
        "runs_over": runs_over,
    }
    return errors, stats


def extract_html_chapter_paragraphs(html_path: Path) -> list[str]:
    soup = BeautifulSoup(html_path.read_text(encoding="utf-8"), "html.parser")
    body = soup.body or soup
    in_chapters = False
    paragraphs: list[str] = []
    for child in body.children:
        name = getattr(child, "name", None)
        if not name:
            continue
        if name == "h1":
            in_chapters = True
            continue
        if not in_chapters:
            continue
        if name == "p" and not child.find(["img", "figure"]):
            txt = child.get_text(" ", strip=True)
            if txt:
                paragraphs.append(txt)
    return paragraphs


def validate_repo(root: Path) -> int:
    book_files: list[Path] = []
    for p in sorted(glob.glob(str(root / "books" / "**" / "*.html"), recursive=True)):
        path = Path(p)
        if path.name in ("index.html", "poem.html") or "/contents/" in path.as_posix() or "/game/" in path.as_posix():
            continue
        book_files.append(path)

    all_errors: list[str] = []
    for path in book_files:
        paras = extract_html_chapter_paragraphs(path)
        if not paras:
            continue
        errs, stats = check_paragraphs(paras)
        rel = path.relative_to(root).as_posix()
        if errs:
            for e in errs:
                all_errors.append(f"{rel}: {e}")
        else:
            print(
                f"OK {rel}: narr={stats['narrative']}, "
                f"single={stats['single_sentence_narrative']} ({stats['ratio']:.1%}), "
                f"max_run={stats['max_run']}"
            )

    if all_errors:
        for err in all_errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1
    print(f"Prose rhythm validation passed: {len(book_files)} books checked.")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate prose paragraph rhythm.")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
    args = parser.parse_args(argv)
    return validate_repo(args.root)


if __name__ == "__main__":
    raise SystemExit(main())
