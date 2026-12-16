import os
import re
import shutil
from scripts.interactive_book_from_html import (
    generate_interactive_book_from_html,
    generate_interactive_book_from_markdown,
)
from scripts.generate_manifest import generate as generate_manifest


PASSAGE_MARKER_RE = re.compile(r"^##\s+Passage:\s*", re.IGNORECASE | re.MULTILINE)
IGNORED_MD_NAMES = {"readme.md", "contents_reference.md"}


def is_passage_markdown(filepath: str) -> bool:
    name = os.path.basename(filepath).lower()
    if name in IGNORED_MD_NAMES:
        return False
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            head = f.read(65536)
    except OSError:
        return False
    return bool(PASSAGE_MARKER_RE.search(head))


def first_non_index_html(p):
    for f in sorted(os.listdir(p)):
        if (
            f.lower().endswith(".html")
            and f.lower() != "index.html"
            and os.path.isfile(os.path.join(p, f))
        ):
            return f
    return None


def find_book_source(bookdir: str):
    for f in sorted(os.listdir(bookdir)):
        full = os.path.join(bookdir, f)
        if f.lower().endswith(".md") and os.path.isfile(full) and is_passage_markdown(full):
            return ("markdown", f)
    html = first_non_index_html(bookdir)
    if html:
        return ("html", html)
    return None


TEMPLATE_CONTENTS = "scripts/contents"


def generate_all_books_from_html(booksdir: str = "books"):

    for bookdir, dirs, files in os.walk(booksdir):
        bookdir = bookdir.replace("\\", "/")
        source = find_book_source(bookdir)
        if not source:
            print(f"skip: {bookdir} -> no book found")
            continue
        source_kind, source_name = source
        print(f"build ({source_kind}): {bookdir} -> {source_name}")

        # Check for zip files
        for f in files:
            if f.lower().endswith(".zip"):
                print(f"WARNING: Zip file found in {bookdir}: {f}. It should probably be deleted.")

        # Check for cover and song
        if "cover.jpg" not in files:
            print(f"WARNING: No cover.jpg found in {bookdir}. Book will have no cover.")
        if "poem.html" not in files:
            print(f"WARNING: No poem.html found in {bookdir}. Book will have no poem.")
        if "song.mp3" not in files:
            print(f"WARNING: No song.mp3 found in {bookdir}. Book will have no song.")

        # Ensure contents directory exists and is up to date
        target_contents = os.path.join(bookdir, "contents")
        if os.path.exists(TEMPLATE_CONTENTS):
            try:
                shutil.copytree(TEMPLATE_CONTENTS, target_contents, dirs_exist_ok=True)
                print(f"Synced contents from {TEMPLATE_CONTENTS} to {bookdir}")
            except Exception as e:
                print(f"Error copying contents: {e}")
        else:
            print(f"WARNING: No {TEMPLATE_CONTENTS} directory found. Standalone mini-games will be missing.")

        if source_kind == "markdown":
            generate_interactive_book_from_markdown(bookdir, f"{bookdir}/{source_name}")
        else:
            generate_interactive_book_from_html(bookdir, f"{bookdir}/{source_name}")
        shutil.copy("scripts/interactive_book.css", bookdir)
        shutil.copy("scripts/interactive_book.js", bookdir)
        shutil.copy("scripts/magic_combat_system.css", bookdir)
        shutil.copy("scripts/magic_combat_system.js", bookdir)
        shutil.copy("scripts/reader_review.css", bookdir)
        shutil.copy("scripts/reader_review.js", bookdir)
        dirs[:] = []

    generate_manifest()


if __name__ == "__main__":
    generate_all_books_from_html()
