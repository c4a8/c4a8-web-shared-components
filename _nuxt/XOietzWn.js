import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,b as s,f as c,kt as l,t as u,x as d,y as f}from"./CTyid2q9.js";import{n as p,t as m}from"./BlktTywD.js";import{n as h,t as g}from"./nfXQ0-Pi.js";import{a as _,i as v}from"./WPb48VvK.js";import{n as y,t as b}from"./DmyY8sPi.js";import{n as x,t as S}from"./CTDWygsQ.js";function C(e,t,i,a,s,u){return r(),o(`div`,{class:n([`timeline__entry-inner-text`,{"timeline__entry-inner-text--simple":i.simple}])},[i.entry&&i.entry.title?(r(),o(c,{key:0},[f(`div`,T,l(i.entry.title),1),f(`p`,E,l(i.entry.text),1)],64)):(r(),o(`span`,{key:1,innerHTML:i.entry},null,8,D))],2)}var w,T,E,D,O;function k(){return(k=e((()=>{u(),_(),w={tagName:`timeline-entry-inner-text`,props:{entry:[Object,String],simple:Boolean}},T={class:`timeline__entry-title`},E={class:`timeline__entry-text`},D=[`innerHTML`],O=Object.assign(v(w,[[`render`,C]]),{__name:`TimelineEntryInnerText`}),w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`timeline-entry-inner-text`,description:``,tags:{},props:[{name:`entry`,type:{name:`object|string`}},{name:`simple`,type:{name:`boolean`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/timeline-entry-inner-text.vue`]})})))()}function A(e,u,p,m,h,g){let _=b,v=O,y=S;return r(),o(`div`,{class:n(g.classList),style:a(g.style),ref:`root`},[f(`div`,M,[f(`div`,N,[f(`div`,P,[p.subline?(r(),o(`div`,F,[t(_,{text:p.headline?.text,level:p.headline?.level,classes:g.headlineClasses},null,8,[`text`,`level`,`classes`]),p.subline?(r(),o(`div`,I,l(p.subline),1)):d(``,!0)])):(r(),s(_,{key:1,text:p.headline?.text,level:p.headline?.level,classes:g.headlineClasses},null,8,[`text`,`level`,`classes`])),f(`div`,L,[f(`div`,R,[u[0]||=f(`div`,{class:`timeline__line-start`},[f(`div`,{class:`timeline__line-corner`},[f(`span`)])],-1),(r(!0),o(c,null,i(p.entries,(e,i)=>(r(),o(`div`,{class:n(g.getEntryContainerClasses(i)),style:a(g.getEntryContainerStyle(i)),key:i},[f(`div`,{class:`timeline__entry`,style:a(g.getEntryLineStyle(i))},[f(`div`,z,[t(v,{entry:e,simple:g.simpleValue},null,8,[`entry`,`simple`]),f(`div`,B,[g.simpleValue?(r(),s(y,{key:0,icon:g.iconName,class:`timeline__entry-inner-line-icon`},null,8,[`icon`])):d(``,!0)]),g.simpleValue?(r(),o(`div`,V)):d(``,!0)])],4),f(`div`,{class:`timeline__entry-line`,style:a(g.getEntryLineStyle(i)),ref_for:!0,ref:`entry-line`},null,4),f(`div`,{class:`timeline__entry-spacer`,style:a(g.getEntryLineStyle(i))},[f(`div`,H,[t(v,{entry:e,simple:g.simpleValue},null,8,[`entry`,`simple`]),f(`div`,U,[g.simpleValue?(r(),s(y,{key:0,icon:g.iconName,class:`timeline__entry-inner-line-icon`},null,8,[`icon`])):d(``,!0)]),g.simpleValue?(r(),o(`div`,W)):d(``,!0)])],4)],6))),128)),f(`div`,{class:`timeline__line-end`,style:a(g.lineEndStyle)},null,4)])])])])])],6)}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{y(),k(),x(),h(),p(),u(),_(),j={tagName:`timeline`,computed:{classList(){return[`timeline`,`has-background`,`timeline--headline-sticky has-headline-sticky`,this.isReady?g.READY:``,this.expanded?g.EXPANDED:``,this.spacing,this.simpleValue?`timeline--simple`:``,`vue-component`]},copyColor(){return this.color?this.color:`var(--color-copy-light)`},backgroundColor(){return this.bgColor?this.bgColor:`var(--color-gk-dark-blue)`},style(){return`--color-timeline-background: ${this.backgroundColor}; --color-timeline-color: ${this.copyColor};`},headlineClasses(){return`timeline__headline headline-sticky__target h2-font-size light ${this.headline?.classes?this.headline.classes:``}`},lineEndStyle(){return`--timeline-line-position: ${this.entries?.length}`},simpleValue(){return m.isTrue(this.simple)},iconName(){return`strategy-split`}},mounted(){this.bindEvents(),this.handleScroll()},data(){return{lastIndex:null,isReady:!1,startDelay:500,isVisible:!1,percentageInViewport:40,minPercentage:-10,maxPercentage:100,entryContainerStates:[],entryContainerStyles:[]}},methods:{bindEvents(){document.addEventListener(`scroll`,this.handleScroll)},startAnimation(){setTimeout(()=>{this.isReady=!0},this.startDelay)},getEntryLineStyle(e){return`--timeline-line-position: ${e}`},handleScroll(){this.expanded?this.isInViewport():this.updateAnimation()},updateAnimation(){let e=this.getScrollPercentage();if(e<=this.minPercentage)return this.setAnimationStart();if(e>=this.maxPercentage)return this.setAnimationEnd();this.isReady||this.startAnimation(),this.showEntryByPercent(e)},setAnimationStart(){this.isReady=!1},setAnimationEnd(){for(let e=0;e<this.entries.length;e++)this.entryContainerStyles[e]=`0`,this.entryContainerStates[e]=[g.SHOW,g.IS_FULL]},showEntryByPercent(e){let t=this.maxPercentage/this.entries.length;for(let n=0;n<this.entries.length;n++)this.updateNextStep(n,e,t)},updateNextStep(e,t,n){this.entryContainerStates[e]=g.SHOW;let r=n*e,i=n*(e+1),a=0;if(t>=r&&t<=i){let i=n,o=t-r;a=this.maxPercentage-Math.ceil(o*100/i),a<60&&(this.entryContainerStates[e]=[g.SHOW,`timeline__entry-container--visible`])}else t>i?(a=0,this.entryContainerStates[e]=[g.SHOW,g.IS_FULL]):a=this.maxPercentage;this.simpleValue&&(a=+(a<this.maxPercentage&&a>0)),this.entryContainerStyles[e]=`${a}`},getEntryContainerClasses(e){return[`timeline__entry-container`,this.entryContainerStates[e]]},getEntryContainerStyle(e){return`--timeline-entry-container-percentage: ${this.entryContainerStyles[e]?this.entryContainerStyles[e]:this.simpleValue?0:this.maxPercentage}`},getScrollPercentage(){let e=this.$refs.root;if(!e)return;let t=e.getBoundingClientRect().height,n=window.innerHeight/3,r=m.getScrollTop(e)-n;r<0&&(r=0);let i=window.scrollY-r,a=t-n;return i*100/a},isInViewport(){if(this.isVisible)return;let e=this.$refs.root;e&&m.isInViewportPercent(e,this.percentageInViewport)&&this.startAnimation()}},props:{headline:Object,bgColor:{default:null},color:{default:null},entries:Array,expanded:{default:null},spacing:String,simple:{default:null},subline:String}},M={class:`container`},N={class:`timeline__row row`},P={class:`timeline__col col`},F={key:0,class:`timeline__header`},I={key:0,class:`timeline__subline`},L={class:`timeline__content`},R={class:`timeline__line`},z={class:`timeline__entry-inner`},B={class:`timeline__entry-inner-line`},V={key:0,class:`timeline__entry-vertical-line`},H={class:`timeline__entry-inner`},U={class:`timeline__entry-inner-line`},W={key:0,class:`timeline__entry-vertical-line`},G=Object.assign(v(j,[[`render`,A]]),{__name:`Timeline`}),j.__docgenInfo=Object.assign({displayName:j.name??j.__name},{exportName:`default`,displayName:`timeline`,description:``,tags:{},props:[{name:`headline`,type:{name:`object`}},{name:`bgColor`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`color`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`entries`,type:{name:`array`}},{name:`expanded`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`spacing`,type:{name:`string`}},{name:`simple`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`subline`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/timeline.vue`]})})))()}var q,J,Y,X,Z,Q;function $(){return($=e((()=>{K(),q={title:`Components/Timeline`,component:G,decorators:[e=>({components:{story:e},template:`
        <div>
          <div style="height: 60vh;" class="dummy-content"></div>
          <story />
          <div style="height: 300vh;" class="dummy-content"></div>
        </div>
      `})]},J={args:{headline:{text:`Lorem was sie erwartet`,level:`h3`},entries:[`Initial Security Audit & Recommendations`,`Roadmap Workshops`,`Implementation of Security Solutions`,`Initial Baselining`,`Blueprint Matching`]}},Y={args:{expanded:!0,headline:{text:`Lorem was sie erwartet`,level:`h3`},entries:[`Initial Security Audit & Recommendations`,`Roadmap Workshops`,`Implementation of Security Solutions`,`Initial Baselining`,`Blueprint Matching`]}},X={args:{simple:!0,headline:{text:`Lorem was sie erwartet`,level:`h3`},entries:[{title:`Title 1`,text:`Lorem ipsum dolor sit amet, consectet`},{title:`Title 2`,text:`Lorem ipsum dolor sit amet, consectet`},{title:`Title 3`,text:`Lorem ipsum dolor sit amet, consectet`},{title:`Title 4`,text:`Lorem ipsum dolor sit amet, consectet`}]}},Z={args:{simple:!0,headline:{text:`Lorem was sie erwartet`,level:`h3`},subline:`Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. `,entries:[{title:`Title 1`,text:`Lorem ipsum dolor sit amet, consectet`},{title:`Title 2`,text:`Lorem ipsum dolor sit amet, consectet`},{title:`Title 3`,text:`Lorem ipsum dolor sit amet, consectet`}]}},Q=[`Default`,`Expanded`,`Simple`,`SimpleWithSubline`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    headline: {
      text: 'Lorem was sie erwartet',
      level: 'h3'
    },
    entries: ['Initial Security Audit & Recommendations', 'Roadmap Workshops', 'Implementation of Security Solutions', 'Initial Baselining', 'Blueprint Matching']
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    headline: {
      text: 'Lorem was sie erwartet',
      level: 'h3'
    },
    entries: ['Initial Security Audit & Recommendations', 'Roadmap Workshops', 'Implementation of Security Solutions', 'Initial Baselining', 'Blueprint Matching']
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    simple: true,
    headline: {
      text: 'Lorem was sie erwartet',
      level: 'h3'
    },
    entries: [{
      title: 'Title 1',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }, {
      title: 'Title 2',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }, {
      title: 'Title 3',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }, {
      title: 'Title 4',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }]
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    simple: true,
    headline: {
      text: 'Lorem was sie erwartet',
      level: 'h3'
    },
    subline: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. ',
    entries: [{
      title: 'Title 1',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }, {
      title: 'Title 2',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }, {
      title: 'Title 3',
      text: 'Lorem ipsum dolor sit amet, consectet'
    }]
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{J as Default,Y as Expanded,X as Simple,Z as SimpleWithSubline,Q as __namedExportsOrder,q as default};