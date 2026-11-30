# Nuxt // Nuxt Module

This project is a nuxt module that is consumed by several sites.

Right now the nuxt project is located in the "nuxt" folder. In order to use storybook to develop you need to switch to "nuxt".

There you can start storybook via:

```
npm run storybook
```

The first time you start storybook you need to create a valid nuxt build via:

```
npm run build
```

So a .nuxt folder is present, which holds the types that are extended.

All the source files are located in "nuxt" too. Outside sites will use the
dist (distribution) files that are generated when you create a new version
and commit those files.

// TODO automate the distribution on new commits of the source files.

# Development

While your site is linked to this package you can use the update command to
update your distribution files and therefore reload your site by:

```
npm run update
```

# Nuxt layer

Sites on Nuxt 4 can use the components straight from the source as a Nuxt layer, without the `dist/` build. In the site's `nuxt.config.js`, replace the `["shared-components", { … }]` entry in `modules` with:

```js
extends: [process.env.SHARED_COMPONENTS_LAYER || "shared-components/layer"],
sharedComponents: {
  theme: "gk",
  requireEventDetailPage: true,
  turnstile: false,
},
```

The options are the same as the module's. The layer registers the same components, pages, layouts, composables and plugin as the module and compiles the global styles for the site's theme when the site builds. The site needs no Sass setup of its own; `sass` comes with this package.

Files from this package are imported through the `#shared-components` alias, which points at the `nuxt/` folder, for example `#shared-components/src/assets/fonts/miriam-libre-v13-latin-700.woff2?url` or `#shared-components/utils/cloudinary.js`.

To develop against a local checkout, run `npm ci` in its `nuxt/` folder once, then start the site with the path to the checkout's `layer/` folder:

```
SHARED_COMPONENTS_LAYER=../c4a8-web-shared-components/layer npm run dev
```

Changes to components then show up in the site through hot reload, without `npm run update`.

Until every site uses the layer, `dist/` stays: run `npm run update` and commit `dist/` as before.

# New Patch // New Version

To force the sites that consume this nuxt module to update and use your changed
code, you need to create a new patch or version otherwise you don't have consistent
updates.

You can do this by running:

```
npm run patch
```

or

```
npm run new-version
```

# Adding a New Language

Follow the agent contract in [contracts/add-language.md](contracts/add-language.md). It
covers the translation catalogs, the `onlyLanguage*` cross-keys, the conclusion-word
selectors in `_richtext.scss`, and regenerating `dist/`.
