import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./B6Y2R5fK.js";var r,i,a,o;function s(){return(s=e((()=>{t(),r={component:n,title:`Components/Fab Button`,argTypes:{icon:{description:`Fab Button Icon`,type:`object`},modal:{description:`The Modal that gets called after fab Button is pressed`,type:`object`},noSticky:{description:`Disables Sticky for the fab Button`,type:`boolean`},bgColor:{description:`Sets the Background Color of the fab Button`,type:`string`},iconColor:{description:`Sets the color of the Icon`,type:`string`},trigger:{description:`Trigger for the Modal`,type:`string`}},decorators:[e=>({components:{story:e},template:`
        <main>
          <div style="height: 100vh;" class="dummy-content"></div>
          <story />
          <div style="height: 500vh;" class="dummy-content"></div>
        </main>
        <footer style="height: 80vh" class="dummy-content">Footer</footer>
      `})]},i={args:{modal:{contact:{infos:{person:{image:`people/people-sophie-luna.png`,cloudinary:!0,alt:`Kontakt mit Sophie`,name:`Hast du Fragen? Sprich uns gerne an!`,details:[{text:`kontakt@glueckkanja.com`,href:`mailto:kontakt@glueckkanja.com`,icon:`site/mail`},{text:`+49 69 4005520`,href:`tel:+49 69 4005520`,notes:`( Mo-Do 09-17 Uhr )`,icon:`site/phone`}]},form:{ctaText:`Absenden`,cta:{skin:`primary is-light`},method:`post`,action:`/mock/fabButton.json`,fields:[{label:`Vorname`,type:`text`,id:`prename`,required:!0,requiredMsg:`Bitte geben Sie Ihren Vornamen an.`},{label:`Nachname`,type:`text`,id:`surname`,required:!0,requiredMsg:`Bitte geben Sie Ihren Nachnamen an.`},{label:`Email-Adresse`,type:`email`,id:`email`,required:!0,requiredMsg:`Bitte geben Sie Ihre E-Mail-Adresse ein.`},{label:`Nachricht`,type:`textarea`,id:`message`,required:!1,requiredMsg:`Bitte ausfüllen`},{label:`Ich bin mit der Speicherung meiner Daten einverstanden, die Datenschutzerklärung habe ich gelesen und akzeptiert. Meine Einwilligung kann ich jederzeit widerrufen.`,type:`checkbox`,id:`checkbox1`,required:!0},{type:`hidden`,id:`_to`,value:`loremipsum@glueckkanja.com`},{type:`hidden`,id:`_gotcha`}]}}}}}},a={args:{bgColor:`var(--color-gk-orange)`,iconColor:`var(--color-gk-white)`,icon:`emergency`,modal:{contact:{infos:{person:{image:`people/people-sophie-luna.png`,cloudinary:!0,alt:`Kontakt mit Sophie`,name:`Hast du Fragen? Sprich uns gerne an!`,details:[{text:`kontakt@glueckkanja.com`,href:`mailto:kontakt@glueckkanja.com`,icon:`site/mail`},{text:`+49 69 4005520`,href:`tel:+49 69 4005520`,notes:`( Mo-Do 09-17 Uhr )`,icon:`site/phone`}]},form:{ctaText:`Absenden`,cta:{skin:`primary is-light`},method:`post`,action:`/mock/fabButton.json`,fields:[{label:`Vorname`,type:`text`,id:`prename`,required:!0,requiredMsg:`Bitte geben Sie Ihren Vornamen an.`},{label:`Nachname`,type:`text`,id:`surname`,required:!0,requiredMsg:`Bitte geben Sie Ihren Nachnamen an.`},{label:`Email-Adresse`,type:`email`,id:`email`,required:!0,requiredMsg:`Bitte geben Sie Ihre E-Mail-Adresse ein.`},{label:`Nachricht`,type:`textarea`,id:`message`,required:!1,requiredMsg:`Bitte ausfüllen`},{label:`Ich bin mit der Speicherung meiner Daten einverstanden, die Datenschutzerklärung habe ich gelesen und akzeptiert. Meine Einwilligung kann ich jederzeit widerrufen.`,type:`checkbox`,id:`checkbox1`,required:!0},{type:`hidden`,id:`_to`,value:`loremipsum@glueckkanja.com`},{type:`hidden`,id:`_gotcha`}]}}}}}},o=[`Contact`,`Emergency`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    modal: {
      contact: {
        infos: {
          person: {
            image: 'people/people-sophie-luna.png',
            cloudinary: true,
            alt: 'Kontakt mit Sophie',
            name: 'Hast du Fragen? Sprich uns gerne an!',
            details: [{
              text: 'kontakt@glueckkanja.com',
              href: 'mailto:kontakt@glueckkanja.com',
              icon: 'site/mail'
            }, {
              text: '+49 69 4005520',
              href: 'tel:+49 69 4005520',
              notes: '( Mo-Do 09-17 Uhr )',
              icon: 'site/phone'
            }]
          },
          form: {
            ctaText: 'Absenden',
            cta: {
              skin: 'primary is-light'
            },
            method: 'post',
            action: '/mock/fabButton.json',
            fields: [{
              label: 'Vorname',
              type: 'text',
              id: 'prename',
              required: true,
              requiredMsg: 'Bitte geben Sie Ihren Vornamen an.'
            }, {
              label: 'Nachname',
              type: 'text',
              id: 'surname',
              required: true,
              requiredMsg: 'Bitte geben Sie Ihren Nachnamen an.'
            }, {
              label: 'Email-Adresse',
              type: 'email',
              id: 'email',
              required: true,
              requiredMsg: 'Bitte geben Sie Ihre E-Mail-Adresse ein.'
            }, {
              label: 'Nachricht',
              type: 'textarea',
              id: 'message',
              required: false,
              requiredMsg: 'Bitte ausfüllen'
            }, {
              label: 'Ich bin mit der Speicherung meiner Daten einverstanden, die Datenschutzerklärung habe ich gelesen und akzeptiert. Meine Einwilligung kann ich jederzeit widerrufen.',
              type: 'checkbox',
              id: 'checkbox1',
              required: true
            }, {
              type: 'hidden',
              id: '_to',
              value: 'loremipsum@glueckkanja.com'
            }, {
              type: 'hidden',
              id: '_gotcha'
            }]
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    bgColor: 'var(--color-gk-orange)',
    iconColor: 'var(--color-gk-white)',
    icon: 'emergency',
    modal: {
      contact: {
        infos: {
          person: {
            image: 'people/people-sophie-luna.png',
            cloudinary: true,
            alt: 'Kontakt mit Sophie',
            name: 'Hast du Fragen? Sprich uns gerne an!',
            details: [{
              text: 'kontakt@glueckkanja.com',
              href: 'mailto:kontakt@glueckkanja.com',
              icon: 'site/mail'
            }, {
              text: '+49 69 4005520',
              href: 'tel:+49 69 4005520',
              notes: '( Mo-Do 09-17 Uhr )',
              icon: 'site/phone'
            }]
          },
          form: {
            ctaText: 'Absenden',
            cta: {
              skin: 'primary is-light'
            },
            method: 'post',
            action: '/mock/fabButton.json',
            fields: [{
              label: 'Vorname',
              type: 'text',
              id: 'prename',
              required: true,
              requiredMsg: 'Bitte geben Sie Ihren Vornamen an.'
            }, {
              label: 'Nachname',
              type: 'text',
              id: 'surname',
              required: true,
              requiredMsg: 'Bitte geben Sie Ihren Nachnamen an.'
            }, {
              label: 'Email-Adresse',
              type: 'email',
              id: 'email',
              required: true,
              requiredMsg: 'Bitte geben Sie Ihre E-Mail-Adresse ein.'
            }, {
              label: 'Nachricht',
              type: 'textarea',
              id: 'message',
              required: false,
              requiredMsg: 'Bitte ausfüllen'
            }, {
              label: 'Ich bin mit der Speicherung meiner Daten einverstanden, die Datenschutzerklärung habe ich gelesen und akzeptiert. Meine Einwilligung kann ich jederzeit widerrufen.',
              type: 'checkbox',
              id: 'checkbox1',
              required: true
            }, {
              type: 'hidden',
              id: '_to',
              value: 'loremipsum@glueckkanja.com'
            }, {
              type: 'hidden',
              id: '_gotcha'
            }]
          }
        }
      }
    }
  }
}`,...a.parameters?.docs?.source}}}})))()}s();export{i as Contact,a as Emergency,o as __namedExportsOrder,r as default};