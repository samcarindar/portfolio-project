'use client';

import { useMemo, useState, useEffect, useCallback, createContext } from 'react';

import { STORAGE_KEY, defaultSettings } from '../config-settings';

// ----------------------------------------------------------------------

export const SettingsContext = createContext(undefined);

export const SettingsConsumer = SettingsContext.Consumer;

// ----------------------------------------------------------------------

/**
 * Lean, localStorage-backed settings store.
 * Keeps the same context API as the Minimal template (state fields spread +
 * canReset / onReset / onUpdate / onUpdateField + drawer toggles) so the
 * settings-drawer can be ported later without touching consumers.
 */
export function SettingsProvider({ children, settings = defaultSettings }) {
  const [state, setState] = useState(settings);

  // Hydrate from localStorage after mount (avoids SSR/client mismatch).
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setState((prev) => ({ ...prev, ...JSON.parse(stored) }));
      }
    } catch {
      /* ignore */
    }
  }, []);

  const persist = useCallback((next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const setField = useCallback(
    (name, value) => {
      setState((prev) => {
        const next = { ...prev, [name]: value };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const update = useCallback(
    (updateValue) => {
      setState((prev) => {
        const next = { ...prev, ...updateValue };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const resetState = useCallback(() => {
    setState(settings);
    persist(settings);
  }, [persist, settings]);

  const canReset = Object.keys(state).some((key) => state[key] !== settings[key]);

  const [openDrawer, setOpenDrawer] = useState(false);

  const onToggleDrawer = useCallback(() => setOpenDrawer((prev) => !prev), []);
  const onCloseDrawer = useCallback(() => setOpenDrawer(false), []);

  const memoizedValue = useMemo(
    () => ({
      ...state,
      canReset,
      onReset: resetState,
      onUpdate: update,
      onUpdateField: setField,
      openDrawer,
      onCloseDrawer,
      onToggleDrawer,
    }),
    [state, canReset, resetState, update, setField, openDrawer, onCloseDrawer, onToggleDrawer]
  );

  return <SettingsContext.Provider value={memoizedValue}>{children}</SettingsContext.Provider>;
}
