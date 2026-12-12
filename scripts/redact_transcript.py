#!/usr/bin/env python3
"""Make the public copy of a UCI unofficial transcript: the same document without the student ID.

    python3 -m pip install "pypdf>=6.15"                     # once
    python3 scripts/redact_transcript.py "<export>.pdf"      # writes public/transcript.pdf

Save the export from Chrome (Print, then Save as PDF) and keep it out of this repository, which is public.

UCI prints the ID beside the name and, as ?sid=, in the web address at the foot of every page. Both are
deleted from the page content rather than covered. The "Print This Page" link goes too: it runs JavaScript,
which does nothing in a PDF and can trip a mail scanner. Its words stay.

Nothing is written unless audit() finds no trace of the ID and every other line unchanged. The ID is read
from the export and never printed.
"""
import io
import logging
import re
import sys
import zlib
from pathlib import Path

try:
    from pypdf import PdfReader, PdfWriter
    from pypdf.generic import (
        ArrayObject, ByteStringObject, ContentStream, DictionaryObject, IndirectObject, NameObject, StreamObject,
        TextStringObject,
    )
except ImportError:
    sys.exit('stopped: pypdf is missing. Run: python3 -m pip install "pypdf>=6.15"')

OUTPUT = Path(__file__).resolve().parent.parent / "public" / "transcript.pdf"
logging.getLogger("pypdf").setLevel(logging.ERROR)


def glyph_map(font):
    """A font's ToUnicode table (glyph code -> character) and the width of a code in bytes."""
    table, width = {}, 2
    cmap = font["/ToUnicode"].get_object().get_data().decode("latin1")
    for block in re.findall(r"beginbfchar(.*?)endbfchar", cmap, re.S):
        for code, char in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>", block):
            width = len(code) // 2
            table[int(code, 16)] = bytes.fromhex(char).decode("utf-16-be", "ignore")
    for block in re.findall(r"beginbfrange(.*?)endbfrange", cmap, re.S):
        for low, high, char in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>", block):
            width = len(low) // 2
            for code in range(int(low, 16), int(high, 16) + 1):
                table[code] = chr(int(char, 16) + code - int(low, 16))
    return table, width


def page_fonts(page):
    return {name: glyph_map(font.get_object()) for name, font in page["/Resources"]["/Font"].items()}


def raw_bytes(string):
    return string.original_bytes if isinstance(string, TextStringObject) else bytes(string)


def text_blocks(operations, fonts):
    """Each BT..ET block as a list of (character, operation index, byte offset, code width)."""
    font, chars = None, []
    for i, (operands, operator) in enumerate(operations):
        if operator == b"BT":
            chars = []
        elif operator == b"Tf":
            font = fonts[operands[0]]
        elif operator in (b"TJ", b"'", b'"'):
            sys.exit("stopped, nothing written: this export draws its text in a way the script can't edit. "
                     "Save it from Chrome instead.")
        elif operator == b"Tj":
            table, width = font
            data = raw_bytes(operands[0])
            for k in range(0, len(data), width):
                chars.append((table.get(int.from_bytes(data[k:k + width], "big"), "�"), i, k, width))
        elif operator == b"ET":
            yield chars


def drop_id(page, writer, student_id):
    """Delete the glyphs that draw the ID: " (12345678)" after the name, and the whole footer address."""
    content = ContentStream(page.get_contents(), writer)
    operations = content.operations
    for chars in list(text_blocks(operations, page_fonts(page))):
        text = "".join(char for char, *_ in chars)
        if student_id not in text:
            continue
        if text.startswith("http"):
            start, end = 0, len(text)
        else:
            start = text.index(f" ({student_id})")
            end = start + len(f" ({student_id})")
        cut = {}
        for _, operation, offset, width in chars[start:end]:
            cut.setdefault((operation, width), set()).add(offset)
        for (operation, width), offsets in cut.items():
            data = raw_bytes(operations[operation][0][0])
            kept = b"".join(data[k:k + width] for k in range(0, len(data), width) if k not in offsets)
            operations[operation] = ([ByteStringObject(kept)], b"Tj")
    content.operations = operations
    page[NameObject("/Contents")] = writer._add_object(content)
    page.compress_content_streams()


def runs_script(action):
    """Whether a link's action is JavaScript, either as a script action or as a javascript: address."""
    return "/JS" in action or str(action.get("/URI", "")).lower().startswith("javascript:")


