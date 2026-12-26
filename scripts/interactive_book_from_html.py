import html
import json
import os
import re
import string


from bs4 import BeautifulSoup
from collections import Counter
from jinja2 import Template
from pathlib import Path
from PIL import Image

from scripts.interactive_book_words_to_ignore import function_words, particles_to_ignore
from scripts.combat_templates import COMBAT_TEMPLATES
from scripts.book_template import INTERACTIVE_BOOK_TEMPLATE, CONTENTS_PAGE_TEMPLATE
from scripts.mini_game_slot import resolve_book_mini_game
from scripts.passage_markdown import (
    build_story_beats,
    parse_passage_markdown,
    render_passage_book_html,
)


# Read the HTML content
def read_html_book(html_file_path: str):
    with open(html_file_path, "r", encoding="utf-8") as file:
        return file.read()


def extract_media(html_content):

    soup = BeautifulSoup(html_content, "html.parser")

    media_list = []
    for element in soup.find_all(["img", "audio", "video"]):
        src = element.get("src")
        if src:
            media_list.append({"type": element.name, "src": src})

    return media_list


def extract_images(html_content):

    soup = BeautifulSoup(html_content, "html.parser")

    image_list = []
    for img in soup.find_all("img"):
        src = img.get("src")
        if src:
            suffix = ".png"
            if src.endswith(suffix):
                src = f"{src[:-len(suffix)]}.jpg"
            image_list.append(src)
    return image_list


def images_png_to_jpg(directory):
    if not os.path.isdir(directory):
        return

    for filename in os.listdir(directory):
        if filename.lower().endswith(".png"):

            png_path = os.path.join(directory, filename)
            with Image.open(png_path) as img:
                white_background = Image.new("RGB", img.size, (255, 255, 255))

                img = img.convert("RGBA")
                white_background.paste(img, mask=img.split()[3])

                jpg_filename = os.path.splitext(filename)[0] + ".jpg"
                jpg_path = os.path.join(directory, jpg_filename)

                white_background.save(jpg_path, "JPEG")
                os.remove(png_path)

            print(f"Converted {filename} to {jpg_filename}")


def extract_word_count(html_content):

    soup = BeautifulSoup(html_content, "html.parser")

    text = ""  # Just aggregate all words in a single str, separated by a space
    for paragraph in soup.find_all(["p", "h1", "h2"]):
        text += paragraph.get_text() + " "
    if soup.title:
        text += soup.title.get_text() + " "

    text = re.sub(r"[^\x00-\x7F]+", "", text)  # Remove non ASCII characters

    for particle in particles_to_ignore:
        text = text.replace(particle, "")

    text = text.lower().translate(
        str.maketrans("", "", string.punctuation)
    )  # lowercase and remove punctuation sign
    text = re.sub(
        r"\b(\w+?)s\b(?=.*\b\1\b)", r"\1", text
    )  # Use re.sub to replace the plural form with the singular form
    text = re.sub(
        r"\s+", " ", text
    ).strip()  # Remove extra spaces left behind and return the cleaned string

    return filter_and_sort_word_count(Counter(text.split()))


def filter_and_sort_word_count(
    word_count, min_word_count: int = 5, max_words: int = 60
):
    word_count = {
        word: count
        for word, count in word_count.items()
        if word.lower() not in function_words
    }

    word_count = {
        word: count for word, count in word_count.items() if count >= min_word_count
    }

    word_count = dict(list(word_count.items())[:max_words])

    return dict(sorted(word_count.items(), key=lambda item: item[1], reverse=True))


def extract_paragraph_texts(html_content):
    return [
        p.get_text()
        for p in BeautifulSoup(html_content, "html.parser").find_all("p")
        if p.get_text() != ""
    ]


