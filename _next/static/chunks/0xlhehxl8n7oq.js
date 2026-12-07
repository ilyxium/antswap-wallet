(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,722678,a=>{var b=a.i(271645),c=a.i(914189),d=a.i(835696),e=a.i(255743),f=a.i(294316),g=a.i(601893),h=a.i(942803),i=a.i(813581),j=a.i(700020);let k=(0,b.createContext)(null);function l(){let a=(0,b.useContext)(k);if(null===a){let a=Error("You used a <Label /> component, but it is not inside a relevant parent.");throw Error.captureStackTrace&&Error.captureStackTrace(a,l),a}return a}function m(a){var c,d,e;let f=null!=(d=null==(c=(0,b.useContext)(k))?void 0:c.value)?d:void 0;return(null!=(e=null==a?void 0:a.length)?e:0)>0?[f,...a].filter(Boolean).join(" "):f}k.displayName="LabelContext";let n=Object.assign((0,j.t)(function(a,k){var m;let n=(0,b.useId)(),o=l(),p=(0,h.f)(),q=(0,g.f)(),{id:r=`headlessui-label-${n}`,htmlFor:s=null!=p?p:null==(m=o.props)?void 0:m.htmlFor,passive:t=!1,...u}=a,v=(0,f.V)(k);(0,d.f)(()=>o.register(r),[r,o.register]);let w=(0,c.f)(a=>{let b=a.currentTarget;if(!(a.target!==a.currentTarget&&i.W(a.target))&&(i.M(b)&&a.preventDefault(),o.props&&"onClick"in o.props&&"function"==typeof o.props.onClick&&o.props.onClick(a),i.M(b))){let a=document.getElementById(b.htmlFor);if(a){let b=a.getAttribute("disabled");if("true"===b||""===b)return;let c=a.getAttribute("aria-disabled");if("true"===c||""===c)return;(i.k(a)&&("file"===a.type||"radio"===a.type||"checkbox"===a.type)||"radio"===a.role||"checkbox"===a.role||"switch"===a.role)&&a.click(),a.focus({preventScroll:!0})}}}),x=(0,e.f)({...o.slot,disabled:q||!1}),y={ref:v,...o.props,id:r,htmlFor:s,onClick:w};return t&&("onClick"in y&&(delete y.htmlFor,delete y.onClick),"onClick"in u&&delete u.onClick),(0,j.n)()({ourProps:y,theirProps:u,slot:x,defaultTag:s?"label":"div",name:o.name||"Label"})}),{});a.s(["I",0,m,"Q",0,n,"e",0,l,"m",0,function({inherit:a=!1}={}){let d=m(),[e,f]=(0,b.useState)([]),g=a?[d,...e].filter(Boolean):e;return[g.length>0?g.join(" "):void 0,(0,b.useMemo)(()=>function(a){let d=(0,c.f)(a=>(f(b=>[...b,a]),()=>f(b=>{let c=b.slice(),d=c.indexOf(a);return -1!==d&&c.splice(d,1),c}))),e=(0,b.useMemo)(()=>({register:d,slot:a.slot,name:a.name,props:a.props,value:a.value}),[d,a.slot,a.name,a.props,a.value]);return b.default.createElement(k.Provider,{value:e},a.children)},[f])]}])},992704,488374,157138,249578,571616,919751,65659,667310,a=>{let b,c,d;var e=a.i(271645),f=a.i(544508),g=a.i(835696);function h(a){if(null===a)return{width:0,height:0};let{width:b,height:c}=a.getBoundingClientRect();return{width:b,height:c}}a.s(["f",0,function(a,b,c=!1){let[d,i]=(0,e.useState)(()=>h(b));return(0,g.f)(()=>{if(!b||!a)return;let c=(0,f.f)();return c.requestAnimationFrame(function a(){c.requestAnimationFrame(a),i(a=>{let c=h(b);return c.width===a.width&&c.height===a.height?a:c})}),()=>{c.dispose()}},[b,a]),c?{width:`${d.width}px`,height:`${d.height}px`}:d}],992704);var i=((b=i||{})[b.Left=0]="Left",b[b.Right=2]="Right",b),j=a.i(233538),k=a.i(914189);a.s(["f",0,function(a){let b=(0,e.useRef)(null);return{onPointerDown:(0,k.f)(c=>{b.current=c.pointerType,(0,j.f)(c.currentTarget)||"mouse"!==c.pointerType||c.button!==i.Left||(c.preventDefault(),a(c))}),onClick:(0,k.f)(c=>{"mouse"!==b.current&&((0,j.f)(c.currentTarget)||a(c))})}}],488374);var l=a.i(813581),m=a.i(22357),n=((c=n||{})[c.Ignore=0]="Ignore",c[c.Select=1]="Select",c[c.Close=2]="Close",c);a.s(["f",0,function(a,{trigger:b,action:c,close:d,select:f}){let g=(0,e.useRef)(null),h=(0,e.useRef)(null),i=(0,e.useRef)(null);(0,m.f)(a&&null!==b,"pointerdown",a=>{l.t(null==a?void 0:a.target)&&null!=b&&b.contains(a.target)&&(h.current=a.x,i.current=a.y,g.current=a.timeStamp)}),(0,m.f)(a&&null!==b,"pointerup",a=>{var b,e;let j=g.current;if(null===j||(g.current=null,!l.N(a.target))||5>Math.abs(a.x-(null!=(b=h.current)?b:a.x))&&5>Math.abs(a.y-(null!=(e=i.current)?e:a.y)))return;let k=c(a);switch(k.kind){case 0:return;case 1:a.timeStamp-j>200&&(f(k.target),d());break;case 2:d()}},{capture:!0})},"m",0,{Ignore:{kind:0},Select:a=>({kind:1,target:a}),Close:{kind:2}}],157138);let o=/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;function p(a){var b,c;let d=null!=(b=a.innerText)?b:"",e=a.cloneNode(!0);if(!l.F(e))return d;let f=!1;for(let a of e.querySelectorAll('[hidden],[aria-hidden],[role="img"]'))a.remove(),f=!0;let g=f?null!=(c=e.innerText)?c:"":d;return o.test(g)&&(g=g.replace(o,"")),g}function q(a){return[a.screenX,a.screenY]}a.s(["f",0,function(a){let b=(0,e.useRef)(""),c=(0,e.useRef)("");return(0,k.f)(()=>{let d=a.current;if(!d)return"";let e=d.innerText;if(b.current===e)return c.current;let f=(function(a){let b=a.getAttribute("aria-label");if("string"==typeof b)return b.trim();let c=a.getAttribute("aria-labelledby");if(c){let a=c.split(" ").map(a=>{let b=document.getElementById(a);if(b){let a=b.getAttribute("aria-label");return"string"==typeof a?a.trim():p(b).trim()}return null}).filter(Boolean);if(a.length>0)return a.join(", ")}return p(a).trim()})(d).trim().toLowerCase();return b.current=e,c.current=f,f})}],249578),a.s(["f",0,function(){let a=(0,e.useRef)([-1,-1]);return{wasMoved(b){let c=q(b);return(a.current[0]!==c[0]||a.current[1]!==c[1])&&(a.current=c,!0)},update(b){a.current=q(b)}}}],571616);var r=a.i(953760),s=a.i(258950),t=a.i(543489),u=a.i(746725);let v=(0,e.createContext)({styles:void 0,setReference:()=>{},setFloating:()=>{},getReferenceProps:()=>({}),getFloatingProps:()=>({}),slot:{}});v.displayName="FloatingContext";let w=(0,e.createContext)(null);function x(a,b,c){let d=(0,u.f)(),f=(0,k.f)((a,b)=>{if(null==a)return[c,null];if("number"==typeof a)return[a,null];if("string"==typeof a){if(!b)return[c,null];let e=y(a,b);return[e,c=>{let f=function a(b){let c=/var\((.*)\)/.exec(b);if(c){let b=c[1].indexOf(",");if(-1===b)return[c[1]];let d=c[1].slice(0,b).trim(),e=c[1].slice(b+1).trim();return e?[d,...a(e)]:[d]}return[]}(a);{let g=f.map(a=>window.getComputedStyle(b).getPropertyValue(a));d.requestAnimationFrame(function h(){d.nextFrame(h);let i=!1;for(let[a,c]of f.entries()){let d=window.getComputedStyle(b).getPropertyValue(c);if(g[a]!==d){g[a]=d,i=!0;break}}if(!i)return;let j=y(a,b);e!==j&&(c(j),e=j)})}return d.dispose}]}return[c,null]}),h=(0,e.useMemo)(()=>f(a,b)[0],[a,b]),[i=h,j]=(0,e.useState)();return(0,g.f)(()=>{let[c,d]=f(a,b);if(j(c),d)return d(j)},[a,b]),i}function y(a,b){let c=document.createElement("div");b.appendChild(c),c.style.setProperty("margin-top","0px","important"),c.style.setProperty("margin-top",a,"important");let d=parseFloat(window.getComputedStyle(c).marginTop)||0;return b.removeChild(c),d}w.displayName="PlacementContext",a.s(["$",0,function(){return(0,e.useContext)(v).setReference},"L",0,function(a){return(0,e.useMemo)(()=>a?"string"==typeof a?{to:a}:a:null,[a])},"S",0,function(){let{getFloatingProps:a,slot:b}=(0,e.useContext)(v);return(0,e.useCallback)((...c)=>Object.assign({},a(...c),{"data-anchor":b.anchor}),[a,b])},"X",0,function(a=null){!1===a&&(a=null),"string"==typeof a&&(a={to:a});let b=(0,e.useContext)(w),c=(0,e.useMemo)(()=>a,[JSON.stringify(a,(a,b)=>{var c;return null!=(c=null==b?void 0:b.outerHTML)?c:b})]);(0,g.f)(()=>{null==b||b(null!=c?c:null)},[b,c]);let d=(0,e.useContext)(v);return(0,e.useMemo)(()=>[d.setFloating,a?d.styles:{}],[d.setFloating,a,d.styles])},"f",0,function(){return(0,e.useContext)(v).getReferenceProps},"j",0,function({children:a,enabled:b=!0}){var c,d,f,h,i,j;let m,n,o,[p,q]=(0,e.useState)(null),[u,y]=(0,e.useState)(0),z=(0,e.useRef)(null),[A,B]=(0,e.useState)(null);c=A,(0,g.f)(()=>{if(!c)return;let a=new MutationObserver(()=>{let a=window.getComputedStyle(c).maxHeight,b=parseFloat(a);if(isNaN(b))return;let d=parseInt(a);isNaN(d)||b!==d&&(c.style.maxHeight=`${Math.ceil(b)}px`)});return a.observe(c,{attributes:!0,attributeFilter:["style"]}),()=>{a.disconnect()}},[c]);let C=b&&null!==p&&null!==A,{to:D="bottom",gap:E=0,offset:F=0,padding:G=0,inner:H}=(d=p,f=A,m=x(null!=(h=null==d?void 0:d.gap)?h:"var(--anchor-gap, 0)",f),n=x(null!=(i=null==d?void 0:d.offset)?i:"var(--anchor-offset, 0)",f),o=x(null!=(j=null==d?void 0:d.padding)?j:"var(--anchor-padding, 0)",f),{...d,gap:m,offset:n,padding:o}),[I,J="center"]=D.split(" ");(0,g.f)(()=>{C&&y(0)},[C]);let{refs:K,floatingStyles:L,context:M}=(0,t.E)({open:C,placement:"selection"===I?"center"===J?"bottom":`bottom-${J}`:"center"===J?`${I}`:`${I}-${J}`,strategy:"absolute",transform:!1,middleware:[(0,s.T)({mainAxis:"selection"===I?0:E,crossAxis:F}),(0,s.e)({padding:G}),"selection"!==I&&(0,s.x)({padding:G}),"selection"===I&&H?(0,t.I)({...H,padding:G,overflowRef:z,offset:u,minItemsVisible:4,referenceOverflowThreshold:G,onFallbackChange(a){var b,c;if(!a)return;let d=M.elements.floating;if(!d)return;let e=parseFloat(getComputedStyle(d).scrollPaddingBottom)||0,f=Math.min(4,d.childElementCount),g=0,h=0;for(let a of null!=(c=null==(b=M.elements.floating)?void 0:b.childNodes)?c:[])if(l.F(a)){let b=a.offsetTop,c=b+a.clientHeight+e,i=d.scrollTop,j=i+d.clientHeight;if(b>=i&&c<=j)f--;else{h=Math.max(0,Math.min(c,j)-Math.max(b,i)),g=a.clientHeight;break}}f>=1&&y(a=>{let b=g*f-h+e;return a>=b?a:b})}}):null,(0,s.o)({padding:G,apply({availableWidth:a,availableHeight:b,elements:c}){Object.assign(c.floating.style,{overflow:"auto",maxWidth:`${a}px`,maxHeight:`min(var(--anchor-max-height, 100vh), ${b}px)`})}})].filter(Boolean),whileElementsMounted:r.n}),[N=I,O=J]=M.placement.split("-");"selection"===I&&(N="selection");let P=(0,e.useMemo)(()=>({anchor:[N,O].filter(Boolean).join(" ")}),[N,O]),Q=(0,t.a)(M,{overflowRef:z,onChange:y}),{getReferenceProps:R,getFloatingProps:S}=(0,t.t)([Q]),T=(0,k.f)(a=>{B(a),K.setFloating(a)});return e.createElement(w.Provider,{value:q},e.createElement(v.Provider,{value:{setFloating:T,setReference:K.setReference,styles:L,getReferenceProps:R,getFloatingProps:S,slot:P}},a))}],919751);var z=((d=z||{})[d.First=0]="First",d[d.Previous=1]="Previous",d[d.Next=2]="Next",d[d.Last=3]="Last",d[d.Specific=4]="Specific",d[d.Nothing=5]="Nothing",d);function A(a){let b=a.getBoundingClientRect();return`${b.x},${b.y}`}a.s(["b",0,z,"j",0,function(a,b){let c=b.resolveItems();if(c.length<=0)return null;let d=b.resolveActiveIndex(),e=null!=d?d:-1;switch(a.focus){case 0:for(let a=0;a<c.length;++a)if(!b.resolveDisabled(c[a],a,c))return a;return d;case 1:-1===e&&(e=c.length);for(let a=e-1;a>=0;--a)if(!b.resolveDisabled(c[a],a,c))return a;return d;case 2:for(let a=e+1;a<c.length;++a)if(!b.resolveDisabled(c[a],a,c))return a;return d;case 3:for(let a=c.length-1;a>=0;--a)if(!b.resolveDisabled(c[a],a,c))return a;return d;case 4:for(let d=0;d<c.length;++d)if(b.resolveId(c[d],d,c)===a.id)return d;return d;case 5:return null;default:throw Error("Unexpected object: "+a)}}],65659),a.s(["L",0,{Idle:{kind:"Idle"},Tracked:a=>({kind:"Tracked",position:a}),Moved:{kind:"Moved"}},"Q",0,A,"Y",0,function(a,b,c){let d=(0,f.f)();if("Tracked"===b.kind){let e=function(){f!==A(a)&&(d.dispose(),c())},{position:f}=b,g=new ResizeObserver(e);g.observe(a),d.add(()=>g.disconnect()),d.addEventListener(window,"scroll",e,{passive:!0}),d.addEventListener(window,"resize",e)}return()=>d.dispose()}],667310)},144279,942803,a=>{var b=a.i(271645);a.s(["f",0,function(a,c){return(0,b.useMemo)(()=>{var b;if(a.type)return a.type;let d=null!=(b=a.as)?b:"button";if("string"==typeof d&&"button"===d.toLowerCase()||(null==c?void 0:c.tagName)==="BUTTON"&&!c.hasAttribute("type"))return"button"},[a.type,a.as,c])}],144279);let c=(0,b.createContext)(void 0);a.s(["f",0,function(){return(0,b.useContext)(c)}],942803)},233538,a=>{var b=a.i(813581);a.s(["f",0,function(a){let c=a.parentElement,d=null;for(;c&&!b.J(c);)b.D(c)&&(d=c),c=c.parentElement;let e=(null==c?void 0:c.getAttribute("disabled"))==="";return!(e&&function(a){if(!a)return!1;let c=a.previousElementSibling;for(;null!==c;){if(b.D(c))return!1;c=c.previousElementSibling}return!0}(d))&&e}])},530448,a=>{var b=a.i(271645);let c=b.forwardRef(function({title:a,titleId:c,...d},e){return b.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":c},d),a?b.createElement("title",{id:c},a):null,b.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"}))});a.s(["f",0,c])},707698,5685,a=>{var b=a.i(843476);a.s(["A",0,a=>(0,b.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 210.2",xmlSpace:"preserve",...a,children:(0,b.jsx)("path",{d:"M93.6,27.1C87.6,34.2,78,39.8,68.4,39c-1.2-9.6,3.5-19.8,9-26.1c6-7.3,16.5-12.5,25-12.9  C103.4,10,99.5,19.8,93.6,27.1 M102.3,40.9c-13.9-0.8-25.8,7.9-32.4,7.9c-6.7,0-16.8-7.5-27.8-7.3c-14.3,0.2-27.6,8.3-34.9,21.2  c-15,25.8-3.9,64,10.6,85c7.1,10.4,15.6,21.8,26.8,21.4c10.6-0.4,14.8-6.9,27.6-6.9c12.9,0,16.6,6.9,27.8,6.7  c11.6-0.2,18.9-10.4,26-20.8c8.1-11.8,11.4-23.3,11.6-23.9c-0.2-0.2-22.4-8.7-22.6-34.3c-0.2-21.4,17.5-31.6,18.3-32.2  C123.3,42.9,107.7,41.3,102.3,40.9 M182.6,11.9v155.9h24.2v-53.3h33.5c30.6,0,52.1-21,52.1-51.4c0-30.4-21.1-51.2-51.3-51.2H182.6z   M206.8,32.3h27.9c21,0,33,11.2,33,30.9c0,19.7-12,31-33.1,31h-27.8V32.3z M336.6,169c15.2,0,29.3-7.7,35.7-19.9h0.5v18.7h22.4V90.2  c0-22.5-18-37-45.7-37c-25.7,0-44.7,14.7-45.4,34.9h21.8c1.8-9.6,10.7-15.9,22.9-15.9c14.8,0,23.1,6.9,23.1,19.6v8.6l-30.2,1.8  c-28.1,1.7-43.3,13.2-43.3,33.2C298.4,155.6,314.1,169,336.6,169z M343.1,150.5c-12.9,0-21.1-6.2-21.1-15.7c0-9.8,7.9-15.5,23-16.4  l26.9-1.7v8.8C371.9,140.1,359.5,150.5,343.1,150.5z M425.1,210.2c23.6,0,34.7-9,44.4-36.3L512,54.7h-24.6l-28.5,92.1h-0.5  l-28.5-92.1h-25.3l41,113.5l-2.2,6.9c-3.7,11.7-9.7,16.2-20.4,16.2c-1.9,0-5.6-0.2-7.1-0.4v18.7C417.3,210,423.3,210.2,425.1,210.2z"})})],707698),a.s(["G",0,a=>(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 80 38.1",xmlSpace:"preserve",...a,children:[(0,b.jsx)("path",{style:{fill:"#5F6368"},d:"M37.8,19.7V29h-3V6h7.8c1.9,0,3.7,0.7,5.1,2c1.4,1.2,2.1,3,2.1,4.9c0,1.9-0.7,3.6-2.1,4.9c-1.4,1.3-3.1,2-5.1,2  L37.8,19.7L37.8,19.7z M37.8,8.8v8h5c1.1,0,2.2-0.4,2.9-1.2c1.6-1.5,1.6-4,0.1-5.5c0,0-0.1-0.1-0.1-0.1c-0.8-0.8-1.8-1.3-2.9-1.2  L37.8,8.8L37.8,8.8z"}),(0,b.jsx)("path",{style:{fill:"#5F6368"},d:"M56.7,12.8c2.2,0,3.9,0.6,5.2,1.8s1.9,2.8,1.9,4.8V29H61v-2.2h-0.1c-1.2,1.8-2.9,2.7-4.9,2.7  c-1.7,0-3.2-0.5-4.4-1.5c-1.1-1-1.8-2.4-1.8-3.9c0-1.6,0.6-2.9,1.8-3.9c1.2-1,2.9-1.4,4.9-1.4c1.8,0,3.2,0.3,4.3,1v-0.7  c0-1-0.4-2-1.2-2.6c-0.8-0.7-1.8-1.1-2.9-1.1c-1.7,0-3,0.7-3.9,2.1l-2.6-1.6C51.8,13.8,53.9,12.8,56.7,12.8z M52.9,24.2  c0,0.8,0.4,1.5,1,1.9c0.7,0.5,1.5,0.8,2.3,0.8c1.2,0,2.4-0.5,3.3-1.4c1-0.9,1.5-2,1.5-3.2c-0.9-0.7-2.2-1.1-3.9-1.1  c-1.2,0-2.2,0.3-3,0.9C53.3,22.6,52.9,23.3,52.9,24.2z"}),(0,b.jsx)("path",{style:{fill:"#5F6368"},d:"M80,13.3l-9.9,22.7h-3l3.7-7.9l-6.5-14.7h3.2l4.7,11.3h0.1l4.6-11.3H80z"}),(0,b.jsx)("path",{style:{fill:"#4285F4"},d:"M25.9,17.7c0-0.9-0.1-1.8-0.2-2.7H13.2v5.1h7.1c-0.3,1.6-1.2,3.1-2.6,4v3.3H22C24.5,25.1,25.9,21.7,25.9,17.7z"}),(0,b.jsx)("path",{style:{fill:"#34A853"},d:"M13.2,30.6c3.6,0,6.6-1.2,8.8-3.2l-4.3-3.3c-1.2,0.8-2.7,1.3-4.5,1.3c-3.4,0-6.4-2.3-7.4-5.5H1.4v3.4  C3.7,27.8,8.2,30.6,13.2,30.6z"}),(0,b.jsx)("path",{style:{fill:"#FBBC04"},d:"M5.8,19.9c-0.6-1.6-0.6-3.4,0-5.1v-3.4H1.4c-1.9,3.7-1.9,8.1,0,11.9L5.8,19.9z"}),(0,b.jsx)("path",{style:{fill:"#EA4335"},d:"M13.2,9.4c1.9,0,3.7,0.7,5.1,2l0,0l3.8-3.8c-2.4-2.2-5.6-3.5-8.8-3.4c-5,0-9.6,2.8-11.8,7.3l4.4,3.4  C6.8,11.7,9.8,9.4,13.2,9.4z"})]})],5685)},427538,a=>{var b=a.i(843476),c=a.i(997053),d=a.i(681401);let e=c.z.span`
  padding: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem; /* 150% */
  border-radius: var(--privy-border-radius-xs);
  display: flex;
  align-items: center;
  ${a=>{let b,d;"green"===a.$color&&(b="var(--privy-color-success-dark)",d="var(--privy-color-success-light)"),"red"===a.$color&&(b="var(--privy-color-error)",d="var(--privy-color-error-light)"),"gray"===a.$color&&(b="var(--privy-color-foreground-2)",d="var(--privy-color-background-2)");let e=c.q`
      from, to {
        background-color: ${d};
      }

      50% {
        background-color: rgba(${d}, 0.8);
      }
    `;return c.m`
      color: ${b};
      background-color: ${d};
      ${a.$isPulsing&&c.m`
        animation: ${e} 3s linear infinite;
      `};
    `}}

  ${d.L}
`;a.s(["C",0,({children:a,color:c,isLoading:d,isPulsing:f,...g})=>(0,b.jsx)(e,{$color:c,$isLoading:d,$isPulsing:f,...g,children:a})])},430021,a=>{var b=a.i(843476),c=a.i(271645),d=a.i(997053),e=a.i(81039),f=a.i(422749),g=a.i(683853),h=a.i(233794),i=a.i(197623),j=a.i(524086),k=a.i(427538);let l=(0,c.forwardRef)((a,d)=>{let l=(0,g.u)(),[o,p]=(0,c.useState)(!1),{accountType:q}=(0,h.a)(),[r,s]=(0,c.useState)(""),[t,u]=(0,c.useState)(a.defaultCountry??l?.intl.defaultCountry??"US"),v=(0,e.C)(r,t),w=(0,e.M)(t),x=(0,e.o)(t),y=(0,f.f)(t),z=!v,[A,B]=(0,c.useState)(!1),C=y.length,D=b=>{let c=b.target.value;u(c),s(""),a.onChange&&a.onChange({rawPhoneNumber:r,qualifiedPhoneNumber:(0,e.A)(r,c),countryCode:c,isValid:(0,e.C)(r,t)})},E=(b,c)=>{try{let d=b.replace(/\D/g,"")===r.replace(/\D/g,"")?b:w.input(b);s(d),a.onChange&&a.onChange({rawPhoneNumber:d,qualifiedPhoneNumber:(0,e.A)(b,c),countryCode:c,isValid:(0,e.C)(b,c)})}catch(a){console.error("Error processing phone number:",a)}},F=()=>{B(!0);let b=(0,e.A)(r,t);a.onSubmit({rawPhoneNumber:r,qualifiedPhoneNumber:b,countryCode:t,isValid:(0,e.C)(r,t)}).finally(()=>B(!1))};return(0,c.useEffect)(()=>{if(a.defaultValue){let b=(0,e.N)(a.defaultValue);w.reset(),D({target:{value:b.countryCode}}),E(b.phone,b.countryCode)}},[a.defaultValue]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{children:(0,b.jsxs)(n,{$callingCodeLength:C,$stacked:a.stacked,children:[(0,b.jsx)(j.P,{value:t,onChange:D}),(0,b.jsx)("input",{ref:d,id:"phone-number-input",className:"login-method-button",type:"tel",placeholder:x,onFocus:()=>p(!0),onChange:a=>{E(a.target.value,t)},onKeyUp:a=>{"Enter"===a.key&&F()},value:r,autoComplete:"tel"}),"phone"!==q||o||a.hideRecent?a.stacked||a.noIncludeSubmitButton?(0,b.jsx)("span",{}):(0,b.jsx)(i.E,{isSubmitting:A,onClick:F,disabled:z,children:"Submit"}):(0,b.jsx)(k.C,{color:"gray",children:"Recent"})]})}),a.stacked&&!a.noIncludeSubmitButton?(0,b.jsx)(i.P,{loading:A,loadingText:null,onClick:F,disabled:z,children:"Submit"}):null]})}),m=d.z.div`
  width: 100%;
`,n=d.z.label`
  --country-code-dropdown-width: calc(54px + calc(12 * ${a=>a.$callingCodeLength}px));
  --phone-input-extra-padding-left: calc(12px + calc(3 * ${a=>a.$callingCodeLength}px));
  display: block;
  position: relative;
  width: 100%;

  /* Tablet and Up */
  @media (min-width: 441px) {
    --country-code-dropdown-width: calc(52px + calc(10 * ${a=>a.$callingCodeLength}px));
  }

  && > select {
    font-size: 16px;
    height: 24px;
    position: absolute;
    margin: 13px calc(var(--country-code-dropdown-width) / 4);
    line-height: 24px;
    width: var(--country-code-dropdown-width);
    background-color: var(--privy-color-background);
    background-size: auto;
    background-position-x: right;
    cursor: pointer;

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      width: var(--country-code-dropdown-width);
    }

    :focus {
      outline: none;
      box-shadow: none;
    }
  }

  && > input {
    font-size: 16px;
    line-height: 24px;
    color: var(--privy-color-foreground);

    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    padding: 12px 88px 12px
      calc(var(--country-code-dropdown-width) + var(--phone-input-extra-padding-left));
    padding-right: ${a=>a.$stacked?"16px":"88px"};
    flex-grow: 1;
    background: var(--privy-color-background);
    border: 1px solid var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
    width: 100%;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }

    :autofill,
    :-webkit-autofill {
      background: var(--privy-color-background);
    }

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      padding-right: 78px;
    }
  }

  && > :last-child {
    right: 16px;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > button:last-child {
    right: 0;
    line-height: 24px;
    padding: 13px 17px;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }
  }

  && > input::placeholder {
    color: var(--privy-color-foreground-3);
  }
`;a.s(["C",0,l])},952573,a=>{var b=a.i(843476),c=a.i(643531),d=a.i(174886),e=a.i(271645),f=a.i(997053);let g=f.z.button`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: 0.5rem;

  && {
    color: var(--privy-color-foreground);
    font-weight: 500;
  }

  svg {
    width: 0.875rem;
    height: 0.875rem;
  }
`,h=f.z.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: var(--privy-color-foreground-2);
`,i=(0,f.z)(c.f)`
  color: var(--privy-color-icon-success);
  flex-shrink: 0;
`,j=(0,f.z)(d.f)`
  color: var(--privy-color-icon-muted);
  flex-shrink: 0;
`;a.s(["C",0,function({children:a,iconOnly:c,value:d,hideCopyIcon:f,onCopy:k,iconSize:l=14,...m}){let[n,o]=(0,e.useState)(!1);return(0,b.jsxs)(g,{...m,onClick:()=>{navigator.clipboard.writeText(d||("string"==typeof a?a:"")).then(()=>k?.()).catch(console.error),o(!0),setTimeout(()=>o(!1),1500)},children:[a," ",n?(0,b.jsxs)(h,{children:[(0,b.jsx)(i,{size:l})," ",!c&&"Copied"]}):!f&&(0,b.jsx)(j,{size:l})]})},"a",0,({value:a,includeChildren:c,children:d,...f})=>{let[k,l]=(0,e.useState)(!1),m=()=>{navigator.clipboard.writeText(a).catch(console.error),l(!0),setTimeout(()=>l(!1),1500)};return(0,b.jsxs)(b.Fragment,{children:[c?(0,b.jsx)(g,{...f,onClick:m,children:d}):(0,b.jsx)(b.Fragment,{children:d}),(0,b.jsx)(g,{...f,onClick:m,children:k?(0,b.jsx)(h,{children:(0,b.jsx)(i,{})}):(0,b.jsx)(j,{})})]})}])},510912,a=>{var b=a.i(843476),c=a.i(271645);let d=c.forwardRef(function({title:a,titleId:b,...d},e){return c.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:e,"aria-labelledby":b},d),a?c.createElement("title",{id:b},a):null,c.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"}))});var e=a.i(997053);let f=e.z.div`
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
`;a.s(["I",0,({children:a,theme:c,className:e})=>(0,b.jsxs)(f,{$theme:c,className:e,children:[(0,b.jsx)(d,{width:"16px",height:"16px",color:"var(--privy-color-foreground-2)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(g,{$theme:c,children:a})]})],510912)},681401,a=>{var b=a.i(997053);let c=b.q`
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
`;a.s(["C",0,o,"S",0,v,"a",0,i,"b",0,j])},567964,a=>{var b=a.i(843476),c=a.i(197623),d=a.i(6992);a.s(["S",0,({primaryCta:a,secondaryCta:e,helpText:f,footerText:g,watermark:h=!0,children:i,...j})=>{let k=a||e?(0,b.jsxs)(b.Fragment,{children:[a&&(()=>{let{label:d,...e}=a,f=e.variant||"primary";return(0,b.jsx)(c.B,{...e,variant:f,style:{width:"100%",...e.style},children:d})})(),e&&(()=>{let{label:a,...d}=e,f=d.variant||"secondary";return(0,b.jsx)(c.B,{...d,variant:f,style:{width:"100%",...d.style},children:a})})()]}):null;return(0,b.jsxs)(d.S,{id:j.id,className:j.className,children:[(0,b.jsx)(d.S.Header,{...j}),i?(0,b.jsx)(d.S.Body,{children:i}):null,f||k||h?(0,b.jsxs)(d.S.Footer,{children:[f?(0,b.jsx)(d.S.HelpText,{children:f}):null,k?(0,b.jsx)(d.S.Actions,{children:k}):null,h?(0,b.jsx)(d.S.Watermark,{}):null]}):null,g?(0,b.jsx)(d.S.FooterText,{children:g}):null]})}])},439715,a=>{var b=a.i(843476),c=a.i(664659),d=a.i(271645),e=a.i(997053),f=a.i(437003),g=a.i(556568),h=a.i(567964);let i=e.z.span`
  position: relative;
  background-color: var(--privy-color-background);
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  font-kerning: none;
  font-feature-settings: 'calt' off;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  cursor: pointer;

  && {
    color: var(--privy-color-foreground);
    font-size: ${({$size:a})=>"small"===a?"2.25rem":"compact"===a?"3rem":"3.75rem"};
    font-style: normal;
    font-weight: 600;
    line-height: 5.375rem;
  }
`,j=e.z.input`
  appearance: none;
  align-self: flex-start;
  min-width: 1ch;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: inherit;
  letter-spacing: inherit;
  text-align: left;
  caret-color: currentcolor;

  &:focus {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }
`,k=e.z.span`
  position: absolute;
  visibility: hidden;
  white-space: pre;
  pointer-events: none;
`,l=e.z.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;
  font-size: ${({$size:a})=>"small"===a?"0.75rem":"compact"===a?"0.875rem":"1rem"};
  font-style: normal;
  font-weight: 600;
  line-height: 1.5rem;
  margin-top: 0.75rem;
`,m=e.z.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: auto;
  gap: 0.5rem;
  border: 1px solid var(--privy-color-border-default);
  border-radius: var(--privy-border-radius-full);

  && {
    margin: auto;
    padding: 0.5rem 1rem;
  }
`,n=e.z.div`
  svg {
    width: 1rem;
    height: 1rem;
    border-radius: var(--privy-border-radius-full);
    overflow: hidden;
    border: solid 0.1px var(--privy-color-border-default);
  }
`,o=e.z.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.375rem;
`,p=e.z.div`
  color: var(--privy-color-foreground);

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`,q=e.z.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  max-height: 20.875rem;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,r=e.z.button`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-mdlg);
  border-style: solid;
  display: flex;

  && {
    padding: 0.75rem 1rem;
  }
`,s=e.z.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
`,t=e.z.div`
  svg {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: var(--privy-border-radius-full);
    overflow: hidden;
    border: solid 0.1px var(--privy-color-border-default);
  }
`,u=e.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
`,v=e.z.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.25rem;
`,w=e.z.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
`;a.s(["A",0,({currency:a="usd",value:c,onChange:e,inputMode:h="decimal",autoFocus:m})=>{let[n,o]=(0,d.useState)("0"),[p,q]=(0,d.useState)(null),r=(0,d.useRef)(null),s=(0,d.useRef)(null),t=c??n,u=f.S[a]?.symbol??"$",v=t.length>9?"small":t.length>6?"compact":"default";(0,d.useLayoutEffect)(()=>{let a=s.current?.offsetWidth;q(a?Math.ceil(a)+2:null)},[v,t]);let w=(0,d.useCallback)(a=>{let b=(0,g.s)(a.target.value)||"0";e?e(b):o(b)},[e]),x=(0,d.useCallback)(a=>{!(["Delete","Backspace","Tab","Escape","Enter",".","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(a.key)||(a.ctrlKey||a.metaKey)&&["a","c","v","x"].includes(a.key.toLowerCase()))&&(a.key>="0"&&a.key<="9"||a.preventDefault())},[]);return(0,b.jsxs)(i,{$size:v,onClick:()=>r.current?.focus(),children:[(0,b.jsx)(l,{$size:v,children:u}),(0,b.jsx)(j,{ref:r,type:"text",inputMode:h,value:t,onChange:w,onKeyDown:x,autoFocus:m,placeholder:"0","aria-label":"Amount",style:p?{width:`${p}px`}:void 0}),(0,b.jsx)(k,{ref:s,"aria-hidden":"true",children:t}),(0,b.jsx)(l,{$size:v,style:{opacity:0},children:u})]})},"C",0,({selectedAsset:a,onEditSourceAsset:d})=>{let{icon:e}=f.S[a];return(0,b.jsxs)(m,{onClick:d,children:[(0,b.jsx)(n,{children:e}),(0,b.jsx)(o,{children:a.toLocaleUpperCase()}),(0,b.jsx)(p,{children:(0,b.jsx)(c.f,{})})]})},"S",0,({opts:a,isLoading:c,onSelectSource:d})=>(0,b.jsx)(h.S,{showClose:!1,showBack:!0,onBack:()=>d(a.source.selectedAsset),title:"Select currency",children:(0,b.jsx)(q,{children:a.source.assets.map(a=>{let{icon:e,name:g}=f.S[a];return(0,b.jsx)(r,{onClick:()=>d(a),disabled:c,children:(0,b.jsxs)(s,{children:[(0,b.jsx)(t,{children:e}),(0,b.jsxs)(u,{children:[(0,b.jsx)(v,{children:g}),(0,b.jsx)(w,{children:a.toLocaleUpperCase()})]})]})},a)})})})])},98341,a=>{var b=a.i(843476),c=a.i(530448),d=a.i(997053);let e=d.z.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-warn-bg);
  border: 1px solid var(--privy-color-border-warning);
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
`;a.s(["W",0,({children:a,theme:d,className:g})=>(0,b.jsxs)(e,{$theme:d,className:g,children:[(0,b.jsx)(c.f,{width:"16px",height:"16px",color:"var(--privy-color-icon-warning)",strokeWidth:2,style:{flexShrink:0}}),(0,b.jsx)(f,{$theme:d,children:a})]})])},556568,a=>{a.s(["s",0,(a,b)=>{let[c="",...d]=a.replace(/[^\d.]/g,"").split("."),e=c.replace(/^0+(?=\d)/,"");return 0===d.length||0===b?e:`${e||"0"}.${d.join("").slice(0,b)}`}])},108904,a=>{var b=a.i(997053),c=a.i(94300),d=a.i(567964);let e=(0,b.z)(d.S)`
  #privy-content-footer-container {
    margin-top: 0;
  }
`,f=b.z.p`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: var(--privy-color-foreground-3);
  margin: 0.25rem 0 0;
`,g=b.z.img`
  width: 2rem;
  height: 2rem;
  border-radius: var(--privy-border-radius-full);
  object-fit: cover;
  flex-shrink: 0;
`,h=b.z.img`
  width: 2rem;
  height: 2rem;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
`,i=b.z.span`
  font-weight: 500;
`,j=b.z.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground-3);
  margin-left: auto;
`,k=b.z.span`
  width: 2rem;
  height: 2rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-2);
  color: var(--privy-color-icon-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;

  svg {
    width: 1.125rem;
    height: 1.125rem;
  }
`,l=b.z.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,m=b.z.span`
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--privy-color-foreground-3);
`;b.z.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  min-height: 2.25rem;
  border-radius: 6.25rem;
  border: none;
  background-color: var(--privy-color-background-2);

  input {
    flex: 1;
    border: none;
    outline: none;
    box-shadow: none;
    font-size: 0.875rem;
    line-height: 1.25rem;
    background: transparent;
    color: var(--privy-color-foreground);

    &:focus {
      outline: none;
      box-shadow: none;
    }

    &::placeholder {
      color: var(--privy-color-foreground-3);
    }
  }
`;let n=b.z.button`
  && {
    position: relative;
    width: 100%;
    display: flex;
    gap: 0.75rem;
    align-items: center;
    padding: 0.625rem 0.75rem;
    min-height: 3.5rem;
    border: 1px solid
      ${a=>a.$selected?"var(--privy-color-icon-interactive)":"var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md);
    background-color: ${a=>a.$selected?"var(--privy-color-info-bg)":"transparent"};
    color: var(--privy-color-foreground);
    font-size: 0.875rem;
    line-height: 1.5rem;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      opacity: ${a=>a.$selected?1:.5};
      cursor: not-allowed;
    }

    &:focus {
      outline: none;
      box-shadow: none;
    }

    &:focus-visible {
      box-shadow: var(--privy-shadow-focus-ring);
    }
  }
`,o=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 3rem 0;
`,p=b.z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0.5rem 0;
`,q=b.z.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`,r=b.z.div`
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: ${a=>"done"===a.$status?"var(--privy-color-success-light)":"var(--privy-color-background-2)"};
`,s=b.z.div`
  width: 2px;
  height: 1rem;
  background-color: var(--privy-color-background-2);
  margin-left: 0.6875rem;
`,t=b.z.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground);
`;b.z.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background-2);
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-foreground-3);
`;let u=b.z.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8125rem;
  line-height: 1.25rem;
`,v=b.z.span`
  color: var(--privy-color-foreground);
  font-weight: 400;
`,w=b.z.span`
  color: var(--privy-color-foreground);
  font-weight: 500;
  text-align: right;
  max-width: 60%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,x=(0,b.z)(c.L)`
  && {
    margin-left: auto;
    height: 1.5rem;
    width: 1.5rem;
    border-width: 2px;
    flex-shrink: 0;
  }
`;a.s(["C",0,e,"L",0,o,"M",0,k,"N",0,h,"O",0,n,"S",0,f,"T",0,p,"a",0,l,"b",0,i,"c",0,m,"d",0,q,"e",0,r,"f",0,t,"g",0,s,"h",0,g,"i",0,u,"j",0,v,"k",0,w,"l",0,x,"m",0,j])},475254,a=>{var b=a.i(271645);let c=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)},d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim();var e={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let f=(0,b.forwardRef)(({color:a="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,b.createElement)("svg",{ref:l,...e,width:c,height:c,stroke:a,strokeWidth:g?24*Number(f)/Number(c):f,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(i)?i:[i]]));a.s(["f",0,(a,e)=>{let g=(0,b.forwardRef)(({className:g,...h},i)=>(0,b.createElement)(f,{ref:i,iconNode:e,className:d(`lucide-${c(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,g),...h}));return g.displayName=c(a),g}],475254)},643531,a=>{let b=(0,a.i(475254).f)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);a.s(["f",0,b],643531)},664659,a=>{let b=(0,a.i(475254).f)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);a.s(["f",0,b],664659)},798031,a=>{let b=(0,a.i(475254).f)("circle-x",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);a.s(["f",0,b])},373884,a=>{var b=a.i(798031);a.s(["f",()=>b.f])},174886,a=>{let b=(0,a.i(475254).f)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);a.s(["f",0,b],174886)},561659,423609,a=>{var b=a.i(475254);let c=(0,b.f)("credit-card",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);a.s(["f",0,c],561659);let d=(0,b.f)("landmark",[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]]);a.s(["f",0,d],423609)},270756,a=>{let b=(0,a.i(475254).f)("lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);a.s(["f",0,b],270756)},826707,a=>{let b=(0,a.i(475254).f)("smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);a.s(["f",0,b],826707)},284614,503269,214520,694421,140721,a=>{let b=(0,a.i(475254).f)("user",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);a.s(["f",0,b],284614);var c=a.i(271645),d=a.i(174080),e=a.i(914189);a.s(["f",0,function(a,b,f){let[g,h]=(0,c.useState)(f),i=void 0!==a,j=(0,c.useRef)(i),k=(0,c.useRef)(!1),l=(0,c.useRef)(!1);return!i||j.current||k.current?i||!j.current||l.current||(l.current=!0,j.current=i,console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")):(k.current=!0,j.current=i,console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")),[i?a:g,(0,e.f)(a=>(i||(0,d.flushSync)(()=>h(a)),null==b?void 0:b(a)))]}],503269),a.s(["f",0,function(a){let[b]=(0,c.useState)(a);return b}],214520);var f=a.i(746725);function g(a={},b=null,d=[]){for(let[e,f]of Object.entries(a))!function a(b,d,e){if(Array.isArray(e))for(let[c,f]of e.entries())a(b,h(d,c.toString()),f);else e instanceof Date?b.push([d,e.toISOString()]):"boolean"==typeof e?b.push([d,e?"1":"0"]):"string"==typeof e?b.push([d,e]):"number"==typeof e?b.push([d,`${e}`]):null==e?b.push([d,""]):function(a){if("[object Object]"!==Object.prototype.toString.call(a))return!1;let b=Object.getPrototypeOf(a);return null===b||null===Object.getPrototypeOf(b)}(e)&&!(0,c.isValidElement)(e)&&g(e,d,b)}(d,h(b,e),f);return d}function h(a,b){return a?a+"["+b+"]":b}a.s(["U",0,g,"o",0,function(a){var b,c;let d=null!=(b=null==a?void 0:a.form)?b:a.closest("form");if(d){for(let b of d.elements)if(b!==a&&("INPUT"===b.tagName&&"submit"===b.type||"BUTTON"===b.tagName&&"submit"===b.type||"INPUT"===b.nodeName&&"image"===b.type))return void b.click();null==(c=d.requestSubmit)||c.call(d)}}],694421);var i=a.i(700020),j=a.i(2788);let k=(0,c.createContext)(null);function l({children:a}){let b=(0,c.useContext)(k);if(!b)return c.default.createElement(c.default.Fragment,null,a);let{target:e}=b;return e?(0,d.createPortal)(c.default.createElement(c.default.Fragment,null,a),e):null}function m({setForm:a,formId:b}){return(0,c.useEffect)(()=>{if(b){let c=document.getElementById(b);c&&a(c)}},[a,b]),b?null:c.default.createElement(j.g,{features:j.X.Hidden,as:"input",type:"hidden",hidden:!0,readOnly:!0,ref:b=>{if(!b)return;let c=b.closest("form");c&&a(c)}})}a.s(["f",0,function({data:a,form:b,disabled:d,onReset:e,overrides:h}){let[k,n]=(0,c.useState)(null),o=(0,f.f)();return(0,c.useEffect)(()=>{if(e&&k)return o.addEventListener(k,"reset",e)},[k,b,e]),c.default.createElement(l,null,c.default.createElement(m,{setForm:n,formId:b}),g(a).map(([a,e])=>c.default.createElement(j.g,{features:j.X.Hidden,...(0,i.x)({key:a,as:"input",type:"hidden",hidden:!0,readOnly:!0,form:b,disabled:d,name:a,value:e,...h})})))}],140721)},252754,a=>{let b=(0,a.i(475254).f)("wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);a.s(["f",0,b],252754)},37727,a=>{let b=(0,a.i(475254).f)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);a.s(["X",0,b],37727)},783222,433336,394487,a=>{let b,c=a=>{var b;if("object"==typeof a&&null!=a&&"window"in a&&a.window===a)return a.document;return null!==(b=a)&&"object"==typeof b&&"nodeType"in b&&"number"==typeof b.nodeType&&9===a.nodeType?a:a?.ownerDocument??("u">typeof document?document:void 0)},d=a=>{let b=c(a);return b?.defaultView??("u">typeof window?window:void 0)};function e(a,b){return!!b&&!!a&&a.contains(b)}function f(a){return a.target}"u">typeof Element&&Element.prototype;let g=["input:not([disabled]):not([type=hidden])","select:not([disabled])","textarea:not([disabled])","button:not([disabled])","a[href]","area[href]","summary","iframe","object","embed","audio[controls]","video[controls]",'[contenteditable]:not([contenteditable^="false"])',"permission"];g.join(":not([hidden]),"),g.push('[tabindex]:not([tabindex="-1"]):not([disabled])'),g.join(':not([hidden]):not([tabindex="-1"]),');var h=a.i(271645);let i="u">typeof document?h.default.useLayoutEffect:()=>{};function j(a){return a.nativeEvent=a,a.isDefaultPrevented=()=>a.defaultPrevented,a.isPropagationStopped=()=>a.cancelBubble,a.persist=()=>{},a}function k(a){let b=(0,h.useRef)({isFocused:!1,observer:null});return i(()=>{let a=b.current;return()=>{a.observer&&(a.observer.disconnect(),a.observer=null)}},[]),(0,h.useCallback)(c=>{let d=f(c);(d instanceof HTMLButtonElement||d instanceof HTMLInputElement||d instanceof HTMLTextAreaElement||d instanceof HTMLSelectElement)&&(b.current.isFocused=!0,d.addEventListener("focusout",c=>{if(b.current.isFocused=!1,d.disabled){let b=j(c);a?.(b)}b.current.observer&&(b.current.observer.disconnect(),b.current.observer=null)},{once:!0}),b.current.observer=new MutationObserver(()=>{if(b.current.isFocused&&d.disabled){b.current.observer?.disconnect();let a=d===((a=document)=>a.activeElement)()?null:((a=document)=>a.activeElement)();d.dispatchEvent(new FocusEvent("blur",{relatedTarget:a})),d.dispatchEvent(new FocusEvent("focusout",{bubbles:!0,relatedTarget:a}))}}),b.current.observer.observe(d,{attributes:!0,attributeFilter:["disabled"]}))},[a])}function l(a){if("u"<typeof window||null==window.navigator)return!1;let b=window.navigator.userAgentData?.brands;return Array.isArray(b)&&b.some(b=>a.test(b.brand))||a.test(window.navigator.userAgent)}function m(a){return"u">typeof window&&null!=window.navigator&&a.test(window.navigator.userAgentData?.platform||window.navigator.platform)}function n(a){let b=null;return()=>(null==b&&(b=a()),b)}let o=n(function(){return m(/^Mac/i)}),p=n(function(){return m(/^iPhone/i)}),q=n(function(){return m(/^iPad/i)||o()&&navigator.maxTouchPoints>1}),r=n(function(){return p()||q()});n(function(){return o()||r()});let s=n(function(){return l(/AppleWebKit/i)&&(r()||!t())});n(function(){return s()&&!t()&&!v()});let t=n(function(){return l(/Chrome|CriOS|CrMo/i)}),u=n(function(){return l(/Android/i)}),v=n(function(){return l(/(Firefox|FxiOS)/i)});function w(a,b,c=!0){let{metaKey:d,ctrlKey:e,altKey:f,shiftKey:g}=b,h=s()&&o()&&!q()&&1?new KeyboardEvent("keydown",{keyIdentifier:"Enter",metaKey:d,ctrlKey:e,altKey:f,shiftKey:g}):new MouseEvent("click",{metaKey:d,ctrlKey:e,altKey:f,shiftKey:g,detail:1,bubbles:!0,cancelable:!0});w.isOpening=c,a.focus({preventScroll:!0}),a.dispatchEvent(h),w.isOpening=!1}w.isOpening=!1;let x={prefix:String(Math.round(1e10*Math.random())),current:0};h.default.createContext(x),h.default.createContext(!1),"u">typeof window&&window.document&&window.document.createElement,new WeakMap;h.default.useId;let y=null,z=new Set,A=new Map,B=!1,C=!1,D={Tab:!0,Escape:!0};function E(a,b){for(let c of z)c(a,b)}function F(a){B=!0,w.isOpening||a.metaKey||!o()&&a.altKey||a.ctrlKey||"Control"===a.key||"Shift"===a.key||"Meta"===a.key||(y="keyboard",E("keyboard",a))}function G(a){y="pointer","pointerType"in a&&a.pointerType,("mousedown"===a.type||"pointerdown"===a.type)&&(B=!0,E("pointer",a))}function H(a){w.isOpening||(""!==a.pointerType||!a.isTrusted)&&(u()&&a.pointerType?"click"!==a.type||1!==a.buttons:0!==a.detail||a.pointerType)||(B=!0,y="virtual")}function I(a){let b=f(a),e=d(b),g=c(b);if(b===e){C=!0;return}b!==g&&a.isTrusted&&(B||C||(y="virtual",E("virtual",a)),B=!1,C=!1)}function J(){B=!1,C=!0}function K(a){let b=((a=document)=>a.activeElement)(c(f(a)));queueMicrotask(()=>{var d;((a=document)=>a.activeElement)(c(f(a)))!==b&&(y=d="keyboard",E(d,null))})}function L(a){if("u"<typeof window||"u"<typeof document)return;let b=d(a),e=c(a);if(A.get(b))return;let f=b.HTMLElement.prototype.focus;Reflect.defineProperty(b.HTMLElement.prototype,"focus",{configurable:!0,writable:!0,value:function(){B=!0,f.apply(this,arguments)}}),e.addEventListener("keydown",F,!0),e.addEventListener("keyup",F,!0),e.addEventListener("click",H,!0),e.addEventListener("invalid",K,!0),b.addEventListener("focus",I,!0),b.addEventListener("blur",J,!1),"u">typeof PointerEvent&&(e.addEventListener("pointerdown",G,!0),e.addEventListener("pointermove",G,!0),e.addEventListener("pointerup",G,!0)),b.addEventListener("beforeunload",()=>{M(a)},{once:!0}),A.set(b,{focus:f})}let M=(a,b)=>{let e=d(a),f=c(a);b&&f.removeEventListener("DOMContentLoaded",b),A.has(e)&&(Reflect.defineProperty(e.HTMLElement.prototype,"focus",{configurable:!0,writable:!0,value:A.get(e).focus}),f.removeEventListener("keydown",F,!0),f.removeEventListener("keyup",F,!0),f.removeEventListener("click",H,!0),f.removeEventListener("invalid",K,!0),e.removeEventListener("focus",I,!0),e.removeEventListener("blur",J,!1),"u">typeof PointerEvent&&(f.removeEventListener("pointerdown",G,!0),f.removeEventListener("pointermove",G,!0),f.removeEventListener("pointerup",G,!0)),A.delete(e))};function N(){return"pointer"!==y}"u">typeof document&&("loading"!==(b=c(void 0)).readyState?L(void 0):b.addEventListener("DOMContentLoaded",()=>{L(void 0)}));let O=new Set(["checkbox","radio","range","color","file","image","button","submit","reset"]);function P(){let a=(0,h.useRef)(new Map),b=(0,h.useCallback)((b,c,d,e)=>{let f=e?.once?(...b)=>{a.current.delete(d),d(...b)}:d;a.current.set(d,{type:c,eventTarget:b,fn:f,options:e}),b.addEventListener(c,f,e)},[]),c=(0,h.useCallback)((b,c,d,e)=>{let f=a.current.get(d)?.fn||d;b.removeEventListener(c,f,e),a.current.delete(d)},[]),d=(0,h.useCallback)(()=>{a.current.forEach((a,b)=>{c(a.eventTarget,a.type,b,a.options)})},[c]);return(0,h.useEffect)(()=>d,[d]),{addGlobalListener:b,removeGlobalListener:c,removeAllGlobalListeners:d}}a.s(["f",0,function(a={}){var b;let{autoFocus:g=!1,isTextInput:i,within:l}=a,m=(0,h.useRef)({isFocused:!1,isFocusVisible:g||N()}),[n,o]=(0,h.useState)(!1),[p,q]=(0,h.useState)(()=>m.current.isFocused&&m.current.isFocusVisible),r=(0,h.useCallback)(()=>q(m.current.isFocused&&m.current.isFocusVisible),[]),s=(0,h.useCallback)(a=>{m.current.isFocused=a,m.current.isFocusVisible=N(),o(a),r()},[r]);b={enabled:n,isTextInput:i},L(),(0,h.useEffect)(()=>{if(b?.enabled===!1)return;let a=(a,e)=>{var g;let h,i,j,k,l,n,o,p;g=!!b?.isTextInput,i=c(h=e?f(e):void 0),k=void 0!==(j=d(h))?j.HTMLInputElement:HTMLInputElement,l=void 0!==j?j.HTMLTextAreaElement:HTMLTextAreaElement,n=void 0!==j?j.HTMLElement:HTMLElement,o=void 0!==j?j.KeyboardEvent:KeyboardEvent,p=((a=document)=>a.activeElement)(i),(g=g||p instanceof k&&!O.has(p.type)||p instanceof l||p instanceof n&&p.isContentEditable)&&"keyboard"===a&&e instanceof o&&!D[e.key]||(a=>{m.current.isFocusVisible=a,r()})(N())};return z.add(a),()=>{z.delete(a)}},[i,n]);let{focusProps:t}=function(a){let{isDisabled:b,onFocus:d,onBlur:e,onFocusChange:g}=a,i=(0,h.useCallback)(a=>{if(f(a)===a.currentTarget)return e&&e(a),g&&g(!1),!0},[e,g]),j=k(i),l=(0,h.useCallback)(a=>{let b=f(a),e=c(b),h=e?((a=document)=>a.activeElement)(e):((a=document)=>a.activeElement)();b===a.currentTarget&&b===h&&(d&&d(a),g&&g(!0),j(a))},[g,d,j]);return{focusProps:{onFocus:!b&&(d||g||e)?l:void 0,onBlur:!b&&(e||g)?i:void 0}}}({isDisabled:l,onFocusChange:s}),{focusWithinProps:u}=function(a){let{isDisabled:b,onBlurWithin:d,onFocusWithin:g,onFocusWithinChange:i}=a,l=(0,h.useRef)({isFocusWithin:!1}),{addGlobalListener:m,removeAllGlobalListeners:n}=P(),o=(0,h.useCallback)(a=>{e(a.currentTarget,f(a))&&l.current.isFocusWithin&&!e(a.currentTarget,a.relatedTarget)&&(l.current.isFocusWithin=!1,n(),d&&d(a),i&&i(!1))},[d,i,l,n]),p=k(o),q=(0,h.useCallback)(a=>{if(!e(a.currentTarget,f(a)))return;let b=f(a),d=c(b),h=((a=document)=>a.activeElement)(d);if(!l.current.isFocusWithin&&h===b){g&&g(a),i&&i(!0),l.current.isFocusWithin=!0,p(a);let b=a.currentTarget;m(d,"focus",a=>{let c=f(a);if(l.current.isFocusWithin&&!e(b,c)){let a=new d.defaultView.FocusEvent("blur",{relatedTarget:c});Object.defineProperty(a,"target",{value:b}),Object.defineProperty(a,"currentTarget",{value:b}),o(j(a))}},{capture:!0})}},[g,i,p,m,o]);return b?{focusWithinProps:{onFocus:void 0,onBlur:void 0}}:{focusWithinProps:{onFocus:q,onBlur:o}}}({isDisabled:!l,onFocusWithinChange:s});return{isFocused:n,isFocusVisible:p,focusProps:l?u:t}}],783222);let Q=!1,R=null,S=0;function T(a){"touch"===a.pointerType&&(Q=!0,null!=R&&clearTimeout(R),R=setTimeout(()=>{Q=!1,R=null},500))}function U(){let a=c(null);if(void 0!==a)return 0===S&&"u">typeof PointerEvent&&a.addEventListener("pointerup",T),S++,()=>{!(--S>0)&&"u">typeof PointerEvent&&a.removeEventListener("pointerup",T)}}a.s(["f",0,function(a){let{onHoverStart:b,onHoverChange:d,onHoverEnd:g,isDisabled:i}=a,[j,k]=(0,h.useState)(!1),l=(0,h.useRef)({isHovered:!1,ignoreEmulatedMouseEvents:!1,pointerType:"",target:null}).current;(0,h.useEffect)(U,[]);let{addGlobalListener:m,removeAllGlobalListeners:n}=P(),{hoverProps:o,triggerHoverEnd:p}=(0,h.useMemo)(()=>{let a=(a,b)=>{let c=l.target;"touch"!==b&&l.isHovered&&c&&(l.pointerType="",l.target=null,l.isHovered=!1,n(),g&&g({type:"hoverend",target:c,pointerType:b}),d&&d(!1),k(!1))},h={};return"u">typeof PointerEvent&&(h.onPointerEnter=g=>{Q&&"mouse"===g.pointerType||((g,h)=>{if(i||"touch"===h||l.isHovered||!e(g.currentTarget,f(g)))return;l.pointerType=h,l.isHovered=!0;let j=g.currentTarget;l.target=j,m(c(f(g)),"pointerover",b=>{l.isHovered&&l.target&&!e(l.target,f(b))&&a(b,b.pointerType)},{capture:!0}),b&&b({type:"hoverstart",target:j,pointerType:h}),d&&d(!0),k(!0)})(g,g.pointerType)},h.onPointerLeave=b=>{!i&&e(b.currentTarget,f(b))&&a(b,b.pointerType)}),{hoverProps:h,triggerHoverEnd:a}},[b,d,g,i,l,m,n]);return(0,h.useEffect)(()=>{i&&p({currentTarget:l.target},l.pointerType)},[i]),{hoverProps:o,isHovered:j}}],433336);var V=a.i(402155),W=a.i(746725),X=a.i(914189);a.s(["f",0,function({disabled:a=!1}={}){let b=(0,h.useRef)(null),[c,d]=(0,h.useState)(!1),e=(0,W.f)(),f=(0,X.f)(()=>{b.current=null,d(!1),e.dispose()}),g=(0,X.f)(a=>{if(e.dispose(),null===b.current){b.current=a.currentTarget,d(!0);{let c=(0,V.o)(a.currentTarget);e.addEventListener(c,"pointerup",f,!1),e.addEventListener(c,"pointermove",a=>{if(b.current){var c,e;let f,g;d((f=a.width/2,g=a.height/2,c={top:a.clientY-g,right:a.clientX+f,bottom:a.clientY+g,left:a.clientX-f},e=b.current.getBoundingClientRect(),!(!c||!e||c.right<e.left||c.left>e.right||c.bottom<e.top||c.top>e.bottom)))}},!1),e.addEventListener(c,"pointercancel",f,!1)}}});return{pressed:c,pressProps:a?{}:{onPointerDown:g,onPointerUp:f,onClick:f}}}],394487)}]);})()