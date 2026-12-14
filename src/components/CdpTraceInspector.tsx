import { Play, Terminal } from 'lucide-react';
import type { BrowserActionStep } from '../engine/types';

interface CdpTraceInspectorProps {
  steps: BrowserActionStep[];
  extractedJson: string;
  activeStep: number;
  onReplay: () => void;
}

export function CdpTraceInspector({
  steps,
  extractedJson,
  activeStep,
  onReplay,
}: CdpTraceInspectorProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#0070F3]" />
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
                Live CDP Execution Trace
              </h2>
              <p className="text-xs text-[#666666] dark:text-[#888888]">
                Step-by-step browser instrumentation &amp; anti-bot bypass log
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0070F3] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#0060DF] transition-colors"
          >
            <Play className="h-3.5 w-3.5" />
            Replay Session
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {steps.map((s) => {
            const reached = s.step <= activeStep;
            return (
              <div
                key={s.step}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-3.5 py-2.5 transition-all ${
                  reached
                    ? 'border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#050505] opacity-100'
                    : 'border-dashed border-[#EAEAEA] dark:border-[#222222] opacity-40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#666666] dark:text-[#888888]">
                    0{s.step}
                  </span>
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#171717] dark:text-[#EDEDED]">
                      {s.cdpCommand}
                    </div>
                    <div className="font-mono text-[11px] text-[#0070F3]">{s.target}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums">
                  <span className="text-[#666666] dark:text-[#888888]">{s.durationMs} ms</span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      s.status === 'BYPASSED'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
                        : 'border-[#0070F3]/30 bg-[#0070F3]/10 text-[#0070F3]'
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
          Structured Agent Output (JSON)
        </div>
        <pre className="mt-2 overflow-x-auto rounded border border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#050505] p-3 font-mono text-xs text-[#171717] dark:text-[#EDEDED]">
          {extractedJson}
        </pre>
      </div>
    </div>
  );
}
