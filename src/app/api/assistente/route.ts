import { NextRequest, NextResponse } from 'next/server';
import { SOLUTIONS, findSolution } from '@/lib/catalog';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// Recebe a descrição do problema do cliente e devolve qual solução do catálogo se aplica.
// Com GEMINI_API_KEY configurada, a IA interpreta a frase; sem ela, usa correspondência local.
export async function POST(req: NextRequest) {
  const { message } = (await req.json().catch(() => ({}))) as { message?: string };
  const text = (message ?? '').trim();
  if (!text) return NextResponse.json({ error: 'Mensagem vazia' }, { status: 400 });

  const apiKey = process.env.GEMINI_API_KEY;
  const local = findSolution(text);

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return NextResponse.json({ solutionId: local?.id ?? null, source: 'local' });
  }

  try {
    const options = SOLUTIONS.map((s) => `- ${s.id}: ${s.title}`).join('\n');
    const prompt = `Você é um atendente da Leroy Merlin. O cliente escreveu: "${text}".
Escolha qual dos projetos abaixo melhor resolve o pedido. Responda SOMENTE com o id, ou "none" se nenhum servir.
${options}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0, maxOutputTokens: 20 },
        }),
      }
    );
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const answer: string = (data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '').trim();
    const match = SOLUTIONS.find((s) => answer.includes(s.id));
    return NextResponse.json({ solutionId: match?.id ?? local?.id ?? null, source: 'gemini' });
  } catch {
    return NextResponse.json({ solutionId: local?.id ?? null, source: 'local' });
  }
}
