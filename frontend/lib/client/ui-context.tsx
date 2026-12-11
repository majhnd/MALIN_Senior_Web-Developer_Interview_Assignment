'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

type Panel = 'menu' | 'signup' | 'team' | null;

interface UiState {
  open: Panel;
  openPanel: (p: Exclude<Panel, null>) => void;
  close: () => void;
}

const UiContext = createContext<UiState | null>(null);

export function UiProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState<Panel>(null);
  const openPanel = useCallback((p: Exclude<Panel, null>) => setOpen(p), []);
  const close = useCallback(() => setOpen(null), []);
  const value = useMemo(() => ({ open, openPanel, close }), [open, openPanel, close]);
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
