# ClaimPilot

> The claims platform for ClaimPilot Travel Insurance. Its AI agent works the claims queue the way a claims handler does: it reads each claim, checks it against the policy terms and the claims handbook, and approves, declines or refers it, citing the section the decision rests on.

![Demo](docs/demo.gif)

**[Project page](https://yourname.dev/projects/claimpilot) · [Video walkthrough](https://...)**

---

## Why
Travel-insurance claims arrive in high volume, and most are routine: a delayed flight, a lost bag, a cancelled trip. Handlers spend much of their day looking up the same policy clauses and handbook rules to reach a decision.

ClaimPilot gives every claim a first pass from an agent that works like a careful handler. Every decision cites its source, so a person can check it in seconds. Handlers stay in control: they can see every step the agent takes, and large payments need their sign-off.

## How it works

```mermaid
flowchart TD
  Q[Claims queue] --> R[Agent reads the claim<br/>and its documents]
  R --> P[Checks the policy terms]
  R --> H[Checks the claims handbook]
  P --> D{Decision}
  H --> D
  D -->|Approve| A[Approve + cite section]
  D -->|Decline| X[Decline + cite section]
  D -->|Refer| F[Refer to a handler + reason]
  A --> L{Large payment?}
  L -->|Yes| S[Handler sign-off]
  L -->|No| PAY[Settle claim]
  S --> PAY
  X --> LOG[Audit trail]
  F --> LOG
  PAY --> LOG
```

1. **Pick up a claim.** The agent takes the next claim from the queue, just as a handler would.
2. **Read it.** It extracts the facts: claim type, dates, amounts, receipts and supporting documents.
3. **Check the rules.** It looks up the relevant clauses in the customer's **policy terms** and the matching rules in the **claims handbook**.
4. **Decide.** It **approves**, **declines** or **refers** the claim and names the exact section the decision rests on (for example, *"Policy §4.2 Baggage delay"*).
5. **Human oversight.** Handlers can watch every step the agent takes. Payments above the sign-off threshold wait for a handler to approve them.
6. **Record.** Every step, citation and sign-off goes into the audit trail.

## Features
- ✅ Works the claims queue end to end: read, check, decide
- ✅ Three outcomes: approve, decline, or refer to a handler
- ✅ Every decision cites the policy or handbook section it rests on
- ✅ Handlers can watch every step the agent takes
- ✅ Handlers sign off on large payments
- ✅ Full audit trail
- ✅ Demo mode with fictional claims, policy and handbook
- 🚧 TODO: next feature

## Quick start

### Demo mode (no API key, fictional data)
```bash
git clone https://github.com/nicholasm-prog/claimpilot.git
cd claimpilot
npm install
cp .env.example .env
DEMO_MODE=true npm start
```
Demo mode works through `sample-data/claims.json` against the sample policy (`sample-data/policy.md`) and handbook (`sample-data/handbook.md`). All the people, claims and amounts in it are made up.

### Live
1. Add `AI_API_KEY` to `.env`.
2. Set `SIGNOFF_THRESHOLD` (payments at or above this amount need a handler's sign-off).
3. Run `npm start`.

## Configuration
| Variable | Required | Description |
|---|---|---|
| `DEMO_MODE` | no | `true` runs on fictional sample data and pays out nothing |
| `AI_API_KEY` | yes (live) | Key from your AI provider |
| `SIGNOFF_THRESHOLD` | yes | Payments at or above this amount wait for a handler's sign-off. TODO: set the real value |

## Tech stack
- TODO: language and framework
- TODO: AI model or provider
- TODO: database and queue
- TODO: handler dashboard (UI)

## Design principles
- **Cite or don't decide.** If the agent can't point to a section, it refers the claim instead of guessing.
- **Humans in the loop.** Every step is visible, and large payments always need a person.
- **Explainable by default.** A handler can check any decision against its citation in seconds.

## Limitations & roadmap
- TODO

## License
MIT
