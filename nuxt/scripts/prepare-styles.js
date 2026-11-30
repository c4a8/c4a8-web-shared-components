import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { buildStyles } from '../src/build-styles.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

await buildStyles({
  outDir: resolve(__dirname, '../dist'),
  themes: 'all',
  themeCssDir: resolve(__dirname, '../src/assets/css/themes'),
  sfcTools: true,
  log: console.log,
});

console.log('CSS build completed successfully.');
