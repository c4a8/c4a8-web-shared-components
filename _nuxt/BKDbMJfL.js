import{n as e}from"./B_0XZfqm.js";import{A as t,Dt as n,E as r,Et as i,G as a,J as o,L as ee,Ot as s,S as c,b as l,f as u,kt as d,t as f,x as p,y as m}from"./CTyid2q9.js";import{a as h,i as g}from"./CEoodNUQ.js";import{n as _,t as v}from"./BCYO24M3.js";import{n as y,t as te}from"./CSZYbKiO.js";import{n as b,t as x}from"./CyMES808.js";import{n as ne,t as S}from"./I64YNqm0.js";import{n as C,t as re}from"./CcpmzMEV.js";import{n as ie,t as ae}from"./B59W0JHs.js";function oe(e,ee,d,f,h,g){let _=b,y=v,x=te;return a(),c(`div`,{class:i(g.classList),"data-utility-animation-step":`1`,style:s(g.style)},[m(`div`,T,[g.image?(a(),c(`figure`,E,[r(_,{img:g.image.src,alt:g.image.alt,cloudinary:g.image.cloudinary},null,8,[`img`,`alt`,`cloudinary`])])):p(``,!0),g.title?(a(),l(y,{key:1,text:g.title,level:g.headlineLevel,classes:g.headlineClasses},null,8,[`text`,`level`,`classes`])):p(``,!0),g.description?(a(),c(`p`,{key:2,class:`mb-0`,innerHTML:g.description},null,8,D)):p(``,!0),g.copy?(a(),c(`p`,{key:3,class:`mb-0 font-size-sm d-flex`,style:{"padding-bottom":`5px`},innerHTML:g.copy},null,8,O)):p(``,!0),g.list?(a(),c(`ul`,k,[(a(!0),c(u,null,o(g.list,(e,t)=>(a(),c(`li`,{class:`feature-grid-item__text font-size-sm`,innerHTML:e,key:t},null,8,A))),128))])):p(``,!0),g.secondCopy?(a(),c(`p`,{key:5,class:`mb-0 font-size-sm d-flex`,style:{"padding-bottom":`5px`},innerHTML:g.secondCopy},null,8,j)):p(``,!0),g.secondList?(a(),c(`ul`,M,[(a(!0),c(u,null,o(g.secondList,(e,t)=>(a(),c(`li`,{class:`feature-grid-item__text font-size-sm`,innerHTML:e,key:t},null,8,N))),128))])):p(``,!0),d.item.cta?(a(),c(`div`,P,[r(x,n(t(d.item.cta)),null,16)])):p(``,!0)])],6)}var w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{x(),_(),y(),f(),h(),w={tagName:`feature-grid-item`,computed:{classList(){return[`feature-grid__item mb-3 fade-in-bottom`,this.classes===``?``:this.classes,this.centered?`is-centered`:``,`vue-component`]},style(){return`--utility-animation-index: ${this.index};`},image(){return this.item?.image},title(){return this.item?.title},headlineLevel(){return this.item?.level?this.item.level:`h3`},headlineClasses(){return`mb-2 ${this.item?.classes?this.item.classes:`font-size-2 bold`}`},description(){return this.item?.description},copy(){return this.item?.copy},secondCopy(){return this.item?.copy_1},list(){return this.item?.list},secondList(){return this.item?.list_1},ctaClasses(){if(this.item.cta)return`mt-5 ${this.item?.cta.align===`right`?`d-flex justify-content-end`:``}`}},methods:{},props:{classes:String,item:Object,index:Number,centered:Boolean}},T={class:`bg-white d-flex flex-column h-100 py-5 px-3`},E={key:0,class:`w-100 max-w-10rem mb-5 mx-auto`},D=[`innerHTML`],O=[`innerHTML`],k={key:4,class:`dashed m-0 flex-grow-1`,style:{"margin-bottom":`10px !important`}},A=[`innerHTML`],j=[`innerHTML`],M={key:6,class:`dashed m-0 flex-grow-1`},N=[`innerHTML`],P={key:7,class:`ctaClasses`},F=Object.assign(g(w,[[`render`,oe]]),{__name:`FeatureGridItem`}),w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`feature-grid-item`,description:``,tags:{},props:[{name:`classes`,type:{name:`string`}},{name:`item`,type:{name:`object`}},{name:`index`,type:{name:`number`}},{name:`centered`,type:{name:`boolean`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/feature-grid-item.vue`]})})))()}function se(e,t,n,f,h,g){let _=ae,v=b,y=F;return a(),c(`div`,{class:`feature-grid utility-animation py-7`,style:s(g.styleObject),ref:`root`},[m(`div`,{class:i(g.containerClasses)},[n.headline?(a(),l(_,{key:0,text:n.headline,centered:!0,headlineClasses:n.headlineClasses,classes:g.headlineRowClassesValue,utilityAnimationStep:`1`,noContainer:!0,level:n.headlineLevel,spacing:``},null,8,[`text`,`headlineClasses`,`classes`,`level`])):p(``,!0),n.description?(a(),c(`p`,R,d(n.description),1)):p(``,!0),n.image?(a(),c(`figure`,z,[r(v,ee(n.image,{img:n.image.src,class:`feature-grid__image`}),null,16,[`img`])])):p(``,!0),n.features?(a(),c(`div`,B,[m(`div`,V,[(a(!0),c(u,null,o(n.features,(e,t)=>(a(),l(y,{key:t,classes:g.columnClass,index:t+1,item:e,centered:n.centered},null,8,[`classes`,`index`,`item`,`centered`]))),128))])])):p(``,!0),n.footer?(a(),c(`div`,{key:4,class:`container pb-6`,innerHTML:n.footer},null,8,H)):p(``,!0)],2)],4)}var L,R,z,B,V,H,U;function W(){return(W=e((()=>{ie(),x(),I(),ne(),f(),h(),L={tagName:`feature-grid`,props:{backgroundColor:{type:String,default:`var(--color-bg-grey)`},description:String,headline:String,gridSize:{type:Number,default:4},image:Object,features:Array,footer:String,centered:Boolean,headlineClasses:String,headlineLevel:String,headlineRowClasses:String,spacing:{type:String,default:`space-top-2`}},mounted(){this.$refs.root&&S.init([this.$refs.root])},computed:{columnClass(){return`col-lg-`+12/this.gridSize},headlineRowClassesValue(){return[`fade-in-bottom`,this.headlineRowClasses?this.headlineRowClasses:null].join(` `)},containerClasses(){return[`container`,this.spacing]},styleObject(){return{backgroundColor:this.backgroundColor}}}},R={key:1,class:`feature-grid__description w-lg-50 text-center mt-3 mx-auto`},z={key:2,class:`feature-grid__figure d-flex mt-8 justify-content-center fade-in-bottom`,"data-utility-animation-step":`1`},B={key:3,class:`my-8`},V={class:`d-flex flex-wrap`},H=[`innerHTML`],U=Object.assign(g(L,[[`render`,se]]),{__name:`FeatureGrid`}),L.__docgenInfo=Object.assign({displayName:L.name??L.__name},{exportName:`default`,displayName:`feature-grid`,description:``,tags:{},props:[{name:`backgroundColor`,type:{name:`string`},defaultValue:{func:!1,value:`'var(--color-bg-grey)'`}},{name:`description`,type:{name:`string`}},{name:`headline`,type:{name:`string`}},{name:`gridSize`,type:{name:`number`},defaultValue:{func:!1,value:`4`}},{name:`image`,type:{name:`object`}},{name:`features`,type:{name:`array`}},{name:`footer`,type:{name:`string`}},{name:`centered`,type:{name:`boolean`}},{name:`headlineClasses`,type:{name:`string`}},{name:`headlineLevel`,type:{name:`string`}},{name:`headlineRowClasses`,type:{name:`string`}},{name:`spacing`,type:{name:`string`},defaultValue:{func:!1,value:`'space-top-2'`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/feature-grid.vue`]})})))()}var G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{W(),re(),G={component:U,argTypes:{centered:{description:`Toggle to center feature Grid`,type:`boolean`},spacing:{description:`Adds helper classes for the spacing`,control:{type:`text`},type:{summary:`Bootstrap Spacing`,detail:`space-bottom-1, space-bottom-2, space-top-1, space-top-2`}}},title:`Components/Feature Grid`},K={args:{headline:`Specifications`,features:[{title:`Contact Sources`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactsources.svg`,alt:`Contact Sources`},list:[`Azure AD Users`,`Azure AD Contacts (coming soon)`,`Personal Exchange Online Contacts`]},{title:`Contact Card`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactcards.svg`,alt:`Contact Card`},list:[`Place PSTN calls`,`Place Teams calls`,`Write email`,`Start Teams chat`,`Get presence status`]},{title:`Platforms`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_platforms.svg`,alt:`Platforms`},list:[`Teams Desktop Client`,`Teams Web App`,`Teams Mobile App`]},{title:`ISO 27001`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_certificates.svg`,alt:`ISO 27001`},list:[`Our development and operations teams are certified`,`<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>`]}]}},q={args:{image:{src:`assets/img/image-placeholder-1.jpg`,alt:`lorem ipsum dolor sit amet`},headline:`Specifications`,headlineClasses:`h4-font-size`,features:[{title:`Contact Sources`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactsources.svg`,alt:`Contact Sources`},list:[`Azure AD Users`,`Azure AD Contacts (coming soon)`,`Personal Exchange Online Contacts`]},{title:`Contact Card`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactcards.svg`,alt:`Contact Card`},list:[`Place PSTN calls`,`Place Teams calls`,`Write email`,`Start Teams chat`,`Get presence status`]},{title:`Platforms`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_platforms.svg`,alt:`Platforms`},list:[`Teams Desktop Client`,`Teams Web App`,`Teams Mobile App`]},{title:`ISO 27001`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_certificates.svg`,alt:`ISO 27001`},copy:`lorem ipsum dolor sit amet`,list:[`Our development and operations teams are certified`,`<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>`],copy_1:`Provide an easy to use web interface for your help desk staff`,list_1:[`Leverage the power of Intune in your help desk`,`Execute important tasks with "just a click"`,`Integration of remote support tools and help desk tickets`]}]}},J={args:{centered:!0,headline:`Specifications`,features:[{title:`Contact Sources`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactsources.svg`,alt:`Contact Sources`},list:[`Azure AD Users`,`Azure AD Contacts (coming soon)`,`Personal Exchange Online Contacts`],cta:{text:`With Button`,skin:`primary is-cutoff`,href:`javascript:void(0)`}},{title:`Contact Card`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactcards.svg`,alt:`Contact Card`},list:[`Place PSTN calls`,`Place Teams calls`,`Write email`,`Start Teams chat`,`Get presence status`]},{title:`Platforms`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_platforms.svg`,alt:`Platforms`},list:[`Teams Desktop Client`,`Teams Web App`,`Teams Mobile App`]},{title:`ISO 27001`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_certificates.svg`,alt:`ISO 27001`},list:[`Our development and operations teams are certified`,`<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>`]}]}},Y={args:{image:{alt:`lorem ipsum dolor sit amet`,lottie:C},headline:`Specifications`,headlineRowClasses:`text-left`,features:[{title:`Contact Sources`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactsources.svg`,alt:`Contact Sources`},list:[`Azure AD Users`,`Azure AD Contacts (coming soon)`,`Personal Exchange Online Contacts`]},{title:`Contact Card`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactcards.svg`,alt:`Contact Card`},list:[`Place PSTN calls`,`Place Teams calls`,`Write email`,`Start Teams chat`,`Get presence status`]},{title:`Platforms`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_platforms.svg`,alt:`Platforms`},list:[`Teams Desktop Client`,`Teams Web App`,`Teams Mobile App`]},{title:`ISO 27001`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_certificates.svg`,alt:`ISO 27001`},list:[`Our development and operations teams are certified`,`<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>`]}]}},X={args:{image:{imgSrcSets:{srcSets:[{src:`/assets/svg/products/desktop.svg`,media:`(min-width: 765px) and (orientation:landscape)`},{src:`/assets/svg/products/mobile.svg`}]}},headline:`Specifications`,headlineRowClasses:`text-left`,features:[{title:`Contact Sources`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactsources.svg`,alt:`Contact Sources`},list:[`Azure AD Users`,`Azure AD Contacts (coming soon)`,`Personal Exchange Online Contacts`]},{title:`Contact Card`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactcards.svg`,alt:`Contact Card`},list:[`Place PSTN calls`,`Place Teams calls`,`Write email`,`Start Teams chat`,`Get presence status`]},{title:`Platforms`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_platforms.svg`,alt:`Platforms`},list:[`Teams Desktop Client`,`Teams Web App`,`Teams Mobile App`]},{title:`ISO 27001`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_certificates.svg`,alt:`ISO 27001`},list:[`Our development and operations teams are certified`,`<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>`]}]}},Z={args:{image:{src:`/assets/svg/products/desktop.svg`},headline:`Specifications`,headlineRowClasses:`text-left`,features:[{title:`Contact Sources`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactsources.svg`,alt:`Contact Sources`},list:[`Azure AD Users`,`Azure AD Contacts (coming soon)`,`Personal Exchange Online Contacts`]},{title:`Contact Card`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_contactcards.svg`,alt:`Contact Card`},list:[`Place PSTN calls`,`Place Teams calls`,`Write email`,`Start Teams chat`,`Get presence status`]},{title:`Platforms`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_platforms.svg`,alt:`Platforms`},list:[`Teams Desktop Client`,`Teams Web App`,`Teams Mobile App`]},{title:`ISO 27001`,image:{src:`/assets/svg/icons/unifiedcontacts_feature_certificates.svg`,alt:`ISO 27001`},list:[`Our development and operations teams are certified`,`<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>`]}]}},Q=[`Default`,`WithImageAndH4FontSize`,`Centered`,`WithAnimation`,`WithImgSrcSet`,`WithNoHeight`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    headline: 'Specifications',
    features: [{
      title: 'Contact Sources',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactsources.svg',
        alt: 'Contact Sources'
      },
      list: ['Azure AD Users', 'Azure AD Contacts (coming soon)', 'Personal Exchange Online Contacts']
    }, {
      title: 'Contact Card',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactcards.svg',
        alt: 'Contact Card'
      },
      list: ['Place PSTN calls', 'Place Teams calls', 'Write email', 'Start Teams chat', 'Get presence status']
    }, {
      title: 'Platforms',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_platforms.svg',
        alt: 'Platforms'
      },
      list: ['Teams Desktop Client', 'Teams Web App', 'Teams Mobile App']
    }, {
      title: 'ISO 27001',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_certificates.svg',
        alt: 'ISO 27001'
      },
      list: ['Our development and operations teams are certified', '<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>']
    }]
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      src: 'assets/img/image-placeholder-1.jpg',
      alt: 'lorem ipsum dolor sit amet'
    },
    headline: 'Specifications',
    headlineClasses: 'h4-font-size',
    features: [{
      title: 'Contact Sources',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactsources.svg',
        alt: 'Contact Sources'
      },
      list: ['Azure AD Users', 'Azure AD Contacts (coming soon)', 'Personal Exchange Online Contacts']
    }, {
      title: 'Contact Card',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactcards.svg',
        alt: 'Contact Card'
      },
      list: ['Place PSTN calls', 'Place Teams calls', 'Write email', 'Start Teams chat', 'Get presence status']
    }, {
      title: 'Platforms',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_platforms.svg',
        alt: 'Platforms'
      },
      list: ['Teams Desktop Client', 'Teams Web App', 'Teams Mobile App']
    }, {
      title: 'ISO 27001',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_certificates.svg',
        alt: 'ISO 27001'
      },
      copy: 'lorem ipsum dolor sit amet',
      list: ['Our development and operations teams are certified', '<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>'],
      copy_1: 'Provide an easy to use web interface for your help desk staff',
      list_1: ['Leverage the power of Intune in your help desk', 'Execute important tasks with "just a click"', 'Integration of remote support tools and help desk tickets']
    }]
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    centered: true,
    headline: 'Specifications',
    features: [{
      title: 'Contact Sources',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactsources.svg',
        alt: 'Contact Sources'
      },
      list: ['Azure AD Users', 'Azure AD Contacts (coming soon)', 'Personal Exchange Online Contacts'],
      cta: {
        text: 'With Button',
        skin: 'primary is-cutoff',
        href: 'javascript:void(0)'
      }
    }, {
      title: 'Contact Card',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactcards.svg',
        alt: 'Contact Card'
      },
      list: ['Place PSTN calls', 'Place Teams calls', 'Write email', 'Start Teams chat', 'Get presence status']
    }, {
      title: 'Platforms',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_platforms.svg',
        alt: 'Platforms'
      },
      list: ['Teams Desktop Client', 'Teams Web App', 'Teams Mobile App']
    }, {
      title: 'ISO 27001',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_certificates.svg',
        alt: 'ISO 27001'
      },
      list: ['Our development and operations teams are certified', '<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>']
    }]
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      alt: 'lorem ipsum dolor sit amet',
      lottie: lottie1
    },
    headline: 'Specifications',
    headlineRowClasses: 'text-left',
    features: [{
      title: 'Contact Sources',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactsources.svg',
        alt: 'Contact Sources'
      },
      list: ['Azure AD Users', 'Azure AD Contacts (coming soon)', 'Personal Exchange Online Contacts']
    }, {
      title: 'Contact Card',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactcards.svg',
        alt: 'Contact Card'
      },
      list: ['Place PSTN calls', 'Place Teams calls', 'Write email', 'Start Teams chat', 'Get presence status']
    }, {
      title: 'Platforms',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_platforms.svg',
        alt: 'Platforms'
      },
      list: ['Teams Desktop Client', 'Teams Web App', 'Teams Mobile App']
    }, {
      title: 'ISO 27001',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_certificates.svg',
        alt: 'ISO 27001'
      },
      list: ['Our development and operations teams are certified', '<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>']
    }]
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      imgSrcSets: {
        srcSets: [{
          src: '/assets/svg/products/desktop.svg',
          media: '(min-width: 765px) and (orientation:landscape)'
        }, {
          src: '/assets/svg/products/mobile.svg'
        }]
      }
    },
    headline: 'Specifications',
    headlineRowClasses: 'text-left',
    features: [{
      title: 'Contact Sources',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactsources.svg',
        alt: 'Contact Sources'
      },
      list: ['Azure AD Users', 'Azure AD Contacts (coming soon)', 'Personal Exchange Online Contacts']
    }, {
      title: 'Contact Card',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactcards.svg',
        alt: 'Contact Card'
      },
      list: ['Place PSTN calls', 'Place Teams calls', 'Write email', 'Start Teams chat', 'Get presence status']
    }, {
      title: 'Platforms',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_platforms.svg',
        alt: 'Platforms'
      },
      list: ['Teams Desktop Client', 'Teams Web App', 'Teams Mobile App']
    }, {
      title: 'ISO 27001',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_certificates.svg',
        alt: 'ISO 27001'
      },
      list: ['Our development and operations teams are certified', '<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>']
    }]
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      src: '/assets/svg/products/desktop.svg'
    },
    headline: 'Specifications',
    headlineRowClasses: 'text-left',
    features: [{
      title: 'Contact Sources',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactsources.svg',
        alt: 'Contact Sources'
      },
      list: ['Azure AD Users', 'Azure AD Contacts (coming soon)', 'Personal Exchange Online Contacts']
    }, {
      title: 'Contact Card',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_contactcards.svg',
        alt: 'Contact Card'
      },
      list: ['Place PSTN calls', 'Place Teams calls', 'Write email', 'Start Teams chat', 'Get presence status']
    }, {
      title: 'Platforms',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_platforms.svg',
        alt: 'Platforms'
      },
      list: ['Teams Desktop Client', 'Teams Web App', 'Teams Mobile App']
    }, {
      title: 'ISO 27001',
      image: {
        src: '/assets/svg/icons/unifiedcontacts_feature_certificates.svg',
        alt: 'ISO 27001'
      },
      list: ['Our development and operations teams are certified', '<a href="https://www.datenschutz-cert.de/uploads/tx_dsnordreferenzen/glueckkanja_ISO27001_Urkunde_20211203_digital.pdf">ISO 27001 Certificate</a>']
    }]
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{J as Centered,K as Default,Y as WithAnimation,q as WithImageAndH4FontSize,X as WithImgSrcSet,Z as WithNoHeight,Q as __namedExportsOrder,G as default};