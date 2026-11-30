import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,f as s,t as c,x as l,y as u}from"./CTyid2q9.js";import{a as d,i as f}from"./O-6xlBMV.js";import{n as p,t as m}from"./Byw4VbI1.js";import{n as h,t as g}from"./DcMbeAg3.js";import{n as _,t as v}from"./D_spf9wU.js";import{n as y,t as b}from"./I64YNqm0.js";import{n as x,t as S}from"./Cnl3Z_Vc.js";function C(e,c,d,f,p,h){let v=m,y=_,b=g;return d.iconBlocks?(r(),o(`div`,{key:0,class:n([`icon-blocks`,`utility-animation`,d.spacing,`container-fluid`,{"is-sticky-scroller":d.sticky}]),style:a({backgroundColor:d.iconBlocks.bgColor})},[u(`div`,T,[d.headline?(r(),o(`div`,E,[u(`div`,D,[t(v,{text:d.headline,level:d.level},null,8,[`text`,`level`])])])):l(``,!0),u(`div`,O,[(r(!0),o(s,null,i(d.iconBlocks.items,(e,i)=>(r(),o(`div`,{key:i,class:n([h.columnClass,`mb-5`,`mb-md-8`,`fade-in-bottom`]),"data-utility-animation-step":`1`,style:a({"--utility-animation-index":i+1})},[u(`div`,{class:n([`px-lg-3`,{"text-center":e.copy===``}])},[u(`figure`,{class:n([`max-w-15rem`,`mb-4`,{"mx-auto":e.copy===``}])},[t(y,{img:e.image,cloudinary:e.cloudinary,alt:d.iconBlocks.alt},null,8,[`img`,`cloudinary`,`alt`])],2),t(v,{text:e.headline,level:d.level,classes:d.classes},null,8,[`text`,`level`,`classes`]),u(`div`,{innerHTML:e.copy},null,8,k)],2)],6))),128))]),d.iconBlocks.cta?(r(),o(`div`,A,[t(b,{text:d.iconBlocks.cta.text,href:d.iconBlocks.cta.href,skin:d.iconBlocks.cta.skin,button:d.iconBlocks.cta.button},null,8,[`text`,`href`,`skin`,`button`])])):l(``,!0)])],6)):l(``,!0)}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{p(),v(),h(),x(),y(),c(),d(),w={tagName:`icon-blocks`,props:{iconBlocks:{type:Object,required:!0},level:{type:String,default:`h3`},classes:{type:String,default:`font-size-3 bold`},columns:{type:[Boolean,Number],default:!1},headline:{type:String,default:null},sticky:{type:Boolean,default:!1},spacing:{type:String,default:``}},computed:{columnClass(){if(this.columns){let e=12/this.columns,t=`col-md-${e}`;return e%2==0?`col-6 ${t}`:t}return`col-md-4`}},mounted(){this.sticky&&S.init([this.$el]),b.init([this.$el])}},T={class:`container space-2`},E={key:0,class:`row mt-5 mb-8 px-lg-3 fade-in-bottom`,"data-utility-animation-step":`1`},D={class:`col`},O={class:`row`},k=[`innerHTML`],A={key:1,class:`row justify-content-center mt-8`},j=Object.assign(f(w,[[`render`,C]]),{__name:`IconBlocks`}),w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`icon-blocks`,description:``,tags:{},props:[{name:`iconBlocks`,type:{name:`object`},required:!0},{name:`level`,type:{name:`string`},defaultValue:{func:!1,value:`'h3'`}},{name:`classes`,type:{name:`string`},defaultValue:{func:!1,value:`'font-size-3 bold'`}},{name:`columns`,type:{name:`boolean|number`},defaultValue:{func:!1,value:`false`}},{name:`headline`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`sticky`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`spacing`,type:{name:`string`},defaultValue:{func:!1,value:`''`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/icon-blocks.vue`]})})))()}var N,P,F,I,L,R;function z(){return(z=e((()=>{M(),N={title:`Components/Icon Blocks`,component:j,decorators:[e=>({components:{story:e},template:`
        <div>
          <story />
          <div style="height: 200vh;" class="dummy-content"></div>
        </div>
      `})]},P={args:{iconBlocks:{items:[{image:`assets/svg/logos/logo-windows10.svg`,alt:`Windows 10`,headline:`Windows 10`,copy:``},{image:`assets/svg/icons-large/icon-azure-ad.svg`,alt:`Azure Active Directory`,headline:`Azure Active Directory`,copy:``},{image:`assets/svg/icons-large/icon-msft-defender-for-endpoint-org.svg`,alt:`Microsoft Defender for Endpoint`,headline:`Microsoft Defender<br />for Endpoint`,copy:``},{image:`assets/svg/icons-large/icon-endpoint-manager.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`Endpoint Manager`,copy:``},{image:`assets/svg/icons-large/icon-m365-apps.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`Microsoft 365 Apps<br />for Enterprise`,copy:``},{image:`assets/svg/icons-large/icon-realmjoin.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`RealmJoin`,copy:``}]}}},F={args:{columns:4,classes:`h3-font-size`,iconBlocks:{cta:{text:`Button`,href:`javascript:void(0)`,skin:`primary`,button:!0},items:[{image:`assets/svg/logos/logo-windows10.svg`,alt:`Windows 10`,headline:`Windows 10`,copy:``},{image:`assets/svg/icons-large/icon-azure-ad.svg`,alt:`Azure Active Directory`,headline:`Azure Active Directory`,copy:``},{image:`assets/svg/icons-large/icon-msft-defender-for-endpoint-org.svg`,alt:`Microsoft Defender for Endpoint`,headline:`Microsoft Defender<br />for Endpoint`,copy:``},{image:`assets/svg/icons-large/icon-endpoint-manager.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`Endpoint Manager`,copy:``},{image:`assets/svg/icons-large/icon-m365-apps.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`Microsoft 365 Apps<br />for Enterprise`,copy:``},{image:`assets/svg/icons-large/icon-realmjoin.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`RealmJoin`,copy:``}]}}},I={args:{columns:4,classes:`font-size-1 bold`,sticky:!0,iconBlocks:{items:[{image:`assets/svg/logos/logo-windows10.svg`,alt:`Windows 10`,headline:`Windows 10`,copy:``},{image:`assets/svg/icons-large/icon-azure-ad.svg`,alt:`Azure Active Directory`,headline:`Azure Active Directory`,copy:``},{image:`assets/svg/icons-large/icon-msft-defender-for-endpoint-org.svg`,alt:`Microsoft Defender for Endpoint`,headline:`Microsoft Defender<br />for Endpoint`,copy:``},{image:`assets/svg/icons-large/icon-endpoint-manager.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`Endpoint Manager`,copy:``},{image:`assets/svg/icons-large/icon-m365-apps.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`Microsoft 365 Apps<br />for Enterprise`,copy:``},{image:`assets/svg/icons-large/icon-realmjoin.svg`,alt:`Endpoint gk-SecOfferingMDATPOnePager`,headline:`RealmJoin`,copy:``}]}}},L={args:{iconBlocks:{items:[{image:`assets/svg/logos/logo-windows10.svg`,alt:`Windows 10`,headline:`Windows 10`,copy:`
            <ul class="dashed">
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
            </ul>
          `},{image:`assets/svg/logos/logo-windows10.svg`,alt:`Windows 11`,headline:`Windows 11`,copy:`
            <ul class="dashed">
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
            </ul>
          `}]}}},R=[`IconBlocks`,`CustomColumnCount`,`HeadlineAndSticky`,`List`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    iconBlocks: {
      items: [{
        image: 'assets/svg/logos/logo-windows10.svg',
        alt: 'Windows 10',
        headline: 'Windows 10',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-azure-ad.svg',
        alt: 'Azure Active Directory',
        headline: 'Azure Active Directory',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-msft-defender-for-endpoint-org.svg',
        alt: 'Microsoft Defender for Endpoint',
        headline: 'Microsoft Defender<br />for Endpoint',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-endpoint-manager.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'Endpoint Manager',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-m365-apps.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'Microsoft 365 Apps<br />for Enterprise',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-realmjoin.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'RealmJoin',
        copy: ''
      }]
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    columns: 4,
    classes: 'h3-font-size',
    iconBlocks: {
      cta: {
        text: 'Button',
        href: 'javascript:void(0)',
        skin: 'primary',
        button: true
      },
      items: [{
        image: 'assets/svg/logos/logo-windows10.svg',
        alt: 'Windows 10',
        headline: 'Windows 10',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-azure-ad.svg',
        alt: 'Azure Active Directory',
        headline: 'Azure Active Directory',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-msft-defender-for-endpoint-org.svg',
        alt: 'Microsoft Defender for Endpoint',
        headline: 'Microsoft Defender<br />for Endpoint',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-endpoint-manager.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'Endpoint Manager',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-m365-apps.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'Microsoft 365 Apps<br />for Enterprise',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-realmjoin.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'RealmJoin',
        copy: ''
      }]
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    columns: 4,
    classes: 'font-size-1 bold',
    sticky: true,
    iconBlocks: {
      items: [{
        image: 'assets/svg/logos/logo-windows10.svg',
        alt: 'Windows 10',
        headline: 'Windows 10',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-azure-ad.svg',
        alt: 'Azure Active Directory',
        headline: 'Azure Active Directory',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-msft-defender-for-endpoint-org.svg',
        alt: 'Microsoft Defender for Endpoint',
        headline: 'Microsoft Defender<br />for Endpoint',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-endpoint-manager.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'Endpoint Manager',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-m365-apps.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'Microsoft 365 Apps<br />for Enterprise',
        copy: ''
      }, {
        image: 'assets/svg/icons-large/icon-realmjoin.svg',
        alt: 'Endpoint gk-SecOfferingMDATPOnePager',
        headline: 'RealmJoin',
        copy: ''
      }]
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    iconBlocks: {
      items: [{
        image: 'assets/svg/logos/logo-windows10.svg',
        alt: 'Windows 10',
        headline: 'Windows 10',
        copy: \`
            <ul class="dashed">
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
            </ul>
          \`
      }, {
        image: 'assets/svg/logos/logo-windows10.svg',
        alt: 'Windows 11',
        headline: 'Windows 11',
        copy: \`
            <ul class="dashed">
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
              <li>Lorem Ipsum </li>
            </ul>
          \`
      }]
    }
  }
}`,...L.parameters?.docs?.source}}}})))()}z();export{F as CustomColumnCount,I as HeadlineAndSticky,P as IconBlocks,L as List,R as __namedExportsOrder,N as default};