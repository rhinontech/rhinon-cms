"""Validate Rhinon Labs page content files against pages.json and BRIEF.md.

Usage: python3 -I validate.py content/services/mvp-development.json [...]
       python3 -I validate.py --all
Prints OK <file> or a list of problems per file. Exit code 1 if any file fails.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = {p["slug"]: p for p in json.load(open(os.path.join(HERE, "pages.json")))}
ALL_SLUGS = set(PAGES)

BANNED = [
    "leverage", "seamless", "cutting-edge", "cutting edge", "robust", "delve", "unlock", "empower",
    "game-changer", "game changer", "revolutioniz", "elevate", "harness", "world-class", "state-of-the-art",
    "next-level", "in today's", "fast-paced", "look no further", "we pride ourselves", "synergy",
    "best-in-class", "holistic", "tapestry", "iso 27001", "soc 2", "iso 9001", "clutch", "summit health",
    "hipaa compliant", "hipaa-compliant", "gdpr compliant", "gdpr-compliant", "pci compliant", "pci-compliant",
    "baa", "business associate agreement", "certified", "—",
]
ALLOWED_RANGES = {"", "$4,000 to $39,000 per automation", "From $23 per hour"}


def norm(s: str) -> str:
    return " " + re.sub(r"[^a-z0-9]+", " ", s.lower()).strip() + " "


def has(kw: str, text: str) -> bool:
    return norm(kw) in norm(text)


def walk_text(o):
    if isinstance(o, str):
        yield o
    elif isinstance(o, dict):
        for v in o.values():
            yield from walk_text(v)
    elif isinstance(o, list):
        for v in o:
            yield from walk_text(v)


def check(path: str) -> list:
    errs = []
    try:
        d = json.load(open(path))
    except Exception as e:  # noqa: BLE001
        return [f"invalid JSON: {e}"]
    slug = d.get("slug")
    p = PAGES.get(slug)
    if not p:
        return [f"slug {slug!r} not in pages.json"]
    folder = "industries" if p["type"] == "industry" else p["category"]
    if os.path.basename(os.path.dirname(os.path.abspath(path))) != folder or os.path.basename(path) != f"{slug}.json":
        errs.append(f"file must be content/{folder}/{slug}.json")
    for k in ("n", "type", "category", "nav", "menuGroup"):
        if d.get(k) != p[k]:
            errs.append(f"{k} must be {p[k]!r}")
    kw = p["keywords"]
    g = lambda *ks: _get(d, ks)  # noqa: E731

    mt = g("seo", "metaTitle") or ""
    if not has(kw["titleTag"], mt):
        errs.append(f"titleTag keyword {kw['titleTag']!r} missing from seo.metaTitle")
    if len(mt) > 65:
        errs.append(f"seo.metaTitle is {len(mt)} chars (max 65)")
    md = g("seo", "metaDesc") or ""
    if not 110 <= len(md) <= 165:
        errs.append(f"seo.metaDesc is {len(md)} chars (want 120-160)")
    if not has(kw["h1"], g("hero", "title") or ""):
        errs.append(f"h1 keyword {kw['h1']!r} missing from hero.title")
    if not has(kw["h2"][0], g("overview", "title") or ""):
        errs.append(f"h2[0] {kw['h2'][0]!r} missing from overview.title")
    if not has(kw["h2"][1], g("offerings", "title") or ""):
        errs.append(f"h2[1] {kw['h2'][1]!r} missing from offerings.title")
    item_titles = " | ".join(i.get("title", "") for i in (g("offerings", "items") or []))
    for k in kw["h3"]:
        if not has(k, item_titles):
            errs.append(f"h3 {k!r} missing from offerings.items[].title")
    body = " ".join(
        [g("hero", "intro") or ""]
        + (g("overview", "paragraphs") or [])
        + [a.get("text", "") for a in d.get("answers") or []]
        + [i.get("text", "") for i in (g("offerings", "items") or [])]
    )
    for k in kw["body"]:
        if not has(k, body):
            errs.append(f"body keyword {k!r} missing from body text")

    def count(label, val, lo, hi):
        n = len(val or [])
        if not lo <= n <= hi:
            errs.append(f"{label} has {n} (want {lo}-{hi})")

    count("hero.pillars", g("hero", "pillars"), 3, 3)
    count("answers", d.get("answers"), 6, 6)
    count("overview.paragraphs", g("overview", "paragraphs"), 2, 4)
    count("workflow.steps", g("workflow", "steps"), 3, 4)
    count("offerings.items", g("offerings", "items"), 6, 6)
    count("edge.items", g("edge", "items"), 4, 6)
    count("process", d.get("process"), 5, 5)
    count("tech", d.get("tech"), 6, 12)
    count("pricing.factors", g("pricing", "factors"), 3, 5)
    count("faqs", d.get("faqs"), 5, 7)
    count("relatedSlugs", d.get("relatedSlugs"), 3, 4)
    count("finalCta.bullets", g("finalCta", "bullets"), 3, 3)
    count("models", d.get("models"), 3, 3)
    count("matrix.rows", g("matrix", "rows"), 5, 6)
    for r in g("matrix", "rows") or []:
        if len(r) != 3:
            errs.append("matrix row must be [label, them, us]")
            break
    if sum(1 for m in d.get("models") or [] if m.get("featured")) != 1:
        errs.append("models need exactly one featured")
    if not g("overview", "callout", "title"):
        errs.append("overview.callout missing")
    for k in ("title", "intro", "ctaLabel"):
        if not g("hero", k):
            errs.append(f"hero.{k} empty")
    if not g("pricing", "paragraphs"):
        errs.append("pricing.paragraphs empty")
    if (g("pricing", "range") or "") not in ALLOWED_RANGES:
        errs.append(f"pricing.range {g('pricing', 'range')!r} not an allowed figure")
    for s in d.get("relatedSlugs") or []:
        if s not in ALL_SLUGS or s == slug:
            errs.append(f"relatedSlugs has unknown slug {s!r}")
    for step in d.get("process") or []:
        if not step.get("deliverable"):
            errs.append("process step missing deliverable")
            break

    text = " ".join(walk_text(d)).lower()
    for b in BANNED:
        pat = r"\bbaa\b" if b == "baa" else re.escape(b)
        if re.search(pat, text):
            errs.append(f"banned phrase {b!r}")
    # Plain-English pass (2026-12-14): see BRIEF.md
    et = (g("edge", "title") or "").strip()
    if re.search(r"^why\b.*\b(us|rhinon|choose)\b|what we do differently|why choose|^our (services|expertise|approach|solutions)", et, re.I):
        errs.append(f"edge.title is a 'why choose us' heading: {et!r}")
    cta = (g("hero", "ctaLabel") or "").strip()
    if cta.lower() in ("book a discovery call", "book a call", "contact us", "get in touch") or not (2 <= len(cta.split()) <= 6):
        errs.append(f"hero.ctaLabel must be page-specific, 2-6 words: {cta!r}")
    lead = " ".join([g("hero", "intro") or ""] + [a.get("text", "") for a in d.get("answers") or []])
    score = flesch(lead)
    if score < 60:
        errs.append(f"hero.intro + answers reading ease {score:.0f} < 60 (shorter sentences, plainer words)")
    for m in re.finditer(r"\b\d{2,3}(?:\.\d)?\s?%", text):
        errs.append(f"percentage claim {m.group(0)!r} (no invented stats)")
        break
    return errs


def _syl(w):
    w = w.lower()
    n = len(re.findall(r"[aeiouy]+", w))
    if w.endswith("e") and n > 1:
        n -= 1
    return max(1, n)


def flesch(t):
    sents = [x for x in re.split(r"(?<=[.!?])\s+", t) if x.strip()]
    words = re.findall(r"[A-Za-z']+", t)
    if not words:
        return 100.0
    return 206.835 - 1.015 * len(words) / max(1, len(sents)) - 84.6 * sum(map(_syl, words)) / len(words)


def _get(d, ks):
    for k in ks:
        if not isinstance(d, dict):
            return None
        d = d.get(k)
    return d


def main(argv):
    files = argv
    if argv == ["--all"]:
        files = []
        for root, _, names in os.walk(os.path.join(HERE, "content")):
            files += [os.path.join(root, n) for n in names if n.endswith(".json")]
    bad = 0
    missing = []
    for f in sorted(files):
        errs = check(f)
        if errs:
            bad += 1
            print(f"FAIL {f}")
            for e in errs:
                print(f"  - {e}")
        else:
            print(f"OK {f}")
    if argv == ["--all"]:
        done = {os.path.basename(f)[:-5] for f in files}
        missing = sorted(ALL_SLUGS - done)
        print(f"\n{len(files)} files, {bad} failing, {len(missing)} pages not written yet")
        if missing:
            print("missing:", ", ".join(missing))
    return 1 if bad or missing else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
