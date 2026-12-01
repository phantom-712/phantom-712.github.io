"""Create the website resume with a phone-free, clickable contact row."""
import hashlib
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "tmp/pdfs/deps"))
import fitz

source = root.parents[1] / "resume_winter_intern.pdf"
target = root / "public/assets/Ansuman_Patra_Resume.pdf"
report_url = "https://shorturl.at/jA250"
qa = root / "tmp/pdfs"
qa.mkdir(parents=True, exist_ok=True)
original_hash = hashlib.sha256(source.read_bytes()).hexdigest()
document = fitz.open(source)
page = document[0]
original_text = "".join(p.get_text() for p in document)
phone = re.search(r"T:\s*(\+?[\d -]{9,})", original_text)
if not phone:
    raise ValueError("Expected phone-labelled contact row was not found")
phone_digits = re.sub(r"\D", "", phone.group(1))
lines = [line for block in page.get_text("dict")["blocks"] if "lines" in block for line in block["lines"]]
contact = [line for line in lines if any("T:" in span["text"] for span in line["spans"])]
if len(contact) != 1:
    raise ValueError("Expected exactly one contact row")
baseline = contact[0]["spans"][0]["origin"][1]
before = page.get_pixmap(matrix=fitz.Matrix(1.6, 1.6), alpha=False)

# Remove the actual PDF text and old contact annotations, not a white overlay.
# The embedded font bounds of the name slightly overlap the contact row.
# Start below the name, while still intersecting every contact glyph.
title_bottom = max(line["bbox"][3] for line in lines if line["bbox"][1] < contact[0]["bbox"][1] and line["bbox"][3] <= baseline)
rect = fitz.Rect(34, max(contact[0]["bbox"][1], title_bottom + 0.4), page.rect.width - 34, contact[0]["bbox"][3] + 2)
for link in list(page.get_links()):
    if fitz.Rect(link["from"]).intersects(rect):
        page.delete_link(link)
page.add_redact_annot(rect, fill=(1, 1, 1))
page.apply_redactions(images=0, graphics=2)

contacts = [
    ("E: ansumanpatra10@gmail.com", "mailto:ansumanpatra10@gmail.com"),
    ("GitHub: phantom-712", "https://github.com/phantom-712"),
    ("LinkedIn: Ansuman Patra", "https://linkedin.com/in/ansuman-patra-0a1a47312"),
    ("X: @AnsumanPatra702", "https://x.com/AnsumanPatra702"),
]
font = "tiro"
size = 9.0
separator = "  |  "
gap = fitz.get_text_length(separator, fontname=font, fontsize=size)
widths = [fitz.get_text_length(text, fontname=font, fontsize=size) for text, _ in contacts]
total_width = sum(widths) + gap * (len(contacts) - 1)
assert total_width < page.rect.width - 68, "Contact row does not fit"
x = (page.rect.width - total_width) / 2
for index, ((text, uri), width) in enumerate(zip(contacts, widths)):
    page.insert_text((x, baseline), text, fontname=font, fontsize=size, color=(0, 0, 0))
    page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(x, baseline - size, x + width, baseline + 2), "uri": uri})
    if index < len(contacts) - 1:
        page.insert_text((x + width, baseline), separator, fontname=font, fontsize=size, color=(0, 0, 0))
    x += width + gap
# Update the actual GeoNLI report annotation without changing the printed body.
page = document.reload_page(page)
report_links = [link for link in page.get_links() if link.get("uri") == "https://shorturl.at/uwArq"]
assert len(report_links) == 1, "Expected exactly one original GeoNLI report link"
for link in report_links:
    link["uri"] = report_url
    page.update_link(link)

document.save(target, garbage=4, deflate=True)
document.close()

with fitz.open(target) as result:
    text = "".join(p.get_text() for p in result)
    assert phone_digits not in re.sub(r"\D", "", text), "Phone remains extractable"
    assert len(result) == 1
    assert "ANSUMAN" in text and "PATRA" in text, "Name heading was altered"
    assert "@AnsumanPatra702" in text
    assert any(link.get("uri") == contacts[-1][1] for link in result[0].get_links())
    assert any(link.get("uri") == report_url for link in result[0].get_links())
    assert not any(link.get("uri") == "https://shorturl.at/uwArq" for link in result[0].get_links())
    after = result[0].get_pixmap(matrix=fitz.Matrix(1.6, 1.6), alpha=False)
    after.save(qa / "resume-after.png")
    # Everything below the contact row must render identically.
    start = int(70 * 1.6) * before.stride
    assert before.samples[start:] == after.samples[start:], "Resume body changed visually"
    end = int(48 * 1.6) * before.stride
    assert before.samples[:end] == after.samples[:end], "Name heading changed visually"
assert hashlib.sha256(source.read_bytes()).hexdigest() == original_hash
print("PASS: Phone removed; X and updated GeoNLI report links present; one page; resume body pixel-identical; original file preserved.")
