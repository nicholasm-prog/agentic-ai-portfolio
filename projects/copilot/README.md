# Copilot

> TODO: one sentence. For example: "An AI assistant that helps <who> do <what> by <how>."

![Demo](docs/demo.gif)

**[Project page](https://yourname.dev/projects/copilot) · [Video walkthrough](https://...)**

## Why
TODO: what task does Copilot speed up, and what was painful before it?

## How it works

```mermaid
flowchart LR
  U[User request] --> C[Copilot app]
  C --> P[Build prompt + context]
  P --> AI[AI model API]
  AI --> R[Response / action]
  R --> U
```

1. **User asks:** TODO (chat box, command, browser extension?).
2. **Context gathered:** TODO (which files, data or history it adds).
3. **AI call:** TODO (which model or API, and why).
4. **Result:** TODO (an answer, an action taken, or a draft created).

## Features
- TODO
- TODO

## Quick start

### Demo mode (no API key)
```bash
git clone https://github.com/nicholasm-prog/copilot.git
cd copilot
npm install
cp .env.example .env
DEMO_MODE=true npm start
```
Demo mode replays saved responses from `sample-data/responses/`.

### Live
1. Add `AI_API_KEY` to `.env`.
2. Run `npm start`.

## Configuration
| Variable | Required | Description |
|---|---|---|
| `DEMO_MODE` | no | `true` replays canned responses |
| `AI_API_KEY` | yes (live) | Key from your AI provider |

## Tech stack
- TODO

## Limitations & roadmap
- TODO

## License
MIT
