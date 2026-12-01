#!/usr/bin/env python3
"""Build /best/ai-detectors/ (2026-12-01) from the best/etsy-seller-tools/ shell.
Prices read 2026-12-01 from gowinston.ai/pricing, gptzero.me/pricing, originality.ai/pricing; AIDetector.cx from our
review (facts checked 2026-11-29). Research-based, not a hands-on accuracy test. Run from the repo root."""
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "best", "etsy-seller-tools", "index.html")
OUT = os.path.join(ROOT, "best", "ai-detectors", "index.html")
URL = "https://rankertoolai.com/best/ai-detectors/"
TITLE = "4 Best AI Detectors in 2026: Winston AI vs GPTZero vs Originality.ai"
DESC = ("Winston AI, GPTZero, Originality.ai and AIDetector.cx compared: free limits, real monthly cost, AI image "
        "checks, plagiarism and which detector fits teachers, publishers or occasional checks.")

TOOLS = [
    ("winston-ai", "Winston AI"), ("gptzero", "GPTZero"),
    ("originality-ai", "Originality.ai"), ("aidetector", "AIDetector.cx"),
]

FAQ = [
    ("What is the best AI detector in 2026?",
     "For checking writing regularly, Winston AI is our top pick: it detects AI text, AI images and deepfakes, scans "
     "handwriting with OCR, and its Essential plan is $10 a month billed yearly. Teachers on a budget should look at "
     "GPTZero, which has a free plan of 10,000 words a month. Publishers and SEO teams who also want plagiarism and fact "
     "checks get the most for the money from Originality.ai at $12.95 a month billed yearly."),
    ("Is there a free AI detector?",
     "Yes. GPTZero's free plan scans 10,000 words a month with no time limit. Originality.ai gives a one-time 10,000 words "
     "(100 credits) on its free plan. Winston AI offers a 14-day trial with 2,000 credits, and AIDetector.cx gives 5 free "
     "checks in total. For regular use you will need a paid plan."),
    ("Are AI detectors accurate?",
     "They are useful but not proof. Vendors publish high accuracy figures from their own tests, yet every detector can "
     "flag human writing as AI, especially short, formal or non-native English text, and heavily edited AI text can pass. "
     "Use a high score as a reason to look closer or talk to the writer, and compare two detectors before acting."),
    ("Which AI detector is best for teachers?",
     "GPTZero is built around classrooms, with a free plan, Canvas and Google Classroom integration on higher plans, and "
     "writing feedback. Winston AI also works with Google Classroom and can scan photos of handwritten work."),
    ("Which AI detector also checks plagiarism?",
     "Originality.ai includes plagiarism, readability, grammar and fact checks in its Pro plan ($12.95 a month billed "
     "yearly). Winston AI adds plagiarism from its Advanced plan ($16 a month billed yearly), and GPTZero lists a "
     "plagiarism checker on its Professional plan."),
]


def card(rank, anchor, name, badge, sub, price, tags, body, pros, cons, cta_href, cta_text, review_href=None, featured=False):
    tags_html = "".join(f'<span class="tag">{t}</span>' for t in tags)
    pros_html = "\n".join(f"          <li>{p}</li>" for p in pros)
    cons_html = "\n".join(f"          <li>{c}</li>" for c in cons)
    sponsored = 'rel="nofollow sponsored" target="_blank"' if cta_href.startswith("/go/") else 'rel="nofollow noopener" target="_blank"'
    review_btn = f'\n          <a href="{review_href}" class="btn btn-secondary">Read our {name} review</a>' if review_href else ""
    return f'''    <section id="{anchor}">
      <div class="tool-card{' featured' if featured else ''}">
        <div class="rank-badge top3">#{rank} &middot; {badge}</div>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:1rem;">
          <div><h2 style="margin:0.5rem 0 0.25rem;">{rank}. {name}</h2><p style="color:var(--color-text-muted);margin:0;">{sub}</p></div>
          <div class="tool-score">{price}</div>
        </div>
        <div style="margin-bottom:1rem;">{tags_html}</div>
        <p>{body}</p>
        <h3 class="hl4">Pros</h3>
        <ul>
{pros_html}
        </ul>
        <h4>Cons</h4>
        <ul>
{cons_html}
        </ul>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.25rem;">
          <a href="{cta_href}" class="btn btn-primary" {sponsored}>{cta_text}</a>{review_btn}
        </div>
      </div>
    </section>
'''


