function j0(e,t){for(var i=0;i<t.length;i++){const r=t[i];if(typeof r!="string"&&!Array.isArray(r)){for(const n in r)if(n!=="default"&&!(n in e)){const a=Object.getOwnPropertyDescriptor(r,n);a&&Object.defineProperty(e,n,a.get?a:{enumerable:!0,get:()=>r[n]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(n){if(n.ep)return;n.ep=!0;const a=i(n);fetch(n.href,a)}})();function G0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ig={exports:{}},Kl={},rg={exports:{}},je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var io=Symbol.for("react.element"),V0=Symbol.for("react.portal"),W0=Symbol.for("react.fragment"),X0=Symbol.for("react.strict_mode"),$0=Symbol.for("react.profiler"),Y0=Symbol.for("react.provider"),q0=Symbol.for("react.context"),K0=Symbol.for("react.forward_ref"),Z0=Symbol.for("react.suspense"),J0=Symbol.for("react.memo"),Q0=Symbol.for("react.lazy"),rf=Symbol.iterator;function ex(e){return e===null||typeof e!="object"?null:(e=rf&&e[rf]||e["@@iterator"],typeof e=="function"?e:null)}var ng={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ag=Object.assign,sg={};function Za(e,t,i){this.props=e,this.context=t,this.refs=sg,this.updater=i||ng}Za.prototype.isReactComponent={};Za.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Za.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function og(){}og.prototype=Za.prototype;function Xd(e,t,i){this.props=e,this.context=t,this.refs=sg,this.updater=i||ng}var $d=Xd.prototype=new og;$d.constructor=Xd;ag($d,Za.prototype);$d.isPureReactComponent=!0;var nf=Array.isArray,lg=Object.prototype.hasOwnProperty,Yd={current:null},ug={key:!0,ref:!0,__self:!0,__source:!0};function cg(e,t,i){var r,n={},a=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)lg.call(t,r)&&!ug.hasOwnProperty(r)&&(n[r]=t[r]);var o=arguments.length-2;if(o===1)n.children=i;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];n.children=l}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)n[r]===void 0&&(n[r]=o[r]);return{$$typeof:io,type:e,key:a,ref:s,props:n,_owner:Yd.current}}function tx(e,t){return{$$typeof:io,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function qd(e){return typeof e=="object"&&e!==null&&e.$$typeof===io}function ix(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return t[i]})}var af=/\/+/g;function Au(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ix(""+e.key):t.toString(36)}function il(e,t,i,r,n){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case io:case V0:s=!0}}if(s)return s=e,n=n(s),e=r===""?"."+Au(s,0):r,nf(n)?(i="",e!=null&&(i=e.replace(af,"$&/")+"/"),il(n,t,i,"",function(u){return u})):n!=null&&(qd(n)&&(n=tx(n,i+(!n.key||s&&s.key===n.key?"":(""+n.key).replace(af,"$&/")+"/")+e)),t.push(n)),1;if(s=0,r=r===""?".":r+":",nf(e))for(var o=0;o<e.length;o++){a=e[o];var l=r+Au(a,o);s+=il(a,t,i,l,n)}else if(l=ex(e),typeof l=="function")for(e=l.call(e),o=0;!(a=e.next()).done;)a=a.value,l=r+Au(a,o++),s+=il(a,t,i,l,n);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function ho(e,t,i){if(e==null)return e;var r=[],n=0;return il(e,r,"","",function(a){return t.call(i,a,n++)}),r}function rx(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Qt={current:null},rl={transition:null},nx={ReactCurrentDispatcher:Qt,ReactCurrentBatchConfig:rl,ReactCurrentOwner:Yd};function dg(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:ho,forEach:function(e,t,i){ho(e,function(){t.apply(this,arguments)},i)},count:function(e){var t=0;return ho(e,function(){t++}),t},toArray:function(e){return ho(e,function(t){return t})||[]},only:function(e){if(!qd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};je.Component=Za;je.Fragment=W0;je.Profiler=$0;je.PureComponent=Xd;je.StrictMode=X0;je.Suspense=Z0;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nx;je.act=dg;je.cloneElement=function(e,t,i){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ag({},e.props),n=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=Yd.current),t.key!==void 0&&(n=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(l in t)lg.call(t,l)&&!ug.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&o!==void 0?o[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=i;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];r.children=o}return{$$typeof:io,type:e.type,key:n,ref:a,props:r,_owner:s}};je.createContext=function(e){return e={$$typeof:q0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Y0,_context:e},e.Consumer=e};je.createElement=cg;je.createFactory=function(e){var t=cg.bind(null,e);return t.type=e,t};je.createRef=function(){return{current:null}};je.forwardRef=function(e){return{$$typeof:K0,render:e}};je.isValidElement=qd;je.lazy=function(e){return{$$typeof:Q0,_payload:{_status:-1,_result:e},_init:rx}};je.memo=function(e,t){return{$$typeof:J0,type:e,compare:t===void 0?null:t}};je.startTransition=function(e){var t=rl.transition;rl.transition={};try{e()}finally{rl.transition=t}};je.unstable_act=dg;je.useCallback=function(e,t){return Qt.current.useCallback(e,t)};je.useContext=function(e){return Qt.current.useContext(e)};je.useDebugValue=function(){};je.useDeferredValue=function(e){return Qt.current.useDeferredValue(e)};je.useEffect=function(e,t){return Qt.current.useEffect(e,t)};je.useId=function(){return Qt.current.useId()};je.useImperativeHandle=function(e,t,i){return Qt.current.useImperativeHandle(e,t,i)};je.useInsertionEffect=function(e,t){return Qt.current.useInsertionEffect(e,t)};je.useLayoutEffect=function(e,t){return Qt.current.useLayoutEffect(e,t)};je.useMemo=function(e,t){return Qt.current.useMemo(e,t)};je.useReducer=function(e,t,i){return Qt.current.useReducer(e,t,i)};je.useRef=function(e){return Qt.current.useRef(e)};je.useState=function(e){return Qt.current.useState(e)};je.useSyncExternalStore=function(e,t,i){return Qt.current.useSyncExternalStore(e,t,i)};je.useTransition=function(){return Qt.current.useTransition()};je.version="18.3.1";rg.exports=je;var Z=rg.exports;const ax=G0(Z),sx=j0({__proto__:null,default:ax},[Z]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ox=Z,lx=Symbol.for("react.element"),ux=Symbol.for("react.fragment"),cx=Object.prototype.hasOwnProperty,dx=ox.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,hx={key:!0,ref:!0,__self:!0,__source:!0};function hg(e,t,i){var r,n={},a=null,s=null;i!==void 0&&(a=""+i),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)cx.call(t,r)&&!hx.hasOwnProperty(r)&&(n[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)n[r]===void 0&&(n[r]=t[r]);return{$$typeof:lx,type:e,key:a,ref:s,props:n,_owner:dx.current}}Kl.Fragment=ux;Kl.jsx=hg;Kl.jsxs=hg;ig.exports=Kl;var y=ig.exports,fg={exports:{}},gi={},pg={exports:{}},mg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(O,I){var V=O.length;O.push(I);e:for(;0<V;){var X=V-1>>>1,F=O[X];if(0<n(F,I))O[X]=I,O[V]=F,V=X;else break e}}function i(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var I=O[0],V=O.pop();if(V!==I){O[0]=V;e:for(var X=0,F=O.length,K=F>>>1;X<K;){var re=2*(X+1)-1,de=O[re],xe=re+1,ye=O[xe];if(0>n(de,V))xe<F&&0>n(ye,de)?(O[X]=ye,O[xe]=V,X=xe):(O[X]=de,O[re]=V,X=re);else if(xe<F&&0>n(ye,V))O[X]=ye,O[xe]=V,X=xe;else break e}}return I}function n(O,I){var V=O.sortIndex-I.sortIndex;return V!==0?V:O.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var l=[],u=[],c=1,h=null,f=3,m=!1,x=!1,v=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(O){for(var I=i(u);I!==null;){if(I.callback===null)r(u);else if(I.startTime<=O)r(u),I.sortIndex=I.expirationTime,t(l,I);else break;I=i(u)}}function S(O){if(v=!1,_(O),!x)if(i(l)!==null)x=!0,q(C);else{var I=i(u);I!==null&&J(S,I.startTime-O)}}function C(O,I){x=!1,v&&(v=!1,d(b),b=-1),m=!0;var V=f;try{for(_(I),h=i(l);h!==null&&(!(h.expirationTime>I)||O&&!B());){var X=h.callback;if(typeof X=="function"){h.callback=null,f=h.priorityLevel;var F=X(h.expirationTime<=I);I=e.unstable_now(),typeof F=="function"?h.callback=F:h===i(l)&&r(l),_(I)}else r(l);h=i(l)}if(h!==null)var K=!0;else{var re=i(u);re!==null&&J(S,re.startTime-I),K=!1}return K}finally{h=null,f=V,m=!1}}var w=!1,L=null,b=-1,E=5,T=-1;function B(){return!(e.unstable_now()-T<E)}function Y(){if(L!==null){var O=e.unstable_now();T=O;var I=!0;try{I=L(!0,O)}finally{I?ee():(w=!1,L=null)}}else w=!1}var ee;if(typeof p=="function")ee=function(){p(Y)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,H=D.port2;D.port1.onmessage=Y,ee=function(){H.postMessage(null)}}else ee=function(){g(Y,0)};function q(O){L=O,w||(w=!0,ee())}function J(O,I){b=g(function(){O(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(O){O.callback=null},e.unstable_continueExecution=function(){x||m||(x=!0,q(C))},e.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<O?Math.floor(1e3/O):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return i(l)},e.unstable_next=function(O){switch(f){case 1:case 2:case 3:var I=3;break;default:I=f}var V=f;f=I;try{return O()}finally{f=V}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(O,I){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var V=f;f=O;try{return I()}finally{f=V}},e.unstable_scheduleCallback=function(O,I,V){var X=e.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?X+V:X):V=X,O){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=V+F,O={id:c++,callback:I,priorityLevel:O,startTime:V,expirationTime:F,sortIndex:-1},V>X?(O.sortIndex=V,t(u,O),i(l)===null&&O===i(u)&&(v?(d(b),b=-1):v=!0,J(S,V-X))):(O.sortIndex=F,t(l,O),x||m||(x=!0,q(C))),O},e.unstable_shouldYield=B,e.unstable_wrapCallback=function(O){var I=f;return function(){var V=f;f=I;try{return O.apply(this,arguments)}finally{f=V}}}})(mg);pg.exports=mg;var fx=pg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px=Z,mi=fx;function ne(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,i=1;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var gg=new Set,Is={};function kn(e,t){Fa(e,t),Fa(e+"Capture",t)}function Fa(e,t){for(Is[e]=t,e=0;e<t.length;e++)gg.add(t[e])}var mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ic=Object.prototype.hasOwnProperty,mx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,sf={},of={};function gx(e){return Ic.call(of,e)?!0:Ic.call(sf,e)?!1:mx.test(e)?of[e]=!0:(sf[e]=!0,!1)}function vx(e,t,i,r){if(i!==null&&i.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:i!==null?!i.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function _x(e,t,i,r){if(t===null||typeof t>"u"||vx(e,t,i,r))return!0;if(r)return!1;if(i!==null)switch(i.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ei(e,t,i,r,n,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=n,this.mustUseProperty=i,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var Dt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Dt[e]=new ei(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Dt[t]=new ei(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Dt[e]=new ei(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Dt[e]=new ei(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Dt[e]=new ei(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Dt[e]=new ei(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Dt[e]=new ei(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Dt[e]=new ei(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Dt[e]=new ei(e,5,!1,e.toLowerCase(),null,!1,!1)});var Kd=/[\-:]([a-z])/g;function Zd(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Kd,Zd);Dt[t]=new ei(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Kd,Zd);Dt[t]=new ei(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Kd,Zd);Dt[t]=new ei(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Dt[e]=new ei(e,1,!1,e.toLowerCase(),null,!1,!1)});Dt.xlinkHref=new ei("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Dt[e]=new ei(e,1,!1,e.toLowerCase(),null,!0,!0)});function Jd(e,t,i,r){var n=Dt.hasOwnProperty(t)?Dt[t]:null;(n!==null?n.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(_x(t,i,n,r)&&(i=null),r||n===null?gx(t)&&(i===null?e.removeAttribute(t):e.setAttribute(t,""+i)):n.mustUseProperty?e[n.propertyName]=i===null?n.type===3?!1:"":i:(t=n.attributeName,r=n.attributeNamespace,i===null?e.removeAttribute(t):(n=n.type,i=n===3||n===4&&i===!0?"":""+i,r?e.setAttributeNS(r,t,i):e.setAttribute(t,i))))}var yr=px.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,fo=Symbol.for("react.element"),fa=Symbol.for("react.portal"),pa=Symbol.for("react.fragment"),Qd=Symbol.for("react.strict_mode"),Oc=Symbol.for("react.profiler"),vg=Symbol.for("react.provider"),_g=Symbol.for("react.context"),eh=Symbol.for("react.forward_ref"),Fc=Symbol.for("react.suspense"),kc=Symbol.for("react.suspense_list"),th=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),xg=Symbol.for("react.offscreen"),lf=Symbol.iterator;function as(e){return e===null||typeof e!="object"?null:(e=lf&&e[lf]||e["@@iterator"],typeof e=="function"?e:null)}var pt=Object.assign,Cu;function Ss(e){if(Cu===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);Cu=t&&t[1]||""}return`
`+Cu+e}var bu=!1;function Ru(e,t){if(!e||bu)return"";bu=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var n=u.stack.split(`
`),a=r.stack.split(`
`),s=n.length-1,o=a.length-1;1<=s&&0<=o&&n[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(n[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||n[s]!==a[o]){var l=`
`+n[s].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=s&&0<=o);break}}}finally{bu=!1,Error.prepareStackTrace=i}return(e=e?e.displayName||e.name:"")?Ss(e):""}function xx(e){switch(e.tag){case 5:return Ss(e.type);case 16:return Ss("Lazy");case 13:return Ss("Suspense");case 19:return Ss("SuspenseList");case 0:case 2:case 15:return e=Ru(e.type,!1),e;case 11:return e=Ru(e.type.render,!1),e;case 1:return e=Ru(e.type,!0),e;default:return""}}function zc(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case pa:return"Fragment";case fa:return"Portal";case Oc:return"Profiler";case Qd:return"StrictMode";case Fc:return"Suspense";case kc:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _g:return(e.displayName||"Context")+".Consumer";case vg:return(e._context.displayName||"Context")+".Provider";case eh:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case th:return t=e.displayName||null,t!==null?t:zc(e.type)||"Memo";case Rr:t=e._payload,e=e._init;try{return zc(e(t))}catch{}}return null}function yx(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return zc(t);case 8:return t===Qd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Jr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function yg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Sx(e){var t=yg(e)?"checked":"value",i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var n=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){r=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function po(e){e._valueTracker||(e._valueTracker=Sx(e))}function Sg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),r="";return e&&(r=yg(e)?e.checked?"true":"false":e.value),e=r,e!==i?(t.setValue(e),!0):!1}function _l(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Bc(e,t){var i=t.checked;return pt({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:i??e._wrapperState.initialChecked})}function uf(e,t){var i=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;i=Jr(t.value!=null?t.value:i),e._wrapperState={initialChecked:r,initialValue:i,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Eg(e,t){t=t.checked,t!=null&&Jd(e,"checked",t,!1)}function Hc(e,t){Eg(e,t);var i=Jr(t.value),r=t.type;if(i!=null)r==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+i):e.value!==""+i&&(e.value=""+i);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?jc(e,t.type,i):t.hasOwnProperty("defaultValue")&&jc(e,t.type,Jr(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function cf(e,t,i){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,i||t===e.value||(e.value=t),e.defaultValue=t}i=e.name,i!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,i!==""&&(e.name=i)}function jc(e,t,i){(t!=="number"||_l(e.ownerDocument)!==e)&&(i==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+i&&(e.defaultValue=""+i))}var Es=Array.isArray;function ba(e,t,i,r){if(e=e.options,t){t={};for(var n=0;n<i.length;n++)t["$"+i[n]]=!0;for(i=0;i<e.length;i++)n=t.hasOwnProperty("$"+e[i].value),e[i].selected!==n&&(e[i].selected=n),n&&r&&(e[i].defaultSelected=!0)}else{for(i=""+Jr(i),t=null,n=0;n<e.length;n++){if(e[n].value===i){e[n].selected=!0,r&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Gc(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(ne(91));return pt({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function df(e,t){var i=t.value;if(i==null){if(i=t.children,t=t.defaultValue,i!=null){if(t!=null)throw Error(ne(92));if(Es(i)){if(1<i.length)throw Error(ne(93));i=i[0]}t=i}t==null&&(t=""),i=t}e._wrapperState={initialValue:Jr(i)}}function Mg(e,t){var i=Jr(t.value),r=Jr(t.defaultValue);i!=null&&(i=""+i,i!==e.value&&(e.value=i),t.defaultValue==null&&e.defaultValue!==i&&(e.defaultValue=i)),r!=null&&(e.defaultValue=""+r)}function hf(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function wg(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vc(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?wg(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var mo,Tg=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,i,r,n){MSApp.execUnsafeLocalFunction(function(){return e(t,i,r,n)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(mo=mo||document.createElement("div"),mo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=mo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Os(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Ts={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ex=["Webkit","ms","Moz","O"];Object.keys(Ts).forEach(function(e){Ex.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ts[t]=Ts[e]})});function Ag(e,t,i){return t==null||typeof t=="boolean"||t===""?"":i||typeof t!="number"||t===0||Ts.hasOwnProperty(e)&&Ts[e]?(""+t).trim():t+"px"}function Cg(e,t){e=e.style;for(var i in t)if(t.hasOwnProperty(i)){var r=i.indexOf("--")===0,n=Ag(i,t[i],r);i==="float"&&(i="cssFloat"),r?e.setProperty(i,n):e[i]=n}}var Mx=pt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Wc(e,t){if(t){if(Mx[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(ne(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(ne(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(ne(61))}if(t.style!=null&&typeof t.style!="object")throw Error(ne(62))}}function Xc(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $c=null;function ih(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Yc=null,Ra=null,La=null;function ff(e){if(e=ao(e)){if(typeof Yc!="function")throw Error(ne(280));var t=e.stateNode;t&&(t=tu(t),Yc(e.stateNode,e.type,t))}}function bg(e){Ra?La?La.push(e):La=[e]:Ra=e}function Rg(){if(Ra){var e=Ra,t=La;if(La=Ra=null,ff(e),t)for(e=0;e<t.length;e++)ff(t[e])}}function Lg(e,t){return e(t)}function Pg(){}var Lu=!1;function Ng(e,t,i){if(Lu)return e(t,i);Lu=!0;try{return Lg(e,t,i)}finally{Lu=!1,(Ra!==null||La!==null)&&(Pg(),Rg())}}function Fs(e,t){var i=e.stateNode;if(i===null)return null;var r=tu(i);if(r===null)return null;i=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(ne(231,t,typeof i));return i}var qc=!1;if(mr)try{var ss={};Object.defineProperty(ss,"passive",{get:function(){qc=!0}}),window.addEventListener("test",ss,ss),window.removeEventListener("test",ss,ss)}catch{qc=!1}function wx(e,t,i,r,n,a,s,o,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(i,u)}catch(c){this.onError(c)}}var As=!1,xl=null,yl=!1,Kc=null,Tx={onError:function(e){As=!0,xl=e}};function Ax(e,t,i,r,n,a,s,o,l){As=!1,xl=null,wx.apply(Tx,arguments)}function Cx(e,t,i,r,n,a,s,o,l){if(Ax.apply(this,arguments),As){if(As){var u=xl;As=!1,xl=null}else throw Error(ne(198));yl||(yl=!0,Kc=u)}}function zn(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function Ug(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function pf(e){if(zn(e)!==e)throw Error(ne(188))}function bx(e){var t=e.alternate;if(!t){if(t=zn(e),t===null)throw Error(ne(188));return t!==e?null:e}for(var i=e,r=t;;){var n=i.return;if(n===null)break;var a=n.alternate;if(a===null){if(r=n.return,r!==null){i=r;continue}break}if(n.child===a.child){for(a=n.child;a;){if(a===i)return pf(n),e;if(a===r)return pf(n),t;a=a.sibling}throw Error(ne(188))}if(i.return!==r.return)i=n,r=a;else{for(var s=!1,o=n.child;o;){if(o===i){s=!0,i=n,r=a;break}if(o===r){s=!0,r=n,i=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===i){s=!0,i=a,r=n;break}if(o===r){s=!0,r=a,i=n;break}o=o.sibling}if(!s)throw Error(ne(189))}}if(i.alternate!==r)throw Error(ne(190))}if(i.tag!==3)throw Error(ne(188));return i.stateNode.current===i?e:t}function Dg(e){return e=bx(e),e!==null?Ig(e):null}function Ig(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ig(e);if(t!==null)return t;e=e.sibling}return null}var Og=mi.unstable_scheduleCallback,mf=mi.unstable_cancelCallback,Rx=mi.unstable_shouldYield,Lx=mi.unstable_requestPaint,xt=mi.unstable_now,Px=mi.unstable_getCurrentPriorityLevel,rh=mi.unstable_ImmediatePriority,Fg=mi.unstable_UserBlockingPriority,Sl=mi.unstable_NormalPriority,Nx=mi.unstable_LowPriority,kg=mi.unstable_IdlePriority,Zl=null,Zi=null;function Ux(e){if(Zi&&typeof Zi.onCommitFiberRoot=="function")try{Zi.onCommitFiberRoot(Zl,e,void 0,(e.current.flags&128)===128)}catch{}}var Bi=Math.clz32?Math.clz32:Ox,Dx=Math.log,Ix=Math.LN2;function Ox(e){return e>>>=0,e===0?32:31-(Dx(e)/Ix|0)|0}var go=64,vo=4194304;function Ms(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function El(e,t){var i=e.pendingLanes;if(i===0)return 0;var r=0,n=e.suspendedLanes,a=e.pingedLanes,s=i&268435455;if(s!==0){var o=s&~n;o!==0?r=Ms(o):(a&=s,a!==0&&(r=Ms(a)))}else s=i&~n,s!==0?r=Ms(s):a!==0&&(r=Ms(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&n)&&(n=r&-r,a=t&-t,n>=a||n===16&&(a&4194240)!==0))return t;if(r&4&&(r|=i&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)i=31-Bi(t),n=1<<i,r|=e[i],t&=~n;return r}function Fx(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kx(e,t){for(var i=e.suspendedLanes,r=e.pingedLanes,n=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Bi(a),o=1<<s,l=n[s];l===-1?(!(o&i)||o&r)&&(n[s]=Fx(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}}function Zc(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function zg(){var e=go;return go<<=1,!(go&4194240)&&(go=64),e}function Pu(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function ro(e,t,i){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Bi(t),e[t]=i}function zx(e,t){var i=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<i;){var n=31-Bi(i),a=1<<n;t[n]=0,r[n]=-1,e[n]=-1,i&=~a}}function nh(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var r=31-Bi(i),n=1<<r;n&t|e[r]&t&&(e[r]|=t),i&=~n}}var et=0;function Bg(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Hg,ah,jg,Gg,Vg,Jc=!1,_o=[],zr=null,Br=null,Hr=null,ks=new Map,zs=new Map,Nr=[],Bx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gf(e,t){switch(e){case"focusin":case"focusout":zr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":ks.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":zs.delete(t.pointerId)}}function os(e,t,i,r,n,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:i,eventSystemFlags:r,nativeEvent:a,targetContainers:[n]},t!==null&&(t=ao(t),t!==null&&ah(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function Hx(e,t,i,r,n){switch(t){case"focusin":return zr=os(zr,e,t,i,r,n),!0;case"dragenter":return Br=os(Br,e,t,i,r,n),!0;case"mouseover":return Hr=os(Hr,e,t,i,r,n),!0;case"pointerover":var a=n.pointerId;return ks.set(a,os(ks.get(a)||null,e,t,i,r,n)),!0;case"gotpointercapture":return a=n.pointerId,zs.set(a,os(zs.get(a)||null,e,t,i,r,n)),!0}return!1}function Wg(e){var t=En(e.target);if(t!==null){var i=zn(t);if(i!==null){if(t=i.tag,t===13){if(t=Ug(i),t!==null){e.blockedOn=t,Vg(e.priority,function(){jg(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function nl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=Qc(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(i===null){i=e.nativeEvent;var r=new i.constructor(i.type,i);$c=r,i.target.dispatchEvent(r),$c=null}else return t=ao(i),t!==null&&ah(t),e.blockedOn=i,!1;t.shift()}return!0}function vf(e,t,i){nl(e)&&i.delete(t)}function jx(){Jc=!1,zr!==null&&nl(zr)&&(zr=null),Br!==null&&nl(Br)&&(Br=null),Hr!==null&&nl(Hr)&&(Hr=null),ks.forEach(vf),zs.forEach(vf)}function ls(e,t){e.blockedOn===t&&(e.blockedOn=null,Jc||(Jc=!0,mi.unstable_scheduleCallback(mi.unstable_NormalPriority,jx)))}function Bs(e){function t(n){return ls(n,e)}if(0<_o.length){ls(_o[0],e);for(var i=1;i<_o.length;i++){var r=_o[i];r.blockedOn===e&&(r.blockedOn=null)}}for(zr!==null&&ls(zr,e),Br!==null&&ls(Br,e),Hr!==null&&ls(Hr,e),ks.forEach(t),zs.forEach(t),i=0;i<Nr.length;i++)r=Nr[i],r.blockedOn===e&&(r.blockedOn=null);for(;0<Nr.length&&(i=Nr[0],i.blockedOn===null);)Wg(i),i.blockedOn===null&&Nr.shift()}var Pa=yr.ReactCurrentBatchConfig,Ml=!0;function Gx(e,t,i,r){var n=et,a=Pa.transition;Pa.transition=null;try{et=1,sh(e,t,i,r)}finally{et=n,Pa.transition=a}}function Vx(e,t,i,r){var n=et,a=Pa.transition;Pa.transition=null;try{et=4,sh(e,t,i,r)}finally{et=n,Pa.transition=a}}function sh(e,t,i,r){if(Ml){var n=Qc(e,t,i,r);if(n===null)Hu(e,t,r,wl,i),gf(e,r);else if(Hx(n,e,t,i,r))r.stopPropagation();else if(gf(e,r),t&4&&-1<Bx.indexOf(e)){for(;n!==null;){var a=ao(n);if(a!==null&&Hg(a),a=Qc(e,t,i,r),a===null&&Hu(e,t,r,wl,i),a===n)break;n=a}n!==null&&r.stopPropagation()}else Hu(e,t,r,null,i)}}var wl=null;function Qc(e,t,i,r){if(wl=null,e=ih(r),e=En(e),e!==null)if(t=zn(e),t===null)e=null;else if(i=t.tag,i===13){if(e=Ug(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return wl=e,null}function Xg(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Px()){case rh:return 1;case Fg:return 4;case Sl:case Nx:return 16;case kg:return 536870912;default:return 16}default:return 16}}var Dr=null,oh=null,al=null;function $g(){if(al)return al;var e,t=oh,i=t.length,r,n="value"in Dr?Dr.value:Dr.textContent,a=n.length;for(e=0;e<i&&t[e]===n[e];e++);var s=i-e;for(r=1;r<=s&&t[i-r]===n[a-r];r++);return al=n.slice(e,1<r?1-r:void 0)}function sl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xo(){return!0}function _f(){return!1}function vi(e){function t(i,r,n,a,s){this._reactName=i,this._targetInst=n,this.type=r,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(i=e[o],this[o]=i?i(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?xo:_f,this.isPropagationStopped=_f,this}return pt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=xo)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=xo)},persist:function(){},isPersistent:xo}),t}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lh=vi(Ja),no=pt({},Ja,{view:0,detail:0}),Wx=vi(no),Nu,Uu,us,Jl=pt({},no,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==us&&(us&&e.type==="mousemove"?(Nu=e.screenX-us.screenX,Uu=e.screenY-us.screenY):Uu=Nu=0,us=e),Nu)},movementY:function(e){return"movementY"in e?e.movementY:Uu}}),xf=vi(Jl),Xx=pt({},Jl,{dataTransfer:0}),$x=vi(Xx),Yx=pt({},no,{relatedTarget:0}),Du=vi(Yx),qx=pt({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),Kx=vi(qx),Zx=pt({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Jx=vi(Zx),Qx=pt({},Ja,{data:0}),yf=vi(Qx),ey={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ty={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ry(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=iy[e])?!!t[e]:!1}function uh(){return ry}var ny=pt({},no,{key:function(e){if(e.key){var t=ey[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=sl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ty[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uh,charCode:function(e){return e.type==="keypress"?sl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?sl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ay=vi(ny),sy=pt({},Jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sf=vi(sy),oy=pt({},no,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uh}),ly=vi(oy),uy=pt({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),cy=vi(uy),dy=pt({},Jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hy=vi(dy),fy=[9,13,27,32],ch=mr&&"CompositionEvent"in window,Cs=null;mr&&"documentMode"in document&&(Cs=document.documentMode);var py=mr&&"TextEvent"in window&&!Cs,Yg=mr&&(!ch||Cs&&8<Cs&&11>=Cs),Ef=" ",Mf=!1;function qg(e,t){switch(e){case"keyup":return fy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ma=!1;function my(e,t){switch(e){case"compositionend":return Kg(t);case"keypress":return t.which!==32?null:(Mf=!0,Ef);case"textInput":return e=t.data,e===Ef&&Mf?null:e;default:return null}}function gy(e,t){if(ma)return e==="compositionend"||!ch&&qg(e,t)?(e=$g(),al=oh=Dr=null,ma=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Yg&&t.locale!=="ko"?null:t.data;default:return null}}var vy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vy[e.type]:t==="textarea"}function Zg(e,t,i,r){bg(r),t=Tl(t,"onChange"),0<t.length&&(i=new lh("onChange","change",null,i,r),e.push({event:i,listeners:t}))}var bs=null,Hs=null;function _y(e){lv(e,0)}function Ql(e){var t=_a(e);if(Sg(t))return e}function xy(e,t){if(e==="change")return t}var Jg=!1;if(mr){var Iu;if(mr){var Ou="oninput"in document;if(!Ou){var Tf=document.createElement("div");Tf.setAttribute("oninput","return;"),Ou=typeof Tf.oninput=="function"}Iu=Ou}else Iu=!1;Jg=Iu&&(!document.documentMode||9<document.documentMode)}function Af(){bs&&(bs.detachEvent("onpropertychange",Qg),Hs=bs=null)}function Qg(e){if(e.propertyName==="value"&&Ql(Hs)){var t=[];Zg(t,Hs,e,ih(e)),Ng(_y,t)}}function yy(e,t,i){e==="focusin"?(Af(),bs=t,Hs=i,bs.attachEvent("onpropertychange",Qg)):e==="focusout"&&Af()}function Sy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ql(Hs)}function Ey(e,t){if(e==="click")return Ql(t)}function My(e,t){if(e==="input"||e==="change")return Ql(t)}function wy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Gi=typeof Object.is=="function"?Object.is:wy;function js(e,t){if(Gi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),r=Object.keys(t);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var n=i[r];if(!Ic.call(t,n)||!Gi(e[n],t[n]))return!1}return!0}function Cf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bf(e,t){var i=Cf(e);e=0;for(var r;i;){if(i.nodeType===3){if(r=e+i.textContent.length,e<=t&&r>=t)return{node:i,offset:t-e};e=r}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Cf(i)}}function ev(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ev(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function tv(){for(var e=window,t=_l();t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=_l(e.document)}return t}function dh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ty(e){var t=tv(),i=e.focusedElem,r=e.selectionRange;if(t!==i&&i&&i.ownerDocument&&ev(i.ownerDocument.documentElement,i)){if(r!==null&&dh(i)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in i)i.selectionStart=t,i.selectionEnd=Math.min(e,i.value.length);else if(e=(t=i.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var n=i.textContent.length,a=Math.min(r.start,n);r=r.end===void 0?a:Math.min(r.end,n),!e.extend&&a>r&&(n=r,r=a,a=n),n=bf(i,a);var s=bf(i,r);n&&s&&(e.rangeCount!==1||e.anchorNode!==n.node||e.anchorOffset!==n.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(n.node,n.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=i;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<t.length;i++)e=t[i],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ay=mr&&"documentMode"in document&&11>=document.documentMode,ga=null,ed=null,Rs=null,td=!1;function Rf(e,t,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;td||ga==null||ga!==_l(r)||(r=ga,"selectionStart"in r&&dh(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Rs&&js(Rs,r)||(Rs=r,r=Tl(ed,"onSelect"),0<r.length&&(t=new lh("onSelect","select",null,t,i),e.push({event:t,listeners:r}),t.target=ga)))}function yo(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var va={animationend:yo("Animation","AnimationEnd"),animationiteration:yo("Animation","AnimationIteration"),animationstart:yo("Animation","AnimationStart"),transitionend:yo("Transition","TransitionEnd")},Fu={},iv={};mr&&(iv=document.createElement("div").style,"AnimationEvent"in window||(delete va.animationend.animation,delete va.animationiteration.animation,delete va.animationstart.animation),"TransitionEvent"in window||delete va.transitionend.transition);function eu(e){if(Fu[e])return Fu[e];if(!va[e])return e;var t=va[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in iv)return Fu[e]=t[i];return e}var rv=eu("animationend"),nv=eu("animationiteration"),av=eu("animationstart"),sv=eu("transitionend"),ov=new Map,Lf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tn(e,t){ov.set(e,t),kn(t,[e])}for(var ku=0;ku<Lf.length;ku++){var zu=Lf[ku],Cy=zu.toLowerCase(),by=zu[0].toUpperCase()+zu.slice(1);tn(Cy,"on"+by)}tn(rv,"onAnimationEnd");tn(nv,"onAnimationIteration");tn(av,"onAnimationStart");tn("dblclick","onDoubleClick");tn("focusin","onFocus");tn("focusout","onBlur");tn(sv,"onTransitionEnd");Fa("onMouseEnter",["mouseout","mouseover"]);Fa("onMouseLeave",["mouseout","mouseover"]);Fa("onPointerEnter",["pointerout","pointerover"]);Fa("onPointerLeave",["pointerout","pointerover"]);kn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));kn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));kn("onBeforeInput",["compositionend","keypress","textInput","paste"]);kn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));kn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));kn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ws="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ry=new Set("cancel close invalid load scroll toggle".split(" ").concat(ws));function Pf(e,t,i){var r=e.type||"unknown-event";e.currentTarget=i,Cx(r,t,void 0,e),e.currentTarget=null}function lv(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var r=e[i],n=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var s=r.length-1;0<=s;s--){var o=r[s],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==a&&n.isPropagationStopped())break e;Pf(n,o,u),a=l}else for(s=0;s<r.length;s++){if(o=r[s],l=o.instance,u=o.currentTarget,o=o.listener,l!==a&&n.isPropagationStopped())break e;Pf(n,o,u),a=l}}}if(yl)throw e=Kc,yl=!1,Kc=null,e}function st(e,t){var i=t[sd];i===void 0&&(i=t[sd]=new Set);var r=e+"__bubble";i.has(r)||(uv(t,e,2,!1),i.add(r))}function Bu(e,t,i){var r=0;t&&(r|=4),uv(i,e,r,t)}var So="_reactListening"+Math.random().toString(36).slice(2);function Gs(e){if(!e[So]){e[So]=!0,gg.forEach(function(i){i!=="selectionchange"&&(Ry.has(i)||Bu(i,!1,e),Bu(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[So]||(t[So]=!0,Bu("selectionchange",!1,t))}}function uv(e,t,i,r){switch(Xg(t)){case 1:var n=Gx;break;case 4:n=Vx;break;default:n=sh}i=n.bind(null,t,i,e),n=void 0,!qc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),r?n!==void 0?e.addEventListener(t,i,{capture:!0,passive:n}):e.addEventListener(t,i,!0):n!==void 0?e.addEventListener(t,i,{passive:n}):e.addEventListener(t,i,!1)}function Hu(e,t,i,r,n){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var o=r.stateNode.containerInfo;if(o===n||o.nodeType===8&&o.parentNode===n)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===n||l.nodeType===8&&l.parentNode===n))return;s=s.return}for(;o!==null;){if(s=En(o),s===null)return;if(l=s.tag,l===5||l===6){r=a=s;continue e}o=o.parentNode}}r=r.return}Ng(function(){var u=a,c=ih(i),h=[];e:{var f=ov.get(e);if(f!==void 0){var m=lh,x=e;switch(e){case"keypress":if(sl(i)===0)break e;case"keydown":case"keyup":m=ay;break;case"focusin":x="focus",m=Du;break;case"focusout":x="blur",m=Du;break;case"beforeblur":case"afterblur":m=Du;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=xf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=$x;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=ly;break;case rv:case nv:case av:m=Kx;break;case sv:m=cy;break;case"scroll":m=Wx;break;case"wheel":m=hy;break;case"copy":case"cut":case"paste":m=Jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Sf}var v=(t&4)!==0,g=!v&&e==="scroll",d=v?f!==null?f+"Capture":null:f;v=[];for(var p=u,_;p!==null;){_=p;var S=_.stateNode;if(_.tag===5&&S!==null&&(_=S,d!==null&&(S=Fs(p,d),S!=null&&v.push(Vs(p,S,_)))),g)break;p=p.return}0<v.length&&(f=new m(f,x,null,i,c),h.push({event:f,listeners:v}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",f&&i!==$c&&(x=i.relatedTarget||i.fromElement)&&(En(x)||x[gr]))break e;if((m||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,m?(x=i.relatedTarget||i.toElement,m=u,x=x?En(x):null,x!==null&&(g=zn(x),x!==g||x.tag!==5&&x.tag!==6)&&(x=null)):(m=null,x=u),m!==x)){if(v=xf,S="onMouseLeave",d="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(v=Sf,S="onPointerLeave",d="onPointerEnter",p="pointer"),g=m==null?f:_a(m),_=x==null?f:_a(x),f=new v(S,p+"leave",m,i,c),f.target=g,f.relatedTarget=_,S=null,En(c)===u&&(v=new v(d,p+"enter",x,i,c),v.target=_,v.relatedTarget=g,S=v),g=S,m&&x)t:{for(v=m,d=x,p=0,_=v;_;_=Gn(_))p++;for(_=0,S=d;S;S=Gn(S))_++;for(;0<p-_;)v=Gn(v),p--;for(;0<_-p;)d=Gn(d),_--;for(;p--;){if(v===d||d!==null&&v===d.alternate)break t;v=Gn(v),d=Gn(d)}v=null}else v=null;m!==null&&Nf(h,f,m,v,!1),x!==null&&g!==null&&Nf(h,g,x,v,!0)}}e:{if(f=u?_a(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var C=xy;else if(wf(f))if(Jg)C=My;else{C=Sy;var w=yy}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(C=Ey);if(C&&(C=C(e,u))){Zg(h,C,i,c);break e}w&&w(e,f,u),e==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&jc(f,"number",f.value)}switch(w=u?_a(u):window,e){case"focusin":(wf(w)||w.contentEditable==="true")&&(ga=w,ed=u,Rs=null);break;case"focusout":Rs=ed=ga=null;break;case"mousedown":td=!0;break;case"contextmenu":case"mouseup":case"dragend":td=!1,Rf(h,i,c);break;case"selectionchange":if(Ay)break;case"keydown":case"keyup":Rf(h,i,c)}var L;if(ch)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else ma?qg(e,i)&&(b="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(b="onCompositionStart");b&&(Yg&&i.locale!=="ko"&&(ma||b!=="onCompositionStart"?b==="onCompositionEnd"&&ma&&(L=$g()):(Dr=c,oh="value"in Dr?Dr.value:Dr.textContent,ma=!0)),w=Tl(u,b),0<w.length&&(b=new yf(b,e,null,i,c),h.push({event:b,listeners:w}),L?b.data=L:(L=Kg(i),L!==null&&(b.data=L)))),(L=py?my(e,i):gy(e,i))&&(u=Tl(u,"onBeforeInput"),0<u.length&&(c=new yf("onBeforeInput","beforeinput",null,i,c),h.push({event:c,listeners:u}),c.data=L))}lv(h,t)})}function Vs(e,t,i){return{instance:e,listener:t,currentTarget:i}}function Tl(e,t){for(var i=t+"Capture",r=[];e!==null;){var n=e,a=n.stateNode;n.tag===5&&a!==null&&(n=a,a=Fs(e,i),a!=null&&r.unshift(Vs(e,a,n)),a=Fs(e,t),a!=null&&r.push(Vs(e,a,n))),e=e.return}return r}function Gn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Nf(e,t,i,r,n){for(var a=t._reactName,s=[];i!==null&&i!==r;){var o=i,l=o.alternate,u=o.stateNode;if(l!==null&&l===r)break;o.tag===5&&u!==null&&(o=u,n?(l=Fs(i,a),l!=null&&s.unshift(Vs(i,l,o))):n||(l=Fs(i,a),l!=null&&s.push(Vs(i,l,o)))),i=i.return}s.length!==0&&e.push({event:t,listeners:s})}var Ly=/\r\n?/g,Py=/\u0000|\uFFFD/g;function Uf(e){return(typeof e=="string"?e:""+e).replace(Ly,`
`).replace(Py,"")}function Eo(e,t,i){if(t=Uf(t),Uf(e)!==t&&i)throw Error(ne(425))}function Al(){}var id=null,rd=null;function nd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ad=typeof setTimeout=="function"?setTimeout:void 0,Ny=typeof clearTimeout=="function"?clearTimeout:void 0,Df=typeof Promise=="function"?Promise:void 0,Uy=typeof queueMicrotask=="function"?queueMicrotask:typeof Df<"u"?function(e){return Df.resolve(null).then(e).catch(Dy)}:ad;function Dy(e){setTimeout(function(){throw e})}function ju(e,t){var i=t,r=0;do{var n=i.nextSibling;if(e.removeChild(i),n&&n.nodeType===8)if(i=n.data,i==="/$"){if(r===0){e.removeChild(n),Bs(t);return}r--}else i!=="$"&&i!=="$?"&&i!=="$!"||r++;i=n}while(i);Bs(t)}function jr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function If(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"){if(t===0)return e;t--}else i==="/$"&&t++}e=e.previousSibling}return null}var Qa=Math.random().toString(36).slice(2),Ki="__reactFiber$"+Qa,Ws="__reactProps$"+Qa,gr="__reactContainer$"+Qa,sd="__reactEvents$"+Qa,Iy="__reactListeners$"+Qa,Oy="__reactHandles$"+Qa;function En(e){var t=e[Ki];if(t)return t;for(var i=e.parentNode;i;){if(t=i[gr]||i[Ki]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=If(e);e!==null;){if(i=e[Ki])return i;e=If(e)}return t}e=i,i=e.parentNode}return null}function ao(e){return e=e[Ki]||e[gr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _a(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(ne(33))}function tu(e){return e[Ws]||null}var od=[],xa=-1;function rn(e){return{current:e}}function lt(e){0>xa||(e.current=od[xa],od[xa]=null,xa--)}function nt(e,t){xa++,od[xa]=e.current,e.current=t}var Qr={},Gt=rn(Qr),ri=rn(!1),Ln=Qr;function ka(e,t){var i=e.type.contextTypes;if(!i)return Qr;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var n={},a;for(a in i)n[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=n),n}function ni(e){return e=e.childContextTypes,e!=null}function Cl(){lt(ri),lt(Gt)}function Of(e,t,i){if(Gt.current!==Qr)throw Error(ne(168));nt(Gt,t),nt(ri,i)}function cv(e,t,i){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return i;r=r.getChildContext();for(var n in r)if(!(n in t))throw Error(ne(108,yx(e)||"Unknown",n));return pt({},i,r)}function bl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qr,Ln=Gt.current,nt(Gt,e),nt(ri,ri.current),!0}function Ff(e,t,i){var r=e.stateNode;if(!r)throw Error(ne(169));i?(e=cv(e,t,Ln),r.__reactInternalMemoizedMergedChildContext=e,lt(ri),lt(Gt),nt(Gt,e)):lt(ri),nt(ri,i)}var lr=null,iu=!1,Gu=!1;function dv(e){lr===null?lr=[e]:lr.push(e)}function Fy(e){iu=!0,dv(e)}function nn(){if(!Gu&&lr!==null){Gu=!0;var e=0,t=et;try{var i=lr;for(et=1;e<i.length;e++){var r=i[e];do r=r(!0);while(r!==null)}lr=null,iu=!1}catch(n){throw lr!==null&&(lr=lr.slice(e+1)),Og(rh,nn),n}finally{et=t,Gu=!1}}return null}var ya=[],Sa=0,Rl=null,Ll=0,Ei=[],Mi=0,Pn=null,dr=1,hr="";function pn(e,t){ya[Sa++]=Ll,ya[Sa++]=Rl,Rl=e,Ll=t}function hv(e,t,i){Ei[Mi++]=dr,Ei[Mi++]=hr,Ei[Mi++]=Pn,Pn=e;var r=dr;e=hr;var n=32-Bi(r)-1;r&=~(1<<n),i+=1;var a=32-Bi(t)+n;if(30<a){var s=n-n%5;a=(r&(1<<s)-1).toString(32),r>>=s,n-=s,dr=1<<32-Bi(t)+n|i<<n|r,hr=a+e}else dr=1<<a|i<<n|r,hr=e}function hh(e){e.return!==null&&(pn(e,1),hv(e,1,0))}function fh(e){for(;e===Rl;)Rl=ya[--Sa],ya[Sa]=null,Ll=ya[--Sa],ya[Sa]=null;for(;e===Pn;)Pn=Ei[--Mi],Ei[Mi]=null,hr=Ei[--Mi],Ei[Mi]=null,dr=Ei[--Mi],Ei[Mi]=null}var pi=null,hi=null,ct=!1,Oi=null;function fv(e,t){var i=Ai(5,null,null,0);i.elementType="DELETED",i.stateNode=t,i.return=e,t=e.deletions,t===null?(e.deletions=[i],e.flags|=16):t.push(i)}function kf(e,t){switch(e.tag){case 5:var i=e.type;return t=t.nodeType!==1||i.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,pi=e,hi=jr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,pi=e,hi=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(i=Pn!==null?{id:dr,overflow:hr}:null,e.memoizedState={dehydrated:t,treeContext:i,retryLane:1073741824},i=Ai(18,null,null,0),i.stateNode=t,i.return=e,e.child=i,pi=e,hi=null,!0):!1;default:return!1}}function ld(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ud(e){if(ct){var t=hi;if(t){var i=t;if(!kf(e,t)){if(ld(e))throw Error(ne(418));t=jr(i.nextSibling);var r=pi;t&&kf(e,t)?fv(r,i):(e.flags=e.flags&-4097|2,ct=!1,pi=e)}}else{if(ld(e))throw Error(ne(418));e.flags=e.flags&-4097|2,ct=!1,pi=e}}}function zf(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;pi=e}function Mo(e){if(e!==pi)return!1;if(!ct)return zf(e),ct=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!nd(e.type,e.memoizedProps)),t&&(t=hi)){if(ld(e))throw pv(),Error(ne(418));for(;t;)fv(e,t),t=jr(t.nextSibling)}if(zf(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ne(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"){if(t===0){hi=jr(e.nextSibling);break e}t--}else i!=="$"&&i!=="$!"&&i!=="$?"||t++}e=e.nextSibling}hi=null}}else hi=pi?jr(e.stateNode.nextSibling):null;return!0}function pv(){for(var e=hi;e;)e=jr(e.nextSibling)}function za(){hi=pi=null,ct=!1}function ph(e){Oi===null?Oi=[e]:Oi.push(e)}var ky=yr.ReactCurrentBatchConfig;function cs(e,t,i){if(e=i.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(i._owner){if(i=i._owner,i){if(i.tag!==1)throw Error(ne(309));var r=i.stateNode}if(!r)throw Error(ne(147,e));var n=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var o=n.refs;s===null?delete o[a]:o[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(ne(284));if(!i._owner)throw Error(ne(290,e))}return e}function wo(e,t){throw e=Object.prototype.toString.call(t),Error(ne(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Bf(e){var t=e._init;return t(e._payload)}function mv(e){function t(d,p){if(e){var _=d.deletions;_===null?(d.deletions=[p],d.flags|=16):_.push(p)}}function i(d,p){if(!e)return null;for(;p!==null;)t(d,p),p=p.sibling;return null}function r(d,p){for(d=new Map;p!==null;)p.key!==null?d.set(p.key,p):d.set(p.index,p),p=p.sibling;return d}function n(d,p){return d=Xr(d,p),d.index=0,d.sibling=null,d}function a(d,p,_){return d.index=_,e?(_=d.alternate,_!==null?(_=_.index,_<p?(d.flags|=2,p):_):(d.flags|=2,p)):(d.flags|=1048576,p)}function s(d){return e&&d.alternate===null&&(d.flags|=2),d}function o(d,p,_,S){return p===null||p.tag!==6?(p=Ku(_,d.mode,S),p.return=d,p):(p=n(p,_),p.return=d,p)}function l(d,p,_,S){var C=_.type;return C===pa?c(d,p,_.props.children,S,_.key):p!==null&&(p.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Rr&&Bf(C)===p.type)?(S=n(p,_.props),S.ref=cs(d,p,_),S.return=d,S):(S=fl(_.type,_.key,_.props,null,d.mode,S),S.ref=cs(d,p,_),S.return=d,S)}function u(d,p,_,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==_.containerInfo||p.stateNode.implementation!==_.implementation?(p=Zu(_,d.mode,S),p.return=d,p):(p=n(p,_.children||[]),p.return=d,p)}function c(d,p,_,S,C){return p===null||p.tag!==7?(p=An(_,d.mode,S,C),p.return=d,p):(p=n(p,_),p.return=d,p)}function h(d,p,_){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Ku(""+p,d.mode,_),p.return=d,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case fo:return _=fl(p.type,p.key,p.props,null,d.mode,_),_.ref=cs(d,null,p),_.return=d,_;case fa:return p=Zu(p,d.mode,_),p.return=d,p;case Rr:var S=p._init;return h(d,S(p._payload),_)}if(Es(p)||as(p))return p=An(p,d.mode,_,null),p.return=d,p;wo(d,p)}return null}function f(d,p,_,S){var C=p!==null?p.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return C!==null?null:o(d,p,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case fo:return _.key===C?l(d,p,_,S):null;case fa:return _.key===C?u(d,p,_,S):null;case Rr:return C=_._init,f(d,p,C(_._payload),S)}if(Es(_)||as(_))return C!==null?null:c(d,p,_,S,null);wo(d,_)}return null}function m(d,p,_,S,C){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(_)||null,o(p,d,""+S,C);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case fo:return d=d.get(S.key===null?_:S.key)||null,l(p,d,S,C);case fa:return d=d.get(S.key===null?_:S.key)||null,u(p,d,S,C);case Rr:var w=S._init;return m(d,p,_,w(S._payload),C)}if(Es(S)||as(S))return d=d.get(_)||null,c(p,d,S,C,null);wo(p,S)}return null}function x(d,p,_,S){for(var C=null,w=null,L=p,b=p=0,E=null;L!==null&&b<_.length;b++){L.index>b?(E=L,L=null):E=L.sibling;var T=f(d,L,_[b],S);if(T===null){L===null&&(L=E);break}e&&L&&T.alternate===null&&t(d,L),p=a(T,p,b),w===null?C=T:w.sibling=T,w=T,L=E}if(b===_.length)return i(d,L),ct&&pn(d,b),C;if(L===null){for(;b<_.length;b++)L=h(d,_[b],S),L!==null&&(p=a(L,p,b),w===null?C=L:w.sibling=L,w=L);return ct&&pn(d,b),C}for(L=r(d,L);b<_.length;b++)E=m(L,d,b,_[b],S),E!==null&&(e&&E.alternate!==null&&L.delete(E.key===null?b:E.key),p=a(E,p,b),w===null?C=E:w.sibling=E,w=E);return e&&L.forEach(function(B){return t(d,B)}),ct&&pn(d,b),C}function v(d,p,_,S){var C=as(_);if(typeof C!="function")throw Error(ne(150));if(_=C.call(_),_==null)throw Error(ne(151));for(var w=C=null,L=p,b=p=0,E=null,T=_.next();L!==null&&!T.done;b++,T=_.next()){L.index>b?(E=L,L=null):E=L.sibling;var B=f(d,L,T.value,S);if(B===null){L===null&&(L=E);break}e&&L&&B.alternate===null&&t(d,L),p=a(B,p,b),w===null?C=B:w.sibling=B,w=B,L=E}if(T.done)return i(d,L),ct&&pn(d,b),C;if(L===null){for(;!T.done;b++,T=_.next())T=h(d,T.value,S),T!==null&&(p=a(T,p,b),w===null?C=T:w.sibling=T,w=T);return ct&&pn(d,b),C}for(L=r(d,L);!T.done;b++,T=_.next())T=m(L,d,b,T.value,S),T!==null&&(e&&T.alternate!==null&&L.delete(T.key===null?b:T.key),p=a(T,p,b),w===null?C=T:w.sibling=T,w=T);return e&&L.forEach(function(Y){return t(d,Y)}),ct&&pn(d,b),C}function g(d,p,_,S){if(typeof _=="object"&&_!==null&&_.type===pa&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case fo:e:{for(var C=_.key,w=p;w!==null;){if(w.key===C){if(C=_.type,C===pa){if(w.tag===7){i(d,w.sibling),p=n(w,_.props.children),p.return=d,d=p;break e}}else if(w.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Rr&&Bf(C)===w.type){i(d,w.sibling),p=n(w,_.props),p.ref=cs(d,w,_),p.return=d,d=p;break e}i(d,w);break}else t(d,w);w=w.sibling}_.type===pa?(p=An(_.props.children,d.mode,S,_.key),p.return=d,d=p):(S=fl(_.type,_.key,_.props,null,d.mode,S),S.ref=cs(d,p,_),S.return=d,d=S)}return s(d);case fa:e:{for(w=_.key;p!==null;){if(p.key===w)if(p.tag===4&&p.stateNode.containerInfo===_.containerInfo&&p.stateNode.implementation===_.implementation){i(d,p.sibling),p=n(p,_.children||[]),p.return=d,d=p;break e}else{i(d,p);break}else t(d,p);p=p.sibling}p=Zu(_,d.mode,S),p.return=d,d=p}return s(d);case Rr:return w=_._init,g(d,p,w(_._payload),S)}if(Es(_))return x(d,p,_,S);if(as(_))return v(d,p,_,S);wo(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,p!==null&&p.tag===6?(i(d,p.sibling),p=n(p,_),p.return=d,d=p):(i(d,p),p=Ku(_,d.mode,S),p.return=d,d=p),s(d)):i(d,p)}return g}var Ba=mv(!0),gv=mv(!1),Pl=rn(null),Nl=null,Ea=null,mh=null;function gh(){mh=Ea=Nl=null}function vh(e){var t=Pl.current;lt(Pl),e._currentValue=t}function cd(e,t,i){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===i)break;e=e.return}}function Na(e,t){Nl=e,mh=Ea=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ii=!0),e.firstContext=null)}function bi(e){var t=e._currentValue;if(mh!==e)if(e={context:e,memoizedValue:t,next:null},Ea===null){if(Nl===null)throw Error(ne(308));Ea=e,Nl.dependencies={lanes:0,firstContext:e}}else Ea=Ea.next=e;return t}var Mn=null;function _h(e){Mn===null?Mn=[e]:Mn.push(e)}function vv(e,t,i,r){var n=t.interleaved;return n===null?(i.next=i,_h(t)):(i.next=n.next,n.next=i),t.interleaved=i,vr(e,r)}function vr(e,t){e.lanes|=t;var i=e.alternate;for(i!==null&&(i.lanes|=t),i=e,e=e.return;e!==null;)e.childLanes|=t,i=e.alternate,i!==null&&(i.childLanes|=t),i=e,e=e.return;return i.tag===3?i.stateNode:null}var Lr=!1;function xh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _v(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function pr(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Gr(e,t,i){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Ke&2){var n=r.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),r.pending=t,vr(e,i)}return n=r.interleaved,n===null?(t.next=t,_h(r)):(t.next=n.next,n.next=t),r.interleaved=t,vr(e,i)}function ol(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,i|=r,t.lanes=i,nh(e,i)}}function Hf(e,t){var i=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var n=null,a=null;if(i=i.firstBaseUpdate,i!==null){do{var s={eventTime:i.eventTime,lane:i.lane,tag:i.tag,payload:i.payload,callback:i.callback,next:null};a===null?n=a=s:a=a.next=s,i=i.next}while(i!==null);a===null?n=a=t:a=a.next=t}else n=a=t;i={baseState:r.baseState,firstBaseUpdate:n,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}function Ul(e,t,i,r){var n=e.updateQueue;Lr=!1;var a=n.firstBaseUpdate,s=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var l=o,u=l.next;l.next=null,s===null?a=u:s.next=u,s=l;var c=e.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==s&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(a!==null){var h=n.baseState;s=0,c=u=l=null,o=a;do{var f=o.lane,m=o.eventTime;if((r&f)===f){c!==null&&(c=c.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=e,v=o;switch(f=t,m=i,v.tag){case 1:if(x=v.payload,typeof x=="function"){h=x.call(m,h,f);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,f=typeof x=="function"?x.call(m,h,f):x,f==null)break e;h=pt({},h,f);break e;case 2:Lr=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,f=n.effects,f===null?n.effects=[o]:f.push(o))}else m={eventTime:m,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=m,l=h):c=c.next=m,s|=f;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;f=o,o=f.next,f.next=null,n.lastBaseUpdate=f,n.shared.pending=null}}while(!0);if(c===null&&(l=h),n.baseState=l,n.firstBaseUpdate=u,n.lastBaseUpdate=c,t=n.shared.interleaved,t!==null){n=t;do s|=n.lane,n=n.next;while(n!==t)}else a===null&&(n.shared.lanes=0);Un|=s,e.lanes=s,e.memoizedState=h}}function jf(e,t,i){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],n=r.callback;if(n!==null){if(r.callback=null,r=i,typeof n!="function")throw Error(ne(191,n));n.call(r)}}}var so={},Ji=rn(so),Xs=rn(so),$s=rn(so);function wn(e){if(e===so)throw Error(ne(174));return e}function yh(e,t){switch(nt($s,t),nt(Xs,e),nt(Ji,so),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Vc(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Vc(t,e)}lt(Ji),nt(Ji,t)}function Ha(){lt(Ji),lt(Xs),lt($s)}function xv(e){wn($s.current);var t=wn(Ji.current),i=Vc(t,e.type);t!==i&&(nt(Xs,e),nt(Ji,i))}function Sh(e){Xs.current===e&&(lt(Ji),lt(Xs))}var ht=rn(0);function Dl(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||i.data==="$?"||i.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vu=[];function Eh(){for(var e=0;e<Vu.length;e++)Vu[e]._workInProgressVersionPrimary=null;Vu.length=0}var ll=yr.ReactCurrentDispatcher,Wu=yr.ReactCurrentBatchConfig,Nn=0,ft=null,wt=null,Lt=null,Il=!1,Ls=!1,Ys=0,zy=0;function Ft(){throw Error(ne(321))}function Mh(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!Gi(e[i],t[i]))return!1;return!0}function wh(e,t,i,r,n,a){if(Nn=a,ft=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ll.current=e===null||e.memoizedState===null?Gy:Vy,e=i(r,n),Ls){a=0;do{if(Ls=!1,Ys=0,25<=a)throw Error(ne(301));a+=1,Lt=wt=null,t.updateQueue=null,ll.current=Wy,e=i(r,n)}while(Ls)}if(ll.current=Ol,t=wt!==null&&wt.next!==null,Nn=0,Lt=wt=ft=null,Il=!1,t)throw Error(ne(300));return e}function Th(){var e=Ys!==0;return Ys=0,e}function Yi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Lt===null?ft.memoizedState=Lt=e:Lt=Lt.next=e,Lt}function Ri(){if(wt===null){var e=ft.alternate;e=e!==null?e.memoizedState:null}else e=wt.next;var t=Lt===null?ft.memoizedState:Lt.next;if(t!==null)Lt=t,wt=e;else{if(e===null)throw Error(ne(310));wt=e,e={memoizedState:wt.memoizedState,baseState:wt.baseState,baseQueue:wt.baseQueue,queue:wt.queue,next:null},Lt===null?ft.memoizedState=Lt=e:Lt=Lt.next=e}return Lt}function qs(e,t){return typeof t=="function"?t(e):t}function Xu(e){var t=Ri(),i=t.queue;if(i===null)throw Error(ne(311));i.lastRenderedReducer=e;var r=wt,n=r.baseQueue,a=i.pending;if(a!==null){if(n!==null){var s=n.next;n.next=a.next,a.next=s}r.baseQueue=n=a,i.pending=null}if(n!==null){a=n.next,r=r.baseState;var o=s=null,l=null,u=a;do{var c=u.lane;if((Nn&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=h,s=r):l=l.next=h,ft.lanes|=c,Un|=c}u=u.next}while(u!==null&&u!==a);l===null?s=r:l.next=o,Gi(r,t.memoizedState)||(ii=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=l,i.lastRenderedState=r}if(e=i.interleaved,e!==null){n=e;do a=n.lane,ft.lanes|=a,Un|=a,n=n.next;while(n!==e)}else n===null&&(i.lanes=0);return[t.memoizedState,i.dispatch]}function $u(e){var t=Ri(),i=t.queue;if(i===null)throw Error(ne(311));i.lastRenderedReducer=e;var r=i.dispatch,n=i.pending,a=t.memoizedState;if(n!==null){i.pending=null;var s=n=n.next;do a=e(a,s.action),s=s.next;while(s!==n);Gi(a,t.memoizedState)||(ii=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),i.lastRenderedState=a}return[a,r]}function yv(){}function Sv(e,t){var i=ft,r=Ri(),n=t(),a=!Gi(r.memoizedState,n);if(a&&(r.memoizedState=n,ii=!0),r=r.queue,Ah(wv.bind(null,i,r,e),[e]),r.getSnapshot!==t||a||Lt!==null&&Lt.memoizedState.tag&1){if(i.flags|=2048,Ks(9,Mv.bind(null,i,r,n,t),void 0,null),Pt===null)throw Error(ne(349));Nn&30||Ev(i,t,n)}return n}function Ev(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=ft.updateQueue,t===null?(t={lastEffect:null,stores:null},ft.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function Mv(e,t,i,r){t.value=i,t.getSnapshot=r,Tv(t)&&Av(e)}function wv(e,t,i){return i(function(){Tv(t)&&Av(e)})}function Tv(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!Gi(e,i)}catch{return!0}}function Av(e){var t=vr(e,1);t!==null&&Hi(t,e,1,-1)}function Gf(e){var t=Yi();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qs,lastRenderedState:e},t.queue=e,e=e.dispatch=jy.bind(null,ft,e),[t.memoizedState,e]}function Ks(e,t,i,r){return e={tag:e,create:t,destroy:i,deps:r,next:null},t=ft.updateQueue,t===null?(t={lastEffect:null,stores:null},ft.updateQueue=t,t.lastEffect=e.next=e):(i=t.lastEffect,i===null?t.lastEffect=e.next=e:(r=i.next,i.next=e,e.next=r,t.lastEffect=e)),e}function Cv(){return Ri().memoizedState}function ul(e,t,i,r){var n=Yi();ft.flags|=e,n.memoizedState=Ks(1|t,i,void 0,r===void 0?null:r)}function ru(e,t,i,r){var n=Ri();r=r===void 0?null:r;var a=void 0;if(wt!==null){var s=wt.memoizedState;if(a=s.destroy,r!==null&&Mh(r,s.deps)){n.memoizedState=Ks(t,i,a,r);return}}ft.flags|=e,n.memoizedState=Ks(1|t,i,a,r)}function Vf(e,t){return ul(8390656,8,e,t)}function Ah(e,t){return ru(2048,8,e,t)}function bv(e,t){return ru(4,2,e,t)}function Rv(e,t){return ru(4,4,e,t)}function Lv(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Pv(e,t,i){return i=i!=null?i.concat([e]):null,ru(4,4,Lv.bind(null,t,e),i)}function Ch(){}function Nv(e,t){var i=Ri();t=t===void 0?null:t;var r=i.memoizedState;return r!==null&&t!==null&&Mh(t,r[1])?r[0]:(i.memoizedState=[e,t],e)}function Uv(e,t){var i=Ri();t=t===void 0?null:t;var r=i.memoizedState;return r!==null&&t!==null&&Mh(t,r[1])?r[0]:(e=e(),i.memoizedState=[e,t],e)}function Dv(e,t,i){return Nn&21?(Gi(i,t)||(i=zg(),ft.lanes|=i,Un|=i,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ii=!0),e.memoizedState=i)}function By(e,t){var i=et;et=i!==0&&4>i?i:4,e(!0);var r=Wu.transition;Wu.transition={};try{e(!1),t()}finally{et=i,Wu.transition=r}}function Iv(){return Ri().memoizedState}function Hy(e,t,i){var r=Wr(e);if(i={lane:r,action:i,hasEagerState:!1,eagerState:null,next:null},Ov(e))Fv(t,i);else if(i=vv(e,t,i,r),i!==null){var n=Jt();Hi(i,e,r,n),kv(i,t,r)}}function jy(e,t,i){var r=Wr(e),n={lane:r,action:i,hasEagerState:!1,eagerState:null,next:null};if(Ov(e))Fv(t,n);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,o=a(s,i);if(n.hasEagerState=!0,n.eagerState=o,Gi(o,s)){var l=t.interleaved;l===null?(n.next=n,_h(t)):(n.next=l.next,l.next=n),t.interleaved=n;return}}catch{}finally{}i=vv(e,t,n,r),i!==null&&(n=Jt(),Hi(i,e,r,n),kv(i,t,r))}}function Ov(e){var t=e.alternate;return e===ft||t!==null&&t===ft}function Fv(e,t){Ls=Il=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function kv(e,t,i){if(i&4194240){var r=t.lanes;r&=e.pendingLanes,i|=r,t.lanes=i,nh(e,i)}}var Ol={readContext:bi,useCallback:Ft,useContext:Ft,useEffect:Ft,useImperativeHandle:Ft,useInsertionEffect:Ft,useLayoutEffect:Ft,useMemo:Ft,useReducer:Ft,useRef:Ft,useState:Ft,useDebugValue:Ft,useDeferredValue:Ft,useTransition:Ft,useMutableSource:Ft,useSyncExternalStore:Ft,useId:Ft,unstable_isNewReconciler:!1},Gy={readContext:bi,useCallback:function(e,t){return Yi().memoizedState=[e,t===void 0?null:t],e},useContext:bi,useEffect:Vf,useImperativeHandle:function(e,t,i){return i=i!=null?i.concat([e]):null,ul(4194308,4,Lv.bind(null,t,e),i)},useLayoutEffect:function(e,t){return ul(4194308,4,e,t)},useInsertionEffect:function(e,t){return ul(4,2,e,t)},useMemo:function(e,t){var i=Yi();return t=t===void 0?null:t,e=e(),i.memoizedState=[e,t],e},useReducer:function(e,t,i){var r=Yi();return t=i!==void 0?i(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Hy.bind(null,ft,e),[r.memoizedState,e]},useRef:function(e){var t=Yi();return e={current:e},t.memoizedState=e},useState:Gf,useDebugValue:Ch,useDeferredValue:function(e){return Yi().memoizedState=e},useTransition:function(){var e=Gf(!1),t=e[0];return e=By.bind(null,e[1]),Yi().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,i){var r=ft,n=Yi();if(ct){if(i===void 0)throw Error(ne(407));i=i()}else{if(i=t(),Pt===null)throw Error(ne(349));Nn&30||Ev(r,t,i)}n.memoizedState=i;var a={value:i,getSnapshot:t};return n.queue=a,Vf(wv.bind(null,r,a,e),[e]),r.flags|=2048,Ks(9,Mv.bind(null,r,a,i,t),void 0,null),i},useId:function(){var e=Yi(),t=Pt.identifierPrefix;if(ct){var i=hr,r=dr;i=(r&~(1<<32-Bi(r)-1)).toString(32)+i,t=":"+t+"R"+i,i=Ys++,0<i&&(t+="H"+i.toString(32)),t+=":"}else i=zy++,t=":"+t+"r"+i.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Vy={readContext:bi,useCallback:Nv,useContext:bi,useEffect:Ah,useImperativeHandle:Pv,useInsertionEffect:bv,useLayoutEffect:Rv,useMemo:Uv,useReducer:Xu,useRef:Cv,useState:function(){return Xu(qs)},useDebugValue:Ch,useDeferredValue:function(e){var t=Ri();return Dv(t,wt.memoizedState,e)},useTransition:function(){var e=Xu(qs)[0],t=Ri().memoizedState;return[e,t]},useMutableSource:yv,useSyncExternalStore:Sv,useId:Iv,unstable_isNewReconciler:!1},Wy={readContext:bi,useCallback:Nv,useContext:bi,useEffect:Ah,useImperativeHandle:Pv,useInsertionEffect:bv,useLayoutEffect:Rv,useMemo:Uv,useReducer:$u,useRef:Cv,useState:function(){return $u(qs)},useDebugValue:Ch,useDeferredValue:function(e){var t=Ri();return wt===null?t.memoizedState=e:Dv(t,wt.memoizedState,e)},useTransition:function(){var e=$u(qs)[0],t=Ri().memoizedState;return[e,t]},useMutableSource:yv,useSyncExternalStore:Sv,useId:Iv,unstable_isNewReconciler:!1};function Di(e,t){if(e&&e.defaultProps){t=pt({},t),e=e.defaultProps;for(var i in e)t[i]===void 0&&(t[i]=e[i]);return t}return t}function dd(e,t,i,r){t=e.memoizedState,i=i(r,t),i=i==null?t:pt({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var nu={isMounted:function(e){return(e=e._reactInternals)?zn(e)===e:!1},enqueueSetState:function(e,t,i){e=e._reactInternals;var r=Jt(),n=Wr(e),a=pr(r,n);a.payload=t,i!=null&&(a.callback=i),t=Gr(e,a,n),t!==null&&(Hi(t,e,n,r),ol(t,e,n))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var r=Jt(),n=Wr(e),a=pr(r,n);a.tag=1,a.payload=t,i!=null&&(a.callback=i),t=Gr(e,a,n),t!==null&&(Hi(t,e,n,r),ol(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=Jt(),r=Wr(e),n=pr(i,r);n.tag=2,t!=null&&(n.callback=t),t=Gr(e,n,r),t!==null&&(Hi(t,e,r,i),ol(t,e,r))}};function Wf(e,t,i,r,n,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,s):t.prototype&&t.prototype.isPureReactComponent?!js(i,r)||!js(n,a):!0}function zv(e,t,i){var r=!1,n=Qr,a=t.contextType;return typeof a=="object"&&a!==null?a=bi(a):(n=ni(t)?Ln:Gt.current,r=t.contextTypes,a=(r=r!=null)?ka(e,n):Qr),t=new t(i,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=nu,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),t}function Xf(e,t,i,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,r),t.state!==e&&nu.enqueueReplaceState(t,t.state,null)}function hd(e,t,i,r){var n=e.stateNode;n.props=i,n.state=e.memoizedState,n.refs={},xh(e);var a=t.contextType;typeof a=="object"&&a!==null?n.context=bi(a):(a=ni(t)?Ln:Gt.current,n.context=ka(e,a)),n.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(dd(e,t,a,i),n.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(t=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),t!==n.state&&nu.enqueueReplaceState(n,n.state,null),Ul(e,i,n,r),n.state=e.memoizedState),typeof n.componentDidMount=="function"&&(e.flags|=4194308)}function ja(e,t){try{var i="",r=t;do i+=xx(r),r=r.return;while(r);var n=i}catch(a){n=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:n,digest:null}}function Yu(e,t,i){return{value:e,source:null,stack:i??null,digest:t??null}}function fd(e,t){try{console.error(t.value)}catch(i){setTimeout(function(){throw i})}}var Xy=typeof WeakMap=="function"?WeakMap:Map;function Bv(e,t,i){i=pr(-1,i),i.tag=3,i.payload={element:null};var r=t.value;return i.callback=function(){kl||(kl=!0,Md=r),fd(e,t)},i}function Hv(e,t,i){i=pr(-1,i),i.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var n=t.value;i.payload=function(){return r(n)},i.callback=function(){fd(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(i.callback=function(){fd(e,t),typeof r!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),i}function $f(e,t,i){var r=e.pingCache;if(r===null){r=e.pingCache=new Xy;var n=new Set;r.set(t,n)}else n=r.get(t),n===void 0&&(n=new Set,r.set(t,n));n.has(i)||(n.add(i),e=sS.bind(null,e,t,i),t.then(e,e))}function Yf(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function qf(e,t,i,r,n){return e.mode&1?(e.flags|=65536,e.lanes=n,e):(e===t?e.flags|=65536:(e.flags|=128,i.flags|=131072,i.flags&=-52805,i.tag===1&&(i.alternate===null?i.tag=17:(t=pr(-1,1),t.tag=2,Gr(i,t,1))),i.lanes|=1),e)}var $y=yr.ReactCurrentOwner,ii=!1;function Xt(e,t,i,r){t.child=e===null?gv(t,null,i,r):Ba(t,e.child,i,r)}function Kf(e,t,i,r,n){i=i.render;var a=t.ref;return Na(t,n),r=wh(e,t,i,r,a,n),i=Th(),e!==null&&!ii?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n,_r(e,t,n)):(ct&&i&&hh(t),t.flags|=1,Xt(e,t,r,n),t.child)}function Zf(e,t,i,r,n){if(e===null){var a=i.type;return typeof a=="function"&&!Ih(a)&&a.defaultProps===void 0&&i.compare===null&&i.defaultProps===void 0?(t.tag=15,t.type=a,jv(e,t,a,r,n)):(e=fl(i.type,null,r,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&n)){var s=a.memoizedProps;if(i=i.compare,i=i!==null?i:js,i(s,r)&&e.ref===t.ref)return _r(e,t,n)}return t.flags|=1,e=Xr(a,r),e.ref=t.ref,e.return=t,t.child=e}function jv(e,t,i,r,n){if(e!==null){var a=e.memoizedProps;if(js(a,r)&&e.ref===t.ref)if(ii=!1,t.pendingProps=r=a,(e.lanes&n)!==0)e.flags&131072&&(ii=!0);else return t.lanes=e.lanes,_r(e,t,n)}return pd(e,t,i,r,n)}function Gv(e,t,i){var r=t.pendingProps,n=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},nt(wa,ci),ci|=i;else{if(!(i&1073741824))return e=a!==null?a.baseLanes|i:i,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,nt(wa,ci),ci|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:i,nt(wa,ci),ci|=r}else a!==null?(r=a.baseLanes|i,t.memoizedState=null):r=i,nt(wa,ci),ci|=r;return Xt(e,t,n,i),t.child}function Vv(e,t){var i=t.ref;(e===null&&i!==null||e!==null&&e.ref!==i)&&(t.flags|=512,t.flags|=2097152)}function pd(e,t,i,r,n){var a=ni(i)?Ln:Gt.current;return a=ka(t,a),Na(t,n),i=wh(e,t,i,r,a,n),r=Th(),e!==null&&!ii?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n,_r(e,t,n)):(ct&&r&&hh(t),t.flags|=1,Xt(e,t,i,n),t.child)}function Jf(e,t,i,r,n){if(ni(i)){var a=!0;bl(t)}else a=!1;if(Na(t,n),t.stateNode===null)cl(e,t),zv(t,i,r),hd(t,i,r,n),r=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var l=s.context,u=i.contextType;typeof u=="object"&&u!==null?u=bi(u):(u=ni(i)?Ln:Gt.current,u=ka(t,u));var c=i.getDerivedStateFromProps,h=typeof c=="function"||typeof s.getSnapshotBeforeUpdate=="function";h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==r||l!==u)&&Xf(t,s,r,u),Lr=!1;var f=t.memoizedState;s.state=f,Ul(t,r,s,n),l=t.memoizedState,o!==r||f!==l||ri.current||Lr?(typeof c=="function"&&(dd(t,i,c,r),l=t.memoizedState),(o=Lr||Wf(t,i,o,r,f,l,u))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),s.props=r,s.state=l,s.context=u,r=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,_v(e,t),o=t.memoizedProps,u=t.type===t.elementType?o:Di(t.type,o),s.props=u,h=t.pendingProps,f=s.context,l=i.contextType,typeof l=="object"&&l!==null?l=bi(l):(l=ni(i)?Ln:Gt.current,l=ka(t,l));var m=i.getDerivedStateFromProps;(c=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==h||f!==l)&&Xf(t,s,r,l),Lr=!1,f=t.memoizedState,s.state=f,Ul(t,r,s,n);var x=t.memoizedState;o!==h||f!==x||ri.current||Lr?(typeof m=="function"&&(dd(t,i,m,r),x=t.memoizedState),(u=Lr||Wf(t,i,u,r,f,x,l)||!1)?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,x,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,x,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),s.props=r,s.state=x,s.context=l,r=u):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return md(e,t,i,r,a,n)}function md(e,t,i,r,n,a){Vv(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return n&&Ff(t,i,!1),_r(e,t,a);r=t.stateNode,$y.current=t;var o=s&&typeof i.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Ba(t,e.child,null,a),t.child=Ba(t,null,o,a)):Xt(e,t,o,a),t.memoizedState=r.state,n&&Ff(t,i,!0),t.child}function Wv(e){var t=e.stateNode;t.pendingContext?Of(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Of(e,t.context,!1),yh(e,t.containerInfo)}function Qf(e,t,i,r,n){return za(),ph(n),t.flags|=256,Xt(e,t,i,r),t.child}var gd={dehydrated:null,treeContext:null,retryLane:0};function vd(e){return{baseLanes:e,cachePool:null,transitions:null}}function Xv(e,t,i){var r=t.pendingProps,n=ht.current,a=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(n&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(n|=1),nt(ht,n&1),e===null)return ud(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,a?(r=t.mode,a=t.child,s={mode:"hidden",children:s},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=ou(s,r,0,null),e=An(e,r,i,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=vd(i),t.memoizedState=gd,e):bh(t,s));if(n=e.memoizedState,n!==null&&(o=n.dehydrated,o!==null))return Yy(e,t,s,r,o,n,i);if(a){a=r.fallback,s=t.mode,n=e.child,o=n.sibling;var l={mode:"hidden",children:r.children};return!(s&1)&&t.child!==n?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=Xr(n,l),r.subtreeFlags=n.subtreeFlags&14680064),o!==null?a=Xr(o,a):(a=An(a,s,i,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,s=e.child.memoizedState,s=s===null?vd(i):{baseLanes:s.baseLanes|i,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~i,t.memoizedState=gd,r}return a=e.child,e=a.sibling,r=Xr(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=i),r.return=t,r.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=r,t.memoizedState=null,r}function bh(e,t){return t=ou({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function To(e,t,i,r){return r!==null&&ph(r),Ba(t,e.child,null,i),e=bh(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Yy(e,t,i,r,n,a,s){if(i)return t.flags&256?(t.flags&=-257,r=Yu(Error(ne(422))),To(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,n=t.mode,r=ou({mode:"visible",children:r.children},n,0,null),a=An(a,n,s,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&Ba(t,e.child,null,s),t.child.memoizedState=vd(s),t.memoizedState=gd,a);if(!(t.mode&1))return To(e,t,s,null);if(n.data==="$!"){if(r=n.nextSibling&&n.nextSibling.dataset,r)var o=r.dgst;return r=o,a=Error(ne(419)),r=Yu(a,r,void 0),To(e,t,s,r)}if(o=(s&e.childLanes)!==0,ii||o){if(r=Pt,r!==null){switch(s&-s){case 4:n=2;break;case 16:n=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:n=32;break;case 536870912:n=268435456;break;default:n=0}n=n&(r.suspendedLanes|s)?0:n,n!==0&&n!==a.retryLane&&(a.retryLane=n,vr(e,n),Hi(r,e,n,-1))}return Dh(),r=Yu(Error(ne(421))),To(e,t,s,r)}return n.data==="$?"?(t.flags|=128,t.child=e.child,t=oS.bind(null,e),n._reactRetry=t,null):(e=a.treeContext,hi=jr(n.nextSibling),pi=t,ct=!0,Oi=null,e!==null&&(Ei[Mi++]=dr,Ei[Mi++]=hr,Ei[Mi++]=Pn,dr=e.id,hr=e.overflow,Pn=t),t=bh(t,r.children),t.flags|=4096,t)}function ep(e,t,i){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),cd(e.return,t,i)}function qu(e,t,i,r,n){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:n}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=i,a.tailMode=n)}function $v(e,t,i){var r=t.pendingProps,n=r.revealOrder,a=r.tail;if(Xt(e,t,r.children,i),r=ht.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ep(e,i,t);else if(e.tag===19)ep(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(nt(ht,r),!(t.mode&1))t.memoizedState=null;else switch(n){case"forwards":for(i=t.child,n=null;i!==null;)e=i.alternate,e!==null&&Dl(e)===null&&(n=i),i=i.sibling;i=n,i===null?(n=t.child,t.child=null):(n=i.sibling,i.sibling=null),qu(t,!1,n,i,a);break;case"backwards":for(i=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Dl(e)===null){t.child=n;break}e=n.sibling,n.sibling=i,i=n,n=e}qu(t,!0,i,null,a);break;case"together":qu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function cl(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function _r(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),Un|=t.lanes,!(i&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(ne(153));if(t.child!==null){for(e=t.child,i=Xr(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Xr(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function qy(e,t,i){switch(t.tag){case 3:Wv(t),za();break;case 5:xv(t);break;case 1:ni(t.type)&&bl(t);break;case 4:yh(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,n=t.memoizedProps.value;nt(Pl,r._currentValue),r._currentValue=n;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(nt(ht,ht.current&1),t.flags|=128,null):i&t.child.childLanes?Xv(e,t,i):(nt(ht,ht.current&1),e=_r(e,t,i),e!==null?e.sibling:null);nt(ht,ht.current&1);break;case 19:if(r=(i&t.childLanes)!==0,e.flags&128){if(r)return $v(e,t,i);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),nt(ht,ht.current),r)break;return null;case 22:case 23:return t.lanes=0,Gv(e,t,i)}return _r(e,t,i)}var Yv,_d,qv,Kv;Yv=function(e,t){for(var i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return;i=i.return}i.sibling.return=i.return,i=i.sibling}};_d=function(){};qv=function(e,t,i,r){var n=e.memoizedProps;if(n!==r){e=t.stateNode,wn(Ji.current);var a=null;switch(i){case"input":n=Bc(e,n),r=Bc(e,r),a=[];break;case"select":n=pt({},n,{value:void 0}),r=pt({},r,{value:void 0}),a=[];break;case"textarea":n=Gc(e,n),r=Gc(e,r),a=[];break;default:typeof n.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Al)}Wc(i,r);var s;i=null;for(u in n)if(!r.hasOwnProperty(u)&&n.hasOwnProperty(u)&&n[u]!=null)if(u==="style"){var o=n[u];for(s in o)o.hasOwnProperty(s)&&(i||(i={}),i[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Is.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in r){var l=r[u];if(o=n!=null?n[u]:void 0,r.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(s in o)!o.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(i||(i={}),i[s]="");for(s in l)l.hasOwnProperty(s)&&o[s]!==l[s]&&(i||(i={}),i[s]=l[s])}else i||(a||(a=[]),a.push(u,i)),i=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(a=a||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Is.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&st("scroll",e),a||o===l||(a=[])):(a=a||[]).push(u,l))}i&&(a=a||[]).push("style",i);var u=a;(t.updateQueue=u)&&(t.flags|=4)}};Kv=function(e,t,i,r){i!==r&&(t.flags|=4)};function ds(e,t){if(!ct)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function kt(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,r=0;if(t)for(var n=e.child;n!==null;)i|=n.lanes|n.childLanes,r|=n.subtreeFlags&14680064,r|=n.flags&14680064,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)i|=n.lanes|n.childLanes,r|=n.subtreeFlags,r|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=r,e.childLanes=i,t}function Ky(e,t,i){var r=t.pendingProps;switch(fh(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kt(t),null;case 1:return ni(t.type)&&Cl(),kt(t),null;case 3:return r=t.stateNode,Ha(),lt(ri),lt(Gt),Eh(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Mo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Oi!==null&&(Ad(Oi),Oi=null))),_d(e,t),kt(t),null;case 5:Sh(t);var n=wn($s.current);if(i=t.type,e!==null&&t.stateNode!=null)qv(e,t,i,r,n),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(ne(166));return kt(t),null}if(e=wn(Ji.current),Mo(t)){r=t.stateNode,i=t.type;var a=t.memoizedProps;switch(r[Ki]=t,r[Ws]=a,e=(t.mode&1)!==0,i){case"dialog":st("cancel",r),st("close",r);break;case"iframe":case"object":case"embed":st("load",r);break;case"video":case"audio":for(n=0;n<ws.length;n++)st(ws[n],r);break;case"source":st("error",r);break;case"img":case"image":case"link":st("error",r),st("load",r);break;case"details":st("toggle",r);break;case"input":uf(r,a),st("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},st("invalid",r);break;case"textarea":df(r,a),st("invalid",r)}Wc(i,a),n=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?r.textContent!==o&&(a.suppressHydrationWarning!==!0&&Eo(r.textContent,o,e),n=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&Eo(r.textContent,o,e),n=["children",""+o]):Is.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&st("scroll",r)}switch(i){case"input":po(r),cf(r,a,!0);break;case"textarea":po(r),hf(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=Al)}r=n,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=n.nodeType===9?n:n.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=wg(i)),e==="http://www.w3.org/1999/xhtml"?i==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(i,{is:r.is}):(e=s.createElement(i),i==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,i),e[Ki]=t,e[Ws]=r,Yv(e,t,!1,!1),t.stateNode=e;e:{switch(s=Xc(i,r),i){case"dialog":st("cancel",e),st("close",e),n=r;break;case"iframe":case"object":case"embed":st("load",e),n=r;break;case"video":case"audio":for(n=0;n<ws.length;n++)st(ws[n],e);n=r;break;case"source":st("error",e),n=r;break;case"img":case"image":case"link":st("error",e),st("load",e),n=r;break;case"details":st("toggle",e),n=r;break;case"input":uf(e,r),n=Bc(e,r),st("invalid",e);break;case"option":n=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},n=pt({},r,{value:void 0}),st("invalid",e);break;case"textarea":df(e,r),n=Gc(e,r),st("invalid",e);break;default:n=r}Wc(i,n),o=n;for(a in o)if(o.hasOwnProperty(a)){var l=o[a];a==="style"?Cg(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Tg(e,l)):a==="children"?typeof l=="string"?(i!=="textarea"||l!=="")&&Os(e,l):typeof l=="number"&&Os(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Is.hasOwnProperty(a)?l!=null&&a==="onScroll"&&st("scroll",e):l!=null&&Jd(e,a,l,s))}switch(i){case"input":po(e),cf(e,r,!1);break;case"textarea":po(e),hf(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Jr(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?ba(e,!!r.multiple,a,!1):r.defaultValue!=null&&ba(e,!!r.multiple,r.defaultValue,!0);break;default:typeof n.onClick=="function"&&(e.onclick=Al)}switch(i){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return kt(t),null;case 6:if(e&&t.stateNode!=null)Kv(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(ne(166));if(i=wn($s.current),wn(Ji.current),Mo(t)){if(r=t.stateNode,i=t.memoizedProps,r[Ki]=t,(a=r.nodeValue!==i)&&(e=pi,e!==null))switch(e.tag){case 3:Eo(r.nodeValue,i,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Eo(r.nodeValue,i,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(i.nodeType===9?i:i.ownerDocument).createTextNode(r),r[Ki]=t,t.stateNode=r}return kt(t),null;case 13:if(lt(ht),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ct&&hi!==null&&t.mode&1&&!(t.flags&128))pv(),za(),t.flags|=98560,a=!1;else if(a=Mo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(ne(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(ne(317));a[Ki]=t}else za(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;kt(t),a=!1}else Oi!==null&&(Ad(Oi),Oi=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=i,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ht.current&1?Tt===0&&(Tt=3):Dh())),t.updateQueue!==null&&(t.flags|=4),kt(t),null);case 4:return Ha(),_d(e,t),e===null&&Gs(t.stateNode.containerInfo),kt(t),null;case 10:return vh(t.type._context),kt(t),null;case 17:return ni(t.type)&&Cl(),kt(t),null;case 19:if(lt(ht),a=t.memoizedState,a===null)return kt(t),null;if(r=(t.flags&128)!==0,s=a.rendering,s===null)if(r)ds(a,!1);else{if(Tt!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Dl(e),s!==null){for(t.flags|=128,ds(a,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=i,i=t.child;i!==null;)a=i,e=r,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),i=i.sibling;return nt(ht,ht.current&1|2),t.child}e=e.sibling}a.tail!==null&&xt()>Ga&&(t.flags|=128,r=!0,ds(a,!1),t.lanes=4194304)}else{if(!r)if(e=Dl(s),e!==null){if(t.flags|=128,r=!0,i=e.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),ds(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!ct)return kt(t),null}else 2*xt()-a.renderingStartTime>Ga&&i!==1073741824&&(t.flags|=128,r=!0,ds(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(i=a.last,i!==null?i.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=xt(),t.sibling=null,i=ht.current,nt(ht,r?i&1|2:i&1),t):(kt(t),null);case 22:case 23:return Uh(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ci&1073741824&&(kt(t),t.subtreeFlags&6&&(t.flags|=8192)):kt(t),null;case 24:return null;case 25:return null}throw Error(ne(156,t.tag))}function Zy(e,t){switch(fh(t),t.tag){case 1:return ni(t.type)&&Cl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ha(),lt(ri),lt(Gt),Eh(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Sh(t),null;case 13:if(lt(ht),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(ne(340));za()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return lt(ht),null;case 4:return Ha(),null;case 10:return vh(t.type._context),null;case 22:case 23:return Uh(),null;case 24:return null;default:return null}}var Ao=!1,Ht=!1,Jy=typeof WeakSet=="function"?WeakSet:Set,ve=null;function Ma(e,t){var i=e.ref;if(i!==null)if(typeof i=="function")try{i(null)}catch(r){mt(e,t,r)}else i.current=null}function xd(e,t,i){try{i()}catch(r){mt(e,t,r)}}var tp=!1;function Qy(e,t){if(id=Ml,e=tv(),dh(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var n=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{i.nodeType,a.nodeType}catch{i=null;break e}var s=0,o=-1,l=-1,u=0,c=0,h=e,f=null;t:for(;;){for(var m;h!==i||n!==0&&h.nodeType!==3||(o=s+n),h!==a||r!==0&&h.nodeType!==3||(l=s+r),h.nodeType===3&&(s+=h.nodeValue.length),(m=h.firstChild)!==null;)f=h,h=m;for(;;){if(h===e)break t;if(f===i&&++u===n&&(o=s),f===a&&++c===r&&(l=s),(m=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=m}i=o===-1||l===-1?null:{start:o,end:l}}else i=null}i=i||{start:0,end:0}}else i=null;for(rd={focusedElem:e,selectionRange:i},Ml=!1,ve=t;ve!==null;)if(t=ve,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ve=e;else for(;ve!==null;){t=ve;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var v=x.memoizedProps,g=x.memoizedState,d=t.stateNode,p=d.getSnapshotBeforeUpdate(t.elementType===t.type?v:Di(t.type,v),g);d.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var _=t.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ne(163))}}catch(S){mt(t,t.return,S)}if(e=t.sibling,e!==null){e.return=t.return,ve=e;break}ve=t.return}return x=tp,tp=!1,x}function Ps(e,t,i){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var n=r=r.next;do{if((n.tag&e)===e){var a=n.destroy;n.destroy=void 0,a!==void 0&&xd(t,i,a)}n=n.next}while(n!==r)}}function au(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var i=t=t.next;do{if((i.tag&e)===e){var r=i.create;i.destroy=r()}i=i.next}while(i!==t)}}function yd(e){var t=e.ref;if(t!==null){var i=e.stateNode;switch(e.tag){case 5:e=i;break;default:e=i}typeof t=="function"?t(e):t.current=e}}function Zv(e){var t=e.alternate;t!==null&&(e.alternate=null,Zv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ki],delete t[Ws],delete t[sd],delete t[Iy],delete t[Oy])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Jv(e){return e.tag===5||e.tag===3||e.tag===4}function ip(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Sd(e,t,i){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?i.nodeType===8?i.parentNode.insertBefore(e,t):i.insertBefore(e,t):(i.nodeType===8?(t=i.parentNode,t.insertBefore(e,i)):(t=i,t.appendChild(e)),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Al));else if(r!==4&&(e=e.child,e!==null))for(Sd(e,t,i),e=e.sibling;e!==null;)Sd(e,t,i),e=e.sibling}function Ed(e,t,i){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ed(e,t,i),e=e.sibling;e!==null;)Ed(e,t,i),e=e.sibling}var Nt=null,Ii=!1;function Er(e,t,i){for(i=i.child;i!==null;)Qv(e,t,i),i=i.sibling}function Qv(e,t,i){if(Zi&&typeof Zi.onCommitFiberUnmount=="function")try{Zi.onCommitFiberUnmount(Zl,i)}catch{}switch(i.tag){case 5:Ht||Ma(i,t);case 6:var r=Nt,n=Ii;Nt=null,Er(e,t,i),Nt=r,Ii=n,Nt!==null&&(Ii?(e=Nt,i=i.stateNode,e.nodeType===8?e.parentNode.removeChild(i):e.removeChild(i)):Nt.removeChild(i.stateNode));break;case 18:Nt!==null&&(Ii?(e=Nt,i=i.stateNode,e.nodeType===8?ju(e.parentNode,i):e.nodeType===1&&ju(e,i),Bs(e)):ju(Nt,i.stateNode));break;case 4:r=Nt,n=Ii,Nt=i.stateNode.containerInfo,Ii=!0,Er(e,t,i),Nt=r,Ii=n;break;case 0:case 11:case 14:case 15:if(!Ht&&(r=i.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){n=r=r.next;do{var a=n,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&xd(i,t,s),n=n.next}while(n!==r)}Er(e,t,i);break;case 1:if(!Ht&&(Ma(i,t),r=i.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=i.memoizedProps,r.state=i.memoizedState,r.componentWillUnmount()}catch(o){mt(i,t,o)}Er(e,t,i);break;case 21:Er(e,t,i);break;case 22:i.mode&1?(Ht=(r=Ht)||i.memoizedState!==null,Er(e,t,i),Ht=r):Er(e,t,i);break;default:Er(e,t,i)}}function rp(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var i=e.stateNode;i===null&&(i=e.stateNode=new Jy),t.forEach(function(r){var n=lS.bind(null,e,r);i.has(r)||(i.add(r),r.then(n,n))})}}function Li(e,t){var i=t.deletions;if(i!==null)for(var r=0;r<i.length;r++){var n=i[r];try{var a=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:Nt=o.stateNode,Ii=!1;break e;case 3:Nt=o.stateNode.containerInfo,Ii=!0;break e;case 4:Nt=o.stateNode.containerInfo,Ii=!0;break e}o=o.return}if(Nt===null)throw Error(ne(160));Qv(a,s,n),Nt=null,Ii=!1;var l=n.alternate;l!==null&&(l.return=null),n.return=null}catch(u){mt(n,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)e_(t,e),t=t.sibling}function e_(e,t){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Li(t,e),$i(e),r&4){try{Ps(3,e,e.return),au(3,e)}catch(v){mt(e,e.return,v)}try{Ps(5,e,e.return)}catch(v){mt(e,e.return,v)}}break;case 1:Li(t,e),$i(e),r&512&&i!==null&&Ma(i,i.return);break;case 5:if(Li(t,e),$i(e),r&512&&i!==null&&Ma(i,i.return),e.flags&32){var n=e.stateNode;try{Os(n,"")}catch(v){mt(e,e.return,v)}}if(r&4&&(n=e.stateNode,n!=null)){var a=e.memoizedProps,s=i!==null?i.memoizedProps:a,o=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&Eg(n,a),Xc(o,s);var u=Xc(o,a);for(s=0;s<l.length;s+=2){var c=l[s],h=l[s+1];c==="style"?Cg(n,h):c==="dangerouslySetInnerHTML"?Tg(n,h):c==="children"?Os(n,h):Jd(n,c,h,u)}switch(o){case"input":Hc(n,a);break;case"textarea":Mg(n,a);break;case"select":var f=n._wrapperState.wasMultiple;n._wrapperState.wasMultiple=!!a.multiple;var m=a.value;m!=null?ba(n,!!a.multiple,m,!1):f!==!!a.multiple&&(a.defaultValue!=null?ba(n,!!a.multiple,a.defaultValue,!0):ba(n,!!a.multiple,a.multiple?[]:"",!1))}n[Ws]=a}catch(v){mt(e,e.return,v)}}break;case 6:if(Li(t,e),$i(e),r&4){if(e.stateNode===null)throw Error(ne(162));n=e.stateNode,a=e.memoizedProps;try{n.nodeValue=a}catch(v){mt(e,e.return,v)}}break;case 3:if(Li(t,e),$i(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{Bs(t.containerInfo)}catch(v){mt(e,e.return,v)}break;case 4:Li(t,e),$i(e);break;case 13:Li(t,e),$i(e),n=e.child,n.flags&8192&&(a=n.memoizedState!==null,n.stateNode.isHidden=a,!a||n.alternate!==null&&n.alternate.memoizedState!==null||(Ph=xt())),r&4&&rp(e);break;case 22:if(c=i!==null&&i.memoizedState!==null,e.mode&1?(Ht=(u=Ht)||c,Li(t,e),Ht=u):Li(t,e),$i(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!c&&e.mode&1)for(ve=e,c=e.child;c!==null;){for(h=ve=c;ve!==null;){switch(f=ve,m=f.child,f.tag){case 0:case 11:case 14:case 15:Ps(4,f,f.return);break;case 1:Ma(f,f.return);var x=f.stateNode;if(typeof x.componentWillUnmount=="function"){r=f,i=f.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(v){mt(r,i,v)}}break;case 5:Ma(f,f.return);break;case 22:if(f.memoizedState!==null){ap(h);continue}}m!==null?(m.return=f,ve=m):ap(h)}c=c.sibling}e:for(c=null,h=e;;){if(h.tag===5){if(c===null){c=h;try{n=h.stateNode,u?(a=n.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=h.stateNode,l=h.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Ag("display",s))}catch(v){mt(e,e.return,v)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(v){mt(e,e.return,v)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Li(t,e),$i(e),r&4&&rp(e);break;case 21:break;default:Li(t,e),$i(e)}}function $i(e){var t=e.flags;if(t&2){try{e:{for(var i=e.return;i!==null;){if(Jv(i)){var r=i;break e}i=i.return}throw Error(ne(160))}switch(r.tag){case 5:var n=r.stateNode;r.flags&32&&(Os(n,""),r.flags&=-33);var a=ip(e);Ed(e,a,n);break;case 3:case 4:var s=r.stateNode.containerInfo,o=ip(e);Sd(e,o,s);break;default:throw Error(ne(161))}}catch(l){mt(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function eS(e,t,i){ve=e,t_(e)}function t_(e,t,i){for(var r=(e.mode&1)!==0;ve!==null;){var n=ve,a=n.child;if(n.tag===22&&r){var s=n.memoizedState!==null||Ao;if(!s){var o=n.alternate,l=o!==null&&o.memoizedState!==null||Ht;o=Ao;var u=Ht;if(Ao=s,(Ht=l)&&!u)for(ve=n;ve!==null;)s=ve,l=s.child,s.tag===22&&s.memoizedState!==null?sp(n):l!==null?(l.return=s,ve=l):sp(n);for(;a!==null;)ve=a,t_(a),a=a.sibling;ve=n,Ao=o,Ht=u}np(e)}else n.subtreeFlags&8772&&a!==null?(a.return=n,ve=a):np(e)}}function np(e){for(;ve!==null;){var t=ve;if(t.flags&8772){var i=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ht||au(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ht)if(i===null)r.componentDidMount();else{var n=t.elementType===t.type?i.memoizedProps:Di(t.type,i.memoizedProps);r.componentDidUpdate(n,i.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&jf(t,a,r);break;case 3:var s=t.updateQueue;if(s!==null){if(i=null,t.child!==null)switch(t.child.tag){case 5:i=t.child.stateNode;break;case 1:i=t.child.stateNode}jf(t,s,i)}break;case 5:var o=t.stateNode;if(i===null&&t.flags&4){i=o;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&i.focus();break;case"img":l.src&&(i.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Bs(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ne(163))}Ht||t.flags&512&&yd(t)}catch(f){mt(t,t.return,f)}}if(t===e){ve=null;break}if(i=t.sibling,i!==null){i.return=t.return,ve=i;break}ve=t.return}}function ap(e){for(;ve!==null;){var t=ve;if(t===e){ve=null;break}var i=t.sibling;if(i!==null){i.return=t.return,ve=i;break}ve=t.return}}function sp(e){for(;ve!==null;){var t=ve;try{switch(t.tag){case 0:case 11:case 15:var i=t.return;try{au(4,t)}catch(l){mt(t,i,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var n=t.return;try{r.componentDidMount()}catch(l){mt(t,n,l)}}var a=t.return;try{yd(t)}catch(l){mt(t,a,l)}break;case 5:var s=t.return;try{yd(t)}catch(l){mt(t,s,l)}}}catch(l){mt(t,t.return,l)}if(t===e){ve=null;break}var o=t.sibling;if(o!==null){o.return=t.return,ve=o;break}ve=t.return}}var tS=Math.ceil,Fl=yr.ReactCurrentDispatcher,Rh=yr.ReactCurrentOwner,Ci=yr.ReactCurrentBatchConfig,Ke=0,Pt=null,Et=null,Ut=0,ci=0,wa=rn(0),Tt=0,Zs=null,Un=0,su=0,Lh=0,Ns=null,ti=null,Ph=0,Ga=1/0,or=null,kl=!1,Md=null,Vr=null,Co=!1,Ir=null,zl=0,Us=0,wd=null,dl=-1,hl=0;function Jt(){return Ke&6?xt():dl!==-1?dl:dl=xt()}function Wr(e){return e.mode&1?Ke&2&&Ut!==0?Ut&-Ut:ky.transition!==null?(hl===0&&(hl=zg()),hl):(e=et,e!==0||(e=window.event,e=e===void 0?16:Xg(e.type)),e):1}function Hi(e,t,i,r){if(50<Us)throw Us=0,wd=null,Error(ne(185));ro(e,i,r),(!(Ke&2)||e!==Pt)&&(e===Pt&&(!(Ke&2)&&(su|=i),Tt===4&&Ur(e,Ut)),ai(e,r),i===1&&Ke===0&&!(t.mode&1)&&(Ga=xt()+500,iu&&nn()))}function ai(e,t){var i=e.callbackNode;kx(e,t);var r=El(e,e===Pt?Ut:0);if(r===0)i!==null&&mf(i),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(i!=null&&mf(i),t===1)e.tag===0?Fy(op.bind(null,e)):dv(op.bind(null,e)),Uy(function(){!(Ke&6)&&nn()}),i=null;else{switch(Bg(r)){case 1:i=rh;break;case 4:i=Fg;break;case 16:i=Sl;break;case 536870912:i=kg;break;default:i=Sl}i=u_(i,i_.bind(null,e))}e.callbackPriority=t,e.callbackNode=i}}function i_(e,t){if(dl=-1,hl=0,Ke&6)throw Error(ne(327));var i=e.callbackNode;if(Ua()&&e.callbackNode!==i)return null;var r=El(e,e===Pt?Ut:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Bl(e,r);else{t=r;var n=Ke;Ke|=2;var a=n_();(Pt!==e||Ut!==t)&&(or=null,Ga=xt()+500,Tn(e,t));do try{nS();break}catch(o){r_(e,o)}while(!0);gh(),Fl.current=a,Ke=n,Et!==null?t=0:(Pt=null,Ut=0,t=Tt)}if(t!==0){if(t===2&&(n=Zc(e),n!==0&&(r=n,t=Td(e,n))),t===1)throw i=Zs,Tn(e,0),Ur(e,r),ai(e,xt()),i;if(t===6)Ur(e,r);else{if(n=e.current.alternate,!(r&30)&&!iS(n)&&(t=Bl(e,r),t===2&&(a=Zc(e),a!==0&&(r=a,t=Td(e,a))),t===1))throw i=Zs,Tn(e,0),Ur(e,r),ai(e,xt()),i;switch(e.finishedWork=n,e.finishedLanes=r,t){case 0:case 1:throw Error(ne(345));case 2:mn(e,ti,or);break;case 3:if(Ur(e,r),(r&130023424)===r&&(t=Ph+500-xt(),10<t)){if(El(e,0)!==0)break;if(n=e.suspendedLanes,(n&r)!==r){Jt(),e.pingedLanes|=e.suspendedLanes&n;break}e.timeoutHandle=ad(mn.bind(null,e,ti,or),t);break}mn(e,ti,or);break;case 4:if(Ur(e,r),(r&4194240)===r)break;for(t=e.eventTimes,n=-1;0<r;){var s=31-Bi(r);a=1<<s,s=t[s],s>n&&(n=s),r&=~a}if(r=n,r=xt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*tS(r/1960))-r,10<r){e.timeoutHandle=ad(mn.bind(null,e,ti,or),r);break}mn(e,ti,or);break;case 5:mn(e,ti,or);break;default:throw Error(ne(329))}}}return ai(e,xt()),e.callbackNode===i?i_.bind(null,e):null}function Td(e,t){var i=Ns;return e.current.memoizedState.isDehydrated&&(Tn(e,t).flags|=256),e=Bl(e,t),e!==2&&(t=ti,ti=i,t!==null&&Ad(t)),e}function Ad(e){ti===null?ti=e:ti.push.apply(ti,e)}function iS(e){for(var t=e;;){if(t.flags&16384){var i=t.updateQueue;if(i!==null&&(i=i.stores,i!==null))for(var r=0;r<i.length;r++){var n=i[r],a=n.getSnapshot;n=n.value;try{if(!Gi(a(),n))return!1}catch{return!1}}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ur(e,t){for(t&=~Lh,t&=~su,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var i=31-Bi(t),r=1<<i;e[i]=-1,t&=~r}}function op(e){if(Ke&6)throw Error(ne(327));Ua();var t=El(e,0);if(!(t&1))return ai(e,xt()),null;var i=Bl(e,t);if(e.tag!==0&&i===2){var r=Zc(e);r!==0&&(t=r,i=Td(e,r))}if(i===1)throw i=Zs,Tn(e,0),Ur(e,t),ai(e,xt()),i;if(i===6)throw Error(ne(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,mn(e,ti,or),ai(e,xt()),null}function Nh(e,t){var i=Ke;Ke|=1;try{return e(t)}finally{Ke=i,Ke===0&&(Ga=xt()+500,iu&&nn())}}function Dn(e){Ir!==null&&Ir.tag===0&&!(Ke&6)&&Ua();var t=Ke;Ke|=1;var i=Ci.transition,r=et;try{if(Ci.transition=null,et=1,e)return e()}finally{et=r,Ci.transition=i,Ke=t,!(Ke&6)&&nn()}}function Uh(){ci=wa.current,lt(wa)}function Tn(e,t){e.finishedWork=null,e.finishedLanes=0;var i=e.timeoutHandle;if(i!==-1&&(e.timeoutHandle=-1,Ny(i)),Et!==null)for(i=Et.return;i!==null;){var r=i;switch(fh(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Cl();break;case 3:Ha(),lt(ri),lt(Gt),Eh();break;case 5:Sh(r);break;case 4:Ha();break;case 13:lt(ht);break;case 19:lt(ht);break;case 10:vh(r.type._context);break;case 22:case 23:Uh()}i=i.return}if(Pt=e,Et=e=Xr(e.current,null),Ut=ci=t,Tt=0,Zs=null,Lh=su=Un=0,ti=Ns=null,Mn!==null){for(t=0;t<Mn.length;t++)if(i=Mn[t],r=i.interleaved,r!==null){i.interleaved=null;var n=r.next,a=i.pending;if(a!==null){var s=a.next;a.next=n,r.next=s}i.pending=r}Mn=null}return e}function r_(e,t){do{var i=Et;try{if(gh(),ll.current=Ol,Il){for(var r=ft.memoizedState;r!==null;){var n=r.queue;n!==null&&(n.pending=null),r=r.next}Il=!1}if(Nn=0,Lt=wt=ft=null,Ls=!1,Ys=0,Rh.current=null,i===null||i.return===null){Tt=1,Zs=t,Et=null;break}e:{var a=e,s=i.return,o=i,l=t;if(t=Ut,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=Yf(s);if(m!==null){m.flags&=-257,qf(m,s,o,a,t),m.mode&1&&$f(a,u,t),t=m,l=u;var x=t.updateQueue;if(x===null){var v=new Set;v.add(l),t.updateQueue=v}else x.add(l);break e}else{if(!(t&1)){$f(a,u,t),Dh();break e}l=Error(ne(426))}}else if(ct&&o.mode&1){var g=Yf(s);if(g!==null){!(g.flags&65536)&&(g.flags|=256),qf(g,s,o,a,t),ph(ja(l,o));break e}}a=l=ja(l,o),Tt!==4&&(Tt=2),Ns===null?Ns=[a]:Ns.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var d=Bv(a,l,t);Hf(a,d);break e;case 1:o=l;var p=a.type,_=a.stateNode;if(!(a.flags&128)&&(typeof p.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Vr===null||!Vr.has(_)))){a.flags|=65536,t&=-t,a.lanes|=t;var S=Hv(a,o,t);Hf(a,S);break e}}a=a.return}while(a!==null)}s_(i)}catch(C){t=C,Et===i&&i!==null&&(Et=i=i.return);continue}break}while(!0)}function n_(){var e=Fl.current;return Fl.current=Ol,e===null?Ol:e}function Dh(){(Tt===0||Tt===3||Tt===2)&&(Tt=4),Pt===null||!(Un&268435455)&&!(su&268435455)||Ur(Pt,Ut)}function Bl(e,t){var i=Ke;Ke|=2;var r=n_();(Pt!==e||Ut!==t)&&(or=null,Tn(e,t));do try{rS();break}catch(n){r_(e,n)}while(!0);if(gh(),Ke=i,Fl.current=r,Et!==null)throw Error(ne(261));return Pt=null,Ut=0,Tt}function rS(){for(;Et!==null;)a_(Et)}function nS(){for(;Et!==null&&!Rx();)a_(Et)}function a_(e){var t=l_(e.alternate,e,ci);e.memoizedProps=e.pendingProps,t===null?s_(e):Et=t,Rh.current=null}function s_(e){var t=e;do{var i=t.alternate;if(e=t.return,t.flags&32768){if(i=Zy(i,t),i!==null){i.flags&=32767,Et=i;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Tt=6,Et=null;return}}else if(i=Ky(i,t,ci),i!==null){Et=i;return}if(t=t.sibling,t!==null){Et=t;return}Et=t=e}while(t!==null);Tt===0&&(Tt=5)}function mn(e,t,i){var r=et,n=Ci.transition;try{Ci.transition=null,et=1,aS(e,t,i,r)}finally{Ci.transition=n,et=r}return null}function aS(e,t,i,r){do Ua();while(Ir!==null);if(Ke&6)throw Error(ne(327));i=e.finishedWork;var n=e.finishedLanes;if(i===null)return null;if(e.finishedWork=null,e.finishedLanes=0,i===e.current)throw Error(ne(177));e.callbackNode=null,e.callbackPriority=0;var a=i.lanes|i.childLanes;if(zx(e,a),e===Pt&&(Et=Pt=null,Ut=0),!(i.subtreeFlags&2064)&&!(i.flags&2064)||Co||(Co=!0,u_(Sl,function(){return Ua(),null})),a=(i.flags&15990)!==0,i.subtreeFlags&15990||a){a=Ci.transition,Ci.transition=null;var s=et;et=1;var o=Ke;Ke|=4,Rh.current=null,Qy(e,i),e_(i,e),Ty(rd),Ml=!!id,rd=id=null,e.current=i,eS(i),Lx(),Ke=o,et=s,Ci.transition=a}else e.current=i;if(Co&&(Co=!1,Ir=e,zl=n),a=e.pendingLanes,a===0&&(Vr=null),Ux(i.stateNode),ai(e,xt()),t!==null)for(r=e.onRecoverableError,i=0;i<t.length;i++)n=t[i],r(n.value,{componentStack:n.stack,digest:n.digest});if(kl)throw kl=!1,e=Md,Md=null,e;return zl&1&&e.tag!==0&&Ua(),a=e.pendingLanes,a&1?e===wd?Us++:(Us=0,wd=e):Us=0,nn(),null}function Ua(){if(Ir!==null){var e=Bg(zl),t=Ci.transition,i=et;try{if(Ci.transition=null,et=16>e?16:e,Ir===null)var r=!1;else{if(e=Ir,Ir=null,zl=0,Ke&6)throw Error(ne(331));var n=Ke;for(Ke|=4,ve=e.current;ve!==null;){var a=ve,s=a.child;if(ve.flags&16){var o=a.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(ve=u;ve!==null;){var c=ve;switch(c.tag){case 0:case 11:case 15:Ps(8,c,a)}var h=c.child;if(h!==null)h.return=c,ve=h;else for(;ve!==null;){c=ve;var f=c.sibling,m=c.return;if(Zv(c),c===u){ve=null;break}if(f!==null){f.return=m,ve=f;break}ve=m}}}var x=a.alternate;if(x!==null){var v=x.child;if(v!==null){x.child=null;do{var g=v.sibling;v.sibling=null,v=g}while(v!==null)}}ve=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,ve=s;else e:for(;ve!==null;){if(a=ve,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Ps(9,a,a.return)}var d=a.sibling;if(d!==null){d.return=a.return,ve=d;break e}ve=a.return}}var p=e.current;for(ve=p;ve!==null;){s=ve;var _=s.child;if(s.subtreeFlags&2064&&_!==null)_.return=s,ve=_;else e:for(s=p;ve!==null;){if(o=ve,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:au(9,o)}}catch(C){mt(o,o.return,C)}if(o===s){ve=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,ve=S;break e}ve=o.return}}if(Ke=n,nn(),Zi&&typeof Zi.onPostCommitFiberRoot=="function")try{Zi.onPostCommitFiberRoot(Zl,e)}catch{}r=!0}return r}finally{et=i,Ci.transition=t}}return!1}function lp(e,t,i){t=ja(i,t),t=Bv(e,t,1),e=Gr(e,t,1),t=Jt(),e!==null&&(ro(e,1,t),ai(e,t))}function mt(e,t,i){if(e.tag===3)lp(e,e,i);else for(;t!==null;){if(t.tag===3){lp(t,e,i);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Vr===null||!Vr.has(r))){e=ja(i,e),e=Hv(t,e,1),t=Gr(t,e,1),e=Jt(),t!==null&&(ro(t,1,e),ai(t,e));break}}t=t.return}}function sS(e,t,i){var r=e.pingCache;r!==null&&r.delete(t),t=Jt(),e.pingedLanes|=e.suspendedLanes&i,Pt===e&&(Ut&i)===i&&(Tt===4||Tt===3&&(Ut&130023424)===Ut&&500>xt()-Ph?Tn(e,0):Lh|=i),ai(e,t)}function o_(e,t){t===0&&(e.mode&1?(t=vo,vo<<=1,!(vo&130023424)&&(vo=4194304)):t=1);var i=Jt();e=vr(e,t),e!==null&&(ro(e,t,i),ai(e,i))}function oS(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),o_(e,i)}function lS(e,t){var i=0;switch(e.tag){case 13:var r=e.stateNode,n=e.memoizedState;n!==null&&(i=n.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(ne(314))}r!==null&&r.delete(t),o_(e,i)}var l_;l_=function(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps||ri.current)ii=!0;else{if(!(e.lanes&i)&&!(t.flags&128))return ii=!1,qy(e,t,i);ii=!!(e.flags&131072)}else ii=!1,ct&&t.flags&1048576&&hv(t,Ll,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;cl(e,t),e=t.pendingProps;var n=ka(t,Gt.current);Na(t,i),n=wh(null,t,r,e,n,i);var a=Th();return t.flags|=1,typeof n=="object"&&n!==null&&typeof n.render=="function"&&n.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ni(r)?(a=!0,bl(t)):a=!1,t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,xh(t),n.updater=nu,t.stateNode=n,n._reactInternals=t,hd(t,r,e,i),t=md(null,t,r,!0,a,i)):(t.tag=0,ct&&a&&hh(t),Xt(null,t,n,i),t=t.child),t;case 16:r=t.elementType;e:{switch(cl(e,t),e=t.pendingProps,n=r._init,r=n(r._payload),t.type=r,n=t.tag=cS(r),e=Di(r,e),n){case 0:t=pd(null,t,r,e,i);break e;case 1:t=Jf(null,t,r,e,i);break e;case 11:t=Kf(null,t,r,e,i);break e;case 14:t=Zf(null,t,r,Di(r.type,e),i);break e}throw Error(ne(306,r,""))}return t;case 0:return r=t.type,n=t.pendingProps,n=t.elementType===r?n:Di(r,n),pd(e,t,r,n,i);case 1:return r=t.type,n=t.pendingProps,n=t.elementType===r?n:Di(r,n),Jf(e,t,r,n,i);case 3:e:{if(Wv(t),e===null)throw Error(ne(387));r=t.pendingProps,a=t.memoizedState,n=a.element,_v(e,t),Ul(t,r,null,i);var s=t.memoizedState;if(r=s.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){n=ja(Error(ne(423)),t),t=Qf(e,t,r,i,n);break e}else if(r!==n){n=ja(Error(ne(424)),t),t=Qf(e,t,r,i,n);break e}else for(hi=jr(t.stateNode.containerInfo.firstChild),pi=t,ct=!0,Oi=null,i=gv(t,null,r,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(za(),r===n){t=_r(e,t,i);break e}Xt(e,t,r,i)}t=t.child}return t;case 5:return xv(t),e===null&&ud(t),r=t.type,n=t.pendingProps,a=e!==null?e.memoizedProps:null,s=n.children,nd(r,n)?s=null:a!==null&&nd(r,a)&&(t.flags|=32),Vv(e,t),Xt(e,t,s,i),t.child;case 6:return e===null&&ud(t),null;case 13:return Xv(e,t,i);case 4:return yh(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ba(t,null,r,i):Xt(e,t,r,i),t.child;case 11:return r=t.type,n=t.pendingProps,n=t.elementType===r?n:Di(r,n),Kf(e,t,r,n,i);case 7:return Xt(e,t,t.pendingProps,i),t.child;case 8:return Xt(e,t,t.pendingProps.children,i),t.child;case 12:return Xt(e,t,t.pendingProps.children,i),t.child;case 10:e:{if(r=t.type._context,n=t.pendingProps,a=t.memoizedProps,s=n.value,nt(Pl,r._currentValue),r._currentValue=s,a!==null)if(Gi(a.value,s)){if(a.children===n.children&&!ri.current){t=_r(e,t,i);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var l=o.firstContext;l!==null;){if(l.context===r){if(a.tag===1){l=pr(-1,i&-i),l.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}a.lanes|=i,l=a.alternate,l!==null&&(l.lanes|=i),cd(a.return,i,t),o.lanes|=i;break}l=l.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(ne(341));s.lanes|=i,o=s.alternate,o!==null&&(o.lanes|=i),cd(s,i,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}Xt(e,t,n.children,i),t=t.child}return t;case 9:return n=t.type,r=t.pendingProps.children,Na(t,i),n=bi(n),r=r(n),t.flags|=1,Xt(e,t,r,i),t.child;case 14:return r=t.type,n=Di(r,t.pendingProps),n=Di(r.type,n),Zf(e,t,r,n,i);case 15:return jv(e,t,t.type,t.pendingProps,i);case 17:return r=t.type,n=t.pendingProps,n=t.elementType===r?n:Di(r,n),cl(e,t),t.tag=1,ni(r)?(e=!0,bl(t)):e=!1,Na(t,i),zv(t,r,n),hd(t,r,n,i),md(null,t,r,!0,e,i);case 19:return $v(e,t,i);case 22:return Gv(e,t,i)}throw Error(ne(156,t.tag))};function u_(e,t){return Og(e,t)}function uS(e,t,i,r){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ai(e,t,i,r){return new uS(e,t,i,r)}function Ih(e){return e=e.prototype,!(!e||!e.isReactComponent)}function cS(e){if(typeof e=="function")return Ih(e)?1:0;if(e!=null){if(e=e.$$typeof,e===eh)return 11;if(e===th)return 14}return 2}function Xr(e,t){var i=e.alternate;return i===null?(i=Ai(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&14680064,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i}function fl(e,t,i,r,n,a){var s=2;if(r=e,typeof e=="function")Ih(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case pa:return An(i.children,n,a,t);case Qd:s=8,n|=8;break;case Oc:return e=Ai(12,i,t,n|2),e.elementType=Oc,e.lanes=a,e;case Fc:return e=Ai(13,i,t,n),e.elementType=Fc,e.lanes=a,e;case kc:return e=Ai(19,i,t,n),e.elementType=kc,e.lanes=a,e;case xg:return ou(i,n,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vg:s=10;break e;case _g:s=9;break e;case eh:s=11;break e;case th:s=14;break e;case Rr:s=16,r=null;break e}throw Error(ne(130,e==null?e:typeof e,""))}return t=Ai(s,i,t,n),t.elementType=e,t.type=r,t.lanes=a,t}function An(e,t,i,r){return e=Ai(7,e,r,t),e.lanes=i,e}function ou(e,t,i,r){return e=Ai(22,e,r,t),e.elementType=xg,e.lanes=i,e.stateNode={isHidden:!1},e}function Ku(e,t,i){return e=Ai(6,e,null,t),e.lanes=i,e}function Zu(e,t,i){return t=Ai(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function dS(e,t,i,r,n){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pu(0),this.expirationTimes=Pu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pu(0),this.identifierPrefix=r,this.onRecoverableError=n,this.mutableSourceEagerHydrationData=null}function Oh(e,t,i,r,n,a,s,o,l){return e=new dS(e,t,i,o,l),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Ai(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:i,cache:null,transitions:null,pendingSuspenseBoundaries:null},xh(a),e}function hS(e,t,i){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fa,key:r==null?null:""+r,children:e,containerInfo:t,implementation:i}}function c_(e){if(!e)return Qr;e=e._reactInternals;e:{if(zn(e)!==e||e.tag!==1)throw Error(ne(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ni(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(ne(171))}if(e.tag===1){var i=e.type;if(ni(i))return cv(e,i,t)}return t}function d_(e,t,i,r,n,a,s,o,l){return e=Oh(i,r,!0,e,n,a,s,o,l),e.context=c_(null),i=e.current,r=Jt(),n=Wr(i),a=pr(r,n),a.callback=t??null,Gr(i,a,n),e.current.lanes=n,ro(e,n,r),ai(e,r),e}function lu(e,t,i,r){var n=t.current,a=Jt(),s=Wr(n);return i=c_(i),t.context===null?t.context=i:t.pendingContext=i,t=pr(a,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Gr(n,t,s),e!==null&&(Hi(e,n,s,a),ol(e,n,s)),s}function Hl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function up(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Fh(e,t){up(e,t),(e=e.alternate)&&up(e,t)}function fS(){return null}var h_=typeof reportError=="function"?reportError:function(e){console.error(e)};function kh(e){this._internalRoot=e}uu.prototype.render=kh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(ne(409));lu(e,t,null,null)};uu.prototype.unmount=kh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Dn(function(){lu(null,e,null,null)}),t[gr]=null}};function uu(e){this._internalRoot=e}uu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gg();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Nr.length&&t!==0&&t<Nr[i].priority;i++);Nr.splice(i,0,e),i===0&&Wg(e)}};function zh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function cu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function cp(){}function pS(e,t,i,r,n){if(n){if(typeof r=="function"){var a=r;r=function(){var u=Hl(s);a.call(u)}}var s=d_(t,r,e,0,null,!1,!1,"",cp);return e._reactRootContainer=s,e[gr]=s.current,Gs(e.nodeType===8?e.parentNode:e),Dn(),s}for(;n=e.lastChild;)e.removeChild(n);if(typeof r=="function"){var o=r;r=function(){var u=Hl(l);o.call(u)}}var l=Oh(e,0,!1,null,null,!1,!1,"",cp);return e._reactRootContainer=l,e[gr]=l.current,Gs(e.nodeType===8?e.parentNode:e),Dn(function(){lu(t,l,i,r)}),l}function du(e,t,i,r,n){var a=i._reactRootContainer;if(a){var s=a;if(typeof n=="function"){var o=n;n=function(){var l=Hl(s);o.call(l)}}lu(t,s,e,n)}else s=pS(i,t,e,n,r);return Hl(s)}Hg=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var i=Ms(t.pendingLanes);i!==0&&(nh(t,i|1),ai(t,xt()),!(Ke&6)&&(Ga=xt()+500,nn()))}break;case 13:Dn(function(){var r=vr(e,1);if(r!==null){var n=Jt();Hi(r,e,1,n)}}),Fh(e,1)}};ah=function(e){if(e.tag===13){var t=vr(e,134217728);if(t!==null){var i=Jt();Hi(t,e,134217728,i)}Fh(e,134217728)}};jg=function(e){if(e.tag===13){var t=Wr(e),i=vr(e,t);if(i!==null){var r=Jt();Hi(i,e,t,r)}Fh(e,t)}};Gg=function(){return et};Vg=function(e,t){var i=et;try{return et=e,t()}finally{et=i}};Yc=function(e,t,i){switch(t){case"input":if(Hc(e,i),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<i.length;t++){var r=i[t];if(r!==e&&r.form===e.form){var n=tu(r);if(!n)throw Error(ne(90));Sg(r),Hc(r,n)}}}break;case"textarea":Mg(e,i);break;case"select":t=i.value,t!=null&&ba(e,!!i.multiple,t,!1)}};Lg=Nh;Pg=Dn;var mS={usingClientEntryPoint:!1,Events:[ao,_a,tu,bg,Rg,Nh]},hs={findFiberByHostInstance:En,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},gS={bundleType:hs.bundleType,version:hs.version,rendererPackageName:hs.rendererPackageName,rendererConfig:hs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yr.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Dg(e),e===null?null:e.stateNode},findFiberByHostInstance:hs.findFiberByHostInstance||fS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bo.isDisabled&&bo.supportsFiber)try{Zl=bo.inject(gS),Zi=bo}catch{}}gi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=mS;gi.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zh(t))throw Error(ne(200));return hS(e,t,null,i)};gi.createRoot=function(e,t){if(!zh(e))throw Error(ne(299));var i=!1,r="",n=h_;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(n=t.onRecoverableError)),t=Oh(e,1,!1,null,null,i,!1,r,n),e[gr]=t.current,Gs(e.nodeType===8?e.parentNode:e),new kh(t)};gi.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(ne(188)):(e=Object.keys(e).join(","),Error(ne(268,e)));return e=Dg(t),e=e===null?null:e.stateNode,e};gi.flushSync=function(e){return Dn(e)};gi.hydrate=function(e,t,i){if(!cu(t))throw Error(ne(200));return du(null,e,t,!0,i)};gi.hydrateRoot=function(e,t,i){if(!zh(e))throw Error(ne(405));var r=i!=null&&i.hydratedSources||null,n=!1,a="",s=h_;if(i!=null&&(i.unstable_strictMode===!0&&(n=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onRecoverableError!==void 0&&(s=i.onRecoverableError)),t=d_(t,null,e,1,i??null,n,!1,a,s),e[gr]=t.current,Gs(e),r)for(e=0;e<r.length;e++)i=r[e],n=i._getVersion,n=n(i._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[i,n]:t.mutableSourceEagerHydrationData.push(i,n);return new uu(t)};gi.render=function(e,t,i){if(!cu(t))throw Error(ne(200));return du(null,e,t,!1,i)};gi.unmountComponentAtNode=function(e){if(!cu(e))throw Error(ne(40));return e._reactRootContainer?(Dn(function(){du(null,null,e,!1,function(){e._reactRootContainer=null,e[gr]=null})}),!0):!1};gi.unstable_batchedUpdates=Nh;gi.unstable_renderSubtreeIntoContainer=function(e,t,i,r){if(!cu(i))throw Error(ne(200));if(e==null||e._reactInternals===void 0)throw Error(ne(38));return du(e,t,i,!1,r)};gi.version="18.3.1-next-f1338f8080-20240426";function f_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f_)}catch(e){console.error(e)}}f_(),fg.exports=gi;var vS=fg.exports,p_,dp=vS;p_=dp.createRoot,dp.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Js(){return Js=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)({}).hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},Js.apply(null,arguments)}var Or;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Or||(Or={}));const hp="popstate";function _S(e){e===void 0&&(e={});function t(n,a){let{pathname:s="/",search:o="",hash:l=""}=Bn(n.location.hash.substr(1));return!s.startsWith("/")&&!s.startsWith(".")&&(s="/"+s),Cd("",{pathname:s,search:o,hash:l},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function i(n,a){let s=n.document.querySelector("base"),o="";if(s&&s.getAttribute("href")){let l=n.location.href,u=l.indexOf("#");o=u===-1?l:l.slice(0,u)}return o+"#"+(typeof a=="string"?a:jl(a))}function r(n,a){Bh(n.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(a)+")")}return yS(t,i,r,e)}function gt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Bh(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function xS(){return Math.random().toString(36).substr(2,8)}function fp(e,t){return{usr:e.state,key:e.key,idx:t}}function Cd(e,t,i,r){return i===void 0&&(i=null),Js({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Bn(t):t,{state:i,key:t&&t.key||r||xS()})}function jl(e){let{pathname:t="/",search:i="",hash:r=""}=e;return i&&i!=="?"&&(t+=i.charAt(0)==="?"?i:"?"+i),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Bn(e){let t={};if(e){let i=e.indexOf("#");i>=0&&(t.hash=e.substr(i),e=e.substr(0,i));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function yS(e,t,i,r){r===void 0&&(r={});let{window:n=document.defaultView,v5Compat:a=!1}=r,s=n.history,o=Or.Pop,l=null,u=c();u==null&&(u=0,s.replaceState(Js({},s.state,{idx:u}),""));function c(){return(s.state||{idx:null}).idx}function h(){o=Or.Pop;let g=c(),d=g==null?null:g-u;u=g,l&&l({action:o,location:v.location,delta:d})}function f(g,d){o=Or.Push;let p=Cd(v.location,g,d);i&&i(p,g),u=c()+1;let _=fp(p,u),S=v.createHref(p);try{s.pushState(_,"",S)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;n.location.assign(S)}a&&l&&l({action:o,location:v.location,delta:1})}function m(g,d){o=Or.Replace;let p=Cd(v.location,g,d);i&&i(p,g),u=c();let _=fp(p,u),S=v.createHref(p);s.replaceState(_,"",S),a&&l&&l({action:o,location:v.location,delta:0})}function x(g){let d=n.location.origin!=="null"?n.location.origin:n.location.href,p=typeof g=="string"?g:jl(g);return p=p.replace(/ $/,"%20"),gt(d,"No window.location.(origin|href) available to create URL for href: "+p),new URL(p,d)}let v={get action(){return o},get location(){return e(n,s)},listen(g){if(l)throw new Error("A history only accepts one active listener");return n.addEventListener(hp,h),l=g,()=>{n.removeEventListener(hp,h),l=null}},createHref(g){return t(n,g)},createURL:x,encodeLocation(g){let d=x(g);return{pathname:d.pathname,search:d.search,hash:d.hash}},push:f,replace:m,go(g){return s.go(g)}};return v}var pp;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(pp||(pp={}));function SS(e,t,i){return i===void 0&&(i="/"),ES(e,t,i)}function ES(e,t,i,r){let n=typeof t=="string"?Bn(t):t,a=Va(n.pathname||"/",i);if(a==null)return null;let s=m_(e);MS(s);let o=null,l=DS(a);for(let u=0;o==null&&u<s.length;++u)o=NS(s[u],l);return o}function m_(e,t,i,r){t===void 0&&(t=[]),i===void 0&&(i=[]),r===void 0&&(r="");let n=(a,s,o)=>{let l={relativePath:o===void 0?a.path||"":o,caseSensitive:a.caseSensitive===!0,childrenIndex:s,route:a};l.relativePath.startsWith("/")&&(gt(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=$r([r,l.relativePath]),c=i.concat(l);a.children&&a.children.length>0&&(gt(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),m_(a.children,t,c,u)),!(a.path==null&&!a.index)&&t.push({path:u,score:LS(u,a.index),routesMeta:c})};return e.forEach((a,s)=>{var o;if(a.path===""||!((o=a.path)!=null&&o.includes("?")))n(a,s);else for(let l of g_(a.path))n(a,s,l)}),t}function g_(e){let t=e.split("/");if(t.length===0)return[];let[i,...r]=t,n=i.endsWith("?"),a=i.replace(/\?$/,"");if(r.length===0)return n?[a,""]:[a];let s=g_(r.join("/")),o=[];return o.push(...s.map(l=>l===""?a:[a,l].join("/"))),n&&o.push(...s),o.map(l=>e.startsWith("/")&&l===""?"/":l)}function MS(e){e.sort((t,i)=>t.score!==i.score?i.score-t.score:PS(t.routesMeta.map(r=>r.childrenIndex),i.routesMeta.map(r=>r.childrenIndex)))}const wS=/^:[\w-]+$/,TS=3,AS=2,CS=1,bS=10,RS=-2,mp=e=>e==="*";function LS(e,t){let i=e.split("/"),r=i.length;return i.some(mp)&&(r+=RS),t&&(r+=AS),i.filter(n=>!mp(n)).reduce((n,a)=>n+(wS.test(a)?TS:a===""?CS:bS),r)}function PS(e,t){return e.length===t.length&&e.slice(0,-1).every((r,n)=>r===t[n])?e[e.length-1]-t[t.length-1]:0}function NS(e,t,i){let{routesMeta:r}=e,n={},a="/",s=[];for(let o=0;o<r.length;++o){let l=r[o],u=o===r.length-1,c=a==="/"?t:t.slice(a.length)||"/",h=bd({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},c),f=l.route;if(!h)return null;Object.assign(n,h.params),s.push({params:n,pathname:$r([a,h.pathname]),pathnameBase:FS($r([a,h.pathnameBase])),route:f}),h.pathnameBase!=="/"&&(a=$r([a,h.pathnameBase]))}return s}function bd(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[i,r]=US(e.path,e.caseSensitive,e.end),n=t.match(i);if(!n)return null;let a=n[0],s=a.replace(/(.)\/+$/,"$1"),o=n.slice(1);return{params:r.reduce((u,c,h)=>{let{paramName:f,isOptional:m}=c;if(f==="*"){let v=o[h]||"";s=a.slice(0,a.length-v.length).replace(/(.)\/+$/,"$1")}const x=o[h];return m&&!x?u[f]=void 0:u[f]=(x||"").replace(/%2F/g,"/"),u},{}),pathname:a,pathnameBase:s,pattern:e}}function US(e,t,i){t===void 0&&(t=!1),i===void 0&&(i=!0),Bh(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],n="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,o,l)=>(r.push({paramName:o,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),n+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?n+="\\/*$":e!==""&&e!=="/"&&(n+="(?:(?=\\/|$))"),[new RegExp(n,t?void 0:"i"),r]}function DS(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Bh(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Va(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let i=t.endsWith("/")?t.length-1:t.length,r=e.charAt(i);return r&&r!=="/"?null:e.slice(i)||"/"}function IS(e,t){t===void 0&&(t="/");let{pathname:i,search:r="",hash:n=""}=typeof e=="string"?Bn(e):e,a;return i?(i=x_(i),i.startsWith("/")?a=gp(i.substring(1),"/"):a=gp(i,t)):a=t,{pathname:a,search:kS(r),hash:zS(n)}}function gp(e,t){let i=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(n=>{n===".."?i.length>1&&i.pop():n!=="."&&i.push(n)}),i.length>1?i.join("/"):"/"}function Ju(e,t,i,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+i+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function OS(e){return e.filter((t,i)=>i===0||t.route.path&&t.route.path.length>0)}function v_(e,t){let i=OS(e);return t?i.map((r,n)=>n===i.length-1?r.pathname:r.pathnameBase):i.map(r=>r.pathnameBase)}function __(e,t,i,r){r===void 0&&(r=!1);let n;typeof e=="string"?n=Bn(e):(n=Js({},e),gt(!n.pathname||!n.pathname.includes("?"),Ju("?","pathname","search",n)),gt(!n.pathname||!n.pathname.includes("#"),Ju("#","pathname","hash",n)),gt(!n.search||!n.search.includes("#"),Ju("#","search","hash",n)));let a=e===""||n.pathname==="",s=a?"/":n.pathname,o;if(s==null)o=i;else{let h=t.length-1;if(!r&&s.startsWith("..")){let f=s.split("/");for(;f[0]==="..";)f.shift(),h-=1;n.pathname=f.join("/")}o=h>=0?t[h]:"/"}let l=IS(n,o),u=s&&s!=="/"&&s.endsWith("/"),c=(a||s===".")&&i.endsWith("/");return!l.pathname.endsWith("/")&&(u||c)&&(l.pathname+="/"),l}const x_=e=>e.replace(/\/\/+/g,"/"),$r=e=>x_(e.join("/")),FS=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),kS=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,zS=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function BS(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const y_=["post","put","patch","delete"];new Set(y_);const HS=["get",...y_];new Set(HS);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qs(){return Qs=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)({}).hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},Qs.apply(null,arguments)}const hu=Z.createContext(null),S_=Z.createContext(null),an=Z.createContext(null),fu=Z.createContext(null),Hn=Z.createContext({outlet:null,matches:[],isDataRoute:!1}),E_=Z.createContext(null);function jS(e,t){let{relative:i}=t===void 0?{}:t;oo()||gt(!1);let{basename:r,navigator:n}=Z.useContext(an),{hash:a,pathname:s,search:o}=pu(e,{relative:i}),l=s;return r!=="/"&&(l=s==="/"?r:$r([r,s])),n.createHref({pathname:l,search:o,hash:a})}function oo(){return Z.useContext(fu)!=null}function lo(){return oo()||gt(!1),Z.useContext(fu).location}function M_(e){Z.useContext(an).static||Z.useLayoutEffect(e)}function Hh(){let{isDataRoute:e}=Z.useContext(Hn);return e?tE():GS()}function GS(){oo()||gt(!1);let e=Z.useContext(hu),{basename:t,future:i,navigator:r}=Z.useContext(an),{matches:n}=Z.useContext(Hn),{pathname:a}=lo(),s=JSON.stringify(v_(n,i.v7_relativeSplatPath)),o=Z.useRef(!1);return M_(()=>{o.current=!0}),Z.useCallback(function(u,c){if(c===void 0&&(c={}),!o.current)return;if(typeof u=="number"){r.go(u);return}let h=__(u,JSON.parse(s),a,c.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:$r([t,h.pathname])),(c.replace?r.replace:r.push)(h,c.state,c)},[t,r,s,a,e])}function pu(e,t){let{relative:i}=t===void 0?{}:t,{future:r}=Z.useContext(an),{matches:n}=Z.useContext(Hn),{pathname:a}=lo(),s=JSON.stringify(v_(n,r.v7_relativeSplatPath));return Z.useMemo(()=>__(e,JSON.parse(s),a,i==="path"),[e,s,a,i])}function VS(e,t){return WS(e,t)}function WS(e,t,i,r){oo()||gt(!1);let{navigator:n}=Z.useContext(an),{matches:a}=Z.useContext(Hn),s=a[a.length-1],o=s?s.params:{};s&&s.pathname;let l=s?s.pathnameBase:"/";s&&s.route;let u=lo(),c;if(t){var h;let g=typeof t=="string"?Bn(t):t;l==="/"||(h=g.pathname)!=null&&h.startsWith(l)||gt(!1),c=g}else c=u;let f=c.pathname||"/",m=f;if(l!=="/"){let g=l.replace(/^\//,"").split("/");m="/"+f.replace(/^\//,"").split("/").slice(g.length).join("/")}let x=SS(e,{pathname:m}),v=KS(x&&x.map(g=>Object.assign({},g,{params:Object.assign({},o,g.params),pathname:$r([l,n.encodeLocation?n.encodeLocation(g.pathname).pathname:g.pathname]),pathnameBase:g.pathnameBase==="/"?l:$r([l,n.encodeLocation?n.encodeLocation(g.pathnameBase).pathname:g.pathnameBase])})),a,i,r);return t&&v?Z.createElement(fu.Provider,{value:{location:Qs({pathname:"/",search:"",hash:"",state:null,key:"default"},c),navigationType:Or.Pop}},v):v}function XS(){let e=eE(),t=BS(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),i=e instanceof Error?e.stack:null,n={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return Z.createElement(Z.Fragment,null,Z.createElement("h2",null,"Unexpected Application Error!"),Z.createElement("h3",{style:{fontStyle:"italic"}},t),i?Z.createElement("pre",{style:n},i):null,null)}const $S=Z.createElement(XS,null);class YS extends Z.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,i){return i.location!==t.location||i.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:i.error,location:i.location,revalidation:t.revalidation||i.revalidation}}componentDidCatch(t,i){console.error("React Router caught the following error during render",t,i)}render(){return this.state.error!==void 0?Z.createElement(Hn.Provider,{value:this.props.routeContext},Z.createElement(E_.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function qS(e){let{routeContext:t,match:i,children:r}=e,n=Z.useContext(hu);return n&&n.static&&n.staticContext&&(i.route.errorElement||i.route.ErrorBoundary)&&(n.staticContext._deepestRenderedBoundaryId=i.route.id),Z.createElement(Hn.Provider,{value:t},r)}function KS(e,t,i,r){var n;if(t===void 0&&(t=[]),i===void 0&&(i=null),r===void 0&&(r=null),e==null){var a;if(!i)return null;if(i.errors)e=i.matches;else if((a=r)!=null&&a.v7_partialHydration&&t.length===0&&!i.initialized&&i.matches.length>0)e=i.matches;else return null}let s=e,o=(n=i)==null?void 0:n.errors;if(o!=null){let c=s.findIndex(h=>h.route.id&&(o==null?void 0:o[h.route.id])!==void 0);c>=0||gt(!1),s=s.slice(0,Math.min(s.length,c+1))}let l=!1,u=-1;if(i&&r&&r.v7_partialHydration)for(let c=0;c<s.length;c++){let h=s[c];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(u=c),h.route.id){let{loaderData:f,errors:m}=i,x=h.route.loader&&f[h.route.id]===void 0&&(!m||m[h.route.id]===void 0);if(h.route.lazy||x){l=!0,u>=0?s=s.slice(0,u+1):s=[s[0]];break}}}return s.reduceRight((c,h,f)=>{let m,x=!1,v=null,g=null;i&&(m=o&&h.route.id?o[h.route.id]:void 0,v=h.route.errorElement||$S,l&&(u<0&&f===0?(iE("route-fallback"),x=!0,g=null):u===f&&(x=!0,g=h.route.hydrateFallbackElement||null)));let d=t.concat(s.slice(0,f+1)),p=()=>{let _;return m?_=v:x?_=g:h.route.Component?_=Z.createElement(h.route.Component,null):h.route.element?_=h.route.element:_=c,Z.createElement(qS,{match:h,routeContext:{outlet:c,matches:d,isDataRoute:i!=null},children:_})};return i&&(h.route.ErrorBoundary||h.route.errorElement||f===0)?Z.createElement(YS,{location:i.location,revalidation:i.revalidation,component:v,error:m,children:p(),routeContext:{outlet:null,matches:d,isDataRoute:!0}}):p()},null)}var w_=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(w_||{}),T_=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(T_||{});function ZS(e){let t=Z.useContext(hu);return t||gt(!1),t}function JS(e){let t=Z.useContext(S_);return t||gt(!1),t}function QS(e){let t=Z.useContext(Hn);return t||gt(!1),t}function A_(e){let t=QS(),i=t.matches[t.matches.length-1];return i.route.id||gt(!1),i.route.id}function eE(){var e;let t=Z.useContext(E_),i=JS(),r=A_();return t!==void 0?t:(e=i.errors)==null?void 0:e[r]}function tE(){let{router:e}=ZS(w_.UseNavigateStable),t=A_(T_.UseNavigateStable),i=Z.useRef(!1);return M_(()=>{i.current=!0}),Z.useCallback(function(n,a){a===void 0&&(a={}),i.current&&(typeof n=="number"?e.navigate(n):e.navigate(n,Qs({fromRouteId:t},a)))},[e,t])}const vp={};function iE(e,t,i){vp[e]||(vp[e]=!0)}function rE(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function gn(e){gt(!1)}function nE(e){let{basename:t="/",children:i=null,location:r,navigationType:n=Or.Pop,navigator:a,static:s=!1,future:o}=e;oo()&&gt(!1);let l=t.replace(/^\/*/,"/"),u=Z.useMemo(()=>({basename:l,navigator:a,static:s,future:Qs({v7_relativeSplatPath:!1},o)}),[l,o,a,s]);typeof r=="string"&&(r=Bn(r));let{pathname:c="/",search:h="",hash:f="",state:m=null,key:x="default"}=r,v=Z.useMemo(()=>{let g=Va(c,l);return g==null?null:{location:{pathname:g,search:h,hash:f,state:m,key:x},navigationType:n}},[l,c,h,f,m,x,n]);return v==null?null:Z.createElement(an.Provider,{value:u},Z.createElement(fu.Provider,{children:i,value:v}))}function aE(e){let{children:t,location:i}=e;return VS(Rd(t),i)}new Promise(()=>{});function Rd(e,t){t===void 0&&(t=[]);let i=[];return Z.Children.forEach(e,(r,n)=>{if(!Z.isValidElement(r))return;let a=[...t,n];if(r.type===Z.Fragment){i.push.apply(i,Rd(r.props.children,a));return}r.type!==gn&&gt(!1),!r.props.index||!r.props.children||gt(!1);let s={id:r.props.id||a.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(s.children=Rd(r.props.children,a)),i.push(s)}),i}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Gl(){return Gl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)({}).hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},Gl.apply(null,arguments)}function C_(e,t){if(e==null)return{};var i={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;i[r]=e[r]}return i}function sE(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function oE(e,t){return e.button===0&&(!t||t==="_self")&&!sE(e)}const lE=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],uE=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],cE="6";try{window.__reactRouterVersion=cE}catch{}const dE=Z.createContext({isTransitioning:!1}),hE="startTransition",_p=sx[hE];function fE(e){let{basename:t,children:i,future:r,window:n}=e,a=Z.useRef();a.current==null&&(a.current=_S({window:n,v5Compat:!0}));let s=a.current,[o,l]=Z.useState({action:s.action,location:s.location}),{v7_startTransition:u}=r||{},c=Z.useCallback(h=>{u&&_p?_p(()=>l(h)):l(h)},[l,u]);return Z.useLayoutEffect(()=>s.listen(c),[s,c]),Z.useEffect(()=>rE(r),[r]),Z.createElement(nE,{basename:t,children:i,location:o.location,navigationType:o.action,navigator:s,future:r})}const pE=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",mE=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,b_=Z.forwardRef(function(t,i){let{onClick:r,relative:n,reloadDocument:a,replace:s,state:o,target:l,to:u,preventScrollReset:c,viewTransition:h}=t,f=C_(t,lE),{basename:m}=Z.useContext(an),x,v=!1;if(typeof u=="string"&&mE.test(u)&&(x=u,pE))try{let _=new URL(window.location.href),S=u.startsWith("//")?new URL(_.protocol+u):new URL(u),C=Va(S.pathname,m);S.origin===_.origin&&C!=null?u=C+S.search+S.hash:v=!0}catch{}let g=jS(u,{relative:n}),d=_E(u,{replace:s,state:o,target:l,preventScrollReset:c,relative:n,viewTransition:h});function p(_){r&&r(_),_.defaultPrevented||d(_)}return Z.createElement("a",Gl({},f,{href:x||g,onClick:v||a?r:p,ref:i,target:l}))}),gE=Z.forwardRef(function(t,i){let{"aria-current":r="page",caseSensitive:n=!1,className:a="",end:s=!1,style:o,to:l,viewTransition:u,children:c}=t,h=C_(t,uE),f=pu(l,{relative:h.relative}),m=lo(),x=Z.useContext(S_),{navigator:v,basename:g}=Z.useContext(an),d=x!=null&&xE(f)&&u===!0,p=v.encodeLocation?v.encodeLocation(f).pathname:f.pathname,_=m.pathname,S=x&&x.navigation&&x.navigation.location?x.navigation.location.pathname:null;n||(_=_.toLowerCase(),S=S?S.toLowerCase():null,p=p.toLowerCase()),S&&g&&(S=Va(S,g)||S);const C=p!=="/"&&p.endsWith("/")?p.length-1:p.length;let w=_===p||!s&&_.startsWith(p)&&_.charAt(C)==="/",L=S!=null&&(S===p||!s&&S.startsWith(p)&&S.charAt(p.length)==="/"),b={isActive:w,isPending:L,isTransitioning:d},E=w?r:void 0,T;typeof a=="function"?T=a(b):T=[a,w?"active":null,L?"pending":null,d?"transitioning":null].filter(Boolean).join(" ");let B=typeof o=="function"?o(b):o;return Z.createElement(b_,Gl({},h,{"aria-current":E,className:T,ref:i,style:B,to:l,viewTransition:u}),typeof c=="function"?c(b):c)});var Ld;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Ld||(Ld={}));var xp;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(xp||(xp={}));function vE(e){let t=Z.useContext(hu);return t||gt(!1),t}function _E(e,t){let{target:i,replace:r,state:n,preventScrollReset:a,relative:s,viewTransition:o}=t===void 0?{}:t,l=Hh(),u=lo(),c=pu(e,{relative:s});return Z.useCallback(h=>{if(oE(h,i)){h.preventDefault();let f=r!==void 0?r:jl(u)===jl(c);l(e,{replace:f,state:n,preventScrollReset:a,relative:s,viewTransition:o})}},[u,l,c,r,n,i,e,a,s,o])}function xE(e,t){t===void 0&&(t={});let i=Z.useContext(dE);i==null&&gt(!1);let{basename:r}=vE(Ld.useViewTransitionState),n=pu(e,{relative:t.relative});if(!i.isTransitioning)return!1;let a=Va(i.currentLocation.pathname,r)||i.currentLocation.pathname,s=Va(i.nextLocation.pathname,r)||i.nextLocation.pathname;return bd(n.pathname,s)!=null||bd(n.pathname,a)!=null}function yE({children:e}){return y.jsx(fE,{children:e})}function SE({children:e,lang:t,dir:i}){return y.jsx("div",{className:"vo-shell",lang:t,dir:i,children:e})}function EE({title:e,fact:t,intro:i}){return y.jsxs("header",{className:"vo-header",children:[y.jsx("h1",{className:"vo-title",children:e}),t?y.jsx("p",{className:"vo-fact-line",children:t}):null,i?y.jsx("p",{className:"vo-intro",children:i}):null]})}function ME({children:e}){return y.jsx("p",{className:"vo-closing",children:e})}function wE({to:e,className:t,children:i}){return y.jsx(b_,{to:e,className:t,children:i})}function Vn({to:e,end:t,children:i}){return y.jsx(gE,{to:e,end:t,className:({isActive:r})=>r?"is-active":"",children:i})}function Da({children:e,onClick:t,variant:i="secondary",compact:r,disabled:n}){return y.jsx("button",{type:"button",className:`vo-kit-btn vo-kit-btn--${i}${r?" is-compact":""}`,onClick:t,disabled:n,children:e})}function TE({text:e,label:t="انسخ"}){const[i,r]=Z.useState("");return y.jsx("button",{type:"button",className:"vo-kit-btn vo-kit-btn--secondary",onClick:async()=>{try{await navigator.clipboard.writeText(e),r("اتنسخ")}catch{r("النسخ مش متاح — حدد النص وانسخه")}window.setTimeout(()=>r(""),2500)},children:i||t})}function yp(e,t){const[i,r]=Z.useState(()=>{try{const o=window.localStorage.getItem(e);return o?JSON.parse(o):t}catch{return t}}),[n,a]=Z.useState(""),s=Z.useCallback(o=>{r(o);try{window.localStorage.setItem(e,JSON.stringify(o)),a("")}catch{a("التخزين ممتلئ أو مقفول في المتصفح ده.")}},[e]);return Z.useEffect(()=>{const o=l=>{if(l.key===e&&l.newValue)try{r(JSON.parse(l.newValue))}catch{}};return window.addEventListener("storage",o),()=>window.removeEventListener("storage",o)},[e]),[i,s,{ready:!0,message:n}]}const fi={new:"جديدة",doing:"قيد التنفيذ",review:"بانتظار المراجعة",done:"مكتملة"},Sp=["new","doing","review","done"],R_={available:"متاح",busy:"مشغول",away:"غير موجود"},Pd={owner:"المالك",member:"موظف له حساب",virtual:"شخصية افتراضية",ai:"مساعد ذكاء اصطناعي"},AE=["تواصل أولي","عرض سعر","تفاوض","اتفقنا","متوقف"],xn=["#73a89a","#5c76ad","#c95f5b","#d8b76a","#987fa0","#7f9c7d"];let Ep=0;function Qu(e){return Ep+=1,`${e}-${Date.now().toString(36)}-${Ep.toString(36)}`}function $t(e=0){const t=new Date;t.setHours(12,0,0,0),t.setDate(t.getDate()+e);const i=`${t.getMonth()+1}`.padStart(2,"0"),r=`${t.getDate()}`.padStart(2,"0");return`${t.getFullYear()}-${i}-${r}`}function jh(e){if(!e)return"بدون موعد";const t=new Date(`${e}T12:00:00`);return Number.isNaN(t.getTime())?"بدون موعد":new Intl.DateTimeFormat("ar-EG",{weekday:"short",day:"numeric",month:"long"}).format(t)}function L_(e){const t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat("ar-EG",{day:"numeric",month:"long",hour:"numeric",minute:"2-digit"}).format(t)}function P_(e){return!e.due||e.status==="done"?!1:e.due<$t(0)}function N_(e){return!e.due||e.status==="done"?!1:e.due===$t(0)}function Ro(e,t){const i=e.people.find(r=>r.id===t);return i?i.name:"غير مسند"}function U_(){const e=new Date().toISOString(),t=[{id:"d-manage",name:"الإدارة",color:xn[0],col:0,row:0},{id:"d-ops",name:"التشغيل",color:xn[1],col:1,row:0},{id:"d-prod",name:"الإنتاج والتنفيذ",color:xn[2],col:2,row:0},{id:"d-sales",name:"التسويق والمبيعات",color:xn[3],col:0,row:1},{id:"d-care",name:"خدمة العملاء",color:xn[4],col:1,row:1}],i=[{id:"p-owner",name:"عبدالله",title:"المالك — إدارة",deptId:"d-manage",role:"owner",duties:["متابعة التسليم","قرارات الأسعار","مراجعة المهام قبل الإغلاق"],deliversTo:"لا أحد — هو آخر خطوة",availability:"available",lastUpdate:"أضفت بيانات المقر التجريبية",demo:!1},{id:"p-ops",name:"مسؤول التشغيل",title:"مدير تشغيل (دور تجريبي)",deptId:"d-ops",role:"virtual",duties:["تنظيم الطلبات","توزيع الشغل على التنفيذ","متابعة المواعيد"],deliversTo:"الإنتاج والتنفيذ",availability:"available",lastUpdate:"استلم خطة التسليم",demo:!0},{id:"p-prod",name:"مسؤول الإنتاج",title:"مدير إنتاج وتنفيذ (دور تجريبي)",deptId:"d-prod",role:"virtual",duties:["تنفيذ الدفعات","فحص الجودة","تسليم المخرجات للمراجعة"],deliversTo:"الإدارة (مراجعة)",availability:"busy",lastUpdate:"شغّال على الدفعة الأولى",demo:!0},{id:"p-sales",name:"مسؤول التسويق والمبيعات",title:"تسويق ومبيعات (دور تجريبي)",deptId:"d-sales",role:"virtual",duties:["عروض الأسعار","متابعة العملاء المحتملين","تسويق الخدمات"],deliversTo:"الإدارة",availability:"available",lastUpdate:"جهّز عرض سعر",demo:!0},{id:"p-care",name:"مسؤول خدمة العملاء",title:"خدمة عملاء (دور تجريبي)",deptId:"d-care",role:"virtual",duties:["الرد على الاستفسارات","متابعة الشكاوى","تجميع ملاحظات العملاء"],deliversTo:"التشغيل",availability:"away",lastUpdate:"سجّل ٣ استفسارات",demo:!0}],r=[{id:"t-1",title:"مراجعة خطة التسليم",project:"مشروع تجريبي أ",assigneeId:"p-ops",due:$t(-1),status:"review",output:"ملاحظات مكتوبة على الخطة",demo:!0,handoffs:[],updatedAt:e},{id:"t-2",title:"تنفيذ الدفعة الأولى",project:"مشروع تجريبي أ",assigneeId:"p-prod",due:$t(0),status:"doing",output:"دفعة جاهزة للتسليم",demo:!0,handoffs:[],updatedAt:e},{id:"t-3",title:"تجهيز عرض سعر لعميل جديد",project:"مشروع تجريبي ب",assigneeId:"p-sales",due:$t(1),status:"doing",output:"عرض سعر مكتوب",demo:!0,handoffs:[],updatedAt:e},{id:"t-4",title:"الرد على استفسارات العملاء",project:"خدمة يومية",assigneeId:"p-care",due:$t(0),status:"new",output:"سجل ردود",demo:!0,handoffs:[],updatedAt:e},{id:"t-5",title:"تحديث بيانات المشروع",project:"مشروع تجريبي ب",assigneeId:"p-owner",due:"",status:"new",output:"ملف محدّث",demo:!0,handoffs:[],updatedAt:e},{id:"t-6",title:"إغلاق تسليم الأسبوع الماضي",project:"مشروع تجريبي أ",assigneeId:"p-prod",due:$t(-4),status:"done",output:"تقرير إغلاق",demo:!0,handoffs:[],updatedAt:e}],n=[{id:"l-1",name:"عميل محتمل ١ (ديمو)",stage:"عرض سعر",lastContact:$t(-2),nextAction:"متابعة الرد على العرض",nextAt:$t(1),demo:!0},{id:"l-2",name:"عميل محتمل ٢ (ديمو)",stage:"تواصل أولي",lastContact:$t(-6),nextAction:"مكالمة تعريفية",nextAt:$t(2),demo:!0}];return{version:1,company:{name:"",field:"",users:"team",goals:{delivery:!0,team:!0,sales:!0}},depts:t,people:i,tasks:r,leads:n,log:[{at:e,text:"أنشئ المقر ببيانات تجريبية قابلة للحذف والتعديل."}]}}function D_(e){return e.people.filter(t=>t.demo).length+e.tasks.filter(t=>t.demo).length+e.leads.filter(t=>t.demo).length}function CE(e){const t=new Set(e.people.filter(r=>r.demo).map(r=>r.id)),i=new Set(e.depts.filter(r=>e.people.every(n=>n.deptId!==r.id||n.demo)).map(r=>r.id));return{...e,people:e.people.filter(r=>!r.demo),depts:e.depts.filter(r=>!i.has(r.id)),tasks:e.tasks.filter(r=>!r.demo&&!t.has(r.assigneeId)),leads:e.leads.filter(r=>!r.demo),log:[{at:new Date().toISOString(),text:"حُذفت البيانات التجريبية."},...e.log].slice(0,40)}}const I_=Z.createContext(null),bE="vo3d.office.v2",RE="vo3d.view.v1",Mp=U_(),LE={kind:"owner"};function Mr(e,t){return{...e,log:[{at:new Date().toISOString(),text:t},...e.log||[]].slice(0,40)}}function PE({children:e}){const[t,i,r]=yp(bE,Mp),[n,a]=yp(RE,LE),s=(r==null?void 0:r.ready)!==!1,o=Z.useRef(!1),l=t&&t.depts&&t.people?t:Mp;Z.useEffect(()=>{!s||o.current||(o.current=!0,l.persistedAt||i({...l,persistedAt:new Date().toISOString()}))},[s,l,i]);const u=Z.useMemo(()=>{const c=f=>i(f(l)),h=()=>new Date().toISOString();return{data:l,ready:s,saveMessage:(r==null?void 0:r.message)||"",persistenceProof:!!l.persistedAt,update:c,resetDemo:()=>i(U_()),clearDemo:()=>c(f=>Mr(CE(f),"حُذفت البيانات التجريبية.")),viewAs:n,setViewAs:f=>a(f),addTask:f=>c(m=>Mr({...m,tasks:[{...f,id:Qu("t"),handoffs:[],updatedAt:h(),demo:!1},...m.tasks]},`أُضيفت مهمة: ${f.title}`)),patchTask:(f,m)=>c(x=>({...x,tasks:x.tasks.map(v=>v.id===f?{...v,...m,updatedAt:h()}:v)})),removeTask:f=>c(m=>Mr({...m,tasks:m.tasks.filter(x=>x.id!==f)},"حُذفت مهمة.")),moveTask:(f,m)=>c(x=>{const v=x.tasks.find(d=>d.id===f),g={new:"جديدة",doing:"قيد التنفيذ",review:"بانتظار المراجعة",done:"مكتملة"};return Mr({...x,tasks:x.tasks.map(d=>d.id===f?{...d,status:m,updatedAt:h()}:d)},v?`«${v.title}» ← ${g[m]}`:"تحديث مهمة")}),handoff:(f,m,x)=>c(v=>{var _;const g=v.tasks.find(S=>S.id===f);if(!g)return v;const d={at:h(),fromId:g.assigneeId,toId:m,what:x||g.output,nextOwnerId:m},p=((_=v.people.find(S=>S.id===m))==null?void 0:_.name)||"شخص";return Mr({...v,tasks:v.tasks.map(S=>S.id===f?{...S,assigneeId:m,status:"new",handoffs:[d,...S.handoffs],updatedAt:d.at}:S)},`تسليم «${g.title}» إلى ${p}`)}),addPerson:f=>c(m=>Mr({...m,people:[...m.people,{...f,id:Qu("p"),demo:!1,lastUpdate:"أُضيف من الإعدادات"}]},`أُضيف عضو: ${f.name}`)),patchPerson:(f,m)=>c(x=>({...x,people:x.people.map(v=>v.id===f?{...v,...m}:v)})),removePerson:f=>c(m=>Mr({...m,people:m.people.filter(x=>x.id!==f)},"حُذف عضو من الفريق.")),addLead:()=>c(f=>Mr({...f,leads:[...f.leads,{id:Qu("l"),name:"عميل جديد",stage:"تواصل أولي",lastContact:"",nextAction:"",nextAt:"",demo:!1}]},"أُضيف عميل محتمل.")),patchLead:(f,m)=>c(x=>({...x,leads:x.leads.map(v=>v.id===f?{...v,...m}:v)})),removeLead:f=>c(m=>({...m,leads:m.leads.filter(x=>x.id!==f)}))}},[l,s,r,i,a,n]);return y.jsx(I_.Provider,{value:u,children:e})}function Vi(){const e=Z.useContext(I_);if(!e)throw new Error("store missing");return e}function O_(e,t){return t.kind==="owner"?e.tasks:t.kind==="member"?e.tasks.filter(i=>i.assigneeId===t.personId):e.tasks.filter(i=>i.project===t.project)}var Gh="160",Wn={ROTATE:0,DOLLY:1,PAN:2},Xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},NE=0,wp=1,UE=2,F_=1,k_=2,sr=3,en=0,si=1,ur=2,Yr=0,Ia=1,Tp=2,Ap=3,Cp=4,DE=5,yn=100,IE=101,OE=102,bp=103,Rp=104,FE=200,kE=201,zE=202,BE=203,Nd=204,Ud=205,HE=206,jE=207,GE=208,VE=209,WE=210,XE=211,$E=212,YE=213,qE=214,KE=0,ZE=1,JE=2,Vl=3,QE=4,e1=5,t1=6,i1=7,z_=0,r1=1,n1=2,qr=0,a1=1,s1=2,o1=3,B_=4,l1=5,u1=6,H_=300,Wa=301,Xa=302,Dd=303,Id=304,mu=306,Od=1e3,Fi=1001,Fd=1002,Yt=1003,Lp=1004,ec=1005,wi=1006,c1=1007,eo=1008,Kr=1009,d1=1010,h1=1011,Vh=1012,j_=1013,Fr=1014,kr=1015,to=1016,G_=1017,V_=1018,Cn=1020,f1=1021,ki=1023,p1=1024,m1=1025,bn=1026,$a=1027,g1=1028,W_=1029,v1=1030,X_=1031,$_=1033,tc=33776,ic=33777,rc=33778,nc=33779,Pp=35840,Np=35841,Up=35842,Dp=35843,Y_=36196,Ip=37492,Op=37496,Fp=37808,kp=37809,zp=37810,Bp=37811,Hp=37812,jp=37813,Gp=37814,Vp=37815,Wp=37816,Xp=37817,$p=37818,Yp=37819,qp=37820,Kp=37821,ac=36492,Zp=36494,Jp=36495,_1=36283,Qp=36284,em=36285,tm=36286,q_=3e3,Rn=3001,x1=3200,y1=3201,K_=0,S1=1,Ti="",St="srgb",xr="srgb-linear",Wh="display-p3",gu="display-p3-linear",Wl="linear",ot="srgb",Xl="rec709",$l="p3",$n=7680,im=519,E1=512,M1=513,w1=514,Z_=515,T1=516,A1=517,C1=518,b1=519,kd=35044,rm="300 es",zd=1035,fr=2e3,Yl=2001,jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,n=i.length;r<n;r++)i[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pl=Math.PI/180,Bd=180/Math.PI;function Zr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zt[e&255]+zt[e>>8&255]+zt[e>>16&255]+zt[e>>24&255]+"-"+zt[t&255]+zt[t>>8&255]+"-"+zt[t>>16&15|64]+zt[t>>24&255]+"-"+zt[i&63|128]+zt[i>>8&255]+"-"+zt[i>>16&255]+zt[i>>24&255]+zt[r&255]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]).toLowerCase()}function qt(e,t,i){return Math.max(t,Math.min(i,e))}function R1(e,t){return(e%t+t)%t}function sc(e,t,i){return(1-i)*e+i*t}function nm(e){return(e&e-1)===0&&e!==0}function Hd(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function cr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function rt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var L1={DEG2RAD:pl},Te=class J_{constructor(t=0,i=0){J_.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(qt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),n=Math.sin(i),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class Q_{constructor(t,i,r,n,a,s,o,l,u){Q_.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,u)}set(t,i,r,n,a,s,o,l,u){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=i,c[4]=a,c[5]=l,c[6]=r,c[7]=s,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[3],l=r[6],u=r[1],c=r[4],h=r[7],f=r[2],m=r[5],x=r[8],v=n[0],g=n[3],d=n[6],p=n[1],_=n[4],S=n[7],C=n[2],w=n[5],L=n[8];return a[0]=s*v+o*p+l*C,a[3]=s*g+o*_+l*w,a[6]=s*d+o*S+l*L,a[1]=u*v+c*p+h*C,a[4]=u*g+c*_+h*w,a[7]=u*d+c*S+h*L,a[2]=f*v+m*p+x*C,a[5]=f*g+m*_+x*w,a[8]=f*d+m*S+x*L,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return i*s*c-i*o*u-r*a*c+r*o*l+n*a*u-n*s*l}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],h=c*s-o*u,f=o*l-c*a,m=u*a-s*l,x=i*h+r*f+n*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=h*v,t[1]=(n*u-c*r)*v,t[2]=(o*r-n*s)*v,t[3]=f*v,t[4]=(c*i-n*l)*v,t[5]=(n*a-o*i)*v,t[6]=m*v,t[7]=(r*l-u*i)*v,t[8]=(s*i-r*a)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,n,a,s,o){let l=Math.cos(a),u=Math.sin(a);return this.set(r*l,r*u,-r*(l*s+u*o)+s+t,-n*u,n*l,-n*(-u*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(oc.makeScale(t,i)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,i){return this.premultiply(oc.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Xe;function e0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ql(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function P1(){let e=ql("canvas");return e.style.display="block",e}var am={};function Ds(e){e in am||(am[e]=!0,console.warn(e))}var sm=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),om=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lo={[xr]:{transfer:Wl,primaries:Xl,toReference:e=>e,fromReference:e=>e},[St]:{transfer:ot,primaries:Xl,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[gu]:{transfer:Wl,primaries:$l,toReference:e=>e.applyMatrix3(om),fromReference:e=>e.applyMatrix3(sm)},[Wh]:{transfer:ot,primaries:$l,toReference:e=>e.convertSRGBToLinear().applyMatrix3(om),fromReference:e=>e.applyMatrix3(sm).convertLinearToSRGB()}},N1=new Set([xr,gu]),tt={enabled:!0,_workingColorSpace:xr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!N1.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,i){if(this.enabled===!1||t===i||!t||!i)return e;let r=Lo[t].toReference,n=Lo[i].fromReference;return n(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Lo[e].primaries},getTransfer:function(e){return e===Ti?Wl:Lo[e].transfer}};function Oa(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function lc(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Yn,t0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yn===void 0&&(Yn=ql("canvas")),Yn.width=e.width,Yn.height=e.height;let i=Yn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ql("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=Oa(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oa(t[i]/255)*255):t[i]=Oa(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U1=0,i0=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Zr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?n.push(uc(r[a].image)):n.push(uc(r[a]))}else n=uc(r);i.url=n}return t||(e.images[this.uuid]=i),i}};function uc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?t0.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D1=0,Qi=class ml extends jn{constructor(t=ml.DEFAULT_IMAGE,i=ml.DEFAULT_MAPPING,r=Fi,n=Fi,a=wi,s=eo,o=ki,l=Kr,u=ml.DEFAULT_ANISOTROPY,c=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Zr(),this.name="",this.source=new i0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Rn?St:Ti),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==H_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Od:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Fd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Od:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Fd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?Rn:q_}set encoding(t){Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Rn?St:Ti}};Qi.DEFAULT_IMAGE=null;Qi.DEFAULT_MAPPING=H_;Qi.DEFAULT_ANISOTROPY=1;var dt=class r0{constructor(t=0,i=0,r=0,n=1){r0.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,n){return this.x=t,this.y=i,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*i+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*i+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*i+s[7]*r+s[11]*n+s[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,n,a,s=t.elements,o=s[0],l=s[4],u=s[8],c=s[1],h=s[5],f=s[9],m=s[2],x=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(u-m)<.01&&Math.abs(f-x)<.01){if(Math.abs(l+c)<.1&&Math.abs(u+m)<.1&&Math.abs(f+x)<.1&&Math.abs(o+h+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let d=(o+1)/2,p=(h+1)/2,_=(v+1)/2,S=(l+c)/4,C=(u+m)/4,w=(f+x)/4;return d>p&&d>_?d<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(d),n=S/r,a=C/r):p>_?p<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(p),r=S/n,a=w/n):_<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(_),r=C/a,n=w/a),this.set(r,n,a,i),this}let g=Math.sqrt((x-f)*(x-f)+(u-m)*(u-m)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(x-f)/g,this.y=(u-m)/g,this.z=(c-l)/g,this.w=Math.acos((o+h+v-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},I1=class extends jn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ds("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Rn?St:Ti),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Qi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new i0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends I1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},n0=class extends Qi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},O1=class extends Qi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},On=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,s){let o=i[r+0],l=i[r+1],u=i[r+2],c=i[r+3],h=n[a+0],f=n[a+1],m=n[a+2],x=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=u,e[t+3]=c;return}if(s===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(c!==x||o!==h||l!==f||u!==m){let v=1-s,g=o*h+l*f+u*m+c*x,d=g>=0?1:-1,p=1-g*g;if(p>Number.EPSILON){let S=Math.sqrt(p),C=Math.atan2(S,g*d);v=Math.sin(v*C)/S,s=Math.sin(s*C)/S}let _=s*d;if(o=o*v+h*_,l=l*v+f*_,u=u*v+m*_,c=c*v+x*_,v===1-s){let S=1/Math.sqrt(o*o+l*l+u*u+c*c);o*=S,l*=S,u*=S,c*=S}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,n,a){let s=i[r],o=i[r+1],l=i[r+2],u=i[r+3],c=n[a],h=n[a+1],f=n[a+2],m=n[a+3];return e[t]=s*m+u*c+o*f-l*h,e[t+1]=o*m+u*h+l*c-s*f,e[t+2]=l*m+u*f+s*h-o*c,e[t+3]=u*m-s*c-o*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(i/2),u=s(r/2),c=s(n/2),h=o(i/2),f=o(r/2),m=o(n/2);switch(a){case"XYZ":this._x=h*u*c+l*f*m,this._y=l*f*c-h*u*m,this._z=l*u*m+h*f*c,this._w=l*u*c-h*f*m;break;case"YXZ":this._x=h*u*c+l*f*m,this._y=l*f*c-h*u*m,this._z=l*u*m-h*f*c,this._w=l*u*c+h*f*m;break;case"ZXY":this._x=h*u*c-l*f*m,this._y=l*f*c+h*u*m,this._z=l*u*m+h*f*c,this._w=l*u*c-h*f*m;break;case"ZYX":this._x=h*u*c-l*f*m,this._y=l*f*c+h*u*m,this._z=l*u*m-h*f*c,this._w=l*u*c+h*f*m;break;case"YZX":this._x=h*u*c+l*f*m,this._y=l*f*c+h*u*m,this._z=l*u*m-h*f*c,this._w=l*u*c-h*f*m;break;case"XZY":this._x=h*u*c-l*f*m,this._y=l*f*c-h*u*m,this._z=l*u*m+h*f*c,this._w=l*u*c+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],u=t[6],c=t[10],h=i+s+c;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-o)*f,this._y=(n-l)*f,this._z=(a-r)*f}else if(i>s&&i>c){let f=2*Math.sqrt(1+i-s-c);this._w=(u-o)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(n+l)/f}else if(s>c){let f=2*Math.sqrt(1+s-i-c);this._w=(n-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+c-i-s);this._w=(a-r)/f,this._x=(n+l)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,u=t._w;return this._x=i*u+a*s+r*l-n*o,this._y=r*u+a*o+n*s-i*l,this._z=n*u+a*l+i*o-r*s,this._w=a*u-i*s-r*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),u=Math.atan2(l,s),c=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*c+this._w*h,this._x=i*c+this._x*h,this._y=r*c+this._y*h,this._z=n*c+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),n=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(n),i*Math.cos(n),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class a0{constructor(t=0,i=0,r=0){a0.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(lm.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(lm.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6]*n,this.y=a[1]*i+a[4]*r+a[7]*n,this.z=a[2]*i+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*i+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*i+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*i+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*i+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,u=2*(s*n-o*r),c=2*(o*i-a*n),h=2*(a*r-s*i);return this.x=i+l*u+s*h-o*c,this.y=r+l*c+o*u-a*h,this.z=n+l*h+a*c-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[4]*r+a[8]*n,this.y=a[1]*i+a[5]*r+a[9]*n,this.z=a[2]*i+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,n=t.y,a=t.z,s=i.x,o=i.y,l=i.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(qt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return i*i+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let n=Math.sin(i)*t;return this.x=n*Math.sin(r),this.y=Math.cos(i)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new N,lm=new On,sn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(n,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),No.subVectors(this.max,fs),qn.subVectors(e.a,fs),Kn.subVectors(e.b,fs),Zn.subVectors(e.c,fs),wr.subVectors(Kn,qn),Tr.subVectors(Zn,Kn),cn.subVectors(qn,Zn);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-cn.z,cn.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,cn.z,0,-cn.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-cn.y,cn.x,0];return!dc(t,qn,Kn,Zn,No)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,qn,Kn,Zn,No))?!1:(Uo.crossVectors(wr,Tr),t=[Uo.x,Uo.y,Uo.z],dc(t,qn,Kn,Zn,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},tr=[new N,new N,new N,new N,new N,new N,new N,new N],Pi=new N,Po=new sn,qn=new N,Kn=new N,Zn=new N,wr=new N,Tr=new N,cn=new N,fs=new N,No=new N,Uo=new N,dn=new N;function dc(e,t,i,r,n){for(let a=0,s=e.length-3;a<=s;a+=3){dn.fromArray(e,a);let o=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=t.dot(dn),u=i.dot(dn),c=r.dot(dn);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var F1=new sn,ps=new N,hc=new N,on=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):F1.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ps,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(hc)),this.expandByPoint(ps.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ir=new N,fc=new N,Do=new N,Ar=new N,pc=new N,Io=new N,mc=new N,es=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fc.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(fc);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Do),s=Ar.dot(this.direction),o=-Ar.dot(Do),l=Ar.lengthSq(),u=Math.abs(1-a*a),c,h,f,m;if(u>0)if(c=a*o-s,h=a*s-o,m=n*u,c>=0)if(h>=-m)if(h<=m){let x=1/u;c*=x,h*=x,f=c*(c+a*h+2*s)+h*(a*c+h+2*o)+l}else h=n,c=Math.max(0,-(a*h+s)),f=-c*c+h*(h+2*o)+l;else h=-n,c=Math.max(0,-(a*h+s)),f=-c*c+h*(h+2*o)+l;else h<=-m?(c=Math.max(0,-(-a*n+s)),h=c>0?-n:Math.min(Math.max(-n,-o),n),f=-c*c+h*(h+2*o)+l):h<=m?(c=0,h=Math.min(Math.max(-n,-o),n),f=h*(h+2*o)+l):(c=Math.max(0,-(a*n+s)),h=c>0?n:Math.min(Math.max(-n,-o),n),f=-c*c+h*(h+2*o)+l);else h=a>0?-n:n,c=Math.max(0,-(a*h+s)),f=-c*c+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(fc).addScaledVector(Do,h),f}intersectSphere(e,t){ir.subVectors(e.center,this.origin);let i=ir.dot(this.direction),r=ir.dot(ir)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,s,o,l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(n=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(n=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),c>=0?(s=(e.min.z-h.z)*c,o=(e.max.z-h.z)*c):(s=(e.max.z-h.z)*c,o=(e.min.z-h.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,r,n){pc.subVectors(t,e),Io.subVectors(i,e),mc.crossVectors(pc,Io);let a=this.direction.dot(mc),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Ar.subVectors(this.origin,e);let o=s*this.direction.dot(Io.crossVectors(Ar,Io));if(o<0)return null;let l=s*this.direction.dot(pc.cross(Ar));if(l<0||o+l>a)return null;let u=-s*Ar.dot(mc);return u<0?null:this.at(u/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class jd{constructor(t,i,r,n,a,s,o,l,u,c,h,f,m,x,v,g){jd.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,u,c,h,f,m,x,v,g)}set(t,i,r,n,a,s,o,l,u,c,h,f,m,x,v,g){let d=this.elements;return d[0]=t,d[4]=i,d[8]=r,d[12]=n,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=m,d[7]=x,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jd().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,n=1/Jn.setFromMatrixColumn(t,0).length(),a=1/Jn.setFromMatrixColumn(t,1).length(),s=1/Jn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*a,i[5]=r[5]*a,i[6]=r[6]*a,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),u=Math.sin(n),c=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){let f=s*c,m=s*h,x=o*c,v=o*h;i[0]=l*c,i[4]=-l*h,i[8]=u,i[1]=m+x*u,i[5]=f-v*u,i[9]=-o*l,i[2]=v-f*u,i[6]=x+m*u,i[10]=s*l}else if(t.order==="YXZ"){let f=l*c,m=l*h,x=u*c,v=u*h;i[0]=f+v*o,i[4]=x*o-m,i[8]=s*u,i[1]=s*h,i[5]=s*c,i[9]=-o,i[2]=m*o-x,i[6]=v+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*c,m=l*h,x=u*c,v=u*h;i[0]=f-v*o,i[4]=-s*h,i[8]=x+m*o,i[1]=m+x*o,i[5]=s*c,i[9]=v-f*o,i[2]=-s*u,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*c,m=s*h,x=o*c,v=o*h;i[0]=l*c,i[4]=x*u-m,i[8]=f*u+v,i[1]=l*h,i[5]=v*u+f,i[9]=m*u-x,i[2]=-u,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,m=s*u,x=o*l,v=o*u;i[0]=l*c,i[4]=v-f*h,i[8]=x*h+m,i[1]=h,i[5]=s*c,i[9]=-o*c,i[2]=-u*c,i[6]=m*h+x,i[10]=f-v*h}else if(t.order==="XZY"){let f=s*l,m=s*u,x=o*l,v=o*u;i[0]=l*c,i[4]=-h,i[8]=u*c,i[1]=f*h+v,i[5]=s*c,i[9]=m*h-x,i[2]=x*h-m,i[6]=o*c,i[10]=v*h+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k1,t,z1)}lookAt(t,i,r){let n=this.elements;return li.subVectors(t,i),li.lengthSq()===0&&(li.z=1),li.normalize(),Cr.crossVectors(r,li),Cr.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Cr.crossVectors(r,li)),Cr.normalize(),Oo.crossVectors(li,Cr),n[0]=Cr.x,n[4]=Oo.x,n[8]=li.x,n[1]=Cr.y,n[5]=Oo.y,n[9]=li.y,n[2]=Cr.z,n[6]=Oo.z,n[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[4],l=r[8],u=r[12],c=r[1],h=r[5],f=r[9],m=r[13],x=r[2],v=r[6],g=r[10],d=r[14],p=r[3],_=r[7],S=r[11],C=r[15],w=n[0],L=n[4],b=n[8],E=n[12],T=n[1],B=n[5],Y=n[9],ee=n[13],D=n[2],H=n[6],q=n[10],J=n[14],O=n[3],I=n[7],V=n[11],X=n[15];return a[0]=s*w+o*T+l*D+u*O,a[4]=s*L+o*B+l*H+u*I,a[8]=s*b+o*Y+l*q+u*V,a[12]=s*E+o*ee+l*J+u*X,a[1]=c*w+h*T+f*D+m*O,a[5]=c*L+h*B+f*H+m*I,a[9]=c*b+h*Y+f*q+m*V,a[13]=c*E+h*ee+f*J+m*X,a[2]=x*w+v*T+g*D+d*O,a[6]=x*L+v*B+g*H+d*I,a[10]=x*b+v*Y+g*q+d*V,a[14]=x*E+v*ee+g*J+d*X,a[3]=p*w+_*T+S*D+C*O,a[7]=p*L+_*B+S*H+C*I,a[11]=p*b+_*Y+S*q+C*V,a[15]=p*E+_*ee+S*J+C*X,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],u=t[13],c=t[2],h=t[6],f=t[10],m=t[14],x=t[3],v=t[7],g=t[11],d=t[15];return x*(+a*l*h-n*u*h-a*o*f+r*u*f+n*o*m-r*l*m)+v*(+i*l*m-i*u*f+a*s*f-n*s*m+n*u*c-a*l*c)+g*(+i*u*h-i*o*m-a*s*h+r*s*m+a*o*c-r*u*c)+d*(-n*o*c-i*l*h+i*o*f+n*s*h-r*s*f+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],u=t[7],c=t[8],h=t[9],f=t[10],m=t[11],x=t[12],v=t[13],g=t[14],d=t[15],p=h*g*u-v*f*u+v*l*m-o*g*m-h*l*d+o*f*d,_=x*f*u-c*g*u-x*l*m+s*g*m+c*l*d-s*f*d,S=c*v*u-x*h*u+x*o*m-s*v*m-c*o*d+s*h*d,C=x*h*l-c*v*l-x*o*f+s*v*f+c*o*g-s*h*g,w=i*p+r*_+n*S+a*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/w;return t[0]=p*L,t[1]=(v*f*a-h*g*a-v*n*m+r*g*m+h*n*d-r*f*d)*L,t[2]=(o*g*a-v*l*a+v*n*u-r*g*u-o*n*d+r*l*d)*L,t[3]=(h*l*a-o*f*a-h*n*u+r*f*u+o*n*m-r*l*m)*L,t[4]=_*L,t[5]=(c*g*a-x*f*a+x*n*m-i*g*m-c*n*d+i*f*d)*L,t[6]=(x*l*a-s*g*a-x*n*u+i*g*u+s*n*d-i*l*d)*L,t[7]=(s*f*a-c*l*a+c*n*u-i*f*u-s*n*m+i*l*m)*L,t[8]=S*L,t[9]=(x*h*a-c*v*a-x*r*m+i*v*m+c*r*d-i*h*d)*L,t[10]=(s*v*a-x*o*a+x*r*u-i*v*u-s*r*d+i*o*d)*L,t[11]=(c*o*a-s*h*a-c*r*u+i*h*u+s*r*m-i*o*m)*L,t[12]=C*L,t[13]=(c*v*n-x*h*n+x*r*f-i*v*f-c*r*g+i*h*g)*L,t[14]=(x*o*n-s*v*n-x*r*l+i*v*l+s*r*g-i*o*g)*L,t[15]=(s*h*n-c*o*n+c*r*l-i*h*l-s*r*f+i*o*f)*L,this}scale(t){let i=this.elements,r=t.x,n=t.y,a=t.z;return i[0]*=r,i[4]*=n,i[8]*=a,i[1]*=r,i[5]*=n,i[9]*=a,i[2]*=r,i[6]*=n,i[10]*=a,i[3]*=r,i[7]*=n,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),n=Math.sin(i),a=1-r,s=t.x,o=t.y,l=t.z,u=a*s,c=a*o;return this.set(u*s+r,u*o-n*l,u*l+n*o,0,u*o+n*l,c*o+r,c*l-n*s,0,u*l-n*o,c*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,r){let n=this.elements,a=i._x,s=i._y,o=i._z,l=i._w,u=a+a,c=s+s,h=o+o,f=a*u,m=a*c,x=a*h,v=s*c,g=s*h,d=o*h,p=l*u,_=l*c,S=l*h,C=r.x,w=r.y,L=r.z;return n[0]=(1-(v+d))*C,n[1]=(m+S)*C,n[2]=(x-_)*C,n[3]=0,n[4]=(m-S)*w,n[5]=(1-(f+d))*w,n[6]=(g+p)*w,n[7]=0,n[8]=(x+_)*L,n[9]=(g-p)*L,n[10]=(1-(f+v))*L,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,r){let n=this.elements,a=Jn.set(n[0],n[1],n[2]).length(),s=Jn.set(n[4],n[5],n[6]).length(),o=Jn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Ni.copy(this);let l=1/a,u=1/s,c=1/o;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=c,Ni.elements[9]*=c,Ni.elements[10]*=c,i.setFromRotationMatrix(Ni),r.x=a,r.y=s,r.z=o,this}makePerspective(t,i,r,n,a,s,o=fr){let l=this.elements,u=2*a/(i-t),c=2*a/(r-n),h=(i+t)/(i-t),f=(r+n)/(r-n),m,x;if(o===fr)m=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===Yl)m=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,n,a,s,o=fr){let l=this.elements,u=1/(i-t),c=1/(r-n),h=1/(s-a),f=(i+t)*u,m=(r+n)*c,x,v;if(o===fr)x=(s+a)*h,v=-2*h;else if(o===Yl)x=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Jn=new N,Ni=new Ye,k1=new N(0,0,0),z1=new N(1,1,1),Cr=new N,Oo=new N,li=new N,um=new Ye,cm=new On,s0=class o0{constructor(t=0,i=0,r=0,n=o0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,n=this._order){return this._x=t,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],u=n[5],c=n[9],h=n[2],f=n[6],m=n[10];switch(i){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(um,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};s0.DEFAULT_ORDER="XYZ";var Xh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B1=0,dm=new N,Qn=new On,rr=new Ye,Fo=new N,ms=new N,H1=new N,j1=new On,hm=new N(1,0,0),fm=new N(0,1,0),pm=new N(0,0,1),G1={type:"added"},V1={type:"removed"},oi=class gl extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gl.DEFAULT_UP.clone();let t=new N,i=new s0,r=new On,n=new N(1,1,1);function a(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Xe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=gl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Qn.setFromAxisAngle(t,i),this.quaternion.multiply(Qn),this}rotateOnWorldAxis(t,i){return Qn.setFromAxisAngle(t,i),this.quaternion.premultiply(Qn),this}rotateX(t){return this.rotateOnAxis(hm,t)}rotateY(t){return this.rotateOnAxis(fm,t)}rotateZ(t){return this.rotateOnAxis(pm,t)}translateOnAxis(t,i){return dm.copy(t).applyQuaternion(this.quaternion),this.position.add(dm.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(hm,t)}translateY(t){return this.translateOnAxis(fm,t)}translateZ(t){return this.translateOnAxis(pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Fo.copy(t):Fo.set(t,i,r);let n=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(ms,Fo,this.up):rr.lookAt(Fo,ms,this.up),this.quaternion.setFromRotationMatrix(rr),n&&(rr.extractRotation(n.matrixWorld),Qn.setFromRotationMatrix(rr),this.quaternion.premultiply(Qn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(G1)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(V1)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(rr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,H1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,j1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,n=i.length;r<n;r++){let a=i[r];(a.matrixWorldAutoUpdate===!0||t===!0)&&a.updateMatrixWorld(t)}}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++){let o=n[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),u=s(t.textures),c=s(t.images),h=s(t.shapes),f=s(t.skeletons),m=s(t.animations),x=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),c.length>0&&(r.images=c),h.length>0&&(r.shapes=h),f.length>0&&(r.skeletons=f),m.length>0&&(r.animations=m),x.length>0&&(r.nodes=x)}return r.object=n,r;function s(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}};oi.DEFAULT_UP=new N(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new N,nr=new N,gc=new N,ar=new N,ea=new N,ta=new N,mm=new N,vc=new N,_c=new N,xc=new N,ko=!1,Ta=class vn{constructor(t=new N,i=new N,r=new N){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,n){n.subVectors(r,i),Ui.subVectors(t,i),n.cross(Ui);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,i,r,n,a){Ui.subVectors(n,i),nr.subVectors(r,i),gc.subVectors(t,i);let s=Ui.dot(Ui),o=Ui.dot(nr),l=Ui.dot(gc),u=nr.dot(nr),c=nr.dot(gc),h=s*u-o*o;if(h===0)return a.set(0,0,0),null;let f=1/h,m=(u*l-o*c)*f,x=(s*c-o*l)*f;return a.set(1-m-x,x,m)}static containsPoint(t,i,r,n){return this.getBarycoord(t,i,r,n,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getUV(t,i,r,n,a,s,o,l){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),this.getInterpolation(t,i,r,n,a,s,o,l)}static getInterpolation(t,i,r,n,a,s,o,l){return this.getBarycoord(t,i,r,n,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ar.x),l.addScaledVector(s,ar.y),l.addScaledVector(o,ar.z),l)}static isFrontFacing(t,i,r,n){return Ui.subVectors(r,i),nr.subVectors(t,i),Ui.cross(nr).dot(n)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,n){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,r,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ui.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return vn.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,n,a){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),vn.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}getInterpolation(t,i,r,n,a){return vn.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,n=this.b,a=this.c,s,o;ea.subVectors(n,r),ta.subVectors(a,r),vc.subVectors(t,r);let l=ea.dot(vc),u=ta.dot(vc);if(l<=0&&u<=0)return i.copy(r);_c.subVectors(t,n);let c=ea.dot(_c),h=ta.dot(_c);if(c>=0&&h<=c)return i.copy(n);let f=l*h-c*u;if(f<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(ea,s);xc.subVectors(t,a);let m=ea.dot(xc),x=ta.dot(xc);if(x>=0&&m<=x)return i.copy(a);let v=m*u-l*x;if(v<=0&&u>=0&&x<=0)return o=u/(u-x),i.copy(r).addScaledVector(ta,o);let g=c*x-m*h;if(g<=0&&h-c>=0&&m-x>=0)return mm.subVectors(a,n),o=(h-c)/(h-c+(m-x)),i.copy(n).addScaledVector(mm,o);let d=1/(g+v+f);return s=v*d,o=f*d,i.copy(r).addScaledVector(ea,s).addScaledVector(ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},zo={h:0,s:0,l:0};function yc(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=R1(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=yc(a,n,e+1/3),this.g=yc(a,n,e),this.b=yc(a,n,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=St){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let i=l0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}copyLinearToSRGB(e){return this.r=lc(e.r),this.g=lc(e.g),this.b=lc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return tt.fromWorkingColorSpace(Bt.copy(this),e),Math.round(qt(Bt.r*255,0,255))*65536+Math.round(qt(Bt.g*255,0,255))*256+Math.round(qt(Bt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Bt.copy(this),t);let i=Bt.r,r=Bt.g,n=Bt.b,a=Math.max(i,r,n),s=Math.min(i,r,n),o,l,u=(s+a)/2;if(s===a)o=0,l=0;else{let c=a-s;switch(l=u<=.5?c/(a+s):c/(2-a-s),a){case i:o=(r-n)/c+(r<n?6:0);break;case r:o=(n-i)/c+2;break;case n:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=St){tt.fromWorkingColorSpace(Bt.copy(this),e);let t=Bt.r,i=Bt.g,r=Bt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(zo);let i=sc(br.h,zo.h,t),r=sc(br.s,zo.s,t),n=sc(br.l,zo.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new $e;$e.NAMES=l0;var W1=0,ts=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Ia,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Ud,this.blendEquation=yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ia&&(i.blending=this.blending),this.side!==en&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nd&&(i.blendSrc=this.blendSrc),this.blendDst!==Ud&&(i.blendDst=this.blendDst),this.blendEquation!==yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==im&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},u0=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};X1();function X1(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let u=l-127;u<-27?(r[l]=0,r[l|256]=32768,n[l]=24,n[l|256]=24):u<-14?(r[l]=1024>>-u-14,r[l|256]=1024>>-u-14|32768,n[l]=-u-1,n[l|256]=-u-1):u<=15?(r[l]=u+15<<10,r[l|256]=u+15<<10|32768,n[l]=13,n[l|256]=13):u<128?(r[l]=31744,r[l|256]=64512,n[l]=24,n[l|256]=24):(r[l]=31744,r[l|256]=64512,n[l]=13,n[l|256]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let u=l<<13,c=0;for(;!(u&8388608);)u<<=1,c-=8388608;u&=-8388609,c+=947912704,a[l]=u|c}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var yt=new N,Bo=new Te,ji=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=kr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=cr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kd&&(e.usage=this.usage),e}},c0=class extends ji{constructor(e,t,i){super(new Uint16Array(e),t,i)}},d0=class extends ji{constructor(e,t,i){super(new Uint32Array(e),t,i)}},jt=class extends ji{constructor(e,t,i){super(new Float32Array(e),t,i)}},$1=0,Si=new Ye,Sc=new oi,ia=new N,ui=new sn,gs=new sn,Rt=new N,Sr=class h0 extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?d0:c0)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new Xe().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,i,r){return Si.makeTranslation(t,i,r),this.applyMatrix4(Si),this}scale(t,i,r){return Si.makeScale(t,i,r),this.applyMatrix4(Si),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(t){let i=[];for(let r=0,n=t.length;r<n;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new jt(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,n=i.length;r<n;r++){let a=i[r];ui.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){let r=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(ui.min,gs.min),ui.expandByPoint(Rt),Rt.addVectors(ui.max,gs.max),ui.expandByPoint(Rt)):(ui.expandByPoint(gs.min),ui.expandByPoint(gs.max))}ui.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)Rt.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(Rt));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Rt.fromBufferAttribute(o,u),l&&(ia.fromBufferAttribute(t,u),Rt.add(ia)),n=Math.max(n,r.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.array,n=i.position.array,a=i.normal.array,s=i.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ji(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,u=[],c=[];for(let T=0;T<o;T++)u[T]=new N,c[T]=new N;let h=new N,f=new N,m=new N,x=new Te,v=new Te,g=new Te,d=new N,p=new N;function _(T,B,Y){h.fromArray(n,T*3),f.fromArray(n,B*3),m.fromArray(n,Y*3),x.fromArray(s,T*2),v.fromArray(s,B*2),g.fromArray(s,Y*2),f.sub(h),m.sub(h),v.sub(x),g.sub(x);let ee=1/(v.x*g.y-g.x*v.y);isFinite(ee)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(m,-v.y).multiplyScalar(ee),p.copy(m).multiplyScalar(v.x).addScaledVector(f,-g.x).multiplyScalar(ee),u[T].add(d),u[B].add(d),u[Y].add(d),c[T].add(p),c[B].add(p),c[Y].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:r.length}]);for(let T=0,B=S.length;T<B;++T){let Y=S[T],ee=Y.start,D=Y.count;for(let H=ee,q=ee+D;H<q;H+=3)_(r[H+0],r[H+1],r[H+2])}let C=new N,w=new N,L=new N,b=new N;function E(T){L.fromArray(a,T*3),b.copy(L);let B=u[T];C.copy(B),C.sub(L.multiplyScalar(L.dot(B))).normalize(),w.crossVectors(b,B);let Y=w.dot(c[T])<0?-1:1;l[T*4]=C.x,l[T*4+1]=C.y,l[T*4+2]=C.z,l[T*4+3]=Y}for(let T=0,B=S.length;T<B;++T){let Y=S[T],ee=Y.start,D=Y.count;for(let H=ee,q=ee+D;H<q;H+=3)E(r[H+0]),E(r[H+1]),E(r[H+2])}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,m=r.count;f<m;f++)r.setXYZ(f,0,0,0);let n=new N,a=new N,s=new N,o=new N,l=new N,u=new N,c=new N,h=new N;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(i,x),a.fromBufferAttribute(i,v),s.fromBufferAttribute(i,g),c.subVectors(s,a),h.subVectors(n,a),c.cross(h),o.fromBufferAttribute(r,x),l.fromBufferAttribute(r,v),u.fromBufferAttribute(r,g),o.add(c),l.add(c),u.add(c),r.setXYZ(x,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,m=i.count;f<m;f+=3)n.fromBufferAttribute(i,f+0),a.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),c.subVectors(s,a),h.subVectors(n,a),c.cross(h),r.setXYZ(f+0,c.x,c.y,c.z),r.setXYZ(f+1,c.x,c.y,c.z),r.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Rt.fromBufferAttribute(t,i),Rt.normalize(),t.setXYZ(i,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,h=o.normalized,f=new u.constructor(l.length*c),m=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*c;for(let d=0;d<c;d++)f[x++]=u[m++]}return new ji(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new h0,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],u=t(l,r);i.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let l=[],u=a[o];for(let c=0,h=u.length;c<h;c++){let f=u[c],m=t(f,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let u=r[l];t.data.attributes[l]=u.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){let m=u[h];c.push(m.toJSON(t.data))}c.length>0&&(n[l]=c,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let n=t.attributes;for(let u in n){let c=n[u];this.setAttribute(u,c.clone(i))}let a=t.morphAttributes;for(let u in a){let c=[],h=a[u];for(let f=0,m=h.length;f<m;f++)c.push(h[f].clone(i));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,c=s.length;u<c;u++){let h=s[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gm=new Ye,hn=new es,Ho=new on,vm=new N,ra=new N,na=new N,aa=new N,Ec=new N,jo=new N,Go=new Te,Vo=new Te,Wo=new Te,_m=new N,xm=new N,ym=new N,Xo=new N,$o=new N,at=class extends oi{constructor(e=new Sr,t=new u0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(n&&s){jo.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let u=s[o],c=n[o];u!==0&&(Ec.fromBufferAttribute(c,e),a?jo.addScaledVector(Ec,u):jo.addScaledVector(Ec.sub(t),u))}t.add(jo)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(n),hn.copy(e.ray).recast(e.near),!(Ho.containsPoint(hn.origin)===!1&&(hn.intersectSphere(Ho,vm)===null||hn.origin.distanceToSquared(vm)>(e.far-e.near)**2))&&(gm.copy(n).invert(),hn.copy(e.ray).applyMatrix4(gm),!(i.boundingBox!==null&&hn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hn)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,u=n.attributes.uv1,c=n.attributes.normal,h=n.groups,f=n.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let v=h[m],g=a[v.materialIndex],d=Math.max(v.start,f.start),p=Math.min(s.count,Math.min(v.start+v.count,f.start+f.count));for(let _=d,S=p;_<S;_+=3){let C=s.getX(_),w=s.getX(_+1),L=s.getX(_+2);r=Yo(this,g,e,i,l,u,c,C,w,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(s.count,f.start+f.count);for(let v=m,g=x;v<g;v+=3){let d=s.getX(v),p=s.getX(v+1),_=s.getX(v+2);r=Yo(this,a,e,i,l,u,c,d,p,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let v=h[m],g=a[v.materialIndex],d=Math.max(v.start,f.start),p=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let _=d,S=p;_<S;_+=3){let C=_,w=_+1,L=_+2;r=Yo(this,g,e,i,l,u,c,C,w,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let v=m,g=x;v<g;v+=3){let d=v,p=v+1,_=v+2;r=Yo(this,a,e,i,l,u,c,d,p,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Y1(e,t,i,r,n,a,s,o){let l;if(t.side===si?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===en,o),l===null)return null;$o.copy(o),$o.applyMatrix4(e.matrixWorld);let u=i.ray.origin.distanceTo($o);return u<i.near||u>i.far?null:{distance:u,point:$o.clone(),object:e}}function Yo(e,t,i,r,n,a,s,o,l,u){e.getVertexPosition(o,ra),e.getVertexPosition(l,na),e.getVertexPosition(u,aa);let c=Y1(e,t,i,r,ra,na,aa,Xo);if(c){n&&(Go.fromBufferAttribute(n,o),Vo.fromBufferAttribute(n,l),Wo.fromBufferAttribute(n,u),c.uv=Ta.getInterpolation(Xo,ra,na,aa,Go,Vo,Wo,new Te)),a&&(Go.fromBufferAttribute(a,o),Vo.fromBufferAttribute(a,l),Wo.fromBufferAttribute(a,u),c.uv1=Ta.getInterpolation(Xo,ra,na,aa,Go,Vo,Wo,new Te),c.uv2=c.uv1),s&&(_m.fromBufferAttribute(s,o),xm.fromBufferAttribute(s,l),ym.fromBufferAttribute(s,u),c.normal=Ta.getInterpolation(Xo,ra,na,aa,_m,xm,ym,new N),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new N,materialIndex:0};Ta.getNormal(ra,na,aa,h.normal),c.face=h}return c}var vu=class f0 extends Sr{constructor(t=1,i=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],u=[],c=[],h=[],f=0,m=0;x("z","y","x",-1,-1,r,i,t,s,a,0),x("z","y","x",1,-1,r,i,-t,s,a,1),x("x","z","y",1,1,t,r,i,n,s,2),x("x","z","y",1,-1,t,r,-i,n,s,3),x("x","y","z",1,-1,t,i,r,n,a,4),x("x","y","z",-1,-1,t,i,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2));function x(v,g,d,p,_,S,C,w,L,b,E){let T=S/L,B=C/b,Y=S/2,ee=C/2,D=w/2,H=L+1,q=b+1,J=0,O=0,I=new N;for(let V=0;V<q;V++){let X=V*B-ee;for(let F=0;F<H;F++){let K=F*T-Y;I[v]=K*p,I[g]=X*_,I[d]=D,u.push(I.x,I.y,I.z),I[v]=0,I[g]=0,I[d]=w>0?1:-1,c.push(I.x,I.y,I.z),h.push(F/L),h.push(1-V/b),J+=1}}for(let V=0;V<b;V++)for(let X=0;X<L;X++){let F=f+X+H*V,K=f+X+H*(V+1),re=f+(X+1)+H*(V+1),de=f+(X+1)+H*V;l.push(F,K,de),l.push(K,re,de),O+=6}o.addGroup(m,O,E),m+=O,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new f0(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ya(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let n=e[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=n.clone():Array.isArray(n)?t[i][r]=n.slice():t[i][r]=n}}return t}function Wt(e){let t={};for(let i=0;i<e.length;i++){let r=Ya(e[i]);for(let n in r)t[n]=r[n]}return t}function q1(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function p0(e){return e.getRenderTarget()===null?e.outputColorSpace:tt.workingColorSpace}var K1={clone:Ya,merge:Wt},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},$h=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=fr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=class extends $h{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bd*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*r/o,t-=a.offsetY*i/l,r*=a.width/o,i*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sa=-90,oa=1,Q1=class extends oi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(sa,oa,e,t);r.layers=this.layers,this.add(r);let n=new di(sa,oa,e,t);n.layers=this.layers,this.add(n);let a=new di(sa,oa,e,t);a.layers=this.layers,this.add(a);let s=new di(sa,oa,e,t);s.layers=this.layers,this.add(s);let o=new di(sa,oa,e,t);o.layers=this.layers,this.add(o);let l=new di(sa,oa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===fr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,u]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(c,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},m0=class extends Qi{constructor(e,t,i,r,n,a,s,o,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Wa,super(e,t,i,r,n,a,s,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eM=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ds("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Rn?St:Ti),this.texture=new m0(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vu(5,5,5),n=new Fn({name:"CubemapFromEquirect",uniforms:Ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Yr});n.uniforms.tEquirect.value=t;let a=new at(r,n),s=t.minFilter;return t.minFilter===eo&&(t.minFilter=wi),new Q1(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},Mc=new N,tM=new N,iM=new Xe,Pr=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mc.subVectors(i,t).cross(tM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||iM.getNormalMatrix(e),r=this.coplanarPoint(Mc).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fn=new on,qo=new N,_u=class{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,n=new Pr,a=new Pr){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fr){let i=this.planes,r=e.elements,n=r[0],a=r[1],s=r[2],o=r[3],l=r[4],u=r[5],c=r[6],h=r[7],f=r[8],m=r[9],x=r[10],v=r[11],g=r[12],d=r[13],p=r[14],_=r[15];if(i[0].setComponents(o-n,h-l,v-f,_-g).normalize(),i[1].setComponents(o+n,h+l,v+f,_+g).normalize(),i[2].setComponents(o+a,h+u,v+m,_+d).normalize(),i[3].setComponents(o-a,h-u,v-m,_-d).normalize(),i[4].setComponents(o-s,h-c,v-x,_-p).normalize(),t===fr)i[5].setComponents(o+s,h+c,v+x,_+p).normalize();else if(t===Yl)i[5].setComponents(s,c,x,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(e){return fn.center.set(0,0,0),fn.radius=.7071067811865476,fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(qo.x=r.normal.x>0?e.max.x:e.min.x,qo.y=r.normal.y>0?e.max.y:e.min.y,qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function g0(){let e=null,t=!1,i=null,r=null;function n(a,s){i(a,s),r=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function rM(e,t){let i=t.isWebGL2,r=new WeakMap;function n(u,c){let h=u.array,f=u.usage,m=h.byteLength,x=e.createBuffer();e.bindBuffer(c,x),e.bufferData(c,h,f),u.onUploadCallback();let v;if(h instanceof Float32Array)v=e.FLOAT;else if(h instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(i)v=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=e.SHORT;else if(h instanceof Uint32Array)v=e.UNSIGNED_INT;else if(h instanceof Int32Array)v=e.INT;else if(h instanceof Int8Array)v=e.BYTE;else if(h instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:m}}function a(u,c,h){let f=c.array,m=c._updateRange,x=c.updateRanges;if(e.bindBuffer(h,u),m.count===-1&&x.length===0&&e.bufferSubData(h,0,f),x.length!==0){for(let v=0,g=x.length;v<g;v++){let d=x[v];i?e.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):e.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}c.clearUpdateRanges()}m.count!==-1&&(i?e.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):e.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),c.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),r.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let c=r.get(u);c&&(e.deleteBuffer(c.buffer),r.delete(u))}function l(u,c){if(u.isGLBufferAttribute){let f=r.get(u);(!f||f.version<u.version)&&r.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let h=r.get(u);if(h===void 0)r.set(u,n(u,c));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,u,c),h.version=u.version}}return{get:s,remove:o,update:l}}var qa=class v0 extends Sr{constructor(t=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:n};let a=t/2,s=i/2,o=Math.floor(r),l=Math.floor(n),u=o+1,c=l+1,h=t/o,f=i/l,m=[],x=[],v=[],g=[];for(let d=0;d<c;d++){let p=d*f-s;for(let _=0;_<u;_++){let S=_*h-a;x.push(S,-p,0),v.push(0,0,1),g.push(_/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let p=0;p<o;p++){let _=p+u*d,S=p+u*(d+1),C=p+1+u*(d+1),w=p+1+u*d;m.push(_,S,w),m.push(S,C,w)}this.setIndex(m),this.setAttribute("position",new jt(x,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new v0(t.width,t.height,t.widthSegments,t.heightSegments)}},nM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lM=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,uM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hM=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,pM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_M=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,TM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,AM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,CM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,RM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,LM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DM="gl_FragColor = linearToOutputTexel( gl_FragColor );",IM=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,OM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,HM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,VM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,XM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$M=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ZM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,JM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ew=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,aw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ow=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vw=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_w=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,xw=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Sw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ew=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ww=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Aw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Uw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ow=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Bw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Hw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ww=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$w=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,iT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,dT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_T=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ST=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ET=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,TT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,NT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,IT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,OT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fe={alphahash_fragment:nM,alphahash_pars_fragment:aM,alphamap_fragment:sM,alphamap_pars_fragment:oM,alphatest_fragment:lM,alphatest_pars_fragment:uM,aomap_fragment:cM,aomap_pars_fragment:dM,batching_pars_vertex:hM,batching_vertex:fM,begin_vertex:pM,beginnormal_vertex:mM,bsdfs:gM,iridescence_fragment:vM,bumpmap_pars_fragment:_M,clipping_planes_fragment:xM,clipping_planes_pars_fragment:yM,clipping_planes_pars_vertex:SM,clipping_planes_vertex:EM,color_fragment:MM,color_pars_fragment:wM,color_pars_vertex:TM,color_vertex:AM,common:CM,cube_uv_reflection_fragment:bM,defaultnormal_vertex:RM,displacementmap_pars_vertex:LM,displacementmap_vertex:PM,emissivemap_fragment:NM,emissivemap_pars_fragment:UM,colorspace_fragment:DM,colorspace_pars_fragment:IM,envmap_fragment:OM,envmap_common_pars_fragment:FM,envmap_pars_fragment:kM,envmap_pars_vertex:zM,envmap_physical_pars_fragment:ZM,envmap_vertex:BM,fog_vertex:HM,fog_pars_vertex:jM,fog_fragment:GM,fog_pars_fragment:VM,gradientmap_pars_fragment:WM,lightmap_fragment:XM,lightmap_pars_fragment:$M,lights_lambert_fragment:YM,lights_lambert_pars_fragment:qM,lights_pars_begin:KM,lights_toon_fragment:JM,lights_toon_pars_fragment:QM,lights_phong_fragment:ew,lights_phong_pars_fragment:tw,lights_physical_fragment:iw,lights_physical_pars_fragment:rw,lights_fragment_begin:nw,lights_fragment_maps:aw,lights_fragment_end:sw,logdepthbuf_fragment:ow,logdepthbuf_pars_fragment:lw,logdepthbuf_pars_vertex:uw,logdepthbuf_vertex:cw,map_fragment:dw,map_pars_fragment:hw,map_particle_fragment:fw,map_particle_pars_fragment:pw,metalnessmap_fragment:mw,metalnessmap_pars_fragment:gw,morphcolor_vertex:vw,morphnormal_vertex:_w,morphtarget_pars_vertex:xw,morphtarget_vertex:yw,normal_fragment_begin:Sw,normal_fragment_maps:Ew,normal_pars_fragment:Mw,normal_pars_vertex:ww,normal_vertex:Tw,normalmap_pars_fragment:Aw,clearcoat_normal_fragment_begin:Cw,clearcoat_normal_fragment_maps:bw,clearcoat_pars_fragment:Rw,iridescence_pars_fragment:Lw,opaque_fragment:Pw,packing:Nw,premultiplied_alpha_fragment:Uw,project_vertex:Dw,dithering_fragment:Iw,dithering_pars_fragment:Ow,roughnessmap_fragment:Fw,roughnessmap_pars_fragment:kw,shadowmap_pars_fragment:zw,shadowmap_pars_vertex:Bw,shadowmap_vertex:Hw,shadowmask_pars_fragment:jw,skinbase_vertex:Gw,skinning_pars_vertex:Vw,skinning_vertex:Ww,skinnormal_vertex:Xw,specularmap_fragment:$w,specularmap_pars_fragment:Yw,tonemapping_fragment:qw,tonemapping_pars_fragment:Kw,transmission_fragment:Zw,transmission_pars_fragment:Jw,uv_pars_fragment:Qw,uv_pars_vertex:eT,uv_vertex:tT,worldpos_vertex:iT,background_vert:rT,background_frag:nT,backgroundCube_vert:aT,backgroundCube_frag:sT,cube_vert:oT,cube_frag:lT,depth_vert:uT,depth_frag:cT,distanceRGBA_vert:dT,distanceRGBA_frag:hT,equirect_vert:fT,equirect_frag:pT,linedashed_vert:mT,linedashed_frag:gT,meshbasic_vert:vT,meshbasic_frag:_T,meshlambert_vert:xT,meshlambert_frag:yT,meshmatcap_vert:ST,meshmatcap_frag:ET,meshnormal_vert:MT,meshnormal_frag:wT,meshphong_vert:TT,meshphong_frag:AT,meshphysical_vert:CT,meshphysical_frag:bT,meshtoon_vert:RT,meshtoon_frag:LT,points_vert:PT,points_frag:NT,shadow_vert:UT,shadow_frag:DT,sprite_vert:IT,sprite_frag:OT},ce={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},qi={basic:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new $e(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Wt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Wt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new $e(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Wt([ce.points,ce.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Wt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Wt([ce.common,ce.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Wt([ce.sprite,ce.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Wt([ce.common,ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Wt([ce.lights,ce.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};qi.physical={uniforms:Wt([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Ko={r:0,b:0,g:0};function FT(e,t,i,r,n,a,s){let o=new $e(0),l=a===!0?0:1,u,c,h=null,f=0,m=null;function x(g,d){let p=!1,_=d.isScene===!0?d.background:null;_&&_.isTexture&&(_=(d.backgroundBlurriness>0?i:t).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),p=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?r.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||p)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===mu)?(c===void 0&&(c=new at(new vu(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ya(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=tt.getTransfer(_.colorSpace)!==ot,(h!==_||f!==_.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,m=e.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new at(new qa(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ya(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=tt.getTransfer(_.colorSpace)!==ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,m=e.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function v(g,d){g.getRGB(Ko,p0(e)),r.buffers.color.setClear(Ko.r,Ko.g,Ko.b,d,s)}return{getClearColor:function(){return o},setClearColor:function(g,d=1){o.set(g),l=d,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(o,l)},render:x}}function kT(e,t,i,r){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get("OES_vertex_array_object"),s=r.isWebGL2||a!==null,o={},l=g(null),u=l,c=!1;function h(D,H,q,J,O){let I=!1;if(s){let V=v(J,q,H);u!==V&&(u=V,m(u.object)),I=d(D,J,q,O),I&&p(D,J,q,O)}else{let V=H.wireframe===!0;(u.geometry!==J.id||u.program!==q.id||u.wireframe!==V)&&(u.geometry=J.id,u.program=q.id,u.wireframe=V,I=!0)}O!==null&&i.update(O,e.ELEMENT_ARRAY_BUFFER),(I||c)&&(c=!1,b(D,H,q,J),O!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(O).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function m(D){return r.isWebGL2?e.bindVertexArray(D):a.bindVertexArrayOES(D)}function x(D){return r.isWebGL2?e.deleteVertexArray(D):a.deleteVertexArrayOES(D)}function v(D,H,q){let J=q.wireframe===!0,O=o[D.id];O===void 0&&(O={},o[D.id]=O);let I=O[H.id];I===void 0&&(I={},O[H.id]=I);let V=I[J];return V===void 0&&(V=g(f()),I[J]=V),V}function g(D){let H=[],q=[],J=[];for(let O=0;O<n;O++)H[O]=0,q[O]=0,J[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:q,attributeDivisors:J,object:D,attributes:{},index:null}}function d(D,H,q,J){let O=u.attributes,I=H.attributes,V=0,X=q.getAttributes();for(let F in X)if(X[F].location>=0){let K=O[F],re=I[F];if(re===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),K===void 0||K.attribute!==re||re&&K.data!==re.data)return!0;V++}return u.attributesNum!==V||u.index!==J}function p(D,H,q,J){let O={},I=H.attributes,V=0,X=q.getAttributes();for(let F in X)if(X[F].location>=0){let K=I[F];K===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let re={};re.attribute=K,K&&K.data&&(re.data=K.data),O[F]=re,V++}u.attributes=O,u.attributesNum=V,u.index=J}function _(){let D=u.newAttributes;for(let H=0,q=D.length;H<q;H++)D[H]=0}function S(D){C(D,0)}function C(D,H){let q=u.newAttributes,J=u.enabledAttributes,O=u.attributeDivisors;q[D]=1,J[D]===0&&(e.enableVertexAttribArray(D),J[D]=1),O[D]!==H&&((r.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,H),O[D]=H)}function w(){let D=u.newAttributes,H=u.enabledAttributes;for(let q=0,J=H.length;q<J;q++)H[q]!==D[q]&&(e.disableVertexAttribArray(q),H[q]=0)}function L(D,H,q,J,O,I,V){V===!0?e.vertexAttribIPointer(D,H,q,O,I):e.vertexAttribPointer(D,H,q,J,O,I)}function b(D,H,q,J){if(r.isWebGL2===!1&&(D.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let O=J.attributes,I=q.getAttributes(),V=H.defaultAttributeValues;for(let X in I){let F=I[X];if(F.location>=0){let K=O[X];if(K===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let re=K.normalized,de=K.itemSize,xe=i.get(K);if(xe===void 0)continue;let ye=xe.buffer,Ue=xe.type,be=xe.bytesPerElement,Ze=r.isWebGL2===!0&&(Ue===e.INT||Ue===e.UNSIGNED_INT||K.gpuType===j_);if(K.isInterleavedBufferAttribute){let z=K.data,bt=z.stride,Ge=K.offset;if(z.isInstancedInterleavedBuffer){for(let Ee=0;Ee<F.locationSize;Ee++)C(F.location+Ee,z.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Ee=0;Ee<F.locationSize;Ee++)S(F.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,ye);for(let Ee=0;Ee<F.locationSize;Ee++)L(F.location+Ee,de/F.locationSize,Ue,re,bt*be,(Ge+de/F.locationSize*Ee)*be,Ze)}else{if(K.isInstancedBufferAttribute){for(let z=0;z<F.locationSize;z++)C(F.location+z,K.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let z=0;z<F.locationSize;z++)S(F.location+z);e.bindBuffer(e.ARRAY_BUFFER,ye);for(let z=0;z<F.locationSize;z++)L(F.location+z,de/F.locationSize,Ue,re,de*be,de/F.locationSize*z*be,Ze)}}else if(V!==void 0){let re=V[X];if(re!==void 0)switch(re.length){case 2:e.vertexAttrib2fv(F.location,re);break;case 3:e.vertexAttrib3fv(F.location,re);break;case 4:e.vertexAttrib4fv(F.location,re);break;default:e.vertexAttrib1fv(F.location,re)}}}}w()}function E(){Y();for(let D in o){let H=o[D];for(let q in H){let J=H[q];for(let O in J)x(J[O].object),delete J[O];delete H[q]}delete o[D]}}function T(D){if(o[D.id]===void 0)return;let H=o[D.id];for(let q in H){let J=H[q];for(let O in J)x(J[O].object),delete J[O];delete H[q]}delete o[D.id]}function B(D){for(let H in o){let q=o[H];if(q[D.id]===void 0)continue;let J=q[D.id];for(let O in J)x(J[O].object),delete J[O];delete q[D.id]}}function Y(){ee(),c=!0,u!==l&&(u=l,m(u.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:ee,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:B,initAttributes:_,enableAttribute:S,disableUnusedAttributes:w}}function zT(e,t,i,r){let n=r.isWebGL2,a;function s(c){a=c}function o(c,h){e.drawArrays(a,c,h),i.update(h,a,1)}function l(c,h,f){if(f===0)return;let m,x;if(n)m=e,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](a,c,h,f),i.update(h,a,f)}function u(c,h,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f;x++)this.render(c[x],h[x]);else{m.multiDrawArraysWEBGL(a,c,0,h,0,f);let x=0;for(let v=0;v<f;v++)x+=h[v];i.update(x,a,1)}}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function BT(e,t,i){let r;function n(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",o=i.precision!==void 0?i.precision:"highp",l=a(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let u=s||t.has("WEBGL_draw_buffers"),c=i.logarithmicDepthBuffer===!0,h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),p=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,S=s||t.has("OES_texture_float"),C=_&&S,w=s?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:s,drawBuffers:u,getMaxAnisotropy:n,getMaxPrecision:a,precision:o,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:p,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:C,maxSamples:w}}function HT(e){let t=this,i=null,r=0,n=!1,a=!1,s=new Pr,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||r!==0||n;return n=f,r=h.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,f){i=c(h,f,0)},this.setState=function(h,f,m){let x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,d=e.get(h);if(!n||x===null||x.length===0||a&&!g)a?c(null):u();else{let p=a?0:r,_=p*4,S=d.clippingState||null;l.value=S,S=c(x,f,_,m);for(let C=0;C!==_;++C)S[C]=i[C];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(h,f,m,x){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let d=m+v*4,p=f.matrixWorldInverse;o.getNormalMatrix(p),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,S=m;_!==v;++_,S+=4)s.copy(h[_]).applyMatrix4(p,o),s.normal.toArray(g,S),g[S+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function jT(e){let t=new WeakMap;function i(s,o){return o===Dd?s.mapping=Wa:o===Id&&(s.mapping=Xa),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===Dd||o===Id)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let u=new eM(l.height/2);return u.fromEquirectangularTexture(e,s),t.set(s,u),s.addEventListener("dispose",n),i(u.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var _0=class extends $h{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=u*this.view.offsetY,o=s-u*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Aa=4,Sm=[.125,.215,.35,.446,.526,.582],Sn=20,wc=new _0,Em=new $e,Tc=null,Ac=0,Cc=0,_n=(1+Math.sqrt(5))/2,la=1/_n,Mm=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,_n,la),new N(0,_n,-la),new N(la,0,_n),new N(-la,0,_n),new N(_n,la,0),new N(-_n,la,0)],wm=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(e,i,r,n),t>0&&this._blur(n,0,0,t),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ac,Cc),e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wa||e.mapping===Xa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:to,format:ki,colorSpace:xr,depthBuffer:!1},r=Tm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=GT(n)),this._blurMaterial=VT(n,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,wc)}_sceneToCubeUV(e,t,i,r){let n=new di(90,1,t,i),a=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,u=o.toneMapping;o.getClearColor(Em),o.toneMapping=qr,o.autoClear=!1;let c=new u0({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),h=new at(new vu,c),f=!1,m=e.background;m?m.isColor&&(c.color.copy(m),e.background=null,f=!0):(c.color.copy(Em),f=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(n.up.set(0,a[x],0),n.lookAt(s[x],0,0)):v===1?(n.up.set(0,0,a[x]),n.lookAt(0,s[x],0)):(n.up.set(0,a[x],0),n.lookAt(0,0,s[x]));let g=this._cubeSize;Zo(r,v*g,x>2?g:0,g,g),o.setRenderTarget(r),f&&o.render(h,n),o.render(e,n)}h.geometry.dispose(),h.material.dispose(),o.toneMapping=u,o.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Wa||e.mapping===Xa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;Zo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,wc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let n=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mm[(r-1)%Mm.length];this._blur(e,r-1,r,n,a)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,c=new at(this._lodPlanes[r],l),h=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*f):2*Math.PI/(2*Sn-1),x=n/m,v=isFinite(n)?1+Math.floor(u*x):Sn;v>Sn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Sn}`);let g=[],d=0;for(let w=0;w<Sn;++w){let L=w/x,b=Math.exp(-L*L/2);g.push(b),w===0?d+=b:w<v&&(d+=2*b)}for(let w=0;w<g.length;w++)g[w]=g[w]/d;h.envMap.value=e.texture,h.samples.value=v,h.weights.value=g,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:p}=this;h.dTheta.value=m,h.mipInt.value=p-i;let _=this._sizeLods[r],S=3*_*(r>p-Aa?r-p+Aa:0),C=4*(this._cubeSize-_);Zo(t,S,C,3*_,2*_),o.setRenderTarget(t),o.render(c,wc)}};function GT(e){let t=[],i=[],r=[],n=e,a=e-Aa+1+Sm.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);i.push(o);let l=1/o;s>e-Aa?l=Sm[s-e+Aa-1]:s===0&&(l=0),r.push(l);let u=1/(o-2),c=-u,h=1+u,f=[c,c,h,c,h,h,c,c,h,h,c,h],m=6,x=6,v=3,g=2,d=1,p=new Float32Array(v*x*m),_=new Float32Array(g*x*m),S=new Float32Array(d*x*m);for(let w=0;w<m;w++){let L=w%3*2/3-1,b=w>2?0:-1,E=[L,b,0,L+2/3,b,0,L+2/3,b+1,0,L,b,0,L+2/3,b+1,0,L,b+1,0];p.set(E,v*x*w),_.set(f,g*x*w);let T=[w,w,w,w,w,w];S.set(T,d*x*w)}let C=new Sr;C.setAttribute("position",new ji(p,v)),C.setAttribute("uv",new ji(_,g)),C.setAttribute("faceIndex",new ji(S,d)),t.push(C),n>Aa&&n--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Tm(e,t,i){let r=new In(e,t,i);return r.texture.mapping=mu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zo(e,t,i,r,n){e.viewport.set(t,i,r,n),e.scissor.set(t,i,r,n)}function VT(e,t,i){let r=new Float32Array(Sn),n=new N(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Sn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function Am(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function Cm(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function Yh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function WT(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,u=l===Dd||l===Id,c=l===Wa||l===Xa;if(u||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=t.get(o);return i===null&&(i=new wm(e)),h=u?i.fromEquirectangular(o,h):i.fromCubemap(o,h),t.set(o,h),h.texture}else{if(t.has(o))return t.get(o).texture;{let h=o.image;if(u&&h&&h.height>0||c&&h&&n(h)){i===null&&(i=new wm(e));let f=u?i.fromEquirectangular(o):i.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",a),f.texture}else return null}}}return o}function n(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function a(o){let l=o.target;l.removeEventListener("dispose",a);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function XT(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let n;switch(r){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(r)}return t[r]=n,n}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){let n=i(r);return n===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function $T(e,t,i,r){let n={},a=new WeakMap;function s(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let v=f.morphAttributes[x];for(let g=0,d=v.length;g<d;g++)t.remove(v[g])}f.removeEventListener("dispose",s),delete n[f.id];let m=a.get(f);m&&(t.remove(m),a.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function o(h,f){return n[f.id]===!0||(f.addEventListener("dispose",s),n[f.id]=!0,i.memory.geometries++),f}function l(h){let f=h.attributes;for(let x in f)t.update(f[x],e.ARRAY_BUFFER);let m=h.morphAttributes;for(let x in m){let v=m[x];for(let g=0,d=v.length;g<d;g++)t.update(v[g],e.ARRAY_BUFFER)}}function u(h){let f=[],m=h.index,x=h.attributes.position,v=0;if(m!==null){let p=m.array;v=m.version;for(let _=0,S=p.length;_<S;_+=3){let C=p[_+0],w=p[_+1],L=p[_+2];f.push(C,w,w,L,L,C)}}else if(x!==void 0){let p=x.array;v=x.version;for(let _=0,S=p.length/3-1;_<S;_+=3){let C=_+0,w=_+1,L=_+2;f.push(C,w,w,L,L,C)}}else return;let g=new(e0(f)?d0:c0)(f,1);g.version=v;let d=a.get(h);d&&t.remove(d),a.set(h,g)}function c(h){let f=a.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&u(h)}else u(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function YT(e,t,i,r){let n=r.isWebGL2,a;function s(m){a=m}let o,l;function u(m){o=m.type,l=m.bytesPerElement}function c(m,x){e.drawElements(a,x,o,m*l),i.update(x,a,1)}function h(m,x,v){if(v===0)return;let g,d;if(n)g=e,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](a,x,o,m*l,v),i.update(x,a,v)}function f(m,x,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<v;d++)this.render(m[d]/l,x[d]);else{g.multiDrawElementsWEBGL(a,x,0,o,m,0,v);let d=0;for(let p=0;p<v;p++)d+=x[p];i.update(d,a,1)}}this.setMode=s,this.setIndex=u,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function qT(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(a/3);break;case e.LINES:i.lines+=o*(a/2);break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:r}}function KT(e,t){return e[0]-t[0]}function ZT(e,t){return Math.abs(t[1])-Math.abs(e[1])}function JT(e,t,i){let r={},n=new Float32Array(8),a=new WeakMap,s=new dt,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function l(u,c,h){let f=u.morphTargetInfluences;if(t.isWebGL2===!0){let m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=m!==void 0?m.length:0,v=a.get(c);if(v===void 0||v.count!==x){let p=function(){ee.dispose(),a.delete(c),c.removeEventListener("dispose",p)};v!==void 0&&v.texture.dispose();let _=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],L=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],E=0;_===!0&&(E=1),S===!0&&(E=2),C===!0&&(E=3);let T=c.attributes.position.count*E,B=1;T>t.maxTextureSize&&(B=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let Y=new Float32Array(T*B*4*x),ee=new n0(Y,T,B,x);ee.type=kr,ee.needsUpdate=!0;let D=E*4;for(let H=0;H<x;H++){let q=w[H],J=L[H],O=b[H],I=T*B*4*H;for(let V=0;V<q.count;V++){let X=V*D;_===!0&&(s.fromBufferAttribute(q,V),Y[I+X+0]=s.x,Y[I+X+1]=s.y,Y[I+X+2]=s.z,Y[I+X+3]=0),S===!0&&(s.fromBufferAttribute(J,V),Y[I+X+4]=s.x,Y[I+X+5]=s.y,Y[I+X+6]=s.z,Y[I+X+7]=0),C===!0&&(s.fromBufferAttribute(O,V),Y[I+X+8]=s.x,Y[I+X+9]=s.y,Y[I+X+10]=s.z,Y[I+X+11]=O.itemSize===4?s.w:1)}}v={count:x,texture:ee,size:new Te(T,B)},a.set(c,v),c.addEventListener("dispose",p)}let g=0;for(let p=0;p<f.length;p++)g+=f[p];let d=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(e,"morphTargetBaseInfluence",d),h.getUniforms().setValue(e,"morphTargetInfluences",f),h.getUniforms().setValue(e,"morphTargetsTexture",v.texture,i),h.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,x=r[c.id];if(x===void 0||x.length!==m){x=[];for(let _=0;_<m;_++)x[_]=[_,0];r[c.id]=x}for(let _=0;_<m;_++){let S=x[_];S[0]=_,S[1]=f[_]}x.sort(ZT);for(let _=0;_<8;_++)_<m&&x[_][1]?(o[_][0]=x[_][0],o[_][1]=x[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(KT);let v=c.morphAttributes.position,g=c.morphAttributes.normal,d=0;for(let _=0;_<8;_++){let S=o[_],C=S[0],w=S[1];C!==Number.MAX_SAFE_INTEGER&&w?(v&&c.getAttribute("morphTarget"+_)!==v[C]&&c.setAttribute("morphTarget"+_,v[C]),g&&c.getAttribute("morphNormal"+_)!==g[C]&&c.setAttribute("morphNormal"+_,g[C]),n[_]=w,d+=w):(v&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),g&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),n[_]=0)}let p=c.morphTargetsRelative?1:1-d;h.getUniforms().setValue(e,"morphTargetBaseInfluence",p),h.getUniforms().setValue(e,"morphTargetInfluences",n)}}return{update:l}}function QT(e,t,i,r){let n=new WeakMap;function a(l){let u=r.render.frame,c=l.geometry,h=t.get(l,c);if(n.get(h)!==u&&(t.update(h),n.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==u&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==u&&(f.update(),n.set(f,u))}return h}function s(){n=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:a,dispose:s}}var x0=class extends Qi{constructor(e,t,i,r,n,a,s,o,l,u){if(u=u!==void 0?u:bn,u!==bn&&u!==$a)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===bn&&(i=Fr),i===void 0&&u===$a&&(i=Cn),super(null,r,n,a,s,o,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Yt,this.minFilter=o!==void 0?o:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},y0=new Qi,S0=new x0(1,1);S0.compareFunction=Z_;var E0=new n0,M0=new O1,w0=new m0,bm=[],Rm=[],Lm=new Float32Array(16),Pm=new Float32Array(9),Nm=new Float32Array(4);function is(e,t,i){let r=e[0];if(r<=0||r>0)return e;let n=t*i,a=bm[n];if(a===void 0&&(a=new Float32Array(n),bm[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function At(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ct(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function xu(e,t){let i=Rm[t];i===void 0&&(i=new Int32Array(t),Rm[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function eA(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function tA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(At(i,t))return;e.uniform2fv(this.addr,t),Ct(i,t)}}function iA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(At(i,t))return;e.uniform3fv(this.addr,t),Ct(i,t)}}function rA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(At(i,t))return;e.uniform4fv(this.addr,t),Ct(i,t)}}function nA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(At(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ct(i,t)}else{if(At(i,r))return;Nm.set(r),e.uniformMatrix2fv(this.addr,!1,Nm),Ct(i,r)}}function aA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(At(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ct(i,t)}else{if(At(i,r))return;Pm.set(r),e.uniformMatrix3fv(this.addr,!1,Pm),Ct(i,r)}}function sA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(At(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ct(i,t)}else{if(At(i,r))return;Lm.set(r),e.uniformMatrix4fv(this.addr,!1,Lm),Ct(i,r)}}function oA(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function lA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(At(i,t))return;e.uniform2iv(this.addr,t),Ct(i,t)}}function uA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(At(i,t))return;e.uniform3iv(this.addr,t),Ct(i,t)}}function cA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(At(i,t))return;e.uniform4iv(this.addr,t),Ct(i,t)}}function dA(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function hA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(At(i,t))return;e.uniform2uiv(this.addr,t),Ct(i,t)}}function fA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(At(i,t))return;e.uniform3uiv(this.addr,t),Ct(i,t)}}function pA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(At(i,t))return;e.uniform4uiv(this.addr,t),Ct(i,t)}}function mA(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n);let a=this.type===e.SAMPLER_2D_SHADOW?S0:y0;i.setTexture2D(t||a,n)}function gA(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(t||M0,n)}function vA(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(t||w0,n)}function _A(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(t||E0,n)}function xA(e){switch(e){case 5126:return eA;case 35664:return tA;case 35665:return iA;case 35666:return rA;case 35674:return nA;case 35675:return aA;case 35676:return sA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return uA;case 35669:case 35673:return cA;case 5125:return dA;case 36294:return hA;case 36295:return fA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}function yA(e,t){e.uniform1fv(this.addr,t)}function SA(e,t){let i=is(t,this.size,2);e.uniform2fv(this.addr,i)}function EA(e,t){let i=is(t,this.size,3);e.uniform3fv(this.addr,i)}function MA(e,t){let i=is(t,this.size,4);e.uniform4fv(this.addr,i)}function wA(e,t){let i=is(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function TA(e,t){let i=is(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function AA(e,t){let i=is(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function CA(e,t){e.uniform1iv(this.addr,t)}function bA(e,t){e.uniform2iv(this.addr,t)}function RA(e,t){e.uniform3iv(this.addr,t)}function LA(e,t){e.uniform4iv(this.addr,t)}function PA(e,t){e.uniform1uiv(this.addr,t)}function NA(e,t){e.uniform2uiv(this.addr,t)}function UA(e,t){e.uniform3uiv(this.addr,t)}function DA(e,t){e.uniform4uiv(this.addr,t)}function IA(e,t,i){let r=this.cache,n=t.length,a=xu(i,n);At(r,a)||(e.uniform1iv(this.addr,a),Ct(r,a));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||y0,a[s])}function OA(e,t,i){let r=this.cache,n=t.length,a=xu(i,n);At(r,a)||(e.uniform1iv(this.addr,a),Ct(r,a));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||M0,a[s])}function FA(e,t,i){let r=this.cache,n=t.length,a=xu(i,n);At(r,a)||(e.uniform1iv(this.addr,a),Ct(r,a));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||w0,a[s])}function kA(e,t,i){let r=this.cache,n=t.length,a=xu(i,n);At(r,a)||(e.uniform1iv(this.addr,a),Ct(r,a));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||E0,a[s])}function zA(e){switch(e){case 5126:return yA;case 35664:return SA;case 35665:return EA;case 35666:return MA;case 35674:return wA;case 35675:return TA;case 35676:return AA;case 5124:case 35670:return CA;case 35667:case 35671:return bA;case 35668:case 35672:return RA;case 35669:case 35673:return LA;case 5125:return PA;case 36294:return NA;case 36295:return UA;case 36296:return DA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return kA}}var BA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xA(t.type)}},HA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zA(t.type)}},jA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let s=r[n];s.setValue(e,t[s.id],i)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Um(e,t){e.seq.push(t),e.map[t.id]=t}function GA(e,t,i){let r=e.name,n=r.length;for(bc.lastIndex=0;;){let a=bc.exec(r),s=bc.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===n){Um(i,u===void 0?new BA(o,e,t):new HA(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new jA(o),Um(i,c)),i=c}}}var vl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);GA(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Dm(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var VA=37297,WA=0;function XA(e,t){let i=e.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function $A(e){let t=tt.getPrimaries(tt.workingColorSpace),i=tt.getPrimaries(e),r;switch(t===i?r="":t===$l&&i===Xl?r="LinearDisplayP3ToLinearSRGB":t===Xl&&i===$l&&(r="LinearSRGBToLinearDisplayP3"),e){case xr:case gu:return[r,"LinearTransferOETF"];case St:case Wh:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[r,"LinearTransferOETF"]}}function Im(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),n=e.getShaderInfoLog(t).trim();if(r&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+n+`

`+XA(e.getShaderSource(t),s)}else return n}function YA(e,t){let i=$A(t);return`vec4 ${e}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function qA(e,t){let i;switch(t){case a1:i="Linear";break;case s1:i="Reinhard";break;case o1:i="OptimizedCineon";break;case B_:i="ACESFilmic";break;case u1:i="AgX";break;case l1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function KA(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ca).join(`
`)}function ZA(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ca).join(`
`)}function JA(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function QA(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ca(e){return e!==""}function Om(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(e){return e.replace(eC,iC)}var tC=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function iC(e,t){let i=Fe[t];if(i===void 0){let r=tC.get(t);if(r!==void 0)i=Fe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Gd(i)}var rC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(e){return e.replace(rC,nC)}function nC(e,t,i,r){let n="";for(let a=parseInt(t);a<parseInt(i);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function zm(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function aC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===F_?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===k_?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===sr&&(t="SHADOWMAP_TYPE_VSM"),t}function sC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Wa:case Xa:t="ENVMAP_TYPE_CUBE";break;case mu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Xa:t="ENVMAP_MODE_REFRACTION";break}return t}function lC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case z_:t="ENVMAP_BLENDING_MULTIPLY";break;case r1:t="ENVMAP_BLENDING_MIX";break;case n1:t="ENVMAP_BLENDING_ADD";break}return t}function uC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:r,maxMip:i}}function cC(e,t,i,r){let n=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,l=aC(i),u=sC(i),c=oC(i),h=lC(i),f=uC(i),m=i.isWebGL2?"":KA(i),x=ZA(i),v=JA(a),g=n.createProgram(),d,p,_=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(d=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ca).join(`
`),d.length>0&&(d+=`
`),p=[m,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ca).join(`
`),p.length>0&&(p+=`
`)):(d=[zm(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),p=[m,zm(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==qr?"#define TONE_MAPPING":"",i.toneMapping!==qr?Fe.tonemapping_pars_fragment:"",i.toneMapping!==qr?qA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,YA("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ca).join(`
`)),s=Gd(s),s=Om(s,i),s=Fm(s,i),o=Gd(o),o=Om(o,i),o=Fm(o,i),s=km(s),o=km(o),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===rm?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===rm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+d+s,C=_+p+o,w=Dm(n,n.VERTEX_SHADER,S),L=Dm(n,n.FRAGMENT_SHADER,C);n.attachShader(g,w),n.attachShader(g,L),i.index0AttributeName!==void 0?n.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function b(Y){if(e.debug.checkShaderErrors){let ee=n.getProgramInfoLog(g).trim(),D=n.getShaderInfoLog(w).trim(),H=n.getShaderInfoLog(L).trim(),q=!0,J=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,g,w,L);else{let O=Im(n,w,"vertex"),I=Im(n,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+O+`
`+I)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(D===""||H==="")&&(J=!1);J&&(Y.diagnostics={runnable:q,programLog:ee,vertexShader:{log:D,prefix:d},fragmentShader:{log:H,prefix:p}})}n.deleteShader(w),n.deleteShader(L),E=new vl(n,g),T=QA(n,g)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let B=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=n.getProgramParameter(g,VA)),B},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=WA++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=L,this}var dC=0,hC=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fC(e),t.set(e,i)),i}},fC=class{constructor(e){this.id=dC++,this.code=e,this.usedTimes=0}};function pC(e,t,i,r,n,a,s){let o=new Xh,l=new hC,u=[],c=n.isWebGL2,h=n.logarithmicDepthBuffer,f=n.vertexTextures,m=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return E===0?"uv":`uv${E}`}function g(E,T,B,Y,ee){let D=Y.fog,H=ee.geometry,q=E.isMeshStandardMaterial?Y.environment:null,J=(E.isMeshStandardMaterial?i:t).get(E.envMap||q),O=J&&J.mapping===mu?J.image.height:null,I=x[E.type];E.precision!==null&&(m=n.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,X=V!==void 0?V.length:0,F=0;H.morphAttributes.position!==void 0&&(F=1),H.morphAttributes.normal!==void 0&&(F=2),H.morphAttributes.color!==void 0&&(F=3);let K,re,de,xe;if(I){let vt=qi[I];K=vt.vertexShader,re=vt.fragmentShader}else K=E.vertexShader,re=E.fragmentShader,l.update(E),de=l.getVertexShaderID(E),xe=l.getFragmentShaderID(E);let ye=e.getRenderTarget(),Ue=ee.isInstancedMesh===!0,be=ee.isBatchedMesh===!0,Ze=!!E.map,z=!!E.matcap,bt=!!J,Ge=!!E.aoMap,Ee=!!E.lightMap,Ce=!!E.bumpMap,Ie=!!E.normalMap,ke=!!E.displacementMap,Oe=!!E.emissiveMap,R=!!E.metalnessMap,M=!!E.roughnessMap,j=E.anisotropy>0,se=E.clearcoat>0,te=E.iridescence>0,ae=E.sheen>0,Ae=E.transmission>0,fe=j&&!!E.anisotropyMap,_e=se&&!!E.clearcoatMap,Se=se&&!!E.clearcoatNormalMap,De=se&&!!E.clearcoatRoughnessMap,ie=te&&!!E.iridescenceMap,P=te&&!!E.iridescenceThicknessMap,Q=ae&&!!E.sheenColorMap,me=ae&&!!E.sheenRoughnessMap,le=!!E.specularMap,ge=!!E.specularColorMap,Re=!!E.specularIntensityMap,Ve=Ae&&!!E.transmissionMap,qe=Ae&&!!E.thicknessMap,Qe=!!E.gradientMap,oe=!!E.alphaMap,U=E.alphaTest>0,ue=!!E.alphaHash,pe=!!E.extensions,Le=!!H.attributes.uv1,Me=!!H.attributes.uv2,it=!!H.attributes.uv3,ut=qr;return E.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ut=e.toneMapping),{isWebGL2:c,shaderID:I,shaderType:E.type,shaderName:E.name,vertexShader:K,fragmentShader:re,defines:E.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:be,instancing:Ue,instancingColor:Ue&&ee.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ye===null?e.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:xr,map:Ze,matcap:z,envMap:bt,envMapMode:bt&&J.mapping,envMapCubeUVHeight:O,aoMap:Ge,lightMap:Ee,bumpMap:Ce,normalMap:Ie,displacementMap:f&&ke,emissiveMap:Oe,normalMapObjectSpace:Ie&&E.normalMapType===S1,normalMapTangentSpace:Ie&&E.normalMapType===K_,metalnessMap:R,roughnessMap:M,anisotropy:j,anisotropyMap:fe,clearcoat:se,clearcoatMap:_e,clearcoatNormalMap:Se,clearcoatRoughnessMap:De,iridescence:te,iridescenceMap:ie,iridescenceThicknessMap:P,sheen:ae,sheenColorMap:Q,sheenRoughnessMap:me,specularMap:le,specularColorMap:ge,specularIntensityMap:Re,transmission:Ae,transmissionMap:Ve,thicknessMap:qe,gradientMap:Qe,opaque:E.transparent===!1&&E.blending===Ia,alphaMap:oe,alphaTest:U,alphaHash:ue,combine:E.combine,mapUv:Ze&&v(E.map.channel),aoMapUv:Ge&&v(E.aoMap.channel),lightMapUv:Ee&&v(E.lightMap.channel),bumpMapUv:Ce&&v(E.bumpMap.channel),normalMapUv:Ie&&v(E.normalMap.channel),displacementMapUv:ke&&v(E.displacementMap.channel),emissiveMapUv:Oe&&v(E.emissiveMap.channel),metalnessMapUv:R&&v(E.metalnessMap.channel),roughnessMapUv:M&&v(E.roughnessMap.channel),anisotropyMapUv:fe&&v(E.anisotropyMap.channel),clearcoatMapUv:_e&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:P&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(E.sheenRoughnessMap.channel),specularMapUv:le&&v(E.specularMap.channel),specularColorMapUv:ge&&v(E.specularColorMap.channel),specularIntensityMapUv:Re&&v(E.specularIntensityMap.channel),transmissionMapUv:Ve&&v(E.transmissionMap.channel),thicknessMapUv:qe&&v(E.thicknessMap.channel),alphaMapUv:oe&&v(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ie||j),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:Me,vertexUv3s:it,pointsUvs:ee.isPoints===!0&&!!H.attributes.uv&&(Ze||oe),fog:!!D,useFog:E.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:ee.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:F,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,useLegacyLights:e._useLegacyLights,decodeVideoTexture:Ze&&E.map.isVideoTexture===!0&&tt.getTransfer(E.map.colorSpace)===ot,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ur,flipSided:E.side===si,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:pe&&E.extensions.derivatives===!0,extensionFragDepth:pe&&E.extensions.fragDepth===!0,extensionDrawBuffers:pe&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&E.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function d(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)T.push(B),T.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(p(T,E),_(T,E),T.push(e.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function p(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function _(E,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),E.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function S(E){let T=x[E.type],B;if(T){let Y=qi[T];B=K1.clone(Y.uniforms)}else B=E.uniforms;return B}function C(E,T){let B;for(let Y=0,ee=u.length;Y<ee;Y++){let D=u[Y];if(D.cacheKey===T){B=D,++B.usedTimes;break}}return B===void 0&&(B=new cC(e,T,E,a),u.push(B)),B}function w(E){if(--E.usedTimes===0){let T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function L(E){l.remove(E)}function b(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:S,acquireProgram:C,releaseProgram:w,releaseShaderCache:L,programs:u,dispose:b}}function mC(){let e=new WeakMap;function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function r(a,s,o){e.get(a)[s]=o}function n(){e=new WeakMap}return{get:t,remove:i,update:r,dispose:n}}function gC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Bm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Hm(){let e=[],t=0,i=[],r=[],n=[];function a(){t=0,i.length=0,r.length=0,n.length=0}function s(h,f,m,x,v,g){let d=e[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:x,renderOrder:h.renderOrder,z:v,group:g},e[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=v,d.group=g),t++,d}function o(h,f,m,x,v,g){let d=s(h,f,m,x,v,g);m.transmission>0?r.push(d):m.transparent===!0?n.push(d):i.push(d)}function l(h,f,m,x,v,g){let d=s(h,f,m,x,v,g);m.transmission>0?r.unshift(d):m.transparent===!0?n.unshift(d):i.unshift(d)}function u(h,f){i.length>1&&i.sort(h||gC),r.length>1&&r.sort(f||Bm),n.length>1&&n.sort(f||Bm)}function c(){for(let h=t,f=e.length;h<f;h++){let m=e[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:n,init:a,push:o,unshift:l,finish:c,sort:u}}function vC(){let e=new WeakMap;function t(r,n){let a=e.get(r),s;return a===void 0?(s=new Hm,e.set(r,[s])):n>=a.length?(s=new Hm,a.push(s)):s=a[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function _C(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new N,color:new $e};break;case"SpotLight":i={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":i={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=i,i}}}function xC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var yC=0;function SC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function EC(e,t){let i=new _C,r=xC(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let a=new N,s=new Ye,o=new Ye;function l(c,h){let f=0,m=0,x=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let v=0,g=0,d=0,p=0,_=0,S=0,C=0,w=0,L=0,b=0,E=0;c.sort(SC);let T=h===!0?Math.PI:1;for(let Y=0,ee=c.length;Y<ee;Y++){let D=c[Y],H=D.color,q=D.intensity,J=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=H.r*q*T,m+=H.g*q*T,x+=H.b*q*T;else if(D.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(D.sh.coefficients[I],q);E++}else if(D.isDirectionalLight){let I=i.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity*T),D.castShadow){let V=D.shadow,X=r.get(D);X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[v]=X,n.directionalShadowMap[v]=O,n.directionalShadowMatrix[v]=D.shadow.matrix,S++}n.directional[v]=I,v++}else if(D.isSpotLight){let I=i.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(H).multiplyScalar(q*T),I.distance=J,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,n.spot[d]=I;let V=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,V.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[d]=V.matrix,D.castShadow){let X=r.get(D);X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[d]=X,n.spotShadowMap[d]=O,w++}d++}else if(D.isRectAreaLight){let I=i.get(D);I.color.copy(H).multiplyScalar(q),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=I,p++}else if(D.isPointLight){let I=i.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity*T),I.distance=D.distance,I.decay=D.decay,D.castShadow){let V=D.shadow,X=r.get(D);X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=D.shadow.matrix,C++}n.point[g]=I,g++}else if(D.isHemisphereLight){let I=i.get(D);I.skyColor.copy(D.color).multiplyScalar(q*T),I.groundColor.copy(D.groundColor).multiplyScalar(q*T),n.hemi[_]=I,_++}}p>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=x;let B=n.hash;(B.directionalLength!==v||B.pointLength!==g||B.spotLength!==d||B.rectAreaLength!==p||B.hemiLength!==_||B.numDirectionalShadows!==S||B.numPointShadows!==C||B.numSpotShadows!==w||B.numSpotMaps!==L||B.numLightProbes!==E)&&(n.directional.length=v,n.spot.length=d,n.rectArea.length=p,n.point.length=g,n.hemi.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=w+L-b,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,B.directionalLength=v,B.pointLength=g,B.spotLength=d,B.rectAreaLength=p,B.hemiLength=_,B.numDirectionalShadows=S,B.numPointShadows=C,B.numSpotShadows=w,B.numSpotMaps=L,B.numLightProbes=E,n.version=yC++)}function u(c,h){let f=0,m=0,x=0,v=0,g=0,d=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let S=c[p];if(S.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(d),f++}else if(S.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(d),x++}else if(S.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(d),g++}}}return{setup:l,setupView:u,state:n}}function jm(e,t){let i=new EC(e,t),r=[],n=[];function a(){r.length=0,n.length=0}function s(c){r.push(c)}function o(c){n.push(c)}function l(c){i.setup(r,c)}function u(c){i.setupView(r,c)}return{init:a,state:{lightsArray:r,shadowsArray:n,lights:i},setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function MC(e,t){let i=new WeakMap;function r(a,s=0){let o=i.get(a),l;return o===void 0?(l=new jm(e,t),i.set(a,[l])):s>=o.length?(l=new jm(e,t),o.push(l)):l=o[s],l}function n(){i=new WeakMap}return{get:r,dispose:n}}var wC=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},TC=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},AC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bC(e,t,i){let r=new _u,n=new Te,a=new Te,s=new dt,o=new wC({depthPacking:y1}),l=new TC,u={},c=i.maxTextureSize,h={[en]:si,[si]:en,[ur]:ur},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:AC,fragmentShader:CC}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new Sr;x.setAttribute("position",new ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F_;let d=this.type;this.render=function(w,L,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=e.getRenderTarget(),T=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(Yr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ee=d!==sr&&this.type===sr,D=d===sr&&this.type!==sr;for(let H=0,q=w.length;H<q;H++){let J=w[H],O=J.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let I=O.getFrameExtents();if(n.multiply(I),a.copy(O.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/I.x),n.x=a.x*I.x,O.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/I.y),n.y=a.y*I.y,O.mapSize.y=a.y)),O.map===null||ee===!0||D===!0){let X=this.type!==sr?{minFilter:Yt,magFilter:Yt}:{};O.map!==null&&O.map.dispose(),O.map=new In(n.x,n.y,X),O.map.texture.name=J.name+".shadowMap",O.camera.updateProjectionMatrix()}e.setRenderTarget(O.map),e.clear();let V=O.getViewportCount();for(let X=0;X<V;X++){let F=O.getViewport(X);s.set(a.x*F.x,a.y*F.y,a.x*F.z,a.y*F.w),Y.viewport(s),O.updateMatrices(J,X),r=O.getFrustum(),S(L,b,O.camera,J,this.type)}O.isPointLightShadow!==!0&&this.type===sr&&p(O,b),O.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(E,T,B)};function p(w,L){let b=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new In(n.x,n.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(L,null,b,f,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(L,null,b,m,v,null)}function _(w,L,b,E){let T=null,B=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)T=B;else if(T=b.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let Y=T.uuid,ee=L.uuid,D=u[Y];D===void 0&&(D={},u[Y]=D);let H=D[ee];H===void 0&&(H=T.clone(),D[ee]=H,L.addEventListener("dispose",C)),T=H}if(T.visible=L.visible,T.wireframe=L.wireframe,E===sr?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:h[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=e.properties.get(T);Y.light=b}return T}function S(w,L,b,E,T){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===sr)&&(!w.frustumCulled||r.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let Y=t.update(w),ee=w.material;if(Array.isArray(ee)){let D=Y.groups;for(let H=0,q=D.length;H<q;H++){let J=D[H],O=ee[J.materialIndex];if(O&&O.visible){let I=_(w,O,E,T);w.onBeforeShadow(e,w,L,b,Y,I,J),e.renderBufferDirect(b,null,Y,I,w,J),w.onAfterShadow(e,w,L,b,Y,I,J)}}}else if(ee.visible){let D=_(w,ee,E,T);w.onBeforeShadow(e,w,L,b,Y,D,null),e.renderBufferDirect(b,null,Y,D,w,null),w.onAfterShadow(e,w,L,b,Y,D,null)}}let B=w.children;for(let Y=0,ee=B.length;Y<ee;Y++)S(B[Y],L,b,E,T)}function C(w){w.target.removeEventListener("dispose",C);for(let L in u){let b=u[L],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function RC(e,t,i){let r=i.isWebGL2;function n(){let U=!1,ue=new dt,pe=null,Le=new dt(0,0,0,0);return{setMask:function(Me){pe!==Me&&!U&&(e.colorMask(Me,Me,Me,Me),pe=Me)},setLocked:function(Me){U=Me},setClear:function(Me,it,ut,vt,_i){_i===!0&&(Me*=vt,it*=vt,ut*=vt),ue.set(Me,it,ut,vt),Le.equals(ue)===!1&&(e.clearColor(Me,it,ut,vt),Le.copy(ue))},reset:function(){U=!1,pe=null,Le.set(-1,0,0,0)}}}function a(){let U=!1,ue=null,pe=null,Le=null;return{setTest:function(Me){Me?be(e.DEPTH_TEST):Ze(e.DEPTH_TEST)},setMask:function(Me){ue!==Me&&!U&&(e.depthMask(Me),ue=Me)},setFunc:function(Me){if(pe!==Me){switch(Me){case KE:e.depthFunc(e.NEVER);break;case ZE:e.depthFunc(e.ALWAYS);break;case JE:e.depthFunc(e.LESS);break;case Vl:e.depthFunc(e.LEQUAL);break;case QE:e.depthFunc(e.EQUAL);break;case e1:e.depthFunc(e.GEQUAL);break;case t1:e.depthFunc(e.GREATER);break;case i1:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Me}},setLocked:function(Me){U=Me},setClear:function(Me){Le!==Me&&(e.clearDepth(Me),Le=Me)},reset:function(){U=!1,ue=null,pe=null,Le=null}}}function s(){let U=!1,ue=null,pe=null,Le=null,Me=null,it=null,ut=null,vt=null,_i=null;return{setTest:function(Je){U||(Je?be(e.STENCIL_TEST):Ze(e.STENCIL_TEST))},setMask:function(Je){ue!==Je&&!U&&(e.stencilMask(Je),ue=Je)},setFunc:function(Je,Wi,Xi){(pe!==Je||Le!==Wi||Me!==Xi)&&(e.stencilFunc(Je,Wi,Xi),pe=Je,Le=Wi,Me=Xi)},setOp:function(Je,Wi,Xi){(it!==Je||ut!==Wi||vt!==Xi)&&(e.stencilOp(Je,Wi,Xi),it=Je,ut=Wi,vt=Xi)},setLocked:function(Je){U=Je},setClear:function(Je){_i!==Je&&(e.clearStencil(Je),_i=Je)},reset:function(){U=!1,ue=null,pe=null,Le=null,Me=null,it=null,ut=null,vt=null,_i=null}}}let o=new n,l=new a,u=new s,c=new WeakMap,h=new WeakMap,f={},m={},x=new WeakMap,v=[],g=null,d=!1,p=null,_=null,S=null,C=null,w=null,L=null,b=null,E=new $e(0,0,0),T=0,B=!1,Y=null,ee=null,D=null,H=null,q=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,I=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=I>=1):V.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=I>=2);let X=null,F={},K=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),de=new dt().fromArray(K),xe=new dt().fromArray(re);function ye(U,ue,pe,Le){let Me=new Uint8Array(4),it=e.createTexture();e.bindTexture(U,it),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ut=0;ut<pe;ut++)r&&(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)?e.texImage3D(ue,0,e.RGBA,1,1,Le,0,e.RGBA,e.UNSIGNED_BYTE,Me):e.texImage2D(ue+ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return it}let Ue={};Ue[e.TEXTURE_2D]=ye(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Ue[e.TEXTURE_2D_ARRAY]=ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),be(e.DEPTH_TEST),l.setFunc(Vl),Oe(!1),R(wp),be(e.CULL_FACE),Ie(Yr);function be(U){f[U]!==!0&&(e.enable(U),f[U]=!0)}function Ze(U){f[U]!==!1&&(e.disable(U),f[U]=!1)}function z(U,ue){return m[U]!==ue?(e.bindFramebuffer(U,ue),m[U]=ue,r&&(U===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=ue),U===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=ue)),!0):!1}function bt(U,ue){let pe=v,Le=!1;if(U)if(pe=x.get(ue),pe===void 0&&(pe=[],x.set(ue,pe)),U.isWebGLMultipleRenderTargets){let Me=U.texture;if(pe.length!==Me.length||pe[0]!==e.COLOR_ATTACHMENT0){for(let it=0,ut=Me.length;it<ut;it++)pe[it]=e.COLOR_ATTACHMENT0+it;pe.length=Me.length,Le=!0}}else pe[0]!==e.COLOR_ATTACHMENT0&&(pe[0]=e.COLOR_ATTACHMENT0,Le=!0);else pe[0]!==e.BACK&&(pe[0]=e.BACK,Le=!0);Le&&(i.isWebGL2?e.drawBuffers(pe):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Ge(U){return g!==U?(e.useProgram(U),g=U,!0):!1}let Ee={[yn]:e.FUNC_ADD,[IE]:e.FUNC_SUBTRACT,[OE]:e.FUNC_REVERSE_SUBTRACT};if(r)Ee[bp]=e.MIN,Ee[Rp]=e.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Ee[bp]=U.MIN_EXT,Ee[Rp]=U.MAX_EXT)}let Ce={[FE]:e.ZERO,[kE]:e.ONE,[zE]:e.SRC_COLOR,[Nd]:e.SRC_ALPHA,[WE]:e.SRC_ALPHA_SATURATE,[GE]:e.DST_COLOR,[HE]:e.DST_ALPHA,[BE]:e.ONE_MINUS_SRC_COLOR,[Ud]:e.ONE_MINUS_SRC_ALPHA,[VE]:e.ONE_MINUS_DST_COLOR,[jE]:e.ONE_MINUS_DST_ALPHA,[XE]:e.CONSTANT_COLOR,[$E]:e.ONE_MINUS_CONSTANT_COLOR,[YE]:e.CONSTANT_ALPHA,[qE]:e.ONE_MINUS_CONSTANT_ALPHA};function Ie(U,ue,pe,Le,Me,it,ut,vt,_i,Je){if(U===Yr){d===!0&&(Ze(e.BLEND),d=!1);return}if(d===!1&&(be(e.BLEND),d=!0),U!==DE){if(U!==p||Je!==B){if((_!==yn||w!==yn)&&(e.blendEquation(e.FUNC_ADD),_=yn,w=yn),Je)switch(U){case Ia:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tp:e.blendFunc(e.ONE,e.ONE);break;case Ap:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cp:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ia:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tp:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ap:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cp:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,C=null,L=null,b=null,E.set(0,0,0),T=0,p=U,B=Je}return}Me=Me||ue,it=it||pe,ut=ut||Le,(ue!==_||Me!==w)&&(e.blendEquationSeparate(Ee[ue],Ee[Me]),_=ue,w=Me),(pe!==S||Le!==C||it!==L||ut!==b)&&(e.blendFuncSeparate(Ce[pe],Ce[Le],Ce[it],Ce[ut]),S=pe,C=Le,L=it,b=ut),(vt.equals(E)===!1||_i!==T)&&(e.blendColor(vt.r,vt.g,vt.b,_i),E.copy(vt),T=_i),p=U,B=!1}function ke(U,ue){U.side===ur?Ze(e.CULL_FACE):be(e.CULL_FACE);let pe=U.side===si;ue&&(pe=!pe),Oe(pe),U.blending===Ia&&U.transparent===!1?Ie(Yr):Ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Le=U.stencilWrite;u.setTest(Le),Le&&(u.setMask(U.stencilWriteMask),u.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),u.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),j(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?be(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){Y!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),Y=U)}function R(U){U!==NE?(be(e.CULL_FACE),U!==ee&&(U===wp?e.cullFace(e.BACK):U===UE?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ze(e.CULL_FACE),ee=U}function M(U){U!==D&&(O&&e.lineWidth(U),D=U)}function j(U,ue,pe){U?(be(e.POLYGON_OFFSET_FILL),(H!==ue||q!==pe)&&(e.polygonOffset(ue,pe),H=ue,q=pe)):Ze(e.POLYGON_OFFSET_FILL)}function se(U){U?be(e.SCISSOR_TEST):Ze(e.SCISSOR_TEST)}function te(U){U===void 0&&(U=e.TEXTURE0+J-1),X!==U&&(e.activeTexture(U),X=U)}function ae(U,ue,pe){pe===void 0&&(X===null?pe=e.TEXTURE0+J-1:pe=X);let Le=F[pe];Le===void 0&&(Le={type:void 0,texture:void 0},F[pe]=Le),(Le.type!==U||Le.texture!==ue)&&(X!==pe&&(e.activeTexture(pe),X=pe),e.bindTexture(U,ue||Ue[U]),Le.type=U,Le.texture=ue)}function Ae(){let U=F[X];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function fe(){try{e.compressedTexImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{e.compressedTexImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{e.texSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{e.texSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function P(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{e.texStorage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{e.texStorage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{e.texImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{e.texImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(U){de.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),de.copy(U))}function Ve(U){xe.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),xe.copy(U))}function qe(U,ue){let pe=h.get(ue);pe===void 0&&(pe=new WeakMap,h.set(ue,pe));let Le=pe.get(U);Le===void 0&&(Le=e.getUniformBlockIndex(ue,U.name),pe.set(U,Le))}function Qe(U,ue){let pe=h.get(ue).get(U);c.get(ue)!==pe&&(e.uniformBlockBinding(ue,pe,U.__bindingPointIndex),c.set(ue,pe))}function oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},X=null,F={},m={},x=new WeakMap,v=[],g=null,d=!1,p=null,_=null,S=null,C=null,w=null,L=null,b=null,E=new $e(0,0,0),T=0,B=!1,Y=null,ee=null,D=null,H=null,q=null,de.set(0,0,e.canvas.width,e.canvas.height),xe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:be,disable:Ze,bindFramebuffer:z,drawBuffers:bt,useProgram:Ge,setBlending:Ie,setMaterial:ke,setFlipSided:Oe,setCullFace:R,setLineWidth:M,setPolygonOffset:j,setScissorTest:se,activeTexture:te,bindTexture:ae,unbindTexture:Ae,compressedTexImage2D:fe,compressedTexImage3D:_e,texImage2D:le,texImage3D:ge,updateUBOMapping:qe,uniformBlockBinding:Qe,texStorage2D:Q,texStorage3D:me,texSubImage2D:Se,texSubImage3D:De,compressedTexSubImage2D:ie,compressedTexSubImage3D:P,scissor:Re,viewport:Ve,reset:oe}}function LC(e,t,i,r,n,a,s){let o=n.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,M){return m?new OffscreenCanvas(R,M):ql("canvas")}function v(R,M,j,se){let te=1;if((R.width>se||R.height>se)&&(te=se/Math.max(R.width,R.height)),te<1||M===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let ae=M?Hd:Math.floor,Ae=ae(te*R.width),fe=ae(te*R.height);h===void 0&&(h=x(Ae,fe));let _e=j?x(Ae,fe):h;return _e.width=Ae,_e.height=fe,_e.getContext("2d").drawImage(R,0,0,Ae,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ae+"x"+fe+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function g(R){return nm(R.width)&&nm(R.height)}function d(R){return o?!1:R.wrapS!==Fi||R.wrapT!==Fi||R.minFilter!==Yt&&R.minFilter!==wi}function p(R,M){return R.generateMipmaps&&M&&R.minFilter!==Yt&&R.minFilter!==wi}function _(R){e.generateMipmap(R)}function S(R,M,j,se,te=!1){if(o===!1)return M;if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae=M;if(M===e.RED&&(j===e.FLOAT&&(ae=e.R32F),j===e.HALF_FLOAT&&(ae=e.R16F),j===e.UNSIGNED_BYTE&&(ae=e.R8)),M===e.RED_INTEGER&&(j===e.UNSIGNED_BYTE&&(ae=e.R8UI),j===e.UNSIGNED_SHORT&&(ae=e.R16UI),j===e.UNSIGNED_INT&&(ae=e.R32UI),j===e.BYTE&&(ae=e.R8I),j===e.SHORT&&(ae=e.R16I),j===e.INT&&(ae=e.R32I)),M===e.RG&&(j===e.FLOAT&&(ae=e.RG32F),j===e.HALF_FLOAT&&(ae=e.RG16F),j===e.UNSIGNED_BYTE&&(ae=e.RG8)),M===e.RGBA){let Ae=te?Wl:tt.getTransfer(se);j===e.FLOAT&&(ae=e.RGBA32F),j===e.HALF_FLOAT&&(ae=e.RGBA16F),j===e.UNSIGNED_BYTE&&(ae=Ae===ot?e.SRGB8_ALPHA8:e.RGBA8),j===e.UNSIGNED_SHORT_4_4_4_4&&(ae=e.RGBA4),j===e.UNSIGNED_SHORT_5_5_5_1&&(ae=e.RGB5_A1)}return(ae===e.R16F||ae===e.R32F||ae===e.RG16F||ae===e.RG32F||ae===e.RGBA16F||ae===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ae}function C(R,M,j){return p(R,j)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==wi?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){return R===Yt||R===Lp||R===ec?e.NEAREST:e.LINEAR}function L(R){let M=R.target;M.removeEventListener("dispose",L),E(M),M.isVideoTexture&&c.delete(M)}function b(R){let M=R.target;M.removeEventListener("dispose",b),B(M)}function E(R){let M=r.get(R);if(M.__webglInit===void 0)return;let j=R.source,se=f.get(j);if(se){let te=se[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&T(R),Object.keys(se).length===0&&f.delete(j)}r.remove(R)}function T(R){let M=r.get(R);e.deleteTexture(M.__webglTexture);let j=R.source,se=f.get(j);delete se[M.__cacheKey],s.memory.textures--}function B(R){let M=R.texture,j=r.get(R),se=r.get(M);if(se.__webglTexture!==void 0&&(e.deleteTexture(se.__webglTexture),s.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(j.__webglFramebuffer[te]))for(let ae=0;ae<j.__webglFramebuffer[te].length;ae++)e.deleteFramebuffer(j.__webglFramebuffer[te][ae]);else e.deleteFramebuffer(j.__webglFramebuffer[te]);j.__webglDepthbuffer&&e.deleteRenderbuffer(j.__webglDepthbuffer[te])}else{if(Array.isArray(j.__webglFramebuffer))for(let te=0;te<j.__webglFramebuffer.length;te++)e.deleteFramebuffer(j.__webglFramebuffer[te]);else e.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&e.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&e.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let te=0;te<j.__webglColorRenderbuffer.length;te++)j.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(j.__webglColorRenderbuffer[te]);j.__webglDepthRenderbuffer&&e.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let te=0,ae=M.length;te<ae;te++){let Ae=r.get(M[te]);Ae.__webglTexture&&(e.deleteTexture(Ae.__webglTexture),s.memory.textures--),r.remove(M[te])}r.remove(M),r.remove(R)}let Y=0;function ee(){Y=0}function D(){let R=Y;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),Y+=1,R}function H(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function q(R,M){let j=r.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){let se=R.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(j,R,M);return}}i.bindTexture(e.TEXTURE_2D,j.__webglTexture,e.TEXTURE0+M)}function J(R,M){let j=r.get(R);if(R.version>0&&j.__version!==R.version){de(j,R,M);return}i.bindTexture(e.TEXTURE_2D_ARRAY,j.__webglTexture,e.TEXTURE0+M)}function O(R,M){let j=r.get(R);if(R.version>0&&j.__version!==R.version){de(j,R,M);return}i.bindTexture(e.TEXTURE_3D,j.__webglTexture,e.TEXTURE0+M)}function I(R,M){let j=r.get(R);if(R.version>0&&j.__version!==R.version){xe(j,R,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture,e.TEXTURE0+M)}let V={[Od]:e.REPEAT,[Fi]:e.CLAMP_TO_EDGE,[Fd]:e.MIRRORED_REPEAT},X={[Yt]:e.NEAREST,[Lp]:e.NEAREST_MIPMAP_NEAREST,[ec]:e.NEAREST_MIPMAP_LINEAR,[wi]:e.LINEAR,[c1]:e.LINEAR_MIPMAP_NEAREST,[eo]:e.LINEAR_MIPMAP_LINEAR},F={[E1]:e.NEVER,[b1]:e.ALWAYS,[M1]:e.LESS,[Z_]:e.LEQUAL,[w1]:e.EQUAL,[C1]:e.GEQUAL,[T1]:e.GREATER,[A1]:e.NOTEQUAL};function K(R,M,j){if(j?(e.texParameteri(R,e.TEXTURE_WRAP_S,V[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,V[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,V[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,X[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,X[M.minFilter])):(e.texParameteri(R,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(R,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(M.wrapS!==Fi||M.wrapT!==Fi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(R,e.TEXTURE_MAG_FILTER,w(M.magFilter)),e.texParameteri(R,e.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==Yt&&M.minFilter!==wi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let se=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Yt||M.minFilter!==ec&&M.minFilter!==eo||M.type===kr&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===to&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||r.get(M).__currentAnisotropy)&&(e.texParameterf(R,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy)}}function re(R,M){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L));let se=M.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let ae=H(M);if(ae!==R.__cacheKey){te[ae]===void 0&&(te[ae]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,j=!0),te[ae].usedTimes++;let Ae=te[R.__cacheKey];Ae!==void 0&&(te[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&T(M)),R.__cacheKey=ae,R.__webglTexture=te[ae].texture}return j}function de(R,M,j){let se=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=e.TEXTURE_3D);let te=re(R,M),ae=M.source;i.bindTexture(se,R.__webglTexture,e.TEXTURE0+j);let Ae=r.get(ae);if(ae.version!==Ae.__version||te===!0){i.activeTexture(e.TEXTURE0+j);let fe=tt.getPrimaries(tt.workingColorSpace),_e=M.colorSpace===Ti?null:tt.getPrimaries(M.colorSpace),Se=M.colorSpace===Ti||fe===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let De=d(M)&&g(M.image)===!1,ie=v(M.image,De,!1,n.maxTextureSize);ie=Oe(M,ie);let P=g(ie)||o,Q=a.convert(M.format,M.colorSpace),me=a.convert(M.type),le=S(M.internalFormat,Q,me,M.colorSpace,M.isVideoTexture);K(se,M,P);let ge,Re=M.mipmaps,Ve=o&&M.isVideoTexture!==!0&&le!==Y_,qe=Ae.__version===void 0||te===!0,Qe=C(M,ie,P);if(M.isDepthTexture)le=e.DEPTH_COMPONENT,o?M.type===kr?le=e.DEPTH_COMPONENT32F:M.type===Fr?le=e.DEPTH_COMPONENT24:M.type===Cn?le=e.DEPTH24_STENCIL8:le=e.DEPTH_COMPONENT16:M.type===kr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===bn&&le===e.DEPTH_COMPONENT&&M.type!==Vh&&M.type!==Fr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Fr,me=a.convert(M.type)),M.format===$a&&le===e.DEPTH_COMPONENT&&(le=e.DEPTH_STENCIL,M.type!==Cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Cn,me=a.convert(M.type))),qe&&(Ve?i.texStorage2D(e.TEXTURE_2D,1,le,ie.width,ie.height):i.texImage2D(e.TEXTURE_2D,0,le,ie.width,ie.height,0,Q,me,null));else if(M.isDataTexture)if(Re.length>0&&P){Ve&&qe&&i.texStorage2D(e.TEXTURE_2D,Qe,le,Re[0].width,Re[0].height);for(let oe=0,U=Re.length;oe<U;oe++)ge=Re[oe],Ve?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,ge.width,ge.height,Q,me,ge.data):i.texImage2D(e.TEXTURE_2D,oe,le,ge.width,ge.height,0,Q,me,ge.data);M.generateMipmaps=!1}else Ve?(qe&&i.texStorage2D(e.TEXTURE_2D,Qe,le,ie.width,ie.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,ie.width,ie.height,Q,me,ie.data)):i.texImage2D(e.TEXTURE_2D,0,le,ie.width,ie.height,0,Q,me,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ve&&qe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Qe,le,Re[0].width,Re[0].height,ie.depth);for(let oe=0,U=Re.length;oe<U;oe++)ge=Re[oe],M.format!==ki?Q!==null?Ve?i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,ie.depth,Q,ge.data,0,0):i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,le,ge.width,ge.height,ie.depth,0,ge.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?i.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,ie.depth,Q,me,ge.data):i.texImage3D(e.TEXTURE_2D_ARRAY,oe,le,ge.width,ge.height,ie.depth,0,Q,me,ge.data)}else{Ve&&qe&&i.texStorage2D(e.TEXTURE_2D,Qe,le,Re[0].width,Re[0].height);for(let oe=0,U=Re.length;oe<U;oe++)ge=Re[oe],M.format!==ki?Q!==null?Ve?i.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,ge.width,ge.height,Q,ge.data):i.compressedTexImage2D(e.TEXTURE_2D,oe,le,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,ge.width,ge.height,Q,me,ge.data):i.texImage2D(e.TEXTURE_2D,oe,le,ge.width,ge.height,0,Q,me,ge.data)}else if(M.isDataArrayTexture)Ve?(qe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Qe,le,ie.width,ie.height,ie.depth),i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Q,me,ie.data)):i.texImage3D(e.TEXTURE_2D_ARRAY,0,le,ie.width,ie.height,ie.depth,0,Q,me,ie.data);else if(M.isData3DTexture)Ve?(qe&&i.texStorage3D(e.TEXTURE_3D,Qe,le,ie.width,ie.height,ie.depth),i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Q,me,ie.data)):i.texImage3D(e.TEXTURE_3D,0,le,ie.width,ie.height,ie.depth,0,Q,me,ie.data);else if(M.isFramebufferTexture){if(qe)if(Ve)i.texStorage2D(e.TEXTURE_2D,Qe,le,ie.width,ie.height);else{let oe=ie.width,U=ie.height;for(let ue=0;ue<Qe;ue++)i.texImage2D(e.TEXTURE_2D,ue,le,oe,U,0,Q,me,null),oe>>=1,U>>=1}}else if(Re.length>0&&P){Ve&&qe&&i.texStorage2D(e.TEXTURE_2D,Qe,le,Re[0].width,Re[0].height);for(let oe=0,U=Re.length;oe<U;oe++)ge=Re[oe],Ve?i.texSubImage2D(e.TEXTURE_2D,oe,0,0,Q,me,ge):i.texImage2D(e.TEXTURE_2D,oe,le,Q,me,ge);M.generateMipmaps=!1}else Ve?(qe&&i.texStorage2D(e.TEXTURE_2D,Qe,le,ie.width,ie.height),i.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,me,ie)):i.texImage2D(e.TEXTURE_2D,0,le,Q,me,ie);p(M,P)&&_(se),Ae.__version=ae.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xe(R,M,j){if(M.image.length!==6)return;let se=re(R,M),te=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+j);let ae=r.get(te);if(te.version!==ae.__version||se===!0){i.activeTexture(e.TEXTURE0+j);let Ae=tt.getPrimaries(tt.workingColorSpace),fe=M.colorSpace===Ti?null:tt.getPrimaries(M.colorSpace),_e=M.colorSpace===Ti||Ae===fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,De=M.image[0]&&M.image[0].isDataTexture,ie=[];for(let oe=0;oe<6;oe++)!Se&&!De?ie[oe]=v(M.image[oe],!1,!0,n.maxCubemapSize):ie[oe]=De?M.image[oe].image:M.image[oe],ie[oe]=Oe(M,ie[oe]);let P=ie[0],Q=g(P)||o,me=a.convert(M.format,M.colorSpace),le=a.convert(M.type),ge=S(M.internalFormat,me,le,M.colorSpace),Re=o&&M.isVideoTexture!==!0,Ve=ae.__version===void 0||se===!0,qe=C(M,P,Q);K(e.TEXTURE_CUBE_MAP,M,Q);let Qe;if(Se){Re&&Ve&&i.texStorage2D(e.TEXTURE_CUBE_MAP,qe,ge,P.width,P.height);for(let oe=0;oe<6;oe++){Qe=ie[oe].mipmaps;for(let U=0;U<Qe.length;U++){let ue=Qe[U];M.format!==ki?me!==null?Re?i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,0,0,ue.width,ue.height,me,ue.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,ge,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,0,0,ue.width,ue.height,me,le,ue.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,ge,ue.width,ue.height,0,me,le,ue.data)}}}else{Qe=M.mipmaps,Re&&Ve&&(Qe.length>0&&qe++,i.texStorage2D(e.TEXTURE_CUBE_MAP,qe,ge,ie[0].width,ie[0].height));for(let oe=0;oe<6;oe++)if(De){Re?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ie[oe].width,ie[oe].height,me,le,ie[oe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ge,ie[oe].width,ie[oe].height,0,me,le,ie[oe].data);for(let U=0;U<Qe.length;U++){let ue=Qe[U].image[oe].image;Re?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,0,0,ue.width,ue.height,me,le,ue.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,ge,ue.width,ue.height,0,me,le,ue.data)}}else{Re?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,me,le,ie[oe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ge,me,le,ie[oe]);for(let U=0;U<Qe.length;U++){let ue=Qe[U];Re?i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,0,0,me,le,ue.image[oe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,ge,me,le,ue.image[oe])}}}p(M,Q)&&_(e.TEXTURE_CUBE_MAP),ae.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ye(R,M,j,se,te,ae){let Ae=a.convert(j.format,j.colorSpace),fe=a.convert(j.type),_e=S(j.internalFormat,Ae,fe,j.colorSpace);if(!r.get(M).__hasExternalTextures){let Se=Math.max(1,M.width>>ae),De=Math.max(1,M.height>>ae);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?i.texImage3D(te,ae,_e,Se,De,M.depth,0,Ae,fe,null):i.texImage2D(te,ae,_e,Se,De,0,Ae,fe,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),Ie(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,te,r.get(j).__webglTexture,0,Ce(M)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,se,te,r.get(j).__webglTexture,ae),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(R,M,j){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer&&!M.stencilBuffer){let se=o===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(j||Ie(M)){let te=M.depthTexture;te&&te.isDepthTexture&&(te.type===kr?se=e.DEPTH_COMPONENT32F:te.type===Fr&&(se=e.DEPTH_COMPONENT24));let ae=Ce(M);Ie(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,se,M.width,M.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,se,M.width,M.height)}else e.renderbufferStorage(e.RENDERBUFFER,se,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,R)}else if(M.depthBuffer&&M.stencilBuffer){let se=Ce(M);j&&Ie(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,se,e.DEPTH24_STENCIL8,M.width,M.height):Ie(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,e.DEPTH24_STENCIL8,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,R)}else{let se=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let te=0;te<se.length;te++){let ae=se[te],Ae=a.convert(ae.format,ae.colorSpace),fe=a.convert(ae.type),_e=S(ae.internalFormat,Ae,fe,ae.colorSpace),Se=Ce(M);j&&Ie(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,_e,M.width,M.height):Ie(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se,_e,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,_e,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let j=r.get(M.depthTexture).__webglTexture,se=Ce(M);if(M.depthTexture.format===bn)Ie(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,se):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(M.depthTexture.format===$a)Ie(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,se):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ze(R){let M=r.get(R),j=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");be(M.__webglFramebuffer,R)}else if(j){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]=e.createRenderbuffer(),Ue(M.__webglDepthbuffer[se],R,!1)}else i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=e.createRenderbuffer(),Ue(M.__webglDepthbuffer,R,!1);i.bindFramebuffer(e.FRAMEBUFFER,null)}function z(R,M,j){let se=r.get(R);M!==void 0&&ye(se.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),j!==void 0&&Ze(R)}function bt(R){let M=R.texture,j=r.get(R),se=r.get(M);R.addEventListener("dispose",b),R.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture()),se.__version=M.version,s.memory.textures++);let te=R.isWebGLCubeRenderTarget===!0,ae=R.isWebGLMultipleRenderTargets===!0,Ae=g(R)||o;if(te){j.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(o&&M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer[fe]=[];for(let _e=0;_e<M.mipmaps.length;_e++)j.__webglFramebuffer[fe][_e]=e.createFramebuffer()}else j.__webglFramebuffer[fe]=e.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)j.__webglFramebuffer[fe]=e.createFramebuffer()}else j.__webglFramebuffer=e.createFramebuffer();if(ae)if(n.drawBuffers){let fe=R.texture;for(let _e=0,Se=fe.length;_e<Se;_e++){let De=r.get(fe[_e]);De.__webglTexture===void 0&&(De.__webglTexture=e.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&Ie(R)===!1){let fe=ae?M:[M];j.__webglMultisampledFramebuffer=e.createFramebuffer(),j.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let _e=0;_e<fe.length;_e++){let Se=fe[_e];j.__webglColorRenderbuffer[_e]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,j.__webglColorRenderbuffer[_e]);let De=a.convert(Se.format,Se.colorSpace),ie=a.convert(Se.type),P=S(Se.internalFormat,De,ie,Se.colorSpace,R.isXRRenderTarget===!0),Q=Ce(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,P,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,j.__webglColorRenderbuffer[_e])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=e.createRenderbuffer(),Ue(j.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){i.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),K(e.TEXTURE_CUBE_MAP,M,Ae);for(let fe=0;fe<6;fe++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)ye(j.__webglFramebuffer[fe][_e],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,_e);else ye(j.__webglFramebuffer[fe],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(M,Ae)&&_(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ae){let fe=R.texture;for(let _e=0,Se=fe.length;_e<Se;_e++){let De=fe[_e],ie=r.get(De);i.bindTexture(e.TEXTURE_2D,ie.__webglTexture),K(e.TEXTURE_2D,De,Ae),ye(j.__webglFramebuffer,R,De,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,0),p(De,Ae)&&_(e.TEXTURE_2D)}i.unbindTexture()}else{let fe=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?fe=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(fe,se.__webglTexture),K(fe,M,Ae),o&&M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)ye(j.__webglFramebuffer[_e],R,M,e.COLOR_ATTACHMENT0,fe,_e);else ye(j.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,fe,0);p(M,Ae)&&_(fe),i.unbindTexture()}R.depthBuffer&&Ze(R)}function Ge(R){let M=g(R)||o,j=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let se=0,te=j.length;se<te;se++){let ae=j[se];if(p(ae,M)){let Ae=R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,fe=r.get(ae).__webglTexture;i.bindTexture(Ae,fe),_(Ae),i.unbindTexture()}}}function Ee(R){if(o&&R.samples>0&&Ie(R)===!1){let M=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],j=R.width,se=R.height,te=e.COLOR_BUFFER_BIT,ae=[],Ae=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=r.get(R),_e=R.isWebGLMultipleRenderTargets===!0;if(_e)for(let Se=0;Se<M.length;Se++)i.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){ae.push(e.COLOR_ATTACHMENT0+Se),R.depthBuffer&&ae.push(Ae);let De=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(De===!1&&(R.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),_e&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,fe.__webglColorRenderbuffer[Se]),De===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Ae]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Ae])),_e){let ie=r.get(M[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ie,0)}e.blitFramebuffer(0,0,j,se,0,0,j,se,te,e.NEAREST),u&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ae)}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),_e)for(let Se=0;Se<M.length;Se++){i.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,fe.__webglColorRenderbuffer[Se]);let De=r.get(M[Se]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,De,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function Ce(R){return Math.min(n.maxSamples,R.samples)}function Ie(R){let M=r.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(R){let M=s.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function Oe(R,M){let j=R.colorSpace,se=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===zd||j!==xr&&j!==Ti&&(tt.getTransfer(j)===ot?o===!1?t.has("EXT_sRGB")===!0&&se===ki?(R.format=zd,R.minFilter=wi,R.generateMipmaps=!1):M=t0.sRGBToLinear(M):(se!==ki||te!==Kr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),M}this.allocateTextureUnit=D,this.resetTextureUnits=ee,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=O,this.setTextureCube=I,this.rebindTextures=z,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ie}function PC(e,t,i){let r=i.isWebGL2;function n(a,s=Ti){let o,l=tt.getTransfer(s);if(a===Kr)return e.UNSIGNED_BYTE;if(a===G_)return e.UNSIGNED_SHORT_4_4_4_4;if(a===V_)return e.UNSIGNED_SHORT_5_5_5_1;if(a===d1)return e.BYTE;if(a===h1)return e.SHORT;if(a===Vh)return e.UNSIGNED_SHORT;if(a===j_)return e.INT;if(a===Fr)return e.UNSIGNED_INT;if(a===kr)return e.FLOAT;if(a===to)return r?e.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(a===f1)return e.ALPHA;if(a===ki)return e.RGBA;if(a===p1)return e.LUMINANCE;if(a===m1)return e.LUMINANCE_ALPHA;if(a===bn)return e.DEPTH_COMPONENT;if(a===$a)return e.DEPTH_STENCIL;if(a===zd)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(a===g1)return e.RED;if(a===W_)return e.RED_INTEGER;if(a===v1)return e.RG;if(a===X_)return e.RG_INTEGER;if(a===$_)return e.RGBA_INTEGER;if(a===tc||a===ic||a===rc||a===nc)if(l===ot)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===tc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===ic)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===nc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===tc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===ic)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===rc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===nc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Pp||a===Np||a===Up||a===Dp)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===Pp)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Np)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Up)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Dp)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Y_)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(a===Ip||a===Op)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(a===Ip)return l===ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===Op)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Fp||a===kp||a===zp||a===Bp||a===Hp||a===jp||a===Gp||a===Vp||a===Wp||a===Xp||a===$p||a===Yp||a===qp||a===Kp)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(a===Fp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===kp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===zp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Bp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Hp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===jp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Gp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Vp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Wp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Xp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===$p)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Yp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===qp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Kp)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===ac||a===Zp||a===Jp)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(a===ac)return l===ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Zp)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Jp)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===_1||a===Qp||a===em||a===tm)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(a===ac)return o.COMPRESSED_RED_RGTC1_EXT;if(a===Qp)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===em)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===tm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Cn?r?e.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):e[a]!==void 0?e[a]:null}return{convert:n}}var NC=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},UC={type:"move"},Rc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let v=t.getJointPose(x,i),g=this._getHandJoint(l,x);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=u.position.distanceTo(c.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(UC)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},DC=class extends jn{constructor(e,t){super();let i=this,r=null,n=1,a=null,s="local-floor",o=1,l=null,u=null,c=null,h=null,f=null,m=null,x=t.getContextAttributes(),v=null,g=null,d=[],p=[],_=new Te,S=null,C=new di;C.layers.enable(1),C.viewport=new dt;let w=new di;w.layers.enable(2),w.viewport=new dt;let L=[C,w],b=new NC;b.layers.enable(1),b.layers.enable(2);let E=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let K=d[F];return K===void 0&&(K=new Rc,d[F]=K),K.getTargetRaySpace()},this.getControllerGrip=function(F){let K=d[F];return K===void 0&&(K=new Rc,d[F]=K),K.getGripSpace()},this.getHand=function(F){let K=d[F];return K===void 0&&(K=new Rc,d[F]=K),K.getHandSpace()};function B(F){let K=p.indexOf(F.inputSource);if(K===-1)return;let re=d[K];re!==void 0&&(re.update(F.inputSource,F.frame,l||a),re.dispatchEvent({type:F.type,data:F.inputSource}))}function Y(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ee);for(let F=0;F<d.length;F++){let K=p[F];K!==null&&(p[F]=null,d[F].disconnect(K))}E=null,T=null,e.setRenderTarget(v),f=null,h=null,c=null,r=null,g=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){n=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ee),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:n};f=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new In(f.framebufferWidth,f.framebufferHeight,{format:ki,type:Kr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,re=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?$a:bn,re=x.stencil?Cn:Fr);let xe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:n};c=new XRWebGLBinding(r,t),h=c.createProjectionLayer(xe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new In(h.textureWidth,h.textureHeight,{format:ki,type:Kr,depthTexture:new x0(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let ye=e.properties.get(g);ye.__ignoreDepthValues=h.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await r.requestReferenceSpace(s),X.setContext(r),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function ee(F){for(let K=0;K<F.removed.length;K++){let re=F.removed[K],de=p.indexOf(re);de>=0&&(p[de]=null,d[de].disconnect(re))}for(let K=0;K<F.added.length;K++){let re=F.added[K],de=p.indexOf(re);if(de===-1){for(let ye=0;ye<d.length;ye++)if(ye>=p.length){p.push(re),de=ye;break}else if(p[ye]===null){p[ye]=re,de=ye;break}if(de===-1)break}let xe=d[de];xe&&xe.connect(re)}}let D=new N,H=new N;function q(F,K,re){D.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(re.matrixWorld);let de=D.distanceTo(H),xe=K.projectionMatrix.elements,ye=re.projectionMatrix.elements,Ue=xe[14]/(xe[10]-1),be=xe[14]/(xe[10]+1),Ze=(xe[9]+1)/xe[5],z=(xe[9]-1)/xe[5],bt=(xe[8]-1)/xe[0],Ge=(ye[8]+1)/ye[0],Ee=Ue*bt,Ce=Ue*Ge,Ie=de/(-bt+Ge),ke=Ie*-bt;K.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ke),F.translateZ(Ie),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let Oe=Ue+Ie,R=be+Ie,M=Ee-ke,j=Ce+(de-ke),se=Ze*be/R*Oe,te=z*be/R*Oe;F.projectionMatrix.makePerspective(M,j,se,te,Oe,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function J(F,K){K===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(K.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;b.near=w.near=C.near=F.near,b.far=w.far=C.far=F.far,(E!==b.near||T!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,T=b.far);let K=F.parent,re=b.cameras;J(b,K);for(let de=0;de<re.length;de++)J(re[de],K);re.length===2?q(b,C,w):b.projectionMatrix.copy(C.projectionMatrix),O(F,b,K)};function O(F,K,re){re===null?F.matrix.copy(K.matrixWorld):(F.matrix.copy(re.matrixWorld),F.matrix.invert(),F.matrix.multiply(K.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(K.projectionMatrix),F.projectionMatrixInverse.copy(K.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Bd*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&f===null))return o},this.setFoveation=function(F){o=F,h!==null&&(h.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)};let I=null;function V(F,K){if(u=K.getViewerPose(l||a),m=K,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let de=!1;re.length!==b.cameras.length&&(b.cameras.length=0,de=!0);for(let xe=0;xe<re.length;xe++){let ye=re[xe],Ue=null;if(f!==null)Ue=f.getViewport(ye);else{let Ze=c.getViewSubImage(h,ye);Ue=Ze.viewport,xe===0&&(e.setRenderTargetTextures(g,Ze.colorTexture,h.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(g))}let be=L[xe];be===void 0&&(be=new di,be.layers.enable(xe),be.viewport=new dt,L[xe]=be),be.matrix.fromArray(ye.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ye.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),xe===0&&(b.matrix.copy(be.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),de===!0&&b.cameras.push(be)}}for(let re=0;re<d.length;re++){let de=p[re],xe=d[re];de!==null&&xe!==void 0&&xe.update(de,K,l||a)}I&&I(F,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let X=new g0;X.setAnimationLoop(V),this.setAnimationLoop=function(F){I=F},this.dispose=function(){}}};function IC(e,t){function i(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function r(g,d){d.color.getRGB(g.fogColor.value,p0(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function n(g,d,p,_,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(g,d):d.isMeshToonMaterial?(a(g,d),h(g,d)):d.isMeshPhongMaterial?(a(g,d),c(g,d)):d.isMeshStandardMaterial?(a(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,S)):d.isMeshMatcapMaterial?(a(g,d),x(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),v(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(s(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,p,_):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,i(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,i(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,i(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===si&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,i(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===si&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,i(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,i(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,i(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let p=t.get(d).envMap;if(p&&(g.envMap.value=p,g.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let _=e._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*_,i(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,i(d.aoMap,g.aoMapTransform))}function s(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,i(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,p,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*p,g.scale.value=_*.5,d.map&&(g.map.value=d.map,i(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,i(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,i(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,i(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,i(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,i(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,p){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,i(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,i(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,i(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,i(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,i(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===si&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,i(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,i(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,i(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,i(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,i(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,i(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,i(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let p=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function OC(e,t,i,r){let n={},a={},s=[],o=i.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,_){let S=_.program;r.uniformBlockBinding(p,S)}function u(p,_){let S=n[p.id];S===void 0&&(x(p),S=c(p),n[p.id]=S,p.addEventListener("dispose",g));let C=_.program;r.updateUBOMapping(p,C);let w=t.render.frame;a[p.id]!==w&&(f(p),a[p.id]=w)}function c(p){let _=h();p.__bindingPointIndex=_;let S=e.createBuffer(),C=p.__size,w=p.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,C,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,S),S}function h(){for(let p=0;p<o;p++)if(s.indexOf(p)===-1)return s.push(p),p;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(p){let _=n[p.id],S=p.uniforms,C=p.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,L=S.length;w<L;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,T=b.length;E<T;E++){let B=b[E];if(m(B,w,E,C)===!0){let Y=B.__offset,ee=Array.isArray(B.value)?B.value:[B.value],D=0;for(let H=0;H<ee.length;H++){let q=ee[H],J=v(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,Y+D,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,B.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(p,_,S,C){let w=p.value,L=_+"_"+S;if(C[L]===void 0)return typeof w=="number"||typeof w=="boolean"?C[L]=w:C[L]=w.clone(),!0;{let b=C[L];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return C[L]=w,!0}else if(b.equals(w)===!1)return b.copy(w),!0}return!1}function x(p){let _=p.uniforms,S=0,C=16;for(let L=0,b=_.length;L<b;L++){let E=Array.isArray(_[L])?_[L]:[_[L]];for(let T=0,B=E.length;T<B;T++){let Y=E[T],ee=Array.isArray(Y.value)?Y.value:[Y.value];for(let D=0,H=ee.length;D<H;D++){let q=ee[D],J=v(q),O=S%C;O!==0&&C-O<J.boundary&&(S+=C-O),Y.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=J.storage}}}let w=S%C;return w>0&&(S+=C-w),p.__size=S,p.__cache={},this}function v(p){let _={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(_.boundary=4,_.storage=4):p.isVector2?(_.boundary=8,_.storage=8):p.isVector3||p.isColor?(_.boundary=16,_.storage=12):p.isVector4?(_.boundary=16,_.storage=16):p.isMatrix3?(_.boundary=48,_.storage=48):p.isMatrix4?(_.boundary=64,_.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),_}function g(p){let _=p.target;_.removeEventListener("dispose",g);let S=s.indexOf(_.__bindingPointIndex);s.splice(S,1),e.deleteBuffer(n[_.id]),delete n[_.id],delete a[_.id]}function d(){for(let p in n)e.deleteBuffer(n[p]);s=[],n={},a={}}return{bind:l,update:u,dispose:d}}var T0=class{constructor(e={}){let{canvas:t=P1(),context:i=null,depth:r=!0,stencil:n=!0,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=a;let f=new Uint32Array(4),m=new Int32Array(4),x=null,v=null,g=[],d=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=qr,this.toneMappingExposure=1;let p=this,_=!1,S=0,C=0,w=null,L=-1,b=null,E=new dt,T=new dt,B=null,Y=new $e(0),ee=0,D=t.width,H=t.height,q=1,J=null,O=null,I=new dt(0,0,D,H),V=new dt(0,0,D,H),X=!1,F=new _u,K=!1,re=!1,de=null,xe=new Ye,ye=new Te,Ue=new N,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return w===null?q:1}let z=i;function bt(A,k){for(let W=0;W<A.length;W++){let $=A[W],G=t.getContext($,k);if(G!==null)return G}return null}try{let A={alpha:!0,depth:r,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gh}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",U,!1),z===null){let k=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&k.shift(),z=bt(k,A),z===null)throw bt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ge,Ee,Ce,Ie,ke,Oe,R,M,j,se,te,ae,Ae,fe,_e,Se,De,ie,P,Q,me,le,ge,Re;function Ve(){Ge=new XT(z),Ee=new BT(z,Ge,e),Ge.init(Ee),le=new PC(z,Ge,Ee),Ce=new RC(z,Ge,Ee),Ie=new qT(z),ke=new mC,Oe=new LC(z,Ge,Ce,ke,Ee,le,Ie),R=new jT(p),M=new WT(p),j=new rM(z,Ee),ge=new kT(z,Ge,j,Ee),se=new $T(z,j,Ie,ge),te=new QT(z,se,j,Ie),P=new JT(z,Ee,Oe),Se=new HT(ke),ae=new pC(p,R,M,Ge,Ee,ge,Se),Ae=new IC(p,ke),fe=new vC,_e=new MC(Ge,Ee),ie=new FT(p,R,M,Ce,te,h,o),De=new bC(p,te,Ee),Re=new OC(z,Ie,Ee,Ce),Q=new zT(z,Ge,Ie,Ee),me=new YT(z,Ge,Ie,Ee),Ie.programs=ae.programs,p.capabilities=Ee,p.extensions=Ge,p.properties=ke,p.renderLists=fe,p.shadowMap=De,p.state=Ce,p.info=Ie}Ve();let qe=new DC(p,z);this.xr=qe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(D,H,!1))},this.getSize=function(A){return A.set(D,H)},this.setSize=function(A,k,W=!0){if(qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,H=k,t.width=Math.floor(A*q),t.height=Math.floor(k*q),W===!0&&(t.style.width=A+"px",t.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(D*q,H*q).floor()},this.setDrawingBufferSize=function(A,k,W){D=A,H=k,q=W,t.width=Math.floor(A*W),t.height=Math.floor(k*W),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(I)},this.setViewport=function(A,k,W,$){A.isVector4?I.set(A.x,A.y,A.z,A.w):I.set(A,k,W,$),Ce.viewport(E.copy(I).multiplyScalar(q).floor())},this.getScissor=function(A){return A.copy(V)},this.setScissor=function(A,k,W,$){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,k,W,$),Ce.scissor(T.copy(V).multiplyScalar(q).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(A){Ce.setScissorTest(X=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){O=A},this.getClearColor=function(A){return A.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(A=!0,k=!0,W=!0){let $=0;if(A){let G=!1;if(w!==null){let he=w.texture.format;G=he===$_||he===X_||he===W_}if(G){let he=w.texture.type,we=he===Kr||he===Fr||he===Vh||he===Cn||he===G_||he===V_,Pe=ie.getClearColor(),Ne=ie.getClearAlpha(),We=Pe.r,ze=Pe.g,Be=Pe.b;we?(f[0]=We,f[1]=ze,f[2]=Be,f[3]=Ne,z.clearBufferuiv(z.COLOR,0,f)):(m[0]=We,m[1]=ze,m[2]=Be,m[3]=Ne,z.clearBufferiv(z.COLOR,0,m))}else $|=z.COLOR_BUFFER_BIT}k&&($|=z.DEPTH_BUFFER_BIT),W&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",U,!1),fe.dispose(),_e.dispose(),ke.dispose(),R.dispose(),M.dispose(),te.dispose(),ge.dispose(),Re.dispose(),ae.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",vt),qe.removeEventListener("sessionend",_i),de&&(de.dispose(),de=null),Je.stop()};function Qe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=Ie.autoReset,k=De.enabled,W=De.autoUpdate,$=De.needsUpdate,G=De.type;Ve(),Ie.autoReset=A,De.enabled=k,De.autoUpdate=W,De.needsUpdate=$,De.type=G}function U(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){let k=A.target;k.removeEventListener("dispose",ue),pe(k)}function pe(A){Le(A),ke.remove(A)}function Le(A){let k=ke.get(A).programs;k!==void 0&&(k.forEach(function(W){ae.releaseProgram(W)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,W,$,G,he){k===null&&(k=be);let we=G.isMesh&&G.matrixWorld.determinant()<0,Pe=k0(A,k,W,$,G);Ce.setMaterial($,we);let Ne=W.index,We=1;if($.wireframe===!0){if(Ne=se.getWireframeAttribute(W),Ne===void 0)return;We=2}let ze=W.drawRange,Be=W.attributes.position,It=ze.start*We,Mt=(ze.start+ze.count)*We;he!==null&&(It=Math.max(It,he.start*We),Mt=Math.min(Mt,(he.start+he.count)*We)),Ne!==null?(It=Math.max(It,0),Mt=Math.min(Mt,Ne.count)):Be!=null&&(It=Math.max(It,0),Mt=Math.min(Mt,Be.count));let xi=Mt-It;if(xi<0||xi===1/0)return;ge.setup(G,$,Pe,W,Ne);let er,_t=Q;if(Ne!==null&&(er=j.get(Ne),_t=me,_t.setIndex(er)),G.isMesh)$.wireframe===!0?(Ce.setLineWidth($.wireframeLinewidth*Ze()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(G.isLine){let He=$.linewidth;He===void 0&&(He=1),Ce.setLineWidth(He*Ze()),G.isLineSegments?_t.setMode(z.LINES):G.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else G.isPoints?_t.setMode(z.POINTS):G.isSprite&&_t.setMode(z.TRIANGLES);if(G.isBatchedMesh)_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)_t.renderInstances(It,xi,G.count);else if(W.isInstancedBufferGeometry){let He=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Su=Math.min(W.instanceCount,He);_t.renderInstances(It,xi,Su)}else _t.render(It,xi)};function Me(A,k,W){A.transparent===!0&&A.side===ur&&A.forceSinglePass===!1?(A.side=si,A.needsUpdate=!0,co(A,k,W),A.side=en,A.needsUpdate=!0,co(A,k,W),A.side=ur):co(A,k,W)}this.compile=function(A,k,W=null){W===null&&(W=A),v=_e.get(W),v.init(),d.push(v),W.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights(p._useLegacyLights);let $=new Set;return A.traverse(function(G){let he=G.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let Pe=he[we];Me(Pe,W,G),$.add(Pe)}else Me(he,W,G),$.add(he)}),d.pop(),v=null,$},this.compileAsync=function(A,k,W=null){let $=this.compile(A,k,W);return new Promise(G=>{function he(){if($.forEach(function(we){ke.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){G(A);return}setTimeout(he,10)}Ge.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let it=null;function ut(A){it&&it(A)}function vt(){Je.stop()}function _i(){Je.start()}let Je=new g0;Je.setAnimationLoop(ut),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(A){it=A,qe.setAnimationLoop(A),A===null?Je.stop():Je.start()},qe.addEventListener("sessionstart",vt),qe.addEventListener("sessionend",_i),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(k),k=qe.getCamera()),A.isScene===!0&&A.onBeforeRender(p,A,k,w),v=_e.get(A,d.length),v.init(),d.push(v),xe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),F.setFromProjectionMatrix(xe),re=this.localClippingEnabled,K=Se.init(this.clippingPlanes,re),x=fe.get(A,g.length),x.init(),g.push(x),Wi(A,k,0,p.sortObjects),x.finish(),p.sortObjects===!0&&x.sort(J,O),this.info.render.frame++,K===!0&&Se.beginShadows();let W=v.state.shadowsArray;if(De.render(W,A,k),K===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,A),v.setupLights(p._useLegacyLights),k.isArrayCamera){let $=k.cameras;for(let G=0,he=$.length;G<he;G++){let we=$[G];Xi(x,A,we,we.viewport)}}else Xi(x,A,k);w!==null&&(Oe.updateMultisampleRenderTarget(w),Oe.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(p,A,k),ge.resetDefaultState(),L=-1,b=null,d.pop(),d.length>0?v=d[d.length-1]:v=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function Wi(A,k,W,$){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||F.intersectsSprite(A)){$&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);let he=te.update(A),we=A.material;we.visible&&x.push(A,he,we,W,Ue.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||F.intersectsObject(A))){let he=te.update(A),we=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ue.copy(he.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(we)){let Pe=he.groups;for(let Ne=0,We=Pe.length;Ne<We;Ne++){let ze=Pe[Ne],Be=we[ze.materialIndex];Be&&Be.visible&&x.push(A,he,Be,W,Ue.z,ze)}}else we.visible&&x.push(A,he,we,W,Ue.z,null)}}let G=A.children;for(let he=0,we=G.length;he<we;he++)Wi(G[he],k,W,$)}function Xi(A,k,W,$){let G=A.opaque,he=A.transmissive,we=A.transparent;v.setupLightsView(W),K===!0&&Se.setGlobalState(p.clippingPlanes,W),he.length>0&&F0(G,he,k,W),$&&Ce.viewport(E.copy($)),G.length>0&&uo(G,k,W),he.length>0&&uo(he,k,W),we.length>0&&uo(we,k,W),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function F0(A,k,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let G=Ee.isWebGL2;de===null&&(de=new In(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")?to:Kr,minFilter:eo,samples:G?4:0})),p.getDrawingBufferSize(ye),G?de.setSize(ye.x,ye.y):de.setSize(Hd(ye.x),Hd(ye.y));let he=p.getRenderTarget();p.setRenderTarget(de),p.getClearColor(Y),ee=p.getClearAlpha(),ee<1&&p.setClearColor(16777215,.5),p.clear();let we=p.toneMapping;p.toneMapping=qr,uo(A,W,$),Oe.updateMultisampleRenderTarget(de),Oe.updateRenderTargetMipmap(de);let Pe=!1;for(let Ne=0,We=k.length;Ne<We;Ne++){let ze=k[Ne],Be=ze.object,It=ze.geometry,Mt=ze.material,xi=ze.group;if(Mt.side===ur&&Be.layers.test($.layers)){let er=Mt.side;Mt.side=si,Mt.needsUpdate=!0,Zh(Be,W,$,It,Mt,xi),Mt.side=er,Mt.needsUpdate=!0,Pe=!0}}Pe===!0&&(Oe.updateMultisampleRenderTarget(de),Oe.updateRenderTargetMipmap(de)),p.setRenderTarget(he),p.setClearColor(Y,ee),p.toneMapping=we}function uo(A,k,W){let $=k.isScene===!0?k.overrideMaterial:null;for(let G=0,he=A.length;G<he;G++){let we=A[G],Pe=we.object,Ne=we.geometry,We=$===null?we.material:$,ze=we.group;Pe.layers.test(W.layers)&&Zh(Pe,k,W,Ne,We,ze)}}function Zh(A,k,W,$,G,he){A.onBeforeRender(p,k,W,$,G,he),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(p,k,W,$,A,he),G.transparent===!0&&G.side===ur&&G.forceSinglePass===!1?(G.side=si,G.needsUpdate=!0,p.renderBufferDirect(W,k,$,G,A,he),G.side=en,G.needsUpdate=!0,p.renderBufferDirect(W,k,$,G,A,he),G.side=ur):p.renderBufferDirect(W,k,$,G,A,he),A.onAfterRender(p,k,W,$,G,he)}function co(A,k,W){k.isScene!==!0&&(k=be);let $=ke.get(A),G=v.state.lights,he=v.state.shadowsArray,we=G.state.version,Pe=ae.getParameters(A,G.state,he,k,W),Ne=ae.getProgramCacheKey(Pe),We=$.programs;$.environment=A.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(A.isMeshStandardMaterial?M:R).get(A.envMap||$.environment),We===void 0&&(A.addEventListener("dispose",ue),We=new Map,$.programs=We);let ze=We.get(Ne);if(ze!==void 0){if($.currentProgram===ze&&$.lightsStateVersion===we)return Qh(A,Pe),ze}else Pe.uniforms=ae.getUniforms(A),A.onBuild(W,Pe,p),A.onBeforeCompile(Pe,p),ze=ae.acquireProgram(Pe,Ne),We.set(Ne,ze),$.uniforms=Pe.uniforms;let Be=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Se.uniform),Qh(A,Pe),$.needsLights=B0(A),$.lightsStateVersion=we,$.needsLights&&(Be.ambientLightColor.value=G.state.ambient,Be.lightProbe.value=G.state.probe,Be.directionalLights.value=G.state.directional,Be.directionalLightShadows.value=G.state.directionalShadow,Be.spotLights.value=G.state.spot,Be.spotLightShadows.value=G.state.spotShadow,Be.rectAreaLights.value=G.state.rectArea,Be.ltc_1.value=G.state.rectAreaLTC1,Be.ltc_2.value=G.state.rectAreaLTC2,Be.pointLights.value=G.state.point,Be.pointLightShadows.value=G.state.pointShadow,Be.hemisphereLights.value=G.state.hemi,Be.directionalShadowMap.value=G.state.directionalShadowMap,Be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Be.spotShadowMap.value=G.state.spotShadowMap,Be.spotLightMatrix.value=G.state.spotLightMatrix,Be.spotLightMap.value=G.state.spotLightMap,Be.pointShadowMap.value=G.state.pointShadowMap,Be.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=ze,$.uniformsList=null,ze}function Jh(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=vl.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Qh(A,k){let W=ke.get(A);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function k0(A,k,W,$,G){k.isScene!==!0&&(k=be),Oe.resetTextureUnits();let he=k.fog,we=$.isMeshStandardMaterial?k.environment:null,Pe=w===null?p.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:xr,Ne=($.isMeshStandardMaterial?M:R).get($.envMap||we),We=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Be=!!W.morphAttributes.position,It=!!W.morphAttributes.normal,Mt=!!W.morphAttributes.color,xi=qr;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(xi=p.toneMapping);let er=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=er!==void 0?er.length:0,He=ke.get($),Su=v.state.lights;if(K===!0&&(re===!0||A!==b)){let yi=A===b&&$.id===L;Se.setState($,A,yi)}let Eu=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Su.state.version||He.outputColorSpace!==Pe||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||He.envMap!==Ne||$.fog===!0&&He.fog!==he||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Se.numPlanes||He.numIntersection!==Se.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==ze||He.morphTargets!==Be||He.morphNormals!==It||He.morphColors!==Mt||He.toneMapping!==xi||Ee.isWebGL2===!0&&He.morphTargetsCount!==_t)&&(Eu=!0):(Eu=!0,He.__version=$.version);let ln=He.currentProgram;Eu===!0&&(ln=co($,k,G));let ef=!1,ns=!1,Mu=!1,Ot=ln.getUniforms(),un=He.uniforms;if(Ce.useProgram(ln.program)&&(ef=!0,ns=!0,Mu=!0),$.id!==L&&(L=$.id,ns=!0),ef||b!==A){Ot.setValue(z,"projectionMatrix",A.projectionMatrix),Ot.setValue(z,"viewMatrix",A.matrixWorldInverse);let yi=Ot.map.cameraPosition;yi!==void 0&&yi.setValue(z,Ue.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&Ot.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ot.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,ns=!0,Mu=!0)}if(G.isSkinnedMesh){Ot.setOptional(z,G,"bindMatrix"),Ot.setOptional(z,G,"bindMatrixInverse");let yi=G.skeleton;yi&&(Ee.floatVertexTextures?(yi.boneTexture===null&&yi.computeBoneTexture(),Ot.setValue(z,"boneTexture",yi.boneTexture,Oe)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Ot.setOptional(z,G,"batchingTexture"),Ot.setValue(z,"batchingTexture",G._matricesTexture,Oe));let wu=W.morphAttributes;if((wu.position!==void 0||wu.normal!==void 0||wu.color!==void 0&&Ee.isWebGL2===!0)&&P.update(G,W,ln),(ns||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,Ot.setValue(z,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(un.envMap.value=Ne,un.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ns&&(Ot.setValue(z,"toneMappingExposure",p.toneMappingExposure),He.needsLights&&z0(un,Mu),he&&$.fog===!0&&Ae.refreshFogUniforms(un,he),Ae.refreshMaterialUniforms(un,$,q,H,de),vl.upload(z,Jh(He),un,Oe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(vl.upload(z,Jh(He),un,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ot.setValue(z,"center",G.center),Ot.setValue(z,"modelViewMatrix",G.modelViewMatrix),Ot.setValue(z,"normalMatrix",G.normalMatrix),Ot.setValue(z,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let yi=$.uniformsGroups;for(let Tu=0,H0=yi.length;Tu<H0;Tu++)if(Ee.isWebGL2){let tf=yi[Tu];Re.update(tf,ln),Re.bind(tf,ln)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ln}function z0(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function B0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,k,W){ke.get(A.texture).__webglTexture=k,ke.get(A.depthTexture).__webglTexture=W;let $=ke.get(A);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,k){let W=ke.get(A);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,W=0){w=A,S=k,C=W;let $=!0,G=null,he=!1,we=!1;if(A){let Pe=ke.get(A);Pe.__useDefaultFramebuffer!==void 0?(Ce.bindFramebuffer(z.FRAMEBUFFER,null),$=!1):Pe.__webglFramebuffer===void 0?Oe.setupRenderTarget(A):Pe.__hasExternalTextures&&Oe.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(we=!0);let We=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[k])?G=We[k][W]:G=We[k],he=!0):Ee.isWebGL2&&A.samples>0&&Oe.useMultisampledRTT(A)===!1?G=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[W]:G=We,E.copy(A.viewport),T.copy(A.scissor),B=A.scissorTest}else E.copy(I).multiplyScalar(q).floor(),T.copy(V).multiplyScalar(q).floor(),B=X;if(Ce.bindFramebuffer(z.FRAMEBUFFER,G)&&Ee.drawBuffers&&$&&Ce.drawBuffers(A,G),Ce.viewport(E),Ce.scissor(T),Ce.setScissorTest(B),he){let Pe=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pe.__webglTexture,W)}else if(we){let Pe=ke.get(A.texture),Ne=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.__webglTexture,W||0,Ne)}L=-1},this.readRenderTargetPixels=function(A,k,W,$,G,he,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){Ce.bindFramebuffer(z.FRAMEBUFFER,Pe);try{let Ne=A.texture,We=Ne.format,ze=Ne.type;if(We!==ki&&le.convert(We)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=ze===to&&(Ge.has("EXT_color_buffer_half_float")||Ee.isWebGL2&&Ge.has("EXT_color_buffer_float"));if(ze!==Kr&&le.convert(ze)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ze===kr&&(Ee.isWebGL2||Ge.has("OES_texture_float")||Ge.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-$&&W>=0&&W<=A.height-G&&z.readPixels(k,W,$,G,le.convert(We),le.convert(ze),he)}finally{let Ne=w!==null?ke.get(w).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(A,k,W=0){let $=Math.pow(2,-W),G=Math.floor(k.image.width*$),he=Math.floor(k.image.height*$);Oe.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,A.x,A.y,G,he),Ce.unbindTexture()},this.copyTextureToTexture=function(A,k,W,$=0){let G=k.image.width,he=k.image.height,we=le.convert(W.format),Pe=le.convert(W.type);Oe.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment),k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,$,A.x,A.y,G,he,we,Pe,k.image.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,$,A.x,A.y,k.mipmaps[0].width,k.mipmaps[0].height,we,k.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,$,A.x,A.y,we,Pe,k.image),$===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ce.unbindTexture()},this.copyTextureToTexture3D=function(A,k,W,$,G=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let he=A.max.x-A.min.x+1,we=A.max.y-A.min.y+1,Pe=A.max.z-A.min.z+1,Ne=le.convert($.format),We=le.convert($.type),ze;if($.isData3DTexture)Oe.setTexture3D($,0),ze=z.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)Oe.setTexture2DArray($,0),ze=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);let Be=z.getParameter(z.UNPACK_ROW_LENGTH),It=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Mt=z.getParameter(z.UNPACK_SKIP_PIXELS),xi=z.getParameter(z.UNPACK_SKIP_ROWS),er=z.getParameter(z.UNPACK_SKIP_IMAGES),_t=W.isCompressedTexture?W.mipmaps[G]:W.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,_t.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,A.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,A.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,A.min.z),W.isDataTexture||W.isData3DTexture?z.texSubImage3D(ze,G,k.x,k.y,k.z,he,we,Pe,Ne,We,_t.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(ze,G,k.x,k.y,k.z,he,we,Pe,Ne,_t.data)):z.texSubImage3D(ze,G,k.x,k.y,k.z,he,we,Pe,Ne,We,_t),z.pixelStorei(z.UNPACK_ROW_LENGTH,Be),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Mt),z.pixelStorei(z.UNPACK_SKIP_ROWS,xi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,er),G===0&&$.generateMipmaps&&z.generateMipmap(ze),Ce.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?Oe.setTextureCube(A,0):A.isData3DTexture?Oe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Oe.setTexture2DArray(A,0):Oe.setTexture2D(A,0),Ce.unbindTexture()},this.resetState=function(){S=0,C=0,w=null,Ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wh?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===gu?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?Rn:q_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Rn?St:xr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},FC=class extends T0{};FC.prototype.isWebGL1Renderer=!0;var kC=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},zC=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vt=new N,Gm=class A0{constructor(t,i,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Vt.fromBufferAttribute(this,i),Vt.applyMatrix4(t),this.setXYZ(i,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Vt.fromBufferAttribute(this,i),Vt.applyNormalMatrix(t),this.setXYZ(i,Vt.x,Vt.y,Vt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Vt.fromBufferAttribute(this,i),Vt.transformDirection(t),this.setXYZ(i,Vt.x,Vt.y,Vt.z);return this}setX(t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=cr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=cr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=cr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=cr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=rt(i,this.array),r=rt(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,i,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array),a=rt(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return new ji(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new A0(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},C0=class extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ua,vs=new N,ca=new N,da=new N,ha=new Te,_s=new Te,b0=new Ye,Jo=new N,xs=new N,Qo=new N,Vm=new Te,Lc=new Te,Wm=new Te,BC=class extends oi{constructor(e=new C0){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new Sr;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zC(t,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new Gm(i,3,0,!1)),ua.setAttribute("uv",new Gm(i,2,3,!1))}this.geometry=ua,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),b0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-da.z);let i=this.material.rotation,r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));let a=this.center;el(Jo.set(-.5,-.5,0),da,a,ca,r,n),el(xs.set(.5,-.5,0),da,a,ca,r,n),el(Qo.set(.5,.5,0),da,a,ca,r,n),Vm.set(0,0),Lc.set(1,0),Wm.set(1,1);let s=e.ray.intersectTriangle(Jo,xs,Qo,!1,vs);if(s===null&&(el(xs.set(-.5,.5,0),da,a,ca,r,n),Lc.set(0,1),s=e.ray.intersectTriangle(Jo,Qo,xs,!1,vs),s===null))return;let o=e.ray.origin.distanceTo(vs);o<e.near||o>e.far||t.push({distance:o,point:vs.clone(),uv:Ta.getInterpolation(vs,Jo,xs,Qo,Vm,Lc,Wm,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function el(e,t,i,r,n,a){ha.subVectors(e,i).addScalar(.5).multiply(r),n!==void 0?(_s.x=a*ha.x-n*ha.y,_s.y=n*ha.x+a*ha.y):_s.copy(ha),e.copy(t),e.x+=_s.x,e.y+=_s.y,e.applyMatrix4(b0)}new N;new N;new N;new dt;new dt;new N;new Ye;new N;new on;new Ye;new es;new Ye;new Ye;new Ye;new Ye;new sn;new Ye;new at;new on;new Ye;new Ye;new Ye;new Ye;new _u;new sn;new on;new N;new at;new N;new N;new Ye;new es;new on;new N;new N;new Ye;new es;new on;new N;var R0=class extends Qi{constructor(e,t,i,r,n,a,s,o,l){super(e,t,i,r,n,a,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};new N;var Ka=class L0 extends Sr{constructor(t=1,i=1,r=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let u=this;n=Math.floor(n),a=Math.floor(a);let c=[],h=[],f=[],m=[],x=0,v=[],g=r/2,d=0;p(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(m,2));function p(){let S=new N,C=new N,w=0,L=(i-t)/r;for(let b=0;b<=a;b++){let E=[],T=b/a,B=T*(i-t)+t;for(let Y=0;Y<=n;Y++){let ee=Y/n,D=ee*l+o,H=Math.sin(D),q=Math.cos(D);C.x=B*H,C.y=-T*r+g,C.z=B*q,h.push(C.x,C.y,C.z),S.set(H,L,q).normalize(),f.push(S.x,S.y,S.z),m.push(ee,1-T),E.push(x++)}v.push(E)}for(let b=0;b<n;b++)for(let E=0;E<a;E++){let T=v[E][b],B=v[E+1][b],Y=v[E+1][b+1],ee=v[E][b+1];c.push(T,B,ee),c.push(B,Y,ee),w+=6}u.addGroup(d,w,0),d+=w}function _(S){let C=x,w=new Te,L=new N,b=0,E=S===!0?t:i,T=S===!0?1:-1;for(let Y=1;Y<=n;Y++)h.push(0,g*T,0),f.push(0,T,0),m.push(.5,.5),x++;let B=x;for(let Y=0;Y<=n;Y++){let ee=Y/n*l+o,D=Math.cos(ee),H=Math.sin(ee);L.x=E*H,L.y=g*T,L.z=E*D,h.push(L.x,L.y,L.z),f.push(0,T,0),w.x=D*.5+.5,w.y=H*.5*T+.5,m.push(w.x,w.y),x++}for(let Y=0;Y<n;Y++){let ee=C+Y,D=B+Y;S===!0?c.push(D,D+1,ee):c.push(D+1,D,ee),b+=3}u.addGroup(d,b,S===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new L0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};new N;new N;new N;new Ta;var HC=class P0 extends Sr{constructor(t=.5,i=1,r=32,n=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:n,thetaStart:a,thetaLength:s},r=Math.max(3,r),n=Math.max(1,n);let o=[],l=[],u=[],c=[],h=t,f=(i-t)/n,m=new N,x=new Te;for(let v=0;v<=n;v++){for(let g=0;g<=r;g++){let d=a+g/r*s;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),u.push(0,0,1),x.x=(m.x/i+1)/2,x.y=(m.y/i+1)/2,c.push(x.x,x.y)}h+=f}for(let v=0;v<n;v++){let g=v*(r+1);for(let d=0;d<r;d++){let p=d+g,_=p,S=p+r+1,C=p+r+2,w=p+1;o.push(_,S,w),o.push(S,C,w)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new P0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vd=class N0 extends Sr{constructor(t=1,i=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),u=0,c=[],h=new N,f=new N,m=[],x=[],v=[],g=[];for(let d=0;d<=r;d++){let p=[],_=d/r,S=0;d===0&&s===0?S=.5/i:d===r&&l===Math.PI&&(S=-.5/i);for(let C=0;C<=i;C++){let w=C/i;h.x=-t*Math.cos(n+w*a)*Math.sin(s+_*o),h.y=t*Math.cos(s+_*o),h.z=t*Math.sin(n+w*a)*Math.sin(s+_*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(w+S,1-_),p.push(u++)}c.push(p)}for(let d=0;d<r;d++)for(let p=0;p<i;p++){let _=c[d][p+1],S=c[d][p],C=c[d+1][p],w=c[d+1][p+1];(d!==0||s>0)&&m.push(_,S,w),(d!==r-1||l<Math.PI)&&m.push(S,C,w)}this.setIndex(m),this.setAttribute("position",new jt(x,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new N0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rs=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=K_,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yu=class extends oi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},jC=class extends yu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pc=new Ye,Xm=new N,$m=new N,U0=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _u,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xm),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ym=new Ye,ys=new N,Nc=new N,GC=class extends U0{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),ys.setFromMatrixPosition(e.matrixWorld),i.position.copy(ys),Nc.copy(i.position),Nc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Nc),i.updateMatrixWorld(),r.makeTranslation(-ys.x,-ys.y,-ys.z),Ym.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ym)}},qm=class extends yu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new GC}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},VC=class extends U0{constructor(){super(new _0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},WC=class extends yu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new VC}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},XC=class extends yu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};new Ye;new Ye;new Ye;new N;new N;new N;new N;new N;new N;var D0="\\[\\]\\.:\\/",qh="[^"+D0+"]",$C="[^"+D0.replace("\\.","")+"]";/((?:WC+[\/:])*)/.source.replace("WC",qh);/(WCOD+)?/.source.replace("WCOD",$C);/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh);/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh);var YC=class{constructor(e,t,i=0,r=1/0){this.ray=new es(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Xh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Wd(e,this,i,t),i.sort(Km),i}intersectObjects(e,t=!0,i=[]){for(let r=0,n=e.length;r<n;r++)Wd(e[r],this,i,t);return i.sort(Km),i}};function Km(e,t){return e.distance-t.distance}function Wd(e,t,i,r){if(e.layers.test(t.layers)&&e.raycast(t,i),r===!0){let n=e.children;for(let a=0,s=n.length;a<s;a++)Wd(n[a],t,i,!0)}}var Zm=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};new Te;new N;new N;new N;new N;new Ye;new Ye;new N;new $e;new $e;new N;new N;new N;new N;new $h;new sn;new N;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);var Jm={type:"change"},Uc={type:"start"},Qm={type:"end"},tl=new es,eg=new Pr,qC=Math.cos(70*L1.DEG2RAD),KC=class extends jn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wn.ROTATE,MIDDLE:Wn.DOLLY,RIGHT:Wn.PAN},this.touches={ONE:Xn.ROTATE,TWO:Xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return s.phi},this.getAzimuthalAngle=function(){return s.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",te),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",te),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Jm),i.update(),n=r.NONE},this.update=function(){let P=new N,Q=new On().setFromUnitVectors(e.up,new N(0,1,0)),me=Q.clone().invert(),le=new N,ge=new On,Re=new N,Ve=2*Math.PI;return function(qe=null){let Qe=i.object.position;P.copy(Qe).sub(i.target),P.applyQuaternion(Q),s.setFromVector3(P),i.autoRotate&&n===r.NONE&&T(b(qe)),i.enableDamping?(s.theta+=o.theta*i.dampingFactor,s.phi+=o.phi*i.dampingFactor):(s.theta+=o.theta,s.phi+=o.phi);let oe=i.minAzimuthAngle,U=i.maxAzimuthAngle;isFinite(oe)&&isFinite(U)&&(oe<-Math.PI?oe+=Ve:oe>Math.PI&&(oe-=Ve),U<-Math.PI?U+=Ve:U>Math.PI&&(U-=Ve),oe<=U?s.theta=Math.max(oe,Math.min(U,s.theta)):s.theta=s.theta>(oe+U)/2?Math.max(oe,s.theta):Math.min(U,s.theta)),s.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,s.phi)),s.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&C||i.object.isOrthographicCamera?s.radius=O(s.radius):s.radius=O(s.radius*l),P.setFromSpherical(s),P.applyQuaternion(me),Qe.copy(i.target).add(P),i.object.lookAt(i.target),i.enableDamping===!0?(o.theta*=1-i.dampingFactor,o.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(o.set(0,0,0),u.set(0,0,0));let ue=!1;if(i.zoomToCursor&&C){let pe=null;if(i.object.isPerspectiveCamera){let Le=P.length();pe=O(Le*l);let Me=Le-pe;i.object.position.addScaledVector(_,Me),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let Le=new N(S.x,S.y,0);Le.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ue=!0;let Me=new N(S.x,S.y,0);Me.unproject(i.object),i.object.position.sub(Me).add(Le),i.object.updateMatrixWorld(),pe=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;pe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(pe).add(i.object.position):(tl.origin.copy(i.object.position),tl.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(tl.direction))<qC?e.lookAt(i.target):(eg.setFromNormalAndCoplanarPoint(i.object.up,i.target),tl.intersectPlane(eg,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ue=!0);return l=1,C=!1,ue||le.distanceToSquared(i.object.position)>a||8*(1-ge.dot(i.object.quaternion))>a||Re.distanceToSquared(i.target)>0?(i.dispatchEvent(Jm),le.copy(i.object.position),ge.copy(i.object.quaternion),Re.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",fe),i.domElement.removeEventListener("pointerdown",ke),i.domElement.removeEventListener("pointercancel",R),i.domElement.removeEventListener("wheel",se),i.domElement.removeEventListener("pointermove",Oe),i.domElement.removeEventListener("pointerup",R),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",te),i._domElementKeyEvents=null)};let i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},n=r.NONE,a=1e-6,s=new Zm,o=new Zm,l=1,u=new N,c=new Te,h=new Te,f=new Te,m=new Te,x=new Te,v=new Te,g=new Te,d=new Te,p=new Te,_=new N,S=new Te,C=!1,w=[],L={};function b(P){return P!==null?2*Math.PI/60*i.autoRotateSpeed*P:2*Math.PI/60/60*i.autoRotateSpeed}function E(P){let Q=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*Q)}function T(P){o.theta-=P}function B(P){o.phi-=P}let Y=function(){let P=new N;return function(Q,me){P.setFromMatrixColumn(me,0),P.multiplyScalar(-Q),u.add(P)}}(),ee=function(){let P=new N;return function(Q,me){i.screenSpacePanning===!0?P.setFromMatrixColumn(me,1):(P.setFromMatrixColumn(me,0),P.crossVectors(i.object.up,P)),P.multiplyScalar(Q),u.add(P)}}(),D=function(){let P=new N;return function(Q,me){let le=i.domElement;if(i.object.isPerspectiveCamera){let ge=i.object.position;P.copy(ge).sub(i.target);let Re=P.length();Re*=Math.tan(i.object.fov/2*Math.PI/180),Y(2*Q*Re/le.clientHeight,i.object.matrix),ee(2*me*Re/le.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(Y(Q*(i.object.right-i.object.left)/i.object.zoom/le.clientWidth,i.object.matrix),ee(me*(i.object.top-i.object.bottom)/i.object.zoom/le.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function H(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function q(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function J(P,Q){if(!i.zoomToCursor)return;C=!0;let me=i.domElement.getBoundingClientRect(),le=P-me.left,ge=Q-me.top,Re=me.width,Ve=me.height;S.x=le/Re*2-1,S.y=-(ge/Ve)*2+1,_.set(S.x,S.y,1).unproject(i.object).sub(i.object.position).normalize()}function O(P){return Math.max(i.minDistance,Math.min(i.maxDistance,P))}function I(P){c.set(P.clientX,P.clientY)}function V(P){J(P.clientX,P.clientX),g.set(P.clientX,P.clientY)}function X(P){m.set(P.clientX,P.clientY)}function F(P){h.set(P.clientX,P.clientY),f.subVectors(h,c).multiplyScalar(i.rotateSpeed);let Q=i.domElement;T(2*Math.PI*f.x/Q.clientHeight),B(2*Math.PI*f.y/Q.clientHeight),c.copy(h),i.update()}function K(P){d.set(P.clientX,P.clientY),p.subVectors(d,g),p.y>0?H(E(p.y)):p.y<0&&q(E(p.y)),g.copy(d),i.update()}function re(P){x.set(P.clientX,P.clientY),v.subVectors(x,m).multiplyScalar(i.panSpeed),D(v.x,v.y),m.copy(x),i.update()}function de(P){J(P.clientX,P.clientY),P.deltaY<0?q(E(P.deltaY)):P.deltaY>0&&H(E(P.deltaY)),i.update()}function xe(P){let Q=!1;switch(P.code){case i.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?B(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(0,i.keyPanSpeed),Q=!0;break;case i.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?B(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(0,-i.keyPanSpeed),Q=!0;break;case i.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?T(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(i.keyPanSpeed,0),Q=!0;break;case i.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?T(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):D(-i.keyPanSpeed,0),Q=!0;break}Q&&(P.preventDefault(),i.update())}function ye(P){if(w.length===1)c.set(P.pageX,P.pageY);else{let Q=ie(P),me=.5*(P.pageX+Q.x),le=.5*(P.pageY+Q.y);c.set(me,le)}}function Ue(P){if(w.length===1)m.set(P.pageX,P.pageY);else{let Q=ie(P),me=.5*(P.pageX+Q.x),le=.5*(P.pageY+Q.y);m.set(me,le)}}function be(P){let Q=ie(P),me=P.pageX-Q.x,le=P.pageY-Q.y,ge=Math.sqrt(me*me+le*le);g.set(0,ge)}function Ze(P){i.enableZoom&&be(P),i.enablePan&&Ue(P)}function z(P){i.enableZoom&&be(P),i.enableRotate&&ye(P)}function bt(P){if(w.length==1)h.set(P.pageX,P.pageY);else{let me=ie(P),le=.5*(P.pageX+me.x),ge=.5*(P.pageY+me.y);h.set(le,ge)}f.subVectors(h,c).multiplyScalar(i.rotateSpeed);let Q=i.domElement;T(2*Math.PI*f.x/Q.clientHeight),B(2*Math.PI*f.y/Q.clientHeight),c.copy(h)}function Ge(P){if(w.length===1)x.set(P.pageX,P.pageY);else{let Q=ie(P),me=.5*(P.pageX+Q.x),le=.5*(P.pageY+Q.y);x.set(me,le)}v.subVectors(x,m).multiplyScalar(i.panSpeed),D(v.x,v.y),m.copy(x)}function Ee(P){let Q=ie(P),me=P.pageX-Q.x,le=P.pageY-Q.y,ge=Math.sqrt(me*me+le*le);d.set(0,ge),p.set(0,Math.pow(d.y/g.y,i.zoomSpeed)),H(p.y),g.copy(d);let Re=(P.pageX+Q.x)*.5,Ve=(P.pageY+Q.y)*.5;J(Re,Ve)}function Ce(P){i.enableZoom&&Ee(P),i.enablePan&&Ge(P)}function Ie(P){i.enableZoom&&Ee(P),i.enableRotate&&bt(P)}function ke(P){i.enabled!==!1&&(w.length===0&&(i.domElement.setPointerCapture(P.pointerId),i.domElement.addEventListener("pointermove",Oe),i.domElement.addEventListener("pointerup",R)),_e(P),P.pointerType==="touch"?ae(P):M(P))}function Oe(P){i.enabled!==!1&&(P.pointerType==="touch"?Ae(P):j(P))}function R(P){Se(P),w.length===0&&(i.domElement.releasePointerCapture(P.pointerId),i.domElement.removeEventListener("pointermove",Oe),i.domElement.removeEventListener("pointerup",R)),i.dispatchEvent(Qm),n=r.NONE}function M(P){let Q;switch(P.button){case 0:Q=i.mouseButtons.LEFT;break;case 1:Q=i.mouseButtons.MIDDLE;break;case 2:Q=i.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case Wn.DOLLY:if(i.enableZoom===!1)return;V(P),n=r.DOLLY;break;case Wn.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enablePan===!1)return;X(P),n=r.PAN}else{if(i.enableRotate===!1)return;I(P),n=r.ROTATE}break;case Wn.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enableRotate===!1)return;I(P),n=r.ROTATE}else{if(i.enablePan===!1)return;X(P),n=r.PAN}break;default:n=r.NONE}n!==r.NONE&&i.dispatchEvent(Uc)}function j(P){switch(n){case r.ROTATE:if(i.enableRotate===!1)return;F(P);break;case r.DOLLY:if(i.enableZoom===!1)return;K(P);break;case r.PAN:if(i.enablePan===!1)return;re(P);break}}function se(P){i.enabled===!1||i.enableZoom===!1||n!==r.NONE||(P.preventDefault(),i.dispatchEvent(Uc),de(P),i.dispatchEvent(Qm))}function te(P){i.enabled===!1||i.enablePan===!1||xe(P)}function ae(P){switch(De(P),w.length){case 1:switch(i.touches.ONE){case Xn.ROTATE:if(i.enableRotate===!1)return;ye(P),n=r.TOUCH_ROTATE;break;case Xn.PAN:if(i.enablePan===!1)return;Ue(P),n=r.TOUCH_PAN;break;default:n=r.NONE}break;case 2:switch(i.touches.TWO){case Xn.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Ze(P),n=r.TOUCH_DOLLY_PAN;break;case Xn.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;z(P),n=r.TOUCH_DOLLY_ROTATE;break;default:n=r.NONE}break;default:n=r.NONE}n!==r.NONE&&i.dispatchEvent(Uc)}function Ae(P){switch(De(P),n){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;bt(P),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;Ge(P),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Ce(P),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Ie(P),i.update();break;default:n=r.NONE}}function fe(P){i.enabled!==!1&&P.preventDefault()}function _e(P){w.push(P.pointerId)}function Se(P){delete L[P.pointerId];for(let Q=0;Q<w.length;Q++)if(w[Q]==P.pointerId){w.splice(Q,1);return}}function De(P){let Q=L[P.pointerId];Q===void 0&&(Q=new Te,L[P.pointerId]=Q),Q.set(P.pageX,P.pageY)}function ie(P){let Q=P.pointerId===w[0]?w[1]:w[0];return L[Q]}i.domElement.addEventListener("contextmenu",fe),i.domElement.addEventListener("pointerdown",ke),i.domElement.addEventListener("pointercancel",R),i.domElement.addEventListener("wheel",se,{passive:!1}),this.update()}};/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/const tg=["#e8c4a2","#d9ab84","#f0d3b6","#c08f6a"];function Kh(e,t="#251f21",i=.42){const r=document.createElement("canvas");r.width=512,r.height=128;const n=r.getContext("2d");if(n){n.clearRect(0,0,r.width,r.height),n.fillStyle="rgba(253,252,251,0.94)";const o=34,l=r.width-8,u=84,c=4,h=22;n.beginPath(),n.moveTo(c+o,h),n.arcTo(c+l,h,c+l,h+u,o),n.arcTo(c+l,h+u,c,h+u,o),n.arcTo(c,h+u,c,h,o),n.arcTo(c,h,c+l,h,o),n.closePath(),n.fill(),n.fillStyle=t,n.font='600 46px "KMR Melange Grotesk", Tahoma, Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.direction="rtl",n.fillText(e,r.width/2,h+u/2+2)}const a=new R0(r);a.colorSpace=St;const s=new BC(new C0({map:a,transparent:!0,depthWrite:!1}));return s.scale.set(2.1*i/.42,.52*i/.42,1),s}function zi(e,t=.85){return new rs({color:e,roughness:t,metalness:.04})}function Kt(e,t,i,r,n=.85){const a=new at(new vu(e,t,i),zi(r,n));return a.castShadow=!0,a.receiveShadow=!0,a}function ZC(){const e=new Zt,t=new at(new qa(22,16),zi("#efe8e0",.95));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);const i=Kt(22,7,.3,"#f7f1ec");i.position.set(0,3.5,-8),e.add(i);const r=Kt(.3,7,16,"#f2ebe5");r.position.set(-11,3.5,0),e.add(r);const n=Kt(22,.18,.36,"#e3d8ce");return n.position.set(0,.09,-7.86),e.add(n),[-6.6,-3.4,4.2,7.2].forEach(a=>{const s=Kt(2.2,2.6,.16,"#ffffff",.5);s.position.set(a,3.6,-7.9),e.add(s);const o=new at(new qa(1.94,2.34),new rs({color:"#cfe3ee",emissive:"#e8f4ff",emissiveIntensity:.55,roughness:.2}));o.position.set(a,3.6,-7.8),e.add(o)}),e}function JC(e){const t=new Zt,i=document.createElement("canvas");i.width=1024,i.height=512;const r=i.getContext("2d");r&&(r.fillStyle="#fdfcfb",r.fillRect(0,0,i.width,i.height),r.fillStyle="#251f21",r.font='600 54px "KMR Melange Grotesk", Tahoma, Arial, sans-serif',r.direction="rtl",r.textAlign="right",r.fillText("لوحة المهام",i.width-48,86),e.forEach((o,l)=>{const u=190+l*96;r.fillStyle=o.color,r.beginPath(),r.roundRect(i.width-96,u-40,44,44,10),r.fill(),r.fillStyle="#4d3533",r.font='400 44px "KMR Melange Grotesk", Tahoma, Arial, sans-serif',r.textAlign="right",r.fillText(o.label,i.width-124,u),r.textAlign="left",r.fillStyle="#251f21",r.font='600 46px "KMR Melange Grotesk", Tahoma, Arial, sans-serif',r.fillText(String(o.value),60,u)}));const n=new R0(i);n.colorSpace=St;const a=new at(new qa(4.6,2.3),new rs({map:n,roughness:.9}));a.position.set(.6,4.1,-7.78),t.add(a);const s=Kt(4.9,2.6,.12,"#e6ddd5",.7);return s.position.set(.6,4.1,-7.85),t.add(s),t}function QC(e=!0){const t=new Zt,i=Kt(2.1,.12,1.05,"#f6efe7",.6);if(i.position.y=.78,t.add(i),[[-.92,-.42],[.92,-.42],[-.92,.42],[.92,.42]].forEach(([a,s])=>{const o=Kt(.1,.78,.1,"#b9a898");o.position.set(a,.39,s),t.add(o)}),e){const a=Kt(.12,.28,.12,"#8d8d8d");a.position.set(0,.98,-.2),t.add(a);const s=Kt(.95,.6,.07,"#3a3a3a");s.position.set(0,1.38,-.2),t.add(s);const o=new at(new qa(.86,.5),new rs({color:"#dfeaf2",emissive:"#cfe4f5",emissiveIntensity:.5,roughness:.3}));o.position.set(0,1.38,-.16),t.add(o)}const n=Kt(.7,.04,.22,"#d8d2cb",.7);return n.position.set(0,.86,.28),t.add(n),t}function I0(e="#c9beb2"){const t=new Zt,i=Kt(.52,.1,.52,e,.8);i.position.y=.46,t.add(i);const r=Kt(.52,.55,.09,e,.8);r.position.set(0,.75,-.24),t.add(r);const n=Kt(.1,.42,.1,"#9c948c");n.position.y=.22,t.add(n);const a=new at(new Ka(.3,.3,.06,16),zi("#9c948c",.6));return a.position.y=.05,a.castShadow=!0,t.add(a),t}function eb(){const e=new Zt,t=new at(new Ka(.3,.24,.45,16),zi("#cf9c7f",.9));t.position.y=.22,t.castShadow=!0,e.add(t);for(let i=0;i<3;i+=1){const r=new at(new Vd(.34-i*.06,12,10),zi("#7f9c7d",.95));r.position.set(Math.sin(i*2)*.12,.6+i*.22,Math.cos(i*2)*.1),r.castShadow=!0,e.add(r)}return e}function tb(){const e=new Zt,t=new at(new Ka(1.5,1.5,.12,32),zi("#efe6dc",.6));t.position.y=.76,t.castShadow=!0,t.receiveShadow=!0,e.add(t);const i=new at(new Ka(.28,.4,.74,20),zi("#b6a696"));i.position.y=.38,i.castShadow=!0,e.add(i);for(let r=0;r<6;r+=1){const n=r/6*Math.PI*2,a=I0("#cbbfae");a.position.set(Math.cos(n)*2.2,0,Math.sin(n)*2.2),a.rotation.y=-n+Math.PI/2,e.add(a)}return e}function ib(){const e=new Zt,t=Kt(3.4,1.05,1.1,"#e7d9cb",.8);t.position.y=.52,e.add(t);const i=Kt(3.6,.1,1.25,"#f8f1e9",.5);i.position.y=1.1,e.add(i);const r=Kh("الاستقبال","#4d3533",.5);return r.position.set(0,1.9,.2),e.add(r),e}function rb(e){const t=new at(new qa(6.4,5.2),new rs({color:e,roughness:.98,transparent:!0,opacity:.34}));return t.rotation.x=-Math.PI/2,t.position.y=.012,t.receiveShadow=!0,t}function nb(e,t){const i=new Zt;i.position.set(e.x,0,e.z),i.rotation.y=e.facing;const r=new Zt,n=new at(new Ka(.24,.32,.92,20),zi(e.deptColor,.8));n.position.y=.72,n.castShadow=!0,r.add(n);const a=new at(new Vd(.23,24,18),zi(tg[t%tg.length],.9));a.position.y=1.38,a.castShadow=!0,r.add(a);const s=new at(new Vd(.235,20,14,0,Math.PI*2,0,Math.PI/2),zi("#3a2d2a",.95));s.position.y=1.42,r.add(s);const o=new at(new Ka(.2,.2,.3,16),zi("#5b5560",.9));o.position.y=.15,r.add(o),i.add(r);const l=e.availability==="available"?"#73a89a":e.availability==="busy"?"#d8b76a":"#c0bebf",u=new at(new HC(.42,.52,28),new rs({color:l,roughness:.6}));u.rotation.x=-Math.PI/2,u.position.y=.02,i.add(u);const c=Kh(e.name,"#251f21",.38);return c.position.set(0,2,0),i.add(c),i.traverse(h=>{h.userData={kind:"person",id:e.id}}),{group:i,body:r}}function ab(e){const t=new Zt;t.position.set(e.x,0,e.z);const i=rb(e.color);i.userData={kind:"dept",id:e.id},t.add(i);const r=Kh(e.name,"#4d3533",.4);return r.position.set(0,2.5,2.2),r.userData={kind:"dept",id:e.id},t.add(r),t}function sb(){const e=new Zt;return[[-10.2,-7.2],[10.2,-7.2],[-10.2,7.2],[10.2,7.2],[1.6,7.2]].forEach(([i,r])=>{const n=eb();n.position.set(i,0,r),e.add(n)}),e}new N(0,1.2,0);function ob(e){e.traverse(t=>{const i=t;i.geometry&&i.geometry.dispose();const r=i.material;Array.isArray(r)?r.forEach(n=>n.dispose()):r&&r.dispose()})}const Dc=[{x:-6.6,z:-4.6},{x:-1.3,z:-5.4},{x:3.6,z:-5.4},{x:-6.6,z:1.3},{x:-1.3,z:1.5}];function lb({data:e,selection:t,onSelect:i,onOpenBoard:r}){const n=Z.useRef(null),a=Z.useRef(null),s=Z.useRef(i),o=Z.useRef(r);return s.current=i,o.current=r,Z.useEffect(()=>{const l=n.current;if(!l)return;let u;try{u=new T0({antialias:!0,alpha:!1})}catch{l.innerHTML="";return}u.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),u.setSize(l.clientWidth||800,l.clientHeight||460),u.outputColorSpace=St,u.toneMapping=B_,u.toneMappingExposure=1.05,u.shadowMap.enabled=!0,u.shadowMap.type=k_,u.domElement.style.width="100%",u.domElement.style.height="100%",u.domElement.style.display="block",u.domElement.style.borderRadius="18px",l.appendChild(u.domElement);const c=new kC;c.background=new $e("#f4eee8");const h=new di(46,(l.clientWidth||800)/(l.clientHeight||460),.1,200);h.position.set(2.5,11,15);const f=new KC(h,u.domElement);f.target.set(0,1,0),f.enableDamping=!0,f.dampingFactor=.08,f.enablePan=!1,f.minDistance=8,f.maxDistance=26,f.minPolarAngle=.35,f.maxPolarAngle=1.22,f.rotateSpeed=.6,f.zoomSpeed=.7,f.update(),c.add(new jC(16777215,13483954,.95)),c.add(new XC(16777215,.22));const m=new WC(16773855,2.6);m.position.set(-9,16,9),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),m.shadow.camera.left=-16,m.shadow.camera.right=16,m.shadow.camera.top=16,m.shadow.camera.bottom=-16,m.shadow.camera.near=1,m.shadow.camera.far=50,m.shadow.bias=-6e-4,c.add(m);const x=new qm(14478591,18,26,2);x.position.set(-3,5.4,-6.4),c.add(x);const v=new qm(16767408,12,22,2);v.position.set(6,4.6,4),c.add(v),c.add(ZC()),c.add(sb());const g=JC([{label:fi.new,value:e.tasks.filter(I=>I.status==="new").length,color:"#5c76ad"},{label:fi.doing,value:e.tasks.filter(I=>I.status==="doing").length,color:"#73a89a"},{label:fi.review,value:e.tasks.filter(I=>I.status==="review").length,color:"#d8b76a"}]);g.traverse(I=>{I.userData={kind:"board"}}),c.add(g);const d=tb();d.position.set(7.2,0,-2.6),d.traverse(I=>{I.userData&&I.userData.kind||(I.userData={kind:"dept",id:"__review"})}),c.add(d);const p=ib();p.position.set(7.4,0,5.2),p.rotation.y=-Math.PI/2,c.add(p);const _=[];e.depts.slice(0,Dc.length).forEach((I,V)=>{const X=Dc[V],F=ab({id:I.id,name:I.name,color:I.color,x:X.x,z:X.z});c.add(F),[-1.25,1.25].forEach(re=>{const de=QC(!0);de.position.set(X.x+re,0,X.z+.15),de.traverse(ye=>{ye.userData={kind:"dept",id:I.id}}),c.add(de);const xe=I0(I.color);xe.position.set(X.x+re,0,X.z+1.55),xe.traverse(ye=>{ye.userData={kind:"dept",id:I.id}}),c.add(xe)}),e.people.filter(re=>re.deptId===I.id).slice(0,3).forEach((re,de)=>{const xe=[-1.25,1.25,0],ye=[.78,.78,.78],Ue=nb({id:re.id,name:re.name,deptColor:I.color,availability:re.availability,x:X.x+xe[de],z:X.z+ye[de],facing:0},V+de);c.add(Ue.group),_.push({group:Ue.group,phase:de*1.7+V})})}),a.current={scene:c,camera:h,renderer:u,controls:f};const S=new YC,C=new Te;let w=0,L=0,b=0;const E=(I,V)=>{const X=u.domElement.getBoundingClientRect();C.x=(I-X.left)/X.width*2-1,C.y=-((V-X.top)/X.height)*2+1,S.setFromCamera(C,h);const F=S.intersectObjects(c.children,!0);for(const K of F){let re=K.object;for(;re;){const de=re.userData;if(de&&de.kind)return de;re=re.parent}}return null},T=I=>{w=Date.now(),L=I.clientX,b=I.clientY},B=I=>{const V=Math.abs(I.clientX-L)+Math.abs(I.clientY-b);if(Date.now()-w>600||V>8)return;const X=E(I.clientX,I.clientY);if(!X){s.current(null);return}if(X.kind==="board"){o.current();return}X.kind==="person"&&X.id&&s.current({kind:"person",id:X.id}),X.kind==="dept"&&X.id&&s.current({kind:"dept",id:X.id})},Y=I=>{const V=E(I.clientX,I.clientY);u.domElement.style.cursor=V?"pointer":"grab"};u.domElement.addEventListener("pointerdown",T),u.domElement.addEventListener("pointerup",B),u.domElement.addEventListener("pointermove",Y);const ee=()=>{const I=l.clientWidth||800,V=l.clientHeight||460;u.setSize(I,V,!1),h.aspect=I/V,h.updateProjectionMatrix()};let D=null;typeof ResizeObserver<"u"?(D=new ResizeObserver(ee),D.observe(l)):window.addEventListener("resize",ee),ee();let H=0,q=!0;const J=performance.now(),O=()=>{if(!q)return;H=requestAnimationFrame(O);const I=(performance.now()-J)/1e3;_.forEach(V=>{V.group.position.y=Math.sin(I*1.4+V.phase)*.012}),f.update(),u.render(c,h)};return O(),()=>{q=!1,cancelAnimationFrame(H),D==null||D.disconnect(),window.removeEventListener("resize",ee),u.domElement.removeEventListener("pointerdown",T),u.domElement.removeEventListener("pointerup",B),u.domElement.removeEventListener("pointermove",Y),f.dispose(),ob(c),u.dispose(),u.domElement.parentNode===l&&l.removeChild(u.domElement),a.current=null}},[e.depts.length,e.tasks.length,e.people.length]),Z.useEffect(()=>{const l=a.current;if(!(!l||!t)){if(t.kind==="dept"&&t.id!=="__review"){const u=e.depts.findIndex(h=>h.id===t.id),c=Dc[u];c&&l.controls.target.set(c.x*.85,1,c.z*.85)}t.kind==="dept"&&t.id==="__review"&&l.controls.target.set(7.2,1.1,-2.6)}},[t,e.depts]),y.jsx("div",{className:"vo-stage vo-stage--3d",ref:n,"aria-label":"مكتب ثلاثي الأبعاد",role:"img"})}function ub(e){return e.replace(/[()]/g,"").split(/\s+/).filter(Boolean).slice(0,2).map(i=>i[0]).join("")}function cb({person:e,data:t}){const i=t.tasks.filter(r=>r.assigneeId===e.id&&r.status!=="done");return y.jsxs("div",{className:"vo-card",children:[y.jsxs("div",{className:"vo-card-head",children:[y.jsx("span",{className:`vo-avatar vo-avatar--${e.availability} vo-avatar--static`,children:y.jsx("span",{className:"vo-avatar-head",children:ub(e.name)})}),y.jsxs("div",{children:[y.jsx("h3",{className:"vo-card-title",children:e.name}),y.jsx("p",{className:"vo-card-sub",children:e.title})]})]}),y.jsxs("div",{className:"vo-badges",children:[y.jsx("span",{className:`vo-badge${e.demo?" vo-badge--demo":""}`,children:e.demo?"دور تجريبي قابل للحذف":e.role==="owner"?"المالك":"موظف"}),y.jsx("span",{className:"vo-badge vo-badge--quiet",children:R_[e.availability]})]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"المسؤوليات:"})," ",e.duties.join("، ")||"مش محددة"]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"بيسلّم لـ:"})," ",e.deliversTo||"غير محدد"]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"آخر تحديث:"})," ",e.lastUpdate]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"المهام الحالية:"})," ",i.length?i.map(r=>r.title).join("، "):"مفيش"]})]})}const db=[{value:$t(0),label:"اليوم"},{value:$t(1),label:"بكرة"},{value:$t(3),label:"بعد ٣ أيام"},{value:"",label:"بدون موعد"}];function hb({defaultDeptId:e}){var S;const{data:t,addTask:i,ready:r}=Vi(),[n,a]=Z.useState(!1),[s,o]=Z.useState(""),[l,u]=Z.useState(""),[c,h]=Z.useState(""),[f,m]=Z.useState($t(0)),[x,v]=Z.useState(""),[g,d]=Z.useState(""),p=t.people.filter(C=>e?C.deptId===e:!0),_=()=>{var w,L;if(!s.trim()){d("اكتب عنوان المهمة الأول.");return}const C=c||((w=p[0])==null?void 0:w.id)||((L=t.people[0])==null?void 0:L.id)||"";if(!C){d("لازم تضيف شخص واحد على الأقل في الإعدادات قبل إسناد مهمة.");return}i({title:s.trim(),project:l.trim()||"بدون مشروع",assigneeId:C,due:f,status:"new",output:x.trim()||"غير محدد"}),o(""),u(""),v(""),d(""),a(!1)};return n?y.jsxs("div",{className:"vo-form",children:[y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"عنوان المهمة"}),y.jsx("input",{className:"vo-input",value:s,onChange:C=>o(C.target.value),placeholder:"مثال: مراجعة عرض السعر"})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المشروع"}),y.jsx("input",{className:"vo-input",value:l,onChange:C=>u(C.target.value),placeholder:"اسم المشروع أو الخدمة"})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المسؤول عن التسليم"}),y.jsx("select",{className:"vo-input",value:c||((S=p[0])==null?void 0:S.id)||"",onChange:C=>h(C.target.value),children:p.map(C=>y.jsxs("option",{value:C.id,children:[C.name," — ",C.title]},C.id))})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"الموعد"}),y.jsx("select",{className:"vo-input",value:f,onChange:C=>m(C.target.value),children:db.map(C=>y.jsx("option",{value:C.value,children:C.label},C.label))})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المخرج المطلوب"}),y.jsx("input",{className:"vo-input",value:x,onChange:C=>v(C.target.value),placeholder:"إيه اللي لازم يتسلّم بالظبط"})]}),g?y.jsx("p",{className:"vo-error",children:g}):null,y.jsxs("div",{className:"vo-row-actions",children:[y.jsx(Da,{variant:"primary",onClick:_,children:"أضف المهمة"}),y.jsx(Da,{variant:"ghost",onClick:()=>a(!1),children:"إلغاء"})]})]}):y.jsx("div",{className:"vo-row-actions",children:y.jsx(Da,{variant:"primary",disabled:!r,onClick:()=>a(!0),children:"مهمة جديدة"})})}function fb({task:e}){var o;const{data:t,handoff:i}=Vi(),[r,n]=Z.useState(((o=t.people.find(l=>l.id!==e.assigneeId))==null?void 0:o.id)||""),[a,s]=Z.useState(e.output);return y.jsxs("div",{className:"vo-handoff",children:[y.jsx("p",{className:"vo-card-note",children:"سلّم المهمة لقسم تاني: بنسجّل مين سلّم، إيه اللي اتسلّم، ومين عليه الخطوة الجاية."}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"تسلّم لمين"}),y.jsx("select",{className:"vo-input",value:r,onChange:l=>n(l.target.value),children:t.people.map(l=>y.jsxs("option",{value:l.id,children:[l.name," — ",l.title]},l.id))})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"إيه اللي بيتسلّم"}),y.jsx("input",{className:"vo-input",value:a,onChange:l=>s(l.target.value)})]}),y.jsx(Da,{variant:"secondary",compact:!0,disabled:!r,onClick:()=>{i(e.id,r,a)},children:"سجّل التسليم"})]})}function pb({task:e,canMove:t,canManage:i}){const{data:r,moveTask:n,removeTask:a}=Vi(),[s,o]=Z.useState(!1),[l,u]=Z.useState(!1),c=P_(e),h=N_(e);return y.jsxs("article",{className:`vo-task vo-task--${e.status}`,children:[y.jsxs("header",{className:"vo-task-head",children:[y.jsx("h4",{className:"vo-task-title",children:e.title}),e.demo?y.jsx("span",{className:"vo-badge vo-badge--demo",children:"ديمو"}):null]}),y.jsxs("p",{className:"vo-task-meta",children:[e.project," · ",Ro(r,e.assigneeId)]}),y.jsxs("p",{className:`vo-task-due${c?" is-late":""}${h?" is-today":""}`,children:[c?"متأخر · ":h?"اليوم · ":"",jh(e.due)]}),y.jsxs("p",{className:"vo-task-output",children:["المخرج: ",e.output]}),e.handoffs.length?y.jsx("button",{type:"button",className:"vo-link-btn",onClick:()=>u(f=>!f),children:l?"إخفاء سجل التسليم":`سجل التسليم (${e.handoffs.length})`}):null,l?e.handoffs.map(f=>y.jsxs("p",{className:"vo-trail",children:[L_(f.at)," — من ",Ro(r,f.fromId)," إلى"," ",Ro(r,f.toId),": ",f.what,". الخطوة الجاية على"," ",Ro(r,f.nextOwnerId),"."]},f.at)):null,t?y.jsxs("div",{className:"vo-task-actions",children:[e.status==="new"?y.jsx("button",{type:"button",className:"vo-btn",onClick:()=>n(e.id,"doing"),children:"ابدأ التنفيذ"}):null,e.status==="doing"?y.jsx("button",{type:"button",className:"vo-btn",onClick:()=>n(e.id,"review"),children:"أرسل للمراجعة"}):null,e.status==="review"?y.jsxs(y.Fragment,{children:[y.jsx("button",{type:"button",className:"vo-btn vo-btn--ok",onClick:()=>n(e.id,"done"),children:"اكتملت"}),y.jsx("button",{type:"button",className:"vo-btn",onClick:()=>n(e.id,"doing"),children:"إرجاع للتنفيذ"})]}):null,e.status==="done"?y.jsx("button",{type:"button",className:"vo-btn",onClick:()=>n(e.id,"doing"),children:"إعادة فتح"}):null,y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>o(f=>!f),children:"تسليم لقسم"}),i?y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>a(e.id),children:"حذف"}):null]}):null,s?y.jsx(fb,{task:e}):null]})}function mb({tasks:e,canMove:t,canManage:i}){const[r,n]=Z.useState("all"),a=r==="all"?e:e.filter(s=>s.status===r);return y.jsxs("div",{className:"vo-board-wrap",children:[y.jsxs("div",{className:"vo-chips",role:"group","aria-label":"تصفية الحالة",children:[y.jsxs("button",{type:"button",className:`vo-chip${r==="all"?" is-active":""}`,onClick:()=>n("all"),children:["الكل (",e.length,")"]}),Sp.map(s=>y.jsxs("button",{type:"button",className:`vo-chip${r===s?" is-active":""}`,onClick:()=>n(s),children:[fi[s]," (",e.filter(o=>o.status===s).length,")"]},s))]}),y.jsx("div",{className:"vo-columns",children:Sp.map(s=>{const o=a.filter(l=>l.status===s);return y.jsxs("section",{className:"vo-column",children:[y.jsxs("h3",{className:"vo-column-title",children:[fi[s]," ",y.jsx("span",{children:o.length})]}),o.length===0?y.jsx("p",{className:"vo-empty",children:"مفيش مهام هنا."}):null,o.map(l=>y.jsx(pb,{task:l,canMove:t,canManage:i},l.id))]},s)})})]})}function gb({onOpenBoard:e}){const{data:t,viewAs:i,moveTask:r}=Vi(),n=O_(t,i),a=n.filter(P_),s=n.filter(N_),o=n.filter(c=>c.status==="review"),l=i.kind==="owner",u=({title:c,note:h,items:f})=>y.jsxs("section",{className:"vo-today-section",children:[y.jsxs("h3",{className:"vo-section-title",children:[c," ",y.jsx("span",{className:"vo-count",children:f.length})]}),y.jsx("p",{className:"vo-card-note",children:h}),f.length===0?y.jsx("p",{className:"vo-empty",children:"مفيش حاجة هنا."}):null,y.jsx("ul",{className:"vo-rows",children:f.map(m=>{const x=t.people.find(v=>v.id===m.assigneeId);return y.jsxs("li",{className:"vo-row",children:[y.jsxs("div",{children:[y.jsx("p",{className:"vo-row-title",children:m.title}),y.jsxs("p",{className:"vo-row-meta",children:[x?x.name:"غير مسند"," · ",m.project," · ",jh(m.due)]}),y.jsxs("p",{className:"vo-row-meta",children:["المخرج: ",m.output]})]}),l&&m.status==="review"?y.jsx("button",{type:"button",className:"vo-btn vo-btn--ok",onClick:()=>r(m.id,"done"),children:"اعتمدها"}):null]},m.id)})})]});return y.jsxs("div",{className:"vo-page",children:[y.jsxs("div",{className:"vo-stats",children:[y.jsxs("div",{className:"vo-stat vo-stat--late",children:[y.jsx("span",{className:"vo-stat-num",children:a.length}),y.jsx("span",{className:"vo-stat-label",children:"متأخر"})]}),y.jsxs("div",{className:"vo-stat",children:[y.jsx("span",{className:"vo-stat-num",children:s.length}),y.jsx("span",{className:"vo-stat-label",children:"مطلوب اليوم"})]}),y.jsxs("div",{className:"vo-stat vo-stat--review",children:[y.jsx("span",{className:"vo-stat-num",children:o.length}),y.jsx("span",{className:"vo-stat-label",children:"بانتظار قرارك"})]})]}),y.jsx(u,{title:"متأخر",note:"مواعيدها عدّت ولسه مخلصتش.",items:a}),y.jsx(u,{title:"المطلوب اليوم",note:"مهام موعدها النهارده.",items:s}),y.jsx(u,{title:"بانتظار قرار المالك",note:l?"راجعها واعتمدها أو رجّعها للتنفيذ.":"بس المالك اللي بيعتمد المهام.",items:o}),y.jsx("div",{className:"vo-row-actions",children:y.jsx("button",{type:"button",className:"vo-btn",onClick:e,children:"افتح لوحة المهام"})}),y.jsxs("section",{className:"vo-today-section",children:[y.jsx("h3",{className:"vo-section-title",children:"آخر التحديثات"}),y.jsx("ul",{className:"vo-log",children:t.log.slice(0,8).map(c=>y.jsxs("li",{children:[y.jsx("span",{className:"vo-log-time",children:L_(c.at)})," ",c.text]},`${c.at}-${c.text}`))})]})]})}const vb=["available","busy","away"];function _b(){const{data:e,viewAs:t,patchPerson:i}=Vi(),r=t.kind==="owner",n=t.kind==="client"?[]:e.people;return t.kind==="client"?y.jsx("div",{className:"vo-page",children:y.jsx("p",{className:"vo-empty",children:"بوابة العميل بتعرض مشروعك ومخرجاته بس. الفريق مش ظاهر هنا."})}):y.jsxs("div",{className:"vo-page",children:[y.jsx("div",{className:"vo-people",children:n.map(a=>{var o;const s=e.tasks.filter(l=>l.assigneeId===a.id&&l.status!=="done");return y.jsxs("article",{className:"vo-person",children:[y.jsxs("header",{className:"vo-person-head",children:[y.jsx("span",{className:`vo-avatar vo-avatar--${a.availability} vo-avatar--static`,children:y.jsx("span",{className:"vo-avatar-head",children:a.name.split(" ").map(l=>l[0]).slice(0,2).join("")})}),y.jsxs("div",{children:[y.jsx("h3",{className:"vo-person-name",children:a.name}),y.jsx("p",{className:"vo-person-title",children:a.title})]})]}),y.jsxs("div",{className:"vo-badges",children:[y.jsx("span",{className:`vo-badge${a.demo?" vo-badge--demo":""}`,children:a.demo?"شخصية افتراضية — ديمو":Pd[a.role]}),a.role==="ai"?y.jsx("span",{className:"vo-badge vo-badge--quiet",children:"غير مربوط"}):null]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"القسم:"})," ",((o=e.depts.find(l=>l.id===a.deptId))==null?void 0:o.name)||"بدون"]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"المسؤوليات:"})," ",a.duties.join("، ")||"مش محددة"]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"يسلّم لـ:"})," ",a.deliversTo||"غير محدد"]}),y.jsxs("p",{className:"vo-card-note",children:[y.jsx("strong",{children:"مهام مفتوحة:"})," ",s.length,s.length?` — ${s.map(l=>l.title).join("، ")}`:""]}),y.jsxs("div",{className:"vo-avail",children:[y.jsx("span",{className:"vo-avail-label",children:"التوفر"}),vb.map(l=>y.jsx("button",{type:"button",className:`vo-chip${a.availability===l?" is-active":""}`,disabled:!r,onClick:()=>i(a.id,{availability:l}),children:R_[l]},l))]}),r?null:y.jsx("p",{className:"vo-card-note",children:"تعديل التوفر للمالك بس."}),y.jsx("p",{className:"vo-card-note vo-muted",children:"الرسائل غير مربوطة، فمفيش إرسال من هنا."})]},a.id)})}),n.length===0?y.jsx("p",{className:"vo-empty",children:"مفيش أعضاء. أضفهم من الإعدادات."}):null,y.jsxs("p",{className:"vo-card-note",children:["حالة المهام: ",e.tasks.filter(a=>a.status!=="done").length," مهمة مفتوحة ·"," ",e.tasks.filter(a=>a.status==="review").length," بانتظار المراجعة ·"," ",e.tasks.filter(a=>a.status==="done").length," مكتملة."]}),y.jsxs("p",{className:"vo-card-note vo-muted",children:["الحالات دي بتتحدد يدوي من لوحة المهام: ",fi.new,"، ",fi.doing,"،"," ",fi.review,"، ",fi.done,"."]})]})}function xb(){const{data:e,addLead:t,patchLead:i,removeLead:r,viewAs:n}=Vi(),a=n.kind==="owner";return e.company.goals.sales?y.jsxs("div",{className:"vo-page",children:[y.jsx("p",{className:"vo-card-note",children:"سجل بسيط للعملاء المحتملين: المرحلة، آخر تواصل، الإجراء التالي وموعده. البيانات هنا محلية على جهازك."}),y.jsx("div",{className:"vo-leads",children:e.leads.map(s=>y.jsxs("article",{className:"vo-lead",children:[y.jsxs("header",{className:"vo-lead-head",children:[y.jsx("input",{className:"vo-input vo-input--title",value:s.name,disabled:!a,onChange:o=>i(s.id,{name:o.target.value})}),s.demo?y.jsx("span",{className:"vo-badge vo-badge--demo",children:"ديمو"}):null]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المرحلة"}),y.jsx("select",{className:"vo-input",value:s.stage,disabled:!a,onChange:o=>i(s.id,{stage:o.target.value}),children:AE.map(o=>y.jsx("option",{value:o,children:o},o))})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"آخر تواصل"}),y.jsx("input",{type:"date",className:"vo-input",value:s.lastContact,disabled:!a,onChange:o=>i(s.id,{lastContact:o.target.value})})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"الإجراء التالي"}),y.jsx("input",{className:"vo-input",value:s.nextAction,disabled:!a,onChange:o=>i(s.id,{nextAction:o.target.value})})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"موعد الإجراء"}),y.jsx("input",{type:"date",className:"vo-input",value:s.nextAt,disabled:!a,onChange:o=>i(s.id,{nextAt:o.target.value})})]}),y.jsx("p",{className:"vo-card-note vo-muted",children:s.nextAt?`الإجراء الجاي: ${jh(s.nextAt)}`:"مفيش موعد محدد"}),a?y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>r(s.id),children:"حذف"}):null]},s.id))}),e.leads.length===0?y.jsx("p",{className:"vo-empty",children:"مفيش عملاء محتملين مسجّلين."}):null,a?y.jsx("div",{className:"vo-row-actions",children:y.jsx("button",{type:"button",className:"vo-btn",onClick:t,children:"أضف عميل محتمل"})}):null]}):y.jsx("div",{className:"vo-page",children:y.jsx("p",{className:"vo-empty",children:"قسم المبيعات مخفي لأن هدف «إدارة المبيعات» مقفول. شغّله من الإعدادات لو محتاجه."})})}function O0(){const{data:e,viewAs:t,setViewAs:i}=Vi(),r=Array.from(new Set(e.tasks.map(n=>n.project))).filter(Boolean);return y.jsxs("div",{className:"vo-viewas",children:[y.jsx("span",{className:"vo-viewas-label",children:"العرض كـ"}),y.jsx("button",{type:"button",className:`vo-chip${t.kind==="owner"?" is-active":""}`,onClick:()=>i({kind:"owner"}),children:"المالك"}),y.jsx("button",{type:"button",className:`vo-chip${t.kind==="member"?" is-active":""}`,onClick:()=>{var n;return i({kind:"member",personId:((n=e.people[0])==null?void 0:n.id)||""})},children:"عضو فريق"}),t.kind==="member"?y.jsx("select",{className:"vo-input vo-input--inline",value:t.personId,onChange:n=>i({kind:"member",personId:n.target.value}),children:e.people.map(n=>y.jsx("option",{value:n.id,children:n.name},n.id))}):null,y.jsx("button",{type:"button",className:`vo-chip${t.kind==="client"?" is-active":""}`,onClick:()=>i({kind:"client",project:r[0]||"بدون مشروع"}),children:"عميل"}),t.kind==="client"?y.jsx("select",{className:"vo-input vo-input--inline",value:t.project,onChange:n=>i({kind:"client",project:n.target.value}),children:r.map(n=>y.jsx("option",{value:n,children:n},n))}):null]})}function yb(){var L;const{data:e,update:t,ready:i,saveMessage:r,persistenceProof:n,resetDemo:a,clearDemo:s,addPerson:o,patchPerson:l,removePerson:u,viewAs:c}=Vi(),h=c.kind==="owner",[f,m]=Z.useState(!1),[x,v]=Z.useState(!1),[g,d]=Z.useState(""),[p,_]=Z.useState(""),[S,C]=Z.useState({name:"",title:"",deptId:((L=e.depts[0])==null?void 0:L.id)||"",role:"member",duties:"",deliversTo:""});if(!h)return y.jsx("div",{className:"vo-page",children:y.jsx("p",{className:"vo-empty",children:"الإعدادات والصلاحيات للمالك فقط. ارجع لـ«العرض كـ المالك» من الشريط فوق عشان تعدّل."})});const w=D_(e);return y.jsxs("div",{className:"vo-page",children:[y.jsxs("section",{className:"vo-set",children:[y.jsx("h3",{className:"vo-section-title",children:"هوية المقر"}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"اسم الشركة أو المشروع"}),y.jsx("input",{className:"vo-input",value:e.company.name,placeholder:"اكتب اسم شركتك",onChange:b=>t(E=>({...E,company:{...E.company,name:b.target.value}}))})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المجال والخدمات أو المنتجات"}),y.jsx("input",{className:"vo-input",value:e.company.field,placeholder:"مثال: تصميم وتنفيذ مشاريع",onChange:b=>t(E=>({...E,company:{...E.company,field:b.target.value}}))})]}),y.jsxs("div",{className:"vo-field",children:[y.jsx("span",{children:"نوع المستخدمين"}),y.jsx("div",{className:"vo-chips",children:[{value:"solo",label:"أنا وحدي"},{value:"team",label:"فريق"},{value:"clients",label:"فريق وعملاء"}].map(b=>y.jsx("button",{type:"button",className:`vo-chip${e.company.users===b.value?" is-active":""}`,onClick:()=>t(E=>({...E,company:{...E.company,users:b.value}})),children:b.label},b.value))})]}),y.jsxs("div",{className:"vo-field",children:[y.jsx("span",{children:"أهم أهداف المقر"}),y.jsx("div",{className:"vo-chips",children:[{key:"delivery",label:"متابعة التسليم"},{key:"team",label:"تنظيم الفريق"},{key:"sales",label:"إدارة المبيعات"}].map(b=>y.jsx("button",{type:"button",className:`vo-chip${e.company.goals[b.key]?" is-active":""}`,onClick:()=>t(E=>({...E,company:{...E.company,goals:{...E.company.goals,[b.key]:!E.company.goals[b.key]}}})),children:b.label},b.key))}),y.jsx("p",{className:"vo-card-note vo-muted",children:"قسم العملاء المحتملين بيظهر بس لما «إدارة المبيعات» شغال."})]})]}),y.jsxs("section",{className:"vo-set",children:[y.jsx("h3",{className:"vo-section-title",children:"الأقسام"}),e.depts.map(b=>y.jsxs("div",{className:"vo-edit-row",children:[y.jsx("span",{className:"vo-dot",style:{background:b.color}}),y.jsx("input",{className:"vo-input",value:b.name,onChange:E=>t(T=>({...T,depts:T.depts.map(B=>B.id===b.id?{...B,name:E.target.value}:B)}))}),y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>t(E=>({...E,depts:E.depts.filter(T=>T.id!==b.id),people:E.people.map(T=>T.deptId===b.id?{...T,deptId:""}:T)})),children:"حذف"})]},b.id)),y.jsx("div",{className:"vo-row-actions",children:y.jsx("button",{type:"button",className:"vo-btn",onClick:()=>t(b=>({...b,depts:[...b.depts,{id:`d-${Date.now().toString(36)}`,name:"قسم جديد",color:xn[b.depts.length%xn.length],col:b.depts.length%3,row:Math.floor(b.depts.length/3)%2}]})),children:"أضف قسم"})})]}),y.jsxs("section",{className:"vo-set",children:[y.jsx("h3",{className:"vo-section-title",children:"الفريق"}),e.people.map(b=>y.jsxs("div",{className:"vo-person-edit",children:[y.jsxs("div",{className:"vo-edit-row",children:[y.jsx("input",{className:"vo-input",value:b.name,onChange:E=>l(b.id,{name:E.target.value})}),b.demo?y.jsx("span",{className:"vo-badge vo-badge--demo",children:"ديمو"}):null,y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>u(b.id),children:"حذف"})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المسمى"}),y.jsx("input",{className:"vo-input",value:b.title,onChange:E=>l(b.id,{title:E.target.value})})]}),y.jsxs("div",{className:"vo-edit-grid",children:[y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"القسم"}),y.jsxs("select",{className:"vo-input",value:b.deptId,onChange:E=>l(b.id,{deptId:E.target.value}),children:[y.jsx("option",{value:"",children:"بدون قسم"}),e.depts.map(E=>y.jsx("option",{value:E.id,children:E.name},E.id))]})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"النوع"}),y.jsx("select",{className:"vo-input",value:b.role,onChange:E=>l(b.id,{role:E.target.value}),children:["owner","member","virtual","ai"].map(E=>y.jsx("option",{value:E,children:Pd[E]},E))})]})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المسؤوليات (بينهم فاصلة)"}),y.jsx("input",{className:"vo-input",value:b.duties.join("، "),onChange:E=>l(b.id,{duties:E.target.value.split(/[،,]/).map(T=>T.trim()).filter(Boolean)})})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"يسلّم لـ"}),y.jsx("input",{className:"vo-input",value:b.deliversTo,onChange:E=>l(b.id,{deliversTo:E.target.value})})]})]},b.id)),y.jsxs("div",{className:"vo-form",children:[y.jsx("h4",{className:"vo-form-title",children:"أضف عضو"}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"الاسم"}),y.jsx("input",{className:"vo-input",value:S.name,onChange:b=>C({...S,name:b.target.value})})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المسمى"}),y.jsx("input",{className:"vo-input",value:S.title,onChange:b=>C({...S,title:b.target.value})})]}),y.jsxs("div",{className:"vo-edit-grid",children:[y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"القسم"}),y.jsxs("select",{className:"vo-input",value:S.deptId,onChange:b=>C({...S,deptId:b.target.value}),children:[y.jsx("option",{value:"",children:"بدون قسم"}),e.depts.map(b=>y.jsx("option",{value:b.id,children:b.name},b.id))]})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"النوع"}),y.jsx("select",{className:"vo-input",value:S.role,onChange:b=>C({...S,role:b.target.value}),children:["owner","member","virtual","ai"].map(b=>y.jsx("option",{value:b,children:Pd[b]},b))})]})]}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"المسؤوليات"}),y.jsx("input",{className:"vo-input",value:S.duties,onChange:b=>C({...S,duties:b.target.value})})]}),y.jsx(Da,{variant:"primary",disabled:!i||!S.name.trim(),onClick:()=>{var b;o({name:S.name.trim(),title:S.title.trim()||"بدون مسمى",deptId:S.deptId,role:S.role,duties:S.duties.split(/[،,]/).map(E=>E.trim()).filter(Boolean),deliversTo:S.deliversTo,availability:"available"}),C({name:"",title:"",deptId:((b=e.depts[0])==null?void 0:b.id)||"",role:"member",duties:"",deliversTo:""})},children:"أضف للفريق"})]})]}),y.jsxs("section",{className:"vo-set",children:[y.jsx("h3",{className:"vo-section-title",children:"الصلاحيات"}),y.jsxs("ul",{className:"vo-list",children:[y.jsx("li",{children:"المالك: يعدّل الإعدادات، يضيف ويحذف، ويعتمد المهام."}),y.jsx("li",{children:"عضو الفريق: بيشوف مهامه هو بس، ويحرّك حالتها."}),y.jsx("li",{children:"العميل: بيشوف مخرجاته في مشروعه، بدون تعديل."})]}),y.jsx(O0,{}),y.jsx("p",{className:"vo-card-note vo-muted",children:"التبديل ده للمعاينة على نفس الجهاز. الصلاحيات الحقيقية بتتحكم من الحساب، وده لسه مش مربوط."})]}),y.jsxs("section",{className:"vo-set",children:[y.jsx("h3",{className:"vo-section-title",children:"التكاملات"}),y.jsx("ul",{className:"vo-integrations",children:[["التقويم","مواعيد المهام والاجتماعات"],["إدارة المهام","مزامنة مع أدوات خارجية"],["CRM","سجل العملاء المحتملين"],["الملفات","ربط المخرجات بملفات"],["رسائل واتساب","تنبيه الفريق"],["مساعد ذكاء اصطناعي","تنفيذ فعلي للمهام"]].map(([b,E])=>y.jsxs("li",{children:[y.jsxs("div",{children:[y.jsx("p",{className:"vo-row-title",children:b}),y.jsx("p",{className:"vo-row-meta",children:E})]}),y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",disabled:!0,children:"غير متصل"})]},b))}),y.jsx("p",{className:"vo-card-note vo-muted",children:"مفيش تكامل متصل، فالتطبيق مش بيبعت رسائل ولا بينشر محتوى ولا بيغيّر بيانات خارجية."})]}),y.jsxs("section",{className:"vo-set",children:[y.jsx("h3",{className:"vo-section-title",children:"البيانات"}),y.jsxs("p",{className:"vo-card-note",children:["البيانات بتتحفظ على الجهاز ده لو التخزين متاح. فيها ",w," عنصر تجريبي."]}),y.jsx("p",{className:`vo-card-note ${i?"":"vo-warn"}`,children:i?n?"الحفظ متأكد على الجهاز ده: البيانات دي اتحفظت وفضلت بعد إعادة تحميل الصفحة.":"لسه بنتأكد من الحفظ. لو التخزين شغال، بعد أول إعادة تحميل هتلاقي هنا «الحفظ متأكد». لو مظهرش، استخدم النسخة الاحتياطية.":"التخزين مش متاح هنا. التعديلات هتضيع مع إعادة التحميل — استخدم النسخة الاحتياطية تحت."}),r?y.jsx("p",{className:"vo-card-note vo-muted",children:r}):null,y.jsx("div",{className:"vo-row-actions",children:y.jsx("button",{type:"button",className:"vo-btn",onClick:()=>v(b=>!b),children:x?"إخفاء النسخة الاحتياطية":"نسخة احتياطية (JSON)"})}),x?y.jsxs("div",{className:"vo-form",children:[y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"بياناتك الحالية — انسخها واحتفظ بها"}),y.jsx("textarea",{className:"vo-input vo-code",readOnly:!0,rows:6,value:JSON.stringify(e)})]}),y.jsx(TE,{text:JSON.stringify(e),label:"انسخ البيانات"}),y.jsxs("label",{className:"vo-field",children:[y.jsx("span",{children:"استرجاع: الصق نسخة سابقة هنا"}),y.jsx("textarea",{className:"vo-input vo-code",rows:4,value:g,onChange:b=>d(b.target.value),placeholder:'{"version":1,...}'})]}),p?y.jsx("p",{className:"vo-error",children:p}):null,y.jsx(Da,{variant:"secondary",compact:!0,onClick:()=>{try{const b=JSON.parse(g);if(!b||!Array.isArray(b.depts)||!Array.isArray(b.people)||!Array.isArray(b.tasks)){_("الملف مش فيه بيانات المقر المطلوبة.");return}t(()=>b),_(""),d("")}catch{_("النص مش JSON صالح.")}},children:"استرجع البيانات"})]}):null,y.jsxs("div",{className:"vo-row-actions",children:[y.jsx("button",{type:"button",className:"vo-btn",onClick:a,children:"رجّع البيانات التجريبية"}),f?y.jsxs(y.Fragment,{children:[y.jsx("button",{type:"button",className:"vo-btn vo-btn--danger",onClick:()=>{s(),m(!1)},children:"أكد الحذف"}),y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>m(!1),children:"إلغاء"})]}):y.jsx("button",{type:"button",className:"vo-btn vo-btn--ghost",onClick:()=>m(!0),children:"احذف البيانات التجريبية"})]})]})]})}function Sb(){const{data:e}=Vi(),t=Hh(),[i,r]=Z.useState(null),n=Z.useRef(null),[a,s]=Z.useState(!1),[o,l]=Z.useState(null);Z.useEffect(()=>{const h=n.current;if(!h||typeof ResizeObserver>"u")return;const f=()=>s((h.clientWidth||0)<700);f();const m=new ResizeObserver(f);return m.observe(h),()=>m.disconnect()},[]);const u=o||(a?"2d":"3d"),c=h=>l(h);return y.jsxs("div",{className:"vo-page",ref:n,children:[y.jsxs("div",{className:"vo-mode",children:[y.jsx("span",{className:"vo-viewas-label",children:"شكل المقر"}),y.jsx("button",{type:"button",className:`vo-chip${u==="3d"?" is-active":""}`,onClick:()=>c("3d"),children:"مكتب 3D"}),y.jsx("button",{type:"button",className:`vo-chip${u==="2d"?" is-active":""}`,onClick:()=>c("2d"),children:"لوحة 2D"})]}),u==="3d"?y.jsx(lb,{data:e,selection:i,onSelect:r,onOpenBoard:()=>t("/tasks")}):y.jsxs("div",{className:"vo-flat",children:[e.depts.map(h=>{const f=e.people.filter(x=>x.deptId===h.id),m=e.tasks.filter(x=>x.status!=="done"&&f.some(v=>v.id===x.assigneeId)).length;return y.jsxs("section",{className:"vo-flat-dept",children:[y.jsxs("header",{className:"vo-flat-head",children:[y.jsx("span",{className:"vo-dot",style:{background:h.color}}),y.jsx("h3",{children:h.name}),y.jsx("span",{className:"vo-count",children:m})]}),y.jsxs("div",{className:"vo-flat-people",children:[f.map(x=>y.jsx("button",{type:"button",className:`vo-person-chip vo-person-chip--${x.availability}`,onClick:()=>r({kind:"person",id:x.id}),children:x.name},x.id)),f.length===0?y.jsx("span",{className:"vo-empty",children:"مفيش أعضاء"}):null]})]},h.id)}),y.jsxs("section",{className:"vo-flat-dept",children:[y.jsxs("header",{className:"vo-flat-head",children:[y.jsx("span",{className:"vo-dot",style:{background:"#c95f5b"}}),y.jsx("h3",{children:"غرفة الاجتماعات"}),y.jsx("span",{className:"vo-count",children:e.tasks.filter(h=>h.status==="review").length})]}),y.jsx("p",{className:"vo-card-note",children:"المهام اللي بانتظار المراجعة بتظهر هنا."}),y.jsx(wE,{className:"vo-btn",to:"/tasks",children:"لوحة المهام"})]})]}),(i==null?void 0:i.kind)==="person"?(()=>{const h=e.people.find(f=>f.id===i.id);return h?y.jsx(cb,{person:h,data:e}):null})():null]})}function Eb(){const{data:e,viewAs:t}=Vi(),i=O_(e,t),r=t.kind==="owner",n=t.kind!=="client";return y.jsxs("div",{className:"vo-page",children:[y.jsxs("div",{className:"vo-page-head",children:[y.jsxs("p",{className:"vo-card-note",children:[i.length," مهمة ظاهرة لك · ",i.filter(a=>a.status==="review").length," ","بانتظار المراجعة · ",i.filter(a=>a.status==="done").length," مكتملة."]}),r?y.jsx(hb,{}):null]}),t.kind!=="owner"?y.jsx("p",{className:"vo-card-note vo-muted",children:t.kind==="member"?"بتشوف مهامك بس. الإضافة والحذف للمالك.":"بوابة العميل: بتشوف مهام مشروعك بس، بدون تعديل."}):null,y.jsx(mb,{tasks:i,canMove:n,canManage:r})]})}function Mb(){var u,c;const{data:e,viewAs:t,ready:i}=Vi(),r=Hh(),n=e.tasks.filter(h=>h.status==="review").length,a=D_(e),s=e.tasks.filter(h=>h.status!=="done").length,o=Z.useMemo(()=>[{label:"الأقسام",value:`${e.depts.length}`},{label:"الفريق",value:`${e.people.length}`},{label:"مهام مفتوحة",value:`${s}`},{label:"بانتظار المراجعة",value:`${n}`}],[e.depts.length,e.people.length,s,n]),l=(u=e.company.name)!=null&&u.trim()?e.company.name:"مقر شركتك الافتراضي";return y.jsxs(SE,{lang:"ar",dir:"rtl",children:[y.jsx(EE,{title:l,fact:(c=e.company.field)!=null&&c.trim()?e.company.field:`${e.depts.length} أقسام · ${e.people.length} أشخاص`,factKnown:!0,intro:"ادخل المكتب، اضغط على أي شخص أو قسم، وتابع الشغل والمهام من نفس المكان. كل حاجة بتتحفظ على جهازك."}),y.jsx(O0,{}),y.jsxs("nav",{className:"file-nav vo-nav","aria-label":"أقسام التطبيق",children:[y.jsx(Vn,{to:"/",end:!0,children:"المقر"}),y.jsx(Vn,{to:"/today",children:"لوحة اليوم"}),y.jsxs(Vn,{to:"/tasks",children:["المهام",n?` (${n})`:""]}),y.jsx(Vn,{to:"/team",children:"الفريق"}),e.company.goals.sales?y.jsx(Vn,{to:"/leads",children:"العملاء المحتملون"}):null,y.jsx(Vn,{to:"/settings",children:"الإعدادات"})]}),i?null:y.jsxs("div",{className:"vo-demo-bar vo-demo-bar--warn",children:[y.jsx("span",{className:"vo-badge vo-badge--demo",children:"معاينة"}),y.jsx("span",{children:"الحفظ مش مفعّل في المعاينة دي. افتح الرابط الرسمي بعد النشر عشان تعديلاتك تتحفظ."})]}),a>0?y.jsxs("div",{className:"vo-demo-bar",children:[y.jsx("span",{className:"vo-badge vo-badge--demo",children:"بيانات تجريبية"}),y.jsxs("span",{children:["فيه ",a," عنصر تجريبي (أشخاص ومهام وعملاء). عدّلهم أو احذفهم من الإعدادات."]}),y.jsx("button",{type:"button",className:"vo-link-btn",onClick:()=>r("/settings"),children:"افتح الإعدادات"})]}):null,y.jsxs(aE,{children:[y.jsx(gn,{path:"/",element:y.jsx(Sb,{})}),y.jsx(gn,{path:"/today",element:y.jsx(gb,{onOpenBoard:()=>r("/tasks")})}),y.jsx(gn,{path:"/tasks",element:y.jsx(Eb,{})}),y.jsx(gn,{path:"/team",element:y.jsx(_b,{})}),y.jsx(gn,{path:"/leads",element:y.jsx(xb,{})}),y.jsx(gn,{path:"/settings",element:y.jsx(yb,{})})]}),y.jsx("div",{className:"vo-facts",children:o.map(h=>y.jsxs("div",{className:"vo-fact",children:[y.jsx("span",{className:"vo-fact-value",children:h.value}),y.jsx("span",{className:"vo-fact-label",children:h.label})]},h.label))}),y.jsxs(ME,{children:["الحفظ على هذا الجهاز فقط، مفيش مزامنة بين الأجهزة، ومفيش تكاملات متصلة. الحالات:"," ",fi.new,"، ",fi.doing,"، ",fi.review,"، ",fi.done,"."]})]})}function wb(){return y.jsx(PE,{children:y.jsx(Mb,{})})}p_(document.getElementById("root")).render(y.jsx(yE,{children:y.jsx(wb,{})}));
