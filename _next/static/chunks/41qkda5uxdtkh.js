(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,893796,a=>{"use strict";var b=a.i(843476),c=a.i(271645);let d=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"}))}),e=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"}))});var f=a.i(393794),f=f,g=a.i(997053),h=a.i(81039),i=a.i(197623),j=a.i(615146),k=a.i(400212),l=a.i(355679);let m=(0,g.z)(l.L)`
  cursor: pointer;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: var(--privy-color-accent);
  svg {
    fill: var(--privy-color-accent);
  }
`;var n=a.i(508599),o=a.i(290382),p=a.i(267669),q=a.i(317842),r=a.i(456842),s=a.i(466971),t=a.i(202661),u=a.i(683853),v=a.i(233794),w=a.i(681401),x=a.i(796516),y=a.i(272313),z=a.i(663798),A=a.i(143416),B=a.i(98341),C=a.i(994999),D=a.i(495282),E=a.i(851757);let F=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z"}))});var G=a.i(705630),H=a.i(868920),I=a.i(932298),J=({iconUrl:a,value:c,symbol:d,usdValue:e,nftName:f,nftCount:g,decimals:h,$isLoading:i})=>{if(i)return(0,b.jsx)(K,{$isLoading:i});let j=c&&e&&h?function(a,b,c){let d=parseFloat(a),e=parseFloat(c);if(0===d||0===e||Number.isNaN(d)||Number.isNaN(e))return a;let f=Math.ceil(-Math.log10(.01/(e/d))),g=Math.pow(10,f=Math.max(f=Math.min(f,b),1)),h=+(Math.floor(d*g)/g).toFixed(f).replace(/\.?0+$/,"");return Intl.NumberFormat(void 0,{maximumFractionDigits:b}).format(h)}(c,h,e):c;return(0,b.jsxs)("div",{children:[(0,b.jsxs)(K,{$isLoading:i,children:[a&&(0,b.jsx)(M,{src:a,alt:"Token icon"}),g&&g>1?g+"x":void 0," ",f,j," ",d]}),e&&(0,b.jsxs)(L,{$isLoading:i,children:["$",e]})]})};let K=g.z.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  /**
   * @NOTE This is a code smell anti-pattern for styling components.
   * We are mixing JSX definitions with styled-components CSS definitions.
   * This is not ideal and should be refactored in the future to separate concerns.
   * This is also hard to read, as it makes it difficult to understand the structure
   * of the component and its styles by viewing the JSX.
   */

  ${w.L}
`,L=g.z.span`
  color: var(--privy-color-foreground-2);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  ${w.L}
`,M=g.z.img`
  height: 14px;
  width: 14px;
  margin-right: 4px;
  object-fit: contain;
