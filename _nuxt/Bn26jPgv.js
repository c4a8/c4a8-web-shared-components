import{n as e}from"./B_0XZfqm.js";import{A as t,Dt as n,E as r,Et as i,G as a,J as o,L as s,Ot as c,S as l,b as u,f as d,kt as f,rt as p,t as m,x as h,y as g}from"./CTyid2q9.js";import{n as _,t as v}from"./BlktTywD.js";import{a as y,i as b}from"./CEoodNUQ.js";import{n as x,t as S}from"./BCYO24M3.js";import{n as C,t as w}from"./CfdqX8-S.js";function T(e,m,_,v,y,b){let x=S,w=C;return a(),l(`div`,{class:i(b.classList),style:c(b.style)},[r(w,{class:`content-scroller__wrapper`},{default:p(()=>[g(`div`,D,[g(`div`,O,[g(`div`,k,[g(`div`,A,[g(`div`,j,[r(x,n(t(b.headlineValue)),null,16),_.subline?(a(),l(`p`,{key:0,class:i([`content-scroller__subline`,_.sublineClasses])},f(_.subline),3)):h(``,!0)])])]),g(`div`,M,[g(`div`,N,[g(`div`,P,[(a(!0),l(d,null,o(b.blocksValue,(e,t)=>(a(),l(`section`,{class:i([`content-scroller__block`,{"is-left":e.isLeft}]),key:t,ref_for:!0,ref:`block`,style:c(b.calcBlockStyle(t))},[g(`main`,null,[g(`div`,F,[e.headline?(a(),u(x,s({key:0,ref_for:!0},e.headline,{level:e.headline.level||`h3`,classes:`content-scroller__block-headline`}),null,16,[`level`])):h(``,!0),g(`p`,I,f(e.content),1)])])],6))),128))])],512)])])])]),_:1}),m[0]||=g(`div`,{class:`content-scroller__background`},null,-1)],6)}var E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{x(),w(),_(),m(),y(),E={tagName:`content-scroller`,data(){return{blockScrollPercentage:[],scrollDistancePercentage:0,minHeight:0,blockCount:0,isScrolledUpOut:!1,isScrolledDownOut:!1}},computed:{classList(){return[`content-scroller vue-component`,this.overlappingSizeValue,this.skin?`content-scroller--${this.skin}`:``]},blocksValue(){return v.getJSON(this.blocks)},headlineValue(){let e=v.getJSON(this.headline);return{...e,level:e.level||`h2`,classes:`content-scroller__headline ${e.classes||`h3-font-size`}`}},overlappingSizeValue(){return this.overlappingSize||this.skin||`mt-md-n10`},style(){return{"--content-scroller-min-height":`${this.minHeight}px`}}},props:{headline:{default:null},subline:{type:String,default:``},sublineClasses:{type:String,default:null},blocks:Array,overlappingSize:String,skin:{type:String,default:``}},mounted(){this.calcBlockCount(),this.$nextTick(()=>{this.handleResize()}),window.addEventListener(`scroll`,this.handleScroll),window.addEventListener(`resize`,this.handleResize)},beforeDestroy(){window.removeEventListener(`scroll`,this.handleScroll),window.removeEventListener(`resize`,this.handleResize)},methods:{handleScroll(){this.calcScrollDistancePercentage(),this.updateBlocks()},handleResize(){this.calcMinHeight(),this.handleScroll()},resetIsScrolledUpOut(){let e=this.$refs.block;e&&(e.forEach((e,t)=>{this.setBlockMinPercentage(t)}),this.isScrolledUpOut=!0)},resetIsScrolledDownOut(){let e=this.$refs.block;e&&(e.forEach((e,t)=>{this.setBlockMaxPercentage(t)}),this.isScrolledDownOut=!0)},setBlockMaxPercentage(e){this.blockScrollPercentage[e]=100},setBlockMinPercentage(e){this.blockScrollPercentage[e]=0},updateBlocks(){if(!this.isScrolledUpOut&&this.scrollDistancePercentage<=0)return this.resetIsScrolledUpOut();if(!this.isScrolledDownOut&&this.scrollDistancePercentage>=100)return this.resetIsScrolledDownOut();if(this.scrollDistancePercentage<=0||this.scrollDistancePercentage>=100)return;this.isScrolledUpOut=!1,this.isScrolledDownOut=!1;let e=100/this.blockCount,t=this.$refs.block;t&&t.forEach((t,n)=>{let r=n*e,i=(n+1)*e;if(this.scrollDistancePercentage>=r&&this.scrollDistancePercentage<=i){let t=(this.scrollDistancePercentage-r)/e*100;this.blockScrollPercentage[n]=t}else this.scrollDistancePercentage<r?this.setBlockMinPercentage(n):this.scrollDistancePercentage>i&&this.setBlockMaxPercentage(n)})},getViewportHeight(){return window.innerHeight},calcScrollDistancePercentage(){let e=this.$el,t=window.scrollY,n=e.getBoundingClientRect().top+window.scrollY,r=e.offsetHeight/2,i=0;t>=n&&(i=(t-n)/r*100),this.scrollDistancePercentage=i},calcBlockCount(){let e=this.blocks.length;e&&(this.blockCount=e)},calcBlockStyle(e){return[{"--content-scroller-block-scroll-percentage":this.blockScrollPercentage[e]}]},calcMinHeight(){let e=this.$refs.placeholder;e&&(this.minHeight=e.offsetHeight)}}},D={class:`content-scroller__row`},O={class:`content-scroller__grid col`},k={class:`content-scroller__content-wrapper`},A={class:`content-scroller__content`},j={class:`content-scroller__header`},M={class:`content-scroller__blocks`},N={class:`content-scroller__blocks-placeholder`,ref:`placeholder`},P={class:`content-scroller__blocks-frame`},F={class:`content-scroller__block-space`},I={class:`content-scroller__block-content`},L=Object.assign(b(E,[[`render`,T]]),{__name:`ContentScroller`}),E.__docgenInfo=Object.assign({displayName:E.name??E.__name},{exportName:`default`,displayName:`content-scroller`,description:``,tags:{},props:[{name:`headline`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`subline`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`sublineClasses`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`blocks`,type:{name:`array`}},{name:`overlappingSize`,type:{name:`string`}},{name:`skin`,type:{name:`string`},defaultValue:{func:!1,value:`''`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/content-scroller.vue`]})})))()}var z,B,V,H;function U(){return(U=e((()=>{R(),z={component:L,argTypes:{},title:`Components/Content Scroller`},B={args:{headline:{text:`Egal, welcher Weg Sie in die Cloud führt. Wir bringen Sie mit Azure ans Ziel.`},blocks:[{headline:{text:`Ist Ihre Infrastruktur fit für die Cloud?`},content:`Mit Blick auf das Tempo von Produkt- und Prozessdigitalisierung ist der Umstieg auf die Cloud für Unternehmen nur eine Frage der Zeit. Um die Technologie effizient und effektiv zu nutzen, muss Ihre Infrastruktur jedoch bereit dafür sein.`},{headline:{text:`Wir decken das komplette Azure Ökosystem ab`},content:`Infrastruktur, DevOps, Anwendungsentwicklung und Sicherheit – mit den Managed Services von glueckkanja erhalten Sie ein Komplettpaket, um das Maximum aus der Cloud herauszuholen`},{headline:{text:`Von der Planung bis zum Betrieb`},content:`123`},{headline:{text:`Der Partner an Ihrer Seite`},content:`Als Microsoft Advanced Specialization Partner unterstützen wir Sie mit umfangreichem Fachwissen bei all Ihren Vorhaben rund um die Cloud und stellen sicher, dass Sie stets von den bestmöglichen Technologien profitieren.`}]}},V={args:{headline:{text:`Ihr seid einer Ransomware-Attacke zum Opfer gefallen?`},subline:`Regel Nummer 1: keine Panik. Wir verraten euch, welche Fragen im Fall einer erfolgreichen Cyberattacke aufkommen und wie AzERE diese beantworten würde:`,sublineClasses:`mt-lg-10 font-size-3 light wide`,blocks:[{headline:{text:`Ist Ihre Infrastruktur fit für die Cloud?`},content:`Mit Blick auf das Tempo von Produkt- und Prozessdigitalisierung ist der Umstieg auf die Cloud für Unternehmen nur eine Frage der Zeit. Um die Technologie effizient und effektiv zu nutzen, muss Ihre Infrastruktur jedoch bereit dafür sein.`},{headline:{text:`Wir decken das komplette Azure Ökosystem ab`},content:`Infrastruktur, DevOps, Anwendungsentwicklung und Sicherheit – mit den Managed Services von glueckkanja erhalten Sie ein Komplettpaket, um das Maximum aus der Cloud herauszuholen`},{headline:{text:`Von der Planung bis zum Betrieb`},content:`123`},{headline:{text:`Der Partner an Ihrer Seite`},content:`Als Microsoft Advanced Specialization Partner unterstützen wir Sie mit umfangreichem Fachwissen bei all Ihren Vorhaben rund um die Cloud und stellen sicher, dass Sie stets von den bestmöglichen Technologien profitieren.`}]}},H=[`ContentScroller`,`ContentScrollerSubline`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    headline: {
      text: 'Egal, welcher Weg Sie in die Cloud führt. Wir bringen Sie mit Azure ans Ziel.'
    },
    blocks: [{
      headline: {
        text: 'Ist Ihre Infrastruktur fit für die Cloud?'
      },
      content: 'Mit Blick auf das Tempo von Produkt- und Prozessdigitalisierung ist der Umstieg auf die Cloud für Unternehmen nur eine Frage der Zeit. Um die Technologie effizient und effektiv zu nutzen, muss Ihre Infrastruktur jedoch bereit dafür sein.'
    }, {
      headline: {
        text: 'Wir decken das komplette Azure Ökosystem ab'
      },
      content: 'Infrastruktur, DevOps, Anwendungsentwicklung und Sicherheit – mit den Managed Services von glueckkanja erhalten Sie ein Komplettpaket, um das Maximum aus der Cloud herauszuholen'
    }, {
      headline: {
        text: 'Von der Planung bis zum Betrieb'
      },
      content: '123'
      // content:
      // 'Wir beraten Sie nicht nur bei dem Aufbau Ihrer Cloud-Strategie oder der Auswahl der passenden Microsoft Technologien. Wir implementieren diese auch in Ihr Unternehmen und stellen als Managed Service eine optimale Nutzung sicher.',
    }, {
      headline: {
        text: 'Der Partner an Ihrer Seite'
      },
      content: 'Als Microsoft Advanced Specialization Partner unterstützen wir Sie mit umfangreichem Fachwissen bei all Ihren Vorhaben rund um die Cloud und stellen sicher, dass Sie stets von den bestmöglichen Technologien profitieren.'
    }]
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    headline: {
      text: 'Ihr seid einer Ransomware-Attacke zum Opfer gefallen?'
    },
    subline: 'Regel Nummer 1: keine Panik. Wir verraten euch, welche Fragen im Fall einer erfolgreichen Cyberattacke aufkommen und wie AzERE diese beantworten würde:',
    sublineClasses: 'mt-lg-10 font-size-3 light wide',
    blocks: [{
      headline: {
        text: 'Ist Ihre Infrastruktur fit für die Cloud?'
      },
      content: 'Mit Blick auf das Tempo von Produkt- und Prozessdigitalisierung ist der Umstieg auf die Cloud für Unternehmen nur eine Frage der Zeit. Um die Technologie effizient und effektiv zu nutzen, muss Ihre Infrastruktur jedoch bereit dafür sein.'
    }, {
      headline: {
        text: 'Wir decken das komplette Azure Ökosystem ab'
      },
      content: 'Infrastruktur, DevOps, Anwendungsentwicklung und Sicherheit – mit den Managed Services von glueckkanja erhalten Sie ein Komplettpaket, um das Maximum aus der Cloud herauszuholen'
    }, {
      headline: {
        text: 'Von der Planung bis zum Betrieb'
      },
      content: '123'
    }, {
      headline: {
        text: 'Der Partner an Ihrer Seite'
      },
      content: 'Als Microsoft Advanced Specialization Partner unterstützen wir Sie mit umfangreichem Fachwissen bei all Ihren Vorhaben rund um die Cloud und stellen sicher, dass Sie stets von den bestmöglichen Technologien profitieren.'
    }]
  }
}`,...V.parameters?.docs?.source}}}})))()}U();export{B as ContentScroller,V as ContentScrollerSubline,H as __namedExportsOrder,z as default};