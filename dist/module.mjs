import { promises, readFileSync } from 'fs';
import { addTemplate, installModule, addComponentsDir, addLayout, addPlugin, extendPages, addImportsDir, defineNuxtModule, createResolver } from '@nuxt/kit';
import { pathToFileURL } from 'url';
import { join, resolve } from 'path';

async function setupSharedComponents(_options, _nuxt, paths) {
  console.log("\u2714 Shared components module setup");
  _nuxt.options.runtimeConfig.public.sharedComponents = _options || {};
  addTemplate({
    filename: "shared-components/version.mjs",
    getContents: () => `export const version = ${JSON.stringify(paths.version)};
`
  });
  const headerLayoutScript = "(function(){try{var raw=window.sessionStorage.getItem('vHeaderLayout');if(!raw)return;var cache=JSON.parse(raw);if(!cache||cache.viewport!==window.innerWidth)return;var apply=function(header,logo){if(cache.condensed)header.classList.add('is-condensed');if(cache.collapsed)header.classList.add('is-logo-collapsed');header.classList.remove('is-measuring');if(cache.naturalWidth)logo.style.setProperty('--header-logo-natural-width',cache.naturalWidth+'px');if(cache.logoOffset)logo.style.paddingLeft=cache.logoOffset+'px';};var find=function(){var header=document.querySelector('.header.vue-component');var logo=header&&header.querySelector('.header__logo');if(logo)apply(header,logo);return !!logo;};if(find())return;var observer=new MutationObserver(function(){if(find())observer.disconnect();});observer.observe(document.documentElement,{childList:true,subtree:true});window.addEventListener('DOMContentLoaded',function(){observer.disconnect();});}catch(e){}})();";
  _nuxt.options.app.head.script = _nuxt.options.app.head.script || [];
  _nuxt.options.app.head.script.push({ innerHTML: headerLayoutScript, tagPosition: "head" });
  const defaultSitemapOptions = {
    discoverImages: false,
    discoverVideos: false,
    autoI18n: false,
    sitemapName: "sitemap.xml",
    credits: false,
    sitemaps: false,
    xslColumns: [
      { label: "URL", width: "75%" },
      { label: "Last Modified", select: "sitemap:lastmod", width: "25%" }
    ]
  };
  const sitemapOptions = {
    ...defaultSitemapOptions,
    ..._nuxt.options.sitemap,
    exclude: ["/__nuxt_content/**", ..._nuxt.options.sitemap?.exclude || []]
  };
  _nuxt.options.sitemap = sitemapOptions;
  await installModule("@nuxtjs/sitemap");
  await installModule("nuxt-schema-org");
  if (sitemapOptions.autoI18n === false) {
    _nuxt.hook("nitro:init", (nitro) => {
      nitro.hooks.hook("prerender:generate", (route) => addSitemapAlternatives(route));
    });
  }
  if (_options.disablePreloadLinks) {
    _nuxt.hook("build:manifest", (manifest) => {
      for (const entry of Object.values(manifest)) {
        entry.preload = false;
      }
    });
  }
  if (!_nuxt.options.dev && nuxtSecurityRemovesLoggers(_nuxt)) {
    _nuxt.hook("vite:extendConfig", (config, { isClient }) => {
      if (!isClient) return;
      config.build ||= {};
      config.build.rolldownOptions ||= {};
      config.build.rolldownOptions.output ||= {};
      for (const output of [config.build.rolldownOptions.output].flat()) {
        output.minify = {
          compress: { dropConsole: true, dropDebugger: true },
          mangle: true,
          codegen: true
        };
      }
    });
  }
  _nuxt.options.vue ||= {};
  _nuxt.options.vue.compilerOptions ||= {};
  const prevIsCustomElement = _nuxt.options.vue.compilerOptions.isCustomElement;
  _nuxt.options.vue.compilerOptions.isCustomElement = (tag) => tag.startsWith("swiper-") || prevIsCustomElement?.(tag) || false;
  _nuxt.options.build.transpile = _nuxt.options.build.transpile || [];
  _nuxt.options.build.transpile.push(paths.transpile);
  _nuxt.options.vite.optimizeDeps ||= {};
  _nuxt.options.vite.optimizeDeps.include ||= [];
  _nuxt.options.vite.optimizeDeps.include.push(
    "jquery",
    "slick-carousel",
    "bootstrap/dist/js/bootstrap.bundle.min.js",
    "ion-rangeslider"
  );
  for (const file of paths.css) {
    _nuxt.options.css.push(file);
  }
  const sfcToolsPath = paths.sfcTools.replace(/\\/g, "/");
  _nuxt.options.vite = _nuxt.options.vite || {};
  _nuxt.options.vite.css = _nuxt.options.vite.css || {};
  _nuxt.options.vite.css.preprocessorOptions = _nuxt.options.vite.css.preprocessorOptions || {};
  _nuxt.options.vite.css.preprocessorOptions.scss = _nuxt.options.vite.css.preprocessorOptions.scss || {};
  const existing = _nuxt.options.vite.css.preprocessorOptions.scss.additionalData;
  _nuxt.options.vite.css.preprocessorOptions.scss.additionalData = (source, filename) => {
    if (filename.endsWith(".vue")) {
      const prepend = `@import "${sfcToolsPath}";
`;
      if (typeof existing === "function") {
        return existing(prepend + source, filename);
      }
      if (typeof existing === "string") {
        return existing + prepend + source;
      }
      return prepend + source;
    }
    if (typeof existing === "function") {
      return existing(source, filename);
    }
    if (typeof existing === "string") {
      return existing + source;
    }
    return source;
  };
  addComponentsDir({
    path: paths.components
  });
  const layoutsDir = paths.layouts;
  const layoutFiles = await promises.readdir(layoutsDir);
  layoutFiles.forEach((file) => {
    if (file.endsWith(".vue")) {
      const name = file.replace(".vue", "");
      const template = addTemplate({
        src: join(layoutsDir, file),
        write: true
      });
      addLayout(template, name);
    }
  });
  addPlugin(paths.plugin);
  extendPages((pages) => {
    pages.unshift({
      name: "slug-posts",
      path: "/posts/:slug(.*)*",
      file: join(paths.pages, "posts/[...slug].vue")
    });
  });
  extendPages((pages) => {
    pages.unshift({
      name: "slug-events",
      path: "/events/:slug(.*)*",
      file: join(paths.pages, "events/[...slug].vue")
    });
  });
  extendPages((pages) => {
    pages.unshift({
      name: "slug-authors",
      path: "/authors/:slug(.*)*",
      file: join(paths.pages, "authors/[...slug].vue")
    });
  });
  extendPages((pages) => {
    pages.unshift({
      name: "slug-casestudies",
      path: "/casestudies/:slug(.*)*",
      file: join(paths.pages, "casestudies/[...slug].vue")
    });
  });
  extendPages((pages) => {
    pages.unshift({
      name: "slug-testimonials",
      path: "/testimonials/:slug(.*)*",
      file: join(paths.pages, "testimonials/[...slug].vue")
    });
  });
  extendPages((pages) => {
    pages.unshift({
      name: "slug-all",
      path: "/:slug(.*)*",
      file: join(paths.pages, "[...slug].vue")
    });
  });
  addImportsDir(paths.composables);
  try {
    await registerSharedI18n(_nuxt, paths);
    console.log("\u2714 [sc-i18n] shared translations layer registered");
  } catch (e) {
    console.error("\u2716 [sc-i18n] FAILED:", e && e.stack || e);
  }
  await registerContentAlternates(_nuxt);
  _nuxt.hook("nitro:build:public-assets", (nitro) => writeSecurityTxt(_nuxt, nitro.options.output.publicDir));
}
async function registerSharedI18n(_nuxt, paths) {
  const globalUrl = pathToFileURL(paths.locales).href;
  const { default: translations } = await import(globalUrl);
  const translationDirName = _nuxt.options.i18n?.translationDir || "locales";
  const layerDir = paths.i18nLayer;
  const localesDir = join(layerDir, translationDirName);
  await promises.mkdir(localesDir, { recursive: true });
  for (const [code, messages] of Object.entries(translations)) {
    await promises.writeFile(join(localesDir, `${code}.json`), JSON.stringify(messages));
  }
  const base = _nuxt.options._layers[0];
  _nuxt.options._layers.push({
    ...base,
    cwd: layerDir,
    config: { ...base.config, rootDir: layerDir, srcDir: layerDir }
  });
}
function nuxtSecurityRemovesLoggers(_nuxt) {
  const installed = _nuxt.options.modules.some((entry) => (Array.isArray(entry) ? entry[0] : entry) === "nuxt-security");
  const security = _nuxt.options.security || {};
  if (!installed || security.enabled === false) return false;
  if (_nuxt.options.vite?.build?.minify === "terser") return false;
  return (security.removeLoggers ?? true) === true;
}
function addSitemapAlternatives(route) {
  if (!route._sitemap || typeof route._sitemap !== "object") return;
  if (!route.fileName?.endsWith(".html") || !route.contents) return;
  const head = route.contents.split("</head>")[0];
  const alternatives = [];
  for (const [tag] of head.matchAll(/<link\b[^>]*>/g)) {
    const attrs = Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
    if (attrs.rel !== "alternate" || !attrs.hreflang || !attrs.href) continue;
    alternatives.push({ hreflang: attrs.hreflang, href: attrs.href.replace(/&amp;/g, "&") });
  }
  if (alternatives.length) route._sitemap.alternatives = alternatives;
}
async function registerContentAlternates(_nuxt) {
  const file = join(resolve(_nuxt.options.rootDir, _nuxt.options.dir?.public || "public"), "i18n-content-alternates.json");
  let contentAlternates;
  try {
    contentAlternates = JSON.parse(await promises.readFile(file, "utf8"));
  } catch {
    return;
  }
  _nuxt.options.appConfig.sharedComponents = {
    ..._nuxt.options.appConfig.sharedComponents || {},
    contentAlternates
  };
}
async function writeSecurityTxt(_nuxt, publicDir) {
  const siteUrl = _nuxt.options.site?.url;
  if (!siteUrl) return;
  const origin = /^https?:\/\//.test(siteUrl) ? siteUrl : `https://${siteUrl}`;
  const now = /* @__PURE__ */ new Date();
  const expires = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 7, 1));
  const wellKnownDir = join(publicDir, ".well-known");
  await promises.mkdir(wellKnownDir, { recursive: true });
  await promises.writeFile(
    join(wellKnownDir, "security.txt"),
    [
      "# glueckkanja AG security contact",
      "# Report security vulnerabilities responsibly. Thank you.",
      "",
      "Contact: mailto:c4a8-support@glueckkanja.com",
      `Expires: ${expires.toISOString()}`,
      "Preferred-Languages: en, de",
      `Canonical: ${origin.replace(/\/$/, "")}/.well-known/security.txt`,
      ""
    ].join("\n")
  );
}

const module$1 = defineNuxtModule({
  meta: {
    name: "shared-components",
    configKey: "sharedComponents",
    compatibility: {
      nuxt: "^3.17.0 || ^4.0.0"
    }
  },
  defaults: {
    // TODO add prefix and rename components
    // prefix: 'shared'
    disablePreloadLinks: true
  },
  async setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url);
    const { theme } = _options;
    const { version } = JSON.parse(readFileSync(resolve("../package.json"), "utf8"));
    const css = [resolve("./styles/index.min.css")];
    if (theme) {
      css.push(resolve(`./styles/${theme}.min.css`));
    }
    await setupSharedComponents(_options, _nuxt, {
      components: resolve("./runtime/components"),
      layouts: resolve("./runtime/components/layouts"),
      pages: resolve("./runtime/pages"),
      composables: resolve("./runtime/composables"),
      plugin: resolve("./runtime/plugin"),
      locales: resolve("./runtime/locales/global.js"),
      i18nLayer: resolve("./sc-i18n-layer"),
      transpile: resolve("./runtime"),
      css,
      sfcTools: resolve("./styles/sfc-tools"),
      version
    });
  }
});

export { module$1 as default };
