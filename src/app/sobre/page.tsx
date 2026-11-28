import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Layers,
  MessageSquareText,
  PackageSearch,
  Route,
  UserRound,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const deliverables = [
  {
    title: '1. Assistente de projetos em linguagem natural',
    href: '/assistente',
    icon: MessageSquareText,
    problem: 'Assimetria de informação — o cliente não sabe o nome técnico do que precisa comprar.',
    solution:
      'Traduz problemas cotidianos (“torneira pingando”, “pintar quarto”) em um passo a passo prático com a lista exata de SKUs e adição em 1 clique.',
  },
  {
    title: '2. Busca visual por imagem (Gemini Vision)',
    href: '/busca',
    icon: Camera,
    problem: 'Peças sem código de barras ou embalagem dificultam a identificação rápida na entrada da loja.',
    solution:
      'Reconhecimento por visão computacional que identifica a peça, informa corredor, prateleira e saldo atualizado em estoque.',
  },
  {
    title: '3. Rota otimizada na loja física',
    href: '/rota',
    icon: Route,
    problem: 'O problema do “último metro” em lojas de até 10.000 m² gera perda de tempo e abandono.',
    solution:
      'Ordena a lista de compras pelo caminho mais curto entre a entrada e os caixas, alertando previamente caso algum item esteja em ruptura.',
  },
  {
    title: '4. Perfil do cliente e grafo de projetos (KYC)',
    href: '/kyc',
    icon: UserRound,
    problem: 'Clientes recorrentes recebem atendimento genérico sem contexto da obra que estão realizando.',
    solution:
      'Cruza o histórico de compras para deduzir a etapa atual da reforma e sugere itens complementares com alta taxa de conversão.',
  },
  {
    title: '5. Monitoramento de gôndolas por câmera',
    href: '/estoque',
    icon: PackageSearch,
    problem: 'Ruptura de gôndola não detectada a tempo faz o cliente perder a viagem.',
    solution:
      'Contagem contínua via visão computacional (YOLO) com disparo automático de reposição ao ERP em menos de 30 segundos.',
  },
];

const architecture = [
  {
    layer: 'Experiência do Cliente & Vendedor',
    tech: 'Next.js 16 · React · Tailwind CSS',
    desc: 'Aplicação web responsiva para smartphone do cliente, tablet do consultor e totem de autoatendimento na entrada da loja.',
  },
  {
    layer: 'Inteligência Artificial & Visão',
    tech: 'Google Gemini Vision · YOLOv8 · OpenCV',
    desc: 'Modelos multimodais para compreensão de linguagem natural, busca visual de peças e contagem de produtos nas prateleiras.',
  },
  {
    layer: 'Localização & Roteamento Indoor',
    tech: 'BLE Beacons · Grafo de Corredores',
    desc: 'Ordenação de paradas por proximidade física na planta da loja, reduzindo o deslocamento médio em até 12 minutos.',
  },
  {
    layer: 'Dados & Integração Corporativa',
    tech: 'Catálogo Unificado · Conector ERP / CRM',
    desc: 'Sincronização em tempo real entre saldo de gôndola, histórico do programa de fidelidade e lista de compras compartilhada.',
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHeader
        step="Documentação do MVP · Sprint 2"
        title="Sobre o projeto"
        description="Visão executiva da arquitetura, aderência aos critérios do Challenge Leroy Merlin 2026 e integração entre os módulos desenvolvidos."
        actions={
          <Link href="/assistente" className="btn-primary">
            Testar fluxo completo
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="container-page space-y-12 py-10">
        {/* Resumo Executivo */}
        <section className="panel p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="eyebrow">Contexto & Proposta de Valor</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Autoatendimento fluido em lojas de grande porte
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                As lojas físicas da Leroy Merlin oferecem dezenas de milhares de itens técnicos em espaços
                de até 10.000 m². Nos horários de pico, a dependência de vendedores especializados cria
                filas para dúvidas simples, enquanto a dificuldade de localizar o corredor exato leva ao
                abandono da compra.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                O <strong>Merlin AI</strong> conecta toda a jornada em uma única experiência limpa e
                integrada: o cliente descobre o que precisa (via texto ou foto), recebe o roteiro corredor
                a corredor e encontra a gôndola abastecida graças ao monitoramento preventivo por câmeras.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-canvas p-5">
              <p className="label">Ficha técnica da entrega</p>
              <dl className="mt-3 divide-y divide-line text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted">Instituição</dt>
                  <dd className="font-medium text-ink">FIAP · Engenharia de Software</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted">Turma / Ano</dt>
                  <dd className="font-medium text-ink">2º Ano (2ESOA) · 2026</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted">Empresa Parceira</dt>
                  <dd className="font-medium text-ink">Leroy Merlin Brasil</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted">Entrega</dt>
                  <dd className="font-medium text-brand">Sprint 2 · MVP Funcional & Deploy</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Módulos e Dores Resolvidas */}
        <section>
          <div className="max-w-2xl">
            <p className="eyebrow">Módulos integrados</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Como cada funcionalidade responde às dores do desafio
            </h2>
          </div>

          <div className="mt-6 divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
            {deliverables.map((item) => (
              <div
                key={item.href}
                className="grid gap-4 p-6 sm:grid-cols-[1.1fr_1fr_1.2fr_auto] sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand-soft text-brand">
                    <item.icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <span className="mt-1 inline-block text-xs text-muted">Integrado à lista única</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Dor mapeada</p>
                  <p className="mt-1 text-sm text-ink-2">{item.problem}</p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Solução no MVP</p>
                  <p className="mt-1 text-sm text-ink-2">{item.solution}</p>
                </div>

                <div>
                  <Link href={item.href} className="btn-outline btn-sm">
                    Abrir
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Arquitetura */}
        <section className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Arquitetura</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Camadas da solução</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Estrutura modular projetada para operar tanto com a API do Google Gemini em tempo real quanto
              com dados determinísticos de demonstração para avaliação.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {architecture.map((a) => (
              <div key={a.layer} className="panel p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand">
                  <Layers className="h-4 w-4" />
                  {a.tech}
                </div>
                <h3 className="mt-2 font-semibold">{a.layer}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Checklist de Requisitos FIAP */}
        <section className="panel p-6 sm:p-8">
          <p className="eyebrow">Critérios de Avaliação FIAP</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            Checklist de conformidade da Sprint 2
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Proposta de valor clara e alinhada ao desafio Leroy Merlin',
              'Fluxo completo testável do início ao fim com dados prontos',
              'Lista de compras persistente e compartilhada entre as telas',
              'Interface limpa, responsiva e sem elementos visuais poluídos',
              'Integração com IA generativa (Gemini) com fallback imediato',
              'Pronto para hospedagem em nuvem (Vercel) com build validado',
            ].map((check) => (
              <div
                key={check}
                className="flex items-start gap-2.5 rounded-md border border-line bg-canvas/60 p-3.5 text-sm text-ink-2"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{check}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
