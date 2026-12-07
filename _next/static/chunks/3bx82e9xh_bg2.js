(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,705630,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"}))});a.s(["f",0,c])},466971,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(126849),h=a.i(197623);let i=f.z.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`,j=f.z.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`,k=f.z.a`
  font-size: 14px;
  color: var(--privy-color-foreground);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;a.s(["A",0,({address:a,showCopyIcon:f,url:l,className:m})=>{let[n,o]=(0,e.useState)(!1);function p(b){b.stopPropagation(),navigator.clipboard.writeText(a).then(()=>o(!0)).catch(console.error)}return(0,e.useEffect)(()=>{if(n){let a=setTimeout(()=>o(!1),3e3);return()=>clearTimeout(a)}},[n]),(0,b.jsxs)(i,l?{children:[(0,b.jsx)(k,{title:a,className:m,href:`${l}/address/${a}`,target:"_blank",children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:16})]}:{children:["Copy",(0,b.jsx)(d.f,{size:16})]})})]}:{children:[(0,b.jsx)(j,{title:a,className:m,children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem",fontSize:"14px"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:14})]}:{children:["Copy",(0,b.jsx)(d.f,{size:14})]})})]})}])},663798,851757,a=>{var b=a.i(843476),c=a.i(997053);c.z.label`
  && {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    text-align: left;
    border-radius: 0.5rem;
    border: 1px solid var(--privy-color-foreground-4);
    width: 100%;
  }
`;let d=c.z.div`
  display: inline-block;
  vertical-align: middle;
`,e=c.z.svg`
  fill: none;
  stroke: white;
  stroke-width: 3px;
`,f=c.z.input.attrs({type:"checkbox"})`
  border: 0;
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,g=c.z.div`
  display: inline-block;
  width: 18px;
  height: 18px;
  transition: all 150ms;
  cursor: pointer;
  border-color: ${a=>a.color};
  border-radius: 3px;
  background: ${a=>a.checked?a.color:"var(--privy-color-background)"};

  && {
    /* This is necessary to override css reset for border width */
    border-width: 1px;
  }

  ${f}:focus + & {
    box-shadow: 0 0 0 1px ${a=>a.color};
  }

  ${e} {
    visibility: ${a=>a.checked?"visible":"hidden"};
  }
`;a.s(["C",0,({className:a,checked:c,color:h="var(--privy-color-accent)",...i})=>(0,b.jsx)("label",{children:(0,b.jsxs)(d,{className:a,children:[(0,b.jsx)(f,{checked:c,...i}),(0,b.jsx)(g,{color:h,checked:c,children:(0,b.jsx)(e,{viewBox:"0 0 24 24",children:(0,b.jsx)("polyline",{points:"20 6 9 17 4 12"})})})]})})],663798);var h=a.i(271645);let i=h.forwardRef(function({title:a,titleId:b,...c},d){return h.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:d,"aria-labelledby":b},c),a?h.createElement("title",{id:b},a):null,h.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75"}))});a.s(["f",0,i],851757)},143416,a=>{var b=a.i(843476),c=a.i(705630),d=a.i(997053);let e=d.z.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-error-bg);
  border: 1px solid var(--privy-color-border-error);
  align-items: flex-start;
  padding: 0.75rem;
  border-radius: 0.5rem;
  overflow: clip;
  width: 100%;
`,f=d.z.div`
  color: ${a=>"dark"===a.$theme?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  flex: 1;
  text-align: left;
  font-feature-settings:
    'calt' 0,
    'kern' 0;
`;a.s(["E",0,({children:a,theme:d,className:g})=>(0,b.jsxs)(e,{$theme:d,className:g,children:[(0,b.jsx)(c.f,{width:"16px",height:"16px",color:"var(--privy-color-icon-error)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(f,{$theme:d,children:a})]})])},290382,a=>{var b=a.i(997053);let c=b.z.span`
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */

  color: var(--privy-color-error);
`;a.s(["E",0,c])},906389,a=>{var b=a.i(843476),c=a.i(878894);let d=(0,a.i(475254).f)("phone",[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]);var e=a.i(270756),f=a.i(997053),g=a.i(683853),h=a.i(742173),i=a.i(69309),j=a.i(458789),k=a.i(126347),l=a.i(567964);let m=({error:a,allowlistConfig:f,onRetry:g,onCaptchaReset:m,onBack:n})=>{let p=((a,f)=>{if(a instanceof j.R)return{title:"Transaction failed",detail:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{children:a.message}),(0,b.jsxs)("span",{children:[" ","Check the"," ",(0,b.jsx)(o,{href:a.relayLink,target:"_blank",children:"refund status"}),"."]})]}),ctaText:"Try again",icon:c.f};if(a instanceof i.P)switch(a.privyErrorCode){case i.c.CLIENT_REQUEST_TIMEOUT:return{title:"Timed out",detail:a.message,ctaText:"Try again",icon:c.f};case i.c.INSUFFICIENT_BALANCE:return{title:"Insufficient balance",detail:a.message,ctaText:"Try again",icon:c.f};case i.c.TRANSACTION_FAILURE:return{title:"Transaction failure",detail:a.message,ctaText:"Try again",icon:c.f};default:return{title:"Something went wrong",detail:"Try again later",ctaText:"Try again",icon:c.f}}if(a instanceof h.P&&"twilio_verification_failed"===a.type)return{title:"Something went wrong",detail:a.message,ctaText:"Try again",icon:d};if(!(a instanceof i.b))return a instanceof i.d&&a.status&&[400,422].includes(a.status)?{title:"Something went wrong",detail:a.message,ctaText:"Try again",icon:c.f}:{title:"Something went wrong",detail:"Try again later",ctaText:"Try again",icon:c.f};switch(a.privyErrorCode){case i.c.INVALID_CAPTCHA:return{title:"Something went wrong",detail:"Please try again.",ctaText:"Try again",icon:c.f};case i.c.DISALLOWED_LOGIN_METHOD:return{title:"Not allowed",detail:a.message,ctaText:"Try another method",icon:c.f};case i.c.ALLOWLIST_REJECTED:return{title:f.errorTitle||"You don't have access to this app",detail:f.errorDetail||"Have you been invited?",ctaText:f.errorCtaText||"Try another account",icon:e.f};case i.c.CAPTCHA_FAILURE:return{title:"Something went wrong",detail:"You did not pass CAPTCHA. Please try again.",ctaText:"Try again",icon:null};case i.c.CAPTCHA_TIMEOUT:return{title:"Something went wrong",detail:"Something went wrong! Please try again later.",ctaText:"Try again",icon:null};case i.c.LINKED_TO_ANOTHER_USER:return{title:"Authentication failed",detail:"This account has already been linked to another user.",ctaText:"Try again",icon:c.f};case i.c.NOT_SUPPORTED:return{title:"This region is not supported",detail:"SMS authentication from this region is not available",ctaText:"Try another method",icon:c.f};case i.c.TOO_MANY_REQUESTS:return{title:"Request failed",detail:"Too many attempts.",ctaText:"Try again later",icon:c.f};default:return{title:"Something went wrong",detail:"Try again later",ctaText:"Try again",icon:c.f}}})(a,f);return(0,b.jsx)(l.S,{title:p.title,subtitle:p.detail,icon:p.icon,onBack:n,iconVariant:"error",primaryCta:{label:p.ctaText,onClick:()=>{if(a instanceof i.b&&(a.privyErrorCode===i.c.INVALID_CAPTCHA&&m?.(),a.privyErrorCode===i.c.ALLOWLIST_REJECTED)){let a=(0,k.t)(f.errorCtaLink);if(a)return void window.open(a,"_blank","noopener,noreferrer")}g?.()},variant:"error"},watermark:!0})},n={component:()=>{let{navigate:a,data:c,lastScreen:d,currentScreen:e}=(0,g.b)(),f=(0,g.u)(),{reset:i}=(0,h.a)(),j=c?.errorModalData?.previousScreen||(d===e?void 0:d);return(0,b.jsx)(m,{error:c?.errorModalData?.error||Error(),allowlistConfig:f.allowlistConfig,onRetry:()=>{a(j||"LandingScreen",!1)},onCaptchaReset:i})}},o=f.z.a`
  color: var(--privy-color-accent) !important;
  font-weight: 600;
`;a.s(["ErrorScreen",0,n,"ErrorScreenView",0,m,"default",0,n],906389)},495282,a=>{var b=a.i(843476),c=a.i(997053);let d=({data:a})=>{let c=a=>"object"==typeof a&&null!==a?(0,b.jsx)(f,{children:Object.entries(a).map(([a,d])=>(0,b.jsxs)("li",{children:[(0,b.jsxs)("strong",{children:[a,":"]})," ",c(d)]},a))}):(0,b.jsx)("span",{children:String(a)});return(0,b.jsx)("div",{children:c(a)})},e=c.z.div`
  margin-top: 1.5rem;
  background-color: var(--privy-color-background-2);
  border-radius: var(--privy-border-radius-md);
  padding: 12px;
  text-align: left;
  max-height: 310px;
  overflow: scroll;
  white-space: pre-wrap;
  width: 100%;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--privy-color-foreground);
  line-height: 1.5;

  /* hide the scrollbars */
  -ms-overflow-style: none; /* Internet Explorer 10+ */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Safari and Chrome */
  }
`,f=c.z.ul`
  margin-left: 12px !important;
  white-space: nowrap;

  &:first-child {
    margin-left: 0 !important;
  }

  strong {
    font-weight: 500 !important;
  }
`;a.s(["D",0,({data:a,className:c})=>(0,b.jsx)(e,{className:c,children:(0,b.jsx)(d,{data:a})}),"M",0,e])},267669,a=>{var b=a.i(997053);let c=b.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */
`;a.s(["L",0,c])},404904,a=>{var b=a.i(997053);let c=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  margin-top: auto;
  gap: 16px;
  flex-grow: 100;
`,d=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  width: 100%;
`,e=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`,f=(0,b.z)(d)`
  padding: 20px 0;
`,g=(0,b.z)(d)`
  gap: 16px;
`,h=b.z.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`,i=b.z.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;b.z.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
`;let j=b.z.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  gap: 8px;
  padding: 16px;
  margin-top: 16px;
  margin-bottom: 16px;
  width: 100%;
  background: var(--privy-color-background-2);
  border-radius: var(--privy-border-radius-md);
  && h4 {
    color: var(--privy-color-foreground-3);
    font-size: 14px;
    text-decoration: underline;
    font-weight: 500;
  }
  && p {
    color: var(--privy-color-foreground-3);
    font-size: 14px;
  }
`,k=b.z.div`
  height: 16px;
`,l=b.z.div`
  height: 12px;
`;b.z.div`
  position: relative;
`;let m=b.z.div`
  height: ${a=>a.height??"12"}px;
`;b.z.div`
  background-color: var(--privy-color-accent);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  border-color: white;
  border-width: 2px !important;
`,a.s(["B",0,c,"C",0,g,"F",0,i,"H",0,e,"R",0,k,"S",0,j,"a",0,l,"b",0,m,"c",0,h,"d",0,f,"e",0,d])},681401,a=>{var b=a.i(997053);let c=b.q`
  from, to {
    background: var(--privy-color-foreground-4);
    color: var(--privy-color-foreground-4);
  }

  50% {
    background: var(--privy-color-foreground-accent);
    color: var(--privy-color-foreground-accent);
  }
`,d=b.m`
  ${a=>a.$isLoading?b.m`
          width: 35%;
          animation: ${c} 2s linear infinite;
          border-radius: var(--privy-border-radius-sm);
        `:""}
`;a.s(["L",0,d,"s",0,c])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
  /* spacing tokens */
  --screen-space: 16px; /* base 1x = 16 */
  --screen-space-lg: calc(var(--screen-space) * 1.5); /* 24px */

  position: relative;
  overflow: hidden;
  margin: 0 calc(-1 * var(--screen-space)); /* extends over modal padding */
  height: 100%;
  border-radius: var(--privy-border-radius-lg);
`,j=d.z.div`
  display: flex;
  flex-direction: column;
  gap: calc(var(--screen-space) * 1.5);
  width: 100%;
  background: var(--privy-color-background);
  padding: 0 var(--screen-space-lg) var(--screen-space);
  height: 100%;
  border-radius: var(--privy-border-radius-lg);
`,k=d.z.div`
  position: relative;
  display: flex;
  flex-direction: column;
`,l=(0,d.z)(g.M)`
  margin: 0 -8px;
`,m=d.z.div`
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;

  /* Enable scrolling */
  overflow-y: auto;

  /* Hide scrollbar but keep functionality when scrollable */
  /* Add padding for focus outline space, offset with negative margin */
  padding: 3px;
  margin: -3px;

  &::-webkit-scrollbar {
    display: none;
  }
  scrollbar-gutter: stable both-edges;
  scrollbar-width: none;
  -ms-overflow-style: none;

  /* Gradient effect for scroll indication */
  ${({$colorScheme:a})=>"light"===a?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;":"dark"===a?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;":void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
`,n=d.z.div`
  display: flex;
  flex-direction: column;
  gap: var(--screen-space-lg);
  margin-top: 1.5rem;
`,o=d.z.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--screen-space);
`,p=d.z.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,q=d.z.h3`
  && {
    font-size: 20px;
    line-height: 32px;
    font-weight: 500;
    color: var(--privy-color-foreground);
    margin: 0;
  }
`,r=d.z.p`
  && {
    margin: 0;
    font-size: 16px;
    font-weight: 300;
    line-height: 24px;
    color: var(--privy-color-foreground);
  }
`,s=d.z.div`
  background: ${({$variant:a})=>{switch(a){case"success":return"var(--privy-color-success-bg)";case"warning":return"var(--privy-color-warn)";case"error":return"var(--privy-color-error-bg)";case"loading":case"logo":return"transparent";default:return"var(--privy-color-background-2)"}}};

  border-radius: 50%;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
`,t=d.z.div`
  display: flex;
  align-items: center;
  justify-content: center;

  img,
  svg {
    max-height: 90px;
    max-width: 180px;
  }
`,u=d.z.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 82px;

  > div {
    position: relative;
  }

  > div > :first-child {
    position: relative;
  }

  > div > :last-child {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
`,v=({children:a,...c})=>(0,b.jsx)(i,{children:(0,b.jsx)(j,{...c,children:a})}),w=d.z.div`
  position: absolute;
  top: 0;
  left: calc(-1 * var(--screen-space-lg));
  width: calc(100% + calc(var(--screen-space-lg) * 2));
  height: 4px;
  background: var(--privy-color-background-2);
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
  overflow: hidden;
`,x=(0,d.z)(f.B)`
  padding: 0;
  && a {
    padding: 0;
    color: var(--privy-color-foreground-3);
  }
`,y=d.z.div`
  height: 100%;
  width: ${({pct:a})=>a}%;
  background: var(--privy-color-foreground-3);
  border-radius: 2px;
  transition: width 300ms ease-in-out;
`,z=({step:a})=>a?(0,b.jsx)(w,{children:(0,b.jsx)(y,{pct:Math.min(100,a.current/a.total*100)})}):null;v.Header=({title:a,subtitle:c,icon:d,iconVariant:e,iconLoadingStatus:f,showBack:g,onBack:h,showInfo:i,onInfo:j,showClose:m,onClose:n,step:o,headerTitle:p,eyebrow:q,...r})=>(0,b.jsxs)(k,{...r,children:[(0,b.jsx)(l,{backFn:g?h:void 0,infoFn:i?j:void 0,onClose:n,title:p,eyebrow:q,closeable:m}),(0,b.jsx)(v.Title,{title:a,subtitle:c,icon:d,iconVariant:e,iconLoadingStatus:f}),o&&(0,b.jsx)(z,{step:o})]}),v.Title=({title:a,subtitle:c,icon:d,iconVariant:e,iconLoadingStatus:f})=>d||e||a||c?(0,b.jsxs)(o,{children:[d||e?(0,b.jsx)(v.Icon,{icon:d,variant:e,loadingStatus:f}):null,!(!a&&!c)&&(0,b.jsxs)(p,{children:[a&&(0,b.jsx)(q,{children:a}),c&&(0,b.jsx)(r,{children:c})]})]}):null,(v.Body=c.default.forwardRef(({children:a,...c},d)=>(0,b.jsx)(m,{ref:d,...c,children:a}))).displayName="Screen.Body",v.Footer=({children:a,...c})=>(0,b.jsx)(n,{id:"privy-content-footer-container",...c,children:a}),v.Actions=({children:a,...c})=>(0,b.jsx)(A,{...c,children:a}),v.HelpText=({children:a,...c})=>(0,b.jsx)(B,{...c,children:a}),v.FooterText=({children:a,...c})=>(0,b.jsx)(C,{...c,children:a}),v.Watermark=()=>(0,b.jsx)(x,{}),v.Icon=({icon:a,variant:d="subtle",loadingStatus:f})=>"logo"===d&&a?(0,b.jsx)(t,"string"==typeof a?{children:(0,b.jsx)("img",{src:a,alt:""})}:c.default.isValidElement(a)?{children:a}:{children:c.default.createElement(a)}):"loading"===d?a?(0,b.jsx)(u,{children:(0,b.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center"},children:[(0,b.jsx)(e.C,{success:f?.success,fail:f?.fail}),"string"==typeof a?(0,b.jsx)("span",{style:{background:`url('${a}') 0 0 / contain`,height:"38px",width:"38px",borderRadius:"6px",margin:"auto",backgroundSize:"contain"}}):c.default.isValidElement(a)?c.default.cloneElement(a,{style:{width:"38px",height:"38px"}}):c.default.createElement(a,{style:{width:"38px",height:"38px"}})]})}):(0,b.jsx)(s,{$variant:d,children:(0,b.jsx)(h.N,{size:"64px"})}):(0,b.jsx)(s,{$variant:d,children:a&&("string"==typeof a?(0,b.jsx)("img",{src:a,alt:"",style:{width:"32px",height:"32px",borderRadius:"6px"}}):c.default.isValidElement(a)?a:c.default.createElement(a,{width:32,height:32,stroke:(()=>{switch(d){case"success":return"var(--privy-color-icon-success)";case"warning":return"var(--privy-color-icon-warning)";case"error":return"var(--privy-color-icon-error)";default:return"var(--privy-color-icon-muted)"}})(),strokeWidth:2}))});let A=d.z.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: calc(var(--screen-space) / 2);
`,B=d.z.div`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-foreground-2);
    font-size: 13px;
    line-height: 20px;

    & a {
      text-decoration: underline;
    }
  }
`,C=d.z.div`
  && {
    margin-top: -1rem;
    width: 100%;
    text-align: center;
    color: var(--privy-color-foreground-2);
    font-size: 0.6875rem; /* 11px */
    line-height: 1rem; /* 16px */
  }
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},317842,a=>{var b=a.i(997053);let c=b.z.span`
  margin-top: 4px;
  color: var(--privy-color-foreground);
  text-align: center;

  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem; /* 157.143% */

  && a {
    color: var(--privy-color-accent);
  }
`;a.s(["S",0,c])},456842,a=>{var b=a.i(997053);let c=b.z.span`
  color: var(--privy-color-foreground);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.875rem; /* 166.667% */
  text-align: center;
`;a.s(["T",0,c])},202661,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(197623),h=a.i(290382),i=a.i(267669),j=a.i(466971),k=a.i(272313);let l=(0,f.z)(k.B)`
  && {
    padding: 0.75rem;
    height: 56px;
  }
`,m=f.z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`,n=f.z.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`,o=f.z.div`
  font-size: 12px;
  line-height: 1rem;
  color: var(--privy-color-foreground-3);
`,p=(0,f.z)(i.L)`
  text-align: left;
  margin-bottom: 0.5rem;
`,q=(0,f.z)(h.E)`
  margin-top: 0.25rem;
`,r=(0,f.z)(g.S)`
  && {
    gap: 0.375rem;
    font-size: 14px;
  }
`;a.s(["W",0,({errMsg:a,balance:f,address:g,className:h,title:i,showCopyButton:k=!1})=>{let[s,t]=(0,e.useState)(!1);return(0,e.useEffect)(()=>{if(s){let a=setTimeout(()=>t(!1),3e3);return()=>clearTimeout(a)}},[s]),(0,b.jsxs)("div",{children:[i&&(0,b.jsx)(p,{children:i}),(0,b.jsx)(l,{className:h,$state:a?"error":void 0,children:(0,b.jsxs)(m,{children:[(0,b.jsxs)(n,{children:[(0,b.jsx)(j.A,{address:g,showCopyIcon:!1}),void 0!==f&&(0,b.jsx)(o,{children:f})]}),k&&(0,b.jsx)(r,{onClick:function(a){a.stopPropagation(),navigator.clipboard.writeText(g).then(()=>t(!0)).catch(console.error)},size:"sm",children:(0,b.jsxs)(b.Fragment,s?{children:["Copied",(0,b.jsx)(c.f,{size:14})]}:{children:["Copy",(0,b.jsx)(d.f,{size:14})]})})]})}),a&&(0,b.jsx)(q,{children:a})]})}])},98341,a=>{var b=a.i(843476),c=a.i(530448),d=a.i(997053);let e=d.z.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-warn-bg);
  border: 1px solid var(--privy-color-border-warning);
  align-items: flex-start;
  padding: 0.75rem;
  border-radius: 0.5rem;
  overflow: clip;
  width: 100%;
`,f=d.z.div`
  color: ${a=>"dark"===a.$theme?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  flex: 1;
  text-align: left;
  font-feature-settings:
    'calt' 0,
    'kern' 0;
`;a.s(["W",0,({children:a,theme:d,className:g})=>(0,b.jsxs)(e,{$theme:d,className:g,children:[(0,b.jsx)(c.f,{width:"16px",height:"16px",color:"var(--privy-color-icon-warning)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(f,{$theme:d,children:a})]})])},458789,a=>{var b=a.i(271645),c=a.i(69309);let d="0x0000000000000000000000000000000000000000",e="https://api.relay.link",f="https://api.testnets.relay.link";class g extends c.P{constructor(a,b){super("We were unable to complete the bridging transaction. Funds will be refunded on your wallet.",void 0,c.c.TRANSACTION_FAILURE),this.relayLink=b?`https://testnets.relay.link/transaction/${a}`:`https://relay.link/transaction/${a}`}}a.s(["R",0,g,"a",0,a=>{let b=a.steps[0],c=b?.items?.[0];if(b&&c)return{from:c.data.from,to:c.data.to,value:Number(c.data.value),chainId:Number(c.data.chainId),data:c.data.data,requestId:b.requestId}},"b",0,"11111111111111111111111111111111","c",0,0x2f3fb341,"d",0,a=>a.steps.flatMap(({requestId:a,items:b=[]})=>b.filter(({status:a})=>"incomplete"===a).map(({data:{from:b,to:c,value:d,chainId:e,data:f}})=>({from:b,to:c,value:Number(d),chainId:Number(e),data:f,requestId:a}))),"e",0,"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v","g",0,async({input:a,isTestnet:b})=>{let c=await fetch((b?f:e)+"/quote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),d=await c.json();if(!(c.ok||"string"==typeof d.message&&d.message.startsWith("Invalid address")))throw console.error("Relay error:",d),Error(d.message??"Error fetching quote from relay");return d},"t",0,({originCurrency:a,destinationCurrency:b,...c})=>({tradeType:"EXPECTED_OUTPUT",originCurrency:a??d,destinationCurrency:b??d,...c}),"u",0,function({transactionHash:a,requestId:c,isTestnet:d,bridgingStatus:h,setBridgingStatus:i,onSuccess:j,onFailure:k}){(0,b.useEffect)(()=>{if(a&&h){if(!c)return console.error("Relay quote has no requestId, so the bridge status cannot be polled"),void k({error:new g(a,d)});if(["delayed","waiting","pending"].includes(h)){let a=setInterval(async()=>{try{let a=await async function({requestId:a,isTestnet:b}){let c=await fetch((b?f:e)+"/intents/status/v3?requestId="+encodeURIComponent(a)),d=await c.json();if(!c.ok){if("message"in d&&"string"==typeof d.message)throw Error(d.message);throw Error("Error fetching request from relay")}switch(d.status){case"refund":case"waiting":case"success":return d.status;case"failure":return d.refundFailReason?"failure":"pending";case"delayed":case"pending":case"depositing":case"submitted":case"unknown":return"pending";default:return console.warn(`Unexpected Relay request status: ${d.status}`),"pending"}}({requestId:c,isTestnet:d});i(a)}catch(a){console.error(a)}},1e3);return()=>clearInterval(a)}"success"===h?j({transactionHash:a}):["refund","failure"].includes(h)&&k({error:new g(a,d)})}},[h,a,c,d])}])},126347,a=>{let b=new Set(["https:","mailto:"]);a.s(["t",0,function(a){if(!a)return null;try{if(b.has(new URL(a).protocol))return a}catch{}return null}])},272313,a=>{var b=a.i(997053);let c=b.m`
  && {
    border-width: 1px;
    padding: 0.5rem 1rem;
  }

  width: 100%;
  text-align: left;
  border: solid 1px var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-md);
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${a=>"error"===a.$state?"\n        border-color: var(--privy-color-error);\n        background: var(--privy-color-error-bg);\n      ":""}
`,d=b.z.div`
  ${c}
`;a.s(["B",0,d,"a",0,c])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)},270756,a=>{let b=(0,a.i(475254).f)("lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);a.s(["f",0,b],270756)},878894,a=>{let b=(0,a.i(475254).f)("triangle-alert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);a.s(["f",0,b],878894)}]);})()