import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import * as sass from 'sass';
import postcss from 'postcss';

const require = createRequire(import.meta.url);
const nuxtDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scssDir = path.join(nuxtDir, 'src/assets/scss');
// Define paths for theme files
const themesScssDir = path.join(scssDir, 'themes');

// These are all files inside sfc-tools.scss
const sfcToolFiles = [
  '_color-vars.scss',
  '_user-variables-type.scss',
  '_user-variables.scss',
  '_mixins.scss',
  '_z-index.scss',
];

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? listFiles(full) : [full];
    })
    .sort();
}

function sourceHash(themes) {
  const hash = createHash('sha256');
  hash.update(JSON.stringify({ themes, sass: sass.info, postcss: require('postcss/package.json').version }));

  for (const file of [...listFiles(scssDir), ...listFiles(path.join(nuxtDir, 'src/assets/fonts')), ...listFiles(path.join(nuxtDir, 'src/assets/svg'))]) {
    hash.update(path.relative(nuxtDir, file));
    hash.update(fs.readFileSync(file));
  }

  hash.update(fs.readFileSync(path.join(nuxtDir, 'postcss.config.cjs')));

  return hash.digest('hex');
}

function compileScss(input, output) {
  const { css } = sass.compile(input, { style: 'expanded' });
  // Ensure the CSS themes directory exists
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, css + '\n');
}

async function runPostcss(input, output) {
  const { plugins } = require(path.join(nuxtDir, 'postcss.config.cjs'));
  const result = await postcss(plugins).process(fs.readFileSync(input, 'utf8'), { from: input, to: output, map: false });
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, result.css);
}

function themeNames() {
  return fs
    .readdirSync(themesScssDir)
    .filter((file) => file.endsWith('.scss'))
    .map((file) => file.replace(/^_/, '').replace(/\.scss$/, ''));
}

export async function buildStyles({ outDir, themes = [], themeCssDir, sfcTools = false, cache = false, log = () => {} }) {
  const themeList = themes === 'all' ? themeNames() : themes.filter(Boolean);
  const stylesDir = path.join(outDir, 'styles');
  const cssThemesDir = themeCssDir || path.join(outDir, 'css/themes');
  const outputs = [path.join(stylesDir, 'index.min.css'), ...themeList.map((theme) => path.join(stylesDir, `${theme}.min.css`))];
  const stampFile = path.join(outDir, '.hash');
  const hash = cache ? sourceHash(themeList) : '';

  if (cache && fs.existsSync(stampFile) && fs.readFileSync(stampFile, 'utf8') === hash && outputs.every((file) => fs.existsSync(file))) {
    return outputs;
  }

  // First compile SCSS theme files to CSS
  for (const theme of themeList) {
    log(`Compiling _${theme}.scss to CSS...`);
    compileScss(path.join(themesScssDir, `_${theme}.scss`), path.join(cssThemesDir, `${theme}.css`));
  }

  log('Compiling main SCSS to CSS...');
  const indexCss = path.join(stylesDir, 'index.css');
  compileScss(path.join(scssDir, 'index.scss'), indexCss);

  log('Optimizing CSS with PostCSS...');
  await runPostcss(indexCss, path.join(stylesDir, 'index.min.css'));

  // Get all CSS files (including newly generated ones)
  const themeCssFiles = themes === 'all'
    ? fs.readdirSync(cssThemesDir).filter((file) => file.endsWith('.css')).map((file) => file.replace(/\.css$/, ''))
    : themeList;

  for (const theme of themeCssFiles) {
    log(`Optimizing ${theme}.min.css with PostCSS...`);
    await runPostcss(path.join(cssThemesDir, `${theme}.css`), path.join(stylesDir, `${theme}.min.css`));
  }

  if (sfcTools) {
    log('Copying SCSS tool files for SFC support...');

    for (const file of sfcToolFiles) {
      const src = path.join(scssDir, file);

      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(stylesDir, file));
        log(`  Copied ${file}`);
      } else {
        log(`  Warning: ${file} not found at ${src}`);
      }
    }

    // Create the sfc-tools entry point
    const sfcToolsContent = sfcToolFiles.map((file) => `@import "${file.replace('.scss', '')}";`).join('\n');
    fs.writeFileSync(path.join(stylesDir, 'sfc-tools.scss'), sfcToolsContent + '\n');
    log('  Created sfc-tools.scss');
  }

  if (cache) {
    fs.writeFileSync(stampFile, hash);
  }

  return outputs;
}
