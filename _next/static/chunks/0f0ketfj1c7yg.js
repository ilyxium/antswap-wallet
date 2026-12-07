(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,466971,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(126849),h=a.i(197623);let i=f.z.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`,j=f.z.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`,k=f.z.a`
  font-size: 14px;
  color: var(--privy-color-foreground);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;a.s(["A",0,({address:a,showCopyIcon:f,url:l,className:m})=>{let[n,o]=(0,e.useState)(!1);function p(b){b.stopPropagation(),navigator.clipboard.writeText(a).then(()=>o(!0)).catch(console.error)}return(0,e.useEffect)(()=>{if(n){let a=setTimeout(()=>o(!1),3e3);return()=>clearTimeout(a)}},[n]),(0,b.jsxs)(i,l?{children:[(0,b.jsx)(k,{title:a,className:m,href:`${l}/address/${a}`,target:"_blank",children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:16})]}:{children:["Copy",(0,b.jsx)(d.f,{size:16})]})})]}:{children:[(0,b.jsx)(j,{title:a,className:m,children:(0,g.f)(a)}),f&&(0,b.jsx)(h.S,{onClick:p,size:"sm",style:{gap:"0.375rem",fontSize:"14px"},children:(0,b.jsxs)(b.Fragment,n?{children:["Copied",(0,b.jsx)(c.f,{size:14})]}:{children:["Copy",(0,b.jsx)(d.f,{size:14})]})})]})}])},290382,a=>{var b=a.i(997053);let c=b.z.span`
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */

  color: var(--privy-color-error);
`;a.s(["E",0,c])},188072,a=>{var b=a.i(843476),c=a.i(683853),d=a.i(400212);a.s(["t",0,function({title:a}){let{currentScreen:e,navigateBack:f,navigate:g,data:h,setModalData:i}=(0,c.b)();return(0,b.jsx)(d.M,{title:a,backFn:"ManualTransferScreen"===e?f:e===h?.funding?.methodScreen?h.funding.comingFromSendTransactionScreen?()=>g("SendTransactionScreen"):void 0:h?.funding?.methodScreen?()=>{let a=h.funding;a.usingDefaultFundingMethod&&(a.usingDefaultFundingMethod=!1),i({funding:a,solanaFundingData:h?.solanaFundingData}),g(a.methodScreen)}:void 0})}])},510912,a=>{var b=a.i(843476),c=a.i(271645);let d=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"}))});var e=a.i(997053);let f=e.z.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-info-bg);
  border: 1px solid var(--privy-color-border-info);
  align-items: flex-start;
  padding: 0.75rem;
  border-radius: 0.5rem;
  overflow: clip;
  width: 100%;
`,g=e.z.div`
  color: ${a=>"dark"===a.$theme?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  flex: 1;
  text-align: left;

  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  font-feature-settings:
    'calt' 0,
    'kern' 0;
`;a.s(["I",0,({children:a,theme:c,className:e})=>(0,b.jsxs)(f,{$theme:c,className:e,children:[(0,b.jsx)(d,{width:"16px",height:"16px",color:"var(--privy-color-foreground-2)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(g,{$theme:c,children:a})]})],510912)},267669,a=>{var b=a.i(997053);let c=b.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */
`;a.s(["L",0,c])},404904,a=>{var b=a.i(997053);let c=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  margin-top: auto;
  gap: 16px;
  flex-grow: 100;
`,d=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  width: 100%;
`,e=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`,f=(0,b.z)(d)`
  padding: 20px 0;
`,g=(0,b.z)(d)`
  gap: 16px;
`,h=b.z.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`,i=b.z.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;b.z.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
`;let j=b.z.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  gap: 8px;
  padding: 16px;
  margin-top: 16px;
  margin-bottom: 16px;
  width: 100%;
  background: var(--privy-color-background-2);
  border-radius: var(--privy-border-radius-md);
  && h4 {
    color: var(--privy-color-foreground-3);
    font-size: 14px;
    text-decoration: underline;
    font-weight: 500;
  }
  && p {
    color: var(--privy-color-foreground-3);
    font-size: 14px;
  }
`,k=b.z.div`
  height: 16px;
`,l=b.z.div`
  height: 12px;
`;b.z.div`
  position: relative;
`;let m=b.z.div`
  height: ${a=>a.height??"12"}px;
`;b.z.div`
  background-color: var(--privy-color-accent);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  border-color: white;
  border-width: 2px !important;
`,a.s(["B",0,c,"C",0,g,"F",0,i,"H",0,e,"R",0,k,"S",0,j,"a",0,l,"b",0,m,"c",0,h,"d",0,f,"e",0,d])},930596,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(644616),e=a.i(81039),f=a.i(197623),g=a.i(404904),h=a.i(615146),i=a.i(306618),j=a.i(188072),k=a.i(510912),l=a.i(317842),m=a.i(456842),n=a.i(202661),o=a.i(683853),p=a.i(126849),q=a.i(932298),r=a.i(585296),s=a.i(437889),t=a.i(377799),u=a.i(742173),v=a.i(223606),w=a.i(28957),x=a.i(417213),y=a.i(771921);let z={component:()=>{let{wallets:a}=(0,s.u)(),{connectors:z}=(0,q.u)(),B=z.filter(p.j).flatMap(a=>a.wallets),{data:C,setModalData:D,navigate:E,lastScreen:F}=(0,o.b)(),{rpcConfig:G,appId:H,createAnalyticsEvent:I,closePrivyModal:J}=(0,q.u)(),K=(0,o.u)(),[L,M]=(0,c.useState)(void 0),[N,O]=(0,c.useState)(!1),P=C?.funding,{reloadBalance:Q}=(0,r.u)({rpcConfig:G,appId:H,address:"ethereum"===P.chainType?P.address:void 0,chain:"ethereum"===P.chainType?P.chain:void 0}),R="solana"===P.chainType,S=R?P.isUSDC?"USDC":"SOL":P.erc20Address?P.erc20ContractInfo?.symbol:P.chain.nativeCurrency.symbol,T=R?B.find(({address:a})=>a===P.address):a.find(({address:a})=>(0,p.f)(a)===(0,p.f)(P.address));if(!P)return D({errorModalData:{error:Error("Couldn't find funding config"),previousScreen:F||"FundingMethodSelectionScreen"},funding:C?.funding,solanaFundingData:C?.solanaFundingData,sendTransaction:C?.sendTransaction}),E("ErrorScreen"),(0,b.jsx)(b.Fragment,{});(0,c.useEffect)(()=>{let a=R?async function(){if("solana"!==P.chainType)return;let a=K.solanaRpcs[P.chain];a?(P.isUSDC?async function({rpc:a,address:b,mintAddress:c}){let d=await a.getTokenAccountsByOwner(b,{mint:c},{encoding:"jsonParsed",commitment:"confirmed"}).send(),e=d.value[0]?.account;return e?BigInt(e.data.parsed.info.tokenAmount.amount):0n}({rpc:a.rpc,address:P.address,mintAddress:(0,w.g)(P.chain)}):(0,u.i)({rpc:a.rpc,address:P.address})).then(a=>{let b=BigInt(a);L&&b>L&&(O(!0),I({eventName:t.O,payload:{provider:"manual",status:"success",chainType:"solana",address:T?.address,value:P.isUSDC?(0,d.f)(b-L,6):(0,d.f)(b-L,9),token:P.isUSDC?"USDC":"SOL"}})),M(b)}):console.warn("Unable to load solana rpc, skipping balance")}:async function(){"ethereum"===P.chainType&&(async()=>{if(!P.erc20Address)return await Q()??BigInt(0);{let{balance:a}=await (0,y.g)({chain:P.chain,address:P.address,erc20Address:P.erc20Address,rpcConfig:G,appId:H});return a}})().then(a=>{L&&a>L&&(O(!0),I({eventName:t.O,payload:{provider:"manual",status:"success",chainType:"ethereum",address:T?.address,chainId:P.chain.id,value:(0,d.f)(a-L,P.erc20ContractInfo?.decimals??18),token:P.erc20ContractInfo?.symbol??P.erc20Address??"ETH"}})),M(a)}).catch(()=>M(void 0))},b=setInterval(a,2e3);return a(),()=>clearInterval(b)},[L]);let U=(0,c.useMemo)(()=>null==L?"":P.isUSDC?(0,e.e)({amount:L,decimals:6}):R?(0,x.g)(L,3,!0,!0):null!=P.erc20ContractInfo?.decimals?(0,e.e)({amount:L,decimals:P.erc20ContractInfo.decimals}):(0,e.w)({wei:L}),[L,R,P]),V="ethereum"===P.chainType?P.chain.name:(0,v.g)(P.chain),W=(0,c.useMemo)(()=>""===P.uiConfig?.receiveFundsTitle?null:(0,b.jsx)(m.T,{children:P.uiConfig?.receiveFundsTitle??`Receive ${P.amount} ${S??""}`.trim()}),[P.uiConfig?.receiveFundsTitle,P.amount,S]),X=(0,c.useMemo)(()=>""===P.uiConfig?.receiveFundsSubtitle?null:(0,b.jsx)(l.S,{children:P.uiConfig?.receiveFundsSubtitle??`Scan this code or copy your wallet address to receive funds on ${V}.`}),[P.uiConfig?.receiveFundsSubtitle,V]),Y="solana"===P.chainType&&P.isUSDC&&(0,w.g)(P.chain)?`?spl-token=${(0,w.g)(P.chain)}`:"";return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(j.t,{}),W,X,(0,b.jsxs)(g.c,{style:{gap:"1rem",margin:W||X?"1rem 0":"0"},children:[(0,b.jsx)(i.Q,{url:`${P.chainType}:${P.address}${Y}`,size:200,squareLogoElement:A}),(0,b.jsxs)(k.I,{theme:K.appearance.palette.colorScheme,children:["Make sure to send funds on ",V,"."]}),(0,b.jsx)(n.W,{title:"Your wallet",errMsg:void 0,showCopyButton:!0,balance:`${U} ${S}`,address:P.address}),N&&(0,b.jsx)(f.P,{onClick:()=>J({shouldCallAuthOnSuccess:!1,isSuccess:!0}),children:"Continue"})]}),(0,b.jsx)(h.B,{})]})}},A=({...a})=>(0,b.jsx)(u.B,{color:"black",...a});a.s(["ManualTransferScreen",0,z,"default",0,z])},317842,a=>{var b=a.i(997053);let c=b.z.span`
  margin-top: 4px;
  color: var(--privy-color-foreground);
  text-align: center;

  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem; /* 157.143% */

  && a {
    color: var(--privy-color-accent);
  }
`;a.s(["S",0,c])},456842,a=>{var b=a.i(997053);let c=b.z.span`
  color: var(--privy-color-foreground);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.875rem; /* 166.667% */
  text-align: center;
`;a.s(["T",0,c])},202661,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053),g=a.i(197623),h=a.i(290382),i=a.i(267669),j=a.i(466971),k=a.i(272313);let l=(0,f.z)(k.B)`
  && {
    padding: 0.75rem;
    height: 56px;
  }
`,m=f.z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`,n=f.z.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`,o=f.z.div`
  font-size: 12px;
  line-height: 1rem;
  color: var(--privy-color-foreground-3);
`,p=(0,f.z)(i.L)`
  text-align: left;
  margin-bottom: 0.5rem;
`,q=(0,f.z)(h.E)`
  margin-top: 0.25rem;
`,r=(0,f.z)(g.S)`
  && {
    gap: 0.375rem;
    font-size: 14px;
  }
`;a.s(["W",0,({errMsg:a,balance:f,address:g,className:h,title:i,showCopyButton:k=!1})=>{let[s,t]=(0,e.useState)(!1);return(0,e.useEffect)(()=>{if(s){let a=setTimeout(()=>t(!1),3e3);return()=>clearTimeout(a)}},[s]),(0,b.jsxs)("div",{children:[i&&(0,b.jsx)(p,{children:i}),(0,b.jsx)(l,{className:h,$state:a?"error":void 0,children:(0,b.jsxs)(m,{children:[(0,b.jsxs)(n,{children:[(0,b.jsx)(j.A,{address:g,showCopyIcon:!1}),void 0!==f&&(0,b.jsx)(o,{children:f})]}),k&&(0,b.jsx)(r,{onClick:function(a){a.stopPropagation(),navigator.clipboard.writeText(g).then(()=>t(!0)).catch(console.error)},size:"sm",children:(0,b.jsxs)(b.Fragment,s?{children:["Copied",(0,b.jsx)(c.f,{size:14})]}:{children:["Copy",(0,b.jsx)(d.f,{size:14})]})})]})}),a&&(0,b.jsx)(q,{children:a})]})}])},377799,a=>{a.s(["O",0,"sdk_fiat_on_ramp_completed_with_status"])},223606,a=>{a.s(["g",0,function(a){switch(a){case"solana:mainnet":return"Solana";case"solana:devnet":return"Devnet";case"solana:testnet":return"Testnet"}}])},771921,a=>{var b=a.i(309682),c=a.i(110163),d=a.i(89184);let e=[{constant:!0,inputs:[{name:"_owner",type:"address"}],name:"balanceOf",outputs:[{name:"balance",type:"uint256"}],payable:!1,stateMutability:"view",type:"function"}];a.s(["g",0,async({chain:a,address:f,appId:g,rpcConfig:h,erc20Address:i})=>{let j=(0,b.f)({chain:a,transport:(0,c.f)((0,d.a)(a,h,g))});return{balance:await j.readContract({address:i,abi:e,functionName:"balanceOf",args:[f]}).catch(()=>0n),chain:a}}])},900003,508819,a=>{a.s(["A",0,"ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL","D",0,{"solana:mainnet":{EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v:{symbol:"USDC",decimals:6,address:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"},Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB:{symbol:"USDT",decimals:6,address:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:devnet":{"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU":{symbol:"USDC",decimals:6,address:"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU"},EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS:{symbol:"USDT",decimals:6,address:"EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:testnet":{}},"J",0,["JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4"],"L",0,1e9,"R",0,["CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C","CPMDWBwJDtYax9qW7AyRuVC19Cc4L4Vcy4n2BHAbHkCW"],"S",0,"11111111111111111111111111111111","T",0,"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA","a",0,"TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"],508819);let b=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2});a.s(["g",0,function(a,c){let d=parseFloat(a.toString())/1e9,e=b.format(c*d);return"$0.00"===e?"<$0.01":e}],900003)},28957,a=>{var b=a.i(508819);a.s(["g",0,function(a){let[c]=Object.entries(b.D[a]).find(([a,b])=>"USDC"===b.symbol)??[];return c}])},272313,a=>{var b=a.i(997053);let c=b.m`
  && {
    border-width: 1px;
    padding: 0.5rem 1rem;
  }

  width: 100%;
  text-align: left;
  border: solid 1px var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-md);
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${a=>"error"===a.$state?"\n        border-color: var(--privy-color-error);\n        background: var(--privy-color-error-bg);\n      ":""}
`,d=b.z.div`
  ${c}
`;a.s(["B",0,d,"a",0,c])},417213,a=>{var b=a.i(900003);function c(a,b=6,d=!1,e=!1){let f=(parseFloat(a.toString())/1e9).toFixed(b).replace(/0+$/,"").replace(/\.$/,""),g=e?"":" SOL";return d?`${f}${g}`:`${"0"===f?"<0.001":f}${g}`}a.s(["a",0,function({amount:a,fee:d,tokenPrice:e,isUsdc:f}){let g=BigInt(Math.floor(parseFloat(a)*10**(f?6:9))),h=f?g:g+d;return{fundingAmountInBaseUnit:g,fundingAmountInUsd:e?(0,b.g)(g,e):void 0,totalPriceInUsd:e?(0,b.g)(h,e):void 0,totalPriceInNativeCurrency:c(h),feePriceInNativeCurrency:c(d),feePriceInUsd:e?(0,b.g)(d,e):void 0}},"g",0,c])},585296,a=>{var b=a.i(271645),c=a.i(309682),d=a.i(110163),e=a.i(89184),f=a.i(932298);a.s(["u",0,function({rpcConfig:a,appId:g,address:h,chain:i}){let{chains:j}=(0,f.u)(),[k,l]=(0,b.useState)(0n),[m,n]=(0,b.useState)(!1),o=(0,b.useMemo)(()=>{let b=i||j[0];if(b)return(0,c.f)({chain:i,transport:(0,d.f)((0,e.a)(b,a,g))})},[i,a,g]),p=(0,b.useCallback)(async()=>{if(!h||!o)return;n(!0);let a=await o.getBalance({address:h}).catch(console.error);return a?(l(a),n(!1),a):void 0},[o,h,l]);return(0,b.useEffect)(()=>{p().catch(console.error)},[]),{balance:k,isLoading:m,reloadBalance:p}}])},245953,(a,b,c)=>{var d={single_source_shortest_paths:function(a,b,c){var e,f,g,h,i,j,k,l={},m={};m[b]=0;var n=d.PriorityQueue.make();for(n.push(b,0);!n.empty();)for(g in f=(e=n.pop()).value,h=e.cost,i=a[f]||{})i.hasOwnProperty(g)&&(j=h+i[g],k=m[g],(void 0===m[g]||k>j)&&(m[g]=j,n.push(g,j),l[g]=f));if(void 0!==c&&void 0===m[c])throw Error(["Could not find a path from ",b," to ",c,"."].join(""));return l},extract_shortest_path_from_predecessor_list:function(a,b){for(var c=[],d=b;d;)c.push(d),a[d],d=a[d];return c.reverse(),c},find_path:function(a,b,c){var e=d.single_source_shortest_paths(a,b,c);return d.extract_shortest_path_from_predecessor_list(e,c)},PriorityQueue:{make:function(a){var b,c=d.PriorityQueue,e={};for(b in a=a||{},c)c.hasOwnProperty(b)&&(e[b]=c[b]);return e.queue=[],e.sorter=a.sorter||c.default_sorter,e},default_sorter:function(a,b){return a.cost-b.cost},push:function(a,b){this.queue.push({value:a,cost:b}),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}};b.exports=d},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)}]);})()