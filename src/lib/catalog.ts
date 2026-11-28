// Catálogo e layout da loja — fonte única de dados usada por todos os módulos do MVP.

export const NAV_ITEMS = [
  { href: '/assistente', label: 'Assistente' },
  { href: '/busca', label: 'Busca por imagem' },
  { href: '/rota', label: 'Rota na loja' },
  { href: '/kyc', label: 'Cliente' },
  { href: '/estoque', label: 'Estoque' },
] as const;

export type DeptId =
  | 'jardim'
  | 'madeira'
  | 'ferramentas'
  | 'tintas'
  | 'hidraulica'
  | 'eletrica'
  | 'decoracao'
  | 'iluminacao';

export interface Department {
  id: DeptId;
  name: string;
  aisle: string; // ex: "Corredor 12"
  aisleCode: string; // ex: "12"
  // posição na planta (viewBox 640 x 360)
  x: number;
  y: number;
  w: number;
  h: number;
}

// Ordem da lista = ordem ótima de percurso (entrada à esquerda, caixas à direita).
export const DEPARTMENTS: Department[] = [
  { id: 'jardim',      name: 'Jardim',      aisle: 'Corredor 01', aisleCode: '01', x: 32,  y: 196, w: 132, h: 84 },
  { id: 'madeira',     name: 'Madeira',     aisle: 'Corredor 09', aisleCode: '09', x: 180, y: 196, w: 132, h: 84 },
  { id: 'ferramentas', name: 'Ferramentas', aisle: 'Corredor 12', aisleCode: '12', x: 32,  y: 40,  w: 132, h: 84 },
  { id: 'tintas',      name: 'Tintas',      aisle: 'Corredor 07', aisleCode: '07', x: 180, y: 40,  w: 132, h: 84 },
  { id: 'hidraulica',  name: 'Hidráulica',  aisle: 'Corredor 03', aisleCode: '03', x: 328, y: 40,  w: 132, h: 84 },
  { id: 'eletrica',    name: 'Elétrica',    aisle: 'Corredor 05', aisleCode: '05', x: 476, y: 40,  w: 132, h: 84 },
  { id: 'decoracao',   name: 'Decoração',   aisle: 'Corredor 02', aisleCode: '02', x: 476, y: 196, w: 132, h: 84 },
  { id: 'iluminacao',  name: 'Iluminação',  aisle: 'Corredor 04', aisleCode: '04', x: 328, y: 196, w: 132, h: 84 },
];

export const ROUTE_ORDER: DeptId[] = DEPARTMENTS.map((d) => d.id);

export const ENTRANCE = { x: 98, y: 330 };
export const CHECKOUT = { x: 542, y: 330 };

export function getDept(id: DeptId): Department {
  return DEPARTMENTS.find((d) => d.id === id)!;
}

export interface Product {
  sku: string;
  name: string;
  dept: DeptId;
  shelf: string;
  price: number;
  unit?: string;
  stock: number;
  keywords: string[];
}

