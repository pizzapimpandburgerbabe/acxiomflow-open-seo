# AcxiomFlow audit coverage incident — 8 December 2026

The December 6 audit (71f60c9f-6df0-4a4e-8c16-d7c0a6e0e241) recorded 120 attempted URLs: 48 HTTP 200 and 72 status-zero transport failures. 69 failures took exactly 1000 ms. All 72 failed URLs subsequently returned HTTP 200 via independent authenticated Vercel fetches (nine sampled earlier; remaining 63 checked December 8). Booking query variants intentionally canonicalize to /book.

A controlled December 8 audit (6959c852-64f5-4ed6-9d5b-94faea97df00, 120-page limit, no Lighthouse) reproduced 48 successes and 72 transport errors. Two newly affected URLs also returned HTTP 200 independently. Neither the transport exception nor deployed worker version is confirmed: the current repository uses a 15-second fetch timeout, and Cloudflare runtime logs are not accessible from this session. Do not infer a one-second configured timeout or change working site routes.

Confirmed defect: the issue view and MCP issue response can imply a clean report when many recorded pages are unreadable. This change exposes coverage independently of workflow status/issue count, removes the success treatment of zero issues with incomplete coverage, and adds tests. It does not change retry policy, crawler credentials, worker configuration, audit history or website content. A classified HTTP response can include an actual HTTP error or redirect; it is not necessarily HTTP 200. Coverage refers to recorded URLs, not the entire site.

Recovery: inspect actual deployed worker version and workflow exception logs, compare request timing, concurrency, throttle and upstream response behavior; only then change retry/concurrency or timeouts if justified. Weekly SEO job must record coverage and independently retest status-zero URLs in small bounded batches, flag partial evidence, and preserve budget and publication gates. No paid keyword or AI visibility calls required.

Feature PR requires CI and deployment review; this note is not evidence of a live Cloudflare fix.

## Cloudflare diagnostic follow-up

Read-only access confirmed 72 warning events in the December 8 audit window, all sampled stacks at fetchPage; deployed audit worker version 18358ef1-fe46-4805-bcb7-f7e0798adf39 contains AbortSignal.timeout(15000) and a default 1000 ms origin request interval. Raw event retrieval fails when Workflow records lack requestId; aggregate counts and message values work, but exception name/message were absent. Root cause remains unproven. Do not mistake pacing for a configured fetch timeout.

Add one bounded retry for a transient fetch rejection (TypeError or recognized network/timeout/abort Error), using the existing throttle/deadline, fresh signal, and separate 429 budget. No additional retry for returned 401/403/404 or arbitrary errors. Emit explicit structured error names, URL-redacted messages and duration without request headers/query values. Regression tests cover successful retry, repeated rejection, deadline, unexpected error and 403 after retry. No concurrency or timeout increase. This is a proposed resilience fix, not evidence that the underlying production failures are resolved. Require full CI, authorized isolated Worker deployment, and a matched 120-page post-deploy audit before sign-off.
