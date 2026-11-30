import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,b as s,f as c,kt as l,t as u,x as d,y as f}from"./CTyid2q9.js";import{n as p,t as m}from"./BlktTywD.js";import{a as h,i as g}from"./WPb48VvK.js";import{n as _,t as v}from"./DmyY8sPi.js";import{n as y,t as b}from"./CTDWygsQ.js";import{n as x,t as S}from"./XL019wpU.js";import{n as C,t as w}from"./CJGVCRlH.js";import{n as T,t as E}from"./I64YNqm0.js";function D(e,n,i,s,c,l){let u=C;return r(),o(`div`,{class:`img-filter vue-component`,style:a(l.svgFilter)},[t(u,{img:i.img,alt:i.alt,cloudinary:l.cloudinaryValue,lazy:i.lazy},null,8,[`img`,`alt`,`cloudinary`,`lazy`])],4)}var O,k;function A(){return(A=e((()=>{w(),p(),u(),h(),O={tagName:`img-filter`,props:{img:String,alt:String,cloudinary:{default:null},lazy:Boolean,classes:String,color:String},computed:{cloudinaryValue(){return m.isTrue(this.cloudinary)},colorValue(){return this.color?this.color:`#000520`},svgFilter(){let e=parseFloat((m.red(this.colorValue)/255).toFixed(5)),t=parseFloat((m.green(this.colorValue)/255).toFixed(5)),n=parseFloat((m.blue(this.colorValue)/255).toFixed(5)),r=100*(Math.max(e,t,n)+Math.min(e,t,n))/2+`%`,i=`img-to-color`;return`
        filter: saturate(0%) brightness(0%) invert(${r}) opacity(1);
        filter: url('data:image/svg+xml;utf8,\
<svg xmlns="http://www.w3.org/2000/svg">\
          <filter id="${i}" color-interpolation-filters="sRGB">\
            <feColorMatrix type="matrix" values="\
              0 0 0 0 ${e}\
              0 0 0 0 ${t}\
              0 0 0 0 ${n}\
              0 0 0 1 0\
            "/>\
          </filter>\
        </svg>
\ #${i}')
      `}}},k=Object.assign(g(O,[[`render`,D],[`__scopeId`,`data-v-e7d89a68`]]),{__name:`ImgFilter`}),O.__docgenInfo=Object.assign({displayName:O.name??O.__name},{exportName:`default`,displayName:`img-filter`,description:``,tags:{},props:[{name:`img`,type:{name:`string`}},{name:`alt`,type:{name:`string`}},{name:`cloudinary`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`lazy`,type:{name:`boolean`}},{name:`classes`,type:{name:`string`}},{name:`color`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/img-filter.vue`]})})))()}function j(e,u,p,m,h,g){let _=v,y=k,x=C,w=S,T=b;return r(),o(`div`,{ref:`root`,class:n([`step-list utility-animation`,[p.sticky?`is-sticky-scroller`:``,p.variant?`step-list--`+p.variant:``]]),style:a(p.variant?null:{"--step-list-background":p.background,"--step-list-color":p.color})},[f(`div`,N,[p.headline?(r(),o(`div`,P,[f(`div`,{class:n([`col`,p.variant?``:`col-lg-8`])},[t(_,{text:p.headline.text,level:p.headline.level,classes:p.headline.classes+` step-list__headline`},null,8,[`text`,`level`,`classes`]),f(`div`,F,l(p.subline),1)],2)])):d(``,!0),f(`div`,I,[f(`div`,L,[f(`ul`,R,[(r(!0),o(c,null,i(p.list,(e,i)=>(r(),o(c,{key:i},[f(`li`,{class:`step-list__list-element font-size-2 fade-in-bottom`,"data-utility-animation-step":`1`,style:a(`--utility-animation-index: ${i+1};
                color: ${p.accentColor}`)},[f(`div`,z,[f(`div`,{class:n([`step-list__counter`,[e.step||e.img?`step-list__counter--manual`:``,e.overlapping?`step-list__counter--overlapping`:``]]),"data-content":e.step||(e.img?``:i+1)},[e.img?(r(),o(`div`,V,[e.tint?(r(),s(y,{key:0,img:e.img,cloudinary:e.cloudinary,alt:e.alt},null,8,[`img`,`cloudinary`,`alt`])):(r(),s(x,{key:1,src:e.img,alt:e.alt},null,8,[`src`,`alt`]))])):d(``,!0)],10,B),f(`div`,H,l(e.title),1)]),f(`div`,{class:n([`step-list__content font-size-1`,p.variant?``:`light`])},[f(`div`,U,l(e.title),1),f(`div`,{innerHTML:e.content},null,8,W),e.ctaText?(r(),s(w,{key:0,text:e.ctaText,href:e.ctaHref,link:e.link,target:e.target,type:e.type},null,8,[`text`,`href`,`link`,`target`,`type`])):d(``,!0)],2)],4),i<p.list.length-1?(r(),o(`li`,{key:0,class:`step-list__icon fade-in-bottom`,"data-utility-animation-step":`1`,style:a(`--utility-animation-index: ${i+2}`)},[t(T,{icon:`arrow-narrow`,color:p.accentColor||`var(--color-step-list-highlight)`},null,8,[`color`])],4)):d(``,!0)],64))),128))])])])])],6)}var M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{_(),A(),w(),x(),y(),T(),u(),h(),M={tagName:`step-list`,props:{background:{type:String,default:`var(--color-primary-accent)`},color:{type:String,default:`var(--color-copy-light)`},accentColor:String,accentLightText:{type:Boolean,default:!1},headline:{type:Object,default:null},subline:{type:String,default:``},list:{type:Array,required:!0},variant:{type:String,default:null},sticky:{type:Boolean,default:!1}},mounted(){this.$refs.root&&(E.init([this.$refs.root]),this.accentColor&&this.$refs.root.style.setProperty(`--color-step-list-highlight`,this.accentColor),this.$refs.root.style.setProperty(`--color-step-list-highlight-copy`,this.accentLightText?`var(--color-copy-light)`:`var(--color-step-list-override-copy, var(--color-copy))`))},methods:{animationIndex(e,t=!1){return e*2+(t?2:1)}}},N={class:`container`},P={key:0,class:`step-list__header row fade-in-bottom`,"data-utility-animation-step":`1`},F={class:`step-list__subline font-size-2`},I={class:`row`},L={class:`col-lg-12`},R={class:`step-list__list`},z={class:`step-list__head`},B=[`data-content`],V={key:0,class:`step-list__counter-icon`},H={class:`step-list__title step-list__title--no-small`},U={class:`step-list__title step-list__title--no-default`},W=[`innerHTML`],G=Object.assign(g(M,[[`render`,j]]),{__name:`StepList`}),M.__docgenInfo=Object.assign({displayName:M.name??M.__name},{exportName:`default`,displayName:`step-list`,description:``,tags:{},props:[{name:`background`,type:{name:`string`},defaultValue:{func:!1,value:`'var(--color-primary-accent)'`}},{name:`color`,type:{name:`string`},defaultValue:{func:!1,value:`'var(--color-copy-light)'`}},{name:`accentColor`,type:{name:`string`}},{name:`accentLightText`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`headline`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`subline`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`list`,type:{name:`array`},required:!0},{name:`variant`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`sticky`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/step-list.vue`]})})))()}var q,J,Y,X,Z,Q;function $(){return($=e((()=>{K(),q={title:`Components/Step List`,component:G},J={args:{headline:{text:`Unser Bewerbungsprozess`,level:`h3`},subline:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.`,list:[{title:`Lorem ipsum dolor`,content:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie`},{title:`Sit amet, consectet`,content:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.`},{title:`Lorem ipsum dolor sit`,content:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie`}]}},Y={args:{accentColor:`var(--color-gk-mid-blue)`,accentLightText:!0,background:`var(--color-gk-white)`,color:`var(--color-black)`,headline:{text:`Unser Bewerbungsprozess`,level:`h3`},subline:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.`,list:[{title:`Lorem ipsum dolor`,content:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie`},{title:`Sit amet, consectet`,content:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.`},{title:`Lorem ipsum dolor sit`,content:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie`}]}},X={args:{variant:`small`,headline:{text:`Experiencing & Pilot Package`,level:`h2`},list:[{title:`Envisioning & Experience Workshop`,content:`<ul class="dashed"> <li>AVD Architektur</li> <li>Roadmap Implementierung</li> <li>Lizenzierung</li> <li>Bewertung Benutzer & Apps (limitiert auf 3-5 Apps)</li> <li>Prod. Anforderungen & Governance</li> <li>Überprüfung des aktuellen Azure Footprint</li> <li><strong><span class="highlight-yellow">Konzept Po</span>werPoint</strong></li> </ul>`},{title:`Pilot Implementaion`,content:`<ul class="dashed"> <li>Pilot AVD Implementierung</li> <li>Manuelle Einrichtung eines Multisession Images mit 3 Geschäftsanwendungen</li> <li>Setup auf Basis von Best Practices für AVD Security & Networking</li> <li>Standard AVD Policies (GPOs)</li> <li>Automatische AVD Herunterskalierung</li> <li><strong>Ideal zum Te<span class="highlight-yellow">sten von Erfahrun</span>gen und Leistungen</strong></li> </ul>`},{step:99,title:`Roadmap to Production`,content:`<ul class="dashed"> <li><strong>Ro<span class="highlight-yellow">admap zum produktiven</span> Einsatz</strong></li> <li>Präsentation der Pilot- und Testergebnisse</li> <li>Überprüfung zusätzlicher Geschäftsanwendungen</li> <li>Prozess Diskussion zu:</li> <ul class="dashed"> <li>Updates (OS & Apps)</li> <li>Monitoring</li> <li>Printing</li> </ul> </ul>`}]}},Z={args:{variant:`small`,list:[{img:`assets/svg/icons/icon-hand.svg`,tint:!0,alt:`lorem ipsum dolor sit amet, consectetur adipis`,title:`Anmelden`,content:`10. - 12.11.2021`,ctaText:`Jetzt registrieren`,ctaHref:`https://www.eventbrite.de/e/138562252427`,link:!0},{img:`assets/svg/icons/icon-consulting-services.svg`,alt:`lorem ipsum dolor sit amet, consectetur adipis`,title:`Wo`,content:`Remote per Teams Meeting`},{img:`assets/svg/icons/phone-mail.svg`,tint:!0,alt:`lorem ipsum dolor sit amet, consectetur adipis`,title:`Gebühr`,content:`1300,00 € pro Teilnehmer<br/>(200,00 € Discount bei laufenden Projekten oder ab zwei Teilnehmern eines Unternehmens)`},{img:`assets/svg/icons/icon-checklist-write.svg`,overlapping:!0,alt:`lorem ipsum dolor sit amet, consectetur adipis`,title:`Zielgruppe`,content:`Windows Client Architekten, Cloud Architekten, SCCM Spezialisten`}]}},Q=[`Default`,`CustomAccentColor`,`Small`,`SmallWithIcons`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    headline: {
      text: 'Unser Bewerbungsprozess',
      level: 'h3'
    },
    subline: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.',
    list: [{
      title: 'Lorem ipsum dolor',
      content: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie'
    }, {
      title: 'Sit amet, consectet',
      content: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.'
    }, {
      title: 'Lorem ipsum dolor sit',
      content: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie'
    }]
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    accentColor: 'var(--color-gk-mid-blue)',
    accentLightText: true,
    background: 'var(--color-gk-white)',
    color: 'var(--color-black)',
    headline: {
      text: 'Unser Bewerbungsprozess',
      level: 'h3'
    },
    subline: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.',
    list: [{
      title: 'Lorem ipsum dolor',
      content: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie'
    }, {
      title: 'Sit amet, consectet',
      content: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans.'
    }, {
      title: 'Lorem ipsum dolor sit',
      content: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen sie'
    }]
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'small',
    headline: {
      text: 'Experiencing & Pilot Package',
      level: 'h2'
    },
    list: [{
      title: 'Envisioning & Experience Workshop',
      content: '<ul class="dashed"> <li>AVD Architektur</li> <li>Roadmap Implementierung</li> <li>Lizenzierung</li> <li>Bewertung Benutzer & Apps (limitiert auf 3-5 Apps)</li> <li>Prod. Anforderungen & Governance</li> <li>Überprüfung des aktuellen Azure Footprint</li> <li><strong><span class="highlight-yellow">Konzept Po</span>werPoint</strong></li> </ul>'
    }, {
      title: 'Pilot Implementaion',
      content: '<ul class="dashed"> <li>Pilot AVD Implementierung</li> <li>Manuelle Einrichtung eines Multisession Images mit 3 Geschäftsanwendungen</li> <li>Setup auf Basis von Best Practices für AVD Security & Networking</li> <li>Standard AVD Policies (GPOs)</li> <li>Automatische AVD Herunterskalierung</li> <li><strong>Ideal zum Te<span class="highlight-yellow">sten von Erfahrun</span>gen und Leistungen</strong></li> </ul>'
    }, {
      step: 99,
      title: 'Roadmap to Production',
      content: '<ul class="dashed"> <li><strong>Ro<span class="highlight-yellow">admap zum produktiven</span> Einsatz</strong></li> <li>Präsentation der Pilot- und Testergebnisse</li> <li>Überprüfung zusätzlicher Geschäftsanwendungen</li> <li>Prozess Diskussion zu:</li> <ul class="dashed"> <li>Updates (OS & Apps)</li> <li>Monitoring</li> <li>Printing</li> </ul> </ul>'
    }]
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'small',
    list: [{
      img: 'assets/svg/icons/icon-hand.svg',
      tint: true,
      alt: 'lorem ipsum dolor sit amet, consectetur adipis',
      title: 'Anmelden',
      content: '10. - 12.11.2021',
      ctaText: 'Jetzt registrieren',
      ctaHref: 'https://www.eventbrite.de/e/138562252427',
      link: true
    }, {
      img: 'assets/svg/icons/icon-consulting-services.svg',
      alt: 'lorem ipsum dolor sit amet, consectetur adipis',
      title: 'Wo',
      content: 'Remote per Teams Meeting'
    }, {
      img: 'assets/svg/icons/phone-mail.svg',
      tint: true,
      alt: 'lorem ipsum dolor sit amet, consectetur adipis',
      title: 'Gebühr',
      content: '1300,00 € pro Teilnehmer<br/>(200,00 € Discount bei laufenden Projekten oder ab zwei Teilnehmern eines Unternehmens)'
    }, {
      img: 'assets/svg/icons/icon-checklist-write.svg',
      overlapping: true,
      alt: 'lorem ipsum dolor sit amet, consectetur adipis',
      title: 'Zielgruppe',
      content: 'Windows Client Architekten, Cloud Architekten, SCCM Spezialisten'
    }]
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as CustomAccentColor,J as Default,X as Small,Z as SmallWithIcons,Q as __namedExportsOrder,q as default};