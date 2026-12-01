#!/usr/bin/env python3
"""Review + /go/ page for Winston AI + Cassidy (2026-12-01), with a facts box inserted before the scores.
Data: batch_2026_12_01b_data.py. Run from the repo root."""
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)
sys.path.append(r"C:\Users\Admin\RankerToolAI")  # generate_anderro_go_pages.py is untracked, lives only there
import generate_anderro_reviews as reviews
import generate_anderro_go_pages as go_pages
from batch_2026_12_01b_data import REVIEWS, GO_PAGES, FACTS

reviews.OUT_ROOTS = [ROOT]
go_pages.OUT_ROOTS = [ROOT]

if __name__ == "__main__":
    for t in REVIEWS:
        reviews.render(t)
        p = os.path.join(ROOT, "review", t["slug"], "index.html")
        html = open(p, encoding="utf-8").read()
        marker = '<h2 id="scores">'
        assert marker in html and 'id="facts-checked"' not in html
        html = html.replace(marker, FACTS[t["slug"]] + "\n      " + marker, 1)
        open(p, "w", encoding="utf-8", newline="\n").write(html)
    for t in GO_PAGES:
        go_pages.render(t)
