'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Plus, Sparkles } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { formatBRL, getDept, getProduct } from '@/lib/catalog';
import { useShoppingList } from '@/lib/useShoppingList';

interface Customer {
  id: string;
  name: string;
  initials: string;
  tier: 'Ouro' | 'Prata' | 'Bronze';
  since: string;
  visits: number;
  ltv: number;
  history: { date: string; product: string; dept: string; value: number }[];
  project: { name: string; stage: string; progress: number; evidence: string; stages: string[] };
  recs: { sku: string; reason: string; signal: string }[];
}

const CUSTOMERS: Customer[] = [
  {
    id: 'maria',
    name: 'Maria Rodrigues',
    initials: 'MR',
    tier: 'Ouro',
    since: '2023',
    visits: 14,
    ltv: 8420,
    history: [
      { date: '18/04/2026', product: 'Tinta Acrílica Coral Premium 18L', dept: 'Tintas', value: 289.9 },
      { date: '22/03/2026', product: 'Escada de Alumínio 6 Degraus', dept: 'Ferramentas', value: 249.0 },
      { date: '10/01/2026', product: 'Kit de Ferramentas Bosch 42 pç', dept: 'Ferramentas', value: 599.0 },
    ],
    project: {
      name: 'Reforma do quarto',
      stage: 'Pintura',
      progress: 55,
      evidence: 'Compra de tinta e escada nos últimos 60 dias, sem acessórios de pintura registrados.',
      stages: ['Preparação', 'Pintura', 'Iluminação', 'Decoração'],
    },
    recs: [
      { sku: '77432005', reason: 'Complementa a tinta comprada em abril.', signal: '78% de quem compra tinta leva junto' },
      { sku: '77432210', reason: 'Protege rodapés e tomadas durante a pintura.', signal: 'Item frequente em reformas de quarto' },
      { sku: '65201980', reason: 'Próxima etapa provável do projeto.', signal: 'Sugestão pela fase do projeto' },
      { sku: '44030560', reason: 'Finalização do quarto após a pintura.', signal: 'Comum na etapa de decoração' },
    ],
  },
  {
    id: 'joao',
    name: 'João Pereira',
    initials: 'JP',
    tier: 'Prata',
    since: '2024',
    visits: 8,
    ltv: 5230,
    history: [
      { date: '02/10/2026', product: 'Mangueira Tramontina 25m', dept: 'Jardim', value: 89.9 },
      { date: '14/09/2026', product: 'Vaso Polietileno 50L', dept: 'Jardim', value: 129.0 },
      { date: '20/08/2026', product: 'Serra Circular Makita 7¼"', dept: 'Ferramentas', value: 749.0 },
    ],
    project: {
      name: 'Área externa com deck',
      stage: 'Paisagismo',
      progress: 40,
      evidence: 'Combinação de itens de jardinagem com ferramenta de corte de madeira.',
      stages: ['Estrutura', 'Paisagismo', 'Deck', 'Acabamento'],
    },
    recs: [
      { sku: '66011440', reason: 'Automatiza a rega dos vasos já comprados.', signal: '71% de adesão em projetos de jardim' },
      { sku: '55021001', reason: 'Indicado pelo uso da serra circular.', signal: 'Alta correlação com área externa' },
      { sku: '77434800', reason: 'Proteção da madeira contra sol e chuva.', signal: '89% de quem compra deck leva verniz' },
    ],
  },
  {
    id: 'ana',
    name: 'Ana Costa',
    initials: 'AC',
    tier: 'Ouro',
    since: '2021',
    visits: 31,
    ltv: 16850,
    history: [
      { date: '04/11/2026', product: 'Torneira Monocomando Lorenzetti', dept: 'Hidráulica', value: 215.9 },
      { date: '15/10/2026', product: 'Porcelanato 60x60 (8 caixas)', dept: 'Decoração', value: 1480.0 },
      { date: '28/09/2026', product: 'Fio Flexível 2,5mm 100m', dept: 'Elétrica', value: 245.0 },
    ],
    project: {
      name: 'Reforma do banheiro',
      stage: 'Acabamento',
      progress: 80,
      evidence: 'Revestimento, elétrica e metais já adquiridos; faltam itens de acabamento.',
      stages: ['Elétrica', 'Revestimento', 'Acabamento', 'Decoração'],
    },
    recs: [
      { sku: '77434410', reason: 'Compatível com o porcelanato comprado.', signal: 'Evita retorno à loja' },
      { sku: '90146700', reason: 'Vedação da torneira recém-instalada.', signal: '82% dos instaladores indicam' },
      { sku: '44030120', reason: 'Etapa final do banheiro.', signal: '76% de conversão na fase final' },
    ],
  },
];

