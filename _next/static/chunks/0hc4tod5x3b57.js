(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72903,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))});a.s(["f",0,c])},652038,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"}))});a.s(["f",0,c])},518139,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"}))});a.s(["f",0,c])},466971,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(126849),h=a.i(197623);let i=f.z.span`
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
`;a.s(["A",0,({address:a,showCopyIcon:f,url:l,className:m})=>{let[n,o]=(0,e.useState)(!1);function p(b){b.stopPropagation(),navigator.clipboard.writeText(a).then(()=>o(!0)).catch(console.error)}return(0,e.useEffect)(()=>{if(n){let a=setTimeout(()=>o(!1),3e3);return()=>clearTimeout(a)}},[n]),(0,b.jsxs)(i,l?{children:[(0,b.jsx)(k,{title:a,className:m,href:`${l}/address/${a}`,target:"_blank",children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:16})]}:{children:["Copy",(0,b.jsx)(d.f,{size:16})]})})]}:{children:[(0,b.jsx)(j,{title:a,className:m,children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem",fontSize:"14px"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:14})]}:{children:["Copy",(0,b.jsx)(d.f,{size:14})]})})]})}])},290382,a=>{var b=a.i(997053);let c=b.z.span`
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */

  color: var(--privy-color-error);
`;a.s(["E",0,c])},188072,a=>{var b=a.i(843476),c=a.i(683853),d=a.i(400212);a.s(["t",0,function({title:a}){let{currentScreen:e,navigateBack:f,navigate:g,data:h,setModalData:i}=(0,c.b)();return(0,b.jsx)(d.M,{title:a,backFn:"ManualTransferScreen"===e?f:e===h?.funding?.methodScreen?h.funding.comingFromSendTransactionScreen?()=>g("SendTransactionScreen"):void 0:h?.funding?.methodScreen?()=>{let a=h.funding;a.usingDefaultFundingMethod&&(a.usingDefaultFundingMethod=!1),i({funding:a,solanaFundingData:h?.solanaFundingData}),g(a.methodScreen)}:void 0})}])},213444,a=>{var b=a.i(843476),c=a.i(518139);a.s(["I",0,({icon:a,name:d})=>"string"==typeof a?(0,b.jsx)("img",{alt:`${d||"wallet"} logo`,src:a,style:{height:24,width:24,borderRadius:4}}):void 0===a?(0,b.jsx)(c.f,{style:{height:24,width:24}}):a?(0,b.jsx)(a,{style:{height:24,width:24}}):null])},282751,a=>{var b=a.i(843476),c=a.i(269638),d=a.i(871703);let e=(0,a.i(475254).f)("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]);var f=a.i(271645),g=a.i(997053),h=a.i(94300),i=a.i(353349),j=a.i(69309),k=a.i(932298),l=a.i(683853),m=a.i(917043),n=a.i(567964);let o=({passkeys:a,name:e,isLoading:f,errorReason:g,success:h,expanded:i,onLinkPasskey:j,onUnlinkPasskey:k,onExpand:l,onBack:m,onClose:o})=>h?(0,b.jsx)(n.S,{title:"Passkeys updated",icon:c.f,iconVariant:"success",primaryCta:{label:"Done",onClick:o},onClose:o,watermark:!0}):i?(0,b.jsx)(n.S,{icon:d.f,title:"Your passkeys",onBack:m,onClose:o,watermark:!0,children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}):(0,b.jsxs)(n.S,{icon:d.f,title:"Set up passkey verification",subtitle:"Verify with passkey",primaryCta:{label:"Add new passkey",onClick:j,loading:f},onClose:o,watermark:!0,helpText:g||void 0,children:[0===a.length?(0,b.jsx)(u,{}):(0,b.jsx)(p,{children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}),e?(0,b.jsxs)(q,{children:[(0,b.jsx)(r,{children:"New Passkey Name"}),(0,b.jsx)(s,{children:e})]}):null]}),p=g.z.div`
  margin-bottom: 0.75rem;
`,q=g.z.div`
  margin-top: 0.25rem;
`,r=g.z.div`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,s=g.z.div`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.25rem;
`,t=({passkeys:a,expanded:c,onUnlink:d,onExpand:g})=>{let[i,j]=(0,f.useState)([]),k=c?a.length:2;return(0,b.jsxs)("div",{children:[(0,b.jsx)(A,{children:"Your passkeys"}),(0,b.jsxs)(z,{children:[a.slice(0,k).map(a=>(0,b.jsxs)(D,{children:[(0,b.jsxs)("div",{children:[(0,b.jsx)(B,{children:a.authenticatorName?a.createdWithBrowser?`${a.authenticatorName} on ${a.createdWithBrowser}`:a.authenticatorName:a.createdWithBrowser?a.createdWithOs?`${a.createdWithBrowser} on ${a.createdWithOs}`:`${a.createdWithBrowser}`:"Unknown device"}),(0,b.jsxs)(C,{children:["Last used:"," ",(a.latestVerifiedAt??a.firstVerifiedAt)?.toLocaleString()??"N/A"]})]}),(0,b.jsx)(F,{disabled:i.includes(a.credentialId),onClick:()=>(async a=>{j(b=>b.concat([a])),await d(a),j(b=>b.filter(b=>b!==a))})(a.credentialId),children:i.includes(a.credentialId)?(0,b.jsx)(h.B,{}):(0,b.jsx)(e,{size:16})})]},a.credentialId)),a.length>2&&!c&&(0,b.jsx)(y,{onClick:g,children:"View all"})]})]})},u=()=>(0,b.jsxs)(i.T,{style:{color:"var(--privy-color-foreground)"},children:[(0,b.jsx)(i.a,{children:"Verify with Touch ID, Face ID, PIN, or hardware key"}),(0,b.jsx)(i.a,{children:"Takes seconds to set up and use"}),(0,b.jsx)(i.a,{children:"Use your passkey to verify transactions and login to your account"})]}),v={component:()=>{let{user:a}=(0,l.a)(),{unlink:c}=(0,m.u)(),{linkWithPasskey:d,closePrivyModal:e}=(0,k.u)(),{data:g}=(0,l.b)(),h=a?.linkedAccounts.filter(a=>"passkey"===a.type),[i,n]=(0,f.useState)(!1),[p,q]=(0,f.useState)(""),[r,s]=(0,f.useState)(!1),[t,u]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{0===h.length&&u(!1)},[h.length]),(0,b.jsx)(o,{passkeys:h,name:g?.passkeyAuthModalData?.name,isLoading:i,errorReason:p,success:r,expanded:t,onLinkPasskey:()=>{n(!0),d({name:g?.passkeyAuthModalData?.name}).then(()=>s(!0)).catch(a=>{if(a instanceof j.b){if(a.privyErrorCode===j.c.CANNOT_LINK_MORE_OF_TYPE)return void q("Cannot link more passkeys to account.");if(a.privyErrorCode===j.c.PASSKEY_NOT_ALLOWED)return void q("Passkey request timed out or rejected by user.")}q("Unknown error occurred.")}).finally(()=>{n(!1)})},onUnlinkPasskey:async a=>(n(!0),await c({credentialId:a}).then(()=>s(!0)).catch(a=>{a instanceof j.b&&a.privyErrorCode===j.c.MISSING_MFA_CREDENTIALS?q("Cannot unlink a passkey enrolled in MFA"):q("Unknown error occurred.")}).finally(()=>{n(!1)})),onExpand:()=>u(!0),onBack:()=>u(!1),onClose:()=>e()})}},w=g.z.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 90px;
  border-radius: 50%;
  svg + svg {
    margin-left: 12px;
  }
  > svg {
    z-index: 2;
    color: var(--privy-color-accent) !important;
    stroke: var(--privy-color-accent) !important;
    fill: var(--privy-color-accent) !important;
  }
`,x=g.m`
  && {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1rem;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    justify-content: center;

    padding: 6px 8px;
    background-color: var(--privy-color-background);
    transition: background-color 200ms ease;
    color: var(--privy-color-accent) !important;

    :focus {
      outline: none;
      box-shadow: none;
    }
  }
`,y=g.z.button`
  ${x}
`,z=g.z.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  padding: 0.5rem 0 0;
  flex-grow: 1;
  width: 100%;
`,A=g.z.div`
  line-height: 20px;
  height: 20px;
  font-size: 1em;
  font-weight: 450;
  display: flex;
  justify-content: flex-start;
  width: 100%;
`,B=g.z.div`
  font-size: 1em;
  line-height: 1.3em;
  font-weight: 500;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,C=g.z.div`
  font-size: 0.875rem;
  line-height: 1rem;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,D=g.z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em;
  gap: 10px;
  font-size: 0.875rem;
  line-height: 1rem;
  text-align: left;
  border-radius: 8px;
  border: 1px solid var(--privy-color-border-default) !important;
  width: 100%;
  height: 5em;
`,E=g.m`
  :focus,
  :hover,
  :active {
    outline: none;
  }
  display: flex;
  width: 2em;
  height: 2em;
  justify-content: center;
  align-items: center;
  svg {
    color: var(--privy-color-error);
  }
  svg:hover {
    color: var(--privy-color-foreground-3);
  }
`,F=g.z.button`
  ${E}
`;a.s(["DoubleIconWrapper",0,w,"LinkButton",0,y,"LinkPasskeyScreen",0,v,"LinkPasskeyView",0,o,"default",0,v],282751)},508599,a=>{var b=a.i(997053);let c=b.z.span`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: 100%;
`,d=b.z.span`
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 0.5rem;
`;a.s(["R",0,c,"a",0,d])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},810977,a=>{var b=a.i(843476),c=a.i(997053);let d=({title:a,description:c,children:d,...f})=>(0,b.jsx)(e,{...f,children:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h3",{children:a}),"string"==typeof c?(0,b.jsx)("p",{children:c}):c,d]})});(0,c.z)(d)`
  margin-bottom: 24px;
`;let e=c.z.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  gap: 8px;
  width: 100%;
  margin-bottom: 24px;

  && h3 {
    font-size: 17px;
    color: var(--privy-color-foreground);
  }

  /* Sugar assuming children are paragraphs. Otherwise, handling styling on your own */
  && p {
    color: var(--privy-color-foreground-2);
    font-size: 14px;
  }
`,f=(0,c.z)(e)`
  align-items: center;
  text-align: center;
  gap: 16px;

  h3 {
    margin-bottom: 24px;
  }
`;a.s(["C",0,({title:a,description:c,icon:d,children:e,...g})=>(0,b.jsxs)(f,{...g,children:[d||null,(0,b.jsx)("h3",{children:a}),c&&"string"==typeof c?(0,b.jsx)("p",{children:c}):c,e]}),"S",0,d])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},317842,a=>{var b=a.i(997053);let c=b.z.span`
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
`;a.s(["T",0,c])},353349,a=>{var b=a.i(843476),c=a.i(37727),d=a.i(643531),e=a.i(271645),f=a.i(997053);let g=f.z.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 10px; /* 10px gap between items */
  padding-left: 8px; /* 8px indentation container */
`;f.z.div`
  &&& {
    margin-left: 6px; /* Center the line under the checkbox (12px/2) */
    border-left: 2px solid var(--privy-color-foreground-4);
    height: 10px; /* 10px H padding between paragraphs */
    margin-top: 0;
    margin-bottom: 0;
  }
`;let h=f.z.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${({$variant:a})=>{switch(a){case"success":return"var(--privy-color-success-bg)";case"error":return"var(--privy-color-error-bg)";default:return"var(--privy-color-background-2)"}}};
  flex-shrink: 0;
`,i=f.z.div`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start; /* Align all elements to the top */
  text-align: left;
  gap: 8px;

  && {
    a {
      color: var(--privy-color-accent);
    }
  }
`;a.s(["T",0,g,"a",0,({children:a,variant:f="default",icon:g})=>{let j=()=>{switch(f){case"success":return"var(--privy-color-icon-success)";case"error":return"var(--privy-color-icon-error)";default:return"var(--privy-color-icon-muted)"}};return(0,b.jsxs)(i,{children:[(0,b.jsx)(h,{$variant:f,"data-variant":f,children:(()=>{if(g)return e.default.isValidElement(g)?e.default.cloneElement(g,{stroke:j(),strokeWidth:2}):g;switch(f){case"success":default:return(0,b.jsx)(d.f,{size:12,stroke:j(),strokeWidth:3});case"error":return(0,b.jsx)(c.X,{size:12,stroke:j(),strokeWidth:3})}})()}),a]})}])},929970,626730,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(404904),e=a.i(615146),f=a.i(810977),g=a.i(188072),h=a.i(213444),i=a.i(527042),j=a.i(508599),k=a.i(355679),l=a.i(466971),m=a.i(652038),n=a.i(604677);let o=a=>(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",version:"1.1",id:"Layer_1",x:"0px",y:"0px",viewBox:"0 0 397.7 311.7",enableBackground:"new 0 0 397.7 311.7",xmlSpace:"preserve",...a,children:[(0,b.jsxs)("linearGradient",{id:"SVGID_1_",gradientUnits:"userSpaceOnUse",x1:"360.8791",y1:"351.4553",x2:"141.213",y2:"-69.2936",gradientTransform:"matrix(1 0 0 -1 0 314)",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#00FFA3"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#DC1FFF"})]}),(0,b.jsx)("path",{d:"M64.6,237.9c2.4-2.4,5.7-3.8,9.2-3.8h317.4c5.8,0,8.7,7,4.6,11.1l-62.7,62.7c-2.4,2.4-5.7,3.8-9.2,3.8H6.5  c-5.8,0-8.7-7-4.6-11.1L64.6,237.9z",fill:"url(#SVGID_1_)"}),(0,b.jsxs)("linearGradient",{id:"SVGID_2_",gradientUnits:"userSpaceOnUse",x1:"264.8291",y1:"401.6014",x2:"45.163",y2:"-19.1475",gradientTransform:"matrix(1 0 0 -1 0 314)",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#00FFA3"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#DC1FFF"})]}),(0,b.jsx)("path",{d:"M64.6,3.8C67.1,1.4,70.4,0,73.8,0h317.4c5.8,0,8.7,7,4.6,11.1l-62.7,62.7c-2.4,2.4-5.7,3.8-9.2,3.8H6.5  c-5.8,0-8.7-7-4.6-11.1L64.6,3.8z",fill:"url(#SVGID_2_)"}),(0,b.jsxs)("linearGradient",{id:"SVGID_3_",gradientUnits:"userSpaceOnUse",x1:"312.5484",y1:"376.688",x2:"92.8822",y2:"-44.061",gradientTransform:"matrix(1 0 0 -1 0 314)",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#00FFA3"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#DC1FFF"})]}),(0,b.jsx)("path",{d:"M333.1,120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8,0-8.7,7-4.6,11.1l62.7,62.7c2.4,2.4,5.7,3.8,9.2,3.8h317.4  c5.8,0,8.7-7,4.6-11.1L333.1,120.1z",fill:"url(#SVGID_3_)"})]}),p={[n.g.id]:a=>(0,b.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink",version:"1.1",id:"Layer_1",x:"0px",y:"0px",viewBox:"0 0 2500 2500",xmlSpace:"preserve",...a,children:(0,b.jsx)("g",{id:"Layer_x0020_1",children:(0,b.jsxs)("g",{id:"_2405588477232",children:[(0,b.jsx)("rect",{fill:"none",width:"2500",height:"2500"}),(0,b.jsx)("g",{children:(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{fill:"#213147",d:"M226,760v980c0,63,33,120,88,152l849,490c54,31,121,31,175,0l849-490c54-31,88-89,88-152V760      c0-63-33-120-88-152l-849-490c-54-31-121-31-175,0L314,608c-54,31-87,89-87,152H226z"}),(0,b.jsx)("g",{children:(0,b.jsxs)("g",{children:[(0,b.jsx)("g",{children:(0,b.jsx)("path",{fill:"#12AAFF",d:"M1435,1440l-121,332c-3,9-3,19,0,29l208,571l241-139l-289-793C1467,1422,1442,1422,1435,1440z"})}),(0,b.jsx)("g",{children:(0,b.jsx)("path",{fill:"#12AAFF",d:"M1678,882c-7-18-32-18-39,0l-121,332c-3,9-3,19,0,29l341,935l241-139L1678,883V882z"})})]})}),(0,b.jsx)("g",{children:(0,b.jsx)("path",{fill:"#9DCCED",d:"M1250,155c6,0,12,2,17,5l918,530c11,6,17,18,17,30v1060c0,12-7,24-17,30l-918,530c-5,3-11,5-17,5       s-12-2-17-5l-918-530c-11-6-17-18-17-30V719c0-12,7-24,17-30l918-530c5-3,11-5,17-5l0,0V155z M1250,0c-33,0-65,8-95,25L237,555       c-59,34-95,96-95,164v1060c0,68,36,130,95,164l918,530c29,17,62,25,95,25s65-8,95-25l918-530c59-34,95-96,95-164V719       c0-68-36-130-95-164L1344,25c-29-17-62-25-95-25l0,0H1250z"})}),(0,b.jsx)("polygon",{fill:"#213147",points:"642,2179 727,1947 897,2088 738,2234     "}),(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{fill:"#FFFFFF",d:"M1172,644H939c-17,0-33,11-39,27L401,2039l241,139l550-1507c5-14-5-28-19-28L1172,644z"}),(0,b.jsx)("path",{fill:"#FFFFFF",d:"M1580,644h-233c-17,0-33,11-39,27L738,2233l241,139l620-1701c5-14-5-28-19-28V644z"})]})]})})]})})}),[n.M.id]:a=>(0,b.jsxs)("svg",{width:"1503",height:"1504",viewBox:"0 0 1503 1504",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("rect",{x:"287",y:"258",width:"928",height:"844",fill:"white"}),(0,b.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M1502.5 752C1502.5 1166.77 1166.27 1503 751.5 1503C336.734 1503 0.5 1166.77 0.5 752C0.5 337.234 336.734 1 751.5 1C1166.27 1 1502.5 337.234 1502.5 752ZM538.688 1050.86H392.94C362.314 1050.86 347.186 1050.86 337.962 1044.96C327.999 1038.5 321.911 1027.8 321.173 1015.99C320.619 1005.11 328.184 991.822 343.312 965.255L703.182 330.935C718.495 303.999 726.243 290.531 736.021 285.55C746.537 280.2 759.083 280.2 769.599 285.55C779.377 290.531 787.126 303.999 802.438 330.935L876.42 460.079L876.797 460.738C893.336 489.635 901.723 504.289 905.385 519.669C909.443 536.458 909.443 554.169 905.385 570.958C901.695 586.455 893.393 601.215 876.604 630.549L687.573 964.702L687.084 965.558C670.436 994.693 661.999 1009.46 650.306 1020.6C637.576 1032.78 622.263 1041.63 605.474 1046.62C590.161 1050.86 573.004 1050.86 538.688 1050.86ZM906.75 1050.86H1115.59C1146.4 1050.86 1161.9 1050.86 1171.13 1044.78C1181.09 1038.32 1187.36 1027.43 1187.92 1015.63C1188.45 1005.1 1181.05 992.33 1166.55 967.307C1166.05 966.455 1165.55 965.588 1165.04 964.706L1060.43 785.75L1059.24 783.735C1044.54 758.877 1037.12 746.324 1027.59 741.472C1017.08 736.121 1004.71 736.121 994.199 741.472C984.605 746.453 976.857 759.552 961.544 785.934L857.306 964.891L856.949 965.507C841.69 991.847 834.064 1005.01 834.614 1015.81C835.352 1027.62 841.44 1038.5 851.402 1044.96C860.443 1050.86 875.94 1050.86 906.75 1050.86Z",fill:"#E84142"})]}),[n.j.id]:a=>(0,b.jsx)("svg",{width:"146",height:"146",viewBox:"0 0 1280 1280",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:(0,b.jsx)("path",{d:"M0,101.12c0-34.64,0-51.95,6.53-65.28,6.25-12.76,16.56-23.07,29.32-29.32C49.17,0,66.48,0,101.12,0h1077.76c34.63,0,51.96,0,65.28,6.53,12.75,6.25,23.06,16.56,29.32,29.32,6.52,13.32,6.52,30.64,6.52,65.28v1077.76c0,34.63,0,51.96-6.52,65.28-6.26,12.75-16.57,23.06-29.32,29.32-13.32,6.52-30.65,6.52-65.28,6.52H101.12c-34.64,0-51.95,0-65.28-6.52-12.76-6.26-23.07-16.57-29.32-29.32-6.53-13.32-6.53-30.65-6.53-65.28V101.12Z",fill:"#0000FF"})}),[n.$.id]:a=>(0,b.jsxs)("svg",{fill:"none",height:"400",viewBox:"0 0 400 400",width:"400",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("path",{d:"m0 0h400v400h-400z",fill:"#fcff52"}),(0,b.jsx)("path",{d:"m300 100h-200v200h199.996v-69.813h-33.191c-11.442 25.468-37.194 43.206-66.665 43.206-40.63 0-73.533-33.187-73.533-73.533s32.903-73.249 73.533-73.249c30.043 0 55.795 18.313 67.24 44.349h32.62z",fill:"#000"})]}),[n.R.id]:a=>(0,b.jsxs)("svg",{width:"200",height:"208",viewBox:"0 0 200 208",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("rect",{width:"199.4",height:"207.623",fill:"#121212"}),(0,b.jsxs)("g",{"clip-path":"url(#clip0_2303_643)",children:[(0,b.jsx)("path",{d:"M132.369 155.99H49.7001V68.8854H68.6148V139.109H132.369V155.981V155.99Z",fill:"white"}),(0,b.jsx)("path",{d:"M132.369 85.7575C141.687 85.7575 149.241 78.2036 149.241 68.8855C149.241 59.5673 141.687 52.0134 132.369 52.0134C123.05 52.0134 115.497 59.5673 115.497 68.8855C115.497 78.2036 123.05 85.7575 132.369 85.7575Z",fill:"white"})]}),(0,b.jsx)("defs",{children:(0,b.jsx)("clipPath",{id:"clip0_2303_643",children:(0,b.jsx)("rect",{width:"99.5407",height:"103.977",fill:"white",transform:"translate(49.7001 52.0134)"})})})]}),[n.q.id]:a=>(0,b.jsxs)("svg",{version:"1.1",id:"Layer_1",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink",x:"0px",y:"0px",viewBox:"0 0 327.5 533.3",enableBackground:"new 0 0 327.5 533.3;",xmlSpace:"preserve",...a,children:[(0,b.jsx)("path",{fill:"#8492B2",d:"M163.7,197.2V0L0,271.6L163.7,197.2z"}),(0,b.jsx)("path",{fill:"#62688F",d:"M163.7,368.4V197.2L0,271.6L163.7,368.4z M163.7,197.2l163.7,74.4L163.7,0V197.2z"}),(0,b.jsx)("path",{fill:"#454A75",d:"M163.7,197.2v171.2l163.7-96.8L163.7,197.2z"}),(0,b.jsx)("path",{fill:"#8492B2",d:"M163.7,399.4L0,302.7l163.7,230.7V399.4z"}),(0,b.jsx)("path",{fill:"#62688F",d:"M327.5,302.7l-163.8,96.7v134L327.5,302.7z"})]}),[n.S.id]:a=>(0,b.jsxs)("svg",{width:"500",height:"500",viewBox:"0 0 500 500",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("circle",{cx:"250",cy:"250",r:"250",fill:"#FF0420"}),(0,b.jsx)("path",{d:"M177.133 316.446C162.247 316.446 150.051 312.943 140.544 305.938C131.162 298.808 126.471 288.676 126.471 275.541C126.471 272.789 126.784 269.411 127.409 265.408C129.036 256.402 131.35 245.581 134.352 232.947C142.858 198.547 164.812 181.347 200.213 181.347C209.845 181.347 218.476 182.973 226.107 186.225C233.738 189.352 239.742 194.106 244.12 200.486C248.498 206.74 250.688 214.246 250.688 223.002C250.688 225.629 250.375 228.944 249.749 232.947C247.873 244.08 245.621 254.901 242.994 265.408C238.616 282.546 231.048 295.368 220.29 303.874C209.532 312.255 195.147 316.446 177.133 316.446ZM179.76 289.426C186.766 289.426 192.707 287.362 197.586 283.234C202.59 279.106 206.155 272.789 208.281 264.283C211.158 252.524 213.348 242.266 214.849 233.51C215.349 230.883 215.599 228.194 215.599 225.441C215.599 214.058 209.657 208.366 197.774 208.366C190.768 208.366 184.764 210.43 179.76 214.558C174.882 218.687 171.379 225.004 169.253 233.51C167.001 241.891 164.749 252.149 162.498 264.283C161.997 266.784 161.747 269.411 161.747 272.163C161.747 283.672 167.752 289.426 179.76 289.426Z",fill:"white"}),(0,b.jsx)("path",{d:"M259.303 314.57C257.927 314.57 256.863 314.132 256.113 313.256C255.487 312.255 255.3 311.13 255.55 309.879L281.444 187.914C281.694 186.538 282.382 185.412 283.508 184.536C284.634 183.661 285.822 183.223 287.073 183.223H336.985C350.87 183.223 362.003 186.1 370.384 191.854C378.891 197.609 383.144 205.927 383.144 216.81C383.144 219.937 382.769 223.19 382.018 226.567C378.891 240.953 372.574 251.586 363.067 258.466C353.685 265.346 340.8 268.786 324.413 268.786H299.082L290.451 309.879C290.2 311.255 289.512 312.38 288.387 313.256C287.261 314.132 286.072 314.57 284.822 314.57H259.303ZM325.727 242.892C330.98 242.892 335.546 241.453 339.424 238.576C343.427 235.699 346.054 231.571 347.305 226.192C347.68 224.065 347.868 222.189 347.868 220.563C347.868 216.935 346.805 214.183 344.678 212.307C342.551 210.305 338.924 209.305 333.795 209.305H311.278L304.148 242.892H325.727Z",fill:"white"})]}),[n.y.id]:a=>(0,b.jsxs)("svg",{width:"360",height:"360",viewBox:"0 0 360 360",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("rect",{width:"360",height:"360",rx:"180",fill:"#6C00F6"}),(0,b.jsx)("path",{d:"M157.743 154.241L141.052 144.58L90.9766 173.561V231.519L141.052 260.5L191.13 231.519V141.359L218.948 125.26L246.77 141.359V173.561L218.948 189.66L202.257 180.002V205.759L218.948 215.42L269.024 186.439V128.481L218.948 99.5L168.873 128.481V218.641L141.052 234.74L113.233 218.641V186.439L141.052 170.34L157.743 179.998V154.241Z",fill:"white"})]}),[n.l.id]:a=>(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"30",height:"30",viewBox:"0 0 30 30",fill:"none",...a,children:[(0,b.jsx)("g",{clipPath:"url(#clip0)",children:(0,b.jsx)("g",{clipPath:"url(#clip1)",children:(0,b.jsx)("path",{d:"M14.9188 29.8373C6.67944 29.8373 0.00012207 23.1581 0.00012207 14.9187C0.00012207 6.67931 6.67944 0 14.9188 0C23.1581 0 29.8373 6.67931 29.8373 14.9187C29.8373 23.1581 23.1581 29.8373 14.9188 29.8373Z",fill:"url(#paint0)"})})}),(0,b.jsxs)("defs",{children:[(0,b.jsxs)("radialGradient",{id:"paint0",cx:"0",cy:"0",r:"1",gradientUnits:"userSpaceOnUse",gradientTransform:"translate(21.6921 8.02215) rotate(180) scale(25.2008)",children:[(0,b.jsx)("stop",{offset:"0.00682297",stopColor:"#F2CEFE"}),(0,b.jsx)("stop",{offset:"0.1913",stopColor:"#AFBAF1"}),(0,b.jsx)("stop",{offset:"0.4982",stopColor:"#4281D3"}),(0,b.jsx)("stop",{offset:"0.666667",stopColor:"#2E427D"}),(0,b.jsx)("stop",{offset:"0.822917",stopColor:"#230101"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#8F6B40"})]}),(0,b.jsx)("clipPath",{id:"clip0",children:(0,b.jsx)("rect",{width:"30",height:"30",fill:"white"})}),(0,b.jsx)("clipPath",{id:"clip1",children:(0,b.jsx)("rect",{width:"30",height:"30",fill:"white"})})]})]})},q=({chainId:a,...c})=>{if("solana"===a)return(0,b.jsx)(o,{...c});let d=p[a];return(0,b.jsx)(d||m.f,{...c})};a.s(["N",0,q],626730);var r=a.i(126849);let s=c.z.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;a.s(["T",0,({walletClientType:a,displayName:c,addressToFund:m,chainId:n,chainName:o,isBridging:p,isErc20Flow:t,totalPriceInNativeCurrency:u,totalPriceInUsd:v,gasPriceInNativeCurrency:w,gasPriceInUsd:x})=>{let y=(0,r.u)(a);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g.t,{}),(0,b.jsx)(i.N,{centerIcon:(0,b.jsx)(h.I,{icon:y?.image_url?.md,name:a})}),(0,b.jsx)(f.C,{style:{marginTop:"8px",marginBottom:"12px"},title:`${p?"Bridging":"Confirming"} with ${c}`}),!p&&!t&&(0,b.jsxs)(j.R,{children:[(0,b.jsxs)(j.a,{children:[(0,b.jsx)(k.L,{children:"Total"}),(0,b.jsx)(k.V,{children:v||u})]}),(0,b.jsxs)(j.a,{children:[(0,b.jsx)(k.L,{children:"To"}),(0,b.jsx)(k.V,{children:(0,b.jsx)(l.A,{address:m,showCopyIcon:!1})})]}),(0,b.jsxs)(j.a,{children:[(0,b.jsx)(k.L,{children:"Network"}),(0,b.jsx)(k.V,{children:(0,b.jsxs)(s,{children:[(0,b.jsx)(q,{chainId:n,height:16,width:16})," ",o]})})]}),w&&(0,b.jsxs)(j.a,{children:[(0,b.jsx)(k.L,{children:"Estimated fee"}),(0,b.jsx)(k.V,{children:x||w})]})]}),(0,b.jsx)(d.b,{height:24}),(0,b.jsx)(e.B,{})]})}],929970)},355679,a=>{var b=a.i(997053),c=a.i(681401);let d=b.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem; /* 157.143% */
`,e=(0,b.z)(d)`
  color: var(--privy-color-accent);
`,f=b.z.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem; /* 157.143% */
  word-break: break-all;
  text-align: right;

  ${c.L}
`;a.s(["L",0,d,"V",0,f,"a",0,e])},377799,a=>{a.s(["O",0,"sdk_fiat_on_ramp_completed_with_status"])},792688,a=>{let b=2n**256n-1n;a.s(["f",0,({amount:a,decimals:c})=>a===b?"Maximum":Intl.NumberFormat(void 0,{maximumFractionDigits:c}).format(Number(a)/10**c)])},223606,a=>{a.s(["g",0,function(a){switch(a){case"solana:mainnet":return"Solana";case"solana:devnet":return"Devnet";case"solana:testnet":return"Testnet"}}])},771921,a=>{var b=a.i(309682),c=a.i(110163),d=a.i(89184);let e=[{constant:!0,inputs:[{name:"_owner",type:"address"}],name:"balanceOf",outputs:[{name:"balance",type:"uint256"}],payable:!1,stateMutability:"view",type:"function"}];a.s(["g",0,async({chain:a,address:f,appId:g,rpcConfig:h,erc20Address:i})=>{let j=(0,b.f)({chain:a,transport:(0,c.f)((0,d.a)(a,h,g))});return{balance:await j.readContract({address:i,abi:e,functionName:"balanceOf",args:[f]}).catch(()=>0n),chain:a}}])},458789,a=>{var b=a.i(271645),c=a.i(69309);let d="0x0000000000000000000000000000000000000000",e="https://api.relay.link",f="https://api.testnets.relay.link";class g extends c.P{constructor(a,b){super("We were unable to complete the bridging transaction. Funds will be refunded on your wallet.",void 0,c.c.TRANSACTION_FAILURE),this.relayLink=b?`https://testnets.relay.link/transaction/${a}`:`https://relay.link/transaction/${a}`}}a.s(["R",0,g,"a",0,a=>{let b=a.steps[0],c=b?.items?.[0];if(b&&c)return{from:c.data.from,to:c.data.to,value:Number(c.data.value),chainId:Number(c.data.chainId),data:c.data.data,requestId:b.requestId}},"b",0,"11111111111111111111111111111111","c",0,0x2f3fb341,"d",0,a=>a.steps.flatMap(({requestId:a,items:b=[]})=>b.filter(({status:a})=>"incomplete"===a).map(({data:{from:b,to:c,value:d,chainId:e,data:f}})=>({from:b,to:c,value:Number(d),chainId:Number(e),data:f,requestId:a}))),"e",0,"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v","g",0,async({input:a,isTestnet:b})=>{let c=await fetch((b?f:e)+"/quote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),d=await c.json();if(!(c.ok||"string"==typeof d.message&&d.message.startsWith("Invalid address")))throw console.error("Relay error:",d),Error(d.message??"Error fetching quote from relay");return d},"t",0,({originCurrency:a,destinationCurrency:b,...c})=>({tradeType:"EXPECTED_OUTPUT",originCurrency:a??d,destinationCurrency:b??d,...c}),"u",0,function({transactionHash:a,requestId:c,isTestnet:d,bridgingStatus:h,setBridgingStatus:i,onSuccess:j,onFailure:k}){(0,b.useEffect)(()=>{if(a&&h){if(!c)return console.error("Relay quote has no requestId, so the bridge status cannot be polled"),void k({error:new g(a,d)});if(["delayed","waiting","pending"].includes(h)){let a=setInterval(async()=>{try{let a=await async function({requestId:a,isTestnet:b}){let c=await fetch((b?f:e)+"/intents/status/v3?requestId="+encodeURIComponent(a)),d=await c.json();if(!c.ok){if("message"in d&&"string"==typeof d.message)throw Error(d.message);throw Error("Error fetching request from relay")}switch(d.status){case"refund":case"waiting":case"success":return d.status;case"failure":return d.refundFailReason?"failure":"pending";case"delayed":case"pending":case"depositing":case"submitted":case"unknown":return"pending";default:return console.warn(`Unexpected Relay request status: ${d.status}`),"pending"}}({requestId:c,isTestnet:d});i(a)}catch(a){console.error(a)}},1e3);return()=>clearInterval(a)}"success"===h?j({transactionHash:a}):["refund","failure"].includes(h)&&k({error:new g(a,d)})}},[h,a,c,d])}])},272313,a=>{var b=a.i(997053);let c=b.m`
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
`;a.s(["B",0,d,"a",0,c])},113494,a=>{var b=a.i(997053),c=a.i(197623),d=a.i(282751);let e=b.z.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 24px;
  padding-bottom: 24px;
`,f=b.z.div`
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    border-radius: var(--privy-border-radius-sm);
  }
`,g=b.z.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 8px;
`,h=b.z.div`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  padding: 0 16px;
  border-width: 1px !important;
  border-radius: 12px;
  cursor: text;

  &:focus-within {
    border-color: var(--privy-color-accent);
  }
`;b.z.div`
  font-size: 42px !important;
`;let i=b.z.input`
  background-color: var(--privy-color-background);
  width: 100%;

  &:focus {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  && {
    font-size: 26px;
  }
`,j=(0,b.z)(i)`
  && {
    font-size: 42px;
  }
`;b.z.button`
  cursor: pointer;
  padding-left: 4px;
`;let k=b.z.div`
  font-size: 18px;
`,l=b.z.div`
  font-size: 12px;
  color: var(--privy-color-foreground-3);
  /* we need this container to maintain a static height if there's no content */
  height: 20px;
`;b.z.div`
  display: flex;
  flex-direction: row;
  line-height: 22px;
  font-size: 16px;
  text-align: center;
  svg {
    margin: auto;
  }
`,(0,b.z)(d.LinkButton)`
  margin-top: 16px;
`;let m=b.q`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;(0,b.z)(c.a)`
  border-radius: var(--privy-border-radius-md) !important;
  animation: ${m} 0.3s ease-in-out;
`;let n=b.z.a`
  && {
    color: var(--privy-color-accent);
  }

  cursor: pointer;
`;a.s(["F",0,g,"I",0,f,"a",0,h,"b",0,j,"c",0,k,"d",0,l,"e",0,i,"f",0,e,"g",0,n])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},269638,a=>{let b=(0,a.i(475254).f)("circle-check-big",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);a.s(["f",0,b],269638)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)},871703,a=>{let b=(0,a.i(475254).f)("fingerprint-pattern",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]]);a.s(["f",0,b],871703)},37727,a=>{let b=(0,a.i(475254).f)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);a.s(["X",0,b],37727)},911347,237460,a=>{let b,c,d;var e=a.i(695331);a.s(["f",0,function(a,b={}){let{key:c="custom",methods:d,name:f="Custom Provider",retryDelay:g}=b;return({retryCount:h})=>(0,e.f)({key:c,methods:d,name:f,request:a.request.bind(a),retryCount:b.retryCount??h,retryDelay:g,type:"custom"})}],911347);var f=a.i(309682),g=a.i(110163),h=a.i(81039),i=a.i(89184),j=a.i(771921),k=a.i(843476),l=a.i(271645),m=a.i(197623),n=a.i(404904),o=a.i(615146),p=a.i(188072),q=a.i(508599),r=a.i(290382),s=a.i(355679),t=a.i(317842),u=a.i(456842),v=a.i(518139),w=a.i(997053),x=a.i(223606),y=a.i(427538),z=a.i(626730),A=a.i(272313),B=a.i(783222),C=a.i(433336),D=a.i(174080),E=a.i(394487),F=a.i(746725),G=a.i(992704),H=a.i(914189),I=a.i(488374),J=a.i(684653),K=a.i(835696),L=a.i(877891),M=a.i(952744),N=a.i(605083),O=a.i(157138),P=a.i(144279),Q=a.i(101852),R=a.i(255743),S=a.i(294316),T=a.i(249578),U=a.i(571616),V=a.i(83733),W=a.i(402155),X=a.i(919751),Y=a.i(233137),Z=a.i(341650),$=a.i(140407),_=a.i(65659),aa=a.i(544508),ab=a.i(813581),ac=a.i(652265),ad=a.i(397701),ae=a.i(700020),af=a.i(35889),ag=a.i(998348),ah=a.i(722678),ai=a.i(635307),aj=a.i(825720),ak=a.i(667310),al=Object.defineProperty,am=(a,b,c)=>{let d;return(d="symbol"!=typeof b?b+"":b)in a?al(a,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):a[d]=c,c},an=((b=an||{})[b.Open=0]="Open",b[b.Closed=1]="Closed",b),ao=((c=ao||{})[c.Pointer=0]="Pointer",c[c.Other=1]="Other",c),ap=((d=ap||{})[d.OpenMenu=0]="OpenMenu",d[d.CloseMenu=1]="CloseMenu",d[d.GoToItem=2]="GoToItem",d[d.Search=3]="Search",d[d.ClearSearch=4]="ClearSearch",d[d.RegisterItems=5]="RegisterItems",d[d.UnregisterItems=6]="UnregisterItems",d[d.SetButtonElement=7]="SetButtonElement",d[d.SetItemsElement=8]="SetItemsElement",d[d.SortItems=9]="SortItems",d[d.MarkButtonAsMoved=10]="MarkButtonAsMoved",d);function aq(a,b=a=>a){let c=null!==a.activeItemIndex?a.items[a.activeItemIndex]:null,d=(0,ac.T)(b(a.items.slice()),a=>a.dataRef.current.domRef.current),e=c?d.indexOf(c):null;return -1===e&&(e=null),{items:d,activeItemIndex:e}}let ar={1(a){if(1===a.menuState)return a;let b=a.buttonElement?ak.L.Tracked((0,ak.Q)(a.buttonElement)):a.buttonPositionState;return{...a,activeItemIndex:null,pendingFocus:{focus:_.b.Nothing},menuState:1,buttonPositionState:b}},0:(a,b)=>0===a.menuState?a:{...a,__demoMode:!1,pendingFocus:b.focus,menuState:0,buttonPositionState:ak.L.Idle},2:(a,b)=>{var c,d,e,f,g;if(1===a.menuState)return a;let h={...a,searchQuery:"",activationTrigger:null!=(c=b.trigger)?c:1,__demoMode:!1};if(b.focus===_.b.Nothing)return{...h,activeItemIndex:null};if(b.focus===_.b.Specific)return{...h,activeItemIndex:a.items.findIndex(a=>a.id===b.id)};if(b.focus===_.b.Previous){let c=a.activeItemIndex;if(null!==c){let f=a.items[c].dataRef.current.domRef,g=(0,_.j)(b,{resolveItems:()=>a.items,resolveActiveIndex:()=>a.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled});if(null!==g){let b=a.items[g].dataRef.current.domRef;if((null==(d=f.current)?void 0:d.previousElementSibling)===b.current||(null==(e=b.current)?void 0:e.previousElementSibling)===null)return{...h,activeItemIndex:g}}}}else if(b.focus===_.b.Next){let c=a.activeItemIndex;if(null!==c){let d=a.items[c].dataRef.current.domRef,e=(0,_.j)(b,{resolveItems:()=>a.items,resolveActiveIndex:()=>a.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled});if(null!==e){let b=a.items[e].dataRef.current.domRef;if((null==(f=d.current)?void 0:f.nextElementSibling)===b.current||(null==(g=b.current)?void 0:g.nextElementSibling)===null)return{...h,activeItemIndex:e}}}}let i=aq(a),j=(0,_.j)(b,{resolveItems:()=>i.items,resolveActiveIndex:()=>i.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled});return{...h,...i,activeItemIndex:j}},3:(a,b)=>{let c=+(""===a.searchQuery),d=a.searchQuery+b.value.toLowerCase(),e=(null!==a.activeItemIndex?a.items.slice(a.activeItemIndex+c).concat(a.items.slice(0,a.activeItemIndex+c)):a.items).find(a=>{var b;return(null==(b=a.dataRef.current.textValue)?void 0:b.startsWith(d))&&!a.dataRef.current.disabled}),f=e?a.items.indexOf(e):-1;return -1===f||f===a.activeItemIndex?{...a,searchQuery:d}:{...a,searchQuery:d,activeItemIndex:f,activationTrigger:1}},4:a=>""===a.searchQuery?a:{...a,searchQuery:"",searchActiveItemIndex:null},5:(a,b)=>{let c=a.items.concat(b.items.map(a=>a)),d=a.activeItemIndex;return a.pendingFocus.focus!==_.b.Nothing&&(d=(0,_.j)(a.pendingFocus,{resolveItems:()=>c,resolveActiveIndex:()=>a.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled})),{...a,items:c,activeItemIndex:d,pendingFocus:{focus:_.b.Nothing},pendingShouldSort:!0}},6:(a,b)=>{let c=a.items,d=[],e=new Set(b.items);for(let[a,b]of c.entries())if(e.has(b.id)&&(d.push(a),e.delete(b.id),0===e.size))break;if(d.length>0)for(let a of(c=c.slice(),d.reverse()))c.splice(a,1);return{...a,items:c,activationTrigger:1}},7:(a,b)=>a.buttonElement===b.element?a:{...a,buttonElement:b.element},8:(a,b)=>a.itemsElement===b.element?a:{...a,itemsElement:b.element},9:a=>a.pendingShouldSort?{...a,...aq(a),pendingShouldSort:!1}:a,10:a=>"Tracked"!==a.buttonPositionState.kind?a:{...a,buttonPositionState:ak.L.Moved}};class as extends aj.${constructor(a){super(a),am(this,"actions",{registerItem:(0,aj.W)(()=>{let a=[],b=new Set;return[(c,d)=>{b.has(d)||(b.add(d),a.push({id:c,dataRef:d}))},()=>(b.clear(),this.send({type:5,items:a.splice(0)}))]}),unregisterItem:(0,aj.W)(()=>{let a=[];return[b=>a.push(b),()=>this.send({type:6,items:a.splice(0)})]})}),am(this,"selectors",{activeDescendantId(a){var b;let c=a.activeItemIndex,d=a.items;return null===c||null==(b=d[c])?void 0:b.id},isActive(a,b){var c;let d=a.activeItemIndex,e=a.items;return null!==d&&(null==(c=e[d])?void 0:c.id)===b},shouldScrollIntoView(a,b){return!a.__demoMode&&0===a.menuState&&0!==a.activationTrigger&&this.isActive(a,b)},didButtonMove:a=>"Moved"===a.buttonPositionState.kind}),this.on(5,()=>{this.disposables.requestAnimationFrame(()=>{this.send({type:9})})});{let a=this.state.id,b=Z.l.get(null);this.disposables.add(b.on(Z.R.Push,c=>{b.selectors.isTop(c,a)||0!==this.state.menuState||this.send({type:1})})),this.on(0,()=>b.actions.push(a)),this.on(1,()=>b.actions.pop(a))}this.disposables.group(a=>{this.on(1,b=>{b.buttonElement&&(a.dispose(),a.add((0,ak.Y)(b.buttonElement,b.buttonPositionState,()=>{this.send({type:10})})))})})}static new({id:a,__demoMode:b=!1}){return new as({id:a,__demoMode:b,menuState:+!b,buttonElement:null,itemsElement:null,items:[],searchQuery:"",activeItemIndex:null,activationTrigger:1,pendingShouldSort:!1,pendingFocus:{focus:_.b.Nothing},buttonPositionState:ak.L.Idle})}reduce(a,b){return(0,ad.f)(b.type,ar,a,b)}}var at=a.i(526599);let au=(0,l.createContext)(null);function av(a){let b=(0,l.useContext)(au);if(null===b){let b=Error(`<${a} /> is missing a parent <Menu /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(b,aw),b}return b}function aw({id:a,__demoMode:b=!1}){let c=(0,l.useMemo)(()=>as.new({id:a,__demoMode:b}),[]);return(0,at.f)(()=>c.dispose()),c}let ax=l.Fragment,ay=ae.J.RenderStrategy|ae.J.Static,az=l.Fragment,aA=(0,ae.t)(function(a,b){let c=(0,l.useId)(),{__demoMode:d=!1,...e}=a,f=aw({id:c,__demoMode:d}),[g,h,i]=(0,$.f)(f,a=>[a.menuState,a.itemsElement,a.buttonElement]),j=(0,S.V)(b),k=Z.l.get(null),m=(0,$.f)(k,(0,l.useCallback)(a=>k.selectors.isTop(a,c),[k,c]));(0,M.f)(m,[i,h],(a,b)=>{var c;f.send({type:ap.CloseMenu}),(0,ac.d)(b,ac.m.Loose)||(a.preventDefault(),null==(c=f.state.buttonElement)||c.focus())});let n=(0,H.f)(()=>{f.send({type:ap.CloseMenu})}),o=(0,R.f)({open:g===an.Open,close:n}),p=(0,ae.n)();return l.default.createElement(X.j,null,l.default.createElement(au.Provider,{value:f},l.default.createElement(Y.z,{value:(0,ad.f)(g,{[an.Open]:Y.A.Open,[an.Closed]:Y.A.Closed})},p({ourProps:{ref:j},theirProps:e,slot:o,defaultTag:ax,name:"Menu"}))))}),aB=(0,ae.t)(function(a,b){let c=av("Menu.Button"),d=(0,l.useId)(),{id:e=`headlessui-menu-button-${d}`,disabled:f=!1,autoFocus:g=!1,...h}=a,i=(0,l.useRef)(null),j=(0,X.f)(),k=(0,S.V)(b,i,(0,X.$)(),(0,H.f)(a=>c.send({type:ap.SetButtonElement,element:a}))),m=(0,H.f)(a=>{switch(a.key){case ag.f.Space:case ag.f.Enter:case ag.f.ArrowDown:a.preventDefault(),a.stopPropagation(),c.send({type:ap.OpenMenu,focus:{focus:_.b.First}});break;case ag.f.ArrowUp:a.preventDefault(),a.stopPropagation(),c.send({type:ap.OpenMenu,focus:{focus:_.b.Last}})}}),n=(0,H.f)(a=>{a.key===ag.f.Space&&a.preventDefault()}),[o,p,q]=(0,$.f)(c,a=>[a.menuState,a.buttonElement,a.itemsElement]),r=o===an.Open;(0,O.f)(r,{trigger:p,action:(0,l.useCallback)(a=>{if(null!=p&&p.contains(a.target))return O.m.Ignore;let b=a.target.closest('[role="menuitem"]:not([data-disabled])');return ab.F(b)?O.m.Select(b):null!=q&&q.contains(a.target)?O.m.Ignore:O.m.Close},[p,q]),close:(0,l.useCallback)(()=>c.send({type:ap.CloseMenu}),[]),select:(0,l.useCallback)(a=>a.click(),[])});let s=(0,I.f)(a=>{var b;f||(o===an.Open?((0,D.flushSync)(()=>c.send({type:ap.CloseMenu})),null==(b=i.current)||b.focus({preventScroll:!0})):(a.preventDefault(),c.send({type:ap.OpenMenu,focus:{focus:_.b.Nothing},trigger:ao.Pointer})))}),{isFocusVisible:t,focusProps:u}=(0,B.f)({autoFocus:g}),{isHovered:v,hoverProps:w}=(0,C.f)({isDisabled:f}),{pressed:x,pressProps:y}=(0,E.f)({disabled:f}),z=(0,R.f)({open:o===an.Open,active:x||o===an.Open,disabled:f,hover:v,focus:t,autofocus:g}),A=(0,ae.w)(j(),{ref:k,id:e,type:(0,P.f)(a,i.current),"aria-haspopup":"menu","aria-controls":null==q?void 0:q.id,"aria-expanded":o===an.Open,disabled:f||void 0,autoFocus:g,onKeyDown:m,onKeyUp:n},s,u,w,y);return(0,ae.n)()({ourProps:A,theirProps:h,slot:z,defaultTag:"button",name:"Menu.Button"})}),aC=(0,ae.t)(function(a,b){let c=(0,l.useId)(),{id:d=`headlessui-menu-items-${c}`,anchor:e,portal:f=!1,modal:g=!0,transition:h=!1,...i}=a,j=(0,X.L)(e),k=av("Menu.Items"),[m,n]=(0,X.X)(j),o=(0,X.S)(),[p,q]=(0,l.useState)(null),r=(0,S.V)(b,j?m:null,(0,H.f)(a=>k.send({type:ap.SetItemsElement,element:a})),q),[s,t]=(0,$.f)(k,a=>[a.menuState,a.buttonElement]),u=(0,N.f)(t),v=(0,N.f)(p);j&&(f=!0);let w=(0,Y.N)(),[x,y]=(0,V.S)(h,p,null!==w?(w&Y.A.Open)===Y.A.Open:s===an.Open);(0,L.f)(x,t,()=>{k.send({type:ap.CloseMenu})});let z=(0,$.f)(k,a=>a.__demoMode),A=!z&&g&&s===an.Open;(0,Q.f)(A,v);let B=!z&&g&&s===an.Open;(0,J.f)(B,{allowed:(0,l.useCallback)(()=>[t,p],[t,p])});let C=!(0,$.f)(k,k.selectors.didButtonMove)&&x;(0,l.useEffect)(()=>{p&&s===an.Open&&((0,W.M)(p)||p.focus({preventScroll:!0}))},[s,p]),function(a,{container:b,accept:c,walk:d}){let e=(0,l.useRef)(c),f=(0,l.useRef)(d);(0,l.useEffect)(()=>{e.current=c,f.current=d},[c,d]),(0,K.f)(()=>{if(!b||!a)return;let c=(0,W.o)(b);if(!c)return;let d=e.current,g=f.current,h=Object.assign(a=>d(a),{acceptNode:d}),i=c.createTreeWalker(b,NodeFilter.SHOW_ELEMENT,h,!1);for(;i.nextNode();)g(i.currentNode)},[b,a,e,f])}(s===an.Open,{container:p,accept:a=>"menuitem"===a.getAttribute("role")?NodeFilter.FILTER_REJECT:a.hasAttribute("role")?NodeFilter.FILTER_SKIP:NodeFilter.FILTER_ACCEPT,walk(a){a.setAttribute("role","none")}});let E=(0,F.f)(),I=(0,H.f)(a=>{var b,c,d;switch(E.dispose(),a.key){case ag.f.Space:if(""!==k.state.searchQuery)return a.preventDefault(),a.stopPropagation(),k.send({type:ap.Search,value:a.key});case ag.f.Enter:if(a.preventDefault(),a.stopPropagation(),null!==k.state.activeItemIndex){let{dataRef:a}=k.state.items[k.state.activeItemIndex];null==(c=null==(b=a.current)?void 0:b.domRef.current)||c.click()}k.send({type:ap.CloseMenu}),(0,ac.W)(k.state.buttonElement);break;case ag.f.ArrowDown:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.Next});case ag.f.ArrowUp:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.Previous});case ag.f.Home:case ag.f.PageUp:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.First});case ag.f.End:case ag.f.PageDown:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.Last});case ag.f.Escape:a.preventDefault(),a.stopPropagation(),(0,D.flushSync)(()=>k.send({type:ap.CloseMenu})),null==(d=k.state.buttonElement)||d.focus({preventScroll:!0});break;case ag.f.Tab:a.preventDefault(),a.stopPropagation(),(0,D.flushSync)(()=>k.send({type:ap.CloseMenu})),(0,ac.e)(k.state.buttonElement,a.shiftKey?ac.b.Previous:ac.b.Next);break;default:1===a.key.length&&(k.send({type:ap.Search,value:a.key}),E.setTimeout(()=>k.send({type:ap.ClearSearch}),350))}}),M=(0,H.f)(a=>{a.key===ag.f.Space&&a.preventDefault()}),O=(0,R.f)({open:s===an.Open}),P=(0,ae.w)(j?o():{},{"aria-activedescendant":(0,$.f)(k,k.selectors.activeDescendantId),"aria-labelledby":(0,$.f)(k,a=>{var b;return null==(b=a.buttonElement)?void 0:b.id}),id:d,onKeyDown:I,onKeyUp:M,role:"menu",tabIndex:s===an.Open?0:void 0,ref:r,style:{...i.style,...n,"--button-width":(0,G.f)(x,t,!0).width},...(0,V.p)(y)}),T=(0,ae.n)();return l.default.createElement(ai.z,{enabled:!!f&&(a.static||x),ownerDocument:u},T({ourProps:P,theirProps:i,slot:O,defaultTag:"div",features:ay,visible:C,name:"Menu.Items"}))}),aD=(0,ae.t)(function(a,b){let c=(0,l.useId)(),{id:d=`headlessui-menu-item-${c}`,disabled:e=!1,...f}=a,g=av("Menu.Item"),h=(0,$.f)(g,a=>g.selectors.isActive(a,d)),i=(0,l.useRef)(null),j=(0,S.V)(b,i),k=(0,$.f)(g,a=>g.selectors.shouldScrollIntoView(a,d));(0,K.f)(()=>{if(k)return(0,aa.f)().requestAnimationFrame(()=>{var a,b;null==(b=null==(a=i.current)?void 0:a.scrollIntoView)||b.call(a,{block:"nearest"})})},[k,i]);let m=(0,T.f)(i),n=(0,l.useRef)({disabled:e,domRef:i,get textValue(){return m()}});(0,K.f)(()=>{n.current.disabled=e},[n,e]),(0,K.f)(()=>(g.actions.registerItem(d,n),()=>g.actions.unregisterItem(d)),[n,d]);let o=(0,H.f)(()=>{g.send({type:ap.CloseMenu})}),p=(0,H.f)(a=>{if(e)return a.preventDefault();g.send({type:ap.CloseMenu}),(0,ac.W)(g.state.buttonElement)}),q=(0,H.f)(()=>{if(e)return g.send({type:ap.GoToItem,focus:_.b.Nothing});g.send({type:ap.GoToItem,focus:_.b.Specific,id:d})}),r=(0,U.f)(),s=(0,H.f)(a=>r.update(a)),t=(0,H.f)(a=>{r.wasMoved(a)&&(e||h||g.send({type:ap.GoToItem,focus:_.b.Specific,id:d,trigger:ao.Pointer}))}),u=(0,H.f)(a=>{r.wasMoved(a)&&(e||h&&g.state.activationTrigger===ao.Pointer&&g.send({type:ap.GoToItem,focus:_.b.Nothing}))}),[v,w]=(0,ah.m)(),[x,y]=(0,af.s)(),z=(0,R.f)({active:h,focus:h,disabled:e,close:o}),A=(0,ae.n)();return l.default.createElement(w,null,l.default.createElement(y,null,A({ourProps:{id:d,ref:j,role:"menuitem",tabIndex:!0===e?void 0:-1,"aria-disabled":!0===e||void 0,"aria-labelledby":v,"aria-describedby":x,disabled:void 0,onClick:p,onFocus:q,onPointerEnter:s,onMouseEnter:s,onPointerMove:t,onMouseMove:t,onPointerLeave:u,onMouseLeave:u},theirProps:f,slot:z,defaultTag:az,name:"Menu.Item"})))}),aE=Object.assign(aA,{Button:aB,Items:aC,Item:aD,Section:(0,ae.t)(function(a,b){let[c,d]=(0,ah.m)(),e=(0,ae.n)();return l.default.createElement(d,null,e({ourProps:{ref:b,"aria-labelledby":c,role:"group"},theirProps:a,slot:{},defaultTag:"div",name:"Menu.Section"}))}),Heading:(0,ae.t)(function(a,b){let c=(0,l.useId)(),{id:d=`headlessui-menu-heading-${c}`,...e}=a,f=(0,ah.e)();(0,K.f)(()=>f.register(d),[d,f.register]);let g={id:d,ref:b,role:"presentation",...f.props};return(0,ae.n)()({ourProps:g,theirProps:e,slot:{},defaultTag:"header",name:"Menu.Heading"})}),Separator:(0,ae.t)(function(a,b){return(0,ae.n)()({ourProps:{ref:b,role:"separator"},theirProps:a,slot:{},defaultTag:"div",name:"Menu.Separator"})})});var aF=a.i(393794),aG=a.i(792688),aH=a.i(337625),aI=a.i(113494);let aJ=({balance:a,className:b,chain:c})=>(0,k.jsx)(A.B,{className:b,$state:void 0,children:(0,k.jsx)(aK,{balance:a,chain:c})}),aK=({balance:a,chain:b})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(aL,{children:[(0,k.jsx)(aN,{chainId:"object"==typeof b?b.id:"solana"}),(0,k.jsx)(s.V,{children:"object"==typeof b?b.name:(0,x.g)(b)})]}),(0,k.jsxs)(y.C,{isLoading:!1,isPulsing:!1,color:"gray",children:[(0,k.jsx)(aM,{children:(0,k.jsx)(v.f,{})}),a]})]}),aL=w.z.div`
  display: flex;
  align-items: center;
`,aM=w.z.div`
  height: 0.75rem;
  width: 0.75rem;
  margin-right: 0.2rem;
`,aN=(0,w.z)(z.N)`
  height: 1.25rem;
  width: 1.25rem;
  display: inline-block;
  margin-right: 0.5rem;
  border-radius: 4px;
`,aO=({options:a,onSelect:b,selected:c,className:d})=>(0,k.jsxs)(aE,{as:aP,children:[(0,k.jsxs)(aB,{as:aT,children:[(0,k.jsx)(aK,{balance:c.balance,chain:c.chain}),(0,k.jsx)(aS,{height:16})]}),(0,k.jsx)(aC,{as:aQ,className:d,children:a.map((a,c)=>(0,k.jsx)(aD,{as:aR,onClick:()=>b(c),children:(0,k.jsx)(aK,{balance:a.balance,chain:a.chain})},c))})]}),aP=w.z.div`
  width: 100%;
  position: relative;
`,aQ=w.z.div`
  width: 100%;
  margin-top: 0.5rem;
  position: absolute;
  background-color: var(--privy-color-background);
  border-radius: var(--privy-border-radius-md);
  overflow: hidden auto;
  box-shadow: var(--privy-shadow-popover);
  max-height: 11.75rem;

  && {
    border: solid 1px var(--privy-color-foreground-4);
  }

  z-index: 1;
`,aR=w.z.button`
  width: 100%;
  display: flex;
  justify-content: space-between;

  && {
    padding: 1rem;
  }

  :not(:last-child) {
    border-bottom: solid 1px var(--privy-color-foreground-4);
  }

  :hover {
    background: var(--privy-color-background-2);
  }
`,aS=(0,w.z)(aF.f)`
  height: 1rem;
  margin-left: 0.5rem;
`,aT=w.z.button`
  ${A.a}

  /* Push the chip all the way to the right */
  span {
    margin-left: auto;
  }

  ${aS} {
    transition: rotate 100ms ease-in;
  }

  &[aria-expanded='true'] {
    ${aS} {
      rotate: -180deg;
    }
  }
`;a.s(["B",0,({displayName:a,errorMessage:b,configuredFundingChain:c,formattedBalance:d,fundingAmount:e,fundingCurrency:f,fundingAmountInUsd:g,options:i,selectedOption:j,isPreparing:v,isSubmitting:w,addressToFund:y,fundingWalletAddress:z,onSubmit:A,onSelect:B,onAmountChange:C})=>{let D=(0,l.useRef)(null);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p.t,{}),(0,k.jsx)(n.R,{}),(0,k.jsx)(u.T,{children:"Transfer from another network"}),(0,k.jsxs)(t.S,{children:["You need more funds on the"," ","object"==typeof c?c.name:(0,x.g)(c)," ","network. Bridge from another blockchain network."]}),(0,k.jsxs)(aI.F,{style:{marginTop:"2rem"},children:[(0,k.jsxs)(aI.a,{onClick:()=>D.current?.focus(),children:[(0,k.jsx)(aI.e,{ref:D,value:e,onChange:a=>{let b=a.target.value;if(/^[0-9.]*$/.test(b)&&b.split(".").length-1<=1){let a=/\.$/.test(b)?".":"",c=Number(b.replace(/\.$/,"")||"0");if(Number.isNaN(c))return void C("0");C(c.toString()+a)}}}),(0,k.jsx)(aI.c,{children:f})]}),g&&(0,k.jsx)(aI.d,{children:g})]}),(0,k.jsxs)(q.a,{style:{marginTop:"1.5rem"},children:[(0,k.jsx)(s.L,{children:"From"}),(0,k.jsx)(s.L,{children:(0,h.f)(z)})]}),(0,k.jsx)(aO,{selected:{chain:j.chain,balance:j.isErc20Quote?(0,aG.f)({amount:j.erc20Balance??0n,decimals:6})+" USDC":(0,aH.b)(j.balance,j.chain.nativeCurrency.symbol,3,!0)},options:i.map(({chain:a,balance:b,isErc20Quote:c,erc20Balance:d})=>({chain:a,balance:c?(0,aG.f)({amount:d??0n,decimals:6})+" USDC":(0,aH.b)(b,a.nativeCurrency.symbol,3,!0)})),onSelect:B}),(0,k.jsxs)(q.a,{style:{marginTop:"1.5rem"},children:[(0,k.jsx)(s.L,{children:"To"}),(0,k.jsx)(s.L,{children:(0,h.f)(y)})]}),(0,k.jsx)(aJ,{chain:c,balance:d}),(0,k.jsx)(r.E,{style:{marginTop:"1rem"},children:b}),(0,k.jsxs)(m.b,{style:{marginTop:"1rem"},loading:w||v,disabled:v||w,onClick:A,children:["Confirm with ",a]}),(0,k.jsx)(n.a,{}),(0,k.jsx)(o.B,{})]})},"g",0,({chains:a,appId:b,address:c,rpcConfig:d})=>Promise.all(a.map(async a=>{let e=(0,f.f)({chain:a,transport:(0,g.f)((0,i.a)(a,d,b))}),k=await e.getBalance({address:c}).catch(()=>0n),l=null,m=h.c[a.id];if(m){let{balance:e}=await (0,j.g)({address:c,chain:a,rpcConfig:d,appId:b,erc20Address:m});l=e}return{balance:k,erc20Balance:l,erc20Address:m,chain:a}}))],237460)}]);})()