CARDS = (
    card(1, "winston-ai", "Winston AI", "Best Overall", "AI text, image and deepfake detection with OCR, reports and plagiarism on higher plans",
         "Trial &middot; Essential $10/mo yearly",
         ["14-day free trial", "AI images + deepfakes", "OCR for handwriting", "Google Classroom"],
         "Winston AI covers more ground than most detectors at this price. Paste text, upload a document or photograph a handwritten page, and it returns a human score with sentence-level highlights that you can share as a link or PDF. It also checks whether images were made by AI and flags deepfakes. Winston says its detector is 99.87% accurate across ChatGPT, Claude, Gemini and Llama in more than 20 languages; that is the company's own figure. The free option is a <strong>14-day trial with 2,000 credits</strong>. <strong>Essential</strong> is <strong>$10 a month billed yearly</strong> ($120) or $18 month to month for 100,000 credits a month and up to 200,000 characters per scan. <strong>Advanced</strong> ($16 yearly, $29 monthly) adds the plagiarism checker and up to 5 team members; <strong>Elite</strong> ($26 yearly, $49 monthly) gives 500,000 credits and unlimited members. Annual plans cannot be cancelled mid-term.",
         ["Text, image and deepfake detection in one tool", "Scans photos of handwriting and printed pages", "Shareable links and PDF reports for each scan"],
         ["No free plan after the trial", "Plagiarism checks start on Advanced", "Annual plans can't be cancelled during the term"],
         "/go/winston-ai/", "Try Winston AI Free →", "/review/winston-ai/", featured=True),
    card(2, "gptzero", "GPTZero", "Best Free Plan for Teachers", "Classroom-focused AI detector with a monthly free allowance and writing tools",
         "Free &middot; Premium $12.99/mo yearly",
         ["10,000 free words/month", "Chrome extension", "Canvas + Google Classroom", "Paraphraser detection"],
         "GPTZero is the detector many teachers already know; it says it is used by more than 10 million teachers and students and is an official partner of the American Federation of Teachers. The <strong>free plan</strong> scans <strong>10,000 words a month</strong> (up to 10,000 characters per scan) with a basic scan and one free advanced scan, and it never expires. <strong>Premium</strong> is <strong>$12.99 a month billed annually</strong> for 300,000 words, advanced and multilingual scans, downloadable reports and AI highlights in the Chrome extension. <strong>Professional</strong> is $24.99 a month billed annually for 500,000 words, batch uploads of up to 250 files, page-by-page scanning, a plagiarism checker and LMS integration. Monthly billing costs more; GPTZero says annual saves 45%.",
         ["The most generous free plan here", "Built for classrooms, with LMS integration on Professional", "Detects paraphrased and AI-bypasser text"],
         ["No AI image detection", "Plagiarism and LMS tools need Professional", "Free scans are capped at 10,000 characters"],
         "https://gptzero.me/", "Visit GPTZero →"),
    card(3, "originality-ai", "Originality.ai", "Best for Publishers and SEO Teams", "AI detection plus plagiarism, readability, grammar and fact checks, priced by words scanned",
         "Free 10K words &middot; Pro $12.95/mo yearly",
         ["Plagiarism included", "Fact checking aid", "Full-site scans", "Chrome extension"],
         "Originality.ai is built for people who buy or publish a lot of content: editors, agencies and site owners. One credit scans 100 words. The <strong>free plan</strong> gives a one-time <strong>10,000 words</strong> (100 credits). <strong>Pro</strong> is <strong>$12.95 a month billed yearly</strong> ($155.40) or $14.95 monthly for 200,000 words a month, and already includes the AI checker, plagiarism checker, readability and grammar checks, a fact-checking aid, bulk scans, shareable and PDF reports, and 30 days of scan history. Extra team seats are $9.95 a month. <strong>Enterprise</strong> ($136.58 a month billed yearly) adds 1.5 million words, a year of scan history and API access.",
         ["Plagiarism and fact checks included in Pro", "Scan a whole website or a URL", "Team seats and scan tags for agencies"],
         ["Free words are a one-time allowance", "API access only on Enterprise", "Interface is aimed at publishers more than teachers"],
         "https://originality.ai/", "Visit Originality.ai →"),
    card(4, "aidetector", "AIDetector.cx", "Best for Occasional Checks", "Lightweight text, image and deepfake detector with two detection modes",
         "5 free checks &middot; Pro $10/mo yearly",
         ["5 free checks", "Two detection modes", "Image + deepfake checks"],
         "AIDetector.cx is a simpler tool for people who only need a check now and then. It scores text sentence by sentence and offers two detection modes, and it can also check images and deepfakes. You get <strong>5 free checks in total</strong> (1 without an account, 4 after you register), and they don't reset. Paid plans are shown only with annual billing: <strong>Pro from $10 a month</strong>, Pro Plus $24.17 a month and Business $65.83 a month (prices from our review, checked November 29, 2026). It also sells an AI humanizer, which sits awkwardly next to a detector.",
         ["Quick to use for a one-off check", "Covers text, images and deepfakes", "Sentence-level scores"],
         ["Only 5 free checks, ever", "Prices shown as annual billing only", "Also sells a humanizer to beat detectors"],
         "/go/aidetector/", "Try AIDetector.cx →", "/review/aidetector/"),
)

