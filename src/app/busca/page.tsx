'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Droplets,
  ImageUp,
  Lightbulb,
  MapPin,
  PaintBucket,
  Plus,
  ScanSearch,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { PRODUCTS, formatBRL, getDept, getProduct, stockStatus, type Product } from '@/lib/catalog';
import { useShoppingList } from '@/lib/useShoppingList';

interface Sample {
  sku: string;
  label: string;
  icon: LucideIcon;
}

const SAMPLES: Sample[] = [
  { sku: '89412031', label: 'Parafuso', icon: Wrench },
  { sku: '90144210', label: 'Torneira', icon: Droplets },
  { sku: '77431090', label: 'Lata de tinta', icon: PaintBucket },
  { sku: '65201980', label: 'Luminária', icon: Lightbulb },
];

interface Result {
  product: Product | null;
  detected: string | null;
  confidence: number;
  description: string | null;
  source: 'demo' | 'gemini' | 'sample';
}

export default function BuscaPage() {
  const list = useShoppingList();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [sample, setSample] = useState<Sample | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setPreview(null);
    setSample(null);
    setFile(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const analyzeFile = useCallback(async (f: File) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('image', f);
      const res = await fetch('/api/gemini-vision', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Erro ao analisar a imagem');
      setResult({
        product: data.sku ? getProduct(data.sku) ?? null : null,
        detected: data.nomeDetectado ?? null,
        confidence: data.confianca ?? 0.85,
        description: data.descricao ?? null,
        source: data.source,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao analisar a imagem');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFile = useCallback(
    (f: File) => {
      if (!f.type.startsWith('image/')) {
        setError('Envie um arquivo de imagem (JPG, PNG ou WEBP).');
        return;
      }
      setSample(null);
      setFile(f);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(f);
      analyzeFile(f);
    },
    [analyzeFile]
  );

  const pickSample = (s: Sample) => {
    setFile(null);
    setPreview(null);
    setSample(s);
    setError(null);
    setResult(null);
    setLoading(true);
    setTimeout(() => {
      setResult({ product: getProduct(s.sku) ?? null, detected: null, confidence: 0.94, description: null, source: 'sample' });
      setLoading(false);
    }, 700);
  };

  const product = result?.product ?? null;
  const similar = product
    ? PRODUCTS.filter((p) => p.dept === product.dept && p.sku !== product.sku).slice(0, 3)
    : [];
  const hasImage = !!(preview || sample);

  return (
    <>
      <PageHeader
        step="Etapa 2 · Na entrada da loja"
        title="Busca por imagem"
        description="Não sabe o nome da peça? Tire uma foto. A IA reconhece o produto pela forma, cor e textura e mostra onde ele está na loja."
      />

      <div className="container-page grid gap-6 py-10 lg:grid-cols-2">
        {/* Entrada */}
        <div className="space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const f = e.dataTransfer.files[0];
              if (f) handleFile(f);
            }}
            className={`panel relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden transition-colors ${
              dragging ? 'border-brand bg-brand-soft' : hasImage ? '' : 'border-dashed'
            }`}
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Foto enviada" className="h-full w-full object-contain p-4" />
            ) : sample ? (
              <div className="flex flex-col items-center gap-3 text-ink-2">
                <div className="grid h-28 w-28 place-items-center rounded-full bg-canvas">
                  <sample.icon className="h-12 w-12" strokeWidth={1.3} />
                </div>
                <p className="text-sm text-muted">Imagem de exemplo: {sample.label}</p>
              </div>
            ) : (
              <button onClick={() => inputRef.current?.click()} className="flex flex-col items-center gap-3 p-8 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-canvas text-ink-2">
                  <ImageUp className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <span className="text-sm font-semibold">Arraste uma foto ou clique para enviar</span>
                <span className="text-xs text-muted">JPG, PNG ou WEBP. No celular, abre a câmera.</span>
              </button>
            )}

            {loading && (
              <div className="absolute inset-0 grid place-items-center bg-surface/80 backdrop-blur-[1px]">
                <div className="flex items-center gap-2 text-sm font-medium text-ink-2">
                  <span className="h-4 w-4 rounded-full border-2 border-line border-t-brand spin" />
                  Analisando imagem…
                </div>
              </div>
            )}

            {hasImage && !loading && (
              <button onClick={reset} className="absolute right-3 top-3 rounded-md border border-line bg-surface p-1.5 text-muted hover:text-ink" aria-label="Remover imagem">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />

          <div className="flex gap-2">
            <button onClick={() => inputRef.current?.click()} className="btn-primary flex-1">
              <ImageUp className="h-4 w-4" /> {file ? 'Enviar outra foto' : 'Enviar foto'}
            </button>
          </div>

          <div className="panel p-5">
            <p className="label">Sem foto à mão? Use um exemplo</p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {SAMPLES.map((s) => (
                <button
                  key={s.sku}
                  onClick={() => pickSample(s)}
                  className={`flex flex-col items-center gap-2 rounded-md border p-3 text-xs transition-colors ${
                    sample?.sku === s.sku ? 'border-brand bg-brand-soft text-brand' : 'border-line text-ink-2 hover:border-ink-2'
                  }`}
                >
                  <s.icon className="h-6 w-6" strokeWidth={1.5} />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="rounded-md bg-danger-soft px-4 py-3 text-sm text-danger">{error}</p>}
        </div>

        {/* Resultado */}
        <div>
          {!result && !loading && (
            <div className="panel flex h-full min-h-72 flex-col items-center justify-center p-8 text-center">
              <ScanSearch className="h-8 w-8 text-muted" strokeWidth={1.5} />
              <p className="mt-3 font-semibold">O resultado aparece aqui</p>
              <p className="mt-1 max-w-xs text-sm text-muted">
                Envie uma foto ou escolha um exemplo para ver o produto, a localização e o estoque.
              </p>
            </div>
          )}

          {result && !product && (
            <div className="panel fade-in p-6">
              <p className="font-semibold">Produto reconhecido, mas fora do catálogo de demonstração</p>
              {result.detected && <p className="mt-2 text-sm text-ink-2">A IA identificou: <strong>{result.detected}</strong></p>}
              {result.description && <p className="mt-1 text-sm text-muted">{result.description}</p>}
              <Link href="/assistente" className="btn-outline btn-sm mt-4">
                Perguntar ao assistente
              </Link>
            </div>
          )}

          {product && (
            <div className="fade-in space-y-4">
              <div className="panel overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="tag-neutral">{getDept(product.dept).name}</span>
                    <span className="text-xs text-muted">
                      Correspondência <strong className="text-ink">{Math.round(result!.confidence * 100)}%</strong>
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold leading-snug">{product.name}</h2>
                  <p className="mt-1 text-xs text-muted">Cód. {product.sku}</p>
                  {result?.description && <p className="mt-3 text-sm text-ink-2">{result.description}</p>}
                  <p className="mt-4 text-2xl font-semibold tabular-nums">{formatBRL(product.price)}</p>
                </div>

                <div className="grid grid-cols-2 border-t border-line">
                  <div className="p-5">
                    <p className="label">Onde encontrar</p>
                    <p className="mt-1.5 flex items-center gap-1.5 font-semibold">
                      <MapPin className="h-4 w-4 text-brand" />
                      {getDept(product.dept).aisle}
                    </p>
                    <p className="text-sm text-muted">Prateleira {product.shelf}</p>
                  </div>
                  <div className="border-l border-line p-5">
                    <p className="label">Disponibilidade</p>
                    {(() => {
                      const st = stockStatus(product.stock);
                      return (
                        <p className={`mt-1.5 font-semibold ${st.tone === 'danger' ? 'text-danger' : st.tone === 'warn' ? 'text-warn' : 'text-brand'}`}>
                          {st.label}
                        </p>
                      );
                    })()}
                    <p className="text-sm text-muted">Atualizado pelas câmeras</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 border-t border-line p-5 sm:flex-row">
                  <button
                    onClick={() => (list.has(product.sku) ? list.remove(product.sku) : list.add(product.sku))}
                    className={list.has(product.sku) ? 'btn flex-1 bg-brand-soft text-brand' : 'btn-outline flex-1'}
                  >
                    {list.has(product.sku) ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {list.has(product.sku) ? 'Na sua lista' : 'Adicionar à lista'}
                  </button>
                  <Link href="/rota" onClick={() => list.add(product.sku)} className="btn-primary flex-1">
                    Me levar até lá <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {similar.length > 0 && (
                <div className="panel">
                  <p className="label border-b border-line px-5 py-3.5">Também na mesma seção</p>
                  <ul className="divide-y divide-line">
                    {similar.map((p) => (
                      <li key={p.sku} className="flex items-center gap-3 px-5 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm">{p.name}</p>
                          <p className="text-xs text-muted">Prateleira {p.shelf}</p>
                        </div>
                        <span className="text-sm font-medium tabular-nums">{formatBRL(p.price)}</span>
                        <button
                          onClick={() => (list.has(p.sku) ? list.remove(p.sku) : list.add(p.sku))}
                          className={`btn btn-sm ${list.has(p.sku) ? 'bg-brand-soft text-brand' : 'border border-line'}`}
                          aria-label="Adicionar à lista"
                        >
                          {list.has(p.sku) ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result?.source === 'demo' && (
                <p className="text-xs text-muted">
                  Modo demonstração: configure a variável GEMINI_API_KEY para reconhecimento real das fotos.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
