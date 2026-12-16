"use client";

import { StoreProvider } from "@/store/provider";
import { LenisProvider } from "@/lib/lenis";

export function Providers({ children }) {
  return (
    <StoreProvider>
      <LenisProvider>{children}</LenisProvider>
    </StoreProvider>
  );
}
