import{r as v,a as nc,R as ic,b as _}from"./vendor-b69f2a9f.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var Hs={exports:{}},bn={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rc=v,sc=Symbol.for("react.element"),oc=Symbol.for("react.fragment"),ac=Object.prototype.hasOwnProperty,cc=rc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,lc={key:!0,ref:!0,__self:!0,__source:!0};function qs(e,t,n){var i,r={},o=null,s=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(s=t.ref);for(i in t)ac.call(t,i)&&!lc.hasOwnProperty(i)&&(r[i]=t[i]);if(e&&e.defaultProps)for(i in t=e.defaultProps,t)r[i]===void 0&&(r[i]=t[i]);return{$$typeof:sc,type:e,key:o,ref:s,props:r,_owner:cc.current}}bn.Fragment=oc;bn.jsx=qs;bn.jsxs=qs;Hs.exports=bn;var a=Hs.exports,ci={},dr=nc;ci.createRoot=dr.createRoot,ci.hydrateRoot=dr.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function St(){return St=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},St.apply(this,arguments)}var Ce;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Ce||(Ce={}));const hr="popstate";function uc(e){e===void 0&&(e={});function t(i,r){let{pathname:o,search:s,hash:c}=i.location;return li("",{pathname:o,search:s,hash:c},r.state&&r.state.usr||null,r.state&&r.state.key||"default")}function n(i,r){return typeof r=="string"?r:sn(r)}return hc(t,n,null,e)}function U(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Li(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function dc(){return Math.random().toString(36).substr(2,8)}function pr(e,t){return{usr:e.state,key:e.key,idx:t}}function li(e,t,n,i){return n===void 0&&(n=null),St({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?ut(t):t,{state:n,key:t&&t.key||i||dc()})}function sn(e){let{pathname:t="/",search:n="",hash:i=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),i&&i!=="#"&&(t+=i.charAt(0)==="#"?i:"#"+i),t}function ut(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let i=e.indexOf("?");i>=0&&(t.search=e.substr(i),e=e.substr(0,i)),e&&(t.pathname=e)}return t}function hc(e,t,n,i){i===void 0&&(i={});let{window:r=document.defaultView,v5Compat:o=!1}=i,s=r.history,c=Ce.Pop,l=null,u=d();u==null&&(u=0,s.replaceState(St({},s.state,{idx:u}),""));function d(){return(s.state||{idx:null}).idx}function h(){c=Ce.Pop;let x=d(),w=x==null?null:x-u;u=x,l&&l({action:c,location:g.location,delta:w})}function p(x,w){c=Ce.Push;let b=li(g.location,x,w);n&&n(b,x),u=d()+1;let y=pr(b,u),j=g.createHref(b);try{s.pushState(y,"",j)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;r.location.assign(j)}o&&l&&l({action:c,location:g.location,delta:1})}function f(x,w){c=Ce.Replace;let b=li(g.location,x,w);n&&n(b,x),u=d();let y=pr(b,u),j=g.createHref(b);s.replaceState(y,"",j),o&&l&&l({action:c,location:g.location,delta:0})}function m(x){let w=r.location.origin!=="null"?r.location.origin:r.location.href,b=typeof x=="string"?x:sn(x);return b=b.replace(/ $/,"%20"),U(w,"No window.location.(origin|href) available to create URL for href: "+b),new URL(b,w)}let g={get action(){return c},get location(){return e(r,s)},listen(x){if(l)throw new Error("A history only accepts one active listener");return r.addEventListener(hr,h),l=x,()=>{r.removeEventListener(hr,h),l=null}},createHref(x){return t(r,x)},createURL:m,encodeLocation(x){let w=m(x);return{pathname:w.pathname,search:w.search,hash:w.hash}},push:p,replace:f,go(x){return s.go(x)}};return g}var fr;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(fr||(fr={}));function pc(e,t,n){return n===void 0&&(n="/"),fc(e,t,n,!1)}function fc(e,t,n,i){let r=typeof t=="string"?ut(t):t,o=Di(r.pathname||"/",n);if(o==null)return null;let s=Ys(e);mc(s);let c=null;for(let l=0;c==null&&l<s.length;++l){let u=kc(o);c=Sc(s[l],u,i)}return c}function Ys(e,t,n,i){t===void 0&&(t=[]),n===void 0&&(n=[]),i===void 0&&(i="");let r=(o,s,c)=>{let l={relativePath:c===void 0?o.path||"":c,caseSensitive:o.caseSensitive===!0,childrenIndex:s,route:o};l.relativePath.startsWith("/")&&(U(l.relativePath.startsWith(i),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(i.length));let u=ke([i,l.relativePath]),d=n.concat(l);o.children&&o.children.length>0&&(U(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Ys(o.children,t,d,u)),!(o.path==null&&!o.index)&&t.push({path:u,score:jc(u,o.index),routesMeta:d})};return e.forEach((o,s)=>{var c;if(o.path===""||!((c=o.path)!=null&&c.includes("?")))r(o,s);else for(let l of Ks(o.path))r(o,s,l)}),t}function Ks(e){let t=e.split("/");if(t.length===0)return[];let[n,...i]=t,r=n.endsWith("?"),o=n.replace(/\?$/,"");if(i.length===0)return r?[o,""]:[o];let s=Ks(i.join("/")),c=[];return c.push(...s.map(l=>l===""?o:[o,l].join("/"))),r&&c.push(...s),c.map(l=>e.startsWith("/")&&l===""?"/":l)}function mc(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:Pc(t.routesMeta.map(i=>i.childrenIndex),n.routesMeta.map(i=>i.childrenIndex)))}const gc=/^:[\w-]+$/,yc=3,xc=2,vc=1,bc=10,wc=-2,mr=e=>e==="*";function jc(e,t){let n=e.split("/"),i=n.length;return n.some(mr)&&(i+=wc),t&&(i+=xc),n.filter(r=>!mr(r)).reduce((r,o)=>r+(gc.test(o)?yc:o===""?vc:bc),i)}function Pc(e,t){return e.length===t.length&&e.slice(0,-1).every((i,r)=>i===t[r])?e[e.length-1]-t[t.length-1]:0}function Sc(e,t,n){n===void 0&&(n=!1);let{routesMeta:i}=e,r={},o="/",s=[];for(let c=0;c<i.length;++c){let l=i[c],u=c===i.length-1,d=o==="/"?t:t.slice(o.length)||"/",h=gr({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),p=l.route;if(!h&&u&&n&&!i[i.length-1].route.index&&(h=gr({path:l.relativePath,caseSensitive:l.caseSensitive,end:!1},d)),!h)return null;Object.assign(r,h.params),s.push({params:r,pathname:ke([o,h.pathname]),pathnameBase:Mc(ke([o,h.pathnameBase])),route:p}),h.pathnameBase!=="/"&&(o=ke([o,h.pathnameBase]))}return s}function gr(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,i]=Cc(e.path,e.caseSensitive,e.end),r=t.match(n);if(!r)return null;let o=r[0],s=o.replace(/(.)\/+$/,"$1"),c=r.slice(1);return{params:i.reduce((u,d,h)=>{let{paramName:p,isOptional:f}=d;if(p==="*"){let g=c[h]||"";s=o.slice(0,o.length-g.length).replace(/(.)\/+$/,"$1")}const m=c[h];return f&&!m?u[p]=void 0:u[p]=(m||"").replace(/%2F/g,"/"),u},{}),pathname:o,pathnameBase:s,pattern:e}}function Cc(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Li(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let i=[],r="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,c,l)=>(i.push({paramName:c,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(i.push({paramName:"*"}),r+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?r+="\\/*$":e!==""&&e!=="/"&&(r+="(?:(?=\\/|$))"),[new RegExp(r,t?void 0:"i"),i]}function kc(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Li(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Di(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,i=e.charAt(n);return i&&i!=="/"?null:e.slice(n)||"/"}const Tc=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ac=e=>Tc.test(e);function Vc(e,t){t===void 0&&(t="/");let{pathname:n,search:i="",hash:r=""}=typeof e=="string"?ut(e):e,o;if(n)if(Ac(n))o=n;else{if(n.includes("//")){let s=n;n=n.replace(/\/\/+/g,"/"),Li(!1,"Pathnames cannot have embedded double slashes - normalizing "+(s+" -> "+n))}n.startsWith("/")?o=yr(n.substring(1),"/"):o=yr(n,t)}else o=t;return{pathname:o,search:Ec(i),hash:Ic(r)}}function yr(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(r=>{r===".."?n.length>1&&n.pop():r!=="."&&n.push(r)}),n.length>1?n.join("/"):"/"}function Dn(e,t,n,i){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Rc(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Xs(e,t){let n=Rc(e);return t?n.map((i,r)=>r===n.length-1?i.pathname:i.pathnameBase):n.map(i=>i.pathnameBase)}function Zs(e,t,n,i){i===void 0&&(i=!1);let r;typeof e=="string"?r=ut(e):(r=St({},e),U(!r.pathname||!r.pathname.includes("?"),Dn("?","pathname","search",r)),U(!r.pathname||!r.pathname.includes("#"),Dn("#","pathname","hash",r)),U(!r.search||!r.search.includes("#"),Dn("#","search","hash",r)));let o=e===""||r.pathname==="",s=o?"/":r.pathname,c;if(s==null)c=n;else{let h=t.length-1;if(!i&&s.startsWith("..")){let p=s.split("/");for(;p[0]==="..";)p.shift(),h-=1;r.pathname=p.join("/")}c=h>=0?t[h]:"/"}let l=Vc(r,c),u=s&&s!=="/"&&s.endsWith("/"),d=(o||s===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const ke=e=>e.join("/").replace(/\/\/+/g,"/"),Mc=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Ec=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Ic=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function zc(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Js=["post","put","patch","delete"];new Set(Js);const Lc=["get",...Js];new Set(Lc);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ct(){return Ct=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Ct.apply(this,arguments)}const Oi=v.createContext(null),Dc=v.createContext(null),Ge=v.createContext(null),wn=v.createContext(null),He=v.createContext({outlet:null,matches:[],isDataRoute:!1}),Qs=v.createContext(null);function Oc(e,t){let{relative:n}=t===void 0?{}:t;Mt()||U(!1);let{basename:i,navigator:r}=v.useContext(Ge),{hash:o,pathname:s,search:c}=to(e,{relative:n}),l=s;return i!=="/"&&(l=s==="/"?i:ke([i,s])),r.createHref({pathname:l,search:c,hash:o})}function Mt(){return v.useContext(wn)!=null}function Et(){return Mt()||U(!1),v.useContext(wn).location}function eo(e){v.useContext(Ge).static||v.useLayoutEffect(e)}function Bc(){let{isDataRoute:e}=v.useContext(He);return e?Zc():Nc()}function Nc(){Mt()||U(!1);let e=v.useContext(Oi),{basename:t,future:n,navigator:i}=v.useContext(Ge),{matches:r}=v.useContext(He),{pathname:o}=Et(),s=JSON.stringify(Xs(r,n.v7_relativeSplatPath)),c=v.useRef(!1);return eo(()=>{c.current=!0}),v.useCallback(function(u,d){if(d===void 0&&(d={}),!c.current)return;if(typeof u=="number"){i.go(u);return}let h=Zs(u,JSON.parse(s),o,d.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:ke([t,h.pathname])),(d.replace?i.replace:i.push)(h,d.state,d)},[t,i,s,o,e])}function to(e,t){let{relative:n}=t===void 0?{}:t,{future:i}=v.useContext(Ge),{matches:r}=v.useContext(He),{pathname:o}=Et(),s=JSON.stringify(Xs(r,i.v7_relativeSplatPath));return v.useMemo(()=>Zs(e,JSON.parse(s),o,n==="path"),[e,s,o,n])}function Fc(e,t){return Uc(e,t)}function Uc(e,t,n,i){Mt()||U(!1);let{navigator:r}=v.useContext(Ge),{matches:o}=v.useContext(He),s=o[o.length-1],c=s?s.params:{};s&&s.pathname;let l=s?s.pathnameBase:"/";s&&s.route;let u=Et(),d;if(t){var h;let x=typeof t=="string"?ut(t):t;l==="/"||(h=x.pathname)!=null&&h.startsWith(l)||U(!1),d=x}else d=u;let p=d.pathname||"/",f=p;if(l!=="/"){let x=l.replace(/^\//,"").split("/");f="/"+p.replace(/^\//,"").split("/").slice(x.length).join("/")}let m=pc(e,{pathname:f}),g=Hc(m&&m.map(x=>Object.assign({},x,{params:Object.assign({},c,x.params),pathname:ke([l,r.encodeLocation?r.encodeLocation(x.pathname).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?l:ke([l,r.encodeLocation?r.encodeLocation(x.pathnameBase).pathname:x.pathnameBase])})),o,n,i);return t&&g?v.createElement(wn.Provider,{value:{location:Ct({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:Ce.Pop}},g):g}function $c(){let e=Xc(),t=zc(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"},o=null;return v.createElement(v.Fragment,null,v.createElement("h2",null,"Unexpected Application Error!"),v.createElement("h3",{style:{fontStyle:"italic"}},t),n?v.createElement("pre",{style:r},n):null,o)}const _c=v.createElement($c,null);class Wc extends v.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?v.createElement(He.Provider,{value:this.props.routeContext},v.createElement(Qs.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Gc(e){let{routeContext:t,match:n,children:i}=e,r=v.useContext(Oi);return r&&r.static&&r.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=n.route.id),v.createElement(He.Provider,{value:t},i)}function Hc(e,t,n,i){var r;if(t===void 0&&(t=[]),n===void 0&&(n=null),i===void 0&&(i=null),e==null){var o;if(!n)return null;if(n.errors)e=n.matches;else if((o=i)!=null&&o.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let s=e,c=(r=n)==null?void 0:r.errors;if(c!=null){let d=s.findIndex(h=>h.route.id&&(c==null?void 0:c[h.route.id])!==void 0);d>=0||U(!1),s=s.slice(0,Math.min(s.length,d+1))}let l=!1,u=-1;if(n&&i&&i.v7_partialHydration)for(let d=0;d<s.length;d++){let h=s[d];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(u=d),h.route.id){let{loaderData:p,errors:f}=n,m=h.route.loader&&p[h.route.id]===void 0&&(!f||f[h.route.id]===void 0);if(h.route.lazy||m){l=!0,u>=0?s=s.slice(0,u+1):s=[s[0]];break}}}return s.reduceRight((d,h,p)=>{let f,m=!1,g=null,x=null;n&&(f=c&&h.route.id?c[h.route.id]:void 0,g=h.route.errorElement||_c,l&&(u<0&&p===0?(Jc("route-fallback",!1),m=!0,x=null):u===p&&(m=!0,x=h.route.hydrateFallbackElement||null)));let w=t.concat(s.slice(0,p+1)),b=()=>{let y;return f?y=g:m?y=x:h.route.Component?y=v.createElement(h.route.Component,null):h.route.element?y=h.route.element:y=d,v.createElement(Gc,{match:h,routeContext:{outlet:d,matches:w,isDataRoute:n!=null},children:y})};return n&&(h.route.ErrorBoundary||h.route.errorElement||p===0)?v.createElement(Wc,{location:n.location,revalidation:n.revalidation,component:g,error:f,children:b(),routeContext:{outlet:null,matches:w,isDataRoute:!0}}):b()},null)}var no=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(no||{}),on=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(on||{});function qc(e){let t=v.useContext(Oi);return t||U(!1),t}function Yc(e){let t=v.useContext(Dc);return t||U(!1),t}function Kc(e){let t=v.useContext(He);return t||U(!1),t}function io(e){let t=Kc(),n=t.matches[t.matches.length-1];return n.route.id||U(!1),n.route.id}function Xc(){var e;let t=v.useContext(Qs),n=Yc(on.UseRouteError),i=io(on.UseRouteError);return t!==void 0?t:(e=n.errors)==null?void 0:e[i]}function Zc(){let{router:e}=qc(no.UseNavigateStable),t=io(on.UseNavigateStable),n=v.useRef(!1);return eo(()=>{n.current=!0}),v.useCallback(function(r,o){o===void 0&&(o={}),n.current&&(typeof r=="number"?e.navigate(r):e.navigate(r,Ct({fromRouteId:t},o)))},[e,t])}const xr={};function Jc(e,t,n){!t&&!xr[e]&&(xr[e]=!0)}function Qc(e,t){e==null||e.v7_startTransition,(e==null?void 0:e.v7_relativeSplatPath)===void 0&&(!t||t.v7_relativeSplatPath),t&&(t.v7_fetcherPersist,t.v7_normalizeFormMethod,t.v7_partialHydration,t.v7_skipActionErrorRevalidation)}function Ze(e){U(!1)}function el(e){let{basename:t="/",children:n=null,location:i,navigationType:r=Ce.Pop,navigator:o,static:s=!1,future:c}=e;Mt()&&U(!1);let l=t.replace(/^\/*/,"/"),u=v.useMemo(()=>({basename:l,navigator:o,static:s,future:Ct({v7_relativeSplatPath:!1},c)}),[l,c,o,s]);typeof i=="string"&&(i=ut(i));let{pathname:d="/",search:h="",hash:p="",state:f=null,key:m="default"}=i,g=v.useMemo(()=>{let x=Di(d,l);return x==null?null:{location:{pathname:x,search:h,hash:p,state:f,key:m},navigationType:r}},[l,d,h,p,f,m,r]);return g==null?null:v.createElement(Ge.Provider,{value:u},v.createElement(wn.Provider,{children:n,value:g}))}function tl(e){let{children:t,location:n}=e;return Fc(ui(t),n)}new Promise(()=>{});function ui(e,t){t===void 0&&(t=[]);let n=[];return v.Children.forEach(e,(i,r)=>{if(!v.isValidElement(i))return;let o=[...t,r];if(i.type===v.Fragment){n.push.apply(n,ui(i.props.children,o));return}i.type!==Ze&&U(!1),!i.props.index||!i.props.children||U(!1);let s={id:i.props.id||o.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(s.children=ui(i.props.children,o)),n.push(s)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function di(){return di=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},di.apply(this,arguments)}function nl(e,t){if(e==null)return{};var n={},i=Object.keys(e),r,o;for(o=0;o<i.length;o++)r=i[o],!(t.indexOf(r)>=0)&&(n[r]=e[r]);return n}function il(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function rl(e,t){return e.button===0&&(!t||t==="_self")&&!il(e)}const sl=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],ol="6";try{window.__reactRouterVersion=ol}catch{}const al="startTransition",vr=ic[al];function cl(e){let{basename:t,children:n,future:i,window:r}=e,o=v.useRef();o.current==null&&(o.current=uc({window:r,v5Compat:!0}));let s=o.current,[c,l]=v.useState({action:s.action,location:s.location}),{v7_startTransition:u}=i||{},d=v.useCallback(h=>{u&&vr?vr(()=>l(h)):l(h)},[l,u]);return v.useLayoutEffect(()=>s.listen(d),[s,d]),v.useEffect(()=>Qc(i),[i]),v.createElement(el,{basename:t,children:n,location:c.location,navigationType:c.action,navigator:s,future:i})}const ll=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",ul=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Te=v.forwardRef(function(t,n){let{onClick:i,relative:r,reloadDocument:o,replace:s,state:c,target:l,to:u,preventScrollReset:d,viewTransition:h}=t,p=nl(t,sl),{basename:f}=v.useContext(Ge),m,g=!1;if(typeof u=="string"&&ul.test(u)&&(m=u,ll))try{let y=new URL(window.location.href),j=u.startsWith("//")?new URL(y.protocol+u):new URL(u),C=Di(j.pathname,f);j.origin===y.origin&&C!=null?u=C+j.search+j.hash:g=!0}catch{}let x=Oc(u,{relative:r}),w=dl(u,{replace:s,state:c,target:l,preventScrollReset:d,relative:r,viewTransition:h});function b(y){i&&i(y),y.defaultPrevented||w(y)}return v.createElement("a",di({},p,{href:m||x,onClick:g||o?i:b,ref:n,target:l}))});var br;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(br||(br={}));var wr;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(wr||(wr={}));function dl(e,t){let{target:n,replace:i,state:r,preventScrollReset:o,relative:s,viewTransition:c}=t===void 0?{}:t,l=Bc(),u=Et(),d=to(e,{relative:s});return v.useCallback(h=>{if(rl(h,n)){h.preventDefault();let p=i!==void 0?i:sn(u)===sn(d);l(e,{replace:p,state:r,preventScrollReset:o,relative:s,viewTransition:c})}},[u,l,d,i,r,n,e,o,s,c])}var Y=function(){return Y=Object.assign||function(t){for(var n,i=1,r=arguments.length;i<r;i++){n=arguments[i];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},Y.apply(this,arguments)};function kt(e,t,n){if(n||arguments.length===2)for(var i=0,r=t.length,o;i<r;i++)(o||!(i in t))&&(o||(o=Array.prototype.slice.call(t,0,i)),o[i]=t[i]);return e.concat(o||Array.prototype.slice.call(t))}var z="-ms-",vt="-moz-",M="-webkit-",ro="comm",jn="rule",Bi="decl",hl="@import",so="@keyframes",pl="@layer",oo=Math.abs,Ni=String.fromCharCode,hi=Object.assign;function fl(e,t){return W(e,0)^45?(((t<<2^W(e,0))<<2^W(e,1))<<2^W(e,2))<<2^W(e,3):0}function ao(e){return e.trim()}function pe(e,t){return(e=t.exec(e))?e[0]:e}function R(e,t,n){return e.replace(t,n)}function Zt(e,t,n){return e.indexOf(t,n)}function W(e,t){return e.charCodeAt(t)|0}function it(e,t,n){return e.slice(t,n)}function ue(e){return e.length}function co(e){return e.length}function yt(e,t){return t.push(e),e}function ml(e,t){return e.map(t).join("")}function jr(e,t){return e.filter(function(n){return!pe(n,t)})}var Pn=1,rt=1,lo=0,re=0,F=0,dt="";function Sn(e,t,n,i,r,o,s,c){return{value:e,root:t,parent:n,type:i,props:r,children:o,line:Pn,column:rt,length:s,return:"",siblings:c}}function je(e,t){return hi(Sn("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function Xe(e){for(;e.root;)e=je(e.root,{children:[e]});yt(e,e.siblings)}function gl(){return F}function yl(){return F=re>0?W(dt,--re):0,rt--,F===10&&(rt=1,Pn--),F}function le(){return F=re<lo?W(dt,re++):0,rt++,F===10&&(rt=1,Pn++),F}function We(){return W(dt,re)}function Jt(){return re}function Cn(e,t){return it(dt,e,t)}function pi(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function xl(e){return Pn=rt=1,lo=ue(dt=e),re=0,[]}function vl(e){return dt="",e}function On(e){return ao(Cn(re-1,fi(e===91?e+2:e===40?e+1:e)))}function bl(e){for(;(F=We())&&F<33;)le();return pi(e)>2||pi(F)>3?"":" "}function wl(e,t){for(;--t&&le()&&!(F<48||F>102||F>57&&F<65||F>70&&F<97););return Cn(e,Jt()+(t<6&&We()==32&&le()==32))}function fi(e){for(;le();)switch(F){case e:return re;case 34:case 39:e!==34&&e!==39&&fi(F);break;case 40:e===41&&fi(e);break;case 92:le();break}return re}function jl(e,t){for(;le()&&e+F!==47+10;)if(e+F===42+42&&We()===47)break;return"/*"+Cn(t,re-1)+"*"+Ni(e===47?e:le())}function Pl(e){for(;!pi(We());)le();return Cn(e,re)}function Sl(e){return vl(Qt("",null,null,null,[""],e=xl(e),0,[0],e))}function Qt(e,t,n,i,r,o,s,c,l){for(var u=0,d=0,h=s,p=0,f=0,m=0,g=1,x=1,w=1,b=0,y="",j=r,C=o,A=i,k=y;x;)switch(m=b,b=le()){case 40:if(m!=108&&W(k,h-1)==58){Zt(k+=R(On(b),"&","&\f"),"&\f",oo(u?c[u-1]:0))!=-1&&(w=-1);break}case 34:case 39:case 91:k+=On(b);break;case 9:case 10:case 13:case 32:k+=bl(m);break;case 92:k+=wl(Jt()-1,7);continue;case 47:switch(We()){case 42:case 47:yt(Cl(jl(le(),Jt()),t,n,l),l);break;default:k+="/"}break;case 123*g:c[u++]=ue(k)*w;case 125*g:case 59:case 0:switch(b){case 0:case 125:x=0;case 59+d:w==-1&&(k=R(k,/\f/g,"")),f>0&&ue(k)-h&&yt(f>32?Sr(k+";",i,n,h-1,l):Sr(R(k," ","")+";",i,n,h-2,l),l);break;case 59:k+=";";default:if(yt(A=Pr(k,t,n,u,d,r,c,y,j=[],C=[],h,o),o),b===123)if(d===0)Qt(k,t,A,A,j,o,h,c,C);else switch(p===99&&W(k,3)===110?100:p){case 100:case 108:case 109:case 115:Qt(e,A,A,i&&yt(Pr(e,A,A,0,0,r,c,y,r,j=[],h,C),C),r,C,h,c,i?j:C);break;default:Qt(k,A,A,A,[""],C,0,c,C)}}u=d=f=0,g=w=1,y=k="",h=s;break;case 58:h=1+ue(k),f=m;default:if(g<1){if(b==123)--g;else if(b==125&&g++==0&&yl()==125)continue}switch(k+=Ni(b),b*g){case 38:w=d>0?1:(k+="\f",-1);break;case 44:c[u++]=(ue(k)-1)*w,w=1;break;case 64:We()===45&&(k+=On(le())),p=We(),d=h=ue(y=k+=Pl(Jt())),b++;break;case 45:m===45&&ue(k)==2&&(g=0)}}return o}function Pr(e,t,n,i,r,o,s,c,l,u,d,h){for(var p=r-1,f=r===0?o:[""],m=co(f),g=0,x=0,w=0;g<i;++g)for(var b=0,y=it(e,p+1,p=oo(x=s[g])),j=e;b<m;++b)(j=ao(x>0?f[b]+" "+y:R(y,/&\f/g,f[b])))&&(l[w++]=j);return Sn(e,t,n,r===0?jn:c,l,u,d,h)}function Cl(e,t,n,i){return Sn(e,t,n,ro,Ni(gl()),it(e,2,-2),0,i)}function Sr(e,t,n,i,r){return Sn(e,t,n,Bi,it(e,0,i),it(e,i+1,-1),i,r)}function uo(e,t,n){switch(fl(e,t)){case 5103:return M+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return M+e+e;case 4789:return vt+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return M+e+vt+e+z+e+e;case 5936:switch(W(e,t+11)){case 114:return M+e+z+R(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return M+e+z+R(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return M+e+z+R(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return M+e+z+e+e;case 6165:return M+e+z+"flex-"+e+e;case 5187:return M+e+R(e,/(\w+).+(:[^]+)/,M+"box-$1$2"+z+"flex-$1$2")+e;case 5443:return M+e+z+"flex-item-"+R(e,/flex-|-self/g,"")+(pe(e,/flex-|baseline/)?"":z+"grid-row-"+R(e,/flex-|-self/g,""))+e;case 4675:return M+e+z+"flex-line-pack"+R(e,/align-content|flex-|-self/g,"")+e;case 5548:return M+e+z+R(e,"shrink","negative")+e;case 5292:return M+e+z+R(e,"basis","preferred-size")+e;case 6060:return M+"box-"+R(e,"-grow","")+M+e+z+R(e,"grow","positive")+e;case 4554:return M+R(e,/([^-])(transform)/g,"$1"+M+"$2")+e;case 6187:return R(R(R(e,/(zoom-|grab)/,M+"$1"),/(image-set)/,M+"$1"),e,"")+e;case 5495:case 3959:return R(e,/(image-set\([^]*)/,M+"$1$`$1");case 4968:return R(R(e,/(.+:)(flex-)?(.*)/,M+"box-pack:$3"+z+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+M+e+e;case 4200:if(!pe(e,/flex-|baseline/))return z+"grid-column-align"+it(e,t)+e;break;case 2592:case 3360:return z+R(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(i,r){return t=r,pe(i.props,/grid-\w+-end/)})?~Zt(e+(n=n[t].value),"span",0)?e:z+R(e,"-start","")+e+z+"grid-row-span:"+(~Zt(n,"span",0)?pe(n,/\d+/):+pe(n,/\d+/)-+pe(e,/\d+/))+";":z+R(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(i){return pe(i.props,/grid-\w+-start/)})?e:z+R(R(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return R(e,/(.+)-inline(.+)/,M+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ue(e)-1-t>6)switch(W(e,t+1)){case 109:if(W(e,t+4)!==45)break;case 102:return R(e,/(.+:)(.+)-([^]+)/,"$1"+M+"$2-$3$1"+vt+(W(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Zt(e,"stretch",0)?uo(R(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return R(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(i,r,o,s,c,l,u){return z+r+":"+o+u+(s?z+r+"-span:"+(c?l:+l-+o)+u:"")+e});case 4949:if(W(e,t+6)===121)return R(e,":",":"+M)+e;break;case 6444:switch(W(e,W(e,14)===45?18:11)){case 120:return R(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+M+(W(e,14)===45?"inline-":"")+"box$3$1"+M+"$2$3$1"+z+"$2box$3")+e;case 100:return R(e,":",":"+z)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return R(e,"scroll-","scroll-snap-")+e}return e}function an(e,t){for(var n="",i=0;i<e.length;i++)n+=t(e[i],i,e,t)||"";return n}function kl(e,t,n,i){switch(e.type){case pl:if(e.children.length)break;case hl:case Bi:return e.return=e.return||e.value;case ro:return"";case so:return e.return=e.value+"{"+an(e.children,i)+"}";case jn:if(!ue(e.value=e.props.join(",")))return""}return ue(n=an(e.children,i))?e.return=e.value+"{"+n+"}":""}function Tl(e){var t=co(e);return function(n,i,r,o){for(var s="",c=0;c<t;c++)s+=e[c](n,i,r,o)||"";return s}}function Al(e){return function(t){t.root||(t=t.return)&&e(t)}}function Vl(e,t,n,i){if(e.length>-1&&!e.return)switch(e.type){case Bi:e.return=uo(e.value,e.length,n);return;case so:return an([je(e,{value:R(e.value,"@","@"+M)})],i);case jn:if(e.length)return ml(n=e.props,function(r){switch(pe(r,i=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Xe(je(e,{props:[R(r,/:(read-\w+)/,":"+vt+"$1")]})),Xe(je(e,{props:[r]})),hi(e,{props:jr(n,i)});break;case"::placeholder":Xe(je(e,{props:[R(r,/:(plac\w+)/,":"+M+"input-$1")]})),Xe(je(e,{props:[R(r,/:(plac\w+)/,":"+vt+"$1")]})),Xe(je(e,{props:[R(r,/:(plac\w+)/,z+"input-$1")]})),Xe(je(e,{props:[r]})),hi(e,{props:jr(n,i)});break}return""})}}var Rl={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},st=typeof process<"u"&&process.env!==void 0&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||"data-styled",ho="active",po="data-styled-version",kn="6.1.19",Fi=`/*!sc*/
`,cn=typeof window<"u"&&typeof document<"u",Ml=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&process.env!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==""?{}.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&{}.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&process.env!==void 0&&{}.SC_DISABLE_SPEEDY!==void 0&&{}.SC_DISABLE_SPEEDY!==""&&{}.SC_DISABLE_SPEEDY!=="false"&&{}.SC_DISABLE_SPEEDY),El={},Tn=Object.freeze([]),ot=Object.freeze({});function fo(e,t,n){return n===void 0&&(n=ot),e.theme!==n.theme&&e.theme||t||n.theme}var mo=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),Il=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,zl=/(^-|-$)/g;function Cr(e){return e.replace(Il,"-").replace(zl,"")}var Ll=/(a)(d)/gi,Bt=52,kr=function(e){return String.fromCharCode(e+(e>25?39:97))};function mi(e){var t,n="";for(t=Math.abs(e);t>Bt;t=t/Bt|0)n=kr(t%Bt)+n;return(kr(t%Bt)+n).replace(Ll,"$1-$2")}var Bn,go=5381,Je=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},yo=function(e){return Je(go,e)};function xo(e){return mi(yo(e)>>>0)}function Dl(e){return e.displayName||e.name||"Component"}function Nn(e){return typeof e=="string"&&!0}var vo=typeof Symbol=="function"&&Symbol.for,bo=vo?Symbol.for("react.memo"):60115,Ol=vo?Symbol.for("react.forward_ref"):60112,Bl={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},Nl={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},wo={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Fl=((Bn={})[Ol]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Bn[bo]=wo,Bn);function Tr(e){return("type"in(t=e)&&t.type.$$typeof)===bo?wo:"$$typeof"in e?Fl[e.$$typeof]:Bl;var t}var Ul=Object.defineProperty,$l=Object.getOwnPropertyNames,Ar=Object.getOwnPropertySymbols,_l=Object.getOwnPropertyDescriptor,Wl=Object.getPrototypeOf,Vr=Object.prototype;function jo(e,t,n){if(typeof t!="string"){if(Vr){var i=Wl(t);i&&i!==Vr&&jo(e,i,n)}var r=$l(t);Ar&&(r=r.concat(Ar(t)));for(var o=Tr(e),s=Tr(t),c=0;c<r.length;++c){var l=r[c];if(!(l in Nl||n&&n[l]||s&&l in s||o&&l in o)){var u=_l(t,l);try{Ul(e,l,u)}catch{}}}}return e}function at(e){return typeof e=="function"}function Ui(e){return typeof e=="object"&&"styledComponentId"in e}function $e(e,t){return e&&t?"".concat(e," ").concat(t):e||t||""}function gi(e,t){if(e.length===0)return"";for(var n=e[0],i=1;i<e.length;i++)n+=t?t+e[i]:e[i];return n}function Tt(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function yi(e,t,n){if(n===void 0&&(n=!1),!n&&!Tt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(var i=0;i<t.length;i++)e[i]=yi(e[i],t[i]);else if(Tt(t))for(var i in t)e[i]=yi(e[i],t[i]);return e}function $i(e,t){Object.defineProperty(e,"toString",{value:t})}function It(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(e," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var Gl=function(){function e(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t}return e.prototype.indexOfGroup=function(t){for(var n=0,i=0;i<t;i++)n+=this.groupSizes[i];return n},e.prototype.insertRules=function(t,n){if(t>=this.groupSizes.length){for(var i=this.groupSizes,r=i.length,o=r;t>=o;)if((o<<=1)<0)throw It(16,"".concat(t));this.groupSizes=new Uint32Array(o),this.groupSizes.set(i),this.length=o;for(var s=r;s<o;s++)this.groupSizes[s]=0}for(var c=this.indexOfGroup(t+1),l=(s=0,n.length);s<l;s++)this.tag.insertRule(c,n[s])&&(this.groupSizes[t]++,c++)},e.prototype.clearGroup=function(t){if(t<this.length){var n=this.groupSizes[t],i=this.indexOfGroup(t),r=i+n;this.groupSizes[t]=0;for(var o=i;o<r;o++)this.tag.deleteRule(i)}},e.prototype.getGroup=function(t){var n="";if(t>=this.length||this.groupSizes[t]===0)return n;for(var i=this.groupSizes[t],r=this.indexOfGroup(t),o=r+i,s=r;s<o;s++)n+="".concat(this.tag.getRule(s)).concat(Fi);return n},e}(),en=new Map,ln=new Map,tn=1,Nt=function(e){if(en.has(e))return en.get(e);for(;ln.has(tn);)tn++;var t=tn++;return en.set(e,t),ln.set(t,e),t},Hl=function(e,t){tn=t+1,en.set(e,t),ln.set(t,e)},ql="style[".concat(st,"][").concat(po,'="').concat(kn,'"]'),Yl=new RegExp("^".concat(st,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Kl=function(e,t,n){for(var i,r=n.split(","),o=0,s=r.length;o<s;o++)(i=r[o])&&e.registerName(t,i)},Xl=function(e,t){for(var n,i=((n=t.textContent)!==null&&n!==void 0?n:"").split(Fi),r=[],o=0,s=i.length;o<s;o++){var c=i[o].trim();if(c){var l=c.match(Yl);if(l){var u=0|parseInt(l[1],10),d=l[2];u!==0&&(Hl(d,u),Kl(e,d,l[3]),e.getTag().insertRules(u,r)),r.length=0}else r.push(c)}}},Rr=function(e){for(var t=document.querySelectorAll(ql),n=0,i=t.length;n<i;n++){var r=t[n];r&&r.getAttribute(st)!==ho&&(Xl(e,r),r.parentNode&&r.parentNode.removeChild(r))}};function Zl(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var Po=function(e){var t=document.head,n=e||t,i=document.createElement("style"),r=function(c){var l=Array.from(c.querySelectorAll("style[".concat(st,"]")));return l[l.length-1]}(n),o=r!==void 0?r.nextSibling:null;i.setAttribute(st,ho),i.setAttribute(po,kn);var s=Zl();return s&&i.setAttribute("nonce",s),n.insertBefore(i,o),i},Jl=function(){function e(t){this.element=Po(t),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var i=document.styleSheets,r=0,o=i.length;r<o;r++){var s=i[r];if(s.ownerNode===n)return s}throw It(17)}(this.element),this.length=0}return e.prototype.insertRule=function(t,n){try{return this.sheet.insertRule(n,t),this.length++,!0}catch{return!1}},e.prototype.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},e.prototype.getRule=function(t){var n=this.sheet.cssRules[t];return n&&n.cssText?n.cssText:""},e}(),Ql=function(){function e(t){this.element=Po(t),this.nodes=this.element.childNodes,this.length=0}return e.prototype.insertRule=function(t,n){if(t<=this.length&&t>=0){var i=document.createTextNode(n);return this.element.insertBefore(i,this.nodes[t]||null),this.length++,!0}return!1},e.prototype.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},e.prototype.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},e}(),eu=function(){function e(t){this.rules=[],this.length=0}return e.prototype.insertRule=function(t,n){return t<=this.length&&(this.rules.splice(t,0,n),this.length++,!0)},e.prototype.deleteRule=function(t){this.rules.splice(t,1),this.length--},e.prototype.getRule=function(t){return t<this.length?this.rules[t]:""},e}(),Mr=cn,tu={isServer:!cn,useCSSOMInjection:!Ml},un=function(){function e(t,n,i){t===void 0&&(t=ot),n===void 0&&(n={});var r=this;this.options=Y(Y({},tu),t),this.gs=n,this.names=new Map(i),this.server=!!t.isServer,!this.server&&cn&&Mr&&(Mr=!1,Rr(this)),$i(this,function(){return function(o){for(var s=o.getTag(),c=s.length,l="",u=function(h){var p=function(w){return ln.get(w)}(h);if(p===void 0)return"continue";var f=o.names.get(p),m=s.getGroup(h);if(f===void 0||!f.size||m.length===0)return"continue";var g="".concat(st,".g").concat(h,'[id="').concat(p,'"]'),x="";f!==void 0&&f.forEach(function(w){w.length>0&&(x+="".concat(w,","))}),l+="".concat(m).concat(g,'{content:"').concat(x,'"}').concat(Fi)},d=0;d<c;d++)u(d);return l}(r)})}return e.registerId=function(t){return Nt(t)},e.prototype.rehydrate=function(){!this.server&&cn&&Rr(this)},e.prototype.reconstructWithOptions=function(t,n){return n===void 0&&(n=!0),new e(Y(Y({},this.options),t),this.gs,n&&this.names||void 0)},e.prototype.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},e.prototype.getTag=function(){return this.tag||(this.tag=(t=function(n){var i=n.useCSSOMInjection,r=n.target;return n.isServer?new eu(r):i?new Jl(r):new Ql(r)}(this.options),new Gl(t)));var t},e.prototype.hasNameForId=function(t,n){return this.names.has(t)&&this.names.get(t).has(n)},e.prototype.registerName=function(t,n){if(Nt(t),this.names.has(t))this.names.get(t).add(n);else{var i=new Set;i.add(n),this.names.set(t,i)}},e.prototype.insertRules=function(t,n,i){this.registerName(t,n),this.getTag().insertRules(Nt(t),i)},e.prototype.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},e.prototype.clearRules=function(t){this.getTag().clearGroup(Nt(t)),this.clearNames(t)},e.prototype.clearTag=function(){this.tag=void 0},e}(),nu=/&/g,iu=/^\s*\/\/.*$/gm;function So(e,t){return e.map(function(n){return n.type==="rule"&&(n.value="".concat(t," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(t," ")),n.props=n.props.map(function(i){return"".concat(t," ").concat(i)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=So(n.children,t)),n})}function ru(e){var t,n,i,r=e===void 0?ot:e,o=r.options,s=o===void 0?ot:o,c=r.plugins,l=c===void 0?Tn:c,u=function(p,f,m){return m.startsWith(n)&&m.endsWith(n)&&m.replaceAll(n,"").length>0?".".concat(t):p},d=l.slice();d.push(function(p){p.type===jn&&p.value.includes("&")&&(p.props[0]=p.props[0].replace(nu,n).replace(i,u))}),s.prefix&&d.push(Vl),d.push(kl);var h=function(p,f,m,g){f===void 0&&(f=""),m===void 0&&(m=""),g===void 0&&(g="&"),t=g,n=f,i=new RegExp("\\".concat(n,"\\b"),"g");var x=p.replace(iu,""),w=Sl(m||f?"".concat(m," ").concat(f," { ").concat(x," }"):x);s.namespace&&(w=So(w,s.namespace));var b=[];return an(w,Tl(d.concat(Al(function(y){return b.push(y)})))),b};return h.hash=l.length?l.reduce(function(p,f){return f.name||It(15),Je(p,f.name)},go).toString():"",h}var su=new un,xi=ru(),Co=_.createContext({shouldForwardProp:void 0,styleSheet:su,stylis:xi});Co.Consumer;_.createContext(void 0);function vi(){return v.useContext(Co)}var ou=function(){function e(t,n){var i=this;this.inject=function(r,o){o===void 0&&(o=xi);var s=i.name+o.hash;r.hasNameForId(i.id,s)||r.insertRules(i.id,s,o(i.rules,s,"@keyframes"))},this.name=t,this.id="sc-keyframes-".concat(t),this.rules=n,$i(this,function(){throw It(12,String(i.name))})}return e.prototype.getName=function(t){return t===void 0&&(t=xi),this.name+t.hash},e}(),au=function(e){return e>="A"&&e<="Z"};function Er(e){for(var t="",n=0;n<e.length;n++){var i=e[n];if(n===1&&i==="-"&&e[0]==="-")return e;au(i)?t+="-"+i.toLowerCase():t+=i}return t.startsWith("ms-")?"-"+t:t}var ko=function(e){return e==null||e===!1||e===""},To=function(e){var t,n,i=[];for(var r in e){var o=e[r];e.hasOwnProperty(r)&&!ko(o)&&(Array.isArray(o)&&o.isCss||at(o)?i.push("".concat(Er(r),":"),o,";"):Tt(o)?i.push.apply(i,kt(kt(["".concat(r," {")],To(o),!1),["}"],!1)):i.push("".concat(Er(r),": ").concat((t=r,(n=o)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||t in Rl||t.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return i};function Ae(e,t,n,i){if(ko(e))return[];if(Ui(e))return[".".concat(e.styledComponentId)];if(at(e)){if(!at(o=e)||o.prototype&&o.prototype.isReactComponent||!t)return[e];var r=e(t);return Ae(r,t,n,i)}var o;return e instanceof ou?n?(e.inject(n,i),[e.getName(i)]):[e]:Tt(e)?To(e):Array.isArray(e)?Array.prototype.concat.apply(Tn,e.map(function(s){return Ae(s,t,n,i)})):[e.toString()]}function Ao(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(at(n)&&!Ui(n))return!1}return!0}var cu=yo(kn),lu=function(){function e(t,n,i){this.rules=t,this.staticRulesId="",this.isStatic=(i===void 0||i.isStatic)&&Ao(t),this.componentId=n,this.baseHash=Je(cu,n),this.baseStyle=i,un.registerId(n)}return e.prototype.generateAndInjectStyles=function(t,n,i){var r=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,i):"";if(this.isStatic&&!i.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))r=$e(r,this.staticRulesId);else{var o=gi(Ae(this.rules,t,n,i)),s=mi(Je(this.baseHash,o)>>>0);if(!n.hasNameForId(this.componentId,s)){var c=i(o,".".concat(s),void 0,this.componentId);n.insertRules(this.componentId,s,c)}r=$e(r,s),this.staticRulesId=s}else{for(var l=Je(this.baseHash,i.hash),u="",d=0;d<this.rules.length;d++){var h=this.rules[d];if(typeof h=="string")u+=h;else if(h){var p=gi(Ae(h,t,n,i));l=Je(l,p+d),u+=p}}if(u){var f=mi(l>>>0);n.hasNameForId(this.componentId,f)||n.insertRules(this.componentId,f,i(u,".".concat(f),void 0,this.componentId)),r=$e(r,f)}}return r},e}(),_i=_.createContext(void 0);_i.Consumer;var Fn={};function uu(e,t,n){var i=Ui(e),r=e,o=!Nn(e),s=t.attrs,c=s===void 0?Tn:s,l=t.componentId,u=l===void 0?function(j,C){var A=typeof j!="string"?"sc":Cr(j);Fn[A]=(Fn[A]||0)+1;var k="".concat(A,"-").concat(xo(kn+A+Fn[A]));return C?"".concat(C,"-").concat(k):k}(t.displayName,t.parentComponentId):l,d=t.displayName,h=d===void 0?function(j){return Nn(j)?"styled.".concat(j):"Styled(".concat(Dl(j),")")}(e):d,p=t.displayName&&t.componentId?"".concat(Cr(t.displayName),"-").concat(t.componentId):t.componentId||u,f=i&&r.attrs?r.attrs.concat(c).filter(Boolean):c,m=t.shouldForwardProp;if(i&&r.shouldForwardProp){var g=r.shouldForwardProp;if(t.shouldForwardProp){var x=t.shouldForwardProp;m=function(j,C){return g(j,C)&&x(j,C)}}else m=g}var w=new lu(n,p,i?r.componentStyle:void 0);function b(j,C){return function(A,k,V){var I=A.attrs,se=A.componentStyle,xe=A.defaultProps,J=A.foldedComponentIds,oe=A.styledComponentId,G=A.target,ve=_.useContext(_i),$=vi(),ee=A.shouldForwardProp||$.shouldForwardProp,be=fo(k,ve,xe)||ot,H=function(De,ae,Oe){for(var Be,ce=Y(Y({},ae),{className:void 0,theme:Oe}),we=0;we<De.length;we+=1){var te=at(Be=De[we])?Be(ce):Be;for(var he in te)ce[he]=he==="className"?$e(ce[he],te[he]):he==="style"?Y(Y({},ce[he]),te[he]):te[he]}return ae.className&&(ce.className=$e(ce.className,ae.className)),ce}(I,k,be),Le=H.as||G,E={};for(var X in H)H[X]===void 0||X[0]==="$"||X==="as"||X==="theme"&&H.theme===be||(X==="forwardedAs"?E.as=H.forwardedAs:ee&&!ee(X,Le)||(E[X]=H[X]));var ht=function(De,ae){var Oe=vi(),Be=De.generateAndInjectStyles(ae,Oe.styleSheet,Oe.stylis);return Be}(se,H),Ke=$e(J,oe);return ht&&(Ke+=" "+ht),H.className&&(Ke+=" "+H.className),E[Nn(Le)&&!mo.has(Le)?"class":"className"]=Ke,V&&(E.ref=V),v.createElement(Le,E)}(y,j,C)}b.displayName=h;var y=_.forwardRef(b);return y.attrs=f,y.componentStyle=w,y.displayName=h,y.shouldForwardProp=m,y.foldedComponentIds=i?$e(r.foldedComponentIds,r.styledComponentId):"",y.styledComponentId=p,y.target=i?r.target:e,Object.defineProperty(y,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(j){this._foldedDefaultProps=i?function(C){for(var A=[],k=1;k<arguments.length;k++)A[k-1]=arguments[k];for(var V=0,I=A;V<I.length;V++)yi(C,I[V],!0);return C}({},r.defaultProps,j):j}}),$i(y,function(){return".".concat(y.styledComponentId)}),o&&jo(y,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),y}function Ir(e,t){for(var n=[e[0]],i=0,r=t.length;i<r;i+=1)n.push(t[i],e[i+1]);return n}var zr=function(e){return Object.assign(e,{isCss:!0})};function Vo(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(at(e)||Tt(e))return zr(Ae(Ir(Tn,kt([e],t,!0))));var i=e;return t.length===0&&i.length===1&&typeof i[0]=="string"?Ae(i):zr(Ae(Ir(i,t)))}function bi(e,t,n){if(n===void 0&&(n=ot),!t)throw It(1,t);var i=function(r){for(var o=[],s=1;s<arguments.length;s++)o[s-1]=arguments[s];return e(t,n,Vo.apply(void 0,kt([r],o,!1)))};return i.attrs=function(r){return bi(e,t,Y(Y({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)}))},i.withConfig=function(r){return bi(e,t,Y(Y({},n),r))},i}var Ro=function(e){return bi(uu,e)},P=Ro;mo.forEach(function(e){P[e]=Ro(e)});var du=function(){function e(t,n){this.rules=t,this.componentId=n,this.isStatic=Ao(t),un.registerId(this.componentId+1)}return e.prototype.createStyles=function(t,n,i,r){var o=r(gi(Ae(this.rules,n,i,r)),""),s=this.componentId+t;i.insertRules(s,s,o)},e.prototype.removeStyles=function(t,n){n.clearRules(this.componentId+t)},e.prototype.renderStyles=function(t,n,i,r){t>2&&un.registerId(this.componentId+t),this.removeStyles(t,i),this.createStyles(t,n,i,r)},e}();function hu(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];var i=Vo.apply(void 0,kt([e],t,!1)),r="sc-global-".concat(xo(JSON.stringify(i))),o=new du(i,r),s=function(l){var u=vi(),d=_.useContext(_i),h=_.useRef(u.styleSheet.allocateGSInstance(r)).current;return u.styleSheet.server&&c(h,l,u.styleSheet,d,u.stylis),_.useLayoutEffect(function(){if(!u.styleSheet.server)return c(h,l,u.styleSheet,d,u.stylis),function(){return o.removeStyles(h,u.styleSheet)}},[h,l,u.styleSheet,d,u.stylis]),null};function c(l,u,d,h,p){if(o.isStatic)o.renderStyles(l,El,d,p);else{var f=Y(Y({},u),{theme:fo(u,h,s.defaultProps)});o.renderStyles(l,f,d,p)}}return _.memo(s)}const Mo=v.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"}),An=v.createContext({}),Wi=v.createContext(null),Vn=typeof document<"u",pu=Vn?v.useLayoutEffect:v.useEffect,Eo=v.createContext({strict:!1}),Gi=e=>e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase(),fu="framerAppearId",Io="data-"+Gi(fu);function mu(e,t,n,i){const{visualElement:r}=v.useContext(An),o=v.useContext(Eo),s=v.useContext(Wi),c=v.useContext(Mo).reducedMotion,l=v.useRef();i=i||o.renderer,!l.current&&i&&(l.current=i(e,{visualState:t,parent:r,props:n,presenceContext:s,blockInitialAnimation:s?s.initial===!1:!1,reducedMotionConfig:c}));const u=l.current;v.useInsertionEffect(()=>{u&&u.update(n,s)});const d=v.useRef(!!(n[Io]&&!window.HandoffComplete));return pu(()=>{u&&(u.render(),d.current&&u.animationState&&u.animationState.animateChanges())}),v.useEffect(()=>{u&&(u.updateFeatures(),!d.current&&u.animationState&&u.animationState.animateChanges(),d.current&&(d.current=!1,window.HandoffComplete=!0))}),u}function Qe(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function gu(e,t,n){return v.useCallback(i=>{i&&e.mount&&e.mount(i),t&&(i?t.mount(i):t.unmount()),n&&(typeof n=="function"?n(i):Qe(n)&&(n.current=i))},[t])}function At(e){return typeof e=="string"||Array.isArray(e)}function Rn(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}const Hi=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],qi=["initial",...Hi];function Mn(e){return Rn(e.animate)||qi.some(t=>At(e[t]))}function zo(e){return!!(Mn(e)||e.variants)}function yu(e,t){if(Mn(e)){const{initial:n,animate:i}=e;return{initial:n===!1||At(n)?n:void 0,animate:At(i)?i:void 0}}return e.inherit!==!1?t:{}}function xu(e){const{initial:t,animate:n}=yu(e,v.useContext(An));return v.useMemo(()=>({initial:t,animate:n}),[Lr(t),Lr(n)])}function Lr(e){return Array.isArray(e)?e.join(" "):e}const Dr={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Vt={};for(const e in Dr)Vt[e]={isEnabled:t=>Dr[e].some(n=>!!t[n])};function vu(e){for(const t in e)Vt[t]={...Vt[t],...e[t]}}const Lo=v.createContext({}),Do=v.createContext({}),bu=Symbol.for("motionComponentSymbol");function wu({preloadedFeatures:e,createVisualElement:t,useRender:n,useVisualState:i,Component:r}){e&&vu(e);function o(c,l){let u;const d={...v.useContext(Mo),...c,layoutId:ju(c)},{isStatic:h}=d,p=xu(c),f=i(c,h);if(!h&&Vn){p.visualElement=mu(r,f,d,t);const m=v.useContext(Do),g=v.useContext(Eo).strict;p.visualElement&&(u=p.visualElement.loadFeatures(d,g,e,m))}return v.createElement(An.Provider,{value:p},u&&p.visualElement?v.createElement(u,{visualElement:p.visualElement,...d}):null,n(r,c,gu(f,p.visualElement,l),f,h,p.visualElement))}const s=v.forwardRef(o);return s[bu]=r,s}function ju({layoutId:e}){const t=v.useContext(Lo).id;return t&&e!==void 0?t+"-"+e:e}function Pu(e){function t(i,r={}){return wu(e(i,r))}if(typeof Proxy>"u")return t;const n=new Map;return new Proxy(t,{get:(i,r)=>(n.has(r)||n.set(r,t(r)),n.get(r))})}const Su=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Yi(e){return typeof e!="string"||e.includes("-")?!1:!!(Su.indexOf(e)>-1||/[A-Z]/.test(e))}const dn={};function Cu(e){Object.assign(dn,e)}const zt=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],qe=new Set(zt);function Oo(e,{layout:t,layoutId:n}){return qe.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!dn[e]||e==="opacity")}const Z=e=>!!(e&&e.getVelocity),ku={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Tu=zt.length;function Au(e,{enableHardwareAcceleration:t=!0,allowTransformNone:n=!0},i,r){let o="";for(let s=0;s<Tu;s++){const c=zt[s];if(e[c]!==void 0){const l=ku[c]||c;o+=`${l}(${e[c]}) `}}return t&&!e.z&&(o+="translateZ(0)"),o=o.trim(),r?o=r(e,i?"":o):n&&i&&(o="none"),o}const Bo=e=>t=>typeof t=="string"&&t.startsWith(e),No=Bo("--"),wi=Bo("var(--"),Vu=/var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g,Ru=(e,t)=>t&&typeof e=="number"?t.transform(e):e,Ee=(e,t,n)=>Math.min(Math.max(n,e),t),Ye={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},bt={...Ye,transform:e=>Ee(0,1,e)},Ft={...Ye,default:1},wt=e=>Math.round(e*1e5)/1e5,En=/(-)?([\d]*\.?[\d])+/g,Fo=/(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,Mu=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;function Lt(e){return typeof e=="string"}const Dt=e=>({test:t=>Lt(t)&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Pe=Dt("deg"),de=Dt("%"),T=Dt("px"),Eu=Dt("vh"),Iu=Dt("vw"),Or={...de,parse:e=>de.parse(e)/100,transform:e=>de.transform(e*100)},Br={...Ye,transform:Math.round},Uo={borderWidth:T,borderTopWidth:T,borderRightWidth:T,borderBottomWidth:T,borderLeftWidth:T,borderRadius:T,radius:T,borderTopLeftRadius:T,borderTopRightRadius:T,borderBottomRightRadius:T,borderBottomLeftRadius:T,width:T,maxWidth:T,height:T,maxHeight:T,size:T,top:T,right:T,bottom:T,left:T,padding:T,paddingTop:T,paddingRight:T,paddingBottom:T,paddingLeft:T,margin:T,marginTop:T,marginRight:T,marginBottom:T,marginLeft:T,rotate:Pe,rotateX:Pe,rotateY:Pe,rotateZ:Pe,scale:Ft,scaleX:Ft,scaleY:Ft,scaleZ:Ft,skew:Pe,skewX:Pe,skewY:Pe,distance:T,translateX:T,translateY:T,translateZ:T,x:T,y:T,z:T,perspective:T,transformPerspective:T,opacity:bt,originX:Or,originY:Or,originZ:T,zIndex:Br,fillOpacity:bt,strokeOpacity:bt,numOctaves:Br};function Ki(e,t,n,i){const{style:r,vars:o,transform:s,transformOrigin:c}=e;let l=!1,u=!1,d=!0;for(const h in t){const p=t[h];if(No(h)){o[h]=p;continue}const f=Uo[h],m=Ru(p,f);if(qe.has(h)){if(l=!0,s[h]=m,!d)continue;p!==(f.default||0)&&(d=!1)}else h.startsWith("origin")?(u=!0,c[h]=m):r[h]=m}if(t.transform||(l||i?r.transform=Au(e.transform,n,d,i):r.transform&&(r.transform="none")),u){const{originX:h="50%",originY:p="50%",originZ:f=0}=c;r.transformOrigin=`${h} ${p} ${f}`}}const Xi=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function $o(e,t,n){for(const i in t)!Z(t[i])&&!Oo(i,n)&&(e[i]=t[i])}function zu({transformTemplate:e},t,n){return v.useMemo(()=>{const i=Xi();return Ki(i,t,{enableHardwareAcceleration:!n},e),Object.assign({},i.vars,i.style)},[t])}function Lu(e,t,n){const i=e.style||{},r={};return $o(r,i,e),Object.assign(r,zu(e,t,n)),e.transformValues?e.transformValues(r):r}function Du(e,t,n){const i={},r=Lu(e,t,n);return e.drag&&e.dragListener!==!1&&(i.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(i.tabIndex=0),i.style=r,i}const Ou=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","transformValues","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function hn(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||Ou.has(e)}let _o=e=>!hn(e);function Bu(e){e&&(_o=t=>t.startsWith("on")?!hn(t):e(t))}try{Bu(require("@emotion/is-prop-valid").default)}catch{}function Nu(e,t,n){const i={};for(const r in e)r==="values"&&typeof e.values=="object"||(_o(r)||n===!0&&hn(r)||!t&&!hn(r)||e.draggable&&r.startsWith("onDrag"))&&(i[r]=e[r]);return i}function Nr(e,t,n){return typeof e=="string"?e:T.transform(t+n*e)}function Fu(e,t,n){const i=Nr(t,e.x,e.width),r=Nr(n,e.y,e.height);return`${i} ${r}`}const Uu={offset:"stroke-dashoffset",array:"stroke-dasharray"},$u={offset:"strokeDashoffset",array:"strokeDasharray"};function _u(e,t,n=1,i=0,r=!0){e.pathLength=1;const o=r?Uu:$u;e[o.offset]=T.transform(-i);const s=T.transform(t),c=T.transform(n);e[o.array]=`${s} ${c}`}function Zi(e,{attrX:t,attrY:n,attrScale:i,originX:r,originY:o,pathLength:s,pathSpacing:c=1,pathOffset:l=0,...u},d,h,p){if(Ki(e,u,d,p),h){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:f,style:m,dimensions:g}=e;f.transform&&(g&&(m.transform=f.transform),delete f.transform),g&&(r!==void 0||o!==void 0||m.transform)&&(m.transformOrigin=Fu(g,r!==void 0?r:.5,o!==void 0?o:.5)),t!==void 0&&(f.x=t),n!==void 0&&(f.y=n),i!==void 0&&(f.scale=i),s!==void 0&&_u(f,s,c,l,!1)}const Wo=()=>({...Xi(),attrs:{}}),Ji=e=>typeof e=="string"&&e.toLowerCase()==="svg";function Wu(e,t,n,i){const r=v.useMemo(()=>{const o=Wo();return Zi(o,t,{enableHardwareAcceleration:!1},Ji(i),e.transformTemplate),{...o.attrs,style:{...o.style}}},[t]);if(e.style){const o={};$o(o,e.style,e),r.style={...o,...r.style}}return r}function Gu(e=!1){return(n,i,r,{latestValues:o},s)=>{const l=(Yi(n)?Wu:Du)(i,o,s,n),d={...Nu(i,typeof n=="string",e),...l,ref:r},{children:h}=i,p=v.useMemo(()=>Z(h)?h.get():h,[h]);return v.createElement(n,{...d,children:p})}}function Go(e,{style:t,vars:n},i,r){Object.assign(e.style,t,r&&r.getProjectionStyles(i));for(const o in n)e.style.setProperty(o,n[o])}const Ho=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function qo(e,t,n,i){Go(e,t,void 0,i);for(const r in t.attrs)e.setAttribute(Ho.has(r)?r:Gi(r),t.attrs[r])}function Qi(e,t){const{style:n}=e,i={};for(const r in n)(Z(n[r])||t.style&&Z(t.style[r])||Oo(r,e))&&(i[r]=n[r]);return i}function Yo(e,t){const n=Qi(e,t);for(const i in e)if(Z(e[i])||Z(t[i])){const r=zt.indexOf(i)!==-1?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i;n[r]=e[i]}return n}function er(e,t,n,i={},r={}){return typeof t=="function"&&(t=t(n!==void 0?n:e.custom,i,r)),typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"&&(t=t(n!==void 0?n:e.custom,i,r)),t}function Hu(e){const t=v.useRef(null);return t.current===null&&(t.current=e()),t.current}const pn=e=>Array.isArray(e),qu=e=>!!(e&&typeof e=="object"&&e.mix&&e.toValue),Yu=e=>pn(e)?e[e.length-1]||0:e;function nn(e){const t=Z(e)?e.get():e;return qu(t)?t.toValue():t}function Ku({scrapeMotionValuesFromProps:e,createRenderState:t,onMount:n},i,r,o){const s={latestValues:Xu(i,r,o,e),renderState:t()};return n&&(s.mount=c=>n(i,c,s)),s}const Ko=e=>(t,n)=>{const i=v.useContext(An),r=v.useContext(Wi),o=()=>Ku(e,t,i,r);return n?o():Hu(o)};function Xu(e,t,n,i){const r={},o=i(e,{});for(const p in o)r[p]=nn(o[p]);let{initial:s,animate:c}=e;const l=Mn(e),u=zo(e);t&&u&&!l&&e.inherit!==!1&&(s===void 0&&(s=t.initial),c===void 0&&(c=t.animate));let d=n?n.initial===!1:!1;d=d||s===!1;const h=d?c:s;return h&&typeof h!="boolean"&&!Rn(h)&&(Array.isArray(h)?h:[h]).forEach(f=>{const m=er(e,f);if(!m)return;const{transitionEnd:g,transition:x,...w}=m;for(const b in w){let y=w[b];if(Array.isArray(y)){const j=d?y.length-1:0;y=y[j]}y!==null&&(r[b]=y)}for(const b in g)r[b]=g[b]}),r}const O=e=>e;class Fr{constructor(){this.order=[],this.scheduled=new Set}add(t){if(!this.scheduled.has(t))return this.scheduled.add(t),this.order.push(t),!0}remove(t){const n=this.order.indexOf(t);n!==-1&&(this.order.splice(n,1),this.scheduled.delete(t))}clear(){this.order.length=0,this.scheduled.clear()}}function Zu(e){let t=new Fr,n=new Fr,i=0,r=!1,o=!1;const s=new WeakSet,c={schedule:(l,u=!1,d=!1)=>{const h=d&&r,p=h?t:n;return u&&s.add(l),p.add(l)&&h&&r&&(i=t.order.length),l},cancel:l=>{n.remove(l),s.delete(l)},process:l=>{if(r){o=!0;return}if(r=!0,[t,n]=[n,t],n.clear(),i=t.order.length,i)for(let u=0;u<i;u++){const d=t.order[u];d(l),s.has(d)&&(c.schedule(d),e())}r=!1,o&&(o=!1,c.process(l))}};return c}const Ut=["prepare","read","update","preRender","render","postRender"],Ju=40;function Qu(e,t){let n=!1,i=!0;const r={delta:0,timestamp:0,isProcessing:!1},o=Ut.reduce((h,p)=>(h[p]=Zu(()=>n=!0),h),{}),s=h=>o[h].process(r),c=()=>{const h=performance.now();n=!1,r.delta=i?1e3/60:Math.max(Math.min(h-r.timestamp,Ju),1),r.timestamp=h,r.isProcessing=!0,Ut.forEach(s),r.isProcessing=!1,n&&t&&(i=!1,e(c))},l=()=>{n=!0,i=!0,r.isProcessing||e(c)};return{schedule:Ut.reduce((h,p)=>{const f=o[p];return h[p]=(m,g=!1,x=!1)=>(n||l(),f.schedule(m,g,x)),h},{}),cancel:h=>Ut.forEach(p=>o[p].cancel(h)),state:r,steps:o}}const{schedule:L,cancel:ye,state:q,steps:Un}=Qu(typeof requestAnimationFrame<"u"?requestAnimationFrame:O,!0),ed={useVisualState:Ko({scrapeMotionValuesFromProps:Yo,createRenderState:Wo,onMount:(e,t,{renderState:n,latestValues:i})=>{L.read(()=>{try{n.dimensions=typeof t.getBBox=="function"?t.getBBox():t.getBoundingClientRect()}catch{n.dimensions={x:0,y:0,width:0,height:0}}}),L.render(()=>{Zi(n,i,{enableHardwareAcceleration:!1},Ji(t.tagName),e.transformTemplate),qo(t,n)})}})},td={useVisualState:Ko({scrapeMotionValuesFromProps:Qi,createRenderState:Xi})};function nd(e,{forwardMotionProps:t=!1},n,i){return{...Yi(e)?ed:td,preloadedFeatures:n,useRender:Gu(t),createVisualElement:i,Component:e}}function fe(e,t,n,i={passive:!0}){return e.addEventListener(t,n,i),()=>e.removeEventListener(t,n)}const Xo=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1;function In(e,t="page"){return{point:{x:e[t+"X"],y:e[t+"Y"]}}}const id=e=>t=>Xo(t)&&e(t,In(t));function me(e,t,n,i){return fe(e,t,id(n),i)}const rd=(e,t)=>n=>t(e(n)),Ve=(...e)=>e.reduce(rd);function Zo(e){let t=null;return()=>{const n=()=>{t=null};return t===null?(t=e,n):!1}}const Ur=Zo("dragHorizontal"),$r=Zo("dragVertical");function Jo(e){let t=!1;if(e==="y")t=$r();else if(e==="x")t=Ur();else{const n=Ur(),i=$r();n&&i?t=()=>{n(),i()}:(n&&n(),i&&i())}return t}function Qo(){const e=Jo(!0);return e?(e(),!1):!0}class ze{constructor(t){this.isMounted=!1,this.node=t}update(){}}function _r(e,t){const n="pointer"+(t?"enter":"leave"),i="onHover"+(t?"Start":"End"),r=(o,s)=>{if(o.pointerType==="touch"||Qo())return;const c=e.getProps();e.animationState&&c.whileHover&&e.animationState.setActive("whileHover",t),c[i]&&L.update(()=>c[i](o,s))};return me(e.current,n,r,{passive:!e.getProps()[i]})}class sd extends ze{mount(){this.unmount=Ve(_r(this.node,!0),_r(this.node,!1))}unmount(){}}class od extends ze{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Ve(fe(this.node.current,"focus",()=>this.onFocus()),fe(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}const ea=(e,t)=>t?e===t?!0:ea(e,t.parentElement):!1;function $n(e,t){if(!t)return;const n=new PointerEvent("pointer"+e);t(n,In(n))}class ad extends ze{constructor(){super(...arguments),this.removeStartListeners=O,this.removeEndListeners=O,this.removeAccessibleListeners=O,this.startPointerPress=(t,n)=>{if(this.isPressing)return;this.removeEndListeners();const i=this.node.getProps(),o=me(window,"pointerup",(c,l)=>{if(!this.checkPressEnd())return;const{onTap:u,onTapCancel:d,globalTapTarget:h}=this.node.getProps();L.update(()=>{!h&&!ea(this.node.current,c.target)?d&&d(c,l):u&&u(c,l)})},{passive:!(i.onTap||i.onPointerUp)}),s=me(window,"pointercancel",(c,l)=>this.cancelPress(c,l),{passive:!(i.onTapCancel||i.onPointerCancel)});this.removeEndListeners=Ve(o,s),this.startPress(t,n)},this.startAccessiblePress=()=>{const t=o=>{if(o.key!=="Enter"||this.isPressing)return;const s=c=>{c.key!=="Enter"||!this.checkPressEnd()||$n("up",(l,u)=>{const{onTap:d}=this.node.getProps();d&&L.update(()=>d(l,u))})};this.removeEndListeners(),this.removeEndListeners=fe(this.node.current,"keyup",s),$n("down",(c,l)=>{this.startPress(c,l)})},n=fe(this.node.current,"keydown",t),i=()=>{this.isPressing&&$n("cancel",(o,s)=>this.cancelPress(o,s))},r=fe(this.node.current,"blur",i);this.removeAccessibleListeners=Ve(n,r)}}startPress(t,n){this.isPressing=!0;const{onTapStart:i,whileTap:r}=this.node.getProps();r&&this.node.animationState&&this.node.animationState.setActive("whileTap",!0),i&&L.update(()=>i(t,n))}checkPressEnd(){return this.removeEndListeners(),this.isPressing=!1,this.node.getProps().whileTap&&this.node.animationState&&this.node.animationState.setActive("whileTap",!1),!Qo()}cancelPress(t,n){if(!this.checkPressEnd())return;const{onTapCancel:i}=this.node.getProps();i&&L.update(()=>i(t,n))}mount(){const t=this.node.getProps(),n=me(t.globalTapTarget?window:this.node.current,"pointerdown",this.startPointerPress,{passive:!(t.onTapStart||t.onPointerStart)}),i=fe(this.node.current,"focus",this.startAccessiblePress);this.removeStartListeners=Ve(n,i)}unmount(){this.removeStartListeners(),this.removeEndListeners(),this.removeAccessibleListeners()}}const ji=new WeakMap,_n=new WeakMap,cd=e=>{const t=ji.get(e.target);t&&t(e)},ld=e=>{e.forEach(cd)};function ud({root:e,...t}){const n=e||document;_n.has(n)||_n.set(n,{});const i=_n.get(n),r=JSON.stringify(t);return i[r]||(i[r]=new IntersectionObserver(ld,{root:e,...t})),i[r]}function dd(e,t,n){const i=ud(t);return ji.set(e,n),i.observe(e),()=>{ji.delete(e),i.unobserve(e)}}const hd={some:0,all:1};class pd extends ze{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:t={}}=this.node.getProps(),{root:n,margin:i,amount:r="some",once:o}=t,s={root:n?n.current:void 0,rootMargin:i,threshold:typeof r=="number"?r:hd[r]},c=l=>{const{isIntersecting:u}=l;if(this.isInView===u||(this.isInView=u,o&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",u);const{onViewportEnter:d,onViewportLeave:h}=this.node.getProps(),p=u?d:h;p&&p(l)};return dd(this.node.current,s,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(fd(t,n))&&this.startObserver()}unmount(){}}function fd({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}const md={inView:{Feature:pd},tap:{Feature:ad},focus:{Feature:od},hover:{Feature:sd}};function ta(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let i=0;i<n;i++)if(t[i]!==e[i])return!1;return!0}function gd(e){const t={};return e.values.forEach((n,i)=>t[i]=n.get()),t}function yd(e){const t={};return e.values.forEach((n,i)=>t[i]=n.getVelocity()),t}function zn(e,t,n){const i=e.getProps();return er(i,t,n!==void 0?n:i.custom,gd(e),yd(e))}let xd=O,tr=O;const Re=e=>e*1e3,ge=e=>e/1e3,vd={current:!1},na=e=>Array.isArray(e)&&typeof e[0]=="number";function ia(e){return!!(!e||typeof e=="string"&&ra[e]||na(e)||Array.isArray(e)&&e.every(ia))}const xt=([e,t,n,i])=>`cubic-bezier(${e}, ${t}, ${n}, ${i})`,ra={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:xt([0,.65,.55,1]),circOut:xt([.55,0,1,.45]),backIn:xt([.31,.01,.66,-.59]),backOut:xt([.33,1.53,.69,.99])};function sa(e){if(e)return na(e)?xt(e):Array.isArray(e)?e.map(sa):ra[e]}function bd(e,t,n,{delay:i=0,duration:r,repeat:o=0,repeatType:s="loop",ease:c,times:l}={}){const u={[t]:n};l&&(u.offset=l);const d=sa(c);return Array.isArray(d)&&(u.easing=d),e.animate(u,{delay:i,duration:r,easing:Array.isArray(d)?"linear":d,fill:"both",iterations:o+1,direction:s==="reverse"?"alternate":"normal"})}function wd(e,{repeat:t,repeatType:n="loop"}){const i=t&&n!=="loop"&&t%2===1?0:e.length-1;return e[i]}const oa=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,jd=1e-7,Pd=12;function Sd(e,t,n,i,r){let o,s,c=0;do s=t+(n-t)/2,o=oa(s,i,r)-e,o>0?n=s:t=s;while(Math.abs(o)>jd&&++c<Pd);return s}function Ot(e,t,n,i){if(e===t&&n===i)return O;const r=o=>Sd(o,0,1,e,n);return o=>o===0||o===1?o:oa(r(o),t,i)}const Cd=Ot(.42,0,1,1),kd=Ot(0,0,.58,1),aa=Ot(.42,0,.58,1),Td=e=>Array.isArray(e)&&typeof e[0]!="number",ca=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,la=e=>t=>1-e(1-t),nr=e=>1-Math.sin(Math.acos(e)),ua=la(nr),Ad=ca(nr),da=Ot(.33,1.53,.69,.99),ir=la(da),Vd=ca(ir),Rd=e=>(e*=2)<1?.5*ir(e):.5*(2-Math.pow(2,-10*(e-1))),Md={linear:O,easeIn:Cd,easeInOut:aa,easeOut:kd,circIn:nr,circInOut:Ad,circOut:ua,backIn:ir,backInOut:Vd,backOut:da,anticipate:Rd},Wr=e=>{if(Array.isArray(e)){tr(e.length===4);const[t,n,i,r]=e;return Ot(t,n,i,r)}else if(typeof e=="string")return Md[e];return e},rr=(e,t)=>n=>!!(Lt(n)&&Mu.test(n)&&n.startsWith(e)||t&&Object.prototype.hasOwnProperty.call(n,t)),ha=(e,t,n)=>i=>{if(!Lt(i))return i;const[r,o,s,c]=i.match(En);return{[e]:parseFloat(r),[t]:parseFloat(o),[n]:parseFloat(s),alpha:c!==void 0?parseFloat(c):1}},Ed=e=>Ee(0,255,e),Wn={...Ye,transform:e=>Math.round(Ed(e))},_e={test:rr("rgb","red"),parse:ha("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:i=1})=>"rgba("+Wn.transform(e)+", "+Wn.transform(t)+", "+Wn.transform(n)+", "+wt(bt.transform(i))+")"};function Id(e){let t="",n="",i="",r="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),i=e.substring(5,7),r=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),i=e.substring(3,4),r=e.substring(4,5),t+=t,n+=n,i+=i,r+=r),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:r?parseInt(r,16)/255:1}}const Pi={test:rr("#"),parse:Id,transform:_e.transform},et={test:rr("hsl","hue"),parse:ha("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:i=1})=>"hsla("+Math.round(e)+", "+de.transform(wt(t))+", "+de.transform(wt(n))+", "+wt(bt.transform(i))+")"},K={test:e=>_e.test(e)||Pi.test(e)||et.test(e),parse:e=>_e.test(e)?_e.parse(e):et.test(e)?et.parse(e):Pi.parse(e),transform:e=>Lt(e)?e:e.hasOwnProperty("red")?_e.transform(e):et.transform(e)},D=(e,t,n)=>-n*e+n*t+e;function Gn(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function zd({hue:e,saturation:t,lightness:n,alpha:i}){e/=360,t/=100,n/=100;let r=0,o=0,s=0;if(!t)r=o=s=n;else{const c=n<.5?n*(1+t):n+t-n*t,l=2*n-c;r=Gn(l,c,e+1/3),o=Gn(l,c,e),s=Gn(l,c,e-1/3)}return{red:Math.round(r*255),green:Math.round(o*255),blue:Math.round(s*255),alpha:i}}const Hn=(e,t,n)=>{const i=e*e;return Math.sqrt(Math.max(0,n*(t*t-i)+i))},Ld=[Pi,_e,et],Dd=e=>Ld.find(t=>t.test(e));function Gr(e){const t=Dd(e);let n=t.parse(e);return t===et&&(n=zd(n)),n}const pa=(e,t)=>{const n=Gr(e),i=Gr(t),r={...n};return o=>(r.red=Hn(n.red,i.red,o),r.green=Hn(n.green,i.green,o),r.blue=Hn(n.blue,i.blue,o),r.alpha=D(n.alpha,i.alpha,o),_e.transform(r))};function Od(e){var t,n;return isNaN(e)&&Lt(e)&&(((t=e.match(En))===null||t===void 0?void 0:t.length)||0)+(((n=e.match(Fo))===null||n===void 0?void 0:n.length)||0)>0}const fa={regex:Vu,countKey:"Vars",token:"${v}",parse:O},ma={regex:Fo,countKey:"Colors",token:"${c}",parse:K.parse},ga={regex:En,countKey:"Numbers",token:"${n}",parse:Ye.parse};function qn(e,{regex:t,countKey:n,token:i,parse:r}){const o=e.tokenised.match(t);o&&(e["num"+n]=o.length,e.tokenised=e.tokenised.replace(t,i),e.values.push(...o.map(r)))}function fn(e){const t=e.toString(),n={value:t,tokenised:t,values:[],numVars:0,numColors:0,numNumbers:0};return n.value.includes("var(--")&&qn(n,fa),qn(n,ma),qn(n,ga),n}function ya(e){return fn(e).values}function xa(e){const{values:t,numColors:n,numVars:i,tokenised:r}=fn(e),o=t.length;return s=>{let c=r;for(let l=0;l<o;l++)l<i?c=c.replace(fa.token,s[l]):l<i+n?c=c.replace(ma.token,K.transform(s[l])):c=c.replace(ga.token,wt(s[l]));return c}}const Bd=e=>typeof e=="number"?0:e;function Nd(e){const t=ya(e);return xa(e)(t.map(Bd))}const Ie={test:Od,parse:ya,createTransformer:xa,getAnimatableNone:Nd},va=(e,t)=>n=>`${n>0?t:e}`;function ba(e,t){return typeof e=="number"?n=>D(e,t,n):K.test(e)?pa(e,t):e.startsWith("var(")?va(e,t):ja(e,t)}const wa=(e,t)=>{const n=[...e],i=n.length,r=e.map((o,s)=>ba(o,t[s]));return o=>{for(let s=0;s<i;s++)n[s]=r[s](o);return n}},Fd=(e,t)=>{const n={...e,...t},i={};for(const r in n)e[r]!==void 0&&t[r]!==void 0&&(i[r]=ba(e[r],t[r]));return r=>{for(const o in i)n[o]=i[o](r);return n}},ja=(e,t)=>{const n=Ie.createTransformer(t),i=fn(e),r=fn(t);return i.numVars===r.numVars&&i.numColors===r.numColors&&i.numNumbers>=r.numNumbers?Ve(wa(i.values,r.values),n):va(e,t)},Rt=(e,t,n)=>{const i=t-e;return i===0?1:(n-e)/i},Hr=(e,t)=>n=>D(e,t,n);function Ud(e){return typeof e=="number"?Hr:typeof e=="string"?K.test(e)?pa:ja:Array.isArray(e)?wa:typeof e=="object"?Fd:Hr}function $d(e,t,n){const i=[],r=n||Ud(e[0]),o=e.length-1;for(let s=0;s<o;s++){let c=r(e[s],e[s+1]);if(t){const l=Array.isArray(t)?t[s]||O:t;c=Ve(l,c)}i.push(c)}return i}function Pa(e,t,{clamp:n=!0,ease:i,mixer:r}={}){const o=e.length;if(tr(o===t.length),o===1)return()=>t[0];e[0]>e[o-1]&&(e=[...e].reverse(),t=[...t].reverse());const s=$d(t,i,r),c=s.length,l=u=>{let d=0;if(c>1)for(;d<e.length-2&&!(u<e[d+1]);d++);const h=Rt(e[d],e[d+1],u);return s[d](h)};return n?u=>l(Ee(e[0],e[o-1],u)):l}function _d(e,t){const n=e[e.length-1];for(let i=1;i<=t;i++){const r=Rt(0,t,i);e.push(D(n,1,r))}}function Wd(e){const t=[0];return _d(t,e.length-1),t}function Gd(e,t){return e.map(n=>n*t)}function Hd(e,t){return e.map(()=>t||aa).splice(0,e.length-1)}function mn({duration:e=300,keyframes:t,times:n,ease:i="easeInOut"}){const r=Td(i)?i.map(Wr):Wr(i),o={done:!1,value:t[0]},s=Gd(n&&n.length===t.length?n:Wd(t),e),c=Pa(s,t,{ease:Array.isArray(r)?r:Hd(t,r)});return{calculatedDuration:e,next:l=>(o.value=c(l),o.done=l>=e,o)}}function Sa(e,t){return t?e*(1e3/t):0}const qd=5;function Ca(e,t,n){const i=Math.max(t-qd,0);return Sa(n-e(i),t-i)}const Yn=.001,Yd=.01,qr=10,Kd=.05,Xd=1;function Zd({duration:e=800,bounce:t=.25,velocity:n=0,mass:i=1}){let r,o;xd(e<=Re(qr));let s=1-t;s=Ee(Kd,Xd,s),e=Ee(Yd,qr,ge(e)),s<1?(r=u=>{const d=u*s,h=d*e,p=d-n,f=Si(u,s),m=Math.exp(-h);return Yn-p/f*m},o=u=>{const h=u*s*e,p=h*n+n,f=Math.pow(s,2)*Math.pow(u,2)*e,m=Math.exp(-h),g=Si(Math.pow(u,2),s);return(-r(u)+Yn>0?-1:1)*((p-f)*m)/g}):(r=u=>{const d=Math.exp(-u*e),h=(u-n)*e+1;return-Yn+d*h},o=u=>{const d=Math.exp(-u*e),h=(n-u)*(e*e);return d*h});const c=5/e,l=Qd(r,o,c);if(e=Re(e),isNaN(l))return{stiffness:100,damping:10,duration:e};{const u=Math.pow(l,2)*i;return{stiffness:u,damping:s*2*Math.sqrt(i*u),duration:e}}}const Jd=12;function Qd(e,t,n){let i=n;for(let r=1;r<Jd;r++)i=i-e(i)/t(i);return i}function Si(e,t){return e*Math.sqrt(1-t*t)}const eh=["duration","bounce"],th=["stiffness","damping","mass"];function Yr(e,t){return t.some(n=>e[n]!==void 0)}function nh(e){let t={velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1,...e};if(!Yr(e,th)&&Yr(e,eh)){const n=Zd(e);t={...t,...n,mass:1},t.isResolvedFromDuration=!0}return t}function ka({keyframes:e,restDelta:t,restSpeed:n,...i}){const r=e[0],o=e[e.length-1],s={done:!1,value:r},{stiffness:c,damping:l,mass:u,duration:d,velocity:h,isResolvedFromDuration:p}=nh({...i,velocity:-ge(i.velocity||0)}),f=h||0,m=l/(2*Math.sqrt(c*u)),g=o-r,x=ge(Math.sqrt(c/u)),w=Math.abs(g)<5;n||(n=w?.01:2),t||(t=w?.005:.5);let b;if(m<1){const y=Si(x,m);b=j=>{const C=Math.exp(-m*x*j);return o-C*((f+m*x*g)/y*Math.sin(y*j)+g*Math.cos(y*j))}}else if(m===1)b=y=>o-Math.exp(-x*y)*(g+(f+x*g)*y);else{const y=x*Math.sqrt(m*m-1);b=j=>{const C=Math.exp(-m*x*j),A=Math.min(y*j,300);return o-C*((f+m*x*g)*Math.sinh(A)+y*g*Math.cosh(A))/y}}return{calculatedDuration:p&&d||null,next:y=>{const j=b(y);if(p)s.done=y>=d;else{let C=f;y!==0&&(m<1?C=Ca(b,y,j):C=0);const A=Math.abs(C)<=n,k=Math.abs(o-j)<=t;s.done=A&&k}return s.value=s.done?o:j,s}}}function Kr({keyframes:e,velocity:t=0,power:n=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:o=500,modifyTarget:s,min:c,max:l,restDelta:u=.5,restSpeed:d}){const h=e[0],p={done:!1,value:h},f=V=>c!==void 0&&V<c||l!==void 0&&V>l,m=V=>c===void 0?l:l===void 0||Math.abs(c-V)<Math.abs(l-V)?c:l;let g=n*t;const x=h+g,w=s===void 0?x:s(x);w!==x&&(g=w-h);const b=V=>-g*Math.exp(-V/i),y=V=>w+b(V),j=V=>{const I=b(V),se=y(V);p.done=Math.abs(I)<=u,p.value=p.done?w:se};let C,A;const k=V=>{f(p.value)&&(C=V,A=ka({keyframes:[p.value,m(p.value)],velocity:Ca(y,V,p.value),damping:r,stiffness:o,restDelta:u,restSpeed:d}))};return k(0),{calculatedDuration:null,next:V=>{let I=!1;return!A&&C===void 0&&(I=!0,j(V),k(V)),C!==void 0&&V>C?A.next(V-C):(!I&&j(V),p)}}}const ih=e=>{const t=({timestamp:n})=>e(n);return{start:()=>L.update(t,!0),stop:()=>ye(t),now:()=>q.isProcessing?q.timestamp:performance.now()}},Xr=2e4;function Zr(e){let t=0;const n=50;let i=e.next(t);for(;!i.done&&t<Xr;)t+=n,i=e.next(t);return t>=Xr?1/0:t}const rh={decay:Kr,inertia:Kr,tween:mn,keyframes:mn,spring:ka};function gn({autoplay:e=!0,delay:t=0,driver:n=ih,keyframes:i,type:r="keyframes",repeat:o=0,repeatDelay:s=0,repeatType:c="loop",onPlay:l,onStop:u,onComplete:d,onUpdate:h,...p}){let f=1,m=!1,g,x;const w=()=>{x=new Promise(E=>{g=E})};w();let b;const y=rh[r]||mn;let j;y!==mn&&typeof i[0]!="number"&&(j=Pa([0,100],i,{clamp:!1}),i=[0,100]);const C=y({...p,keyframes:i});let A;c==="mirror"&&(A=y({...p,keyframes:[...i].reverse(),velocity:-(p.velocity||0)}));let k="idle",V=null,I=null,se=null;C.calculatedDuration===null&&o&&(C.calculatedDuration=Zr(C));const{calculatedDuration:xe}=C;let J=1/0,oe=1/0;xe!==null&&(J=xe+s,oe=J*(o+1)-s);let G=0;const ve=E=>{if(I===null)return;f>0&&(I=Math.min(I,E)),f<0&&(I=Math.min(E-oe/f,I)),V!==null?G=V:G=Math.round(E-I)*f;const X=G-t*(f>=0?1:-1),ht=f>=0?X<0:X>oe;G=Math.max(X,0),k==="finished"&&V===null&&(G=oe);let Ke=G,De=C;if(o){const ce=Math.min(G,oe)/J;let we=Math.floor(ce),te=ce%1;!te&&ce>=1&&(te=1),te===1&&we--,we=Math.min(we,o+1),!!(we%2)&&(c==="reverse"?(te=1-te,s&&(te-=s/J)):c==="mirror"&&(De=A)),Ke=Ee(0,1,te)*J}const ae=ht?{done:!1,value:i[0]}:De.next(Ke);j&&(ae.value=j(ae.value));let{done:Oe}=ae;!ht&&xe!==null&&(Oe=f>=0?G>=oe:G<=0);const Be=V===null&&(k==="finished"||k==="running"&&Oe);return h&&h(ae.value),Be&&be(),ae},$=()=>{b&&b.stop(),b=void 0},ee=()=>{k="idle",$(),g(),w(),I=se=null},be=()=>{k="finished",d&&d(),$(),g()},H=()=>{if(m)return;b||(b=n(ve));const E=b.now();l&&l(),V!==null?I=E-V:(!I||k==="finished")&&(I=E),k==="finished"&&w(),se=I,V=null,k="running",b.start()};e&&H();const Le={then(E,X){return x.then(E,X)},get time(){return ge(G)},set time(E){E=Re(E),G=E,V!==null||!b||f===0?V=E:I=b.now()-E/f},get duration(){const E=C.calculatedDuration===null?Zr(C):C.calculatedDuration;return ge(E)},get speed(){return f},set speed(E){E===f||!b||(f=E,Le.time=ge(G))},get state(){return k},play:H,pause:()=>{k="paused",V=G},stop:()=>{m=!0,k!=="idle"&&(k="idle",u&&u(),ee())},cancel:()=>{se!==null&&ve(se),ee()},complete:()=>{k="finished"},sample:E=>(I=0,ve(E))};return Le}function sh(e){let t;return()=>(t===void 0&&(t=e()),t)}const oh=sh(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),ah=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),$t=10,ch=2e4,lh=(e,t)=>t.type==="spring"||e==="backgroundColor"||!ia(t.ease);function uh(e,t,{onUpdate:n,onComplete:i,...r}){if(!(oh()&&ah.has(t)&&!r.repeatDelay&&r.repeatType!=="mirror"&&r.damping!==0&&r.type!=="inertia"))return!1;let s=!1,c,l,u=!1;const d=()=>{l=new Promise(y=>{c=y})};d();let{keyframes:h,duration:p=300,ease:f,times:m}=r;if(lh(t,r)){const y=gn({...r,repeat:0,delay:0});let j={done:!1,value:h[0]};const C=[];let A=0;for(;!j.done&&A<ch;)j=y.sample(A),C.push(j.value),A+=$t;m=void 0,h=C,p=A-$t,f="linear"}const g=bd(e.owner.current,t,h,{...r,duration:p,ease:f,times:m}),x=()=>{u=!1,g.cancel()},w=()=>{u=!0,L.update(x),c(),d()};return g.onfinish=()=>{u||(e.set(wd(h,r)),i&&i(),w())},{then(y,j){return l.then(y,j)},attachTimeline(y){return g.timeline=y,g.onfinish=null,O},get time(){return ge(g.currentTime||0)},set time(y){g.currentTime=Re(y)},get speed(){return g.playbackRate},set speed(y){g.playbackRate=y},get duration(){return ge(p)},play:()=>{s||(g.play(),ye(x))},pause:()=>g.pause(),stop:()=>{if(s=!0,g.playState==="idle")return;const{currentTime:y}=g;if(y){const j=gn({...r,autoplay:!1});e.setWithVelocity(j.sample(y-$t).value,j.sample(y).value,$t)}w()},complete:()=>{u||g.finish()},cancel:w}}function dh({keyframes:e,delay:t,onUpdate:n,onComplete:i}){const r=()=>(n&&n(e[e.length-1]),i&&i(),{time:0,speed:1,duration:0,play:O,pause:O,stop:O,then:o=>(o(),Promise.resolve()),cancel:O,complete:O});return t?gn({keyframes:[0,1],duration:0,delay:t,onComplete:r}):r()}const hh={type:"spring",stiffness:500,damping:25,restSpeed:10},ph=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),fh={type:"keyframes",duration:.8},mh={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},gh=(e,{keyframes:t})=>t.length>2?fh:qe.has(e)?e.startsWith("scale")?ph(t[1]):hh:mh,Ci=(e,t)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(Ie.test(t)||t==="0")&&!t.startsWith("url(")),yh=new Set(["brightness","contrast","saturate","opacity"]);function xh(e){const[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[i]=n.match(En)||[];if(!i)return e;const r=n.replace(i,"");let o=yh.has(t)?1:0;return i!==n&&(o*=100),t+"("+o+r+")"}const vh=/([a-z-]*)\(.*?\)/g,ki={...Ie,getAnimatableNone:e=>{const t=e.match(vh);return t?t.map(xh).join(" "):e}},bh={...Uo,color:K,backgroundColor:K,outlineColor:K,fill:K,stroke:K,borderColor:K,borderTopColor:K,borderRightColor:K,borderBottomColor:K,borderLeftColor:K,filter:ki,WebkitFilter:ki},sr=e=>bh[e];function Ta(e,t){let n=sr(e);return n!==ki&&(n=Ie),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const Aa=e=>/^0[^.\s]+$/.test(e);function wh(e){if(typeof e=="number")return e===0;if(e!==null)return e==="none"||e==="0"||Aa(e)}function jh(e,t,n,i){const r=Ci(t,n);let o;Array.isArray(n)?o=[...n]:o=[null,n];const s=i.from!==void 0?i.from:e.get();let c;const l=[];for(let u=0;u<o.length;u++)o[u]===null&&(o[u]=u===0?s:o[u-1]),wh(o[u])&&l.push(u),typeof o[u]=="string"&&o[u]!=="none"&&o[u]!=="0"&&(c=o[u]);if(r&&l.length&&c)for(let u=0;u<l.length;u++){const d=l[u];o[d]=Ta(t,c)}return o}function Ph({when:e,delay:t,delayChildren:n,staggerChildren:i,staggerDirection:r,repeat:o,repeatType:s,repeatDelay:c,from:l,elapsed:u,...d}){return!!Object.keys(d).length}function or(e,t){return e[t]||e.default||e}const Sh={skipAnimations:!1},ar=(e,t,n,i={})=>r=>{const o=or(i,e)||{},s=o.delay||i.delay||0;let{elapsed:c=0}=i;c=c-Re(s);const l=jh(t,e,n,o),u=l[0],d=l[l.length-1],h=Ci(e,u),p=Ci(e,d);let f={keyframes:l,velocity:t.getVelocity(),ease:"easeOut",...o,delay:-c,onUpdate:m=>{t.set(m),o.onUpdate&&o.onUpdate(m)},onComplete:()=>{r(),o.onComplete&&o.onComplete()}};if(Ph(o)||(f={...f,...gh(e,f)}),f.duration&&(f.duration=Re(f.duration)),f.repeatDelay&&(f.repeatDelay=Re(f.repeatDelay)),!h||!p||vd.current||o.type===!1||Sh.skipAnimations)return dh(f);if(!i.isHandoff&&t.owner&&t.owner.current instanceof HTMLElement&&!t.owner.getProps().onUpdate){const m=uh(t,e,f);if(m)return m}return gn(f)};function yn(e){return!!(Z(e)&&e.add)}const Va=e=>/^\-?\d*\.?\d+$/.test(e);function cr(e,t){e.indexOf(t)===-1&&e.push(t)}function lr(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}class ur{constructor(){this.subscriptions=[]}add(t){return cr(this.subscriptions,t),()=>lr(this.subscriptions,t)}notify(t,n,i){const r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](t,n,i);else for(let o=0;o<r;o++){const s=this.subscriptions[o];s&&s(t,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Ch=e=>!isNaN(parseFloat(e));class kh{constructor(t,n={}){this.version="10.18.0",this.timeDelta=0,this.lastUpdated=0,this.canTrackVelocity=!1,this.events={},this.updateAndNotify=(i,r=!0)=>{this.prev=this.current,this.current=i;const{delta:o,timestamp:s}=q;this.lastUpdated!==s&&(this.timeDelta=o,this.lastUpdated=s,L.postRender(this.scheduleVelocityCheck)),this.prev!==this.current&&this.events.change&&this.events.change.notify(this.current),this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()),r&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.scheduleVelocityCheck=()=>L.postRender(this.velocityCheck),this.velocityCheck=({timestamp:i})=>{i!==this.lastUpdated&&(this.prev=this.current,this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()))},this.hasAnimated=!1,this.prev=this.current=t,this.canTrackVelocity=Ch(this.current),this.owner=n.owner}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new ur);const i=this.events[t].add(n);return t==="change"?()=>{i(),L.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t,n=!0){!n||!this.passiveEffect?this.updateAndNotify(t,n):this.passiveEffect(t,this.updateAndNotify)}setWithVelocity(t,n,i){this.set(n),this.prev=t,this.timeDelta=i}jump(t){this.updateAndNotify(t),this.prev=t,this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){return this.canTrackVelocity?Sa(parseFloat(this.current)-parseFloat(this.prev),this.timeDelta):0}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function ct(e,t){return new kh(e,t)}const Ra=e=>t=>t.test(e),Th={test:e=>e==="auto",parse:e=>e},Ma=[Ye,T,de,Pe,Iu,Eu,Th],pt=e=>Ma.find(Ra(e)),Ah=[...Ma,K,Ie],Vh=e=>Ah.find(Ra(e));function Rh(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,ct(n))}function Mh(e,t){const n=zn(e,t);let{transitionEnd:i={},transition:r={},...o}=n?e.makeTargetAnimatable(n,!1):{};o={...o,...i};for(const s in o){const c=Yu(o[s]);Rh(e,s,c)}}function Eh(e,t,n){var i,r;const o=Object.keys(t).filter(c=>!e.hasValue(c)),s=o.length;if(s)for(let c=0;c<s;c++){const l=o[c],u=t[l];let d=null;Array.isArray(u)&&(d=u[0]),d===null&&(d=(r=(i=n[l])!==null&&i!==void 0?i:e.readValue(l))!==null&&r!==void 0?r:t[l]),d!=null&&(typeof d=="string"&&(Va(d)||Aa(d))?d=parseFloat(d):!Vh(d)&&Ie.test(u)&&(d=Ta(l,u)),e.addValue(l,ct(d,{owner:e})),n[l]===void 0&&(n[l]=d),d!==null&&e.setBaseTarget(l,d))}}function Ih(e,t){return t?(t[e]||t.default||t).from:void 0}function zh(e,t,n){const i={};for(const r in e){const o=Ih(r,t);if(o!==void 0)i[r]=o;else{const s=n.getValue(r);s&&(i[r]=s.get())}}return i}function Lh({protectedKeys:e,needsAnimating:t},n){const i=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,i}function Dh(e,t){const n=e.get();if(Array.isArray(t)){for(let i=0;i<t.length;i++)if(t[i]!==n)return!0}else return n!==t}function Ea(e,t,{delay:n=0,transitionOverride:i,type:r}={}){let{transition:o=e.getDefaultTransition(),transitionEnd:s,...c}=e.makeTargetAnimatable(t);const l=e.getValue("willChange");i&&(o=i);const u=[],d=r&&e.animationState&&e.animationState.getState()[r];for(const h in c){const p=e.getValue(h),f=c[h];if(!p||f===void 0||d&&Lh(d,h))continue;const m={delay:n,elapsed:0,...or(o||{},h)};if(window.HandoffAppearAnimations){const w=e.getProps()[Io];if(w){const b=window.HandoffAppearAnimations(w,h,p,L);b!==null&&(m.elapsed=b,m.isHandoff=!0)}}let g=!m.isHandoff&&!Dh(p,f);if(m.type==="spring"&&(p.getVelocity()||m.velocity)&&(g=!1),p.animation&&(g=!1),g)continue;p.start(ar(h,p,f,e.shouldReduceMotion&&qe.has(h)?{type:!1}:m));const x=p.animation;yn(l)&&(l.add(h),x.then(()=>l.remove(h))),u.push(x)}return s&&Promise.all(u).then(()=>{s&&Mh(e,s)}),u}function Ti(e,t,n={}){const i=zn(e,t,n.custom);let{transition:r=e.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(r=n.transitionOverride);const o=i?()=>Promise.all(Ea(e,i,n)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(l=0)=>{const{delayChildren:u=0,staggerChildren:d,staggerDirection:h}=r;return Oh(e,t,u+l,d,h,n)}:()=>Promise.resolve(),{when:c}=r;if(c){const[l,u]=c==="beforeChildren"?[o,s]:[s,o];return l().then(()=>u())}else return Promise.all([o(),s(n.delay)])}function Oh(e,t,n=0,i=0,r=1,o){const s=[],c=(e.variantChildren.size-1)*i,l=r===1?(u=0)=>u*i:(u=0)=>c-u*i;return Array.from(e.variantChildren).sort(Bh).forEach((u,d)=>{u.notify("AnimationStart",t),s.push(Ti(u,t,{...o,delay:n+l(d)}).then(()=>u.notify("AnimationComplete",t)))}),Promise.all(s)}function Bh(e,t){return e.sortNodePosition(t)}function Nh(e,t,n={}){e.notify("AnimationStart",t);let i;if(Array.isArray(t)){const r=t.map(o=>Ti(e,o,n));i=Promise.all(r)}else if(typeof t=="string")i=Ti(e,t,n);else{const r=typeof t=="function"?zn(e,t,n.custom):t;i=Promise.all(Ea(e,r,n))}return i.then(()=>e.notify("AnimationComplete",t))}const Fh=[...Hi].reverse(),Uh=Hi.length;function $h(e){return t=>Promise.all(t.map(({animation:n,options:i})=>Nh(e,n,i)))}function _h(e){let t=$h(e);const n=Gh();let i=!0;const r=(l,u)=>{const d=zn(e,u);if(d){const{transition:h,transitionEnd:p,...f}=d;l={...l,...f,...p}}return l};function o(l){t=l(e)}function s(l,u){const d=e.getProps(),h=e.getVariantContext(!0)||{},p=[],f=new Set;let m={},g=1/0;for(let w=0;w<Uh;w++){const b=Fh[w],y=n[b],j=d[b]!==void 0?d[b]:h[b],C=At(j),A=b===u?y.isActive:null;A===!1&&(g=w);let k=j===h[b]&&j!==d[b]&&C;if(k&&i&&e.manuallyAnimateOnMount&&(k=!1),y.protectedKeys={...m},!y.isActive&&A===null||!j&&!y.prevProp||Rn(j)||typeof j=="boolean")continue;let I=Wh(y.prevProp,j)||b===u&&y.isActive&&!k&&C||w>g&&C,se=!1;const xe=Array.isArray(j)?j:[j];let J=xe.reduce(r,{});A===!1&&(J={});const{prevResolvedValues:oe={}}=y,G={...oe,...J},ve=$=>{I=!0,f.has($)&&(se=!0,f.delete($)),y.needsAnimating[$]=!0};for(const $ in G){const ee=J[$],be=oe[$];if(m.hasOwnProperty($))continue;let H=!1;pn(ee)&&pn(be)?H=!ta(ee,be):H=ee!==be,H?ee!==void 0?ve($):f.add($):ee!==void 0&&f.has($)?ve($):y.protectedKeys[$]=!0}y.prevProp=j,y.prevResolvedValues=J,y.isActive&&(m={...m,...J}),i&&e.blockInitialAnimation&&(I=!1),I&&(!k||se)&&p.push(...xe.map($=>({animation:$,options:{type:b,...l}})))}if(f.size){const w={};f.forEach(b=>{const y=e.getBaseTarget(b);y!==void 0&&(w[b]=y)}),p.push({animation:w})}let x=!!p.length;return i&&(d.initial===!1||d.initial===d.animate)&&!e.manuallyAnimateOnMount&&(x=!1),i=!1,x?t(p):Promise.resolve()}function c(l,u,d){var h;if(n[l].isActive===u)return Promise.resolve();(h=e.variantChildren)===null||h===void 0||h.forEach(f=>{var m;return(m=f.animationState)===null||m===void 0?void 0:m.setActive(l,u)}),n[l].isActive=u;const p=s(d,l);for(const f in n)n[f].protectedKeys={};return p}return{animateChanges:s,setActive:c,setAnimateFunction:o,getState:()=>n}}function Wh(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!ta(t,e):!1}function Ne(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Gh(){return{animate:Ne(!0),whileInView:Ne(),whileHover:Ne(),whileTap:Ne(),whileDrag:Ne(),whileFocus:Ne(),exit:Ne()}}class Hh extends ze{constructor(t){super(t),t.animationState||(t.animationState=_h(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();this.unmount(),Rn(t)&&(this.unmount=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){}}let qh=0;class Yh extends ze{constructor(){super(...arguments),this.id=qh++}update(){if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n,custom:i}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===r)return;const o=this.node.animationState.setActive("exit",!t,{custom:i??this.node.getProps().custom});n&&!t&&o.then(()=>n(this.id))}mount(){const{register:t}=this.node.presenceContext||{};t&&(this.unmount=t(this.id))}unmount(){}}const Kh={animation:{Feature:Hh},exit:{Feature:Yh}},Jr=(e,t)=>Math.abs(e-t);function Xh(e,t){const n=Jr(e.x,t.x),i=Jr(e.y,t.y);return Math.sqrt(n**2+i**2)}class Ia{constructor(t,n,{transformPagePoint:i,contextWindow:r,dragSnapToOrigin:o=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const h=Xn(this.lastMoveEventInfo,this.history),p=this.startEvent!==null,f=Xh(h.offset,{x:0,y:0})>=3;if(!p&&!f)return;const{point:m}=h,{timestamp:g}=q;this.history.push({...m,timestamp:g});const{onStart:x,onMove:w}=this.handlers;p||(x&&x(this.lastMoveEvent,h),this.startEvent=this.lastMoveEvent),w&&w(this.lastMoveEvent,h)},this.handlePointerMove=(h,p)=>{this.lastMoveEvent=h,this.lastMoveEventInfo=Kn(p,this.transformPagePoint),L.update(this.updatePoint,!0)},this.handlePointerUp=(h,p)=>{this.end();const{onEnd:f,onSessionEnd:m,resumeAnimation:g}=this.handlers;if(this.dragSnapToOrigin&&g&&g(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const x=Xn(h.type==="pointercancel"?this.lastMoveEventInfo:Kn(p,this.transformPagePoint),this.history);this.startEvent&&f&&f(h,x),m&&m(h,x)},!Xo(t))return;this.dragSnapToOrigin=o,this.handlers=n,this.transformPagePoint=i,this.contextWindow=r||window;const s=In(t),c=Kn(s,this.transformPagePoint),{point:l}=c,{timestamp:u}=q;this.history=[{...l,timestamp:u}];const{onSessionStart:d}=n;d&&d(t,Xn(c,this.history)),this.removeListeners=Ve(me(this.contextWindow,"pointermove",this.handlePointerMove),me(this.contextWindow,"pointerup",this.handlePointerUp),me(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),ye(this.updatePoint)}}function Kn(e,t){return t?{point:t(e.point)}:e}function Qr(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Xn({point:e},t){return{point:e,delta:Qr(e,za(t)),offset:Qr(e,Zh(t)),velocity:Jh(t,.1)}}function Zh(e){return e[0]}function za(e){return e[e.length-1]}function Jh(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,i=null;const r=za(e);for(;n>=0&&(i=e[n],!(r.timestamp-i.timestamp>Re(t)));)n--;if(!i)return{x:0,y:0};const o=ge(r.timestamp-i.timestamp);if(o===0)return{x:0,y:0};const s={x:(r.x-i.x)/o,y:(r.y-i.y)/o};return s.x===1/0&&(s.x=0),s.y===1/0&&(s.y=0),s}function Q(e){return e.max-e.min}function Ai(e,t=0,n=.01){return Math.abs(e-t)<=n}function es(e,t,n,i=.5){e.origin=i,e.originPoint=D(t.min,t.max,e.origin),e.scale=Q(n)/Q(t),(Ai(e.scale,1,1e-4)||isNaN(e.scale))&&(e.scale=1),e.translate=D(n.min,n.max,e.origin)-e.originPoint,(Ai(e.translate)||isNaN(e.translate))&&(e.translate=0)}function jt(e,t,n,i){es(e.x,t.x,n.x,i?i.originX:void 0),es(e.y,t.y,n.y,i?i.originY:void 0)}function ts(e,t,n){e.min=n.min+t.min,e.max=e.min+Q(t)}function Qh(e,t,n){ts(e.x,t.x,n.x),ts(e.y,t.y,n.y)}function ns(e,t,n){e.min=t.min-n.min,e.max=e.min+Q(t)}function Pt(e,t,n){ns(e.x,t.x,n.x),ns(e.y,t.y,n.y)}function ep(e,{min:t,max:n},i){return t!==void 0&&e<t?e=i?D(t,e,i.min):Math.max(e,t):n!==void 0&&e>n&&(e=i?D(n,e,i.max):Math.min(e,n)),e}function is(e,t,n){return{min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0}}function tp(e,{top:t,left:n,bottom:i,right:r}){return{x:is(e.x,n,r),y:is(e.y,t,i)}}function rs(e,t){let n=t.min-e.min,i=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,i]=[i,n]),{min:n,max:i}}function np(e,t){return{x:rs(e.x,t.x),y:rs(e.y,t.y)}}function ip(e,t){let n=.5;const i=Q(e),r=Q(t);return r>i?n=Rt(t.min,t.max-i,e.min):i>r&&(n=Rt(e.min,e.max-r,t.min)),Ee(0,1,n)}function rp(e,t){const n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}const Vi=.35;function sp(e=Vi){return e===!1?e=0:e===!0&&(e=Vi),{x:ss(e,"left","right"),y:ss(e,"top","bottom")}}function ss(e,t,n){return{min:os(e,t),max:os(e,n)}}function os(e,t){return typeof e=="number"?e:e[t]||0}const as=()=>({translate:0,scale:1,origin:0,originPoint:0}),tt=()=>({x:as(),y:as()}),cs=()=>({min:0,max:0}),N=()=>({x:cs(),y:cs()});function ie(e){return[e("x"),e("y")]}function La({top:e,left:t,right:n,bottom:i}){return{x:{min:t,max:n},y:{min:e,max:i}}}function op({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function ap(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),i=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function Zn(e){return e===void 0||e===1}function Ri({scale:e,scaleX:t,scaleY:n}){return!Zn(e)||!Zn(t)||!Zn(n)}function Fe(e){return Ri(e)||Da(e)||e.z||e.rotate||e.rotateX||e.rotateY}function Da(e){return ls(e.x)||ls(e.y)}function ls(e){return e&&e!=="0%"}function xn(e,t,n){const i=e-n,r=t*i;return n+r}function us(e,t,n,i,r){return r!==void 0&&(e=xn(e,r,i)),xn(e,n,i)+t}function Mi(e,t=0,n=1,i,r){e.min=us(e.min,t,n,i,r),e.max=us(e.max,t,n,i,r)}function Oa(e,{x:t,y:n}){Mi(e.x,t.translate,t.scale,t.originPoint),Mi(e.y,n.translate,n.scale,n.originPoint)}function cp(e,t,n,i=!1){const r=n.length;if(!r)return;t.x=t.y=1;let o,s;for(let c=0;c<r;c++){o=n[c],s=o.projectionDelta;const l=o.instance;l&&l.style&&l.style.display==="contents"||(i&&o.options.layoutScroll&&o.scroll&&o!==o.root&&nt(e,{x:-o.scroll.offset.x,y:-o.scroll.offset.y}),s&&(t.x*=s.x.scale,t.y*=s.y.scale,Oa(e,s)),i&&Fe(o.latestValues)&&nt(e,o.latestValues))}t.x=ds(t.x),t.y=ds(t.y)}function ds(e){return Number.isInteger(e)||e>1.0000000000001||e<.999999999999?e:1}function Se(e,t){e.min=e.min+t,e.max=e.max+t}function hs(e,t,[n,i,r]){const o=t[r]!==void 0?t[r]:.5,s=D(e.min,e.max,o);Mi(e,t[n],t[i],s,t.scale)}const lp=["x","scaleX","originX"],up=["y","scaleY","originY"];function nt(e,t){hs(e.x,t,lp),hs(e.y,t,up)}function Ba(e,t){return La(ap(e.getBoundingClientRect(),t))}function dp(e,t,n){const i=Ba(e,n),{scroll:r}=t;return r&&(Se(i.x,r.offset.x),Se(i.y,r.offset.y)),i}const Na=({current:e})=>e?e.ownerDocument.defaultView:null,hp=new WeakMap;class pp{constructor(t){this.openGlobalLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=N(),this.visualElement=t}start(t,{snapToCursor:n=!1}={}){const{presenceContext:i}=this.visualElement;if(i&&i.isPresent===!1)return;const r=d=>{const{dragSnapToOrigin:h}=this.getProps();h?this.pauseAnimation():this.stopAnimation(),n&&this.snapToCursor(In(d,"page").point)},o=(d,h)=>{const{drag:p,dragPropagation:f,onDragStart:m}=this.getProps();if(p&&!f&&(this.openGlobalLock&&this.openGlobalLock(),this.openGlobalLock=Jo(p),!this.openGlobalLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ie(x=>{let w=this.getAxisMotionValue(x).get()||0;if(de.test(w)){const{projection:b}=this.visualElement;if(b&&b.layout){const y=b.layout.layoutBox[x];y&&(w=Q(y)*(parseFloat(w)/100))}}this.originPoint[x]=w}),m&&L.update(()=>m(d,h),!1,!0);const{animationState:g}=this.visualElement;g&&g.setActive("whileDrag",!0)},s=(d,h)=>{const{dragPropagation:p,dragDirectionLock:f,onDirectionLock:m,onDrag:g}=this.getProps();if(!p&&!this.openGlobalLock)return;const{offset:x}=h;if(f&&this.currentDirection===null){this.currentDirection=fp(x),this.currentDirection!==null&&m&&m(this.currentDirection);return}this.updateAxis("x",h.point,x),this.updateAxis("y",h.point,x),this.visualElement.render(),g&&g(d,h)},c=(d,h)=>this.stop(d,h),l=()=>ie(d=>{var h;return this.getAnimationState(d)==="paused"&&((h=this.getAxisMotionValue(d).animation)===null||h===void 0?void 0:h.play())}),{dragSnapToOrigin:u}=this.getProps();this.panSession=new Ia(t,{onSessionStart:r,onStart:o,onMove:s,onSessionEnd:c,resumeAnimation:l},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:u,contextWindow:Na(this.visualElement)})}stop(t,n){const i=this.isDragging;if(this.cancel(),!i)return;const{velocity:r}=n;this.startAnimation(r);const{onDragEnd:o}=this.getProps();o&&L.update(()=>o(t,n))}cancel(){this.isDragging=!1;const{projection:t,animationState:n}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:i}=this.getProps();!i&&this.openGlobalLock&&(this.openGlobalLock(),this.openGlobalLock=null),n&&n.setActive("whileDrag",!1)}updateAxis(t,n,i){const{drag:r}=this.getProps();if(!i||!_t(t,r,this.currentDirection))return;const o=this.getAxisMotionValue(t);let s=this.originPoint[t]+i[t];this.constraints&&this.constraints[t]&&(s=ep(s,this.constraints[t],this.elastic[t])),o.set(s)}resolveConstraints(){var t;const{dragConstraints:n,dragElastic:i}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(t=this.visualElement.projection)===null||t===void 0?void 0:t.layout,o=this.constraints;n&&Qe(n)?this.constraints||(this.constraints=this.resolveRefConstraints()):n&&r?this.constraints=tp(r.layoutBox,n):this.constraints=!1,this.elastic=sp(i),o!==this.constraints&&r&&this.constraints&&!this.hasMutatedConstraints&&ie(s=>{this.getAxisMotionValue(s)&&(this.constraints[s]=rp(r.layoutBox[s],this.constraints[s]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!Qe(t))return!1;const i=t.current,{projection:r}=this.visualElement;if(!r||!r.layout)return!1;const o=dp(i,r.root,this.visualElement.getTransformPagePoint());let s=np(r.layout.layoutBox,o);if(n){const c=n(op(s));this.hasMutatedConstraints=!!c,c&&(s=La(c))}return s}startAnimation(t){const{drag:n,dragMomentum:i,dragElastic:r,dragTransition:o,dragSnapToOrigin:s,onDragTransitionEnd:c}=this.getProps(),l=this.constraints||{},u=ie(d=>{if(!_t(d,n,this.currentDirection))return;let h=l&&l[d]||{};s&&(h={min:0,max:0});const p=r?200:1e6,f=r?40:1e7,m={type:"inertia",velocity:i?t[d]:0,bounceStiffness:p,bounceDamping:f,timeConstant:750,restDelta:1,restSpeed:10,...o,...h};return this.startAxisValueAnimation(d,m)});return Promise.all(u).then(c)}startAxisValueAnimation(t,n){const i=this.getAxisMotionValue(t);return i.start(ar(t,i,0,n))}stopAnimation(){ie(t=>this.getAxisMotionValue(t).stop())}pauseAnimation(){ie(t=>{var n;return(n=this.getAxisMotionValue(t).animation)===null||n===void 0?void 0:n.pause()})}getAnimationState(t){var n;return(n=this.getAxisMotionValue(t).animation)===null||n===void 0?void 0:n.state}getAxisMotionValue(t){const n="_drag"+t.toUpperCase(),i=this.visualElement.getProps(),r=i[n];return r||this.visualElement.getValue(t,(i.initial?i.initial[t]:void 0)||0)}snapToCursor(t){ie(n=>{const{drag:i}=this.getProps();if(!_t(n,i,this.currentDirection))return;const{projection:r}=this.visualElement,o=this.getAxisMotionValue(n);if(r&&r.layout){const{min:s,max:c}=r.layout.layoutBox[n];o.set(t[n]-D(s,c,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:t,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Qe(n)||!i||!this.constraints)return;this.stopAnimation();const r={x:0,y:0};ie(s=>{const c=this.getAxisMotionValue(s);if(c){const l=c.get();r[s]=ip({min:l,max:l},this.constraints[s])}});const{transformTemplate:o}=this.visualElement.getProps();this.visualElement.current.style.transform=o?o({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.resolveConstraints(),ie(s=>{if(!_t(s,t,null))return;const c=this.getAxisMotionValue(s),{min:l,max:u}=this.constraints[s];c.set(D(l,u,r[s]))})}addListeners(){if(!this.visualElement.current)return;hp.set(this.visualElement,this);const t=this.visualElement.current,n=me(t,"pointerdown",l=>{const{drag:u,dragListener:d=!0}=this.getProps();u&&d&&this.start(l)}),i=()=>{const{dragConstraints:l}=this.getProps();Qe(l)&&(this.constraints=this.resolveRefConstraints())},{projection:r}=this.visualElement,o=r.addEventListener("measure",i);r&&!r.layout&&(r.root&&r.root.updateScroll(),r.updateLayout()),i();const s=fe(window,"resize",()=>this.scalePositionWithinConstraints()),c=r.addEventListener("didUpdate",({delta:l,hasLayoutChanged:u})=>{this.isDragging&&u&&(ie(d=>{const h=this.getAxisMotionValue(d);h&&(this.originPoint[d]+=l[d].translate,h.set(h.get()+l[d].translate))}),this.visualElement.render())});return()=>{s(),n(),o(),c&&c()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:r=!1,dragConstraints:o=!1,dragElastic:s=Vi,dragMomentum:c=!0}=t;return{...t,drag:n,dragDirectionLock:i,dragPropagation:r,dragConstraints:o,dragElastic:s,dragMomentum:c}}}function _t(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function fp(e,t=10){let n=null;return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n}class mp extends ze{constructor(t){super(t),this.removeGroupControls=O,this.removeListeners=O,this.controls=new pp(t)}mount(){const{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||O}unmount(){this.removeGroupControls(),this.removeListeners()}}const ps=e=>(t,n)=>{e&&L.update(()=>e(t,n))};class gp extends ze{constructor(){super(...arguments),this.removePointerDownListener=O}onPointerDown(t){this.session=new Ia(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Na(this.node)})}createPanHandlers(){const{onPanSessionStart:t,onPanStart:n,onPan:i,onPanEnd:r}=this.node.getProps();return{onSessionStart:ps(t),onStart:ps(n),onMove:i,onEnd:(o,s)=>{delete this.session,r&&L.update(()=>r(o,s))}}}mount(){this.removePointerDownListener=me(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}function yp(){const e=v.useContext(Wi);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:n,register:i}=e,r=v.useId();return v.useEffect(()=>i(r),[]),!t&&n?[!1,()=>n&&n(r)]:[!0]}const rn={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function fs(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const ft={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(T.test(e))e=parseFloat(e);else return e;const n=fs(e,t.target.x),i=fs(e,t.target.y);return`${n}% ${i}%`}},xp={correct:(e,{treeScale:t,projectionDelta:n})=>{const i=e,r=Ie.parse(e);if(r.length>5)return i;const o=Ie.createTransformer(e),s=typeof r[0]!="number"?1:0,c=n.x.scale*t.x,l=n.y.scale*t.y;r[0+s]/=c,r[1+s]/=l;const u=D(c,l,.5);return typeof r[2+s]=="number"&&(r[2+s]/=u),typeof r[3+s]=="number"&&(r[3+s]/=u),o(r)}};class vp extends _.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:i,layoutId:r}=this.props,{projection:o}=t;Cu(bp),o&&(n.group&&n.group.add(o),i&&i.register&&r&&i.register(o),o.root.didUpdate(),o.addEventListener("animationComplete",()=>{this.safeToRemove()}),o.setOptions({...o.options,onExitComplete:()=>this.safeToRemove()})),rn.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:i,drag:r,isPresent:o}=this.props,s=i.projection;return s&&(s.isPresent=o,r||t.layoutDependency!==n||n===void 0?s.willUpdate():this.safeToRemove(),t.isPresent!==o&&(o?s.promote():s.relegate()||L.postRender(()=>{const c=s.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:t}=this.props.visualElement;t&&(t.root.didUpdate(),queueMicrotask(()=>{!t.currentAnimation&&t.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:r}=t;r&&(r.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(r),i&&i.deregister&&i.deregister(r))}safeToRemove(){const{safeToRemove:t}=this.props;t&&t()}render(){return null}}function Fa(e){const[t,n]=yp(),i=v.useContext(Lo);return _.createElement(vp,{...e,layoutGroup:i,switchLayoutGroup:v.useContext(Do),isPresent:t,safeToRemove:n})}const bp={borderRadius:{...ft,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:ft,borderTopRightRadius:ft,borderBottomLeftRadius:ft,borderBottomRightRadius:ft,boxShadow:xp},Ua=["TopLeft","TopRight","BottomLeft","BottomRight"],wp=Ua.length,ms=e=>typeof e=="string"?parseFloat(e):e,gs=e=>typeof e=="number"||T.test(e);function jp(e,t,n,i,r,o){r?(e.opacity=D(0,n.opacity!==void 0?n.opacity:1,Pp(i)),e.opacityExit=D(t.opacity!==void 0?t.opacity:1,0,Sp(i))):o&&(e.opacity=D(t.opacity!==void 0?t.opacity:1,n.opacity!==void 0?n.opacity:1,i));for(let s=0;s<wp;s++){const c=`border${Ua[s]}Radius`;let l=ys(t,c),u=ys(n,c);if(l===void 0&&u===void 0)continue;l||(l=0),u||(u=0),l===0||u===0||gs(l)===gs(u)?(e[c]=Math.max(D(ms(l),ms(u),i),0),(de.test(u)||de.test(l))&&(e[c]+="%")):e[c]=u}(t.rotate||n.rotate)&&(e.rotate=D(t.rotate||0,n.rotate||0,i))}function ys(e,t){return e[t]!==void 0?e[t]:e.borderRadius}const Pp=$a(0,.5,ua),Sp=$a(.5,.95,O);function $a(e,t,n){return i=>i<e?0:i>t?1:n(Rt(e,t,i))}function xs(e,t){e.min=t.min,e.max=t.max}function ne(e,t){xs(e.x,t.x),xs(e.y,t.y)}function vs(e,t,n,i,r){return e-=t,e=xn(e,1/n,i),r!==void 0&&(e=xn(e,1/r,i)),e}function Cp(e,t=0,n=1,i=.5,r,o=e,s=e){if(de.test(t)&&(t=parseFloat(t),t=D(s.min,s.max,t/100)-s.min),typeof t!="number")return;let c=D(o.min,o.max,i);e===o&&(c-=t),e.min=vs(e.min,t,n,c,r),e.max=vs(e.max,t,n,c,r)}function bs(e,t,[n,i,r],o,s){Cp(e,t[n],t[i],t[r],t.scale,o,s)}const kp=["x","scaleX","originX"],Tp=["y","scaleY","originY"];function ws(e,t,n,i){bs(e.x,t,kp,n?n.x:void 0,i?i.x:void 0),bs(e.y,t,Tp,n?n.y:void 0,i?i.y:void 0)}function js(e){return e.translate===0&&e.scale===1}function _a(e){return js(e.x)&&js(e.y)}function Ap(e,t){return e.x.min===t.x.min&&e.x.max===t.x.max&&e.y.min===t.y.min&&e.y.max===t.y.max}function Wa(e,t){return Math.round(e.x.min)===Math.round(t.x.min)&&Math.round(e.x.max)===Math.round(t.x.max)&&Math.round(e.y.min)===Math.round(t.y.min)&&Math.round(e.y.max)===Math.round(t.y.max)}function Ps(e){return Q(e.x)/Q(e.y)}class Vp{constructor(){this.members=[]}add(t){cr(this.members,t),t.scheduleRender()}remove(t){if(lr(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){const n=this.members.findIndex(r=>t===r);if(n===0)return!1;let i;for(let r=n;r>=0;r--){const o=this.members[r];if(o.isPresent!==!1){i=o;break}}return i?(this.promote(i),!0):!1}promote(t,n){const i=this.lead;if(t!==i&&(this.prevLead=i,this.lead=t,t.show(),i)){i.instance&&i.scheduleRender(),t.scheduleRender(),t.resumeFrom=i,n&&(t.resumeFrom.preserveOpacity=!0),i.snapshot&&(t.snapshot=i.snapshot,t.snapshot.latestValues=i.animationValues||i.latestValues),t.root&&t.root.isUpdating&&(t.isLayoutDirty=!0);const{crossfade:r}=t.options;r===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(t=>{const{options:n,resumingFrom:i}=t;n.onExitComplete&&n.onExitComplete(),i&&i.options.onExitComplete&&i.options.onExitComplete()})}scheduleRender(){this.members.forEach(t=>{t.instance&&t.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function Ss(e,t,n){let i="";const r=e.x.translate/t.x,o=e.y.translate/t.y;if((r||o)&&(i=`translate3d(${r}px, ${o}px, 0) `),(t.x!==1||t.y!==1)&&(i+=`scale(${1/t.x}, ${1/t.y}) `),n){const{rotate:l,rotateX:u,rotateY:d}=n;l&&(i+=`rotate(${l}deg) `),u&&(i+=`rotateX(${u}deg) `),d&&(i+=`rotateY(${d}deg) `)}const s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(i+=`scale(${s}, ${c})`),i||"none"}const Rp=(e,t)=>e.depth-t.depth;class Mp{constructor(){this.children=[],this.isDirty=!1}add(t){cr(this.children,t),this.isDirty=!0}remove(t){lr(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(Rp),this.isDirty=!1,this.children.forEach(t)}}function Ep(e,t){const n=performance.now(),i=({timestamp:r})=>{const o=r-n;o>=t&&(ye(i),e(o-t))};return L.read(i,!0),()=>ye(i)}function Ip(e){window.MotionDebug&&window.MotionDebug.record(e)}function zp(e){return e instanceof SVGElement&&e.tagName!=="svg"}function Lp(e,t,n){const i=Z(e)?e:ct(e);return i.start(ar("",i,t,n)),i.animation}const Cs=["","X","Y","Z"],Dp={visibility:"hidden"},ks=1e3;let Op=0;const Ue={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0};function Ga({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:i,resetTransform:r}){return class{constructor(s={},c=t==null?void 0:t()){this.id=Op++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Ue.totalNodes=Ue.resolvedTargetDeltas=Ue.recalculatedProjection=0,this.nodes.forEach(Fp),this.nodes.forEach(Gp),this.nodes.forEach(Hp),this.nodes.forEach(Up),Ip(Ue)},this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=s,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new Mp)}addEventListener(s,c){return this.eventHandlers.has(s)||this.eventHandlers.set(s,new ur),this.eventHandlers.get(s).add(c)}notifyListeners(s,...c){const l=this.eventHandlers.get(s);l&&l.notify(...c)}hasListeners(s){return this.eventHandlers.has(s)}mount(s,c=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=zp(s),this.instance=s;const{layoutId:l,layout:u,visualElement:d}=this.options;if(d&&!d.current&&d.mount(s),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),c&&(u||l)&&(this.isLayoutDirty=!0),e){let h;const p=()=>this.root.updateBlockedByResize=!1;e(s,()=>{this.root.updateBlockedByResize=!0,h&&h(),h=Ep(p,250),rn.hasAnimatedSinceResize&&(rn.hasAnimatedSinceResize=!1,this.nodes.forEach(As))})}l&&this.root.registerSharedNode(l,this),this.options.animate!==!1&&d&&(l||u)&&this.addEventListener("didUpdate",({delta:h,hasLayoutChanged:p,hasRelativeTargetChanged:f,layout:m})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const g=this.options.transition||d.getDefaultTransition()||Zp,{onLayoutAnimationStart:x,onLayoutAnimationComplete:w}=d.getProps(),b=!this.targetLayout||!Wa(this.targetLayout,m)||f,y=!p&&f;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||y||p&&(b||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(h,y);const j={...or(g,"layout"),onPlay:x,onComplete:w};(d.shouldReduceMotion||this.options.layoutRoot)&&(j.delay=0,j.type=!1),this.startAnimation(j)}else p||As(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=m})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const s=this.getStack();s&&s.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,ye(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(qp),this.animationId++)}getTransformTemplate(){const{visualElement:s}=this.options;return s&&s.getProps().transformTemplate}willUpdate(s=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let d=0;d<this.path.length;d++){const h=this.path[d];h.shouldResetTransform=!0,h.updateScroll("snapshot"),h.options.layoutRoot&&h.willUpdate(!1)}const{layoutId:c,layout:l}=this.options;if(c===void 0&&!l)return;const u=this.getTransformTemplate();this.prevTransformTemplateValue=u?u(this.latestValues,""):void 0,this.updateSnapshot(),s&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Ts);return}this.isUpdating||this.nodes.forEach(_p),this.isUpdating=!1,this.nodes.forEach(Wp),this.nodes.forEach(Bp),this.nodes.forEach(Np),this.clearAllSnapshots();const c=performance.now();q.delta=Ee(0,1e3/60,c-q.timestamp),q.timestamp=c,q.isProcessing=!0,Un.update.process(q),Un.preRender.process(q),Un.render.process(q),q.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,queueMicrotask(()=>this.update()))}clearAllSnapshots(){this.nodes.forEach($p),this.sharedNodes.forEach(Yp)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,L.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){L.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();const s=this.layout;this.layout=this.measure(!1),this.layoutCorrected=N(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,s?s.layoutBox:void 0)}updateScroll(s="measure"){let c=!!(this.options.layoutScroll&&this.instance);this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===s&&(c=!1),c&&(this.scroll={animationId:this.root.animationId,phase:s,isRoot:i(this.instance),offset:n(this.instance)})}resetTransform(){if(!r)return;const s=this.isLayoutDirty||this.shouldResetTransform,c=this.projectionDelta&&!_a(this.projectionDelta),l=this.getTransformTemplate(),u=l?l(this.latestValues,""):void 0,d=u!==this.prevTransformTemplateValue;s&&(c||Fe(this.latestValues)||d)&&(r(this.instance,u),this.shouldResetTransform=!1,this.scheduleRender())}measure(s=!0){const c=this.measurePageBox();let l=this.removeElementScroll(c);return s&&(l=this.removeTransform(l)),Jp(l),{animationId:this.root.animationId,measuredBox:c,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:s}=this.options;if(!s)return N();const c=s.measureViewportBox(),{scroll:l}=this.root;return l&&(Se(c.x,l.offset.x),Se(c.y,l.offset.y)),c}removeElementScroll(s){const c=N();ne(c,s);for(let l=0;l<this.path.length;l++){const u=this.path[l],{scroll:d,options:h}=u;if(u!==this.root&&d&&h.layoutScroll){if(d.isRoot){ne(c,s);const{scroll:p}=this.root;p&&(Se(c.x,-p.offset.x),Se(c.y,-p.offset.y))}Se(c.x,d.offset.x),Se(c.y,d.offset.y)}}return c}applyTransform(s,c=!1){const l=N();ne(l,s);for(let u=0;u<this.path.length;u++){const d=this.path[u];!c&&d.options.layoutScroll&&d.scroll&&d!==d.root&&nt(l,{x:-d.scroll.offset.x,y:-d.scroll.offset.y}),Fe(d.latestValues)&&nt(l,d.latestValues)}return Fe(this.latestValues)&&nt(l,this.latestValues),l}removeTransform(s){const c=N();ne(c,s);for(let l=0;l<this.path.length;l++){const u=this.path[l];if(!u.instance||!Fe(u.latestValues))continue;Ri(u.latestValues)&&u.updateSnapshot();const d=N(),h=u.measurePageBox();ne(d,h),ws(c,u.latestValues,u.snapshot?u.snapshot.layoutBox:void 0,d)}return Fe(this.latestValues)&&ws(c,this.latestValues),c}setTargetDelta(s){this.targetDelta=s,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(s){this.options={...this.options,...s,crossfade:s.crossfade!==void 0?s.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==q.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(s=!1){var c;const l=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=l.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=l.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=l.isSharedProjectionDirty);const u=!!this.resumingFrom||this!==l;if(!(s||u&&this.isSharedProjectionDirty||this.isProjectionDirty||!((c=this.parent)===null||c===void 0)&&c.isProjectionDirty||this.attemptToResolveRelativeTarget))return;const{layout:h,layoutId:p}=this.options;if(!(!this.layout||!(h||p))){if(this.resolvedRelativeTargetAt=q.timestamp,!this.targetDelta&&!this.relativeTarget){const f=this.getClosestProjectingParent();f&&f.layout&&this.animationProgress!==1?(this.relativeParent=f,this.forceRelativeParentToResolveTarget(),this.relativeTarget=N(),this.relativeTargetOrigin=N(),Pt(this.relativeTargetOrigin,this.layout.layoutBox,f.layout.layoutBox),ne(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=N(),this.targetWithTransforms=N()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Qh(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):ne(this.target,this.layout.layoutBox),Oa(this.target,this.targetDelta)):ne(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const f=this.getClosestProjectingParent();f&&!!f.resumingFrom==!!this.resumingFrom&&!f.options.layoutScroll&&f.target&&this.animationProgress!==1?(this.relativeParent=f,this.forceRelativeParentToResolveTarget(),this.relativeTarget=N(),this.relativeTargetOrigin=N(),Pt(this.relativeTargetOrigin,this.target,f.target),ne(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Ue.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||Ri(this.parent.latestValues)||Da(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var s;const c=this.getLead(),l=!!this.resumingFrom||this!==c;let u=!0;if((this.isProjectionDirty||!((s=this.parent)===null||s===void 0)&&s.isProjectionDirty)&&(u=!1),l&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(u=!1),this.resolvedRelativeTargetAt===q.timestamp&&(u=!1),u)return;const{layout:d,layoutId:h}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(d||h))return;ne(this.layoutCorrected,this.layout.layoutBox);const p=this.treeScale.x,f=this.treeScale.y;cp(this.layoutCorrected,this.treeScale,this.path,l),c.layout&&!c.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(c.target=c.layout.layoutBox);const{target:m}=c;if(!m){this.projectionTransform&&(this.projectionDelta=tt(),this.projectionTransform="none",this.scheduleRender());return}this.projectionDelta||(this.projectionDelta=tt(),this.projectionDeltaWithTransform=tt());const g=this.projectionTransform;jt(this.projectionDelta,this.layoutCorrected,m,this.latestValues),this.projectionTransform=Ss(this.projectionDelta,this.treeScale),(this.projectionTransform!==g||this.treeScale.x!==p||this.treeScale.y!==f)&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",m)),Ue.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(s=!0){if(this.options.scheduleRender&&this.options.scheduleRender(),s){const c=this.getStack();c&&c.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}setAnimationOrigin(s,c=!1){const l=this.snapshot,u=l?l.latestValues:{},d={...this.latestValues},h=tt();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const p=N(),f=l?l.source:void 0,m=this.layout?this.layout.source:void 0,g=f!==m,x=this.getStack(),w=!x||x.members.length<=1,b=!!(g&&!w&&this.options.crossfade===!0&&!this.path.some(Xp));this.animationProgress=0;let y;this.mixTargetDelta=j=>{const C=j/1e3;Vs(h.x,s.x,C),Vs(h.y,s.y,C),this.setTargetDelta(h),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Pt(p,this.layout.layoutBox,this.relativeParent.layout.layoutBox),Kp(this.relativeTarget,this.relativeTargetOrigin,p,C),y&&Ap(this.relativeTarget,y)&&(this.isProjectionDirty=!1),y||(y=N()),ne(y,this.relativeTarget)),g&&(this.animationValues=d,jp(d,u,this.latestValues,C,b,w)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=C},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(s){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(ye(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=L.update(()=>{rn.hasAnimatedSinceResize=!0,this.currentAnimation=Lp(0,ks,{...s,onUpdate:c=>{this.mixTargetDelta(c),s.onUpdate&&s.onUpdate(c)},onComplete:()=>{s.onComplete&&s.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const s=this.getStack();s&&s.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(ks),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const s=this.getLead();let{targetWithTransforms:c,target:l,layout:u,latestValues:d}=s;if(!(!c||!l||!u)){if(this!==s&&this.layout&&u&&Ha(this.options.animationType,this.layout.layoutBox,u.layoutBox)){l=this.target||N();const h=Q(this.layout.layoutBox.x);l.x.min=s.target.x.min,l.x.max=l.x.min+h;const p=Q(this.layout.layoutBox.y);l.y.min=s.target.y.min,l.y.max=l.y.min+p}ne(c,l),nt(c,d),jt(this.projectionDeltaWithTransform,this.layoutCorrected,c,d)}}registerSharedNode(s,c){this.sharedNodes.has(s)||this.sharedNodes.set(s,new Vp),this.sharedNodes.get(s).add(c);const u=c.options.initialPromotionConfig;c.promote({transition:u?u.transition:void 0,preserveFollowOpacity:u&&u.shouldPreserveFollowOpacity?u.shouldPreserveFollowOpacity(c):void 0})}isLead(){const s=this.getStack();return s?s.lead===this:!0}getLead(){var s;const{layoutId:c}=this.options;return c?((s=this.getStack())===null||s===void 0?void 0:s.lead)||this:this}getPrevLead(){var s;const{layoutId:c}=this.options;return c?(s=this.getStack())===null||s===void 0?void 0:s.prevLead:void 0}getStack(){const{layoutId:s}=this.options;if(s)return this.root.sharedNodes.get(s)}promote({needsReset:s,transition:c,preserveFollowOpacity:l}={}){const u=this.getStack();u&&u.promote(this,l),s&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const s=this.getStack();return s?s.relegate(this):!1}resetRotation(){const{visualElement:s}=this.options;if(!s)return;let c=!1;const{latestValues:l}=s;if((l.rotate||l.rotateX||l.rotateY||l.rotateZ)&&(c=!0),!c)return;const u={};for(let d=0;d<Cs.length;d++){const h="rotate"+Cs[d];l[h]&&(u[h]=l[h],s.setStaticValue(h,0))}s.render();for(const d in u)s.setStaticValue(d,u[d]);s.scheduleRender()}getProjectionStyles(s){var c,l;if(!this.instance||this.isSVG)return;if(!this.isVisible)return Dp;const u={visibility:""},d=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,u.opacity="",u.pointerEvents=nn(s==null?void 0:s.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none",u;const h=this.getLead();if(!this.projectionDelta||!this.layout||!h.target){const g={};return this.options.layoutId&&(g.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,g.pointerEvents=nn(s==null?void 0:s.pointerEvents)||""),this.hasProjected&&!Fe(this.latestValues)&&(g.transform=d?d({},""):"none",this.hasProjected=!1),g}const p=h.animationValues||h.latestValues;this.applyTransformsToTarget(),u.transform=Ss(this.projectionDeltaWithTransform,this.treeScale,p),d&&(u.transform=d(p,u.transform));const{x:f,y:m}=this.projectionDelta;u.transformOrigin=`${f.origin*100}% ${m.origin*100}% 0`,h.animationValues?u.opacity=h===this?(l=(c=p.opacity)!==null&&c!==void 0?c:this.latestValues.opacity)!==null&&l!==void 0?l:1:this.preserveOpacity?this.latestValues.opacity:p.opacityExit:u.opacity=h===this?p.opacity!==void 0?p.opacity:"":p.opacityExit!==void 0?p.opacityExit:0;for(const g in dn){if(p[g]===void 0)continue;const{correct:x,applyTo:w}=dn[g],b=u.transform==="none"?p[g]:x(p[g],h);if(w){const y=w.length;for(let j=0;j<y;j++)u[w[j]]=b}else u[g]=b}return this.options.layoutId&&(u.pointerEvents=h===this?nn(s==null?void 0:s.pointerEvents)||"":"none"),u}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(s=>{var c;return(c=s.currentAnimation)===null||c===void 0?void 0:c.stop()}),this.root.nodes.forEach(Ts),this.root.sharedNodes.clear()}}}function Bp(e){e.updateLayout()}function Np(e){var t;const n=((t=e.resumeFrom)===null||t===void 0?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&n&&e.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:r}=e.layout,{animationType:o}=e.options,s=n.source!==e.layout.source;o==="size"?ie(h=>{const p=s?n.measuredBox[h]:n.layoutBox[h],f=Q(p);p.min=i[h].min,p.max=p.min+f}):Ha(o,n.layoutBox,i)&&ie(h=>{const p=s?n.measuredBox[h]:n.layoutBox[h],f=Q(i[h]);p.max=p.min+f,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[h].max=e.relativeTarget[h].min+f)});const c=tt();jt(c,i,n.layoutBox);const l=tt();s?jt(l,e.applyTransform(r,!0),n.measuredBox):jt(l,i,n.layoutBox);const u=!_a(c);let d=!1;if(!e.resumeFrom){const h=e.getClosestProjectingParent();if(h&&!h.resumeFrom){const{snapshot:p,layout:f}=h;if(p&&f){const m=N();Pt(m,n.layoutBox,p.layoutBox);const g=N();Pt(g,i,f.layoutBox),Wa(m,g)||(d=!0),h.options.layoutRoot&&(e.relativeTarget=g,e.relativeTargetOrigin=m,e.relativeParent=h)}}}e.notifyListeners("didUpdate",{layout:i,snapshot:n,delta:l,layoutDelta:c,hasLayoutChanged:u,hasRelativeTargetChanged:d})}else if(e.isLead()){const{onExitComplete:i}=e.options;i&&i()}e.options.transition=void 0}function Fp(e){Ue.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function Up(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function $p(e){e.clearSnapshot()}function Ts(e){e.clearMeasurements()}function _p(e){e.isLayoutDirty=!1}function Wp(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function As(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function Gp(e){e.resolveTargetDelta()}function Hp(e){e.calcProjection()}function qp(e){e.resetRotation()}function Yp(e){e.removeLeadSnapshot()}function Vs(e,t,n){e.translate=D(t.translate,0,n),e.scale=D(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function Rs(e,t,n,i){e.min=D(t.min,n.min,i),e.max=D(t.max,n.max,i)}function Kp(e,t,n,i){Rs(e.x,t.x,n.x,i),Rs(e.y,t.y,n.y,i)}function Xp(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const Zp={duration:.45,ease:[.4,0,.1,1]},Ms=e=>typeof navigator<"u"&&navigator.userAgent.toLowerCase().includes(e),Es=Ms("applewebkit/")&&!Ms("chrome/")?Math.round:O;function Is(e){e.min=Es(e.min),e.max=Es(e.max)}function Jp(e){Is(e.x),Is(e.y)}function Ha(e,t,n){return e==="position"||e==="preserve-aspect"&&!Ai(Ps(t),Ps(n),.2)}const Qp=Ga({attachResizeListener:(e,t)=>fe(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Jn={current:void 0},qa=Ga({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Jn.current){const e=new Qp({});e.mount(window),e.setOptions({layoutScroll:!0}),Jn.current=e}return Jn.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"}),ef={pan:{Feature:gp},drag:{Feature:mp,ProjectionNode:qa,MeasureLayout:Fa}},tf=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;function nf(e){const t=tf.exec(e);if(!t)return[,];const[,n,i]=t;return[n,i]}function Ei(e,t,n=1){const[i,r]=nf(e);if(!i)return;const o=window.getComputedStyle(t).getPropertyValue(i);if(o){const s=o.trim();return Va(s)?parseFloat(s):s}else return wi(r)?Ei(r,t,n+1):r}function rf(e,{...t},n){const i=e.current;if(!(i instanceof Element))return{target:t,transitionEnd:n};n&&(n={...n}),e.values.forEach(r=>{const o=r.get();if(!wi(o))return;const s=Ei(o,i);s&&r.set(s)});for(const r in t){const o=t[r];if(!wi(o))continue;const s=Ei(o,i);s&&(t[r]=s,n||(n={}),n[r]===void 0&&(n[r]=o))}return{target:t,transitionEnd:n}}const sf=new Set(["width","height","top","left","right","bottom","x","y","translateX","translateY"]),Ya=e=>sf.has(e),of=e=>Object.keys(e).some(Ya),zs=e=>e===Ye||e===T,Ls=(e,t)=>parseFloat(e.split(", ")[t]),Ds=(e,t)=>(n,{transform:i})=>{if(i==="none"||!i)return 0;const r=i.match(/^matrix3d\((.+)\)$/);if(r)return Ls(r[1],t);{const o=i.match(/^matrix\((.+)\)$/);return o?Ls(o[1],e):0}},af=new Set(["x","y","z"]),cf=zt.filter(e=>!af.has(e));function lf(e){const t=[];return cf.forEach(n=>{const i=e.getValue(n);i!==void 0&&(t.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),t.length&&e.render(),t}const lt={width:({x:e},{paddingLeft:t="0",paddingRight:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),height:({y:e},{paddingTop:t="0",paddingBottom:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:Ds(4,13),y:Ds(5,14)};lt.translateX=lt.x;lt.translateY=lt.y;const uf=(e,t,n)=>{const i=t.measureViewportBox(),r=t.current,o=getComputedStyle(r),{display:s}=o,c={};s==="none"&&t.setStaticValue("display",e.display||"block"),n.forEach(u=>{c[u]=lt[u](i,o)}),t.render();const l=t.measureViewportBox();return n.forEach(u=>{const d=t.getValue(u);d&&d.jump(c[u]),e[u]=lt[u](l,o)}),e},df=(e,t,n={},i={})=>{t={...t},i={...i};const r=Object.keys(t).filter(Ya);let o=[],s=!1;const c=[];if(r.forEach(l=>{const u=e.getValue(l);if(!e.hasValue(l))return;let d=n[l],h=pt(d);const p=t[l];let f;if(pn(p)){const m=p.length,g=p[0]===null?1:0;d=p[g],h=pt(d);for(let x=g;x<m&&p[x]!==null;x++)f?tr(pt(p[x])===f):f=pt(p[x])}else f=pt(p);if(h!==f)if(zs(h)&&zs(f)){const m=u.get();typeof m=="string"&&u.set(parseFloat(m)),typeof p=="string"?t[l]=parseFloat(p):Array.isArray(p)&&f===T&&(t[l]=p.map(parseFloat))}else h!=null&&h.transform&&(f!=null&&f.transform)&&(d===0||p===0)?d===0?u.set(f.transform(d)):t[l]=h.transform(p):(s||(o=lf(e),s=!0),c.push(l),i[l]=i[l]!==void 0?i[l]:t[l],u.jump(p))}),c.length){const l=c.indexOf("height")>=0?window.pageYOffset:null,u=uf(t,e,c);return o.length&&o.forEach(([d,h])=>{e.getValue(d).set(h)}),e.render(),Vn&&l!==null&&window.scrollTo({top:l}),{target:u,transitionEnd:i}}else return{target:t,transitionEnd:i}};function hf(e,t,n,i){return of(t)?df(e,t,n,i):{target:t,transitionEnd:i}}const pf=(e,t,n,i)=>{const r=rf(e,t,i);return t=r.target,i=r.transitionEnd,hf(e,t,n,i)},Ii={current:null},Ka={current:!1};function ff(){if(Ka.current=!0,!!Vn)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>Ii.current=e.matches;e.addListener(t),t()}else Ii.current=!1}function mf(e,t,n){const{willChange:i}=t;for(const r in t){const o=t[r],s=n[r];if(Z(o))e.addValue(r,o),yn(i)&&i.add(r);else if(Z(s))e.addValue(r,ct(o,{owner:e})),yn(i)&&i.remove(r);else if(s!==o)if(e.hasValue(r)){const c=e.getValue(r);!c.hasAnimated&&c.set(o)}else{const c=e.getStaticValue(r);e.addValue(r,ct(c!==void 0?c:o,{owner:e}))}}for(const r in n)t[r]===void 0&&e.removeValue(r);return t}const Os=new WeakMap,Xa=Object.keys(Vt),gf=Xa.length,Bs=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],yf=qi.length;class xf{constructor({parent:t,props:n,presenceContext:i,reducedMotionConfig:r,visualState:o},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.scheduleRender=()=>L.render(this.render,!1,!0);const{latestValues:c,renderState:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=n.initial?{...c}:{},this.renderState=l,this.parent=t,this.props=n,this.presenceContext=i,this.depth=t?t.depth+1:0,this.reducedMotionConfig=r,this.options=s,this.isControllingVariants=Mn(n),this.isVariantNode=zo(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:u,...d}=this.scrapeMotionValuesFromProps(n,{});for(const h in d){const p=d[h];c[h]!==void 0&&Z(p)&&(p.set(c[h],!1),yn(u)&&u.add(h))}}scrapeMotionValuesFromProps(t,n){return{}}mount(t){this.current=t,Os.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,i)=>this.bindToMotionValue(i,n)),Ka.current||ff(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:Ii.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Os.delete(this.current),this.projection&&this.projection.unmount(),ye(this.notifyUpdate),ye(this.render),this.valueSubscriptions.forEach(t=>t()),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const t in this.events)this.events[t].clear();for(const t in this.features)this.features[t].unmount();this.current=null}bindToMotionValue(t,n){const i=qe.has(t),r=n.on("change",s=>{this.latestValues[t]=s,this.props.onUpdate&&L.update(this.notifyUpdate,!1,!0),i&&this.projection&&(this.projection.isTransformDirty=!0)}),o=n.on("renderRequest",this.scheduleRender);this.valueSubscriptions.set(t,()=>{r(),o()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}loadFeatures({children:t,...n},i,r,o){let s,c;for(let l=0;l<gf;l++){const u=Xa[l],{isEnabled:d,Feature:h,ProjectionNode:p,MeasureLayout:f}=Vt[u];p&&(s=p),d(n)&&(!this.features[u]&&h&&(this.features[u]=new h(this)),f&&(c=f))}if((this.type==="html"||this.type==="svg")&&!this.projection&&s){this.projection=new s(this.latestValues,this.parent&&this.parent.projection);const{layoutId:l,layout:u,drag:d,dragConstraints:h,layoutScroll:p,layoutRoot:f}=n;this.projection.setOptions({layoutId:l,layout:u,alwaysMeasureLayout:!!d||h&&Qe(h),visualElement:this,scheduleRender:()=>this.scheduleRender(),animationType:typeof u=="string"?u:"both",initialPromotionConfig:o,layoutScroll:p,layoutRoot:f})}return c}updateFeatures(){for(const t in this.features){const n=this.features[t];n.isMounted?n.update():(n.mount(),n.isMounted=!0)}}triggerBuild(){this.build(this.renderState,this.latestValues,this.options,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):N()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}makeTargetAnimatable(t,n=!0){return this.makeTargetAnimatableFromInstance(t,this.props,n)}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<Bs.length;i++){const r=Bs[i];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);const o=t["on"+r];o&&(this.propEventSubscriptions[r]=this.on(r,o))}this.prevMotionValues=mf(this,this.scrapeMotionValuesFromProps(t,this.prevProps),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}getVariantContext(t=!1){if(t)return this.parent?this.parent.getVariantContext():void 0;if(!this.isControllingVariants){const i=this.parent?this.parent.getVariantContext()||{}:{};return this.props.initial!==void 0&&(i.initial=this.props.initial),i}const n={};for(let i=0;i<yf;i++){const r=qi[i],o=this.props[r];(At(o)||o===!1)&&(n[r]=o)}return n}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){n!==this.values.get(t)&&(this.removeValue(t),this.bindToMotionValue(t,n)),this.values.set(t,n),this.latestValues[t]=n.get()}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let i=this.values.get(t);return i===void 0&&n!==void 0&&(i=ct(n,{owner:this}),this.addValue(t,i)),i}readValue(t){var n;return this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:(n=this.getBaseTargetFromProps(this.props,t))!==null&&n!==void 0?n:this.readValueFromInstance(this.current,t,this.options)}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){var n;const{initial:i}=this.props,r=typeof i=="string"||typeof i=="object"?(n=er(this.props,i))===null||n===void 0?void 0:n[t]:void 0;if(i&&r!==void 0)return r;const o=this.getBaseTargetFromProps(this.props,t);return o!==void 0&&!Z(o)?o:this.initialValues[t]!==void 0&&r===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new ur),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}}class Za extends xf{sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){return t.style?t.style[n]:void 0}removeValueFromRenderState(t,{vars:n,style:i}){delete n[t],delete i[t]}makeTargetAnimatableFromInstance({transition:t,transitionEnd:n,...i},{transformValues:r},o){let s=zh(i,t||{},this);if(r&&(n&&(n=r(n)),i&&(i=r(i)),s&&(s=r(s))),o){Eh(this,i,s);const c=pf(this,i,s,n);n=c.transitionEnd,i=c.target}return{transition:t,transitionEnd:n,...i}}}function vf(e){return window.getComputedStyle(e)}class bf extends Za{constructor(){super(...arguments),this.type="html"}readValueFromInstance(t,n){if(qe.has(n)){const i=sr(n);return i&&i.default||0}else{const i=vf(t),r=(No(n)?i.getPropertyValue(n):i[n])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(t,{transformPagePoint:n}){return Ba(t,n)}build(t,n,i,r){Ki(t,n,i,r.transformTemplate)}scrapeMotionValuesFromProps(t,n){return Qi(t,n)}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;Z(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}renderInstance(t,n,i,r){Go(t,n,i,r)}}class wf extends Za{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(qe.has(n)){const i=sr(n);return i&&i.default||0}return n=Ho.has(n)?n:Gi(n),t.getAttribute(n)}measureInstanceViewportBox(){return N()}scrapeMotionValuesFromProps(t,n){return Yo(t,n)}build(t,n,i,r){Zi(t,n,i,this.isSVGTag,r.transformTemplate)}renderInstance(t,n,i,r){qo(t,n,i,r)}mount(t){this.isSVGTag=Ji(t.tagName),super.mount(t)}}const jf=(e,t)=>Yi(e)?new wf(t,{enableHardwareAcceleration:!1}):new bf(t,{enableHardwareAcceleration:!0}),Pf={layout:{ProjectionNode:qa,MeasureLayout:Fa}},Sf={...Kh,...md,...ef,...Pf},S=Pu((e,t)=>nd(e,t,Sf,jf));var Ja={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Ns=_.createContext&&_.createContext(Ja),Me=globalThis&&globalThis.__assign||function(){return Me=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Me.apply(this,arguments)},Cf=globalThis&&globalThis.__rest||function(e,t){var n={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&t.indexOf(i)<0&&(n[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,i=Object.getOwnPropertySymbols(e);r<i.length;r++)t.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(e,i[r])&&(n[i[r]]=e[i[r]]);return n};function Qa(e){return e&&e.map(function(t,n){return _.createElement(t.tag,Me({key:n},t.attr),Qa(t.child))})}function ec(e){return function(t){return _.createElement(kf,Me({attr:Me({},e.attr)},t),Qa(e.child))}}function kf(e){var t=function(n){var i=e.attr,r=e.size,o=e.title,s=Cf(e,["attr","size","title"]),c=r||n.size||"1em",l;return n.className&&(l=n.className),e.className&&(l=(l?l+" ":"")+e.className),_.createElement("svg",Me({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,i,s,{className:l,style:Me(Me({color:e.color||n.color},n.style),e.style),height:c,width:c,xmlns:"http://www.w3.org/2000/svg"}),o&&_.createElement("title",null,o),e.children)};return Ns!==void 0?_.createElement(Ns.Consumer,null,function(n){return t(n)}):t(Ja)}function Tf(e){return ec({tag:"svg",attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"line",attr:{x1:"3",y1:"12",x2:"21",y2:"12"}},{tag:"line",attr:{x1:"3",y1:"6",x2:"21",y2:"6"}},{tag:"line",attr:{x1:"3",y1:"18",x2:"21",y2:"18"}}]})(e)}function Af(e){return ec({tag:"svg",attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"line",attr:{x1:"18",y1:"6",x2:"6",y2:"18"}},{tag:"line",attr:{x1:"6",y1:"6",x2:"18",y2:"18"}}]})(e)}const Vf=P.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  z-index: 1000;
  padding: 1.2rem 0;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  &.scrolled {
    padding: 0.8rem 0;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.1);
  }
`,Rf=P.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,Mf=P(Te)`
  font-size: 1.9rem;
  font-weight: 800;
  color: var(--primary-dark);
  display: flex;
  align-items: center;
  letter-spacing: -0.03em;
  overflow: hidden;
  
  img {
    max-height: 120px;
    width: auto;
    object-fit: contain;
  }

  span {
    color: var(--secondary);
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 2px;
      left: 0;
      width: 100%;
      height: 4px;
      background-color: rgba(220, 38, 38, 0.3);
      z-index: -1;
    }
  }
`,Ef=P.nav`
  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 80%;
    background: linear-gradient(135deg, var(--primary-dark), var(--primary-medium));
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
    padding: 2rem;
    transform: translateX(100%);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    z-index: 1001;
    display: flex;
    flex-direction: column;

    &.open {
      transform: translateX(0);
    }
  }
`,If=P.ul`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    margin-top: 3rem;
    width: 100%;
  }
`,mt=P.li`
  margin: 0 1rem;
  position: relative;

  @media (max-width: 768px) {
    margin: 0.5rem 0;
    width: 100%;
  }
`,gt=P(Te)`
  position: relative;
  font-weight: 600;
  color: var(--text-dark);
  padding: 0.5rem 0;
  transition: var(--transition);
  display: block;

  &.active {
    color: var(--secondary);
  }

  &:hover {
    color: var(--secondary);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 3px;
    background: linear-gradient(to right, var(--secondary), var(--accent));
    transition: var(--transition);
    border-radius: 2px;
  }

  &.active::after,
  &:hover::after {
    width: 100%;
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
    color: white;
    padding: 1rem 0;
    
    &.active,
    &:hover {
      color: var(--accent);
    }
    
    &::after {
      background: linear-gradient(to right, var(--accent), var(--secondary));
    }
  }
`,zf=P.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: var(--primary-dark);
  transition: var(--transition);
  
  &:hover {
    color: var(--secondary);
    transform: rotate(90deg);
  }

  @media (max-width: 768px) {
    display: block;
  }
