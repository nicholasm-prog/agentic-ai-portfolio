# Trellis Autopilot Postings

> Trellis creates social media posts from the information customers give it about their business and services.

![Demo](docs/demo.gif)

**[Live site](https://portal.powermedia.ai) · [Project page](https://yourname.dev/projects/trellis-autopilot) · [Video walkthrough](https://...)**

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

1. **Onboarding form.** The customer goes through a step-by-step onboarding form once. Trellis reads their website and fills in a draft of the business profile (name, services, audience, location, offers). The customer confirms or edits it, then picks their type of business and a tone of voice.
2. **Plan.** Trellis decides what to post about, rotating through the services, offers, tips and seasonal topics.
3. **Write.** The AI writes each post in the business's tone, fitted to each platform's length and style, with hashtags and a call to action.
4. **Customer approval.** Drafted posts land in the customer's review queue. Nothing is published without their approval.
5. **Schedule and publish.** Approved posts go out on schedule ("autopilot") to **Facebook, Instagram, LinkedIn, Google Business Profile and TikTok**.

## Features
- ✅ Turns one business profile into a steady stream of posts
- ✅ Customer approves every post before it's published
- ✅ Posts written in the business's own tone of voice
- ✅ Publishes to 5 platforms: Facebook, Instagram, LinkedIn, Google Business Profile, TikTok
- ✅ Adapts each post to the platform: length, hashtags, call to action, and a video caption for TikTok
- ✅ Rotates topics so posts don't repeat
- ✅ Demo mode with a fictional business
- ✅ Onboarding reads the business's website and pre-fills the profile
- 🚧 TODO: next feature (e.g. images, performance tracking)

## Quick start

### Run the portal locally
```bash
git clone https://github.com/nicholasm-prog/trellis-portal.git
cd trellis-portal
npm install
cp .env.example .env.local
npm run dev
```
Needs Node.js 22 or newer. Open http://localhost:3000.

### Demo mode (planned)
Not built yet. The plan is to run on the fictional business in `sample-data/business-profile.json` and show the posts it would create (see `sample-data/example-posts.md`), without any accounts and without publishing anything.

## Configuration
The full list is in the portal's `.env.example`. The main settings:

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | yes | Neon Postgres connection string |
| `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET` | yes | Sign-in (Neon Auth) |
| `CRON_SECRET` | yes | Protects the scheduled-agent endpoint |
| `AI_GATEWAY_API_KEY` | locally | Vercel AI Gateway key. On Vercel, the deployment authenticates automatically |
| `GOOGLE_CLIENT_ID` / `MICROSOFT_CLIENT_ID` (+ secrets), `INTEGRATIONS_KEY` | optional | Calendar and email connections |
| `STRIPE_SECRET_KEY` and related | optional | Billing for the Website Visibility add-on |
| `TRELLIS_CLIENT_ID`, `TRELLIS_CLIENT_SECRET` and related | optional | Connect Trellis account linking |

## Tech stack
- **App:** Next.js, React and TypeScript, styled with Tailwind CSS
- **AI:** Vercel AI SDK through Vercel AI Gateway, so models can be swapped: Claude (default), GPT and Gemini
- **Database and sign-in:** Neon Postgres and Neon Auth
- **Hosting:** Vercel
- **Billing:** Stripe
- **Calendar and email:** Google Workspace and Microsoft 365 (OAuth)
- **Publishing:** done by the Trellis posts app (trellis.powermedia.ai, built with Lovable and Supabase), which posts to Facebook, Instagram, LinkedIn, Google Business Profile and TikTok
- **Scheduling:** Vercel Cron runs scheduled agents every day
- **Customer input:** onboarding form, pre-filled by reading the business's website

## The Trellis portal
The portal is live at [portal.powermedia.ai](https://portal.powermedia.ai), and its code is in [nicholasm-prog/trellis-portal](https://github.com/nicholasm-prog/trellis-portal). The portal is the customer's workspace alongside the Trellis posts app (trellis.powermedia.ai). It includes:
- **Onboarding assistant:** reads the business's website and drafts its profile for the owner to confirm.
- **AI agents:** ready-made agents the owner can switch on, including a Social Post Planner, Review Responder, Lead Follow-up Drafter, Appointment Reminder Drafter, Weekly Business Brief and Website FAQ Writer. Each one's drafts go to the review queue.
- **Content templates:** posts, emails, texts and offers written for the business. Facts it hasn't been given, like discount amounts, are left as `[placeholders]` rather than made up.
- **Website Visibility add-on:** audits the business's website for search engines and AI assistants, and tracks how often AI assistants name the business when asked local questions.
- **Connect Trellis:** links a portal account to the Trellis posts app, only after the owner approves it (OAuth 2.0 with PKCE).

## Limitations & roadmap
- TODO

## License
MIT
