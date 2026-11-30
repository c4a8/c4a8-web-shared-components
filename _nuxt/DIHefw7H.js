import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,S as a,b as o,f as s,t as c,x as l,y as u}from"./CTyid2q9.js";import{n as d,t as f}from"./BlktTywD.js";import{a as p,i as m}from"./Dz4LTGy-.js";import{n as h,t as g}from"./CG2fKszE.js";import{n as _,t as v}from"./I64YNqm0.js";import{n as y,t as b}from"./CDRwBReR.js";import{n as x,t as S}from"./C5a3sHGK.js";function C(e,c,d,f,p,m){let h=g,_=b;return r(),a(`div`,{class:n(m.classList)},[u(`div`,T,[d.headline?(r(),a(`div`,E,[u(`div`,{class:n(m.containerValue)},[t(h,{level:m.headlineLevelValue,text:d.headline,classes:m.headlineClassesValue,"data-utility-animation-step":`1`,ref:`headline`},null,8,[`level`,`text`,`classes`]),d.subline?(r(),a(`div`,{key:0,class:n(m.sublineClassesValue),innerHTML:d.subline,"data-utility-animation-step":`1`,ref:`subline`},null,10,D)):l(``,!0)],2)])):l(``,!0),u(`div`,{class:n(m.checkCardsContainerClass),"data-utility-animation-step":`1`,ref:`container`},[(r(!0),a(s,null,i(d.checks,(e,t)=>(r(),a(`div`,{key:t,class:n(m.itemClass)},[m.hasProducts?(r(),o(_,{key:0,product:e.product,title:e.title,tag:e.tag,blogtitlepic:e.picture},null,8,[`product`,`title`,`tag`,`blogtitlepic`])):(r(),o(_,{key:1,url:e.url,title:e.title,blogtitlepic:e.picture,excerpt:e.subline,"sub-points":e.subpoints,scope:e.scope,footer:e.footer,cta:e.cta,long:`true`},null,8,[`url`,`title`,`blogtitlepic`,`excerpt`,`sub-points`,`scope`,`footer`,`cta`]))],2))),128))],2)])],2)}var w,T,E,D,O;function k(){return(k=e((()=>{h(),y(),d(),_(),c(),p(),w={tagName:`check-card`,computed:{classList(){return[`check-card vue-component`,this.hasProducts?`check-card--products`:null,this.classes?this.classes:null]},checkCardsContainerClass(){return[`check-card__container utility-animation fade-in-bottom js-slick-carousel slick--single-list`]},containerValue(){return`col-lg-12 col-md-10 ${this.spacing?this.spacing:``} mb-9`},headlineLevelValue(){return this.headlineLevel?this.headlineLevel:`h3`},headlineClassesValue(){return`h2-font-size utility-animation fade-in-bottom ${this.headlineClasses?this.headlineClasses:``} ${this.subline?`mb-10`:``}`},sublineClassesValue(){return`check-card__subline utility-animation fade-in-bottom e w-lg-65 ${this.sublineClasses?this.sublineClasses:`font-size-2`}`},itemClass(){return`check-card__slide`},hasProducts(){return this.checks[0]?.product},carouselOptions(){let e=this.hasProducts?2:3;return{slidesToShow:e,slidesToScroll:e,prevArrow:`<span class="slick__arrow-left rounded-circle"></span>`,nextArrow:`<span class="slick__arrow-right rounded-circle"></span>`,dots:this.checks.length>e,centerMode:!1,dotsClass:`slick-pagination is-default`,responsive:[{breakpoint:1200,settings:{slidesToShow:2,slidesToScroll:2,dots:this.checks.length>2}},{breakpoint:992,settings:{centerMode:!0,infinite:!0,centerPadding:this.hasProducts?`37px`:`20px`,slidesToShow:1,slidesToScroll:1,dots:this.checks.length>1}},{breakpoint:768,settings:{centerMode:!0,infinite:!1,centerPadding:`20px`,slidesToShow:1,slidesToScroll:1,dots:this.checks.length>1}},{breakpoint:576,settings:{centerMode:!0,infinite:!1,centerPadding:`20px`,slidesToShow:1,slidesToScroll:1,dots:this.checks.length>1}}]}}},mounted(){f.initSlickSlider(this.$refs.container,this.carouselOptions),this.$refs.headline&&v.init([this.$refs.headline]),this.$refs.subline&&v.init([this.$refs.subline]),this.$refs.container&&v.init([this.$refs.container])},methods:{},props:{headline:String,headlineLevel:String,headlineClasses:String,subline:String,sublineClasses:String,spacing:String,checks:{default:null},classes:String}},T={class:`container`},E={key:0,class:`row`},D=[`innerHTML`],O=Object.assign(m(w,[[`render`,C],[`__scopeId`,`data-v-138f793e`]]),{__name:`CheckCard`}),w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`check-card`,description:``,tags:{},props:[{name:`headline`,type:{name:`string`}},{name:`headlineLevel`,type:{name:`string`}},{name:`headlineClasses`,type:{name:`string`}},{name:`subline`,type:{name:`string`}},{name:`sublineClasses`,type:{name:`string`}},{name:`spacing`,type:{name:`string`}},{name:`checks`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`classes`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/check-card.vue`]})})))()}var A,j,M,N;function P(){return(P=e((()=>{k(),x(),A={component:O,argTypes:{headline:{description:`Headline of Check Cards`,type:`string`},level:{description:`Headline Level of Check Cards`,control:{type:`text`},type:{summary:`Headline Levels`,detail:`h1, h2, h3, h4`}},headlineClasses:{description:`Headline Classes of Check Cards`,type:`string`},subline:{description:`Subline of Check Cards`,type:`string`},sublineClasses:{description:`Subline Classes of Check Cards`,type:`string`},spacing:{description:`Adds helper classes for the spacing`,control:{type:`text`},type:{summary:`Bootstrap Spacing`,detail:`space-bottom-1, space-bottom-2, space-top-1, space-top-2`}},checks:{description:`Checks Content`,control:{type:`array`},required:!0}},title:`Components/Check Card`},j={args:{checks:S,headline:`Wir checken jetzt ihre IT-Sicherheit on Premises und in der Cloud`,level:`h2`,headlineClasses:`text-black`,subline:`<strong>In Zusammenarbeit mit Microsoft sind verschiedene </strong>Video Casestudies im Rahmen useres '100% Cloud' Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung`}},M={args:{headline:`Plan comparison`,level:`h2`,headlineClasses:`bold text-black text-center`,checks:[{title:`Unified Contact`,picture:`products/unified-contacts/unified-contacts-products-header.png`,product:[{title:`Tenant`,subpoints:[{subpoint:`Runs in your tenant (SaaS)`}]},{title:`Contact Sources`,subpoints:[{subpoint:`Azure AD users & contacts`},{included:!0,subpoint:`Personal Exchange Online contacts`},{subpoint:`SharePoint Online list`}]},{title:`Other`,subpoints:[{included:!0,subpoint:`Support service`},{subpoint:`Favorite contacts list`}]}]},{title:`Unified Contact`,tag:{text:`Free`,color:`var(--color-black)`,bgColor:`var(--color-uc-yellow)`},picture:`products/unified-contacts/unified-contacts-products-header.png`,product:[{title:`Tenant`,subpoints:[{included:!0,subpoint:`Runs in your tenant (SaaS)`}]},{title:`Contact Sources`,subpoints:[{subpoint:`Azure AD users & contacts`},{included:!0,subpoint:`Personal Exchange Online contacts`},{subpoint:`SharePoint Online list`}]},{title:`Other`,subpoints:[{included:!0,subpoint:`Support service`},{subpoint:`Favorite contacts list`}]}]}]}},N=[`CheckCard`,`Products`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    checks: Checks,
    headline: 'Wir checken jetzt ihre IT-Sicherheit on Premises und in der Cloud',
    level: 'h2',
    headlineClasses: 'text-black',
    subline: "<strong>In Zusammenarbeit mit Microsoft sind verschiedene </strong>Video Casestudies im Rahmen useres '100% Cloud' Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung"
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    headline: 'Plan comparison',
    level: 'h2',
    headlineClasses: 'bold text-black text-center',
    checks: [{
      title: 'Unified Contact',
      picture: 'products/unified-contacts/unified-contacts-products-header.png',
      product: [{
        title: 'Tenant',
        subpoints: [{
          subpoint: 'Runs in your tenant (SaaS)'
        }]
      }, {
        title: 'Contact Sources',
        subpoints: [{
          subpoint: 'Azure AD users & contacts'
        }, {
          included: true,
          subpoint: 'Personal Exchange Online contacts'
        }, {
          subpoint: 'SharePoint Online list'
        }]
      }, {
        title: 'Other',
        subpoints: [{
          included: true,
          subpoint: 'Support service'
        }, {
          subpoint: 'Favorite contacts list'
        }]
      }]
    }, {
      title: 'Unified Contact',
      tag: {
        text: 'Free',
        color: 'var(--color-black)',
        bgColor: 'var(--color-uc-yellow)'
      },
      picture: 'products/unified-contacts/unified-contacts-products-header.png',
      product: [{
        title: 'Tenant',
        subpoints: [{
          included: true,
          subpoint: 'Runs in your tenant (SaaS)'
        }]
      }, {
        title: 'Contact Sources',
        subpoints: [{
          subpoint: 'Azure AD users & contacts'
        }, {
          included: true,
          subpoint: 'Personal Exchange Online contacts'
        }, {
          subpoint: 'SharePoint Online list'
        }]
      }, {
        title: 'Other',
        subpoints: [{
          included: true,
          subpoint: 'Support service'
        }, {
          subpoint: 'Favorite contacts list'
        }]
      }]
    }]
  }
}`,...M.parameters?.docs?.source}}}})))()}P();export{j as CheckCard,M as Products,N as __namedExportsOrder,A as default};