export default function KycPage() {
  const list = useShoppingList();
  const [id, setId] = useState('maria');
  const c = CUSTOMERS.find((x) => x.id === id)!;
  const recProducts = c.recs.map((r) => ({ ...r, p: getProduct(r.sku)! }));
  const accepted = recProducts.filter((r) => list.has(r.sku));
  const uplift = accepted.reduce((a, r) => a + r.p.price, 0);

  return (
    <>
      <PageHeader
        step="Etapa 4 · No atendimento"
        title="Perfil do cliente"
        description="O histórico de compras identifica o projeto em andamento e indica o que o cliente provavelmente vai precisar na próxima etapa."
      />

      <div className="container-page py-10">
        {/* Seleção de cliente */}
        <div className="mb-6 flex gap-1 overflow-x-auto border-b border-line" role="tablist">
          {CUSTOMERS.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={`-mb-px flex items-center gap-2.5 whitespace-nowrap border-b-2 px-4 py-3 text-sm transition-colors ${
                x.id === id ? 'border-brand font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-canvas text-[11px] font-semibold text-ink-2">
                {x.initials}
              </span>
              {x.name}
            </button>
          ))}
        </div>

        <div key={c.id} className="fade-in grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          {/* Coluna esquerda */}
          <div className="space-y-6">
            <div className="panel">
              <div className="flex items-center gap-4 p-6">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-lg font-semibold text-white">
                  {c.initials}
                </span>
                <div>
                  <h2 className="text-lg font-semibold">{c.name}</h2>
                  <p className="text-sm text-muted">
                    Cliente {c.tier} · desde {c.since}
                  </p>
                </div>
              </div>
              <dl className="grid grid-cols-3 border-t border-line text-center">
                {[
                  ['Visitas', String(c.visits)],
                  ['Total gasto', formatBRL(c.ltv).replace(',00', '')],
                  ['Nesta visita', `+${formatBRL(uplift)}`],
                ].map(([k, v], i) => (
                  <div key={k} className={`p-4 ${i > 0 ? 'border-l border-line' : ''}`}>
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd className={`mt-1 text-[15px] font-semibold tabular-nums ${i === 2 ? 'text-brand' : ''}`}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="panel">
              <p className="label border-b border-line px-5 py-3.5">Últimas compras</p>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-line">
                  {c.history.map((h) => (
                    <tr key={h.date}>
                      <td className="py-3 pl-5 align-top text-xs text-muted tabular-nums">{h.date}</td>
                      <td className="px-4 py-3">
                        <p>{h.product}</p>
                        <p className="text-xs text-muted">{h.dept}</p>
                      </td>
                      <td className="py-3 pr-5 text-right align-top font-medium tabular-nums">{formatBRL(h.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="panel p-5">
              <div className="flex items-center justify-between">
                <p className="label">Projeto identificado</p>
                <span className="tag-brand">Etapa: {c.project.stage}</span>
              </div>
              <p className="mt-2 text-lg font-semibold">{c.project.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{c.project.evidence}</p>
              <ol className="mt-5 grid grid-cols-4 gap-1">
                {c.project.stages.map((s) => {
                  const idx = c.project.stages.indexOf(s);
                  const curIdx = c.project.stages.indexOf(c.project.stage);
                  return (
                    <li key={s}>
                      <div className={`h-1.5 rounded-full ${idx < curIdx ? 'bg-brand' : idx === curIdx ? 'bg-brand/50' : 'bg-line'}`} />
                      <p className={`mt-2 text-[11px] ${idx === curIdx ? 'font-semibold text-ink' : 'text-muted'}`}>{s}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Coluna direita: recomendações */}
          <div className="panel self-start">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <h3 className="flex items-center gap-2 font-semibold">
                  <Sparkles className="h-4 w-4 text-brand" strokeWidth={1.8} />
                  Recomendações para a próxima etapa
                </h3>
                <p className="mt-0.5 text-xs text-muted">Baseadas no histórico e em clientes com projetos semelhantes</p>
              </div>
            </div>

            <ul className="divide-y divide-line">
              {recProducts.map((r) => {
                const added = list.has(r.sku);
                const d = getDept(r.p.dept);
                return (
                  <li key={r.sku} className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{r.p.name}</p>
                      <p className="mt-1 text-sm text-ink-2">{r.reason}</p>
                      <p className="mt-1.5 text-xs text-muted">
                        {r.signal} · {d.aisle}, prateleira {r.p.shelf}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                      <span className="font-semibold tabular-nums">{formatBRL(r.p.price)}</span>
                      <button
                        onClick={() => (added ? list.remove(r.sku) : list.add(r.sku))}
                        className={`btn btn-sm ${added ? 'bg-brand-soft text-brand' : 'border border-line hover:border-ink-2'}`}
                      >
                        {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        {added ? 'Na lista' : 'Sugerir'}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-3 border-t border-line bg-canvas/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">
                {accepted.length} de {recProducts.length} aceitas ·{' '}
                <span className="font-semibold text-ink">+{formatBRL(uplift)}</span> no ticket
              </p>
              <Link href="/rota" className="btn-primary btn-sm">
                Montar rota do cliente <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
