import type { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'custom-config-repro',
  buildDist: true,
  outputTargets: [
    {
      type: 'dist',
    },
    {
      type: 'www',
      serviceWorker: null,
      copy: [
        {
          src: 'generated/application-config.js',
          dest: 'build/application-config.js',
        },
      ],
    },
  ],
};
