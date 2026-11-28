'use client';

import { useCallback, useSyncExternalStore } from 'react';

// Lista de compras compartilhada entre todos os módulos (persistida no navegador).
// Guarda apenas SKUs do catálogo.

const KEY = 'merlin-ai:lista';
const EVENT = 'merlin-ai:lista-change';
const DEFAULT: string[] = ['77431090', '77432005', '89412031', '90144580', '65201980'];

let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  if (typeof window === 'undefined') return DEFAULT;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as string[]) : DEFAULT;
  } catch {
    cache = DEFAULT;
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function useShoppingList() {
  const items = useSyncExternalStore(subscribe, read, () => DEFAULT);

  const add = useCallback((sku: string) => {
    const cur = read();
    if (!cur.includes(sku)) write([...cur, sku]);
  }, []);

  const addMany = useCallback((skus: string[]) => {
    const cur = read();
    write([...cur, ...skus.filter((s) => !cur.includes(s))]);
  }, []);

  const remove = useCallback((sku: string) => {
    write(read().filter((s) => s !== sku));
  }, []);

  const replace = useCallback((skus: string[]) => write([...skus]), []);
  const clear = useCallback(() => write([]), []);
  const has = useCallback((sku: string) => items.includes(sku), [items]);

  return { items, add, addMany, remove, replace, clear, has };
}
