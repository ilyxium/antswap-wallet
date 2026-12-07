(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,393794,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m19.5 8.25-7.5 7.5-7.5-7.5"}))});a.s(["f",0,c])},705630,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"}))});a.s(["f",0,c])},143416,a=>{var b=a.i(843476),c=a.i(705630),d=a.i(997053);let e=d.z.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-error-bg);
  border: 1px solid var(--privy-color-border-error);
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
`;a.s(["E",0,({children:a,theme:d,className:g})=>(0,b.jsxs)(e,{$theme:d,className:g,children:[(0,b.jsx)(c.f,{width:"16px",height:"16px",color:"var(--privy-color-icon-error)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(f,{$theme:d,children:a})]})])},508599,a=>{var b=a.i(997053);let c=b.z.span`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: 100%;
`,d=b.z.span`
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 0.5rem;
`;a.s(["R",0,c,"a",0,d])},810977,a=>{var b=a.i(843476),c=a.i(997053);let d=({title:a,description:c,children:d,...f})=>(0,b.jsx)(e,{...f,children:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h3",{children:a}),"string"==typeof c?(0,b.jsx)("p",{children:c}):c,d]})});(0,c.z)(d)`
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
`;a.s(["C",0,({title:a,description:c,icon:d,children:e,...g})=>(0,b.jsxs)(f,{...g,children:[d||null,(0,b.jsx)("h3",{children:a}),c&&"string"==typeof c?(0,b.jsx)("p",{children:c}):c,e]}),"S",0,d])},360106,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(547930),e=a.i(337625),f=a.i(404904),g=a.i(393794),h=a.i(271645),i=a.i(683853);let j=({label:a,children:c,valueStyles:d})=>(0,b.jsxs)(k,{children:[(0,b.jsx)("div",{children:a}),(0,b.jsx)(l,{style:{...d},children:c})]}),k=c.z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  > :first-child {
    color: var(--privy-color-foreground-3);
    text-align: left;
  }

  > :last-child {
    color: var(--privy-color-foreground-2);
    text-align: right;
  }
`,l=c.z.div`
  font-size: 14px;
  line-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-2);
  padding: 4px 8px;
`,m=({gas:a,tokenPrice:c,tokenSymbol:g})=>(0,b.jsxs)(f.c,{style:{paddingBottom:"12px"},children:[(0,b.jsxs)(o,{children:[(0,b.jsx)(q,{children:"Est. Fees"}),(0,b.jsx)("div",{children:(0,b.jsx)(d.P,{weiQuantities:[BigInt(a)],tokenPrice:c,tokenSymbol:g})})]}),c&&(0,b.jsx)(p,{children:`${(0,e.b)(BigInt(a),g)}`})]}),n=({value:a,gas:c,tokenPrice:g,tokenSymbol:h})=>{let i=BigInt(a??0)+BigInt(c);return(0,b.jsxs)(f.c,{children:[(0,b.jsxs)(o,{children:[(0,b.jsx)(q,{children:"Total (including fees)"}),(0,b.jsx)("div",{children:(0,b.jsx)(d.P,{weiQuantities:[BigInt(a||0),BigInt(c)],tokenPrice:g,tokenSymbol:h})})]}),g&&(0,b.jsx)(p,{children:(0,e.b)(i,h)})]})},o=c.z.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 4px;
`,p=c.z.div`
  display: flex;
  flex-direction: row;
  height: 12px;

  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
  font-weight: 400;
`,q=c.z.div`
  font-size: 14px;
  line-height: 22.4px;
  font-weight: 400;
`,r=(0,h.createContext)(void 0),s=(0,h.createContext)(void 0),t=({defaultValue:a,children:c})=>{let[d,e]=(0,h.useState)(a||null);return(0,b.jsx)(r.Provider,{value:{activePanel:d,togglePanel:a=>{e(d===a?null:a)}},children:(0,b.jsx)(y,{children:c})})},u=({value:a,children:c})=>{let{activePanel:d,togglePanel:e}=(0,h.useContext)(r),f=d===a;return(0,b.jsx)(s.Provider,{value:{onToggle:()=>e(a),value:a},children:(0,b.jsx)(C,{isActive:f?"true":"false","data-open":String(f),children:c})})},v=({children:a})=>{let{activePanel:c}=(0,h.useContext)(r),{onToggle:d,value:e}=(0,h.useContext)(s),f=c===e;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(z,{onClick:d,"data-open":String(f),children:[(0,b.jsx)(B,{children:a}),(0,b.jsx)(F,{isactive:f?"true":"false",children:(0,b.jsx)(g.f,{height:"16px",width:"16px",strokeWidth:"2"})})]}),(0,b.jsx)(A,{})]})},w=({children:a})=>{let{activePanel:c}=(0,h.useContext)(r),{value:d}=(0,h.useContext)(s);return(0,b.jsx)(D,{"data-open":String(c===d),children:(0,b.jsx)(E,{children:a})})},x=({children:a})=>{let{activePanel:c}=(0,h.useContext)(r),{value:d}=(0,h.useContext)(s);return(0,b.jsx)(E,{children:"function"==typeof a?a({isActive:c===d}):a})},y=c.z.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`,z=c.z.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  cursor: pointer;
  padding-bottom: 8px;
