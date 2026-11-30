import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,L as a,Ot as o,S as s,T as c,Y as l,b as u,f as d,kt as f,rt as p,t as m,w as ee,x as h,y as g}from"./CTyid2q9.js";import{n as _,t as te}from"./BlktTywD.js";import{n as v,t as y}from"./CuWR1CMx.js";import{n as b,t as x}from"./3xqyhQaC.js";import{a as S,i as C,o as ne,s as re}from"./WPb48VvK.js";import{n as ie,t as ae}from"./DmyY8sPi.js";import{n as oe,t as se}from"./CTDWygsQ.js";import{n as ce,t as le}from"./XL019wpU.js";import{n as ue,t as de}from"./CJGVCRlH.js";import{n as fe,t as pe}from"./h5FIlDYO.js";import{n as me,t as he}from"./B3oJ0DAO.js";import{n as w,t as T}from"./DrMPIz36.js";import{n as ge,t as E}from"./CSDOK7Z6.js";var D;function O(){return(O=e((()=>{b(),re(),_(),D=class extends x{static rootSelector=`.pricing-slider`;constructor(e,t,n){super(e,t),this.selectedValue=0,this.products=null,this.range=null,this.currentPrice=0,this.setPricing(n),this.init()}setPricing(e){this.pricing=e;let t=this.pricing?this.pricing:{format:`de-DE`,currency:`EUR`,defaultPlan:`monthly`};this.priceFormatter=te.getPriceFormatter(t,{trailingZeroDisplay:`stripIfInteger`}),this.selectedPlan=[`monthly`,`annual`].includes(t.defaultPlan)?t.defaultPlan:console.error(`Please provide a valid plan in site.data.products.pricing.defaultPlan: "annual" or "monthly"!`)}update(e,t){this.setPricing(e),this.range&&(this.products=t||this.products,this.handlePricingSlider({from:this.selectedValue}))}destroy(){this.handlers&&Object.entries(this.handlers).forEach(([e,t])=>{window[e]===t&&delete window[e]}),this.info&&this.infoHandler&&this.info.removeEventListener(`click`,this.infoHandler)}init(){if(window.handleChange)return console.error(`remove handleChange from app.js`);this.bindEvents()}bindEvents(){this.info=this.root.querySelector(`.pricing-slider__info`),this.info&&(this.infoHandler=this.handleInfoClick.bind(this),this.info.addEventListener(`click`,this.infoHandler)),this.handlers={handleChange:this.handlePricingSlider.bind(this),fixSliderText:this.fixText.bind(this),prepareSlider:this.prepare.bind(this)},Object.assign(window,this.handlers)}handleInfoClick(){let e=this.root.querySelector(`.pricing-slider__modal`);ne.open(e)}handlePricingSlider({from:e}){this.selectedValue=parseInt(e);let t=this.getRecommendedProduct(this.selectedValue);if(!t)return;let n=this.selectedValue-t.value;var r=Math.round((parseFloat(t.price[this.selectedPlan])+n*parseFloat(t.additionalUsersFee[this.selectedPlan]))*100)/100;this.currentPrice=r,this.updateElements(this.priceFormatter.format(r),t.title,this.formatExtraUsers(n))}getRecommendedProduct(e){let t=null,n=`No products found for value ${e} in site.data.products.list`;if(this.products)return this.products.forEach(function(n){n.value<=e&&(t=n)}),t||console.error(n),t;console.error(n)}formatExtraUsers(e){let t=this.range.unit;return e>0?`+ `+e+` `+t:``}prepare(e){let t=document.querySelector(`.js-slider-data`);this.products=JSON.parse(t.dataset.products),this.range=JSON.parse(t.dataset.range),this.selectedValue=e.from,setTimeout(()=>{this.fixText()},5)}fixText(){let e=document.querySelector(`.irs-single`);if(!e||!this.range)return;let t=e.innerHTML;t.includes(this.range.unit)||(e.innerHTML=[t,this.range.unit].join(` `))}updateElements(e,t,n){let r=document.querySelector(`.js-result-price`),i=document.querySelector(`.js-result-product`),a=document.querySelector(`.js-result-extra`);r.innerHTML=e,i.innerHTML=t,a.innerHTML=n,this.fixText()}}})))()}function _e(e,i,a,o,c,l){let u=se,d=w;return r(),s(`div`,{class:n([`pricing-slider`,{"pricing-slider--loading":c.loading,"pricing-slider--light":a.light}]),ref:`root`},[l.pricingSliderRange?(r(),s(`div`,{key:0,class:`js-slider-data`,"data-range":JSON.stringify(l.pricingSliderRange),"data-products":JSON.stringify(a.products?.list)},[g(`input`,{class:`pricing-slider__slider js-ion-range-slider`,type:`text`,"data-hs-ion-range-slider-options":JSON.stringify(l.hsIonRangeSliderOptions),ref:`slider`},null,8,j)],8,A)):h(``,!0),g(`div`,M,[g(`div`,N,[i[0]||=g(`span`,{class:`font-size-5 js-result-price`},`0`,-1),g(`span`,P,[t(u,{icon:`info`,size:`small`})]),l.pricingSliderRange&&l.pricingSliderRange.resultPer?(r(),s(`span`,F,`| `+f(l.pricingSliderRange.resultPer),1)):h(``,!0)]),i[1]||=g(`div`,{class:`text-center text-midnight`},[g(`strong`,{class:`js-result-product`}),g(`span`,{class:`js-result-extra`})],-1),t(d,{slim:!0,center:!0,light:a.light,class:`pricing-slider__modal`,"modal-id":a.modalId},{default:p(()=>[g(`div`,I,[g(`div`,L,[g(`div`,{class:`col`,innerHTML:a.tooltip},null,8,R)])])]),_:1},8,[`light`,`modal-id`])])],2)}var k,A,j,M,N,P,F,I,L,R,z;function ve(){return(ve=e((()=>{oe(),T(),_(),v(),O(),m(),S(),k={tagName:`pricing-slider`,props:{slider:Object,tooltip:String,modalId:String,products:Object,light:{type:Boolean,default:!1}},data(){return{loading:!0,options:{type:`single`,hide_min_max:!0,foreground_target_el:null,secondary_target_el:null,secondary_val:{steps:null,values:null},result_max_target_el:null,hide_from_to:!1,result_min_target_el:`.js-result-price`,extra_classes:`range-slider-custom`}}},mounted(){this.pollForJQuery()},beforeUnmount(){this.unmounted=!0,document.removeEventListener(y.CLIENT_ONLY_LIB_LOADED,this.initRangeSlider),window.$&&this.$refs.slider&&window.$(this.$refs.slider).data(`ionRangeSlider`)?.destroy(),this.pricingSlider?.destroy(),this.pricingSlider=null},watch:{products(e){this.pricingSlider?.update(e?.pricing,e?.list)}},computed:{pricingSliderRange(){return this.slider&&this.slider.range?this.slider.range:{}},hsIonRangeSliderOptions(){return{extra_classes:`range-slider-custom`,hide_from_to:!1,min:this.pricingSliderRange.min,max:this.pricingSliderRange.max,from:this.pricingSliderRange.from,step:this.pricingSliderRange.step,result_min_target_el:`.js-result-price`}}},methods:{handleRangeSliderStart(e){window.prepareSlider&&window.handleChange&&(window.prepareSlider(e),window.handleChange(e))},handleRangeSliderChange(e){window.handleChange&&window.handleChange(e)},bindEvents(){document.addEventListener(y.CLIENT_ONLY_LIB_LOADED,this.initRangeSlider)},initRangeSlider(){!this.unmounted&&this.$refs.slider&&window.$&&(this.loading=!1,window.$(this.$refs.slider).ionRangeSlider(this.options))},init(){let{min:e,max:t,from:n,step:r,unit:i}=this.pricingSliderRange;Object.assign(this.options,{min:e,max:t,from:n,step:r,postfix:` ${i}`}),this.options.onStart=this.handleRangeSliderStart,this.options.onChange=this.handleRangeSliderChange,this.$refs.root&&(this.pricingSlider=new D(this.$refs.root,null,this.products?.pricing)),te.isClientOnlyLibLoaded()?this.initRangeSlider():this.bindEvents()},pollForJQuery(){let e=0,t=()=>{this.unmounted||(window.$?this.init():(e++,e<30&&setTimeout(t,100)))};t()}}},A=[`data-range`,`data-products`],j=[`data-hs-ion-range-slider-options`],M={class:`product-stage__result-container`},N={class:`text-center text-midnight`},P={class:`pricing-slider__info font-size-5`},F={key:0},I={class:`container`},L={class:`row`},R=[`innerHTML`],z=Object.assign(C(k,[[`render`,_e]]),{__name:`PricingSlider`}),k.__docgenInfo=Object.assign({displayName:k.name??k.__name},{exportName:`default`,displayName:`pricing-slider`,description:``,tags:{},props:[{name:`slider`,type:{name:`object`}},{name:`tooltip`,type:{name:`string`}},{name:`modalId`,type:{name:`string`}},{name:`products`,type:{name:`object`}},{name:`light`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/pricing-slider.vue`]})})))()}function ye(e,t,n,i,a,o){return n.href?(r(),s(`a`,{key:0,href:n.href},[l(e.$slots,`default`)],8,V)):l(e.$slots,`default`,{},void 0,void 0,1)}var B,V,H;function U(){return(U=e((()=>{m(),S(),B={props:{href:String}},V=[`href`],H=Object.assign(C(B,[[`render`,ye]]),{__name:`ConditionalLink`}),B.__docgenInfo=Object.assign({displayName:B.name??B.__name},{exportName:`default`,displayName:`conditional-link`,description:``,tags:{},props:[{name:`href`,type:{name:`string`}}],slots:[{name:`default`}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/conditional-link.vue`]})})))()}function be(e,l,m,_,te,v){let y=ae,b=z,x=w,S=pe,C=le,ne=H,re=me,ie=ue;return r(),s(d,null,[g(`section`,{class:n([`product-stage position-relative overflow-hidden`,m.stage.cutoff?`product-stage--cutoff`:``]),style:o({backgroundColor:v.bgColor})},[g(`div`,G,[(r(),s(`svg`,{class:n([`position-absolute`,m.stage.cutoff?`w-md-60`:``]),width:`100%`,height:`100%`,preserveAspectRatio:`none`,viewBox:`0 0 1440 965`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[...l[0]||=[ee(`<path opacity="0.0591615" fill-rule="evenodd" clip-rule="evenodd" d="M0 0L316 695L1441 965L0 840V0Z" fill="url(#paint0_linear)"></path><path opacity="0.0339753" fill-rule="evenodd" clip-rule="evenodd" d="M747 147L1439 965L1440 0H340L747 147Z" fill="black"></path><path opacity="0.174464" fill-rule="evenodd" clip-rule="evenodd" d="M646 0L1261 222L1368 685L628 890L646 0Z" fill="white"></path><defs><linearGradient id="paint0_linear" x1="-327.295" y1="767.888" x2="135.719" y2="1396.04" gradientUnits="userSpaceOnUse"><stop></stop><stop offset="1" stop-color="white" stop-opacity="0.01"></stop></linearGradient></defs>`,4)]],2))]),g(`div`,{class:n(m.stage.cutoff?`container`:``)},[g(`div`,{class:n(m.stage.cutoff?`row`:``)},[g(`div`,{class:n([`product-stage__content position-relative`,m.stage.cutoff?`col-md-7`:`container`])},[g(`div`,{class:n([`space-top-2 space-top-lg-4 space-top-xl-5 space-bottom-1 space-bottom-lg-2`,{"text-white":m.light}])},[t(y,{classes:m.stage.headlineClasses,level:m.stage.headlineLevel||`h1`},{default:p(()=>[c(f(m.stage.headline),1)]),_:1},8,[`classes`,`level`]),m.stage.description?(r(),s(`p`,{key:0,class:n([`lead mt-5 px-0`,m.stage.cutoff?`col-lg-10`:`col-lg-8`]),innerHTML:m.stage.description},null,10,K)):h(``,!0)],2),m.stage.slider&&m.products?(r(),u(b,{key:0,slider:m.stage.slider,tooltip:m.stage.tooltip,"modal-id":m.stage.modalId,products:m.products,light:m.light},null,8,[`slider`,`tooltip`,`modal-id`,`products`,`light`])):m.stage.modalId&&m.stage.tooltip?(r(),u(x,{key:1,slim:!0,center:!0,light:m.light,class:`pricing-slider__modal`,"modal-id":m.stage.modalId},{default:p(()=>[g(`div`,xe,[g(`div`,Se,[g(`div`,{class:`col`,innerHTML:m.stage.tooltip},null,8,Ce)])])]),_:1},8,[`light`,`modal-id`])):h(``,!0),m.stage.additionalCopy?(r(),s(`div`,we,[g(`div`,{class:n([`text-center`,{"text-white":m.light}]),innerHTML:m.stage.additionalCopy},null,10,Te)])):h(``,!0),m.stage.buttons?(r(),s(`div`,Ee,[t(S,{list:m.stage.buttons},null,8,[`list`])])):(r(),s(`div`,De)),v.cards?(r(),s(`ul`,{key:5,class:n([`row nav nav-pills`,{"px-1 px-lg-0":v.cards.tabs}]),role:`tablist`},[(r(!0),s(d,null,i(v.cards.list,(e,i)=>(r(),s(`li`,{key:i,class:n(v.cardWrapperClasses)},[t(ne,{link:v.hasLink(e),href:e?.link?.href,target:e?.link?.target,class:n([`product-stage__tab h-100 rounded position-relative d-block`,{active:v.cards.tabs&&i===0}]),id:e?.id?e?.id+`-tab`:``,"data-toggle":`pill`,role:`tab`,"aria-controls":e?.id,"aria-selected":v.cards.tabs&&i===0},{default:p(()=>[g(`div`,{class:n([`product-stage__tab-content position-relative h-100`,{"product-stage__tab-content--alternative-border":v.cards.tabs}])},[g(`div`,{class:n([`rounded h-100`,{"p-2 p-lg-8":e.link,"p-8 bg-white shadow-lg":!e.link}])},[g(`div`,Oe,[e.title?(r(),s(`h2`,{key:0,class:n([`font-size-3 mb-2 mb-md-6 text-center`,{"text-primary":e.link}])},f(e.title),3)):h(``,!0),e.description?(r(),s(`p`,ke,f(e.description),1)):h(``,!0),e.cta===e.href?h(``,!0):(r(),u(C,{key:2,text:e.cta.text,href:e.cta.href,target:e.cta.target,skin:e.cta.skin,classes:`align-self-center mt-auto z-index-2`},null,8,[`text`,`href`,`target`,`skin`]))])],2)],2)]),_:2},1032,[`link`,`href`,`target`,`class`,`id`,`aria-controls`,`aria-selected`])],2))),128))],2)):h(``,!0)],2),m.stage.cutoff?(r(),s(`div`,{key:0,class:n([`cutoff__content`,m.stage.cutoff?`col-md-5`:``]),style:o({backgroundColor:v.cutoffBgColor})},[g(`div`,Ae,[m.stage.cutoff.headline?(r(),u(y,{key:0,classes:m.stage.cutoff.headlineClasses,level:m.stage.cutoff.headlineLevel||`h1`},{default:p(()=>[c(f(m.stage.cutoff.headline),1)]),_:1},8,[`classes`,`level`])):h(``,!0),m.stage.cutoff.subline?(r(),s(`p`,je,f(m.stage.cutoff.subline),1)):h(``,!0),m.stage.cutoff.button?(r(),u(C,a({key:2},m.stage.cutoff.button,{class:`my-4`,width:`w-80`}),null,16)):h(``,!0),m.stage.cutoff.description?(r(),s(`p`,{key:3,class:`col-lg-8 mt-5 px-0`,innerHTML:m.stage.cutoff.description},null,8,Me)):h(``,!0),m.stage.cutoff.cta?(r(),u(C,a({key:4},m.stage.cutoff.cta,{class:`mt-md-11 pt-11 bold z-index-2`,style:{color:m.stage.cutoff.cta.color,textDecoration:`underline`}}),null,16,[`style`])):h(``,!0)])],6)):h(``,!0)],2)],2),v.shape?(r(),s(d,{key:0},[v.shape.isActive===!1?h(``,!0):(r(),u(re,{key:0,align:`bottom`,peak:`left`,obliquity:4,classes:v.shapeClasses,color:v.shape.color},null,8,[`classes`,`color`]))],64)):h(``,!0)],6),m.stage.image?(r(),s(`div`,Ne,[t(ie,{src:m.stage.image.src,alt:m.stage.image.alt,cloudinary:m.stage.image.cloudinary,class:`product-stage__bottom-image w-md-60`,style:o(m.stage.image.style)},null,8,[`src`,`alt`,`cloudinary`,`style`])])):h(``,!0)],64)}var W,G,K,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,q;function Pe(){return(Pe=e((()=>{ie(),ve(),T(),fe(),ce(),U(),he(),de(),m(),S(),W={tagName:`product-stage`,props:{stage:Object,products:Object,light:{type:Boolean,default:!0}},computed:{shapeClasses(){return this.overlapping?`position-absolute bottom-0 left-0 z-index-1 w-100`:`position-relative z-index-1`},cardWrapperClasses(){return[`product-stage__card-wrapper`,`col-${this.cards?.tabs?``:`lg-`}`+12/this.cards.list.length,{"px-1 px-lg-3 nav-item":this.cards.tabs,"mb-6 mb-md-8 mb-lg-0":!this.cards.tabs}]},bgColor(){return(this.stage.bgColor||`var(--color-primary)`).replace(`;`,``)},cutoffBgColor(){return(this.stage.cutoff.bgColor||`var(--color-gk-light-grey)`).replace(`;`,``)},shape(){return this.stage.shape||null},cards(){return this.stage.cards||null},overlapping(){return this.cards&&this.stage.headline||this.stage.description}},methods:{hasLink(e){return!!e.link}}},G={class:`svg-shape-animation`},K=[`innerHTML`],xe={class:`container`},Se={class:`row`},Ce=[`innerHTML`],we={key:2,class:`row justify-content-center py-6`},Te=[`innerHTML`],Ee={key:3,class:`row justify-content-center py-6`},De={key:4,class:`space-bottom-2 space-bottom-lg-3`},Oe={class:`d-flex flex-column align-items-center h-100 position-relative z-index-2`},ke={key:1,class:`mb-6 flex-grow-1`},Ae={class:n([`space-top-2 space-top-lg-4 space-top-xl-5 space-bottom-1 space-bottom-lg-2 text-center align-items-center d-flex flex-column`])},je={key:1,class:`col-lg-8 lead mt-5 px-0`},Me=[`innerHTML`],Ne={key:0,class:`product-stage__bottom-container container position-relative pt-8 pt-lg-0`},q=Object.assign(C(W,[[`render`,be]]),{__name:`ProductStage`}),W.__docgenInfo=Object.assign({displayName:W.name??W.__name},{exportName:`default`,displayName:`product-stage`,description:``,tags:{},props:[{name:`stage`,type:{name:`object`}},{name:`products`,type:{name:`object`}},{name:`light`,type:{name:`boolean`},defaultValue:{func:!1,value:`true`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/product-stage.vue`]})})))()}var Fe,J,Y,X,Z,Q,Ie;function $(){return($=e((()=>{Pe(),ge(),Fe={argTypes:{},component:q,title:`Components/Product Stage`},J={args:{light:!1,stage:{bgColor:`var(--color-secondary)`,headline:`A price that's right for you`,description:`Priced <a href='https://docs.radiusaas.com/licensing'><font color='#000000'>per user</font></a> with unlimited devices - no base price, setup fees or complicated product tiers. Get access to all features. `,shape:{isActive:!0,color:`var(--color-gk-white)`},background:{img:`svg/product-backgrounds/radiusaas-background.svg`,alt:`Alt text`},slider:{range:{min:50,max:2e4,step:25,from:1e3,unit:`Users`,resultPer:`mo`}},buttons:[{skin:`primary is-cutoff`,ctaText:`Lorem ipsum dolor sit amet`,ctaHref:`javascript:void(0);`,onSurface:!0}],tooltip:`lorem ipsum dolor sit amet`},products:E}},Y={args:{stage:{bgColor:`var(--color-secondary)`,headline:`A price that's right for you`,shape:{isActive:!0,color:`var(--color-gk-white)`},background:{img:`svg/product-backgrounds/radiusaas-background.svg`,alt:`Alt text`},slider:{range:{min:50,max:2e4,step:25,from:1e3,unit:`Users`,resultPer:`mo`}},modalId:`product-stage-modal`,tooltip:`<h3>Pricing Details</h3>All prices exclude sales tax. Our offers exclusively address professional customers. Billing for RADIUSaaS is based on a per-user model, with no setup or base fees. The subscription allows each user to authenticate to multiple devices. Subscribers are granted full access to all features, and we ensure RADIUSaaS remains up-to-date with the latest updates. A minimum subscription for 50 users per organization is required. <a href="javascript:void(0);" class="is-copy-link">Learn more on our license page</a>.`,additionalCopy:`Learn more on our <a href="javascript:void(0);" class="is-copy-link">license page</a>.<br/>Are you a non-profit organization? Please <a class="is-copy-link" href="javascript:void(0);">contact us</a> for special pricing.`},products:E}},X={args:{stage:{bgColor:`var(--color-primary)`,headline:`Start now`,description:`Try SCEPman for free or buy it now. We would also be happy to create an individual quote for you.`,background:{img:`svg/product-backgrounds/radiusaas-background.svg`,alt:`Alt text`},cards:{tabs:!0,list:[{title:`Buy now`,id:`buy`,link:{href:`#buy`}},{title:`Try for free`,id:`try`,link:{href:`#try`}},{title:`Get quote`,id:`quote`,link:{href:`#quote`}}]},shape:{isActive:!0,color:`var(--color-gk-white)`}}}},Z={args:{stage:{bgColor:`var(--color-gk-light-blue);`,headline:`Become a Partner`,description:`We aim to build the best technology for enabling Microsoft 365 and Windows workstations in enterprises. To support that goal, we are looking for a global community of trusted partners to help deliver sales, service, and support.`,background:{img:`svg/product-backgrounds/radiusaas-background.svg`,alt:`Alt text`},cards:{list:[{title:`Register as a Partner`,description:`Do you want to resell TerraProvider? Contact us!`,cta:{text:`Apply now`,href:`#partner`,skin:`primary is-cutoff`}},{title:`Partner Portal`,description:`Already a registered partner? Access the partner center.`,cta:{text:`Sign in`,href:`#signin`,skin:`primary is-cutoff`,target:`_blank`}}]},shape:{isActive:!0,color:`var(--color-gk-white)`}}}},Q={args:{stage:{bgColor:`var(--color-gk-orange);`,headline:`Start now`,headlineLevel:`h3`,headlineClasses:`bold`,description:`When signing up you get access to the RJ Portal within your Microsoft 365 tenant to find out about all the awesome possibilities to manage Windows and Mac applications without leaving the platform. But also managing all devices, users and groups, get access to open source remediations scripts and automation and so much more...`,cutoff:{headline:`Ready to Explore?`,headlineLevel:`h3`,headlineClasses:`bold`,subline:`Welcome to our Portal!`,description:`This sign in button redirects you to the basic Entra login within your tenant and asks you to consent only basic profile access to allow us to read your name and email address.`,button:{text:`Sign in`,skin:`primary is-cutoff`},cta:{text:`Book 30 Minutes with Ugur now`,link:!0,icon:`booking`,color:`var(--color-black)`}},image:{src:`https://res.cloudinary.com/c4a8/image/upload/v1758548434/products/realmjoin/realmjoin-laptop.svg`,alt:`Illustration of the RJ Portal`}}}},Ie=[`Default`,`NoDescription`,`Tabs`,`Cards`,`Cutoff`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    light: false,
    stage: {
      bgColor: 'var(--color-secondary)',
      headline: "A price that's right for you",
      description: "Priced <a href='https://docs.radiusaas.com/licensing'><font color='#000000'>per user</font></a> with unlimited devices - no base price, setup fees or complicated product tiers. Get access to all features. ",
      shape: {
        isActive: true,
        color: 'var(--color-gk-white)'
      },
      background: {
        img: 'svg/product-backgrounds/radiusaas-background.svg',
        alt: 'Alt text'
      },
      slider: {
        range: {
          min: 50,
          max: 20000,
          step: 25,
          from: 1000,
          unit: 'Users',
          resultPer: 'mo'
        }
      },
      buttons: [{
        skin: 'primary is-cutoff',
        ctaText: 'Lorem ipsum dolor sit amet',
        ctaHref: 'javascript:void(0);',
        onSurface: true
      }],
      tooltip: 'lorem ipsum dolor sit amet'
    },
    products: Products
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    stage: {
      bgColor: 'var(--color-secondary)',
      headline: "A price that's right for you",
      shape: {
        isActive: true,
        color: 'var(--color-gk-white)'
      },
      background: {
        img: 'svg/product-backgrounds/radiusaas-background.svg',
        alt: 'Alt text'
      },
      slider: {
        range: {
          min: 50,
          max: 20000,
          step: 25,
          from: 1000,
          unit: 'Users',
          resultPer: 'mo'
        }
      },
      modalId: 'product-stage-modal',
      tooltip: '<h3>Pricing Details</h3>All prices exclude sales tax. Our offers exclusively address professional customers. Billing for RADIUSaaS is based on a per-user model, with no setup or base fees. The subscription allows each user to authenticate to multiple devices. Subscribers are granted full access to all features, and we ensure RADIUSaaS remains up-to-date with the latest updates. A minimum subscription for 50 users per organization is required. <a href="javascript:void(0);" class="is-copy-link">Learn more on our license page</a>.',
      additionalCopy: 'Learn more on our <a href="javascript:void(0);" class="is-copy-link">license page</a>.<br/>Are you a non-profit organization? Please <a class="is-copy-link" href="javascript:void(0);">contact us</a> for special pricing.'
    },
    products: Products
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    stage: {
      bgColor: 'var(--color-primary)',
      headline: 'Start now',
      description: 'Try SCEPman for free or buy it now. We would also be happy to create an individual quote for you.',
      background: {
        img: 'svg/product-backgrounds/radiusaas-background.svg',
        alt: 'Alt text'
      },
      cards: {
        tabs: true,
        list: [{
          title: 'Buy now',
          id: 'buy',
          link: {
            href: '#buy'
          }
        }, {
          title: 'Try for free',
          id: 'try',
          link: {
            href: '#try'
          }
        }, {
          title: 'Get quote',
          id: 'quote',
          link: {
            href: '#quote'
          }
        }]
      },
      shape: {
        isActive: true,
        color: 'var(--color-gk-white)'
      }
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    stage: {
      bgColor: 'var(--color-gk-light-blue);',
      headline: 'Become a Partner',
      description: 'We aim to build the best technology for enabling Microsoft 365 and Windows workstations in enterprises. To support that goal, we are looking for a global community of trusted partners to help deliver sales, service, and support.',
      background: {
        img: 'svg/product-backgrounds/radiusaas-background.svg',
        alt: 'Alt text'
      },
      cards: {
        list: [{
          title: 'Register as a Partner',
          description: 'Do you want to resell TerraProvider? Contact us!',
          cta: {
            text: 'Apply now',
            href: '#partner',
            skin: 'primary is-cutoff'
          }
        }, {
          title: 'Partner Portal',
          description: 'Already a registered partner? Access the partner center.',
          cta: {
            text: 'Sign in',
            href: '#signin',
            skin: 'primary is-cutoff',
            target: '_blank'
          }
        }]
      },
      shape: {
        isActive: true,
        color: 'var(--color-gk-white)'
      }
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    stage: {
      bgColor: 'var(--color-gk-orange);',
      headline: 'Start now',
      headlineLevel: 'h3',
      headlineClasses: 'bold',
      description: 'When signing up you get access to the RJ Portal within your Microsoft 365 tenant to find out about all the awesome possibilities to manage Windows and Mac applications without leaving the platform. But also managing all devices, users and groups, get access to open source remediations scripts and automation and so much more...',
      cutoff: {
        headline: 'Ready to Explore?',
        headlineLevel: 'h3',
        headlineClasses: 'bold',
        subline: 'Welcome to our Portal!',
        description: 'This sign in button redirects you to the basic Entra login within your tenant and asks you to consent only basic profile access to allow us to read your name and email address.',
        button: {
          text: 'Sign in',
          skin: 'primary is-cutoff'
        },
        cta: {
          text: 'Book 30 Minutes with Ugur now',
          link: true,
          icon: 'booking',
          color: 'var(--color-black)'
        }
      },
      image: {
        src: 'https://res.cloudinary.com/c4a8/image/upload/v1758548434/products/realmjoin/realmjoin-laptop.svg',
        alt: 'Illustration of the RJ Portal'
        // style: {
        //   marginLeft: '-6%',
        // },
      }
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{Z as Cards,Q as Cutoff,J as Default,Y as NoDescription,X as Tabs,Ie as __namedExportsOrder,Fe as default};