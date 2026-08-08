# Resume source of truth

Two files, one set of facts. Edit `resume.json`; regenerate everything else from it.

## Files

**`resume.json`** — content as structured data, in the [JSON Resume](https://jsonresume.org/schema/)
schema. This is the file to edit. It carries no styling opinions, so any renderer can
read it.

**`resume-plaintext.md`** — a single-column version for applicant tracking systems.
Standard section headings (Work Experience, Skills, Education), no columns, no text
boxes, no graphics. Paste into Google Docs or Word and export to PDF for company
portals.

## Where the JSON can go

- **[Reactive Resume](https://rxresu.me/)** — free and open source, imports and exports
  this schema, renders to PDF in the browser. No setup.
- **[Typst](https://typst.app/)** — templates that read `resume.json` directly and
  compile to PDF. More control, needs a CLI.
- Any other JSON Resume theme.

## Tailoring per application

Rather than copying the whole file per employer, keep this as the base and create
variants that select from it. The point is that a fact lives in exactly one place, so
a promotion or a new client gets added once instead of five times.

## Still to fill in

Placeholders are marked with `[ ]` in both files:

- Commercial figures: book size, follow-on work converted
- The process or ritual introduced, and how many teams use it
- Number of engagement managers mentored
- Workshop and working-session sizes
- AI tools, and specifically what they were used for

## Note on client names

Naming clients on a resume is normal in consulting. Publishing engagement detail
publicly is a different bar and usually needs sign-off. Check before any of this goes
on a personal site.
