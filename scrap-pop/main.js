/*! SCRAP POP (c) 2026 Ivan Koniashov. All rights reserved. Includes Three.js (MIT). */
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const me=1003,vi=1006,xa=1009,lo=1016,i=`srgb`,a=`srgb-linear`,o=`linear`,s=`srgb`,c=35048;function l(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}const u={};function d(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function f(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function p(...e){let t=`THREE.`+(e=f(e)).shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function m(...e){let t=`THREE.`+(e=f(e)).shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function h(...e){let t=e.join(` `);t in u||(u[t]=!0,p(...e))}const g={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var _=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};const v=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);let y=1234567;const b=Math.PI/180,x=180/Math.PI;function S(){let e=0xffffffff*Math.random()|0,t=0xffffffff*Math.random()|0,n=0xffffffff*Math.random()|0,r=0xffffffff*Math.random()|0;return(v[255&e]+v[e>>8&255]+v[e>>16&255]+v[e>>24&255]+`-`+v[255&t]+v[t>>8&255]+`-`+v[t>>16&15|64]+v[t>>24&255]+`-`+v[63&n|128]+v[n>>8&255]+`-`+v[n>>16&255]+v[n>>24&255]+v[255&r]+v[r>>8&255]+v[r>>16&255]+v[r>>24&255]).toLowerCase()}function C(e,t,n){return Math.max(t,Math.min(n,e))}function w(e,t){return(e%t+t)%t}function T(e,t,n){return(1-n)*e+n*t}function E(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function D(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function O(e,t){if(t.constructor===Float32Array)return e;let n=D(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function k(e,t){if(t.constructor===Float32Array)return e;let n=D(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}const A={DEG2RAD:b,RAD2DEG:x,generateUUID:S,clamp:C,euclideanModulo:w,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:T,damp:function(e,t,n,r){return T(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(w(e,2*t)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(6*e-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(y=e);let t=y+=0x6d2b79f5;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*b},radToDeg:function(e){return e*x},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:E,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),m=a((r-t)/2),h=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*h,c*m,s*l);break;case`YXY`:e.set(c*m,s*u,c*h,s*l);break;case`ZYZ`:e.set(c*h,c*m,s*u,s*l);break;default:p(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:k,denormalize:O};var j=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(C(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},M=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,s=s*t+d*(o=Math.sin(o*n)/r),c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),m=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*m,this._y=c*f*u-d*l*m,this._z=c*l*m+d*f*u,this._w=c*l*u-d*f*m;break;case`YXZ`:this._x=d*l*u+c*f*m,this._y=c*f*u-d*l*m,this._z=c*l*m-d*f*u,this._w=c*l*u+d*f*m;break;case`ZXY`:this._x=d*l*u-c*f*m,this._y=c*f*u+d*l*m,this._z=c*l*m+d*f*u,this._w=c*l*u-d*f*m;break;case`ZYX`:this._x=d*l*u-c*f*m,this._y=c*f*u+d*l*m,this._z=c*l*m-d*f*u,this._w=c*l*u+d*f*m;break;case`YZX`:this._x=d*l*u+c*f*m,this._y=c*f*u+d*l*m,this._z=c*l*m-d*f*u,this._w=c*l*u-d*f*m;break;case`XZY`:this._x=d*l*u-c*f*m,this._y=c*f*u-d*l*m,this._z=c*l*m+d*f*u,this._w=c*l*u+d*f*m;break;default:p(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return!0===t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(C(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this.z=C(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this.z=C(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return P.copy(this).projectOnVector(e),this.sub(P)}reflect(e){return this.sub(P.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(C(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const P=new N,F=new M;var I=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return h(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ee.makeScale(e,t)),this}rotate(e){return h(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ee.makeRotation(-e)),this}translate(e,t){return h(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ee.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};const ee=new I,te=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),R=function(){let e={enabled:!0,workingColorSpace:`srgb-linear`,spaces:{},convert:function(e,t,n){return!1!==this.enabled&&t!==n&&t&&n&&(this.spaces[t].transfer===`srgb`&&(e.r=ne(e.r),e.g=ne(e.g),e.b=ne(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=re(e.r),e.g=re(e.g),e.b=re(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?`linear`:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[a]:{primaries:t,whitePoint:r,transfer:`linear`,toXYZ:te,fromXYZ:L,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:`srgb`},outputColorSpaceConfig:{drawingBufferColorSpace:`srgb`}},[i]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:te,fromXYZ:L,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:`srgb`}}}),e}();function ne(e){return e<.04045?.0773993808*e:(.9478672986*e+.0521327014)**2.4}function re(e){return e<.0031308?12.92*e:1.055*e**.41666-.055}let z;var B=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{z===void 0&&(z=l(`canvas`)),z.width=e.width,z.height=e.height;let t=z.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=z}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=l(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=255*ne(i[e]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(255*ne(t[e]/255)):t[e]=ne(t[e]);return{data:t,width:e.width,height:e.height}}return p(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let ie=0;var ae=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ie++}),this.uuid=S(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){!0===e&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(oe(r[t].image)):e.push(oe(r[t]))}else e=oe(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?B.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(p(`Texture: Unable to serialize Texture.`),{})}let se=0;const ce=new N;var le=class e extends _{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=1001,i=1001,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:se++}),this.uuid=S(),this.name=``,this.source=new ae(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ce).x}get height(){return this.source.getSize(ce).y}get depth(){return this.source.getSize(ce).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){p(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?p(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){!0===e&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){!0===e&&this.pmremVersion++}};le.DEFAULT_IMAGE=null,le.DEFAULT_MAPPING=300,le.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this.z=C(this.z,e.z,t.z),this.w=C(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this.z=C(this.z,e,t),this.w=C(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},de=class extends _{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ue(0,0,e,t),this.scissorTest=!1,this.viewport=new ue(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new le({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,!0!==this.textures[r].isData3DTexture&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ae(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fe=class extends de{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pe=class extends le{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends le{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/he.setFromMatrixColumn(e,0).length(),i=1/he.setFromMatrixColumn(e,1).length(),a=1/he.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_e,e,ve)}lookAt(e,t,n){let r=this.elements;return xe.subVectors(e,t),xe.lengthSq()===0&&(xe.z=1),xe.normalize(),ye.crossVectors(n,xe),ye.lengthSq()===0&&(Math.abs(n.z)===1?xe.x+=1e-4:xe.z+=1e-4,xe.normalize(),ye.crossVectors(n,xe)),ye.normalize(),be.crossVectors(xe,ye),r[0]=ye.x,r[4]=be.x,r[8]=xe.x,r[1]=ye.y,r[5]=be.y,r[9]=xe.y,r[2]=ye.z,r[6]=be.z,r[10]=xe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=he.set(r[0],r[1],r[2]).length(),o=he.set(r[4],r[5],r[6]).length(),s=he.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ge.copy(this);let c=1/a,l=1/o,u=1/s;return ge.elements[0]*=c,ge.elements[1]*=c,ge.elements[2]*=c,ge.elements[4]*=l,ge.elements[5]*=l,ge.elements[6]*=l,ge.elements[8]*=u,ge.elements[9]*=u,ge.elements[10]*=u,t.setFromRotationMatrix(ge),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else{if(o!==2001)throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);p=-a/(a-i),m=-a*i/(a-i)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else{if(o!==2001)throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);p=-1/(a-i),m=-i/(a-i)}return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};const he=new N,ge=new V,_e=new N(0,0,0),ve=new N(1,1,1),ye=new N,be=new N,xe=new N,Se=new V,Ce=new M;var we=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(C(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-C(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(C(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-C(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(C(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-C(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:p(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,!0===n&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Se.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Se,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ce.setFromEuler(this),this.setFromQuaternion(Ce,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};we.DEFAULT_ORDER=`XYZ`;var Te=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let Ee=0;const et=new N,tt=new M,H=new V,nt=new N,U=new N,rt=new N,it=new M,at=new N(1,0,0),ot=new N(0,1,0),W=new N(0,0,1),st={type:`added`},ct={type:`removed`},lt={type:`childadded`,child:null},ut={type:`childremoved`,child:null};var dt=class e extends _{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ee++}),this.uuid=S(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new N,n=new we,r=new M,i=new N(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new I}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Te,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tt.setFromAxisAngle(e,t),this.quaternion.multiply(tt),this}rotateOnWorldAxis(e,t){return tt.setFromAxisAngle(e,t),this.quaternion.premultiply(tt),this}rotateX(e){return this.rotateOnAxis(at,e)}rotateY(e){return this.rotateOnAxis(ot,e)}rotateZ(e){return this.rotateOnAxis(W,e)}translateOnAxis(e,t){return et.copy(e).applyQuaternion(this.quaternion),this.position.add(et.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(at,e)}translateY(e){return this.translateOnAxis(ot,e)}translateZ(e){return this.translateOnAxis(W,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(H.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nt.copy(e):nt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),U.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?H.lookAt(U,nt,this.up):H.lookAt(nt,U,this.up),this.quaternion.setFromRotationMatrix(H),r&&(H.extractRotation(r.matrixWorld),tt.setFromRotationMatrix(H),this.quaternion.premultiply(tt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?m(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(st),lt.child=e,this.dispatchEvent(lt),lt.child=null):m(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ct),ut.child=e,this.dispatchEvent(ut),ut.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),H.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),H.multiply(e.parent.matrixWorld)),e.applyMatrix4(H),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(st),lt.child=e,this.dispatchEvent(lt),lt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(U,e,rt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(U,it,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(!1===this.visible)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(!0===e&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),!0===t){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),!0===t)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};dt.DEFAULT_UP=new N(0,1,0),dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var G=class extends dt{constructor(){super(),this.isGroup=!0,this.type=`Group`}};const ft={type:`move`};var pt=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ft)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};const mt={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ht={h:0,s:0,l:0},gt={h:0,s:0,l:0};function _t(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+6*(t-e)*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=`srgb`){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,R.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=R.workingColorSpace){return this.r=e,this.g=t,this.b=n,R.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=R.workingColorSpace){if(e=w(e,1),t=C(t,0,1),n=C(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_t(i,r,e+1/3),this.g=_t(i,r,e),this.b=_t(i,r,e-1/3)}return R.colorSpaceToWorking(this,r),this}setStyle(e,t=`srgb`){function n(t){t!==void 0&&parseFloat(t)<1&&p(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:p(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);p(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=`srgb`){let n=mt[e.toLowerCase()];return n===void 0?p(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ne(e.r),this.g=ne(e.g),this.b=ne(e.b),this}copyLinearToSRGB(e){return this.r=re(e.r),this.g=re(e.g),this.b=re(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=`srgb`){return R.workingToColorSpace(vt.copy(this),e),65536*Math.round(C(255*vt.r,0,255))+256*Math.round(C(255*vt.g,0,255))+Math.round(C(255*vt.b,0,255))}getHexString(e=`srgb`){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=R.workingColorSpace){R.workingToColorSpace(vt.copy(this),t);let n=vt.r,r=vt.g,i=vt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=R.workingColorSpace){return R.workingToColorSpace(vt.copy(this),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=`srgb`){R.workingToColorSpace(vt.copy(this),e);let t=vt.r,n=vt.g,r=vt.b;return e===`srgb`?`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ht),this.setHSL(ht.h+e,ht.s+t,ht.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ht),e.getHSL(gt);let n=T(ht.h,gt.h,t),r=T(ht.s,gt.s,t),i=T(ht.l,gt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const vt=new K;K.NAMES=mt;var q=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yt=class extends dt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new we,this.environmentIntensity=1,this.environmentRotation=new we,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};const bt=new N,xt=new N,St=new N,Ct=new N,wt=new N,Tt=new N,Et=new N,en=new N,tn=new N,nn=new N,rn=new ue,an=new ue,on=new ue;var sn=class e{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bt.subVectors(e,t),r.cross(bt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bt.subVectors(r,t),xt.subVectors(n,t),St.subVectors(e,t);let a=bt.dot(bt),o=bt.dot(xt),s=bt.dot(St),c=xt.dot(xt),l=xt.dot(St),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ct)!==null&&Ct.x>=0&&Ct.y>=0&&Ct.x+Ct.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ct)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ct.x),s.addScaledVector(a,Ct.y),s.addScaledVector(o,Ct.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rn.setScalar(0),an.setScalar(0),on.setScalar(0),rn.fromBufferAttribute(e,t),an.fromBufferAttribute(e,n),on.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rn,i.x),a.addScaledVector(an,i.y),a.addScaledVector(on,i.z),a}static isFrontFacing(e,t,n,r){return bt.subVectors(n,t),xt.subVectors(e,t),bt.cross(xt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bt.subVectors(this.c,this.b),xt.subVectors(this.a,this.b),.5*bt.cross(xt).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wt.subVectors(r,n),Tt.subVectors(i,n),en.subVectors(e,n);let s=wt.dot(en),c=Tt.dot(en);if(s<=0&&c<=0)return t.copy(n);tn.subVectors(e,r);let l=wt.dot(tn),u=Tt.dot(tn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wt,a);nn.subVectors(e,i);let f=wt.dot(nn),p=Tt.dot(nn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Et.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Et,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wt,a).addScaledVector(Tt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(!0===t&&r!==void 0&&!0!==e.isInstancedMesh&&!0!==e.isBatchedMesh)for(let t=0,n=r.count;t<n;t++)!0===e.isMesh?e.getVertexPosition(t,un):un.fromBufferAttribute(r,t),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),dn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),dn.copy(e.boundingBox)),dn.applyMatrix4(e.matrixWorld),this.union(dn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vn),yn.subVectors(this.max,vn),fn.subVectors(e.a,vn),pn.subVectors(e.b,vn),mn.subVectors(e.c,vn),hn.subVectors(pn,fn),gn.subVectors(mn,pn),_n.subVectors(fn,mn);let t=[0,-hn.z,hn.y,0,-gn.z,gn.y,0,-_n.z,_n.y,hn.z,0,-hn.x,gn.z,0,-gn.x,_n.z,0,-_n.x,-hn.y,hn.x,0,-gn.y,gn.x,0,-_n.y,_n.x,0];return!!Sn(t,fn,pn,mn,yn)&&(t=[1,0,0,0,1,0,0,0,1],!!Sn(t,fn,pn,mn,yn)&&(bn.crossVectors(hn,gn),t=[bn.x,bn.y,bn.z],Sn(t,fn,pn,mn,yn)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(un).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};const ln=[new N,new N,new N,new N,new N,new N,new N,new N],un=new N,dn=new cn,fn=new N,pn=new N,mn=new N,hn=new N,gn=new N,_n=new N,vn=new N,yn=new N,bn=new N,xn=new N;function Sn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xn.fromArray(e,a);let o=i.x*Math.abs(xn.x)+i.y*Math.abs(xn.y)+i.z*Math.abs(xn.z),s=t.dot(xn),c=n.dot(xn),l=r.dot(xn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}{let e=/* @__PURE__ */ new ArrayBuffer(4);new Float32Array(e),new Uint32Array(e);let t=/* @__PURE__ */ new Uint32Array(512),n=/* @__PURE__ */ new Uint32Array(512);for(let e=0;e<256;++e){let r=e-127;r<-27?(t[e]=0,t[256|e]=32768,n[e]=24,n[256|e]=24):r<-14?(t[e]=1024>>-r-14,t[256|e]=1024>>-r-14|32768,n[e]=-r-1,n[256|e]=-r-1):r<=15?(t[e]=r+15<<10,t[256|e]=r+15<<10|32768,n[e]=13,n[256|e]=13):r<128?(t[e]=31744,t[256|e]=64512,n[e]=24,n[256|e]=24):(t[e]=31744,t[256|e]=64512,n[e]=13,n[256|e]=13)}let r=/* @__PURE__ */ new Uint32Array(2048),i=/* @__PURE__ */ new Uint32Array(64),a=/* @__PURE__ */ new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(8388608&t);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,r[e]=t|n}for(let e=1024;e<2048;++e)r[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)i[e]=e<<23;i[31]=0x47800000,i[32]=0x80000000;for(let e=33;e<63;++e)i[e]=0x80000000+(e-32<<23);i[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(a[e]=1024)}const Cn=new N,wn=new j;let Tn=0;var En=class extends _{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e===void 0?void 0:D(e)}onUploadCallback(){}set needsUpdate(e){!0===e&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXY(t,wn.x,wn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?O(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?k(e,this.array):Math.round(e*t)}},er=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tr=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nr=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}};const rr=new cn,ir=new N,ar=new N;var or=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=.5*(e-this.radius);this.center.addScaledVector(ir,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):!0===this.center.equals(e.center)?this.radius=Math.max(this.radius,e.radius):(ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ar)),this.expandByPoint(ir.copy(e.center).sub(ar)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let sr=0;const cr=new V,lr=new dt,ur=new N,dr=new cn,fr=new cn,pr=new N;var mr=class e extends _{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=S(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?tr:er)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cr.makeRotationFromQuaternion(e),this.applyMatrix4(cr),this}rotateX(e){return cr.makeRotationX(e),this.applyMatrix4(cr),this}rotateY(e){return cr.makeRotationY(e),this.applyMatrix4(cr),this}rotateZ(e){return cr.makeRotationZ(e),this.applyMatrix4(cr),this}translate(e,t,n){return cr.makeTranslation(e,t,n),this.applyMatrix4(cr),this}scale(e,t,n){return cr.makeScale(e,t,n),this.applyMatrix4(cr),this}lookAt(e){return lr.lookAt(e),lr.updateMatrix(),this.applyMatrix4(lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&p(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return m(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,dr.min),this.boundingBox.expandByPoint(pr),pr.addVectors(this.boundingBox.max,dr.max),this.boundingBox.expandByPoint(pr)):(this.boundingBox.expandByPoint(dr.min),this.boundingBox.expandByPoint(dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&m(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return m(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),void this.boundingSphere.set(new N,1/0);if(e){let n=this.boundingSphere.center;if(dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(pr.addVectors(dr.min,fr.min),dr.expandByPoint(pr),pr.addVectors(dr.max,fr.max),dr.expandByPoint(pr)):(dr.expandByPoint(fr.min),dr.expandByPoint(fr.max))}dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pr.fromBufferAttribute(a,t),o&&(ur.fromBufferAttribute(e,t),pr.add(ur)),r=Math.max(r,n.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&m(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void m(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);a!==void 0&&a.count===n.count||(a=new En(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new N,s[e]=new N;let l=new N,u=new N,d=new N,f=new j,p=new j,h=new j,g=new N,_=new N;function v(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),h.sub(f);let a=1/(p.x*h.y-h.x*p.y);isFinite(a)&&(g.copy(u).multiplyScalar(h.y).addScaledVector(d,-p.y).multiplyScalar(a),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(_),s[t].add(_),s[r].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)v(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new N,x=new N,S=new N,C=new N;function w(e){S.fromBufferAttribute(r,e),C.copy(S);let t=o[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(s[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new En(new Float32Array(3*t.count),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new N,i=new N,a=new N,o=new N,s=new N,c=new N,l=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pr.fromBufferAttribute(e,t),pr.normalize(),e.setXYZ(t,pr.x,pr.y,pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new En(a,r,i)}if(this.index===null)return p(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&!0===this._transformed?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&!0!==this._transformed){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=S()}onUploadCallback(){}set needsUpdate(e){!0===e&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=S()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}const _r=new N;var vr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:D(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix4(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyNormalMatrix(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.transformDirection(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){d(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){d(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?O(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?k(e,this.data.array):Math.round(e*t)}};const yr=new N,br=new N,xr=new I;var Sr=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yr.subVectors(n,t).cross(br.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return!0===n&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xr.getNormalMatrix(e),r=this.coplanarPoint(yr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let Cr,wr=0;var Tr=class extends _{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=S(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){p(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?p(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Sr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;!1===Array.isArray(t)&&(t=[t,t]),this.normalScale=new j().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new j().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){!0===e&&this.version++}},Er=class extends Tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};const ei=new N,ti=new N,ni=new N,ri=new j,ii=new j,ai=new V,oi=new N,si=new N,ci=new N,li=new j,ui=new j,di=new j;var fi=class extends dt{constructor(e=new Er){if(super(),this.isSprite=!0,this.type=`Sprite`,Cr===void 0){Cr=new mr;let e=new hr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute(`position`,new vr(e,3,0,!1)),Cr.setAttribute(`uv`,new vr(e,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new j(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&m(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ti.setFromMatrixScale(this.matrixWorld),ai.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&ti.multiplyScalar(-ni.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;pi(oi.set(-.5,-.5,0),ni,a,ti,r,i),pi(si.set(.5,-.5,0),ni,a,ti,r,i),pi(ci.set(.5,.5,0),ni,a,ti,r,i),li.set(0,0),ui.set(1,0),di.set(1,1);let o=e.ray.intersectTriangle(oi,si,ci,!1,ei);if(o===null&&(pi(si.set(-.5,.5,0),ni,a,ti,r,i),ui.set(0,1),(o=e.ray.intersectTriangle(oi,ci,si,!1,ei))===null))return;let s=e.ray.origin.distanceTo(ei);s<e.near||s>e.far||t.push({distance:s,point:ei.clone(),uv:sn.getInterpolation(ei,oi,si,ci,li,ui,di,new j),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function pi(e,t,n,r,i,a){ri.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ii.copy(ri):(ii.x=a*ri.x-i*ri.y,ii.y=i*ri.x+a*ri.y),e.copy(t),e.x+=ii.x,e.y+=ii.y,e.applyMatrix4(ai)}new N,new N;const mi=new N,hi=new N,gi=new N,_i=new N;var t=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hi.copy(e).add(t).multiplyScalar(.5),gi.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(hi);let i=.5*e.distanceTo(t),a=-this.direction.dot(gi),o=_i.dot(this.direction),s=-_i.dot(gi),c=_i.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hi).addScaledVector(gi,d),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),r=mi.dot(mi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r?null:((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r?null:((o>n||n!=n)&&(n=o),(s<r||r!=r)&&(r=s),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=T-P*D,ee=E-F*D,te=O-P*A,L=k-F*A,R=j-P*N,ne=M-F*N,re=R*L-ne*te,z=I*ne-ee*R,B=te*ee-L*I;if(r){if(re<0||z<0||B<0)return null}else if((re<0||z<0||B<0)&&(re>0||z>0||B>0))return null;let ie=re+z+B;if(ie===0)return null;let ae=1/w*(re*D+z*A+B*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new we,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};const bi=new V,xi=new t,Si=new or,Ci=new N,wi=new N,Ti=new N,Ei=new N,ea=new N,ta=new N,na=new N,ra=new N;var J=class extends dt{constructor(e=new mr,t=new yi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ta.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ea.fromBufferAttribute(s,e),a?ta.addScaledVector(ea,r):ta.addScaledVector(ea.sub(t),r))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Si.copy(n.boundingSphere),Si.applyMatrix4(i),xi.copy(e.ray).recast(e.near),!1===Si.containsPoint(xi.origin)&&(xi.intersectSphere(Si,Ci)===null||xi.origin.distanceToSquared(Ci)>(e.far-e.near)**2))return;bi.copy(i).invert(),xi.copy(e.ray).applyMatrix4(bi),n.boundingBox!==null&&!1===xi.intersectsBox(n.boundingBox)||this._computeIntersections(e,t,xi)}}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex];for(let i=Math.max(s.start,f.start),a=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));i<a;i+=3)(r=ia(this,p,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);i<s;i+=3)(r=ia(this,a,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)))&&(r.faceIndex=Math.floor(i/3),t.push(r))}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex];for(let i=Math.max(o.start,f.start),a=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));i<a;i+=3)(r=ia(this,p,e,n,c,l,u,i,i+1,i+2))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);i<o;i+=3)(r=ia(this,a,e,n,c,l,u,i,i+1,i+2))&&(r.faceIndex=Math.floor(i/3),t.push(r))}}};function ia(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,wi),e.getVertexPosition(c,Ti),e.getVertexPosition(l,Ei);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ra.copy(s),ra.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ra);return c<n.near||c>n.far?null:{distance:c,point:ra.clone(),object:e}}(e,t,n,r,wi,Ti,Ei,na);if(u){let e=new N;sn.getBarycoord(na,wi,Ti,Ei,e),i&&(u.uv=sn.getInterpolatedAttribute(i,s,c,l,e,new j)),a&&(u.uv1=sn.getInterpolatedAttribute(a,s,c,l,e,new j)),o&&(u.normal=sn.getInterpolatedAttribute(o,s,c,l,e,new N),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new N,materialIndex:0};sn.getNormal(wi,Ti,Ei,t.normal),u.face=t,u.barycoord=e}return u}new ue,new ue,new ue,new ue,new V,new N,new or,new V,new t;var aa=class extends le{constructor(e=null,t=1,n=1,r,i,a,o,s,c=1003,l=1003,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};new V,new V;var oa=class extends En{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};const sa=new V,ca=new V,la=[],ua=new cn,da=new V,fa=new J,pa=new or;var ma=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,da)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),ua.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(ua)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),pa.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),!1!==e.ray.intersectsSphere(pa)))for(let i=0;i<r;i++){this.getMatrixAt(i,sa),ca.multiplyMatrices(n,sa),fa.matrixWorld=ca,fa.raycast(e,la);for(let e=0,n=la.length;e<n;e++){let n=la[e];n.instanceId=i,n.object=this,t.push(n)}la.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(r*this.count),r,this.count,1028,1015));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};const ha=new or,ga=new j(.5,.5),_a=new N;var va=class{constructor(e=new Sr,t=new Sr,n=new Sr,r=new Sr,i=new Sr,a=new Sr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else{if(t!==2001)throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);r[5].setComponents(s,d,h,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ha.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ha.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ha)}intersectsSprite(e){ha.center.set(0,0,0);let t=ga.distanceTo(e.center);return ha.radius=.7071067811865476+t,ha.applyMatrix4(e.matrixWorld),this.intersectsSphere(ha)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_a.x=r.normal.x>0?e.max.x:e.min.x,_a.y=r.normal.y>0?e.max.y:e.min.y,_a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};const ya=new V;var ba=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ya.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new va),n[e].setFromProjectionMatrix(ya,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new va),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},n=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}};new V,new K(1,1,1),new va,new ba,new cn,new or,new N,new N,new N,new N,new n,new J,new N,new N,new V,new t,new or,new N,new N,new N,new N,new V,new t,new or,new N;var Sa=class extends le{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends le{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends le{constructor(e,t,n=1014,r,i,a,o=1003,s=1003,c,l=1026,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ae(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends wa{constructor(e,t=1014,n=301,r,i,a=1003,o=1003,s,c=1026){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends le{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Y=class e extends mr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new N;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nr(c,3)),this.setAttribute(`normal`,new nr(l,3)),this.setAttribute(`uv`,new nr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},eo=class e extends mr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=2*n+i,m=r+1,h=new N,g=new N;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=r*t-l,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new nr(o,3)),this.setAttribute(`normal`,new nr(s,3)),this.setAttribute(`uv`,new nr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},to=class e extends mr{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new N,l=new j;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new nr(a,3)),this.setAttribute(`normal`,new nr(o,3)),this.setAttribute(`uv`,new nr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},X=class e extends mr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=2*Math.PI){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;function _(n){let i=p,a=new j,m=new N,_=0,v=!0===n?e:t,y=!0===n?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=.5*n+.5,a.y=.5*i*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;!0===n?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,!0===n?1:2),g+=_}(function(){let a=new N,_=new N,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),!1===a&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new nr(u,3)),this.setAttribute(`normal`,new nr(d,3)),this.setAttribute(`uv`,new nr(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},no=class e extends X{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ro=class e extends mr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)a[r][e]=e===0&&r===i?o:o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=3*t;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}(function(e){let n=new N,r=new N,i=new N;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new N;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new N;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new N,t=new N,n=new N,r=new N,o=new j,s=new j,c=new j;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new nr(i,3)),this.setAttribute(`normal`,new nr(i.slice(),3)),this.setAttribute(`uv`,new nr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},io=class e extends ro{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};const ao=new N,oo=new N,so=new N,co=new sn;var r=class extends mr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(b*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=/* @__PURE__ */ new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=co;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),co.getNormal(so),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=co[s[e]],d=co[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(so.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:so.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;ao.fromBufferAttribute(i,t),oo.fromBufferAttribute(i,n),u.push(ao.x,ao.y,ao.z),u.push(oo.x,oo.y,oo.z)}this.setAttribute(`position`,new nr(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},uo=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){p(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o,s=0,c=i-1;for(;s<=c;)if(r=Math.floor(s+(c-s)/2),(o=n[r]-a)<0)s=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(i-1);let l=n[r];return(r+(a-l)/(n[r+1]-l))/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new j:new N);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,r=[],i=[],a=[],o=new N,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new N)}i[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(C(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(!0===t){let t=Math.acos(C(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fo=class extends uo{constructor(e=0,t=0,n=1,r=1,i=0,a=2*Math.PI,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new j){let n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),!0!==this.aClockwise||i||(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},po=class extends fo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function mo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i;return e+t*i+n*a+a*i*r}}}const ho=new N,go=new N,_o=new mo,vo=new mo,yo=new mo;var bo=class extends uo{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new N){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a,o,s=Math.floor(i),c=i-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:c===0&&s===r-1&&(s=r-2,c=1),this.closed||s>0?a=n[(s-1)%r]:(go.subVectors(n[0],n[1]).add(n[0]),a=go);let l=n[s%r],u=n[(s+1)%r];if(this.closed||s+2<r?o=n[(s+2)%r]:(ho.subVectors(n[r-1],n[r-2]).add(n[r-1]),o=ho),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=a.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(o)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_o.initNonuniformCatmullRom(a.x,l.x,u.x,o.x,t,n,r),vo.initNonuniformCatmullRom(a.y,l.y,u.y,o.y,t,n,r),yo.initNonuniformCatmullRom(a.z,l.z,u.z,o.z,t,n,r)}else this.curveType===`catmullrom`&&(_o.initCatmullRom(a.x,l.x,u.x,o.x,this.tension),vo.initCatmullRom(a.y,l.y,u.y,o.y,this.tension),yo.initCatmullRom(a.z,l.z,u.z,o.z,this.tension));return t.set(_o.calc(c),vo.calc(c),yo.calc(c)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new N().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xo(e,t,n,r,i){let a=.5*(r-t),o=.5*(i-n),s=e*e;return(2*n-2*r+a+o)*(e*s)+(-3*n+3*r-2*a-o)*s+a*e+n}function So(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Co(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var wo=class extends uo{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Co(e,n.x,r.x,i.x,a.x),Co(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends uo{constructor(e=new N,t=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new N){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Co(e,n.x,r.x,i.x,a.x),Co(e,n.y,r.y,i.y,a.y),Co(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends uo{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new j){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},es=class extends uo{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new N){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ts=class extends uo{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2;return t.set(So(e,n.x,r.x,i.x),So(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ns=class extends uo{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=this.v0,r=this.v1,i=this.v2;return t.set(So(e,n.x,r.x,i.x),So(e,n.y,r.y,i.y),So(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rs=class extends uo{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new j){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(xo(a,o.x,s.x,c.x,l.x),xo(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new j().fromArray(n))}return this}},is=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:bo,CubicBezierCurve:wo,CubicBezierCurve3:To,EllipseCurve:fo,LineCurve:Eo,LineCurve3:es,QuadraticBezierCurve:ts,QuadraticBezierCurve3:ns,SplineCurve:rs}),as=class extends uo{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=!0===e.isVector2?`LineCurve`:`LineCurve3`;this.curves.push(new is[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new is[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},os=class extends as{constructor(e){super(),this.type=`Path`,this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Eo(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ts(this.currentPoint.clone(),new j(e,t),new j(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wo(this.currentPoint.clone(),new j(e,t),new j(n,r),new j(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new rs([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fo(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ss=class extends os{constructor(e){super(e),this.uuid=S(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new os().fromJSON(n))}return this}};function cs(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ls(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ls(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bs(o))}i.sort(gs);for(let e=0;e<i.length;e++)n=_s(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ds(a,o,n,s,c,l,0),o}function ls(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ic(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ic(i/r|0,e[i],e[i+1],a);return a&&Ts(a,a.next)&&(ac(a),a=a.next),a}function us(e,t){if(!e)return e;t||=e;let n,r=e;do if(n=!1,r.steiner||!Ts(r,r.next)&&ws(r.prev,r,r.next)!==0)r=r.next;else{if(ac(r),(r=t=r.prev)===r.next)break;n=!0}while(n||r!==t);return t}function ds(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ys(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r,i=e;e=null;let a=null;for(t=0;i;){t++;let o=i,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,s--):(r=o,o=o.nextZ,c--),a?a.nextZ=r:e=r,r.prevZ=a,a=r;i=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ps(e,r,i,a):fs(e))t.push(c.i,e.i,l.i),ac(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?ds(e=ms(us(e),t),t,n,r,i,a,2):o===2&&hs(e,t,n,r,i,a):ds(us(e),t,n,r,i,a,1);break}}}function fs(e){let t=e.prev,n=e.next;if(ws(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Ss(r,o,i,s,a,c,p.x,p.y)&&ws(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ps(e,t,n,r){let i=e.prev,a=e.next;if(ws(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ys(f,p,t,n,r),_=ys(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Ss(o,l,s,u,c,d,v.x,v.y)&&ws(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Ss(o,l,s,u,c,d,y.x,y.y)&&ws(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Ss(o,l,s,u,c,d,v.x,v.y)&&ws(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Ss(o,l,s,u,c,d,y.x,y.y)&&ws(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ms(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ts(r,i)&&Es(r,n,n.next,i)&&nc(r,i)&&nc(i,r)&&(t.push(r.i,n.i,i.i),ac(n),ac(n.next),n=e=i),n=n.next}while(n!==e);return us(n)}function hs(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Cs(o,e)){let s=rc(o,e);o=us(o,o.next),s=us(s,s.next),ds(o,t,n,r,i,a,0),ds(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gs(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _s(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a,o=-1/0;if(Ts(e,n))return n;do{if(Ts(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>o&&(o=e,a=n.x<n.next.x?n:n.next,e===r))return a}n=n.next}while(n!==t);if(!a)return null;let s=a,c=a.x,l=a.y,u=1/0;n=a;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xs(i<l?r:o,i,c,l,i<l?o:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);nc(n,e)&&(t<u||t===u&&(n.x>a.x||n.x===a.x&&vs(a,n)))&&(a=n,u=t)}n=n.next}while(n!==s);return a}(e,t);if(!n)return t;let r=rc(n,e);return us(r,r.next),us(n,n.next)}function vs(e,t){return ws(e.prev,e,t.prev)<0&&ws(t.next,e,e.next)<0}function ys(e,t,n,r,i){return(e=0x55555555&((e=858993459&((e=0xf0f0f0f&((e=0xff00ff&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=0x55555555&((t=858993459&((t=0xf0f0f0f&((t=0xff00ff&((t=(t-r)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function bs(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xs(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ss(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xs(e,t,n,r,i,a,o,s)}function Cs(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Es(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(nc(e,t)&&nc(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(ws(e.prev,e,t.prev)||ws(e,t.prev,t))||Ts(e,t)&&ws(e.prev,e,e.next)>0&&ws(t.prev,t,t.next)>0)}function ws(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ts(e,t){return e.x===t.x&&e.y===t.y}function Es(e,t,n,r){let i=tc(ws(e,t,n)),a=tc(ws(e,t,r)),o=tc(ws(n,r,e)),s=tc(ws(n,r,t));return i!==a&&o!==s||!(i!==0||!ec(e,n,t))||!(a!==0||!ec(e,r,t))||!(o!==0||!ec(n,e,r))||!(s!==0||!ec(n,t,r))}function ec(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function tc(e){return e>0?1:e<0?-1:0}function nc(e,t){return ws(e.prev,e,e.next)<0?ws(e,t,e.next)>=0&&ws(e,e.prev,t)>=0:ws(e,t,e.prev)<0||ws(e,e.next,t)<0}function rc(e,t){let n=oc(e.i,e.x,e.y),r=oc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ic(e,t,n,r){let i=oc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ac(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function oc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sc=class{static triangulate(e,t,n=2){return cs(e,t,n)}},cc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return .5*n}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lc(e),uc(n,e);let a=e.length;t.forEach(lc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uc(n,t[e]);let o=sc.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dc=class e extends mr{constructor(e=new ss([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,h=t.extrudePath,g=t.UVGenerator===void 0?fc:t.UVGenerator,_,v,y,b,x,S=!1;if(h){_=h.getSpacedPoints(s),S=!0,l=!1;let e=!!h.isCatmullRomCurve3&&h.closed;v=h.computeFrenetFrames(s,e),y=new N,b=new N,x=new N}l||(f=d=u=p=0);let C=e.extractPoints(o),w=C.shape,T=C.holes;if(!cc.isClockWise(w)){w=w.reverse();for(let e=0,t=T.length;e<t;e++){let t=T[e];cc.isClockWise(t)&&(T[e]=t.reverse())}}function E(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}E(w),T.forEach(E);let D=T.length,O=w;for(let e=0;e<D;e++){let t=T[e];w=w.concat(t)}function k(e,t,n){return t||m(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let A=w.length;function M(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=((n.x-l/f-p)*l-(n.y+c/f-m)*c)/(o*l-s*c);r=p+o*h-e.x,i=m+s*h-e.y;let g=r*r+i*i;if(g<=2)return new j(r,i);a=Math.sqrt(g/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new j(r/a,i/a)}let P=[];for(let e=0,t=O.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),P[e]=M(O[e],O[n],O[r]);let F=[],I,ee,te=P.concat();for(let e=0,t=D;e<t;e++){let t=T[e];I=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),I[e]=M(t[e],t[r],t[i]);F.push(I),te=te.concat(I)}if(p===0)ee=cc.triangulateShape(O,T);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=O.length;t<n;t++){let n=k(O[t],P[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=D;e<n;e++){let n=T[e];I=F[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=k(n[e],I[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=cc.triangulateShape(e,t)}let L=ee.length,R=d+f;for(let e=0;e<A;e++){let t=l?k(w[e],te[e],R):w[e];S?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(_[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<A;t++){let n=l?k(w[t],te[t],R):w[t];S?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(_[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],P[e],r);re(t.x,t.y,c+n)}for(let e=0,t=T.length;e<t;e++){let t=T[e];I=F[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],I[e],r);S?re(i.x,i.y+_[s-1].y,_[s-1].x+n):re(i.x,i.y,c+n)}}}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+2*p;e<n;e++){let n=A*e,a=A*(e+1);B(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){ie(e),ie(t),ie(i);let a=r.length/3,o=g.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function B(e,t,i,a){ie(e),ie(t),ie(a),ie(t),ie(i),ie(a);let o=r.length/3,s=g.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function ie(e){r.push(a[3*e+0]),r.push(a[3*e+1]),r.push(a[3*e+2])}function ae(e){i.push(e.x),i.push(e.y)}(function(){let e=r.length/3;if(l){let e=0,t=A*e;for(let e=0;e<L;e++){let n=ee[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+2*p,t=A*e;for(let e=0;e<L;e++){let n=ee[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<L;e++){let t=ee[e];z(t[2],t[1],t[0])}for(let e=0;e<L;e++){let t=ee[e];z(t[0]+A*s,t[1]+A*s,t[2]+A*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(O,t),t+=O.length;for(let e=0,n=T.length;e<n;e++){let n=T[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}()}this.setAttribute(`position`,new nr(r,3)),this.setAttribute(`uv`,new nr(i,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new is[i.type]().fromJSON(i)),new e(r,t.options)}};const fc={generateTopUV:function(e,t,n,r,i){let a=t[3*n],o=t[3*n+1],s=t[3*r],c=t[3*r+1],l=t[3*i],u=t[3*i+1];return[new j(a,o),new j(s,c),new j(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[3*n],s=t[3*n+1],c=t[3*n+2],l=t[3*r],u=t[3*r+1],d=t[3*r+2],f=t[3*i],p=t[3*i+1],m=t[3*i+2],h=t[3*a],g=t[3*a+1],_=t[3*a+2];return Math.abs(s-u)<Math.abs(o-l)?[new j(o,1-c),new j(l,1-d),new j(f,1-m),new j(h,1-_)]:[new j(s,1-c),new j(u,1-d),new j(p,1-m),new j(g,1-_)]}};var pc=class e extends ro{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mc=class e extends mr{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=C(r,0,2*Math.PI);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new N,d=new j,f=new N,p=new N,m=new N,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=0*g,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=0*g,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new nr(a,3)),this.setAttribute(`uv`,new nr(o,2)),this.setAttribute(`normal`,new nr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},hc=class e extends ro{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gc=class e extends mr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nr(p,3)),this.setAttribute(`normal`,new nr(m,3)),this.setAttribute(`uv`,new nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_c=class e extends mr{constructor(e=.5,t=1,n=32,r=1,i=0,a=2*Math.PI){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new N,p=new j;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new nr(s,3)),this.setAttribute(`normal`,new nr(c,3)),this.setAttribute(`uv`,new nr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vc=class e extends mr{constructor(e=new ss([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(!1===Array.isArray(e))c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;!1===cc.isClockWise(l)&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];!0===cc.isClockWise(t)&&(u[e]=t.reverse())}let d=cc.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}this.setIndex(n),this.setAttribute(`position`,new nr(r,3)),this.setAttribute(`normal`,new nr(i,3)),this.setAttribute(`uv`,new nr(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},yc=class e extends mr{constructor(e=1,t=32,n=16,r=0,i=2*Math.PI,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new N,d=new N,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nr(p,3)),this.setAttribute(`normal`,new nr(m,3)),this.setAttribute(`uv`,new nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bc=class e extends ro{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xc=class e extends mr{constructor(e=1,t=.4,n=12,r=48,i=2*Math.PI,a=0,o=2*Math.PI){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new N,f=new N,p=new N;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new nr(c,3)),this.setAttribute(`normal`,new nr(l,3)),this.setAttribute(`uv`,new nr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Sc=class e extends mr{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new N,d=new N,f=new N,p=new N,m=new N,h=new N,g=new N;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}this.setIndex(o),this.setAttribute(`position`,new nr(s,3)),this.setAttribute(`normal`,new nr(c,3)),this.setAttribute(`uv`,new nr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Cc=class e extends mr{constructor(e=new ns(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,s=new N,c=new j,l=new N,u=[],d=[],f=[],p=[];function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}(function(){for(let e=0;e<t;e++)m(e);m(!1===i?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new nr(u,3)),this.setAttribute(`normal`,new nr(d,3)),this.setAttribute(`uv`,new nr(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new is[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wc(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return!0!==n.has(r)&&!0!==n.has(i)&&(n.add(r),n.add(i),!0)}Object.freeze({__proto__:null,BoxGeometry:Y,CapsuleGeometry:eo,CircleGeometry:to,ConeGeometry:no,CylinderGeometry:X,DodecahedronGeometry:io,EdgesGeometry:r,ExtrudeGeometry:dc,IcosahedronGeometry:pc,LatheGeometry:mc,OctahedronGeometry:hc,PlaneGeometry:gc,PolyhedronGeometry:ro,RingGeometry:_c,ShapeGeometry:vc,SphereGeometry:yc,TetrahedronGeometry:bc,TorusGeometry:xc,TorusKnotGeometry:Sc,TubeGeometry:Cc,WireframeGeometry:class extends mr{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=/* @__PURE__ */ new Set,r=new N,i=new N;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start;for(let e=l,s=l+c.count;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),!0===wc(r,i,n)&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),!0===wc(r,i,n)&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new nr(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}});function Tc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(el(i))i.isRenderTargetTexture?(p(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(el(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ec(e){let t={};for(let n=0;n<e.length;n++){let r=Tc(e[n]);for(let e in r)t[e]=r[e]}return t}function el(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:!0===t.isXRRenderTarget?t.texture.colorSpace:R.workingColorSpace}const nl={clone:Tc,merge:Ec};var rl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,il=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,al=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rl,this.fragmentShader=il,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)!0===this.extensions[e]&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new j().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new N().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ue().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends al{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sl=class extends Tr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new K(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cl=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ul(e,t){return e&&e.constructor!==t?typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e):e}function dl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pl=class extends fl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=.5*(n-t),l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ml=class extends fl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hl=class extends fl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends fl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=2*o,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+2*p,g=u[h],_=u[h+1],v=e*d+2*p,y=l[v],b=l[v+1],x=yl(n,t,g,y,r);i[p]=_l(x,o,_,b,m)}return i}};function _l(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function yl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_l(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dl(e.settings)&&(n.settings={inTangents:ul(e.settings.inTangents,Array),outTangents:ul(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(t);this.setInterpolation(this.DefaultInterpolation)}return p(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dl(this.settings)&&(xl(this.settings.inTangents,e),xl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dl(this.settings)&&(Sl(this.settings.inTangents,e),Sl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(m(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(m(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){m(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){m(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){m(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bl.prototype.ValueTypeName=``,bl.prototype.TimeBufferType=Float32Array,bl.prototype.ValueBufferType=Float32Array,bl.prototype.DefaultInterpolation=2301;var Cl=class extends bl{constructor(e,t,n){super(e,t,n)}};Cl.prototype.ValueTypeName=`bool`,Cl.prototype.ValueBufferType=Array,Cl.prototype.DefaultInterpolation=2300,Cl.prototype.InterpolantFactoryMethodLinear=void 0,Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`color`;var Tl=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName=`number`;var El=class extends fl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)M.slerpFlat(i,0,a,c-o,a,c,s);return i}},eu=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};eu.prototype.ValueTypeName=`quaternion`,eu.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends bl{constructor(e,t,n){super(e,t,n)}};tu.prototype.ValueTypeName=`string`,tu.prototype.ValueBufferType=Array,tu.prototype.DefaultInterpolation=2300,tu.prototype.InterpolantFactoryMethodLinear=void 0,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}};nu.prototype.ValueTypeName=`vector`,new class{constructor(e,t,n){let r=this,i,a=!1,o=0,s=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){s++,!1===a&&r.onStart!==void 0&&r.onStart(e,o,s),a=!0},this.itemEnd=function(e){o++,r.onProgress!==void 0&&r.onProgress(e,o,s),o===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),i?i(e):e},this.setURLModifier=function(e){return i=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var ru=class extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};const iu=new V,au=new N,ou=new N;var su=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;au.setFromMatrixPosition(e.matrixWorld),t.position.copy(au),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};const cu=new N,lu=new M,uu=new N;var du=class extends dt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cu,lu,uu),uu.x===1&&uu.y===1&&uu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,lu,uu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cu,lu,uu),uu.x===1&&uu.y===1&&uu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,lu,uu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const fu=new N,pu=new j,mu=new j;var hu=class extends du{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*x*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*b*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*x*Math.atan(Math.tan(.5*b*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fu.x,fu.y).multiplyScalar(-e/fu.z),fu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fu.x,fu.y).multiplyScalar(-e/fu.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*b*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gu=class extends du{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends su{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vu=class extends ru{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yu=class extends ru{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},bu=class extends mr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};new V,new V,new V;var xu=class extends dt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hu(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new hu(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new hu(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new hu(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new hu(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new hu(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else{if(e!==2001)throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1)}for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=!0===e.isWebGLRenderer?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&!1===e.autoClear&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&!1===e.autoClear&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&!1===e.autoClear&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&!1===e.autoClear&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&!1===e.autoClear&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&!1===e.autoClear&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Su=class extends hu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};new N,new M,new N,new N,new N,new N,new M,new N,new N;const Cu=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),wu=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),Tu=[`material`,`materials`,`bones`,`map`];var Eu=class{constructor(e,t,n){let r=n||ed.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ed=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cu,``)}static parseTrackName(e){let t=wu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void p(`PropertyBinding: No target node found for track: `+this.path+`.`);if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material)return void m(`PropertyBinding: Can not bind to material as node does not have a material.`,this);if(!t.material.materials)return void m(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);t=t.material.materials;break;case`bones`:if(!t.skeleton)return void m(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material)return void m(`PropertyBinding: Can not bind to material as node does not have a material.`,this);if(!t.material.map)return void m(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);t=t.material.map;break;default:if(t[r]===void 0)return void m(`PropertyBinding: Can not bind to objectName of node undefined.`,this);t=t[r]}if(e!==void 0){if(t[e]===void 0)return void m(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);t=t[e]}}let o=t[i];if(o===void 0){m(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,!0===t.isMaterial?s=this.Versioning.NeedsUpdate:!0===t.isObject3D&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry)return void m(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);if(!t.geometry.morphAttributes)return void m(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function td(e,t,n,r){let i=function(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/i.components*i.byteLength;case 1030:case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case 1023:case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8}throw Error(`Unable to determine texture byte length for ${n} format.`)}ed.Composite=Eu,ed.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ed.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ed.prototype.GetterByBindingType=[ed.prototype._getValue_direct,ed.prototype._getValue_array,ed.prototype._getValue_arrayElement,ed.prototype._getValue_toArray],ed.prototype.SetterByBindingTypeAndVersioning=[[ed.prototype._setValue_direct,ed.prototype._setValue_direct_setNeedsUpdate,ed.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ed.prototype._setValue_array,ed.prototype._setValue_array_setNeedsUpdate,ed.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ed.prototype._setValue_arrayElement,ed.prototype._setValue_arrayElement_setNeedsUpdate,ed.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ed.prototype._setValue_fromArray,ed.prototype._setValue_fromArray_setNeedsUpdate,ed.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],new V,class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},new j,new N,new N,new N,new N,new N,new N,new N,new N,new N,new V,new V,new N,new K,new K,new N,new N,new N,new N,new du,new cn,new N,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?p(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function nd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){!0!==t&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rd(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);s=e.UNSIGNED_BYTE}return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}const id={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
	#include <morphinstance_vertex>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
	#include <morphinstance_vertex>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshlambert_vert:`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,meshmatcap_frag:`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshnormal_vert:`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
	#include <morphinstance_vertex>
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,points_vert:`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,points_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`},Z={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},ad={basic:{uniforms:Ec([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:id.meshbasic_vert,fragmentShader:id.meshbasic_frag},lambert:{uniforms:Ec([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:id.meshlambert_vert,fragmentShader:id.meshlambert_frag},phong:{uniforms:Ec([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:id.meshphong_vert,fragmentShader:id.meshphong_frag},standard:{uniforms:Ec([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:id.meshphysical_vert,fragmentShader:id.meshphysical_frag},toon:{uniforms:Ec([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new K(0)}}]),vertexShader:id.meshtoon_vert,fragmentShader:id.meshtoon_frag},matcap:{uniforms:Ec([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:id.meshmatcap_vert,fragmentShader:id.meshmatcap_frag},points:{uniforms:Ec([Z.points,Z.fog]),vertexShader:id.points_vert,fragmentShader:id.points_frag},dashed:{uniforms:Ec([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:id.linedashed_vert,fragmentShader:id.linedashed_frag},depth:{uniforms:Ec([Z.common,Z.displacementmap]),vertexShader:id.depth_vert,fragmentShader:id.depth_frag},normal:{uniforms:Ec([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:id.meshnormal_vert,fragmentShader:id.meshnormal_frag},sprite:{uniforms:Ec([Z.sprite,Z.fog]),vertexShader:id.sprite_vert,fragmentShader:id.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:id.background_vert,fragmentShader:id.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:id.backgroundCube_vert,fragmentShader:id.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:id.cube_vert,fragmentShader:id.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:id.equirect_vert,fragmentShader:id.equirect_frag},distance:{uniforms:Ec([Z.common,Z.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:id.distance_vert,fragmentShader:id.distance_frag},shadow:{uniforms:Ec([Z.lights,Z.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:id.shadow_vert,fragmentShader:id.shadow_frag}};ad.physical={uniforms:Ec([ad.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:id.meshphysical_vert,fragmentShader:id.meshphysical_frag};const od={r:0,b:0,g:0},sd=new V,cd=new I;function ld(e,t,n,r,i,a){let o=new K(0),c,l,u=!0===i?0:1,d=null,f=0,p=null;function m(e){let n=!0===e.isScene?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t,r){t.getRGB(od,tl(e)),n.buffers.color.setClear(od.r,od.g,od.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),u=t,h(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,h(o,u)},render:function(t){let r=!1,i=m(t);i===null?h(o,u):i&&i.isColor&&(h(i,1),r=!0);let s=e.xr.getEnvironmentBlendMode();s===`additive`?n.buffers.color.setClear(0,0,0,1,a):s===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new Y(1,1,1),new al({name:`BackgroundCubeMaterial`,uniforms:Tc(ad.backgroundCube.uniforms),vertexShader:ad.backgroundCube.vertexShader,fragmentShader:ad.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sd.makeRotationFromEuler(n.backgroundRotation)).transpose(),!1===i.isRenderTargetTexture&&l.material.uniforms.backgroundRotation.value.premultiply(cd),l.material.toneMapped=R.getTransfer(i.colorSpace)!==s,d===i&&f===i.version&&p===e.toneMapping||(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new gc(2,2),new al({name:`BackgroundMaterial`,uniforms:Tc(ad.background.uniforms),vertexShader:ad.background.vertexShader,fragmentShader:ad.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=R.getTransfer(i.colorSpace)!==`srgb`,!0===i.matrixAutoUpdate&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),d===i&&f===i.version&&p===e.toneMapping||(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ud(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){!0===s?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=!0===a.wireframe,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=!0===t.isInstancedMesh?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=!0===t.isInterleavedBuffer?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=!0===e.isInstancedMesh?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function dd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(p(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=!0===n.reversedDepthBuffer&&t.has(`EXT_clip_control`),l=!0===n.logarithmicDepthBuffer&&!1===c;return!0===n.reversedDepthBuffer&&!1===c&&p(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),!0===n.logarithmicDepthBuffer&&!0===c&&p(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(!0===t.has(`EXT_texture_filter_anisotropic`)){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:e.getParameter(e.MAX_SAMPLES),samples:e.getParameter(e.SAMPLES)}}function pd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Sr,s=new I,c={value:null,needsUpdate:!1};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,!0!==i||l===null){let t=r+4*a,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=4*e,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}}}cd.set(-1,0,0,0,1,0,0,0,1);var md=class extends fe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Y(5,5,5),i=new al({name:`CubemapFromEquirect`,uniforms:Tc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new xu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};const hd=new N,gd=new K;var _d=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xu(1,10,null),this._boxMesh=new J(new Y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gd));let h=new xu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,E(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vd(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&!1===n.depthBuffer)&&(n!==null&&n.dispose(),this._sourceTarget=vd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=!1===e.isRenderTargetTexture?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=yd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function vd(e,t,n){return new md(e,{minFilter:1008,generateMipmaps:t,type:lo,colorSpace:a,depthBuffer:n})}function yd(e,t,n){return new al({name:e,uniforms:t,vertexShader:id.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bd(){return yd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xd(){return yd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sd(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&!0!==t.isPMREMTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _d(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _d(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new md(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&h(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wd(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),!0===e.isInstancedBufferGeometry&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?tr:er)(6*Math.ceil(o/3),1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]!==void 0||(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Td(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ed(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,r,i){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=n/3*i;break;case e.LINES:t.lines+=n/2*i;break;case e.LINE_STRIP:t.lines+=i*(n-1);break;case e.LINE_LOOP:t.lines+=i*n;break;case e.POINTS:t.points+=i*n;break;default:m(`WebGLInfo: Unknown draw mode:`,r)}}}}function ef(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new ue;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;!0===e&&(f=1),!0===n&&(f=2),!0===a&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pe(h,p,m,u);g.type=1015,g.needsUpdate=!0;let _=4*f;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;!0===e&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),!0===n&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),!0===a&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new j(p,m)},r.set(o,d),o.addEventListener(`dispose`,function e(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,e)})}if(!0===a.isInstancedMesh&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tf(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(!1===r.hasEventListener(`dispose`,o)&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=/* @__PURE__ */ new WeakMap}}}const nf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rf(e,t,n,r,i,a){let o=new fe(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mr;u.setAttribute(`position`,new nr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new nr([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new gu(-1,1,1,-1,0,1),m,h=null,g=null,_=!1,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&!0===y[0].isRenderPass;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fe(t,n,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new fe(t,n,{type:1016,depthBuffer:!1,stencilBuffer:!1}));let r=!0===i&&y.some(e=>!0===e.needsDepthTexture);r!==(o.depthTexture!==null)&&(!0===r&&l===null&&(l=new wa(t,n),!0===a&&(l.format=1027,l.type=1020)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&!0===i.needsDepthTexture&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;o.width===e&&o.height===n||this.setSize(e,n)}return!1===b&&e.setRenderTarget(o),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=m,_=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];!1!==a.enabled&&(a.render(e,r,n,t),!1!==a.needsSwap&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},R.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=nf[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const af=new le,of=new wa(1,1),sf=new Ta(1),cf=new pe,lf=new e,uf=new Sa,df=[],ff=[],pf=/* @__PURE__ */ new Float32Array(16),mf=/* @__PURE__ */ new Float32Array(9),hf=/* @__PURE__ */ new Float32Array(4);function gf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=df[i];if(a===void 0&&(a=new Float32Array(i),df[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _f(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yf(e,t){let n=ff[t];n===void 0&&(n=new Int32Array(t),ff[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xf(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_f(n,t))return;e.uniform2fv(this.addr,t),vf(n,t)}}function Sf(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_f(n,t))return;e.uniform3fv(this.addr,t),vf(n,t)}}function Cf(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_f(n,t))return;e.uniform4fv(this.addr,t),vf(n,t)}}function wf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_f(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vf(n,t)}else{if(_f(n,r))return;hf.set(r),e.uniformMatrix2fv(this.addr,!1,hf),vf(n,r)}}function Tf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_f(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vf(n,t)}else{if(_f(n,r))return;mf.set(r),e.uniformMatrix3fv(this.addr,!1,mf),vf(n,r)}}function Ef(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_f(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vf(n,t)}else{if(_f(n,r))return;pf.set(r),e.uniformMatrix4fv(this.addr,!1,pf),vf(n,r)}}function ep(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tp(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_f(n,t))return;e.uniform2iv(this.addr,t),vf(n,t)}}function np(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_f(n,t))return;e.uniform3iv(this.addr,t),vf(n,t)}}function rp(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_f(n,t))return;e.uniform4iv(this.addr,t),vf(n,t)}}function ip(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ap(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_f(n,t))return;e.uniform2uiv(this.addr,t),vf(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_f(n,t))return;e.uniform3uiv(this.addr,t),vf(n,t)}}function sp(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_f(n,t))return;e.uniform4uiv(this.addr,t),vf(n,t)}}function cp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cp(of):af,n.setTexture2D(t||a,i)}function up(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lf,i)}function dp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cp(sf):uf,n.setTextureCube(t||a,i)}function fp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cf,i)}function pp(e,t){e.uniform1fv(this.addr,t)}function mp(e,t){let n=gf(t,this.size,2);e.uniform2fv(this.addr,n)}function hp(e,t){let n=gf(t,this.size,3);e.uniform3fv(this.addr,n)}function gp(e,t){let n=gf(t,this.size,4);e.uniform4fv(this.addr,n)}function _p(e,t){let n=gf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vp(e,t){let n=gf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yp(e,t){let n=gf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bp(e,t){e.uniform1iv(this.addr,t)}function xp(e,t){e.uniform2iv(this.addr,t)}function Sp(e,t){e.uniform3iv(this.addr,t)}function Cp(e,t){e.uniform4iv(this.addr,t)}function wp(e,t){e.uniform1uiv(this.addr,t)}function Tp(e,t){e.uniform2uiv(this.addr,t)}function Ep(e,t){e.uniform3uiv(this.addr,t)}function em(e,t){e.uniform4uiv(this.addr,t)}function tm(e,t,n){let r=this.cache,i=t.length,a=yf(n,i),o;_f(r,a)||(e.uniform1iv(this.addr,a),vf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cp(of):af;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nm(e,t,n){let r=this.cache,i=t.length,a=yf(n,i);_f(r,a)||(e.uniform1iv(this.addr,a),vf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lf,a[e])}function rm(e,t,n){let r=this.cache,i=t.length,a=yf(n,i),o;_f(r,a)||(e.uniform1iv(this.addr,a),vf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cp(sf):uf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function im(e,t,n){let r=this.cache,i=t.length,a=yf(n,i);_f(r,a)||(e.uniform1iv(this.addr,a),vf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cf,a[e])}var am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bf;case 35664:return xf;case 35665:return Sf;case 35666:return Cf;case 35674:return wf;case 35675:return Tf;case 35676:return Ef;case 5124:case 35670:return ep;case 35667:case 35671:return tp;case 35668:case 35672:return np;case 35669:case 35673:return rp;case 5125:return ip;case 36294:return ap;case 36295:return op;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return up;case 35680:case 36300:case 36308:case 36293:return dp;case 36289:case 36303:case 36311:case 36292:return fp}}(t.type)}},om=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pp;case 35664:return mp;case 35665:return hp;case 35666:return gp;case 35674:return _p;case 35675:return vp;case 35676:return yp;case 5124:case 35670:return bp;case 35667:case 35671:return xp;case 35668:case 35672:return Sp;case 35669:case 35673:return Cp;case 5125:return wp;case 36294:return Tp;case 36295:return Ep;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return im}}(t.type)}},sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};const cm=/(\w+)(\])?(\[|\.)?/g;function lm(e,t){e.seq.push(t),e.map[t.id]=t}function um(e,t,n){let r=e.name,i=r.length;for(cm.lastIndex=0;;){let a=cm.exec(r),o=cm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lm(n,l===void 0?new am(s,e,t):new om(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sm(s),lm(n,e)),n=e}}}var dm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);um(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];!1!==o.needsUpdate&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let pm=0;const mm=new I;function hm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}const gm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_m=new N;function vm(e){return e!==``}function ym(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sm(e){return e.replace(xm,Cm)}function Cm(e,t){let n=id[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sm(n)}const wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tm(e){return e.replace(wm,Em)}function Em(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function eh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}const th={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},nh={302:`ENVMAP_MODE_REFRACTION`},rh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ih(e,t,n,r){let i=e.getContext(),a=n.defines,c=n.vertexShader,l=n.fragmentShader,u=function(e){return th[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),d=!0===n.envMapPMREM?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,f=!1===n.envMap?`ENVMAP_MODE_REFLECTION`:nh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,h=!1===n.envMap?`ENVMAP_BLENDING_NONE`:rh[n.combine]||`ENVMAP_BLENDING_NONE`,g=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vm).join(`
`),_=function(e){let t=[];for(let n in e){let r=e[n];!1!==r&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),v=i.createProgram(),y,b,x=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((y=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,_].filter(vm).join(`
`)).length>0&&(y+=`
`),(b=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,_].filter(vm).join(`
`)).length>0&&(b+=`
`)):(y=[eh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,_,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&!1===n.flatShading?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vm).join(`
`),b=[eh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,_,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+h:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:id.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gm[t];return n===void 0?(p(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,id.colorspace_pars_fragment,function(e,t){let n=function(e){R._getMatrix(mm,R.workingColorSpace,e);let t=`mat3( ${mm.elements.map(e=>e.toFixed(4))} )`;switch(R.getTransfer(e)){case o:return[t,`LinearTransferOETF`];case s:return[t,`sRGBTransferOETF`];default:return p(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(R.getLuminanceCoefficients(_m),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_m.x.toFixed(4)}, ${_m.y.toFixed(4)}, ${_m.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vm).join(`
`)),c=Sm(c),c=ym(c,n),c=bm(c,n),l=Sm(l),l=ym(l,n),l=bm(l,n),c=Tm(c),l=Tm(l),!0!==n.isRawShaderMaterial&&(x=`#version 300 es
`,y=[g,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+y,b=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+b);let S=x+y+c,C=x+b+l,w=fm(i,i.VERTEX_SHADER,S),T=fm(i,i.FRAGMENT_SHADER,C);function E(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(v)||``,r=i.getShaderInfoLog(w)||``,a=i.getShaderInfoLog(T)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(!1===i.getProgramParameter(v,i.LINK_STATUS)){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,v,w,T);else{let e=hm(i,w,`vertex`),n=hm(i,T,`fragment`);m(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?s!==``&&c!==``||(u=!1):p(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:y},fragmentShader:{log:c,prefix:b}})}i.deleteShader(w),i.deleteShader(T),D=new dm(i,v),O=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,v)}let D,O;i.attachShader(v,w),i.attachShader(v,T),n.index0AttributeName===void 0?!0===n.hasPositionAttribute&&i.bindAttribLocation(v,0,`position`):i.bindAttribLocation(v,0,n.index0AttributeName),i.linkProgram(v),this.getUniforms=function(){return D===void 0&&E(this),D},this.getAttributes=function(){return O===void 0&&E(this),O};let k=!1===n.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===k&&(k=i.getProgramParameter(v,37297)),k},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}let ah=0;var oh=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return!1===r.has(t)&&(r.add(t),t.usedTimes++),!1===r.has(n)&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=ah++,this.code=e,this.usedTimes=0}};function ch(e,t,n,r,i,a){let o=new Te,s=new oh,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&p(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D,O,k,A,j=0;if(y.morphAttributes.position!==void 0&&(j=1),y.morphAttributes.normal!==void 0&&(j=2),y.morphAttributes.color!==void 0&&(j=3),C){let e=ad[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=!0===h.isInstancedMesh,F=!0===h.isBatchedMesh,I=!!i.map,ee=!!i.matcap,te=!!S,L=te&&!0===S.isPMREMTexture,ne=!!i.aoMap,re=!!i.lightMap,z=!!i.bumpMap&&!1===i.wireframe,B=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,V=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=le&&!!i.clearcoatMap,_e=le&&!!i.clearcoatNormalMap,ve=le&&!!i.clearcoatRoughnessMap,ye=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=V&&!!i.transmissionMap,tt=V&&!!i.thicknessMap,H=!!i.gradientMap,nt=!!i.alphaMap,U=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(M!==null&&!0!==M.isXRRenderTarget||(at=e.toneMapping));let ot=L?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,W={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:!0===i.isRawShaderMaterial,glslVersion:i.glslVersion,precision:w,batching:F,batchingColor:F&&h._colorsTexture!==null,instancing:P,instancingColor:P&&h.instanceColor!==null,instancingMorph:P&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:!0===M.isXRRenderTarget?M.texture.colorSpace:R.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:ee,envMap:te,envMapMode:te&&S.mapping,envMapPMREM:L,envMapMaxLod:L?ot.length-1:null,envMapSize:L?ot[0].width:null,aoMap:ne,lightMap:re,bumpMap:z,normalMap:B,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:le,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:ue,diffuseRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:V,transmissionMap:et,thicknessMap:tt,gradientMap:H,opaque:!1===i.transparent&&i.blending===1&&!1===i.alphaToCoverage,alphaMap:nt,alphaTest:U,alphaHash:rt,combine:i.combine,mapUv:I&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:z&&m(i.bumpMap.channel),normalMapUv:B&&m(i.normalMap.channel),displacementMapUv:ie&&m(i.displacementMap.channel),emissiveMapUv:ae&&m(i.emissiveMap.channel),metalnessMapUv:oe&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:et&&m(i.transmissionMap.channel),thicknessMapUv:tt&&m(i.thicknessMap.channel),alphaMapUv:nt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(B||ce),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:!0===i.vertexColors&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:!0===h.isPoints&&!!y.attributes.uv&&(I||nt),fog:!!v,useFog:!0===i.fog,fogExp2:!!v&&v.isFogExp2,flatShading:!1===i.wireframe&&(!0===i.flatShading||y.attributes.normal===void 0&&!1===B&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:!0===i.sizeAttenuation,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:!0===h.isSkinnedMesh,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:j,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:I&&!0===i.map.isVideoTexture&&R.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&!0===i.emissiveMap.isVideoTexture&&R.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&!0===i.extensions.clipCullDistance&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&!0===i.extensions.multiDraw||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return!1===t.isRawShaderMaterial&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ad[t];n=nl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ih(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function lh(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function uh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){!0===u.reversedDepth&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):!0===a.transparent?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):!0===a.transparent?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||uh),r.length>1&&r.sort(t||dh),i.length>1&&i.sort(t||dh)}}}function ph(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fh,e.set(t,[i])):n>=r.length?(i=new fh,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function mh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new N,color:new K};break;case`SpotLight`:n={position:new N,direction:new N,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new N,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new N,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new N,halfWidth:new N,halfHeight:new N}}return e[t.id]=n,n}}}let hh=0;function gh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _h(e){let t=new mh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new N);let i=new N,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(gh);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(.5*S.width,0,0),e.halfHeight.set(0,.5*S.height,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(!0===e.has(`OES_texture_float_linear`)?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;S.sunLength===c&&S.directionalLength===d&&S.pointLength===f&&S.spotLength===p&&S.rectAreaLength===m&&S.hemiLength===h&&S.numSunShadows===l&&S.numDirectionalShadows===g&&S.numPointShadows===_&&S.numSpotShadows===v&&S.numSpotMaps===y&&S.numLightProbes===x||(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=hh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(.5*p.width,0,0),e.halfHeight.set(0,.5*p.height,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function vh(e){let t=new _h(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function yh(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vh(e),t.set(n,[a])):r>=i.length?(a=new vh(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}const bh=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],xh=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Sh=new V,Ch=new N,wh=new N;function Th(e,t,n){let r=new va,i=new j,a=new j,o=new ue,s=new cl,c=new ll,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new al({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new mr;h.setAttribute(`position`,new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new J(h,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function y(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new fe(i.x,i.y,{format:1030,type:lo}):n.mapPass.width===n.map.width&&n.mapPass.height===n.map.height||n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=!0===r.isPointLight?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=!0===r.isPointLight?c:s,e.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||!0===n.alphaToCoverage){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}return a.visible=n.visible,a.wireframe=n.wireframe,a.side=i===3?n.shadowSide===null?n.side:n.shadowSide:n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=!0===n.alphaToCoverage?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===r.isPointLight&&!0===a.isMeshDistanceMaterial&&(e.properties.get(a).light=r),a}function x(n,i,a,o,s,c){if(!1===n.visible)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}this.render=function(t,n,s){if(!1===_.enabled||!1===_.autoUpdate&&!1===_.needsUpdate||t.length===0)return;this.type===2&&(p(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),!0===f.buffers.depth.getReversed()?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){p(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(!1===d.autoUpdate&&!1===d.needsUpdate)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||!0===m){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){p(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fe(i.x,i.y,{format:1030,type:lo,minFilter:vi,magFilter:vi,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wa(i.x,i.y,1015),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=1026,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me}else l.isPointLight?(d.map=new md(i.x),d.map.depthTexture=new Ta(i.x,1014)):(d.map=new fe(i.x,i.y),d.map.depthTexture=new wa(i.x,i.y,1014)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=1026,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=vi,d.map.depthTexture.magFilter=vi):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me);d.camera.updateProjectionMatrix()}!0===d.map.isWebGLCubeRenderTarget||d.map.width===i.x&&d.map.height===i.y||d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();!0!==l.isPointLight&&d.updateMatrices(l,s);let v=0xfffffffe&d.camera.layers.mask?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ch.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ch),wh.copy(e.position),wh.add(bh[t]),e.up.copy(xh[t]),e.lookAt(wh),e.updateMatrixWorld(),n.makeTranslation(-Ch.x,-Ch.y,-Ch.z),Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,v,this.type)}!0!==d.isPointLightShadow&&this.type===3&&y(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)}}function Eh(e,t){let n=new function(){let t=!1,n=new ue,r=null,i=new ue(0,0,0,0);return{setMask:function(n){r===n||t||(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){!0===s&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),!1===i.equals(n)&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i===t||n||(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=g[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n===r||t||(e.stencilMask(r),n=r)},setFunc:function(t,n,o){r===t&&i===n&&a===o||(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){o===t&&s===n&&c===r||(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=/* @__PURE__ */ new WeakMap,s={},c={},l={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,h=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new K(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),L=new ue().fromArray(ee),R=new ue().fromArray(te);function ne(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};function z(t){!0!==s[t]&&(e.enable(t),s[t]=!0)}function B(t){!1!==s[t]&&(e.disable(t),s[t]=!1)}re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),z(e.CULL_FACE),oe(0);let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t!==0){if(!1===p&&(z(e.BLEND),p=!0),t===5)a||=n,o||=r,s||=i,n===_&&a===b||(e.blendEquationSeparate(ie[n],ie[a]),_=n,b=a),r===v&&i===y&&o===x&&s===S||(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),v=r,y=i,x=o,S=s),!1!==c.equals(C)&&l===w||(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),h=t,T=!1;else if(t!==h||u!==T){if(_===100&&b===100||(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:m(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:m(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:m(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:m(`WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,h=t,T=u}}else!0===p&&(B(e.BLEND),p=!1)}function se(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ce(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function le(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),k===n&&A===i||(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&!1===t.transparent?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:le,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),i.type===t&&i.texture===n||(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){m(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){m(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){m(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){m(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){m(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){m(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){m(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){m(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){m(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){m(`WebGLState:`,e)}},scissor:function(t){!1===L.equals(t)&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){!1===R.equals(t)&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},F=null,I={},l={},a={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,h=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new K(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function eg(e,t,n,r,i,a,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator<`u`&&/OculusBrowser/g.test(navigator.userAgent),d=new j,f=/* @__PURE__ */ new WeakMap,h=/* @__PURE__ */ new Set,g,_=/* @__PURE__ */ new WeakMap,v=/* @__PURE__ */ new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):l(`canvas`)}function S(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=x(n,a));let o=t?x(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),p(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&p(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];p(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&((l=t.get(`EXT_texture_norm16`))||p(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?o:R.getTransfer(s);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return u!==e.R16F&&u!==e.R32F&&u!==e.RG16F&&u!==e.RG32F&&u!==e.RGBA16F&&u!==e.RGBA32F||t.get(`EXT_color_buffer_float`),u}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,p(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return!0===C(e)||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function M(e){P(e.target)}function N(e){F(e.target)}function P(e){e.removeEventListener(`dispose`,M),A(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&h.delete(e)}function F(t){t.removeEventListener(`dispose`,N),A(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source;delete _.get(i)[n.__cacheKey],s.memory.textures--}let ee=0;function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),!1===t.isRenderTargetTexture&&!0!==t.isExternalTexture&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)p(`WebGLRenderer: Texture marked for update but no image data found.`);else{if(!1!==e.complete)return void oe(a,t,i);p(`WebGLRenderer: Texture marked for update but image is incomplete`)}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||!0===c){n.activeTexture(e.TEXTURE0+s);let t=R.getPrimaries(R.workingColorSpace),r=o.colorSpace===``?null:R.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)h[e]=f||m?m?o.image[e].image:o.image[e]:S(o.image[e],!0,i.maxCubemapSize),h[e]=V(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=E(o.internalFormat,_,v,o.normalized,o.colorSpace),b=!0!==o.isVideoTexture,x=u.__version===void 0||!0===c,T=l.dataReady,k,A=O(o,g);if(B(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=D(o.format===1027,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,A,y,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?p(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,b&&x){k.length>0&&A++;let t=he(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,A,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<k.length;r++){let i=k[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}C(o)&&!0===o.mipmapsAutoUpdate&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={1e3:e.REPEAT,1001:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},re={[me]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[vi]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,1008:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function B(n,a){if(a.type!==1015||!1!==t.has(`OES_texture_float_linear`)||a.magFilter!==1006&&a.magFilter!==1007&&a.magFilter!==1005&&a.magFilter!==1008&&a.minFilter!==1006&&a.minFilter!==1007&&a.minFilter!==1005&&a.minFilter!==1008||p(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),n!==e.TEXTURE_3D&&n!==e.TEXTURE_2D_ARRAY||e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[a.compareFunction])),!0===t.has(`EXT_texture_filter_anisotropic`)){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&!1===t.has(`OES_texture_float_linear`))return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),k(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||!0===l){if(n.activeTexture(e.TEXTURE0+s),(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)==0){let t=R.getPrimaries(R.workingColorSpace),r=o.colorSpace===``?null:R.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=S(o.image,!1,i.maxTextureSize);t=V(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),m,g=E(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);B(c,o);let _=o.mipmaps,v=!0!==o.isVideoTexture,y=d.__version===void 0||!0===l,b=u.dataReady,x=O(o,t);if(o.isDepthTexture)g=D(o.format===1027,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,g,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,g,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)m=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,g,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,g,t.width,t.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,g,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(m=_[i],o.format!==1023){if(r!==null){if(v){if(b){if(o.layerUpdates.size>0){let t=td(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,g,m.width,m.height,t.depth,0,m.data,0,0)}else p(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,g,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,g,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)m=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,g,m.width,m.height,0,r,f,m.data):r===null?p(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,g,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=td(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,g,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,g,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,g,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,g,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n)return n.appendChild(t),h.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},void n.requestPaint();if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,x,g,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)m=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,g,r,f,m);o.generateMipmaps=!1}else if(v){if(y){let r=he(t);n.texStorage2D(e.TEXTURE_2D,x,g,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,g,r,f,t);C(o)&&!0===o.mipmapsAutoUpdate&&w(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=E(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=E(o.internalFormat,s,l,o.normalized,o.colorSpace);pe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=!0===i.isWebGLCubeRenderTarget;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!i.depthTexture||!i.depthTexture.isDepthTexture)throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):te(i.depthTexture,0);let u=s.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else{if(i.depthTexture.format!==1027)throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`);pe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0)}}function ue(t){let i=r.get(t),a=!0===t.isWebGLCubeRenderTarget;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&!0===t.has(`WEBGL_multisampled_render_to_texture`)&&!1!==n.__useRenderToTexture}function V(e,t){let n=e.colorSpace,r=e.format,i=e.type;return!0===e.isCompressedTexture||!0===e.isVideoTexture||n!==`srgb-linear`&&n!==``&&(R.getTransfer(n)===`srgb`?r===1023&&i===1009||p(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):m(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&p(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);!1===t.isRenderTargetTexture&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);!1===t.isRenderTargetTexture&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),k(t);let l=t.textures,u=!0===t.isWebGLCubeRenderTarget,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&!1===pe(t)){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,!0===t.isXRRenderTarget),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),B(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),B(c,a),se(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),C(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),B(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&!0===a.mipmapsAutoUpdate){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(!1===pe(t)){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),!0===u&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&!1===t.storeMultisampledDepthBuffer&&de.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&!1===t.storeMultisampledDepthBuffer&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(!0===t.isRenderTarget?F(t):P(t))}v.clear(),h.clear()}}function tg(e,t){return{convert:function(n,r=``){let i,a=R.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))===null)return null;if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if((i=t.get(`WEBGL_compressed_texture_s3tc`))===null)return null;if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))===null)return null;if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))===null)return null;if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))===null)return null;if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))===null)return null;if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))===null)return null;if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ng=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new al({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new gc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rg=class extends _{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ng,_={},v=t.getContextAttributes(),y=null,b=null,S=[],C=[],w=new j,T=null,E=null,D=new hu;D.viewport=new ue;let O=new hu;O.viewport=new ue;let k=[D,O],A=new Su,M=null,N=null;function P(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,I);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}M=null,N=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function I(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++){if(e>=C.length){C.push(n),r=e;break}if(C[e]===null){C[e]=n,r=e;break}}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new pt,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new pt,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new pt,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,!0===n.isPresenting&&p(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,!0===n.isPresenting&&p(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,I),!0!==v.xrCompatible&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?1027:1026,a=v.stencil?1020:1014);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fe(d.textureWidth,d.textureHeight,{format:1023,type:xa,depthTexture:new wa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:!1===d.ignoreDepthValues,resolveStencilBuffer:!1===d.ignoreDepthValues,storeMultisampledDepthBuffer:!1===d.ignoreDepthValues,storeMultisampledStencilBuffer:!1===d.ignoreDepthValues})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new fe(f.framebufferWidth,f.framebufferHeight,{format:1023,type:xa,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:!1===f.ignoreDepthValues,resolveStencilBuffer:!1===f.ignoreDepthValues,storeMultisampledDepthBuffer:!1===f.ignoreDepthValues,storeMultisampledStencilBuffer:!1===f.ignoreDepthValues})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,M===A.near&&N===A.far||(r.updateRenderState({depthNear:A.near,depthFar:A.far}),M=A.near,N=A.far),A.layers.mask=6|e.layers.mask,D.layers.mask=-5&A.layers.mask,O.layers.mask=-3&A.layers.mask;let i=e.parent,a=A.cameras;ee(A,i);for(let e=0;e<a.length;e++)ee(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=2*x*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let te=null,L=new nd;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new hu,o.layers.enable(n),o.viewport=new ue,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),!0===i&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Ea,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}};const ig=new V,ag=new I;function og(e,t){function n(e,t){!0===e.matrixAutoUpdate&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&!1===a.isRenderTargetTexture&&e.envMapRotation.value.premultiply(ag),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=.5*i,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(!0===function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)!0===c(i[n],e,n)&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else{if(ArrayBuffer.isView(e))return!0;if(!1===r.equals(e))return r.copy(e),!0}}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?p(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):p(`WebGLRenderer: Unsupported uniform value type.`,e),!0===t&&(n.boundary=16,n.storage=16*Math.ceil(n.storage/16)),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;r>0&&(n+=16-r),e.__size=n,e.__cache={}}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}ag.set(-1,0,0,0,1,0,0,0,1);const cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let lg=null;var ug=class{constructor(e={}){let{canvas:t=function(){let e=l(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=xa}=e,v;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=o;let y=_,b=/* @__PURE__ */ new Set([1033,1031,1029]),x=/* @__PURE__ */ new Set([xa,1014,1012,1020,1017,1018]),S=/* @__PURE__ */ new Uint32Array(4),C=/* @__PURE__ */ new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,D=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,P=null,F=null,I=null;this._outputColorSpace=i;let ee=0,te=0,L=null,ne=-1,re=null,z=new ue,B=new ue,ie=null,ae=new K(0),oe=0,se=t.width,ce=t.height,le=1,de=null,pe=null,me=new ue(0,0,se,ce),he=new ue(0,0,se,ce),ge=!1,_e=new va,ve=new ba,ye=!1,be=!1,xe=new V,Se=new N,Ce=new ue,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return L===null?le:1}let et,tt,H,nt,U,rt,it,at,ot,W,st,ct,lt,ut,dt,G,ft,pt,mt,ht,gt,_t,vt,q=n;function yt(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),q===null){let t=`webgl2`;if((q=yt(t,e))===null)throw yt(t)?/* @__PURE__ */ Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):/* @__PURE__ */ Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),m(`WebGLRenderer: `+e.message),e}function bt(){et=new Cd(q),et.init(),gt=new tg(q,et),tt=new fd(q,et,e,gt),H=new Eh(q,et),tt.reversedDepthBuffer&&g&&H.buffers.depth.setReversed(!0),P=q.createFramebuffer(),F=q.createFramebuffer(),I=q.createFramebuffer(),nt=new Ed(q),U=new lh,rt=new eg(q,et,H,U,tt,gt,nt),it=new Sd(A),at=new rd(q),_t=new ud(q,at),ot=new wd(q,at,nt,_t),W=new tf(q,ot,at,_t,nt),pt=new ef(q,tt,rt),dt=new pd(U),st=new ch(A,it,et,tt,_t,dt),ct=new og(A,U),lt=new ph,ut=new yh(et),ft=new ld(A,it,H,W,v,c),G=new Th(A,W,tt),vt=new sg(q,nt,tt,H),mt=new dd(q,et,nt),ht=new Td(q,et,nt),nt.programs=st.programs,A.capabilities=tt,A.extensions=et,A.properties=U,A.renderLists=lt,A.shadowMap=G,A.state=H,A.info=nt}y!==1009&&(k=new rf(y,t.width,t.height,s,r,a));let xt=new rg(A,q);function St(e){e.preventDefault(),d(`WebGLRenderer: Context Lost.`),j=!0}function Ct(){d(`WebGLRenderer: Context Restored.`),j=!1;let e=nt.autoReset,t=G.enabled,n=G.autoUpdate,r=G.needsUpdate,i=G.type;bt(),nt.autoReset=e,G.enabled=t,G.autoUpdate=n,G.needsUpdate=r,G.type=i}function wt(e){m(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial&&st.releaseShaderCache(e))})(e),U.remove(e)}(t)}function Et(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),!0===ye&&dt.setState(e,n,!1),!0===e.transparent&&e.side===2&&!1===e.forceSinglePass?(e.side=1,e.needsUpdate=!0,dn(e,t,r),e.side=0,e.needsUpdate=!0,dn(e,t,r),e.side=2):dn(e,t,r)}this.xr=xt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){xt.isPresenting?p(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),!0===r&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y!==1009){if(e){for(let t=0;t<e.length;t++)if(!0===e[t].isOutputPass){p(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}else m(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`)},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),H.viewport(z.copy(me).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),H.scissor(B.copy(he).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){H.setScissorTest(ge=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=b.has(t)}if(e){let e=L.texture.type,t=x.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,q.clearBufferuiv(q.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,q.clearBufferiv(q.COLOR,0,C))}else r|=q.COLOR_BUFFER_BIT}t&&(r|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&q.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),ft.dispose(),lt.dispose(),ut.dispose(),rt.dispose(),U.dispose(),it.dispose(),W.dispose(),ot.dispose(),_t.dispose(),vt.dispose(),st.dispose(),xt.dispose(),xt.removeEventListener(`sessionstart`,tn),xt.removeEventListener(`sessionend`,nn),rn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){!0!==t.isScene&&(t=we),rt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?A.outputColorSpace:!0===L.isXRRenderTarget?L.texture.colorSpace:R.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=!0===r.vertexColors&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L!==null&&!0!==L.isXRRenderTarget||(h=A.toneMapping));let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=E.state.lights;if(!0===ye&&(!0===be||e!==re)){let t=e===re&&r.id===ne;dt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&!1===v.batching?b=!0:i.isBatchedMesh||!0!==v.batching?i.isBatchedMesh&&!0===v.batchingColor&&i._colorsTexture===null||i.isBatchedMesh&&!1===v.batchingColor&&i._colorsTexture!==null||i.isInstancedMesh&&!1===v.instancing?b=!0:i.isInstancedMesh||!0!==v.instancing?i.isSkinnedMesh&&!1===v.skinning?b=!0:i.isSkinnedMesh||!0!==v.skinning?i.isInstancedMesh&&!0===v.instancingColor&&i.instanceColor===null||i.isInstancedMesh&&!1===v.instancingColor&&i.instanceColor!==null||i.isInstancedMesh&&!0===v.instancingMorph&&i.morphTexture===null||i.isInstancedMesh&&!1===v.instancingMorph&&i.morphTexture!==null||v.envMap!==l||!0===r.fog&&v.fog!==a?b=!0:v.numClippingPlanes===void 0||v.numClippingPlanes===dt.numPlanes&&v.numIntersection===dt.numIntersection?v.vertexAlphas!==u||v.vertexTangents!==d||v.morphTargets!==f||v.morphNormals!==p||v.morphColors!==m||v.morphTargetsCount!==_||v.numLightProbeGrids!==un(E.state.lightProbeGridArray)?b=!0:v.outputColorSpace===s&&v.toneMapping===h||(x=!0):b=!0:b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;!0!==b&&!0!==x||(S=!0===x?function(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=dn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):dn(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(H.useProgram(S.program)&&(D=T=C=!0),r.id!==ne&&(ne=r.id,T=!0),C||re!==e){H.buffers.depth.getReversed()&&!0!==e.reversedDepth&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(q,`projectionMatrix`,e.projectionMatrix),O.setValue(q,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(q,Se.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&O.setValue(q,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(q,`isOrthographic`,!0===e.isOrthographicCamera),re!==e&&(re=e,D=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(q,`sunShadowMap`,y.state.sunShadowMap,rt),y.state.directionalShadowMap.length>0&&O.setValue(q,`directionalShadowMap`,y.state.directionalShadowMap,rt),y.state.spotShadowMap.length>0&&O.setValue(q,`spotShadowMap`,y.state.spotShadowMap,rt),y.state.pointShadowMap.length>0&&O.setValue(q,`pointShadowMap`,y.state.pointShadowMap,rt)),i.isSkinnedMesh){O.setOptional(q,i,`bindMatrix`),O.setOptional(q,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(q,`boneTexture`,e.boneTexture,rt))}i.isBatchedMesh&&(O.setOptional(q,i,`batchingTexture`),O.setValue(q,`batchingTexture`,i._matricesTexture,rt),O.setOptional(q,i,`batchingIdTexture`),O.setValue(q,`batchingIdTexture`,i._indirectTexture,rt),O.setOptional(q,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(q,`batchingColorTexture`,i._colorsTexture,rt));let j=n.morphAttributes;if(j.position===void 0&&j.normal===void 0&&j.color===void 0||pt.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(q,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(lg===null&&(lg=new aa(cg,16,16,1030,1016),lg.name=`DFG_LUT`,lg.minFilter=1006,lg.magFilter=1006,lg.wrapS=1001,lg.wrapT=1001,lg.generateMipmaps=!1,lg.needsUpdate=!0),lg)),T){if(O.setValue(q,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&(P=D,(N=k).ambientLightColor.needsUpdate=P,N.lightProbe.needsUpdate=P,N.sunLights.needsUpdate=P,N.sunLightShadows.needsUpdate=P,N.directionalLights.needsUpdate=P,N.directionalLightShadows.needsUpdate=P,N.pointLights.needsUpdate=P,N.pointLightShadows.needsUpdate=P,N.spotLights.needsUpdate=P,N.spotLightShadows.needsUpdate=P,N.rectAreaLights.needsUpdate=P,N.hemisphereLights.needsUpdate=P),a&&!0===r.fog&&ct.refreshFogUniforms(k,a),ct.refreshMaterialUniforms(k,r,le,ce,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}dm.upload(q,fn(v),k,rt)}var N,P;if(r.isShaderMaterial&&!0===r.uniformsNeedUpdate&&(dm.upload(q,fn(v),k,rt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(q,`center`,i.center),O.setValue(q,`modelViewMatrix`,i.modelViewMatrix),O.setValue(q,`normalMatrix`,i.normalMatrix),O.setValue(q,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,S),vt.bind(n,S)}}return S}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(!0===r.wireframe){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f,h;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let g=mt;if(c!==null&&(h=at.get(c),(g=ht).setIndex(h)),i.isMesh)!0===r.wireframe?(H.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(q.LINES)):g.setMode(q.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(q.LINES):i.isLineLoop?g.setMode(q.LINE_LOOP):g.setMode(q.LINE_STRIP)}else i.isPoints?g.setMode(q.POINTS):i.isSprite&&g.setMode(q.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(q,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=ut.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),be=this.localClippingEnabled,ye=dt.init(this.clippingPlanes,be),!0===ye&&dt.setGlobalState(this.clippingPlanes,t),M!==null&&G.render(E.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function tn(){rn.stop()}function nn(){rn.start()}let rn=new nd;function an(e,t,n,r){if(!1===e.visible)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)!0===e.autoUpdate&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=W.update(e),a=e.material;a.visible&&T.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=W.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&T.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)an(i[e],t,n,r)}function on(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),!0===ye&&dt.setGlobalState(A.clippingPlanes,n),r&&H.viewport(z.copy(r)),i.length>0&&cn(i,t,n),a.length>0&&cn(a,t,n),o.length>0&&cn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function sn(e,t,n,r){if((!0===n.isScene?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new fe(1,1,{generateMipmaps:!0,type:e?lo:xa,minFilter:1008,samples:Math.max(4,tt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:R.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],o=r.viewport||z;i.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(ae),(oe=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),Te&&ft.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),!0===ye&&dt.setGlobalState(A.clippingPlanes,r),cn(e,n,r),rt.updateMultisampleRenderTarget(i),rt.updateRenderTargetMipmap(i),!1===et.has(`WEBGL_multisampled_render_to_texture`)){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ln(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}!0===e&&(rt.updateMultisampleRenderTarget(i),rt.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),A.toneMapping=u}function cn(e,t,n){let r=!0===t.isScene?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;!0===l.allowOverride&&r!==null&&(l=r),o.layers.test(n.layers)&&ln(o,t,n,s,l,c)}}function ln(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),!0===i.transparent&&i.side===2&&!1===i.forceSinglePass?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function un(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function dn(e,t,n){!0!==t.isScene&&(t=we);let r=U.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=st.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(e.isShaderMaterial||e.isRawShaderMaterial)&&!0!==e.clipping||(f.clippingPlanes=dt.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&!0===e.lights,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=un(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e){let t=U.get(e);return t.__readFormat===e.format&&t.__readType===e.type||(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}rn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){en=e,xt.setAnimationLoop(e),e===null?rn.stop():rn.start()},xt.addEventListener(`sessionstart`,tn),xt.addEventListener(`sessionend`,nn),this.render=function(e,t){if(t!==void 0&&!0!==t.isCamera)return void m(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);if(!0===j)return;M!==null&&M.renderStart(e,t);let n=!0===xt.enabled&&!0===xt.isPresenting,r=k!==null&&(L===null||n)&&k.begin(A,L);if(!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),t.parent===null&&!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),!0!==xt.enabled||!0!==xt.isPresenting||k!==null&&!1!==k.isCompositing()||(!0===xt.cameraAutoUpdate&&xt.updateCamera(t),t=xt.getCamera()),!0===e.isScene&&e.onBeforeRender(A,e,t,L),E=ut.get(e,O.length),E.init(t),E.state.textureUnits=rt.getTextureUnits(),O.push(E),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,2e3,t.reversedDepth),be=this.localClippingEnabled,ye=dt.init(this.clippingPlanes,be),T=lt.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,!0===xt.enabled&&!0===xt.isPresenting){let e=A.xr.getDepthSensingMesh();e!==null&&an(e,t,-1/0,A.sortObjects)}an(e,t,0,A.sortObjects),T.finish(),M!==null&&M.updateLights(E.state.lightsArray),!0===A.sortObjects&&T.sort(de,pe),(Te=!1===xt.enabled||!1===xt.isPresenting||!1===xt.hasDepthSensing())&&ft.addToRenderList(T,e),!0===this.info.autoReset&&this.info.reset(),!0===ye&&dt.beginShadows();let i=E.state.shadowsArray;if(G.render(i,e,t),!0===ye&&dt.endShadows(),!1===(r&&k.hasRenderPass())){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)sn(n,r,e,i[t]);Te&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];on(T,e,n,n.viewport)}}else r.length>0&&sn(n,r,e,t),Te&&ft.render(e),on(T,e,t)}L!==null&&te===0&&(rt.updateMultisampleRenderTarget(L),rt.updateRenderTargetMipmap(L)),r&&k.end(A),!0===e.isScene&&e.onAfterRender(A,e,t),_t.resetDefaultState(),ne=-1,re=null,O.pop(),O.length>0?(E=O[O.length-1],rt.setTextureUnits(E.state.textureUnits),!0===ye&&dt.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()},this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=!1===e.resolveDepthBuffer,!1===r.__autoAllocateDepthBuffer&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ee=t,te=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0)return H.bindFramebuffer(q.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),B.copy(e.scissor),ie=e.scissorTest,H.viewport(z),H.scissor(B),H.setScissorTest(ie),void(ne=-1);if(o.__webglFramebuffer===void 0)rt.setupRenderTarget(e);else if(o.__hasExternalTextures)rt.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);rt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&!1===rt.useMultisampledRTT(e)?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),B.copy(e.scissor),ie=e.scissorTest}else z.copy(me).multiplyScalar(le).floor(),B.copy(he).multiplyScalar(le).floor(),ie=ge;if(n!==0&&(r=P),H.bindFramebuffer(q.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(z),H.scissor(B),H.setScissorTest(ie),i){let r=U.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,t.__webglTexture,n)}ne=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!e||!e.isWebGLRenderTarget)return void m(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(q.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let u=mn(o);if(!1===u.__formatReadable)return void m(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);if(!1===u.__typeReadable)return void m(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&q.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=L===null?null:U.get(L).__webglFramebuffer;H.bindFramebuffer(q.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!e||!e.isWebGLRenderTarget)throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(q.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let d=mn(o);if(!1===d.__formatReadable)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!1===d.__typeReadable)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.bufferData(q.PIXEL_PACK_BUFFER,a.byteLength,q.STREAM_READ),q.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let p=L===null?null:U.get(L).__webglFramebuffer;H.bindFramebuffer(q.FRAMEBUFFER,p);let m=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await function(e,t,n){return new Promise(function(r,i){setTimeout(function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}},n)})}(q,m,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,a),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(f),q.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;rt.setTexture2D(e,0),q.copyTexSubImage2D(q.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(rt.setTexture3D(t,0),v=q.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(rt.setTexture2DArray(t,0),v=q.TEXTURE_2D_ARRAY):(rt.setTexture2D(t,0),v=q.TEXTURE_2D),H.activeTexture(q.TEXTURE0),H.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(q.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(q.UNPACK_ROW_LENGTH),b=H.getParameter(q.UNPACK_IMAGE_HEIGHT),x=H.getParameter(q.UNPACK_SKIP_PIXELS),S=H.getParameter(q.UNPACK_SKIP_ROWS),C=H.getParameter(q.UNPACK_SKIP_IMAGES);H.pixelStorei(q.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(q.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(q.UNPACK_SKIP_PIXELS,l),H.pixelStorei(q.UNPACK_SKIP_ROWS,u),H.pixelStorei(q.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(q.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.DEPTH_BUFFER_BIT,q.NEAREST);H.bindFramebuffer(q.READ_FRAMEBUFFER,null),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(q.READ_FRAMEBUFFER,F),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,I);for(let e=0;e<c;e++)w?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,n.__webglTexture,i),T?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,r.__webglTexture,a),i===0?T?q.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):q.copyTexSubImage2D(v,a,f,p,l,u,o,s):q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.COLOR_BUFFER_BIT,q.NEAREST);H.bindFramebuffer(q.READ_FRAMEBUFFER,null),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?q.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(q.UNPACK_ROW_LENGTH,y),H.pixelStorei(q.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(q.UNPACK_SKIP_PIXELS,x),H.pixelStorei(q.UNPACK_SKIP_ROWS,S),H.pixelStorei(q.UNPACK_SKIP_IMAGES,C),a===0&&!0===t.generateMipmaps&&!0===t.mipmapsAutoUpdate&&q.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&rt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?rt.setTextureCube(e,0):e.isData3DTexture?rt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?rt.setTexture2DArray(e,0):rt.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ee=0,te=0,L=null,H.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=R._getDrawingBufferColorSpace(e),t.unpackColorSpace=R._getUnpackColorSpace()}};const dg={robotSpeed:2.2,waveSpeedGrowth:.08,waveMin:3,waveMax:5,chainLenMin:3,chainLenMax:5,colorsMin:2,colorsMax:4,maxChain:9,matchCount:3,ballSpeed:28,magSize:5,fireDelay:.14,playerHp:3,invulnTime:1.2,knockback:9,waveDelay:2,playerSpeed:8,mouseSens:.0022,arrowTurn:2.2,freeLookScale:1.5,edgeZone:.1,edgeTurn:0,flank:.9,spawnMinDist:9,spawnMode:`around`,offscreenArrows:`on`,robotScale:.55,dashCharges:2,dashRecharge:1.5,dashSpeed:26,dashTime:.16,dashInvuln:.2,jumpCount:2,jumpSpeed:9,gravity:26,recoilKick:.03,finisherRange:3.2,finisherAmmo:3,touchLook:.0045,map:`test`,drones:`on`,throwers:`on`,hookRange:18,hookThrow:.08,hookStart:18,hookAccel:220,hookSpeed:42,hookFov:20,hookKeep:.45,hookPop:7,hookCone:.42,hookConeTouch:.62,punchTime:.16,punchReach:1.9,punchBounce:8,punchInvuln:.6,windupDist:6,coyoteTime:.1,jumpBuffer:.1,ledgeGrab:.4,droneOrbit:7,droneHeight:3,droneWarn:.6,droneDiveSpeed:17,droneCooldown:3.5,droneHover:3,droneHopSpeed:10,droneDizzy:5,throwerMin:8,throwerMax:14,throwerRange:24,throwWindup:.7,throwCooldown:3.6,catchRadius:1.5,catchSlow:.35,catchSlowTime:.35,lightningTargets:2,lightningRange:7,lightningLinks:4,bombRadius:6,bombDamage:2,aimAssist:`on`,assistMouse:1.5,assistMousePull:.65,assistTouch:4.5,assistTouchPull:1,meterPop:11,meterZap:6,meterFinish:24,meterCatch:20,meterBoom:18,meterHold:2.5,meterDecay:12,overdriveTime:5,overdriveFire:.55,overdriveTargets:2,insertMode:`hitPoint`,chainReaction:`on`,overflowMode:`reject`,autoFire:`hold`,preview:`on`,sound:`on`,adaptiveRes:`on`,mode:`campaign`,bossShotEvery:9,bossMortarEvery:12,bossAttackEvery:6,zoneTime:2.3,stopPop:.083,stopFist:.133,stopPart:.15,stopFinal:.233,stopSeries:.033,stopSeriesGap:.5,stopShake:.09,zoneRadius:3.4,minionEvery:9,bossCharges:2,pitMagnet:1.3,pitInvuln:1.5,endlessRest:7,endlessBossEvery:5},fg=[0xff2d4a,3107839,2480232,0xffe600,0xb44cff],pg=[`#ff2d4a`,`#2f6bff`,`#25d868`,`#ffe600`,`#b44cff`],mg={en:{title:`SCRAP POP`,over:(e,t)=>`The robots got you
Wave ${e} · score ${t}`,again:e=>e?`tap to restart`:`any key to restart`,wave:e=>`Wave ${e}`,invuln:`(invulnerable)`,hudWave:(e,t,n)=>`Wave ${e} · robots ${t} · score ${n}`,hudBall:e=>`Ball: ${e}`,lockHint:`click — hide cursor, Esc — show`,full:`FULL`,dropped:`BOTTOM DROPPED`,combo:e=>`COMBO x${e}!`,popped:e=>`POPPED x${e}`,hit:e=>`HIT! HP ${e}`,gone:e=>`${e} - no longer on the map, removed from the strip`,colors:[`red`,`blue`,`green`,`yellow`,`purple`],stunned:`STUNNED!`,pit:`Oil pit! -1 heart`,noTarget:`No target for the cable`,boomWord:`KA-BOOM!`,powWord:`POW!`,pvBomb:`BOMB!`,nice:`NICE`,brutal:`BRUTAL`,overkill:`OVERKILL`,promptHook:e=>e?`tap HOOK`:`F - HOOK`,promptPunch:e=>e?`tap PUNCH`:`F - PUNCH`,bHook:`HOOK`,rotate:`Rotate your phone`,rotateSub:`The game is paused. It plays in landscape.`,ammoPlus:e=>`+ ${e}`,prompt:e=>e?`tap FINISH`:`F - FINISH`,pvPop:(e,t)=>`POP x${e}${t>1?` · COMBO x${t}`:``}`,pvKill:`KILL`,pvGrow:e=>`+ ${e}`,pvFull:`FULL`,bFire:`FIRE`,bDash:`DASH`,bJump:`JUMP`,bSwap:`SWAP`,bFin:`PUNCH`,rainbow:`RAINBOW! ANY COLOUR`,rainbowHud:`RAINBOW`,gTime:e=>`time ≤ ${e}`,gGuard:()=>`at most 1 hit`,gChain:e=>`chain pops and blasts: ${e}+`,gDry:()=>`never fall in oil`,gPunch:e=>`cable punches: ${e}+`,gCatch:e=>`balls caught: ${e}+`,gShell:()=>`catch a cannon ball`,tShoot:e=>e?`Aim at the robot and tap FIRE`:`Aim at the robot and click`,tSwap:()=>`Wrong colour? Swap the ball`,tJump:()=>`Oil! Jump`,tJumpWide:()=>`Wide pit. Jump`,tJumpAgain:()=>`Again, in mid air`,tDash:()=>`Now DASH forward`,tCable:()=>`Stunned robot: finish it with the cable`,tGrapple:()=>`Blue hook: fly across the pit`,tCatch:()=>`Incoming ball: dash into it to catch`,tDrone:()=>`Drone diving: dash sideways`,tPlate:()=>`Armor is loose: rip it off`,tCore:()=>`Core exposed: finish it`,tSkip:`skip`,tutorAgain:`REPLAY TUTORIAL`,tutorReset:`Freeze tutorials are on again`,wipe:`RESET PROGRESS`,wipeAsk:`Reset your progress?`,wipeText:`Open levels, stars and records will be gone. This cannot be undone.`,wipeYes:`YES, RESET`,wipeNo:`CANCEL`,kSpace:`SPACE`,kSwap:`RMB / Q`,levelNames:[`Scrapyard`,`Container Port`,`Crane Court`,`Night Shift`,`THE COMPACTOR`],levelWord:e=>`Level ${e}`,levelDone:e=>`LEVEL ${e} CLEAR!`,lvlOver:e=>`The robots got you
Level ${e}`,paused:`PAUSE`,sMusic:`Music`,sSfx:`Sounds`,sShake:`Shake`,sFlash:`Flashes`,resume:`RESUME`,retry:`RETRY`,next:`NEXT ▶`,endless:`ENDLESS MODE`,campaign:`CAMPAIGN`,victory:`CRANE SCRAPPED!`,playAgain:`PLAY AGAIN`,sScore:`score`,sTime:`time`,sHurt:`hearts lost`,sStars:`stars`,sBoss:`boss rank`,bossName:`THE COMPACTOR`,bossStage:e=>[`Break both cannons!`,`Crack the armor!`,`Destroy the core!`][e-1],stageWord:e=>`STAGE ${e}!`,cannonDown:`CANNON DOWN!`,chargeLeft:e=>e===1?`LAST CHARGE!`:`CRACKED! ${e} LEFT`,plateLoose:`ARMOR LOOSE! HOOK IT`,plateRipped:`RIPPED OFF!`,coreOpen:`CORE EXPOSED! HOOK IT`,hShoot:e=>e?`Tap FIRE: match the colour, 3 pop!`:`Click to shoot: match the colour, 3 pop!`,hSwap:e=>e?`SWAP changes the ball`:`Right click / Q swaps the ball`,hBomb:()=>`Pop balls next to the BOMB`,hJump:e=>e?`JUMP twice to clear the oil`:`Space twice to clear the oil`,hDash:e=>e?`Wide gap: JUMP, JUMP, then DASH`:`Wide gap: Space, Space, then Shift`,hCable:e=>e?`Look at the stunned robot, tap HOOK`:`Look at the stunned robot, press F`,hHook:e=>e?`Look at a blue hook, tap HOOK`:`Look at a blue hook, press F`,hCatch:e=>e?`DASH into the thrown ball to catch it`:`Shift into the thrown ball to catch it`,hDrone:e=>e?`Drone! DASH sideways`:`Drone! Shift sideways`,hBoss1:()=>`Pop the columns under both cannons`,hBoss2:()=>`Pop the locks on the armor`,hPlate:e=>e?`Armor is loose: HOOK and rip it off`:`Armor is loose: F and rip it off`,hBoss3:()=>`Leave the core with ONE colour`,hFinal:e=>e?`HOOK the core. Finish it!`:`F on the core. Finish it!`,warnZone:e=>e?`MOVE! DASH!`:`MOVE! Shift!`,goOn:`GO ▲`,goBack:`TURN BACK ▼`},ru:{title:`ХЛАМ ХЛОП`,over:(e,t)=>`Роботы добрались
Волна ${e} · счёт ${t}`,again:e=>e?`тап — заново`:`любая клавиша — заново`,wave:e=>`Волна ${e}`,invuln:`(неуязвим)`,hudWave:(e,t,n)=>`Волна ${e} · роботов ${t} · счёт ${n}`,hudBall:e=>`Шар: ${e}`,lockHint:`клик — спрятать курсор, Esc — показать`,full:`ПОЛНО`,dropped:`ВЫПАЛ НИЗ`,combo:e=>`КОМБО x${e}!`,popped:e=>`ЛОПНУЛИ x${e}`,hit:e=>`УДАР! HP ${e}`,gone:e=>`${e} — больше нет на карте, убран из ленты`,colors:[`красный`,`синий`,`зелёный`,`жёлтый`,`фиолетовый`],stunned:`ОГЛУШЁН!`,pit:`Масляная яма! −1 сердце`,noTarget:`Тросу не за что цепляться`,boomWord:`БА-БАХ!`,powWord:`ХРЯСЬ!`,pvBomb:`БА-БАХ!`,nice:`НЕПЛОХО`,brutal:`ЖЁСТКО`,overkill:`РАЗНОС`,promptHook:e=>e?`тап — ТРОС`:`F — ТРОС`,promptPunch:e=>e?`тап — УДАР`:`F — УДАР`,bHook:`ТРОС`,rotate:`Поверните телефон`,rotateSub:`Игра на паузе. Играть — в горизонтали.`,ammoPlus:e=>`+ ${e}`,prompt:e=>e?`тап — ДОБИТЬ`:`F — ДОБИТЬ`,pvPop:(e,t)=>`ЛОПНЕТ x${e}${t>1?` · КОМБО x${t}`:``}`,pvKill:`УБЬЁТ`,pvGrow:e=>`+ ${e}`,pvFull:`ПОЛНО`,bFire:`ОГОНЬ`,bDash:`ДЭШ`,bJump:`ПРЫЖОК`,bSwap:`ОБМЕН`,bFin:`УДАР`,rainbow:`РАДУГА! ЛЮБОЙ ЦВЕТ`,rainbowHud:`РАДУГА`,gTime:e=>`время ≤ ${e}`,gGuard:()=>`не больше 1 удара`,gChain:e=>`цепные лопания и взрывы: ${e}+`,gDry:()=>`ни разу в масло`,gPunch:e=>`ударов тросом: ${e}+`,gCatch:e=>`поймано шаров: ${e}+`,gShell:()=>`поймай шар пушки`,tShoot:e=>e?`Наведись на робота и жми ОГОНЬ`:`Наведись на робота и кликни`,tSwap:()=>`Не тот цвет? Поменяй шар`,tJump:()=>`Масло! Прыгай`,tJumpWide:()=>`Широкая яма. Прыгай`,tJumpAgain:()=>`Ещё раз, прямо в воздухе`,tDash:()=>`Теперь ДЭШ вперёд`,tCable:()=>`Робот оглушён: добей его тросом`,tGrapple:()=>`Голубой крюк: лети через яму`,tCatch:()=>`Летит шар: дэш навстречу — и он твой`,tDrone:()=>`Дрон пикирует: дэш в сторону`,tPlate:()=>`Плита отошла: вырви её тросом`,tCore:()=>`Ядро открыто: добей тросом`,tSkip:`пропустить`,tutorAgain:`ОБУЧЕНИЕ ЗАНОВО`,tutorReset:`Подсказки с паузой включены заново`,wipe:`СБРОСИТЬ ПРОГРЕСС`,wipeAsk:`Точно сбросить прогресс?`,wipeText:`Открытые уровни, звёзды и рекорды пропадут. Вернуть их не получится.`,wipeYes:`ДА, СБРОСИТЬ`,wipeNo:`ОТМЕНА`,kSpace:`ПРОБЕЛ`,kSwap:`ПКМ / Q`,levelNames:[`Свалка`,`Контейнерный порт`,`Крановый двор`,`Ночная смена`,`МУСОРОДАВ`],levelWord:e=>`Уровень ${e}`,levelDone:e=>`УРОВЕНЬ ${e} ПРОЙДЕН!`,lvlOver:e=>`Роботы добрались
Уровень ${e}`,paused:`ПАУЗА`,sMusic:`Музыка`,sSfx:`Звуки`,sShake:`Тряска`,sFlash:`Вспышки`,resume:`ПРОДОЛЖИТЬ`,retry:`ЕЩЁ РАЗ`,next:`ДАЛЬШЕ ▶`,endless:`БЕСКОНЕЧНЫЙ РЕЖИМ`,campaign:`КАМПАНИЯ`,victory:`КРАН РАЗОБРАН!`,playAgain:`ЕЩЁ РАЗ`,sScore:`очки`,sTime:`время`,sHurt:`потеряно ♥`,sStars:`звёзды`,sBoss:`оценка босса`,bossName:`МУСОРОДАВ`,bossStage:e=>[`Сломай обе пушки!`,`Вскрой броню!`,`Уничтожь ядро!`][e-1],stageWord:e=>`СТАДИЯ ${e}!`,cannonDown:`ПУШКА СБИТА!`,chargeLeft:e=>e===1?`ПОСЛЕДНИЙ ЗАРЯД!`:`ТРЕСНУЛО! ОСТАЛОСЬ ${e}`,plateLoose:`БРОНЯ ОТОШЛА! ТРОС`,plateRipped:`ВЫРВАНО!`,coreOpen:`ЯДРО ОТКРЫТО! ТРОС`,hShoot:e=>e?`Жми ОГОНЬ: свой цвет, три подряд лопаются!`:`Клик — стрелять: свой цвет, три подряд лопаются!`,hSwap:e=>e?`ОБМЕН меняет шар`:`ПКМ / Q меняет шар`,hBomb:()=>`Лопни шары рядом с БОМБОЙ`,hJump:e=>e?`ПРЫЖОК два раза — через масло`:`Space два раза — через масло`,hDash:e=>e?`Широко: ПРЫЖОК, ПРЫЖОК и ДЭШ`:`Широко: Space, Space и Shift`,hCable:e=>e?`Наведись на оглушённого и жми ТРОС`:`Наведись на оглушённого и жми F`,hHook:e=>e?`Наведись на голубой крюк и жми ТРОС`:`Наведись на голубой крюк и жми F`,hCatch:e=>e?`ДЭШ в летящий шар — поймаешь`:`Shift в летящий шар — поймаешь`,hDrone:e=>e?`Дрон! ДЭШ в сторону`:`Дрон! Shift в сторону`,hBoss1:()=>`Лопай столбики под обеими пушками`,hBoss2:()=>`Лопай замки на броне`,hPlate:e=>e?`Плита отошла: ТРОС и вырви её`:`Плита отошла: F и вырви её`,hBoss3:()=>`Оставь на ядре ОДИН цвет`,hFinal:e=>e?`ТРОС в ядро. Добивай!`:`F в ядро. Добивай!`,warnZone:e=>e?`УХОДИ! ДЭШ!`:`УХОДИ! Shift!`,goOn:`ВПЕРЁД ▲`,goBack:`РАЗВЕРНИСЬ ▼`}};let hg=`en`;try{hg=localStorage.getItem(`rmf-lang`)||``}catch{hg=``}hg!==`ru`&&hg!==`en`&&(hg=/^ru/i.test(navigator.language||``)?`ru`:`en`);const gg=()=>hg,Q=(e,...t)=>{let n=mg[hg][e]??mg.en[e]??e;return typeof n==`function`?n(...t):n},_g=e=>mg[hg].colors[e],vg=44100,yg=(e,t,n,r={})=>({dur:e,peak:t,play:n,vary:.04,gap:.035,voices:3,...r}),bg={shot:yg(.14,-11,e=>{e.tone(`square`,620,120,0,.09,.5,{lp:3200}),e.noise(0,.05,.45,`highpass`,2400),e.tone(`sine`,180,60,0,.1,.7)},{vary:.09}),clank:yg(.14,-10,e=>{e.tone(`square`,640,420,0,.06,.35,{lp:4e3}),e.tone(`sine`,1720,1690,0,.11,.25),e.tone(`sine`,2630,2600,0,.08,.16),e.noise(0,.035,.4,`highpass`,3e3)},{vary:.08}),reject:yg(.22,-10,e=>{e.tone(`square`,180,150,0,.09,.5,{lp:1400}),e.tone(`square`,150,120,.09,.11,.5,{lp:1200}),e.noise(0,.04,.25,`bandpass`,1500)}),swap:yg(.12,-12,e=>{e.tone(`square`,1900,1100,0,.03,.4,{lp:5e3}),e.tone(`square`,1300,800,.055,.04,.35,{lp:4e3})}),pop:yg(.24,-6,e=>{e.tone(`triangle`,392,784,0,.12,.9,{glide:.07}),e.tone(`sine`,784,1568,.015,.14,.35,{glide:.08}),e.noise(0,.05,.5,`bandpass`,2200,4200),e.tone(`sine`,1175,1175,.07,.15,.22)},{vary:0,voices:4}),zap:yg(.24,-7,e=>{e.tone(`sawtooth`,2100,260,0,.16,.45,{lp:6e3}),e.tone(`square`,1450,190,.02,.15,.25,{lp:5e3}),e.noise(0,.12,.5,`highpass`,3600),e.noise(.1,.07,.35,`bandpass`,5200)},{vary:.06,gap:.06}),boom:yg(.9,-2.5,e=>{let t=e.shaper(2.4);e.tone(`sine`,140,30,0,.62,1,{to:t}),e.tone(`sawtooth`,90,28,0,.45,.45,{lp:700,to:t}),e.noise(0,.6,.9,`lowpass`,2600,160,{to:t}),e.noise(0,.07,.7,`highpass`,1800),e.noise(.18,.55,.22,`bandpass`,900,300)},{gap:.09,voices:2}),rope:yg(.2,-8,e=>{e.noise(0,.11,.5,`bandpass`,1200,5200),e.tone(`sawtooth`,380,1700,0,.11,.3,{lp:4500}),e.tone(`sine`,900,2400,.03,.12,.2)}),taut:yg(.24,-8,e=>{e.tone(`square`,1500,620,0,.06,.45,{lp:4e3}),e.tone(`triangle`,240,236,0,.2,.7),e.tone(`triangle`,363,360,0,.14,.4),e.noise(0,.03,.5,`highpass`,2600)}),fly:yg(.55,-7,e=>{e.noise(0,.5,.9,`bandpass`,420,2600,{attack:.18,q:1.2}),e.tone(`sawtooth`,150,660,0,.45,.22,{lp:1800,attack:.08})}),wind:yg(.34,-10,e=>{e.tone(`triangle`,200,660,0,.3,.6,{attack:.05}),e.noise(0,.26,.3,`bandpass`,600,1900,{attack:.14})}),punch:yg(.5,-1.5,e=>{let t=e.shaper(2.2);e.tone(`sine`,190,38,0,.3,1,{to:t}),e.tone(`square`,240,50,0,.16,.45,{lp:900,to:t}),e.noise(0,.15,.9,`lowpass`,2400,300,{to:t}),e.noise(0,.035,.85,`bandpass`,2600),e.tone(`square`,2300,520,0,.05,.2,{lp:5e3}),e.tone(`sine`,72,40,.03,.4,.55)},{voices:2}),rip:yg(.7,-3,e=>{let t=e.shaper(1.8);e.tone(`sawtooth`,170,40,0,.34,.5,{lp:900,to:t}),e.noise(0,.3,.6,`bandpass`,1800,420,{to:t}),[[0,1180],[.07,830],[.13,1420],[.21,650],[.3,1010]].forEach(([t,n],r)=>{e.tone(`triangle`,n,n*.93,t,.14-r*.012,.4),e.noise(t,.03,.35,`highpass`,3e3)})},{voices:2}),kill:yg(.45,-4,e=>{e.noise(0,.24,.85,`lowpass`,3200,420),e.tone(`sine`,150,46,0,.2,.9),[[.02,920],[.08,610],[.16,1240],[.23,740]].forEach(([t,n])=>{e.tone(`triangle`,n,n*.95,t,.1,.35)})},{vary:.1,gap:.06}),pick:yg(.14,-12,e=>{e.tone(`sine`,740,1480,0,.08,.8),e.tone(`triangle`,1110,2220,.04,.08,.3)},{vary:.08,gap:.05}),jump:yg(.18,-13,e=>{e.tone(`sine`,250,520,0,.11,.8),e.noise(0,.09,.3,`bandpass`,700,1600,{attack:.02})},{vary:.07}),jump2:yg(.2,-12,e=>{e.tone(`sine`,390,820,0,.12,.7),e.noise(0,.13,.5,`bandpass`,1200,3400,{attack:.02})},{vary:.07}),land:yg(.24,-9,e=>{e.tone(`sine`,140,55,0,.12,.9),e.noise(0,.13,.7,`lowpass`,900,240),e.noise(0,.03,.2,`bandpass`,2e3)},{vary:.08}),step:yg(.09,-21,e=>{e.noise(0,.05,.8,`lowpass`,1100,420),e.tone(`sine`,120,70,0,.05,.5)},{vary:.18,gap:.12,voices:2}),dash:yg(.32,-8,e=>{e.noise(0,.24,.9,`bandpass`,600,4200,{attack:.02,q:1.1}),e.tone(`sawtooth`,220,760,0,.17,.2,{lp:2400})},{vary:.07}),bounce:yg(.34,-9,e=>{e.tone(`sine`,150,640,0,.26,.9,{glide:.16}),e.tone(`triangle`,300,1280,0,.18,.25,{glide:.14})}),hurt:yg(.55,-2,e=>{let t=e.shaper(2.6);e.tone(`sawtooth`,220,62,0,.34,.8,{lp:1600,to:t}),e.tone(`square`,311,92,0,.3,.5,{lp:2e3,to:t}),e.tone(`sine`,98,44,0,.42,.9,{to:t}),e.noise(0,.12,.6,`lowpass`,3e3,500,{to:t})},{gap:.1,voices:2,vary:.02}),stun:yg(.34,-11,e=>{[0,.08,.16].forEach((t,n)=>e.tone(`square`,980-n*120,620-n*110,t,.09,.4,{lp:3200})),e.tone(`sine`,1960,900,0,.3,.2)},{gap:.08}),warn:yg(.52,-6,e=>{[0,.17,.34].forEach(t=>{e.tone(`square`,1100,1100,t,.11,.55,{lp:3400,hold:.07}),e.tone(`square`,740,740,t,.11,.3,{lp:3e3,hold:.07})})},{vary:0,gap:.3,voices:2}),drone:yg(.5,-17,e=>{e.tone(`sawtooth`,178,186,0,.46,.45,{lp:1500,attack:.12,hold:.2}),e.tone(`sawtooth`,193,184,0,.46,.45,{lp:1500,attack:.12,hold:.2}),e.noise(0,.44,.2,`bandpass`,2600,2900,{attack:.15})},{vary:.05,gap:.2,voices:2}),dive:yg(.55,-7,e=>{e.tone(`sawtooth`,960,220,0,.48,.5,{lp:3400}),e.tone(`sawtooth`,985,232,0,.48,.3,{lp:3400}),e.noise(0,.42,.45,`bandpass`,3e3,800,{attack:.1})},{gap:.2}),throw:yg(.3,-10,e=>{e.tone(`triangle`,320,140,0,.2,.8),e.noise(0,.2,.5,`bandpass`,1800,500,{attack:.03})},{vary:.08}),catch:yg(.4,-6,e=>{e.tone(`triangle`,660,1320,0,.11,.8,{glide:.05}),e.tone(`triangle`,990,1980,.07,.18,.6,{glide:.05}),e.tone(`sine`,2640,2640,.12,.24,.25),e.noise(0,.04,.4,`highpass`,4e3)}),heal:yg(.55,-8,e=>{[523,659,784,1047].forEach((t,n)=>{e.tone(`sine`,t,t,n*.07,.24,.55),e.tone(`triangle`,t*2,t*2,n*.07,.14,.12)})},{vary:0}),power:yg(.75,-5,e=>{[392,494,587,784,988].forEach((t,n)=>e.tone(`square`,t,t*1.01,n*.06,.22,.35,{lp:3600})),e.tone(`sawtooth`,98,392,0,.5,.4,{lp:1200}),e.noise(.1,.55,.3,`highpass`,1500,6e3,{attack:.2})},{vary:0}),tier:yg(.42,-7,e=>{[587,740,880].forEach((t,n)=>{e.tone(`square`,t,t,n*.07,.16,.4,{lp:4200}),e.tone(`square`,t*1.5,t*1.5,n*.07,.12,.16,{lp:5e3})})},{vary:0}),spawn:yg(.4,-13,e=>{e.noise(0,.3,.5,`lowpass`,300,1800,{attack:.12}),e.tone(`square`,90,210,0,.28,.4,{lp:900,attack:.05})},{gap:.15,voices:2}),slam:yg(.6,-3,e=>{let t=e.shaper(2);e.tone(`sine`,120,34,0,.42,1,{to:t}),e.noise(0,.36,.8,`lowpass`,1800,180,{to:t}),e.tone(`triangle`,420,390,.02,.2,.25),e.noise(0,.05,.5,`bandpass`,2200)},{gap:.08,voices:2}),break:yg(.8,-2.5,e=>{let t=e.shaper(2.4);e.tone(`sine`,160,36,0,.45,.9,{to:t}),e.noise(0,.4,.8,`bandpass`,2400,300,{to:t}),[[0,520],[.09,1330],[.17,410],[.28,960],[.4,700]].forEach(([t,n])=>{e.tone(`square`,n,n*.9,t,.16,.28,{lp:3800}),e.noise(t,.035,.35,`highpass`,2600)})},{gap:.15,voices:2}),pit:yg(.6,-6,e=>{e.tone(`sine`,520,70,0,.45,.8),e.noise(.12,.4,.7,`lowpass`,1200,200,{attack:.04}),e.tone(`sine`,90,140,.22,.14,.5)},{vary:.02}),wave:yg(.75,-7,e=>{[[0,392],[.14,523],[.28,784]].forEach(([t,n])=>{e.tone(`sawtooth`,n,n,t,t===.28?.42:.14,.35,{lp:2600,hold:.06}),e.tone(`sawtooth`,n*1.005,n*1.005,t,t===.28?.42:.14,.25,{lp:2600,hold:.06})}),e.noise(.28,.3,.25,`highpass`,5e3)},{vary:0,gap:.5,voices:1}),win:yg(1.5,-5,e=>{[[0,523],[.13,659],[.26,784],[.42,1047]].forEach(([t,n],r)=>{e.tone(`square`,n,n,t,r===3?.9:.16,.3,{lp:3800,hold:r===3?.4:.05}),e.tone(`triangle`,n/2,n/2,t,r===3?.9:.16,.45,{hold:r===3?.4:.05})}),[659,784].forEach(t=>e.tone(`square`,t,t,.42,.9,.16,{lp:3400,hold:.4})),e.noise(.42,.7,.25,`highpass`,5500)},{vary:0,gap:1,voices:1}),lose:yg(1.2,-6,e=>{[[0,392],[.2,330],[.4,262],[.62,196]].forEach(([t,n],r)=>e.tone(`sawtooth`,n,n*.96,t,r===3?.55:.22,.45,{lp:1500,hold:.08})),e.tone(`sine`,98,49,.62,.55,.6)},{vary:0,gap:1,voices:1}),ui:yg(.08,-14,e=>{e.tone(`square`,880,1320,0,.05,.4,{lp:4e3})},{vary:.03})};function xg(e,t=64,n=441){for(let n=0;n<t&&n<e.length;n++)e[n]*=n/t;for(let t=0;t<n&&t<e.length;t++)e[e.length-1-t]*=t/n}async function Sg(e){let t=bg[e],n=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,Math.ceil(t.dur*vg),vg),r=[...e].reduce((e,t)=>e*31+t.charCodeAt(0),7);t.play(function(e,t,n){let r=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(n),i=e.createBuffer(1,vg*2,vg),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=r()*2-1;let o=(t,n,r,i=.003,a=0)=>{let o=e.createGain();return o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(r,t+i),a>0&&o.gain.setValueAtTime(r,t+i+a),o.gain.exponentialRampToValueAtTime(Math.max(1e-4,r*.002),t+n),o.gain.linearRampToValueAtTime(0,t+n+.008),o},s=(t,n,r=.7)=>{let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i};return{tone:(n,r,i,a,c,l,u={})=>{let d=e.createOscillator(),f=o(a,c,l,u.attack,u.hold);d.type=n,d.frequency.setValueAtTime(r,a),i!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(20,i),a+(u.glide??c)),u.detune&&(d.detune.value=u.detune);let p=d;if(u.lp){let e=s(`lowpass`,u.lp,u.q??.8);p.connect(e),p=e}p.connect(f).connect(u.to??t),d.start(a),d.stop(a+c+.02)},noise:(n,a,c,l,u,d=u,f={})=>{let p=e.createBufferSource(),m=s(l,u,f.q??.8),h=o(n,a,c,f.attack,f.hold);p.buffer=i,p.loop=!0,m.frequency.setValueAtTime(u,n),d!==u&&m.frequency.exponentialRampToValueAtTime(d,n+a),p.connect(m).connect(h).connect(f.to??t),p.start(n,r()*1.5),p.stop(n+a+.02)},shaper:(n,r=t)=>{let i=e.createWaveShaper(),a=/* @__PURE__ */ new Float32Array(1024);for(let e=0;e<1024;e++){let t=e/1023*2-1;a[e]=Math.tanh(t*n)/Math.tanh(n)}return i.curve=a,i.connect(r),i},filt:s,rnd:r}}(n,n.destination,r));let i=await n.startRendering(),a=i.getChannelData(0),o=(e=>10**(e/20))(t.peak)/(function(e){let t=0;for(let n=0;n<e.length;n++){let r=Math.abs(e[n]);r>t&&(t=r)}return t}(a)||1);for(let e=0;e<a.length;e++)a[e]*=o;return xg(a),i}const Cg=/* @__PURE__ */ `shot.clank.reject.swap.pop.zap.boom.rope.taut.fly.wind.punch.rip.kill.pick.jump.jump2.land.step.dash.bounce.hurt.stun.warn.drone.dive.throw.catch.heal.power.tier.spawn.slam.break.pit.wave.win.lose.ui`.split(`.`),wg={main:58.76598639455782,boss:49.655102040816324},Tg=`rmf-settings`,Eg={music:.8,sfx:1,shake:1,flash:.7,mute:!1};try{let e=JSON.parse(localStorage.getItem(Tg)||`null`);if(e&&typeof e==`object`){for(let t of[`music`,`sfx`,`shake`,`flash`])Number.isFinite(e[t])&&(Eg[t]=Math.max(0,Math.min(1,e[t])));Eg.mute=!!e.mute}}catch{Eg.mute=!1}function e_(e,t){Eg[e]=t;try{localStorage.setItem(Tg,JSON.stringify(Eg))}catch{return!1}return!0}const t_=[0,3,7],n_=[.8,.88,.95,1],r_=/* @__PURE__ */ new Set([`kill`,`rip`,`punch`,`break`]),i_=[6500,9500,14e3,18e3],a_=[0,2,4,7,9,12,14,16,19,21,24];function o_(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=s_(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=s_(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function s_(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new En(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function c_(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=/* @__PURE__ */ new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,l_(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>l_(e,c,l));return h.setIndex(u),h}function l_(e,t,n=/* @__PURE__ */ new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}const u_=new N(-.5,.2,-.84).normalize(),d_=A.clamp,f_={uRes:{value:new j(1280,720)},uPx:{value:2.2},uDot:{value:5},uInk:{value:new K(1314847)},uHaze:{value:new K(0xe8905a)}},p_=e=>{let t=new K(e);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`};function m_(e={}){let t=new sl({color:e.color??0xffffff,vertexColors:!!e.vc,emissive:e.emissive??0,emissiveIntensity:e.ei??1,transparent:!!e.transparent,opacity:e.opacity??1,depthWrite:e.depthWrite??!0}),n=!!e.ball,r=n?`0.3`:`0.85`;return t.onBeforeCompile=e=>{e.uniforms.uDot=f_.uDot,e.uniforms.uInk=f_.uInk,e.fragmentShader=e.fragmentShader.replace(`#include <gradientmap_pars_fragment>`,`
uniform float uDot;
vec3 getGradientIrradiance(vec3 normal, vec3 lightDirection) {
  float d = dot(normal, lightDirection);
  float f = fwidth(d) + 0.001;
  float a = smoothstep(-0.05 - f, -0.05 + f, d);
  float b = smoothstep(0.5 - f, 0.5 + f, d);
  return vec3(0.5 * a + 0.5 * b);
}
`+(n?`uniform vec3 uInk;
`:``)).replace(`#include <opaque_fragment>`,`
{
  float lo = dot(outgoingLight, vec3(0.3333));
  float ld = dot(diffuseColor.rgb, vec3(0.3333)) + 0.0001;
  float inSh = 1.0 - smoothstep(0.55, 0.68, lo / ld);
  vec2 gp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot;
  float dm = step(length(fract(gp) - 0.5), 0.34 * inSh + 0.0001) * inSh;
  outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.5, 0.46, 0.7), dm * DOTAMT);
}
`.replace(`DOTAMT`,r)+(n?`
{
  vec3 V = normalize(vViewPosition);
  float fr = 1.0 - abs(dot(normal, V));
  float hl = smoothstep(0.95, 0.962, dot(normal, normalize(vec3(-0.5, 0.62, 0.6))));
  outgoingLight = mix(outgoingLight, vec3(1.0), hl * 0.92);
  outgoingLight = mix(outgoingLight, uInk, smoothstep(0.5, 0.56, fr));
}
`:``)+`#include <opaque_fragment>`)},t.customProgramCacheKey=()=>n?`toonB`:`toon`,t}const h_=new al({side:1,uniforms:{uPx:f_.uPx,uRes:f_.uRes,uInk:f_.uInk,uHaze:f_.uHaze},vertexShader:`
    uniform float uPx; uniform vec2 uRes;
    varying float vD;
    void main() {
      vec4 p = vec4(position, 1.0);
      vec3 n0 = normal;
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
        n0 = mat3(instanceMatrix) * n0;
      #endif
      vec4 c = projectionMatrix * modelViewMatrix * p;
      vec3 n = normalMatrix * n0;
      vec2 d = (projectionMatrix * vec4(n, 0.0)).xy;
      float l = length(d);
      d = l > 1e-5 ? d / l : vec2(0.0);
      float px = uPx * clamp(14.0 / max(c.w, 0.1), 0.5, 1.4);
      c.xy += d * px * 2.0 / uRes * c.w;
      vD = c.w;
      gl_Position = c;
    }`,fragmentShader:`
    uniform vec3 uInk; uniform vec3 uHaze;
    varying float vD;
    void main() {
      gl_FragColor = vec4(mix(uInk, uHaze * 0.45, clamp((vD - 30.0) / 90.0, 0.0, 0.6)), 1.0);
      #include <colorspace_fragment>
    }`}),g_=e=>new al({transparent:!0,depthWrite:!1,side:2,uniforms:{uInk:f_.uInk},defines:{HORIZ:+!!e},vertexShader:`
    varying vec3 vN; varying vec3 vV;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vN = normalMatrix * normal;
      vV = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform vec3 uInk;
    varying vec3 vN; varying vec3 vV;
    void main() {
      vec3 N = normalize(vN);
      vec3 V = normalize(vV);
      float fr = 1.0 - abs(dot(N, V));
      if (!gl_FrontFacing) {
        vec3 back = vec3(0.012, 0.01, 0.03);
        gl_FragColor = vec4(back, 0.58 - 0.2 * fr);
      } else {
        #if HORIZ
          float s = N.y;
        #else
          float s = -N.x;
        #endif
        float st = step(0.42, s) * step(s, 0.58) + step(0.66, s) * step(s, 0.7);
        float edge = smoothstep(0.78, 0.92, fr);
        vec3 col = mix(vec3(0.75, 0.9, 1.0), uInk, edge);
        float a = max(max(st * 0.75, edge * 0.95), smoothstep(0.55, 0.8, fr) * 0.32);
        gl_FragColor = vec4(mix(col, vec3(1.0), st * 0.8), a);
      }
      #include <colorspace_fragment>
    }`}),__=g_(!1),v_=g_(!0),y_=fg.map(e=>m_({color:e,emissive:e,ei:.3,ball:!0})),b_=fg.map(e=>m_({color:e,emissive:e,ei:1.3,ball:!0})),x_=fg.map(e=>m_({color:e,emissive:e,ei:.6,ball:!0})),S_=fg.map(e=>m_({color:e,emissive:e,ei:.3,ball:!0})),C_=fg.map(e=>m_({color:e,emissive:e,ei:.9,ball:!0})),w_=fg.map(e=>m_({color:e,emissive:e,ei:.8,ball:!0,transparent:!0,opacity:.62,depthWrite:!1})),T_=m_({color:8947848,emissive:4473924,ball:!0,transparent:!0,opacity:.5,depthWrite:!1}),E_=()=>m_({vc:!0}),e1=new V,t1=new M,n1=new we,r1=new N,i1=new N,a1=new K,o1=new K,s1=new K,c1=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},l1=e=>e*e*(3-2*e);function u1(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=l1(e-r),s=l1(t-i),c=l1(n-a),l=(e,t,n)=>e+(t-e)*n;return l(l(l(c1(r,i,a),c1(r+1,i,a),o),l(c1(r,i+1,a),c1(r+1,i+1,a),o),s),l(l(c1(r,i,a+1),c1(r+1,i,a+1),o),l(c1(r,i+1,a+1),c1(r+1,i+1,a+1),o),s),c)}function d1(e,t,n={}){let r=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&r.deleteAttribute(e);let i=n.p??[0,0,0],a=n.r??[0,0,0],o=n.s??[1,1,1];e1.compose(r1.set(i[0],i[1],i[2]),t1.setFromEuler(n1.set(a[0],a[1],a[2])),i1.set(o[0],o[1],o[2])),r.applyMatrix4(e1);let s=r.attributes.position,c=s.count;if(n.dent){for(let e=0;e<c;e++){let t=s.getX(e),r=s.getY(e),i=s.getZ(e);s.setXYZ(e,t+(u1(t*3+5,r*3,i*3)-.5)*n.dent,r+(u1(t*3,r*3+7,i*3)-.5)*n.dent,i+(u1(t*3,r*3,i*3+11)-.5)*n.dent)}n.flat&&r.computeVertexNormals()}let l=new Float32Array(c*3);s1.set(t),o1.set(n.rustColor??0x9a4a24);let u=n.jit??.1,d=n.rust??0,f=n.seed??0,p=n.grime??0;for(let e=0;e<c;e++){let t=s.getX(e),r=s.getY(e),i=s.getZ(e);if(n.fn?a1.set(n.fn(t,r,i)):a1.copy(s1),a1.multiplyScalar(1+u*(u1(t*4+f,r*4,i*4)*2-1)),d>0){let e=d*d_((u1(t*1.9+f*3.1,r*1.9+9,i*1.9)-.5)/.12,0,1);a1.lerp(o1,e)}p>0&&a1.multiplyScalar(1-p*d_(1-r/(n.grimeH??1.2),0,1)),l[e*3]=a1.r,l[e*3+1]=a1.g,l[e*3+2]=a1.b}return r.setAttribute(`color`,new En(l,3)),r}var f1=class{constructor(){this.fills=[],this.hulls=[]}add(e,t,n={}){let r=d1(e,t,n);if(this.fills.push(r),n.hull!==!1){let e=new mr;e.setAttribute(`position`,r.getAttribute(`position`)),this.hulls.push(e)}return this}addHull(e,t={}){let n=d1(e,0xffffff,t),r=new mr;return r.setAttribute(`position`,n.getAttribute(`position`)),this.hulls.push(r),this}build(){let e=o_(this.fills),t=c_(o_(this.hulls),.002);return t.computeVertexNormals(),e.computeBoundingSphere(),t.computeBoundingSphere(),this.fills.forEach(e=>e.dispose()),{fill:e,hull:t}}};function p1(e,t,n=!0){let r=new G,i=new J(e.fill,t);r.add(i);let a=null;return n&&(a=new J(e.hull,h_),r.add(a)),r.userData.fill=i,r.userData.hull=a,r}function m1(e,t,n){let r=new ss,i=-e/2,a=-t/2;return r.moveTo(i+n,a),r.lineTo(i+e-n,a),r.quadraticCurveTo(i+e,a,i+e,a+n),r.lineTo(i+e,a+t-n),r.quadraticCurveTo(i+e,a+t,i+e-n,a+t),r.lineTo(i+n,a+t),r.quadraticCurveTo(i,a+t,i,a+t-n),r.lineTo(i,a+n),r.quadraticCurveTo(i,a,i+n,a),r}function h1(e,t,n=.02,r=6){let i=new dc(e,{depth:Math.max(.001,t-n*2),bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:2,curveSegments:r});return i.translate(0,0,-(t-n*2)/2),i}function g1(e,t,n,r=.05){return h1(m1(Math.max(.01,e-2*r),Math.max(.01,t-2*r),Math.min(r*.8,.2)),n,r,3)}function _1(e,t=16){return new mc(e.map(([e,t])=>new j(e,t)),t)}function v1(e,t,n=24,r=6){return new Cc(new bo(e.map(e=>new N(e[0],e[1],e[2]))),n,t,r,!1)}const y1={amb:new yu(0xa8b4e0,.48*Math.PI),key:new vu(0xfff0c8,.5*Math.PI),sun:new vu(0xff8a4a,.24*Math.PI)};function b1(e,t){e.fog.near=t.near??22,e.fog.far=t.far??110,e.fog.color.set(t.fog),f_.uHaze.value.set(t.fog),y1.amb.color.set(t.amb),y1.key.color.set(t.key),y1.sun.color.set(t.sun)}const x1=new N,S1=[0xffcf3f,0xff9a3a,0xff6b35,0xe0607e,6970024,2829634],C1=[0,.14,.3,.5,.74,1],w1=new al({side:1,depthWrite:!1,fog:!1,uniforms:{uSun:{value:u_.clone()},uT:{value:0},uG:{value:S1.map(e=>new K(e))}},vertexShader:`
    varying vec3 vDir;
    void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform vec3 uSun; uniform float uT;
    varying vec3 vDir;
    ${function(){let e=`uniform vec3 uG[6];
vec3 grad(float t) {
`;for(let t=0;t<S1.length-1;t++)e+=`  if (t < ${C1[t+1].toFixed(3)}) return mix(uG[${t}], uG[${t+1}], (t - ${C1[t].toFixed(3)}) / ${(C1[t+1]-C1[t]).toFixed(3)});
`;return`${e}  return uG[${S1.length-1}];
}
`}()}
    float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
    float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.07 + vec2(11.3, 4.7); a *= 0.5; } return s; }
    float cloud(vec2 uv) { return fbm(vec2(uv.x * 1.6 + uT * 0.004, uv.y * 11.0)) - 0.2 * uv.y * 6.0; }
    void main() {
      vec3 d = normalize(vDir);
      float e = clamp(asin(clamp(d.y, -1.0, 1.0)) / 1.5708, 0.0, 1.0);
      float t = pow(e, 0.55);
      const float N = 12.0;
      float s = t * N;
      float i = floor(s);
      float f = fract(s);
      vec3 ca = grad((i + 0.5) / N);
      vec3 cb = grad(min((i + 1.5) / N, 1.0));
      vec2 gp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / 6.0;
      float rad = smoothstep(0.3, 1.0, f) * 0.78;
      vec3 col = mix(ca, cb, step(length(fract(gp) - 0.5), rad));

      float az = atan(d.x, d.z);
      vec2 uv = vec2(az * 2.4, e);
      float cl = cloud(uv);
      float band = smoothstep(0.02, 0.1, e) * (1.0 - smoothstep(0.55, 0.8, e));
      float m = step(0.33, cl) * band;
      float mUp = step(0.33, cloud(uv - vec2(0.0, 0.018))) * band;
      vec3 cc = mix(${p_(4861278)}, ${p_(2829634)}, clamp(e * 1.4, 0.0, 1.0));
      float rim = m * (1.0 - mUp);
      float sunSide = pow(clamp(dot(normalize(d.xz), normalize(uSun.xz)) * 0.5 + 0.5, 0.0, 1.0), 2.0);
      cc = mix(cc, ${p_(0xffcf3f)}, rim * (0.4 + 0.6 * sunSide));
      float lit = step(0.46, cloud(uv + vec2(0.0, 0.03)));
      cc = mix(cc, ${p_(0xb04a6a)}, m * (1.0 - lit) * 0.6 * (0.3 + sunSide));
      col = mix(col, cc, m);

      float dd = dot(d, uSun);
      if (dd > 0.0) {
        vec3 up = abs(uSun.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(up, uSun));
        vec3 B = cross(uSun, T);
        vec2 q = vec2(dot(d, T), dot(d, B));
        float r = length(q);
        float a = atan(q.y, q.x);
        float lng = step(0.5, fract(a * 8.0 / 6.28318));
        float ray = step(0.5, fract(a * 16.0 / 6.28318)) * step(r, 0.11 + 0.08 * lng) * step(0.09, r);
        col = mix(col, ${p_(0xffe27a)}, ray * 0.9);
        col = mix(col, ${p_(0xffe27a)}, (1.0 - smoothstep(0.1, 0.3, r)) * 0.35);
        col = mix(col, ${p_(0xb8381c)}, step(r, 0.075));
        col = mix(col, ${p_(0xfff4b8)}, step(r, 0.062));
      }
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`});function T1(e,t,n,r,i){let a=(()=>{let e=t;return()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296})(),o=[];for(let e=0;e<r;e++)o.push({c:a()*Math.PI*2,w:.12+a()*.22,h:i*(.35+a()*.65)});let s=[],c=[],l=[];for(let t=0;t<=320;t++){let r=t/320*Math.PI*2,i=n;for(let e of o){let t=Math.abs(r-e.c);t=Math.min(t,Math.PI*2-t),i=Math.max(i,n+e.h*Math.max(0,1-t/e.w))}i+=(a()-.5)*1.1+Math.sin(r*53)*.35;let u=Math.cos(r)*e,d=Math.sin(r)*e;if(s.push(u,-4,d,u,i,d),c.push(i,i),t<320){let e=t*2;l.push(e,e+1,e+2,e+1,e+3,e+2)}}let u=new mr;return u.setAttribute(`position`,new nr(s,3)),u.setAttribute(`aCrest`,new nr(c,1)),u.setIndex(l),u}function E1(e,t,n,r){return new al({side:2,fog:!1,uniforms:{uSun:{value:u_.clone()}},vertexShader:`
      attribute float aCrest;
      varying float vY; varying float vC; varying vec3 vP;
      void main() { vY = position.y; vC = aCrest; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uSun;
      varying float vY; varying float vC; varying vec3 vP;
      void main() {
        vec3 col = mix(${p_(t)}, ${p_(e)}, smoothstep(-2.0, ${n.toFixed(1)}, vY));
        float sunSide = pow(clamp(dot(normalize(vP.xz), normalize(uSun.xz)) * 0.5 + 0.5, 0.0, 1.0), 3.0);
        float rim = (1.0 - smoothstep(0.0, 1.3, vC - vY)) * sunSide * ${r.toFixed(2)};
        col = mix(col, ${p_(0xff8a3a)}, rim);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`})}function e0(e,t,n,r,i,a){let o=r-t,s=i-n,c=Math.hypot(o,s)||1,l=-s/c*a/2,u=o/c*a/2;e.push(t+l,n+u,0,t-l,n-u,0,r+l,i+u,0,t-l,n-u,0,r-l,i-u,0,r+l,i+u,0)}function t0(e,t,n,r,i){e.push(t,n,0,r,n,0,r,i,0,t,n,0,r,i,0,t,i,0)}function n0(e){let t=[];e0(t,-1.2,0,-1.2,34,.45),e0(t,1.2,0,1.2,34,.45);for(let e=0;e<34;e+=3)e0(t,-1.2,e,1.2,e+3,.28),e0(t,1.2,e,-1.2,e+3,.28),e0(t,-1.2,e,1.2,e,.3);e0(t,-14,34,32,34,.5),e0(t,-14,36.4,32,36.4,.4);for(let e=-14;e<32;e+=3)e0(t,e,34,e+1.5,36.4,.26),e0(t,e+1.5,36.4,e+3,34,.26);e0(t,0,45,31,36.4,.2),e0(t,0,45,-13,36.4,.2),e0(t,-1.2,34,0,45,.4),e0(t,1.2,34,0,45,.4),t0(t,-13,30.4,-7,34),t0(t,-2,29.6,2.2,33.4),t0(t,-1.8,31.6,-.4,32.8),e0(t,24,34,24,14,.14),e0(t,24,14,22.2,11.2,.12),e0(t,24,14,25.8,11.2,.12);let n=[];for(let e=0;e<14;e++){let t=e/14*Math.PI,r=(e+1)/14*Math.PI;n.push(24,11,0,24+Math.cos(t)*3.2,11-Math.sin(t)*1.6,0,24+Math.cos(r)*3.2,11-Math.sin(r)*1.6,0)}e0(t,20.8,11.4,27.2,11.4,.5);let r=t.concat(n),i=new mr;i.setAttribute(`position`,new nr(r.map((t,n)=>n%3==2?t:t*e),3));let a=new Float32Array(r.length/3).fill(34*e+12);return i.setAttribute(`aCrest`,new En(a,1)),i}const r0=Math.PI,i0=new al({fog:!0,uniforms:nl.merge([Z.fog,{uDot:f_.uDot,uSun:{value:u_.clone()}}]),vertexShader:`
    varying vec3 vW;
    #include <fog_pars_vertex>
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xyz;
      vec4 mvPosition = viewMatrix * w;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,fragmentShader:`
    uniform float uDot; uniform vec3 uSun;
    varying vec3 vW;
    #include <fog_pars_fragment>
    float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
    float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * vn(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; } return s; }
    void main() {
      vec2 p = vW.xz;
      float tone = fbm(p * 0.33) * 0.65 + fbm(p * 1.9) * 0.35;
      vec3 col = tone < 0.4 ? ${p_(4864566)} : tone < 0.56 ? ${p_(7034440)} : ${p_(9072992)};
      vec2 gp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (uDot * 1.1);
      float dk = step(length(fract(gp) - 0.5), 0.3) * step(tone, 0.4);
      col = mix(col, col * vec3(0.55, 0.5, 0.7), dk);
      float mud = fbm(p * 0.55 + 40.0);
      col = mix(col, ${p_(3812396)}, step(0.58, mud));
      col = mix(col, ${p_(1314847)}, 1.0 - smoothstep(0.004, 0.009, abs(mud - 0.58)));
      float rs = fbm(p * 0.45 + 90.0);
      col = mix(col, ${p_(0xa8512c)}, step(0.64, rs) * 0.85);
      float cr = fbm(p * 0.8 + 300.0);
      col = mix(col, ${p_(2760740)}, 1.0 - smoothstep(0.0035, 0.008, abs(cr - 0.5)));
      float o = fbm(p * 0.27 + 200.0);
      if (o > 0.625) {
        vec3 oc = ${p_(1183519)};
        if (o < 0.65) oc = ${p_(4864632)};
        else if (o < 0.675) oc = ${p_(2785158)};
        else if (o < 0.7) oc = ${p_(1906227)};
        float o2 = fbm((p + normalize(uSun.xz) * 0.6) * 0.27 + 200.0);
        oc = mix(oc, ${p_(0xff9a3a)}, step(o, 0.8) * (1.0 - step(0.625, o2)) * 0.9 * step(0.7, o));
        col = oc;
        col = mix(col, ${p_(1314847)}, 1.0 - smoothstep(0.003, 0.008, abs(o - 0.625)));
      }
      vec2 cell = floor(p * 7.0);
      float pb = step(0.9, h2(cell)) * step(length(fract(p * 7.0) - 0.5), 0.16);
      col = mix(col, ${p_(2760740)}, pb);
      col *= mix(0.9, 1.12, clamp(dot(normalize(p + 0.001), normalize(uSun.xz)) * 0.5 + 0.5, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`});i0.uniforms.uDot=f_.uDot;function a0(e,t,n,r,i){let a=new ss,o=r*4;for(let t=0;t<=o;t++){let n=t/o*e-e/2,s=Math.sin(t/o*r*r0*2)*i;t===0?a.moveTo(n,s):a.lineTo(n,s)}for(let t=o;t>=0;t--){let s=t/o*e-e/2;a.lineTo(s,Math.sin(t/o*r*r0*2)*i-n)}let s=new dc(a,{depth:t,bevelEnabled:!1,curveSegments:1});return s.rotateX(-r0/2),s}const o0=[0xa8452e,5212811,0xd9a441,5926796,0xcfc7b4,8010578],s0=[0xb2362a,3104670,0xc99a2e,4881497,0xb8b2a0],c0=[4157324,0xa8452e,6982234,0xc99a2e],l0=e=>{let t=new ss;return t.moveTo(-e*.17,.4),t.lineTo(-e*.08-.02,.58),t.lineTo(e*.1,.58),t.lineTo(e*.2,.4),new vc(t)};function u0(e,t,n,r,i,a,o,s,c){var l;let u=new dc(((l=new ss).moveTo(-i/2,0),l.lineTo(i/2,0),l.lineTo(i/2,.26),l.lineTo(i*.3,.36),l.lineTo(i*.13,.62),l.lineTo(-i*.2,.62),l.lineTo(-i*.33,.36),l.lineTo(-i/2,.28),l.lineTo(-i/2,0),l),{depth:a-.12,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:1,curveSegments:3});u.translate(0,0,-(a-.12)/2),e.add(u,s,{p:[t,n,r],r:[0,o,0],rust:.8,seed:c,jit:.12,grime:.3,grimeH:.5,dent:.07,flat:!0});let d=Math.cos(o),f=Math.sin(o),p=(e,n)=>[t+e*d+n*f,r-e*f+n*d],m=l0(i);[-1,1].forEach(t=>{let[r,s]=p(0,t*(a/2+.003));e.add(m,2040632,{p:[r,n,s],r:[0,o+(t<0?r0:0),0],hull:!1,jit:0,rust:0}),[-.31,.31].forEach(r=>{let[s,c]=p(r*i,t*(a/2-.02));e.add(new xc(.17,.085,5,9),2763316,{p:[s,n+.1,c],r:[0,o,0],jit:.2,hull:!1})})})}function d0(e,t,n,r,i,a){e.add(_1([[.001,0],[.31,0],[.36,.04],[.36,.3],[.335,.34],[.36,.38],[.36,.58],[.335,.62],[.36,.66],[.36,.9],[.31,.95],[.001,.95]],10),i,{p:[t,n,r],rust:.6,seed:a,jit:.1,fn:(e,t)=>t-n>.4&&t-n<.52?0xe9e4d0:i})}function f0(e,t,n,r,i,a,o,s,c,l,u){let d=g1(i,o,a,.07);e.add(d.rotateY(r?0:r0/2),c,{p:[t,s+o/2,n],rust:.7,seed:l,jit:.1,grime:.3});let f=new X(.03,.03,o-.2,4),p=Math.floor(a/.34);[-1,1].forEach(a=>{for(let c=0;c<p;c++){let l=(c-(p-1)/2)*.34;e.add(f,3100003,{p:[r?t+a*(i/2+.005):t+l,s+o/2,r?n+l:n+a*(i/2+.005)],jit:.1,rust:.4,seed:c,hull:!1})}}),u&&function(e,t,n,r,i,a,o,s,c){let l=new vc(m1(.5,c,.06)),u=new vc(m1(.4,.30000000000000004,.05));[-1,1].forEach(c=>{for(let d=0;d<s;d++){let f=(d-1)*(a/s),p=r?t+c*(i/2+.012):t+f,m=r?n+f:n+c*(i/2+.012),h=r?c>0?r0/2:-r0/2:c>0?0:r0;e.add(l,0xe6dcc0,{p:[p,o,m],r:[0,h,0],hull:!1,jit:0}),e.add(u,2042436,{p:[p+(r?c*.004:0),o,m+(r?0:c*.004)],r:[0,h,0],hull:!1,jit:0})}})}(e,t,n,r,i,a,s+o*.58,3,.4)}function p0(e,t,n){let{x:r,z:i,w:a,d:o}=t,s=n*7+1,c=t.style;e.add(new to(Math.max(a,o)*.62,8).rotateX(-r0/2),2760740,{p:[r,.015,i],hull:!1,jit:0});let l=a>=o,u=l?a:o,d=l?o:a;if(c===`cars`)for(let t=0;t<3;t++)u0(e,r+(t-1)*.04,t*.7+.02,i+(t===1?.04:0),u+.1-t*.15,d+.05,(l?0:r0/2)+(t-1)*.04,o0[(n+t*2)%o0.length],s+t);else if(c===`drums`){let t=Math.round(a/.8);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let c=r+(a-(t-1)/2)*.8,l=i+(o-(t-1)/2)*.8;d0(e,c,0,l,s0[(a*2+o+n)%5],s+a*3+o),d0(e,c,.95,l,s0[(a+o*2+n+1)%5],s+11+a+o)}e.add(new xc(.34,.15,5,10).rotateX(r0/2),3421246,{p:[r,1.98,i],jit:.2})}else if(c===`tires`)for(let t=0;t<2;t++)for(let n=0;n<2;n++){let a=r+(t-.5),o=i+(n-.5);for(let n=0;n<6;n++)e.add(new xc(.34,.17,5,10).rotateX(r0/2),3421246,{p:[a+((n*7+t)%3-1)*.02,.17+n*.34,o],jit:.25,seed:s+n+t*5,hull:!1});e.addHull(new X(.5,.5,2.04,9),{p:[a,1.02,o]})}else if(c===`container`)f0(e,r,i,!l,d,u,1.35,0,c0[n%4],s,!0),u0(e,r,1.39,i,Math.min(u,2.6),Math.min(d,1.15),(l?0:r0/2)+.08,o0[(n+3)%o0.length],s+40);else if(c===`press`){e.add(g1(u,.7,d,.06),4870499,{p:[r,.35,i],rust:.5,seed:s,grime:.3});let t=[0xa8452e,5212811,0xd9a441,5926796];e.add(g1(u*.34,1,d*.8,.1),8022608,{p:[r,1.2,i],rust:.9,seed:s+2,dent:.12,flat:!0,fn:(e,n)=>t[Math.floor(n*6)%4]}),[-1,1].forEach(t=>e.add(new X(.1,.1,1.5000000000000002,6),0xe9b92f,{p:[r+t*u*.4,1.4500000000000002,i],rust:.3,seed:t+4,fn:(e,t)=>Math.floor(t*5)%2?0xe9b92f:2829634})),e.add(g1(u*.88,.32,d*.9,.05),3817810,{p:[r,2.04,i],rust:.4,seed:s}),e.add(new X(.16,.16,.5,8),0xd8dde3,{p:[r,1.7,i]}),e.add(new X(.38,.38,.12,10),4870499,{p:[r,1.5,i]})}else{f0(e,r,i,!l,d,u,1,0,9062970,s,!1);let t=Math.min(d,1),n=Math.min(u,1.5);e.add(g1(l?n:t,1.1,l?t:n,.08),0xd9a441,{p:[r+(l?-u*.2:0),1.55,i+(l?0:-u*.2)],rust:.5,seed:s+3,grime:.2});let a=r+(l?-u*.2+n/2+.005:0),o=i+(l?0:-u*.2+n/2+.005),c=l?r0/2:0;e.add(new vc(m1(.8,.6,.08)),2042436,{p:[a,1.6500000000000001,o],r:[0,c,0],hull:!1,jit:0}),e.add(new vc(m1(.8,.6,.08)),2042436,{p:[a-(l?n+.01:0),1.6500000000000001,o-(l?0:n+.01)],r:[0,c+r0,0],hull:!1,jit:0}),e.add(new X(.05,.05,1.2,5).rotateZ(l?0:r0/2).rotateX(l?r0/2:0),2763316,{p:[r+(l?-u*.2:0),2.3,i+(l?0:-u*.2)],hull:!1})}}const m0=(e,t,n,r,i,a,o,s={})=>({kind:e,x:t,z:n,w:r,d:i,y:a,h:o,...s}),h0=(e,t,n,r,i)=>({kind:`cover`,style:e,x:t,z:n,w:r,d:i,y:0,h:2.2}),g0=e=>({movers:[],bouncers:[],hooks:[],pits:[],spawns:[],decor:[],waves:{drones:0,throwers:0,high:0,bombChance:0},...e}),_0={lv1:g0({size:16,start:{x:0,y:0,z:10,yaw:0},solids:[h0(`cars`,-6,-2.5,3,1.2),h0(`drums`,6,-5,1.6,1.6),h0(`press`,0,-9,4,1),h0(`tires`,9,4,2,2),h0(`cab`,-10,5,3,1),h0(`drums`,11,-11,1.6,1.6),m0(`container`,-11,-9,5,3,0,1.3,{color:2})],decor:[{type:`chimney`,x:-9,z:-21,h:15},{type:`chimney`,x:-14,z:-19,h:11},{type:`pile`,x:13,z:-20,h:7},{type:`pile`,x:21,z:2,h:6}]}),lv2:g0({size:18,start:{x:0,y:0,z:13.5,yaw:0},solids:[m0(`container`,-9,2,5,3,0,2.2,{color:0}),m0(`container`,8,.5,4,3,0,1.3,{color:1}),m0(`container`,-11.5,-13,5,4,0,2.2,{color:3}),m0(`container`,11,-13,4,4,0,2.2,{color:2}),m0(`slab`,4,-15,4,3,3.4,.4),m0(`slab`,-13,13,4,4,2,.4)],movers:[{x:12,z:-2.9,y:-.1,w:3.2,d:3.2,h:.4,to:{x:12,y:-.1,z:-7.3},period:6}],bouncers:[{x:-15,z:3.5,r:1.1,y:0,h:.3,power:14}],pits:[{x:-16.75,z:7.4,w:2.5,d:3.4},{x:0,z:7.4,w:25,d:3.4},{x:16.75,z:7.4,w:2.5,d:3.4},{x:-16.75,z:-5.1,w:2.5,d:7.2},{x:0,z:-5.1,w:25,d:7.2},{x:16.75,z:-5.1,w:2.5,d:7.2}],bridges:[{x:-14,z:7.4,w:3,d:3.4},{x:14,z:7.4,w:3,d:3.4},{x:-14,z:-5.1,w:3,d:7.2},{x:14,z:-5.1,w:3,d:7.2}],decor:[{type:`stack`,x:-22,z:-8,h:5},{type:`stack`,x:22,z:-14,h:6},{type:`stack`,x:22,z:6,h:4},{type:`stack`,x:-8,z:-22,h:4},{type:`gantry`,x:0,z:-22,h:13}]}),lv3:g0({size:18,start:{x:0,y:0,z:13,yaw:0},solids:[m0(`slab`,0,1,7,5,.4,.4),m0(`slab`,-13,4.5,3.2,3,.2,.4),m0(`slab`,-13,-.5,3.2,3,.2,.4),m0(`slab`,-13,-5,3.2,2.6,.2,.4),m0(`container`,-9,-13,5,4,0,2.2,{color:1}),m0(`container`,9,-13,5,4,0,2.2,{color:0}),m0(`slab`,14,-10,4,4,3.6,.4),m0(`container`,12,12,4,4,0,2.2,{color:3})],hooks:[{x:0,y:6.4,z:-4},{x:-8,y:7,z:3},{x:10,y:7,z:-1},{x:9,y:7.5,z:-12},{x:-10,y:7,z:11}],pits:[{x:-.7,z:-.5,w:27.8,d:13},{x:17.35,z:-.5,w:1.3,d:13}],bridges:[{x:-16.3,z:-.5,w:3.4,d:13},{x:15,z:-.5,w:3.4,d:13}],decor:[{type:`mast`,x:-21,z:-12,h:17},{type:`mast`,x:21,z:-6,h:20},{type:`mast`,x:-21,z:10,h:13},{type:`gantry`,x:0,z:-22,h:15}]}),lv4:g0({size:19,start:{x:0,y:0,z:12,yaw:0},solids:[m0(`container`,-10,-5,6,3,0,2.2,{color:1}),m0(`container`,10,-5,6,3,0,2.2,{color:3}),m0(`slab`,0,-13,8,4,2.4,.4),m0(`beam`,-5.5,-13,3,.8,1.4,.4),h0(`drums`,-6,4,1.6,1.6),h0(`cars`,6,4,3,1.3),h0(`tires`,0,-3,2,2)],bouncers:[{x:-15,z:-9,r:1.1,y:0,h:.3,power:14},{x:15,z:-9,r:1.1,y:0,h:.3,power:14}],hooks:[{x:-7,y:7,z:0},{x:7,y:7,z:0}],pits:[{x:-13,z:10,w:4,d:4},{x:13,z:10,w:4,d:4}],decor:[{type:`lamp`,x:-12,z:-20.5,h:10},{type:`lamp`,x:12,z:-20.5,h:10},{type:`lamp`,x:-20.5,z:4,h:10},{type:`lamp`,x:20.5,z:4,h:10},{type:`chimney`,x:6,z:-24,h:18},{type:`stack`,x:-23,z:-12,h:5}]}),lv5:g0({size:22,start:{x:0,y:0,z:3.5,yaw:0},solids:[m0(`boss`,0,-14.5,10.4,4.6,0,3.9),m0(`container`,-12.5,-2,4,4,0,2.2,{color:1}),m0(`container`,12.5,-2,4,4,0,2.2,{color:0}),m0(`slab`,0,16,7,4,1.8,.4),h0(`drums`,-8,9,1.6,1.6),h0(`tires`,8,9,2,2)],bouncers:[{x:-17,z:6,r:1.1,y:0,h:.3,power:14},{x:17,z:6,r:1.1,y:0,h:.3,power:14}],hooks:[{x:-11,y:7.5,z:-8},{x:11,y:7.5,z:-8},{x:0,y:8,z:11}],decor:[{type:`lamp`,x:-16,z:-23.5,h:13},{type:`lamp`,x:16,z:-23.5,h:13},{type:`mast`,x:-25,z:-10,h:18},{type:`mast`,x:25,z:-10,h:18}]})},v0={dusk:{sky:[0xffcf3f,0xff9a3a,0xff6b35,0xe0607e,6970024,2829634],fog:0xe8905a,amb:0xa8b4e0,key:0xfff0c8,sun:0xff8a4a},harbor:{sky:[0xffe6a0,9427136,4174008,3700912,3820170,2304584],fog:7317676,amb:0x9cc8e0,key:0xf4fbe8,sun:5624e3},crimson:{sky:[0xffe27a,0xff8a5a,0xf0486a,0xb03a86,5910394,2759746],fog:0xd06078,amb:0xc0a0e0,key:0xffe8d8,sun:0xff5a7a},night:{sky:[0xb060c0,6965928,3816080,2501226,1514052,855848],fog:4538492,amb:9215216,key:0xd8e4ff,sun:0xc060e0},endless:{sky:[0xffd76a,0xff9a4a,0xf4607a,9066672,3947136,1842240],fog:0xc87890,amb:0xaab0e8,key:0xfff0d0,sun:0xff7a50,near:55,far:210},alarm:{sky:[0xffd23d,0xff6a2a,0xd8262a,9050168,4396082,1838114],fog:0xa03c38,amb:0xc8a0c8,key:0xfff0d0,sun:0xff3a20}},y0=(e,t,n={})=>({type:`walker`,x:e,z:t,...n}),b0=(e,t,n={})=>({type:`thrower`,x:e,z:t,...n}),x0=(e,t,n={})=>({type:`drone`,x:e,z:t,...n}),S0=[{map:`lv1`,mood:`dusk`,pal:[0,1,2],par:28,groups:[{list:[y0(0,2,{colors:[1,1],speed:.7,calm:!0})],first:1},{left:0,list:[y0(-3,-1,{colors:[0,0,2,2],speed:1.4}),y0(4,-2,{colors:[2,0,0,2],speed:1.4})]},{left:1,list:[y0(0,-5,{colors:[3,3,-1,1,1],speed:1.3}),y0(3.5,-6,{len:3})]},{left:1,list:[y0(-8,-6,{len:3}),y0(0,-11,{len:5,bomb:1}),y0(8,-7,{len:3})]}]},{map:`lv2`,mood:`harbor`,pal:[1,2,3],par:40,pace:.95,groups:[{list:[y0(0,1,{colors:[2,2,3,3],speed:1.2})],first:2},{area:[-18,18,-1.5,5.7],list:[y0(-9,2,{len:3}),y0(5,-.5,{len:3})]},{area:[-18,18,-18,-8.7],list:[y0(-4,-13,{len:3}),y0(4,-15,{len:3})]},{left:1,list:[y0(11,-13,{len:4}),y0(0,-16,{len:4})]}]},{map:`lv3`,mood:`crimson`,pal:[0,2,3],par:28,pace:.9,groups:[{list:[y0(0,.5,{colors:[1,1],speed:0})]},{left:0,list:[y0(-1.5,-10,{colors:[0,0,2,2],speed:1.2}),y0(3,-11,{colors:[3,3]})]},{area:[-18,18,-18,-6.5],list:[y0(-5,-15,{len:3}),y0(4,-9,{colors:[2,2]})]},{left:1,list:[y0(-9,-13,{len:3}),y0(14,-10,{colors:[0,0]}),y0(0,-16,{len:4})]}]},{map:`lv4`,mood:`night`,pal:[0,1,3],par:40,pace:1.05,groups:[{list:[b0(0,-5.5,{len:3})]},{left:0,list:[x0(0,-4,{len:2})]},{left:0,list:[b0(-10,-5,{len:3}),y0(4,-8,{len:3})],crate:[0,1.5]},{left:1,list:[x0(8,-8,{len:3}),b0(10,-5,{len:3}),y0(0,-9,{len:4,bomb:1})]}]},{map:`lv5`,mood:`alarm`,par:70,boss:!0,groups:[]}],C0={plate:0,grate:1,plank:2,ridge:3},w0=`
if (vSt.x > -0.5) {
  vec2 p = vDk.xy;
  vec2 sz = vDk.zw;
  int st = int(vSt.x + 0.5);
  vec3 base = diffuseColor.rgb;
  vec3 col = base;
  float fw = fwidth(p.x) + fwidth(p.y);
  float near = clamp(1.6 - fw * 7.0, 0.0, 1.0);
  if (st == 0) {
    vec2 c = floor(p / 0.36), f = fract(p / 0.36) - 0.5;
    float s = mod(c.x + c.y, 2.0) < 1.0 ? 1.0 : -1.0;
    vec2 r = vec2(f.x + s * f.y, f.y - s * f.x) * 0.7071;
    float bar = step(abs(r.x), 0.3) * step(abs(r.y), 0.08);
    float sh = step(abs(r.x - 0.05), 0.3) * step(abs(r.y - 0.08), 0.08);
    col = mix(col, base * 0.55, sh * near);
    col = mix(col, base * 1.65 + 0.03, bar * near);
  } else if (st == 1) {
    vec2 f = fract(p / 0.34);
    float hole = step(0.24, f.x) * step(0.24, f.y);
    col = mix(base * 1.35, base * 0.3, hole * near + 0.4 * (1.0 - near));
  } else if (st == 2) {
    float k = floor(p.y / 0.44);
    col = base * (0.72 + 0.56 * dkH(vec2(k, vSt.y)));
    col = mix(col, base * 0.3, step(fract(p.y / 0.44), 0.09) * near);
    col = mix(col, base * 0.45, step(abs(fract(p.x / 1.7 + dkH(vec2(k, 3.0))) - 0.5), 0.012) * near);
  } else {
    float f = fract(p.x / 0.42);
    col = base * mix(1.0, f < 0.5 ? 1.3 : 0.68, near);
  }
  col = mix(col, base * 0.4, step(fract(p.x / 2.2), 0.014) * near);
  float e = min(min(p.x, sz.x - p.x), min(p.y, sz.y - p.y));
  vec2 m = p - sz * 0.5;
  float small = min(sz.x, sz.y);
  if (small > 2.5) {
    float line = step(abs(e - 0.62), 0.055);
    float dash = step(0.45, fract((p.x + p.y) * 0.9));
    col = mix(col, ${p_(0xfff4c2)}, line * dash * 0.9);
    float sc = min(1.3, small * 0.24);
    float kind = mod(vSt.y, 3.0);
    if (kind < 1.0) {
      float badge = step(length(m), sc * 1.12);
      col = mix(col, ${p_(2829634)}, badge * 0.85);
      col = mix(col, ${p_(0xfff4c2)}, step(abs(length(m) - sc * 1.12), 0.07));
      vec2 q = m / sc;
      float dg = max(dkDigit(q + vec2(0.38, 0.0), floor(vSt.y / 10.0)), dkDigit(q - vec2(0.38, 0.0), vSt.y));
      col = mix(col, ${p_(0xffd23d)}, dg);
    } else if (kind < 2.0) {
      vec2 q = sz.x >= sz.y ? m : m.yx;
      float v = abs(q.y) + q.x;
      float ch = step(fract(v / 0.9), 0.4) * step(abs(q.y), sc * 0.8) * step(abs(q.x), sc * 1.6);
      col = mix(col, ${p_(0xfff4c2)}, ch * 0.85);
    } else {
      float ring = step(abs(length(m) - sc), 0.09) + step(abs(length(m) - sc * 0.55), 0.07);
      col = mix(col, ${p_(0xfff4c2)}, ring * 0.85);
    }
  }
  float wear = dkN(p * 1.7 + vSt.y * 3.1) * 0.6 + dkN(p * 6.0 + vSt.y) * 0.4;
  col *= 0.82 + 0.36 * wear;
  float rust = dkN(p * 0.8 + vSt.y * 7.7) + 0.25 * dkN(p * 4.0);
  col = mix(col, ${p_(0xa4501f)}, smoothstep(0.82, 0.86, rust) * 0.8);
  if (e < 0.3) {
    float hz = step(0.5, fract((p.x + p.y) * 1.3));
    col = mix(${p_(1973038)}, ${p_(0xffd23d)}, hz) * (0.85 + 0.3 * wear);
  }
  col = mix(col, ${p_(1314847)}, step(abs(e - 0.3), 0.035) * near);
  diffuseColor.rgb = col;
}
`;var T0=class extends f1{add(e,t,n={}){super.add(e,t,n);let r=this.fills[this.fills.length-1],i=r.attributes.position,a=i.count,o=new Float32Array(a*4),s=new Float32Array(a*2).fill(-1),c=n.deck;if(c)for(let e=0;e<a;e++)o[e*4]=i.getX(e)-(c.x-c.w/2),o[e*4+1]=i.getZ(e)-(c.z-c.d/2),o[e*4+2]=c.w,o[e*4+3]=c.d,s[e*2]=c.style,s[e*2+1]=c.num;return r.setAttribute(`deck`,new En(o,4)),r.setAttribute(`sty`,new En(s,2)),this}};const E0=Math.PI,ev=[4157324,0xa8452e,6982234,0xc99a2e],tv=0xf2b01e,nv=3422794,rv=0xc23a26,iv=0xf3e9c8,av=0x9a4a3a,ov=9147302,sv=1973038,cv=3025978,lv={crane:0xb9822a,port:3112862,tank:0xa8452e,smelter:7297684,wheel:5212758,depot:0x9a4a7a,yard:8026687},uv=(e,t,n)=>(r,i,a)=>Math.floor((r+a)*n)%2?e:t,dv=(e,t)=>Math.abs(e)<12&&Math.abs(t)<12?`crane`:e>12&&t<-18?`wheel`:e<-10&&t<-16?`smelter`:e<-18&&t<16?`tank`:e>12&&t<18?`port`:e>6?`depot`:`yard`,$=(e,t,n,r,i,a,o,s,c={})=>e.add(new Y(t,n,r),i,{p:[a,o,s],jit:.07,...c}),fv=(e,t,n,r,i,a,o,s,c={},l=8)=>e.add(new X(t,n,r,l),i,{p:[a,o,s],...c});let pv=0;function mv(e,t,n,r,i=t.y+t.h){pv++;let a=pv*7%89+10;e.add(new gc(t.w-.04,t.d-.04).rotateX(-E0/2),r,{p:[t.x,i+.012,t.z],hull:!1,jit:0,deck:{x:t.x,z:t.z,w:t.w,d:t.d,style:n,num:a+(pv%3==0?0:pv%3-a%3)}})}function hv(e,t,n){e.add(new gc(t.w-.1,t.d-.1).rotateX(E0/2),n,{p:[t.x,t.y-.012,t.z],hull:!1,jit:0,deck:{x:t.x,z:t.z,w:t.w,d:t.d,style:C0.grate,num:11}})}function gv(e,t,n=.14,r=0xffd23d){let i=t.y+t.h-.05;[-1,1].forEach(a=>{$(e,t.w+.05,.12,n,r,t.x,i,t.z+a*(t.d/2+.01),{hull:!1,fn:uv(r,sv,1.6)}),$(e,n,.12,t.d+.05,r,t.x+a*(t.w/2+.01),i,t.z,{hull:!1,fn:uv(r,sv,1.6)})})}function _v(e,t,n,r=.12,i=.3){[-1,1].forEach(a=>[-1,1].forEach(o=>fv(e,r,r*1.2,t.y,n,t.x+a*(t.w/2-i),t.y/2,t.z+o*(t.d/2-i),{rust:.5,hull:!1},5)))}function vv(e,t,n,r,i,a,o=2.4){[-1,1].forEach(o=>[-1,1].forEach(s=>$(e,.3,r,.3,a,t+o*i,r/2,n+s*i,{rust:.3,seed:o+s})));for(let s=o;s<r;s+=o)[-1,1].forEach(r=>{$(e,i*2,.14,.14,a,t,s,n+r*i,{hull:!1}),$(e,.14,.14,i*2,a,t+r*i,s,n,{hull:!1})});let s=Math.hypot(i*2,o),c=Math.atan2(o,i*2);for(let l=0;l<r-o;l+=o){let r=Math.round(l/o)%2?1:-1;$(e,s,.1,.1,a,t,l+o/2,n+i,{r:[0,0,c*r],hull:!1}),$(e,s,.1,.1,a,t,l+o/2,n-i,{r:[0,0,-c*r],hull:!1})}}const yv=(e,t,n,r,i,a,o,s={})=>({kind:e,x:t,z:n,w:r,d:i,y:a,h:o,...s}),bv=(e,t,n,r,i)=>({kind:`cover`,style:e,x:t,z:n,w:r,d:i,y:0,h:2.2}),xv=(e,t,n,r,i,a)=>yv(`container`,e,t,n,r,0,i,{color:a}),Sv=(e,t,n,r,i,a={})=>yv(`slab`,e,t,n,r,+(i-.4).toFixed(2),.4,a),Cv=(e,t,n,r)=>({x:e,y:t,z:n,keep:r}),wv=(e,t,n)=>({x:e,y:t,z:n}),Tv=(e,t,n,r)=>({x:e,z:t,r:1.3,y:n,h:.3,power:r}),Ev=(e,t,n,r,i,a=4.4)=>yv(`deck`,t,n,r,i,+(a-.4).toFixed(2),.4,{look:e}),ey=(e,t,n=4,r=4,i)=>Ev(`scaf`,e,t,n,r,i),ty=(e,t,n,r)=>Ev(`over`,e,t,n,r),ny=(e,t,n,r)=>Ev(`pipe`,e,t,n,r),ry=[ty(-20,39,8,3.6),ty(-8,40,8,3.6),ty(4,40,8,3.6),ty(16,39,8,3.6),ey(-39,39,5,5),ey(39,39,5,5),ey(40,-35.5,4.5,4.5),ey(-40,-40,4.5,4.5),ey(28,37,6,4),ny(-39,28,2.6,9),ny(-39,15,2.6,9),ey(-39,1,4,5),ny(-39,-10,2.6,8),ey(-39,-22,4,6),ey(-39,-31,4,4),ty(39,28,4,7),ty(39,15.5,4,7),ty(39,2,4,7),ty(39,-10,4,7),ty(39,-22,4,6),ey(40.5,-28.5,3,4),ey(-19,-30,4,4),ey(-12,-30,6,4),ny(0,-25,9,2.6),ey(12,-30,6,4),ey(22,-33,6,4),ey(31,-36,5,3.5),ey(-30,41,5,3.6),ey(-28,-40,5,3.6),ey(-22,27,5,5),ey(-17,17),ey(-10,11),ny(-8,-1,2.8,7),ey(-7,-9),ey(7,-9),ny(0,-14.5,9,2.4),ey(15,-20),ey(33,-24),ey(-18,-19,5,4),ey(-13,-14,3.6,3.6),Ev(`scaf`,0,8,8,3.6),ny(8,1,2.8,7),ey(12,11),ey(17,20),ey(22,28),ey(0,29,5,4),ey(-19,-5)],iy=[{x:8,z:4.5,axis:`z`,sign:1},{x:-6.9,z:2.5,axis:`z`,sign:1},{x:17.5,z:37.2,axis:`z`,sign:-1},{x:-37,z:-23,axis:`x`,sign:1},{x:10.3,z:-28,axis:`z`,sign:1},{x:-24.5,z:25.2,axis:`x`,sign:-1}],ay=[];iy.forEach(e=>{for(let t=1;t<16;t++){let n=+(4.4-t*.275).toFixed(3),r=e.sign*(t-.5)*.6;ay.push(yv(`step`,e.axis===`x`?e.x+r:e.x,e.axis===`z`?e.z+r:e.z,e.axis===`x`?.6:2,e.axis===`z`?.6:2,Math.max(0,+(n-.3).toFixed(3)),Math.min(.3,n)))}});const oy=[[-18,9,1.6,8],[18,-4,1.6,8],[-9,33,9,1.6],[11,32,9,1.6],[-30,20,8,1.6],[31,-18,7,1.6],[-28,-16,9,1.6],[5,-19,1.6,6],[-30,8,1.6,6],[33,30,1.6,6]].map(([e,t,n,r],i)=>yv(`wall`,e,t,n,r,0,i%3==0?3:2.6,{color:i%4})),sy=[[-26,13.5,8,3],[25.5,-11.5,7,3],[-7,24.5,3,7]].map(([e,t,n,r],i)=>yv(`bus`,e,t,n,r,0,3,{color:i%4})),cy=[[-34,31],[33,36],[-9,-22],[30,-2],[-21,-11],[8,26],[-22,20],[20,-33],[-33,42],[34,41],[-13,38.5],[24,41]].map(([e,t])=>yv(`heap`,e,t,2.8,2.8,0,1.8)),ly=[{x:-14,z:-2,axis:`z`},{x:15,z:4,axis:`z`},{x:0,z:36,axis:`x`},{x:-28,z:31.5,axis:`z`},{x:28,z:-6,axis:`x`}],uy=[];ly.forEach(e=>{let t=e.axis===`x`;[-1,1].forEach(n=>uy.push(yv(`pillar`,e.x+(t?n*3.2:0),e.z+(t?0:n*3.2),1.1,1.1,0,3.2))),uy.push(yv(`arch`,e.x,e.z,t?7.5:1.3,t?1.3:7.5,3.2,.6))});const dy=[];ry.filter(e=>e.look===`over`).forEach(e=>{let t=e.w>=e.d;[-1,1].forEach(n=>dy.push(yv(`pillar`,e.x+(t?n*(e.w/2-.5):0),e.z+(t?0:n*(e.d/2-.5)),.7,.7,0,e.y,{thin:!0})))});const fy={size:45,start:{x:0,y:0,z:34.5,yaw:0},custom:function(e,t){pv=0;let n=e.A*2/4,r=Array.from({length:16},(t,r)=>({m:new T0,f:new T0,x:-e.A+n*(r%4+.5),z:-e.A+n*(Math.floor(r/4)+.5)})),i=t=>Math.max(0,Math.min(3,Math.floor((t+e.A)/n))),a=(e,t)=>r[i(e)+i(t)*4],o=new T0;e.solids.forEach((e,t)=>{let n=a(e.x,e.z),r=n.m,i=n.f;e.kind===`cover`?p0(r,e,t):e.kind===`container`?function(e,t,n,r){let i=Math.max(1,Math.round(n.h/2.2)),a=n.h/i;for(let o=0;o<i;o++){let i=ev[((n.color??r)+o)%4],s=o*a+a/2;$(e,n.w,a-.05,n.d,i,n.x,s,n.z,{rust:.6,seed:r*7+o,grime:o?0:.3});let c=n.w>=n.d,l=c?n.w:n.d,u=c?n.d:n.w,d=Math.max(2,Math.floor(l/.9));[-1,1].forEach(e=>{for(let r=0;r<d;r++){let i=(r-(d-1)/2)*(l/d);$(t,c?.12:.06,a-.3,c?.06:.12,3100003,c?n.x+i:n.x+e*(u/2+.02),s,c?n.z+e*(u/2+.02):n.z+i,{hull:!1})}}),$(t,n.w+.08,.12,n.d+.08,sv,n.x,(o+1)*a-.08,n.z,{hull:!1})}mv(e,n,C0.ridge,lv[dv(n.x,n.z)]),gv(t,n)}(r,i,e,t):e.kind===`slab`?function(e,t,n,r){let i=lv[dv(n.x,n.z)];$(e,n.w,n.h,n.d,5660528,n.x,n.y+n.h/2,n.z,{rust:.7,seed:r*3}),mv(e,n,r%2?C0.plate:C0.grate,i),hv(t,n,i),gv(t,n),n.y<9?_v(e,n,nv,.15):$(e,n.w-.6,.45,n.d-.6,tv,n.x,n.y-.24,n.z,{rust:.5,hull:!1,fn:uv(tv,9069600,.8)}),n.y>=9&&Math.hypot(n.x,n.z)>8&&[-1,1].forEach(e=>[-1,1].forEach(r=>fv(t,.04,.04,14,sv,n.x+e*(n.w/2-.15),n.y+7,n.z+r*(n.d/2-.15),{hull:!1},3)))}(r,i,e,t):e.kind===`deck`?function(e,t,n,r){let i=lv[dv(n.x,n.z)],a=n.y+n.h,o=n.w>=n.d,s=o?n.w:n.d,c=o?n.d:n.w;if(n.look===`scaf`)$(e,n.w,.18,n.d,0xa9763f,n.x,a-.09,n.z,{rust:.3,seed:r}),mv(e,n,C0.plank,i),hv(t,n,i),[-1,1].forEach(t=>[-1,1].forEach(r=>fv(e,.09,.09,a,ov,n.x+t*(n.w/2-.2),a/2,n.z+r*(n.d/2-.2),{rust:.4,hull:!1},5))),[-1,1].forEach(e=>{let r=Math.hypot(n.w-.4,3.6);$(t,r,.08,.08,tv,n.x,1.9,n.z+e*(n.d/2-.2),{r:[0,0,e*Math.atan2(3.6,n.w-.4)],hull:!1}),$(t,.08,.08,n.d-.4,ov,n.x+e*(n.w/2-.2),2.2,n.z,{hull:!1}),$(t,n.w-.4,.08,.08,ov,n.x,2.2,n.z+e*(n.d/2-.2),{hull:!1})});else if(n.look===`over`)$(e,n.w,n.h,n.d,7170674,n.x,n.y+n.h/2,n.z,{rust:.35,seed:r}),mv(e,n,C0.plate,i),hv(t,n,5591644),gv(t,n,.2,0xfff4c2),[-1,1].forEach(r=>{$(e,o?n.w:.24,.42,o?.24:n.d,i,n.x+(o?0:r*(c/2-.2)),n.y-.22,n.z+(o?r*(c/2-.2):0),{rust:.5,hull:!1});let a=n.x+(o?r*(s/2-.5):0),l=n.z+(o?0:r*(s/2-.5));$(e,.7,n.y,.7,9078160,a,n.y/2,l,{rust:.3,seed:r+2,grime:.4}),$(t,.82,.3,.82,tv,a,.5,l,{hull:!1,fn:uv(tv,sv,2.2)}),$(e,o?.9:n.w-.2,.35,o?n.d-.2:.9,9078160,a,n.y-.55,l,{hull:!1})});else{let l=Math.min(1.05,c/2),u=new X(l,l,s,10,1);u.rotateZ(E0/2),o||u.rotateY(E0/2),e.add(u,i,{p:[n.x,a-l-.02,n.z],rust:.7,seed:r,jit:.1}),[-.46,0,.46].forEach(e=>{let r=new xc(l+.04,.1,4,10);o&&r.rotateY(E0/2),t.add(r,iv,{p:[n.x+(o?e*s:0),a-l-.02,n.z+(o?0:e*s)],hull:!1,rust:.3})});let d={x:n.x,z:n.z,w:o?n.w:Math.min(n.w,2.3),d:o?Math.min(n.d,2.3):n.d};$(e,d.w,.12,d.d,nv,n.x,a-.06,n.z,{hull:!1}),mv(e,{...d,y:n.y,h:n.h},C0.grate,i),[-.34,.34].forEach(t=>{let r=n.x+(o?t*s:0),i=n.z+(o?0:t*s);$(e,o?.4:c*.7,a-l*1.6,o?c*.7:.4,nv,r,(a-l*1.6)/2,i,{rust:.6,seed:t*9,hull:!1})})}}(r,i,e,t):e.kind===`bus`?function(e,t,n,r){let i=n.w>=n.d,a=i?n.w:n.d,o=i?n.d:n.w,s=[0xd9a441,5212811,0xb2362a,5926796][(n.color??r)%4];$(e,n.w,n.h-.55,n.d,s,n.x,.55+(n.h-.55)/2,n.z,{rust:.75,seed:r*5,grime:.3}),mv(e,n,C0.ridge,s),[-1,1].forEach(s=>{let c=(e,r,a,c,l)=>$(t,i?a:.05,c,i?.05:a,l,n.x+(i?e:s*(o/2+.02)),r,n.z+(i?s*(o/2+.02):e),{hull:!1});for(let e=0;e<5;e++)c((e-2)*(a/5.4),2.15,a/6.4,.8,e===(r+s+3)%5?iv:2042436);c(0,1.45,a-.2,.18,iv),[-.33,.33].forEach(t=>{let r=new X(.55,.55,.3,9).rotateX(E0/2);i||r.rotateY(E0/2),e.add(r,cv,{p:[n.x+(i?t*a:s*(o/2-.05)),.55,n.z+(i?s*(o/2-.05):t*a)],jit:.2})})})}(r,i,e,t):e.kind===`wall`?function(e,t,n,r){let i=n.w>=n.d,a=i?n.w:n.d,o=Math.max(2,Math.round(a/3));for(let s=0;s<o;s++){let c=(s-(o-1)/2)*(a/o),l=ev[((n.color??r)+s)%4],u=i?a/o-.06:n.w,d=i?n.d:a/o-.06;$(e,u,n.h,d,l,n.x+(i?c:0),n.h/2,n.z+(i?0:c),{rust:.65,seed:r*3+s,grime:.35}),[-1,1].forEach(e=>[-.3,0,.3].forEach(r=>$(t,i?.14:.05,n.h-.4,i?.05:.14,sv,n.x+(i?c+a/o*r:e*(n.w/2+.02)),n.h/2,n.z+(i?e*(n.d/2+.02):c+a/o*r),{hull:!1})))}mv(e,n,C0.ridge,lv[dv(n.x,n.z)]),gv(t,n,.1,0xfff4c2)}(r,i,e,t):e.kind===`heap`?function(e,t,n,r){let i=[0xa8452e,5212811,8224904,0xd9a441,5926796,8010578];$(e,n.w*.86,n.h*.8,n.d*.86,5917252,n.x,n.h*.4,n.z,{rust:.9,seed:r,hull:!1});for(let a=0;a<11;a++){let o=a/11,s=a*2.4+r;$(a<6?e:t,1.6-o*.6,.45,.9,i[(a+r)%6],n.x+Math.sin(s)*n.w*.36*(1-o*.6),.25+o*(n.h-.3),n.z+Math.cos(s)*n.d*.36*(1-o*.6),{r:[Math.sin(a)*.35,s,Math.cos(a*3)*.35],rust:.8,seed:a+r,hull:a<6})}t.add(new xc(.5,.2,5,9),cv,{p:[n.x+.6,n.h-.1,n.z-.3],r:[1.2,r,0],hull:!1,jit:.2})}(r,i,e,t):e.kind===`pillar`?e.thin||($(r,e.w,e.h,e.d,av,e.x,e.h/2,e.z,{rust:.4,seed:t,grime:.35,fn:(e,t)=>Math.floor(t*2)%2?av:8667183}),$(i,e.w+.18,.3,e.d+.18,iv,e.x,e.h-.15,e.z,{hull:!1})):e.kind===`arch`?function(e,t,n,r){$(e,n.w,n.h,n.d,lv[dv(n.x,n.z)],n.x,n.y+n.h/2,n.z,{rust:.5,seed:r}),mv(e,n,C0.plate,lv[dv(n.x,n.z)]),gv(t,n,.1);let i=n.w>=n.d;$(t,i?2.6:n.w+.1,.5,i?n.d+.1:2.6,iv,n.x,n.y+.05,n.z,{hull:!1,fn:uv(iv,rv,1.4)})}(r,i,e,t):e.kind===`beam`?function(e,t,n,r){let i=n.w>=n.d;$(e,n.w,n.h,n.d,tv,n.x,n.y+n.h/2,n.z,{rust:.35,seed:r}),mv(e,n,C0.grate,0xb9822a),gv(t,n,.14);let a=i?n.w:n.d,o=i?n.d:n.w;[-1,1].forEach(r=>{let s=(e,t)=>[i?n.x+e:n.x+r*o/2,t,i?n.z+r*o/2:n.z+e],c=s(0,n.y-1.1);$(e,i?a:.14,.14,i?.14:a,tv,c[0],c[1],c[2],{hull:!1});for(let e=-a/2+1;e<a/2;e+=2){let r=s(e,n.y-.55);$(t,.12,1.3,.12,tv,r[0],r[1],r[2],{r:[i?0:Math.round(e)%4?.8:-.8,0,i?Math.round(e)%4?.8:-.8:0],hull:!1})}})}(r,i,e,t):e.kind===`mast`?function(e,t){vv(e,0,0,t.h,1.35,tv),$(e,2.4,t.h,2.4,6967328,0,t.h/2,0,{rust:.6,hull:!1}),$(e,4.4,2.6,4.4,tv,0,23.3,0,{rust:.2}),$(e,4.5,1,4.5,2042436,0,23.8,0,{hull:!1}),$(e,40,1.1,1.3,tv,10,25.4,0,{fn:uv(tv,sv,.55)}),$(e,12,1.1,1.3,tv,-14,25.4,0),$(e,4.6,3,2.6,rv,-18,24.4,0,{rust:.4}),fv(e,.1,.5,8,tv,0,29.8,0,{},4),$(e,26.4,.14,.14,sv,13.2,29.6,0,{r:[0,0,-.305],hull:!1}),$(e,17.4,.14,.14,sv,-8.6,29.6,0,{r:[0,0,.5],hull:!1}),fv(e,.08,.08,7,sv,27,21.4,0,{hull:!1},4),fv(e,2.2,2.5,1.3,rv,27,17.4,0,{fn:((e,t,n)=>(r,i)=>Math.floor(i*n)%2?e:t)(rv,iv,1.5)},14),[-4.2,4.2].forEach(t=>$(e,.5,.5,.5,0xff6b35,t,11.5,7.2,{hull:!1}))}(o,e):e.kind===`chimney`?function(e,t){fv(e,1.45,1.95,t.h,av,t.x,t.h/2,t.z,{rust:.3,fn:(e,n)=>n>t.h-7&&Math.floor(n*.7)%2?iv:av},12),fv(e,1.75,1.75,.7,nv,t.x,t.h+.2,t.z,{},12),[[.4,2,1.8],[1.8,4.4,2.4],[4,6.6,3],[6.8,8.2,2.4]].forEach(([n,r,i],a)=>e.add(new pc(i,0),6971008,{p:[t.x+n,t.h+r,t.z],jit:.12,seed:a}))}(o,e):e.kind===`furnace`?function(e,t,n){$(e,n.w,n.h,n.d,av,n.x,n.h/2,n.z,{rust:.35,seed:4,fn:(e,t)=>Math.floor(t*2.2)%2?av:8863791}),[-3,0,3].forEach(e=>{$(t,1.8,2.2,.12,sv,n.x+e,1.3,n.z+n.d/2+.02,{hull:!1}),$(t,1.3,1.5,.12,0xff8a1a,n.x+e,1.05,n.z+n.d/2+.07,{hull:!1,jit:.3})}),mv(e,n,C0.plate,lv.smelter),gv(t,n)}(r,i,e):e.kind===`tank`?function(e,t){fv(e,4.15,4.15,t.h-.1,rv,t.x,t.h/2-.05,t.z,{rust:.45,seed:3,fn:(e,t)=>t>6&&t<8?iv:rv},20),$(e,t.w,.14,t.d,ov,t.x,t.h-.07,t.z,{rust:.6}),mv(e,t,C0.grate,lv.tank),gv(e,t);for(let n=0;n<8;n++){let r=n/8*E0*2+E0/8;fv(e,.16,.2,17,iv,t.x+Math.cos(r)*5.7,8.5,t.z+Math.sin(r)*5.7,{rust:.3},5)}[13.5,17].forEach(n=>e.add(new xc(5.7,.18,4,18).rotateX(E0/2),iv,{p:[t.x,n,t.z]})),fv(e,.5,.5,4,nv,t.x-2.6,t.h+2,t.z-2.6),e.add(new yc(2,12,8),rv,{p:[t.x-2.6,t.h+5.5,t.z-2.6],rust:.4})}(o,e):e.kind===`wheelbase`&&function(e,t){let n=t.x,r=t.z-.6;e.add(new xc(9,2.1,8,28),cv,{p:[n,11,r],jit:.18}),e.add(new xc(6.4,.5,4,24),tv,{p:[n,11,r+.6],fn:uv(tv,sv,.8)});for(let t=0;t<6;t++)$(e,13,.6,.5,ov,n,11,r+.4,{r:[0,0,t*E0/6],rust:.5,seed:t});fv(e,1.7,1.7,1.4,rv,n,11,r+.6,{r:[E0/2,0,0]},14);for(let t=0;t<20;t++){let i=t/20*E0*2;$(e,1.1,1.4,3.4,cv,n+Math.cos(i)*11,11+Math.sin(i)*11,r,{r:[0,0,i],hull:!1,jit:.2})}$(e,t.w,t.h,t.d,nv,t.x,t.h/2,t.z,{rust:.5}),mv(e,t,C0.plate,lv.wheel)}(o,e)}),e.map.ramps.forEach(e=>{let t=a(e.x,e.z);{let n=t.m,r=t.f,i=e,a=4.125,o=Math.atan2(a,9),s=i.axis===`x`,c=e=>[s?i.x+i.sign*e:i.x,s?i.z:i.z+i.sign*e],[l,u]=c(4.5),d=Math.hypot(9,a),f=s?[0,0,-i.sign*o]:[i.sign*o,0,0];$(n,s?d:1.9,.22,s?1.9:d,tv,l,4.4-a/2-.02,u,{r:f,rust:.35,seed:3,fn:uv(tv,6967328,.9)}),[-1,1].forEach(e=>$(r,s?d:.12,.12,s?.12:d,sv,l+(s?0:e*.9),2.4775000000000005,u+(s?e*.9:0),{r:f,hull:!1}));let[p,m]=c(2.97);$(n,.35,4.4-a*.33-.2,.35,nv,p,(4.4-a*.33-.2)/2,m,{rust:.5,hull:!1})}}),function(e){[13,36].forEach(t=>vv(e,t,17,17,.8,rv,3)),$(e,29,1.3,1.4,rv,26,17.4,17,{fn:uv(rv,iv,.45)}),$(e,3.2,1.8,1.8,tv,29,16,17),fv(e,.06,.06,5,sv,29,12.8,17,{hull:!1},4),$(e,3.6,1.6,1.8,ev[1],29,9.6,17,{rust:.6})}(o),e.hooks.forEach(e=>function(e,t){fv(e,.045,.045,4.5,sv,t.x,t.y+3.35,t.z,{hull:!1},4),$(e,.9,.5,.5,tv,t.x,t.y+5.8,t.z,{hull:!1}),$(e,.26,.26,.26,0xb8381c,t.x,t.y+1.06,t.z,{hull:!1}),e.add(new xc(.36,.11,4,10),2480383,{p:[t.x,t.y+.56,t.z],jit:0}),e.add(new xc(.36,.11,4,10).rotateY(E0/2),2480383,{p:[t.x,t.y+.56,t.z],jit:0})}(a(e.x,e.z).m,e)),function(e){[[0,22,1.2,22,0xfff4c2],[-22,-12,1.2,20,0xfff4c2],[22,-18,1.2,14,0xfff4c2],[0,-20,30,1.2,0xfff4c2],[-20,24,22,1.2,0xffd23d],[24,27,16,1.2,0xffd23d]].forEach(([t,n,r,i,a])=>{let o=r>i,s=o?r:i;for(let r=-s/2;r<s/2;r+=2.4)e.add(new gc(o?1.3:.3,o?.3:1.3).rotateX(-E0/2),a,{p:[t+(o?r:0),.015,n+(o?0:r)],hull:!1,jit:.2})});for(let t=0;t<120;t++){let n=t*2.39996,r=6+t*37%39,i=Math.sin(n)*r,a=Math.cos(n)*r;e.add(new Y(.3+t%5*.12,.1+t%3*.05,.2+t%4*.1),[8224904,0xa8452e,5212811,0xc99a2e][t%4],{p:[i,.07,a],r:[0,t,t%3*.15],rust:.8,seed:t,hull:!1})}}(o),[[-22,18,0xffd23d],[22,-10,0xff6b35],[-42,43,6982234],[43,43,4157324],[-43,-2,0xa8452e],[43,-16,0xc99a2e]].forEach(([e,t,n],r)=>{let i=a(e,t).m;for(let a=0;a<7;a++)$(i,2.2-a*.22,.6,1.6-a*.15,a%2?n:8224904,e+Math.sin(a*2.4+r)*.7,.3+a*.45,t+Math.cos(a*1.7+r)*.5,{r:[Math.sin(a)*.3,a,Math.cos(a*3)*.3],rust:.8,seed:a+r,hull:a<3})});let s=function(){let e=m_({vc:!0}),t=e.onBeforeCompile;return e.onBeforeCompile=(e,n)=>{t(e,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 deck;
attribute vec2 sty;
varying vec4 vDk;
varying vec2 vSt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vDk = deck;
vSt = sty;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>

varying vec4 vDk;
varying vec2 vSt;
float dkH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float dkN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(dkH(i), dkH(i + vec2(1, 0)), f.x), mix(dkH(i + vec2(0, 1)), dkH(i + vec2(1, 1)), f.x), f.y); }
float dkBar(vec2 p, vec2 c, vec2 h) { vec2 q = abs(p - c) - h; return step(max(q.x, q.y), 0.0); }
float dkDigit(vec2 p, float n) {
  int d = int(mod(n, 10.0));
  int m = d == 0 ? 63 : d == 1 ? 6 : d == 2 ? 91 : d == 3 ? 79 : d == 4 ? 102 : d == 5 ? 109 : d == 6 ? 125 : d == 7 ? 7 : d == 8 ? 127 : 111;
  float r = 0.0;
  if ((m & 1) > 0) r = max(r, dkBar(p, vec2(0.0, -0.5), vec2(0.28, 0.08)));
  if ((m & 2) > 0) r = max(r, dkBar(p, vec2(0.27, -0.25), vec2(0.08, 0.28)));
  if ((m & 4) > 0) r = max(r, dkBar(p, vec2(0.27, 0.25), vec2(0.08, 0.28)));
  if ((m & 8) > 0) r = max(r, dkBar(p, vec2(0.0, 0.5), vec2(0.28, 0.08)));
  if ((m & 16) > 0) r = max(r, dkBar(p, vec2(-0.27, 0.25), vec2(0.08, 0.28)));
  if ((m & 32) > 0) r = max(r, dkBar(p, vec2(-0.27, -0.25), vec2(0.08, 0.28)));
  if ((m & 64) > 0) r = max(r, dkBar(p, vec2(0.0, 0.0), vec2(0.28, 0.08)));
  return r;
}
`).replace(`#include <color_fragment>`,`#include <color_fragment>
${w0}`)},e.customProgramCacheKey=()=>`deck`,e}(),c=[],l=(e,n)=>{if(!e.fills.length)return null;e.hulls.length||e.addHull(new Y(.001,.001,.001));let r=p1(e.build(),s,n);return t.add(r),r};return r.forEach(e=>{let t=l(e.m,!0),r=l(e.f,!1);c.push({x:e.x,z:e.z,half:n/2,hull:t?.userData.hull??null,detail:r})}),l(o,!0),e.chunks=c,e.hullMat=h_,[]},ramps:iy,navRects:iy.map(e=>{let t=e.sign*6.6;return{x:e.axis===`x`?e.x+t:e.x,z:e.axis===`z`?e.z+t:e.z,w:e.axis===`x`?4.8:2,d:e.axis===`z`?4.8:2,y:0,h:2}}),solids:[yv(`mast`,0,0,3,3,0,22),Sv(0,-4.5,12,6,11),Sv(0,4.5,12,6,11),Sv(-4,0,4,3,11),Sv(4,0,4,3,11),yv(`beam`,14,4.5,16,2,10.6,.4),yv(`beam`,-14,-4.5,16,2,10.6,.4),Sv(0,18,14,3,4.4),xv(-10,18,5,3,2.2,0),xv(10,18,5,3,2.2,3),bv(`cars`,-7,28.5,3,1.3),bv(`drums`,8,21.5,1.6,1.6),bv(`tires`,-16,37,2,2),bv(`cab`,16,36,3,1),xv(-24,30,6,4,2.2,2),Sv(-31,34,6,5,4.4),xv(26,32,5,4,2.2,1),xv(16.5,12,5,3,2.2,1),xv(23,12,6,5,4.4,0),xv(31,7,6,5,6.6,2),xv(25,4.5,6,4,8.8,3),xv(37,21,5,4,2.2,0),xv(21,24,4,3,2.2,2),yv(`tank`,-28,-4,8,8,0,10),Sv(-28,2,11,4,4.4),xv(-19,3,4,4,2.2,1),xv(-37,10,5,4,2.2,3),yv(`furnace`,-28,-26,10,6,0,4.4),xv(-19,-26,4,4,2.2,2),Sv(-28,-35,9,4,12),yv(`chimney`,-36,-35,3,3,0,24),yv(`chimney`,-20,-36,3,3,0,24),Sv(30,-31,9,5,10),xv(19,-24,4,4,2.2,3),xv(25.5,-23,5,3,4.4,1),yv(`wheelbase`,30,-40,7,3,0,2.2),bv(`drums`,-13,-20,1.6,1.6),bv(`tires`,14,-10,2,2),...ry,...ay,...oy,...sy,...cy,...uy,...dy],movers:[{x:0,z:-9.5,y:-.2,w:3.2,d:3,h:.4,to:{x:0,y:10.6,z:-9.5},period:12},{x:36.5,z:-31,y:-.2,w:3,d:3,h:.4,to:{x:36.5,y:9.6,z:-31},period:11}],bouncers:[Tv(3,18,4.4,21),Tv(-28,2,4.4,17),Tv(-28,-27.5,4.4,21),Tv(25.5,-23,4.4,19),Tv(-31,34,4.4,14),Tv(-9,-18,0,15),Tv(13,-5,0,15),Tv(-14,7,0,15),Tv(33,14,0,15),Tv(-33,-36,0,15)],hooks:[Cv(0,9,21.5,.3),Cv(0,14.5,9,.38),Cv(18,15.5,-17,.65),Cv(-17,15.5,-16,.52),Cv(-17,15.5,9,.52),Cv(15.5,15.5,10,.52),Cv(28,14,-26,.25),Cv(-24.5,16,-30.5,.28),Cv(-23,14,6,.4),Cv(26,14,6,.2),Cv(-10,9,-21,.2),Cv(10,9,-21,.2),Cv(-30,9,24,.25),Cv(33,9,25,.25)],pits:[{x:12,z:25,w:5,d:4},{x:-14,z:25,w:5,d:4},{x:-13,z:-9.5,w:4,d:3},{x:15,z:-15,w:6,d:4},{x:37,z:-7,w:4,d:9},{x:-40,z:-14,w:5,d:8}],spawns:[wv(0,11,-5),wv(3.5,11,4.5),wv(-3.5,11,4.5),wv(23,4.4,12),wv(31,6.6,7),wv(25,8.8,4.5),wv(-31.5,4.4,2),wv(-28,10,-4),wv(-31,4.4,-25),wv(-30,12,-35),wv(31.5,10,-31),wv(-4,4.4,18),wv(5.5,4.4,18),wv(-31,4.4,34.8),...ry.filter(e=>Math.min(e.w,e.d)>=2.6).map(e=>wv(e.x,4.4,e.z))],posts:[wv(0,11,-5),wv(3.5,11,4.5),wv(-3.5,11,4.5),wv(-28,10,-4),wv(-30,12,-35),wv(31.5,10,-31),wv(25,8.8,4.5)],aid:[[wv(-14,0,15),wv(14,0,0),wv(-33,0,17),wv(30,0,16),wv(0,0,-20)],[wv(-2,4.4,18),wv(23,4.4,13),wv(-32.5,4.4,2.5),wv(-25,4.4,-25),wv(-32,4.4,33),wv(39,4.4,2),wv(12,4.4,-30),wv(-8,4.4,40)],[wv(0,11,5.5),wv(-28,10,-5),wv(-26,12,-35),wv(32.5,10,-31),wv(25,8.8,4)]],decor:[],waves:{drones:0,throwers:0,high:0,bombChance:.25},districts:[{key:`crane`,x:0,z:0},{key:`smelter`,x:-28,z:-30},{key:`wheel`,x:30,z:-32},{key:`tank`,x:-28,z:-3},{key:`port`,x:26,z:10}],boss:{x:0,z:-36}},py=(e,t,n,r,i,a,o,s={})=>({kind:e,x:t,z:n,w:r,d:i,y:a,h:o,...s}),my=(e,t,n,r,i)=>({kind:`cover`,style:e,x:t,z:n,w:r,d:i,y:0,h:2.2}),hy={..._0,endless:fy,test:{size:22,start:{x:0,y:0,z:10,yaw:0},solids:[py(`container`,-11,1,6,3,0,2.2,{color:0}),py(`container`,-11,-7,6,3,0,2.2,{color:1}),py(`container`,-11,-15,5,4,0,4.2,{color:3}),py(`beam`,-3.5,-15,10,.8,3.7,.5),py(`container`,12,-3,3,6,0,2.2,{color:2}),py(`container`,12,6,3,4,0,1.3,{color:0}),py(`slab`,16,-14,5,5,3.6,.4),py(`slab`,-12,11,4,4,2.8,.4),py(`beam`,2,16,8,.8,1.4,.4),my(`drums`,6,-4,1.6,1.6),my(`cars`,-6,-3,3,1.3),my(`tires`,-6,8,2,2)],movers:[{x:3,z:-15,y:3.7,w:3,d:3,h:.4,to:{x:11,y:3.7,z:-15},period:7}],bouncers:[{x:8,z:-10,r:1.1,y:0,h:.3,power:15},{x:-17,z:6,r:1.1,y:0,h:.3,power:14}],hooks:[{x:-4,y:7.5,z:-10},{x:-11,y:7,z:-3},{x:12,y:6.5,z:2},{x:5,y:8,z:-18},{x:-18,y:6,z:12}],pits:[{x:-11,z:-3,w:6,d:5},{x:9,z:11,w:4,d:4},{x:0,z:-19,w:8,d:4}],spawns:[{x:-11,y:2.2,z:1},{x:-11,y:4.2,z:-15},{x:12,y:2.2,z:-3},{x:16,y:4,z:-14},{x:-12,y:3.2,z:11}],waves:{drones:1,throwers:1,high:1,bombChance:.3}},yard:{size:16,start:{x:0,y:0,z:1,yaw:0},solids:[my(`cars`,-6,-2.5,3,1.2),my(`drums`,6,-5,1.6,1.6),my(`press`,0,-9,4,1),my(`container`,-10,5,1.2,3),my(`tires`,9,4,2,2),my(`cab`,-2,9,3,1),my(`drums`,11,-11,1.6,1.6),my(`container`,-11,-10,2,1.2)],movers:[],bouncers:[],hooks:[{x:-8,y:7,z:-6},{x:8,y:7,z:8}],pits:[],spawns:[],waves:{drones:0,throwers:0,high:0,bombChance:0}}},gy=Math.PI,_y=A.clamp,vy=[4157324,0xa8452e,6982234,0xc99a2e];function yy(e){return e.x0=e.x-e.w/2,e.x1=e.x+e.w/2,e.z0=e.z-e.d/2,e.z1=e.z+e.d/2,e.bot=e.y,e.top=e.y+e.h,e}function by(e,t,n,r=.14){let i=t.y+t.h-.035;[-1,1].forEach(a=>{e.add(new Y(t.w+.04,.09,r),n,{p:[t.x,i,t.z+a*(t.d/2-r/2+.02)],jit:.05,hull:!1,fn:e=>Math.floor(e*2.5)%2?n:2829634}),e.add(new Y(r,.09,t.d+.04),n,{p:[t.x+a*(t.w/2-r/2+.02),i,t.z],jit:.05,hull:!1,fn:(e,t,r)=>Math.floor(r*2.5)%2?n:2829634})})}const xy=(e,t,n,r,i,a)=>{[-1,1].forEach(o=>[-1,1].forEach(s=>e.add(new Y(.22,r,.22),i,{p:[t+o*.7,r/2,n+s*.7],rust:.4,seed:a+o+s})));for(let a=1;a<r;a+=2.2)e.add(new Y(1.6,.14,.14),i,{p:[t,a,n+.7],hull:!1}),e.add(new Y(2.1,.1,.1),i,{p:[t,a+1.1,n+.7],r:[0,0,(a%4.4<2.2?1:-1)*.95],hull:!1})},Sy=Math.PI*2,Cy=e=>{let t=Math.sin(e*91.7+13.3)*43758.5453;return t-Math.floor(t)};function wy(e,t,n,r){let a=document.createElement(`canvas`);a.width=a.height=256;let o=a.getContext(`2d`);o.translate(128,128),o.beginPath();for(let e=0;e<n*2;e++){let t=e/(n*2)*Sy-Math.PI/2,r=e%2?74+Cy(e)*16:112+Cy(e+40)*12,i=Math.cos(t)*r,a=Math.sin(t)*r;e===0?o.moveTo(i,a):o.lineTo(i,a)}if(o.closePath(),o.lineJoin=`round`,o.lineWidth=r?0:14,o.strokeStyle=`#14101f`,r||o.stroke(),o.fillStyle=e,o.fill(),!r){o.save(),o.scale(.62,.62),o.beginPath();for(let e=0;e<n*2;e++){let t=e/(n*2)*Sy-Math.PI/2,r=e%2?74+Cy(e)*16:112+Cy(e+40)*12;e===0?o.moveTo(Math.cos(t)*r,Math.sin(t)*r):o.lineTo(Math.cos(t)*r,Math.sin(t)*r)}o.closePath(),o.fillStyle=`rgba(255,244,194,0.38)`,o.fill(),o.restore()}if(t){let e=74;for(o.font=`900 ${e}px Impact, "Arial Black", sans-serif`;o.measureText(t).width>176&&e>30;)e-=4,o.font=`900 ${e}px Impact, "Arial Black", sans-serif`;o.rotate(-.13),o.textAlign=`center`,o.textBaseline=`middle`,o.lineWidth=13,o.strokeStyle=`#14101f`,o.strokeText(t,0,6),o.fillStyle=`#fff4c2`,o.fillText(t,0,6)}let s=new Ca(a);return s.colorSpace=i,s}const Ty=(()=>{let e=null;return()=>e??=wy(`#ffe27a`,``,9,!0)})(),Ey=Math.PI,e2=3817810,t2=0xb9703a;function n2(e){let t=new ss;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}function r2(e,{X0:t,SY:n,SZ:r}){let i=new f1,a=h1(n2([[-.23,-.045],[-.23,.035],[-.17,.05],[-.05,.05],[.02,.062],[.12,.062],[.19,.04],[.19,-.05],[.08,-.05],[.04,-.075],[-.03,-.075],[-.06,-.05]]),.086,.012,4).rotateY(Ey/2);i.add(a,7314616,{rust:.55,seed:3,jit:.1,fn:(e,t,n)=>n>-.13&&n<-.098&&t>-.04?0xe9b92f:7314616});let o=_1([[.001,0],[.032,0],[.036,.02],[.036,.08],[.05,.09],[.05,.1],[.036,.11],[.036,.16],[.05,.17],[.05,.18],[.037,.19],[.037,.22],[.046,.235],[.046,.25],[.001,.25]],14).rotateX(-Ey/2);i.add(o,e2,{p:[0,0,-.15],rust:.4,seed:5,fn:(e,t,n)=>Math.abs((n+.15)%.09)<.012?t2:e2});let s=h1(n2([[-.09,-.04],[-.15,-.04],[-.185,-.2],[-.115,-.2]]),.05,.01,3).rotateY(Ey/2);i.add(s,2829634,{fn:(e,t)=>Math.floor(t*38)%2?2829634:4867424}),i.add(new xc(.032,.006,5,12,Ey).rotateZ(Ey).rotateY(Ey/2),e2,{p:[0,-.075,0]});for(let e=0;e<5;e++)i.add(h1(n2([[-.007,0],[.007,0],[.005,.04],[-.005,.04]]),.09,.004,2).rotateY(Ey/2),t2,{p:[0,.062,-.035-e*.028],rust:.3,seed:e});i.add(new X(.03,.03,.022,12).rotateZ(Ey/2),2763316,{p:[-.066,0,-.08]}),i.add(new to(.023,12).rotateY(-Ey/2),0xf3e9c8,{p:[-.0775,0,-.08],hull:!1,jit:0}),i.add(v1([[-.066,0,-.08],[-.075,.03,-.12],[-.045,.03,-.17],[-.034,0,-.19]],.005,14,4),t2,{hull:!1,jit:0}),i.add(new X(.014,.017,.03,8),e2,{p:[t,.062,r]}),i.add(new xc(.04,.007,5,12,Ey).rotateY(Ey/2),t2,{p:[0,.048,.205],rust:.3}),i.add(new X(.026,.026,.02,12).rotateX(Ey/2),2763316,{p:[0,-.005,.248]}),i.add(new to(.019,12),0xf3e9c8,{p:[0,-.005,.2585],hull:!1,jit:0}),i.add(new X(.0035,.0035,.018,4).rotateX(Ey/2).rotateZ(.6),0xb8381c,{p:[.004,.001,.262],hull:!1,jit:0}),i.add(h1(n2([[-.01,0],[.01,0],[.012,.025],[-.012,.025]]),.05,.004,2).rotateY(Ey/2),0xe9b92f,{p:[0,.05,.19],rust:.3}),[[.058,.03,-.06],[-.058,.03,-.06],[.058,0,.1],[-.058,-.02,.15],[.058,0,-.15],[-.058,0,.2]].forEach(e=>i.add(new yc(.01,6,4),0xd8c9a0,{p:e,hull:!1,jit:.1}));let c=p1(i.build(),E_());e.add(c);let l=m_({color:2236979,emissive:3820122,ei:1.4});new mr;let u=[];[-1,1].forEach(e=>[.022,-.02].forEach(t=>{let n=new eo(.0055,.26,3,6).rotateX(Ey/2);n.translate(e*.0585,t,0),u.push(n)}));let d=new J(function(e){let t=[],n=[],r=0,i=[];e.forEach(e=>{let a=e.attributes.position,o=e.attributes.normal;for(let e=0;e<a.count;e++)t.push(a.getX(e),a.getY(e),a.getZ(e)),i.push(o.getX(e),o.getY(e),o.getZ(e));e.index.array.forEach(e=>n.push(e+r)),r+=a.count});let a=new mr;return a.setAttribute(`position`,new nr(t,3)),a.setAttribute(`normal`,new nr(i,3)),a.setIndex(n),a}(u),l);e.add(d);let f=new J(new xc(.0485,.006,6,24),l);f.position.set(0,0,-.385),e.add(f);let p=new J(new xc(.044,.007,8,24),l);p.position.set(t,n,r),e.add(p);let m=new J(new X(.03,.03,1,16,1,!0),v_);m.position.set(0,n,r),m.rotation.z=Ey/2,m.renderOrder=2,e.add(m);let h=m_({color:3817810}),g=new J(new X(.008,.008,1,6),h);g.rotation.z=Ey/2,g.position.set(0,n-.037,r),e.add(g);let _=new J(new xc(.034,.006,6,16).rotateY(Ey/2),h);_.position.set(0,n,r),e.add(_);let v=new dt;v.position.set(0,0,-.4),e.add(v);let y=new Er({map:Ty(),color:0xffffff,transparent:!0,depthWrite:!1,fog:!1}),b=new fi(y);return b.position.set(0,0,-.43),b.visible=!1,e.add(b),{stripeMat:l,muzzleRing:f,chamberRing:p,tube:m,rail:g,endRing:_,muzzle:v,flashMat:y,flashMesh:b}}const i2=e=>new yi(e),a2=[[`walker`,[0,1,2,3,4]],[`drone`,[1,2,3]],[`thrower`,[2,3,4]]];let o2=null;async function s2(e,t,n=()=>0){let{scene:r,renderer:i}=e,a=t.cam,o=[],s=()=>new Promise(e=>setTimeout(e,16));o2??=function(){let e=new Y(1,1,1);e.setAttribute(`color`,new En(new Float32Array(e.attributes.position.count*3).fill(1),3));let t=document.createElement(`canvas`);t.width=t.height=4;let n=new Ca(t),r=new G,i=m_({vc:!0}),a=m_(),o=t=>r.add(new J(e,t)),s=(t,n)=>{let i=new ma(e,t,1);i.setMatrixAt(0,new V),n&&i.setColorAt(0,new K(1,1,1)),r.add(i)};for(let e of[0,1,2])for(let t of[!0,!1])for(let n of[!0,!1]){let r=i2({side:e,fog:t,transparent:n});o(r),n||s(r)}for(let e of[i2({map:n}),i2({map:n,transparent:!0}),i2({map:n,polygonOffset:!0}),i2({vertexColors:!0}),i,a,h_])o(e),s(e);return s(i,!0),s(a,!0),r.add(new fi(new Er({map:n,transparent:!0,fog:!1,depthTest:!1,depthWrite:!1}))),r.scale.setScalar(1e-4),r}();for(let[e,n]of a2)t.enemies.make(e,{x:0,y:e===`drone`?6:0,z:-6},n,{instant:!0});r.add(o2),t.rainbow.prime(!0);try{for(let e of t.fx.prime())i.initTexture(e);n(.2),await s(),r.traverse(e=>{o.push([e,e.visible,e.frustumCulled,e.count]),e.visible=!0,e.frustumCulled=!1,e.isInstancedMesh&&!e.count&&(e.count=1)}),await Promise.race([i.compileAsync(r,a),new Promise(e=>setTimeout(e,8e3))]),n(.7),await s();let e=a.layers.mask,c=i.getContext();a.layers.enableAll(),i.render(r,a),c.readPixels(0,0,1,1,c.RGBA,c.UNSIGNED_BYTE,/* @__PURE__ */ new Uint8Array(4)),a.layers.mask=e}finally{for(let[e,t,n,r]of o)e.visible=t,e.frustumCulled=n,e.isInstancedMesh&&(e.count=r);r.remove(o2),await s(),t.rainbow.prime(!1)}n(1)}const c2={en:{wave:`Wave`,level:`Level`,bots:`Enemies left`,score:`Score`,ball:`Ball`,inv:`SAFE!`,lock:`Click the game to aim with the mouse · Esc - pause`},ru:{wave:`Волна`,level:`Уровень`,bots:`Осталось врагов`,score:`Счёт`,ball:`Шар`,inv:`ЩИТ!`,lock:`Кликни по игре — целиться мышью · Esc — пауза`}},l2=A.clamp,u2=Math.PI,d2=Math.PI,f2=3817810,p2=0xb9703a,m2=0xe9b92f,h2=1973038,g2=[{hipX:.45,hipY:1,legL:1,shX:1.2,shY:4,headY:4.45,headS:1,armS:[1,1],y0:1.28,y1:4.45,rad:.96,zs:.5,dockY:2.9,dockH:3.25,dockW:1,swing:.55,armSwing:.5,steel:5334399,acc:0xb5532a,bucket:0xb9c3cf,name:`boiler`},{hipX:.32,hipY:2.05,legL:2.05,shX:.9,shY:4.3,headY:4.65,headS:.86,armS:[.85,1.3],y0:2.1,y1:4.65,rad:.62,zs:.6,dockY:3.3,dockH:2.2,dockW:.8,swing:.4,armSwing:.45,steel:5212794,acc:0xd9a441,bucket:0xe0d8c0,name:`tall`},{hipX:.82,hipY:.42,legL:0,shX:1.42,shY:2.75,headY:3,headS:1.05,armS:[1.1,.65],y0:.8,y1:3,rad:1.15,zs:.38,dockY:1.95,dockH:2,dockW:1,swing:.05,armSwing:.4,steel:0xb5ad96,acc:4157324,bucket:9085112,name:`squat`,track:!0}],_2={},v2=[null,7039626,5929560];function y2(e,t,n=5,r=16){return new xc(e,t,n,r).rotateX(d2/2)}const b2=[function(e,t){e.add(_1([[.55,.28],[.52,.4],[.46,.78],[.4,.92],[.2,.99],[.001,1]],12),t.bucket,{s:[1,1,.85],rust:.5,seed:6,jit:.1,grime:.2,grimeH:1}),e.add(y2(.57,.045,4,14),0xd8dde3,{p:[0,.3,0],s:[1,1,.85],hull:!1}),e.add(new xc(.34,.025,4,10,d2),f2,{p:[0,.97,0],hull:!1}),e.add(new xc(.235,.06,5,10),2763316,{p:[-.2,.56,.4],hull:!1}),e.add(new xc(.17,.05,5,10),2763316,{p:[.24,.58,.4],hull:!1}),e.add(v1([[.12,.98,0],[.2,1.3,0],[-.04,1.65,0],[.1,2,0]],.02,10,3),f2,{jit:0}),e.add(new yc(.08,5,4),0xff6b35,{p:[.1,2.03,0],jit:0,hull:!1})},function(e,t){e.add(_1([[.001,.2],[.46,.22],[.62,.45],[.64,.72],[.54,1.02],[.28,1.18],[.001,1.22]],14),t.bucket,{s:[1,1,.85],rust:.45,seed:6,jit:.1}),e.add(new xc(.36,.1,6,16),2763316,{p:[0,.66,.53],hull:!1}),e.add(new X(.66,.74,.12,14,1,!1,-d2/2,d2),t.acc,{p:[0,1.04,.34],r:[.2,0,0],s:[1.05,1,.95],rust:.3,seed:3}),e.add(v1([[.36,1.05,0],[.62,1.4,0],[.74,1.66,0]],.05,6,4),f2,{jit:0}),e.add(_1([[.001,0],[.26,.04],[.52,.2],[.46,.23],[.24,.11],[.001,.08]],14),0xc9c2b0,{p:[.8,1.76,0],r:[1.15,0,-.45],rust:.35,seed:11}),e.add(v1([[.8,1.76,.05],[.72,1.9,.34]],.025,2,3),f2,{hull:!1,jit:0}),e.add(new yc(.09,6,4),0xff6b35,{p:[.72,1.92,.36],jit:0,hull:!1})},function(e,t){e.add(h1(m1(1.72,.82,.16),.66,.05,4),t.bucket,{p:[0,.66,0],rust:.45,seed:6,jit:.1}),e.add(h1(m1(1.42,.56,.1),.06,.015,4),h2,{p:[0,.68,.34],jit:.04,hull:!1}),[-.5,-.17,.17,.5].forEach((t,n)=>e.add(new X(.055,.055,.07,8).rotateX(d2/2),n%2?m2:0xb8381c,{p:[t,.32,.35],jit:0,hull:!1})),[-1,1].forEach(t=>{e.add(v1([[t*.78,.86,0],[t*1.14,.98,0],[t*1.22,1.38,0],[t*1.22,1.76,0]],.13,10,6),p2,{rust:.45,seed:5+t}),e.add(new X(.21,.16,.18,8),f2,{p:[t*1.22,1.82,0],jit:.1})})}],x2=/* @__PURE__ */ new Map;function S2(e,t){let n=`${e}_${t}`;if(_2[n])return _2[n];let r=t&&v2[t]&&e!==2?{...g2[e],steel:e===1?[0,6978224,8030794][t]:v2[t]}:g2[e];if(_2[n]={d:r,torso:function(e){let t=new f1,{y0:n,y1:r,rad:i,zs:a}=e;t.add(_1([[.001,n],[i*.65,n],[i*.88,n+.1],[i*.97,n+.32],[i,n+.6],[i,r-.55],[i*.94,r-.3],[i*.73,r-.13],[i*.4,r-.03],[.001,r]],14),e.steel,{s:[1,1,a],rust:.8,seed:1,jit:.1,grime:.35,grimeH:r*.6}),[.2,.55,.9].forEach((e,o)=>t.add(y2(i*1.015,.05,4,16),o===1?0x9a4a24:f2,{p:[0,n+(r-n)*e,0],s:[1,1,a],rust:.5,seed:o,hull:!1}));let o=i*a-.01;t.add(h1(m1(e.dockW,e.dockH,.26),.12,.03,4),e.acc,{p:[0,e.dockY,o],rust:.3,seed:4,jit:.15}),t.add(h1(m1(e.dockW-.26,e.dockH-.25,.2),.1,.02,4),h2,{p:[0,e.dockY,o+.06],jit:.05,hull:!1});for(let n=0;n<3;n++)[-1,1].forEach(r=>t.add(new yc(.045,4,3),0xd8c9a0,{p:[r*(e.dockW/2-.1),e.dockY-e.dockH/2+.3+n*(e.dockH-.6)/2,o+.1],jit:.2,hull:!1}));return e.name===`tall`?(t.add(y2(.5,.17,5,12),3816006,{p:[0,e.y0+.05,0],s:[1,1,.6],jit:.2,hull:!1}),t.add(_1([[.001,0],[.3,0],[.34,.1],[.34,.5],[.001,.55]],10),e.acc,{p:[0,e.y1-.05,0],s:[1,1,.6],rust:.4,seed:5})):(t.add(h1(m1(.42,.56,.06),.05,.015,3),5212811,{p:[-(i*.74),e.dockY-.6,o],r:[0,0,.1],rust:.5,seed:9,hull:!1}),t.add(new X(.17,.17,.07,10).rotateX(d2/2),2763316,{p:[i*.75,e.dockY+.6,o],hull:!1}),t.add(new X(.135,.135,.02,10).rotateX(d2/2),0xf3e9c8,{p:[i*.75,e.dockY+.6,o+.04],hull:!1,jit:0}),t.add(new Y(.02,.12,.01),0xb8381c,{p:[i*.75,e.dockY+.63,o+.055],r:[0,0,-.7],hull:!1,jit:0})),e.name===`boiler`&&(t.add(v1([[.72,1.5,.45],[.8,2.2,.48],[.7,2.9,.47],[.72,3.3,.46]],.055,10,4),p2,{rust:.3,seed:3,hull:!1}),t.add(y2(.62,.2,5,14),3816006,{p:[0,1.2,0],s:[1,1,.55],jit:.2})),t.add(_1([[.001,0],[.11,0],[.11,.85],[.17,.95],[.17,1],[.001,1]],6),f2,{p:[i*.55,r-.25,-.25],rust:.6,seed:2}),[-1,1].forEach(n=>t.add(new yc(.26,6,4),f2,{p:[n*e.shX,e.shY,0]})),t.build()}(r),head:function(e,t){let n=new f1;return n.add(y2(.3,.07,4,8),f2,{p:[0,.1,0],hull:!1}),b2[t](n,e),n.build()}(r,e),leg:r.track?function(e){let t=new f1,n=h1(m1(1.5,.8,.4),.5,.05,6).rotateY(d2/2);return t.add(n,3093312,{jit:.1,fn:(e,t,n)=>Math.floor(n*7)%2?3093312:4541276}),[-.55,.55].forEach(n=>t.add(new X(.24,.24,.56,8).rotateZ(d2/2),e.acc,{p:[0,0,n],rust:.4,seed:2,hull:!1})),t.build()}(r):function(e){let t=new f1,n=e.legL;t.add(new yc(.2,6,5),f2,{jit:.1,hull:!1}),t.add(v1([[0,-.05,0],[.02,-.3*n,.05],[0,-.55*n,0]],.1,6,5),e.name===`tall`?e.acc:p2,{rust:.5,seed:5}),t.add(new yc(.17,6,5),f2,{p:[0,-.55*n,0],hull:!1});let r=n-.12-.55*n;t.add(new X(.085,.085,r,6),6976384,{p:[0,-.55*n-r/2,0],rust:.5,seed:8});let i=[];for(let e=0;e<=14;e++){let t=e/14*d2*4;i.push([Math.cos(t)*.14,-(n-.42)-e/14*.26,Math.sin(t)*.14])}return t.add(v1(i,.018,24,3),0xc9c2b0,{hull:!1,jit:.1}),t.add(new yc(1,7,5),3093312,{p:[0,-(n-.12),.12],s:[.3,.15,.46],jit:.15}),t.build()}(r),arm:function(){let e=new f1;return e.add(new yc(.42,8,4,0,d2*2,0,d2/2),0xb5532a,{p:[0,.02,0],s:[1,.8,1],rust:.5,seed:12,jit:.12}),e.add(new X(.12,.12,.85,6),f2,{p:[0,-.5,0],rust:.4,seed:2}),e.add(new X(.06,.06,.4,5),0xd8dde3,{p:[0,-1.05,0],jit:.05,hull:!1}),e.add(new yc(.17,6,5),2763316,{p:[0,-1.22,0],hull:!1}),e.add(new X(.11,.1,.78,6),6976384,{p:[0,-1.6,0],rust:.5,seed:4,fn:(e,t)=>t<-1.45&&t>-1.6?m2:6976384}),e.add(new xc(.24,.055,4,8,d2*.95),0xc9c2b0,{p:[-.18,-2.15,0],r:[0,0,d2/2],rust:.3,seed:6}),e.add(new xc(.24,.055,4,8,d2*.95),0xc9c2b0,{p:[.18,-2.15,0],r:[0,0,-d2/2],rust:.3,seed:7}),e.build()}()},!_2.shared){let e=[[new yc(.18,8,6).translate(-.2,.56,.42),new yc(.12,8,6).translate(.24,.58,.43)],[new yc(.29,12,8).translate(0,.66,.42)],[new Y(.42,.22,.1).rotateZ(-.2).translate(-.36,.73,.38),new Y(.42,.22,.1).rotateZ(.2).translate(.36,.73,.38)]];_2.shared={lamps:e.map(e=>e.length>1?o_(e):e[0]),capGeo:new X(.19,.19,1,12,1,!0),ringGeo:new xc(.19,.04,5,12).rotateX(d2/2),ringMat:m_({color:2763316}),plane:new gc(1,1)}}return _2[n]}const C2={walk:new yi({color:0xff3a1a,fog:!1}),on:new yi({color:0xffd23d,fog:!1}),off:new yi({color:5909008,fog:!1})};g2.length;function w2(e,t,n=0,r=0,a=0){let o=S2(n,a),s=_2.shared,c=o.d,l=m_({vc:!0});l.color.setRGB(1,1,1).multiplyScalar(.9+Math.random()*.15);let u=new G;u.scale.setScalar(e);let d=(e,t,n,r)=>{let i=p1(e,l);return i.position.set(t,n,r),u.add(i),i},f=d(o.torso,0,0,0),p=d(o.head,0,c.headY,0);p.scale.setScalar(c.headS);let m=d(o.leg,-c.hipX,c.hipY,0),h=d(o.leg,c.hipX,c.hipY,0),g=d(o.arm,-c.shX,c.shY,0),_=d(o.arm,c.shX,c.shY,0);g.scale.set(c.armS[0],c.armS[1],c.armS[0]),_.scale.set(-c.armS[0],c.armS[1],c.armS[0]);let v=new J(s.lamps[n],C2.walk);if(p.add(v),r&&n!==1){let e=new J(s.plane,function(e,t){let n=`${e}|${t}`;if(!x2.has(n)){let r=document.createElement(`canvas`);r.width=96,r.height=112;let a=r.getContext(`2d`);a.fillStyle=`#2b2d42`,a.beginPath(),a.roundRect(4,4,88,104,14),a.fill(),a.lineWidth=6,a.strokeStyle=`#14101f`,a.stroke(),a.font=`900 72px Impact, "Arial Black", sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.lineWidth=9,a.strokeStyle=`#14101f`,a.strokeText(String(e),48,60),a.fillStyle=t,a.fillText(String(e),48,60);let o=new Ca(r);o.colorSpace=i,x2.set(n,new yi({map:o,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}))}return x2.get(n)}(r,n===2?`#ffd23d`:`#ffffff`)),t=n===2?[.5,.58]:[.4,.46];e.scale.set(t[0],t[1],1),e.position.set(-(c.rad*.74),c.dockY-.6,c.rad*c.zs+.04),f.add(e),e.rotation.z=.1}let y=new G,b=new J(s.capGeo,__);b.renderOrder=2;let x=new J(s.ringGeo,s.ringMat),S=new J(s.ringGeo,s.ringMat);y.add(b,x,S);let C=null,w={body:u,mat:l,tier:0,isThrower:!1,parts:[f,p,m,h,g,_],legs:[m,h],arms:[g,_],head:p,torso:f,lamp:v,cap:y,glass:b,ringB:x,ringT:S,len:0,lean:0,sparkT:0,S:e,BASE:t,state:-1,variant:n,capZ:0,setLen(e,n,r){let i=Math.max(.5,e);w.len=r||w.len===0?i:w.len+(i-w.len)*.3;let a=w.len*n+.06;b.scale.set(1,a,1),b.position.y=t+(w.len-1)*n/2,x.position.y=t-n*.5-.02,S.position.y=t+(w.len-1)*n+n*.5+.02,b.position.z=x.position.z=S.position.z=w.capZ},lod(e){e!==w.tier&&(w.tier=e,e===2&&!C&&(C=p1(function(e,t,n){let r=`${e}_${t}_${+!!n}`;if(T2[r])return T2[r];let i=S2(e,t).d,a=new f1,o=i.y1-i.y0;return a.add(new X(i.rad*.92,i.rad*.72,o,6),i.steel,{p:[0,i.y0+o/2,0],s:[1,1,i.zs],rust:.5,seed:1,hull:!1}),a.add(new Y(i.dockW,i.dockH,.12),i.acc,{p:[0,i.dockY,i.rad*i.zs],hull:!1}),a.add(new Y(i.dockW-.26,i.dockH-.25,.14),h2,{p:[0,i.dockY,i.rad*i.zs+.02],hull:!1}),a.add(new Y(e===2?1.7:.95,e===2?.8:.75,.7),i.bucket,{p:[0,i.headY+.6,0],hull:!1}),a.add(new Y(e===2?1.1:.55,.2,.08),0xff5a1a,{p:[0,i.headY+.62,.38],hull:!1,jit:0}),[-1,1].forEach(e=>{i.track?a.add(new Y(.5,.8,1.5),3093312,{p:[e*i.hipX,i.hipY,0],hull:!1}):a.add(new Y(.28,i.legL,.32),p2,{p:[e*i.hipX,i.hipY-i.legL/2,0],hull:!1}),(!n||e<0)&&a.add(new Y(.3,2.1*i.armS[1],.3),f2,{p:[e*i.shX,i.shY-1.05*i.armS[1],0],hull:!1})}),n&&(a.add(new Y(.36,3.2,.36),m2,{p:[1.9,4.1,0],r:[0,0,-.28],hull:!1}),a.add(new yc(.75,7,4),0xd8dde3,{p:[2.35,5.7,0],hull:!1}),a.add(new no(1.3,1.2,8),0xd8341f,{p:[0,4.75,-.3],r:[d2,0,0],hull:!1}),[[-.55,3107839],[.5,2480232]].forEach(([e,t])=>a.add(new yc(.45,6,4),t,{p:[e,5.5,-.3],hull:!1}))),a.addHull(new Y(.001,.001,.001)),T2[r]=a.build(),T2[r]}(n,a,w.isThrower),l,!1),u.add(C)),w.parts.forEach(t=>{t.visible=e<2&&!(w.isThrower&&t===_),t.userData.hull&&(t.userData.hull.visible=e===0)}),C&&(C.visible=e===2),b.visible=x.visible=S.visible=e<2)},setState(e){w.state=e;let t=e===-1?C2.walk:e===1?C2.on:C2.off;v.material=t,l.emissive.setHex(e===1?0xff9a00:0),l.emissiveIntensity=e===1?.55:1},animate(t,n,r,i,a){let o=r?Math.sin(n):0,s=1-Math.exp(-10*t),l=i?.06:r?Math.sin(n*.5)*.03:0;w.lean+=(l-w.lean)*s,u.rotation.z=w.lean,u.rotation.x=r?.07:i?-.1:0,u.position.y=(r?Math.abs(Math.cos(n))*(c.track?.03:.06):0)*e-(i?.04+Math.abs(Math.sin(a*11))*.015:0),m.rotation.x=o*c.swing,h.rotation.x=-o*c.swing,i?(c.track||(m.rotation.x=.35,h.rotation.x=-.2,m.rotation.z=.12,h.rotation.z=-.12),g.rotation.x=.2+Math.sin(a*9)*.12,_.rotation.x=.2+Math.cos(a*9)*.12,p.rotation.z=Math.sin(a*7)*.1-.5,p.rotation.x=.35):(m.rotation.z=h.rotation.z=0,g.rotation.x=-o*c.armSwing-.1,_.rotation.x=o*c.armSwing-.1,p.rotation.z=r?Math.sin(n)*.05:0,p.rotation.x=0),p.position.y=c.headY+(r?Math.abs(Math.sin(n+.6))*.08:0)}};return w}const T2={};let E2=null;const e4=Math.PI;let t4=null;const n4={walk:new yi({color:0xff3a1a,fog:!1}),on:new yi({color:0xffd23d,fog:!1}),off:new yi({color:5909008,fog:!1}),warn:new yi({color:0xffffff,fog:!1})},r4=[new yi({color:1314847,fog:!1}),new yi({color:0xffd23d,fog:!1})];let i4=null;function a4(e,t,n){let r=new ss;for(let n=0;n<10;n++){let i=n/10*e4*2+e4/2,a=n%2?t:e;r[n?`lineTo`:`moveTo`](Math.cos(i)*a,Math.sin(i)*a)}return r.closePath(),new vc(r).translate(0,0,n)}function o4(e=5){i4??=[a4(.27,.15,0),a4(.18,.085,.02)];let t=new G,n=i4.map((n,r)=>{let i=new ma(n,r4[r],e);return i.frustumCulled=!1,t.add(i),i}),r=new V,i=new M,a=new N,o=new N,s=new N(0,0,1);return t.visible=!1,{g:t,update(c,l){if(t.visible=c>.01,t.visible){for(let t=0;t<e;t++){let u=l*3.4+t/e*e4*2;a.set(Math.cos(u)*.95,Math.sin(l*5+t*1.7)*.07,Math.sin(u)*.7),i.setFromAxisAngle(s,Math.sin(l*4+t)*.35),r.compose(a,i,o.setScalar(c*(1+.18*Math.sin(u)))),n.forEach(e=>e.setMatrixAt(t,r))}n.forEach(e=>{e.instanceMatrix.needsUpdate=!0})}}}}const s4=A.clamp;function c4(e){let{kit:t,world:n,fx:r,sfx:i,chain:a}=e,o=new N,s=new N,c=new N,l=[],u=new yc(.26,14,10),d=new xc(.36,.035,5,18),f=m_({color:1314847,emissive:1314847}),p={caught:0,shotHits:0,thrown:0,dives:0,diveHits:0,crashes:0,stuck:0},m=1;function h(n,s,c,l={}){let u=e.S,d=new G,f,p,h;if(n===`drone`)f=function(){let e=function(){if(t4)return t4;let e=new f1;e.add(_1([[.001,0],[.26,.03],[.46,.18],[.5,.32],[.4,.5],[.2,.6],[.001,.62]],14),9063088,{rust:.4,seed:3,jit:.1}),e.add(new xc(.5,.05,5,16).rotateX(e4/2),0xffd23d,{p:[0,.29,0],jit:0,hull:!1}),e.add(new xc(.19,.06,6,14),2763316,{p:[0,.3,.46],hull:!1}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>{e.add(v1([[t*.3,.34,n*.2],[t*.66,.42,n*.42],[t*.78,.56,n*.5]],.055,6,4),3817810,{jit:.1}),e.add(new X(.1,.12,.14,8),3817810,{p:[t*.8,.58,n*.5]})}),[-1,1].forEach(t=>{e.add(v1([[t*.3,.14,0],[t*.52,-.06,.05],[t*.34,-.22,.08]],.045,8,4),0xc9c2b0,{jit:.1}),e.add(new no(.12,.34,5),0xff6b35,{p:[t*.3,.68,-.05],r:[0,0,-t*.5]})});let t=new X(.34,.34,.015,3,1),n=new Y(.66,.02,.09);return t4={body:e.build(),blade:n,disc:t,bladeMat:new yi({color:1314847}),eye:new yc(.15,10,8).translate(0,.3,.47),capGeo:new X(.19,.19,1,12,1,!0),ringGeo:new xc(.19,.04,5,12).rotateX(e4/2),ringMat:m_({color:2763316})}}(),t=m_({vc:!0}),n=new G,r=p1(e.body,t),i=new J(e.eye,n4.walk),a=new ma(e.blade,e.bladeMat,8);a.frustumCulled=!1;let o=new dt;o.position.y=.4,n.add(r,i,a,o);let s=new G,c=new J(e.capGeo,__);c.renderOrder=2;let l=new J(e.ringGeo,e.ringMat),u=new J(e.ringGeo,e.ringMat);s.add(c,l,u);let d=new V,f=new M,p=new N,m=new N(1,1,1),h=new N(0,1,0),g=0,_={body:n,mat:t,parts:[n],head:o,cap:s,len:0,sparkT:0,state:-1,variant:3,capZ:0,warn:!1,lean:0,setLen(e,t,r){let i=Math.max(.5,e);_.len=r||_.len===0?i:_.len+(i-_.len)*.3;let a=_.len*t+.06;c.scale.set(1,a,1),c.position.y=(_.len-1)*t/2,l.position.y=-t*.5-.02,u.position.y=(_.len-1)*t+t*.5+.02,n.position.y=u.position.y+.2},setState(e){_.state=e,i.material=e===-1?n4.walk:e===1?n4.on:e===2?n4.warn:n4.off,t.emissive.setHex(e===1?0xff9a00:e===2?0xff2020:0),t.emissiveIntensity=e===1?.55:e===2?.8:1},animate(e,t,r,i,o){g+=e*(i?7:_.warn?60:34);let s=0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([e,t])=>{for(let n=0;n<2;n++)f.setFromAxisAngle(h,e*t*g+n*e4/2),d.compose(p.set(e*.8,.68,t*.5),f,m),a.setMatrixAt(s++,d)}),a.instanceMatrix.needsUpdate=!0,n.rotation.z=i?Math.sin(o*6)*.3:Math.sin(o*2.3)*.06+_.lean,n.rotation.x=i?.25:_.warn?-.35:.1,n.position.x=_.warn?Math.sin(o*70)*.05:0;let c=_.warn?1.12+Math.sin(o*30)*.08:1;n.scale.setScalar(c)}};return _}(),h=p=0;else if(n===`thrower`)f=function(e,t){let n=w2(e,t,2,0,0);n.isThrower=!0;let r=function(){if(E2)return E2;let e=new f1;e.add(new X(.19,.25,2.5,8),0xc99a2e,{p:[0,1.25,0],rust:.3,seed:4,fn:(e,t)=>Math.floor(t*2.2)%2?0xffd23d:2829634}),e.add(new yc(.4,8,6),f2,{jit:.1}),e.add(new yc(.8,14,7,0,d2*2,d2/2,d2/2),0xd8dde3,{p:[0,3.15,0],rust:.3,seed:7}),e.add(new xc(.8,.12,6,18).rotateX(d2/2),0xff6b35,{p:[0,3.15,0],rust:.1});let t=new f1;return t.add(_1([[.001,0],[.3,0],[1.2,1.15],[1.32,1.25],[.001,1.05]],12),0xb8381c,{p:[0,4.15,-.3],rust:.25,seed:9,fn:(e,t,n)=>Math.floor((Math.atan2(n+.3,e)/d2+1)*6)%2?0xd8341f:0xfff4c2}),[[-.55,5.45,-.3,3107839],[.5,5.45,-.45,2480232],[0,5.7,-.15,0xffe600]].forEach(([e,n,r,i],a)=>t.add(new yc(.42,10,7),i,{p:[e,n,r],jit:.05,seed:a})),[-1,1].forEach(e=>t.add(new X(.09,.09,2.1,6),f2,{p:[e*.55,3.3,-.55],r:[0,0,e*.3],rust:.4,seed:e+2})),E2={arm:e.build(),pack:t.build()}}();n.arms[1].visible=!1;let i=new G;i.position.set(1.75,2.7,0),i.add(p1(r.arm,n.mat));let a=new dt;a.position.set(0,3.25,0),i.add(a);let o=p1(r.pack,n.mat);n.body.add(i,o),n.parts.push(i,o),n.cup=a,n.wind=0;let s=n.animate;return n.animate=(e,t,r,a,o)=>{s(e,t,r,a,o);let c=n.wind;i.rotation.x=a?1.3+Math.sin(o*8)*.1:c>0?-1.25*Math.min(1,c*1.35):c<0?1.15*-c:-.15,i.rotation.z=a?-.5:-.28,a||(n.arms[0].rotation.x=c>0?-1.2*c:n.arms[0].rotation.x)},n}(u,1.1*u),p=1.1*u,h=.4*u+.16;else{let t=c.length,n=Math.random(),r=t<=3?n<.6?2:n<.8?0:1:t===4?n<.34?0:n<.67?1:2:n<.55?1:n<.85?0:2;e.forceVar!==null&&(r=e.forceVar),p=1.1*u,h=.4*u+.16,f=w2(u,p,r,1+Math.floor(Math.random()*99),Math.floor(Math.random()*3))}f.capZ=h,d.add(f.body,f.cap);let g=l.zone??null,_=s.y??0;d.position.set(s.x,_,s.z);let v={id:m++,type:n,g:d,rig:f,base:p,cz:h,chain:[],speed:t.cfg.game.robotSpeed,kv:{x:0,z:0},stun:0,react:null,phase:Math.random()*6,stunned:!1,wasStunned:!1,blink:-1,pvIdx:-1,flank:l.flank??0,zone:g,level:g?g.top:_,mode:`idle`,mt:0,cool:n===`drone`?t.randRange(2,3.5):t.randRange(1.5,3),orbit:t.randRange(0,6.28),ball:null,ballC:0,stuckT:0,lx:s.x,lz:s.z,detour:null,detourT:0,spawnT:+!!l.instant};return c.forEach((e,t)=>v.chain.push(a.addBall(v,e,t))),v.stunned=a.isStunned(v),t.add(d),e.robots.push(v),f.setLen(c.length,.3,!0),l.instant||(i.spawn(),d.scale.setScalar(.05),o.set(s.x,_+.1,s.z),r.puff(o,`dust`,4,1.2,1.4)),v}let g=(t,n,r)=>e.robots.every(e=>Math.hypot(e.g.position.x-t,e.g.position.z-n)>r);function _(r){let i=t.cfg.game,a=n.A,o=e.player;for(let e=0;e<40;e++){let s=r+(e?t.randRange(-.9,.9):0),c=e<30?t.randRange(i.spawnMinDist,i.spawnMinDist+8):t.randRange(5,a),l=o.x+Math.sin(s)*c,u=o.z+Math.cos(s)*c;if(e>=30&&(l=t.randRange(-a+2,a-2),u=t.randRange(-a+2,a-2)),i.spawnMode===`front`&&(l=t.randRange(-a+2,a-2),u=t.randRange(-a+1.5,-a+6)),n.clearOf(l,u,0,1.1)&&g(l,u,2.6)&&Math.hypot(l-o.x,u-o.z)>6)return{x:l,z:u,y:0}}return{x:0,z:-a/2,y:0}}function v(){let r=e.player,i=n.spawns.filter(e=>Math.hypot(e.x-r.x,e.z-r.z)>8&&g(e.x,e.z,2));if(!i.length)return null;let a=t.pick(i),o=n.support(a.x,a.z,a.y+.3,.1).solid;return o?{x:a.x,z:a.z,y:o.top,zone:o}:null}function y(r,i,a){let o=t.cfg.game,s=r.g.position,c=e.player;if(r.stun>0)r.stun-=i;else if(!r.stunned){let e=c.x,t=c.z,l=r.speed;if(r.type===`thrower`){let n=Math.abs(c.y-s.y)<2.5,i=(s.x-c.x)/(a||1),u=(s.z-c.z)/(a||1);if(a<o.throwerMin&&n)e=s.x+i*4-u*2,t=s.z+u*4+i*2;else if(a<o.throwerMax){let n=r.id%2?1:-1;e=s.x-u*3*n,t=s.z+i*3*n,l*=.45}r.mode===`wind`&&(l=0)}if(r.zone){let n=r.zone,i=Math.min(.75,n.w/2-.05,n.d/2-.05);e=s4(e,n.x0+i,n.x1-i),t=s4(t,n.z0+i,n.z1-i)}let u={x:e,z:t},d=!0;if(!r.zone){if(r.detourT>0)r.detourT-=i,u=r.detour,d=!1;else{let e=n.steer(s,u,r.level,.75);d=e===u,u=e}}let f=u.x-s.x,p=u.z-s.z,m=Math.hypot(f,p);if(m>.15){let e=d&&r.type===`walker`&&!r.zone?r.flank*o.flank*s4((a-2.5)/8,0,1):0,t=Math.cos(e),n=Math.sin(e),c=f/m,u=p/m;s.x+=(c*t-u*n)*l*i,s.z+=(c*n+u*t)*l*i}}s.x+=r.kv.x*i,s.z+=r.kv.z*i;let l=Math.max(0,1-4*i);r.kv.x*=l,r.kv.z*=l;for(let t of e.robots){if(t===r||t.type===`drone`||t.type===`part`||Math.abs(t.g.position.y-s.y)>1.5)continue;let e=s.x-t.g.position.x,n=s.z-t.g.position.z,i=Math.hypot(e,n);if(i<2&&i>1e-4){let a=t.stunned?1:.5;r.stunned||(s.x+=e/i*(2-i)*a*.5,s.z+=n/i*(2-i)*a*.5)}}if(n.pushOutBot(s,r.level,r.zone?.45:.75),r.zone){let e=r.zone,t=Math.min(.7,e.w/2-.02,e.d/2-.02);s.x=s4(s.x,e.x0+t,e.x1-t),s.z=s4(s.z,e.z0+t,e.z1-t)}s.y=r.level,r.stuckT+=i,r.stuckT>1.6&&(!r.stunned&&!r.zone&&r.type===`walker`&&a>4&&r.stun<=0&&Math.hypot(s.x-r.lx,s.z-r.lz)<.5&&(p.stuck++,r.flank=-r.flank,r.detourT=1.4,r.detour={x:s.x+t.randRange(-5,5),z:s.z+t.randRange(-5,5)}),r.stuckT=0,r.lx=s.x,r.lz=s.z)}function b(t){return t.set(e.player.x,e.player.y+1.1,e.player.z)}function x(e,n,r){let a=new G,o=new J(u,x_[r]),s=new J(d,f);a.add(o,s),a.position.copy(e),t.add(a);let c={m:a,ring:s,v:n.clone(),c:r,t:0};return l.push(c),p.thrown++,i.throw(),c}function S(e){e.ball&&=(e.ball.parent?.remove(e.ball),null),e.mode=`idle`,e.rig.wind=0}function C(l,d,f){let p=t.cfg.game;l.stunned?(l.mode===`wind`&&S(l),l.rig.wind=0):l.mode===`idle`?(l.cool-=d,l.rig.wind<0&&(l.rig.wind=Math.min(0,l.rig.wind+d*3)),l.cool<=0&&f<p.throwerRange&&l.g.scale.x>=1&&(o.set(l.g.position.x,l.g.position.y+2.4,l.g.position.z),n.los(o,b(s))?(l.mode=`wind`,l.mt=0,l.ballC=a.pickColor(!0),l.ball=new J(u,x_[l.ballC]),l.rig.cup.add(l.ball),l.ball.position.y=.1,i.wind(),o.y+=.9,r.pop(o,fg[l.ballC],`!`,.9,p.throwWindup)):l.cool=.5)):l.mode===`wind`&&(l.mt+=d,l.rig.wind=Math.min(1,l.mt/p.throwWindup),l.ball&&l.ball.scale.setScalar(Math.max(.1,l.rig.wind)/e.S),l.mt>=p.throwWindup&&(function(t){let n=e.player;t.rig.cup.getWorldPosition(s);let r=Math.hypot(n.x-s.x,n.z-s.z),i=s4(r/11,.7,1.6),a=b(c);a.x+=n.vx*i*.35,a.z+=n.vz*i*.35;let o=new N((a.x-s.x)/i,(a.y-s.y)/i+6*i,(a.z-s.z)/i);x(s,o,t.ballC)}(l),S(l),l.rig.wind=-1,l.cool=p.throwCooldown*t.randRange(.85,1.2)))}function w(a,l){let u=t.cfg.game,d=a.g.position,f=e.player,m=Math.hypot(f.x-d.x,f.z-d.z),h=(e,t,n,r)=>{let i=e-d.x,a=t-d.y,o=n-d.z,s=Math.hypot(i,a,o);if(s>.001){let e=Math.min(s,r*l);d.x+=i/s*e,d.y+=a/s*e,d.z+=o/s*e}return s},g=(e,t)=>Math.max(0,n.support(e,t,40,.8).y);a.rig.warn=a.mode===`warn`;let _=d.x,v=d.z;if(a.hum=(a.hum??0)-l,a.hum<=0&&!a.stunned&&a.mode!==`dizzy`){a.hum=.46;let e=Math.hypot(f.x-d.x,f.y-d.y,f.z-d.z);e<20&&i.drone({vol:Math.max(.15,1-e/22)})}if(a.stunned)a.mode!==`stun`&&(a.mode=`stun`,a.anchor={x:d.x,y:Math.max(g(d.x,d.z)+1.6,Math.min(d.y,f.y+3.2)),z:d.z}),h(a.anchor.x,a.anchor.y+Math.sin(n.time*3+a.id)*.15,a.anchor.z,4);else if(a.mode===`stun`&&(a.mode=`hover`,a.mt=0,a.spot=null),(a.mode===`idle`||a.mode===`rise`)&&(a.mode=`hop`,a.mt=0,a.spot=function(r,i){let a=t.cfg.game,o=r.g.position,l=e.player,u=n.A-1.5,d=r.post&&Math.hypot(l.x-r.post.x,l.z-r.post.z)>15?r.post:l,f=d===l?a.droneOrbit:4,p=Math.atan2(o.z-d.z,o.x-d.x),m=null,h=-1/0;for(let l=0;l<12;l++){let l=p+t.randRange(.6,1.5)*(t.chance(.5)?1:-1),g=f*t.randRange(.85,1.25),_=s4(d.x+Math.cos(l)*g,-u,u),v=s4(d.z+Math.sin(l)*g,-u,u),y={x:_,y:Math.max(d.y+a.droneHeight*t.randRange(.75,1.1),i(_,v)+1.4),z:v},x=Math.hypot(_-o.x,v-o.z),S=Math.min(x,5)+Math.random()-Math.max(0,y.y-d.y-a.droneHeight-.5)*2;n.los(s.set(_,y.y,v),b(c))&&(S+=6),n.los(o,s)&&(S+=4),e.robots.some(e=>e!==r&&e.type===`drone`&&Math.hypot((e.spot??e.g.position).x-_,(e.spot??e.g.position).z-v)<3)&&(S-=5),S>h&&(h=S,m=y)}return m}(a,g)),a.mode===`hop`){a.mt+=l,a.cool-=l;let e=Math.max(a.spot.y,g(d.x,d.z)+1.4),n=Math.hypot(a.spot.x-d.x,a.spot.z-d.z);(h(a.spot.x,e,a.spot.z,Math.min(u.droneHopSpeed,2+a.mt*28,2+n*4))<.15||a.mt>4)&&(a.mode=`hover`,a.mt=0,a.spot={x:d.x,y:d.y,z:d.z},a.wait=u.droneHover*t.randRange(.9,1.15))}else if(a.mode===`hover`)a.mt+=l,a.cool-=l,a.spot??={x:d.x,y:Math.max(d.y,g(d.x,d.z)+1.4),z:d.z},h(a.spot.x,a.spot.y+Math.sin(a.mt*2.4)*.12,a.spot.z,4),a.mt>=(a.wait??u.droneHover)&&(a.cool<=0&&m<15&&a.g.scale.x>=1&&n.los(d,b(o))&&!e.robots.some(e=>e!==a&&e.type===`drone`&&(e.mode===`warn`||e.mode===`dive`))?(a.mode=`warn`,a.mt=0,i.warn()):a.mode=`idle`);else if(a.mode===`dizzy`)a.mt+=l,h(a.anchor.x+Math.sin(a.mt*2.1)*.12,a.anchor.y+Math.sin(a.mt*3.2)*.1,a.anchor.z,6),a.mt>=u.droneDizzy&&(a.mode=`idle`,a.cool=u.droneCooldown*t.randRange(.8,1.25));else if(a.mode===`warn`)a.mt+=l,a.mt>=u.droneWarn&&(a.mode=`dive`,a.mt=0,a.hit=!1,a.aim=new N(f.x,f.y+.7,f.z),a.from=d.clone(),a.dir=a.aim.clone().sub(d).normalize(),p.dives++,i.dive());else if(a.mode===`dive`){a.mt+=l,d.addScaledVector(a.dir,u.droneDiveSpeed*l),Math.random()<.7&&(o.set(d.x,d.y+.4,d.z),t.burst(o,0xff6b35,1,.6,.12)),Math.hypot(d.x-f.x,d.z-f.z)<.95&&d.y<f.y+2.1&&d.y>f.y-1&&!a.hit&&(a.hit=!0,e.hurt(d)&&p.diveHits++);let s=d.clone().sub(a.aim).dot(a.dir)>0;o.set(d.x,d.y-.1,d.z),(a.hit||a.mt>1.3||s||d.y<.15||n.blocked(o))&&function(a){let s=a.g.position,c=e.player,l={x:s.x,y:0,z:s.z},u=s.x-c.x,d=s.z-c.z,f=Math.hypot(u,d);if(f<2.6){let e=a.hit||f<.3?-a.dir.x:u/f,t=a.hit||f<.3?-a.dir.z:d/f,r=Math.atan2(t,e),i=[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6].flatMap(e=>[2.8,2.2].map(t=>({x:c.x+Math.cos(r+e)*t,z:c.z+Math.sin(r+e)*t}))).find(e=>n.clearOf(e.x,e.z,c.y,.5));i&&(l.x=i.x,l.z=i.z)}let m=(e,t)=>Math.max(0,n.support(e,t,s.y+.6,.5).y);l.y=Math.max(m(l.x,l.z)+.8,Math.min(s.y,c.y+1)),s.y=Math.max(s.y,m(s.x,s.z)+.2),a.anchor=l,a.mode=`dizzy`,a.mt=0,p.crashes++,o.set(s.x,s.y+1.2,s.z),r.pop(o,0xffcf3f,`BONK!`,1,.45,1),t.burst(o,0xffd23d,14,4,.12),o.y=s.y,r.puff(o,`dust`,4,1,.8),t.shake(.12,.16),i.clank({vol:1,rate:.75})}(a)}if(a.mode===`hop`&&l>0){let e=a.g.rotation.y,t=((d.x-_)*Math.cos(e)-(d.z-v)*Math.sin(e))/l;a.rig.lean+=(s4(-t*.05,-.5,.5)-a.rig.lean)*Math.min(1,l*10)}else a.rig.lean*=Math.max(0,1-l*8);d.x+=a.kv.x*l,d.z+=a.kv.z*l;let y=Math.max(0,1-4*l);a.kv.x*=y,a.kv.z*=y;let x=n.A-1;d.x=s4(d.x,-x,x),d.z=s4(d.z,-x,x),d.y=Math.max(.1,d.y)}function T(){e.robots.forEach(e=>{a.clearBalls(e),t.scene.remove(e.g),e.dead=!0}),e.robots.length=0}return{make:h,spawnWave:function(e){let r=t.cfg.game,i=n.map.waves,o=t.randInt(r.waveMin,Math.max(r.waveMin,r.waveMax)),s=r.drones===`on`?i.drones+ +(e>=3)*i.drones:0,c=r.throwers===`on`?i.throwers+ +(e>=4)*i.throwers:0,l=t.randRange(0,Math.PI*2),u=()=>r.robotSpeed*(1+r.waveSpeedGrowth*(e-1))*t.randRange(.85,1.15),d=0,f=Math.max(1,o-c-+!!s);for(let e=0;e<f+c;e++){let n=e>=f,r=i.high&&(e===0||n&&t.chance(.5))?v():null,o=r??_(l+e/(f+c)*Math.PI*2),s=!n&&i.bombChance>0&&(t.chance(i.bombChance)||e===f-1&&!d);s&&d++;let p=h(n?`thrower`:`walker`,o,a.genChain(void 0,s),{zone:r?.zone,flank:(e%2?1:-1)*t.randRange(.75,1.15)});p.speed=u()}for(let e=0;e<s;e++){let n=_(l+Math.PI/3+e*2),r=h(`drone`,{x:n.x,y:6,z:n.z},a.genChain(t.randInt(2,3)));r.speed=u()}},update:function(s){let c=e.player;for(let n of e.robots.slice()){if(n.dead||(n.stunned=n.type===`part`?!!n.ready:!n.calm&&a.isStunned(n),n.stunned&&!n.wasStunned?(n.wasStunned=!0,o.set(n.g.position.x,n.g.position.y+(n.type===`drone`?1.4:n.type===`part`?3.4:3.2*e.S),n.g.position.z),r.pop(o,0xffcf3f,`BZZT!`,1,.42,1),t.popText(Q(`stunned`),o,`#ffcc33`,.9,1),t.burst(o,0xffcc33,12,4,.1),i.stun()):n.stunned||(n.wasStunned=!1),n.type===`part`))continue;let l=n.g.position,u=c.x-l.x,d=c.z-l.z,f=Math.hypot(u,d)||.001,p=e.hook.holds(n);!e.frozen&&!p&&(n.type===`drone`?w(n,s):(y(n,s,f),n.type===`thrower`&&C(n,s,f))),n.g.rotation.y=Math.atan2(u,d),!e.frozen&&!n.stunned&&n.type!==`drone`&&f<1.35&&Math.abs(c.y-l.y)<1.6&&(n.kv.x=-u/f*t.cfg.game.knockback,n.kv.z=-d/f*t.cfg.game.knockback,n.stun=1,e.hurt(l))}{let a=t.cfg.game,c=e.player;for(let u=l.length-1;u>=0;u--){let d=l[u];d.t+=s;let f=!1;for(let l=0;l<3&&!f;l++){d.v.y-=12*s/3,d.m.position.addScaledVector(d.v,s/3);let l=d.m.position,u=Math.hypot(l.x-c.x,l.y-s4(l.y,c.y+.3,c.y+1.7),l.z-c.z),m=e.dashInv>0||e.dash.t>0;m&&u<a.catchRadius?(p.caught++,e.catchBall(d.c,l),f=!0):!m&&u<.65?(p.shotHits++,t.burst(l,fg[d.c],18,5,.16),r.pop(l,fg[d.c],`SPLAT!`,.8,.4,0),i.clank({vol:.6,rate:.7}),e.hurt(l),f=!0):n.blocked(l)&&(t.burst(l,fg[d.c],12,4,.13),o.copy(l).setY(Math.max(.1,l.y)),r.puff(o,`dust`,2,.7,.6),f=!0)}f||d.t>5?(t.scene.remove(d.m),l.splice(u,1)):Math.random()<.6&&t.burst(d.m.position,fg[d.c],1,.3,.14)}}},frame:function(n,r){let i=1-Math.exp(-14*n),s=e.robots.filter(e=>e.rig.lod).map(t=>t.g.position.distanceTo(e.cam.position)).sort((e,t)=>e-t),c=s[1]??1/0,u=s[3]??1/0;for(let s of e.robots){let l=s.g.position.distanceTo(e.cam.position);if(s.rig.lod){let e=l<13&&l<=c?0:l<7||l<=u&&l<(s.type===`thrower`?26:20)?1:2;s.rig.lod(e),s.type!==`part`&&a.setDetail(s,e===2)}else if(s.type!==`part`){let e=l<16;e!==s.inked&&(s.inked=e,s.rig.parts.forEach(t=>{t.userData.hull&&(t.userData.hull.visible=e)})),a.setDetail(s,l>20)}s.chain.forEach((e,t)=>{if(o.set(0,a.slotY(s,t+ +(s.pvIdx>=0&&t>=s.pvIdx)),s.cz),e.m.position.lerp(o,i),e.c===-1){let t=e.m.userData.spark;t.scale.setScalar(.8+Math.random()*.8+(e.armed?1.5:0)),t.rotation.z+=n*20,e.m.rotation.y=Math.sin(r*3+s.id)*.4,e.armed&&e.m.scale.setScalar(1.2+.25*Math.sin(r*40))}else e.hl?(e.m.material=b_[e.c],e.m.scale.setScalar(1+.12*Math.sin(r*14)),e.hlOn=!0):e.hlOn&&=(e.m.material=y_[e.c],e.m.scale.setScalar(1),!1)});let d=s.stunned?+(Math.floor(r*7)%2==0):-1;s.type===`drone`&&s.mode===`warn`&&(d=Math.floor(r*14)%2==0?2:-1),d!==s.blink&&(s.blink=d,s.rig.setState(d));let f=!e.frozen&&!s.stunned&&(s.type!==`thrower`||s.mode!==`wind`);f&&(s.phase+=n*s.speed*3),s.rig.setLen(s.chain.length+ +(s.pvIdx>=0),.3);let p=s.mode===`dizzy`&&!s.stunned;if(s.rig.animate(n,s.phase,f,s.stunned||p,r),s.type===`drone`&&(p&&!s.stars&&(s.stars=o4(),s.g.add(s.stars.g)),s.stars&&(s.stars.g.position.y=s.rig.body.position.y+.95,s.stars.update(p?s4(Math.min(s.mt*6,(t.cfg.game.droneDizzy-s.mt)*2.5),0,1):0,r))),s.spawnT<.5){s.spawnT+=n;let e=Math.min(1,s.spawnT/.5);s.g.scale.setScalar(Math.max(.05,1+2.7*(e-1)**3+1.7*(e-1)**2)),e>=1&&s.g.scale.setScalar(1)}s.stunned&&(s.rig.sparkT-=n,s.rig.sparkT<=0&&(s.rig.sparkT=.1+Math.random()*.18,s.rig.head.getWorldPosition(o),t.burst(o,Math.random()<.5?9358054:0xffcf3f,3,3.5,.08)))}for(let t of l)t.ring.lookAt(e.cam.position),t.ring.scale.setScalar(1+.15*Math.sin(r*25))},wipe:T,reset:function(){T(),l.forEach(e=>t.scene.remove(e.m)),l.length=0,m=1,Object.assign(p,{caught:0,shotHits:0,thrown:0,dives:0,diveHits:0,crashes:0,stuck:0})},shots:l,stats:p,spawnShot:x,groundSpot:_,dropHeld:S,HEX:pg}}const l4=A.clamp,u4=Math.PI,d4=A.clamp;function f4(){let e=new f1;e.add(new X(.05,.066,.24,10).rotateX(u4/2),3817810,{p:[0,0,.19],rust:.3,seed:2}),e.add(new X(.082,.082,.045,12).rotateX(u4/2),0xffd23d,{p:[0,0,.095],jit:.05,rust:.2}),[.17,.25].forEach(t=>e.add(new xc(.064,.011,6,14),0xd08040,{p:[0,0,t],hull:!1})),[-1,1].forEach(t=>e.add(new X(.014,.014,.22,6).rotateX(u4/2),0xd8dde3,{p:[t*.072,.02,.18],jit:.05})),e.add(h1(m1(.22,.17,.05),.12,.028,4),9417932,{p:[0,0,.015],rust:.3,seed:5});for(let t=0;t<4;t++){let n=-.084+t*.056;e.add(h1(m1(.044,.068,.018),.085,.012,3),9417932,{p:[n,.048,-.085],rust:.25,seed:t}),e.add(h1(m1(.044,.072,.018),.07,.012,3),6982566,{p:[n,-.034,-.082],rust:.25,seed:t+4}),e.add(h1(m1(.042,.05,.014),.035,.008,3),0xff6b35,{p:[n,.052,-.14],jit:.08})}return e.add(h1(m1(.062,.06,.022),.13,.012,3),6982566,{p:[.135,-.04,-.035],r:[0,-.35,0],rust:.3,seed:9}),[-1,1].forEach(t=>e.add(new yc(.016,7,5),0xd08040,{p:[t*.085,.085,.03],jit:.1,hull:!1})),p1(e.build(),E_())}const p4=[{at:35,key:`nice`,col:`#25d868`,mult:1.5},{at:65,key:`brutal`,col:`#ff8a2a`,mult:2},{at:100,key:`overkill`,col:`#ff2d4a`,mult:3}],m4=Math.PI,h4=Math.PI,g4=0xe8732a,_4=3422794,v4=9147302,y4=0xffd23d,b4=1973038,x4=0xb8381c,S4=(e,t,n=1.6)=>(r,i)=>Math.floor((r+i)*n)%2?e:t;function C4(e,t,n,r=0,i=0,a=0){let o=new f1;t(o);let s=p1(o.build(),n);return s.position.set(r,i,a),e.add(s),s}const w4=(e,t,n,r,i,a,o,s,c={})=>e.add(g1(t,n,r,Math.min(.12,t/6,n/6,r/6)),i,{p:[a,o,s],rust:.45,seed:Math.round(a*3+o*5+s*7),...c}),T4=(e,t,n,r,i,a,o,s,c={},l=10)=>e.add(new X(t,n,r,l),i,{p:[a,o,s],rust:.35,...c}),E4=Math.PI,e3=A.clamp,t3=[{key:`gChain`,need:3,value:e=>e.chain.stats.chains+e.chain.stats.booms},{key:`gDry`,max:0,value:e=>e.player.pitFalls},{key:`gPunch`,need:4,value:e=>e.hook.stats.punches},{key:`gCatch`,need:2,value:e=>e.enemies.stats.caught},{key:`gShell`,need:1,value:e=>e.enemies.stats.caught}],n3=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function r3(e,t,n,r,i){let a=t3[t],o=a.value(e),s=[{id:`time`,ok:Math.floor(r)<=n,label:[`gTime`,n3(n)],value:n3(r)},{id:`guard`,ok:i<=1,label:[`gGuard`],value:String(i)},{id:`style`,ok:a.max===void 0?o>=a.need:o<=a.max,label:[a.key,a.need],value:a.max===void 0?`${o}/${a.need}`:String(o)}],c=s.filter(e=>e.ok).length;return{list:s,grade:[`C`,`B`,`A`,`S`][c],stars:Math.max(1,c)}}const i3=e=>Q(...e.label),a3=`rmf-progress`,o3=A.clamp,s3=`rmf-record`,c3=A.clamp,l3={en:{wave:e=>`WAVE ${e}`,boss:e=>`WAVE ${e} · MINI-BOSS UP NORTH!`,cleared:e=>`WAVE ${e} CLEARED`,rest:(e,t)=>`next wave in ${e}${t?` · grab the first aid kit`:``}`,power:`RAINBOW`,guards:`Guards on the upper deck - gold crate up there!`,aid:`FIRST AID`,heal:`+1 ♥`,bonus:`+30`,over:`ENDLESS RUN OVER`,fresh:`NEW RECORD!`,sWave:`wave`,sScore:`score`,best:(e,t)=>`record: wave ${e} · ${t}`,again:`PLAY AGAIN`,campaign:`CAMPAIGN`,bossName:`MINI-BOSS`,districts:{crane:`CRANE`,smelter:`SMELTER`,wheel:`TYRE WHEEL`,tank:`GAS TANK`,port:`PORT`}},ru:{wave:e=>`ВОЛНА ${e}`,boss:e=>`ВОЛНА ${e} · МИНИ-БОСС НА СЕВЕРЕ!`,cleared:e=>`ВОЛНА ${e} ОТБИТА`,rest:(e,t)=>`следующая через ${e}${t?` · забери аптечку`:``}`,power:`РАДУГА`,guards:`Охрана наверху — там золотой ящик!`,aid:`АПТЕЧКА`,heal:`+1 ♥`,bonus:`+30`,over:`ЗАБЕГ ОКОНЧЕН`,fresh:`НОВЫЙ РЕКОРД!`,sWave:`волна`,sScore:`очки`,best:(e,t)=>`рекорд: волна ${e} · ${t}`,again:`ЕЩЁ РАЗ`,campaign:`КАМПАНИЯ`,bossName:`МИНИ-БОСС`,districts:{crane:`КРАН`,smelter:`ПЛАВИЛЬНЯ`,wheel:`КОЛЕСО`,tank:`БАК`,port:`ПОРТ`}}},u3=()=>l3[gg()]??l3.en,d3=`rmf-tutor`,f3=A.clamp,p3=A.clamp,m3={pop:`stopPop`,fist:`stopFist`,part:`stopPart`,final:`stopFinal`},h3=A.clamp,g3=A.lerp,_3=1/60,v3=/* @__PURE__ */ new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`PageUp`,`PageDown`,`Home`,`End`]),y3=e=>document.getElementById(e);function b3(){let e={kit:{step:_3,timeScale:1,shake:!0,flash:!0,particles:!0,hitstop:!0},game:structuredClone(dg)},t=new ug({antialias:!0});t.setPixelRatio(Math.min(devicePixelRatio,2)),document.body.prepend(t.domElement);let n=new yt;n.background=new K(1382172);let r={scene:n,renderer:t,cfg:e,camera:null,state:`ready`,debug:{paused:!1,god:!1},gui:null,rand:Math.random},a=0,o=0;function s(){innerWidth&&innerHeight&&(a=innerWidth,o=innerHeight,t.setSize(a,o),r.camera&&(r.camera.aspect=a/o,r.camera.updateProjectionMatrix()))}r.usePerspective=({fov:e=50,pos:t=[0,12,10],target:n=[0,0,0]}={})=>{let i=new hu(e,1,.1,500);return i.position.set(...t),i.lookAt(...n),r.camera=i,s(),i},r.add=e=>(n.add(e),e),r.randRange=(e,t)=>e+(t-e)*r.rand(),r.randInt=(e,t)=>Math.floor(r.randRange(e,t+1)),r.chance=e=>r.rand()<e,r.pick=e=>e[Math.floor(r.rand()*e.length)],r.message=e=>{y3(`msg`).textContent=e};let l=0;r.toast=(e,t=1.6)=>{y3(`toast`).textContent=e,y3(`toast`).style.opacity=1,clearTimeout(l),l=setTimeout(()=>{y3(`toast`).style.opacity=0},t*1e3)};let u=new ma(new hc(.75),new yi,600);u.instanceMatrix.setUsage(c),u.setColorAt(0,new K(0xffffff)),u.frustumCulled=!1,u.count=0,n.add(u);let d=[],f=new V,p=new M,m=new N;r.burst=(e,t=0xffffff,n=12,r=4,i=.15)=>{let a=new K(t);for(let t=0;t<n&&d.length<600;t++){let t=new N(Math.random()*2-1,Math.random()*1.4,Math.random()*2-1).normalize();d.push({p:new N().copy(e),v:t.multiplyScalar(r*(.5+Math.random())),life:0,max:.35+Math.random()*.3,size:i,color:a})}};let h=/* @__PURE__ */ new Map;r.punch=(e,t=.3,n=.18)=>{let r=h.get(e)?.base??e.scale.clone();h.set(e,{base:r,amount:t,dur:n,t:0})};let g={amp:0,dur:0,t:0},_=new N,v=new N;r.shake=(e=.15,t=.2)=>{e>=(g.t<g.dur?g.amp*(1-g.t/g.dur):0)&&Object.assign(g,{amp:e,dur:t,t:0})};let y={t:1,dur:1,alpha:0};r.flash=(e=`#ffffff`,t=.12,n=.5)=>{y3(`flash`).style.background=e,Object.assign(y,{t:0,dur:t,alpha:n})};let b=0;r.hitstop=(e=.06)=>{b=Math.max(b,e)},r.popText=()=>{};let x=/* @__PURE__ */ new Set,S=/* @__PURE__ */ new Set,C=0,w=null;function T(){r.state=`play`,r.message(``)}function E(){r.rand=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(Date.now()&0x7fffffff);for(let[e,t]of h)e.scale.copy(t.base);h.clear(),d.length=0,S.clear(),k=0,r.message(``),w.reset(),r.state=`ready`}function D(e){r.state===`over`?performance.now()-C>400&&(E(),T()):(r.state===`ready`&&T(),S.add(e))}r.input={isDown:e=>x.has(e),pressed:e=>S.has(e),inject:e=>D(e)},r.restart=E,r.gameOver=e=>r.state===`play`&&(r.state=`over`,C=performance.now(),r.message(e),!0),addEventListener(`pointerdown`,()=>{try{window.focus()}catch{x.clear()}},!0),addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&(v3.has(e.code)&&e.preventDefault(),e.repeat||(x.add(e.code),D(e.code)))}),addEventListener(`keyup`,e=>x.delete(e.code)),addEventListener(`blur`,()=>x.clear()),addEventListener(`wheel`,e=>e.preventDefault(),{passive:!1});let O=null;t.domElement.addEventListener(`pointerdown`,e=>{O={x:e.clientX,y:e.clientY}}),addEventListener(`pointerup`,e=>{if(!O)return;let t=Math.max(Math.abs(e.clientX-O.x),Math.abs(e.clientY-O.y))<24;O=null,t&&D(`Tap`)});let k=0;w=function(e){{let t=e.shake,n=e.flash;e.shake=(e=.15,n=.2)=>{Eg.shake>0&&t(e*Eg.shake,n)},e.flash=(e=`#ffffff`,t=.12,r=.5)=>{Eg.flash>0&&n(e,t,r*Eg.flash)}}let t=-.03,n=e.usePerspective({fov:75,pos:[0,1.7,10],target:[0,1.7,0]});n.rotation.order=`YXZ`,e.add(n);let r=e=>document.getElementById(e);{let t=e.scene;t.children.filter(e=>e.isLight).forEach(e=>t.remove(e)),t.fog=new q(0xe8905a,22,110),t.add(y1.amb,y1.key,y1.sun),y1.sun.position.copy(u_).multiplyScalar(10)}let a=function(e){let t=new J(new yc(300,32,16),w1);t.renderOrder=-10,t.frustumCulled=!1,e.add(t);let n=new J(T1(112,7,3,16,16),E1(7033990,0xd9806a,22,.5)),r=new J(T1(64,21,3.5,12,15),E1(3089728,9065845,18,1));n.frustumCulled=!1,r.frustumCulled=!1,e.add(n,r);let i=Math.atan2(u_.z,u_.x),a=E1(2498102,0x9a5a70,40,.6),o=(t,n,r,i)=>{let a=new J(t,i);a.position.set(Math.cos(r)*n,0,Math.sin(r)*n),a.lookAt(0,0,0),a.frustumCulled=!1,e.add(a)};return o(n0(1),82,i+.42,a),o(n0(.7),108,i-.62,E1(4864610,0xd9806a,34,.5)),o(function(){let e=[];t0(e,-3,0,3,18),t0(e,-3.5,14,3.5,18),t0(e,-6,0,-3,7),t0(e,3,0,8,5);let t=new mr;return t.setAttribute(`position`,new nr(e,3)),t.setAttribute(`aCrest`,new En(new Float32Array(e.length/3).fill(18),1)),t}(),90,i+1.9,E1(3812428,0xa8607a,20,.5)),{setSpread(e){n.scale.setScalar(e),r.scale.setScalar(e)},setStops(e){e.forEach((e,t)=>w1.uniforms.uG.value[t].set(e))},update(e,n){t.position.copy(e),w1.uniforms.uT.value=n}}}(e.scene),o=function(){let e=document.createElement(`style`);e.textContent=`
.pop.cap{left:calc(50% + min(240px,24vw));white-space:nowrap;z-index:5;animation:capin .18s cubic-bezier(.2,2,.4,1)}
.pop.cap.bump{animation:capbump .18s}
@keyframes capin{from{transform:translate(-50%,-50%) scale(.4)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes capbump{0%{transform:translate(-50%,-50%) scale(1.3)}100%{transform:translate(-50%,-50%) scale(1)}}
.pop.s0{top:calc(50% - 150px)}
.pop.s1{top:calc(50% - 108px)}
.pop.s2{top:calc(50% - 66px)}
body.cine .pop{visibility:hidden}
@media (max-height:480px) and (min-aspect-ratio:4/3){
.pop.cap{left:calc(50% + 23vw + 10px);translate:50% 0}
}
@media (max-height:480px){
.pop.cap{font-size:13px!important;padding:1px 8px;border-width:2px}
.pop.s0{top:calc(50% - 92px)}
.pop.s1{top:calc(50% - 66px)}
.pop.s2{top:calc(50% - 40px)}
}
`,document.head.appendChild(e);let t=[],n={shown:0,merged:0,evicted:0,refused:0,peak:0},r=(e,t)=>t>1?`${e} ×${t}`:e;function i(e){let[n]=t.splice(e,1);n.h.remove()}function a(e,r,a,o,s){let c=t.find(t=>t.key===e);if(c)return c.n++,c.t=0,c.dur=a,c.h.set(c.n,s),n.merged++,c.h;if(t.length>=3){let e=0;if(t.forEach((n,r)=>{(n.pri<t[e].pri||n.pri===t[e].pri&&n.t>t[e].t)&&(e=r)}),t[e].pri>r)return n.refused++,null;i(e),n.evicted++}let l=o(t);return t.push({key:e,pri:r,dur:a,t:0,n:1,h:l}),n.shown++,n.peak=Math.max(n.peak,t.length),l}return{push:a,caption:function(e,n,i=.9,o=2){a(`cap:${e}`,o,Math.max(i,.6),()=>{let i=new Set(t.map(e=>e.h.slot)),a=[0,1,2].find(e=>!i.has(e))??0,o=document.createElement(`div`);return o.className=`pop cap s${a}`,o.textContent=e,o.style.color=n,document.body.appendChild(o),{slot:a,set:t=>{o.textContent=r(e,t),o.classList.remove(`bump`),o.offsetWidth,o.classList.add(`bump`)},remove:()=>o.remove()}})},update:function(e){for(let n=t.length-1;n>=0;n--)t[n].t+=e,t[n].t>=t[n].dur&&i(n)},clear:function(){for(;t.length;)i(0)},label:r,stats:n,count:()=>t.length,keys:()=>t.map(e=>e.key+(e.n>1?` x${e.n}`:``))}}(),s=function(e,t,n){let r=/* @__PURE__ */ new Map,a=(e,t)=>{let n=`${e}|${t}`;return r.has(n)||r.set(n,wy(`#${new K(e).getHexString()}`,t,11,!1)),r.get(n)},o=[],s=[],l=function(e){let t=new gc(1,1),n=new bu;n.index=t.index,n.setAttribute(`position`,t.attributes.position),n.setAttribute(`uv`,t.attributes.uv);let r=new oa(/* @__PURE__ */ new Float32Array(66),3),a=new oa(/* @__PURE__ */ new Float32Array(88),4);r.setUsage(c),a.setUsage(c),n.setAttribute(`at`,r),n.setAttribute(`par`,a),n.instanceCount=0;let o=new J(n,new al({transparent:!0,depthWrite:!1,uniforms:{map:{value:function(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`),n=[[0,0,36],[-26,8,24],[24,10,26],[-8,-22,24],[14,-18,20]];[`#d9b98a`,`#5a5068`].forEach((e,r)=>{t.save(),t.translate(64+128*r,64),t.fillStyle=`#14101f`,n.forEach(([e,n,r])=>{t.beginPath(),t.arc(e,n,r+7,0,Sy),t.fill()}),t.fillStyle=e,n.forEach(([e,n,r])=>{t.beginPath(),t.arc(e,n,r,0,Sy),t.fill()}),t.fillStyle=`rgba(255,255,255,0.22)`,t.beginPath(),t.arc(-10,-12,18,0,Sy),t.fill(),t.restore()});let r=new Ca(e);return r.colorSpace=i,r}()}},vertexShader:`attribute vec3 at; attribute vec4 par; varying vec2 vUv; varying float vA;
      void main() {
        float c = cos(par.y), s = sin(par.y);
        vec4 mv = modelViewMatrix * vec4(at, 1.0);
        mv.xy += mat2(c, s, -s, c) * position.xy * par.x;
        vUv = vec2((uv.x + par.w) * 0.5, uv.y);
        vA = par.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; varying float vA;
      void main() {
        vec4 t = texture2D(map, vUv);
        float a = t.a * vA;
        if (a < 0.02) discard;
        gl_FragColor = vec4(t.rgb, a);
        #include <colorspace_fragment>
      }`}));return o.frustumCulled=!1,o.renderOrder=4,e.add(o),{mesh:o,geo:n,at:r,par:a}}(e),u=new N,d=new N,f=new N,p=new N,m=new ma(new gc(.1,.17),new yi({side:2}),260);m.instanceMatrix.setUsage(c),m.setColorAt(0,new K(1,1,1)),m.frustumCulled=!1,m.count=0,e.add(m);let h=[],g=new V,_=new M,v=new we;new N;let y=new N;new K;let b=new N;function x(e,n,r){b.copy(t.position).sub(n);let i=b.length();d.copy(n).project(t),u.setFromMatrixColumn(t.matrixWorld,0);let a=d.x>=0?1:-1,o=Math.min(.6,i*.3),s=Math.max(.8,i-o);e.base.copy(n).addScaledVector(b.normalize(),o).addScaledVector(u,a*s*(.1+.08*Math.min(r,1.4))),e.base.y+=s*(.05+.03*Math.min(r,1.4)),e.size=Math.max(.3,Math.min(r*.19,.24)*s)}function S(e){let n=Math.tan(t.fov*Math.PI/360);u.setFromMatrixColumn(t.matrixWorld,0),f.setFromMatrixColumn(t.matrixWorld,1),p.copy(e.base).applyMatrix4(t.matrixWorldInverse);let r=-p.z;if(e.s.position.copy(e.base),r<.3)return;let i=r*n,a=e.size*.5,o=i*.09;if(Math.hypot(p.x,p.y)<a+o){let t=p.x>=0?1:-1,n=Math.sqrt(Math.max(0,(a+o)**2-p.y*p.y));e.s.position.addScaledVector(u,t*n-p.x)}let s=i*.68-a*.6;p.y>s&&e.s.position.addScaledVector(f,s-p.y)}let C=!1;return{prime:()=>[...fg.flatMap(e=>[a(e,`POP!`),a(e,`ZAP!`),a(e,`COMBO x2`),a(e,`!`)]),a(0xffcf3f,`RIP!`),a(0xff6b35,`BOOM!`),a(0xd8dde3,`CLANK!`),a(0xffcf3f,`BONK!`),a(0xffcf3f,`BZZT!`),a(0xfff4c2,Q(`powWord`)),a(0xff9a3a,Q(`boomWord`))],pop:function(t,r,i=`POP!`,s=1,c=.42,l=1){let u=i===`!`,d=()=>{let n=new Er({map:a(r,i),transparent:!0,depthTest:!1,depthWrite:!1,rotation:(Math.random()-.5)*.5,fog:!1}),l=new fi(n);l.renderOrder=12,l.scale.setScalar(.01);let u={s:l,t:0,dur:c,size:1,rot:n.rotation,base:new N,dead:!1,set:null,remove:null};return x(u,t,s),S(u),e.add(l),o.push(u),u.remove=()=>{u.dead=!0,e.remove(l),n.dispose();let t=o.indexOf(u);t>=0&&o.splice(t,1)},u};u?o.filter(e=>e.warn).length<2&&(d().warn=!0):n.push(`star:${i}`,l,c+.05,()=>{let e=d();return e.set=(t,n)=>{e.t=Math.min(e.t,c*.2),e.s.material.map=a(r,`${i} ×${Math.min(9,t)}`),x(e,n,s)},e},t)},puff:function(e,t=`dust`,n=4,r=1,i=.8){for(let a=0;a<n;a++){s.length>=22&&s.shift();let n=new N(e.x+(Math.random()-.5)*.6*r,e.y+Math.random()*.2,e.z+(Math.random()-.5)*.6*r);s.push({p:n,kind:+(t===`smoke`),rot:Math.random()*Sy,t:0,dur:.6+Math.random()*.35,size:r*(.7+Math.random()*.6),v:new N((Math.random()-.5)*1.6,i*(.6+Math.random()*.8),(Math.random()-.5)*1.6)})}},confetti:function(e,t,n=18){let r=new K(t),i=[r,r.clone().lerp(new K(1,1,1),.45),new K(0xfff3b0),r.clone().multiplyScalar(.7)];for(let t=0;t<n&&h.length<260;t++){let n=Math.random()*Sy,r=2.5+Math.random()*3.5,a=1.5+Math.random()*3;h.push({p:e.clone(),v:new N(Math.cos(n)*a,r,Math.sin(n)*a),e:new N(Math.random()*6,Math.random()*6,Math.random()*6),w:new N((Math.random()-.5)*16,(Math.random()-.5)*16,(Math.random()-.5)*16),t:0,max:1+Math.random()*.7,c:i[t%4],k:Math.random()*6})}},update:function(e){C&&(e=0),n.update(e);for(let t=o.length-1;t>=0;t--){let n=o[t];n.t+=e;let r=n.t/n.dur,i;if(r>=1)n.remove();else{if(r<.18){let e=r/.18;i=1+2.70158*(e-1)**3+1.70158*(e-1)**2,i*=e<.02?.01:1}else i=r<.62?1+.04*Math.sin(n.t*30):1-(r-.62)/.38*.35;S(n),n.s.scale.setScalar(Math.max(.01,i)*n.size),n.s.material.rotation=n.rot+Math.sin(n.t*18)*.03,n.s.material.opacity=r<.62?1:1-(r-.62)/.38}}for(let t=s.length-1;t>=0;t--){let n=s[t];n.t+=e,n.t>=n.dur?s.splice(t,1):(n.p.addScaledVector(n.v,e),n.v.multiplyScalar(Math.max(0,1-2*e)))}s.forEach((e,n)=>{let r=e.t/e.dur,i=e.p.distanceTo(t.position);l.at.setXYZ(n,e.p.x,e.p.y,e.p.z),l.par.setXYZW(n,Math.min(e.size*(.25+.95*Math.sqrt(r)),i*.22),e.rot,(r<.5?.95:.95*(1-(r-.5)/.5))*Math.min(1,Math.max(0,(i-.8)/1.4)),e.kind)}),l.geo.instanceCount=s.length,l.mesh.visible=s.length>0,l.at.needsUpdate=!0,l.par.needsUpdate=!0;for(let t=h.length-1;t>=0;t--){let n=h[t];n.t+=e,n.t>=n.max?h.splice(t,1):(n.v.y-=7*e,n.v.multiplyScalar(Math.max(0,1-1.6*e)),n.p.addScaledVector(n.v,e),n.p.x+=Math.sin(n.t*7+n.k)*.6*e,n.p.y<.03&&(n.p.y=.03,n.v.set(0,0,0),n.w.multiplyScalar(.2)),n.e.addScaledVector(n.w,e))}h.forEach((e,n)=>{let r=Math.min(1,(e.max-e.t)*4)*Math.min(1,Math.max(0,(e.p.distanceTo(t.position)-.7)/2.3));g.compose(e.p,_.setFromEuler(v.set(e.e.x,e.e.y,e.e.z)),y.setScalar(Math.max(.01,r))),m.setMatrixAt(n,g),m.setColorAt(n,e.c)}),m.count=h.length,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)},clear:function(){n.clear(),o.slice().forEach(e=>e.remove()),s.length=0,l.geo.instanceCount=0,l.mesh.visible=!1,h.length=0,m.count=0},setHold:e=>{C=e},stats:()=>({sprites:o.length,bits:h.length,puffs:s.length})}}(e.scene,n,o),l=function(e){let t=document.createElement(`style`);t.textContent=`
#hud{display:none}
#cg{position:fixed;left:10px;top:44px;display:flex;flex-direction:column;gap:6px;align-items:flex-start;pointer-events:none;font:800 14px/1.1 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;z-index:5}
#cg .pn{display:flex;align-items:center;gap:7px;padding:5px 10px 5px 9px;background:#fff4c2;border:3px solid #14101f;border-radius:14px 14px 14px 4px;box-shadow:3px 4px 0 #14101f;white-space:nowrap}
#cg .hearts{font-size:20px;letter-spacing:2px;padding:3px 10px}
#cg .h1{color:#ff2d4a;-webkit-text-stroke:2px #14101f;paint-order:stroke fill}
#cg .h0{color:#fff4c2;-webkit-text-stroke:2px #14101f;paint-order:stroke fill}
#cg .inv{background:#ffe600;font-size:11px;padding:2px 6px;border:2px solid #14101f;border-radius:8px;transform:rotate(-4deg)}
#cg .lb{font-size:11px;opacity:.7;text-transform:uppercase;letter-spacing:.5px}
#cg .nm{font-size:20px;line-height:1}
#cg .ball{width:22px;height:22px;border-radius:50%;border:3px solid #14101f;box-shadow:inset -3px -3px 0 #0003,inset 3px 3px 0 #fff8}
#cg .dbg{background:#14101f;color:#ffe600;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:700}
#cg .hint{background:#fff;font-size:11px;padding:3px 8px}
#msg{font:900 28px/1.15 "Trebuchet MS","Segoe UI",system-ui,sans-serif!important;color:#14101f!important;-webkit-text-stroke:0!important;text-shadow:none!important}
#msg:empty{display:none}
#msgBox{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%) rotate(-2deg);max-width:80vw;padding:12px 22px;background:#ffe600;border:4px solid #14101f;border-radius:18px;box-shadow:5px 6px 0 #14101f;text-align:center;font:900 26px/1.15 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:pre-line;pointer-events:none;z-index:6}
#msgBox.logo{background:none;border:0;box-shadow:none;padding:0;display:flex;flex-direction:column;align-items:center;max-width:none}
.logo b,.ov .title{font:italic 900 68px/1 Impact,"Arial Black",system-ui,sans-serif;color:#fff4c2;-webkit-text-stroke:11px #14101f;paint-order:stroke fill;text-shadow:6px 8px 0 #14101f;letter-spacing:2px;white-space:nowrap}
.logo b i,.ov .title i{color:#ff8a2a}
.logo small{margin-top:8px;font-size:17px;background:#ffe600;border:3px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:3px 14px}
@media (max-height:480px){.logo b,.ov .title{font-size:36px;-webkit-text-stroke-width:7px;text-shadow:3px 4px 0 #14101f}.logo small{font-size:13px;margin-top:4px}}
#toast{background:#fff4c2!important;color:#14101f;font:800 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;border:3px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:5px 12px!important;bottom:92px!important;max-width:86vw;text-align:center}
.pop,#pvLabel:not(:empty),#prompt:not(:empty){background-color:currentColor;-webkit-text-fill-color:#14101f;-webkit-text-stroke:0!important;text-shadow:none!important;border:3px solid #14101f;border-radius:11px;box-shadow:3px 4px 0 #14101f;font:900 17px/1.2 "Trebuchet MS","Segoe UI",system-ui,sans-serif!important}
.pop{padding:3px 11px;font-size:20px!important;opacity:1!important}
#ret{font:800 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif!important;-webkit-text-stroke:0!important}
#pvLabel:not(:empty),#prompt:not(:empty){padding:2px 9px}
#prompt:not(:empty){animation:promptPulse .3s infinite alternate}
#prompt:empty{display:none}
@keyframes promptPulse{from{transform:scale(1)}to{transform:scale(1.08)}}
#pips{gap:4px!important}
.pip{width:26px!important;height:9px!important;background:#fff4c2!important;border:2px solid #14101f!important;border-radius:5px!important;box-shadow:2px 2px 0 #14101f}
.pip i{background:#8ecae6!important}
.pip.full i{background:#25d8ff!important;box-shadow:none!important}
#hurt{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:3;box-shadow:inset 0 0 0 10px #14101f,inset 0 0 0 26px #ff2d4a,inset 0 0 120px 30px #ff2d4aaa}
#hurt::after{content:"";position:absolute;inset:0;background:radial-gradient(#14101f 28%,transparent 30%) 0 0/9px 9px;-webkit-mask:radial-gradient(ellipse at center,transparent 58%,#000 100%);mask:radial-gradient(ellipse at center,transparent 58%,#000 100%);opacity:.55}
#spd{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:4;background:repeating-conic-gradient(from 0deg at 50% 50%,#ffffffd0 0deg 1deg,transparent 1deg 6.5deg);-webkit-mask:radial-gradient(circle at 50% 50%,transparent 38%,#000 85%);mask:radial-gradient(circle at 50% 50%,transparent 38%,#000 85%)}
@media (max-aspect-ratio:4/5),(max-width:560px){
#cg{left:8px;right:8px;top:54px;flex-direction:row;flex-wrap:wrap;gap:5px;align-items:stretch}
#cg .pn{position:relative;gap:6px;padding:2px 8px;min-height:30px;border-width:2px;border-radius:11px 11px 11px 3px;box-shadow:2px 3px 0 #14101f}
#cg .hearts{font-size:17px;letter-spacing:1px;padding:2px 7px}
#cg .inv{position:absolute;right:-4px;bottom:-9px;font-size:9px;padding:0 4px;z-index:1}
#cg .wv>span,#cg .sc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0}
#cg .lb{font-size:9px;letter-spacing:0}
#cg .nm{font-size:16px}
#cg .bl{padding:2px 6px}
#cg .bl .lb,#cg .bl .cn{display:none}
#cg .ball{width:20px;height:20px}
#cg .hint,#cg .dbg{min-height:0;font-size:10px}
}
@media (max-height:480px) and (min-aspect-ratio:4/3){
#cg{left:calc(8px + env(safe-area-inset-left));top:calc(42px + env(safe-area-inset-top));gap:4px}
#cg .pn{padding:1px 8px;border-width:2px;border-radius:10px 10px 10px 3px;box-shadow:2px 3px 0 #14101f;font-size:12px}
#cg .hearts{font-size:15px;padding:0 7px}
#cg .nm{font-size:15px}
#cg .lb{font-size:9px}
#cg .ball{width:15px;height:15px}
#cg .bl .lb{display:none}
#toast{bottom:6px!important;max-width:46vw!important;font-size:11px!important;padding:3px 9px!important}
}
`,document.head.appendChild(t);let n=document.createElement(`div`);n.id=`cg`,document.body.appendChild(n);let r=document.createElement(`div`);r.id=`hurt`;let i=document.createElement(`div`);i.id=`spd`;let a=document.createElement(`div`);a.id=`msgBox`,a.style.display=`none`,document.body.append(r,i,a);let o=!1;addEventListener(`pointerdown`,()=>{o=!0},!0);let s=``,c=0,l=0,u=!1,d=e.toast;e.toast=(e,t=1.1)=>d(e,Math.min(t,1));let f=e.message;return e.message=e=>{f(``);let[t,...n]=e.split(`
`),r=t===Q(`title`);a.classList.toggle(`logo`,r),r?a.innerHTML=`<b>${t.replace(/ (.+)/,` <i>$1</i>`)}</b><small>${n.join(` `)}</small>`:a.textContent=e,a.style.display=e?r?`flex`:`block`:`none`},{update:function(e){let t=c2[gg()]??c2.en,r=!o&&!e.touch&&!e.locked&&!e.cursorHidden,i=[gg(),e.level,e.hp,e.maxHp,e.wave,e.robots,e.score,e.cur,e.invuln>0,!1,e.frozen,r].join(`|`);if(i===s)return;s=i;let a=``;for(let t=0;t<e.maxHp;t++)a+=`<span class="${t<e.hp?`h1`:`h0`}">♥</span>`;n.innerHTML=`<div class="pn hearts">${a}${e.invuln>0?`<span class="inv">${t.inv}</span>`:``}</div><div class="pn wv"><span><span class="lb">${e.level?t.level:t.wave}</span> <span class="nm">${e.level||e.wave}</span></span><span><span class="lb">${t.bots}</span> <span class="nm">${e.robots}</span></span></div><div class="pn sc"><span class="lb">${t.score}</span> <span class="nm">${e.score}</span></div><div class="pn bl"><span class="ball" style="background:${e.hex}"></span><span class="lb">${t.ball}</span><span class="cn">${e.cur}</span></div>`+(r?`<div class="pn hint">${t.lock}</div>`:``)},frame:function(e){u||(c>0&&(c-=e,r.style.opacity=Math.max(0,Math.min(1,c/.4))),l>0&&(l-=e,i.style.opacity=Math.max(0,Math.min(.6,l/.2))))},setHold:e=>{u=e},speed:e=>{l=e>0?Math.max(l,.12):0,i.style.opacity=e},hurt:()=>{c=.55,r.style.opacity=1},dash:()=>{l=.3,i.style.opacity=.55}}}(e),u=function(e){let t=new G;e.add(t);let n=E_(),r=new yi({map:function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#14101f`,t.fillRect(0,0,256,256);let n=(e,n,r,i)=>{t.strokeStyle=i,t.lineWidth=7,t.beginPath(),t.ellipse(e,n,r,r*.7,.4,0,gy*2),t.stroke()};[[80,90,50],[180,170,40],[190,60,24],[70,200,28]].forEach(([e,t,r])=>{n(e,t,r,`#6a4fb0`),n(e,t,r*.66,`#2a9f9f`),n(e,t,r*.34,`#ff9a3a`)}),t.strokeStyle=`#ffd23d`,t.lineWidth=16,t.setLineDash([26,18]),t.strokeRect(8,8,240,240);let r=new Ca(e);return r.colorSpace=i,r}(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a={name:``,map:null,A:16,solids:[],movers:[],bouncers:[],hooks:[],pits:[],spawns:[],time:0};function o(e,r=t){if(!e.fills.length)return null;let i=p1(e.build(),n);return r.add(i),i}a.load=e=>{let n=hy[e]??hy.test;t.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),t.clear();let i=n.size;if(Object.assign(a,{name:hy[e]?e:`test`,map:n,A:i,time:0,chunks:[],navRects:[]}),t.add(function(e){let t=new J(new gc(700,700),i0);return t.rotation.x=-r0/2,t}(i)),function(e){let t=[new f1,new f1,new f1,new f1],n=e-.3,r=3,i=Math.round(e*2/2),a=[8224904,6978176,9067076,8023640,9206346,6713438];for(let o=0;o<4;o++){let s=t[o],c=o*r0/2;for(let t=0;t<i;t++){let i=(t+.5)*2-e,l=3+(t*37+o*11)%7*.13,u=a[(t*3+o)%a.length],d=((t*13+o)%5-2)*.008,f=o===0?i:o===1?n:o===2?-i:-n,p=o===0?n:o===1?-i:o===2?-n:i;s.add(a0(1.98,l,.05,3,.05),u,{p:[f,0,p],r:[d,-c+r0,0],rust:.85,seed:r++,jit:.1,grime:.45,grimeH:1.8,hull:!1});let m=o%2==0;if(s.addHull(new Y(m?1.98:.12,l,m?.12:1.98),{p:[f,l/2,p]}),t%4==0){let e=o===0?f-1:o===1?f:o===2?f+1:f,n=o===0?p:o===1?p+1:o===2?p:p-1,r=o===0?[0,-.25]:o===1?[-.25,0]:o===2?[0,.25]:[.25,0];s.add(new X(.09,.1,l+.5,6),3817293,{p:[e+r[0],(l+.5)/2,n+r[1]],rust:.5,seed:t}),s.add(new yc(.13,6,4),3817293,{p:[e+r[0],l+.5,n+r[1]],jit:.15,hull:!1})}}}return t}(i).forEach(e=>o(e)),a.solids=n.solids.map((e,t)=>yy({...e,id:t})),a.hooks=n.hooks.map(e=>({...e})),a.pits=n.pits.map(e=>yy({...e,y:0,h:0})),a.spawns=n.spawns.slice(),a.navRects=(n.navRects??[]).map(e=>yy({...e})),n.custom)n.custom(a,t).forEach(e=>o(e));else{let e=[new f1,new f1,new f1,new f1],t=(t,n)=>e[+(t>0)+(n>0?2:0)];a.solids.forEach((e,n)=>function(e,t,n){if(t.kind===`cover`)p0(e,t,n);else if(t.kind!==`boss`){if(t.kind===`container`){let r=t.w>=t.d;f0(e,t.x,t.z,!r,r?t.d:t.w,r?t.w:t.d,t.h-.06,t.y,vy[(t.color??n)%4],n*7+1,t.h>=1.8),e.add(new Y(t.w-.1,.06,t.d-.1),9147302,{p:[t.x,t.y+t.h-.035,t.z],rust:.5,seed:n,hull:!1}),by(e,t,0xffd23d)}else if(t.kind===`beam`){let r=t.w>=t.d;e.add(g1(t.w,.12,t.d,.02),0xc99a2e,{p:[t.x,t.y+t.h-.06,t.z],rust:.45,seed:n}),e.add(g1(t.w,.12,t.d,.02),0xa9802a,{p:[t.x,t.y+.06,t.z],rust:.5,seed:n+1}),e.add(new Y(r?t.w:.18,t.h-.2,r?.18:t.d),9071146,{p:[t.x,t.y+t.h/2,t.z],rust:.6,seed:n+2}),by(e,t,0xffd23d,.1);let i=r?t.w:t.d;[-.46,.46].forEach(n=>{let a=t.x+(r?n*i:0),o=t.z+(r?0:n*i);e.add(new X(.035,.035,14,4),2763316,{p:[a,t.y+t.h+7,o],hull:!1,jit:0})})}else e.add(g1(t.w,t.h,t.d,.05),6976384,{p:[t.x,t.y+t.h/2,t.z],rust:.7,seed:n*3,grime:0}),by(e,t,0xffd23d),[-1,1].forEach(n=>[-1,1].forEach(r=>{e.add(new X(.11,.14,t.y,6),3817293,{p:[t.x+n*(t.w/2-.25),t.y/2,t.z+r*(t.d/2-.25)],rust:.6,seed:n+r+3})}))}}(t(e.x,e.z),e,n)),a.hooks.forEach(e=>function(e,t,n){let r=(t.x>=0?1:-1)*(n-.7),i=Math.abs(r-t.x);e.add(new X(.18,.24,t.y+1.4,7),3817293,{p:[r,(t.y+1.4)/2,t.z],rust:.6,seed:2}),e.add(new Y(i+.5,.24,.24),0xc99a2e,{p:[(r+t.x)/2,t.y+1.25,t.z],rust:.45,seed:5,fn:e=>Math.floor(e*1.4)%2?0xc99a2e:2829634}),e.add(new X(.035,.035,.9,5),2763316,{p:[t.x,t.y+.75,t.z],hull:!1}),e.add(new yc(.18,8,6),0xb8381c,{p:[t.x,t.y+.34,t.z],jit:.05}),e.add(new xc(.34,.09,7,16),2480383,{p:[t.x,t.y-.1,t.z],jit:0,rust:0}),e.add(new xc(.34,.09,7,16).rotateY(gy/2),2480383,{p:[t.x,t.y-.1,t.z],jit:0,rust:0})}(t(e.x,e.z),e,i)),e.forEach(e=>o(e))}let s=new f1;if((n.bridges??[]).forEach((e,t)=>{for(let n=e.z-e.d/2+.3;n<e.z+e.d/2;n+=.6)s.add(new Y(e.w,.1,.5),Math.round(n*3)%2?9071178:0x9a7a52,{p:[e.x,.07,n],rust:.4,seed:t+Math.round(n*5),hull:!1});[-1,1].forEach(t=>s.add(new Y(.18,.18,e.d+.4),0xffd23d,{p:[e.x+t*e.w/2,.14,e.z],fn:(e,t,n)=>Math.floor(n*1.6)%2?0xffd23d:2829634}))}),(n.decor??[]).forEach((e,t)=>function(e,t,n){let{x:r,z:i,h:a,type:o}=t,s=n*13+3;if(o===`chimney`)e.add(new X(.8,1.2,a,10),9062970,{p:[r,a/2,i],rust:.5,seed:s,fn:(e,t)=>t>a-2.4&&Math.floor(t*1.3)%2?0xfff4c2:9062970}),e.add(new xc(.9,.18,6,14).rotateX(gy/2),3817293,{p:[r,a,i]}),[[0,1.4,1.3],[.9,2.9,1.7],[2.2,4.3,2.1]].forEach(([t,n,o],s)=>e.add(new pc(o,1),5918824,{p:[r+t,a+n,i],jit:.15,seed:s}));else if(o===`stack`){let t=[4157324,0xa8452e,6982234,0xc99a2e];for(let o=0;o<a;o++)e.add(g1(6,2.2,2.6,.08),t[(o+n)%4],{p:[r+((o*7+n)%3-1)*.6,1.1+o*2.2,i],r:[0,Math.abs(r)>Math.abs(i)?gy/2:0,0],rust:.6,seed:s+o})}else if(o===`pile`)for(let t=0;t<18;t++){let n=t/18;e.add(new Y(2.6-n*1.6,.9,1.8-n),[0xa8452e,5212811,8224904,0xd9a441][t%4],{p:[r+Math.sin(t*2.4)*(1-n)*3,n*a,i+Math.cos(t*1.7)*(1-n)*2],r:[Math.sin(t)*.4,t,Math.cos(t*3)*.4],rust:.8,seed:t})}else if(o===`mast`){xy(e,r,i,a,0xc99a2e,s);let t=r>0?-1:1;e.add(new Y(11,.5,.5),0xc99a2e,{p:[r+t*3,a,i],rust:.4,seed:s}),e.add(new Y(1.8,1.4,1.4),3817293,{p:[r-t*2.4,a-.4,i]}),e.add(new X(.05,.05,a*.45,4),2763316,{p:[r+t*8,a*.78,i],hull:!1}),e.add(new X(1,1.2,.6,12),0xb8381c,{p:[r+t*8,a*.55,i]})}else o===`gantry`?([-11,11].forEach(t=>xy(e,r+t,i,a,0xb8381c,s+t)),e.add(new Y(26,1.1,1.2),0xb8381c,{p:[r,a,i],rust:.4,seed:s,fn:e=>Math.floor(e*.6)%2?0xb8381c:0xe9e4d0}),e.add(new Y(3,1.8,1.8),0xffd23d,{p:[r+4,a-1.4,i],rust:.3,seed:2})):o===`lamp`&&(e.add(new X(.16,.26,a,8),3817293,{p:[r,a/2,i]}),e.add(new Y(2.4,.9,.6),2829634,{p:[r,a+.4,i]}),[-.7,0,.7].forEach(t=>e.add(new yc(.32,8,6),0xfff4b8,{p:[r+t,a+.4,i+(i<-18?.32:0)],jit:0,hull:!1})))}(s,e,t)),o(s),a.pits.length){let e=new f1;a.pits.forEach(t=>{[-1,1].forEach(n=>{e.add(new Y(t.w+.3,.14,.2),0xffe600,{p:[t.x,.07,t.z+n*(t.d/2+.02)],jit:0,fn:e=>Math.floor(e*1.8)%2?0xffe600:0xff5a1a}),e.add(new Y(.2,.14,t.d+.3),0xffe600,{p:[t.x+n*(t.w/2+.02),.07,t.z],jit:0,fn:(e,t,n)=>Math.floor(n*1.8)%2?0xffe600:0xff5a1a})})}),o(e)}return a.pits.forEach(e=>{let n=new J(new gc(e.w,e.d),r);n.rotation.x=-gy/2,n.position.set(e.x,.02,e.z),t.add(n)}),a.movers=n.movers.map((e,t)=>{let n=yy({...e,kind:`mover`,id:100+t,from:{x:e.x,y:e.y,z:e.z},dx:0,dy:0,dz:0}),r=new f1;return r.add(g1(n.w,n.h,n.d,.05),5212811,{p:[0,n.h/2,0],rust:.55,seed:8}),by(r,{x:0,y:0,z:0,w:n.w,d:n.d,h:n.h},0xff6b35),[-1,1].forEach(e=>[-1,1].forEach(t=>r.add(new X(.03,.03,9,4),2763316,{p:[e*(n.w/2-.12),n.h+4.5,t*(n.d/2-.12)],hull:!1,jit:0}))),n.mesh=o(r),n.mesh.position.set(n.x,n.y,n.z),a.solids.push(n),n}),a.bouncers=n.bouncers.map((e,t)=>{let n=yy({kind:`bouncer`,id:200+t,x:e.x,z:e.z,w:e.r*1.8,d:e.r*1.8,y:e.y,h:e.h,power:e.power,r:e.r,squash:0}),r=new f1;return[.14].forEach((t,n)=>r.add(new xc(e.r-.22,.2,6,14).rotateX(gy/2),3421246,{p:[0,t,0],jit:.25,seed:n})),r.add(new X(e.r*.82,e.r*.82,.1,16),0xff6b35,{p:[0,e.h-.02,0],jit:.05,rust:0}),r.add(new xc(e.r*.45,.07,5,16).rotateX(gy/2),0xfff4c2,{p:[0,e.h+.04,0],jit:0,hull:!1}),n.mesh=o(r),n.mesh.position.set(e.x,e.y,e.z),a.solids.push(n),n}),a},a.lod=(e,t)=>{for(let n of a.chunks){let r=Math.hypot(Math.max(0,Math.abs(e-n.x)-n.half),Math.max(0,Math.abs(t-n.z)-n.half));n.hull&&(n.hull.visible=r<18),n.detail&&(n.detail.visible=r<24)}},a.pitExit=(e,t)=>{let n=a.pits.find(n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1);if(!n)return null;let r=null;for(let[i,o]of[[n.x0-.2,t],[n.x1+.2,t],[e,n.z0-.2],[e,n.z1+.2]]){let n=Math.hypot(i-e,o-t);(!r||n<r.d)&&!a.overPit(i,o)&&Math.abs(i)<a.A-.9&&Math.abs(o)<a.A-.9&&(r={x:i,z:o,d:n})}return r},a.update=e=>{a.time+=e;for(let e of a.movers){let t=.5-.5*Math.cos(a.time/e.period*gy*2),n=e.from.x+(e.to.x-e.from.x)*t,r=e.from.y+(e.to.y-e.from.y)*t,i=e.from.z+(e.to.z-e.from.z)*t;e.dx=n-e.x,e.dy=r-e.y,e.dz=i-e.z,e.x=n,e.y=r,e.z=i,yy(e),e.mesh.position.set(n,r,i)}for(let t of a.bouncers)if(t.squash>0){t.squash=Math.max(0,t.squash-e*3);let n=Math.sin(t.squash*12)*t.squash;t.mesh.scale.set(1+n*.25,1-n*.6,1+n*.25)}};let s=(e,t,n,r)=>{let i=t-_y(t,e.x0,e.x1),a=n-_y(n,e.z0,e.z1);return i*i+a*a<r*r};a.overPit=(e,t)=>a.pits.some(n=>e>n.x0+.15&&e<n.x1-.15&&t>n.z0+.15&&t<n.z1-.15),a.support=(e,t,n,r=.4*.8)=>{let i=a.overPit(e,t)?-1/0:0,o=null;for(let c of a.solids)c.top<=n&&c.top>i&&s(c,e,t,r)&&(i=c.top,o=c);return{y:i,solid:o}},a.pushOutBody=e=>{for(let t of a.solids){if(e.y>=t.top-.001||e.y+1.8<=t.bot)continue;let n=_y(e.x,t.x0,t.x1),r=_y(e.z,t.z0,t.z1),i=e.x-n,o=e.z-r,c=Math.hypot(i,o);if(c>=.4)continue;let l=t.top-e.y;if(e.vy<=2&&(l<=.3||!e.grounded&&l<=e.ledge)&&!a.solids.some(n=>n!==t&&n.bot<t.top+1.8&&n.top>t.top+.01&&s(n,e.x,e.z,.4*.8)))l>.3&&(e.grabbed=l),e.y=t.top,e.vy=0,e.grounded=!0,e.on=t;else if(c>1e-6)e.x+=i/c*(.4-c),e.z+=o/c*(.4-c);else{let n=e.x-t.x0,r=t.x1-e.x,i=e.z-t.z0,a=t.z1-e.z,o=Math.min(n,r,i,a);o===n?e.x=t.x0-.4:o===r?e.x=t.x1+.4:e.z=o===i?t.z0-.4:t.z1+.4}}let t=a.A-.5-.4;e.x=_y(e.x,-t,t),e.z=_y(e.z,-t,t)},a.moveBody=(e,t)=>{let n=Math.max(1,Math.ceil(Math.max(Math.hypot(e.vx,e.vz)*t/.15,Math.abs(e.vy)*t/.25))),r=t/n;for(let t=0;t<n;t++){let t=e.y;if(e.x+=e.vx*r,e.z+=e.vz*r,a.pushOutBody(e),e.grounded&&e.vy<=0){let t=a.support(e.x,e.z,e.y+.3);t.y>=e.y-.35?(e.y=t.y,e.on=t.solid,e.vy=0):(e.grounded=!1,e.on=null)}else{if(e.grounded=!1,e.on=null,e.y+=e.vy*r,e.vy<=0){let n=a.support(e.x,e.z,Math.max(t,e.y)+.02);n.y>-1/0&&e.y<=n.y&&t>=n.y-.05&&(e.impact=-e.vy,e.y=n.y,e.vy=0,e.grounded=!0,e.on=n.solid)}else for(let n of a.solids)t+1.8<=n.bot+.01&&e.y+1.8>n.bot&&s(n,e.x,e.z,.4*.8)&&(e.y=n.bot-1.8,e.vy=0,e.bonk=!0);if(e.y<-.05&&!e.grounded){let t=a.pits.find(t=>e.x>t.x0-.2&&e.x<t.x1+.2&&e.z>t.z0-.2&&e.z<t.z1+.2);t&&(e.x=_y(e.x,t.x0+.2,t.x1-.2),e.z=_y(e.z,t.z0+.2,t.z1-.2))}}}},a.blocked=e=>{let t=a.A;if(Math.abs(e.x)>t-.4||Math.abs(e.z)>t-.4||e.y<0||e.y>30)return!0;for(let t of a.solids)if(e.y>t.bot&&e.y<t.top&&e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1)return!0;return!1},a.los=(e,t,n=0)=>{let r=t.x-e.x,i=t.y-e.y,o=t.z-e.z;for(let t of a.solids){let a=0,s=1,c=!1,l=[[e.x,r,t.x0-n,t.x1+n],[e.y,i,t.bot-n,t.top+n],[e.z,o,t.z0-n,t.z1+n]];for(let[e,t,n,r]of l){if(Math.abs(t)<1e-9){if(e<n||e>r){c=!0;break}continue}let i=(n-e)/t,o=(r-e)/t;if(i>o){let e=i;i=o,o=e}if(a=Math.max(a,i),s=Math.min(s,o),a>s){c=!0;break}}if(!c)return!1}return!0};let c=e=>{let t=a.solids.filter(t=>t.kind!==`step`&&t.bot<e+2&&t.top>e+.3);return e<.3?t.concat(a.pits,a.navRects):t},l=(e,t,n,r,i,a)=>{let o=n-e,s=r-t,c=0,l=1;for(let[n,r,u,d]of[[e,o,i.x0-a,i.x1+a],[t,s,i.z0-a,i.z1+a]]){if(Math.abs(r)<1e-9){if(n<=u||n>=d)return 1/0;continue}let e=(u-n)/r,t=(d-n)/r;if(e>t){let n=e;e=t,t=n}if(c=Math.max(c,e),l=Math.min(l,t),c>=l)return 1/0}return c};a.clearOf=(e,t,n,r)=>{let i=a.A-.6-r;return Math.abs(e)>i||Math.abs(t)>i?!1:c(n).every(n=>!(e>n.x0-r&&e<n.x1+r&&t>n.z0-r&&t<n.z1+r))};let u=(e,t)=>{let n=null,r=1/0;for(let i of a.map?.bridges??[]){let a=i.z-i.d/2,o=i.z+i.d/2,s=e.z>a-.1&&e.z<o+.1&&Math.abs(e.x-i.x)<i.w/2,c=e.z>=o-.1&&t.z<=a+.1,l=e.z<=a+.1&&t.z>=o-.1;if(!s&&!c&&!l)continue;let u=s?-1:Math.min(Math.abs(e.z-a),Math.abs(e.z-o))*100+Math.abs(e.x-i.x)+Math.abs(t.x-i.x);u<r&&(r=u,n={b:i,z0:a,z1:o,inside:s})}if(!n)return null;let{b:i,z0:o,z1:s,inside:c}=n,l=t.z<e.z,u=Math.abs(e.x-i.x)<.6;return!c&&!u?{x:i.x,z:l?s+1.1:o-1.1}:{x:i.x,z:l?o-1.3:s+1.3}};return a.steer=(e,t,n,r=.75)=>{let i=n<.3?u(e,t):null;i&&(t=i);let o=null,s=1/0;for(let u of i?c(n).filter(e=>!a.pits.includes(e)):c(n)){let n=l(e.x,e.z,t.x,t.z,u,r);n<s&&(s=n,o=u)}if(!o)return t;let d=r+.3,f=null,p=1/0;for(let[n,i]of[[o.x0-d,o.z0-d],[o.x1+d,o.z0-d],[o.x0-d,o.z1+d],[o.x1+d,o.z1+d]]){let s=a.A-.6-r;if(Math.abs(n)>s||Math.abs(i)>s||Math.hypot(n-e.x,i-e.z)<.35)continue;let c=Math.hypot(n-e.x,i-e.z)+Math.hypot(t.x-n,t.z-i);l(e.x,e.z,n,i,o,r)<1/0&&(c+=100),l(n,i,t.x,t.z,o,r)<1/0&&(c+=Math.hypot(o.w,o.d)),c<p&&(p=c,f={x:n,z:i})}return f??t},a.pushOutBot=(e,t,n)=>{for(let r of c(t)){let t=_y(e.x,r.x0,r.x1),i=_y(e.z,r.z0,r.z1),a=e.x-t,o=e.z-i,s=Math.hypot(a,o);if(!(s>=n)){if(s>1e-6)e.x+=a/s*(n-s),e.z+=o/s*(n-s);else{let t=e.x-r.x0,i=r.x1-e.x,a=e.z-r.z0,o=r.z1-e.z,s=Math.min(t,i,a,o);s===t?e.x=r.x0-n:s===i?e.x=r.x1+n:e.z=s===a?r.z0-n:r.z1+n}}}let r=a.A-.5-n;e.x=_y(e.x,-r,r),e.z=_y(e.z,-r,r)},a}(e.scene),d=function(e){let t=/* @__PURE__ */ new Map,n=e=>{for(;e;e=e.parent)if(!e.visible)return!1;return!0};return{begin:function(){for(let e of t.values())e.count=0},add:function(r){if(r.layers.set(1),!n(r))return;let i=`${r.geometry.id}|${r.material.id}`,a=t.get(i);a||((a=new ma(r.geometry,r.material,160)).instanceMatrix.setUsage(c),a.frustumCulled=!1,a.count=0,e.add(a),t.set(i,a)),a.count>=160?r.layers.set(0):a.setMatrixAt(a.count++,r.matrixWorld)},end:function(){for(let e of t.values())e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}}(e.scene),f=function(e){let t=null,n=null,r=null,i=null,a=null,o=null,s={},c={},l=/* @__PURE__ */ new Map,u=/* @__PURE__ */ new Map,d={started:0,ended:0,dropped:0,music:0,musicEnded:0},f=null,p={track:`main`,tier:0,mode:`play`},m=``,h=null,g=0,_=0;async function v(e){let t=await fetch(new URL(e,import.meta.url));if(!t.ok)throw Error(`audio ${t.status}: ${e}`);return new OfflineAudioContext(2,1,44100).decodeAudioData(await t.arrayBuffer())}async function y(e){try{s[e]=Cg.includes(e)?await v(`./audio/sfx/${e}.wav`):await Sg(e)}catch(t){console.warn(t),s[e]=await Sg(e)}}async function b(e){c[e]=await v(`./audio/music_${e}.mp3`),m=``}let x=Object.keys(bg),S={got:0,on:()=>0},C=Promise.all(x.map(e=>y(e).finally(()=>S.on(++S.got/x.length)))).catch(e=>console.warn(e)),w=C.then(()=>b(`main`)).then(()=>b(`boss`)).catch(e=>console.warn(e));function T(){if(!t)try{t=new(window.AudioContext||window.webkitAudioContext);let e=t.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=6,e.ratio.value=10,e.attack.value=.002,e.release.value=.12,e.connect(t.destination),n=t.createGain(),n.connect(e),r=t.createGain(),r.connect(n),i=t.createGain(),i.connect(n),o=t.createBiquadFilter(),o.type=`lowpass`,o.frequency.value=18e3,o.connect(i),a=t.createGain(),a.gain.value=0,a.connect(o)}catch{t=null;return}t.state!==`running`&&!document.hidden&&t.resume?.().catch(()=>{}),m=``}[`pointerdown`,`pointerup`,`keydown`,`touchend`,`click`].forEach(e=>addEventListener(e,T,{capture:!0,passive:!0})),document.addEventListener(`visibilitychange`,()=>{t&&(document.hidden?t.suspend():t.resume())?.catch?.(()=>{})});let E=()=>e.cfg.game.sound===`on`&&!Eg.mute;function D(e,n={}){let a=bg[e];if(!a)return;let o=`ok`,c=t?t.currentTime:0,f=l.get(e)??l.set(e,/* @__PURE__ */ new Set).get(e);if(E()?!t||!s[e]?o=`locked`:c-(u.get(e)??-9)<a.gap&&(o=`gap`):o=`off`,h?.(e,o),o!==`ok`){o===`gap`&&d.dropped++;return}if(u.set(e,c),r_.has(e)&&(_=c+12),f.size>=a.voices){let e=f.values().next().value;f.delete(e);try{e.stop(c+.015)}catch{d.dropped++}}let p=t.createBufferSource(),m=t.createGain();p.buffer=s[e],p.playbackRate.value=(n.rate??1)*(1+(Math.random()*2-1)*Math.min(.01,a.vary)),m.gain.value=n.vol??1,p.connect(m).connect(r),d.started++,f.add(p),p.onended=()=>{d.ended++,f.delete(p),p.disconnect(),m.disconnect()},p.start(),e===`hurt`&&(i.gain.cancelScheduledValues(c),i.gain.setValueAtTime(.55,c),i.gain.setTargetAtTime(1,c+.2,.12))}return{...Object.fromEntries((/* @__PURE__ */ `shot.clank.reject.swap.zap.boom.rope.taut.fly.wind.punch.rip.kill.pick.jump.jump2.step.dash.bounce.hurt.stun.warn.drone.dive.throw.catch.heal.power.spawn.slam.break.pit.wave.win.lose.ui`.split(`.`)).map(e=>[e,t=>D(e,t)])),play:D,pop:(e=1)=>D(`pop`,{rate:2**(a_[Math.max(0,Math.min(a_.length-1,e-1))]/12)}),tier:(e=1)=>D(`tier`,{rate:2**(t_[Math.max(0,Math.min(2,e-1))]/12),vol:.8+e*.1}),land:(e=10)=>D(`land`,{vol:Math.max(.25,Math.min(1,e/14))}),music:function(e,n,i){var s;if(p={track:e,tier:n,mode:i},!t||!c[e])return;let l=g,u=(s=t.currentTime,n>g?(g=n,_=Math.max(_,s+12)):g>n&&s>_&&(g--,_=s+4),g),h=E()?Eg.music*.42*(i===`play`?1:i===`menu`?.45:0):0,v=`${e}|${u}|${i}|${h}|${Eg.sfx}|${E()}`;if(v===m)return;m=v;let y=t.currentTime;r.gain.setTargetAtTime(E()?Eg.sfx:0,y,.03),a.gain.setTargetAtTime(h,y,.12),o.frequency.setTargetAtTime(i===`menu`?900:i_[u],y,i!==`menu`&&u<l?1.2:.12),f&&f.name===e||(f&&function(e){let n=t.currentTime;e.out.gain.cancelScheduledValues(n),e.out.gain.setTargetAtTime(0,n,.2),e.src.stop(n+1.2)}(f),f=function(e){let n=t.currentTime+.05,r=t.createBufferSource(),i=t.createGain();return r.buffer=c[e],r.loop=!0,r.loopStart=.1,r.loopEnd=.1+wg[e],i.gain.value=0,r.connect(i).connect(a),d.music++,r.onended=()=>{d.musicEnded++,r.disconnect(),i.disconnect()},r.start(n,.1),{name:e,out:i,src:r}}(e)),f.out.gain.setTargetAtTime(n_[u],y,u<l?1.2:.15)},unlock:T,ready:w,effects:C,part:S,setTap:e=>{h=e},stats:()=>({...d,active:d.started-d.ended+(d.music-d.musicEnded),sfx:d.started-d.ended,stems:d.music-d.musicEnded,state:t?.state??`none`,track:f?.name??null,tier:p.tier,heat:g,mode:p.mode,gain:f?+f.out.gain.value.toFixed(2):0,cut:o?Math.round(o.frequency.value):0,tracks:Object.keys(c),buffers:Object.keys(s).length})}}(e),p={yaw:0,pitch:0},m={on:!1,mx:0,mz:0},h={sky:a,counters:{swaps:0},kit:e,cam:n,fx:s,hud:l,sfx:f,world:u,look:p,touch:m,palette:fg,robots:[],popups:o,S:.55,forceVar:null,frozen:!1,dashInv:0,fovKick:0,fovHold:0,landDip:0,ringPulse:0,kills:0,bombKit:function(){let e=new yc(.15,12,9),t=m_({color:1512223,emissive:525836,ball:!0}),n=(e,t)=>{let n=e.toNonIndexed();n.deleteAttribute(`uv`);let r=new K(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([r.r,r.g,r.b],e*3);return n.setAttribute(`color`,new En(a,3)),n},r=o_([n(new X(.055,.065,.07,8).translate(0,.16,0),9147302),n(new Cc(new bo([new N(0,.18,0),new N(.05,.25,.06),new N(.14,.24,.13)]),8,.018,5,!1),0xf3e9c8),n(new xc(.152,.022,4,18).rotateX(Math.PI/2),0xff8a1a),n(new Y(.04,.11,.02).translate(0,.025,.163),0xffffff),n(new Y(.04,.035,.02).translate(0,-.075,.155),0xffffff)]),i=new yi({vertexColors:!0}),a=new hc(.095),o=new yi({color:0xff8a1a,side:1}),s=new yi({color:0xffe600,fog:!1});return{make(){let n=new J(e,t),c=new J(a,s);c.position.set(.14,.24,.13);let l=new J(e,o);return l.scale.setScalar(1.17),n.add(new J(r,i),c,l),n.userData.spark=c,n}}}(),bolts:function(e,t){let n=[],r=new N,i=new N,a=new N,o=new N,s=new N;for(let t=0;t<12;t++){let t=(t,n)=>{let r=new mr;r.setAttribute(`position`,new En(/* @__PURE__ */ new Float32Array(48),3));let i=[];for(let e=0;e<7;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}r.setIndex(i);let a=new J(r,new yi({color:t,side:2,transparent:!0,depthTest:!1,fog:!1}));return a.frustumCulled=!1,a.renderOrder=n,a.visible=!1,e.add(a),a};n.push({ink:t(1314847,8),core:t(0xffffff,9),mid:t(0xffffff,8.5),a:new N,b:new N,t:0,dur:0,jit:[]})}function c(e){a.copy(e.b).sub(e.a);let n=a.length();a.normalize(),o.copy(t.position).sub(e.a).normalize(),i.crossVectors(a,o).normalize(),r.crossVectors(i,a).normalize();let c=.0085*Math.max(2,t.position.distanceTo(s.copy(e.a).lerp(e.b,.5)));[[e.ink,2.4],[e.mid,1.55],[e.core,.4]].forEach(([t,o])=>{let l=t.geometry.attributes.position.array;for(let t=0;t<=7;t++){let u=t/7,d=t===0||t===7?0:e.jit[t]*Math.min(.34,n*.08);s.copy(e.a).addScaledVector(a,n*u).addScaledVector(i,d).addScaledVector(r,Math.sin(u*u2)*.35);let f=c*o*(t===0||t===7?.5:1);l.set([s.x+i.x*f,s.y+i.y*f,s.z+i.z*f,s.x-i.x*f,s.y-i.y*f,s.z-i.z*f],t*6)}t.geometry.attributes.position.needsUpdate=!0})}let l=e=>{for(let t=0;t<=7;t++)e.jit[t]=(t%2?1:-1)*(.15+Math.random()*Math.random()*1.6)};return{zap(e,t,r,i=.34){let a=n.find(e=>e.t>=e.dur)??n[0];a.a.copy(e),a.b.copy(t),a.t=0,a.dur=i,a.next=.06,a.mid.material.color.setHex(r),a.ink.visible=a.mid.visible=a.core.visible=!0,l(a),c(a)},update(e){for(let t of n){if(t.t>=t.dur)continue;if(t.t+=e,t.t>=t.dur){t.ink.visible=t.mid.visible=t.core.visible=!1;continue}t.t>t.next&&(t.next+=.06,l(t)),c(t);let n=Math.min(1,(t.dur-t.t)/(t.dur*.35));t.ink.material.opacity=t.mid.material.opacity=t.core.material.opacity=n}},clear(){n.forEach(e=>{e.t=e.dur=0,e.ink.visible=e.mid.visible=e.core.visible=!1})},live:()=>n.filter(e=>e.t<e.dur).length}}(e.scene,n)},g=h.meter=function(e){let{kit:t,sfx:n}=e,r=document.createElement(`style`);r.textContent=`
#combo{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);width:min(240px,30vw);pointer-events:none;z-index:5;display:flex;flex-direction:column;align-items:center;gap:2px;font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#combo .bar{width:100%;height:12px;background:#fff4c2;border:3px solid #14101f;border-radius:9px;box-shadow:2px 3px 0 #14101f;overflow:hidden;position:relative}
#combo .bar i{display:block;height:100%;width:0;background:#25d8ff}
#combo .bar u{position:absolute;top:0;bottom:0;width:2px;background:#14101f88}
#combo .nm{padding:1px 10px;border:3px solid #14101f;border-radius:10px;box-shadow:2px 3px 0 #14101f;transform:rotate(-3deg);background:#fff4c2;white-space:nowrap}
#combo .nm:empty{display:none}
#combo.bump .nm{animation:cbump .25s}
@keyframes cbump{0%{transform:rotate(-3deg) scale(1.7)}100%{transform:rotate(-3deg) scale(1)}}
#over{position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0;box-shadow:inset 0 0 0 6px #14101f,inset 0 0 0 14px #ffe600,inset 0 0 0 19px #ff2d4a,inset 0 0 70px 24px #ff8a00aa}
#over.on{opacity:1;animation:overp .25s infinite alternate}
@keyframes overp{from{filter:brightness(1)}to{filter:brightness(1.35)}}
@media (max-aspect-ratio:4/5),(max-width:560px){#combo{top:128px;width:180px}}
`,document.head.appendChild(r);let i=document.createElement(`div`);i.id=`combo`,i.innerHTML=`<div class="bar"><i></i><u style="left:35%"></u><u style="left:65%"></u></div><div class="nm"></div>`;let a=document.createElement(`div`);a.id=`over`,document.body.append(i,a);let o=i.querySelector(`i`),s=i.querySelector(`.nm`),c={value:0,idle:0,tier:0,over:0,overs:0,best:0},l=``,u=e=>p4.reduce((t,n,r)=>e>=n.at?r+1:t,0);return{add:function(e){if(c.idle=0,c.over>0)return;c.value=Math.max(0,Math.min(100,c.value+e));let r=u(c.value);r>c.tier&&(i.classList.remove(`bump`),i.offsetWidth,i.classList.add(`bump`),n.tier(r),r===3&&(c.over=t.cfg.game.overdriveTime,c.overs++,t.flash(`#ffe600`,.2,.3),t.shake(.2,.3))),c.tier=r,c.best=Math.max(c.best,r)},update:function(e){let n=t.cfg.game;c.over>0?(c.over-=e,c.value=Math.max(0,c.over/n.overdriveTime*100),c.over<=0&&(c.over=0,c.value=0,c.tier=0)):(c.idle+=e,c.idle>n.meterHold&&(c.value=Math.max(0,c.value-n.meterDecay*e)),c.tier=u(c.value))},frame:function(){let e=t.state===`play`;i.style.display=e?`flex`:`none`,a.classList.toggle(`on`,e&&c.over>0),o.style.width=`${c.value}%`;let n=c.over>0?3:c.tier,r=n?`${Q(p4[n-1].key)} x${p4[n-1].mult}`:``,u=`${r}|${n}`;u!==l&&(l=u,s.textContent=r,s.style.background=n?p4[n-1].col:`#fff4c2`,o.style.background=n?p4[n-1].col:`#25d8ff`)},state:c,over:()=>c.over>0,mult:()=>c.over>0?3:c.tier?p4[c.tier-1].mult:1,reset:()=>{Object.assign(c,{value:0,idle:0,tier:0,over:0,overs:0,best:0}),a.classList.remove(`on`)}}}(h),_=h.chain=function(e){let{kit:t,cam:n,fx:r,sfx:i,bolts:a,bombKit:o}=e,s=new yc(.15,12,8),c=new yc(.15,7,5),l=new N,u=new N,d=[],f=[],p=[],m={zaps:0,maxLink:0,booms:0,killed:0,pops:0,unjams:0,chains:0,lastZap:[]},h=(e,t)=>e.base+t*.3;function g(e,t,n){let r=e.g.position,i=t.x-r.x,a=t.z-r.z,o=Math.cos(e.g.rotation.y),s=Math.sin(e.g.rotation.y),c=1/(e.sc??1);return n.set((i*o-a*s)*c,(t.y-r.y)*c,(i*s+a*o)*c)}let _=e=>e<0?o.make():new J(s,y_[e]);function v(e,t,n){let r=_(t);return r.position.set(0,h(e,n),e.cz),e.g.add(r),{c:t,m:r,hl:!1}}function y(e){e.chain.forEach(t=>e.g.remove(t.m)),e.chain=[]}let b=(e,t)=>e.chain.forEach(e=>{e.c>=0&&(e.m.geometry=t?c:s)}),x=e=>e.chain.filter(e=>e.c>=0).map(e=>e.c),S=e=>e.chain.some(e=>e.c>=0),C=e=>{let t=x(e);return t.length>0&&t.every(e=>e===t[0])};function w(t=!1){let n=/* @__PURE__ */ new Set;return e.robots.forEach(e=>{t&&C(e)||x(e).forEach(e=>n.add(e))}),t&&!n.size?w():[...n]}function T(e,t){let n=t,r=t;if(e[t]<0)return[n,r];for(;n>0&&e[n-1]===e[t];)n--;for(;r<e.length-1&&e[r+1]===e[t];)r++;return[n,r]}let E=(e,t)=>T(e.map(e=>e.c),t);function D(e,n){if(n<=0||n>=e.chain.length)return null;let r=e.chain[n].c;if(r<0||e.chain[n-1].c!==r)return null;let[i,a]=E(e.chain,n);return a-i+1>=t.cfg.game.matchCount?[i,a]:null}function O(e,n,r){let i=e.chain.splice(n,r);return i.forEach(n=>{n.m.getWorldPosition(l),t.burst(l,n.c<0?0xff9a3a:fg[n.c],9,4,.14),e.g.remove(n.m)}),i}function k(n,a,o,s,c=0){let u=t.cfg.game,f=o-a+1,p=n.chain[a].c,h=n.chain[a].m.getWorldPosition(new N).lerp(n.chain[o].m.getWorldPosition(l),.5),g=[n.chain[a-1],n.chain[o+1]].filter(e=>e&&e.c===-1);m.pops++,(s>1||c>0)&&m.chains++,O(n,a,f),e.addScore(f*s),e.meter.add(u.meterPop*s+(f-u.matchCount)*4),r.pop(h,fg[p],s>1?`COMBO x${s}`:`POP!`,s>1?1+.22*s:.7,.42,s>1?3:2),r.confetti(h,fg[p],10+3*f),t.punch(n.g,.08,.16),t.shake(.06+.03*s,.14),t.hitstop(.04),i.pop(s+c),e.ringPulse=1,u.lightningTargets>0&&c<u.lightningLinks&&d.push({t:.14,from:h.clone(),src:n,c:p,link:c+1}),g.forEach(e=>A(n,e,.2,c)),S(n)?u.chainReaction===`on`&&a>0&&a<n.chain.length&&(n.react={idx:a,t:.3,combo:s+1,link:c}):ae(n)}function A(e,t,n,r){if(t.armed)return;t.armed=!0;let i=t.m.getWorldPosition(new N);f.push({t:n,r:e,it:t,pos:i,link:r})}function j(n){let a=t.cfg.game,{r:o,it:s,pos:c,link:l}=n,u=o.chain.indexOf(s);u>=0&&!o.dead&&(s.m.getWorldPosition(c),o.chain.splice(u,1),o.g.remove(s.m)),m.booms++,r.pop(c,0xff9a3a,Q(`boomWord`),2.1,.6,3),r.puff(c,`smoke`,6,1.7,1.2),r.confetti(c,0xff9a3a,30),t.burst(c,0xffd23d,36,9,.24),t.burst(c,0xff4a1a,28,6,.3),t.shake(.4,.35),e.roll(.05),t.flash(`#ff9a3a`,.16,.3),t.hitstop(.09),i.boom(),e.meter.add(a.meterBoom),e.ring(c,a.bombRadius);for(let n of e.robots.slice()){if(n.dead)continue;let r=Math.hypot(n.g.position.x-c.x,n.g.position.z-c.z),i=Math.abs(n.g.position.y+n.base+.4-c.y);if(n!==o&&(r>a.bombRadius||i>4))continue;let s=a.bombDamage;for(let t=n.chain.length-1;t>=0&&s>0;t--)n.chain[t].c<0||(O(n,t,1),e.addScore(1),s--);if(n.chain.filter(e=>e.c===-1).forEach(e=>A(n,e,.28,l)),t.punch(n.g,.12,.2),n.kv.x+=(n.g.position.x-c.x)/(r||1)*5,n.kv.z+=(n.g.position.z-c.z)/(r||1)*5,!S(n))ae(n);else for(let e=1;e<n.chain.length;e++){let t=D(n,e);if(t){k(n,t[0],t[1],1,l);break}}}!o.dead&&!S(o)&&ae(o)}function P(n){let o=t.cfg.game,s=o.lightningRange,c=o.lightningTargets+(e.meter.over()?o.overdriveTargets:0),l=e.robots.filter(e=>e!==n.src&&!e.dead&&S(e)).map(e=>({o:e,d:Math.hypot(e.g.position.x-n.from.x,e.g.position.y+e.base+.5-n.from.y,e.g.position.z-n.from.z),has:e.chain.some(e=>e.c===n.c)})).filter(e=>e.d<=s&&e.has).sort((e,t)=>e.d-t.d).slice(0,c);for(let{o:s}of l){if(s.dead)continue;let c=-1;for(let e=s.chain.length-1;e>=0;e--){if(s.chain[e].c!==n.c)continue;c<0&&(c=e);let t=s.chain.map(e=>e.c);if(t.splice(e,1),e>0&&e<t.length&&t[e-1]===t[e]&&t[e]>=0){let[n,r]=T(t,e);if(r-n+1>=o.matchCount){c=e;break}}}if(c<0)continue;let l=s.chain[c].m.getWorldPosition(new N);if(a.zap(n.from,l,fg[n.c]),m.zaps++,m.maxLink=Math.max(m.maxLink,n.link),m.lastZap.push({link:n.link,c:n.c,robot:s.id}),m.lastZap.length>24&&m.lastZap.shift(),r.pop(l,fg[n.c],`ZAP!`,.75,.36,1),O(s,c,1),e.addScore(2),e.meter.add(o.meterZap),t.punch(s.g,.1,.18),i.zap(n.link),!S(s)){ae(s);continue}let u=D(s,c);u&&k(s,u[0],u[1],1,n.link)}l.length&&t.shake(.08,.12)}let F=new N,I=new f1().add(new Y(.34,.16,.22),0xffffff,{jit:0}).add(new X(.07,.07,.3,6),0xffffff,{p:[.08,.1,.02],r:[0,0,1.1],jit:0}).build(),ee=m_({vc:!0}),te=new ma(I.fill,ee,90),L=new ma(I.hull,h_,90),R=[9414336,0xb5532a,3817810,0xd9a441,6976384,5212811].map(e=>new K(e));[te,L].forEach(e=>{e.frustumCulled=!1,e.count=0,e.visible=!1,t.scene.add(e)}),te.setColorAt(0,R[0]);let ne=[],re=new V,z=new M,B=new we,ie=new N;function ae(n,r=!1,i=null){if(n.dead)return;if(n.type===`part`){n.onEmpty?.(n);return}n.dead=!0,m.killed++;let a=e.robots.indexOf(n);a>=0&&e.robots.splice(a,1),n.g.scale.setScalar(1),n.minion&&e.onMinion?.(n),e.addScore(10),e.kills++,r?oe(n,!0,i):e.stutter.hit(`pop`,{obj:n.g,rig:n.rig,robot:n,pose:!0,air:n.type===`drone`,finish:()=>oe(n,!1,i),drop:()=>{y(n),t.scene.remove(n.g)}})}function oe(n,a,o){n.rig.lod?.(0),n.g.updateMatrixWorld(!0);let s=new N(n.g.position.x,n.g.position.y+n.base+.9,n.g.position.z);o?F.copy(o):F.set(s.x-e.player.x,0,s.z-e.player.z),F.lengthSq()<1e-4&&F.set(-Math.sin(e.look.yaw),0,-Math.cos(e.look.yaw)),F.normalize();let c=new N(-F.z,0,F.x).normalize();n.rig.body.position.x=0,(n.type===`drone`?[n.rig.body]:n.rig.parts).forEach((n,r)=>{r<2&&p.length<6&&function(n,r,i,a,o){let s=new cn().setFromObject(n),c=s.getCenter(new N),l=Math.max(.15,s.getSize(u).length()*.4);p.length>=4&&n.userData.hull&&(n.userData.hull.visible=!1);let d=new G;d.position.copy(c),t.scene.add(d),d.attach(n);let f=(a%2?1:-1)*(2.6+Math.random()*2.4),m=1+Math.random()*3.2+o*(1+Math.random());p.push({m:d,rad:l,fade:1,v:new N(r.x*m+i.x*f,2.5+Math.random()*3+Math.max(0,r.y)*o,r.z*m+i.z*f),w:new N(Math.random()*10-5,Math.random()*10-5,Math.random()*10-5),t:0,floor:e.world.support(c.x,c.z,c.y,.3).y})}(n,F,c,r,a?5:0)}),function(t,n,r,i,a){for(let o=0;o<i&&ne.length<90;o++){let i=(o%2?1:-1)*(1+Math.random()*4),s=.5+Math.random()*4+a*Math.random();ne.push({p:t.clone().add(new N((Math.random()-.5)*.7,(Math.random()-.5)*1.2,(Math.random()-.5)*.7)),v:new N(n.x*s+r.x*i,2+Math.random()*5,n.z*s+r.z*i),e:new N(Math.random()*6,Math.random()*6,Math.random()*6),w:new N(Math.random()*14-7,Math.random()*14-7,Math.random()*14-7),s:.5+Math.random()*.9,t:0,c:R[o%R.length],floor:e.world.support(t.x,t.z,t.y,.3).y})}}(s,F,c,a?16:11,a?4:0),t.scene.remove(n.g),r.pop(l.copy(s).setY(s.y+.5),a?0xffcf3f:0xff6b35,a?`RIP!`:`BOOM!`,a?2:1.2,a?.65:.5,a?4:3),r.puff(s,`smoke`,a?5:4,1.1,1.6),l.set(s.x,n.g.position.y+.1,s.z),r.puff(l,`dust`,3,1,.8),r.confetti(s,0xffcf3f,22);let d=l2((Math.hypot(s.x-e.player.x,s.z-e.player.z)-.8)/3.2,.3,1);t.burst(s,0xdde6f5,a?46:30,7*d*(a?1.4:1),.22*d),t.burst(s,0xffb040,a?30:16,5*d,.18*d),t.shake(a?.5:.35,.3),t.flash(a?`#ffcc33`:`#ffffff`,.18,a?.35:.3),i.kill()}function se(t,n,r,i){if(t.type===`part`)return Math.abs(n)<.3&&Math.abs(i)<.3&&r>t.base-.25&&r<h(t,t.chain.length)+.15;if(t.type===`drone`)return Math.abs(n)<.6&&Math.abs(i)<.55&&r>-.2&&r<h(t,t.chain.length)+.8;let a=e.S;return Math.abs(n)<1.2*a&&Math.abs(i)<Math.max(.7*a,t.cz)&&r>.2*a&&r<5.2*a}return{setDetail:b,slotY:h,toWorld:function(e,t,n,r,i){let a=e.sc??1;t*=a,n*=a,r*=a;let o=Math.cos(e.g.rotation.y),s=Math.sin(e.g.rotation.y),c=e.g.position;return i.set(c.x+t*o+r*s,c.y+n,c.z-t*s+r*o)},toLocal:g,addBall:v,clearBalls:y,setChain:function(e,t){y(e),t.forEach((t,n)=>e.chain.push(v(e,t,n))),e.react=null},colorsOf:x,hasColor:S,isStunned:C,aliveColors:w,pickColor:function(e){let n=w(e);return n.length?t.pick(n):t.randInt(0,fg.length-1)},genChain:function(e,n=!1,r=null){let i=t.cfg.game,a=r?2:Math.min(t.randInt(i.colorsMin,Math.max(i.colorsMin,i.colorsMax)),fg.length,e??99),o=r?[...r]:fg.map((e,t)=>t);for(let e=o.length-1;e>0;e--){let n=t.randInt(0,e);[o[e],o[n]]=[o[n],o[e]]}let s=o.slice(0,a),c=e??Math.max(a,t.randInt(i.chainLenMin,Math.max(i.chainLenMin,i.chainLenMax))),l=[];for(let e=0;e<40;e++){l=[];for(let e=0;e<c;e++){let e=s.filter(e=>{let t=0;for(let n=l.length-1;n>=0&&l[n]===e;n--)t++;return t<i.matchCount-1});l.push(t.pick(e.length?e:s))}if(new Set(l).size===a)break}return n&&l.splice(t.randInt(1,l.length),0,-1),l},runOf:T,simulate:function(e,n,r){let i=t.cfg.game,a=e.slice();a.splice(n,0,r);let o={run:null,combo:0,cleared:!1,full:!1,popped:0,bomb:!1},[s,c]=T(a,n);if(c-s+1<i.matchCount)return o.full=a.length>i.maxChain&&i.overflowMode===`reject`,o;for(o.run=[s,c];o.combo++,o.popped+=o.combo===1?c-s+1:0,(a[s-1]===-1||a[c+1]===-1)&&(o.bomb=!0),a.splice(s,c-s+1),i.chainReaction===`on`&&s>0&&s<a.length&&a[s-1]===a[s]&&a[s]>=0;){let[e,t]=T(a,s);if(t-e+1<i.matchCount)break;s=e,c=t}return o.cleared=a.every(e=>e<0),o.left=a,o},popRun:k,killRobot:ae,insertBall:function(e,n,a,o,s){let c=t.cfg.game,l=_(a);l.position.copy(s),l.position.z=Math.max(l.position.z,e.cz-.1),e.g.add(l);let u={c:a,m:l,hl:!1};e.chain.splice(n,0,u),t.punch(l,.6,.25),t.punch(e.g,.05,.12),t.hitstop(.02);let[d,f]=E(e.chain,n);return f-d+1>=c.matchCount?(k(e,d,f,1),`pop`):e.chain.length>c.maxChain?!e.chain.some((t,r)=>r!==n&&r+1!==n&&r+1<e.chain.length&&t.c>=0&&e.chain[r+1].c===t.c)&&!e.chain.filter(e=>e!==u).some((e,t,n)=>t+1<n.length&&e.c>=0&&n[t+1].c===e.c)?(m.unjams++,O(e,+(n===0),1),t.popText(Q(`dropped`),o,`#bbbbbb`,.9,2),i.clank(),`grow`):c.overflowMode===`reject`?(e.chain.splice(n,1),e.g.remove(l),t.burst(o,0x999999,8,3,.1),r.pop(o,0xd8dde3,`CLANK!`,.5,.35,0),t.popText(Q(`full`),o,`#bbbbbb`,.9,2),i.reject(),`reject`):(O(e,0,1),t.popText(Q(`dropped`),o,`#bbbbbb`,.9,2),`grow`):(t.burst(o,fg[a],8,3,.1),t.burst(o,0xffe27a,6,5,.06),r.pop(o,0xd8dde3,`CLANK!`,.5,.35,0),t.shake(.03,.08),i.clank(),`grow`)},testProjectile:function(n){let r=t.cfg.game;for(let t of e.robots){if(t.noHit||Math.abs(n.x-t.g.position.x)>2.2||Math.abs(n.z-t.g.position.z)>2.2)continue;g(t,n,u);let e=u.x,i=u.y,a=u.z,o=-1,s=1e9;for(let n=0;n<t.chain.length;n++){let r=Math.hypot(e,i-h(t,n),a-t.cz);r<s&&(s=r,o=n)}if(o>=0&&s<.28)return{r:t,idx:r.insertMode===`top`?t.chain.length:i>h(t,o)?o+1:o,local:new N(e,i,a)};if(se(t,e,i,a))return{r:t,idx:r.insertMode===`top`?t.chain.length:l2(Math.round((i-t.base)/.3+.5),0,t.chain.length),local:new N(e,l2(i,t.base,h(t,t.chain.length)),t.cz)}}return null},update:function(n){t.cfg.game;for(let t of e.robots.slice()){if(t.dead||!t.react||(t.react.t-=n,t.react.t>0))continue;let{idx:e,combo:r,link:i}=t.react;t.react=null;let a=D(t,e);a&&k(t,a[0],a[1],r,i)}for(let e=0;e<d.length;e++)if(d[e].t-=n,d[e].t<=0){let t=d.splice(e,1)[0];e--,P(t)}for(let e=0;e<f.length;e++)if(f[e].t-=n,f[e].t<=0){let t=f.splice(e,1)[0];e--,j(t)}for(let e=ne.length-1;e>=0;e--){let t=ne[e];t.t+=n,t.t>1.6?ne.splice(e,1):(t.v.y-=12*n,t.p.addScaledVector(t.v,n),t.p.y<t.floor+.1&&(t.p.y=t.floor+.1,t.v.y*=-.35,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.7)),t.e.addScaledVector(t.w,n))}for(let e=p.length-1;e>=0;e--){let r=p[e];r.t+=n,r.v.y-=12*n,r.m.position.addScaledVector(r.v,n);let i=r.floor+Math.max(.2,r.rad*.45);r.m.position.y<i&&(r.m.position.y=i,r.v.y*=-.35,r.v.x*=.7,r.v.z*=.7),r.m.rotation.x+=r.w.x*n,r.m.rotation.y+=r.w.y*n,r.m.rotation.z+=r.w.z*n,r.t>1.1&&(r.fade*=Math.max(.01,1-n*4)),r.t>1.7&&(t.scene.remove(r.m),p.splice(e,1))}},frameDebris:function(e){ne.forEach((t,n)=>{let r=t.s*Math.min(1,(1.6-t.t)*3)*e(t.p,.2,.2);re.compose(t.p,z.setFromEuler(B.set(t.e.x,t.e.y,t.e.z)),ie.setScalar(Math.max(.001,r))),te.setMatrixAt(n,re),L.setMatrixAt(n,re),te.setColorAt(n,t.c)}),te.count=L.count=ne.length,te.visible=L.visible=ne.length>0,te.instanceMatrix.needsUpdate=L.instanceMatrix.needsUpdate=!0,te.instanceColor.needsUpdate=!0;for(let t of p){let n=t.fade*e(t.m.position,t.rad,.2);t.m.visible=n>.02,t.m.scale.setScalar(Math.max(.01,n))}},reset:function(){p.forEach(e=>t.scene.remove(e.m)),p.length=0,d.length=0,f.length=0,ne.length=0,te.count=L.count=0,te.visible=L.visible=!1,Object.assign(m,{zaps:0,maxLink:0,booms:0,killed:0,pops:0,unjams:0,chains:0,lastZap:[]})},stats:m,pending:()=>d.length+f.length,armBomb:A}}(h),v=h.stutter=function(e){let{kit:t,cam:n}=e,r=[],i={total:0,stops:0,short:0,log:[]},a=new N,o=new N,s=new N,c=0,l=0,u=0,d=-9,f=0,p=()=>r.length>0;function m(){for(let e of r)e.obj&&(e.obj.position.sub(e.offset),e.offset.set(0,0,0))}let h=()=>r.length?(Math.floor(l*60+.5)%2?1:-1)*Math.max(0,1-(l-1/60)/u):0;return{hit:function(e,n){let a=t.cfg.game,o=(e===`pop`||e===`part`)&&c-d<a.stopSeriesGap,s=o?a.stopSeries:a[m3[e]];r.length?s>u&&!o&&(i.total+=s-u,u=s,t.hitstop(s-l)):(l=0,u=s,i.total+=s,i.stops++,o&&i.short++,i.log.push(`${e}:${Math.round(s*60)}`),i.log.length>60&&i.log.shift(),t.hitstop(s));let f=n.obj;r.push({...n,offset:new N,scale:f?.scale.clone()}),n.pose&&(f.rotation.order=`YXZ`),n.rig?.setState?.(1)},flush:function(){if(!r.length)return;m();let e=r.splice(0);d=c,e.forEach(e=>{e.keep&&e.pose&&(e.obj.rotation.x=0,e.obj.scale.copy(e.scale)),e.finish?.()})},shake:function(e){if(c+=e,!r.length)return;l+=e,f++;let i=h();a.set(1,0,0).applyQuaternion(n.quaternion).setY(0).normalize(),o.set(0,1,0);for(let e of r){let r=e.obj;if(!r)continue;if(e.pose){let t=Math.min(1,l/.06666666666666667);r.rotation.x=(e.air?-.45:-.3)*t,r.scale.set(e.scale.x*(1+.1*t),e.scale.y*(1-.1*t),e.scale.z*(1+.1*t))}r.getWorldPosition(s);let c=t.cfg.game.stopShake*p3(s.distanceTo(n.position)/8,.6,3);e.offset.copy(a).multiplyScalar(c*i),e.air&&e.offset.addScaledVector(o,c*i*(f%4<2?.8:-.8)),r.position.add(e.offset),e.rig?.setState?.(1)}},unshake:m,reset:function(){m(),r.splice(0).forEach(e=>e.drop?.()),c=0,l=0,u=0,d=-9,Object.assign(i,{total:0,stops:0,short:0}),i.log.length=0},active:p,wave:h,items:r,stats:i}}(h),y=function(e){let{kit:t,world:n,fx:r,hud:i,sfx:a}=e,o={x:0,z:10,y:0,vx:0,vz:0,vy:0,jumps:0,grounded:!0,on:null,ledge:.4,coyote:0,buffer:0,safe:{x:0,y:0,z:10},safeT:0,grabbed:0,impact:0,momentum:!1,pitFalls:0,lastAir:null},s={charges:2,timer:0,t:0,dx:0,dz:-1},c=new N,l={x:0,y:0,z:0,peak:0,t:0};function u(){let n=t.input,r=e.touch,i=+!!n.isDown(`KeyW`)-!!n.isDown(`KeyS`)-r.mz,a=+!!n.isDown(`KeyD`)-!!n.isDown(`KeyA`)+r.mx,o=Math.hypot(i,a);o>1&&(i/=o,a/=o);let s=e.look.yaw;return{f:i,s:a,x:-Math.sin(s)*i+Math.cos(s)*a,z:-Math.cos(s)*i-Math.sin(s)*a}}function d(){let n=t.cfg.game;if(e.hook.active()&&e.hook.cancel(`dash`),e.hook.busy()||s.charges<=0||s.t>0)return!1;let{f:l,s:d}=u();Math.hypot(l,d)<.2&&(l=1,d=0);let f=Math.hypot(l,d);l/=f,d/=f;let p=e.look.yaw;return s.dx=-Math.sin(p)*l+Math.cos(p)*d,s.dz=-Math.cos(p)*l-Math.sin(p)*d,s.charges===n.dashCharges&&(s.timer=0),s.charges--,s.t=n.dashTime,o.momentum=!1,e.dashInv=Math.max(e.dashInv,n.dashInvuln),e.fovKick=Math.max(e.fovKick,14),i.dash(),c.set(o.x,.1+o.y,o.z),o.grounded&&r.puff(c,`dust`,3,.9,.8),t.shake(.05,.12),a.dash(),c.y+=.1,t.burst(c,0x9fd8ff,10,3,.1),!0}function f(){let n=t.cfg.game,r=o.grounded||o.coyote>0;if(!r&&o.jumps>=n.jumpCount)return!1;let i=!r&&o.jumps>0;return o.vy=n.jumpSpeed*(i?.85:1),o.jumps=r?1:o.jumps+1,o.grounded=!1,o.on=null,o.coyote=0,o.buffer=0,i?a.jump2():a.jump(),i&&(c.set(o.x,o.y,o.z),t.burst(c,0xcfe8ff,10,3,.1),e.fovKick=Math.max(e.fovKick,4)),!0}let p=1.6;return{player:o,dash:s,step:function(i){let d=t.cfg.game;if(s.charges>d.dashCharges&&(s.charges=d.dashCharges),s.charges<d.dashCharges&&(s.timer+=i,s.timer>=d.dashRecharge&&(s.charges++,s.timer=0,e.ringPulse=Math.max(e.ringPulse,.5))),e.dashInv>0&&(e.dashInv-=i),o.on&&o.on.kind===`mover`&&(o.x+=o.on.dx,o.y+=o.on.dy,o.z+=o.on.dz),e.hook.busy())return;let m=u();if(s.t>0)o.vx=s.dx*d.dashSpeed,o.vz=s.dz*d.dashSpeed,o.grounded||(o.vy=0),s.t-=i,s.t<=0&&(o.vx=s.dx*d.playerSpeed,o.vz=s.dz*d.playerSpeed),Math.random()<.6&&(c.set(o.x,.3+o.y,o.z),t.burst(c,0x9fd8ff,1,.5,.08));else{let e=Math.hypot(o.vx,o.vz);(o.grounded||e<d.playerSpeed+.5)&&(o.momentum=!1);let t=o.grounded?16:5;o.momentum&&(t=.7);let n=1-Math.exp(-t*i);o.vx+=(m.x*d.playerSpeed-o.vx)*n,o.vz+=(m.z*d.playerSpeed-o.vz)*n,o.grounded||(o.vy-=d.gravity*i)}if(o.grounded&&s.t<=0){let e=Math.hypot(o.vx,o.vz);(p=e>2?p+e*i:1.6)>=2.3&&(p=0,a.step())}let h=o.grounded;o.ledge=d.ledgeGrab,o.impact=0,o.grabbed=0,o.bonk=!1,s.t>0&&!o.grounded&&(o.vy=0),n.moveBody(o,i),function(e){let r=t.cfg.game;if(o.grounded||o.vy>0||o.y>.7||o.y<-.7||!n.overPit(o.x,o.z)||n.support(o.x,o.z,o.y+.3).y>-1/0)return;let i=n.pitExit(o.x,o.z);if(!i||i.d>r.pitMagnet)return;let a=Math.min(i.d,11*e);o.x+=(i.x-o.x)/i.d*a,o.z+=(i.z-o.z)/i.d*a,o.y=Math.max(o.y,.02),o.vy=0,o.momentum=!1,o.vx*=.5,o.vz*=.5,o.magnets=(o.magnets??0)+1}(i);for(let t of e.robots){if(!t.stunned||t.type===`drone`||t.type===`part`)continue;let e=o.x-t.g.position.x,r=o.z-t.g.position.z,i=Math.hypot(e,r);i<1.3&&i>1e-4&&Math.abs(o.y-t.g.position.y)<1.5&&(o.x+=e/i*(1.3-i),o.z+=r/i*(1.3-i),n.pushOutBody(o))}if(!h&&o.grounded&&(function(n){n>4&&(e.landDip=Math.min(1,n/14),t.shake(Math.min(.12,n/110),.14),c.set(o.x,o.y+.05,o.z),r.puff(c,`dust`,4,.7+Math.min(1,n/18),.5),a.land(n))}(o.impact||(o.grabbed?5:0)),l.t>.05&&(o.lastAir={length:+Math.hypot(o.x-l.x,o.z-l.z).toFixed(2),height:+(l.peak-l.y).toFixed(2),time:+l.t.toFixed(2),landY:+o.y.toFixed(2)})),o.grounded){o.jumps=0,o.coyote=d.coyoteTime,l.t=0,l.x=o.x,l.y=o.y,l.z=o.z,l.peak=o.y;let n=o.on;n&&n.kind===`bouncer`&&(o.vy=n.power,o.grounded=!1,o.on=null,o.jumps=1,o.coyote=0,n.squash=1,a.bounce(),t.shake(.08,.16),e.fovKick=Math.max(e.fovKick,8),c.set(o.x,o.y+.1,o.z),t.burst(c,0xff6b35,14,4,.1))}else h&&o.vy<=0&&o.jumps===0&&(o.jumps=0),l.t+=i,l.peak=Math.max(l.peak,o.y),o.coyote-=i,o.coyote<=0&&o.jumps===0&&(o.jumps=1);o.buffer>0&&(o.buffer-=i,o.grounded||o.coyote>0)&&f(),o.grounded&&(!o.on||o.on.kind!==`mover`)?(o.safeT+=i,[[.7,0],[-.7,0],[0,.7],[0,-.7]].every(([e,t])=>n.support(o.x+e,o.z+t,o.y+.05).y>=o.y-.05)&&o.safeT>.15&&(o.safe.x=o.x,o.safe.y=o.y,o.safe.z=o.z)):o.safeT=0,o.y<-.7&&(o.pitFalls++,Object.assign(o,{x:o.safe.x,y:o.safe.y,z:o.safe.z,vx:0,vy:0,vz:0,jumps:0,grounded:!0,on:null,momentum:!1}),s.t=0,e.pitDamage())},reset:function(e){Object.assign(o,{x:e.x,y:e.y,z:e.z,vx:0,vy:0,vz:0,jumps:0,grounded:!0,on:null,coyote:0,buffer:0,safeT:0,momentum:!1,pitFalls:0,lastAir:null}),o.safe={x:e.x,y:e.y,z:e.z},s.t=0,s.charges=t.cfg.game.dashCharges,s.timer=0},teleport:function(e,t,r){let i=n.support(e,t,r??.05);Object.assign(o,{x:e,z:t,y:r??Math.max(0,i.y),vx:0,vy:0,vz:0,grounded:!0,on:i.solid,jumps:0,momentum:!1,buffer:0}),r!==void 0&&Math.abs(i.y-r)>.1&&(o.grounded=!1),s.t=0,o.safe={x:o.x,y:o.y,z:o.z}},dash_:d,doDash:d,doJump:function(){return e.hook.active()?(e.hook.cancel(`jump`),!0):e.hook.busy()?!1:f()?!0:(o.buffer=t.cfg.game.jumpBuffer,!1)},refillDash:function(){s.charges=t.cfg.game.dashCharges,s.timer=0},wishDir:u,clamp:l4}}(h),b=h.player=y.player,x=h.dash=y.dash,S=h.enemies=c4(h),C=h.hook=function(e){let{kit:t,world:n,cam:r,fx:i,hud:a,sfx:o,chain:s}=e,c={phase:`idle`,t:0,target:null,close:!1,speed:0,blocked:0,dir:new N,tip:new N},l={started:0,flights:0,punches:0,released:0,cancelled:0,lost:0,blocked:0,lastDist:0,lastTime:0,lastMaxSpeed:0},u=new N,d=new N,f=new N,p=new N,m=new N,h=0,g=f4(),_=new G;_.add(g),_.visible=!1,r.add(_);let v=new X(1,1,1,6,1,!0),y=(e,n)=>{let r=new ma(v,new yi({color:e,side:+!n,fog:!1}),12);return r.frustumCulled=!1,r.count=0,t.scene.add(r),r},b=y(1314847,0),x=y(0xffd23d,1),S=new G,C=new yi({color:0xd8dde3}),w=new yi({color:1314847,side:1});[0,1,2].forEach(e=>{let t=new J(new xc(.16,.035,5,10,u4*.9),C),n=new J(new xc(.16,.058,5,10,u4*.9),w);t.rotation.y=n.rotation.y=e*u4*2/3,S.add(t,n)}),S.visible=!1,t.scene.add(S);let T=document.createElement(`div`);T.style.cssText=`position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2`,document.body.appendChild(T);let E=document.createElement(`style`);E.textContent=`.mk{position:absolute;transform:translate(-50%,-50%);display:none;flex-direction:column;align-items:center;font:900 12px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}.mk i{width:14px;height:14px;transform:rotate(45deg);border:3px solid #14101f;box-shadow:2px 2px 0 #14101f}.mk b{margin-top:6px;padding:1px 7px;border:3px solid #14101f;border-radius:9px;box-shadow:2px 3px 0 #14101f;display:none}.mk.sel i{width:24px;height:24px;animation:mkp .3s infinite alternate}.mk.sel b{display:block}@keyframes mkp{from{transform:rotate(45deg) scale(1)}to{transform:rotate(45deg) scale(1.3)}}`,document.head.appendChild(E);let D=[],O=e=>e.obj.centre?e.obj.centre(u):e.kind===`hook`?u.set(e.obj.x,e.obj.y-.1,e.obj.z):u.set(e.obj.g.position.x,e.obj.g.position.y+e.obj.base+Math.max(.6,(e.obj.chain.length-1)*.3*.5+.3),e.obj.g.position.z);function k(){let t=[];for(let n of e.robots)n.stunned&&!n.dead&&t.push({kind:n.type===`drone`?`drone`:n.type===`part`?`part`:`robot`,obj:n});for(let n of e.boss?.targets()??[])t.push({kind:`part`,obj:n});for(let e of n.hooks)t.push({kind:`hook`,obj:e});return t}let A=t=>t.set(e.player.x,e.player.y+1.7,e.player.z);function j(n){if(n.kind===`hook`)return!1;let r=n.obj.g.position;return Math.hypot(r.x-e.player.x,r.z-e.player.z)<t.cfg.game.finisherRange&&Math.abs(r.y-e.player.y)<2}function P(){let i=t.cfg.game;A(p);let a=d.set(0,0,-1).applyEuler(r.rotation).clone(),o=e.touch.on?i.hookConeTouch:i.hookCone,s=[],c=null,l=1/0;for(let e of k()){let t=O(e).clone(),r=t.distanceTo(p),u=j(e);if(!u&&r>i.hookRange||e.kind===`hook`&&r<2.2||!n.los(p,t))continue;let d=a.angleTo(t.clone().sub(p)),f={...e,pos:t,dist:r,angle:d,close:u};s.push(f);let m=d<o?d:u&&d<2.2?10+r:1/0;m<l&&(l=m,c=f)}return{list:s,best:c}}let F=()=>c.phase===`throw`||c.phase===`fly`||c.phase===`punch`||c.phase===`impact`,I=()=>(c.phase===`throw`||c.phase===`fly`)&&c.target?.kind===`hook`,ee=e=>F()&&c.target?.obj===e;function te(e){c.phase=e,c.t=0}function L(t,n,r){let i=e.player;Object.assign(i,{vx:t,vy:n,vz:r,grounded:!1,on:null,coyote:0,momentum:!0,jumps:1}),e.dash.charges=Math.max(e.dash.charges,1),te(`recover`),c.cut=!0}function R(t,n,r=14){A(p);let i=n.x-p.x,a=n.z-p.z,o=Math.atan2(-i,-a),s=Math.atan2(n.y-p.y,Math.hypot(i,a)),c=1-Math.exp(-r*t),l=o-e.look.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),e.look.yaw+=l*c,e.look.pitch+=(d4(s,-1.3,1.3)-e.look.pitch)*c}function ne(){let n=t.cfg.game;if(l.lastTime=+h.toFixed(3),e.player.vx=e.player.vy=e.player.vz=0,c.target.kind!==`hook`){te(`punch`),c.fromFly=!0;return}l.released++;let r=c.speed*(c.target.obj.keep??n.hookKeep);L(c.dir.x*r,Math.max(c.dir.y*r,c.target.obj.pop??n.hookPop),c.dir.z*r),e.fovKick=Math.max(e.fovKick,10),o.jump()}let re={hide:[-.55,-.66,-.6,.3,-.2,0,.9],cast:[-.36,-.27,-.75,.16,-.2,.2,.85],wind:[-.56,-.02,-.4,.75,.55,1.45,1.2],hit:[-.14,-.14,-.8,.22,-.98,-.2,1.4]},z=Array(7).fill(0);function B(e,t,n){for(let r=0;r<7;r++)z[r]=re[e][r]+(re[t][r]-re[e][r])*n}let ie=e=>e*e*(3-2*e),ae=new V,oe=new M,se=new N,ce=new N,le=new N,ue=new N,de=new N(0,1,0);return{cineFist:()=>{let e=new G,t=f4();return t.rotation.y=Math.PI,t.scale.setScalar(9),e.add(t),e},start:function(){if(t.state!==`play`||F())return!1;let{best:n}=P();return n?(c.target=n,c.tip.copy(n.pos),c.close=n.close,c.speed=t.cfg.game.hookStart,c.blocked=0,h=0,l.started++,l.lastDist=+n.dist.toFixed(2),l.lastMaxSpeed=0,e.dash.t=0,e.player.vx=e.player.vz=e.player.vy=0,n.close?(te(`punch`),o.wind()):(te(`throw`),o.rope()),!0):!1},cancel:function(e){if(!I())return;l.cancelled++;let n=c.phase===`fly`?c.speed*t.cfg.game.hookKeep:0;L(c.dir.x*n,e===`jump`?t.cfg.game.jumpSpeed*.85:Math.max(0,c.dir.y*n),c.dir.z*n),o.swap()},update:function(r){let d=t.cfg.game;if(c.phase===`idle`)return;c.t+=r;let m=c.target;if(F()&&m.kind!==`hook`&&c.phase!==`impact`){if(m.obj.dead||!m.obj.stunned){{l.lost++;let e=c.phase===`fly`?c.speed*.3:0;L(c.dir.x*e,3,c.dir.z*e),A(p),t.burst(c.tip,0xd8dde3,10,3,.1)}return}c.tip.copy(O(m))}if(c.phase===`throw`)R(r,c.tip,16),c.t>=d.hookThrow&&(te(`fly`),l.flights++,o.taut(),o.fly(),e.fovKick=Math.max(e.fovKick,6));else if(c.phase===`fly`)R(r,c.tip,14),function(r){let i=t.cfg.game,o=e.player;h+=r,c.speed=Math.min(i.hookSpeed,c.speed+i.hookAccel*r),l.lastMaxSpeed=Math.max(l.lastMaxSpeed,+c.speed.toFixed(1)),function(e){let r=c.target,i=(r.kind,c.tip);A(p);let a=i.x-p.x,o=i.z-p.z,s=Math.hypot(a,o)||1;if(r.kind===`hook`)return e.set(i.x,i.y-1.7-.2,i.z);let l=t.cfg.game.punchReach,u=i.x-a/s*l,d=i.z-o/s*l,f=n.support(u,d,i.y-.6,.3).y;return e.set(u,Math.max(i.y-1.7+.15,f,0),d)}(f);let s=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);c.rem=s;let d=c.target.kind===`hook`;if(s<(d?1.1:.3))return ne();c.dir.set((f.x-o.x)/s,(f.y-o.y)/s,(f.z-o.z)/s);let m=Math.min(s,c.speed*r),g=Math.max(1,Math.ceil(m/.2)),_=m/g;o.grounded=!1,o.vy=0;let v=o.ledge;o.ledge=1.6;for(let e=0;e<g;e++)o.x+=c.dir.x*_,o.y+=c.dir.y*_,o.z+=c.dir.z*_,o.grounded=!1,o.vy=0,n.pushOutBody(o),o.y=Math.max(o.y,0);if(o.ledge=v,o.grounded=!1,s-Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z)<m*.3){if(c.blocked++,c.blocked<=10)o.y+=Math.max(.25,m);else{if(l.blocked++,d)L(0,4,0);else if(s<2.2)return ne();else L(0,4,0);return}}else c.blocked=Math.max(0,c.blocked-1);h>1.6&&(l.blocked++,L(0,3,0)),e.fovHold=i.hookFov,a.speed(.6),Math.random()<.7&&(u.set(o.x,o.y+.8,o.z),t.burst(u,0xfff4c2,1,.4,.07))}(r);else if(c.phase===`punch`)R(r,c.tip,26),c.fromFly||(e.player.vy=0),c.t>=d.punchTime&&(c.fromFly=!1,function(){te(`impact`),l.punches++;let n=c.target.obj,r=c.tip;A(p),c.dir.copy(r).sub(p).normalize(),u.copy(p).lerp(r,.72),u.y-=.1,i.pop(u,0xfff4c2,Q(`powWord`),.95,.42,3),t.burst(u,0xfff4c2,26,7,.1),t.burst(u,0xffb040,16,5,.12),t.flash(`#ffffff`,.09,.4),t.shake(.34,.34),e.roll(.13),e.pitchKick(.09),e.fovKick=-9,a.speed(0),o.punch(),n.rig.setState(1),n.blink=1,c.finalStop=!1,n.kind===`core`?e.boss.finale():n.kind===`plate`?e.stutter.hit(`part`,{obj:n.rig.body,keep:!0}):e.stutter.hit(`fist`,{obj:n.g,rig:n.rig,pose:!0,keep:!0,air:n.type===`drone`})}());else if(c.phase===`impact`){if(m.obj.kind===`core`&&!c.finalStop){if(e.cine&&c.t<.5)return;c.finalStop=!0,e.boss.lastStop(m.obj)}else e.stutter.active()||function(){let n=t.cfg.game,r=c.target.obj,i=e.player,a=c.dir;r.dead||(r.chain.forEach(n=>{n.c<0||(n.m.getWorldPosition(u),t.burst(u,e.palette[n.c],9,7,.14))}),r.onRip?r.onRip(a):s.killRobot(r,!0,a),e.addScore(15),e.meter.add(n.meterFinish),e.spawnAmmo(u.copy(c.tip),n.finisherAmmo)),e.refillDash(),e.fovKick=13,e.roll(-.06),o.rip();let l=Math.hypot(a.x,a.z)||1;Object.assign(i,{vx:-a.x/l*2,vz:-a.z/l*2,vy:n.punchBounce,grounded:!1,on:null,jumps:1,momentum:!1,coyote:0}),e.dashInv=Math.max(e.dashInv,n.punchInvuln),te(`recover`),c.cut=!1}()}else c.phase===`recover`&&c.t>=.32&&te(`idle`)},frame:function(n){let i=t.cfg.game,a=function(){let e=t.cfg.game,n=c;if(n.phase===`throw`)B(`hide`,`cast`,ie(d4(n.t/(e.hookThrow*.8),0,1)));else if(n.phase===`fly`)n.target.kind===`hook`?B(`cast`,`cast`,0):B(`cast`,`wind`,ie(d4((e.windupDist-(n.rem??99))/(e.windupDist-1),0,1)));else if(n.phase===`punch`){let t=d4(n.t/e.punchTime,0,1);t<.62?B(n.fromFly?`wind`:`hide`,`wind`,ie(Math.min(1,t/.42))):B(`wind`,`hit`,((t-.62)/.38)**2)}else if(n.phase===`impact`)B(`hit`,`hit`,0);else if(n.phase===`recover`)B(n.cut?`cast`:`hit`,`hide`,ie(d4(n.t/.3,0,1)));else return!1;let r=n.target?.obj;return r&&(r.type===`part`||r.kind===`plate`)&&(z[0]-=.17,z[1]-=.2,z[6]*=.66),!0}();if(_.visible=a&&!e.cine,a){let t=r.aspect<1?.55:1;_.position.set(z[0]*t,z[1],z[2]),_.rotation.set(z[3],z[4],z[5]),_.scale.setScalar(z[6]),c.phase===`impact`&&(_.position.x+=e.stutter.wave()*.008,_.position.z-=Math.min(1,c.t/.13+(e.stutter.active()?.5:0))*.035)}r.updateMatrixWorld(!0);let o=c,s=o.phase===`throw`||o.phase===`fly`,l=o.phase===`recover`&&o.cut&&o.t<.14;if(s||l){_.getWorldPosition(m);let e=o.phase===`throw`?d4(o.t/i.hookThrow,0,1):l?1-o.t/.14:1;f.copy(m).lerp(o.tip,e);let t=o.phase===`throw`?.22*(1-e*.6):l?.3*(1-e):.018+Math.max(0,.12-o.t)*.9;(function(e,t,n,i){let a=u.copy(t).sub(e),o=d.crossVectors(a,de).normalize(),s=(t,r)=>{r.copy(e).addScaledVector(a,t);let s=Math.sin(t*u4)*n;return r.addScaledVector(o,Math.sin(t*17-i*60)*s),r.y+=Math.cos(t*13-i*45)*s,r};for(let e=0;e<12;e++){s(e/12,ce),s((e+1)/12,le),ue.copy(ce).add(le).multiplyScalar(.5);let t=le.sub(ce),n=t.length();oe.setFromUnitVectors(de,t.normalize());let i=r.position.distanceTo(ue),a=d4(i*.0055,.007,.075);ae.compose(ue,oe,se.set(a,n*1.04,a)),x.setMatrixAt(e,ae),ae.compose(ue,oe,se.set(a*1.9,n*1.04,a*1.9)),b.setMatrixAt(e,ae)}x.count=b.count=12,x.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=!0})(m,f,t,n),S.visible=!0,S.position.copy(f),S.lookAt(r.position),S.rotateZ(o.phase===`throw`?n*25:.5),S.scale.setScalar(d4(r.position.distanceTo(f)*.11,.5,1.7))}else x.count=b.count=0,S.visible=!1},markers:function(){let n=0,i=null,a=t.state===`play`&&!F()&&!e.portrait()&&!e.cine?P():{list:[],best:null};for(let t of a.list){if(u.copy(t.pos),u.y+=t.kind===`hook`?0:t.kind===`part`?.6:1.45,u.project(r),u.z>1||Math.abs(u.x)>1.02||Math.abs(u.y)>1.02)continue;let o=D[n];o||(o=D[n]=T.appendChild(document.createElement(`div`)),o.innerHTML=`<i></i><b></b>`);let s=a.best&&t.obj===a.best.obj,c=t.kind===`hook`?`#25d8ff`:t.kind===`drone`?`#ff8a2a`:`#ffcc33`;if(o.className=s?`mk sel`:`mk`,o.style.display=`flex`,o.style.left=`${(u.x+1)/2*innerWidth}px`,o.style.top=`${(1-u.y)/2*innerHeight}px`,o.firstChild.style.background=c,o.lastChild.style.background=c,s){i=t;let n=Q(t.kind===`hook`||!t.close?`promptHook`:`promptPunch`,e.touch.on);o.lastChild.textContent!==n&&(o.lastChild.textContent=n)}n++}for(let e=n;e<D.length;e++)D[e].style.display=`none`;return{sel:a.best,shown:i}},survey:P,busy:F,active:I,holds:ee,reset:function(){te(`idle`),c.target=null,c.fromFly=!1,_.visible=!1,x.count=b.count=0,S.visible=!1,Object.assign(l,{started:0,flights:0,punches:0,released:0,cancelled:0,lost:0,blocked:0,lastDist:0,lastTime:0,lastMaxSpeed:0})},state:c,stats:l}}(h),w=h.zones=function(e){let{kit:t}=e,n=(e,t,n)=>new yi({color:e,transparent:!0,opacity:t,depthWrite:!1,fog:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4-n,polygonOffsetUnits:-4-n}),r=n(0xff1a2a,.24,0),i=n(0xff1a2a,.46,1),a=n(0xff2030,.95,2),o=n(1314847,.8,1),s=new to(1,40).rotateX(-m4/2),c=new _c(.91,1,48).rotateX(-m4/2),l=new _c(1,1.045,48).rotateX(-m4/2),u=new gc(1,1).rotateX(-m4/2),d=[],f={shown:0,hits:0,dodged:0},p=(e,t,n,r)=>{let i=new J(e,t);return i.position.y=r,i.renderOrder=4,n.add(i),i};function m(e,t,n){if(e.shape===`circle`)return Math.hypot(t-e.x,n-e.z)<e.r;let r=t-e.x,i=n-e.z,a=Math.cos(e.angle),o=Math.sin(e.angle),s=r*a-i*o,c=r*o+i*a;return Math.abs(s)<e.w/2&&c>0&&c<e.len}return{add:function(e){let n=new G;n.position.set(e.x,0,e.z);let m={...e,t:0,time:e.time??t.cfg.game.zoneTime,g:n,delay:e.delay??0};if(e.shape===`circle`)p(s,r,n,.05).scale.setScalar(e.r),m.grow=p(s,i,n,.06),p(c,a,n,.07).scale.setScalar(e.r),p(l,o,n,.07).scale.setScalar(e.r);else{n.rotation.y=e.angle;let t=p(u,r,n,.05);t.scale.set(e.w,1,e.len),t.position.z=e.len/2,m.grow=p(u,i,n,.06),[-1,1].forEach(t=>{let r=p(u,a,n,.07);r.scale.set(.24,1,e.len),r.position.set(t*(e.w/2-.12),.07,e.len/2);let i=p(u,o,n,.07);i.scale.set(.1,1,e.len),i.position.set(t*(e.w/2+.05),.07,e.len/2)})}return n.visible=m.delay<=0,t.add(n),d.push(m),f.shown++,m},update:function(n){for(let r=d.length-1;r>=0;r--){let i=d[r];if(i.delay>0){i.delay-=n,i.g.visible=i.delay<=0;continue}i.t+=n;let a=Math.min(1,i.t/i.time);if(i.shape===`circle`?i.grow.scale.setScalar(Math.max(.01,i.r*a)):(i.grow.scale.set(i.w,1,Math.max(.01,i.len*a)),i.grow.position.z=i.len*a/2),i.onTick?.(a,i),i.t>=i.time){let n=m(i,e.player.x,e.player.z)&&e.player.y<.7&&e.hurt(i.g.position);n?f.hits++:f.dodged++,i.onHit?.(i,!!n),t.scene.remove(i.g),d.splice(r,1)}}a.opacity=.7+.3*Math.abs(Math.sin(performance.now()/90))},reset:function(){d.forEach(e=>{e.onCancel?.(),t.scene.remove(e.g)}),d.length=0,Object.assign(f,{shown:0,hits:0,dodged:0})},inside:m,threat:()=>d.find(t=>t.delay<=0&&m(t,e.player.x,e.player.z)&&e.player.y<.7)??null,list:d,stats:f}}(h),T=h.boss=function(e){let{kit:t,world:n,fx:r,sfx:i,chain:a}=e,o=new N,s=new N,c=new X(.19,.19,1,12,1,!0),l=new xc(.19,.04,5,12).rotateX(E4/2),u=m_({color:2763316}),d=new yc(.12,8,6),f=new yc(.155,8,6),p=new yi({color:0xfff04a,fog:!1}),m=new yi({color:0xff3a2a,fog:!1}),h=new yi({color:3814464,fog:!1}),g=new yi({color:1314847,side:1,fog:!1}),_=E_(),v=e=>{let t=new f1;return e(t),p1(t.build(),_)},y=v(e=>{[[0,0,0,1.5],[.7,.3,.3,.9],[-.6,.4,-.2,1]].forEach(([t,n,r,i],a)=>e.add(new io(i*.7),[0xa8452e,5212811,8224904][a],{p:[t,n,r],rust:.8,seed:a,jit:.2}))}),b=v(e=>{e.add(new Y(2.2,.6,1.1),0xd9a441,{p:[0,0,0],rust:.6}),e.add(new Y(1.1,.5,1),0xa8452e,{p:[-.15,.55,0],rust:.6}),[-.7,.7].forEach(t=>[-.58,.58].forEach(n=>e.add(new X(.28,.28,.2,9).rotateX(E4/2),2763316,{p:[t,-.3,n]})))}),x=v(e=>{e.add(new yc(.45,10,8),2829634,{}),e.add(new xc(.46,.07,5,14),0xff6b35,{})}),S=null,C=null,w=0,T=-14.5,E={active:!1,mini:!1,rank:1,spent:0,stage:1,t:0,dead:!1,dying:0,next:0,attackT:0,attackI:0,minionT:0,shotT:0,mortarT:0,palette:[0,1,3],armAim:0,armSlam:0},D={attacks:{},shots:0,mortars:0,ripped:0,cannonsDown:0,minions:0},O=[],k=[],A=[],j=[],M=900,P={cannon:[3,4],lock:[3,3],core:[4,5]},F=e=>{let n=Math.max(1,Math.round(t.cfg.game.bossCharges));return E.mini?Math.min(3,1+Math.floor((E.rank-1)/2)):e===`lock`?Math.max(1,n-1):n};function I(e){let n=[],r=E.palette;E.mini||(r=E.pair);for(let i=0;i<e;i++){let e=r.filter(e=>!(i>=2&&n[i-1]===e&&n[i-2]===e));n.push(t.pick(e))}return new Set(n).size<2&&(n[e-1]=r.find(e=>e!==n[0])),n}function ee(n,r,o,m,h){let _=new G;_.scale.setScalar(o),r.getWorldPosition(_.position);let v=new G,y=new G,b=new dt,x=new J(c,__);x.renderOrder=2;let S=new J(l,u);y.add(x,S);let C={body:v,cap:y,head:b,parts:[],sparkT:0,capZ:0,len:0,variant:n,setLen(e,t,n){let r=Math.max(.5,e);C.len=n||!C.len?r:C.len+(r-C.len)*.3,x.scale.set(1,C.len*t+.06,1),x.position.y=(C.len-1)*t/2,S.position.y=-t*.5-.02,b.position.y=C.len*t},setState(){},animate(){}};_.add(v,y,b);let w=F(n),T={id:M++,type:`part`,kind:n,g:_,rig:C,base:0,cz:0,sc:o,chain:[],speed:0,kv:{x:0,z:0},stun:0,phase:0,stunned:!1,wasStunned:!1,blink:-1,pvIdx:-1,spawnT:1,mode:`part`,ready:!1,anchor:r,onGone:m,onBreak:h,charges:w,max:w,full:(e=>P[e][+!!E.mini])(n),reloadT:0,lamps:[],noHit:!1},D=new G;D.position.set(0,-.285,.6);for(let e=0;e<w;e++){let t=new J(d,p);t.position.x=(e-(w-1)/2)*.34,t.add(new J(f,g)),D.add(t),T.lamps.push(t)}return _.add(D),T.onEmpty=()=>function(n){if(n.dead||n.reloadT>0||n.charges<=0||n.kind===`core`&&n.charges===1)return;n.charges--,E.spent++,te(n),n.react=null,n.lamps[n.charges].getWorldPosition(s),t.burst(s,0xfff04a,14,5,.14),n.noHit=!0;let r=n.charges<=0;r||(n.reloadT=.55),e.stutter.hit(`part`,{obj:n.holder??n.g,keep:!0,finish:()=>{n.dead||(r?n.onGone(n):(n.centre(s),ne(s,E.mini?.5:.65),n.onBreak?.(n),i.break(),t.popText(Q(`chargeLeft`,n.charges),n.centre(s).setY(s.y+1.1),n.charges===1?`#ff5a3a`:`#ffd23d`,1.1,4)))}}),r||(e.addScore(8),e.meter.add(10))}(T),T.onDrop=null,I(T.full).forEach((e,t)=>T.chain.push(a.addBall(T,e,t))),T.centre=e=>e.set(T.g.position.x,T.g.position.y+(Math.max(1,T.chain.length)-1)*.3*o*.5,T.g.position.z+.1),t.add(_),e.robots.push(T),O.push(T),te(T),C.setLen(T.full,.3,!0),T}function te(e){e.lamps.forEach((t,n)=>{t.material=n<e.charges?e.charges===1&&e.max>1?m:p:h})}function L(e,n,r){e.getWorldPosition(s);for(let e=0;e<r;e++){let e=y.clone();e.scale.setScalar(.22+Math.random()*.2),e.position.set(s.x+(Math.random()-.5)*1.6,s.y+1.5+Math.random()*2,s.z+.6),t.add(e),A.push({m:e,v:new N(n*(1+Math.random()*4),3+Math.random()*4,1+Math.random()*4),w:new N(Math.random()*8-4,Math.random()*8-4,Math.random()*8-4),t:0})}}function R(n){n.dead=!0;let r=e.robots.indexOf(n);r>=0&&e.robots.splice(r,1),a.clearBalls(n),t.scene.remove(n.g),O=O.filter(e=>e!==n)}function ne(e,n=1){r.pop(e,0xff9a3a,Q(`boomWord`),1.6*n,.55,3),r.puff(e,`smoke`,Math.round(5*n),2*n,1.4),r.confetti(e,0xff9a3a,Math.round(26*n)),t.burst(e,0xffd23d,Math.round(30*n),9*n,.3),t.burst(e,0xff4a1a,Math.round(22*n),6*n,.35),t.shake(.35*n,.35),t.flash(`#ff9a3a`,.14,.25*n),i.boom()}function re(e,n,r){t.scene.attach(e),A.push({m:e,v:n,w:r,t:0})}function z(e,t){let n=++e.hits;e.m.shake.rotation.z=e.m.side*-.035*n,e.m.shake.position.y=-.09*n,e.m.shake.position.z=.05*n,L(t.anchor,e.m.side,2)}function B(){if(E.dead)return;E.dead=!0,E.dying=3.2;let n=O.find(e=>e.kind===`core`);n&&R(n),E.mini?O.slice().forEach(R):e.robots.slice().forEach(e=>a.killRobot(e)),e.zones.reset(),e.enemies.shots.forEach(e=>t.scene.remove(e.m)),e.enemies.shots.length=0,S.core.getWorldPosition(o),o.z+=1,ne(o,2),e.cine||r.pop(o,0xffcf3f,`K.O.!`,4,1.6,6),i.break(),t.flash(`#ffffff`,e.cine?.18:.5,e.cine?.5:.7),e.flow.slowMo(.3,E.mini?3:2),e.addScore(200)}function ie(n){if(E.stage=n,E.pair=E.palette.filter((e,t)=>t!==(n-1)%E.palette.length),E.mini||(e.flow.stage=n),E.attackT=2.6,E.attackI=0,E.minionT=n===1?6:2.5,E.shotT=3,E.mortarT=8,E.rest=0,E.next=0,n===1)S.cannons.forEach(n=>{n.alive=!0,n.damage=0,n.part=ee(`cannon`,n.col,2.2,r=>function(n,r){R(r),n.alive=!1,D.cannonsDown++,n.g.getWorldPosition(o),o.y+=4.6,ne(o,1.2),e.addScore(25),e.meter.add(24),t.popText(Q(`cannonDown`),o,`#ffd23d`,1.4,4),n.glow.visible=!1,re(n.g,new N(n.side*1.5,4,3.5),new N(1.6,0,-n.side*1.2)),S.cannons.every(e=>!e.alive)&&(E.next=E.mini?1.6:1)}(n,r),e=>function(e,t){let n=t.max-t.charges;e.g.rotation.z=-e.side*.07*n,e.g.rotation.x=.05*n,e.g.position.y=-.22*n,e.damage=n,L(e.col,e.side,3)}(n,e)),n.part.holder=n.g});else if(n===2)S.cannons.forEach(e=>{e.alive=!1,e.g.visible=!1}),k=S.plates.map(n=>{let a={m:n,locks:n.cols.length,hits:0,open:0,gone:!1,target:null};return n.cols.forEach(s=>{ee(`lock`,s,2,n=>function(n,a){R(a),n.locks--,a.anchor.getWorldPosition(o),ne(o,.6),z(n,a),e.addScore(10),e.meter.add(14),n.locks>0||(n.open=.001,i.stun(),n.m.centre.getWorldPosition(o),t.popText(Q(`plateLoose`),o,`#ffcc33`,1.6,4),n.target=function(e){let n={id:M++,type:`part`,kind:`plate`,g:new G,base:0,chain:[],dead:!1,stunned:!0,blink:1,rig:{body:e.m.shake,parts:[],setState(){}},centre:t=>e.m.centre.getWorldPosition(t),onRip:a=>{n.dead=!0,e.target=null,e.gone=!0,D.ripped++,e.m.centre.getWorldPosition(o),ne(o,1),t.popText(Q(`plateRipped`),o,`#ffcc33`,1.3,4),i.break(),r.pop(o,0xffcf3f,Q(`powWord`),1.8,.6,4),e.m.shake.position.set(0,0,0),e.m.shake.rotation.set(0,0,0),re(e.m.g,new N(e.m.side*5-a.x*2,6,5),new N(3,e.m.side*2,e.m.side*2)),k.every(e=>e.gone)&&(E.next=E.mini?1.6:1)}};return n}(n))}(a,n),e=>z(a,e)).holder=n.shake}),a});else{S.cannons.forEach(e=>{e.alive=!1,e.g.visible=!1}),S.plates.forEach(e=>{e.g.parent===S.root&&(e.g.visible=!1)}),k.forEach(e=>{e.gone=!0});let e=ee(`core`,S.coreCol,1.65,()=>{},()=>{L(S.coreCol,Math.random()<.5?-1:1,5),t.flash(`#ff6a1a`,.16,.3)});e.onRip=()=>B()}if(n>1&&!E.mini){for(;e.heal(););e.rainbow.bossCrate(),S.core.getWorldPosition(o),o.y+=3.5,o.z+=1.5,r.pop(o,0xff6b35,Q(`stageWord`,n),3,1.1,5)}E.mini||(t.message(Q(`bossStage`,n)),e.flow.messageFor(1.6)),i.warn()}function ae(){if(O.slice().forEach(R),k=[],j.forEach(e=>t.scene.remove(e)),j=[],A.forEach(e=>t.scene.remove(e.m)),A=[],S&&=(t.scene.remove(S.root),S.root.traverse(e=>{e.isMesh&&e.geometry.dispose()}),null),C){let e=n.solids.indexOf(C);e>=0&&n.solids.splice(e,1),C=null}E.active=!1,E.dead=!1}function oe(e,n,r,i,a=1){let o=e.clone();return o.scale.setScalar(a),o.position.set(n,16,r),o.rotation.set(Math.random(),Math.random()*6,Math.random()),t.add(o),j.push(o),o}function se(e,n,a,s){t.scene.remove(e),j=j.filter(t=>t!==e),o.set(n,.3,a),r.puff(o,`dust`,4,s*.55,.8),t.burst(o,0xffb040,16,6,.2),t.burst(o,0xdde6f5,10,5,.16),t.shake(.2,.22),i.slam()}function ce(a){if(!E.active||E.dead)return!1;let s=t.cfg.game,c=e.player,l=E.mini?-Math.min(.8,Math.max(0,.2*(E.rank-2))):0;D.attacks[a]=(D.attacks[a]??0)+1,i.warn();let u=(n,r,i,a,o={})=>{let c=null;e.zones.add({shape:`circle`,x:r,z:i,r:a,time:s.zoneTime+l,...o,onTick:e=>{e>.55&&(c||=oe(n,r,i,0,n===b?1:a*.55),c.position.y=Math.max(.6,16*(1-((e-.55)/.45)**2)))},onHit:()=>{c&&se(c,r,i,a)},onCancel:()=>{c&&(t.scene.remove(c),j=j.filter(e=>e!==c))}})},d=n.A-2;if(a===`magnet`)E.armAim=Math.atan2(c.x-w,c.z-(T-1.3)),E.armSlam=s.zoneTime+l,u(y,e3(c.x,-d,d),e3(c.z,-d,d),s.zoneRadius);else if(a===`strip`){let a=T+2.6,u=Math.atan2(c.x-w,c.z-a);E.armAim=u,E.armSlam=s.zoneTime+.1+l,e.zones.add({shape:`rect`,x:w,z:a,angle:u,w:3.6,len:36,time:s.zoneTime+.1+l,onHit:()=>{for(let e=3;e<32&&(o.set(w+Math.sin(u)*e,.3,a+Math.cos(u)*e),!(Math.abs(o.x)>n.A||Math.abs(o.z)>n.A));e+=4)r.puff(o,`dust`,2,1.3,1.1),t.burst(o,0xffb040,8,6,.2);t.shake(.35,.3),i.slam()}})}else if(a===`cars`){let e=t.randRange(0,E4*2);u(b,e3(c.x,-d,d),e3(c.z,-d,d),2.2,{time:s.zoneTime+.1+l});for(let t=0;t<4;t++){let n=e+t*E4/2;u(b,e3(c.x+Math.sin(n)*5,-d,d),e3(c.z+Math.cos(n)*5,-d,d),2.2,{delay:.12*(t+1),time:s.zoneTime+.1+l})}}else if(a===`mortar`){let n=e3(c.x+c.vx*.35,-d,d),a=e3(c.z+c.vz*.35,-d,d),o=S.cannons[1].muzzle.getWorldPosition(new N),u=x.clone();t.add(u),j.push(u),D.mortars++,e.zones.add({shape:`circle`,x:n,z:a,r:2.4,time:s.zoneTime+.35+l,onTick:e=>{u.position.set(o.x+(n-o.x)*e,o.y*(1-e)+.4+Math.sin(e*E4)*6,o.z+(a-o.z)*e)},onHit:()=>{se(u,n,a,2.4)},onCancel:()=>{t.scene.remove(u)}}),r.puff(o,`smoke`,3,1.2,.8),i.throw()}return!0}let le=()=>E.mini?Math.max(1.1,2.4-.4*E.rank):1,ue=()=>E.active&&!E.dead?k.filter(e=>e.target).map(e=>e.target):[],de=e=>e.charges>0?(e.charges-1+(e.reloadT>0?1:a.colorsOf(e).length/e.full))/e.max:0;return e.onMinion=function(n){e.dash.charges=Math.min(t.cfg.game.dashCharges,e.dash.charges+1),o.set(n.g.position.x,n.g.position.y+1.4,n.g.position.z),e.spawnAmmo(o,2)},{build:function(r=1,i={}){ae(),w=i.x??0,T=i.z??-14.5,E.mini=!!i.mini,E.rank=i.rank??1,E.spent=0,S=function(e){let t=new G,n=E_(),r=new yi({color:0xffd23d,fog:!1}),i=new yi({color:0xff7a1a,fog:!1}),a=new yi({color:0xfff4c2,fog:!1,transparent:!0,opacity:.9});e.add(t),C4(t,e=>{w4(e,8.8,1.7,3.6,_4,0,1.25,-.1),[-1,1].forEach(t=>{[-1.25,.95].forEach((n,r)=>{e.add(new xc(.72,.42,8,16).rotateY(h4/2),2763316,{p:[t*4.5,1.12,n],jit:.2,seed:r}),T4(e,.42,.42,.3,y4,t*4.72,1.12,n,{r:[0,0,h4/2]})}),w4(e,.9,.3,3.9,g4,t*4.4,2.45,-.1),T4(e,.34,.38,6.4,v4,t*3.7,5.2,-1.75,{rust:.7}),T4(e,.5,.42,.5,_4,t*3.7,8.6,-1.75)}),w4(e,8.2,2.6,2.3,6261330,0,4.6,-1.05,{rust:.6});for(let t=-3;t<=3;t++)w4(e,.22,2.7,.16,4876864,t*1.1,4.6,.16,{hull:!1});w4(e,8.4,.34,2.5,y4,0,6,-1.05,{fn:S4(y4,b4,1.3),rust:.1}),w4(e,7.6,1.2,1.7,6261330,0,6.6,-1.25,{rust:.8}),w4(e,8.6,.7,3.5,g4,0,3.05,-.1,{rust:.5}),w4(e,7.2,3,.25,b4,0,2,1.78,{rust:0}),[-1,1].forEach(t=>w4(e,1,3,.6,g4,t*3.95,2,1.7)),w4(e,9,.45,.6,y4,0,.32,1.85,{fn:S4(y4,b4,1.1),rust:.1});for(let t=-4;t<=4;t++)e.add(new no(.22,.5,4),v4,{p:[t*.98,.7,2],r:[0,h4/4,0],hull:!1})},n);let o=new G;o.position.set(0,3.4,.45),t.add(o),C4(o,e=>{T4(e,1,1.25,.55,_4,0,.25,0,{},12),w4(e,4.6,2.5,2.3,g4,0,1.75,0,{rust:.45}),w4(e,4.9,.36,2.6,y4,0,3.16,0,{fn:S4(y4,b4,1.4),rust:.1}),w4(e,3.9,1.15,.12,b4,0,2.15,1.17,{rust:0}),[-1,1].forEach(t=>{w4(e,1.85,.34,.35,_4,t*1.05,2.82,1.25,{r:[0,0,t*.24]}),w4(e,.5,1.6,1.2,v4,t*2.55,1.6,0),T4(e,.42,.42,.25,y4,t*2.85,1.6,0,{r:[0,0,h4/2]})}),w4(e,3.6,.8,.25,_4,0,.95,1.18);for(let t=-3;t<=3;t++)e.add(new no(.2,.42,4),0xf3e9c8,{p:[t*.5,t%2?.78:1.12,1.34],r:[t%2?0:h4,h4/4,0],hull:!1,jit:0});T4(e,.34,.4,.3,_4,0,3.45,0)},n);let s=[-1,1].map(e=>{let t=new J(new Y(1.15,.5,.12),r);return t.position.set(e*.95,2.18,1.26),t.rotation.z=e*.2,o.add(t),t}),c=new J(new Y(.8,.36,.36),a);c.position.set(0,3.75,0),o.add(c),C4(t,e=>{[-1,1].forEach(t=>{[-.45,.45].forEach(n=>[-.45,.45].forEach(r=>w4(e,.2,7.6,.2,y4,t*2.9+n,7.2,-1.55+r,{rust:.5})));for(let n=4.6;n<10.5;n+=1.5)w4(e,1.1,.14,.14,y4,t*2.9,n,-1.1,{hull:!1}),w4(e,1.65,.1,.1,_4,t*2.9,n+.75,-1.08,{r:[0,0,.93*t],hull:!1})}),w4(e,7.4,.7,1.2,y4,0,11.2,-1.55,{fn:S4(y4,b4,.9),rust:.15}),w4(e,1.6,1.3,1.5,x4,0,12.1,-1.6)},n);let l=new G;l.position.set(0,11.4,-1.3),t.add(l),C4(l,e=>{w4(e,.55,.55,8.4,y4,0,0,4,{fn:(e,t,n)=>Math.floor(n*.9)%2?y4:b4,rust:.1}),w4(e,.3,.3,5.5,_4,0,.9,2.4,{r:[.2,0,0]}),T4(e,.42,.42,.7,_4,0,0,8.3,{r:[0,0,h4/2]})},n);let u=new G;l.add(u),u.position.set(0,-.2,8.3),C4(u,e=>{T4(e,.05,.05,2.6,b4,0,-1.3,0,{hull:!1},5),T4(e,1.25,1.45,.65,x4,0,-2.8,0,{},14),T4(e,1.48,1.48,.16,v4,0,-3.14,0,{},14),T4(e,.5,.7,.4,y4,0,-2.35,0)},n);let d=[-1,1].map(e=>{let r=new G;r.position.set(e*6.8,0,2.4),t.add(r),C4(r,t=>{w4(t,2.9,.55,.7,g4,-e*1.25,4.15,-.9,{r:[0,e*.5,e*.12]}),w4(t,.34,4,.34,_4,0,2.4,-.55),w4(t,1.7,.4,1.4,_4,0,.4,-.2),T4(t,1.05,1.05,1.5,e<0?4157324:x4,0,4.85,-.6,{r:[h4/2,0,0]},12),T4(t,.52,.66,2.4,v4,0,4.85,1,{r:[h4/2,0,0],rust:.5},12),t.add(new xc(.6,.17,7,16),y4,{p:[0,4.85,2.2]}),t.add(new to(.45,14),b4,{p:[0,4.85,2.21],hull:!1,jit:0}),w4(t,.5,.5,.9,y4,0,5.95,-.6)},n);let i=new J(new yc(.42,10,8),a);i.position.set(0,4.85,2.35),i.visible=!1,r.add(i);let o=new dt;o.position.set(0,4.85,2.6),r.add(o);let s=new dt;return s.position.set(0,1.25,.3),r.add(s),{g:r,glow:i,muzzle:o,col:s,side:e}}),f=[-1,1].map(e=>{let r=new G;r.position.set(e*3.45,0,2.3),t.add(r);let i=new G;r.add(i),C4(i,t=>{w4(t,3.25,3.3,.34,v4,-e*1.7,2.15,0,{rust:.55}),w4(t,3.3,.36,.42,y4,-e*1.7,3.66,0,{fn:S4(y4,b4,2),rust:.1}),w4(t,3.3,.36,.42,y4,-e*1.7,.66,0,{fn:S4(y4,b4,2),rust:.1}),w4(t,.3,3,.44,_4,-e*1.7,2.15,.02),[-1.4,1.4].forEach(n=>[1.1,2.15,3.2].forEach(r=>t.add(new yc(.12,6,5),_4,{p:[-e*1.7+n,r,.2],hull:!1}))),[-.95,.95].forEach(n=>w4(t,.9,.34,.3,x4,-e*1.7+n,.95,.24))},n);let a=new dt;return a.position.set(-e*1.7,2.2,.5),r.add(a),{g:r,shake:i,centre:a,cols:[-.95,.95].map(t=>{let n=new dt;return n.position.set(-e*1.7+t,1.45,.62),r.add(n),n}),side:e}}),p=new G;p.position.set(0,2.2,1.98),t.add(p),C4(p,e=>{e.add(new xc(1.35,.28,8,22),_4,{}),e.add(new xc(1.75,.12,6,24),x4,{hull:!1});for(let t=0;t<8;t++)w4(e,.3,.75,.2,y4,Math.cos(t/8*h4*2)*1.75,Math.sin(t/8*h4*2)*1.55,.05,{r:[0,0,t/8*h4*2+h4/2],hull:!1})},n);let m=new J(new pc(.95,1),i);m.scale.z=.35,p.add(m);let h=new dt;h.position.set(0,-1.5,.6),p.add(h);let g=new G,_=m_({color:b4}),v=[[-2.6,6.6,-.35,.7],[1.9,5.1,.28,-.5],[-1.2,4,.28,.9],[3.4,3.1,1.7,-.8],[.4,6.9,-.35,.3]];return[2,3].forEach(e=>{let t=[];v.forEach(([n,r,i,a],o)=>{(o<2?2:3)===e&&[[0,0,a],[.35,-.25,a+1.2],[-.3,.3,a-.9]].forEach(([e,a,o])=>t.push(new Y(1,.09,.06).rotateZ(o).translate(n+e,r+a,i)))});let n=new J(o_(t),_);n.userData.stage=e,g.add(n)}),t.add(g),{root:t,turret:o,eyes:s,beacon:c,arm:l,magnet:u,cannons:d,plates:f,core:p,heart:m,coreCol:h,cracks:g,mats:{eye:r,core:i,glow:a,body:n,crack:_}}}(t.scene),S.root.position.set(w,0,T),S.root.scale.setScalar(1.16),S.root.updateMatrixWorld(!0),E.mini&&(C={kind:`boss`,id:400,x:w,z:T,w:10.4,d:4.6,y:0,h:3.9,x0:w-5.2,x1:w+5.2,z0:T-2.3,z1:T+2.3,bot:0,top:3.9},n.solids.push(C),n.pushOutBody(e.player)),Object.assign(E,{active:!0,dead:!1,dying:0,t:0,armAim:0,armSlam:0}),Object.assign(D,{attacks:{},shots:0,mortars:0,ripped:0,cannonsDown:0,minions:0});let a=[0,1,2,3,4];for(let e=4;e>0;e--){let n=t.randInt(0,e);[a[e],a[n]]=[a[n],a[e]]}E.palette=a.slice(0,3),ie(r)},clear:ae,update:function(n){if(!E.active)return;E.t+=n;let c=t.cfg.game;if(E.dead){if(E.dying>0){let t=E.dying;if(E.dying-=n,t>1.7&&E.dying<=1.7&&(o.set(w,e.cine?10.5:6.5,T+4),r.pop(o,0xffcf3f,`K.O.!`,e.cine?3.6:5,1.6,6),ne(o,e.cine?.8:1.6)),!E.mini&&E.dying<3.05&&E.dying>1.6){let t=e.player,r=1-Math.exp(-7*n);t.x+=(w-t.x)*r,t.z+=(3-t.z)*r,t.vx=t.vz=0,e.look.yaw+=(Math.atan2(t.x-w,t.z-T)-e.look.yaw)*r,e.look.pitch+=(.2-e.look.pitch)*r}if(Math.random()<n*(e.cine?5:14)){let t=e.cine?(Math.random()<.5?-1:1)*(2.5+Math.random()*2.5):(Math.random()-.5)*8;o.set(w+t,1+Math.random()*7,T+2.2),ne(o,e.cine?.45:.7)}}return}(function(){for(let t of O)t.anchor.getWorldPosition(t.g.position),t.g.rotation.y=e3(Math.atan2(e.player.x-t.g.position.x,e.player.z-t.g.position.z),-.8,.8)})(),O.forEach(e=>function(e,n){e.reloadT<=0||(e.reloadT-=n,e.reloadT>0||(e.noHit=!1,a.clearBalls(e),I(e.full).forEach((t,n)=>{let r=a.addBall(e,t,n);r.m.position.y+=1.2+n*.25,e.chain.push(r)}),t.punch(e.g,.08,.18),i.clank()))}(e,n));let l=O.find(e=>e.kind===`core`);if(l&&function(e){let n=a.colorsOf(e),r=e.charges===1&&e.reloadT<=0&&n.every(e=>e===n[0]);r&&!e.ready&&(t.popText(Q(`coreOpen`),e.centre(o),`#ff6b35`,1.8,4),t.flash(`#ffcc33`,.2,.3)),e.ready=r}(l),E.next>0){E.next-=n,E.next<=0&&(E.mini?B():ie(E.stage+1));return}if(e.frozen||E.mini&&Math.hypot(e.player.x-w,e.player.z-T)>32)return;E.rest=e.zones.list.length>0||e.enemies.shots.some(e=>e.boss)?0:E.rest+n;let u=[];if(E.attackT-=n,l&&l.ready||u.push({t:E.attackT,run:()=>{let e=E.stage===1?[`magnet`]:E.stage===2?[`strip`,`magnet`]:[`cars`,`strip`,`magnet`];ce(e[E.attackI++%e.length]),E.attackT=c.bossAttackEvery*[1.1,1,.95][E.stage-1]*(E.mini?.6*le():1)}}),E.stage===1){let[t,r]=S.cannons;if(t.alive){E.shotT-=n;let r=E.rest>=.3?Math.max(E.shotT,1-E.rest):9;t.glow.visible=r<.7,t.glow.scale.setScalar(Math.max(.2,1.4-r*1.4)),u.push({t:E.shotT,run:()=>{let n=a.colorsOf(t.part);(function(t,n){let r=e.player,i=Math.hypot(r.x-t.x,r.z-t.z),a=e3(i/13,.9,1.8),o=new N((r.x+r.vx*a*.3-t.x)/a,(r.y+1.1-t.y)/a+6*a,(r.z+r.vz*a*.3-t.z)/a);e.enemies.spawnShot(t,o,n).boss=!0,D.shots++})(t.muzzle.getWorldPosition(s),n.length?n[n.length-1]:E.palette[0]),E.shotT=c.bossShotEvery*le()}})}else t.glow.visible=!1;if(r.alive&&!(E.mini&&E.rank<2)){E.mortarT-=n;let e=E.rest>=.3?Math.max(E.mortarT,1-E.rest):9;r.glow.visible=e<.7,r.glow.scale.setScalar(Math.max(.2,1.4-e*1.4)),u.push({t:E.mortarT,run:()=>{ce(`mortar`),E.mortarT=c.bossMortarEvery*le()}})}else r.glow.visible=!1}if(E.rest>=1){let e=u.filter(e=>e.t<=0).sort((e,t)=>e.t-t.t)[0];e&&(e.run(),E.rest=0)}E.minionT-=n,!E.mini&&E.minionT<=0&&(e.robots.filter(e=>e.minion).length<(E.stage===2?1:2)&&function(){let n=[[-17,-6],[17,-6],[-17,12],[17,12]].filter(([t,n])=>Math.hypot(t-e.player.x,n-e.player.z)>9),[r,i]=n.length?t.pick(n):[-17,-6],a=t.chance(.3),o=(E.mini?E.palette:E.pair)[0],s=a?[o,o]:I(3),c=e.enemies.make(`walker`,{x:r,z:i},s,{});c.speed=t.cfg.game.robotSpeed*1.15,c.minion=!0,D.minions++}(),E.minionT=c.minionEvery*(E.stage===3?.8:1))},frame:function(n){if(!S)return;let i=E.t,a=E.dead?4:E.stage,s=+!E.dead;S.turret.rotation.y+=(s*e3(Math.atan2(e.player.x-w,e.player.z-T),-.45,.45)-S.turret.rotation.y)*(1-Math.exp(-3*n)),S.turret.position.y=3.4+Math.sin(i*2.2)*.12*s,S.turret.rotation.z=(a>=3?.09+Math.sin(i*9)*.025:Math.sin(i*1.3)*.015)*s+(E.dead?.35:0),S.turret.rotation.x=E.dead?Math.min(.7,(3.2-Math.max(0,E.dying))*.4):0,E.armSlam>0&&(E.armSlam=Math.max(0,E.armSlam-n));let c=E.armSlam>0?-.22:.06+Math.sin(i*.9)*.04,l=E.armSlam>0&&E.armSlam<.18?.55:c;S.arm.rotation.x+=((E.dead?.75:l)-S.arm.rotation.x)*(1-Math.exp(-(l>.3?20:6)*n)),S.arm.rotation.y+=((E.armSlam>0?E.armAim:Math.sin(i*.5)*.5*s)-S.arm.rotation.y)*(1-Math.exp(-7*n)),S.magnet.rotation.x=-S.arm.rotation.x+Math.sin(i*3)*.08;let u=a>=3&&Math.floor(i*9)%2==0;S.mats.eye.color.setHex(E.dead?3809328:a===1?0xffd23d:a===2?0xff8a2a:u?0xff2d4a:0xffa0a0),S.eyes.forEach((e,t)=>{e.scale.y=a===2&&t===0?.55:E.armSlam>0?1.3:1}),S.beacon.rotation.y+=n*(E.armSlam>0?18:4)*s,S.heart.scale.setScalar(1+Math.sin(i*(a>=3?9:4))*.08*s),S.heart.scale.z*=.35,S.mats.core.color.setHex(E.dead?4202538:Math.floor(i*5)%2&&a>=3?0xffd23d:0xff6a1a),S.cracks.children.forEach(e=>{e.visible=a>=e.userData.stage}),E.dead&&(S.root.position.y=Math.max(-1.3,S.root.position.y-n*.6));for(let e of O){let i=e.max-e.charges;i>0&&Math.random()<n*i*4&&(e.anchor.getWorldPosition(o),o.y+=Math.random()*1.5,r.puff(o,`smoke`,1,.7,1.1),t.burst(o,Math.random()<.5?0xff6a1a:0xffcf3f,4,4,.12))}for(let e of k){if(e.gone||!e.open)continue;e.open=Math.min(1,e.open+n*2.5);let r=1-(1-e.open)**3;e.m.g.rotation.y=e.m.side*.62*r+Math.sin(i*9)*.025*r,e.m.g.position.z=2.3+.35*r,e.m.g.rotation.z=e.m.side*-.07*r,e.target&&Math.random()<n*9&&(e.m.centre.getWorldPosition(o),o.x+=(Math.random()-.5)*2.4,o.y+=(Math.random()-.5)*2.4,t.burst(o,Math.random()<.5?9358054:0xffcf3f,4,4,.14))}if(!E.dead&&a>1&&Math.random()<n*(a-1)*3.5){let e=t.cfg.kit.particles?[[-4.6,4.4,2],[4.6,4.4,2],[1.5,7,0],[-2,3,2.2]][Math.floor(Math.random()*(a===2?2:4))]:null;e&&(o.set(w+e[0],e[1],T+e[2]),r.puff(o,`smoke`,1,1.5,1.8),t.burst(o,a>=3?0xff6a1a:0xffcf3f,3,4,.14))}for(let e=A.length-1;e>=0;e--){let r=A[e];r.t+=n,r.v.y-=11*n,r.m.position.addScaledVector(r.v,n),r.m.rotation.x+=r.w.x*n,r.m.rotation.y+=r.w.y*n,r.m.rotation.z+=r.w.z*n,r.m.position.y<-.4&&(r.m.position.y=-.4,r.v.set(r.v.x*.4,-r.v.y*.25,r.v.z*.4),r.w.multiplyScalar(.4)),r.t>1.5&&r.m.scale.setScalar(Math.max(.01,1-(r.t-1.5)/.8)),r.t>2.3&&(r.m.visible=!1,t.scene.remove(r.m),A.splice(e,1))}},targets:ue,bar:function(){if(!E.active)return null;let e=[1,1,1];for(let t=0;t<E.stage-1;t++)e[t]=0;let t=e=>O.filter(t=>t.kind===e),n=[];if(E.stage===1)e[0]=t(`cannon`).reduce((e,t)=>e+de(t),0)/2,n=S.cannons.map(e=>({n:e.alive?e.part.charges:0,max:F(`cannon`)}));else if(E.stage===2)e[1]=.85*(t(`lock`).reduce((e,t)=>e+de(t),0)/4)+.075*k.filter(e=>!e.gone).length,n=S.plates.flatMap(e=>e.cols.map(e=>({n:O.find(t=>t.anchor===e)?.charges??0,max:F(`lock`)})));else{let r=t(`core`)[0];e[2]=E.dead||!r?0:r.ready?.07:.1+.9*de(r),n=[{n:r?.charges??0,max:F(`core`)}]}return E.mini&&E.dead?null:{stage:E.stage,mini:E.mini,f:e.map(e=>e3(e,0,1)),pips:n}},attack:ce,die:B,finale:function(){S&&(S.core.getWorldPosition(o),e.startCine(o.clone(),w,T))},lastStop:function(t){e.stutter.hit(`final`,{obj:S.turret,keep:!0}),e.stutter.hit(`final`,{obj:t.g,keep:!0})},info:()=>({mini:E.mini,pos:[w,T],active:E.active,stage:E.stage,dead:E.dead,attackT:+E.attackT.toFixed(2),rank:E.rank,spent:E.spent,parts:O.map(e=>({kind:e.kind,ready:e.ready,chain:e.chain.length,charges:e.charges,max:e.max})),plates:k.map(e=>({locks:e.locks,gone:e.gone,ready:!!e.target})),...D}),state:E,get parts(){return O}}}(h),E=h.endless=function(e){let{kit:t,world:n,chain:r,enemies:i,fx:a,sfx:o}=e,s=function(){try{let e=JSON.parse(localStorage.getItem(s3)||`null`);if(e&&typeof e==`object`)return{wave:Math.max(0,Number(e.wave)||0),score:Math.max(0,Number(e.score)||0)}}catch{return{wave:0,score:0}}return{wave:0,score:0}}(),c={on:!1,wave:0,phase:`intro`,t:0,spawnT:0,queue:[],cap:4,over:!1,fresh:!1,time:0,aid:null,relocated:0,aidTaken:0,bosses:0,lastBossStage:0,spawned:0,crate:null,crates:0,guards:0},l=new N,u=document.createElement(`style`);u.textContent=`
#endRest{position:fixed;left:50%;top:21%;transform:translate(-50%,-50%);z-index:5;pointer-events:none;display:none;background:#fff;border:4px solid #14101f;border-radius:14px;box-shadow:4px 5px 0 #14101f;padding:5px 16px;font:900 16px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
#aidMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);background:#fff;border:3px solid #14101f;border-radius:11px;box-shadow:2px 3px 0 #14101f;padding:2px 9px;font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
#aidMk b{color:#ff2d4a;font-size:16px;margin-right:4px}
#powMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);background:#ffe600;border:3px solid #14101f;border-radius:11px;box-shadow:2px 3px 0 #14101f;padding:2px 9px;font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
#endOver .box{background:linear-gradient(#fff4c2,#ff9a3a);overflow-x:hidden}
#endOver .fresh{font:italic 900 34px Impact,"Arial Black",system-ui,sans-serif;color:#fff;-webkit-text-stroke:7px #14101f;paint-order:stroke fill;text-shadow:4px 5px 0 #14101f;animation:gr .45s .15s both cubic-bezier(.2,2,.4,1)}
#endOver .rec{font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif}
@media (max-height:480px){#endRest{font-size:12px;top:24%;padding:2px 10px;border-width:3px}#endOver .fresh{font-size:22px}}
`,document.head.appendChild(u);let d=(e,t=``)=>{let n=document.createElement(`div`);return n.id=e,n.className=t,document.body.appendChild(n),n},f=d(`endRest`),p=d(`aidMk`),m=d(`powMk`),h=d(`endOver`,`ov`),g=0,_=``;[`mousedown`,`pointerup`].forEach(e=>h.addEventListener(e,e=>e.stopPropagation())),h.addEventListener(`click`,t=>{let n=t.target.closest(`button`);!n||performance.now()-g<500||(n.dataset.a===`again`?L():e.flow.campaign())}),addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&c.over&&performance.now()-g>900&&(e.preventDefault(),L())});let v=new G,y=m_({color:0xfff4f0,emissive:5588036}),b=m_({color:0xff2d4a,emissive:8392736}),x=new J(new Y(.8,.6,.8),y),S=new J(new Y(.5,.16,.84),b),C=new J(new Y(.16,.5,.84),b),w=new J(new X(.22,.45,16,10,1,!0),new yi({color:0xff6a7a,transparent:!0,opacity:.3,depthWrite:!1,side:2,fog:!1}));w.position.y=8;let T=new G;T.add(x,S,C),v.add(T,w),v.visible=!1,t.scene.add(v);let E=new G,D=m_({color:0xffd23d,emissive:9067008}),O=new G;O.add(new J(new Y(.75,.75,.75),D),new J(new hc(.62),m_({color:0xff6b35,emissive:8398848})));let k=new J(new X(.2,.4,14,8,1,!0),new yi({color:0xffd23d,transparent:!0,opacity:.34,depthWrite:!1,side:2,fog:!1}));k.position.y=7,E.add(O,k),E.visible=!1,t.scene.add(E);let A=()=>c.on,j=()=>Math.max(2,Math.round(t.cfg.game.endlessBossEvery)),M=()=>c.wave%j()===0,P=e=>e<1.8?0:e<7?1:2;function F(){h.classList.remove(`on`),f.style.display=`none`,p.style.display=`none`,v.visible=!1,c.aid=null,I(null),m.style.display=`none`}function I(e){c.crate=e?{x:e.x,y:e.y,z:e.z}:null,E.visible=!!e,e&&E.position.set(e.x,e.y,e.z)}function ee(){let t=e.player;return n.map.posts.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)>10)}function te(){let e=ee(),r=t.pick(e.length?e:n.map.posts);return I(r),r}function L(){t.restart(),t.input.inject(`Tap`)}let R=(t,n,r)=>{let i=e.player,a=-Math.sin(e.look.yaw),o=-Math.cos(e.look.yaw);return((t-i.x)*a+(n-i.z)*o)/(r||1)<-.35},ne=(t,n,r)=>e.robots.every(e=>Math.hypot(e.g.position.x-t,e.g.position.z-n)>2.4||Math.abs(e.g.position.y-r)>2);function re(){let r=e.player,i=n.A-2.5,a=null;for(let o=0;o<80;o++){let s=t.randRange(0,Math.PI*2),c=t.randRange(13,o<50?24:36),u=r.x+Math.sin(s)*c,d=r.z+Math.cos(s)*c;if(Math.abs(u)>i||Math.abs(d)>i||!n.clearOf(u,d,0,1.3)||!ne(u,d,0))continue;let f=Math.hypot(u-r.x,d-r.z);if(R(u,d,f)&&f<19)continue;let p={x:u,y:0,z:d};if(a??=p,l.set(u,1.8,d),o>35||n.los(l,e.cam.position))return p}return a??{x:c3(r.x,-30,30),y:0,z:r.z>0?r.z-20:r.z+20}}function z(){let r=e.player,i=P(r.y),a=n.spawns.map(e=>({s:e,d:Math.hypot(e.x-r.x,e.z-r.z)})).filter(({s:e,d:t})=>t>9&&t<34&&ne(e.x,e.z,e.y)&&!(R(e.x,e.z,t)&&t<19)).sort((e,t)=>(P(e.s.y)===i?0:1)-(P(t.s.y)===i?0:1)||e.d-t.d);if(!a.length)return null;let o=a.filter(e=>P(e.s.y)===i),s=(o.length?o:a).slice(0,4),{s:c}=t.pick(s),l=n.support(c.x,c.z,c.y+.3,.1).solid;return l?{x:c.x,y:l.top,z:c.z,zone:l}:null}function B(a,o=null){let s=t.cfg.game,l=c.wave,u=s.robotSpeed*Math.min(1.8,1+.06*(l-1))*t.randRange(.9,1.1),d=2+Math.min(3,Math.floor((l+1)/3)),f=a===`drone`?l<8?2:3:c3(d+t.randInt(0,1),3,7),p=e.player,m,h=null;if(o)m=o.at,h=o.at.zone??null;else if(a===`drone`){let e=re();m={x:e.x,y:p.y+6,z:e.z}}else{let e=P(p.y)>0?.75:.2,n=(t.chance(a===`thrower`?e+.15:e)?z():null)??re();m=n,h=n.zone??null}let g=a===`walker`&&l>=2&&t.chance(n.map.waves.bombChance),_=i.make(a,m,r.genChain(f,g),{zone:h,flank:(c.spawned%2?1:-1)*t.randRange(.4,1)});_.speed=u,_.unseen=0,_.post=o?.post??null,c.spawned++}function ie(){let r=e.player,i=P(r.y),a=[0,1,2].filter(e=>e!==i),o=t.pick(a),s=n.map.aid[o].filter(e=>{let t=Math.hypot(e.x-r.x,e.z-r.z);return t>8&&t<42}),l=t.pick(s.length?s:n.map.aid[o]);c.aid={x:l.x,y:l.y,z:l.z,tier:o},v.position.set(l.x,l.y,l.z),v.visible=!0}function ae(){let e=u3(),t=c.result;_=gg();let n=(e,t)=>`<div class="stat"><small>${e}</small><b>${t}</b></div>`;h.innerHTML=`<div class="box"><h2>${e.over}</h2>${c.fresh?`<div class="fresh">${e.fresh}</div>`:``}<div class="stats">${n(e.sWave,t.wave)}${n(e.sScore,t.score)}</div><div class="rec">${e.best(s.wave,s.score)}</div><div class="row"><button type="button" class="alt" data-a="campaign">${e.campaign}</button><button type="button" class="hot" data-a="again">${e.again}</button></div></div>`}let oe=new N;function se(t,n,r,i){if(t.style.display=r&&n&&!e.cine?`block`:`none`,!r||!n)return;oe.set(n.x,n.y+2.2,n.z);let a=Math.round(Math.hypot(n.x-e.player.x,n.z-e.player.z));oe.applyMatrix4(e.cam.matrixWorldInverse);let o=oe.z>-.5,s=oe.x;oe.applyMatrix4(e.cam.projectionMatrix);let c=o?s<0?-.82:.82:c3(oe.x,-.82,.82),l=o?t===m?-.34:-.2:c3(oe.y,-.55,.5);t.style.left=`${(c+1)/2*innerWidth}px`,t.style.top=`${(1-l)/2*innerHeight}px`;let u=n.y-e.player.y,d=`${i} ${a}${gg()===`ru`?` м`:` m`}${u>1.5?` ▲`:u<-1.5?` ▼`:``}`;t.innerHTML!==d&&(t.innerHTML=d)}return{wipe:function(){s.wave=s.score=0;try{localStorage.removeItem(s3)}catch{c.saved=!1}},begin:function(){Object.assign(c,{on:!0,wave:0,phase:`intro`,t:1.2,spawnT:0,queue:[],over:!1,fresh:!1,time:0,aid:null,relocated:0,aidTaken:0,bosses:0,lastBossStage:0,spawned:0,crate:null,crates:0,guards:0}),F()},stop:function(){c.on=!1,c.over=!1,F()},update:function(s){if(!c.on||c.over)return;if(c.time+=s,function(){let n=e.player,r=c.aid;if(!r||Math.hypot(n.x-r.x,n.z-r.z)>1.5||n.y<r.y-.8||n.y>r.y+2)return;let i=e.heal();i||e.addScore(30),c.aidTaken++,l.set(r.x,r.y+1,r.z),t.burst(l,0xff6a7a,26,5,.16),a.confetti(l,0xfff4c2,18),t.flash(`#ff9aa8`,.14,.3),t.punch(T,.2,.2),t.popText(i?u3().heal:u3().bonus,l,`#ff6a7a`,1.1,3),o.heal(),c.aid=null,v.visible=!1}(),function(){let n=e.player,r=c.crate;!r||Math.hypot(n.x-r.x,n.z-r.z)>1.5||n.y<r.y-.8||n.y>r.y+2||(c.crates++,l.set(r.x,r.y+1,r.z),t.burst(l,0xffd23d,36,6,.18),a.confetti(l,0xffd23d,26),t.flash(`#ffd23d`,.16,.35),t.shake(.14,.2),e.rainbow.start(),e.refillDash(),e.addScore(50),I(null))}(),c.phase===`intro`||c.phase===`rest`){c.t-=s,c.t<=0&&function(){if(c.wave++,c.phase=`fight`,c.queue=function(){let e=c.wave,t=[];if(M()){for(let n=0;n<Math.min(4,Math.floor(e/j()));n++)t.push(`walker`);return c.cap=2,t}let n=Math.min(16,2+e+Math.floor(e/4)),r=e>=2?Math.min(3,1+Math.floor((e-2)/3)):0,i=e>=3?Math.min(3,1+Math.floor((e-3)/3)):0;for(let e=0;e<n-r-i;e++)t.push(`walker`);for(let e=0;e<r;e++)t.splice(1+e*2,0,`thrower`);for(let e=0;e<i;e++)t.splice(2+e*3,0,`drone`);return c.cap=Math.min(5,3+Math.floor(e/3)),t}(),c.spawnT=0,f.style.display=`none`,e.setWave(c.wave),o.wave(),M()&&o.warn(),M()){let r=Math.round(c.wave/j());c.lastBossStage=(r-1)%3+1,c.bosses++,e.boss.build(c.lastBossStage,{x:n.map.boss.x,z:n.map.boss.z,mini:!0,rank:r}),r===1&&ie(),e.flow.messageFor(2.6),t.message(u3().boss(c.wave))}else{let r=[],i=Math.min(3,1+Math.floor((c.wave-1)/2));for(let e of[`thrower`,`drone`,`walker`]){let t=c.queue.indexOf(e);r.length<i&&t>=0&&r.push(...c.queue.splice(t,1))}for(;r.length<i&&c.queue.length>1;)r.push(c.queue.pop());c.crate||te(),function(t){let r=ee().sort((t,n)=>Math.hypot(t.x-e.player.x,t.z-e.player.z)-Math.hypot(n.x-e.player.x,n.z-e.player.z)),i=c.crate??r[0];if(!i)return;let a=n.map.posts.slice().sort((e,t)=>Math.hypot(e.x-i.x,e.z-i.z)-Math.hypot(t.x-i.x,t.z-i.z));t.forEach((e,t)=>{let r=a[(t+1)%a.length];if(e===`drone`)B(e,{at:{x:r.x,y:r.y+3,z:r.z},post:r});else{let t=n.support(r.x,r.z,r.y+.3,.1).solid;B(e,{at:{x:r.x,y:t?t.top:r.y,z:r.z,zone:t},post:r})}c.guards++})}(r),e.flow.messageFor(c.wave===1?2.8:1.4),t.message(c.wave===1?`${u3().wave(1)}
${u3().guards}`:u3().wave(c.wave))}e.refreshMag()}();return}c.spawnT-=s;let u=e.robots.filter(e=>e.type!==`part`&&!e.post).length;c.queue.length&&u<c.cap&&c.spawnT<=0&&(B(c.queue.shift()),c.spawnT=u+1<Math.min(c.cap,3)?.25:1.1),function(t){let r=e.player;for(let o of e.robots){if(o.type===`part`||o.type===`drone`)continue;let s=o.g.position,u=Math.hypot(s.x-r.x,s.z-r.z);if(l.set(s.x,s.y+1,s.z),o.unseen=u<24&&n.los(l,e.cam.position)?0:(o.unseen??0)+t,o.unseen<(o.post?30:u>32?7:14)||e.hook.holds(o))continue;o.post=null;let d=P(r.y)>0?z()??re():re();i.dropHeld(o),s.set(d.x,d.y,d.z),o.zone=d.zone??null,o.level=d.y,o.unseen=0,o.detourT=0,o.g.scale.setScalar(.05),o.spawnT=0,c.relocated++,l.set(d.x,d.y+.1,d.z),a.puff(l,`dust`,4,1.2,1.4)}}(s);let d=e.boss.state.active&&!(e.boss.state.dead&&e.boss.state.dying<=0);if(c.held=!c.queue.length&&!d&&e.robots.length&&e.robots.every(e=>e.post)?(c.held??0)+s:0,c.held>6)for(let t of e.robots)t.type===`drone`?t.post=null:c.held>25&&(t.post=null,t.unseen=99);c.queue.length||e.robots.length||d||r.pending()||e.hook.busy()||(e.boss.state.active&&e.boss.clear(),c.phase=`rest`,c.t=t.cfg.game.endlessRest,e.addScore(10*c.wave),e.flow.messageFor(1.4),t.message(u3().cleared(c.wave)),o.tier(2),ie())},frame:function(n){if(!c.on)return;let r=t.state===`play`&&!c.over&&!e.flow.halted()&&!e.portrait();c.over&&_!==gg()&&ae();let i=r&&c.phase===`rest`&&c.t<t.cfg.game.endlessRest-1.4;if(f.style.display=i?`block`:`none`,i){let e=u3().rest(Math.ceil(c.t),!!c.aid);f.textContent!==e&&(f.textContent=e)}c.crate&&(O.position.y=.95+Math.sin(n*4)*.14,O.rotation.set(n,n*1.7,0)),se(m,c.crate,r,`<b>★</b> ${u3().power}`),c.aid&&(T.position.y=.9+Math.sin(n*3)*.15,T.rotation.y=n*1.6),se(p,c.aid,r,`<b>✚</b>${u3().aid}`)},gameOver:function(){if(!c.on||c.over)return;c.over=!0;let n=e.getScore();c.fresh=c.wave>s.wave||n>s.score,s.wave=Math.max(s.wave,c.wave),s.score=Math.max(s.score,n);try{localStorage.setItem(s3,JSON.stringify(s))}catch{c.saved=!1}c.result={wave:c.wave,score:n,time:c.time},f.style.display=`none`,p.style.display=`none`,t.message(``),e.release(),document.exitPointerLock?.(),g=performance.now(),ae(),h.classList.add(`on`)},jump:function(t){return c.on?(i.reset(),e.boss.clear(),e.zones.reset(),c.aid=null,v.visible=!1,I(null),c.wave=t-1,c.phase=`intro`,c.t=.05,c.queue=[],!0):!1},dropAid:ie,dropPower:te,info:()=>({on:c.on,wave:c.wave,phase:c.phase,queue:c.queue.length,cap:c.cap,rest:+Math.max(0,c.t).toFixed(1),over:c.over,fresh:c.fresh,record:{...s},time:+c.time.toFixed(1),aid:c.aid,aidTaken:c.aidTaken,relocated:c.relocated,bosses:c.bosses,spawned:c.spawned,crate:c.crate,crates:c.crates,guards:c.guards}),active:A,state:c,record:s,name:()=>u3().bossName,remaining:()=>e.robots.length+c.queue.length,districtNames:()=>u3().districts}}(h),D=new yc(.13,12,10),O=new yc(.16,14,10),k=new yc(.15,12,8),j=new yc(.021,14,10),P=new G;P.renderOrder=10,n.add(P);let{stripeMat:F,muzzleRing:I,chamberRing:ee,tube:te,rail:L,endRing:R,muzzle:ne,flashMat:re,flashMesh:z}=r2(P,{X0:t,SY:.098,SZ:.1}),B=new J(k,w_[0]);B.visible=!1,B.renderOrder=3;let ie=new J(new xc(1,.025,4,48).rotateX(Math.PI/2),new yi({color:0xffd23d,transparent:!0,fog:!1}));ie.visible=!1,e.add(ie);let ae=0,oe=6;h.ring=(e,t)=>{ie.position.copy(e),oe=t,ae=.4,ie.visible=!0};let se=document.createElement(`div`);se.style.cssText=`position:fixed;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border:3px solid #fff;border-radius:50%;pointer-events:none;box-sizing:border-box;box-shadow:0 0 4px #000`,document.body.appendChild(se);let ce=document.createElement(`div`);ce.id=`ret`,ce.innerHTML=`<div id="pips"></div><div id="pvLabel"></div><div id="prompt"></div>`,document.body.appendChild(ce);let le=r(`pips`),ue=r(`pvLabel`),de=r(`prompt`),fe=[],pe=3,me=1,he=0,ge=0,_e=0,ve=0,ye=0,be=0,xe=0,Se=0,Ce=0,Te=0,Ee=9,et=0,tt=0,H=!1,nt=!1,U=!1,rt=!1,it=!1,at=!1,ot=[],W=[],st=[],ct=null,lt=``,ut={used:!1,angle:0,robot:-1,ball:-1,count:0},ft=new N;new N;let pt=new N,mt=new N,ht=new N,gt=new N,_t=new K,vt={x:.12,sc:1,pitch:.046,bk:1,hk:0},yt=()=>1.7+b.y;function bt(){h.cine&&(e.scene.remove(h.cine.fist),h.cine=null,document.body.classList.remove(`cine`),n.fov=75,n.updateProjectionMatrix())}h.setWave=e=>{me=e},h.refreshMag=()=>W.forEach(e=>{e.kept||(e.c=_.pickColor())}),h.heal=()=>pe>=e.cfg.game.playerHp?!1:(pe++,!0),h.startCine=(t,n,r)=>{let i=b.x>=n?1:-1,a=new N(t.x+i*9,t.y+1.5,t.z+14.5),o=new N(t.x,t.y-.4,t.z),c=C.cineFist();c.position.set(t.x+i*1.5,t.y-.6,t.z+11),c.lookAt(t),e.add(c),h.cine={t:0,from:a,look:o,core:t.clone(),fist:c,start:c.position.clone(),ox:n,oz:r},document.body.classList.add(`cine`),s.clear()},h.addScore=e=>{he+=Math.round(e*g.mult())},h.getScore=()=>he,h.release=()=>{H=!1,nt=!1},h.swapHelps=()=>W.length>1&&h.robots.length>0&&!h.robots.some(e=>e.chain.some(e=>e.c===W[0].c))&&h.robots.some(e=>e.chain.some(e=>e.c===W[1].c)),h.roll=e=>{et=e*Eg.shake,Ee=0},h.pitchKick=e=>{tt=e*Eg.shake},h.portrait=()=>nn.isPortrait();let xt=h.rainbow=function(e){let{kit:t,cam:n,fx:r,sfx:i,chain:a}=e,o=document.createElement(`style`);o.textContent=`
#rb{position:fixed;left:50%;top:50%;width:104px;height:104px;margin:-52px 0 0 -52px;pointer-events:none;z-index:5;display:none}
#rb i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(#ff2d4a,#ff8a2a,#ffe600,#25d868,#25d8ff,#2f6bff,#b44cff,#ff2d4a);-webkit-mask:var(--m);mask:var(--m);filter:drop-shadow(0 0 2px #14101f) drop-shadow(0 0 2px #14101f)}
#rb b{position:absolute;left:50%;top:-34px;transform:translateX(-50%);white-space:nowrap;font:italic 900 28px/1 Impact,'Arial Black',system-ui,sans-serif;color:#fff;-webkit-text-stroke:6px #14101f;paint-order:stroke fill}
#rb.low b{color:#ff5a6a}
#rbMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);border:3px solid #14101f;border-radius:11px;box-shadow:2px 3px 0 #14101f;padding:2px 10px;background:linear-gradient(90deg,#ff8a9a,#ffe600,#7ef0a8,#7ad8ff,#d59cff);font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
body.cine #rb,body.cine #rbMk{visibility:hidden}
@media (max-height:480px){#rb{width:80px;height:80px;margin:-40px 0 0 -40px}#rb b{font-size:21px;top:-26px}#rbMk{font-size:11px}}
`,document.head.appendChild(o);let s=document.createElement(`div`);s.id=`rb`,s.innerHTML=`<i></i><b></b>`;let c=document.createElement(`div`);c.id=`rbMk`,document.body.append(s,c);let l=s.firstChild,u=s.lastChild,d=[0,1,2,3,4,5].map(()=>m_({color:0xffffff,emissive:0xffffff,ei:.7,ball:!0})),f=m_({color:0xffffff,emissive:0xffffff,ei:.8,ball:!0,transparent:!0,opacity:.75,depthWrite:!1}),p=new G,m=new f1;m.add(new Y(.9,.9,.9),0xfff4c2,{p:[0,.75,0]}),[0xff2d4a,0xffe600,2480232,3107839,0xb44cff].forEach((e,t)=>m.add(new Y(.96,.13,.96),e,{p:[0,.45+t*.15,0],jit:0}));let h=p1(m.build(),E_()),g=new yi({color:0xffffff,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,side:2}),_=new J(new X(.34,.5,9,10,1,!0),g);_.position.y=5.5,p.add(h,_),p.visible=!1,t.scene.add(p);let v={t:0,crate:null,boss:!1,taken:0,starts:0},y=new N,b=new N,x=new K,S=``,C=()=>v.t>0;function w(){v.t=7,v.starts++,e.wildShots(),e.ringPulse=1,t.flash(`#ffffff`,.16,.3),t.shake(.14,.2),i.power(),y.set(0,.1,-3).applyQuaternion(n.quaternion).add(n.position),t.popText(Q(`rainbow`),y,`#ffd23d`,1.2,5)}function T(e,n,r){v.crate={x:e,y:n,z:r},p.position.set(e,n,r),p.visible=!0,y.set(e,n+1,r),t.burst(y,0xffd23d,24,5,.16)}function E(){v.crate=null,p.visible=!1}function D(e){l.style.setProperty(`--m`,`radial-gradient(closest-side,#0000 78%,#000 80%) , conic-gradient(#000 ${(e*360).toFixed(0)}deg,#0000 0)`),l.style.webkitMaskComposite=`source-in`,l.style.maskComposite=`intersect`}return{on:C,start:w,spawn:T,bossCrate:function(){if(v.boss)return;v.boss=!0;let t=e.player.x>0?-6:6;T(t,Math.max(0,e.world.support(t,1,6,.3).y),1)},update:function(n){if(function(){let n=v.crate,i=e.player;!n||Math.hypot(i.x-n.x,i.z-n.z)>1.5||i.y<n.y-.8||i.y>n.y+2||(v.taken++,y.set(n.x,n.y+1,n.z),[0xff2d4a,0xffe600,2480232,3107839,0xb44cff].forEach(e=>t.burst(y,e,9,6,.18)),r.confetti(y,0xffd23d,26),E(),w())}(),v.t<=0)return;let a=v.t;v.t-=n,(a>2&&v.t<=2||a>1&&v.t<=1)&&i.tier(1),v.t<=0&&(v.t=0,e.sight.refill(),e.ringPulse=1,i.swap())},frame:function(r){let i=r*.7%1;d.forEach((e,t)=>{x.setHSL((i+t/6)%1,.95,.56),e.color.copy(x),e.emissive.copy(x)}),f.color.copy(d[0].color),f.emissive.copy(d[0].color);let a=t.state===`play`&&!e.flow.halted()&&!e.portrait(),o=a&&C()&&!e.cine;if(s.style.display=o?`block`:`none`,o){D(v.t/7);let e=`${Q(`rainbowHud`)} ${Math.ceil(v.t)}`;e!==S&&(S=e,u.textContent=e);let t=v.t<2;s.classList.toggle(`low`,t),s.style.opacity=t&&Math.floor(v.t*8)%2?.25:1}if(!v.crate){c.style.display=`none`;return}h.rotation.y=r*1.6,h.position.y=Math.sin(r*3)*.12,g.color.copy(d[0].color),c.style.display=a&&!e.cine&&!e.tutor.active()?`block`:`none`,b.set(v.crate.x,v.crate.y+2.4,v.crate.z).applyMatrix4(n.matrixWorldInverse);let l=b.z>-.5,p=b.x;b.applyMatrix4(n.projectionMatrix);let m=l?p<0?-.8:.8:A.clamp(b.x,-.82,.82),_=l?-.2:A.clamp(b.y,-.5,.45);c.style.left=`${(m+1)/2*innerWidth}px`,c.style.top=`${(1-_)/2*innerHeight}px`;let y=`★ ${Q(`rainbowHud`)}`;c.textContent!==y&&(c.textContent=y)},pick:function(e,t){let n=e.chain.map(e=>e.c),r=0,i=-1;for(let e=0;e<5;e++){let o=a.simulate(n,t,e),s=n.filter(t=>t===e).length;if(o.run){let e=o.left.filter(e=>e>=0);s+=1e4+o.popped*100+o.combo*500+(o.cleared?5e4:0)+(o.bomb?2e3:0)+(e.length&&e.every(t=>t===e[0])?3e3:0)}else{let r=t-1,i=t,a=1;for(;r>=0&&n[r]===e;)r--,a++;for(;i<n.length&&n[i]===e;)i++,a++;s+=a*100}s>i&&(i=s,r=e)}return r},prime:function(e){D(.6),u.textContent=e?`${Q(`rainbowHud`)} 7`:``,S=``,s.style.cssText=e?`display:block;opacity:.02;z-index:3001`:`display:none`},reset:function(){v.t=0,v.boss=!1,v.taken=0,v.starts=0,E(),s.style.display=`none`,c.style.display=`none`},mats:d,ghost:f,state:v}}(h),St=h.sight=function(e){let{kit:t,world:n,chain:r}=e,i=(e,t,n,r,i)=>new Y(e,t,n).translate(r,i,0),a=o_([i(1.3,1,.9,0,4.5),i(2,2.1,1,0,2.75),i(.5,1.9,.6,-1.3,2.7),i(.5,1.9,.6,1.3,2.7),i(.6,1.5,.7,-.55,.85),i(.6,1.5,.7,.55,.85)]),o=new al({uniforms:{uCell:{value:3}},depthFunc:6,depthWrite:!1,vertexShader:`
      varying vec3 vC;
      void main() {
        vC = instanceColor;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uCell;
      varying vec3 vC;
      void main() {
        vec2 q = floor(gl_FragCoord.xy / uCell);
        if (mod(q.x + q.y, 2.0) > 0.5) discard;
        gl_FragColor = vec4(vC, 1.0);
        #include <colorspace_fragment>
      }`}),s=e=>{let n=new ma(e,o,16);return n.frustumCulled=!1,n.renderOrder=5,n.setColorAt(0,new K(0xffffff)),n.count=0,n.visible=!1,t.scene.add(n),n},c=s(a),l=s(new hc(.55)),u={smart:!0,silhouettes:!0,t:0,seenT:0,last:-9,clock:0},d={total:0,bad:0,swaps:0,ghosts:0},f=new N,p=new N,m=new V,h=new M,g=new N,_=new N,v=new K,y=new N(0,1,0),b=/* @__PURE__ */ new Set,x=t=>Math.hypot(t.g.position.x-e.player.x,t.g.position.z-e.player.z);function S(t){f.set(e.player.x,e.player.y+1.7,e.player.z);for(let e=0;e<t.chain.length;e++)if(r.toWorld(t,0,r.slotY(t,e),t.cz,p),n.los(f,p))return!0;return!1}function C(){b=/* @__PURE__ */ new Set;for(let t of e.robots)S(t)&&b.add(t)}function w(){let t=e.robots.filter(e=>!e.dead&&!e.noHit&&e.chain.some(e=>e.c>=0)),n=t.filter(t=>b.has(t)&&x(t)<=(e.boss.state.active?34:26)).sort((e,t)=>x(e)-x(t));return n.length||!t.length?n:[t.reduce((e,t)=>x(t)<x(e)?t:e)]}let T=(e,t)=>t.some(t=>t.chain.some(t=>t.c===e));function E(e){for(let t of e){let e=t.chain.map(e=>e.c),n=e.find((t,n)=>t>=0&&e[n+1]===t);if(n!==void 0)return n}return e[0].chain.find(e=>e.c>=0).c}function D(t){let n=e.mag(),r=t.chain.map(e=>e.c).filter(e=>e>=0);return n[0]&&r.includes(n[0].c)?n[0].c:r[0]}return{update:function(t){u.clock+=t,u.seenT-=t,u.seenT<=0&&(u.seenT=.2,C());let n=e.mag();if(n.length<2||e.rainbow.on())return;let r=w();if(!r.length)return;let i=T(n[0].c,r)||T(n[1].c,r);d.total+=t,i||(d.bad+=t),u.t-=t,!u.smart||i||u.t>0||(u.t=.35,u.clock-u.last<1||(u.last=u.clock,d.swaps++,e.setNext(E(r))))},frame:function(){let n=0,r=0;if(u.silhouettes&&t.state===`play`&&!e.cine)for(let t of e.robots){if(t.type===`part`||b.has(t)||!t.g.visible||!t.chain.length)continue;let i=D(t);if(i!==void 0){if(v.setHex(fg[i]),h.setFromAxisAngle(y,t.g.rotation.y),t.type===`drone`){if(r>=16)continue;m.compose(_.copy(t.g.position).setY(t.g.position.y+.4),h,g.setScalar(1)),l.setMatrixAt(r,m),l.setColorAt(r++,v)}else{if(n>=16)continue;m.compose(t.g.position,h,g.setScalar(e.S)),c.setMatrixAt(n,m),c.setColorAt(n++,v)}}}o.uniforms.uCell.value=Math.max(2,Math.round(3*t.renderer.getPixelRatio())),[[c,n],[l,r]].forEach(([e,t])=>{e.count=t,e.visible=t>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}),d.ghosts=n+r},reset:function(){b=/* @__PURE__ */ new Set,Object.assign(u,{t:0,seenT:0,last:-9,clock:0}),Object.assign(d,{total:0,bad:0,swaps:0,ghosts:0}),c.count=l.count=0,c.visible=l.visible=!1},refill:function(){C();let n=w(),r=n.flatMap(e=>e.chain.map(e=>e.c)).filter(e=>e>=0);r.length&&e.mag().forEach((e,i)=>{e.c=i?t.pick(r):E(n)})},visible:S,seen:e=>b.has(e),targets:w,state:u,stats:d}}(h);h.mag=()=>W,h.setCur=e=>{W[0]&&e!==void 0&&(W[0].c=e)},h.setNext=e=>{W[1]&&e!==void 0&&(W[1].c=e,W[1].m.userData.hop=1,W[1].m.userData.hs=1,h.ringPulse=Math.max(h.ringPulse,.4))},h.wildShots=()=>ot.forEach(e=>{e.wild=!0,e.m.material=xt.mats[0]});let Ct=e.renderer.domElement,wt=()=>document.pointerLockElement===Ct,Tt={on:!1,x:0},Et=!1,en=e=>{Et=e,Ct.style.cursor=e?`none`:``};addEventListener(`keydown`,e=>{e.code===`Escape`&&en(!1)}),Ct.addEventListener(`mousedown`,t=>{if(t.button===0){if(en(!0),!wt()&&Ct.requestPointerLock)try{let e=Ct.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{console.warn(`[proto] pointer lock unavailable`)}if(e.state!==`play`)return;H=!0,nt=!0}else t.button===2&&e.state===`play`&&(U=!0)}),addEventListener(`mouseup`,e=>{e.button===0&&(H=!1)}),Ct.addEventListener(`contextmenu`,e=>e.preventDefault()),Ct.addEventListener(`mouseleave`,()=>{Tt.on=!1}),document.addEventListener(`mousemove`,t=>{let n=t.target===Ct;if(Tt.on=n,Tt.x=t.clientX,e.state!==`play`||m.on||!wt()&&!n)return;let r=e.cfg.game.mouseSens*(wt()?1:e.cfg.game.freeLookScale);p.yaw-=t.movementX*r,p.pitch=h3(p.pitch-t.movementY*r,-1.3,1.3)}),e.popText=(e,t,n,r,i)=>o.caption(e,n,r,i);let tn=(e,t,r)=>new N(e,t,r).applyQuaternion(n.quaternion).add(n.position),nn=function(e,t){let n=t.touch,r=e=>document.getElementById(e),i=document.createElement(`div`);i.id=`touch`,i.innerHTML=`<div class="zone" id="tzMove"></div><div class="zone" id="tzLook"></div><div id="stickBase"><i id="stickKnob"></i></div><button class="tb" id="tFire" type="button"><b>●</b><span data-k="bFire"></span></button><button class="tb" id="tDash" type="button"><b>»</b><span data-k="bDash"></span></button><button class="tb" id="tJump" type="button"><b>▲</b><span data-k="bJump"></span></button><button class="tb" id="tSwap" type="button"><b>⇄</b><span data-k="bSwap"></span></button><button class="tb" id="tFin" type="button"><b>◎</b><span data-k="bHook"></span></button>`,document.body.appendChild(i);let a=document.createElement(`button`);a.id=`gear`,a.type=`button`,a.textContent=`⚙`,a.addEventListener(`click`,()=>{e.gui?.show(e.gui._hidden)}),document.body.appendChild(a);let o=document.createElement(`button`);o.id=`full`,o.type=`button`,o.textContent=`⛶`,o.addEventListener(`click`,()=>{let e=document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else{let t=(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e);t?.catch&&t.catch(()=>{})}}catch{o.blur()}}),o.addEventListener(`pointerdown`,e=>e.stopPropagation()),document.body.appendChild(o),document.addEventListener(`fullscreenchange`,()=>{if(document.fullscreenElement)try{let e=screen.orientation?.lock?.(`landscape`);e?.catch&&e.catch(()=>{})}catch{o.blur()}});let s=document.createElement(`div`);s.id=`turn`,s.innerHTML=`<div class="ph"><i></i></div><b></b><span></span>`,document.body.appendChild(s);let c=()=>n.on&&innerHeight>innerWidth,l=!1,u=document.createElement(`div`);function d(){s.querySelector(`b`).textContent=Q(`rotate`),s.querySelector(`span`).textContent=Q(`rotateSub`),document.documentElement.lang=gg(),document.title=Q(`title`),u.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.l===gg())),i.querySelectorAll(`[data-k]`).forEach(e=>{e.textContent=Q(e.dataset.k)})}u.id=`lang`,u.innerHTML=`<button type="button" data-l="en">EN</button><button type="button" data-l="ru">RU</button>`,document.body.appendChild(u),u.addEventListener(`click`,e=>{let t=e.target.dataset&&e.target.dataset.l;t&&(function(e){hg=e;try{localStorage.setItem(`rmf-lang`,e)}catch{hg=e}}(t),d())}),u.addEventListener(`pointerdown`,e=>e.stopPropagation());function f(r){n.on!==r&&(n.on=r,i.classList.toggle(`on`,r),a.style.display=r&&e.gui?`block`:`none`,o.style.display=r&&document.documentElement.requestFullscreen?`block`:`none`,r&&(t.crosshair.style.opacity=.8,e.gui&&!e.gui._hidden&&e.gui.hide()))}let p=()=>{e.state!==`play`&&e.input.inject(`Tap`)};function m(t,n,r){let i=null;t.addEventListener(`pointerdown`,r=>{if(i===null){i=r.pointerId;try{t.setPointerCapture(i)}catch{i=r.pointerId}t.classList.add(`down`),e.state===`play`?n():p(),r.preventDefault()}});let a=e=>{e.pointerId===i&&(i=null,t.classList.remove(`down`),r&&r())};t.addEventListener(`pointerup`,a),t.addEventListener(`pointercancel`,a),t.addEventListener(`contextmenu`,e=>e.preventDefault())}(function(e){let t=r(`stickBase`),i=r(`stickKnob`),a=null,o=0,s=0;e.addEventListener(`pointerdown`,n=>{if(a===null){a=n.pointerId;try{e.setPointerCapture(a)}catch{a=n.pointerId}o=n.clientX,s=n.clientY,t.style.cssText=`display:block;left:${o-58}px;top:${s-58}px`,i.style.transform=`translate(0px,0px)`,p(),n.preventDefault()}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==a)return;let t=e.clientX-o,r=e.clientY-s,c=Math.hypot(t,r);c>58&&(t=t/c*58,r=r/c*58),n.mx=t/58,n.mz=r/58,i.style.transform=`translate(${t}px,${r}px)`});let c=e=>{e.pointerId===a&&(a=null,n.mx=0,n.mz=0,t.style.display=`none`)};e.addEventListener(`pointerup`,c),e.addEventListener(`pointercancel`,c)})(r(`tzMove`)),function(n){let r=null,i=0,a=0;n.addEventListener(`pointerdown`,e=>{if(r===null){r=e.pointerId;try{n.setPointerCapture(r)}catch{r=e.pointerId}i=e.clientX,a=e.clientY,p(),e.preventDefault()}}),n.addEventListener(`pointermove`,n=>{if(n.pointerId!==r||e.state!==`play`)return;let o=e.cfg.game.touchLook;t.look((n.clientX-i)*o,(n.clientY-a)*o),i=n.clientX,a=n.clientY});let o=e=>{e.pointerId===r&&(r=null)};n.addEventListener(`pointerup`,o),n.addEventListener(`pointercancel`,o)}(r(`tzLook`)),m(r(`tFire`),()=>t.fire(!0),()=>t.fire(!1)),m(r(`tDash`),t.dash),m(r(`tJump`),t.jump),m(r(`tSwap`),t.swap),m(r(`tFin`),t.finish),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&f(!0)},{capture:!0}),matchMedia(`(pointer: coarse)`).matches&&f(!0),e.gui&&!e.gui._hidden&&e.gui.hide();let h=r(`hud`);h&&(h.style.top=`40px`),d();let g=`bHook`,_=!1;return{setTouch:f,applyLang:d,setHook:function(e,t){let n=r(`tFin`);if(e!==_&&(_=e,n.classList.toggle(`on`,e)),t!==g){g=t;let e=n.querySelector(`[data-k]`);e.dataset.k=t,e.textContent=Q(t)}},frame:function(){let e=c();e!==l&&(l=e,s.classList.toggle(`on`,e),e&&(n.mx=0,n.mz=0,t.release(),r(`stickBase`).style.display=`none`))},isPortrait:c}}(e,{touch:m,crosshair:se,fire:e=>{H=e,e&&(nt=!0)},dash:()=>{rt=!0},jump:()=>{it=!0},swap:()=>{U=!0},finish:()=>{at=!0},look:(e,t)=>{p.yaw-=e,p.pitch=h3(p.pitch-t,-1.3,1.3)},release:()=>{H=!1}});function rn(e,t,n=0){let r=new J(j,S_[e]);return r.userData={p:t,grow:n,hop:0,hs:1},r.scale.setScalar(.001),r.renderOrder=1,P.add(r),{c:e,m:r}}function an(t){let n=rn(t,1);for(W.splice(1,0,n);W.length>e.cfg.game.magSize;){let t=W.pop();t.m.getWorldPosition(ft),e.burst(ft,fg[t.c],4,1,.02),P.remove(t.m)}return h.ringPulse=1,n}h.spawnAmmo=(t,n)=>{let r=t.x-b.x,i=t.z-b.z,a=Math.hypot(r,i)||1;r/=a,i/=a;for(let a=0;a<n;a++){let n=_.pickColor(),o=new J(D,x_[n]);o.position.copy(t),e.add(o);let s=(a%2?1:-1)*(2.5+Math.random()*1.8),c=.5+Math.random()*2;st.push({m:o,c:n,t:0,floor:u.support(t.x,t.z,t.y,.3).y+.15,v:new N(r*c-i*s,2.5+Math.random()*2,i*c+r*s)})}},h.catchBall=(t,n)=>{let r=e.cfg.game;an(t).kept=!0,xe=r.catchSlowTime,g.add(r.meterCatch),h.addScore(5),s.pop(ft.copy(n).lerp(tn(0,.2,-3),.7),fg[t],`CATCH!`,1.5,.6,3),e.burst(n,fg[t],20,5,.12),e.flash(pg[t],.14,.25),f.catch()};let on=()=>ir.isCampaign()?Q(`lvlOver`,ir.st.level+1):Q(`over`,ct[0],ct[1]);h.hurt=t=>{let n=e.cfg.game;return ge>0||h.dashInv>0||C.busy()||e.state!==`play`||h.cine||E.state.over?!1:(pe=Math.max(0,pe-1),ge=n.invulnTime,l.hurt(),function(e,t){if(!(!e||Eg.shake<=0))try{navigator.vibrate?.(t)}catch{}}(m.on,60),ir.onHurt(),e.flash(`#ff2020`,.12,.25),e.shake(.3,.3),h.roll(.06),e.hitstop(.08),f.hurt(),e.popText(Q(`hit`,pe),tn(0,0,-1.5),`#ff6060`,.9,5),pe<=0&&!e.debug.god&&f.lose(),pe<=0&&E.active()?e.debug.god||E.gameOver():pe<=0&&(ct=[me,he],e.gameOver(on())),!0)},h.pitDamage=()=>{ge=0,h.dashInv=0,f.pit(),h.hurt(null),e.toast(Q(`pit`)),ge=Math.max(ge,e.cfg.game.pitInvuln),h.dashInv=Math.max(h.dashInv,e.cfg.game.pitInvuln);for(let e of h.robots){if(e.type===`part`)continue;let t=e.g.position.x-b.x,n=e.g.position.z-b.z,r=Math.hypot(t,n)||1;r>7||(e.kv.x=t/r*16,e.kv.z=n/r*16,e.stun=1.4,e.cool=Math.max(e.cool,2),e.type===`drone`&&(e.mode===`warn`||e.mode===`dive`)?e.mode=`rise`:e.type===`thrower`&&S.dropHeld(e))}for(let t=S.shots.length-1;t>=0;t--)S.shots[t].m.position.distanceTo(ft.set(b.x,b.y+1,b.z))<9&&(e.scene.remove(S.shots[t].m),S.shots.splice(t,1));h.ring(ft.set(b.x,b.y+.3,b.z),7)};let sn=new N,ln=new N,un=new N,dn=new N,fn=new N,pn=new N;function mn(){return n.rotation.set(p.pitch,p.yaw,0),n.position.set(b.x,yt(),b.z),n.updateMatrixWorld(!0),ne.getWorldPosition(pt),n.getWorldPosition(mt),ht.set(0,0,-1).applyQuaternion(n.quaternion).multiplyScalar(40).add(mt),sn.subVectors(ht,pt).normalize(),function(t){let r=e.cfg.game;if(ut.used=!1,r.aimAssist!==`on`)return t;let i=A.degToRad(m.on?r.assistTouch:r.assistMouse),a=m.on?r.assistTouchPull:r.assistMousePull;ln.set(0,0,-1).applyQuaternion(n.quaternion);let o=null,s=i;for(let e=0;e<h.robots.length;e++){let t=h.robots[e];for(let n=0;n<t.chain.length;n++){if(t.chain[n].c<0)continue;_.toWorld(t,0,_.slotY(t,n),t.cz,un),pn.copy(un).sub(mt);let r=pn.length();if(r>32||r<1)continue;let i=Math.max(0,ln.angleTo(pn)-Math.atan(.15/r));i<s&&(s=i,o={ri:e,i:n,p:un.clone(),d:r})}}if(!o||!u.los(mt,o.p))return t;let c=pn.copy(o.p).sub(pt).dot(t);return dn.copy(pt).addScaledVector(t,c).distanceTo(o.p)<.25||(dn.copy(mt).addScaledVector(ln,o.d).sub(o.p),dn.clampLength(0,.09).add(o.p),fn.copy(t),pn.copy(dn).sub(pt).normalize(),t.lerp(pn,a).normalize(),Object.assign(ut,{used:!0,angle:+A.radToDeg(s).toFixed(2),robot:o.ri,ball:o.i})),t}(sn)}function hn(t,n){let r=t.p.clone(),i=r.clone().addScaledVector(t.v,n),a=Math.max(1,Math.ceil(r.distanceTo(i)/.12)),o=new N;for(let n=1;n<=a;n++){if(o.lerpVectors(r,i,n/a),u.blocked(o))return e.burst(o,fg[t.c],6,3,.1),!0;let s=_.testProjectile(o);if(s){let e=_.toWorld(s.r,s.local.x,s.local.y,s.local.z,new N);return t.lastResult=_.insertBall(s.r,s.idx,t.wild?xt.pick(s.r,s.idx):t.c,e,s.local),!0}}return t.p.copy(i),t.age+=n,t.m.position.copy(i).addScaledVector(t.off,Math.max(0,1-t.age/.09)),!1}let gn=new N;function _n(){let e=mn();for(let t=.2;t<46;t+=.12){if(gn.copy(pt).addScaledVector(e,t),u.blocked(gn))return null;let n=_.testProjectile(gn);if(n)return n}return null}function vn(t=!1){if(e.state!==`play`||W.length===0||C.busy()||!t&&_e>0)return!1;let n=e.cfg.game,r=mn().clone();ut.used&&ut.count++;let i=W.shift();i.m.getWorldPosition(gt),P.remove(i.m);let a=xt.on(),o=new J(O,a?xt.mats[0]:x_[i.c]);return o.position.copy(gt),e.add(o),ot.push({p:pt.clone(),v:r.multiplyScalar(n.ballSpeed*(g.over()?1.25:1)),c:i.c,wild:a,m:o,life:3,off:gt.clone().sub(pt),age:0}),W.push(rn(_.pickColor(),W.length+1)),_e=n.fireDelay*(g.over()?n.overdriveFire:1),be=1,Se+=n.recoilKick*(g.over()?.5:1),Ce=.06,re.color.setHex(fg[i.c]),h.ringPulse=Math.max(h.ringPulse,.6),e.shake(.02,.06),f.shot(),!0}function yn(){S.spawnWave(me),ye=1.4,e.message(Q(`wave`,me)),W.forEach(e=>{e.kept||(e.c=_.pickColor())})}let bn=document.createElement(`div`);bn.style.cssText=`position:fixed;inset:0;pointer-events:none;overflow:hidden`,document.body.appendChild(bn);let xn=[],Sn=new N,Cn=matchMedia(`(pointer:coarse)`).matches,wn={acc:0,n:0,fps:60,good:0,max:Math.min(devicePixelRatio,Cn?1.5:2),pr:Math.min(devicePixelRatio,Cn?1.5:2)};function Tn(t){wn.pr=h3(t,.5,wn.max),e.renderer.setPixelRatio(wn.pr),e.renderer.setSize(innerWidth,innerHeight)}let er={sim:null,label:``,col:``,robot:-1,idx:-1},tr=0;function rr(e,t,r){let i=e.distanceTo(n.position);return h3((i-.7)/.8,0,1)*Math.min(1,i*r/t)}let ir=h.flow=function(e){let{kit:t,world:n,chain:r,enemies:i,sfx:a}=e,o=function(){let e={unlocked:1,stars:[0,0,0,0,0],score:[0,0,0,0,0]};try{let t=JSON.parse(localStorage.getItem(a3)||`null`);t&&typeof t==`object`&&(e.unlocked=o3(Number(t.unlocked)||1,1,S0.length),Array.isArray(t.stars)&&(e.stars=e.stars.map((e,n)=>Number(t.stars[n])||0)),Array.isArray(t.score)&&(e.score=e.score.map((e,n)=>Number(t.score[n])||0)))}catch{e.unlocked=1}return e}(),s=()=>{try{localStorage.setItem(a3,JSON.stringify(o))}catch{return!1}return!0},c=new URLSearchParams,l={mode:`campaign`,level:o3((Number(c.get(`level`))||(o.stars[S0.length-1]?1:o.unlocked))-1,0,S0.length-1),loaded:-1,stage:1,phase:`play`,group:0,t:0,hurts:0,score:0,clearT:0,paused:!1,sandbox:!1,slow:1,slowT:0,msgT:0,result:null},u=()=>l.mode===`campaign`,d=()=>S0[l.level],f=(e=l.level)=>Q(`levelNames`)[e];function p(t){let r=e.player,i=n.A-2,a=(e,t)=>Math.hypot(e-r.x,t-r.z);if(a(t.x,t.z)>=8)return t;let o=t,s=a(t.x,t.z);for(let[e,r]of[[-t.x,t.z],[t.x+11,t.z],[t.x-11,t.z],[t.x,t.z-6],[-t.x-8,t.z],[-t.x+8,t.z]])if(!(Math.abs(e)>i||Math.abs(r)>i||!n.clearOf(e,r,0,1)||a(e,r)<=s)&&(o={x:e,z:r},(s=a(e,r))>=8))break;return o}function m(){let a=d().groups[l.group];(function(e){let a=t.cfg.game;for(let o of e.list){let e=o.speed??a.robotSpeed*(d().pace??1)*t.randRange(.9,1.1),s=o.colors??r.genChain(o.len,!!o.bomb,d().pal),c=0,u=null,f=p(o);if(o.type===`drone`)c=6;else{let e=n.support(f.x,f.z,30,.2);c=Math.max(0,e.y),u=e.solid&&e.solid.kind!==`mover`&&e.solid.kind!==`bouncer`?e.solid:null}let m=i.make(o.type,{x:f.x,y:c,z:f.z},s,{zone:u,flank:t.randRange(-.9,.9),instant:l.group===0});m.speed=e,o.calm&&(m.calm=!0,m.stunned=!1)}})(a),a.crate&&e.rainbow.spawn(a.crate[0],Math.max(0,n.support(a.crate[0],a.crate[1],6,.3).y),a.crate[1]),l.group++}let h=!1;function g(e){l.msgT=e}let _=()=>l.paused||l.phase===`card`||l.phase===`final`||!!e.endless?.state.over;function v(){let{grade:t,stars:n,list:r}=r3(e,l.level,d().par,l.t,l.hurts),i=e.getScore();l.result={level:l.level,grade:t,goals:r,stars:n,score:i,time:l.t,hurts:l.hurts},o.stars[l.level]=Math.max(o.stars[l.level],n),o.score[l.level]=Math.max(o.score[l.level],i),o.unlocked=Math.max(o.unlocked,Math.min(S0.length,l.level+2)),s(),a.win(),l.level===S0.length-1?(l.phase=`final`,l.stage=1,l.loaded=-1,E.final(l.result,o)):(l.phase=`card`,E.card(l.result)),document.exitPointerLock?.()}function y(e){l.left=!0,l.level=o3(e,0,S0.length-1),l.stage=1,l.loaded=-1,t.cfg.game.mode=`campaign`,t.restart(),t.input.inject(`Tap`)}let b=()=>y(l.level+1),x=()=>y(l.level),S=()=>{t.cfg.game.mode=`campaign`,o.unlocked=Math.max(1,o.unlocked),y(0)},C=0;function w(){if(!u()||l.phase!==`play`||l.sandbox||t.state!==`play`)return null;let n=e.player,a=r.stats,o=e.hook.stats,s=i.stats;if(l.level===0)return a.pops?!a.booms&&e.robots.some(e=>e.chain.some(e=>e.c<0))?{key:`hBomb`}:!e.counters.swaps&&e.swapHelps()?{key:`hSwap`}:null:{key:`hShoot`,gesture:!0};if(l.level===1)return n.z>9&&!e.robots.length||n.z>9&&l.t<12?{key:`hJump`}:n.z>-1.6&&n.z<5.8&&l.group>=2&&e.robots.length<=1?{key:`hDash`}:null;if(l.level===2)return o.punches?!o.released&&n.z>-6&&l.group>=2?{key:`hHook`}:null:{key:`hCable`};if(l.level===3)return e.robots.some(e=>e.type===`drone`&&(e.mode===`warn`||e.mode===`dive`))?{key:`hDrone`}:!s.caught&&e.robots.some(e=>e.type===`thrower`&&!e.stunned)?{key:`hCatch`}:null;let c=e.boss.info();return!c.active||c.dead?null:c.stage===1?{key:`hBoss1`}:c.stage===2?{key:c.plates.some(e=>e.ready)?`hPlate`:`hBoss2`}:{key:c.parts.some(e=>e.ready)?`hFinal`:`hBoss3`}}let T={st:l,progress:o,mapName:function(){let e=c.get(`map`)??(c.get(`mode`)===`endless`&&!l.left?`endless`:null);return l.mode=e||t.cfg.game.mode===`waves`?`waves`:`campaign`,u()?d().map:e||t.cfg.game.map},begin:function(){l.banner=null,E.closeAll(),Object.assign(l,{phase:`play`,group:0,t:0,hurts:0,score:0,clearT:0,paused:!1,sandbox:!1,slow:1,slowT:0,msgT:0,result:null}),e.boss.clear();let n=!u()&&e.world.name===`endless`;if(e.sky.setSpread(n?1.55:1),!u()){let r=n?v0.endless:v0.dusk;b1(t.scene,r),e.sky.setStops(r.sky);return}let r=d();l.loaded!==l.level&&(l.stage=1),l.loaded=l.level,b1(t.scene,v0[r.mood]),e.sky.setStops(v0[r.mood].sky);let i=`${Q(`levelWord`,l.level+1)} · ${f()}`;l.banner=h?i:`${Q(`title`)}
${i}`,g(h?1.5:2.4),h=!0,r.boss?e.boss.build(l.stage):m(),l.level===0?(e.look.yaw=0,e.look.pitch=-.12):l.level===2?e.look.pitch=-.05:r.boss&&(e.look.pitch=.2)},update:function(t){if(!u()||l.sandbox||l.phase!==`play`)return;l.t+=t;let n=d();if(n.boss){e.boss.state.dead&&e.boss.state.dying<=0&&v();return}let i=e.robots.length;if(l.group<n.groups.length){let t=n.groups[l.group],r=e.player;(t.area?r.x>=t.area[0]&&r.x<=t.area[1]&&r.z>=t.area[2]&&r.z<=t.area[3]&&r.grounded:i<=(t.left??1))&&m()}else i===0&&!r.pending()&&!e.hook.busy()&&(l.clearT+=t,l.clearT>1.1&&v())},frame:function(n){l.banner&&t.state===`play`&&(t.message(l.banner),l.banner=null),l.msgT>0&&l.msgT<2.1&&e.chain.stats.pops>0&&l.level===0&&u()&&(l.msgT=Math.min(l.msgT,.05)),l.msgT>0&&t.state===`play`&&(l.msgT-=n,l.msgT<=0&&t.message(``)),E.frame(n)},halted:_,timeScale:function(e){return l.slowT<=0?1:(l.slowT-=e,l.slow)},slowMo:function(e,t){l.slow=e,l.slowT=t},togglePause:function(n){if(l.phase===`card`||l.phase===`final`||e.endless?.state.over||t.state!==`play`)return;let r=n??!l.paused;r===l.paused||performance.now()-C<250||(C=performance.now(),l.paused=r,e.release(),r?(document.exitPointerLock?.(),E.pause(o,l)):E.closeAll())},next:b,retry:x,go:y,endless:function(){t.cfg.game.mode=`waves`,t.cfg.game.map=`endless`,l.left=!1,t.restart(),t.input.inject(`Tap`)},campaign:S,wipe:function(){Object.assign(o,{unlocked:1,stars:S0.map(()=>0),score:S0.map(()=>0)}),s(),e.endless.wipe(),e.tutor.again(),y(0)},hint:w,goal:function(){if(!u()||l.phase!==`play`||l.sandbox)return null;let t=d().groups[l.group];return!t?.area||e.robots.length?null:new N(0,1.6,(t.area[2]+t.area[3])/2)},complete:v,onHurt:()=>{l.hurts++},messageFor:g,levelName:f,isCampaign:u,get stage(){return l.stage},set stage(e){l.stage=e},palette:()=>d().pal??[0,1,2,3,4],briefing:()=>u()&&l.phase===`play`&&!l.sandbox&&l.t>0&&l.t<6?((e,t,n)=>r3(e,t,n,0,0).list.map(e=>i3(e)).join(`  ·  `))(e,l.level,d().par):``,sandbox:()=>{l.sandbox=!0,e.boss.clear(),e.zones.reset()},remaining:()=>u()&&!d().boss?e.robots.length+d().groups.slice(l.group).reduce((e,t)=>e+t.list.length,0):e.robots.length,info:()=>({mode:l.mode,level:l.level+1,stage:l.stage,phase:l.phase,group:l.group,groups:u()?d().groups.length:0,time:+l.t.toFixed(2),hurts:l.hurts,paused:l.paused,sandbox:l.sandbox,unlocked:o.unlocked,stars:o.stars,result:l.result,hint:w()?.key??null})},E=function(e,t){let{kit:n}=e,r=(e,t,n=``,r=`div`)=>{let i=document.createElement(r);return e&&(i.id=e),t&&(i.className=t),i.innerHTML=n,document.body.appendChild(i),i},i=document.createElement(`style`);i.textContent=`
.ov{position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;background:radial-gradient(#14101f55 1.5px,transparent 2px) 0 0/9px 9px,#14101fa8;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);font:900 16px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
.ov.on{display:flex}
.ov .box{display:flex;flex-direction:column;align-items:center;gap:12px;background:#fff4c2;border:5px solid #14101f;border-radius:24px;box-shadow:8px 10px 0 #14101f;padding:18px 34px 22px;min-width:min(380px,80vw);max-height:92vh;overflow:auto;animation:ovin .25s cubic-bezier(.2,1.6,.5,1)}
@keyframes ovin{from{transform:scale(.6) rotate(-4deg)}to{transform:scale(1) rotate(0)}}
.ov h2{margin:0;font:italic 900 30px/1.1 Impact,"Arial Black",system-ui,sans-serif;letter-spacing:1px;background:#ffe600;border:4px solid #14101f;border-radius:14px;padding:4px 18px;transform:rotate(-2deg);text-align:center}
.ov .lose{margin:0;max-width:360px;text-align:center;font-size:17px;line-height:1.3}
.ov .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.ov button{font:900 18px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;background:#25d8ff;border:4px solid #14101f;border-radius:16px;box-shadow:4px 5px 0 #14101f;padding:9px 22px;cursor:pointer;min-height:46px}
.ov button.alt{background:#fff}
.ov button.hot{background:#ff8a2a}
.ov button:active{transform:translate(3px,4px);box-shadow:1px 1px 0 #14101f}
.ov button:disabled{background:#c9c2b0;opacity:.6;cursor:default}
.ov .grade{font:italic 900 96px/0.95 Impact,"Arial Black",system-ui,sans-serif;-webkit-text-stroke:8px #14101f;paint-order:stroke fill;text-shadow:5px 6px 0 #14101f;animation:gr .45s .15s both cubic-bezier(.2,2,.4,1)}
@keyframes gr{from{transform:scale(3) rotate(20deg);opacity:0}to{transform:scale(1) rotate(-6deg);opacity:1}}
.ov .stars{font-size:38px;line-height:1;letter-spacing:6px}
.ov .stars span{-webkit-text-stroke:5px #14101f;paint-order:stroke fill;color:#fff}
.ov .stars span.on{color:#ffcf3f}
.ov .stats{display:flex;gap:10px}
.ov .stat{display:flex;flex-direction:column;align-items:center;background:#fff;border:3px solid #14101f;border-radius:12px;padding:4px 14px;min-width:86px}
.ov .stat small{font-size:10px;text-transform:uppercase;opacity:.65}
.ov .stat b{font-size:24px}
.ov .goals{display:flex;flex-direction:column;gap:5px;min-width:300px}
.ov .goal{display:flex;align-items:center;gap:10px;background:#fff;border:3px solid #14101f;border-radius:11px;padding:3px 12px}
.ov .goal i{font-style:normal;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;border:3px solid #14101f;background:#ff6a7a}
.ov .goal.ok i{background:#25d868}
.ov .goal span{flex:1;text-align:left}
#goals{position:fixed;left:50%;bottom:calc(9% + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:5;pointer-events:none;display:none;width:max-content;max-width:min(640px,60vw);text-align:center;background:#fff4c2;border:3px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:4px 14px;font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
.ov .lv{width:66px;height:62px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:22px}
.ov .lv small{font-size:11px;line-height:1;letter-spacing:1px}
.ov .lv.cur{background:#ffe600}
#final .box{background:linear-gradient(#ffe600,#ff9a3a)}
#final h2{background:#fff;font-size:38px}
#final .big{font:italic 900 74px/1 Impact,"Arial Black",system-ui,sans-serif;color:#fff;-webkit-text-stroke:9px #14101f;paint-order:stroke fill;text-shadow:5px 6px 0 #14101f}
#pauseBtn{position:fixed;left:calc(102px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));z-index:30;width:36px;height:30px;border-radius:9px;border:3px solid #14101f;background:#fff4c2;box-shadow:2px 3px 0 #14101f;font:900 13px system-ui;color:#14101f;cursor:pointer;padding:0}
#hintPl{position:fixed;left:50%;top:21%;transform:translate(-50%,-50%);z-index:6;pointer-events:none;display:none;max-width:min(520px,60vw);text-align:center;background:#fff;border:4px solid #14101f;border-radius:14px;box-shadow:4px 5px 0 #14101f;padding:6px 16px;font:900 17px/1.25 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#gest{position:fixed;left:50%;top:64%;margin-left:-23px;z-index:6;pointer-events:none;display:none;width:46px;height:66px;border:5px solid #14101f;border-radius:23px;background:#fff;box-shadow:4px 5px 0 #14101f}
#gest i{position:absolute;left:0;top:0;width:18px;height:26px;border-radius:18px 0 0 0;background:#ff2d4a;border-right:4px solid #14101f;border-bottom:4px solid #14101f;animation:gclick .7s infinite}
#gest.tap{box-sizing:border-box;left:auto;top:auto;margin:0;right:calc(14px + env(safe-area-inset-right));bottom:calc(20px + env(safe-area-inset-bottom));width:calc(clamp(52px,11vmin,76px)*1.55);height:calc(clamp(52px,11vmin,76px)*1.55);border-radius:50%;border:7px solid #ffe600;background:none;box-shadow:0 0 0 4px #14101f,inset 0 0 0 4px #14101f;animation:gtap .5s infinite alternate}
#gest.tap i{display:none}
@keyframes gclick{0%,45%{opacity:1}55%,100%{opacity:.1}}
@keyframes gtap{from{transform:scale(1.14)}to{transform:scale(.92)}}
#boss{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);z-index:5;pointer-events:none;display:none;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:1px 8px;width:min(420px,44vw);font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#boss b{background:#ff2d4a;color:#fff4c2;border:3px solid #14101f;border-radius:9px;padding:0 12px;box-shadow:2px 3px 0 #14101f;white-space:nowrap}
#boss .segs{display:flex;gap:4px;width:100%;order:3}
#boss .seg{flex:1;height:13px;background:#fff4c2;border:3px solid #14101f;border-radius:7px;box-shadow:2px 3px 0 #14101f;overflow:hidden}
#boss .seg i{display:block;height:100%;background:#ff2d4a}
#boss .pips{display:flex;gap:9px;order:2}
#boss .pips span{display:flex;gap:2px}
#boss .pips u{width:11px;height:11px;border-radius:50%;border:2px solid #14101f;background:#57506a;box-shadow:1px 2px 0 #14101f}
#boss .pips u.on{background:#fff04a}
body.boss #combo{top:calc(56px + env(safe-area-inset-top))}
#warn{position:fixed;inset:0;pointer-events:none;z-index:3;display:none;box-shadow:inset 0 -60px 70px -10px #ff1a2acc,inset 0 0 0 7px #ff1a2a;animation:blink .18s infinite alternate}
#warn b{position:absolute;left:50%;bottom:22%;transform:translateX(-50%);background:#ff1a2a;color:#fff;border:4px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:3px 16px;font:italic 900 22px Impact,"Arial Black",system-ui,sans-serif;white-space:nowrap}
.ov .title{font-size:44px;-webkit-text-stroke-width:8px}
.ov .set{display:grid;grid-template-columns:auto 110px auto 110px;gap:4px 10px;align-items:center;font-size:13px}
.ov input[type=range]{width:110px;accent-color:#ff8a2a;height:22px;margin:0;cursor:pointer}
#muteBtn{position:fixed;left:calc(146px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));z-index:30;width:36px;height:30px;border-radius:9px;border:3px solid #14101f;background:#fff4c2;box-shadow:2px 3px 0 #14101f;font:900 14px system-ui;color:#14101f;cursor:pointer;padding:0}
#muteBtn.off{background:#ff8a2a;text-decoration:line-through}
body.cine #muteBtn{visibility:hidden}
@media (max-height:480px){.ov .title{font-size:28px;-webkit-text-stroke-width:6px}.ov .set{font-size:11px;gap:0 8px}.ov input[type=range]{height:18px}}
#goMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);background:#25d868;border:4px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:3px 14px;font:italic 900 20px Impact,"Arial Black",system-ui,sans-serif;color:#14101f;white-space:nowrap}
body.cine #goals,body.cine #cg,body.cine #combo,body.cine #boss,body.cine #hintPl,body.cine #pauseBtn,body.cine #lang,body.cine #touch,body.cine #gear,body.cine #full,body.cine .pop,body.cine #over,body.cine #toast{visibility:hidden}
@media (max-height:480px){
.ov .box{gap:5px;padding:6px 24px 10px}
.ov .goals{gap:3px;font-size:12px}
.ov .goal{padding:0 10px;border-width:2px}
.ov .goal i{width:15px;height:15px;line-height:15px;border-width:2px;font-size:11px}
#card .stats{display:none}
#goals{font-size:11px;max-width:46vw;bottom:4px;padding:2px 9px;border-width:2px}
.ov h2{font-size:21px}
#final h2{font-size:24px}
.ov .grade{font-size:56px}
#final .big{font-size:42px}
.ov .stars{font-size:26px}
.ov .stat b{font-size:18px}
.ov button{font-size:15px;min-height:38px;padding:5px 16px}
.ov .lv{width:52px;height:46px;font-size:17px;padding:0}
#hintPl{font-size:13px;top:24%;max-width:46vw;padding:3px 11px;border-width:3px}
#boss{width:36vw;font-size:11px}
#boss .seg{height:10px;border-width:2px}
#boss{width:30vw;top:calc(3px + env(safe-area-inset-top))}
#boss b{font-size:10px;padding:0 8px;border-width:2px}
#boss .seg{height:7px}
#boss .pips{gap:6px}
#boss .pips u{width:7px;height:7px;border-width:1px}
body.boss #combo{left:auto;transform:none;right:calc(8px + env(safe-area-inset-right));top:calc(52px + env(safe-area-inset-top));width:104px;font-size:10px}
body.boss #combo .bar{height:7px;border-width:2px}
body.boss #hintPl{top:auto;bottom:calc(6px + env(safe-area-inset-bottom));transform:translateX(-50%);font-size:11px;max-width:40vw;padding:1px 9px}
#warn b{font-size:17px;bottom:30%}
}
`,document.head.appendChild(i);let a=r(`pause`,`ov`),o=r(`card`,`ov`),s=r(`final`,`ov`),c=r(`pauseBtn`,``,`II`,`button`),l=r(`muteBtn`,``,`♪`,`button`);l.addEventListener(`click`,()=>{l.blur(),e_(`mute`,!Eg.mute),l.classList.toggle(`off`,Eg.mute),e.sfx.ui()}),l.classList.toggle(`off`,Eg.mute);let u=r(`hintPl`),d=r(`gest`,``,`<i></i>`),f=r(`boss`,``,`<b></b><div class="segs"><div class="seg"><i></i></div><div class="seg"><i></i></div><div class="seg"><i></i></div></div><div class="pips"></div>`),p=r(`warn`,``,`<b></b>`),m=r(`goMk`),h=r(`goals`),g=e=>{e.stopPropagation()};[a,o,s,c,l].forEach(e=>{e.addEventListener(`mousedown`,g),e.addEventListener(`pointerup`,g)}),c.addEventListener(`click`,()=>{c.blur(),e.sfx.ui(),t.togglePause()}),a.addEventListener(`input`,e=>{let t=e.target.dataset.s;t&&e_(t,Number(e.target.value))}),a.addEventListener(`change`,t=>{t.target.dataset.s&&(e.sfx.ui(),t.target.blur())});let _=0,v=[],y=null,b=``,x=0,S=null,C={resume:()=>t.togglePause(!1),retry:()=>t.retry(),next:()=>t.next(),endless:()=>t.endless(),campaign:()=>t.campaign(),tutor:()=>{e.tutor.again(),n.toast(Q(`tutorReset`))},ask:()=>j(...v),keep:()=>{A(...v),_=performance.now()},wipe:()=>t.wipe()};[a,o,s].forEach(n=>n.addEventListener(`click`,n=>{let r=n.target.closest(`button`);!r||r.disabled||performance.now()-_<350||(r.blur(),e.sfx.ui(),r.dataset.lv===void 0?C[r.dataset.a]?.():t.go(Number(r.dataset.lv)))}));let w=(e,t,n=``)=>`<button type="button" class="${n}" data-a="${e}">${t}</button>`,T=e=>`<div class="stars">${[0,1,2].map(t=>`<span class="${t<e?`on`:``}">★</span>`).join(``)}</div>`,E=(e,t)=>`<div class="stat"><small>${e}</small><b>${t}</b></div>`,D={S:`#ffcf3f`,A:`#25d868`,B:`#25d8ff`,C:`#ff8a9a`};function O(e,t){[a,o,s].forEach(t=>t.classList.toggle(`on`,t===e)),e&&(e.innerHTML=t),y!==e&&(_=performance.now()),y=e}let k=(e,t)=>`<span>${Q(t)}</span><input type="range" min="0" max="1" step="0.05" value="${Eg[e]}" data-s="${e}">`;function A(e,t){v=[e,t],S=()=>A(e,t);let n=S0.map((n,r)=>`<button type="button" class="lv ${t.mode===`campaign`&&r===t.level?`cur`:`alt`}" data-lv="${r}" ${r<e.unlocked?``:`disabled`}>${r<e.unlocked?r+1:`🔒`}<small>${`★`.repeat(e.stars[r])}</small></button>`).join(``);O(a,`<div class="box"><div class="title">${Q(`title`).replace(/ (.+)/,` <i>$1</i>`)}</div><h2>${Q(`paused`)}</h2><div class="row">${w(`resume`,Q(`resume`))}${w(`retry`,Q(`retry`),`alt`)}</div><div class="row">${n}</div><div class="set">${k(`music`,`sMusic`)}${k(`sfx`,`sSfx`)}${k(`shake`,`sShake`)}${k(`flash`,`sFlash`)}</div><div class="row">${w(`tutor`,Q(`tutorAgain`),`alt`)}${w(`ask`,Q(`wipe`),`alt`)}</div><div class="row">${t.mode===`waves`?w(`campaign`,Q(`campaign`),`hot`):w(`endless`,Q(`endless`),`hot`)}</div></div>`)}function j(e,t){S=()=>j(e,t),O(a,`<div class="box"><h2>${Q(`wipeAsk`)}</h2><p class="lose">${Q(`wipeText`)}</p><div class="row">${w(`keep`,Q(`wipeNo`))}${w(`wipe`,Q(`wipeYes`),`hot`)}</div></div>`),_=performance.now()}function M(e){S=()=>M(e),O(o,`<div class="box"><h2>${Q(`levelDone`,e.level+1)}</h2><div class="grade" style="color:${D[e.grade]}">${e.grade}</div>${T(e.stars)}${(e=>`<div class="goals">${e.map(e=>`<div class="goal ${e.ok?`ok`:``}"><i>${e.ok?`✓`:`✗`}</i><span>${i3(e)}</span><b>${e.value}</b></div>`).join(``)}</div>`)(e.goals)}<div class="stats">${E(Q(`sScore`),e.score)}</div><div class="row">${w(`retry`,Q(`retry`),`alt`)}${w(`next`,Q(`next`),`hot`)}</div></div>`)}function P(e,t){S=()=>P(e,t);let n=t.score.reduce((e,t)=>e+t,0),r=t.stars.reduce((e,t)=>e+t,0);O(s,`<div class="box"><h2>${Q(`victory`)}</h2><div class="big">${n}</div><div class="stats">${E(Q(`sStars`),`${r}/15`)}${E(Q(`sBoss`),e.grade)}${E(Q(`sTime`),(e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`)(e.time))}</div>${T(e.stars)}<div class="row">${w(`campaign`,Q(`playAgain`),`alt`)}${w(`endless`,Q(`endless`),`hot`)}</div></div>`)}addEventListener(`keydown`,e=>{e.code===`Escape`?t.togglePause():(e.code===`Enter`||e.code===`Space`)&&y===o&&performance.now()-_>600&&(e.preventDefault(),t.next())});let F=!1;document.addEventListener(`pointerlockchange`,()=>{let e=!!document.pointerLockElement;F&&!e&&!t.halted()&&n.state===`play`&&t.togglePause(!0),F=e});let I=new N,ee=``;return{pause:A,card:M,final:P,closeAll:function(){S=null,O(null,``)},frame:function(){let r=e.touch.on,i=n.state===`play`&&!t.halted()&&!e.portrait();ee!==document.documentElement.lang&&(ee=document.documentElement.lang,b=``,S?.()),c.style.display=y||e.portrait()?`none`:`block`,l.style.display=e.portrait()?`none`:`block`,l.style.zIndex=y?1600:30;let a=i&&!e.tutor.active()?t.briefing():``;h.style.display=a?`block`:`none`,a&&h.textContent!==a&&(h.textContent=a);let o=i&&!e.tutor.active()?t.hint():null,s=o?`${o.key}|${r}|${ee}`:``;s!==b&&(b=s,x=performance.now(),u.textContent=o?Q(o.key,r):``,u.style.display=o?`block`:`none`),d.style.display=o?.gesture?`block`:`none`,d.classList.toggle(`tap`,r);let g=i?e.boss.bar():null;o&&(u.style.display=g&&performance.now()-x>3200||document.querySelector(`#msgBox.logo`)?.style.display===`flex`?`none`:`block`),f.style.display=g?`flex`:`none`,document.body.classList.toggle(`boss`,!!g);let _=document.getElementById(`combo`);if(_&&(_.style.top=g&&innerHeight>480?`${Math.ceil(f.getBoundingClientRect().bottom)+8}px`:``),g){let t=g.mini?e.endless.name():`${Q(`bossName`)} · ${g.stage}/3`;f.firstChild.textContent!==t&&(f.firstChild.textContent=t);let n=g.pips.map(e=>`<span>${Array.from({length:e.max},(t,n)=>`<u class="${n<e.n?`on`:``}"></u>`).join(``)}</span>`).join(``);f.lastChild.dataset.v!==n&&(f.lastChild.dataset.v=n,f.lastChild.innerHTML=n),f.querySelectorAll(`.seg i`).forEach((e,t)=>{e.style.width=`${g.f[t]*100}%`,e.parentNode.style.display=g.mini&&t!==g.stage-1?`none`:``})}let v=i&&e.zones.threat();p.style.display=v?`block`:`none`,v&&(p.firstChild.textContent=Q(`warnZone`,r));let C=i?t.goal():null;if(m.style.display=C?`block`:`none`,C){I.copy(C).applyMatrix4(e.cam.matrixWorldInverse);let t=I.z>-.5;I.applyMatrix4(e.cam.projectionMatrix);let n=t?0:Math.max(-.8,Math.min(.8,I.x)),r=t?-.55:Math.max(-.5,Math.min(.35,I.y));m.style.left=`${(n+1)/2*innerWidth}px`,m.style.top=`${(1-r)/2*innerHeight}px`,m.textContent=Q(t?`goBack`:`goOn`)}},get open(){return y?.id??null}}}(e,T);return T.menu=E,T.maps=hy,T}(h),ar=h.tutor=function(e,t){let{kit:n,world:r,cam:i,look:a,sfx:o}=e,s=document.createElement(`style`);s.textContent=`
#tut{position:fixed;inset:0;z-index:9;pointer-events:none;display:none}
#tut svg{position:absolute;inset:0;width:100%;height:100%}
#tut circle{fill:none;stroke:#ffe600;stroke-width:6;animation:tutp .45s infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes tutp{from{transform:scale(1)}to{transform:scale(1.14)}}
#tutText{position:fixed;left:50%;top:18%;transform:translate(-50%,-50%);z-index:11;pointer-events:none;display:none;width:max-content;max-width:min(620px,70vw);text-align:center;background:#ffe600;border:5px solid #14101f;border-radius:18px;box-shadow:5px 6px 0 #14101f;padding:9px 22px;font:900 22px/1.2 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#tutKey{position:fixed;left:50%;bottom:14%;transform:translateX(-50%);z-index:11;pointer-events:none;display:none;flex-direction:column;align-items:center;gap:6px;font:900 30px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#tutKey kbd{font:inherit;background:#fff;border:5px solid #14101f;border-radius:16px;box-shadow:0 8px 0 #14101f;padding:10px 30px;min-width:70px;text-align:center;white-space:nowrap;animation:tutk .4s infinite alternate}
#tutKey .ms{width:62px;height:90px;border:5px solid #14101f;border-radius:31px;background:#fff;box-shadow:0 8px 0 #14101f;position:relative;overflow:hidden;animation:tutk .4s infinite alternate}
#tutKey .ms::before{content:"";position:absolute;left:0;top:0;width:28px;height:38px;background:#ff2d4a;border-right:4px solid #14101f;border-bottom:4px solid #14101f}
@keyframes tutk{from{translate:0 0}to{translate:0 6px}}
#tutSkip{position:fixed;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:1101;display:none;font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;background:#fff4c2;border:3px solid #14101f;border-radius:10px;padding:4px 14px;cursor:pointer}
body.tut #touch .tb{opacity:.12;animation:none}
body.tut #touch .tb.tut{opacity:1;background:#ffe600;border-color:#14101f;color:#14101f;box-shadow:0 0 0 6px #fff,0 0 0 11px #14101f,0 0 30px 14px #ffe600;animation:tutb .4s infinite alternate}
@keyframes tutb{from{scale:1}to{scale:1.14}}
body.tut #hintPl,body.tut #gest,body.tut #goMk,body.tut #goals,body.tut .pop{visibility:hidden}
@media (max-height:480px){#tutText{font-size:15px;top:20%;max-width:52vw;padding:5px 12px;border-width:3px}#tutSkip{font-size:11px}}
`,document.head.appendChild(s);let c=(e,t=``,n=`div`)=>{let r=document.createElement(n);return r.id=e,r.innerHTML=t,document.body.appendChild(r),r},l=c(`tut`,`<svg><path fill="#14101f" fill-opacity=".62" fill-rule="evenodd"/><circle r="0"/></svg>`),u=c(`tutText`),d=c(`tutKey`),f=c(`tutSkip`,``,`button`),p=l.querySelector(`path`),m=l.querySelector(`circle`),h=/* @__PURE__ */ new Set;try{h=new Set(JSON.parse(localStorage.getItem(d3)||`[]`))}catch{h=/* @__PURE__ */ new Set}let g=()=>{try{localStorage.setItem(d3,JSON.stringify([...h]))}catch{return!1}return!0},_=e=>{h.add(e),g()},v=null,y=null,b=0,x=!1,S=[],C=new N,w=new N,T=(e,t)=>e.centre?e.centre(t):t.set(e.g.position.x,e.g.position.y+(e.type===`drone`?.4:1.6),e.g.position.z),E=t=>Math.hypot(t.g.position.x-e.player.x,t.g.position.z-e.player.z),D=()=>e.hook.survey();function O(t,n,r,i){let a=e.player;return!a.grounded||!(Math.abs(e.player.x)<12.3)||a.z<r||a.z>i||y?null:{id:t,act:`jump`,text:n,stage:1,point:()=>w.set(a.x,.2,r-(t===`jump2`?4.6:8.4)),look:()=>w.set(a.x,.2,r-6),valid:()=>!0}}function k(e,t,n){let r=t(D().list);if(!r)return null;let i=r.obj;return{id:e,act:`hook`,text:n,point:()=>r.kind===`hook`?w.set(i.x,i.y-.1,i.z):T(i,w),valid:()=>D().list.some(e=>e.obj===i),accept:()=>D().best?.obj===i,turn:!0}}let A=[{id:`shoot`,level:0,find(){if(e.chain.stats.pops>0)return _(`shoot`),null;let n=e.robots.find(t=>e.sight.seen(t));return!n||e.flow.st.t<.8?null:(e.setCur(n.chain[0].c),{id:`shoot`,act:`fire`,text:`tShoot`,turn:!0,point:()=>T(n,w),aim:()=>e.chain.toWorld(n,0,e.chain.slotY(n,0)+.15,n.cz,w),valid:()=>!n.dead,accept:()=>t.probe()?.r===n})}},{id:`swap`,level:0,find(){if(!h.has(`shoot`)||b>0||e.chain.pending())return null;let t=e.robots.find(t=>!t.calm&&!t.stunned&&e.sight.seen(t)&&E(t)<20&&t.spawnT>=.5),n=e.mag();if(!t||n.length<2)return null;let r=t.chain.map(e=>e.c),i=[0,1,2,3,4].find(t=>!r.includes(t)&&e.flow.palette().includes(t))??[0,1,2,3,4].find(e=>!r.includes(e));return e.setCur(i),e.setNext(r.find(e=>e>=0)),{id:`swap`,act:`swap`,text:`tSwap`,turn:!0,point:()=>T(t,w),valid:()=>!t.dead}}},{id:`jump2`,level:1,find(){return e.player.grounded&&e.player.z<5.6?(_(`jump2`),null):O(`jump2`,`tJump`,9.15,10.7)}},{id:`dash`,level:1,find(){return e.player.grounded&&e.player.z<-8.8?(_(`dash`),null):O(`dash`,`tJumpWide`,-1.45,.1)}},{id:`cable`,level:2,find(){return e.hook.stats.punches>0?(_(`cable`),null):e.flow.st.t<1.2?null:k(`cable`,t=>t.find(t=>t.kind===`robot`&&t.obj.spawnT>=.5&&e.sight.seen(t.obj)),`tCable`)}},{id:`grapple`,level:2,find(){if(e.hook.stats.released>0)return _(`grapple`),null;let t=e.player;return!h.has(`cable`)||b>0||!t.grounded||t.z<5.8||e.robots.some(e=>E(e)<6)?null:k(`grapple`,e=>e.filter(e=>e.kind===`hook`&&e.obj.z<t.z-8).sort((e,n)=>Math.abs(e.obj.x-t.x)-Math.abs(n.obj.x-t.x))[0],`tGrapple`)}},{id:`catch`,level:3,find(){if(e.enemies.stats.caught>0)return _(`catch`),null;let t=function(){let t=C.set(e.player.x,e.player.y+1.1,e.player.z);return e.enemies.shots.find(e=>{if(e.boss)return!1;let n=e.m.position.distanceTo(t);return n>1.8&&n<4.6&&e.v.x*(t.x-e.m.position.x)+e.v.z*(t.z-e.m.position.z)>0})??null}();return t?{id:`catch`,act:`dash`,text:`tCatch`,turn:!0,point:()=>w.copy(t.m.position),valid:()=>e.enemies.shots.includes(t),dir:()=>[t.m.position.x-e.player.x,t.m.position.z-e.player.z]}:null}},{id:`drone`,level:3,find(){let t=e.robots.find(e=>e.type===`drone`&&e.mode===`dive`&&!e.hit&&E(e)<6.5&&E(e)>2.2);return t?{id:`drone`,act:`dash`,text:`tDrone`,turn:!0,point:()=>T(t,w),valid:()=>!t.dead&&t.mode===`dive`,dir:()=>{let n=t.g.position.x-e.player.x,i=t.g.position.z-e.player.z,a=[-i,n];return r.clearOf(e.player.x+a[0]/Math.hypot(...a)*4,e.player.z+a[1]/Math.hypot(...a)*4,e.player.y,.4)?a:[i,-n]}}:null}},{id:`plate`,level:4,find:()=>k(`plate`,e=>e.find(e=>e.obj.kind===`plate`),`tPlate`)},{id:`core`,level:4,find:()=>k(`core`,e=>e.find(e=>e.obj.kind===`core`),`tCore`)}],j={fire:null,swap:`RMB / Q`,jump:`SPACE`,dash:`SHIFT`,hook:`F`},M={fire:`tFire`,swap:`tSwap`,jump:`tJump`,dash:`tDash`,hook:`tFin`};function P(t){v={...t,t:0,at:performance.now()},e.release(),S.push(`${t.id}:${t.act}`),e.flow.st.msgT=0,e.flow.st.banner=null,n.message(``),o.ui()}function F(){v=null,b=1}let I=()=>!!v;function ee(){let t=e.flow.st;return!x&&e.flow.isCampaign()&&!t.sandbox&&t.phase===`play`&&n.state===`play`&&!e.cine&&!e.hook.busy()}let te=``,L=e=>e.stopPropagation();return f.addEventListener(`mousedown`,L),f.addEventListener(`pointerdown`,L),f.addEventListener(`click`,()=>{f.blur(),v&&(_(v.id),y=null,F())}),{gate:function(r,i){if(b=Math.max(0,b-r),v){if(!ee()||!v.valid())return F(),{hold:!1};if(i[v.act]&&(!v.accept||v.accept())){let e=v;F();let n={hold:!1,only:e.act,dir:e.dir?.()};return e.act===`jump`||e.stage===3?y={id:e.id,stage:e.stage,t:0}:(e.id===`grapple`&&(y={id:e.id,kind:`hook`,t:0}),_(e.id)),e.act===`dash`&&t.refillDash(),n}return{hold:!0}}if(y)return y.t+=r,!ee()&&!e.hook.busy()?y=null:function(){let t=e.player;if(y.kind===`hook`){if(e.hook.busy()){y.flew=!0;return}if(t.grounded&&y.t>.2){y=null;return}t.vz=Math.min(t.vz,-8);return}if(t.grounded&&y.t>.2){_(y.id),y=null;return}if(e.dash.t<=0&&(t.vx=0,t.vz=-n.cfg.game.playerSpeed),v||t.grounded||t.vy>.5||e.dash.t>0)return;let r=y,i=()=>w.set(t.x,.2,t.z-5),a={id:r.id,point:i,look:i,valid:()=>!0};r.stage===1&&t.jumps===1?P({...a,act:`jump`,text:`tJumpAgain`,stage:2}):r.stage===2&&r.id===`dash`&&P({...a,act:`dash`,text:`tDash`,stage:3,dir:()=>[0,-1]})}(),v?{hold:!0}:{hold:!1};if(!ee())return{hold:!1};let a=e.flow.st.level;for(let e of A){if(e.level!==a||h.has(e.id))continue;let t=e.find();if(t)return P(t),{hold:!0}}return{hold:!1}},frame:function(t){let r=!!v&&n.state===`play`&&!e.flow.halted()&&!e.portrait()&&!n.debug.paused;if(v&&!e.flow.halted()&&!e.portrait()&&(v.t+=t,v.t<.7&&(v.turn||v.look)&&function(t){let n=(v.aim??v.look??v.point)(),r=n.x-e.player.x,i=n.z-e.player.z,o=n.y-(e.player.y+1.7),s=Math.atan2(-r,-i),c=f3(Math.atan2(o,Math.hypot(r,i)),-.9,.9),l=1-Math.exp(-9*t),u=s-a.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),a.yaw+=u*l,a.pitch+=(c-a.pitch)*l}(t)),document.body.classList.toggle(`tut`,!!v),l.style.display=r?`block`:`none`,u.style.display=r?`block`:`none`,f.style.display=r?`block`:`none`,d.style.display=r&&!e.touch.on?`flex`:`none`,document.querySelectorAll(`#touch .tb`).forEach(e=>e.classList.toggle(`tut`,!!v&&e.id===M[v.act])),!r)return;let o=`${v.text}|${e.touch.on}|${document.documentElement.lang}|${v.act}`;o!==te&&(te=o,u.textContent=Q(v.text,e.touch.on),d.innerHTML=v.act===`fire`?`<div class="ms"></div>`:`<kbd>${v.act===`jump`?Q(`kSpace`):v.act===`swap`?Q(`kSwap`):j[v.act]}</kbd>`,f.textContent=Q(`tSkip`));let s=innerWidth,c=innerHeight;i.updateMatrixWorld();let h=v.point(),g=h.distanceTo(i.position);C.copy(h).applyMatrix4(i.matrixWorldInverse);let _=`M0 0H${s}V${c}H0Z`;if(C.z<-.3){C.applyMatrix4(i.projectionMatrix);let e=(C.x+1)/2*s,t=(1-C.y)/2*c,n=f3(900/Math.max(3,g),55,150)*f3(c/720,.55,1.3);_+=`M${e-n} ${t}a${n} ${n} 0 1 0 ${n*2} 0a${n} ${n} 0 1 0 ${-n*2} 0Z`,m.setAttribute(`cx`,e),m.setAttribute(`cy`,t),m.setAttribute(`r`,n)}else m.setAttribute(`r`,0);p.setAttribute(`d`,_)},active:I,cancel:()=>{v=null,y=null,b=0},again:()=>{h=/* @__PURE__ */ new Set,g()},learnAll:()=>{A.forEach(e=>h.add(e.id)),g(),F(),y=null},setOff:e=>{x=e,e&&(v=null,y=null)},info:()=>({active:v?v.id:null,act:v?.act??null,carry:y?.id??null,learned:[...h],log:S.slice(-20)})}}(h,{probe:_n,refillDash:y.refillDash});return h.refillDash=y.refillDash,{reset:function(){bt(),w.reset(),T.clear(),E.stop(),S.reset(),v.reset(),xt.reset(),St.reset(),ar.cancel(),_.reset(),C.reset(),g.reset(),o.clear(),h.bolts.clear(),ot.forEach(t=>e.scene.remove(t.m)),ot=[],st.forEach(t=>e.scene.remove(t.m)),st=[],B.visible=!1,B.parent&&B.parent.remove(B),ie.visible=!1,s.clear();let t=e.cfg.game,n=ir.mapName();u.name!==n&&u.load(n),u.time=0,h.S=t.robotScale,pe=t.playerHp,me=1,he=0,h.kills=0,ge=0,h.dashInv=0,_e=0,ve=0,be=0,xe=0,Se=0,h.fovKick=0,h.fovHold=0,Ce=0,h.ringPulse=0,h.landDip=0,Ee=9,tt=0,h.frozen=!1,H=!1,nt=!1,U=!1,rt=!1,it=!1,at=!1,ct=null,Object.assign(ut,{used:!1,count:0}),y.reset(u.map.start),p.yaw=u.map.start.yaw,p.pitch=0,le.innerHTML=``,fe.length=0;for(let e=0;e<t.dashCharges;e++){let e=document.createElement(`div`);e.className=`pip full`,e.innerHTML=`<i style="width:100%"></i>`,fe.push(le.appendChild(e))}lt=``,W.forEach(e=>P.remove(e.m)),W=[],h.counters.swaps=0,ir.begin(),u.name===`endless`?E.begin():ir.isCampaign()||yn(),function(){W.forEach(e=>P.remove(e.m)),W=[];let t=e.cfg.game.magSize;for(let e=0;e<t;e++)W.push(rn(_.pickColor(),e,1))}(),ir.isCampaign()&&ir.st.level===0&&(W[0].c=1)},update:function(t){let i=e.cfg.game,a=e.input;if(nn.isPortrait()||ir.halted()){H=!1,nt=!1,U=!1,rt=!1,it=!1,at=!1;return}let o=t*ir.timeScale(t);xe>0&&(xe-=t,o*=i.catchSlow);let s=+!!a.isDown(`ArrowLeft`)-!!a.isDown(`ArrowRight`);if(p.yaw+=s*i.arrowTurn*o+function(t){if(wt()||!Tt.on)return 0;let n=e.cfg.game,r=e.gui&&!e.gui._hidden?e.gui.domElement.getBoundingClientRect():null,i=r&&r.left>innerWidth*.5?r.left:innerWidth,a=i*n.edgeZone;return a<=0?0:Tt.x<a?(a-Tt.x)/a*n.edgeTurn*t:Tt.x>i-a?-((Tt.x-(i-a))/a)*n.edgeTurn*t:0}(o),a.pressed(`KeyQ`)&&(U=!0),(a.pressed(`ShiftLeft`)||a.pressed(`ShiftRight`))&&(rt=!0),a.pressed(`Space`)&&(it=!0),a.pressed(`KeyF`)&&(at=!0),C.state.phase===`impact`){v.flush(),C.update(t);return}let c=ar.gate(t,{fire:nt,swap:U,dash:rt,jump:it,hook:at});if(c.hold)H=!1,nt=!1,U=!1,rt=!1,it=!1,at=!1;else{if(c.only&&(U=c.only===`swap`,rt=c.only===`dash`,it=c.only===`jump`,at=c.only===`hook`,nt=c.only===`fire`,_e=0),v.flush(),u.update(o),U&&(U=!1,W.length<2||(h.counters.swaps++,[W[0],W[1]]=[W[1],W[0]],W[0].m.userData.hop=1,W[0].m.userData.hs=1,W[1].m.userData.hop=1,W[1].m.userData.hs=-1,h.ringPulse=1,f.swap())),at&&(at=!1,function(){let t=C.start();return!t&&e.state===`play`&&!C.busy()&&(e.toast(Q(`noTarget`)),f.reject()),t}()),rt&&(rt=!1,y.doDash()&&c.dir)){let e=Math.hypot(...c.dir)||1;x.dx=c.dir[0]/e,x.dz=c.dir[1]/e}it&&(it=!1,y.doJump()),y.step(o),C.update(o),n.position.set(b.x,yt(),b.z),n.rotation.set(p.pitch,p.yaw,0),_e>0&&(_e-=o),nt?(nt=!1,vn()):H&&i.autoFire===`hold`&&vn(),ge>0&&(ge-=o);for(let t=ot.length-1;t>=0;t--){let n=ot[t];n.life-=o,n.life<=0||hn(n,o)?(e.scene.remove(n.m),ot.splice(t,1)):e.burst(n.p,fg[n.c],1,.4,.07)}for(let t=st.length-1;t>=0;t--){let r=st[t];if(r.t+=o,r.t<.45)r.v.y-=14*o,r.m.position.addScaledVector(r.v,o),r.m.position.y<r.floor&&(r.m.position.y=r.floor,r.v.y*=-.45,r.v.x*=.8,r.v.z*=.8);else{ft.set(b.x,yt()-.4,b.z).sub(r.m.position);let n=ft.length();if(n<.9){an(r.c),f.pick(),e.scene.remove(r.m),st.splice(t,1);continue}r.m.position.addScaledVector(ft.multiplyScalar(1/n),Math.min(n,(8+(r.t-.45)*18)*o))}Math.random()<.5&&r.m.position.distanceTo(n.position)>2&&e.burst(r.m.position,fg[r.c],1,.3,.05)}_.update(o),S.update(o),T.update(o),E.update(o),w.update(o),g.update(o),xt.update(t),St.update(t),function(){if(xt.on())return;let t=new Set(_.aliveColors());if(t.size===0||h.robots.some(e=>e.reloadT>0))return;let n=W.filter(e=>!t.has(e.c)&&!e.kept);if(!n.length)return;for(n.forEach(t=>{t.m.getWorldPosition(ft),e.burst(ft,fg[t.c],6,1.2,.025),P.remove(t.m)}),W=W.filter(e=>t.has(e.c)||e.kept);W.length<e.cfg.game.magSize;)W.push(rn(_.pickColor(),W.length+1));let i=[...new Set(n.map(e=>e.c))].map(e=>_g(e)).join(`, `);r(`help`)?.style.display===`block`&&e.toast(Q(`gone`,i))}(),ir.update(o),!ir.isCampaign()&&!E.active()&&h.robots.length===0&&ve<=0&&e.state===`play`&&!_.pending()&&(ve=i.waveDelay),ve>0&&(ve-=o)<=0&&(ve=0,me++,yn())}},frame:function(i){let o=e.cfg.game,c=e.debug.paused,y=C.state.phase===`impact`,w=ar.active()||v.active();v.unshake(),tr+=i,function(t){wn.acc+=t,wn.n++,wn.acc<1||(wn.fps=wn.n/wn.acc,wn.acc=0,wn.n=0,e.cfg.game.adaptiveRes===`on`?wn.fps<48?(wn.good=0,wn.pr>.5&&Tn(wn.pr-.15)):wn.fps>57?(wn.good++,wn.good>=4&&wn.pr<wn.max&&(wn.good=0,Tn(wn.pr+.1))):wn.good=0:wn.pr!==wn.max&&Tn(wn.max))}(i),Et&&(e.state!==`play`||e.debug.paused)&&en(!1),nn.frame(),e.state===`ready`&&e.input.inject(`Tap`),function(){let t=e.cfg.game.offscreenArrows===`on`&&e.state===`play`&&!h.cine&&!E.state.over,r=e.gui&&!e.gui._hidden?e.gui.domElement.getBoundingClientRect():null,i=r&&r.left>innerWidth*.5?r.left:innerWidth,a={L:0,R:0},o=0;if(t){n.updateMatrixWorld();for(let e of h.robots){Sn.set(e.g.position.x,e.g.position.y+.9,e.g.position.z).applyMatrix4(n.matrixWorldInverse);let t=Sn.z>-.1,r=t?Math.sign(Sn.x||1)*2:Sn.x/-Sn.z/(Math.tan(A.degToRad(n.fov/2))*n.aspect),s=t?0:Sn.y/-Sn.z/Math.tan(A.degToRad(n.fov/2));if(Math.abs(r)<=1&&(Math.abs(s)<=1.05||e.type===`part`))continue;let c=Math.abs(r)<=1,l=r<0?`L`:`R`,u=xn[o]??(xn[o]=bn.appendChild(document.createElement(`div`))),d=Math.hypot(e.g.position.x-b.x,e.g.position.z-b.z),f=h3(1-(d-2)/14,0,1),p=22+f*22,m=e.g.position.y-b.y,h=m>6?`▲▲`:m>1.8?`▲`:m<-6?`▼▼`:m<-1.8?`▼`:``;u.textContent=l===`L`?`◀${h}`:`${h}▶`,u.style.cssText=`position:absolute;top:${innerHeight*.3+a[l]*44}px;${l===`L`?`left:10px`:`left:${i-p*(h?2:1)-14}px`};font-size:${p}px;line-height:1;color:${e.stunned?`#ffcc33`:e.mode===`warn`?`#ffffff`:`hsl(${50-f*50},100%,55%)`};text-shadow:0 0 6px #000;opacity:${.55+f*.45}`,c?(u.textContent=s>0?`▲`:`▼`,u.style.left=`${h3((r+1)/2,.22,.78)*innerWidth-p/2}px`,u.style.top=`${s>0?Math.max(70,innerHeight*.13):innerHeight*.74}px`):a[l]++,o++}}for(let e=o;e<xn.length;e++)xn[e].style.display=`none`}(),Se*=Math.exp(-10*i),h.fovKick*=Math.exp(-(y?.5:7)*i),C.state.phase!==`fly`&&(h.fovHold*=Math.exp(-8*i)),Ee+=i,tt*=Math.exp(-9*i);let D=Ee<.6&&e.cfg.kit.shake?et*Math.exp(-7*Ee)*Math.cos(26*Ee):0,O=75+h.fovKick+h.fovHold+(g.over()?4:0);Math.abs(n.fov-O)>.02&&(n.fov=O,n.updateProjectionMatrix()),n.rotation.set(p.pitch,p.yaw,0),n.position.set(b.x,yt(),b.z),function(r){let i=e.cfg.game,a=n.aspect,o=h3(a-.56,0,1);vt.x=g3(-.035,.12,o),vt.sc=g3(1,1.1,o);let s=(Math.tan(A.degToRad(37.5))*.5*a*.93-vt.x)/vt.sc,c=i.magSize;vt.pitch=h3((s-t-.021*1.35)/Math.max(1,c-1),.022,.046),vt.bk=Math.min(1,vt.pitch/.046);let l=Math.hypot(b.vx,b.vz),u=b.grounded;u&&l>1&&(Te+=r*l*1.5);let d=u?h3(l/i.playerSpeed,0,1.2):0;h.landDip=Math.max(0,h.landDip-r*4),vt.hk+=(+!!C.busy()-vt.hk)*(1-Math.exp(-14*r)),P.position.set(vt.x+Math.sin(Te)*.006*d+vt.hk*.09,-.2-Math.abs(Math.cos(Te))*.008*d-h.landDip*.05-(x.t>0?.03:0)-vt.hk*.16,-.6+be*.07+(x.t>0?.04:0)),P.rotation.set(.04+be*.08-vt.hk*.25,h3(vt.x*.8,-.03,.1)-vt.hk*.15,-vt.hk*.2);let f=g.over();P.scale.setScalar(vt.sc*(f?1.04+.015*Math.sin(tr*30):1));let p=c*vt.pitch+.02;te.scale.set(vt.bk,p,vt.bk),te.position.x=-.04+c*vt.pitch/2,L.scale.set(vt.bk,p,vt.bk),L.position.x=te.position.x,R.position.x=t+c*vt.pitch,R.scale.setScalar(vt.bk),ee.scale.setScalar(vt.bk*(1+.25*h.ringPulse)),I.scale.setScalar(1+.2*h.ringPulse+(f?.25:0));let m=W[0]?W[0].c:0;_t.setHex(f&&Math.floor(tr*12)%2?0xffe600:fg[m]),xt.on()&&_t.copy(xt.mats[0].color),F.emissive.lerp(_t,1-Math.exp(-12*r)),F.emissiveIntensity=1.4+h.ringPulse*1.2+(f?1.2:0),h.ringPulse=Math.max(0,h.ringPulse-r*4),be=Math.max(0,be-r*8),Ce>0?(Ce-=r,z.visible=Ce>0,z.scale.setScalar((.6+Ce/.06*1.2)*(f?.3:.2))):z.visible=!1}(i);let k=v.wave();if(P.position.x+=k*.004,n.updateMatrixWorld(!0),function(e,t){e.getDrawingBufferSize(f_.uRes.value);let n=e.getPixelRatio(),r=d_(innerHeight/800,.8,1.6);f_.uPx.value=2*n*r,f_.uDot.value=4.6*n*d_(r,.8,1.3),x1.set(-.5,.8,.65).normalize(),x1.applyAxisAngle(dt.DEFAULT_UP,t),y1.key.position.copy(x1).multiplyScalar(10)}(e.renderer,p.yaw),a.update(n.position,tr),s.update(y?i*.25:i),l.frame(y?0:i),function(){let t=e.cfg.game;for(let e of h.robots){e.pvIdx=-1;for(let t of e.chain)t.hl=!1}let n=null;t.preview===`on`&&e.state===`play`&&W.length&&h.robots.length&&!C.busy()&&(n=_n());let r=``,i=`#fff`;if(er.sim=null,er.robot=-1,er.idx=-1,n){let e=n.r,t=xt.on(),a=t?xt.pick(e,n.idx):W[0].c,o=_.simulate(e.chain.map(e=>e.c),n.idx,a);if(B.parent!==e.g&&e.g.add(B),B.visible=!0,B.material=o.full?T_:t?xt.ghost:w_[a],!o.full&&!t&&(B.material.opacity=o.run?.9:.55),B.position.set(0,_.slotY(e,n.idx),e.cz),B.scale.setScalar((o.run?1:.88)*(1+.07*Math.sin(tr*12))),o.full||(e.pvIdx=n.idx),o.run){for(let t=o.run[0];t<=o.run[1];t++){if(t===n.idx)continue;let r=e.chain[t<n.idx?t:t-1];r&&(r.hl=!0)}r=o.bomb?Q(`pvBomb`):o.cleared?Q(`pvKill`):Q(`pvPop`,o.popped,o.combo)}else r=o.full?Q(`pvFull`):Q(`pvGrow`,_g(a));i=o.full?`#bbbbbb`:o.bomb?`#ff9a3a`:pg[a],er.sim=o,er.robot=h.robots.indexOf(e),er.idx=n.idx}else B.visible&&(B.visible=!1,B.parent&&B.parent.remove(B));(r!==er.label||i!==er.col)&&(er.label=r,er.col=i,ue.textContent=r,ue.style.color=i)}(),n.rotation.set(p.pitch+Se+tt,p.yaw,D),g.frame(),f.music(T.state.active&&!T.state.dead?`boss`:`main`,g.over()?3:g.state.tier,nn.isPortrait()?`mute`:e.state!==`play`||c||ir.halted()?`menu`:`play`),h.cine){let e=h.cine;e.t+=i;let t=Math.min(1,e.t/.42);e.fist.position.lerpVectors(e.start,e.core,t*t*.9),e.fist.visible=e.t<.75,n.position.copy(e.from),n.position.z+=Math.min(2.5,e.t*.7),n.lookAt(e.look),n.fov!==58&&(n.fov=58,n.updateProjectionMatrix()),n.updateMatrixWorld(!0),e.t>3.6&&bt()}S.frame(y||w?0:i,tr),u.lod(n.position.x,n.position.z),T.frame(y||w||ir.halted()||c?0:i),xt.frame(tr),St.frame(),ar.frame(i),E.frame(tr),ir.frame(i),C.frame(tr);let j=C.markers();if(h.bolts.update(c?0:i),ae>0){ae-=c?0:i;let e=1-Math.max(0,ae)/.4;ie.scale.setScalar(Math.max(.1,oe*Math.sqrt(e))),ie.material.opacity=1-e,ie.visible=ae>0}let M=1-Math.exp(-14*i);W.forEach((e,n)=>{let r=e.m,a=r.userData;a.p+=(n-a.p)*M,a.grow=Math.min(1,a.grow+i*5),a.hop=Math.max(0,a.hop-i*3.5);let o=1-(1-a.grow)**3;r.position.set(t+a.p*vt.pitch,.098+Math.sin(Math.PI*a.hop)*.035*a.hs,.1),r.scale.setScalar(Math.max(.001,vt.bk*(1+.5*h3(1-a.p,0,1))*o)),r.material=xt.on()?xt.mats[n%6]:n===0?C_[e.c]:S_[e.c]}),P.visible=!h.cine&&!(ge>0&&Math.floor(ge*12)%2==0),_.frameDebris(rr);for(let e of st){e.m.rotation.y+=i*6;let t=(1+.15*Math.sin(tr*10+e.c))*rr(e.m.position,.13,.032);e.m.visible=t>.05,e.m.scale.setScalar(Math.max(.01,t))}ye>0&&!ir.isCampaign()&&(ye-=i)<=0&&e.state===`play`&&e.message(``);let N=null;e.state===`over`&&ct&&(N=`${on()}

${Q(`again`,m.on)}`),N!==null&&r(`msgBox`).textContent!==N&&e.message(N);let ne=W[0]?W[0].c:0;se.style.borderColor=xt.on()?`#${xt.mats[0].color.getHexString()}`:pg[ne],se.style.display=e.state===`over`||h.cine||E.state.over?`none`:`block`,ce.style.display=e.state===`over`||h.cine||E.state.over?`none`:`flex`,e.state===`over`&&wt()&&document.exitPointerLock();let re=``;fe.forEach((e,t)=>{let n=t<x.charges?1:t===x.charges?x.timer/o.dashRecharge:0;re+=`${t<x.charges?`F`:``}${n.toFixed(2)}|`}),re!==lt&&(lt=re,fe.forEach((e,t)=>{let n=t<x.charges;e.className=n?`pip full`:`pip`,e.firstChild.style.width=`${(n?1:t===x.charges?x.timer/o.dashRecharge:0)*100}%`}));let le=j.sel,V=le&&!j.shown?Q(le.close?`promptPunch`:`promptHook`,m.on):``;de.textContent!==V&&(de.textContent=V),nn.setHook(!!le,le&&le.close?`bFin`:`bHook`),v.shake(i),l.update({hp:pe,maxHp:o.playerHp,wave:me,level:ir.isCampaign()?ir.st.level+1:0,robots:E.active()?E.remaining():ir.remaining(),score:he,cur:_g(ne),hex:pg[ne],invuln:ge,frozen:h.frozen,touch:m.on,locked:wt(),cursorHidden:Et||!!ir.menu.open}),function(){d.begin();for(let e of h.robots)if(e.g.visible){e.g.updateMatrixWorld(!0);for(let t of e.chain)t.c>=0&&d.add(t.m);e.rig?.ringB&&(d.add(e.rig.ringB),d.add(e.rig.ringT))}for(let e of v.items)if(e.robot){e.robot.g.updateMatrixWorld(!0);for(let t of e.robot.chain)t.c>=0&&d.add(t.m);e.robot.rig.ringB&&(d.add(e.robot.rig.ringB),d.add(e.robot.rig.ringT))}for(let e of st)e.m.updateMatrixWorld(),d.add(e.m);d.end()}()},prepare:async function(t){let n=new Promise(e=>setTimeout(e,15e3));f.part.on=e=>t(.75*e),await Promise.race([f.effects,n]),f.part.on=()=>0,await s2(e,h,e=>t(.75+.25*e))}}}(r),addEventListener(`resize`,s),document.addEventListener(`visibilitychange`,s),s(),E();let j=!0;w.prepare(window.boot.set).catch(e=>console.warn(e)).finally(()=>{E(),j=!1,window.boot.done()});let P=performance.now();function F(e){requestAnimationFrame(F),(innerWidth!==a||innerHeight!==o)&&s();let i=Math.max(0,Math.min((e-P)/1e3,.1));if(P=e,!a||j)return;if(b>0)b-=i;else if(r.state===`play`){for(k=Math.min(k+i,_3*20);k>=_3;)if(w.update(_3),S.clear(),k-=_3,r.state!==`play`){k=0;break}}(function(e){for(let t=d.length-1;t>=0;t--){let n=d[t];n.life+=e,n.life>=n.max?d.splice(t,1):(n.v.y-=9*e,n.p.addScaledVector(n.v,e),n.p.y<0&&(n.p.y=0,n.v.y*=-.4,n.v.x*=.7,n.v.z*=.7))}d.forEach((e,t)=>{f.compose(e.p,p,m.setScalar(e.size*(1-e.life/e.max))),u.setMatrixAt(t,f),u.setColorAt(t,e.color)}),u.count=d.length,u.visible=d.length>0,u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0})(i),function(e){for(let[t,n]of h){n.t+=e;let r=n.t/n.dur;r>=1?(t.scale.copy(n.base),h.delete(t)):t.scale.copy(n.base).multiplyScalar(1+n.amount*Math.sin(Math.PI*r))}}(i),g.t+=i,y.t+=i,y3(`flash`).style.opacity=y.t<y.dur?y.alpha*(1-y.t/y.dur):0,w.frame(i,k/_3);let c=g.dur>0?1-g.t/g.dur:0,l=g.amp*c*c;if(c>0&&Number.isFinite(l)){_.copy(r.camera.position),r.camera.position.add(v.set((Math.random()*2-1)*l,(Math.random()*2-1)*l,0).applyQuaternion(r.camera.quaternion));try{t.render(n,r.camera)}finally{r.camera.position.copy(_)}}else t.render(n,r.camera)}requestAnimationFrame(F)}try{b3()}catch(e){console.error(e),window.boot.fail()}