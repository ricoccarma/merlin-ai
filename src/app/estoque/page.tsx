'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, RefreshCw, Send, Video } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { PRODUCTS, getDept, type Product } from '@/lib/catalog';

type Status = 'ok' | 'baixo' | 'vazio';
type Filter = 'todas' | 'alerta' | 'vazio';

interface Shelf {
  sku: string;
  name: string;
  aisle: string;
  camera: string;
  stock: number;
  max: number;
  ordered: boolean;
  updated: string;
}

function status(s: Shelf): Status {
  if (s.stock === 0) return 'vazio';
  if (s.stock / s.max < 0.2) return 'baixo';
  return 'ok';
}

const STATUS_UI: Record<Status, { label: string; cls: string; bar: string }> = {
  ok: { label: 'Normal', cls: 'tag-brand', bar: 'bg-brand' },
  baixo: { label: 'Baixo', cls: 'tag-warn', bar: 'bg-warn' },
  vazio: { label: 'Vazio', cls: 'tag-danger', bar: 'bg-danger' },
};

const MONITORED = ['89412031', '89412210', '90144210', '77431090', '65201980', '66010230', '55020110', '44030120', '91002871', '88120501'];

function now() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function initial(): Shelf[] {
  return MONITORED.map((sku, i) => {
    const p = PRODUCTS.find((x) => x.sku === sku) as Product;
    const max = Math.max(10, Math.ceil(p.stock * 1.6 / 10) * 10 || 20);
    return {
      sku,
      name: p.name,
      aisle: getDept(p.dept).aisle,
      camera: `CAM-${String(i + 1).padStart(2, '0')}`,
      stock: p.stock,
      max,
      ordered: p.stock === 0,
      updated: '14:20:00',
    };
  });
}

