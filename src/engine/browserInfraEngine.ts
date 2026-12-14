import type { BrowserInfraConfig, BrowserInfraSummary, BrowserJobTrack } from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

export function evaluateBrowserInfra(
  track: BrowserJobTrack,
  config: BrowserInfraConfig,
): BrowserInfraSummary {
  const proxyBonus =
    config.proxyTier === 'isp-sticky' ? 7.5 : config.proxyTier === 'residential' ? 5.2 : 0;
  const stealthBonus = config.stealthFingerprintEnabled ? 5.8 : -4.0;
  const perceptionBonus =
    config.perceptionMode === 'hybrid' ? 3.2 : config.perceptionMode === 'vision-vlm' ? 1.8 : 1.0;

  const successRatePct = roundTo(
    clamp(track.baseSuccessPct + proxyBonus + stealthBonus + perceptionBonus - 3.0, 58, 99.4),
    1,
  );

  const p95BootMs = Math.round(
    clamp(
      track.baseBootMs +
        config.concurrencySessions * 0.65 +
        (config.perceptionMode === 'vision-vlm' ? 120 : config.perceptionMode === 'hybrid' ? 75 : 0) -
        (config.sessionProfileReuseEnabled ? 135 : 0),
      140,
      950,
    ),
  );

  const stealthScore = Math.round(
    clamp(
      62 +
        (config.stealthFingerprintEnabled ? 22 : 0) +
        (config.proxyTier === 'isp-sticky' ? 14 : config.proxyTier === 'residential' ? 11 : 2),
      45,
      99,
    ),
  );

  const proxyCost =
    config.proxyTier === 'isp-sticky' ? 2.4 : config.proxyTier === 'residential' ? 1.55 : 0.45;
  const perceptionCost =
    config.perceptionMode === 'vision-vlm' ? 1.4 : config.perceptionMode === 'hybrid' ? 0.95 : 0.25;
  const costPer1kPagesUsd = roundTo(
    clamp(proxyCost + perceptionCost - (config.sessionProfileReuseEnabled ? 0.35 : 0), 0.35, 5.5),
    2,
  );

  const sdkSnippet = `const session = await hb.sessions.create({
  useStealth: ${config.stealthFingerprintEnabled},
  useProxy: ${config.proxyTier !== 'datacenter'},
  proxyTier: "${config.proxyTier}",
  profileReuse: ${config.sessionProfileReuseEnabled},
  perception: "${config.perceptionMode}"
});`;

  return {
    successRatePct,
    p95BootMs,
    stealthScore,
    costPer1kPagesUsd,
    sdkSnippet,
  };
}
