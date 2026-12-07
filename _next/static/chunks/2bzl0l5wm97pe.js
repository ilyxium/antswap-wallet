(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,722678,a=>{var b=a.i(271645),c=a.i(914189),d=a.i(835696),e=a.i(255743),f=a.i(294316),g=a.i(601893),h=a.i(942803),i=a.i(813581),j=a.i(700020);let k=(0,b.createContext)(null);function l(){let a=(0,b.useContext)(k);if(null===a){let a=Error("You used a <Label /> component, but it is not inside a relevant parent.");throw Error.captureStackTrace&&Error.captureStackTrace(a,l),a}return a}function m(a){var c,d,e;let f=null!=(d=null==(c=(0,b.useContext)(k))?void 0:c.value)?d:void 0;return(null!=(e=null==a?void 0:a.length)?e:0)>0?[f,...a].filter(Boolean).join(" "):f}k.displayName="LabelContext";let n=Object.assign((0,j.t)(function(a,k){var m;let n=(0,b.useId)(),o=l(),p=(0,h.f)(),q=(0,g.f)(),{id:r=`headlessui-label-${n}`,htmlFor:s=null!=p?p:null==(m=o.props)?void 0:m.htmlFor,passive:t=!1,...u}=a,v=(0,f.V)(k);(0,d.f)(()=>o.register(r),[r,o.register]);let w=(0,c.f)(a=>{let b=a.currentTarget;if(!(a.target!==a.currentTarget&&i.W(a.target))&&(i.M(b)&&a.preventDefault(),o.props&&"onClick"in o.props&&"function"==typeof o.props.onClick&&o.props.onClick(a),i.M(b))){let a=document.getElementById(b.htmlFor);if(a){let b=a.getAttribute("disabled");if("true"===b||""===b)return;let c=a.getAttribute("aria-disabled");if("true"===c||""===c)return;(i.k(a)&&("file"===a.type||"radio"===a.type||"checkbox"===a.type)||"radio"===a.role||"checkbox"===a.role||"switch"===a.role)&&a.click(),a.focus({preventScroll:!0})}}}),x=(0,e.f)({...o.slot,disabled:q||!1}),y={ref:v,...o.props,id:r,htmlFor:s,onClick:w};return t&&("onClick"in y&&(delete y.htmlFor,delete y.onClick),"onClick"in u&&delete u.onClick),(0,j.n)()({ourProps:y,theirProps:u,slot:x,defaultTag:s?"label":"div",name:o.name||"Label"})}),{});a.s(["I",0,m,"Q",0,n,"e",0,l,"m",0,function({inherit:a=!1}={}){let d=m(),[e,f]=(0,b.useState)([]),g=a?[d,...e].filter(Boolean):e;return[g.length>0?g.join(" "):void 0,(0,b.useMemo)(()=>function(a){let d=(0,c.f)(a=>(f(b=>[...b,a]),()=>f(b=>{let c=b.slice(),d=c.indexOf(a);return -1!==d&&c.splice(d,1),c}))),e=(0,b.useMemo)(()=>({register:d,slot:a.slot,name:a.name,props:a.props,value:a.value}),[d,a.slot,a.name,a.props,a.value]);return b.default.createElement(k.Provider,{value:e},a.children)},[f])]}])},144279,942803,a=>{var b=a.i(271645);a.s(["f",0,function(a,c){return(0,b.useMemo)(()=>{var b;if(a.type)return a.type;let d=null!=(b=a.as)?b:"button";if("string"==typeof d&&"button"===d.toLowerCase()||(null==c?void 0:c.tagName)==="BUTTON"&&!c.hasAttribute("type"))return"button"},[a.type,a.as,c])}],144279);let c=(0,b.createContext)(void 0);a.s(["f",0,function(){return(0,b.useContext)(c)}],942803)},233538,a=>{var b=a.i(813581);a.s(["f",0,function(a){let c=a.parentElement,d=null;for(;c&&!b.J(c);)b.D(c)&&(d=c),c=c.parentElement;let e=(null==c?void 0:c.getAttribute("disabled"))==="";return!(e&&function(a){if(!a)return!1;let c=a.previousElementSibling;for(;null!==c;){if(b.D(c))return!1;c=c.previousElementSibling}return!0}(d))&&e}])},290382,a=>{var b=a.i(997053);let c=b.z.span`
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem; /* 150% */

  color: var(--privy-color-error);
`;a.s(["E",0,c])},681401,a=>{var b=a.i(997053);let c=b.q`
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
`;a.s(["L",0,d,"s",0,c])},524086,a=>{var b=a.i(843476),c=a.i(81039);a.s(["P",0,({value:a,onChange:d,"aria-label":e})=>(0,b.jsx)("select",{value:a,onChange:d,"aria-label":e,children:c.h.map(a=>(0,b.jsxs)("option",{value:a.code,children:[a.code," +",a.callCode]},a.code))})])},6992,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(94300),f=a.i(615146),g=a.i(400212),h=a.i(527042);let i=d.z.div`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},556568,a=>{a.s(["s",0,(a,b)=>{let[c="",...d]=a.replace(/[^\d.]/g,"").split("."),e=c.replace(/^0+(?=\d)/,"");return 0===d.length||0===b?e:`${e||"0"}.${d.join("").slice(0,b)}`}])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},664659,a=>{let b=(0,a.i(475254).f)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);a.s(["f",0,b],664659)},655900,a=>{let b=(0,a.i(475254).f)("chevron-up",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);a.s(["f",0,b],655900)},361653,a=>{let b=(0,a.i(475254).f)("circle-alert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);a.s(["f",0,b])},798031,a=>{let b=(0,a.i(475254).f)("circle-x",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);a.s(["f",0,b])},626912,a=>{let b=(0,a.i(475254).f)("file-check",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m9 15 2 2 4-4",key:"1grp1n"}]]);a.s(["f",0,b],626912)},263488,a=>{let b=(0,a.i(475254).f)("mail",[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]);a.s(["f",0,b],263488)},284614,503269,214520,694421,140721,a=>{let b=(0,a.i(475254).f)("user",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);a.s(["f",0,b],284614);var c=a.i(271645),d=a.i(174080),e=a.i(914189);a.s(["f",0,function(a,b,f){let[g,h]=(0,c.useState)(f),i=void 0!==a,j=(0,c.useRef)(i),k=(0,c.useRef)(!1),l=(0,c.useRef)(!1);return!i||j.current||k.current?i||!j.current||l.current||(l.current=!0,j.current=i,console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")):(k.current=!0,j.current=i,console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")),[i?a:g,(0,e.f)(a=>(i||(0,d.flushSync)(()=>h(a)),null==b?void 0:b(a)))]}],503269),a.s(["f",0,function(a){let[b]=(0,c.useState)(a);return b}],214520);var f=a.i(746725);function g(a={},b=null,d=[]){for(let[e,f]of Object.entries(a))!function a(b,d,e){if(Array.isArray(e))for(let[c,f]of e.entries())a(b,h(d,c.toString()),f);else e instanceof Date?b.push([d,e.toISOString()]):"boolean"==typeof e?b.push([d,e?"1":"0"]):"string"==typeof e?b.push([d,e]):"number"==typeof e?b.push([d,`${e}`]):null==e?b.push([d,""]):function(a){if("[object Object]"!==Object.prototype.toString.call(a))return!1;let b=Object.getPrototypeOf(a);return null===b||null===Object.getPrototypeOf(b)}(e)&&!(0,c.isValidElement)(e)&&g(e,d,b)}(d,h(b,e),f);return d}function h(a,b){return a?a+"["+b+"]":b}a.s(["U",0,g,"o",0,function(a){var b,c;let d=null!=(b=null==a?void 0:a.form)?b:a.closest("form");if(d){for(let b of d.elements)if(b!==a&&("INPUT"===b.tagName&&"submit"===b.type||"BUTTON"===b.tagName&&"submit"===b.type||"INPUT"===b.nodeName&&"image"===b.type))return void b.click();null==(c=d.requestSubmit)||c.call(d)}}],694421);var i=a.i(700020),j=a.i(2788);let k=(0,c.createContext)(null);function l({children:a}){let b=(0,c.useContext)(k);if(!b)return c.default.createElement(c.default.Fragment,null,a);let{target:e}=b;return e?(0,d.createPortal)(c.default.createElement(c.default.Fragment,null,a),e):null}function m({setForm:a,formId:b}){return(0,c.useEffect)(()=>{if(b){let c=document.getElementById(b);c&&a(c)}},[a,b]),b?null:c.default.createElement(j.g,{features:j.X.Hidden,as:"input",type:"hidden",hidden:!0,readOnly:!0,ref:b=>{if(!b)return;let c=b.closest("form");c&&a(c)}})}a.s(["f",0,function({data:a,form:b,disabled:d,onReset:e,overrides:h}){let[k,n]=(0,c.useState)(null),o=(0,f.f)();return(0,c.useEffect)(()=>{if(e&&k)return o.addEventListener(k,"reset",e)},[k,b,e]),c.default.createElement(l,null,c.default.createElement(m,{setForm:n,formId:b}),g(a).map(([a,e])=>c.default.createElement(j.g,{features:j.X.Hidden,...(0,i.x)({key:a,as:"input",type:"hidden",hidden:!0,readOnly:!0,form:b,disabled:d,name:a,value:e,...h})})))}],140721)},252754,a=>{let b=(0,a.i(475254).f)("wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);a.s(["f",0,b],252754)},783222,433336,394487,a=>{let b,c=a=>{var b;if("object"==typeof a&&null!=a&&"window"in a&&a.window===a)return a.document;return null!==(b=a)&&"object"==typeof b&&"nodeType"in b&&"number"==typeof b.nodeType&&9===a.nodeType?a:a?.ownerDocument??("u">typeof document?document:void 0)},d=a=>{let b=c(a);return b?.defaultView??("u">typeof window?window:void 0)};function e(a,b){return!!b&&!!a&&a.contains(b)}function f(a){return a.target}"u">typeof Element&&Element.prototype;let g=["input:not([disabled]):not([type=hidden])","select:not([disabled])","textarea:not([disabled])","button:not([disabled])","a[href]","area[href]","summary","iframe","object","embed","audio[controls]","video[controls]",'[contenteditable]:not([contenteditable^="false"])',"permission"];g.join(":not([hidden]),"),g.push('[tabindex]:not([tabindex="-1"]):not([disabled])'),g.join(':not([hidden]):not([tabindex="-1"]),');var h=a.i(271645);let i="u">typeof document?h.default.useLayoutEffect:()=>{};function j(a){return a.nativeEvent=a,a.isDefaultPrevented=()=>a.defaultPrevented,a.isPropagationStopped=()=>a.cancelBubble,a.persist=()=>{},a}function k(a){let b=(0,h.useRef)({isFocused:!1,observer:null});return i(()=>{let a=b.current;return()=>{a.observer&&(a.observer.disconnect(),a.observer=null)}},[]),(0,h.useCallback)(c=>{let d=f(c);(d instanceof HTMLButtonElement||d instanceof HTMLInputElement||d instanceof HTMLTextAreaElement||d instanceof HTMLSelectElement)&&(b.current.isFocused=!0,d.addEventListener("focusout",c=>{if(b.current.isFocused=!1,d.disabled){let b=j(c);a?.(b)}b.current.observer&&(b.current.observer.disconnect(),b.current.observer=null)},{once:!0}),b.current.observer=new MutationObserver(()=>{if(b.current.isFocused&&d.disabled){b.current.observer?.disconnect();let a=d===((a=document)=>a.activeElement)()?null:((a=document)=>a.activeElement)();d.dispatchEvent(new FocusEvent("blur",{relatedTarget:a})),d.dispatchEvent(new FocusEvent("focusout",{bubbles:!0,relatedTarget:a}))}}),b.current.observer.observe(d,{attributes:!0,attributeFilter:["disabled"]}))},[a])}function l(a){if("u"<typeof window||null==window.navigator)return!1;let b=window.navigator.userAgentData?.brands;return Array.isArray(b)&&b.some(b=>a.test(b.brand))||a.test(window.navigator.userAgent)}function m(a){return"u">typeof window&&null!=window.navigator&&a.test(window.navigator.userAgentData?.platform||window.navigator.platform)}function n(a){let b=null;return()=>(null==b&&(b=a()),b)}let o=n(function(){return m(/^Mac/i)}),p=n(function(){return m(/^iPhone/i)}),q=n(function(){return m(/^iPad/i)||o()&&navigator.maxTouchPoints>1}),r=n(function(){return p()||q()});n(function(){return o()||r()});let s=n(function(){return l(/AppleWebKit/i)&&(r()||!t())});n(function(){return s()&&!t()&&!v()});let t=n(function(){return l(/Chrome|CriOS|CrMo/i)}),u=n(function(){return l(/Android/i)}),v=n(function(){return l(/(Firefox|FxiOS)/i)});function w(a,b,c=!0){let{metaKey:d,ctrlKey:e,altKey:f,shiftKey:g}=b,h=s()&&o()&&!q()&&1?new KeyboardEvent("keydown",{keyIdentifier:"Enter",metaKey:d,ctrlKey:e,altKey:f,shiftKey:g}):new MouseEvent("click",{metaKey:d,ctrlKey:e,altKey:f,shiftKey:g,detail:1,bubbles:!0,cancelable:!0});w.isOpening=c,a.focus({preventScroll:!0}),a.dispatchEvent(h),w.isOpening=!1}w.isOpening=!1;let x={prefix:String(Math.round(1e10*Math.random())),current:0};h.default.createContext(x),h.default.createContext(!1),"u">typeof window&&window.document&&window.document.createElement,new WeakMap;h.default.useId;let y=null,z=new Set,A=new Map,B=!1,C=!1,D={Tab:!0,Escape:!0};function E(a,b){for(let c of z)c(a,b)}function F(a){B=!0,w.isOpening||a.metaKey||!o()&&a.altKey||a.ctrlKey||"Control"===a.key||"Shift"===a.key||"Meta"===a.key||(y="keyboard",E("keyboard",a))}function G(a){y="pointer","pointerType"in a&&a.pointerType,("mousedown"===a.type||"pointerdown"===a.type)&&(B=!0,E("pointer",a))}function H(a){w.isOpening||(""!==a.pointerType||!a.isTrusted)&&(u()&&a.pointerType?"click"!==a.type||1!==a.buttons:0!==a.detail||a.pointerType)||(B=!0,y="virtual")}function I(a){let b=f(a),e=d(b),g=c(b);if(b===e){C=!0;return}b!==g&&a.isTrusted&&(B||C||(y="virtual",E("virtual",a)),B=!1,C=!1)}function J(){B=!1,C=!0}function K(a){let b=((a=document)=>a.activeElement)(c(f(a)));queueMicrotask(()=>{var d;((a=document)=>a.activeElement)(c(f(a)))!==b&&(y=d="keyboard",E(d,null))})}function L(a){if("u"<typeof window||"u"<typeof document)return;let b=d(a),e=c(a);if(A.get(b))return;let f=b.HTMLElement.prototype.focus;Reflect.defineProperty(b.HTMLElement.prototype,"focus",{configurable:!0,writable:!0,value:function(){B=!0,f.apply(this,arguments)}}),e.addEventListener("keydown",F,!0),e.addEventListener("keyup",F,!0),e.addEventListener("click",H,!0),e.addEventListener("invalid",K,!0),b.addEventListener("focus",I,!0),b.addEventListener("blur",J,!1),"u">typeof PointerEvent&&(e.addEventListener("pointerdown",G,!0),e.addEventListener("pointermove",G,!0),e.addEventListener("pointerup",G,!0)),b.addEventListener("beforeunload",()=>{M(a)},{once:!0}),A.set(b,{focus:f})}let M=(a,b)=>{let e=d(a),f=c(a);b&&f.removeEventListener("DOMContentLoaded",b),A.has(e)&&(Reflect.defineProperty(e.HTMLElement.prototype,"focus",{configurable:!0,writable:!0,value:A.get(e).focus}),f.removeEventListener("keydown",F,!0),f.removeEventListener("keyup",F,!0),f.removeEventListener("click",H,!0),f.removeEventListener("invalid",K,!0),e.removeEventListener("focus",I,!0),e.removeEventListener("blur",J,!1),"u">typeof PointerEvent&&(f.removeEventListener("pointerdown",G,!0),f.removeEventListener("pointermove",G,!0),f.removeEventListener("pointerup",G,!0)),A.delete(e))};function N(){return"pointer"!==y}"u">typeof document&&("loading"!==(b=c(void 0)).readyState?L(void 0):b.addEventListener("DOMContentLoaded",()=>{L(void 0)}));let O=new Set(["checkbox","radio","range","color","file","image","button","submit","reset"]);function P(){let a=(0,h.useRef)(new Map),b=(0,h.useCallback)((b,c,d,e)=>{let f=e?.once?(...b)=>{a.current.delete(d),d(...b)}:d;a.current.set(d,{type:c,eventTarget:b,fn:f,options:e}),b.addEventListener(c,f,e)},[]),c=(0,h.useCallback)((b,c,d,e)=>{let f=a.current.get(d)?.fn||d;b.removeEventListener(c,f,e),a.current.delete(d)},[]),d=(0,h.useCallback)(()=>{a.current.forEach((a,b)=>{c(a.eventTarget,a.type,b,a.options)})},[c]);return(0,h.useEffect)(()=>d,[d]),{addGlobalListener:b,removeGlobalListener:c,removeAllGlobalListeners:d}}a.s(["f",0,function(a={}){var b;let{autoFocus:g=!1,isTextInput:i,within:l}=a,m=(0,h.useRef)({isFocused:!1,isFocusVisible:g||N()}),[n,o]=(0,h.useState)(!1),[p,q]=(0,h.useState)(()=>m.current.isFocused&&m.current.isFocusVisible),r=(0,h.useCallback)(()=>q(m.current.isFocused&&m.current.isFocusVisible),[]),s=(0,h.useCallback)(a=>{m.current.isFocused=a,m.current.isFocusVisible=N(),o(a),r()},[r]);b={enabled:n,isTextInput:i},L(),(0,h.useEffect)(()=>{if(b?.enabled===!1)return;let a=(a,e)=>{var g;let h,i,j,k,l,n,o,p;g=!!b?.isTextInput,i=c(h=e?f(e):void 0),k=void 0!==(j=d(h))?j.HTMLInputElement:HTMLInputElement,l=void 0!==j?j.HTMLTextAreaElement:HTMLTextAreaElement,n=void 0!==j?j.HTMLElement:HTMLElement,o=void 0!==j?j.KeyboardEvent:KeyboardEvent,p=((a=document)=>a.activeElement)(i),(g=g||p instanceof k&&!O.has(p.type)||p instanceof l||p instanceof n&&p.isContentEditable)&&"keyboard"===a&&e instanceof o&&!D[e.key]||(a=>{m.current.isFocusVisible=a,r()})(N())};return z.add(a),()=>{z.delete(a)}},[i,n]);let{focusProps:t}=function(a){let{isDisabled:b,onFocus:d,onBlur:e,onFocusChange:g}=a,i=(0,h.useCallback)(a=>{if(f(a)===a.currentTarget)return e&&e(a),g&&g(!1),!0},[e,g]),j=k(i),l=(0,h.useCallback)(a=>{let b=f(a),e=c(b),h=e?((a=document)=>a.activeElement)(e):((a=document)=>a.activeElement)();b===a.currentTarget&&b===h&&(d&&d(a),g&&g(!0),j(a))},[g,d,j]);return{focusProps:{onFocus:!b&&(d||g||e)?l:void 0,onBlur:!b&&(e||g)?i:void 0}}}({isDisabled:l,onFocusChange:s}),{focusWithinProps:u}=function(a){let{isDisabled:b,onBlurWithin:d,onFocusWithin:g,onFocusWithinChange:i}=a,l=(0,h.useRef)({isFocusWithin:!1}),{addGlobalListener:m,removeAllGlobalListeners:n}=P(),o=(0,h.useCallback)(a=>{e(a.currentTarget,f(a))&&l.current.isFocusWithin&&!e(a.currentTarget,a.relatedTarget)&&(l.current.isFocusWithin=!1,n(),d&&d(a),i&&i(!1))},[d,i,l,n]),p=k(o),q=(0,h.useCallback)(a=>{if(!e(a.currentTarget,f(a)))return;let b=f(a),d=c(b),h=((a=document)=>a.activeElement)(d);if(!l.current.isFocusWithin&&h===b){g&&g(a),i&&i(!0),l.current.isFocusWithin=!0,p(a);let b=a.currentTarget;m(d,"focus",a=>{let c=f(a);if(l.current.isFocusWithin&&!e(b,c)){let a=new d.defaultView.FocusEvent("blur",{relatedTarget:c});Object.defineProperty(a,"target",{value:b}),Object.defineProperty(a,"currentTarget",{value:b}),o(j(a))}},{capture:!0})}},[g,i,p,m,o]);return b?{focusWithinProps:{onFocus:void 0,onBlur:void 0}}:{focusWithinProps:{onFocus:q,onBlur:o}}}({isDisabled:!l,onFocusWithinChange:s});return{isFocused:n,isFocusVisible:p,focusProps:l?u:t}}],783222);let Q=!1,R=null,S=0;function T(a){"touch"===a.pointerType&&(Q=!0,null!=R&&clearTimeout(R),R=setTimeout(()=>{Q=!1,R=null},500))}function U(){let a=c(null);if(void 0!==a)return 0===S&&"u">typeof PointerEvent&&a.addEventListener("pointerup",T),S++,()=>{!(--S>0)&&"u">typeof PointerEvent&&a.removeEventListener("pointerup",T)}}a.s(["f",0,function(a){let{onHoverStart:b,onHoverChange:d,onHoverEnd:g,isDisabled:i}=a,[j,k]=(0,h.useState)(!1),l=(0,h.useRef)({isHovered:!1,ignoreEmulatedMouseEvents:!1,pointerType:"",target:null}).current;(0,h.useEffect)(U,[]);let{addGlobalListener:m,removeAllGlobalListeners:n}=P(),{hoverProps:o,triggerHoverEnd:p}=(0,h.useMemo)(()=>{let a=(a,b)=>{let c=l.target;"touch"!==b&&l.isHovered&&c&&(l.pointerType="",l.target=null,l.isHovered=!1,n(),g&&g({type:"hoverend",target:c,pointerType:b}),d&&d(!1),k(!1))},h={};return"u">typeof PointerEvent&&(h.onPointerEnter=g=>{Q&&"mouse"===g.pointerType||((g,h)=>{if(i||"touch"===h||l.isHovered||!e(g.currentTarget,f(g)))return;l.pointerType=h,l.isHovered=!0;let j=g.currentTarget;l.target=j,m(c(f(g)),"pointerover",b=>{l.isHovered&&l.target&&!e(l.target,f(b))&&a(b,b.pointerType)},{capture:!0}),b&&b({type:"hoverstart",target:j,pointerType:h}),d&&d(!0),k(!0)})(g,g.pointerType)},h.onPointerLeave=b=>{!i&&e(b.currentTarget,f(b))&&a(b,b.pointerType)}),{hoverProps:h,triggerHoverEnd:a}},[b,d,g,i,l,m,n]);return(0,h.useEffect)(()=>{i&&p({currentTarget:l.target},l.pointerType)},[i]),{hoverProps:o,isHovered:j}}],433336);var V=a.i(402155),W=a.i(746725),X=a.i(914189);a.s(["f",0,function({disabled:a=!1}={}){let b=(0,h.useRef)(null),[c,d]=(0,h.useState)(!1),e=(0,W.f)(),f=(0,X.f)(()=>{b.current=null,d(!1),e.dispose()}),g=(0,X.f)(a=>{if(e.dispose(),null===b.current){b.current=a.currentTarget,d(!0);{let c=(0,V.o)(a.currentTarget);e.addEventListener(c,"pointerup",f,!1),e.addEventListener(c,"pointermove",a=>{if(b.current){var c,e;let f,g;d((f=a.width/2,g=a.height/2,c={top:a.clientY-g,right:a.clientX+f,bottom:a.clientY+g,left:a.clientX-f},e=b.current.getBoundingClientRect(),!(!c||!e||c.right<e.left||c.left>e.right||c.bottom<e.top||c.top>e.bottom)))}},!1),e.addEventListener(c,"pointercancel",f,!1)}}});return{pressed:c,pressProps:a?{}:{onPointerDown:g,onPointerUp:f,onClick:f}}}],394487)}]);})()