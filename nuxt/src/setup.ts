import { promises as fs } from 'fs';
import { pathToFileURL } from 'url';
import { join, resolve as resolvePath } from 'path';
import {
  addPlugin,
  addImportsDir,
  addComponentsDir,
  addTemplate,
  addLayout,
  extendPages,
  installModule,
} from '@nuxt/kit';

import type { NuxtTemplate } from '@nuxt/schema';

export interface SharedComponentsPaths {
  components: string;
  layouts: string;
  pages: string;
  composables: string;
  plugin: string;
  locales: string;
  i18nLayer: string;
  transpile: string;
  css: string[];
  sfcTools: string;
  version: string;
}

export async function setupSharedComponents(_options: any, _nuxt: any, paths: SharedComponentsPaths) {
  console.log('✔ Shared components module setup');

  _nuxt.options.runtimeConfig.public.sharedComponents = _options || {};

  addTemplate({
    filename: 'shared-components/version.mjs',
    getContents: () => `export const version = ${JSON.stringify(paths.version)};\n`,
  });

  const headerLayoutScript =
    "(function(){try{" +
    "var raw=window.sessionStorage.getItem('vHeaderLayout');if(!raw)return;" +
    "var cache=JSON.parse(raw);if(!cache||cache.viewport!==window.innerWidth)return;" +
    "var apply=function(header,logo){" +
    "if(cache.condensed)header.classList.add('is-condensed');" +
    "if(cache.collapsed)header.classList.add('is-logo-collapsed');" +
    "header.classList.remove('is-measuring');" +
    "if(cache.naturalWidth)logo.style.setProperty('--header-logo-natural-width',cache.naturalWidth+'px');" +
    "if(cache.logoOffset)logo.style.paddingLeft=cache.logoOffset+'px';" +
    "};" +
    "var find=function(){" +
    "var header=document.querySelector('.header.vue-component');" +
    "var logo=header&&header.querySelector('.header__logo');" +
    "if(logo)apply(header,logo);" +
    "return !!logo;" +
    "};" +
    "if(find())return;" +
    "var observer=new MutationObserver(function(){if(find())observer.disconnect();});" +
    "observer.observe(document.documentElement,{childList:true,subtree:true});" +
    "window.addEventListener('DOMContentLoaded',function(){observer.disconnect();});" +
    "}catch(e){}})();";

  _nuxt.options.app.head.script = _nuxt.options.app.head.script || [];
  _nuxt.options.app.head.script.push({ innerHTML: headerLayoutScript, tagPosition: 'head' });

  const defaultSitemapOptions = {
    discoverImages: false,
    discoverVideos: false,
    autoI18n: false,
    sitemapName: 'sitemap.xml',
    credits: false,
    sitemaps: false,
    xslColumns: [
      { label: 'URL', width: '75%' },
      { label: 'Last Modified', select: 'sitemap:lastmod', width: '25%' },
    ],
  };

  const sitemapOptions = {
    ...defaultSitemapOptions,
    ..._nuxt.options.sitemap,
    exclude: ['/__nuxt_content/**', ...(_nuxt.options.sitemap?.exclude || [])],
  };

  _nuxt.options.sitemap = sitemapOptions;

  await installModule('@nuxtjs/sitemap');
  await installModule('nuxt-schema-org');

  if (sitemapOptions.autoI18n === false) {
    _nuxt.hook('nitro:init', (nitro: any) => {
      nitro.hooks.hook('prerender:generate', (route: any) => addSitemapAlternatives(route));
    });
  }

  if (_options.disablePreloadLinks) {
    _nuxt.hook('build:manifest', (manifest: any) => {
      for (const entry of Object.values(manifest) as any[]) {
        entry.preload = false;
      }
    });
  }

  if (!_nuxt.options.dev && nuxtSecurityRemovesLoggers(_nuxt)) {
    _nuxt.hook('vite:extendConfig', (config: any, { isClient }: any) => {
      if (!isClient) return;

      config.build ||= {};
      config.build.rolldownOptions ||= {};
      config.build.rolldownOptions.output ||= {};

      for (const output of [config.build.rolldownOptions.output].flat()) {
        output.minify = {
          compress: { dropConsole: true, dropDebugger: true },
          mangle: true,
          codegen: true,
        };
      }
    });
  }

  _nuxt.options.vue ||= {};
  _nuxt.options.vue.compilerOptions ||= {};
  const prevIsCustomElement = _nuxt.options.vue.compilerOptions.isCustomElement;
  _nuxt.options.vue.compilerOptions.isCustomElement = (tag: string) =>
    tag.startsWith('swiper-') || prevIsCustomElement?.(tag) || false;

  _nuxt.options.build.transpile = _nuxt.options.build.transpile || [];
  _nuxt.options.build.transpile.push(paths.transpile);

  _nuxt.options.vite.optimizeDeps ||= {};
  _nuxt.options.vite.optimizeDeps.include ||= [];
  _nuxt.options.vite.optimizeDeps.include.push(
    'jquery',
    'slick-carousel',
    'bootstrap/dist/js/bootstrap.bundle.min.js',
    'ion-rangeslider',
  );

  for (const file of paths.css) {
    _nuxt.options.css.push(file);
  }

  const sfcToolsPath = paths.sfcTools.replace(/\\/g, '/');

  _nuxt.options.vite = _nuxt.options.vite || {};
  _nuxt.options.vite.css = _nuxt.options.vite.css || {};
  _nuxt.options.vite.css.preprocessorOptions = _nuxt.options.vite.css.preprocessorOptions || {};
  _nuxt.options.vite.css.preprocessorOptions.scss = _nuxt.options.vite.css.preprocessorOptions.scss || {};

  const existing = _nuxt.options.vite.css.preprocessorOptions.scss.additionalData;

  _nuxt.options.vite.css.preprocessorOptions.scss.additionalData = (source: string, filename: string) => {
    if (filename.endsWith('.vue')) {
      const prepend = `@import "${sfcToolsPath}";\n`;

      if (typeof existing === 'function') {
        return existing(prepend + source, filename);
      }
      if (typeof existing === 'string') {
        return existing + prepend + source;
      }
      return prepend + source;
    }

    if (typeof existing === 'function') {
      return existing(source, filename);
    }
    if (typeof existing === 'string') {
      return existing + source;
    }
    return source;
  };

  addComponentsDir({
    path: paths.components,
  });

  const layoutsDir = paths.layouts;

  const layoutFiles = await fs.readdir(layoutsDir);

  layoutFiles.forEach((file) => {
    if (file.endsWith('.vue')) {
      const name = file.replace('.vue', '');
      const template = addTemplate<NuxtTemplate>({
        src: join(layoutsDir, file),
        write: true,
      });

      addLayout(template, name);
    }
  });

  addPlugin(paths.plugin);

  extendPages((pages) => {
    pages.unshift({
      name: 'slug-posts',
      path: '/posts/:slug(.*)*',
      file: join(paths.pages, 'posts/[...slug].vue'),
    });
  });

  extendPages((pages) => {
    pages.unshift({
      name: 'slug-events',
      path: '/events/:slug(.*)*',
      file: join(paths.pages, 'events/[...slug].vue'),
    });
  });

  extendPages((pages) => {
    pages.unshift({
      name: 'slug-authors',
      path: '/authors/:slug(.*)*',
      file: join(paths.pages, 'authors/[...slug].vue'),
    });
  });

  extendPages((pages) => {
    pages.unshift({
      name: 'slug-casestudies',
      path: '/casestudies/:slug(.*)*',
      file: join(paths.pages, 'casestudies/[...slug].vue'),
    });
  });

  extendPages((pages) => {
    pages.unshift({
      name: 'slug-testimonials',
      path: '/testimonials/:slug(.*)*',
      file: join(paths.pages, 'testimonials/[...slug].vue'),
    });
  });

  extendPages((pages) => {
    pages.unshift({
      name: 'slug-all',
      path: '/:slug(.*)*',
      file: join(paths.pages, '[...slug].vue'),
    });
  });

  addImportsDir(paths.composables);
  try {
    await registerSharedI18n(_nuxt, paths);
    console.log('✔ [sc-i18n] shared translations layer registered');
  } catch (e: any) {
    console.error('✖ [sc-i18n] FAILED:', (e && e.stack) || e);
  }

  await registerContentAlternates(_nuxt);

  _nuxt.hook('nitro:build:public-assets', (nitro: any) => writeSecurityTxt(_nuxt, nitro.options.output.publicDir));
}

