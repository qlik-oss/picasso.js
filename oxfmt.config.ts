import config from '@qlik/oxfmt-config';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...config,
  singleQuote: true,
  // TODO: Consider using the shared @qlik/oxfmt-config default printWidth again.
  // sortImports: true,
  // jsdoc: {
  //   commentLineStrategy: 'keep',
  // },
  ignorePatterns: [
    // Lerna rewrites these during versioning, after package version scripts run.
    '**/CHANGELOG.md',
    'lerna.json',
    'docs/scriptappy.json',
    'packages/picasso.js/types/index.d.ts',
    'pnpm-lock.yaml',
  ],
});
