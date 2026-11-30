import { readFileSync } from 'fs';
import { defineNuxtModule, createResolver } from '@nuxt/kit';
import { setupSharedComponents } from './setup';

declare module '@nuxt/schema' {
  interface NuxtOptions {
    sitemap?: Record<string, any>;
    seo?: Record<string, any>;
  }
}

export default defineNuxtModule({
  meta: {
    name: 'shared-components',
    configKey: 'sharedComponents',
    compatibility: {
      nuxt: '^3.17.0 || ^4.0.0',
    },
  },
  defaults: {
    // TODO add prefix and rename components
    // prefix: 'shared'
    disablePreloadLinks: true,
  },
  async setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url);

    const { theme } = _options;
    const { version } = JSON.parse(readFileSync(resolve('../package.json'), 'utf8'));

    const css = [resolve('./styles/index.min.css')];

    if (theme) {
      css.push(resolve(`./styles/${theme}.min.css`));
    }

    await setupSharedComponents(_options, _nuxt, {
      components: resolve('./runtime/components'),
      layouts: resolve('./runtime/components/layouts'),
      pages: resolve('./runtime/pages'),
      composables: resolve('./runtime/composables'),
      plugin: resolve('./runtime/plugin'),
      locales: resolve('./runtime/locales/global.js'),
      i18nLayer: resolve('./sc-i18n-layer'),
      transpile: resolve('./runtime'),
      css,
      sfcTools: resolve('./styles/sfc-tools'),
      version,
    });
  },
});
