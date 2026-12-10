import{n as e}from"./B_0XZfqm.js";import{Dt as t,E as n,G as r,J as i,L as a,S as o,Y as s,b as c,f as l,kt as u,rt as d,t as f,x as p}from"./CTyid2q9.js";import{a as m,i as h}from"./CEoodNUQ.js";import{n as g,t as _}from"./CSZYbKiO.js";import{n as v,t as y}from"./CyMES808.js";import{n as b,t as x}from"./DNS2sM1m.js";import{n as S,t as C}from"./CbPZRfKB.js";function w(e,f,m,h,g,_){let y=v,x=b,C=S;return r(),c(C,null,{"lightbox-content":d(()=>[n(x,{"hide-background":!0,hideContainer:!0,options:_.sliderOptions,overflow:`true`,class:`col-10`},{default:d(()=>[(r(!0),o(l,null,i(m.images,t=>(r(),o(`div`,{key:e.index},[n(y,{cloudinary:t.cloudinary,img:t.img,class:`w-100 mx-auto`},null,8,[`cloudinary`,`img`]),t.caption?(r(),o(`div`,E,u(t.caption),1)):p(``,!0)]))),128))]),_:1},8,[`options`])]),default:d(()=>[m.variant===`noImg`?s(e.$slots,`default`,{},void 0,void 0,0):(r(),c(y,t(a({key:1},m.teaser?m.teaser:m.images[0])),null,16))]),_:3})}var T,E,D;function O(){return(O=e((()=>{y(),x(),C(),f(),m(),T={tagName:`lightbox-slider`,computed:{sliderOptions(){return{dots:!1,prevArrow:`<span class="slick__arrow-left rounded-circle bg-white"></span>`,nextArrow:`<span class="slick__arrow-right rounded-circle bg-white"></span>`}}},props:{variant:String,teaser:Object,images:Array}},E={key:0,class:`d-flex justify-content-center text-light font-size-1 py-4`},D=Object.assign(h(T,[[`render`,w]]),{__name:`LightboxSlider`}),T.__docgenInfo=Object.assign({displayName:T.name??T.__name},{exportName:`default`,displayName:`lightbox-slider`,description:``,tags:{},props:[{name:`variant`,type:{name:`string`}},{name:`teaser`,type:{name:`object`}},{name:`images`,type:{name:`array`}}],slots:[{name:`default`}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/lightbox-slider.vue`]})})))()}var k,A,j,M;function N(){return(N=e((()=>{O(),g(),k={component:D,title:`Components/LightboxSlider`},A={args:{teaser:{img:`/company/locations/Offenbach/_JR_8285-HDR.jpg`,cloudinary:!0},images:[{img:`/company/locations/Offenbach/_JR_8285-HDR.jpg`,cloudinary:!0,caption:`Photo 1`},{img:`/company/locations/Offenbach/gk-Sinclair.jpg`,cloudinary:!0,caption:`Photo 2`}]}},j={args:{variant:`noImg`,images:[{img:`/company/locations/Offenbach/_JR_8285-HDR.jpg`,cloudinary:!0,caption:`Photo 1`},{img:`/company/locations/Offenbach/gk-Sinclair.jpg`,cloudinary:!0,caption:`Photo 2`}]},render:e=>({components:{LightboxSliderComponent:D,Cta:_},setup(){return{args:e}},template:`
            <LightboxSliderComponent v-bind="args">
               <div class="d-flex" style="flex-direction: column; align-items: center; gap: 1rem;">
                   <cta variant="button" text="Click me to open the lightbox slider!" color="primary" size="large"/>
                   <p>This content is provided via <strong>slot</strong> using the <strong>"noImg"</strong>-variant</p>
                </div>
            </LightboxSliderComponent>
        `})},M=[`Default`,`NoImg`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    teaser: {
      img: "/company/locations/Offenbach/_JR_8285-HDR.jpg",
      cloudinary: true
    },
    images: [{
      img: "/company/locations/Offenbach/_JR_8285-HDR.jpg",
      cloudinary: true,
      caption: 'Photo 1'
    }, {
      img: "/company/locations/Offenbach/gk-Sinclair.jpg",
      cloudinary: true,
      caption: 'Photo 2'
    }]
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'noImg',
    images: [{
      img: "/company/locations/Offenbach/_JR_8285-HDR.jpg",
      cloudinary: true,
      caption: 'Photo 1'
    }, {
      img: "/company/locations/Offenbach/gk-Sinclair.jpg",
      cloudinary: true,
      caption: 'Photo 2'
    }]
  },
  render: args => ({
    components: {
      LightboxSliderComponent,
      Cta
    },
    setup() {
      return {
        args
      };
    },
    template: \`
            <LightboxSliderComponent v-bind="args">
               <div class="d-flex" style="flex-direction: column; align-items: center; gap: 1rem;">
                   <cta variant="button" text="Click me to open the lightbox slider!" color="primary" size="large"/>
                   <p>This content is provided via <strong>slot</strong> using the <strong>"noImg"</strong>-variant</p>
                </div>
            </LightboxSliderComponent>
        \`
  })
}`,...j.parameters?.docs?.source}}}})))()}N();export{A as Default,j as NoImg,M as __namedExportsOrder,k as default};