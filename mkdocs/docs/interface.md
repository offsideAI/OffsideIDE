# The workspace

EscapeVelocity is a single window with three resizable panes, a title bar, and a status strip. Every layout choice — pane sizes and which panes are visible — is remembered between launches.

<figure markdown="span">
  ![The workspace, annotated](assets/img/workspace-dark.png)
  <figcaption>Structure (left) · Editor (center) · Preview (right), with the title bar above and the status strip below.</figcaption>
</figure>

## The three panes

**Structure (left).** A tabbed dock. The **Structure** tab shows your book’s outline — every chapter, section and heading. The **Settings** tab is the [PageSetting inspector](page-setup.md), where you control fonts, trim and margins.

**Editor (center).** Where you write. It has two views: the visual **Structured** editor and the read‑only **LaTeX** source. See **[Writing your book](writing.md)** and **[Preview & LaTeX](preview-latex.md)**.

**Preview (right).** A page‑true PDF of your book, compiled by Tectonic and rendered at the real trim size. Click any page to jump to its place in the source.

## Title bar

The title bar carries the app name and two actions:

| Button | Opens | Shortcut |
| --- | --- | --- |
| **Import** | [Import a manuscript](import.md) (Markdown / `.md`) | <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>I</kbd> |
| **Export** | [Export with KDP preflight](export.md) | <kbd>⌘</kbd>+<kbd>E</kbd> |

A hint on the right (`⌘⇧P commands`) reminds you of the [command palette](shortcuts.md), which can run every action in the app.

## Status strip

The status strip along the bottom reports the state of the typesetting engine and the book:

- **Compile status** — a colored dot with *Ready*, *Compiling…*, or *Compile error* (hover for the error text).
- **Page count** — e.g. `5 pages`. An **· odd** flag appears when the count is odd; KDP requires an even page count, and export adds a blank final page automatically.
- **Editor mode** — *Structured* or *LaTeX*, matching the center pane.

## Adjusting the layout

Drag the dividers between panes to resize them; the sizes persist across restarts. You can also hide either side pane to focus on writing.

=== "Hide the Structure pane"

    Press <kbd>⌘</kbd>+<kbd>1</kbd> to collapse the left dock and give the editor and preview more room.

    <figure markdown="span">
      ![Structure pane hidden](assets/img/layout-no-structure.png)
      <figcaption>Editor + Preview, with the Structure dock hidden (<kbd>⌘</kbd>+<kbd>1</kbd>).</figcaption>
    </figure>

=== "Hide the Preview pane"

    Press <kbd>⌘</kbd>+<kbd>2</kbd> to hide the preview and write full‑width — handy for long drafting sessions.

    <figure markdown="span">
      ![Preview pane hidden](assets/img/layout-no-preview.png)
      <figcaption>Structure + Editor, with the Preview hidden (<kbd>⌘</kbd>+<kbd>2</kbd>).</figcaption>
    </figure>

Both toggles are also available in the [command palette](shortcuts.md).

## Light & dark themes

Toggle between light and dark with <kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>T</kbd> (or **Toggle Light / Dark Theme** in the command palette). Your choice is remembered.

<figure markdown="span">
  ![The workspace in the light theme](assets/img/workspace-light.png)
  <figcaption>The same workspace in the light theme.</figcaption>
</figure>

---

Next: **[Writing your book →](writing.md)**
