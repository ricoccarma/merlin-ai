import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  Check,
  MessageSquareText,
  PackageSearch,
  Route,
  UserRound,
} from 'lucide-react';

const modules = [
  {
    href: '/assistente',
    icon: MessageSquareText,
    moment: 'Antes da compra',
    title: 'Assistente de projetos',
    text: 'O cliente descreve o problema com as próprias palavras — “torneira pingando” — e recebe a solução, o passo a passo e os produtos certos.',
  },
  {
    href: '/busca',
    icon: Camera,
    moment: 'Na entrada da loja',
    title: 'Busca por imagem',
    text: 'Uma foto da peça basta para identificar o produto, mesmo sem saber o nome técnico, com corredor, prateleira e estoque.',
  },
  {
    href: '/rota',
    icon: Route,
    moment: 'Dentro da loja',
    title: 'Rota na loja',
    text: 'A lista de compras vira um trajeto otimizado pelos corredores, com indicação de itens em falta antes de o cliente chegar à gôndola.',
  },
  {
    href: '/kyc',
    icon: UserRound,
    moment: 'No atendimento',
    title: 'Perfil do cliente',
    text: 'O histórico revela o projeto em andamento e sugere o que falta para a próxima etapa, apoiando o vendedor na abordagem.',
  },
  {
    href: '/estoque',
    icon: PackageSearch,
    moment: 'Na operação',
    title: 'Estoque por câmera',
    text: 'Visão computacional monitora as gôndolas e dispara a reposição ao ERP assim que um item começa a faltar.',
  },
];

const pains = [
  {
    n: '01',
    title: 'Assimetria de informação',
    problem: 'O cliente não sabe o que procurar; o conhecimento técnico está com o vendedor.',
    answer: 'Assistente em linguagem natural e busca por imagem.',
  },
  {
    n: '02',
    title: 'O problema do “último metro”',
    problem: 'Encontrar o produto exato em uma loja de 10.000 m² é difícil.',
    answer: 'Rota otimizada com corredor e prateleira de cada item.',
  },
  {
    n: '03',
    title: 'Inércia do suporte',
    problem: 'Sistemas legados e termos técnicos levam ao abandono.',
    answer: 'Interface simples e estoque atualizado em tempo real.',
  },
];

const stats = [
  { value: '43%', label: 'dos clientes saem sem comprar por não encontrar o produto' },
  { value: '7 min', label: 'perdidos em média procurando itens na loja' },
  { value: '< 30 s', label: 'para detectar uma gôndola vazia com visão computacional' },
  { value: '2,3×', label: 'mais conversão com uma experiência personalizada' },
];

