import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,S as i,kt as a,t as o,y as s}from"./CTyid2q9.js";import{a as c,i as l}from"./CKi82ntb.js";import{n as u,t as d}from"./BfhHjGfN.js";import{n as f,t as p}from"./CExkpjFk.js";import{n as m,t as h}from"./De7Zae7h.js";import{n as g,t as _}from"./I64YNqm0.js";import{n as v,t as y}from"./RD4XFEXp.js";function b(e,o,c,l,u,f){let h=d,g=v,_=m,y=p;return r(),i(`div`,{class:n(f.classList),onClick:o[0]||=(...e)=>f.handleClick&&f.handleClick(...e),ref:`root`},[s(`div`,S,[s(`div`,C,[s(`div`,w,[s(`span`,T,a(c.overline),1),t(h,{text:c.headline,level:`h2`,classes:f.headlineClassesWithDefault,utilityAnimationStep:1},null,8,[`text`,`classes`]),s(`div`,E,[t(g,{id:c.id,thumb:c.thumb,alt:c.alt,preset:c.preset},null,8,[`id`,`thumb`,`alt`,`preset`])]),s(`div`,D,[t(_,{img:c.logo,cloudinary:!0,alt:c.logoAlt},null,8,[`img`,`alt`])]),s(`div`,O,a(f.computedText),1),s(`div`,k,[t(y,{text:c.ctaText,href:c.ctaHref,link:c.link,target:c.target,type:c.type,width:`w-100 w-md-auto`,external:c.ctaExternal},null,8,[`text`,`href`,`link`,`target`,`type`,`external`])])])])])],2)}var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{u(),y(),h(),f(),g(),o(),c(),x={tagName:`teaser`,props:{ctaText:String,ctaHref:String,type:String,link:String,target:String,ctaExternal:String,thumb:String,alt:String,id:String,headline:String,headlineClasses:String,overline:String,logo:String,logoAlt:String,text:String,textHtml:{type:Boolean,default:!1},preset:{type:String,default:`teaser`},spacing:String},computed:{classList(){return[`teaser`,`utility-animation`,this.logo?``:`teaser--no-img`,this.spacing,this.id?`teaser--has-video`:`hover__parent`]},computedText(){return!this.textHtml&&this.text?this.text.replace(/<[^>]*>/g,``):this.text},headlineClassesWithDefault(){return(this.headlineClasses||``)+` teaser__headline fade-in-bottom`}},mounted(){this.$refs.root&&_.init([this.$refs.root])},methods:{handleClick(){if(!this.id){let e=this.$el.querySelector(`.teaser__cta a`);e&&e.click()}}}},S={class:`container`},C={class:`row`},w={class:`teaser__row col`},T={class:`teaser__overline fade-in-bottom`,"data-utility-animation-step":`1`},E={class:`teaser__video-wrapper fade-in-bottom`,"data-utility-animation-step":`1`},D={class:`teaser__logo fade-in-bottom`,"data-utility-animation-step":`1`},O={class:`teaser__text font-size-2 fade-in-bottom`,"data-utility-animation-step":`1`},k={class:`teaser__cta fade-in-bottom`,"data-utility-animation-step":`1`},A=Object.assign(l(x,[[`render`,b]]),{__name:`Teaser`}),x.__docgenInfo=Object.assign({displayName:x.name??x.__name},{exportName:`default`,displayName:`teaser`,description:``,tags:{},props:[{name:`ctaText`,type:{name:`string`}},{name:`ctaHref`,type:{name:`string`}},{name:`type`,type:{name:`string`}},{name:`link`,type:{name:`string`}},{name:`target`,type:{name:`string`}},{name:`ctaExternal`,type:{name:`string`}},{name:`thumb`,type:{name:`string`}},{name:`alt`,type:{name:`string`}},{name:`id`,type:{name:`string`}},{name:`headline`,type:{name:`string`}},{name:`headlineClasses`,type:{name:`string`}},{name:`overline`,type:{name:`string`}},{name:`logo`,type:{name:`string`}},{name:`logoAlt`,type:{name:`string`}},{name:`text`,type:{name:`string`}},{name:`textHtml`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`preset`,type:{name:`string`},defaultValue:{func:!1,value:`'teaser'`}},{name:`spacing`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/teaser.vue`]})})))()}var M,N,P,F,I;function L(){return(L=e((()=>{j(),M={title:`Components/Teaser`,component:A},N={args:{ctaText:`Case Study ansehen`,ctaHref:``,type:`button`,target:`_blank`,thumb:`shared-components/teaser-dekra.png`,alt:`Video Casestudy Uniper`,id:`ThxpyUOz2R8`,headline:`Azure @ DEKRA`,overline:`Zufriedene Kunden`,logo:`h_40,w_140/shared-components/teaser-dekra-logo.png`,logoAlt:`alt logo`,text:`Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`}},P={args:{ctaText:`Case Study ansehen`,ctaHref:``,type:`button`,target:`_blank`,thumb:`shared-components/teaser-dekra.png`,alt:`Video Casestudy Uniper`,headline:`Azure @ DEKRA`,overline:`Zufriedene Kunden`,logo:`h_40,w_140/shared-components/teaser-dekra-logo.png`,logoAlt:`alt logo`,text:`Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`}},F={args:{ctaText:`Case Study ansehen`,ctaHref:``,type:`button`,target:`_blank`,thumb:`shared-components/teaser-dekra.png`,alt:`Video Casestudy Uniper`,id:`ThxpyUOz2R8`,headline:`Azure @ DEKRA`,headlineClasses:`h3-font-size`,overline:`Zufriedene Kunden`,logo:`h_40,w_140/shared-components/teaser-dekra-logo.png`,logoAlt:`alt logo`,text:`Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`}},I=[`Teaser`,`TeaserNoVideo`,`Headline`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ctaText: 'Case Study ansehen',
    ctaHref: '',
    type: 'button',
    target: '_blank',
    thumb: 'shared-components/teaser-dekra.png',
    alt: 'Video Casestudy Uniper',
    id: 'ThxpyUOz2R8',
    headline: 'Azure @ DEKRA',
    overline: 'Zufriedene Kunden',
    logo: 'h_40,w_140/shared-components/teaser-dekra-logo.png',
    logoAlt: 'alt logo',
    text: 'Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ctaText: 'Case Study ansehen',
    ctaHref: '',
    type: 'button',
    target: '_blank',
    thumb: 'shared-components/teaser-dekra.png',
    alt: 'Video Casestudy Uniper',
    headline: 'Azure @ DEKRA',
    overline: 'Zufriedene Kunden',
    logo: 'h_40,w_140/shared-components/teaser-dekra-logo.png',
    logoAlt: 'alt logo',
    text: 'Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ctaText: 'Case Study ansehen',
    ctaHref: '',
    type: 'button',
    target: '_blank',
    thumb: 'shared-components/teaser-dekra.png',
    alt: 'Video Casestudy Uniper',
    id: 'ThxpyUOz2R8',
    headline: 'Azure @ DEKRA',
    headlineClasses: 'h3-font-size',
    overline: 'Zufriedene Kunden',
    logo: 'h_40,w_140/shared-components/teaser-dekra-logo.png',
    logoAlt: 'alt logo',
    text: 'Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)'
  }
}`,...F.parameters?.docs?.source}}}})))()}L();export{F as Headline,N as Teaser,P as TeaserNoVideo,I as __namedExportsOrder,M as default};