`,Lf=P.button`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: white;
  transition: var(--transition);
  
  &:hover {
    color: var(--accent);
    transform: rotate(90deg);
  }
`,Df=P.div`
  display: none;
  
  @media (max-width: 768px) {
    display: ${({isOpen:e})=>e?"block":"none"};
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    z-index: 1000;
    backdrop-filter: blur(5px);
  }
`,Of=P(Te)`
  display: inline-block;
  padding: 0.8rem 1.8rem;
  background: linear-gradient(135deg, var(--secondary), #ea580c);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 5px 15px rgba(220, 38, 38, 0.3);
  font-size: 0.9rem;
  margin-left: 1rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(220, 38, 38, 0.4);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`,Bf=P(Te)`
  display: none;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, var(--accent), #2dd4bf);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
  font-size: 1rem;
  text-align: center;
  margin-top: 2rem;
  width: 100%;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`,Nf=()=>{const[e,t]=v.useState(!1),[n,i]=v.useState(!1),r=Et();v.useEffect(()=>{const c=()=>{t(window.scrollY>30)};return window.addEventListener("scroll",c),()=>window.removeEventListener("scroll",c)},[]),v.useEffect(()=>{i(!1)},[r]);const o={hidden:{opacity:0,y:-20},visible:{opacity:1,y:0,transition:{staggerChildren:.1}}},s={hidden:{opacity:0,y:-20},visible:{opacity:1,y:0}};return a.jsxs(Vf,{className:e?"scrolled":"",children:[a.jsx("div",{className:"container",children:a.jsxs(Rf,{children:[a.jsx(S.div,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{duration:.5},children:a.jsx(Mf,{to:"/",children:a.jsx("img",{src:"/logo-removebg-preview.png",alt:"Rai Enterprises Logo"})})}),a.jsxs("div",{style:{display:"flex",alignItems:"center"},children:[a.jsx(Of,{to:"/contact",children:"Get Quote"}),a.jsx(zf,{onClick:()=>i(!0),children:a.jsx(Tf,{})})]}),a.jsxs(Ef,{className:n?"open":"",children:[a.jsx(Lf,{onClick:()=>i(!1),children:a.jsx(Af,{})}),a.jsxs(S.div,{initial:"hidden",animate:"visible",variants:o,style:{flex:1},children:[a.jsxs(If,{children:[a.jsx(mt,{children:a.jsx(S.div,{variants:s,children:a.jsx(gt,{to:"/",className:r.pathname==="/"?"active":"",children:"Home"})})}),a.jsx(mt,{children:a.jsx(S.div,{variants:s,children:a.jsx(gt,{to:"/about",className:r.pathname==="/about"?"active":"",children:"About Us"})})}),a.jsx(mt,{children:a.jsx(S.div,{variants:s,children:a.jsx(gt,{to:"/products",className:r.pathname==="/products"?"active":"",children:"Products"})})}),a.jsx(mt,{children:a.jsx(S.div,{variants:s,children:a.jsx(gt,{to:"/customers",className:r.pathname==="/customers"?"active":"",children:"Customers"})})}),a.jsx(mt,{children:a.jsx(S.div,{variants:s,children:a.jsx(gt,{to:"/contact",className:r.pathname==="/contact"?"active":"",children:"Contact"})})})]}),a.jsx(Bf,{to:"/contact",children:"Get Quote"})]})]})]})}),a.jsx(Df,{isOpen:n,onClick:()=>i(!1)})]})},Ff=P.footer`
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-medium) 100%);
  color: var(--text-light);
  padding: 4rem 0 2rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top right, rgba(220, 38, 38, 0.1) 0%, transparent 30%),
                radial-gradient(circle at bottom left, rgba(16, 185, 129, 0.1) 0%, transparent 30%);
    z-index: 1;
  }
