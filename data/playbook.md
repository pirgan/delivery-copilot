# Lumen Stays — Delivery Playbook (v3)

*A made-up playbook for the Delivery Copilot masterclass. Lumen Stays is a fictional student-accommodation booking company with a Web squad, an App squad and a small Platform team. None of this describes a real company.*

## 1. Purpose and scope

This playbook is the single source of truth for how Lumen Stays plans, builds, tests and releases changes to the website and the mobile app. It applies to every squad. When a team practice disagrees with this playbook, the playbook wins until it is changed through the monthly delivery review.

Every rule has an ID such as **REL-3**. Quote the ID when you refer to a rule in a ticket, a release note or a change request.

## 2. Ticket types and states

**TKT-1 — Ticket types.** We use three types. A **Story** is a change a student or staff member will notice, written as "As a … I want … so that …". A **Bug** is behaviour that differs from what was agreed or expected. A **Task** is technical work with no direct user-facing change, such as an upgrade or a clean-up.

**TKT-2 — States.** A ticket moves through New → Ready → Active → In Review → Done. **Blocked** can be set from Ready or Active and must name the blocking ticket in the *blocked by* field.

- **New**: raised, not yet refined.
- **Ready**: meets the Definition of Ready (section 4).
- **Active**: a developer is working on it.
- **In Review**: code is reviewed, merged and tested on the test environment; it is waiting for a release. In Review counts as finished work for release planning.
- **Done**: released to production and checked there.

**TKT-3 — Ownership.** An Active, In Review or Blocked ticket must have an assignee. A New ticket may be unassigned.

**TKT-4 — Stale tickets.** A ticket that has not been updated for 21 days is stale. The squad lead reviews stale tickets every second Monday and either refreshes, closes or re-prioritises them.

## 3. Bug severity

Every Bug gets a severity when it is triaged. Severity describes impact, not effort.

**SEV-1 — P1, critical.** Students cannot book, pay or sign in, money is taken incorrectly, personal data is exposed, or a safety message fails. Response: an engineer starts within 1 hour, 24/7. Fix ships as a hotfix (section 8). The delivery manager informs the head of product within 2 hours.

**SEV-2 — P2, major.** A core journey is degraded for a meaningful group of users, there is a workaround, and no money or data is at risk. Examples: a filter that silently stops working, a crash affecting under 2% of sessions. Response: triaged the next working day, fixed in the next scheduled release.

**SEV-3 — P3, minor.** A non-core feature misbehaves, or a core feature has a cosmetic problem that can confuse users. Response: planned within 3 sprints.

**SEV-4 — P4, trivial.** Typos, alignment, wording. Response: fixed when convenient, often bundled with nearby work.

**SEV-5 — Triage questions.** When choosing a severity, ask in this order: (1) Is money, personal data or safety affected? If yes, P1. (2) Can students still complete booking, payment and sign-in? If no, P1. (3) How many users are affected, and is there a workaround? Many users without a workaround is P2. (4) Is it only visual or wording? Then P3 or P4.

**SEV-6 — Re-triage.** Severity can change as we learn more. Any change to or from P1 needs a comment explaining why.

## 4. Definition of Ready

**DOR-1 — The ten checks.** A Story or Task is Ready only when all of these are true:

1. The title says what changes, in plain words.
2. Stories use "As a … I want … so that …".
3. Acceptance criteria are written as Given/When/Then and are testable.
4. Designs are linked, or the ticket says no design is needed.
5. Dependencies are named in *blocked by*, and none is unresolved without a plan.
6. The ticket is sized in points (1, 2, 3, 5 or 8). Anything bigger than 8 is split.
7. A feature flag is named if the change must ship switched off.
8. Analytics events are listed, or the ticket says none are needed.
9. Data, privacy or security impact is noted.
10. The squad agreed the ticket in refinement.

**DOR-2 — Bugs.** A Bug is Ready when it has steps to reproduce, the expected and actual behaviour, the affected platforms, and a severity.

## 5. Definition of Done

**DOD-1 — The four gates.** Work is Done only after all four gates pass:

1. **Built**: code merged to the main branch with an approved pull request and passing checks.
2. **Tested**: acceptance criteria verified on the test environment by QA, with evidence attached.
3. **Released**: shipped to production in a release that went through change approval (section 7).
4. **Checked**: verified in production by the squad within one working day of the release.

**DOD-2 — Feature flags.** A change shipped behind a switched-off flag can be Done once gates 1–3 pass and the flag-off behaviour is checked in production. Switching the flag on later is a separate, pre-approved change (FLG-3).

## 6. Releases

**REL-1 — One release at a time.** Each squad has at most one release in flight between code freeze and production. A hotfix may overlap a scheduled release but takes priority on the test environments.

