"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { worldMode as defaultWorldMode } from "@/lib/vanta-data";
import type { WorldModeConfig } from "@/lib/types";

type WorldModeContextValue = {
  config: WorldModeConfig;
  active: boolean;
  saveConfig: (config: WorldModeConfig) => void;
};

const WorldModeContext = createContext<WorldModeContextValue | null>(null);
const storageKey = "vanta-world-mode";

function isDateActive(config: WorldModeConfig) {
  const now = new Date();
  const start = new Date(`${config.startDate}T00:00:00`);
  const end = new Date(`${config.endDate}T23:59:59`);
  return now >= start && now <= end;
}

export function WorldModeProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<WorldModeConfig>(defaultWorldMode);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) {
      try {
        setConfig(JSON.parse(stored) as WorldModeConfig);
      } catch {
        setConfig(defaultWorldMode);
      }
    }
  }, []);

  const active = config.manual || isDateActive(config);

  useEffect(() => {
    document.body.classList.toggle("world-mode", active);
  }, [active]);

  const value = useMemo(
    () => ({
      config,
      active,
      saveConfig: (nextConfig: WorldModeConfig) => {
        setConfig(nextConfig);
        window.localStorage.setItem(storageKey, JSON.stringify(nextConfig));
      }
    }),
    [active, config]
  );

  return <WorldModeContext.Provider value={value}>{children}</WorldModeContext.Provider>;
}

export function useWorldMode() {
  const context = useContext(WorldModeContext);
  if (!context) {
    throw new Error("useWorldMode must be used inside WorldModeProvider");
  }
  return context;
}