# Parse the HTML into tabs
def parse_html_book(html_content, bookdir: str = ""):

    soup = BeautifulSoup(html_content, "html.parser")

    chapters = []
    tab_names = []
    current_chapter = []
    default_intro_tab_name = "Intro"
    last_text = None
    last_image = None
    last_name = None

    for element in soup.find_all(["h1", "h2", "img", "p", "ol"]):

        if element.name in ["h1", "h2"]:
            if current_chapter:
                chapters.append(current_chapter)
                if not tab_names:
                    tab_names.append(default_intro_tab_name)
            current_chapter = []  # [str(element)]
            tab_name = element.get_text(strip=True)
            if tab_name:
                tab_names.append(tab_name)
            last_text = element.get_text(strip=True)  # Update last_text
            last_name = element.name

        elif element.name == "img":
            element.attrs.pop("style", None)  # Remove the style from any images
            img_src = str(element.get("src") or "").strip()
            if not img_src:
                continue
            png_suffix = ".png"
            norm_src = f"{img_src[:-len(png_suffix)]}.jpg" if img_src.endswith(png_suffix) else img_src
            if norm_src != last_image:  # Check for image duplication
                if last_name != "img":
                    current_chapter.append("<br>")
                asset_missing = bool(
                    bookdir
                    and not norm_src.startswith(("http://", "https://", "data:"))
                    and not os.path.isfile(os.path.join(bookdir, norm_src))
                )
                if asset_missing:
                    alt_text = str(element.get("alt") or "").strip()
                    esc_src = html.escape(norm_src, quote=True)
                    esc_alt = html.escape(alt_text or "Scene illustration not generated yet.", quote=True)
                    current_chapter.append(
                        f'<figure class="wip-scene-card" data-asset-src="{esc_src}" '
                        f'data-asset-status="pending" data-scene-alt="{esc_alt}">'
                        f'<div class="wip-scene-head">'
                        f'<span class="wip-scene-badge">Illustration pending</span>'
                        f'<code class="wip-scene-file">{esc_src}</code>'
                        f'</div>'
                        f'<figcaption class="wip-scene-alt">{esc_alt}</figcaption>'
                        f'</figure>'
                    )
                else:
                    element["src"] = norm_src
                    element["data-asset-src"] = norm_src
                    current_chapter.append(str(element))
                last_name = element.name
                last_image = norm_src
        else:
            text_content = element.get_text(strip=True)
            if text_content and text_content != last_text:  # Check for text duplication
                if last_name == "img":
                    current_chapter.append("<br>")
                current_chapter.append(str(element))
                last_name = element.name
                last_text = text_content

    if current_chapter:
        chapters.append(current_chapter)

    # Return chapters as a list of HTML strings and tab names
    return ["".join(chapter) for chapter in chapters], tab_names


def get_chapters_to_json(chapters, tab_names):
    return dict(zip(tab_names[1:], chapters[1:]))


def add_content_tab(chapters, tab_names, content_dir, mini_game=None):
    chapters.append(generate_contents_page(get_content_links(content_dir), mini_game=mini_game))
    tab_names.append("Contents")
    return chapters, tab_names


def get_content_links(base_path):
    content_rel_dir = base_path.split("/")[-1]
    return [
        f"{content_rel_dir}/{content_name}/{content_name}.html"
        for content_name in os.listdir(base_path)
        if os.path.isfile(f"{base_path}/{content_name}/{content_name}.html")
    ]


def generate_contents_page(content_links, mini_game=None):
    def snake_to_camel_with_spaces(snake_str):
        words = snake_str.split("_")
        camel_case_str = " ".join(word.capitalize() for word in words)
        return camel_case_str

    def get_name_from_file_path(fp):
        return snake_to_camel_with_spaces(fp.split("/")[-1].split(".")[0])

    items = []
    if mini_game and mini_game.get("entry"):
        esc_entry = html.escape(mini_game["entry"], quote=True)
        esc_title = html.escape(mini_game.get("title") or "Companion Mini-Game")
        items.append(
            f"<button class=\"companion-game-card\" onclick=\"window.location.href='{esc_entry}'\">"
            f"🎮 Play Mini-Game: {esc_title}</button>"
        )
    for content in content_links:
        items.append(
            f"<button onclick=\"window.location.href='{content}'\">{get_name_from_file_path(content)}</button>"
        )
    button_html = "\n\t\t\t\t".join(items)

    return CONTENTS_PAGE_TEMPLATE.replace("{buttons}", button_html)


