import type { BrowserJobTrack } from '../engine/types';

export const HYPERBROWSER_JOBS: BrowserJobTrack[] = [
  {
    id: 'yc-scrape-extract',
    name: 'Structured SPA Extraction & Pagination Agent',
    shortLabel: 'SPA Extractor',
    targetBadge: 'Playwright · Stealth · JSON Schema',
    description:
      'Extracts structured founders, roles, and pricing tables across Cloudflare-protected React/Next.js apps.',
    baseSuccessPct: 86.5,
    baseBootMs: 410,
    defaultConfig: {
      concurrencySessions: 40,
      proxyTier: 'residential',
      perceptionMode: 'dom-a11y',
      stealthFingerprintEnabled: true,
      sessionProfileReuseEnabled: true,
    },
    traceSteps: [
      { step: 1, cdpCommand: 'Browser.createSession', target: 'us-east-stealth-04', durationMs: 145, status: 'PASS' },
      { step: 2, cdpCommand: 'Page.navigate', target: 'https://target-saas.io/pricing', durationMs: 420, status: 'BYPASSED' },
      { step: 3, cdpCommand: 'DOM.getAccessibilityTree', target: 'table.pricing-tiers', durationMs: 85, status: 'PASS' },
      { step: 4, cdpCommand: 'Extract.structuredJson', target: 'schema: PricingTier[]', durationMs: 190, status: 'PASS' },
    ],
    sampleExtractedJson: `{
  "url": "https://target-saas.io/pricing",
  "stealth_passed": true,
  "tiers": [
    { "plan": "Pro", "price_usd": 49, "sessions": 100 },
    { "plan": "Scale", "price_usd": 199, "sessions": 1000 }
  ]
}`,
  },
  {
    id: 'checkout-computer-use',
    name: 'Multi-Step Computer-Use Form & Auth Flow',
    shortLabel: 'Computer Use',
    targetBadge: 'VLM Vision · Sticky ISP · Cookie Vault',
    description:
      'Executes authenticated multi-step workflows with persistent browser profiles and human-like pointer timing.',
    baseSuccessPct: 81.2,
    baseBootMs: 520,
    defaultConfig: {
      concurrencySessions: 25,
      proxyTier: 'isp-sticky',
      perceptionMode: 'hybrid',
      stealthFingerprintEnabled: true,
      sessionProfileReuseEnabled: true,
    },
    traceSteps: [
      { step: 1, cdpCommand: 'Profile.mountEncrypted', target: 'prof_auth_9912', durationMs: 110, status: 'PASS' },
      { step: 2, cdpCommand: 'Input.dispatchMouseEvent', target: 'button[data-submit]', durationMs: 65, status: 'PASS' },
      { step: 3, cdpCommand: 'Network.waitForResponse', target: '/api/v2/checkout/confirm', durationMs: 310, status: 'PASS' },
      { step: 4, cdpCommand: 'Page.captureScreenshot', target: 'receipt_confirmed.png', durationMs: 95, status: 'PASS' },
    ],
    sampleExtractedJson: `{
  "profile_id": "prof_auth_9912",
  "auth_reused": true,
  "workflow_status": "COMPLETED",
  "receipt_id": "ORD-88241"
}`,
  },
  {
    id: 'spa-docs-crawler',
    name: 'High-Concurrency Docs & Markdown Crawler',
    shortLabel: 'Docs Crawler',
    targetBadge: '200x Parallel · Markdown · RAG Sync',
    description:
      'Parallelizes headless browser workers to convert JS-rendered documentation into clean LLM-ready Markdown.',
    baseSuccessPct: 92.4,
    baseBootMs: 280,
    defaultConfig: {
      concurrencySessions: 120,
      proxyTier: 'datacenter',
      perceptionMode: 'dom-a11y',
      stealthFingerprintEnabled: false,
      sessionProfileReuseEnabled: false,
    },
    traceSteps: [
      { step: 1, cdpCommand: 'Pool.acquireWorkers', target: 'batch_size=120', durationMs: 90, status: 'PASS' },
      { step: 2, cdpCommand: 'Page.waitForNetworkIdle', target: 'docs.framework.dev', durationMs: 240, status: 'PASS' },
      { step: 3, cdpCommand: 'Readability.toMarkdown', target: 'article.main-content', durationMs: 55, status: 'PASS' },
      { step: 4, cdpCommand: 'Webhook.emitChunk', target: 'vector-ingest-queue', durationMs: 40, status: 'PASS' },
    ],
    sampleExtractedJson: `{
  "pages_crawled": 1240,
  "markdown_tokens": 842900,
  "failed_urls": 2,
  "avg_render_ms": 312
}`,
  },
];
