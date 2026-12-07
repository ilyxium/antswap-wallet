(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,518139,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"}))});a.s(["f",0,c])},427538,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(681401);let e=c.z.span`
  padding: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem; /* 150% */
  border-radius: var(--privy-border-radius-xs);
  display: flex;
  align-items: center;
  ${a=>{let b,d;"green"===a.$color&&(b="var(--privy-color-success-dark)",d="var(--privy-color-success-light)"),"red"===a.$color&&(b="var(--privy-color-error)",d="var(--privy-color-error-light)"),"gray"===a.$color&&(b="var(--privy-color-foreground-2)",d="var(--privy-color-background-2)");let e=c.q`
      from, to {
        background-color: ${d};
      }

      50% {
        background-color: rgba(${d}, 0.8);
      }
    `;return c.m`
      color: ${b};
      background-color: ${d};
      ${a.$isPulsing&&c.m`
        animation: ${e} 3s linear infinite;
      `};
    `}}

  ${d.L}
`;a.s(["C",0,({children:a,color:c,isLoading:d,isPulsing:f,...g})=>(0,b.jsx)(e,{$color:c,$isLoading:d,$isPulsing:f,...g,children:a})])},188072,a=>{var b=a.i(843476),c=a.i(683853),d=a.i(400212);a.s(["t",0,function({title:a}){let{currentScreen:e,navigateBack:f,navigate:g,data:h,setModalData:i}=(0,c.b)();return(0,b.jsx)(d.M,{title:a,backFn:"ManualTransferScreen"===e?f:e===h?.funding?.methodScreen?h.funding.comingFromSendTransactionScreen?()=>g("SendTransactionScreen"):void 0:h?.funding?.methodScreen?()=>{let a=h.funding;a.usingDefaultFundingMethod&&(a.usingDefaultFundingMethod=!1),i({funding:a,solanaFundingData:h?.solanaFundingData}),g(a.methodScreen)}:void 0})}])},213444,a=>{var b=a.i(843476),c=a.i(518139);a.s(["I",0,({icon:a,name:d})=>"string"==typeof a?(0,b.jsx)("img",{alt:`${d||"wallet"} logo`,src:a,style:{height:24,width:24,borderRadius:4}}):void 0===a?(0,b.jsx)(c.f,{style:{height:24,width:24}}):a?(0,b.jsx)(a,{style:{height:24,width:24}}):null])},282751,a=>{var b=a.i(843476),c=a.i(269638),d=a.i(871703);let e=(0,a.i(475254).f)("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]);var f=a.i(271645),g=a.i(997053),h=a.i(94300),i=a.i(353349),j=a.i(69309),k=a.i(932298),l=a.i(683853),m=a.i(917043),n=a.i(567964);let o=({passkeys:a,name:e,isLoading:f,errorReason:g,success:h,expanded:i,onLinkPasskey:j,onUnlinkPasskey:k,onExpand:l,onBack:m,onClose:o})=>h?(0,b.jsx)(n.S,{title:"Passkeys updated",icon:c.f,iconVariant:"success",primaryCta:{label:"Done",onClick:o},onClose:o,watermark:!0}):i?(0,b.jsx)(n.S,{icon:d.f,title:"Your passkeys",onBack:m,onClose:o,watermark:!0,children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}):(0,b.jsxs)(n.S,{icon:d.f,title:"Set up passkey verification",subtitle:"Verify with passkey",primaryCta:{label:"Add new passkey",onClick:j,loading:f},onClose:o,watermark:!0,helpText:g||void 0,children:[0===a.length?(0,b.jsx)(u,{}):(0,b.jsx)(p,{children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}),e?(0,b.jsxs)(q,{children:[(0,b.jsx)(r,{children:"New Passkey Name"}),(0,b.jsx)(s,{children:e})]}):null]}),p=g.z.div`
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
`;a.s(["DoubleIconWrapper",0,w,"LinkButton",0,y,"LinkPasskeyScreen",0,v,"LinkPasskeyView",0,o,"default",0,v],282751)},681401,a=>{var b=a.i(997053);let c=b.q`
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
`;a.s(["S",0,c])},353349,a=>{var b=a.i(843476),c=a.i(37727),d=a.i(643531),e=a.i(271645),f=a.i(997053);let g=f.z.div`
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
`;a.s(["T",0,g,"a",0,({children:a,variant:f="default",icon:g})=>{let j=()=>{switch(f){case"success":return"var(--privy-color-icon-success)";case"error":return"var(--privy-color-icon-error)";default:return"var(--privy-color-icon-muted)"}};return(0,b.jsxs)(i,{children:[(0,b.jsx)(h,{$variant:f,"data-variant":f,children:(()=>{if(g)return e.default.isValidElement(g)?e.default.cloneElement(g,{stroke:j(),strokeWidth:2}):g;switch(f){case"success":default:return(0,b.jsx)(d.f,{size:12,stroke:j(),strokeWidth:3});case"error":return(0,b.jsx)(c.X,{size:12,stroke:j(),strokeWidth:3})}})()}),a]})}])},114944,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(615146),e=a.i(400212),f=a.i(810977),g=a.i(188072),h=a.i(213444),i=a.i(427538),j=a.i(317842),k=a.i(683853),l=a.i(126849),m=a.i(932298),n=a.i(437889),o=a.i(646390),p=a.i(33750),q=a.i(997053),r=a.i(742173),s=a.i(233794),t=a.i(113494);let u=({provider:a,displayName:d,logo:e,connectOnly:f,connector:g})=>{let i,{navigate:j,setModalData:n}=(0,k.b)(),{connectWallet:o,walletConnectionStatus:q}=(0,m.u)(),t=(0,s.a)(),[u,y]=(0,c.useState)(!1),z="wallet_connect_v2"===g.connectorType?a:g.walletClientType,[A,B]=(0,c.useState)(!1);(0,c.useEffect)(()=>{A&&("connected"===q?.status||q?.connectError)&&(j(f?"ConnectOnlyStatusScreen":"ConnectionStatusScreen"),B(!1))},[A,q]);let C=(0,l.u)(a),D=window.matchMedia("(display-mode: standalone)").matches,E=(0,l.k)({connectorType:g.connectorType,walletClientType:z});i=E&&E.chainTypes.includes(g.chainType)?()=>{E.isInstalled||"solana"===g.chainType&&"isInstalled"in g&&g.isInstalled?(o(g,z),j(f?"ConnectOnlyStatusScreen":"ConnectionStatusScreen")):(0,l.l)({isMobile:p.isMobile,walletConfig:E})?(n(b=>({...b,externalConnectWallet:{...b?.externalConnectWallet,preSelectedWalletId:a,walletChainType:"solana"===g.chainType?"solana-only":"ethereum-only"}})),j(f?"ConnectOnlyLandingScreen":"AuthenticateWithWalletScreen")):p.isMobile?(n({installWalletModalData:{walletConfig:E,chainType:g.chainType,connectOnly:f}}),j("WalletInterstitialScreen")):(n({installWalletModalData:{walletConfig:E,chainType:g.chainType,connectOnly:f}}),j("InstallWalletScreen"))}:"coinbase_wallet"!==g.connectorType||"eoaOnly"!==g.coinbaseWalletConfig.preference?.options||!p.isMobile||D||(0,l.m)()?()=>{if(!(0,r.o)(window.navigator.userAgent)||event?.isTrusted){if("mobile_wallet_adapter"===g.walletClientType)return o(g,z),void B(!0);o(g,z),f?"wallet_connect_v2"===g.connectorType?(n(a=>({...a,externalConnectWallet:{...a?.externalConnectWallet,preSelectedWalletId:"wallet_connect_qr"}})),j("ConnectOnlyLandingScreen")):j("ConnectOnlyStatusScreen"):j("ConnectionStatusScreen")}}:()=>{window.location.href=`https://go.cb-w.com/dapp?cb_url=${encodeURI(window.location.href)}`};let F=d||C?.metadata?.shortName||C?.name||g.walletClientType;return(0,b.jsxs)(v,{onClick:()=>{u||(y(!0),setTimeout(()=>y(!1),2e3),i())},disabled:u,children:[(0,b.jsx)(h.I,{icon:e||C?.image_url?.md,name:F}),(0,b.jsx)("span",{children:F}),(0,b.jsxs)(x,{id:"chip-container",children:[t?.walletClientType===z&&t?.chainType===g.chainType?(0,b.jsx)(w,{color:"gray",children:"Recent"}):(0,b.jsx)("span",{id:"connect-text",children:"Connect"}),"solana"===g.chainType&&(0,b.jsx)(w,{color:"gray",children:"Solana"})]})]})},v=(0,q.z)(s.L)`
  /* Wallet name text color */
  > span {
    color: var(--privy-color-foreground);
  }

  /* Show "Connect" on hover */
  > #chip-container > #connect-text {
    font-weight: 500;
    color: var(--privy-color-accent);
    opacity: 0;
    transition: opacity 0.1s ease-out;
  }

  :hover > #chip-container > #connect-text {
    opacity: 1;
  }

  @media (max-width: 440px) {
    > #chip-container > #connect-text {
      display: none;
    }
  }
