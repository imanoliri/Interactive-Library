# Publishing & KDP Release Tracking

This directory holds the **text-only** Amazon KDP release log and dry-run candidate reports maintained by the **Publisher (`publisher`)** role (`.agents/skills/kdp-publishing-readiness/SKILL.md`).

- **Generated binaries stay out of Git:** `.epub`, `.pdf`, and `.zip` release bundles are written strictly to gitignored `dist/kdp/` via `scripts/kdp_publisher.py package`.
- **Independent editions:** Each book tracks its static `web_edition` version separately from `kindle-ebook` and `paperback-print` editions.
- **Edition lifecycle:** `candidate` → `proofed` → `ready_for_owner` → `published` (verified live only — `scripts/kdp_publisher.py validate-log` rejects any `published` status missing `verified_at`, `asin_or_isbn`, and `live_url`).

## Key Files
- `release-log.json` — Authoritative catalog log of all books, independent web versions, KDP edition statuses, blockers, and revision history (`interactive-library-release-log/v1`).
- `candidates/<book-id>/<edition>/v<version>/` — Committed text-only dry-run reports (`package-manifest.json`, `metadata.json`, `release-checklist.md`) reproducing the exact SHA-256 of the corresponding archive in `dist/kdp/`.

## Common Commands
```bash
python3 scripts/kdp_publisher.py audit
python3 scripts/kdp_publisher.py validate-log
python3 scripts/kdp_publisher.py package \
  --book books/Valley_of_Dragons/Land_of_Chivalry \
  --edition kindle-ebook --version 0.1.0-rc.1 \
  --web-version web-1.0.0 --build-timestamp 2026-12-25T00:00:00Z \
  --out-dir dist/kdp \
  --report-dir publishing/candidates/land-of-chivalry/kindle-ebook/v0.1.0-rc.1
python3 scripts/kdp_publisher.py record-revision \
  --book-id land-of-chivalry --edition kindle-ebook \
  --version 0.1.0-rc.2 --status proofed \
  --note "Add titled 1600x2560 KDP cover and complete Kindle Previewer check"
```
