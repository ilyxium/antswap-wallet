(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,777870,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(33750),e=a.i(997053),f=a.i(94300),g=a.i(98474),h=a.i(306618),i=a.i(643531),j=a.i(174886),k=a.i(197623),l=a.i(267669),m=a.i(683853),n=a.i(69309),o=a.i(932298),p=a.i(702833),q=a.i(567964),r=a.i(141434);let s=e.z.div`
  width: 100%;
`,t=e.z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem;
  height: 56px;
  background: ${a=>a.$disabled?"var(--privy-color-background-2)":"var(--privy-color-background)"};
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-md);

  &:hover {
    border-color: ${a=>a.$disabled?"var(--privy-color-foreground-4)":"var(--privy-color-foreground-3)"};
  }
`,u=e.z.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
`,v=e.z.span`
  display: block;
  font-size: 16px;
  line-height: 24px;
  color: ${a=>a.$disabled?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* Single-line truncation: as a flex item this would otherwise be floored at its
     min-content width, so min-width: 0 lets it shrink and the ellipsis land at the
     container edge. */
  min-width: 0;

  @media (min-width: 441px) {
    font-size: 14px;
    line-height: 20px;
  }
`,w=(0,e.z)(v)`
  color: var(--privy-color-foreground-3);
  font-style: italic;
`,x=(0,e.z)(l.L)`
  margin-bottom: 0.5rem;
`,y=(0,e.z)(k.S)`
  && {
    gap: 0.375rem;
    font-size: 14px;
    flex-shrink: 0;
  }
`,z=({value:a,title:d,placeholder:e,className:f,showCopyButton:g=!0,truncate:h,maxLength:k=40,disabled:l=!1})=>{let[m,n]=(0,c.useState)(!1),o=h&&a?((a,b,c)=>{if((a=a.startsWith("https://")?a.slice(8):a).length<=c)return a;if("middle"===b){let b=Math.ceil(c/2)-2,d=Math.floor(c/2)-1;return`${a.slice(0,b)}...${a.slice(-d)}`}return`${a.slice(0,c-3)}...`})(a,h,k):a;return(0,c.useEffect)(()=>{if(m){let a=setTimeout(()=>n(!1),3e3);return()=>clearTimeout(a)}},[m]),(0,b.jsxs)(s,{className:f,children:[d&&(0,b.jsx)(x,{children:d}),(0,b.jsxs)(t,{$disabled:l,children:[(0,b.jsx)(u,{children:a?(0,b.jsx)(v,{$disabled:l,title:a,children:o}):(0,b.jsx)(w,{$disabled:l,children:e||"No value"})}),g&&a&&(0,b.jsx)(y,{onClick:function(b){b.stopPropagation(),navigator.clipboard.writeText(a).then(()=>n(!0)).catch(console.error)},size:"sm",children:(0,b.jsxs)(b.Fragment,m?{children:["Copied",(0,b.jsx)(i.f,{size:14})]}:{children:["Copy",(0,b.jsx)(j.f,{size:14})]})})]})]})},A=({connectUri:a,loading:c,success:e,errorMessage:i,onBack:j,onClose:k,onOpenFarcaster:l})=>(0,b.jsx)(q.S,d.isMobile||c?d.isIOS?{title:i?i.message:"Sign in with Farcaster",subtitle:i?i.detail:"To sign in with Farcaster, please open the Farcaster app.",icon:r.F,iconVariant:"loading",iconLoadingStatus:{success:e,fail:!!i},primaryCta:a&&l?{label:"Open Farcaster app",onClick:l}:void 0,onBack:j,onClose:k,watermark:!0}:{title:i?i.message:"Signing in with Farcaster",subtitle:i?i.detail:"This should only take a moment",icon:r.F,iconVariant:"loading",iconLoadingStatus:{success:e,fail:!!i},onBack:j,onClose:k,watermark:!0,children:a&&d.isMobile&&(0,b.jsx)(C,{children:(0,b.jsx)(g.O,{text:"Take me to Farcaster",url:a,color:"#8a63d2"})})}:{title:"Sign in with Farcaster",subtitle:"Scan with your phone's camera to continue.",onBack:j,onClose:k,watermark:!0,children:(0,b.jsxs)(D,{children:[(0,b.jsx)(E,{children:a?(0,b.jsx)(h.Q,{url:a,size:275,squareLogoElement:r.F}):(0,b.jsx)(H,{children:(0,b.jsx)(f.L,{})})}),(0,b.jsxs)(F,{children:[(0,b.jsx)(G,{children:"Or copy this link and paste it into a phone browser to open the Farcaster app."}),a&&(0,b.jsx)(z,{value:a,truncate:"end",maxLength:30,showCopyButton:!0,disabled:!0})]})]})}),B={component:()=>{let{authenticated:a,logout:d,ready:e,user:f}=(0,m.a)(),{lastScreen:g,navigate:h,navigateBack:i,setModalData:j}=(0,m.b)(),k=(0,m.u)(),{getAuthFlow:l,loginWithFarcaster:q,closePrivyModal:r,createAnalyticsEvent:s}=(0,o.u)(),[t,u]=(0,c.useState)(void 0),[v,w]=(0,c.useState)(!1),[x,y]=(0,c.useState)(!1),z=(0,c.useRef)([]),B=l(),C=B?.meta.connectUri;return(0,c.useEffect)(()=>{let a=Date.now(),b=setInterval(async()=>{let c=await B.pollForReady.execute(),d=Date.now()-a;if(c){clearInterval(b),w(!0);try{await q(),y(!0)}catch(b){let a={retryable:!1,message:"Authentication failed"};if(b?.privyErrorCode===n.c.ALLOWLIST_REJECTED)return void h("AllowlistRejectionScreen");if(b?.privyErrorCode===n.c.USER_LIMIT_REACHED)return console.error(new n.e(b).toString()),void h("UserLimitReachedScreen");if(b?.privyErrorCode===n.c.USER_DOES_NOT_EXIST)return void h("AccountNotFoundScreen");if(b?.privyErrorCode===n.c.LINKED_TO_ANOTHER_USER)a.detail=b.message??"This account has already been linked to another user.";else{if(b?.privyErrorCode===n.c.ACCOUNT_TRANSFER_REQUIRED&&b.data?.data?.nonce)return j({accountTransfer:{nonce:b.data?.data?.nonce,account:b.data?.data?.subject,displayName:b.data?.data?.account?.displayName,linkMethod:"farcaster",embeddedWalletAddress:b.data?.data?.otherUser?.embeddedWalletAddress,farcasterEmbeddedAddress:b.data?.data?.otherUser?.farcasterEmbeddedAddress}}),void h("LinkConflictScreen");b?.privyErrorCode===n.c.INVALID_CREDENTIALS?(a.retryable=!0,a.detail="Something went wrong. Try again."):b?.privyErrorCode===n.c.TOO_MANY_REQUESTS&&(a.detail="Too many requests. Please wait before trying again.")}u(a)}}else d>12e4&&(clearInterval(b),u({retryable:!0,message:"Authentication failed",detail:"The request timed out. Try again."}))},2e3);return()=>{clearInterval(b),z.current.forEach(a=>clearTimeout(a))}},[]),(0,c.useEffect)(()=>{if(e&&a&&x&&f){if(k?.legal.requireUsersAcceptTerms&&!f.hasAcceptedTerms){let a=setTimeout(()=>{h("AffirmativeConsentScreen")},m.D);return()=>clearTimeout(a)}x&&((0,p.s)(f,k.embeddedWallets)?z.current.push(setTimeout(()=>{j({createWallet:{onSuccess:()=>{},onFailure:a=>{console.error(a),s({eventName:"embedded_wallet_creation_failure_logout",payload:{error:a,screen:"FarcasterConnectStatusScreen"}}),d()},callAuthOnSuccessOnClose:!0}}),h("EmbeddedWalletOnAccountCreateScreen")},m.D)):z.current.push(setTimeout(()=>r({shouldCallAuthOnSuccess:!0,isSuccess:!0}),m.D)))}},[x,e,a,f]),(0,b.jsx)(A,{connectUri:C,loading:v,success:x,errorMessage:t,onBack:g?i:void 0,onClose:()=>r(),onOpenFarcaster:()=>{C&&(window.location.href=C)}})}},C=e.z.div`
  margin-top: 24px;
`,D=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`,E=e.z.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`,F=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,G=e.z.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`,H=e.z.div`
  position: relative;
  width: 82px;
  height: 82px;
