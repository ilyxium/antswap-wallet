(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,296368,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7.864 4.243A7.5 7.5 0 0 1 19.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 0 0 4.5 10.5a7.464 7.464 0 0 1-1.15 3.993m1.989 3.559A11.209 11.209 0 0 0 8.25 10.5a3.75 3.75 0 1 1 7.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 0 1-3.6 9.75m6.633-4.596a18.666 18.666 0 0 1-2.485 5.33"}))});a.s(["f",0,c])},427538,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(681401);let e=c.z.span`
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
`;a.s(["C",0,({children:a,color:c,isLoading:d,isPulsing:f,...g})=>(0,b.jsx)(e,{$color:c,$isLoading:d,$isPulsing:f,...g,children:a})])},594531,a=>{var b=a.i(843476),c=a.i(263488),d=a.i(271645),e=a.i(997053),f=a.i(683853),g=a.i(742173),h=a.i(932298),i=a.i(233794),j=a.i(126849),k=a.i(197623),l=a.i(427538),m=a.i(259183),n=a.i(290382);let o=(0,d.forwardRef)((a,e)=>{let[m,o]=(0,d.useState)(a.defaultValue||""),[s,t]=(0,d.useState)(""),[u,v]=(0,d.useState)(!1),{authenticated:w}=(0,f.a)(),{initLoginWithEmail:x}=(0,h.u)(),{navigate:y,setModalData:z,currentScreen:A,data:B}=(0,f.b)(),{enabled:C,token:D}=(0,g.a)(),[E,F]=(0,d.useState)(!1),{accountType:G}=(0,i.a)(),H=(0,f.u)(),I=(0,j.v)(m)&&(H.disablePlusEmails&&m.includes("+")?(s||t("Please enter a valid email address without a '+'."),!1):(s&&t(""),!0)),J=u||!I,K=()=>{J||(z({login:B?.login,inlineError:void 0}),!C||D||w?(v(!0),x({email:m,captchaToken:D,disableSignup:B?.login?.disableSignup,withPrivyUi:!0}).then(()=>{y("AwaitingPasswordlessCodeScreen")}).catch(a=>{z({errorModalData:{error:a,previousScreen:A||"LandingScreen"}}),y("ErrorScreen")}).finally(()=>{v(!1)})):(z({captchaModalData:{callback:a=>x({email:m,captchaToken:a,withPrivyUi:!0}),userIntentRequired:!1,onSuccessNavigateTo:"AwaitingPasswordlessCodeScreen",onErrorNavigateTo:"ErrorScreen"}}),y("CaptchaScreen")))};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(p,{children:[s&&(0,b.jsx)(n.E,{style:{display:"block",marginTop:"0.25rem",textAlign:"left"},children:s}),(0,b.jsxs)(q,{stacked:a.stacked,$error:!!s,children:[(0,b.jsx)(r,{children:(0,b.jsx)(c.f,{})}),(0,b.jsx)("input",{ref:e,id:"email-input",className:"login-method-button",type:"email",placeholder:"your@email.com",onFocus:()=>F(!0),onChange:a=>o(a.target.value),onKeyUp:a=>{"Enter"===a.key&&K()},value:m,autoComplete:"email"}),"email"!==G||E?a.stacked?(0,b.jsx)("span",{}):(0,b.jsx)(k.E,{isSubmitting:u,onClick:K,disabled:J,children:"Submit"}):(0,b.jsx)(l.C,{color:"gray",children:"Recent"})]})]}),a.stacked?(0,b.jsx)(k.P,{loadingText:null,loading:u,disabled:J,onClick:K,style:{width:"100%"},children:"Submit"}):null]})}),p=m.I,q=m.E,r=(0,e.z)(i.b)`
  display: inline-flex;
`;a.s(["C",0,o])},430021,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(81039),f=a.i(422749),g=a.i(683853),h=a.i(233794),i=a.i(197623),j=a.i(524086),k=a.i(427538);let l=(0,c.forwardRef)((a,d)=>{let l=(0,g.u)(),[o,p]=(0,c.useState)(!1),{accountType:q}=(0,h.a)(),[r,s]=(0,c.useState)(""),[t,u]=(0,c.useState)(a.defaultCountry??l?.intl.defaultCountry??"US"),v=(0,e.C)(r,t),w=(0,e.M)(t),x=(0,e.o)(t),y=(0,f.f)(t),z=!v,[A,B]=(0,c.useState)(!1),C=y.length,D=b=>{let c=b.target.value;u(c),s(""),a.onChange&&a.onChange({rawPhoneNumber:r,qualifiedPhoneNumber:(0,e.A)(r,c),countryCode:c,isValid:(0,e.C)(r,t)})},E=(b,c)=>{try{let d=b.replace(/\D/g,"")===r.replace(/\D/g,"")?b:w.input(b);s(d),a.onChange&&a.onChange({rawPhoneNumber:d,qualifiedPhoneNumber:(0,e.A)(b,c),countryCode:c,isValid:(0,e.C)(b,c)})}catch(a){console.error("Error processing phone number:",a)}},F=()=>{B(!0);let b=(0,e.A)(r,t);a.onSubmit({rawPhoneNumber:r,qualifiedPhoneNumber:b,countryCode:t,isValid:(0,e.C)(r,t)}).finally(()=>B(!1))};return(0,c.useEffect)(()=>{if(a.defaultValue){let b=(0,e.N)(a.defaultValue);w.reset(),D({target:{value:b.countryCode}}),E(b.phone,b.countryCode)}},[a.defaultValue]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{children:(0,b.jsxs)(n,{$callingCodeLength:C,$stacked:a.stacked,children:[(0,b.jsx)(j.P,{value:t,onChange:D}),(0,b.jsx)("input",{ref:d,id:"phone-number-input",className:"login-method-button",type:"tel",placeholder:x,onFocus:()=>p(!0),onChange:a=>{E(a.target.value,t)},onKeyUp:a=>{"Enter"===a.key&&F()},value:r,autoComplete:"tel"}),"phone"!==q||o||a.hideRecent?a.stacked||a.noIncludeSubmitButton?(0,b.jsx)("span",{}):(0,b.jsx)(i.E,{isSubmitting:A,onClick:F,disabled:z,children:"Submit"}):(0,b.jsx)(k.C,{color:"gray",children:"Recent"})]})}),a.stacked&&!a.noIncludeSubmitButton?(0,b.jsx)(i.P,{loading:A,loadingText:null,onClick:F,disabled:z,children:"Submit"}):null]})}),m=d.z.div`
  width: 100%;
`,n=d.z.label`
  --country-code-dropdown-width: calc(54px + calc(12 * ${a=>a.$callingCodeLength}px));
  --phone-input-extra-padding-left: calc(12px + calc(3 * ${a=>a.$callingCodeLength}px));
  display: block;
  position: relative;
  width: 100%;

  /* Tablet and Up */
  @media (min-width: 441px) {
    --country-code-dropdown-width: calc(52px + calc(10 * ${a=>a.$callingCodeLength}px));
  }

  && > select {
    font-size: 16px;
    height: 24px;
    position: absolute;
    margin: 13px calc(var(--country-code-dropdown-width) / 4);
    line-height: 24px;
    width: var(--country-code-dropdown-width);
    background-color: var(--privy-color-background);
    background-size: auto;
    background-position-x: right;
    cursor: pointer;

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      width: var(--country-code-dropdown-width);
    }

    :focus {
      outline: none;
      box-shadow: none;
    }
  }

  && > input {
    font-size: 16px;
    line-height: 24px;
    color: var(--privy-color-foreground);

    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    padding: 12px 88px 12px
      calc(var(--country-code-dropdown-width) + var(--phone-input-extra-padding-left));
    padding-right: ${a=>a.$stacked?"16px":"88px"};
    flex-grow: 1;
    background: var(--privy-color-background);
    border: 1px solid var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
    width: 100%;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }

    :autofill,
    :-webkit-autofill {
      background: var(--privy-color-background);
    }

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      padding-right: 78px;
    }
  }

  && > :last-child {
    right: 16px;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > button:last-child {
    right: 0;
    line-height: 24px;
    padding: 13px 17px;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }
  }

  && > input::placeholder {
    color: var(--privy-color-foreground-3);
  }