`,Uf=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
`,Wt=P.div`
  h3 {
    color: white;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    position: relative;
    padding-bottom: 0.8rem;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50px;
      height: 3px;
      background: linear-gradient(to right, var(--secondary), var(--accent));
      border-radius: 2px;
    }
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1rem;
    line-height: 1.7;
  }
`,Fs=P.ul`
  li {
    margin-bottom: 0.8rem;
  }

  a {
    color: rgba(255, 255, 255, 0.8);
    transition: var(--transition);
    display: block;
    padding: 0.3rem 0;
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: -15px;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      background: var(--secondary);
      border-radius: 50%;
      opacity: 0;
      transition: var(--transition);
    }

    &:hover {
      color: white;
      padding-left: 10px;
      
      &::before {
        opacity: 1;
        left: 0;
      }
    }
  }
`,$f=P.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
  position: relative;
  z-index: 2;
`,_f=P.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 16px;
  margin-top: 1rem;
  
  h3 {
    color: white;
    margin-bottom: 1rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 1.5rem;
  }
  
  .cta-button {
    display: inline-block;
    padding: 0.8rem 1.8rem;
    background: linear-gradient(135deg, var(--accent), #2dd4bf);
    color: white;
    border-radius: 50px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    border: none;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
    font-size: 0.9rem;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
    }
  }
`,Wf=()=>a.jsx(Ff,{children:a.jsx("div",{className:"container",children:a.jsxs(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsxs(Uf,{children:[a.jsxs(Wt,{children:[a.jsx("img",{src:"/logo-removebg-preview.png",alt:"Rai Enterprises Logo",style:{height:"160px",width:"auto",marginBottom:"1rem"}}),a.jsx("p",{children:"Premium supplier of hosiery cloth cut pieces, good cut pieces, and end pieces for automobile service centers across Uttar Pradesh."}),a.jsxs("p",{children:[a.jsx("strong",{children:"Contact:"}),a.jsx("br",{}),"D. N. Rai",a.jsx("br",{}),"Phone: 7007833433"]}),a.jsxs("p",{children:[a.jsx("strong",{children:"Another Contact:"}),a.jsx("br",{}),"Ritik Rai",a.jsx("br",{}),"Phone: 9369963096"]})]}),a.jsxs(Wt,{children:[a.jsx("h3",{children:"Quick Links"}),a.jsxs(Fs,{children:[a.jsx("li",{children:a.jsx("a",{href:"/",children:"Home"})}),a.jsx("li",{children:a.jsx("a",{href:"/about",children:"About Us"})}),a.jsx("li",{children:a.jsx("a",{href:"/products",children:"Products"})}),a.jsx("li",{children:a.jsx("a",{href:"/customers",children:"Customers"})}),a.jsx("li",{children:a.jsx("a",{href:"/contact",children:"Contact Us"})})]})]}),a.jsxs(Wt,{children:[a.jsx("h3",{children:"Our Products"}),a.jsxs(Fs,{children:[a.jsx("li",{children:a.jsx("a",{href:"/products",children:"Hosiery Cloth Cut Pieces"})}),a.jsx("li",{children:a.jsx("a",{href:"/products",children:"Good Cut Pieces"})}),a.jsx("li",{children:a.jsx("a",{href:"/products",children:"End Pieces"})}),a.jsx("li",{children:a.jsx("a",{href:"/products",children:"Custom Sizes"})}),a.jsx("li",{children:a.jsx("a",{href:"/products",children:"Bulk Orders"})})]})]}),a.jsx(Wt,{children:a.jsxs(_f,{children:[a.jsx("h3",{children:"Get In Touch"}),a.jsx("p",{children:"Ready to place a bulk order? Contact us for a customized quote."}),a.jsx("a",{href:"/contact",className:"cta-button",children:"Request Quote"})]})})]}),a.jsx($f,{children:a.jsxs("p",{children:["© ",new Date().getFullYear()," Rai Enterprises. All rights reserved."]})})]})})});var zi=new Map,Gt=new WeakMap,Us=0,Gf=void 0;function Hf(e){return e?(Gt.has(e)||(Us+=1,Gt.set(e,Us.toString())),Gt.get(e)):"0"}function qf(e){return Object.keys(e).sort().filter(t=>e[t]!==void 0).map(t=>`${t}_${t==="root"?Hf(e.root):e[t]}`).toString()}function Yf(e){const t=qf(e);let n=zi.get(t);if(!n){const i=new Map;let r;const o=new IntersectionObserver(s=>{s.forEach(c=>{var l;const u=c.isIntersecting&&r.some(d=>c.intersectionRatio>=d);e.trackVisibility&&typeof c.isVisible>"u"&&(c.isVisible=u),(l=i.get(c.target))==null||l.forEach(d=>{d(u,c)})})},e);r=o.thresholds||(Array.isArray(e.threshold)?e.threshold:[e.threshold||0]),n={id:t,observer:o,elements:i},zi.set(t,n)}return n}function Kf(e,t,n={},i=Gf){if(typeof window.IntersectionObserver>"u"&&i!==void 0){const l=e.getBoundingClientRect();return t(i,{isIntersecting:i,target:e,intersectionRatio:typeof n.threshold=="number"?n.threshold:0,time:0,boundingClientRect:l,intersectionRect:l,rootBounds:l}),()=>{}}const{id:r,observer:o,elements:s}=Yf(n),c=s.get(e)||[];return s.has(e)||s.set(e,c),c.push(t),o.observe(e),function(){c.splice(c.indexOf(t),1),c.length===0&&(s.delete(e),o.unobserve(e)),s.size===0&&(o.disconnect(),zi.delete(r))}}function Ln({threshold:e,delay:t,trackVisibility:n,rootMargin:i,root:r,triggerOnce:o,skip:s,initialInView:c,fallbackInView:l,onChange:u}={}){var d;const[h,p]=v.useState(null),f=v.useRef(u),[m,g]=v.useState({inView:!!c,entry:void 0});f.current=u,v.useEffect(()=>{if(s||!h)return;let y;return y=Kf(h,(j,C)=>{g({inView:j,entry:C}),f.current&&f.current(j,C),C.isIntersecting&&o&&y&&(y(),y=void 0)},{root:r,rootMargin:i,threshold:e,trackVisibility:n,delay:t},l),()=>{y&&y()}},[Array.isArray(e)?e.toString():e,h,r,i,o,s,n,l,t]);const x=(d=m.entry)==null?void 0:d.target,w=v.useRef(void 0);!h&&x&&!o&&!s&&w.current!==x&&(w.current=x,g({inView:!!c,entry:void 0}));const b=[p,m.inView,m.entry];return b.ref=b[0],b.inView=b[1],b.entry=b[2],b}const vn=""+new URL("IMG_9284_3-2a797675.jpg",import.meta.url).href,tc=""+new URL("unnamed-516c7ca7.png",import.meta.url).href,Xf=P.div`
  width: 100%;
  overflow: hidden;
`,Zf=P.section`
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-medium) 100%);
  color: white;
  padding: 8rem 0 5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top right, rgba(220, 38, 38, 0.15) 0%, transparent 40%),
                radial-gradient(circle at bottom left, rgba(16, 185, 129, 0.15) 0%, transparent 40%);
    z-index: 1;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23dc2626' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: 0;
  }

  @media (max-width: 768px) {
    padding: 6rem 0 3rem;
  }
`,Jf=P.div`
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`,Qf=P.div`
  h1 {
    font-size: 3.5rem;
    line-height: 1.2;
    margin-bottom: 1.5rem;
    font-weight: 800;
    
    span {
      color: var(--secondary);
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: 5px;
        left: 0;
        width: 100%;
        height: 8px;
        background-color: rgba(229, 62, 62, 0.3);
        z-index: -1;
      }
    }
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    max-width: 600px;
    opacity: 0.9;
    
    @media (max-width: 992px) {
      margin: 0 auto 2rem;
    }
  }
`,em=P.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  
  .hero-circle {
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--secondary) 0%, var(--accent) 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
    position: relative;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      width: 150%;
      height: 150%;
      background: conic-gradient(
        transparent,
        rgba(255, 255, 255, 0.5),
        transparent 70%
      );
      animation: rotate 4s linear infinite;
    }
    
    &::after {
      content: '';
      position: absolute;
      width: 90%;
      height: 90%;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.1);
    }
    
    @media (max-width: 768px) {
      width: 250px;
      height: 250px;
    }
    
    .inner-circle {
      width: 280px;
      height: 280px;
      border-radius: 50%;
      background: var(--primary-dark);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1;
      box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.3);
      
      @media (max-width: 768px) {
        width: 220px;
        height: 220px;
      }
      
      h3 {
        font-size: 1.8rem;
        text-align: center;
        
        span {
          display: block;
          font-size: 2.5rem;
          color: var(--secondary);
          margin-top: 0.5rem;
          font-weight: 800;
        }
      }
    }
  }
  
  .floating-element {
    position: absolute;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 1.2rem;
    backdrop-filter: blur(10px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    
    &:nth-child(1) {
      top: 10%;
      left: 10%;
      animation: float 6s ease-in-out infinite;
    }
    
    &:nth-child(2) {
      bottom: 15%;
      right: 10%;
      animation: float 8s ease-in-out infinite 1s;
    }
    
    &:nth-child(3) {
      top: 20%;
      right: 15%;
      animation: float 7s ease-in-out infinite 0.5s;
    }
  }
  
  @keyframes float {
    0% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
    100% {
      transform: translateY(0px);
    }
  }
  
  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`,Qn=P(Te)`
  display: inline-block;
  padding: 1.2rem 2.8rem;
  background: linear-gradient(135deg, var(--secondary), #ea580c);
  color: white;
  border-radius: 50px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 12px 25px rgba(220, 38, 38, 0.35);
  margin: 0 0.5rem;
  position: relative;
  overflow: hidden;
  font-size: 1rem;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: 0.5s;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 35px rgba(220, 38, 38, 0.45);
    
    &::before {
      left: 100%;
    }
  }

  &.btn--accent {
    background: linear-gradient(135deg, var(--accent), #2dd4bf);
    box-shadow: 0 12px 25px rgba(16, 185, 129, 0.35);
    
    &:hover {
      box-shadow: 0 18px 35px rgba(16, 185, 129, 0.45);
    }
  }

  @media (max-width: 768px) {
    display: block;
    margin: 0.5rem auto;
    width: 80%;
    max-width: 300px;
  }
`,tm=P.section`
  padding: 6rem 0;
  position: relative;
  overflow: hidden;

  &.alt-bg {
    background-color: var(--light-gray);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%231e293b' fill-opacity='0.02' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: 0;
  }
`,ei=P.h2`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  font-size: 2.5rem;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--secondary), var(--accent));
    opacity: 0.1;
    z-index: -1;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(to right, var(--secondary), var(--accent));
    border-radius: 2px;
  }
