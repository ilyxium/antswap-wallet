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
`;a.s(["C",0,function({children:a,iconOnly:c,value:d,hideCopyIcon:f,onCopy:k,iconSize:l=14,...m}){let[n,o]=(0,e.useState)(!1);return(0,b.jsxs)(g,{...m,onClick:()=>{navigator.clipboard.writeText(d||("string"==typeof a?a:"")).then(()=>k?.()).catch(console.error),o(!0),setTimeout(()=>o(!1),1500)},children:[a," ",n?(0,b.jsxs)(h,{children:[(0,b.jsx)(i,{size:l})," ",!c&&"Copied"]}):!f&&(0,b.jsx)(j,{size:l})]})},"a",0,({value:a,includeChildren:c,children:d,...f})=>{let[k,l]=(0,e.useState)(!1),m=()=>{navigator.clipboard.writeText(a).catch(console.error),l(!0),setTimeout(()=>l(!1),1500)};return(0,b.jsxs)(b.Fragment,{children:[c?(0,b.jsx)(g,{...f,onClick:m,children:d}):(0,b.jsx)(b.Fragment,{children:d}),(0,b.jsx)(g,{...f,onClick:m,children:k?(0,b.jsx)(h,{children:(0,b.jsx)(i,{})}):(0,b.jsx)(j,{})})]})}])},587264,823962,a=>{var b=a.i(271645),c=a.i(843476),d=a.i(881262),e=a.i(643531),f=a.i(475254);let g=(0,f.f)("qr-code",[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]);a.s(["f",0,g],823962);var h=a.i(655900),i=a.i(664659),j=a.i(878894);let k=(0,f.f)("info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);var l=a.i(997053),m=a.i(108904),n=a.i(567964),o=a.i(197623),p=a.i(306618),q=a.i(543489),r=a.i(953760),s=a.i(258950),t=a.i(952573),u=a.i(126849);class v extends b.Component{static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(a,b){this.props.onError(a)}componentDidUpdate(a){a.resetKey!==this.props.resetKey&&this.state.hasError&&this.setState({hasError:!1})}render(){return this.state.hasError?null:this.props.children}constructor(...a){super(...a),this.state={hasError:!1}}}function w(a){return a>=1e3?new Intl.NumberFormat("en-US",{maximumFractionDigits:0}).format(Math.round(a)):a>=100?new Intl.NumberFormat("en-US",{maximumFractionDigits:1}).format(a):a>=1?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(a):new Intl.NumberFormat("en-US",{maximumFractionDigits:4}).format(a)}let x=new Set(["ROUTE_UNAVAILABLE","UNEXPECTED_STATE","TIMEOUT_WAITING_FOR_NEXT_ORDER","TIMEOUT_ORDER_COMPLETION","DEPOSIT_FAILED","DEPOSIT_REFUNDED","USER_EXITED","AMOUNT_TOO_LOW","INSUFFICIENT_LIQUIDITY","UNSUPPORTED_CHAIN","UNSUPPORTED_CURRENCY","UNSUPPORTED_ROUTE","NO_SWAP_ROUTES_FOUND","NO_INTERNAL_SWAP_ROUTES_FOUND","NO_QUOTES","SANCTIONED_WALLET_ADDRESS","REFUND_WALLET_CREATION_FAILED","DEPOSIT_ADDRESSES_NOT_ENABLED","NOT_AUTHENTICATED"]),y=l.z.span`
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--privy-color-foreground-3);
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;function z({address:a,onClick:d}){let[e,f]=(0,b.useState)(!1);return(0,c.jsx)(c.Fragment,{children:e?(0,c.jsx)(A,{onClick:()=>f(!1),style:{marginTop:"1.5rem"},children:(0,c.jsx)(p.Q,{url:a,size:312,hideLogo:!0})}):(0,c.jsxs)(B,{title:"Click to copy address",onClick:d,style:{marginTop:"1.5rem"},children:[(0,c.jsxs)(C,{children:[(0,c.jsx)(D,{children:"Deposit address"}),(0,c.jsx)(E,{children:a})]}),(0,c.jsx)(F,{children:(0,c.jsx)(G,{type:"button",onClick:a=>{a.stopPropagation(),f(!0)},children:(0,c.jsx)(g,{size:16,color:"var(--privy-color-icon-muted)"})})})]})})}let A=l.z.div`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  overflow: hidden;
`,B=l.z.div`
  display: flex;
  border-radius: var(--privy-border-radius-md);
  background: var(--privy-color-background-clicked);
  padding: 1rem;
  cursor: pointer;
  gap: 0.5rem;
`,C=l.z.div`
  flex: 1;
  min-width: 0;
  text-align: left;
`,D=l.z.div`
  font-size: 0.75rem;
  color: var(--privy-color-icon-muted);
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,E=l.z.div`
  word-break: break-all;
  font-size: 0.875rem;
  font-family: ui-monospace, monospace;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`,F=l.z.div`
  width: 1.5rem;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  padding-top: 0.25rem;