MAIN = f'''<main class="container" style="padding-top:1rem;padding-bottom:4rem;">
  <div style="max-width:760px;">
    <h1 style="font-size:clamp(1.6rem,4vw,2.25rem);margin-bottom:0.5rem;">{TITLE}</h1>
    <p style="color:var(--color-text-muted);font-size:1rem;margin-bottom:0.5rem;">Independent guide by RankerToolAI · Updated December 2026 · Based on each vendor's published pricing and feature pages on December 1, 2026, not a hands-on accuracy test. See our <a href="/methodology/">methodology</a>.</p>
    <p style="font-size:0.8rem;color:rgba(148,163,184,0.7);margin-bottom:1rem;">Disclosure: we earn a commission if you subscribe to Winston AI or AIDetector.cx through our links, at no extra cost to you. We don't earn from GPTZero or Originality.ai. <a href="/affiliate-disclosure/">Read our disclosure</a>.</p>
    <div class="winner-box">
      <strong style="color:#4ade80;">Quick Answer</strong>
      <p style="margin:0.5rem 0 0;color:#e2e8f0;font-size:0.9rem;">Best overall for checking writing often: <strong>Winston AI</strong> (14-day trial, Essential $10/mo billed yearly), with AI image and deepfake checks and OCR. Best free plan: <strong>GPTZero</strong> (10,000 words a month free). Best for publishers who also need plagiarism and fact checks: <strong>Originality.ai</strong> ($12.95/mo billed yearly). For a one-off check: <strong>AIDetector.cx</strong> (5 free checks).</p>
    </div>
    <div class="toc" style="margin-bottom:2rem;">
      <h2 class="hl4">Quick Navigation</h2>
      <ol>
        <li><a href="#winston-ai">Winston AI: Best Overall</a></li>
        <li><a href="#gptzero">GPTZero: Best Free Plan for Teachers</a></li>
        <li><a href="#originality-ai">Originality.ai: Best for Publishers and SEO Teams</a></li>
        <li><a href="#aidetector">AIDetector.cx: Best for Occasional Checks</a></li>
        <li><a href="#compare">Side-by-Side Comparison</a></li>
        <li><a href="#choose">Which One for Which Job</a></li>
        <li><a href="#accuracy">How Much Can You Trust an AI Detector?</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ol>
    </div>
{"".join(CARDS)}    <section id="compare">
      <h2>Side-by-Side Comparison</h2>
      <div style="overflow-x:auto;">
        <table class="comparison-table">
          <thead>
            <tr><th>Tool</th><th>Free option</th><th>First paid plan</th><th>AI images</th><th>Plagiarism</th><th>Best for</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Winston AI</strong></td><td>14-day trial, 2,000 credits</td><td>$10/mo yearly ($18 monthly), 100K credits</td><td>Yes, plus deepfakes</td><td>From Advanced ($16/mo yearly)</td><td>Teachers, editors, regular checks</td></tr>
            <tr><td><strong>GPTZero</strong></td><td>10,000 words/month</td><td>$12.99/mo yearly, 300K words</td><td>No</td><td>Professional ($24.99/mo yearly)</td><td>Classrooms on a budget</td></tr>
            <tr><td><strong>Originality.ai</strong></td><td>10,000 words, one time</td><td>$12.95/mo yearly ($14.95 monthly), 200K words</td><td>No</td><td>Included in Pro</td><td>Publishers, agencies, SEO</td></tr>
            <tr><td><strong>AIDetector.cx</strong></td><td>5 checks in total</td><td>$10/mo, annual billing</td><td>Yes, plus deepfakes</td><td>No</td><td>Occasional checks</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:0.8rem;color:rgba(148,163,184,0.6);margin-top:0.5rem;">Prices as shown on each vendor's pricing page on December 1, 2026 (AIDetector.cx: November 29, 2026), in USD before tax and without temporary sale codes. Limits change often; confirm on the vendor's site before you buy.</p>
    </section>
    <section id="choose" style="margin-top:3rem;padding-top:2rem;border-top:1px solid rgba(255,255,255,0.08);">
      <h2 style="font-size:1.3rem;color:#f1f5f9;margin-bottom:1rem;">Which One for Which Job</h2>
      <ul style="color:var(--color-text-muted);line-height:2;padding-left:1.5rem;">
        <li><strong>A teacher checking a few essays a week:</strong> start with GPTZero's free plan; move to Winston AI if you need handwriting scans or image checks.</li>
        <li><strong>An editor or agency buying freelance articles:</strong> Originality.ai Pro, because plagiarism and fact checks come in the same plan.</li>
        <li><strong>Someone who checks text and images regularly:</strong> Winston AI Essential, which also covers deepfakes and gives shareable PDF reports.</li>
        <li><strong>A one-off check of a single document:</strong> GPTZero free or AIDetector.cx's free checks are enough.</li>
        <li><strong>A school or a company:</strong> compare GPTZero Professional team seats with Winston AI Elite (unlimited members).</li>
      </ul>
    </section>
    <section id="accuracy" style="margin-top:3rem;padding-top:2rem;border-top:1px solid rgba(255,255,255,0.08);">
      <h2 style="font-size:1.3rem;color:#f1f5f9;margin-bottom:1rem;">How Much Can You Trust an AI Detector?</h2>
      <p style="color:var(--color-text-muted);line-height:1.8;">Every vendor on this page publishes a high accuracy figure, and every one of those figures comes from the vendor's own testing. Detectors look for statistical patterns that AI text tends to have. Human writing that is short, very formal, formulaic or written by a non-native English speaker can show the same patterns and get flagged, while AI text that has been rewritten by hand or by a paraphrasing tool can slip through.</p>
      <p style="color:var(--color-text-muted);line-height:1.8;">So treat a score as evidence, not a verdict. Look at which sentences are highlighted, run the text through a second detector, and compare it with the writer's earlier work or drafts. If a grade, a contract or someone's job depends on the result, talk to the writer before you act on a number.</p>
    </section>
    <section id="faq">
      <h2>FAQ</h2>
{"".join(f'      <div class="faq-item"><h3>{q}</h3><p>{a}</p></div>' + chr(10) for q, a in FAQ)}    </section>
    <div style="margin-top:3rem;">
      <h3>Related</h3>
      <div class="related-grid">
        <a href="/review/winston-ai/" class="related-card"><div class="related-card-label">Review</div><div class="related-card-title">Winston AI Review 2026</div></a>
        <a href="/review/aidetector/" class="related-card"><div class="related-card-label">Review</div><div class="related-card-title">AIDetector.cx Review</div></a>
        <a href="/best/ai-writing-tools/" class="related-card"><div class="related-card-label">Best Of</div><div class="related-card-title">Best AI Writing Tools</div></a>
        <a href="/review/writehuman/" class="related-card"><div class="related-card-label">Review</div><div class="related-card-title">WriteHuman Review</div></a>
      </div>
    </div>
  </div>
</main>'''


