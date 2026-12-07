(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,952573,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053);let g=f.z.button`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: 0.5rem;

  && {
    color: var(--privy-color-foreground);
    font-weight: 500;
  }

  svg {
    width: 0.875rem;
    height: 0.875rem;
  }
`,h=f.z.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: var(--privy-color-foreground-2);
`,i=(0,f.z)(c.f)`
  color: var(--privy-color-icon-success);
  flex-shrink: 0;
`,j=(0,f.z)(d.f)`
  color: var(--privy-color-icon-muted);
  flex-shrink: 0;
`;a.s(["C",0,function({children:a,iconOnly:c,value:d,hideCopyIcon:f,onCopy:k,iconSize:l=14,...m}){let[n,o]=(0,e.useState)(!1);return(0,b.jsxs)(g,{...m,onClick:()=>{navigator.clipboard.writeText(d||("string"==typeof a?a:"")).then(()=>k?.()).catch(console.error),o(!0),setTimeout(()=>o(!1),1500)},children:[a," ",n?(0,b.jsxs)(h,{children:[(0,b.jsx)(i,{size:l})," ",!c&&"Copied"]}):!f&&(0,b.jsx)(j,{size:l})]})},"a",0,({value:a,includeChildren:c,children:d,...f})=>{let[k,l]=(0,e.useState)(!1),m=()=>{navigator.clipboard.writeText(a).catch(console.error),l(!0),setTimeout(()=>l(!1),1500)};return(0,b.jsxs)(b.Fragment,{children:[c?(0,b.jsx)(g,{...f,onClick:m,children:d}):(0,b.jsx)(b.Fragment,{children:d}),(0,b.jsx)(g,{...f,onClick:m,children:k?(0,b.jsx)(h,{children:(0,b.jsx)(i,{})}):(0,b.jsx)(j,{})})]})}])},396758,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(81039),e=a.i(377496),f=a.i(683853),g=a.i(33750),h=a.i(997053),i=a.i(952573),j=a.i(437003),k=a.i(567964),l=a.i(373884),m=a.i(881262);let n=(0,a.i(475254).f)("user-check",[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]);var o=a.i(643531),p=a.i(510912),q=a.i(439715);let r=({data:a,onClose:c})=>(0,b.jsx)(k.S,{showClose:!0,onClose:c,title:"Initiate bank transfer",subtitle:"Use the details below to complete a bank transfer from your bank.",primaryCta:{label:"Done",onClick:c},watermark:!1,footerText:"Exchange rates and fees are set when you authorize and determine the amount you receive. You'll see the applicable rates and fees for your transaction separately",children:(0,b.jsx)(s,{children:(j.D[a.deposit_instructions.asset]||[]).map(([c,d],e)=>{let f=a.deposit_instructions[c];if(!f||Array.isArray(f))return null;let h="asset"===c?f.toUpperCase():f,j=h.length>100?`${h.slice(0,9)}...${h.slice(-9)}`:h;return(0,b.jsxs)(t,{children:[(0,b.jsx)(u,{children:d}),(0,b.jsx)(i.a,{value:h,includeChildren:g.isMobile,children:(0,b.jsx)(v,{children:j})})]},e)})})}),s=h.z.ol`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-mdlg);
  border-style: solid;
  display: flex;
  flex-direction: column;

  && {
    padding: 0 1rem;
  }
`,t=h.z.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;

  &:not(:first-of-type) {
    border-top: 1px solid var(--privy-color-border-default);
  }

  & > {
    :nth-child(1) {
      flex-basis: 30%;
    }

    :nth-child(2) {
      flex-basis: 60%;
    }
  }
`,u=h.z.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-variant-numeric: lining-nums proportional-nums;
  font-feature-settings: 'calt' off;

  /* text-xs/font-regular */
  font-size: 0.75rem;
  font-style: normal;
  font-weight: 400;
  line-height: 1.125rem; /* 150% */

  text-align: left;
  flex-shrink: 0;
