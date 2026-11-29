#!/usr/bin/env python3
"""Review + /go/ page for SharpAPI (2026-11-29), with a hands-on test section and facts box
inserted after the verdict. Data: batch_2026_11_29_data.py. Run from the repo root."""
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)
sys.path.append(r"C:\Users\Admin\RankerToolAI")  # generate_anderro_go_pages.py is untracked, lives only there
import generate_anderro_reviews as reviews
import generate_anderro_go_pages as go_pages
from batch_2026_11_29_data import REVIEWS, GO_PAGES, hands_on_html, FACTS_HTML

reviews.OUT_ROOTS = [ROOT]
go_pages.OUT_ROOTS = [ROOT]

if __name__ == "__main__":
    for t in REVIEWS:
        reviews.render(t)
        p = os.path.join(ROOT, "review", t["slug"], "index.html")
        html = open(p, encoding="utf-8").read()
        marker = '<h2 id="scores">'
        assert marker in html and 'id="hands-on-test"' not in html
        html = html.replace(marker, hands_on_html(t["name"]) + FACTS_HTML + "\n      " + marker, 1)
        # template says "research-based, not hands-on" in places; this review IS hands-on
        for bad in ("This is not a hands-on lab test", "has not run a hands-on lab test"):
            assert bad not in html, bad
        open(p, "w", encoding="utf-8", newline="\n").write(html)
    for t in GO_PAGES:
        go_pages.render(t)
