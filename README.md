<div align="center">

<img src="public/og-card.png" alt="AI Governance Practice — practice the judgment, not the vocabulary. Free, no account. 350 original questions, 62 questions across 15 fact patterns, every wrong option explained, timed exam mode and spaced repetition." width="100%" />

# AI Governance Practice

**Practice the judgment behind responsible AI decisions.**

A visual, scenario-based study aid for people who want to get better at turning
AI governance principles into practical action.

[![Try the live app](https://img.shields.io/badge/Try_the_live_app-1a2332?style=for-the-badge&logoColor=white)](https://thankcheeses.github.io/ai-governance-practice/)
&nbsp;
![350 original questions](https://img.shields.io/badge/350-original_questions-6b7fd7?style=for-the-badge)
&nbsp;
![No account required](https://img.shields.io/badge/no_account-required-4a9d7f?style=for-the-badge)

</div>

---

## What is this?

AI governance is not just knowing the vocabulary. It is knowing what to notice,
who is responsible, what could go wrong, and what to do next.

**AI Governance Practice** gives you realistic situations and asks you to make
the call. You choose an answer, see the reasoning, and build a repeatable way of
thinking that carries into real governance work.

|  |  |  |
| :---: | :---: | :---: |
| **350** | **4** | **0** |
| original questions | governance passes | accounts required to start |

---

## The four-pass method

Every scenario can be read through the same four passes. This keeps you from
jumping to a familiar framework before understanding the situation in front of
you.

| Pass | The question it asks |
| --- | --- |
| **01 · Facts** | What is actually happening? |
| **02 · Obligations** | What is required, and by whom? |
| **03 · Risks** | What could harm people or the organization? |
| **04 · Action** | What is the narrowest defensible next step? |

<details>
<summary><strong>How a single question actually plays out</strong></summary>

<br />

| Step | What you do |
| --- | --- |
| **01 · Notice** | Read the situation without jumping to a framework. |
| **02 · Reason** | Separate obligations from assumptions. |
| **03 · Choose** | Pick the narrowest defensible response. |
| **04 · Learn** | Review the rationale and carry the lesson forward. |

The app is intentionally calm and readable: one scenario, four answer choices,
clear feedback, and enough explanation to understand *why* an answer is
defensible. Progress begins in the browser, so you can start immediately
without signing up.

</details>

---

## What you can explore

The current track contains **350 original questions** across four areas:

| Track | What it gives you |
| --- | --- |
| **Foundations of AI Governance** | Shared vocabulary, roles, accountability, and governance structure. |
| **Laws, Standards, and Frameworks** | A way to distinguish obligations, standards, and voluntary guidance. |
| **Governing AI Development** | Design choices, evaluation, controls, and risk reduction. |
| **Governing AI Deployment and Use** | Oversight, transparency, incidents, monitoring, and impact. |

Of those, **62** hang off **15 multi-question fact patterns** —
one organization, one system, one set of competing pressures, interrogated from
several angles. The remaining 288 are standalone items written in the same
situational style. "Scenario-based" describes how the questions read; the
fact-pattern count is the smaller, separate number.

The content touches responsible AI, risk identification, accountability,
transparency, explainability, human oversight, fairness, monitoring, incidents,
lifecycle controls, and practical governance decisions. It is built for
judgment — not rote memorization.

---

## How it works as a product

Focused study sessions, domain practice, a review queue, progress tracking, and
a timed practice sitting. The motivational layer stays deliberately light: a
daily goal, a streak, and the satisfaction of getting better at the hard
questions.

> **Small loop. Better judgment. Repeat.**

The interface is mobile-first, works without an account, and keeps progress
locally on the device. Optional sign-in adds synchronization across devices.

---

## Visual language

The product is built in a calm editorial system: IBM Plex Serif for headings and
the question itself, Inter for everything you operate, flat colour, soft rounded
cards, restrained borders. The default palette, **Risk tiers**, is a lavender
page (`#f7f5ff`), deep indigo ink (`#1b1733`) and an indigo accent (`#5b3df5`),
with teal and amber in support; two alternative palettes and a dark theme are in
Settings. That system is the default and the fallback — if a screen is in doubt,
it stays flat.

Within it, illustration is allowed, and these are the rules it follows.

**1. A visual has to do a job.** Every graphic earns its place by carrying
information the text cannot: a diagram that shows a shape, a chart that shows a
quantity, a mark that tells you a surface is empty rather than broken. Art that
only decorates does not ship.

**2. Line art over rendered art, inside the app.** Illustration in the
interface is drawn in the product's own palette as flat line work —
`currentColor` where it can be, so it inherits the surface it sits on and
survives both themes. Glossy, bevelled or chromed treatments stay out of
operating surfaces; they belong to splash, store listings and marketing. The
reference renders in [`public/ui-kit/`](public/ui-kit/) are briefing material,
not components, and nothing there is imported into `src/components/ui/`.

**3. A picture of a control is never a control.** Buttons, inputs and bars are
real components that focus, disable and answer a keyboard. An image of one
cannot, and swapping it in trades accessibility for gloss.

**4. Diagrams are content, and content is accountable.** A diagram that teaches
is authored like any other material: `alt` text is required, not optional, and a
figure that makes a claim carries the same sourcing as the prose around it. See
[Content quality](#content-quality).

**5. Degrade to text, never to a hole.** A missing or failed asset renders
nothing and leaves the text standing on its own — the behaviour
`src/components/study/visual-aid.tsx` already implements. A screen is never
allowed to look broken because a picture did not arrive.

Where visuals belong: empty and zero states, onboarding, teaching diagrams
(`VisualAid`), progress and results, splash, and marketing surfaces. Where they
do not: as chrome on surfaces whose job is to be operated, and anywhere they
would compete with the question a learner is trying to answer.

---

## Run it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. **No environment variables are required** for
the core study experience.

Accounts and cross-device sync are optional and need a Supabase project: copy
[`.env.example`](.env.example) to `.env.local` and fill in the two
`NEXT_PUBLIC_SUPABASE_*` values. Without them the app runs in local mode and
the sign-in page says so.

<details>
<summary><strong>Other commands</strong></summary>

<br />

```bash
npm run build          # server build — local preview only
npm run build:pages    # static export for GitHub Pages
npm run build:mobile   # static export for the Capacitor app
npm run check          # lint, typecheck, tests, and content checks
npm test               # unit tests
```

</details>

---

## Practice exam mode

Exam mode is an **independent timed simulation** over the same original
questions. It **samples** from the bank, so no two sittings are identical — it
is not a fixed form.

- Multi-select grades **all-or-nothing**; unanswered questions count as incorrect.
- Options are dealt fresh letters each sitting, and correctness is stored against
  option identity, so no answer can be memorised as a letter.
- The clock scales with length at a constant pace: 25 questions in 45 minutes,
  50 in 90, 100 in 180.

> [!NOTE]
> **That pace is this project's own choice.** It has not been verified against
> any official published figure and is not presented as one. Exam mode does not
> reproduce any certification exam and does not predict a result.

## Content quality

Question changes are governed by
[`docs/CONTENT-QUALITY-CONTRACT.md`](docs/CONTENT-QUALITY-CONTRACT.md) and
enforced by `npm run check:content`, which fails on missing metadata, broken
answer keys, degenerate multi-select, unlocatable sources, missing or stub
distractor notes, skewed answer positions, length bias, similarity, and stale
coverage documentation.

```bash
npm run check:content   # content invariants
npm run release:gate    # the above + lint, types, tests, both builds
```

## Deployment

The app is a static export — no server, no API routes, no middleware — so
GitHub Pages hosts all of it. Supabase is called straight from the browser, and
its Edge Functions are hosted by Supabase.

Pushing to `main` runs
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml),
which builds and publishes.

- Set **Settings → Pages → Source** to **GitHub Actions** once.
- Optional `NEXT_PUBLIC_*` values go in **Settings → Secrets and variables →
  Actions → Variables** — *variables, not secrets*. Every `NEXT_PUBLIC_*` value
  is inlined into the browser bundle at build time, so none of them may hold a
  secret, and changing one needs a new workflow run to take effect.

Full notes, including the base-path rules a project site imposes, are in
[`docs/mobile-release.md`](docs/mobile-release.md).

---

## Original content

All questions, scenarios, rationales, and takeaways in this project are
**independently written** educational material. They are not copied from
certification examinations, proprietary question banks, or official training
resources.

The project discusses public frameworks, standards, and regulations — including
the NIST AI Risk Management Framework, the EU AI Act, and ISO/IEC 42001 — only
as subject matter for learning. Mentioning them does not imply affiliation,
endorsement, certification, or formal compliance.

> [!IMPORTANT]
> **Study-aid disclaimer.** This is a free supplemental study aid for
> professional development. It is not an official certification resource,
> course, training program, or substitute for primary preparation materials. It
> is not affiliated with or endorsed by any certification organization. It does
> not contain actual certification examination questions and does not guarantee
> examination success.

---

## Contributing

Found a bug? Have an accessibility improvement? Want to suggest an original
governance scenario? Open an issue and describe what you noticed.

> [!WARNING]
> Please do not submit recalled, copied, confidential, or proprietary
> examination material.

---

## Project status

The live product is available at
**[thankcheeses.github.io/ai-governance-practice](https://thankcheeses.github.io/ai-governance-practice/)**.
The repository is being actively shaped as a public portfolio project, with new
content and visual refinements added as the learning experience evolves.

---

<div align="center">

**Built to make governance judgment feel practiceable.**

[**Start a scenario →**](https://thankcheeses.github.io/ai-governance-practice/)

<br />

<sub>Built by Brianna Baynard · <a href="https://www.linkedin.com/in/brianna-baynard">LinkedIn</a> · <a href="https://github.com/thankcheeses">GitHub</a><br />
The source code is released under the <a href="LICENSE">MIT License</a>. The questions, scenarios and explanations are not: they remain subject to the app's Terms.<br />
AI Governance Practice is an independent educational project.<br />
Framework and organization names belong to their respective owners.</sub>

</div>



## Healthcare AI regulatory coverage

[U.S. healthcare AI and voice-agent regulatory register (January 1, 2027)](https://github.com/NHID-Clinical/NHID-Clinical/blob/main/docs/2027-us-healthcare-voice-ai-regulatory-watch.md) — clinical decision support, payer utilization review, patient-facing voice communications, mental-health AI, HIPAA and CMS milestones, with Pennsylvania bill status clearly separated from enacted law.

## 2027 regulatory updates

[U.S. AI Regulatory Watch (2027) — a scenario-training reference for applying new AI laws.](https://thankcheeses.github.io/ai-governance-practice/2027-us-ai-regulatory-watch.html)