`;a.s(["C",0,l])},765808,a=>{var b=a.i(843476),c=a.i(271645);let d=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"}))});var e=a.i(997053),f=a.i(615146),g=a.i(400212),h=a.i(683853),i=a.i(126849),j=a.i(932298),k=a.i(742173),l=a.i(127012),m=a.i(233794),n=a.i(94300),o=a.i(917043),p=a.i(263488),q=a.i(826707);let r=(0,a.i(475254).f)("circle-user",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}],["path",{d:"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662",key:"154egf"}]]);var s=a.i(594531),t=a.i(427538),u=a.i(141434),v=a.i(81039),w=a.i(974935),x=a.i(296368),y=a.i(368425),z=a.i(430021),A=a.i(892770),B=a.i(466895),C=a.i(830098),D=a.i(646390),E=a.i(567964);let F=()=>{let a=(0,h.u)(),d=a?.appearance?.logo,e=`${a?.name} logo`,f={maxHeight:"90px",maxWidth:"180px"};return d?"string"==typeof d?(0,b.jsx)("img",{src:d,alt:e,style:f}):"svg"===d.type||"img"===d.type?c.default.cloneElement(d,{alt:e,style:f}):(console.warn("`config.appearance.logo` must be a string, or an SVG / IMG element. Nothing will be rendered."),null):null},G=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0;
  flex-grow: 1;
  justify-content: center;
`,H=({name:a,logoUrl:c,size:d="38px"})=>"string"==typeof c?(0,b.jsx)("img",{src:c,alt:`${a??"Provider app"} logo`,style:{width:d,height:d,maxHeight:"90px",maxWidth:"180px",borderRadius:"8px"}}):(0,b.jsx)("span",{}),I=({appId:a})=>{let[d,e]=(0,c.useState)(void 0),{startCrossAppAuthFlow:f}=(0,o.e)(),{authenticated:g}=(0,h.a)(),{data:i}=(0,h.b)(),{client:k}=(0,j.u)();return(0,c.useEffect)(()=>{(async()=>{k&&e(await k.getCrossAppProviderDetails(a))})()},[k]),(0,b.jsx)(m.L,{onClick:()=>f({appId:a,action:g?"link":"login",disableSignup:i?.login?.disableSignup}),disabled:!d,children:d?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m.b,{$fullSize:!0,children:(0,b.jsx)(H,{name:d.name,logoUrl:d.icon_url||void 0,size:"32px"})}),d.name]}):(0,b.jsx)(n.B,{})})},J=({isEditable:a,setIsEditable:d,defaultValue:e})=>{let f=(0,c.useRef)(null);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m.H,{$if:!a,children:(0,b.jsx)(s.C,{ref:f,defaultValue:e})}),(0,b.jsx)(m.H,{$if:a,children:(0,b.jsxs)(m.L,{onClick:()=>{d(),setTimeout(()=>{f.current?.focus()},0)},children:[(0,b.jsx)(m.b,{children:(0,b.jsx)(p.f,{})}),"Continue with Email"]})})]})},K=()=>{let[a,d]=(0,c.useState)(!1),{currentScreen:e,navigate:f,setModalData:g,data:i}=(0,h.b)(),{enabled:l,token:o}=(0,k.a)(),{initLoginWithFarcaster:p}=(0,j.u)(),{accountType:q}=(0,m.a)();return(0,b.jsxs)(m.L,{onClick:async()=>{d(!0);try{l&&!o?(g({captchaModalData:{callback:a=>p(a,i?.login?.disableSignup),userIntentRequired:!0,onSuccessNavigateTo:"FarcasterConnectStatusScreen",onErrorNavigateTo:"ErrorScreen"}}),f("CaptchaScreen")):(await p(o,i?.login?.disableSignup),f("FarcasterConnectStatusScreen"))}catch(a){g({errorModalData:{error:a,previousScreen:e||"LandingScreen"}}),f("ErrorScreen")}finally{d(!1)}},disabled:!1,children:[(0,b.jsx)(u.F,{width:32,height:32})," Farcaster",a&&(0,b.jsx)(n.B,{}),"farcaster"===q&&(0,b.jsx)(L,{color:"gray",children:"Recent"})]})},L=(0,e.z)(t.C)`
  margin-left: auto;
`,M=({...a})=>(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"25",height:"25",viewBox:"0 0 25 25",fill:"none",...a,children:[(0,b.jsxs)("g",{clipPath:"url(#clip0_2856_1743)",children:[(0,b.jsx)("path",{d:"M22.1673 8.24075V16.3642C22.1673 17.3256 21.3421 18.105 20.3241 18.105H17.0028M22.1673 8.24075C22.1673 7.27936 21.3421 6.5 20.3241 6.5H11.5302M22.1673 8.24075V8.42852C22.1673 9.03302 21.8352 9.59423 21.2901 9.91105L15.1463 13.4818C14.5539 13.8261 13.8067 13.8261 13.2143 13.4818L10.1621 11.5401",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,b.jsx)("path",{d:"M3.12913 6.64816C0.508085 12.9507 3.49251 20.1847 9.79504 22.8057L11.5068 23.5176C12.4522 23.9108 13.7783 23.2222 14.1714 22.2768L14.6054 21.2333C14.7687 20.8406 14.6438 20.3871 14.3024 20.1334L11.2872 17.8927C10.9878 17.6702 10.5843 17.6488 10.2632 17.8384L9.11575 18.5156C8.78274 18.7121 8.3597 18.6844 8.07552 18.4221C5.94293 16.4542 4.77629 13.6264 4.90096 10.7273C4.91757 10.3409 5.19796 10.023 5.57269 9.92753L6.86381 9.59869C7.22522 9.50664 7.49627 9.20696 7.55169 8.83815L8.10986 5.12321C8.17306 4.70259 7.94188 4.29293 7.54915 4.1296L6.50564 3.69564C5.56026 3.30248 4.23416 3.99103 3.84101 4.9364L3.12913 6.64816Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,b.jsx)("defs",{children:(0,b.jsx)("clipPath",{id:"clip0_2856_1743",children:(0,b.jsx)("rect",{x:"0.5",y:"0.5",width:"24",height:"24",rx:"6",fill:"white"})})})]}),N=({chainType:a,withPadding:c})=>{let d="";return d="ethereum-only"===a||"ethereum-and-solana"===a?"Rainbow, Phantom, or Coinbase Wallet":"Phantom or Solflare",(0,b.jsx)(m.E,{$withPadding:c,children:(0,b.jsxs)(m.d,{children:[(0,b.jsx)(w.f,{style:{color:"var(--privy-color-warn)",height:48,width:48}}),(0,b.jsx)("h3",{children:"No wallets available"}),(0,b.jsxs)("p",{children:["Please download an external wallet provider, like ",d,"."]})]})},"empty-wallet-state")},O=()=>{let{enabled:a,token:d}=(0,k.a)(),{navigate:e,setModalData:f,data:g}=(0,h.b)(),i=(0,h.u)(),{initLoginWithPasskey:l}=(0,j.u)(),n=()=>{i.loginConfig.passkeysForSignupEnabled?e("PasskeySelectSignupOrLogin"):(async()=>{a&&!d?(f({passkeyAuthModalData:{passkeySignupFlow:!1},captchaModalData:{callback:a=>l({captchaToken:a,withPrivyUi:!0}),userIntentRequired:!1,onSuccessNavigateTo:"PasskeyStatusScreen",onErrorNavigateTo:"ErrorScreen"}}),e("CaptchaScreen")):(await l({withPrivyUi:!0,captchaToken:d}),f({passkeyAuthModalData:{passkeySignupFlow:!1}}),e("PasskeyStatusScreen"))})()};return 0===(0,c.useMemo)(()=>{let a=g?.login?.loginMethods;return a?a.filter(a=>"passkey"!==a).length:Object.entries(i.loginMethods).filter(([a,b])=>b).filter(([a])=>"passkey"!==a).length},[i.loginMethods,g?.login])?(0,b.jsxs)(m.L,{onClick:n,children:[(0,b.jsx)(x.f,{})," Continue with passkey"]}):(0,b.jsx)(y.L,{as:"button",onClick:n,size:"sm",variant:"navigation",style:{width:"100%",justifyContent:"center"},children:"I have a passkey"})},P=({isEditable:a,setIsEditable:d,defaultValue:e})=>{let f=(0,c.useRef)(null),{authenticated:g}=(0,h.a)(),{navigate:i,setModalData:l,currentScreen:n,data:o}=(0,h.b)(),{initLoginWithSms:p}=(0,j.u)(),{enabled:r,token:s}=(0,k.a)(),{whatsAppEnabled:t}=(0,h.u)();return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m.H,{$if:!a,children:(0,b.jsx)(z.C,{ref:f,onSubmit:async function({qualifiedPhoneNumber:a}){if(!r||s||g)try{await p({phoneNumber:a,captchaToken:s,withPrivyUi:!0,disableSignup:o?.login?.disableSignup}),i("AwaitingPasswordlessCodeScreen")}catch(a){l({errorModalData:{error:a,previousScreen:n||"LandingScreen"}}),i("ErrorScreen")}else l({captchaModalData:{callback:b=>p({phoneNumber:a,captchaToken:b,withPrivyUi:!0,disableSignup:o?.login?.disableSignup}),userIntentRequired:!1,onSuccessNavigateTo:"AwaitingPasswordlessCodeScreen",onErrorNavigateTo:"ErrorScreen"}}),i("CaptchaScreen")},defaultValue:e})}),(0,b.jsx)(m.H,{$if:a,children:(0,b.jsxs)(m.L,{onClick:()=>{d(),setTimeout(()=>{f.current?.focus()},0)},children:[(0,b.jsx)(m.b,{children:(0,b.jsx)(q.f,{})}),"Continue with ",t?"WhatsApp":"SMS"]})})]})},Q={apple:{logo:A.A,displayName:"Apple"},discord:{logo:A.D,displayName:"Discord"},github:{logo:A.G,displayName:"GitHub"},google:{logo:A.b,displayName:"Google"},linkedin:{logo:A.L,displayName:"LinkedIn"},spotify:{logo:A.S,displayName:"Spotify"},instagram:{logo:A.I,displayName:"Instagram"},telegram:{logo:C.T,displayName:"Telegram"},twitter:{logo:A.a,displayName:"Twitter"},tiktok:{logo:A.T,displayName:"TikTok"},line:{logo:B.L,displayName:"LINE"},twitch:{logo:B.T,displayName:"Twitch"}},R=({provider:a})=>{let{enabled:d,token:e}=(0,k.a)(),{currentScreen:f,navigate:g,setModalData:i,data:l}=(0,h.b)(),[n,o]=(0,c.useState)(!1),p=(0,h.u)(),{initLoginWithOAuth:q}=(0,j.u)(),{accountType:r}=(0,m.a)(),s=(0,c.useMemo)(()=>r&&"guest"!==r&&"authorization_key"!==r&&"cross_app"!==r?(0,k.r)(r):null,[r]),{displayName:t,logo:u}=(0,c.useMemo)(()=>{if((0,h.q)(a)){let c=p.customOAuthProviders.find(b=>b.provider===a),d=c.provider_icon_url,e=c.provider_display_name;return{displayName:e,logo:({style:a})=>(0,b.jsx)("img",{alt:`${e} logo`,src:d,style:a})}}return Q[a]},[a,p.customOAuthProviders]);return(0,b.jsxs)(m.L,{onClick:()=>{o(!0),setTimeout(()=>{o(!1)},2e3),d&&!e?(i({captchaModalData:{callback:b=>q(a,b,l?.login?.disableSignup),userIntentRequired:!0,onSuccessNavigateTo:null,onErrorNavigateTo:"ErrorScreen"}}),g("CaptchaScreen")):q(a,void 0,l?.login?.disableSignup).catch(a=>{o(!1),i({errorModalData:{error:a,previousScreen:f||"LandingScreen"}}),g("ErrorScreen")})},disabled:n,children:[(0,b.jsx)(m.b,{$fullSize:!0,children:(0,b.jsx)(u,{style:{width:"32px",height:"32px"}})}),t,s?.loginMethod===a&&(0,b.jsx)(S,{color:"gray",children:"Recent"})]})},S=(0,e.z)(t.C)`
  margin-left: auto;
`,T=()=>{let{enabled:a,token:d}=(0,k.a)(),{navigate:e,setModalData:f,data:g}=(0,h.b)(),[i,l]=(0,c.useState)(!1),{initLoginWithTelegram:n}=(0,j.u)(),{accountType:o}=(0,m.a)();async function p(a){try{await n(a,g?.login?.disableSignup),f({telegramAuthModalData:{seamlessAuth:!1}}),e("TelegramAuthScreen")}catch(a){console.error(a),l(!1)}}return(0,b.jsxs)(m.L,{onClick:async function(){(l(!0),a&&!d)?(f({captchaModalData:{callback:p,userIntentRequired:!0,onSuccessNavigateTo:null,onErrorNavigateTo:"ErrorScreen"}}),e("CaptchaScreen")):await p(d)},disabled:i,children:[(0,b.jsx)(C.T,{width:32,height:32}),"Telegram","telegram"===o&&(0,b.jsx)(U,{color:"gray",children:"Recent"})]})},U=(0,e.z)(t.C)`
  margin-left: auto;
`,V=({onClick:a,text:c,icon:d})=>(0,b.jsxs)(m.L,{onClick:a,children:[(0,b.jsx)(m.b,{children:d}),(0,b.jsx)(m.G,{children:c})]}),W=e.z.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`,X=e.z.div`
  margin-bottom: 24px;
`,Y=({mostRecentlyUsedAccountType:a,smsAvailable:b,emailAvailable:c,prefilledType:d})=>c&&("email"===a&&"phone"!==d||"email"===d)||!b||"phone"!==a&&"phone"!==d?"email":"sms",Z=(0,e.z)(a=>{let c=(0,h.u)();return c?.appearance.logo?(0,b.jsx)(G,{...a,children:(0,b.jsx)(F,{})}):null})`
  margin-bottom: 16px;
`;a.s(["C",0,({connectOnly:a})=>{let{closePrivyModal:e,connectors:n}=(0,j.u)(),{data:o,setModalData:p,onUserCloseViaDialogOrKeybindRef:q,navigate:r}=(0,h.b)(),s=(0,h.u)(),t=s.appearance.palette.colorScheme,{accountType:u,walletClientType:v}=(0,m.a)(),w=(0,c.useMemo)(()=>u&&"guest"!==u&&"authorization_key"!==u&&"cross_app"!==u?(0,k.r)(u):null,[u]),x=s.loginMethodsAndOrder?.primary??[],y=s.loginMethodsAndOrder?.overflow??[],z=(0,c.useMemo)(()=>[...x,...y],[x,y]),A=s.loginMethods.passkey,B=o?.login,C=[];v&&z.includes(v)?C.push(v):u&&z.includes(w?.loginMethod)&&C.push(w?.loginMethod);let[D,E]=(0,c.useState)("default"),[F,G]=(0,c.useState)(Y({mostRecentlyUsedAccountType:u,smsAvailable:z.includes("sms"),emailAvailable:z.includes("email"),prefilledType:B?.prefill?.type}));(0,c.useEffect)(()=>{G(Y({mostRecentlyUsedAccountType:u,smsAvailable:z.includes("sms"),emailAvailable:z.includes("email"),prefilledType:B?.prefill?.type}))},[z,u]),(0,c.useEffect)(()=>{"phone"===u&&G("sms");let a=z.indexOf("sms"),b=z.indexOf("email");a>-1&&a<b&&G("sms")},[u,x,y]);let H=()=>{e({shouldCallAuthOnSuccess:!0}),setTimeout(()=>{E("default")},150)};q.current=H;let{listings:L}=(0,i.q)(),M=c=>{if("email"===c)return(0,b.jsx)(J,{isEditable:"email"===F,setIsEditable:()=>{G("email")},defaultValue:"email"===B?.prefill?.type?B.prefill.value:void 0},c);if("sms"===c)return(0,b.jsx)(P,{isEditable:"sms"===F,setIsEditable:()=>{G("sms")},defaultValue:"phone"===B?.prefill?.type?B.prefill.value:void 0},c);if("apple"===c)return(0,b.jsx)(R,{provider:"apple"},c);if("discord"===c)return(0,b.jsx)(R,{provider:"discord"},c);if("farcaster"===c)return(0,b.jsx)(K,{},c);if("github"===c)return(0,b.jsx)(R,{provider:"github"},c);if("google"===c)return(0,b.jsx)(R,{provider:"google"},c);if("linkedin"===c)return(0,b.jsx)(R,{provider:"linkedin"},c);if("spotify"===c)return(0,b.jsx)(R,{provider:"spotify"},c);if("instagram"===c)return(0,b.jsx)(R,{provider:"instagram"},c);if("tiktok"===c)return(0,b.jsx)(R,{provider:"tiktok"},c);if("line"===c)return(0,b.jsx)(R,{provider:"line"},c);if("twitch"===c)return(0,b.jsx)(R,{provider:"twitch"},c);if("twitter"===c)return(0,b.jsx)(R,{provider:"twitter"},c);if("telegram"===c)return s.loginConfig.telegramHasHmacCredentials?(0,b.jsx)(T,{},c):(0,b.jsx)(R,{provider:"telegram"},c);if(c.startsWith("privy:"))return(0,b.jsx)(I,{appId:c.replace("privy:","")},c);let d=s.appearance.walletChainType,e=new l.W(d,[c]).getWallets(n,L);return e.wallets.map((c,f)=>(0,b.jsx)(l.a,{index:f,data:{wallets:e.wallets,walletChainType:d,handleWalletClick(b){p(a=>({...a,externalConnectWallet:{walletList:z,walletChainType:d,preSelectedWalletId:b.id}})),r(a?"ConnectOnlyLandingScreen":"AuthenticateWithWalletScreen")}}},c.id+f))},N=C.flatMap(M),Q=x.filter(a=>a!==v&&a!==w?.loginMethod).flatMap(M),S=y.filter(a=>a!==v&&a!==w?.loginMethod).flatMap(M),[U,W]=(0,i.y)([...N,...Q,...S],(({primary:a,overflow:b})=>a<5?a:5===a&&0===b?5:4)({primary:Q.length+N.length,overflow:S.length}));return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g.M,{title:s.appearance.landingHeader,onClose:H,backFn:"default"===D?void 0:()=>{E("default")}}),"default"===D&&(0,b.jsx)(Z,{}),"default"===D&&("string"==typeof s.appearance.loginMessage?(0,b.jsx)(m.S,{children:s.appearance.loginMessage}):s.appearance.loginMessage),(0,b.jsx)(m.A,{style:{overflow:"hidden"},children:(0,b.jsxs)(m.f,{$colorScheme:t,children:["default"===D&&(0,b.jsxs)(b.Fragment,{children:[U,W.length>0&&(0,b.jsx)(V,{text:"More options",icon:(0,b.jsx)(d,{}),onClick:()=>E("overflow")})]}),"overflow"===D&&(0,b.jsx)(b.Fragment,{children:W}),A&&"default"===D&&(0,b.jsx)(O,{})]})}),s&&(0,b.jsx)(f.T,{app:s}),(0,b.jsx)(f.B,{})]})},"L",0,({connectOnly:a})=>{let{closePrivyModal:d}=(0,j.u)(),{data:e,setModalData:g,onUserCloseViaDialogOrKeybindRef:n,navigate:o}=(0,h.b)(),s=(0,h.u)(),t=e?.login,u=s.appearance.walletList,w=t?.walletChainType??s.appearance.walletChainType,{accountType:x,walletClientType:y,chainType:z}=(0,m.a)(),A=(0,c.useMemo)(()=>x&&"guest"!==x&&"authorization_key"!==x&&"cross_app"!==x?(0,k.r)(x):null,[x]),{email:B,sms:C,google:G,twitter:H,discord:L,github:Q,spotify:S,instagram:U,tiktok:Z,line:$,twitch:_,linkedin:aa,apple:ab,wallet:ac,farcaster:ad,telegram:ae}=(0,c.useMemo)(()=>t?.loginMethods?(0,v.E)(t.loginMethods,!0):null,[t])??s.loginMethods,{wallets:af}=(0,l.u)({enabled:(0,i.r)(ac?u:[]),walletList:u,walletChainType:w}),ag=s.customOAuthProviders,ah=s.crossAppProviders,{passkey:ai}=s.loginMethods,aj=[B&&"email",C&&"sms",G&&"google",H&&"twitter",L&&"discord",Q&&"github",S&&"spotify",U&&"instagram",Z&&"tiktok",$&&"line",_&&"twitch",aa&&"linkedin",ab&&"apple",ad&&"farcaster",ae&&"telegram",...ag.map(a=>a.provider),...ah].filter(a=>!!a),ak=aj.length>0,al=(0,c.useMemo)(()=>ac&&!ak?"web3-first":ac&&s?.appearance.loginGroupPriority||"web2-first",[ac,ak,s?.appearance.loginGroupPriority]),am=s?.appearance.hideDirectWeb2Inputs,[an,ao]=(0,c.useState)("default"),[ap,aq]=(0,c.useState)(Y({mostRecentlyUsedAccountType:x,smsAvailable:C,emailAvailable:B,prefilledType:t?.prefill?.type}));(0,c.useEffect)(()=>{aq(Y({mostRecentlyUsedAccountType:x,smsAvailable:C,emailAvailable:B,prefilledType:t?.prefill?.type}))},[B,C,x]);let ar=()=>{d({shouldCallAuthOnSuccess:!0}),setTimeout(()=>{ao("default")},150)};n.current=ar;let as=[];y&&ac?as.push(y):A?.loginMethod&&aj.includes(A.loginMethod)&&as.push(A.loginMethod);let at=c=>{if("email"===c)return(0,b.jsx)(J,{isEditable:"email"===ap,setIsEditable:()=>{aq("email")},defaultValue:"email"===t?.prefill?.type?t.prefill.value:void 0},c);if("sms"===c)return(0,b.jsx)(P,{isEditable:"sms"===ap,setIsEditable:()=>{aq("sms")},defaultValue:"phone"===t?.prefill?.type?t.prefill.value:void 0},c);if("apple"===c)return(0,b.jsx)(R,{provider:"apple"},c);if("discord"===c)return(0,b.jsx)(R,{provider:"discord"},c);if("farcaster"===c)return(0,b.jsx)(K,{},c);if("github"===c)return(0,b.jsx)(R,{provider:"github"},c);if("google"===c)return(0,b.jsx)(R,{provider:"google"},c);if("linkedin"===c)return(0,b.jsx)(R,{provider:"linkedin"},c);if("tiktok"===c)return(0,b.jsx)(R,{provider:"tiktok"},c);if("line"===c)return(0,b.jsx)(R,{provider:"line"},c);if("twitch"===c)return(0,b.jsx)(R,{provider:"twitch"},c);if("spotify"===c)return(0,b.jsx)(R,{provider:"spotify"},c);if("instagram"===c)return(0,b.jsx)(R,{provider:"instagram"},c);if("twitter"===c)return(0,b.jsx)(R,{provider:"twitter"},c);if("telegram"===c)return s.loginConfig.telegramHasHmacCredentials?(0,b.jsx)(T,{},c):(0,b.jsx)(R,{provider:"telegram"},c);if((0,h.q)(c))return(0,b.jsx)(R,{provider:c},c);if(c.startsWith("privy:")){let a=c.split(":")[1];if(!a)throw Error("Invalid cross-app provider format. App ID missing.");return(0,b.jsx)(I,{appId:a},c)}let d=af.findIndex(({id:a})=>a===l.W.normalize(c)),e="solana"===z?"solana-only":"ethereum-only";return(0,b.jsx)(l.a,{recent:!0,index:d,data:{wallets:af,walletChainType:e,handleWalletClick(b){g(a=>({...a,externalConnectWallet:{walletList:u,walletChainType:e,preSelectedWalletId:b.id}})),o(a?"ConnectOnlyLandingScreen":"AuthenticateWithWalletScreen")}}})},au=af.filter(a=>a.id!==l.W.normalize(y||"")),av=au.map((c,d)=>(0,b.jsx)(l.a,{index:d,data:{walletChainType:w,wallets:au,handleWalletClick(b){g(a=>({...a,externalConnectWallet:{walletList:u,walletChainType:w,preSelectedWalletId:b.id}})),o(a?"ConnectOnlyLandingScreen":"AuthenticateWithWalletScreen")}}},c.id)),aw=aj.filter(a=>a!==A?.loginMethod).flatMap(at),ax=as.flatMap(at);"web3-first"===al&&"default"===an?av.unshift(...ax):"web2-first"===al&&aw.unshift(...ax);let ay="web2-overflow"===an?()=>ao("default"):void 0,az=aj.filter(a=>"email"!==a&&"sms"!==a),aA=(({priority:a,email:b,sms:c,social:d})=>"web2-first"===a?"Other socials":b&&c&&d.length>0||b&&d.length>0?"Log in with email or socials":c&&d.length>0?"Log in with sms or socials":b&&c?"Continue with email or sms":b?"Continue with email":c?"Continue with sms":"Log in with a social account")({priority:al,email:B,sms:C,social:az}),aB=(({priority:a,email:c,sms:d,social:e})=>"web2-first"===a||e.length>0?(0,b.jsx)(r,{}):c&&d?(0,b.jsx)(M,{}):c?(0,b.jsx)(p.f,{}):d?(0,b.jsx)(q.f,{}):null)({priority:al,email:B,sms:C,social:az}),aC=(0,b.jsx)(D.W,{text:(({priority:a})=>"web2-first"===a?"Continue with a wallet":"Other wallets")({priority:al}),onClick:()=>{g({...e,externalConnectWallet:{walletChainType:t?.walletChainType??s.appearance.walletChainType}}),o(a?"ConnectOnlyLandingScreen":"AuthenticateWithWalletScreen")}}),aD=(0,b.jsx)(V,{text:aA,icon:aB,onClick:()=>ao("web2-overflow")}),aE=+!am,aF=ac&&av.length>0,aG=0===aw.length&&ac&&0===av.length,aH=5-!!aF,aI="default"===an&&s?.appearance.logo,aJ="default"===an&&s.appearance.loginMessage;return(0,b.jsxs)(E.S,{title:s.appearance.landingHeader,icon:aI?(0,b.jsx)(F,{}):void 0,iconVariant:aI?"logo":void 0,onClose:ar,showClose:!0,onBack:ay,showBack:!!ay,helpText:s||ai&&"default"===an?(0,b.jsxs)(b.Fragment,{children:[ai&&"default"===an&&!s.globalDisablePasskeys&&(0,b.jsx)(O,{}),s&&(0,b.jsx)(f.T,{app:s})]}):void 0,watermark:!0,children:[aJ&&("string"==typeof s.appearance.loginMessage?(0,b.jsx)(W,{children:s.appearance.loginMessage}):(0,b.jsx)(X,{children:s.appearance.loginMessage})),(0,b.jsx)(m.f,{$colorScheme:s.appearance.palette.colorScheme,children:"default"===an&&"web2-first"===al?(0,b.jsxs)(b.Fragment,{children:[aw.length>aH?aw.slice(0,aH-1):aw,aw.length>aH&&aD,aF&&aC,aG&&(0,b.jsx)(N,{chainType:s.appearance.walletChainType})]}):"default"===an&&"web3-first"===al?(0,b.jsxs)(b.Fragment,{children:[ac&&(0,b.jsxs)(b.Fragment,{children:[av.length>aH?av.slice(0,aH-1):av,av.length>aH&&aC]}),aw.length>aE&&aD,aw.length===aE&&aw[0],aG&&(0,b.jsx)(N,{chainType:s.appearance.walletChainType})]}):"web2-overflow"===an?(0,b.jsx)(b.Fragment,{children:"web3-first"===al?aw:aw.slice(3)}):null})]})}],765808)},259183,a=>{var b=a.i(997053),c=a.i(290382);let d=b.z.label`
  display: block;
  position: relative;
  width: 100%;
  height: 56px;

  && > :first-child {
    position: absolute;
    left: 0.75em;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > input {
    font-size: 16px;
    line-height: 24px;
    color: var(--privy-color-foreground);

    padding: 12px 88px 12px 52px;
    flex-grow: 1;
    background: var(--privy-color-background);
    border: 1px solid
      ${({$error:a})=>a?"var(--privy-color-error) !important":"var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md);
    width: 100%;
    height: 100%;

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      padding-right: 78px;
    }

    :focus {
      outline: none;
      border-color: ${({$error:a})=>a?"var(--privy-color-error) !important":"var(--privy-color-accent-light)"};
      box-shadow: ${({$error:a})=>a?"none":"0 0 0 1px var(--privy-color-accent-light)"};
    }

    :autofill,
    :-webkit-autofill {
      background: var(--privy-color-background);
    }

    && > input::placeholder {
      color: var(--privy-color-foreground-3);
    }
    &:disabled {
      opacity: 0.4; /* Make it visually appear disabled */
      cursor: not-allowed; /* Change cursor to not-allowed */
    }
    &:disabled,
    &:disabled:hover,
    &:disabled > span {
      color: var(--privy-color-foreground-3); /* Change text color to grey */
    }
  }

  && > button:last-child {
    right: 0;
    line-height: 24px;
    padding: 16px 17px;
    /* matches the border radius of the input only on the right side where we touch the radius */
    border-radius: 0 var(--privy-border-radius-md) var(--privy-border-radius-md) 0;

    :focus {
      outline: none;
    }
    &:disabled {
      opacity: 0.4; /* Make it visually appear disabled */
      cursor: not-allowed; /* Change cursor to not-allowed */
    }
    &:disabled,
    &:disabled:hover,
    &:disabled > span {
      color: var(--privy-color-foreground-3); /* Change text color to grey */
    }
  }
`,e=(0,b.z)(d)`
  background-color: var(--privy-color-background);
  transition: background-color 200ms ease;
`,f=(0,b.z)(d)`
  && > input {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    padding-right: ${a=>a.$stacked?"16px":"88px"};

    border: 1px solid
      ${({$error:a})=>a?"var(--privy-color-error) !important":"var(--privy-color-foreground-4)"};

    && > input::placeholder {
      color: var(--privy-color-foreground-3);
    }
  }

  && > :last-child {
    right: 16px;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > button:last-child {
    right: 0;
    line-height: 24px;
    padding: 16px 17px;

    :focus {
      outline: none;
    }
  }
`,g=b.z.div`
  width: 100%;

  /* Add styling for the ErrorMessage within EmailInput */
  && > ${c.E} {
    display: block;
    text-align: left;
    padding-left: var(--privy-border-radius-md);
    padding-bottom: 5px;
  }
`;a.s(["E",0,f,"I",0,g,"a",0,e])},290382,a=>{var b=a.i(997053);let c=b.z.span`
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */

  color: var(--privy-color-error);
`;a.s(["E",0,c])},681401,a=>{var b=a.i(997053);let c=b.q`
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
`;a.s(["L",0,d,"s",0,c])},524086,a=>{var b=a.i(843476),c=a.i(81039);a.s(["P",0,({value:a,onChange:d,"aria-label":e})=>(0,b.jsx)("select",{value:a,onChange:d,"aria-label":e,children:c.h.map(a=>(0,b.jsxs)("option",{value:a.code,children:[a.code," +",a.callCode]},a.code))})])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},646390,a=>{var b=a.i(843476),c=a.i(252754),d=a.i(233794);a.s(["W",0,({onClick:a,text:e})=>(0,b.jsxs)(d.L,{onClick:a,children:[(0,b.jsx)(d.b,{children:(0,b.jsx)(c.f,{})}),(0,b.jsx)(d.G,{children:e})]})])},141434,a=>{var b=a.i(843476);a.s(["F",0,a=>(0,b.jsxs)("svg",{width:"33",height:"32",viewBox:"0 0 33 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("rect",{x:"0.5",width:"32",height:"32",rx:"4",fill:"#855DCD"}),(0,b.jsxs)("g",{"clip-path":"url(#clip0_1715_1960)",children:[(0,b.jsx)("path",{d:"M4.5 4H28.5V28H4.5V4Z",fill:"#855DCD"}),(0,b.jsx)("path",{d:"M11.1072 8.42105H21.6983V23.5789H20.1437V16.6357H20.1284C19.9566 14.7167 18.3542 13.2129 16.4028 13.2129C14.4514 13.2129 12.849 14.7167 12.6771 16.6357H12.6619V23.5789H11.1072V8.42105Z",fill:"white"}),(0,b.jsx)("path",{d:"M8.28943 10.5725L8.92101 12.7239H9.45542V21.4275C9.1871 21.4275 8.96959 21.6464 8.96959 21.9165V22.5032H8.87242C8.60411 22.5032 8.38659 22.7221 8.38659 22.9922V23.5789H13.8279V22.9922C13.8279 22.7221 13.6104 22.5032 13.3421 22.5032H13.2449V21.9165C13.2449 21.6464 13.0274 21.4275 12.7591 21.4275H12.1761V10.5725H8.28943Z",fill:"white"}),(0,b.jsx)("path",{d:"M20.2408 21.4275C19.9725 21.4275 19.755 21.6464 19.755 21.9165V22.5032H19.6579C19.3895 22.5032 19.172 22.7221 19.172 22.9922V23.5789H24.6133V22.9922C24.6133 22.7221 24.3958 22.5032 24.1275 22.5032H24.0303V21.9165C24.0303 21.6464 23.8128 21.4275 23.5445 21.4275V12.7239H24.0789L24.7105 10.5725H20.8238V21.4275H20.2408Z",fill:"white"})]}),(0,b.jsx)("defs",{children:(0,b.jsx)("clipPath",{id:"clip0_1715_1960",children:(0,b.jsx)("rect",{width:"24",height:"24",fill:"white",transform:"translate(4.5 4)"})})})]})])},830098,a=>{var b=a.i(843476);a.s(["T",0,function(a){return(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",...a,children:[(0,b.jsx)("rect",{width:"512",height:"512",rx:"15%",fill:"#37aee2"}),(0,b.jsx)("path",{fill:"#c8daea",d:"M199 404c-11 0-10-4-13-14l-32-105 245-144"}),(0,b.jsx)("path",{fill:"#a9c9dd",d:"M199 404c7 0 11-4 16-8l45-43-56-34"}),(0,b.jsx)("path",{fill:"#f6fbfe",d:"M204 319l135 99c14 9 26 4 30-14l55-258c5-22-9-32-24-25L79 245c-21 8-21 21-4 26l83 26 190-121c9-5 17-3 11 4"})]})}])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)},263488,a=>{let b=(0,a.i(475254).f)("mail",[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]);a.s(["f",0,b],263488)},826707,a=>{let b=(0,a.i(475254).f)("smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);a.s(["f",0,b],826707)},252754,a=>{let b=(0,a.i(475254).f)("wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);a.s(["f",0,b],252754)}]);})()