def drop_script_links(writer):
    """Delete links that run JavaScript, both from the page and from the tag tree, which points at them too."""
    dead = set()
    for page in writer.pages:
        links = page.get("/Annots", ArrayObject())
        for link in list(links):
            action = link.get_object().get("/A", DictionaryObject()).get_object()
            if runs_script(action):
                dead.add(link.idnum)
                links.remove(link)
    for tag in writer._objects:
        if not (isinstance(tag, DictionaryObject) and tag.get("/S") == "/Link"):
            continue
        kids = tag.get("/K")
        for kid in list(kids) if isinstance(kids, ArrayObject) else []:
            if isinstance(kid, DictionaryObject) and "/Obj" in kid and kid.raw_get("/Obj").idnum in dead:
                kids.remove(kid)
                tag[NameObject("/S")] = NameObject("/Span")
    return len(dead)


def lines(reader):
    """The visible text, one entry per line, with spacing evened out."""
    text = (line for page in reader.pages for line in page.extract_text().splitlines())
    return [re.sub(r"\s+", " ", line).strip() for line in text if line.strip()]


def audit(data, student_id, source):
    """Every way the ID could survive, or the rest of the transcript could change. Empty when the copy is good."""
    problems = []
    copy = PdfReader(io.BytesIO(data))
    forms = [student_id.encode(), student_id.encode("utf-16-be"), student_id.encode().hex().encode()]
    visible = lines(copy)
    if any(form in data for form in forms):
        problems.append("the ID is in the file's raw bytes")
    if any(student_id in re.sub(r"\D", "", line) for line in visible):
        problems.append("the ID is in the visible text")
    if any(re.search(r"\d{7}|sid=|://", line) for line in visible):
        problems.append("a long number or a web address is still in the visible text")

    # Read every object, not just the ones the pages use: replacing a page's content leaves the old copy in the
    # file, ID and all, unless it is dropped. An object that can't be read counts as a problem.
    fonts = {name: font for page in copy.pages for name, font in page_fonts(page).items()}
    contents = 0
    for generation, entries in copy.xref.items():
        for number in entries:
            try:
                found = copy.get_object(IndirectObject(number, generation, copy))
                body = b""
                if isinstance(found, StreamObject):
                    body = found.get_data()
                    if "/Filter" in found:
                        zlib.decompress(found._data)  # raises on damage, where get_data() returns what it can
            except Exception as error:
                problems.append(f"object {number} can't be read ({type(error).__name__}), so it isn't proven clean")
                continue
            if student_id in str(found) or any(form in body for form in forms):
                problems.append(f"the ID is in object {number}")
            if re.search(r"javascript:|/JavaScript|'/JS'", str(found), re.I):
                problems.append(f"object {number} still runs JavaScript")
            # /Length1 marks an embedded font: binary data that can hold these letters by chance.
            if b"BT" in body and b"Tj" in body and "/Length1" not in found:
                contents += 1
                blocks = text_blocks(ContentStream(found, copy).operations, fonts)
                drawn = "".join(char for chars in blocks for char, *_ in chars)
                if student_id in re.sub(r"\D", "", drawn):
                    problems.append(f"page content {number} still draws the ID")
    if contents != len(copy.pages):
        problems.append(f"{contents} sets of page content for {len(copy.pages)} pages: an old copy is still inside")

    without_id = re.compile(rf" \({student_id}\)|https?://\S*{student_id}\S*")
    expected = (without_id.sub("", line).strip() for line in lines(source))
    if [line for line in expected if line] != visible:
        problems.append("a line that doesn't hold the ID changed")
    return problems


def main():
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    source = PdfReader(sys.argv[1])
    output = Path(sys.argv[2]) if len(sys.argv) == 3 else OUTPUT
    beside_name = re.search(r" \((\d{8})\)", source.pages[0].extract_text())
    if not beside_name:
        sys.exit("stopped, nothing written: page 1 has no 8-digit ID in brackets, so this isn't a raw UCI export")
    student_id = beside_name.group(1)

    writer = PdfWriter(clone_from=source)
    for page in writer.pages:
        drop_id(page, writer, student_id)
    links = drop_script_links(writer)
    writer.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    buffer = io.BytesIO()
    writer.write(buffer)
    data = buffer.getvalue()

    problems = audit(data, student_id, source)
    if problems:
        sys.exit("stopped, nothing written:\n  " + "\n  ".join(problems))
    output.write_bytes(data)
    places = sum(line.count(student_id) for line in lines(source))
    print(f"Removed the ID ({places} places) and links that run JavaScript ({links}). Every other line is unchanged.")
    print(f"Wrote {output} ({len(writer.pages)} pages, {len(data) // 1024} KB).")


if __name__ == "__main__":
    main()
