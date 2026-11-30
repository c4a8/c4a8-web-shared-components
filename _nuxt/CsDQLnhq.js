import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,S as a,f as o,kt as s,t as c,x as l,y as u}from"./CTyid2q9.js";import{a as d,i as f}from"./Dz4LTGy-.js";import{n as p,t as m}from"./CG2fKszE.js";import{n as h,t as g}from"./CqCZdlQ9.js";function _(e,c,d,f,p,g){let _=m,v=h;return r(),a(`div`,{class:n([`awards`,d.classes])},[u(`div`,y,[u(`div`,b,[u(`div`,{class:n(g.awardsColsValue)},[u(`div`,x,[t(_,{level:d.level,text:d.awards.headline,classes:g.headlineClasses},null,8,[`level`,`text`,`classes`])]),d.visualOnly?l(``,!0):(r(),a(`p`,S,s(d.awards.subline),1)),d.visualOnly?l(``,!0):(r(),a(`p`,C,s(d.awards.text),1))],2),d.visualOnly?l(``,!0):(r(),a(`div`,w,[(r(!0),a(o,null,i(d.awards.images,(e,n)=>(r(),a(`div`,{class:`mb-3 ml-lg-4 w-md-75`,key:n},[t(v,{img:e.image,alt:e.alt,cloudinary:!0},null,8,[`img`,`alt`])]))),128))]))]),d.visualOnly?(r(),a(`div`,T,[(r(!0),a(o,null,i(d.awards.images,(e,i)=>(r(),a(`div`,{class:n(`col-lg-${g.awardsCol} pt-8`),key:i},[u(`div`,E,[t(v,{img:e.image,alt:e.alt,cloudinary:!0},null,8,[`img`,`alt`])])],2))),128))])):l(``,!0)])],2)}var v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{p(),g(),c(),d(),v={tagName:`awards`,props:{awards:{type:Object,required:!0},level:{type:String,default:`h3`},visualOnly:{type:Boolean,default:!1},cols:{type:Number,default:3},classes:{type:String,default:`mt-8 mt-lg-10 space-bottom-2`}},computed:{awardsColsValue(){return this.visualOnly?`col-lg-12 justify-content-center`:`col-lg-6`},awardsCol(){return Math.floor(12/this.cols)},headlineClasses(){return`${this.awards.headlineClasses||`h2-font-size`} awards__headline`}}},y={class:`container`},b={class:`row`},x={class:`awards__header d-flex`},S={key:0,class:`my-2 font-size-2`},C={key:1,class:`mt-6 w-lg-75`},w={key:0,class:`col-lg-6 pt-8`},T={key:0,class:`row`},E={class:`mb-3 ml-1`},D=Object.assign(f(v,[[`render`,_]]),{__name:`Awards`}),v.__docgenInfo=Object.assign({displayName:v.name??v.__name},{exportName:`default`,displayName:`awards`,description:``,tags:{},props:[{name:`awards`,type:{name:`object`},required:!0},{name:`level`,type:{name:`string`},defaultValue:{func:!1,value:`'h3'`}},{name:`visualOnly`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`cols`,type:{name:`number`},defaultValue:{func:!1,value:`3`}},{name:`classes`,type:{name:`string`},defaultValue:{func:!1,value:`'mt-8 mt-lg-10 space-bottom-2'`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/awards.vue`]})})))()}var k,A,j,M;function N(){return(N=e((()=>{O(),k={component:D,argTypes:{awards:{description:`Award Object contains various Elements`,type:`object`},level:{description:`Headline Level`,type:`string`},visualOnly:{description:`Only Shows Visuals`,type:`boolean`},cols:{description:`Amount of Columns`,type:`number`}},title:`Components/Awards`},A={args:{visualOnly:!0,awards:{icon:`svg/award-star.svg`,alt:`award alt`,headline:`Auszeichnungen und Preise`,subline:`Holen Sie den maximalen Nutzen aus der Cloud für Ihr Unternehmen und profitieren Sie von dem fundierten Wissen und der langjährigen Erfahrung unserer glueckkanja Experten.`,text:`Mit unseren mehrfachen Microsoft Gold Kompetenzen, unserer Auszeichnung als Microsoft Security 20/20 Award Finalist für Security Advisory und mehrfachen Microsoft Partner of the Year Auszeichnungen können wir alle Microsoft Cloud Technologien mit weit überdurchschnittlicher Expertise und Erfahrung anbieten. Daher sind wir der ideale Partner für den Betrieb und die Überwachung Ihrer Microsoft 365 und Azure basierten Infrastruktur.`,images:[{image:`logos/msft-misa-mxdr.png`,alt:`Advanced Specialization Threat Protection`},{image:`logos/msft-advanced-specialization-security.png`,alt:`MISA Member`},{image:`logos/div-cyberwehr.png`,alt:`star`},{image:`logos/isg-2021CyberSecurityRisingStar.png`,alt:`star`}]}}},j={args:{cols:4,visualOnly:!0,awards:{icon:`svg/award-star.svg`,alt:`award alt`,headline:`Auszeichnungen und Preise`,headlineClasses:`h3-font-size`,subline:`Holen Sie den maximalen Nutzen aus der Cloud für Ihr Unternehmen und profitieren Sie von dem fundierten Wissen und der langjährigen Erfahrung unserer glueckkanja Experten.`,text:`Mit unseren mehrfachen Microsoft Gold Kompetenzen, unserer Auszeichnung als Microsoft Security 20/20 Award Finalist für Security Advisory und mehrfachen Microsoft Partner of the Year Auszeichnungen können wir alle Microsoft Cloud Technologien mit weit überdurchschnittlicher Expertise und Erfahrung anbieten. Daher sind wir der ideale Partner für den Betrieb und die Überwachung Ihrer Microsoft 365 und Azure basierten Infrastruktur.`,images:[{image:`logos/msft-misa-mxdr.png`,alt:`Advanced Specialization Threat Protection`},{image:`logos/msft-advanced-specialization-security.png`,alt:`MISA Member`},{image:`logos/div-cyberwehr.png`,alt:`star`},{image:`logos/isg-2021CyberSecurityRisingStar.png`,alt:`star`}]}}},M=[`Default`,`FourColumns`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    visualOnly: true,
    awards: {
      icon: 'svg/award-star.svg',
      alt: 'award alt',
      headline: 'Auszeichnungen und Preise',
      subline: 'Holen Sie den maximalen Nutzen aus der Cloud für Ihr Unternehmen und profitieren Sie von dem fundierten Wissen und der langjährigen Erfahrung unserer glueckkanja Experten.',
      text: 'Mit unseren mehrfachen Microsoft Gold Kompetenzen, unserer Auszeichnung als Microsoft Security 20/20 Award Finalist für Security Advisory und mehrfachen Microsoft Partner of the Year Auszeichnungen können wir alle Microsoft Cloud Technologien mit weit überdurchschnittlicher Expertise und Erfahrung anbieten. Daher sind wir der ideale Partner für den Betrieb und die Überwachung Ihrer Microsoft 365 und Azure basierten Infrastruktur.',
      images: [{
        image: 'logos/msft-misa-mxdr.png',
        alt: 'Advanced Specialization Threat Protection'
      }, {
        image: 'logos/msft-advanced-specialization-security.png',
        alt: 'MISA Member'
      }, {
        image: 'logos/div-cyberwehr.png',
        alt: 'star'
      }, {
        image: 'logos/isg-2021CyberSecurityRisingStar.png',
        alt: 'star'
      }]
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    cols: 4,
    visualOnly: true,
    awards: {
      icon: 'svg/award-star.svg',
      alt: 'award alt',
      headline: 'Auszeichnungen und Preise',
      headlineClasses: 'h3-font-size',
      subline: 'Holen Sie den maximalen Nutzen aus der Cloud für Ihr Unternehmen und profitieren Sie von dem fundierten Wissen und der langjährigen Erfahrung unserer glueckkanja Experten.',
      text: 'Mit unseren mehrfachen Microsoft Gold Kompetenzen, unserer Auszeichnung als Microsoft Security 20/20 Award Finalist für Security Advisory und mehrfachen Microsoft Partner of the Year Auszeichnungen können wir alle Microsoft Cloud Technologien mit weit überdurchschnittlicher Expertise und Erfahrung anbieten. Daher sind wir der ideale Partner für den Betrieb und die Überwachung Ihrer Microsoft 365 und Azure basierten Infrastruktur.',
      images: [{
        image: 'logos/msft-misa-mxdr.png',
        alt: 'Advanced Specialization Threat Protection'
      }, {
        image: 'logos/msft-advanced-specialization-security.png',
        alt: 'MISA Member'
      }, {
        image: 'logos/div-cyberwehr.png',
        alt: 'star'
      }, {
        image: 'logos/isg-2021CyberSecurityRisingStar.png',
        alt: 'star'
      }]
    }
  }
}`,...j.parameters?.docs?.source}}}})))()}N();export{A as Default,j as FourColumns,M as __namedExportsOrder,k as default};