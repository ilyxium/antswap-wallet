(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,188072,a=>{var b=a.i(843476),c=a.i(683853),d=a.i(400212);a.s(["t",0,function({title:a}){let{currentScreen:e,navigateBack:f,navigate:g,data:h,setModalData:i}=(0,c.b)();return(0,b.jsx)(d.M,{title:a,backFn:"ManualTransferScreen"===e?f:e===h?.funding?.methodScreen?h.funding.comingFromSendTransactionScreen?()=>g("SendTransactionScreen"):void 0:h?.funding?.methodScreen?()=>{let a=h.funding;a.usingDefaultFundingMethod&&(a.usingDefaultFundingMethod=!1),i({funding:a,solanaFundingData:h?.solanaFundingData}),g(a.methodScreen)}:void 0})}])},282751,a=>{var b=a.i(843476),c=a.i(269638),d=a.i(871703);let e=(0,a.i(475254).f)("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]);var f=a.i(271645),g=a.i(997053),h=a.i(94300),i=a.i(353349),j=a.i(69309),k=a.i(932298),l=a.i(683853),m=a.i(917043),n=a.i(567964);let o=({passkeys:a,name:e,isLoading:f,errorReason:g,success:h,expanded:i,onLinkPasskey:j,onUnlinkPasskey:k,onExpand:l,onBack:m,onClose:o})=>h?(0,b.jsx)(n.S,{title:"Passkeys updated",icon:c.f,iconVariant:"success",primaryCta:{label:"Done",onClick:o},onClose:o,watermark:!0}):i?(0,b.jsx)(n.S,{icon:d.f,title:"Your passkeys",onBack:m,onClose:o,watermark:!0,children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}):(0,b.jsxs)(n.S,{icon:d.f,title:"Set up passkey verification",subtitle:"Verify with passkey",primaryCta:{label:"Add new passkey",onClick:j,loading:f},onClose:o,watermark:!0,helpText:g||void 0,children:[0===a.length?(0,b.jsx)(u,{}):(0,b.jsx)(p,{children:(0,b.jsx)(t,{passkeys:a,expanded:i,onUnlink:k,onExpand:l})}),e?(0,b.jsxs)(q,{children:[(0,b.jsx)(r,{children:"New Passkey Name"}),(0,b.jsx)(s,{children:e})]}):null]}),p=g.z.div`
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
`;a.s(["DoubleIconWrapper",0,w,"LinkButton",0,y,"LinkPasskeyScreen",0,v,"LinkPasskeyView",0,o,"default",0,v],282751)},353349,a=>{var b=a.i(843476),c=a.i(37727),d=a.i(643531),e=a.i(271645),f=a.i(997053);let g=f.z.div`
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
`;a.s(["T",0,g,"a",0,({children:a,variant:f="default",icon:g})=>{let j=()=>{switch(f){case"success":return"var(--privy-color-icon-success)";case"error":return"var(--privy-color-icon-error)";default:return"var(--privy-color-icon-muted)"}};return(0,b.jsxs)(i,{children:[(0,b.jsx)(h,{$variant:f,"data-variant":f,children:(()=>{if(g)return e.default.isValidElement(g)?e.default.cloneElement(g,{stroke:j(),strokeWidth:2}):g;switch(f){case"success":default:return(0,b.jsx)(d.f,{size:12,stroke:j(),strokeWidth:3});case"error":return(0,b.jsx)(c.X,{size:12,stroke:j(),strokeWidth:3})}})()}),a]})}])},377799,a=>{a.s(["O",0,"sdk_fiat_on_ramp_completed_with_status"])},223606,a=>{a.s(["g",0,function(a){switch(a){case"solana:mainnet":return"Solana";case"solana:devnet":return"Devnet";case"solana:testnet":return"Testnet"}}])},771921,a=>{var b=a.i(309682),c=a.i(110163),d=a.i(89184);let e=[{constant:!0,inputs:[{name:"_owner",type:"address"}],name:"balanceOf",outputs:[{name:"balance",type:"uint256"}],payable:!1,stateMutability:"view",type:"function"}];a.s(["g",0,async({chain:a,address:f,appId:g,rpcConfig:h,erc20Address:i})=>{let j=(0,b.f)({chain:a,transport:(0,c.f)((0,d.a)(a,h,g))});return{balance:await j.readContract({address:i,abi:e,functionName:"balanceOf",args:[f]}).catch(()=>0n),chain:a}}])},113494,a=>{var b=a.i(997053),c=a.i(197623),d=a.i(282751);let e=b.z.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 24px;
  padding-bottom: 24px;
`,f=b.z.div`
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    border-radius: var(--privy-border-radius-sm);
  }
`,g=b.z.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 8px;
`,h=b.z.div`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  padding: 0 16px;
  border-width: 1px !important;
  border-radius: 12px;
  cursor: text;

  &:focus-within {
    border-color: var(--privy-color-accent);
  }
`;b.z.div`
  font-size: 42px !important;
`;let i=b.z.input`
  background-color: var(--privy-color-background);
  width: 100%;

  &:focus {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  && {
    font-size: 26px;
  }
`,j=(0,b.z)(i)`
  && {
    font-size: 42px;
  }
`;b.z.button`
  cursor: pointer;
  padding-left: 4px;
`;let k=b.z.div`
  font-size: 18px;
`,l=b.z.div`
  font-size: 12px;
  color: var(--privy-color-foreground-3);
  /* we need this container to maintain a static height if there's no content */
  height: 20px;
`;b.z.div`
  display: flex;
  flex-direction: row;
  line-height: 22px;
  font-size: 16px;
  text-align: center;
  svg {
    margin: auto;
  }
`,(0,b.z)(d.LinkButton)`
  margin-top: 16px;
`;let m=b.q`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;(0,b.z)(c.a)`
  border-radius: var(--privy-border-radius-md) !important;
  animation: ${m} 0.3s ease-in-out;
`;let n=b.z.a`
  && {
    color: var(--privy-color-accent);
  }

  cursor: pointer;
`;a.s(["F",0,g,"I",0,f,"a",0,h,"b",0,j,"c",0,k,"d",0,l,"e",0,i,"f",0,e,"g",0,n])},269638,a=>{let b=(0,a.i(475254).f)("circle-check-big",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);a.s(["f",0,b],269638)},871703,a=>{let b=(0,a.i(475254).f)("fingerprint-pattern",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]]);a.s(["f",0,b],871703)},37727,a=>{let b=(0,a.i(475254).f)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);a.s(["X",0,b],37727)},911347,237460,a=>{let b,c,d;var e=a.i(695331);a.s(["f",0,function(a,b={}){let{key:c="custom",methods:d,name:f="Custom Provider",retryDelay:g}=b;return({retryCount:h})=>(0,e.f)({key:c,methods:d,name:f,request:a.request.bind(a),retryCount:b.retryCount??h,retryDelay:g,type:"custom"})}],911347);var f=a.i(309682),g=a.i(110163),h=a.i(81039),i=a.i(89184),j=a.i(771921),k=a.i(843476),l=a.i(271645),m=a.i(197623),n=a.i(404904),o=a.i(615146),p=a.i(188072),q=a.i(508599),r=a.i(290382),s=a.i(355679),t=a.i(317842),u=a.i(456842),v=a.i(518139),w=a.i(997053),x=a.i(223606),y=a.i(427538),z=a.i(626730),A=a.i(272313),B=a.i(783222),C=a.i(433336),D=a.i(174080),E=a.i(394487),F=a.i(746725),G=a.i(992704),H=a.i(914189),I=a.i(488374),J=a.i(684653),K=a.i(835696),L=a.i(877891),M=a.i(952744),N=a.i(605083),O=a.i(157138),P=a.i(144279),Q=a.i(101852),R=a.i(255743),S=a.i(294316),T=a.i(249578),U=a.i(571616),V=a.i(83733),W=a.i(402155),X=a.i(919751),Y=a.i(233137),Z=a.i(341650),$=a.i(140407),_=a.i(65659),aa=a.i(544508),ab=a.i(813581),ac=a.i(652265),ad=a.i(397701),ae=a.i(700020),af=a.i(35889),ag=a.i(998348),ah=a.i(722678),ai=a.i(635307),aj=a.i(825720),ak=a.i(667310),al=Object.defineProperty,am=(a,b,c)=>{let d;return(d="symbol"!=typeof b?b+"":b)in a?al(a,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):a[d]=c,c},an=((b=an||{})[b.Open=0]="Open",b[b.Closed=1]="Closed",b),ao=((c=ao||{})[c.Pointer=0]="Pointer",c[c.Other=1]="Other",c),ap=((d=ap||{})[d.OpenMenu=0]="OpenMenu",d[d.CloseMenu=1]="CloseMenu",d[d.GoToItem=2]="GoToItem",d[d.Search=3]="Search",d[d.ClearSearch=4]="ClearSearch",d[d.RegisterItems=5]="RegisterItems",d[d.UnregisterItems=6]="UnregisterItems",d[d.SetButtonElement=7]="SetButtonElement",d[d.SetItemsElement=8]="SetItemsElement",d[d.SortItems=9]="SortItems",d[d.MarkButtonAsMoved=10]="MarkButtonAsMoved",d);function aq(a,b=a=>a){let c=null!==a.activeItemIndex?a.items[a.activeItemIndex]:null,d=(0,ac.T)(b(a.items.slice()),a=>a.dataRef.current.domRef.current),e=c?d.indexOf(c):null;return -1===e&&(e=null),{items:d,activeItemIndex:e}}let ar={1(a){if(1===a.menuState)return a;let b=a.buttonElement?ak.L.Tracked((0,ak.Q)(a.buttonElement)):a.buttonPositionState;return{...a,activeItemIndex:null,pendingFocus:{focus:_.b.Nothing},menuState:1,buttonPositionState:b}},0:(a,b)=>0===a.menuState?a:{...a,__demoMode:!1,pendingFocus:b.focus,menuState:0,buttonPositionState:ak.L.Idle},2:(a,b)=>{var c,d,e,f,g;if(1===a.menuState)return a;let h={...a,searchQuery:"",activationTrigger:null!=(c=b.trigger)?c:1,__demoMode:!1};if(b.focus===_.b.Nothing)return{...h,activeItemIndex:null};if(b.focus===_.b.Specific)return{...h,activeItemIndex:a.items.findIndex(a=>a.id===b.id)};if(b.focus===_.b.Previous){let c=a.activeItemIndex;if(null!==c){let f=a.items[c].dataRef.current.domRef,g=(0,_.j)(b,{resolveItems:()=>a.items,resolveActiveIndex:()=>a.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled});if(null!==g){let b=a.items[g].dataRef.current.domRef;if((null==(d=f.current)?void 0:d.previousElementSibling)===b.current||(null==(e=b.current)?void 0:e.previousElementSibling)===null)return{...h,activeItemIndex:g}}}}else if(b.focus===_.b.Next){let c=a.activeItemIndex;if(null!==c){let d=a.items[c].dataRef.current.domRef,e=(0,_.j)(b,{resolveItems:()=>a.items,resolveActiveIndex:()=>a.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled});if(null!==e){let b=a.items[e].dataRef.current.domRef;if((null==(f=d.current)?void 0:f.nextElementSibling)===b.current||(null==(g=b.current)?void 0:g.nextElementSibling)===null)return{...h,activeItemIndex:e}}}}let i=aq(a),j=(0,_.j)(b,{resolveItems:()=>i.items,resolveActiveIndex:()=>i.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled});return{...h,...i,activeItemIndex:j}},3:(a,b)=>{let c=+(""===a.searchQuery),d=a.searchQuery+b.value.toLowerCase(),e=(null!==a.activeItemIndex?a.items.slice(a.activeItemIndex+c).concat(a.items.slice(0,a.activeItemIndex+c)):a.items).find(a=>{var b;return(null==(b=a.dataRef.current.textValue)?void 0:b.startsWith(d))&&!a.dataRef.current.disabled}),f=e?a.items.indexOf(e):-1;return -1===f||f===a.activeItemIndex?{...a,searchQuery:d}:{...a,searchQuery:d,activeItemIndex:f,activationTrigger:1}},4:a=>""===a.searchQuery?a:{...a,searchQuery:"",searchActiveItemIndex:null},5:(a,b)=>{let c=a.items.concat(b.items.map(a=>a)),d=a.activeItemIndex;return a.pendingFocus.focus!==_.b.Nothing&&(d=(0,_.j)(a.pendingFocus,{resolveItems:()=>c,resolveActiveIndex:()=>a.activeItemIndex,resolveId:a=>a.id,resolveDisabled:a=>a.dataRef.current.disabled})),{...a,items:c,activeItemIndex:d,pendingFocus:{focus:_.b.Nothing},pendingShouldSort:!0}},6:(a,b)=>{let c=a.items,d=[],e=new Set(b.items);for(let[a,b]of c.entries())if(e.has(b.id)&&(d.push(a),e.delete(b.id),0===e.size))break;if(d.length>0)for(let a of(c=c.slice(),d.reverse()))c.splice(a,1);return{...a,items:c,activationTrigger:1}},7:(a,b)=>a.buttonElement===b.element?a:{...a,buttonElement:b.element},8:(a,b)=>a.itemsElement===b.element?a:{...a,itemsElement:b.element},9:a=>a.pendingShouldSort?{...a,...aq(a),pendingShouldSort:!1}:a,10:a=>"Tracked"!==a.buttonPositionState.kind?a:{...a,buttonPositionState:ak.L.Moved}};class as extends aj.${constructor(a){super(a),am(this,"actions",{registerItem:(0,aj.W)(()=>{let a=[],b=new Set;return[(c,d)=>{b.has(d)||(b.add(d),a.push({id:c,dataRef:d}))},()=>(b.clear(),this.send({type:5,items:a.splice(0)}))]}),unregisterItem:(0,aj.W)(()=>{let a=[];return[b=>a.push(b),()=>this.send({type:6,items:a.splice(0)})]})}),am(this,"selectors",{activeDescendantId(a){var b;let c=a.activeItemIndex,d=a.items;return null===c||null==(b=d[c])?void 0:b.id},isActive(a,b){var c;let d=a.activeItemIndex,e=a.items;return null!==d&&(null==(c=e[d])?void 0:c.id)===b},shouldScrollIntoView(a,b){return!a.__demoMode&&0===a.menuState&&0!==a.activationTrigger&&this.isActive(a,b)},didButtonMove:a=>"Moved"===a.buttonPositionState.kind}),this.on(5,()=>{this.disposables.requestAnimationFrame(()=>{this.send({type:9})})});{let a=this.state.id,b=Z.l.get(null);this.disposables.add(b.on(Z.R.Push,c=>{b.selectors.isTop(c,a)||0!==this.state.menuState||this.send({type:1})})),this.on(0,()=>b.actions.push(a)),this.on(1,()=>b.actions.pop(a))}this.disposables.group(a=>{this.on(1,b=>{b.buttonElement&&(a.dispose(),a.add((0,ak.Y)(b.buttonElement,b.buttonPositionState,()=>{this.send({type:10})})))})})}static new({id:a,__demoMode:b=!1}){return new as({id:a,__demoMode:b,menuState:+!b,buttonElement:null,itemsElement:null,items:[],searchQuery:"",activeItemIndex:null,activationTrigger:1,pendingShouldSort:!1,pendingFocus:{focus:_.b.Nothing},buttonPositionState:ak.L.Idle})}reduce(a,b){return(0,ad.f)(b.type,ar,a,b)}}var at=a.i(526599);let au=(0,l.createContext)(null);function av(a){let b=(0,l.useContext)(au);if(null===b){let b=Error(`<${a} /> is missing a parent <Menu /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(b,aw),b}return b}function aw({id:a,__demoMode:b=!1}){let c=(0,l.useMemo)(()=>as.new({id:a,__demoMode:b}),[]);return(0,at.f)(()=>c.dispose()),c}let ax=l.Fragment,ay=ae.J.RenderStrategy|ae.J.Static,az=l.Fragment,aA=(0,ae.t)(function(a,b){let c=(0,l.useId)(),{__demoMode:d=!1,...e}=a,f=aw({id:c,__demoMode:d}),[g,h,i]=(0,$.f)(f,a=>[a.menuState,a.itemsElement,a.buttonElement]),j=(0,S.V)(b),k=Z.l.get(null),m=(0,$.f)(k,(0,l.useCallback)(a=>k.selectors.isTop(a,c),[k,c]));(0,M.f)(m,[i,h],(a,b)=>{var c;f.send({type:ap.CloseMenu}),(0,ac.d)(b,ac.m.Loose)||(a.preventDefault(),null==(c=f.state.buttonElement)||c.focus())});let n=(0,H.f)(()=>{f.send({type:ap.CloseMenu})}),o=(0,R.f)({open:g===an.Open,close:n}),p=(0,ae.n)();return l.default.createElement(X.j,null,l.default.createElement(au.Provider,{value:f},l.default.createElement(Y.z,{value:(0,ad.f)(g,{[an.Open]:Y.A.Open,[an.Closed]:Y.A.Closed})},p({ourProps:{ref:j},theirProps:e,slot:o,defaultTag:ax,name:"Menu"}))))}),aB=(0,ae.t)(function(a,b){let c=av("Menu.Button"),d=(0,l.useId)(),{id:e=`headlessui-menu-button-${d}`,disabled:f=!1,autoFocus:g=!1,...h}=a,i=(0,l.useRef)(null),j=(0,X.f)(),k=(0,S.V)(b,i,(0,X.$)(),(0,H.f)(a=>c.send({type:ap.SetButtonElement,element:a}))),m=(0,H.f)(a=>{switch(a.key){case ag.f.Space:case ag.f.Enter:case ag.f.ArrowDown:a.preventDefault(),a.stopPropagation(),c.send({type:ap.OpenMenu,focus:{focus:_.b.First}});break;case ag.f.ArrowUp:a.preventDefault(),a.stopPropagation(),c.send({type:ap.OpenMenu,focus:{focus:_.b.Last}})}}),n=(0,H.f)(a=>{a.key===ag.f.Space&&a.preventDefault()}),[o,p,q]=(0,$.f)(c,a=>[a.menuState,a.buttonElement,a.itemsElement]),r=o===an.Open;(0,O.f)(r,{trigger:p,action:(0,l.useCallback)(a=>{if(null!=p&&p.contains(a.target))return O.m.Ignore;let b=a.target.closest('[role="menuitem"]:not([data-disabled])');return ab.F(b)?O.m.Select(b):null!=q&&q.contains(a.target)?O.m.Ignore:O.m.Close},[p,q]),close:(0,l.useCallback)(()=>c.send({type:ap.CloseMenu}),[]),select:(0,l.useCallback)(a=>a.click(),[])});let s=(0,I.f)(a=>{var b;f||(o===an.Open?((0,D.flushSync)(()=>c.send({type:ap.CloseMenu})),null==(b=i.current)||b.focus({preventScroll:!0})):(a.preventDefault(),c.send({type:ap.OpenMenu,focus:{focus:_.b.Nothing},trigger:ao.Pointer})))}),{isFocusVisible:t,focusProps:u}=(0,B.f)({autoFocus:g}),{isHovered:v,hoverProps:w}=(0,C.f)({isDisabled:f}),{pressed:x,pressProps:y}=(0,E.f)({disabled:f}),z=(0,R.f)({open:o===an.Open,active:x||o===an.Open,disabled:f,hover:v,focus:t,autofocus:g}),A=(0,ae.w)(j(),{ref:k,id:e,type:(0,P.f)(a,i.current),"aria-haspopup":"menu","aria-controls":null==q?void 0:q.id,"aria-expanded":o===an.Open,disabled:f||void 0,autoFocus:g,onKeyDown:m,onKeyUp:n},s,u,w,y);return(0,ae.n)()({ourProps:A,theirProps:h,slot:z,defaultTag:"button",name:"Menu.Button"})}),aC=(0,ae.t)(function(a,b){let c=(0,l.useId)(),{id:d=`headlessui-menu-items-${c}`,anchor:e,portal:f=!1,modal:g=!0,transition:h=!1,...i}=a,j=(0,X.L)(e),k=av("Menu.Items"),[m,n]=(0,X.X)(j),o=(0,X.S)(),[p,q]=(0,l.useState)(null),r=(0,S.V)(b,j?m:null,(0,H.f)(a=>k.send({type:ap.SetItemsElement,element:a})),q),[s,t]=(0,$.f)(k,a=>[a.menuState,a.buttonElement]),u=(0,N.f)(t),v=(0,N.f)(p);j&&(f=!0);let w=(0,Y.N)(),[x,y]=(0,V.S)(h,p,null!==w?(w&Y.A.Open)===Y.A.Open:s===an.Open);(0,L.f)(x,t,()=>{k.send({type:ap.CloseMenu})});let z=(0,$.f)(k,a=>a.__demoMode),A=!z&&g&&s===an.Open;(0,Q.f)(A,v);let B=!z&&g&&s===an.Open;(0,J.f)(B,{allowed:(0,l.useCallback)(()=>[t,p],[t,p])});let C=!(0,$.f)(k,k.selectors.didButtonMove)&&x;(0,l.useEffect)(()=>{p&&s===an.Open&&((0,W.M)(p)||p.focus({preventScroll:!0}))},[s,p]),function(a,{container:b,accept:c,walk:d}){let e=(0,l.useRef)(c),f=(0,l.useRef)(d);(0,l.useEffect)(()=>{e.current=c,f.current=d},[c,d]),(0,K.f)(()=>{if(!b||!a)return;let c=(0,W.o)(b);if(!c)return;let d=e.current,g=f.current,h=Object.assign(a=>d(a),{acceptNode:d}),i=c.createTreeWalker(b,NodeFilter.SHOW_ELEMENT,h,!1);for(;i.nextNode();)g(i.currentNode)},[b,a,e,f])}(s===an.Open,{container:p,accept:a=>"menuitem"===a.getAttribute("role")?NodeFilter.FILTER_REJECT:a.hasAttribute("role")?NodeFilter.FILTER_SKIP:NodeFilter.FILTER_ACCEPT,walk(a){a.setAttribute("role","none")}});let E=(0,F.f)(),I=(0,H.f)(a=>{var b,c,d;switch(E.dispose(),a.key){case ag.f.Space:if(""!==k.state.searchQuery)return a.preventDefault(),a.stopPropagation(),k.send({type:ap.Search,value:a.key});case ag.f.Enter:if(a.preventDefault(),a.stopPropagation(),null!==k.state.activeItemIndex){let{dataRef:a}=k.state.items[k.state.activeItemIndex];null==(c=null==(b=a.current)?void 0:b.domRef.current)||c.click()}k.send({type:ap.CloseMenu}),(0,ac.W)(k.state.buttonElement);break;case ag.f.ArrowDown:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.Next});case ag.f.ArrowUp:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.Previous});case ag.f.Home:case ag.f.PageUp:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.First});case ag.f.End:case ag.f.PageDown:return a.preventDefault(),a.stopPropagation(),k.send({type:ap.GoToItem,focus:_.b.Last});case ag.f.Escape:a.preventDefault(),a.stopPropagation(),(0,D.flushSync)(()=>k.send({type:ap.CloseMenu})),null==(d=k.state.buttonElement)||d.focus({preventScroll:!0});break;case ag.f.Tab:a.preventDefault(),a.stopPropagation(),(0,D.flushSync)(()=>k.send({type:ap.CloseMenu})),(0,ac.e)(k.state.buttonElement,a.shiftKey?ac.b.Previous:ac.b.Next);break;default:1===a.key.length&&(k.send({type:ap.Search,value:a.key}),E.setTimeout(()=>k.send({type:ap.ClearSearch}),350))}}),M=(0,H.f)(a=>{a.key===ag.f.Space&&a.preventDefault()}),O=(0,R.f)({open:s===an.Open}),P=(0,ae.w)(j?o():{},{"aria-activedescendant":(0,$.f)(k,k.selectors.activeDescendantId),"aria-labelledby":(0,$.f)(k,a=>{var b;return null==(b=a.buttonElement)?void 0:b.id}),id:d,onKeyDown:I,onKeyUp:M,role:"menu",tabIndex:s===an.Open?0:void 0,ref:r,style:{...i.style,...n,"--button-width":(0,G.f)(x,t,!0).width},...(0,V.p)(y)}),T=(0,ae.n)();return l.default.createElement(ai.z,{enabled:!!f&&(a.static||x),ownerDocument:u},T({ourProps:P,theirProps:i,slot:O,defaultTag:"div",features:ay,visible:C,name:"Menu.Items"}))}),aD=(0,ae.t)(function(a,b){let c=(0,l.useId)(),{id:d=`headlessui-menu-item-${c}`,disabled:e=!1,...f}=a,g=av("Menu.Item"),h=(0,$.f)(g,a=>g.selectors.isActive(a,d)),i=(0,l.useRef)(null),j=(0,S.V)(b,i),k=(0,$.f)(g,a=>g.selectors.shouldScrollIntoView(a,d));(0,K.f)(()=>{if(k)return(0,aa.f)().requestAnimationFrame(()=>{var a,b;null==(b=null==(a=i.current)?void 0:a.scrollIntoView)||b.call(a,{block:"nearest"})})},[k,i]);let m=(0,T.f)(i),n=(0,l.useRef)({disabled:e,domRef:i,get textValue(){return m()}});(0,K.f)(()=>{n.current.disabled=e},[n,e]),(0,K.f)(()=>(g.actions.registerItem(d,n),()=>g.actions.unregisterItem(d)),[n,d]);let o=(0,H.f)(()=>{g.send({type:ap.CloseMenu})}),p=(0,H.f)(a=>{if(e)return a.preventDefault();g.send({type:ap.CloseMenu}),(0,ac.W)(g.state.buttonElement)}),q=(0,H.f)(()=>{if(e)return g.send({type:ap.GoToItem,focus:_.b.Nothing});g.send({type:ap.GoToItem,focus:_.b.Specific,id:d})}),r=(0,U.f)(),s=(0,H.f)(a=>r.update(a)),t=(0,H.f)(a=>{r.wasMoved(a)&&(e||h||g.send({type:ap.GoToItem,focus:_.b.Specific,id:d,trigger:ao.Pointer}))}),u=(0,H.f)(a=>{r.wasMoved(a)&&(e||h&&g.state.activationTrigger===ao.Pointer&&g.send({type:ap.GoToItem,focus:_.b.Nothing}))}),[v,w]=(0,ah.m)(),[x,y]=(0,af.s)(),z=(0,R.f)({active:h,focus:h,disabled:e,close:o}),A=(0,ae.n)();return l.default.createElement(w,null,l.default.createElement(y,null,A({ourProps:{id:d,ref:j,role:"menuitem",tabIndex:!0===e?void 0:-1,"aria-disabled":!0===e||void 0,"aria-labelledby":v,"aria-describedby":x,disabled:void 0,onClick:p,onFocus:q,onPointerEnter:s,onMouseEnter:s,onPointerMove:t,onMouseMove:t,onPointerLeave:u,onMouseLeave:u},theirProps:f,slot:z,defaultTag:az,name:"Menu.Item"})))}),aE=Object.assign(aA,{Button:aB,Items:aC,Item:aD,Section:(0,ae.t)(function(a,b){let[c,d]=(0,ah.m)(),e=(0,ae.n)();return l.default.createElement(d,null,e({ourProps:{ref:b,"aria-labelledby":c,role:"group"},theirProps:a,slot:{},defaultTag:"div",name:"Menu.Section"}))}),Heading:(0,ae.t)(function(a,b){let c=(0,l.useId)(),{id:d=`headlessui-menu-heading-${c}`,...e}=a,f=(0,ah.e)();(0,K.f)(()=>f.register(d),[d,f.register]);let g={id:d,ref:b,role:"presentation",...f.props};return(0,ae.n)()({ourProps:g,theirProps:e,slot:{},defaultTag:"header",name:"Menu.Heading"})}),Separator:(0,ae.t)(function(a,b){return(0,ae.n)()({ourProps:{ref:b,role:"separator"},theirProps:a,slot:{},defaultTag:"div",name:"Menu.Separator"})})});var aF=a.i(393794),aG=a.i(792688),aH=a.i(337625),aI=a.i(113494);let aJ=({balance:a,className:b,chain:c})=>(0,k.jsx)(A.B,{className:b,$state:void 0,children:(0,k.jsx)(aK,{balance:a,chain:c})}),aK=({balance:a,chain:b})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(aL,{children:[(0,k.jsx)(aN,{chainId:"object"==typeof b?b.id:"solana"}),(0,k.jsx)(s.V,{children:"object"==typeof b?b.name:(0,x.g)(b)})]}),(0,k.jsxs)(y.C,{isLoading:!1,isPulsing:!1,color:"gray",children:[(0,k.jsx)(aM,{children:(0,k.jsx)(v.f,{})}),a]})]}),aL=w.z.div`
  display: flex;
  align-items: center;
`,aM=w.z.div`
  height: 0.75rem;
  width: 0.75rem;
  margin-right: 0.2rem;
`,aN=(0,w.z)(z.N)`
  height: 1.25rem;
  width: 1.25rem;
  display: inline-block;
  margin-right: 0.5rem;
  border-radius: 4px;
`,aO=({options:a,onSelect:b,selected:c,className:d})=>(0,k.jsxs)(aE,{as:aP,children:[(0,k.jsxs)(aB,{as:aT,children:[(0,k.jsx)(aK,{balance:c.balance,chain:c.chain}),(0,k.jsx)(aS,{height:16})]}),(0,k.jsx)(aC,{as:aQ,className:d,children:a.map((a,c)=>(0,k.jsx)(aD,{as:aR,onClick:()=>b(c),children:(0,k.jsx)(aK,{balance:a.balance,chain:a.chain})},c))})]}),aP=w.z.div`
  width: 100%;
  position: relative;
`,aQ=w.z.div`
  width: 100%;
  margin-top: 0.5rem;
  position: absolute;
  background-color: var(--privy-color-background);
  border-radius: var(--privy-border-radius-md);
  overflow: hidden auto;
  box-shadow: var(--privy-shadow-popover);
  max-height: 11.75rem;

  && {
    border: solid 1px var(--privy-color-foreground-4);
  }

  z-index: 1;
`,aR=w.z.button`
  width: 100%;
  display: flex;
  justify-content: space-between;

  && {
    padding: 1rem;
  }

  :not(:last-child) {
    border-bottom: solid 1px var(--privy-color-foreground-4);
  }

  :hover {
    background: var(--privy-color-background-2);
  }
`,aS=(0,w.z)(aF.f)`
  height: 1rem;
  margin-left: 0.5rem;
`,aT=w.z.button`
  ${A.a}

  /* Push the chip all the way to the right */
  span {
    margin-left: auto;
  }

  ${aS} {
    transition: rotate 100ms ease-in;
  }

  &[aria-expanded='true'] {
    ${aS} {
      rotate: -180deg;
    }
  }
`;a.s(["B",0,({displayName:a,errorMessage:b,configuredFundingChain:c,formattedBalance:d,fundingAmount:e,fundingCurrency:f,fundingAmountInUsd:g,options:i,selectedOption:j,isPreparing:v,isSubmitting:w,addressToFund:y,fundingWalletAddress:z,onSubmit:A,onSelect:B,onAmountChange:C})=>{let D=(0,l.useRef)(null);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p.t,{}),(0,k.jsx)(n.R,{}),(0,k.jsx)(u.T,{children:"Transfer from another network"}),(0,k.jsxs)(t.S,{children:["You need more funds on the"," ","object"==typeof c?c.name:(0,x.g)(c)," ","network. Bridge from another blockchain network."]}),(0,k.jsxs)(aI.F,{style:{marginTop:"2rem"},children:[(0,k.jsxs)(aI.a,{onClick:()=>D.current?.focus(),children:[(0,k.jsx)(aI.e,{ref:D,value:e,onChange:a=>{let b=a.target.value;if(/^[0-9.]*$/.test(b)&&b.split(".").length-1<=1){let a=/\.$/.test(b)?".":"",c=Number(b.replace(/\.$/,"")||"0");if(Number.isNaN(c))return void C("0");C(c.toString()+a)}}}),(0,k.jsx)(aI.c,{children:f})]}),g&&(0,k.jsx)(aI.d,{children:g})]}),(0,k.jsxs)(q.a,{style:{marginTop:"1.5rem"},children:[(0,k.jsx)(s.L,{children:"From"}),(0,k.jsx)(s.L,{children:(0,h.f)(z)})]}),(0,k.jsx)(aO,{selected:{chain:j.chain,balance:j.isErc20Quote?(0,aG.f)({amount:j.erc20Balance??0n,decimals:6})+" USDC":(0,aH.b)(j.balance,j.chain.nativeCurrency.symbol,3,!0)},options:i.map(({chain:a,balance:b,isErc20Quote:c,erc20Balance:d})=>({chain:a,balance:c?(0,aG.f)({amount:d??0n,decimals:6})+" USDC":(0,aH.b)(b,a.nativeCurrency.symbol,3,!0)})),onSelect:B}),(0,k.jsxs)(q.a,{style:{marginTop:"1.5rem"},children:[(0,k.jsx)(s.L,{children:"To"}),(0,k.jsx)(s.L,{children:(0,h.f)(y)})]}),(0,k.jsx)(aJ,{chain:c,balance:d}),(0,k.jsx)(r.E,{style:{marginTop:"1rem"},children:b}),(0,k.jsxs)(m.b,{style:{marginTop:"1rem"},loading:w||v,disabled:v||w,onClick:A,children:["Confirm with ",a]}),(0,k.jsx)(n.a,{}),(0,k.jsx)(o.B,{})]})},"g",0,({chains:a,appId:b,address:c,rpcConfig:d})=>Promise.all(a.map(async a=>{let e=(0,f.f)({chain:a,transport:(0,g.f)((0,i.a)(a,d,b))}),k=await e.getBalance({address:c}).catch(()=>0n),l=null,m=h.c[a.id];if(m){let{balance:e}=await (0,j.g)({address:c,chain:a,rpcConfig:d,appId:b,erc20Address:m});l=e}return{balance:k,erc20Balance:l,erc20Address:m,chain:a}}))],237460)}]);})()