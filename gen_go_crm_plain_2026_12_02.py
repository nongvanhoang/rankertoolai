#!/usr/bin/env python3
"""/go/activecampaign, /go/pipedrive, /go/zoho-crm (2026-12-02).
NO affiliate link yet (plain vendor URLs) -> no commission; pages exist so the HubSpot alternatives
buttons send readers to the tool they chose and clicks get counted. Swap "dest" when a program is joined.
Prices read 2026-12-02 from vendor pricing pages: ActiveCampaign Starter $15/mo yearly (1,000 contacts),
14-day trial no card; Pipedrive Lite $14/seat/mo yearly, 14-day trial no card; Zoho CRM Free (3 users),
Standard $14/user/mo. Run from the repo root."""
import os, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.append(r"C:\Users\Admin\RankerToolAI")  # generate_anderro_go_pages.py is untracked, lives only there
import generate_anderro_go_pages as go_pages
go_pages.OUT_ROOTS = [ROOT]
COMMON = {
    "color_bg": "#0b1220", "color_card": "#111a2e", "color_border": "#24324f",
    "color_accent": "#3b82f6", "color_accent2": "#2563eb", "badge_class": "blue",
    "footer_links": [("/alternatives/hubspot/", "HubSpot alternatives compared")],
    "tool_category": "CRM",
}
PAGES = [
    {"slug": "activecampaign", "name": "ActiveCampaign",
     "dest": "https://www.activecampaign.com/",
     "title": "ActiveCampaign — Email Automation CRM — Redirecting | RankerToolAI",
     "heading": "Email marketing and automation for small teams &mdash; try ActiveCampaign",
     "sub": "A HubSpot alternative built around email campaigns and automated follow-ups.",
     "badge_num": "14", "badge_label": "Day Free Trial", "badge_note": "no credit card",
     "benefits": [("✉️", "Email campaigns", "Drag-and-drop builder"),
                  ("⚙️", "Automation", "Visual workflow builder"),
                  ("📇", "Contacts + deals", "Simple CRM pipeline"),
                  ("💲", "From $15/mo", "Billed yearly, 1,000 contacts")],
     "cta_text": "Visit ActiveCampaign &rarr;", "countdown_note": "Redirecting to ActiveCampaign"},
    {"slug": "pipedrive", "name": "Pipedrive",
     "dest": "https://www.pipedrive.com/",
     "title": "Pipedrive — Sales Pipeline CRM — Redirecting | RankerToolAI",
     "heading": "A visual sales pipeline your team will actually use &mdash; try Pipedrive",
     "sub": "A HubSpot alternative focused on deals, follow-ups and sales activity.",
     "badge_num": "14", "badge_label": "Day Free Trial", "badge_note": "no credit card",
     "benefits": [("📊", "Visual pipeline", "Drag deals between stages"),
                  ("🔔", "Activity reminders", "Never miss a follow-up"),
                  ("📱", "Mobile app", "Update deals on the go"),
                  ("💲", "From $14", "Per seat/month, billed yearly")],
     "cta_text": "Visit Pipedrive &rarr;", "countdown_note": "Redirecting to Pipedrive"},
    {"slug": "zoho-crm", "name": "Zoho CRM",
     "dest": "https://www.zoho.com/crm/",
     "title": "Zoho CRM — Free for 3 Users — Redirecting | RankerToolAI",
     "heading": "A deeply customizable CRM with a free plan &mdash; try Zoho CRM",
     "sub": "A HubSpot alternative with custom fields, modules and workflows at a lower price.",
     "badge_num": "$0", "badge_label": "Free Edition", "badge_note": "up to 3 users",
     "benefits": [("🧩", "Custom modules", "Fields, layouts, workflows"),
                  ("🤖", "Automation", "Rules and assignments"),
                  ("🔗", "Zoho apps", "Books, Desk, Campaigns"),
                  ("💲", "From $14", "Per user/month, Standard")],
     "cta_text": "Visit Zoho CRM &rarr;", "countdown_note": "Redirecting to Zoho CRM"},
]
if __name__ == "__main__":
    for p in PAGES:
        go_pages.render({**COMMON, **p})