export const PRODUCTS: Product[] = [
  // Ferramentas
  { sku: '89412031', name: 'Parafuso Sextavado M8 x 40mm Inox (cx 50)', dept: 'ferramentas', shelf: 'D', price: 32.9, stock: 48, keywords: ['parafuso', 'm8', 'fixacao'] },
  { sku: '89412210', name: 'Prego Polido 17x27 Gerdau 1kg', dept: 'ferramentas', shelf: 'D', price: 18.9, stock: 2, keywords: ['prego'] },
  { sku: '91002344', name: 'Furadeira de Impacto Bosch 650W', dept: 'ferramentas', shelf: 'A', price: 329.0, stock: 11, keywords: ['furadeira', 'furar', 'broca'] },
  { sku: '91002871', name: 'Jogo de Brocas para Madeira Bosch 10 pç', dept: 'ferramentas', shelf: 'B', price: 59.9, stock: 4, keywords: ['broca', 'brocas'] },
  { sku: '90117732', name: 'Chave Inglesa Ajustável 10" Tramontina', dept: 'ferramentas', shelf: 'C', price: 54.9, stock: 22, keywords: ['chave inglesa', 'chave', 'ajustavel'] },
  { sku: '90118001', name: 'Martelo Unha 27mm Cabo de Fibra', dept: 'ferramentas', shelf: 'C', price: 42.9, stock: 30, keywords: ['martelo'] },
  { sku: '90119120', name: 'Bucha Nylon 8mm com Parafuso (pct 25)', dept: 'ferramentas', shelf: 'D', price: 12.9, stock: 85, keywords: ['bucha'] },

  // Tintas
  { sku: '77431090', name: 'Tinta Acrílica Coral Premium 18L Branco Neve', dept: 'tintas', shelf: 'B', price: 289.9, stock: 24, keywords: ['tinta', 'pintar', 'parede', 'coral'] },
  { sku: '77432005', name: 'Rolo de Lã para Pintura 23cm Atlas', dept: 'tintas', shelf: 'A', price: 34.9, stock: 40, keywords: ['rolo', 'pintura'] },
  { sku: '77432210', name: 'Fita Crepe para Pintura 48mm x 50m', dept: 'tintas', shelf: 'A', price: 22.5, stock: 62, keywords: ['fita crepe', 'fita'] },
  { sku: '77433340', name: 'Massa Corrida PVA Coral 25kg', dept: 'tintas', shelf: 'C', price: 89.9, stock: 15, keywords: ['massa corrida', 'massa'] },
  { sku: '77433901', name: 'Lixa para Parede Grão 150 (5 un)', dept: 'tintas', shelf: 'A', price: 9.9, stock: 120, keywords: ['lixa'] },
  { sku: '77434410', name: 'Rejunte Acrílico Quartzolit 1kg', dept: 'tintas', shelf: 'D', price: 38.9, stock: 33, keywords: ['rejunte'] },
  { sku: '77434800', name: 'Verniz Marítimo Sparlack 3,6L', dept: 'tintas', shelf: 'C', price: 179.9, stock: 9, keywords: ['verniz'] },

  // Hidráulica
  { sku: '90144210', name: 'Torneira Monocomando Lorenzetti Cromada', dept: 'hidraulica', shelf: 'A', price: 215.9, stock: 0, keywords: ['torneira', 'monocomando'] },
  { sku: '90144580', name: 'Reparo Universal para Torneira 1/2"', dept: 'hidraulica', shelf: 'B', price: 14.9, stock: 54, keywords: ['reparo', 'vedante', 'courinho'] },
  { sku: '90145002', name: 'Fita Veda Rosca 18mm x 50m Tigre', dept: 'hidraulica', shelf: 'B', price: 11.9, stock: 90, keywords: ['veda rosca'] },
  { sku: '90145330', name: 'Engate Flexível Malha Inox 40cm', dept: 'hidraulica', shelf: 'B', price: 29.9, stock: 37, keywords: ['engate', 'flexivel'] },
  { sku: '90146110', name: 'Sifão Sanfonado Universal', dept: 'hidraulica', shelf: 'C', price: 19.9, stock: 41, keywords: ['sifao'] },
  { sku: '90146700', name: 'Silicone Sanitário Antimofo 280g', dept: 'hidraulica', shelf: 'C', price: 24.9, stock: 28, keywords: ['silicone'] },
  { sku: '90147001', name: 'Cano PVC Soldável 25mm 6m', dept: 'hidraulica', shelf: 'D', price: 36.9, stock: 19, keywords: ['cano', 'tubo', 'pvc'] },
  { sku: '90147320', name: 'Chuveiro Elétrico Lorenzetti Acqua 7500W', dept: 'hidraulica', shelf: 'A', price: 189.9, stock: 7, keywords: ['chuveiro', 'ducha'] },

  // Elétrica
  { sku: '88120501', name: 'Fio Flexível 2,5mm 100m Sil', dept: 'eletrica', shelf: 'A', price: 245.0, stock: 35, keywords: ['fio', 'cabo'] },
  { sku: '88121022', name: 'Disjuntor Bipolar 20A Schneider', dept: 'eletrica', shelf: 'B', price: 42.0, stock: 26, keywords: ['disjuntor'] },
  { sku: '88121340', name: 'Tomada Dupla 10A com Placa Tramontina', dept: 'eletrica', shelf: 'C', price: 21.9, stock: 70, keywords: ['tomada'] },
  { sku: '88121610', name: 'Interruptor Simples 10A Pial Plus', dept: 'eletrica', shelf: 'C', price: 16.9, stock: 64, keywords: ['interruptor'] },
  { sku: '88122003', name: 'Fita Isolante 19mm x 20m 3M', dept: 'eletrica', shelf: 'A', price: 9.9, stock: 110, keywords: ['fita isolante', 'isolante'] },
  { sku: '88122410', name: 'Dimmer Rotativo Bivolt Pial', dept: 'eletrica', shelf: 'C', price: 78.0, stock: 12, keywords: ['dimmer'] },

  // Jardim
  { sku: '66010230', name: 'Mangueira Tramontina 25m com Esguicho', dept: 'jardim', shelf: 'A', price: 89.9, stock: 16, keywords: ['mangueira', 'regar'] },
  { sku: '66010880', name: 'Vaso Polietileno 50L Grafite', dept: 'jardim', shelf: 'B', price: 129.0, stock: 10, keywords: ['vaso'] },
  { sku: '66011020', name: 'Terra Vegetal Adubada 25kg', dept: 'jardim', shelf: 'C', price: 24.9, stock: 45, keywords: ['terra', 'adubo', 'substrato'] },
  { sku: '66011440', name: 'Kit Irrigação por Gotejamento 20 plantas', dept: 'jardim', shelf: 'A', price: 112.0, stock: 8, keywords: ['irrigacao', 'gotejamento'] },

  // Madeira
  { sku: '55020110', name: 'Tábua de Pinus Bruta 2,5m', dept: 'madeira', shelf: 'A', price: 39.9, stock: 0, keywords: ['tabua', 'madeira', 'pinus'] },
  { sku: '55020560', name: 'Prateleira MDF Carvalho 80x25cm com Suporte', dept: 'madeira', shelf: 'C', price: 89.9, stock: 18, keywords: ['prateleira', 'mdf'] },
  { sku: '55021001', name: 'Deck de Cumaru 2,5m', dept: 'madeira', shelf: 'B', price: 85.0, stock: 22, keywords: ['deck', 'cumaru'] },

  // Iluminação
  { sku: '65201980', name: 'Painel LED Embutir 18W Luz Neutra', dept: 'iluminacao', shelf: 'C', price: 44.9, stock: 3, keywords: ['luminaria', 'painel led', 'plafon', 'led'] },
  { sku: '65202330', name: 'Lâmpada LED Bulbo 9W Branca (pct 4)', dept: 'iluminacao', shelf: 'A', price: 29.9, stock: 140, keywords: ['lampada'] },
  { sku: '65202740', name: 'Spot Dicróica LED GU10 7W', dept: 'iluminacao', shelf: 'B', price: 19.9, stock: 55, keywords: ['spot', 'dicroica'] },
  { sku: '65203100', name: 'Trilho Eletrificado 1m Preto', dept: 'iluminacao', shelf: 'B', price: 189.0, stock: 6, keywords: ['trilho'] },

  // Decoração
  { sku: '44030120', name: 'Espelho Lapidado 60x80cm', dept: 'decoracao', shelf: 'A', price: 189.0, stock: 8, keywords: ['espelho'] },
  { sku: '44030560', name: 'Cortina Blackout 2,80 x 2,30m', dept: 'decoracao', shelf: 'C', price: 149.9, stock: 14, keywords: ['cortina', 'blackout'] },
  { sku: '44031002', name: 'Porcelanato 60x60 Marmorizado (cx 1,44m²)', dept: 'decoracao', shelf: 'D', price: 185.0, stock: 60, keywords: ['porcelanato', 'piso', 'revestimento'] },
];

