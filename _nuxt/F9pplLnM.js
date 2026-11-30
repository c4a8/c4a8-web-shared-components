import{n as e}from"./B_0XZfqm.js";import{A as t,Dt as n,E as r,Et as i,G as a,J as o,L as s,Ot as c,S as l,T as u,b as d,f,rt as p,t as m,x as h,y as g}from"./CTyid2q9.js";import{a as _,i as v}from"./O-6xlBMV.js";import{n as y,t as b}from"./Byw4VbI1.js";import{n as x,t as S}from"./CwSTEh21.js";import{n as C,t as w}from"./DcMbeAg3.js";import{n as T,t as E}from"./D_spf9wU.js";import{n as D,t as O}from"./Bo8bbmYF.js";function k(e,m,_,v,y,x){let C=T,E=D,O=b,k=w,A=S;return a(),l(`div`,{class:i([x.classList,`location-section`]),style:c({backgroundColor:_.backgroundColor})},[_.images&&_.images.length>0?(a(),d(E,s({key:0},x.sliderConfig,{v2:!0}),{default:p(()=>[(a(!0),l(f,null,o(x.sliderImages,(e,t)=>(a(),l(`div`,j,[(a(),d(C,{key:t,cloudinary:e.cloudinary,img:e.img,imgSrcSets:e.srcSets||x.imgSrcSets,class:`location-section__slider-image`},null,8,[`cloudinary`,`img`,`imgSrcSets`]))]))),256))]),_:1},16)):h(``,!0),g(`div`,M,[g(`div`,N,[g(`div`,null,[r(O,{level:`h5`,text:_.overline},null,8,[`text`]),m[0]||=u(),r(O,{level:`h3`,text:_.headline},null,8,[`text`])]),_.landingpageCta?(a(),l(`div`,P,[r(k,n(t(_.landingpageCta)),null,16)])):h(``,!0)]),g(`div`,F,[g(`div`,I,[r(O,{level:`h5`,class:`pv-2`,text:_.locationHeadline},null,8,[`text`]),(a(!0),l(f,null,o(_.locationEntries,e=>(a(),l(`div`,L,[g(`div`,R,[r(A,{icon:e.icon,size:`small`,class:`pr-2 pt-1`},null,8,[`icon`]),g(`p`,{innerHTML:e.content},null,8,z)])]))),256))]),g(`div`,B,[r(O,{level:`h5`,class:`pb-2`,text:_.contactHeadline},null,8,[`text`]),(a(!0),l(f,null,o(_.contactEntries,e=>(a(),l(`div`,V,[g(`div`,H,[r(A,{icon:e.icon,size:`small`,class:`pr-2 pt-1`},null,8,[`icon`]),g(`p`,{innerHTML:e.content},null,8,U)])]))),256))])]),_.locationCta?(a(),d(k,s({key:0},_.locationCta,{class:`col-12 pt-3 pt-lg-0`}),null,16)):h(``,!0)])],6)}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{E(),O(),y(),C(),x(),m(),_(),A={tagName:`location-section`,props:{classes:String,overline:String,headline:String,locationHeadline:String,contactHeadline:String,locationEntries:Object,locationCta:Object,contactEntries:Array,landingpageCta:Object,images:Array,backgroundColor:{type:String,default:`transparent`}},computed:{imgSrcSets(){return{srcSets:[{params:`c_fill,ar_16:10`}]}},classList(){return this.classes?this.classes:`mb-5 pb-11`},sliderImages(){if(!this.images||this.images.length===0)return[];if(this.images.length>=8)return this.images;let e=[];for(;e.length<8;)e.push(...this.images);return e},sliderConfig(){return{hideContainer:!0,hideBackground:!0,options:{navigation:!0,controlsClass:`slider__controls--full-width`,loop:!0,breakpoints:{320:{slidesPerView:1.5,spaceBetween:10},576:{slidesPerView:1.5,spaceBetween:10},992:{slidesPerView:2.5,spaceBetween:10},1200:{slidesPerView:4,spaceBetween:20}}}}}}},j={class:`location-section__slider-image-wrapper`},M={class:`location-section__content container pt-lg-8 pt-5`},N={class:`col-12 pb-5 d-flex justify-content-between`},P={key:0,class:`d-flex align-items-center`},F={class:`col-12 d-flex pt-2 flex-wrap row-cols-lg-3 row-cols-1`},I={class:`d-flex flex-column`},L={class:`font-size-1 py-1`},R={class:`d-flex align-items-start`},z=[`innerHTML`],B={class:`d-flex flex-column`},V={class:`font-size-1`},H={class:`d-flex align-items-start my-n1`},U=[`innerHTML`],W=Object.assign(v(A,[[`render`,k]]),{__name:`LocationSection`}),A.__docgenInfo=Object.assign({displayName:A.name??A.__name},{exportName:`default`,displayName:`location-section`,description:``,tags:{},props:[{name:`classes`,type:{name:`string`}},{name:`overline`,type:{name:`string`}},{name:`headline`,type:{name:`string`}},{name:`locationHeadline`,type:{name:`string`}},{name:`contactHeadline`,type:{name:`string`}},{name:`locationEntries`,type:{name:`object`}},{name:`locationCta`,type:{name:`object`}},{name:`contactEntries`,type:{name:`array`}},{name:`landingpageCta`,type:{name:`object`}},{name:`images`,type:{name:`array`}},{name:`backgroundColor`,type:{name:`string`},defaultValue:{func:!1,value:`'transparent'`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/location-section.vue`]})})))()}var K,q,J;function Y(){return(Y=e((()=>{G(),K={component:W,title:`Components/LocationSection`},q={args:{overline:`Hauptsitz`,headline:`Offenbach am Main`,location:{street:`Kaiserstraße 39`,city:`Offenbach am Main`,office:`Hauptsitz`},contactHeadline:`Kontakt`,contactEntries:[{icon:`phone`,content:`+49 69 4005520`},{icon:`email-action-unread`,content:`info@glueckkanja.com`}],locationHeadline:`Adresse`,locationEntries:[{icon:`pin`,content:`Kaiserstraße 39 <br /> 63065 Offenbach am Main`},{icon:`charging-station`,content:`E-Tankstellen in der <br /> Tiefgarage verfügbar`}],locationCta:{text:`Anfahrt und Parken`,href:`/`,link:!0,reversed:!0},landingpageCta:{text:`Mehr erfahren`,href:`/`},images:[{img:`https://res.cloudinary.com/c4a8/image/upload/v1756124382/company/locations/Offenbach/gk-Commodore.jpg`},{img:`https://res.cloudinary.com/c4a8/image/upload/v1756124378/company/locations/Offenbach/_JR_8457.jpg`},{img:`https://res.cloudinary.com/c4a8/image/upload/v1756124376/company/locations/Offenbach/gk-OG.jpg`},{img:`https://res.cloudinary.com/c4a8/image/upload/v1756124376/company/locations/Offenbach/gk-Treppe.jpg`},{img:`https://res.cloudinary.com/c4a8/image/upload/v1756124374/company/locations/Offenbach/gk-Empfang-03.jpg`}]}},J=[`Default`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    overline: 'Hauptsitz',
    headline: 'Offenbach am Main',
    location: {
      street: 'Kaiserstraße 39',
      city: 'Offenbach am Main',
      office: 'Hauptsitz'
    },
    contactHeadline: 'Kontakt',
    contactEntries: [{
      icon: 'phone',
      content: '+49 69 4005520'
    }, {
      icon: 'email-action-unread',
      content: 'info@glueckkanja.com'
    }],
    locationHeadline: 'Adresse',
    locationEntries: [{
      icon: 'pin',
      content: 'Kaiserstraße 39 <br /> 63065 Offenbach am Main'
    }, {
      icon: 'charging-station',
      content: 'E-Tankstellen in der <br /> Tiefgarage verfügbar'
    }],
    locationCta: {
      text: 'Anfahrt und Parken',
      href: "/",
      link: true,
      reversed: true
    },
    landingpageCta: {
      text: 'Mehr erfahren',
      href: '/'
    },
    images: [{
      img: 'https://res.cloudinary.com/c4a8/image/upload/v1756124382/company/locations/Offenbach/gk-Commodore.jpg'
    }, {
      img: 'https://res.cloudinary.com/c4a8/image/upload/v1756124378/company/locations/Offenbach/_JR_8457.jpg'
    }, {
      img: 'https://res.cloudinary.com/c4a8/image/upload/v1756124376/company/locations/Offenbach/gk-OG.jpg'
    }, {
      img: 'https://res.cloudinary.com/c4a8/image/upload/v1756124376/company/locations/Offenbach/gk-Treppe.jpg'
    }, {
      img: 'https://res.cloudinary.com/c4a8/image/upload/v1756124374/company/locations/Offenbach/gk-Empfang-03.jpg'
    }]
  }
}`,...q.parameters?.docs?.source}}}})))()}Y();export{q as Default,J as __namedExportsOrder,K as default};