// Contribute shared-components' global UI translations (loadMorePosts,
// moreEvents, form errors, onlyLanguage*, …) to the host's nuxt-i18n-micro.
// Micro merges `translationDir` across every entry in nuxt.options._layers, so
// writing these strings as per-locale JSON into a layer dir makes them
// resolvable via $t on every consuming site automatically — no per-site config.
// Replaces the old @nuxtjs/i18n `$i18n.mergeLocaleMessage` plugin merge.
// NB: write into the module's own package dir, NOT nuxt.options.buildDir, which
// Nuxt wipes after module setup, before micro reads the layer files from disk.
async function registerSharedI18n(_nuxt: any, paths: SharedComponentsPaths) {
  const globalUrl = pathToFileURL(paths.locales).href;
  const { default: translations } = await import(globalUrl);
  const translationDirName = _nuxt.options.i18n?.translationDir || 'locales';
  const layerDir = paths.i18nLayer;
  const localesDir = join(layerDir, translationDirName);
  await fs.mkdir(localesDir, { recursive: true });
  for (const [code, messages] of Object.entries(translations)) {
    await fs.writeFile(join(localesDir, `${code}.json`), JSON.stringify(messages));
  }
  const base = _nuxt.options._layers[0];
  _nuxt.options._layers.push({
    ...base,
    cwd: layerDir,
    config: { ...base.config, rootDir: layerDir, srcDir: layerDir },
  });
}

