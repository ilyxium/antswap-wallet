(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72903,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))});a.s(["f",0,c])},518139,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"}))});a.s(["f",0,c])},65249,a=>{var b=a.i(843476),c=a.i(72903),d=a.i(271645),e=a.i(81039),f=a.i(197623),g=a.i(404904),h=a.i(615146),i=a.i(810977),j=a.i(188072),k=a.i(213444),l=a.i(527042),m=a.i(355679),n=a.i(508599);function o({rows:a}){return(0,b.jsx)(n.R,{children:a.filter(a=>!!a).map((a,c)=>null!=a.value||a.isLoading?(0,b.jsxs)(n.a,{children:[(0,b.jsx)(m.L,{children:a.label}),(0,b.jsx)(m.V,{$isLoading:a.isLoading,children:a.value})]},c):null)})}var p=a.i(683853),q=a.i(69309),r=a.i(932298),s=a.i(917043),t=a.i(352848),u=a.i(377799),v=a.i(125445),w=a.i(631985),x=a.i(421720),y=a.i(654312),z=a.i(648328),A=a.i(104076),B=a.i(508819),C=a.i(28957),D=a.i(804070),E=a.i(584927),F=a.i(223606),G=a.i(900003),H=a.i(392482);function I(a){return BigInt(Math.floor(1e9*parseFloat(a)))}function J(a){return+K.format(parseFloat(a.toString())/1e9)}let K=Intl.NumberFormat(void 0,{maximumFractionDigits:8}),L={component:function(){let a=(0,p.u)(),{closePrivyModal:m,createAnalyticsEvent:n}=(0,r.u)(),{data:K,setModalData:L,navigate:M}=(0,p.b)(),{wallets:N}=(0,s.b)(),[O,P]=(0,d.useState)("preparing"),[Q,R]=(0,d.useState)(),[S,T]=(0,d.useState)(),[U,V]=(0,d.useState)();if(!K?.solanaFundingData)throw Error("Funding config is missing");if(!K.solanaFundingData.sourceWalletData)throw Error("Funding config is missing source wallet data");let{amount:W,asset:X,chain:Y,sourceWalletData:Z,destinationAddress:$,afterSuccessScreen:_}=K.solanaFundingData,aa=N.find(a=>a.address===Z.address&&(0,H.t)(Z.walletClientType)===(0,H.t)(a.standardWallet.name)),ab=(0,s.c)()(Y),{tokenPrice:ac,isTokenPriceLoading:ad}=(0,t.u)("solana");return(0,d.useEffect)(()=>{if("preparing"!==O||ad||!aa)return;let a="SOL"===X?I(W):BigInt(Math.floor(1e6*parseFloat(W)));T({amount:("SOL"===X&&ac?(0,G.g)(a,ac):W)??W}),("SOL"===X?async function({solanaClient:a,source:b,destination:c,amountInLamports:d}){let{value:e}=await a.rpc.getLatestBlockhash().send(),f={address:b},g=(0,w.pipe)((0,x.createTransactionMessage)({version:0}),a=>(0,y.setTransactionMessageFeePayerSigner)(f,a),a=>(0,x.setTransactionMessageLifetimeUsingBlockhash)(e,a),a=>(0,x.appendTransactionMessageInstruction)((0,v.X)({amount:d,source:f,destination:c}),a),a=>(0,z.compileTransaction)(a));return new Uint8Array((0,z.getTransactionEncoder)().encode(g))}({solanaClient:ab,source:aa.address,destination:$,amountInLamports:a}):async function({solanaClient:a,source:b,destination:c,amountInBaseUnits:d}){let e=(0,C.g)(a.chain),{value:f}=await a.rpc.getLatestBlockhash().send(),g={address:b},[h]=await (0,A.M)({mint:e,owner:b,tokenProgram:B.T}),[i]=await (0,A.M)({mint:e,owner:c,tokenProgram:B.T}),[j,k]=await Promise.all([a.rpc.getAccountInfo(h,{commitment:"confirmed",encoding:"jsonParsed"}).send().catch(()=>null),a.rpc.getAccountInfo(i,{commitment:"confirmed",encoding:"jsonParsed"}).send().catch(()=>null)]);if(!j?.value)throw Error(`Source token account does not exist for address: ${b}`);let l=(0,A.x)({payer:g,ata:i,owner:c,mint:e}),m=(0,w.pipe)((0,x.createTransactionMessage)({version:0}),a=>(0,y.setTransactionMessageFeePayerSigner)(g,a),a=>(0,x.setTransactionMessageLifetimeUsingBlockhash)(f,a),a=>k?.value?a:(0,x.appendTransactionMessageInstruction)(l,a),a=>(0,x.appendTransactionMessageInstruction)((0,A.r)({source:h,destination:i,authority:g,amount:d}),a),a=>(0,z.compileTransaction)(a));return new Uint8Array((0,z.getTransactionEncoder)().encode(m))}({solanaClient:ab,source:aa.address,destination:$,amountInBaseUnits:a})).then(R).catch(a=>{P("error"),V(a)})},[O,W,X,Y,aa,$,ad,ac]),(0,d.useEffect)(()=>{"preparing"===O&&Q&&(async function({tx:a,solanaClient:b,amount:c,asset:d,tokenPrice:e}){if(!a)return null;if("SOL"===d&&e){let d=I(c),f=(0,G.g)(d,e),g=await (0,D.f)({solanaClient:b,tx:a});return{amountInUsd:f,feeInUsd:e?(0,G.g)(g,e):void 0,totalInUsd:(0,G.g)(d+g,e)}}if("USDC"===d&&e){let d,f="$"+c,g=await (0,D.f)({solanaClient:b,tx:a}),h=(d=parseFloat(g.toString())/B.L*e)<.01?0:d;return{amountInUsd:f,feeInUsd:(0,G.g)(g,e),totalInUsd:"$"+(parseFloat(c)+h).toFixed(2)}}if("SOL"===d){let d=I(c),e=await (0,D.f)({solanaClient:b,tx:a});return{amountInSol:c+" SOL",feeInSol:J(e)+" SOL",totalInSol:J(d+e)+" SOL"}}return{amountInUsdc:c+" USDC",feeInSol:J(await (0,D.f)({solanaClient:b,tx:a}))+" SOL"}})({tx:Q,solanaClient:ab,amount:W,asset:X,tokenPrice:ac}).then(a=>{P("loaded"),T({amount:a?.amountInUsd??a?.amountInUsdc??a?.amountInSol??W,fee:a?.feeInUsd??a?.feeInSol,total:a?.totalInUsd??a?.totalInSol})}).catch(a=>{P("error"),V(a)})},[Q,W,X,O,ac]),(0,d.useEffect)(()=>{"error"===O&&U&&(L({errorModalData:{error:U,previousScreen:"FundSolWalletWithExternalSolanaWallet"},solanaFundingData:K.solanaFundingData}),M("ErrorScreen",!1))},[O,M]),(0,d.useEffect)(()=>{if("success"!==O)return;let a=setTimeout(_?()=>M(_):m,p.j);return()=>clearTimeout(a)},[O]),(0,b.jsxs)(b.Fragment,"success"===O?{children:[(0,b.jsx)(j.t,{}),(0,b.jsx)(g.R,{}),(0,b.jsxs)(g.C,{children:[(0,b.jsx)(c.f,{color:"var(--privy-color-success)",width:"64px",height:"64px"}),(0,b.jsx)(i.C,{title:"Success!",description:`You’ve successfully added ${W} ${X} to your ${a.name} wallet. It may take a minute before the funds are available to use.`})]}),(0,b.jsx)(g.a,{}),(0,b.jsx)(h.B,{})]}:"preparing"===O||"loaded"===O||"sending"===O?{children:[(0,b.jsx)(j.t,{}),(0,b.jsx)(g.e,{style:{marginTop:"16px"},children:(0,b.jsx)(k.I,{icon:aa?.standardWallet.icon,name:aa?.standardWallet.name})}),(0,b.jsx)(i.C,{style:{marginTop:"8px",marginBottom:"12px"},title:"sending"===O&&aa?`Confirming with ${aa.standardWallet.name}`:"Confirm transaction"}),(0,b.jsx)(o,{rows:[{label:"Source",value:(0,e.f)(Z.address)},{label:"Destination",value:(0,e.f)($)},{label:"Network",value:(0,F.g)(Y)},{label:"Amount",value:S?.amount,isLoading:"preparing"===O},{label:"Estimated fee",value:S?.fee,isLoading:"preparing"===O},{label:"Total",value:S?.total,isLoading:"preparing"===O}]}),(0,b.jsx)(f.P,{style:{marginTop:"1rem"},loading:"preparing"===O||"sending"===O,onClick:function(){"loaded"===O&&Q&&aa&&(P("sending"),(async function({transaction:a,chain:b,sourceWallet:c,solanaClient:d}){let{hasFunds:f}=await (0,D.s)({solanaClient:d,tx:a});if(!f)throw new q.P(`Wallet ${(0,e.f)(c.address)} does not have enough funds.`,void 0,q.c.INSUFFICIENT_BALANCE);let g=(0,E.g)((await c.signAndSendTransaction({transaction:a,chain:b}).catch(a=>{throw new q.P("Transaction was rejected by the user",a,q.c.TRANSACTION_FAILURE)})).signature);return await (0,s.w)({rpcSubscriptions:d.rpcSubscriptions,signature:g,timeout:2e4}),g})({solanaClient:ab,transaction:Q,chain:Y,sourceWallet:aa}).then(a=>{P("success"),n({eventName:u.O,payload:{provider:"external",status:"success",txHash:a,address:aa.address,value:W,chainType:"solana",clusterName:Y,token:X,destinationAddress:$,destinationValue:W,destinationChainType:"solana",destinationClusterName:Y,destinationToken:X}})}).catch(a=>{P("error"),V(a)}))},children:"Confirm"}),(0,b.jsx)(h.B,{})]}:{children:[(0,b.jsx)(j.t,{}),(0,b.jsx)(l.N,{}),(0,b.jsx)("div",{style:{marginTop:"1rem"}}),(0,b.jsx)(h.B,{})]})}};a.s(["FundSolWalletWithExternalSolanaWallet",0,L,"default",0,L],65249)},188072,a=>{var b=a.i(843476),c=a.i(683853),d=a.i(400212);a.s(["t",0,function({title:a}){let{currentScreen:e,navigateBack:f,navigate:g,data:h,setModalData:i}=(0,c.b)();return(0,b.jsx)(d.M,{title:a,backFn:"ManualTransferScreen"===e?f:e===h?.funding?.methodScreen?h.funding.comingFromSendTransactionScreen?()=>g("SendTransactionScreen"):void 0:h?.funding?.methodScreen?()=>{let a=h.funding;a.usingDefaultFundingMethod&&(a.usingDefaultFundingMethod=!1),i({funding:a,solanaFundingData:h?.solanaFundingData}),g(a.methodScreen)}:void 0})}])},213444,a=>{var b=a.i(843476),c=a.i(518139);a.s(["I",0,({icon:a,name:d})=>"string"==typeof a?(0,b.jsx)("img",{alt:`${d||"wallet"} logo`,src:a,style:{height:24,width:24,borderRadius:4}}):void 0===a?(0,b.jsx)(c.f,{style:{height:24,width:24}}):a?(0,b.jsx)(a,{style:{height:24,width:24}}):null])},404904,a=>{var b=a.i(997053);let c=b.z.div`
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
`,a.s(["B",0,c,"C",0,g,"F",0,i,"H",0,e,"R",0,k,"S",0,j,"a",0,l,"b",0,m,"c",0,h,"d",0,f,"e",0,d])},681401,a=>{var b=a.i(997053);let c=b.q`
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
`;a.s(["L",0,d,"s",0,c])},508599,a=>{var b=a.i(997053);let c=b.z.span`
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
`;a.s(["C",0,({title:a,description:c,icon:d,children:e,...g})=>(0,b.jsxs)(f,{...g,children:[d||null,(0,b.jsx)("h3",{children:a}),c&&"string"==typeof c?(0,b.jsx)("p",{children:c}):c,e]}),"S",0,d])},355679,a=>{var b=a.i(997053),c=a.i(681401);let d=b.z.span`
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
`;a.s(["L",0,d,"V",0,f,"a",0,e])},377799,a=>{a.s(["O",0,"sdk_fiat_on_ramp_completed_with_status"])},223606,a=>{a.s(["g",0,function(a){switch(a){case"solana:mainnet":return"Solana";case"solana:devnet":return"Devnet";case"solana:testnet":return"Testnet"}}])},900003,508819,a=>{a.s(["A",0,"ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL","D",0,{"solana:mainnet":{EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v:{symbol:"USDC",decimals:6,address:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"},Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB:{symbol:"USDT",decimals:6,address:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:devnet":{"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU":{symbol:"USDC",decimals:6,address:"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU"},EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS:{symbol:"USDT",decimals:6,address:"EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:testnet":{}},"J",0,["JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4"],"L",0,1e9,"R",0,["CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C","CPMDWBwJDtYax9qW7AyRuVC19Cc4L4Vcy4n2BHAbHkCW"],"S",0,"11111111111111111111111111111111","T",0,"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA","a",0,"TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"],508819);let b=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2});a.s(["g",0,function(a,c){let d=parseFloat(a.toString())/1e9,e=b.format(c*d);return"$0.00"===e?"<$0.01":e}],900003)},28957,a=>{var b=a.i(508819);a.s(["g",0,function(a){let[c]=Object.entries(b.D[a]).find(([a,b])=>"USDC"===b.symbol)??[];return c}])},900952,a=>{var b=a.i(271645),c=a.i(932298);a.s(["u",0,({enabled:a=!0}={})=>{let{showFiatPrices:d,getUsdPriceForSol:e}=(0,c.u)(),[f,g]=(0,b.useState)(!0),[h,i]=(0,b.useState)(void 0),[j,k]=(0,b.useState)(void 0);return(0,b.useEffect)(()=>{(async()=>{if(d&&a)try{g(!0);let a=await e();a?k(a):i(Error("Unable to fetch SOL price"))}catch(a){i(a)}finally{g(!1)}else g(!1)})()},[]),{solPrice:j,isSolPriceLoading:f,solPriceError:h}}])},352848,a=>{var b=a.i(271645),c=a.i(604677),d=a.i(683853),e=a.i(932298),f=a.i(900952);a.s(["u",0,function(a){let{tokenPrice:g,isTokenPriceLoading:h,tokenPriceError:i}=(a=>{let{showFiatPrices:f,getUsdTokenPrice:g,chains:h}=(0,e.u)(),[i,j]=(0,b.useState)(!0),[k,l]=(0,b.useState)(void 0),[m,n]=(0,b.useState)(void 0);return(0,b.useEffect)(()=>{a||=d.C;let b=(0,c.i)(h).find(b=>b.id===Number(a));(async()=>{if(f){if(!b)return j(!1),void l(Error(`Unable to fetch token price on chain id ${a}`));try{j(!0);let a=await g(b);a?n(a):l(Error(`Unable to fetch token price on chain id ${b.id}`))}catch(a){l(a)}finally{j(!1)}}else j(!1)})()},[a]),{tokenPrice:m,isTokenPriceLoading:i,tokenPriceError:k}})("solana"===a?-1:a),{solPrice:j,isSolPriceLoading:k,solPriceError:l}=(0,f.u)({enabled:"solana"===a});return"solana"===a?{tokenPrice:j,isTokenPriceLoading:k,tokenPriceError:l}:{tokenPrice:g,isTokenPriceLoading:h,tokenPriceError:i}}])}]);})()