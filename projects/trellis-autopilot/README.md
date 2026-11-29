# Trellis Autopilot Postings

> TODO: one sentence. For example: "Write a post as a card on a board; Autopilot formats it and publishes it on schedule."

![Demo](docs/demo.gif)

**[Project page](https://yourname.dev/projects/trellis-autopilot) · [Video walkthrough](https://...)**

## Why
TODO: posting by hand across platforms is slow and easy to forget. Autopilot turns a board into a content calendar that publishes itself.

## How it works

```mermaid
flowchart LR
  S[Schedule / trigger] --> F[Fetch cards in 'Ready' list]
  F --> X[Format / AI polish]
  X --> P[Publish to platform]
  P --> M[Move card to 'Posted' + log]
```

1. **Trigger:** TODO (cron schedule, webhook, or GitHub Actions on a timer).
2. **Fetch:** reads cards from the "Ready to post" list (title = headline, description = body, attachment = image).
3. **Format:** TODO (adds hashtags, trims to platform limits, optional AI rewrite).
4. **Publish:** TODO (which platforms and APIs).
5. **Track:** moves the card to "Posted" and comments with the post link.

## Features
- TODO
- TODO

## Quick start

### Demo mode (no accounts needed)
```bash
git clone https://github.com/nicholasm-prog/trellis-autopilot.git
cd trellis-autopilot
npm install
cp .env.example .env
DEMO_MODE=true npm start
```
Demo mode reads `sample-data/board.json` and prints what it **would** post instead of publishing.

### Live
1. Get a Trello API key and token: https://trello.com/power-ups/admin
2. Get credentials for each posting platform you use.
3. Fill in `.env` and run `npm start`.

## Configuration
| Variable | Required | Description |
|---|---|---|
| `DEMO_MODE` | no | `true` uses `sample-data/` and never posts |
| `TRELLO_API_KEY` | yes (live) | Trello API key |
| `TRELLO_TOKEN` | yes (live) | Trello user token |
| `TRELLO_BOARD_ID` | yes (live) | Board to read from |
| `LINKEDIN_ACCESS_TOKEN` | optional | Only if posting to LinkedIn |

## Tech stack
- TODO

## Limitations & roadmap
- TODO

## License
MIT
