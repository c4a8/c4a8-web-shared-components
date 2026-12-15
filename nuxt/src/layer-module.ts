import { readFileSync } from 'fs';
import { defineNuxtModule, createResolver } from '@nuxt/kit';
import { setupSharedComponents } from './setup';
import { buildStyles } from './build-styles.mjs';

export default defineNuxtModule({
  meta: {
    name: 'shared-components',
    configKey: 'sharedComponents',
    compatibility: {
      nuxt: '^4.0.0',
    },
  },
  defaults: {
    disablePreloadLinks: true,
  },
  async setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url);

    const sourceDir = resolve('..');
    const { version } = JSON.parse(readFileSync(resolve('../../package.json'), 'utf8'));

    const css = await buildStyles({
      outDir: resolve('../.styles'),
      themes: _options.theme ? [_options.theme] : [],
      cache: true,
    });

    _nuxt.options.alias['#shared-components'] = sourceDir;

    _nuxt.options.vite.server ||= {};
    _nuxt.options.vite.server.fs ||= {};
    _nuxt.options.vite.server.fs.allow ||= [];
    _nuxt.options.vite.server.fs.allow.push(resolve('../..'));

    _nuxt.options.vite.resolve ||= {};
    _nuxt.options.vite.resolve.dedupe ||= [];
    _nuxt.options.vite.resolve.dedupe.push(
      'vue',
      'pinia',
      '@unhead/vue',
      'jquery',
      'slick-carousel',
      'bootstrap',
      'ion-rangeslider',
      'swiper',
      'gsap',
      'lottie-web',
      'leaflet',
      '@vue-leaflet/vue-leaflet',
    );

    await setupSharedComponents(_options, _nuxt, {
      components: resolve('../components'),
      layouts: resolve('../components/layouts'),
      pages: resolve('../pages'),
      composables: resolve('../composables'),
      plugin: resolve('../plugin.js'),
      locales: resolve('../locales/global.js'),
      i18nLayer: resolve('../.sc-i18n-layer'),
      transpile: sourceDir,
      css,
      sfcTools: resolve('./assets/scss/sfc-tools'),
      version,
    });
  },
});
