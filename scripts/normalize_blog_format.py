#!/usr/bin/env python3
"""One-time normalizer for existing blog folders (keeps prose, fixes structure/paths)."""
import html
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BLOG = os.path.join(ROOT, "public", "blog")


def clean_paths(text):
    text = text.replace("/Users/sampan/Documents/GitHub/pi-rsi/", "pi-rsi/")
    text = text.replace("/Users/sampan/Documents/Github/pwebsite/", "pwebsite/")
    text = text.replace("/Users/sampan/Documents/Github/", "")
    text = text.replace("/Users/sampan/Downloads/", "Downloads/")
    text = re.sub(r"/Users/[^/\s`\"')]+", "<local>", text)
    text = re.sub(r"/Volumes/[^/\s`\"')]+", "<external>", text)
    return text


def strip_markdown(s):
    s = re.sub(r"`([^`]+)`", r"\1", s)
    s = s.replace("**", "").replace("*", "")
    return re.sub(r"\s+", " ", s).strip()


def description_from_post(post):
    lines = post.splitlines()
    for line in lines[1:8]:
        if line.strip() and not line.startswith("#"):
            return html.escape(strip_markdown(line)[:180], quote=True)
    return "Blog post"


for slug in sorted(os.listdir(BLOG)):
    d = os.path.join(BLOG, slug)
    if not os.path.isdir(d):
        continue
    post_path = os.path.join(d, "post.md")
    index_path = os.path.join(d, "index.html")
    fact_path = os.path.join(d, "FACT_CHECK.md")
    sources_path = os.path.join(d, "sources.md")

    post = open(post_path, encoding="utf-8").read()
    index = open(index_path, encoding="utf-8").read()
    fact = open(fact_path, encoding="utf-8").read()
    sources = open(sources_path, encoding="utf-8").read()

    # Normalize fact/sources headers
    fact = re.sub(r"^# 事实核查(?:表)?：", "# FACT_CHECK — ", fact, count=1)
    if not fact.lstrip().startswith("# FACT_CHECK"):
        fact = "# FACT_CHECK — " + fact.lstrip()
    sources = re.sub(r"^# 来源与证据索引", "# Sources — 来源与证据索引", sources, count=1)
    sources = re.sub(r"^# sources\.md — ", "# Sources — ", sources, count=1)
    if not sources.lstrip().startswith("# Sources"):
        sources = "# Sources — " + sources.lstrip()

    # Normalize index.html metadata and <main>
    if 'name="description"' not in index:
        desc = description_from_post(post)
        index = index.replace("<title>", f'<meta name="description" content="{desc}">\n<title>', 1)
    if "<main>" not in index:
        index = index.replace("</header>", "</header>\n<main>", 1)
        index = index.replace("<footer>", "</main>\n\n<footer>", 1)

    # Clean absolute local paths in all four files
    post, index, fact, sources = map(clean_paths, (post, index, fact, sources))

    open(post_path, "w", encoding="utf-8").write(post)
    open(index_path, "w", encoding="utf-8").write(index)
    open(fact_path, "w", encoding="utf-8").write(fact)
    open(sources_path, "w", encoding="utf-8").write(sources)

    dup = os.path.join(d, "hidden-regressions.md")
    canonical = os.path.join(d, "post.md")
    if os.path.exists(dup) and open(dup, encoding="utf-8").read() == open(canonical, encoding="utf-8").read():
        os.remove(dup)
        print(f"removed exact duplicate {slug}/hidden-regressions.md")
    print(f"normalized {slug}")
