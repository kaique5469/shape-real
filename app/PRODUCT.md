# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary (confirmed 04/12): personal trainers** in Brazil who follow several students, mostly by WhatsApp. Their job is to build each student's workout plan (ficha) and diet, send it, and know who trained, who is stuck and who went quiet, without asking for photos of the load or chasing people in chat. The landing exists first to get a personal to open the panel with example students and then add a real one.
- **Secondary: people who train alone.** They want their own plan in their preferred split and an app that remembers every load and tells them when to go up. They keep a visible but secondary path.
- **Students of a personal** never sign up: they open a link the personal sent on WhatsApp, train with the app on their phone, and send the result back.

## Product Purpose

A workout plan with memory. The app builds the plan with rules the user can read and edit, remembers every set lifted, and proposes the next load. For the personal, all students live in one panel, plans and diets travel by WhatsApp link, and the students' training comes back to the panel. Success in the beta: personals who add real students and see those students train and send results back week after week.

## Positioning

- The plan is built by readable rules in the split the user already likes (ABC, ABCD, ABCDE, AB, Upper/Lower, Push/Pull/Legs 3 or 6 days, Full Body, Força 5×5), and everything is editable. It is not a black box.
- Load progression is concrete: last session next to each exercise, "hit the top of the range in every set → load goes up", plate math per side, dumbbell loads that exist.
- Delivery rides WhatsApp: no student signup, no store download. Data stays on the user's phone in the beta.

## Operating Context

- Used on the phone, at the gym, between sets (big numbers, automatic rest timer) and, for the personal, between sessions with clients.
- The personal's real tools today: WhatsApp, PDF or spreadsheet plans, photos of the load sent by the student.
- Brazilian Portuguese only. Brazilian number formats (52,5 kg).

## Capabilities and Constraints

- Beta without login: everything is stored on the device; backup export and restore; installable PWA that works offline after the first open.
- Routes: landing `/`, `/testar` (personal panel with example students), `/inicio` (train alone), `/entrar`, panel (`/alunos`, `/treinos`, `/hoje`, `/sessao`, `/historico`, `/evolucao`, `/dieta`, `/conta`), student link routes (`/abrir`, `/receber`, `/questionario`).
- Health data (pain, measurements, diet, anamnesis) never goes to analytics; analytics carries no names, phones, typed text or ids.
- Performance is measured per release (LCP on a mid-range Android, +10% ceiling against the previous release). Mobile is the main device; 360 px must work.
- Prices after the beta are undecided; the beta is free for everyone.
- Optional AI (by invitation) is blocked until the owner enables billing.

## Brand Commitments

- Only the name **Shape Real** is binding (confirmed 04/12). Logo, colors and fonts may change.

## Evidence on Hand

- Real product: the working app and its screens, the example students in `/testar` (fictional, labeled as examples), the plan builder and the progression rules.
- Imagery: none of our own yet. Free-licensed stock photos are allowed (confirmed 04/12), each checked for a commercial license, to be replaced later by the owner's photos.
- No testimonials, customers, user counts, ratings, press or professional endorsements exist. None may be invented (the blog was cleaned of invented authors and credentials on 04/12 for this reason).

## Product Principles

1. Prove with the real app, not with claims: show the plan, the load and the panel working.
2. The personal is the buyer and the distribution channel; the person training alone is welcome but second.
3. Every number shown must be one the app really computes; illustrative data is labeled as such.
4. Health data stays with the user. Nothing in the design may imply otherwise.
5. Mobile at the gym first: one hand, bright light, short attention.

## Accessibility & Inclusion

- Keyboard reachable, visible focus, touch targets of at least 44×44 px, works at 360 px, respects `prefers-reduced-motion`. Text contrast WCAG AA.
