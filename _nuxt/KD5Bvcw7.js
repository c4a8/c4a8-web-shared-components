import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,T as s,b as c,f as l,kt as u,rt as ee,t as te,x as d,y as f}from"./CTyid2q9.js";import{E as p,T as m}from"./Cf4MfbK_.js";import{n as h,t as g}from"./BlktTywD.js";import{n as _,t as v}from"./nfXQ0-Pi.js";import{a as y,i as b}from"./WPb48VvK.js";import{n as ne,t as re}from"./DmyY8sPi.js";import{n as x,t as S}from"./CTDWygsQ.js";import{n as C,t as w}from"./XL019wpU.js";import{n as T,t as ie}from"./CJGVCRlH.js";import{n as ae,t as E}from"./I64YNqm0.js";function oe(e,te,p,m,h,g){let _=re,v=T,y=S,b=w;return r(),o(l,null,[p.accordion.headline?(r(),o(`div`,{key:0,class:n(g.containerClasses),ref:`container`},[f(`div`,O,[f(`div`,{class:n(g.columnClasses)},[t(_,{classes:g.headlineClasses},{default:ee(()=>[f(`span`,{innerHTML:p.accordion.headline},null,8,k)]),_:1},8,[`classes`]),p.accordion.subline?(r(),o(`div`,A,u(p.accordion.subline),1)):d(``,!0)],2),p.accordion.image?(r(),o(`div`,j,[t(v,{img:p.accordion.image,cloudinary:g.cloudinary(p.accordion),alt:p.accordion.alt,animated:p.accordion.animated},null,8,[`img`,`cloudinary`,`alt`,`animated`])])):d(``,!0)])],2)):d(``,!0),f(`section`,{class:n(g.accordionClasses),ref:`accordion`},[f(`div`,M,[f(`div`,N,[h.outsideImage?(r(),c(v,{key:0,img:h.outsideImage,cloudinary:g.cloudinary(p.accordion),lazy:!0,alt:p.accordion.alt,animated:h.outsideAnimated,preset:g.outsidePreset},null,8,[`img`,`cloudinary`,`alt`,`animated`,`preset`])):d(``,!0)]),f(`div`,{class:`col-lg-6 position-static`,id:p.accordion.id},[h.outsideImage?(r(),o(`div`,F,[f(`div`,{class:n(g.fallbackImageClasses)},[t(v,{img:h.outsideImage,cloudinary:g.cloudinary(p.accordion),lazy:!0,alt:h.outsideAlt,animated:h.outsideAnimated,preset:g.outsidePreset},null,8,[`img`,`cloudinary`,`alt`,`animated`,`preset`])],2)])):d(``,!0),(r(!0),o(l,null,i(h.tabs,(e,i)=>(r(),o(`div`,{class:n(g.cardClasses(i)),style:a(g.cardStyle(i)),key:i},[f(`div`,{class:`accordion__card-header card-collapse`,id:g.getId(p.accordion,i,`Heading`)},[f(`button`,{type:`button`,class:n(g.buttonClasses(e)),"data-toggle":`collapse`,"data-target":g.getId(p.accordion,i,`#Content`),"aria-expanded":g.isExpanded(e),"aria-controls":g.getId(p.accordion,i,`Content`),onClick:e=>g.handleClick(i)},[s(u(e?.headline)+` `,1),f(`span`,R,[t(y,{icon:`plus-minus`,class:`accordion__icon-toggle`,closed:!h.states[i]},null,8,[`closed`])])],10,L)],8,I),f(`div`,{id:g.getId(p.accordion,i,`Content`),class:n(g.contentClasses(e)),"aria-labelledby":g.getId(p.accordion,i,`Heading`),"data-parent":g.accordionId(p.accordion)},[f(`div`,B,[f(`div`,V,[g.getImage(e)?(r(),o(`div`,{key:0,class:n(g.imageWrapperClasses)},[t(v,{img:g.getImage(e),cloudinary:g.cloudinary(e),lazy:!0,alt:e.alt,animated:g.getTab(e).animated},null,8,[`img`,`cloudinary`,`alt`,`animated`])],2)):d(``,!0)]),f(`div`,{class:`accordion__text`,innerHTML:e.content},null,8,H),e.cta?(r(),c(b,{key:0,text:e.cta.text,link:e.cta.link,href:e.cta.href},null,8,[`text`,`link`,`href`])):d(``,!0)])],10,z)],6))),128))],8,P)])],2)],64)}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{ne(),ie(),x(),C(),p(),h(),_(),ae(),te(),y(),D={tagName:`accordion`,computed:{outsidePreset(){return this.isOutsideImageWebpOrGif?`animated`:null},isOutsideImageWebpOrGif(){return this.outsideImage?this.outsideImage.endsWith(`.webp`)||this.outsideImage.endsWith(`.gif`):!1},imageWrapperClasses(){return[`accordion__floating-image-wrapper`,g.isTrue(this.shadowless)===!0?null:`drop-shadow`]},containerClasses(){return[`accordion__container utility-animation container vue-component`,this.spacing,this.accordion.image?`accordion--has-image`:null]},accordionClasses(){return[`accordion utility-animation container mt-6 mb-4 my-lg-8 vue-component`,this.accordion.image?`accordion--has-image`:null]},fallbackImageClasses(){return[`accordion__fallback-image-wrapper`,g.isTrue(this.shadowless)===!0?null:`drop-shadow`,this.showOutsideImage?v.SHOW:null]},columnClasses(){return[`col`,g.isTrue(this.left)?null:`text-center`]},headlineClasses(){return`accordion__headline  ${this.accordion?.headlineClasses}`}},created(){document&&(this.tabs=this.accordion.tabs)},mounted(){this.changeExpandedStateOnAnchor(),this.accordion.tabs&&(this.selectFallbackImage(),this.isUpperBreakpoint()?this.changeOutsideImage():(this.outsideImage=this.fallbackImage,this.outsideAlt=this.fallbackAlt),this.accordion.tabs.forEach(e=>{this.states.push(!!e.expanded)}),this.$refs.container&&E.init([this.$refs.container]),this.$refs.accordion&&E.init([this.$refs.accordion]))},methods:{changeExpandedStateOnAnchor(){let e=this.getHash(),t=e.substring(1).replace(/^(Heading|Content)/,``).slice(0,-1);if(this.accordion?.id!==t)return;let n=e.substring(e.length-1);for(let e=0;e<this.tabs.length;e++)this.tabs[e].expanded===!0&&(this.tabs[e].expanded=!1);this.tabs[n]&&(this.tabs[n].expanded=!0)},getHash(){return(this._.provides[m]||this.$route)?.hash??window.location.hash},isUpperBreakpoint(){return!g.isBelowBreakpoint(`md`)},selectFallbackImage(){if(!this.fallbackImage){let e=this.getActiveTab();this.fallbackImage=this.accordion.image||e?.image,this.fallbackAnimated=this.accordion.image?this.accordion.animated:e.animated,this.fallbackAlt=this.accordion.image?this.accordion.alt:e?.alt}},getActiveTab(){let e=this.tabs.filter(e=>e.expanded);return e?e[0]:null},handleClick(e){let t=this.states[e];this.states=this.states.map(e=>!1),this.states[e]=!t,this.isUpperBreakpoint()&&this.changeOutsideImage(e),this.allTabsClosed()&&this.changeToFallbackImage()},changeToFallbackImage(){this.showOutsideImage=!0,this.accordion.image=this.fallbackImage,this.outsideImage=this.fallbackImage,this.outsideAnimated=this.fallbackAnimated,this.outsideAlt=this.fallbackAlt},changeOutsideImage(e){let t=this.getTabByIndex(e);this.showOutsideImage=!0,this.outsideImage=t?.image||this.fallbackImage,this.outsideAnimated=t?.image?t.animated:this.fallbackAnimated,this.outsideAlt=t?.image?t.alt:this.fallbackAlt},getTabByIndex(e){return e===void 0?this.getActiveTab():this.accordion?.tabs[e]},allTabsClosed(){return this.states.filter(e=>e===!0).length===0},getStateByIndex(e){return this.states[e]},getId(e,t,n,r=!1){return`${n}${e.id}${t}`},isExpanded(e){return e.expanded?`true`:`false`},buttonClasses(e){return[`accordion__btn btn btn-link btn-block d-flex justify-content-between`,e.expanded?null:`collapsed`]},contentClasses(e){return[`accordion__content collapse position-static`,e.expanded?`show`:null]},cardClasses(e){return[`accordion__card`,this.getStateByIndex(e)?v.EXPANDED:null]},cardStyle(e){return`--utility-animation-index: ${e}`},accordionId(e){return`#${e.id}`},cloudinary(e){return e.cloudinary||!0},getImage(e){return e.image?e.image:this.accordion.image?this.accordion.image:null},getTab(e){return e.image?e:this.accordion}},data(){return{showOutsideImage:!1,outsideImage:!1,outsideAnimated:!1,outsideAlt:``,states:[],fallbackImage:!1,fallbackAnimated:!1,fallbackAlt:``,tabs:[]}},props:{accordion:Object,shadowless:{default:null},left:{default:null},spacing:String}},O={class:`row`},k=[`innerHTML`],A={key:0,class:`accordion__subline font-size-2`},j={key:0,class:`row accordion__image`},M={class:`row position-relative`},N={class:`accordion__image-spacer col-lg-6`},P=[`id`],F={key:0,class:`accordion__fallback-container mb-4 col-lg-6`},I=[`id`],L=[`data-target`,`aria-expanded`,`aria-controls`,`onClick`],R={class:`card-btn-toggle`},z=[`id`,`aria-labelledby`,`data-parent`],B={class:`accordion__richtext richtext richtext__small card-body`},V={class:`mb-4 col-lg-6 accordion__floating-container`},H=[`innerHTML`],U=Object.assign(b(D,[[`render`,oe],[`__scopeId`,`data-v-ed28ce67`]]),{__name:`Accordion`}),D.__docgenInfo=Object.assign({displayName:D.name??D.__name},{exportName:`default`,displayName:`accordion`,description:``,tags:{},props:[{name:`accordion`,type:{name:`object`}},{name:`shadowless`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`left`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`spacing`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/accordion.vue`]})})))()}var G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{W(),G={component:U,argTypes:{accordion:{description:`Object of the Accordion`,control:`object`,required:!0},"accordion.headline":{description:`The Headline of the Accordion`,type:`string`}},title:`Components/Accordion`},K={args:{accordion:{headline:`Features of the Admin Portal`,id:`featureAccordion`,tabs:[{headline:`WIFI and LAN policy creation 1`,content:`<ul><li>Easy download of XML files to generate WIFI and LAN policies</li><li>lorem ipsum dolor sit</li></ul>`,expanded:!0,image:`security/CSOC-Services-Incident-Response.png`,alt:`Alt 1`},{headline:`WIFI and LAN policy creation 2`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Threat-Intelligence.png`,alt:`Alt 2`},{headline:`WIFI and LAN policy creation 3`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-SOAR.png`,alt:`Alt 3`},{headline:`WIFI and LAN policy creation 4`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Analysis-Reporting.png`,alt:`Alt 4`}]}}},q={args:{shadowless:!1,left:!0,accordion:{subline:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,image:`security/CSOC-Services-Default.png`,alt:`Products 0`,cloudinary:!0,id:`featureAccordion`,tabs:[{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies`,expanded:!0,image:`security/CSOC-Services-Incident-Response.png`,alt:`WIFI and LAN policy creation 1`},{headline:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Threat-Intelligence.png`,alt:`WIFI and LAN policy creation 2`},{headline:`WIFI and LAN policy creation (default image)`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-SOAR.png`,alt:`WIFI and LAN policy creation 3`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Analysis-Reporting.png`,alt:`WIFI and LAN policy creation 4`},{headline:`Active Threat Hunting`,content:`<ul> <li>Unsere Threat Experts hunten regelmäßig in den Kunden Tenants nach neuen, aufkommenden Bedrohungen und neuen Angriffstechniken, die von unseren Threat Researchern entdeckt wurden</li> <li>Das erweitert die Sicht auf die Bedrohungslage unserer Kunden und erhört so die Qualität des Schutzes</li> </ul>`,image:`security/CSOC-Services-Active-Threat-Hunting.png`,alt:`WIFI and LAN policy creation 5`},{headline:`Continuous Improvement & Reporting`,content:`<ul> <li>Wir verbessern kontinuierlich die Analytic Rules in den Kunden-Repositories und erhöhen so die Sicherheit der Kundenumgebungen</li> <li>Erstellung monatlicher CSOC Berichte mit Empfehlungen für neue Einstellungen und Konfigurationen auf der Grundlage unserer Best Practices (Blueprint)</li> <li>Zugang zu Online Reports, die eine umfangreiche Beschreibung des individuellen Security Zustands des Kunden wiedergeben</li> </ul>`,image:`security/CSOC-Services-Continous-Improvement.png`,alt:`WIFI and LAN policy creation 6`}]}}},J={args:{shadowless:!0,left:!0,accordion:{subline:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,image:`/products/radius/radius-wifi-lan-policy.gif`,alt:`Products 0`,cloudinary:!0,headline:`Features of the Admin Portal`,headlineClasses:`h3-font-size`,id:`featureAccordion`,tabs:[{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,expanded:!0,image:`/products/radius/radius-wifi-lan-policy.gif`,alt:`WIFI and LAN policy creation 1`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`/products/radius/radius-logs.gif`,alt:`WIFI and LAN policy creation 2`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,alt:`WIFI and LAN policy creation 3`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`/products/radius/radius-wifi-lan-policy.gif`,alt:`WIFI and LAN policy creation 4`}]}}},Y={args:{shadowless:!1,left:!0,accordion:{subline:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,image:`security/CSOC-Services-Default.png`,alt:`Products 0`,cloudinary:!0,id:`featureAccordion`,tabs:[{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Incident-Response.png`,alt:`WIFI and LAN policy creation 1`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Threat-Intelligence.png`,alt:`WIFI and LAN policy creation 2`},{headline:`WIFI and LAN policy creation (default image)`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-SOAR.png`,alt:`WIFI and LAN policy creation 3`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI und LAN policies`,image:`security/CSOC-Services-Analysis-Reporting.png`,alt:`WIFI and LAN policy creation 4`}]}}},X={args:{shadowless:!1,left:!0,accordion:{subline:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,image:`products/konnekt/konnekt-drive-letter.webp`,animated:!0,alt:`Products 0`,cloudinary:!0,id:`featureAccordion`,tabs:[{headline:`Animated Webp`,content:`Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies`,expanded:!0,image:`products/konnekt/konnekt-drive-letter.webp`,cloudinary:!0,alt:`WIFI and LAN policy creation 1`,animated:!0},{headline:`Normal Webp`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`/products/konnekt/konnekt-hero-image.webp`,cloudinary:!0,alt:`WIFI and LAN policy creation 2`},{headline:`WIFI and LAN policy creation (default image)`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-SOAR.png`,alt:`WIFI and LAN policy creation 3`},{headline:`WIFI and LAN policy creation`,content:`Easy download of XML files to generate WIFI and LAN policies`,image:`security/CSOC-Services-Analysis-Reporting.png`,alt:`WIFI and LAN policy creation 4`},{headline:`Active Threat Hunting`,content:`<ul> <li>Unsere Threat Experts hunten regelmäßig in den Kunden Tenants nach neuen, aufkommenden Bedrohungen und neuen Angriffstechniken, die von unseren Threat Researchern entdeckt wurden</li> <li>Das erweitert die Sicht auf die Bedrohungslage unserer Kunden und erhört so die Qualität des Schutzes</li> </ul>`,image:`security/CSOC-Services-Active-Threat-Hunting.png`,alt:`WIFI and LAN policy creation 5`},{headline:`Continuous Improvement & Reporting`,content:`<ul> <li>Wir verbessern kontinuierlich die Analytic Rules in den Kunden-Repositories und erhöhen so die Sicherheit der Kundenumgebungen</li> <li>Erstellung monatlicher CSOC Berichte mit Empfehlungen für neue Einstellungen und Konfigurationen auf der Grundlage unserer Best Practices (Blueprint)</li> <li>Zugang zu Online Reports, die eine umfangreiche Beschreibung des individuellen Security Zustands des Kunden wiedergeben</li> </ul>`,image:`security/CSOC-Services-Continous-Improvement.png`,alt:`WIFI and LAN policy creation 6`}]}}},Z={args:{accordion:{headline:`Vorteile von AzERE`,subline:`Mit AzERE bauen wir eine Disaster Recovery Infrastruktur für geschäftskritische Tools und Services auf, um diese im Falle einer erfolgreichen Cyberattacke schnell und automatisiert wiederherstellen zu können. Damit ist euer Unternehmen für das Worst-Case-Szenario abgesichert. Euer Vorteil: Ihr schont eure Nerven und könnt wieder ruhig schlafen.`,id:`featureAccordion`,image:`/azure/icon-azere-dark-tenant.png`,tabs:[{headline:`Unabhängige, entkoppelte Umgebung`,content:`Keine Chance für Lateral Movement: Eine isolierte Backup-Umgebung bewahrt kritische Anwendungen und Daten vor der Ausbreitung einer potenziellen Attacke.`,expanded:!0,image:`/azure/icon-azere-dark-tenant.svg`,alt:`Eine isolierte Backup-Umgebung`},{headline:`Kommunikationsplattform für Notfälle`,content:`Schneller Informationsaustausch ist das A und O in Krisensituationen: Die sofortige Bereitstellung wichtiger Kommunikationstools wie Teams und Exchange für bestimmte Benutzergruppen gewährleistet die Geschäftskontinuität.`,expanded:!1,image:`/azure/icon-azere-war-room-communication.svg`,alt:`Schneller Informationsaustausch in Krisensituationen`},{headline:`Geschützter Datenspeicher`,content:`Die Integrität und Verfügbarkeit von wichtigen Dokumenten und Daten ist essenziell für die Wiederherstellung im Katastrophenfall. Ein unveränderlicher, versionierter Speicher stellt genau das sicher.`,expanded:!1,image:`/azure/icon-azere-protected-data-storage.svg`,alt:`Ein unveränderlicher, versionierter Speicher`},{headline:`Autonome Wiederherstellung`,content:`Abhängigkeiten führen zu Fehlerpotential. AzERE verfügt deshalb über eine saubere und sichere Infrastruktur zur Wiederherstellung wichtiger Anwendungen und Daten, ohne dafür andere Systeme, Tools oder Prozesse zu benötigen.`,expanded:!1,image:`/azure/icon-azere-ground-zero-environment.svg`,alt:`Autonome Wiederherstellung`},{headline:`Monatliche Fire Tests`,content:`Das beste System ist wirkungslos, wenn es nicht funktioniert. Aus diesem Grund testen wir regelmäßig die Konsistenz der Sicherungsdaten und trainieren die Wachsamkeit aller Beteiligten im Sicherungs- und Wiederherstellungsprozess.`,expanded:!1,image:`/azure/icon-azere-monthly-fire-tests.svg`,alt:`Monatliche Fire Tests`}]}}},Q=[`Default`,`Image`,`ImageShadowless`,`Collapsed`,`AnimatedImage`,`MixedAssets`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    accordion: {
      headline: 'Features of the Admin Portal',
      id: 'featureAccordion',
      tabs: [{
        headline: 'WIFI and LAN policy creation 1',
        content: '<ul><li>Easy download of XML files to generate WIFI and LAN policies</li><li>lorem ipsum dolor sit</li></ul>',
        expanded: true,
        image: 'security/CSOC-Services-Incident-Response.png',
        alt: 'Alt 1'
      }, {
        headline: 'WIFI and LAN policy creation 2',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Threat-Intelligence.png',
        alt: 'Alt 2'
      }, {
        headline: 'WIFI and LAN policy creation 3',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-SOAR.png',
        alt: 'Alt 3'
      }, {
        headline: 'WIFI and LAN policy creation 4',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Analysis-Reporting.png',
        alt: 'Alt 4'
      }]
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    shadowless: false,
    left: true,
    accordion: {
      subline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      image: 'security/CSOC-Services-Default.png',
      alt: 'Products 0',
      cloudinary: true,
      id: 'featureAccordion',
      tabs: [{
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies',
        expanded: true,
        image: 'security/CSOC-Services-Incident-Response.png',
        alt: 'WIFI and LAN policy creation 1'
      }, {
        headline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Threat-Intelligence.png',
        alt: 'WIFI and LAN policy creation 2'
      }, {
        headline: 'WIFI and LAN policy creation (default image)',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-SOAR.png',
        alt: 'WIFI and LAN policy creation 3'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Analysis-Reporting.png',
        alt: 'WIFI and LAN policy creation 4'
      }, {
        headline: 'Active Threat Hunting',
        content: '<ul> <li>Unsere Threat Experts hunten regelmäßig in den Kunden Tenants nach neuen, aufkommenden Bedrohungen und neuen Angriffstechniken, die von unseren Threat Researchern entdeckt wurden</li> <li>Das erweitert die Sicht auf die Bedrohungslage unserer Kunden und erhört so die Qualität des Schutzes</li> </ul>',
        image: 'security/CSOC-Services-Active-Threat-Hunting.png',
        alt: 'WIFI and LAN policy creation 5'
      }, {
        headline: 'Continuous Improvement & Reporting',
        content: '<ul> <li>Wir verbessern kontinuierlich die Analytic Rules in den Kunden-Repositories und erhöhen so die Sicherheit der Kundenumgebungen</li> <li>Erstellung monatlicher CSOC Berichte mit Empfehlungen für neue Einstellungen und Konfigurationen auf der Grundlage unserer Best Practices (Blueprint)</li> <li>Zugang zu Online Reports, die eine umfangreiche Beschreibung des individuellen Security Zustands des Kunden wiedergeben</li> </ul>',
        image: 'security/CSOC-Services-Continous-Improvement.png',
        alt: 'WIFI and LAN policy creation 6'
      }]
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    shadowless: true,
    left: true,
    accordion: {
      subline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      image: '/products/radius/radius-wifi-lan-policy.gif',
      alt: 'Products 0',
      cloudinary: true,
      headline: 'Features of the Admin Portal',
      headlineClasses: 'h3-font-size',
      id: 'featureAccordion',
      tabs: [{
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        expanded: true,
        image: '/products/radius/radius-wifi-lan-policy.gif',
        alt: 'WIFI and LAN policy creation 1'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: '/products/radius/radius-logs.gif',
        alt: 'WIFI and LAN policy creation 2'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        alt: 'WIFI and LAN policy creation 3'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: '/products/radius/radius-wifi-lan-policy.gif',
        alt: 'WIFI and LAN policy creation 4'
      }]
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    shadowless: false,
    left: true,
    accordion: {
      subline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      image: 'security/CSOC-Services-Default.png',
      alt: 'Products 0',
      cloudinary: true,
      id: 'featureAccordion',
      tabs: [{
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Incident-Response.png',
        alt: 'WIFI and LAN policy creation 1'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Threat-Intelligence.png',
        alt: 'WIFI and LAN policy creation 2'
      }, {
        headline: 'WIFI and LAN policy creation (default image)',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-SOAR.png',
        alt: 'WIFI and LAN policy creation 3'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI und LAN policies',
        image: 'security/CSOC-Services-Analysis-Reporting.png',
        alt: 'WIFI and LAN policy creation 4'
      }]
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    shadowless: false,
    left: true,
    accordion: {
      subline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      image: 'products/konnekt/konnekt-drive-letter.webp',
      animated: true,
      alt: 'Products 0',
      cloudinary: true,
      id: 'featureAccordion',
      tabs: [{
        headline: 'Animated Webp',
        content: 'Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies. Easy download of XML files to generate WIFI and LAN policies',
        expanded: true,
        image: 'products/konnekt/konnekt-drive-letter.webp',
        cloudinary: true,
        alt: 'WIFI and LAN policy creation 1',
        animated: true
      }, {
        headline: 'Normal Webp',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: '/products/konnekt/konnekt-hero-image.webp',
        cloudinary: true,
        alt: 'WIFI and LAN policy creation 2'
      }, {
        headline: 'WIFI and LAN policy creation (default image)',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-SOAR.png',
        alt: 'WIFI and LAN policy creation 3'
      }, {
        headline: 'WIFI and LAN policy creation',
        content: 'Easy download of XML files to generate WIFI and LAN policies',
        image: 'security/CSOC-Services-Analysis-Reporting.png',
        alt: 'WIFI and LAN policy creation 4'
      }, {
        headline: 'Active Threat Hunting',
        content: '<ul> <li>Unsere Threat Experts hunten regelmäßig in den Kunden Tenants nach neuen, aufkommenden Bedrohungen und neuen Angriffstechniken, die von unseren Threat Researchern entdeckt wurden</li> <li>Das erweitert die Sicht auf die Bedrohungslage unserer Kunden und erhört so die Qualität des Schutzes</li> </ul>',
        image: 'security/CSOC-Services-Active-Threat-Hunting.png',
        alt: 'WIFI and LAN policy creation 5'
      }, {
        headline: 'Continuous Improvement & Reporting',
        content: '<ul> <li>Wir verbessern kontinuierlich die Analytic Rules in den Kunden-Repositories und erhöhen so die Sicherheit der Kundenumgebungen</li> <li>Erstellung monatlicher CSOC Berichte mit Empfehlungen für neue Einstellungen und Konfigurationen auf der Grundlage unserer Best Practices (Blueprint)</li> <li>Zugang zu Online Reports, die eine umfangreiche Beschreibung des individuellen Security Zustands des Kunden wiedergeben</li> </ul>',
        image: 'security/CSOC-Services-Continous-Improvement.png',
        alt: 'WIFI and LAN policy creation 6'
      }]
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    accordion: {
      headline: 'Vorteile von AzERE',
      subline: 'Mit AzERE bauen wir eine Disaster Recovery Infrastruktur für geschäftskritische Tools und Services auf, um diese im Falle einer erfolgreichen Cyberattacke schnell und automatisiert wiederherstellen zu können. Damit ist euer Unternehmen für das Worst-Case-Szenario abgesichert. Euer Vorteil: Ihr schont eure Nerven und könnt wieder ruhig schlafen.',
      id: 'featureAccordion',
      image: '/azure/icon-azere-dark-tenant.png',
      tabs: [{
        headline: 'Unabhängige, entkoppelte Umgebung',
        content: 'Keine Chance für Lateral Movement: Eine isolierte Backup-Umgebung bewahrt kritische Anwendungen und Daten vor der Ausbreitung einer potenziellen Attacke.',
        expanded: true,
        image: '/azure/icon-azere-dark-tenant.svg',
        alt: 'Eine isolierte Backup-Umgebung'
      }, {
        headline: 'Kommunikationsplattform für Notfälle',
        content: 'Schneller Informationsaustausch ist das A und O in Krisensituationen: Die sofortige Bereitstellung wichtiger Kommunikationstools wie Teams und Exchange für bestimmte Benutzergruppen gewährleistet die Geschäftskontinuität.',
        expanded: false,
        image: '/azure/icon-azere-war-room-communication.svg',
        alt: 'Schneller Informationsaustausch in Krisensituationen'
      }, {
        headline: 'Geschützter Datenspeicher',
        content: 'Die Integrität und Verfügbarkeit von wichtigen Dokumenten und Daten ist essenziell für die Wiederherstellung im Katastrophenfall. Ein unveränderlicher, versionierter Speicher stellt genau das sicher.',
        expanded: false,
        image: '/azure/icon-azere-protected-data-storage.svg',
        alt: 'Ein unveränderlicher, versionierter Speicher'
      }, {
        headline: 'Autonome Wiederherstellung',
        content: 'Abhängigkeiten führen zu Fehlerpotential. AzERE verfügt deshalb über eine saubere und sichere Infrastruktur zur Wiederherstellung wichtiger Anwendungen und Daten, ohne dafür andere Systeme, Tools oder Prozesse zu benötigen.',
        expanded: false,
        image: '/azure/icon-azere-ground-zero-environment.svg',
        alt: 'Autonome Wiederherstellung'
      }, {
        headline: 'Monatliche Fire Tests',
        content: 'Das beste System ist wirkungslos, wenn es nicht funktioniert. Aus diesem Grund testen wir regelmäßig die Konsistenz der Sicherungsdaten und trainieren die Wachsamkeit aller Beteiligten im Sicherungs- und Wiederherstellungsprozess.',
        expanded: false,
        image: '/azure/icon-azere-monthly-fire-tests.svg',
        alt: 'Monatliche Fire Tests'
      }]
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{X as AnimatedImage,Y as Collapsed,K as Default,q as Image,J as ImageShadowless,Z as MixedAssets,Q as __namedExportsOrder,G as default};