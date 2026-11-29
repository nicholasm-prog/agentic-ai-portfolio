# Agentic AI Portfolio

**Live site:** https://agentic-ai-portfolio-three.vercel.app

This folder is the home base for building a public project portfolio:

- **One GitHub repository per project** (each is self-contained and public).
- **One portfolio website** that shows how each project works (demos, diagrams, write-ups).

## Folder map

```
portfolio/
├── README.md                  ← you are here (start here)
├── ROADMAP.md                 ← step-by-step checklist, in order
├── docs/
│   ├── 01-tech-stack.md       ← tools & tech stack, and why
│   ├── 02-github-setup.md     ← GitHub account, profile, repo setup
│   ├── 03-repo-standards.md   ← what every project repo must contain
│   ├── 04-website-setup.md    ← build the portfolio site (Astro + Tailwind)
│   ├── 05-demo-guide.md       ← record GIFs/videos, mock mode, diagrams
│   ├── 06-deploy.md           ← deploy to Vercel + custom domain
│   └── 07-security.md         ← secrets & keys: what never goes public
├── templates/
│   ├── PROJECT_README.md      ← copy into each project repo as README.md
│   ├── PROFILE_README.md      ← your GitHub profile page
│   ├── CASE_STUDY.mdx         ← one project page on the website
│   ├── env.example            ← copy as .env.example in each repo
│   └── gitignore              ← copy as .gitignore in each repo
├── projects/
│   ├── claimpilot/            ← drafts for the ClaimPilot project
│   └── trellis-autopilot/     ← drafts for the Trellis Autopilot Postings project
└── site/                      ← the portfolio website (Astro + Tailwind), see site/README.md
```

## How to use this

1. Read `docs/01-tech-stack.md` once so you know the pieces.
2. Work through `ROADMAP.md` top to bottom, ticking boxes as you go.
3. For each project, fill in the drafts in `projects/<name>/` and copy them into that project's repo.

## Projects

| Project | Repo name (suggested) | Status |
|---|---|---|
| ClaimPilot | [`claimpilot`](https://github.com/nicholasm-prog/claimpilot) (private) | Filled in from the code and pilot run |
| Trellis Autopilot Postings | `trellis-autopilot` | Draft (filled in) |

> To add a project: copy `projects/claimpilot/` to `projects/<new-name>/`, fill it in, and add a row above.
