"use client";

import { ThemeProvider } from "@/lib/theme/theme-provider";
import { StoreProvider } from "@/store/provider";
import { LenisProvider } from "@/lib/lenis";

export function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      <StoreProvider>
        <LenisProvider>{children}</LenisProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
