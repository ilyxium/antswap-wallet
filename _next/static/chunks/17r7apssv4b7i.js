(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,530448,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"}))});a.s(["f",0,c])},679392,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{fillRule:"evenodd",d:"M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",clipRule:"evenodd"}))});a.s(["f",0,c])},663798,851757,a=>{var b=a.i(843476),c=a.i(997053);c.z.label`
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
`;a.s(["C",0,({className:a,checked:c,color:h="var(--privy-color-accent)",...i})=>(0,b.jsx)("label",{children:(0,b.jsxs)(d,{className:a,children:[(0,b.jsx)(f,{checked:c,...i}),(0,b.jsx)(g,{color:h,checked:c,children:(0,b.jsx)(e,{viewBox:"0 0 24 24",children:(0,b.jsx)("polyline",{points:"20 6 9 17 4 12"})})})]})})],663798);var h=a.i(271645);let i=h.forwardRef(function({title:a,titleId:b,...c},d){return h.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:d,"aria-labelledby":b},c),a?h.createElement("title",{id:b},a):null,h.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75"}))});a.s(["f",0,i],851757)},483312,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(683853),e=a.i(69309),f=a.i(932298),g=a.i(89184),h=a.i(357551);let i={component:()=>{let[a,i]=(0,c.useState)(null),[j,k]=(0,c.useState)(!1),[l,m]=(0,c.useState)(null),[n,o]=(0,c.useState)(""),{authenticated:p,user:q}=(0,d.a)(),{client:r,walletProxy:s,refreshSessionAndUser:t,closePrivyModal:u,createAnalyticsEvent:v}=(0,f.u)(),{navigate:w,data:x,onUserCloseViaDialogOrKeybindRef:y}=(0,d.b)(),z=(0,d.u)(),{onSuccess:A,onFailure:B}=x.setWalletPassword,C=(0,d.i)(q),D="user-passcode"===a?.recoveryMethod,E="user-passcode"===C?.recoveryMethod;(0,c.useEffect)(()=>{p||(w("LandingScreen"),B(new e.h("User must be authenticated before setting a password on a Privy wallet")))},[p]);let F=()=>(l?B(l):D?A(a):B(new e.g("Exited before password was added to wallet")),void u({shouldCallAuthOnSuccess:!1}));return y.current=F,(0,b.jsx)(h.S,{appName:z?.name||"privy",config:{initiatedBy:"user",onCancel:F},error:l?"An error has occurred, please try again.":void 0,buttonLoading:j,buttonHideAnimations:!1,password:n,isResettingPassword:E,onPasswordGenerate:()=>o((0,h.g)()),onPasswordChange:o,onSubmit:async()=>{D?(A(a),u({shouldCallAuthOnSuccess:!1})):(k(!0),m(null),await (async()=>{let a=await r.getAccessToken();if(a&&q&&C?.address&&n&&s)try{v({eventName:"embedded_wallet_set_recovery_started",payload:{walletAddress:C.address,existingRecoveryMethod:C.recoveryMethod,targetRecoveryMethod:"user-passcode",isResettingPassword:E}});let{entropyId:b,entropyIdVerifier:c}=(0,g.g)(q);if(!(await s.setRecovery({accessToken:a,entropyId:b,entropyIdVerifier:c,recoveryPassword:n,recoveryMethod:"user-passcode"})).entropyId)return m(new e.g("Error setting password on privy wallet")),void v({eventName:"embedded_wallet_set_recovery_failed",payload:{walletAddress:C.address,existingRecoveryMethod:C.recoveryMethod,targetRecoveryMethod:"user-passcode",isResettingPassword:E,reason:"error setting password"}});let f=await t(),h=(0,d.i)(f);if(!h)return m(new e.g("Error setting password on privy wallet")),void v({eventName:"embedded_wallet_set_recovery_failed",payload:{walletAddress:C.address,existingRecoveryMethod:C.recoveryMethod,targetRecoveryMethod:"user-passcode",isResettingPassword:E,reason:"wallet disconnected"}});i(h),v({eventName:"embedded_wallet_set_recovery_completed",payload:{walletAddress:C.address,existingRecoveryMethod:C.recoveryMethod,targetRecoveryMethod:"user-passcode",isResettingPassword:E}})}catch(a){console.warn(a),m(a instanceof Error?a:Error("Error setting password on privy wallet")),v({eventName:"embedded_wallet_set_password_failed",payload:{walletAddress:C.address,reason:a}})}})(),k(!1))},onClose:F})}};a.s(["EmbeddedWalletPasswordUpdateScreen",0,i,"default",0,i])},810977,a=>{var b=a.i(843476),c=a.i(997053);let d=({title:a,description:c,children:d,...f})=>(0,b.jsx)(e,{...f,children:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h3",{children:a}),"string"==typeof c?(0,b.jsx)("p",{children:c}):c,d]})});(0,c.z)(d)`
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
`;a.s(["C",0,({title:a,description:c,icon:d,children:e,...g})=>(0,b.jsxs)(f,{...g,children:[d||null,(0,b.jsx)("h3",{children:a}),c&&"string"==typeof c?(0,b.jsx)("p",{children:c}):c,e]}),"S",0,d])},942859,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"}))}),d=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"}),b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"}))}),e=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"}))});var f=a.i(997053),g=a.i(197623);let h=f.m`
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.008px;
  text-align: left;
  transition: color 0.1s ease-in;
`,i=f.z.span`
  ${h}
  transition: color 0.1s ease-in;
  color: ${({error:a})=>a?"var(--privy-color-error)":"var(--privy-color-foreground-3)"};
  text-transform: ${({error:a})=>a?"":"capitalize"};

  &[aria-hidden='true'] {
    visibility: hidden;
  }
`,j=f.z.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;
`,k=(0,f.z)(g.P)`
  ${({$hideAnimations:a})=>a&&f.m`
      && {
        transition: none;
      }
    `}
`,l=f.m`
  && {
    width: 100%;
    border-width: 1px;
    border-radius: var(--privy-border-radius-md);
    border-color: var(--privy-color-foreground-3);
    background: var(--privy-color-background);
    color: var(--privy-color-foreground);

    padding: 12px;
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    line-height: 22px; /* 137.5% */
  }
`,m=f.z.input`
  ${l}

  &::placeholder {
    color: var(--privy-color-foreground-3);
    font-style: italic;
    font-size: 14px;
  }

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,n=f.z.div`
  ${l}
`,o=f.z.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: ${({centered:a})=>a?"center":"space-between"};
`,p=f.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 32px 0;
  gap: 4px;

  & h3 {
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
  }

  & p {
    max-width: 300px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }
`,q=f.z.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 1rem;
`,r=f.z.div`
  display: flex;
  text-align: left;
  align-items: center;

  gap: 8px;
  max-width: 300px;

  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.008px;

  margin: 0 8px;
  color: var(--privy-color-foreground-2);

  > :first-child {
    min-width: 24px;
  }
`;f.z.div`
  height: var(--privy-height-modal-full);

  @media (max-width: 440px) {
    height: var(--privy-height-modal-compact);
  }
`;let s=(0,f.z)(g.B)`
  display: flex;
  flex: 1;
  gap: 4px;
  justify-content: center;

  && {
    background: var(--privy-color-background);
    border-radius: var(--privy-border-radius-md);
    border-color: var(--privy-color-foreground-3);
    border-width: 1px;
  }
`,t=f.z.div`
  position: absolute;
  right: 0.5rem;

  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
`,u=(0,f.z)(c)`
  height: 1.25rem;
  width: 1.25rem;
  stroke: var(--privy-color-accent);
  cursor: pointer;

  :active {
    stroke: var(--privy-color-accent-light);
  }
`,v=(0,f.z)(e)`
  height: 1.25rem;
  width: 1.25rem;
  stroke: var(--privy-color-accent);
  cursor: pointer;

  :active {
    stroke: var(--privy-color-accent-light);
  }
`,w=(0,f.z)(d)`
  height: 1.25rem;
  width: 1.25rem;
  stroke: var(--privy-color-accent);
  cursor: pointer;

  :active {
    stroke: var(--privy-color-accent-light);
  }
`,x=f.m`
  border-radius: 8px;
  background: var(--privy-color-foreground-4);
`,y=f.m`
  border-radius: 8px;
  transition: all 0.1s ease-out;
  background: ${({$label:a})=>("Strong"===a?"var(--privy-color-icon-success)":"Medium"===a&&"var(--privy-color-icon-warning)")||"var(--privy-color-icon-error)"};
`,z=f.z.progress`
  height: 4px;
  width: 100%;
  margin: 8px 0;

  /* Neither engine exposes its pseudo-elements until the native widget is opted out of. */
  appearance: none;

  /* Firefox's track, and a fallback under the WebKit bar. */
  ${x}

  &::-webkit-progress-bar {
    ${x}
  }

  &::-webkit-progress-value {
    ${y}
  }

  &::-moz-progress-bar {
    ${y}
  }
`;a.s(["D",0,q,"E",0,j,"H",0,v,"I",0,t,"N",0,k,"P",0,o,"R",0,u,"S",0,w,"a",0,m,"b",0,p,"c",0,i,"d",0,r,"e",0,z,"f",0,n,"g",0,s],942859)}]);})()