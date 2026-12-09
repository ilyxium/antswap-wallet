(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,35889,a=>{var b=a.i(271645),c=a.i(914189),d=a.i(835696),e=a.i(255743),f=a.i(294316),g=a.i(601893),h=a.i(700020);let i=(0,b.createContext)(null);i.displayName="DescriptionContext";let j=Object.assign((0,h.t)(function(a,c){let j=(0,b.useId)(),k=(0,g.f)(),{id:l=`headlessui-description-${j}`,...m}=a,n=function a(){let c=(0,b.useContext)(i);if(null===c){let b=Error("You used a <Description /> component, but it is not inside a relevant parent.");throw Error.captureStackTrace&&Error.captureStackTrace(b,a),b}return c}(),o=(0,f.V)(c);(0,d.f)(()=>n.register(l),[l,n.register]);let p=(0,e.f)({...n.slot,disabled:k||!1}),q={ref:o,...n.props,id:l};return(0,h.n)()({ourProps:q,theirProps:m,slot:p,defaultTag:"p",name:n.name||"Description"})}),{});a.s(["A",0,function(){var a,c;return null!=(c=null==(a=(0,b.useContext)(i))?void 0:a.value)?c:void 0},"s",0,function(){let[a,d]=(0,b.useState)([]);return[a.length>0?a.join(" "):void 0,(0,b.useMemo)(()=>function(a){let e=(0,c.f)(a=>(d(b=>[...b,a]),()=>d(b=>{let c=b.slice(),d=c.indexOf(a);return -1!==d&&c.splice(d,1),c}))),f=(0,b.useMemo)(()=>({register:e,slot:a.slot,name:a.name,props:a.props,value:a.value}),[e,a.slot,a.name,a.props,a.value]);return b.default.createElement(i.Provider,{value:f},a.children)},[d])]},"u",0,j])},998348,a=>{let b;var c=((b=c||{}).Space=" ",b.Enter="Enter",b.Escape="Escape",b.Backspace="Backspace",b.Delete="Delete",b.ArrowLeft="ArrowLeft",b.ArrowUp="ArrowUp",b.ArrowRight="ArrowRight",b.ArrowDown="ArrowDown",b.Home="Home",b.End="End",b.PageUp="PageUp",b.PageDown="PageDown",b.Tab="Tab",b);a.s(["f",0,c])},746725,368578,544508,a=>{var b=a.i(271645);function c(a){"function"==typeof queueMicrotask?queueMicrotask(a):Promise.resolve().then(a).catch(a=>setTimeout(()=>{throw a}))}function d(){let a=[],b={addEventListener:(a,c,d,e)=>(a.addEventListener(c,d,e),b.add(()=>a.removeEventListener(c,d,e))),requestAnimationFrame(...a){let c=requestAnimationFrame(...a);return b.add(()=>cancelAnimationFrame(c))},nextFrame:(...a)=>b.requestAnimationFrame(()=>b.requestAnimationFrame(...a)),setTimeout(...a){let c=setTimeout(...a);return b.add(()=>clearTimeout(c))},microTask(...a){let d={current:!0};return c(()=>{d.current&&a[0]()}),b.add(()=>{d.current=!1})},style(a,b,c){let d=a.style.getPropertyValue(b);return Object.assign(a.style,{[b]:c}),this.add(()=>{Object.assign(a.style,{[b]:d})})},group(a){let b=d();return a(b),this.add(()=>b.dispose())},add:b=>(a.includes(b)||a.push(b),()=>{let c=a.indexOf(b);if(c>=0)for(let b of a.splice(c,1))b()}),dispose(){for(let b of a.splice(0))b()}};return b}a.s(["f",0,c],368578),a.s(["f",0,d],544508),a.s(["f",0,function(){let[a]=(0,b.useState)(d);return(0,b.useEffect)(()=>()=>a.dispose(),[a]),a}],746725)},914189,835696,941444,a=>{var b=a.i(271645),c=a.i(80758);let d=(a,d)=>{c.f.isServer?(0,b.useEffect)(a,d):(0,b.useLayoutEffect)(a,d)};function e(a){let c=(0,b.useRef)(a);return d(()=>{c.current=a},[a]),c}a.s(["f",0,d],835696),a.s(["f",0,e],941444),a.s(["f",0,function(a){let c=e(a);return b.default.useCallback((...a)=>c.current(...a),[c])}],914189)},255743,a=>{var b=a.i(271645);a.s(["f",0,function(a){return(0,b.useMemo)(()=>a,Object.values(a))}])},294316,a=>{var b=a.i(271645),c=a.i(914189);let d=Symbol();a.s(["V",0,function(...a){let e=(0,b.useRef)(a);(0,b.useEffect)(()=>{e.current=a},[a]);let f=(0,c.f)(a=>{for(let b of e.current)null!=b&&("function"==typeof b?b(a):b.current=a)});return a.every(a=>null==a||(null==a?void 0:a[d]))?void 0:f},"f",0,function(a,b=!0){return Object.assign(a,{[d]:b})}])},601893,a=>{var b=a.i(271645);let c=(0,b.createContext)(void 0);a.s(["f",0,function(){return(0,b.useContext)(c)}])},2788,a=>{let b;var c=a.i(700020),d=((b=d||{})[b.None=1]="None",b[b.Focusable=2]="Focusable",b[b.Hidden=4]="Hidden",b);let e=(0,c.t)(function(a,b){var d;let{features:e=1,...f}=a,g={ref:b,"aria-hidden":(2&e)==2||(null!=(d=f["aria-hidden"])?d:void 0),hidden:(4&e)==4||void 0,style:{position:"fixed",top:1,left:1,width:1,height:0,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",borderWidth:"0",...(4&e)==4&&(2&e)!=2&&{display:"none"}}};return(0,c.n)()({ourProps:g,theirProps:f,slot:{},defaultTag:"span",name:"Hidden"})});a.s(["X",0,d,"g",0,e])},732607,a=>{a.s(["f",0,function(...a){return Array.from(new Set(a.flatMap(a=>"string"==typeof a?a.split(" "):[]))).filter(Boolean).join(" ")}])},813581,a=>{function b(a){return"object"==typeof a&&null!==a&&"nodeType"in a}function c(a){return b(a)&&"tagName"in a}function d(a){return c(a)&&"accessKey"in a}a.s(["D",0,function(a){return d(a)&&"LEGEND"===a.nodeName},"E",0,function(a){return c(a)&&"style"in a},"F",0,d,"I",0,function(a){return d(a)&&"IFRAME"===a.nodeName},"J",0,function(a){return d(a)&&"FIELDSET"===a.nodeName},"M",0,function(a){return d(a)&&"LABEL"===a.nodeName},"N",0,function(a){return c(a)&&"tabIndex"in a},"W",0,function(a){return!!c(a)&&a.matches('a[href],audio[controls],button,details,embed,iframe,img[usemap],input:not([type="hidden"]),label,select,textarea,video[controls]')},"k",0,function(a){return d(a)&&"INPUT"===a.nodeName},"m",0,c,"t",0,b])},80758,a=>{var b=Object.defineProperty,c=(a,c,d)=>{let e;return(e="symbol"!=typeof c?c+"":c)in a?b(a,e,{enumerable:!0,configurable:!0,writable:!0,value:d}):a[e]=d,d};let d=new class{constructor(){c(this,"current",this.detect()),c(this,"handoffState","pending"),c(this,"currentId",0)}set(a){this.current!==a&&(this.handoffState="pending",this.currentId=0,this.current=a)}reset(){this.set(this.detect())}nextId(){return++this.currentId}get isServer(){return"server"===this.current}get isClient(){return"client"===this.current}detect(){return"u"<typeof window||"u"<typeof document?"server":"client"}handoff(){"pending"===this.handoffState&&(this.handoffState="complete")}get isHandoffComplete(){return"complete"===this.handoffState}};a.s(["f",0,d])},397701,a=>{a.s(["f",0,function a(b,c,...d){if(b in c){let a=c[b];return"function"==typeof a?a(...d):a}let e=Error(`Tried to handle "${b}" but there is no handler defined. Only defined handlers are: ${Object.keys(c).map(a=>`"${a}"`).join(", ")}.`);throw Error.captureStackTrace&&Error.captureStackTrace(e,a),e}])},402155,a=>{var b=a.i(80758);function c(a){var c,d;return b.f.isServer?null:null==a?document:null!=(d=null==(c=null==a?void 0:a.getRootNode)?void 0:c.call(a))?d:document}function d(a){var b,d;return null!=(d=null==(b=c(a))?void 0:b.activeElement)?d:null}a.s(["M",0,function(a){return d(a)===a},"g",0,c,"o",0,function(a){var c;return b.f.isServer?null:null==a?document:null!=(c=null==a?void 0:a.ownerDocument)?c:document},"z",0,d])},700020,a=>{let b,c;var d=a.i(271645),e=a.i(732607),f=a.i(397701),g=((b=g||{})[b.None=0]="None",b[b.RenderStrategy=1]="RenderStrategy",b[b.Static=2]="Static",b),h=((c=h||{})[c.Unmount=0]="Unmount",c[c.Hidden=1]="Hidden",c);function i(a,b={},c,f,g){let{as:h=c,children:j,refName:o="ref",...p}=m(a,["unmount","static"]),q=void 0!==a.ref?{[o]:a.ref}:{},r="function"==typeof j?j(b):j;r=function a(b){if(null!=b&&b.$$typeof===Symbol.for("react.lazy")){let c=b._payload;if(null!=c&&"fulfilled"===c.status)return a(c.value)}return b}(r),"className"in p&&p.className&&"function"==typeof p.className&&(p.className=p.className(b)),p["aria-labelledby"]&&p["aria-labelledby"]===p.id&&(p["aria-labelledby"]=void 0);let s={};if(b){let a=!1,c=[];for(let[d,e]of Object.entries(b))"boolean"==typeof e&&(a=!0),!0===e&&c.push(d.replace(/([A-Z])/g,a=>`-${a.toLowerCase()}`));if(a)for(let a of(s["data-headlessui-state"]=c.join(" "),c))s[`data-${a}`]=""}if(n(h)&&(Object.keys(l(p)).length>0||Object.keys(l(s)).length>0))if(!(0,d.isValidElement)(r)||Array.isArray(r)&&r.length>1||n(r.type)){if(Object.keys(l(p)).length>0)throw Error(['Passing props on "Fragment"!',"",`The current component <${f} /> is rendering a "Fragment".`,"However we need to passthrough the following props:",Object.keys(l(p)).concat(Object.keys(l(s))).map(a=>`  - ${a}`).join(`
`),"","You can apply a few solutions:",['Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".',"Render a single element as the child so that we can forward the props onto that element."].map(a=>`  - ${a}`).join(`
`)].join(`
`))}else{var t;let a=r.props,b=null==a?void 0:a.className,c="function"==typeof b?(...a)=>(0,e.f)(b(...a),p.className):(0,e.f)(b,p.className),f=k(r.props,l(m(p,["ref"])));for(let a in s)a in f&&delete s[a];return(0,d.cloneElement)(r,Object.assign({},f,s,q,{ref:g((t=r,d.default.version.split(".")[0]>="19"?t.props.ref:t.ref),q.ref)},c?{className:c}:{}))}return(0,d.createElement)(h,Object.assign({},m(p,["ref"]),!n(h)&&q,!n(h)&&s),r)}function j(...a){return a.every(a=>null==a)?void 0:b=>{for(let c of a)null!=c&&("function"==typeof c?c(b):c.current=b)}}function k(...a){if(0===a.length)return{};if(1===a.length)return a[0];let b={},c={};for(let d of a)for(let a in d)a.startsWith("on")&&"function"==typeof d[a]?(null!=c[a]||(c[a]=[]),c[a].push(d[a])):b[a]=d[a];if(b.disabled||b["aria-disabled"])for(let a in c)/^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(a)&&(c[a]=[a=>{var b;return null==(b=null==a?void 0:a.preventDefault)?void 0:b.call(a)}]);for(let a in c)Object.assign(b,{[a](b,...d){for(let e of c[a]){if((b instanceof Event||(null==b?void 0:b.nativeEvent)instanceof Event)&&b.defaultPrevented)return;e(b,...d)}}});return b}function l(a){let b=Object.assign({},a);for(let a in b)void 0===b[a]&&delete b[a];return b}function m(a,b=[]){let c=Object.assign({},a);for(let a of b)a in c&&delete c[a];return c}function n(a){return a===d.Fragment||a===Symbol.for("react.fragment")}a.s(["F",0,n,"J",0,g,"j",0,h,"n",0,function(){let a,b,c=(a=(0,d.useRef)([]),b=(0,d.useCallback)(b=>{for(let c of a.current)null!=c&&("function"==typeof c?c(b):c.current=b)},[]),(...c)=>{if(!c.every(a=>null==a))return a.current=c,b});return(0,d.useCallback)(a=>(function({ourProps:a,theirProps:b,slot:c,defaultTag:d,features:e,visible:g=!0,name:h,mergeRefs:l}){l=null!=l?l:j;let m=k(b,a);if(g)return i(m,c,d,h,l);let n=null!=e?e:0;if(2&n){let{static:a=!1,...b}=m;if(a)return i(b,c,d,h,l)}if(1&n){let{unmount:a=!0,...b}=m;return(0,f.f)(+!a,{0:()=>null,1:()=>i({...b,hidden:!0,style:{display:"none"}},c,d,h,l)})}return i(m,c,d,h,l)})({mergeRefs:c,...a}),[c])},"t",0,function(a){var b;return Object.assign((0,d.forwardRef)(a),{displayName:null!=(b=a.displayName)?b:a.name})},"w",0,function(...a){if(0===a.length)return{};if(1===a.length)return a[0];let b={},c={};for(let d of a)for(let a in d)a.startsWith("on")&&"function"==typeof d[a]?(null!=c[a]||(c[a]=[]),c[a].push(d[a])):b[a]=d[a];for(let a in c)Object.assign(b,{[a](...b){for(let d of c[a])null==d||d(...b)}});return b},"x",0,l])},693512,a=>{var b=a.i(997053);let c=b.m`
  *,
  ::before,
  ::after {
    box-sizing: border-box;
    border-width: 0;
    border-style: solid;
  }

  line-height: 1.15;
  -webkit-text-size-adjust: 100%;
  -moz-tab-size: 4;
  tab-size: 4;
  font-feature-settings: normal;

  margin: 0;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    Helvetica,
    Arial,
    sans-serif,
    'Apple Color Emoji',
    'Segoe UI Emoji';

  hr {
    height: 0;
    color: inherit;
    border-top-width: 1px;
  }

  abbr:where([title]) {
    text-decoration: underline dotted;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-size: inherit;
    font-weight: inherit;
    font-family:
      system-ui,
      -apple-system,
      'Segoe UI',
      Roboto,
      Helvetica,
      Arial,
      sans-serif,
      'Apple Color Emoji',
      'Segoe UI Emoji';
    display: inline;
  }

  a {
    color: inherit;
    text-decoration: inherit;
  }

  b,
  strong {
    font-weight: bolder;
  }

  code,
  kbd,
  samp,
  pre {
    font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace;
    font-size: 1em;
  }

  small {
    font-size: 80%;
  }

  sub,
  sup {
    font-size: 75%;
    line-height: 0;
    position: relative;
    vertical-align: baseline;
  }

  sub {
    bottom: -0.25em;
  }

  sup {
    top: -0.5em;
  }

  table {
    text-indent: 0;
    border-color: inherit;
    border-collapse: collapse;
  }

  button,
  input,
  optgroup,
  select,
  textarea {
    font-family: inherit;
    font-size: 100%;
    font-weight: inherit;
    line-height: inherit;
    color: inherit;
    margin: 0;
    padding: 0;
  }

  button,
  select {
    text-transform: none;
  }

  button,
  [type='button'],
  [type='reset'],
  [type='submit'] {
    -webkit-appearance: button;
    background-color: transparent;
    background-image: none;
  }

  ::-moz-focus-inner {
    border-style: none;
    padding: 0;
  }

  :-moz-focusring {
    outline: 1px dotted ButtonText;
  }

  :-moz-ui-invalid {
    box-shadow: none;
  }

  legend {
    padding: 0;
  }

  progress {
    vertical-align: baseline;
  }

  ::-webkit-inner-spin-button,
  ::-webkit-outer-spin-button {
    height: auto;
  }

  [type='search'] {
    -webkit-appearance: textfield;
    outline-offset: -2px;
  }

  ::-webkit-search-decoration {
    -webkit-appearance: none;
  }

  ::-webkit-file-upload-button {
    -webkit-appearance: button;
    font: inherit;
  }

  summary {
    display: list-item;
  }

  blockquote,
  dl,
  dd,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  hr,
  figure,
  p,
  pre {
    margin: 0;
  }

  fieldset {
    margin: 0;
    padding: 0;
  }

  legend {
    padding: 0;
  }

  ol,
  ul,
  menu {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  textarea {
    resize: vertical;
  }

  input::placeholder,
  textarea::placeholder {
    opacity: 1;
    color: #9ca3af;
  }

  button,
  [role='button'] {
    cursor: pointer;
  }

  :disabled {
    cursor: default;
  }

  img,
  svg,
  video,
  canvas,
  audio,
  iframe,
  embed,
  object {
    display: block;
  }

  img,
  video {
    max-width: 100%;
    height: auto;
  }

  [hidden] {
    display: none;
  }
`,d=b.Q`
  :root {
     ${a=>e(a.palette)}
  };
`,e=a=>{let c={"--privy-color-background":a.background,"--privy-color-background-2":a.background2,"--privy-color-background-3":a.background3,"--privy-color-foreground":a.foreground,"--privy-color-foreground-2":a.foreground2,"--privy-color-foreground-3":a.foreground3,"--privy-color-foreground-4":a.foreground4,"--privy-color-foreground-accent":a.foregroundAccent,"--privy-color-accent":a.accent,"--privy-color-accent-light":a.accentLight,"--privy-color-accent-hover":a.accentHover,"--privy-color-accent-dark":a.accentDark,"--privy-color-accent-darkest":a.accentDarkest,"--privy-color-success":a.success,"--privy-color-success-dark":a.successDark,"--privy-color-success-light":a.successLight,"--privy-color-success-bg":a.successBg,"--privy-color-error":a.error,"--privy-color-error-light":a.errorLight,"--privy-color-error-bg":a.errorBg,"--privy-color-error-bg-hover":a.errorBgHover,"--privy-color-warn":a.warn,"--privy-color-warn-light":a.warnLight,"--privy-color-warn-bg":a.warnBg,"--privy-color-warning-dark":a.warningDark,"--privy-color-error-dark":a.errorDark,"--privy-color-info-bg":a.infoBg,"--privy-color-info-bg-hover":a.infoBgHover,"--privy-color-border-default":a.borderDefault,"--privy-color-border-hover":a.borderHover,"--privy-color-border-focus":a.borderFocus,"--privy-color-border-error":a.borderError,"--privy-color-border-success":a.borderSuccess,"--privy-color-border-warning":a.borderWarning,"--privy-color-border-info":a.borderInfo,"--privy-color-border-interactive":a.borderInteractive,"--privy-color-border-interactive-hover":a.borderInteractiveHover,"--privy-color-background-hover":a.backgroundHover,"--privy-color-background-clicked":a.backgroundClicked,"--privy-color-background-disabled":a.backgroundDisabled,"--privy-color-background-interactive":a.backgroundInteractive,"--privy-color-background-interactive-hover":a.backgroundInteractiveHover,"--privy-color-background-interactive-clicked":a.backgroundInteractiveClicked,"--privy-color-background-interactive-disabled":a.backgroundInteractiveDisabled,"--privy-color-foreground-hover":a.foregroundHover,"--privy-color-foreground-clicked":a.foregroundClicked,"--privy-color-foreground-disabled":a.foregroundDisabled,"--privy-color-foreground-interactive":a.foregroundInteractive,"--privy-color-foreground-interactive-hover":a.foregroundInteractiveHover,"--privy-link-navigation-color":a.linkNavigationColor,"--privy-link-navigation-decoration":a.linkNavigationDecoration,"--privy-accent-has-good-contrast":a.accentHasGoodContrast,"--privy-color-icon-default":a.iconDefault,"--privy-color-icon-muted":a.iconMuted,"--privy-color-icon-subtle":a.iconSubtle,"--privy-color-icon-inverse":a.iconInverse,"--privy-color-icon-success":a.iconSuccess,"--privy-color-icon-warning":a.iconWarning,"--privy-color-icon-error":a.iconError,"--privy-color-icon-interactive":a.iconInteractive,"--privy-color-icon-default-hover":a.iconDefaultHover,"--privy-color-icon-muted-hover":a.iconMutedHover,"--privy-color-icon-subtle-hover":a.iconSubtleHover,"--privy-color-icon-default-clicked":a.iconDefaultClicked,"--privy-color-icon-muted-clicked":a.iconMutedClicked,"--privy-color-icon-subtle-clicked":a.iconSubtleClicked,"--privy-color-icon-default-disabled":a.iconDefaultDisabled,"--privy-color-icon-muted-disabled":a.iconMutedDisabled,"--privy-color-icon-subtle-disabled":a.iconSubtleDisabled,"--privy-color-icon-error-hover":a.iconErrorHover,"--privy-color-icon-interactive-hover":a.iconInteractiveHover,"--privy-color-icon-error-clicked":a.iconErrorClicked,"--privy-color-icon-interactive-clicked":a.iconInteractiveClicked,"--privy-color-icon-muted-disabled-alt":a.iconMutedDisabledAlt,"--privy-color-icon-subtle-disabled-alt":a.iconSubtleDisabledAlt,"--privy-color-shadow-elevation":a.shadow,"--privy-shadow-popover":"0 2px 4px var(--privy-color-shadow-elevation)","--privy-shadow-sheet":"0 0 36px var(--privy-color-shadow-elevation)","--privy-shadow-modal":"0 8px 36px var(--privy-color-shadow-elevation)","--privy-shadow-focus-ring":"0 0 0 3px var(--privy-color-border-focus)","--privy-border-radius-xs":"6px","--privy-border-radius-sm":"8px","--privy-border-radius-md":"12px","--privy-border-radius-mdlg":"16px","--privy-border-radius-lg":"24px","--privy-border-radius-full":"9999px","--privy-height-modal-full":"620px","--privy-height-modal-compact":"480px"};return b.m`
    ${Object.entries(c).map(([a,b])=>`${a}: ${b};`).join("\n")}
  `},f=b.z.div`
  /* css normalize only the privy application to avoid conflicts
     with consuming application */
  ${c}

  /* Privy styles */
  color: var(--privy-color-foreground-2);

  h3 {
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    color: var(--privy-color-foreground-2);
  }

  h4 {
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    color: var(--privy-color-foreground);
  }

  p {
    font-size: 13px;
    line-height: 20px;
    color: var(--privy-color-foreground-2);
  }

  button:focus,
  input:focus,
  optgroup:focus,
  select:focus,
  textarea:focus {
    outline: none;
  }

  button:focus-visible,
  input:focus-visible,
  optgroup:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    outline: none;
    border-color: var(--privy-color-accent-light);
    box-shadow: var(--privy-shadow-focus-ring);
  }

  .mobile-only {
    @media (min-width: 441px) {
      display: none;
    }
  }

  /* Animations */

  @keyframes fadein {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
`;a.s(["G",0,d,"S",0,f,"p",0,a=>`var(${a})`])},57716,a=>{a.s(["f",0,({origin:a,path:b,query:c={},hash:d={}})=>{let e=new URL(b,a.endsWith("/")?a:`${a}/`);for(let[a,b]of Object.entries(c))void 0!==b&&e.searchParams.set(a,b);let f=Object.entries(d);if(f.length>0){let a=new URLSearchParams;for(let[b,c]of f)void 0!==c&&a.append(b,c);e.hash=a.toString()}return e.href}])},509916,460841,a=>{var b=a.i(790063),c=a.i(8406),d=a.i(450323),e=a.i(839080),f=a.i(189991),g=a.i(569934),h=a.i(383856),i=a.i(656679),j=a.i(147526),k=a.i(675107),l=a.i(10725),m=a.i(888794);let n="0x5792579257925792579257925792579257925792579257925792579257925792",o=(0,k.N)(0,{size:32});a.s(["B",0,o,"b",0,n,"d",0,async function(a,b){let{account:c=a.account,chain:e=a.chain,experimental_fallback:p,experimental_fallbackDelay:q=32,forceAtomic:r=!1,id:s,version:t="2.0.0"}=b,u=c?(0,f.f)(c):null,v=b.capabilities;a.dataSuffix&&!b.capabilities?.dataSuffix&&(v="string"==typeof a.dataSuffix?{...b.capabilities,dataSuffix:{value:a.dataSuffix,optional:!0}}:{...b.capabilities,dataSuffix:{value:a.dataSuffix.value,...a.dataSuffix.required?{}:{optional:!0}}});let w=b.calls.map(a=>{let b=a.abi?(0,i.f)({abi:a.abi,functionName:a.functionName,args:a.args}):a.data;return{data:a.dataSuffix?(0,j.w)([b??"0x",a.dataSuffix]):b,to:a.to,value:a.value?(0,k.N)(a.value):void 0}});try{let b=await a.request({method:"wallet_sendCalls",params:[{atomicRequired:r,calls:w,capabilities:v,chainId:(0,k.N)(e.id),from:u?.address,id:s,version:t}]},{retryCount:0});if("string"==typeof b)return{id:b};return b}catch(c){if(p&&("MethodNotFoundRpcError"===c.name||"MethodNotSupportedRpcError"===c.name||"UnknownRpcError"===c.name||"this request method is not supported"===c.details.toLowerCase()||c.details.toLowerCase().includes("does not exist / is not available")||c.details.toLowerCase().includes("missing or invalid. request()")||c.details.toLowerCase().includes("did not match any variant of untagged enum")||c.details.toLowerCase().includes("account upgraded to unsupported contract")||c.details.toLowerCase().includes("eip-7702 not supported")||c.details.toLowerCase().includes("unsupported wc_ method")||c.details.toLowerCase().includes("feature toggled misconfigured")||c.details.toLowerCase().includes("jsonrpcengine: response has no error or result for request"))){if(v&&Object.values(v).some(a=>!a.optional)){let a="non-optional `capabilities` are not supported on fallback to `eth_sendTransaction`.";throw new h.E(new g.f(a,{details:a}))}if(r&&w.length>1){let a="`forceAtomic` is not supported on fallback to `eth_sendTransaction`.";throw new h.T(new g.f(a,{details:a}))}let b=[];for(let c of w){try{let f=await (0,m.f)(a,{account:u,chain:e,data:c.data,to:c.to,value:c.value?(0,d.K)(c.value):void 0});b.push({status:"fulfilled",value:f})}catch(a){b.push({reason:a,status:"rejected"})}q>0&&await new Promise(a=>setTimeout(a,q))}if(b.every(a=>"rejected"===a.status))throw b[0].reason;let c=b.map(a=>"fulfilled"===a.status?a.value:o);return{id:(0,j.w)([...c,(0,k.N)(e.id,{size:32}),n])}}throw(0,l.f)(c,{...b,account:u,chain:b.chain})}}],460841),a.s(["f",0,async function(a,f){let g,{atomic:h=!1,chainId:i,receipts:j,version:k="2.0.0",...l}=await async function(e){if(e.endsWith(n.slice(2))){let f=(0,c.f)((0,b.n)(e,-64,-32)),g=(0,b.n)(e,0,-64).slice(2).match(/.{1,64}/g),h=await Promise.all(g.map(b=>o.slice(2)!==b?a.request({method:"eth_getTransactionReceipt",params:[`0x${b}`]},{dedupe:!0}):void 0)),i=h.some(a=>null===a)?100:h.every(a=>a?.status==="0x1")?200:h.every(a=>a?.status==="0x0")?500:600;return{atomic:!1,chainId:(0,d.T)(f),receipts:h.filter(Boolean),status:i,version:"2.0.0"}}return a.request({method:"wallet_getCallsStatus",params:[e]})}(f.id),[m,p]=(g=l.status)>=100&&g<200?["pending",g]:g>=200&&g<300?["success",g]:g>=300&&g<700?["failure",g]:"CONFIRMED"===g?["success",200]:"PENDING"===g?["pending",100]:[void 0,g];return{...l,atomic:h,chainId:i?(0,d.T)(i):void 0,receipts:j?.map(a=>({...a,blockNumber:(0,d.K)(a.blockNumber),gasUsed:(0,d.K)(a.gasUsed),status:e.b[a.status]}))??[],statusCode:p,status:m,version:k}}],509916)},829897,403058,a=>{var b=a.i(189991),c=a.i(611573),d=a.i(806685),e=a.i(467125),f=a.i(975948),g=a.i(937445);a.s(["f",0,async function(a,h){let{account:i=a.account,chainId:j,nonce:k}=h;if(!i)throw new c.A({docsPath:"/docs/eip7702/prepareAuthorization"});let l=(0,b.f)(i),m=(()=>{if(h.executor)return"self"===h.executor?h.executor:(0,b.f)(h.executor)})(),n={address:h.contractAddress??h.address,chainId:j,nonce:k};return void 0===n.chainId&&(n.chainId=a.chain?.id??await (0,e.f)(a,f.f,"getChainId")({})),void 0===n.nonce&&(n.nonce=await (0,e.f)(a,g.f,"getTransactionCount")({address:l.address,blockTag:"pending"}),("self"===m||m?.address&&(0,d.f)(m.address,l.address))&&(n.nonce+=1)),n}],829897);var h=a.i(569934);class i extends h.f{constructor(a){super(`Call bundle failed with status: ${a.statusCode}`,{name:"BundleFailedError"}),Object.defineProperty(this,"result",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.result=a}}a.s(["f",0,i],403058)},888794,942305,a=>{var b=a.i(189991),c=a.i(611573),d=a.i(569934),e=a.i(290392),f=a.i(505880);function g({chain:a,currentChainId:b}){if(!a)throw new f.r;if(b!==a.id)throw new f.F({chain:a,currentChainId:b})}a.s(["f",0,g],942305);var h=a.i(147526),i=a.i(10725),j=a.i(264404),k=a.i(190521),l=a.i(467125),m=a.i(976677),n=a.i(353464),o=a.i(975948),p=a.i(368941),q=a.i(638291);let r=new m.f(128);a.s(["f",0,async function(a,f){let m,{account:s=a.account,assertChainId:t=!0,chain:u=a.chain,accessList:v,authorizationList:w,blobs:x,data:y,dataSuffix:z="string"==typeof a.dataSuffix?a.dataSuffix:a.dataSuffix?.value,gas:A,gasPrice:B,maxFeePerBlobGas:C,maxFeePerGas:D,maxPriorityFeePerGas:E,nonce:F,type:G,value:H,...I}=f;if(void 0===s)throw new c.A({docsPath:"/docs/actions/wallet/sendTransaction"});let J=s?(0,b.f)(s):null;try{(0,n.f)(f);let b=await (async()=>f.to?f.to:null!==f.to&&w&&w.length>0?await (0,e.f)({authorization:w[0]}).catch(()=>{throw new d.f("`to` is required. Could not infer from `authorizationList`.")}):void 0)();if(J?.type==="json-rpc"||null===J){let c;null!==u&&(c=await (0,l.f)(a,o.f,"getChainId")({}),t&&g({currentChainId:c,chain:u}));let d=a.chain?.formatters?.transactionRequest?.format,e=(d||k.F)({...(0,j.f)(I,{format:d}),accessList:v,account:J,authorizationList:w,blobs:x,chainId:c,data:z?(0,h.w)([y??"0x",z]):y,gas:A,gasPrice:B,maxFeePerBlobGas:C,maxFeePerGas:D,maxPriorityFeePerGas:E,nonce:F,to:b,type:G,value:H},"sendTransaction"),f=r.get(a.uid);try{return await a.request({method:f?"wallet_sendTransaction":"eth_sendTransaction",params:[e]},{retryCount:0})}catch(b){if(!1===f)throw b;if("InvalidInputRpcError"===b.name||"InvalidParamsRpcError"===b.name||"MethodNotFoundRpcError"===b.name||"MethodNotSupportedRpcError"===b.name)return await a.request({method:"wallet_sendTransaction",params:[e]},{retryCount:0}).then(b=>(r.set(a.uid,!0),b)).catch(c=>{if("MethodNotFoundRpcError"===c.name||"MethodNotSupportedRpcError"===c.name)throw r.set(a.uid,!1),b;throw c});throw b}}if(J?.type==="local"){let c=(()=>{if(!J.nonceManager||void 0!==F)return J.nonceManager;let a=J.nonceManager;return{async consume(b){m={address:b.address,chainId:b.chainId};let c=await a.consume(b);return m={...m,nonce:c},c},get:b=>a.get(b),increment:b=>a.increment(b),reset:b=>a.reset(b)}})(),d=await (0,l.f)(a,p.i,"prepareTransactionRequest")({account:J,accessList:v,authorizationList:w,blobs:x,chain:u,data:z?(0,h.w)([y??"0x",z]):y,gas:A,gasPrice:B,maxFeePerBlobGas:C,maxFeePerGas:D,maxPriorityFeePerGas:E,nonce:F,nonceManager:c,parameters:[...p.v,"sidecars"],type:G,value:H,...I,to:b}),e=u?.serializers?.transaction,f=await J.signTransaction(d,{serializer:e}),g=(u??a.chain)?.serializers?.transactionEnvelope,i=g?await g({serializedTransaction:f,transaction:d}):f;return await (0,l.f)(a,q.f,"sendRawTransaction")({serializedTransaction:i})}if(J?.type==="smart")throw new c.c({metaMessages:["Consider using the `sendUserOperation` Action instead."],docsPath:"/docs/actions/bundler/sendUserOperation",type:"smart"});throw new c.c({docsPath:"/docs/actions/wallet/sendTransaction",type:J?.type})}catch(a){if(a instanceof c.c)throw a;throw m&&J?.nonceManager?.reset(m),(0,i.f)(a,{...f,account:J,chain:f.chain||void 0})}}],888794)},763448,a=>{var b=a.i(569934),c=a.i(403058),d=a.i(467125),e=a.i(20101),f=a.i(976215),g=a.i(509486),h=a.i(204202),i=a.i(34888),j=a.i(509916);let k=new WeakMap,l=0;function m(a){let b=k.get(a);return void 0===b&&(b=++l,k.set(a,b)),b}class n extends b.f{constructor({id:a}){super(`Timed out while waiting for call bundle with id "${a}" to be confirmed.`,{name:"WaitForCallsStatusTimeoutError"})}}a.s(["f",0,async function(a,b){let k,{id:l,pollingInterval:o=a.pollingInterval,status:p=({statusCode:a})=>200===a||a>=300,retryCount:q=4,retryDelay:r=({count:a})=>200*~~(1<<a),timeout:s=6e4,throwOnFailure:t=!1}=b,u=(0,i.f)(["waitForCallsStatus",a.uid,l,{pollingInterval:o,retryCount:q,retryDelay:"function"==typeof b.retryDelay?["function",m(b.retryDelay)]:b.retryDelay,status:b.status?m(b.status):void 0,throwOnFailure:t}]),{promise:v,resolve:w,reject:x}=(0,g.f)(),y=(0,e.f)(u,{resolve:w,reject:x},b=>{let e=(0,f.f)(async()=>{let f=a=>{clearTimeout(k),e(),a(),y()};try{let e=await (0,h.f)(async()=>{let b=await (0,d.f)(a,j.f,"getCallsStatus")({id:l});if(t&&"failure"===b.status)throw new c.f(b);return b},{retryCount:q,delay:r});if(!p(e))return;f(()=>b.resolve(e))}catch(a){f(()=>b.reject(a))}},{interval:o,emitOnBegin:!0});return e});return k=s?setTimeout(()=>{y(),clearTimeout(k),x(new n({id:l}))},s):void 0,await v.finally(()=>y())}])},938630,544919,a=>{var b=a.i(189991),c=a.i(611573),d=a.i(656679),e=a.i(807749),f=a.i(467125),g=a.i(888794);async function h(a,b){return h.internal(a,g.f,"sendTransaction",b)}(h||(h={})).internal=async function(a,g,h,i){let{abi:j,account:k=a.account,address:l,args:m,functionName:n,...o}=i;if(void 0===k)throw new c.A({docsPath:"/docs/contract/writeContract"});let p=k?(0,b.f)(k):null,q=(0,d.f)({abi:j,args:m,functionName:n});try{return await (0,f.f)(a,g,h)({data:q,to:l,account:p,...o})}catch(a){throw(0,e.f)(a,{abi:j,address:l,args:m,docsPath:"/docs/contract/writeContract",functionName:n,sender:p?.address})}},a.s(["f",0,h],938630);var i=a.i(569934),j=a.i(400564),k=a.i(795),l=a.i(769936),m=a.i(675107);function n(a,b,c){if(128===c&&b<128)return 1;if(b<=c+55)return b-c;if(b===c+55+1)return a.readUint8();if(b===c+55+2)return a.readUint16();if(b===c+55+3)return a.readUint24();if(b===c+55+4)return a.readUint32();throw new i.f("Invalid RLP prefix")}a.s(["f",0,function(a,b="hex"){let c=(()=>{if("string"==typeof a){if(a.length>3&&a.length%2!=0)throw new j.t(a);return(0,l.X)(a)}return a})(),d=(0,k.f)(c,{recursiveReadLimit:1/0}),e=function a(b,c="hex",d=0){if(d>=1024)throw new j.q({limit:1024});if(0===b.bytes.length)return"hex"===c?(0,m.v)(b.bytes):b.bytes;let e=b.readByte();if(e<128&&b.decrementPosition(1),e<192){let a=n(b,e,128),d=b.readBytes(a);return"hex"===c?(0,m.v)(d):d}let f=n(b,e,192);var g=b,h=f,i=c,k=d+1;let l=g.position,o=[];for(;g.position-l<h;)o.push(a(g,i,k));if(g.position-l!==h)throw new j.U({consumed:g.position-l,declared:h});return o}(d,b);if(d.position<d.bytes.length)throw new j.i({count:d.bytes.length-d.position});return e}],544919)},545913,a=>{var b=a.i(880841);a.s(["f",0,function(a){return(0,b.f)(a)&&66===a.length}])},189643,a=>{var b=a.i(337575),c=a.i(675107);a.s(["f",0,function(a){let{r:d,s:e}=b.secp256k1.Signature.fromCompact(a.slice(2,130)),f=Number(`0x${a.slice(130)}`),[g,h]=(()=>{if(0===f||1===f)return[void 0,f];if(27===f)return[BigInt(f),0];if(28===f)return[BigInt(f),1];throw Error("Invalid yParityOrV value")})();return void 0!==g?{r:(0,c.N)(d,{size:32}),s:(0,c.N)(e,{size:32}),v:g,yParity:h}:{r:(0,c.N)(d,{size:32}),s:(0,c.N)(e,{size:32}),yParity:h}}])}]);})()