`;a.s(["FarcasterConnectStatusScreen",0,B,"FarcasterConnectStatusView",0,A,"default",0,B])},267669,a=>{var b=a.i(997053);let c=b.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */
`;a.s(["L",0,c])},98474,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053);let e=d.z.a`
  display: flex;
  align-items: center;
  gap: 6px;

  && {
    margin: 8px 2px;
    font-size: 14px;
    color: ${a=>a.justOpened?"var(--privy-color-foreground)":a.color||"var(--privy-color-foreground-3)"};
    font-weight: ${a=>a.justOpened?500:"normal"};
    transition: color 350ms ease;

    :focus,
    :active {
      background-color: transparent;
      border: none;
      outline: none;
      box-shadow: none;
    }

    :hover {
      color: ${a=>a.justOpened?"var(--privy-color-foreground)":"var(--privy-color-foreground-2)"};
    }

    :active {
      color: var(--privy-color-foreground);
      font-weight: 500;
    }

    @media (max-width: 440px) {
      margin: 12px 2px;
    }
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;a.s(["O",0,a=>{let[d,f]=(0,c.useState)(!1);return(0,b.jsx)(e,{color:a.color,href:a.url,target:"_blank",rel:"noreferrer noopener",onClick:()=>{f(!0),setTimeout(()=>f(!1),1500)},justOpened:d,children:a.text})}])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},141434,a=>{var b=a.i(843476);a.s(["F",0,a=>(0,b.jsxs)("svg",{width:"33",height:"32",viewBox:"0 0 33 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("rect",{x:"0.5",width:"32",height:"32",rx:"4",fill:"#855DCD"}),(0,b.jsxs)("g",{"clip-path":"url(#clip0_1715_1960)",children:[(0,b.jsx)("path",{d:"M4.5 4H28.5V28H4.5V4Z",fill:"#855DCD"}),(0,b.jsx)("path",{d:"M11.1072 8.42105H21.6983V23.5789H20.1437V16.6357H20.1284C19.9566 14.7167 18.3542 13.2129 16.4028 13.2129C14.4514 13.2129 12.849 14.7167 12.6771 16.6357H12.6619V23.5789H11.1072V8.42105Z",fill:"white"}),(0,b.jsx)("path",{d:"M8.28943 10.5725L8.92101 12.7239H9.45542V21.4275C9.1871 21.4275 8.96959 21.6464 8.96959 21.9165V22.5032H8.87242C8.60411 22.5032 8.38659 22.7221 8.38659 22.9922V23.5789H13.8279V22.9922C13.8279 22.7221 13.6104 22.5032 13.3421 22.5032H13.2449V21.9165C13.2449 21.6464 13.0274 21.4275 12.7591 21.4275H12.1761V10.5725H8.28943Z",fill:"white"}),(0,b.jsx)("path",{d:"M20.2408 21.4275C19.9725 21.4275 19.755 21.6464 19.755 21.9165V22.5032H19.6579C19.3895 22.5032 19.172 22.7221 19.172 22.9922V23.5789H24.6133V22.9922C24.6133 22.7221 24.3958 22.5032 24.1275 22.5032H24.0303V21.9165C24.0303 21.6464 23.8128 21.4275 23.5445 21.4275V12.7239H24.0789L24.7105 10.5725H20.8238V21.4275H20.2408Z",fill:"white"})]}),(0,b.jsx)("defs",{children:(0,b.jsx)("clipPath",{id:"clip0_1715_1960",children:(0,b.jsx)("rect",{width:"24",height:"24",fill:"white",transform:"translate(4.5 4)"})})})]})])},702833,a=>{var b=a.i(742173);a.s(["s",0,(a,c)=>(0,b.s)(a,c.ethereum.createOnLogin)||(0,b.c)(a,c.solana.createOnLogin)])},245953,(a,b,c)=>{var d={single_source_shortest_paths:function(a,b,c){var e,f,g,h,i,j,k,l={},m={};m[b]=0;var n=d.PriorityQueue.make();for(n.push(b,0);!n.empty();)for(g in f=(e=n.pop()).value,h=e.cost,i=a[f]||{})i.hasOwnProperty(g)&&(j=h+i[g],k=m[g],(void 0===m[g]||k>j)&&(m[g]=j,n.push(g,j),l[g]=f));if(void 0!==c&&void 0===m[c])throw Error(["Could not find a path from ",b," to ",c,"."].join(""));return l},extract_shortest_path_from_predecessor_list:function(a,b){for(var c=[],d=b;d;)c.push(d),a[d],d=a[d];return c.reverse(),c},find_path:function(a,b,c){var e=d.single_source_shortest_paths(a,b,c);return d.extract_shortest_path_from_predecessor_list(e,c)},PriorityQueue:{make:function(a){var b,c=d.PriorityQueue,e={};for(b in a=a||{},c)c.hasOwnProperty(b)&&(e[b]=c[b]);return e.queue=[],e.sorter=a.sorter||c.default_sorter,e},default_sorter:function(a,b){return a.cost-b.cost},push:function(a,b){this.queue.push({value:a,cost:b}),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}};b.exports=d},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)}]);})()