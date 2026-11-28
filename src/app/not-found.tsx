import Link from 'next/link';
import { ArrowLeft, Route } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
      <p className="eyebrow">Erro 404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        O endereço acessado não existe ou foi movido. Utilize o menu superior ou volte para a página
        inicial para continuar navegando.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </Link>
        <Link href="/rota" className="btn-outline">
          <Route className="h-4 w-4" />
          Ver rota na loja
        </Link>
      </div>
    </div>
  );
}
