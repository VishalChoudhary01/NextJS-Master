function unique(items) {
  return [...new Set(items)];
}

export function deriveOptionalDependencies(config) {
  const dependencies = [];
  const devDependencies = [];

  if (config.useMotion) dependencies.push("motion");
  if (config.useLenis) dependencies.push("lenis");
  if (config.useTheme) dependencies.push("next-themes");
  if (config.useRedux) dependencies.push("@reduxjs/toolkit", "react-redux");
  if (config.useReactQuery) dependencies.push("@tanstack/react-query");
  if (config.useZustand) dependencies.push("zustand");
  if (config.useHookForm) dependencies.push("react-hook-form");
  if (config.useZod) dependencies.push("zod");
  if (config.useHookForm && config.useZod) dependencies.push("@hookform/resolvers");
  if (config.useLucide) dependencies.push("lucide-react");
  if (config.useReactIcons) dependencies.push("react-icons");

  if (config.styling === "tailwind" && config.useClsx) dependencies.push("clsx");
  if (config.styling === "tailwind" && config.useTailwindMerge) dependencies.push("tailwind-merge");

  if (config.useShadcn) {
    dependencies.push("clsx", "tailwind-merge");
    if (config.shadcnComponents.includes("button")) {
      dependencies.push("class-variance-authority", "@radix-ui/react-slot");
    }
    if (config.shadcnComponents.includes("separator")) {
      dependencies.push("@radix-ui/react-separator");
    }
  }

  if (config.codeQuality === "eslint") dependencies.push();
  if (config.codeQuality === "eslint") devDependencies.push("eslint", "eslint-config-next");
  if (config.codeQuality === "biome") devDependencies.push("@biomejs/biome");
  if (config.styling === "tailwind") devDependencies.push("tailwindcss", "@tailwindcss/postcss");
  if (config.useReactCompiler) devDependencies.push("babel-plugin-react-compiler");

  return {
    dependencies: unique(dependencies).sort(),
    devDependencies: unique(devDependencies).sort(),
  };
}

export function deriveGeneratedFiles(config) {
  const source = config.language === "ts" ? "ts" : "js";
  const component = config.language === "ts" ? "tsx" : "jsx";
  const files = [
    "src/app/globals.css",
    `src/config/site.${source}`,
    `src/components/common/button.${component}`,
    `src/components/common/container.${component}`,
    `src/app/layout.${component}`,
    `src/app/page.${component}`,
    "README.md",
    config.language === "ts" ? "next.config.ts" : "next.config.mjs",
  ];

  if (config.generateNavbar) files.push(`src/components/shared/navbar.${component}`);
  if (config.useTheme) files.push(`src/components/shared/theme-toggle.${component}`);

  if (config.useMotion) {
    files.push(
      `src/lib/motion/variants.${source}`,
      `src/lib/motion/transitions.${source}`,
      `src/lib/motion/presets.${source}`,
      `src/lib/motion/index.${source}`,
      `src/components/motion/reveal.${component}`,
    );
  }

  if (config.useLenis) {
    files.push(
      `src/lib/lenis/config.${source}`,
      `src/lib/lenis/lenis-provider.${component}`,
      `src/lib/lenis/index.${source}`,
    );
  }

  if (config.useReactQuery) files.push(`src/components/providers/query-provider.${component}`);

  if (config.useHookForm) {
    files.push(`src/forms/example-form.${component}`);
    if (config.useZod) files.push(`src/forms/schema.${source}`);
  } else if (config.useZod) {
    files.push(`src/schemas/common.schema.${source}`);
  }

  if (config.useZustand) {
    files.push(`src/state/zustand/app-store.${source}`, `src/state/zustand/index.${source}`);
  }

  if (config.useRedux) {
    const features = config.projectType === "dashboard" && config.dashboardFeatures.length
      ? config.dashboardFeatures
      : ["ui"];
    files.push(
      `src/store/store.${source}`,
      `src/store/root-reducer.${source}`,
      `src/store/hooks.${source}`,
      `src/store/provider.${component}`,
      `src/store/index.${source}`,
      `src/store/slices/index.${source}`,
      ...features.flatMap((feature) => [
        `src/features/${feature}/${feature}.slice.${source}`,
        `src/features/${feature}/index.${source}`,
      ]),
    );
  }

  if (config.useShadcn) {
    files.push("components.json", `src/lib/utils.${source}`);
    config.shadcnComponents.forEach((item) => files.push(`src/components/ui/${item}.${component}`));
    if (config.shadcnComponents.length) files.push(`src/components/ui/index.${source}`);
  }

  if (config.useTheme || config.useRedux || config.useReactQuery || config.useLenis) {
    files.push(`src/app/providers.${component}`);
  }

  if (config.projectType === "landing") {
    config.sections.forEach((section) => files.push(`src/sections/${section}/index.${component}`));
  }

  if (config.projectType === "website") {
    config.pages.forEach((page) => files.push(`src/app/${page}/page.${component}`));
  }

  if (config.projectType === "dashboard") {
    files.push(`src/app/(dashboard)/layout.${component}`);
    config.dashboardFeatures.forEach((feature) => files.push(`src/app/(dashboard)/${feature}/page.${component}`));
  }

  if (config.codeQuality === "eslint") files.push("eslint.config.mjs");
  if (config.codeQuality === "biome") files.push("biome.json");

  return unique(files).sort();
}

export function deriveProjectOutput(config) {
  return {
    ...deriveOptionalDependencies(config),
    files: deriveGeneratedFiles(config),
  };
}

export function buildInstallCommand(config) {
  return `npx nextjs-master-setup@latest ${config.projectName || "my-project"}`;
}
