# 05 — Demos: Show How It Works

Visitors spend about 30 seconds on a project. The demo has to land in that time.

## The three layers of a demo
1. **GIF** (10–20 s, loops) at the top of the README and the site page. It shows the end result.
2. **Video walkthrough** (60–120 s) on the site page. It explains the flow while you click through.
3. **Interactive / demo mode** (optional, high impact). Visitors try it on mock data.

## Demo mode (important for automation and AI projects)
Your projects use API keys and real accounts (an AI API, social platforms, customer accounts). The public can't use those, so add a switch:

```bash
DEMO_MODE=true npm start
```

In demo mode the app:
- reads inputs from `sample-data/` instead of live APIs
- returns canned responses from `sample-data/responses/` instead of calling the AI or posting
- logs what it *would* do: `[DEMO] Would post to LinkedIn: "..."`

Pattern (Node):

```js
const client = process.env.DEMO_MODE === 'true'
  ? require('./clients/mock')
  : require('./clients/real');
```

This also makes the project easier to test, which reviewers notice.

## Recording checklist
- [ ] Clean desktop, a large font (editor zoom about 150%), notifications off
- [ ] Sample data that looks real (no real people's names or emails)
- [ ] Plan the clicks beforehand; one take of about 20 s for the GIF
- [ ] GIF: about 800 px wide, 10–15 fps, under 5 MB (compress with ezgif.com or gifski)
- [ ] Video: 1080p MP4, compressed with HandBrake, stored in `public/media/` or on YouTube (unlisted)
- [ ] Add captions or on-screen text for each step

## Diagrams (Mermaid)
Put a diagram like this in the README; GitHub renders it automatically.

```mermaid
flowchart LR
  A[Trigger] --> B[Fetch data]
  B --> C[Process / AI]
  C --> D[Publish]
  D --> E[Log result]
```

Edit and preview at https://mermaid.live.

## "How it works" writing formula
For each step: **what happens → which tool or API → why it's done this way.** Keep it to 3–6 steps.
