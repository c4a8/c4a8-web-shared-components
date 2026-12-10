import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,L as a,S as o,T as s,b as c,f as l,kt as u,rt as d,t as f,x as p,y as m}from"./CTyid2q9.js";import{n as h,t as g}from"./BlktTywD.js";import{a as _,i as v}from"./CEoodNUQ.js";import{n as y,t as b}from"./BCYO24M3.js";import{n as x,t as S}from"./CSZYbKiO.js";import{n as C,t as w}from"./DFDX56wt.js";function T(e,f,h,g,_,v){let y=b,x=C,w=S;return r(),o(`section`,{class:n([v.containerClasses,`col-lg-8 row-mt-4 mx-auto justify-content-center container`])},[h.headline?(r(),c(y,{key:0,level:`h`+h.headlineLevel,class:`space-bottom-1`},{default:d(()=>[s(u(h.headline),1)]),_:1},8,[`level`])):p(``,!0),h.subline?(r(),o(`div`,D,u(h.subline),1)):p(``,!0),m(`div`,O,[h.contents?(r(!0),o(l,{key:0},i(v.slicedContents,(e,i)=>(r(),o(`div`,{key:i,class:n([v.columnClass,`testimonial-grid__content-block`])},[t(x,a({ref_for:!0},e),null,16)],2))),128)):p(``,!0)]),v.showCta?(r(),o(`div`,k,[t(w,{text:v.toggleCtaText,skin:h.cta.skin,monochrome:h.cta.monochrome,onClick:v.toggleLimit},null,8,[`text`,`skin`,`monochrome`,`onClick`])])):p(``,!0)],2)}var E,D,O,k,A;function j(){return(j=e((()=>{y(),w(),x(),h(),f(),_(),E={tagName:`testimonial-grid`,props:{spacing:{type:String,default:`space-top-2 space-bottom-2`},headline:{type:String,default:null},headlineLevel:{type:Number,default:2},subline:{type:String,default:null},contents:{type:Array,required:!0},bgColor:{type:String,default:null},bgColorHover:{type:String,default:null},cta:{type:Object,default:()=>({text:null,toggleText:null,href:null})},limit:{type:Number,default:4},maxLimit:{type:Number,default:10},gridSize:{type:Number,default:2}},data(){return{toggleLimitValue:this.limit,limitValue:this.limit,lang:g.getLang(),isMobile:g.isBelowBreakpoint(`md`)}},mounted(){this.isMobile&&(this.limitValue=3,this.toggleLimitValue=this.limitValue);let e={en:{text:`Show more`,toggleText:`Show less`},de:{text:`Mehr anzeigen`,toggleText:`Weniger anzeigen`},es:{text:`Mostrar más`,toggleText:`Mostrar menos`}},t=e[this.lang]||e.en;this.cta.text??(this.cta.text=t.text),this.cta.toggleText??(this.cta.toggleText=t.toggleText)},computed:{containerClasses(){return[this.spacing]},columnClass(){return`col-lg-`+12/this.gridSize},toggleCtaText(){return this.toggleLimitValue===this.limitValue?this.cta.text:this.cta.toggleText},slicedContents(){return this.contents.slice(0,this.toggleLimitValue)},showCta(){return this.contents.length>this.limitValue}},methods:{toggleLimit(){this.toggleLimitValue=this.toggleLimitValue===this.limitValue?this.maxLimit:this.limitValue}}},D={key:1,class:`testimonial-grid__subline`},O={class:`row`},k={key:2,class:`testimonial-grid__cta d-flex justify-content-center mx-auto`},A=Object.assign(v(E,[[`render`,T]]),{__name:`TestimonialGrid`}),E.__docgenInfo=Object.assign({displayName:E.name??E.__name},{exportName:`default`,displayName:`testimonial-grid`,description:``,tags:{},props:[{name:`spacing`,type:{name:`string`},defaultValue:{func:!1,value:`'space-top-2 space-bottom-2'`}},{name:`headline`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`headlineLevel`,type:{name:`number`},defaultValue:{func:!1,value:`2`}},{name:`subline`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`contents`,type:{name:`array`},required:!0},{name:`bgColor`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`bgColorHover`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`cta`,type:{name:`object`},defaultValue:{func:!1,value:`{
  text: null,
  toggleText: null,
  href: null
}`}},{name:`limit`,type:{name:`number`},defaultValue:{func:!1,value:`4`}},{name:`maxLimit`,type:{name:`number`},defaultValue:{func:!1,value:`10`}},{name:`gridSize`,type:{name:`number`},defaultValue:{func:!1,value:`2`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/testimonial-grid.vue`]})})))()}var M,N,P;function F(){return(F=e((()=>{j(),M={title:`Components/Testimonial Grid`,component:A,argTypes:{}},N={args:{headline:`Menschen bei glueckkanja`,subline:`In unserer Reihe "Inside glueckkanja" stellen sich Mitarbeitende vor und gewähren spannende Einblicke in ihre Aufgaben.`,cta:{text:`Weitere Stories ansehen`,toggleText:`Weniger anzeigen`,href:`https://www.glueckkanja.com`,skin:`secondary`,monochrome:!0},contents:[{name:`Max Mustermann`,title:`Developer`,video:{lightbox:!0,large:!0,thumb:`/thumbs/thumb-avd-foundation-webcast.jpg`,alt:`Video Casestudy Franz Haniel`,id:`0U_mV706VKI`},bgColor:`var(--color-gk-light-blue)`},{name:`Matti Puolitaival`,title:`Designer`,img:{img:`/people/testimonials/matti-puolitaival.png`,cloudinary:!0,alt:`lorem ipsum`},bgColor:`var(--color-gk-light-blue)`},{href:`glueckkanja.com`,name:`Sophie Luna`,title:`HR Specialist`,img:{img:`/people/people-sophie-luna.png`,cloudinary:!0,alt:`lorem ipsum`}},{name:`John Doe`,title:`Project Manager`,video:{lightbox:!0,large:!0,thumb:`/thumbs/thumb-avd-foundation-webcast.jpg`,alt:`Video Casestudy Franz Haniel`,id:`0U_mV706VKI`},bgColor:`var(--color-gk-light-blue)`},{name:`Erika Musterfrau`,title:`HR Manager`,video:{thumb:`/thumbs/thumb-avd-foundation-webcast.jpg`,id:`0U_mV706VKI`,fullWidth:!0},bgColor:`var(--color-gk-light-blue)`,bgColor:`var(--color-gk-light-blue)`},{name:`Jane Doe`,title:`Azure Specialist`,video:{lightbox:!0,large:!0,thumb:`/thumbs/thumb-avd-foundation-webcast.jpg`,alt:`Video Casestudy Franz Haniel`,id:`0U_mV706VKI`},bgColor:`var(--color-gk-light-blue)`},{name:`John Smith`,title:`Cloud Architect`,video:{lightbox:!0,large:!0,thumb:`/thumbs/thumb-avd-foundation-webcast.jpg`,alt:`Video Casestudy Franz Haniel`,id:`0U_mV706VKI`},bgColor:`var(--color-gk-light-blue)`}]}},P=[`TestimonialGrid`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    headline: 'Menschen bei glueckkanja',
    subline: 'In unserer Reihe "Inside glueckkanja" stellen sich Mitarbeitende vor und gewähren spannende Einblicke in ihre Aufgaben.',
    cta: {
      text: 'Weitere Stories ansehen',
      toggleText: 'Weniger anzeigen',
      href: 'https://www.glueckkanja.com',
      skin: 'secondary',
      monochrome: true
    },
    contents: [{
      name: 'Max Mustermann',
      title: 'Developer',
      video: {
        lightbox: true,
        large: true,
        thumb: '/thumbs/thumb-avd-foundation-webcast.jpg',
        alt: 'Video Casestudy Franz Haniel',
        id: '0U_mV706VKI'
      },
      bgColor: 'var(--color-gk-light-blue)'
    }, {
      name: 'Matti Puolitaival',
      title: 'Designer',
      img: {
        img: '/people/testimonials/matti-puolitaival.png',
        cloudinary: true,
        alt: 'lorem ipsum'
      },
      bgColor: 'var(--color-gk-light-blue)'
    }, {
      href: 'glueckkanja.com',
      name: 'Sophie Luna',
      title: 'HR Specialist',
      img: {
        img: '/people/people-sophie-luna.png',
        cloudinary: true,
        alt: 'lorem ipsum'
      }
    }, {
      name: 'John Doe',
      title: 'Project Manager',
      video: {
        lightbox: true,
        large: true,
        thumb: '/thumbs/thumb-avd-foundation-webcast.jpg',
        alt: 'Video Casestudy Franz Haniel',
        id: '0U_mV706VKI'
      },
      bgColor: 'var(--color-gk-light-blue)'
    }, {
      name: 'Erika Musterfrau',
      title: 'HR Manager',
      video: {
        thumb: '/thumbs/thumb-avd-foundation-webcast.jpg',
        id: '0U_mV706VKI',
        fullWidth: true
      },
      bgColor: 'var(--color-gk-light-blue)',
      bgColor: 'var(--color-gk-light-blue)'
    }, {
      name: 'Jane Doe',
      title: 'Azure Specialist',
      video: {
        lightbox: true,
        large: true,
        thumb: '/thumbs/thumb-avd-foundation-webcast.jpg',
        alt: 'Video Casestudy Franz Haniel',
        id: '0U_mV706VKI'
      },
      bgColor: 'var(--color-gk-light-blue)'
    }, {
      name: 'John Smith',
      title: 'Cloud Architect',
      video: {
        lightbox: true,
        large: true,
        thumb: '/thumbs/thumb-avd-foundation-webcast.jpg',
        alt: 'Video Casestudy Franz Haniel',
        id: '0U_mV706VKI'
      },
      bgColor: 'var(--color-gk-light-blue)'
    }]
  }
}`,...N.parameters?.docs?.source}}}})))()}F();export{N as TestimonialGrid,P as __namedExportsOrder,M as default};