import { defineVitestConfig } from '@stencil/vitest/config';

export default defineVitestConfig({
  stencilConfig: './stencil.config.ts',
  test: {
    projects: [
      {
        test: {
          name: 'component',
          environment: 'stencil',
          include: ['src/**/*.spec.tsx'],
          setupFiles: ['./vitest-setup.ts'],
        },
      },
    ],
  },
});
