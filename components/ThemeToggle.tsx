'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'vsd-theme';
const THEME_EVENT = 'vsd-theme-change';

function resolveTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(theme: ThemeMode, persist: boolean) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (persist) {
    localStorage.setItem(STORAGE_KEY, theme);
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribeTheme(callback: () => void) {
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  const onSystemChange = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== 'light' && stored !== 'dark') {
      applyTheme(mq.matches ? 'light' : 'dark', false);
    }
    callback();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      applyTheme(resolveTheme(), false);
      callback();
    }
  };
  mq.addEventListener('change', onSystemChange);
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    mq.removeEventListener('change', onSystemChange);
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}

export function useThemeMode(): ThemeMode {
  return useSyncExternalStore(subscribeTheme, resolveTheme, () => 'dark');
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useThemeMode();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggle = () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark', true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      className={`inline-flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer ${className}`}
    >
      {theme === 'dark' ? (
        <Sun className="size-4 stroke-[1.75]" aria-hidden="true" />
      ) : (
        <Moon className="size-4 stroke-[1.75]" aria-hidden="true" />
      )}
    </button>
  );
}
