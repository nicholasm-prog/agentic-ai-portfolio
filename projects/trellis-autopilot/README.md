# Trellis Autopilot Postings

> Trellis creates social media posts from the information customers give it about their business and services.

![Demo](docs/demo.gif)

**[Project page](https://yourname.dev/projects/trellis-autopilot) · [Video walkthrough](https://...)**

---

## Why
Small businesses know they should post regularly, but writing fresh posts every week takes time they don't have, and the posts often end up generic.

With Trellis, a business fills in a short onboarding form once, describing what it does, its services, who its customers are, and how it likes to sound. Trellis then writes posts specific to that business, so it keeps posting without starting from a blank page each time.

## How it works

```mermaid
flowchart LR
  C[Customer completes<br/>onboarding form] --> P[Trellis builds a<br/>content plan]
  P --> G[AI writes posts<br/>for each platform]
  G --> R{Customer<br/>approves?}
  R -->|Approved| S[Schedule]
  R -->|Changes needed| G
  S --> PUB[Publish on autopilot]
  PUB --> FB[Facebook]
  PUB --> IG[Instagram]
  PUB --> LI[LinkedIn]
  PUB --> GB[Google Business Profile]
  PUB --> TT[TikTok]
```

1. **Onboarding form.** The customer fills in an onboarding form once, giving Trellis the details: business name, services, audience, location, tone of voice, current offers.
2. **Plan.** Trellis decides what to post about, rotating through the services, offers, tips and seasonal topics.
3. **Write.** The AI writes each post in the business's tone, fitted to each platform's length and style, with hashtags and a call to action.
4. **Customer approval.** The customer reviews the drafted posts and approves them. Nothing is published without their approval.
5. **Schedule and publish.** Approved posts go out on schedule ("autopilot") to **Facebook, Instagram, LinkedIn, Google Business Profile and TikTok**.

## Features
- ✅ Turns one business profile into a steady stream of posts
- ✅ Customer approves every post before it's published
- ✅ Posts written in the business's own tone of voice
- ✅ Publishes to 5 platforms: Facebook, Instagram, LinkedIn, Google Business Profile, TikTok
- ✅ Adapts each post to the platform: length, hashtags, call to action, and a video caption for TikTok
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
| `META_ACCESS_TOKEN` | for FB / IG | Meta Graph API token (Facebook Page + Instagram business account) |
| `LINKEDIN_ACCESS_TOKEN` | for LinkedIn | LinkedIn API token |
| `GOOGLE_BUSINESS_CREDENTIALS` | for Google Business | Google Business Profile API OAuth credentials |
| `TIKTOK_ACCESS_TOKEN` | for TikTok | TikTok Content Posting API token |

## Tech stack
- TODO: language and framework
- TODO: AI model or provider
- Publishing APIs: Meta Graph API (Facebook, Instagram), LinkedIn API, Google Business Profile API, TikTok Content Posting API
- TODO: scheduler
- Customer input: onboarding form

## Limitations & roadmap
- TODO

## License
MIT
