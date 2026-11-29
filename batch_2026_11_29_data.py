"""Review + /go/ page data for SharpAPI (2026-11-29). Rendered by generate_batch_2026_11_29.py.
Prices read 2026-11-29 from sharpapi.com/en/pricing. HANDS-ON: 19 real API jobs run 2026-11-29 on the
14-day trial (raw JSON in RankerToolAI/tu_lieu_review/sharpapi/ket_qua, not deployed).
Affiliate: 30% of Stripe revenue, lifetime, $50 min, PayPal/bank; need 2 referred signups before applying.
Affiliate Terms not public -> paid-ads rule unknown -> NO Ads until checked."""

REVIEWS = [
{
    "slug": "sharpapi",
    "name": "SharpAPI",
    "domain": "sharpapi.com",
    "go_dest": "https://sharpapi.com/?aff=OZ2AXNCT",
    "category_badge": "AI API for Developers",
    "category_slug": "ai-coding",
    "title": "SharpAPI Review 2026: We Ran 19 Real API Jobs (Results & Pricing)",
    "meta_desc": "SharpAPI review 2026 with hands-on results: 19 real jobs across sentiment, translation, proofreading, SEO tags and product copy. 14-day trial with 100,000 words, Build $50/mo.",
    "h1": "SharpAPI Review 2026: We Tested 18 AI Endpoints on the Free Trial",
    "hero_sub": "We signed up for <a href=\"https://sharpapi.com\" target=\"_blank\">SharpAPI</a>'s 14-day trial and sent 19 real jobs to 18 of its endpoints on November 29, 2026: review sentiment, translation, proofreading, SEO tags, product copy, spam and AI-text detection, and HR tools. Below is what came back, how long it took and what it cost in words, including where it fell short.",
    "score": "7.9",
    "price_note": "14-day free trial (100,000 words, no card) &middot; Build $50/mo (250k words) &middot; Launch $200/mo (1.6M words) &middot; Scale $500/mo (5M words) &middot; annual billing 20% less",
    "price_short": "$0 &ndash; $500/mo",
    "updated": "November 2026",
    "date_iso": "2026-11-29",
    "date_human": "November 29, 2026",
    "verdict": "SharpAPI is a set of ready-made AI endpoints that return clean JSON, so a developer can add things like review sentiment, translation or product categorization without writing prompts or parsing free-form model output. We tested it ourselves: 19 jobs across 18 endpoints used 2,210 of the trial's 100,000 words, about 116 words per job, and every job had its result ready at our first status check, roughly 6 seconds after we sent it. The structured endpoints were the strongest. Product review sentiment returned not just positive or negative but per-topic sentiment, a loyalty signal and a recommended action; the proofreader fixed all six errors in our test sentence; Vietnamese and Spanish translations kept the meaning and numbers intact; and the AI-text detector scored buzzword marketing copy at 75% likely AI versus 10% for our own plain review text. The generative endpoints were weaker out of the box. With a 120-word limit, the product description came back as a single 20-word sentence; a 30-word summary came back as four words; and the SEO tag generator wrote the meta description in the vendor's voice (\"Try our AI voice\") with empty Open Graph URL and image fields, so you will need the context parameter and some post-processing. Pricing is per word: the Build plan is $50 a month for 250,000 words, about $0.20 per 1,000 words, with a $0.01 minimum per AI job. For developers who need predictable JSON for classification, moderation or translation, SharpAPI is worth trying on the free trial; for long-form copy, a general model with your own prompt will give you more control.",
    "scores_table": [
        ("Structured Output", "Clean JSON with topics, scores and signals", 9.0),
        ("Speed", "Every test job ready at the first check, about 6s", 8.5),
        ("Analysis Endpoints", "Sentiment, spam, AI-text, proofreading", 8.5),
        ("Value for Money", "About $0.20 per 1,000 words on Build", 7.5),
        ("Generative Copy", "Short outputs, ignored length limits in our test", 6.5),
    ],
    "pros": [
        "14-day trial with 100,000 words and no credit card",
        "Every one of our 19 test jobs finished in about 6 seconds",
        "Review sentiment returns per-topic results, loyalty signal and next action",
        "Proofreading and translation were accurate in our tests",
        "40 endpoints plus an MCP server for Claude, ChatGPT and Cursor",
        "Failed jobs are not charged against your word quota",
    ],
    "cons": [
        "Product descriptions and summaries came back much shorter than requested",
        "SEO tags were written in the vendor's voice and left OG URL and image empty",
        "Async API: you submit a job, then poll a status URL for the result",
        "$50/mo entry plan is steep if you only need a few hundred calls",
        "Every job has a minimum charge ($0.01 on Build), so tiny jobs cost more per word",
    ],
    "features": [
        ("E-commerce Endpoints", "Product descriptions, short intros, category suggestions with relevance weights, review sentiment and post-purchase thank-you emails."),
        ("Content &amp; Marketing", "Translation into 80+ languages, paraphrasing, proofreading, summaries, keyword extraction, and detectors for spam, profanity, AI-written text, emails, phone numbers, URLs and addresses."),
        ("HR Tech", "Resume and CV parsing from PDF, DOCX or images, resume-to-job match scores, job description generator, and related skills and job titles."),
        ("SEO &amp; Utilities", "Meta and social tag generator, a URL scraper, and lookup databases for skills, job positions and about 28,000 airports."),
        ("Custom Workflows", "A no-code builder for your own AI endpoint with typed parameters and an output schema, deployed at its own REST URL."),
        ("SDKs &amp; MCP Server", "Client libraries for PHP (Laravel), Python and Node.js, a Postman collection, and a remote MCP server that exposes every endpoint as a tool."),
    ],
    "pricing_rows": [
        ("Free trial", "$0", "14 days &middot; 100,000 words &middot; no credit card &middot; API key pauses when it ends", False),
        ("Build", "$50/mo", "250,000 words a month &middot; 100 requests/min &middot; $0.01 minimum per AI job &middot; about $0.20 per 1,000 words", True),
        ("Launch", "$200/mo", "1.6 million words a month &middot; 200 requests/min &middot; 48-hour support &middot; beta features", False),
        ("Scale", "$500/mo", "5 million words a month &middot; 500 requests/min &middot; 24-hour priority support &middot; account manager", False),
    ],
    "pricing_note": "Prices are per credit; you can add credits mid-cycle (prorated) or cancel any time from the dashboard. Annual billing gives 12 months of words for 20% less, and the first payment has a 30-day money-back guarantee. A processed word counts both your input and the output. Check <a href=\"/go/sharpapi/\" rel=\"nofollow sponsored\" target=\"_blank\">SharpAPI's current pricing</a> before you subscribe.",
    "alternatives": [
        ("A general LLM API with your own prompts", "More control over length and tone for long-form copy, but you write the prompts and validate the JSON yourself."),
        ("Single-purpose APIs (translation, resume parsing)", "Can be cheaper or deeper in one area, but you manage several vendors, keys and bills."),
    ],
    "faq": [
        ("Is SharpAPI free?", "There is a 14-day free trial with 100,000 words and no credit card. After that the cheapest plan, Build, is $50 a month for 250,000 words."),
        ("How fast is SharpAPI?", "In our test on November 29, 2026, all 19 jobs had their results ready at the first status check, about 6 seconds after we submitted them."),
        ("How many words does a typical job use?", "Our 19 test jobs used 2,210 words in total, about 116 words each, because SharpAPI counts both the text you send and the text it returns."),
        ("Does SharpAPI return JSON?", "Yes. You submit a job, receive a job ID and a status URL, and poll that URL until the job's status is success; the result is structured JSON."),
        ("Can I use SharpAPI with Claude or ChatGPT?", "Yes. SharpAPI runs a remote MCP server at sharpapi.com/mcp that exposes every endpoint as a tool, with OAuth or API key sign-in."),
        ("Is SharpAPI good for writing product descriptions?", "It works, but in our test the output was much shorter than the length we asked for, so plan to add context and test on your own products first."),
    ],
    "related_review": ("/review/magai/", "Magai Review"),
    "related_best": ("/best/ai-tools-for-developers/", "Best AI Tools for Developers"),
    "footer_category": "More AI Developer Resources",
},
]

