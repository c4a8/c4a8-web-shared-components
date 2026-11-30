const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DU2cTeFk.js","./BFgSvSV4.js","./B_0XZfqm.js"])))=>i.map(i=>d[i]);
import{a as e,n as t}from"./B_0XZfqm.js";import{n,t as r}from"./BPXotTSY.js";import{E as i,Et as a,G as o,J as s,L as c,Ot as l,S as u,X as d,b as f,f as p,kt as m,rt as h,t as g,x as _,y as v}from"./CTyid2q9.js";import{n as y,t as b}from"./BlktTywD.js";import{a as x,i as S}from"./Dz4LTGy-.js";import{n as C,t as w}from"./CG2fKszE.js";import{n as T,t as E}from"./C2co-SXy.js";import{i as D,n as O,r as k,t as A}from"./DH4YpMj0.js";import{n as j,t as M}from"./BqAcXdd-.js";function N(e,t,n,r,g,y){let b=w,x=d(`swiper-container`),S=j,C=O,T=E;return o(),u(`div`,{class:`video-slider`,style:l(y.style)},[i(x,c({class:`slider__swiper-containe`},g.options),{default:h(()=>[v(`div`,F,[v(`div`,I,[v(`div`,L,[v(`div`,R,[i(b,{text:n.headline?.text,level:n.headline?.level,classes:`video-slider__headline h2-font-size`},null,8,[`text`,`level`]),v(`div`,z,m(n.subline),1)]),v(`div`,B,[v(`div`,V,[(o(!0),u(p,null,s(n.tabs,(e,t)=>(o(),u(`div`,{key:t,onClick:e=>y.handleTabClick(t),class:a([`video-slider__tab`,{active:t===g.currentTabIndex}])},m(e.label),11,H))),128))])])])])])]),_:1},16),v(`div`,{class:`video-slider__max-width slick--no-offset`,ref:`max-width`,onClick:t[0]||=(...e)=>y.handleSliderClick&&y.handleSliderClick(...e)},[i(C,{options:g.options,"hide-background":!0,"hide-container":!0},{default:h(()=>[(o(!0),u(p,null,s(n.tabs,(e,t)=>(o(),u(`div`,{class:`video-slider__video-tab`,key:t},[i(S,{video:{...e.video,lightbox:!0},variant:`compact`,"no-animation":!0,onLightboxClicked:e=>y.handleVideoInnerEvent(t)},null,8,[`video`,`onLightboxClicked`])]))),128))]),_:1},8,[`options`]),v(`div`,U,[n.cta?(o(),f(T,c({key:0},n.cta,{onClick:y.handleCtaClick}),null,16,[`onClick`])):_(``,!0)])],512)],4)}var P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=t((()=>{C(),M(),A(),T(),y(),k(),g(),x(),n(),P={tagName:`video-slider`,data(){return{triggerButtonClick:!1,currentTabIndex:0,currentTab:null,slickElement:null,options:{centerMode:!0,infinite:!0,centerPadding:`20vw`,slidesToShow:1,responsive:[{breakpoint:576,settings:{centerPadding:`10vw`}}],prevArrow:``,nextArrow:``}}},computed:{tabCount(){return this.tabs.length},copyColor(){return this.color?this.color:`var(--color-copy)`},backgroundColor(){return this.bgColor?this.bgColor:`var(--color-gk-light-grey)`},style(){return`--color-video-slider-background: ${this.backgroundColor}; --color-video-slider-color: ${this.copyColor};`}},mounted(){this.swiperObserver=D(this.$el);let t=this.$refs[`max-width`]?.querySelector(`.js-slick-carousel`);t&&r(()=>import(`./DU2cTeFk.js`).then(t=>e(t.default)).then(e=>{this.slickElement=e.default(t),this.bindEvents()}),__vite__mapDeps([0,1,2]),import.meta.url)},beforeUnmount(){this.swiperObserver?.disconnect()},methods:{bindEvents(){this.slickElement.on(`afterChange`,this.handlePositionChange.bind(this))},handlePositionChange(e,t,n){this.currentTabIndex=t.currentSlide,this.triggerButtonClick&&(this.triggerButtonClick=!1,this.currentTab=t?.$slides[n],this.handleAfterChangeClick())},handleAfterChangeClick(){let e=this.currentTab?.querySelector(`.js-video-button`);e&&e.click()},handleCtaClick(e){e.preventDefault();let t=this.cta?.href;if(t){let e=document.querySelector(t);e&&b.scrollIntoView(e,!0)}},handleTabClick(e){this.slickElement.slick(`slickGoTo`,e),this.currentTabIndex=e},handleVideoInnerEvent(e){this.handleTabClick(e)},handleSliderClick(e){let t=e.target.closest(`.slick-slide`),n=t?.classList.contains(`slick-cloned`);if(!t||!n)return;let r=parseInt(t.dataset.slickIndex);this.handleTabClick(r),this.triggerButtonClick=!0}},props:{headline:{type:Object},subline:{type:String,required:!0},tabs:{type:Array,required:!0},cta:{type:Object}}},F={class:`video-slider__row row`},I={class:`video-slider__col col`},L={class:`video-slider__main`},R={class:`video-slider__header`},z={class:`video-slider__subline font-size-4 thin`},B={class:`video-slider__tabs-wrapper`},V={class:`video-slider__tabs d-flex`},H=[`onClick`],U={class:`video-slider__footer`},W=Object.assign(S(P,[[`render`,N]]),{__name:`VideoSlider`}),P.__docgenInfo=Object.assign({displayName:P.name??P.__name},{exportName:`default`,displayName:`video-slider`,description:``,tags:{},props:[{name:`headline`,type:{name:`object`}},{name:`subline`,type:{name:`string`},required:!0},{name:`tabs`,type:{name:`array`},required:!0},{name:`cta`,type:{name:`object`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/video-slider.vue`]})})))()}var K,q,J;function Y(){return(Y=t((()=>{G(),K={component:W,argTypes:{},title:`Components/Video Slider`},q={args:{headline:{text:`Unsere Workaholics-Cases`,level:`h2`},subline:`Erfahre jetzt, wem wir schon alles helfen konnten!`,tabs:[{label:`Cloud`,video:{thumb:`/it-workaholics/it-workaholics-cloud-thumb.jpg`,alt:`Rene`,id:`ADTnb8EUnz4`,headline:`"Die ganze Last ist runter von meinen Schultern<br /> Jetzt ist wieder alles ganz federleicht!"`}},{label:`Managed Workplace`,video:{thumb:`/it-workaholics/it-workaholics-managed-workplace-thumb.jpg`,alt:`Diane`,id:`0y1xbn9H4kU`,headline:`"Die Kollegen lieben mich wieder!"`}},{label:`KI`,video:{thumb:`/it-workaholics/it-workaholics-KI-thumb.jpg`,alt:`Stefan`,id:`fBT9uWXPpzM`,headline:`"Der Workshop war für mich wie ein Sprung in die Zukunft!"`}},{label:`Ransomware`,video:{thumb:`/it-workaholics/it-workaholics-ransomware-thumb.jpg`,alt:`David`,id:`vB90U93_xOU`,headline:`"Dank glueckkanja fühle ich mich wie neugeboren und habe endlich wieder Freude an meiner Arbeit!"`}}],cta:{text:`Teste dein Stresslevel`,href:`#anchor`,link:!0}}},J=[`VideoSlider`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    headline: {
      text: 'Unsere Workaholics-Cases',
      level: 'h2'
    },
    subline: 'Erfahre jetzt, wem wir schon alles helfen konnten!',
    tabs: [{
      label: 'Cloud',
      video: {
        thumb: '/it-workaholics/it-workaholics-cloud-thumb.jpg',
        alt: 'Rene',
        id: 'ADTnb8EUnz4',
        headline: '"Die ganze Last ist runter von meinen Schultern<br /> Jetzt ist wieder alles ganz federleicht!"'
      }
    }, {
      label: 'Managed Workplace',
      video: {
        thumb: '/it-workaholics/it-workaholics-managed-workplace-thumb.jpg',
        alt: 'Diane',
        id: '0y1xbn9H4kU',
        headline: '"Die Kollegen lieben mich wieder!"'
      }
    }, {
      label: 'KI',
      video: {
        thumb: '/it-workaholics/it-workaholics-KI-thumb.jpg',
        alt: 'Stefan',
        id: 'fBT9uWXPpzM',
        headline: '"Der Workshop war für mich wie ein Sprung in die Zukunft!"'
      }
    }, {
      label: 'Ransomware',
      video: {
        thumb: '/it-workaholics/it-workaholics-ransomware-thumb.jpg',
        alt: 'David',
        id: 'vB90U93_xOU',
        headline: '"Dank glueckkanja fühle ich mich wie neugeboren und habe endlich wieder Freude an meiner Arbeit!"'
      }
    }],
    cta: {
      text: 'Teste dein Stresslevel',
      href: '#anchor',
      link: true
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}Y();export{q as VideoSlider,J as __namedExportsOrder,K as default};