import { useEffect, useMemo, useState } from 'react';
import { Globe } from 'lucide-react';
import { CdpTraceInspector } from './components/CdpTraceInspector';
import { HyperHeader } from './components/HyperHeader';
import { HyperKpiStrip } from './components/HyperKpiStrip';
import { InfraConfigPanel } from './components/InfraConfigPanel';
import { HYPERBROWSER_JOBS } from './data/browserJobs';
import { evaluateBrowserInfra } from './engine/browserInfraEngine';
import type { BrowserInfraConfig, BrowserJobId } from './engine/types';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTrackId, setActiveTrackId] = useState<BrowserJobId>(HYPERBROWSER_JOBS[0].id);
  const [configsByTrack, setConfigsByTrack] = useState<Record<BrowserJobId, BrowserInfraConfig>>(() => ({
    'yc-scrape-extract': HYPERBROWSER_JOBS[0].defaultConfig,
    'checkout-computer-use': HYPERBROWSER_JOBS[1].defaultConfig,
    'spa-docs-crawler': HYPERBROWSER_JOBS[2].defaultConfig,
  }));
  const [activeStep, setActiveStep] = useState(4);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const activeTrack = useMemo(
    () => HYPERBROWSER_JOBS.find((t) => t.id === activeTrackId) ?? HYPERBROWSER_JOBS[0],
    [activeTrackId],
  );

  const activeConfig = configsByTrack[activeTrack.id];
  const summary = useMemo(
    () => evaluateBrowserInfra(activeTrack, activeConfig),
    [activeTrack, activeConfig],
  );

  const handleReplay = () => {
    setActiveStep(1);
    let step = 1;
    const id = window.setInterval(() => {
      step += 1;
      setActiveStep(step);
      if (step >= activeTrack.traceSteps.length) {
        window.clearInterval(id);
      }
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#000000] text-[#171717] dark:text-[#EDEDED] transition-colors duration-200">
      <HyperHeader
        tracks={HYPERBROWSER_JOBS}
        activeTrackId={activeTrack.id}
        onSelectTrack={(id) => {
          setActiveTrackId(id);
          setActiveStep(4);
        }}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <section className="flex flex-col gap-2 rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Globe className="h-4 w-4 text-[#0070F3]" />
              <h1 className="text-base font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
                {activeTrack.name}
              </h1>
              <span className="rounded border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#111111] px-2 py-0.5 font-mono text-[11px] text-[#666666] dark:text-[#888888]">
                {activeTrack.targetBadge}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {activeTrack.description}
            </p>
          </div>
        </section>

        <HyperKpiStrip summary={summary} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <InfraConfigPanel
              config={activeConfig}
              sdkSnippet={summary.sdkSnippet}
              onChange={(next) =>
                setConfigsByTrack((prev) => ({ ...prev, [activeTrack.id]: next }))
              }
            />
          </div>
          <div className="lg:col-span-8">
            <CdpTraceInspector
              steps={activeTrack.traceSteps}
              extractedJson={activeTrack.sampleExtractedJson}
              activeStep={activeStep}
              onReplay={handleReplay}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-[#EAEAEA] dark:border-[#222222] py-5 text-center text-xs text-[#666666] dark:text-[#888888]">
        Built by <span className="font-medium text-[#171717] dark:text-[#EDEDED]">Ranit Bhattacharya</span> for{' '}
        <span className="font-medium text-[#171717] dark:text-[#EDEDED]">Hyperbrowser</span> · Growth Engineer Intern Demo
      </footer>
    </div>
  );
}

export default App;
