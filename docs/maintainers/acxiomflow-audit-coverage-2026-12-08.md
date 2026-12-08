# AcxiomFlow audit coverage incident — 8 December 2026

The December 6 audit (71f60c9f-6df0-4a4e-8c16-d7c0a6e0e241) recorded 120 attempted URLs: 48 HTTP 200 and 72 status-zero transport failures. 69 failures took exactly 1000 ms. All 72 failed URLs subsequently returned HTTP 200 via independent authenticated Vercel fetches (nine sampled earlier; remaining 63 checked December 8). Booking query variants intentionally canonicalize to /book.

A controlled December 8 audit (6959c852-64f5-4ed6-9d5b-94faea97df00, 120-page limit, no Lighthouse) reproduced 48 successes and 72 transport errors. Two newly affected URLs also returned HTTP 200 independently. Neither the transport exception nor deployed worker version is confirmed: the current repository uses a 15-second fetch timeout, and Cloudflare runtime logs are not accessible from this session. Do not infer a one-second configured timeout or change working site routes.

Confirmed defect: the issue view and MCP issue response can imply a clean report when many recorded pages are unreadable. This change exposes coverage independently of workflow status/issue count, removes the success treatment of zero issues with incomplete coverage, and adds tests. It does not change retry policy, crawler credentials, worker configuration, audit history or website content. A classified HTTP response can include an actual HTTP error or redirect; it is not necessarily HTTP 200. Coverage refers to recorded URLs, not the entire site.

Recovery: inspect actual deployed worker version and workflow exception logs, compare request timing, concurrency, throttle and upstream response behavior; only then change retry/concurrency or timeouts if justified. Weekly SEO job must record coverage and independently retest status-zero URLs in small bounded batches, flag partial evidence, and preserve budget and publication gates. No paid keyword or AI visibility calls required.

Feature PR requires CI and deployment review; this note is not evidence of a live Cloudflare fix.
