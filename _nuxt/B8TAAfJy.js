import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,L as ee,Ot as a,S as o,T as s,b as te,f as c,kt as l,rt as u,t as d,x as f,y as p}from"./CTyid2q9.js";import{n as m,t as h}from"./nfXQ0-Pi.js";import{a as g,i as _}from"./CKi82ntb.js";import{n as v,t as y}from"./BfhHjGfN.js";import{n as b,t as ne}from"./CzpUIRnF.js";import{n as x,t as S}from"./CExkpjFk.js";import{n as C,t as re}from"./B13Qnbi3.js";import{n as ie,t as ae}from"./BBfASwSj.js";function oe(e,d,m,h,g,_){let v=ne,b=S,x=y,C=ie;return r(),o(`div`,{class:n([`sidebar`,{[g.State.READY]:g.isReady}])},[p(`nav`,T,[p(`div`,E,[(r(!0),o(c,null,i(m.sections,(e,n)=>(r(),o(c,{key:n},[p(`button`,{class:`sidebar__button`,"aria-haspopup":`dialog`,style:a({"--sidebar-section-color":e.color,"--sidebar-section-width":e.width,"--sidebar-section-index":n}),onClick:e=>_.openDialog(n)},[d[0]||=p(`div`,{class:`sidebar__section-bar`},null,-1),p(`div`,O,[p(`div`,k,[p(`div`,A,l(e.overline),1),p(`div`,j,l(e.title),1)])])],12,D),p(`dialog`,{class:`sidebar__dialog`,ref_for:!0,ref:`dialog${n}`,style:a({"--sidebar-dialog-background-color":e.color,"--sidebar-dialog-text-color":e.textColor})},[t(v,{class:`sidebar__dialog-close`,icon:`close`,onClick:e=>_.closeDialog(n),hover:!0,circle:!0},null,8,[`onClick`]),p(`div`,M,[p(`div`,N,[p(`div`,P,[p(`div`,F,l(e.overline),1),p(`div`,I,l(e.title),1)]),p(`div`,L,[p(`div`,{class:`sidebar__dialog-text`,innerHTML:e.text},null,8,R),e.cta?(r(),te(b,ee({key:0,class:`sidebar__dialog-cta`},{ref_for:!0},e.cta),null,16)):f(``,!0)])])])],4)],64))),128))])]),t(C,{class:`sidebar__main`,style:a(_.mainStyle)},{default:u(()=>[p(`div`,z,[p(`div`,B,[t(x,{level:`h1`,class:`sidebar__headline font-size-6`},{default:u(()=>[p(`span`,{innerHTML:m.headlineText},null,8,V)]),_:1})])]),p(`div`,H,[p(`div`,U,[p(`div`,W,l(m.date),1),p(`span`,G,[s(l(m.location)+` `,1),m.hint?(r(),o(`div`,K,[s(l(m.hint)+` `,1),t(v,{icon:`arrow-curl`,size:`medium`,direction:`left`})])):f(``,!0)])])])]),_:1},8,[`style`])],2)}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{b(),x(),v(),ae(),m(),re(),d(),g(),w={tagName:`sidebar`,props:{sections:{type:Array},headlineText:{type:String},color:{type:String},date:{type:String},location:{type:String},hint:{type:String}},computed:{mainStyle(){return{"--color-headlines":this.color}}},data(){return{isReady:!1,State:h,modalStore:null}},mounted(){this.isReady=!0,this.modalStore=C(),this.$nextTick(()=>{this.registerDialogs()}),window.addEventListener(`scroll`,this.handleScroll)},beforeUnmount(){this.modalStore&&this.sections&&this.sections.forEach(e=>{this.modalStore.unregisterModal(e.title)}),window.removeEventListener(`scroll`,this.handleScroll)},methods:{registerDialogs(){this.sections&&this.modalStore&&this.sections.forEach((e,t)=>{this.modalStore.registerModal(e.title,{open:()=>this.openDialog(t),close:()=>this.closeDialog(t)})})},handleScroll(){this.sections.forEach((e,t)=>{let n=this.getDialogByIndex(t);n&&n.open&&n.close()})},getDialogByIndex(e){let t=this.$refs[`dialog${e}`];if(t)return t[0]},openDialog(e){let t=this.getDialogByIndex(e);t&&t.showModal&&t.showModal()},closeDialog(e){let t=this.getDialogByIndex(e);t&&t.close&&t.close()}}},T={class:`sidebar__nav`},E={class:`sidebar__controls`},D=[`onClick`],O={class:`sidebar__section-content`},k={class:`sidebar__section-name`},A={class:`sidebar__section-overline`},j={class:`sidebar__section-title`},M={class:`sidebar__dialog-content`},N={class:`sidebar__dialog-wrapper`},P={class:`sidebar__dialog-section`},F={class:`sidebar__dialog-section-overline`},I={class:`sidebar__dialog-section-title`},L={class:`sidebar__dialog-infos`},R=[`innerHTML`],z={class:`sidebar__row row`},B={class:`col`},V=[`innerHTML`],H={class:`sidebar__row sidebar__row--left row`},U={class:`col`},W={class:`sidebar__date`},G={class:`sidebar__location`},K={key:0,class:`sidebar__hint`},q=Object.assign(_(w,[[`render`,oe]]),{__name:`Sidebar`}),w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`sidebar`,description:``,tags:{},props:[{name:`sections`,type:{name:`array`}},{name:`headlineText`,type:{name:`string`}},{name:`color`,type:{name:`string`}},{name:`date`,type:{name:`string`}},{name:`location`,type:{name:`string`}},{name:`hint`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/sidebar.vue`]})})))()}var Y,X,Z,Q;function $(){return($=e((()=>{J(),Y={title:`Components/Sidebar`,component:q,parameters:{layout:`fullscreen`},decorators:[(e,t)=>({components:{story:e},setup(){return{args:t.args}},template:`
        <story />
        <div style="height: 200vh;" class="dummy-content is--dark"></div>
      `})]},X={args:{headlineText:`Visit us at<br />it-sa 2025<br/> in Nürnberg!`,color:`var(--color-gk-orange)`,date:`October 7-9`,location:`Exhibition Center | Hall 6, Booth 232`,hint:`Follow the Footsteps!`,sections:[{color:`var(--color-celery)`,overline:`Managed`,title:`Intune`,width:97,text:`Ein Arbeitsplatz, der sich selbst managt. Windows, macOS, iOS und Android – konsistent, sicher, automatisiert.<br>Wir setzen auf Infrastructure as Code mit Blueprints und TerraProvider, automatisieren Application Lifecycle mit Runbooks und RealmJoin und überwachen alles kontinuierlich mit Alerts und Analytics. So entstehen Arbeitsumgebungen, die sich anpassen, bevor sie Probleme machen. 100% Made and Operated in Germany.`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}},{color:`var(--color-scepman-mid-yellow)`,overline:`Managed`,title:`Entra`,width:39,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`},{color:`var(--color-gk-red)`,overline:`Managed`,title:`Red Tenant`,width:74,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.`,textColor:`var(--color-gk-white)`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}},{color:`var(--color-gk-violet)`,overline:`Managed`,title:`Soc`,width:37,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`,textColor:`var(--color-gk-white)`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}},{color:`var(--color-denim)`,overline:`Managed`,title:`Azure`,width:69,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`,textColor:`var(--color-gk-white)`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}}]}},Z={args:{headlineText:`Visit us at<br />it-sa 2025<br/> in Nürnberg!`,color:`var(--color-gk-orange)`,date:`October 7-9`,location:`Messezentrum Nürnberg | Halle 6, Stand 232`,hint:`Folgt den Fußstapfen!`,sections:[{color:`var(--color-celery)`,overline:`Managed`,title:`Intune`,width:97,text:`Ein Arbeitsplatz, der sich selbst managt. Windows, macOS, iOS und Android – konsistent, sicher, automatisiert.<br>Wir setzen auf Infrastructure as Code mit Blueprints und TerraProvider, automatisieren Application Lifecycle mit Runbooks und RealmJoin und überwachen alles kontinuierlich mit Alerts und Analytics. So entstehen Arbeitsumgebungen, die sich anpassen, bevor sie Probleme machen. 100% Made and Operated in Germany.`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}},{color:`var(--color-scepman-mid-yellow)`,overline:`Managed`,title:`Entra`,width:39,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`},{color:`var(--color-gk-red)`,overline:`Managed`,title:`Red Tenant`,width:74,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.`,textColor:`var(--color-gk-white)`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}},{color:`var(--color-gk-violet)`,overline:`Managed`,title:`Soc`,width:37,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`,textColor:`var(--color-gk-white)`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}},{color:`var(--color-denim)`,overline:`Managed`,title:`Azure`,width:69,text:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`,textColor:`var(--color-gk-white)`,cta:{text:`Lorem Ipsum dolor sit`,href:`javascript:void(0)`,link:!0}}]}},Q=[`Default`,`LongerText`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    headlineText: 'Visit us at<br />it-sa 2025<br/> in Nürnberg!',
    color: 'var(--color-gk-orange)',
    date: 'October 7-9',
    location: 'Exhibition Center | Hall 6, Booth 232',
    hint: 'Follow the Footsteps!',
    sections: [{
      color: 'var(--color-celery)',
      overline: 'Managed',
      title: 'Intune',
      width: 97,
      text: \`Ein Arbeitsplatz, der sich selbst managt. Windows, macOS, iOS und Android – konsistent, sicher, automatisiert.<br>Wir setzen auf Infrastructure as Code mit Blueprints und TerraProvider, automatisieren Application Lifecycle mit Runbooks und RealmJoin und überwachen alles kontinuierlich mit Alerts und Analytics. So entstehen Arbeitsumgebungen, die sich anpassen, bevor sie Probleme machen. 100% Made and Operated in Germany.\`,
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }, {
      color: 'var(--color-scepman-mid-yellow)',
      overline: 'Managed',
      title: 'Entra',
      width: 39,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\`
    }, {
      color: 'var(--color-gk-red)',
      overline: 'Managed',
      title: 'Red Tenant',
      width: 74,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.\`,
      textColor: 'var(--color-gk-white)',
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }, {
      color: 'var(--color-gk-violet)',
      overline: 'Managed',
      title: 'Soc',
      width: 37,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\`,
      textColor: 'var(--color-gk-white)',
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }, {
      color: 'var(--color-denim)',
      overline: 'Managed',
      title: 'Azure',
      width: 69,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\`,
      textColor: 'var(--color-gk-white)',
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }]
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    headlineText: 'Visit us at<br />it-sa 2025<br/> in Nürnberg!',
    color: 'var(--color-gk-orange)',
    date: 'October 7-9',
    location: 'Messezentrum Nürnberg | Halle 6, Stand 232',
    hint: 'Folgt den Fußstapfen!',
    sections: [{
      color: 'var(--color-celery)',
      overline: 'Managed',
      title: 'Intune',
      width: 97,
      text: \`Ein Arbeitsplatz, der sich selbst managt. Windows, macOS, iOS und Android – konsistent, sicher, automatisiert.<br>Wir setzen auf Infrastructure as Code mit Blueprints und TerraProvider, automatisieren Application Lifecycle mit Runbooks und RealmJoin und überwachen alles kontinuierlich mit Alerts und Analytics. So entstehen Arbeitsumgebungen, die sich anpassen, bevor sie Probleme machen. 100% Made and Operated in Germany.\`,
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }, {
      color: 'var(--color-scepman-mid-yellow)',
      overline: 'Managed',
      title: 'Entra',
      width: 39,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\`
    }, {
      color: 'var(--color-gk-red)',
      overline: 'Managed',
      title: 'Red Tenant',
      width: 74,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.\`,
      textColor: 'var(--color-gk-white)',
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }, {
      color: 'var(--color-gk-violet)',
      overline: 'Managed',
      title: 'Soc',
      width: 37,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\`,
      textColor: 'var(--color-gk-white)',
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }, {
      color: 'var(--color-denim)',
      overline: 'Managed',
      title: 'Azure',
      width: 69,
      text: \`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.\`,
      textColor: 'var(--color-gk-white)',
      cta: {
        text: 'Lorem Ipsum dolor sit',
        href: 'javascript:void(0)',
        link: true
      }
    }]
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{X as Default,Z as LongerText,Q as __namedExportsOrder,Y as default};