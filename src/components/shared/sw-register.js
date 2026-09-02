"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      // Unregister all old service workers first, then register fresh
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          return Promise.all(
            registrations.map((reg) => reg.unregister())
          );
        })
        .then(() => {
          return navigator.serviceWorker.register("/sw.js");
        })
        .catch(() => {
          // SW registration failed — non-critical
        });
    }
  }, []);

  return null;
}
