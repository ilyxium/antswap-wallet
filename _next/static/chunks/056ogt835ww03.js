(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72903,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))});a.s(["f",0,c])},427538,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(681401);let e=c.z.span`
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
`;a.s(["C",0,({children:a,color:c,isLoading:d,isPulsing:f,...g})=>(0,b.jsx)(e,{$color:c,$isLoading:d,$isPulsing:f,...g,children:a})])},430021,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(81039),f=a.i(422749),g=a.i(683853),h=a.i(233794),i=a.i(197623),j=a.i(524086),k=a.i(427538);let l=(0,c.forwardRef)((a,d)=>{let l=(0,g.u)(),[o,p]=(0,c.useState)(!1),{accountType:q}=(0,h.a)(),[r,s]=(0,c.useState)(""),[t,u]=(0,c.useState)(a.defaultCountry??l?.intl.defaultCountry??"US"),v=(0,e.C)(r,t),w=(0,e.M)(t),x=(0,e.o)(t),y=(0,f.f)(t),z=!v,[A,B]=(0,c.useState)(!1),C=y.length,D=b=>{let c=b.target.value;u(c),s(""),a.onChange&&a.onChange({rawPhoneNumber:r,qualifiedPhoneNumber:(0,e.A)(r,c),countryCode:c,isValid:(0,e.C)(r,t)})},E=(b,c)=>{try{let d=b.replace(/\D/g,"")===r.replace(/\D/g,"")?b:w.input(b);s(d),a.onChange&&a.onChange({rawPhoneNumber:d,qualifiedPhoneNumber:(0,e.A)(b,c),countryCode:c,isValid:(0,e.C)(b,c)})}catch(a){console.error("Error processing phone number:",a)}},F=()=>{B(!0);let b=(0,e.A)(r,t);a.onSubmit({rawPhoneNumber:r,qualifiedPhoneNumber:b,countryCode:t,isValid:(0,e.C)(r,t)}).finally(()=>B(!1))};return(0,c.useEffect)(()=>{if(a.defaultValue){let b=(0,e.N)(a.defaultValue);w.reset(),D({target:{value:b.countryCode}}),E(b.phone,b.countryCode)}},[a.defaultValue]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{children:(0,b.jsxs)(n,{$callingCodeLength:C,$stacked:a.stacked,children:[(0,b.jsx)(j.P,{value:t,onChange:D}),(0,b.jsx)("input",{ref:d,id:"phone-number-input",className:"login-method-button",type:"tel",placeholder:x,onFocus:()=>p(!0),onChange:a=>{E(a.target.value,t)},onKeyUp:a=>{"Enter"===a.key&&F()},value:r,autoComplete:"tel"}),"phone"!==q||o||a.hideRecent?a.stacked||a.noIncludeSubmitButton?(0,b.jsx)("span",{}):(0,b.jsx)(i.E,{isSubmitting:A,onClick:F,disabled:z,children:"Submit"}):(0,b.jsx)(k.C,{color:"gray",children:"Recent"})]})}),a.stacked&&!a.noIncludeSubmitButton?(0,b.jsx)(i.P,{loading:A,loadingText:null,onClick:F,disabled:z,children:"Submit"}):null]})}),m=d.z.div`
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
`;a.s(["C",0,l])},282751,a=>{var b=a.i(843476),c=a.i(269638),d=a.i(871703);let e=(0,a.i(475254).f)("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]);var f=a.i(271645),g=a.i(997053),h=a.i(94300),i=a.i(353349),j=a.i(69309),k=a.i(932298),l=a.i(683853),m=a.i(917043),n=a.i(567964);let o=({passkeys:a,name:e,isLoading:f,errorReason:g,success:h,expanded:i,onLinkPasskey:j,onUnlinkPasskey:k,onExpand:l,onBack:m,onClose:o})=>h?(0,b.jsx)(n.S,{title:"Passkeys updated",icon:c.f,iconVariant:"success",primaryCta:{label:"Done",onClick:o},onClose:o,watermark:!0}):i?(0,b.jsx)(n.S,{icon:d.f,title:"Your passkeys",onBack:m,onClose:o,watermark:!0,children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}):(0,b.jsxs)(n.S,{icon:d.f,title:"Set up passkey verification",subtitle:"Verify with passkey",primaryCta:{label:"Add new passkey",onClick:j,loading:f},onClose:o,watermark:!0,helpText:g||void 0,children:[0===a.length?(0,b.jsx)(u,{}):(0,b.jsx)(p,{children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}),e?(0,b.jsxs)(q,{children:[(0,b.jsx)(r,{children:"New Passkey Name"}),(0,b.jsx)(s,{children:e})]}):null]}),p=g.z.div`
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
`;a.s(["L",0,d,"s",0,c])},479772,a=>{var b=a.i(843476),c=a.i(974935),d=a.i(337025),e=a.i(271645);let f=e.forwardRef(function({title:a,titleId:b,...c},d){return e.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:d,"aria-labelledby":b},c),a?e.createElement("title",{id:b},a):null,e.createElement("path",{fillRule:"evenodd",d:"M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",clipRule:"evenodd"}))}),g=e.forwardRef(function({title:a,titleId:b,...c},d){return e.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:d,"aria-labelledby":b},c),a?e.createElement("title",{id:b},a):null,e.createElement("path",{fillRule:"evenodd",d:"M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm4.125 3a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Zm-3.873 8.703a4.126 4.126 0 0 1 7.746 0 .75.75 0 0 1-.351.92 7.47 7.47 0 0 1-3.522.877 7.47 7.47 0 0 1-3.522-.877.75.75 0 0 1-.351-.92ZM15 8.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15ZM14.25 12a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H15a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15Z",clipRule:"evenodd"}))});var h=a.i(197623),i=a.i(94300),j=a.i(615146),k=a.i(400212),l=a.i(683853),m=a.i(932298),n=a.i(917043),o=a.i(742173),p=a.i(995049),q=a.i(72903),r=a.i(846455),s=a.i(81039),t=a.i(430021),u=a.i(138590),v=a.i(906389);let w=({appName:a,onComplete:c,onReset:d,onClose:f,initEnrollmentWithSms:g,submitEnrollmentWithSms:i})=>{let[m,n]=(0,e.useState)(""),[p,w]=(0,e.useState)(!1),[x,y]=(0,e.useState)(null),[z,A]=(0,e.useState)("enroll"),{promptMfa:B}=(0,o.u)(),C=(0,l.u)();function D(){c()}return x?(0,b.jsx)(v.ErrorScreenView,{allowlistConfig:C.allowlistConfig,error:x,onBack:()=>y(null),onRetry:()=>y(null)}):(0,b.jsxs)(b.Fragment,"enroll"===z?{children:[(0,b.jsx)(k.M,{backFn:d,onClose:f},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(r.f,{})}),(0,b.jsx)(u.T,{children:"Set up SMS verification"}),(0,b.jsxs)(u.S,{children:["We'll text a verification code to this mobile device whenever you use your ",a," ","wallet."]}),(0,b.jsxs)(u.C,{children:[(0,b.jsx)(t.C,{onSubmit:async function({qualifiedPhoneNumber:a}){try{await B(),await g({phoneNumber:a}),n(a),A("verify")}catch(a){if((0,o.k)(a))return;y(a)}},hideRecent:!0}),(0,b.jsxs)(u.a,{children:["By providing your mobile number, you agree to receive text messages from ",C?.name,". Some carrier charges may apply"]})]}),(0,b.jsx)(j.M,{})]}:p?{children:[(0,b.jsx)(k.M,{onClose:D},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(q.f,{})}),(0,b.jsx)(u.T,{children:"SMS verification added"}),(0,b.jsxs)(u.S,{children:["From now on, you'll enter the verification code sent to your mobile device whenever you use your ",a," wallet."]}),(0,b.jsx)(u.B,{children:(0,b.jsx)(h.P,{onClick:D,children:"Done"})}),(0,b.jsx)(j.M,{})]}:{children:[(0,b.jsx)(k.M,{backFn:function(){"verify"===z?A("enroll"):d()},onClose:f},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(r.f,{})}),(0,b.jsx)(u.T,{children:"Enter enrollment code"}),(0,b.jsxs)(u.C,{children:[(0,b.jsx)(u.N,{onChange:async function(a){try{if(!a)return;await i({phoneNumber:m,mfaCode:a}),w(!0)}catch(a){if((0,o.l)(a))throw Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.");if((0,o.m)(a))throw Error("The code you entered is not valid");if((0,o.n)(a))throw Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.");throw(0,o.k)(a)?Error("Verification canceled"):Error("Unknown error")}}}),(0,b.jsxs)(u.S,{children:["To continue, enter the 6-digit code sent to ",(0,b.jsx)("strong",{children:(0,s.r)(m)})]})]}),(0,b.jsx)(j.M,{})]})},x=({onClose:a,onSuccess:m=a,mfaMethods:q,shouldUnlinkOnUnenrollMfa:r})=>{let{user:s,ready:t}=(0,l.a)(),[v,x]=(0,e.useState)(null),y=(0,l.u)(),{promptMfa:z}=(0,o.u)(),[A,B]=(0,e.useState)(!1),[C,D]=(0,e.useState)(null),[E,F]=(0,e.useState)(null),G=()=>{setTimeout(()=>{x(null),D(null)},500)},H=()=>{a(),G()},[I,J]=(0,e.useState)(!1),[K,L]=(0,e.useState)(),M=s?.mfaMethods.includes("sms"),N=!!s?.phone,O=s?.mfaMethods.includes("totp"),P=s?.mfaMethods.includes("passkey"),Q=M||O||P,R=s?.linkedAccounts.filter(a=>"passkey"===a.type).map(a=>a.credentialId)??[];(0,e.useEffect)(()=>{Q&&B(!0)},[Q]);let{unenroll:S,initEnrollmentWithSms:T,submitEnrollmentWithSms:U,submitEnrollmentWithTotp:V,initEnrollmentWithPasskey:W,submitEnrollmentWithPasskey:X,initEnrollmentWithTotp:Y}=(0,n.a)(),Z=()=>{m(),G()};function $(){x(null),D(null)}async function _(){try{return await z(),!0}catch(a){return L(a),!1}}async function aa(a=R){J(!0);try{return!!await _()&&(await W(),await X({credentialIds:a},{removeForLogin:r}),Z(),!0)}catch(a){return L(a),!1}finally{J(!1)}}if(!t||!s||!y)return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{onClose:H},"header"),(0,b.jsx)(u.A,{children:(0,b.jsx)(p.M,{})}),(0,b.jsx)(u.C,{children:(0,b.jsx)(i.L,{})}),(0,b.jsx)(j.M,{})]});if("sms"===v)return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{backFn:$,onClose:H},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(c.f,{})}),(0,b.jsx)(u.T,{children:"Remove SMS verification?"}),(0,b.jsxs)(u.S,{children:["MFA adds an extra layer of security to your ",y?.name," account. Make sure you have other methods to secure your account."]}),(0,b.jsx)(u.B,{children:(0,b.jsx)(h.P,{$warn:!0,onClick:async function(){if(x(null),await _())try{await S("sms")}catch(a){x(null)}},children:"Remove"})}),(0,b.jsx)(j.M,{})]});if("totp"===v)return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{backFn:$,onClose:H},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(c.f,{})}),(0,b.jsx)(u.T,{children:"Remove authenticator app verification?"}),(0,b.jsxs)(u.S,{children:["MFA adds an extra layer of security to your ",y?.name," account. Make sure you have other methods to secure your account."]}),(0,b.jsx)(u.B,{children:(0,b.jsx)(h.P,{$warn:!0,onClick:async function(){if(x(null),await _())try{await S("totp")}catch(a){x(null)}},children:"Remove"})}),(0,b.jsx)(j.M,{})]});if("passkey"===v){let a=r??!0;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{backFn:$,onClose:H},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(c.f,{})}),(0,b.jsx)(u.T,{children:"Are you sure you want to remove this passkey?"}),(0,b.jsx)(u.S,{children:a?"Removing your passkey will remove as both a verification method and a login method.":"Removing your passkey will remove as a verification method."}),(0,b.jsx)(u.B,{children:(0,b.jsx)(h.P,{$warn:!0,onClick:async function(){if(x(null),await _())try{await S("passkey",{removeForLogin:r})}catch(a){x(null)}},children:"Remove"})}),(0,b.jsx)(j.M,{})]})}if(0===q.length&&!Q)return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{onClose:H},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(d.f,{})}),(0,b.jsx)(u.T,{children:"Add more security"}),(0,b.jsxs)(u.S,{children:[y?.name," does not have any verification methods enabled."]}),(0,b.jsx)(u.B,{children:(0,b.jsx)(h.P,{onClick:H,children:"Close"})}),(0,b.jsx)(j.M,{})]});let ab=!Q&&!A;return ab?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{onClose:H},"header"),(0,b.jsx)(u.I,{style:{marginBottom:"1.5rem"},children:(0,b.jsx)(d.f,{})}),(0,b.jsx)(u.T,{children:"Transaction Protection"}),(0,b.jsx)(u.S,{children:"Set up transaction protection to add an extra layer of security to your account"}),(0,b.jsxs)(u.L,{children:[(0,b.jsxs)(u.b,{children:[(0,b.jsx)(u.c,{children:(0,b.jsx)(f,{})}),"Enable 2-Step verification for your ",y?.name," wallet."]}),(0,b.jsxs)(u.b,{children:[(0,b.jsx)(u.c,{children:(0,b.jsx)(g,{})}),"You'll be prompted to authenticate to complete transactions."]})]}),(0,b.jsxs)(u.B,{children:[(0,b.jsx)(h.P,{onClick:()=>B(!0),children:"Continue"}),(0,b.jsx)(h.S,{onClick:H,children:"Not now"})]}),(0,b.jsx)(j.M,{})]}):"sms"===C?(0,b.jsx)(w,{initEnrollmentWithSms:T,submitEnrollmentWithSms:U,appName:y?.name||"Privy",onComplete:Z,onReset:$,onClose:H}):"totp"===C&&E?(0,b.jsx)(p.E,{onClose:H,onReset:$,error:K,submitEnrollmentWithTotp:({mfaCode:a})=>(async function(a){try{return L(void 0),await V({mfaCode:a}),Z()}catch(a){L(a)}finally{x(null)}})(a),totpInfo:{...E,appName:y?.name||"Privy"}}):"passkey"===C?(0,b.jsx)(p.a,{onReset:$,onClose:H,submitEnrollmentWithPasskey:aa}):(0,b.jsx)(p.b,{showIntro:ab,userMfaMethods:s.mfaMethods,appMfaMethods:q,userHasAuthSms:N,backFn:function(){B(!1)},handleSelectMethod:async function(a){if("totp"!==a||await _()){if("totp"===a)return D(a),F(null),void Y().then(a=>{F(a)}).catch(()=>{F(null),$()});if("passkey"===a&&1===R.length)return await aa();D(a)}},isTotpLoading:"totp"===C&&!E,isPasskeyLoading:I,error:K,onClose:H,setRemovingMfaMethod:x})},y={component:()=>{let{data:a,onUserCloseViaDialogOrKeybindRef:c}=(0,l.b)(),{closePrivyModal:d}=(0,m.u)(),e=()=>{d({shouldCallAuthOnSuccess:!0}),a?.mfaEnrollmentFlow?.onClose?.()};c.current=e;let f=a?.mfaEnrollmentFlow;return f?(0,b.jsx)(x,{onClose:e,onSuccess:()=>{a?.mfaEnrollmentFlow?.onSuccess(),e()},mfaMethods:f.mfaMethods,shouldUnlinkOnUnenrollMfa:f.shouldUnlinkOnUnenrollMfa}):null}};a.s(["MfaEnrollmentFlow",0,x,"MfaEnrollmentFlowScreen",0,y,"default",0,y],479772)},524086,a=>{var b=a.i(843476),c=a.i(81039);a.s(["P",0,({value:a,onChange:d,"aria-label":e})=>(0,b.jsx)("select",{value:a,onChange:d,"aria-label":e,children:c.h.map(a=>(0,b.jsxs)("option",{value:a.code,children:[a.code," +",a.callCode]},a.code))})])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},353349,a=>{var b=a.i(843476),c=a.i(37727),d=a.i(643531),e=a.i(271645),f=a.i(997053);let g=f.z.div`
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
`;a.s(["T",0,g,"a",0,({children:a,variant:f="default",icon:g})=>{let j=()=>{switch(f){case"success":return"var(--privy-color-icon-success)";case"error":return"var(--privy-color-icon-error)";default:return"var(--privy-color-icon-muted)"}};return(0,b.jsxs)(i,{children:[(0,b.jsx)(h,{$variant:f,"data-variant":f,children:(()=>{if(g)return e.default.isValidElement(g)?e.default.cloneElement(g,{stroke:j(),strokeWidth:2}):g;switch(f){case"success":default:return(0,b.jsx)(d.f,{size:12,stroke:j(),strokeWidth:3});case"error":return(0,b.jsx)(c.X,{size:12,stroke:j(),strokeWidth:3})}})()}),a]})}])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},269638,a=>{let b=(0,a.i(475254).f)("circle-check-big",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);a.s(["f",0,b],269638)},871703,a=>{let b=(0,a.i(475254).f)("fingerprint-pattern",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]]);a.s(["f",0,b],871703)},37727,a=>{let b=(0,a.i(475254).f)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);a.s(["X",0,b],37727)}]);})()