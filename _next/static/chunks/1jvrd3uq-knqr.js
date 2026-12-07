(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,35889,a=>{var b=a.i(271645),c=a.i(914189),d=a.i(835696),e=a.i(255743),f=a.i(294316),g=a.i(601893),h=a.i(700020);let i=(0,b.createContext)(null);i.displayName="DescriptionContext";let j=Object.assign((0,h.t)(function(a,c){let j=(0,b.useId)(),k=(0,g.f)(),{id:l=`headlessui-description-${j}`,...m}=a,n=function a(){let c=(0,b.useContext)(i);if(null===c){let b=Error("You used a <Description /> component, but it is not inside a relevant parent.");throw Error.captureStackTrace&&Error.captureStackTrace(b,a),b}return c}(),o=(0,f.V)(c);(0,d.f)(()=>n.register(l),[l,n.register]);let p=(0,e.f)({...n.slot,disabled:k||!1}),q={ref:o,...n.props,id:l};return(0,h.n)()({ourProps:q,theirProps:m,slot:p,defaultTag:"p",name:n.name||"Description"})}),{});a.s(["A",0,function(){var a,c;return null!=(c=null==(a=(0,b.useContext)(i))?void 0:a.value)?c:void 0},"s",0,function(){let[a,d]=(0,b.useState)([]);return[a.length>0?a.join(" "):void 0,(0,b.useMemo)(()=>function(a){let e=(0,c.f)(a=>(d(b=>[...b,a]),()=>d(b=>{let c=b.slice(),d=c.indexOf(a);return -1!==d&&c.splice(d,1),c}))),f=(0,b.useMemo)(()=>({register:e,slot:a.slot,name:a.name,props:a.props,value:a.value}),[e,a.slot,a.name,a.props,a.value]);return b.default.createElement(i.Provider,{value:f},a.children)},[d])]},"u",0,j])},998348,a=>{let b;var c=((b=c||{}).Space=" ",b.Enter="Enter",b.Escape="Escape",b.Backspace="Backspace",b.Delete="Delete",b.ArrowLeft="ArrowLeft",b.ArrowUp="ArrowUp",b.ArrowRight="ArrowRight",b.ArrowDown="ArrowDown",b.Home="Home",b.End="End",b.PageUp="PageUp",b.PageDown="PageDown",b.Tab="Tab",b);a.s(["f",0,c])},635307,a=>{var b=a.i(271645),c=a.i(174080),d=a.i(746725),e=a.i(914189),f=a.i(526599),g=a.i(605083),h=a.i(178677),i=a.i(294316),j=a.i(496629),k=a.i(80758),l=a.i(700020);let m=b.Fragment,n=(0,l.t)(function(a,e){let{ownerDocument:n=null,...o}=a,r=(0,b.useRef)(null),s=(0,i.V)((0,i.f)(a=>{r.current=a}),e),t=(0,g.f)(r.current),u=function(a){let c=(0,j.e)(),d=(0,b.useContext)(p),[e,f]=(0,b.useState)(()=>{var b;if(!c&&null!==d)return null!=(b=d.current)?b:null;if(k.f.isServer)return null;let e=null==a?void 0:a.getElementById("headlessui-portal-root");if(e)return e;if(null===a)return null;let f=a.createElement("div");return f.setAttribute("id","headlessui-portal-root"),a.body.appendChild(f)});return(0,b.useEffect)(()=>{null!==e&&(null!=a&&a.body.contains(e)||null==a||a.body.appendChild(e))},[e,a]),(0,b.useEffect)(()=>{c||null!==d&&f(d.current)},[d,f,c]),e}(null!=n?n:t),v=(0,b.useContext)(q),w=(0,d.f)(),x=(0,h.f)(),y=(0,l.n)();return(0,f.f)(()=>{var a;u&&u.childNodes.length<=0&&(null==(a=u.parentElement)||a.removeChild(u))}),u&&x?(0,c.createPortal)(b.default.createElement("div",{"data-headlessui-portal":"",ref:a=>{w.dispose(),v&&a&&w.add(v.register(a))}},y({ourProps:{ref:s},theirProps:o,slot:{},defaultTag:m,name:"Portal"})),u):null}),o=b.Fragment,p=(0,b.createContext)(null),q=(0,b.createContext)(null),r=(0,l.t)(function(a,c){let d=(0,i.V)(c),{enabled:e=!0,ownerDocument:f,...g}=a,h=(0,l.n)();return e?b.default.createElement(n,{...g,ownerDocument:f,ref:d}):h({ourProps:{ref:d},theirProps:g,slot:{},defaultTag:m,name:"Portal"})}),s=(0,l.t)(function(a,c){let{target:d,...e}=a,f={ref:(0,i.V)(c)},g=(0,l.n)();return b.default.createElement(p.Provider,{value:d},g({ourProps:f,theirProps:e,defaultTag:o,name:"Popover.Group"}))}),t=Object.assign(r,{Group:s});a.s(["U",0,function(){let a=(0,b.useContext)(q),c=(0,b.useRef)([]),d=(0,e.f)(b=>(c.current.push(b),a&&a.register(b),()=>f(b))),f=(0,e.f)(b=>{let d=c.current.indexOf(b);-1!==d&&c.current.splice(d,1),a&&a.unregister(b)}),g=(0,b.useMemo)(()=>({register:d,unregister:f,portals:c}),[d,f,c]);return[c,(0,b.useMemo)(()=>function({children:a}){return b.default.createElement(q.Provider,{value:g},a)},[g])]},"n",0,s,"z",0,t])},746725,368578,544508,a=>{var b=a.i(271645);function c(a){"function"==typeof queueMicrotask?queueMicrotask(a):Promise.resolve().then(a).catch(a=>setTimeout(()=>{throw a}))}function d(){let a=[],b={addEventListener:(a,c,d,e)=>(a.addEventListener(c,d,e),b.add(()=>a.removeEventListener(c,d,e))),requestAnimationFrame(...a){let c=requestAnimationFrame(...a);return b.add(()=>cancelAnimationFrame(c))},nextFrame:(...a)=>b.requestAnimationFrame(()=>b.requestAnimationFrame(...a)),setTimeout(...a){let c=setTimeout(...a);return b.add(()=>clearTimeout(c))},microTask(...a){let d={current:!0};return c(()=>{d.current&&a[0]()}),b.add(()=>{d.current=!1})},style(a,b,c){let d=a.style.getPropertyValue(b);return Object.assign(a.style,{[b]:c}),this.add(()=>{Object.assign(a.style,{[b]:d})})},group(a){let b=d();return a(b),this.add(()=>b.dispose())},add:b=>(a.includes(b)||a.push(b),()=>{let c=a.indexOf(b);if(c>=0)for(let b of a.splice(c,1))b()}),dispose(){for(let b of a.splice(0))b()}};return b}a.s(["f",0,c],368578),a.s(["f",0,d],544508),a.s(["f",0,function(){let[a]=(0,b.useState)(d);return(0,b.useEffect)(()=>()=>a.dispose(),[a]),a}],746725)},914189,835696,941444,a=>{var b=a.i(271645),c=a.i(80758);let d=(a,d)=>{c.f.isServer?(0,b.useEffect)(a,d):(0,b.useLayoutEffect)(a,d)};function e(a){let c=(0,b.useRef)(a);return d(()=>{c.current=a},[a]),c}a.s(["f",0,d],835696),a.s(["f",0,e],941444),a.s(["f",0,function(a){let c=e(a);return b.default.useCallback((...a)=>c.current(...a),[c])}],914189)},684653,825720,341650,140407,929644,877891,652265,22357,401141,952744,605083,101852,a=>{let b,c,d,e,f,g,h,i;var j,k,l,m,n,o=a.i(544508),p=a.i(402155),q=a.i(271645);class r extends Map{constructor(a){super(),this.factory=a}get(a){let b=super.get(a);return void 0===b&&(b=this.factory(a),this.set(a,b)),b}}var s=a.i(80758),t=Object.defineProperty,u=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},v=(a,b,c)=>(u(a,b,"read from private field"),c?c.call(a):b.get(a)),w=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},x=(a,b,c,d)=>(u(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class y{constructor(a){var b,c;let d;w(this,l,{}),w(this,m,new r(()=>new Set)),w(this,n,new Set),b="disposables",c=(0,o.f)(),(d="symbol"!=typeof b?b+"":b)in this?t(this,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):this[d]=c,x(this,l,a),s.f.isServer&&this.disposables.microTask(()=>{this.dispose()})}dispose(){this.disposables.dispose()}get state(){return v(this,l)}subscribe(a,b){if(s.f.isServer)return()=>{};let c={selector:a,callback:b,current:a(v(this,l))};return v(this,n).add(c),this.disposables.add(()=>{v(this,n).delete(c)})}on(a,b){return s.f.isServer?()=>{}:(v(this,m).get(a).add(b),this.disposables.add(()=>{v(this,m).get(a).delete(b)}))}send(a){let b=this.reduce(v(this,l),a);if(b!==v(this,l)){for(let a of(x(this,l,b),v(this,n))){let b=a.selector(v(this,l));z(a.current,b)||(a.current=b,a.callback(b))}for(let b of v(this,m).get(a.type))b(v(this,l),a)}}}function z(a,b){return!!Object.is(a,b)||"object"==typeof a&&null!==a&&"object"==typeof b&&null!==b&&(Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&A(a[Symbol.iterator](),b[Symbol.iterator]()):a instanceof Map&&b instanceof Map||a instanceof Set&&b instanceof Set?a.size===b.size&&A(a.entries(),b.entries()):!!(B(a)&&B(b))&&A(Object.entries(a)[Symbol.iterator](),Object.entries(b)[Symbol.iterator]()))}function A(a,b){for(;;){let c=a.next(),d=b.next();if(c.done&&d.done)return!0;if(c.done||d.done||!Object.is(c.value,d.value))return!1}}function B(a){if("[object Object]"!==Object.prototype.toString.call(a))return!1;let b=Object.getPrototypeOf(a);return null===b||null===Object.getPrototypeOf(b)}l=new WeakMap,m=new WeakMap,n=new WeakMap,a.s(["$",0,y,"W",0,function(a){let[b,c]=a(),d=(0,o.f)();return(...a)=>{b(...a),d.dispose(),d.microTask(c)}},"o",0,z],825720);var C=a.i(397701),D=Object.defineProperty,E=(a,b,c)=>{let d;return(d="symbol"!=typeof b?b+"":b)in a?D(a,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):a[d]=c,c},F=((b=F||{})[b.Push=0]="Push",b[b.Pop=1]="Pop",b);let G={0(a,b){let c=b.id,d=a.stack,e=a.stack.indexOf(c);if(-1!==e){let b=a.stack.slice();return b.splice(e,1),b.push(c),d=b,{...a,stack:d}}return{...a,stack:[...a.stack,c]}},1(a,b){let c=b.id,d=a.stack.indexOf(c);if(-1===d)return a;let e=a.stack.slice();return e.splice(d,1),{...a,stack:e}}};class H extends y{constructor(){super(...arguments),E(this,"actions",{push:a=>this.send({type:0,id:a}),pop:a=>this.send({type:1,id:a})}),E(this,"selectors",{isTop:(a,b)=>a.stack[a.stack.length-1]===b,inStack:(a,b)=>a.stack.includes(b)})}static new(){return new H({stack:[]})}reduce(a,b){return(0,C.f)(b.type,G,a,b)}}let I=new r(()=>H.new());a.s(["R",0,F,"l",0,I],341650);var J=a.i(313027),K=a.i(914189);function L(a,b,c=z){return(0,J.useSyncExternalStoreWithSelector)((0,K.f)(b=>a.subscribe(M,b)),(0,K.f)(()=>a.state),(0,K.f)(()=>a.state),(0,K.f)(b),c)}function M(a){return a}a.s(["f",0,L],140407);var N=a.i(835696);function O(a,b){let c=(0,q.useId)(),d=I.get(b),[e,f]=L(d,(0,q.useCallback)(a=>[d.selectors.isTop(a,c),d.selectors.inStack(a,c)],[d,c]));return(0,N.f)(()=>{if(a)return d.actions.push(c),()=>d.actions.pop(c)},[d,a,c]),!!a&&(!f||e)}a.s(["f",0,O],929644);let P=new Map,Q=new Map;function R(a){var b;let c=null!=(b=Q.get(a))?b:0;return Q.set(a,c+1),0!==c?()=>S(a):(P.set(a,{"aria-hidden":a.getAttribute("aria-hidden"),inert:a.inert}),a.setAttribute("aria-hidden","true"),a.inert=!0,()=>S(a))}function S(a){var b;let c=null!=(b=Q.get(a))?b:1;if(1===c?Q.delete(a):Q.set(a,c-1),1!==c)return;let d=P.get(a);d&&(null===d["aria-hidden"]?a.removeAttribute("aria-hidden"):a.setAttribute("aria-hidden",d["aria-hidden"]),a.inert=d.inert,P.delete(a))}a.s(["f",0,function(a,{allowed:b,disallowed:c}={}){let d=O(a,"inert-others");(0,N.f)(()=>{var a,e;if(!d)return;let f=(0,o.f)();for(let b of null!=(a=null==c?void 0:c())?a:[])b&&f.add(R(b));let g=null!=(e=null==b?void 0:b())?e:[];for(let a of g){if(!a)continue;let b=(0,p.o)(a);if(!b)continue;let c=a.parentElement;for(;c&&c!==b.body;){for(let a of c.children)g.some(b=>a.contains(b))||f.add(R(a));c=c.parentElement}}return f.dispose},[d,b,c])}],684653);var T=a.i(813581),U=a.i(941444);a.s(["f",0,function(a,b,c){let d=(0,U.f)(a=>{let b=a.getBoundingClientRect();0===b.x&&0===b.y&&0===b.width&&0===b.height&&c()});(0,q.useEffect)(()=>{if(!a)return;let c=null===b?null:T.F(b)?b:b.current;if(!c)return;let e=(0,o.f)();if("u">typeof ResizeObserver){let a=new ResizeObserver(()=>d.current(c));a.observe(c),e.add(()=>a.disconnect())}if("u">typeof IntersectionObserver){let a=new IntersectionObserver(()=>d.current(c));a.observe(c),e.add(()=>a.disconnect())}return()=>e.dispose()},[b,d,a])}],877891);let V=["[contentEditable=true]","[tabindex]","a[href]","area[href]","button:not([disabled])","iframe","input:not([disabled])","select:not([disabled])","details>summary","textarea:not([disabled])"].map(a=>`${a}:not([tabindex='-1'])`).join(","),W=["[data-autofocus]"].map(a=>`${a}:not([tabindex='-1'])`).join(",");var X=((c=X||{})[c.First=1]="First",c[c.Previous=2]="Previous",c[c.Next=4]="Next",c[c.Last=8]="Last",c[c.WrapAround=16]="WrapAround",c[c.NoScroll=32]="NoScroll",c[c.AutoFocus=64]="AutoFocus",c),Y=((d=Y||{})[d.Error=0]="Error",d[d.Overflow=1]="Overflow",d[d.Success=2]="Success",d[d.Underflow=3]="Underflow",d),Z=((e=Z||{})[e.Previous=-1]="Previous",e[e.Next=1]="Next",e);function $(a=document.body){return null==a?[]:Array.from(a.querySelectorAll(V)).sort((a,b)=>Math.sign((a.tabIndex||Number.MAX_SAFE_INTEGER)-(b.tabIndex||Number.MAX_SAFE_INTEGER)))}var _=((f=_||{})[f.Strict=0]="Strict",f[f.Loose=1]="Loose",f);function aa(a,b=0){var c;return a!==(null==(c=(0,p.o)(a))?void 0:c.body)&&(0,C.f)(b,{0:()=>a.matches(V),1(){let b=a;for(;null!==b;){if(b.matches(V))return!0;b=b.parentElement}return!1}})}var ab=((g=ab||{})[g.Keyboard=0]="Keyboard",g[g.Mouse=1]="Mouse",g);function ac(a){null==a||a.focus({preventScroll:!0})}function ad(a,b=a=>a){return a.slice().sort((a,c)=>{let d=b(a),e=b(c);if(null===d||null===e)return 0;let f=d.compareDocumentPosition(e);return f&Node.DOCUMENT_POSITION_FOLLOWING?-1:f&Node.DOCUMENT_POSITION_PRECEDING?1:0})}function ae(a,b,{sorted:c=!0,relativeTo:d=null,skipElements:e=[]}={}){var f,g,h;let i=Array.isArray(a)?a.length>0?(0,p.g)(a[0]):document:(0,p.g)(a),j=Array.isArray(a)?c?ad(a):a:64&b?function(a=document.body){return null==a?[]:Array.from(a.querySelectorAll(W)).sort((a,b)=>Math.sign((a.tabIndex||Number.MAX_SAFE_INTEGER)-(b.tabIndex||Number.MAX_SAFE_INTEGER)))}(a):$(a);e.length>0&&j.length>1&&(j=j.filter(a=>!e.some(b=>null!=b&&"current"in b?(null==b?void 0:b.current)===a:b===a))),d=null!=d?d:null==i?void 0:i.activeElement;let k=(()=>{if(5&b)return 1;if(10&b)return -1;throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")})(),l=(()=>{if(1&b)return 0;if(2&b)return Math.max(0,j.indexOf(d))-1;if(4&b)return Math.max(0,j.indexOf(d))+1;if(8&b)return j.length-1;throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")})(),m=32&b?{preventScroll:!0}:{},n=0,o=j.length,q;do{if(n>=o||n+o<=0)return 0;let a=l+n;if(16&b)a=(a+o)%o;else{if(a<0)return 3;if(a>=o)return 1}null==(q=j[a])||q.focus(m),n+=k}while(q!==(0,p.z)(q))return 6&b&&null!=(h=null==(g=null==(f=q)?void 0:f.matches)?void 0:g.call(f,"textarea,input"))&&h&&q.select(),2}function af(){return/iPhone/gi.test(window.navigator.platform)||/Mac/gi.test(window.navigator.platform)&&window.navigator.maxTouchPoints>0}function ag(){return af()||/Android/gi.test(window.navigator.userAgent)}function ah(a,b,c,d){let e=(0,U.f)(c);(0,q.useEffect)(()=>{if(a)return document.addEventListener(b,c,d),()=>document.removeEventListener(b,c,d);function c(a){e.current(a)}},[a,b,d])}function ai(a,b,c,d){let e=(0,U.f)(c);(0,q.useEffect)(()=>{if(a)return window.addEventListener(b,c,d),()=>window.removeEventListener(b,c,d);function c(a){e.current(a)}},[a,b,d])}function aj(a){let b={};for(let c of a)Object.assign(b,c(b));return b}"u">typeof window&&"u">typeof document&&(document.addEventListener("keydown",a=>{a.metaKey||a.altKey||a.ctrlKey||(document.documentElement.dataset.headlessuiFocusVisible="")},!0),document.addEventListener("click",a=>{1===a.detail?delete document.documentElement.dataset.headlessuiFocusVisible:0===a.detail&&(document.documentElement.dataset.headlessuiFocusVisible="")},!0)),a.s(["R",0,ae,"T",0,ad,"W",0,function(a){(0,o.f)().nextFrame(()=>{let b=(0,p.z)(a);b&&T.N(b)&&!aa(b,0)&&ac(a)})},"a",0,ac,"b",0,X,"c",0,V,"d",0,aa,"e",0,function(a,b,c=null===a?document.body:(0,p.g)(a)){return ae($(c),b,{relativeTo:a})},"f",0,Y,"m",0,_],652265),a.s(["f",0,ah],22357),a.s(["f",0,ai],401141),a.s(["f",0,function(a,b,c){let d=(0,U.f)(c),e=(0,q.useCallback)(function(a,c){if(a.defaultPrevented)return;let e=c(a);if(null!==e&&e.getRootNode().contains(e)&&e.isConnected){for(let c of function a(b){return"function"==typeof b?a(b()):Array.isArray(b)||b instanceof Set?b:[b]}(b))if(null!==c&&(c.contains(e)||a.composed&&a.composedPath().includes(c)))return;return aa(e,_.Loose)||-1===e.tabIndex||a.preventDefault(),d.current(a,e)}},[d,b]),f=(0,q.useRef)(null);ah(a,"pointerdown",a=>{var b,c;ag()||(f.current=(null==(c=null==(b=a.composedPath)?void 0:b.call(a))?void 0:c[0])||a.target)},!0),ah(a,"pointerup",a=>{if(ag()||!f.current)return;let b=f.current;return f.current=null,e(a,()=>b)},!0);let g=(0,q.useRef)({x:0,y:0});ah(a,"touchstart",a=>{g.current.x=a.touches[0].clientX,g.current.y=a.touches[0].clientY},!0),ah(a,"touchend",a=>{let b={x:a.changedTouches[0].clientX,y:a.changedTouches[0].clientY};if(!(Math.abs(b.x-g.current.x)>=30||Math.abs(b.y-g.current.y)>=30))return e(a,()=>T.N(a.target)?a.target:null)},!0),ai(a,"blur",a=>e(a,()=>T.I(window.document.activeElement)?window.document.activeElement:null),!0)}],952744),a.s(["f",0,function(...a){return(0,q.useMemo)(()=>(0,p.o)(...a),[...a])}],605083);let ak=(j=()=>new Map,k={PUSH(a,b){var c;let d=null!=(c=this.get(a))?c:{doc:a,count:0,d:(0,o.f)(),meta:new Set,computedMeta:{}};return d.count++,d.meta.add(b),d.computedMeta=aj(d.meta),this.set(a,d),this},POP(a,b){let c=this.get(a);return c&&(c.count--,c.meta.delete(b),c.computedMeta=aj(c.meta)),this},SCROLL_PREVENT(a){let b,c={doc:a.doc,d:a.d,meta:()=>a.computedMeta},d=[af()?{before({doc:a,d:b,meta:c}){function d(a){for(let b of c().containers)for(let c of b())if(c.contains(a))return!0;return!1}b.microTask(()=>{var c;if("auto"!==window.getComputedStyle(a.documentElement).scrollBehavior){let c=(0,o.f)();c.style(a.documentElement,"scrollBehavior","auto"),b.add(()=>b.microTask(()=>c.dispose()))}let e=null!=(c=window.scrollY)?c:window.pageYOffset,f=null;b.addEventListener(a,"click",b=>{if(T.N(b.target))try{let c=b.target.closest("a");if(!c)return;let{hash:e}=new URL(c.href),g=a.querySelector(e);T.N(g)&&!d(g)&&(f=g)}catch{}},!0),b.group(c=>{b.addEventListener(a,"touchstart",a=>{if(c.dispose(),T.N(a.target)&&T.E(a.target))if(d(a.target)){let b=a.target;for(;b.parentElement&&d(b.parentElement);)b=b.parentElement;c.style(b,"overscrollBehavior","contain")}else c.style(a.target,"touchAction","none")})}),b.addEventListener(a,"touchmove",a=>{if(T.N(a.target)&&!T.k(a.target))if(d(a.target)){let b=a.target;for(;b.parentElement&&""!==b.dataset.headlessuiPortal&&!(b.scrollHeight>b.clientHeight||b.scrollWidth>b.clientWidth);)b=b.parentElement;""===b.dataset.headlessuiPortal&&a.preventDefault()}else a.preventDefault()},{passive:!1}),b.add(()=>{var a;e!==(null!=(a=window.scrollY)?a:window.pageYOffset)&&window.scrollTo(0,e),f&&f.isConnected&&(f.scrollIntoView({block:"nearest"}),f=null)})})}}:{},{before({doc:a}){var c;let d=a.documentElement;b=Math.max(0,(null!=(c=a.defaultView)?c:window).innerWidth-d.clientWidth)},after({doc:a,d:c}){let d=a.documentElement,e=Math.max(0,d.clientWidth-d.offsetWidth),f=Math.max(0,b-e);c.style(d,"paddingRight",`${f}px`)}},{before({doc:a,d:b}){b.style(a.documentElement,"overflow","hidden")}}];d.forEach(({before:a})=>null==a?void 0:a(c)),d.forEach(({after:a})=>null==a?void 0:a(c))},SCROLL_ALLOW({d:a}){a.dispose()},TEARDOWN({doc:a}){this.delete(a)}},h=j(),i=new Set,{getSnapshot:()=>h,subscribe:a=>(i.add(a),()=>i.delete(a)),dispatch(a,...b){let c=k[a].call(h,...b);c&&(h=c,i.forEach(a=>a()))}});ak.subscribe(()=>{let a=ak.getSnapshot(),b=new Map;for(let[c]of a)b.set(c,c.documentElement.style.overflow);for(let c of a.values()){let a="hidden"===b.get(c.doc),d=0!==c.count;(d&&!a||!d&&a)&&ak.dispatch(c.count>0?"SCROLL_PREVENT":"SCROLL_ALLOW",c),0===c.count&&ak.dispatch("TEARDOWN",c)}}),a.s(["f",0,function(a,b,c=()=>[document.body]){!function(a,b,c=()=>({containers:[]})){let d=(0,q.useSyncExternalStore)(ak.subscribe,ak.getSnapshot,ak.getSnapshot),e=b?d.get(b):void 0;e&&e.count,(0,N.f)(()=>{if(!(!b||!a))return ak.dispatch("PUSH",b,c),()=>ak.dispatch("POP",b,c)},[a,b])}(O(a,"scroll-lock"),b,a=>{var b;return{containers:[...null!=(b=a.containers)?b:[],c]}})}],101852)},526599,a=>{var b=a.i(271645),c=a.i(368578),d=a.i(914189);a.s(["f",0,function(a){let e=(0,d.f)(a),f=(0,b.useRef)(!1);(0,b.useEffect)(()=>(f.current=!1,()=>{f.current=!0,(0,c.f)(()=>{f.current&&e()})}),[e])}])},178677,a=>{var b=a.i(271645),c=a.i(80758);a.s(["f",0,function(){let a,d=(a="u"<typeof document,"useSyncExternalStore"in b&&(0,b.useSyncExternalStore)(()=>()=>{},()=>!1,()=>!a)),[e,f]=b.useState(c.f.isHandoffComplete);return e&&!1===c.f.isHandoffComplete&&f(!1),b.useEffect(()=>{!0!==e&&f(!0)},[e]),b.useEffect(()=>c.f.handoff(),[]),!d&&e}])},255743,a=>{var b=a.i(271645);a.s(["f",0,function(a){return(0,b.useMemo)(()=>a,Object.values(a))}])},294316,a=>{var b=a.i(271645),c=a.i(914189);let d=Symbol();a.s(["V",0,function(...a){let e=(0,b.useRef)(a);(0,b.useEffect)(()=>{e.current=a},[a]);let f=(0,c.f)(a=>{for(let b of e.current)null!=b&&("function"==typeof b?b(a):b.current=a)});return a.every(a=>null==a||(null==a?void 0:a[d]))?void 0:f},"f",0,function(a,b=!0){return Object.assign(a,{[d]:b})}])},83733,233137,a=>{let b,c;var d,e,f=a.i(247167),g=a.i(271645),h=a.i(544508),i=a.i(746725),j=a.i(835696);void 0!==f.default&&"u">typeof globalThis&&"u">typeof Element&&(null==(d=null==f.default?void 0:f.default.env)?void 0:d.NODE_ENV)==="test"&&void 0===(null==(e=null==Element?void 0:Element.prototype)?void 0:e.getAnimations)&&(Element.prototype.getAnimations=function(){return console.warn(["Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.","Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.","","Example usage:","```js","import { mockAnimationsApi } from 'jsdom-testing-mocks'","mockAnimationsApi()","```"].join(`
`)),[]});var k=((b=k||{})[b.None=0]="None",b[b.Closed=1]="Closed",b[b.Enter=2]="Enter",b[b.Leave=4]="Leave",b);a.s(["S",0,function(a,b,c,d){let[e,f]=(0,g.useState)(c),{hasFlag:k,addFlag:l,removeFlag:m}=function(a=0){let[b,c]=(0,g.useState)(a),d=(0,g.useCallback)(a=>c(a),[]),e=(0,g.useCallback)(a=>c(b=>b|a),[]),f=(0,g.useCallback)(a=>(b&a)===a,[b]);return{flags:b,setFlag:d,addFlag:e,hasFlag:f,removeFlag:(0,g.useCallback)(a=>c(b=>b&~a),[]),toggleFlag:(0,g.useCallback)(a=>c(b=>b^a),[])}}(a&&e?3:0),n=(0,g.useRef)(!1),o=(0,g.useRef)(!1),p=(0,i.f)();return(0,j.f)(()=>{var e;if(a){if(c&&f(!0),!b){c&&l(3);return}return null==(e=null==d?void 0:d.start)||e.call(d,c),function(a,{prepare:b,run:c,done:d,inFlight:e}){let f=(0,h.f)();return function(a,{inFlight:b,prepare:c}){if(null!=b&&b.current)return c();let d=a.style.transition;a.style.transition="none",c(),a.offsetHeight,a.style.transition=d}(a,{prepare:b,inFlight:e}),f.nextFrame(()=>{c(),f.requestAnimationFrame(()=>{f.add(function(a,b){var c,d;let e=(0,h.f)();if(!a)return e.dispose;let f=!1;e.add(()=>{f=!0});let g=null!=(d=null==(c=a.getAnimations)?void 0:c.call(a).filter(a=>a instanceof CSSTransition))?d:[];return 0===g.length?b():Promise.allSettled(g.map(a=>a.finished)).then(()=>{f||b()}),e.dispose}(a,d))})}),f.dispose}(b,{inFlight:n,prepare(){o.current?o.current=!1:o.current=n.current,n.current=!0,o.current||(c?(l(3),m(4)):(l(4),m(2)))},run(){o.current?c?(m(3),l(4)):(m(4),l(3)):c?m(1):l(1)},done(){var a,e,g,h;o.current&&(null!=(h=null==(g=(e=b).getAnimations)?void 0:g.call(e))?h:[]).some(a=>a instanceof CSSTransition&&"finished"!==a.playState)||(n.current=!1,m(7),c||f(!1),null==(a=null==d?void 0:d.end)||a.call(d,c))}})}},[a,c,b,p]),a?[e,{closed:k(1),enter:k(2),leave:k(4),transition:k(2)||k(4)}]:[c,{closed:void 0,enter:void 0,leave:void 0,transition:void 0}]},"p",0,function(a){let b={};for(let c in a)!0===a[c]&&(b[`data-${c}`]="");return b}],83733);let l=(0,g.createContext)(null);l.displayName="OpenClosedContext";var m=((c=m||{})[c.Open=1]="Open",c[c.Closed=2]="Closed",c[c.Closing=4]="Closing",c[c.Opening=8]="Opening",c);a.s(["A",0,m,"N",0,function(){return(0,g.useContext)(l)},"P",0,function({children:a}){return g.default.createElement(l.Provider,{value:null},a)},"z",0,function({value:a,children:b}){return g.default.createElement(l.Provider,{value:a},b)}],233137)},601893,a=>{var b=a.i(271645);let c=(0,b.createContext)(void 0);a.s(["f",0,function(){return(0,b.useContext)(c)}])},2788,a=>{let b;var c=a.i(700020),d=((b=d||{})[b.None=1]="None",b[b.Focusable=2]="Focusable",b[b.Hidden=4]="Hidden",b);let e=(0,c.t)(function(a,b){var d;let{features:e=1,...f}=a,g={ref:b,"aria-hidden":(2&e)==2||(null!=(d=f["aria-hidden"])?d:void 0),hidden:(4&e)==4||void 0,style:{position:"fixed",top:1,left:1,width:1,height:0,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",borderWidth:"0",...(4&e)==4&&(2&e)!=2&&{display:"none"}}};return(0,c.n)()({ourProps:g,theirProps:f,slot:{},defaultTag:"span",name:"Hidden"})});a.s(["X",0,d,"g",0,e])},496629,a=>{var b=a.i(271645);let c=(0,b.createContext)(!1);a.s(["d",0,function(a){return b.default.createElement(c.Provider,{value:a.force},a.children)},"e",0,function(){return(0,b.useContext)(c)}])},732607,a=>{a.s(["f",0,function(...a){return Array.from(new Set(a.flatMap(a=>"string"==typeof a?a.split(" "):[]))).filter(Boolean).join(" ")}])},813581,a=>{function b(a){return"object"==typeof a&&null!==a&&"nodeType"in a}function c(a){return b(a)&&"tagName"in a}function d(a){return c(a)&&"accessKey"in a}a.s(["D",0,function(a){return d(a)&&"LEGEND"===a.nodeName},"E",0,function(a){return c(a)&&"style"in a},"F",0,d,"I",0,function(a){return d(a)&&"IFRAME"===a.nodeName},"J",0,function(a){return d(a)&&"FIELDSET"===a.nodeName},"M",0,function(a){return d(a)&&"LABEL"===a.nodeName},"N",0,function(a){return c(a)&&"tabIndex"in a},"W",0,function(a){return!!c(a)&&a.matches('a[href],audio[controls],button,details,embed,iframe,img[usemap],input:not([type="hidden"]),label,select,textarea,video[controls]')},"k",0,function(a){return d(a)&&"INPUT"===a.nodeName},"m",0,c,"t",0,b])},80758,a=>{var b=Object.defineProperty,c=(a,c,d)=>{let e;return(e="symbol"!=typeof c?c+"":c)in a?b(a,e,{enumerable:!0,configurable:!0,writable:!0,value:d}):a[e]=d,d};let d=new class{constructor(){c(this,"current",this.detect()),c(this,"handoffState","pending"),c(this,"currentId",0)}set(a){this.current!==a&&(this.handoffState="pending",this.currentId=0,this.current=a)}reset(){this.set(this.detect())}nextId(){return++this.currentId}get isServer(){return"server"===this.current}get isClient(){return"client"===this.current}detect(){return"u"<typeof window||"u"<typeof document?"server":"client"}handoff(){"pending"===this.handoffState&&(this.handoffState="complete")}get isHandoffComplete(){return"complete"===this.handoffState}};a.s(["f",0,d])},397701,a=>{a.s(["f",0,function a(b,c,...d){if(b in c){let a=c[b];return"function"==typeof a?a(...d):a}let e=Error(`Tried to handle "${b}" but there is no handler defined. Only defined handlers are: ${Object.keys(c).map(a=>`"${a}"`).join(", ")}.`);throw Error.captureStackTrace&&Error.captureStackTrace(e,a),e}])},402155,a=>{var b=a.i(80758);function c(a){var c,d;return b.f.isServer?null:null==a?document:null!=(d=null==(c=null==a?void 0:a.getRootNode)?void 0:c.call(a))?d:document}function d(a){var b,d;return null!=(d=null==(b=c(a))?void 0:b.activeElement)?d:null}a.s(["M",0,function(a){return d(a)===a},"g",0,c,"o",0,function(a){var c;return b.f.isServer?null:null==a?document:null!=(c=null==a?void 0:a.ownerDocument)?c:document},"z",0,d])},700020,a=>{let b,c;var d=a.i(271645),e=a.i(732607),f=a.i(397701),g=((b=g||{})[b.None=0]="None",b[b.RenderStrategy=1]="RenderStrategy",b[b.Static=2]="Static",b),h=((c=h||{})[c.Unmount=0]="Unmount",c[c.Hidden=1]="Hidden",c);function i(a,b={},c,f,g){let{as:h=c,children:j,refName:o="ref",...p}=m(a,["unmount","static"]),q=void 0!==a.ref?{[o]:a.ref}:{},r="function"==typeof j?j(b):j;r=function a(b){if(null!=b&&b.$$typeof===Symbol.for("react.lazy")){let c=b._payload;if(null!=c&&"fulfilled"===c.status)return a(c.value)}return b}(r),"className"in p&&p.className&&"function"==typeof p.className&&(p.className=p.className(b)),p["aria-labelledby"]&&p["aria-labelledby"]===p.id&&(p["aria-labelledby"]=void 0);let s={};if(b){let a=!1,c=[];for(let[d,e]of Object.entries(b))"boolean"==typeof e&&(a=!0),!0===e&&c.push(d.replace(/([A-Z])/g,a=>`-${a.toLowerCase()}`));if(a)for(let a of(s["data-headlessui-state"]=c.join(" "),c))s[`data-${a}`]=""}if(n(h)&&(Object.keys(l(p)).length>0||Object.keys(l(s)).length>0))if(!(0,d.isValidElement)(r)||Array.isArray(r)&&r.length>1||n(r.type)){if(Object.keys(l(p)).length>0)throw Error(['Passing props on "Fragment"!',"",`The current component <${f} /> is rendering a "Fragment".`,"However we need to passthrough the following props:",Object.keys(l(p)).concat(Object.keys(l(s))).map(a=>`  - ${a}`).join(`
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
`;a.s(["G",0,d,"S",0,f,"p",0,a=>`var(${a})`])},614595,(a,b,c)=>{var d=a.r(271645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useSyncExternalStore,g=d.useRef,h=d.useEffect,i=d.useMemo,j=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,k){var l=g(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=f(a,(l=i(function(){function a(a){if(!h){if(h=!0,f=a,a=d(a),void 0!==k&&m.hasValue){var b=m.value;if(k(b,a))return g=b}return g=a}if(b=g,e(f,a))return b;var c=d(a);return void 0!==k&&k(b,c)?(f=a,b):(f=a,g=c)}var f,g,h=!1,i=void 0===c?null:c;return[function(){return a(b())},null===i?void 0:function(){return a(i())}]},[b,c,d,k]))[0],l[1]);return h(function(){m.hasValue=!0,m.value=n},[n]),j(n),n}},313027,(a,b,c)=>{b.exports=a.r(614595)}]);})()