# Hands-on section inserted after the verdict box (template has no slot for it).
TEST_ROWS = [
    ("Review sentiment (3 reviews)", "Positive, negative and mixed dash cam reviews", "POSITIVE 80, NEGATIVE 85, NEUTRAL 0, each with per-topic sentiment, emotion, loyalty signal and a recommended action", "Best endpoint we tried"),
    ("Proofread", "One sentence with 6 grammar and spelling errors", "All 6 fixed: &ldquo;There are three plans to choose from, and the cheapest one doesn't include brand kits, which is a shame for agencies.&rdquo;", "Accurate"),
    ("Translate", "65-word review into Vietnamese and Spanish", "Meaning, numbers (900 words, four minutes, a third) and plan names kept in both languages", "Accurate"),
    ("AI-text detector", "Buzzword marketing sentence vs our own review text", "75% likely AI (flagged &ldquo;leveraging cutting-edge AI solutions&rdquo;) vs 10% for our text", "Sensible"),
    ("Spam detector", "Fake &ldquo;you won an iPhone&rdquo; message with a short link", "Fail, spam score 95, with a one-line reason", "Correct"),
    ("Product categories", "Rexing dual dash cam with GPS", "Dash Cams 10, Car Accessories 8.5, Vehicle Electronics 7.5, GPS Devices 6, Parking Monitors 5.5", "Useful"),
    ("Keywords", "Same 65-word review, max 8", "8 keywords, all on topic (Pictory, stock footage, captions, AI voice&hellip;)", "Fine"),
    ("Product description", "Dash cam specs, max_length 120", "One 20-word sentence", "Far shorter than asked"),
    ("Summarize", "65-word review, max_length 30", "&ldquo;Pictory creates short videos.&rdquo; (4 words)", "Too short to be useful"),
    ("SEO tags", "Our review paragraph about Pictory", "Title and description written as if by Pictory (&ldquo;Try our AI voice&rdquo;); og:url and og:image empty", "Needs context and editing"),
]


