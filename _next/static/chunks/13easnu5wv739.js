(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,652038,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"}))});a.s(["f",0,c])},305228,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(683853),e=a.i(892770),f=a.i(652038),g=a.i(466895),h=a.i(830098),i=a.i(69309),j=a.i(932298),k=a.i(702833),l=a.i(567964),m=a.i(154003),n=a.i(742173);let o=({style:a})=>(0,b.jsx)(f.f,{style:{color:"var(--privy-color-error)",...a}}),p={google:{name:"Google",component:e.b},discord:{name:"Discord",component:e.D},github:{name:"Github",component:e.G},linkedin:{name:"LinkedIn",component:e.L},twitter:{name:"Twitter",component:e.a},spotify:{name:"Spotify",component:e.S},instagram:{name:"Instagram",component:e.I},tiktok:{name:"Tiktok",component:e.T},line:{name:"LINE",component:g.L},twitch:{name:"Twitch",component:g.T},apple:{name:"Apple",component:e.A},telegram:{name:"Telegram",component:h.T}},q=({iconUrl:a,...b})=>c.default.createElement("svg",{width:"33",height:"32",viewBox:"0 0 33 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...b},c.default.createElement("foreignObject",{x:"2",y:"2",width:"29",height:"28"},c.default.createElement("img",{src:a,width:"29",height:"28",style:{display:"block",objectFit:"contain",borderRadius:"4px"},alt:"Provider icon"}))),r=(a,b)=>{if(a in p)return p[a];if((0,d.q)(a)&&b){let d=b.find(b=>b.provider===a);if(d)return{name:d.provider_display_name,component:a=>c.default.createElement(q,{...a,iconUrl:d.provider_icon_url})}}return{name:"Unknown",component:o}},s=({providerName:a,ProviderLogo:c,success:d,errorMessage:e,onRetry:f})=>{let g=d?`Successfully connected with ${a}`:e?e.message:`Verifying connection to ${a}`;return(0,b.jsx)(l.S,{title:g,subtitle:d?"You're good to go!":e?e.detail:"Just a few moments more",icon:c,iconVariant:"loading",iconLoadingStatus:{success:d,fail:!!e},secondaryCta:e?.retryable&&f?{label:"Retry",onClick:f}:void 0,watermark:!0})},t={component:()=>{let{authenticated:a,logout:e,ready:f,user:g}=(0,d.a)(),{setModalData:h,navigate:l,resetNavigation:o}=(0,d.b)(),p=(0,d.u)(),{getAuthMeta:q,initLoginWithOAuth:t,loginWithOAuth:u,updateWallets:v,setReadyToTrue:w,closePrivyModal:x,createAnalyticsEvent:y}=(0,j.u)(),[z,A]=(0,c.useState)(!1),[B,C]=(0,c.useState)(void 0),D=q()?.provider||"google",{name:E,component:F}=r(D,p.customOAuthProviders);return(0,c.useEffect)(()=>{u(D).then(()=>{A(!0),w(!0)}).catch(a=>{if(w(!1),a?.privyErrorCode===i.c.ALLOWLIST_REJECTED)return C(void 0),o(),void l("AllowlistRejectionScreen");if(a?.privyErrorCode===i.c.USER_LIMIT_REACHED)return console.error(new i.e(a).toString()),C(void 0),o(),void l("UserLimitReachedScreen");if(a?.privyErrorCode===i.c.USER_DOES_NOT_EXIST)return C(void 0),o(),void l("AccountNotFoundScreen");if(a?.privyErrorCode===i.c.ACCOUNT_TRANSFER_REQUIRED&&a.data?.data?.nonce)return C(void 0),o(),h({accountTransfer:{nonce:a.data?.data?.nonce,account:a.data?.data?.subject,displayName:a.data?.data?.account?.displayName,linkMethod:q()?.provider,embeddedWalletAddress:a.data?.data?.otherUser?.embeddedWalletAddress,oAuthUserInfo:a.data?.data?.otherUser?.oAuthUserInfo}}),void l("LinkConflictScreen");let{retryable:b,detail:c}=function(a,b,c){let d={detail:"",retryable:!1},e=(0,m.e)(b);if(a?.privyErrorCode===i.c.LINKED_TO_ANOTHER_USER&&(d.detail="This account has already been linked to another user."),a?.privyErrorCode===i.c.INVALID_CREDENTIALS&&(d.retryable=!0,d.detail="Something went wrong. Try again."),a.privyErrorCode===i.c.OAUTH_USER_DENIED&&(d.detail=`Retry and check ${e} to finish connecting your account.`,d.retryable=!0),a?.privyErrorCode===i.c.TOO_MANY_REQUESTS&&(d.detail="Too many requests. Please wait before trying again."),a?.privyErrorCode===i.c.TOO_MANY_REQUESTS&&a.message.includes("provider rate limit")){let a=r(b,c).name;d.detail=`Request limit reached for ${a}. Please wait a moment and try again.`}if(a?.privyErrorCode===i.c.OAUTH_ACCOUNT_SUSPENDED){let a=r(b,c).name;d.detail=`Your ${a} account is suspended. Please try another login method.`}return a?.privyErrorCode===i.c.CANNOT_LINK_MORE_OF_TYPE&&(d.detail="You cannot authorize more than one account for this user."),a?.privyErrorCode===i.c.OAUTH_UNEXPECTED&&b.startsWith("privy:")&&(d.detail="Something went wrong. Please try again."),d}(a,D,p.customOAuthProviders);C({retryable:b,detail:c,message:"Authentication failed"})}).finally(()=>{(0,n.p)()})},[E,D]),(0,c.useEffect)(()=>{if(f&&a&&z&&g){if(p?.legal.requireUsersAcceptTerms&&!g.hasAcceptedTerms){let a=setTimeout(()=>{l("AffirmativeConsentScreen")},d.D);return()=>clearTimeout(a)}if((0,k.s)(g,p.embeddedWallets)){let a=setTimeout(()=>{h({createWallet:{onSuccess:()=>{},onFailure:a=>{console.error(a),y({eventName:"embedded_wallet_creation_failure_logout",payload:{error:a,provider:D,screen:"OAuthStatusScreen"}}),e()},callAuthOnSuccessOnClose:!0}}),l("EmbeddedWalletOnAccountCreateScreen")},d.D);return()=>clearTimeout(a)}{let a=setTimeout(()=>x({shouldCallAuthOnSuccess:!0,isSuccess:!0}),d.D);return v(),()=>clearTimeout(a)}}},[f,a,z,g]),(0,b.jsx)(s,{providerName:E,ProviderLogo:F,success:z,errorMessage:B,onRetry:B?.retryable?()=>{(0,n.p)(),t(D),C(void 0)}:void 0})},isShownBeforeReady:!0};a.s(["OAuthStatusScreen",0,t,"OAuthStatusScreenView",0,s,"default",0,t])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},154003,a=>{a.s(["e",0,function(a){return a.charAt(0).toUpperCase()+a.slice(1)}])},702833,a=>{var b=a.i(742173);a.s(["s",0,(a,c)=>(0,b.s)(a,c.ethereum.createOnLogin)||(0,b.c)(a,c.solana.createOnLogin)])},830098,a=>{var b=a.i(843476);a.s(["T",0,function(a){return(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",...a,children:[(0,b.jsx)("rect",{width:"512",height:"512",rx:"15%",fill:"#37aee2"}),(0,b.jsx)("path",{fill:"#c8daea",d:"M199 404c-11 0-10-4-13-14l-32-105 245-144"}),(0,b.jsx)("path",{fill:"#a9c9dd",d:"M199 404c7 0 11-4 16-8l45-43-56-34"}),(0,b.jsx)("path",{fill:"#f6fbfe",d:"M204 319l135 99c14 9 26 4 30-14l55-258c5-22-9-32-24-25L79 245c-21 8-21 21-4 26l83 26 190-121c9-5 17-3 11 4"})]})}])}]);})()