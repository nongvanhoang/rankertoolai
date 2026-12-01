#!/usr/bin/env python3
"""/go/engagebay (2026-12-01). Affiliate: own program ?ref=6076188416802816, 30% lifetime.
Payout/ad rules unknown (asked affiliates@engagebay.com 01/12) -> NO Ads until they reply.
Prices read 2026-12-01 engagebay.com/pricing/all-in-one: Free (250 contacts), Basic $13.79/user/mo yearly ($14.99 monthly),
Growth $59.79 ($64.99), Pro $110.39 ($119.99). Run from the repo root."""
import os, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.append(r"C:\Users\Admin\RankerToolAI")  # generate_anderro_go_pages.py is untracked, lives only there
import generate_anderro_go_pages as go_pages
go_pages.OUT_ROOTS = [ROOT]
PAGE = {
    "slug": "engagebay", "name": "EngageBay",
    "dest": "https://www.engagebay.com?ref=6076188416802816",
    "title": "EngageBay — Free All-in-One CRM — Redirecting | RankerToolAI",
    "heading": "Marketing, sales and support in one budget CRM &mdash; start EngageBay free",
    "sub": "A low-cost HubSpot alternative: CRM, email marketing, automation and help desk in one suite.",
    "badge_num": "$0", "badge_label": "Free Plan", "badge_note": "250 contacts &middot; no card",
    "color_bg": "#0b1220", "color_card": "#111a2e", "color_border": "#24324f",
    "color_accent": "#3b82f6", "color_accent2": "#2563eb", "badge_class": "blue",
    "benefits": [("📇", "CRM + pipelines", "Contacts and deals"),
                 ("✉️", "Email marketing", "Campaigns + automation"),
                 ("🎧", "Help desk", "Tickets and live chat"),
                 ("💲", "From $13.79", "Per user, billed yearly")],
    "cta_text": "Start EngageBay Free &rarr;",
    "countdown_note": "Redirecting to EngageBay",
    "footer_links": [("/alternatives/hubspot/", "HubSpot alternatives compared")],
    "tool_category": "CRM",
}
if __name__ == "__main__":
    go_pages.render(PAGE)
