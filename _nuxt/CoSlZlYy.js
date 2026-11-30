import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./BIt71SjC.js";import{n as r,t as i}from"./fc697Jwm.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),r(),a={title:`Components/Header`,component:t,parameters:{layout:`fullscreen`},decorators:[(e,t)=>({components:{story:e},setup(){return{args:t.args}},template:`
        <story />
        <div v-if="args.onSurface" style="height: 200vh;background-color: var(--color-gk-yellow);opacity: 1;" class="dummy-content is--dark"></div>
        <div v-else style="height: 200vh;" class="dummy-content is--dark"></div>
      `})]},o={args:{home:i.home,navigation:[...i.navigation,{name:`lorem-ipsum-extra`,languages:{de:{title:`Lorem Ipsum`,url:`javascript:void(0);`},en:{title:`Lorem Ipsum`,url:`javascript:void(0);`},es:{title:`Lorem Ipsum`,url:`javascript:void(0);`}}}]}},s={args:{home:i.home,navigation:i.navigation,light:!0,blendMode:!0,bgColor:`var(--color-gk-dark-blue)`}},c={args:{home:i.home,navigation:i.navigation,lang:`en`}},l={args:{home:i.home,navigation:i.navigation,lang:`es`}},u={home:i.home,navigation:i.navigation,lang:`en`,product:!0,button:{text:`Start now`,href:`/start-now/`,skin:`primary is-cutoff`},home:{name:`home`,imgLight:`/products/scepman/scepman-logo-all-white.svg`,img:`/products/scepman/scepman-logo-rgb.svg`,languages:{en:{title:`Home EN`,url:``,alt:`alt text EN`},es:{title:`Home ES`,url:``,alt:`alt text ES`}}},navigation:[{name:`home`,languages:{de:{title:`Home`,url:``},en:{title:`Home EN`,url:``},es:{title:`Inicio ES`,url:``}}},{name:`pricing`,languages:{en:{title:`Pricing EN`,url:`/iframe.html`},es:{title:`Precios ES`,url:`/iframe.html`}}},{name:`partner`,languages:{en:{title:`Partner EN`,url:``},es:{title:`Socios ES`,url:``}}},{name:`docs`,languages:{en:{title:`Docs`,url:`https://docs.radiusaas.com/`,target:`_blank`},es:{title:`Docs`,url:`https://docs.radiusaas.com/`,target:`_blank`}}}],showSecondaryNavigation:!0,theme:`radiusaas`},d={args:{...u,onSurface:!0}},f={args:{...u}},p={args:{...u,lang:`en`}},m={args:{...u,lang:`es`}},h=[`Precios`,`Partners`,`Support Hub`,`Eventos`,`Acerca de nosotros`].map((e,t)=>{let n=e===`Support Hub`;return{name:`terraprovider-${t}`,languages:{es:{title:e,...n?{}:{url:``}}},...n?{children:[`Documentacion`,`Descargas`,`Contacto`].map(e=>({name:`terraprovider-${t}-${e.toLowerCase()}`,languages:{es:{title:e,url:``}}}))}:{}}}),g={args:{lang:`es`,product:!0,theme:`terraprovider`,collapse:22,showSecondaryNavigation:!0,button:{text:`Prueba gratuita`,href:`/trial/`,skin:`primary is-cutoff`,external:!0},home:{name:`home`,imgLight:`/products/terraprovider/logo-terraprovider-white.svg`,img:`/products/terraprovider/logo-terraprovider.svg`,languages:{es:{title:`Home`,url:``,alt:`TerraProvider Logo`}}},navigation:h}},_={args:{home:i.home,navigation:i.navigation,lang:`en`,product:!0,button:{text:`Start now`,href:`/start-now/`,skin:`primary is-cutoff`},home:{name:`home`,imgLight:`/products/scepman/scepman-logo-all-white.svg`,img:`/products/terraprovider/logo-terraprovider.svg`,languages:{en:{title:`Home EN`,url:``,alt:`alt text EN`}}},navigation:[{name:`home`,languages:{de:{title:`Home`,url:``},en:{title:`Home EN`,url:``}}},{name:`pricing`,languages:{en:{title:`Pricing EN`,url:`/iframe.html`}}},{name:`partner`,languages:{en:{title:`Partner EN`,url:``}}},{name:`docs`,languages:{en:{title:`Docs`,url:`https://docs.radiusaas.com/`,target:`_blank`}}}],showSecondaryNavigation:!0,theme:`radiusaas`}},v={args:{light:!0,...u,onSurface:!0}},y={args:{light:!0,blendMode:!0,...u}},b={args:{home:i.home,navigation:i.navigation,lang:`en`,search:!0}},x=[`Header`,`HeaderLight`,`HeaderEN`,`HeaderES`,`HeaderProductOnSurface`,`HeaderProduct`,`HeaderProductEN`,`HeaderProductES`,`HeaderProductTerraProviderES`,`HeaderProduct2`,`HeaderProductLight`,`HeaderProductLightBlendMode`,`HeaderSearch`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    home: HeaderData.home,
    navigation: [...HeaderData.navigation, {
      name: 'lorem-ipsum-extra',
      languages: {
        de: {
          title: 'Lorem Ipsum',
          url: 'javascript:void(0);'
        },
        en: {
          title: 'Lorem Ipsum',
          url: 'javascript:void(0);'
        },
        es: {
          title: 'Lorem Ipsum',
          url: 'javascript:void(0);'
        }
      }
    }]
    // lang: 'de', // should be default
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    home: HeaderData.home,
    navigation: HeaderData.navigation,
    light: true,
    blendMode: true,
    bgColor: 'var(--color-gk-dark-blue)'
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    home: HeaderData.home,
    navigation: HeaderData.navigation,
    lang: 'en'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    home: HeaderData.home,
    navigation: HeaderData.navigation,
    lang: 'es'
  }
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...productArgs,
    onSurface: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...productArgs
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...productArgs,
    lang: 'en'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...productArgs,
    lang: 'es'
  }
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    lang: 'es',
    product: true,
    theme: 'terraprovider',
    collapse: 22,
    showSecondaryNavigation: true,
    button: {
      text: 'Prueba gratuita',
      href: '/trial/',
      skin: 'primary is-cutoff',
      external: true
    },
    home: {
      name: 'home',
      imgLight: '/products/terraprovider/logo-terraprovider-white.svg',
      img: '/products/terraprovider/logo-terraprovider.svg',
      languages: {
        es: {
          title: 'Home',
          url: '',
          alt: 'TerraProvider Logo'
        }
      }
    },
    navigation: terraProviderNav
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    home: HeaderData.home,
    navigation: HeaderData.navigation,
    lang: 'en',
    product: true,
    button: {
      text: 'Start now',
      href: '/start-now/',
      skin: 'primary is-cutoff'
    },
    home: {
      name: 'home',
      imgLight: '/products/scepman/scepman-logo-all-white.svg',
      img: '/products/terraprovider/logo-terraprovider.svg',
      languages: {
        en: {
          title: 'Home EN',
          url: '',
          alt: 'alt text EN'
        }
      }
    },
    navigation: [{
      name: 'home',
      languages: {
        de: {
          title: 'Home',
          url: ''
        },
        en: {
          title: 'Home EN',
          url: ''
        }
      }
    }, {
      name: 'pricing',
      languages: {
        en: {
          title: 'Pricing EN',
          url: '/iframe.html'
        }
      }
    }, {
      name: 'partner',
      languages: {
        en: {
          title: 'Partner EN',
          url: ''
        }
      }
    }, {
      name: 'docs',
      languages: {
        en: {
          title: 'Docs',
          url: 'https://docs.radiusaas.com/',
          target: '_blank'
        }
      }
    }],
    showSecondaryNavigation: true,
    theme: 'radiusaas'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    light: true,
    ...productArgs,
    onSurface: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    light: true,
    blendMode: true,
    ...productArgs
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    home: HeaderData.home,
    navigation: HeaderData.navigation,
    lang: 'en',
    search: true
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{o as Header,c as HeaderEN,l as HeaderES,s as HeaderLight,f as HeaderProduct,_ as HeaderProduct2,p as HeaderProductEN,m as HeaderProductES,v as HeaderProductLight,y as HeaderProductLightBlendMode,d as HeaderProductOnSurface,g as HeaderProductTerraProviderES,b as HeaderSearch,x as __namedExportsOrder,a as default};