`,G=l.z.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: none;
    background: transparent;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    border-radius: var(--privy-border-radius-xs);

    &:hover {
      background: var(--privy-color-background);
    }

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`,H=a=>/^0x/i.test(a)||a.length>16;function I({quote:a,selectedCurrency:d,selectedChain:e,destinationSymbol:f,destinationChainName:g,destinationAsset:k}){var l,n;let o,[p,q]=(0,b.useState)(!1),r=d.symbol.toUpperCase(),s=e.displayName,v=(0,b.useRef)(null);return(0,c.jsxs)(J,{children:[(0,c.jsxs)(K,{onClick:(0,b.useCallback)(()=>{let a=document.getElementById("privy-modal-content");a&&(v.current&&clearTimeout(v.current),a.style.transition="none",v.current=setTimeout(()=>{a.style.transition="",v.current=null},160)),q(a=>!a)},[]),children:[(0,c.jsxs)(L,{children:[d.logoURI&&(0,c.jsx)(m.h,{src:d.logoURI,alt:r,style:{width:"2rem",height:"2rem"}}),e.iconUrl&&(0,c.jsx)(M,{src:e.iconUrl,alt:s})]}),(0,c.jsxs)(N,{children:[(0,c.jsx)(O,{children:"You send"}),(0,c.jsxs)(P,{children:[r," on ",s]})]}),(0,c.jsx)(Q,{children:(0,c.jsx)(p?h.f:i.f,{size:16})})]}),(0,c.jsx)(U,{$expanded:p,children:(0,c.jsx)(V,{children:(0,c.jsxs)(R,{children:[a.indicative_rate&&(0,c.jsxs)(m.i,{children:[(0,c.jsx)(m.j,{children:"Conversion rate"}),(0,c.jsxs)(m.k,{style:{display:"flex",alignItems:"center",gap:"0.25rem"},children:[(l=a.indicative_rate,n=f.toUpperCase(),Number.isFinite(o=Number(l))&&0!==o?o>=.01?`1 ${r} ≈ ${w(o)} ${n}`:`${w(1/o)} ${r} ≈ 1 ${n}`:`1 ${r} ≈ ${l} ${n}`),(0,c.jsx)(W,{content:"Estimated rate based on current market conditions. Final execution price may vary depending on transfer size and routing."})]})]}),(0,c.jsxs)(m.i,{children:[(0,c.jsx)(m.j,{children:"Receive"}),(0,c.jsxs)(m.k,{children:[f&&!H(f)?f.toUpperCase():H(k)?(0,u.f)(k):k.toUpperCase(),g?` on ${g}`:""]})]}),null!=a.slippage_bps&&(0,c.jsxs)(m.i,{children:[(0,c.jsx)(m.j,{children:"Max slippage"}),(0,c.jsxs)(m.k,{children:[(a.slippage_bps/100).toFixed(1),"%"]})]}),a.refund_address&&(0,c.jsxs)(m.i,{children:[(0,c.jsx)(m.j,{children:"Refund address"}),(0,c.jsx)(m.k,{children:(0,c.jsx)(t.C,{value:a.refund_address,iconOnly:!0,iconSize:11,children:(0,u.f)(a.refund_address,4,4)})})]})]})})}),(0,c.jsxs)(S,{children:[(0,c.jsx)(j.f,{size:16,color:"var(--privy-color-icon-muted)",style:{flexShrink:0}}),(0,c.jsxs)(T,{children:["Only send ",(0,c.jsx)("strong",{children:r})," on ",(0,c.jsx)("strong",{children:s}),". Other assets may be lost."]})]})]})}let J=l.z.div`
  border-radius: var(--privy-border-radius-md);
  border: 1px solid var(--privy-color-foreground-4);
  overflow: hidden;
`,K=l.z.button`
  && {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--privy-color-foreground);
    outline: none;
    box-shadow: none;

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`,L=l.z.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`,M=(0,l.z)(m.N)`
  && {
    position: absolute;
    top: -0.125rem;
    right: -0.25rem;
    width: 0.75rem;
    height: 0.75rem;
    box-sizing: content-box;
    border: 1.5px solid var(--privy-color-background);
    background-color: var(--privy-color-background);
  }
