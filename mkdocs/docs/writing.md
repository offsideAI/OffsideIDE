# Writing your book

You write in the **Structured** editor — a visual, block‑based editor. Every paragraph is a *semantic block* (a chapter title, a body paragraph, a verse, a scene break…), and EscapeVelocity turns those blocks into clean, professional LaTeX for you. You never see markup while you write.

<figure markdown="span">
  ![The structured editor with the slash menu open](assets/img/slash-menu.png)
  <figcaption>Type <kbd>/</kbd> at the start of an empty block to choose a style. Each style also has a keyboard shortcut.</figcaption>
</figure>

## The slash menu

To change a block’s style, put the cursor at the **start of an empty block** and type <kbd>/</kbd>. A menu appears; keep typing to filter (e.g. `verse`, `pull`, `quote`), use <kbd>↑</kbd>/<kbd>↓</kbd> to move, and <kbd>↵</kbd> to apply. Press <kbd>Esc</kbd> to dismiss it.

## Block styles

| Style | What it’s for | Shortcut |
| --- | --- | --- |
| **Body** | Ordinary prose paragraph | — |
| **Chapter Title** | Starts a new chapter (also appears in the outline) | <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>1</kbd> |
| **Heading 2** | Section heading within a chapter | — |
| **Heading 3** | Sub‑section heading | — |
| **Block Quote** | Indented quotation | <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>Q</kbd> |
| **Verse** | Poetry / line‑broken verse | <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>V</kbd> |
| **Pull Quote** | Centered, emphasized excerpt | <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>P</kbd> |
| **Scene Break** | A typographic break (`* * *`) | <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>0</kbd> |
| **Raw LaTeX** | An escape hatch — hand‑written LaTeX | <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>R</kbd> |

!!! tip "Raw LaTeX, when you need it"
    Most books never need it, but a **Raw LaTeX** block lets you drop in exactly the LaTeX you want (a custom environment, a special character sequence, fine spacing). It’s passed straight through to the compiler.

## Inline formatting (marks)

Select text and apply a mark:

| Mark | Shortcut |
| --- | --- |
| **Bold** | <kbd>⌘</kbd>+<kbd>B</kbd> |
| *Italic* | <kbd>⌘</kbd>+<kbd>I</kbd> |
| S&nbsp;m&nbsp;a&nbsp;l&nbsp;l&nbsp;&nbsp;caps | <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>K</kbd> |

The generator also handles the fiddly bits of real prose automatically — literal `%`, `&`, `#`, `_`, en/em dashes and the like are escaped and typeset correctly, so text like “50% off, A & B, #1, and a_b” comes out right.

## The outline

Chapters, sections and headings appear live in the **Structure** tab on the left as you write. Add a **Chapter Title** (<kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>1</kbd>) and it shows up immediately in the outline and as a new chapter in the preview.

<figure markdown="span">
  ![The Structure outline reflecting the document](assets/img/workspace-dark.png)
  <figcaption>The Structure outline (left) mirrors the document — chapters in bold, sub‑headings indented beneath them.</figcaption>
</figure>

## Front matter & back matter

The editor edits your book’s **body**. Front matter (like a *Preface*) and back matter (like *About the Author*) that ship with the sample are rendered in the preview but aren’t part of the body editor — that separation is by design, so structural pages stay out of your writing flow.

## Live typesetting

There’s nothing to “save and compile.” About half a second after you stop typing, EscapeVelocity regenerates the LaTeX and recompiles, and the preview updates. The status strip shows **Compiling…** while it works and **Ready** when the new pages are in. To force a rebuild, press <kbd>⌘</kbd>+<kbd>↵</kbd>.

---

Next: **[Page setup & design →](page-setup.md)**
