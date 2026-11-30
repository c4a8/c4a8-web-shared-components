import{n as e}from"./B_0XZfqm.js";import{Dt as t,E as n,Et as r,G as i,J as a,L as o,Ot as s,S as c,b as l,f as u,kt as d,t as f,x as p,y as m}from"./CTyid2q9.js";import{n as h,t as g}from"./nfXQ0-Pi.js";import{a as _,i as v}from"./O-6xlBMV.js";import{n as y,t as b}from"./Byw4VbI1.js";import{n as x,t as S}from"./CD8Eptnv.js";import{n as C,t as w}from"./I64YNqm0.js";import{n as T,t as E}from"./nl9q-IL-.js";function D(e,f,h,g,_,v){let y=b,x=T;return i(),c(`div`,{class:r([`masonry-grid`,{[_.State.HAS_LOADING]:v.showLoadMore}])},[m(`div`,k,[m(`div`,A,[m(`div`,j,[m(`header`,M,[h.headline?(i(),l(y,t(o({key:0},v.headlineValue)),null,16)):p(``,!0),m(`div`,N,[(i(!0),c(u,null,a(h.socials,(e,t)=>(i(),c(`a`,{href:e.url,target:`_blank`,rel:`noopener`,class:`masonry-grid__social-item custom`,key:t},[m(`i`,{class:r([e.icon,`fab`])},null,2)],8,P))),128))])]),m(`div`,{class:`masonry-grid__clipper`,style:s(v.clipperStyle)},[m(`div`,{class:`masonry-grid__container utility-animation__group vue-component`,style:s(v.styleVars),ref:`group`},[(i(!0),c(u,null,a(v.displayedItems,(e,t)=>(i(),c(`div`,{key:e?.id||t,class:`masonry-item`,ref_for:!0,ref:`items`},[n(x,o({ref_for:!0},e,{index:t,hasAnimation:!0}),null,16,[`index`])]))),128))],4)],4),v.showLoadMore?(i(),c(`div`,F,[m(`button`,{class:`masonry-grid__load-more-button`,onClick:f[0]||=(...e)=>v.loadMore&&v.loadMore(...e)},d(e.$t(`loadMorePosts`)),1)])):p(``,!0)])])])],2)}var O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{y(),E(),h(),x(),C(),f(),_(),O={tagName:`masonry-grid`,data(){return{itemsChanged:!1,displayedCount:this.initialItemsCount||null,State:g,observer:null,containerHeight:0}},computed:{headlineValue(){return{...this.headline,level:this.headline.level||`h2`,classes:`masonry-grid__headline ${this.headline.classes}`}},styleVars(){let e=this.columns?.sm||1,t=this.columns?.md||e,n=this.columns?.lg||t;return{"--masonry-columns-sm":e,"--masonry-columns-md":t,"--masonry-columns-lg":n,"--masonry-columns-xl":this.columns?.xl||n,"--masonry-gap":this.gap}},clipperStyle(){return!this.showLoadMore||!this.containerHeight?{}:{maxHeight:`${this.containerHeight*.85}px`,overflow:`hidden`}},displayedItems(){return this.displayedCount===null||this.displayedCount>=this.items.length?this.items:this.items.slice(0,this.displayedCount+this.itemsPerLoad)},showLoadMore(){return this.initialItemsCount!==null&&this.displayedCount<this.items.length}},watch:{items(){this.itemsChanged=!0},initialItemsCount(e){e!==null&&(this.displayedCount=e)}},mounted(){this.reinitUtilityAnimation(),this.observer=new ResizeObserver(e=>{e.length&&(this.containerHeight=e[0].contentRect.height)}),this.observer.observe(this.$refs.group)},updated(){this.itemsChanged&&(this.itemsChanged=!1,this.reinitUtilityAnimation())},beforeDestroy(){this.observer&&this.observer.disconnect()},methods:{reinitUtilityAnimation(){this.observeOnScroll&&this.$refs.items&&this.$refs.items.length!==0&&(w.instances=[],w.init(Array.from(this.$refs.items)),w.addObserver())},loadMore(){this.displayedCount=this.itemsPerLoad?Math.min(this.displayedCount+this.itemsPerLoad,this.items.length):this.items.length,this.$nextTick(()=>{this.reinitUtilityAnimation()})}},props:{items:{type:Array,default:()=>[]},columns:{type:Object,default:()=>({sm:1,md:2,lg:3,xl:3})},gap:{type:String,default:`1rem`},observeOnScroll:{type:Boolean,default:!0},initialItemsCount:{type:Number,default:null},itemsPerLoad:{type:Number,default:6},headline:{type:Object,default:null},socials:{type:Array,default:()=>S.socials}}},k={class:`container`},A={class:`row`},j={class:`col`},M={class:`masonry-grid__header`},N={class:`masonry-grid__socials`},P=[`href`],F={key:0,class:`masonry-grid__load-more text-center`},I=Object.assign(v(O,[[`render`,D]]),{__name:`MasonryGrid`}),O.__docgenInfo=Object.assign({displayName:O.name??O.__name},{exportName:`default`,displayName:`masonry-grid`,description:``,tags:{},props:[{name:`items`,type:{name:`array`},defaultValue:{func:!1,value:`[]`}},{name:`columns`,type:{name:`object`},defaultValue:{func:!1,value:`{
  sm: 1,
  md: 2,
  lg: 3,
  xl: 3
}`}},{name:`gap`,type:{name:`string`},defaultValue:{func:!1,value:`'1rem'`}},{name:`observeOnScroll`,type:{name:`boolean`},defaultValue:{func:!1,value:`true`}},{name:`initialItemsCount`,type:{name:`number`},defaultValue:{func:!1,value:`null`}},{name:`itemsPerLoad`,type:{name:`number`},defaultValue:{func:!1,value:`6`}},{name:`headline`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`socials`,type:{name:`array`},defaultValue:{func:!0,value:`() => FooterData.socials`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/masonry-grid.vue`]})})))()}var R,z,B,V,H;function U(){return(U=e((()=>{L(),E(),R={component:I,argTypes:{},title:`Components/Masonry Grid`},z=[{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1770218107043,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:1`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`Launching our new whitepaper on Zero Trust adoption. Learn how to implement comprehensive security strategies.`,stats:{likes:45,comments:3,reposts:1},media:[{type:`image`,src:`https://picsum.photos/id/1024/800/600`}]},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1770218107043,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:2`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`Proud of our team winning the Partner of the Year award! 🏆`,stats:{likes:210,comments:22,reposts:7},media:[{type:`image`,src:`https://picsum.photos/id/1005/800/900`}]},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1770201385023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:3`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`Quick tip: Secure score improvements you can do today.`,stats:{likes:80,comments:6,reposts:2}},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1770124985023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:4`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`Event recap: Key takeaways from our latest webinar on cloud security.`,stats:{likes:60,comments:4,reposts:1},media:[{type:`image`,src:`https://picsum.photos/id/1035/800/500`}]},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1770038585023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:5`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`We are hiring! Join our growing engineering team.`,stats:{likes:120,comments:10,reposts:5}},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1769952185023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:6`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`AVD automation – a behind-the-scenes look at our deployment process.`,stats:{likes:90,comments:8,reposts:3},media:[{type:`image`,src:`https://picsum.photos/id/1015/800/700`}]},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1769865785023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:7`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`Watch our latest video on Microsoft 365 security best practices!`,stats:{likes:150,comments:15,reposts:8},media:[{type:`video`,src:`https://www.youtube.com/watch?v=dQw4w9WgXcQ`,thumbnail:`https://picsum.photos/id/1018/800/450`}]},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1769779385023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:8`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`New blog post: Understanding Azure AD security configurations. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,stats:{likes:75,comments:5,reposts:2},media:[{type:`image`,src:`https://picsum.photos/id/1025/800/600`}],resharedPost:{author:{name:`glueckkanja`,handle:`@glueckkanja`,avatarUrl:`https://i.pravatar.cc/80?img=19`},postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:8`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`New blog post: Understanding Azure AD security configurations. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,media:[{type:`image`}]}},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1769779385023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:8`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`New blog post: Understanding Azure AD security configurations. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,stats:{likes:75,comments:5,reposts:2},media:[{type:`image`,src:`https://picsum.photos/id/1025/800/600`}]},{author:{name:`glueckkanja`,handle:`@glueckkanja`},postedAt:1769779385023,postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:8`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`New blog post: Understanding Azure AD security configurations. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,stats:{likes:75,comments:5,reposts:2},media:[{type:`image`,src:`https://picsum.photos/id/1025/800/600`}],resharedPost:{author:{name:`glueckkanja`,handle:`@glueckkanja`,avatarUrl:`https://i.pravatar.cc/80?img=19`},postUrl:`https://www.linkedin.com/feed/update/urn:li:activity:8`,companyPageUrl:`https://www.linkedin.com/company/glueckkanja`,contentHtml:`New blog post: Understanding Azure AD security configurations. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,media:[{type:`image`,src:`https://picsum.photos/id/1025/800/600`}]}}],B={args:{items:z,headline:{text:`Social Feed`}},render:e=>({components:{MasonryGrid:I,SocialPostCard:T},setup(){return{args:e}},template:`
      <MasonryGrid v-bind="args">
        <template #default="{ item, index }">
          <SocialPostCard v-bind="item" :index="index" :hasAnimation="true" />
        </template>
      </MasonryGrid>
    `})},V={args:{items:z,columns:{sm:1,md:2,lg:3,xl:3},gap:`1rem`,observeOnScroll:!0,initialItemsCount:3,itemsPerLoad:3},render:e=>({components:{MasonryGrid:I,SocialPostCard:T},setup(){return{args:e}},template:`
      <MasonryGrid v-bind="args">
        <template #default="{ item, index }">
          <SocialPostCard v-bind="item" :index="index" :hasAnimation="true" />
        </template>
      </MasonryGrid>
    `})},H=[`Default`,`WithLoadMore`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    items: mockPosts,
    headline: {
      text: 'Social Feed'
    }
  },
  render: args => ({
    components: {
      MasonryGrid,
      SocialPostCard
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <MasonryGrid v-bind="args">
        <template #default="{ item, index }">
          <SocialPostCard v-bind="item" :index="index" :hasAnimation="true" />
        </template>
      </MasonryGrid>
    \`
  })
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    items: mockPosts,
    columns: {
      sm: 1,
      md: 2,
      lg: 3,
      xl: 3
    },
    gap: '1rem',
    observeOnScroll: true,
    initialItemsCount: 3,
    itemsPerLoad: 3
  },
  render: args => ({
    components: {
      MasonryGrid,
      SocialPostCard
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <MasonryGrid v-bind="args">
        <template #default="{ item, index }">
          <SocialPostCard v-bind="item" :index="index" :hasAnimation="true" />
        </template>
      </MasonryGrid>
    \`
  })
}`,...V.parameters?.docs?.source}}}})))()}U();export{B as Default,V as WithLoadMore,H as __namedExportsOrder,R as default};