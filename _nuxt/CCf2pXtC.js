import{n as e}from"./B_0XZfqm.js";import{n as t,t as n}from"./DXXoNjWx.js";import{n as r,t as i}from"./DfZ9qMXL.js";import{n as a,t as o}from"./CGWcLAJC.js";import{n as s,t as c}from"./c6vwbyiK.js";import{n as l,t as u}from"./BBCpQTUS.js";import{n as d,t as f}from"./BsBfT6GU.js";import{n as p,t as m}from"./Da9PPLyZ.js";import{n as h,t as g}from"./fc697Jwm.js";import{n as _,t as v}from"./DoCeEiIp.js";var y,b,x,S,C;function w(){return(w=e((()=>{a(),n(),s(),l(),v(),i(),d(),p(),h(),y={component:t,title:`Pages/Casestudy`,parameters:{isPage:!0,layout:`fullscreen`},decorators:[(e,n)=>({components:{story:e,PageDefault:o,VHeader:t,VFooter:r,Content:c,Hero:u,IntroText:_,FabHint:f,BackToTop:m},setup(){return{args:n.args}},template:`
        <PageDefault v-bind="args.page">
          <v-header v-bind="args.header" />
          <Content>
            <Hero :hero="args.hero" />
            <FabHint v-bind="args.fabHint" />
            <BackToTop v-if="args.page.hasBackToTop" />
            <IntroText v-bind="args.introText" />
            <div style="height: 200vh;" class="dummy-content"></div>
          </Content>
          <v-footer v-bind="args.footer" />
        </PageDefault>
      `})]},b={page:{hasFabHint:!0},header:{home:g.home,navigation:g.navigation,theme:`gk`},footer:{lang:`de`,noMargin:!0},hero:{variant:`hero--study`,back:!0,headline:`Azure @DEKRA`,subline:`<span class="highlight">Effiziente Umsetzung</span> der DEKRA Cloud First Journey mit DevOps und Infrastructure as Code (IaC)`,DISABLEDbackground:{img:`/casestudies/casestudy-dekra-v2.png`,alt:`DEKRA Casestudy`,spacing:`space-top-lg-4`},shape:{img:`/casestudies/casestudy-dekra-v2.png`,alt:`DEKRA Casestudy`,cloudinary:!0,bottom:!0},bgColor:`#24a1fa`,bgWidth:70},fabHint:{text:`Slider: © lorem; Kacheln: 1: © lorem; 2: © Author - example.com - 123456789; 3: © Author - example.com - 123456789; 4: © example.com; CTA Jobs: © Author - example.com - 123456789; Kacheln: 1: © <a href="https://www.example.com/">https://www.example.com/</a>; 2: © lorem; 3: © <a href="https://www.example.com/">https://www.example.com/</a>; CTA: © Author - example.com - 123456789`},introText:{headline:`Headline Lorem ipsum`,copy:`<strong>Lorem ipsum dolor sit amet</strong>, consectetur adipiscing elit. <span class="highlight">Vivamus facilisis</span> urna eu <span class="highlight">placerat malesuada</span>. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.<br><br>Praesent cursus, nulla ut <span class="highlight">dictum pharetra</span>, risus orci finibus felis, nec <span class="highlight">rhoncus urna</span> turpis nec augue. In hac habitasse platea dictumst. <strong>Lorem ipsum dolor</strong> sit amet, consectetur adipiscing elit. Proin hendrerit, urna non euismod tincidunt, velit nunc gravida enim, at <span class="highlight">tempus eros</span> nulla eu erat.`}},x={args:{...b}},S={args:{...b,page:{hasBackToTop:!0,hasFabHint:!0}}},C=[`Casestudy`,`CasestudyWithBack`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...caseStudyData
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...caseStudyData,
    page: {
      hasBackToTop: true,
      hasFabHint: true
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{x as Casestudy,S as CasestudyWithBack,C as __namedExportsOrder,y as default};