`,w=(0,q.z)(i.C)`
  margin-left: auto;
`,x=q.z.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-left: auto;
`,y=["coinbase_wallet","base_account"],z=["metamask","okx_wallet","rainbow","uniswap","bybit_wallet","ronin_wallet","haha_wallet","uniswap_extension","zerion","rabby_wallet","cryptocom","binance","kraken_wallet","robinhood_wallet"],A=["safe"],B=["phantom","backpack","solflare","jupiter","universal_profile"],C={component:()=>{let a,{connectors:h}=(0,m.u)(),{setModalData:i,data:p,navigate:q}=(0,k.b)(),r=(0,k.u)(),{wallets:t}=(0,n.u)(),v=h.filter(l.j).flatMap(a=>a.wallets),[w,x]=(0,c.useState)("default"),C="solana"===p?.funding?.chainType,E=!!p?.funding?.crossChainBridgingEnabled;a="ethereum"===p?.funding?.chainType?p.funding.erc20Address&&!p.funding.isUSDC?"ethereum-only":E&&!p.funding.chain.testnet?"ethereum-and-solana":"ethereum-only":E&&!p.funding?.isUSDC?"ethereum-and-solana":"solana-only";let F=t.filter(a=>"privy"!==a.walletClientType),G=F.map(a=>a.walletClientType),H=v.filter(a=>"privy"!==a.walletClientType),I=H.map(a=>a.walletClientType),J=[],K={...p.funding};K.usingDefaultFundingMethod&&(K.usingDefaultFundingMethod=!1);let L=({wallet:a,walletChainType:b})=>{i({...p,funding:{...K,connectedWallet:a,onContinueWithExternalWallet:()=>q(N({destChainType:C?"solana":"ethereum",sourceChainType:b}))},solanaFundingData:p?.solanaFundingData?{...p.solanaFundingData,sourceWalletData:{address:a.address,walletClientType:a.walletClientType}}:void 0}),q("FundingAmountEditScreen")};"solana-only"!==a&&J.push(...F.map((a,c)=>(0,b.jsx)(D,{onClick:()=>L({wallet:a,walletChainType:"ethereum"}),icon:a.meta.icon,name:a.meta.name,chainType:a.type},c))),"ethereum-only"!==a&&J.push(...H.map((a,c)=>(0,b.jsx)(D,{onClick:()=>L({wallet:a,walletChainType:"solana"}),icon:a.meta.icon,name:a.meta.name,chainType:a.type},c))),J.push(...(({walletList:a,walletChainType:c,connectors:d,connectOnly:e,ignore:f,walletConnectEnabled:g,forceWallet:h})=>{let i=[],j=[],k=[],l=d.filter(a=>"ethereum-only"===c?"ethereum"===a.chainType:"solana-only"!==c||"solana"===a.chainType),m=l.find(a=>"wallet_connect_v2"===a.connectorType);for(let[d,n]of(h?[h.wallet]:a).entries()){if("detected_ethereum_wallets"===n)for(let[a,c]of l.filter(({chainType:a,connectorType:b,walletClientType:c})=>"solana"!==a&&("uniswap_wallet_extension"===c||"uniswap_extension"===c?!f.includes("uniswap"):"crypto.com_wallet_extension"===c||"crypto.com_onchain"===c?!f.includes("cryptocom"):"injected"===b&&!f.includes(c))).entries()){let{walletClientType:f,walletBranding:g,chainType:h}=c;("unknown"===f?j:i).push((0,b.jsx)(u,{connectOnly:e,provider:f,logo:g.icon,displayName:g.name,connector:c},`${d}-${n}-${f}-${h}-${a}`))}if("detected_solana_wallets"===n)for(let[a,g]of l.filter(({chainType:a,walletClientType:b})=>{if("solana"===a)return"ethereum-only"!==c&&!f.includes(b)}).entries()){let{walletClientType:c,walletBranding:f,chainType:h}=g;("unknown"===c?j:i).push((0,b.jsx)(u,{connectOnly:e,provider:c,logo:f.icon,displayName:f.name,connector:g},`${d}-${n}-${c}-${h}-${a}`))}if(B.includes(n)){let a=l.find(a=>"injected"===a.connectorType&&a.walletClientType===n||a.connectorType===n);if(a&&i.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:a},`${d}-${n}`)),"solana-only"===c||"ethereum-and-solana"===c){let a=l.find(({chainType:a,walletClientType:b})=>"solana"===a&&b===n);a&&i.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:a},`${n}-solana`))}}else if(z.includes(n)){let a=l.find(a=>"uniswap"===n?"uniswap_wallet_extension"===a.walletClientType||"uniswap_extension"===a.walletClientType:"cryptocom"===n?"crypto.com_wallet_extension"===a.walletClientType||"crypto.com_onchain"===a.walletClientType:"injected"===a.connectorType&&a.walletClientType===n);if(g&&!a&&(a=m),a&&i.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:a,logo:"injected"===a.connectorType?a.walletBranding.icon:void 0,displayName:"injected"===a.connectorType?a.walletBranding.name:void 0},`${d}-${n}`)),"solana-only"===c||"ethereum-and-solana"===c){let a=l.find(({chainType:a,walletClientType:b})=>"solana"===a&&b===n);a&&i.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:a},`${n}-solana`))}}else if(y.includes(n)){let a=l.find(({connectorType:a})=>a===n);a&&i.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:a,displayName:a.walletBranding.name,logo:a.walletBranding.icon},`${d}-${n}`))}else if(A.includes(n))m&&k.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:m},`${d}-${n}`));else if("wallet_connect"===n)m&&k.push((0,b.jsx)(u,{connectOnly:e,provider:n,connector:m,logo:m.walletBranding.icon,displayName:"WalletConnect"},`${d}-${n}`));else if(n===h?.wallet){let c="ethereum"===h.chainType&&a.includes("detected_ethereum_wallets"),f="solana"===h.chainType&&a.includes("detected_solana_wallets");if(c||f){let a=l.find(({walletClientType:a})=>a===n);a&&i.push((0,b.jsx)(u,{connectOnly:e,provider:n,displayName:a.walletBranding?.name,logo:a.walletBranding?.icon,connector:a},`${d}-${n}`))}}}return[...j,...i,...k]})({walletList:r.appearance.walletList.filter(a=>!F.some(b=>b.walletClientType===a)&&!H.some(b=>b.walletClientType===a)),walletChainType:a,connectors:h,connectOnly:!0,ignore:[...r.appearance.walletList,...G,...I],walletConnectEnabled:r.externalWallets.walletConnect.enabled}));let M=(0,b.jsx)(o.W,{text:"More wallets",onClick:()=>x("overflow")}),N=({sourceChainType:a,destChainType:b})=>"ethereum"===a&&"solana"===b?"AwaitingEvmToSolBridgingScreen":"ethereum"===a&&"ethereum"===b?"AwaitingExternalEthereumTransferScreen":"solana"===a&&"ethereum"===b?"AwaitingSolToEvmBridgingScreen":K.externalSolanaFundingScreen;return(0,c.useEffect)(()=>{i({...p,externalConnectWallet:{onCompleteNavigateTo:({address:a,walletClientType:b,walletChainType:c})=>{let d=c??"ethereum",e="ethereum"===d?F.find(c=>c.address===a&&c.walletClientType===b):H.find(c=>c.address===a&&c.walletClientType===b);return i({...p,funding:{...K,connectedWallet:e,onContinueWithExternalWallet:()=>{q(N({destChainType:C?"solana":"ethereum",sourceChainType:d}))}},solanaFundingData:p?.solanaFundingData?{...p.solanaFundingData,sourceWalletData:{address:a||"",walletClientType:b||""}}:void 0}),"FundingAmountEditScreen"}}})},[]),(0,b.jsxs)(b.Fragment,"overflow"===w?{children:[(0,b.jsx)(e.M,{backFn:()=>x("default")},"header"),(0,b.jsxs)(s.c,{children:[(0,b.jsx)(j.S,{style:{color:"var(--privy-color-foreground-3)",textAlign:"left"},children:"More wallets"}),J]}),(0,b.jsx)(d.B,{})]}:{children:[(0,b.jsx)(g.t,{}),(0,b.jsx)(f.C,{title:"Transfer from wallet",description:"Connect a wallet to deposit funds or send funds manually to your wallet address."}),(0,b.jsxs)(s.c,{children:[J.length>4?J.slice(0,3):J,J.length>4&&M]}),(0,b.jsx)(d.B,{})]})}},D=({onClick:a,icon:c,name:d,chainType:e})=>(0,b.jsxs)(s.L,{onClick:a,children:[(0,b.jsx)(t.I,{style:{width:20},children:(0,b.jsx)(h.I,{icon:c,name:d})}),d,(0,b.jsx)(i.C,{color:"gray",style:{marginLeft:"auto"},children:"Connected"}),"solana"===e&&(0,b.jsx)(i.C,{color:"gray",children:"Solana"})]});a.s(["TransferFromWalletScreen",0,C,"default",0,C])},646390,a=>{var b=a.i(843476),c=a.i(252754),d=a.i(233794);a.s(["W",0,({onClick:a,text:e})=>(0,b.jsxs)(d.L,{onClick:a,children:[(0,b.jsx)(d.b,{children:(0,b.jsx)(c.f,{})}),(0,b.jsx)(d.G,{children:e})]})])},113494,a=>{var b=a.i(997053),c=a.i(197623),d=a.i(282751);let e=b.z.div`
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
`;a.s(["F",0,g,"I",0,f,"a",0,h,"b",0,j,"c",0,k,"d",0,l,"e",0,i,"f",0,e,"g",0,n])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},269638,a=>{let b=(0,a.i(475254).f)("circle-check-big",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);a.s(["f",0,b],269638)},871703,a=>{let b=(0,a.i(475254).f)("fingerprint-pattern",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]]);a.s(["f",0,b],871703)},252754,a=>{let b=(0,a.i(475254).f)("wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);a.s(["f",0,b],252754)},37727,a=>{let b=(0,a.i(475254).f)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);a.s(["X",0,b],37727)}]);})()