`,N=l.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,O=l.z.span`
  font-size: 0.75rem;
  color: var(--privy-color-foreground-3);
  line-height: 1rem;
`,P=l.z.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`,Q=l.z.span`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-clicked);
  color: var(--privy-color-foreground-3);
`,R=l.z.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem 0.75rem;

  & > * {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--privy-color-foreground-4);
  }

  & > *:last-child {
    border-bottom: none;
  }
`,S=l.z.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0.75rem 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--privy-border-radius-sm);
  background: var(--privy-color-background-2);
`,T=l.z.span`
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-icon-muted);
  text-align: left;
`,U=l.z.div`
  display: grid;
  grid-template-rows: ${({$expanded:a})=>a?"1fr":"0fr"};
  transition: grid-template-rows 150ms ease-out;
`,V=l.z.div`
  overflow: hidden;
`;function W({content:a}){let[d,e]=(0,b.useState)(!1),{refs:f,floatingStyles:g,context:h}=(0,q.E)({open:d,onOpenChange:e,placement:"top",whileElementsMounted:r.n,middleware:[(0,s.T)(6),(0,s.x)(),(0,s.e)({padding:8})]}),i=(0,q.V)(h,{move:!1,handleClose:(0,q.i)()}),j=(0,q.Z)(h),{getReferenceProps:l,getFloatingProps:m}=(0,q.t)([i,j,(0,q.F)(h),(0,q.H)(h),(0,q.M)(h,{role:"tooltip"})]),{isMounted:n,styles:o}=(0,q.z)(h,{duration:150});return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("button",{ref:f.setReference,type:"button","aria-label":"More information about conversion rate",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"none",background:"none",color:"var(--privy-color-icon-muted)",cursor:"pointer"},...l(),children:(0,c.jsx)(k,{size:14})}),n&&(0,c.jsx)(q.r,{root:document.getElementById("privy-modal-content")??void 0,children:(0,c.jsx)(X,{ref:f.setFloating,style:{...g,...o},...m(),children:a})})]})}let X=l.z.div`
  max-width: 13rem;
  padding: 0.5rem 0.625rem;
  border-radius: var(--privy-border-radius-sm, 0.375rem);
  background: var(--privy-color-foreground);
  color: var(--privy-color-background);
  font-size: 0.6875rem;
  line-height: 1rem;
  font-weight: 400;
  text-align: left;
  z-index: 10;
`,Y=l.z.p`
  && {
    margin: 0.5rem 0 0;
    font-size: 0.6875rem;
    line-height: 1.125rem;
    color: var(--privy-color-icon-muted);
    text-align: center;
  }
`;a.s(["D",0,({quote:a,selectedCurrency:d,selectedChain:f,destinationSymbol:g,destinationChainName:h,destinationAsset:i,onBack:j,onClose:k})=>{let[l,m]=(0,b.useState)(!1),p=d?.symbol?.toUpperCase()??"funds",q=f?.displayName??"",r=async()=>{l||(await navigator.clipboard.writeText(a.deposit_address),m(!0),setTimeout(()=>m(!1),2e3))};return(0,c.jsxs)(n.S,{title:`Send ${p}${q?` on ${q}`:""}`,subtitle:"Send funds to the address below. Conversion and routing handled by Relay.",showBack:!0,onBack:j,showClose:!0,onClose:k,watermark:!1,children:[(0,c.jsx)(I,{quote:a,selectedCurrency:d,selectedChain:f,destinationSymbol:g,destinationChainName:h,destinationAsset:i}),(0,c.jsx)(z,{address:a.deposit_address,onClick:r}),(0,c.jsx)(o.P,{style:{marginTop:"1rem",marginBottom:"0.5rem",...l?{backgroundColor:"var(--privy-color-icon-success)",borderColor:"var(--privy-color-icon-success)"}:{}},onClick:r,children:l?(0,c.jsxs)(c.Fragment,{children:["Copied ",(0,c.jsx)(e.f,{size:16,style:{marginLeft:"0.25rem"}})]}):"Copy address"}),(0,c.jsx)(Y,{children:"Routing and bridging are handled by Relay. Privy does not control execution timing, liquidity, or transaction outcomes."})]})},"a",0,({trackingUrl:a,onViewBlockExplorer:b,onClose:f})=>{let g=a&&b?()=>{b(),window.open(a,"_blank","noopener,noreferrer")}:void 0;return(0,c.jsx)(n.S,{icon:d.f,iconVariant:"subtle",title:"Transfer in progress",subtitle:"Your deposit was received and the transfer is now processing.",showClose:!0,onClose:f,secondaryCta:g?{label:"View on block explorer ↗",onClick:g}:void 0,watermark:!1,children:(0,c.jsxs)(m.T,{children:[(0,c.jsxs)(m.d,{children:[(0,c.jsx)(m.e,{$status:"done",children:(0,c.jsx)(e.f,{size:14,color:"var(--privy-color-icon-success)",strokeWidth:2})}),(0,c.jsx)(m.f,{children:"Deposit received"})]}),(0,c.jsx)(m.g,{}),(0,c.jsxs)(m.d,{children:[(0,c.jsx)(m.e,{$status:"active",children:(0,c.jsx)(y,{})}),(0,c.jsx)(m.f,{children:"Bridging"})]}),(0,c.jsx)(m.g,{}),(0,c.jsxs)(m.d,{children:[(0,c.jsx)(m.e,{$status:"pending"}),(0,c.jsx)(m.f,{children:"Funds arrived"})]})]})})},"b",0,v,"c",0,function(a,b){return a.chains.filter(a=>!0===a.can_be_relay_deposit_source).map(a=>{let c=b.chains[a.caip2];return c?{caip2:a.caip2,displayName:c.displayName,iconUrl:c.iconUrl,vmType:c.vmType,currencyAddress:a.address,currencyDecimals:a.decimals}:null}).filter(a=>null!==a)},"d",0,function(a,b){let c=Number(a);if(!Number.isFinite(c)||0===c)return a;let d=null!=b?c/10**b:c;return d>=1e3?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(d):d>=1?new Intl.NumberFormat("en-US",{maximumFractionDigits:4}).format(d):d>=1e-4?new Intl.NumberFormat("en-US",{maximumFractionDigits:6}).format(d):new Intl.NumberFormat("en-US",{maximumSignificantDigits:4}).format(d)},"e",0,function({address:a,caip2:b,config:c}){for(let d of c.currencies){let c=d.chains.find(c=>c.caip2===b&&c.address.toLowerCase()===a.toLowerCase());if(c)return{symbol:d.symbol.toUpperCase(),decimals:c.decimals}}return{symbol:a,decimals:void 0}},"f",0,function(a,b){let c=b[a];return c?.displayName??c?.display_name??a},"t",0,function(a){return x.has(a)?a:"UNKNOWN_ERROR"},"v",0,function(a,b){if(!a.chains[b.destinationChain])return`Unsupported destination chain: "${b.destinationChain}". Check that the chain is in CAIP-2 format (e.g. "eip155:8453") and is supported for deposit addresses.`;let c=b.destinationCurrency.toLowerCase();return a.currencies.some(a=>a.chains.some(a=>a.caip2===b.destinationChain&&a.address.toLowerCase()===c))?null:`Unsupported destination currency "${b.destinationCurrency}" on chain "${b.destinationChain}". Check that this token address is supported on the specified chain.`}],587264)},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},267978,a=>{var b=a.i(997053);b.z.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,b.z.button`
  padding: 0.25rem;
  height: 30px;
  width: 30px;

  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-full);
  background: var(--privy-color-background-2);
`;let c=b.z.div`
  position: relative;
  display: inline-flex;
  align-items: center;

  &::after {
    content: ' ';
    border-radius: var(--privy-border-radius-full);
    height: 6px;
    width: 6px;
    background-color: var(--privy-color-icon-success);
    position: absolute;
    right: -3px;
    top: -3px;
  }
`,d=b.z.img`
  width: 32px;
  height: 32px;
  border-radius: 0.25rem;
  object-fit: contain;
`,e=b.z.span`
  display: flex;
  gap: 0.25rem;
  align-items: center;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */
  border-radius: var(--privy-border-radius-sm);
  background-color: var(--privy-color-background-2);

  svg {
    width: 100%;
    max-width: 1rem;
    max-height: 1rem;
    stroke-width: 2;
  }
`,f=b.z.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 24rem;
  overflow-y: scroll;

  &::-webkit-scrollbar {
    display: none;
  }

  scrollbar-gutter: stable both-edges;
  scrollbar-width: none;
  -ms-overflow-style: none;

  ${a=>"light"===a.$colorScheme?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;":"dark"===a.$colorScheme?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;":void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
`;a.s(["C",0,e,"S",0,f,"W",0,d,"a",0,c])},108904,a=>{var b=a.i(997053),c=a.i(94300),d=a.i(567964);let e=(0,b.z)(d.S)`
  #privy-content-footer-container {
    margin-top: 0;
  }
`,f=b.z.p`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: var(--privy-color-foreground-3);
  margin: 0.25rem 0 0;
`,g=b.z.img`
  width: 2rem;
  height: 2rem;
  border-radius: var(--privy-border-radius-full);
  object-fit: cover;
  flex-shrink: 0;
`,h=b.z.img`
  width: 2rem;
  height: 2rem;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
`,i=b.z.span`
  font-weight: 500;
`,j=b.z.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground-3);
  margin-left: auto;
`,k=b.z.span`
  width: 2rem;
  height: 2rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-2);
  color: var(--privy-color-icon-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;

  svg {
    width: 1.125rem;
    height: 1.125rem;
  }
`,l=b.z.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,m=b.z.span`
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--privy-color-foreground-3);
`;b.z.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  min-height: 2.25rem;
  border-radius: 6.25rem;
  border: none;
  background-color: var(--privy-color-background-2);

  input {
    flex: 1;
    border: none;
    outline: none;
    box-shadow: none;
    font-size: 0.875rem;
    line-height: 1.25rem;
    background: transparent;
    color: var(--privy-color-foreground);

    &:focus {
      outline: none;
      box-shadow: none;
    }

    &::placeholder {
      color: var(--privy-color-foreground-3);
    }
  }
`;let n=b.z.button`
  && {
    position: relative;
    width: 100%;
    display: flex;
    gap: 0.75rem;
    align-items: center;
    padding: 0.625rem 0.75rem;
    min-height: 3.5rem;
    border: 1px solid
      ${a=>a.$selected?"var(--privy-color-icon-interactive)":"var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md);
    background-color: ${a=>a.$selected?"var(--privy-color-info-bg)":"transparent"};
    color: var(--privy-color-foreground);
    font-size: 0.875rem;
    line-height: 1.5rem;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      opacity: ${a=>a.$selected?1:.5};
      cursor: not-allowed;
    }

    &:focus {
      outline: none;
      box-shadow: none;
    }

    &:focus-visible {
      box-shadow: var(--privy-shadow-focus-ring);
    }
  }
`,o=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 3rem 0;
`,p=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0.5rem 0;
`,q=b.z.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`,r=b.z.div`
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: ${a=>"done"===a.$status?"var(--privy-color-success-light)":"var(--privy-color-background-2)"};
`,s=b.z.div`
  width: 2px;
  height: 1rem;
  background-color: var(--privy-color-background-2);
  margin-left: 0.6875rem;
`,t=b.z.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground);
`;b.z.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background-2);
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-foreground-3);
`;let u=b.z.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8125rem;
  line-height: 1.25rem;
