# Building this in Figma

Two ways in. The plugin is faster; the rebuild gives you a file that actually flexes
when you edit copy. Both produce the same design.

**Never used Figma? Start with [FIGMA-FIRST-TIME.md](FIGMA-FIRST-TIME.md)**, which
assumes no prior knowledge and walks through account setup, the plugin, and export.
Also check whether you need Figma at all — `resume.pdf` in this folder is the finished
design, already rendered.

---

## Before either route: frame size

Figma exports PDF at **1 px = 1 pt**. A frame sized in screen pixels exports at the
wrong physical size — an 816 × 1056 frame becomes an 11 × 14.7 inch PDF.

**Make the frame 612 × 792.** Every number in this document is already scaled for it.
(If you ever need the browser-scale numbers, multiply by 1.333.)

---

## Route A — Import the HTML (about 10 minutes)

1. New Figma design file.
2. Right-click the canvas → **Plugins → Manage plugins** → search **html.to.design** →
   install.
3. Run it. It offers import by URL or by pasting code — use the paste option and drop
   in the contents of `resume.html`.
4. It lands as a frame of absolutely positioned layers. Resize the outer frame to
   612 × 792 and scale the contents to match.

Good enough for small copy tweaks. There's no auto-layout, so anything that changes
text length means nudging layers by hand. If you plan to keep this resume alive for
more than one application, do Route B instead.

---

## Route B — Rebuild it natively (about an hour)

### 1. Set up styles first

Doing this before you draw anything saves the whole hour back later.

**Colour styles**

| Name | Hex | Used on |
|---|---|---|
| `ink` | `#14181F` | Name, employer names, row labels |
| `body` | `#333B47` | Body copy |
| `muted` | `#767F8C` | Dates, firm descriptors, sector tags |
| `accent` | `#1F3A5F` | Section labels, job titles |
| `rule` | `#DFE3E9` | Hairlines, engagement block border |

**Text styles** — all Inter, which ships with Figma. Letter spacing is given as a
percentage, which is what Figma's field expects.

| Style name | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Name | 26 | Semi Bold | 105% | −2.5% |
| Contact | 7.7 | Regular | 146% | 0 |
| Summary | 8.5 | Regular | 152% | 0 |
| Section label | 6.8 | Bold | 100% | 15.5% |
| Employer | 10 | Semi Bold | 120% | −0.8% |
| Descriptor | 7.4 | Regular | 120% | 0 |
| Dates | 7.5 | Medium | 120% | 0 |
| Titles | 7.7 | Semi Bold | 130% | 0 |
| Body | 7.7 | Regular | 146% | 0 |
| Engagements label | 6.6 | Bold | 100% | 13% |
| Row label | 7.3 | Semi Bold | 130% | 0 |
| Row value | 7.7 | Regular | 146% | 0 |

Set **Section label** and **Engagements label** to uppercase in the type panel rather
than typing capitals, so the text stays searchable and easy to edit.

### 2. Page frame

Frame **612 × 792**. Vertical auto-layout, padding **37.5** on all sides, item spacing
**13.5**, clip content on.

Everything below is a direct child of this frame.

### 3. Header

Vertical auto-layout, spacing 5.

- **Name** — "Lauren Silverstein", Name style, `ink`
- **Contact** — one text layer: `Brooklyn, NY · 215-805-1253 · laurenssilverstein99@gmail.com`,
  Contact style, `muted`. Colour the two middots `#C3C9D2` so the separators recede.
- **Summary** — Summary style, `body`, fixed width **495**. Bold the four client names
  and set them to `ink`.

### 4. Section headers

Each one is a horizontal auto-layout, align centre, spacing 8.25, width fill:

- Text layer in Section label style, `accent`
- A rectangle **1 px** high, fill `rule`, horizontal resizing set to **fill container**

That's what produces the label-then-hairline effect. Make it a component once and reuse
it for Experience, Capabilities, and Education & interests.

### 5. Job blocks

Vertical auto-layout, spacing 1.5. Between the two jobs, spacing 11.25.

**Job head** — horizontal auto-layout, width fill, **space between**, align bottom:

- Left: horizontal auto-layout, spacing 7.5 — Employer style (`ink`) then Descriptor
  style (`muted`), e.g. "Proto" + "Innovation, brand & experience consultancy · New York"
- Right: Dates style, `muted`, e.g. "2025 — Present"

**Titles line** — Titles style. Current title in `accent`; the separator and prior title
in `muted` at Medium weight.

**Bullets** — don't build these as separate layers. Use **one text layer for the whole
list** and apply Figma's bulleted list from the type panel. Then set paragraph spacing
to **3.2**. Editing copy afterwards costs nothing.

### 6. Selected engagements block

A frame with vertical auto-layout, spacing 3.4, left padding **9.75**, vertical padding
6.75.

Give the frame a stroke in `rule` at **1.5**, then open the stroke dropdown and switch
from All to **Left** only. That's the vertical rule.

Inside: the Engagements label, then one text layer per engagement — client name in
Semi Bold `ink`, the sector tag in `muted`, the rest in Body style.

### 7. Capabilities and Education

Both are the same pattern. Each row is a horizontal auto-layout, width fill, spacing 9:

- Label — Row label style, fixed width **88.5**
- Value — Row value style, width fill

Row spacing 4. Four rows under Capabilities (delivery and operations, strategy and
craft, AI, tools), two under Education & interests.

### 8. Export

**File → Export frame → PDF.** With a 612 × 792 frame you get a true 8.5 × 11 page.

---

## Before you send it

Delete the amber to-fill markers. They're deliberately loud so they can't ship by
accident, but they will ship if you don't look.

Keep a plain single-column version for company portals — `../resume-plaintext.md`.
Designed PDFs go to humans; portals get the plain one.
