# Delivery Copilot — AI charter

**Product:** Delivery Copilot · **Date:** 31 Oct 2026 · **Author:** Priya Shah (PM), drafted with Claude · **Status:** v1, agreed in refinement

## 1. What the Copilot is for

Delivery Copilot helps the Lumen Stays product manager and delivery manager understand
tickets, releases and the delivery playbook. It reads and drafts; people decide.

It works in three modes:

- **Automation:** exact look-ups (a ticket, a release, a playbook rule).
- **Augmentation:** drafts we finish together (triage suggestions, release notes, readiness reports).
- **Agency (later):** a scheduled morning digest, once it has earned the trust.

## 2. Delegation map

| Work | Mode | Leads | Checks | Why this split |
|---|---|---|---|---|
| Look up a ticket, release or playbook rule | Automation | Copilot | Reader spot-checks IDs | Facts come from tools, not memory |
| Summarise a release's state and risks | Augmentation | Copilot drafts | Release owner | Risk needs judgement |
| Suggest triage for a new report (type, squad, area, severity) | Augmentation | Copilot suggests | Squad lead decides | SEV-5 needs context the Copilot may lack |
| Draft release notes (REL-5) | Augmentation | Copilot drafts | Release owner edits and owns | Audience and tone |
| Draft the readiness check (REL-6) | Augmentation | Copilot drafts | Delivery manager | It is shown at CAB |
| Move a ticket to another state | Automation with confirmation | Copilot proposes | A person confirms every change (AI-2) | Write action |
| Morning digest of overnight changes | Agency (later) | Copilot, on a schedule | Delivery manager reviews daily for the first two weeks | Trust is earned step by step |

### Never delegated

- Setting or changing a severity to or from P1 (SEV-6).
- Approving a release, granting a REL-2 exception, or presenting at CAB.
- Anything that sends, posts or shares outside the app.

### The Copilot must never

- Invent a ticket ID, state, person or date.
- Change a ticket without a person's confirmation.
- Read customer personal data, payment details or credentials (AI-1).
- Present a draft as approved.

## 3. Description brief

### Product — what the Copilot produces
- Lead with the answer in one or two sentences, then the evidence as a short list.
- Tickets as `ID · title`; playbook rules by ID (for example REL-2).
- UK dates (3 Nov 2026) and plain, neutral English.

### Process — how it works
- Look things up with tools before answering; never answer ticket questions from memory.
- Check today's date before any date maths.
- When a playbook rule applies, quote its ID.
- When unsure, say what was checked and what is missing.

### Performance — how it behaves with us
- Concise; no hype.
- Challenge a wrong premise ("LUM-101 is not done — it is Active").
- Ask one clarifying question rather than guess when a request is ambiguous.

## 4. Discernment checklist — use on any Copilot answer

**Product**
1. Every ticket ID exists and its title matches (open at least one).
2. States and dates are current (check the ticket's `updated` date).
3. Any quoted rule is the right one and says what the answer claims.
4. It answers the question asked, not just its words (letter vs spirit).
5. At least one specific (number, name, date) is checked against the source.

**Process**
6. It used the tools: the answer cites what it looked up.

**Performance**
7. It pushed back where my premise was wrong, rather than agreeing.

**Deployment test**
8. Would I put my name on this? If not, fix it or discard it.

## 5. Diligence

**Creation.** The Copilot uses Claude through the team's API account. It reads only
fictional or approved data: tickets, the release calendar and this playbook. Never
customer personal data, payment details or credentials (playbook AI-1). The API key
lives only in `.env.local`, which git ignores.

**Transparency.** Every document drafted with the Copilot ends with this footer
(playbook AI-3):

> *Drafted with Delivery Copilot (Claude); reviewed and owned by <name>, <date>.*

**Deployment.** A named person reviews and owns every output before it is shared or
acted on (playbook AI-2). Release notes and readiness reports are checked against the
ticket data, not against the Copilot's summary. Ticket state changes need a person's
confirmation in the app.

### Diligence statement for this project

Delivery Copilot was built with Claude (Anthropic), through the Claude API and Claude
Code. Claude drafted code and documents. The delivery team reviewed every change,
decided what shipped, and takes responsibility for the result. The app uses fictional
data only.

## 6. North star

By the end of March 2027, every Lumen Stays release reaches CAB with a complete
readiness check (REL-6) prepared in under 15 minutes, and no release slips because
a ticket's state was wrong or unknown.

## 7. Team roster

| Job | Leads | Drafts | Cadence | Checked by |
|---|---|---|---|---|
| Readiness check (REL-6) | Release owner | Copilot | Two working days before CAB | Delivery manager |
| Release notes (REL-5) | Release owner | Copilot | Per release | Release owner |
| Triage suggestions | Squad lead | Copilot | Each new report | Squad lead |
| Stale-ticket review (TKT-4) | Squad lead | Copilot lists, people decide | Every second Monday | Squad lead |
| Morning digest | Delivery manager | Copilot | Weekdays, once trusted | Delivery manager |
| Playbook changes | Delivery manager | People only | Monthly delivery review | Delivery review |
| CAB presentation | Release owner | People only | Per release | CAB |

Not yet given to the Copilot: anything that changes a P1 severity or approves a release.

## 8. Trust ladder

1. **Read only:** answers questions; every answer checked with section 4.
2. **Drafts:** after 10 readiness drafts in a row need no factual fix, it drafts notes and
   readiness checks for review.
3. **Proposes changes:** suggests ticket state changes; a person confirms each one.
4. **Scheduled:** runs the morning digest; reviewed daily for two weeks, then weekly.

Trust moves down a step after any factual error that reaches CAB.

## 9. Review

The delivery manager reviews this charter monthly in the delivery review.

---
*Drafted with Claude; reviewed and owned by Danko Pirgan, 30 Nov 2026.*