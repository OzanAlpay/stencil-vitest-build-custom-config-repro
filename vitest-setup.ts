import { beforeAll } from 'vitest';

beforeAll(async () => {
  await import('./dist/custom-config-repro/custom-config-repro.esm.js');
});

export {};
