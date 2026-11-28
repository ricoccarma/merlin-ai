'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, Check, ChevronLeft, ChevronRight, Plus, Search, Trash2, X } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import {
  CHECKOUT,
  DEPARTMENTS,
  ENTRANCE,
  PRODUCTS,
  ROUTE_ORDER,
  SOLUTIONS,
  formatBRL,
  getDept,
  getProduct,
  type Department,
  type Product,
} from '@/lib/catalog';
import { useShoppingList } from '@/lib/useShoppingList';

const AISLE_Y = 160; // corredor central
const BOTTOM_Y = 306; // corredor junto à entrada
const GAP_LEFT = 172;
const GAP_RIGHT = 468;

interface Stop {
  dept: Department;
  products: Product[];
}

function buildPath(stops: Stop[]): string {
  const pts: [number, number][] = [
    [ENTRANCE.x, ENTRANCE.y],
    [ENTRANCE.x, BOTTOM_Y],
    [GAP_LEFT, BOTTOM_Y],
    [GAP_LEFT, AISLE_Y],
  ];
  for (const s of stops) {
    const cx = s.dept.x + s.dept.w / 2;
    const edge = s.dept.y < AISLE_Y ? s.dept.y + s.dept.h : s.dept.y;
    pts.push([cx, AISLE_Y], [cx, edge], [cx, AISLE_Y]);
  }
  pts.push([GAP_RIGHT, AISLE_Y], [GAP_RIGHT, BOTTOM_Y], [CHECKOUT.x, BOTTOM_Y], [CHECKOUT.x, CHECKOUT.y]);
  return 'M ' + pts.map((p) => p.join(',')).join(' L ');
}

function StoreMap({
  stops,
  current,
  onSelect,
}: {
  stops: Stop[];
  current: number;
  onSelect: (i: number) => void;
}) {
  const path = buildPath(stops);
  const cur = stops[current];
  const pin = cur
    ? { x: cur.dept.x + cur.dept.w / 2, y: cur.dept.y < AISLE_Y ? cur.dept.y + cur.dept.h + 10 : cur.dept.y - 10 }
    : { x: ENTRANCE.x, y: ENTRANCE.y - 6 };

  return (
    <svg viewBox="0 0 640 360" className="h-auto w-full" role="img" aria-label="Planta da loja com a rota">
      <rect x={8} y={12} width={624} height={336} rx={8} fill="#fafaf8" stroke="#e6e6e3" />
      <text x={320} y={AISLE_Y + 4} textAnchor="middle" fontSize={9} letterSpacing={2} fill="#b5b5b0">
        CORREDOR CENTRAL
      </text>

      {stops.length > 0 && (
        <>
          <path d={path} fill="none" stroke="#188803" strokeOpacity={0.15} strokeWidth={8} strokeLinejoin="round" />
          <path
            d={path}
            fill="none"
            stroke="#188803"
            strokeWidth={2}
            strokeDasharray="6 6"
            strokeLinejoin="round"
            className="route-dash"
          />
        </>
      )}

      {DEPARTMENTS.map((d) => {
        const idx = stops.findIndex((s) => s.dept.id === d.id);
        const isStop = idx >= 0;
        const isCur = idx === current;
        const hasMissing = isStop && stops[idx].products.some((p) => p.stock === 0);
        return (
          <g
            key={d.id}
            onClick={() => isStop && onSelect(idx)}
            className={isStop ? 'cursor-pointer' : ''}
          >
            <rect
              x={d.x}
              y={d.y}
              width={d.w}
              height={d.h}
              rx={4}
              fill={isCur ? '#188803' : isStop ? '#eef6e8' : '#ffffff'}
              stroke={isStop ? '#188803' : '#e0e0dc'}
              strokeWidth={isCur ? 0 : 1}
            />
            {/* linhas de gôndola */}
            {[0.3, 0.5, 0.7].map((f) => (
              <line
                key={f}
                x1={d.x + 12}
                x2={d.x + d.w - 12}
                y1={d.y + d.h * f + 14}
                y2={d.y + d.h * f + 14}
                stroke={isCur ? '#ffffff' : '#000'}
                strokeOpacity={isCur ? 0.25 : 0.05}
              />
            ))}
            <text x={d.x + 12} y={d.y + 22} fontSize={12} fontWeight={600} fill={isCur ? '#fff' : '#1b1b1b'}>
              {d.name}
            </text>
            <text x={d.x + 12} y={d.y + 37} fontSize={10} fill={isCur ? '#ffffffcc' : '#6b6b6b'}>
              {d.aisle}
            </text>
            {isStop && (
              <g>
                <circle
                  cx={d.x + d.w - 16}
                  cy={d.y + 18}
                  r={10}
                  fill={isCur ? '#fff' : '#188803'}
                />
                <text
                  x={d.x + d.w - 16}
                  y={d.y + 22}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={700}
                  fill={isCur ? '#188803' : '#fff'}
                >
                  {idx + 1}
                </text>
              </g>
            )}
            {hasMissing && (
              <circle cx={d.x + d.w - 16} cy={d.y + d.h - 14} r={4} fill="#b45309" />
            )}
          </g>
        );
      })}

      {/* Entrada e caixas */}
      <g>
        <rect x={ENTRANCE.x - 46} y={ENTRANCE.y - 12} width={92} height={24} rx={4} fill="#1b1b1b" />
        <text x={ENTRANCE.x} y={ENTRANCE.y + 4} textAnchor="middle" fontSize={10} fontWeight={600} fill="#fff">
          ENTRADA
        </text>
      </g>
      <g>
        <rect x={CHECKOUT.x - 46} y={CHECKOUT.y - 12} width={92} height={24} rx={4} fill="#fff" stroke="#1b1b1b" />
        <text x={CHECKOUT.x} y={CHECKOUT.y + 4} textAnchor="middle" fontSize={10} fontWeight={600} fill="#1b1b1b">
          CAIXAS
        </text>
      </g>

      {/* posição do cliente */}
      <g>
        <circle cx={pin.x} cy={pin.y} r={6} fill="#1d4ed8" className="ping-soft" />
        <circle cx={pin.x} cy={pin.y} r={6} fill="#1d4ed8" stroke="#fff" strokeWidth={2} />
      </g>
    </svg>
  );
}