`,N=a=>{let{chain:c,transactionDetails:d,isTokenContractInfoLoading:e,symbol:f}=a,{action:g,functionName:h}=d;return(0,b.jsx)(y.B,{children:(0,b.jsxs)(n.R,{children:["transaction"!==g&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Action"}),(0,b.jsx)(l.V,{children:h})]}),"mint"===h&&"args"in d&&d.args.filter(a=>a).map((a,d)=>(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:`Param ${d}`}),(0,b.jsx)(l.V,{children:"string"==typeof a&&(0,x.f)(a)?(0,b.jsx)(s.A,{address:a,url:c?.blockExplorers?.default?.url,showCopyIcon:!1}):a?.toString()})]},d)),"setApprovalForAll"===h&&d.operator&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Operator"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:d.operator,url:c?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),"setApprovalForAll"===h&&void 0!==d.approved&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Set approval to"}),(0,b.jsx)(l.V,{children:d.approved?"true":"false"})]}),"transfer"===h||"transferWithMemo"===h||"transferFrom"===h||"safeTransferFrom"===h||"approve"===h?(0,b.jsxs)(b.Fragment,{children:["formattedAmount"in d&&d.formattedAmount&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount"}),(0,b.jsxs)(l.V,{$isLoading:e,children:[d.formattedAmount," ",f]})]}),"tokenId"in d&&d.tokenId&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token ID"}),(0,b.jsx)(l.V,{children:d.tokenId.toString()})]})]}):null,"safeBatchTransferFrom"===h&&(0,b.jsxs)(b.Fragment,{children:["amounts"in d&&d.amounts&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amounts"}),(0,b.jsx)(l.V,{children:d.amounts.join(", ")})]}),"tokenIds"in d&&d.tokenIds&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token IDs"}),(0,b.jsx)(l.V,{children:d.tokenIds.join(", ")})]})]}),"approve"===h&&d.spender&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Spender"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:d.spender,url:c?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),("transferFrom"===h||"safeTransferFrom"===h||"safeBatchTransferFrom"===h)&&d.transferFrom&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Transferring from"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:d.transferFrom,url:c?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),("transferFrom"===h||"safeTransferFrom"===h||"safeBatchTransferFrom"===h)&&d.transferTo&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Transferring to"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:d.transferTo,url:c?.blockExplorers?.default?.url,showCopyIcon:!1})})]})]})})},O=({variant:a,setPreventMaliciousTransaction:c,colorScheme:d="light",preventMaliciousTransaction:e})=>"warn"===a?(0,b.jsx)(P,{children:(0,b.jsxs)(B.W,{theme:d,children:[(0,b.jsx)("span",{style:{fontWeight:"500"},children:"Warning: Suspicious transaction"}),(0,b.jsx)("br",{}),"This has been flagged as a potentially deceptive request. Approving could put your assets or funds at risk."]})}):"error"===a?(0,b.jsx)(b.Fragment,{children:(0,b.jsxs)(P,{children:[(0,b.jsx)(A.E,{theme:d,children:(0,b.jsxs)("div",{children:[(0,b.jsx)("strong",{children:"This is a malicious transaction"}),(0,b.jsx)("br",{}),"This transaction transfers tokens to a known malicious address. Proceeding may result in the loss of valuable assets."]})}),(0,b.jsxs)(Q,{children:[(0,b.jsx)(z.C,{color:"var(--privy-color-error)",checked:!e,readOnly:!0,onClick:()=>c(!e)}),(0,b.jsx)("span",{children:"I understand and want to proceed anyways."})]})]})}):null,P=g.z.div`
  margin-top: 1.5rem;
`,Q=g.z.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
`,R=({transaction:a})=>(0,b.jsx)(S,{as:"pre","aria-label":"Raw transaction data",tabIndex:0,children:(0,C.getBase58Decoder)().decode(a)}),S=(0,g.z)(D.M)`
  && {
    margin-top: 1rem;
  }

  min-width: 0;
  max-width: 100%;
  overflow: auto;
  overflow-wrap: anywhere;
`,T=({transactionRequest:a})=>(0,b.jsx)(U,{as:"pre","aria-label":"Raw transaction data",tabIndex:0,children:JSON.stringify(a,(a,b)=>"bigint"==typeof b?b.toString():b,2)}),U=(0,g.z)(D.M)`
  && {
    margin-top: 1rem;
  }

  min-width: 0;
  max-width: 100%;
  overflow: auto;
  overflow-wrap: anywhere;
`,V=({transactionIndex:a,maxIndex:b})=>"number"!=typeof a||0===b?"":` (${a+1} / ${b+1})`,W=(0,g.z)(t.W)`
  ${a=>a.$useSmallMargins?"margin-top: 0.5rem;":"margin-top: 2rem;"}
`,X=(0,g.z)(n.R)`
  margin-top: 0.5rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-sm);
  padding: 0.5rem;
`,Y="There was an error preparing your transaction. Your transaction request will likely fail.",Z=g.z.div`
  display: flex;
  width: 100%;
  justify-content: center;
  max-height: 40px;

  > img {
    object-fit: contain;
    border-radius: var(--privy-border-radius-sm);
  }
`,$=g.z.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`,_=g.z.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`,aa=a=>a?.code===H.$.COMPLIANCE_BLOCKED,ab=()=>(0,b.jsxs)(af,{children:[(0,b.jsx)(ah,{}),(0,b.jsx)(ag,{})]}),ac=g.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`,ad=g.z.span`
  color: var(--privy-color-foreground);
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.25rem; /* 111.111% */
  text-align: center;
  margin: 10px;
`,ae=g.z.span`
  margin-top: 4px;
  margin-bottom: 10px;
  color: var(--privy-color-foreground-3);
  text-align: center;

  font-size: 0.875rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
  letter-spacing: -0.008px;
`,af=g.z.div`
  position: relative;
  width: 60px;
  height: 60px;
  margin: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`,ag=(0,g.z)(G.f)`
  position: absolute;
  width: 35px;
  height: 35px;
  color: var(--privy-color-error);
