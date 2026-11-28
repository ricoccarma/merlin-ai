'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/catalog';
import { useShoppingList } from '@/lib/useShoppingList';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-lime">
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
          <path d="M12 3 2.5 11.2V21h6.2v-6h6.6v6h6.2v-9.8L12 3Z" fill="white" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block text-[15px] font-semibold tracking-tight text-ink">Merlin AI</span>
          <span className="mt-0.5 block text-[11px] text-muted">para Leroy Merlin</span>
        </span>
      )}
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { items } = useShoppingList();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Página inicial" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {NAV_ITEMS.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                  active ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {active && <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded bg-brand" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/rota" className="btn-outline btn-sm" onClick={() => setOpen(false)}>
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            <span className="hidden sm:inline">Minha lista</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1.5 text-[11px] font-semibold text-white">
              {items.length}
            </span>
          </Link>
          <button
            className="btn-ghost md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-surface md:hidden" aria-label="Principal (mobile)">
          <div className="container-page flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-2 py-3 text-sm ${
                  pathname.startsWith(item.href) ? 'font-semibold text-brand' : 'text-ink-2'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