export default function RotaPage() {
  const list = useShoppingList();
  const [query, setQuery] = useState('');
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const products = list.items.map((s) => getProduct(s)).filter((p): p is Product => !!p);

  const stops: Stop[] = useMemo(() => {
    const map = new Map<string, Product[]>();
    for (const p of products) map.set(p.dept, [...(map.get(p.dept) ?? []), p]);
    return ROUTE_ORDER.filter((id) => map.has(id)).map((id) => ({ dept: getDept(id), products: map.get(id)! }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list.items]);

  const safeCurrent = Math.min(current, Math.max(0, stops.length - 1));
  const missing = products.filter((p) => p.stock === 0);
  const total = products.reduce((a, p) => a + p.price, 0);
  const minutes = Math.max(3, Math.round(stops.length * 1.6 + products.length * 0.5));
  const pickedCount = products.filter((p) => picked.has(p.sku)).length;

  const suggestions =
    query.trim().length >= 2
      ? PRODUCTS.filter((p) =>
          p.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(
            query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          )
        ).slice(0, 6)
      : [];

  function togglePicked(sku: string) {
    setPicked((prev) => {
      const n = new Set(prev);
      if (n.has(sku)) n.delete(sku);
      else n.add(sku);
      return n;
    });
  }

  return (
    <>
      <PageHeader
        step="Etapa 3 · Dentro da loja"
        title="Rota na loja"
        description="Sua lista de compras organizada na ordem do percurso mais curto, do momento em que você entra até o caixa."
      />

      <div className="container-page py-10">
        {/* Resumo */}
        <div className="panel mb-6 grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
          {[
            ['Tempo estimado', `${minutes} min`],
            ['Paradas', `${stops.length} corredores`],
            ['Itens coletados', `${pickedCount} de ${products.length}`],
            ['Total estimado', formatBRL(total)],
          ].map(([k, v], i) => (
            <div key={k} className={`p-5 ${i >= 2 ? 'border-t border-line md:border-t-0' : ''} ${i % 2 === 1 ? 'border-l border-line md:border-l-0' : ''}`}>
              <p className="label">{k}</p>
              <p className="mt-1 text-xl font-semibold tabular-nums">{v}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* Lista */}
          <div className="space-y-6">
            <div className="panel">
              <div className="border-b border-line p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">Minha lista</h2>
                  {products.length > 0 && (
                    <button onClick={() => { list.clear(); setPicked(new Set()); }} className="text-xs text-muted hover:text-danger">
                      Limpar
                    </button>
                  )}
                </div>

                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar produto para adicionar"
                    className="input pl-9"
                    aria-label="Buscar produto"
                  />
                  {suggestions.length > 0 && (
                    <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border border-line bg-surface shadow-lg">
                      {suggestions.map((p) => (
                        <li key={p.sku}>
                          <button
                            onClick={() => { list.add(p.sku); setQuery(''); }}
                            className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm hover:bg-canvas"
                          >
                            <span className="truncate">{p.name}</span>
                            {list.has(p.sku) ? (
                              <Check className="h-4 w-4 shrink-0 text-brand" />
                            ) : (
                              <Plus className="h-4 w-4 shrink-0 text-muted" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-muted">Listas prontas:</span>
                  {SOLUTIONS.slice(0, 3).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { list.replace(s.skus); setPicked(new Set()); setCurrent(0); }}
                      className="rounded border border-line px-2 py-1 text-xs text-ink-2 hover:border-ink-2"
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              </div>

              {products.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted">
                  Sua lista está vazia. Busque um produto acima, use uma lista pronta ou{' '}
                  <Link href="/assistente" className="font-medium text-brand">
                    peça ajuda ao assistente
                  </Link>
                  .
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {products.map((p) => {
                    const d = getDept(p.dept);
                    return (
                      <li key={p.sku} className="group flex items-center gap-3 px-5 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm">{p.name}</p>
                          <p className="mt-0.5 text-xs text-muted">
                            {d.aisle} · Prat. {p.shelf}
                            {p.stock === 0 && <span className="ml-1.5 text-warn">· Em falta</span>}
                          </p>
                        </div>
                        <button
                          onClick={() => list.remove(p.sku)}
                          className="rounded p-1 text-muted opacity-60 hover:bg-canvas hover:text-danger group-hover:opacity-100"
                          aria-label={`Remover ${p.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {missing.length > 0 && (
              <div className="flex gap-3 rounded-lg border border-warn/30 bg-warn-soft p-4 text-sm">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                <div>
                  <p className="font-semibold text-warn">
                    {missing.length === 1 ? '1 item está' : `${missing.length} itens estão`} em falta na gôndola
                  </p>
                  <p className="mt-1 text-ink-2">
                    {missing.map((m) => m.name).join(', ')}. A reposição já foi solicitada pelas câmeras de
                    estoque — você pode pedir para retirar no balcão ou receber em casa.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Mapa + passo a passo */}
          <div className="space-y-6">
            <div className="panel p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">Planta da loja</h2>
                <div className="flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-info" /> Você</span>
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm border border-brand bg-brand-soft" /> Parada</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warn" /> Item em falta</span>
                </div>
              </div>
              <StoreMap stops={stops} current={safeCurrent} onSelect={setCurrent} />
            </div>

            {stops.length > 0 && (
              <div className="panel">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <div>
                    <p className="label">Parada {safeCurrent + 1} de {stops.length}</p>
                    <p className="mt-0.5 font-semibold">
                      {stops[safeCurrent].dept.name} — {stops[safeCurrent].dept.aisle}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrent(Math.max(0, safeCurrent - 1))}
                      disabled={safeCurrent === 0}
                      className="btn-outline btn-sm"
                      aria-label="Parada anterior"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setCurrent(Math.min(stops.length - 1, safeCurrent + 1))}
                      disabled={safeCurrent >= stops.length - 1}
                      className="btn-primary btn-sm"
                    >
                      Próxima parada <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <ol>
                  {stops.map((s, i) => (
                    <li key={s.dept.id} className={`border-b border-line last:border-0 ${i === safeCurrent ? 'bg-brand-soft/50' : ''}`}>
                      <button
                        onClick={() => setCurrent(i)}
                        className="flex w-full items-center gap-3 px-5 pt-3.5 text-left"
                      >
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full text-xs font-semibold ${
                            i === safeCurrent ? 'bg-brand text-white' : 'border border-line text-ink-2'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span className="text-sm font-semibold">{s.dept.name}</span>
                        <span className="text-xs text-muted">{s.dept.aisle}</span>
                      </button>
                      <ul className="space-y-1 py-2.5 pl-14 pr-5">
                        {s.products.map((p) => (
                          <li key={p.sku}>
                            <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm">
                              <input
                                type="checkbox"
                                checked={picked.has(p.sku)}
                                onChange={() => togglePicked(p.sku)}
                                className="h-4 w-4 accent-[#188803]"
                              />
                              <span className={picked.has(p.sku) ? 'text-muted line-through' : 'text-ink-2'}>
                                {p.name}
                              </span>
                              <span className="ml-auto text-xs text-muted">Prat. {p.shelf}</span>
                              {p.stock === 0 && (
                                <span className="tag-warn">
                                  <X className="h-3 w-3" /> Em falta
                                </span>
                              )}
                            </label>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
