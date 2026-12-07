(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,287550,a=>{"use strict";var b=a.i(843476),c=a.i(271645),d=a.i(81039),e=a.i(422749),f=a.i(683853),g=a.i(798031),g=g,h=a.i(664659),i=a.i(361653),i=i,j=a.i(475254);let k=(0,j.f)("circle-check",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var l=a.i(643531);let m=(0,j.f)("loader-circle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var n=a.i(626912);let o=(0,j.f)("percent",[["line",{x1:"19",x2:"5",y1:"5",y2:"19",key:"1x9vlm"}],["circle",{cx:"6.5",cy:"6.5",r:"2.5",key:"4mh3h7"}],["circle",{cx:"17.5",cy:"17.5",r:"2.5",key:"1mdrzq"}]]),p=(0,j.f)("files",[["path",{d:"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8",key:"14sh0y"}],["path",{d:"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z",key:"1970lx"}],["path",{d:"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1",key:"l4dndm"}]]),q=(0,j.f)("square-user",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}],["path",{d:"M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2",key:"1m6ac2"}]]),r=(0,j.f)("house",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]]);var s=a.i(263488),t=a.i(284614),u=a.i(252754),v=a.i(997053),w=a.i(681401),x=a.i(783222),y=a.i(433336),z=a.i(394487),A=a.i(503269),B=a.i(214520),C=a.i(746725),D=a.i(914189),E=a.i(144279),F=a.i(255743),G=a.i(294316),H=a.i(601893),I=a.i(140721),J=a.i(942803),K=a.i(233538),L=a.i(813581),M=a.i(694421),N=a.i(700020),O=a.i(35889),P=a.i(998348),Q=a.i(722678);let R=(0,c.createContext)(null);R.displayName="GroupContext";let S=c.Fragment,T=Object.assign((0,N.t)(function(a,b){var d;let e=(0,c.useId)(),f=(0,J.f)(),g=(0,H.f)(),{id:h=f||`headlessui-switch-${e}`,disabled:i=g||!1,checked:j,defaultChecked:k,onChange:l,name:m,value:n,form:o,autoFocus:p=!1,...q}=a,r=(0,c.useContext)(R),[s,t]=(0,c.useState)(null),u=(0,c.useRef)(null),v=(0,G.V)(u,b,null===r?null:r.setSwitch,t),w=(0,B.f)(k),[L,S]=(0,A.f)(j,l,null!=w&&w),T=(0,C.f)(),[U,V]=(0,c.useState)(!1),W=(0,D.f)(()=>{V(!0),null==S||S(!L),T.nextFrame(()=>{V(!1)})}),X=(0,D.f)(a=>{if((0,K.f)(a.currentTarget))return a.preventDefault();a.preventDefault(),W()}),Y=(0,D.f)(a=>{a.key===P.f.Space?(a.preventDefault(),W()):a.key===P.f.Enter&&(0,M.o)(a.currentTarget)}),Z=(0,D.f)(a=>a.preventDefault()),$=(0,Q.I)(),_=(0,O.A)(),{isFocusVisible:aa,focusProps:ab}=(0,x.f)({autoFocus:p}),{isHovered:ac,hoverProps:ad}=(0,y.f)({isDisabled:i}),{pressed:ae,pressProps:af}=(0,z.f)({disabled:i}),ag=(0,F.f)({checked:L,disabled:i,hover:ac,focus:aa,active:ae,autofocus:p,changing:U}),ah=(0,N.w)({id:h,ref:v,role:"switch",type:(0,E.f)(a,s),tabIndex:-1===a.tabIndex?0:null!=(d=a.tabIndex)?d:0,"aria-checked":L,"aria-labelledby":$,"aria-describedby":_,disabled:i||void 0,autoFocus:p,onClick:X,onKeyUp:Y,onKeyPress:Z},ab,ad,af),ai=(0,c.useCallback)(()=>{if(void 0!==w)return null==S?void 0:S(w)},[S,w]),aj=(0,N.n)();return c.default.createElement(c.default.Fragment,null,null!=m&&c.default.createElement(I.f,{disabled:i,data:{[m]:n||"on"},overrides:{type:"checkbox",checked:L},form:o,onReset:ai}),aj({ourProps:ah,theirProps:q,slot:ag,defaultTag:"button",name:"Switch"}))}),{Group:function(a){var b;let[d,e]=(0,c.useState)(null),[f,g]=(0,Q.m)(),[h,i]=(0,O.s)(),j=(0,c.useMemo)(()=>({switch:d,setSwitch:e}),[d,e]),k=(0,N.n)();return c.default.createElement(i,{name:"Switch.Description",value:h},c.default.createElement(g,{name:"Switch.Label",value:f,props:{htmlFor:null==(b=j.switch)?void 0:b.id,onClick(a){d&&(L.M(a.currentTarget)&&a.preventDefault(),d.click(),d.focus({preventScroll:!0}))}}},c.default.createElement(R.Provider,{value:j},k({ourProps:{},theirProps:a,slot:{},defaultTag:S,name:"Switch.Group"}))))},Label:Q.Q,Description:O.u}),U=v.z.div`
  animation: ${w.s} 2s linear infinite;
  border-radius: var(--privy-border-radius-sm);
  color: transparent;
`,V=({checked:a,...c})=>(0,b.jsx)($,{checked:a,$checked:a,...c,children:(0,b.jsx)(_,{$checked:a})}),W="2.75rem",X="1.125rem",Y="0.1875rem",Z=`calc(${W} - ${X} - (2 * ${Y}))`,$=(0,v.z)(T)`
  appearance: none;
  flex-shrink: 0;
  box-sizing: border-box;
  position: relative;
  width: ${W};
  height: ${"1.5rem"};
  padding: 0;
  border: none;
  border-radius: var(--privy-border-radius-full);
  cursor: pointer;

  /* Doubled specificity to outrank cssNormalize's scoped button reset */
  && {
    background: ${({$checked:a})=>a?"var(--privy-color-accent)":"var(--privy-color-icon-default-disabled)"};
  }
  transition: background 160ms ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 0.125rem solid var(--privy-color-accent);
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,_=v.z.span`
  position: absolute;
  top: ${Y};
  left: ${Y};
  width: ${X};
  height: ${X};
  border-radius: var(--privy-border-radius-full);
  /* stylelint-disable-next-line declaration-property-value-disallowed-list -- the knob is white in
     both color schemes so it reads against the accent track */
  background: #fff;
  transform: ${({$checked:a})=>a?`translateX(${Z})`:"translateX(0)"};
  transition: transform 160ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;var aa=a.i(693512),ab=a.i(437003),ac=a.i(768834),ad=a.i(644616),ae=a.i(668375);let af=(0,j.f)("arrow-down",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]),ag=(0,j.f)("dollar-sign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);var i=i,ah=a.i(655900),ai=a.i(527042);let aj=(0,ac.f)(()=>null),ak=(a,b)=>{let c=aj.getState();null===c||c.controller.signal.aborted||null!=b&&c.flowId!==b||aj.setState(a)},al=()=>{let a=aj.getState();if(null===a)throw Error("No tMMF flow is open");return a},am=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),an=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),ao=a=>an.format(Number(a)),ap=a=>{let b=Math.round(100*Number(a));return`${b<0?"-":""}${(0,d.Z)(b)}`};new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",minimumFractionDigits:0,maximumFractionDigits:2});let aq=new Intl.DateTimeFormat("en-US",{month:"2-digit",day:"2-digit",year:"numeric",timeZone:"UTC"}),ar=a=>{let b=au(a);return b?aq.format(b):a},as=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),at=a=>{let b=au(a);return b?as.format(b):a};new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});let au=a=>{let b=/^(\d{4})-(\d{2})-(\d{2})(T.*)?$/.exec(a);if(!b)return null;let[,c,d,e]=b,f=new Date(Date.UTC(Number(c),Number(d)-1,Number(e)));return f.getUTCDate()===Number(e)&&f.getUTCMonth()===Number(d)-1?f:null},av=new Intl.NumberFormat("en-US",{style:"percent",minimumFractionDigits:2,maximumFractionDigits:2}),aw=a=>{let b=Number(a);return""!==a.trim()&&Number.isFinite(b)?av.format(b):a},ax=a=>a?aw(a.value):null,ay=({side:a,fundDetails:b})=>{if("sell"===a)return null;let c=b?.minimum_order_usd;return c&&aI.test(c)?c:null},az=a=>ao((0,ad.f)(aK(a)/10n**BigInt(16),2)),aA=({amount:a,available:b,minimum:c})=>aJ(a)&&(null===c||aK(a)>=aK(c))&&"ready"===b.status&&aK(a)<=aK(b.value),aB=({side:a,orderType:b,amount:c,navUsd:d,terms:e})=>{let f;if(!aH(c))return"0";let g=aD({orderType:b,navUsd:d,terms:e});if(null===g)return null;let h=aK(c.replace(/\.$/,"")),i=10n**BigInt(18),j=e&&aI.test(e.fee_bps)?aK(e.fee_bps):0n;return"sell"===a?(0,ad.f)((f=h*g/i)-aE(f,j),18):0n===g?null:(0,ad.f)((h-aE(h,j))*i/g,18)},aC=({side:a,orderType:b,amount:c,navUsd:d,terms:e})=>{if(!aH(c))return"0";if(!e||!aI.test(e.fee_bps))return null;let f=aK(e.fee_bps),g=aK(c.replace(/\.$/,""));if("buy"===a)return(0,ad.f)(aE(g,f),18);let h=aD({orderType:b,navUsd:d,terms:e});return null===h?null:(0,ad.f)(aE(g*h/10n**BigInt(18),f),18)},aD=({orderType:a,navUsd:b,terms:c})=>{let d=c?.rate??null,e="secondary"===a?d??b:b??d;return null!==e&&aI.test(e)?aK(e):null},aE=(a,b)=>a*b/(aG*10n**BigInt(18)),aF=({tradeTerms:a,side:b,orderType:c})=>a?.[c]["buy"===b?"deposit":"withdraw"]??null,aG=10000n,aH=a=>aJ(a.replace(/\.$/,"")),aI=/^\d+(\.\d+)?$/,aJ=a=>/^\d+(\.\d+)?$/.test(a)&&aK(a)>0n,aK=a=>(0,ae.f)(a,18),aL=(a,{navUsd:b=null}={})=>{let c=a.nav_usd??b,e=(0,d.D)(a),f=a.steps?.find(a=>"wisdomtree_settlement"!==a.type);return{sent:"confirmed"===f?.status||"pending"===e?.status||"confirmed"===e?.status,settled:"confirmed"===e?.status,delivered:"succeeded"===a.status,received:a.received?.amount??null,expectedDelivery:c?(({type:a,amount:b,navUsd:c,fee:d})=>{if(![b,c,d].every(a=>aI.test(a)))return null;let e=aK(c);if(0n===e)return null;let f=10n**BigInt(18),g="tmmf_deposit"===a?(aK(b)-aK(d))*f/e:aK(b)*e/f-aK(d);return(0,ad.f)(g>0n?g:0n,18)})({type:a.type,amount:a.requested.amount,navUsd:c,fee:a.fee?.amount??"0"}):null}};class aM extends Error{constructor(a){super("TMMF_ORDER_FAILED"),this.name="TmmfOrderFailedError",this.order=a}}let aN=a=>{ak({state:{step:"trade-amount",side:a,orderType:"primary",amount:""}}),aP(a)},aO=a=>{let{state:b}=al();"trade-amount"===b.step&&ak({state:{...b,orderType:a}})},aP=async a=>{let{api:b,controller:c,flowId:d}=al();ak({trade:{available:{status:"loading"}}},d);let e=()=>{let b=aj.getState();return b?.flowId===d&&aW(b.state)&&b.state.side===a};try{let f=await b.getAvailable(a,c.signal);e()&&ak({trade:{available:{status:"ready",value:f}}},d)}catch(a){e()&&ak({trade:{available:{status:"error",error:a$(a)}}},d)}},aQ=()=>{let{state:a}=al();"trade-amount"===a.step&&aP(a.side)},aR=a=>{let{state:b}=al();"trade-amount"===b.step&&ak({state:{...b,amount:a}})},aS=()=>{let{state:a,trade:b,fundDetails:c}=al();if("trade-amount"!==a.step)return;let d=ay({side:a.side,fundDetails:c});aA({amount:a.amount,available:b.available,minimum:d})&&ak({state:{...a,step:"trade-confirm"}})},aT=()=>{let{state:a}=al();"trade-error"===a.step&&(ak({state:{step:"trade-amount",side:a.side,orderType:a.orderType,amount:a.amount}}),aP(a.side))},aU=()=>{let{state:a}=al();if(!aW(a))return;let b=aV(a);b&&ak({state:b})},aV=a=>"trade-confirm"===a.step?{...a,step:"trade-amount"}:null,aW=a=>a.step.startsWith("trade-"),aX=(a,b)=>{let c=aj.getState();if(!c||c.flowId!==b)return;let d=aZ(a);c.placedOrders[d]?.id===a.id&&ak({placedOrders:{...c.placedOrders,[d]:a}},b);let{state:e}=c;if("trade-pending"!==e.step||e.order.id!==a.id)return;let f={side:e.side,orderType:e.orderType,amount:e.amount};switch(a.status){case"pending":return void ak({state:{...f,step:"trade-pending",order:a}},b);case"succeeded":return void ak({state:{...f,step:"trade-success",order:a}},b);case"rejected":case"failed":return void ak({state:{...f,step:"trade-error",error:new aM(a)}},b);default:return void a.status}},aY=a=>{let b=aj.getState();return b?.flowId===a&&!b.controller.signal.aborted&&"trade-submitting"===b.state.step},aZ=a=>"tmmf_deposit"===a.type?"buy":"sell",a$=a=>a instanceof Error?a:Error("tMMF request failed"),a_=()=>{ak({state:{step:"balance"}}),a0()},a0=async()=>{let{api:a,controller:b,flowId:c}=al();ak({balance:{status:"loading"}},c);try{let d=await a.getPosition(b.signal);ak({balance:{status:"ready",value:d}},c)}catch(a){ak({balance:{status:"error",error:a$(a)}},c)}},a1=()=>{ak({state:{step:"balance-dividends"}})},a2=()=>{ak({state:{step:"balance"}})},a3={"data.first_name":{label:"first name",field:"firstName"},"data.last_name":{label:"last name",field:"lastName"},"data.email":{label:"email",field:"email"},"data.phone":{label:"phone number",field:"phoneNumber"},"data.date_of_birth":{label:"date of birth",field:"dateOfBirth"},"data.identifying_information":{label:"SSN",field:"idNumber"},"data.residential_address.street_line_1":{label:"street address",field:"streetLine1"},"data.residential_address.street_line_2":{label:"street address line 2",field:"streetLine2"},"data.residential_address.city":{label:"city",field:"city"},"data.residential_address.subdivision":{label:"state",field:"subdivision"},"data.residential_address.postal_code":{label:"postal code",field:"postalCode"},"data.residential_address.country":{label:"country",field:null},"data.source_of_funds":{label:"source of funds",field:"sourceOfFunds"}},a4=a=>{let b=a6(a);if(!b)return null;let c=b.map(a=>a3[a]);return c.every(a=>void 0!==a)?c:null},a5=({label:a})=>`WisdomTree could not verify your ${a}.`,a6=a=>{let b=a.data,c="object"==typeof b&&null!==b?b.rejected_fields:void 0;return Array.isArray(c)&&c.length>0&&c.every(a=>"string"==typeof a)?c:null},a7=[{value:"Savings",label:"Savings"},{value:"Employment or business income",label:"Employment or business income"},{value:"Inheritance",label:"Inheritance"},{value:"Investment",label:"Investment"}],a8=a=>{switch(a){case"about-you":return["firstName","lastName","dateOfBirth"];case"contact":return["email","phoneNumber"];case"address":return["streetLine1","streetLine2","city","subdivision","postalCode"];case"identification":return["idNumber"];default:return[]}},a9=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i,ba=a=>{let b=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(a);if(!b)return null;let[c,d,e]=[Number(b[1]),Number(b[2]),Number(b[3])],f=new Date(e,c-1,d);return f.getFullYear()===e&&f.getMonth()===c-1&&f.getDate()===d&&e>=1900?f:null},bb=a=>{let b=a.replace(/\D/g,"").slice(0,8);return[b.slice(0,2),b.slice(2,4),b.slice(4,8)].filter(Boolean).join("/")},bc=(a,b,c)=>new Date(a.getFullYear()+b,a.getMonth(),a.getDate())<=c,bd=["about-you","contact","address","identification"],be=()=>{let{state:a}=al();"sign-up-intro"===a.step&&bj({step:"sign-up-requirements"})},bf=()=>{let{state:a,kycDraft:b}=al();if(!bi(a))return;let c=bh(bg(a,b));c&&bj(c)},bg=(a,b)=>"sign-up-form"!==a.step||b?a:{step:"sign-up-requirements"},bh=a=>{switch(a.step){case"sign-up-requirements":return{step:"sign-up-intro"};case"sign-up-form":{let b=bd[bd.indexOf(a.page)-1];return b?{...a,page:b,errors:{}}:{step:"sign-up-requirements"}}case"sign-up-source-of-funds":return{step:"sign-up-form",page:bd[bd.length-1],errors:{}};default:return null}},bi=a=>a.step.startsWith("sign-up-"),bj=a=>ak({state:a}),bk=(a={})=>{let{state:b,kycDraft:c}=al();bi(b)&&"sign-up-requirements"===bg(b,c).step&&ak({kycDraft:c??(({email:a,phone:b}={})=>({firstName:"",lastName:"",dateOfBirth:"",email:a??"",...b?(a=>{let{countryCode:b,phone:c}=(0,d.N)(a);return{phoneCountry:b,phoneNumber:(0,d.M)(b).input(c.replace(/\D/g,""))}})(b):{phoneCountry:"US",phoneNumber:""},streetLine1:"",streetLine2:"",city:"",subdivision:"",postalCode:"",idNumber:"",sourceOfFunds:null}))(a),state:{step:"sign-up-form",page:"about-you",errors:{}}})},bl=a=>{let{state:b,kycDraft:c}=al();if(!c)return;let d="sign-up-form"===b.step?Object.fromEntries(Object.entries(b.errors).filter(([b])=>!(b in a))):null;ak({kycDraft:{...c,...a},..."sign-up-form"===b.step&&d?{state:{...b,errors:d}}:{}})},bm=a=>{let{state:b}=al();"sign-up-source-of-funds"===b.step&&(bl({sourceOfFunds:a}),ak({state:{...b,error:null}}))},bn=()=>{let{state:a}=al();"sign-up-error"===a.step&&"submit"===a.retry&&ak({state:bo(a.error)})},bo=a=>{let b=new Map;for(let c of a4(a)??[])c.field&&b.set(c.field,a5(c));let c=bd.find(a=>a8(a).some(a=>b.has(a)));if(c){let a=a8(c);return{step:"sign-up-form",page:c,errors:Object.fromEntries([...b].filter(([b])=>a.includes(b)))}}let d=b.get("sourceOfFunds");return d?{step:"sign-up-source-of-funds",error:d}:{step:"sign-up-form",page:bd[0],errors:{}}},bp=()=>{let{state:a}=al();if("sign-up-error"===a.step){if("status"===a.retry)return void(async()=>{let a,{kyc:b,flowId:c,target:d}=al();if(!b)return;ak({state:{step:"sign-up-loading"}},c);try{a=bs(await b.getStatus({environment:bv(d)}))}catch(a){return void by(c,"sign-up-loading",bw(a))}if(!bx(c,"sign-up-loading"))return;let e=bt(a);ak(e?{state:e,signUpStatus:bu(a)}:{state:bw(Error(`Unknown KYC status: ${String(a.status)}`))},c)})();bq(a.data)}},bq=async(a,b=new Date)=>{let c,d,{kyc:e,flowId:f,target:g,controller:h}=al();if(!e)return;ak({state:{step:"sign-up-submitting"}},f);try{c=await (0,ab.w)(e.submit({termsAcceptedAt:b,data:a,environment:bv(g)}),9e4,h.signal)}catch(b){return void by(f,"sign-up-submitting",{step:"sign-up-error",error:a$(b),retry:"submit",data:a})}if(!bx(f,"sign-up-submitting"))return;let i={...al().signUpProgress,documentsSubmittedAt:b};try{d=bs(c)}catch(a){return void ak({signUpProgress:i,signUpStatus:"in_review",state:bw(a)},f)}let j="not_started"===d.status?{...d,status:"pending"}:d,k=bt(j);ak({signUpProgress:i,signUpStatus:bu(j)??"in_review",state:k??bw(Error(`Unknown KYC status: ${String(j.status)}`))},f)},br=()=>{let{onContactSupport:a,close:b}=al();a&&(b(),a())},bs=a=>{if("kyc_statuses"in a){let b=a.kyc_statuses.find(a=>"wisdomtree"===a.provider);if(!b)throw Error("The KYC status response lists no WisdomTree status");return b}if(void 0!==a.provider&&"wisdomtree"!==a.provider)throw Error(`The KYC status is ${a.provider}'s, not WisdomTree's`);return a},bt=({status:a,kyc:b})=>{switch(a){case"not_started":return{step:"sign-up-intro"};case"pending":return{step:"sign-up-in-review"};case"action_required":return{step:"sign-up-action-required"};case"approved":return{step:"sign-up-approved"};case"rejected":case"suspended":return{step:"sign-up-not-approved",reasons:b?.rejection_reasons??[]};default:return null}},bu=({status:a})=>{switch(a){case"not_started":default:return null;case"pending":return"in_review";case"action_required":return"action_required";case"approved":return"approved";case"rejected":case"suspended":return"rejected"}},bv=({environment:a})=>a??"production",bw=a=>({step:"sign-up-error",error:a$(a),retry:"status"}),bx=(a,b)=>{let c=aj.getState();return c?.flowId===a&&!c.controller.signal.aborted&&c.state.step===b},by=(a,b,c)=>{bx(a,b)&&ak({state:c},a)},bz=a=>new Promise(b=>{if(a.aborted)return b();let c=()=>{clearTimeout(d),b()},d=setTimeout(()=>{a.removeEventListener("abort",c),b()},1e4);a.addEventListener("abort",c,{once:!0})}),bA="USDC",bB="3:30 p.m.",bC=`${bB} ET`,bD=`Orders placed after ${bB} ET fill the next business day.`,bE=`Waiting for ${bB} ET`,bF=a=>{let b=bH(a);if(!b)return null;let c=Date.UTC(Number(b.year),Number(b.month)-1,Number(b.day)),d=()=>[0,6].includes(new Date(c).getUTCDay()),e=60*Number(b.hour)+Number(b.minute);if(d()||e>=bI)do c+=bJ;while(d())return new Date(c).toISOString().slice(0,10)},bG=a=>{let b=bH(a);return b?`${b.year}-${b.month}-${b.day}`:null},bH=a=>Number.isNaN(a.getTime())?null:Object.fromEntries(bK.formatToParts(a).map(({type:a,value:b})=>[a,b])),bI=930,bJ=864e5,bK=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),bL={title:"7-day yield",body:"The current yield reflects the current earnings of the Fund, while the total return reflects a specific past holding period. The 7-Day Yield is the average income return over the previous seven days, assuming the rate stays the same for one year. It is the Fund’s total income net of expenses, divided by the total number of outstanding shares."},bM=(a,b)=>({title:"NAV per share",body:`${a} seeks to maintain a stable $1.00 net asset value per share, as of ${b?ar(b):"—"}. You could lose money by investing in the fund.`}),bN=({side:a,orderType:b,fund:c,fundDetails:d=null,order:e=null})=>{let f,g=(({fundDetails:a,side:b})=>{let c=a?.trade_terms?.secondary["buy"===b?"deposit":"withdraw"],d=Number(c?.fee_bps);return c?.fee_bps.trim()&&Number.isFinite(d)&&d>=0?{rate:aw(String(d/1e4)),isFree:0===d}:{rate:"—%",isFree:!1}})({fundDetails:d,side:a}),h={fund:c,isPrimary:"primary"===b,fillTime:(a=>{if("secondary"===a?.order_type){if("pending"===a.status)return"in about a minute";let b=bG(new Date(a.created_at));return b?at(b):"—"}let b=a?.expected_settlement_date??("pending"===a?.status&&"primary"===a.order_type?bF(new Date(a.created_at)):null);return b?`${at(b)} at ${bB} ET`:"—"})(e),fillDay:(a=>{if(!a)return null;let b="secondary"===a.order_type?bG(new Date(a.created_at)):a.expected_settlement_date??("pending"===a.status?bF(new Date(a.created_at)):null);return b?at(b):null})(e),expenseRatios:(f=a=>a?.trim()&&Number.isFinite(Number(a))&&Number(a)>=0?aw(a):"—",`${f(d?.gross_expense_ratio)} gross / ${f(d?.expense_ratio)} net`),feeRate:g.rate,isInstantFree:g.isFree};switch(a){case"buy":return bQ(h);case"sell":return bX(h);default:throw Error(`Unknown tMMF trade side: ${String(a)}`)}},bO=a=>a?` on ${a}`:"",bP=({feeRate:a,isInstantFree:b})=>b?"No fee":`${a} fee`,bQ=a=>({icon:ag,sendAsset:bA,receiveAsset:a.fund,collapsibleDisclosures:!1,paidTo:{label:"Paid to WisdomTree",info:{title:"Paid to WisdomTree",body:"WisdomTree, the issuer of the fund, receives the payment for your trade."}},fee:null,amount:bR(a),confirm:bS(a),submitting:{title:"Submitting your purchase",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:bT(a),success:bU(a),error:{notPlaced:{title:"Your purchase did not go through",subtitle:"Your USDC is still in your wallet. Try again, or contact support if this keeps happening."},failed:{title:"Your purchase did not complete",subtitle:"WisdomTree could not complete it after your USDC left your wallet. Check your wallet balance, and contact support if the USDC does not come back."}},info:bV(a),status:bW(a)}),bR=a=>({title:`Buy ${a.fund}`,subtitle:a.isPrimary?`Pay with USDC from your wallet. Orders fill at ${bB} ET each business day.`:"Pay with USDC from your wallet. Instant purchases arrive in about a minute.",cta:"Review purchase",instantLabel:"Buy instantly",instantDescription:`${bP(a)} \xb7 Arrives in about a minute`}),bS=({isPrimary:a,feeRate:b,isInstantFree:c})=>({title:"Confirm your purchase",subtitle:"Check the details before you buy.",sendLabel:"You pay",settles:a?bC:"In about 1 minute",disclosure:a?bD:c?"Secondary market purchases have no fee.":`Secondary market purchases include a ${b} fee, taken from the amount you pay.`,cta:"Confirm purchase",showPaidTo:!a}),bT=({fund:a,isPrimary:b,fillTime:c})=>({title:b?"Your purchase is scheduled":"Your purchase is in progress",subtitle:b?`${a} arrives ${c}. You can close this window.`:`${a} usually arrives in about a minute. You can close this window.`,sentTitle:"USDC sent",sentDescription:a=>`${a} USDC left your wallet.`,settleTitle:b?bE:"Trade confirming",settleDescription:b?`WisdomTree fills your order ${c}.`:`Buying ${a} on the secondary market.`,deliveredTitle:`${a} delivered`,deliveredDescription:b=>`${b??"—"} ${a} to your wallet.`}),bU=({fund:a,fillDay:b})=>({title:"Purchase complete",subtitle:({received:c})=>`You bought ${c??"—"} ${a}${bO(b)}. It is now in your wallet.`,sentLabel:"You paid",receivedLabel:"You received",lastRow:"apy"}),bV=({fund:a,isPrimary:b,expenseRatios:c,feeRate:d,isInstantFree:e})=>({send:a=>({title:"What you pay",body:`You pay ${a} USDC. ${b?"There is no transaction fee.":e?"Instant purchases have no fee.":`Instant purchases include a ${d} fee.`} The expense ratio is ${c} and is charged inside the fund, not at purchase.`}),nav:b=>bM(a,b),settles:b?{title:"When your order settles",body:`Orders received by WisdomTree Securities, Inc. before ${bB} ET fill and settle the same day. Later orders fill the next business day.`}:{title:"When your trade settles",body:"Instant purchases settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:b?`This is an estimate. Your ${a} amount is set at ${bB} ET, and delivered to your wallet when the order settles.`:"This is an estimate based on the current secondary market price. The final amount is confirmed when the trade settles, usually in about a minute."},apy:bL}),bW=({fund:a,isPrimary:b,fillTime:c})=>({title:b?"Purchase scheduled":"Purchase in progress",subtitle:d=>b?`You placed this order ${d}. ${a} arrives ${c}.`:`You placed this order ${d}. ${a} usually arrives in about a minute.`,banner:d=>b?`${d} ${a} arrives ${c}. Tap to check status.`:`${d} ${a} usually arrives in about a minute. Tap to check status.`}),bX=a=>({icon:af,sendAsset:a.fund,receiveAsset:bA,collapsibleDisclosures:!0,paidTo:{label:"Paid by WisdomTree",info:{title:"Paid by WisdomTree",body:"WisdomTree, the issuer of the fund, buys back your shares and pays you for them."}},amount:bY(a),fee:bZ(a),confirm:b$(a),submitting:{title:"Submitting your sale",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:b_(a),success:b0(a),error:b1(a),info:b2(a),status:b3(a)}),bY=a=>({title:`Sell ${a.fund}`,subtitle:a.isPrimary?`Get USDC back in your wallet. WisdomTree redeems shares at ${bB} ET each business day.`:"Get USDC back in your wallet. Instant sales arrive in about a minute.",cta:"Review sale",instantLabel:"Sell instantly",instantDescription:`${bP(a)} \xb7 Arrives in about a minute`}),bZ=({isPrimary:a,expenseRatios:b,feeRate:c,isInstantFree:d})=>a?{label:"Redemption fee",value:"No fee",positive:!0,info:{title:"Redemption fee",body:`There is no fee to sell. The expense ratio is ${b}.`}}:d?{label:"Sell fee",value:"No fee",positive:!0,info:{title:"Sell fee",body:"Instant sales have no fee."}}:{label:`Sell fee (${c})`,value:null,positive:!1,info:{title:"Sell fee",body:`Instant sales include a ${c} fee.`}},b$=({isPrimary:a,feeRate:b,isInstantFree:c})=>({title:"Confirm your sale",subtitle:"Check the details before you sell.",sendLabel:"You sell",settles:a?bC:"In about 1 minute",disclosure:a?bD:c?"Secondary market sales have no fee.":`Secondary market sales include a ${b} fee, taken from the USDC you receive.`,cta:"Confirm sale",showPaidTo:!a}),b_=({fund:a,isPrimary:b,fillTime:c})=>({title:b?"Your sale is scheduled":"Your sale is in progress",subtitle:b?`USDC arrives ${c}. You can close this window.`:"USDC usually arrives in about a minute. You can close this window.",sentTitle:`${a} sent`,sentDescription:b=>`${b} ${a} left your wallet.`,settleTitle:b?bE:"Trade confirming",settleDescription:b?`WisdomTree redeems your ${a} ${c}.`:`Selling ${a} on the secondary market.`,deliveredTitle:"USDC delivered",deliveredDescription:a=>`${a??"—"} USDC to your wallet.`}),b0=({fund:a,fillDay:b})=>({title:"Sale complete",subtitle:({sent:c})=>`You sold ${c} ${a}${bO(b)}. Your USDC is now in your wallet.`,sentLabel:"You sold",receivedLabel:"You received",lastRow:"remaining-balance"}),b1=({fund:a})=>({notPlaced:{title:"Your sale did not go through",subtitle:`Your ${a} is still in your wallet. Try again, or contact support if this keeps happening.`},failed:{title:"Your sale did not complete",subtitle:`WisdomTree could not complete it after your ${a} left your wallet. Check your wallet balance, and contact support if the ${a} does not come back.`}}),b2=({fund:a,isPrimary:b})=>({send:null,nav:b=>bM(a,b),settles:b?{title:"When your sale settles",body:`Sell orders received by WisdomTree Securities, Inc. before ${bB} ET are redeemed and settle the same day. Later orders are redeemed the next business day.`}:{title:"When your trade settles",body:"Instant sales settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:b?`This is an estimate. You receive USDC at ${bB} ET. ${a} redemptions settle the same day.`:"This is an estimate based on the current secondary market price. Your USDC arrives when the trade settles, usually in about a minute."},apy:bL}),b3=({isPrimary:a,fillTime:b})=>({title:a?"Sale scheduled":"Sale in progress",subtitle:c=>a?`You placed this order ${c}. USDC arrives ${b}.`:`You placed this order ${c}. USDC usually arrives in about a minute.`,banner:c=>a?`${c} USDC arrives ${b}. Tap to check status.`:`${c} USDC usually arrives in about a minute. Tap to check status.`}),b4=a=>a?ar(a):"—",b5=(a,b)=>`${a?ap(a):"—"} NAV per share as of ${b4(b)}`,b6=a=>`${ax(a)??"—"} as of ${b4(a?.date??null)}`,b7=(a,b)=>bN({side:"tmmf_deposit"===a.type?"buy":"sell",orderType:a.order_type,fund:b,order:a}),b8=()=>(0,b.jsx)(ai.N,{size:"9.75rem"}),b9=({title:a,description:c,tone:d="info",onClick:e})=>{let f=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(cc,{children:a}),(0,b.jsx)(cd,{children:c})]});return(0,b.jsx)(cb,e?{as:"button",type:"button",$tone:d,onClick:e,children:f}:{$tone:d,children:f})},ca={info:{background:"--privy-color-info-bg",hover:"--privy-color-info-bg-hover",border:"--privy-color-border-focus"},success:{background:"--privy-color-success-bg",hover:"--privy-color-success-bg",border:"--privy-color-border-success"},warning:{background:"--privy-color-warn-bg",hover:"--privy-color-warn-bg",border:"--privy-color-border-warning"},error:{background:"--privy-color-error-bg",hover:"--privy-color-error-bg-hover",border:"--privy-color-border-error"}},cb=v.z.div`
  && {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 1rem;
    border: 1px solid ${({$tone:a})=>(0,aa.p)(ca[a].border)};
    border-radius: 0.25rem;
    background: ${({$tone:a})=>(0,aa.p)(ca[a].background)};
    color: ${(0,aa.p)("--privy-color-foreground")};
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):hover {
    background: ${({$tone:a})=>(0,aa.p)(ca[a].hover)};
  }

  &&:is(button):focus-visible {
    box-shadow: ${(0,aa.p)("--privy-shadow-focus-ring")};
  }
`,cc=v.z.span`
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
`,cd=v.z.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
`,ce=v.z.dl`
  && {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    border: 1px solid ${(0,aa.p)("--privy-color-border-default")};
    border-radius: ${(0,aa.p)("--privy-border-radius-md")};
    background: ${(0,aa.p)("--privy-color-background")};
    overflow: hidden;
  }
`,cf=({label:a,value:c,tone:d="default",onInfo:e,infoLabel:f})=>(0,b.jsxs)(cg,{children:[(0,b.jsxs)(ch,{children:[a,e?(0,b.jsx)(cj,{type:"button","aria-label":f??("string"==typeof a?`About ${a}`:"More information"),onClick:e,children:(0,b.jsx)(i.f,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})}):null]}),(0,b.jsx)(ci,{$tone:d,children:c})]}),cg=v.z.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 3.5rem;
  padding: 0 1rem;

  /* The divider is inset by the row padding, so it is drawn instead of using a border. */
  &::after {
    content: '';
    position: absolute;
    right: 1rem;
    bottom: 0;
    left: 1rem;
    border-bottom: 1px solid ${(0,aa.p)("--privy-color-border-default")};
  }

  &:last-child::after {
    display: none;
  }
`,ch=v.z.dt`
  && {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${(0,aa.p)("--privy-color-foreground-2")};
    text-align: left;
  }
`,ci=v.z.dd`
  && {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${({$tone:a})=>(0,aa.p)("positive"===a?"--privy-color-icon-success":"--privy-color-foreground")};
    text-align: right;
  }
`,cj=v.z.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${(0,aa.p)("--privy-border-radius-full")};
    background: none;
    color: ${(0,aa.p)("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${(0,aa.p)("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${(0,aa.p)("--privy-shadow-focus-ring")};
  }
`,ck="https://www.wisdomtreeconnect.com/digital-funds/money-market/wtgxx",cl={prospectus:{label:"Prospectus (WTGXX)",url:"https://www.wisdomtreeconnect.com/prospectus-regulatory-reports"},fundDetails:{label:"Fund details and performance (WTGXX)",url:ck},definitions:{label:"Definitions",url:ck},riskInformation:{label:"Risk information",url:ck},brokerCheck:{label:"BrokerCheck: WisdomTree Securities, Inc.",url:"https://brokercheck.finra.org/firm/summary/317624"},generalDisclosures:{label:"WisdomTree general disclosures",url:null}},cm="Yield, NAV and price information is provided by our integration partners, and may be lower or higher than quoted and may also be out of date.",cn="Performance data shown represents past performance and is no guarantee of future results. Please see the individual performance disclaimers for each product.",co="You could lose money by investing in WTGXX, including possible loss of principal. A money market fund seeks to preserve the value of your investment at $1.00 per share but cannot guarantee it will do so; other funds have a net asset value (NAV) that floats and will rise and fall with market conditions. An investment in a Fund is not a bank account and is not insured or guaranteed by the Federal Deposit Insurance Corporation or any other government agency. A Fund’s adviser is not required to reimburse the Fund for losses, and you should not expect that the adviser will provide financial support to a Fund at any time, including during periods of market stress.",cp="WisdomTree Digital Funds are distributed by WisdomTree Securities, Inc., Member FINRA. WisdomTree is not affiliated with any other named entities.",cq=["fundDetails","definitions","riskInformation","brokerCheck"],cr=({confirmButtonLabel:a,collapsible:c=!1})=>(0,b.jsxs)(cv,{children:[(0,b.jsx)(ct,{title:"Important information",collapsible:c,preview:cm,footer:(0,b.jsx)(cu,{link:cl.prospectus,$size:"md"}),children:(0,b.jsxs)(cA,{children:[(0,b.jsx)(cB,{children:cm}),(0,b.jsx)(cB,{children:cn}),(0,b.jsx)(cB,{$weight:600,children:"WisdomTree"}),(0,b.jsx)(cB,{children:co}),(0,b.jsx)(cB,{children:cp})]})}),(0,b.jsx)(ct,{title:"Additional disclosures",collapsible:c,children:(0,b.jsx)(cF,{children:cq.map(a=>(0,b.jsx)("li",{children:(0,b.jsx)(cu,{link:cl[a],$size:"sm"})},a))})}),(0,b.jsx)(cB,{$weight:600,$tone:"default",children:"NOT FDIC INSURED | NO BANK GUARANTEE | MAY LOSE VALUE"}),a?(0,b.jsxs)(cB,{children:["By tapping the “",a,"” button below, I acknowledge that I have carefully reviewed the terms and agree to each of the agreements listed above in connection with my Fund transactions."]}):null]}),cs=({variant:a="card"})=>(0,b.jsxs)(cH,{$variant:a,children:[(0,b.jsx)(cB,{children:cm}),(0,b.jsx)(cB,{children:cn}),(0,b.jsx)(cI,{$size:"md",children:"Important information"}),(0,b.jsx)(cI,{$size:"sm",children:"WisdomTree"}),(0,b.jsx)(cB,{children:co}),(0,b.jsx)(cB,{children:cp}),(0,b.jsx)(cu,{link:cl.generalDisclosures,$size:"md"})]}),ct=({title:a,collapsible:d,preview:e,footer:f,children:g})=>{let[i,j]=(0,c.useState)(!0),k=(0,c.useId)(),l=!d||i,m=()=>j(a=>!a);return(0,b.jsxs)(cw,{children:[d?(0,b.jsxs)(cz,{type:"button","aria-expanded":i,"aria-controls":k,onClick:m,children:[(0,b.jsx)(cy,{children:a}),(0,b.jsx)(i?ah.f:h.f,{size:16,strokeWidth:2,absoluteStrokeWidth:!0,"aria-hidden":"true"})]}):(0,b.jsx)(cy,{children:a}),(0,b.jsx)(cx,{id:k,children:l?g:e?(0,b.jsxs)(cC,{children:[(0,b.jsx)(cD,{children:e}),(0,b.jsx)(cE,{type:"button",tabIndex:-1,"aria-hidden":"true",onClick:m,children:"read more"})]}):null}),f]})},cu=({link:a,$size:c})=>a.url?(0,b.jsx)(cG,{$size:c,href:a.url,target:"_blank",rel:"noopener noreferrer",children:a.label}):(0,b.jsx)(cG,{as:"span",$size:c,children:a.label}),cv=v.z.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  text-align: left;
`,cw=v.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  width: 100%;
`,cx=v.z.div`
  width: 100%;
  min-width: 0;
`,cy=v.z.span`
  flex: 1;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
  text-align: left;
`,cz=v.z.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${(0,aa.p)("--privy-border-radius-xs")};
    background: none;
    color: ${(0,aa.p)("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:focus-visible {
    box-shadow: ${(0,aa.p)("--privy-shadow-focus-ring")};
  }
`,cA=v.z.div`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
`,cB=v.z.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: ${({$weight:a=400})=>a};
    line-height: 1.125rem;
    color: ${({$tone:a="muted"})=>(0,aa.p)("default"===a?"--privy-color-foreground":"--privy-color-foreground-2")};
    text-align: left;
  }
`,cC=v.z.div`
  display: flex;
  align-items: center;
  gap: 0.125rem;
  width: 100%;
`,cD=v.z.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
  white-space: nowrap;
  text-overflow: ellipsis;
`,cE=v.z.button`
  && {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.125rem;
    color: ${(0,aa.p)("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,cF=v.z.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`,cG=v.z.a`
  && {
    font-size: ${({$size:a})=>"md"===a?"0.875rem":"0.75rem"};
    font-weight: ${({$size:a})=>"md"===a?500:400};
    line-height: ${({$size:a})=>"md"===a?"1.375rem":"1.125rem"};
    color: ${(0,aa.p)("--privy-color-foreground-interactive")};
    text-align: left;
    text-decoration: none;
  }

  &&[href]:hover {
    text-decoration: underline;
  }
`,cH=v.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  box-sizing: border-box;
  width: 100%;
  padding: ${({$variant:a})=>"card"===a?"1rem":"0"};
  border-radius: ${(0,aa.p)("--privy-border-radius-md")};
  background: ${({$variant:a})=>"card"===a?(0,aa.p)("--privy-color-background-hover"):"none"};
  text-align: left;
`,cI=v.z.p`
  && {
    margin: 0;
    font-size: ${({$size:a})=>"md"===a?"0.8125rem":"0.75rem"};
    font-weight: 600;
    line-height: 1.25rem;
    color: ${(0,aa.p)("--privy-color-foreground")};
  }
`;var cJ=a.i(197623),cK=a.i(6992),cL=a.i(524086),cM=a.i(290382),cN=a.i(556568);let cO=({id:a,className:c,children:d,title:e,subtitle:f,icon:g,iconVariant:h,primaryCta:i,secondaryCta:j,...k})=>{let l=!(!i&&!j);return(0,b.jsx)(cQ,{children:(0,b.jsxs)(cR,{id:a,className:c,$hasActions:l,children:[(0,b.jsx)(cS,{children:(0,b.jsx)(cK.S.Header,{...k})}),(0,b.jsx)(cK.S.Title,{title:e,subtitle:f,icon:g,iconVariant:h}),d?(0,b.jsx)(cK.S.Body,{children:d}):null,l?(0,b.jsx)(cT,{children:(0,b.jsxs)(cK.S.Actions,{children:[i?(0,b.jsx)(cP,{cta:i,variant:"primary"}):null,j?(0,b.jsx)(cP,{cta:j,variant:"secondary"}):null]})}):null]})})},cP=({cta:{label:a,...c},variant:d})=>(0,b.jsx)(cJ.B,{...c,variant:c.variant??d,style:{width:"100%",...c.style},children:a}),cQ=(0,v.z)(cK.a)`
  overflow: clip;
`,cR=(0,v.z)(cK.b)`
  padding-bottom: ${({$hasActions:a})=>a?"0":"var(--screen-space)"};

  > ${cK.C} {
    gap: 1.5rem;
    /* The title sits right under the chrome, as in the shared header. */
    margin-top: calc(-1 * var(--screen-space-lg));
  }
`,cS=v.z.div`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${(0,aa.p)("--privy-color-background")};
`,cT=(0,v.z)(cK.S.Footer)`
  && {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin-top: 0;
    padding: 0.5rem 0 var(--screen-space);
    background: ${(0,aa.p)("--privy-color-background")};
  }
`,cU=v.z.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.125rem;
    color: ${(0,aa.p)("--privy-color-foreground-2")};
    text-align: ${({$align:a="left"})=>a};
  }
`,cV=v.z.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`,cW=ap("0"),cX=({balance:a,fund:c,sevenDayYield:d,onBuy:e,onSell:f,onShowDividends:h,onCheckStatus:i,onRetry:j,onClose:k})=>{let l={primaryCta:{label:"Buy",onClick:e},secondaryCta:{label:"Sell",onClick:f}};switch(a.status){case"loading":return(0,b.jsx)(cO,{showClose:!0,onClose:k,...l,children:(0,b.jsxs)(cV,{"aria-busy":"true","aria-label":"Loading your balance",children:[(0,b.jsxs)(c5,{children:[(0,b.jsx)(c4,{style:{width:"6rem",height:"1rem",borderRadius:c0}}),(0,b.jsx)(c4,{style:{width:"11.5rem",height:"2.5rem",borderRadius:c1}}),(0,b.jsx)(c4,{style:{width:"9.5rem",height:"1rem",borderRadius:c0}}),(0,b.jsx)(c6,{children:(0,b.jsx)(c4,{style:{width:"5.5rem",height:"1.5rem",borderRadius:c3}})})]}),(0,b.jsx)(c4,{style:{width:"100%",height:"10.5rem",borderRadius:c2}}),(0,b.jsx)(c4,{style:{width:"8.75rem",height:"1rem",borderRadius:c0,alignSelf:"center"}})]})});case"error":return(0,b.jsx)(cO,{showClose:!0,onClose:k,icon:g.f,iconVariant:"error",title:"Your balance did not load",subtitle:"Check your connection and try again. Your funds are safe in your wallet.",primaryCta:{label:"Try again",onClick:j}});case"ready":{let f=a.value,g=f?((a,b,c=null)=>{let d=a.reduce((a,b)=>a&&Date.parse(a.created_at)>=Date.parse(b.created_at)?a:b,null);if(!d)return null;let e=b7(d,b),{received:f,expectedDelivery:g}=aL(d,{navUsd:c}),h=f??g;return{title:e.status.title,description:e.status.banner(h?ao(h):"—"),order:d}})(f.pending_orders,c,f.nav_usd):null;if(!f||0===Number(f.shares)){let a=f?"—":cW;return(0,b.jsx)(cO,{showClose:!0,onClose:k,primaryCta:{label:`Buy ${c}`,onClick:e},children:(0,b.jsxs)(cV,{children:[(0,b.jsx)(cY,{fund:c,valueUsd:"0",subline:`${ao("0")} ${c}`}),g?(0,b.jsx)(c_,{status:g,onCheckStatus:i}):null,(0,b.jsx)(c$,{paidToDate:a,toBePaid:f?cZ(f):cW,sevenDayYield:b6(d)}),(0,b.jsx)(cs,{}),g?null:(0,b.jsxs)(cU,{$align:"center",children:["Buy ",c," with USDC to start earning dividends."]})]})})}return(0,b.jsx)(cO,{showClose:!0,onClose:k,...l,children:(0,b.jsxs)(cV,{children:[(0,b.jsx)(cY,{fund:c,valueUsd:f.share_value_usd,subline:`${ao(f.shares)} ${c} at ${b5(f.nav_usd,f.nav_date)}`}),g?(0,b.jsx)(c_,{status:g,onCheckStatus:i}):null,(0,b.jsx)(c$,{paidToDate:"—",toBePaid:cZ(f),sevenDayYield:b6(d)}),(0,b.jsx)(cs,{}),g?null:(0,b.jsx)(db,{type:"button",onClick:h,children:"View dividend history"})]})})}default:return null}},cY=({fund:a,valueUsd:c,subline:d})=>{var e;let f,[g,h]=(e=c?ap(c):"—",(f=/^(.*?)([.,]\d{2}\D*)$/.exec(e))?[f[1]??e,f[2]??""]:[e,""]);return(0,b.jsxs)(c7,{children:[(0,b.jsxs)(c8,{children:[a," balance"]}),(0,b.jsxs)(c9,{children:[g,h?(0,b.jsx)(da,{children:h}):null]}),(0,b.jsx)(c8,{children:d})]})},cZ=a=>a.pending_dividends_usd?ap(a.pending_dividends_usd):"—",c$=({paidToDate:a,toBePaid:c,sevenDayYield:d})=>(0,b.jsxs)(ce,{children:[(0,b.jsx)(cf,{label:"Dividends paid to date",value:a}),(0,b.jsx)(cf,{label:"Dividends to be paid",value:c}),(0,b.jsx)(cf,{label:"Next payout date",value:"—"}),(0,b.jsx)(cf,{label:"7-Day Yield",value:d,tone:"positive"})]}),c_=({status:a,onCheckStatus:c})=>{let{order:d}=a;return(0,b.jsx)(b9,{title:a.title,description:a.description,onClick:()=>c(d)})},c0=(0,aa.p)("--privy-border-radius-xs"),c1=(0,aa.p)("--privy-border-radius-sm"),c2=(0,aa.p)("--privy-border-radius-mdlg"),c3=(0,aa.p)("--privy-border-radius-full"),c4=(0,v.z)(U)`
  flex-shrink: 0;
`,c5=v.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
`,c6=v.z.div`
  display: flex;
  padding-top: 0.5rem;
`,c7=v.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.5rem;
`,c8=v.z.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,c9=v.z.span`
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 3rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,da=v.z.span`
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,db=v.z.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${(0,aa.p)("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,dc=({position:a,fund:c,sevenDayYield:d,payouts:e,onDone:f,onBack:g,onClose:h})=>{let i=a?.nav_date??null,j=b6(d);return(0,b.jsx)(cO,{showBack:!0,onBack:g,showClose:!0,onClose:h,title:"Dividends",subtitle:`${c} pays dividends monthly. Amounts are in USD at ${b5(a?.nav_usd??null,i)}.`,primaryCta:{label:"Done",onClick:f},children:(0,b.jsxs)(cV,{children:[(0,b.jsx)(dd,{payouts:e}),(0,b.jsxs)(ce,{children:[(0,b.jsx)(cf,{label:"Dividends to be paid",value:a?.pending_dividends_usd?ap(a.pending_dividends_usd):"—"}),(0,b.jsx)(cf,{label:"Next payout date",value:"—"}),(0,b.jsx)(cf,{label:"7-Day Yield",value:j,tone:"positive"})]}),(0,b.jsxs)(cU,{$align:"center",children:["Past performance is no guarantee of future results. 7-Day Yield ",j,"."]}),(0,b.jsx)(cs,{})]})})},dd=({payouts:a})=>{let[d,e]=(0,c.useState)(!0),f=(0,c.useId)();if(0===a.length)return(0,b.jsx)(de,{children:(0,b.jsxs)(df,{as:"div",children:[(0,b.jsx)(dg,{children:"Paid to date"}),(0,b.jsxs)(dh,{children:["—",(0,b.jsx)(di,{children:(0,b.jsx)(h.f,{size:24,strokeWidth:2,absoluteStrokeWidth:!0,"aria-hidden":"true"})})]})]})});let g=a.reduce((a,b)=>a+Number(b.amountUsd),0);return(0,b.jsxs)(de,{children:[(0,b.jsxs)(df,{type:"button","aria-expanded":d,"aria-controls":f,onClick:()=>e(a=>!a),children:[(0,b.jsx)(dg,{children:"Paid to date"}),(0,b.jsxs)(dh,{children:[ap(String(g)),(0,b.jsx)(di,{children:(0,b.jsx)(h.f,{size:24,strokeWidth:2,absoluteStrokeWidth:!0,"aria-hidden":"true"})})]})]}),d?(0,b.jsx)(dj,{id:f,children:a.map(a=>{let c;return(0,b.jsxs)(dk,{children:[(0,b.jsx)("dt",{children:(c=a.paidOn,am.format(c))}),(0,b.jsx)("dd",{children:ap(a.amountUsd)})]},a.paidOn.toISOString())})}):null]})},de=v.z.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  border-bottom: 1px solid ${(0,aa.p)("--privy-color-border-default")};
`,df=v.z.button`
  && {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    box-sizing: border-box;
    width: 100%;
    height: 3rem;
    margin: 0;
    padding: 0.9688rem 0 0;
    border: none;
    border-radius: 0;
    background: none;
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):focus-visible {
    box-shadow: ${(0,aa.p)("--privy-shadow-focus-ring")};
  }
`,dg=v.z.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,dh=v.z.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,di=v.z.span`
  position: relative;
  flex-shrink: 0;
  width: 1rem;
  height: 1.5rem;
  color: ${(0,aa.p)("--privy-color-icon-default")};

  > svg {
    position: absolute;
    top: -1px;
    left: -0.25rem;
  }
`,dj=v.z.dl`
  && {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0 0 0.5rem;
  }
`,dk=v.z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0;
  font-size: 0.75rem;
  line-height: 1.125rem;

  > dt,
  > dd {
    margin: 0;
    color: ${(0,aa.p)("--privy-color-foreground-2")};
  }

  > dt {
    font-weight: 400;
  }

  > dd {
    font-weight: 600;
  }
`,dl=({title:a,body:c,onClose:d})=>(0,b.jsx)(cO,{showClose:!0,onClose:d,title:a,subtitle:c,primaryCta:{label:"Close",onClick:d}}),dm=(0,c.createContext)(null),dn=()=>{let[a,d]=(0,c.useState)(null),e=(0,c.useCallback)(a=>d(a),[]),f=(0,c.useContext)(dm),g=null!==a;return(0,c.useEffect)(()=>{if(f&&g)return f(()=>d(null)),()=>f(null)},[f,g]),{infoSheet:a?(0,b.jsx)(dl,{title:a.title,body:a.body,onClose:()=>d(null)}):null,showInfo:e}},dp=({onClose:a})=>(0,b.jsx)(cO,{showClose:!0,onClose:a,icon:(0,b.jsx)(dq,{children:(0,b.jsx)(b8,{})}),iconVariant:"logo"}),dq=v.z.div`
  padding-bottom: 3.5rem;
`,dr=({onContactSupport:a,onClose:c})=>(0,b.jsx)(cO,{showClose:!0,onClose:c,icon:i.f,iconVariant:"warning",title:"WisdomTree needs more information",subtitle:a?"Contact support to finish your review. Your other details are saved.":"You cannot add this information here. Your other details are saved.",primaryCta:a?{label:"Contact support",onClick:a}:{label:"Close",onClick:c},secondaryCta:a?{label:"Close",onClick:c}:void 0}),ds=({apy:a,onBuy:c,onClose:d})=>(0,b.jsx)(cO,{showClose:!0,onClose:d,icon:k,iconVariant:"success",title:"You are approved",subtitle:"Your WisdomTree account is ready. You can now buy WTGXX with USDC.",primaryCta:c?{label:"Buy WTGXX",onClick:c}:{label:"Done",onClick:d},secondaryCta:c?{label:"Not now",onClick:d}:void 0,children:(0,b.jsxs)(ce,{children:[(0,b.jsx)(cf,{label:"Fund",value:"WTGXX"}),(0,b.jsx)(cf,{label:"Current APY",value:a??"—",tone:"positive"})]})}),dt=({failed:a,error:c,onRetry:d,onEditDetails:e,onContactSupport:f,onClose:h})=>{let i,j,k="submit"===a?a4(c)?.map(({label:a})=>a)??null:null,l=!!f,m={label:"Try again",onClick:d},n=e?{label:"Edit details",onClick:e}:null;return(0,b.jsx)(cO,{showClose:!0,onClose:h,icon:g.f,iconVariant:"error",title:"submit"===a?"We could not submit your details":"We could not reach WisdomTree",subtitle:k?du((j=1===k.length?"it":"them",`WisdomTree could not verify your ${(i=k).length<=2?i.join(" and "):`${i.slice(0,-1).join(", ")}, and ${i.at(-1)}`}. Check ${j} and try again.`),l):dv(a,l),primaryCta:k&&n?n:m,secondaryCta:k&&n?m:n??{label:"Close",onClick:h},children:f?(0,b.jsx)(cV,{children:(0,b.jsx)(dw,{type:"button",onClick:f,children:"Contact support"})}):null})},du=(a,b)=>b?`${a} Contact support if this keeps happening.`:a,dv=(a,b)=>{switch(a){case"submit":return du("Check your details and try again.",b);case"status":return b?"Try again, or contact support if this keeps happening.":"Try again in a few minutes.";default:return""}},dw=v.z.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${(0,aa.p)("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,dx=({items:a})=>(0,b.jsx)(dy,{children:a.map(a=>(0,b.jsxs)(dz,{"data-status":a.status,"aria-current":"in-progress"===a.status?"step":void 0,children:[(0,b.jsx)(dA,{"aria-hidden":"true",children:(0,b.jsx)(dB,{$status:a.status,children:"in-progress"===a.status?(0,b.jsx)(dC,{size:12,strokeWidth:3}):(0,b.jsx)(l.f,{size:12,strokeWidth:3})})}),(0,b.jsxs)(dD,{children:[(0,b.jsx)(dE,{children:a.title}),a.description?(0,b.jsx)(dF,{children:a.description}):null]})]},a.title))}),dy=v.z.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    margin: 0;
    padding: 0.25rem 0 0.5rem;
    list-style: none;
    text-align: left;
  }
`,dz=v.z.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`,dA=v.z.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
`,dB=v.z.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: ${(0,aa.p)("--privy-border-radius-full")};
  background: ${({$status:a})=>(0,aa.p)("complete"===a?"--privy-color-success-bg":"--privy-color-background-2")};
  color: ${({$status:a})=>(0,aa.p)("complete"===a?"--privy-color-icon-success":"--privy-color-icon-muted")};
`,dC=(0,v.z)(m)`
  animation: tmmf-step-spin 1s linear infinite;

  @keyframes tmmf-step-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,dD=v.z.span`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,dE=v.z.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,dF=v.z.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,dG=({appName:a,progress:c,onDone:d})=>{let e;return(0,b.jsx)(cO,{showClose:!0,onClose:d,icon:n.f,title:"WisdomTree is reviewing your details",subtitle:`Most reviews finish within 1 business day. ${a} will notify you when it is done.`,secondaryCta:{label:"Close",onClick:d},children:(0,b.jsx)(dx,{items:[{title:"Details submitted",description:c.documentsSubmittedAt?(e=c.documentsSubmittedAt,am.format(e)):"—",status:"complete"},{title:"WisdomTree review",description:"Usually within 1 business day.",status:"in-progress"},{title:"Account ready",description:"Buy WTGXX once you are approved.",status:"incomplete"}]})})},dH=({apy:a,sevenDayApy:c,onContinue:d,onClose:e})=>{let f=a??"—";return(0,b.jsx)(cO,{showClose:!0,onClose:e,icon:o,title:"Earn on your available cash",subtitle:(0,b.jsxs)(b.Fragment,{children:[`Put your USDC in WTGXX, a WisdomTree fund that holds US government securities to earn ${f} APY.`,(0,b.jsxs)(dI,{as:"span",$align:"center",children:["Fund shares are not bank deposits, are not FDIC insured, and can lose value."," ",f," current APY | ",c??"—"," prior 7-day APY."]})]}),primaryCta:{label:"Get started",onClick:d}})},dI=(0,v.z)(cU)`
  && {
    display: block;
    margin-top: 0.75rem;
  }
`,dJ=({reasons:a=[],onContactSupport:c,onClose:d})=>(0,b.jsx)(cO,{showClose:!0,onClose:d,icon:g.f,iconVariant:"error",title:"WisdomTree could not approve your account",subtitle:c?"This can happen when your details do not match your documents. Contact support to learn more or ask for another review.":"This can happen when your details do not match your documents.",primaryCta:c?{label:"Contact support",onClick:c}:{label:"Close",onClick:d},secondaryCta:c?{label:"Close",onClick:d}:void 0,children:a.length>0?(0,b.jsx)(dK,{"aria-label":"Reasons",children:a.map(a=>(0,b.jsx)("li",{children:a},a))}):null}),dK=v.z.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
  font-size: 0.875rem;
  line-height: 1.375rem;
  text-align: left;
`,dL=["requirements","about-you","contact","address","identification","sourceOfFunds"],dM=a=>({current:dL.indexOf(a)+1,total:dL.length+1}),dN=[{title:"Name, birth date, and contact details",description:"Your legal name as it appears on your ID, plus your email and phone."},{title:"US residential address",description:"PO boxes are not accepted."},{title:"Social Security number",description:"Used for tax reporting on your dividends."}],dO=({onContinue:a,onBack:c,onClose:d})=>(0,b.jsx)(cO,{showBack:!0,onBack:c,showClose:!0,onClose:d,step:dM("requirements"),icon:p,title:"What you will need",subtitle:"As a US resident, have these ready. You will enter them in the next few steps.",primaryCta:{label:"Continue",onClick:a},children:(0,b.jsxs)(cV,{children:[(0,b.jsx)(dx,{items:dN.map(a=>({...a,status:"incomplete"}))}),(0,b.jsx)(cU,{$align:"center",children:"Your details are encrypted and shared only with WisdomTree and Stripe."})]})}),dP=({reason:a,onClose:c})=>"loading"===a?(0,b.jsx)(dp,{onClose:c}):(0,b.jsx)(cO,{showClose:!1,icon:(0,b.jsx)(b8,{}),iconVariant:"logo",title:"Submitting your details",subtitle:"WisdomTree reviews them next. Keep this window open."}),dQ=({id:a,label:c,optional:d,hint:e,error:f,children:g})=>{let h=`${a}-hint`,i=`${a}-error`,j=[e?h:null,f?i:null].filter(Boolean).join(" ");return(0,b.jsxs)(dS,{children:[(0,b.jsxs)(dT,{htmlFor:a,children:[c,d?(0,b.jsx)(dU,{children:"(optional)"}):null]}),e?(0,b.jsx)(dV,{id:h,children:e}):null,g(j||void 0),f?(0,b.jsx)(d$,{id:i,role:"alert",children:f}):null]})},dR=({id:a,value:c,options:d,onChange:e,placeholder:f,hasError:g,describedBy:i})=>(0,b.jsxs)(dX,{$hasError:g,children:[(0,b.jsxs)(dZ,{id:a,value:c,onChange:a=>e(a.target.value),"aria-invalid":g,"aria-describedby":i,children:[f?(0,b.jsx)("option",{value:"",disabled:!0,children:f}):null,d.map(a=>(0,b.jsx)("option",{value:a.value,children:a.label},a.value))]}),(0,b.jsx)(h.f,{size:20,strokeWidth:2,"aria-hidden":"true"})]}),dS=v.z.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  text-align: left;
`,dT=v.z.label`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${(0,aa.p)("--privy-color-foreground")};
  }
`,dU=v.z.span`
  margin-left: 0.125rem;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,dV=v.z.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,dW=v.z.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  height: 2.5rem;
  /* The Figma label block has 2px of bottom padding on top of the 4px field gap. */
  margin-top: 0.125rem;
  padding: 0 0.75rem;
  border: 1px solid
    ${({$hasError:a})=>(0,aa.p)(a?"--privy-color-border-error":"--privy-color-border-default")};
  /* Figma draws tMMF inputs with a 4px radius. No theme token has this value. */
  border-radius: 4px;
  background: ${(0,aa.p)("--privy-color-background")};

  &:focus-within {
    border-color: ${({$hasError:a})=>(0,aa.p)(a?"--privy-color-border-error":"--privy-color-border-focus")};
  }

  > svg {
    flex-shrink: 0;
    color: ${(0,aa.p)("--privy-color-icon-muted")};
    pointer-events: none;
  }
`,dX=(0,v.z)(dW)`
  border-radius: ${(0,aa.p)("--privy-border-radius-sm")};
  box-shadow: 0 1px 3px ${(0,aa.p)("--privy-color-shadow-elevation")};
`,dY=v.z.input`
  && {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
    color: ${(0,aa.p)("--privy-color-foreground")};
  }

  &&::placeholder {
    color: ${(0,aa.p)("--privy-color-foreground-3")};
  }

  /* The box shows focus with its border, so the input drops the global focus ring. */
  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,dZ=v.z.select`
  && {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: ${(0,aa.p)("--privy-color-foreground")};
    appearance: none;
    cursor: pointer;
  }

  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,d$=v.z.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-error")};
`,d_=[{code:"AL",name:"Alabama"},{code:"AK",name:"Alaska"},{code:"AS",name:"American Samoa"},{code:"AZ",name:"Arizona"},{code:"AR",name:"Arkansas"},{code:"CA",name:"California"},{code:"CO",name:"Colorado"},{code:"CT",name:"Connecticut"},{code:"DE",name:"Delaware"},{code:"DC",name:"District of Columbia"},{code:"FL",name:"Florida"},{code:"GA",name:"Georgia"},{code:"GU",name:"Guam"},{code:"HI",name:"Hawaii"},{code:"ID",name:"Idaho"},{code:"IL",name:"Illinois"},{code:"IN",name:"Indiana"},{code:"IA",name:"Iowa"},{code:"KS",name:"Kansas"},{code:"KY",name:"Kentucky"},{code:"LA",name:"Louisiana"},{code:"ME",name:"Maine"},{code:"MD",name:"Maryland"},{code:"MA",name:"Massachusetts"},{code:"MI",name:"Michigan"},{code:"MN",name:"Minnesota"},{code:"MS",name:"Mississippi"},{code:"MO",name:"Missouri"},{code:"MT",name:"Montana"},{code:"NE",name:"Nebraska"},{code:"NV",name:"Nevada"},{code:"NH",name:"New Hampshire"},{code:"NJ",name:"New Jersey"},{code:"NM",name:"New Mexico"},{code:"NY",name:"New York"},{code:"NC",name:"North Carolina"},{code:"ND",name:"North Dakota"},{code:"MP",name:"Northern Mariana Islands"},{code:"OH",name:"Ohio"},{code:"OK",name:"Oklahoma"},{code:"OR",name:"Oregon"},{code:"PA",name:"Pennsylvania"},{code:"PR",name:"Puerto Rico"},{code:"RI",name:"Rhode Island"},{code:"SC",name:"South Carolina"},{code:"SD",name:"South Dakota"},{code:"TN",name:"Tennessee"},{code:"TX",name:"Texas"},{code:"UM",name:"United States Minor Outlying Islands"},{code:"UT",name:"Utah"},{code:"VT",name:"Vermont"},{code:"VI",name:"Virgin Islands, U.S."},{code:"VA",name:"Virginia"},{code:"WA",name:"Washington"},{code:"WV",name:"West Virginia"},{code:"WI",name:"Wisconsin"},{code:"WY",name:"Wyoming"}],d0=({page:a,draft:d,errors:e,onChange:f,onContinue:g,onBack:h,onClose:i})=>{let j=d4[a],k=a=>e[a],l=(0,c.useRef)(!1);(0,c.useEffect)(()=>{if(!l.current)return;l.current=!1;let b=a8(a).find(a=>e[a]);b&&document.getElementById(d5(b))?.focus()},[e,a]);let m=()=>{l.current=!0,g()},n=(a,c,e={})=>(0,b.jsx)(d1,{field:a,label:c,value:String(d[a]),error:k(a),onChange:b=>f({[a]:b}),...e},a),o=(()=>{switch(a){case"about-you":return[n("firstName","First name",{autoComplete:"given-name"}),n("lastName","Last name",{autoComplete:"family-name"}),n("dateOfBirth","Date of birth",{hint:"MM/DD/YYYY. You must be 18 or older.",placeholder:"MM/DD/YYYY",inputMode:"numeric",format:bb})];case"contact":return[n("email","Email",{type:"email",autoComplete:"email",inputMode:"email"}),(0,b.jsx)(d2,{country:d.phoneCountry,number:d.phoneNumber,error:k("phoneNumber"),onChange:f},"phoneNumber")];case"address":let c,e;return[(0,b.jsx)(dQ,{id:d5("country"),label:"Country",children:()=>(0,b.jsx)(dR,{id:d5("country"),value:"US",options:[{value:"US",label:"United States"}],onChange:()=>{},hasError:!1})},"country"),n("streetLine1","Street address",{autoComplete:"address-line1"}),n("streetLine2","Street address line 2",{optional:!0,autoComplete:"address-line2"}),n("city","City",{autoComplete:"address-level2"}),(c="subdivision",e={options:d_.map(a=>({value:a.code,label:a.name}))},(0,b.jsx)(dQ,{id:d5(c),label:"State or territory",hint:e.hint,error:k(c),children:a=>(0,b.jsx)(dR,{id:d5(c),value:String(d[c]),options:e.options,onChange:a=>f({[c]:a}),placeholder:e.placeholder??"Select",hasError:!!k(c),describedBy:a})},c)),n("postalCode","Postal code",{autoComplete:"postal-code"})];case"identification":return[n("idNumber","Social Security number",{hint:"Encrypted and shared only with WisdomTree.",inputMode:"numeric",secret:!0,format:a=>a.replace(/\D/g,"").slice(0,9),display:d7})];default:return[]}})();return(0,b.jsx)(cO,{showBack:!0,onBack:h,showClose:!0,onClose:i,step:dM(a),icon:j.icon,title:j.title,subtitle:j.subtitle,primaryCta:{label:"Continue",onClick:m},children:(0,b.jsxs)(d8,{noValidate:!0,onSubmit:a=>{a.preventDefault(),m()},children:[o,(0,b.jsx)(d9,{type:"submit",tabIndex:-1,"aria-hidden":"true"})]})})},d1=({field:a,label:d,value:e,error:f,onChange:g,hint:h,optional:i,placeholder:j,type:k="text",inputMode:l="text",autoComplete:m="off",secret:n,format:o,display:p})=>{let[q,r]=(0,c.useState)(!1),s=p?p(e):e;return(0,b.jsx)(dQ,{id:d5(a),label:d,optional:i,hint:h,error:f,children:c=>(0,b.jsx)(dW,{$hasError:!!f,children:(0,b.jsx)(dY,{id:d5(a),type:k,inputMode:l,autoComplete:n?"off":m,placeholder:j,value:n&&!q?d6(s):s,onChange:a=>g(o?o(a.target.value):a.target.value),onFocus:()=>r(!0),onBlur:()=>r(!1),"aria-invalid":!!f,"aria-describedby":c})})})},d2=({country:a,number:c,error:f,onChange:g})=>(0,b.jsx)(dQ,{id:d5("phoneNumber"),label:"Phone number",error:f,children:i=>(0,b.jsxs)(dW,{$hasError:!!f,children:[(0,b.jsxs)(ea,{children:[(0,b.jsx)(eb,{"aria-hidden":"true",children:a}),(0,b.jsx)(h.f,{size:20,strokeWidth:2,"aria-hidden":"true"}),(0,b.jsx)(cL.P,{"aria-label":"Phone country code",value:a,onChange:a=>{let b=d.h.find(({code:b})=>b===a.target.value);b&&g({phoneCountry:b.code})}})]}),(0,b.jsxs)(ec,{children:[(0,b.jsx)(ed,{"aria-hidden":"true",children:`+${(0,e.f)(a)} `}),(0,b.jsx)(dY,{id:d5("phoneNumber"),type:"tel",inputMode:"tel",autoComplete:"tel-national",value:c,onChange:b=>g({phoneNumber:d3({value:b.target.value,number:c,country:a})}),"aria-invalid":!!f,"aria-describedby":i})]})]})}),d3=({value:a,number:b,country:c})=>a.replace(/\D/g,"")===b.replace(/\D/g,"")?a:(0,d.M)(c).input(a),d4={"about-you":{icon:t.f,title:"Tell us about yourself",subtitle:"Enter your name exactly as it appears on your government ID."},contact:{icon:s.f,title:"How can WisdomTree reach you?",subtitle:"WisdomTree requires these to open your account and may use them to contact you about it."},address:{icon:r,title:"What is your home address?",subtitle:"Use the address where you live. PO boxes are not accepted."},identification:{icon:q,title:"What is your Social Security number?",subtitle:"WisdomTree uses this to verify your identity and report your dividends to the IRS."}},d5=a=>`tmmf-kyc-${a}`,d6=a=>a.replace(/\w(?=(?:\W*\w){4})/g,"•"),d7=a=>[a.slice(0,3),a.slice(3,5),a.slice(5,9)].filter(Boolean).join("-"),d8=v.z.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`,d9=v.z.button`
  display: none;
`,ea=v.z.div`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.25rem;

  > svg {
    flex-shrink: 0;
    color: ${(0,aa.p)("--privy-color-icon-muted")};
    pointer-events: none;
  }

  && > select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    appearance: none;
    cursor: pointer;
  }
`,eb=v.z.span`
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,ec=v.z.div`
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
`,ed=v.z.span`
  flex-shrink: 0;
  /* Keeps the trailing space, which separates the calling code from the number. */
  white-space: pre;
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,ee=({name:a,value:c,checked:d,onSelect:e,title:f})=>(0,b.jsxs)(ei,{$state:d?"checked":"unchecked",children:[(0,b.jsx)(ej,{type:"radio",name:a,value:c,checked:d,onChange:e}),(0,b.jsx)(ek,{children:f})]}),ef=v.z.div.attrs({role:"radiogroup"})`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`,eg={checked:v.m`
    border-color: ${(0,aa.p)("--privy-color-border-interactive")};
    background-color: ${(0,aa.p)("--privy-color-info-bg")};
    color: ${(0,aa.p)("--privy-color-foreground-interactive")};
  `,unchecked:v.m`
    border-color: ${(0,aa.p)("--privy-color-border-default")};
    background-color: ${(0,aa.p)("--privy-color-background")};
    color: ${(0,aa.p)("--privy-color-foreground")};
  `},eh={checked:(0,aa.p)("--privy-color-info-bg-hover"),unchecked:(0,aa.p)("--privy-color-background-hover")},ei=v.z.label`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    min-height: 3.5rem;
    padding: 0 1rem;
    border: 1px solid;
    border-radius: ${(0,aa.p)("--privy-border-radius-xs")};
    cursor: pointer;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;
    ${({$state:a})=>eg[a]}
  }

  &:hover {
    background-color: ${({$state:a})=>eh[a]};
  }

  &:has(input:focus-visible) {
    box-shadow: ${(0,aa.p)("--privy-shadow-focus-ring")};
  }
`,ej=v.z.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,ek=v.z.span`
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-align: center;
`,el="Where does your money come from?",em=({sourceOfFunds:a,error:c,onSelect:d,onContinue:e,onBack:f,onClose:g})=>(0,b.jsx)(cO,{showBack:!0,onBack:f,showClose:!0,onClose:g,step:dM("sourceOfFunds"),icon:u.f,title:el,subtitle:"Choose the main source. WisdomTree uses this to meet anti-money laundering rules.",primaryCta:{label:"Continue",onClick:e},children:(0,b.jsxs)(cV,{children:[(0,b.jsx)(ef,{"aria-label":el,children:a7.map(c=>(0,b.jsx)(ee,{name:"tmmf-source-of-funds",value:c.value,checked:a===c.value,onSelect:()=>d(c.value),title:c.label},c.value))}),c?(0,b.jsx)(d$,{role:"alert",children:c}):null]})}),en=({id:a,label:c,hint:d,value:e,onChange:f,suffix:g,decimals:h,error:i,autoFocus:j})=>{let{inputRef:k,displayValue:l,handleChange:m}=eo({value:e,onChange:f,decimals:h});return(0,b.jsx)(dQ,{id:a,label:c,hint:d,error:i,children:c=>(0,b.jsxs)(es,{$hasError:!!i,children:[(0,b.jsx)(dY,{ref:k,id:a,type:"text",inputMode:"decimal",autoComplete:"off",placeholder:"0.00",value:l,onChange:m,autoFocus:j,"aria-invalid":!!i,"aria-describedby":c}),(0,b.jsx)(et,{"aria-hidden":"true",children:g})]})})},eo=({value:a,onChange:b,decimals:d})=>{let e=(0,c.useRef)(null),f=(0,c.useRef)(null),g=ep(a);return(0,c.useLayoutEffect)(()=>{let a=e.current,b=f.current;if(f.current=null,!a||null===b||a.ownerDocument.activeElement!==a)return;let c=er(g,b);a.setSelectionRange(c,c)}),{inputRef:e,displayValue:g,handleChange:a=>{let{value:c,selectionStart:e}=a.target;f.current=eq(c.slice(0,e??c.length)),b((0,cN.s)(c,d))}}},ep=a=>{let[b="",...c]=a.split("."),d=b.replace(/\B(?=(\d{3})+(?!\d))/g,",");return c.length>0?`${d}.${c.join("")}`:d},eq=a=>a.replace(/[^\d.]/g,"").length,er=(a,b)=>{let c=0;for(let d=0;d<a.length;d++){if(c===b)return d;/[\d.]/.test(a.charAt(d))&&c++}return a.length},es=(0,v.z)(dW)`
  gap: 1.5rem;
  padding-right: 0.5rem;
`,et=v.z.span`
  flex-shrink: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,eu=({fee:a,asset:c,estimate:d,onInfo:e})=>{let f=a.value??(null===d?"—":`${ao(d)} ${c}`);return(0,b.jsx)(cf,{label:a.label,value:a.positive?(0,b.jsx)(ev,{children:f}):f,onInfo:e,infoLabel:`About ${a.info.title}`})},ev=v.z.span`
  color: ${(0,aa.p)("--privy-color-success-dark")};
`,ew=({paidTo:a,onInfo:c})=>(0,b.jsxs)(ex,{children:[(0,b.jsx)(ey,{children:a.label}),(0,b.jsx)(ez,{type:"button","aria-label":`About ${a.label}`,onClick:()=>c(a.info),children:(0,b.jsx)(i.f,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})})]}),ex=v.z.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
`,ey=v.z.span`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${(0,aa.p)("--privy-color-foreground-2")};
    text-align: left;
  }
`,ez=v.z.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${(0,aa.p)("--privy-border-radius-full")};
    background: none;
    color: ${(0,aa.p)("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${(0,aa.p)("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${(0,aa.p)("--privy-shadow-focus-ring")};
  }
`,eA=({copy:a,side:c,orderType:d,amount:e,available:f,navUsd:g,tradeTerms:h,minimumAmount:i,onAmountChange:j,onOrderTypeChange:k,onReview:l,onRetryBalance:m,onBack:n,onClose:o})=>{let{infoSheet:p,showInfo:q}=dn();if(p)return p;let{fee:r}=a,s=(({amount:a,available:b,asset:c,minimum:d})=>aJ(a)?null!==d&&aK(a)<aK(d)?`The minimum is ${d} ${c}.`:"ready"===b.status&&aK(a)>aK(b.value)?`You only have ${az(b.value)} ${c} available.`:void 0:void 0)({amount:e,available:f,asset:a.sendAsset,minimum:i}),t="ready"===f.status?az(f.value):"—",u="error"===f.status,v=aF({tradeTerms:h,side:c,orderType:d}),w=aB({side:c,orderType:d,amount:e,navUsd:g,terms:v});return(0,b.jsx)(cO,{showBack:!0,onBack:n,showClose:!0,onClose:o,icon:a.icon,title:a.amount.title,subtitle:a.amount.subtitle,primaryCta:u?{label:"Try again",onClick:m}:{label:a.amount.cta,onClick:l,disabled:!aA({amount:e,available:f,minimum:i})},children:(0,b.jsxs)(cV,{children:[(0,b.jsx)(en,{id:"tmmf-trade-amount",label:"Amount",hint:`Balance: ${t} ${a.sendAsset}`,value:e,onChange:j,suffix:a.sendAsset,decimals:6,error:s,autoFocus:!0}),u?(0,b.jsx)(cM.E,{role:"alert",children:"We could not read your balance. Try again."}):null,(0,b.jsxs)(ce,{children:[r?(0,b.jsx)(eu,{fee:r,asset:a.receiveAsset,estimate:aC({side:c,orderType:d,amount:e,navUsd:g,terms:v}),onInfo:()=>q(r.info)}):null,(0,b.jsx)(cf,{label:"You receive",value:null===w?"—":`${ao(w)} ${a.receiveAsset}`,onInfo:()=>q(a.info.receive)})]}),(0,b.jsxs)(eB,{children:[(0,b.jsxs)(eC,{children:[(0,b.jsx)(eD,{children:a.amount.instantLabel}),(0,b.jsx)(eE,{children:a.amount.instantDescription})]}),(0,b.jsx)(V,{checked:"secondary"===d,onChange:a=>k(a?"secondary":"primary"),"aria-label":a.amount.instantLabel})]}),(0,b.jsx)(ew,{paidTo:a.paidTo,onInfo:q}),(0,b.jsx)(cr,{collapsible:a.collapsibleDisclosures})]})})},eB=v.z.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem 0;
  text-align: left;
`,eC=v.z.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,eD=v.z.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${(0,aa.p)("--privy-color-foreground")};
`,eE=v.z.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${(0,aa.p)("--privy-color-foreground-2")};
`,eF=({copy:a,side:c,orderType:d,amount:e,navUsd:f,tradeTerms:g,navDate:h,onConfirm:i,onBack:j,onClose:k})=>{let{infoSheet:m,showInfo:n}=dn();if(m)return m;let{fee:o}=a,p=ao(e),q=a.info.send,r=aF({tradeTerms:g,side:c,orderType:d}),s=aB({side:c,orderType:d,amount:e,navUsd:f,terms:r});return(0,b.jsx)(cO,{showBack:!0,onBack:j,showClose:!0,onClose:k,icon:l.f,title:a.confirm.title,subtitle:a.confirm.subtitle,primaryCta:{label:a.confirm.cta,onClick:i},children:(0,b.jsxs)(cV,{children:[(0,b.jsxs)(ce,{children:[(0,b.jsx)(cf,{label:a.confirm.sendLabel,value:`${p} ${a.sendAsset}`,onInfo:q?()=>n(q(p)):void 0}),(0,b.jsx)(cf,{label:"NAV per share",value:f?ap(f):"—",onInfo:()=>n(a.info.nav(h))}),o?(0,b.jsx)(eu,{fee:o,asset:a.receiveAsset,estimate:aC({side:c,orderType:d,amount:e,navUsd:f,terms:r}),onInfo:()=>n(o.info)}):null,(0,b.jsx)(cf,{label:"Settles",value:a.confirm.settles,onInfo:()=>n(a.info.settles)}),(0,b.jsx)(cf,{label:"You receive",value:null===s?"—":`${ao(s)} ${a.receiveAsset}`,onInfo:()=>n(a.info.receive)})]}),(0,b.jsx)(cU,{$align:"buy"===c&&"primary"===d?"center":"left",children:a.confirm.disclosure}),a.confirm.showPaidTo?(0,b.jsx)(ew,{paidTo:a.paidTo,onInfo:n}):null,(0,b.jsx)(cr,{confirmButtonLabel:a.confirm.cta,collapsible:a.collapsibleDisclosures})]})})},eG=({copy:a,orderFailed:c,onRetry:d,onClose:e})=>{let f=c?a.error.failed:a.error.notPlaced;return(0,b.jsx)(cO,{showClose:!0,onClose:e,icon:g.f,iconVariant:"error",title:f.title,subtitle:f.subtitle,primaryCta:{label:"Try again",onClick:d},secondaryCta:{label:"Close",onClick:e}})},eH=({copy:a,navUsd:c,amount:d,order:e,heading:f,onBack:g,onDone:h,onClose:i})=>{let j=aL(e,{navUsd:c}),k=j.received??j.expectedDelivery,l=k?ao(k):null;return(0,b.jsx)(cO,{showBack:!!g,onBack:g,showClose:!0,onClose:i,icon:a.icon,title:f?.title??a.pending.title,subtitle:f?.subtitle??a.pending.subtitle,primaryCta:{label:"Done",onClick:h},children:(0,b.jsx)(dx,{items:[{title:a.pending.sentTitle,description:a.pending.sentDescription(d?ao(d):"—"),status:j.sent?"complete":"incomplete"},{title:a.pending.settleTitle,description:a.pending.settleDescription,status:j.settled?"complete":"incomplete"},{title:a.pending.deliveredTitle,description:a.pending.deliveredDescription(l),status:j.delivered?"complete":"incomplete"}]})})},eI=({copy:a})=>(0,b.jsx)(cO,{showClose:!1,icon:(0,b.jsx)(b8,{}),iconVariant:"logo",title:a.submitting.title,subtitle:a.submitting.subtitle}),eJ=({copy:a,amount:c,order:d,apy:e,available:f,onViewBalance:g,onDone:h})=>{var i;let j,{infoSheet:l,showInfo:m}=dn();if(l)return l;let{received:n}=aL(d),o=n?ao(n):null;return(0,b.jsx)(cO,{showClose:!0,onClose:h,icon:k,iconVariant:"success",title:a.success.title,subtitle:a.success.subtitle({sent:ao(c),received:o}),primaryCta:g?{label:"View balance",onClick:g}:{label:"Done",onClick:h},secondaryCta:g?{label:"Done",onClick:h}:void 0,children:(0,b.jsxs)(cV,{children:[(0,b.jsxs)(ce,{children:[(0,b.jsx)(cf,{label:a.success.sentLabel,value:`${ao(c)} ${a.sendAsset}`}),(0,b.jsx)(cf,{label:a.success.receivedLabel,value:o?`${o} ${a.receiveAsset}`:"—"}),"apy"===a.success.lastRow?(0,b.jsx)(cf,{label:"Current APY",value:e??"—",onInfo:()=>m(a.info.apy)}):(0,b.jsx)(cf,{label:"Remaining balance",value:"ready"===f.status?`${ao((i=f.value,j=aK(i)-aK(c),(0,ad.f)(j>0n?j:0n,18)))} ${a.sendAsset}`:"—"})]}),(0,b.jsx)(cr,{collapsible:a.collapsibleDisclosures})]})})},eK=()=>{},eL=0,eM=a=>ax(a?.seven_day_effective_yield),eN=({state:a,target:c,signUpProgress:d,trade:e,balance:f,fundDetails:g,kycDraft:h,kycContact:i,canContactSupport:j,appName:k,onClose:l})=>aW(a)?(0,b.jsx)(eP,{state:a,fund:c.fund,trade:e,fundDetails:g,onBackToBalance:f?a2:void 0,onClose:l}):eR(a)?(0,b.jsx)(eQ,{state:a,fund:c.fund,balance:f??{status:"loading"},fundDetails:g,onBackToBalance:f?a2:void 0,onClose:l}):(0,b.jsx)(eO,{state:a,signUpProgress:d,fundDetails:g,kycDraft:h,kycContact:i,canContactSupport:j,appName:k,onClose:l}),eO=({state:a,signUpProgress:c,fundDetails:e,kycDraft:f,kycContact:g,canContactSupport:h,appName:i,onClose:j})=>{switch(a.step){case"sign-up-intro":return(0,b.jsx)(dH,{apy:eM(e),sevenDayApy:ax(e?.seven_day_yield),onContinue:be,onClose:j});case"sign-up-requirements":return(0,b.jsx)(dO,{onContinue:()=>bk(g),onBack:bf,onClose:j});case"sign-up-form":return f?(0,b.jsx)(d0,{page:a.page,draft:f,errors:a.errors,onChange:bl,onContinue:()=>((a=new Date)=>{let{state:b,kycDraft:c}=al();if("sign-up-form"!==b.step||!c)return;let e=(({page:a,draft:b,now:c})=>{let e={},f=(a,c)=>{""===String(b[a]).trim()&&(e[a]=c)};for(let g of a8(a))switch(g){case"firstName":f(g,"Enter your first name.");break;case"lastName":f(g,"Enter your last name.");break;case"dateOfBirth":{let a=ba(b.dateOfBirth);a?bc(a,18,c)||(e[g]="You must be 18 or older."):e[g]="Enter your date of birth as MM/DD/YYYY.";break}case"email":a9.test(b.email.trim())||(e[g]="Enter a valid email address.");break;case"phoneNumber":(0,d.C)(b.phoneNumber,b.phoneCountry)||(e[g]="Enter a valid phone number.");break;case"streetLine1":b.streetLine1.trim().length<4&&(e[g]="Enter your street address.");break;case"city":f(g,"Enter your city.");break;case"subdivision":f(g,"Choose your state or territory.");break;case"postalCode":f(g,"Enter your postal code.");break;case"idNumber":9!==b.idNumber.length&&(e[g]="Enter all 9 digits.")}return e})({page:b.page,draft:c,now:a});if(Object.keys(e).length>0)return void ak({state:{...b,errors:e}});let f=bd[bd.indexOf(b.page)+1];ak({state:f?{...b,page:f,errors:{}}:{step:"sign-up-source-of-funds",error:null}})})(),onBack:bf,onClose:j}):(0,b.jsx)(dO,{onContinue:()=>bk(g),onBack:bf,onClose:j});case"sign-up-source-of-funds":return(0,b.jsx)(em,{sourceOfFunds:f?.sourceOfFunds??null,error:a.error,onSelect:bm,onContinue:()=>((a=new Date)=>{let b=(()=>{let{state:a,kycDraft:b}=al();return"sign-up-source-of-funds"===a.step&&b?b.sourceOfFunds?(a=>{var b,c;let e,f=ba(a.dateOfBirth);if(!f||!a.sourceOfFunds)throw Error("The KYC draft is incomplete");let g=a.streetLine2.trim();return{first_name:a.firstName.trim(),last_name:a.lastName.trim(),email:a.email.trim(),phone:(b=a.phoneNumber,c=a.phoneCountry,e=b.trim(),(0,d.y)(e.startsWith("+")?e:(0,d.A)(e,c))),date_of_birth:[String(f.getFullYear()),String(f.getMonth()+1).padStart(2,"0"),String(f.getDate()).padStart(2,"0")].join("-"),residential_address:{street_line_1:a.streetLine1.trim(),...g?{street_line_2:g}:{},city:a.city.trim(),subdivision:a.subdivision,postal_code:a.postalCode.trim(),country:"USA"},identifying_information:[{type:"ssn",issuing_country:"USA",number:a.idNumber}],source_of_funds:a.sourceOfFunds}})(b):(ak({state:{...a,error:"Choose where your money comes from."}}),null):null})();b&&bq(b,a)})(),onBack:bf,onClose:j});case"sign-up-in-review":return(0,b.jsx)(dG,{appName:i,progress:c,onDone:j});case"sign-up-approved":return(0,b.jsx)(ds,{apy:eM(e),onBuy:()=>aN("buy"),onClose:j});case"sign-up-not-approved":return(0,b.jsx)(dJ,{reasons:a.reasons,onContactSupport:h?br:void 0,onClose:j});case"sign-up-action-required":return(0,b.jsx)(dr,{onContactSupport:h?br:void 0,onClose:j});case"sign-up-loading":return(0,b.jsx)(dP,{reason:"loading",onClose:j});case"sign-up-submitting":return(0,b.jsx)(dP,{reason:"submitting",onClose:j});case"sign-up-error":return(0,b.jsx)(dt,{failed:a.retry,error:a.error,onRetry:bp,onEditDetails:"submit"===a.retry?bn:void 0,onContactSupport:h?br:void 0,onClose:j});default:return null}},eP=({state:a,fund:c,trade:e,fundDetails:f,onBackToBalance:g,onClose:h})=>{let i=bN({side:a.side,orderType:a.orderType,fund:c,fundDetails:f,order:"order"in a?a.order:null});switch(a.step){case"trade-amount":return(0,b.jsx)(eA,{copy:i,side:a.side,orderType:a.orderType,amount:a.amount,available:e.available,navUsd:f?.nav_usd??null,tradeTerms:f?.trade_terms??null,minimumAmount:ay({side:a.side,fundDetails:f}),onAmountChange:aR,onOrderTypeChange:aO,onReview:aS,onRetryBalance:aQ,onBack:g??h,onClose:h});case"trade-confirm":return(0,b.jsx)(eF,{copy:i,side:a.side,orderType:a.orderType,amount:a.amount,navUsd:f?.nav_usd??null,tradeTerms:f?.trade_terms??null,navDate:f?.nav_date??null,onConfirm:()=>{(async()=>{let a,{state:b,api:c,flowId:e}=al();if("trade-confirm"!==b.step)return;let f={side:b.side,orderType:b.orderType,amount:b.amount};ak({state:{...f,step:"trade-submitting"}},e);try{a=await c.placeOrder(f)}catch(a){return void(aY(e)&&ak({state:{...f,step:"trade-error",error:a$(a)}},e))}aY(e)&&(ak({placedOrders:{...al().placedOrders,[f.side]:a},state:{...f,step:"trade-pending",order:a}},e),await (async(a,b)=>{let{api:c,controller:e,flowId:f}=al();await (0,d.p)({operation:()=>c.getOrder(a.id,e.signal),until:a=>(aX(a,f),"pending"!==a.status||"primary"===b&&aL(a).sent),interval:5e3,attempts:720,signal:e.signal})})(a,f.orderType))})()},onBack:aU,onClose:h});case"trade-submitting":return(0,b.jsx)(eI,{copy:i});case"trade-pending":return(0,b.jsx)(eH,{copy:i,navUsd:f?.nav_usd??null,amount:a.amount,order:a.order,onDone:h,onClose:h});case"trade-success":return(0,b.jsx)(eJ,{copy:i,amount:a.amount,order:a.order,apy:eM(f),available:e.available,onViewBalance:a_,onDone:h});case"trade-error":return(0,b.jsx)(eG,{copy:i,orderFailed:a.error instanceof aM&&"failed"===a.error.order.status,onRetry:aT,onClose:h});default:return null}},eQ=({state:a,fund:c,balance:e,fundDetails:f,onBackToBalance:g,onClose:h})=>{switch(a.step){case"balance":return(0,b.jsx)(cX,{balance:e,fund:c,sevenDayYield:f?.seven_day_yield??null,onBuy:()=>aN("buy"),onSell:()=>aN("sell"),onShowDividends:a1,onCheckStatus:a=>{(async a=>{ak({state:{step:"order-status",order:a}},al().flowId),await (async(a,{fresh:b=!1}={})=>{let{api:c,controller:e,flowId:f}=al();await (0,d.p)({operation:()=>c.getOrder(a.id,e.signal),until:b=>{let c=aj.getState();return c?.flowId!==f||"order-status"!==c.state.step||c.state.order.id!==a.id||(ak({state:{step:"order-status",order:b}},f),"pending"!==b.status)},delay:b?5e3:void 0,interval:5e3,attempts:720,signal:e.signal})})(a)})(a)},onRetry:()=>{a0()},onClose:h});case"balance-dividends":return(0,b.jsx)(dc,{position:"ready"===e.status?e.value:null,fund:c,sevenDayYield:f?.seven_day_yield??null,payouts:[],onDone:a2,onBack:a2,onClose:h});case"order-status":{let{order:e}=a,i=b7(e,c),j=e.requested.amount;return"succeeded"===e.status?(0,b.jsx)(eJ,{copy:i,amount:j,order:e,apy:eM(f),available:{status:"loading"},onViewBalance:g,onDone:g??h}):"rejected"===e.status||"failed"===e.status?(0,b.jsx)(eG,{copy:i,orderFailed:"failed"===e.status,onRetry:()=>aN("tmmf_deposit"===e.type?"buy":"sell"),onClose:h}):(0,b.jsx)(eH,{copy:i,navUsd:f?.nav_usd??null,amount:j,order:e,heading:{title:i.status.title,subtitle:i.status.subtitle((0,d.z)({unixSeconds:Date.parse(e.created_at)/1e3}))},onBack:g,onDone:g??h,onClose:h})}default:return null}},eR=a=>"balance"===a.step||"balance-dividends"===a.step||"order-status"===a.step;a.s(["default",0,{component:()=>{var a;let{onUserCloseViaDialogOrKeybindRef:d}=(0,f.b)(),e=aj(),g=(0,f.u)(),{user:h}=(0,f.a)(),i=e?.close,j=(0,c.useRef)(e?.flowId);j.current=e?.flowId;let k=!(e&&("trade-submitting"===(a=e.state).step||"sign-up-submitting"===a.step)),l=(0,c.useRef)(null),m=(0,c.useCallback)(a=>{l.current=a},[]);(0,c.useEffect)(()=>{d.current=i?k?()=>l.current?l.current():i?.():eK:null},[d,i,k]),(0,c.useEffect)(()=>(eL+=1,()=>{eL-=1;let a=j.current;setTimeout(()=>{let b=aj.getState();0===eL&&b&&b.flowId===a&&b.close()},0)}),[]);let n=e?.state.step,o="sign-up-form"===e?.state.step?e.state.page:null;(0,c.useEffect)(()=>{let a=document.getElementById("privy-modal-content");a&&(a.scrollTop=0)},[e?.flowId,n,o]);let p=e?.flowId,q="sign-up-in-review"===e?.state.step;return(0,c.useEffect)(()=>{if(!q)return;let a=new AbortController;return(async a=>{let{kyc:b,flowId:c,target:d}=al();if(b)for(let e=0;e<180;e++){let e;if(await bz(a),a.aborted||!bx(c,"sign-up-in-review"))return;try{e=bs(await b.getStatus({environment:bv(d)}))}catch(a){console.error("[tMMF] Unable to read the KYC status",a);continue}if(a.aborted||!bx(c,"sign-up-in-review"))return;if("pending"===e.status||"not_started"===e.status)continue;let f=bt(e);if(f)return void ak({state:f,signUpStatus:bu(e)},c)}})(a.signal),()=>a.abort()},[p,q]),e?e.fundLoading||"trade-amount"===e.state.step&&"loading"===e.trade.available.status?(0,b.jsx)(dp,{onClose:e.close}):(0,b.jsx)(dm.Provider,{value:m,children:(0,b.jsx)(eN,{state:e.state,target:e.target,signUpProgress:e.signUpProgress,trade:e.trade,balance:e.balance,fundDetails:e.fundDetails,kycDraft:e.kycDraft,kycContact:{email:h?.email?.address??h?.google?.email??h?.apple?.email,phone:h?.phone?.number},canContactSupport:null!==e.onContactSupport,appName:g.name,onClose:e.close})}):null}}],287550)}]);