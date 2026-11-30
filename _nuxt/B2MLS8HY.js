import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./CExkpjFk.js";import{n as r,t as i}from"./Da95Isqy.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),t(),a={component:n,argTypes:{text:{description:`The Text of the Cta`,type:`string`,required:!0},analytics:i,link:{description:`Toggles Link Mode`,type:`boolean`},skin:{description:`The skin of the Cta`,control:{type:`select`},options:[``,`primary`,`secondary`,`primary is-cutoff`,`secondary is-cutoff`,`primary is-cutoff is-light`,`secondary is-cutoff is-light`,`primary is-light`,`secondary is-light`]},width:{description:`Adds helper classes for the width:`,table:{disabled:!1},control:{type:`text`},type:{summary:`Bootstrap widths`,detail:`w-10, w-20, w-30, ... or w-lg-80, w-md-60, ...`}},grow:{control:{type:`boolean`},description:`Will apply w-lg-auto when you don't specify a width.`,type:{summary:null}},href:{description:`The link of the Cta`,type:`string`},target:{description:`The link target`,type:{summary:`Bootstrap widths`,detail:`w-10, w-20, w-30, ... or w-lg-80, w-md-60, ...`},options:[``,`_self`,`_blank`,`_parent`,`_top`],control:{type:`select`}},button:{description:`Toggles Button Mode`,type:`boolean`},alternativeHref:{description:`An alternative link for the pricing details toggle`,type:`string`},type:{description:`The type attribute of the Cta`,control:{type:`select`},options:[``,`submit`,`reset`,`button`],type:`string`},trigger:{description:`A trigger for modals or other components`,control:{type:`select`},options:[``,`modal`],type:`string`},external:{description:`Adds an external icon to the Cta`,type:`boolean`},icon:{description:`Adds an icon to the Cta`,control:{type:`text`},type:{summary:`Icon name`,detail:`arrow, mail, phone, ...`}},download:{description:`Adds an download icon to the Cta`,type:`boolean`},reversed:{description:`Reverses the order of the icon and the text. Does not work with download.`,type:`boolean`},active:{description:`Sets the active State of the Cta`,type:`boolean`},hasBackground:{description:`Sets a semi transparent background for the secondary skin`,type:`boolean`},small:{description:`Reduces the padding and scales the icon down`,type:`boolean`},classes:{description:`Adds classes:`,table:{disabled:!1},control:{type:`text`},type:{summary:`Examples`,detail:`space-4, parent-component-class, ...`}}},title:`Components/Cta`},o={href:`javascript:void(0)`},s=[{label:`Primary / Secondary buttons`,variants:[{...o,text:`Primary`,skin:`primary`,button:!0},{...o,text:`Secondary`,skin:`secondary`,button:!0},{...o,text:`Secondary monochrome`,skin:`secondary`,button:!0,monochrome:!0}]},{label:`Cutoff buttons`,variants:[{...o,text:`Primary cutoff`,skin:`primary is-cutoff`,button:!0},{...o,text:`Secondary cutoff`,skin:`secondary is-cutoff`,button:!0},{...o,text:`Secondary cutoff bg`,skin:`secondary is-cutoff`,button:!0,hasBackground:!0}]},{label:`Buttons with icons`,variants:[{...o,text:`Primary external`,skin:`primary`,button:!0,external:!0},{...o,text:`Primary download`,skin:`primary`,button:!0,download:!0},{...o,text:`Secondary external`,skin:`secondary`,button:!0,external:!0}]},{label:`Small buttons`,variants:[{...o,text:`Primary small`,skin:`primary`,button:!0,small:!0},{...o,text:`Secondary small`,skin:`secondary`,button:!0,small:!0},{...o,text:`Primary small external`,skin:`primary`,button:!0,small:!0,external:!0},{...o,text:`Primary small cutoff external`,skin:`primary is-cutoff`,button:!0,small:!0,external:!0}]}],c=[{label:`Default`,onSurface:!1},{label:`On surface`,onSurface:!0}],l={parameters:{controls:{disable:!0}},render:()=>({components:{CtaComponent:n},setup(){return{sections:c.map(e=>({...e,rows:s.map(t=>({...t,variants:t.variants.map(t=>({...t,onSurface:e.onSurface}))}))}))}},template:`
      <div style="display: flex; flex-direction: column; gap: 3rem;">
        <section
          v-for="section in sections"
          :key="section.label"
          :style="section.onSurface
            ? 'background: var(--color-primary); padding: 2rem; border-radius: 4px; color: var(--color-copy-on-primary); --color-headlines: var(--color-copy-on-primary);'
            : ''"
        >
          <h3 style="margin-bottom: 1.5rem;">{{ section.label }}</h3>
          <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div v-for="row in section.rows" :key="row.label">
              <div style="font-size: 0.75rem; opacity: 0.8; margin-bottom: 0.5rem;">{{ row.label }}</div>
              <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
                <cta-component
                  v-for="(variant, index) in row.variants"
                  :key="index"
                  v-bind="variant"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    `})},u={args:{text:`Primary Button Cutoff`,skin:`primary is-cutoff`,button:!0}},d={args:{text:`Secondary Button Cutoff`,href:`javascript:void(0)`,skin:`secondary is-cutoff`}},f={args:{text:`Secondary Button Cutoff`,href:`javascript:void(0)`,skin:`secondary is-cutoff`,hasBackground:!0}},p={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0}},m={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,download:!0}},h={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,external:!0}},g={args:{text:`Secondary Button`,href:`javascript:void(0)`,skin:`secondary`,button:!0}},_={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,small:!0,external:!0}},v={args:{text:`Secondary Button`,href:`javascript:void(0)`,skin:`secondary`,button:!0,monochrome:!0}},y={args:{text:`Primary Link`,href:`javascript:void(0)`,link:!0}},b={args:{text:`Primary Link`,href:`javascript:void(0)`,link:!0,active:!0}},b.argTypes={width:{table:{disable:!0}},skin:{table:{disable:!0}}},x={args:{text:`Primary Link`,href:`javascript:void(0)`,link:!0,monochrome:!0}},S={args:{text:`Primary Link lorem ipsum dolor sit amet`,href:`javascript:void(0)`,link:!0,reversed:!0}},C={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,loading:!0}},w=[`Overview`,`PrimaryButtonCutoff`,`SecondaryButtonCutoff`,`SecondaryButtonHasBackground`,`PrimaryButton`,`PrimaryButtonDownload`,`PrimaryButtonExternal`,`SecondaryButton`,`PrimaryButtonSmall`,`SecondaryButtonMonochrome`,`PrimaryLink`,`PrimaryLinkActive`,`PrimaryLinkMonochrome`,`PrimaryLinkReversed`,`PrimaryButtonLoading`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    components: {
      CtaComponent
    },
    setup() {
      const sections = overviewSections.map(section => ({
        ...section,
        rows: overviewRows.map(row => ({
          ...row,
          variants: row.variants.map(variant => ({
            ...variant,
            onSurface: section.onSurface
          }))
        }))
      }));
      return {
        sections
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 3rem;">
        <section
          v-for="section in sections"
          :key="section.label"
          :style="section.onSurface
            ? 'background: var(--color-primary); padding: 2rem; border-radius: 4px; color: var(--color-copy-on-primary); --color-headlines: var(--color-copy-on-primary);'
            : ''"
        >
          <h3 style="margin-bottom: 1.5rem;">{{ section.label }}</h3>
          <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div v-for="row in section.rows" :key="row.label">
              <div style="font-size: 0.75rem; opacity: 0.8; margin-bottom: 0.5rem;">{{ row.label }}</div>
              <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
                <cta-component
                  v-for="(variant, index) in row.variants"
                  :key="index"
                  v-bind="variant"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button Cutoff',
    skin: 'primary is-cutoff',
    button: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button Cutoff',
    href: 'javascript:void(0)',
    skin: 'secondary is-cutoff'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button Cutoff',
    href: 'javascript:void(0)',
    skin: 'secondary is-cutoff',
    hasBackground: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    download: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    external: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button',
    href: 'javascript:void(0)',
    skin: 'secondary',
    button: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    small: true,
    external: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button',
    href: 'javascript:void(0)',
    skin: 'secondary',
    button: true,
    monochrome: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link',
    href: 'javascript:void(0)',
    link: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link',
    href: 'javascript:void(0)',
    link: true,
    active: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link',
    href: 'javascript:void(0)',
    link: true,
    monochrome: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link lorem ipsum dolor sit amet',
    href: 'javascript:void(0)',
    link: true,
    reversed: true
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    loading: true
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{l as Overview,p as PrimaryButton,u as PrimaryButtonCutoff,m as PrimaryButtonDownload,h as PrimaryButtonExternal,C as PrimaryButtonLoading,_ as PrimaryButtonSmall,y as PrimaryLink,b as PrimaryLinkActive,x as PrimaryLinkMonochrome,S as PrimaryLinkReversed,g as SecondaryButton,d as SecondaryButtonCutoff,f as SecondaryButtonHasBackground,v as SecondaryButtonMonochrome,w as __namedExportsOrder,a as default};