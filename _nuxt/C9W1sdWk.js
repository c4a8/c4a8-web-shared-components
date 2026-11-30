import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,L as a,Ot as o,S as s,b as c,f as l,kt as u,rt as d,t as f,x as p,y as m}from"./CTyid2q9.js";import{n as h,t as g}from"./BlktTywD.js";import{a as _,i as v}from"./CKi82ntb.js";import{n as y,t as b}from"./CzpUIRnF.js";import{n as x,t as S}from"./De7Zae7h.js";import{n as C,t as w}from"./BDe0_3vI.js";import{n as T,t as E}from"./iPfYtLqn.js";function D(e,i,o,l,d,f){let h=b,g=x,_=w;return r(),s(`div`,{class:n([`highlight-teaser__infos`,{"highlight-teaser__infos--fade-out":d.isFadingOut,"highlight-teaser__infos--fade-in":d.isFadingIn}]),ref:`infos`},[o.pagination?(r(),s(`div`,{key:0,class:n([`highlight-teaser__infos-pagination`,{"highlight-teaser__infos-pagination--first":f.isFirstEntryOrInAnimation},{"highlight-teaser__infos-pagination--last":f.isLastEntryOrInAnimation}])},[t(h,{class:`highlight-teaser__infos-icon-prev`,icon:`arrow`,direction:`left`,onClick:o.prev},null,8,[`onClick`]),m(`div`,k,u(o.currentPage)+` / `+u(o.lastPage),1),t(h,{class:`highlight-teaser__infos-icon-next`,icon:`arrow`,onClick:o.next},null,8,[`onClick`])],2)):p(``,!0),m(`div`,A,[f.logo?(r(),c(g,a({key:0,class:`highlight-teaser__infos-logo`},f.logo),null,16)):p(``,!0),m(`div`,j,u(f.currentEntry.title),1),m(`p`,M,u(f.currentEntry.subline),1),t(_,{list:f.currentEntry.ctaList,classes:`highlight-teaser__infos-cta-list`},null,8,[`list`])],512)],2)}var O,k,A,j,M,N;function P(){return(P=e((()=>{y(),S(),C(),f(),_(),O={tagName:`highlight-teaser-infos`,data(){return{isFadingOut:!1,isFadingIn:!1,currentIndex:0,timeout:null,timeoutDelay:1600,reducedTimeoutDelay:700,skipTransitionEnd:!1}},computed:{logo(){return this.currentEntry?this.currentEntry.logo:null},currentEntry(){return this.entries?this.entries[this.currentIndex]:this.entry},isInAnimation(){return this.isFadingOut||this.isFadingIn},isFirstEntryOrInAnimation(){return this.isInAnimation||this.isFirstEntry},isLastEntryOrInAnimation(){return this.isInAnimation||this.isLastEntry}},mounted(){let e=this.$refs.content;this.currentIndex=this.index,this.reduceAnimation&&(this.timeoutDelay=this.reducedTimeoutDelay),e&&e.addEventListener(`transitionend`,this.handleTransitionEnd)},beforeDestroy(){let e=this.$refs.content;e&&e.removeEventListener(`transitionend`,this.handleTransitionEnd)},methods:{emitTransitionEnd(){(this.isFadingIn||this.isFadingOut)&&this.$emit(`transitionsEnd`)},resetTransitions(){this.isFadingIn=!1,this.isFadingOut=!1},handleTransitionEnd(){this.skipTransitionEnd||(this.isFadingOut?(this.isFadingOut=!1,this.isFadingIn=!0,this.currentIndex=this.index):(this.emitTransitionEnd(),this.resetTransitions()))},resetTranstitionsFallback(){window.clearTimeout(this.timeout),this.timeout=setTimeout(()=>{this.emitTransitionEnd(),this.resetTransitions()},this.timeoutDelay)},update(e=!1){this.resetTransitions(),this.currentIndex=this.lastIndex,this.$nextTick(()=>{this.isFadingOut=!0,this.isFadingIn=!1,this.resetTranstitionsFallback(),e&&this.handleTransitionEnd()})}},watch:{index(){window.clearTimeout(this.timeout),this.isFadingIn||this.isFadingOut?(this.skipTransitionEnd=!0,this.$nextTick(()=>{this.skipTransitionEnd=!1,this.update(!0)})):this.update()}},props:{pagination:Boolean,lastIndex:Number,index:Number,currentPage:Number,lastPage:Number,entry:Object,entries:Array,prev:Function,next:Function,isFirstEntry:Boolean,isLastEntry:Boolean,reducedAnimation:Boolean}},k={class:`highlight-teaser__infos-current`},A={class:`highlight-teaser__infos-content`,ref:`content`},j={class:`highlight-teaser__infos-title`},M={class:`highlight-teaser__infos-subline`},N=Object.assign(v(O,[[`render`,D]]),{__name:`HighlightTeaserInfos`}),O.__docgenInfo=Object.assign({displayName:O.name??O.__name},{exportName:`default`,displayName:`highlight-teaser-infos`,description:``,tags:{},props:[{name:`pagination`,type:{name:`boolean`}},{name:`lastIndex`,type:{name:`number`}},{name:`index`,type:{name:`number`}},{name:`currentPage`,type:{name:`number`}},{name:`lastPage`,type:{name:`number`}},{name:`entry`,type:{name:`object`}},{name:`entries`,type:{name:`array`}},{name:`prev`,type:{name:`func`}},{name:`next`,type:{name:`func`}},{name:`isFirstEntry`,type:{name:`boolean`}},{name:`isLastEntry`,type:{name:`boolean`}},{name:`reducedAnimation`,type:{name:`boolean`}}],events:[{name:`transitionsEnd`}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/highlight-teaser-infos.vue`]})})))()}function F(e,a,c,u,f,p){let h=x,g=N,_=T;return r(),s(`div`,{class:n(p.classList),style:o(p.style)},[m(`div`,L,[m(`div`,R,[m(`div`,{class:n([`highlight-teaser__slider-blur`,{"highlight-teaser__slider-blur--in-animation":f.inAnimation}])},[t(h,{img:p.activeEntry.image.img,alt:p.activeEntry.image.alt,cloudinary:p.activeEntry.image.cloudinary,class:`highlight-teaser__blur-image`,"img-src-sets":`highlightTeaser`},null,8,[`img`,`alt`,`cloudinary`])],2),t(_,{options:p.sliderOptions,"hide-background":!0,class:`highlight-teaser__slider`},{default:d(()=>[(r(!0),s(l,null,i(p.limitedEntries,(e,n)=>(r(),s(`div`,{class:`highlight-teaser__entry`,key:n},[m(`div`,z,[t(h,{img:e.image.img,alt:e.image.alt,cloudinary:e.image.cloudinary,class:`highlight-teaser__image`,"img-src-sets":`highlightTeaser`},null,8,[`img`,`alt`,`cloudinary`])]),t(g,{pagination:p.pagination,"current-page":n+1,"last-page":p.lastPage,entry:e},null,8,[`pagination`,`current-page`,`last-page`,`entry`])]))),128))]),_:1},8,[`options`])]),m(`div`,B,[m(`div`,V,[m(`div`,H,[t(g,{pagination:p.pagination,"current-page":p.currentPage,"last-page":p.lastPage,entry:p.activeEntry,entries:c.entries,next:p.next,prev:p.prev,"is-first-entry":p.isFirstEntry,"is-last-entry":p.isLastEntry,"is-changing":e.isChanging,index:f.index,"last-index":f.lastIndex,"reduced-animation":p.reducedAnimationValue,onTransitionsEnd:p.handleTransitionsEnd},null,8,[`pagination`,`current-page`,`last-page`,`entry`,`entries`,`next`,`prev`,`is-first-entry`,`is-last-entry`,`is-changing`,`index`,`last-index`,`reduced-animation`,`onTransitionsEnd`])])])])],512)],6)}var I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{S(),P(),E(),h(),f(),_(),I={tagName:`highlight-teaser`,data(){return{index:0,lastIndex:0,inAnimation:!1}},computed:{classList(){return[`highlight-teaser`,this.spacing,`vue-component`,this.rightDirection?`highlight-teaser--right-direction`:``,this.reducedAnimationValue?`highlight-teaser--reduce-animation`:``]},style(){return`--highlight-teaser-animation-color: ${this.animationColor===void 0?`var(--color-primary)`:this.animationColor};`},reducedAnimationValue(){return g.isTrue(this.reduceAnimation)},limitValue(){let e=parseInt(this.limit,10);return e>0?e:3},isFirstEntry(){return this.index===0},isLastEntry(){return this.index===this.entries.length-1},activeEntry(){return this.entries[this.index]},currentPage(){return this.index+1},lastPage(){return this.entries.length},pagination(){return this.entries.length>1},limitedEntries(){return this.entries.slice(0,this.limitValue)},sliderOptions(){return{rows:0,slidesToShow:1,slidesToScroll:1,dots:!1,centerMode:!1,fade:!0,dotsClass:`slick-pagination is-default`,arrows:!1,responsive:[{breakpoint:992,settings:{centerMode:!0,infinite:!1,centerPadding:`30px`,slidesToShow:1,slidesToScroll:1,dots:!1,fade:!1}},{breakpoint:576,settings:{centerMode:!0,infinite:!1,centerPadding:`20px`,slidesToShow:1,slidesToScroll:1,dots:!1,fade:!1}}]}},rightDirection(){return!this.lastIndex||this.lastIndex<this.index}},methods:{handleTransitionsEnd(){this.inAnimation=!1},next(){this.isLastEntry||this.switchSlide(!0)},prev(){this.isFirstEntry||this.switchSlide(!1)},switchSlide(e){let t=this.$refs.container;if(!t)return;let n=t.querySelector(`.js-slick-carousel`);n&&(this.lastIndex=this.index,e?this.index++:this.index--,this.inAnimation=!0,$(n).slick(`slickGoTo`,this.index))}},props:{entries:Array,limit:Number,spacing:String,reduceAnimation:{default:null},animationColor:String}},L={class:`highlight-teaser__container`,ref:`container`},R={class:`highlight-teaser__slider-container`},z={class:`highlight-teaser__entry-image`},B={class:`highlight-teaser__overlay`},V={class:`highlight-teaser__overlay-container`},H={class:`highlight-teaser__overlay-infos`},U=Object.assign(v(I,[[`render`,F]]),{__name:`HighlightTeaser`}),I.__docgenInfo=Object.assign({displayName:I.name??I.__name},{exportName:`default`,displayName:`highlight-teaser`,description:``,tags:{},props:[{name:`entries`,type:{name:`array`}},{name:`limit`,type:{name:`number`}},{name:`spacing`,type:{name:`string`}},{name:`reduceAnimation`,type:{name:`object`},defaultValue:{func:!1,value:`null`}},{name:`animationColor`,type:{name:`string`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/highlight-teaser.vue`]})})))()}var G,K,q,J,Y;function X(){return(X=e((()=>{W(),G={title:`Components/Highlight Teaser`,component:U},K={args:{animationColor:`var(--color-secondary)`,entries:[{title:`Azure @ DEKRA`,subline:`Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`,image:{img:`/casestudies/casestudy-dekra-v2.png`,alt:`Dekra Casestudy`,cloudinary:!0},logo:{img:`/w_140/logos/cust-dekra.png`,url:`javascript:void(0);`,alt:`DEKRA`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]},{title:`BRZ`,subline:`lorem ipsum dolor sit`,image:{img:`casestudies/casestudy-brz.png`,alt:`BRZ Casestudy`,cloudinary:!0},logo:{img:`/w_180/logos/cust-brz.png`,alt:`BRZ`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy 2`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]},{title:`Enercron`,subline:`lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,image:{img:`casestudies/casestudy-enercon.jpg`,alt:`Enercron Casestudy`,cloudinary:!0},logo:{img:`/w_180/logos/cust-enercon.png`,url:`javascript:void(0);`,alt:`Enercron`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy 3`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]}]}},q={args:{spacing:`space-top-3`,entries:[{title:`Azure @ DEKRA`,subline:`Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`,image:{img:`/casestudies/casestudy-dekra-v2.png`,alt:`Dekra Casestudy`,cloudinary:!0},logo:{img:`/w_140/logos/cust-dekra.png`,url:`https://www.dekra.com/`,alt:`DEKRA`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]}]}},J={args:{reduceAnimation:!0,entries:[{title:`Azure @ DEKRA`,subline:`Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`,image:{img:`/casestudies/casestudy-dekra-v2.png`,alt:`Dekra Casestudy`,cloudinary:!0},logo:{img:`/w_140/logos/cust-dekra.png`,url:`javascript:void(0);`,alt:`DEKRA`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]},{title:`BRZ`,subline:`lorem ipsum dolor sit`,image:{img:`/casestudies/casestudy-brz.png`,alt:`BRZ Casestudy`,cloudinary:!0},logo:{img:`/w_180/logos/cust-brz.png`,alt:`BRZ`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy 2`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]},{title:`Enercron`,subline:`lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,image:{img:`/casestudies/casestudy-enercon.jpg`,alt:`Enercron Casestudy`,cloudinary:!0},logo:{img:`/w_180/logos/cust-enercon.png`,url:`javascript:void(0);`,alt:`Enercron`,cloudinary:!0},ctaList:[{ctaText:`Zur Casestudy 3`,ctaHref:`javascript:void(0);`,skin:`primary`,link:!0}]}]}},Y=[`HighlightTeaser`,`OneEntry`,`ReduceAnimation`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    animationColor: 'var(--color-secondary)',
    entries: [{
      title: 'Azure @ DEKRA',
      subline: 'Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)',
      image: {
        img: '/casestudies/casestudy-dekra-v2.png',
        alt: 'Dekra Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_140/logos/cust-dekra.png',
        url: 'javascript:void(0);',
        alt: 'DEKRA',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }, {
      title: 'BRZ',
      subline: 'lorem ipsum dolor sit',
      image: {
        img: 'casestudies/casestudy-brz.png',
        alt: 'BRZ Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_180/logos/cust-brz.png',
        alt: 'BRZ',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy 2',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }, {
      title: 'Enercron',
      subline: 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      image: {
        img: 'casestudies/casestudy-enercon.jpg',
        alt: 'Enercron Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_180/logos/cust-enercon.png',
        url: 'javascript:void(0);',
        alt: 'Enercron',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy 3',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }]
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    spacing: 'space-top-3',
    entries: [{
      title: 'Azure @ DEKRA',
      subline: 'Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)',
      image: {
        img: '/casestudies/casestudy-dekra-v2.png',
        alt: 'Dekra Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_140/logos/cust-dekra.png',
        url: 'https://www.dekra.com/',
        alt: 'DEKRA',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }]
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    reduceAnimation: true,
    entries: [{
      title: 'Azure @ DEKRA',
      subline: 'Effiziente Umsetzung der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)',
      image: {
        img: '/casestudies/casestudy-dekra-v2.png',
        alt: 'Dekra Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_140/logos/cust-dekra.png',
        url: 'javascript:void(0);',
        alt: 'DEKRA',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }, {
      title: 'BRZ',
      subline: 'lorem ipsum dolor sit',
      image: {
        img: '/casestudies/casestudy-brz.png',
        alt: 'BRZ Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_180/logos/cust-brz.png',
        alt: 'BRZ',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy 2',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }, {
      title: 'Enercron',
      subline: 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      image: {
        img: '/casestudies/casestudy-enercon.jpg',
        alt: 'Enercron Casestudy',
        cloudinary: true
      },
      logo: {
        img: '/w_180/logos/cust-enercon.png',
        url: 'javascript:void(0);',
        alt: 'Enercron',
        cloudinary: true
      },
      ctaList: [{
        ctaText: 'Zur Casestudy 3',
        ctaHref: 'javascript:void(0);',
        skin: 'primary',
        link: true
      }]
    }]
  }
}`,...J.parameters?.docs?.source}}}})))()}X();export{K as HighlightTeaser,q as OneEntry,J as ReduceAnimation,Y as __namedExportsOrder,G as default};