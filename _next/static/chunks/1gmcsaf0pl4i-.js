(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,530448,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"}))});a.s(["f",0,c])},466971,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(126849),h=a.i(197623);let i=f.z.span`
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
`;a.s(["A",0,({address:a,showCopyIcon:f,url:l,className:m})=>{let[n,o]=(0,e.useState)(!1);function p(b){b.stopPropagation(),navigator.clipboard.writeText(a).then(()=>o(!0)).catch(console.error)}return(0,e.useEffect)(()=>{if(n){let a=setTimeout(()=>o(!1),3e3);return()=>clearTimeout(a)}},[n]),(0,b.jsxs)(i,l?{children:[(0,b.jsx)(k,{title:a,className:m,href:`${l}/address/${a}`,target:"_blank",children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:16})]}:{children:["Copy",(0,b.jsx)(d.f,{size:16})]})})]}:{children:[(0,b.jsx)(j,{title:a,className:m,children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem",fontSize:"14px"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:14})]}:{children:["Copy",(0,b.jsx)(d.f,{size:14})]})})]})}])},323428,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(57716),f=a.i(98341),g=a.i(202661),h=a.i(683853),i=a.i(932298),j=a.i(567964);let k=({address:a,hideWalletAddress:c,accessToken:d,appConfigTheme:e,onClose:h,exportButtonProps:i,onBack:k})=>(0,b.jsx)(j.S,{title:"Export wallet",subtitle:(0,b.jsxs)(b.Fragment,{children:["Copy either your private key or seed phrase to export your wallet."," ",(0,b.jsx)("a",{href:"https://docs.privy.io/recipes/account-export-transfer",target:"blank",rel:"noopener noreferrer",children:"Learn more"})]}),onClose:h,onBack:k,showBack:!!k,watermark:!0,children:(0,b.jsxs)(l,{children:[(0,b.jsx)(f.W,{theme:e,children:"Never share your private key or seed phrase with anyone."}),!c&&(0,b.jsx)(g.W,{title:"Your wallet",address:a,showCopyButton:!0}),(0,b.jsx)("div",{style:{width:"100%"},children:d&&i&&(0,b.jsx)(n,{accessToken:d,dimensions:{height:"44px"},...i})})]})}),l=d.z.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  text-align: left;
`;function m({chainType:a,imported:b,isUnifiedWallet:c}){return!b&&(c?"ethereum"===a||"bitcoin-taproot"===a||"pearl"===a:"ethereum"===a)}function n(a){let[d,e]=(0,c.useState)(a.dimensions.width),[f,g]=(0,c.useState)(!1),[h,i]=(0,c.useState)(void 0),j=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(j.current&&void 0===d){let{width:a}=j.current.getBoundingClientRect();e(a)}let a=getComputedStyle(document.documentElement);i({background:a.getPropertyValue("--privy-color-background"),background2:a.getPropertyValue("--privy-color-background-2"),foreground3:a.getPropertyValue("--privy-color-foreground-3"),foregroundAccent:a.getPropertyValue("--privy-color-foreground-accent"),accent:a.getPropertyValue("--privy-color-accent"),accentDark:a.getPropertyValue("--privy-color-accent-dark"),success:a.getPropertyValue("--privy-color-success"),colorScheme:a.getPropertyValue("color-scheme")})},[]);let k=m({chainType:a.chainType,imported:a.imported,isUnifiedWallet:a.isUnifiedWallet});return(0,b.jsx)("div",{ref:j,children:d&&(0,b.jsxs)(q,{children:[(0,b.jsx)("iframe",{style:{position:"absolute",zIndex:1,opacity:+!!f,transition:"opacity 50ms ease-in-out",pointerEvents:f?"auto":"none"},onLoad:()=>setTimeout(()=>g(!0),1500),width:d,height:a.dimensions.height,allow:"clipboard-write self *",src:p({origin:a.origin,appId:a.appId,appClientId:a.appClientId,walletId:a.walletId,entropyId:a.entropyId,entropyIdVerifier:a.entropyIdVerifier,hdWalletIndex:a.hdWalletIndex,chainType:a.chainType,accessToken:a.accessToken,clientAnalyticsId:a.clientAnalyticsId,width:d,palette:h,isUnifiedWallet:a.isUnifiedWallet,exportSeedPhrase:k})}),(0,b.jsx)(r,{children:"Loading..."}),k&&(0,b.jsx)(r,{children:"Loading..."})]})})}let o={component:()=>{let[a,d]=(0,c.useState)(null),{authenticated:e,user:f}=(0,h.a)(),{closePrivyModal:g,createAnalyticsEvent:j,clientAnalyticsId:l,client:m}=(0,i.u)(),n=(0,h.u)(),{data:o,onUserCloseViaDialogOrKeybindRef:p}=(0,h.b)(),{onFailure:q,onSuccess:r,origin:s,appId:t,appClientId:u,entropyId:v,entropyIdVerifier:w,walletId:x,hdWalletIndex:y,chainType:z,address:A,uiOptions:B,isUnifiedWallet:C,imported:D,showBackButton:E}=o.keyExport,F=a=>{g({shouldCallAuthOnSuccess:!1}),q("string"==typeof a?Error(a):a)},G=()=>{g({shouldCallAuthOnSuccess:!1}),r(),j({eventName:"embedded_wallet_key_export_completed",payload:{walletAddress:A}})};return(0,c.useEffect)(()=>{if(!e)return F("User must be authenticated before exporting their wallet");m.getAccessToken().then(d).catch(F)},[e,f]),p.current=G,(0,b.jsx)(k,{address:A,hideWalletAddress:B?.hideWalletAddress,accessToken:a,appConfigTheme:n.appearance.palette.colorScheme,onClose:G,isLoading:!a,onBack:E?G:void 0,exportButtonProps:a?{origin:s,appId:t,appClientId:u,clientAnalyticsId:l,entropyId:v,entropyIdVerifier:w,walletId:x,hdWalletIndex:y,isUnifiedWallet:C,imported:D,chainType:z}:void 0})}};function p({origin:a,appId:b,appClientId:c,walletId:d,entropyId:f,entropyIdVerifier:g,hdWalletIndex:h,chainType:i,accessToken:j,clientAnalyticsId:k,width:l,palette:m,isUnifiedWallet:n,exportSeedPhrase:o}){return(0,e.f)({origin:a,path:`/apps/${b}/embedded-wallets/export`,query:n?{v:"1-unified",wallet_id:d,chain_type:i,client_id:c,width:`${l}px`,caid:k,phrase_export:o,...m}:{v:"1",entropy_id:f,entropy_id_verifier:g,hd_wallet_index:h,chain_type:i,client_id:c,width:`${l}px`,caid:k,phrase_export:o,...m},hash:{token:j}})}let q=d.z.div`
  overflow: visible;
  position: relative;
  height: 44px;
  display: flex;
  gap: 12px;
`,r=d.z.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 16px;
  font-weight: 500;
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background-2);
  color: var(--privy-color-foreground-3);
`;a.s(["EmbeddedWalletKeyExportScreen",0,o,"EmbeddedWalletKeyExportView",0,k,"constructWalletExportIframeUrl",0,p,"default",0,o,"supportsSeedPhraseExport",0,m])},290382,a=>{var b=a.i(997053);let c=b.z.span`
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */

  color: var(--privy-color-error);
`;a.s(["E",0,c])},267669,a=>{var b=a.i(997053);let c=b.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */
`;a.s(["L",0,c])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},202661,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(197623),h=a.i(290382),i=a.i(267669),j=a.i(466971),k=a.i(272313);let l=(0,f.z)(k.B)`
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
`;a.s(["W",0,({children:a,theme:d,className:g})=>(0,b.jsxs)(e,{$theme:d,className:g,children:[(0,b.jsx)(c.f,{width:"16px",height:"16px",color:"var(--privy-color-icon-warning)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(f,{$theme:d,children:a})]})])},272313,a=>{var b=a.i(997053);let c=b.m`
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
`;a.s(["B",0,d,"a",0,c])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)}]);})()