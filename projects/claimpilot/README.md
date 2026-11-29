# ClaimPilot

> A claims platform for a travel insurer, with an AI agent that works the claims queue the way a claims handler does: it reads each claim, looks up the policy terms and the claims handbook section by section, and approves, declines or refers it, citing the section the decision rests on. Handlers watch every step and sign off on payments over $1,000.

![Demo](docs/demo.gif)

**[Live demo](https://claimpilot.fly.dev) · [Project page](https://agentic-ai-portfolio-three.vercel.app/projects/claimpilot/) · [Video walkthrough](https://...)**

---

## Why
Claims handlers work a queue by hand. For each claim they read the customer's account and documents, check them against the policy, the policy terms and the claims handbook, then approve, decline or refer it. Most of that follows written rules, so much of it can be done straight through, as long as every decision can be checked and people keep control of the money.

## How it works

```mermaid
flowchart TD
  H[Handler clicks<br/>Work the queue] --> Q[Queue agent plans<br/>a to-do list]
  Q --> C[Fresh claim agent<br/>for each claim]
  C --> R[Reads the claim, policy<br/>and earlier claims]
  R --> S[Reads the sections of the policy<br/>terms and handbook it needs]
  S --> D[Records a decision citing<br/>a section it read]
  D --> V{Backend checks<br/>the decision}
  V -->|Refused: fix it| S
  V -->|Accepted| A{Outcome}
  A -->|Approve, up to $1,000| P[Pays the claim]
  A -->|Approve, over $1,000| SO[Waits for a<br/>handler's sign-off]
  A -->|Decline or refer| F[Done]
  P --> SUM[Queue agent checks for missed<br/>claims and writes a summary]
  SO --> SUM
  F --> SUM
```

1. **Work the queue.** A handler chooses how many claims to work (5 by default). The **queue agent** lists the waiting claims and plans a to-do list the team can watch.
2. **One claim at a time.** It hands each claim to a **fresh claim agent**, so no claim's details leak into the next.
3. **Read the rules.** The claim agent reads the claim, the policy and its plan limits, and the customer's earlier claims (without personal details). Then it reads the sections of the policy terms and the claims handbook it needs, one by one.
4. **Decide, with a citation.** It approves, declines or refers the claim, citing one section it actually read, with two or three sentences of reasons.
5. **The backend enforces the rules.** It refuses a decision that cites a section that doesn't exist, cites a section the agent didn't read on this claim, or doesn't give two or three sentences of reasons. The refusal goes back to the agent, which reads the section or rewrites its reasons and tries again.
6. **People own the money.** A payment must match the approved amount and is made only once. Payments over $1,000 are held until a handler signs off.
7. **Failures go to a person.** If the agent fails on a claim twice, the claim is left for a handler and no agent run picks it up again.
8. **Summary.** The queue agent checks it hasn't missed a claim and finishes with a summary for the handlers.

## Features
- ✅ Two agents: a queue agent that plans and tracks a to-do list, and a claim agent that decides one claim
- ✅ Every decision cites a section of the policy terms or claims handbook the agent read
- ✅ Business rules enforced by the backend, not left to the AI
- ✅ Handler sign-off for payments over $1,000
- ✅ Dashboard: the queue, a live view of each claim's steps, the decision with its cited section, "What the agent read", and "Sign off and pay"
- ✅ Light and dark mode
- ✅ Fully fictional demo insurer: 12 claims, plans, policies, terms and handbook
- ✅ Tested without calling an AI model: pytest, Vitest and Playwright

## Results
In the pilot run on 2026-11-12, the agent worked all **12 claims** in the queue:
- **8 approved and 4 declined**, with **8 going straight through** with nothing left for a handler.
- **Every rule held:** every decision cited a section the agent had read, no claim was paid twice, and no payment over $1,000 was made without sign-off.
- The run turned up **two bugs**, both fixed and covered by tests: approvals waiting for sign-off were marked as left for a handler, and two approvals weren't paid because the decision tool returned too much information. The tool now replies in one line saying what to do next.

## Quick start
You need Python 3.12 with [uv](https://docs.astral.sh/uv/), Node 22 or later, and an [OpenRouter](https://openrouter.ai) API key.

```bash
git clone https://github.com/nicholasm-prog/claimpilot.git
cd claimpilot
uv sync
npm install
```

Put your key in a file named `.env` at the root:

```
OPENROUTER_API_KEY=your-key
```

Then run `npm run dev` and open http://localhost:5173. `npm run check` runs every test.

## Live demo
Running on Fly.io at https://claimpilot.fly.dev, on the free OpenRouter model and the fictional demo data. See "Deploying to Fly.io" in the repo's `docs/STATUS.md`.

## Configuration
| Variable | Required | Description |
|---|---|---|
| `OPENROUTER_API_KEY` | yes | OpenRouter API key, in `.env` |
| `MODEL_NAME` | no | Overrides the default model, for example `openrouter/free` to run for free |
| `CLAIMPILOT_DB` | no | Path to the SQLite database (default `claimpilot.db`) |

The $1,000 sign-off limit is `payout_approval_limit` in `data/company.json`.

## Tech stack
- **Backend:** FastAPI on SQLite. The only place the business rules live.
- **Agents:** LangChain `create_agent` on OpenRouter. Default model `deepseek/deepseek-v4.1-flash` with low reasoning effort. LangChain middleware retries failed model and tool calls and stops an agent that goes round in circles.
- **Dashboard:** React, Vite and TypeScript.
- **Tests:** pytest with a stub model, Vitest with Testing Library, and Playwright end to end.
- **Tooling:** uv, ruff and pyright for Python; ESLint, Prettier and strict TypeScript; lefthook runs the checks before each commit.

## Limitations & roadmap
- Not built yet: sign-in, real payments, letters to customers.
- **Scoring against reference decisions.** The pilot shows the rules hold, not that each decision was right. Two claims in the queue should arguably have been referred (a customer's third claim in a year, and evidence that doesn't fit together), but the agent referred none. Reference decisions would catch this.

## License
MIT
