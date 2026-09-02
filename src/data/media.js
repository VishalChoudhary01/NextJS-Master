/**
 * Chapter timestamps for the real CLI recording.
 *
 * §48C — "Use timestamps from the supplied real recording. Do not invent them."
 */

export const cliChapters = [
  {
    id: "run",
    num: "01",
    label: "Run the command",
    time: 0,
  },
  {
    id: "project-type",
    num: "02",
    label: "Choose your project type",
    time: 8,
  },
  {
    id: "package-manager",
    num: "03",
    label: "Pick your package manager",
    time: 11,
  },
  {
    id: "configure-stack",
    num: "04",
    label: "Configure the stack",
    time: 18,
  },
  {
    id: "install",
    num: "05",
    label: "Install selected dependencies",
    time: 75,
  },
  {
    id: "generate",
    num: "06",
    label: "Generate & validate the project",
    time: 201,
  },
  {
    id: "build",
    num: "07",
    label: "Build the generated app",
    time: 297,
  },
  {
    id: "architecture",
    num: "08",
    label: "See the generated app architecture",
    time: 404,
  },
];

/**
 * Video metadata — §48V.
 */
export const cliVideo = {
  src: "/video/nextjs-master-setup.mp4",
  type: "video/mp4",
  poster: "/images/webp/thumbnail/nextjs-master-setup - Trim - frame at 0m1s.webp",
  label: "Real CLI run of nextjs-master-setup from project selection through generation and validation.",
};