function HeroPreview() {
  const stops = [
    { n: 1, name: 'Tinta Coral 18L', aisle: 'Corredor 07', ok: true },
    { n: 2, name: 'Reparo para torneira', aisle: 'Corredor 03', ok: true },
    { n: 3, name: 'Painel LED 18W', aisle: 'Corredor 04', ok: false },
  ];
  return (
    <div className="panel overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <p className="text-sm font-semibold">Sua rota na loja</p>
          <p className="text-xs text-muted">Leroy Merlin · Marginal Tietê</p>
        </div>
        <span className="tag-brand">6 min</span>
      </div>
      <div className="bg-canvas px-5 py-5">
        <svg viewBox="0 0 320 120" className="w-full" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <rect key={`t${i}`} x={12 + i * 76} y={10} width={68} height={36} rx={4} fill="#fff" stroke="#e6e6e3" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`b${i}`} x={12 + i * 76} y={66} width={68} height={36} rx={4} fill="#fff" stroke="#e6e6e3" />
          ))}
          <rect x={164} y={10} width={68} height={36} rx={4} fill="#eef6e8" stroke="#188803" />
          <rect x={240} y={10} width={68} height={36} rx={4} fill="#eef6e8" stroke="#188803" />
          <rect x={164} y={66} width={68} height={36} rx={4} fill="#fef3e2" stroke="#b45309" />
          <path d="M20 116 L20 56 L198 56 L198 28 L274 28 L274 56 L198 56 L198 84" fill="none" stroke="#188803" strokeWidth={2} strokeDasharray="5 4" className="route-dash" />
          <circle cx={20} cy={116} r={4} fill="#188803" />
        </svg>
      </div>
      <ul className="divide-y divide-line">
        {stops.map((s) => (
          <li key={s.n} className="flex items-center gap-3 px-5 py-3">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-line text-xs font-semibold">
              {s.n}
            </span>
            <span className="flex-1 text-sm">{s.name}</span>
            <span className="text-xs text-muted">{s.aisle}</span>
            {s.ok ? (
              <span className="tag-brand">Disponível</span>
            ) : (
              <span className="tag-warn">Últimas 3</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <div className="container-page grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <p className="eyebrow">Challenge Leroy Merlin 2026 · FIAP</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Do problema em casa ao produto na mão, sem se perder na loja.
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
              O Merlin AI usa inteligência artificial para orientar o cliente em cada etapa da visita à
              loja física: entender o que precisa, encontrar onde está e garantir que o produto esteja
              na prateleira.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/assistente" className="btn-primary px-5 py-3">
                Começar pela jornada
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/sobre" className="btn-outline px-5 py-3">
                Sobre o projeto
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
              {['Funciona no celular e em quiosques', 'Integrado ao estoque', 'Dados de demonstração prontos'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand" strokeWidth={2.2} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroPreview />
        </div>
      </section>

      {/* Números */}
      <section className="border-b border-line bg-surface">
        <div className="container-page grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={`border-line py-8 pr-4 ${
                ['', 'border-l pl-6', 'md:border-l md:pl-6', 'border-l pl-6'][i]
              } ${i >= 2 ? 'border-t md:border-t-0' : ''}`}
            >
              <p className="text-3xl font-semibold tracking-tight text-ink">{s.value}</p>
              <p className="mt-1.5 text-sm leading-snug text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Jornada / módulos */}
      <section className="container-page py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">A solução</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Uma jornada, cinco pontos de apoio</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Cada módulo atua em um momento da visita. Todos compartilham a mesma lista de compras e o
            mesmo estoque, então o que o cliente descobre em um aparece nos outros.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Link key={m.href} href={m.href} className="group flex flex-col bg-surface p-7 transition-colors hover:bg-canvas">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-soft text-brand">
                  <m.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="text-xs text-muted">{m.moment}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold">{m.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{m.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Abrir módulo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
          <div className="hidden flex-col justify-between bg-ink p-7 text-white lg:flex">
            <p className="text-xs uppercase tracking-[0.08em] text-white/60">Diferencial</p>
            <div>
              <p className="text-lg font-semibold leading-snug">
                A rota já sabe o que está em falta antes de o cliente chegar ao corredor.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                As câmeras de gôndola alimentam a rota e a busca em tempo real, evitando a viagem perdida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dores → respostas */}
      <section className="border-y border-line bg-surface">
        <div className="container-page py-20">
          <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">O desafio</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                As três dores levantadas no kickoff
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Lojas amplas, produtos técnicos e picos de movimento com mais clientes do que vendedores.
              </p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {pains.map((p) => (
                <div key={p.n} className="grid gap-4 py-6 sm:grid-cols-[48px_1fr_1fr]">
                  <span className="text-sm font-semibold text-muted">{p.n}</span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{p.problem}</p>
                  </div>
                  <div className="flex gap-2 text-sm leading-relaxed text-ink-2">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {p.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Viabilidade</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Tecnologia</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Arquitetura modular, pensada para integrar com o estoque e o ERP existentes.
            </p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {[
              ['Interface', 'Next.js e React, responsivo para app e quiosque'],
              ['Visão e linguagem', 'Google Gemini para imagem e texto'],
              ['Monitoramento de gôndola', 'YOLO e OpenCV em câmeras da loja'],
              ['Localização interna', 'Beacons BLE e cálculo de rota'],
              ['Serviços', 'APIs em Python / FastAPI'],
              ['Integração', 'Conector com ERP e estoque em tempo real'],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface p-5">
                <dt className="text-sm font-semibold">{k}</dt>
                <dd className="mt-1 text-sm text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg bg-brand px-8 py-10 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Teste a jornada completa em 2 minutos</h2>
            <p className="mt-1.5 text-sm text-white/80">
              Descreva um problema no assistente, adicione os produtos à lista e veja a rota na loja.
            </p>
          </div>
          <Link href="/assistente" className="btn bg-white px-5 py-3 text-brand hover:bg-white/90">
            Abrir o assistente
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
