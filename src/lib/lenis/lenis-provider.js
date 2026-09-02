"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { lenisConfig } from "./config";

export function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis(lenisConfig);
    return () => lenis.destroy();
  }, []);

  return children;
}
