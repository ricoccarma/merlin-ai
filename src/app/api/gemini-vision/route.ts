import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS, findProduct } from '@/lib/catalog';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const DEMO_SKUS = ['89412031', '90144210', '77431090', '65201980'];

// Identifica o produto de uma foto e relaciona com o catálogo da loja.
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File | null;
    if (!image) return NextResponse.json({ error: 'Nenhuma imagem enviada' }, { status: 400 });

    const apiKey = process.env.GEMINI_API_KEY;

    // Modo demonstração (sem chave): devolve um item do catálogo.
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      const name = image.name.toLowerCase();
      const guess = findProduct(name) ?? PRODUCTS.find((p) => p.sku === DEMO_SKUS[Math.floor(Math.random() * DEMO_SKUS.length)])!;
      await new Promise((r) => setTimeout(r, 900));
      return NextResponse.json({ sku: guess.sku, confianca: 0.9, descricao: null, source: 'demo' });
    }

    const base64 = Buffer.from(await image.arrayBuffer()).toString('base64');
    const prompt =
      'Você é especialista em materiais de construção. Identifique o produto da foto. ' +
      'Responda SOMENTE com JSON válido, sem markdown, com as chaves: ' +
      'nome (string em português, nome comercial curto), palavras (array de 3 palavras-chave em português), ' +
      'confianca (número entre 0 e 1), descricao (string até 140 caracteres).';

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: image.type || 'image/jpeg', data: base64 } }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 300, responseMimeType: 'application/json' },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini ${res.status}`);

    const data = await res.json();
    const raw: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '{}';
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim()) as {
      nome?: string;
      palavras?: string[];
      confianca?: number;
      descricao?: string;
    };

    const query = [parsed.nome, ...(parsed.palavras ?? [])].filter(Boolean).join(' ');
    const match = findProduct(query);

    return NextResponse.json({
      sku: match?.sku ?? null,
      nomeDetectado: parsed.nome ?? null,
      confianca: parsed.confianca ?? 0.8,
      descricao: parsed.descricao ?? null,
      source: 'gemini',
    });
  } catch (err) {
    console.error('[gemini-vision]', err);
    return NextResponse.json({ error: 'Não foi possível analisar a imagem agora.' }, { status: 502 });
  }
}
