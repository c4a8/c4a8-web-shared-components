import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,Z as s,b as c,f as l,rt as u,t as d,x as f,y as p}from"./CTyid2q9.js";import{n as m,t as h}from"./BlktTywD.js";import{a as g,i as _}from"./CKi82ntb.js";import{n as v,t as y}from"./De7Zae7h.js";import{n as b,t as x}from"./BBfASwSj.js";import{n as S,t as C}from"./I64YNqm0.js";import{n as w,t as T}from"./Cnl3Z_Vc.js";function E(e,d,f,p,m,h){let g=v;return r(!0),o(l,null,i(f.list,(e,i)=>(r(),c(s(h.getItemComponent(e)),{href:e.url,target:`_blank`,rel:`noopener`,class:n([`logo-list__item justify-content-center align-items-center fade-in-bottom`,{"py-8 px-4 mb-3":!f.isOverlapping,"logo-list--clone":f.isClone}]),title:e.title,"data-utility-animation-step":`1`,style:a(h.getDelay(i)),key:i},{default:u(()=>[t(g,{img:e.img,alt:e.alt,preset:`logoList`,cloudinary:!0,lazy:!0},null,8,[`img`,`alt`])]),_:2},1032,[`href`,`class`,`title`,`style`]))),128)}var D,O;function k(){return(k=e((()=>{y(),d(),g(),D={tagName:`logo-list-items`,computed:{},methods:{getItemComponent(e){return e?.url?`a`:`span`},getDelay(e){let t=this.getIndex(e);return`--utility-animation-delay: ${`${t*(t>0?100:0)}ms`};`},getIndex(e){return this.isClone?this.list.length+e:e}},props:{list:Array,isOverlapping:Boolean,isClone:Boolean}},O=Object.assign(_(D,[[`render`,E]]),{__name:`LogoListItems`}),D.__docgenInfo=Object.assign({displayName:D.name??D.__name},{exportName:`default`,displayName:`logo-list-items`,description:``,tags:{},props:[{name:`list`,type:{name:`array`}},{name:`isOverlapping`,type:{name:`boolean`}},{name:`isClone`,type:{name:`boolean`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/logo-list-items.vue`]})})))()}function A(e,i,s,l,d,m){let h=O,g=b;return r(),o(`div`,{class:n(m.classList),style:a(m.styles),ref:`root`},[p(`div`,M,[t(g,{classes:`logo-list__scroller`,"hide-container":!m.isOverlapping,"hide-container-class":!0},{default:u(()=>[p(`div`,{class:n([`logo-list__col col d-flex`,{"flex-wrap":!m.isOverlapping}])},[t(h,{list:s.list,"is-overlapping":m.isOverlapping},null,8,[`list`,`is-overlapping`]),m.isOverlapping?(r(),c(h,{key:0,list:s.list,"is-clone":`true`,"is-overlapping":m.isOverlapping},null,8,[`list`,`is-overlapping`])):f(``,!0)],2)]),_:1},8,[`hide-container`])])],6)}var j,M,N;function P(){return(P=e((()=>{k(),x(),w(),S(),m(),d(),g(),j={tagName:`logo-list`,mounted(){this.$refs.root&&(this.sticky&&T.init([this.$refs.root]),C.init([this.$refs.root]))},computed:{defaultSpacing(){},classList(){return[`logo-list container utility-animation vue-component`,this.aspectRatio?`logo-list--aspect-ratio`:``,this.sticky?`is-sticky-scroller`:``,this.spacing?this.spacing:`py-4`,this.isOverlapping?`logo-list--is-overlapping`:``]},isOverlapping(){return h.isTrue(this.overlapping)},columnsValue(){let e=parseInt(this.columns);return`--column-width: calc(${100/(Number.isNaN(e)?4:e)}% - 3px)`},aspectRatioValue(){if(!this.aspectRatio)return``;let e=this.aspectRatio.split(`/`);return e.length==2?`--aspect-ratio-width: ${e[0]}; --aspect-ratio-height: ${e[1]}`:``},styles(){return[this.columnsValue,this.aspectRatioValue,this.bgColor?`--logo-list-background: ${this.bgColor}`:``].join(`; `)}},props:{list:Array,sticky:{default:!1},spacing:String,columns:Number,aspectRatio:{default:!1},overlapping:{default:!1},bgColor:String}},M={class:`logo-list__row row`},N=Object.assign(_(j,[[`render`,A]]),{__name:`LogoList`}),j.__docgenInfo=Object.assign({displayName:j.name??j.__name},{exportName:`default`,displayName:`logo-list`,description:``,tags:{},props:[{name:`list`,type:{name:`array`}},{name:`sticky`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`spacing`,type:{name:`string`}},{name:`columns`,type:{name:`number`}},{name:`aspectRatio`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`overlapping`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`bgColor`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/logo-list.vue`]})})))()}var F,I,L;function R(){return(R=e((()=>{P(),F={component:N,argTypes:{},title:`Components/LogoList`},I={args:{list:[{img:`/c_lpad,h_60,w_180/logos/cust-dbschenker.png`,alt:`DB Schenker`,url:`https://youtu.be/ABUieErMHLU`,title:`DB Schenker`},{img:`/c_lpad,h_60,w_180/logos/cust-dmgmori.png`,alt:`DMG MORI`,url:`https://de.dmgmori.com`,title:`DMG MORI`},{img:`/c_lpad,h_60,w_180/logos/cust-ewe-netz.png`,alt:`EWE`,url:`https://www.ewe-netz.de`,title:`EWE`},{img:`/c_lpad,h_60,w_180/logos/cust-enbw.png`,alt:`EnBW`,url:`https://www.enbw.com`,title:`EnBW`},{img:`/c_lpad,h_60,w_160/logos/cust-enpal.png`,alt:`Enpal`,url:`https://www.enpal.de`,title:`Enpal`},{img:`/c_lpad,h_120,w_180/logos/cust-fuchs.png`,alt:`Fuchs Schmierstoffe`,url:`https://youtu.be/U2ExmypuUvs`,title:`Fuchs Schmierstoffe`},{img:`/c_lpad,h_60,w_180/logos/cust-freudenberg.png`,alt:`Freudenberg`,url:`https://www.freudenberg.com`,title:`Freudenberg`},{img:`/c_lpad,h_60,w_160/logos/cust-haniel.png`,alt:`Haniel`,url:`https://youtu.be/hV97zDTlDko`,title:`Haniel`},{img:`/c_lpad,h_60,w_180/logos/cust-microsoft.png`,alt:`Microsoft`,url:`https://www.microsoft.com/en-us/microsoft-365/business?rtc=1`,title:`Microsoft`},{img:`/c_lpad,h_60,w_100/logos/cust-swb.png`,alt:`SWB`,url:`https://www.swb.de`,title:`SWB`},{img:`/c_lpad,h_100,w_180/logos/cust-uniper.png`,alt:`Uniper`,url:`https://youtu.be/ThxpyUOz2R8`,title:`Uniper`},{img:`/c_lpad,h_130,w_80/logos/cust-zwilling.png`,alt:`ZWILLING J.A. Henckels Deutschland GmbH`,url:`https://www.zwilling.com/de`,title:`ZWILLING J.A. Henckels Deutschland GmbH`}]}},L=[`LogoList`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    list: [{
      img: '/c_lpad,h_60,w_180/logos/cust-dbschenker.png',
      alt: 'DB Schenker',
      url: 'https://youtu.be/ABUieErMHLU',
      title: 'DB Schenker'
    }, {
      img: '/c_lpad,h_60,w_180/logos/cust-dmgmori.png',
      alt: 'DMG MORI',
      url: 'https://de.dmgmori.com',
      title: 'DMG MORI'
    }, {
      img: '/c_lpad,h_60,w_180/logos/cust-ewe-netz.png',
      alt: 'EWE',
      url: 'https://www.ewe-netz.de',
      title: 'EWE'
    }, {
      img: '/c_lpad,h_60,w_180/logos/cust-enbw.png',
      alt: 'EnBW',
      url: 'https://www.enbw.com',
      title: 'EnBW'
    }, {
      img: '/c_lpad,h_60,w_160/logos/cust-enpal.png',
      alt: 'Enpal',
      url: 'https://www.enpal.de',
      title: 'Enpal'
    }, {
      img: '/c_lpad,h_120,w_180/logos/cust-fuchs.png',
      alt: 'Fuchs Schmierstoffe',
      url: 'https://youtu.be/U2ExmypuUvs',
      title: 'Fuchs Schmierstoffe'
    }, {
      img: '/c_lpad,h_60,w_180/logos/cust-freudenberg.png',
      alt: 'Freudenberg',
      url: 'https://www.freudenberg.com',
      title: 'Freudenberg'
    }, {
      img: '/c_lpad,h_60,w_160/logos/cust-haniel.png',
      alt: 'Haniel',
      url: 'https://youtu.be/hV97zDTlDko',
      title: 'Haniel'
    }, {
      img: '/c_lpad,h_60,w_180/logos/cust-microsoft.png',
      alt: 'Microsoft',
      url: 'https://www.microsoft.com/en-us/microsoft-365/business?rtc=1',
      title: 'Microsoft'
    }, {
      img: '/c_lpad,h_60,w_100/logos/cust-swb.png',
      alt: 'SWB',
      url: 'https://www.swb.de',
      title: 'SWB'
    }, {
      img: '/c_lpad,h_100,w_180/logos/cust-uniper.png',
      alt: 'Uniper',
      url: 'https://youtu.be/ThxpyUOz2R8',
      title: 'Uniper'
    }, {
      img: '/c_lpad,h_130,w_80/logos/cust-zwilling.png',
      alt: 'ZWILLING J.A. Henckels Deutschland GmbH',
      url: 'https://www.zwilling.com/de',
      title: 'ZWILLING J.A. Henckels Deutschland GmbH'
    }]
  }
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as LogoList,L as __namedExportsOrder,F as default};