function nuxtSecurityRemovesLoggers(_nuxt: any) {
  const installed = _nuxt.options.modules.some((entry: any) => (Array.isArray(entry) ? entry[0] : entry) === 'nuxt-security');
  const security = _nuxt.options.security || {};

  if (!installed || security.enabled === false) return false;
  if (_nuxt.options.vite?.build?.minify === 'terser') return false;

  return (security.removeLoggers ?? true) === true;
}

function addSitemapAlternatives(route: any) {
  if (!route._sitemap || typeof route._sitemap !== 'object') return;
  if (!route.fileName?.endsWith('.html') || !route.contents) return;

  const head = route.contents.split('</head>')[0];
  const alternatives = [];

  for (const [tag] of head.matchAll(/<link\b[^>]*>/g)) {
    const attrs = Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));

    if (attrs.rel !== 'alternate' || !attrs.hreflang || !attrs.href) continue;

    alternatives.push({ hreflang: attrs.hreflang, href: attrs.href.replace(/&amp;/g, '&') });
  }

  if (alternatives.length) route._sitemap.alternatives = alternatives;
}

// The header's language switch links every language's version of the page. A content page
// that a language lacks links that language's home instead, as the switch's click does.
// The product sites list those pages in public/i18n-content-alternates.json (written when
// their config loads); the header reads it from the app config, which ships in the JS
// bundle, not in each page's payload. Without the file the header links every page.
async function registerContentAlternates(_nuxt: any) {
  const file = join(resolvePath(_nuxt.options.rootDir, _nuxt.options.dir?.public || 'public'), 'i18n-content-alternates.json');
  let contentAlternates: Record<string, string[]>;

  try {
    contentAlternates = JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return;
  }

  _nuxt.options.appConfig.sharedComponents = {
    ...(_nuxt.options.appConfig.sharedComponents || {}),
    contentAlternates,
  };
}

async function writeSecurityTxt(_nuxt: any, publicDir: string) {
  const siteUrl = _nuxt.options.site?.url;
  if (!siteUrl) return;

  const origin = /^https?:\/\//.test(siteUrl) ? siteUrl : `https://${siteUrl}`;
  const now = new Date();
  const expires = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 7, 1));
  const wellKnownDir = join(publicDir, '.well-known');

  await fs.mkdir(wellKnownDir, { recursive: true });
  await fs.writeFile(
    join(wellKnownDir, 'security.txt'),
    [
      '# glueckkanja AG security contact',
      '# Report security vulnerabilities responsibly. Thank you.',
      '',
      'Contact: mailto:c4a8-support@glueckkanja.com',
      `Expires: ${expires.toISOString()}`,
      'Preferred-Languages: en, de',
      `Canonical: ${origin.replace(/\/$/, '')}/.well-known/security.txt`,
      '',
    ].join('\n')
  );
}
