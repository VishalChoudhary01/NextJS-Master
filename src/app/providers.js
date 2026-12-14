"use client";

import { ThemeProvider } from "next-themes";
import { StoreProvider } from "@/store/provider";
import { LenisProvider } from "@/lib/lenis";

export function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      enableColorScheme
      storageKey="theme"
    >
      <StoreProvider>
        <LenisProvider>{children}</LenisProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