`,A=c.z.div`
  width: 100%;

  && {
    border-top: 1px solid;
    border-color: var(--privy-color-foreground-4);
  }
  padding-bottom: 12px;
`,B=c.z.div`
  font-size: 14px;
  font-weight: 500;
  line-height: 19.6px;
  width: 100%;
  padding-right: 8px;
`,C=c.z.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  padding: 12px;

  && {
    border: 1px solid;
    border-color: var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
  }
`,D=c.z.div`
  position: relative;
  overflow: hidden;
  transition: max-height 25ms ease-out;

  &[data-open='true'] {
    max-height: 700px;
  }

  &[data-open='false'] {
    max-height: 0;
  }
`,E=c.z.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 1px;
`,F=c.z.div`
  transform: ${a=>"true"===a.isactive?"rotate(180deg)":"rotate(0deg)"};
`,G=c.z.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`,H=c.z.div`
  flex-shrink: 0;
  padding-left: 8px;
`;a.s(["T",0,({from:a,to:c,txn:e,transactionInfo:f,tokenPrice:g,gas:h,tokenSymbol:k})=>{let l=BigInt(e?.value||0);return(0,b.jsx)(t,{...(0,i.u)().render.standalone?{defaultValue:"details"}:{},children:(0,b.jsxs)(u,{value:"details",children:[(0,b.jsx)(v,{children:(0,b.jsxs)(G,{children:[(0,b.jsx)("div",{children:f?.title||"Details"}),(0,b.jsx)(H,{children:(0,b.jsx)(d.H,{weiQuantities:[l],tokenPrice:g,tokenSymbol:k})})]})}),(0,b.jsxs)(w,{children:[(0,b.jsx)(j,{label:"From",children:(0,b.jsx)(d.W,{walletAddress:a,chainId:e.chainId||i.C,chainType:"ethereum"})}),(0,b.jsx)(j,{label:"To",children:(0,b.jsx)(d.W,{walletAddress:c,chainId:e.chainId||i.C,chainType:"ethereum"})}),f&&f.action&&(0,b.jsx)(j,{label:"Action",children:f.action}),h&&(0,b.jsx)(m,{value:e.value,gas:h,tokenPrice:g,tokenSymbol:k})]}),(0,b.jsx)(x,{children:({isActive:a})=>(0,b.jsx)(n,{value:e.value,displayFee:a,gas:h||"0x0",tokenPrice:g,tokenSymbol:k})})]})})}])},355679,a=>{var b=a.i(997053),c=a.i(681401);let d=b.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem; /* 157.143% */
`,e=(0,b.z)(d)`
  color: var(--privy-color-accent);
`,f=b.z.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem; /* 157.143% */
  word-break: break-all;
  text-align: right;

  ${c.L}
`;a.s(["L",0,d,"V",0,f,"a",0,e])},547930,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(644616),e=a.i(337625),f=a.i(900003),g=a.i(417213),h=a.i(126849);let i=c.z.span`
  font-size: 14px;
  line-height: 140%;
  display: flex;
  gap: 4px;
  align-items: center;
`,j=c.z.span`
  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
`,k=c.z.span`
  font-size: 10px;
`,l=c.z.span`
  display: flex;
  align-items: center;
`,m=c.z.a`
  &:hover {
    text-decoration: underline;
  }
`;a.s(["H",0,({weiQuantities:a,tokenPrice:c,tokenSymbol:d})=>{let f=(0,e.s)(a),g=c?(0,e.a)(f,c):void 0,h=(0,e.b)(f,d);return(0,b.jsx)(i,{children:g||h})},"P",0,({weiQuantities:a,tokenPrice:c,tokenSymbol:d})=>{let f=(0,e.s)(a),g=c?(0,e.a)(f,c):void 0,h=(0,e.b)(f,d);return(0,b.jsx)(i,{children:g?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(j,{children:"USD"}),"<$0.01"===g?(0,b.jsxs)(l,{children:[(0,b.jsx)(k,{children:"<"}),"$0.01"]}):g]}):h})},"S",0,({quantities:a,tokenPrice:c,tokenSymbol:e="SOL",tokenDecimals:h=9})=>{let j=a.reduce((a,b)=>a+b,0n),m=c&&"SOL"===e&&9===h?(0,f.g)(j,c):void 0,n="SOL"===e&&9===h?(0,g.g)(j):`${(0,d.f)(j,h)} ${e}`;return(0,b.jsx)(i,{children:m?(0,b.jsx)(b.Fragment,{children:"<$0.01"===m?(0,b.jsxs)(l,{children:[(0,b.jsx)(k,{children:"<"}),"$0.01"]}):m}):n})},"W",0,a=>{var c,d;return(0,b.jsx)(m,{href:"ethereum"===a.chainType?(0,e.c)(a.chainId,a.walletAddress):(c=a.walletAddress,d=a.chainId,`https://explorer.solana.com/account/${c}?chain=${d}`),target:"_blank",children:(0,h.f)(a.walletAddress)})}])},337625,a=>{var b=a.i(285973),c=a.i(932298),d=a.i(126849);let e=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2}),f=(a,c=6,d=!1)=>{let e=parseFloat((0,b.f)(a)).toFixed(c).replace(/0+$/,"").replace(/\.$/,"");return d?e:`${"0"===e?"<0.001":e}`};a.s(["a",0,(a,c)=>{let d,f=(d=c*parseFloat((0,b.f)(a)),e.format(d));return"$0.00"===f?"<$0.01":f},"b",0,(a,b,c=6,d=!1)=>`${f(a,c,d)} ${b}`,"c",0,(a,b)=>{let{chains:e}=(0,c.u)(),f=`https://etherscan.io/address/${b}`,g=`${(0,d.d)(a,e)}/address/${b}`;try{new URL(g)}catch{return f}return g},"g",0,(a,b)=>{let c,d=(c=b*parseFloat(a),e.format(c));return"$0.00"!==d?d:"<$0.01"},"p",0,f,"s",0,a=>a.reduce((a,b)=>a+b,0n)])},792688,a=>{let b=2n**256n-1n;a.s(["f",0,({amount:a,decimals:c})=>a===b?"Maximum":Intl.NumberFormat(void 0,{maximumFractionDigits:c}).format(Number(a)/10**c)])},4479,a=>{var b=a.i(309682),c=a.i(110163),d=a.i(89184);let e=[{inputs:[],name:"decimals",outputs:[{internalType:"uint8",name:"",type:"uint8"}],stateMutability:"view",type:"function"},{inputs:[],name:"symbol",outputs:[{internalType:"string",name:"",type:"string"}],stateMutability:"view",type:"function"}];a.s(["g",0,async({address:a,chain:f,rpcConfig:g,privyAppId:h})=>{try{let i=(0,b.f)({chain:f,transport:(0,c.f)((0,d.a)(f,g,h))}),[j,k]=await Promise.all([i.readContract({abi:e,address:a,functionName:"symbol"}),i.readContract({abi:e,address:a,functionName:"decimals"})]);return{decimals:k,symbol:j}}catch(a){return console.log(a),null}}])},900003,508819,a=>{a.s(["A",0,"ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL","D",0,{"solana:mainnet":{EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v:{symbol:"USDC",decimals:6,address:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"},Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB:{symbol:"USDT",decimals:6,address:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:devnet":{"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU":{symbol:"USDC",decimals:6,address:"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU"},EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS:{symbol:"USDT",decimals:6,address:"EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:testnet":{}},"J",0,["JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4"],"L",0,1e9,"R",0,["CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C","CPMDWBwJDtYax9qW7AyRuVC19Cc4L4Vcy4n2BHAbHkCW"],"S",0,"11111111111111111111111111111111","T",0,"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA","a",0,"TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"],508819);let b=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2});a.s(["g",0,function(a,c){let d=parseFloat(a.toString())/1e9,e=b.format(c*d);return"$0.00"===e?"<$0.01":e}],900003)},874562,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(309682),e=a.i(110163),f=a.i(675107),g=a.i(316819),h=a.i(249311),i=a.i(285973),j=a.i(81039),k=a.i(466971),l=a.i(683853),m=a.i(392482),n=a.i(932298),o=a.i(352848),p=a.i(585296),q=a.i(4479),r=a.i(792688),s=a.i(337625),t=a.i(126849),u=a.i(89184),v=a.i(906389),w=a.i(997053),x=a.i(615146),y=a.i(400212),z=a.i(495282),A=a.i(893796),B=a.i(197623),C=a.i(404904),D=a.i(810977),E=a.i(233794),F=a.i(360106),G=a.i(592552);let H=[{constant:!0,inputs:[{name:"_owner",type:"address"}],name:"balanceOf",outputs:[{name:"balance",type:"uint256"}],payable:!1,stateMutability:"view",type:"function"}],I=w.z.div`
  display: flex;
  flex-direction: column;
  min-height: 72px;
`;var J=({onBack:a,details:c})=>(0,b.jsxs)(I,{children:[(0,b.jsx)(y.M,{backFn:a}),(0,b.jsx)(z.D,{data:c}),(0,b.jsx)(x.B,{})]});let K=({txn:a,receipt:c,transactionInfo:d,onClose:e,tokenPrice:g,tokenSymbol:h,receiptHeader:i,receiptDescription:j})=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(y.M,{onClose:e}),(0,b.jsx)(D.S,{title:i??"Transaction complete!",description:j??"You're all set."}),(0,b.jsx)(F.T,{tokenPrice:g,from:c.from,to:c.to,gas:(({gasUsed:a,effectiveGasPrice:b})=>{if(a&&b)try{return(0,f.g)(a*b)}catch(a){return}})(c),txn:a,transactionInfo:d,tokenSymbol:h}),(0,b.jsx)(E.G,{}),(0,b.jsx)(L,{loading:!1,onClick:e,children:"All Done"}),(0,b.jsx)(C.a,{}),(0,b.jsx)(x.B,{})]}),L=(0,w.z)(B.P)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`,M=[{constant:!1,inputs:[{name:"_salt",type:"bytes32"},{name:"_initializer",type:"bytes"}],name:"deployAccount",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],N=[{name:"from",type:"address"},{name:"param2",type:"address"},{name:"param3",type:"bytes"},{name:"param4",type:"tuple",components:[]},{type:"tuple",components:[{name:"param5",type:"address"},{name:"param6",type:"uint256"},{name:"param7",type:"uint256"},{name:"encodedInitData",type:"bytes"}]}],O=[{constant:!1,inputs:[{name:"spender",type:"address"},{name:"value",type:"uint256"}],name:"approve",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],P=[{inputs:[{name:"to",type:"address"},{name:"amount",type:"uint256"},{name:"memo",type:"bytes32"}],name:"transferWithMemo",outputs:[{name:"",type:"bool"}],stateMutability:"nonpayable",type:"function"}],Q=[{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"amount",type:"uint256"}],name:"mint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"amount",type:"uint256"}],name:"mint",outputs:[],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"}],name:"mint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"}],name:"mint",outputs:[],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"tokenId",type:"uint256"},{internalType:"uint256",name:"quantity",type:"uint256"},{internalType:"bytes",name:"data",type:"bytes"}],name:"mint",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"tokenId",type:"uint256"},{internalType:"uint256",name:"quantity",type:"uint256"},{internalType:"bytes",name:"data",type:"bytes"}],name:"mint",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256[]",name:"tokenIds",type:"uint256[]"},{internalType:"uint256[]",name:"quantities",type:"uint256[]"},{internalType:"bytes",name:"data",type:"bytes"}],name:"mintBatch",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256[]",name:"tokenIds",type:"uint256[]"},{internalType:"uint256[]",name:"quantities",type:"uint256[]"},{internalType:"bytes",name:"data",type:"bytes"}],name:"mintBatch",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"payable",type:"function"},{inputs:[{internalType:"uint256",name:"quantity",type:"uint256"}],name:"mint",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"quantity",type:"uint256"}],name:"mint",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"}],name:"safeMint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"}],name:"safeMint",outputs:[],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"string",name:"uri",type:"string"}],name:"safeMint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"string",name:"uri",type:"string"}],name:"safeMint",outputs:[],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"tokenId",type:"uint256"}],name:"safeMint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"tokenId",type:"uint256"}],name:"safeMint",outputs:[],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"tokenId",type:"uint256"},{internalType:"string",name:"uri",type:"string"}],name:"safeMint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"tokenId",type:"uint256"},{internalType:"string",name:"uri",type:"string"}],name:"safeMint",outputs:[],stateMutability:"payable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"amount",type:"uint256"}],name:"batchMint",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"amount",type:"uint256"}],name:"batchMint",outputs:[],stateMutability:"payable",type:"function"}],R=[{constant:!1,inputs:[{name:"_from",type:"address"},{name:"_to",type:"address"},{name:"_tokenId",type:"uint256"}],name:"safeTransferFrom",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],S=[{constant:!1,inputs:[{name:"_operator",type:"address"},{name:"_approved",type:"bool"}],name:"setApprovalForAll",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],T=[{constant:!1,inputs:[{name:"_from",type:"address"},{name:"_to",type:"address"},{name:"_tokenId",type:"uint256"}],name:"transferFrom",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],U=[{constant:!1,inputs:[{name:"_from",type:"address"},{name:"_to",type:"address"},{name:"_tokenIds",type:"uint256[]"},{name:"_amounts",type:"uint256[]"},{name:"_data",type:"bytes"}],name:"safeBatchTransferFrom",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],V=[{constant:!1,inputs:[{name:"_from",type:"address"},{name:"_to",type:"address"},{name:"_tokenId",type:"uint256"},{name:"_amount",type:"uint256"},{name:"_data",type:"bytes"}],name:"safeTransferFrom",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],W=(a,b)=>{let c=X(O,a);if(c)return{action:"approve",functionName:"approve",isErc20Ish:!0,isNFTIsh:!1,spender:c.args[0],amount:c.args[1]};let d=X(G.E,a);if(d)return{action:"transfer",functionName:"transfer",isErc20Ish:!0,isNFTIsh:!1,transferTo:d.args[0],amount:d.args[1]};let e=X(P,a);if(e)return{action:"transfer",functionName:"transferWithMemo",isErc20Ish:!0,isNFTIsh:!1,transferTo:e.args[0],amount:e.args[1]};if(!b)return{action:"transaction",functionName:"",isErc20Ish:!1,isNFTIsh:!1};let f=X(M,a);if(f&&"string"==typeof f.args[1]){let a=Y(f.args[1]);if(a&&a[4].encodedInitData)return W(a[4].encodedInitData,b)}let g=X(S,a);if(g)return{action:"approve",functionName:"setApprovalForAll",isNFTIsh:!0,isErc20Ish:!1,operator:g.args[0],approved:g.args[1]};let h=X(T,a);if(h)return{action:"transfer",functionName:"transferFrom",isNFTIsh:!0,isErc20Ish:!1,transferFrom:h.args[0],transferTo:h.args[1],tokenId:h.args[2]};let i=X(R,a);if(i)return{action:"transfer",functionName:"safeTransferFrom",isNFTIsh:!0,isErc20Ish:!1,transferFrom:i.args[0],transferTo:i.args[1],tokenId:i.args[2]};let j=X(V,a);if(j)return{action:"transfer",functionName:"safeTransferFrom",isNFTIsh:!0,isErc20Ish:!1,transferFrom:j.args[0],transferTo:j.args[1],tokenId:j.args[2],amount:j.args[3]};let k=X(U,a);if(k)return{action:"batch transfer",functionName:"safeBatchTransferFrom",isNFTIsh:!0,isErc20Ish:!1,transferFrom:k.args[0],transferTo:k.args[1],tokenIds:k.args[2],amounts:k.args[3]};let l=X(Q,a);return l?{action:"mint",functionName:l.functionName,isNFTIsh:!0,isErc20Ish:!1,args:l.args}:{action:"transaction",isErc20Ish:!1,isNFTIsh:!1}},X=(a,b)=>{try{let c=(0,g.f)({abi:a,data:b});return{functionName:c.functionName,args:c.args||[]}}catch(a){return null}},Y=a=>{try{if("string"==typeof a)return(0,h.f)(N,`0x${a.slice(10)}`)}catch(a){return null}},Z=a=>`${parseFloat(a).toFixed(2)}`,$=new m.h(new m.i("There was an issue preparing your transaction",j.X.E32603_DEFAULT_INTERNAL_ERROR.eipCode)),_=(a,b)=>a?.sendTransaction?"transactionRequest"in a.sendTransaction?a.sendTransaction.transactionRequest:a.sendTransaction.transactionRequests[b]:void 0,aa={component:()=>{let{data:a,onUserCloseViaDialogOrKeybindRef:f,setModalData:g,navigate:h}=(0,l.b)(),{client:w,rpcConfig:x,chains:y,closePrivyModal:z,walletProxy:B,showFiatPrices:C}=(0,n.u)(),{user:D}=(0,l.a)(),E=(0,l.u)(),[F,G]=(0,c.useState)(0),I=a?.sendTransaction?"transactionRequest"in a.sendTransaction?0:a.sendTransaction.transactionRequests.length-1:0,[L,M]=(0,c.useState)(_(a,F)),[N,O]=(0,c.useState)(null),[P,Q]=(0,c.useState)(),[R,S]=(0,c.useState)(!1),[T,U]=(0,c.useState)(null),[V,X]=(0,c.useState)(null),[Y,aa]=(0,c.useState)(null),[ab,ac]=(0,c.useState)(void 0),[ad,ae]=(0,c.useState)(void 0),[af,ag]=(0,c.useState)(!1),[ah,ai]=(0,c.useState)(!1),[aj,ak]=(0,c.useState)([]),[al,am]=(0,c.useState)([]),[an,ao]=(0,c.useState)("uninitiated"),[ap,aq]=(0,c.useState)(void 0);if(!L||!a?.sendTransaction||!a?.sendTransaction)return(0,b.jsx)(v.ErrorScreenView,{error:Error("Invalid transaction request"),allowlistConfig:E.allowlistConfig,onRetry:()=>{a?.sendTransaction?.onFailure($),z({shouldCallAuthOnSuccess:!1})}});let{transactingWalletAddress:ar}=a.sendTransaction,as=(0,c.useMemo)(()=>y.find(a=>Number(a.id)===Number(L.chainId)),[L.chainId]),at=as?.nativeCurrency.symbol??"ETH",au=(0,c.useMemo)(()=>W(L.data,!!E.embeddedWallets.extendedCalldataDecoding),[L.data]),{action:av,isErc20Ish:aw,isNFTIsh:ax,functionName:ay}=au,{toAddress:az,tokenAddress:aA}=(0,c.useMemo)(()=>({toAddress:au.isErc20Ish?au.transferTo:L.to??void 0,tokenAddress:au.isErc20Ish?L.to:void 0}),[au]);(0,c.useEffect)(()=>{L.to&&as&&aw&&(0,q.g)({address:L.to,chain:as,rpcConfig:E.rpcConfig,privyAppId:E.id}).then(O).catch(console.error)},[L.to,as]);let{tokenPrice:aB,isTokenPriceLoading:aC}=(0,o.u)(L.chainId),{balance:aD}=(0,p.u)({rpcConfig:E.rpcConfig,appId:E.id,address:ar,chain:as}),aE=function({rpcConfig:a,appId:b,address:f,chain:g,tokenInfo:h}){let{chains:i}=(0,n.u)(),[k,l]=(0,c.useState)(null),[m,o]=(0,c.useState)(!1),p=(0,c.useMemo)(()=>{let c=g||i[0];if(c)return(0,d.f)({chain:g,transport:(0,e.f)((0,j.L)(c,a,b))})},[g,a,b]),q=(0,c.useCallback)(async()=>{if(f&&p&&h.address)try{return o(!0),await p.readContract({address:h.address,abi:H,functionName:"balanceOf",args:[f]})}catch(a){console.error(a)}finally{o(!1)}},[p,f,h?.address,g]);return(0,c.useEffect)(()=>{q().then(a=>null!=a&&l(a))},[q]),{balance:k,isLoading:m&&null==k,formattedBalance:(0,j.e)({amount:k??BigInt(0),decimals:h.decimals})}}({rpcConfig:E.rpcConfig,appId:E.id,address:ar,tokenInfo:{address:aA||"",decimals:N?.decimals??18},chain:as}),[aF,aG]=(0,c.useState)(u.c),[aH,aI]=(0,c.useState)(null),aJ=(0,u.i)(L.chainId)&&!aF;(0,c.useEffect)(()=>{aJ&&(0,u.l)().then(()=>aG(!0)).catch(a=>{console.error(a),aI(a instanceof Error?a:Error("Unable to load Tempo chains"))})},[aJ]);let aK=(0,c.useMemo)(()=>aJ?void 0:(0,u.d)(Number(L.chainId),y,x,{appId:E.id}),[L.chainId,x,aJ]),aL=((a,b,d,e)=>{let[f,g]=(0,c.useState)(null),{walletProxy:h}=(0,n.u)();return(0,c.useEffect)(()=>{f&&g(null),(async()=>{if(!h||!b||!d)return null;let c=[],f=!0,g=await (0,m.k)(a,d,b,e).catch(b=>(b.message&&b.message.includes("Insufficient balance for transaction")||b.message&&b.message.includes("Insufficient funds for gas * price + value")||b.details&&b.details.includes("insufficient funds")||b.details&&b.details.includes("gas required exceeds allowance")?f=!1:c.push(b),a));return{tx:g,totalGasEstimate:g.gas,hasFunds:f,errors:c}})().then(g)},[a,void 0===d]),f})(L,ar,aK,a?.sendTransaction?.prepareTransactionRequest);(0,c.useEffect)(()=>{M(_(a,F))},[F]),(0,c.useEffect)(()=>{a.sendTransaction?.getIsSponsored?a.sendTransaction.getIsSponsored().then(Q).catch(console.error):Q(!1)},[a.sendTransaction.getIsSponsored]);let aM=()=>{if(!R)return T?a?.sendTransaction?.onSuccess({hash:T}):Y||aH||aL?.errors[0]?a?.sendTransaction?.onFailure(Y??aH??aL?.errors[0]??$):a?.sendTransaction?.onFailure(new m.h(new m.i("The user rejected the request",j.X.E4001_USER_REJECTED_REQUEST.eipCode))),z({shouldCallAuthOnSuccess:!1})};f.current=aM;let aN=!!(a.funding&&a.funding.supportedOptions.length>0),aO=(0,s.b)(BigInt(aL?.totalGasEstimate??0n),at),aP=C&&aB?(0,s.a)(BigInt(aL?.totalGasEstimate??0n),aB):void 0,aQ=(0,s.b)(aD??0n,at,void 0,!0),aR=C&&aB?(0,s.a)(aD??0n,aB):void 0,aS=N&&!aE.isLoading&&aw&&"approve"!==av?`${aE.formattedBalance} ${N.symbol}`:void 0,aT=a.sendTransaction?.uiOptions?.transactionInfo?.title;aT||(aT="approve"===av?aw?"Confirm address":"Confirm action":`Approve ${av}`);let aU=(0,c.useMemo)(()=>{if(a.sendTransaction?.uiOptions?.description)return a.sendTransaction?.uiOptions?.description;if("approve"===av&&"setApprovalForAll"===ay&&au.approved){let a=(0,b.jsx)(k.A,{address:au.operator||"",url:as?.blockExplorers?.default?.url});return(0,b.jsxs)(b.Fragment,{children:[E.name," would like your permission for ",a," to transfer tokens on your behalf."]})}if("approve"===av&&"setApprovalForAll"===ay&&!au.approved){let a=(0,b.jsx)(k.A,{address:au.operator||"",url:as?.blockExplorers?.default?.url});return(0,b.jsxs)(b.Fragment,{children:[E.name," would like your permission to revoke permissions of ",a," from transferring tokens on your behalf."]})}return aw&&"approve"===av||aw&&"approve"===av?`${E.name} would like your permission for ${(0,t.f)(au.spender)} to spend tokens on your behalf.`:`${E.name} wants your permission to approve the following transaction.`},[E.name,aw,au,a.sendTransaction?.uiOptions.description,ay]),aV=a.sendTransaction?.uiOptions?.transactionInfo?.contractInfo?.imgUrl?(0,b.jsx)("img",{src:a.sendTransaction.uiOptions.transactionInfo.contractInfo.imgUrl,alt:a.sendTransaction.uiOptions.transactionInfo.contractInfo.imgAltText}):null,aW=!(!aL||aL.errors[0]||aL.hasFunds||!1!==P),aX=aW&&aN,aY=aX?"Add funds":a.sendTransaction?.uiOptions?.buttonText||(F<I?"Continue":"Approve");if((0,c.useEffect)(()=>{a.sendTransaction?.scanTransaction&&E.embeddedWallets.transactionScanning.enabled&&"uninitiated"===an&&(ao("in progress"),a.sendTransaction.scanTransaction().then(a=>{(a=>{if(!a)throw Error("Transaction scan failed");if("Success"===a.validation.status&&("Benign"===a.validation.result_type?ae("safe"):"Warning"===a.validation.result_type?ae("warn"):"Malicious"===a.validation.result_type&&(ae("error"),ai(!0))),"Success"!==a.simulation.status)throw Error("Simulation failed");{ac(a.simulation.params);let{assetsIn:b,assetsOut:c}=function(a,b){let c=[],d=new Map;if(a){for(let b of a)if(b.in[0]){let a;a="ERC721"===b.asset.type||"approve_for_all"===b.in[0].value?{id:`nft:${b.asset.name}`,nftName:b.asset.name,nftCount:b.in.length}:{id:`token:${b.asset.type}:${b.asset.symbol}:${b.asset.name}`,iconUrl:b.asset.logo_url,value:b.in[0].value,symbol:b.asset.symbol,usdValue:b.in[0].usd_price?Z(b.in[0].usd_price):void 0,decimals:b.asset.decimals},c.push(a)}else if(b.out[0]?.value){let a;a="ERC721"===b.asset.type||"approve_for_all"===b.out[0].value?{id:`nft:${b.asset.name}`,nftName:b.asset.name}:{id:`token:${b.asset.type}:${b.asset.symbol}:${b.asset.name}`,iconUrl:b.asset.logo_url,value:b.out[0].value,symbol:b.asset.symbol,usdValue:b.out[0].usd_price?Z(b.out[0].usd_price):void 0,decimals:b.asset.decimals},d.has(a.id)||d.set(a.id,a)}}for(let a of b)for(let b of Object.keys(a.spenders)){let c;c="ERC721"===a.asset.type||"approve_for_all"===a.spenders[b]?.value?{id:`nft:${a.asset.name}`,nftName:a.asset.name}:{id:`token:${a.asset.type}:${a.asset.symbol}:${a.asset.name}`,iconUrl:a.asset.logo_url,value:a.spenders[b]?.value,symbol:a.asset.symbol,usdValue:a.spenders[b]?.usd_price?Z(a.spenders[b]?.usd_price):void 0,decimals:a.asset.decimals},d.has(c.id)||d.set(c.id,c)}return{assetsIn:c,assetsOut:Array.from(d.values())}}(a.simulation.assets_diffs,a.simulation.exposures);if(0===c.length&&0===b.length)throw Error("No tokens found");ak(c),am(b)}})(a),ao("completed")}).catch(()=>ao("failed")))},[!!a.sendTransaction?.scanTransaction]),(0,c.useEffect)(()=>{a.sendTransaction?.scanTransaction&&"failed"!==an||((a,b,c)=>{if(b.isErc20Ish&&b.amount&&c){let a=(0,r.f)({amount:b.amount,decimals:c.decimals});aq(a),ak([{value:a,symbol:c?.symbol,decimals:c?.decimals}])}else if(a.value){let b=BigInt(a.value),c=aB?(0,s.a)(b,aB):void 0;ak(C&&c?[{value:c}]:[{value:(0,s.p)(b),symbol:at,decimals:18,usdValue:c}])}else ak(C?[{value:"$0"}]:[{value:"0",symbol:at,decimals:18}])})(aL?.tx??L,au,N)},[L,aL?.tx,au,N,an]),V)return(0,b.jsx)(K,{txn:aL?.tx??L,onClose:aM,receipt:V,transactionInfo:a.sendTransaction?.uiOptions.transactionInfo,tokenPrice:aB,tokenSymbol:at,receiptHeader:a.sendTransaction?.uiOptions.successHeader,receiptDescription:a.sendTransaction?.uiOptions.successDescription});if(Y)return(0,b.jsx)(A.T,{transactionError:Y,transactionHash:T??void 0,chainType:"ethereum",chainId:aL?.tx.chainId??L.chainId,onClose:aM,onRetry:({resetNonce:a})=>{aa(null);let b={...aL?.tx??L};a&&(b.nonce=void 0),M(b)}});let aZ=0!==I&&"number"==typeof F&&0!==F?()=>{G(F-1)}:void 0;return af&&ab?(0,b.jsx)(J,{details:ab,onBack:()=>ag(!1)}):(0,b.jsx)(A.a,{transactionIndex:F,onBack:aZ,maxIndex:I,disabled:aW&&!aN||ah,isSubmitting:R,submitError:Y,isPreparing:!aL&&!aH,isTokenPriceLoading:aC,isTokenContractInfoLoading:!ax&&!N,prepareError:aH??aL?.errors[0],symbol:N?.symbol,chain:as,img:aV,title:aT,subtitle:aU,txValue:L.value,rawTransaction:aL?.tx??L,fee:aP??aO,isSponsored:P,from:ar??"",to:az,tokenAddress:aA??void 0,network:E.chains.find(a=>a.id===L.chainId)?.name??"",transactionDetails:{...au,formattedAmount:ap},cta:aY,missingFunds:aW,action:av,balance:aS??aR??aQ,onClose:aM,onClick:aX?async()=>{if(!ar)return;if(!aN)throw Error("Funding wallet is not enabled");let b="FundingMethodSelectionScreen";g({...a,funding:{...a.funding,methodScreen:b,chainType:"ethereum",amount:(0,i.f)(BigInt(aL?.tx.value??0)+BigInt(aL?.totalGasEstimate?.toString()??0)),chain:as},solanaFundingData:a?.solanaFundingData}),h(b)}:async()=>{if(F<I)G(F+1);else{S(!0);try{let b=await w.getAccessToken();if(R||!b||!B||!D)return;let c=await a.sendTransaction.onConfirm({transactionRequest:aL?.tx??L});if(U(c),a.sendTransaction?.signOnly)return await new Promise(a=>setTimeout(a,l.D)),a?.sendTransaction?.onSuccess({hash:c}),z({shouldCallAuthOnSuccess:!1});let d=aK??await (0,u.b)(Number(L.chainId),y,x,{appId:E.id}),e=await d.waitForTransactionReceipt({hash:c});if("reverted"===e.status)throw Error("Transaction failed");X(e)}catch(a){console.warn({transaction:aL?.tx??L,error:a}),aa(a)}finally{S(!1)}}},validation:ad,hasScanDetails:!!ab,setIsScanDetailsOpen:ag,preventMaliciousTransaction:ah,setPreventMaliciousTransaction:ai,tokensSent:aj,tokensReceived:al,isScanning:"in progress"===an,isCancellable:a.sendTransaction?.uiOptions?.isCancellable??!1,functionName:ay})}};a.s(["SendTransactionScreen",0,aa,"default",0,aa])},417213,a=>{var b=a.i(900003);function c(a,b=6,d=!1,e=!1){let f=(parseFloat(a.toString())/1e9).toFixed(b).replace(/0+$/,"").replace(/\.$/,""),g=e?"":" SOL";return d?`${f}${g}`:`${"0"===f?"<0.001":f}${g}`}a.s(["a",0,function({amount:a,fee:d,tokenPrice:e,isUsdc:f}){let g=BigInt(Math.floor(parseFloat(a)*10**(f?6:9))),h=f?g:g+d;return{fundingAmountInBaseUnit:g,fundingAmountInUsd:e?(0,b.g)(g,e):void 0,totalPriceInUsd:e?(0,b.g)(h,e):void 0,totalPriceInNativeCurrency:c(h),feePriceInNativeCurrency:c(d),feePriceInUsd:e?(0,b.g)(d,e):void 0}},"g",0,c])},592552,a=>{a.s(["E",0,[{constant:!1,inputs:[{name:"_to",type:"address"},{name:"_value",type:"uint256"}],name:"transfer",outputs:[{name:"",type:"bool"}],payable:!1,stateMutability:"nonpayable",type:"function"}],"a",0,[{constant:!1,inputs:[{name:"_to",type:"address"},{name:"_value",type:"uint256"}],name:"transfer",outputs:[],payable:!1,stateMutability:"nonpayable",type:"function"}]])},900952,a=>{var b=a.i(271645),c=a.i(932298);a.s(["u",0,({enabled:a=!0}={})=>{let{showFiatPrices:d,getUsdPriceForSol:e}=(0,c.u)(),[f,g]=(0,b.useState)(!0),[h,i]=(0,b.useState)(void 0),[j,k]=(0,b.useState)(void 0);return(0,b.useEffect)(()=>{(async()=>{if(d&&a)try{g(!0);let a=await e();a?k(a):i(Error("Unable to fetch SOL price"))}catch(a){i(a)}finally{g(!1)}else g(!1)})()},[]),{solPrice:j,isSolPriceLoading:f,solPriceError:h}}])},352848,a=>{var b=a.i(271645),c=a.i(604677),d=a.i(683853),e=a.i(932298),f=a.i(900952);a.s(["u",0,function(a){let{tokenPrice:g,isTokenPriceLoading:h,tokenPriceError:i}=(a=>{let{showFiatPrices:f,getUsdTokenPrice:g,chains:h}=(0,e.u)(),[i,j]=(0,b.useState)(!0),[k,l]=(0,b.useState)(void 0),[m,n]=(0,b.useState)(void 0);return(0,b.useEffect)(()=>{a||=d.C;let b=(0,c.i)(h).find(b=>b.id===Number(a));(async()=>{if(f){if(!b)return j(!1),void l(Error(`Unable to fetch token price on chain id ${a}`));try{j(!0);let a=await g(b);a?n(a):l(Error(`Unable to fetch token price on chain id ${b.id}`))}catch(a){l(a)}finally{j(!1)}}else j(!1)})()},[a]),{tokenPrice:m,isTokenPriceLoading:i,tokenPriceError:k}})("solana"===a?-1:a),{solPrice:j,isSolPriceLoading:k,solPriceError:l}=(0,f.u)({enabled:"solana"===a});return"solana"===a?{tokenPrice:j,isTokenPriceLoading:k,tokenPriceError:l}:{tokenPrice:g,isTokenPriceLoading:h,tokenPriceError:i}}])},585296,a=>{var b=a.i(271645),c=a.i(309682),d=a.i(110163),e=a.i(89184),f=a.i(932298);a.s(["u",0,function({rpcConfig:a,appId:g,address:h,chain:i}){let{chains:j}=(0,f.u)(),[k,l]=(0,b.useState)(0n),[m,n]=(0,b.useState)(!1),o=(0,b.useMemo)(()=>{let b=i||j[0];if(b)return(0,c.f)({chain:i,transport:(0,d.f)((0,e.a)(b,a,g))})},[i,a,g]),p=(0,b.useCallback)(async()=>{if(!h||!o)return;n(!0);let a=await o.getBalance({address:h}).catch(console.error);return a?(l(a),n(!1),a):void 0},[o,h,l]);return(0,b.useEffect)(()=>{p().catch(console.error)},[]),{balance:k,isLoading:m,reloadBalance:p}}])}]);})()