# 03 — Project Repo Standards

Every project repo should look like this:

```
project-name/
├── README.md            ← from templates/PROJECT_README.md
├── LICENSE              ← MIT
├── .gitignore           ← from templates/gitignore
├── .env.example         ← from templates/env.example (fake values only)
├── docs/
│   ├── demo.gif         ← 10–20 second loop, under 5 MB
│   ├── screenshot.png
│   └── architecture.md  ← longer explanation, if needed
├── sample-data/         ← mock inputs used by demo mode
├── src/                 ← the code
└── .github/
    └── workflows/
        └── ci.yml       ← lint/test on push
```

## README must answer, in this order
1. **What is it?** One sentence.
2. **Show me.** A demo GIF right under the title.
3. **Why?** The problem it solves.
4. **How does it work?** A Mermaid diagram and 3–6 steps.
5. **Try it.** Quick start, with demo mode first.
6. **Tech stack.** A short list.
7. **Configuration.** The env vars table, matching `.env.example`.
8. **Roadmap / limitations.** Be honest; it reads well.
9. **License and contact.**

## Quality bar (checklist)
- [ ] Someone new can run demo mode in under 5 minutes
- [ ] No secrets anywhere in the code or git history (`07-security.md`)
- [ ] The CI badge is green
- [ ] The GIF shows the result, not setup screens
- [ ] Links work (live demo, portfolio page)

## Starter CI workflow (`.github/workflows/ci.yml`, Node project)

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint --if-present
      - run: npm test --if-present
```

Badge for the README:

```md
![CI](https://github.com/nicholasm-prog/<repo>/actions/workflows/ci.yml/badge.svg)
```
