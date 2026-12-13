import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import { readNmsLiveLinks } from './consumers/nms/live.ts';

export default defineConfig(({ mode }) => ({
  base: './',
  // Live links come only from git-ignored env files and are checked before building.
  define:
    mode === 'nms-live'
      ? { __NMS_LIVE_LINKS__: JSON.stringify(readNmsLiveLinks(loadEnv(mode, '.', 'NMS_LIVE_'))) }
      : {},
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
}));
