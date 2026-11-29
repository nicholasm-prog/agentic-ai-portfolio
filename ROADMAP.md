# Roadmap — do these in order

## Phase 1 — GitHub foundation (≈1 hour)
- [ ] Create / tidy your GitHub account: photo, name, bio, location, website link → `docs/02-github-setup.md`
- [ ] Create the profile repo (same name as your username) using `templates/PROFILE_README.md`
- [ ] Turn on 2-factor authentication

## Phase 2 — Project repos (≈2–4 hours per project)
For **each** project (ClaimPilot, Trellis Autopilot):
- [ ] Create a public repo with a clear name and one-line description
- [ ] Copy `templates/gitignore` → `.gitignore` and `templates/env.example` → `.env.example`
- [ ] **Scan for secrets before the first push** → `docs/07-security.md`
- [ ] Push the code
- [ ] Write `README.md` from `projects/<name>/README.md`
- [ ] Add a **demo mode** that runs on sample data (no real keys needed) → `docs/05-demo-guide.md`
- [ ] Record a demo GIF + a 60–90 second video
- [ ] Add a Mermaid "how it works" diagram
- [ ] Add a `LICENSE` (MIT is the common choice)
- [ ] Add repo topics (e.g. `ai`, `automation`, `social-media`, `nodejs`)
- [ ] Add a GitHub Actions workflow (lint/test) and its badge
- [ ] Pin the repo on your profile

## Phase 3 — Portfolio website (≈1 day)
- [x] Scaffold Astro + Tailwind in `site/` → `docs/04-website-setup.md`
- [x] Home page: intro + project cards
- [x] One page per project from `templates/CASE_STUDY.mdx`
- [ ] Embed demo videos/GIFs and diagrams
- [ ] About + contact page
- [x] Check it on a phone

## Phase 4 — Go live (≈1 hour)
- [x] Site lives in `site/` of this repo
- [x] Connected to Vercel with automatic deploys: https://agentic-ai-portfolio-three.vercel.app
- [ ] (Optional) Buy a domain and connect it
- [ ] Put the site link in your GitHub bio, LinkedIn and resume

## Phase 5 — Keep it fresh
- [ ] Add each new project the same way (repo → README → demo → site page)
- [ ] Revisit READMEs every few months; keep demos working
