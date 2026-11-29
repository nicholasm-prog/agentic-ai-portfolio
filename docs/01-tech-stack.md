# 01 — Tech Stack & Tools

## Project repositories

| Need | Tool | Notes |
|---|---|---|
| Code hosting | **GitHub** (public repos) | One repo per project |
| Version control | **Git** + **GitHub Desktop** (optional GUI) | |
| Docs | **Markdown** `README.md` | GitHub renders it as the repo's front page |
| Diagrams | **Mermaid** | Write diagrams as text; GitHub renders them |
| CI | **GitHub Actions** | Lint/test on every push, show a badge |
| Secrets | `.env` (local, never committed) + **GitHub Secrets** | See `07-security.md` |
| License | **MIT** | Lets people view and reuse your code |

## Portfolio website

| Layer | Pick | Why |
|---|---|---|
| Framework | **Astro** | Fast static site, built for content, supports MDX |
| Styling | **Tailwind CSS** | Utility classes, quick clean design |
| Content | **MDX** (Markdown + components) | One file per project page |
| Interactive bits | **React** islands inside Astro | Small "try it" demos on mock data |
| Diagrams | **Mermaid** (or Excalidraw exports) | Same diagrams as the READMEs |
| Repo stats | **GitHub REST API** at build time | Stars, languages, last update |
| Hosting | **Vercel** (free) | Auto-deploy on push, preview links |
| Analytics | **Vercel Analytics** or **Plausible** | Privacy-friendly |
| Domain | Any registrar (Cloudflare, Namecheap, Vercel) | e.g. `yourname.dev` |

## Demo & media tools

| Need | Tool |
|---|---|
| Screen video | **OBS Studio** (free) or **Loom** |
| GIFs | **ScreenToGif** (Windows), **Kap** (Mac), **Peek** (Linux) |
| Terminal recordings | **asciinema** or **VHS** |
| Screenshots with nice frames | **Shots.so** or **CleanShot** |
| Diagrams (visual) | **Excalidraw**, **draw.io** |
| Video compression | **HandBrake** (keep files small) |

## Local setup (install once)

1. **Git** — https://git-scm.com
2. **Node.js LTS** (v20 or newer) — https://nodejs.org
3. **VS Code** — https://code.visualstudio.com
   - Extensions: Astro, Tailwind CSS IntelliSense, MDX, Markdown Preview Mermaid Support, GitLens
4. **GitHub CLI** (`gh`) — https://cli.github.com (optional, speeds things up)

Check your installs:

```bash
git --version
node --version
gh --version
```
