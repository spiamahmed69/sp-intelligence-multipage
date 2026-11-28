# SP Intelligence — multi-page static SEO version

Bengali-first daily-briefing dashboard (same look as the live reference:
fixed white sidebar, Dhaka clock, BN/EN chrome toggle, KPI cards, CSS
bar/donut charts) — with **honest content only**.

## How to build

```
python3 build.py
```

Regenerates all pages + `sitemap.xml` + `robots.txt` from one template
in `build.py`. Pure static HTML + inline CSS/JS (the same CSS/JS are also
kept under `assets/` for reference). No backend, no database.

## Content

- **Home** — live Dhaka clock (Gregorian + Bangla + Hijri, Hijri labelled
  approximate), today's date, KPI cards counting only this site's own real
  content (25 explainers, 7 briefing days, 5 topics), bar/donut charts
  computed from those real counts, "Top 5 background explainers".
- **/daily/** — 7 daily briefing pages (22–28 Nov 2026), 5 topic explainers
  each (25 distinct explainers, some reused across days).
- **/topics/** — 5 topic pages (Bangladesh, Economy, Health, World,
  Technology) + 25 individual explainer pages under /explainers/.
- **/archive/**, **/methodology/**, **/about/**, **/contact/** (demo form),
  **/privacy/**, **/terms/**, **/developer/**, **/admin/** (demo-only,
  noindex, no backend — the form is disabled).

## Honest limits (read before claiming anything)

- **This is NOT a news site.** There is no live news feed. Every article
  is an original, timeless, general-knowledge background explainer,
  labelled "পটভূমি ব্যাখ্যা — সংবাদ নয়" (background explainer — not news).
- **No news from the reference was copied.** The live reference site's
  content is synthetic/fake news: invented sources, unverified political
  headlines, invented figures. None of its headlines, summaries, dates,
  figures, source names or quotes appear here.
- **No invented figures, events or sources.** No claims about real people,
  parties, governments or current events anywhere. Health writing is
  general educational information, not medical advice.
- The contact form is a demo (nothing is sent, no reply-time promise).
  The admin page is a demo with no backend.
- Base URL: https://sp-intelligence-bd.netlify.app
