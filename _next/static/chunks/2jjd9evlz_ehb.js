(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,74070,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(33750),e=a.i(997053),f=a.i(392482),g=a.i(742173),h=a.i(368425),i=a.i(683853),j=a.i(732433),k=a.i(880841),l=a.i(823838),m=a.i(69309),n=a.i(126849),o=a.i(932298),p=a.i(702833),q=a.i(859654),r=a.i(812849),s=a.i(567964);let t=a=>{let b=localStorage.getItem("-walletlink:https://www.walletlink.org:Addresses")?.split(" ").filter(a=>(0,k.f)(a,{strict:!0})).map(a=>(0,l.A)(a));return!!b?.length&&!!a?.linkedAccounts.filter(a=>"wallet"==a.type&&b.includes(a.address)).length},u=new Set(["phantom"]),v=a=>a&&u.has(a.toLowerCase())?"transaction":"offchain-message",w=a=>a?.privyErrorCode===m.c.LINKED_TO_ANOTHER_USER?f.a.ERROR_USER_EXISTS:a instanceof f.h&&!a.details.default?a.details:a instanceof f.W?f.a.ERROR_TIMED_OUT:a?.privyErrorCode===m.c.CANNOT_LINK_MORE_OF_TYPE?f.a.ERROR_USER_LIMIT_REACHED:f.a.ERROR_WALLET_CONNECTION,x=({walletLogo:a,title:c,subtitle:d,signSuccess:e,errorMessage:g,connectSuccess:i,separateConnectAndSign:k,signing:l,walletConnectRedirectUri:m,walletConnectFallbackUniversalUri:n,hasTabbedAway:o,showCoinbaseWalletResetCta:p,numRetries:q,onBack:r,onSign:t,onRetry:u,onCoinbaseReset:v,onDifferentWallet:w})=>{let{t:x}=(0,j.u)(),y=p?{label:"Use a different wallet",onClick:v,disabled:e}:g===f.a.ERROR_USER_EXISTS&&r?{label:"Use a different wallet",onClick:w}:i&&!e&&k?{label:l?"Signing":"Sign with your wallet",onClick:t,disabled:l}:!e&&g?.retryable&&q<2?{label:"Retry",onClick:u,disabled:!1}:e||g?void 0:{label:x("connectionStatus.connecting"),onClick:()=>{},disabled:!0};return(0,b.jsx)(s.S,{title:c,subtitle:d,icon:a,iconVariant:"loading",iconLoadingStatus:{success:e,fail:!!g},primaryCta:y,onBack:r,watermark:!0,children:!i&&m&&!o&&(0,b.jsxs)(z,{children:[x("connectionStatus.stillHere")," ",(0,b.jsx)(h.L,{href:m,target:"_blank",variant:"underlined",size:"sm",children:x("connectionStatus.tryConnectingAgain")}),n&&(0,b.jsxs)(b.Fragment,{children:[" ",x("connectionStatus.or")," ",(0,b.jsx)(h.L,{href:n,target:"_blank",variant:"underlined",size:"sm",children:x("connectionStatus.useDifferentLink")})]})]})})},y={component:()=>{var a,e;let h,k,[l,s]=(0,c.useState)(!1),[u,y]=(0,c.useState)(!1),[z,A]=(0,c.useState)(void 0),{authenticated:B,logout:C}=(0,i.a)(),{navigate:D,navigateBack:E,lastScreen:F,currentScreen:G,setModalData:H,data:I}=(0,i.b)(),J=(0,i.u)(),{t:K}=(0,j.u)(),{getAuthFlow:L,walletConnectionStatus:M,closePrivyModal:N,initLoginWithWallet:O,loginWithWallet:P,updateWallets:Q,createAnalyticsEvent:R}=(0,o.u)(),{walletConnectors:S}=(0,i.a)(),[T,U]=(0,c.useState)(0),{user:V}=(0,i.a)(),[W]=(0,c.useState)(V?.linkedAccounts.length||0),[X,Y]=(0,c.useState)(""),[Z,$]=(0,c.useState)(""),[_,aa]=(0,c.useState)(!1),{hasTabbedAway:ab}=function(){let[a,b]=(0,c.useState)(!1),d=(0,c.useCallback)(()=>{document.hidden&&b(!0)},[]);return(0,c.useEffect)(()=>(document.addEventListener("visibilitychange",d),()=>document.removeEventListener("visibilitychange",d)),[d]),{hasTabbedAway:a,reset:()=>b(!1)}}(),{enabled:ac,token:ad}=(0,g.a)(),ae=(0,n.u)(M?.connector?.walletClientType||"unknown"),af=d.isMobile&&"wallet_connect_v2"===M?.connector?.connectorType||d.isMobile&&"coinbase_wallet"===M?.connector?.connectorType||d.isMobile&&"base_account"===M?.connector?.connectorType||d.isMobile&&"injected"===M?.connector?.connectorType&&"phantom"===M?.connector?.walletClientType||d.isMobile&&"solana_adapter"===M?.connector?.connectorType&&"mobile_wallet_adapter"===M.connector.walletClientType,ag="connected"===M?.status,ah="switching_to_supported_chain"===M?.status;(0,c.useEffect)(()=>{let a=L(),b=a instanceof f.S||a instanceof g.S?a:void 0;ag&&"solana"===M.connector?.chainType&&(0,q.g)(r.a)&&void 0===I?.login?.isSigningInWithLedgerSolana?D("ConnectLedgerScreen",!1):(ag&&!b&&(!ac||ad||B?O(M.connectedWallet,ad,I?.login?.disableSignup,I?.login?.isSigningInWithLedgerSolana?v(M.connector?.walletClientType):"plain").then(()=>{aa(!0)}):(H({captchaModalData:{callback:a=>O(M.connectedWallet,a,I?.login?.disableSignup,I?.login?.isSigningInWithLedgerSolana?v(M.connector?.walletClientType):"plain").then(()=>{aa(!0)}),userIntentRequired:!1,onSuccessNavigateTo:"ConnectionStatusScreen",onErrorNavigateTo:"ErrorScreen"}}),D("CaptchaScreen",!1))),b instanceof g.S&&I?.login?.isSigningInWithLedgerSolana&&(b.messageType=v(b.meta.walletClientType)),b&&af&&ag&&!b.preparedMessage?b.buildMessage():b&&!af&&ag&&(u||(async()=>{y(!0),A(void 0);try{"wallet_connect_v2"===M?.connector?.connectorType&&"metamask"===M?.connector?.walletClientType&&await (0,n.n)(2500),await aj()}catch(a){console.warn("Auto-prompted signature failed",a)}finally{y(!1)}})()))},[T,ag,_]),(0,c.useEffect)(()=>{if(V&&l){let a=i.D-500;if(J?.legal.requireUsersAcceptTerms&&!V.hasAcceptedTerms){let b=setTimeout(()=>{D("AffirmativeConsentScreen")},a);return()=>clearTimeout(b)}if((0,p.s)(V,J.embeddedWallets)){let b=setTimeout(()=>{H({createWallet:{onSuccess:()=>{},onFailure:a=>{console.error(a),R({eventName:"embedded_wallet_creation_failure_logout",payload:{error:a,screen:"ConnectionStatusScreen"}}),C()},callAuthOnSuccessOnClose:!0}}),D("EmbeddedWalletOnAccountCreateScreen")},a);return()=>clearTimeout(b)}Q();let b=setTimeout(()=>N({shouldCallAuthOnSuccess:!0,isSuccess:!0}),i.D);return()=>clearTimeout(b)}},[V,l]);let ai=a=>{if(a?.privyErrorCode!==m.c.ALLOWLIST_REJECTED){if(a?.privyErrorCode===m.c.USER_LIMIT_REACHED)return console.error(new m.e(a).toString()),void D("UserLimitReachedScreen");if(a?.privyErrorCode!==m.c.USER_DOES_NOT_EXIST)return a?.privyErrorCode===m.c.ACCOUNT_TRANSFER_REQUIRED&&a.data?.data?.nonce?(H({accountTransfer:{nonce:a.data?.data?.nonce,account:L()?.meta.address,displayName:a.data?.data?.account?.displayName,externalWalletMetadata:{walletClientType:L()?.meta.walletClientType,chainId:L()?.meta.chainId,connectorType:L()?.meta.connectorType},linkMethod:L()instanceof f.S?"siwe":"siws",embeddedWalletAddress:a.data?.data?.otherUser?.embeddedWalletAddress}}),void D("LinkConflictScreen")):void A(w(a));D("AccountNotFoundScreen")}else D("AllowlistRejectionScreen")};async function aj(){try{await P(),s(!0)}catch(a){ai(a)}finally{y(!1)}}(0,c.useEffect)(()=>{M?.connectError&&ai(M?.connectError)},[M]),a=()=>{let a="wallet_connect_v2"===ak&&M?.connector&&(0,f.j)(M.connector)?M.connector.redirectUri:void 0;a&&Y(a);let b="wallet_connect_v2"===ak&&M?.connector&&(0,f.j)(M.connector)?M.connector.fallbackUniversalRedirectUri:void 0;b&&$(b)},e=M?.connector&&(0,f.j)(M.connector)&&!X?500:null,h=(0,c.useRef)(()=>{}),(0,c.useEffect)(()=>{h.current=a}),(0,c.useEffect)(()=>{if(null!==e){let a=setInterval(()=>h.current(),e||0);return()=>clearInterval(a)}},[e]);let ak=M?.connector?.connectorType||"injected",al=M?.connector?.walletClientType||"unknown",am=ae?.metadata?.shortName||ae?.name||M?.connector?.walletBranding.name||"Browser Extension",an=ae?.image_url?.md||M?.connector?.walletBranding.icon||(a=>(0,b.jsx)(f.B,{...a})),ao="Browser Extension"===am?am.toLowerCase():am;k=l?K("connectionStatus.successfullyConnected",{walletName:ao}):z?K("connectionStatus.errorTitle",{errorMessage:z.message}):ah?"Switching networks":ag?u&&af?"Signing":"Sign to verify":`Waiting for ${ao}`;let ap=K("connectionStatus.checkOtherWindows");l?ap=W===(V?.linkedAccounts.length||0)?"Wallet was already linked.":"coinbase_wallet"===ak?K("coinbaseWallet.successSubtitle"):"You're good to go!":T>=2&&z?ap="Unable to connect wallet":z?ap=z.detail:ah?ap="Switch your wallet to the requested network.":ag&&af?ap="Sign the message in your wallet to verify it belongs to you.":"metamask"===al&&d.isMobile?ap="Click continue to open and connect MetaMask.":"metamask"===al?ap="For the best experience, connect only one wallet at a time.":"wallet_connect"===ak?ap="Open your mobile wallet app to continue":"coinbase_wallet"===ak?ap=K(t(V)?"coinbaseWallet.connectingSubtitleReset":"coinbaseWallet.connectingSubtitle"):I?.login?.isSigningInWithLedgerSolana&&(ap="Ledger requires a transaction to verify your identity. You'll sign a transaction that performs no onchain action.");let aq=S?.walletConnectors?.find(a=>"coinbase_wallet"===a.walletClientType),ar="coinbase_wallet"===al&&(t(V)||z===f.a.ERROR_USER_EXISTS);return(0,b.jsx)(x,{walletLogo:an,title:k,subtitle:ap,signSuccess:l,errorMessage:z,connectSuccess:ag,separateConnectAndSign:af,signing:u,walletConnectRedirectUri:X,walletConnectFallbackUniversalUri:Z,hasTabbedAway:ab,showCoinbaseWalletResetCta:ar,numRetries:T,onBack:F&&G!==F?E:void 0,onSign:()=>{y(!0),aj()},onRetry:()=>{U(T+1),A(void 0),ag?(y(!0),aj()):M?.connectRetry()},onCoinbaseReset:()=>{aq&&aq?.disconnect()},onDifferentWallet:E})}},z=e.z.p`
  text-align: center;
  color: var(--privy-color-foreground-2);
  font-size: 14px;
  line-height: 22px;
  margin: 16px 0;
`;a.s(["ConnectionStatusScreen",0,y,"ConnectionStatusView",0,x,"default",0,y,"getErrorDetails",0,w])},368425,a=>{var b=a.i(843476),c=a.i(997053);let d=c.z.a`
  && {
    color: ${({$variant:a})=>"underlined"===a?"var(--privy-color-foreground)":"var(--privy-link-navigation-color, var(--privy-color-accent))"};
    font-weight: 400;
    text-decoration: ${({$variant:a})=>"underlined"===a?"underline":"var(--privy-link-navigation-decoration, none)"};
    text-underline-offset: 4px;
    text-decoration-thickness: 1px;
    cursor: ${({$disabled:a})=>a?"not-allowed":"pointer"};
    opacity: ${({$disabled:a})=>a?.5:1};

    font-size: ${({$size:a})=>{switch(a){case"xs":return"12px";case"sm":return"14px";default:return"16px"}}};

    line-height: ${({$size:a})=>{switch(a){case"xs":return"18px";case"sm":return"22px";default:return"24px"}}};

    transition:
      color 200ms ease,
      text-decoration-color 200ms ease,
      opacity 200ms ease;

    &:hover {
      color: ${({$variant:a,$disabled:b})=>"underlined"===a?"var(--privy-color-foreground)":"var(--privy-link-navigation-color, var(--privy-color-accent))"};
      text-decoration: ${({$disabled:a})=>a?"none":"underline"};
      text-underline-offset: 4px;
    }

    &:active {
      color: ${({$variant:a,$disabled:b})=>b?"underlined"===a?"var(--privy-color-foreground)":"var(--privy-link-navigation-color, var(--privy-color-accent))":"var(--privy-color-foreground)"};
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: none;
      box-shadow: var(--privy-shadow-focus-ring);
      border-radius: 2px;
    }
  }
`;a.s(["L",0,({size:a="md",variant:c="navigation",disabled:e=!1,as:f,children:g,onClick:h,...i})=>(0,b.jsx)(d,{as:f,$size:a,$variant:c,$disabled:e,onClick:a=>{e?a.preventDefault():h?.(a)},...i,children:g})])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},702833,a=>{var b=a.i(742173);a.s(["s",0,(a,c)=>(0,b.s)(a,c.ethereum.createOnLogin)||(0,b.c)(a,c.solana.createOnLogin)])},732433,a=>{var b=a.i(683853);let c={"connectionStatus.successfullyConnected":"Successfully connected with {walletName}","connectionStatus.errorTitle":"{errorMessage}","connectionStatus.connecting":"Connecting","connectionStatus.connectOneWallet":"For the best experience, connect only one wallet at a time.","connectionStatus.checkOtherWindows":"Don't see your wallet? Check your other browser windows.","connectionStatus.stillHere":"Still here?","connectionStatus.tryConnectingAgain":"Try connecting again","connectionStatus.or":"or","connectionStatus.useDifferentLink":"use this different link","coinbaseWallet.connectingSubtitle":"This connects Coinbase Wallet, not your Coinbase.com account.","coinbaseWallet.connectingSubtitleReset":"This connects Coinbase Wallet, not your Coinbase.com account. Not the right wallet? Reset your connection below.","coinbaseWallet.successSubtitle":"This Coinbase Wallet address is not your Coinbase.com deposit address.","connectWallet.connectYourWallet":"Connect a wallet","connectWallet.waitingForWallet":"Waiting for {walletName}","connectWallet.connectToAccount":"Connect a wallet to your {appName} account","connectWallet.installAndConnect":"To connect to {walletName}, install and open the app. Then confirm the connection when prompted.","connectWallet.tryConnectingAgain":"Please try connecting again.","connectWallet.openInApp":"Open in app","connectWallet.copyLink":"Copy link","connectWallet.retry":"Retry","connectWallet.searchPlaceholder":"Search through {count} wallets","connectWallet.noWalletsFound":"No wallets found. Try another search.","connectWallet.lastUsed":"Last used","connectWallet.selectYourWallet":"Select your wallet","connectWallet.selectNetwork":"Select network","connectWallet.goToWallet":"Go to {walletName} to continue","connectWallet.scanToConnect":"Scan code to connect to {walletName}","connectWallet.openOrInstall":"Open or install {walletName}","cardTransactionList.scrollRegionLabel":"Card transactions","cardTransactionList.noTransactionsFound":"No transactions found","cardTransactionList.tryAgain":"Try again","cardTransactionList.badgeCredit":"Credit","cardTransactionList.badgePending":"Pending","cardTransactionList.badgeDeclined":"Declined","cardTransactionList.badgeExpired":"Expired","cardTransactionList.badgeReversed":"Reversed","cardDetailsView.cardholderLabel":"Cardholder","cardDetailsView.validThruLabel":"Valid thru","cardDetailsView.showDetails":"Details","cardDetailsView.hideDetails":"Hide details","cardDetailsView.pin":"PIN","cardDetailsView.replace":"Replace","cardDetailsView.cancel":"Cancel","cardDetailsView.freezeTitle":"Freeze Card","cardDetailsView.freezeSubtitle":"Temporarily disable your card","cardDetailsView.addToWalletTitle":"Add to wallet","cardDetailsView.addToWalletSubtitle":"Add your card to {walletName}","cardDetailsView.freezeConfirmTitle":"Freeze this card?","cardDetailsView.freezeConfirmDescription":"This will instantly freeze the current card.","cardDetailsView.freezeConfirmCta":"Freeze card","cardDetailsView.unfreezeConfirmTitle":"Unfreeze this card?","cardDetailsView.unfreezeConfirmDescription":"This will instantly unfreeze the current card.","cardDetailsView.unfreezeConfirmCta":"Unfreeze card","cardDetailsView.cancelConfirmTitle":"Cancel this card?","cardDetailsView.cancelConfirmDescription":"This will instantly cancel the current card.","cardDetailsView.cancelConfirmCta":"Cancel card","cardDetailsView.replaceReasonTitle":"Why are you replacing your card?","cardDetailsView.replaceReasonCta":"Continue","cardDetailsView.replaceReasonLost":"Lost","cardDetailsView.replaceReasonStolen":"Stolen","cardDetailsView.replaceReasonExpired":"Expired","cardDetailsView.replaceWarnTitle":"Replace this card?","cardDetailsView.replaceWarnDescription":"This will instantly close the current card and issue a new one.","cardDetailsView.replaceWarnCta":"Replace","cardDetailsView.dialogDismiss":"Never mind","cardDetailsView.dialogBack":"Back","cardPinDialog.title":"PIN number","cardPinDialog.description":"Your PIN is used for in-person transactions and ATM withdrawals.","cardPinDialog.changePin":"Change PIN","cardPinDialog.close":"Close","cardPinDialog.cancel":"Cancel","cardPinDialog.save":"Save and close","cardPinDialog.placeholder":"••••","cardPinDialog.emptyError":"Add a new PIN or cancel to continue.","cardPinDialog.saveError":"Could not update this PIN. Please try again.","cardPinDialog.loadError":"Could not load this PIN. Please try again.","cardPinDialog.pinLabel":"PIN","cardDetailsReveal.cardNumberLabel":"Card number","cardDetailsReveal.expirationLabel":"Expiration","cardDetailsReveal.cvcLabel":"CVC","cardDetailsReveal.copyValue":"Copy {label}","cardDetailsReveal.error":"Card details could not be loaded. Please try again.","transactionDetailsView.summarySubheader":"Card payment to {merchantName}","transactionDetailsView.summarySubheaderFallback":"Card payment","transactionDetailsView.detailsHeader":"Details","transactionDetailsView.disputeCta":"Dispute transaction","transactionDetailsView.cardEndingIn":"Card ending in {last4}","transactionDetailsView.amountLabel":"Amount","transactionDetailsView.atmFeeLabel":"ATM Fee","transactionDetailsView.cashbackLabel":"Cashback","transactionDetailsView.statusLabel":"Status","transactionDetailsView.disputeLabel":"Dispute","transactionDetailsView.merchantLabel":"Merchant","transactionDetailsView.currencyLabel":"Currency","transactionDetailsView.fromLabel":"From","transactionDetailsView.dateLabel":"Date created","transactionDetailsView.statusPending":"Pending","transactionDetailsView.statusPosted":"Posted","transactionDetailsView.statusDeclined":"Declined","transactionDetailsView.statusExpired":"Expired","transactionDetailsView.statusReversed":"Reversed","transactionDetailsView.disputeNone":"None","transactionDetailsView.disputeExpired":"Dispute expired","transactionDetailsView.disputeLost":"Dispute lost","transactionDetailsView.disputeSubmitted":"Dispute submitted","transactionDetailsView.disputeUnsubmitted":"Dispute unsubmitted","transactionDetailsView.disputeWon":"Dispute won","transactionDetailsView.disputeDialogTitle":"Dispute this transaction","transactionDetailsView.disputeDialogBody":"To dispute this transaction, call the number below and our support team will help you.","transactionDetailsView.disputeDoneCta":"Done","cardSummaryView.walletHeading":"Wallet","cardSummaryView.cardHeading":"Your Card","cardSummaryView.transactionsHeading":"Transactions","cardSummaryView.unknownMerchant":"Unknown merchant","cardSummaryView.balanceUnavailable":"—","cardSummaryView.currentBalance":"Spending balance","cardSummaryView.cardTitle":"{brand} debit card","cardSummaryView.cardTitleFallback":"Debit card","cardSummaryView.cardLoadError":"Could not load this card.","cardSummaryView.transactionsLoadError":"Could not load transactions.","cardSummaryView.freezeError":"Could not update this card. Please try again.","cardSummaryView.cancelError":"Could not cancel this card. Please try again.","cardSummaryView.replaceError":"Could not replace this card. Please try again.","cardSummaryView.walletProvisioningError":"Could not load wallet options.","cardSummaryView.walletProvisioningSuccess":"Card added to wallet","cardSummaryView.cardCanceledBanner":"This card has been cancelled","cardSummaryView.cardFrozenBanner":"This card is frozen","cardSummaryView.sandboxBanner":"In sandbox mode using test funds","cardSummaryView.back":"Back","cardSummaryView.close":"Close","cardStatementDownload.buttonLabel":"Download statement","cardStatementDownload.tooltip":"Download a monthly PDF statement","cardStatementDownload.confirmTitle":"Download statement","cardStatementDownload.confirmDescription":"Are you sure you want to download your statement from {period}?","cardStatementDownload.confirmCta":"Download","cardStatementDownload.cancelCta":"Cancel","cardStatementDownload.error":"Could not download your statement. Please try again.","cardStatementDownload.notAvailable":"No statement is available for that period.","cardStatementDownload.empty":"Statements are available once the month ends.","signUpForCardView.sandboxBanner":"In sandbox mode using test funds","signUpForCardView.title":"Create {appName} card","signUpForCardView.titleFallback":"Create card","signUpForCardView.subtitle":"Complete a few quick steps to set up your {appName} card.","signUpForCardView.subtitleFallback":"Complete a few quick steps to set up your card.","signUpForCardView.checklistAgreements":"Review required agreements","signUpForCardView.checklistInformation":"Provide your information","signUpForCardView.checklistIdentity":"Verify your identity","signUpForCardView.getStartedCta":"Get started","signUpForCardView.workingCta":"Please wait…","signUpForCardView.termsPromptTitle":"Review card agreements","signUpForCardView.disclosurePromptTitle":"Accept electronic disclosures","signUpForCardView.disclosurePromptSubtitle":"Review and accept the {disclosureStatement} to receive and sign card documents electronically.","signUpForCardView.disclosureStatementLabel":"Electronic Disclosure Statement","signUpForCardView.acceptingDisclosureTitle":"Accepting disclosures","signUpForCardView.acceptingDisclosureSubtitle":"This will only take a moment.","signUpForCardView.bankTermsPromptProviders":"{appName} uses a wallet provided by Privy. {bank} issues the card, and Bridge manages the card program.","signUpForCardView.bankTermsPromptProvidersFallback":"This app uses a wallet provided by Privy. {bank} issues the card, and Bridge manages the card program.","signUpForCardView.bankTermsPromptAgreements":"By clicking Accept and continue, you agree to the {agreements}.","signUpForCardView.bankTermsAnd":"and","signUpForCardView.acceptingBankTermsTitle":"Accepting agreements","signUpForCardView.acceptingBankTermsSubtitle":"This will only take a moment.","signUpForCardView.providerTermsPromptTitle":"Review card program terms","signUpForCardView.providerTermsPromptSubtitle":"Open the card program terms to review and accept them.","signUpForCardView.acceptingProviderTermsTitle":"Review card program terms","signUpForCardView.acceptingProviderTermsSubtitle":"Finish reviewing the card program terms in the pop-up window to continue.","signUpForCardView.acceptAndContinueCta":"Accept and continue","signUpForCardView.kycPromptTitle":"Verify your identity","signUpForCardView.kycPromptSubtitle":"Open the verification flow to confirm your identity.","signUpForCardView.verifyIdentityCta":"Verify identity","signUpForCardView.verifyingIdentityTitle":"Verify your identity","signUpForCardView.verifyingIdentitySubtitle":"Finish verifying your identity in the pop-up window to continue.","signUpForCardView.pendingTitle":"Finishing up","signUpForCardView.pendingSubtitle":"We're getting your account ready. This can take a moment.","signUpForCardView.underReviewTitle":"Identity under review","signUpForCardView.underReviewSubtitle":"Your identity information is being reviewed. You can close this sign up and check back later to finish.","signUpForCardView.creatingCardTitle":"Creating your card","signUpForCardView.creatingCardSubtitle":"Hang tight while we finish creating your card.","signUpForCardView.approvePromptTitle":"Approve card spending","signUpForCardView.approvePromptSubtitle":"Sign a one-time approval to let your card spend from your selected {symbol} balance.","signUpForCardView.approvePromptVaultTitle":"Spend from your Earn balance","signUpForCardView.approvePromptVaultSubtitle":"Keep funds in Earn until they're needed for a card purchase.","signUpForCardView.approvePromptVaultOnlySubtitle":"Card purchases spend your Earn balance.","signUpForCardView.approvePromptVaultItemWithdraw":"Automatically withdraws only what's needed for purchases","signUpForCardView.approvePromptVaultItemRemaining":"Your remaining assets stay in Earn","signUpForCardView.approvePromptVaultItemTurnOff":"Turn this off anytime in Settings","signUpForCardView.approvePromptVaultDisclaimer":"Earn is separate from your card and involves risk. Earn is provided by {provider} through your noncustodial wallet. Assets in Earn can lose value and aren't held, insured, or guaranteed by Lead Bank or Bridge. Card protections don't cover losses from Earn. Your prepaid debit card is issued by Lead Bank.","signUpForCardView.approvePromptWhat":"What this does:","signUpForCardView.approvePromptItemConnect":"Connects your card to your {symbol} balance","signUpForCardView.approvePromptItemPurchases":"Lets your card make purchases","signUpForCardView.approvePromptItemLimits":"Spending limits are managed separately","signUpForCardView.approveAndContinueCta":"Approve and continue","signUpForCardView.approveErrorTitle":"Spend approval failed","signUpForCardView.approveErrorSubtitle":"We couldn't approve card spending. Click below to try again.","signUpForCardView.readyTitle":"Your card is ready","signUpForCardView.readySubtitle":"Your card has been created and is ready to use.","signUpForCardView.continueCta":"Continue","signUpForCardView.doneCta":"Done","signUpForCardView.rejectedTitle":"We couldn't verify your identity","signUpForCardView.rejectedSubtitle":"Your card application could not be approved.","signUpForCardView.errorTitle":"Something went wrong","signUpForCardView.errorSubtitle":"We couldn't set up your card. Please try again.","signUpForCardView.tryAgainCta":"Try again"};a.s(["u",0,function(){let a=(0,b.u)();return{t:(b,d)=>{var e;let f;return e=a.intl.textLocalization,f=e?.[b]??c[b],d&&0!==Object.keys(d).length?f.replace(/\{(\w+)\}/g,(a,b)=>d[b]??a):f}}}])}]);})()