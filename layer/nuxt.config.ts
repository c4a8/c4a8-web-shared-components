import { fileURLToPath } from 'node:url';

export default {
  $meta: {
    name: 'shared-components',
  },
  modules: [fileURLToPath(new URL('../nuxt/src/layer-module.ts', import.meta.url))],
};
