'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUp, Check, Clock, Gauge, Plus, RotateCcw } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SOLUTIONS, getDept, getProduct, formatBRL, stockStatus, type Solution } from '@/lib/catalog';
import { useShoppingList } from '@/lib/useShoppingList';

interface Turn {
  id: number;
  question: string;
  solution: Solution | null;
  loading: boolean;
}

const SUGGESTIONS = [
  'Minha torneira da cozinha está pingando',
  'Quero pintar o quarto do meu filho',
  'Preciso pendurar uma prateleira na parede',
  'A tomada da sala parou de funcionar',
];

function SolutionCard({ solution }: { solution: Solution }) {
  const list = useShoppingList();
  const products = solution.skus.map((s) => getProduct(s)!).filter(Boolean);
  const total = products.reduce((acc, p) => acc + p.price, 0);
  const allAdded = products.every((p) => list.has(p.sku));

  return (
    <div className="panel fade-in overflow-hidden">
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag-brand">{solution.title}</span>
          <span className="tag-neutral">
            <Gauge className="h-3 w-3" /> {solution.difficulty}
          </span>
          <span className="tag-neutral">
            <Clock className="h-3 w-3" /> {solution.time}
          </span>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{solution.summary}</p>

        <ol className="mt-5 space-y-2.5">
          {solution.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm text-ink-2">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-canvas text-[11px] font-semibold text-ink">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div className="p-5 sm:p-6">
        <p className="label">Você vai precisar</p>
        <ul className="mt-3 divide-y divide-line">
          {products.map((p) => {
            const st = stockStatus(p.stock);
            const added = list.has(p.sku);
            const dept = getDept(p.dept);
            return (
              <li key={p.sku} className="flex items-center gap-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {dept.aisle} · Prateleira {p.shelf} ·{' '}
                    <span className={st.tone === 'danger' ? 'text-danger' : st.tone === 'warn' ? 'text-warn' : ''}>
                      {st.label}
                    </span>
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{formatBRL(p.price)}</span>
                <button
                  onClick={() => (added ? list.remove(p.sku) : list.add(p.sku))}
                  className={`btn-sm btn ${added ? 'bg-brand-soft text-brand' : 'border border-line hover:border-ink-2'}`}
                  aria-label={added ? 'Remover da lista' : 'Adicionar à lista'}
                >
                  {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Total estimado <span className="ml-1 font-semibold text-ink">{formatBRL(total)}</span>
          </p>
          <div className="flex gap-2">
            {!allAdded && (
              <button onClick={() => list.addMany(products.map((p) => p.sku))} className="btn-outline btn-sm">
                Adicionar todos
              </button>
            )}
            <Link
              href="/rota"
              onClick={() => list.addMany(products.map((p) => p.sku))}
              className="btn-primary btn-sm"
            >
              Ver rota na loja
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AssistentePage() {
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const turnIdRef = useRef(0);

  useEffect(() => {
    if (turns.length) bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turns]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    turnIdRef.current += 1;
    const id = turnIdRef.current;
    setInput('');
    setTurns((t) => [...t, { id, question: q, solution: null, loading: true }]);
    let solution: Solution | null = null;
    try {
      const res = await fetch('/api/assistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q }),
      });
      const data = (await res.json()) as { solutionId: string | null };
      solution = SOLUTIONS.find((s) => s.id === data.solutionId) ?? null;
    } catch {
      solution = null;
    }
    setTurns((t) => t.map((x) => (x.id === id ? { ...x, solution, loading: false } : x)));
  }

  return (
    <>
      <PageHeader
        step="Etapa 1 · Antes da compra"
        title="Assistente de projetos"
        description="Descreva o que aconteceu ou o que você quer fazer, do seu jeito. O assistente traduz para a solução técnica e monta a lista de produtos."
        actions={
          turns.length > 0 && (
            <button onClick={() => setTurns([])} className="btn-ghost btn-sm">
              <RotateCcw className="h-4 w-4" /> Nova conversa
            </button>
          )
        }
      />

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          {turns.length === 0 ? (
            <div className="panel p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Como podemos ajudar?</h2>
              <p className="mt-1 text-sm text-muted">Escolha um exemplo ou escreva abaixo.</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => ask(s)}
                    className="flex items-center justify-between gap-3 rounded-md border border-line px-4 py-3 text-left text-sm text-ink-2 transition-colors hover:border-brand hover:text-ink"
                  >
                    {s}
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {turns.map((t) => (
                <div key={t.id} className="space-y-4">
                  <div className="flex justify-end">
                    <p className="max-w-[80%] rounded-lg rounded-br-sm bg-ink px-4 py-2.5 text-sm text-white">
                      {t.question}
                    </p>
                  </div>
                  {t.loading ? (
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <span className="h-4 w-4 rounded-full border-2 border-line border-t-brand spin" />
                      Analisando seu pedido…
                    </div>
                  ) : t.solution ? (
                    <SolutionCard solution={t.solution} />
                  ) : (
                    <div className="panel fade-in p-5 text-sm text-ink-2">
                      Não encontrei um projeto correspondente. Tente descrever de outra forma, por exemplo:
                      <span className="font-medium"> “quero trocar a lâmpada da sala”</span> ou
                      <span className="font-medium"> “cano vazando embaixo da pia”</span>.
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="panel sticky bottom-4 mt-8 flex items-center gap-2 p-2 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex.: quero trocar a lâmpada da sala"
              className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted"
              aria-label="Descreva seu problema"
            />
            <button type="submit" className="btn-primary h-9 w-9 p-0" disabled={!input.trim()} aria-label="Enviar">
              <ArrowUp className="h-4 w-4" />
            </button>
          </form>
        </div>

        <aside className="space-y-4 lg:pt-0">
          <div className="panel p-5">
            <p className="label">Projetos que o assistente conhece</p>
            <ul className="mt-3 space-y-1">
              {SOLUTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => ask(s.title)}
                    className="w-full rounded px-2 py-1.5 text-left text-sm text-ink-2 hover:bg-canvas hover:text-ink"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-dashed border-line p-5 text-xs leading-relaxed text-muted">
            Com a chave do Google Gemini configurada, a interpretação das frases é feita pela IA. Sem
            ela, o MVP usa correspondência por palavras-chave para a demonstração.
          </div>
        </aside>
      </div>
    </>
  );
}
