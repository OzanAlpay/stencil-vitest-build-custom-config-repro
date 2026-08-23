import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('src/generated', { recursive: true });
writeFileSync(
  'src/generated/application-config.js',
  'window.__APPLICATION_CONFIG__ = { environment: "production" };\n',
);

console.log('Generated src/generated/application-config.js');
