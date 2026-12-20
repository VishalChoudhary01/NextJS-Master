"use client";

import { motion } from "motion/react";
import { FileCode2, Folder } from "lucide-react";
import { generatorSnapshot } from "./project-examples.data";
import { listItemReveal, shortListStagger } from "@/lib/motion";

function buildTreeGroups(paths) {
  const groups = new Map();

  for (const path of paths) {
    const segments = path.split("/").slice(1);
    const groupName = segments[0];
    const nestedPath = segments.slice(1).join("/");

    if (!groupName || !nestedPath) continue;

    if (!groups.has(groupName)) groups.set(groupName, []);
    groups.get(groupName).push({ path, label: nestedPath });
  }

  return [...groups.entries()].map(([name, files]) => ({ name, files }));
}

export function FolderPreview({ example, paths = example.paths, prefersReduced }) {
  const groups = buildTreeGroups(paths);

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 pb-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-foreground sm:text-[11px]">
            Representative generated paths
          </p>
          <p className="mt-1 text-[9px] leading-relaxed text-muted">
            Illustrative snapshot · not a live run
          </p>
        </div>
        <span className="font-mono text-[9px] tabular-nums text-muted/75">
          v{generatorSnapshot.packageVersion}
        </span>
      </div>

      <motion.div
        initial={prefersReduced ? false : "hidden"}
        whileInView={prefersReduced ? undefined : "visible"}
        viewport={{ once: true, amount: 0.22 }}
        variants={shortListStagger}
        className="mt-4 space-y-3.5"
        aria-label={"Representative paths for " + example.label}
      >
        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-foreground/85">
          <Folder
            size={12}
            className="shrink-0 text-brand-primary/80"
            aria-hidden="true"
          />
          <span>src/</span>
        </div>

        {groups.map((group, groupIndex) => (
          <motion.div
            key={group.name}
            variants={listItemReveal}
            custom={prefersReduced ? 0 : groupIndex * 0.045}
            className="grid min-w-0 grid-cols-[minmax(78px,0.34fr)_minmax(0,1fr)] gap-x-3 sm:gap-x-5"
          >
            <div className="flex items-start gap-1.5 pt-0.5 font-mono text-[10px] font-medium text-foreground/75">
              <Folder
                size={11}
                className="mt-0.5 shrink-0 text-muted/65"
                aria-hidden="true"
              />
              <span className="break-all">{group.name}/</span>
            </div>

            <motion.ul variants={shortListStagger} className="min-w-0 space-y-1.5">
              {group.files.map((file, fileIndex) => (
                <motion.li
                  key={file.path}
                  variants={listItemReveal}
                  custom={prefersReduced ? 0 : fileIndex * 0.025}
                  className="flex min-w-0 items-start gap-1.5 font-mono text-[9px] leading-[1.55] text-muted sm:text-[10px]"
                >
                  <FileCode2
                    size={11}
                    className="mt-0.5 shrink-0 text-brand-primary/75"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">{file.label}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