`,nm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,ti=P(S.div)`
  background: white;
  border-radius: 20px;
  padding: 2.5rem 2rem;
  text-align: center;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 0;
    background: linear-gradient(135deg, var(--primary-medium), var(--primary-dark));
    transition: height 0.4s ease;
    z-index: -1;
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: -1;
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.15);
    
    &::before {
      height: 100%;
    }
    
    &::after {
      opacity: 0.1;
    }
    
    h3, p {
      color: white;
    }
  }

  .icon-wrapper {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    background: linear-gradient(135deg, var(--primary-light), var(--primary-medium));
    color: white;
    font-size: 2.5rem;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    
    &:hover {
      transform: scale(1.1) rotate(10deg);
    }
  }

  h3 {
    color: var(--primary-medium);
    margin: 1.5rem 0 1rem;
    transition: color 0.3s ease;
    font-size: 1.5rem;
  }

  p {
    color: var(--dark-gray);
    transition: color 0.3s ease;
    line-height: 1.7;
  }
`,im=P.section`
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-medium) 100%);
  color: white;
  padding: 5rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, rgba(220, 38, 38, 0.15) 0%, transparent 70%),
                url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: 1;
  }
`,rm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  position: relative;
  z-index: 2;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`,Ht=P.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  }

  h3 {
    font-size: 3.5rem;
    margin-bottom: 0.5rem;
    color: var(--secondary);
    font-weight: 800;
    background: linear-gradient(to right, var(--secondary), #ea580c);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    font-size: 1.1rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-weight: 600;
    opacity: 0.9;
  }
`,sm=P.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, var(--accent) 0%, var(--primary-medium) 100%);
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.1) 0%, transparent 40%),
                radial-gradient(circle at bottom right, rgba(0, 0, 0, 0.1) 0%, transparent 40%);
    z-index: 1;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: 0;
  }
`,om=P.div`
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 0 auto;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  backdrop-filter: blur(10px);
  
  h2 {
    font-size: 2.8rem;
    margin-bottom: 1.5rem;
    
    @media (max-width: 768px) {
      font-size: 2.2rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }
`,am=P.section`
  padding: 6rem 0;
  background: linear-gradient(to bottom, white 0%, var(--light-gray) 100%);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%231e293b' fill-opacity='0.02' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: 0;
  }
`,cm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`,ni=P.div`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%231e293b' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
    z-index: 0;
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.15);
  }

  .product-image {
    height: 220px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 1;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
  }

  &:hover .product-image img {
    transform: scale(1.05);
  }

  .product-info {
    padding: 1.8rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 1;

    h3 {
      color: var(--primary-medium);
      margin-bottom: 1rem;
      font-size: 1.4rem;
    }

    p {
      color: var(--dark-gray);
      margin-bottom: 1.5rem;
      flex-grow: 1;
      line-height: 1.6;
    }

    .btn {
      align-self: flex-start;
      margin-top: auto;
      padding: 0.8rem 1.8rem;
      font-size: 0.9rem;
    }
  }
