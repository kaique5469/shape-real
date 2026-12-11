---
version: 1
slug: "src-app-painel-hoje-page-tsx"
primary_target: "src/app/(painel)/hoje/page.tsx"
related_targets: ["src/app/(painel)/layout.tsx","src/app/(painel)/alunos/page.tsx","src/app/(painel)/dieta/page.tsx","src/app/(painel)/sessao/page.tsx"]
---

# App screens (phase 2): Hoje, Sessão, Fichas, Histórico, Evolução, Dieta, painel do personal

Scope: the logged-in app (athlete and coach) and the student link screens. Visitor mode: **Operate**.
Audience: Brazilian personal trainers and their students, phone in hand between sets; coaches also on desktop.
Action: athlete starts today's workout and logs sets; coach sees who trained and sends the plan by link.
Proof: the user's own data: next workout, week, loads, diet targets.
Constraints: tests lock copy and order (vitest 176 files); 44 px targets; 360 px with no horizontal scroll; reduced motion; forms, charts and the session footer stay incumbent on purpose.
Memorable moment: the next workout opens as a full field in its plate colour, and the week bar receives one plate per session done.

## Direction contract

THESIS: The workout letter is a plate. A is the 25 (red), B the 20 (blue), C the 15 (yellow), D the 10 (green), E the 5 (white), F the 1,25 (chrome), and the same letter wears the same colour on every screen. Refuses the generic SaaS template the owner screenshotted: white sidebar with a black pill, grey-bordered white cards, black full-width button, dashed empty boxes.

OWN-WORLD: Rubber-black frame (sidebar, header, bottom nav) with the active item as a plate-yellow pill; chalk ground with white paper sheets; plate colours only as workout letters, the day field, the coach's blue scoreboard and macro markers; Big Shoulders 900 uppercase for titles, numbers, letters and tabs; Archivo for everything read.

STORY: The athlete sees which workout is next by its colour before reading, starts it in one tap and watches the week fill with plates; the coach scans who trained on a blue scoreboard and opens a student whose letters match what the student sees.

FIRST VIEWPORT (Hoje, 360 px): rubber header; page title; the next-workout field edge to edge in the day's plate colour with the letter moulded behind, day selector as plate chips, "Treino B — Costas…" title, the plan line, and the white 56 px "Começar treino B" action above the fold; the week bar below.

FORM: Plate colour code carried from the landing world, position 1 (the world was already chosen for the landing; phase 2 extends it); seed key 8e8dccfe (same world, no new roll).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
