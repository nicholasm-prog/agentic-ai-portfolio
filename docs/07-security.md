# 07 — Secrets & Safety (read before making anything public)

Public repos are scanned by bots within minutes. A leaked API key can be abused and run up bills.

## Never commit
- API keys and tokens (OpenAI/Anthropic, Trello, LinkedIn, X, Meta, GitHub, and so on)
- `.env` files, `credentials.json`, `token.json`, OAuth secrets
- Real customer or personal data, private board contents, real email addresses
- Hard-coded passwords and database connection strings

## Do instead
- Keep secrets in `.env` (listed in `.gitignore`) and commit `.env.example` with fake values only.
- Read them in code with `process.env.TRELLO_API_KEY`.
- For CI or deploys, use **GitHub → Settings → Secrets and variables → Actions** or **Vercel → Environment Variables**.

## Scan before your first public push
Install **gitleaks** (https://github.com/gitleaks/gitleaks), then from inside the repo:

```bash
gitleaks detect --source . -v
```

This scans the *whole history*, not just the current files.

## If a secret was ever committed
1. **Revoke / rotate the key** at the provider. Do this first. Deleting the file isn't enough, because it stays in the git history.
2. Remove it from history (`git filter-repo` or BFG), or start a fresh repo from a clean copy.
3. Turn on **Settings → Code security → Secret scanning and Push protection** (free for public repos).

## Pre-publish checklist
- [ ] `gitleaks` reports no leaks
- [ ] `.env` is in `.gitignore`
- [ ] `.env.example` has only placeholders
- [ ] Sample data is fake
- [ ] Push protection is on