`,lm=()=>{const[e,t]=Ln({triggerOnce:!0,threshold:.1}),n={hidden:{opacity:0,y:30},visible:{opacity:1,y:0}};return a.jsxs(Xf,{children:[a.jsx(Zf,{children:a.jsx("div",{className:"container",children:a.jsxs(Jf,{children:[a.jsxs(Qf,{children:[a.jsxs(S.h1,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6},children:["Premium ",a.jsx("span",{children:"Hosiery Cloth"})," Solutions for ",a.jsx("span",{children:"Automotive"})," Industry"]}),a.jsx(S.p,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6,delay:.2},children:"Supplying high-quality hosiery cloth cut pieces, good cut pieces, and end pieces to automobile service centers across Pratapgarh, Lucknow, and Amethi"}),a.jsxs(S.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6,delay:.4},children:[a.jsx(Qn,{to:"/products",children:"Our Products"}),a.jsx(Qn,{to:"/contact",className:"btn--accent",children:"Get Quote"})]})]}),a.jsxs(em,{children:[a.jsx(S.div,{initial:{opacity:0,scale:.8},animate:{opacity:1,scale:1},transition:{duration:.6,delay:.3},className:"hero-circle",children:a.jsx("div",{className:"inner-circle",children:a.jsxs("h3",{children:["Trusted by",a.jsx("span",{children:"200+ Clients"})]})})}),a.jsx(S.div,{className:"floating-element",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5,delay:.7},children:a.jsx("strong",{children:"Bulk Supply"})}),a.jsx(S.div,{className:"floating-element",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5,delay:.9},children:a.jsx("strong",{children:"Premium Quality"})}),a.jsx(S.div,{className:"floating-element",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5,delay:1.1},children:a.jsx("strong",{children:"Regional Experts"})})]})]})})}),a.jsx(tm,{children:a.jsxs("div",{className:"container",children:[a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:a.jsx(ei,{children:"Why Choose Rai Enterprises"})}),a.jsxs(nm,{children:[a.jsxs(ti,{ref:e,initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5},children:[a.jsx("div",{className:"icon-wrapper",children:a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})})}),a.jsx("h3",{children:"Premium Quality"}),a.jsx("p",{children:"Our hosiery cloth products are manufactured to the highest standards, ensuring durability and superior absorbency for automotive cleaning applications."})]}),a.jsxs(ti,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.1},children:[a.jsx("div",{className:"icon-wrapper",children:a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("rect",{x:"1",y:"3",width:"15",height:"13"}),a.jsx("polygon",{points:"16 8 20 8 23 11 23 16 16 16 16 8"}),a.jsx("circle",{cx:"5.5",cy:"18.5",r:"2.5"}),a.jsx("circle",{cx:"18.5",cy:"18.5",r:"2.5"})]})}),a.jsx("h3",{children:"Bulk Supply"}),a.jsx("p",{children:"We specialize in bulk orders, providing consistent supply to meet the demands of large automobile service centers."})]}),a.jsxs(ti,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.2},children:[a.jsx("div",{className:"icon-wrapper",children:a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})})}),a.jsx("h3",{children:"Regional Expertise"}),a.jsx("p",{children:"With deep roots in Uttar Pradesh, we understand the specific needs of automotive service centers in Pratapgarh, Lucknow, and Amethi."})]})]})]})}),a.jsx(am,{children:a.jsxs("div",{className:"container",children:[a.jsxs(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsx(ei,{children:"Our Premium Products"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem",color:"var(--dark-gray)",fontSize:"1.1rem"},children:"Discover our range of high-quality hosiery cloth products designed for the automotive industry"})]}),a.jsxs(cm,{children:[a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:a.jsxs(ni,{children:[a.jsx("div",{className:"product-image",children:a.jsx("img",{src:vn,alt:"Hosiery Cloth Cut Pieces"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("h3",{children:"Hosiery Cloth Cut Pieces"}),a.jsx("p",{children:"Precision-cut hosiery cloth pieces designed for efficient vehicle cleaning."}),a.jsx(Te,{to:"/products",className:"btn btn--accent",children:"Learn More"})]})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:a.jsxs(ni,{children:[a.jsx("div",{className:"product-image",children:a.jsx("img",{src:vn,alt:"Good Cut Pieces"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("h3",{children:"Good Cut Pieces"}),a.jsx("p",{children:"Premium quality cut pieces with minimal imperfections for high-volume applications."}),a.jsx(Te,{to:"/products",className:"btn btn--accent",children:"Learn More"})]})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},children:a.jsxs(ni,{children:[a.jsx("div",{className:"product-image",children:a.jsx("img",{src:tc,alt:"End Pieces"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("h3",{children:"End Pieces"}),a.jsx("p",{children:"Versatile end pieces perfect for detailed cleaning tasks in tight spaces."}),a.jsx(Te,{to:"/products",className:"btn btn--accent",children:"Learn More"})]})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.3},style:{gridColumn:"1 / -1"},children:a.jsx("div",{style:{textAlign:"center",padding:"1rem",backgroundColor:"#dc2626",borderRadius:"8px",fontWeight:"bold",color:"white",boxShadow:"0 4px 15px rgba(220, 38, 38, 0.3)"},children:"⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products"})})]})]})}),a.jsx(im,{children:a.jsx("div",{className:"container",children:a.jsxs(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsx(ei,{children:"Our Impact"}),a.jsxs(rm,{children:[a.jsxs(Ht,{children:[a.jsx(S.h3,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.3},children:"15+"}),a.jsx("p",{children:"Years Experience"})]}),a.jsxs(Ht,{children:[a.jsx(S.h3,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.3,delay:.1},children:"200+"}),a.jsx("p",{children:"Happy Clients"})]}),a.jsxs(Ht,{children:[a.jsx(S.h3,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.3,delay:.2},children:"50K+"}),a.jsx("p",{children:"Units Sold"})]}),a.jsxs(Ht,{children:[a.jsx(S.h3,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.3,delay:.3},children:"98%"}),a.jsx("p",{children:"Client Retention"})]})]})]})})}),a.jsx(sm,{children:a.jsx("div",{className:"container",children:a.jsxs(om,{children:[a.jsx(S.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:"Ready to Transform Your Cleaning Process?"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},children:"Join hundreds of satisfied automotive service centers across Uttar Pradesh"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.3},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 1rem",backgroundColor:"#dc2626",padding:"1.5rem",borderRadius:"8px",fontWeight:"bold",fontSize:"1.2rem",color:"white",boxShadow:"0 4px 15px rgba(220, 38, 38, 0.3)"},children:"⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products"}),a.jsxs(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.4},style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"1rem"},children:[a.jsx(Qn,{to:"/contact",className:"btn--accent",children:"Get Started Today"}),a.jsxs("div",{style:{display:"flex",gap:"1rem",marginTop:"1rem"},children:[a.jsx("a",{href:"tel:7007833433",className:"btn btn--secondary",children:"Call D. N. Rai: 7007833433"}),a.jsx("a",{href:"tel:9369963096",className:"btn btn--secondary",children:"Call Ritik Rai: 9369963096"})]})]})]})})})]})},um=""+new URL("Gemini_Generated_Image_6uo95u6uo95u6uo9-0e9507cf.png",import.meta.url).href,dm=""+new URL("Gemini_Generated_Image_dgjtwxdgjtwxdgjt-9a47ac5b.png",import.meta.url).href,hm=P.div`
  padding-top: 6rem;
