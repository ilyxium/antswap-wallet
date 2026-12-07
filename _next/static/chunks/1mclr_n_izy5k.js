(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,393794,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m19.5 8.25-7.5 7.5-7.5-7.5"}))});a.s(["f",0,c])},446016,a=>{var b=a.i(843476),c=a.i(72903),d=a.i(271645),e=a.i(57159),f=a.i(911347),g=a.i(24335),h=a.i(309682),i=a.i(110163),j=a.i(644616),k=a.i(604677),l=a.i(404904),m=a.i(615146),n=a.i(810977),o=a.i(188072),p=a.i(527042),q=a.i(683853),r=a.i(69309),s=a.i(126849),t=a.i(932298),u=a.i(352848),v=a.i(437889),w=a.i(377799),x=a.i(458789),y=a.i(742173),z=a.i(223606),A=a.i(417213),B=a.i(237460),C=a.i(89184),D=a.i(929970);let E={component:()=>{let a=(0,q.u)(),{rpcConfig:E,appId:F,closePrivyModal:G,createAnalyticsEvent:H}=(0,t.u)(),{navigate:I,setModalData:J,data:K}=(0,q.b)(),L=(0,q.u)(),{wallets:M}=(0,v.u)(),[N,O]=(0,d.useState)(null),[P,Q]=(0,d.useState)(null),[R,S]=(0,d.useState)([]),[T,U]=(0,d.useState)(0),[V,W]=(0,d.useState)(!1),[X,Y]=(0,d.useState)(!1),[Z,$]=(0,d.useState)(!1),[_,aa]=(0,d.useState)(!1),[ab,ac]=(0,d.useState)(),[ad,ae]=(0,d.useState)(),[af,ag]=(0,d.useState)();if(!K?.funding||"solana"!==K.funding.chainType)throw Error("Invalid funding data");let{address:ah,chain:ai,connectedWallet:aj}=K.funding,[ak,al]=(0,d.useState)(K.funding.amount),am=("ethereum"===aj?.type?aj:void 0)??M[0],an=(0,s.u)(am?.walletClientType||"unknown"),ao=an?.name||"wallet",[ap,aq]=(0,d.useState)(null);(0,d.useEffect)(()=>{(async()=>{if(!am)return;let a=await am.getEthereumProvider();aq((0,e.f)({account:am.address,transport:(0,f.f)(a)}).extend(g.f))})().catch(console.error)},[am]);let[ar,as]=(0,d.useState)(0n),at=(0,A.g)(ar);(0,d.useEffect)(()=>{let b=a.solanaRpcs[ai];b?(0,y.i)({rpc:b.rpc,address:ah}).then(a=>as(BigInt(a))).catch(console.error):console.warn("Unable to load solana rpc, skipping balance")},[]);let[au,av]=(0,d.useState)(),{tokenPrice:aw}=(0,u.u)("solana"),{fundingAmountInBaseUnit:ax,fundingAmountInUsd:ay}=(0,A.a)({amount:ak,fee:0n,tokenPrice:aw,isUsdc:K.funding.isUSDC});if((0,d.useEffect)(()=>{(async()=>{if(!ap||!am)return;let a=["solana:testnet","solana:devnet"].includes(ai);a&&console.warn("Solana testnets are not supported for bridging");let b=(0,k.i)(L.chains).filter(({testnet:b})=>!!b===a),c=(await (0,B.g)({chains:b,address:am.address,appId:F,rpcConfig:E})).filter(a=>a.balance>0n);if(c.length<1)return void O(new r.P(`Wallet ${(0,s.f)(am.address)} does not have enough funds.`,void 0,r.c.INSUFFICIENT_BALANCE));c.sort((a,b)=>Number(b.balance-a.balance));let d=(await Promise.allSettled(c.map(async a=>({...a,quote:await (0,x.g)({isTestnet:!1,input:(0,x.t)({amount:ax.toString(),user:am.address,recipient:ah,destinationChainId:x.c,destinationCurrency:x.b,originChainId:a.chain.id})})})))).filter(a=>"fulfilled"===a.status).map(a=>a.value);if(d.length<1)return void O(new r.P(`Unable to fetch quotes for bridging. Wallet ${(0,s.f)(am.address)} does not have enough funds.`,void 0,r.c.INSUFFICIENT_BALANCE));let e=d.map(({quote:a,balance:b,chain:c})=>({bridgeTx:(0,x.a)(a),balance:b,chain:c,isErc20Quote:!1})).filter(({bridgeTx:a})=>!!a);if(e.length>1)return void S(e);let f=e.at(0);f?(Y(!0),av({data:f.bridgeTx.data,to:f.bridgeTx.to,value:f.bridgeTx.value,requestId:f.bridgeTx.requestId,chain:f.chain})):O(new r.P(`Unable to select bridge option from quotes. Wallet ${(0,s.f)(am.address)} does not have enough funds.`,void 0,r.c.INSUFFICIENT_BALANCE))})().catch(console.error)},[ap]),(0,d.useEffect)(()=>{(async()=>{let a,b;if(!ap||!am||V||Z||!au)return;W(!0);let c=(0,h.f)({chain:au.chain,transport:(0,i.f)((0,C.a)(au.chain,E,F))});try{a=await c.prepareTransactionRequest({account:am.address,to:au.to,chain:au.chain,data:au.data,value:BigInt(au.value??0)})}catch(a){console.error(a),R.length>1&&Q(a.shortMessage??"Something went wrong")}if(a){"eip1559"===a.type||"eip4844"===a.type||"eip7702"===a.type?void 0!==a.gasPrice&&delete a.gasPrice:("legacy"===a.type||"eip2930"===a.type)&&(void 0!==a.maxFeePerGas&&delete a.maxFeePerGas,void 0!==a.maxPriorityFeePerGas&&delete a.maxPriorityFeePerGas),W(!1),$(!0);try{await ap.switchChain({id:au.chain.id})}catch(a){await ap.addChain({chain:au.chain}),await ap.switchChain({id:au.chain.id})}try{b=await ap.sendTransaction(a)}catch(a){console.error(a),"TransactionExecutionError"===a.name&&(R.length<1?O(new r.P(a.shortMessage,void 0,r.c.TRANSACTION_FAILURE)):Q(a.shortMessage??"Something went wrong"))}if(b)return await ap.waitForTransactionReceipt({hash:b}),X?(ag("pending"),ac(b),void ae(au.requestId)):($(!1),aa(!0),void H({eventName:w.O,payload:{provider:"external",status:"success",txHash:b,address:am.address,chainId:au.chain.id,chainType:"ethereum",value:au.value?(0,j.f)(BigInt(au.value),18):void 0,token:"ETH",destination:ah,destinationClusterName:"mainnet-beta",destinationChainType:"solana",destinationValue:(0,j.f)(ax,9),destinationToken:"SOL"}}));$(!1)}else W(!1)})().catch(console.error)},[ap,au]),(0,x.u)({transactionHash:ab,requestId:ad,isTestnet:!1,bridgingStatus:af,setBridgingStatus:ag,onSuccess({transactionHash:a}){Y(!1),aa(!0),H({eventName:w.O,payload:{provider:"external",status:"success",txHash:a,address:am?.address,chainId:au?.chain.id,chainType:"ethereum",value:au?.value?(0,j.f)(BigInt(au.value),18):void 0,token:"ETH",destination:ah,destinationClusterName:"mainnet-beta",destinationChainType:"solana",destinationValue:(0,j.f)(ax,9),destinationToken:"SOL"}})},onFailure({error:a}){Y(!1),O(a)}}),(0,d.useEffect)(()=>{N&&(J({funding:K?.funding,solanaFundingData:K?.solanaFundingData,sendTransaction:K?.sendTransaction,errorModalData:{error:N,previousScreen:"TransferFromWalletScreen"}}),I("ErrorScreen",!1))},[N]),(0,d.useEffect)(()=>{if(!_)return;let a=setTimeout(G,q.j);return()=>clearTimeout(a)},[_]),_)return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(o.t,{}),(0,b.jsx)(l.R,{}),(0,b.jsxs)(l.C,{children:[(0,b.jsx)(c.f,{color:"var(--privy-color-success)",width:"64px",height:"64px"}),(0,b.jsx)(n.C,{title:"Success!",description:`You’ve successfully added ${ak} SOL to your ${L.name} wallet. It may take a minute before the funds are available to use.`})]}),(0,b.jsx)(l.a,{}),(0,b.jsx)(m.B,{})]});let az=R[T];return R.length>1&&az?(0,b.jsx)(B.B,{displayName:ao,configuredFundingChain:ai,formattedBalance:at,fundingAmount:ak,fundingCurrency:"SOL",fundingAmountInUsd:ay,options:R,selectedOption:az,isPreparing:V,isSubmitting:Z,addressToFund:ah,fundingWalletAddress:am?.address||"",errorMessage:P,onSubmit:()=>{K.funding?.amount===ak?(Y(!0),av({to:az.bridgeTx.to,data:az.bridgeTx.data,value:az.bridgeTx.value,requestId:az.bridgeTx.requestId,chain:az.chain})):(async function(){if(am&&az)try{let a=await (0,x.g)({isTestnet:!1,input:(0,x.t)({amount:ax.toString(),user:am.address,recipient:ah,destinationChainId:x.c,destinationCurrency:x.b,originChainId:az.chain.id})}),b=(0,x.a)(a);if(!b)throw Error("Invalid transaction request");Y(!0),av({data:b.data,to:b.to,value:b.value,requestId:b.requestId,chain:az.chain})}catch(a){console.error(a),O(new r.P("Unable to fetch quotes for bridging",a,r.c.INSUFFICIENT_BALANCE))}})().catch(console.error)},onSelect:a=>{a!==T&&(Q(null),U(a))},onAmountChange:al}):Z&&am?(0,b.jsx)(D.T,{walletClientType:am?.walletClientType||"unknown",displayName:ao,addressToFund:ah,isBridging:X,isErc20Flow:!1,chainId:"solana",chainName:(0,z.g)(ai),totalPriceInUsd:void 0,totalPriceInNativeCurrency:void 0,gasPriceInUsd:void 0,gasPriceInNativeCurrency:void 0}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(o.t,{}),(0,b.jsx)(p.N,{}),(0,b.jsx)("div",{style:{marginTop:"1rem"}}),(0,b.jsx)(m.B,{})]})}};a.s(["AwaitingEvmToSolBridgingScreen",0,E,"default",0,E])},404904,a=>{var b=a.i(997053);let c=b.z.div`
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
`,a.s(["B",0,c,"C",0,g,"F",0,i,"H",0,e,"R",0,k,"S",0,j,"a",0,l,"b",0,m,"c",0,h,"d",0,f,"e",0,d])},337625,a=>{var b=a.i(285973),c=a.i(932298),d=a.i(126849);let e=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2}),f=(a,c=6,d=!1)=>{let e=parseFloat((0,b.f)(a)).toFixed(c).replace(/0+$/,"").replace(/\.$/,"");return d?e:`${"0"===e?"<0.001":e}`};a.s(["a",0,(a,c)=>{let d,f=(d=c*parseFloat((0,b.f)(a)),e.format(d));return"$0.00"===f?"<$0.01":f},"b",0,(a,b,c=6,d=!1)=>`${f(a,c,d)} ${b}`,"c",0,(a,b)=>{let{chains:e}=(0,c.u)(),f=`https://etherscan.io/address/${b}`,g=`${(0,d.d)(a,e)}/address/${b}`;try{new URL(g)}catch{return f}return g},"g",0,(a,b)=>{let c,d=(c=b*parseFloat(a),e.format(c));return"$0.00"!==d?d:"<$0.01"},"p",0,f,"s",0,a=>a.reduce((a,b)=>a+b,0n)])},900003,508819,a=>{a.s(["A",0,"ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL","D",0,{"solana:mainnet":{EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v:{symbol:"USDC",decimals:6,address:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"},Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB:{symbol:"USDT",decimals:6,address:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:devnet":{"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU":{symbol:"USDC",decimals:6,address:"4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU"},EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS:{symbol:"USDT",decimals:6,address:"EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS"},So11111111111111111111111111111111111111112:{symbol:"SOL",decimals:9,address:"So11111111111111111111111111111111111111112"}},"solana:testnet":{}},"J",0,["JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4"],"L",0,1e9,"R",0,["CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C","CPMDWBwJDtYax9qW7AyRuVC19Cc4L4Vcy4n2BHAbHkCW"],"S",0,"11111111111111111111111111111111","T",0,"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA","a",0,"TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"],508819);let b=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2});a.s(["g",0,function(a,c){let d=parseFloat(a.toString())/1e9,e=b.format(c*d);return"$0.00"===e?"<$0.01":e}],900003)},417213,a=>{var b=a.i(900003);function c(a,b=6,d=!1,e=!1){let f=(parseFloat(a.toString())/1e9).toFixed(b).replace(/0+$/,"").replace(/\.$/,""),g=e?"":" SOL";return d?`${f}${g}`:`${"0"===f?"<0.001":f}${g}`}a.s(["a",0,function({amount:a,fee:d,tokenPrice:e,isUsdc:f}){let g=BigInt(Math.floor(parseFloat(a)*10**(f?6:9))),h=f?g:g+d;return{fundingAmountInBaseUnit:g,fundingAmountInUsd:e?(0,b.g)(g,e):void 0,totalPriceInUsd:e?(0,b.g)(h,e):void 0,totalPriceInNativeCurrency:c(h),feePriceInNativeCurrency:c(d),feePriceInUsd:e?(0,b.g)(d,e):void 0}},"g",0,c])},900952,a=>{var b=a.i(271645),c=a.i(932298);a.s(["u",0,({enabled:a=!0}={})=>{let{showFiatPrices:d,getUsdPriceForSol:e}=(0,c.u)(),[f,g]=(0,b.useState)(!0),[h,i]=(0,b.useState)(void 0),[j,k]=(0,b.useState)(void 0);return(0,b.useEffect)(()=>{(async()=>{if(d&&a)try{g(!0);let a=await e();a?k(a):i(Error("Unable to fetch SOL price"))}catch(a){i(a)}finally{g(!1)}else g(!1)})()},[]),{solPrice:j,isSolPriceLoading:f,solPriceError:h}}])},352848,a=>{var b=a.i(271645),c=a.i(604677),d=a.i(683853),e=a.i(932298),f=a.i(900952);a.s(["u",0,function(a){let{tokenPrice:g,isTokenPriceLoading:h,tokenPriceError:i}=(a=>{let{showFiatPrices:f,getUsdTokenPrice:g,chains:h}=(0,e.u)(),[i,j]=(0,b.useState)(!0),[k,l]=(0,b.useState)(void 0),[m,n]=(0,b.useState)(void 0);return(0,b.useEffect)(()=>{a||=d.C;let b=(0,c.i)(h).find(b=>b.id===Number(a));(async()=>{if(f){if(!b)return j(!1),void l(Error(`Unable to fetch token price on chain id ${a}`));try{j(!0);let a=await g(b);a?n(a):l(Error(`Unable to fetch token price on chain id ${b.id}`))}catch(a){l(a)}finally{j(!1)}}else j(!1)})()},[a]),{tokenPrice:m,isTokenPriceLoading:i,tokenPriceError:k}})("solana"===a?-1:a),{solPrice:j,isSolPriceLoading:k,solPriceError:l}=(0,f.u)({enabled:"solana"===a});return"solana"===a?{tokenPrice:j,isTokenPriceLoading:k,tokenPriceError:l}:{tokenPrice:g,isTokenPriceLoading:h,tokenPriceError:i}}])}]);})()