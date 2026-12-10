import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./CSZYbKiO.js";import{n as r,t as i}from"./Da95Isqy.js";var a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),t(),a={component:n,argTypes:{text:{description:`The Text of the Cta`,type:`string`,required:!0},analytics:i,link:{description:`Toggles Link Mode`,type:`boolean`},skin:{description:`The skin of the Cta`,control:{type:`select`},options:[``,`primary`,`secondary`,`primary is-cutoff`,`secondary is-cutoff`,`primary is-cutoff is-light`,`secondary is-cutoff is-light`,`primary is-light`,`secondary is-light`]},width:{description:`Adds helper classes for the width:`,table:{disabled:!1},control:{type:`text`},type:{summary:`Bootstrap widths`,detail:`w-10, w-20, w-30, ... or w-lg-80, w-md-60, ...`}},grow:{control:{type:`boolean`},description:`Will apply w-lg-auto when you don't specify a width.`,type:{summary:null}},href:{description:`The link of the Cta`,type:`string`},target:{description:`The link target`,type:{summary:`Bootstrap widths`,detail:`w-10, w-20, w-30, ... or w-lg-80, w-md-60, ...`},options:[``,`_self`,`_blank`,`_parent`,`_top`],control:{type:`select`}},button:{description:`Toggles Button Mode`,type:`boolean`},alternativeHref:{description:`An alternative link for the pricing details toggle`,type:`string`},type:{description:`The type attribute of the Cta`,control:{type:`select`},options:[``,`submit`,`reset`,`button`],type:`string`},trigger:{description:`A trigger for modals or other components`,control:{type:`select`},options:[``,`modal`],type:`string`},external:{description:`Adds an external icon to the Cta`,type:`boolean`},icon:{description:`Adds an icon to the Cta`,control:{type:`text`},type:{summary:`Icon name`,detail:`arrow, mail, phone, ...`}},download:{description:`Adds an download icon to the Cta`,type:`boolean`},reversed:{description:`Reverses the order of the icon and the text. Does not work with download.`,type:`boolean`},active:{description:`Sets the active State of the Cta`,type:`boolean`},hasBackground:{description:`Sets a semi transparent background for the secondary skin`,type:`boolean`},small:{description:`Reduces the padding and scales the icon down`,type:`boolean`},classes:{description:`Adds classes:`,table:{disabled:!1},control:{type:`text`},type:{summary:`Examples`,detail:`space-4, parent-component-class, ...`}}},title:`Components/Cta`},o={href:`javascript:void(0)`},s=[{label:`Primary / Secondary buttons`,variants:[{...o,text:`Primary`,skin:`primary`,button:!0},{...o,text:`Secondary`,skin:`secondary`,button:!0},{...o,text:`Secondary monochrome`,skin:`secondary`,button:!0,monochrome:!0}]},{label:`Cutoff buttons`,variants:[{...o,text:`Primary cutoff`,skin:`primary is-cutoff`,button:!0},{...o,text:`Secondary cutoff`,skin:`secondary is-cutoff`,button:!0},{...o,text:`Secondary cutoff bg`,skin:`secondary is-cutoff`,button:!0,hasBackground:!0}]},{label:`Buttons with icons`,variants:[{...o,text:`Primary external`,skin:`primary`,button:!0,external:!0},{...o,text:`Primary download`,skin:`primary`,button:!0,download:!0},{...o,text:`Secondary external`,skin:`secondary`,button:!0,external:!0}]},{label:`Small buttons`,variants:[{...o,text:`Primary small`,skin:`primary`,button:!0,small:!0},{...o,text:`Secondary small`,skin:`secondary`,button:!0,small:!0},{...o,text:`Primary small external`,skin:`primary`,button:!0,small:!0,external:!0},{...o,text:`Primary small cutoff external`,skin:`primary is-cutoff`,button:!0,small:!0,external:!0}]}],c=[{label:`Default`,onSurface:!1},{label:`On surface`,onSurface:!0}],l={parameters:{controls:{disable:!0}},render:()=>({components:{CtaComponent:n},setup(){return{sections:c.map(e=>({...e,rows:s.map(t=>({...t,variants:t.variants.map(t=>({...t,onSurface:e.onSurface}))}))}))}},template:`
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
    `})},u=[`light-blue`,`dark-blue`,`yellow`,`green`,`orange`,`red`,`purple`,`petrol`],d=[{...o,text:`Primary`,skin:`primary`,button:!0},{...o,text:`Primary external`,skin:`primary`,button:!0,external:!0},{...o,text:`Secondary`,skin:`secondary`,button:!0},{...o,text:`Secondary external`,skin:`secondary`,button:!0,external:!0}],f=[{...o,text:`Link`,link:!0},{...o,text:`External Link`,link:!0,external:!0}],p={parameters:{controls:{disable:!0}},render:()=>({components:{CtaComponent:n},setup(){return{surfaceNames:u,surfaceVariants:d,surfaceLinkVariants:f}},template:`
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <section
          v-for="name in surfaceNames"
          :key="name"
          :class="'surface-' + name"
          style="padding: 2rem;"
        >
          <div style="font-size: 0.75rem; margin-bottom: 0.5rem; color: #fff; text-shadow: 0 0 3px rgba(0, 0, 0, 0.6);">surface-{{ name }}</div>
          <div style="margin-bottom: 0.75rem;">
            <span class="highlight-underline">Lorem ipsum dolor sit amet consetetur</span>
          </div>
          <h3 style="color: var(--color-headlines); margin-bottom: 0.75rem;">Lorem ipsum dolor</h3>
          <p style="margin-bottom: 1.25rem;">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna.</p>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
            <cta-component
              v-for="(variant, index) in surfaceVariants"
              :key="index"
              v-bind="variant"
            />
            <cta-component
              v-for="(variant, index) in surfaceLinkVariants"
              :key="'link-' + index"
              v-bind="variant"
            />
            <a href="javascript:void(0)" class="link">Anker Link</a>
          </div>
        </section>
      </div>
    `})},m={args:{text:`Primary Button Cutoff`,skin:`primary is-cutoff`,button:!0}},h={args:{text:`Secondary Button Cutoff`,href:`javascript:void(0)`,skin:`secondary is-cutoff`}},g={args:{text:`Secondary Button Cutoff`,href:`javascript:void(0)`,skin:`secondary is-cutoff`,hasBackground:!0}},_={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0}},v={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,download:!0}},y={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,external:!0}},b={args:{text:`Secondary Button`,href:`javascript:void(0)`,skin:`secondary`,button:!0}},x={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,small:!0,external:!0}},S={args:{text:`Secondary Button`,href:`javascript:void(0)`,skin:`secondary`,button:!0,monochrome:!0}},C={args:{text:`Primary Link`,href:`javascript:void(0)`,link:!0}},w={args:{text:`Primary Link`,href:`javascript:void(0)`,link:!0,active:!0}},w.argTypes={width:{table:{disable:!0}},skin:{table:{disable:!0}}},T={args:{text:`Primary Link`,href:`javascript:void(0)`,link:!0,monochrome:!0}},E={args:{text:`Primary Link lorem ipsum dolor sit amet`,href:`javascript:void(0)`,link:!0,reversed:!0}},D={args:{text:`Primary Button`,href:`javascript:void(0)`,skin:`primary`,button:!0,loading:!0}},O=[`Overview`,`SurfaceOverview`,`PrimaryButtonCutoff`,`SecondaryButtonCutoff`,`SecondaryButtonHasBackground`,`PrimaryButton`,`PrimaryButtonDownload`,`PrimaryButtonExternal`,`SecondaryButton`,`PrimaryButtonSmall`,`SecondaryButtonMonochrome`,`PrimaryLink`,`PrimaryLinkActive`,`PrimaryLinkMonochrome`,`PrimaryLinkReversed`,`PrimaryButtonLoading`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
      return {
        surfaceNames,
        surfaceVariants,
        surfaceLinkVariants
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <section
          v-for="name in surfaceNames"
          :key="name"
          :class="'surface-' + name"
          style="padding: 2rem;"
        >
          <div style="font-size: 0.75rem; margin-bottom: 0.5rem; color: #fff; text-shadow: 0 0 3px rgba(0, 0, 0, 0.6);">surface-{{ name }}</div>
          <div style="margin-bottom: 0.75rem;">
            <span class="highlight-underline">Lorem ipsum dolor sit amet consetetur</span>
          </div>
          <h3 style="color: var(--color-headlines); margin-bottom: 0.75rem;">Lorem ipsum dolor</h3>
          <p style="margin-bottom: 1.25rem;">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna.</p>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
            <cta-component
              v-for="(variant, index) in surfaceVariants"
              :key="index"
              v-bind="variant"
            />
            <cta-component
              v-for="(variant, index) in surfaceLinkVariants"
              :key="'link-' + index"
              v-bind="variant"
            />
            <a href="javascript:void(0)" class="link">Anker Link</a>
          </div>
        </section>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button Cutoff',
    skin: 'primary is-cutoff',
    button: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button Cutoff',
    href: 'javascript:void(0)',
    skin: 'secondary is-cutoff'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button Cutoff',
    href: 'javascript:void(0)',
    skin: 'secondary is-cutoff',
    hasBackground: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    download: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    external: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button',
    href: 'javascript:void(0)',
    skin: 'secondary',
    button: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    small: true,
    external: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Secondary Button',
    href: 'javascript:void(0)',
    skin: 'secondary',
    button: true,
    monochrome: true
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link',
    href: 'javascript:void(0)',
    link: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link',
    href: 'javascript:void(0)',
    link: true,
    active: true
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link',
    href: 'javascript:void(0)',
    link: true,
    monochrome: true
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Link lorem ipsum dolor sit amet',
    href: 'javascript:void(0)',
    link: true,
    reversed: true
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Primary Button',
    href: 'javascript:void(0)',
    skin: 'primary',
    button: true,
    loading: true
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{l as Overview,_ as PrimaryButton,m as PrimaryButtonCutoff,v as PrimaryButtonDownload,y as PrimaryButtonExternal,D as PrimaryButtonLoading,x as PrimaryButtonSmall,C as PrimaryLink,w as PrimaryLinkActive,T as PrimaryLinkMonochrome,E as PrimaryLinkReversed,b as SecondaryButton,h as SecondaryButtonCutoff,g as SecondaryButtonHasBackground,S as SecondaryButtonMonochrome,p as SurfaceOverview,O as __namedExportsOrder,a as default};