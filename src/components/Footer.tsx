import Link from 'next/link';
import { Logo } from './Header';
import { NAV_ITEMS } from '@/lib/catalog';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            MVP desenvolvido para o Challenge Leroy Merlin 2026 — otimização da jornada do cliente
            em loja física com inteligência artificial.
          </p>
        </div>
        <div>
          <p className="label">Módulos</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_ITEMS.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-ink-2 hover:text-brand">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Projeto</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/sobre" className="text-ink-2 hover:text-brand">
                Sobre e equipe
              </Link>
            </li>
            <li className="text-muted">FIAP · Engenharia de Software</li>
            <li className="text-muted">2º ano · 2026</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-1 py-5 text-xs text-muted sm:flex-row sm:justify-between">
          <span>Projeto acadêmico. Marcas citadas pertencem aos seus respectivos donos.</span>
          <span>Dados de produtos e clientes são fictícios para demonstração.</span>
        </div>
      </div>
    </footer>
  );
}