`,ah=g.z.div`
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: var(--privy-color-error);
  opacity: 0.1;
`,ai=(0,g.z)(i.P)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`,aj=g.z.span`
  width: 100%;
  text-align: left;
  font-size: 0.825rem;
  color: var(--privy-color-foreground);
  padding: 4px;
`,ak=g.z.div`
  width: 100%;
  margin: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,al=g.z.text`
  position: relative;
  width: 100%;
  padding: 5px;
  font-size: 0.8rem;
  color: var(--privy-color-foreground-3);
  text-align: left;
  overflow-wrap: break-word;
`,am=g.z.span`
  position: relative;
  width: 100%;
  background-color: var(--privy-color-background-2);
  padding: 8px 12px;
  border-radius: 10px;
  margin-top: 5px;
  font-size: 14px;
  color: var(--privy-color-foreground-3);
  text-align: left;
  overflow-wrap: break-word;
  ${a=>a.$clickable&&"cursor: pointer;\n  transition: background-color 0.3s;\n  padding-right: 45px;\n\n  &:hover {\n    background-color: var(--privy-color-foreground-4);\n  }"}
`,an=(0,g.z)(F)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`,ao=(0,g.z)(E.f)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`,ap=({clicked:a})=>(0,b.jsx)(a?ao:an,{});a.s(["S",0,({rawTransaction:a,img:e,title:g,subtitle:t,cta:w,instructions:x,network:y,blockExplorerUrl:z,isMissingFunds:A,submitError:B,parseError:C,total:D,swap:E,transactingWalletAddress:F,fee:G,balance:H,disabled:I,isSubmitting:J,isPreparing:K,isTokenPriceLoading:L,onClick:M,onClose:N,onBack:O,isSponsored:P})=>{let Q=K||L,[S,T]=(0,c.useState)(!1),[U,V]=(0,c.useState)(!1),aa=(0,u.u)();return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{onClose:N,backFn:O}),e&&(0,b.jsx)(Z,{children:e}),(0,b.jsx)(r.T,{style:{marginTop:e?"1.5rem":0},children:g}),(0,b.jsx)(q.S,{children:t}),U&&(0,b.jsx)(R,{transaction:a}),(0,b.jsxs)(n.R,{style:{marginTop:"1rem",marginBottom:".5rem",display:U?"none":void 0},children:[(D||Q)&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount"}),(0,b.jsx)(l.V,{$isLoading:Q,children:D})]}),E&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Swap"}),(0,b.jsx)(l.V,{children:E})]}),y&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Network"}),(0,b.jsx)(l.V,{children:y})]}),(G||Q||void 0!==P)&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Estimated fee"}),(0,b.jsx)(l.V,{$isLoading:Q,children:P&&!Q?(0,b.jsxs)($,{children:[(0,b.jsxs)(_,{children:["Sponsored by ",aa.name]}),(0,b.jsx)(d,{height:16,width:16})]}):G})]})]}),(0,b.jsx)(n.a,{style:{display:U?"none":void 0},children:(0,b.jsxs)(m,{onClick:()=>T(a=>!a),children:[(0,b.jsx)("span",{children:"Advanced"}),(0,b.jsx)(f.f,{height:"16px",width:"16px",strokeWidth:"2",style:{transition:"all 300ms",transform:S?"rotate(180deg)":void 0}})]})}),!U&&S&&(0,b.jsx)(b.Fragment,{children:x.map((a,c)=>"sol-transfer"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Transfer ",a.withSeed?"with seed":""]})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount"}),(0,b.jsxs)(l.V,{children:[(0,h.e)({amount:a.value,decimals:a.token.decimals})," ",a.token.symbol]})]}),!!a.toAccount&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Destination"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.toAccount,url:z})})]})]},c):"spl-transfer"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Transfer ",a.token.symbol]})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount"}),(0,b.jsx)(l.V,{children:a.value.toString()})]}),!!a.fromAta&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Source"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.fromAta,url:z})})]}),!!a.toAta&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Destination"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.toAta,url:z})})]}),!!a.token.address&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.token.address,url:z})})]})]},c):"ata-creation"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsx)(p.L,{children:"Create token account"})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Program ID"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.program,url:z})})]}),!!a.owner&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Owner"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.owner,url:z})})]})]},c):"create-account"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Create account ",a.withSeed?"with seed":""]})}),!!a.account&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Account"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.account,url:z})})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount"}),(0,b.jsxs)(l.V,{children:[(0,h.e)({amount:a.value,decimals:9})," SOL"]})]})]},c):"spl-init-account"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsx)(p.L,{children:"Initialize token account"})}),!!a.account&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Account"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.account,url:z})})]}),!!a.mint&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Mint"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mint,url:z})})]}),!!a.owner&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Owner"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.owner,url:z})})]})]},c):"spl-close-account"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsx)(p.L,{children:"Close token account"})}),!!a.source&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Source"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.source,url:z})})]}),!!a.destination&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Destination"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.destination,url:z})})]}),!!a.owner&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Owner"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.owner,url:z})})]})]},c):"spl-sync-native"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsx)(p.L,{children:"Sync native"})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Program ID"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.program,url:z})})]})]},c):"raydium-swap-base-input"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Raydium swap"," ",a.tokenIn&&a.tokenOut?`${a.tokenIn.symbol} → ${a.tokenOut.symbol}`:""]})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount in"}),(0,b.jsx)(l.V,{children:a.amountIn.toString()})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Minimum amount out"}),(0,b.jsx)(l.V,{children:a.minimumAmountOut.toString()})]}),a.mintIn&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token in"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintIn,url:z})})]}),a.mintOut&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token out"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintOut,url:z})})]})]},c):"raydium-swap-base-output"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Raydium swap"," ",a.tokenIn&&a.tokenOut?`${a.tokenIn.symbol} → ${a.tokenOut.symbol}`:""]})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Max amount in"}),(0,b.jsx)(l.V,{children:a.maxAmountIn.toString()})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount out"}),(0,b.jsx)(l.V,{children:a.amountOut.toString()})]}),a.mintIn&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token in"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintIn,url:z})})]}),a.mintOut&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token out"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintOut,url:z})})]})]},c):"jupiter-swap-shared-accounts-route"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Jupiter swap"," ",a.tokenIn&&a.tokenOut?`${a.tokenIn.symbol} → ${a.tokenOut.symbol}`:""]})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"In amount"}),(0,b.jsx)(l.V,{children:a.inAmount.toString()})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Quoted out amount"}),(0,b.jsx)(l.V,{children:a.quotedOutAmount.toString()})]}),a.mintIn&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token in"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintIn,url:z})})]}),a.mintOut&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token out"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintOut,url:z})})]})]},c):"jupiter-swap-exact-out-route"===a.type?(0,b.jsxs)(X,{children:[(0,b.jsx)(n.a,{children:(0,b.jsxs)(p.L,{children:["Jupiter swap"," ",a.tokenIn&&a.tokenOut?`${a.tokenIn.symbol} → ${a.tokenOut.symbol}`:""]})}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Quoted in amount"}),(0,b.jsx)(l.V,{children:a.quotedInAmount.toString()})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Amount out"}),(0,b.jsx)(l.V,{children:a.outAmount.toString()})]}),a.mintIn&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token in"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintIn,url:z})})]}),a.mintOut&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token out"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.mintOut,url:z})})]})]},c):(0,b.jsxs)(X,{children:[(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Program ID"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:a.program,url:z})})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Data"}),(0,b.jsx)(l.V,{children:a.discriminator})]})]},c))}),(0,b.jsx)(n.a,{style:{marginTop:"0.5rem"},children:(0,b.jsx)(m,{as:"button",type:"button",onClick:()=>V(a=>!a),children:U?"View formatted":"View raw"})}),(0,b.jsx)(v.G,{}),B?(0,b.jsx)(o.E,{style:{marginTop:"2rem"},children:B.message}):C?(0,b.jsx)(o.E,{style:{marginTop:"2rem"},children:Y}):null,(0,b.jsx)(W,{$useSmallMargins:!(!C&&!B),title:"",address:F,balance:H,errMsg:K||C||B||!A?void 0:"Add funds on Solana to complete transaction."}),(0,b.jsx)(i.P,{style:{marginTop:"1rem"},loading:J,disabled:I||K,onClick:M,children:w}),(0,b.jsx)(j.B,{})]})},"T",0,({transactionError:a,chainId:d,onClose:e,onRetry:f,chainType:g,transactionHash:i})=>{let{chains:l}=(0,I.u)(),[m,n]=(0,c.useState)(!1),{errorCode:o,errorMessage:p}=((a,b)=>{if(a instanceof h.W&&a.code===H.$.MISSING_MFA_ENROLLMENT)return{errorCode:"MFA enrollment required",errorMessage:a.message};if("ethereum"===b)return aa(a)?{errorCode:"Transaction blocked",errorMessage:a.message}:{errorCode:a.details??a.message,errorMessage:a.shortMessage};let c=a.txSignature,d=a?.transactionMessage||"Something went wrong.";if(Array.isArray(a.logs)){let b=a.logs.find(a=>/insufficient (lamports|funds)/gi.test(a));b&&(d=b)}return{transactionHash:c,errorMessage:d}})(a,g),q=aa(a),r=(({chains:a,chainId:b,chainType:c,transactionHash:d})=>{var e;return"ethereum"===c?a.find(a=>a.id===b)?.blockExplorers?.default.url??"https://etherscan.io":(e=d||"",`https://explorer.solana.com/tx/${e}?chain=${b}`)})({chains:l,chainId:d,chainType:g,transactionHash:i});return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{onClose:e}),(0,b.jsxs)(ac,{children:[(0,b.jsx)(ab,{}),(0,b.jsx)(ad,{children:o}),(0,b.jsx)(ae,{children:q?"This transaction cannot be completed.":"Please try again."}),(0,b.jsxs)(ak,{children:[(0,b.jsx)(aj,{children:"Error message"}),(0,b.jsx)(am,{$clickable:!1,children:p})]}),i&&(0,b.jsxs)(ak,{children:[(0,b.jsx)(aj,{children:"Transaction hash"}),(0,b.jsxs)(al,{children:["Copy this hash to view details about the transaction on a"," ",(0,b.jsx)("u",{children:(0,b.jsx)("a",{href:r,children:"block explorer"})}),"."]}),(0,b.jsxs)(am,{$clickable:!0,onClick:async()=>{await navigator.clipboard.writeText(i),n(!0)},children:[i,(0,b.jsx)(ap,{clicked:m})]})]}),!q&&(0,b.jsx)(ai,{onClick:()=>f({resetNonce:!!i}),children:"Retry transaction"})]}),(0,b.jsx)(j.M,{})]})},"a",0,({img:a,submitError:g,prepareError:p,onClose:t,action:w,title:x,subtitle:y,txValue:z,rawTransaction:A,to:B,tokenAddress:C,network:D,missingFunds:E,fee:F,from:G,cta:H,disabled:I,chain:K,isSubmitting:L,isPreparing:M,isTokenPriceLoading:P,isTokenContractInfoLoading:Q,isSponsored:R,symbol:S,balance:U,onClick:X,transactionDetails:aa,transactionIndex:ab,maxIndex:ac,onBack:ad,chainName:ae,validation:af,hasScanDetails:ag,setIsScanDetailsOpen:ah,preventMaliciousTransaction:ai,setPreventMaliciousTransaction:aj,tokensSent:ak,tokensReceived:al,isScanning:am,isCancellable:an,functionName:ao})=>{let[ap,aq]=(0,c.useState)(!1),{showTransactionDetails:ar,setShowTransactionDetails:as,hasMoreDetails:at,isErc20Ish:au}=(a=>{let[b,d]=(0,c.useState)(!1),e=!0,f=!1;return(!a||a.isErc20Ish||"transaction"===a.action)&&(e=!1),e&&(f=Object.entries(a||{}).some(([a,b])=>b&&!["action","isErc20Ish","isNFTIsh"].includes(a))),{showTransactionDetails:b,setShowTransactionDetails:d,hasMoreDetails:e&&f,isErc20Ish:a?.isErc20Ish}})(aa),av=(0,u.u)(),aw=au&&Q||M||P||am;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.M,{onClose:t,backFn:ad}),a&&(0,b.jsx)(Z,{children:a}),(0,b.jsxs)(r.T,{style:{marginTop:a?"1.5rem":0},children:[x,(0,b.jsx)(V,{maxIndex:ac,transactionIndex:ab})]}),(0,b.jsx)(q.S,{children:y}),ap&&A&&(0,b.jsx)(T,{transactionRequest:A}),(0,b.jsxs)(n.R,{style:{marginTop:"1rem",display:ap?"none":void 0},children:[void 0!==z&&0n!==BigInt(z)&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Value"}),(0,b.jsxs)(l.V,{children:[(0,h.e)({amount:BigInt(z),decimals:K?.nativeCurrency.decimals??18})," ",K?.nativeCurrency.symbol??"ETH"]})]}),(!!ak[0]||aw)&&(0,b.jsxs)(n.a,{children:[al.length>0?(0,b.jsx)(l.L,{children:"Send"}):(0,b.jsx)(l.L,{children:"approve"===w?"Approval amount":"Amount"}),(0,b.jsxs)("div",{className:"flex flex-col",children:[0===ak.length&&(0,b.jsx)(l.V,{children:"--"}),ak.map((a,c)=>(0,b.jsx)(J,{iconUrl:a.iconUrl,value:"setApprovalForAll"===ao?"All":a.value,usdValue:a.usdValue,symbol:a.symbol,nftName:a.nftName,nftCount:a.nftCount,decimals:a.decimals},c))]})]}),al.length>0&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Receive"}),(0,b.jsx)("div",{className:"flex flex-col",children:al.map((a,c)=>(0,b.jsx)(J,{iconUrl:a.iconUrl,value:a.value,usdValue:a.usdValue,symbol:a.symbol,nftName:a.nftName,nftCount:a.nftCount,decimals:a.decimals},c))})]}),aa&&"spender"in aa&&aa?.spender?(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Spender"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:aa.spender,url:K?.blockExplorers?.default?.url})})]}):null,B&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"To"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:B,url:K?.blockExplorers?.default?.url,showCopyIcon:!0})})]}),C&&(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Token address"}),(0,b.jsx)(l.V,{children:(0,b.jsx)(s.A,{address:C,url:K?.blockExplorers?.default?.url})})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Network"}),(0,b.jsx)(l.V,{children:D})]}),(0,b.jsxs)(n.a,{children:[(0,b.jsx)(l.L,{children:"Estimated fee"}),(0,b.jsx)(l.V,{$isLoading:M||P||void 0===R,children:R?(0,b.jsxs)($,{children:[(0,b.jsxs)(_,{children:["Sponsored by ",av.name]}),(0,b.jsx)(d,{height:16,width:16})]}):F})]}),at&&!ag&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(n.a,{className:"cursor-pointer",onClick:()=>as(!ar),children:(0,b.jsxs)(l.a,{className:"flex items-center gap-x-1",children:["Details"," ",(0,b.jsx)(f.f,{style:{width:"0.75rem",marginLeft:"0.25rem",transform:ar?"rotate(180deg)":void 0}})]})}),ar&&aa&&(0,b.jsx)(N,{action:w,chain:K,transactionDetails:aa,isTokenContractInfoLoading:Q,symbol:S})]}),ag&&(0,b.jsx)(n.a,{children:(0,b.jsxs)(m,{onClick:()=>ah(!0),children:[(0,b.jsx)("span",{className:"text-color-primary",children:"Details"}),(0,b.jsx)(e,{height:"14px",width:"14px",strokeWidth:"2"})]})})]}),A&&(0,b.jsx)(n.a,{style:{marginTop:"0.5rem"},children:(0,b.jsx)(m,{as:"button",type:"button",onClick:()=>aq(a=>!a),children:ap?"View formatted":"View raw"})}),(0,b.jsx)(v.G,{}),g?(0,b.jsx)(o.E,{style:{marginTop:"2rem"},children:g.message}):p&&0===ab?(0,b.jsx)(o.E,{style:{marginTop:"2rem"},children:p.shortMessage??Y}):null,(0,b.jsx)(O,{variant:af,preventMaliciousTransaction:ai,setPreventMaliciousTransaction:aj}),(0,b.jsx)(W,{$useSmallMargins:!(!p&&!g&&"warn"!==af&&"error"!==af),address:G,balance:U,errMsg:M||p||g||!E?void 0:`Add funds on ${K?.name??ae} to complete transaction.`}),(0,b.jsx)(i.P,{style:{marginTop:"1rem"},loading:L,disabled:I||M,onClick:X,children:H}),an&&(0,b.jsx)(i.E,{style:{marginTop:"1rem"},onClick:t,isSubmitting:!1,children:"Not now"}),(0,b.jsx)(j.B,{})]})}],893796)}]);