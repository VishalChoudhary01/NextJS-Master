"use client";

import { motion } from "motion/react";
import { FileCode2, Folder } from "lucide-react";
import { generatorSnapshot } from "./project-examples.data";

function buildTreeRows(paths) {
  const root = { name: "src", kind: "folder", children: [] };

  for (const path of paths) {
    const segments = path.split("/").slice(1);
    let parent = root;

    segments.forEach((segment, index) => {
      const isFile = index === segments.length - 1;
      let child = parent.children.find((node) => node.name === segment);

      if (!child) {
        child = { name: segment, kind: isFile ? "file" : "folder", children: [] };
        parent.children.push(child);
      }

      parent = child;
    });
  }

  const rows = [];
  function flatten(node, level, parentPath = "") {
    const path = parentPath ? `${parentPath}/${node.name}` : node.name;
    rows.push({ path, name: node.name, kind: node.kind, level });
    const children = [...node.children].sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "folder" ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    for (const child of children) flatten(child, level + 1, path);
  }
  flatten(root, 0);
  return rows;
}

export function FolderPreview({ example, prefersReduced }) {
  const rows = buildTreeRows(example.paths);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden border border-border/70 bg-surface-raised"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 px-4 py-3 sm:px-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground">
            Generated file structure
          </p>
          <p className="mt-1 text-[9px] text-muted">
            Representative paths from the selected configuration
          </p>
        </div>
        <span className="font-mono text-[9px] tabular-nums text-muted/70">
          nextjs-master-setup · v{generatorSnapshot.packageVersion}
        </span>
      </div>

      <div className="px-3 py-4 sm:px-5 sm:py-5">
        <ul className="space-y-1.5" aria-label={"Selected generated paths for " + example.label}>
          {rows.map((item, index) => (
            <motion.li
              key={item.path}
              initial={prefersReduced ? false : { opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: prefersReduced ? 0 : index * 0.012 }}
              className="flex min-w-0 items-center gap-2 font-mono text-[10px] leading-relaxed sm:text-[11px]"
              style={{ paddingLeft: `${item.level * 15}px` }}
            >
              {item.kind === "folder" ? (
                <Folder size={12} className="shrink-0 text-muted/65" aria-hidden="true" />
              ) : (
                <FileCode2 size={12} className="shrink-0 text-brand-primary/75" aria-hidden="true" />
              )}
              <span className={item.kind === "folder" ? "text-foreground/75" : "text-muted"}>
                {item.name}{item.kind === "folder" ? "/" : ""}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border/60 px-4 py-2.5 sm:px-5">
        <span className="text-[9px] text-muted/70">Illustrative source paths</span>
        <span className="text-[9px] font-medium text-brand-primary">Built from selected options</span>
      </div>
    </motion.div>
  );
}
