(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,669475,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053);let e=({style:a,color:c,...d})=>(0,b.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:"1.5",stroke:c||"currentColor",style:{height:"1.5rem",width:"1.5rem",...a},...d,children:(0,b.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4.5 12.75l6 6 9-13.5"})}),f=({color:a,...c})=>(0,b.jsx)("svg",{version:"1.1",id:"Layer_1",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink",x:"0px",y:"0px",viewBox:"0 0 115.77 122.88",xmlSpace:"preserve",...c,children:(0,b.jsx)("g",{children:(0,b.jsx)("path",{fill:a||"currentColor",className:"st0",d:"M89.62,13.96v7.73h12.19h0.01v0.02c3.85,0.01,7.34,1.57,9.86,4.1c2.5,2.51,4.06,5.98,4.07,9.82h0.02v0.02 v73.27v0.01h-0.02c-0.01,3.84-1.57,7.33-4.1,9.86c-2.51,2.5-5.98,4.06-9.82,4.07v0.02h-0.02h-61.7H40.1v-0.02 c-3.84-0.01-7.34-1.57-9.86-4.1c-2.5-2.51-4.06-5.98-4.07-9.82h-0.02v-0.02V92.51H13.96h-0.01v-0.02c-3.84-0.01-7.34-1.57-9.86-4.1 c-2.5-2.51-4.06-5.98-4.07-9.82H0v-0.02V13.96v-0.01h0.02c0.01-3.85,1.58-7.34,4.1-9.86c2.51-2.5,5.98-4.06,9.82-4.07V0h0.02h61.7 h0.01v0.02c3.85,0.01,7.34,1.57,9.86,4.1c2.5,2.51,4.06,5.98,4.07,9.82h0.02V13.96L89.62,13.96z M79.04,21.69v-7.73v-0.02h0.02 c0-0.91-0.39-1.75-1.01-2.37c-0.61-0.61-1.46-1-2.37-1v0.02h-0.01h-61.7h-0.02v-0.02c-0.91,0-1.75,0.39-2.37,1.01 c-0.61,0.61-1,1.46-1,2.37h0.02v0.01v64.59v0.02h-0.02c0,0.91,0.39,1.75,1.01,2.37c0.61,0.61,1.46,1,2.37,1v-0.02h0.01h12.19V35.65 v-0.01h0.02c0.01-3.85,1.58-7.34,4.1-9.86c2.51-2.5,5.98-4.06,9.82-4.07v-0.02h0.02H79.04L79.04,21.69z M105.18,108.92V35.65v-0.02 h0.02c0-0.91-0.39-1.75-1.01-2.37c-0.61-0.61-1.46-1-2.37-1v0.02h-0.01h-61.7h-0.02v-0.02c-0.91,0-1.75,0.39-2.37,1.01 c-0.61,0.61-1,1.46-1,2.37h0.02v0.01v73.27v0.02h-0.02c0,0.91,0.39,1.75,1.01,2.37c0.61,0.61,1.46,1,2.37,1v-0.02h0.01h61.7h0.02 v0.02c0.91,0,1.75-0.39,2.37-1.01c0.61-0.61,1-1.46,1-2.37h-0.02V108.92L105.18,108.92z"})})}),g=d.z.button`
  display: flex;
  align-items: center;
  gap: 6px;

  && {
    margin: 8px 2px;
    font-size: 14px;
    color: ${a=>a.$justCopied?"var(--privy-color-foreground)":a.color||"var(--privy-color-foreground-3)"};
    font-weight: ${a=>a.$justCopied?500:"normal"};
    transition: color 350ms ease;

    :focus,
    :active {
      background-color: transparent;
      border: none;
      outline: none;
      box-shadow: none;
    }

    :hover {
      color: ${a=>a.$justCopied?"var(--privy-color-foreground)":"var(--privy-color-foreground-2)"};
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
`;a.s(["C",0,a=>{let[d,h]=(0,c.useState)(!1);return(0,b.jsxs)(g,{color:a.color,onClick:()=>{h(!0),navigator.clipboard.writeText(a.text),setTimeout(()=>h(!1),1500)},$justCopied:d,children:[d?(0,b.jsx)(e,{style:{height:"14px",width:"14px"},strokeWidth:"2"}):(0,b.jsx)(f,{style:{height:"14px",width:"14px"}}),d?"Copied":"Copy"," ",a.itemName?a.itemName:"to Clipboard"]})}])},468932,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(33750),e=a.i(997053),f=a.i(669475),g=a.i(94300),h=a.i(98474),i=a.i(306618),j=a.i(683853),k=a.i(932298),l=a.i(567964),m=a.i(141434);let n="#8a63d2",o=({appName:a,loading:c,success:e,errorMessage:j,connectUri:k,onBack:o,onClose:v,onOpenFarcaster:w})=>(0,b.jsx)(l.S,d.isMobile||c?d.isIOS?{title:j?j.message:"Add a signer to Farcaster",subtitle:j?j.detail:`This will allow ${a} to add casts, likes, follows, and more on your behalf.`,icon:m.F,iconVariant:"loading",iconLoadingStatus:{success:e,fail:!!j},primaryCta:k&&w?{label:"Open Farcaster app",onClick:w}:void 0,onBack:o,onClose:v,watermark:!0}:{title:j?j.message:"Requesting signer from Farcaster",subtitle:j?j.detail:"This should only take a moment",icon:m.F,iconVariant:"loading",iconLoadingStatus:{success:e,fail:!!j},onBack:o,onClose:v,watermark:!0,children:k&&d.isMobile&&(0,b.jsx)(p,{children:(0,b.jsx)(h.O,{text:"Take me to Farcaster",url:k,color:n})})}:{title:"Add a signer to Farcaster",subtitle:`This will allow ${a} to add casts, likes, follows, and more on your behalf.`,onBack:o,onClose:v,watermark:!0,children:(0,b.jsxs)(q,{children:[(0,b.jsx)(r,{children:k?(0,b.jsx)(i.Q,{url:k,size:275,squareLogoElement:m.F}):(0,b.jsx)(u,{children:(0,b.jsx)(g.L,{})})}),(0,b.jsxs)(s,{children:[(0,b.jsx)(t,{children:"Or copy this link and paste it into a phone browser to open the Farcaster app."}),k&&(0,b.jsx)(f.C,{text:k,itemName:"link",color:n})]})]})}),p=e.z.div`
  margin-top: 24px;
`,q=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`,r=e.z.div`
  padding: 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`,s=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,t=e.z.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`,u=e.z.div`
  position: relative;
  width: 82px;
  height: 82px;
`,v={component:()=>{let{lastScreen:a,navigateBack:d,data:e}=(0,j.b)(),f=(0,j.u)(),{requestFarcasterSignerStatus:g,closePrivyModal:h}=(0,k.u)(),[i,l]=(0,c.useState)(void 0),[m,n]=(0,c.useState)(!1),[p,q]=(0,c.useState)(!1),r=(0,c.useRef)([]),s=e?.farcasterSigner;(0,c.useEffect)(()=>{let a=Date.now(),b=setInterval(async()=>{if(!s?.public_key)return clearInterval(b),void l({retryable:!0,message:"Connect failed",detail:"Something went wrong. Please try again."});"approved"===s.status&&(clearInterval(b),n(!1),q(!0),r.current.push(setTimeout(()=>h({shouldCallAuthOnSuccess:!1,isSuccess:!0}),j.D)));let c=await g(s?.public_key),d=Date.now()-a;"approved"===c.status?(clearInterval(b),n(!1),q(!0),r.current.push(setTimeout(()=>h({shouldCallAuthOnSuccess:!1,isSuccess:!0}),j.D))):d>3e5?(clearInterval(b),l({retryable:!0,message:"Connect failed",detail:"The request timed out. Try again."})):"revoked"===c.status&&(clearInterval(b),l({retryable:!0,message:"Request rejected",detail:"The request was rejected. Please try again."}))},2e3);return()=>{clearInterval(b),r.current.forEach(a=>clearTimeout(a))}},[]);let t="pending_approval"===s?.status?s.signer_approval_url:void 0;return(0,b.jsx)(o,{appName:f.name,loading:m,success:p,errorMessage:i,connectUri:t,onBack:a?d:void 0,onClose:()=>h(),onOpenFarcaster:()=>{t&&(window.location.href=t)}})}};a.s(["FarcasterSignerStatusScreen",0,v,"FarcasterSignerStatusView",0,o,"default",0,v])},98474,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053);let e=d.z.a`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},141434,a=>{var b=a.i(843476);a.s(["F",0,a=>(0,b.jsxs)("svg",{width:"33",height:"32",viewBox:"0 0 33 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("rect",{x:"0.5",width:"32",height:"32",rx:"4",fill:"#855DCD"}),(0,b.jsxs)("g",{"clip-path":"url(#clip0_1715_1960)",children:[(0,b.jsx)("path",{d:"M4.5 4H28.5V28H4.5V4Z",fill:"#855DCD"}),(0,b.jsx)("path",{d:"M11.1072 8.42105H21.6983V23.5789H20.1437V16.6357H20.1284C19.9566 14.7167 18.3542 13.2129 16.4028 13.2129C14.4514 13.2129 12.849 14.7167 12.6771 16.6357H12.6619V23.5789H11.1072V8.42105Z",fill:"white"}),(0,b.jsx)("path",{d:"M8.28943 10.5725L8.92101 12.7239H9.45542V21.4275C9.1871 21.4275 8.96959 21.6464 8.96959 21.9165V22.5032H8.87242C8.60411 22.5032 8.38659 22.7221 8.38659 22.9922V23.5789H13.8279V22.9922C13.8279 22.7221 13.6104 22.5032 13.3421 22.5032H13.2449V21.9165C13.2449 21.6464 13.0274 21.4275 12.7591 21.4275H12.1761V10.5725H8.28943Z",fill:"white"}),(0,b.jsx)("path",{d:"M20.2408 21.4275C19.9725 21.4275 19.755 21.6464 19.755 21.9165V22.5032H19.6579C19.3895 22.5032 19.172 22.7221 19.172 22.9922V23.5789H24.6133V22.9922C24.6133 22.7221 24.3958 22.5032 24.1275 22.5032H24.0303V21.9165C24.0303 21.6464 23.8128 21.4275 23.5445 21.4275V12.7239H24.0789L24.7105 10.5725H20.8238V21.4275H20.2408Z",fill:"white"})]}),(0,b.jsx)("defs",{children:(0,b.jsx)("clipPath",{id:"clip0_1715_1960",children:(0,b.jsx)("rect",{width:"24",height:"24",fill:"white",transform:"translate(4.5 4)"})})})]})])},245953,(a,b,c)=>{var d={single_source_shortest_paths:function(a,b,c){var e,f,g,h,i,j,k,l={},m={};m[b]=0;var n=d.PriorityQueue.make();for(n.push(b,0);!n.empty();)for(g in f=(e=n.pop()).value,h=e.cost,i=a[f]||{})i.hasOwnProperty(g)&&(j=h+i[g],k=m[g],(void 0===m[g]||k>j)&&(m[g]=j,n.push(g,j),l[g]=f));if(void 0!==c&&void 0===m[c])throw Error(["Could not find a path from ",b," to ",c,"."].join(""));return l},extract_shortest_path_from_predecessor_list:function(a,b){for(var c=[],d=b;d;)c.push(d),a[d],d=a[d];return c.reverse(),c},find_path:function(a,b,c){var e=d.single_source_shortest_paths(a,b,c);return d.extract_shortest_path_from_predecessor_list(e,c)},PriorityQueue:{make:function(a){var b,c=d.PriorityQueue,e={};for(b in a=a||{},c)c.hasOwnProperty(b)&&(e[b]=c[b]);return e.queue=[],e.sorter=a.sorter||c.default_sorter,e},default_sorter:function(a,b){return a.cost-b.cost},push:function(a,b){this.queue.push({value:a,cost:b}),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}};b.exports=d}]);})()