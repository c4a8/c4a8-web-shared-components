import{n as e}from"./B_0XZfqm.js";import{Et as t,G as n,S as r,Y as i,ht as a,kt as o,t as s,y as c}from"./CTyid2q9.js";var l,u;function d(){return(d=e((()=>{s(),l={class:`code-block`},u={__name:`CodeBlock`,setup(e){let s=a(null),u=a(!1);function d(){let e=s.value?.innerText??``;navigator.clipboard.writeText(e).then(()=>{u.value=!0}).catch(e=>{console.debug(e)}),setTimeout(()=>{u.value=!1},2e3)}return(e,a)=>(n(),r(`div`,l,[c(`button`,{class:t([`code-block__copy`,{"code-block__copy--copied":u.value}]),onClick:d},o(u.value?`Copied!`:`Copy`),3),c(`code`,{ref_key:`codeRef`,ref:s,class:`code-block__code`},[i(e.$slots,`default`)],512)]))}},u.__docgenInfo=Object.assign({displayName:u.name??u.__name},{exportName:`default`,displayName:`code-block`,description:``,tags:{},slots:[{name:`default`}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/code-block.vue`]})})))()}var f,p,m,h;function g(){return(g=e((()=>{d(),f={component:u,title:`Components/Code Block`},p={render:()=>({components:{CodeBlockComponent:u},template:`
      <CodeBlockComponent>
        javascript:void(0); console.log('Hello World');
      </CodeBlockComponent>
    `})},m={render:()=>({components:{CodeBlockComponent:u},template:`
      <CodeBlockComponent>
        <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span> Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </CodeBlockComponent>
    `})},h=[`Default`,`MultiLine`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CodeBlockComponent
    },
    template: \`
      <CodeBlockComponent>
        javascript:void(0); console.log('Hello World');
      </CodeBlockComponent>
    \`
  })
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      CodeBlockComponent
    },
    template: \`
      <CodeBlockComponent>
        <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span> Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </CodeBlockComponent>
    \`
  })
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Default,m as MultiLine,h as __namedExportsOrder,f as default};