function normalize(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

export function findProduct(query: string): Product | null {
  const q = normalize(query);
  if (!q) return null;
  // 1. nome exato / contido
  const byName = PRODUCTS.find((p) => normalize(p.name) === q) ?? PRODUCTS.find((p) => normalize(p.name).includes(q));
  if (byName) return byName;
  // 2. palavra-chave mais longa contida na busca
  let best: { p: Product; len: number } | null = null;
  for (const p of PRODUCTS) {
    for (const k of p.keywords) {
      const nk = normalize(k);
      if (q.includes(nk) && (!best || nk.length > best.len)) best = { p, len: nk.length };
    }
  }
  return best?.p ?? null;
}

export function getProduct(sku: string): Product | undefined {
  return PRODUCTS.find((p) => p.sku === sku);
}

export function formatBRL(v: number): string {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function stockStatus(stock: number): { label: string; tone: 'brand' | 'warn' | 'danger' } {
  if (stock === 0) return { label: 'Sem estoque na gôndola', tone: 'danger' };
  if (stock < 5) return { label: `Últimas ${stock} unidades`, tone: 'warn' };
  return { label: `${stock} em estoque`, tone: 'brand' };
}

// ---------- Assistente: problemas comuns → soluções ----------

export interface Solution {
  id: string;
  title: string;
  match: string[];
  summary: string;
  steps: string[];
  skus: string[];
  difficulty: 'Fácil' | 'Médio' | 'Avançado';
  time: string;
}

export const SOLUTIONS: Solution[] = [
  {
    id: 'torneira-pingando',
    title: 'Torneira pingando',
    match: ['torneira', 'pingando', 'vazando', 'goteira na pia', 'vazamento torneira'],
    summary:
      'Na maioria dos casos o vazamento vem do reparo (vedante) gasto. Trocar o reparo resolve sem precisar comprar uma torneira nova.',
    steps: [
      'Feche o registro de água do cômodo.',
      'Retire a manopla e desrosqueie o mecanismo com a chave inglesa.',
      'Substitua o reparo, passe fita veda rosca e monte novamente.',
    ],
    skus: ['90144580', '90145002', '90117732'],
    difficulty: 'Fácil',
    time: '20 min',
  },
  {
    id: 'pintar-quarto',
    title: 'Pintar um quarto',
    match: ['pintar', 'pintura', 'tinta', 'parede', 'quarto'],
    summary:
      'Para um quarto de até 12 m², um galão de 18L cobre duas demãos com folga. Prepare a parede antes para um acabamento uniforme.',
    steps: [
      'Lixe a parede e corrija imperfeições com massa corrida.',
      'Proteja rodapés e tomadas com fita crepe.',
      'Aplique duas demãos com rolo de lã, respeitando 4h entre elas.',
    ],
    skus: ['77431090', '77432005', '77432210', '77433340', '77433901'],
    difficulty: 'Fácil',
    time: '1 dia',
  },
  {
    id: 'pendurar-prateleira',
    title: 'Instalar prateleira ou pendurar objetos',
    match: ['prateleira', 'pendurar', 'quadro', 'furar parede', 'fixar'],
    summary:
      'Em parede de alvenaria use bucha 8mm com parafuso. A furadeira de impacto garante furos precisos no tijolo e no concreto.',
    steps: [
      'Marque os pontos com nível e lápis.',
      'Fure com broca 8mm e insira as buchas.',
      'Fixe o suporte e apoie a prateleira.',
    ],
    skus: ['55020560', '90119120', '91002344'],
    difficulty: 'Fácil',
    time: '30 min',
  },
  {
    id: 'trocar-tomada',
    title: 'Trocar tomada ou interruptor',
    match: ['tomada', 'interruptor', 'eletrica', 'faisca', 'nao funciona'],
    summary:
      'Desligue o disjuntor do circuito antes de começar. Tomadas com mais de 10 anos costumam perder a pressão dos contatos.',
    steps: [
      'Desligue o disjuntor correspondente no quadro.',
      'Solte a placa e desconecte os fios, anotando a posição de cada um.',
      'Conecte a nova tomada, isole as emendas e recoloque a placa.',
    ],
    skus: ['88121340', '88121610', '88122003'],
    difficulty: 'Médio',
    time: '25 min',
  },
  {
    id: 'iluminacao',
    title: 'Melhorar a iluminação de um ambiente',
    match: ['iluminacao', 'escuro', 'luz', 'lampada', 'luminaria'],
    summary:
      'Painéis LED de embutir distribuem a luz de forma uniforme e consomem até 80% menos que lâmpadas incandescentes.',
    steps: [
      'Calcule cerca de 1 painel de 18W a cada 6 m².',
      'Use luz neutra (4000K) para quartos e escritórios.',
      'Adicione um dimmer para controlar a intensidade.',
    ],
    skus: ['65201980', '65202330', '88122410'],
    difficulty: 'Médio',
    time: '1 h',
  },
  {
    id: 'jardim',
    title: 'Montar ou cuidar de um jardim',
    match: ['jardim', 'planta', 'regar', 'horta', 'vaso'],
    summary:
      'Comece com vasos de boa drenagem e terra adubada. A irrigação por gotejamento economiza água e tempo.',
    steps: [
      'Escolha vasos com furos de drenagem.',
      'Preencha com terra vegetal adubada.',
      'Instale o kit de gotejamento ligado à mangueira.',
    ],
    skus: ['66010880', '66011020', '66011440', '66010230'],
    difficulty: 'Fácil',
    time: '2 h',
  },
];

export function findSolution(text: string): Solution | null {
  const q = normalize(text);
  let best: { s: Solution; score: number } | null = null;
  for (const s of SOLUTIONS) {
    const score = s.match.reduce((acc, m) => (q.includes(normalize(m)) ? acc + normalize(m).length : acc), 0);
    if (score > 0 && (!best || score > best.score)) best = { s, score };
  }
  return best?.s ?? null;
}
