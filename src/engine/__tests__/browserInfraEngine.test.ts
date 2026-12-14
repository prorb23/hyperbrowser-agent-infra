import { describe, expect, it } from 'vitest';
import { HYPERBROWSER_JOBS } from '../../data/browserJobs';
import { evaluateBrowserInfra } from '../browserInfraEngine';

describe('evaluateBrowserInfra', () => {
  const track = HYPERBROWSER_JOBS[0];

  it('computes high stealth score and success rate with stealth + residential proxy', () => {
    const summary = evaluateBrowserInfra(track, track.defaultConfig);
    expect(summary.successRatePct).toBeGreaterThan(85);
    expect(summary.stealthScore).toBeGreaterThanOrEqual(90);
    expect(summary.sdkSnippet).toContain('hb.sessions.create');
  });

  it('reduces P95 boot latency when session profile reuse is enabled', () => {
    const cold = evaluateBrowserInfra(track, {
      ...track.defaultConfig,
      sessionProfileReuseEnabled: false,
    });
    const warm = evaluateBrowserInfra(track, {
      ...track.defaultConfig,
      sessionProfileReuseEnabled: true,
    });
    expect(warm.p95BootMs).toBeLessThan(cold.p95BootMs);
  });
});
