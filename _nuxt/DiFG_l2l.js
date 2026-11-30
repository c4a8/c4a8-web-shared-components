import{n as e}from"./B_0XZfqm.js";import{E as t,Et as n,G as r,J as i,Ot as a,S as o,f as s,kt as c,t as l,y as u}from"./CTyid2q9.js";import{n as d,t as f}from"./BlktTywD.js";import{a as p,i as m}from"./CKi82ntb.js";import{n as h,t as g}from"./BfhHjGfN.js";import{n as _,t as v}from"./I64YNqm0.js";import{n as y,t as b}from"./Cnl3Z_Vc.js";import{n as x,t as S}from"./Bbo9Up1K.js";function C(e,l,d,f,p,m){let h=g,_=x;return r(),o(`div`,{class:n([`success-story utility-animation`,m.successStorySpacing,{"is-sticky-scroller":m.successStorySticky}]),ref:`root`},[u(`div`,T,[u(`div`,{class:`success-story__bg`,style:a({backgroundColor:d.successStory.bgColor})},null,4)]),u(`div`,E,[u(`div`,D,[u(`div`,O,[t(h,{level:m.successStoryLevel,text:d.successStory.headline,classes:`${m.successStoryHeadlineClass} success-story__headline`},null,8,[`level`,`text`,`classes`]),u(`div`,k,c(d.successStory.subline),1)]),m.successStorySlider?(r(),o(`div`,A,[(r(!0),o(s,null,i(d.successStory.videos,(e,n)=>(r(),o(`div`,{key:n,class:`success-story__slide mb-lg-5`},[t(_,{video:e,lazy:!0},null,8,[`video`])]))),128))],512)):(r(!0),o(s,{key:1},i(d.successStory.videos,(e,n)=>(r(),o(`div`,{key:n,class:`col-lg-6 col-md-10 mb-lg-5 fade-in-bottom`,"data-utility-animation-step":`1`},[t(_,{video:e,lazy:!0},null,8,[`video`])]))),128))])])],2)}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{h(),S(),_(),y(),d(),l(),p(),w={tagName:`success-story`,props:{successStory:{type:Object,required:!0},level:{type:String,default:`h2`},sticky:{type:Boolean,default:!1},spacing:{type:String,default:``}},mounted(){this.$refs.root&&(f.initSlickSlider(this.$refs.container,this.slickOptions),this.sticky&&b.init([this.$refs.root]),v.init([this.$refs.root]))},computed:{successStorySlider(){return this.successStory?.videos?.length>2},successStoryLevel(){return this.level||`h2`},successStorySticky(){return this.sticky},successStorySpacing(){return this.spacing},successStoryHeadlineClass(){return this.successStory.headlineClasses||`h2-font-size`},slickOptions(){return{rows:0,slidesToShow:2,slidesToScroll:2,prevArrow:`<span class="slick__arrow-left rounded-circle"></span>`,nextArrow:`<span class="slick__arrow-right rounded-circle"></span>`,dots:this.successStory?.dots!==!1,centerMode:!1,dotsClass:`slick-pagination is-default`,responsive:[{breakpoint:992,settings:{centerMode:!0,infinite:!0,centerPadding:`30px`,slidesToShow:2,slidesToScroll:2}},{breakpoint:768,settings:{centerMode:!0,infinite:!1,centerPadding:`30px`,slidesToShow:1,slidesToScroll:1}},{breakpoint:576,settings:{centerMode:!0,infinite:!1,centerPadding:`20px`,slidesToShow:1,slidesToScroll:1}}]}}}},T={class:`success-story__bg-clip`},E={class:`container`},D={class:`row`},O={class:`col-lg-12 col-md-10 mt-6 mt-lg-8 fade-in-bottom`,"data-utility-animation-step":`1`},k={class:`mt-5 mb-5 w-lg-65`},A={key:0,class:`col success-story__container js-slick-carousel fade-in-bottom`,"data-utility-animation-step":`1`,ref:`container`},j=Object.assign(m(w,[[`render`,C]]),{__name:`SuccessStory`}),w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:`default`,displayName:`success-story`,description:``,tags:{},props:[{name:`successStory`,type:{name:`object`},required:!0},{name:`level`,type:{name:`string`},defaultValue:{func:!1,value:`'h2'`}},{name:`sticky`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`spacing`,type:{name:`string`},defaultValue:{func:!1,value:`''`}}],sourceFiles:[`/home/runner/work/c4a8-web-shared-components/c4a8-web-shared-components/nuxt/components/success-story.vue`]})})))()}var N,P,F,I,L;function R(){return(R=e((()=>{M(),N={title:`Components/Success Story`,component:j},P={args:{successStory:{bgColor:`#5cbbff`,headline:`Leuchtturmprojekte`,subline:`In Zusammenarbeit mit Microsoft sind verschiedene Video Casestudies im Rahmen unseres ’100% Cloud’ Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung.`,videos:[{thumb:`thumbs/video-thumb-haniel.jpg`,alt:`Video Casestudy Franz Haniel`,id:`hV97zDTlDko`,headline:`Franz Haniel verlässt sich auf glueckkanja`,logo:`/c_lpad,h_100,w_180/logos/cust-haniel.png`,logoAlt:`Franz Haniel`,text:`Mit Hilfe von glueckkanja migrierte Franz Haniel seine IT-Systeme in die Microsoft Azure Cloud, die durch die Microsoft Defender Suite gesichert ist. Das Unternehmen profitiert nun von einer modernen, hochsicheren IT-Infrastruktur, die von einem erfahrenen Partner gemanagt wird.`},{ctaText:`Button`,ctaHref:``,type:`button`,target:`_blank`,thumb:`thumbs/video-thumb-uniper.jpg`,alt:`Video Casestudy Uniper`,id:`ThxpyUOz2R8`,headline:`Uniper setzt auf M365 und CSOC`,logo:`c_lpad,h_100,w_180/logos/cust-uniper.png`,logoAlt:`alt logo`,text:`Mit der Einführung von Microsoft 365 und anderen Services des preisgekrönten Partners glueckkanja veränderte Uniper seine Arbeitsplatzkultur und optimierte die Zusammenarbeit und Sicherheit im gesamten Unternehmen.`}]}}},F={args:{successStory:{bgColor:`#5cbbff`,headline:`Leuchtturmprojekte`,subline:`In Zusammenarbeit mit Microsoft sind verschiedene Video Casestudies im Rahmen unseres ’100% Cloud’ Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung.`,videos:[{thumb:`thumbs/video-thumb-haniel.jpg`,alt:`Video Casestudy Franz Haniel`,headline:`Franz Haniel verlässt sich auf glueckkanja`,logo:`/c_lpad,h_100,w_180/logos/cust-haniel.png`,logoAlt:`Franz Haniel`,text:`Mit Hilfe von glueckkanja migrierte Franz Haniel seine IT-Systeme in die Microsoft Azure Cloud, die durch die Microsoft Defender Suite gesichert ist. Das Unternehmen profitiert nun von einer modernen, hochsicheren IT-Infrastruktur, die von einem erfahrenen Partner gemanagt wird.`},{ctaText:`Button`,ctaHref:``,type:`button`,target:`_blank`,thumb:`thumbs/video-thumb-uniper.jpg`,alt:`Video Casestudy Uniper`,headline:`Uniper setzt auf M365 und CSOC`,logo:`c_lpad,h_100,w_180/logos/cust-uniper.png`,logoAlt:`alt logo`,text:`Mit der Einführung von Microsoft 365 und anderen Services des preisgekrönten Partners glueckkanja veränderte Uniper seine Arbeitsplatzkultur und optimierte die Zusammenarbeit und Sicherheit im gesamten Unternehmen.`}]}}},I={args:{successStory:{bgColor:`#5cbbff`,headline:`Leuchtturmprojekte`,headlineClasses:`h3-font-size`,subline:`In Zusammenarbeit mit Microsoft sind verschiedene Video Casestudies im Rahmen unseres ’100% Cloud’ Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung.`,videos:[{thumb:`thumbs/video-thumb-haniel.jpg`,alt:`Video Casestudy Franz Haniel`,id:`hV97zDTlDko`,headline:`Franz Haniel verlässt sich auf glueckkanja`,logo:`/c_lpad,h_100,w_180/logos/cust-haniel.png`,logoAlt:`Franz Haniel`,text:`Mit Hilfe von glueckkanja migrierte Franz Haniel seine IT-Systeme in die Microsoft Azure Cloud, die durch die Microsoft Defender Suite gesichert ist. Das Unternehmen profitiert nun von einer modernen, hochsicheren IT-Infrastruktur, die von einem erfahrenen Partner gemanagt wird.`},{ctaText:`Button`,ctaHref:``,type:`button`,target:`_blank`,thumb:`thumbs/video-thumb-uniper.jpg`,alt:`Video Casestudy Uniper`,id:`ThxpyUOz2R8`,headline:`Uniper setzt auf M365 und CSOC`,logo:`c_lpad,h_100,w_180/logos/cust-uniper.png`,logoAlt:`alt logo`,text:`Mit der Einführung von Microsoft 365 und anderen Services des preisgekrönten Partners glueckkanja veränderte Uniper seine Arbeitsplatzkultur und optimierte die Zusammenarbeit und Sicherheit im gesamten Unternehmen.`},{thumb:`thumbs/video-thumb-fuchs.jpg`,alt:`Video Casestudy FUCHS PETROLUB`,id:`U2ExmypuUvs`,headline:`Modernes und sicheres Arbeiten in der Microsoft Cloud`,logo:`/c_lpad,h_70,w_180/logos/cust-fuchs.svg`,logoAlt:`alt logo`,text:`glueckkanja hat den führenden Schmierstoffhersteller FUCHS PETROLUB SE dabei unterstützt, seinen Mitarbeitern einen modernen und sicheren Abeitsplatz mit Azure Virtual Desktop zur Verfügung zu stellen. Somit kann auch in Krisenzeiten aus dem Home Office aus ein reibungsloser Geschäftsbetrieb aufrecht erhalten und sicher gestellt werden.`},{thumb:`thumbs/video-thumb-wvd-webcast.jpg`,alt:`Video Casestudy Uniper`,id:`j1-grXIZt8M`,headline:`Sicherer Remote-Zugriff auf alle Anwendungen mit Azure Virtual Desktop`,text:`Mit Azure Virtual Desktop leitet Microsoft ein neues Zeitalter für Virtualisierungs-Services ein. Mit diesem Cloud-Service können virtuelle Desktop-Umgebungen und Anwendungen auf Microsoft Azure innerhalb kürzester Zeit eingerichtet und auf jedem beliebigen Gerät bereitgestellt werden. Aktuelle Sicherheits- und Compliance-Richtlinien werden dabei eingehalten.`}]}}},L=[`Videos`,`NoVideo`,`Slider`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    successStory: {
      bgColor: '#5cbbff',
      headline: 'Leuchtturmprojekte',
      subline: 'In Zusammenarbeit mit Microsoft sind verschiedene Video Casestudies im Rahmen unseres ’100% Cloud’ Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung.',
      videos: [{
        thumb: 'thumbs/video-thumb-haniel.jpg',
        alt: 'Video Casestudy Franz Haniel',
        id: 'hV97zDTlDko',
        headline: 'Franz Haniel verlässt sich auf glueckkanja',
        logo: '/c_lpad,h_100,w_180/logos/cust-haniel.png',
        logoAlt: 'Franz Haniel',
        text: 'Mit Hilfe von glueckkanja migrierte Franz Haniel seine IT-Systeme in die Microsoft Azure Cloud, die durch die Microsoft Defender Suite gesichert ist. Das Unternehmen profitiert nun von einer modernen, hochsicheren IT-Infrastruktur, die von einem erfahrenen Partner gemanagt wird.'
      }, {
        ctaText: 'Button',
        ctaHref: '',
        type: 'button',
        target: '_blank',
        thumb: 'thumbs/video-thumb-uniper.jpg',
        alt: 'Video Casestudy Uniper',
        id: 'ThxpyUOz2R8',
        headline: 'Uniper setzt auf M365 und CSOC',
        logo: 'c_lpad,h_100,w_180/logos/cust-uniper.png',
        logoAlt: 'alt logo',
        text: 'Mit der Einführung von Microsoft 365 und anderen Services des preisgekrönten Partners glueckkanja veränderte Uniper seine Arbeitsplatzkultur und optimierte die Zusammenarbeit und Sicherheit im gesamten Unternehmen.'
      }]
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    successStory: {
      bgColor: '#5cbbff',
      headline: 'Leuchtturmprojekte',
      subline: 'In Zusammenarbeit mit Microsoft sind verschiedene Video Casestudies im Rahmen unseres ’100% Cloud’ Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung.',
      videos: [{
        thumb: 'thumbs/video-thumb-haniel.jpg',
        alt: 'Video Casestudy Franz Haniel',
        headline: 'Franz Haniel verlässt sich auf glueckkanja',
        logo: '/c_lpad,h_100,w_180/logos/cust-haniel.png',
        logoAlt: 'Franz Haniel',
        text: 'Mit Hilfe von glueckkanja migrierte Franz Haniel seine IT-Systeme in die Microsoft Azure Cloud, die durch die Microsoft Defender Suite gesichert ist. Das Unternehmen profitiert nun von einer modernen, hochsicheren IT-Infrastruktur, die von einem erfahrenen Partner gemanagt wird.'
      }, {
        ctaText: 'Button',
        ctaHref: '',
        type: 'button',
        target: '_blank',
        thumb: 'thumbs/video-thumb-uniper.jpg',
        alt: 'Video Casestudy Uniper',
        headline: 'Uniper setzt auf M365 und CSOC',
        logo: 'c_lpad,h_100,w_180/logos/cust-uniper.png',
        logoAlt: 'alt logo',
        text: 'Mit der Einführung von Microsoft 365 und anderen Services des preisgekrönten Partners glueckkanja veränderte Uniper seine Arbeitsplatzkultur und optimierte die Zusammenarbeit und Sicherheit im gesamten Unternehmen.'
      }]
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    successStory: {
      bgColor: '#5cbbff',
      headline: 'Leuchtturmprojekte',
      headlineClasses: 'h3-font-size',
      subline: 'In Zusammenarbeit mit Microsoft sind verschiedene Video Casestudies im Rahmen unseres ’100% Cloud’ Blueprints entstanden. Erfahren Sie mehr über die glueckkanja Erfolgsgeschichten aus der Energiewirtschaft, Logistik und Bildung.',
      videos: [{
        thumb: 'thumbs/video-thumb-haniel.jpg',
        alt: 'Video Casestudy Franz Haniel',
        id: 'hV97zDTlDko',
        headline: 'Franz Haniel verlässt sich auf glueckkanja',
        logo: '/c_lpad,h_100,w_180/logos/cust-haniel.png',
        logoAlt: 'Franz Haniel',
        text: 'Mit Hilfe von glueckkanja migrierte Franz Haniel seine IT-Systeme in die Microsoft Azure Cloud, die durch die Microsoft Defender Suite gesichert ist. Das Unternehmen profitiert nun von einer modernen, hochsicheren IT-Infrastruktur, die von einem erfahrenen Partner gemanagt wird.'
      }, {
        ctaText: 'Button',
        ctaHref: '',
        type: 'button',
        target: '_blank',
        thumb: 'thumbs/video-thumb-uniper.jpg',
        alt: 'Video Casestudy Uniper',
        id: 'ThxpyUOz2R8',
        headline: 'Uniper setzt auf M365 und CSOC',
        logo: 'c_lpad,h_100,w_180/logos/cust-uniper.png',
        logoAlt: 'alt logo',
        text: 'Mit der Einführung von Microsoft 365 und anderen Services des preisgekrönten Partners glueckkanja veränderte Uniper seine Arbeitsplatzkultur und optimierte die Zusammenarbeit und Sicherheit im gesamten Unternehmen.'
      }, {
        thumb: 'thumbs/video-thumb-fuchs.jpg',
        alt: 'Video Casestudy FUCHS PETROLUB',
        id: 'U2ExmypuUvs',
        headline: 'Modernes und sicheres Arbeiten in der Microsoft Cloud',
        logo: '/c_lpad,h_70,w_180/logos/cust-fuchs.svg',
        logoAlt: 'alt logo',
        text: 'glueckkanja hat den führenden Schmierstoffhersteller FUCHS PETROLUB SE dabei unterstützt, seinen Mitarbeitern einen modernen und sicheren Abeitsplatz mit Azure Virtual Desktop zur Verfügung zu stellen. Somit kann auch in Krisenzeiten aus dem Home Office aus ein reibungsloser Geschäftsbetrieb aufrecht erhalten und sicher gestellt werden.'
      }, {
        thumb: 'thumbs/video-thumb-wvd-webcast.jpg',
        alt: 'Video Casestudy Uniper',
        id: 'j1-grXIZt8M',
        headline: 'Sicherer Remote-Zugriff auf alle Anwendungen mit Azure Virtual Desktop',
        text: 'Mit Azure Virtual Desktop leitet Microsoft ein neues Zeitalter für Virtualisierungs-Services ein. Mit diesem Cloud-Service können virtuelle Desktop-Umgebungen und Anwendungen auf Microsoft Azure innerhalb kürzester Zeit eingerichtet und auf jedem beliebigen Gerät bereitgestellt werden. Aktuelle Sicherheits- und Compliance-Richtlinien werden dabei eingehalten.'
      }]
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}R();export{F as NoVideo,I as Slider,P as Videos,L as __namedExportsOrder,N as default};