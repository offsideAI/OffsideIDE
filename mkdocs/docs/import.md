# Importing a manuscript

Already have a draft in Markdown? Bring it in with **Import** — the button in the [title bar](interface.md#title-bar), or <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>I</kbd>.

<figure markdown="span">
  ![The Import manuscript dialog](assets/img/import-empty.png)
  <figcaption>Paste Markdown, or click <strong>Open .md file…</strong> to load one from disk.</figcaption>
</figure>

## What gets imported

EscapeVelocity maps common Markdown to its semantic blocks:

| Markdown | Becomes |
| --- | --- |
| `# Heading` | Chapter |
| `## Heading` / `### Heading` | Section headings |
| Paragraph text | Body paragraphs |
| `> quote` | Block quote |
| `---` | Scene break |
| `**bold**` | **Bold** |
| `*italic*` | *Italic* |

!!! note "DOCX is coming"
    Markdown (`.md`, `.markdown`, `.txt`) is supported today. DOCX import is planned.

## Review before you replace

Importing is deliberate, not a guess. As soon as there’s text to parse, a **Review** line summarizes what EscapeVelocity found — how many chapters, headings and paragraphs — so you can confirm the structure is what you expect before committing.

<figure markdown="span">
  ![The Import dialog with pasted Markdown and a review summary](assets/img/import-filled.png)
  <figcaption>The review summary confirms the parsed structure. <strong>Importing replaces the current document.</strong></figcaption>
</figure>

## Steps

1. Open the dialog (<kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>I</kbd>).
2. **Paste** your Markdown into the text area, or click **Open .md file…** to load a file.
3. Check the **Review** line.
4. Click **Import**.

The editor, outline and preview are all replaced with your imported manuscript, with bold/italic preserved. From there, refine styles with the [slash menu](writing.md) and shape the book in the [inspector](page-setup.md).

!!! warning "Import replaces the current document"
    There’s no merge — importing swaps in the new manuscript. If you have unsaved work you want to keep, export or copy it out first.

---

Next: **[Exporting for print →](export.md)**