export default function EstoquePage() {
  const [shelves, setShelves] = useState<Shelf[]>(initial);
  const [filter, setFilter] = useState<Filter>('todas');
  const [scanning, setScanning] = useState(false);
  const [log, setLog] = useState<{ t: string; msg: string }[]>([
    { t: '14:19:42', msg: 'CAM-03 detectou gôndola vazia — Torneira Monocomando. Pedido enviado ao ERP.' },
    { t: '14:18:10', msg: 'CAM-07 detectou gôndola vazia — Tábua de Pinus. Pedido enviado ao ERP.' },
  ]);

  const push = (msg: string) => setLog((l) => [{ t: now(), msg }, ...l].slice(0, 8));

  const counts = useMemo(() => {
    const st = shelves.map(status);
    return { alerta: st.filter((s) => s !== 'ok').length, vazio: st.filter((s) => s === 'vazio').length };
  }, [shelves]);

  const visible = shelves.filter((s) => {
    const st = status(s);
    if (filter === 'alerta') return st !== 'ok';
    if (filter === 'vazio') return st === 'vazio';
    return true;
  });

  function scan() {
    setScanning(true);
    setTimeout(() => {
      const t = now();
      setShelves((prev) =>
        prev.map((s) => {
          const delta = Math.floor(Math.random() * 7) - 4;
          const stock = Math.max(0, Math.min(s.max, s.stock + delta));
          return { ...s, stock, updated: t, ordered: stock === 0 ? true : s.ordered };
        })
      );
      push('Varredura concluída nas câmeras de gôndola.');
      setScanning(false);
    }, 700);
  }

  function order(s: Shelf) {
    setShelves((prev) => prev.map((x) => (x.sku === s.sku ? { ...x, ordered: true, updated: now() } : x)));
    push(`Pedido de reposição enviado ao ERP — ${s.name}.`);
  }

  function restock(s: Shelf) {
    setShelves((prev) => prev.map((x) => (x.sku === s.sku ? { ...x, stock: x.max, ordered: false, updated: now() } : x)));
    push(`${s.camera} confirmou reposição — ${s.name}.`);
  }

  return (
    <>
      <PageHeader
        step="Operação da loja"
        title="Estoque por câmera"
        description="Câmeras com visão computacional contam os produtos nas gôndolas e solicitam a reposição antes que o cliente encontre a prateleira vazia."
        actions={
          <button onClick={scan} disabled={scanning} className="btn-primary">
            <RefreshCw className={`h-4 w-4 ${scanning ? 'spin' : ''}`} />
            {scanning ? 'Lendo câmeras…' : 'Simular nova leitura'}
          </button>
        }
      />

      <div className="container-page py-10">
        <div className="panel mb-6 grid grid-cols-2 md:grid-cols-4">
          {[
            ['Câmeras ativas', '24', 'todas online'],
            ['Precisão de contagem', '99,1%', 'modelo YOLO'],
            ['Tempo até o alerta', '< 30 s', 'integrado ao ERP'],
            ['Gôndolas em alerta', String(counts.alerta), `${counts.vazio} vazias`],
          ].map(([k, v, sub], i) => (
            <div key={k} className={`p-5 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i === 2 ? 'border-t border-line md:border-l md:border-t-0' : ''} ${i === 3 ? 'border-t border-line md:border-t-0' : ''}`}>
              <p className="label">{k}</p>
              <p className={`mt-1 text-2xl font-semibold tabular-nums ${i === 3 && counts.alerta > 0 ? 'text-warn' : ''}`}>{v}</p>
              <p className="text-xs text-muted">{sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="panel overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
              <h2 className="font-semibold">Gôndolas monitoradas</h2>
              <div className="flex rounded-md border border-line p-0.5 text-sm">
                {([
                  ['todas', `Todas (${shelves.length})`],
                  ['alerta', `Em alerta (${counts.alerta})`],
                  ['vazio', `Vazias (${counts.vazio})`],
                ] as [Filter, string][]).map(([f, label]) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded px-3 py-1 transition-colors ${filter === f ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs text-muted">
                    <th className="px-5 py-2.5 font-medium">Produto</th>
                    <th className="px-3 py-2.5 font-medium">Câmera</th>
                    <th className="w-40 px-3 py-2.5 font-medium">Nível</th>
                    <th className="px-3 py-2.5 font-medium">Status</th>
                    <th className="px-5 py-2.5 text-right font-medium">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {visible.map((s) => {
                    const st = status(s);
                    const ui = STATUS_UI[st];
                    const pct = Math.round((s.stock / s.max) * 100);
                    return (
                      <tr key={s.sku} className="align-middle">
                        <td className="px-5 py-3">
                          <p className="font-medium">{s.name}</p>
                          <p className="text-xs text-muted">{s.aisle} · atualizado {s.updated}</p>
                        </td>
                        <td className="px-3 py-3 text-xs text-muted">
                          <span className="inline-flex items-center gap-1"><Video className="h-3.5 w-3.5" />{s.camera}</span>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-canvas">
                              <div className={`h-full rounded-full ${ui.bar} transition-all duration-500`} style={{ width: `${pct}%` }} />
                            </div>
                            <span className="w-12 text-right text-xs tabular-nums text-muted">{s.stock}/{s.max}</span>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <span className={ui.cls}>{ui.label}</span>
                        </td>
                        <td className="px-5 py-3 text-right">
                          {st === 'ok' ? (
                            <span className="text-xs text-muted">—</span>
                          ) : s.ordered ? (
                            <button onClick={() => restock(s)} className="btn-outline btn-sm">
                              Confirmar reposição
                            </button>
                          ) : (
                            <button onClick={() => order(s)} className="btn-primary btn-sm">
                              <Send className="h-3.5 w-3.5" /> Pedir ao ERP
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted">
                        <CheckCircle2 className="mx-auto mb-2 h-6 w-6 text-brand" />
                        Nenhuma gôndola neste filtro.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="panel">
              <p className="label border-b border-line px-5 py-3.5">Atividade recente</p>
              <ol className="divide-y divide-line">
                {log.map((l, i) => (
                  <li key={i} className="px-5 py-3 text-sm">
                    <p className="text-xs tabular-nums text-muted">{l.t}</p>
                    <p className="mt-0.5 text-ink-2">{l.msg}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-lg border border-dashed border-line p-5 text-xs leading-relaxed text-muted">
              Itens vazios aparecem automaticamente como “em falta” na rota e na busca por imagem, para o
              cliente saber antes de chegar à gôndola.
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
