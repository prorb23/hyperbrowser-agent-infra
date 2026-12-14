import { CheckCircle2, DollarSign, ShieldCheck, Zap } from 'lucide-react';
import type { BrowserInfraSummary } from '../engine/types';

interface HyperKpiStripProps {
  summary: BrowserInfraSummary;
}

export function HyperKpiStrip({ summary }: HyperKpiStripProps) {
  const cards = [
    {
      label: 'Job Success Rate',
      value: `${summary.successRatePct.toFixed(1)}%`,
      sub: 'Anti-bot + extraction pass',
      icon: CheckCircle2,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'P95 Session Boot',
      value: `${summary.p95BootMs} ms`,
      sub: 'Cold vs. warm profile pool',
      icon: Zap,
      accent: summary.p95BootMs <= 350 ? 'text-emerald-500' : 'text-[#0070F3]',
    },
    {
      label: 'Stealth Score',
      value: `${summary.stealthScore}/100`,
      sub: 'TLS / Canvas / WebGL check',
      icon: ShieldCheck,
      accent: summary.stealthScore >= 85 ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'Cost / 1k Pages',
      value: `$${summary.costPer1kPagesUsd.toFixed(2)}`,
      sub: 'Proxy + VLM perception',
      icon: DollarSign,
      accent: 'text-[#0070F3]',
    },
  ];

  return (
    <section aria-label="Browser Infra KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
