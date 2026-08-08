# Getting the resume into Figma, from scratch

Written assuming you've never opened Figma. Takes about fifteen minutes.

---

## Step 0 — Check whether you need this at all

`resume.pdf` in this folder is the finished design, already rendered. Download and open
it. If it looks right and you only want to change wording, you don't need Figma —
that's what the Canva file is for, and I can keep editing it there.

Use Figma if you want to change the **layout**: move sections, adjust spacing, resize
things. That's what the steps below are for.

---

## Step 1 — Copy the design file

Open this link:

https://raw.githubusercontent.com/laurenssilverstein99-vibes/jobs/cursor/resume-source-of-truth-79fb/resume/design/resume.html

You'll see a wall of code. That's expected — it's the resume, written as HTML.

Click anywhere in it, then **Cmd + A** (Mac) or **Ctrl + A** (Windows) to select all,
then **Cmd + C** / **Ctrl + C** to copy. Leave the tab open in case you need it again.

---

## Step 2 — Make a Figma account and a file

1. Go to **figma.com** and sign up. The free plan is enough.
2. You'll land on the Figma home screen.
3. Click the **+ New** button (top right) and choose **Design file**.

You're now looking at an infinite grey canvas. Three things to know:

- **Left panel** — your Layers list. Everything you create shows up here.
- **Right panel** — properties of whatever is selected: size, colour, export.
- **Canvas** — the grey space in the middle.

Nothing is there yet. That's correct.

---

## Step 3 — Install the plugin

1. **Right-click** anywhere on the grey canvas.
2. Choose **Plugins** → **Manage plugins...**
   (If you can't find it, press **Cmd + K** / **Ctrl + K** and type "plugins".)
3. Search for **html.to.design**.
4. Click **Run**. It will install on first use.
5. It may ask you to create a free account or accept the free tier. Do that.

A small plugin window opens on top of your canvas.

---

## Step 4 — Paste the design in

The plugin gives you a few ways to import. You want the one that takes **code** or
**HTML** — not the URL option.

1. Click that tab.
2. Paste with **Cmd + V** / **Ctrl + V**.
3. Click **Import**.

Wait a few seconds. The resume appears on the canvas.

**If there's no paste-code option**, use the URL tab instead and paste this:

`https://htmlpreview.github.io/?https://raw.githubusercontent.com/laurenssilverstein99-vibes/jobs/cursor/resume-source-of-truth-79fb/resume/design/resume.html`

---

## Step 5 — Find it and set the right size

Press **Shift + 1** to zoom out to everything. You should see the resume.

Now set it to true page size. This matters: Figma exports PDFs at 1 pixel = 1 point, so
if you skip this you'll get an 11 × 14.7 inch PDF instead of 8.5 × 11.

1. Click the resume once to select the outer frame. (Or click its name at the top of the
   Layers panel on the left — that's the most reliable way.)
2. Press **K**. This is the **Scale** tool — it resizes the frame *and everything inside
   it* together. Plain resizing would stretch the frame and leave the text behind, so
   don't skip this.
3. In the right panel, find the **W** box and type **612**, then hit Enter.
4. **H** should land near 792 on its own.
5. Press **Escape** or **V** to go back to the normal move tool.

---

## Step 6 — Export a PDF

1. Select the frame again (click its name in the Layers panel).
2. Scroll to the bottom of the right panel to the **Export** section.
3. Click the **+**.
4. Change the format dropdown from PNG to **PDF**.
5. Click **Export**.

That's your resume.

---

## Step 7 — Before you send it anywhere

The amber-highlighted bits are placeholders — the commercial figures, the process you
introduced, the AI tools line. They're highlighted deliberately so they can't go out by
accident. Fill them in, then remove the highlight (select the text, and in the right
panel delete the fill on it).

For company application portals, don't send this PDF. Use `../resume-plaintext.md`
instead — designed multi-element PDFs get misread by applicant tracking systems.
Designed version goes to humans, plain version goes to portals.

---

## If you get stuck

The plugin route produces layers that are pinned in place rather than flowing, so
editing a sentence can make text overlap. If that starts happening, it's a sign the
layout wants rebuilding properly — see [FIGMA.md](FIGMA.md) for that, or go back to
editing in Canva.
