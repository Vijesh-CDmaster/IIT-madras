"use client";

import React from "react";
import { ScanProvider } from "@/components/scan/scan-store";
import { SettingsProvider } from "@/hooks/use-settings-store";
import { ThemeProvider } from "@/hooks/use-theme";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <ScanProvider>{children}</ScanProvider>
      </SettingsProvider>
    </ThemeProvider>
  );
}
