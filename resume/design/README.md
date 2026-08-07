# Resume design

`resume.html` is the design. `preview.png` and `resume.pdf` are rendered from it.

Open the HTML in a browser and print to PDF — the `@page` rules produce a true
single-page US Letter document with no browser headers.

## Getting it into Figma

**Fast route.** Install the free **html.to.design** plugin, paste in `resume.html`, and
you get editable layers. Caveat: everything arrives absolutely positioned, with no
auto-layout. Fine for tweaking, annoying to restructure.

**Better route.** Rebuild it natively from the spec below, using auto-layout for the
bullet lists and the label/value rows. It takes longer and you end up with a file that
actually flexes when you edit copy.

## Frame size, and why it matters

Figma exports PDF at **1px = 1pt**, so a frame sized in screen pixels comes out at the
wrong physical size. For a true US Letter PDF:

| | Frame | Margin | Body |
|---|---|---|---|
| Figma (export-correct) | **612 × 792** | 37.5 | 7.7 |
| HTML / Canva (96 dpi) | 816 × 1056 | 50 | 10.2 |

The Figma column is the HTML column × 0.75. Use the Figma numbers if you want File →
Export → PDF to produce 8.5 × 11 inches.

## Type scale

Sizes in Figma units (612-wide frame). Multiply by 1.333 for the HTML/Canva scale.

| Element | Size | Weight | Tracking | Colour |
|---|---|---|---|---|
| Name | 26 | 600 | -0.025em | ink |
| Contact | 7.7 | 400 | — | muted |
| Summary | 8.5 | 400 | — | body |
| Section label | 6.8 | 700 | 0.155em, uppercase | accent |
| Employer | 10 | 600 | -0.008em | ink |
| Firm descriptor | 7.4 | 400 | — | muted |
| Dates | 7.5 | 500 | — | muted |
| Titles | 7.7 | 600 | — | accent |
| Body / bullets | 7.7 | 400 | line-height 1.46 | body |
| "Selected engagements" | 6.6 | 700 | 0.13em, uppercase | muted |
| Row label | 7.3 | 600 | — | ink |
| Row value | 7.7 | 400 | — | body |

One typeface throughout — **Inter**, on Google Fonts and available in Figma. Weight,
size and colour do all the work. If you want more character, swapping only the name to
a display serif (Instrument Serif, Newsreader) is a one-element change and the safest
way to add personality without the page turning into a template.

## Colour

| Token | Hex | Used for |
|---|---|---|
| ink | `#14181F` | Name, employers, row labels |
| body | `#333B47` | Body copy |
| muted | `#767F8C` | Dates, descriptors, sector tags |
| accent | `#1F3A5F` | Section labels, job titles |
| rule | `#DFE3E9` | Hairlines, engagement block border |
| fill | `#FDF0D0` / `#D9A441` | To-fill markers — delete before sending |

## Spacing

- Section gap 13.5 · bullet gap 3.2 · bullet hanging indent 9.8
- Engagements block: 1.5 left rule, 9.8 left padding
- Label column 88.5, gutter 9

## A note on density

Body sits at 7.7pt, which is at the tight end of readable. That's the cost of keeping
six client engagements and two employers on one page. Cutting two or three bullets
would buy you 9pt, which is more comfortable. Worth doing if you ever print it.

## Before sending

Delete the highlighted to-fill markers. They're styled to be obvious on purpose so
they can't ship by accident.