`,ii=P.section`
  padding: 5rem 0;

  &.alt-bg {
    background-color: var(--light-gray);
  }
`,ri=P.h2`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: var(--secondary);
  }
`,$s=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  align-items: center;
`,_s=P.div`
  h3 {
    color: var(--primary-medium);
    margin-bottom: 1.5rem;
  }

  p {
    margin-bottom: 1.5rem;
    color: var(--dark-gray);
  }
`,Ws=P.div`
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  height: 400px;
  background-color: var(--medium-gray);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
`,pm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`,qt=P.div`
  text-align: center;
  padding: 2rem;
  border-radius: 8px;
  background: white;
  box-shadow: var(--shadow);
  transition: var(--transition);

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }

  h3 {
    color: var(--primary-medium);
    margin: 1.5rem 0 1rem;
  }

  p {
    color: var(--dark-gray);
  }
`,fm=()=>{const[e,t]=Ln({triggerOnce:!0,threshold:.1}),n={hidden:{opacity:0,y:20},visible:{opacity:1,y:0}};return a.jsxs(hm,{children:[a.jsx(ii,{children:a.jsxs("div",{className:"container",children:[a.jsx(ri,{children:"Our Story"}),a.jsxs($s,{children:[a.jsx(_s,{children:a.jsxs(S.div,{initial:{opacity:0,x:-20},whileInView:{opacity:1,x:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsx("h3",{children:"Established in 1998"}),a.jsx("p",{children:"Rai Enterprises was founded with a vision to provide high-quality hosiery cloth products specifically designed for the automotive industry. Starting as a small family business in Pratapgarh, we've grown to become a trusted supplier across Uttar Pradesh."}),a.jsx("p",{children:"Over the past 27 years, we've built strong relationships with automobile service centers in Pratapgarh, Lucknow, and Amethi, becoming their go-to partner for cleaning solutions."}),a.jsx("p",{children:"Our commitment to quality, reliability, and customer satisfaction has driven our growth and earned us a reputation for excellence in the B2B hosiery cloth market."})]})}),a.jsx(Ws,{children:a.jsx("img",{src:um,alt:"Company Founder",style:{width:"100%",height:"100%",objectFit:"cover"}})})]})]})}),a.jsx(ii,{className:"alt-bg",children:a.jsxs("div",{className:"container",children:[a.jsx(ri,{children:"Mission & Vision"}),a.jsxs($s,{children:[a.jsx(Ws,{children:a.jsx("img",{src:dm,alt:"Mission and Vision",style:{width:"100%",height:"100%",objectFit:"cover"}})}),a.jsx(_s,{children:a.jsxs(S.div,{initial:{opacity:0,x:20},whileInView:{opacity:1,x:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsx("h3",{children:"Our Mission"}),a.jsx("p",{children:"To provide premium quality hosiery cloth cut pieces, good cut pieces, and end pieces that meet the specific cleaning needs of automobile service centers, helping them maintain spotless vehicles and satisfied customers."}),a.jsx("h3",{style:{marginTop:"2rem"},children:"Our Vision"}),a.jsx("p",{children:"To be the leading supplier of specialized hosiery cloth products in Uttar Pradesh, expanding our reach while maintaining the personal relationships and quality standards that define our brand."})]})})]})]})}),a.jsx(ii,{children:a.jsxs("div",{className:"container",children:[a.jsx(ri,{children:"Core Values"}),a.jsxs(pm,{children:[a.jsx(S.div,{ref:e,initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5},children:a.jsxs(qt,{children:[a.jsx("h3",{children:"Quality First"}),a.jsx("p",{children:"We never compromise on the quality of our products, ensuring every piece meets our high standards."})]})}),a.jsx(S.div,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.1},children:a.jsxs(qt,{children:[a.jsx("h3",{children:"Customer Trust"}),a.jsx("p",{children:"Building long-term relationships based on reliability, transparency, and exceptional service."})]})}),a.jsx(S.div,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.2},children:a.jsxs(qt,{children:[a.jsx("h3",{children:"Regional Focus"}),a.jsx("p",{children:"Deep understanding of local market needs and commitment to serving our community."})]})}),a.jsx(S.div,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.3},children:a.jsxs(qt,{children:[a.jsx("h3",{children:"Innovation"}),a.jsx("p",{children:"Continuously improving our products and processes to better serve our customers."})]})})]}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.4},style:{marginTop:"3rem",padding:"1.5rem",backgroundColor:"#dc2626",borderRadius:"8px",fontWeight:"bold",color:"white",textAlign:"center",boxShadow:"0 4px 15px rgba(220, 38, 38, 0.3)"},children:"⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products"})]})})]})},mm=P.div`
  padding-top: 6rem;
