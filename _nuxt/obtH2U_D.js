import{n as e}from"./B_0XZfqm.js";import{Et as t,G as n,J as r,L as i,S as a,b as o,f as s,t as c,y as l}from"./CTyid2q9.js";import{a as u,i as d}from"./CKi82ntb.js";import{n as f,t as p}from"./DdQVty9b.js";function m(e,c,u,d,f,m){let h=p;return n(),a(`div`,{class:t([`event-list container`,{"event-list--overlap":u.overlap,"is-sticky-scroller":u.sticky,[u.spacing]:!0}])},[l(`div`,g,[(n(!0),a(s,null,r(m.mergedTeasers,(e,t)=>(n(),o(h,i({key:t,ref_for:!0},e),null,16))),128))])],2)}var h,g,_;function v(){return(v=e((()=>{f(),c(),u(),h={name:`EventList`,props:{list:{type:Array,required:!0},overlap:{type:Boolean,default:!1},settings:{type:Array,default:()=>[]},sticky:{type:Boolean,default:!1},spacing:{type:String,default:`space-bottom-3`}},computed:{mergedTeasers(){let e=0,t=[];return this.list?.forEach((n,r)=>{let i=r+1,a=this.settings[e]||{},o=n.variant||a.variant;if(a.teaser){let r=this.getTeaserProps(a.teaser,{},o,i);t.push(r),e++,a=this.settings[e]||{},o=n.variant||a.variant}let s=this.getTeaserProps(n,n,o,i);t.push(s),e++}),t}},methods:{getTeaserProps(e,t,n,r){let i={...t,...e};return i.variant=n||t.variant,i.index=r,i}}},g={class:`event-list__row row col-lg-12`},_=Object.assign(d(h,[[`render`,m]]),{__name:`EventList`}),h.__docgenInfo=Object.assign({displayName:h.name??h.__name},{displayName:`EventList`,exportName:`default`,description:``,tags:{},props:[{name:`list`,type:{name:`array`},required:!0},{name:`overlap`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`settings`,type:{name:`array`},defaultValue:{func:!1,value:`[]`}},{name:`sticky`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`spacing`,type:{name:`string`},defaultValue:{func:!1,value:`'space-bottom-3'`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/event-list.vue`]})})))()}var y,b,x;function S(){return(S=e((()=>{v(),y={component:_,argTypes:{list:{description:`List of Events`,type:`array`},settings:{description:`Event Teaser Variant/Size`,type:`array`}},title:`Components/Event List`},b={args:{list:[{url:`javascript:void(0)`,headline:`Neue Headline 2. Thema, maximal 2 Zeilig`,content:`Even in the midst of the all the negative influences from family TWhen I was a young man, even a teenager for that matter, I always had an optimism that was`,moment:`16.02.2022`,time:`14-15 Uhr`,shapes:[{color:`var(--color-gk-petrol)`},{color:`var(--color-gk-yellow)`}],webcast:!0,author:[`Nadine Kern`,`Max Mustermann`],image:{img:`/demo/authors-demo.png`,alt:`lorem ipsum`},badge:{text:`Neuer Webcast`,icon:``},cta:{text:`Jetzt anmelden`,href:`javascript:void(0)`,skin:`primary`,button:!0,external:!0}},{url:`javascript:void(0)`,headline:`Neue Headline 2. Thema, maximal 2 Zeilig`,content:`<ul><li>I always had an optimism that was hard for others</li><li>Even in the midst of the all the negative influences from family TWhen I was a young man, even a teenager for that matter, I always had an optimism that was</li></ul>`,moment:`16.02.2022`,time:`14-15 Uhr`,shapes:[{color:`var(--color-gk-green)`}],webcast:!0,author:[`Nadine Kern`,`Max Mustermann`],image:{img:`/demo/authors-demo.png`,alt:`lorem ipsum`},badge:{text:`Neuer Webcast`,icon:``},cta:{text:`Jetzt anmelden`,href:`javascript:void(0)`,skin:`primary`,button:!0,external:!0}},{url:`javascript:void(0)`,headline:`Microsoft 365 Holistic Workplace Security via Teams Meeting`,time:`1-4 Tage`,shapes:[{color:`var(--color-gk-yellow)`},{color:`var(--color-gk-mid-blue)`}],author:[`Nadine Kern`,`Max Mustermann`],image:{img:`/demo/authors-demo.png`,alt:`lorem ipsum`},badge:{text:`Training`,textColor:`var(--color-black)`,color:`var(--color-sunglow)`},price:`Kostenlos`},{url:`javascript:void(0)`,headline:`Microsoft 365 Holistic Workplace Security via Teams Meeting`,time:`1-4 Tage`,shapes:[{color:`var(--color-gk-yellow)`},{color:`var(--color-gk-mid-blue)`}],author:[`Nadine Kern`,`Max Mustermann`],image:{img:`/demo/authors-demo.png`,alt:`lorem ipsum`},badge:{text:`Training`,textColor:`var(--color-black)`,color:`var(--color-sunglow)`},price:`Kostenlos`},{url:`javascript:void(0)`,headline:`Microsoft 365 Holistic Workplace Security via Teams Meeting`,time:`1-4 Tage`,shapes:[{color:`var(--color-gk-yellow)`},{color:`var(--color-gk-mid-blue)`}],author:[`Nadine Kern`,`Max Mustermann`],image:{img:`/demo/authors-demo.png`,alt:`lorem ipsum`},badge:{text:`Training`,textColor:`var(--color-black)`,color:`var(--color-sunglow)`},price:`Kostenlos`},{url:`javascript:void(0)`,headline:`Microsoft 365 Holistic Workplace Security via Teams Meeting`,time:`1-4 Tage`,shapes:[{color:`var(--color-gk-yellow)`},{color:`var(--color-gk-mid-blue)`}],author:[`Nadine Kern`,`Max Mustermann`],image:{img:`/demo/authors-demo.png`,alt:`lorem ipsum`},badge:{text:`Training`,textColor:`var(--color-black)`,color:`var(--color-sunglow)`},price:`Kostenlos`}],settings:[{variant:6},{variant:6},{variant:8,teaser:{url:`javascript:void(0)`,teaser:!0,headline:`Eigenes Training Lorem Ipsum dolor Lorem ipsum dolor sit amet, consectetuer adipiscing elit.`,content:`<ul><li>I always had an optimism that was hard for others</li><li>Even in the midst of the all the negative influences from family TWhen I was a young man, even a teenager for that matter, I always had an optimism that was</li></ul>`,cta:{text:`Schulungen anfragen`,skin:`secondary is-light`,button:!0}}},{variant:4}]}},x=[`EventList`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    list: [{
      url: 'javascript:void(0)',
      headline: 'Neue Headline 2. Thema, maximal 2 Zeilig',
      content: 'Even in the midst of the all the negative influences from family TWhen I was a young man, even a teenager for that matter, I always had an optimism that was',
      moment: '16.02.2022',
      time: '14-15 Uhr',
      shapes: [{
        color: 'var(--color-gk-petrol)'
      }, {
        color: 'var(--color-gk-yellow)'
      }],
      webcast: true,
      author: ['Nadine Kern', 'Max Mustermann'],
      image: {
        img: '/demo/authors-demo.png',
        alt: 'lorem ipsum'
      },
      badge: {
        text: 'Neuer Webcast',
        icon: ''
      },
      cta: {
        text: 'Jetzt anmelden',
        href: 'javascript:void(0)',
        skin: 'primary',
        button: true,
        external: true
      }
    }, {
      url: 'javascript:void(0)',
      headline: 'Neue Headline 2. Thema, maximal 2 Zeilig',
      content: '<ul><li>I always had an optimism that was hard for others</li><li>Even in the midst of the all the negative influences from family TWhen I was a young man, even a teenager for that matter, I always had an optimism that was</li></ul>',
      moment: '16.02.2022',
      time: '14-15 Uhr',
      shapes: [{
        color: 'var(--color-gk-green)'
      }],
      webcast: true,
      author: ['Nadine Kern', 'Max Mustermann'],
      image: {
        img: '/demo/authors-demo.png',
        alt: 'lorem ipsum'
      },
      badge: {
        text: 'Neuer Webcast',
        icon: ''
      },
      cta: {
        text: 'Jetzt anmelden',
        href: 'javascript:void(0)',
        skin: 'primary',
        button: true,
        external: true
      }
    }, {
      url: 'javascript:void(0)',
      headline: 'Microsoft 365 Holistic Workplace Security via Teams Meeting',
      time: '1-4 Tage',
      shapes: [{
        color: 'var(--color-gk-yellow)'
      }, {
        color: 'var(--color-gk-mid-blue)'
      }],
      author: ['Nadine Kern', 'Max Mustermann'],
      image: {
        img: '/demo/authors-demo.png',
        alt: 'lorem ipsum'
      },
      badge: {
        text: 'Training',
        textColor: 'var(--color-black)',
        color: 'var(--color-sunglow)'
      },
      price: 'Kostenlos'
    }, {
      url: 'javascript:void(0)',
      headline: 'Microsoft 365 Holistic Workplace Security via Teams Meeting',
      time: '1-4 Tage',
      shapes: [{
        color: 'var(--color-gk-yellow)'
      }, {
        color: 'var(--color-gk-mid-blue)'
      }],
      author: ['Nadine Kern', 'Max Mustermann'],
      image: {
        img: '/demo/authors-demo.png',
        alt: 'lorem ipsum'
      },
      badge: {
        text: 'Training',
        textColor: 'var(--color-black)',
        color: 'var(--color-sunglow)'
      },
      price: 'Kostenlos'
    }, {
      url: 'javascript:void(0)',
      headline: 'Microsoft 365 Holistic Workplace Security via Teams Meeting',
      time: '1-4 Tage',
      shapes: [{
        color: 'var(--color-gk-yellow)'
      }, {
        color: 'var(--color-gk-mid-blue)'
      }],
      author: ['Nadine Kern', 'Max Mustermann'],
      image: {
        img: '/demo/authors-demo.png',
        alt: 'lorem ipsum'
      },
      badge: {
        text: 'Training',
        textColor: 'var(--color-black)',
        color: 'var(--color-sunglow)'
      },
      price: 'Kostenlos'
    }, {
      url: 'javascript:void(0)',
      headline: 'Microsoft 365 Holistic Workplace Security via Teams Meeting',
      time: '1-4 Tage',
      shapes: [{
        color: 'var(--color-gk-yellow)'
      }, {
        color: 'var(--color-gk-mid-blue)'
      }],
      author: ['Nadine Kern', 'Max Mustermann'],
      image: {
        img: '/demo/authors-demo.png',
        alt: 'lorem ipsum'
      },
      badge: {
        text: 'Training',
        textColor: 'var(--color-black)',
        color: 'var(--color-sunglow)'
      },
      price: 'Kostenlos'
    }],
    settings: [{
      variant: 6
    }, {
      variant: 6
    }, {
      variant: 8,
      teaser: {
        url: 'javascript:void(0)',
        teaser: true,
        headline: 'Eigenes Training Lorem Ipsum dolor Lorem ipsum dolor sit amet, consectetuer adipiscing elit.',
        content: '<ul><li>I always had an optimism that was hard for others</li><li>Even in the midst of the all the negative influences from family TWhen I was a young man, even a teenager for that matter, I always had an optimism that was</li></ul>',
        cta: {
          text: 'Schulungen anfragen',
          skin: 'secondary is-light',
          button: true
        }
      }
    }, {
      variant: 4
    }]
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as EventList,x as __namedExportsOrder,y as default};