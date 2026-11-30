import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./CYfHcU-c.js";import{n as r,t as i}from"./CDHY-NQS.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),r(),a={component:n,argTypes:{limit:{description:`Amount of visible Words in a Post Preview`,type:`number`},headline:{description:`Headline of the Component`,type:`string`},subline:{description:`Subline of the Component`,type:`string`},level:{description:`Headline Level`,type:`string`},headlineClasses:{description:`Headline Classes`,type:`string`},sublineClasses:{description:`Subline Classes`,type:`string`},spacing:{description:`Component Spacing`,type:`string`},slider:{description:`Enables Slider`,type:`boolean`},bgColor:{description:`Sets Background Color`,type:`string`},cta:{description:`Cta Object`,type:`object`},caseStudies:{description:`Filters for Casestudies`,type:`boolean`},events:{description:`Filters for Events`,type:`boolean`},combine:{description:`Combines different types of Blogs`,type:`boolean`},limitCaseStudies:{description:`Limits the Amount of Casestudies in Blog Recent`,type:`number`},limitEvents:{description:`Limits the Amount of Events in Blog Recent`,type:`number`},hideContainer:{description:`Places Blogs in a grid form`,type:`boolean`},sticky:{description:`Enables Sticky Feature for Component`,type:`boolean`},tag:{description:`Filters for certain Tags`,type:`string`}},title:`Components/Blog Recent`},o={args:{limit:21,headline:`lorem ipsum headline`,slider:!0,posts:i}},s={args:{limit:21,headline:`lorem ipsum headline`,subline:`lorem ipsum subline lorem ipsum lorem ipsum lorem ipsum`,slider:!0}},c={args:{limit:21,headline:`lorem ipsum headline`,level:`h2`,headlineClasses:`text-white`,slider:!0,bgColor:`var(--color-gk-violet)`}},l={args:{limit:21,headline:`lorem ipsum headline`,slider:!0,events:!0,cta:{text:`Primary Button`,href:`https://www.youtube.com/watch?v=m2pa27Hv8K0`,skin:`primary`,button:!0,external:!0}}},u={args:{reversed:!0,limit:21,headline:`lorem ipsum headline`,slider:!0,events:!0,cta:{text:`Primary Button Internal`,href:`javascript:void(0)`,skin:`primary`,button:!0,external:!1}}},d={args:{limit:21,limitCaseStudies:5,headline:`lorem ipsum headline`,slider:!0,caseStudies:!0}},f={args:{limit:21,headline:`lorem ipsum headline`,slider:!1,hideContainer:!0}},p={args:{limit:21,limitEvents:2,headline:`lorem ipsum headline`,slider:!0,combine:!0}},m=[`BlogRecent`,`BlogRecentSubline`,`BlogRecentHeadline`,`Events`,`EventsReversed`,`CaseStudies`,`HideContainer`,`Combined`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    headline: 'lorem ipsum headline',
    slider: true,
    posts: Posts
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    headline: 'lorem ipsum headline',
    subline: 'lorem ipsum subline lorem ipsum lorem ipsum lorem ipsum',
    slider: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    headline: 'lorem ipsum headline',
    level: 'h2',
    headlineClasses: 'text-white',
    slider: true,
    bgColor: 'var(--color-gk-violet)'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    headline: 'lorem ipsum headline',
    slider: true,
    events: true,
    cta: {
      text: 'Primary Button',
      href: 'https://www.youtube.com/watch?v=m2pa27Hv8K0',
      skin: 'primary',
      button: true,
      external: true
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    reversed: true,
    limit: 21,
    headline: 'lorem ipsum headline',
    slider: true,
    events: true,
    cta: {
      text: 'Primary Button Internal',
      href: 'javascript:void(0)',
      skin: 'primary',
      button: true,
      external: false
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    limitCaseStudies: 5,
    headline: 'lorem ipsum headline',
    slider: true,
    caseStudies: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    headline: 'lorem ipsum headline',
    slider: false,
    hideContainer: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    limit: 21,
    limitEvents: 2,
    headline: 'lorem ipsum headline',
    slider: true,
    combine: true
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{o as BlogRecent,c as BlogRecentHeadline,s as BlogRecentSubline,d as CaseStudies,p as Combined,l as Events,u as EventsReversed,f as HideContainer,m as __namedExportsOrder,a as default};