def hands_on_html(name):
    rows = "\n".join(
        f'            <tr><td style="padding:0.4rem;">{a}</td><td style="padding:0.4rem;">{b}</td><td style="padding:0.4rem;">{c}</td><td style="padding:0.4rem;"><strong>{d}</strong></td></tr>'
        for a, b, c, d in TEST_ROWS)
    return f'''
      <section id="hands-on-test" aria-label="Hands-on test" style="border:1px solid rgba(34,197,94,0.35);border-radius:12px;padding:1.1rem 1.25rem;margin:1.5rem 0;">
        <h2 style="margin-top:0;">We tested {name}: 19 jobs on November 29, 2026</h2>
        <p style="font-size:0.95rem;">We used our own trial account and a small Node.js script that submits each job, then polls the status URL. Across 19 jobs on 18 endpoints we used <strong>2,210 of 100,000 trial words</strong> (about 116 words per job). Every job had its result ready at our first status check, about 6 seconds after submitting, because the API asks you to wait 5 seconds before polling.</p>
        <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:0.88rem;min-width:620px;">
          <thead><tr><th style="text-align:left;padding:0.4rem;">Endpoint</th><th style="text-align:left;padding:0.4rem;">What we sent</th><th style="text-align:left;padding:0.4rem;">What came back</th><th style="text-align:left;padding:0.4rem;">Our take</th></tr></thead>
          <tbody>
{rows}
          </tbody>
        </table>
        </div>
        <p style="font-size:0.9rem;margin:0.75rem 0 0;">We also tried the job description, related skills, paraphrase and thank-you email endpoints; all returned usable text. <strong>Bottom line:</strong> use SharpAPI for classification, moderation, proofreading and translation, where the JSON structure saves real work; treat its generated copy as a short first draft.</p>
      </section>
'''


FACTS_HTML = '''
      <section id="facts-checked" aria-label="Facts checked" style="border:1px solid rgba(99,102,241,0.35);border-radius:12px;padding:1.1rem 1.25rem;margin:1.5rem 0;">
        <h2 style="margin-top:0;font-size:1.15rem;">Facts checked on November 29, 2026</h2>
        <p style="font-size:0.9rem;margin:0 0 0.75rem;">Prices are from SharpAPI's pricing page (sharpapi.com/en/pricing) on the date above. Speed and word counts are from our own test the same day.</p>
        <ul style="font-size:0.9rem;margin:0;padding-left:1.1rem;">
          <li><strong>Short answer:</strong> SharpAPI turns common AI tasks into JSON endpoints. It was fast and accurate for sentiment, proofreading and translation in our test, and weak at long generated copy.</li>
          <li><strong>Trial:</strong> 14 days, 100,000 words, no credit card.</li>
          <li><strong>Cheapest plan:</strong> Build, $50 a month for 250,000 words (about $0.20 per 1,000 words).</li>
        </ul>
      </section>
'''

GO_PAGES = [
{
    "slug": "sharpapi", "name": "SharpAPI",
    "dest": REVIEWS[0]["go_dest"],
    "title": "SharpAPI — 14-Day Free Trial — Redirecting | RankerToolAI",
    "heading": "AI endpoints that return clean JSON &mdash; try SharpAPI free",
    "sub": "Sentiment, translation, proofreading, product categories, resume parsing and more, ready to call from your app.",
    "badge_num": "100k", "badge_label": "Free Trial Words", "badge_note": "14 days &middot; no credit card",
    "color_bg": "#0b1220", "color_card": "#111a2e", "color_border": "#22304f",
    "color_accent": "#3b82f6", "color_accent2": "#2563eb", "badge_class": "blue",
    "benefits": [("💬", "Review sentiment", "Per-topic results"),
                 ("🌐", "Translation", "80+ languages"),
                 ("🧾", "Resume &amp; invoice parsing", "PDF to JSON"),
                 ("🔌", "SDKs + MCP", "PHP, Python, Node")],
    "cta_text": "Start the Free Trial &rarr;",
    "countdown_note": "Redirecting to SharpAPI",
    "footer_links": [("/review/sharpapi/", "Full SharpAPI review"), ("/best/ai-tools-for-developers/", "Best AI tools for developers")],
    "tool_category": "AI API",
},
]
