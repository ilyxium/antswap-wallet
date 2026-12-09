(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,635307,a=>{var b=a.i(271645),c=a.i(174080),d=a.i(746725),e=a.i(914189),f=a.i(526599),g=a.i(605083),h=a.i(178677),i=a.i(294316),j=a.i(496629),k=a.i(80758),l=a.i(700020);let m=b.Fragment,n=(0,l.t)(function(a,e){let{ownerDocument:n=null,...o}=a,r=(0,b.useRef)(null),s=(0,i.V)((0,i.f)(a=>{r.current=a}),e),t=(0,g.f)(r.current),u=function(a){let c=(0,j.e)(),d=(0,b.useContext)(p),[e,f]=(0,b.useState)(()=>{var b;if(!c&&null!==d)return null!=(b=d.current)?b:null;if(k.f.isServer)return null;let e=null==a?void 0:a.getElementById("headlessui-portal-root");if(e)return e;if(null===a)return null;let f=a.createElement("div");return f.setAttribute("id","headlessui-portal-root"),a.body.appendChild(f)});return(0,b.useEffect)(()=>{null!==e&&(null!=a&&a.body.contains(e)||null==a||a.body.appendChild(e))},[e,a]),(0,b.useEffect)(()=>{c||null!==d&&f(d.current)},[d,f,c]),e}(null!=n?n:t),v=(0,b.useContext)(q),w=(0,d.f)(),x=(0,h.f)(),y=(0,l.n)();return(0,f.f)(()=>{var a;u&&u.childNodes.length<=0&&(null==(a=u.parentElement)||a.removeChild(u))}),u&&x?(0,c.createPortal)(b.default.createElement("div",{"data-headlessui-portal":"",ref:a=>{w.dispose(),v&&a&&w.add(v.register(a))}},y({ourProps:{ref:s},theirProps:o,slot:{},defaultTag:m,name:"Portal"})),u):null}),o=b.Fragment,p=(0,b.createContext)(null),q=(0,b.createContext)(null),r=(0,l.t)(function(a,c){let d=(0,i.V)(c),{enabled:e=!0,ownerDocument:f,...g}=a,h=(0,l.n)();return e?b.default.createElement(n,{...g,ownerDocument:f,ref:d}):h({ourProps:{ref:d},theirProps:g,slot:{},defaultTag:m,name:"Portal"})}),s=(0,l.t)(function(a,c){let{target:d,...e}=a,f={ref:(0,i.V)(c)},g=(0,l.n)();return b.default.createElement(p.Provider,{value:d},g({ourProps:f,theirProps:e,defaultTag:o,name:"Popover.Group"}))}),t=Object.assign(r,{Group:s});a.s(["U",0,function(){let a=(0,b.useContext)(q),c=(0,b.useRef)([]),d=(0,e.f)(b=>(c.current.push(b),a&&a.register(b),()=>f(b))),f=(0,e.f)(b=>{let d=c.current.indexOf(b);-1!==d&&c.current.splice(d,1),a&&a.unregister(b)}),g=(0,b.useMemo)(()=>({register:d,unregister:f,portals:c}),[d,f,c]);return[c,(0,b.useMemo)(()=>function({children:a}){return b.default.createElement(q.Provider,{value:g},a)},[g])]},"n",0,s,"z",0,t])},684653,825720,341650,140407,929644,877891,652265,22357,401141,952744,605083,101852,a=>{let b,c,d,e,f,g,h,i;var j,k,l,m,n,o=a.i(544508),p=a.i(402155),q=a.i(271645);class r extends Map{constructor(a){super(),this.factory=a}get(a){let b=super.get(a);return void 0===b&&(b=this.factory(a),this.set(a,b)),b}}var s=a.i(80758),t=Object.defineProperty,u=(a,b,c)=>{if(!b.has(a))throw TypeError("Cannot "+c)},v=(a,b,c)=>(u(a,b,"read from private field"),c?c.call(a):b.get(a)),w=(a,b,c)=>{if(b.has(a))throw TypeError("Cannot add the same private member more than once");b instanceof WeakSet?b.add(a):b.set(a,c)},x=(a,b,c,d)=>(u(a,b,"write to private field"),d?d.call(a,c):b.set(a,c),c);class y{constructor(a){var b,c;let d;w(this,l,{}),w(this,m,new r(()=>new Set)),w(this,n,new Set),b="disposables",c=(0,o.f)(),(d="symbol"!=typeof b?b+"":b)in this?t(this,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):this[d]=c,x(this,l,a),s.f.isServer&&this.disposables.microTask(()=>{this.dispose()})}dispose(){this.disposables.dispose()}get state(){return v(this,l)}subscribe(a,b){if(s.f.isServer)return()=>{};let c={selector:a,callback:b,current:a(v(this,l))};return v(this,n).add(c),this.disposables.add(()=>{v(this,n).delete(c)})}on(a,b){return s.f.isServer?()=>{}:(v(this,m).get(a).add(b),this.disposables.add(()=>{v(this,m).get(a).delete(b)}))}send(a){let b=this.reduce(v(this,l),a);if(b!==v(this,l)){for(let a of(x(this,l,b),v(this,n))){let b=a.selector(v(this,l));z(a.current,b)||(a.current=b,a.callback(b))}for(let b of v(this,m).get(a.type))b(v(this,l),a)}}}function z(a,b){return!!Object.is(a,b)||"object"==typeof a&&null!==a&&"object"==typeof b&&null!==b&&(Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&A(a[Symbol.iterator](),b[Symbol.iterator]()):a instanceof Map&&b instanceof Map||a instanceof Set&&b instanceof Set?a.size===b.size&&A(a.entries(),b.entries()):!!(B(a)&&B(b))&&A(Object.entries(a)[Symbol.iterator](),Object.entries(b)[Symbol.iterator]()))}function A(a,b){for(;;){let c=a.next(),d=b.next();if(c.done&&d.done)return!0;if(c.done||d.done||!Object.is(c.value,d.value))return!1}}function B(a){if("[object Object]"!==Object.prototype.toString.call(a))return!1;let b=Object.getPrototypeOf(a);return null===b||null===Object.getPrototypeOf(b)}l=new WeakMap,m=new WeakMap,n=new WeakMap,a.s(["$",0,y,"W",0,function(a){let[b,c]=a(),d=(0,o.f)();return(...a)=>{b(...a),d.dispose(),d.microTask(c)}},"o",0,z],825720);var C=a.i(397701),D=Object.defineProperty,E=(a,b,c)=>{let d;return(d="symbol"!=typeof b?b+"":b)in a?D(a,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):a[d]=c,c},F=((b=F||{})[b.Push=0]="Push",b[b.Pop=1]="Pop",b);let G={0(a,b){let c=b.id,d=a.stack,e=a.stack.indexOf(c);if(-1!==e){let b=a.stack.slice();return b.splice(e,1),b.push(c),d=b,{...a,stack:d}}return{...a,stack:[...a.stack,c]}},1(a,b){let c=b.id,d=a.stack.indexOf(c);if(-1===d)return a;let e=a.stack.slice();return e.splice(d,1),{...a,stack:e}}};class H extends y{constructor(){super(...arguments),E(this,"actions",{push:a=>this.send({type:0,id:a}),pop:a=>this.send({type:1,id:a})}),E(this,"selectors",{isTop:(a,b)=>a.stack[a.stack.length-1]===b,inStack:(a,b)=>a.stack.includes(b)})}static new(){return new H({stack:[]})}reduce(a,b){return(0,C.f)(b.type,G,a,b)}}let I=new r(()=>H.new());a.s(["R",0,F,"l",0,I],341650);var J=a.i(313027),K=a.i(914189);function L(a,b,c=z){return(0,J.useSyncExternalStoreWithSelector)((0,K.f)(b=>a.subscribe(M,b)),(0,K.f)(()=>a.state),(0,K.f)(()=>a.state),(0,K.f)(b),c)}function M(a){return a}a.s(["f",0,L],140407);var N=a.i(835696);function O(a,b){let c=(0,q.useId)(),d=I.get(b),[e,f]=L(d,(0,q.useCallback)(a=>[d.selectors.isTop(a,c),d.selectors.inStack(a,c)],[d,c]));return(0,N.f)(()=>{if(a)return d.actions.push(c),()=>d.actions.pop(c)},[d,a,c]),!!a&&(!f||e)}a.s(["f",0,O],929644);let P=new Map,Q=new Map;function R(a){var b;let c=null!=(b=Q.get(a))?b:0;return Q.set(a,c+1),0!==c?()=>S(a):(P.set(a,{"aria-hidden":a.getAttribute("aria-hidden"),inert:a.inert}),a.setAttribute("aria-hidden","true"),a.inert=!0,()=>S(a))}function S(a){var b;let c=null!=(b=Q.get(a))?b:1;if(1===c?Q.delete(a):Q.set(a,c-1),1!==c)return;let d=P.get(a);d&&(null===d["aria-hidden"]?a.removeAttribute("aria-hidden"):a.setAttribute("aria-hidden",d["aria-hidden"]),a.inert=d.inert,P.delete(a))}a.s(["f",0,function(a,{allowed:b,disallowed:c}={}){let d=O(a,"inert-others");(0,N.f)(()=>{var a,e;if(!d)return;let f=(0,o.f)();for(let b of null!=(a=null==c?void 0:c())?a:[])b&&f.add(R(b));let g=null!=(e=null==b?void 0:b())?e:[];for(let a of g){if(!a)continue;let b=(0,p.o)(a);if(!b)continue;let c=a.parentElement;for(;c&&c!==b.body;){for(let a of c.children)g.some(b=>a.contains(b))||f.add(R(a));c=c.parentElement}}return f.dispose},[d,b,c])}],684653);var T=a.i(813581),U=a.i(941444);a.s(["f",0,function(a,b,c){let d=(0,U.f)(a=>{let b=a.getBoundingClientRect();0===b.x&&0===b.y&&0===b.width&&0===b.height&&c()});(0,q.useEffect)(()=>{if(!a)return;let c=null===b?null:T.F(b)?b:b.current;if(!c)return;let e=(0,o.f)();if("u">typeof ResizeObserver){let a=new ResizeObserver(()=>d.current(c));a.observe(c),e.add(()=>a.disconnect())}if("u">typeof IntersectionObserver){let a=new IntersectionObserver(()=>d.current(c));a.observe(c),e.add(()=>a.disconnect())}return()=>e.dispose()},[b,d,a])}],877891);let V=["[contentEditable=true]","[tabindex]","a[href]","area[href]","button:not([disabled])","iframe","input:not([disabled])","select:not([disabled])","details>summary","textarea:not([disabled])"].map(a=>`${a}:not([tabindex='-1'])`).join(","),W=["[data-autofocus]"].map(a=>`${a}:not([tabindex='-1'])`).join(",");var X=((c=X||{})[c.First=1]="First",c[c.Previous=2]="Previous",c[c.Next=4]="Next",c[c.Last=8]="Last",c[c.WrapAround=16]="WrapAround",c[c.NoScroll=32]="NoScroll",c[c.AutoFocus=64]="AutoFocus",c),Y=((d=Y||{})[d.Error=0]="Error",d[d.Overflow=1]="Overflow",d[d.Success=2]="Success",d[d.Underflow=3]="Underflow",d),Z=((e=Z||{})[e.Previous=-1]="Previous",e[e.Next=1]="Next",e);function $(a=document.body){return null==a?[]:Array.from(a.querySelectorAll(V)).sort((a,b)=>Math.sign((a.tabIndex||Number.MAX_SAFE_INTEGER)-(b.tabIndex||Number.MAX_SAFE_INTEGER)))}var _=((f=_||{})[f.Strict=0]="Strict",f[f.Loose=1]="Loose",f);function aa(a,b=0){var c;return a!==(null==(c=(0,p.o)(a))?void 0:c.body)&&(0,C.f)(b,{0:()=>a.matches(V),1(){let b=a;for(;null!==b;){if(b.matches(V))return!0;b=b.parentElement}return!1}})}var ab=((g=ab||{})[g.Keyboard=0]="Keyboard",g[g.Mouse=1]="Mouse",g);function ac(a){null==a||a.focus({preventScroll:!0})}function ad(a,b=a=>a){return a.slice().sort((a,c)=>{let d=b(a),e=b(c);if(null===d||null===e)return 0;let f=d.compareDocumentPosition(e);return f&Node.DOCUMENT_POSITION_FOLLOWING?-1:f&Node.DOCUMENT_POSITION_PRECEDING?1:0})}function ae(a,b,{sorted:c=!0,relativeTo:d=null,skipElements:e=[]}={}){var f,g,h;let i=Array.isArray(a)?a.length>0?(0,p.g)(a[0]):document:(0,p.g)(a),j=Array.isArray(a)?c?ad(a):a:64&b?function(a=document.body){return null==a?[]:Array.from(a.querySelectorAll(W)).sort((a,b)=>Math.sign((a.tabIndex||Number.MAX_SAFE_INTEGER)-(b.tabIndex||Number.MAX_SAFE_INTEGER)))}(a):$(a);e.length>0&&j.length>1&&(j=j.filter(a=>!e.some(b=>null!=b&&"current"in b?(null==b?void 0:b.current)===a:b===a))),d=null!=d?d:null==i?void 0:i.activeElement;let k=(()=>{if(5&b)return 1;if(10&b)return -1;throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")})(),l=(()=>{if(1&b)return 0;if(2&b)return Math.max(0,j.indexOf(d))-1;if(4&b)return Math.max(0,j.indexOf(d))+1;if(8&b)return j.length-1;throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")})(),m=32&b?{preventScroll:!0}:{},n=0,o=j.length,q;do{if(n>=o||n+o<=0)return 0;let a=l+n;if(16&b)a=(a+o)%o;else{if(a<0)return 3;if(a>=o)return 1}null==(q=j[a])||q.focus(m),n+=k}while(q!==(0,p.z)(q))return 6&b&&null!=(h=null==(g=null==(f=q)?void 0:f.matches)?void 0:g.call(f,"textarea,input"))&&h&&q.select(),2}function af(){return/iPhone/gi.test(window.navigator.platform)||/Mac/gi.test(window.navigator.platform)&&window.navigator.maxTouchPoints>0}function ag(){return af()||/Android/gi.test(window.navigator.userAgent)}function ah(a,b,c,d){let e=(0,U.f)(c);(0,q.useEffect)(()=>{if(a)return document.addEventListener(b,c,d),()=>document.removeEventListener(b,c,d);function c(a){e.current(a)}},[a,b,d])}function ai(a,b,c,d){let e=(0,U.f)(c);(0,q.useEffect)(()=>{if(a)return window.addEventListener(b,c,d),()=>window.removeEventListener(b,c,d);function c(a){e.current(a)}},[a,b,d])}function aj(a){let b={};for(let c of a)Object.assign(b,c(b));return b}"u">typeof window&&"u">typeof document&&(document.addEventListener("keydown",a=>{a.metaKey||a.altKey||a.ctrlKey||(document.documentElement.dataset.headlessuiFocusVisible="")},!0),document.addEventListener("click",a=>{1===a.detail?delete document.documentElement.dataset.headlessuiFocusVisible:0===a.detail&&(document.documentElement.dataset.headlessuiFocusVisible="")},!0)),a.s(["R",0,ae,"T",0,ad,"W",0,function(a){(0,o.f)().nextFrame(()=>{let b=(0,p.z)(a);b&&T.N(b)&&!aa(b,0)&&ac(a)})},"a",0,ac,"b",0,X,"c",0,V,"d",0,aa,"e",0,function(a,b,c=null===a?document.body:(0,p.g)(a)){return ae($(c),b,{relativeTo:a})},"f",0,Y,"m",0,_],652265),a.s(["f",0,ah],22357),a.s(["f",0,ai],401141),a.s(["f",0,function(a,b,c){let d=(0,U.f)(c),e=(0,q.useCallback)(function(a,c){if(a.defaultPrevented)return;let e=c(a);if(null!==e&&e.getRootNode().contains(e)&&e.isConnected){for(let c of function a(b){return"function"==typeof b?a(b()):Array.isArray(b)||b instanceof Set?b:[b]}(b))if(null!==c&&(c.contains(e)||a.composed&&a.composedPath().includes(c)))return;return aa(e,_.Loose)||-1===e.tabIndex||a.preventDefault(),d.current(a,e)}},[d,b]),f=(0,q.useRef)(null);ah(a,"pointerdown",a=>{var b,c;ag()||(f.current=(null==(c=null==(b=a.composedPath)?void 0:b.call(a))?void 0:c[0])||a.target)},!0),ah(a,"pointerup",a=>{if(ag()||!f.current)return;let b=f.current;return f.current=null,e(a,()=>b)},!0);let g=(0,q.useRef)({x:0,y:0});ah(a,"touchstart",a=>{g.current.x=a.touches[0].clientX,g.current.y=a.touches[0].clientY},!0),ah(a,"touchend",a=>{let b={x:a.changedTouches[0].clientX,y:a.changedTouches[0].clientY};if(!(Math.abs(b.x-g.current.x)>=30||Math.abs(b.y-g.current.y)>=30))return e(a,()=>T.N(a.target)?a.target:null)},!0),ai(a,"blur",a=>e(a,()=>T.I(window.document.activeElement)?window.document.activeElement:null),!0)}],952744),a.s(["f",0,function(...a){return(0,q.useMemo)(()=>(0,p.o)(...a),[...a])}],605083);let ak=(j=()=>new Map,k={PUSH(a,b){var c;let d=null!=(c=this.get(a))?c:{doc:a,count:0,d:(0,o.f)(),meta:new Set,computedMeta:{}};return d.count++,d.meta.add(b),d.computedMeta=aj(d.meta),this.set(a,d),this},POP(a,b){let c=this.get(a);return c&&(c.count--,c.meta.delete(b),c.computedMeta=aj(c.meta)),this},SCROLL_PREVENT(a){let b,c={doc:a.doc,d:a.d,meta:()=>a.computedMeta},d=[af()?{before({doc:a,d:b,meta:c}){function d(a){for(let b of c().containers)for(let c of b())if(c.contains(a))return!0;return!1}b.microTask(()=>{var c;if("auto"!==window.getComputedStyle(a.documentElement).scrollBehavior){let c=(0,o.f)();c.style(a.documentElement,"scrollBehavior","auto"),b.add(()=>b.microTask(()=>c.dispose()))}let e=null!=(c=window.scrollY)?c:window.pageYOffset,f=null;b.addEventListener(a,"click",b=>{if(T.N(b.target))try{let c=b.target.closest("a");if(!c)return;let{hash:e}=new URL(c.href),g=a.querySelector(e);T.N(g)&&!d(g)&&(f=g)}catch{}},!0),b.group(c=>{b.addEventListener(a,"touchstart",a=>{if(c.dispose(),T.N(a.target)&&T.E(a.target))if(d(a.target)){let b=a.target;for(;b.parentElement&&d(b.parentElement);)b=b.parentElement;c.style(b,"overscrollBehavior","contain")}else c.style(a.target,"touchAction","none")})}),b.addEventListener(a,"touchmove",a=>{if(T.N(a.target)&&!T.k(a.target))if(d(a.target)){let b=a.target;for(;b.parentElement&&""!==b.dataset.headlessuiPortal&&!(b.scrollHeight>b.clientHeight||b.scrollWidth>b.clientWidth);)b=b.parentElement;""===b.dataset.headlessuiPortal&&a.preventDefault()}else a.preventDefault()},{passive:!1}),b.add(()=>{var a;e!==(null!=(a=window.scrollY)?a:window.pageYOffset)&&window.scrollTo(0,e),f&&f.isConnected&&(f.scrollIntoView({block:"nearest"}),f=null)})})}}:{},{before({doc:a}){var c;let d=a.documentElement;b=Math.max(0,(null!=(c=a.defaultView)?c:window).innerWidth-d.clientWidth)},after({doc:a,d:c}){let d=a.documentElement,e=Math.max(0,d.clientWidth-d.offsetWidth),f=Math.max(0,b-e);c.style(d,"paddingRight",`${f}px`)}},{before({doc:a,d:b}){b.style(a.documentElement,"overflow","hidden")}}];d.forEach(({before:a})=>null==a?void 0:a(c)),d.forEach(({after:a})=>null==a?void 0:a(c))},SCROLL_ALLOW({d:a}){a.dispose()},TEARDOWN({doc:a}){this.delete(a)}},h=j(),i=new Set,{getSnapshot:()=>h,subscribe:a=>(i.add(a),()=>i.delete(a)),dispatch(a,...b){let c=k[a].call(h,...b);c&&(h=c,i.forEach(a=>a()))}});ak.subscribe(()=>{let a=ak.getSnapshot(),b=new Map;for(let[c]of a)b.set(c,c.documentElement.style.overflow);for(let c of a.values()){let a="hidden"===b.get(c.doc),d=0!==c.count;(d&&!a||!d&&a)&&ak.dispatch(c.count>0?"SCROLL_PREVENT":"SCROLL_ALLOW",c),0===c.count&&ak.dispatch("TEARDOWN",c)}}),a.s(["f",0,function(a,b,c=()=>[document.body]){!function(a,b,c=()=>({containers:[]})){let d=(0,q.useSyncExternalStore)(ak.subscribe,ak.getSnapshot,ak.getSnapshot),e=b?d.get(b):void 0;e&&e.count,(0,N.f)(()=>{if(!(!b||!a))return ak.dispatch("PUSH",b,c),()=>ak.dispatch("POP",b,c)},[a,b])}(O(a,"scroll-lock"),b,a=>{var b;return{containers:[...null!=(b=a.containers)?b:[],c]}})}],101852)},526599,a=>{var b=a.i(271645),c=a.i(368578),d=a.i(914189);a.s(["f",0,function(a){let e=(0,d.f)(a),f=(0,b.useRef)(!1);(0,b.useEffect)(()=>(f.current=!1,()=>{f.current=!0,(0,c.f)(()=>{f.current&&e()})}),[e])}])},178677,a=>{var b=a.i(271645),c=a.i(80758);a.s(["f",0,function(){let a,d=(a="u"<typeof document,"useSyncExternalStore"in b&&(0,b.useSyncExternalStore)(()=>()=>{},()=>!1,()=>!a)),[e,f]=b.useState(c.f.isHandoffComplete);return e&&!1===c.f.isHandoffComplete&&f(!1),b.useEffect(()=>{!0!==e&&f(!0)},[e]),b.useEffect(()=>c.f.handoff(),[]),!d&&e}])},83733,233137,a=>{let b,c;var d,e,f=a.i(247167),g=a.i(271645),h=a.i(544508),i=a.i(746725),j=a.i(835696);void 0!==f.default&&"u">typeof globalThis&&"u">typeof Element&&(null==(d=null==f.default?void 0:f.default.env)?void 0:d.NODE_ENV)==="test"&&void 0===(null==(e=null==Element?void 0:Element.prototype)?void 0:e.getAnimations)&&(Element.prototype.getAnimations=function(){return console.warn(["Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.","Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.","","Example usage:","```js","import { mockAnimationsApi } from 'jsdom-testing-mocks'","mockAnimationsApi()","```"].join(`
`)),[]});var k=((b=k||{})[b.None=0]="None",b[b.Closed=1]="Closed",b[b.Enter=2]="Enter",b[b.Leave=4]="Leave",b);a.s(["S",0,function(a,b,c,d){let[e,f]=(0,g.useState)(c),{hasFlag:k,addFlag:l,removeFlag:m}=function(a=0){let[b,c]=(0,g.useState)(a),d=(0,g.useCallback)(a=>c(a),[]),e=(0,g.useCallback)(a=>c(b=>b|a),[]),f=(0,g.useCallback)(a=>(b&a)===a,[b]);return{flags:b,setFlag:d,addFlag:e,hasFlag:f,removeFlag:(0,g.useCallback)(a=>c(b=>b&~a),[]),toggleFlag:(0,g.useCallback)(a=>c(b=>b^a),[])}}(a&&e?3:0),n=(0,g.useRef)(!1),o=(0,g.useRef)(!1),p=(0,i.f)();return(0,j.f)(()=>{var e;if(a){if(c&&f(!0),!b){c&&l(3);return}return null==(e=null==d?void 0:d.start)||e.call(d,c),function(a,{prepare:b,run:c,done:d,inFlight:e}){let f=(0,h.f)();return function(a,{inFlight:b,prepare:c}){if(null!=b&&b.current)return c();let d=a.style.transition;a.style.transition="none",c(),a.offsetHeight,a.style.transition=d}(a,{prepare:b,inFlight:e}),f.nextFrame(()=>{c(),f.requestAnimationFrame(()=>{f.add(function(a,b){var c,d;let e=(0,h.f)();if(!a)return e.dispose;let f=!1;e.add(()=>{f=!0});let g=null!=(d=null==(c=a.getAnimations)?void 0:c.call(a).filter(a=>a instanceof CSSTransition))?d:[];return 0===g.length?b():Promise.allSettled(g.map(a=>a.finished)).then(()=>{f||b()}),e.dispose}(a,d))})}),f.dispose}(b,{inFlight:n,prepare(){o.current?o.current=!1:o.current=n.current,n.current=!0,o.current||(c?(l(3),m(4)):(l(4),m(2)))},run(){o.current?c?(m(3),l(4)):(m(4),l(3)):c?m(1):l(1)},done(){var a,e,g,h;o.current&&(null!=(h=null==(g=(e=b).getAnimations)?void 0:g.call(e))?h:[]).some(a=>a instanceof CSSTransition&&"finished"!==a.playState)||(n.current=!1,m(7),c||f(!1),null==(a=null==d?void 0:d.end)||a.call(d,c))}})}},[a,c,b,p]),a?[e,{closed:k(1),enter:k(2),leave:k(4),transition:k(2)||k(4)}]:[c,{closed:void 0,enter:void 0,leave:void 0,transition:void 0}]},"p",0,function(a){let b={};for(let c in a)!0===a[c]&&(b[`data-${c}`]="");return b}],83733);let l=(0,g.createContext)(null);l.displayName="OpenClosedContext";var m=((c=m||{})[c.Open=1]="Open",c[c.Closed=2]="Closed",c[c.Closing=4]="Closing",c[c.Opening=8]="Opening",c);a.s(["A",0,m,"N",0,function(){return(0,g.useContext)(l)},"P",0,function({children:a}){return g.default.createElement(l.Provider,{value:null},a)},"z",0,function({value:a,children:b}){return g.default.createElement(l.Provider,{value:a},b)}],233137)},496629,a=>{var b=a.i(271645);let c=(0,b.createContext)(!1);a.s(["d",0,function(a){return b.default.createElement(c.Provider,{value:a.force},a.children)},"e",0,function(){return(0,b.useContext)(c)}])},812849,a=>{var b=a.i(166953),c=a.i(81039);let d=Symbol("solana-funding-plugin"),e=Symbol("solana-ledger-plugin");a.s(["S",0,d,"a",0,e,"b",0,({message:a,address:d})=>{let e=a.match(/^URI: (.+)$/m)?.[1];if(!e)throw Error("SIWS message must include a URI");return(0,c.H)({message:a,signerPublicKey:b.e.decode(d),domain:e})},"p",0,({address:a,nonce:b,chain:d})=>(0,c.i)({address:a,nonce:b,domain:window.location.host,uri:window.location.origin,chain:d})])},233794,a=>{var b=a.i(271645),c=a.i(997053),d=a.i(675107),e=a.i(126849),f=a.i(843476),g=a.i(683853),h=a.i(182984),i=a.i(932298);a.i(449972),a.i(437889);var j=a.i(768834);let k=c.z.div`
  text-align: left;
  flex-grow: 1;
`,l=c.z.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex-grow: 1;
`,m=c.z.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  /* for Internet Explorer, Edge */
  -ms-overflow-style: none;

  /* for Firefox */
  scrollbar-width: none;

  /* for Chrome, Safari, and Opera */
  &::-webkit-scrollbar {
    display: none;
  }
`,n=(0,c.z)(m)`
  ${a=>"light"===a.$colorScheme?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;":"dark"===a.$colorScheme?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;":void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
  max-height: 400px;
  overflow-y: auto;
  scrollbar-width: none;
  padding: 3px;
`,o=c.m`
  && {
    width: 100%;
    font-size: 16px;
    line-height: 24px;
    min-height: 56px;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    align-items: center;
    color: var(--privy-color-foreground);

    padding: 10px 12px;
    border: 1px solid var(--privy-color-foreground-4) !important;
    border-radius: var(--privy-border-radius-md);
    transition: background-color 200ms ease;

    cursor: pointer;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      cursor: pointer;
      background-color: var(--privy-color-background-2);
    }
  }
`,p=c.z.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`,q=c.z.button.attrs({className:"login-method-button"})`
  ${o}
`;c.z.a`
  ${o}
`;let r=c.z.div`
  width: 32px;
  height: 32px;
  border-radius: ${a=>a.$fullSize?"0":"4px"};
  background: ${a=>a.$fullSize?"transparent":"var(--privy-color-background-2)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${a=>a.$fullSize?"32px":"18px"};
    height: ${a=>a.$fullSize?"32px":"18px"};
    color: ${a=>a.$fullSize?"inherit":"var(--privy-color-icon-muted)"};
  }
`,s=c.z.div`
  width: 100%;
  height: 100%;
  min-height: inherit;
  display: flex;
  flex-direction: column;
  ${a=>a.$if?"display: none;":""}
`,t=c.z.div`
  width: 100%;
  height: 100%;
  padding: ${a=>a.$withPadding?"64px 0px":"0px"};
`,u=c.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  gap: 12px;
  & h3 {
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
  }
  & p {
    max-width: 300px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }
`,v=(0,b.createContext)({}),w=a=>`privy:${a}:recent-login-method`,x=a=>`privy:${a}:recent-login-wallet-client`,y=a=>`privy:${a}:recent-login-chain-type`,z=(0,j.f)(()=>({isModalOpen:!1,resolvers:null}));(0,j.f)(()=>({}));a.s(["A",0,l,"E",0,t,"G",0,k,"H",0,s,"L",0,q,"R",0,({children:a})=>{let c=(0,g.u)(),[d,i]=(0,b.useState)({});return(0,h.b)("login",{onComplete:({loginAccount:a})=>{a&&"passkey"!==a.type&&"cross_app"!==a.type&&("wallet"!==a.type||"privy"!==a.walletClientType)&&(e.x.put(w(c.id),a.type),"wallet"===a.type?(e.x.put(x(c.id),a.walletClientType),e.x.put(y(c.id),a.chainType),i({accountType:a.type,walletClientType:a.walletClientType,chainType:a.chainType})):(e.x.del(x(c.id)),e.x.del(y(c.id)),i({accountType:a.type})))}}),(0,b.useEffect)(()=>{if(!c.id)return;let a=e.x.get(w(c.id)),b=e.x.get(x(c.id)),d=e.x.get(y(c.id));a&&i("wallet"===a?{accountType:a,walletClientType:b,chainType:d}:{accountType:a})},[c.id]),(0,f.jsx)(v.Provider,{value:d,children:a})},"S",0,p,"a",0,()=>(0,b.useContext)(v),"b",0,r,"c",0,m,"d",0,u,"e",0,async function(a,b,c){if(!b.shouldEnforceDefaultChainOnConnect)return;let f=Number(a.chainId.replace("eip155:",""));if(!b.chains.find(a=>a.id===f)&&("wallet_connect_v2"!==a.connectorType||"metamask"!==a.walletClientType)){c?.();try{await a.switchChain(b.defaultChain.id),a.chainId=(0,e.w)((0,d.g)(b.defaultChain.id))}catch{e.c.warn("Unable to switch to default chain after connect",{chainId:b.defaultChain.id})}}},"f",0,n,"g",0,a=>{(0,h.b)("fundWallet",a);let{fundWallet:b}=(0,i.u)();return{fundWallet:({address:a,options:c})=>b(a,c)}},"h",0,a=>{let[c,d]=(0,b.useState)("auto");return(0,b.useEffect)(()=>{let b=new ResizeObserver(a=>{d(a[0]?.contentRect.height??"auto")});return a.current&&b.observe(a.current),()=>{a.current&&b.unobserve(a.current)}},[a.current]),c},"i",0,function(a){let{login:c}=(0,b.useContext)(g.P);return(0,h.b)("login",a),{login:c}},"s",0,({address:a,client:b,appId:c})=>{let d,f=`${b}:${a}`;c&&e.x.put((d=c,`privy:${d}:active-wallet-connection`),f),z.setState({wallet:f})},"u",0,function(a){let{logout:c}=(0,b.useContext)(g.P);return(0,h.b)("logout",a),{logout:c}}])},131084,a=>{let b,c,d,e,f;var g=a.i(843476),h=a.i(271645),i=a.i(746725),j=a.i(914189),k=a.i(835696);function l(){let a=(0,h.useRef)(!1);return(0,k.f)(()=>(a.current=!0,()=>{a.current=!1}),[]),a}var m=a.i(941444),n=a.i(178677),o=a.i(294316),p=a.i(83733),q=a.i(233137),r=a.i(732607),s=a.i(397701),t=a.i(700020);function u(a){var b;return!!(a.enter||a.enterFrom||a.enterTo||a.leave||a.leaveFrom||a.leaveTo)||!(0,t.F)(null!=(b=a.as)?b:A)||1===h.default.Children.count(a.children)}let v=(0,h.createContext)(null);v.displayName="TransitionContext";var w=((b=w||{}).Visible="visible",b.Hidden="hidden",b);let x=(0,h.createContext)(null);function y(a){return"children"in a?y(a.children):a.current.filter(({el:a})=>null!==a.current).filter(({state:a})=>"visible"===a).length>0}function z(a,b){let c=(0,m.f)(a),d=(0,h.useRef)([]),e=l(),f=(0,i.f)(),g=(0,j.f)((a,b=t.j.Hidden)=>{let g=d.current.findIndex(({el:b})=>b===a);-1!==g&&((0,s.f)(b,{[t.j.Unmount](){d.current.splice(g,1)},[t.j.Hidden](){d.current[g].state="hidden"}}),f.microTask(()=>{var a;!y(d)&&e.current&&(null==(a=c.current)||a.call(c))}))}),k=(0,j.f)(a=>{let b=d.current.find(({el:b})=>b===a);return b?"visible"!==b.state&&(b.state="visible"):d.current.push({el:a,state:"visible"}),()=>g(a,t.j.Unmount)}),n=(0,h.useRef)([]),o=(0,h.useRef)(Promise.resolve()),p=(0,h.useRef)({enter:[],leave:[]}),q=(0,j.f)((a,c,d)=>{n.current.splice(0),b&&(b.chains.current[c]=b.chains.current[c].filter(([b])=>b!==a)),null==b||b.chains.current[c].push([a,new Promise(a=>{n.current.push(a)})]),null==b||b.chains.current[c].push([a,new Promise(a=>{Promise.all(p.current[c].map(([a,b])=>b)).then(()=>a())})]),"enter"===c?o.current=o.current.then(()=>null==b?void 0:b.wait.current).then(()=>d(c)):d(c)}),r=(0,j.f)((a,b,c)=>{Promise.all(p.current[b].splice(0).map(([a,b])=>b)).then(()=>{var a;null==(a=n.current.shift())||a()}).then(()=>c(b))});return(0,h.useMemo)(()=>({children:d,register:k,unregister:g,onStart:q,onStop:r,wait:o,chains:p}),[k,g,d,q,r,p,o])}x.displayName="NestingContext";let A=h.Fragment,B=t.J.RenderStrategy,C=(0,t.t)(function(a,b){let{show:c,appear:d=!1,unmount:e=!0,...f}=a,g=(0,h.useRef)(null),i=u(a),l=(0,o.V)(...i?[g,b]:null===b?[]:[b]);(0,n.f)();let m=(0,q.N)();if(void 0===c&&null!==m&&(c=(m&q.A.Open)===q.A.Open),void 0===c)throw Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");let[p,r]=(0,h.useState)(c?"visible":"hidden"),s=z(()=>{c||r("hidden")}),[w,A]=(0,h.useState)(!0),C=(0,h.useRef)([c]);(0,k.f)(()=>{!1!==w&&C.current[C.current.length-1]!==c&&(C.current.push(c),A(!1))},[C,c]);let E=(0,h.useMemo)(()=>({show:c,appear:d,initial:w}),[c,d,w]);(0,k.f)(()=>{c?r("visible"):y(s)||null===g.current||r("hidden")},[c,s]);let F={unmount:e},G=(0,j.f)(()=>{var b;w&&A(!1),null==(b=a.beforeEnter)||b.call(a)}),H=(0,j.f)(()=>{var b;w&&A(!1),null==(b=a.beforeLeave)||b.call(a)}),I=(0,t.n)();return h.default.createElement(x.Provider,{value:s},h.default.createElement(v.Provider,{value:E},I({ourProps:{...F,as:h.Fragment,children:h.default.createElement(D,{ref:l,...F,...f,beforeEnter:G,beforeLeave:H})},theirProps:{},defaultTag:h.Fragment,features:B,visible:"visible"===p,name:"Transition"})))}),D=(0,t.t)(function(a,b){var c,d;let{transition:e=!0,beforeEnter:f,afterEnter:g,beforeLeave:i,afterLeave:l,enter:m,enterFrom:w,enterTo:C,entered:D,leave:E,leaveFrom:F,leaveTo:G,...H}=a,[I,J]=(0,h.useState)(null),K=(0,h.useRef)(null),L=u(a),M=(0,o.V)(...L?[K,b,J]:null===b?[]:[b]),N=null==(c=H.unmount)||c?t.j.Unmount:t.j.Hidden,{show:O,appear:P,initial:Q}=function(){let a=(0,h.useContext)(v);if(null===a)throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");return a}(),[R,S]=(0,h.useState)(O?"visible":"hidden"),T=function(){let a=(0,h.useContext)(x);if(null===a)throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");return a}(),{register:U,unregister:V}=T;(0,k.f)(()=>U(K),[U,K]),(0,k.f)(()=>{if(N===t.j.Hidden&&K.current)return O&&"visible"!==R?void S("visible"):(0,s.f)(R,{hidden:()=>V(K),visible:()=>U(K)})},[R,K,U,V,O,N]);let W=(0,n.f)();(0,k.f)(()=>{if(L&&W&&"visible"===R&&null===K.current)throw Error("Did you forget to passthrough the `ref` to the actual DOM node?")},[K,R,W,L]);let X=Q&&!P,Y=P&&O&&Q,Z=(0,h.useRef)(!1),$=z(()=>{Z.current||(S("hidden"),V(K))},T),_=(0,j.f)(a=>{Z.current=!0,$.onStart(K,a?"enter":"leave",a=>{"enter"===a?null==f||f():"leave"===a&&(null==i||i())})}),aa=(0,j.f)(a=>{let b=a?"enter":"leave";Z.current=!1,$.onStop(K,b,a=>{"enter"===a?null==g||g():"leave"===a&&(null==l||l())}),"leave"!==b||y($)||(S("hidden"),V(K))});(0,h.useEffect)(()=>{L&&e||(_(O),aa(O))},[O,L,e]);let ab=!(!e||!L||!W||X),[,ac]=(0,p.S)(ab,I,O,{start:_,end:aa}),ad=(0,t.x)({ref:M,className:(null==(d=(0,r.f)(H.className,Y&&m,Y&&w,ac.enter&&m,ac.enter&&ac.closed&&w,ac.enter&&!ac.closed&&C,ac.leave&&E,ac.leave&&!ac.closed&&F,ac.leave&&ac.closed&&G,!ac.transition&&O&&D))?void 0:d.trim())||void 0,...(0,p.p)(ac)}),ae=0;"visible"===R&&(ae|=q.A.Open),"hidden"===R&&(ae|=q.A.Closed),O&&"hidden"===R&&(ae|=q.A.Opening),O||"visible"!==R||(ae|=q.A.Closing);let af=(0,t.n)();return h.default.createElement(x.Provider,{value:$},h.default.createElement(q.z,{value:ae},af({ourProps:ad,theirProps:H,defaultTag:A,features:B,visible:"visible"===R,name:"Transition.Child"})))}),E=(0,t.t)(function(a,b){let c=null!==(0,h.useContext)(v),d=null!==(0,q.N)();return h.default.createElement(h.default.Fragment,null,!c&&d?h.default.createElement(C,{ref:b,...a}):h.default.createElement(D,{ref:b,...a}))}),F=Object.assign(C,{Child:E,Root:C});var G=a.i(998348);function H(a,b,c,d){let e=(0,m.f)(c);(0,h.useEffect)(()=>{function c(a){e.current(a)}return(a=null!=a?a:window).addEventListener(b,c,d),()=>a.removeEventListener(b,c,d)},[a,b,d])}var I=a.i(929644),J=a.i(684653),K=a.i(877891),L=a.i(952744),M=a.i(605083),N=a.i(2788),O=a.i(813581),P=a.i(402155);let Q=(0,h.createContext)(null);function R({children:a,node:b}){let[c,d]=(0,h.useState)(null),e=S(null!=b?b:c);return h.default.createElement(Q.Provider,{value:e},a,null===e&&h.default.createElement(N.g,{features:N.X.Hidden,ref:a=>{var b,c;if(a){for(let e of null!=(c=null==(b=(0,P.o)(a))?void 0:b.querySelectorAll("html > *, body > *"))?c:[])if(e!==document.body&&e!==document.head&&O.m(e)&&null!=e&&e.contains(a)){d(e);break}}}}))}function S(a=null){var b;return null!=(b=(0,h.useContext)(Q))?b:a}var T=a.i(101852),U=a.i(255743);let V=(0,h.createContext)(()=>{});function W({value:a,children:b}){return h.default.createElement(V.Provider,{value:a},b)}var X=a.i(496629),Y=a.i(341650),Z=a.i(140407),$=a.i(35889),_=a.i(526599),aa=a.i(401141),ab=((c=ab||{})[c.Forwards=0]="Forwards",c[c.Backwards=1]="Backwards",c);function ac(a,b){let c=(0,h.useRef)([]),d=(0,j.f)(a);(0,h.useEffect)(()=>{let a=[...c.current];for(let[e,f]of b.entries())if(c.current[e]!==f){let e=d(b,a);return c.current=b,e}},[d,...b])}var ad=a.i(652265);let ae=[];function af(){"loading"!==document.readyState&&((()=>{function a(a){if(!O.N(a.target)||a.target===document.body||ae[0]===a.target)return;let b=a.target;b=b.closest(ad.c),ae.unshift(null!=b?b:a.target),(ae=ae.filter(a=>null!=a&&a.isConnected)).splice(10)}window.addEventListener("click",a,{capture:!0}),window.addEventListener("mousedown",a,{capture:!0}),window.addEventListener("focus",a,{capture:!0}),document.body.addEventListener("click",a,{capture:!0}),document.body.addEventListener("mousedown",a,{capture:!0}),document.body.addEventListener("focus",a,{capture:!0})})(),document.removeEventListener("DOMContentLoaded",af))}"u">typeof window&&"u">typeof document&&(document.addEventListener("DOMContentLoaded",af),af());var ag=a.i(368578);function ah(a){if(!a)return new Set;if("function"==typeof a)return new Set(a());let b=new Set;for(let c of a.current)O.m(c.current)&&b.add(c.current);return b}var ai=((d=ai||{})[d.None=0]="None",d[d.InitialFocus=1]="InitialFocus",d[d.TabLock=2]="TabLock",d[d.FocusLock=4]="FocusLock",d[d.RestoreFocus=8]="RestoreFocus",d[d.AutoFocus=16]="AutoFocus",d);let aj=Object.assign((0,t.t)(function(a,b){let c,d=(0,h.useRef)(null),e=(0,o.V)(d,b),{initialFocus:f,initialFocusFallback:g,containers:k,features:m=15,...p}=a;(0,n.f)()||(m=0);let q=(0,M.f)(d.current);!function(a,{ownerDocument:b}){let c=!!(8&a),d=function(a=!0){let b=(0,h.useRef)(ae.slice());return ac(([a],[c])=>{!0===c&&!1===a&&(0,ag.f)(()=>{b.current.splice(0)}),!1===c&&!0===a&&(b.current=ae.slice())},[a,ae,b]),(0,j.f)(()=>{var a;return null!=(a=b.current.find(a=>null!=a&&a.isConnected))?a:null})}(c);ac(()=>{c||(0,P.M)(null==b?void 0:b.body)&&(0,ad.a)(d())},[c]),(0,_.f)(()=>{c&&(0,ad.a)(d())})}(m,{ownerDocument:q});let r=function(a,{ownerDocument:b,container:c,initialFocus:d,initialFocusFallback:e}){let f=(0,h.useRef)(null),g=(0,I.f)(!!(1&a),"focus-trap#initial-focus"),i=l();return ac(()=>{if(0===a)return;if(!g){null!=e&&e.current&&(0,ad.a)(e.current);return}let h=c.current;h&&(0,ag.f)(()=>{if(!i.current)return;let c=null==b?void 0:b.activeElement;if(null!=d&&d.current){if((null==d?void 0:d.current)===c){f.current=c;return}}else if(h.contains(c)){f.current=c;return}if(null!=d&&d.current)(0,ad.a)(d.current);else{if(16&a){if((0,ad.R)(h,ad.b.First|ad.b.AutoFocus)!==ad.f.Error)return}else if((0,ad.R)(h,ad.b.First)!==ad.f.Error)return;if(null!=e&&e.current&&((0,ad.a)(e.current),(null==b?void 0:b.activeElement)===e.current))return;console.warn("There are no focusable elements inside the <FocusTrap />")}f.current=null==b?void 0:b.activeElement})},[e,g,a]),f}(m,{ownerDocument:q,container:d,initialFocus:f,initialFocusFallback:g});!function(a,{ownerDocument:b,container:c,containers:d,previousActiveElement:e}){let f=l(),g=!!(4&a);H(null==b?void 0:b.defaultView,"focus",a=>{if(!g||!f.current)return;let b=ah(d);O.F(c.current)&&b.add(c.current);let h=e.current;if(!h)return;let i=a.target;O.F(i)?ak(b,i)?(e.current=i,(0,ad.a)(i)):(a.preventDefault(),a.stopPropagation(),(0,ad.a)(h)):(0,ad.a)(e.current)},!0)}(m,{ownerDocument:q,container:d,containers:k,previousActiveElement:r});let u=(c=(0,h.useRef)(0),(0,aa.f)(!0,"keydown",a=>{"Tab"===a.key&&(c.current=+!!a.shiftKey)},!0),c),v=(0,j.f)(a=>{if(!O.F(d.current))return;let b=d.current;(0,s.f)(u.current,{[ab.Forwards]:()=>{(0,ad.R)(b,ad.b.First,{skipElements:[a.relatedTarget,g]})},[ab.Backwards]:()=>{(0,ad.R)(b,ad.b.Last,{skipElements:[a.relatedTarget,g]})}})}),w=(0,I.f)(!!(2&m),"focus-trap#tab-lock"),x=(0,i.f)(),y=(0,h.useRef)(!1),z=(0,t.n)();return h.default.createElement(h.default.Fragment,null,w&&h.default.createElement(N.g,{as:"button",type:"button","data-headlessui-focus-guard":!0,onFocus:v,features:N.X.Focusable}),z({ourProps:{ref:e,onKeyDown(a){"Tab"==a.key&&(y.current=!0,x.requestAnimationFrame(()=>{y.current=!1}))},onBlur(a){if(!(4&m))return;let b=ah(k);O.F(d.current)&&b.add(d.current);let c=a.relatedTarget;O.N(c)&&"true"!==c.dataset.headlessuiFocusGuard&&(ak(b,c)||(y.current?(0,ad.R)(d.current,(0,s.f)(u.current,{[ab.Forwards]:()=>ad.b.Next,[ab.Backwards]:()=>ad.b.Previous})|ad.b.WrapAround,{relativeTo:a.target}):O.N(a.target)&&(0,ad.a)(a.target)))}},theirProps:p,defaultTag:"div",name:"FocusTrap"}),w&&h.default.createElement(N.g,{as:"button",type:"button","data-headlessui-focus-guard":!0,onFocus:v,features:N.X.Focusable}))}),{features:ai});function ak(a,b){for(let c of a)if(c.contains(b))return!0;return!1}var al=a.i(635307),am=((e=am||{})[e.Open=0]="Open",e[e.Closed=1]="Closed",e),an=((f=an||{})[f.SetTitleId=0]="SetTitleId",f);let ao={0:(a,b)=>a.titleId===b.id?a:{...a,titleId:b.id}},ap=(0,h.createContext)(null);function aq(a){let b=(0,h.useContext)(ap);if(null===b){let b=Error(`<${a} /> is missing a parent <Dialog /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(b,aq),b}return b}function ar(a,b){return(0,s.f)(b.type,ao,a,b)}ap.displayName="DialogContext";let as=(0,t.t)(function(a,b){let c=(0,h.useId)(),{id:d=`headlessui-dialog-${c}`,open:e,onClose:f,initialFocus:g,role:i="dialog",autoFocus:l=!0,__demoMode:m=!1,unmount:p=!1,...r}=a,s=(0,h.useRef)(!1);i="dialog"===i||"alertdialog"===i?i:(s.current||(s.current=!0,console.warn(`Invalid role [${i}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`)),"dialog");let u=(0,q.N)();void 0===e&&null!==u&&(e=(u&q.A.Open)===q.A.Open);let v=(0,h.useRef)(null),w=(0,o.V)(v,b),x=(0,M.f)(v.current),y=+!e,[z,A]=(0,h.useReducer)(ar,{titleId:null,descriptionId:null,panelRef:(0,h.createRef)()}),B=(0,j.f)(()=>f(!1)),C=(0,j.f)(a=>A({type:0,id:a})),D=!!(0,n.f)()&&0===y,[E,F]=(0,al.U)(),N=S(),{resolveContainers:Q}=function({defaultContainers:a=[],portals:b,mainTreeNode:c}={}){let d=(0,j.f)(()=>{var d,e;let f=(0,P.o)(c),g=[];for(let b of a)null!==b&&(O.m(b)?g.push(b):"current"in b&&O.m(b.current)&&g.push(b.current));if(null!=b&&b.current)for(let a of b.current)g.push(a);for(let a of null!=(d=null==f?void 0:f.querySelectorAll("html > *, body > *"))?d:[])a!==document.body&&a!==document.head&&O.m(a)&&"headlessui-portal-root"!==a.id&&(c&&(a.contains(c)||a.contains(null==(e=null==c?void 0:c.getRootNode())?void 0:e.host))||g.some(b=>a.contains(b))||g.push(a));return g});return{resolveContainers:d,contains:(0,j.f)(a=>d().some(b=>b.contains(a)))}}({mainTreeNode:N,portals:E,defaultContainers:[{get current(){var a;return null!=(a=z.panelRef.current)?a:v.current}}]}),R=null!==u&&(u&q.A.Closing)===q.A.Closing;(0,J.f)(!m&&!R&&D,{allowed:(0,j.f)(()=>{var a,b;return[null!=(b=null==(a=v.current)?void 0:a.closest("[data-headlessui-portal]"))?b:null]}),disallowed:(0,j.f)(()=>{var a;return[null!=(a=null==N?void 0:N.closest("body > *:not(#headlessui-portal-root)"))?a:null]})});let V=Y.l.get(null);(0,k.f)(()=>{if(D)return V.actions.push(d),()=>V.actions.pop(d)},[V,d,D]);let _=(0,Z.f)(V,(0,h.useCallback)(a=>V.selectors.isTop(a,d),[V,d]));(0,L.f)(_,Q,a=>{a.preventDefault(),B()}),function(a,b="u">typeof document?document.defaultView:null,c){let d=(0,I.f)(a,"escape");H(b,"keydown",a=>{d&&(a.defaultPrevented||a.key===G.f.Escape&&c(a))})}(_,null==x?void 0:x.defaultView,a=>{a.preventDefault(),a.stopPropagation(),document.activeElement&&"blur"in document.activeElement&&"function"==typeof document.activeElement.blur&&document.activeElement.blur(),B()}),(0,T.f)(!m&&!R&&D,x,Q),(0,K.f)(D,v,B);let[aa,ab]=(0,$.s)(),ac=(0,h.useMemo)(()=>[{dialogState:y,close:B,setTitleId:C,unmount:p},z],[y,B,C,p,z]),ad=(0,U.f)({open:0===y}),ae={ref:w,id:d,role:i,tabIndex:-1,"aria-modal":m?void 0:0===y||void 0,"aria-labelledby":z.titleId,"aria-describedby":aa,unmount:p},af=!function(){var a;let[b]=(0,h.useState)(()=>"u">typeof window&&"function"==typeof window.matchMedia?window.matchMedia("(pointer: coarse)"):null),[c,d]=(0,h.useState)(null!=(a=null==b?void 0:b.matches)&&a);return(0,k.f)(()=>{if(b)return b.addEventListener("change",a),()=>b.removeEventListener("change",a);function a(a){d(a.matches)}},[b]),c}(),ag=ai.None;D&&!m&&(ag|=ai.RestoreFocus,ag|=ai.TabLock,l&&(ag|=ai.AutoFocus),af&&(ag|=ai.InitialFocus));let ah=(0,t.n)();return h.default.createElement(q.P,null,h.default.createElement(X.d,{force:!0},h.default.createElement(al.z,null,h.default.createElement(ap.Provider,{value:ac},h.default.createElement(al.n,{target:v},h.default.createElement(X.d,{force:!1},h.default.createElement(ab,{slot:ad},h.default.createElement(F,null,h.default.createElement(aj,{initialFocus:g,initialFocusFallback:v,containers:Q,features:ag},h.default.createElement(W,{value:B},ah({ourProps:ae,theirProps:r,slot:ad,defaultTag:at,features:au,visible:0===y,name:"Dialog"})))))))))))}),at="div",au=t.J.RenderStrategy|t.J.Static,av=(0,t.t)(function(a,b){let{transition:c=!1,open:d,...e}=a,f=(0,q.N)(),g=a.hasOwnProperty("open")||null!==f,i=a.hasOwnProperty("onClose");if(!g&&!i)throw Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");if(!g)throw Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");if(!i)throw Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");if(!f&&"boolean"!=typeof a.open)throw Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${a.open}`);if("function"!=typeof a.onClose)throw Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${a.onClose}`);return(void 0!==d||c)&&!e.static?h.default.createElement(R,null,h.default.createElement(F,{show:d,transition:c,unmount:e.unmount},h.default.createElement(as,{ref:b,...e}))):h.default.createElement(R,null,h.default.createElement(as,{ref:b,open:d,...e}))}),aw=(0,t.t)(function(a,b){let c=(0,h.useId)(),{id:d=`headlessui-dialog-panel-${c}`,transition:e=!1,...f}=a,[{dialogState:g,unmount:i},k]=aq("Dialog.Panel"),l=(0,o.V)(b,k.panelRef),m=(0,U.f)({open:0===g}),n=(0,j.f)(a=>{a.stopPropagation()}),p=e?E:h.Fragment,q=(0,t.n)();return h.default.createElement(p,{...e?{unmount:i}:{}},q({ourProps:{ref:l,id:d,onClick:n},theirProps:f,slot:m,defaultTag:"div",name:"Dialog.Panel"}))}),ax=((0,t.t)(function(a,b){let{transition:c=!1,...d}=a,[{dialogState:e,unmount:f}]=aq("Dialog.Backdrop"),g=(0,U.f)({open:0===e}),i=c?E:h.Fragment,j=(0,t.n)();return h.default.createElement(i,{...c?{unmount:f}:{}},j({ourProps:{ref:b,"aria-hidden":!0},theirProps:d,slot:g,defaultTag:"div",name:"Dialog.Backdrop"}))}),(0,t.t)(function(a,b){let c=(0,h.useId)(),{id:d=`headlessui-dialog-title-${c}`,...e}=a,[{dialogState:f,setTitleId:g}]=aq("Dialog.Title"),i=(0,o.V)(b);(0,h.useEffect)(()=>(g(d),()=>g(null)),[d,g]);let j=(0,U.f)({open:0===f});return(0,t.n)()({ourProps:{ref:i,id:d},theirProps:e,slot:j,defaultTag:"h2",name:"Dialog.Title"})})),ay=($.u,Object.assign(av,{Panel:aw,Title:ax,Description:$.u}));var az=a.i(997053),aA=a.i(182984),aB=a.i(392482);let aC=az.z.div`
  position: fixed;
  inset: 0;

  transition: backdrop-filter 100ms ease;
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);

  &.entering,
  &.leaving {
    backdrop-filter: unset;
    -webkit-backdrop-filter: unset;
  }

  /*
   * A sheet dims the app behind it, without a blur. The theme has no overlay color: the muted icon
   * color at 28% gives the design's Slate 600 at 20% over white (tMMF Figma 355:35501).
   */
  ${({$sheet:a})=>a&&az.m`
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: var(--privy-color-icon-muted);
      opacity: 0.28;
      transition: opacity 100ms ease;

      &.entering,
      &.leaving {
        opacity: 0;
      }
    `}
`,aD=az.z.div`
  position: relative;
  z-index: 999999;
`,aE=az.z.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  min-height: 100dvh;
  /* overflow-y: auto allows the browser to scroll the focused input into view
     when the mobile keyboard opens, preventing the keyboard from covering inputs */
  overflow-y: auto;

  @media (max-width: 440px) {
    align-items: flex-end;
  }

  ${({$sheet:a})=>a&&az.m`
      align-items: flex-end;
    `}
`,aF=az.z.div`
  /* reset some default dialog styles */
  padding: 0;
  background: transparent;
  border: none;
  width: 100%;
  pointer-events: auto;

  outline: none;
  display: block;

  /*
   * Normally it is bad to mix media queries like this We are doing
   * this here specifically for animations to avoid weird jank.
   */
  /* Mobile animation is a bottom drawer */
  @media (max-width: 440px) {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition: transform 200ms ease-in;
    position: sticky;
    bottom: 0;

    &.entering,
    &.leaving {
      opacity: 0;
      transform: translate3d(0, 100%, 0);
      transition:
        transform 150ms ease-in 0ms,
        opacity 0ms ease 150ms;
    }
  }

  /* Tablet/Desktop animation is a fade in */
  @media (min-width: 441px) {
    opacity: 1;
    transition: opacity 100ms ease-in;

    &.entering,
    &.leaving {
      opacity: 0;
      transition-delay: 5ms;
    }

    margin: auto;
    width: 360px;
    box-shadow: var(--privy-shadow-modal);
    border-radius: var(--privy-border-radius-lg);
  }

  /* A sheet slides up from the bottom edge at every width, as the mobile drawer does. */
  ${({$sheet:a})=>a&&az.m`
      @media (min-width: 441px) {
        position: sticky;
        bottom: 0;
        margin: auto auto 0;
        box-shadow: none;
        border-radius: 0;
        transform: translate3d(0, 0, 0);
        transition: transform 200ms ease-in;

        &.entering,
        &.leaving {
          opacity: 0;
          transform: translate3d(0, 100%, 0);
          transition:
            transform 150ms ease-in 0ms,
            opacity 0ms ease 150ms;
        }
      }
    `}
`;az.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
`,a.s(["D",0,({children:a,open:b,onClick:c,presentation:d="dialog",...e})=>{let f="sheet"===d;return(0,g.jsx)(F,{show:b,as:h.default.Fragment,children:(0,g.jsxs)(ay,{onClose:c,...e,as:aD,children:[(0,g.jsx)(E,{as:h.default.Fragment,enterFrom:"entering",leaveTo:"leaving",children:(0,g.jsx)(aC,{id:"privy-dialog-backdrop","aria-hidden":"true",$sheet:f})}),(0,g.jsx)(aE,{$sheet:f,children:(0,g.jsx)(E,{as:h.default.Fragment,enterFrom:"entering",leaveTo:"leaving",children:(0,g.jsx)(aw,{as:aF,$sheet:f,children:a})})})]})})},"u",0,function(a){let b=(0,aB.u)();return(0,aA.b)("sendTransaction",a),{sendTransaction:b}}],131084)},610780,a=>{var b=a.i(33750),c=a.i(69309);function d(a){return{name:a.metadata?.shortName||a.name||"",universalLink:a.mobile.universal,deepLink:a.mobile.native}}let e="WALLETCONNECT_DEEPLINK_CHOICE";function f(a){return a.startsWith("http://")||a.startsWith("https://")}function g(a,b){if(f(a))return h(a,b);let c=a;return c.includes("://")||(c=a.replaceAll("/","").replaceAll(":",""),c=`${c}://`),c.endsWith("/")||(c=`${c}/`),{redirect:`${c}wc?uri=${encodeURIComponent(b)}`,href:c}}function h(a,b){if(!f(a))return g(a,b);let c=a;return c.endsWith("/")||(c=`${c}/`),{redirect:`${c}wc?uri=${encodeURIComponent(b)}`,href:c}}a.s(["a",0,function(a,b){let c=d(b);if(c.universalLink)return h(c.universalLink,a)},"b",0,function(a,e){let f=d(e);if(b.isMobile&&b.isAndroid&&f.universalLink)return h(f.universalLink,a);if(f.deepLink)return g(f.deepLink,a);if(f.universalLink)return h(f.universalLink,a);throw new c.P(`Unsupported wallet ${e.id}`)},"d",0,function(){try{localStorage.removeItem(e)}catch{}},"o",0,function(a,b){window.open(a,b,"noreferrer noopener")},"r",0,function(){try{localStorage.removeItem(e)}catch{}},"s",0,function({href:a,name:b}){try{localStorage.setItem(e,JSON.stringify({href:a,name:b}))}catch{}}])},614595,(a,b,c)=>{var d=a.r(271645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useSyncExternalStore,g=d.useRef,h=d.useEffect,i=d.useMemo,j=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,k){var l=g(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=f(a,(l=i(function(){function a(a){if(!h){if(h=!0,f=a,a=d(a),void 0!==k&&m.hasValue){var b=m.value;if(k(b,a))return g=b}return g=a}if(b=g,e(f,a))return b;var c=d(a);return void 0!==k&&k(b,c)?(f=a,b):(f=a,g=c)}var f,g,h=!1,i=void 0===c?null:c;return[function(){return a(b())},null===i?void 0:function(){return a(i())}]},[b,c,d,k]))[0],l[1]);return h(function(){m.hasValue=!0,m.value=n},[n]),j(n),n}},313027,(a,b,c)=>{b.exports=a.r(614595)}]);})()