`,v=b.z.span`
  color: var(--privy-color-foreground);
  font-weight: 400;
`,w=b.z.span`
  color: var(--privy-color-foreground);
  font-weight: 500;
  text-align: right;
  max-width: 60%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,x=(0,b.z)(c.L)`
  && {
    margin-left: auto;
    height: 1.5rem;
    width: 1.5rem;
    border-width: 2px;
    flex-shrink: 0;
  }
`;a.s(["C",0,e,"L",0,o,"M",0,k,"N",0,h,"O",0,n,"S",0,f,"T",0,p,"a",0,l,"b",0,i,"c",0,m,"d",0,q,"e",0,r,"f",0,t,"g",0,s,"h",0,g,"i",0,u,"j",0,v,"k",0,w,"l",0,x,"m",0,j])},245953,(a,b,c)=>{var d={single_source_shortest_paths:function(a,b,c){var e,f,g,h,i,j,k,l={},m={};m[b]=0;var n=d.PriorityQueue.make();for(n.push(b,0);!n.empty();)for(g in f=(e=n.pop()).value,h=e.cost,i=a[f]||{})i.hasOwnProperty(g)&&(j=h+i[g],k=m[g],(void 0===m[g]||k>j)&&(m[g]=j,n.push(g,j),l[g]=f));if(void 0!==c&&void 0===m[c])throw Error(["Could not find a path from ",b," to ",c,"."].join(""));return l},extract_shortest_path_from_predecessor_list:function(a,b){for(var c=[],d=b;d;)c.push(d),a[d],d=a[d];return c.reverse(),c},find_path:function(a,b,c){var e=d.single_source_shortest_paths(a,b,c);return d.extract_shortest_path_from_predecessor_list(e,c)},PriorityQueue:{make:function(a){var b,c=d.PriorityQueue,e={};for(b in a=a||{},c)c.hasOwnProperty(b)&&(e[b]=c[b]);return e.queue=[],e.sorter=a.sorter||c.default_sorter,e},default_sorter:function(a,b){return a.cost-b.cost},push:function(a,b){this.queue.push({value:a,cost:b}),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}};b.exports=d},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},664659,a=>{let b=(0,a.i(475254).f)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);a.s(["f",0,b],664659)},655900,a=>{let b=(0,a.i(475254).f)("chevron-up",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);a.s(["f",0,b],655900)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)},881262,a=>{let b=(0,a.i(475254).f)("hourglass",[["path",{d:"M5 22h14",key:"ehvnwv"}],["path",{d:"M5 2h14",key:"pdyrp9"}],["path",{d:"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",key:"1d314k"}],["path",{d:"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2",key:"1vvvr6"}]]);a.s(["f",0,b],881262)},878894,a=>{let b=(0,a.i(475254).f)("triangle-alert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);a.s(["f",0,b],878894)}]);})()