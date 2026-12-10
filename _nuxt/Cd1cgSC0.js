import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./CU-wZrK7.js";var r,i,a,o,s,c;function l(){return(l=e((()=>{t(),r={component:n,argTypes:{description:{description:`Description of the Form Attachment`,type:`string`},text:{description:`Smaller underlined Subtext below the Description`,type:`string`},extensions:{description:`Acceptable file types`,control:{type:`array`},type:{summary:`Filetypes`,detail:`pdf, txt, doc, ...`}},maxSize:{description:`Allowed max Filesize`,type:`number`},id:{description:`Input Id for the Form Attachment`,type:`string`},required:{description:`Toggle for required Form Attachment`,type:`boolean`},requiredMsg:{description:`Message for the required Form Attachment`,type:`string`},hasError:{description:`Toggle for Error in Form Attachment`,type:`boolean`}},title:`Components/Form Attachments`},i={description:`Anhänge wie Lebenslauf und Anschreiben hinzufügen`,text:`Oder Dateien auswählen`,extensions:[`pdf`,`txt`,`doc`],maxSize:2e7,id:`file`},a={args:{...i}},o={args:{...i,required:!0,requiredMsg:`Bitte einen Anhang hinzufügen`,hasError:!0}},s={args:{...i,required:!0,requiredMsg:`Bitte einen Anhang hinzufügen`,maxFiles:2}},c=[`NotRequired`,`RequiredWithError`,`RequiredMaxTwoFiles`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs,
    required: true,
    requiredMsg: 'Bitte einen Anhang hinzufügen',
    hasError: true
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...baseArgs,
    required: true,
    requiredMsg: 'Bitte einen Anhang hinzufügen',
    maxFiles: 2
  }
}`,...s.parameters?.docs?.source}}}})))()}l();export{a as NotRequired,s as RequiredMaxTwoFiles,o as RequiredWithError,c as __namedExportsOrder,r as default};