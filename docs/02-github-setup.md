# 02 — GitHub Setup

## Account and profile
1. **Settings → Public profile**: photo, display name, short bio (what you build), location, website (the portfolio URL once it's live).
2. **Settings → Password and authentication**: turn on 2FA.
3. **Settings → Emails**: tick "Keep my email addresses private" so commits use a `noreply` address.

## Profile README (your GitHub "home page")
1. Create a new **public** repo with **exactly** your username as its name.
2. Add `README.md` from `templates/PROFILE_README.md`, then fill it in.
3. It appears at the top of `github.com/nicholasm-prog`.

## Create a project repo

### In the browser
1. **New repository**, then fill in:
   - Name: short, lowercase, hyphens (`trellis-autopilot`)
   - Description: one line saying what it does
   - Visibility: **Public**
   - Do not tick "Add README" if you're pushing existing code.
2. Follow the "push an existing repository" commands GitHub shows you.

### With the GitHub CLI
```bash
cd path/to/your/project
```
```bash
git init && git add . && git commit -m "Initial commit"
```
```bash
gh repo create trellis-autopilot --public --source=. --push --description "AI social media posts from customer business info"
```

## Polish each repo (right side of the repo page → ⚙ next to "About")
- Description and website link (the project's page on your portfolio)
- **Topics**: 4–8 tags such as `automation`, `ai`, `social-media`, `nodejs`, `typescript`
- Untick Packages and Environments if you don't use them

## Pin your best repos
Profile → **Customize your pins** → choose up to 6.

## Naming conventions
| Item | Convention | Example |
|---|---|---|
| Repo | `kebab-case` | `trellis-autopilot` |
| Branch | `main` | |
| Commit messages | imperative, short | `Add demo mode with sample business profile` |
| Releases | semver tags | `v1.0.0` |
