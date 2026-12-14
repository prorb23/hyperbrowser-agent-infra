import { Check, Copy, Sliders } from 'lucide-react';
import { useState } from 'react';
import type { AgentPerceptionMode, BrowserInfraConfig, ProxyTier } from '../engine/types';

interface InfraConfigPanelProps {
  config: BrowserInfraConfig;
  sdkSnippet: string;
  onChange: (next: BrowserInfraConfig) => void;
}

export function InfraConfigPanel({ config, sdkSnippet, onChange }: InfraConfigPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sdkSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
        <div className="flex items-center gap-2 border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Session &amp; Stealth Config
          </h2>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="conc" className="font-medium text-[#171717] dark:text-[#EDEDED]">
                Parallel Browser Sessions
              </label>
              <span className="font-mono tabular-nums text-[#0070F3]">
                {config.concurrencySessions} workers
              </span>
            </div>
            <input
              id="conc"
              type="range"
              min={5}
              max={200}
              step={5}
              value={config.concurrencySessions}
              onChange={(e) =>
                onChange({ ...config, concurrencySessions: Number(e.target.value) })
              }
              className="mt-2 w-full accent-[#0070F3] cursor-pointer"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
              Proxy Routing Tier
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(['datacenter', 'residential', 'isp-sticky'] as ProxyTier[]).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => onChange({ ...config, proxyTier: tier })}
                  className={`rounded border px-2 py-1.5 font-mono text-[11px] transition-colors ${
                    config.proxyTier === tier
                      ? 'border-[#0070F3] bg-[#0070F3]/15 text-[#0070F3]'
                      : 'border-[#EAEAEA] dark:border-[#222222] text-[#666666] dark:text-[#888888]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
              Agent Perception Mode
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(['dom-a11y', 'vision-vlm', 'hybrid'] as AgentPerceptionMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onChange({ ...config, perceptionMode: mode })}
                  className={`rounded border px-2 py-1.5 font-mono text-[11px] transition-colors ${
                    config.perceptionMode === mode
                      ? 'border-[#0070F3] bg-[#0070F3]/15 text-[#0070F3]'
                      : 'border-[#EAEAEA] dark:border-[#222222] text-[#666666] dark:text-[#888888]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                  Stealth Fingerprint Evasion
                </span>
                <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                  Spoofs TLS JA3, WebGL &amp; navigator
                </span>
              </div>
              <input
                type="checkbox"
                checked={config.stealthFingerprintEnabled}
                onChange={(e) =>
                  onChange({ ...config, stealthFingerprintEnabled: e.target.checked })
                }
                className="h-4 w-4 rounded accent-[#0070F3]"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                  Warm Profile &amp; Cookie Reuse
                </span>
                <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                  -135ms boot time &amp; persistent auth
                </span>
              </div>
              <input
                type="checkbox"
                checked={config.sessionProfileReuseEnabled}
                onChange={(e) =>
                  onChange({ ...config, sessionProfileReuseEnabled: e.target.checked })
                }
                className="h-4 w-4 rounded accent-[#0070F3]"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#666666] dark:text-[#888888]">
            Hyperbrowser SDK Snippet
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded border border-[#EAEAEA] dark:border-[#2A2A2A] px-2 py-1 text-[11px] font-medium text-[#171717] dark:text-[#EDEDED] hover:border-[#0070F3]"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="mt-2 overflow-x-auto rounded border border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#050505] p-3 font-mono text-[11px] text-[#0070F3] whitespace-pre-wrap">
          {sdkSnippet}
        </pre>
      </div>
    </div>
  );
}
