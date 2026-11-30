import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,T as s,b as c,f as l,kt as u,rt as d,t as f,x as p,y as m}from"./CTyid2q9.js";import{a as h,i as g}from"./CKi82ntb.js";import{n as _,t as v}from"./BfhHjGfN.js";import{n as y,t as b}from"./CzpUIRnF.js";function x(e,f,h,g,_,y){let x=v,S=b;return r(),o(`div`,null,[m(`div`,{class:n([y.tableHideContainer?`mb-8`:`container`,`mt-8 mt-lg-10`])},[m(`div`,{class:n([y.tableHideContainer?``:`row`])},[m(`div`,{class:n([`table-responsive`,h.classes])},[t(x,{level:`h2`,class:`space-bottom-1`},{default:d(()=>[s(u(h.headline),1)]),_:1}),h.agenda?(r(),o(`table`,C,[(r(!0),o(l,null,i(h.table,e=>(r(),o(`tr`,{key:e.id},[m(`td`,null,[m(`span`,null,u(e.timeFrom),1),e.timeTo?(r(),o(`span`,w,` - `+u(e.timeTo),1)):p(``,!0),f[0]||=m(`br`,null,null,-1),m(`strong`,null,u(e.title),1),f[1]||=m(`br`,null,null,-1),e.speaker?(r(),o(`em`,{key:1,style:a(e.highlight?`--color-highlight-underline: var(--color-gk-yellow)`:`--color-highlight-underline: null`),class:`highlight-underline`},u(e.speaker),5)):p(``,!0),m(`p`,null,u(e.description),1)])]))),128))])):p(``,!0),m(`table`,{class:n([`v-table table`,h.sticky?`sticky`:``,y.styleClass])},[h.head&&h.table.length?(r(),o(`thead`,T,[m(`tr`,null,[h.sticky?(r(),o(`th`,{key:0,class:`stickyColumn col-3 col-lg-4 py-3 font-size-1`,innerHTML:h.table[0][0],ref:`headSticky`},null,8,E)):p(``,!0),(r(!0),o(l,null,i(h.sticky?h.table[0].length-1:h.table[0],(e,t)=>(r(),o(`th`,{key:`head-`+t,innerHTML:h.sticky?h.table[0][t+1]:e},null,8,D))),128))])],512)):p(``,!0),m(`tbody`,null,[(r(!0),o(l,null,i(y.tableRows,(e,t)=>(r(),o(`tr`,{key:`row-`+t},[h.sticky?(r(),o(`td`,{key:0,class:`stickyColumn col-3 col-lg-4`,innerHTML:y.tableRows[t][0]},null,8,O)):p(``,!0),(r(!0),o(l,null,i(h.sticky?e.length-1:e,(n,i)=>(r(),o(`td`,{key:`cell-`+t+`-`+i},[[`check`,`x`].includes(e[n])?(r(),c(S,{key:0,icon:e[n]===`check`?`check-mark`:`x-mark`,color:`var(--color-black)`,size:`medium`},null,8,[`icon`])):(r(),o(`div`,{key:1,innerHTML:h.sticky?h.table[t+1][i+1]:n},null,8,k))]))),128))]))),128))])],2)],2)],2)],2)])}var S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{_(),y(),f(),h(),S={tagName:`v-table`,props:{headline:{type:String,default:null},table:{type:Array,required:!0},hideContainer:{type:Boolean,default:!1},theme:{type:String,default:`striped`},classes:{type:String,default:``},head:{type:Boolean,default:!1},agenda:{type:Boolean,default:!1},sticky:{type:Boolean,default:!1},headBg:{type:String},headColor:{type:String},bgImg:{type:String}},mounted(){this.setStyle()},methods:{setStyle(){this.$refs.head&&(this.$refs.head.style.backgroundColor=this.headBg,this.$refs.head.style.color=this.headColor),this.$refs.headSticky&&(this.$refs.head.style.backgroundColor=this.bgImg?`transparent`:this.headBg,this.$refs.head.style.backgroundImage=this.bgImg?`url(${this.bgImg})`:`none`,this.$refs.head.style.backgroundSize=this.bgImg?`100% 100%`:``,this.$refs.headSticky.style.background=this.bgImg?`var(--color-gk-white)`:``)}},computed:{tableHideContainer(){return this.hideContainer},styleClass(){return`table-`+this.theme},tableRows(){return this.head?this.table.slice(1):this.table}}},C={key:0,class:`agenda`},w={key:0},T={key:0,ref:`head`},E=[`innerHTML`],D=[`innerHTML`],O=[`innerHTML`],k=[`innerHTML`],A=Object.assign(g(S,[[`render`,x]]),{__name:`VTable`}),S.__docgenInfo=Object.assign({displayName:S.name??S.__name},{exportName:`default`,displayName:`v-table`,description:``,tags:{},props:[{name:`headline`,type:{name:`string`},defaultValue:{func:!1,value:`null`}},{name:`table`,type:{name:`array`},required:!0},{name:`hideContainer`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`theme`,type:{name:`string`},defaultValue:{func:!1,value:`'striped'`}},{name:`classes`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`head`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`agenda`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`sticky`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`headBg`,type:{name:`string`}},{name:`headColor`,type:{name:`string`}},{name:`bgImg`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/v-table.vue`]})})))()}var M,N,P,F,I,L;function R(){return(R=e((()=>{j(),M={title:`Components/Table`,component:A,argTypes:{}},N={args:{head:`true`,hideContainer:`true`,table:[[`header1`,`header2`],[`data1`,`data2`]]}},P={args:{agenda:`true`,headline:`Event-Agenda`,head:`true`,HideContainer:`true`,table:[{timeFrom:`09:00`,timeTo:`09:30`,title:`Einlass & Warm-Up inkl. Frühstück`},{timeFrom:`09:30`,timeTo:`09:45`,title:`Begrüßung & Einführung`},{timeFrom:`09:45`,timeTo:`10:30`,title:`Microsoft Session: Hot News zum Windows-Cloud PC (App Streaming & KI)`,speaker:`Klaus Harrer-Nemecek, Endpoint Solution Engineer (Microsoft)`,highlight:!0,description:`Ich bin ein kleiner Blindtext. Und zwar schon so lange ich denken kann. Es war nicht leicht zu verstehen, was es bedeutet, ein blinder Text zu sein: Man ergibt keinen Sinn. Wirklich keinen Sinn. Man wird zusammenhangslos eingeschoben und rumgedreht – und oftmals gar nicht erst gelesen. Aber bin ich allein deshalb ein schlechterer Text als andere? Na gut, ich werde nie in den Bestsellerlisten stehen. Aber andere Texte schaffen das auch nicht. Und darum stört es mich nicht besonders blind zu sein. Und sollten Sie diese Zeilen noch immer lesen, so habe ich als kleiner Blindtext etwas geschafft, wovon all die richtigen und wichtigen Texte meist nur träumen.`},{timeFrom:`10:30`,timeTo:`11:30`,title:`Windows 365 & Link vs. Azure Virtual Desktop`,speaker:`Timo Herzig, Cloud Architect`,description:`Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen Sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans. Ein kleines Bächlein namens Duden fließt durch ihren Ort und versorgt sie mit den nötigen Regelialien. Es ist ein paradiesmatisches Land, in dem einem gebratene Satzteile in den Mund fliegen. Nicht einmal von der allmächtigen Interpunktion werden die Blindtexte beherrscht – ein geradezu unorthographisches Leben.`},{timeFrom:`ab 11:30`,to:`12:30`,title:`Mittagspause`},{timeFrom:`12:30`,timeTo:`13:30`,title:`Microsoft Lizenz Wrap-Up & Azure FinOps`,speaker:`Lukas Schneider, Head of Business Development & Alliances, John-Cian Maier, Sales Manager (Seidl Software)`,highlight:!0,description:`Das Layout ist fertig, der Text lässt auf sich warten. Damit das Layout nun nicht nackt im Raume steht und sich klein und leer vorkommt, springe ich ein: der Blindtext.`},{timeFrom:`13:30`,timeTo:`14:30`,title:`Microsoft 365 Copilot Control System`,speaker:`Christoph Wilfing, CEO & Microsoft MVP (atwork)`,highlight:!0},{timeFrom:`14:30`,timeTo:`15:30`,title:`Modern Client Management at Scale (Evergreen Approach)`,speaker:`Alexander Schlindwein, Managed Services Lead`},{timeFrom:`ab 15:30`,title:`Abschluss & Apéro`,description:`Lass den Tag mit entspannten Gesprächen, Networking und Getränken ausklingen.`}]}},F={args:{head:`true`,headBg:`var(--color-gk-violet)`,headColor:`var(--color-gk-white)`,theme:`verticallyStriped`,sticky:`true`,table:[[`Risk Measures / GK Services`,`NIS2`,`CSOC`,`APT Response`,`Preventive Services`,`Managed Red Tennant`,`AzERE`,`Data Security`,`Workplace / Azure`],[`Risk Analysis and Information System Security`,`12.2 a)`,``,``,`check`,``,``,`check`,``],[`Incident Handling`,`12.2 b)`,`check`,`check`,``,``,``,``,``],[`Business Continuity`,`12.2 c)`,``,`check`,``,``,`check`,``,``],[`Supply Chain Security`,`12.2 d)`,`check`,``,``,``,``,``,``],[`Security in Network and Information Systems`,`12.2 e)`,`check`,``,``,`check`,``,``,`check`],[`Effectiveness of Cybersecurity Risk Management Measures`,`12.2 f)`,`check`,``,``,``,``,``,``],[`Basic Computer Hygiene Practices and Cybersecurity Training`,`12.2 g)`,`check`,``,``,``,``,``,``],[`Cryptography`,`12.2 h)`,``,``,``,``,``,`check`,`check`],[`Human Resources Security, Access Control Policies and Asset Management`,`12.2 i)`,``,``,``,``,``,``,`check`],[`Multifactor Authentication or Secured Communication`,`12.2 j)`,``,``,``,``,``,``,`check`]]}},I={args:{head:`true`,headBg:`var(--color-gk-yellow)`,headColor:`#02071f`,bgImg:`https://res.cloudinary.com/c4a8/image/upload/v1757063548/products/scepman/scepman-products-header.jpg`,theme:`products`,sticky:`true`,table:[[``,`MICROSOFT CLOUD PKI`,`SCEPMAN CLOUD PKI EDITION`,`SCEPMAN ENTERPRISE EDITION`],[`CERTIFICATE SUPPORT`,``,``,``],[`Intune managed devices (Windows, MacOS, iOS/iPadOS, Android)`,`check`,`x`,`check`],[`Linux devices`,`x`,`check`,`check`],[`Active Directory Auto-Enrollment`,`x`,`check`,`check`],[`Servers`,`x`,`check`,`check`],[`Network devices`,`x`,`check`,`check`],[`IoT devices`,`x`,`check`,`check`],[`Manual and API-based certificate issuance`,`x`,`check`,`check`],[`Third-party MDM solutions (Jamf Pro, Google Workspace MDM, Kandji, Mosyle, SOTI MobiControl, and more)`,`x`,`check`,`check`]]}},L=[`Table`,`Agenda`,`StickyColumn`,`Products`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    head: 'true',
    hideContainer: 'true',
    table: [['header1', 'header2'], ['data1', 'data2']]
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    agenda: 'true',
    headline: 'Event-Agenda',
    head: 'true',
    HideContainer: 'true',
    table: [{
      timeFrom: '09:00',
      timeTo: '09:30',
      title: 'Einlass & Warm-Up inkl. Frühstück'
    }, {
      timeFrom: '09:30',
      timeTo: '09:45',
      title: 'Begrüßung & Einführung'
    }, {
      timeFrom: '09:45',
      timeTo: '10:30',
      title: 'Microsoft Session: Hot News zum Windows-Cloud PC (App Streaming & KI)',
      speaker: 'Klaus Harrer-Nemecek, Endpoint Solution Engineer (Microsoft)',
      highlight: true,
      description: 'Ich bin ein kleiner Blindtext. Und zwar schon so lange ich denken kann. Es war nicht leicht zu verstehen, was es bedeutet, ein blinder Text zu sein: Man ergibt keinen Sinn. Wirklich keinen Sinn. Man wird zusammenhangslos eingeschoben und rumgedreht – und oftmals gar nicht erst gelesen. Aber bin ich allein deshalb ein schlechterer Text als andere? Na gut, ich werde nie in den Bestsellerlisten stehen. Aber andere Texte schaffen das auch nicht. Und darum stört es mich nicht besonders blind zu sein. Und sollten Sie diese Zeilen noch immer lesen, so habe ich als kleiner Blindtext etwas geschafft, wovon all die richtigen und wichtigen Texte meist nur träumen.'
    }, {
      timeFrom: '10:30',
      timeTo: '11:30',
      title: 'Windows 365 & Link vs. Azure Virtual Desktop',
      speaker: 'Timo Herzig, Cloud Architect',
      description: 'Weit hinten, hinter den Wortbergen, fern der Länder Vokalien und Konsonantien leben die Blindtexte. Abgeschieden wohnen Sie in Buchstabhausen an der Küste des Semantik, eines großen Sprachozeans. Ein kleines Bächlein namens Duden fließt durch ihren Ort und versorgt sie mit den nötigen Regelialien. Es ist ein paradiesmatisches Land, in dem einem gebratene Satzteile in den Mund fliegen. Nicht einmal von der allmächtigen Interpunktion werden die Blindtexte beherrscht – ein geradezu unorthographisches Leben.'
    }, {
      timeFrom: 'ab 11:30',
      to: '12:30',
      title: 'Mittagspause'
    }, {
      timeFrom: '12:30',
      timeTo: '13:30',
      title: 'Microsoft Lizenz Wrap-Up & Azure FinOps',
      speaker: 'Lukas Schneider, Head of Business Development & Alliances, John-Cian Maier, Sales Manager (Seidl Software)',
      highlight: true,
      description: 'Das Layout ist fertig, der Text lässt auf sich warten. Damit das Layout nun nicht nackt im Raume steht und sich klein und leer vorkommt, springe ich ein: der Blindtext.'
    }, {
      timeFrom: '13:30',
      timeTo: '14:30',
      title: 'Microsoft 365 Copilot Control System',
      speaker: 'Christoph Wilfing, CEO & Microsoft MVP (atwork)',
      highlight: true
    }, {
      timeFrom: '14:30',
      timeTo: '15:30',
      title: 'Modern Client Management at Scale (Evergreen Approach)',
      speaker: 'Alexander Schlindwein, Managed Services Lead'
    }, {
      timeFrom: 'ab 15:30',
      title: 'Abschluss & Apéro',
      description: 'Lass den Tag mit entspannten Gesprächen, Networking und Getränken ausklingen.'
    }]
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    head: 'true',
    headBg: 'var(--color-gk-violet)',
    headColor: 'var(--color-gk-white)',
    theme: 'verticallyStriped',
    sticky: 'true',
    table: [['Risk Measures / GK Services', 'NIS2', 'CSOC', 'APT Response', 'Preventive Services', 'Managed Red Tennant', 'AzERE', 'Data Security', 'Workplace / Azure'], ['Risk Analysis and Information System Security', '12.2 a)', '', '', 'check', '', '', 'check', ''], ['Incident Handling', '12.2 b)', 'check', 'check', '', '', '', '', ''], ['Business Continuity', '12.2 c)', '', 'check', '', '', 'check', '', ''], ['Supply Chain Security', '12.2 d)', 'check', '', '', '', '', '', ''], ['Security in Network and Information Systems', '12.2 e)', 'check', '', '', 'check', '', '', 'check'], ['Effectiveness of Cybersecurity Risk Management Measures', '12.2 f)', 'check', '', '', '', '', '', ''], ['Basic Computer Hygiene Practices and Cybersecurity Training', '12.2 g)', 'check', '', '', '', '', '', ''], ['Cryptography', '12.2 h)', '', '', '', '', '', 'check', 'check'], ['Human Resources Security, Access Control Policies and Asset Management', '12.2 i)', '', '', '', '', '', '', 'check'], ['Multifactor Authentication or Secured Communication', '12.2 j)', '', '', '', '', '', '', 'check']]
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    head: 'true',
    headBg: 'var(--color-gk-yellow)',
    headColor: '#02071f',
    bgImg: 'https://res.cloudinary.com/c4a8/image/upload/v1757063548/products/scepman/scepman-products-header.jpg',
    theme: 'products',
    sticky: 'true',
    table: [['', 'MICROSOFT CLOUD PKI', 'SCEPMAN CLOUD PKI EDITION', 'SCEPMAN ENTERPRISE EDITION'], ['CERTIFICATE SUPPORT', '', '', ''], ['Intune managed devices (Windows, MacOS, iOS/iPadOS, Android)', 'check', 'x', 'check'], ['Linux devices', 'x', 'check', 'check'], ['Active Directory Auto-Enrollment', 'x', 'check', 'check'], ['Servers', 'x', 'check', 'check'], ['Network devices', 'x', 'check', 'check'], ['IoT devices', 'x', 'check', 'check'], ['Manual and API-based certificate issuance', 'x', 'check', 'check'], ['Third-party MDM solutions (Jamf Pro, Google Workspace MDM, Kandji, Mosyle, SOTI MobiControl, and more)', 'x', 'check', 'check']]
  }
}`,...I.parameters?.docs?.source}}}})))()}R();export{P as Agenda,I as Products,F as StickyColumn,N as Table,L as __namedExportsOrder,M as default};