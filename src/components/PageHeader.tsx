import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Props {
  step: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ step, title, description, actions }: Props) {
  return (
    <div className="border-b border-line bg-surface">
      <div className="container-page py-8 sm:py-10">
        <nav className="flex items-center gap-1 text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-ink">
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-ink-2">{title}</span>
        </nav>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{step}</p>
            <h1 className="mt-2 text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">
              {title}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
