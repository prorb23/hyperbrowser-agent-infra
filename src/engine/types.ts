export type BrowserJobId = 'yc-scrape-extract' | 'checkout-computer-use' | 'spa-docs-crawler';

export type ProxyTier = 'datacenter' | 'residential' | 'isp-sticky';
export type AgentPerceptionMode = 'dom-a11y' | 'vision-vlm' | 'hybrid';

export interface BrowserInfraConfig {
  concurrencySessions: number; // 5 to 200
  proxyTier: ProxyTier;
  perceptionMode: AgentPerceptionMode;
  stealthFingerprintEnabled: boolean;
  sessionProfileReuseEnabled: boolean;
}

export interface BrowserActionStep {
  step: number;
  cdpCommand: string;
  target: string;
  durationMs: number;
  status: 'PASS' | 'BYPASSED';
}

export interface BrowserJobTrack {
  id: BrowserJobId;
  name: string;
  shortLabel: string;
  targetBadge: string;
  description: string;
  baseSuccessPct: number;
  baseBootMs: number;
  defaultConfig: BrowserInfraConfig;
  traceSteps: BrowserActionStep[];
  sampleExtractedJson: string;
}

export interface BrowserInfraSummary {
  successRatePct: number;
  p95BootMs: number;
  stealthScore: number;
  costPer1kPagesUsd: number;
  sdkSnippet: string;
}