def main():
    s = open(SRC, encoding="utf-8").read()
    old_title = "5 Best Etsy Seller Tools in 2026: EverBee vs eRank vs Alura vs Sale Samurai"
    old_desc = re.search(r'<meta name="description" content="([^"]+)">', s).group(1)
    assert s.count(old_title) >= 3
    s = s.replace(old_title, TITLE).replace(old_desc, DESC)
    s = s.replace("https://rankertoolai.com/best/etsy-seller-tools/", URL)
    # JSON-LD
    item_list = {"@context": "https://schema.org", "@type": "ItemList", "name": "Best AI Detectors 2026", "numberOfItems": len(TOOLS),
                 "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "url": f"{URL}#{a}"} for i, (a, n) in enumerate(TOOLS)]}
    faq = {"@context": "https://schema.org", "@type": "FAQPage",
           "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://rankertoolai.com/"},
        {"@type": "ListItem", "position": 2, "name": "Best Tools", "item": "https://rankertoolai.com/best/"},
        {"@type": "ListItem", "position": 3, "name": "Best AI Detectors", "item": URL}]}
    blocks = re.findall(r'<script type="application/ld\+json">.*?</script>', s, flags=re.S)
    assert len(blocks) == 3, len(blocks)
    for old, new in zip(blocks, (item_list, faq, crumbs)):
        s = s.replace(old, '<script type="application/ld+json">' + json.dumps(new, ensure_ascii=False) + "</script>", 1)
    s = s.replace("<span>Best Etsy Seller Tools</span>", "<span>Best AI Detectors</span>")
    s = re.sub(r'<main class="container".*?</main>', lambda m: MAIN, s, count=1, flags=re.S)
    s = s.replace('<li><a href="/best/etsy-seller-tools/">Etsy Seller Tools</a></li><li><a href="/review/everbee/">EverBee Review</a></li><li><a href="/best/ai-shopify-tools/">AI Shopify Tools</a></li>',
                  '<li><a href="/best/ai-detectors/">AI Detectors</a></li><li><a href="/review/winston-ai/">Winston AI Review</a></li><li><a href="/best/ai-writing-tools/">AI Writing Tools</a></li>')
    for bad in ("EverBee", "Etsy", "etsy"):
        assert bad not in s, bad
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, "w", encoding="utf-8", newline="\n").write(s)
    print("wrote", OUT, len(s))


if __name__ == "__main__":
    main()