def generate_static_html(
    chapters,
    tab_names,
    title,
    *,
    book_slug: str = "",
    has_song: bool = True,
    has_poem: bool = True,
    has_cover: bool = True,
    has_story_beats: bool = False,
    story_beats_json: str = "",
    mini_game: dict | None = None,
):
    template = Template(INTERACTIVE_BOOK_TEMPLATE)
    return template.render(
        chapters=chapters,
        tab_names=tab_names,
        title=title.replace("_", " "),
        combat_templates=COMBAT_TEMPLATES,
        book_slug=book_slug,
        has_song=has_song,
        has_poem=has_poem,
        has_cover=has_cover,
        has_story_beats=has_story_beats,
        story_beats_json=story_beats_json,
        mini_game=mini_game,
    )


def save_to_json(data, filepath):
    with open(filepath, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=4)


def load_from_json(filepath):
    with open(filepath) as f:
        return json.load(f)


def save_html(data, filepath):
    with open(filepath, "w", encoding="utf-8") as file:
        file.write(data)


def save_html_to_content(data, contents_dir, name):
    filepath = f"{contents_dir}/{name}/{name}.html"
    Path(filepath).parent.mkdir(parents=True, exist_ok=True)
    save_html(data, filepath)


def load_story_beats(bookdir: str):
    if not bookdir:
        return None
    beats_path = os.path.join(bookdir, "story_beats.json")
    if not os.path.isfile(beats_path):
        return None
    with open(beats_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, dict) or not isinstance(data.get("plates"), list):
        raise ValueError(
            f"Invalid story_beats.json in {bookdir}: expected object with 'plates' list"
        )
    return data


def _derive_book_slug(bookdir: str) -> str:
    norm = str(bookdir or "").replace("\\", "/").strip("/")
    if norm.startswith("books/"):
        return norm[len("books/"):]
    if "/books/" in norm:
        return norm.split("/books/", 1)[1]
    return Path(norm).name


def _compile_html_content(bookdir: str, title: str, html_book: str):

    contents_dir = f"{bookdir}/contents"
    images_dir = f"{bookdir}/images"
    output_file_path = f"{bookdir}/index.html"

    save_to_json(extract_media(html_book), f"{bookdir}/interactive_book_media.json")
    save_to_json(extract_images(html_book), f"{bookdir}/interactive_book_images.json")
    images_png_to_jpg(images_dir)
    save_to_json(
        extract_word_count(html_book), f"{bookdir}/interactive_book_word_count.json"
    )
    save_to_json(
        extract_paragraph_texts(html_book),
        f"{bookdir}/interactive_book_parapragh_texts.json",
    )

    # Generate html interactive book
    mini_game = resolve_book_mini_game(bookdir)
    chapters, tab_names = parse_html_book(html_book, bookdir=bookdir)
    save_to_json(
        get_chapters_to_json(chapters, tab_names), f"{bookdir}/story_by_chapters.json"
    )
    chapters, tab_names = add_content_tab(chapters, tab_names, contents_dir, mini_game=mini_game)
    story_beats = load_story_beats(bookdir)
    story_beats_json = (
        json.dumps(story_beats, ensure_ascii=False).replace("</", "<\\/")
        if story_beats is not None
        else ""
    )
    interactive_book = generate_static_html(
        chapters,
        tab_names,
        title,
        book_slug=_derive_book_slug(bookdir),
        has_song=os.path.isfile(f"{bookdir}/song.mp3"),
        has_poem=os.path.isfile(f"{bookdir}/poem.html"),
        has_cover=os.path.isfile(f"{bookdir}/cover.jpg"),
        has_story_beats=(story_beats is not None),
        story_beats_json=story_beats_json,
        mini_game=mini_game,
    )

    # Save book locally
    save_html(interactive_book, output_file_path)


def generate_interactive_book_from_html(bookdir: str, html_file_path: str):
    title = html_file_path.split("/")[-1].split(".")[0]
    html_book = read_html_book(html_file_path)
    _compile_html_content(bookdir, title, html_book)


def generate_interactive_book_from_markdown(bookdir: str, md_file_path: str):
    md_text = read_html_book(md_file_path)
    book = parse_passage_markdown(md_text, allow_empty_prose=False)
    book_slug = _derive_book_slug(bookdir)
    story_beats = build_story_beats(book, book_slug)
    save_to_json(story_beats, f"{bookdir}/story_beats.json")
    html_book = render_passage_book_html(book)
    title = book.title or Path(md_file_path).stem
    _compile_html_content(bookdir, title, html_book)
