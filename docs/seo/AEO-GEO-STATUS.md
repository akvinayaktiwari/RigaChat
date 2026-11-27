# AEO / GEO Status — vyostra.com

**The one file to read first.** What has shipped for search and answer-engine visibility, what is left, and who has to do it. Last updated: 2026-11-28. Next steps: `HANDOFF-2026-10-05.md` and, for the global market move, `GLOBAL-MARKET-HANDOFF.md`.

How to keep it current: when something ships, move its row from "To do" to "Implemented" with the date. Do not record plans here; plans live in the documents listed at the bottom.

Framing: Google's own guidance is that optimizing for AI search is ordinary SEO. A page must be indexed and snippet-eligible in Google Search before it can appear in AI Overviews or AI Mode. `llms.txt` and schema added "for AI" are not Google levers.

---

## Where things stand

| Measure | Value | Date | Note |
|---|---|---|---|
| GEO readiness (estimate) | 71 / 100 | 2026-10-02 | From `GEO-ANALYSIS-2026-10-02.md`, before the feature-page rebuild. Baseline was 63 on 2026-09-19. |
| Indexed in Google | 7 of 8 key pages | 2026-10-23 | Search Console verified (Domain property, since 2026-10-05). Sitemap read 2026-10-11, 53 pages discovered. `/features/whatsapp/` was "Discovered - currently not indexed"; indexing requested 2026-10-13. Source: `COWORK-REPORT-2026-10-23.md`. |
| Search clicks, 30 days | 10 | 2026-11-08 | Search Console, 8 Oct to 7 Nov. Impressions come mostly from India (327), the UAE (147) and the UK (99). Most pages sit at positions 20 to 70: authority, not content, is the limit (0 third-party referring domains). From the 2026-11-08 audit, run without OpenSEO (out of credits), so it has no fresh volume or backlink data. |
| Public pages in the sitemap | 63 | 2026-10-22 | Counted from the built `sitemap.xml`. Adds `/glossary/` and the posts written since 2026-10-07. |
| Blog posts | 56 | 2026-11-28 | Eighteen global posts released 2026-11-28 (one commit dated each day 11 to 28 November; every post's on-page date is the real release date, 28 November), written by the `blog-writer` agent with no keyword data behind them (OpenSEO out of credits). Five carry "2027" in the title, all forward-looking guides. New posts from here on come from the `/publish-blog` skill. Two global posts added 9 and 10 November (lead management software; real estate CRM for small agencies), and nine more between 18 October and 1 November. Two global posts added 2026-10-22 (WhatsApp Business app vs API; chatbot greeting messages). Two global posts added 2026-10-06 (AI sales agent: what it can and cannot do; Trakheesi permit for property ads, limited to what the Dubai Land Department's service page states). Two market posts written 2026-10-06 (real estate CRM for Dubai brokers; WhatsApp automation for small business in India). Three global pillars published 2026-10-06 (WhatsApp CRM, real estate chatbot guide, AI receptionist vs website voice agent). Four published 2026-10-05: Meta lead ads auto-reply, click-to-WhatsApp vs lead forms, real estate chatbot qualification questions, and what a CRM chatbot is. |
| Mobile LCP (lab) | about 1.7 s | 2026-10-02 | Was 2.3 s on the homepage and 3.25 s on a post. No field data yet. |
| Lighthouse accessibility | 100 | 2026-10-02 | On every public page audited. |
| Real referring domains | 2 verified, both our own (qdnco.com homepage, followed; GitHub profile, nofollow) | 2026-10-08 | Not in the Common Crawl graph; all six competitors checked are. No third-party link found. Full counts need Moz/Bing keys or OpenSEO credits. |
| Brand presence off-site | LinkedIn, X and GitHub | 2026-10-06 | X account `x.com/vyostra_ai` added. Nothing on YouTube, Reddit or Wikipedia. |

---

## Implemented

### Crawling and rendering

