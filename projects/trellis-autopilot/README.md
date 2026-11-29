# Trellis Autopilot Postings

> Trellis creates social media posts from the information customers give it about their business and services.

![Demo](docs/demo.gif)

**[Project page](https://yourname.dev/projects/trellis-autopilot) · [Video walkthrough](https://...)**

---

## Why
Small businesses know they should post regularly, but writing fresh posts every week takes time they don't have, and the posts often end up generic.

With Trellis, a business describes itself once: what it does, its services, who its customers are, and how it likes to sound. Trellis then writes posts specific to that business, so it keeps posting without starting from a blank page each time.

## How it works

```mermaid
flowchart LR
  C[Customer fills in<br/>business profile] --> P[Trellis builds a<br/>content plan]
  P --> G[AI writes posts<br/>for each platform]
  G --> R{Customer review<br/>TODO: confirm}
  R -->|Approved| S[Schedule]
  R -->|Edit| G
  S --> PUB[Publish on autopilot]
```

1. **Business profile.** The customer gives Trellis the details: business name, services, audience, location, tone of voice, current offers.
2. **Plan.** Trellis decides what to post about, rotating through the services, offers, tips and seasonal topics.
3. **Write.** The AI writes each post in the business's tone, fitted to each platform's length and style, with hashtags and a call to action.
4. **Review.** TODO: confirm whether customers approve posts before they go out, or whether they post automatically.
5. **Schedule and publish.** Approved posts go out on schedule ("autopilot"). TODO: which platforms.

## Features
- ✅ Turns one business profile into a steady stream of posts
- ✅ Posts written in the business's own tone of voice
- ✅ Adapts each post to the platform
- ✅ Rotates topics so posts don't repeat
- ✅ Demo mode with a fictional business
- 🚧 TODO: next feature (e.g. images, performance tracking)

## Quick start

### Demo mode (no accounts needed)
```bash
git clone https://github.com/nicholasm-prog/trellis-autopilot.git
cd trellis-autopilot
npm install
cp .env.example .env
DEMO_MODE=true npm start
```
Demo mode reads the fictional business in `sample-data/business-profile.json` and shows the posts it would create (see `sample-data/example-posts.md`). Nothing is published.

### Live
1. Add `AI_API_KEY` to `.env`.
2. Add credentials for each platform you post to.
3. Run `npm start`.

## Configuration
| Variable | Required | Description |
|---|---|---|
| `DEMO_MODE` | no | `true` uses the sample business and never publishes |
| `AI_API_KEY` | yes (live) | Key from your AI provider |
| `LINKEDIN_ACCESS_TOKEN` etc. | per platform | TODO: list the platforms Trellis posts to |

## Tech stack
- TODO: language and framework
- TODO: AI model or provider
- TODO: scheduler and publishing APIs
- TODO: how customers enter their info (form, dashboard, chat)

## Limitations & roadmap
- TODO

## License
MIT