`,v=h.z.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;

  /* text-sm/font-medium */
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.375rem; /* 157.143% */

  text-align: right;
  word-break: break-all;
`,w=({onClose:a})=>(0,b.jsx)(k.S,{showClose:!0,onClose:a,icon:l.f,iconVariant:"error",title:"Something went wrong",subtitle:"We couldn't complete account setup. This isn't caused by anything you did.",primaryCta:{label:"Close",onClick:a},watermark:!0}),x=({onClose:a,reason:c})=>{let d=c?c.charAt(0).toLowerCase()+c.slice(1):void 0;return(0,b.jsx)(k.S,{showClose:!0,onClose:a,icon:l.f,iconVariant:"error",title:"Identity verification failed",subtitle:d?`We can't complete identity verification because ${d}. Please try again or contact support for assistance.`:"We couldn't verify your identity. Please try again or contact support for assistance.",primaryCta:{label:"Close",onClick:a},watermark:!0})},y=({onClose:a,email:c})=>(0,b.jsx)(k.S,{showClose:!0,onClose:a,icon:m.f,title:"Identity verification in progress",subtitle:"We're waiting for Persona to approve your identity verification. This usually takes a few minutes, but may take up to 24 hours.",primaryCta:{label:"Done",onClick:a},watermark:!0,children:(0,b.jsxs)(p.I,{theme:"light",children:["You'll receive an email at ",c," once approved with instructions for completing your deposit."]})}),z=({onClose:a,onAcceptTerms:c,isLoading:d})=>(0,b.jsx)(k.S,{showClose:!0,onClose:a,icon:n,title:"Verify your identity to continue",subtitle:"Finish verification with Persona — it takes just a few minutes and requires a government ID.",helpText:(0,b.jsxs)(b.Fragment,{children:['This app uses Bridge to securely connect accounts and move funds. By clicking "Accept," you agree to Bridge\'s'," ",(0,b.jsx)("a",{href:"https://www.bridge.xyz/legal",target:"_blank",rel:"noopener noreferrer",children:"Terms of Service"})," ","and"," ",(0,b.jsx)("a",{href:"https://www.bridge.xyz/legal/row-privacy-policy/bridge-building-limited",target:"_blank",rel:"noopener noreferrer",children:"Privacy Policy"}),"."]}),primaryCta:{label:"Accept and continue",onClick:c,loading:d},watermark:!0}),A=({onClose:a})=>(0,b.jsx)(k.S,{showClose:!0,onClose:a,icon:o.f,iconVariant:"success",title:"Identity verified successfully",subtitle:"We've successfully verified your identity. Now initiate a bank transfer to view instructions.",primaryCta:{label:"Initiate bank transfer",onClick:()=>{},loading:!0},watermark:!0}),B=({opts:a,onClose:c,onBack:d,onEditSourceAsset:e,onSelectAmount:f,isLoading:g})=>(0,b.jsxs)(k.S,{showClose:!0,onClose:c,showBack:!!d,onBack:d,headerTitle:`Buy ${a.destination.asset.toLocaleUpperCase()}`,primaryCta:{label:"Continue",onClick:f,loading:g},watermark:!0,children:[(0,b.jsx)(q.A,{currency:a.source.selectedAsset,inputMode:"decimal",autoFocus:!0}),(0,b.jsx)(q.C,{selectedAsset:a.source.selectedAsset,onEditSourceAsset:e})]}),C=({onClose:a,onBack:c,onAcceptTerms:d,onSelectAmount:e,onSelectSource:f,onEditSourceAsset:g,opts:h,state:i,email:j,isLoading:k})=>"select-amount"===i.status?(0,b.jsx)(B,{onClose:a,onBack:c,onSelectAmount:e,onEditSourceAsset:g,opts:h,isLoading:k}):"select-source-asset"===i.status?(0,b.jsx)(q.S,{onSelectSource:f,opts:h,isLoading:k}):"kyc-prompt"===i.status?(0,b.jsx)(z,{onClose:a,onAcceptTerms:d,opts:h,isLoading:k}):"kyc-incomplete"===i.status?(0,b.jsx)(y,{onClose:a,email:j}):"kyc-success"===i.status?(0,b.jsx)(A,{onClose:a}):"kyc-error"===i.status?(0,b.jsx)(x,{onClose:a,reason:i.reason}):"account-details"===i.status?(0,b.jsx)(r,{onClose:a,data:i.data}):"create-customer-error"===i.status||"get-customer-error"===i.status?(0,b.jsx)(w,{onClose:a}):null,D={component:()=>{let{user:a}=(0,f.a)(),g=(0,f.b)().data;if(!g?.FundWithBankDepositScreen)throw Error("Missing data");let{onSuccess:h,onFailure:i,onBack:j,opts:k,createOrUpdateCustomer:l,getCustomer:m,getOrCreateVirtualAccount:n}=g.FundWithBankDepositScreen,[o,p]=(0,c.useState)(k),[q,r]=(0,c.useState)({status:"select-amount"}),[s,t]=(0,c.useState)(null),[u,v]=(0,c.useState)(!1),w=(0,c.useRef)(null),x=(0,c.useCallback)(async()=>{let a;v(!0),t(null);try{a=await m({kycRedirectUrl:window.location.origin})}catch(a){if(!a||"object"!=typeof a||!("status"in a)||404!==a.status)return r({status:"get-customer-error"}),t(a),void v(!1)}if(!a)try{a=await l({hasAcceptedTerms:!1,kycRedirectUrl:window.location.origin})}catch(a){return r({status:"create-customer-error"}),t(a),void v(!1)}if(!a)return r({status:"create-customer-error"}),t(Error("Unable to create customer")),void v(!1);if("not_started"===a.status&&a.kyc_url)return r({status:"kyc-prompt",kycUrl:a.kyc_url}),void v(!1);if("not_started"===a.status)return r({status:"get-customer-error"}),t(Error("Unexpected user state")),void v(!1);if("rejected"===a.status)return r({status:"kyc-error",reason:a.rejection_reasons?.[0]?.reason}),t(Error("User KYC rejected.")),void v(!1);if("incomplete"===a.status)return r({status:"kyc-incomplete"}),void v(!1);if("active"!==a.status)return r({status:"get-customer-error"}),t(Error("Unexpected user state")),void v(!1);a.status;try{let a=await n({destination:o.destination,provider:o.provider,source:{asset:o.source.selectedAsset}});r({status:"account-details",data:a})}catch(a){return r({status:"create-customer-error"}),t(a),void v(!1)}},[o]),y=(0,c.useCallback)(async()=>{if(t(null),v(!0),"kyc-prompt"!==q.status)return t(Error("Unexpected state")),void v(!1);let a=(0,e.f)({location:q.kycUrl});try{await l({hasAcceptedTerms:!0})}catch(b){return a&&!a.closed&&a.close(),r({status:"create-customer-error"}),t(b),void v(!1)}if(!a)return t(Error("Unable to begin kyc flow.")),v(!1),void r({status:"create-customer-error"});w.current=new AbortController;let b=await (async(a,b)=>{let c=await (0,d.p)({operation:async()=>({done:(a=>{try{return a.location.origin}catch{return}})(a)===window.location.origin,closed:a.closed}),until:({done:a,closed:b})=>a||b,delay:0,interval:500,attempts:360,signal:b});return"aborted"===c.status?(a.close(),{status:"aborted"}):"max_attempts"===c.status?{status:"timeout"}:c.result.done?(a.close(),{status:"redirected"}):{status:"closed"}})(a,w.current.signal);if("aborted"===b.status)return;if("closed"===b.status)return void v(!1);b.status;let c=await (0,d.p)({operation:()=>m({}),until:a=>"active"===a.status||"rejected"===a.status,delay:0,interval:2e3,attempts:60,signal:w.current.signal});if("aborted"!==c.status){if("max_attempts"===c.status)return r({status:"kyc-incomplete"}),void v(!1);if(c.status,"rejected"===c.result.status)return r({status:"kyc-error",reason:c.result.rejection_reasons?.[0]?.reason}),t(Error("User KYC rejected.")),void v(!1);if("active"!==c.result.status)return r({status:"kyc-incomplete"}),void v(!1);a.closed||a.close(),c.result.status;try{r({status:"kyc-success"});let a=await n({destination:o.destination,provider:o.provider,source:{asset:o.source.selectedAsset}});r({status:"account-details",data:a})}catch(a){r({status:"create-customer-error"}),t(a)}finally{v(!1)}}},[r,t,v,l,n,q,o,w]),z=(0,c.useCallback)(a=>{r({status:"select-amount"}),p({...o,source:{...o.source,selectedAsset:a}})},[r,p]),A=(0,c.useCallback)(()=>{r({status:"select-source-asset"})},[r]);return(0,b.jsx)(C,{onClose:(0,c.useCallback)(async()=>{w.current?.abort(),o.showBackButton&&("select-amount"===q.status||"select-source-asset"===q.status)?i(Error("User cancelled funding")):s?i(s):await h()},[s,w,i,h,o.showBackButton,q.status]),onBack:j,opts:o,state:q,isLoading:u,email:a.email.address,onAcceptTerms:y,onSelectAmount:x,onSelectSource:z,onEditSourceAsset:A})}};a.s(["FundWithBankDepositScreen",0,D,"default",0,D],396758)},510912,a=>{var b=a.i(843476),c=a.i(271645);let d=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"}))});var e=a.i(997053);let f=e.z.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-info-bg);
  border: 1px solid var(--privy-color-border-info);
  align-items: flex-start;
  padding: 0.75rem;
  border-radius: 0.5rem;
  overflow: clip;
  width: 100%;
`,g=e.z.div`
  color: ${a=>"dark"===a.$theme?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  flex: 1;
  text-align: left;

  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  font-feature-settings:
    'calt' 0,
    'kern' 0;
`;a.s(["I",0,({children:a,theme:c,className:e})=>(0,b.jsxs)(f,{$theme:c,className:e,children:[(0,b.jsx)(d,{width:"16px",height:"16px",color:"var(--privy-color-foreground-2)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(g,{$theme:c,children:a})]})],510912)},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},439715,a=>{var b=a.i(843476),c=a.i(664659),d=a.i(271645),e=a.i(997053),f=a.i(437003),g=a.i(556568),h=a.i(567964);let i=e.z.span`
  position: relative;
  background-color: var(--privy-color-background);
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  font-kerning: none;
  font-feature-settings: 'calt' off;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  cursor: pointer;

  && {
    color: var(--privy-color-foreground);
    font-size: ${({$size:a})=>"small"===a?"2.25rem":"compact"===a?"3rem":"3.75rem"};
    font-style: normal;
    font-weight: 600;
    line-height: 5.375rem;
  }
`,j=e.z.input`
  appearance: none;
  align-self: flex-start;
  min-width: 1ch;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: inherit;
  letter-spacing: inherit;
  text-align: left;
  caret-color: currentcolor;

  &:focus {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }
`,k=e.z.span`
  position: absolute;
  visibility: hidden;
  white-space: pre;
  pointer-events: none;
`,l=e.z.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;
  font-size: ${({$size:a})=>"small"===a?"0.75rem":"compact"===a?"0.875rem":"1rem"};
  font-style: normal;
  font-weight: 600;
  line-height: 1.5rem;
  margin-top: 0.75rem;
`,m=e.z.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: auto;
  gap: 0.5rem;
  border: 1px solid var(--privy-color-border-default);
  border-radius: var(--privy-border-radius-full);

  && {
    margin: auto;
    padding: 0.5rem 1rem;
  }
`,n=e.z.div`
  svg {
    width: 1rem;
    height: 1rem;
    border-radius: var(--privy-border-radius-full);
    overflow: hidden;
    border: solid 0.1px var(--privy-color-border-default);
  }
`,o=e.z.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.375rem;
`,p=e.z.div`
  color: var(--privy-color-foreground);

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`,q=e.z.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  max-height: 20.875rem;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,r=e.z.button`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-mdlg);
  border-style: solid;
  display: flex;

  && {
    padding: 0.75rem 1rem;
  }
`,s=e.z.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
`,t=e.z.div`
  svg {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: var(--privy-border-radius-full);
    overflow: hidden;
    border: solid 0.1px var(--privy-color-border-default);
  }
`,u=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
`,v=e.z.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.25rem;
`,w=e.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
`;a.s(["A",0,({currency:a="usd",value:c,onChange:e,inputMode:h="decimal",autoFocus:m})=>{let[n,o]=(0,d.useState)("0"),[p,q]=(0,d.useState)(null),r=(0,d.useRef)(null),s=(0,d.useRef)(null),t=c??n,u=f.S[a]?.symbol??"$",v=t.length>9?"small":t.length>6?"compact":"default";(0,d.useLayoutEffect)(()=>{let a=s.current?.offsetWidth;q(a?Math.ceil(a)+2:null)},[v,t]);let w=(0,d.useCallback)(a=>{let b=(0,g.s)(a.target.value)||"0";e?e(b):o(b)},[e]),x=(0,d.useCallback)(a=>{!(["Delete","Backspace","Tab","Escape","Enter",".","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(a.key)||(a.ctrlKey||a.metaKey)&&["a","c","v","x"].includes(a.key.toLowerCase()))&&(a.key>="0"&&a.key<="9"||a.preventDefault())},[]);return(0,b.jsxs)(i,{$size:v,onClick:()=>r.current?.focus(),children:[(0,b.jsx)(l,{$size:v,children:u}),(0,b.jsx)(j,{ref:r,type:"text",inputMode:h,value:t,onChange:w,onKeyDown:x,autoFocus:m,placeholder:"0","aria-label":"Amount",style:p?{width:`${p}px`}:void 0}),(0,b.jsx)(k,{ref:s,"aria-hidden":"true",children:t}),(0,b.jsx)(l,{$size:v,style:{opacity:0},children:u})]})},"C",0,({selectedAsset:a,onEditSourceAsset:d})=>{let{icon:e}=f.S[a];return(0,b.jsxs)(m,{onClick:d,children:[(0,b.jsx)(n,{children:e}),(0,b.jsx)(o,{children:a.toLocaleUpperCase()}),(0,b.jsx)(p,{children:(0,b.jsx)(c.f,{})})]})},"S",0,({opts:a,isLoading:c,onSelectSource:d})=>(0,b.jsx)(h.S,{showClose:!1,showBack:!0,onBack:()=>d(a.source.selectedAsset),title:"Select currency",children:(0,b.jsx)(q,{children:a.source.assets.map(a=>{let{icon:e,name:g}=f.S[a];return(0,b.jsx)(r,{onClick:()=>d(a),disabled:c,children:(0,b.jsxs)(s,{children:[(0,b.jsx)(t,{children:e}),(0,b.jsxs)(u,{children:[(0,b.jsx)(v,{children:g}),(0,b.jsx)(w,{children:a.toLocaleUpperCase()})]})]})},a)})})})])},556568,a=>{a.s(["s",0,(a,b)=>{let[c="",...d]=a.replace(/[^\d.]/g,"").split("."),e=c.replace(/^0+(?=\d)/,"");return 0===d.length||0===b?e:`${e||"0"}.${d.join("").slice(0,b)}`}])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},664659,a=>{let b=(0,a.i(475254).f)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);a.s(["f",0,b],664659)},798031,a=>{let b=(0,a.i(475254).f)("circle-x",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);a.s(["f",0,b])},373884,a=>{var b=a.i(798031);a.s(["f",()=>b.f])},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)},881262,a=>{let b=(0,a.i(475254).f)("hourglass",[["path",{d:"M5 22h14",key:"ehvnwv"}],["path",{d:"M5 2h14",key:"pdyrp9"}],["path",{d:"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",key:"1d314k"}],["path",{d:"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2",key:"1vvvr6"}]]);a.s(["f",0,b],881262)}]);})()