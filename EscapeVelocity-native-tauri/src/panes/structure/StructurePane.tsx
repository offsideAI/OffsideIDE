/** Left dock — the book outline. Reflects the whole document: front matter
 *  (e.g. a Preface), the body chapters/headings, and back matter (e.g. About
 *  the Author). Read-only in M3; drag-to-reorder is a later refinement. */
import { useEffect, useState } from "react";
import { useCompile } from "../../compile/store";
import { isTauri, synctexForward } from "../../compile/api";
import type { Document, Inline, Node } from "../../model/types";

function plain(items: Inline[]): string {
  let s = "";
  for (const it of items) {
    if (it.type === "text") s += it.value;
    else s += plain(it.content);
  }
  return s;
}

interface Row {
  kind: "group" | "chapter" | "h2" | "h3";
  label: string;
}

/** Collect the chapter/section/heading rows for one run of nodes. */
function collect(nodes: Node[]): Row[] {
  const rows: Row[] = [];
  const visit = (nodes: Node[]) => {
    for (const node of nodes) {
      if (node.type === "chapter" || node.type === "part") {
        rows.push({ kind: "chapter", label: plain(node.title) || "Untitled chapter" });
        visit(node.children);
      } else if (node.type === "section") {
        rows.push({ kind: "h2", label: plain(node.title) || "Section" });
        visit(node.children);
      } else if (node.type === "heading") {
        rows.push({ kind: node.level >= 3 ? "h3" : "h2", label: plain(node.content) || "Heading" });
      }
    }
  };
  visit(nodes);
  return rows;
}

/** Full-document outline, in page order: front matter → body → back matter.
 *  Front/back matter are the parts (Preface, About the Author, …) that render
 *  in the preview but live outside `body`; they belong in the outline too. When
 *  a book has front or back matter, each run gets a small group heading so its
 *  place in the book is clear; a body-only book stays a flat list. */
function buildOutline(doc: Document): Row[] {
  const front = collect(doc.front_matter);
  const body = collect(doc.body);
  const back = collect(doc.back_matter);
  const grouped = front.length > 0 || back.length > 0;

  const rows: Row[] = [];
  const addSection = (label: string, section: Row[]) => {
    if (section.length === 0) return;
    if (grouped) rows.push({ kind: "group", label });
    rows.push(...section);
  };
  addSection("Front matter", front);
  addSection("Body", body);
  addSection("Back matter", back);
  return rows;
}

/** 1-based line numbers of the sectioning commands in the generated LaTeX, in
 *  document order — one per outline content row. Feeds SyncTeX so each entry can
 *  show the physical page it opens on (the gaps reveal blank/recto-start pages).
 *  `\chapterstyle{…}`, `\frontmatter`, etc. are excluded by requiring a brace. */
const SECTIONING = /^\s*\\(?:part|chapter|section|subsection)\*?\s*\{/;
function sectioningLines(tex: string): number[] {
  const out: number[] = [];
  const lines = tex.split("\n");
  for (let i = 0; i < lines.length; i++) if (SECTIONING.test(lines[i])) out.push(i + 1);
  return out;
}

/** The full-document outline with a physical page number for each entry. */
export function StructureOutline() {
  const document = useCompile((s) => s.document);
  const tex = useCompile((s) => s.tex);
  const ranAt = useCompile((s) => s.ranAt);
  const rows = document ? buildOutline(document) : [];

  // Physical page for each content row, via SyncTeX. Recomputed after every
  // successful compile (`ranAt`) since pagination shifts with edits/settings.
  const [pages, setPages] = useState<(number | null)[]>([]);
  useEffect(() => {
    let cancelled = false;
    const contentCount = rows.filter((r) => r.kind !== "group").length;
    const lines = sectioningLines(tex);
    // Only annotate when the source maps 1:1 to the outline (avoids misaligned
    // numbers, e.g. if a raw-LaTeX block emits its own sectioning command).
    if (!isTauri() || contentCount === 0 || lines.length !== contentCount) {
      setPages([]);
      return;
    }
    void (async () => {
      const res = await Promise.all(lines.map((ln) => synctexForward(ln).catch(() => null)));
      if (!cancelled) setPages(res.map((r) => (r ? r.page : null)));
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ranAt, tex]);

  // Map each row index to its content-row index (group headers -> -1).
  const contentIndex: number[] = [];
  let seen = 0;
  for (const r of rows) contentIndex.push(r.kind === "group" ? -1 : seen++);

  return (
    <div className="ev-pane__body ev-outline">
      {rows.length === 0 ? (
        <div className="ev-empty">
          <div className="ev-empty__title">No chapters yet</div>
          <div className="ev-empty__hint">
            Add a Chapter Title in the editor (<span className="ev-kbd">⌘⌥1</span>) and it appears
            here.
          </div>
        </div>
      ) : (
        <ul className="ev-outline__list">
          {rows.map((r, i) => {
            const ci = contentIndex[i];
            const page = ci >= 0 ? (pages[ci] ?? null) : null;
            return (
              <li key={i} className={`ev-outline__row ev-outline__row--${r.kind}`} title={r.label}>
                <span className="ev-outline__label">{r.label}</span>
                {page != null && <span className="ev-outline__page">{page}</span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
