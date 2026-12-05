import"./modulepreload-polyfill-B5Qt9EMX.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yl="187",ks={ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xu=0,Nc=1,qu=2,zs=1,Yu=2,mr=3,ss=0,fn=1,ci=2,Bs=0,vr=1,Uc=2,Fc=3,Oc=4,Ku=5,Ds=100,Zu=101,Ju=102,Qu=103,ju=104,tf=200,ef=201,nf=202,sf=203,Md=204,Sd=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,df=212,uf=213,ff=214,$o=0,Xo=1,qo=2,Er=3,Yo=4,Ko=5,Zo=6,Jo=7,yd=0,pf=1,mf=2,ui=0,bd=1,Ed=2,wd=3,Td=4,Ad=5,Rd=6,Cd=7,Pd=300,Vs=301,wr=302,ro=303,ao=304,Qo=1e3,hi=1001,jo=1002,qe=1003,gf=1004,kr=1005,un=1006,oo=1007,Li=1008,vn=1009,Ld=1010,Dd=1011,Tr=1012,Kl=1013,jn=1014,Hn=1015,ti=1016,Zl=1017,Jl=1018,Ws=1020,Id=35902,Nd=35899,Ud=1021,Fd=1022,Zn=1023,Oi=1026,Di=1027,Ql=1028,jl=1029,rs=1030,tc=1031,ec=1033,ga=33776,_a=33777,xa=33778,va=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,Ca=37490,cl=37491,hl=37808,dl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,_l=37815,xl=37816,vl=37817,Ml=37818,Sl=37819,yl=37820,bl=37821,El=36492,wl=36494,Tl=36495,Al=36283,Rl=36284,Pa=36285,Cl=36286,_f=3200,Pl=0,xf=1,Ri="",xn="srgb",La="srgb-linear",Da="linear",ce="srgb",lo=7680,vf=519,Mf=512,Sf=513,yf=514,Od=515,bf=516,Ef=517,kd=518,zd=519,Bd=35044,kc="300 es",Gn=2e3,Ar=2001;function wf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){const n=Ia("canvas");return n.style.display="block",n}const zc={};function Na(...n){const t="THREE."+n.shift();console.log(t,...n)}function Hd(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=Hd(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=Hd(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ma(...n){const t=n.join(" ");t in zc||(zc[t]=!0,Ot(...n))}function Af(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Rf={[$o]:$o,[qo]:Zo,[Yo]:Yo,[Er]:Ko,[Xo]:Xo,[Zo]:qo,[Jo]:Jo,[Ko]:Er};class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bc=1234567;const Mr=Math.PI/180,Rr=180/Math.PI;function Gi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Yt(n,t,e){return Math.max(t,Math.min(e,n))}function nc(n,t){return(n%t+t)%t}function Cf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Pf(n,t,e){return n!==t?(e-n)/(t-n):0}function Sr(n,t,e){return(1-e)*n+e*t}function Lf(n,t,e,i){return Sr(n,t,1-Math.exp(-e*i))}function Df(n,t=1){return t-Math.abs(nc(n,t*2)-t)}function If(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Nf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Uf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ff(n,t){return n+Math.random()*(t-n)}function Of(n){return n*(.5-Math.random())}function kf(n){n!==void 0&&(Bc=n);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zf(n){return n*Mr}function Bf(n){return n*Rr}function Hf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vf(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*h,o*l);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ya(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ic(n,t){if(t.constructor===Float32Array)return n;const e=Ya(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function sc(n,t){if(t.constructor===Float32Array)return n;const e=Ya(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Cr={DEG2RAD:Mr,RAD2DEG:Rr,generateUUID:Gi,clamp:Yt,euclideanModulo:nc,mapLinear:Cf,inverseLerp:Pf,lerp:Sr,damp:Lf,pingpong:Df,smoothstep:If,smootherstep:Nf,randInt:Uf,randFloat:Ff,randFloatSpread:Of,seededRandom:kf,degToRad:zf,radToDeg:Bf,isPowerOfTwo:Hf,ceilPowerOfTwo:Gf,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Vf,normalize:sc,denormalize:ic},vc=class vc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vc.prototype.isVector2=!0;let Ct=vc;class Mn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||c!==d||l!==p||h!==g){let f=c*d+l*p+h*g+u*M;f<0&&(d=-d,p=-p,g=-g,M=-M,f=-f);let m=1-o;if(f<.9995){const x=Math.acos(f),w=Math.sin(x);m=Math.sin(m*x)/w,o=Math.sin(o*x)/w,c=c*m+d*o,l=l*m+p*o,h=h*m+g*o,u=u*m+M*o}else{c=c*m+d*o,l=l*m+p*o,h=h*m+g*o,u=u*m+M*o;const x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mc=class Mc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;let U=Mc;const co=new U,Hc=new Mn,Sc=class Sc{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],M=s[0],f=s[3],m=s[6],x=s[1],w=s[4],E=s[7],P=s[2],R=s[5],_=s[8];return r[0]=a*M+o*x+c*P,r[3]=a*f+o*w+c*R,r[6]=a*m+o*E+c*_,r[1]=l*M+h*x+u*P,r[4]=l*f+h*w+u*R,r[7]=l*m+h*E+u*_,r[2]=d*M+p*x+g*P,r[5]=d*f+p*w+g*R,r[8]=d*m+p*E+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(s*l-h*i)*M,t[2]=(o*i-s*a)*M,t[3]=d*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(i*c-l*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(t,e)),this}rotate(t){return Ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return Ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;let zt=Sc;const ho=new zt,Gc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){const n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:t,whitePoint:i,transfer:Da,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const jt=Wf();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ps;class $f{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ps===void 0&&(ps=Ia("canvas")),ps.width=t.width,ps.height=t.height;const s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ia("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xf=0;class rc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uo(s[a].image)):r.push(uo(s[a]))}else r=uo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$f.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}let qf=0;const fo=new U;class je extends Hi{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=hi,s=hi,r=un,a=Li,o=Zn,c=vn,l=je.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Gi(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Pd;je.DEFAULT_ANISOTROPY=1;const yc=class yc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],M=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,E=(p+1)/2,P=(m+1)/2,R=(h+d)/4,_=(u+M)/4,v=(g+f)/4;return w>E&&w>P?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=R/i,r=_/i):E>P?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=v/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=_/r,s=v/r),this.set(i,s,r,e),this}let x=Math.sqrt((f-g)*(f-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(u-M)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;let Ee=yc;class Yf extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new rc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Yf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Vd extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kf extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const qa=class qa{constructor(t,e,i,s,r,a,o,c,l,h,u,d,p,g,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,p,g,M,f)}set(t,e,i,s,r,a,o,c,l,h,u,d,p,g,M,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=M,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-M*l,e[9]=-o*c,e[2]=M-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,M=l*u;e[0]=d+M*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=M+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,M=l*u;e[0]=d-M*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,p=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=M-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=a*c,p=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,i){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Si.crossVectors(i,pn),Si.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Si.crossVectors(i,pn)),Si.normalize(),zr.crossVectors(pn,Si),s[0]=Si.x,s[4]=zr.x,s[8]=pn.x,s[1]=Si.y,s[5]=zr.y,s[9]=pn.y,s[2]=Si.z,s[6]=zr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],M=i[6],f=i[10],m=i[14],x=i[3],w=i[7],E=i[11],P=i[15],R=s[0],_=s[4],v=s[8],C=s[12],T=s[1],y=s[5],L=s[9],F=s[13],A=s[2],k=s[6],B=s[10],z=s[14],Y=s[3],I=s[7],G=s[11],X=s[15];return r[0]=a*R+o*T+c*A+l*Y,r[4]=a*_+o*y+c*k+l*I,r[8]=a*v+o*L+c*B+l*G,r[12]=a*C+o*F+c*z+l*X,r[1]=h*R+u*T+d*A+p*Y,r[5]=h*_+u*y+d*k+p*I,r[9]=h*v+u*L+d*B+p*G,r[13]=h*C+u*F+d*z+p*X,r[2]=g*R+M*T+f*A+m*Y,r[6]=g*_+M*y+f*k+m*I,r[10]=g*v+M*L+f*B+m*G,r[14]=g*C+M*F+f*z+m*X,r[3]=x*R+w*T+E*A+P*Y,r[7]=x*_+w*y+E*k+P*I,r[11]=x*v+w*L+E*B+P*G,r[15]=x*C+w*F+E*z+P*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],M=t[7],f=t[11],m=t[15],x=c*p-l*d,w=o*p-l*u,E=o*d-c*u,P=a*p-l*h,R=a*d-c*h,_=a*u-o*h;return e*(M*x-f*w+m*E)-i*(g*x-f*P+m*R)+s*(g*w-M*P+m*_)-r*(g*E-M*R+f*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],M=t[13],f=t[14],m=t[15],x=e*o-i*a,w=e*c-s*a,E=e*l-r*a,P=i*c-s*o,R=i*l-r*o,_=s*l-r*c,v=h*M-u*g,C=h*f-d*g,T=h*m-p*g,y=u*f-d*M,L=u*m-p*M,F=d*m-p*f,A=x*F-w*L+E*y+P*T-R*C+_*v;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/A;return t[0]=(o*F-c*L+l*y)*k,t[1]=(s*L-i*F-r*y)*k,t[2]=(M*_-f*R+m*P)*k,t[3]=(d*R-u*_-p*P)*k,t[4]=(c*T-a*F-l*C)*k,t[5]=(e*F-s*T+r*C)*k,t[6]=(f*E-g*_-m*w)*k,t[7]=(h*_-d*E+p*w)*k,t[8]=(a*L-o*T+l*v)*k,t[9]=(i*T-e*L-r*v)*k,t[10]=(g*R-M*E+m*x)*k,t[11]=(u*E-h*R-p*x)*k,t[12]=(o*C-a*y-c*v)*k,t[13]=(e*y-i*C+s*v)*k,t[14]=(M*w-g*P-f*x)*k,t[15]=(h*P-u*w+d*x)*k,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,M=a*h,f=a*u,m=o*u,x=c*l,w=c*h,E=c*u,P=i.x,R=i.y,_=i.z;return s[0]=(1-(M+m))*P,s[1]=(p+E)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(p-E)*R,s[5]=(1-(d+m))*R,s[6]=(f+x)*R,s[7]=0,s[8]=(g+w)*_,s[9]=(f-x)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ms.set(s[0],s[1],s[2]).length();const o=ms.set(s[4],s[5],s[6]).length(),c=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);const l=1/a,h=1/o,u=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Gn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s);let g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ar)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Gn,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===Gn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ar)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};qa.prototype.isMatrix4=!0;let ae=qa;const ms=new U,In=new ae,Zf=new U(0,0,0),Jf=new U(1,1,1),Si=new U,zr=new U,pn=new U,Wc=new ae,$c=new Mn;class gi{constructor(t=0,e=0,i=0,s=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qf=0;const Xc=new U,gs=new Mn,ni=new ae,Br=new U,nr=new U,jf=new U,tp=new Mn,qc=new U(1,0,0),Yc=new U(0,1,0),Kc=new U(0,0,1),Zc={type:"added"},ep={type:"removed"},_s={type:"childadded",child:null},po={type:"childremoved",child:null};class Fe extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new U,e=new gi,i=new Mn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Br.copy(t):Br.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(nr,Br,this.up):ni.lookAt(Br,nr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ni),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),_s.child=t,this.dispatchEvent(_s),_s.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Fe.DEFAULT_UP=new U(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jn extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const np={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const M of t.hand.values()){const f=e.getJointPose(M,i),m=this._getHandJoint(l,M);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function go(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=nc(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=go(a,r,t+1/3),this.g=go(a,r,t),this.b=go(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const i=Wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return jt.workingToColorSpace(Je.copy(this),t),Math.round(Yt(Je.r*255,0,255))*65536+Math.round(Yt(Je.g*255,0,255))*256+Math.round(Yt(Je.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=xn){jt.workingToColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Hr);const i=Sr(yi.h,Hr.h,e),s=Sr(yi.s,Hr.s,e),r=Sr(yi.l,Hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new $t;$t.NAMES=Wd;class oc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=i}clone(){return new oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ip extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nn=new U,ii=new U,_o=new U,si=new U,xs=new U,vs=new U,Jc=new U,xo=new U,vo=new U,Mo=new U,So=new Ee,yo=new Ee,bo=new Ee;class Pn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ii.subVectors(i,e),_o.subVectors(t,e);const a=Nn.dot(Nn),o=Nn.dot(ii),c=Nn.dot(_o),l=ii.dot(ii),h=ii.dot(_o),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return So.setScalar(0),yo.setScalar(0),bo.setScalar(0),So.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,i),bo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(bo,r.z),a}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ii.subVectors(t,e),Nn.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Nn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;xs.subVectors(s,i),vs.subVectors(r,i),xo.subVectors(t,i);const c=xs.dot(xo),l=vs.dot(xo);if(c<=0&&l<=0)return e.copy(i);vo.subVectors(t,s);const h=xs.dot(vo),u=vs.dot(vo);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(xs,a);Mo.subVectors(t,r);const p=xs.dot(Mo),g=vs.dot(Mo);if(g>=0&&p<=g)return e.copy(r);const M=p*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(vs,o);const f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return Jc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Jc,o);const m=1/(f+M+d);return a=M*m,o=d*m,e.copy(i).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class hs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Vr.subVectors(this.max,ir),Ms.subVectors(t.a,ir),Ss.subVectors(t.b,ir),ys.subVectors(t.c,ir),bi.subVectors(Ss,Ms),Ei.subVectors(ys,Ss),qi.subVectors(Ms,ys);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return!Eo(e,Ms,Ss,ys,Vr)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,Ms,Ss,ys,Vr))?!1:(Wr.crossVectors(bi,Ei),e=[Wr.x,Wr.y,Wr.z],Eo(e,Ms,Ss,ys,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new U,new U,new U,new U,new U,new U,new U,new U],Un=new U,Gr=new hs,Ms=new U,Ss=new U,ys=new U,bi=new U,Ei=new U,qi=new U,ir=new U,Vr=new U,Wr=new U,Yi=new U;function Eo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yi.fromArray(n,r);const o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Re=new U,$r=new Ct;let sp=0;class pi extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Ya(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ic(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):sc(t,this.array)}}class $d extends pi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Xd extends pi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends pi{constructor(t,e,i){super(new Float32Array(t),e,i)}}const rp=new hs,sr=new U,wo=new U;class js{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):rp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(wo)),this.expandByPoint(sr.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ap=0;const Tn=new ae,To=new Fe,bs=new U,mn=new hs,rr=new hs,Ge=new U;class we extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Xd:$d)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(mn.min,rr.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,rr.max),mn.expandByPoint(Ge)):(mn.expandByPoint(rr.min),mn.expandByPoint(rr.max))}mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(t,l),Ge.add(bs)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;const h=new U,u=new U,d=new U,p=new Ct,g=new Ct,M=new Ct,f=new U,m=new U;function x(C,T,y){l[C]=l[T]=l[y]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,y),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),M.fromBufferAttribute(r,y),u.sub(h),d.sub(h),g.sub(p),M.sub(p);const L=1/(g.x*M.y-M.x*g.y);isFinite(L)&&(f.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(L),o[C].add(f),o[T].add(f),o[y].add(f),c[C].add(m),c[T].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,T=w.length;C<T;++C){const y=w[C],L=y.start,F=y.count;for(let A=L,k=L+F;A<k;A+=3)x(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const E=new U,P=new U,R=new U,_=new U;function v(C){R.fromBufferAttribute(s,C),_.copy(R);const T=o[C];E.copy(T),E.sub(R.multiplyScalar(R.dot(T))).normalize(),P.crossVectors(_,T);const L=P.dot(c[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,L)}for(let C=0,T=i.count;C<T;++C)l[C]&&v(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),M=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,M),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let M=0,f=c.length;M<f;M++){o.isInterleavedBufferAttribute?p=c[M]*o.data.stride+o.offset:p=c[M]*h;for(let m=0;m<h;m++)d[g++]=l[p++]}return new pi(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class op{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Qc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Qc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Qc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const en=new U;class Ua{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Ya(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ua(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ic(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):sc(t,this.data.array)}}const Ao=new U,lp=new U,cp=new zt;class qn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ao.subVectors(i,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||cp.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hp=0;class ds extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=vr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Sd,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qd extends ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Es;const ar=new U,ws=new U,Ts=new U,As=new Ct,or=new Ct,Yd=new ae,Xr=new U,lr=new U,qr=new U,jc=new Ct,Ro=new Ct,th=new Ct;class dp extends Fe{constructor(t=new qd){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new op(e,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Ua(i,3,0,!1)),Es.setAttribute("uv",new Ua(i,2,3,!1))}this.geometry=Es,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),Yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Yr(Xr.set(-.5,-.5,0),Ts,a,ws,s,r),Yr(lr.set(.5,-.5,0),Ts,a,ws,s,r),Yr(qr.set(.5,.5,0),Ts,a,ws,s,r),jc.set(0,0),Ro.set(1,0),th.set(1,1);let o=t.ray.intersectTriangle(Xr,lr,qr,!1,ar);if(o===null&&(Yr(lr.set(-.5,.5,0),Ts,a,ws,s,r),Ro.set(0,1),o=t.ray.intersectTriangle(Xr,qr,lr,!1,ar),o===null))return;const c=t.ray.origin.distanceTo(ar);c<t.near||c>t.far||e.push({distance:c,point:ar.clone(),uv:Pn.getInterpolation(ar,Xr,lr,qr,jc,Ro,th,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Yr(n,t,e,i,s,r){As.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(or.x=r*As.x-s*As.y,or.y=s*As.x+r*As.y):or.copy(As),n.copy(t),n.x+=or.x,n.y+=or.y,n.applyMatrix4(Yd)}const ai=new U,Co=new U,Kr=new U,Zr=new U;class Ka{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Co.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(Co);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=Zr.dot(this.direction),c=-Zr.dot(Kr),l=Zr.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Co).addScaledVector(Kr,d),p}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);const i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,M=e.y-a.y,f=e.z-a.z,m=i.x-a.x,x=i.y-a.y,w=i.z-a.z,E=Math.abs(c),P=Math.abs(l),R=Math.abs(h);let _,v,C,T,y,L,F,A,k,B,z,Y;if(E>=P&&E>=R?(C=c,L=u,k=g,Y=m,c>=0?(_=l,v=h,T=d,y=p,F=M,A=f,B=x,z=w):(_=h,v=l,T=p,y=d,F=f,A=M,B=w,z=x)):P>=R?(C=l,L=d,k=M,Y=x,l>=0?(_=h,v=c,T=p,y=u,F=f,A=g,B=w,z=m):(_=c,v=h,T=u,y=p,F=g,A=f,B=m,z=w)):(C=h,L=p,k=f,Y=w,h>=0?(_=c,v=l,T=u,y=d,F=g,A=M,B=m,z=x):(_=l,v=c,T=d,y=u,F=M,A=g,B=x,z=m)),C===0)return null;const I=_/C,G=v/C,X=1/C,nt=T-I*L,St=y-G*L,J=F-I*k,xt=A-G*k,Et=B-I*Y,It=z-G*Y,vt=Et*xt-It*J,Gt=nt*It-St*Et,Te=J*St-xt*nt;if(s){if(vt<0||Gt<0||Te<0)return null}else if((vt<0||Gt<0||Te<0)&&(vt>0||Gt>0||Te>0))return null;const Ft=vt+Gt+Te;if(Ft===0)return null;const oe=X*(vt*L+Gt*k+Te*Y);return(Ft>0?oe<0:oe>0)?null:this.at(oe/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ii extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const eh=new ae,Ki=new Ka,Jr=new js,nh=new U,Qr=new U,jr=new U,ta=new U,Po=new U,ea=new U,ih=new U,na=new U;class Pe extends Fe{constructor(t=new we,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Po.fromBufferAttribute(u,t),a?ea.addScaledVector(Po,h):ea.addScaledVector(Po.sub(e),h))}e.add(ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Jr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Jr,nh)===null||Ki.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(eh),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const f=d[g],m=a[f.materialIndex],x=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let E=x,P=w;E<P;E+=3){const R=o.getX(E),_=o.getX(E+1),v=o.getX(E+2);s=ia(this,m,t,i,l,h,u,R,_,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let f=g,m=M;f<m;f+=3){const x=o.getX(f),w=o.getX(f+1),E=o.getX(f+2);s=ia(this,a,t,i,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const f=d[g],m=a[f.materialIndex],x=Math.max(f.start,p.start),w=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let E=x,P=w;E<P;E+=3){const R=E,_=E+1,v=E+2;s=ia(this,m,t,i,l,h,u,R,_,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let f=g,m=M;f<m;f+=3){const x=f,w=f+1,E=f+2;s=ia(this,a,t,i,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function up(n,t,e,i,s,r,a,o){let c;if(t.side===fn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ss,o),c===null)return null;na.copy(o),na.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(na);return l<e.near||l>e.far?null:{distance:l,point:na.clone(),object:n}}function ia(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Qr),n.getVertexPosition(c,jr),n.getVertexPosition(l,ta);const h=up(n,t,e,i,Qr,jr,ta,ih);if(h){const u=new U;Pn.getBarycoord(ih,Qr,jr,ta,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,c,l,u,new Ct)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,c,l,u,new Ct)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new U,materialIndex:0};Pn.getNormal(Qr,jr,ta,d.normal),h.face=d,h.barycoord=u}return h}class Kd extends je{constructor(t=null,e=1,i=1,s,r,a,o,c,l=qe,h=qe,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sh extends pi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rs=new ae,rh=new ae,sa=[],ah=new hs,fp=new ae,cr=new Pe,hr=new js;class pp extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),ah.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),hr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),rh.multiplyMatrices(i,Rs),cr.matrixWorld=rh,cr.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){const c=sa[a];c.instanceId=r,c.object=this,e.push(c)}sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kd(new Float32Array(s*this.count),s,this.count,Ql,Hn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zi=new js,mp=new Ct(.5,.5),ra=new U;class Pr{constructor(t=new qn,e=new qn,i=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],M=r[9],f=r[10],m=r[11],x=r[12],w=r[13],E=r[14],P=r[15];if(s[0].setComponents(l-a,p-h,m-g,P-x).normalize(),s[1].setComponents(l+a,p+h,m+g,P+x).normalize(),s[2].setComponents(l+o,p+u,m+M,P+w).normalize(),s[3].setComponents(l-o,p-u,m-M,P-w).normalize(),i)s[4].setComponents(c,d,f,E).normalize(),s[5].setComponents(l-c,p-d,m-f,P-E).normalize();else if(s[4].setComponents(l-c,p-d,m-f,P-E).normalize(),e===Gn)s[5].setComponents(l+c,p+d,m+f,P+E).normalize();else if(e===Ar)s[5].setComponents(c,d,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=mp.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const oh=new ae;class lc{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pr),i[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new lc().copy(this)}}class Gs extends ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fa=new U,Oa=new U,lh=new ae,dr=new Ka,aa=new js,Lo=new U,ch=new U;class Zd extends Fe{constructor(t=new we,e=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s-1),Oa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fa.distanceTo(Oa);t.setAttribute("lineDistance",new he(i,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;lh.copy(s).invert(),dr.copy(t.ray).applyMatrix4(lh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=p,f=g-1;M<f;M+=l){const m=h.getX(M),x=h.getX(M+1),w=oa(this,t,dr,c,m,x,M);w&&e.push(w)}if(this.isLineLoop){const M=h.getX(g-1),f=h.getX(p),m=oa(this,t,dr,c,M,f,g-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=p,f=g-1;M<f;M+=l){const m=oa(this,t,dr,c,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){const M=oa(this,t,dr,c,g-1,p,g-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oa(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(Fa.fromBufferAttribute(o,s),Oa.fromBufferAttribute(o,r),e.distanceSqToSegment(Fa,Oa,Lo,ch)>i)return;Lo.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Lo);if(!(l<t.near||l>t.far))return{distance:l,point:ch.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const hh=new U,dh=new U;class Sa extends Zd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)hh.fromBufferAttribute(e,s),dh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hh.distanceTo(dh);t.setAttribute("lineDistance",new he(i,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jd extends je{constructor(t=[],e=Vs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gp extends je{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $s extends je{constructor(t,e,i=jn,s,r,a,o=qe,c=qe,l,h=Oi,u=1){if(h!==Oi&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Qd extends $s{constructor(t,e=jn,i=Vs,s,r,a=qe,o=qe,c,l=Oi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jd extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Sn extends we{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(M,f,m,x,w,E,P,R,_,v,C){const T=E/_,y=P/v,L=E/2,F=P/2,A=R/2,k=_+1,B=v+1;let z=0,Y=0;const I=new U;for(let G=0;G<B;G++){const X=G*y-F;for(let nt=0;nt<k;nt++){const St=nt*T-L;I[M]=St*x,I[f]=X*w,I[m]=A,l.push(I.x,I.y,I.z),I[M]=0,I[f]=0,I[m]=R>0?1:-1,h.push(I.x,I.y,I.z),u.push(nt/_),u.push(1-G/v),z+=1}}for(let G=0;G<v;G++)for(let X=0;X<_;X++){const nt=d+X+k*G,St=d+X+k*(G+1),J=d+(X+1)+k*(G+1),xt=d+(X+1)+k*G;c.push(nt,St,xt),c.push(St,J,xt),Y+=6}o.addGroup(p,Y,C),p+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class cc extends we{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=i*2+r,M=s+1,f=new U,m=new U;for(let x=0;x<=g;x++){let w=0,E=0,P=0,R=0;if(x<=i){const C=x/i,T=C*Math.PI/2;E=-h-t*Math.cos(T),P=t*Math.sin(T),R=-t*Math.cos(T),w=C*u}else if(x<=i+r){const C=(x-i)/r;E=-h+C*e,P=t,R=0,w=u+C*d}else{const C=(x-i-r)/i,T=C*Math.PI/2;E=h+t*Math.sin(T),P=t*Math.cos(T),R=t*Math.sin(T),w=u+d+C*u}const _=Math.max(0,Math.min(1,w/p));let v=0;x===0?v=.5/s:x===g&&(v=-.5/s);for(let C=0;C<=s;C++){const T=C/s,y=T*Math.PI*2,L=Math.sin(y),F=Math.cos(y);m.x=-P*F,m.y=E,m.z=P*L,o.push(m.x,m.y,m.z),f.set(-P*F,R,P*L),f.normalize(),c.push(f.x,f.y,f.z),l.push(T+v,_)}if(x>0){const C=(x-1)*M;for(let T=0;T<s;T++){const y=C+T,L=C+T+1,F=x*M+T,A=x*M+T+1;a.push(y,L,F),a.push(L,A,F)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class hc extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new U,h=new Ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zn extends we{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const M=[],f=i/2;let m=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(p,2));function x(){const E=new U,P=new U;let R=0;const _=(e-t)/i;for(let v=0;v<=r;v++){const C=[],T=v/r,y=T*(e-t)+t;for(let L=0;L<=s;L++){const F=L/s,A=F*c+o,k=Math.sin(A),B=Math.cos(A);P.x=y*k,P.y=-T*i+f,P.z=y*B,u.push(P.x,P.y,P.z),E.set(k,_,B).normalize(),d.push(E.x,E.y,E.z),p.push(F,1-T),C.push(g++)}M.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){const T=M[C][v],y=M[C+1][v],L=M[C+1][v+1],F=M[C][v+1];(t>0||C!==0)&&(h.push(T,y,F),R+=3),(e>0||C!==r-1)&&(h.push(y,L,F),R+=3)}l.addGroup(m,R,0),m+=R}function w(E){const P=g,R=new Ct,_=new U;let v=0;const C=E===!0?t:e,T=E===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,f*T,0),d.push(0,T,0),p.push(.5,.5),g++;const y=g;for(let L=0;L<=s;L++){const A=L/s*c+o,k=Math.cos(A),B=Math.sin(A);_.x=C*B,_.y=f*T,_.z=C*k,u.push(_.x,_.y,_.z),d.push(0,T,0),R.x=k*.5+.5,R.y=B*.5*T+.5,p.push(R.x,R.y),g++}for(let L=0;L<s;L++){const F=P+L,A=y+L;E===!0?h.push(A,A+1,F):h.push(A+1,A,F),v+=3}l.addGroup(m,v,E===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dc extends zn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new dc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xs extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],M=[],f=[];for(let m=0;m<h;m++){const x=m*d-a;for(let w=0;w<l;w++){const E=w*u-r;g.push(E,-x,0),M.push(0,0,1),f.push(w/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const w=x+l*m,E=x+l*(m+1),P=x+1+l*(m+1),R=x+1+l*m;p.push(w,E,R),p.push(E,P,R)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.width,t.height,t.widthSegments,t.heightSegments)}}class ka extends we{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,p=new U,g=new Ct;for(let M=0;M<=s;M++){for(let f=0;f<=i;f++){const m=r+f/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let M=0;M<s;M++){const f=M*(i+1);for(let m=0;m<i;m++){const x=m+f,w=x,E=x+i+1,P=x+i+2,R=x+1;o.push(w,E,R),o.push(E,P,R)}}this.setIndex(o),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fi extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new U,d=new U,p=[],g=[],M=[],f=[];for(let m=0;m<=i;m++){const x=[],w=m/i,E=a+w*o,P=t*Math.cos(E),R=Math.sqrt(t*t-P*P);let _=0;m===0&&a===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){const C=v/e,T=s+C*r;u.x=-R*Math.cos(T),u.y=P,u.z=R*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),f.push(C+_,1-w),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const w=h[m][x+1],E=h[m][x],P=h[m+1][x],R=h[m+1][x+1];(m!==0||a>0)&&p.push(w,E,R),(m!==i-1||c<Math.PI)&&p.push(E,P,R)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function qs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(uh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(uh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function nn(n){const t={};for(let e=0;e<n.length;e++){const i=qs(n[e]);for(const s in i)t[s]=i[s]}return t}function uh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _p(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const xp={clone:qs,merge:nn};var vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Sp extends ki{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dr extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yp extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bp extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ep extends Gs{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class eu extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class wp extends eu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Do=new ae,fh=new U,ph=new U;class Tp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Do,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const la=new U,ca=new Mn,Wn=new U;class nu extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(la,ca,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wi=new U,mh=new Ct,gh=new Ct;class an extends nu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class iu extends nu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ap extends Tp{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rp extends eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Ap}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Cs=-90,Ps=1;class Ll extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Cs,Ps,t,e);s.layers=this.layers,this.add(s);const r=new an(Cs,Ps,t,e);r.layers=this.layers,this.add(r);const a=new an(Cs,Ps,t,e);a.layers=this.layers,this.add(a);const o=new an(Cs,Ps,t,e);o.layers=this.layers,this.add(o);const c=new an(Cs,Ps,t,e);c.layers=this.layers,this.add(c);const l=new an(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Cp extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const _h=new ae;class Pp{constructor(t,e,i=0,s=1/0){this.ray=new Ka(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,i=[]){return Dl(t,this,i,e),i.sort(xh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dl(t[s],this,i,e);return i.sort(xh),i}}function xh(n,t){return n.distance-t.distance}function Dl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Dl(r[a],t,e,!0)}}class vh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lp extends Sa{constructor(t=10,e=10,i=4473924,s=8947848){i=new $t(i),s=new $t(s);const r=e/2,a=t/e,o=t/2,c=[],l=[];for(let d=0,p=0,g=-o;d<=e;d++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const M=d===r?i:s;M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3}const h=new we;h.setAttribute("position",new he(c,3)),h.setAttribute("color",new he(l,3));const u=new Gs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Dp extends Hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Mh(n,t,e,i){const s=Ip(i);switch(e){case Ud:return n*t;case Ql:return n*t/s.components*s.byteLength;case jl:return n*t/s.components*s.byteLength;case rs:return n*t*2/s.components*s.byteLength;case tc:return n*t*2/s.components*s.byteLength;case Fd:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case ec:return n*t*4/s.components*s.byteLength;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(n,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(n,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case al:case Ca:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case El:case wl:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ip(n){switch(n){case vn:case Ld:return{byteLength:1,components:1};case Tr:case Dd:case ti:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case jn:case Kl:case Hn:return{byteLength:4,components:1};case Id:case Nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function su(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Np(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],M=u[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const M=u[p];n.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Dm=`uniform sampler2D dfgLUT;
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
}`,Im=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:kp,alphatest_fragment:zp,alphatest_pars_fragment:Bp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Wp,begin_vertex:$p,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:jp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:dm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Tm,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:ym,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Em,lights_pars_begin:wm,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Bm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Wm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:Km,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Qm,normal_fragment_maps:jm,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:dg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:xg,shadowmask_pars_fragment:vg,skinbase_vertex:Mg,skinning_pars_vertex:Sg,skinning_vertex:yg,skinnormal_vertex:bg,specularmap_fragment:Eg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ig,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:kg,cube_frag:zg,depth_vert:Bg,depth_frag:Hg,distance_vert:Gg,distance_frag:Vg,equirect_vert:Wg,equirect_frag:$g,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:Kg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:Qg,meshmatcap_frag:jg,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:d0,sprite_vert:u0,sprite_frag:f0},_t={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Yn={basic:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:nn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:nn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new $t(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:nn([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:nn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:nn([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:nn([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:nn([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:nn([_t.lights,_t.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Yn.physical={uniforms:nn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const ha={r:0,b:0,g:0},p0=new ae,ru=new zt;ru.set(-1,0,0,0,1,0,0,0,1);function m0(n,t,e,i,s,r){const a=new $t(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null;function p(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){const E=x.backgroundBlurriness>0;w=t.get(w,E)}return w}function g(x){let w=!1;const E=p(x);E===null?f(a,o):E&&E.isColor&&(f(E,1),w=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(x,w){const E=p(w);E&&E.isCubeTexture?(l===void 0&&(l=new Pe(new Sn(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:qs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ru),l.material.toneMapped=jt.getTransfer(E.colorSpace)!==ce,(h!==E||u!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Pe(new Xs(2,2),new ki({name:"BackgroundMaterial",uniforms:qs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=jt.getTransfer(E.colorSpace)!==ce,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,w){x.getRGB(ha,tu(n)),e.buffers.color.setClear(ha.r,ha.g,ha.b,w,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,f(a,o)},render:g,addToRenderList:M,dispose:m}}function g0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(y,L,F,A,k){let B=!1;const z=u(y,A,F,L);r!==z&&(r=z,l(r.object)),B=p(y,A,F,k),B&&g(y,A,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,E(y,L,F,A),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,F,A){const k=A.wireframe===!0;let B=i[L.id];B===void 0&&(B={},i[L.id]=B);const z=y.isInstancedMesh===!0?y.id:0;let Y=B[z];Y===void 0&&(Y={},B[z]=Y);let I=Y[F.id];I===void 0&&(I={},Y[F.id]=I);let G=I[k];return G===void 0&&(G=d(c()),I[k]=G),G}function d(y){const L=[],F=[],A=[];for(let k=0;k<e;k++)L[k]=0,F[k]=0,A[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:A,object:y,attributes:{},index:null}}function p(y,L,F,A){const k=r.attributes,B=L.attributes;let z=0;const Y=F.getAttributes();for(const I in Y)if(Y[I].location>=0){const X=k[I];let nt=B[I];if(nt===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),X===void 0||X.attribute!==nt||nt&&X.data!==nt.data)return!0;z++}return r.attributesNum!==z||r.index!==A}function g(y,L,F,A){const k={},B=L.attributes;let z=0;const Y=F.getAttributes();for(const I in Y)if(Y[I].location>=0){let X=B[I];X===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));const nt={};nt.attribute=X,X&&X.data&&(nt.data=X.data),k[I]=nt,z++}r.attributes=k,r.attributesNum=z,r.index=A}function M(){const y=r.newAttributes;for(let L=0,F=y.length;L<F;L++)y[L]=0}function f(y){m(y,0)}function m(y,L){const F=r.newAttributes,A=r.enabledAttributes,k=r.attributeDivisors;F[y]=1,A[y]===0&&(n.enableVertexAttribArray(y),A[y]=1),k[y]!==L&&(n.vertexAttribDivisor(y,L),k[y]=L)}function x(){const y=r.newAttributes,L=r.enabledAttributes;for(let F=0,A=L.length;F<A;F++)L[F]!==y[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function w(y,L,F,A,k,B,z){z===!0?n.vertexAttribIPointer(y,L,F,k,B):n.vertexAttribPointer(y,L,F,A,k,B)}function E(y,L,F,A){M();const k=A.attributes,B=F.getAttributes(),z=L.defaultAttributeValues;for(const Y in B){const I=B[Y];if(I.location>=0){let G=k[Y];if(G===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){const X=G.normalized,nt=G.itemSize,St=t.get(G);if(St===void 0)continue;const J=St.buffer,xt=St.type,Et=St.bytesPerElement,It=xt===n.INT||xt===n.UNSIGNED_INT||G.gpuType===Kl;if(G.isInterleavedBufferAttribute){const vt=G.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Te=G.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ft=0;Ft<I.locationSize;Ft++)m(I.location+Ft,vt.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ft=0;Ft<I.locationSize;Ft++)f(I.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ft=0;Ft<I.locationSize;Ft++)w(I.location+Ft,nt/I.locationSize,xt,X,Gt*Et,(Te+nt/I.locationSize*Ft)*Et,It)}else{if(G.isInstancedBufferAttribute){for(let vt=0;vt<I.locationSize;vt++)m(I.location+vt,G.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let vt=0;vt<I.locationSize;vt++)f(I.location+vt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let vt=0;vt<I.locationSize;vt++)w(I.location+vt,nt/I.locationSize,xt,X,nt*Et,nt/I.locationSize*vt*Et,It)}}else if(z!==void 0){const X=z[Y];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(I.location,X);break;case 3:n.vertexAttrib3fv(I.location,X);break;case 4:n.vertexAttrib4fv(I.location,X);break;default:n.vertexAttrib1fv(I.location,X)}}}}x()}function P(){C();for(const y in i){const L=i[y];for(const F in L){const A=L[F];for(const k in A){const B=A[k];for(const z in B)h(B[z].object),delete B[z];delete A[k]}}delete i[y]}}function R(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const F in L){const A=L[F];for(const k in A){const B=A[k];for(const z in B)h(B[z].object),delete B[z];delete A[k]}}delete i[y.id]}function _(y){for(const L in i){const F=i[L];for(const A in F){const k=F[A];if(k[y.id]===void 0)continue;const B=k[y.id];for(const z in B)h(B[z].object),delete B[z];delete k[y.id]}}}function v(y){for(const L in i){const F=i[L],A=y.isInstancedMesh===!0?y.id:0,k=F[A];if(k!==void 0){for(const B in k){const z=k[B];for(const Y in z)h(z[Y].object),delete z[Y];delete k[B]}delete F[A],Object.keys(F).length===0&&delete i[L]}}}function C(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:f,disableUnusedAttributes:x}}function _0(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Zn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const v=_===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vn&&_!==Hn&&!v&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:E,maxSamples:P,samples:R}}function v0(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new qn,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,M=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):l();else{const x=r?0:i,w=x*4;let E=m.clippingState||null;c.value=E,E=h(g,d,w,p);for(let P=0;P!==w;++P)E[P]=e[P];m.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const M=u!==null?u.length:0;let f=null;if(M!==0){if(f=c.value,g!==!0||f===null){const m=p+M*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,E=p;w!==M;++w,E+=4)a.copy(u[w]).applyMatrix4(x,o),a.normal.toArray(f,E),f[E+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,f}}class uc extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Bs});r.uniforms.tEquirect.value=e;const a=new Pe(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=un),new Ll(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Sh=256,M0=3,S0=20,au=256,ou=16,y0=3,b0=new U,E0=new $t;class za{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ll(1,10,null),this._boxMesh=new Pe(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=b0}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(E0));const f=new Ll(i,s,h);return f.position.copy(o),f.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sh,Gd(t))}_fromTexture(t,e){t.mapping===Vs||t.mapping===wr?this._setSize(t.image.length===0?Sh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=yh(t,!1,!1),i=Math.log2(t)-M0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vs||t.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w0(),this._integrationMaterial=T0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ou);for(let a=0;a<=i;a++){const o=za.lodToRoughness(a,i);if(a>i-y0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(au*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function yh(n,t,e){return new uc(n,{minFilter:Li,generateMipmaps:t,type:ti,colorSpace:La,depthBuffer:e})}function Ir(n,t,e){return new ki({name:n,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:fn,blending:Bs,depthTest:!1,depthWrite:!1})}function w0(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${au}u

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
	`)}function T0(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ou}},`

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
	`)}function A0(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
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
	`)}function bh(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===ro||p===ao)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new uc(g.height);return M.fromEquirectangularTexture(n,d),t.set(d,M),d.addEventListener("dispose",l),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===ro||p===ao,M=p===Vs||p===wr;if(g||M){let f=e.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new za(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{const x=d.image;return g&&x&&x.height>0||M&&x&&c(x)?(i===null&&(i=new za(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===ro?d.mapping=Vs:p===ao&&(d.mapping=wr),d}function c(d){let p=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&p++;return p===g}function l(d){const p=d.target;p.removeEventListener("dispose",l);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function C0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ma("WebGLRenderer: "+i+" extension not supported."),s}}}function P0(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const M=r.get(g);M&&(t.remove(M),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){const M=g.attributes;for(const f in M)t.update(M[f],n.ARRAY_BUFFER)}function u(g){const M=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const x=M!==null?M.array.length:f.array.length/3-1,w=f.count>=65535?Xd:$d,E=new w(Math.ceil(x/3)*6,1),P=E.array;if(M!==null){const _=M.array;m=M.version;for(let v=0,C=0;v<x;v+=3){const T=_[v+0],y=_[v+1],L=_[v+2];P[C++]=T,P[C++]=y,P[C++]=y,P[C++]=L,P[C++]=L,P[C++]=T}}else{m=f.version;for(let _=0,v=0;_<x;_+=3){const C=_+0,T=_+1,y=_+2;P[v++]=C,P[v++]=T,P[v++]=T,P[v++]=y,P[v++]=y,P[v++]=C}}E.version=m;const R=r.get(g);R&&t.remove(R),r.set(g,E)}function d(g){const M=r.get(g);if(M){const f=g.index;f!==null&&M.version<f.version&&u(g)}else u(g);return r.get(g)}function p(){for(const g in s){const M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function L0(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let M=0;for(let f=0;f<p;f++)M+=d[f];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function D0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function I0(n,t,e){const i=new WeakMap,s=new Ee;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),M===!0&&(w=3);let E=o.attributes.position.count*w,P=1;E>t.maxTextureSize&&(P=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const R=new Float32Array(E*P*4*u),_=new Vd(R,E,P,u);_.type=Hn,_.needsUpdate=!0;const v=w*4;for(let T=0;T<u;T++){const y=f[T],L=m[T],F=x[T],A=E*P*4*T;for(let k=0;k<y.count;k++){const B=k*v;p===!0&&(s.fromBufferAttribute(y,k),R[A+B+0]=s.x,R[A+B+1]=s.y,R[A+B+2]=s.z,R[A+B+3]=0),g===!0&&(s.fromBufferAttribute(L,k),R[A+B+4]=s.x,R[A+B+5]=s.y,R[A+B+6]=s.z,R[A+B+7]=0),M===!0&&(s.fromBufferAttribute(F,k),R[A+B+8]=s.x,R[A+B+9]=s.y,R[A+B+10]=s.z,R[A+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Ct(E,P)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function N0(n,t,e,i,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const U0={[bd]:"LINEAR_TONE_MAPPING",[Ed]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Td]:"ACES_FILMIC_TONE_MAPPING",[Rd]:"AGX_TONE_MAPPING",[Cd]:"NEUTRAL_TONE_MAPPING",[Ad]:"CUSTOM_TONE_MAPPING"};function F0(n,t,e,i,s,r){const a=new Qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new we;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));const u=new Sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(h,u),p=new iu(-1,1,1,-1,0,1);let g=null,M=null,f=!1,m,x=null,w=[],E=!1;this.setSize=function(P,R){a.setSize(P,R),o!==null&&o.setSize(P,R),c!==null&&c.setSize(P,R);for(let _=0;_<w.length;_++){const v=w[_];v.setSize&&v.setSize(P,R)}},this.setEffects=function(P){w=P,E=w.length>0&&w[0].isRenderPass===!0;const R=a.width,_=a.height;w.length>0&&o===null&&(o=new Qn(R,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(R,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}));const v=s===!0&&w.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&l===null&&(l=new $s(R,_),r===!0&&(l.format=Di,l.type=Ws)),a.dispose(),a.depthTexture=v?l:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<w.length;C++){const T=w[C];T.setSize&&T.setSize(R,_),v&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(P,R){if(f||P.toneMapping===ui&&w.length===0)return!1;if(x=R,R!==null){const _=R.width,v=R.height;(a.width!==_||a.height!==v)&&this.setSize(_,v)}return E===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=ui,!0},this.hasRenderPass=function(){return E},this.end=function(P,R){P.toneMapping=m,f=!0;let _=a,v=o;for(let C=0;C<w.length;C++){const T=w[C];T.enabled!==!1&&(T.render(P,v,_,R),T.needsSwap!==!1&&(_=v,v=v===o?c:o))}if(g!==P.outputColorSpace||M!==P.toneMapping){g=P.outputColorSpace,M=P.toneMapping,u.defines={},jt.getTransfer(g)===ce&&(u.defines.SRGB_TRANSFER="");const C=U0[M];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(x),P.render(d,p),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const lu=new je,cu=new $s(1,1),hu=new Qd(1),du=new Vd,uu=new Kf,fu=new Jd,wh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function tr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Za(n,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function k0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function B0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function H0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,i))return;Ch.set(i),n.uniformMatrix2fv(this.addr,!1,Ch),ke(e,i)}}function G0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,i))return;Rh.set(i),n.uniformMatrix3fv(this.addr,!1,Rh),ke(e,i)}}function V0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,i))return;Ah.set(i),n.uniformMatrix4fv(this.addr,!1,Ah),ke(e,i)}}function W0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function X0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function Y0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function K0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function Ja(n){return n.version===0&&(n.compareFunction=zd,n.needsUpdate=!0),n}function Q0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ja(cu):r=lu,e.setTexture2D(t||r,s)}function j0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||uu,s)}function t_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ja(hu):r=fu,e.setTextureCube(t||r,s)}function e_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||du,s)}function n_(n){switch(n){case 5126:return O0;case 35664:return k0;case 35665:return z0;case 35666:return B0;case 35674:return H0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return W0;case 35667:case 35671:return $0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return K0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(n,t){n.uniform1fv(this.addr,t)}function s_(n,t){const e=tr(t,this.size,2);n.uniform2fv(this.addr,e)}function r_(n,t){const e=tr(t,this.size,3);n.uniform3fv(this.addr,e)}function a_(n,t){const e=tr(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){const e=tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l_(n,t){const e=tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c_(n,t){const e=tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h_(n,t){n.uniform1iv(this.addr,t)}function d_(n,t){n.uniform2iv(this.addr,t)}function u_(n,t){n.uniform3iv(this.addr,t)}function f_(n,t){n.uniform4iv(this.addr,t)}function p_(n,t){n.uniform1uiv(this.addr,t)}function m_(n,t){n.uniform2uiv(this.addr,t)}function g_(n,t){n.uniform3uiv(this.addr,t)}function __(n,t){n.uniform4uiv(this.addr,t)}function x_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ja(cu):a=lu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function v_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uu,r[a])}function M_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ja(hu):a=fu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function S_(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||du,r[a])}function y_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return d_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}class b_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}}class E_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}}class w_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function Ph(n,t){n.seq.push(t),n.map[t.id]=t}function T_(n,t,e){const i=n.name,s=i.length;for(Io.lastIndex=0;;){const r=Io.exec(i),a=Io.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ph(e,l===void 0?new b_(o,n,t):new E_(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new w_(o),Ph(e,u)),e=u}}}class ya{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);T_(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Lh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const A_=37297;let R_=0;function C_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Dh=new zt;function P_(n){jt._getMatrix(Dh,jt.workingColorSpace,n);const t=`mat3( ${Dh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case Da:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ih(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C_(n.getShaderSource(t),o)}else return r}function L_(n,t){const e=P_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const D_={[bd]:"Linear",[Ed]:"Reinhard",[wd]:"Cineon",[Td]:"ACESFilmic",[Rd]:"AgX",[Cd]:"Neutral",[Ad]:"Custom"};function I_(n,t){const e=D_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new U;function N_(){jt.getLuminanceCoefficients(da);const n=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function F_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function gr(n){return n!==""}function Nh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(n){return n.replace(k_,z_)}function z_(n,t){const e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Il(e)}const B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(n){return n.replace(B_,H_)}function H_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const G_={[zs]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function V_(n){return G_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const W_={[wr]:"ENVMAP_MODE_REFRACTION"};function $_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const X_={[yd]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function q_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":X_[n.combine]||"ENVMAP_BLENDING_NONE"}function Y_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=V_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$_(e),u=q_(e),d=U_(e),p=F_(r),g=s.createProgram();let M,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gr).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gr).join(`
`),f.length>0&&(f+=`
`)):(M=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),f=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?qt.tonemapping_pars_fragment:"",e.toneMapping!==ui?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=Il(a),a=Nh(a,e),a=Uh(a,e),o=Il(o),o=Nh(o,e),o=Uh(o,e),a=Fh(a),o=Fh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=m+M+a,w=m+f+o,E=Lh(s,s.VERTEX_SHADER,x),P=Lh(s,s.FRAGMENT_SHADER,w);s.attachShader(g,E),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(T){if(n.debug.checkShaderErrors){const y=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(P)||"",A=y.trim(),k=L.trim(),B=F.trim();let z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,P);else{const I=Ih(s,E,"vertex"),G=Ih(s,P,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+I+`
`+G)}else A!==""?Ot("WebGLProgram: Program Info Log:",A):(k===""||B==="")&&(Y=!1);Y&&(T.diagnostics={runnable:z,programLog:A,vertexShader:{log:k,prefix:M},fragmentShader:{log:B,prefix:f}})}s.deleteShader(E),s.deleteShader(P),_=new ya(s,g),v=O_(s,g)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,A_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=P,this}let K_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new J_(t),e.set(t,i)),i}}class J_{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}}function Q_(n){return n===rs||n===Ca||n===Pa}function j_(n,t,e,i,s,r){const a=new ac,o=new Z_,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,v,C,T,y,L){const F=T.fog,A=y.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||k,B),Y=d[_.type];let I=i.precision;_.precision!==null&&(I=i.getMaxPrecision(_.precision),I!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",I,"instead."));const G=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,X=G!==void 0?G.length:0;let nt=0;A.morphAttributes.position!==void 0&&(nt=1),A.morphAttributes.normal!==void 0&&(nt=2),A.morphAttributes.color!==void 0&&(nt=3);let St,J,xt,Et;if(Y){const gt=Yn[Y];St=gt.vertexShader,J=gt.fragmentShader}else{St=_.vertexShader,J=_.fragmentShader;const gt=o.getVertexShaderStage(_),le=o.getFragmentShaderStage(_);o.update(_,gt,le),xt=gt.id,Et=le.id}const It=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Gt=y.isInstancedMesh===!0,Te=y.isBatchedMesh===!0,Ft=!!_.map,oe=!!_.matcap,de=!!z,Zt=de&&z.isPMREMTexture===!0,We=!!_.aoMap,De=!!_.lightMap,ln=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,Vn=!!_.displacementMap,ze=!!_.emissiveMap,yn=!!_.metalnessMap,bn=!!_.roughnessMap,En=_.anisotropy>0,H=_.clearcoat>0,wn=_.diffuseRoughness>0,ge=_.dispersion>0,_e=_.retroreflectivity>0,mt=_.iridescence>0,Ie=_.sheen>0,Nt=_.transmission>0,kt=En&&!!_.anisotropyMap,D=H&&!!_.clearcoatMap,S=H&&!!_.clearcoatNormalMap,W=H&&!!_.clearcoatRoughnessMap,it=wn&&!!_.diffuseRoughnessMap,et=mt&&!!_.iridescenceMap,ot=mt&&!!_.iridescenceThicknessMap,ft=Ie&&!!_.sheenColorMap,Q=Ie&&!!_.sheenRoughnessMap,j=!!_.specularMap,ct=!!_.specularColorMap,N=!!_.specularIntensityMap,tt=Nt&&!!_.transmissionMap,Z=Nt&&!!_.thicknessMap,ht=!!_.gradientMap,at=!!_.alphaMap,lt=_.alphaTest>0,Rt=!!_.alphaHash,Xt=!!_.extensions;let st=ui;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=n.toneMapping);const Lt=Zt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Wt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:J,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:I,batching:Te,batchingColor:Te&&y._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&y.instanceColor!==null,instancingMorph:Gt&&y.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:oe,envMap:de,envMapMode:de&&z.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Lt.length-1:null,envMapSize:Zt?Lt[0].width:null,aoMap:We,lightMap:De,bumpMap:ln,normalMap:Se,displacementMap:Vn,emissiveMap:ze,normalMapObjectSpace:Se&&_.normalMapType===xf,normalMapTangentSpace:Se&&_.normalMapType===Pl,packedNormalMap:Se&&_.normalMapType===Pl&&Q_(_.normalMap.format),metalnessMap:yn,roughnessMap:bn,anisotropy:En,anisotropyMap:kt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:wn,diffuseRoughnessMap:it,dispersion:ge,retroreflection:_e,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:ot,sheen:Ie,sheenColorMap:ft,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ct,specularIntensityMap:N,transmission:Nt,transmissionMap:tt,thicknessMap:Z,gradientMap:ht,opaque:_.transparent===!1&&_.blending===vr&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:lt,alphaHash:Rt,combine:_.combine,mapUv:Ft&&p(_.map.channel),aoMapUv:We&&p(_.aoMap.channel),lightMapUv:De&&p(_.lightMap.channel),bumpMapUv:ln&&p(_.bumpMap.channel),normalMapUv:Se&&p(_.normalMap.channel),displacementMapUv:Vn&&p(_.displacementMap.channel),emissiveMapUv:ze&&p(_.emissiveMap.channel),metalnessMapUv:yn&&p(_.metalnessMap.channel),roughnessMapUv:bn&&p(_.roughnessMap.channel),anisotropyMapUv:kt&&p(_.anisotropyMap.channel),clearcoatMapUv:D&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:ct&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:tt&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:at&&p(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Se||En),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(Ft||at),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:nt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:L.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ci,flipSided:_.side===fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function M(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)v.push(C),v.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(f(v,_),m(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function f(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const v=d[_.type];let C;if(v){const T=Yn[v];C=xp.clone(T.uniforms)}else C=_.uniforms;return C}function w(_,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new Y_(n,v,_,s),l.push(C),h.set(v,C)),C}function E(_){if(--_.usedTimes===0){const v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:w,releaseProgram:E,releaseShaderCache:P,programs:l,dispose:R}}function tx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,M,f,m){let x=n[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:f,group:m},n[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=g,x.materialVariant=a(d),x.groupOrder=M,x.renderOrder=d.renderOrder,x.z=f,x.group=m),t++,x}function c(d,p,g,M,f,m,x){x.reversedDepth===!0&&(f=-f);const w=o(d,p,g,M,f,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(d,p,g,M,f,m){const x=o(d,p,g,M,f,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,p){e.length>1&&e.sort(d||ex),i.length>1&&i.sort(p||kh),s.length>1&&s.sort(p||kh)}function u(){for(let d=t,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function nx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new zh,n.set(i,[a])):s>=r.length?(a=new zh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ix(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function sx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let rx=0;function ax(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ox(n){const t=new ix,e=sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const s=new U,r=new ae,a=new ae;function o(l){let h=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,M=0,f=0,m=0,x=0,w=0,E=0,P=0,R=0,_=0,v=0,C=0,T=0;l.sort(ax);for(let L=0,F=l.length;L<F;L++){const A=l[L],k=A.color,B=A.intensity,z=A.distance;let Y=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===rs?Y=A.shadow.map.texture:Y=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(A.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(A.sh.coefficients[I],B);T++}else if(A.isSunLight){const I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const G=A.shadow,X=e.get(A);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=Y;const nt=G.getViewportCount();for(let St=0;St<nt;St++)i.sunShadowMatrix[M+St]=G.getMatrix(St),i.sunShadowCascade[M+St]=G._cascadeData[St];M+=nt,g++}i.sun[p]=I,p++}else if(A.isDirectionalLight){const I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const G=A.shadow,X=e.get(A);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=A.shadow.matrix,P++}i.directional[f]=I,f++}else if(A.isSpotLight){const I=t.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(k).multiplyScalar(B),I.distance=z,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,i.spot[x]=I;const G=A.shadow;if(A.map&&(i.spotLightMap[v]=A.map,v++,G.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[x]=G.matrix,A.castShadow){const X=e.get(A);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=Y,_++}x++}else if(A.isRectAreaLight){const I=t.get(A);I.color.copy(k).multiplyScalar(B),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=I,w++}else if(A.isPointLight){const I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){const G=A.shadow,X=e.get(A);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=A.shadow.matrix,R++}i.point[m]=I,m++}else if(A.isHemisphereLight){const I=t.get(A);I.skyColor.copy(A.color).multiplyScalar(B),I.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[E]=I,E++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const y=i.hash;(y.sunLength!==p||y.directionalLength!==f||y.pointLength!==m||y.spotLength!==x||y.rectAreaLength!==w||y.hemiLength!==E||y.numSunShadows!==g||y.numDirectionalShadows!==P||y.numPointShadows!==R||y.numSpotShadows!==_||y.numSpotMaps!==v||y.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=f,i.spot.length=x,i.rectArea.length=w,i.point.length=m,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+v-C,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,y.sunLength=p,y.directionalLength=f,y.pointLength=m,y.spotLength=x,y.rectAreaLength=w,y.hemiLength=E,y.numSunShadows=g,y.numDirectionalShadows=P,y.numPointShadows=R,y.numSpotShadows=_,y.numSpotMaps=v,y.numLightProbes=T,i.version=rx++)}function c(l,h){let u=0,d=0,p=0,g=0,M=0,f=0;const m=h.matrixWorldInverse;for(let x=0,w=l.length;x<w;x++){const E=l[x];if(E.isSunLight){const P=i.sun[u];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),u++}else if(E.isDirectionalLight){const P=i.directional[d];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),d++}else if(E.isSpotLight){const P=i.spot[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(E.isRectAreaLight){const P=i.rectArea[M];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){const P=i.point[p];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){const P=i.hemi[f];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:i}}function Bh(n){const t=new ox(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function lx(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Bh(n),t.set(s,[o])):r>=a.length?(o=new Bh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`,dx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ux=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Hh=new ae,ur=new U,No=new U;function fx(n,t,e){let i=new Pr;const s=new Ct,r=new Ct,a=new Ee,o=new yp,c=new bp,l={},h=e.maxTextureSize,u={[ss]:fn,[fn]:ss,[ci]:ci},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Pe(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let m=this.type;this.render=function(R,_,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Yu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);const C=n.getRenderTarget(),T=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Bs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=m!==this.type;F&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(k=>k.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,k=R.length;A<k;A++){const B=R[A],z=B.shadow;if(z===void 0){Ot("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));const I=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=I,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===mr){if(B.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Qn(s.x,s.y,{format:rs,type:ti,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new $s(s.x,s.y,Hn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe}else B.isPointLight?(z.map=new uc(s.x),z.map.depthTexture=new Qd(s.x,jn)):(z.map=new Qn(s.x,s.y),z.map.depthTexture=new $s(s.x,s.y,jn)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===zs?(z.map.depthTexture.compareFunction=I?kd:Od,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,v);const X=z.camera.layers.mask&4294967294?z.camera.layers:v.layers;for(let nt=0;nt<G;nt++){const St=z.getCamera(nt);if(B.isPointLight){const J=z.camera,xt=z.matrix,Et=B.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),ur.setFromMatrixPosition(B.matrixWorld),J.position.copy(ur),No.copy(J.position),No.add(dx[nt]),J.up.copy(ux[nt]),J.lookAt(No),J.updateMatrixWorld(),xt.makeTranslation(-ur.x,-ur.y,-ur.z),Hh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hh,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(z.map),n.clear());const J=z.getViewport(nt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(a)}i=z.getFrustum(nt),E(_,v,St,B,X,this.type)}z.isPointLightShadow!==!0&&this.type===mr&&x(z,v),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(C,T,y)};function x(R,_){const v=t.update(M);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Qn(s.x,s.y,{format:rs,type:ti}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(_,null,v,d,M,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(_,null,v,p,M,null)}function w(R,_,v,C){let T=null;const y=v.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(y!==void 0)T=y;else if(T=v.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=T.uuid,F=_.uuid;let A=l[L];A===void 0&&(A={},l[L]=A);let k=A[F];k===void 0&&(k=T.clone(),A[F]=k,_.addEventListener("dispose",P)),T=k}if(T.visible=_.visible,T.wireframe=_.wireframe,C===mr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=n.properties.get(T);L.light=v}return T}function E(R,_,v,C,T,y){if(R.visible===!1)return;if(R.layers.test(T)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===mr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,R.matrixWorld);const A=t.update(R),k=R.material;if(Array.isArray(k)){const B=A.groups;for(let z=0,Y=B.length;z<Y;z++){const I=B[z],G=k[I.materialIndex];if(G&&G.visible){const X=w(R,G,C,y);R.onBeforeShadow(n,R,_,v,A,X,I),n.renderBufferDirect(v,null,A,X,R,I),R.onAfterShadow(n,R,_,v,A,X,I)}}}else if(k.visible){const B=w(R,k,C,y);R.onBeforeShadow(n,R,_,v,A,B,null),n.renderBufferDirect(v,null,A,B,R,null),R.onAfterShadow(n,R,_,v,A,B,null)}}const F=R.children;for(let A=0,k=F.length;A<k;A++)E(F[A],_,v,C,T,y)}function P(R){R.target.removeEventListener("dispose",P);for(const v in l){const C=l[v],T=R.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function px(n,t){function e(){let N=!1;const tt=new Ee;let Z=null;const ht=new Ee(0,0,0,0);return{setMask:function(at){Z!==at&&!N&&(n.colorMask(at,at,at,at),Z=at)},setLocked:function(at){N=at},setClear:function(at,lt,Rt,Xt,st){st===!0&&(at*=Xt,lt*=Xt,Rt*=Xt),tt.set(at,lt,Rt,Xt),ht.equals(tt)===!1&&(n.clearColor(at,lt,Rt,Xt),ht.copy(tt))},reset:function(){N=!1,Z=null,ht.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,Z=null,ht=null,at=null;return{setReversed:function(lt){if(tt!==lt){const Rt=t.get("EXT_clip_control");lt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),tt=lt;const Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return tt},setTest:function(lt){lt?vt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(lt){Z!==lt&&!N&&(n.depthMask(lt),Z=lt)},setFunc:function(lt){if(tt&&(lt=Rf[lt]),ht!==lt){switch(lt){case $o:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=lt}},setLocked:function(lt){N=lt},setClear:function(lt){at!==lt&&(at=lt,tt&&(lt=1-lt),n.clearDepth(lt))},reset:function(){N=!1,Z=null,ht=null,at=null,tt=!1}}}function s(){let N=!1,tt=null,Z=null,ht=null,at=null,lt=null,Rt=null,Xt=null,st=null;return{setTest:function(Lt){N||(Lt?vt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Lt){tt!==Lt&&!N&&(n.stencilMask(Lt),tt=Lt)},setFunc:function(Lt,Wt,gt){(Z!==Lt||ht!==Wt||at!==gt)&&(n.stencilFunc(Lt,Wt,gt),Z=Lt,ht=Wt,at=gt)},setOp:function(Lt,Wt,gt){(lt!==Lt||Rt!==Wt||Xt!==gt)&&(n.stencilOp(Lt,Wt,gt),lt=Lt,Rt=Wt,Xt=gt)},setLocked:function(Lt){N=Lt},setClear:function(Lt){st!==Lt&&(n.clearStencil(Lt),st=Lt)},reset:function(){N=!1,tt=null,Z=null,ht=null,at=null,lt=null,Rt=null,Xt=null,st=null}}}const r=new e,a=new i,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},p=new WeakMap,g=[],M=null,f=!1,m=null,x=null,w=null,E=null,P=null,R=null,_=null,v=new $t(0,0,0),C=0,T=!1,y=null,L=null,F=null,A=null,k=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=Y>=1):I.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=Y>=2);let G=null,X={};const nt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),J=new Ee().fromArray(nt),xt=new Ee().fromArray(St);function Et(N,tt,Z,ht){const at=new Uint8Array(4),lt=n.createTexture();n.bindTexture(N,lt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<Z;Rt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(tt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return lt}const It={};It[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(Er),ln(!1),Se(Nc),vt(n.CULL_FACE),We(Bs);function vt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Gt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Te(N,tt){return d[N]!==tt?(n.bindFramebuffer(N,tt),d[N]=tt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ft(N,tt){let Z=g,ht=!1;if(N){Z=p.get(tt),Z===void 0&&(Z=[],p.set(tt,Z));const at=N.textures;if(Z.length!==at.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Rt=at.length;lt<Rt;lt++)Z[lt]=n.COLOR_ATTACHMENT0+lt;Z.length=at.length,ht=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ht=!0);ht&&n.drawBuffers(Z)}function oe(N){return M!==N?(n.useProgram(N),M=N,!0):!1}const de={[Ds]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};de[Qu]=n.MIN,de[ju]=n.MAX;const Zt={[tf]:n.ZERO,[ef]:n.ONE,[nf]:n.SRC_COLOR,[Md]:n.SRC_ALPHA,[cf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[rf]:n.DST_ALPHA,[sf]:n.ONE_MINUS_SRC_COLOR,[Sd]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[hf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[ff]:n.ONE_MINUS_CONSTANT_ALPHA};function We(N,tt,Z,ht,at,lt,Rt,Xt,st,Lt){if(N===Bs){f===!0&&(Gt(n.BLEND),f=!1);return}if(f===!1&&(vt(n.BLEND),f=!0),N!==Ku){if(N!==m||Lt!==T){if((x!==Ds||P!==Ds)&&(n.blendEquation(n.FUNC_ADD),x=Ds,P=Ds),Lt)switch(N){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uc:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fc:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}w=null,E=null,R=null,_=null,v.set(0,0,0),C=0,m=N,T=Lt}return}at=at||tt,lt=lt||Z,Rt=Rt||ht,(tt!==x||at!==P)&&(n.blendEquationSeparate(de[tt],de[at]),x=tt,P=at),(Z!==w||ht!==E||lt!==R||Rt!==_)&&(n.blendFuncSeparate(Zt[Z],Zt[ht],Zt[lt],Zt[Rt]),w=Z,E=ht,R=lt,_=Rt),(Xt.equals(v)===!1||st!==C)&&(n.blendColor(Xt.r,Xt.g,Xt.b,st),v.copy(Xt),C=st),m=N,T=!1}function De(N,tt){N.side===ci?Gt(n.CULL_FACE):vt(n.CULL_FACE);let Z=N.side===fn;tt&&(Z=!Z),ln(Z),N.blending===vr&&N.transparent===!1?We(Bs):We(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ht=N.stencilWrite;o.setTest(ht),ht&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ze(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ln(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function Se(N){N!==Xu?(vt(n.CULL_FACE),N!==L&&(N===Nc?n.cullFace(n.BACK):N===qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),L=N}function Vn(N){N!==F&&(z&&n.lineWidth(N),F=N)}function ze(N,tt,Z){N?(vt(n.POLYGON_OFFSET_FILL),(A!==tt||k!==Z)&&(A=tt,k=Z,a.getReversed()&&(tt=-tt,Z=-Z),n.polygonOffset(tt,Z))):Gt(n.POLYGON_OFFSET_FILL)}function yn(N){N?vt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function bn(N){N===void 0&&(N=n.TEXTURE0+B-1),G!==N&&(n.activeTexture(N),G=N)}function En(N,tt,Z){Z===void 0&&(G===null?Z=n.TEXTURE0+B-1:Z=G);let ht=X[Z];ht===void 0&&(ht={type:void 0,texture:void 0},X[Z]=ht),(ht.type!==N||ht.texture!==tt)&&(G!==Z&&(n.activeTexture(Z),G=Z),n.bindTexture(N,tt||It[N]),ht.type=N,ht.texture=tt)}function H(){const N=X[G];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function wn(){try{n.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function _e(){try{n.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function mt(){try{n.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Ie(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function kt(){try{n.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function it(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function et(N,tt){u[N]!==tt&&(n.pixelStorei(N,tt),u[N]=tt)}function ot(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function ft(N){xt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function Q(N,tt){let Z=l.get(tt);Z===void 0&&(Z=new WeakMap,l.set(tt,Z));let ht=Z.get(N);ht===void 0&&(ht=n.getUniformBlockIndex(tt,N.name),n.uniformBlockBinding(tt,ht,ht),Z.set(N,ht))}function j(N,tt,Z){const at=l.get(tt).get(N);c[at]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,at,Z),c[at]=Z)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,X={},d={},c={},p=new WeakMap,g=[],M=null,f=!1,m=null,x=null,w=null,E=null,P=null,R=null,_=null,v=new $t(0,0,0),C=0,T=!1,y=null,L=null,F=null,A=null,k=null,J.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Gt,bindFramebuffer:Te,drawBuffers:Ft,useProgram:oe,setBlending:We,setMaterial:De,setFlipSided:ln,setCullFace:Se,setLineWidth:Vn,setPolygonOffset:ze,setScissorTest:yn,activeTexture:bn,bindTexture:En,unbindTexture:H,compressedTexImage2D:wn,compressedTexImage3D:ge,texImage2D:S,texImage3D:W,pixelStorei:et,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:kt,texStorage3D:D,texSubImage2D:_e,texSubImage3D:mt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Nt,scissor:ot,viewport:ft,reset:ct}}function mx(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,u=new Set;let d;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(D=>g.delete(D));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,S){return f?new OffscreenCanvas(D,S):Ia("canvas")}function x(D,S,W){let it=1;const et=kt(D);if((et.width>W||et.height>W)&&(it=W/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ot=Math.floor(it*et.width),ft=Math.floor(it*et.height);d===void 0&&(d=m(ot,ft));const Q=S?m(ot,ft):d;return Q.width=ot,Q.height=ft,Q.getContext("2d").drawImage(D,0,0,ot,ft),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ot+"x"+ft+")."),Q}else return"data"in D&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function w(D){return D.generateMipmaps}function E(D){n.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(D,S,W,it,et,ot=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&ft&&(Q=ft.R16_EXT),W===n.SHORT&&ft&&(Q=ft.R16_SNORM_EXT)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),S===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&ft&&(Q=ft.RG16_EXT),W===n.SHORT&&ft&&(Q=ft.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_SHORT&&ft&&(Q=ft.RGB16_EXT),W===n.SHORT&&ft&&(Q=ft.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){const j=ot?Da:jt.getTransfer(et);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=j===ce?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ft&&(Q=ft.RGBA16_EXT),W===n.SHORT&&ft&&(Q=ft.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(D,S){let W;return D?S===null||S===jn||S===Ws?W=n.DEPTH24_STENCIL8:S===Hn?W=n.DEPTH32F_STENCIL8:S===Tr&&(W=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Ws?W=n.DEPTH_COMPONENT24:S===Hn?W=n.DEPTH_COMPONENT32F:S===Tr&&(W=n.DEPTH_COMPONENT16),W}function v(D,S){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==un?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function C(D){const S=new WeakRef(D);i.get(D).__ref=S,g.add(S),M.register(D,S,S)}function T(D){const S=i.get(D).__ref;S!==void 0&&(g.delete(S),M.unregister(S))}function y(D){F(D.target)}function L(D){A(D.target)}function F(D){D.removeEventListener("dispose",y),T(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function A(D){D.removeEventListener("dispose",L),T(D),Y(D)}function k(){for(const D of g){const S=D.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):F(S))}g.clear(),u.clear()}function B(D){const S=i.get(D);if(S.__webglInit===void 0)return;const W=D.source,it=p.get(W);if(it){const et=it[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(D),Object.keys(it).length===0&&p.delete(W)}i.remove(D)}function z(D){const S=i.get(D);n.deleteTexture(S.__webglTexture);const W=D.source,it=p.get(W);delete it[S.__cacheKey],a.memory.textures--}function Y(D){const S=i.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();const W=D.depthTexture;if(W&&W.renderTarget===D&&F(W),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let ot=0;ot<S.__webglFramebuffer[et].length;ot++)n.deleteFramebuffer(S.__webglFramebuffer[et][ot]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const it=D.textures;for(let et=0,ot=it.length;et<ot;et++){const ft=i.get(it[et]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(it[et])}i.remove(D)}let I=0;function G(){I=0}function X(){return I}function nt(D){I=D}function St(){const D=I;return D>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,D}function J(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function xt(D,S){const W=i.get(D);if(D.isVideoTexture&&Ie(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const it=D.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{De(W,D,S);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function Et(D,S){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){De(W,D,S);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function It(D,S){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){De(W,D,S);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function vt(D,S){const W=i.get(D);if(D.version>0&&W.__version!==D.version){ln(W,D,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}const Gt={[Qo]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},Te={[qe]:n.NEAREST,[gf]:n.NEAREST_MIPMAP_NEAREST,[kr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Ft={[Mf]:n.NEVER,[zd]:n.ALWAYS,[Sf]:n.LESS,[Od]:n.LEQUAL,[yf]:n.EQUAL,[kd]:n.GEQUAL,[bf]:n.GREATER,[Ef]:n.NOTEQUAL};function oe(D,S){if(S.type===Hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===un||S.magFilter===oo||S.magFilter===kr||S.magFilter===Li||S.minFilter===un||S.minFilter===oo||S.minFilter===kr||S.minFilter===Li)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Gt[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Gt[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Gt[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Te[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Te[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qe||S.minFilter!==kr&&S.minFilter!==Li||S.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function de(D,S){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",y),C(S));const it=S.source;let et=p.get(it);et===void 0&&(et={},p.set(it,et));const ot=J(S);if(ot!==D.__cacheKey){et[ot]===void 0&&(et[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ot].usedTimes++;const ft=et[D.__cacheKey];ft!==void 0&&(et[D.__cacheKey].usedTimes--,ft.usedTimes===0&&z(S)),D.__cacheKey=ot,D.__webglTexture=et[ot].texture}return W}function Zt(D,S,W){return Math.floor(Math.floor(D/W)/S)}function We(D,S,W,it){const ot=D.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,it,S.data);else{ot.sort((N,tt)=>N.start-tt.start);let ft=0;for(let N=1;N<ot.length;N++){const tt=ot[ft],Z=ot[N],ht=tt.start+tt.count,at=Zt(Z.start,S.width,4),lt=Zt(tt.start,S.width,4);Z.start<=ht+1&&at===lt&&Zt(Z.start+Z.count-1,S.width,4)===at?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++ft,ot[ft]=Z)}ot.length=ft+1;const Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,tt=ot.length;N<tt;N++){const Z=ot[N],ht=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),lt=ht%S.width,Rt=Math.floor(ht/S.width),Xt=at,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,lt,Rt,Xt,st,W,it,S.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function De(D,S,W){let it=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=n.TEXTURE_3D);const et=de(D,S),ot=S.source;e.bindTexture(it,D.__webglTexture,n.TEXTURE0+W);const ft=i.get(ot);if(ot.version!==ft.__version||et===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const st=jt.getPrimaries(jt.workingColorSpace),Lt=S.colorSpace===Ri?null:jt.getPrimaries(S.colorSpace),Wt=S.colorSpace===Ri||st===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let j=x(S.image,!1,s.maxTextureSize);j=Nt(S,j);const ct=r.convert(S.format,S.colorSpace),N=r.convert(S.type);let tt=R(S.internalFormat,ct,N,S.normalized,S.colorSpace,S.isVideoTexture);oe(it,S);let Z;const ht=S.mipmaps,at=S.isVideoTexture!==!0,lt=ft.__version===void 0||et===!0,Rt=ot.dataReady,Xt=v(S,j);if(S.isDepthTexture)tt=_(S.format===Di,S.type),lt&&(at?e.texStorage2D(n.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,tt,j.width,j.height,0,ct,N,null));else if(S.isDataTexture)if(ht.length>0){at&&lt&&e.texStorage2D(n.TEXTURE_2D,Xt,tt,ht[0].width,ht[0].height);for(let st=0,Lt=ht.length;st<Lt;st++)Z=ht[st],at?Rt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ct,N,Z.data):e.texImage2D(n.TEXTURE_2D,st,tt,Z.width,Z.height,0,ct,N,Z.data);S.generateMipmaps=!1}else at?(lt&&e.texStorage2D(n.TEXTURE_2D,Xt,tt,j.width,j.height),Rt&&We(S,j,ct,N)):e.texImage2D(n.TEXTURE_2D,0,tt,j.width,j.height,0,ct,N,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,tt,ht[0].width,ht[0].height,j.depth);for(let st=0,Lt=ht.length;st<Lt;st++)if(Z=ht[st],S.format!==Zn)if(ct!==null)if(at){if(Rt)if(S.layerUpdates.size>0){const Wt=Mh(Z.width,Z.height,S.format,S.type);for(const gt of S.layerUpdates){const le=Z.data.subarray(gt*Wt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Wt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,gt,Z.width,Z.height,1,ct,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,j.depth,ct,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,tt,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,j.depth,ct,N,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,tt,Z.width,Z.height,j.depth,0,ct,N,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&lt&&e.texStorage2D(n.TEXTURE_2D,Xt,tt,ht[0].width,ht[0].height);for(let st=0,Lt=ht.length;st<Lt;st++)Z=ht[st],S.format!==Zn?ct!==null?at?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ct,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,st,tt,Z.width,Z.height,0,Z.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Rt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ct,N,Z.data):e.texImage2D(n.TEXTURE_2D,st,tt,Z.width,Z.height,0,ct,N,Z.data)}else if(S.isDataArrayTexture)if(at){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,tt,j.width,j.height,j.depth),Rt)if(S.layerUpdates.size>0){const st=Mh(j.width,j.height,S.format,S.type);for(const Lt of S.layerUpdates){const Wt=j.data.subarray(Lt*st/j.data.BYTES_PER_ELEMENT,(Lt+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,j.width,j.height,1,ct,N,Wt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ct,N,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,ct,N,j.data);else if(S.isData3DTexture)at?(lt&&e.texStorage3D(n.TEXTURE_3D,Xt,tt,j.width,j.height,j.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ct,N,j.data)):e.texImage3D(n.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,ct,N,j.data);else if(S.isFramebufferTexture){if(lt)if(at)e.texStorage2D(n.TEXTURE_2D,Xt,tt,j.width,j.height);else{let st=j.width,Lt=j.height;for(let Wt=0;Wt<Xt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,tt,st,Lt,0,ct,N,null),st>>=1,Lt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const st=n.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),j.parentNode!==st){st.appendChild(j),u.add(S),st.onpaint=Lt=>{const Wt=Lt.changedElements;for(const gt of u)Wt.includes(gt.image)&&(gt.needsUpdate=!0)},st.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{const Wt=n.RGBA,gt=n.RGBA,le=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,gt,le,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(at&&lt){const st=kt(ht[0]);e.texStorage2D(n.TEXTURE_2D,Xt,tt,st.width,st.height)}for(let st=0,Lt=ht.length;st<Lt;st++)Z=ht[st],at?Rt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct,N,Z):e.texImage2D(n.TEXTURE_2D,st,tt,ct,N,Z);S.generateMipmaps=!1}else if(at){if(lt){const st=kt(j);e.texStorage2D(n.TEXTURE_2D,Xt,tt,st.width,st.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,N,j)}else e.texImage2D(n.TEXTURE_2D,0,tt,ct,N,j);w(S)&&S.mipmapsAutoUpdate===!0&&E(it),ft.__version=ot.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function ln(D,S,W){if(S.image.length!==6)return;const it=de(D,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);const ot=i.get(et);if(et.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+W);const ft=jt.getPrimaries(jt.workingColorSpace),Q=S.colorSpace===Ri?null:jt.getPrimaries(S.colorSpace),j=S.colorSpace===Ri||ft===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ct=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let gt=0;gt<6;gt++)!ct&&!N?tt[gt]=x(S.image[gt],!0,s.maxCubemapSize):tt[gt]=N?S.image[gt].image:S.image[gt],tt[gt]=Nt(S,tt[gt]);const Z=tt[0],ht=r.convert(S.format,S.colorSpace),at=r.convert(S.type);let lt=R(S.internalFormat,ht,at,S.normalized,S.colorSpace);const Rt=S.isVideoTexture!==!0,Xt=ot.__version===void 0||it===!0,st=et.dataReady;let Lt=v(S,Z);oe(n.TEXTURE_CUBE_MAP,S);let Wt;if(S.isDepthTexture){if(lt=_(S.format===Di,S.type),Xt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,Z.width,Z.height,0,ht,at,null)}else if(ct){Rt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,lt,Z.width,Z.height);for(let gt=0;gt<6;gt++){Wt=tt[gt].mipmaps;for(let le=0;le<Wt.length;le++){const Be=Wt[le];S.format!==Zn?ht!==null?Rt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le,0,0,Be.width,Be.height,ht,Be.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le,lt,Be.width,Be.height,0,Be.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le,0,0,Be.width,Be.height,ht,at,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le,lt,Be.width,Be.height,0,ht,at,Be.data)}}}else{if(Wt=S.mipmaps,Rt&&Xt){Wt.length>0&&Lt++;const gt=kt(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(N){Rt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,tt[gt].width,tt[gt].height,ht,at,tt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,tt[gt].width,tt[gt].height,0,ht,at,tt[gt].data);for(let le=0;le<Wt.length;le++){const vi=Wt[le].image[gt].image;Rt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le+1,0,0,vi.width,vi.height,ht,at,vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le+1,lt,vi.width,vi.height,0,ht,at,vi.data)}}else{Rt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ht,at,tt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,ht,at,tt[gt]);for(let le=0;le<Wt.length;le++){const Be=Wt[le];Rt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le+1,0,0,ht,at,Be.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,le+1,lt,ht,at,Be.image[gt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ot.__version=et.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Se(D,S,W,it,et,ot){const ft=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),j=R(W.internalFormat,ft,Q,W.normalized,W.colorSpace),ct=i.get(S),N=i.get(W);if(N.__renderTarget=S,!ct.__hasExternalTextures){const tt=Math.max(1,S.width>>ot),Z=Math.max(1,S.height>>ot);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ot,j,tt,Z,S.depth,0,ft,Q,null):e.texImage2D(et,ot,j,tt,Z,0,ft,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,et,N.__webglTexture,0,_e(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,et,N.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vn(D,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){const it=S.depthTexture,et=it&&it.isDepthTexture?it.type:null,ot=_(S.stencilBuffer,et),ft=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(S),ot,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(S),ot,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ot,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,D)}else{const it=S.textures;for(let et=0;et<it.length;et++){const ot=it[et],ft=r.convert(ot.format,ot.colorSpace),Q=r.convert(ot.type),j=R(ot.internalFormat,ft,Q,ot.normalized,ot.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(S),j,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(S),j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(D,S,W){const it=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(S.depthTexture);et.__renderTarget=S;const ot=it?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||ot.width!==S.width||ot.height!==S.height)&&(ot.width=S.width,ot.height=S.height,S.depthTexture.needsUpdate=!0),it?vt(S.depthTexture,0):xt(S.depthTexture,0);const ft=et.__webglTexture,Q=_e(S),j=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ct=S.depthTexture.format===Di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Oi)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,j,ft,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ct,j,ft,0);else if(S.depthTexture.format===Di)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,j,ft,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ct,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(D){const S=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const it=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),it){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=it}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)ze(S.__webglFramebuffer[it],D,it);else D.texture.mipmaps.length>0?ze(S.__webglFramebuffer[0],D,0):ze(S.__webglFramebuffer,D,0);else if(W){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]===void 0)S.__webglDepthbuffer[it]=n.createRenderbuffer(),Vn(S.__webglDepthbuffer[it],D,!1);else{const et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ot)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Vn(S.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(D,S,W){const it=i.get(D);S!==void 0&&Se(it.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&yn(D)}function En(D){const S=D.texture,W=i.get(D),it=i.get(S);D.addEventListener("dispose",L),C(D);const et=D.textures,ot=D.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=S.version,a.memory.textures++),ot){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<S.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ft)for(let Q=0,j=et.length;Q<j;Q++){const ct=i.get(et[Q]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&mt(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){const j=et[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);const ct=r.convert(j.format,j.colorSpace),N=r.convert(j.type),tt=R(j.internalFormat,ct,N,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),Z=_e(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,tt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Vn(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),oe(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Se(W.__webglFramebuffer[Q][j],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Se(W.__webglFramebuffer[Q],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(S)?E(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Q=0,j=et.length;Q<j;Q++){const ct=et[Q],N=i.get(ct);let tt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),oe(tt,ct),Se(W.__webglFramebuffer,D,ct,n.COLOR_ATTACHMENT0+Q,tt,0),w(ct)&&E(tt)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,it.__webglTexture),oe(Q,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Se(W.__webglFramebuffer[j],D,S,n.COLOR_ATTACHMENT0,Q,j);else Se(W.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,Q,0);w(S)?E(Q):S.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&yn(D)}function H(D){const S=D.textures;for(let W=0,it=S.length;W<it;W++){const et=S[W];if(w(et)&&et.mipmapsAutoUpdate===!0){const ot=P(D),ft=i.get(et).__webglTexture;e.bindTexture(ot,ft),E(ot),e.unbindTexture()}}}const wn=[];function ge(D){if(D.samples>0){if(mt(D)===!1){const S=D.textures,W=D.width,it=D.height;let et=n.COLOR_BUFFER_BIT;const ot=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(D),Q=S.length>1;if(Q)for(let ct=0;ct<S.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<S.length;ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);const N=i.get(S[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,it,0,0,W,it,et,n.NEAREST),c===!0&&(wn.length=0,wn.push(n.COLOR_ATTACHMENT0+ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&wn.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ct=0;ct<S.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);const N=i.get(S[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){const S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function _e(D){return Math.min(s.maxSamples,D.samples)}function mt(D){const S=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(D){const S=a.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function Nt(D,S){const W=D.colorSpace,it=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==La&&W!==Ri&&(jt.getTransfer(W)===ce?(it!==Zn||et!==vn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",W)),S}function kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=G,this.getTextureUnits=X,this.setTextureUnits=nt,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=It,this.setTextureCube=vt,this.rebindTextures=bn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=mt,this.dispose=k}function gx(n,t){function e(i,s=Ri){let r;const a=jt.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ld)return n.BYTE;if(i===Dd)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Ud)return n.ALPHA;if(i===Fd)return n.RGB;if(i===Zn)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Di)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===rs)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===ec)return n.RGBA_INTEGER;if(i===ga||i===_a||i===xa||i===va)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===Ca||i===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return r.COMPRESSED_R11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===dl||i===ul||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===Ml||i===Sl||i===yl||i===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===wl||i===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===Rl||i===Pa||i===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`;class vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new jd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ki({vertexShader:_x,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Xs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mx extends Hi{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",f=new vx,m={},x=e.getContextAttributes();let w=null,E=null;const P=[],R=[],_=new Ct;let v=null,C=null;const T=new an;T.viewport=new Ee;const y=new an;y.viewport=new Ee;const L=[T,y],F=new Cp;let A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xt=P[J];return xt===void 0&&(xt=new mo,P[J]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(J){let xt=P[J];return xt===void 0&&(xt=new mo,P[J]=xt),xt.getGripSpace()},this.getHand=function(J){let xt=P[J];return xt===void 0&&(xt=new mo,P[J]=xt),xt.getHandSpace()};function B(J){const xt=R.indexOf(J.inputSource);if(xt===-1)return;const Et=P[xt];Et!==void 0&&(Et.update(J.inputSource,J.frame,l||a),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<P.length;J++){const xt=R[J];xt!==null&&(R[J]=null,P[J].disconnect(xt))}A=null,k=null,f.reset();for(const J in m)delete m[J];if(t.setRenderTarget(w),p=null,d=null,u=null,s=null,E=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,It=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=x.stencil?Di:Oi,It=x.stencil?Ws:jn);const Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Qn(d.textureWidth,d.textureHeight,{format:Zn,type:vn,depthTexture:new $s(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(J){for(let xt=0;xt<J.removed.length;xt++){const Et=J.removed[xt],It=R.indexOf(Et);It>=0&&(R[It]=null,P[It].disconnect(Et))}for(let xt=0;xt<J.added.length;xt++){const Et=J.added[xt];let It=R.indexOf(Et);if(It===-1){for(let Gt=0;Gt<P.length;Gt++)if(Gt>=R.length){R.push(Et),It=Gt;break}else if(R[Gt]===null){R[Gt]=Et,It=Gt;break}if(It===-1)break}const vt=P[It];vt&&vt.connect(Et)}}function I(J,xt){xt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xt=J.near,Et=J.far;f.texture!==null&&(f.depthNear>0&&(xt=f.depthNear),f.depthFar>0&&(Et=f.depthFar)),F.near=y.near=T.near=xt,F.far=y.far=T.far=Et,(A!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),A=F.near,k=F.far),F.layers.mask=J.layers.mask|6,T.layers.mask=F.layers.mask&-5,y.layers.mask=F.layers.mask&-3;const It=J.parent,vt=F.cameras;I(F,It);for(let Gt=0;Gt<vt.length;Gt++)I(vt[Gt],It);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),G(J,F,It)};function G(J,xt,Et){Et===null?J.matrix.copy(xt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(xt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xt.projectionMatrix),J.projectionMatrixInverse.copy(xt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Rr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let X=null;function nt(J,xt){if(h=xt.getViewerPose(l||a),g=xt,h!==null){const Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let It=!1;Et.length!==F.cameras.length&&(F.cameras.length=0,It=!0);for(let Ft=0;Ft<Et.length;Ft++){const oe=Et[Ft];let de=null;if(p!==null)de=p.getViewport(oe);else{const We=u.getViewSubImage(d,oe);de=We.viewport,Ft===0&&(t.setRenderTargetTextures(E,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(E))}let Zt=L[Ft];Zt===void 0&&(Zt=new an,Zt.layers.enable(Ft),Zt.viewport=new Ee,L[Ft]=Zt),Zt.matrix.fromArray(oe.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(oe.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(de.x,de.y,de.width,de.height),Ft===0&&(F.matrix.copy(Zt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),It===!0&&F.cameras.push(Zt)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();const Ft=u.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&f.init(Ft,s.renderState)}if(vt&&vt.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let Ft=0;Ft<Et.length;Ft++){const oe=Et[Ft].camera;if(oe){let de=m[oe];de||(de=new jd,m[oe]=de);const Zt=u.getCameraImage(oe);de.sourceTexture=Zt}}}}for(let Et=0;Et<P.length;Et++){const It=R[Et],vt=P[Et];It!==null&&vt!==void 0&&vt.update(It,xt,l||a)}X&&X(J,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}const St=new su;St.setAnimationLoop(nt),this.setAnimationLoop=function(J){X=J},this.dispose=function(){}}}const Sx=new ae,pu=new zt;pu.set(-1,0,0,0,1,0,0,0,1);function yx(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,tu(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,w,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,E)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),M(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,x,w):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===fn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===fn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const x=t.get(m),w=x.envMap,E=x.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(pu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,x,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=w*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function M(f,m){const x=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bx(n,t,e,i){let s={},r={};function a(x,w){const E=w.program;i.uniformBlockBinding(x,E,s[x.id])}function o(x,w){let E=s[x.id];E===void 0&&(g(x),E=c(x),s[x.id]=E,x.addEventListener("dispose",f));const P=w.program;i.updateUBOMapping(x,P);const R=t.render.frame;r[x.id]!==R&&(l(x),r[x.id]=R)}function c(x){const w=n.createBuffer(),E=x.__size,P=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(x){const w=s[x.id],E=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,_=E.length;R<_;R++){const v=E[R];if(Array.isArray(v))for(let C=0,T=v.length;C<T;C++)h(v[C],R,C,P);else h(v,R,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,w,E,P){if(d(x,w,E,P)===!0){const R=x.__offset,_=x.value;if(Array.isArray(_)){let v=0;for(let C=0;C<_.length;C++){const T=_[C],y=M(T,!0);u(T,x.__data,v),v+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,x.__data)}}function u(x,w,E){typeof x=="number"||typeof x=="boolean"?w[E]=x:x.isMatrix3?(w[E]=x.elements[0],w[E+1]=x.elements[1],w[E+2]=x.elements[2],w[E+3]=0,w[E+4]=x.elements[3],w[E+5]=x.elements[4],w[E+6]=x.elements[5],w[E+7]=0,w[E+8]=x.elements[6],w[E+9]=x.elements[7],w[E+10]=x.elements[8],w[E+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-E),E):x.toArray(w,E)}function d(x,w,E,P){const R=x.value,_=w+"_"+E;if(Array.isArray(R)){P[_]===void 0&&(P[_]=[]);const v=P[_];let C=!1;for(let T=0;T<R.length;T++)p(R[T],v,T)===!0&&(C=!0);return C}return p(R,P,_)}function p(x,w,E){if(w[E]===void 0)return typeof x=="number"||typeof x=="boolean"?w[E]=x:ArrayBuffer.isView(x)?w[E]=x.slice():w[E]=x.clone(),!0;{const P=w[E];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return w[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function g(x){const w=x.uniforms;let E=0;const P=16;for(let _=0,v=w.length;_<v;_++){const C=Array.isArray(w[_])?w[_]:[w[_]];for(let T=0,y=C.length;T<y;T++){const L=C[T],F=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(w[_])||Array.isArray(L.value);let k=E;for(let z=0,Y=F.length;z<Y;z++){const I=F[z],G=M(I,A),X=E%P,nt=X%G.boundary,St=X+nt;E+=nt,St!==0&&P-St<G.storage&&(E+=P-St),z===0&&(k=E),E+=G.storage}const B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((E-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}const R=E%P;return R>0&&(E+=P-R),x.__size=E,x.__cache={},this}function M(x,w){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(x){const w=x.target;w.removeEventListener("dispose",f),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}const Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $n=null;function wx(){return $n===null&&($n=new Kd(Ex,16,16,rs,ti),$n.name="DFG_LUT",$n.minFilter=un,$n.magFilter=un,$n.wrapS=hi,$n.wrapT=hi,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}class Gh{constructor(t={}){const{canvas:e=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=vn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=p,f=new Set([ec,tc,jl]),m=new Set([vn,jn,Tr,Ws,Zl,Jl]),x=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let P=null,R=null;const _=[],v=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let y=!1,L=null,F=null,A=null,k=null;this._outputColorSpace=xn;let B=0,z=0,Y=null,I=-1,G=null;const X=new Ee,nt=new Ee;let St=null;const J=new $t(0);let xt=0,Et=e.width,It=e.height,vt=1,Gt=null,Te=null;const Ft=new Ee(0,0,Et,It),oe=new Ee(0,0,Et,It);let de=!1;const Zt=new Pr,We=new lc;let De=!1,ln=!1;const Se=new ae,Vn=new U,ze=new Ee,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bn=!1;function En(){return Y===null?vt:1}let H=i;function wn(b,O){return e.getContext(b,O)}let ge,_e,mt,Ie,Nt,kt,D,S,W,it,et,ot,ft,Q,j,ct,N,tt,Z,ht,at,lt,Rt;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),H===null){const O="webgl2";if(H=wn(O,b),H===null)throw wn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(b){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),ne("WebGLRenderer: "+b.message),b}function Xt(){ge=new C0(H),ge.init(),at=new gx(H,ge),_e=new x0(H,ge,t,at),mt=new px(H,ge),_e.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),F=H.createFramebuffer(),A=H.createFramebuffer(),k=H.createFramebuffer(),Ie=new D0(H),Nt=new tx,kt=new mx(H,ge,mt,Nt,_e,at,Ie),D=new R0(T),S=new Np(H),lt=new g0(H,S),W=new P0(H,S,Ie,lt),it=new N0(H,W,S,lt,Ie),tt=new I0(H,_e,kt),j=new v0(Nt),et=new j_(T,D,ge,_e,lt,j),ot=new yx(T,Nt),ft=new nx,Q=new lx(ge),N=new m0(T,D,mt,it,g,c),ct=new fx(T,it,_e),Rt=new bx(H,Ie,_e,mt),Z=new _0(H,ge,Ie),ht=new L0(H,ge,Ie),Ie.programs=et.programs,T.capabilities=_e,T.extensions=ge,T.properties=Nt,T.renderLists=ft,T.shadowMap=ct,T.state=mt,T.info=Ie}M!==vn&&(C=new F0(M,e.width,e.height,o,s,r));const st=new Mx(T,H);this.xr=st,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const b=ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b!==void 0&&(vt=b,this.setSize(Et,It,!1))},this.getSize=function(b){return b.set(Et,It)},this.setSize=function(b,O,q=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=b,It=O,e.width=Math.floor(b*vt),e.height=Math.floor(O*vt),q===!0&&(e.style.width=b+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(Et*vt,It*vt).floor()},this.setDrawingBufferSize=function(b,O,q){Et=b,It=O,vt=q,e.width=Math.floor(b*q),e.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(M===vn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(Ft)},this.setViewport=function(b,O,q,V){b.isVector4?Ft.set(b.x,b.y,b.z,b.w):Ft.set(b,O,q,V),mt.viewport(X.copy(Ft).multiplyScalar(En()).round())},this.getScissor=function(b){return b.copy(oe)},this.setScissor=function(b,O,q,V){b.isVector4?oe.set(b.x,b.y,b.z,b.w):oe.set(b,O,q,V),mt.scissor(nt.copy(oe).multiplyScalar(En()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(b){mt.setScissorTest(de=b)},this.setOpaqueSort=function(b){Gt=b},this.setTransparentSort=function(b){Te=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,q=!0){let V=0;if(b){let $=!1;if(Y!==null){const pt=Y.texture.format;$=f.has(pt)}if($){const pt=Y.texture.type,bt=m.has(pt),dt=N.getClearColor(),Mt=N.getClearAlpha(),At=dt.r,Bt=dt.g,Jt=dt.b;bt?(x[0]=At,x[1]=Bt,x[2]=Jt,x[3]=Mt,H.clearBufferuiv(H.COLOR,0,x)):(w[0]=At,w[1]=Bt,w[2]=Jt,w[3]=Mt,H.clearBufferiv(H.COLOR,0,w))}else V|=H.COLOR_BUFFER_BIT}O&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),N.dispose(),ft.dispose(),Q.dispose(),kt.dispose(),Nt.dispose(),D.dispose(),it.dispose(),W.dispose(),lt.dispose(),Rt.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ec),st.removeEventListener("sessionend",wc),Wi.stop()};function Lt(b){b.preventDefault(),Na("WebGLRenderer: Context Lost."),y=!0}function Wt(){Na("WebGLRenderer: Context Restored."),y=!1;const b=Ie.autoReset,O=ct.enabled,q=ct.autoUpdate,V=ct.needsUpdate,$=ct.type;Xt(),Ie.autoReset=b,ct.enabled=O,ct.autoUpdate=q,ct.needsUpdate=V,ct.type=$}function gt(b){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function le(b){const O=b.target;O.removeEventListener("dispose",le),Be(O)}function Be(b){vi(b),Nt.remove(b)}function vi(b){const O=Nt.get(b).programs;O!==void 0&&(O.forEach(function(q){et.releaseProgram(q)}),b.isShaderMaterial&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,V,$,pt){O===null&&(O=yn);const bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,dt=Vu(b,O,q,V,$);mt.setMaterial(V,bt);let Mt=q.index,At=1;if(V.wireframe===!0){if(Mt=W.getWireframeAttribute(q),Mt===void 0)return;At=2}const Bt=q.drawRange,Jt=q.attributes.position;let wt=Bt.start*At,Qt=(Bt.start+Bt.count)*At;pt!==null&&(wt=Math.max(wt,pt.start*At),Qt=Math.min(Qt,(pt.start+pt.count)*At)),Mt!==null?(wt=Math.max(wt,0),Qt=Math.min(Qt,Mt.count)):Jt!=null&&(wt=Math.max(wt,0),Qt=Math.min(Qt,Jt.count));const Ae=Qt-wt;if(Ae<0||Ae===1/0)return;lt.setup($,V,dt,q,Mt);let fe,ue=Z;if(Mt!==null&&(fe=S.get(Mt),ue=ht,ue.setIndex(fe)),$.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*En()),ue.setMode(H.LINES)):ue.setMode(H.TRIANGLES);else if($.isLine){let Ye=V.linewidth;Ye===void 0&&(Ye=1),mt.setLineWidth(Ye*En()),$.isLineSegments?ue.setMode(H.LINES):$.isLineLoop?ue.setMode(H.LINE_LOOP):ue.setMode(H.LINE_STRIP)}else $.isPoints?ue.setMode(H.POINTS):$.isSprite&&ue.setMode(H.TRIANGLES);if($.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))ue.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ye=$._multiDrawStarts,Tt=$._multiDrawCounts,tn=$._multiDrawCount,ie=Mt?S.get(Mt).bytesPerElement:1,$i=Nt.get(V).currentProgram.getUniforms();for(let Ke=0;Ke<tn;Ke++)$i.setValue(H,"_gl_DrawID",Ke),ue.render(Ye[Ke]/ie,Tt[Ke])}else if($.isInstancedMesh)ue.renderInstances(wt,Ae,$.count);else if(q.isInstancedBufferGeometry){const Ye=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Ye);ue.renderInstances(wt,Ae,Tt)}else ue.render(wt,Ae)};function bc(b,O,q,V){L!==null&&b.isNodeMaterial&&L.setObject(V,b),De===!0&&j.setState(b,q,!1),b.transparent===!0&&b.side===ci&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,er(b,O,V),b.side=ss,b.needsUpdate=!0,er(b,O,V),b.side=ci):er(b,O,V)}this.compile=function(b,O,q=null){q===null&&(q=b),L!==null&&L.renderStart(b,O,q),R=Q.get(q),R.init(O),v.push(R),q.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),b!==q&&b.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),R.setupLights(),L!==null&&L.updateLights(R.state.lightsArray),ln=this.localClippingEnabled,De=j.init(this.clippingPlanes,ln),De===!0&&j.setGlobalState(this.clippingPlanes,O),L!==null&&ct.render(R.state.shadowsArray,q,O);const V=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const pt=$.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){const dt=pt[bt];bc(dt,q,O,$),V.add(dt)}else bc(pt,q,O,$),V.add(pt)}),R=v.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(b,O,q=null){const V=this.compile(b,O,q);return new Promise($=>{function pt(){if(V.forEach(function(bt){const Mt=Nt.get(bt).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(bt)}),V.size===0){$(b);return}setTimeout(pt,10)}ge.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let io=null;function Hu(b){io&&io(b)}function Ec(){Wi.stop()}function wc(){Wi.start()}const Wi=new su;Wi.setAnimationLoop(Hu),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){io=b,st.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},st.addEventListener("sessionstart",Ec),st.addEventListener("sessionend",wc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;L!==null&&L.renderStart(b,O);const q=st.enabled===!0&&st.isPresenting===!0,V=C!==null&&(Y===null||q)&&C.begin(T,Y);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,O,Y),R=Q.get(b,v.length),R.init(O),R.state.textureUnits=kt.getTextureUnits(),v.push(R),Se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?We.setFromArrayCamera(O):Zt.setFromProjectionMatrix(Se,Gn,O.reversedDepth),ln=this.localClippingEnabled,De=j.init(this.clippingPlanes,ln),P=ft.get(b,_.length),P.init(),_.push(P),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){const bt=T.xr.getDepthSensingMesh();bt!==null&&so(bt,O,-1/0,T.sortObjects)}so(b,O,0,T.sortObjects),P.finish(),L!==null&&L.updateLights(R.state.lightsArray),T.sortObjects===!0&&P.sort(Gt,Te),bn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,bn&&N.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),De===!0&&j.beginShadows();const $=R.state.shadowsArray;if(ct.render($,b,O),De===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){const bt=P.opaque,dt=P.transmissive;if(R.setupLights(),O.isArrayCamera){const Mt=O.cameras;if(dt.length>0)for(let At=0,Bt=Mt.length;At<Bt;At++){const Jt=Mt[At];Ac(bt,dt,b,Jt)}bn&&N.render(b);for(let At=0,Bt=Mt.length;At<Bt;At++){const Jt=Mt[At];Tc(P,b,Jt,Jt.viewport)}}else dt.length>0&&Ac(bt,dt,b,O),bn&&N.render(b),Tc(P,b,O)}Y!==null&&z===0&&(kt.updateMultisampleRenderTarget(Y),kt.updateRenderTargetMipmap(Y)),V&&C.end(T),b.isScene===!0&&b.onAfterRender(T,b,O),lt.resetDefaultState(),I=-1,G=null,v.pop(),v.length>0?(R=v[v.length-1],kt.setTextureUnits(R.state.textureUnits),De===!0&&j.setGlobalState(T.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,L!==null&&L.renderEnd()};function so(b,O,q,V){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)R.pushLight(b),b.castShadow&&R.pushShadow(b);else if(b.isSprite){const bt=O.isArrayCamera?We:Zt;if(!b.frustumCulled||b.intersectsFrustum(bt)){V&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Se);const dt=it.update(b),Mt=b.material;Mt.visible&&P.push(b,dt,Mt,q,ze.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){const bt=O.isArrayCamera?We:Zt;if(!b.frustumCulled||b.intersectsFrustum(bt)){const dt=it.update(b),Mt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ze.copy(dt.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4(Se)),Array.isArray(Mt)){const At=dt.groups;for(let Bt=0,Jt=At.length;Bt<Jt;Bt++){const wt=At[Bt],Qt=Mt[wt.materialIndex];Qt&&Qt.visible&&P.push(b,dt,Qt,q,ze.z,wt,O)}}else Mt.visible&&P.push(b,dt,Mt,q,ze.z,null,O)}}}const pt=b.children;for(let bt=0,dt=pt.length;bt<dt;bt++)so(pt[bt],O,q,V)}function Tc(b,O,q,V){const{opaque:$,transmissive:pt,transparent:bt}=b;R.setupLightsView(q),De===!0&&j.setGlobalState(T.clippingPlanes,q),V&&mt.viewport(X.copy(V)),$.length>0&&Fr($,O,q),pt.length>0&&Fr(pt,O,q),bt.length>0&&Fr(bt,O,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ac(b,O,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){const wt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new Qn(1,1,{generateMipmaps:!0,type:wt?ti:vn,minFilter:Li,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const pt=R.state.transmissionRenderTarget[V.id],bt=V.viewport||X;pt.setSize(bt.z*T.transmissionResolutionScale,bt.w*T.transmissionResolutionScale);const dt=T.getRenderTarget(),Mt=T.getActiveCubeFace(),At=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(J),xt=T.getClearAlpha(),xt<1&&T.setClearColor(16777215,.5),T.clear(),bn&&N.render(q);const Bt=T.toneMapping;T.toneMapping=ui;const Jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),De===!0&&j.setGlobalState(T.clippingPlanes,V),Fr(b,q,V),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Qt=0,Ae=O.length;Qt<Ae;Qt++){const fe=O[Qt],{object:ue,geometry:Ye,material:Tt,group:tn}=fe;if(Tt.side===ci&&ue.layers.test(V.layers)){const ie=Tt.side;Tt.side=fn,Tt.needsUpdate=!0,Rc(ue,q,V,Ye,Tt,tn),Tt.side=ie,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}T.setRenderTarget(dt,Mt,At),T.setClearColor(J,xt),Jt!==void 0&&(V.viewport=Jt),T.toneMapping=Bt}function Fr(b,O,q){const V=O.isScene===!0?O.overrideMaterial:null;for(let $=0,pt=b.length;$<pt;$++){const bt=b[$],{object:dt,geometry:Mt,group:At}=bt;let Bt=bt.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),dt.layers.test(q.layers)&&Rc(dt,O,q,Mt,Bt,At)}}function Rc(b,O,q,V,$,pt){L!==null&&$.isNodeMaterial&&L.setObject(b,$),b.onBeforeRender(T,O,q,V,$,pt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(T,O,q,V,b,pt),$.transparent===!0&&$.side===ci&&$.forceSinglePass===!1?($.side=fn,$.needsUpdate=!0,T.renderBufferDirect(q,O,V,$,b,pt),$.side=ss,$.needsUpdate=!0,T.renderBufferDirect(q,O,V,$,b,pt),$.side=ci):T.renderBufferDirect(q,O,V,$,b,pt),b.onAfterRender(T,O,q,V,$,pt)}function Cc(b){let O=0;for(const q of b)q.texture!==null&&O++;return O}function er(b,O,q){O.isScene!==!0&&(O=yn);const V=Nt.get(b),$=R.state.lights,pt=R.state.shadowsArray,bt=$.state.version,dt=et.getParameters(b,$.state,pt,O,q,R.state.lightProbeGridArray),Mt=et.getProgramCacheKey(dt);let At=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const Bt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=D.get(b.envMap||V.environment,Bt),V.envMapRotation=V.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",le),At=new Map,V.programs=At,V.programVariants=new Map);let Jt=At.get(Mt);if(Jt!==void 0){if(V.currentProgram===Jt&&V.lightsStateVersion===bt)return Lc(b,dt),Jt}else dt.uniforms=et.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,q,dt),b.onBeforeCompile(dt,T),Jt=et.acquireProgram(dt,Mt),At.set(Mt,Jt),V.uniforms=dt.uniforms;const wt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(wt.clippingPlanes=j.uniform),Lc(b,dt),V.needsLights=$u(b),V.lightsStateVersion=bt,V.needsLights&&(wt.ambientLightColor.value=$.state.ambient,wt.lightProbe.value=$.state.probe,wt.sunLights.value=$.state.sun,wt.sunLightShadows.value=$.state.sunShadow,wt.directionalLights.value=$.state.directional,wt.directionalLightShadows.value=$.state.directionalShadow,wt.spotLights.value=$.state.spot,wt.spotLightShadows.value=$.state.spotShadow,wt.rectAreaLights.value=$.state.rectArea,wt.ltc_1.value=$.state.rectAreaLTC1,wt.ltc_2.value=$.state.rectAreaLTC2,wt.pointLights.value=$.state.point,wt.pointLightShadows.value=$.state.pointShadow,wt.hemisphereLights.value=$.state.hemi,wt.sunShadowMatrix.value=$.state.sunShadowMatrix,wt.sunShadowCascade.value=$.state.sunShadowCascade,wt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,wt.spotLightMatrix.value=$.state.spotLightMatrix,wt.spotLightMap.value=$.state.spotLightMap,wt.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=Cc(R.state.lightProbeGridArray),V.currentProgram=Jt,V.uniformsList=null,Jt}function Gu(b,O,q,V,$){const pt=Nt.get(b),bt=pt.currentProgram.id+","+V+","+$;let dt=pt.programVariants.get(bt);return dt===void 0?(dt=er(b,O,q),pt.programVariants.set(bt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=V,pt.toneMapping=$),dt}function Pc(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=ya.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Lc(b,O){const q=Nt.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Vu(b,O,q,V,$){O.isScene!==!0&&(O=yn),kt.resetTextureUnits();const pt=O.fog,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,dt=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:jt.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,At=D.get(V.envMap||bt,Mt),Bt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Jt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!q.morphAttributes.position,Qt=!!q.morphAttributes.normal,Ae=!!q.morphAttributes.color;let fe=ui;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(fe=T.toneMapping);const ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ye=ue!==void 0?ue.length:0,Tt=Nt.get(V),tn=R.state.lights;if(De===!0&&(ln===!0||b!==G)){const ye=b===G&&V.id===I;j.setState(V,b,ye)}let ie=!1,$i=!1;V.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==tn.state.version||$.isBatchedMesh&&Tt.batching===!1||!$.isBatchedMesh&&Tt.batching===!0||$.isBatchedMesh&&Tt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Tt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Tt.instancing===!1||!$.isInstancedMesh&&Tt.instancing===!0||$.isSkinnedMesh&&Tt.skinning===!1||!$.isSkinnedMesh&&Tt.skinning===!0||$.isInstancedMesh&&Tt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Tt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Tt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Tt.instancingMorph===!1&&$.morphTexture!==null||Tt.envMap!==At||V.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==j.numPlanes||Tt.numIntersection!==j.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==Jt||Tt.morphTargets!==wt||Tt.morphNormals!==Qt||Tt.morphColors!==Ae||Tt.morphTargetsCount!==Ye||Tt.numLightProbeGrids!==Cc(R.state.lightProbeGridArray)?ie=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==fe)&&($i=!0):(ie=!0,Tt.__version=V.version);let Ke=Tt.currentProgram;(ie===!0||$i===!0)&&(Ke=$i===!0?Gu(V,O,$,dt,fe):er(V,O,$),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Ke,Tt));let Or=!1,Mi=!1,Xi=!1;const ee=Ke.getUniforms(),$e=Tt.uniforms;if(mt.useProgram(Ke.program)&&(Or=!0,Mi=!0,Xi=!0),V.id!==I&&(I=V.id,Mi=!0),Or||G!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ee.setValue(H,"projectionMatrix",b.projectionMatrix),ee.setValue(H,"viewMatrix",b.matrixWorldInverse);const He=ee.map.cameraPosition;He!==void 0&&He.setValue(H,Vn.setFromMatrixPosition(b.matrixWorld)),_e.logarithmicDepthBuffer&&ee.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ee.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),G!==b&&(G=b,Mi=!0,Xi=!0)}if(Tt.needsLights&&(tn.state.sunShadowMap.length>0&&ee.setValue(H,"sunShadowMap",tn.state.sunShadowMap,kt),tn.state.directionalShadowMap.length>0&&ee.setValue(H,"directionalShadowMap",tn.state.directionalShadowMap,kt),tn.state.spotShadowMap.length>0&&ee.setValue(H,"spotShadowMap",tn.state.spotShadowMap,kt),tn.state.pointShadowMap.length>0&&ee.setValue(H,"pointShadowMap",tn.state.pointShadowMap,kt)),$.isSkinnedMesh){ee.setOptional(H,$,"bindMatrix"),ee.setOptional(H,$,"bindMatrixInverse");const ye=$.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ee.setValue(H,"boneTexture",ye.boneTexture,kt))}$.isBatchedMesh&&(ee.setOptional(H,$,"batchingTexture"),ee.setValue(H,"batchingTexture",$._matricesTexture,kt),ee.setOptional(H,$,"batchingIdTexture"),ee.setValue(H,"batchingIdTexture",$._indirectTexture,kt),ee.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&ee.setValue(H,"batchingColorTexture",$._colorsTexture,kt));const Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&tt.update($,q,Ke),(Mi||Tt.receiveShadow!==$.receiveShadow)&&(Tt.receiveShadow=$.receiveShadow,ee.setValue(H,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&($e.envMapIntensity.value=O.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=wx()),Mi){if(ee.setValue(H,"toneMappingExposure",T.toneMappingExposure),Tt.needsLights&&Wu($e,Xi),pt&&V.fog===!0&&ot.refreshFogUniforms($e,pt),ot.refreshMaterialUniforms($e,V,vt,It,R.state.transmissionRenderTarget[b.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const ye=E;let He=0;for(const ei of R.state.lightProbeGridArray)ei.texture!==null&&(ye.textures[He]=ei.texture,ye.min[He]=ei.boundingBox.min,ye.max[He]=ei.boundingBox.max,ye.resolution[He]=ei.resolution,He++);for(const ei in ye)ye[ei].length=He;$e.probesSH.value=ye.textures,$e.probesMin.value=ye.min,$e.probesMax.value=ye.max,$e.probesResolution.value=ye.resolution}ya.upload(H,Pc(Tt),$e,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ya.upload(H,Pc(Tt),$e,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ee.setValue(H,"center",$.center),ee.setValue(H,"modelViewMatrix",$.modelViewMatrix),ee.setValue(H,"normalMatrix",$.normalMatrix),ee.setValue(H,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){const ye=V.uniformsGroups;for(let He=0,ei=ye.length;He<ei;He++){const Ic=ye[He];Rt.update(Ic,Ke),Rt.bind(Ic,Ke)}}return Ke}function Wu(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function $u(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,O,q){const V=Nt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Nt.get(b.texture).__webglTexture=O,Nt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const q=Nt.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,q=0){Y=b,B=O,z=q;let V=null,$=!1,pt=!1;if(b){const dt=Nt.get(b);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(H.FRAMEBUFFER,dt.__webglFramebuffer),X.copy(b.viewport),nt.copy(b.scissor),St=b.scissorTest,mt.viewport(X),mt.scissor(nt),mt.setScissorTest(St),I=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(b);else if(dt.__hasExternalTextures)kt.rebindTextures(b,Nt.get(b.texture).__webglTexture,Nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Bt=b.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(b.width!==Bt.image.width||b.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(b)}}const Mt=b.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);const At=Nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[O])?V=At[O][q]:V=At[O],$=!0):b.samples>0&&kt.useMultisampledRTT(b)===!1?V=Nt.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?V=At[q]:V=At,X.copy(b.viewport),nt.copy(b.scissor),St=b.scissorTest}else X.copy(Ft).multiplyScalar(vt).floor(),nt.copy(oe).multiplyScalar(vt).floor(),St=de;if(q!==0&&(V=F),mt.bindFramebuffer(H.FRAMEBUFFER,V)&&mt.drawBuffers(b,V),mt.viewport(X),mt.scissor(nt),mt.setScissorTest(St),$){const dt=Nt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,q)}else if(pt){const dt=O;for(let Mt=0;Mt<b.textures.length;Mt++){const At=Nt.get(b.textures[Mt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Mt,At.__webglTexture,q,dt)}}else if(b!==null&&q!==0){const dt=Nt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,q)}I=-1};function Dc(b){const O=Nt.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=_e.textureFormatReadable(b.format),O.__typeReadable=_e.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,q,V,$,pt,bt,dt=0){if(!(b&&b.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){mt.bindFramebuffer(H.FRAMEBUFFER,Mt);try{const At=b.textures[dt],Bt=At.format,Jt=At.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+dt);const wt=Dc(At);if(wt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-V&&q>=0&&q<=b.height-$&&H.readPixels(O,q,V,$,at.convert(Bt),at.convert(Jt),pt)}finally{const At=Y!==null?Nt.get(Y).__webglFramebuffer:null;mt.bindFramebuffer(H.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,V,$,pt,bt,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(O>=0&&O<=b.width-V&&q>=0&&q<=b.height-$){mt.bindFramebuffer(H.FRAMEBUFFER,Mt);const At=b.textures[dt],Bt=At.format,Jt=At.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+dt);const wt=Dc(At);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Qt),H.bufferData(H.PIXEL_PACK_BUFFER,pt.byteLength,H.STREAM_READ),H.readPixels(O,q,V,$,at.convert(Bt),at.convert(Jt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Ae=Y!==null?Nt.get(Y).__webglFramebuffer:null;mt.bindFramebuffer(H.FRAMEBUFFER,Ae);const fe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Af(H,fe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Qt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,pt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Qt),H.deleteSync(fe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,q=0){const V=Math.pow(2,-q),$=Math.floor(b.image.width*V),pt=Math.floor(b.image.height*V),bt=O!==null?O.x:0,dt=O!==null?O.y:0;kt.setTexture2D(b,0),H.copyTexSubImage2D(H.TEXTURE_2D,q,0,0,bt,dt,$,pt),mt.unbindTexture()},this.copyTextureToTexture=function(b,O,q=null,V=null,$=0,pt=0){let bt,dt,Mt,At,Bt,Jt,wt,Qt,Ae;const fe=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(q!==null)bt=q.max.x-q.min.x,dt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,Bt=q.min.y,Jt=q.isBox3?q.min.z:0;else{const ee=Math.pow(2,-$);bt=Math.floor(fe.width*ee),dt=Math.floor(fe.height*ee),b.isDataArrayTexture?Mt=fe.depth:b.isData3DTexture?Mt=Math.floor(fe.depth*ee):Mt=1,At=0,Bt=0,Jt=0}V!==null?(wt=V.x,Qt=V.y,Ae=V.z):(wt=0,Qt=0,Ae=0);const ue=at.convert(O.format),Ye=at.convert(O.type);let Tt;O.isData3DTexture?(kt.setTexture3D(O,0),Tt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(kt.setTexture2DArray(O,0),Tt=H.TEXTURE_2D_ARRAY):(kt.setTexture2D(O,0),Tt=H.TEXTURE_2D),mt.activeTexture(H.TEXTURE0),mt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);const tn=mt.getParameter(H.UNPACK_ROW_LENGTH),ie=mt.getParameter(H.UNPACK_IMAGE_HEIGHT),$i=mt.getParameter(H.UNPACK_SKIP_PIXELS),Ke=mt.getParameter(H.UNPACK_SKIP_ROWS),Or=mt.getParameter(H.UNPACK_SKIP_IMAGES);mt.pixelStorei(H.UNPACK_ROW_LENGTH,fe.width),mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,fe.height),mt.pixelStorei(H.UNPACK_SKIP_PIXELS,At),mt.pixelStorei(H.UNPACK_SKIP_ROWS,Bt),mt.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);const Mi=b.isDataArrayTexture||b.isData3DTexture,Xi=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const ee=Nt.get(b),$e=Nt.get(O),Dn=Nt.get(ee.__renderTarget),ye=Nt.get($e.__renderTarget);mt.bindFramebuffer(H.READ_FRAMEBUFFER,Dn.__webglFramebuffer),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let He=0;He<Mt;He++)Mi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.get(b).__webglTexture,$,Jt+He),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,pt,Ae+He)),H.blitFramebuffer(At,Bt,At+bt,Bt+dt,wt,Qt,wt+bt,Qt+dt,H.DEPTH_BUFFER_BIT,H.NEAREST);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||Nt.has(b)){const ee=Nt.get(b),$e=Nt.get(O);mt.bindFramebuffer(H.READ_FRAMEBUFFER,A),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let Dn=0;Dn<Mt;Dn++)Mi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ee.__webglTexture,$,Jt+Dn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ee.__webglTexture,$),Xi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.__webglTexture,pt,Ae+Dn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,$e.__webglTexture,pt),$!==0?H.blitFramebuffer(At,Bt,At+bt,Bt+dt,wt,Qt,wt+bt,Qt+dt,H.COLOR_BUFFER_BIT,H.NEAREST):Xi?H.copyTexSubImage3D(Tt,pt,wt,Qt,Ae+Dn,At,Bt,bt,dt):H.copyTexSubImage2D(Tt,pt,wt,Qt,At,Bt,bt,dt);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Xi?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Tt,pt,wt,Qt,Ae,bt,dt,Mt,ue,Ye,fe.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Tt,pt,wt,Qt,Ae,bt,dt,Mt,ue,fe.data):H.texSubImage3D(Tt,pt,wt,Qt,Ae,bt,dt,Mt,ue,Ye,fe):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,pt,wt,Qt,bt,dt,ue,Ye,fe.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,pt,wt,Qt,fe.width,fe.height,ue,fe.data):H.texSubImage2D(H.TEXTURE_2D,pt,wt,Qt,bt,dt,ue,Ye,fe);mt.pixelStorei(H.UNPACK_ROW_LENGTH,tn),mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ie),mt.pixelStorei(H.UNPACK_SKIP_PIXELS,$i),mt.pixelStorei(H.UNPACK_SKIP_ROWS,Ke),mt.pixelStorei(H.UNPACK_SKIP_IMAGES,Or),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(b){Nt.get(b).__webglFramebuffer===void 0&&kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?kt.setTextureCube(b,0):b.isData3DTexture?kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?kt.setTexture2DArray(b,0):kt.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){B=0,z=0,Y=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}function Tx(){try{const n=localStorage.getItem("tml_previz_lang");if(n==="el"||n==="en")return n}catch{}return(navigator.language||"en").toLowerCase().startsWith("el")?"el":"en"}const as=Tx();function Ax(n){try{localStorage.setItem("tml_previz_lang",n)}catch{}location.reload()}const Ba={"για Seedance · MAGI-#":"camera previz for AI video",Αναίρεση:"Undo",Επανάληψη:"Redo",Ξανά:"Redo",Οδηγίες:"Guide","Δες το Shot":"See the Shot","ελεύθερη κάμερα":"free camera","μέσα από τον φακό · #mm":"through the lens · #mm",Φιγούρα:"Figure",Αντικείμενο:"Object","Κάμερα · #mm":"Camera · #mm","Κάδρο φακού":"Lens frame",Έτοιμα:"Ready-made","Σκηνή με AI":"Scene with AI",Έξοδος:"Exit",Πάνω:"Up",Κάτω:"Down",Ευθεία:"Recenter",Στοπ:"Stop",Κλείσιμο:"Close",Ρυθμίσεις:"Settings",Γλώσσα:"Language","Φιγούρα %":"Figure %",Στάση:"Pose",Όρθιος:"Standing",Καθιστός:"Sitting",Περπατάει:"Walking",Τρέχει:"Running",Γονατιστός:"Kneeling",Κρατάει:"Holds",Τίποτα:"Nothing",Μικρόφωνο:"Microphone",Κιθάρα:"Guitar",Περιστροφή:"Rotation","#° αριστερά":"#° left","#° δεξιά":"#° right",Ύψος:"Height",Κίνηση:"Movement","Να περπατήσει ως ένα σημείο":"Walk to a point",Περπάτημα:"Walk",Τρέξιμο:"Run","Σύρε τη σημαία στη Director για να ορίσεις πού φτάνει.":"Drag the flag in the Director view to set where it arrives.",Ξεκινά:"Starts",Φτάνει:"Arrives","Χωρίς κίνηση":"No movement","Κέντρο εδώ":"Centre here",Διαγραφή:"Delete",Κουτί:"Box",Τραπέζι:"Table",Καρέκλα:"Chair",Πόρτα:"Door",Τοίχος:"Wall",Καναπές:"Sofa",Κρεβάτι:"Bed",Μπαρ:"Bar",Αυτοκίνητο:"Car",Δέντρο:"Tree",Κολόνα:"Column","Πρόσθεσε αντικείμενο":"Add an object","Φακός (mm)":"Lens (mm)","Μετάβαση ως το επόμενο":"Easing to the next one",Γραμμικό:"Linear","Πώς φτάνει εδώ η κάμερα":"How the camera gets here","Με κίνηση":"By moving","Με cut (νέο πλάνο)":"With a cut (new shot)","Η κάμερα κοιτάει":"The camera looks",Ελεύθερα:"Freely","Κλειδωμένη στο %":"Locked on %","Δες από εδώ":"View from here","Ενημέρωσε από την τρέχουσα θέση":"Update from the current view",Κάμερα:"Camera","Φακός για νέο keyframe (mm)":"Lens for a new keyframe (mm)","Κάμερα στο χέρι: γράψε την κίνηση με το κινητό":"Camera in hand: record the move with your phone",κλειστό:"off","# · ελαφρύ":"# · subtle","# · φυσικό":"# · natural","# · έντονο":"# · strong","Έτοιμες κινήσεις και σκηνές":"Ready-made moves and scenes","Στήσε τη Director view όπως θες το κάδρο, διάλεξε χρόνο στο timeline και πάτα Keyframe. Με το Κάδρο φακού βλέπεις ακριβώς ό,τι γράφει η κάμερα.":"Set the Director view to the framing you want, pick a time on the timeline and press Keyframe. Lens frame shows exactly what the camera records.","Πρόσθεσε keyframe από την τρέχουσα θέση":"Add a keyframe from the current view","Το keyframe ενημερώθηκε":"Keyframe updated","Νέο keyframe":"New keyframe","Τα keyframes καθάρισαν":"Keyframes cleared","Κινήσεις κάμερας · #":"Camera moves · #","Μοντάζ με cuts · #":"Edits with cuts · #","Ολόκληρες σκηνές · #":"Whole scenes · #","Ή περιέγραψε τη σκηνή με λόγια και στήνεται μόνη της":"Or describe the scene in words and it sets itself up","Γύρω από":"Around","Πάνω σε":"On","Η κίνηση αντικαθιστά τα keyframes του πλάνου, με τον φακό και τη διάρκεια που έχεις ορίσει. Μετά τα πειράζεις όπως θες.":"The move replaces the keyframes of the shot, with the lens and the length you have set. Then adjust them as you like.","Πολλά πλάνα με cut μέσα στην ίδια διάρκεια. Τα πλάνα διαλόγου παίρνουν και τη φιγούρα που είναι πιο κοντά. Αντικαθιστά τα keyframes.":"Several shots with cuts inside the same length. Dialogue shots also use the nearest other figure. Replaces the keyframes.","Η σκηνή αντικαθιστά ό,τι έχεις στήσει: φιγούρες, χώρο και κίνηση κάμερας. Με την Αναίρεση γυρνάς πίσω.":"The scene replaces what you have set up: figures, space and camera move. Undo brings it back.",πλησιάζει:"moves closer",απομακρύνεται:"moves away","Truck αριστερά":"Truck left","Truck δεξιά":"Truck right",πλάγια:"sideways",τόξο:"an arc","μισός κύκλος":"half a circle","πλήρης κύκλος":"a full circle",ανεβαίνει:"rises",κατεβαίνει:"comes down","Push-in με tilt up":"Push-in with tilt up","χαμηλά και κοντά":"low and close",αποκάλυψη:"a reveal","απότομο pan":"a sudden pan","δίπλα σε όποιον περπατάει":"beside whoever walks","κάθετα από πάνω":"straight down from above","από πίσω του καθώς περπατάει":"behind them as they walk","μπροστά του, πηγαίνει πίσω":"ahead of them, moving backward","από τον ώμο προς τον άλλον":"over the shoulder onto the other","orbit # που κλείνει":"orbit # that closes in","χαμηλά, αργό push":"low, slow push","απότομο zoom in":"a sudden zoom in","Αργό zoom in":"Slow zoom in","Αργό zoom out":"Slow zoom out","# σε #mm":"# to #mm","Pan αποκάλυψη":"Pan reveal","αργό pan πάνω του":"a slow pan onto them","από τα πόδια στο πρόσωπο":"from the feet to the face","πλησιάζει και γέρνει":"pushes in and tilts over","από πάνω με περιστροφή":"from above, spinning","Σταθερό wide":"Locked-off wide","Σταθερό medium":"Locked-off medium","Σταθερό κοντινό":"Locked-off close-up","ακίνητη κάμερα":"still camera","Wide, medium, κοντινό":"Wide, medium, close-up","# πλάνα που κλείνουν":"# shots closing in","Πλάνο και κόντρα πλάνο":"Shot and reverse shot","Κάλυψη διαλόγου":"Dialogue coverage","master, OTS, κοντινά":"master, OTS, close-ups","# γρήγορα πλάνα με κίνηση":"# quick shots with movement","# πλάνα, γωνίες και μεγέθη":"# shots, angles and sizes","Λεπτομέρεια σε wide":"Detail to wide","πολύ κοντινό, medium, γενικό":"extreme close-up, medium, wide","Γύρω γύρω":"All round","# πλευρές, ίδιο μέγεθος":"# sides, same size","Ύψη κάμερας":"Camera heights","χαμηλά, μάτια, ψηλά, overhead":"low, eye level, high, overhead","Διάλογος στο τραπέζι":"Dialogue at a table","δύο καθιστοί, αργό τόξο":"two seated, a slow arc","δύο περπατάνε, η κάμερα μπροστά τους":"two walk, the camera ahead of them","Είσοδος από πόρτα":"Entrance through a door","μπαίνει και έρχεται προς εμάς":"comes in and walks toward us",Καταδίωξη:"Chase","δύο τρέχουν, tracking στο πλάι":"two run, tracking from the side",Αντιπαράθεση:"Standoff","πρόσωπο με πρόσωπο, από τον ώμο σε προφίλ":"face to face, from the shoulder to profile","Τραγουδιστής και μπάντα":"Singer and band","music video, χαμηλό orbit":"music video, a low orbit","Performance σόλο":"Solo performance","orbit # που ανεβαίνει":"orbit # that rises",Συνάντηση:"Meeting","ο ένας πλησιάζει, crane down σε δίπλανο":"one walks up, crane down to a two-shot","Δίπλα στο αυτοκίνητο":"By the car","κοντινό που ανοίγει και αποκαλύπτει":"a close-up that opens up and reveals","Μόνος στον χώρο":"Alone in the room","καθιστός, overhead που κατεβαίνει":"seated, an overhead that descends","Γράψε τη σκηνή όπως θα την έλεγες στον οπερατέρ: ποιοι είναι, πού στέκονται, τι κάνουν και πώς κινείται η κάμερα. Το Claude στήνει φιγούρες, χώρο και κίνηση, και μετά τα διορθώνεις με το χέρι.":"Write the scene the way you would tell your camera operator: who is there, where they stand, what they do and how the camera moves. Claude sets up figures, space and move, and you adjust by hand afterwards.","Π.χ. Ο Νίκος μπαίνει από την πόρτα και περπατάει ως το τραπέζι όπου κάθεται η Μαρία. Η κάμερα τον ακολουθεί από πίσω και καταλήγει σε over the shoulder πάνω της. # δευτερόλεπτα, #mm.":"E.g. Nick comes in through the door and walks to the table where Maria sits. The camera follows him from behind and ends over his shoulder on her. # seconds, #mm.","Κλειδί Claude API":"Claude API key","Μένει μόνο σε αυτή τη συσκευή. Το φτιάχνεις στο console.anthropic.com, στο API keys.":"It stays on this device only. You create one at console.anthropic.com, under API keys.","Άλλαξε κλειδί":"Change key","Στήσε τη σκηνή":"Set up the scene","Στήνω τη σκηνή, ως ένα λεπτό…":"Setting up the scene, up to a minute…","Γράψε πρώτα τη σκηνή.":"Write the scene first.","Βάλε το κλειδί Claude API.":"Enter the Claude API key.","Κάτι πήγε στραβά. Δοκίμασε ξανά.":"Something went wrong. Try again.","Η απάντηση δεν είχε φιγούρες ή κάμερα. Δοκίμασε να το περιγράψεις λίγο πιο αναλυτικά.":"The answer had no figures or camera. Try describing it in a little more detail.","Το Claude δεν απάντησε με σκηνή. Δοκίμασε ξανά.":"Claude did not answer with a scene. Try again.","Δεν υπάρχει σύνδεση με το Claude. Έλεγξε το internet και δοκίμασε ξανά.":"No connection to Claude. Check the internet and try again.","Το κλειδί δεν είναι σωστό. Έλεγξέ το και δοκίμασε ξανά.":"The key is not right. Check it and try again.","Πολλά αιτήματα ή τελείωσε το υπόλοιπο του κλειδιού. Δοκίμασε σε λίγο.":"Too many requests, or the key has run out of credit. Try again in a moment.","Το Claude είναι φορτωμένο αυτή τη στιγμή. Δοκίμασε ξανά σε λίγο.":"Claude is busy right now. Try again in a moment.","Το Claude αρνήθηκε αυτή την περιγραφή. Δοκίμασε να τη γράψεις αλλιώς.":"Claude declined this description. Try wording it differently.","Έτοιμη η σκηνή":"The scene is ready","Δεν σου κάνει; Πάτα Αναίρεση και γυρνάς εκεί που ήσουν.":"Not right? Press Undo and you are back where you were.","Γράψ' το αλλιώς":"Write it differently","Να το δω":"Show me","Νέα σκηνή":"New scene","Άνοιξε η σκηνή από το link.":"The scene opened from the link.","Θες αυτό που είχες πριν; Πάτα Αναίρεση.":"Want what you had before? Press Undo.","Το link της σκηνής δεν διαβάζεται":"The scene link cannot be read","Το link της σκηνής αντιγράφηκε":"Scene link copied","Σωστό πλάνο":"Good shot","Γράψε με δυο λόγια τι είναι το πλάνο και τι σου αρέσει σε αυτό. Αντιγράφεται μαζί με τη σκηνή, το επικολλάς στο Claude και γίνεται παράδειγμα για τις επόμενες σκηνές.":"Say in a few words what the shot is and what you like about it. It is copied with the scene; paste it to Claude and it becomes an example for later scenes.","Π.χ. Έτσι θέλω το over the shoulder: #mm, κοντά στον ώμο, η κάμερα λίγο πιο χαμηλά από τα μάτια.":"E.g. This is how I want an over the shoulder: #mm, close to the shoulder, the camera a little below eye level.","Αντιγραφή για το Claude":"Copy for Claude","Αντιγράφηκε. Επικόλλησέ το στο Claude.":"Copied. Paste it to Claude.",Πλάνο:"Shot",Διάρκεια:"Length","Καρέ το δευτερόλεπτο":"Frames per second","Αλλάζοντας τη διάρκεια, τα keyframes απλώνονται ή μαζεύονται αναλογικά.":"When the length changes, the keyframes spread out or close up in proportion.",Δάπεδο:"Floor",Απλό:"Plain","Με σημάδια":"With marks","Τα σημάδια (σταυροί ανά # m και στύλοι στο βάθος) βοηθούν το μοντέλο να διαβάσει την κίνηση της κάμερας.":"The marks (crosses every # m and poles in the distance) help the model read the camera move.",Μουσική:"Music","Φόρτωσε τραγούδι για συγχρονισμό":"Load a song to sync to","Ξεκινά από":"Starts at","Cuts πάνω στα beats":"Cuts onto the beats","Χωρίς μουσική":"No music","Διαβάζω το τραγούδι…":"Reading the song…","# bpm. Τα beats φαίνονται στο timeline.":"# bpm. The beats show on the timeline.","Αυτό το αρχείο ήχου δεν διαβάζεται":"This audio file cannot be read","# cuts πήγαν πάνω σε beat":"# cuts moved onto a beat","Τα cuts ήταν ήδη πάνω στα beats, ή δεν υπάρχουν cuts":"The cuts were already on the beats, or there are no cuts","Απλό interface":"Simple interface","Link σκηνής":"Scene link","Κενό πλάνο":"Empty shot","Το παράδειγμα":"The example",Έτοιμο:"Done",Σύντομο:"Short",Αναλυτικό:"Detailed","Όλο το μοντάζ":"The whole edit","Πλάνο #":"Shot #","Για όταν ανεβάζεις το βίντεο reference ως @Video#: το βίντεο κρατάει κίνηση και χρόνο, το κείμενο μόνο ονομάζει.":"For when you upload the reference video as @Video#: the video carries motion and timing, the text only names things.","Πλήρης περιγραφή, και για όταν δουλεύεις χωρίς reference. Το βίντεο ανεβαίνει ως @Video#.":"A full description, also for working without a reference. The video goes up as @Video#.","Έλεγχος πριν το generation":"Check before you generate","Έλεγχος: δεν βρήκα κάτι που να χαλάει το generation.":"Check: nothing found that would spoil the generation.","References: ποιος είναι ποιος":"References: who is who","Γράψε το tag που έχει κάθε αρχείο που ανεβάζεις (π.χ. @Image#). Το prompt λέει στο μοντέλο τι ρόλο έχει το καθένα.":"Type the tag of each file you upload (e.g. @Image#). The prompt tells the model what each one is for.","Βίντεο κίνησης":"Motion video",Χώρος:"Location","Look σε # με # λέξεις κλειδιά, στα αγγλικά. Π.χ. moody neon night, #mm film grain":"The look in # to # keywords. E.g. moody neon night, #mm film grain","Export βίντεο":"Export video",Αντιγραφή:"Copy",Αντιγράφηκε:"Copied","Διάρκεια # s. Τα περισσότερα μοντέλα βγάζουν έως # με # s ανά generation: σκέψου να το σπάσεις σε πλάνα.":"Length # s. Most models give up to # to # s per generation: think about splitting it into shots.","κρατάει # s. Κάτω από # s το μοντέλο δεν προλαβαίνει να το στήσει.":"lasts # s. Under # s the model has no time to set it up.","η κάμερα περνάει μέσα από έναν τοίχο.":"the camera passes through a wall.","η κάμερα περνάει μέσα από ένα αντικείμενο.":"the camera passes through an object.","η κάμερα περνάει μέσα από τη φιγούρα %.":"the camera passes through figure %.","η κάμερα τρέχει ως # m/s. Πάνω από # m/s συνήθως βγαίνει θολό ή το αγνοεί.":"the camera travels at up to # m/s. Above # m/s it usually comes out blurred or gets ignored.","η κάμερα γυρνάει ως #° το δευτερόλεπτο. Αν δεν είναι whip pan, δώσ' του περισσότερο χρόνο.":"the camera turns at up to #° a second. Unless it is a whip pan, give it more time.","κινείται και η κάμερα και το %, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.":"the camera and % both move, each its own way. Seedance guides suggest one move per clip.","κινείται και η κάμερα και οι %, %, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.":"the camera and %, % all move, each its own way. Seedance guides suggest one move per clip.","κινείται και η κάμερα και οι %, %, %, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.":"the camera and %, %, % all move, each its own way. Seedance guides suggest one move per clip.","Cut # προς #: σχεδόν ίδια γωνία και ίδιο μέγεθος. Θα φανεί σαν πήδημα· άλλαξε γωνία πάνω από #° ή μέγεθος.":"Cut # to #: nearly the same angle and the same size. It will read as a jump; change the angle by more than #°, or the size.",Κανονικό:"Normal",Βάθος:"Depth",Σκελετός:"Skeleton","# x # · # s · # fps · # καρέ. Η Shot view καρέ καρέ, χωρίς τίποτα πάνω στο κάδρο. Το ανεβάζεις στο Seedance ως @Video#.":"# x # · # s · # fps · # frames. The Shot view frame by frame, with nothing over the picture. Upload it to Seedance as @Video#.","# x # · # s · # fps · # καρέ. Οι φιγούρες ως σκελετός σε μαύρο φόντο. Για εργαλεία με pose control.":"# x # · # s · # fps · # frames. The figures as skeletons on black. For tools with pose control.","# x # · # s · # fps · # καρέ. Χάρτης βάθους: άσπρο το κοντινό, μαύρο το μακρινό. Για εργαλεία με depth control.":"# x # · # s · # fps · # frames. A depth map: near is white, far is black. For tools with depth control.","Βίντεο reference (MP#)":"Reference video (MP#)","Κάθε πλάνο χωριστά: # MP#":"Each shot on its own: # MP#","Καρέ σε PNG":"Frames as PNG","Πρώτο καρέ κάθε πλάνου":"First frame of every shot","Storyboard σε μία εικόνα":"Storyboard in one picture","Ένα καρέ ανά πλάνο":"One frame per shot","Αρχή, μέση, τέλος":"Start, middle, end","Start και end":"Start and end","Αρχείο σκηνής":"Scene file",Αποθήκευση:"Save","Άνοιγμα αρχείου":"Open a file","Γράφω το βίντεο":"Writing the video","Ξεκινάω…":"Starting…","Κράτα την οθόνη ανοιχτή μέχρι να τελειώσει.":"Keep the screen on until it finishes.",Άκυρο:"Cancel","Καρέ # από #":"Frame # of #","Πλάνο # από # · Καρέ # από #":"Shot # of # · Frame # of #","Έτοιμο το βίντεο":"The video is ready","Έτοιμα # βίντεο":"# videos are ready","# καρέ · # MB · γράφτηκε σε # s":"# frames · # MB · written in # s","# καρέ · # MB · γράφτηκε σε # s · η προεπισκόπηση δείχνει το πρώτο πλάνο":"# frames · # MB · written in # s · the preview shows the first shot",Πίσω:"Back","Αυτός ο browser δεν γράφει MP#.":"This browser cannot write MP#.","Θέλει Chrome, Edge ή Safari # και νεότερο. Τα καρέ PNG και το αρχείο σκηνής δουλεύουν παντού.":"It needs Chrome, Edge or Safari # or later. PNG frames and the scene file work everywhere.","Το βίντεο δεν γράφτηκε.":"The video was not written.","Ο κωδικοποιητής αυτής της συσκευής έδωσε κάτι που δεν διαβάζεται. Δοκίμασε μικρότερη διάρκεια ή από υπολογιστή.":"This device's encoder produced something unreadable. Try a shorter length, or a computer.","Η συσκευή δεν άντεξε την κωδικοποίηση. Δοκίμασε μικρότερη διάρκεια ή από υπολογιστή.":"The device could not handle the encoding. Try a shorter length, or a computer.","Το καρέ δεν βγήκε. Δοκίμασε ξανά.":"The frame did not come out. Try again.","Το storyboard δεν βγήκε. Δοκίμασε ξανά.":"The storyboard did not come out. Try again.","Άνοιξε η σκηνή. Η Αναίρεση φέρνει την προηγούμενη.":"The scene is open. Undo brings back the one before.","Αυτό το αρχείο δεν είναι σκηνή του Roar#D":"This file is not a Roar#D scene","Γύρνα το κινητό για να κοιτάξεις, περπάτα με τον αντίχειρα.":"Turn the phone to look, walk with your thumb.","Οριζόντια το κινητό, η εικόνα μεγαλώνει.":"Hold the phone sideways for a bigger picture.","Θέλει κινητό ή tablet με γυροσκόπιο":"This needs a phone or tablet with a gyroscope","Χρειάζεται άδεια για την κίνηση του κινητού. Δοκίμασε ξανά και πάτα Αποδοχή.":"It needs permission to read the phone’s motion. Try again and tap Allow.","Αυτή η συσκευή δεν δίνει κίνηση. Δοκίμασε από κινητό.":"This device gives no motion. Try from a phone.","Γράφτηκε η κίνηση: # keyframes. Αναίρεση αν δεν σου κάνει.":"Move recorded: # keyframes. Undo if it is not right.","Πώς δουλεύει":"How it works","Σύρε τις φιγούρες με το δάχτυλο. Πάτα μία για στάση, ύψος, περιστροφή ή για να περπατήσει ως ένα σημείο.":"Drag the figures with your finger. Tap one for its pose, height, rotation, or to make it walk to a point.","Διάλεξε κάτι έτοιμο":"Pick something ready-made","Στα Έτοιμα (το ραβδάκι) έχει κινήσεις κάμερας όπως orbit, dolly, crane, vertigo, και ολόκληρες σκηνές όπως διάλογος, walk and talk, καταδίωξη.":"Ready-made (the wand) has camera moves such as orbit, dolly, crane, vertigo, and whole scenes such as dialogue, walk and talk, chase.","Ή φτιάξ'τη δική σου":"Or make your own","Γύρνα τη Director view, διάλεξε χρόνο στο timeline και πάτα Keyframe. Με το Κάδρο φακού βλέπεις ό,τι γράφει η κάμερα.":"Turn the Director view, pick a time on the timeline and press Keyframe. Lens frame shows what the camera records.","Ή κράτα την κάμερα στο χέρι":"Or hold the camera in your hand","Στο κουμπί Κάμερα, πάτα Κάμερα στο χέρι: γυρνάς το κινητό, βλέπεις τη σκηνή μέσα από τον φακό και με το REC η κίνησή σου γίνεται keyframes.":"Under the Camera button, tap Camera in hand: turn the phone, see the scene through the lens, and REC turns your move into keyframes.","Ή γράψ'την με λόγια":"Or write it in words","Στο Σκηνή με AI περιγράφεις τη σκηνή και το Claude στήνει φιγούρες, χώρο και κίνηση κάμερας. Θέλει ένα κλειδί Claude API.":"In Scene with AI you describe the scene and Claude sets up figures, space and camera move. It needs a Claude API key.","Πάρε το prompt":"Take the prompt","Το Prompt γράφει στα αγγλικά την κίνηση της κάμερας και των χαρακτήρων, έτοιμο για Seedance.":"Prompt writes out the camera move and the characters’ movement, ready for Seedance.",Πάμε:"Let's go","ΑΥΤΟ ΒΛΕΠΕΙ Η ΚΑΜΕΡΑ":"WHAT THE CAMERA SEES","ΑΥΤΟ ΘΑ ΑΝΕΒΑΣΕΙΣ":"WHAT YOU WILL UPLOAD",Σκηνή:"Scene","Πάρε το":"Take it","Σύρε τους με το δάχτυλο. Πάτα κάποιον για να τον αλλάξεις.":"Drag them with your finger. Tap someone to change them.","Άδεια σκηνή. Βάλε έναν άνθρωπο.":"Empty scene. Add a person.","Ο %: σύρε τον, ή άλλαξέ τον από κάτω":"%: drag them, or change them below","Σύρε το αντικείμενο όπου θες":"Drag the object where you want it",Άνθρωπος:"Person","Άνθρωπος %":"Person %","Έτοιμη σκηνή":"Ready scene","Πες το με λόγια":"Say it in words","Έτοιμη η σκηνή, πάμε στην κάμερα":"Scene is ready, on to the camera","Γύρνα τον":"Turn them","Γύρνα το":"Turn it","Άδεια χέρια":"Empty hands","Να περπατήσει: βγαίνει βέλος που το σέρνεις":"Make them walk: an arrow appears for you to drag","Περπατάει # m":"Walks # m","Να μείνει":"Stay put","Σβήσε τον":"Remove them","Σβήσε το":"Remove it","Διάλεξε τι κάνει η κάμερα":"Choose what the camera does","Η κάμερα και ο δρόμος της. Σύρε την κάμερα για να αλλάξεις πλευρά.":"The camera and its path. Drag the camera to change side.","Βάλε πρώτα έναν άνθρωπο στο βήμα Σκηνή":"Add a person first, in the Scene step","Αυτή η κίνηση ήρθε έτοιμη (από σκηνή, με το χέρι ή από το Πλήρες). Πάτα μια κάρτα αν θες άλλη.":"This move came ready-made (from a scene, by hand, or from the full interface). Tap a card if you want another.","Γύρω του":"Around them",Πλησιάζει:"Moves in","Φεύγει πίσω":"Pulls back",Ακολουθεί:"Follows","Δίπλα του":"Beside them",Ακίνητη:"Still","Τρία πλάνα":"Three shots",Διάλογος:"Dialogue",Ανεβαίνει:"Rises","Από πάνω":"From above","Πλήρης κύκλος":"Full circle",Αποκάλυψη:"Reveal","Από χαμηλά":"From below","Στον ώμο":"Over the shoulder",Δράση:"Action","Με το χέρι":"By hand",Όλες:"All",Μακριά:"Far",Κοντά:"Close",Χαμηλά:"Low",Ψηλά:"High",Αργά:"Slow",Γρήγορα:"Fast","Η κίνηση διαβάζεται καθαρά":"The move reads clearly","# δευτερόλεπτα, μέσα στα όρια":"# seconds, within the limits","Αντιγραφή prompt":"Copy the prompt","Βίντεο για το Seedance":"Video for Seedance","Δες το κείμενο":"See the text","Καρέ, storyboard, ανά πλάνο":"Frames, storyboard, per shot","Το prompt αντιγράφηκε. Επικόλλησέ το στο Seedance.":"Prompt copied. Paste it into Seedance.","Σχήμα εικόνας":"Picture shape","Οριζόντιο #:#":"Landscape #:#","Κάθετο #:#":"Portrait #:#","Σινεμά #":"Cinema #",Τετράγωνο:"Square","Μουσική, δάπεδο":"Music, floor","Πλήρες interface: όλα τα εργαλεία":"Full interface: every tool",Ελληνικά:"Ελληνικά"},Rx=[[/^(.+) γύρω από το (%)\. Δεν σου κάνει; Αναίρεση\.$/,n=>`${Uo(n[1])} around ${n[2]}. Not right? Undo.`],[/^(.+): # πλάνα\. Δεν σου κάνει; Αναίρεση\.$/,n=>`${Uo(n[1])}: # shots. Not right? Undo.`],[/^(.+)\. Δεν σου κάνει; Αναίρεση\.$/,n=>`${Uo(n[1])}. Not right? Undo.`],[/^Πλάνο #: (.+)$/,n=>Ba[n[1]]?`Shot #: ${Ba[n[1]]}`:null]],Uo=n=>Ba[n]??n,Cx=/\d+(?:[.,]\d+)?/g,Px=/(^|[\s(])([A-D])(?=$|[\s:,.·)])/g,Nl=/[Ͱ-Ͽἀ-῿]/;function Vh(n){const t=[],e=[],i=n.replace(Cx,o=>(t.push(o.replace(",",".")),"#")).replace(Px,(o,c,l)=>(e.push(l),`${c}%`));let s=Ba[i];if(s===void 0)for(const[o,c]of Rx){const l=i.match(o);if(l&&(s=c(l))!==null)break}if(s==null)return null;let r=0,a=0;return s.replace(/#/g,()=>t[r++]??"#").replace(/%/g,()=>e[a++]??"%")}function Ul(n){if(as==="el"||!Nl.test(n))return n;const t=n.trim(),e=Vh(t);return e!==null?n.replace(t,e):t.includes(" · ")?n.replace(t,t.split(" · ").map(i=>Vh(i)??i).join(" · ")):n}const Lx=["placeholder","aria-label","title"];function ba(n){if(n.nodeType===Node.TEXT_NODE){const i=n.nodeValue||"";if(Nl.test(i)&&!(n.parentElement&&n.parentElement.closest("textarea, script, style"))){const s=Ul(i);s!==i&&(n.nodeValue=s)}return}if(!(n instanceof Element))return;const t=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),e=[];for(;t.nextNode();)e.push(t.currentNode);e.forEach(ba);for(const i of[n,...n.querySelectorAll("[placeholder],[aria-label],[title]")])for(const s of Lx){const r=i.getAttribute(s);r&&Nl.test(r)&&i.setAttribute(s,Ul(r))}}function Dx(){document.documentElement.lang=as,as!=="el"&&(ba(document.body),new MutationObserver(n=>{for(const t of n)t.type==="characterData"?ba(t.target):t.addedNodes.forEach(ba)}).observe(document.body,{childList:!0,subtree:!0,characterData:!0}))}const Ce=()=>Math.random().toString(36).slice(2,9),Kt=(n,t,e)=>Math.min(e,Math.max(t,n)),yt=Math.PI/180;function me(n,t=1){return as==="en"?n.toFixed(t):n.toFixed(t).replace(".",",")}function Cn(n){const t=Math.round(n*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function Ys(n,t){const e=Math.round(n*t),i=Math.floor(e/t),s=e%t;return`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Xe(n){return n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}const Fl=["A","B","C","D"],Ha={A:"#ff6a45",B:"#33c3ff",C:"#ffd02e",D:"#c47bff"},Ea=[14,18,24,35,50,85,135],mu=["16:9","9:16","2.39:1","1:1"],gu=[{id:"stand",gr:"Όρθιος"},{id:"sit",gr:"Καθιστός"},{id:"walk",gr:"Περπατάει"},{id:"run",gr:"Τρέχει"},{id:"kneel",gr:"Γονατιστός"}],Ix=[{id:"linear",gr:"Γραμμικό"},{id:"in",gr:"Ease in"},{id:"out",gr:"Ease out"},{id:"inout",gr:"In-out"}],Ga=[{id:"box",gr:"Κουτί"},{id:"table",gr:"Τραπέζι"},{id:"chair",gr:"Καρέκλα"},{id:"door",gr:"Πόρτα"},{id:"wall",gr:"Τοίχος"},{id:"sofa",gr:"Καναπές"},{id:"bed",gr:"Κρεβάτι"},{id:"bar",gr:"Μπαρ"},{id:"car",gr:"Αυτοκίνητο"},{id:"mic",gr:"Μικρόφωνο"},{id:"tree",gr:"Δέντρο"},{id:"column",gr:"Κολόνα"}];function _u(){const e=[-90,-45,0,45,90].map((i,s)=>({id:Ce(),t:s*2,pos:[3.2*Math.sin(i*Math.PI/180),1.6,3.2*Math.cos(i*Math.PI/180)],target:[0,1.45,0],roll:0,lens:35,ease:s===0?"in":s===3?"out":"linear",look:"A"}));return{v:1,figures:[{id:Ce(),label:"A",x:0,z:0,rot:0,height:1.8,pose:"stand"},{id:Ce(),label:"B",x:-1.7,z:-1.6,rot:40,height:1.68,pose:"stand"}],props:[{id:Ce(),kind:"wall",x:0,z:-4.2,rot:0},{id:Ce(),kind:"door",x:2.6,z:-4.1,rot:0},{id:Ce(),kind:"table",x:2.4,z:-1.2,rot:15},{id:Ce(),kind:"chair",x:1.6,z:-1,rot:-70},{id:Ce(),kind:"box",x:-3.2,z:1.4,rot:20}],keys:e,shot:{aspect:"16:9",duration:8,fps:24,lens:35,shake:0}}}function Ol(n){n.shot.duration=Kt(n.shot.duration,4,30),n.shot.shake=Kt(n.shot.shake||0,0,100);const t=new Set(n.figures.map(e=>e.label));for(const e of n.keys)e.t=Kt(e.t,0,n.shot.duration),e.look&&!t.has(e.look)&&(e.look=null);for(const e of n.figures)e.path&&(e.path.t0=Kt(e.path.t0,0,n.shot.duration-.25),e.path.t1=Kt(e.path.t1,e.path.t0+.25,n.shot.duration));n.keys.sort((e,i)=>e.t-i.t),n.keys[0]&&(n.keys[0].cut=!1)}function fc(n){const t=n;return!t||t.v!==1||!Array.isArray(t.figures)||!Array.isArray(t.keys)||!t.shot?null:(t.props=Array.isArray(t.props)?t.props:[],Ol(t),t)}const Wh="tml_previz_v1";class Nx{constructor(){this.fresh=!1,this.past=[],this.future=[],this.liveBase=null,this.listeners=new Set,this.saveTimer=0;let t=null;try{const e=localStorage.getItem(Wh);e&&(t=fc(JSON.parse(e)))}catch{t=null}this.fresh=!t,this.p=t||_u()}on(t){this.listeners.add(t)}emit(t){for(const e of this.listeners)e(t);clearTimeout(this.saveTimer),this.saveTimer=window.setTimeout(()=>{try{localStorage.setItem(Wh,JSON.stringify(this.p))}catch{}},400)}commit(t,e="edit"){const i=JSON.stringify(this.p);t(this.p),Ol(this.p),JSON.stringify(this.p)!==i&&(this.past.push(i),this.past.length>150&&this.past.shift(),this.future=[],this.emit(e))}live(t){this.liveBase===null&&(this.liveBase=JSON.stringify(this.p)),t(this.p),this.emit("live")}end(){this.liveBase!==null&&(Ol(this.p),JSON.stringify(this.p)!==this.liveBase&&(this.past.push(this.liveBase),this.future=[]),this.liveBase=null,this.emit("edit"))}replace(t){this.commit(e=>Object.assign(e,t),"replace")}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}undo(){const t=this.past.pop();t&&(this.future.push(JSON.stringify(this.p)),this.p=JSON.parse(t),this.emit("undo"))}redo(){const t=this.future.pop();t&&(this.past.push(JSON.stringify(this.p)),this.p=JSON.parse(t),this.emit("undo"))}}const $h={type:"change"},pc={type:"start"},xu={type:"end"},ua=new Ka,Xh=new qn,Ux=Math.cos(70*Cr.DEG2RAD),Ne=new U,cn=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fo=1e-6;class Fx extends Dp{constructor(t,e=null){super(t,e),this.state=se.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Mn,this._lastTargetPosition=new U,this._quat=new Mn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vh,this._sphericalDelta=new vh,this._scale=1,this._panOffset=new U,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new U,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kx.bind(this),this._onPointerDown=Ox.bind(this),this._onPointerUp=zx.bind(this),this._onContextMenu=Xx.bind(this),this._onMouseWheel=Gx.bind(this),this._onKeyDown=Vx.bind(this),this._onTouchStart=Wx.bind(this),this._onTouchMove=$x.bind(this),this._onMouseDown=Bx.bind(this),this._onMouseMove=Hx.bind(this),this._interceptControlDown=qx.bind(this),this._interceptControlUp=Yx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($h),this.update(),this.state=se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ne.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ua.origin.copy(this.object.position),ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ua.direction))<Ux?this.object.lookAt(this.target):(Xh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ua.intersectPlane(Xh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fo||this._lastTargetPosition.distanceToSquared(this.target)>Fo?(this.dispatchEvent($h),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cn/60*this.autoRotateSpeed*t:cn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ne.copy(s).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Ox(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function kx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function zx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xu),this.state=se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=se.DOLLY;break;case ks.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=se.ROTATE}break;case ks.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(pc)}function Hx(n){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Gx(n){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(n.preventDefault(),this.dispatchEvent(pc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(xu))}function Vx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Wx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1){this.state=se.NONE;break}this._handleTouchStartRotate(n),this.state=se.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1){this.state=se.NONE;break}this._handleTouchStartPan(n),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=se.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(pc)}function $x(n){switch(this._trackPointer(n),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=se.NONE}}function Xx(n){this.enabled!==!1&&n.preventDefault()}function qx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ln={stand:1,walk:.99,run:.95,sit:.73,kneel:.72};function os(n){return n.path?Math.hypot(n.path.x-n.x,n.path.z-n.z):0}function re(n,t){const e=os(n);if(!n.path||e<.05)return{x:n.x,z:n.z,rot:n.rot,pose:n.pose,moving:!1,phase:0};const{t0:i,t1:s}=n.path,r=Kt((t-i)/Math.max(.01,s-i),0,1),a=n.pose==="run",o=t>i&&t<s,c=n.pose==="walk"||n.pose==="run"?"stand":n.pose;return{x:n.x+(n.path.x-n.x)*r,z:n.z+(n.path.z-n.z)*r,rot:Math.atan2(n.path.x-n.x,n.path.z-n.z)*180/Math.PI,pose:o?a?"run":"walk":c,moving:o,phase:r*e/(a?2.6:1.45)*Math.PI*2}}function vu(n,t){const e=re(n,t);return new U(e.x,n.height*Ln[e.pose]*.8,e.z)}function Vi(n){return n==="16:9"?16/9:n==="9:16"?9/16:n==="2.39:1"?2.39:1}function xi(n,t){const e=t>=1?Math.min(36,24*t)/t:Math.min(36,24/t);return 2*Math.atan(e/2/n)/yt}function Kx(n,t){const e=xi(n,t)*yt;return 2*Math.atan(Math.tan(e/2)*t)/yt}function Zx(n,t){switch(n){case"in":return 2*t*t-t*t*t;case"out":return t+t*t-t*t*t;case"inout":return t*t*(3-2*t);default:return t}}const Jx=()=>({pos:new U(0,1.6,5),target:new U(0,1.4,0),roll:0,lens:35}),_r=n=>new U(n[0],n[1],n[2]);function Qx(n,t,e,i,s){const r=t.distanceTo(e);if(r<1e-6)return t.clone();const a=1e-4,o=0,c=o+Math.max(a,Math.sqrt(n.distanceTo(t))),l=c+Math.sqrt(r),h=l+Math.max(a,Math.sqrt(e.distanceTo(i))),u=c+(l-c)*s,d=(x,w,E,P)=>x.clone().multiplyScalar((P-u)/(P-E)).add(w.clone().multiplyScalar((u-E)/(P-E))),p=d(n,t,o,c),g=d(t,e,c,l),M=d(e,i,l,h),f=d(p,g,o,l),m=d(g,M,c,h);return d(f,m,c,l)}function qh(n,t,e){const i=n[t],s=n[t+1],r=t>0?n[t-1]:i.clone().multiplyScalar(2).sub(s),a=t+2<n.length?n[t+2]:s.clone().multiplyScalar(2).sub(i);return Qx(r,i,s,a,e)}function Us(n,t,e){const i=t.look?n.figures.find(s=>s.label===t.look):null;return i?vu(i,e):_r(t.target)}function fr(n,t){return Math.sin(n*1.9+t*12.9)*.5+Math.sin(n*4.3+t*78.2)*.3+Math.sin(n*9.1+t*37.7)*.14+Math.sin(n*17.3+t*5.1)*.06}function pe(n,t,e=!1){const i=jx(n,t),s=e?(n.shot.shake||0)/100:0;if(s>0){const r=i.target.clone().sub(i.pos),a=r.length()||1;r.normalize();const o=new U().crossVectors(r,new U(0,1,0));o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const c=new U().crossVectors(o,r),l=1.5*yt*s;i.target.addScaledVector(o,Math.tan(fr(t,1)*l)*a).addScaledVector(c,Math.tan(fr(t,2)*l)*a),i.pos.addScaledVector(o,fr(t*.8,3)*.035*s).addScaledVector(c,fr(t*.8,4)*.03*s),i.roll+=fr(t*.9,5)*1.1*s}return i}function _i(n){const t=[];for(const e of n)e.cut&&t.length?t.push([e]):t.length?t[t.length-1].push(e):t.push([e]);return t}function jx(n,t){const e=_i(n.keys);let i=e[0]||[];for(const d of e)d[0].t<=t+1e-6&&(i=d);if(!i.length)return Jx();if(i.length===1||t<=i[0].t){const d=i[0];return{pos:_r(d.pos),target:Us(n,d,t),roll:d.roll,lens:d.lens}}const s=i[i.length-1];if(t>=s.t)return{pos:_r(s.pos),target:Us(n,s,t),roll:s.roll,lens:s.lens};let r=0;for(;r<i.length-2&&t>=i[r+1].t;)r++;const a=i[r],o=i[r+1],c=o.t-a.t,l=c>1e-6?Zx(a.ease,(t-a.t)/c):1,h=qh(i.map(d=>_r(d.pos)),r,l),u=a.look||o.look?Us(n,a,t).lerp(Us(n,o,t),l*l*(3-2*l)):qh(i.map(d=>_r(d.target)),r,l);return{pos:h,target:u,roll:a.roll+(o.roll-a.roll)*l,lens:a.lens+(o.lens-a.lens)*l}}function wa(n,t,e){n.position.copy(t.pos);const i=t.target.clone().sub(t.pos).normalize();Math.abs(i.y)>.999?n.up.set(0,0,-1):n.up.set(0,1,0),n.lookAt(t.target),t.roll&&n.rotateZ(-t.roll*yt),n.fov=xi(t.lens,e),n.aspect=e,n.updateProjectionMatrix()}const rn=1,Fn=new Dr({color:12104877,roughness:.88,metalness:0}),ts=new Dr({color:10262931,roughness:.9,metalness:0}),Ls=new Dr({color:4933958,roughness:.8,metalness:0});function ve(n,t,e=0){const i=new Pe(n,t);return i.position.y=e,i.castShadow=!0,i.receiveShadow=!0,i}const Ji=(n,t)=>new cc(n,t,6,14),tv={stand:{hipL:0,hipR:0,kneeL:0,kneeR:0,shL:0,shR:0,elL:8,elR:8,lean:0,pelvis:.99},walk:{hipL:24,hipR:-18,kneeL:6,kneeR:28,shL:-22,shR:24,elL:18,elR:22,lean:3,pelvis:.97},run:{hipL:55,hipR:-28,kneeL:35,kneeR:95,shL:-50,shR:55,elL:90,elR:90,lean:14,pelvis:.92},sit:{hipL:90,hipR:90,kneeL:90,kneeR:90,shL:18,shR:18,elL:55,elR:55,lean:-4,pelvis:.54,seat:!0},kneel:{hipL:0,hipR:90,kneeL:90,kneeR:90,shL:10,shR:10,elL:30,elR:30,lean:4,pelvis:.55}};function ev(n,t){const e=Math.sin(t),i=Math.cos(t),s=n?46:26,r=n?100:48,a=n?52:24,o=n?10:2,c=n?18:6;return{hipL:s*e+o,hipR:-s*e+o,kneeL:c+r*Math.max(0,i),kneeR:c+r*Math.max(0,-i),shL:-a*e,shR:a*e,elL:n?90:20,elR:n?90:20,lean:n?14:3,pelvis:(n?.93:.97)-.02*Math.abs(e)}}function nv(n,t){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d");i.fillStyle=t,i.beginPath(),i.arc(64,64,56,0,Math.PI*2),i.fill(),i.fillStyle="#111",i.font="bold 74px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,64,68);const s=new gp(e);s.colorSpace=xn;const r=new dp(new qd({map:s,depthTest:!1,transparent:!0}));return r.scale.set(.34,.34,1),r.renderOrder=10,r.layers.set(rn),r}function On(n=0,t=0,e=0){const i=new Jn;return i.position.set(n,t,e),i}function iv(n){const t=Ha[n.label],e=new Dr({color:t,roughness:.55,emissive:t,emissiveIntensity:.18}),i=On(),s=On();i.add(s);const r=On(0,.99,0);s.add(r);const a=ve(Ji(.12,.1),Fn);a.rotation.z=Math.PI/2,r.add(a);const o=On(0,.02,0);r.add(o);const c=ve(Ji(.15,.24),Fn,.25);c.scale.set(1,1,.72),o.add(c);const l=ve(new zn(.158,.158,.1,24),e,.33);l.scale.set(1,1,.74),o.add(l),o.add(ve(Ji(.05,.06),Fn,.5));const h=ve(new Fi(.105,24,16),Fn,.67);h.scale.set(.92,1.08,1),o.add(h);const u=ve(new dc(.025,.06,10),Fn,.665);u.rotation.x=Math.PI/2,u.position.z=.105,o.add(u);const d=X=>{const nt=On(.2*X,.44,0);nt.rotation.z=.1*X,nt.add(ve(Ji(.048,.2),Fn,-.14));const St=On(0,-.29,0);return nt.add(St),St.add(ve(Ji(.043,.18),Fn,-.13)),St.add(ve(new Fi(.05,14,10),Fn,-.28)),o.add(nt),{sh:nt,el:St}},p=X=>{const nt=On(.1*X,-.04,0);nt.add(ve(Ji(.075,.3),Fn,-.225));const St=On(0,-.45,0);nt.add(St),St.add(ve(Ji(.06,.33),Fn,-.225));const J=ve(new Sn(.1,.06,.24),Fn,-.47);return J.position.z=.06,St.add(J),r.add(nt),{hip:nt,knee:St}},g=d(1),M=d(-1),f=p(1),m=p(-1),x=On(0,-.28,0),w=ve(new zn(.018,.022,.17,12),Ls,-.07),E=ve(new Fi(.042,14,10),Ls,-.17);x.add(w,E),M.el.add(x);const P=On(-.05,.13,.19);P.rotation.z=-68*yt;const R=ve(new zn(.2,.2,.09,24),Ls,-.1);R.rotation.x=Math.PI/2;const _=ve(new zn(.155,.155,.09,24),Ls,.13);_.rotation.x=Math.PI/2;const v=ve(new Sn(.05,.5,.03),Ls,.5);v.position.z=.03;const C=ve(new Sn(.075,.15,.03),Ls,.81);C.position.z=.03,P.add(R,_,v,C),o.add(P);const T=ve(new Sn(.46,.44,.44),ts,.22);T.position.z=-.06,s.add(T);const y=new Ii({color:t,transparent:!0,opacity:.55,depthWrite:!1}),L=new Pe(new ka(.4,.46,48),y);L.rotation.x=-Math.PI/2,L.position.y=.012,L.layers.set(rn);const F=new Pe(new hc(.07,3),y);F.position.set(0,.55,0),F.rotation.z=Math.PI/2,L.add(F),F.layers.set(rn),i.add(L);const A=nv(n.label,t);i.add(A);const k=On(),B=new Pe(new ka(.2,.34,40),y);B.rotation.x=-Math.PI/2,B.position.y=.014;const z=new Pe(new zn(.02,.02,1.1,8),new Ii({color:t}));z.position.y=.55;const Y=new Pe(new Sn(.34,.2,.02),new Ii({color:t}));Y.position.set(.17,1,0);const I=new Pe(new zn(.42,.42,1.2,12),new Ii({visible:!1}));I.position.y=.6,k.add(B,z,Y,I),k.traverse(X=>X.layers.set(rn)),k.userData={kind:"dest",id:n.id};const G=new Zd(new we,new Ep({color:t,dashSize:.25,gapSize:.15,depthTest:!1,transparent:!0}));return G.layers.set(rn),G.renderOrder=4,i.userData={kind:"figure",id:n.id},{root:i,body:s,pelvis:r,spine:o,seat:T,ring:L,ringMat:y,label:A,dest:k,destLine:G,mic:x,guitar:P,hipL:f.hip,hipR:m.hip,kneeL:f.knee,kneeR:m.knee,shL:g.sh,shR:M.sh,elL:g.el,elR:M.el}}function sv(n,t,e,i){const s=e.moving?ev(e.pose==="run",e.phase):tv[e.pose],r=t.height/1.8;n.root.position.set(e.x,0,e.z),n.root.rotation.y=e.rot*yt,n.dest.visible=n.destLine.visible=!!t.path,t.path&&(n.dest.position.set(t.path.x,0,t.path.z),n.destLine.geometry.dispose(),n.destLine.geometry=new we().setFromPoints([new U(t.x,.02,t.z),new U(t.path.x,.02,t.path.z)]),n.destLine.computeLineDistances()),n.body.scale.setScalar(r),n.pelvis.position.y=s.pelvis,n.spine.rotation.x=s.lean*yt,n.hipL.rotation.x=-s.hipL*yt,n.hipR.rotation.x=-s.hipR*yt,n.kneeL.rotation.x=s.kneeL*yt,n.kneeR.rotation.x=s.kneeR*yt,n.shL.rotation.x=-s.shL*yt,n.shR.rotation.x=-s.shR*yt,n.elL.rotation.x=-s.elL*yt,n.elR.rotation.x=-s.elR*yt,n.mic.visible=t.hold==="mic",n.guitar.visible=t.hold==="guitar";const a=(o,c,l,h,u,d,p)=>{o.rotation.set(-h*yt,0,.1*l+u*l*yt),c.rotation.set(-d*yt,0,-p*l*yt)};n.shL.rotation.set(n.shL.rotation.x,0,.1),n.shR.rotation.set(n.shR.rotation.x,0,-.1),n.elL.rotation.set(n.elL.rotation.x,0,0),n.elR.rotation.set(n.elR.rotation.x,0,0),t.hold==="mic"&&a(n.shR,n.elR,-1,30,0,135,30),t.hold==="guitar"&&(a(n.shR,n.elR,-1,12,14,78,62),a(n.shL,n.elL,1,38,34,72,10)),n.seat.visible=!!s.seat,n.label.position.y=t.height*Ln[e.pose]+.28,n.ringMat.opacity=i?1:.45,n.ring.scale.setScalar(i?1.12:1)}const rv={box:[.6,.6],table:[1.4,.8],chair:[.45,.45],door:[1.14,.6],wall:[4,.15],sofa:[1.9,.85],bed:[1.6,2.05],bar:[2.4,.6],car:[1.8,4.3],mic:[.4,.4],tree:[1.2,1.2],column:[.6,.6]};function av(n){const t=new Jn,e=(s,r,a,o,c,l)=>{const h=ve(new Sn(s,r,a),ts);h.position.set(o,c,l),t.add(h)};if(n==="box"&&e(.6,.6,.6,0,.3,0),n==="table"){e(1.4,.05,.8,0,.74,0);for(const s of[-.64,.64])for(const r of[-.34,.34])e(.05,.72,.05,s,.36,r)}if(n==="chair"){e(.45,.05,.45,0,.45,0);for(const s of[-.2,.2])for(const r of[-.2,.2])e(.04,.44,.04,s,.22,r);e(.45,.5,.04,0,.73,-.21)}if(n==="door"){e(.1,2.15,.14,-.52,1.075,0),e(.1,2.15,.14,.52,1.075,0),e(1.14,.1,.14,0,2.2,0);const s=new Jn;s.position.set(-.46,0,0),s.rotation.y=-.5;const r=ve(new Sn(.92,2.08,.04),ts);r.position.set(.46,1.04,0),s.add(r),t.add(s)}n==="wall"&&e(4,2.6,.15,0,1.3,0);const i=(s,r,a,o,c,l=0)=>{const h=ve(new zn(s,s,r,20),ts);h.position.set(a,o,c),h.rotation.z=l,t.add(h)};if(n==="sofa"){e(1.9,.42,.85,0,.21,0),e(1.9,.45,.2,0,.64,-.325);for(const s of[-.85,.85])e(.2,.62,.85,s,.31,0)}if(n==="bed"&&(e(1.6,.45,2,0,.225,0),e(1.6,1,.08,0,.5,-1.02),e(1.3,.12,.4,0,.5,-.7)),n==="bar"&&e(2.4,1.05,.6,0,.525,0),n==="car"){e(1.8,.62,4.3,0,.66,0),e(1.6,.52,2.1,0,1.22,-.2);for(const s of[-.9,.9])for(const r of[-1.4,1.4])i(.33,.22,s,.33,r,Math.PI/2)}if(n==="mic"){i(.16,.03,0,.015,0),i(.014,1.45,0,.74,0);const s=ve(new Fi(.045,12,8),ts);s.position.set(0,1.5,0),t.add(s)}if(n==="tree"){i(.16,2.3,0,1.15,0);const s=ve(new Fi(1.25,14,10),ts);s.position.set(0,3.2,0),t.add(s)}return n==="column"&&i(.28,3.2,0,1.6,0),t}function Yh(n,t,e){const i=Math.tan(Kx(n,t)*yt/2)*e,s=Math.tan(xi(n,t)*yt/2)*e,r=[[-i,-s,-e],[i,-s,-e],[i,s,-e],[-i,s,-e]],a=[],o=(l,h)=>a.push(...l,...h);for(const l of r)o([0,0,0],l);for(let l=0;l<4;l++)o(r[l],r[(l+1)%4]);o([-i*.4,s*1.08,-e],[0,s*1.5,-e]),o([0,s*1.5,-e],[i*.4,s*1.08,-e]);const c=new we;return c.setAttribute("position",new he(a,3)),c}function ov(n,t,e,i,s){const r=(l,h=0,u=0,d=0)=>{const p=l.localToWorld(new U(h,u,d)).project(e);return p.z>1||p.z<-1?null:[(p.x+1)/2*i,(1-p.y)/2*s]},a={nose:r(t.spine,0,.67,.1),neck:r(t.spine,0,.46,0),rSh:r(t.shR),rEl:r(t.elR),rWr:r(t.elR,0,-.28,0),lSh:r(t.shL),lEl:r(t.elL),lWr:r(t.elL,0,-.28,0),rHip:r(t.hipR),rKn:r(t.kneeR),rAn:r(t.kneeR,0,-.45,0),lHip:r(t.hipL),lKn:r(t.kneeL),lAn:r(t.kneeL,0,-.45,0)},o=[["neck","nose","#0000ff"],["neck","rSh","#ff0000"],["rSh","rEl","#ff5500"],["rEl","rWr","#ffaa00"],["neck","lSh","#ffff00"],["lSh","lEl","#aaff00"],["lEl","lWr","#55ff00"],["neck","rHip","#00ff00"],["rHip","rKn","#00ff55"],["rKn","rAn","#00ffaa"],["neck","lHip","#00ffff"],["lHip","lKn","#00aaff"],["lKn","lAn","#0055ff"]],c=a.nose&&a.neck?Math.hypot(a.nose[0]-a.neck[0],a.nose[1]-a.neck[1]):s/30;n.lineWidth=Math.max(3,Math.min(s/40,c*.45));for(const[l,h,u]of o){const d=a[l],p=a[h];!d||!p||(n.strokeStyle=u,n.beginPath(),n.moveTo(d[0],d[1]),n.lineTo(p[0],p[1]),n.stroke())}n.fillStyle="#fff";for(const l of Object.values(a))l&&(n.beginPath(),n.arc(l[0],l[1],n.lineWidth*.55,0,Math.PI*2),n.fill())}class lv{constructor(t,e){this.scene=new ip,this.dirCam=new an(50,1,.05,400),this.shotCam=new an(40,16/9,.05,400),this.figs=new Map,this.props=new Map,this.helpers=new Jn,this.keyGroup=new Jn,this.tmpCam=new an,this.marks=new Jn,this.ray=new Pp,this.dirRect={x:0,y:0,w:1,h:1};const i=new Gh({canvas:t,antialias:!0,alpha:!0});i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.type=zs,i.setScissorTest(!0),this.renderer=i;const s=7237747;this.scene.background=new $t(s),this.scene.fog=new oc(s,22,70);const r=new Pe(new Xs(200,200),new Dr({color:9145744,roughness:1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.scene.add(r);const a=new Lp(40,40,5593180,7106419);a.position.y=.003,a.material.transparent=!0,a.material.opacity=.8,this.scene.add(a),this.grid=a;const o=new Ii({color:3092788}),c=new pp(new Sn(.5,.008,.07),o,13*13*2),l=new ae;let h=0;for(let p=-12;p<=12;p+=2)for(let g=-12;g<=12;g+=2)c.setMatrixAt(h++,l.makeTranslation(p,.006,g)),c.setMatrixAt(h++,l.makeRotationY(Math.PI/2).setPosition(p,.006,g));this.marks.add(c);for(let p=0;p<16;p++){const g=p/16*Math.PI*2,M=new Pe(new zn(.07,.07,3.4,10),p%2?o:ts);M.position.set(Math.sin(g)*15,1.7,Math.cos(g)*15),M.castShadow=!0,this.marks.add(M)}this.marks.visible=!1,this.scene.add(this.marks),this.scene.add(new wp(15921904,4869200,1.25));const u=new Rp(16774374,2.6);u.position.set(5,9,6),u.castShadow=!0,u.shadow.mapSize.set(2048,2048);const d=u.shadow.camera;d.left=d.bottom=-14,d.right=d.top=14,d.near=1,d.far=40,u.shadow.bias=-4e-4,u.shadow.normalBias=.02,this.scene.add(u),this.helpers.layers.set(rn),this.scene.add(this.helpers),this.helpers.add(this.keyGroup),this.pathLine=new Sa(new we,new Gs({color:15245882,depthTest:!1,transparent:!0})),this.pathLine.renderOrder=5,this.pathLine.layers.set(rn),this.helpers.add(this.pathLine),this.cur=new Sa(new we,new Gs({color:16731469,depthTest:!1,transparent:!0})),this.cur.renderOrder=6,this.cur.layers.set(rn),this.helpers.add(this.cur),this.targetDot=new Pe(new Fi(.05,12,8),new Ii({color:16731469,depthTest:!1,transparent:!0})),this.targetDot.renderOrder=6,this.targetDot.layers.set(rn),this.helpers.add(this.targetDot),this.dirCam.layers.enable(rn),this.ray.layers.enable(rn),this.dirCam.position.set(4.6,3.6,6.2),this.controls=new Fx(this.dirCam,e),this.controls.target.set(0,.9,-.6),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minDistance=.4,this.controls.maxDistance=60,this.controls.update()}setSize(t,e){this.renderer.setSize(t,e,!1)}syncScene(t,e,i){this.marks.visible=!!t.shot.marks;const s=new Set;for(const a of t.figures){s.add(a.id);let o=this.figs.get(a.id);o&&o.root.userData.label!==a.label&&(this.scene.remove(o.root,o.dest,o.destLine),o=void 0),o||(o=iv(a),o.root.userData.label=a.label,this.figs.set(a.id,o),this.scene.add(o.root,o.dest,o.destLine)),sv(o,a,re(a,i),a.id===e)}for(const[a,o]of this.figs)s.has(a)||(this.scene.remove(o.root,o.dest,o.destLine),this.figs.delete(a));const r=new Set;for(const a of t.props){r.add(a.id);let o=this.props.get(a.id);o&&o.userData.kindName!==a.kind&&(this.scene.remove(o),o=void 0),o||(o=av(a.kind),o.userData={kind:"prop",id:a.id,kindName:a.kind},this.props.set(a.id,o),this.scene.add(o)),this.placeProp(o,a,a.id===e)}for(const[a,o]of this.props)r.has(a)||(this.scene.remove(o),this.props.delete(a))}placeProp(t,e,i){t.position.set(e.x,0,e.z),t.rotation.y=e.rot*yt;let s=t.getObjectByName("sel");if(i&&!s){const[r,a]=rv[e.kind];s=new Pe(new Xs(r+.24,a+.24),new Ii({color:15245882,transparent:!0,opacity:.4,depthWrite:!1})),s.name="sel",s.rotation.x=-Math.PI/2,s.position.y=.012,s.layers.set(rn),t.add(s)}!i&&s&&t.remove(s)}syncPath(t,e,i){const s=t.keys,r=[];for(const a of _i(s)){if(a.length<2)continue;const o=a[0].t,c=a[a.length-1].t,l=Math.max(24,Math.round((c-o)*40));let h=pe(t,o).pos;for(let u=1;u<=l;u++){const d=pe(t,o+(c-o)*u/l).pos;r.push(h,d),h=d}}this.pathLine.geometry.dispose(),this.pathLine.geometry=new we().setFromPoints(r);for(const a of[...this.keyGroup.children])this.keyGroup.remove(a),a.geometry.dispose();for(const a of s){const o=a.id===i,c=new Sa(Yh(a.lens,e,o?.55:.4),new Gs({color:o?16777215:15245882,depthTest:!1,transparent:!0,opacity:o?1:.85}));c.renderOrder=5,c.layers.set(rn),this.placeLike(c,{pos:new U(...a.pos),target:Us(t,a,a.t),roll:a.roll,lens:a.lens},e),this.keyGroup.add(c)}}syncCurrent(t,e){this.cur.geometry.dispose(),this.cur.geometry=Yh(t.lens,e,.7),this.placeLike(this.cur,t,e),this.targetDot.position.copy(t.target)}placeLike(t,e,i){wa(this.tmpCam,e,i),t.position.copy(this.tmpCam.position),t.quaternion.copy(this.tmpCam.quaternion)}ndc(t,e){const i=this.dirRect;return new Ct((t-i.x)/i.w*2-1,-((e-i.y)/i.h)*2+1)}pick(t,e){this.ray.setFromCamera(this.ndc(t,e),this.dirCam);const i=[...[...this.figs.values()].flatMap(r=>r.dest.visible?[r.dest,r.root]:[r.root]),...this.props.values()],s=this.ray.intersectObjects(i,!0);for(const r of s){let a=r.object;for(;a&&!a.userData.id;)a=a.parent;if(a)return{kind:a.userData.kind,id:a.userData.id}}return null}floorPoint(t,e){this.ray.setFromCamera(this.ndc(t,e),this.dirCam);const i=new U;return this.ray.ray.intersectPlane(new qn(new U(0,1,0),0),i)?i:null}exporter(t,e,i="beauty"){const s=document.createElement("canvas"),r=new an;if(i==="pose"){s.width=t,s.height=e;const h=s.getContext("2d");return{canvas:s,render:(u,d,p)=>{this.syncScene(u,null,d),this.scene.updateMatrixWorld(!0),wa(r,pe(u,d,!0),p),r.updateMatrixWorld(),h.fillStyle="#000",h.fillRect(0,0,t,e),h.lineCap="round";for(const g of this.figs.values())ov(h,g,r,t,e)},dispose:()=>{}}}const a=new Gh({canvas:s,antialias:!0,preserveDrawingBuffer:!0});a.setPixelRatio(1),a.setSize(t,e,!1),a.shadowMap.enabled=i==="beauty",a.shadowMap.type=zs;const o=[];this.scene.traverse(h=>{const u=h;u.isDirectionalLight&&u.castShadow&&o.push({l:u,map:u.shadow.map})});const c=o.map(()=>null),l=new ki({uniforms:{near:{value:.4},far:{value:25}},vertexShader:"varying float vD; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float near; uniform float far; varying float vD; void main(){ float d = clamp((vD - near) / (far - near), 0.0, 1.0); gl_FragColor = vec4(vec3(1.0 - d), 1.0); }"});return{canvas:s,render:(h,u,d)=>{if(this.syncScene(h,null,u),wa(r,pe(h,u,!0),d),i==="depth"){const p=this.scene.background,g=this.scene.fog;this.scene.background=new $t(0),this.scene.fog=null,this.scene.overrideMaterial=l,this.grid.visible=!1,a.render(this.scene,r),this.grid.visible=!0,this.scene.overrideMaterial=null,this.scene.background=p,this.scene.fog=g;return}o.forEach((p,g)=>p.l.shadow.map=c[g]),a.render(this.scene,r),o.forEach((p,g)=>{c[g]=p.l.shadow.map,p.l.shadow.map=p.map})},dispose:()=>{c.forEach(h=>h==null?void 0:h.dispose()),l.dispose(),a.dispose(),a.forceContextLoss()}}}helpersOn(t){t?this.dirCam.layers.enable(rn):this.dirCam.layers.disable(rn)}clearAll(t,e){this.renderer.setViewport(0,0,t,e),this.renderer.setScissor(0,0,t,e),this.renderer.setClearColor(0,0),this.renderer.clear()}draw(t,e,i,s=!1){const r=i-e.y-e.h;this.renderer.setViewport(e.x,r,e.w,e.h),this.renderer.setScissor(e.x,r,e.w,e.h),s?(this.renderer.setClearColor(0,1),this.renderer.clear()):this.renderer.render(this.scene,t)}}const kl=[{id:"dollyIn",gr:"Dolly in",note:"πλησιάζει"},{id:"dollyOut",gr:"Dolly out",note:"απομακρύνεται"},{id:"truckL",gr:"Truck αριστερά",note:"πλάγια"},{id:"truckR",gr:"Truck δεξιά",note:"πλάγια"},{id:"orbit90",gr:"Orbit 90°",note:"τόξο"},{id:"orbit180",gr:"Orbit 180°",note:"μισός κύκλος"},{id:"orbit360",gr:"Orbit 360°",note:"πλήρης κύκλος"},{id:"craneUp",gr:"Crane up",note:"ανεβαίνει"},{id:"craneDown",gr:"Crane down",note:"κατεβαίνει"},{id:"pushTilt",gr:"Push-in με tilt up",note:"χαμηλά και κοντά"},{id:"pullReveal",gr:"Pull-back reveal",note:"αποκάλυψη"},{id:"whip",gr:"Whip pan",note:"απότομο pan"},{id:"vertigo",gr:"Vertigo",note:"dolly zoom"},{id:"tracking",gr:"Tracking",note:"δίπλα σε όποιον περπατάει"},{id:"overhead",gr:"Overhead",note:"κάθετα από πάνω"},{id:"follow",gr:"Follow",note:"από πίσω του καθώς περπατάει"},{id:"lead",gr:"Leading",note:"μπροστά του, πηγαίνει πίσω"},{id:"ots",gr:"Over the shoulder",note:"από τον ώμο προς τον άλλον"},{id:"spiral",gr:"Spiral in",note:"orbit 180 που κλείνει"},{id:"hero",gr:"Hero low angle",note:"χαμηλά, αργό push"},{id:"crash",gr:"Crash zoom",note:"απότομο zoom in"},{id:"zoomIn",gr:"Αργό zoom in",note:"35 σε 85mm"},{id:"zoomOut",gr:"Αργό zoom out",note:"85 σε 35mm"},{id:"panReveal",gr:"Pan αποκάλυψη",note:"αργό pan πάνω του"},{id:"tiltUp",gr:"Tilt up",note:"από τα πόδια στο πρόσωπο"},{id:"dutch",gr:"Dutch push",note:"πλησιάζει και γέρνει"},{id:"topSpin",gr:"Overhead spin",note:"από πάνω με περιστροφή"},{id:"lockWide",gr:"Σταθερό wide",note:"ακίνητη κάμερα"},{id:"lockMed",gr:"Σταθερό medium",note:"ακίνητη κάμερα"},{id:"lockClose",gr:"Σταθερό κοντινό",note:"ακίνητη κάμερα"}];function Mu(n,t,e){const i=n.shot.duration,s=Vi(n.shot.aspect),r=n.shot.lens;if(["tracking","follow","lead"].includes(t)&&!e.path){const f=e.rot*yt,m=Math.min(14,1.25*i);e.path={x:+(e.x+Math.sin(f)*m).toFixed(2),z:+(e.z+Math.cos(f)*m).toFixed(2),t0:0,t1:i},e.pose!=="run"&&(e.pose="walk")}const a=re(e,0),o=e.height*Ln[a.pose==="walk"||a.pose==="run"?"stand":a.pose],c=(e.path?re(e,(e.path.t0+e.path.t1)/2).rot:a.rot)*yt,l=o*.8,h=(f,m=r)=>Math.max(.45,f*o/(2*Math.tan(xi(m,s)*yt/2))),u=(f,m,x)=>[+(a.x+Math.sin(c+f*yt)*m).toFixed(3),+x.toFixed(3),+(a.z+Math.cos(c+f*yt)*m).toFixed(3)],d=[a.x,+l.toFixed(3),a.z],p=e.label;let g=[];const M=f=>{const m=Math.round(f/45),x=h(1.15);for(let w=0;w<=m;w++)g.push({u:w/m,pos:u((f===360?0:-f/2)+f*w/m,x,l+.1),look:p,ease:w===0?"in":w===m-1?"out":"linear"})};switch(t){case"dollyIn":g=[{u:0,pos:u(0,h(1.7),l),look:p,ease:"inout"},{u:1,pos:u(0,h(.5),l),look:p}];break;case"dollyOut":g=[{u:0,pos:u(0,h(.5),l),look:p,ease:"inout"},{u:1,pos:u(0,h(1.7),l),look:p}];break;case"truckL":case"truckR":{const f=h(1.2),m=t==="truckR"?1:-1,x=_=>{const v=Math.cos(c)*_*m,C=-Math.sin(c)*_*m,T=u(0,f,l);return[[+(T[0]+v).toFixed(3),T[1],+(T[2]+C).toFixed(3)],[+(a.x+v).toFixed(3),d[1],+(a.z+C).toFixed(3)]]},[w,E]=x(-2),[P,R]=x(2);g=[{u:0,pos:w,target:E,ease:"inout"},{u:1,pos:P,target:R}];break}case"orbit90":M(90);break;case"orbit180":M(180);break;case"orbit360":M(360);break;case"craneUp":g=[{u:0,pos:u(0,h(1.3),.45),look:p,ease:"inout"},{u:1,pos:u(0,h(1.3)*.9,o+2),look:p}];break;case"craneDown":g=[{u:0,pos:u(0,h(1.3)*.9,o+2),look:p,ease:"inout"},{u:1,pos:u(0,h(1.3),.45),look:p}];break;case"pushTilt":g=[{u:0,pos:u(0,h(1.5),o*.75),target:[a.x,+(o*.55).toFixed(3),a.z],ease:"inout"},{u:1,pos:u(0,Math.max(.8,h(.45)),o*.35),target:[a.x,+(o*.92).toFixed(3),a.z]}];break;case"pullReveal":g=[{u:0,pos:u(0,h(.28),o*.92),target:[a.x,+(o*.92).toFixed(3),a.z],ease:"in"},{u:.5,pos:u(8,h(1.2),o*.95),target:d,ease:"out"},{u:1,pos:u(14,h(3),o+.9),target:d}];break;case"whip":{const f=u(0,h(1.2),l),m=h(1.2),x=[+(f[0]-Math.sin(c-80*yt)*m).toFixed(3),d[1],+(f[2]-Math.cos(c-80*yt)*m).toFixed(3)];g=[{u:0,pos:f,target:x},{u:.45,pos:f,target:x,ease:"inout"},{u:.5,pos:f,target:d},{u:1,pos:f,target:d}];break}case"vertigo":g=[85,62,45,32,24].map((f,m)=>({u:m/4,pos:u(0,h(1.05,f),l),look:p,lens:f,ease:m===0?"in":m===3?"out":"linear"}));break;case"tracking":{const f=e.path,m=h(1.25),x=Math.cos(c)*m,w=-Math.sin(c)*m;g=[{u:f.t0/i,pos:[+(e.x+x).toFixed(3),+l.toFixed(3),+(e.z+w).toFixed(3)],look:p},{u:f.t1/i,pos:[+(f.x+x).toFixed(3),+l.toFixed(3),+(f.z+w).toFixed(3)],look:p}];break}case"follow":case"lead":{const f=e.path,m=h(1.2),x=t==="follow"?-1:1,w=Math.sin(c)*m*x,E=Math.cos(c)*m*x;g=[{u:f.t0/i,pos:[+(e.x+w).toFixed(3),+l.toFixed(3),+(e.z+E).toFixed(3)],look:p},{u:f.t1/i,pos:[+(f.x+w).toFixed(3),+l.toFixed(3),+(f.z+E).toFixed(3)],look:p}];break}case"ots":{const f=n.figures.filter(E=>E!==e).sort((E,P)=>Math.hypot(E.x-a.x,E.z-a.z)-Math.hypot(P.x-a.x,P.z-a.z))[0],m=f?Math.atan2(f.x-a.x,f.z-a.z):c,x=f?[f.x,+(f.height*.85).toFixed(3),f.z]:[+(a.x+Math.sin(c)*3).toFixed(3),+l.toFixed(3),+(a.z+Math.cos(c)*3).toFixed(3)],w=(E,P)=>[+(a.x+Math.sin(m+E*yt)*P).toFixed(3),+(o*.93).toFixed(3),+(a.z+Math.cos(m+E*yt)*P).toFixed(3)];g=[{u:0,pos:w(154,1.7),target:x,lens:50,look:f?f.label:null,ease:"inout"},{u:1,pos:w(150,1.2),target:x,lens:50,look:f?f.label:null}];break}case"spiral":for(let f=0;f<=4;f++)g.push({u:f/4,pos:u(-90+45*f,h(1.7)+(h(.55)-h(1.7))*f/4,l+.05*f),look:p,ease:f===0?"in":f===3?"out":"linear"});break;case"hero":g=[{u:0,pos:u(0,h(1.15),.35),target:[a.x,+(o*.8).toFixed(3),a.z],ease:"inout"},{u:1,pos:u(0,h(.7),.5),target:[a.x,+(o*.9).toFixed(3),a.z]}];break;case"crash":{const f=u(0,h(2.2,24),l);g=[{u:0,pos:f,look:p,lens:24},{u:.46,pos:f,look:p,lens:24,ease:"in"},{u:.5,pos:f,look:p,lens:85},{u:1,pos:f,look:p,lens:85}];break}case"zoomIn":case"zoomOut":{const f=u(0,h(1.6,35),l),[m,x]=t==="zoomIn"?[35,85]:[85,35];g=[{u:0,pos:f,look:p,lens:m,ease:"inout"},{u:1,pos:f,look:p,lens:x}];break}case"panReveal":{const f=u(0,h(1.3),l),m=h(1.3),x=[+(f[0]-Math.sin(c+65*yt)*m).toFixed(3),d[1],+(f[2]-Math.cos(c+65*yt)*m).toFixed(3)];g=[{u:0,pos:f,target:x,ease:"inout"},{u:1,pos:f,target:d}];break}case"tiltUp":{const f=u(0,h(.5),o*.5);g=[{u:0,pos:f,target:[a.x,.12,a.z],ease:"inout"},{u:1,pos:f,target:[a.x,+(o*.93).toFixed(3),a.z]}];break}case"dutch":g=[{u:0,pos:u(0,h(1.4),l),look:p,ease:"inout"},{u:1,pos:u(0,h(.5),l),look:p,roll:18}];break;case"topSpin":g=[0,1,2,3].map(f=>({u:f/3,pos:[a.x,6.5-f*.5,a.z+.02],target:[a.x,0,a.z],roll:f*40,ease:f===0?"in":f===2?"out":"linear"}));break;case"lockWide":case"lockMed":case"lockClose":{const f=t==="lockWide"?2.3:t==="lockMed"?.58:.2,m=t==="lockClose"?o*.93:l,x=[a.x,+m.toFixed(3),a.z],w=u(t==="lockWide"?12:0,h(f),m);g=[{u:0,pos:w,target:x},{u:1,pos:w,target:x}];break}case"overhead":g=[{u:0,pos:[a.x,7,a.z+.02],target:[a.x,0,a.z],ease:"inout"},{u:1,pos:[a.x,4.6,a.z+.02],target:[a.x,0,a.z]}];break}n.keys=g.map(f=>({id:Ce(),t:Math.round(f.u*i*n.shot.fps)/n.shot.fps,pos:f.pos,target:f.target||d,roll:f.roll||0,lens:f.lens||r,ease:f.ease||"linear",look:f.look||null,cut:!!f.cut}))}function Oo(n,t,e,i,s){const r=(a,o,c,l)=>a*l-o*c;for(const a of n.props)if(a.kind==="wall"){const o=a.rot*yt,c=a.x-Math.cos(o)*2.1,l=a.z+Math.sin(o)*2.1,h=a.x+Math.cos(o)*2.1,u=a.z-Math.sin(o)*2.1,d=r(i-t,s-e,h-c,u-l);if(Math.abs(d)<1e-6)continue;const p=r(c-t,l-e,h-c,u-l)/d,g=r(c-t,l-e,i-t,s-e)/d;if(p>0&&p<.97&&g>0&&g<1)return!0}else if(a.kind!=="mic"&&a.kind!=="chair"&&a.kind!=="box"){const o=i-t,c=s-e,l=o*o+c*c||1,h=Math.max(0,Math.min(.85,((a.x-t)*o+(a.z-e)*c)/l)),u=a.kind==="car"?1.6:a.kind==="tree"||a.kind==="column"?.5:.9;if(Math.hypot(t+o*h-a.x,e+c*h-a.z)<u)return!0}return!1}const zl=[{id:"punch",gr:"Wide, medium, κοντινό",note:"3 πλάνα που κλείνουν"},{id:"reverse",gr:"Πλάνο και κόντρα πλάνο",note:"over the shoulder, 4 cuts"},{id:"coverage",gr:"Κάλυψη διαλόγου",note:"master, OTS, κοντινά"},{id:"action",gr:"Action montage",note:"5 γρήγορα πλάνα με κίνηση"},{id:"mv",gr:"Music video cuts",note:"6 πλάνα, γωνίες και μεγέθη"},{id:"reveal",gr:"Λεπτομέρεια σε wide",note:"πολύ κοντινό, medium, γενικό"},{id:"around",gr:"Γύρω γύρω",note:"4 πλευρές, ίδιο μέγεθος"},{id:"angles",gr:"Ύψη κάμερας",note:"χαμηλά, μάτια, ψηλά, overhead"}];function Su(n,t,e){const i=n.shot.duration,s=Vi(n.shot.aspect),r=n.shot.fps,a=re(e,0),o=e.height*Ln[a.pose==="walk"||a.pose==="run"?"stand":a.pose],c=(g,M,f=o)=>Math.max(.45,g*f/(2*Math.tan(xi(M,s)*yt/2))),l=n.figures.filter(g=>g!==e).sort((g,M)=>Math.hypot(g.x-a.x,g.z-a.z)-Math.hypot(M.x-a.x,M.z-a.z))[0],h=[],u=(g,M,f,m,x,w)=>{const E=C=>{const T=re(f,g*i),y=(T.rot+C)*yt,L=c(m.k,m.lens,f.height);return Oo(n,T.x+Math.sin(y)*L,T.z+Math.cos(y)*L,T.x,T.z)},P=m.y<=3.2&&E(m.az)&&!E(-m.az)?-1:1,R=(C,T,y,L)=>{const F=re(f,C),A=f.height*Ln[F.pose],k=(F.rot+T.az*P)*yt,B=T.y>3.2?.05:c(T.k,T.lens,A),z=w||f,Y=re(z,C);return{id:Ce(),t:Math.round(C*r)/r,cut:y,ease:L,roll:T.roll||0,lens:T.lens,pos:[+(F.x+Math.sin(k)*B).toFixed(3),+(T.y>3.2?T.y*A*.55+2:T.y*A).toFixed(3),+(F.z+Math.cos(k)*B).toFixed(3)],target:[Y.x,+(z.height*Ln[Y.pose]*(T.aim??.8)).toFixed(3),Y.z],look:T.aim===void 0&&T.y<=3.2?z.label:null}},_=g*i,v=M*i-1/r;h.push(R(_,m,h.length>0,x?"inout":"linear")),x&&h.push(R(v,{...m,...x},!1,"linear"))},d=(g,M,f,m,x)=>{const w=re(f,g*i),E=re(m,g*i),P=Math.atan2(E.x-w.x,E.z-w.z),R=f.height*Ln[w.pose],_=(T,y)=>[+(w.x+Math.sin(P+T*yt)*y).toFixed(3),+(R*.93).toFixed(3),+(w.z+Math.cos(P+T*yt)*y).toFixed(3)],v=[E.x,+(m.height*Ln[E.pose]*.86).toFixed(3),E.z],C=(T,y,L,F)=>({id:Ce(),t:Math.round(T*r)/r,cut:L,ease:F,roll:0,lens:50,pos:y,target:v,look:null});h.push(C(g*i,_(152*x,1.45),h.length>0,"inout"),C(M*i-1/r,_(150*x,1.25),!1,"linear"))},p=l||e;switch(t){case"punch":u(0,.4,e,{az:8,k:2.3,y:.82,lens:24},{k:1.8}),u(.4,.72,e,{az:-14,k:.62,y:.82,lens:35},{k:.5}),u(.72,1,e,{az:6,k:.21,y:.92,lens:85,aim:.93},{k:.16});break;case"reverse":d(0,.28,e,p===e?e:p,1),l?(d(.28,.52,l,e,-1),d(.52,.76,e,l,1),u(.76,1,l,{az:-12,k:.22,y:.92,lens:85,aim:.93},{k:.19},l)):u(.28,1,e,{az:10,k:.3,y:.9,lens:50,aim:.92});break;case"coverage":if(l){const g=(a.x+l.x)/2,M=(a.z+l.z)/2,f=Math.hypot(l.x-a.x,l.z-a.z),m=Math.atan2(l.x-a.x,l.z-a.z)+Math.PI/2,x=Math.max(c(1.5,35),f*1.25),w=Oo(n,g+Math.sin(m)*x,M+Math.cos(m)*x,g,M)&&!Oo(n,g-Math.sin(m)*x,M-Math.cos(m)*x,g,M)?-1:1,E=R=>[+(g+Math.sin(m)*R*w).toFixed(3),+(o*.75).toFixed(3),+(M+Math.cos(m)*R*w).toFixed(3)],P=[+g.toFixed(3),+(o*.72).toFixed(3),+M.toFixed(3)];h.push({id:Ce(),t:0,cut:!1,ease:"inout",roll:0,lens:35,pos:E(x),target:P,look:null},{id:Ce(),t:Math.round((.26*i-1/r)*r)/r,cut:!1,ease:"linear",roll:0,lens:35,pos:E(x*.88),target:P,look:null})}else u(0,.26,e,{az:20,k:1.9,y:.75,lens:35},{k:1.7});l?(d(.26,.44,e,l,1),d(.44,.62,l,e,-1),u(.62,.81,l,{az:-14,k:.24,y:.92,lens:85,aim:.93})):u(.26,.62,e,{az:-20,k:.6,y:.82,lens:50}),u(l?.81:.62,1,e,{az:14,k:.24,y:.92,lens:85,aim:.93},{k:.2});break;case"action":u(0,.22,e,{az:15,k:1.9,y:.18,lens:18},{k:1.5}),u(.22,.42,e,{az:90,k:.9,y:.75,lens:35},{az:70}),u(.42,.58,e,{az:0,k:.2,y:.92,lens:85,aim:.93}),u(.58,.78,e,{az:0,k:1,y:4,lens:24},{roll:25}),u(.78,1,e,{az:180,k:1.2,y:.9,lens:24},{k:.8});break;case"mv":u(0,.2,e,{az:-30,k:1.6,y:.2,lens:18},{az:0}),u(.2,.34,e,{az:10,k:.2,y:.92,lens:85,aim:.93}),u(.34,.5,e,{az:90,k:.6,y:.82,lens:50},{k:.5}),u(.5,.64,e,{az:0,k:1,y:4,lens:24},{roll:40}),u(.64,.8,e,{az:200,k:.9,y:.95,lens:35},{az:160}),u(.8,1,e,{az:-8,k:.33,y:.86,lens:50,aim:.9,roll:-8},{k:.26,roll:0});break;case"reveal":u(0,.3,e,{az:12,k:.1,y:.93,lens:135,aim:.93}),u(.3,.6,e,{az:-15,k:.6,y:.82,lens:50},{k:.66}),u(.6,1,e,{az:20,k:3.6,y:1.5,lens:24},{k:4.4,y:2});break;case"around":[0,90,180,-90].forEach((g,M)=>u(M/4,(M+1)/4,e,{az:g+10,k:1,y:.82,lens:35},{az:g-10}));break;case"angles":u(0,.25,e,{az:10,k:1.3,y:.15,lens:24}),u(.25,.5,e,{az:-10,k:.9,y:.88,lens:35}),u(.5,.75,e,{az:20,k:1.5,y:2,lens:35}),u(.75,1,e,{az:0,k:1,y:4,lens:24});break}n.keys=h}const fa=n=>[{kind:"wall",x:-2,z:n,rot:0},{kind:"wall",x:2,z:n,rot:0}],Bl=[{id:"table",gr:"Διάλογος στο τραπέζι",note:"δύο καθιστοί, αργό τόξο",scene:{duration:10,handheld:0,figures:[{label:"A",x:-.95,z:0,facing:90,pose:"sit",height:1.8},{label:"B",x:.95,z:0,facing:-90,pose:"sit",height:1.68}],props:[{kind:"table",x:0,z:0,rot:90},...fa(-3.5)],camera:[{t:0,around:[0,0],azimuth:0,distance:4.2,height:1.3,look:[0,1,0],lens:35,ease:"in"},{t:5,around:[0,0],azimuth:-35,distance:3.2,height:1.25,look:[.3,1.05,0],lens:35,ease:"linear"},{t:10,around:"A",azimuth:145,distance:1.5,height:1.42,look:"B",lens:50,ease:"out"}]}},{id:"walktalk",gr:"Walk and talk",note:"δύο περπατάνε, η κάμερα μπροστά τους",scene:{duration:10,handheld:25,figures:[{label:"A",x:-.45,z:-6,facing:0,pose:"walk",height:1.8,path:{x:-.45,z:6,t0:0,t1:10}},{label:"B",x:.45,z:-6.2,facing:0,pose:"walk",height:1.7,path:{x:.45,z:5.8,t0:0,t1:10}}],props:[{kind:"wall",x:-2.4,z:-2,rot:90},{kind:"wall",x:-2.4,z:2.5,rot:90},{kind:"tree",x:2.6,z:-3,rot:0},{kind:"tree",x:2.9,z:3,rot:0}],camera:[{t:0,around:"A",azimuth:-8,size:"medium_wide",height:1.5,look:"A",lens:35,ease:"linear"},{t:10,around:"A",azimuth:-8,size:"medium",height:1.5,look:"A",lens:35,ease:"linear"}]}},{id:"enter",gr:"Είσοδος από πόρτα",note:"μπαίνει και έρχεται προς εμάς",scene:{duration:8,handheld:0,figures:[{label:"A",x:0,z:-5.6,facing:0,pose:"walk",height:1.8,path:{x:0,z:-.5,t0:1,t1:5.5}}],props:[{kind:"door",x:0,z:-5,rot:0},{kind:"wall",x:-2.6,z:-5,rot:0},{kind:"wall",x:2.6,z:-5,rot:0},{kind:"sofa",x:-2.4,z:-1.5,rot:90},{kind:"table",x:2.3,z:-2.4,rot:0}],camera:[{t:0,around:[0,-.5],azimuth:12,distance:5,height:1.4,look:[0,1.3,-5],lens:24,ease:"inout"},{t:5.5,around:[0,-.5],azimuth:12,distance:3.2,height:1.45,look:"A",lens:35,ease:"out"},{t:8,around:"A",azimuth:10,size:"medium_close",height:1.55,look:"A",lens:50,ease:"linear"}]}},{id:"chase",gr:"Καταδίωξη",note:"δύο τρέχουν, tracking στο πλάι",scene:{duration:6,handheld:65,figures:[{label:"A",x:-9,z:0,facing:90,pose:"run",height:1.78,path:{x:9,z:0,t0:0,t1:6}},{label:"B",x:-12.5,z:.6,facing:90,pose:"run",height:1.84,path:{x:6.5,z:.4,t0:0,t1:6}}],props:[{kind:"car",x:-3,z:-3,rot:90},{kind:"box",x:2,z:-1.6,rot:20},{kind:"column",x:6,z:-2.2,rot:0},{kind:"column",x:-7,z:-2.2,rot:0},{kind:"wall",x:0,z:-5,rot:0},{kind:"wall",x:4,z:-5,rot:0},{kind:"wall",x:-4,z:-5,rot:0}],camera:[{t:0,around:"A",azimuth:-70,size:"full",height:1.2,look:"A",lens:24,ease:"linear"},{t:6,around:"A",azimuth:-110,size:"full",height:1.2,look:"A",lens:24,ease:"linear"}]}},{id:"standoff",gr:"Αντιπαράθεση",note:"πρόσωπο με πρόσωπο, από τον ώμο σε προφίλ",scene:{duration:10,handheld:10,figures:[{label:"A",x:-1.6,z:0,facing:90,pose:"stand",height:1.82},{label:"B",x:1.6,z:0,facing:-90,pose:"stand",height:1.78}],props:[{kind:"column",x:-3.5,z:-3,rot:0},{kind:"column",x:3.5,z:-3,rot:0},...fa(-5)],camera:[{t:0,around:"A",azimuth:150,distance:1.4,height:1.65,look:"B",lens:50,ease:"in"},{t:5,around:[0,0],azimuth:-60,distance:3.6,height:1.5,look:[0,1.4,0],lens:50,ease:"out"},{t:10,around:[0,0],azimuth:0,distance:5.5,height:1.2,look:[0,1.3,0],lens:35,ease:"linear"}]}},{id:"singer",gr:"Τραγουδιστής και μπάντα",note:"music video, χαμηλό orbit",scene:{duration:12,handheld:15,figures:[{label:"A",x:0,z:0,facing:0,pose:"stand",height:1.8,hold:"mic"},{label:"B",x:-2.2,z:-2,facing:15,pose:"stand",height:1.78,hold:"guitar"},{label:"C",x:2.2,z:-2,facing:-15,pose:"stand",height:1.75,hold:"guitar"},{label:"D",x:0,z:-3.2,facing:0,pose:"sit",height:1.8}],props:[{kind:"box",x:-3.4,z:-2.6,rot:0},{kind:"box",x:3.4,z:-2.6,rot:0},...fa(-5.5)],camera:[{t:0,around:"A",azimuth:-80,size:"full",height:.6,look:"A",lens:24,ease:"in"},{t:3,around:"A",azimuth:-40,size:"medium_wide",height:.7,look:"A",lens:24,ease:"linear"},{t:6,around:"A",azimuth:0,size:"medium",height:.9,look:"A",lens:24,ease:"linear"},{t:9,around:"A",azimuth:40,size:"medium_wide",height:.7,look:"A",lens:24,ease:"out"},{t:12,around:"A",azimuth:80,size:"full",height:.6,look:"A",lens:24,ease:"linear"}]}},{id:"solo",gr:"Performance σόλο",note:"orbit 360 που ανεβαίνει",scene:{duration:12,handheld:0,figures:[{label:"A",x:0,z:0,facing:0,pose:"stand",height:1.78,hold:"mic"}],props:[{kind:"column",x:-4,z:-4,rot:0},{kind:"column",x:4,z:-4,rot:0},{kind:"column",x:-4,z:4,rot:0},{kind:"column",x:4,z:4,rot:0}],camera:[0,1,2,3,4,5,6,7,8].map(n=>({t:n*1.5,around:"A",azimuth:n*45,size:n<5?"full":"medium_wide",height:.6+n*.3,look:"A",lens:35,ease:n===0?"in":n===7?"out":"linear"}))}},{id:"meet",gr:"Συνάντηση",note:"ο ένας πλησιάζει, crane down σε δίπλανο",scene:{duration:10,handheld:0,figures:[{label:"A",x:-6,z:0,facing:90,pose:"walk",height:1.8,path:{x:-.9,z:0,t0:.5,t1:5.5}},{label:"B",x:.6,z:0,facing:-90,pose:"stand",height:1.7}],props:[{kind:"tree",x:2.5,z:-3,rot:0},{kind:"tree",x:-4,z:-3.5,rot:0},{kind:"car",x:4.5,z:-1,rot:20}],camera:[{t:0,around:[0,0],azimuth:0,distance:9,height:5,look:[-1.5,1,0],lens:24,ease:"inout"},{t:6,around:[0,0],azimuth:0,distance:4.5,height:1.5,look:[-.1,1.3,0],lens:35,ease:"out"},{t:10,around:[0,0],azimuth:0,distance:3.3,height:1.45,look:[-.1,1.35,0],lens:35,ease:"linear"}]}},{id:"car",gr:"Δίπλα στο αυτοκίνητο",note:"κοντινό που ανοίγει και αποκαλύπτει",scene:{duration:8,handheld:0,figures:[{label:"A",x:0,z:1.3,facing:20,pose:"stand",height:1.8}],props:[{kind:"car",x:.2,z:0,rot:90},{kind:"tree",x:-4,z:-3,rot:0},{kind:"wall",x:0,z:-4,rot:0},{kind:"wall",x:4,z:-4,rot:0}],camera:[{t:0,around:"A",azimuth:5,size:"close",height:1.6,look:[0,1.62,1.3],lens:50,ease:"in"},{t:4,around:"A",azimuth:15,size:"medium_wide",height:1.5,look:"A",lens:50,ease:"out"},{t:8,around:"A",azimuth:25,size:"wide",height:1.9,look:"A",lens:35,ease:"linear"}]}},{id:"alone",gr:"Μόνος στον χώρο",note:"καθιστός, overhead που κατεβαίνει",scene:{duration:10,handheld:0,figures:[{label:"A",x:0,z:0,facing:0,pose:"sit",height:1.78}],props:[{kind:"bed",x:2.6,z:-1.8,rot:0},{kind:"chair",x:-2,z:-1.5,rot:40},...fa(-3.5),{kind:"wall",x:4,z:-1.5,rot:90}],camera:[{t:0,around:[0,.05],azimuth:0,distance:.05,height:8,look:[0,0,0],lens:24,ease:"inout"},{t:10,around:[0,.05],azimuth:0,distance:.05,height:3.6,look:[0,0,0],lens:24,ease:"linear"}]}}],Kh=n=>Math.atan2(n.x,n.z);class Zh{constructor(){this.pos=new U,this.quat=new Mn,this.move={x:0,y:0,up:0},this.events=0,this.dev=new Mn,this.yawOff=0,this.alignTo=null,this.first=!0,this.onOri=t=>{var s;if(t.alpha===null||t.beta===null||t.gamma===null)return;this.events++;const e=(((s=screen.orientation)==null?void 0:s.angle)??window.orientation??0)*yt,i=new Mn().setFromEuler(new gi(t.beta*yt,t.alpha*yt,-t.gamma*yt,"YXZ"));if(i.multiply(new Mn(-Math.SQRT1_2,0,0,Math.SQRT1_2)),i.multiply(new Mn().setFromAxisAngle(new U(0,0,1),-e)),this.first?this.dev.copy(i):this.dev.slerp(i,.4),this.first=!1,this.alignTo!==null){const r=new U(0,0,-1).applyQuaternion(this.dev);Math.hypot(r.x,r.z)>.2&&(this.yawOff=this.alignTo-Kh(r),this.alignTo=null)}this.quat.setFromAxisAngle(new U(0,1,0),this.yawOff).multiply(this.dev)}}static supported(){return"DeviceOrientationEvent"in window&&(navigator.maxTouchPoints>0||"ontouchstart"in window)}async start(t){const e=window.DeviceOrientationEvent;if(!e)return!1;if(typeof e.requestPermission=="function")try{if(await e.requestPermission()!=="granted")return!1}catch{return!1}return this.pos.copy(t.pos),this.first=!0,this.events=0,this.recenter(t),this.quat.setFromRotationMatrix(new ae().lookAt(t.pos,t.target,new U(0,1,0))),window.addEventListener("deviceorientation",this.onOri),!0}recenter(t){this.alignTo=Kh(t.target.clone().sub(t.pos))}stop(){window.removeEventListener("deviceorientation",this.onOri),this.move={x:0,y:0,up:0}}update(t){const e=new U(0,0,-1).applyQuaternion(this.quat).setY(0);e.lengthSq()<1e-4&&e.set(0,0,-1).applyAxisAngle(new U(0,1,0),this.yawOff),e.normalize();const i=new U().crossVectors(e,new U(0,1,0)),s=1.6;this.pos.addScaledVector(e,this.move.y*s*t).addScaledVector(i,this.move.x*s*t),this.pos.y=Kt(this.pos.y+this.move.up*1*t,.1,12),this.pos.x=Kt(this.pos.x,-19,19),this.pos.z=Kt(this.pos.z,-19,19)}state(t){const e=new U(0,0,-1).applyQuaternion(this.quat),i=new U(0,1,0).applyQuaternion(this.quat),s=new U().crossVectors(e,new U(0,1,0));let r=0;if(s.lengthSq()>1e-4){s.normalize();const a=new U().crossVectors(s,e);r=Math.atan2(i.dot(s),i.dot(a))/yt}return{pos:this.pos.clone(),target:this.pos.clone().addScaledVector(e,3),roll:r,lens:t}}}function cv(n,t){if(n.length<2)return[];const e=n[n.length-1].t,i=c=>{let l=0;for(;l<n.length-2&&n[l+1].t<c;)l++;const h=n[l],u=n[l+1],d=Kt((c-h.t)/Math.max(1e-4,u.t-h.t),0,1);return{pos:h.s.pos.clone().lerp(u.s.pos,d),target:h.s.target.clone().lerp(u.s.target,d),roll:h.s.roll+(u.s.roll-h.s.roll)*d,lens:h.s.lens}};let s=[];for(let c=0;c<e-.2;c+=.5)s.push({t:c,s:i(c)});s.push({t:e,s:i(e)});const r=c=>c.target.clone().sub(c.pos).normalize();let a=!0;for(;a&&s.length>2;){a=!1;for(let c=1;c<s.length-1;c++){const l=s[c-1],h=s[c+1],u=(s[c].t-l.t)/(h.t-l.t),d=l.s.pos.clone().lerp(h.s.pos,u),p=r(l.s).lerp(r(h.s),u).normalize(),g=l.s.roll+(h.s.roll-l.s.roll)*u;if(h.t-l.t<=3&&d.distanceTo(s[c].s.pos)<.04&&p.angleTo(r(s[c].s))<1.5*yt&&Math.abs(g-s[c].s.roll)<1.5){s.splice(c,1),a=!0;break}}}s.length>40&&(s=s.filter((c,l)=>l%Math.ceil(s.length/40)===0||l===s.length-1));const o=c=>c.toArray().map(l=>+l.toFixed(3));return s.map(c=>({id:Ce(),t:Math.round(c.t*t)/t,pos:o(c.s.pos),target:o(c.s.target),roll:Math.abs(c.s.roll)<1.5?0:Math.round(c.s.roll),lens:c.s.lens,ease:"linear",look:null,cut:!1}))}function us(n){const t=_i(n.keys);return t.length<2?[{t0:0,t1:n.shot.duration}]:t.map((e,i)=>({t0:i?e[0].t:0,t1:t[i+1]?t[i+1][0].t:n.shot.duration}))}function Va(n,t){const{t0:e,t1:i}=us(n)[t],s=Math.max(.5,i-e),r=(_i(n.keys)[t]||[]).map(o=>({...o,t:Math.max(0,o.t-e),cut:!1}));return{v:1,figures:n.figures.map(o=>{if(!o.path)return{...o};const c=re(o,e),l=re(o,i);return o.path.t1>e+.05&&o.path.t0<i-.05?{...o,x:c.x,z:c.z,path:{x:l.x,z:l.z,t0:Math.max(0,o.path.t0-e),t1:Math.min(s,o.path.t1-e)}}:{...o,x:c.x,z:c.z,rot:c.rot,pose:c.pose,path:null}}),props:n.props,keys:r,shot:{...n.shot,duration:s}}}const Ut=n=>new Uint8Array([n>>>24&255,n>>>16&255,n>>>8&255,n&255]),gn=n=>new Uint8Array([n>>>8&255,n&255]),Ti=n=>new Uint8Array(n),oi=n=>Uint8Array.from(n,t=>t.charCodeAt(0));function Hl(n){const t=new Uint8Array(n.reduce((i,s)=>i+s.length,0));let e=0;for(const i of n)t.set(i,e),e+=i.length;return t}const Xn=(n,...t)=>{const e=Hl(t);return Hl([Ut(e.length+8),oi(n),e])},_n=(n,t,...e)=>Xn(n,Ut(t),...e),Jh=Hl([Ut(65536),Ut(0),Ut(0),Ut(0),Ut(65536),Ut(0),Ut(0),Ut(0),Ut(1073741824)]);function hv(n,t){const i=t.fps*100,s=n.length,r=s*100,a=Xn("ftyp",oi("isom"),Ut(512),oi("isom"),oi("iso2"),oi("avc1"),oi("mp41")),o=d=>{const p=Xn("avc1",Ti(6),gn(1),Ti(16),gn(t.width),gn(t.height),Ut(4718592),Ut(4718592),Ut(0),gn(1),Ti(32),gn(24),gn(65535),Xn("avcC",t.avcC)),g=n.map((E,P)=>E.key?P+1:0).filter(Boolean),M=Xn("stbl",_n("stsd",0,Ut(1),p),_n("stts",0,Ut(1),Ut(s),Ut(100)),_n("stss",0,Ut(g.length),...g.map(Ut)),_n("stsc",0,Ut(1),Ut(1),Ut(s),Ut(1)),_n("stsz",0,Ut(0),Ut(s),...n.map(E=>Ut(E.data.length))),_n("stco",0,Ut(1),Ut(d))),f=Xn("minf",_n("vmhd",1,Ti(8)),Xn("dinf",_n("dref",0,Ut(1),_n("url ",1))),M),m=Xn("mdia",_n("mdhd",0,Ut(0),Ut(0),Ut(i),Ut(r),gn(21956),gn(0)),_n("hdlr",0,Ut(0),oi("vide"),Ti(12),oi("VideoHandler\0")),f),x=_n("tkhd",3,Ut(0),Ut(0),Ut(1),Ut(0),Ut(r),Ti(8),gn(0),gn(0),gn(0),gn(0),Jh,Ut(t.width<<16),Ut(t.height<<16)),w=_n("mvhd",0,Ut(0),Ut(0),Ut(i),Ut(r),Ut(65536),gn(256),Ti(10),Jh,Ti(24),Ut(2));return Xn("moov",w,Xn("trak",x,m))},c=o(0).length,l=o(a.length+c+8),h=n.reduce((d,p)=>d+p.data.length,0),u=[a,l,Ut(h+8),oi("mdat")];for(const d of n)u.push(d.data);return new Blob(u,{type:"video/mp4"})}function Nr(n){switch(n.shot.aspect){case"9:16":return{w:1080,h:1920};case"2.39:1":return{w:1920,h:804};case"1:1":return{w:1080,h:1080};default:return{w:1920,h:1080}}}const Ks=n=>Math.round(n.shot.duration*n.shot.fps),dv=["avc1.640028","avc1.4d0028","avc1.42e028","avc1.640032","avc1.42001f"];async function yu(n){if(!("VideoEncoder"in window)||!("VideoFrame"in window))return null;const{w:t,h:e}=Nr(n);for(const i of dv)try{if((await VideoEncoder.isConfigSupported({codec:i,width:t,height:e,bitrate:1e7,framerate:n.shot.fps,avc:{format:"avc"}})).supported)return i}catch{}return null}async function uv(n,t,e,i,s="beauty"){const r=await yu(t);if(!r)throw new Error("nosupport");const{w:a,h:o}=Nr(t),c=t.shot.fps,l=Ks(t),h=n.exporter(a,o,s),u=[];let d=null,p=null,g=-1;const M=new VideoEncoder({output:(x,w)=>{var R;const E=(R=w==null?void 0:w.decoderConfig)==null?void 0:R.description;E&&!d&&(d=new Uint8Array(E instanceof ArrayBuffer?E:E.buffer.slice(0))),x.timestamp<g&&(p=new Error("order")),g=x.timestamp;const P=new Uint8Array(x.byteLength);x.copyTo(P),u.push({data:P,key:x.type==="key"})},error:x=>p=x});M.configure({codec:r,width:a,height:o,bitrate:a*o>15e5?12e6:8e6,framerate:c,avc:{format:"avc"},latencyMode:"quality"});const f=new Set(_i(t.keys).slice(1).map(x=>Math.round(x[0].t*c))),m=Vi(t.shot.aspect);try{for(let x=0;x<l;x++){if(i.now)throw new Error("stopped");if(p)throw p;h.render(t,x/c,m);const w=new VideoFrame(h.canvas,{timestamp:Math.round(x*1e6/c),duration:Math.round(1e6/c)});for(M.encode(w,{keyFrame:x%(c*2)===0||f.has(x)}),w.close(),e(x+1,l),(M.encodeQueueSize>3||x%4===0)&&await new Promise(E=>setTimeout(E,0));M.encodeQueueSize>6;)await new Promise(E=>setTimeout(E,8))}if(await M.flush(),p)throw p;if(!d||u.length!==l)throw new Error("encode");return hv(u,{width:a,height:o,fps:c,avcC:d})}finally{M.state!=="closed"&&M.close(),h.dispose()}}async function bu(n,t,e,i="beauty"){const{w:s,h:r}=Nr(t),a=n.exporter(s,r,i),o=[];try{for(const c of e)a.render(t,c,Vi(t.shot.aspect)),o.push(await new Promise((l,h)=>a.canvas.toBlob(u=>u?l(u):h(new Error("png")),"image/png")))}finally{a.dispose()}return o}async function fv(n,t,e,i="beauty"){const s=us(t),r=(Ks(t)-1)/t.shot.fps,a=[];s.length>1?s.forEach((m,x)=>{a.push({t:m.t0,label:e?`${x+1} start`:`${x+1}`}),e&&a.push({t:Math.min(r,m.t1-1/t.shot.fps),label:`${x+1} end`})}):e?a.push({t:0,label:"start"},{t:r,label:"end"}):a.push({t:0,label:"1"},{t:r/2,label:"2"},{t:r,label:"3"});const o=await bu(n,t,a.map(m=>m.t),i),{w:c,h:l}=Nr(t),h=e?2:a.length<=3?a.length:a.length===4?2:3,u=Math.ceil(a.length/h),d=Math.round(c>=l?960:540),p=Math.round(d*l/c),g=16,M=document.createElement("canvas");M.width=h*d+(h+1)*g,M.height=u*p+(u+1)*g;const f=M.getContext("2d");f.fillStyle="#ffffff",f.fillRect(0,0,M.width,M.height);for(let m=0;m<a.length;m++){const x=g+m%h*(d+g),w=g+Math.floor(m/h)*(p+g),E=await createImageBitmap(o[m]);f.drawImage(E,x,w,d,p);const P=a[m].label;f.font="600 30px system-ui, sans-serif";const R=f.measureText(P).width;f.fillStyle="rgba(0,0,0,0.78)",f.fillRect(x,w,R+28,46),f.fillStyle="#fff",f.textBaseline="middle",f.fillText(P,x+14,w+24)}return new Promise((m,x)=>M.toBlob(w=>w?m(w):x(new Error("png")),"image/png"))}function Eu(n){const t=[],e=us(n),i=e.length>1,s=a=>i?`Πλάνο ${a+1}: `:"";n.shot.duration>15&&t.push(`Διάρκεια ${me(n.shot.duration,0)} s. Τα περισσότερα μοντέλα βγάζουν έως 10 με 15 s ανά generation: σκέψου να το σπάσεις σε πλάνα.`);const r=[];e.forEach((a,o)=>{const c=a.t1-a.t0;i&&c<1.5&&t.push(`${s(o)}κρατάει ${me(c,1)} s. Κάτω από 1,5 s το μοντέλο δεν προλαβαίνει να το στήσει.`);const l=Math.max(8,Math.round(c*12)),h=a.t1-(o<e.length-1?.01:0);let u=0,d=0,p=0,g=0,M="",f=pe(n,a.t0);for(let R=1;R<=l;R++){const _=a.t0+(h-a.t0)*R/l,v=pe(n,_),C=(h-a.t0)/l,T=v.pos.distanceTo(f.pos),y=v.target.clone().sub(v.pos).angleTo(f.target.clone().sub(f.pos))/yt;u+=T,d+=y,p=Math.max(p,T/C),g=Math.max(g,y/C);for(const L of n.figures){const F=re(L,_);Math.hypot(v.pos.x-F.x,v.pos.z-F.z)<.28&&v.pos.y<L.height*Ln[F.pose]&&(M=`τη φιγούρα ${L.label}`)}for(const L of n.props)if(L.kind==="wall"&&v.pos.y<2.6){const F=L.rot*yt,A=L.x-Math.cos(F)*2,k=L.z+Math.sin(F)*2,B=L.x+Math.cos(F)*2,z=L.z-Math.sin(F)*2,Y=(G,X,nt,St)=>G*St-X*nt,I=Y(v.pos.x-f.pos.x,v.pos.z-f.pos.z,B-A,z-k);if(Math.abs(I)>1e-6){const G=Y(A-f.pos.x,k-f.pos.z,B-A,z-k)/I,X=Y(A-f.pos.x,k-f.pos.z,v.pos.x-f.pos.x,v.pos.z-f.pos.z)/I;G>=0&&G<=1&&X>=0&&X<=1&&(M="έναν τοίχο")}}else if(["box","bar","car","column","bed","sofa"].includes(L.kind)){const F=L.kind==="car"?.9:L.kind==="column"?.28:.3,A=L.kind==="column"?3.2:L.kind==="car"?1.5:L.kind==="bar"?1.05:.6;Math.hypot(v.pos.x-L.x,v.pos.z-L.z)<F&&v.pos.y<A&&(M="ένα αντικείμενο")}f=v}M&&t.push(`${s(o)}η κάμερα περνάει μέσα από ${M}.`);const m=g>110&&c<1;p>3.5&&t.push(`${s(o)}η κάμερα τρέχει ως ${me(p,1)} m/s. Πάνω από 3,5 m/s συνήθως βγαίνει θολό ή το αγνοεί.`),g>90&&!m&&t.push(`${s(o)}η κάμερα γυρνάει ως ${Math.round(g)}° το δευτερόλεπτο. Αν δεν είναι whip pan, δώσ' του περισσότερο χρόνο.`);const x=u>.6||d>25,w=n.figures.filter(R=>R.path&&R.path.t1>a.t0+.2&&R.path.t0<a.t1-.2).map(R=>R.label);if(x&&w.length){const R=n.figures.find(y=>y.label===w[0]),_=re(R,a.t0),v=re(R,h),C=new U(v.x-_.x,0,v.z-_.z);pe(n,h).pos.sub(pe(n,a.t0).pos).setY(0).clone().sub(C).length()>.4*C.length()+.4&&t.push(`${s(o)}κινείται και η κάμερα και ${w.length>1?"οι":"το"} ${w.join(", ")}, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.`)}const E=pe(n,a.t0),P=pe(n,h);r.push([E,P].map(R=>({dir:R.target.clone().sub(R.pos).setY(0).normalize(),dist:R.pos.distanceTo(R.target)/R.lens})))});for(let a=1;a<r.length;a++){const o=r[a-1][1],c=r[a][0],l=o.dir.angleTo(c.dir)/yt,h=Math.abs(Math.log(o.dist/c.dist));l<25&&h<.35&&t.push(`Cut ${a} προς ${a+1}: σχεδόν ίδια γωνία και ίδιο μέγεθος. Θα φανεί σαν πήδημα· άλλαξε γωνία πάνω από 30° ή μέγεθος.`)}return t}let pv=null;const wu=()=>pv||(pv=new(window.AudioContext||window.webkitAudioContext));async function mv(n){const t=await wu().decodeAudioData(await n.arrayBuffer()),e=t.sampleRate,i=t.getChannelData(0),s=t.numberOfChannels>1?t.getChannelData(1):i,r=.01,a=Math.round(e*r),o=Math.floor(i.length/a),c=new Float32Array(o);for(let d=0;d<o;d++){let p=0;for(let g=d*a,M=g+a;g<M;g++){const f=(i[g]+s[g])*.5;p+=f*f}c[d]=Math.sqrt(p/a)}const{beats:l,bpm:h}=gv(c,r);let u=0;for(const d of c)u=Math.max(u,d);if(u>0)for(let d=0;d<o;d++)c[d]/=u;return{name:n.name.replace(/\.[^.]+$/,""),buffer:t,peaks:c,step:r,beats:l,bpm:h}}function gv(n,t){const e=n.length,i=new Float32Array(e);for(let d=1;d<e;d++)i[d]=Math.max(0,n[d]-n[d-1]);const s=Math.round(60/180/t),r=Math.round(60/70/t),a=Math.min(e,Math.round(90/t));let o=s,c=-1;for(let d=s;d<=r;d++){let p=0;for(let g=d;g<a;g++)p+=i[g]*i[g-d];p>c&&(c=p,o=d)}let l=0,h=-1;for(let d=0;d<o;d++){let p=0;for(let g=d;g<e;g+=o)p+=i[g]+(i[g+1]||0)+(i[g-1]||0);p>h&&(h=p,l=d)}const u=[];for(let d=l;d<e;d+=o)u.push(d*t);return{beats:u,bpm:Math.round(60/(o*t))}}class _v{constructor(){this.src=null,this.startedAt=0,this.from=0}sync(t,e,i){if(!t||!e)return this.stop();const s=wu(),r=this.src?this.from+(s.currentTime-this.startedAt):-1;this.src&&Math.abs(r-i)<.25||(this.stop(),!(i>=t.buffer.duration)&&(s.state==="suspended"&&s.resume(),this.src=s.createBufferSource(),this.src.buffer=t.buffer,this.src.connect(s.destination),this.src.start(0,Math.max(0,i)),this.startedAt=s.currentTime,this.from=i))}stop(){var t;try{(t=this.src)==null||t.stop()}catch{}this.src=null}}const te=n=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,rt={undo:te('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),redo:te('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),play:te('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),pause:te('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),loop:te('<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>'),person:te('<circle cx="12" cy="5" r="2.5"/><path d="M12 8v7M8 11h8M12 15l-3 6M12 15l3 6"/>'),cube:te('<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>'),key:te('<path d="M12 3 21 12 12 21 3 12z"/>'),lens:te('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'),frame:te('<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><rect x="8" y="9" width="8" height="6" rx="1"/>'),text:te('<path d="M4 6h16M4 12h16M4 18h10"/>'),sliders:te('<path d="M4 6h10M18 6h2M4 18h4M12 18h8"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="18" r="2"/><path d="M4 12h2M10 12h10"/><circle cx="8" cy="12" r="2"/>'),close:te('<path d="M6 6l12 12M18 6 6 18"/>'),trash:te('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),eye:te('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),refresh:te('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),target:te('<circle cx="12" cy="12" r="8"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),rotL:te('<path d="M4 4v6h6"/><path d="M4.5 10A8 8 0 1 1 6 17"/>'),rotR:te('<path d="M20 4v6h-6"/><path d="M19.5 10A8 8 0 1 0 18 17"/>'),wand:te('<path d="M4 20 15 9M14 4v3M12.5 5.5h3M19 9v3M17.5 10.5h3M8 3v2M7 4h2"/><path d="m15 9 1.5-1.5"/>'),help:te('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>'),walk:te('<circle cx="13" cy="4.5" r="2"/><path d="M13 8l-3 4 3 3v6M10 12l-3 1M13 10l3 2 2-1M10 16l-3 5"/>'),spark:te('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'),check:te('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),down:te('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),film:te('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4"/>'),image:te('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 18 5-5 3 3 3-3 3 3"/>'),folder:te('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),up:te('<path d="M6 14l6-6 6 6"/>'),dn:te('<path d="M6 10l6 6 6-6"/>'),phone:te('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/><path d="M3 9c-1 2-1 4 0 6M21 9c1 2 1 4 0 6"/>'),music:te('<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'),grid:te('<rect x="3" y="4" width="8" height="7" rx="1"/><rect x="13" y="4" width="8" height="7" rx="1"/><rect x="3" y="13" width="8" height="7" rx="1"/><rect x="13" y="13" width="8" height="7" rx="1"/>'),copy:te('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>')},Qh=[{id:"orbit180",kind:"move",gr:"Γύρω του",ico:"orbit"},{id:"dollyIn",kind:"move",gr:"Πλησιάζει",ico:"in"},{id:"dollyOut",kind:"move",gr:"Φεύγει πίσω",ico:"out"},{id:"follow",kind:"move",gr:"Ακολουθεί",ico:"follow"},{id:"tracking",kind:"move",gr:"Δίπλα του",ico:"side"},{id:"lockMed",kind:"move",gr:"Ακίνητη",ico:"still"},{id:"punch",kind:"cuts",gr:"Τρία πλάνα",ico:"cuts"},{id:"coverage",kind:"cuts",gr:"Διάλογος",ico:"cuts"},{id:"craneUp",kind:"move",gr:"Ανεβαίνει",ico:"up"},{id:"overhead",kind:"move",gr:"Από πάνω",ico:"top"},{id:"orbit360",kind:"move",gr:"Πλήρης κύκλος",ico:"circle"},{id:"pullReveal",kind:"move",gr:"Αποκάλυψη",ico:"out"},{id:"hero",kind:"move",gr:"Από χαμηλά",ico:"low"},{id:"ots",kind:"move",gr:"Στον ώμο",ico:"ots"},{id:"vertigo",kind:"move",gr:"Vertigo",ico:"in"},{id:"mv",kind:"cuts",gr:"Music video",ico:"cuts"},{id:"action",kind:"cuts",gr:"Δράση",ico:"cuts"}],An=n=>`<svg width="44" height="28" viewBox="0 0 44 28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`,kn=(n,t)=>`<circle cx="${n}" cy="${t}" r="4" fill="currentColor" stroke="none"/>`,xv={orbit:An(`${kn(22,10)}<path d="M6 10a16 13 0 0 0 32 0"/><path d="m38 10-5 2m5-2 1 5"/>`),circle:An(`${kn(22,14)}<ellipse cx="22" cy="14" rx="16" ry="10"/>`),in:An(`${kn(35,14)}<path d="M5 14h20m-6-6 6 6-6 6"/>`),out:An(`${kn(9,14)}<path d="M39 14H19m6-6-6 6 6 6" transform="rotate(180 29 14)"/>`),follow:An(`${kn(30,14)}<path d="M4 14h14m-5-5 5 5-5 5"/><path d="M36 14h4"/>`),side:An(`${kn(14,8)}<path d="M20 8h14m-5-4 5 4-5 4"/><path d="M8 21h20m-5-4 5 4-5 4"/>`),still:An(`${kn(32,14)}<rect x="6" y="8" width="13" height="12" rx="2.5"/><path d="m19 12 5-3v10l-5-3"/>`),cuts:An('<rect x="4" y="6" width="10" height="16" rx="2"/><rect x="17" y="6" width="10" height="16" rx="2"/><rect x="30" y="6" width="10" height="16" rx="2"/>'),up:An(`${kn(32,20)}<path d="M12 24V6m-6 6 6-6 6 6"/>`),top:An(`${kn(22,22)}<path d="M22 3v11m-5-5 5 5 5-5"/>`),low:An(`${kn(30,8)}<path d="M6 23l14-9m-2 7 2-7-7-1"/>`),ots:An(`<circle cx="12" cy="17" r="7" fill="currentColor" stroke="none" opacity=".45"/>${kn(33,11)}<path d="M20 15l7-2"/>`)},ko={box:[.6,.6],table:[1.4,.8],chair:[.45,.45],door:[1.14,.3],wall:[4,.15],sofa:[1.9,.85],bed:[1.6,2.05],bar:[2.4,.6],car:[1.8,4.3],mic:[.3,.3],tree:[1.2,1.2],column:[.6,.6]},Tu=n=>n.keys.map(t=>`${t.t.toFixed(2)}:${t.pos.map(e=>e.toFixed(2)).join(",")}`).join("|");function ji(n){const t=n.shot.recipe;if(!t)return;const e=n.figures.find(a=>a.label===t.fig)||n.figures[0];if(!e)return;t.fig=e.label,t.kind==="cuts"?Su(n,t.id,e):Mu(n,t.id,e);const i=Math.cos(t.turn*yt),s=Math.sin(t.turn*yt),r=t.id==="overhead";for(const a of n.keys){const o=re(e,a.t),c=(u,d,p)=>{const g=(u-o.x)*p,M=(d-o.z)*p;return[+(o.x+g*i+M*s).toFixed(3),+(o.z-g*s+M*i).toFixed(3)]},[l,h]=c(a.pos[0],a.pos[2],r?1:t.dist);if(a.pos=[l,+Kt(a.pos[1]*(r?t.dist:1)+t.high,.15,14).toFixed(3),h],!a.look){const[u,d]=c(a.target[0],a.target[2],1);a.target=[u,a.target[1],d]}}t.sig=Tu(n)}const Qi=n=>!!n.shot.recipe&&n.shot.recipe.sig===Tu(n);function vv(n){const t=_=>document.getElementById(_),e=t("plan"),i=t("scard"),s=t("steps");t("sUndo").innerHTML=rt.undo,t("sMenu").innerHTML=rt.sliders;let r={s:40,ox:0,oz:0,w:1,h:1},a=!1;const o=_=>r.w/2+(_-r.ox)*r.s,c=_=>r.h/2+(_-r.oz)*r.s;function l(_){const v=e.clientWidth,C=e.clientHeight,T=[],y=[],L=(Y,I,G=.8)=>{T.push(Y-G,Y+G),y.push(I-G,I+G)};for(const Y of _.figures)L(Y.x,Y.z),Y.path&&L(Y.path.x,Y.path.z);for(const Y of _.props)L(Y.x,Y.z,Math.max(...ko[Y.kind])/2);for(let Y=0;Y<=16;Y++){const I=pe(_,_.shot.duration*Y/16);L(I.pos.x,I.pos.z,.7)}T.length||L(0,0,3);const F=Math.min(...T),A=Math.max(...T),k=Math.min(...y),B=Math.max(...y);r={s:Kt(Math.min((v-24)/(A-F),(C-24)/(B-k)),9,62),ox:(F+A)/2,oz:(k+B)/2,w:v,h:C}}function h(){var A,k,B;const _=n.P(),v=e.clientWidth,C=e.clientHeight;if(!v||!C)return;const T=Math.min(2,devicePixelRatio);(e.width!==Math.round(v*T)||e.height!==Math.round(C*T))&&(e.width=Math.round(v*T),e.height=Math.round(C*T)),a||l(_);const y=e.getContext("2d");y.setTransform(T,0,0,T,0,0),y.clearRect(0,0,v,C),y.strokeStyle="rgba(255,255,255,0.055)",y.lineWidth=1,y.beginPath();for(let z=Math.floor(r.ox-v/r.s);z<=r.ox+v/r.s;z++)y.moveTo(o(z),0),y.lineTo(o(z),C);for(let z=Math.floor(r.oz-C/r.s);z<=r.oz+C/r.s;z++)y.moveTo(0,c(z)),y.lineTo(v,c(z));y.stroke(),y.font="600 10px system-ui, sans-serif",y.textAlign="center",y.textBaseline="middle";for(const z of _.props){const[Y,I]=ko[z.kind];y.save(),y.translate(o(z.x),c(z.z)),y.rotate(-z.rot*yt);const G=((A=n.ui.sel)==null?void 0:A.id)===z.id;y.fillStyle=G?"#8a8d92":"#4d5054";const X=Math.max(8,Y*r.s),nt=Math.max(5,I*r.s);y.beginPath(),y.roundRect(-X/2,-nt/2,X,nt,3),y.fill(),y.restore(),z.kind!=="wall"&&r.s>22&&(y.fillStyle="#c9c7c0",y.fillText(Ul(((k=Ga.find(St=>St.id===z.kind))==null?void 0:k.gr)||""),o(z.x),c(z.z)))}const L=n.ui.step!==1;y.lineWidth=3,y.strokeStyle=L?"#e8a23a":"rgba(232,162,58,0.3)",y.fillStyle=y.strokeStyle;for(const z of us(_)){const Y=z.t1-(z.t1<_.shot.duration?.02:0);let I=pe(_,z.t0).pos,G=0;y.beginPath(),y.moveTo(o(I.x),c(I.z));for(let X=1;X<=24;X++){const nt=pe(_,z.t0+(Y-z.t0)*X/24).pos;G+=Math.hypot(nt.x-I.x,nt.z-I.z),y.lineTo(o(nt.x),c(nt.z)),I=nt}if(y.stroke(),G>.4){const X=pe(_,Y-(Y-z.t0)/24).pos,nt=Math.atan2(c(I.z)-c(X.z),o(I.x)-o(X.x));y.save(),y.translate(o(I.x),c(I.z)),y.rotate(nt),y.beginPath(),y.moveTo(7,0),y.lineTo(-6,-6),y.lineTo(-6,6),y.fill(),y.restore()}}const F=pe(_,n.ui.time);y.save(),y.translate(o(F.pos.x),c(F.pos.z)),y.rotate(Math.atan2(F.target.z-F.pos.z,F.target.x-F.pos.x)),y.globalAlpha=L?1:.4,y.fillStyle="#fff",y.beginPath(),y.roundRect(-13,-9,19,18,4),y.fill(),y.beginPath(),y.moveTo(6,-4),y.lineTo(15,-9),y.lineTo(15,9),y.lineTo(6,4),y.fill(),y.restore();for(const z of _.figures){const Y=re(z,n.ui.time),I=Ha[z.label];z.path&&(y.strokeStyle=I,y.lineWidth=3,y.setLineDash([6,6]),y.beginPath(),y.moveTo(o(z.x),c(z.z)),y.lineTo(o(z.path.x),c(z.path.z)),y.stroke(),y.setLineDash([]),y.fillStyle=I,y.beginPath(),y.arc(o(z.path.x),c(z.path.z),9,0,Math.PI*2),y.fill(),y.fillStyle="#111",y.beginPath(),y.arc(o(z.path.x),c(z.path.z),3.5,0,Math.PI*2),y.fill());const G=19;y.save(),y.translate(o(Y.x),c(Y.z)),y.rotate(-Y.rot*yt),y.fillStyle=I,y.beginPath(),y.moveTo(-8,G-4),y.lineTo(0,G+9),y.lineTo(8,G-4),y.fill(),y.restore(),y.fillStyle=I,y.beginPath(),y.arc(o(Y.x),c(Y.z),G,0,Math.PI*2),y.fill(),((B=n.ui.sel)==null?void 0:B.id)===z.id&&(y.strokeStyle="#fff",y.lineWidth=3,y.stroke()),y.fillStyle="#111",y.font="700 16px system-ui, sans-serif",y.fillText(z.label,o(Y.x),c(Y.z)+1),y.font="600 10px system-ui, sans-serif"}}let u=null;const d=_=>{const v=e.getBoundingClientRect();return{x:r.ox+(_.clientX-v.left-r.w/2)/r.s,z:r.oz+(_.clientY-v.top-r.h/2)/r.s,px:_.clientX-v.left,py:_.clientY-v.top}},p=_=>n.live(v=>{const C=Qi(v);_(v),C&&ji(v)});e.addEventListener("pointerdown",_=>{const v=n.P(),C=d(_),T=(L,F,A)=>Math.hypot(o(L)-C.px,c(F)-C.py)<A;let y=null;if(n.ui.step===2&&Qi(v)){const L=pe(v,0).pos,F=v.figures.find(A=>A.label===v.shot.recipe.fig);if(F&&T(L.x,L.z,30)){const A=v.shot.recipe;y={kind:"cam",id:F.id,wx:C.x,wz:C.z,ox:F.x,oz:F.z,moved:!1,r0:{turn:A.turn,dist:A.dist,ang:Math.atan2(C.x-F.x,C.z-F.z),len:Math.hypot(C.x-F.x,C.z-F.z)||1}}}}if(!y&&n.ui.step===1){for(const L of v.figures)L.path&&T(L.path.x,L.path.z,24)&&(y={kind:"dest",id:L.id,wx:C.x,wz:C.z,ox:L.path.x,oz:L.path.z,moved:!1});if(!y)for(const L of v.figures){const F=re(L,n.ui.time);T(F.x,F.z,28)&&(y={kind:"figure",id:L.id,wx:C.x,wz:C.z,ox:L.x,oz:L.z,moved:!1})}if(!y)for(const L of v.props)T(L.x,L.z,Math.max(22,Math.max(...ko[L.kind])*r.s/2))&&(y={kind:"prop",id:L.id,wx:C.x,wz:C.z,ox:L.x,oz:L.z,moved:!1})}u=y,y?(a=!0,e.setPointerCapture(_.pointerId),y.kind==="figure"||y.kind==="dest"?n.select({kind:"figure",id:y.id}):y.kind==="prop"&&n.select({kind:"prop",id:y.id})):n.ui.sel&&n.select(null)}),e.addEventListener("pointermove",_=>{if(!u)return;const v=d(_),C=u;if(!C.moved&&Math.hypot(v.x-C.wx,v.z-C.wz)*r.s<5)return;if(C.moved=!0,C.kind==="cam"&&C.r0){const L=C.r0;n.live(F=>{const A=F.shot.recipe;A&&(A.turn=Math.round(L.turn+(Math.atan2(v.x-C.ox,v.z-C.oz)-L.ang)/yt),A.dist=Kt(L.dist*(Math.hypot(v.x-C.ox,v.z-C.oz)/L.len),.4,2.2),ji(F))});return}const T=+Kt(C.ox+v.x-C.wx,-18,18).toFixed(2),y=+Kt(C.oz+v.z-C.wz,-18,18).toFixed(2);p(L=>{const F=C.kind==="prop"?null:L.figures.find(k=>k.id===C.id),A=C.kind==="prop"?L.props.find(k=>k.id===C.id):C.kind==="dest"?F==null?void 0:F.path:F;A&&(A.x=T,A.z=y)})});const g=()=>{u!=null&&u.moved&&n.end(),u=null,a=!1,n.redraw()};e.addEventListener("pointerup",g),e.addEventListener("pointercancel",g);const M=t("sBar"),f=_=>{const v=M.getBoundingClientRect();n.ui.playing=!1,n.setTime(Kt((_.clientX-v.left)/v.width,0,1)*n.P().shot.duration),x()};M.addEventListener("pointerdown",_=>{M.setPointerCapture(_.pointerId),f(_)}),M.addEventListener("pointermove",_=>{M.hasPointerCapture(_.pointerId)&&f(_)});const m=(_,v,C)=>`<div class="chips">${v.map(T=>`<button class="chip${T.v===C?" on":""}" data-s="${_}" data-v="${T.v}">${Xe(T.t)}</button>`).join("")}</div>`;function x(){var L,F;const _=n.P(),v=n.ui.step;s.innerHTML=[["Σκηνή",1],["Κάμερα",2],["Πάρε το",3]].map(([A,k])=>`<button class="st${v===k?" on":k<v?" done":""}" data-s="step" data-v="${k}"><i>${k<v?"✓":k}</i>${A}</button>`).join(""),t("sTag").textContent=v===3?"ΑΥΤΟ ΘΑ ΑΝΕΒΑΣΕΙΣ":"ΑΥΤΟ ΒΛΕΠΕΙ Η ΚΑΜΕΡΑ",t("sPlay").innerHTML=n.ui.playing?rt.pause:rt.play,t("sBar").firstElementChild.style.width=`${n.ui.time/_.shot.duration*100}%`;const C=n.ui.sel;let T="",y="";if(v===1){const A=(C==null?void 0:C.kind)==="figure"?_.figures.find(B=>B.id===C.id):null,k=(C==null?void 0:C.kind)==="prop"?_.props.find(B=>B.id===C.id):null;y=A?`Ο ${A.label}: σύρε τον, ή άλλαξέ τον από κάτω`:k?"Σύρε το αντικείμενο όπου θες":_.figures.length?"Σύρε τους με το δάχτυλο. Πάτα κάποιον για να τον αλλάξεις.":"Άδεια σκηνή. Βάλε έναν άνθρωπο.",A?T=`<div class="shead"><span class="dot" style="background:${Ha[A.label]}"></span><b>Άνθρωπος ${A.label}${A.name?` · ${Xe(A.name)}`:""}</b><button class="ico sm" data-s="desel">${rt.close}</button></div>`+m("pose",gu.filter(B=>B.id!=="walk"&&B.id!=="run").map(B=>({v:B.id,t:B.gr})),A.path?"":A.pose)+`<div class="srow"><button class="ico" data-s="turn" data-v="-45">${rt.rotL}</button><span>Γύρνα τον</span><button class="ico" data-s="turn" data-v="45">${rt.rotR}</button><div class="grow"></div>${m("hold",[{v:"",t:"Άδεια χέρια"},{v:"mic",t:"Μικρόφωνο"},{v:"guitar",t:"Κιθάρα"}],A.hold||"")}</div>`+(A.path?`<div class="srow"><b class="lbl">Περπατάει ${me(os(A),1)} m</b>${m("gait",[{v:"walk",t:"Περπάτημα"},{v:"run",t:"Τρέξιμο"}],A.pose==="run"?"run":"walk")}<div class="grow"></div><button class="chip" data-s="nowalk">Να μείνει</button></div>`:`<button class="pill wide" data-s="walk">${rt.walk}<span>Να περπατήσει: βγαίνει βέλος που το σέρνεις</span></button>`)+`<div class="srow"><div class="grow"></div><button class="pill danger" data-s="del">${rt.trash}<span>Σβήσε τον</span></button></div>`:k?T=`<div class="shead"><b>${(L=Ga.find(B=>B.id===k.kind))==null?void 0:L.gr}</b><button class="ico sm" data-s="desel">${rt.close}</button></div><div class="srow"><button class="ico" data-s="turn" data-v="-45">${rt.rotL}</button><span>Γύρνα το</span><button class="ico" data-s="turn" data-v="45">${rt.rotR}</button><div class="grow"></div><button class="pill danger" data-s="del">${rt.trash}<span>Σβήσε το</span></button></div>`:T=`<div class="sgrid"><button class="pill" data-s="addfig"${_.figures.length>=4?" disabled":""}>${rt.person}<span>Άνθρωπος</span></button><button class="pill" data-s="addprop">${rt.cube}<span>Αντικείμενο</span></button><button class="pill" data-s="scenes">${rt.wand}<span>Έτοιμη σκηνή</span></button><button class="pill ai" data-s="ai">${rt.spark}<span>Πες το με λόγια</span></button></div><button class="pill main wide" data-s="step" data-v="2"><span>Έτοιμη η σκηνή, πάμε στην κάμερα</span></button>`}else if(v===2){const A=Qi(_)?_.shot.recipe:null,k=_.figures.find(B=>B.label===(A==null?void 0:A.fig));y=_.figures.length?A?"Η κάμερα και ο δρόμος της. Σύρε την κάμερα για να αλλάξεις πλευρά.":"Διάλεξε τι κάνει η κάμερα":"Βάλε πρώτα έναν άνθρωπο στο βήμα Σκηνή",T=`<div class="moves">${Qh.map(B=>`<button class="mv${A&&A.id===B.id?" on":""}" data-s="move" data-v="${B.id}">${xv[B.ico]}${B.gr}</button>`).join("")}<button class="mv" data-s="live">${rt.phone}Με το χέρι</button><button class="mv" data-s="allmoves">${rt.wand}Όλες</button></div>`+(_.figures.length>1?`<div class="srow"><b class="lbl">Πάνω σε</b>${m("fig",_.figures.map(B=>({v:B.label,t:B.name?`${B.label} · ${B.name}`:`Άνθρωπος ${B.label}`})),(k==null?void 0:k.label)||"")}</div>`:"")+(A?`<label class="sl">Μακριά<input type="range" min="0" max="100" value="${Math.round((1.9-A.dist)/1.5*100)}" data-s="dist">Κοντά</label><label class="sl">Χαμηλά<input type="range" min="0" max="100" value="${Math.round((A.high+1.2)/3.7*100)}" data-s="high">Ψηλά</label>`:`<p class="hint">${_.keys.length?"Αυτή η κίνηση ήρθε έτοιμη (από σκηνή, με το χέρι ή από το Πλήρες). Πάτα μια κάρτα αν θες άλλη.":""}</p>`)+`<label class="sl">Αργά<input type="range" min="0" max="100" value="${Math.round((15-_.shot.duration)/11*100)}" data-s="speed">Γρήγορα <em id="sDur">${me(_.shot.duration,0)} s</em></label>`}else{const A=Eu(_);y="";const k=B=>`<div class="tick"><i>✓</i>${B}</div>`;T=`<div class="ticks">${A.length?A.slice(0,3).map(B=>`<div class="tick w"><i>!</i>${Xe(B)}</div>`).join(""):k("Η κίνηση διαβάζεται καθαρά")+k(`${me(_.shot.duration,0)} δευτερόλεπτα, μέσα στα όρια`)}</div><button class="pill main wide xl" data-s="copy">${rt.copy}<span>Αντιγραφή prompt</span></button><button class="pill wide xl" data-s="video">${rt.film}<span>Βίντεο για το Seedance</span></button><div class="srow more"><button class="chip" data-s="prompt">Δες το κείμενο</button><button class="chip" data-s="export">Καρέ, storyboard, ανά πλάνο</button><button class="chip" data-s="link">Link</button></div>`}if(!(document.activeElement instanceof HTMLInputElement&&i.contains(document.activeElement)&&w)){const A=((F=i.querySelector(".moves"))==null?void 0:F.scrollLeft)||0;i.innerHTML=T;const k=i.querySelector(".moves");k&&(k.scrollLeft=A)}i.className=`step${v}`,t("planHint").textContent=y,t("planWrap").style.display=v===3?"none":"",h()}let w=!1;i.addEventListener("input",_=>{const v=_.target,C=v.dataset.s;if(!C)return;w=!0;const T=Number(v.value)/100;n.live(y=>{const L=y.shot.recipe;if(C==="speed"){const F=Math.round((15-T*11)*2)/2,A=F/y.shot.duration;if(y.shot.duration=F,Qi(y)||(L==null?void 0:L.sig)==="")ji(y);else for(const B of y.keys)B.t=Math.round(B.t*A*y.shot.fps)/y.shot.fps;for(const B of y.figures)B.path&&!(L&&Qi(y))&&(B.path.t0=Math.round(B.path.t0*A*4)/4,B.path.t1=Math.round(B.path.t1*A*4)/4);const k=document.getElementById("sDur");k&&(k.textContent=`${me(F,0)} s`);return}L&&(C==="dist"&&(L.dist=+(1.9-T*1.5).toFixed(2)),C==="high"&&(L.high=+(-1.2+T*3.7).toFixed(2)),ji(y))})}),i.addEventListener("change",()=>{w=!1,n.end()});const E=(_,v,C)=>{const T=n.P();if(!T.figures.length)return n.toast("Βάλε πρώτα έναν άνθρωπο στο βήμα Σκηνή");const y=T.shot.recipe;n.commit(L=>{L.shot.recipe={kind:_,id:v,fig:C||(y==null?void 0:y.fig)||L.figures[0].label,dist:1,high:0,turn:0,sig:""},ji(L)}),n.ui.playing=!0,n.setTime(0)},P=_=>{const v=_.target.closest("[data-s]");if(!v||v instanceof HTMLInputElement||v.disabled)return;const C=v.dataset.s,T=v.dataset.v||"",y=n.P(),L=n.ui.sel,F=A=>{n.commit(k=>{const B=Qi(k),z=k.figures.find(Y=>Y.id===(L==null?void 0:L.id));z&&A(z,k),B&&ji(k)})};switch(C){case"step":return n.ui.step=Number(T),n.ui.step!==1&&(n.ui.sel=null),n.ui.step===2&&y.figures.length&&!y.keys.length?E("move","orbit180"):(n.ui.step!==1&&(n.ui.playing=!0),n.redraw());case"desel":return n.select(null);case"addfig":return n.act("add-fig");case"addprop":return n.act("add-prop");case"scenes":return n.act("ready-tab","scenes");case"ai":return n.act("ai");case"pose":return F(A=>{A.pose=T,A.path=null});case"hold":return F(A=>A.hold=T||null);case"gait":return F(A=>A.pose=T);case"turn":return(L==null?void 0:L.kind)==="prop"?n.commit(A=>{const k=A.props.find(B=>B.id===L.id);k&&(k.rot+=Number(T))}):F(A=>A.rot+=Number(T));case"walk":return F((A,k)=>{const B=A.rot*yt;A.path={x:+(A.x+Math.sin(B)*3).toFixed(2),z:+(A.z+Math.cos(B)*3).toFixed(2),t0:0,t1:Math.min(k.shot.duration,4)},A.pose="walk"});case"nowalk":return F(A=>{A.path=null,A.pose="stand"});case"del":return n.act("del");case"move":{const A=Qh.find(k=>k.id===T);return A&&E(A.kind,A.id)}case"fig":{const A=y.shot.recipe;return A&&Qi(y)?E(A.kind,A.id,T):E("move","orbit180",T)}case"live":return n.act("live");case"allmoves":return n.act("ready-tab","moves");case"copy":return n.act("copy-short");case"video":return n.act("ex-video");case"prompt":return n.act("prompt");case"export":return n.act("export");case"link":return n.act("share")}};return i.addEventListener("click",P),s.addEventListener("click",P),{render:x,draw:h,toScreen:(_,v)=>{const C=e.getBoundingClientRect();return{x:C.left+o(_),y:C.top+c(v)}}}}const jh=[],td=[{text:"Ο Νίκος μπαίνει από την πόρτα και περπατάει ως το τραπέζι όπου κάθεται η Μαρία. Η κάμερα τον ακολουθεί από πίσω και καταλήγει σε over the shoulder πάνω της.",scene:{duration:8,handheld:20,figures:[{label:"A",name:"Νίκος",x:0,z:-4.5,facing:0,pose:"walk",height:1.82,path:{x:.3,z:.6,t0:.5,t1:5}},{label:"B",name:"Μαρία",x:.9,z:1.9,facing:200,pose:"sit",height:1.68,path:null}],props:[{kind:"door",x:0,z:-5,rot:0},{kind:"wall",x:-2.6,z:-5,rot:0},{kind:"wall",x:2.6,z:-5,rot:0},{kind:"table",x:.9,z:1.3,rot:0}],camera:[{t:0,around:"A",azimuth:180,size:"medium_wide",height:1.6,look:"A",lens:35,ease:"in"},{t:5,around:"A",azimuth:180,size:"medium_wide",height:1.6,look:"A",lens:35,ease:"inout"},{t:8,around:"A",azimuth:150,distance:1.3,height:1.6,look:"B",lens:50,ease:"linear"}],notes:"Έβαλα τον Νίκο να μπαίνει από την πόρτα και τη Μαρία καθιστή στο τραπέζι. Η κάμερα τον ακολουθεί από πίσω και κλείνει σε over the shoulder."}}],Mv="claude-opus-5-5",Gl="tml_previz_claude_key",Au=()=>{try{return localStorage.getItem(Gl)||""}catch{return""}},Ru=n=>{try{n?localStorage.setItem(Gl,n):localStorage.removeItem(Gl)}catch{}},ed=`You are a film director's previz assistant. From a scene description (usually in Greek) you design the blocking and the camera work (one continuous move, or several shots with cuts when asked), and answer with a single JSON object and nothing else: no prose, no markdown fences.

WORLD
- Metres. The floor is the XZ plane, Y is up. Keep everything within 8 m of the origin; put the main action near (0, 0).
- "facing" is a compass angle in degrees: 0 looks toward +Z, 90 toward +X, 180 toward -Z, -90 toward -X.
- Up to 4 figures, labels "A", "B", "C", "D" in order of importance. Give each a short "name" taken from the description when it has one.
- A figure that walks or runs gets "path": {"x", "z", "t0", "t1"} (seconds). It moves in a straight line from its x, z to the path point and faces the direction of travel. Walking is about 1.3 m/s, running about 4 m/s; choose distance and times to match. A figure with a path uses pose "walk" or "run".
- "hold": "mic" (a hand microphone held up to the mouth) or "guitar" (played across the body), or null. Use them for singers and musicians; a singer holding a mic needs no "mic" stand prop.
- Props give the space and the parallax: "box" (0.6 m cube), "table" (1.4 x 0.8 m), "chair", "door" (a door frame 1.1 m wide), "wall" (4 m long, 2.6 m high, 15 cm thick, running along its local X axis; "rot" turns it), "sofa" (1.9 m wide, its back toward -Z), "bed" (1.6 x 2 m), "bar" (a counter 2.4 m long, 1.05 m high), "car" (4.3 m long along its local Z), "mic" (a microphone stand), "tree", "column". Use only what the scene needs, at most 10. Never put a wall between the camera and its subject.

CAMERA
- "camera" is a list of 2 to 14 keyframes sorted by "t". The first is at t = 0 and the last at t = duration. The camera flies a smooth curve through them.
- Each keyframe is placed relative to an anchor: "around" is a figure label, or a floor point [x, z].
- "azimuth" in degrees, measured from the anchor figure's facing at that time: 0 = directly in front of the figure, 90 = at the figure's left side, -90 = at its right side, 180 = directly behind it. For a floor-point anchor it is a compass angle.
- Distance is given by "size", how much of the anchor figure the lens shows: "extreme_wide", "wide", "full", "medium_wide", "medium", "medium_close", "close", "extreme_close". For a floor-point anchor give "distance" in metres instead.
- "height": camera height in metres (1.5 is eye level, 0.4 is low, 3+ is high, 6+ with size "wide" and "look" at the figure is overhead).
- "look": a figure label (the camera stays locked on that figure, even while it walks) or a point [x, y, z]. Default: the anchor.
- "lens": one of 14, 18, 24, 35, 50, 85, 135 (full frame). "ease": "linear", "in", "out" or "inout", for the stretch up to the next keyframe. "roll": degrees, usually 0.
- Cuts: when the description asks for cuts, a montage, a shot list or several shots, add "cut": true to the first keyframe of every shot after the first. The camera jumps to it instead of travelling. A shot is then one keyframe (a static shot, held until the next cut) or two (a move: the second one a frame before the next cut). Change size AND angle between consecutive shots (at least 30 degrees of azimuth), keep the camera on one side of the line between two people talking, and give each shot at least 1.5 seconds. Without such a request, make one continuous shot.
- Recipes. Orbit: keyframes every 45 degrees of azimuth round the same figure, same size. Dolly in or out: same azimuth, size changes. Crane: height changes. Tracking: same azimuth and size at the walker's start and end times, look = the walker. Follow: azimuth 180 on the walker. Leading: azimuth 0 on the walker. Over the shoulder of A onto B: around "A", azimuth 150 or -150, "distance" 1.3, height 1.6, look "B", lens 50. Whip pan: two keyframes 0.4 s apart at the same place with different "look". Dolly zoom: lens 85 to 24 while size stays the same.
- Hold a framing by repeating a keyframe. Give the move a clear start, development and end; do not add moves the description does not ask for.

ANSWER (JSON only)
{"duration": 4 to 30, "handheld": 0 to 100, "figures": [{"label": "A", "name": "", "x": 0, "z": 0, "facing": 0, "pose": "stand|sit|walk|run|kneel", "height": 1.5 to 2.0, "hold": null, "path": null}], "props": [{"kind": "wall", "x": 0, "z": -4, "rot": 0}], "camera": [{"t": 0, "around": "A", "azimuth": 0, "size": "full", "height": 1.5, "look": "A", "lens": 35, "ease": "inout", "roll": 0, "cut": false}], "notes": "one or two sentences in Greek, friendly, saying what you set up and any choice you made that the description left open"}`;function Sv(){let n="";return jh.length&&(n+=`

THE DIRECTOR'S STANDING PREFERENCES (follow them unless the description says otherwise)
${jh.map(t=>`- ${t}`).join(`
`)}`),td.length&&(n+=`

SCENES THIS DIRECTOR APPROVED (match their taste in distances, lenses and timing; do not copy them when the description differs)
${td.map(t=>`Description: ${t.text}
Answer: ${JSON.stringify(t.scene)}`).join(`

`)}`),n}const yv={extreme_wide:4.2,wide:2.3,full:1.35,medium_wide:.9,medium:.58,medium_close:.36,close:.21,extreme_close:.11},bv=["stand","sit","walk","run","kneel"],Ev=["box","table","chair","door","wall","sofa","bed","bar","car","mic","tree","column"],wv=["linear","in","out","inout"],Tv=[14,18,24,35,50,85,135],xe=(n,t)=>typeof n=="number"&&isFinite(n)?n:t,Qe=n=>+n.toFixed(2);function Qa(n,t){const e=Math.round(Kt(xe(n.duration,t.shot.duration),4,30)*2)/2,i=[];for(const l of(Array.isArray(n.figures)?n.figures:[]).slice(0,4)){const h=Fl[i.length],u=bv.includes(l.pose)?l.pose:"stand",d={id:Ce(),label:h,name:typeof l.name=="string"?l.name.slice(0,24):"",x:Qe(Kt(xe(l.x,0),-15,15)),z:Qe(Kt(xe(l.z,0),-15,15)),rot:Math.round(xe(l.facing,0)),height:Qe(Kt(xe(l.height,1.75),1.5,2)),pose:u,hold:l.hold==="mic"||l.hold==="guitar"?l.hold:null},p=l.path;if(p&&typeof p=="object"){const g=Kt(xe(p.t0,0),0,e-.25);d.path={x:Qe(Kt(xe(p.x,d.x),-15,15)),z:Qe(Kt(xe(p.z,d.z),-15,15)),t0:g,t1:Kt(xe(p.t1,e),g+.25,e)},u!=="run"&&(d.pose="walk")}i.push(d)}const s=new Map;(Array.isArray(n.figures)?n.figures:[]).slice(0,4).forEach((l,h)=>s.set(String(l.label||Fl[h]),i[h]));const r=l=>typeof l=="string"&&s.get(l)||null,a=(Array.isArray(n.props)?n.props:[]).filter(l=>Ev.includes(l.kind)).slice(0,12).map(l=>({id:Ce(),kind:l.kind,x:Qe(Kt(xe(l.x,0),-18,18)),z:Qe(Kt(xe(l.z,0),-18,18)),rot:Math.round(xe(l.rot,0))})),o=Vi(t.shot.aspect),c=[];for(const l of(Array.isArray(n.camera)?n.camera:[]).slice(0,16)){const h=Math.round(Kt(xe(l.t,0),0,e)*t.shot.fps)/t.shot.fps,u=Tv.reduce((y,L)=>Math.abs(L-xe(l.lens,35))<Math.abs(y-xe(l.lens,35))?L:y,35),d=r(l.around)||(Array.isArray(l.around)?null:i[0]||null);let p=0,g=0,M=0,f=1.75;if(d){const y=re(d,h);p=y.x,g=y.z,M=y.rot,f=d.height*Ln[y.pose]}else Array.isArray(l.around)&&(p=xe(l.around[0],0),g=xe(l.around[1],0));const m=yv[String(l.size)]||0,x=Kt(typeof l.distance=="number"?l.distance:m?m*f/(2*Math.tan(xi(u,o)*yt/2)):4,.4,40),w=(M+xe(l.azimuth,0))*yt,E=Kt(xe(l.height,f*.85),.1,30),P=E>5&&!l.distance?Math.min(x,.6):x,R=[Qe(p+Math.sin(w)*P),Qe(E),Qe(g+Math.cos(w)*P)],_=r(l.look)||(l.look===void 0||l.look===null?d:null),v=["medium_close","close","extreme_close"].includes(String(l.size))&&!!_&&_===d&&!_.path,T=v?(y=>{const L=re(y,h);return[Qe(L.x),Qe(y.height*Ln[L.pose]*.92),Qe(L.z)]})(_):_?vu(_,h).toArray().map(Qe):Array.isArray(l.look)?[xe(l.look[0],p),xe(l.look[1],1.2),xe(l.look[2],g)]:[Qe(p),1.2,Qe(g)];c.push({id:Ce(),t:h,pos:R,target:T,roll:Kt(xe(l.roll,0),-45,45),lens:u,ease:wv.includes(l.ease)?l.ease:"linear",look:_&&!v?_.label:null,cut:l.cut===!0})}if(c.sort((l,h)=>l.t-h.t),!i.length||c.length<1)throw new Error("Η απάντηση δεν είχε φιγούρες ή κάμερα. Δοκίμασε να το περιγράψεις λίγο πιο αναλυτικά.");return{v:1,figures:i,props:a,keys:c,shot:{...t.shot,duration:e,lens:c[0].lens,shake:Math.round(Kt(xe(n.handheld,0),0,100)/5)*5}}}function Av(n){const t=n.indexOf("{"),e=n.lastIndexOf("}");if(t<0||e<=t)throw new Error("Το Claude δεν απάντησε με σκηνή. Δοκίμασε ξανά.");return JSON.parse(n.slice(t,e+1))}async function nd(n,t,e,i){const s={"content-type":"application/json","x-api-key":n,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},r={model:Mv,max_tokens:16e3,system:(as==="en"?ed.replace("one or two sentences in Greek","one or two sentences in English").replace("(usually in Greek)","(in any language)"):ed)+Sv(),messages:[{role:"user",content:`Frame: ${e.shot.aspect}. Scene description:
${t}`}]};return i&&(s["anthropic-beta"]="server-side-fallback-2026-07-01",r.fallbacks="default"),fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:s,body:JSON.stringify(r)})}async function Rv(n,t,e){var o,c;let i;try{i=await nd(n,t,e,!0),i.status===400&&(i=await nd(n,t,e,!1))}catch{throw new Error("Δεν υπάρχει σύνδεση με το Claude. Έλεγξε το internet και δοκίμασε ξανά.")}if(!i.ok){let l="";try{l=((c=(o=await i.json())==null?void 0:o.error)==null?void 0:c.message)||""}catch{}throw i.status===401?new Error("Το κλειδί δεν είναι σωστό. Έλεγξέ το και δοκίμασε ξανά."):i.status===429?new Error("Πολλά αιτήματα ή τελείωσε το υπόλοιπο του κλειδιού. Δοκίμασε σε λίγο."):i.status>=500?new Error("Το Claude είναι φορτωμένο αυτή τη στιγμή. Δοκίμασε ξανά σε λίγο."):new Error(`Claude ${i.status}${l?`: ${l}`:""}`)}const s=await i.json();if(s.stop_reason==="refusal")throw new Error("Το Claude αρνήθηκε αυτή την περιγραφή. Δοκίμασε να τη γράψεις αλλιώς.");const r=(s.content||[]).filter(l=>l.type==="text").map(l=>l.text||"").join(""),a=Av(r);return{project:Qa(a,e),notes:typeof a.notes=="string"?a.notes:""}}const Cv=n=>`Follow the camera movement of ${n} exactly; use it for camera motion and blocking only, ignore its look, materials and lighting. Do not copy its grey mannequins: replace them with the real characters.`;let di=!1;function Pv(n){var e,i,s,r;const t=[];for(const a of[...n.figures].sort((o,c)=>o.label.localeCompare(c.label)))(e=a.ref)!=null&&e.trim()&&t.push(`${a.ref.trim()} defines ${a.label}${a.name?` (${a.name})`:""}: face, body and wardrobe. Keep ${a.label} identical in every shot.`);return(i=n.shot.locRef)!=null&&i.trim()&&t.push(`${n.shot.locRef.trim()} defines the location and set design only.`),(s=n.shot.audioRef)!=null&&s.trim()&&t.push(`${n.shot.audioRef.trim()} drives the rhythm; moves and cuts land on its beats.`),(r=n.shot.look)!=null&&r.trim()&&t.push(`Look: ${n.shot.look.trim()}`),t}const Lv={stand:"standing",sit:"sitting",walk:"walking",run:"running",kneel:"kneeling"},id=n=>((n+180)%360+360)%360-180,Ta=n=>/^[aeiou]/i.test(n)?"an":"a",pr=(n,t)=>Math.max(t,Math.round(n/t)*t),es=n=>{const t=Math.max(.5,Math.round(n*2)/2);return`${Number.isInteger(t)?t:t.toFixed(1)} m`},Dv=n=>n.length>1?n.slice(0,-1).join(", ")+" and "+n[n.length-1]:n[0]||"";function Ni(n){return n.target.clone().sub(n.pos).normalize()}function ja(n,t){return n.height*Ln[re(n,t).pose]}function Kn(n,t){const e=re(n,t);return new U(e.x,ja(n,t)*.6,e.z)}function Cu(n,t){const e=new an(xi(n.lens,t),t,.05,400);return e.position.copy(n.pos),Math.abs(Ni(n).y)>.999&&e.up.set(0,0,-1),e.lookAt(n.target),e.updateMatrixWorld(),e}function Iv(n,t,e){let i=null,s=1.5;for(const r of n.figures){const a=re(r,e),o=Math.hypot(t.target.x-a.x,t.target.z-a.z);o<s&&(s=o,i=r)}return i}function sd(n,t,e,i){const s=ja(t,e),o=2*n.pos.distanceTo(Kn(t,e))*Math.tan(xi(n.lens,i)*yt/2)/s;return o>3.2?"extreme wide shot":o>1.7?"wide shot":o>1.08?"full shot":o>.7?"medium wide shot":o>.44?"medium shot":o>.27?"medium close-up":o>.15?"close-up":"extreme close-up"}function ns(n,t,e){const i=t?ja(t,e)*.93:1.6,s=Math.asin(Cr.clamp(Ni(n).y,-1,1))/yt,r=n.pos.y;return s<-62?"overhead":r>i+.7||s<-20?"high angle":r<i*.6||r<i-.45&&s>6?"low angle":"eye level"}function Vl(n,t,e){const i=re(t,e),s=new U(Math.sin(i.rot*yt),0,Math.cos(i.rot*yt)),r=new U(n.pos.x-i.x,0,n.pos.z-i.z);if(r.lengthSq()<.04)return"top view";r.normalize();const a=Math.acos(Cr.clamp(s.dot(r),-1,1))/yt,c=new U(s.z,0,-s.x).dot(r)>0?"left":"right";return a<25?"front view":a<70?`three-quarter front view from the ${c}`:a<110?`${c} profile`:a<155?`three-quarter back view from the ${c}`:"back view"}function Pu(n,t,e){const s=[],r=[];for(let I=0;I<=32;I++)r.push(t+(e-t)*I/32),s.push(pe(n,r[I]));const a=s[0],o=s[32],c=Math.max(.001,e-t),l=Iv(n,s[16],r[16]),h=l?l.label:"",u=I=>{const G=re(l,r[I]);return new U(G.x,0,G.z)};let d=0,p=0,g=0;for(let I=1;I<=32;I++){d+=s[I].pos.distanceTo(s[I-1].pos);const G=Ni(s[I-1]),X=Ni(s[I]);if(Math.hypot(G.x,G.z)>.05&&Math.hypot(X.x,X.z)>.05&&(g+=id(Math.atan2(X.x,-X.z)/yt-Math.atan2(G.x,-G.z)/yt)),l){const nt=s[I-1].pos.clone().sub(u(I-1)),St=s[I].pos.clone().sub(u(I));Math.hypot(nt.x,nt.z)>.3&&Math.hypot(St.x,St.z)>.3&&(p+=id(Math.atan2(St.x,St.z)/yt-Math.atan2(nt.x,nt.z)/yt))}}const M=Ni(a),f=Ni(o),m=(Math.asin(Cr.clamp(f.y,-1,1))-Math.asin(Cr.clamp(M.y,-1,1)))/yt,x=o.pos.clone().sub(a.pos),w=new U(M.x,0,M.z);w.lengthSq()<1e-6&&w.set(0,0,-1),w.normalize();const E=new U().crossVectors(w,new U(0,1,0)).normalize(),P=x.dot(E),R=x.dot(w),_=x.y,v=[];let C=!1,T=!1;if(l){const I=u(32).sub(u(0));T=I.length()>.8;const G=new U(x.x,0,x.z);if(T&&G.clone().sub(I).length()<.4*I.length()+.3){C=!0;const X=s[16].pos.clone().sub(u(16)).setY(0).normalize(),nt=X.dot(I.clone().normalize()),St=re(l,r[16]).pose==="run"?"runs":"walks";if(nt>.6)v.push({key:"lead",base:`leading shot, camera moving backward ahead of ${h} as ${h} ${St} toward it`,ger:`leading ${h}`});else if(nt<-.6)v.push({key:"follow",base:`follow shot, camera moving behind ${h} as ${h} ${St} away`,ger:`following ${h} from behind`});else{const J=new U(I.z,0,-I.x).dot(X)>0?"left":"right";v.push({key:"track-"+J,base:`tracking shot alongside ${h}, camera on ${h}'s ${J} side moving parallel as ${h} ${St}`,ger:`tracking alongside ${h}`})}}}const y=!!l&&Math.abs(p)>=15&&(T||Math.abs(g)>=.5*Math.abs(p));if(y){const I=p>0?"right":"left",G=pr(Math.abs(p),15);v.push({key:"arc-"+I,base:`arc ${I} ${G} degrees around ${h}`,ger:`arcing ${I} ${G} degrees around ${h}`})}let L=null,F=0;if(l){const I=a.pos.distanceTo(Kn(l,t)),G=o.pos.distanceTo(Kn(l,e));if(F=Math.abs(G-I),G<I*.87&&I-G>.3?L="in":G>I*1.15&&G-I>.3&&(L="out"),L&&d<.3&&(L=null),T&&!C){const X=Kn(l,t).sub(a.pos).setY(0).normalize(),nt=x.dot(X);L=nt>.5?"in":nt<-.5?"out":null,F=Math.abs(nt)}}else Math.abs(R)>.5&&Math.abs(R)>Math.abs(P)&&(L=R>0?"in":"out",F=Math.abs(R));const A=o.lens/a.lens,k=A>1.12?"in":A<.89?"out":null,B=`${Math.round(a.lens)}mm to ${Math.round(o.lens)}mm`,z=!!l&&Math.abs(Math.log(o.pos.distanceTo(Kn(l,e))/o.lens/(a.pos.distanceTo(Kn(l,t))/a.lens)))<.3;if(L&&k&&L!==k&&z){const I=L==="out"?"camera dollies out while the lens zooms in":"camera dollies in while the lens zooms out",G=h?` on ${h}`:"";v.push({key:"vertigo",base:`dolly zoom${G} (vertigo effect), ${I} from ${B}, the subject stays the same size while the background ${L==="in"?"stretches away":"compresses"}`,ger:`dolly zooming (vertigo effect, ${L==="out"?"out while zooming in":"in while zooming out"})`})}else{if(L){const G=h&&!y?L==="in"?` on ${h}`:` from ${h}`:"",X=F>.7?` about ${es(F)}`:"";v.push({key:"dolly-"+L,base:`dolly ${L}${G}${X}`,ger:`dollying ${L}${X}`})}const I=k&&c<1.2&&(A>1.8||A<.55);k&&v.push({key:(I?"crash-":"zoom-")+k,base:`${I?"crash zoom":"zoom"} ${k} from ${B}`,ger:`${I?"crash zooming":"zooming"} ${k} from ${B}`})}if(!y&&!C&&Math.abs(P)>.5&&Math.abs(P)>Math.abs(R)*.6){const I=P>0?"right":"left";v.push({key:"truck-"+I,base:`truck ${I} about ${es(Math.abs(P))}`,ger:`trucking ${I} about ${es(Math.abs(P))}`})}if(Math.abs(_)>.45){const I=_>0?"up":"down",G=ns(a,l,t),X=ns(o,l,e),nt=X!==G?`, reaching ${X==="eye level"?"eye level":Ta(X)+" "+X}`:"",St=` from about ${es(a.pos.y)} to ${es(o.pos.y)} high`;v.push({key:"crane-"+I,base:`crane ${I}${St}${nt}`,ger:`craning ${I}${St}${nt}`})}if(!y&&!C&&Math.abs(g)>12){const I=g>0?"right":"left",G=Math.abs(g)/c>110,X=pr(Math.abs(g),15),nt=T&&d<.5?` following ${h}`:"";v.push(G?{key:"whip-"+I,base:`whip pan ${I} ${X} degrees with motion blur${h?`, landing on ${h}`:""}`,ger:`whip panning ${I}`}:{key:"pan-"+I,base:`pan ${I} ${X} degrees${nt}`,ger:`panning ${I} ${X} degrees${nt}`})}if(Math.abs(m)>12&&!v.some(I=>I.key.startsWith("whip"))){const I=m>0?"up":"down",G=pr(Math.abs(m),5);v.push({key:"tilt-"+I,base:`tilt ${I} ${G} degrees`,ger:`tilting ${I} ${G} degrees`})}const Y=o.roll-a.roll;if(Math.abs(Y)>4){const I=Math.round(o.roll),G=ns(o,l,e)==="overhead";G&&v.push({key:"spin",base:`rotate the frame ${Y>0?"clockwise":"counterclockwise"} ${pr(Math.abs(Y),5)} degrees while looking straight down`,ger:`rotating the frame ${Y>0?"clockwise":"counterclockwise"} ${pr(Math.abs(Y),5)} degrees`});const X=Math.abs(I)<2?"roll back to level":`roll ${I>0?"clockwise":"counterclockwise"} into a ${Math.abs(I)} degree dutch angle`,nt=Math.abs(I)<2?"rolling back to level":`rolling into a ${Math.abs(I)} degree dutch angle`;G||v.push({key:"roll",base:X,ger:nt})}return{moves:v,sig:v.map(I=>I.key).join("+")+"|"+(l?l.id:""),subject:l,start:a,end:o,lin:d/c,ang:Math.max(Math.abs(p),y?0:Math.abs(g)*.6)/c,path:d}}function Nv(n){return!n.moves.length||n.moves[0].key.startsWith("whip")||n.moves[0].key.startsWith("crash")?"":n.moves[0].key.startsWith("arc")?n.ang>70?"fast ":n.ang<20?"slow ":"steady ":n.lin>1.5||n.ang>70?"fast ":n.lin<.45&&n.ang<22?"slow ":"steady "}function Uv(n,t){const e=n==="in"||n==="inout",i=t==="out"||t==="inout";return e&&i?", easing in and out":e?", easing in from a standstill":i?", easing out to a stop":", at constant speed"}function rd(n,t,e,i,s,r=e,a=""){const o=Vi(n.shot.aspect),c=r,l=Pu(n,t,c),h=a||`${Cn(t)}-${Cn(e)}s`,u=l.subject||Fv(n,l.end,c,o),d=Math.round(l.start.lens),p=Math.round(l.end.lens),g=[],M=l.moves.some(w=>w.key.startsWith("zoom")||w.key.startsWith("crash")||w.key==="vertigo");if(g.push(M?`${d}mm to ${p}mm`:`${p}mm`),l.moves.some(w=>w.key.startsWith("crane"))){const w=ns(l.end,u,c);ns(l.start,u,t)===w&&g.push(w==="overhead"?"overhead top-down view throughout":`${w} throughout`)}else{const w=ns(l.start,u,t),E=ns(l.end,u,c),P=`camera about ${es(l.end.pos.y)} high`;g.push(w===E?di?E:`${E} (${P})`:`${w} to ${E}`)}if(u){const w=sd(l.start,u,t,o),E=sd(l.end,u,c,o);g.push(w===E?`holding ${Ta(E)} ${E} of ${u.label}`:`from ${Ta(w)} ${w} to ${Ta(E)} ${E} of ${u.label}`);const P=Ni(l.end),R=l.end.pos.distanceTo(Kn(u,c)),_=n.figures.find(T=>{if(T===u)return!1;const y=re(T,c),L=new U(y.x,l.end.pos.y,y.z).sub(l.end.pos),F=L.length();return F<1.9&&F<R&&L.normalize().dot(P)>.72});_&&g.push(`over ${_.label}'s shoulder, ${_.label} soft in the foreground with their back to camera`);const v=Vl(l.start,u,t),C=Vl(l.end,u,c);di||g.push(v===C?`seeing ${u.label} in ${C}`:`going from ${u.label}'s ${v} to ${C}`)}if(!l.moves.length){const w=l.subject?` on ${l.subject.label}`:"";return`${h}: static locked-off shot${w}, ${g.join(", ")}.`}const[f,...m]=l.moves,x=m.length?" while "+Dv(m.map(w=>w.ger)):"";return`${h}: ${Nv(l)}${f.base}${x}${di?"":Uv(i,s)}, ${g.join(", ")}.`}function Fv(n,t,e,i){const s=Cu(t,i);let r=null,a=1/0;for(const o of n.figures){const c=Kn(o,e).project(s);if(c.z>1||Math.abs(c.x)>1||Math.abs(c.y)>1)continue;const l=Math.hypot(c.x,c.y);l<a&&(a=l,r=o)}return r}function zo(n,t,e){const i=Vi(n.shot.aspect),s=pe(n,e),r=Cu(s,i),a=re(t,e),o=new U(a.x,ja(t,e)*.85,a.z).project(r);if(o.z>1||Math.abs(o.x)>1.05||Math.abs(o.y)>1.3)return"out of frame";const c=o.x<-.33?"frame left":o.x>.33?"frame right":"center frame",l=s.pos.distanceTo(Kn(t,e)),h=n.figures.filter(d=>d!==t).map(d=>s.pos.distanceTo(Kn(d,e))),u=h.length?h.every(d=>l<d-.6)?" in the foreground":h.every(d=>l>d+.6)?" in the background":"":"";return c+u}function Ov(n,t,e){const i=Vl(pe(n,e),t,e);return i==="front view"?"facing camera":i==="back view"?"back to camera":i.includes("profile")?"in profile":i.includes("front")?"turned three-quarters to camera":"turned three-quarters away from camera"}function kv(n){const t=n.shot.duration,e=[];for(const i of[...n.figures].sort((s,r)=>s.label.localeCompare(r.label))){const s=i.name?`${i.label} (${i.name})`:i.label,r=i.hold==="mic"?", holding a microphone up to the mouth, singing":i.hold==="guitar"?", playing a guitar strapped across the body":"",a=os(i),o=zo(n,i,0);if(!i.path||a<.3){const T=o==="out of frame"||di?"":`, ${Ov(n,i,0)}`;e.push(`${s}: ${Lv[i.pose]} ${o}${T}${r}${di?".":", stays in place for the whole shot."}`);continue}const{t0:c,t1:l}=i.path,h=i.pose==="run",u=a/Math.max(.1,l-c),d=h?u>4.5?"sprints":"runs":u>1.9?"walks briskly":u<.7?"walks slowly":"walks",p=(c+l)/2,g=pe(n,p),M=Ni(g).setY(0);M.lengthSq()<1e-6&&M.set(0,0,-1),M.normalize();const f=new U().crossVectors(M,new U(0,1,0)),m=new U(i.path.x-i.x,0,i.path.z-i.z),x=m.dot(f),w=m.dot(M),E=x>0?"left to right":"right to left",P=w<0?"toward camera":"away from camera",R=Math.abs(x)>Math.abs(w)*1.6?`across the frame from ${E}`:Math.abs(w)>Math.abs(x)*1.6?P:`diagonally ${P}, moving ${E}`,_=c>.2?`stands ${o} until ${Cn(c)}s, then `:`starts ${o} and `;let v=l<t-.2?`, stops at ${Cn(l)}s ${zo(n,i,l)}`:`, ending ${zo(n,i,t)}`;const C=n.figures.find(T=>T!==i&&Math.hypot(re(T,l).x-i.path.x,re(T,l).z-i.path.z)<1.3);C&&(v+=`, next to ${C.label}`),e.push(`${s}${r?` (${r.slice(2)})`:""}: ${_}${d} about ${es(a)} ${R} from ${Cn(c)}s to ${Cn(l)}s${v}.`)}return e}function zv(n){return n<=0?" Stabilized camera, no shake.":n<34?" Subtle handheld camera with a slight natural shake.":n<67?" Handheld camera with a natural, breathing shake.":" Rough handheld camera with strong, nervous shake."}function ad(n,t){const e=[];for(const i of t){const s=Pu(n,i.t0,i.end).sig,r=e[e.length-1];r&&r.sig===s?(r.t1=i.t1,r.end=i.end,r.last=i.ease):e.push({t0:i.t0,t1:i.t1,end:i.end,first:i.ease,last:i.ease,sig:s})}return e}function Lr(n,t={}){var h;di=!!t.short;const e=n.keys,i=n.shot.duration,s=_i(e),r=s.length>1,a=r?`${s.length} shots with hard cuts, ${Cn(i)} seconds in total, ${n.shot.aspect}.`:`One continuous ${Cn(i)} second shot, ${n.shot.aspect}, no cuts.`,o=Pv(n),c=[Cv(((h=n.shot.videoRef)==null?void 0:h.trim())||"@Video1"),...o,"",`${a}${di&&!n.shot.shake?"":zv(n.shot.shake)}`],l=kv(n);if(l.length&&c.push("","Blocking:",...l),c.push("",r?"Shots:":"Camera:"),r)s.forEach((u,d)=>{const p=d===0?0:u[0].t,g=s[d+1]?s[d+1][0].t:i,M=s[d+1]?g-.002:g,f=[];u[0].t-p>.05&&f.push({t0:p,t1:u[0].t,ease:"linear",end:u[0].t});for(let x=0;x<u.length-1;x++)u[x+1].t-u[x].t>.01&&f.push({t0:u[x].t,t1:u[x+1].t,ease:u[x].ease,end:u[x+1].t});const m=u[u.length-1].t;g-m>.12||!f.length?f.push({t0:m,t1:g,ease:"linear",end:M}):f[f.length-1].t1=g,ad(n,f).forEach((x,w)=>{const E=w===0?`Shot ${d+1} (${Cn(p)}-${Cn(g)}s)${d?", hard cut":""}`:`  then, ${Cn(x.t0)}-${Cn(x.t1)}s`;c.push(rd(n,x.t0,x.t1,x.first,x.last,Math.min(x.end,M),E))})}),c.push("",di?"Hard cuts only at the times listed. Same characters, wardrobe and location in every shot.":"Cut only at the times listed, with hard cuts and no transitions. Keep the characters, wardrobe, lighting and location identical in every shot, and no extra camera moves inside a shot.");else{const u=[];if(e.length<2)u.push({t0:0,t1:i,ease:"linear",end:i});else{e[0].t>.05&&u.push({t0:0,t1:e[0].t,ease:"linear",end:e[0].t});for(let p=0;p<e.length-1;p++)e[p+1].t-e[p].t>.01&&u.push({t0:e[p].t,t1:e[p+1].t,ease:e[p].ease,end:e[p+1].t});const d=e[e.length-1].t;i-d>.05&&u.push({t0:d,t1:i,ease:"linear",end:i})}for(const d of ad(n,u))c.push(rd(n,d.t0,d.t1,d.first,d.last));c.push("",di?"No cuts, no extra camera moves.":"Keep the motion smooth and continuous, with no cuts and no extra camera moves.")}return c.join(`
`).replace(/[\u2013\u2014]/g,"-")}const Pt=n=>document.getElementById(n),Bv=Pt("app"),Lu=Pt("stage"),Zs=Pt("dirView"),od=Pt("shotView"),Js=Pt("pip"),mc=Pt("inspector"),ls=Pt("track"),Ve=Pt("modal"),Dt=new Nx,Vt=new lv(Pt("gl"),Zs),zi=window.matchMedia("(max-width: 820px)"),K={time:0,playing:!1,loop:!0,sel:null,view:"director",frame:!1,camPanel:!1,simple:!1,step:1};let dn=!0;const ut=()=>Dt.p,Fs=()=>Vi(ut().shot.aspect),Wl=n=>Kt(Math.round(n*ut().shot.fps)/ut().shot.fps,0,ut().shot.duration),Ur=n=>ut().figures.find(t=>t.id===n),to=n=>ut().props.find(t=>t.id===n),cs=n=>ut().keys.find(t=>t.id===n);function fs(n,t){document.querySelectorAll(n).forEach(e=>e.innerHTML=t)}fs('[data-a="undo"]',rt.undo);fs('[data-a="redo"]',rt.redo);fs('[data-a="loop"]',rt.loop);fs('[data-a="add-prop"]',`${rt.cube}<span>Αντικείμενο</span>`);fs('[data-a="presets"]',`${rt.wand}<span>Έτοιμα</span>`);fs('[data-a="help"]',rt.help);fs("#aiBtn",`${rt.spark}<span>Σκηνή με AI</span>`);Pt("promptBtn").innerHTML=`${rt.text}<span>Prompt</span>`;Pt("exportBtn").innerHTML=`${rt.down}<span>Export</span>`;Pt("liveExit").innerHTML=rt.close;Pt("liveUp").innerHTML=rt.up;Pt("liveDown").innerHTML=rt.dn;Pt("liveCenter").innerHTML=`${rt.target}<span>Ευθεία</span>`;Pt("addKey").innerHTML=`${rt.key}<span>Keyframe</span>`;function Ue(n="edit"){var e;const t=ut();K.sel&&!(K.sel.kind==="figure"?Ur(K.sel.id):K.sel.kind==="prop"?to(K.sel.id):cs(K.sel.id))&&(K.sel=null),K.time=Kt(K.time,0,t.shot.duration),Vt.syncPath(t,Fs(),((e=K.sel)==null?void 0:e.kind)==="key"?K.sel.id:null),Iu(),n!=="live"&&Gv(),Ui(),dn=!0}Dt.on(n=>Ue(n));function Ui(){var s;const n=ut();if(K.simple){K.view="shot",K.frame=!1;const r=window.innerWidth-16;Pt("main").style.height=`${Math.round(Math.min(r/Fs(),window.innerHeight*.42))+8}px`}else Pt("main").style.height="";Bv.className=`view-${K.view}${K.frame?" framing":""}${Hv()?" ins-open":""}${Ht?" live":""}${K.simple?" simple":""}`,K.simple&&xc.render(),document.querySelectorAll('[data-a="undo"]').forEach(r=>r.disabled=!Dt.canUndo()),document.querySelectorAll('[data-a="redo"]').forEach(r=>r.disabled=!Dt.canRedo()),document.querySelectorAll("#viewSeg button").forEach(r=>r.classList.toggle("on",r.dataset.v===K.view)),Pt("shotPill").innerHTML=`${rt.sliders}<span>${n.shot.aspect} · ${me(n.shot.duration,n.shot.duration%1?1:0)}s · ${n.shot.fps}fps</span>`,Pt("playBtn").innerHTML=K.playing?rt.pause:rt.play,Pt("loopBtn").classList.toggle("on",K.loop);const t=Pt("addFig");t.innerHTML=`${rt.person}<span>Φιγούρα</span>`,t.disabled=n.figures.length>=4;const e=((s=K.sel)==null?void 0:s.kind)==="key"?cs(K.sel.id):null;Pt("lensBtn").innerHTML=`${rt.lens}<span>Κάμερα · ${e?e.lens:n.shot.lens}mm</span>`,Pt("lensBtn").classList.toggle("on",!K.sel&&K.camPanel),Pt("frameBtn").innerHTML=`${rt.frame}<span>Κάδρο φακού</span>`,Pt("frameBtn").classList.toggle("on",K.frame),Pt("tc").textContent=Ys(K.time,n.shot.fps),Js.style.aspectRatio=String(Fs()),Js.style.width=Fs()<1?"24%":Fs()>2?"46%":"40%";const i=pe(n,K.time);Pt("shotInfo").textContent=`${Math.round(i.lens)}mm · ${n.shot.aspect}`,Pt("dirInfo").textContent=K.frame?`μέσα από τον φακό · ${Du()}mm`:"ελεύθερη κάμερα"}const Hv=()=>!K.simple&&(!zi.matches||!!K.sel||K.camPanel),Du=()=>{var t;const n=((t=K.sel)==null?void 0:t.kind)==="key"?cs(K.sel.id):null;return n?n.lens:ut().shot.lens};function Iu(){const n=ut(),t=n.shot.duration,e=ls.clientWidth<360,i=t>20?e?5:2:t>10&&e||e?2:1;let s="";for(let a=0;a<=t+1e-6;a+=i)s+=`<i style="left:${a/t*100}%"><b>${a}</b></i>`;Pt("ruler").innerHTML=s,Pt("keys").innerHTML=n.keys.map((a,o)=>{var c;return`<button class="kf${((c=K.sel)==null?void 0:c.kind)==="key"&&K.sel.id===a.id?" on":""}${a.cut?" cut":""}" data-key="${a.id}" style="left:${a.t/t*100}%" aria-label="Keyframe ${o+1}"></button>`}).join("");const r=_i(n.keys);Pt("span").innerHTML=r.map((a,o)=>{const c=a[0].t,l=a[a.length-1].t,h=r[o+1]?r[o+1][0].t:r.length>1?t:l;return`<i style="left:${c/t*100}%;width:${(l-c)/t*100}%"></i><i class="hold" style="left:${l/t*100}%;width:${(h-l)/t*100}%"></i>`}).join(""),no(),gc()}function gc(){Pt("head").style.left=`${K.time/ut().shot.duration*100}%`,Pt("tc").textContent=Ys(K.time,ut().shot.fps)}function $l(n,t=!1){const e=ls.getBoundingClientRect(),i=Wl((n-e.left-14)/(e.width-28)*ut().shot.duration);if(t&&Me){const r=Me.track.beats.map(a=>a-Me.offset).filter(a=>a>=0&&a<=ut().shot.duration).reduce((a,o)=>Math.abs(o-i)<Math.abs(a-i)?o:a,1/0);if(Math.abs(r-i)<.12)return Wl(r)}return i}let Me=null;const eo=new _v;function no(){const n=Pt("wave"),t=n.clientWidth,e=n.clientHeight;n.width=Math.max(1,Math.round(t*devicePixelRatio)),n.height=Math.max(1,Math.round(e*devicePixelRatio));const i=n.getContext("2d");if(i.clearRect(0,0,n.width,n.height),!Me||!t)return;i.scale(devicePixelRatio,devicePixelRatio);const s=ut().shot.duration,{track:r,offset:a}=Me;i.fillStyle="rgba(120, 170, 255, 0.28)";for(let o=0;o<t;o++){const c=Math.floor((a+o/t*s)/r.step),l=Math.max(c+1,Math.floor((a+(o+1)/t*s)/r.step));let h=0;for(let d=c;d<l&&d<r.peaks.length;d++)h=Math.max(h,r.peaks[d]);const u=h*(e-16);i.fillRect(o,e-u,1,u)}i.fillStyle="rgba(160, 200, 255, 0.75)";for(const o of r.beats){const c=o-a;c>=0&&c<=s&&i.fillRect(c/s*t-.5,e-9,1.5,9)}}let hn=null;ls.addEventListener("pointerdown",n=>{const t=n.target.closest("[data-key]");ls.setPointerCapture(n.pointerId),K.playing=!1,t?(hn={id:t.dataset.key,x:n.clientX,moved:!1},Bn({kind:"key",id:hn.id})):(hn={id:null,x:n.clientX,moved:!0},Bi($l(n.clientX))),Ui()});ls.addEventListener("pointermove",n=>{if(!hn)return;if(!hn.id)return Bi($l(n.clientX));if(!hn.moved&&Math.abs(n.clientX-hn.x)<5)return;hn.moved=!0;const t=$l(n.clientX,!0),e=hn.id;Dt.live(i=>{const s=i.keys.find(r=>r.id===e);s&&(s.t=t)}),Bi(t)});const Nu=()=>{if(hn){if(hn.id)if(hn.moved)Dt.end();else{const n=cs(hn.id);n&&Bi(n.t)}hn=null}};ls.addEventListener("pointerup",Nu);ls.addEventListener("pointercancel",Nu);function Bi(n){K.time=Kt(n,0,ut().shot.duration),gc();const t=pe(ut(),K.time);Pt("shotInfo").textContent=`${Math.round(t.lens)}mm · ${ut().shot.aspect}`,dn=!0}const Le=(n,t,e)=>`<div class="chips">${t.map(i=>`<button class="chip${String(i.v)===String(e)?" on":""}" data-a="${n}" data-v="${i.v}">${Xe(i.t)}</button>`).join("")}</div>`,ld=(n,t)=>Le(n,Ea.map(e=>({v:e,t:`${e}`})),t),pa=(n,t)=>`<div class="ins-head">${t?`<span class="dot" style="background:${t}"></span>`:""}<b>${n}</b><button class="ico sm" data-a="close" aria-label="Κλείσιμο">${rt.close}</button></div>`;function Gv(){var e;const n=K.sel;let t="";if((n==null?void 0:n.kind)==="figure"){const i=Ur(n.id);t=pa(`Φιγούρα ${i.label}${i.name?` · ${Xe(i.name)}`:""}`,Ha[i.label])+`<div class="fld"><span>Στάση</span>${Le("pose",gu.map(s=>({v:s.id,t:s.gr})),i.pose)}</div><div class="fld"><span>Κρατάει</span>${Le("hold",[{v:"",t:"Τίποτα"},{v:"mic",t:"Μικρόφωνο"},{v:"guitar",t:"Κιθάρα"}],i.hold||"")}</div>`+cd(i.rot)+`<div class="fld"><span>Ύψος <em id="hv">${me(i.height,2)} m</em></span><input type="range" min="1.5" max="2" step="0.01" value="${i.height}" data-k="height"></div>`+Vv(i)+`<div class="row"><button class="pill" data-a="center">${rt.target}<span>Κέντρο εδώ</span></button><div class="grow"></div><button class="pill danger" data-a="del">${rt.trash}<span>Διαγραφή</span></button></div>`}else if((n==null?void 0:n.kind)==="prop"){const i=to(n.id),s=((e=Ga.find(r=>r.id===i.kind))==null?void 0:e.gr)||"";t=pa(s)+cd(i.rot)+`<div class="row"><button class="pill" data-a="center">${rt.target}<span>Κέντρο εδώ</span></button><div class="grow"></div><button class="pill danger" data-a="del">${rt.trash}<span>Διαγραφή</span></button></div>`}else if((n==null?void 0:n.kind)==="key"){const i=cs(n.id),s=ut().keys.indexOf(i),r=s===ut().keys.length-1;t=pa(`Keyframe ${s+1} / ${ut().keys.length} · ${me(i.t,2)} s`)+`<div class="fld"><span>Φακός (mm)</span>${ld("klens",i.lens)}</div>`+(r?"":`<div class="fld"><span>Μετάβαση ως το επόμενο</span>${Le("kease",Ix.map(a=>({v:a.id,t:a.gr})),i.ease)}</div>`)+(s===0?"":`<div class="fld"><span>Πώς φτάνει εδώ η κάμερα</span>${Le("kcut",[{v:"0",t:"Με κίνηση"},{v:"1",t:"Με cut (νέο πλάνο)"}],i.cut?"1":"0")}</div>`)+`<div class="fld"><span>Η κάμερα κοιτάει</span>${Le("klook",[{v:"",t:"Ελεύθερα"},...ut().figures.map(a=>({v:a.label,t:`Κλειδωμένη στο ${a.label}`}))],i.look||"")}</div><div class="fld"><span>Roll <em id="rv">${Math.round(i.roll)}°</em></span><input type="range" min="-45" max="45" step="1" value="${i.roll}" data-k="roll"></div><div class="row wrap"><button class="pill" data-a="goto">${rt.eye}<span>Δες από εδώ</span></button><button class="pill" data-a="kupdate">${rt.refresh}<span>Ενημέρωσε από την τρέχουσα θέση</span></button></div><div class="row"><div class="grow"></div><button class="pill danger" data-a="del">${rt.trash}<span>Διαγραφή</span></button></div>`}else{const i=ut().keys;t=pa("Κάμερα")+`<div class="fld"><span>Φακός για νέο keyframe (mm)</span>${ld("lens",ut().shot.lens)}</div><button class="pill wide ai" data-a="live">${rt.phone}<span>Κάμερα στο χέρι: γράψε την κίνηση με το κινητό</span></button><div class="fld"><span>Handheld <em id="shv">${Uu(ut().shot.shake)}</em></span><input type="range" min="0" max="100" step="5" value="${ut().shot.shake}" data-k="shake"></div><button class="pill wide" data-a="presets">${rt.wand}<span>Έτοιμες κινήσεις και σκηνές</span></button><p class="hint">Στήσε τη Director view όπως θες το κάδρο, διάλεξε χρόνο στο timeline και πάτα Keyframe. Με το Κάδρο φακού βλέπεις ακριβώς ό,τι γράφει η κάμερα.</p><button class="pill main wide" data-a="add-key">${rt.key}<span>Πρόσθεσε keyframe από την τρέχουσα θέση</span></button>`+(i.length?`<div class="fld"><span>Keyframes</span><div class="chips">${i.map((s,r)=>`<button class="chip" data-a="pick-key" data-v="${s.id}">${r+1} · ${me(s.t,1)}s · ${s.lens}mm</button>`).join("")}</div></div>`:"")}mc.innerHTML=t}const Uu=n=>n<=0?"κλειστό":`${n} · ${n<34?"ελαφρύ":n<67?"φυσικό":"έντονο"}`;function Vv(n){const t=ut().shot.duration;if(!n.path)return`<div class="fld"><span>Κίνηση</span><button class="pill wide" data-a="path-add">${rt.walk}<span>Να περπατήσει ως ένα σημείο</span></button></div>`;const e=os(n)/Math.max(.1,n.path.t1-n.path.t0);return`<div class="fld"><span>Κίνηση <em id="pinfo">${me(os(n),1)} m · ${me(e,1)} m/s</em></span>${Le("gait",[{v:"walk",t:"Περπάτημα"},{v:"run",t:"Τρέξιμο"}],n.pose==="run"?"run":"walk")}<p class="hint">Σύρε τη σημαία στη Director για να ορίσεις πού φτάνει.</p></div><div class="fld"><span>Ξεκινά <em id="p0v">${me(n.path.t0,1)} s</em></span><input type="range" min="0" max="${t}" step="0.25" value="${n.path.t0}" data-k="pt0"></div><div class="fld"><span>Φτάνει <em id="p1v">${me(n.path.t1,1)} s</em></span><input type="range" min="0" max="${t}" step="0.25" value="${n.path.t1}" data-k="pt1"></div><button class="pill" data-a="path-del">${rt.close}<span>Χωρίς κίνηση</span></button>`}const cd=n=>`<div class="fld"><span>Περιστροφή <em id="rotv">${Math.round(n)}°</em></span><div class="row"><button class="ico" data-a="rot" data-v="-45" aria-label="45° αριστερά">${rt.rotL}</button><input type="range" min="-180" max="180" step="5" value="${n}" data-k="rot"><button class="ico" data-a="rot" data-v="45" aria-label="45° δεξιά">${rt.rotR}</button></div></div>`;mc.addEventListener("input",n=>{const t=n.target,e=t.dataset.k,i=K.sel;if(!e)return;const s=Number(t.value);if(e==="shake"){Dt.live(a=>a.shot.shake=s),Pt("shv").textContent=Uu(s);return}if(!i)return;Dt.live(a=>{if(i.kind==="key"){const c=a.keys.find(l=>l.id===i.id);c&&e==="roll"&&(c.roll=s);return}if(i.kind==="prop"){const c=a.props.find(l=>l.id===i.id);c&&e==="rot"&&(c.rot=s);return}const o=a.figures.find(c=>c.id===i.id);o&&(e==="rot"&&(o.rot=s),e==="height"&&(o.height=s),o.path&&e==="pt0"&&(o.path.t0=Math.min(s,o.path.t1-.25)),o.path&&e==="pt1"&&(o.path.t1=Math.max(s,o.path.t0+.25)))});const r={rot:"rotv",height:"hv",roll:"rv",pt0:"p0v",pt1:"p1v"}[e];Pt(r).textContent=e==="height"?`${me(s,2)} m`:e==="pt0"||e==="pt1"?`${me(s,1)} s`:`${Math.round(s)}°`,(e==="pt0"||e==="pt1")&&Bi(s)});mc.addEventListener("change",n=>{n.target.dataset.k&&Dt.end()});function Bn(n){K.sel=n,n&&(K.camPanel=!1),Ue("sel")}function yr(n,t,e){const i=Vt.controls,s=new U(n,t,e).sub(i.target);i.target.add(s),Vt.dirCam.position.add(s),i.update(),dn=!0}function Wv(){const n=Vt.controls.target;return new U(n.x,0,n.z)}function hd(){const n=Wv(),t=[...ut().figures.map(e=>[e.x,e.z]),...ut().props.map(e=>[e.x,e.z])];for(let e=0;e<12;e++)for(let i=0;i<8;i++){const s=n.x+(e?Math.cos(i/8*Math.PI*2)*e*.9:0),r=n.z+(e?Math.sin(i/8*Math.PI*2)*e*.9:0);if(t.every(([a,o])=>Math.hypot(a-s,o-r)>.9))return new U(s,0,r);if(!e)break}return n}function Fu(){const n=ut(),t=Wl(K.time),e=Vt.dirCam.position.toArray().map(a=>+a.toFixed(3)),i=Vt.controls.target.toArray().map(a=>+a.toFixed(3)),s=n.keys.find(a=>Math.abs(a.t-t)<.5/n.shot.fps);let r=(s==null?void 0:s.id)||Ce();Dt.commit(a=>{const o=a.keys.find(c=>c.id===r);o?Object.assign(o,{pos:e,target:i}):a.keys.push({id:r,t,pos:e,target:i,roll:0,lens:a.shot.lens,ease:"linear"})}),Bn({kind:"key",id:r}),be(s?"Το keyframe ενημερώθηκε":"Νέο keyframe")}async function Qs(n,t){var i,s,r;const e=K.sel;switch(n){case"undo":return Dt.undo();case"redo":return Dt.redo();case"view":return K.view=t,Ue("sel");case"play":return!K.playing&&K.time>=ut().shot.duration-.001&&(K.time=0),K.playing=!K.playing,Ui();case"loop":return K.loop=!K.loop,Ui();case"frame":return K.frame=!K.frame,dn=!0,Ui();case"camera":return zi.matches&&!K.sel&&K.camPanel?(K.camPanel=!1,Ue("sel")):(K.sel=null,K.camPanel=!0,Ue("sel"));case"close":return K.sel=null,K.camPanel=!1,Ue("sel");case"add-key":return Fu();case"pick-key":{const a=cs(t);return a&&Bi(a.t),Bn({kind:"key",id:t})}case"add-fig":{const a=new Set(ut().figures.map(h=>h.label)),o=Fl.find(h=>!a.has(h));if(!o)return;const c=hd(),l=Ce();return Dt.commit(h=>h.figures.push({id:l,label:o,x:+c.x.toFixed(2),z:+c.z.toFixed(2),rot:0,height:1.75,pose:"stand"})),Bn({kind:"figure",id:l})}case"add-prop":return on(`<h2>Πρόσθεσε αντικείμενο</h2><div class="grid">${Ga.map(a=>`<button class="pill" data-a="new-prop" data-v="${a.id}">${rt.cube}<span>${a.gr}</span></button>`).join("")}</div><div class="foot"><button class="pill" data-a="modal-close">Κλείσιμο</button></div>`);case"new-prop":{sn();const a=hd(),o=Ce();return Dt.commit(c=>c.props.push({id:o,kind:t,x:+a.x.toFixed(2),z:+a.z.toFixed(2),rot:0})),Bn({kind:"prop",id:o})}case"presets":return Bo();case"ready-tab":return xr=t,Bo();case"ready-scene":{const a=Bl.find(c=>c.id===t);if(!a)return;const o=Qa(a.scene,ut());return Dt.replace(o),sn(),K.sel=null,K.frame=!1,K.time=0,K.playing=!0,yr(0,.9,0),Ue("sel"),be(`${a.gr}. Δεν σου κάνει; Αναίρεση.`)}case"preset-fig":return Ci=t,Bo();case"cuts":{const a=ut().figures.find(c=>c.id===Ci)||ut().figures[0];if(!a)return;const o=(i=zl.find(c=>c.id===t))==null?void 0:i.gr;return Dt.commit(c=>{const l=c.figures.find(h=>h.id===a.id);l&&Su(c,t,l)}),sn(),K.sel=null,K.frame=!1,K.time=0,K.playing=!0,Ue("sel"),be(`${o}: ${_i(ut().keys).length} πλάνα. Δεν σου κάνει; Αναίρεση.`)}case"kcut":return Dt.commit(a=>{const o=a.keys.find(c=>c.id===(e==null?void 0:e.id));o&&(o.cut=t==="1")});case"preset":{const a=ut().figures.find(c=>c.id===Ci)||ut().figures[0];if(!a)return;const o=(s=kl.find(c=>c.id===t))==null?void 0:s.gr;return Dt.commit(c=>{const l=c.figures.find(h=>h.id===a.id);l&&Mu(c,t,l)}),sn(),K.sel=null,K.frame=!1,K.time=0,K.playing=!0,Ue("sel"),be(`${o} γύρω από το ${a.label}. Δεν σου κάνει; Αναίρεση.`)}case"help":return Ou();case"live":return Xv();case"live-exit":return Wa(!1);case"live-rec":return Ht!=null&&Ht.rec?Wa(!0):qv();case"live-center":return Ht==null?void 0:Ht.cam.recenter(pe(ut(),K.time));case"live-lens":{const a=Ea.indexOf(ut().shot.lens);return Dt.commit(o=>o.shot.lens=Ea[(a+1)%Ea.length]),_c()}case"marks":return Dt.commit(a=>a.shot.marks=t==="1"),Is();case"music-open":return Pt("audioIn").click();case"music-off":return eo.stop(),Me=null,no(),Is();case"beat-cuts":{if(!Me)return;const a=Me,o=ut().shot.duration,c=a.track.beats.map(h=>h-a.offset).filter(h=>h>.3&&h<o-.3);let l=0;return Dt.commit(h=>{const u=1/h.shot.fps;h.keys.forEach((d,p)=>{if(!d.cut)return;const g=c.reduce((m,x)=>Math.abs(x-d.t)<Math.abs(m-d.t)?x:m,1/0);if(!isFinite(g))return;const M=Math.round(g*h.shot.fps)/h.shot.fps,f=h.keys[p-1];f&&!f.cut&&d.t-f.t<u*2.5&&(f.t=M-u),M!==d.t&&l++,d.t=M})}),sn(),be(l?`${l} cuts πήγαν πάνω σε beat`:"Τα cuts ήταν ήδη πάνω στα beats, ή δεν υπάρχουν cuts")}case"p-short":Os=t==="1";try{localStorage.setItem("tml_previz_short",t||"0")}catch{}return Ho();case"p-shot":return li=t==="all"?"all":Number(t),Ho();case"ex-pass":return mi=t,Ra();case"ex-target":return Rn=t==="all"?"all":Number(t),Ra();case"ex-each":return fd(!0);case"ex-grid":{K.playing=!1;try{const a=await fv(Vt,$a(),t==="pairs",mi);dn=!0,await ma([a],[`previz-storyboard${ql()}.png`])}catch{be("Το storyboard δεν βγήκε. Δοκίμασε ξανά.")}return}case"lang":return Ax(t);case"s-menu":return on(`<h2>Ρυθμίσεις</h2><div class="fld"><span>Σχήμα εικόνας</span>${Le("s-aspect",mu.map(a=>({v:a,t:a==="16:9"?"Οριζόντιο 16:9":a==="9:16"?"Κάθετο 9:16":a==="1:1"?"Τετράγωνο":"Σινεμά 2.39"})),ut().shot.aspect)}</div><div class="fld"><span>Γλώσσα</span>${Le("lang",[{v:"el",t:"Ελληνικά"},{v:"en",t:"English"}],as)}</div><div class="sgrid"><button class="pill" data-a="redo">${rt.redo}<span>Ξανά</span></button><button class="pill" data-a="help">${rt.help}<span>Οδηγίες</span></button><button class="pill" data-a="settings">${rt.music}<span>Μουσική, δάπεδο</span></button><button class="pill" data-a="example">${rt.refresh}<span>Το παράδειγμα</span></button></div><button class="pill wide" data-a="mode" data-v="full">${rt.sliders}<span>Πλήρες interface: όλα τα εργαλεία</span></button><div class="foot"><div class="grow"></div><button class="pill main" data-a="modal-close">Έτοιμο</button></div>`);case"s-aspect":return Dt.commit(a=>a.shot.aspect=t),Qs("s-menu",void 0);case"mode":K.simple=t==="simple";try{localStorage.setItem("tml_previz_mode",t||"full")}catch{}return K.sel=null,K.playing=!1,sn(),K.simple||(K.view="director"),Ue("sel");case"copy-short":return await Aa(Lr(ut(),{short:!0})),be("Το prompt αντιγράφηκε. Επικόλλησέ το στο Seedance.");case"export":return Ra();case"ex-video":return fd();case"ex-stop":Xl.now=!0;return;case"ex-save":return Pi.length?ma(Pi.map(a=>a.blob),Pi.map(a=>a.name)):void 0;case"ex-frame":{const a=$a(),o=(Ks(a)-1)/a.shot.fps,c=_i(a.keys),l=t==="start"?[0]:t==="end"?[o]:c.map((u,d)=>d?u[0].t:0),h=t==="start"?["previz-start.png"]:t==="end"?["previz-end.png"]:l.map((u,d)=>`previz-shot-${d+1}.png`);K.playing=!1;try{const u=await bu(Vt,a,l,mi);dn=!0,await ma(u,h)}catch{be("Το καρέ δεν βγήκε. Δοκίμασε ξανά.")}return}case"ex-project":return ma([new Blob([JSON.stringify(ut(),null,1)],{type:"application/json"})],["scene.previz.json"]);case"ex-open":return Pt("fileIn").click();case"share":return await Aa(pd()),sn(),be("Το link της σκηνής αντιγράφηκε");case"approve":return Zv();case"approve-copy":{const a=(((r=Ve.querySelector("#apText"))==null?void 0:r.value)||"").trim();return await Aa(`ΣΩΣΤΟ ΠΛΑΝΟ
${a||"(χωρίς σημείωση)"}

${Lr(ut())}

${pd()}`),sn(),be("Αντιγράφηκε. Επικόλλησέ το στο Claude.")}case"ai":return br();case"ai-run":return $v();case"ai-key":return Ru(""),br();case"path-add":return Dt.commit(a=>{const o=a.figures.find(l=>l.id===(e==null?void 0:e.id));if(!o)return;const c=o.rot*Math.PI/180;o.path={x:+(o.x+Math.sin(c)*4).toFixed(2),z:+(o.z+Math.cos(c)*4).toFixed(2),t0:0,t1:Math.min(a.shot.duration,3)},o.pose!=="run"&&(o.pose="walk")});case"path-del":return Dt.commit(a=>{const o=a.figures.find(c=>c.id===(e==null?void 0:e.id));o&&(o.path=null,o.pose="stand")});case"hold":return Dt.commit(a=>{const o=a.figures.find(c=>c.id===(e==null?void 0:e.id));o&&(o.hold=t||null)});case"gait":return Dt.commit(a=>{const o=a.figures.find(c=>c.id===(e==null?void 0:e.id));o&&(o.pose=t)});case"klook":return Dt.commit(a=>{const o=a.keys.find(c=>c.id===(e==null?void 0:e.id));o&&(o.look=t||null)});case"pose":return Dt.commit(a=>{const o=a.figures.find(c=>c.id===(e==null?void 0:e.id));o&&(o.pose=t,o.path&&t!=="walk"&&t!=="run"&&(o.path=null))});case"rot":return Dt.commit(a=>{const o=(e==null?void 0:e.kind)==="figure"?a.figures.find(c=>c.id===e.id):a.props.find(c=>c.id===(e==null?void 0:e.id));o&&(o.rot=((o.rot+Number(t)+180)%360+360)%360-180)});case"center":{const a=(e==null?void 0:e.kind)==="figure"?Ur(e.id):null,o=(e==null?void 0:e.kind)==="prop"?to(e.id):null;if(a){const c=re(a,K.time);yr(c.x,a.height*.55,c.z)}else o&&yr(o.x,.6,o.z);return}case"del":return e?(Dt.commit(a=>{e.kind==="figure"&&(a.figures=a.figures.filter(o=>o.id!==e.id)),e.kind==="prop"&&(a.props=a.props.filter(o=>o.id!==e.id)),e.kind==="key"&&(a.keys=a.keys.filter(o=>o.id!==e.id))}),Bn(null)):void 0;case"lens":return Dt.commit(a=>a.shot.lens=Number(t));case"klens":return Dt.commit(a=>{const o=a.keys.find(c=>c.id===(e==null?void 0:e.id));o&&(o.lens=Number(t))});case"kease":return Dt.commit(a=>{const o=a.keys.find(c=>c.id===(e==null?void 0:e.id));o&&(o.ease=t)});case"goto":{const a=(e==null?void 0:e.kind)==="key"?cs(e.id):null;return a?(Vt.dirCam.position.set(...a.pos),Vt.controls.target.copy(Us(ut(),a,a.t)),Vt.controls.update(),K.frame=!0,Bi(a.t),Ui()):void 0}case"kupdate":{const a=(e==null?void 0:e.kind)==="key"?e.id:"";return Dt.commit(o=>{const c=o.keys.find(l=>l.id===a);c&&(c.pos=Vt.dirCam.position.toArray().map(l=>+l.toFixed(3)),c.target=Vt.controls.target.toArray().map(l=>+l.toFixed(3)))}),be("Το keyframe ενημερώθηκε")}case"settings":return Is();case"aspect":return Dt.commit(a=>a.shot.aspect=t),Is();case"fps":return Dt.commit(a=>a.shot.fps=Number(t)),Is();case"clear-keys":return Dt.commit(a=>a.keys=[]),sn(),be("Τα keyframes καθάρισαν");case"example":return Dt.replace(_u()),K.time=0,sn(),Bn(null);case"prompt":return Ho();case"copy":return Jv();case"modal-close":return sn()}}document.addEventListener("click",n=>{const t=n.target.closest("[data-a]");!t||t.disabled||Qs(t.dataset.a,t.dataset.v)});function on(n){Ve.innerHTML=`<div class="card">${n}</div>`,Ve.hidden=!1}function sn(){Ve.hidden=!0,Ve.innerHTML=""}Ve.addEventListener("click",n=>{n.target===Ve&&sn()});function Is(){const n=ut().shot;on(`<h2>Πλάνο</h2><div class="fld"><span>Aspect</span>${Le("aspect",mu.map(i=>({v:i,t:i})),n.aspect)}</div><div class="fld"><span>Διάρκεια <em id="dv">${me(n.duration,1)} s</em></span><input type="range" min="4" max="30" step="0.5" value="${n.duration}" id="durIn"></div><div class="fld"><span>Καρέ το δευτερόλεπτο</span>${Le("fps",[24,25].map(i=>({v:i,t:`${i} fps`})),n.fps)}</div><p class="hint">Αλλάζοντας τη διάρκεια, τα keyframes απλώνονται ή μαζεύονται αναλογικά.</p><div class="fld"><span>Γλώσσα</span>${Le("lang",[{v:"el",t:"Ελληνικά"},{v:"en",t:"English"}],as)}</div><div class="fld"><span>Δάπεδο</span>${Le("marks",[{v:"0",t:"Απλό"},{v:"1",t:"Με σημάδια"}],n.marks?"1":"0")}<p class="hint">Τα σημάδια (σταυροί ανά 2 m και στύλοι στο βάθος) βοηθούν το μοντέλο να διαβάσει την κίνηση της κάμερας.</p></div>`+(Me?`<div class="fld"><span>Μουσική <em>${Xe(Me.track.name.slice(0,26))} · ${Me.track.bpm} bpm</em></span><span>Ξεκινά από <em id="mov">${me(Me.offset,1)} s</em></span><input type="range" min="0" max="${Math.max(0,Math.floor(Me.track.buffer.duration-n.duration))}" step="0.1" value="${Me.offset}" id="musIn"><div class="row wrap"><button class="pill" data-a="beat-cuts">${rt.key}<span>Cuts πάνω στα beats</span></button><button class="pill" data-a="music-off">${rt.close}<span>Χωρίς μουσική</span></button></div></div>`:`<div class="fld"><span>Μουσική</span><button class="pill wide" data-a="music-open">${rt.music}<span>Φόρτωσε τραγούδι για συγχρονισμό</span></button></div>`)+`<div class="foot"><button class="pill" data-a="mode" data-v="simple">${rt.phone}<span>Απλό interface</span></button><button class="pill" data-a="help">${rt.help}<span>Οδηγίες</span></button><button class="pill" data-a="share">${rt.copy}<span>Link σκηνής</span></button><button class="pill" data-a="export">${rt.down}<span>Export</span></button><button class="pill" data-a="clear-keys">${rt.trash}<span>Κενό πλάνο</span></button><button class="pill" data-a="example">${rt.refresh}<span>Το παράδειγμα</span></button><div class="grow"></div><button class="pill main" data-a="modal-close">Έτοιμο</button></div>`);const t=Ve.querySelector("#musIn");t==null||t.addEventListener("input",()=>{Me&&(Me.offset=Number(t.value),Pt("mov").textContent=`${me(Me.offset,1)} s`,eo.stop(),no())});const e=Ve.querySelector("#durIn");e.addEventListener("input",()=>Pt("dv").textContent=`${me(Number(e.value),1)} s`),e.addEventListener("change",()=>{const i=Number(e.value);Dt.commit(s=>{const r=i/s.shot.duration;for(const a of s.keys)a.t=Math.round(a.t*r*s.shot.fps)/s.shot.fps;for(const a of s.figures)a.path&&(a.path.t0=Math.round(a.path.t0*r*4)/4,a.path.t1=Math.round(a.path.t1*r*4)/4);s.shot.duration=i}),K.time=Kt(K.time*1,0,i)})}let Ci="",xr="moves";function Bo(){var t;const n=ut().figures;n.length||(xr="scenes"),((t=K.sel)==null?void 0:t.kind)==="figure"&&Ve.hidden&&(Ci=K.sel.id),n.some(e=>e.id===Ci)||(Ci=n[0].id),on("<h2>Έτοιμα</h2>"+Le("ready-tab",[{v:"moves",t:`Κινήσεις κάμερας · ${kl.length}`},{v:"cuts",t:`Μοντάζ με cuts · ${zl.length}`},{v:"scenes",t:`Ολόκληρες σκηνές · ${Bl.length}`}],xr)+`<button class="pill wide ai" data-a="ai">${rt.spark}<span>Ή περιέγραψε τη σκηνή με λόγια και στήνεται μόνη της</span></button>`+(xr==="moves"?`<div class="fld"><span>Γύρω από</span>${Le("preset-fig",n.map(e=>({v:e.id,t:`Φιγούρα ${e.label}`})),Ci)}</div><div class="grid">${kl.map(e=>`<button class="pill two" data-a="preset" data-v="${e.id}"><b>${e.gr}</b><small>${e.note}</small></button>`).join("")}</div><p class="hint">Η κίνηση αντικαθιστά τα keyframes του πλάνου, με τον φακό και τη διάρκεια που έχεις ορίσει. Μετά τα πειράζεις όπως θες.</p>`:xr==="cuts"?`<div class="fld"><span>Πάνω σε</span>${Le("preset-fig",n.map(e=>({v:e.id,t:`Φιγούρα ${e.label}`})),Ci)}</div><div class="grid">${zl.map(e=>`<button class="pill two" data-a="cuts" data-v="${e.id}"><b>${e.gr}</b><small>${e.note}</small></button>`).join("")}</div><p class="hint">Πολλά πλάνα με cut μέσα στην ίδια διάρκεια. Τα πλάνα διαλόγου παίρνουν και τη φιγούρα που είναι πιο κοντά. Αντικαθιστά τα keyframes.</p>`:`<div class="grid">${Bl.map(e=>`<button class="pill two" data-a="ready-scene" data-v="${e.id}"><b>${e.gr}</b><small>${e.note}</small></button>`).join("")}</div><p class="hint">Η σκηνή αντικαθιστά ό,τι έχεις στήσει: φιγούρες, χώρο και κίνηση κάμερας. Με την Αναίρεση γυρνάς πίσω.</p>`)+'<div class="foot"><div class="grow"></div><button class="pill" data-a="modal-close">Κλείσιμο</button></div>')}function br(n=""){var s;let t="";try{t=localStorage.getItem("tml_previz_ai_text")||""}catch{}const e=(s=Ve.querySelector("#aiText"))==null?void 0:s.value,i=!!Au();on(`<h2>Σκηνή με AI</h2><p class="hint">Γράψε τη σκηνή όπως θα την έλεγες στον οπερατέρ: ποιοι είναι, πού στέκονται, τι κάνουν και πώς κινείται η κάμερα. Το Claude στήνει φιγούρες, χώρο και κίνηση, και μετά τα διορθώνεις με το χέρι.</p><textarea id="aiText" class="write" placeholder="Π.χ. Ο Νίκος μπαίνει από την πόρτα και περπατάει ως το τραπέζι όπου κάθεται η Μαρία. Η κάμερα τον ακολουθεί από πίσω και καταλήγει σε over the shoulder πάνω της. 8 δευτερόλεπτα, 35mm.">${Xe(e??t)}</textarea>`+(i?"":'<div class="fld"><span>Κλειδί Claude API</span><input id="aiKey" class="write" type="password" autocomplete="off" placeholder="sk-ant-..."><p class="hint">Μένει μόνο σε αυτή τη συσκευή. Το φτιάχνεις στο console.anthropic.com, στο API keys.</p></div>')+(n?`<p class="err">${Xe(n)}</p>`:"")+`<div class="foot">${i?'<button class="pill" data-a="ai-key">Άλλαξε κλειδί</button>':""}<div class="grow"></div><button class="pill" data-a="modal-close">Κλείσιμο</button><button class="pill main" data-a="ai-run" id="aiRun">${rt.spark}<span>Στήσε τη σκηνή</span></button></div>`)}async function $v(){var s,r;const n=(((s=Ve.querySelector("#aiText"))==null?void 0:s.value)||"").trim(),t=(((r=Ve.querySelector("#aiKey"))==null?void 0:r.value)||"").trim();t&&Ru(t);const e=Au();if(!n)return br("Γράψε πρώτα τη σκηνή.");if(!e)return br("Βάλε το κλειδί Claude API.");try{localStorage.setItem("tml_previz_ai_text",n)}catch{}const i=Pt("aiRun");i.disabled=!0,i.innerHTML='<span class="spin"></span><span>Στήνω τη σκηνή, ως ένα λεπτό…</span>';try{const{project:a,notes:o}=await Rv(e,n,ut());Dt.replace(a),sn(),K.sel=null,K.frame=!1,K.time=0,K.playing=!0;const c=a.figures[0];yr(c.x,.9,c.z),Ue("sel"),o&&on(`<h2>Έτοιμη η σκηνή</h2><p class="note">${Xe(o)}</p><p class="hint">Δεν σου κάνει; Πάτα Αναίρεση και γυρνάς εκεί που ήσουν.</p><div class="foot"><div class="grow"></div><button class="pill" data-a="ai">Γράψ' το αλλιώς</button><button class="pill main" data-a="modal-close">Να το δω</button></div>`)}catch(a){Ve.hidden||br(a instanceof Error?a.message:"Κάτι πήγε στραβά. Δοκίμασε ξανά.")}}function Ou(){const n=(t,e,i)=>`<div class="step"><i>${t}</i><div><b>${e}</b><p>${i}</p></div></div>`;on("<h2>Πώς δουλεύει</h2>"+n(1,"Στήσε τη σκηνή","Σύρε τις φιγούρες με το δάχτυλο. Πάτα μία για στάση, ύψος, περιστροφή ή για να περπατήσει ως ένα σημείο.")+n(2,"Διάλεξε κάτι έτοιμο","Στα Έτοιμα (το ραβδάκι) έχει κινήσεις κάμερας όπως orbit, dolly, crane, vertigo, και ολόκληρες σκηνές όπως διάλογος, walk and talk, καταδίωξη.")+n(3,"Ή φτιάξ'τη δική σου","Γύρνα τη Director view, διάλεξε χρόνο στο timeline και πάτα Keyframe. Με το Κάδρο φακού βλέπεις ό,τι γράφει η κάμερα.")+n(4,"Ή κράτα την κάμερα στο χέρι","Στο κουμπί Κάμερα, πάτα Κάμερα στο χέρι: γυρνάς το κινητό, βλέπεις τη σκηνή μέσα από τον φακό και με το REC η κίνησή σου γίνεται keyframes.")+n(5,"Ή γράψ'την με λόγια","Στο Σκηνή με AI περιγράφεις τη σκηνή και το Claude στήνει φιγούρες, χώρο και κίνηση κάμερας. Θέλει ένα κλειδί Claude API.")+n(6,"Πάρε το prompt","Το Prompt γράφει στα αγγλικά την κίνηση της κάμερας και των χαρακτήρων, έτοιμο για Seedance.")+'<div class="foot"><div class="grow"></div><button class="pill main" data-a="modal-close">Πάμε</button></div>')}let Os=!1;try{Os=localStorage.getItem("tml_previz_short")==="1"}catch{}let li="all",dd=!1;function Ho(){var c;const n=ut(),t=us(n);li!=="all"&&li>=t.length&&(li="all");const e=li==="all"?n:Va(n,li),i=Lr(e,{short:Os}),s=Eu(e),r=((c=n.shot.videoRef)==null?void 0:c.trim())||"@Video1",a=(l,h,u,d)=>`<label class="refrow"><span>${l}</span><input class="write" data-ref="${h}" value="${Xe(u||"")}" placeholder="${d}" autocomplete="off" autocapitalize="off"></label>`;on("<h2>Prompt</h2>"+Le("p-short",[{v:"1",t:"Σύντομο"},{v:"0",t:"Αναλυτικό"}],Os?"1":"0")+(t.length>1?Le("p-shot",[{v:"all",t:"Όλο το μοντάζ"},...t.map((l,h)=>({v:h,t:`Πλάνο ${h+1}`}))],li):"")+`<p class="hint">${Os?`Για όταν ανεβάζεις το βίντεο reference ως ${Xe(r)}: το βίντεο κρατάει κίνηση και χρόνο, το κείμενο μόνο ονομάζει.`:`Πλήρης περιγραφή, και για όταν δουλεύεις χωρίς reference. Το βίντεο ανεβαίνει ως ${Xe(r)}.`}</p>`+(s.length?`<div class="check warn"><b>Έλεγχος πριν το generation</b><ul>${s.map(l=>`<li>${Xe(l)}</li>`).join("")}</ul></div>`:'<div class="check ok"><b>Έλεγχος: δεν βρήκα κάτι που να χαλάει το generation.</b></div>')+`<textarea id="promptText" readonly spellcheck="false">${Xe(i)}</textarea><details id="refs"${dd?" open":""}><summary>References: ποιος είναι ποιος</summary><div class="in"><p class="hint">Γράψε το tag που έχει κάθε αρχείο που ανεβάζεις (π.χ. @Image1). Το prompt λέει στο μοντέλο τι ρόλο έχει το καθένα.</p>`+a("Βίντεο κίνησης","videoRef",n.shot.videoRef,"@Video1")+n.figures.map(l=>a(`Φιγούρα ${l.label}`,`fig:${l.id}`,l.ref,"@Image1")).join("")+a("Χώρος","locRef",n.shot.locRef,"@Image2")+a("Μουσική","audioRef",n.shot.audioRef,"@Audio1")+`<textarea class="write small" data-ref="look" placeholder="Look σε 2 με 3 λέξεις κλειδιά, στα αγγλικά. Π.χ. moody neon night, 35mm film grain">${Xe(n.shot.look||"")}</textarea></div></details><div class="foot"><button class="pill" data-a="export">${rt.down}<span>Export βίντεο</span></button><button class="pill" data-a="approve">${rt.check}<span>Σωστό πλάνο</span></button><div class="grow"></div><button class="pill" data-a="modal-close">Κλείσιμο</button><button class="pill main" data-a="copy" id="copyBtn">${rt.copy}<span>Αντιγραφή</span></button></div>`);const o=Ve.querySelector("#refs");o.addEventListener("toggle",()=>dd=o.open),o.addEventListener("change",l=>{const h=l.target,u=h.dataset.ref;if(!u)return;const d=h.value.trim();Dt.commit(g=>{if(u.startsWith("fig:")){const M=g.figures.find(f=>f.id===u.slice(4));M&&(M.ref=d)}else(u==="videoRef"||u==="locRef"||u==="audioRef"||u==="look")&&(g.shot[u]=d)});const p=Ve.querySelector("#promptText");p&&(p.value=Lr(li==="all"?ut():Va(ut(),li),{short:Os}))})}async function Aa(n){try{await navigator.clipboard.writeText(n)}catch{const t=document.createElement("textarea");t.value=n,document.body.appendChild(t),t.select(),document.execCommand("copy"),t.remove()}}let Ht=null;function _c(){if(!Ht)return;const n=ut();Pt("liveLens").innerHTML=`${rt.lens}<span>${n.shot.lens}mm</span>`,Pt("liveRec").classList.toggle("on",Ht.rec),Pt("liveRec").innerHTML=`<span>${Ht.rec?"Στοπ":"REC"}</span>`,Pt("liveInfo").innerHTML=Ht.rec?`<b>● REC</b> ${Ys(K.time,n.shot.fps)} / ${Ys(n.shot.duration,n.shot.fps)}`:"Γύρνα το κινητό για να κοιτάξεις, περπάτα με τον αντίχειρα.<br>Οριζόντια το κινητό, η εικόνα μεγαλώνει."}async function Xv(){var t;if(!Zh.supported())return be("Θέλει κινητό ή tablet με γυροσκόπιο");const n=new Zh;if(K.playing=!1,!await n.start(pe(ut(),K.time)))return be("Χρειάζεται άδεια για την κίνηση του κινητού. Δοκίμασε ξανά και πάτα Αποδοχή.");Ht={cam:n,rec:!1,take:[],lock:null},K.sel=null,K.camPanel=!1,K.view="shot";try{Ht.lock=await((t=navigator.wakeLock)==null?void 0:t.request("screen"))??null}catch{}Ue("sel"),_c(),setTimeout(()=>{Ht&&Ht.cam===n&&n.events===0&&(Wa(!1),be("Αυτή η συσκευή δεν δίνει κίνηση. Δοκίμασε από κινητό."))},1800)}function qv(){Ht&&(Ht.rec=!0,Ht.take=[],K.time=0,K.playing=!0,_c())}function Wa(n){var e;if(!Ht)return;const t=Ht;if(n&&t.rec&&t.take.length>4){const i=cv(t.take,ut().shot.fps);Dt.commit(s=>s.keys=i),be(`Γράφτηκε η κίνηση: ${i.length} keyframes. Αναίρεση αν δεν σου κάνει.`)}t.cam.stop(),(e=t.lock)==null||e.release(),Ht=null,K.playing=!1,K.time=0,K.view=zi.matches?"director":K.view,Ue("sel")}{const n=Pt("stick"),t=n.firstElementChild,e=i=>{if(!Ht)return;if(!i){Ht.cam.move.x=Ht.cam.move.y=0,t.style.transform="";return}const s=n.getBoundingClientRect();let r=(i.clientX-s.left-s.width/2)/(s.width/2),a=(i.clientY-s.top-s.height/2)/(s.height/2);const o=Math.hypot(r,a);o>1&&(r/=o,a/=o),Ht.cam.move.x=r,Ht.cam.move.y=-a,t.style.transform=`translate(${r*36}px, ${a*36}px)`};n.addEventListener("pointerdown",i=>{n.setPointerCapture(i.pointerId),e(i)}),n.addEventListener("pointermove",i=>{n.hasPointerCapture(i.pointerId)&&e(i)}),n.addEventListener("pointerup",()=>e(null)),n.addEventListener("pointercancel",()=>e(null));for(const[i,s]of[["liveUp",1],["liveDown",-1]]){const r=Pt(i);r.addEventListener("pointerdown",o=>{r.setPointerCapture(o.pointerId),Ht&&(Ht.cam.move.up=s)});const a=()=>Ht&&(Ht.cam.move.up=0);r.addEventListener("pointerup",a),r.addEventListener("pointercancel",a)}}const xc=vv({P:ut,ui:K,live:n=>Dt.live(n),end:()=>Dt.end(),commit:n=>Dt.commit(n),act:(n,t)=>Qs(n,t),select:n=>Bn(n),setTime:n=>Bi(n),toast:n=>be(n),redraw:()=>Ue("sel")});try{K.simple=zi.matches&&localStorage.getItem("tml_previz_mode")!=="full"}catch{K.simple=zi.matches}K.simple&&Dt.fresh&&(ut().shot.recipe={kind:"move",id:"orbit180",fig:"A",dist:1,high:0,turn:0,sig:""},ji(ut()));const Xl={now:!1};let ud=null;async function ma(n,t){var i;const e=n.map((s,r)=>new File([s],t[r],{type:s.type}));if(zi.matches&&((i=navigator.canShare)!=null&&i.call(navigator,{files:e})))try{await navigator.share({files:e});return}catch(s){if(s.name==="AbortError")return}for(const s of e){const r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=s.name,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),2e4),await new Promise(a=>setTimeout(a,250))}}let mi="beauty",Rn="all";const ql=()=>mi==="depth"?"-depth":mi==="pose"?"-pose":"",$a=()=>Rn==="all"?ut():Va(ut(),Rn);function Ra(){const n=us(ut()).length;Rn!=="all"&&Rn>=n&&(Rn="all");const t=$a(),{w:e,h:i}=Nr(t),s=mi==="depth"?"Χάρτης βάθους: άσπρο το κοντινό, μαύρο το μακρινό. Για εργαλεία με depth control.":mi==="pose"?"Οι φιγούρες ως σκελετός σε μαύρο φόντο. Για εργαλεία με pose control.":"Η Shot view καρέ καρέ, χωρίς τίποτα πάνω στο κάδρο. Το ανεβάζεις στο Seedance ως @Video1.";on("<h2>Export</h2>"+(n>1?Le("ex-target",[{v:"all",t:"Όλο το μοντάζ"},...Array.from({length:n},(r,a)=>({v:a,t:`Πλάνο ${a+1}`}))],Rn):"")+Le("ex-pass",[{v:"beauty",t:"Κανονικό"},{v:"depth",t:"Βάθος"},{v:"pose",t:"Σκελετός"}],mi)+`<p class="hint">${e} x ${i} · ${me(t.shot.duration,1)} s · ${t.shot.fps} fps · ${Ks(t)} καρέ. ${s}</p><button class="pill main wide" data-a="ex-video">${rt.film}<span>Βίντεο reference (MP4)</span></button>`+(n>1&&Rn==="all"?`<button class="pill wide" data-a="ex-each">${rt.film}<span>Κάθε πλάνο χωριστά: ${n} MP4</span></button>`:"")+`<div class="fld"><span>Καρέ σε PNG</span><div class="row wrap"><button class="pill" data-a="ex-frame" data-v="start">${rt.image}<span>Start frame</span></button><button class="pill" data-a="ex-frame" data-v="end">${rt.image}<span>End frame</span></button>${n>1&&Rn==="all"?`<button class="pill" data-a="ex-frame" data-v="shots">${rt.image}<span>Πρώτο καρέ κάθε πλάνου</span></button>`:""}</div></div><div class="fld"><span>Storyboard σε μία εικόνα</span><div class="row wrap"><button class="pill" data-a="ex-grid" data-v="one">${rt.grid}<span>${n>1&&Rn==="all"?"Ένα καρέ ανά πλάνο":"Αρχή, μέση, τέλος"}</span></button><button class="pill" data-a="ex-grid" data-v="pairs">${rt.grid}<span>Start και end</span></button></div></div><div class="fld"><span>Αρχείο σκηνής</span><div class="row wrap"><button class="pill" data-a="ex-project">${rt.down}<span>Αποθήκευση</span></button><button class="pill" data-a="ex-open">${rt.folder}<span>Άνοιγμα αρχείου</span></button></div></div><div class="foot"><div class="grow"></div><button class="pill" data-a="modal-close">Κλείσιμο</button></div>`)}let Pi=[];async function fd(n=!1){const t=n?us(ut()).map((r,a)=>({p:Va(ut(),a),name:`previz-shot-${a+1}${ql()}.mp4`})):[{p:$a(),name:`previz-${Rn==="all"?"reference":`shot-${Rn+1}`}${ql()}.mp4`}];if(!await yu(t[0].p))return on('<h2>Export</h2><p class="big">Αυτός ο browser δεν γράφει MP4.</p><p class="hint">Θέλει Chrome, Edge ή Safari 16.4 και νεότερο. Τα καρέ PNG και το αρχείο σκηνής δουλεύουν παντού.</p><div class="foot"><div class="grow"></div><button class="pill main" data-a="export">Πίσω</button></div>');K.playing=!1,eo.stop(),Xl.now=!1,ud=null,Pi=[],Ui(),on('<h2>Γράφω το βίντεο</h2><div class="bar"><i id="exBar"></i></div><p class="hint" id="exTxt">Ξεκινάω…</p><p class="hint">Κράτα την οθόνη ανοιχτή μέχρι να τελειώσει.</p><div class="foot"><div class="grow"></div><button class="pill" data-a="ex-stop">Άκυρο</button></div>');const e=performance.now(),i=t.reduce((r,a)=>r+Ks(a.p),0);let s=0;try{for(const[o,c]of t.entries()){const l=await uv(Vt,c.p,h=>{const u=document.getElementById("exBar");u&&(u.style.width=`${(s+h)/i*100}%`);const d=document.getElementById("exTxt");d&&(d.textContent=`${t.length>1?`Πλάνο ${o+1} από ${t.length} · `:""}Καρέ ${s+h} από ${i}`)},Xl,mi);s+=Ks(c.p),Pi.push({blob:l,name:c.name})}ud=Pi[0];const r=Math.round((performance.now()-e)/1e3),a=Pi.reduce((o,c)=>o+c.blob.size,0)/1048576;on(`<h2>${t.length>1?`Έτοιμα ${t.length} βίντεο`:"Έτοιμο το βίντεο"}</h2><video class="preview" src="${URL.createObjectURL(Pi[0].blob)}" controls loop muted playsinline autoplay></video><p class="hint">${i} καρέ · ${me(a,1)} MB · γράφτηκε σε ${r} s${t.length>1?" · η προεπισκόπηση δείχνει το πρώτο πλάνο":""}</p><div class="foot"><div class="grow"></div><button class="pill" data-a="export">Πίσω</button><button class="pill main" data-a="ex-save">${rt.down}<span>Αποθήκευση</span></button></div>`)}catch(r){const a=r.message;a==="stopped"?Ra():on(`<h2>Export</h2><p class="big">Το βίντεο δεν γράφτηκε.</p><p class="hint">${a==="order"||a==="encode"?"Ο κωδικοποιητής αυτής της συσκευής έδωσε κάτι που δεν διαβάζεται.":"Η συσκευή δεν άντεξε την κωδικοποίηση."} Δοκίμασε μικρότερη διάρκεια ή από υπολογιστή.</p><div class="foot"><div class="grow"></div><button class="pill main" data-a="export">Πίσω</button></div>`)}dn=!0}Pt("audioIn").addEventListener("change",async n=>{var i;const t=n.target,e=(i=t.files)==null?void 0:i[0];if(t.value="",!!e){be("Διαβάζω το τραγούδι…");try{Me={track:await mv(e),offset:0},no(),Is(),be(`${Me.track.bpm} bpm. Τα beats φαίνονται στο timeline.`)}catch{be("Αυτό το αρχείο ήχου δεν διαβάζεται")}}});Pt("fileIn").addEventListener("change",async n=>{var i;const t=n.target,e=(i=t.files)==null?void 0:i[0];if(t.value="",!!e)try{const s=JSON.parse(await e.text()),r=s&&s.v===1?fc(s):Qa(s,ut());if(!r)throw new Error("bad");Dt.replace(r),sn(),K.sel=null,K.time=0,Ue("sel"),be("Άνοιξε η σκηνή. Η Αναίρεση φέρνει την προηγούμενη.")}catch{be("Αυτό το αρχείο δεν είναι σκηνή του Roar3D")}});function Yv(n){let t="";for(const e of new TextEncoder().encode(n))t+=String.fromCharCode(e);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Kv(n){const t=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder().decode(Uint8Array.from(t,e=>e.charCodeAt(0)))}const pd=()=>`${location.origin}${location.pathname}#p=${Yv(JSON.stringify(ut()))}`;function ku(){const n=/^#(p|ai)=(.+)$/.exec(location.hash);if(!n)return!1;history.replaceState(null,"",location.pathname+location.search);try{const t=JSON.parse(Kv(n[2])),e=n[1]==="p"?fc(t):Qa(t,ut());if(!e)throw new Error("bad");Dt.replace(e),K.sel=null,K.frame=!1,K.time=0,K.playing=!0;const i=e.figures[0];i&&yr(i.x,.9,i.z),Ue("sel");const s=n[1]==="ai"&&typeof t.notes=="string"?t.notes:"Άνοιξε η σκηνή από το link.";on(`<h2>Νέα σκηνή</h2><p class="note">${Xe(s)}</p><p class="hint">Θες αυτό που είχες πριν; Πάτα Αναίρεση.</p><div class="foot"><div class="grow"></div><button class="pill main" data-a="modal-close">Να το δω</button></div>`)}catch{be("Το link της σκηνής δεν διαβάζεται")}return!0}window.addEventListener("hashchange",ku);function Zv(){let n="";try{n=localStorage.getItem("tml_previz_ai_text")||""}catch{}on(`<h2>Σωστό πλάνο</h2><p class="hint">Γράψε με δυο λόγια τι είναι το πλάνο και τι σου αρέσει σε αυτό. Αντιγράφεται μαζί με τη σκηνή, το επικολλάς στο Claude και γίνεται παράδειγμα για τις επόμενες σκηνές.</p><textarea id="apText" class="write" placeholder="Π.χ. Έτσι θέλω το over the shoulder: 50mm, κοντά στον ώμο, η κάμερα λίγο πιο χαμηλά από τα μάτια.">${Xe(n)}</textarea><div class="foot"><div class="grow"></div><button class="pill" data-a="modal-close">Κλείσιμο</button><button class="pill main" data-a="approve-copy">${rt.copy}<span>Αντιγραφή για το Claude</span></button></div>`)}async function Jv(){const n=Ve.querySelector("#promptText");if(!n)return;await Aa(n.value);const t=Pt("copyBtn");t.innerHTML=`${rt.copy}<span>Αντιγράφηκε</span>`,setTimeout(()=>t.innerHTML=`${rt.copy}<span>Αντιγραφή</span>`,1600)}let md=0;function be(n){let t=document.getElementById("toast");t||(t=document.createElement("div"),t.id="toast",document.body.appendChild(t)),t.textContent=n,t.classList.add("show"),clearTimeout(md),md=window.setTimeout(()=>t==null?void 0:t.classList.remove("show"),1400)}let is=null,Ai=null,Xa=0;Lu.addEventListener("pointerdown",n=>{var e;if(!Zs.contains(n.target)||n.target===Js)return;if(Xa++,Xa>1){Ai=null;return}const t=Vt.pick(n.clientX,n.clientY);if(t){const i=t.kind==="prop"?null:Ur(t.id),s=t.kind==="prop"?to(t.id):t.kind==="dest"?i==null?void 0:i.path:i,r=Vt.floorPoint(n.clientX,n.clientY);if(!s||!r)return;Vt.controls.enabled=!1,is={kind:t.kind,id:t.id,fx:r.x,fz:r.z,ox:s.x,oz:s.z,pid:n.pointerId},Zs.setPointerCapture(n.pointerId);const a={kind:t.kind==="prop"?"prop":"figure",id:t.id};((e=K.sel)==null?void 0:e.id)!==t.id&&Bn(a)}else Ai={x:n.clientX,y:n.clientY,t:performance.now(),pid:n.pointerId}},!0);Zs.addEventListener("pointermove",n=>{if(!is||n.pointerId!==is.pid)return;const t=Vt.floorPoint(n.clientX,n.clientY);if(!t)return;const e=is,i=+Kt(e.ox+t.x-e.fx,-19,19).toFixed(2),s=+Kt(e.oz+t.z-e.fz,-19,19).toFixed(2);Dt.live(o=>{const c=e.kind==="prop"?null:o.figures.find(h=>h.id===e.id),l=e.kind==="prop"?o.props.find(h=>h.id===e.id):e.kind==="dest"?c==null?void 0:c.path:c;l&&(l.x=i,l.z=s)});const r=e.kind==="prop"?null:Ur(e.id),a=document.getElementById("pinfo");r!=null&&r.path&&a&&(a.textContent=`${me(os(r),1)} m · ${me(os(r)/Math.max(.1,r.path.t1-r.path.t0),1)} m/s`)});const zu=n=>{Xa=Math.max(0,Xa-1),is&&n.pointerId===is.pid&&(is=null,Vt.controls.enabled=!0,Dt.end()),Ai&&n.pointerId===Ai.pid&&(n.type==="pointerup"&&Math.hypot(n.clientX-Ai.x,n.clientY-Ai.y)<6&&performance.now()-Ai.t<350&&K.sel&&Bn(null),Ai=null)};window.addEventListener("pointerup",zu);window.addEventListener("pointercancel",zu);Js.addEventListener("click",()=>Qs("view","shot"));window.addEventListener("keydown",n=>{const t=n.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;const e=n.metaKey||n.ctrlKey;if(e&&n.key.toLowerCase()==="z")return n.preventDefault(),n.shiftKey?Dt.redo():Dt.undo();if(e&&n.key.toLowerCase()==="y")return Dt.redo();if(n.key===" ")return n.preventDefault(),Qs("play",void 0);if(n.key.toLowerCase()==="k")return Fu();if(n.key==="Escape")return Ve.hidden?Bn(null):sn();if((n.key==="Delete"||n.key==="Backspace")&&K.sel)return Qs("del",void 0)});function Go(n,t){const e=n.getBoundingClientRect();return{x:e.left-t.left,y:e.top-t.top,w:e.width,h:e.height}}function Vo(n,t){let e=n.w,i=e/t;return i>n.h&&(i=n.h,e=i*t),{x:n.x+(n.w-e)/2,y:n.y+(n.h-i)/2,w:e,h:i}}const Wo=n=>n.offsetParent!==null&&n.clientWidth>0;let gd=0,_d=0,xd=performance.now();function Qv(){const n=Lu.getBoundingClientRect(),t=Math.round(n.width),e=Math.round(n.height);(t!==gd||e!==_d)&&(Vt.setSize(t,e),gd=t,_d=e,Iu()),Vt.clearAll(t,e);const i=Fs();Vt.syncScene(ut(),K.sel&&K.sel.kind!=="key"?K.sel.id:null,K.time);const s=Ht?Ht.cam.state(ut().shot.lens):pe(ut(),K.time,!0);if(wa(Vt.shotCam,s,i),K.simple&&!Ht&&(xc.draw(),Pt("sBar").firstElementChild.style.width=`${K.time/ut().shot.duration*100}%`),Vt.syncCurrent(s,i),Wo(Zs)){const r=Go(Zs,n),a=Vt.dirCam;if(K.frame){const o=Vo(r,i);Vt.draw(a,r,e,!0),a.fov=xi(Du(),i),a.aspect=i,a.updateProjectionMatrix(),Vt.helpersOn(!1),Vt.draw(a,o,e),Vt.dirRect={x:o.x+n.left,y:o.y+n.top,w:o.w,h:o.h}}else a.fov=50,a.aspect=r.w/Math.max(1,r.h),a.updateProjectionMatrix(),Vt.helpersOn(!0),Vt.draw(a,r,e),Vt.dirRect={x:r.x+n.left,y:r.y+n.top,w:r.w,h:r.h}}if(Wo(od)){const r=Go(od,n);Vt.draw(Vt.shotCam,r,e,!0),Vt.draw(Vt.shotCam,Vo(r,i),e)}if(Wo(Js)&&zi.matches){const r=Go(Js,n);Vt.draw(Vt.shotCam,r,e,!0),Vt.draw(Vt.shotCam,Vo(r,i),e)}}function Bu(n){const t=Math.min(.1,(n-xd)/1e3);if(xd=n,Ht){if(Ht.cam.update(t),Ht.rec){const e=Ht.take[Ht.take.length-1];(!e||K.time-e.t>=.08)&&Ht.take.push({t:K.time,s:Ht.cam.state(ut().shot.lens)}),Pt("liveInfo").innerHTML=`<b>● REC</b> ${Ys(K.time,ut().shot.fps)} / ${Ys(ut().shot.duration,ut().shot.fps)}`,K.time+t>=ut().shot.duration&&(Ht.take.push({t:ut().shot.duration,s:Ht.cam.state(ut().shot.lens)}),Wa(!0))}dn=!0}if(K.playing){let e=K.time+t;const i=ut().shot.duration;e>=i&&(K.loop&&!Ht?e=e%i:(e=i,K.playing=!1,Ui())),K.time=e,gc(),Pt("shotInfo").textContent=`${Math.round(pe(ut(),e).lens)}mm · ${ut().shot.aspect}`,dn=!0}eo.sync(Me?Me.track:null,K.playing,K.time+((Me==null?void 0:Me.offset)||0)),Vt.controls.update()&&(dn=!0),dn&&(dn=!1,Qv()),requestAnimationFrame(Bu)}Vt.controls.addEventListener("change",()=>dn=!0);window.addEventListener("resize",()=>{dn=!0,Ue("sel")});zi.addEventListener("change",()=>Ue("sel"));Dx();Ue("init");const jv=ku();try{!jv&&!K.simple&&!localStorage.getItem("tml_previz_seen")&&(localStorage.setItem("tml_previz_seen","1"),Ou())}catch{}requestAnimationFrame(Bu);window.previz={store:Dt,ui:K,world:Vt,buildPrompt:()=>Lr(ut()),live:()=>Ht,plan:(n,t)=>xc.toScreen(n,t)};var vd;("serviceWorker"in navigator&&location.protocol==="https:"||location.hostname==="localhost")&&((vd=navigator.serviceWorker)==null||vd.register("../previz-sw.js",{scope:"./"}).then(()=>navigator.serviceWorker.ready).then(n=>{var e;const t=performance.getEntriesByType("resource").map(i=>i.name).filter(i=>i.startsWith(location.origin));(e=n.active)==null||e.postMessage({cache:[location.href,...t]})}).catch(()=>{}));
