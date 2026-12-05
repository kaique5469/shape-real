---
version: 1
slug: "src-app-site-page-tsx"
primary_target: "src/app/(site)/page.tsx"
related_targets: []
---

# Landing (`/`)

Scope: the public landing page, first surface of the redesign. Visitor mode: **Persuade**.
Audience: Brazilian personal trainers (primary); people who train alone (secondary, visible path).
Action: open the panel with example students (`/testar`); then create the panel (`/entrar?modo=criar&perfil=personal`).
Proof: the real app working with labeled example data: plate math, load progression, the student panel, the system picker, the diet demo. No claims, testimonials or counts (none exist).
Constraints: pt-BR copy reviewed in earlier rounds (tests lock it); LCP ceiling +10% vs 233719a; 360 px; PWA caches fonts declared in CSS.
Memorable moment: the barbell in the first viewport loads itself, plate by plate, in competition colors, to the student's next load.
Unresolved: real photos of the owner's gym or students (stock or none until then); app screens adopt this world in phase 2.

## Direction contract

THESIS: The page is a loaded barbell. The competition plate code (25 red, 20 blue, 15 yellow, 10 green, 5 white, 1,25 chrome) is the whole system: every load wears its plate color and color owns whole fields, not accents. Refuses today's cream page with tiny red accents and spreadsheet mocks, and the dark-neon athlete-photo fitness hero.

OWN-WORLD: Iron-black rubber platform and chalk-white reading fields; plate red, blue, yellow and green at full saturation as section fields and as plate stacks; steel chrome for bars, collars and rules. Display: Big Shoulders Display 800–900, condensed, uppercase, stamped numerals; UI and body in Archivo. Plates drawn in side view as tall rounded slabs on a steel sleeve. No icon-card grids.

STORY: A personal understands in one screen that the app knows every student's last and next load, sends the plan by WhatsApp link and gets the workout back in one panel; believes it because the page runs the real plate math and shows the panel with example data; taps "Ver o painel com alunos de exemplo".

FIRST VIEWPORT: Black platform. Headline in Big Shoulders 900, three lines filling the width at 360 px. Full-bleed barbell under it loading per side to the student's next load, with "Juliana · Supino · 50 → 52,5 kg · por lado 15 + 1,25" labeled as example. Primary CTA full width in plate yellow with iron text; "Criar meu painel" as secondary; one line for people who train alone. Desktop: copy left, barbell bleeding off the right edge.

FORM: Plate color code, position 1 on my ordered list (user locked it over the dealt newspaper direction); seed key 8e8dccfe (degraded roll, no challengers).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