| What | Shipped |
|---|---|
| Every marketing page prerendered to static HTML; nothing depends on JavaScript | 2026-09 |
| `robots.txt` allows `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, and the training crawlers; app and API paths disallowed | 2026-09 |
| `sitemap.xml` generated from one page list, real `lastmod` on all 22 URLs, blog index and homepage dated from the newest post | 2026-10-02 |
| `llms.txt`, generated from the same list as the sitemap | 2026-10-02 |
| CloudFront function: bare URLs 301 to the trailing-slash form; `www` 301s to the apex | 2026-10-02 |
| CloudFront function republished to live with the free tools' routes: `/tools/...` and `/docs/...` now redirect to their trailing-slash form and are served as prerendered pages. All routing cases passed against CloudFront's own runtime first, and the three newest tools redirect correctly on the live site. CI does not ship the function, so run `./scripts/deploy-cloudfront-function.sh` again whenever `viewer-request.js` or its prerendered prefixes change | 2026-10-07 |
| Titles at 60 characters or fewer, descriptions within limits, with a guard test | 2026-09-19 |
| App shell title (`index.html`, shown on login, signup and the dashboard) matches the homepage title; it still said "AI Chatbot with Native CRM" | 2026-10-05 |
| A missing file or a missing URL under a prerendered path returns 404 with the site's own not-found page (`noindex`), not the homepage | 2026-10-02 |
| Internal links point at the trailing-slash URL. 1,904 of 2,529 had linked the bare form, which 301s, and Search Console was reporting both forms as separate pages (`/tools/whatsapp-fonts` 175 impressions, `/tools/whatsapp-fonts/` 70). The prerender now fails the build on any link to a prerendered page without its slash (`src/lib/internal-links.ts`). Route names used as keys (`featurePath`, `relatedFeatures`, `route`) keep the router's slashless form | 2026-11-08 |
| Login, signup, forgot-password, reset-password and verify-email screens carry `noindex` and their own titles. They are served from the app shell and had answered with the homepage's title; `/login` was showing in Search Console | 2026-11-08 |
| Docs titles fit in 60 characters: `docDocumentTitle()` shortens or drops the " \| Vyostra AI Docs" suffix before the keyword title. All seven had run 64 to 73 | 2026-11-08 |

### Structured data

| Page | Schema | Shipped |
|---|---|---|
| Homepage | `Organization`, `WebSite`, `SoftwareApplication` with three `Offer`s from the pricing constants, founders as `Person` with LinkedIn `sameAs` | 2026-10-02 |
| Blog posts | `BlogPosting` with `Person` author, `datePublished`, `dateModified`; `FAQPage`; `BreadcrumbList` | 2026-10-02 |
| Blog index | `Blog` with an `ItemList` of every post | 2026-10-02 |
| About | `AboutPage`, `Organization`, both founders | 2026-10-02 |
| Pricing, FAQ | `WebPage`, `FAQPage`, `BreadcrumbList` (pricing also `SoftwareApplication`) | 2026-10-02 |
| Five feature pages | `WebPage`, `FAQPage`, `BreadcrumbList` | 2026-10-02 |
| Zoho CRM integration page | `WebPage`, `FAQPage`, `BreadcrumbList` | 2026-10-03 |
| Meta Lead Ads integration page | `WebPage`, `FAQPage`, `BreadcrumbList` | 2026-10-03 |
| Integrations index | `WebPage`, `BreadcrumbList` | 2026-10-03 |
| Real estate industry page | `WebPage`, `FAQPage`, `BreadcrumbList` | 2026-10-05 |
| Contact | `ContactPage`, `BreadcrumbList` | 2026-10-04 |
| Careers, privacy policy, terms of service | `WebPage`, `BreadcrumbList` | 2026-10-04 |
| WhatsApp link generator | `WebPage`, `FAQPage`, `BreadcrumbList` | 2026-10-02 |
| Help | `FAQPage` | 2026-09-19 |

Rule held throughout: schema only for text the page shows. No ratings, no reviews.

### Content and citability

| What | Shipped |
|---|---|
| Developer docs at `/docs/`: seven prerendered pages (quickstart, API keys, REST reference, errors and rate limits, widget embeds, lead sync, building with Claude/ChatGPT/Cursor). Each opens with a 40 to 70 word answer, uses question headings, and publishes `TechArticle` + `FAQPage`. Listed in the sitemap and under "Developers" in `llms.txt`. A page is a directory under `frontend/src/content/docs/pages/`. Target query: "chatbot api" (about 260 searches a month in India, difficulty 12, measured 2026-10-05) | 2026-10-05 |
| "What is Vyostra AI?" definition block on the homepage | 2026-09-19, restyled 2026-10-02 |
| `/pricing/`, `/faq/`, `/features/voice-agent/` | 2026-10-02 |
| Chat agent, WhatsApp, CRM and forms pages rebuilt: definition in the first paragraph, question H2s, five visible FAQ answers each | 2026-10-02 |
| Free tool: `/whatsapp-link-generator/` | 2026-10-02 |
| Free tools hub `/tools/` (`CollectionPage` + `ItemList`) and a Free Tools footer column. The hub, the footer, the sitemap and `llms.txt` all read `frontend/src/lib/free-tools.ts` | 2026-10-06 |
| Free tool: `/tools/whatsapp-qr-code-generator/`. Primary keyword "whatsapp qr code generator". PNG and SVG, drawn in the browser; an optional "Made with vyostra.com" line under the code, on by default. The link generator's new "Get QR code" button opens it with the number filled in | 2026-10-06 |
| Free tool: `/tools/whatsapp-text-formatter/`. Primary keyword "whatsapp text formatter", secondary "whatsapp bold text". The syntax restates WhatsApp's help article, checked 2026-10-06 | 2026-10-06 |
| Every tool page publishes `WebApplication` (free offer), `BreadcrumbList` (Home > Free tools > page) and `FAQPage`, and sends analytics only `tool_used` and `tool_cta_click` with the tool's name | 2026-10-06 |
| Zoho CRM integration page: `/features/zoho-crm/` | 2026-10-03 |
| Meta Lead Ads integration page: `/integrations/meta-lead-ads/`, with an index at `/integrations/`. Every claim rechecked against the backend on 2026-10-05 | 2026-10-03 |
| WhatsApp and Zoho CRM have no page under `/integrations/` on purpose: the index links each to its feature page, so two pages do not compete for one search | 2026-10-03 |
| Author byline, "Updated" date and four fixed categories on posts | 2026-10-02 |
| Question H2s in posts; Meta and WhatsApp primary sources cited in the WhatsApp post | 2026-09-19 |
| Question sub-headings in the two long sections of the WhatsApp post. The pilgrimage post needed none: its long block is a data table and its sections already carry sub-headings | 2026-10-04 |
| Footer links the company's LinkedIn and X profiles on every public page; the Organization `sameAs` reads the same list, and every page carries `twitter:site` | 2026-10-06 |
| Internal links: help in the footer, feature pages to related posts, latest posts on the homepage, related posts on each post | 2026-09-19 |
| The WhatsApp real estate post links the two ad-lead posts from its lead-source table | 2026-10-05 |
| `/glossary/` (to-do 37): 26 terms, each under its own fragment, published as a `DefinedTermSet` of `DefinedTerm`s read from the same list the page renders (`frontend/src/content/glossary.ts`). Definitions describe the category, not Vyostra AI. Linked from the footer, in the sitemap and `llms.txt`. `Glossary.test.tsx` fails on a term the page does not show or a link to a route the site does not serve. The CloudFront function was republished the same day; bare `/glossary` 301s to `/glossary/` | 2026-10-22 |
| `/blog/whatsapp-business-app-vs-api/` (to-do 35, global, the last competitor-free comparison). Every platform figure read at Meta's developer docs in October 2026, including the 1 October 2026 change that made service replies chargeable past 1,000 a month per number. The app's linked-device count and broadcast-list size are left out: WhatsApp's help pages render client-side and could not be read, and third-party figures disagree | 2026-10-22 |
| `/blog/chatbot-greeting-message-examples/` (global how-to behind the greeting and widget trigger settings). The four triggers are exactly the four `widget.js` implements; says exit intent is desktop-only because it fires on mouse position | 2026-10-22 |
| Three more global posts, 30 October to 1 November: `/blog/chatbot-vs-faq-page/`, `/blog/how-many-fields-should-a-lead-form-have/` and `/blog/how-to-get-more-leads-from-your-website/`. No sourced figures, so none quoted: per-field completion rates and conversion benchmarks could not be checked at a primary source. Form claims are the five field types and the button-opened pop-up; the voice agent is named as an English-first add-on | 2026-11-01 |
| Six global chatbot how-tos, one a day 24 to 29 October: `/blog/how-to-train-a-chatbot-on-your-website/`, `/blog/why-do-chatbots-make-things-up/`, `/blog/how-to-add-a-chatbot-to-your-website/`, `/blog/how-to-follow-up-with-a-chatbot-lead/`, `/blog/chatbot-lead-qualification-questions/` (global companion to the real estate one) and `/blog/how-to-test-a-chatbot-before-launch/`. Crawler claims match `crawler-service.ts` (up to 50 pages, blog/tag paths skipped, plain HTML only). No sourced figures, so none quoted; "reply fast" stays advice while to-do 17's speed-to-lead study is unchecked. Website-builder menu paths are given as where code usually lives, not verified live | 2026-10-29 |
| IndexNow push to Bing after each frontend deploy (to-do 33). The key file returns 200 on the live site | 2026-10-13 |
| Rich Results Test warnings cleared: post and docs dates are full ISO 8601 with a timezone, and the homepage plan offers no longer carry the `priceSpecification` Google's Software App validator rejected. The test (owner task 10, run by Cowork 2026-10-23) found no errors on the homepage or a post; the remaining warnings are `aggregateRating` (kept out: no real reviews) and a street address (only if the owner wants one public) | 2026-10-23 |
| `llms-full.txt`, the body text of every prerendered page, linked from `llms.txt` (to-do 34). Returns 200 on the live site. Still open: an identity and pricing block in `llms.txt` itself | 2026-10-13 |
| `/blog/chatbot-vs-live-chat/` (to-do 35, global; says the chat agent hands off a lead, not a live chat window, since no takeover exists) and `/blog/when-should-a-chatbot-ask-for-contact-details/` (global how-to behind the agent's "after N messages" setting). No sourced figures, so none quoted | 2026-10-18 |
| Category comparison post `/blog/lead-form-vs-chatbot/` (to-do 35, global): names no competitor, so it does not wait on owner task 7. No sourced conversion figures exist, so none are quoted; product claims match the live Forms and Chatbot feature pages | 2026-10-14 |
| Two global posts from the 8 November audit's content gaps: `/blog/what-is-lead-management-software/` (9 Nov; "lead management software", about 590 US a month, KD 22) and `/blog/real-estate-crm-for-small-agencies/` (10 Nov; "real estate crm", about 4,400 US a month, KD 36, the global companion to the Dubai post). No figures quoted. Both keep the Dubai post's limits (not a brokerage CRM, no portal import, English). Neither mentions Zoho (owner task 26), and neither claims WhatsApp alerts while template sends fail with 131042. Neither gives a status count: the dashboard has six (adds Site visit planned and Unqualified) but `/features/crm/` and the Dubai post still say four, so those two pages need correcting | 2026-11-10 |
| Snippet rewrites from Search Console (8 Oct to 7 Nov). Three posts ranked in the top 10 with almost no clicks: Facebook lead ads auto-reply (position 8.5, 288 impressions, 2 clicks), property enquiry reply (6.1, 50, 0; its query "how to respond to property enquiries faster" at 4.7) and click-to-WhatsApp vs lead forms (5.5, 24, 0). Titles now use the searched words and descriptions open with the answer. Same day: `/features/chatbot/` retitled "AI Chatbot for Your Website That Captures Leads" (it never said "chatbot"), and `/blog/` and `/help/` given titles that name their subject. Re-read their CTR after 28 days | 2026-11-08 |
| Two posts chosen from keyword data (OpenSEO, India): `/blog/real-estate-chatbot-lead-qualification-questions/` for "real estate chatbot" (about 480 searches a month) and `/blog/what-is-a-crm-chatbot/` for "crm chatbot" (about 90) | 2026-10-05 |
| Real estate industry page: `/industries/real-estate/`, linked from the footer. Written against the prebuilt real estate journey and its WhatsApp templates | 2026-10-05 |
| Help FAQs grouped under question headings | 2026-09-19 |

### Accuracy (claims removed or corrected)

| Claim | Fixed |
|---|---|
| "50,000+ leads", "94% resolution", "500+ businesses", review stars and avatars | 2026-09-20 |
| Leads can be filtered "by bot" | 2026-10-02 |
| "Average delivery time under 4 seconds" | 2026-10-02 |
| "Drag and drop" form builder | 2026-10-02 |
| Answers are "always accurate" | 2026-10-02 |
| Weekly WhatsApp report covers conversations and top agent | 2026-10-02 |
| "Every new lead" syncs to Zoho (only form and Meta lead ad leads do; chat and voice do not), and Zoho receives a "bot name" | 2026-10-03 |
| Homepage: a chat lead "Syncs to Zoho.", the voice agent has the "same CRM sync", and the Zoho card offers "Activity logging" and "Custom field mapping" (neither exists); Help: leads sync to "other tools" besides Zoho | 2026-10-03 |
| WhatsApp page named chat and form leads as the only ones that send an alert (Meta lead ad leads do too), and "any of your agents" read as including the voice agent, which alerts only on a handoff | 2026-10-05 |

### Global market (USD first, rupees as an India option)

The owner's decision on 2026-10-06: Vyostra AI sells globally and leads with US dollars. The first version of this work removed rupees entirely; the owner reversed that the same day, so a customer in India can still switch the price list to INR and pay by UPI, netbanking, RuPay or card. This matches `GLOBAL-MARKET-HANDOFF.md`.

| Item | Shipped |
|---|---|
| Every visitor opens on the USD price list; the timezone guess that showed rupees to visitors in India is gone. The currency switch stays, with US dollars first and India (₹) second, and `/pricing/` keeps the rupee line under each plan and the "cost in India" FAQ | 2026-10-06 |
| `POST /api/billing/subscribe` takes USD or INR. Rupee checkout was switched off for a short time on 2026-10-06 and restored the same day | 2026-10-06 |
| Shared pages read as global: footer, homepage "What is Vyostra AI", About (title, description and body), `llms.txt` summaries, Careers. Bangalore stays as the headquarters fact | 2026-10-06 |
| `Organization` schema has `areaServed: Worldwide`; `WebSite` and `BlogPosting` use `inLanguage: en` (was `en-IN`). No hreflang, on purpose: one English site | 2026-10-06 |
| Homepage walkthrough and feature-page mockups use a dollar budget, bedrooms and numbers from several countries instead of crore, BHK, NEET and +91 | 2026-10-06 |
| Every blog post declares a `market` (`global`, `us`, `uk`, `ca`, `au`, `ae`, `in`). The registry refuses a post without one. The label is printed beside the category, the index filters by it, and a market post publishes `spatialCoverage`. Six posts are `in`; three are `global` (the Facebook lead ads post lost "in India" from its title) | 2026-10-06 |
| WhatsApp link generator: the format answer names the country code for each market, and the picker leads with the US, UAE, UK, Australia, India and Canada | 2026-10-06 |
| Zoho CRM connects accounts in any Zoho data centre (US, EU, India, Australia, Japan, Saudi Arabia, Canada): the callback's `accounts-server` decides where the code is redeemed, and the data centre is stored with the tokens. **Not yet proven against a live non-India account**, so `/features/zoho-crm/` still says India only (owner task 26) | 2026-10-06 |
| Per-account default country for phone numbers (Settings). The WhatsApp button on a lead adds the account's own calling code to a number typed without one; an account that has not chosen keeps the old India assumption | 2026-10-06 |
| Two market posts from section B3: `/blog/real-estate-crm-dubai/` (post 5, UAE) and `/blog/whatsapp-automation-for-small-business-india/` (post 9, India). Each cites its local rule at the primary source, read on 2026-10-06: Dubai Land Department for advertising permits and the QR code, the UAE government portal for the data protection law, the DPDP Act section 6(1) for India. Both WhatsApp pillars link to them. The Dubai post says plainly that Vyostra AI does not import portal leads | 2026-10-06 |
| Three global pillar posts: `/blog/what-is-a-whatsapp-crm/`, `/blog/real-estate-chatbot-guide/` and `/blog/ai-receptionist-vs-website-voice-agent/`. The last one says plainly that Vyostra AI is not an AI receptionist. Each pillar links to its India posts and each India post links back | 2026-10-06 |
| Chat widget lays out right-to-left text correctly (each message takes its direction from its own first letter). Whether the agents ANSWER well in Arabic is still untested (owner task 31) | 2026-10-06 |
| Terms section 4 says prices are in USD and that customers in India can choose to pay in INR. The rest of the sentence, and the Privacy page, are unchanged pending legal review (owner task 25) | 2026-10-06 |

### Performance and accessibility

| What | Shipped |
|---|---|
| Dashboard code split from the marketing bundle | 2026-09-21 |
| Animation engine loaded as its own chunk | 2026-10-01 |
| Prerendered pages hydrate instead of rendering twice | 2026-10-02 |
| Fonts loaded from one request | 2026-10-02 |
| Contrast, heading order, labels and tap targets fixed across public pages and the dashboard | 2026-10-02 |
| Back/forward cache enabled for prerendered pages | 2026-10-02 |

### Measurement

| What | Shipped |
|---|---|
| GA4 on the marketing site only, never the dashboard | 2026-09 |
| Events: `generate_lead`, `sign_up`, `demo_chat_message`, blog view, read progress and CTA click, `whatsapp_link_copy` | 2026-09-20 to 2026-10-02 |
| `generate_lead` and `sign_up` marked as key events in GA4 | 2026-09-20 |
| CloudFront access logs for AI-crawler hits, read with `scripts/ai-crawler-hits.sh` | 2026-09-20 |

### Tests that hold this in place

| Test | Fails when |
|---|---|
| `page-accessibility.test.tsx` | A public page skips a heading level or has an unlabelled dropdown |
| `page-schema.test.tsx` | The about page or blog index loses its schema, or names something the page does not show |
| `feature-pages.test.tsx` | A feature page stops opening with an answer, drops its question headings, publishes FAQ schema for hidden text, or gives its schema a URL other than the one it is served on |
| `zoho-claims.test.ts` | Marketing copy, a published FAQ answer or an `llms.txt` line says leads reach Zoho without naming forms and Meta lead ads, or names chat, voice or WhatsApp as a source that syncs |
| `integrations.test.tsx` | An integration page stops opening with an answer, drops its limits, publishes FAQ schema for hidden text, or a second Zoho page appears under `/integrations/` |
| `app-shell-title.test.ts` | The title in `index.html` differs from the homepage title, or the shell gains a second title |
| `industries.test.tsx` | Two industries share an opening answer, an industry page drops its questions, flow or limits, links an unpublished post, or publishes FAQ schema for hidden text |
| `crawl-files.test.ts` | A sitemap URL has no route, no date, or no CloudFront prefix |
| `hydration-contract.test.ts` | The prerender and the browser stop rendering the same tree |
| `scripts/prerender.mjs` via `internal-links.ts` (a build failure, not a test) | Any rendered page links a prerendered route without its trailing slash |
| `search-snippet.test.ts` | A docs page title passes 60 characters or its description 160 (posts and marketing pages were already covered) |
| `SignupPage.test.tsx` | The signup screen loses `noindex` or its own title |

---

## To do

### Owner tasks (cannot be done from the repo)

| # | Task | Why it matters |
|---|---|---|
| 0b | A stable API hostname such as `api.vyostra.com` | The API is served from a Lambda Function URL, so the docs print no host and send developers to Settings for it. With a stable host the examples can be copy-paste complete. |
| 1a | In Search Console, request indexing for the pages reported under two URLs: `/tools/whatsapp-fonts/`, `/blog/chatbot-greeting-message-examples/`, `/blog/chatbot-vs-faq-page/`, `/blog/how-many-fields-should-a-lead-form-have/`, `/tools/real-estate-commission-calculator/`, `/whatsapp-link-generator/` | The internal links stopped pointing at the bare form on 2026-11-08; reindexing consolidates the split signals sooner. |
| 1 | Confirm `/features/whatsapp/` is indexed in Search Console | Indexing was requested 2026-10-13; it was the one key page not on Google. |
| 2 | Import the property into Bing Webmaster Tools (sign in with the Google account that owns Search Console, then "Import from Google Search Console") | Bing feeds ChatGPT Search and Copilot. Still blocked on the owner's sign-in as of 2026-10-23. |
| 3 | Create the Google API key and service account described in the setup notes | Lets Claude check index status per URL, real-user Core Web Vitals and search queries. |
| 4 | Rewrite the two public GitHub repo descriptions to match the site, or make the interview repo private | They rank first for the brand and say "solo founder" and "for Indian SMBs". |
| 5 | Record one product walkthrough for YouTube | No page has a video or an image; YouTube is the strongest measured correlate of AI visibility. |
| 6 | Directory listings: G2, Capterra, AlternativeTo, Product Hunt, Zoho Marketplace | First real referring domains. |
| 7 | Verify competitor facts for the comparison pages | Draft at `drafts/compare-pages.md`; every competitor cell is `TODO: verify`. |
| 8 | Register `message_index` as a GA4 custom metric | Collected but unreportable until then. |
| 9 | A client case study with real numbers | Needs a client's approval. |
| 10a | Check the Priya S. testimonial on the homepage | It says leads "from the AI agent" sync to Zoho. Chat leads do not sync; only form and Meta lead ad leads do. It is a customer's own quote, so it was left unchanged: confirm with her how leads reach her Zoho, then reword with her approval or drop the sentence. |

| 25 | Legal review of Terms and Privacy for international customers | Terms now says prices are in USD and that customers in India can choose to pay in INR; nothing else in it was changed. Privacy states data is held in `ap-south-1` (Mumbai), which needs a lawful transfer basis for EU/UK customers and a check against UAE data protection law. |
| 26 | Enable multi-data-centre on the Zoho OAuth client (Zoho API Console), then connect one zoho.com or zoho.eu account and sync one lead | The code is in place but unproven outside India. When enabling it, choose the same client ID and secret for every data centre: the code sends one secret to all of them. Once a non-India account syncs, the India-only sentence on `/features/zoho-crm/` can go and global content may mention Zoho. |
| 28 | A USD ad-spend figure for the Head of Sales bio on `/about-us/` | The "₹10L+ a month" figure was removed rather than converted. The bio now says "Has managed monthly ad spend for developers." |
| 29 | Confirm the "Real Estate Developer, Bengaluru" testimonial is real and approved | Left as it is. It is the one India-specific line still on the homepage. |
| 31 | Test the chat and voice agents in Arabic on a real bot | "arabic chatbot" has about 2,400 searches a month in the UAE. No Arabic claim may be published until this passes. |
| 32 | Decide telephony priority | "AI receptionist" is the largest query in the set (about 49,500 a month in the US) and means phone answering. Content must not call Vyostra AI an AI receptionist until phone answering is live. |

### Claude tasks, ready now

| # | Task | Note |
|---|---|---|
| 12 | Further industry pages (clinics, coaching institutes, home services and others) | The template and real estate shipped 2026-10-05. Each further industry needs copy from the owner: a content file in `frontend/src/content/industries/`, with nothing generated. |
| 13 | A top-level URL that matches no route (for example `/no-such-page`) returns 200 with the app shell, which then shows "not found" in the browser | A soft 404. Fixing it means teaching the CloudFront function which top-level paths the app really has. Low priority: nothing links to such URLs. |
| 14 | Embed the walkthrough video once it exists, with `VideoObject` | Depends on 5. |
| 15 | A diagram in each post, with `image` on `BlogPosting` | Needs design assets or a decision to draw them in SVG. |
| 16 | The next free tools in `FREE-TOOLS-HANDOFF.md` (UAE mortgage calculator next; it needs the Central Bank loan-to-value caps read at the primary source first) | The hub, QR code generator, text formatter, WhatsApp fonts, real estate commission calculator and open house sign-in sheet shipped 2026-10-06 and merged 2026-10-07. Their keyword difficulty could not be re-checked before building because OpenSEO was out of credits, so the handoff's figures were used; re-check when credits return. |
| 17 | The remaining five posts in `GLOBAL-MARKET-HANDOFF.md` section B3 | Posts 5 (Dubai CRM), 6 (Trakheesi), 9 (India WhatsApp automation) and 11 (AI sales agent) written 2026-10-06; a second Dubai CRM post written in parallel was dropped as a duplicate; keyword data for them could not be re-pulled because the OpenSEO account was out of credits. Three global pillars shipped 2026-10-06 (posts 1, 2 and 3). "Speed to lead" (post 4) is held: the HBR study it rests on is paywalled, so its figures could not be checked from the page and are not quoted. The market posts (UAE, US, UK, Australia, India) each cite a local rule (Trakheesi, TCPA, PECR, the Spam Act) that must be read at its primary source first. |
| 17a | Make `/industries/real-estate/` global with market sections | Waits for the market posts it would link to: no market section without three real posts behind it. The compliance line already names RERA and Trakheesi as examples. |
| 34a | An identity and pricing block at the top of `llms.txt` | The rest of to-do 34 shipped 2026-10-13. |
| 36 | `/answers/` hub, one question per URL, from keyword data | `QDNCO-LEARNINGS.md` item 1. Needs a keyword pull first (OpenSEO). |
| 38 | A required "Limits" field in the blog template, enforced by the registry test | `QDNCO-LEARNINGS.md` item 8. |

### Blocked

| # | Task | Blocked on |
|---|---|---|
| 18 | Comparison pages | Owner task 7. |
| 19 | Outside sources and first-hand evidence for the two voice posts that cite none | Real measurements or transcripts from the owner. |
| 20 | Sources for the pilgrimage post's figures | The owner's source list. |
| 21 | Change "Gupshup" wording in `/faq/`, `/help/`, `/features/whatsapp/` and `llms.txt` | Accurate today. Change all four together when the Meta direct route opens to clients, after WhatsApp App Review. |
| 22 | `purchase` event | A first real charge. Charges can be in USD or INR, so the INR currency trap in `prompt-analytics.md` still applies. |
| 23 | Striking-distance work and the weekly scoreboard | Search Console data (owner task 1). |
| 24 | Three posts a week from the clusters | Keyword validation, which needs Search Console or a keyword tool. |

---

## Related documents

| File | What it is |
|---|---|
| `docs/seo/QDNCO-LEARNINGS.md` | What qdnco.com does that this site should borrow, and what not to copy |
| `docs/seo/COWORK-REPORT-2026-10-23.md` | Cowork's report back on that handoff: Search Console, IndexNow, Rich Results, and which owner tasks are blocked on a login |
| `docs/seo/COWORK-HANDOFF-2026-10-13.md` | Owner-side tasks (Search Console, Bing, profiles) written for Cowork, with the report-back format |
| `docs/seo/GEO-ANALYSIS-2026-10-02.md` | Latest scored analysis, with per-crawler access and passage-level detail |
| `docs/seo/GEO-AUDIT-2026-09-19.md` | The baseline audit (63/100) and its commit record |
| `docs/seo/GEO-FIX-PLAN.md` | The original fix plan and its progress log |
| `docs/seo/GLOBAL-MARKET-HANDOFF.md` | The global market handoff: markets, keyword data and the first twelve posts |
| `docs/SEO_AEO_HANDOFF.md` | The handoff this round of work started from, with a status section |
| `docs/SEO_GROWTH_PLAN.md` | The 6-month growth plan: clusters, programmatic pages, authority |
| `docs/seo/drafts/compare-pages.md` | Comparison page drafts, unpublished |
| `docs/seo/CONTENT-STRATEGY.md`, `docs/seo/research/` | Content markets and keyword clusters |
| `prompt-analytics.md` | Analytics rules and traps |