**REL-2 — What can go in.** Only tickets that are In Review or Done at code freeze can be in a release. Anything still New, Ready, Active or Blocked at code freeze moves to the next release, unless the delivery manager grants an exception in writing.

**REL-3 — Release calendar.** Web releases go out every two weeks on Tuesdays. App releases are submitted to the stores every four weeks. Code freeze is five working days before the release date for Web and six for App. Change approval (CAB) sits between code freeze and the release date.

**REL-4 — No-release days.** We never release on a Friday, on the day before a public holiday, or during the change freeze. The **change freeze** runs from 18 December to 4 January. Only P1 hotfixes may go out during the freeze, with head-of-product approval.

**REL-5 — Release notes.** Every release has release notes before CAB. They list each ticket as *ID · title*, grouped as New features, Fixes and Under the hood, and they name every feature flag that ships switched off. Notes are written for a non-technical reader.

**REL-6 — Release readiness check.** Two working days before CAB, the release owner checks: every ticket in scope is In Review or Done; no P1 or P2 bug is open against a feature in scope; release notes exist; the rollback plan is written; and the support team has been briefed. Any failed check is a risk that must be shown at CAB.

**REL-7 — Rollback.** Every release has a written rollback plan. Web rolls back by redeploying the previous image, which takes under 15 minutes. App releases cannot be rolled back once installed, so the App squad stops a staged rollout and ships a fix forward.

**REL-8 — Staged App rollout.** App releases go to 10% of users on day one, 50% on day three and 100% on day five, if the crash-free rate stays at or above 99.5%.

## 7. Change approval (CAB)

**CAB-1 — When CAB is needed.** Every production release needs change approval except pre-approved changes: switching a feature flag on or off, and content changes in the CMS.

**CAB-2 — The change request.** The release owner raises a change request at least two working days before CAB. It contains: the release notes, the readiness check result (REL-6), the risk rating, the rollback plan (REL-7), the test evidence and the release window.

**CAB-3 — Risk rating.** Low: no payment, sign-in or data changes and a rollback under 15 minutes. Medium: touches payment, sign-in or personal data, with a tested rollback. High: anything without a tested rollback, any database migration that cannot be reversed, or any App release that changes payments.

**CAB-4 — Outcomes.** CAB approves, approves with conditions, or rejects. A rejected release keeps its scope and is re-presented at the next CAB.

## 8. Hotfixes

**HOT-1 — When to hotfix.** Only P1 bugs justify a hotfix. P2 bugs wait for the next scheduled release unless the head of product decides otherwise.

**HOT-2 — Hotfix path.** A hotfix is branched from the code currently in production, contains only the fix, is tested by QA on the hotfix lane, and goes through an emergency CAB (which can meet the same day).

**HOT-3 — Back-merge.** Within one working day of a hotfix release, the fix is merged back into the main development branch. The release owner confirms the back-merge in the ticket.

## 9. Feature flags

**FLG-1 — Naming.** Flags are named FF_ followed by the feature in capitals, for example FF_FAVOURITES.

**FLG-2 — Default off.** New flags ship switched off in production. Unready work may ship switched off; it must not ship switched on.

**FLG-3 — Switching on.** Switching a flag on is a pre-approved change (CAB-1), but the product manager must confirm the feature's acceptance criteria on production with the flag on for test accounts first.

**FLG-4 — Clean-up.** A flag that has been fully on for 60 days is removed in the next sprint, with a Task ticket.

## 10. Incidents

**INC-1 — Declaring an incident.** Anyone can declare an incident when a P1 is suspected in production. The person declaring it opens the incident channel and names an incident lead.

**INC-2 — Updates.** The incident lead posts an update every 30 minutes until the incident is resolved, even if nothing has changed.

**INC-3 — Review.** Every P1 incident gets a blameless review within five working days. The review lists the timeline, the cause, what went well, and actions with owners and dates.

## 11. Roles

- **Product manager**: owns the backlog order, writes Stories, confirms acceptance in production.
- **Delivery manager**: owns the release calendar, runs readiness checks and CAB submissions, and grants REL-2 exceptions.
- **Squad lead**: owns technical decisions and stale-ticket reviews (TKT-4).
- **QA**: owns test evidence for DOD-1 gate 2.
- **Release owner**: named per release in the release calendar; runs REL-6 and raises the change request (CAB-2).

## 12. Using AI assistants

**AI-1 — Fictional or approved data only.** AI assistants may read tickets and this playbook. They must not be given customer personal data, payment details or credentials.

**AI-2 — Humans decide.** An AI assistant may draft release notes, triage suggestions and readiness reports. A named person reviews and owns every output before it is shared or acted on. Ticket state changes made by an assistant must be confirmed by a person.

**AI-3 — Say when AI helped.** Documents drafted with an AI assistant say so in their footer.
