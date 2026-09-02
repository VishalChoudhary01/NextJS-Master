/* ── Folder tree preview ─────────────────────────────────── */

export function FolderPreview({ folder }) {
  const lines = [
    { indent: 0, text: "project/", type: "dir" },
    { indent: 1, text: "├── src/", type: "dir" },
    ...folder.src.map((item, i, arr) => ({
      indent: 2,
      text: `${i === arr.length - 1 ? "└── " : "├── "}${item}`,
      type: "dir",
    })),
    { indent: 1, text: "├── app/", type: "dir" },
    ...folder.app.map((item, i, arr) => ({
      indent: 2,
      text: `${i === arr.length - 1 ? "└── " : "├── "}${item}`,
      type: item.endsWith("/") ? "dir" : "file",
    })),
    { indent: 1, text: "└── components/", type: "dir" },
    ...folder.components.map((item, i, arr) => ({
      indent: 2,
      text: `${i === arr.length - 1 ? "└── " : "├── "}${item}`,
      type: "dir",
    })),
  ];

  return (
    <div className="mt-4 rounded-lg border border-border/40 bg-surface/50 p-3.5 font-mono text-[11px] leading-relaxed dark:border-border/30 dark:bg-surface/40">
      {lines.map((line, i) => (
        <div
          key={i}
          className={`${
            line.type === "dir"
              ? "text-foreground/70 dark:text-foreground/60"
              : "text-muted/70 dark:text-muted/80"
          }`}
          style={{ paddingLeft: `${line.indent * 14}px` }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
}