`,gm=P.section`
  padding: 5rem 0;

  &.alt-bg {
    background-color: var(--light-gray);
  }
`,si=P.h2`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: var(--secondary);
  }
`,ym=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`,oi=P.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-hover);
  }

  .product-image {
    height: 250px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
  }

  &:hover .product-image img {
    transform: scale(1.05);
  }

  .product-info {
    padding: 1.5rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;

    h3 {
      color: var(--primary-medium);
      margin-bottom: 1rem;
    }

    p {
      color: var(--dark-gray);
      margin-bottom: 1rem;
      flex-grow: 1;
    }

    ul {
      padding-left: 1.2rem;
      margin-bottom: 1.5rem;

      li {
        margin-bottom: 0.5rem;
        list-style-type: disc;
        color: var(--dark-gray);
      }
    }
  }
`,xm=P.section`
  padding: 5rem 0;
  background: linear-gradient(to right, var(--primary-dark), var(--primary-medium));
  color: white;
`,vm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`,ai=P.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: var(--transition);

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
  }

  h3 {
    margin: 1.5rem 0 1rem;
  }

  p {
    opacity: 0.9;
  }
`,bm=P.section`
  padding: 5rem 0;
`,wm=P.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 60px;
    left: 10%;
    width: 80%;
    height: 3px;
    background: linear-gradient(to right, var(--secondary), var(--accent));
    z-index: 1;

    @media (max-width: 768px) {
      display: none;
    }
  }
`,Yt=P.div`
  flex: 1;
  min-width: 250px;
  text-align: center;
  position: relative;
  z-index: 2;

  .step-number {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--secondary), var(--accent));
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    font-weight: bold;
    margin: 0 auto 1.5rem;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    transition: var(--transition);
  }

  &:hover .step-number {
    transform: scale(1.1) rotate(5deg);
  }

  h3 {
    margin-bottom: 1rem;
    color: var(--primary-medium);
  }

  p {
    color: var(--dark-gray);
  }
`,jm=P.section`
  padding: 5rem 0;
  background: linear-gradient(135deg, var(--primary-dark), var(--primary-medium));
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, rgba(220, 38, 38, 0.1) 0%, transparent 70%);
    z-index: 1;
  }
`,Pm=P.div`
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 0 auto;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }
`,Sm=P.a`
  display: inline-block;
  padding: 1rem 2.5rem;
  background: linear-gradient(135deg, var(--accent), #2dd4bf);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3);
  font-size: 1rem;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(16, 185, 129, 0.4);
  }
`,Cm=()=>{const[e,t]=Ln({triggerOnce:!0,threshold:.1}),n={hidden:{opacity:0,y:20},visible:{opacity:1,y:0}};return a.jsxs(mm,{children:[a.jsx(gm,{children:a.jsxs("div",{className:"container",children:[a.jsx(si,{children:"Our Products"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem",color:"var(--dark-gray)"},children:"We specialize in high-quality hosiery cloth products specifically designed for the automotive cleaning industry. Our products are trusted by automobile service centers across Uttar Pradesh."}),a.jsxs(ym,{children:[a.jsx(S.div,{ref:e,initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5},children:a.jsxs(oi,{children:[a.jsx("div",{className:"product-image",children:a.jsx("img",{src:vn,alt:"Hosiery Cloth Cut Pieces"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("h3",{children:"Hosiery Cloth Cut Pieces"}),a.jsx("p",{children:"Precision-cut hosiery cloth pieces designed for efficient vehicle cleaning. Available in various sizes to meet specific requirements."}),a.jsxs("ul",{children:[a.jsx("li",{children:"High absorbency cotton material"}),a.jsx("li",{children:"Durable construction"}),a.jsx("li",{children:"Available in multiple sizes"}),a.jsx("li",{children:"Bulk packaging options"})]}),a.jsx("div",{style:{marginTop:"1rem",padding:"0.8rem",backgroundColor:"#fef2f2",border:"1px solid #fecaca",borderRadius:"4px",color:"#dc2626",fontWeight:"bold",fontSize:"0.9rem"},children:"⚠️ Minimum order: 50kg"})]})]})}),a.jsx(S.div,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.1},children:a.jsxs(oi,{children:[a.jsx("div",{className:"product-image",children:a.jsx("img",{src:tc,alt:"Good Cut Pieces"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("h3",{children:"Good Cut Pieces"}),a.jsx("p",{children:"Premium quality cut pieces with minimal imperfections, offering excellent value for high-volume automotive cleaning applications."}),a.jsxs("ul",{children:[a.jsx("li",{children:"Consistent quality standards"}),a.jsx("li",{children:"Cost-effective solution"}),a.jsx("li",{children:"Ideal for heavy-duty cleaning"}),a.jsx("li",{children:"Customizable dimensions"})]}),a.jsx("div",{style:{marginTop:"1rem",padding:"0.8rem",backgroundColor:"#fef2f2",border:"1px solid #fecaca",borderRadius:"4px",color:"#dc2626",fontWeight:"bold",fontSize:"0.9rem"},children:"⚠️ Minimum order: 50kg"})]})]})}),a.jsx(S.div,{initial:"hidden",animate:t?"visible":"hidden",variants:n,transition:{duration:.5,delay:.2},children:a.jsxs(oi,{children:[a.jsx("div",{className:"product-image",children:a.jsx("img",{src:vn,alt:"End Pieces"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("h3",{children:"End Pieces"}),a.jsx("p",{children:"Versatile end pieces perfect for detailed cleaning tasks. Excellent for reaching tight spaces in engines and interiors."}),a.jsxs("ul",{children:[a.jsx("li",{children:"Multi-purpose cleaning solution"}),a.jsx("li",{children:"Soft yet durable material"}),a.jsx("li",{children:"Economical option"}),a.jsx("li",{children:"Environmentally conscious"})]}),a.jsx("div",{style:{marginTop:"1rem",padding:"0.8rem",backgroundColor:"#fef2f2",border:"1px solid #fecaca",borderRadius:"4px",color:"#dc2626",fontWeight:"bold",fontSize:"0.9rem"},children:"⚠️ Minimum order: 50kg"})]})]})})]})]})}),a.jsx(xm,{children:a.jsxs("div",{className:"container",children:[a.jsx(si,{children:"Quality Assurance"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem"},children:"Our commitment to quality ensures that every product meets the highest standards for automotive cleaning applications."}),a.jsxs(vm,{children:[a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:a.jsxs(ai,{children:[a.jsx("h3",{children:"Material Selection"}),a.jsx("p",{children:"We source only premium cotton hosiery materials known for their absorbency and durability in automotive cleaning applications."})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:a.jsxs(ai,{children:[a.jsx("h3",{children:"Manufacturing Process"}),a.jsx("p",{children:"Our precision cutting process ensures consistent sizing and quality, with rigorous inspection at every stage of production."})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},children:a.jsxs(ai,{children:[a.jsx("h3",{children:"Final Inspection"}),a.jsx("p",{children:"Each batch undergoes thorough quality checks before packaging to ensure our customers receive only the best products."})]})})]})]})}),a.jsx(bm,{children:a.jsxs("div",{className:"container",children:[a.jsx(si,{children:"Our Process"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem",color:"var(--dark-gray)"},children:"From raw materials to finished products, we maintain strict quality control throughout our manufacturing process."}),a.jsxs(wm,{children:[a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:a.jsxs(Yt,{children:[a.jsx("div",{className:"step-number",children:"1"}),a.jsx("h3",{children:"Material Sourcing"}),a.jsx("p",{children:"Procurement of premium cotton hosiery materials from trusted suppliers"})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:a.jsxs(Yt,{children:[a.jsx("div",{className:"step-number",children:"2"}),a.jsx("h3",{children:"Cutting Process"}),a.jsx("p",{children:"Precision cutting using automated machinery for consistent sizing"})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},children:a.jsxs(Yt,{children:[a.jsx("div",{className:"step-number",children:"3"}),a.jsx("h3",{children:"Quality Check"}),a.jsx("p",{children:"Rigorous inspection of each piece for defects and consistency"})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.3},children:a.jsxs(Yt,{children:[a.jsx("div",{className:"step-number",children:"4"}),a.jsx("h3",{children:"Packaging & Delivery"}),a.jsx("p",{children:"Secure packaging and timely delivery to our valued customers"})]})})]})]})}),a.jsx(jm,{children:a.jsx("div",{className:"container",children:a.jsxs(Pm,{children:[a.jsx(S.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:"Ready to Place an Order?"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:"Contact us today to discuss your bulk order requirements and get a customized quote."}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 1rem",backgroundColor:"#dc2626",padding:"1.5rem",borderRadius:"8px",fontWeight:"bold",fontSize:"1.2rem",color:"white",boxShadow:"0 4px 15px rgba(220, 38, 38, 0.3)"},children:"⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products"}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},children:a.jsx(Sm,{href:"/contact",children:"Request a Quote"})})]})})})]})},km=P.div`
  padding-top: 6rem;
`,Tm=P.section`
  padding: 5rem 0;

  &.alt-bg {
    background-color: var(--light-gray);
  }
`,Kt=P.h2`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: var(--secondary);
  }
`,Am=P.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3rem;
  
  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`,B=P.div`
  padding: 1rem 0;
  border-bottom: 1px solid var(--light-gray);
  
  &:last-child {
    border-bottom: none;
  }
  
  h4 {
    color: var(--primary-medium);
    margin-bottom: 0.3rem;
  }
  
  p {
    color: var(--dark-gray);
    margin: 0;
  }
`,Vm=P.section`
  padding: 5rem 0;
  background: linear-gradient(to right, var(--primary-dark), var(--primary-medium));
  color: white;
`,Rm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`,Xt=P.div`
  text-align: center;
  padding: 2rem;

  h3 {
    margin: 1.5rem 0 1rem;
  }

  p {
    opacity: 0.9;
  }
`,Mm=P.section`
  padding: 5rem 0;
`,Em=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  align-items: center;
  margin-top: 3rem;
`,Im=P.div`
  h3 {
    color: var(--primary-medium);
    margin-bottom: 1.5rem;
  }

  p {
    margin-bottom: 1.5rem;
    color: var(--dark-gray);
  }

  ul {
    padding-left: 1.2rem;
    margin-bottom: 1.5rem;

    li {
      margin-bottom: 0.5rem;
      list-style-type: disc;
      color: var(--dark-gray);
    }
  }
`,zm=P.div`
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  height: 400px;
  background-color: var(--medium-gray);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
`,Lm=P.section`
  padding: 5rem 0;
  background-color: var(--light-gray);
  text-align: center;
`,Dm=()=>(Ln({triggerOnce:!0,threshold:.1}),a.jsxs(km,{children:[a.jsx(Tm,{className:"alt-bg",children:a.jsxs("div",{className:"container",children:[a.jsx(Kt,{children:"Trusted By Leading Businesses"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem",color:"var(--dark-gray)"},children:"We're proud to serve a diverse range of automobile service centers across Uttar Pradesh."}),a.jsxs(Am,{children:[a.jsxs(B,{children:[a.jsx("h4",{children:"Chandan Auto Sales"}),a.jsx("p",{children:"Badlapur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Yash Auto"}),a.jsx("p",{children:"Dhakwa"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Anupam TVS"}),a.jsx("p",{children:"Dhakwa"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Ratandeep Hero"}),a.jsx("p",{children:"Sultanpur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"SV Auto"}),a.jsx("p",{children:"Raniganj"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Vijay Auto"}),a.jsx("p",{children:"Dhakwa"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Prasad Auto Sales"}),a.jsx("p",{children:"Katra Gulab Singh"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Jagat Moters"}),a.jsx("p",{children:"Dhakwa"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Himanshu Automobiles"}),a.jsx("p",{children:"Kunda"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Ahamed Auto"}),a.jsx("p",{children:"Delhupur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Sekhar Auto Sales"}),a.jsx("p",{children:"Amethi"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Garg Auto Sales"}),a.jsx("p",{children:"Amethi"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Anand Automobiles"}),a.jsx("p",{children:"Lalganj"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"GS Pride Honda"}),a.jsx("p",{children:"Jogapur, Pratapgarh"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Janta Hero"}),a.jsx("p",{children:"Pratapgarh"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Gandhi Auto Sales"}),a.jsx("p",{children:"Pratapgarh"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Goenka Honda"}),a.jsx("p",{children:"Jaunpur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Agro Hero"}),a.jsx("p",{children:"Sultanpur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Cutcutta TVS"}),a.jsx("p",{children:"Sultanpur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Ratandeep Auto Hero"}),a.jsx("p",{children:"Sultanpur"})]}),a.jsxs(B,{children:[a.jsx("h4",{children:"Harsh TVS"}),a.jsx("p",{children:"Pratapgarh"})]})]})]})}),a.jsx(Vm,{children:a.jsxs("div",{className:"container",children:[a.jsx(Kt,{children:"Benefits of Partnership"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem"},children:"Partnering with Rai Enterprises offers numerous advantages for your automotive service business."}),a.jsxs(Rm,{children:[a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},children:a.jsxs(Xt,{children:[a.jsx("h3",{children:"Consistent Supply"}),a.jsx("p",{children:"Reliable bulk delivery schedules to meet your business demands"})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:a.jsxs(Xt,{children:[a.jsx("h3",{children:"Competitive Pricing"}),a.jsx("p",{children:"Cost-effective solutions without compromising on quality"})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.2},children:a.jsxs(Xt,{children:[a.jsx("h3",{children:"Custom Solutions"}),a.jsx("p",{children:"Tailored products to match your specific cleaning requirements"})]})}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.3},children:a.jsxs(Xt,{children:[a.jsx("h3",{children:"Local Support"}),a.jsx("p",{children:"Direct access to our team for any questions or concerns"})]})})]})]})}),a.jsx(Mm,{children:a.jsxs("div",{className:"container",children:[a.jsx(Kt,{children:"Building Long-term Relationships"}),a.jsxs(Em,{children:[a.jsx(Im,{children:a.jsxs(S.div,{initial:{opacity:0,x:-20},whileInView:{opacity:1,x:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsx("h3",{children:"Our Commitment to Your Success"}),a.jsx("p",{children:"At Rai Enterprises, we believe in fostering long-term partnerships with our clients. Our approach goes beyond simple transactions to create value-added relationships that support your business growth."}),a.jsxs("ul",{children:[a.jsx("li",{children:"Regular quality audits and feedback sessions"}),a.jsx("li",{children:"Flexible ordering systems to accommodate seasonal demands"}),a.jsx("li",{children:"Priority customer support for partner businesses"}),a.jsx("li",{children:"Exclusive offers and loyalty programs for long-term clients"}),a.jsx("li",{children:"Continuous product improvement based on client feedback"})]}),a.jsx("p",{children:"Our regional expertise and deep understanding of the automotive service industry enable us to anticipate and respond to your evolving needs effectively."})]})}),a.jsx(zm,{children:a.jsx("p",{children:"Partnership Image"})})]})]})}),a.jsx(Lm,{children:a.jsxs("div",{className:"container",children:[a.jsx(Kt,{children:"Become a Valued Partner"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 2rem",color:"var(--dark-gray)"},children:"Join our network of satisfied clients and experience the difference of working with a dedicated partner."}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:a.jsx("a",{href:"/contact",className:"btn btn--accent",children:"Start Partnership"})})]})})]})),Om=P.div`
  padding-top: 6rem;
`,Bm=P.section`
  padding: 5rem 0;

  &.alt-bg {
    background-color: var(--light-gray);
  }
`,Gs=P.h2`
  text-align: center;
  margin-bottom: 3rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: var(--secondary);
  }
`,Nm=P.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-top: 3rem;
`,Fm=P.div`
  h3 {
    color: var(--primary-medium);
    margin-bottom: 1.5rem;
  }

  .contact-details {
    margin-bottom: 2rem;

    p {
      display: flex;
      align-items: flex-start;
      margin-bottom: 1rem;

      svg {
        margin-right: 1rem;
        color: var(--primary-medium);
        min-width: 20px;
      }
    }
  }

  .business-hours {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: var(--shadow);

    h4 {
      margin-bottom: 1rem;
      color: var(--primary-medium);
    }

    ul {
      li {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--medium-gray);

        &:last-child {
          border-bottom: none;
        }
      }
    }
  }
`,Um=P.div`
  height: 450px;
  background-color: var(--medium-gray);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
  margin-top: 2rem;
  overflow: hidden;
  
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`,$m=P.section`
  padding: 5rem 0;
  background: linear-gradient(to right, var(--primary-dark), var(--primary-medium));
  color: white;
  text-align: center;
`,_m=()=>a.jsxs(Om,{children:[a.jsx(Bm,{children:a.jsxs("div",{className:"container",children:[a.jsx(Gs,{children:"Get In Touch"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 3rem",color:"var(--dark-gray)"},children:"Have questions about our products or services? Interested in placing a bulk order? Reach out to us and our team will get back to you promptly."}),a.jsx(Nm,{children:a.jsx(Fm,{children:a.jsxs(S.div,{initial:{opacity:0,x:-20},whileInView:{opacity:1,x:0},viewport:{once:!0},transition:{duration:.5},children:[a.jsx("h3",{children:"Contact Information"}),a.jsxs("div",{className:"contact-details",children:[a.jsxs("p",{children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),a.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),"Pratapgarh, Uttar Pradesh, India"]}),a.jsxs("p",{children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"}),a.jsx("polyline",{points:"22,6 12,13 2,6"})]}),"info@raienterprises.com"]}),a.jsxs("p",{children:[a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),"D. N. Rai: 7007833433"]}),a.jsxs("p",{children:[a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),"Ritik Rai: 9369963096"]})]}),a.jsxs("div",{className:"business-hours",children:[a.jsx("h4",{children:"Business Hours"}),a.jsxs("ul",{children:[a.jsxs("li",{children:[a.jsx("span",{children:"Monday - Friday"}),a.jsx("span",{children:"9:00 AM - 6:00 PM"})]}),a.jsxs("li",{children:[a.jsx("span",{children:"Saturday"}),a.jsx("span",{children:"10:00 AM - 4:00 PM"})]}),a.jsxs("li",{children:[a.jsx("span",{children:"Sunday"}),a.jsx("span",{children:"Closed"})]})]})]})]})})}),a.jsx(Um,{children:a.jsx("div",{style:{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"#f0f0f0",color:"#666"},children:a.jsx("p",{children:"Google Maps Embed - Location: Pratapgarh, Uttar Pradesh, India"})})})]})}),a.jsx($m,{children:a.jsxs("div",{className:"container",children:[a.jsx(Gs,{children:"Ready to Place an Order?"}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 2rem"},children:"Contact us today to discuss your bulk order requirements and get a customized quote."}),a.jsx(S.p,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},style:{textAlign:"center",maxWidth:"700px",margin:"0 auto 1rem",backgroundColor:"#dc2626",padding:"1.5rem",borderRadius:"8px",fontWeight:"bold",fontSize:"1.2rem",color:"white",boxShadow:"0 4px 15px rgba(220, 38, 38, 0.3)"},children:"⚠️ IMPORTANT: Minimum bulk order quantity is 50kg for all products"}),a.jsx(S.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5,delay:.1},children:a.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"1rem"},children:[a.jsx("a",{href:"tel:7007833433",className:"btn btn--accent",children:"Call D. N. Rai: 7007833433"}),a.jsx("a",{href:"tel:9369963096",className:"btn btn--accent",children:"Call Ritik Rai: 9369963096"})]})})]})})]}),Wm=hu`
  :root {
    --primary-dark: #0f172a;
    --primary-medium: #1e293b;
    --primary-light: #334155;
    --secondary: #dc2626;
    --accent: #10b981;
    --light-gray: #f8fafc;
    --medium-gray: #e2e8f0;
    --dark-gray: #64748b;
    --text-dark: #1e293b;
    --text-light: #ffffff;
    --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    --shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    --shadow-hover: 0 12px 24px rgba(0, 0, 0, 0.12);
    --gradient-primary: linear-gradient(135deg, var(--primary-dark), var(--primary-medium));
    --gradient-secondary: linear-gradient(135deg, var(--secondary), #ea580c);
    --gradient-accent: linear-gradient(135deg, var(--accent), #2dd4bf);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    line-height: 1.6;
    color: var(--text-dark);
    background-color: #ffffff;
    overflow-x: hidden;
    font-feature-settings: "liga" 1, "kern" 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
  }

  h1 {
    font-size: 3.5rem;
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }

  h2 {
    font-size: 2.75rem;
    @media (max-width: 768px) {
      font-size: 2.25rem;
    }
  }

  h3 {
    font-size: 2rem;
    @media (max-width: 768px) {
      font-size: 1.75rem;
    }
  }

  p {
    margin-bottom: 1rem;
    color: var(--dark-gray);
  }

  a {
    text-decoration: none;
    color: var(--primary-medium);
    transition: var(--transition);
    position: relative;
    
    &:hover {
      color: var(--secondary);
    }
  }

  ul {
    list-style: none;
  }

  img {
    max-width: 100%;
    display: block;
  }

  .container {
    width: 90%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  .btn {
    display: inline-block;
    padding: 1rem 2rem;
    background-color: var(--primary-medium);
    color: white;
    border-radius: 50px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    border: none;
    cursor: pointer;
    transition: var(--transition);
    box-shadow: var(--shadow);
    font-size: 0.9rem;
    position: relative;
    overflow: hidden;
    z-index: 1;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: 0.5s;
      z-index: -1;
    }

    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-hover);
      
      &::before {
        left: 100%;
      }
    }

    &--secondary {
      background: var(--gradient-secondary);
    }

    &--accent {
      background: var(--gradient-accent);
      
      &:hover {
        box-shadow: 0 12px 24px rgba(16, 185, 129, 0.25);
      }
    }
  }

  .section {
    padding: 6rem 0;

    &__title {
      text-align: center;
      margin-bottom: 3rem;
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -15px;
        left: 50%;
        transform: translateX(-50%);
        width: 80px;
        height: 4px;
        background: linear-gradient(to right, var(--secondary), var(--accent));
        border-radius: 2px;
      }
      
      &--left {
        text-align: left;
        
        &::after {
          left: 0;
          transform: none;
        }
      }
    }

    &__subtitle {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 3rem;
      color: var(--dark-gray);
      font-size: 1.2rem;
    }
  }

  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    
    &.visible {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: var(--light-gray);
  }
  
  ::-webkit-scrollbar-thumb {
    background: var(--dark-gray);
    border-radius: 4px;
    
    &:hover {
      background: var(--primary-medium);
    }
  }
  
  /* Selection */
  ::selection {
    background: rgba(220, 38, 38, 0.2);
  }
`,Gm=P.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`,Hm=P.main`
  flex: 1;
  overflow-x: hidden;
  padding-top: 5.5rem;
  
  @media (max-width: 768px) {
    padding-top: 5rem;
  }
`;function qm(){return a.jsxs(cl,{children:[a.jsx(Wm,{}),a.jsxs(Gm,{children:[a.jsx(Nf,{}),a.jsx(Hm,{children:a.jsxs(tl,{children:[a.jsx(Ze,{path:"/",element:a.jsx(lm,{})}),a.jsx(Ze,{path:"/about",element:a.jsx(fm,{})}),a.jsx(Ze,{path:"/products",element:a.jsx(Cm,{})}),a.jsx(Ze,{path:"/customers",element:a.jsx(Dm,{})}),a.jsx(Ze,{path:"/contact",element:a.jsx(_m,{})})]})}),a.jsx(Wf,{})]})]})}ci.createRoot(document.getElementById("root")).render(a.jsx(_.StrictMode,{children:a.jsx(qm,{})}));
