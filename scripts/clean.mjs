import { rmSync } from 'node:fs';

rmSync('.stencil', { recursive: true, force: true });
rmSync('dist', { recursive: true, force: true });
rmSync('www', { recursive: true, force: true });
rmSync('src/components.d.ts', { force: true });
rmSync('src/generated', { recursive: true, force: true });

console.log('Removed build output and generated configuration');
