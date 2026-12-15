var fc=0,No=1,pc=2;var Ds=1,mc=2,Yi=3,ii=0,Oe=1,wn=2,xi=0,$i=1,Uo=2,Fo=3,Oo=4,gc=5;var vi=100,_c=101,xc=102,vc=103,yc=104,Mc=200,Sc=201,bc=202,Tc=203,Bo=204,zo=205,Ac=206,wc=207,Ec=208,Rc=209,Cc=210,Ic=211,Pc=212,Lc=213,Dc=214,Sr=0,br=1,Tr=2,zi=3,Ar=4,wr=5,Er=6,Rr=7,ko=0,Nc=1,Uc=2,En=0,Go=1,Vo=2,Ho=3,Wo=4,Xo=5,qo=6,Yo=7;var $o=300,yi=301,Zi=302,aa=303,oa=304,Cr=1e3,Mn=1001,Ir=1002,Se=1003,Fc=1004;var Ns=1005;var Ue=1006,la=1007;var Vn=1008;var Ye=1009,Zo=1010,Jo=1011,Ji=1012,ca=1013,fn=1014,pn=1015,mn=1016,ha=1017,ua=1018,Mi=1020,Ko=35902,jo=35899,Qo=1021,tl=1022,gn=1023,Bn=1026,Hn=1027,el=1028,da=1029,si=1030,fa=1031;var pa=1033,Us=33776,Fs=33777,Os=33778,Bs=33779,ma=35840,ga=35841,_a=35842,xa=35843,va=36196,ya=37492,Ma=37496,Sa=37488,ba=37489,zs=37490,Ta=37491,Aa=37808,wa=37809,Ea=37810,Ra=37811,Ca=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Na=37817,Ua=37818,Fa=37819,Oa=37820,Ba=37821,za=36492,ka=36494,Ga=36495,Va=36283,Ha=36284,ks=36285,Wa=36286;var fs=2300,Pr=2301,yr=2302,Eo=2303,Ro=2400,Co=2401,Io=2402;var Oc=3200;var nl=0,Bc=1,Wn="",We="srgb",ps="srgb-linear",ms="linear",Zt="srgb";var Mr=7680;var zc=519,kc=512,Gc=513,Vc=514,il=515,Hc=516,Wc=517,sl=518,rl=519,Xc=35044;var al="300 es",tn=2e3,gs=2001;function lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qc(){let i=_s("canvas");return i.style.display="block",i}var kl={},ki=null;function ol(...i){let t="THREE."+i.shift();ki?ki("log",t,...i):console.log(t,...i)}function Yc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=Yc(i);let t="THREE."+i.shift();if(ki)ki("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=Yc(i);let t="THREE."+i.shift();if(ki)ki("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ls(...i){let t=i.join(" ");t in kl||(kl[t]=!0,Rt(...i))}function $c(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zc={[Sr]:Sr,[Tr]:Er,[Ar]:Ar,[zi]:wr,[br]:br,[Er]:Tr,[Rr]:Rr,[wr]:zi},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=1234567,cs=Math.PI/180,Gi=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function ll(i,t){return(i%t+t)%t}function hu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function uu(i,t,e){return i!==t?(e-i)/(t-i):0}function hs(i,t,e){return(1-e)*i+e*t}function du(i,t,e,n){return hs(i,t,1-Math.exp(-e*n))}function fu(i,t=1){return t-Math.abs(ll(i,t*2)-t)}function pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _u(i,t){return i+Math.random()*(t-i)}function xu(i){return i*(.5-Math.random())}function vu(i){i!==void 0&&(Gl=i);let t=Gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yu(i){return i*cs}function Mu(i){return i*Gi}function Su(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tu(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jc(i,t){if(t.constructor===Float32Array)return i;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kc(i,t){if(t.constructor===Float32Array)return i;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ri={DEG2RAD:cs,RAD2DEG:Gi,generateUUID:Ki,clamp:zt,euclideanModulo:ll,mapLinear:hu,inverseLerp:uu,lerp:hs,damp:du,pingpong:fu,smoothstep:pu,smootherstep:mu,randInt:gu,randFloat:_u,randFloatSpread:xu,seededRandom:vu,degToRad:yu,radToDeg:Mu,isPowerOfTwo:Su,ceilPowerOfTwo:bu,floorPowerOfTwo:cl,setQuaternionFromProperEuler:Tu,normalize:Kc,denormalize:Jc},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*x;m<0&&(u=-u,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);p=Math.sin(p*M)/A,o=Math.sin(o*M)/A,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+x*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+x*o;let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-o*f,t[e+2]=l*g+h*f+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new L,Vl=new bn,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],A=s[4],S=s[7],w=s[2],E=s[5],_=s[8];return r[0]=a*x+o*M+c*w,r[3]=a*m+o*A+c*E,r[6]=a*p+o*S+c*_,r[1]=l*x+h*M+d*w,r[4]=l*m+h*A+d*E,r[7]=l*p+h*S+d*_,r[2]=u*x+f*M+g*w,r[5]=u*m+f*A+g*E,r[8]=u*p+f*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ro.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ro=new Lt,Hl=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Au(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:t,whitePoint:n,transfer:ms,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var Ht=Au();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,Lr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=_s("canvas")),Ai.width=t.width,Ai.height=t.height;let s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wu=0,Vi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var Eu=0,oo=new L,Fe=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Ue,a=Vn,o=gn,c=Ye,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Ki(),this.name="",this.source=new Vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$o)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case Ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case Ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=$o;Fe.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,S=(f+1)/2,w=(p+1)/2,E=(h+u)/4,_=(d+x)/4,b=(g+m)/4;return A>S&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=_/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dr=class extends Sn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Dr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xs=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Cu)}lookAt(t,e,n){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Yn.crossVectors(n,Ve),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Yn.crossVectors(n,Ve)),Yn.normalize(),tr.crossVectors(Ve,Yn),s[0]=Yn.x,s[4]=tr.x,s[8]=Ve.x,s[1]=Yn.y,s[5]=tr.y,s[9]=Ve.y,s[2]=Yn.z,s[6]=tr.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],A=n[7],S=n[11],w=n[15],E=s[0],_=s[4],b=s[8],N=s[12],C=s[1],U=s[5],F=s[9],G=s[13],I=s[2],H=s[6],q=s[10],V=s[14],Q=s[3],W=s[7],J=s[11],tt=s[15];return r[0]=a*E+o*C+c*I+l*Q,r[4]=a*_+o*U+c*H+l*W,r[8]=a*b+o*F+c*q+l*J,r[12]=a*N+o*G+c*V+l*tt,r[1]=h*E+d*C+u*I+f*Q,r[5]=h*_+d*U+u*H+f*W,r[9]=h*b+d*F+u*q+f*J,r[13]=h*N+d*G+u*V+f*tt,r[2]=g*E+x*C+m*I+p*Q,r[6]=g*_+x*U+m*H+p*W,r[10]=g*b+x*F+m*q+p*J,r[14]=g*N+x*G+m*V+p*tt,r[3]=M*E+A*C+S*I+w*Q,r[7]=M*_+A*U+S*H+w*W,r[11]=M*b+A*F+S*q+w*J,r[15]=M*N+A*G+S*V+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],M=c*f-l*u,A=o*f-l*d,S=o*u-c*d,w=a*f-l*h,E=a*u-c*h,_=a*d-o*h;return e*(x*M-m*A+p*S)-n*(g*M-m*w+p*E)+s*(g*A-x*w+p*_)-r*(g*S-x*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=e*o-n*a,A=e*c-s*a,S=e*l-r*a,w=n*c-s*o,E=n*l-r*o,_=s*l-r*c,b=h*x-d*g,N=h*m-u*g,C=h*p-f*g,U=d*m-u*x,F=d*p-f*x,G=u*p-f*m,I=M*G-A*F+S*U+w*C-E*N+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return t[0]=(o*G-c*F+l*U)*H,t[1]=(s*F-n*G-r*U)*H,t[2]=(x*_-m*E+p*w)*H,t[3]=(u*E-d*_-f*w)*H,t[4]=(c*C-a*G-l*N)*H,t[5]=(e*G-s*C+r*N)*H,t[6]=(m*S-g*_-p*A)*H,t[7]=(h*_-u*S+f*A)*H,t[8]=(a*F-o*C+l*b)*H,t[9]=(n*C-e*F-r*b)*H,t[10]=(g*E-x*S+p*M)*H,t[11]=(d*S-h*E-f*M)*H,t[12]=(o*N-a*U-c*b)*H,t[13]=(e*U-n*N+s*b)*H,t[14]=(x*A-g*w-m*M)*H,t[15]=(h*w-d*A+u*M)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,M=c*l,A=c*h,S=c*d,w=n.x,E=n.y,_=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+S)*w,s[2]=(g-A)*w,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(u+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+A)*_,s[9]=(m-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),c=wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let l=1/a,h=1/o,d=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===tn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===tn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===gs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wi=new L,cn=new re,Ru=new L(0,0,0),Cu=new L(1,1,1),Yn=new L,tr=new L,Ve=new L,Xl=new re,ql=new bn,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Hi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Iu=0,Yl=new L,Ei=new bn,Ln=new re,er=new L,ss=new L,Pu=new L,Lu=new bn,$l=new L(1,0,0),Zl=new L(0,1,0),Jl=new L(0,0,1),Kl={type:"added"},Du={type:"removed"},Ri={type:"childadded",child:null},lo={type:"childremoved",child:null},en=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Tn,n=new bn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Lt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ss,er,this.up):Ln.lookAt(er,ss,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nu={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},nr={h:0,s:0,l:0};function co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=ll(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=co(a,r,t+1/3),this.g=co(a,r,t),this.b=co(a,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return Ht.workingToColorSpace(Re.copy(this),t),Math.round(zt(Re.r*255,0,255))*65536+Math.round(zt(Re.g*255,0,255))*256+Math.round(zt(Re.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=We){Ht.workingToColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(nr);let n=hs($n.h,nr.h,e),s=hs($n.s,nr.s,e),r=hs($n.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Wt;Wt.NAMES=jc;var vs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new L,Dn=new L,ho=new L,Nn=new L,Ci=new L,Ii=new L,jl=new L,uo=new L,fo=new L,po=new L,mo=new le,go=new le,_o=new le,jn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Dn.subVectors(n,e),ho.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(Dn),c=hn.dot(ho),l=Dn.dot(Dn),h=Dn.dot(ho),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Dn.subVectors(t,e),hn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),hn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ci.subVectors(s,n),Ii.subVectors(r,n),uo.subVectors(t,n);let c=Ci.dot(uo),l=Ii.dot(uo);if(c<=0&&l<=0)return e.copy(n);fo.subVectors(t,s);let h=Ci.dot(fo),d=Ii.dot(fo);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ci,a);po.subVectors(t,r);let f=Ci.dot(po),g=Ii.dot(po);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ii,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return jl.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(jl,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Ci,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),sr.subVectors(this.max,rs),Pi.subVectors(t.a,rs),Li.subVectors(t.b,rs),Di.subVectors(t.c,rs),Zn.subVectors(Li,Pi),Jn.subVectors(Di,Li),ci.subVectors(Pi,Di);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-ci.z,ci.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,ci.z,0,-ci.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-ci.y,ci.x,0];return!xo(e,Pi,Li,Di,sr)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Pi,Li,Di,sr))?!1:(rr.crossVectors(Zn,Jn),e=[rr.x,rr.y,rr.z],xo(e,Pi,Li,Di,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,ir=new Qn,Pi=new L,Li=new L,Di=new L,Zn=new L,Jn=new L,ci=new L,rs=new L,sr=new L,rr=new L,hi=new L;function xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),c=t.dot(hi),l=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ue=new L,ar=new Et,Uu=0,ke=class extends Sn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kc(t,this.array)}};var ys=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=new Qn,as=new L,vo=new L,Xi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(vo)),this.expandByPoint(as.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ou=0,Qe=new re,yo=new en,Ni=new L,He=new Qn,os=new Qn,ye=new L,Ce=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?Ms:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(He.min,os.min),He.expandByPoint(ye),ye.addVectors(He.max,os.max),He.expandByPoint(ye)):(He.expandByPoint(os.min),He.expandByPoint(os.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ye.fromBufferAttribute(o,l),c&&(Ni.fromBufferAttribute(t,l),ye.add(Ni)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new L,c[N]=new L;let h=new L,d=new L,u=new L,f=new Et,g=new Et,x=new Et,m=new L,p=new L;function M(N,C,U){l[N]=l[C]=l[U]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(F),o[N].add(m),o[C].add(m),o[U].add(m),c[N].add(p),c[C].add(p),c[U].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,C=A.length;N<C;++N){let U=A[N],F=U.start,G=U.count;for(let I=F,H=F+G;I<H;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new L,w=new L,E=new L,_=new L;function b(N){E.fromBufferAttribute(s,N),_.copy(E);let C=o[N];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(_,C);let F=w.dot(c[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,F)}for(let N=0,C=n.count;N<C;++N)l[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new ke(u,h,d)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=new L,Bu=new L,zu=new Lt,dn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mo.subVectors(n,e).cross(Bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zu.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ku=0,fi=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=$i,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fn=new L,So=new L,or=new L,lr=new L,Ss=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),lr.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=lr.dot(this.direction),c=-lr.dot(or),l=lr.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(So).addScaledVector(or,u),f}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,A=n.z-a.z,S=Math.abs(c),w=Math.abs(l),E=Math.abs(h),_,b,N,C,U,F,G,I,H,q,V,Q;if(S>=w&&S>=E?(N=c,F=d,H=g,Q=p,c>=0?(_=l,b=h,C=u,U=f,G=x,I=m,q=M,V=A):(_=h,b=l,C=f,U=u,G=m,I=x,q=A,V=M)):w>=E?(N=l,F=u,H=x,Q=M,l>=0?(_=h,b=c,C=f,U=d,G=m,I=g,q=A,V=p):(_=c,b=h,C=d,U=f,G=g,I=m,q=p,V=A)):(N=h,F=f,H=m,Q=A,h>=0?(_=c,b=l,C=d,U=u,G=g,I=x,q=p,V=M):(_=l,b=c,C=u,U=d,G=x,I=g,q=M,V=p)),N===0)return null;let W=_/N,J=b/N,tt=1/N,_t=C-W*F,Pt=U-J*F,$=G-W*H,pt=I-J*H,vt=q-W*Q,At=V-J*Q,mt=vt*pt-At*$,Ut=_t*At-Pt*vt,ce=$*Pt-pt*_t;if(s){if(mt<0||Ut<0||ce<0)return null}else if((mt<0||Ut<0||ce<0)&&(mt>0||Ut>0||ce>0))return null;let Ct=mt+Ut+ce;if(Ct===0)return null;let Jt=tt*(mt*F+Ut*H+ce*Q);return(Ct>0?Jt<0:Jt>0)?null:this.at(Jt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ql=new re,ui=new Ss,cr=new Xi,tc=new L,hr=new L,ur=new L,dr=new L,bo=new L,fr=new L,ec=new L,pr=new L,Ge=class extends en{constructor(t=new Ce,e=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(bo.fromBufferAttribute(d,t),a?fr.addScaledVector(bo,h):fr.addScaledVector(bo.sub(e),h))}e.add(fr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(cr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(cr,tc)===null||ui.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,w=A;S<w;S+=3){let E=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);s=mr(this,p,t,n,l,h,d,E,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=mr(this,a,t,n,l,h,d,M,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,w=A;S<w;S+=3){let E=S,_=S+1,b=S+2;s=mr(this,p,t,n,l,h,d,E,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,A=m+1,S=m+2;s=mr(this,a,t,n,l,h,d,M,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gu(i,t,e,n,s,r,a,o){let c;if(t.side===Oe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ii,o),c===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,hr),i.getVertexPosition(c,ur),i.getVertexPosition(l,dr);let h=Gu(i,t,e,n,hr,ur,dr,ec);if(h){let d=new L;jn.getBarycoord(ec,hr,ur,dr,d),s&&(h.uv=jn.getInterpolatedAttribute(s,o,c,l,d,new Et)),r&&(h.uv1=jn.getInterpolatedAttribute(r,o,c,l,d,new Et)),a&&(h.normal=jn.getInterpolatedAttribute(a,o,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};jn.getNormal(hr,ur,dr,u.normal),h.face=u,h.barycoord=d}return h}var Fr=class extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Se,h=Se,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=new Xi,Vu=new Et(.5,.5),gr=new L,pi=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],A=r[13],S=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-g,w-M).normalize(),s[1].setComponents(l+a,f+h,p+g,w+M).normalize(),s[2].setComponents(l+o,f+d,p+x,w+A).normalize(),s[3].setComponents(l-o,f-d,p-x,w-A).normalize(),n)s[4].setComponents(c,u,m,S).normalize(),s[5].setComponents(l-c,f-u,p-m,w-S).normalize();else if(s[4].setComponents(l-c,f-u,p-m,w-S).normalize(),e===tn)s[5].setComponents(l+c,f+u,p+m,w+S).normalize();else if(e===gs)s[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);let e=Vu.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gr.x=s.normal.x>0?t.max.x:t.min.x,gr.y=s.normal.y>0?t.max.y:t.min.y,gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=new re,Or=class i{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pi),n[s].setFromProjectionMatrix(nc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bs=class extends Fe{constructor(t=[],e=yi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mi=class extends Fe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends Fe{constructor(t,e,n=fn,s,r,a,o=Se,c=Se,l,h=Bn,d=1){if(h!==Bn&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ts=class extends zn{constructor(t,e=fn,n=yi,s,r,a=Se,o=Se,c,l=Bn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},As=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},An=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(x,m,p,M,A,S,w,E,_,b,N){let C=S/_,U=w/b,F=S/2,G=w/2,I=E/2,H=_+1,q=b+1,V=0,Q=0,W=new L;for(let J=0;J<q;J++){let tt=J*U-G;for(let _t=0;_t<H;_t++){let Pt=_t*C-F;W[x]=Pt*M,W[m]=tt*A,W[p]=I,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),d.push(_t/_),d.push(1-J/b),V+=1}}for(let J=0;J<b;J++)for(let tt=0;tt<_;tt++){let _t=u+tt+H*J,Pt=u+tt+H*(J+1),$=u+(tt+1)+H*(J+1),pt=u+(tt+1)+H*J;c.push(_t,Pt,pt),c.push(Pt,$,pt),Q+=6}o.addGroup(f,Q,N),f+=Q,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ws=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function M(){let S=new L,w=new L,E=0,_=(e-t)/n;for(let b=0;b<=r;b++){let N=[],C=b/r,U=C*(e-t)+t;for(let F=0;F<=s;F++){let G=F/s,I=G*c+o,H=Math.sin(I),q=Math.cos(I);w.x=U*H,w.y=-C*n+m,w.z=U*q,d.push(w.x,w.y,w.z),S.set(H,_,q).normalize(),u.push(S.x,S.y,S.z),f.push(G,1-C),N.push(g++)}x.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let C=x[N][b],U=x[N+1][b],F=x[N+1][b+1],G=x[N][b+1];(t>0||N!==0)&&(h.push(C,U,G),E+=3),(e>0||N!==r-1)&&(h.push(U,F,G),E+=3)}l.addGroup(p,E,0),p+=E}function A(S){let w=g,E=new Et,_=new L,b=0,N=S===!0?t:e,C=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;let U=g;for(let F=0;F<=s;F++){let I=F/s*c+o,H=Math.cos(I),q=Math.sin(I);_.x=N*q,_.y=m*C,_.z=N*H,d.push(_.x,_.y,_.z),u.push(0,C,0),E.x=H*.5+.5,E.y=q*.5*C+.5,f.push(E.x,E.y),g++}for(let F=0;F<s;F++){let G=w+F,I=U+F;S===!0?h.push(I,I+1,G):h.push(I+1,I,G),b+=3}l.addGroup(p,b,S===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new re;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(zt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Br=class extends Es{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ul(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ic=new L,sc=new L,To=new ul,Ao=new ul,wo=new ul,kn=class extends nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(sc.subVectors(s[0],s[1]).add(s[0]),l=sc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ic),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),To.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),Ao.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),wo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(To.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ao.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),wo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(To.calc(c),Ao.calc(c),wo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Hu(i,t){let e=1-i;return e*e*t}function Wu(i,t){return 2*(1-i)*i*t}function Xu(i,t){return i*i*t}function us(i,t,e,n){return Hu(i,t)+Wu(i,e)+Xu(i,n)}function qu(i,t){let e=1-i;return e*e*e*t}function Yu(i,t){let e=1-i;return 3*e*e*i*t}function $u(i,t){return 3*(1-i)*i*i*t}function Zu(i,t){return i*i*i*t}function ds(i,t,e,n,s){return qu(i,t)+Yu(i,e)+$u(i,n)+Zu(i,s)}var zr=class extends nn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ds(t,s.x,r.x,a.x,o.x),ds(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends nn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ds(t,s.x,r.x,a.x,o.x),ds(t,s.y,r.y,a.y,o.y),ds(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends nn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends nn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends nn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(us(t,s.x,r.x,a.x),us(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends nn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(us(t,s.x,r.x,a.x),us(t,s.y,r.y,a.y),us(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(rc(o,c.x,l.x,h.x,d.x),rc(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Br,CatmullRomCurve3:kn,CubicBezierCurve:zr,CubicBezierCurve3:kr,EllipseCurve:Es,LineCurve:Gr,LineCurve3:Vr,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Rs,SplineCurve:Wr});var Gn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let A=0;A<l;A++){let S=A*d-r;g.push(S,-M,0),x.push(0,0,1),m.push(A/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let A=M+l*p,S=M+l*(p+1),w=M+1+l*(p+1),E=M+1+l*p;f.push(A,S,E),f.push(S,w,E)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cs=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new L,u=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],A=p/n,S=a+A*o,w=t*Math.cos(S),E=Math.sqrt(t*t-w*w),_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let N=b/e,C=s+N*r;d.x=-E*Math.cos(C),d.y=w,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(N+_,1-A),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let A=h[p][M+1],S=h[p][M],w=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(A,S,E),(p!==n-1||c<Math.PI)&&f.push(S,w,E)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gi=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new L,f=new L,g=new L;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,S=(s+1)*x+m;c.push(p,M,S),c.push(M,A,S)}this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _i=class i extends Ce{constructor(t=new Rs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new Et,h=new L,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function x(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),M(),p()}function m(A){h=t.getPointAt(A/e,h);let S=a.normals[A],w=a.binormals[A];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,b=Math.sin(_),N=-Math.cos(_);c.x=N*S.x+b*w.x,c.y=N*S.y+b*w.y,c.z=N*S.z+b*w.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=e;A++)for(let S=1;S<=s;S++){let w=(s+1)*(A-1)+(S-1),E=(s+1)*A+(S-1),_=(s+1)*A+S,b=(s+1)*(A-1)+S;g.push(w,E,b),g.push(E,_,b)}}function M(){for(let A=0;A<=e;A++)for(let S=0;S<=s;S++)l.x=A/e,l.y=S/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ju[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ac(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ac(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ku(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Qc={clone:Si,merge:Ie},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xr=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qr=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yr=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ui(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _r(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$r=class extends ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ro,endingEnd:Ro}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Co:r=t,o=2*e-n;break;case Io:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Co:a=t,c=2*n-e;break;case Io:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,A=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+M*a[l+w]+A*a[c+w]+S*a[d+w];return r}},Zr=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Jr=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kr=class extends ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[l+g],m=a[c+g],p=f*u+g*2,M=d[p],A=d[p+1],S=t*u+g*2,w=h[S],E=h[S+1],_=ed(n,e,M,w,s);r[g]=th(_,x,A,E,m)}return r}};function th(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function td(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=th(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=td(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ui(e,this.TimeBufferType),this.values=Ui(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ui(t.times,Array),values:Ui(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_r(t.settings)&&(n.settings={inTangents:Ui(t.settings.inTangents,Array),outTangents:Ui(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fs:e=this.InterpolantFactoryMethodDiscrete;break;case Pr:e=this.InterpolantFactoryMethodLinear;break;case yr:e=this.InterpolantFactoryMethodSmooth;break;case Eo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return yr;case this.InterpolantFactoryMethodBezier:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_r(this.settings)&&(oc(this.settings.inTangents,t),oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_r(this.settings)&&(lc(this.settings.inTangents,t),lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){It("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){It("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&cu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){It("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=Pr;var ei=class extends qe{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=fs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};jr.prototype.ValueTypeName="color";var Qr=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="number";var ta=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Is=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends qe{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=fs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};ea.prototype.ValueTypeName="vector";var na=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eh=new na,ia=class{constructor(t){this.manager=t!==void 0?t:eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new L,vr=new bn,yn=new L,Ps=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xr,vr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,vr,yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xr,vr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,vr,yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Kn=new L,cc=new Et,hc=new Et,Ne=class extends Ps{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,cc,hc),e.subVectors(hc,cc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sa=class extends Ps{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fi=-90,Oi=1,qi=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Fi,Oi,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Fi,Oi,t,e);r.layers=this.layers,this.add(r);let a=new Ne(Fi,Oi,t,e);a.layers=this.layers,this.add(a);let o=new Ne(Fi,Oi,t,e);o.layers=this.layers,this.add(o);let c=new Ne(Fi,Oi,t,e);c.layers=this.layers,this.add(c);let l=new Ne(Fi,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fl="\\[\\]\\.:\\/",nd=new RegExp("["+fl+"]","g"),pl="[^"+fl+"]",id="[^"+fl.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",pl),rd=/(WCOD+)?/.source.replace("WCOD",id),ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),ld=new RegExp("^"+sd+rd+ad+od+"$"),cd=["material","materials","bones","map"],Po=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nd,"")}static parseTrackName(t){let e=ld.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;It("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Po;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);var uc=new re,Ls=class{constructor(t,e,n=0,s=1/0){this.ray=new Ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):It("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(t,e=!0,n=[]){return Lo(t,this,n,e),n.sort(dc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lo(t[s],this,n,e);return n.sort(dc),n}};function dc(i,t){return i.distance-t.distance}function Lo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Lo(r[a],t,e,!0)}}var Do=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ml(i,t,e,n){let s=hd(n);switch(e){case Qo:return i*t;case el:return i*t/s.components*s.byteLength;case da:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case fa:return i*t*2/s.components*s.byteLength;case tl:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case pa:return i*t*4/s.components*s.byteLength;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:case xa:return Math.max(i,16)*Math.max(t,8)/4;case ma:case _a:return Math.max(i,8)*Math.max(t,8)/2;case va:case ya:case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case zs:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case za:case ka:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Va:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ks:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hd(i){switch(i){case Ye:case Zo:return{byteLength:1,components:1};case Ji:case Jo:case mn:return{byteLength:2,components:1};case ha:case ua:return{byteLength:2,components:4};case fn:case ca:case pn:return{byteLength:4,components:1};case Ko:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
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
#endif`,_f=`uniform sampler2D dfgLUT;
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
}`,xf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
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
#endif`,Hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform float backgroundBlurriness;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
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
}`,wp=`#if DEPTH_PACKING == 3200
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
}`,Ep=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Gp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Hp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,Kp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:vd,alphahash_pars_fragment:yd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:bd,alphatest_pars_fragment:Td,aomap_fragment:Ad,aomap_pars_fragment:wd,batching_pars_vertex:Ed,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:kd,color_vertex:Gd,common:Vd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:$d,colorspace_pars_fragment:Zd,envmap_fragment:Jd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:uf,envmap_vertex:tf,fog_vertex:ef,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:af,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:df,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:_f,lights_fragment_begin:xf,lights_fragment_maps:vf,lights_fragment_end:yf,lightprobes_pars_fragment:Mf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Af,map_fragment:wf,map_pars_fragment:Ef,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:If,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:Nf,morphtarget_pars_vertex:Uf,morphtarget_vertex:Ff,normal_fragment_begin:Of,normal_fragment_maps:Bf,normal_pars_fragment:zf,normal_pars_vertex:kf,normal_vertex:Gf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:Yf,packing:$f,premultiplied_alpha_fragment:Zf,project_vertex:Jf,dithering_fragment:Kf,dithering_pars_fragment:jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:tp,shadowmap_pars_fragment:ep,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:op,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:xp,background_vert:vp,background_frag:yp,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:bp,cube_frag:Tp,depth_vert:Ap,depth_frag:wp,distance_vert:Ep,distance_frag:Rp,equirect_vert:Cp,equirect_frag:Ip,linedashed_vert:Pp,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Np,meshlambert_vert:Up,meshlambert_frag:Fp,meshmatcap_vert:Op,meshmatcap_frag:Bp,meshnormal_vert:zp,meshnormal_frag:kp,meshphong_vert:Gp,meshphong_frag:Vp,meshphysical_vert:Hp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:Yp,points_frag:$p,shadow_vert:Zp,shadow_frag:Jp,sprite_vert:Kp,sprite_frag:jp},ft={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ie([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ie([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ie([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ie([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ie([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ie([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ie([ft.points,ft.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ie([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ie([ft.common,ft.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ie([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ie([ft.sprite,ft.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Ie([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Ie([ft.lights,ft.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Cn.physical={uniforms:Ie([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Xa={r:0,b:0,g:0},Qp=new re,Th=new Lt;Th.set(-1,0,0,0,1,0,0,0,1);function tm(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let S=M.backgroundBlurriness>0;A=t.get(A,S)}return A}function g(M){let A=!1,S=f(M);S===null?m(a,o):S&&S.isColor&&(m(S,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,A){let S=f(A);S&&S.isCubeTexture?(l===void 0&&(l=new Ge(new An(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Si(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=Ht.getTransfer(S.colorSpace)!==Zt,(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ge(new Gn(2,2),new sn({name:"BackgroundMaterial",uniforms:Si(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(S.colorSpace)!==Zt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,A){M.getRGB(Xa,dl(i)),e.buffers.color.setClear(Xa.r,Xa.g,Xa.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:x,dispose:p}}function em(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,F,G,I,H){let q=!1,V=d(U,I,G,F);r!==V&&(r=V,l(r.object)),q=f(U,I,G,H),q&&g(U,I,G,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(U,F,G,I),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,F,G,I){let H=I.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let V=U.isInstancedMesh===!0?U.id:0,Q=q[V];Q===void 0&&(Q={},q[V]=Q);let W=Q[G.id];W===void 0&&(W={},Q[G.id]=W);let J=W[H];return J===void 0&&(J=u(c()),W[H]=J),J}function u(U){let F=[],G=[],I=[];for(let H=0;H<e;H++)F[H]=0,G[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,F,G,I){let H=r.attributes,q=F.attributes,V=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let tt=H[W],_t=q[W];if(_t===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),tt===void 0||tt.attribute!==_t||_t&&tt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function g(U,F,G,I){let H={},q=F.attributes,V=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let tt=q[W];tt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));let _t={};_t.attribute=tt,tt&&tt.data&&(_t.data=tt.data),H[W]=_t,V++}r.attributes=H,r.attributesNum=V,r.index=I}function x(){let U=r.newAttributes;for(let F=0,G=U.length;F<G;F++)U[F]=0}function m(U){p(U,0)}function p(U,F){let G=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;G[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),H[U]!==F&&(i.vertexAttribDivisor(U,F),H[U]=F)}function M(){let U=r.newAttributes,F=r.enabledAttributes;for(let G=0,I=F.length;G<I;G++)F[G]!==U[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function A(U,F,G,I,H,q,V){V===!0?i.vertexAttribIPointer(U,F,G,H,q):i.vertexAttribPointer(U,F,G,I,H,q)}function S(U,F,G,I){x();let H=I.attributes,q=G.getAttributes(),V=F.defaultAttributeValues;for(let Q in q){let W=q[Q];if(W.location>=0){let J=H[Q];if(J===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let tt=J.normalized,_t=J.itemSize,Pt=t.get(J);if(Pt===void 0)continue;let $=Pt.buffer,pt=Pt.type,vt=Pt.bytesPerElement,At=pt===i.INT||pt===i.UNSIGNED_INT||J.gpuType===ca;if(J.isInterleavedBufferAttribute){let mt=J.data,Ut=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ce=J.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ct=0;Ct<W.locationSize;Ct++)p(W.location+Ct,mt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)m(W.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ct=0;Ct<W.locationSize;Ct++)A(W.location+Ct,_t/W.locationSize,pt,tt,Ut*vt,(ce+_t/W.locationSize*Ct)*vt,At)}else{if(J.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)p(W.location+mt,J.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let mt=0;mt<W.locationSize;mt++)A(W.location+mt,_t/W.locationSize,pt,tt,_t*vt,_t/W.locationSize*mt*vt,At)}}else if(V!==void 0){let tt=V[Q];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(W.location,tt);break;case 3:i.vertexAttrib3fv(W.location,tt);break;case 4:i.vertexAttrib4fv(W.location,tt);break;default:i.vertexAttrib1fv(W.location,tt)}}}}M()}function w(){N();for(let U in n){let F=n[U];for(let G in F){let I=F[G];for(let H in I){let q=I[H];for(let V in q)h(q[V].object),delete q[V];delete I[H]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let G in F){let I=F[G];for(let H in I){let q=I[H];for(let V in q)h(q[V].object),delete q[V];delete I[H]}}delete n[U.id]}function _(U){for(let F in n){let G=n[F];for(let I in G){let H=G[I];if(H[U.id]===void 0)continue;let q=H[U.id];for(let V in q)h(q[V].object),delete q[V];delete H[U.id]}}}function b(U){for(let F in n){let G=n[F],I=U.isInstancedMesh===!0?U.id:0,H=G[I];if(H!==void 0){for(let q in H){let V=H[q];for(let Q in V)h(V[Q].object),delete V[Q];delete H[q]}delete G[I],Object.keys(G).length===0&&delete n[F]}}}function N(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function nm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function im(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ye&&_!==pn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Rt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:S,maxSamples:w,samples:E}}function sm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new dn,o=new Lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,A=M*4,S=p.clippingState||null;c.value=S,S=h(g,u,A,f);for(let w=0;w!==A;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=f;A!==x;++A,S+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Hs=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:xi});r.uniforms.tEquirect.value=e;let a=new Ge(s,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Ue),new qi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nh=256,rm=3,am=20,Ah=256,wh=16,om=3,lm=new L,cm=new Wt,Ya=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qi(1,10,null),this._boxMesh=new Ge(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=lm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(cm));let m=new qi(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nh,cl(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Zi?this._setSize(t.image.length===0?nh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ih(t,!1,!1),n=Math.log2(t)-rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ih(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===yi||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hm(),this._integrationMaterial=um());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-om)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ah*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ih(i,t,e){return new Hs(i,{minFilter:Vn,generateMipmaps:t,type:mn,colorSpace:ps,depthBuffer:e})}function Ws(i,t,e){return new sn({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:Oe,blending:xi,depthTest:!1,depthWrite:!1})}function hm(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ah}u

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
	`)}function um(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`)}function dm(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${am}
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
	`)}function sh(){return Ws("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rh(){return Ws("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===aa||f===oa)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Hs(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===aa||f===oa,x=f===yi||f===Zi;if(g||x){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ya(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new Ya(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===aa?u.mapping=yi:f===oa&&(u.mapping=Zi),u}function c(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function mm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,A=m.count>=65535?Ms:ys,S=new A(Math.ceil(M/3)*6,1),w=S.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,N=0;b<M;b+=3){let C=_[b+0],U=_[b+1],F=_[b+2];w[N++]=C,w[N++]=U,w[N++]=U,w[N++]=F,w[N++]=F,w[N++]=C}}else{p=m.version;for(let _=0,b=0;_<M;_+=3){let N=_+0,C=_+1,U=_+2;w[b++]=N,w[b++]=C,w[b++]=C,w[b++]=U,w[b++]=U,w[b++]=N}}S.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function gm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function _m(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xm(i,t,e){let n=new WeakMap,s=new le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*w*4*d),_=new xs(E,S,w,d);_.type=pn,_.needsUpdate=!0;let b=A*4;for(let C=0;C<d;C++){let U=m[C],F=p[C],G=M[C],I=S*w*4*C;for(let H=0;H<U.count;H++){let q=H*b;f===!0&&(s.fromBufferAttribute(U,H),E[I+q+0]=s.x,E[I+q+1]=s.y,E[I+q+2]=s.z,E[I+q+3]=0),g===!0&&(s.fromBufferAttribute(F,H),E[I+q+4]=s.x,E[I+q+5]=s.y,E[I+q+6]=s.z,E[I+q+7]=0),x===!0&&(s.fromBufferAttribute(G,H),E[I+q+8]=s.x,E[I+q+9]=s.y,E[I+q+10]=s.z,E[I+q+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Et(S,w)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function vm(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ym={[Go]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function Mm(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ce;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ge(h,d),f=new sa(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,M=null,A=[],S=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<A.length;_++){let b=A[_];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){A=w,S=A.length>0&&A[0].isRenderPass===!0;let E=a.width,_=a.height;A.length>0&&o===null&&(o=new Xe(E,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new Xe(E,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new zn(E,_),r===!0&&(l.format=Hn,l.type=Mi)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<A.length;N++){let C=A[N];C.setSize&&C.setSize(E,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,E){if(m||w.toneMapping===En&&A.length===0)return!1;if(M=E,E!==null){let _=E.width,b=E.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=En,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=p,m=!0;let _=a,b=o;for(let N=0;N<A.length;N++){let C=A[N];C.enabled!==!1&&(C.render(w,b,_,E),C.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,d.defines={},Ht.getTransfer(g)===Zt&&(d.defines.SRGB_TRANSFER="");let N=ym[x];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(M),w.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Eh=new Fe,Rh=new zn(1,1),Ch=new Ts(1),Ih=new xs,Ph=new Nr,Lh=new bs,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),me(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),me(e,n)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),me(e,n)}}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ja(i){return i.version===0&&(i.compareFunction=rl,i.needsUpdate=!0),i}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ja(Rh):r=Eh,e.setTexture2D(t||r,s)}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ph,s)}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ja(Ch):r=Lh,e.setTextureCube(t||r,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function Gm(i){switch(i){case 5126:return Sm;case 35664:return bm;case 35665:return Tm;case 35666:return Am;case 35674:return wm;case 35675:return Em;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Im;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Nm;case 36295:return Um;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return km}}function Vm(i,t){i.uniform1fv(this.addr,t)}function Hm(i,t){let e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function Wm(i,t){let e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Xm(i,t){let e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function qm(i,t){let e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ym(i,t){let e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $m(i,t){let e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zm(i,t){i.uniform1iv(this.addr,t)}function Jm(i,t){i.uniform2iv(this.addr,t)}function Km(i,t){i.uniform3iv(this.addr,t)}function jm(i,t){i.uniform4iv(this.addr,t)}function Qm(i,t){i.uniform1uiv(this.addr,t)}function t0(i,t){i.uniform2uiv(this.addr,t)}function e0(i,t){i.uniform3uiv(this.addr,t)}function n0(i,t){i.uniform4uiv(this.addr,t)}function i0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ja(Rh):a=Eh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function s0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ph,r[a])}function r0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ja(Ch):a=Lh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function a0(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ih,r[a])}function o0(i){switch(i){case 5126:return Vm;case 35664:return Hm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return Km;case 35669:case 35673:return jm;case 5125:return Qm;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}var xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o0(e.type)}},yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function l0(i,t,e){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),a=gl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){uh(e,l===void 0?new xl(o,i,t):new vl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new yl(o),uh(e,d)),e=d}}}var ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);l0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c0=37297,h0=0;function u0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fh=new Lt;function d0(i){Ht._getMatrix(fh,Ht.workingColorSpace,i);let t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case ms:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u0(i.getShaderSource(t),o)}else return r}function f0(i,t){let e=d0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p0={[Go]:"Linear",[Vo]:"Reinhard",[Ho]:"Cineon",[Wo]:"ACESFilmic",[qo]:"AgX",[Yo]:"Neutral",[Xo]:"Custom"};function m0(i,t){let e=p0[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new L;function g0(){Ht.getLuminanceCoefficients(qa);let i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function x0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vs(i){return i!==""}function mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(y0,M0)}function M0(i,t){let e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ml(e)}var S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(S0,b0)}function b0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var T0={[Ds]:"SHADOWMAP_TYPE_PCF",[Yi]:"SHADOWMAP_TYPE_VSM"};function A0(i){return T0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w0={[Zi]:"ENVMAP_MODE_REFRACTION"};function E0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R0={[ko]:"ENVMAP_BLENDING_MULTIPLY",[Nc]:"ENVMAP_BLENDING_MIX",[Uc]:"ENVMAP_BLENDING_ADD"};function C0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R0[i.combine]||"ENVMAP_BLENDING_NONE"}function I0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=A0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E0(e),d=C0(e),u=_0(e),f=x0(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vs).join(`
`),m.length>0&&(m+=`
`)):(x=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Bt.tonemapping_pars_fragment:"",e.toneMapping!==En?m0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,f0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),a=Ml(a),a=mh(a,e),a=gh(a,e),o=Ml(o),o=mh(o,e),o=gh(o,e),a=_h(a),o=_h(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+x+a,A=p+m+o,S=dh(s,s.VERTEX_SHADER,M),w=dh(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(w)||"",I=U.trim(),H=F.trim(),q=G.trim(),V=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{let W=ph(s,S,"vertex"),J=ph(s,w,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+W+`
`+J)}else I!==""?Rt("WebGLProgram: Program Info Log:",I):(H===""||q==="")&&(Q=!1);Q&&(C.diagnostics={runnable:V,programLog:I,vertexShader:{log:H,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(S),s.deleteShader(w),_=new ji(s,g),b=v0(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,c0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var P0=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bl(t),e.set(t,n)),n}},bl=class{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}};function L0(i){return i===si||i===zs||i===ks}function D0(i,t,e,n,s,r){let a=new Hi,o=new Sl,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,N,C,U,F){let G=C.fog,I=U.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||H,q),Q=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Rt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=J!==void 0?J.length:0,_t=0;I.morphAttributes.position!==void 0&&(_t=1),I.morphAttributes.normal!==void 0&&(_t=2),I.morphAttributes.color!==void 0&&(_t=3);let Pt,$,pt,vt;if(Q){let dt=Cn[Q];Pt=dt.vertexShader,$=dt.fragmentShader}else{Pt=_.vertexShader,$=_.fragmentShader;let dt=o.getVertexShaderStage(_),Kt=o.getFragmentShaderStage(_);o.update(_,dt,Kt),pt=dt.id,vt=Kt.id}let At=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,Ct=!!_.map,Jt=!!_.matcap,jt=!!V,kt=jt&&V.isPMREMTexture===!0,be=!!_.aoMap,de=!!_.lightMap,ze=!!_.bumpMap&&_.wireframe===!1,ae=!!_.normalMap,vn=!!_.displacementMap,_e=!!_.emissiveMap,Ze=!!_.metalnessMap,Je=!!_.roughnessMap,Ke=_.anisotropy>0,D=_.clearcoat>0,je=_.diffuseRoughness>0,ie=_.dispersion>0,se=_.retroreflectivity>0,ut=_.iridescence>0,fe=_.sheen>0,wt=_.transmission>0,Dt=Ke&&!!_.anisotropyMap,T=D&&!!_.clearcoatMap,v=D&&!!_.clearcoatNormalMap,B=D&&!!_.clearcoatRoughnessMap,et=je&&!!_.diffuseRoughnessMap,j=ut&&!!_.iridescenceMap,st=ut&&!!_.iridescenceThicknessMap,ct=fe&&!!_.sheenColorMap,Y=fe&&!!_.sheenRoughnessMap,Z=!!_.specularMap,at=!!_.specularColorMap,R=!!_.specularIntensityMap,K=wt&&!!_.transmissionMap,X=wt&&!!_.thicknessMap,ot=!!_.gradientMap,it=!!_.alphaMap,rt=_.alphaTest>0,bt=!!_.alphaHash,Ot=!!_.extensions,nt=En;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Tt=kt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:$,defines:_.defines,customVertexShaderID:pt,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Jt,envMap:jt,envMapMode:jt&&V.mapping,envMapPMREM:kt,envMapMaxLod:kt?Tt.length-1:null,envMapSize:kt?Tt[0].width:null,aoMap:be,lightMap:de,bumpMap:ze,normalMap:ae,displacementMap:vn,emissiveMap:_e,normalMapObjectSpace:ae&&_.normalMapType===Bc,normalMapTangentSpace:ae&&_.normalMapType===nl,packedNormalMap:ae&&_.normalMapType===nl&&L0(_.normalMap.format),metalnessMap:Ze,roughnessMap:Je,anisotropy:Ke,anisotropyMap:Dt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:je,diffuseRoughnessMap:et,dispersion:ie,retroreflection:se,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:st,sheen:fe,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:R,transmission:wt,transmissionMap:K,thicknessMap:X,gradientMap:ot,opaque:_.transparent===!1&&_.blending===$i&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:bt,combine:_.combine,mapUv:Ct&&f(_.map.channel),aoMapUv:be&&f(_.aoMap.channel),lightMapUv:de&&f(_.lightMap.channel),bumpMapUv:ze&&f(_.bumpMap.channel),normalMapUv:ae&&f(_.normalMap.channel),displacementMapUv:vn&&f(_.displacementMap.channel),emissiveMapUv:_e&&f(_.emissiveMap.channel),metalnessMapUv:Ze&&f(_.metalnessMap.channel),roughnessMapUv:Je&&f(_.roughnessMap.channel),anisotropyMapUv:Dt&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(_.sheenRoughnessMap.channel),specularMapUv:Z&&f(_.specularMap.channel),specularColorMapUv:at&&f(_.specularColorMap.channel),specularIntensityMapUv:R&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:it&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ae||Ke),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Ct||it),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&Ht.getTransfer(_.map.colorSpace)===Zt,decodeVideoTextureEmissive:_e&&_.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(_.emissiveMap.colorSpace)===Zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wn,flipSided:_.side===Oe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ot&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&_.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)b.push(N),b.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=u[_.type],N;if(b){let C=Cn[b];N=Qc.clone(C.uniforms)}else N=_.uniforms;return N}function A(_,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new I0(i,b,_,s),l.push(N),h.set(b,N)),N}function S(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:E}}function N0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,m,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function c(u,f,g,x,m,p,M){M.reversedDepth===!0&&(m=-m);let A=o(u,f,g,x,m,p);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function l(u,f,g,x,m,p){let M=o(u,f,g,x,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||U0),n.length>1&&n.sort(f||vh),s.length>1&&s.sort(f||vh)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function F0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yh,i.set(n,[a])):s>=r.length?(a=new yh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function O0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Wt};break;case"SpotLight":e={position:new L,direction:new L,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function B0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z0=0;function k0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G0(i){let t=new O0,e=B0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new re,a=new re;function o(l){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,A=0,S=0,w=0,E=0,_=0,b=0,N=0,C=0;l.sort(k0);for(let F=0,G=l.length;F<G;F++){let I=l[F],H=I.color,q=I.intensity,V=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===si?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*q,d+=H.g*q,u+=H.b*q;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],q);C++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,tt=e.get(I);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=Q;let _t=J.getViewportCount();for(let Pt=0;Pt<_t;Pt++)n.sunShadowMatrix[x+Pt]=J.getMatrix(Pt),n.sunShadowCascade[x+Pt]=J._cascadeData[Pt];x+=_t,g++}n.sun[f]=W,f++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,tt=e.get(I);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(H).multiplyScalar(q),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[M]=W;let J=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,J.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[M]=J.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=Q,_++}M++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(H).multiplyScalar(q),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=W,A++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let J=I.shadow,tt=e.get(I);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,tt.shadowCameraNear=J.camera.near,tt.shadowCameraFar=J.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=I.shadow.matrix,E++}n.point[p]=W,p++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(q),W.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[S]=W,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==M||U.rectAreaLength!==A||U.hemiLength!==S||U.numSunShadows!==g||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==b||U.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=M,U.rectAreaLength=A,U.hemiLength=S,U.numSunShadows=g,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=b,U.numLightProbes=C,n.version=z0++)}function c(l,h){let d=0,u=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let S=l[M];if(S.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Mh(i){let t=new G0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function V0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mh(i),t.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W0=`uniform sampler2D shadow_pass;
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
}`,X0=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],q0=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Sh=new re,Gs=new L,_l=new L;function Y0(i,t,e){let n=new pi,s=new Et,r=new Et,a=new le,o=new qr,c=new Yr,l={},h=e.maxTextureSize,d={[ii]:Oe,[Oe]:ii,[wn]:wn},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:H0,fragmentShader:W0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(E,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===mc&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(xi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==this.type;G&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=E.length;I<H;I++){let q=E[I],V=q.shadow;if(V===void 0){Rt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Yi){if(q.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Xe(s.x,s.y,{format:si,type:mn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new zn(s.x,s.y,pn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Bn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Se,V.map.depthTexture.magFilter=Se}else q.isPointLight?(V.map=new Hs(s.x),V.map.depthTexture=new Ts(s.x,fn)):(V.map=new Xe(s.x,s.y),V.map.depthTexture=new zn(s.x,s.y,fn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Bn,this.type===Ds?(V.map.depthTexture.compareFunction=W?sl:il,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Se,V.map.depthTexture.magFilter=Se);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);let tt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let _t=0;_t<J;_t++){let Pt=V.getCamera(_t);if(q.isPointLight){let $=V.camera,pt=V.matrix,vt=q.distance||$.far;vt!==$.far&&($.far=vt,$.updateProjectionMatrix()),Gs.setFromMatrixPosition(q.matrixWorld),$.position.copy(Gs),_l.copy($.position),_l.add(X0[_t]),$.up.copy(q0[_t]),$.lookAt(_l),$.updateMatrixWorld(),pt.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Sh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sh,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(_t);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=V.getFrustum(_t),S(_,b,Pt,q,tt,this.type)}V.isPointLightShadow!==!0&&this.type===Yi&&M(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,C,U)};function M(E,_){let b=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xe(s.x,s.y,{format:si,type:mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function A(E,_,b,N){let C=null,U=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,G=_.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let H=I[G];H===void 0&&(H=C.clone(),I[G]=H,_.addEventListener("dispose",w)),C=H}if(C.visible=_.visible,C.wireframe=_.wireframe,N===Yi?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=b}return C}function S(E,_,b,N,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Yi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let I=t.update(E),H=E.material;if(Array.isArray(H)){let q=I.groups;for(let V=0,Q=q.length;V<Q;V++){let W=q[V],J=H[W.materialIndex];if(J&&J.visible){let tt=A(E,J,N,U);E.onBeforeShadow(i,E,_,b,I,tt,W),i.renderBufferDirect(b,null,I,tt,E,W),E.onAfterShadow(i,E,_,b,I,tt,W)}}}else if(H.visible){let q=A(E,H,N,U);E.onBeforeShadow(i,E,_,b,I,q,null),i.renderBufferDirect(b,null,I,q,E,null),E.onAfterShadow(i,E,_,b,I,q,null)}}let G=E.children;for(let I=0,H=G.length;I<H;I++)S(G[I],_,b,N,C,U)}function w(E){E.target.removeEventListener("dispose",w);for(let b in l){let N=l[b],C=E.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function $0(i,t){function e(){let R=!1,K=new le,X=null,ot=new le(0,0,0,0);return{setMask:function(it){X!==it&&!R&&(i.colorMask(it,it,it,it),X=it)},setLocked:function(it){R=it},setClear:function(it,rt,bt,Ot,nt){nt===!0&&(it*=Ot,rt*=Ot,bt*=Ot),K.set(it,rt,bt,Ot),ot.equals(K)===!1&&(i.clearColor(it,rt,bt,Ot),ot.copy(K))},reset:function(){R=!1,X=null,ot.set(-1,0,0,0)}}}function n(){let R=!1,K=!1,X=null,ot=null,it=null;return{setReversed:function(rt){if(K!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),K=rt;let Ot=it;it=null,this.setClear(Ot)}},getReversed:function(){return K},setTest:function(rt){rt?mt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(rt){X!==rt&&!R&&(i.depthMask(rt),X=rt)},setFunc:function(rt){if(K&&(rt=Zc[rt]),ot!==rt){switch(rt){case Sr:i.depthFunc(i.NEVER);break;case br:i.depthFunc(i.ALWAYS);break;case Tr:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case Ar:i.depthFunc(i.EQUAL);break;case wr:i.depthFunc(i.GEQUAL);break;case Er:i.depthFunc(i.GREATER);break;case Rr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=rt}},setLocked:function(rt){R=rt},setClear:function(rt){it!==rt&&(it=rt,K&&(rt=1-rt),i.clearDepth(rt))},reset:function(){R=!1,X=null,ot=null,it=null,K=!1}}}function s(){let R=!1,K=null,X=null,ot=null,it=null,rt=null,bt=null,Ot=null,nt=null;return{setTest:function(Tt){R||(Tt?mt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Tt){K!==Tt&&!R&&(i.stencilMask(Tt),K=Tt)},setFunc:function(Tt,Ft,dt){(X!==Tt||ot!==Ft||it!==dt)&&(i.stencilFunc(Tt,Ft,dt),X=Tt,ot=Ft,it=dt)},setOp:function(Tt,Ft,dt){(rt!==Tt||bt!==Ft||Ot!==dt)&&(i.stencilOp(Tt,Ft,dt),rt=Tt,bt=Ft,Ot=dt)},setLocked:function(Tt){R=Tt},setClear:function(Tt){nt!==Tt&&(i.clearStencil(Tt),nt=Tt)},reset:function(){R=!1,K=null,X=null,ot=null,it=null,rt=null,bt=null,Ot=null,nt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,A=null,S=null,w=null,E=null,_=null,b=new Wt(0,0,0),N=0,C=!1,U=null,F=null,G=null,I=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Q>=2);let J=null,tt={},_t=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),$=new le().fromArray(_t),pt=new le().fromArray(Pt);function vt(R,K,X,ot){let it=new Uint8Array(4),rt=i.createTexture();i.bindTexture(R,rt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<X;bt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(K+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return rt}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(zi),ze(!1),ae(No),mt(i.CULL_FACE),be(xi);function mt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ut(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ce(R,K){return u[R]!==K?(i.bindFramebuffer(R,K),u[R]=K,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ct(R,K){let X=g,ot=!1;if(R){X=f.get(K),X===void 0&&(X=[],f.set(K,X));let it=R.textures;if(X.length!==it.length||X[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,bt=it.length;rt<bt;rt++)X[rt]=i.COLOR_ATTACHMENT0+rt;X.length=it.length,ot=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ot=!0);ot&&i.drawBuffers(X)}function Jt(R){return x!==R?(i.useProgram(R),x=R,!0):!1}let jt={[vi]:i.FUNC_ADD,[_c]:i.FUNC_SUBTRACT,[xc]:i.FUNC_REVERSE_SUBTRACT};jt[vc]=i.MIN,jt[yc]=i.MAX;let kt={[Mc]:i.ZERO,[Sc]:i.ONE,[bc]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ec]:i.DST_COLOR,[Ac]:i.DST_ALPHA,[Tc]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[Pc]:i.ONE_MINUS_CONSTANT_COLOR,[Lc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function be(R,K,X,ot,it,rt,bt,Ot,nt,Tt){if(R===xi){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),R!==gc){if(R!==p||Tt!==C){if((M!==vi||w!==vi)&&(i.blendEquation(i.FUNC_ADD),M=vi,w=vi),Tt)switch(R){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",R);break}else switch(R){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fo:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",R);break}A=null,S=null,E=null,_=null,b.set(0,0,0),N=0,p=R,C=Tt}return}it=it||K,rt=rt||X,bt=bt||ot,(K!==M||it!==w)&&(i.blendEquationSeparate(jt[K],jt[it]),M=K,w=it),(X!==A||ot!==S||rt!==E||bt!==_)&&(i.blendFuncSeparate(kt[X],kt[ot],kt[rt],kt[bt]),A=X,S=ot,E=rt,_=bt),(Ot.equals(b)===!1||nt!==N)&&(i.blendColor(Ot.r,Ot.g,Ot.b,nt),b.copy(Ot),N=nt),p=R,C=!1}function de(R,K){R.side===wn?Ut(i.CULL_FACE):mt(i.CULL_FACE);let X=R.side===Oe;K&&(X=!X),ze(X),R.blending===$i&&R.transparent===!1?be(xi):be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ot=R.stencilWrite;o.setTest(ot),ot&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),_e(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(R){U!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),U=R)}function ae(R){R!==fc?(mt(i.CULL_FACE),R!==F&&(R===No?i.cullFace(i.BACK):R===pc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),F=R}function vn(R){R!==G&&(V&&i.lineWidth(R),G=R)}function _e(R,K,X){R?(mt(i.POLYGON_OFFSET_FILL),(I!==K||H!==X)&&(I=K,H=X,a.getReversed()&&(K=-K,X=-X),i.polygonOffset(K,X))):Ut(i.POLYGON_OFFSET_FILL)}function Ze(R){R?mt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Je(R){R===void 0&&(R=i.TEXTURE0+q-1),J!==R&&(i.activeTexture(R),J=R)}function Ke(R,K,X){X===void 0&&(J===null?X=i.TEXTURE0+q-1:X=J);let ot=tt[X];ot===void 0&&(ot={type:void 0,texture:void 0},tt[X]=ot),(ot.type!==R||ot.texture!==K)&&(J!==X&&(i.activeTexture(X),J=X),i.bindTexture(R,K||At[R]),ot.type=R,ot.texture=K)}function D(){let R=tt[J];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function se(){try{i.texSubImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function ut(){try{i.texSubImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function Dt(){try{i.texStorage2D(...arguments)}catch(R){It("WebGLState:",R)}}function T(){try{i.texStorage3D(...arguments)}catch(R){It("WebGLState:",R)}}function v(){try{i.texImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function B(){try{i.texImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function et(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function j(R,K){d[R]!==K&&(i.pixelStorei(R,K),d[R]=K)}function st(R){$.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function ct(R){pt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),pt.copy(R))}function Y(R,K){let X=l.get(K);X===void 0&&(X=new WeakMap,l.set(K,X));let ot=X.get(R);ot===void 0&&(ot=i.getUniformBlockIndex(K,R.name),i.uniformBlockBinding(K,ot,ot),X.set(R,ot))}function Z(R,K,X){let it=l.get(K).get(R);c[it]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,X),c[it]=X)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,tt={},u={},c={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,A=null,S=null,w=null,E=null,_=null,b=new Wt(0,0,0),N=0,C=!1,U=null,F=null,G=null,I=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ut,bindFramebuffer:ce,drawBuffers:Ct,useProgram:Jt,setBlending:be,setMaterial:de,setFlipSided:ze,setCullFace:ae,setLineWidth:vn,setPolygonOffset:_e,setScissorTest:Ze,activeTexture:Je,bindTexture:Ke,unbindTexture:D,compressedTexImage2D:je,compressedTexImage3D:ie,texImage2D:v,texImage3D:B,pixelStorei:j,getParameter:et,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Dt,texStorage3D:T,texSubImage2D:se,texSubImage3D:ut,compressedTexSubImage2D:fe,compressedTexSubImage3D:wt,scissor:st,viewport:ct,reset:at}}function Z0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return m?new OffscreenCanvas(T,v):_s("canvas")}function M(T,v,B){let et=1,j=Dt(T);if((j.width>B||j.height>B)&&(et=B/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let st=Math.floor(et*j.width),ct=Math.floor(et*j.height);u===void 0&&(u=p(st,ct));let Y=v?p(st,ct):u;return Y.width=st,Y.height=ct,Y.getContext("2d").drawImage(T,0,0,st,ct),Rt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+ct+")."),Y}else return"data"in T&&Rt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function A(T){return T.generateMipmaps}function S(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,v,B,et,j,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),B===i.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),B===i.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),B===i.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let Z=st?ms:Ht.getTransfer(j);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Z===Zt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),B===i.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,v){let B;return T?v===null||v===fn||v===Mi?B=i.DEPTH24_STENCIL8:v===pn?B=i.DEPTH32F_STENCIL8:v===Ji&&(B=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fn||v===Mi?B=i.DEPTH_COMPONENT24:v===pn?B=i.DEPTH_COMPONENT32F:v===Ji&&(B=i.DEPTH_COMPONENT16),B}function b(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Se&&T.minFilter!==Ue?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function N(T){let v=new WeakRef(T);n.get(T).__ref=v,g.add(v),x.register(T,v,v)}function C(T){let v=n.get(T).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function U(T){G(T.target)}function F(T){I(T.target)}function G(T){T.removeEventListener("dispose",U),C(T),q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function I(T){T.removeEventListener("dispose",F),C(T),Q(T)}function H(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):G(v))}g.clear(),d.clear()}function q(T){let v=n.get(T);if(v.__webglInit===void 0)return;let B=T.source,et=f.get(B);if(et){let j=et[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(T),Object.keys(et).length===0&&f.delete(B)}n.remove(T)}function V(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let B=T.source,et=f.get(B);delete et[v.__cacheKey],a.memory.textures--}function Q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&G(B),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let st=0;st<v.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(v.__webglFramebuffer[j][st]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=T.textures;for(let j=0,st=et.length;j<st;j++){let ct=n.get(et[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(T)}let W=0;function J(){W=0}function tt(){return W}function _t(T){W=T}function Pt(){let T=W;return T>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function $(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function pt(T,v){let B=n.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let et=T.image;if(et===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(B,T,v);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function vt(T,v){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){de(B,T,v);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function At(T,v){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){de(B,T,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function mt(T,v){let B=n.get(T);if(T.version>0&&B.__version!==T.version){ze(B,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Ut={[Cr]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Ir]:i.MIRRORED_REPEAT},ce={[Se]:i.NEAREST,[Fc]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Ct={[kc]:i.NEVER,[rl]:i.ALWAYS,[Gc]:i.LESS,[il]:i.LEQUAL,[Vc]:i.EQUAL,[sl]:i.GEQUAL,[Hc]:i.GREATER,[Wc]:i.NOTEQUAL};function Jt(T,v){if(v.type===pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ue||v.magFilter===la||v.magFilter===Ns||v.magFilter===Vn||v.minFilter===Ue||v.minFilter===la||v.minFilter===Ns||v.minFilter===Vn)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ut[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ut[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ut[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Se||v.minFilter!==Ns&&v.minFilter!==Vn||v.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function jt(T,v){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",U),N(v));let et=v.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let st=$(v);if(st!==T.__cacheKey){j[st]===void 0&&(j[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[st].usedTimes++;let ct=j[T.__cacheKey];ct!==void 0&&(j[T.__cacheKey].usedTimes--,ct.usedTimes===0&&V(v)),T.__cacheKey=st,T.__webglTexture=j[st].texture}return B}function kt(T,v,B){return Math.floor(Math.floor(T/B)/v)}function be(T,v,B,et){let st=T.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,et,v.data);else{st.sort((R,K)=>R.start-K.start);let ct=0;for(let R=1;R<st.length;R++){let K=st[ct],X=st[R],ot=K.start+K.count,it=kt(X.start,v.width,4),rt=kt(K.start,v.width,4);X.start<=ot+1&&it===rt&&kt(X.start+X.count-1,v.width,4)===it?K.count=Math.max(K.count,X.start+X.count-K.start):(++ct,st[ct]=X)}st.length=ct+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let R=0,K=st.length;R<K;R++){let X=st[R],ot=Math.floor(X.start/4),it=Math.ceil(X.count/4),rt=ot%v.width,bt=Math.floor(ot/v.width),Ot=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,rt,bt,Ot,nt,B,et,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function de(T,v,B){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let j=jt(T,v),st=v.source;e.bindTexture(et,T.__webglTexture,i.TEXTURE0+B);let ct=n.get(st);if(st.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=Ht.getPrimaries(Ht.workingColorSpace),Tt=v.colorSpace===Wn?null:Ht.getPrimaries(v.colorSpace),Ft=v.colorSpace===Wn||nt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=M(v.image,!1,s.maxTextureSize);Z=wt(v,Z);let at=r.convert(v.format,v.colorSpace),R=r.convert(v.type),K=E(v.internalFormat,at,R,v.normalized,v.colorSpace,v.isVideoTexture);Jt(et,v);let X,ot=v.mipmaps,it=v.isVideoTexture!==!0,rt=ct.__version===void 0||j===!0,bt=st.dataReady,Ot=b(v,Z);if(v.isDepthTexture)K=_(v.format===Hn,v.type),rt&&(it?e.texStorage2D(i.TEXTURE_2D,1,K,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,K,Z.width,Z.height,0,at,R,null));else if(v.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(i.TEXTURE_2D,Ot,K,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)X=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,X.width,X.height,at,R,X.data):e.texImage2D(i.TEXTURE_2D,nt,K,X.width,X.height,0,at,R,X.data);v.generateMipmaps=!1}else it?(rt&&e.texStorage2D(i.TEXTURE_2D,Ot,K,Z.width,Z.height),bt&&be(v,Z,at,R)):e.texImage2D(i.TEXTURE_2D,0,K,Z.width,Z.height,0,at,R,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){it&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,K,ot[0].width,ot[0].height,Z.depth);for(let nt=0,Tt=ot.length;nt<Tt;nt++)if(X=ot[nt],v.format!==gn)if(at!==null)if(it){if(bt)if(v.layerUpdates.size>0){let Ft=ml(X.width,X.height,v.format,v.type);for(let dt of v.layerUpdates){let Kt=X.data.subarray(dt*Ft/X.data.BYTES_PER_ELEMENT,(dt+1)*Ft/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,X.width,X.height,1,at,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,Z.depth,at,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,K,X.width,X.height,Z.depth,0,X.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,Z.depth,at,R,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,K,X.width,X.height,Z.depth,0,at,R,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(i.TEXTURE_2D,Ot,K,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)X=ot[nt],v.format!==gn?at!==null?it?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,X.width,X.height,at,X.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,K,X.width,X.height,0,X.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,X.width,X.height,at,R,X.data):e.texImage2D(i.TEXTURE_2D,nt,K,X.width,X.height,0,at,R,X.data)}else if(v.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,K,Z.width,Z.height,Z.depth),bt)if(v.layerUpdates.size>0){let nt=ml(Z.width,Z.height,v.format,v.type);for(let Tt of v.layerUpdates){let Ft=Z.data.subarray(Tt*nt/Z.data.BYTES_PER_ELEMENT,(Tt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,Z.width,Z.height,1,at,R,Ft)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(v.isData3DTexture)it?(rt&&e.texStorage3D(i.TEXTURE_3D,Ot,K,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)):e.texImage3D(i.TEXTURE_3D,0,K,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(v.isFramebufferTexture){if(rt)if(it)e.texStorage2D(i.TEXTURE_2D,Ot,K,Z.width,Z.height);else{let nt=Z.width,Tt=Z.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,K,nt,Tt,0,at,R,null),nt>>=1,Tt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),d.add(v),nt.onpaint=Tt=>{let Ft=Tt.changedElements;for(let dt of d)Ft.includes(dt.image)&&(dt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ft=i.RGBA,dt=i.RGBA,Kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ft,dt,Kt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=Dt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Ot,K,nt.width,nt.height)}for(let nt=0,Tt=ot.length;nt<Tt;nt++)X=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,R,X):e.texImage2D(i.TEXTURE_2D,nt,K,at,R,X);v.generateMipmaps=!1}else if(it){if(rt){let nt=Dt(Z);e.texStorage2D(i.TEXTURE_2D,Ot,K,nt.width,nt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,R,Z)}else e.texImage2D(i.TEXTURE_2D,0,K,at,R,Z);A(v)&&v.mipmapsAutoUpdate===!0&&S(et),ct.__version=st.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ze(T,v,B){if(v.image.length!==6)return;let et=jt(T,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let st=n.get(j);if(j.version!==st.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let ct=Ht.getPrimaries(Ht.workingColorSpace),Y=v.colorSpace===Wn?null:Ht.getPrimaries(v.colorSpace),Z=v.colorSpace===Wn||ct===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,K=[];for(let dt=0;dt<6;dt++)!at&&!R?K[dt]=M(v.image[dt],!0,s.maxCubemapSize):K[dt]=R?v.image[dt].image:v.image[dt],K[dt]=wt(v,K[dt]);let X=K[0],ot=r.convert(v.format,v.colorSpace),it=r.convert(v.type),rt=E(v.internalFormat,ot,it,v.normalized,v.colorSpace),bt=v.isVideoTexture!==!0,Ot=st.__version===void 0||et===!0,nt=j.dataReady,Tt=b(v,X);Jt(i.TEXTURE_CUBE_MAP,v);let Ft;if(v.isDepthTexture){if(rt=_(v.format===Hn,v.type),Ot)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,X.width,X.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,X.width,X.height,0,ot,it,null)}else if(at){bt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,rt,X.width,X.height);for(let dt=0;dt<6;dt++){Ft=K[dt].mipmaps;for(let Kt=0;Kt<Ft.length;Kt++){let xe=Ft[Kt];v.format!==gn?ot!==null?bt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt,0,0,xe.width,xe.height,ot,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt,rt,xe.width,xe.height,0,xe.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt,0,0,xe.width,xe.height,ot,it,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt,rt,xe.width,xe.height,0,ot,it,xe.data)}}}else{if(Ft=v.mipmaps,bt&&Ot){Ft.length>0&&Tt++;let dt=Dt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(R){bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,K[dt].width,K[dt].height,ot,it,K[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,K[dt].width,K[dt].height,0,ot,it,K[dt].data);for(let Kt=0;Kt<Ft.length;Kt++){let Xn=Ft[Kt].image[dt].image;bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt+1,0,0,Xn.width,Xn.height,ot,it,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt+1,rt,Xn.width,Xn.height,0,ot,it,Xn.data)}}else{bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot,it,K[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,ot,it,K[dt]);for(let Kt=0;Kt<Ft.length;Kt++){let xe=Ft[Kt];bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt+1,0,0,ot,it,xe.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Kt+1,rt,ot,it,xe.image[dt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),st.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ae(T,v,B,et,j,st){let ct=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=E(B.internalFormat,ct,Y,B.normalized,B.colorSpace),at=n.get(v),R=n.get(B);if(R.__renderTarget=v,!at.__hasExternalTextures){let K=Math.max(1,v.width>>st),X=Math.max(1,v.height>>st);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,st,Z,K,X,v.depth,0,ct,Y,null):e.texImage2D(j,st,Z,K,X,0,ct,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,R.__webglTexture,0,se(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,R.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(T,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let et=v.depthTexture,j=et&&et.isDepthTexture?et.type:null,st=_(v.stencilBuffer,j),ct=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(v),st,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,T)}else{let et=v.textures;for(let j=0;j<et.length;j++){let st=et[j],ct=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=E(st.internalFormat,ct,Y,st.normalized,st.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(v),Z,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(T,v,B){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let st=et?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||st.width!==v.width||st.height!==v.height)&&(st.width=v.width,st.height=v.height,v.depthTexture.needsUpdate=!0),et?mt(v.depthTexture,0):pt(v.depthTexture,0);let ct=j.__webglTexture,Y=se(v),Z=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,at=v.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bn)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else if(v.depthTexture.format===Hn)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(T){let v=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let et=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=et}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)_e(v.__webglFramebuffer[et],T,et);else T.texture.mipmaps.length>0?_e(v.__webglFramebuffer[0],T,0):_e(v.__webglFramebuffer,T,0);else if(B){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),vn(v.__webglDepthbuffer[et],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),vn(v.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(T,v,B){let et=n.get(T);v!==void 0&&ae(et.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(T)}function Ke(T){let v=T.texture,B=n.get(T),et=n.get(v);T.addEventListener("dispose",F),N(T);let j=T.textures,st=T.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Y=0,Z=j.length;Y<Z;Y++){let at=n.get(j[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let Z=j[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),R=r.convert(Z.type),K=E(Z.internalFormat,at,R,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),X=se(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ae(B.__webglFramebuffer[Y][Z],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ae(B.__webglFramebuffer[Y],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,Z=j.length;Y<Z;Y++){let at=j[Y],R=n.get(at),K=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,R.__webglTexture),Jt(K,at),ae(B.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+Y,K,0),A(at)&&S(K)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),Jt(Y,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ae(B.__webglFramebuffer[Z],T,v,i.COLOR_ATTACHMENT0,Y,Z);else ae(B.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Y,0);A(v)?S(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Ze(T)}function D(T){let v=T.textures;for(let B=0,et=v.length;B<et;B++){let j=v[B];if(A(j)&&j.mipmapsAutoUpdate===!0){let st=w(T),ct=n.get(j).__webglTexture;e.bindTexture(st,ct),S(st),e.unbindTexture()}}}let je=[];function ie(T){if(T.samples>0){if(ut(T)===!1){let v=T.textures,B=T.width,et=T.height,j=i.COLOR_BUFFER_BIT,st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(T),Y=v.length>1;if(Y)for(let at=0;at<v.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<v.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(v[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,j,i.NEAREST),c===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&je.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<v.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(v[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function se(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function fe(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function wt(T,v){let B=T.colorSpace,et=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==ps&&B!==Wn&&(Ht.getTransfer(B)===Zt?(et!==gn||j!==Ye)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",B)),v}function Dt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Pt,this.resetTextureUnits=J,this.getTextureUnits=tt,this.setTextureUnits=_t,this.setTexture2D=pt,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=Je,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ut,this.dispose=H}function J0(i,t){function e(n,s=Wn){let r,a=Ht.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ko)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zo)return i.BYTE;if(n===Jo)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Qo)return i.ALPHA;if(n===tl)return i.RGB;if(n===gn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===da)return i.RED_INTEGER;if(n===si)return i.RG;if(n===fa)return i.RG_INTEGER;if(n===pa)return i.RGBA_INTEGER;if(n===Us||n===Fs||n===Os||n===Bs)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Us)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Us)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===ya||n===Ma||n===Sa||n===ba||n===zs||n===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===ya)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sa)return r.COMPRESSED_R11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zs)return r.COMPRESSED_RG11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Aa||n===wa||n===Ea||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===ka||n===Ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ha||n===ks||n===Wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new As(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:K0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends Sn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Tl,p={},M=e.getContextAttributes(),A=null,S=null,w=[],E=[],_=new Et,b=null,N=null,C=new Ne;C.viewport=new le;let U=new Ne;U.viewport=new le;let F=[C,U],G=new ra,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pt=w[$];return pt===void 0&&(pt=new Wi,w[$]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function($){let pt=w[$];return pt===void 0&&(pt=new Wi,w[$]=pt),pt.getGripSpace()},this.getHand=function($){let pt=w[$];return pt===void 0&&(pt=new Wi,w[$]=pt),pt.getHandSpace()};function q($){let pt=E.indexOf($.inputSource);if(pt===-1)return;let vt=w[pt];vt!==void 0&&(vt.update($.inputSource,$.frame,l||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<w.length;$++){let pt=E[$];pt!==null&&(E[$]=null,w[$].disconnect(pt))}I=null,H=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,S=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?Hn:Bn,At=M.stencil?Mi:fn);let Ut={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Xe(u.textureWidth,u.textureHeight,{format:gn,type:Ye,depthTexture:new zn(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Xe(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q($){for(let pt=0;pt<$.removed.length;pt++){let vt=$.removed[pt],At=E.indexOf(vt);At>=0&&(E[At]=null,w[At].disconnect(vt))}for(let pt=0;pt<$.added.length;pt++){let vt=$.added[pt],At=E.indexOf(vt);if(At===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=E.length){E.push(vt),At=Ut;break}else if(E[Ut]===null){E[Ut]=vt,At=Ut;break}if(At===-1)break}let mt=w[At];mt&&mt.connect(vt)}}function W($,pt){pt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pt=$.near,vt=$.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),G.near=U.near=C.near=pt,G.far=U.far=C.far=vt,(I!==G.near||H!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,H=G.far),G.layers.mask=$.layers.mask|6,C.layers.mask=G.layers.mask&-5,U.layers.mask=G.layers.mask&-3;let At=$.parent,mt=G.cameras;W(G,At);for(let Ut=0;Ut<mt.length;Ut++)W(mt[Ut],At);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),J($,G,At)};function J($,pt,vt){vt===null?$.matrix.copy(pt.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(pt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pt.projectionMatrix),$.projectionMatrixInverse.copy(pt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function($){return p[$]};let tt=null;function _t($,pt){if(h=pt.getViewerPose(l||a),g=pt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let At=!1;vt.length!==G.cameras.length&&(G.cameras.length=0,At=!0);for(let Ct=0;Ct<vt.length;Ct++){let Jt=vt[Ct],jt=null;if(f!==null)jt=f.getViewport(Jt);else{let be=d.getViewSubImage(u,Jt);jt=be.viewport,Ct===0&&(t.setRenderTargetTextures(S,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(S))}let kt=F[Ct];kt===void 0&&(kt=new Ne,kt.layers.enable(Ct),kt.viewport=new le,F[Ct]=kt),kt.matrix.fromArray(Jt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Jt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(jt.x,jt.y,jt.width,jt.height),Ct===0&&(G.matrix.copy(kt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),At===!0&&G.cameras.push(kt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ct=d.getDepthInformation(vt[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<vt.length;Ct++){let Jt=vt[Ct].camera;if(Jt){let jt=p[Jt];jt||(jt=new As,p[Jt]=jt);let kt=d.getCameraImage(Jt);jt.sourceTexture=kt}}}}for(let vt=0;vt<w.length;vt++){let At=E[vt],mt=w[vt];At!==null&&mt!==void 0&&mt.update(At,pt,l||a)}tt&&tt($,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Pt=new bh;Pt.setAnimationLoop(_t),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},Q0=new re,Dh=new Lt;Dh.set(-1,0,0,0,1,0,0,0,1);function tg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),A=M.envMap,S=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eg(i,t,e,n){let s={},r={};function a(M,A){let S=A.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,A){let S=s[M.id];S===void 0&&(g(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(M,w);let E=t.render.frame;r[M.id]!==E&&(l(M),r[M.id]=E)}function c(M){let A=i.createBuffer(),S=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(M){let A=s[M.id],S=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,_=S.length;E<_;E++){let b=S[E];if(Array.isArray(b))for(let N=0,C=b.length;N<C;N++)h(b[N],E,N,w);else h(b,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,S,w){if(u(M,A,S,w)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let N=0;N<_.length;N++){let C=_[N],U=x(C,!0);d(C,M.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function d(M,A,S){typeof M=="number"||typeof M=="boolean"?A[S]=M:M.isMatrix3?(A[S]=M.elements[0],A[S+1]=M.elements[1],A[S+2]=M.elements[2],A[S+3]=0,A[S+4]=M.elements[3],A[S+5]=M.elements[4],A[S+6]=M.elements[5],A[S+7]=0,A[S+8]=M.elements[6],A[S+9]=M.elements[7],A[S+10]=M.elements[8],A[S+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-S),S):M.toArray(A,S)}function u(M,A,S,w){let E=M.value,_=A+"_"+S;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);let b=w[_],N=!1;for(let C=0;C<E.length;C++)f(E[C],b,C)===!0&&(N=!0);return N}return f(E,w,_)}function f(M,A,S){if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:ArrayBuffer.isView(M)?A[S]=M.slice():A[S]=M.clone(),!0;{let w=A[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return A[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let A=M.uniforms,S=0,w=16;for(let _=0,b=A.length;_<b;_++){let N=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,U=N.length;C<U;C++){let F=N[C],G=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(A[_])||Array.isArray(F.value),H=S;for(let V=0,Q=G.length;V<Q;V++){let W=G[V],J=x(W,I),tt=S%w,_t=tt%J.boundary,Pt=tt+_t;S+=_t,Pt!==0&&w-Pt<J.storage&&(S+=w-Pt),V===0&&(H=S),S+=J.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((S-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let E=S%w;return E>0&&(S+=w-E),M.__size=S,M.__cache={},this}function x(M,A){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function ig(){return Rn===null&&(Rn=new Fr(ng,16,16,si,mn),Rn.name="DFG_LUT",Rn.minFilter=Ue,Rn.magFilter=Ue,Rn.wrapS=Mn,Rn.wrapT=Mn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var $a=class{constructor(t={}){let{canvas:e=qc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ye}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([pa,fa,da]),p=new Set([Ye,fn,Ji,Mi,ha,ua]),M=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,E=null,_=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,F=null,G=null,I=null,H=null;this._outputColorSpace=We;let q=0,V=0,Q=null,W=-1,J=null,tt=new le,_t=new le,Pt=null,$=new Wt(0),pt=0,vt=e.width,At=e.height,mt=1,Ut=null,ce=null,Ct=new le(0,0,vt,At),Jt=new le(0,0,vt,At),jt=!1,kt=new pi,be=new Or,de=!1,ze=!1,ae=new re,vn=new L,_e=new le,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ke(){return Q===null?mt:1}let D=n;function je(y,P){return e.getContext(y,P)}let ie,se,ut,fe,wt,Dt,T,v,B,et,j,st,ct,Y,Z,at,R,K,X,ot,it,rt,bt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),D===null){let P="webgl2";if(D=je(P,y),D===null)throw je(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(y){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),It("WebGLRenderer: "+y.message),y}function Ot(){ie=new pm(D),ie.init(),it=new J0(D,ie),se=new im(D,ie,t,it),ut=new $0(D,ie),se.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),G=D.createFramebuffer(),I=D.createFramebuffer(),H=D.createFramebuffer(),fe=new _m(D),wt=new N0,Dt=new Z0(D,ie,ut,wt,se,it,fe),T=new fm(C),v=new xd(D),rt=new em(D,v),B=new mm(D,v,fe,rt),et=new vm(D,B,v,rt,fe),K=new xm(D,se,Dt),Z=new sm(wt),j=new D0(C,T,ie,se,rt,Z),st=new tg(C,wt),ct=new F0,Y=new V0(ie),R=new tm(C,T,ut,et,g,c),at=new Y0(C,et,se),bt=new eg(D,fe,se,ut),X=new nm(D,ie,fe),ot=new gm(D,ie,fe),fe.programs=j.programs,C.capabilities=se,C.extensions=ie,C.properties=wt,C.renderLists=ct,C.shadowMap=at,C.state=ut,C.info=fe}x!==Ye&&(N=new Mm(x,e.width,e.height,o,s,r));let nt=new Al(C,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=ie.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ie.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(y){y!==void 0&&(mt=y,this.setSize(vt,At,!1))},this.getSize=function(y){return y.set(vt,At)},this.setSize=function(y,P,k=!0){if(nt.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=y,At=P,e.width=Math.floor(y*mt),e.height=Math.floor(P*mt),k===!0&&(e.style.width=y+"px",e.style.height=P+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(vt*mt,At*mt).floor()},this.setDrawingBufferSize=function(y,P,k){vt=y,At=P,mt=k,e.width=Math.floor(y*k),e.height=Math.floor(P*k),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(x===Ye){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(tt)},this.getViewport=function(y){return y.copy(Ct)},this.setViewport=function(y,P,k,O){y.isVector4?Ct.set(y.x,y.y,y.z,y.w):Ct.set(y,P,k,O),ut.viewport(tt.copy(Ct).multiplyScalar(Ke()).round())},this.getScissor=function(y){return y.copy(Jt)},this.setScissor=function(y,P,k,O){y.isVector4?Jt.set(y.x,y.y,y.z,y.w):Jt.set(y,P,k,O),ut.scissor(_t.copy(Jt).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(y){ut.setScissorTest(jt=y)},this.setOpaqueSort=function(y){Ut=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,k=!0){let O=0;if(y){let z=!1;if(Q!==null){let ht=Q.texture.format;z=m.has(ht)}if(z){let ht=Q.texture.type,xt=p.has(ht),lt=R.getClearColor(),gt=R.getClearAlpha(),St=lt.r,Nt=lt.g,Gt=lt.b;xt?(M[0]=St,M[1]=Nt,M[2]=Gt,M[3]=gt,D.clearBufferuiv(D.COLOR,0,M)):(A[0]=St,A[1]=Nt,A[2]=Gt,A[3]=gt,D.clearBufferiv(D.COLOR,0,A))}else O|=D.COLOR_BUFFER_BIT}P&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R.dispose(),ct.dispose(),Y.dispose(),Dt.dispose(),wt.dispose(),T.dispose(),et.dispose(),B.dispose(),rt.dispose(),bt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Il),nt.removeEventListener("sessionend",Pl),ai.stop()};function Tt(y){y.preventDefault(),ol("WebGLRenderer: Context Lost."),U=!0}function Ft(){ol("WebGLRenderer: Context Restored."),U=!1;let y=fe.autoReset,P=at.enabled,k=at.autoUpdate,O=at.needsUpdate,z=at.type;Ot(),fe.autoReset=y,at.enabled=P,at.autoUpdate=k,at.needsUpdate=O,at.type=z}function dt(y){It("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Kt(y){let P=y.target;P.removeEventListener("dispose",Kt),xe(P)}function xe(y){Xn(y),wt.remove(y)}function Xn(y){let P=wt.get(y).programs;P!==void 0&&(P.forEach(function(k){j.releaseProgram(k)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,k,O,z,ht){P===null&&(P=Ze);let xt=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=ru(y,P,k,O,z);ut.setMaterial(O,xt);let gt=k.index,St=1;if(O.wireframe===!0){if(gt=B.getWireframeAttribute(k),gt===void 0)return;St=2}let Nt=k.drawRange,Gt=k.attributes.position,yt=Nt.start*St,Vt=(Nt.start+Nt.count)*St;ht!==null&&(yt=Math.max(yt,ht.start*St),Vt=Math.min(Vt,(ht.start+ht.count)*St)),gt!==null?(yt=Math.max(yt,0),Vt=Math.min(Vt,gt.count)):Gt!=null&&(yt=Math.max(yt,0),Vt=Math.min(Vt,Gt.count));let he=Vt-yt;if(he<0||he===1/0)return;rt.setup(z,O,lt,k,gt);let ee,Qt=X;if(gt!==null&&(ee=v.get(gt),Qt=ot,Qt.setIndex(ee)),z.isMesh)O.wireframe===!0?(ut.setLineWidth(O.wireframeLinewidth*Ke()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(z.isLine){let Ae=O.linewidth;Ae===void 0&&(Ae=1),ut.setLineWidth(Ae*Ke()),z.isLineSegments?Qt.setMode(D.LINES):z.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else z.isPoints?Qt.setMode(D.POINTS):z.isSprite&&Qt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ae=z._multiDrawStarts,Mt=z._multiDrawCounts,De=z._multiDrawCount,Yt=gt?v.get(gt).bytesPerElement:1,oi=wt.get(O).currentProgram.getUniforms();for(let we=0;we<De;we++)oi.setValue(D,"_gl_DrawID",we),Qt.render(Ae[we]/Yt,Mt[we])}else if(z.isInstancedMesh)Qt.renderInstances(yt,he,z.count);else if(k.isInstancedBufferGeometry){let Ae=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Mt=Math.min(k.instanceCount,Ae);Qt.renderInstances(yt,he,Mt)}else Qt.render(yt,he)};function Cl(y,P,k,O){F!==null&&y.isNodeMaterial&&F.setObject(O,y),de===!0&&Z.setState(y,k,!1),y.transparent===!0&&y.side===wn&&y.forceSinglePass===!1?(y.side=Oe,y.needsUpdate=!0,is(y,P,O),y.side=ii,y.needsUpdate=!0,is(y,P,O),y.side=wn):is(y,P,O)}this.compile=function(y,P,k=null){k===null&&(k=y),F!==null&&F.renderStart(y,P,k),E=Y.get(k),E.init(P),b.push(E),k.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),y!==k&&y.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),ze=this.localClippingEnabled,de=Z.init(this.clippingPlanes,ze),de===!0&&Z.setGlobalState(this.clippingPlanes,P),F!==null&&at.render(E.state.shadowsArray,k,P);let O=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){let lt=ht[xt];Cl(lt,k,P,z),O.add(lt)}else Cl(ht,k,P,z),O.add(ht)}),E=b.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(y,P,k=null){let O=this.compile(y,P,k);return new Promise(z=>{function ht(){if(O.forEach(function(xt){let gt=wt.get(xt).currentProgram;(gt===void 0||gt.isReady())&&O.delete(xt)}),O.size===0){z(y);return}setTimeout(ht,10)}ie.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let no=null;function iu(y){no&&no(y)}function Il(){ai.stop()}function Pl(){ai.start()}let ai=new bh;ai.setAnimationLoop(iu),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(y){no=y,nt.setAnimationLoop(y),y===null?ai.stop():ai.start()},nt.addEventListener("sessionstart",Il),nt.addEventListener("sessionend",Pl),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(y,P);let k=nt.enabled===!0&&nt.isPresenting===!0,O=N!==null&&(Q===null||k)&&N.begin(C,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,P,Q),E=Y.get(y,b.length),E.init(P),E.state.textureUnits=Dt.getTextureUnits(),b.push(E),ae.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?be.setFromArrayCamera(P):kt.setFromProjectionMatrix(ae,tn,P.reversedDepth),ze=this.localClippingEnabled,de=Z.init(this.clippingPlanes,ze),w=ct.get(y,_.length),w.init(),_.push(w),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let xt=C.xr.getDepthSensingMesh();xt!==null&&io(xt,P,-1/0,C.sortObjects)}io(y,P,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Ut,ce),Je=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Je&&R.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),de===!0&&Z.beginShadows();let z=E.state.shadowsArray;if(at.render(z,y,P),de===!0&&Z.endShadows(),(O&&N.hasRenderPass())===!1){let xt=w.opaque,lt=w.transmissive;if(E.setupLights(),P.isArrayCamera){let gt=P.cameras;if(lt.length>0)for(let St=0,Nt=gt.length;St<Nt;St++){let Gt=gt[St];Dl(xt,lt,y,Gt)}Je&&R.render(y);for(let St=0,Nt=gt.length;St<Nt;St++){let Gt=gt[St];Ll(w,y,Gt,Gt.viewport)}}else lt.length>0&&Dl(xt,lt,y,P),Je&&R.render(y),Ll(w,y,P)}Q!==null&&V===0&&(Dt.updateMultisampleRenderTarget(Q),Dt.updateRenderTargetMipmap(Q)),O&&N.end(C),y.isScene===!0&&y.onAfterRender(C,y,P),rt.resetDefaultState(),W=-1,J=null,b.pop(),b.length>0?(E=b[b.length-1],Dt.setTextureUnits(E.state.textureUnits),de===!0&&Z.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function io(y,P,k,O){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let xt=P.isArrayCamera?be:kt;if(!y.frustumCulled||y.intersectsFrustum(xt)){O&&_e.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ae);let lt=et.update(y),gt=y.material;gt.visible&&w.push(y,lt,gt,k,_e.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let xt=P.isArrayCamera?be:kt;if(!y.frustumCulled||y.intersectsFrustum(xt)){let lt=et.update(y),gt=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),_e.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),_e.copy(lt.boundingSphere.center)),_e.applyMatrix4(y.matrixWorld).applyMatrix4(ae)),Array.isArray(gt)){let St=lt.groups;for(let Nt=0,Gt=St.length;Nt<Gt;Nt++){let yt=St[Nt],Vt=gt[yt.materialIndex];Vt&&Vt.visible&&w.push(y,lt,Vt,k,_e.z,yt,P)}}else gt.visible&&w.push(y,lt,gt,k,_e.z,null,P)}}}let ht=y.children;for(let xt=0,lt=ht.length;xt<lt;xt++)io(ht[xt],P,k,O)}function Ll(y,P,k,O){let{opaque:z,transmissive:ht,transparent:xt}=y;E.setupLightsView(k),de===!0&&Z.setGlobalState(C.clippingPlanes,k),O&&ut.viewport(tt.copy(O)),z.length>0&&js(z,P,k),ht.length>0&&js(ht,P,k),xt.length>0&&js(xt,P,k),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Dl(y,P,k,O){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let yt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Xe(1,1,{generateMipmaps:!0,type:yt?mn:Ye,minFilter:Vn,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let ht=E.state.transmissionRenderTarget[O.id],xt=O.viewport||tt;ht.setSize(xt.z*C.transmissionResolutionScale,xt.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),gt=C.getActiveCubeFace(),St=C.getActiveMipmapLevel();C.setRenderTarget(ht),C.getClearColor($),pt=C.getClearAlpha(),pt<1&&C.setClearColor(16777215,.5),C.clear(),Je&&R.render(k);let Nt=C.toneMapping;C.toneMapping=En;let Gt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),de===!0&&Z.setGlobalState(C.clippingPlanes,O),js(y,k,O),Dt.updateMultisampleRenderTarget(ht),Dt.updateRenderTargetMipmap(ht),ie.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let Vt=0,he=P.length;Vt<he;Vt++){let ee=P[Vt],{object:Qt,geometry:Ae,material:Mt,group:De}=ee;if(Mt.side===wn&&Qt.layers.test(O.layers)){let Yt=Mt.side;Mt.side=Oe,Mt.needsUpdate=!0,Nl(Qt,k,O,Ae,Mt,De),Mt.side=Yt,Mt.needsUpdate=!0,yt=!0}}yt===!0&&(Dt.updateMultisampleRenderTarget(ht),Dt.updateRenderTargetMipmap(ht))}C.setRenderTarget(lt,gt,St),C.setClearColor($,pt),Gt!==void 0&&(O.viewport=Gt),C.toneMapping=Nt}function js(y,P,k){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ht=y.length;z<ht;z++){let xt=y[z],{object:lt,geometry:gt,group:St}=xt,Nt=xt.material;Nt.allowOverride===!0&&O!==null&&(Nt=O),lt.layers.test(k.layers)&&Nl(lt,P,k,gt,Nt,St)}}function Nl(y,P,k,O,z,ht){F!==null&&z.isNodeMaterial&&F.setObject(y,z),y.onBeforeRender(C,P,k,O,z,ht),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(C,P,k,O,y,ht),z.transparent===!0&&z.side===wn&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,C.renderBufferDirect(k,P,O,z,y,ht),z.side=ii,z.needsUpdate=!0,C.renderBufferDirect(k,P,O,z,y,ht),z.side=wn):C.renderBufferDirect(k,P,O,z,y,ht),y.onAfterRender(C,P,k,O,z,ht)}function Ul(y){let P=0;for(let k of y)k.texture!==null&&P++;return P}function is(y,P,k){P.isScene!==!0&&(P=Ze);let O=wt.get(y),z=E.state.lights,ht=E.state.shadowsArray,xt=z.state.version,lt=j.getParameters(y,z.state,ht,P,k,E.state.lightProbeGridArray),gt=j.getProgramCacheKey(lt),St=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=T.get(y.envMap||O.environment,Nt),O.envMapRotation=O.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,St===void 0&&(y.addEventListener("dispose",Kt),St=new Map,O.programs=St,O.programVariants=new Map);let Gt=St.get(gt);if(Gt!==void 0){if(O.currentProgram===Gt&&O.lightsStateVersion===xt)return Ol(y,lt),Gt}else lt.uniforms=j.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,k,lt),y.onBeforeCompile(lt,C),Gt=j.acquireProgram(lt,gt),St.set(gt,Gt),O.uniforms=lt.uniforms;let yt=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(yt.clippingPlanes=Z.uniform),Ol(y,lt),O.needsLights=ou(y),O.lightsStateVersion=xt,O.needsLights&&(yt.ambientLightColor.value=z.state.ambient,yt.lightProbe.value=z.state.probe,yt.sunLights.value=z.state.sun,yt.sunLightShadows.value=z.state.sunShadow,yt.directionalLights.value=z.state.directional,yt.directionalLightShadows.value=z.state.directionalShadow,yt.spotLights.value=z.state.spot,yt.spotLightShadows.value=z.state.spotShadow,yt.rectAreaLights.value=z.state.rectArea,yt.ltc_1.value=z.state.rectAreaLTC1,yt.ltc_2.value=z.state.rectAreaLTC2,yt.pointLights.value=z.state.point,yt.pointLightShadows.value=z.state.pointShadow,yt.hemisphereLights.value=z.state.hemi,yt.sunShadowMatrix.value=z.state.sunShadowMatrix,yt.sunShadowCascade.value=z.state.sunShadowCascade,yt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,yt.spotLightMatrix.value=z.state.spotLightMatrix,yt.spotLightMap.value=z.state.spotLightMap,yt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Ul(E.state.lightProbeGridArray),O.currentProgram=Gt,O.uniformsList=null,Gt}function su(y,P,k,O,z){let ht=wt.get(y),xt=ht.currentProgram.id+","+O+","+z,lt=ht.programVariants.get(xt);return lt===void 0?(lt=is(y,P,k),ht.programVariants.set(xt,lt)):(ht.currentProgram=lt,ht.uniformsList=null,ht.outputColorSpace=O,ht.toneMapping=z),lt}function Fl(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=ji.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function Ol(y,P){let k=wt.get(y);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function ru(y,P,k,O,z){P.isScene!==!0&&(P=Ze),Dt.resetTextureUnits();let ht=P.fog,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,lt=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ht.workingColorSpace,gt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,St=T.get(O.envMap||xt,gt),Nt=O.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Gt=!!k.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),yt=!!k.morphAttributes.position,Vt=!!k.morphAttributes.normal,he=!!k.morphAttributes.color,ee=En;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ee=C.toneMapping);let Qt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ae=Qt!==void 0?Qt.length:0,Mt=wt.get(O),De=E.state.lights;if(de===!0&&(ze===!0||y!==J)){let oe=y===J&&O.id===W;Z.setState(O,y,oe)}let Yt=!1,oi=!1;O.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==De.state.version||z.isBatchedMesh&&Mt.batching===!1||!z.isBatchedMesh&&Mt.batching===!0||z.isBatchedMesh&&Mt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Mt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Mt.instancing===!1||!z.isInstancedMesh&&Mt.instancing===!0||z.isSkinnedMesh&&Mt.skinning===!1||!z.isSkinnedMesh&&Mt.skinning===!0||z.isInstancedMesh&&Mt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Mt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Mt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Mt.instancingMorph===!1&&z.morphTexture!==null||Mt.envMap!==St||O.fog===!0&&Mt.fog!==ht||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Z.numPlanes||Mt.numIntersection!==Z.numIntersection)||Mt.vertexAlphas!==Nt||Mt.vertexTangents!==Gt||Mt.morphTargets!==yt||Mt.morphNormals!==Vt||Mt.morphColors!==he||Mt.morphTargetsCount!==Ae||Mt.numLightProbeGrids!==Ul(E.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==ee)&&(oi=!0):(Yt=!0,Mt.__version=O.version);let we=Mt.currentProgram;(Yt===!0||oi===!0)&&(we=oi===!0?su(O,P,z,lt,ee):is(O,P,z),F&&O.isNodeMaterial&&F.onUpdateProgram(O,we,Mt));let Qs=!1,qn=!1,li=!1,qt=we.getUniforms(),Te=Mt.uniforms;if(ut.useProgram(we.program)&&(Qs=!0,qn=!0,li=!0),O.id!==W&&(W=O.id,qn=!0),Qs||J!==y){ut.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",y.projectionMatrix),qt.setValue(D,"viewMatrix",y.matrixWorldInverse);let ve=qt.map.cameraPosition;ve!==void 0&&ve.setValue(D,vn.setFromMatrixPosition(y.matrixWorld)),se.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&qt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,qn=!0,li=!0)}if(Mt.needsLights&&(De.state.sunShadowMap.length>0&&qt.setValue(D,"sunShadowMap",De.state.sunShadowMap,Dt),De.state.directionalShadowMap.length>0&&qt.setValue(D,"directionalShadowMap",De.state.directionalShadowMap,Dt),De.state.spotShadowMap.length>0&&qt.setValue(D,"spotShadowMap",De.state.spotShadowMap,Dt),De.state.pointShadowMap.length>0&&qt.setValue(D,"pointShadowMap",De.state.pointShadowMap,Dt)),z.isSkinnedMesh){qt.setOptional(D,z,"bindMatrix"),qt.setOptional(D,z,"bindMatrixInverse");let oe=z.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),qt.setValue(D,"boneTexture",oe.boneTexture,Dt))}z.isBatchedMesh&&(qt.setOptional(D,z,"batchingTexture"),qt.setValue(D,"batchingTexture",z._matricesTexture,Dt),qt.setOptional(D,z,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",z._indirectTexture,Dt),qt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",z._colorsTexture,Dt));let ln=k.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&K.update(z,k,we),(qn||Mt.receiveShadow!==z.receiveShadow)&&(Mt.receiveShadow=z.receiveShadow,qt.setValue(D,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Te.envMapIntensity.value=P.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=ig()),qn){if(qt.setValue(D,"toneMappingExposure",C.toneMappingExposure),Mt.needsLights&&au(Te,li),ht&&O.fog===!0&&st.refreshFogUniforms(Te,ht),st.refreshMaterialUniforms(Te,O,mt,At,E.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let oe=S,ve=0;for(let Pn of E.state.lightProbeGridArray)Pn.texture!==null&&(oe.textures[ve]=Pn.texture,oe.min[ve]=Pn.boundingBox.min,oe.max[ve]=Pn.boundingBox.max,oe.resolution[ve]=Pn.resolution,ve++);for(let Pn in oe)oe[Pn].length=ve;Te.probesSH.value=oe.textures,Te.probesMin.value=oe.min,Te.probesMax.value=oe.max,Te.probesResolution.value=oe.resolution}ji.upload(D,Fl(Mt),Te,Dt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ji.upload(D,Fl(Mt),Te,Dt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&qt.setValue(D,"center",z.center),qt.setValue(D,"modelViewMatrix",z.modelViewMatrix),qt.setValue(D,"normalMatrix",z.normalMatrix),qt.setValue(D,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let oe=O.uniformsGroups;for(let ve=0,Pn=oe.length;ve<Pn;ve++){let zl=oe[ve];bt.update(zl,we),bt.bind(zl,we)}}return we}function au(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function ou(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,P,k){let O=wt.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),wt.get(y.texture).__webglTexture=P,wt.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:k,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let k=wt.get(y);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,k=0){Q=y,q=P,V=k;let O=null,z=!1,ht=!1;if(y){let lt=wt.get(y);if(lt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(D.FRAMEBUFFER,lt.__webglFramebuffer),tt.copy(y.viewport),_t.copy(y.scissor),Pt=y.scissorTest,ut.viewport(tt),ut.scissor(_t),ut.setScissorTest(Pt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(y);else if(lt.__hasExternalTextures)Dt.rebindTextures(y,wt.get(y.texture).__webglTexture,wt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Nt=y.depthTexture;if(lt.__boundDepthTexture!==Nt){if(Nt!==null&&wt.has(Nt)&&(y.width!==Nt.image.width||y.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(y)}}let gt=y.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ht=!0);let St=wt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(St[P])?O=St[P][k]:O=St[P],z=!0):y.samples>0&&Dt.useMultisampledRTT(y)===!1?O=wt.get(y).__webglMultisampledFramebuffer:Array.isArray(St)?O=St[k]:O=St,tt.copy(y.viewport),_t.copy(y.scissor),Pt=y.scissorTest}else tt.copy(Ct).multiplyScalar(mt).floor(),_t.copy(Jt).multiplyScalar(mt).floor(),Pt=jt;if(k!==0&&(O=G),ut.bindFramebuffer(D.FRAMEBUFFER,O)&&ut.drawBuffers(y,O),ut.viewport(tt),ut.scissor(_t),ut.setScissorTest(Pt),z){let lt=wt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,lt.__webglTexture,k)}else if(ht){let lt=P;for(let gt=0;gt<y.textures.length;gt++){let St=wt.get(y.textures[gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+gt,St.__webglTexture,k,lt)}}else if(y!==null&&k!==0){let lt=wt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,k)}W=-1};function Bl(y){let P=wt.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=se.textureFormatReadable(y.format),P.__typeReadable=se.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,k,O,z,ht,xt,lt=0){if(!(y&&y.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(gt=gt[xt],Array.isArray(gt)&&(gt=gt[0])),gt){ut.bindFramebuffer(D.FRAMEBUFFER,gt);try{let St=y.textures[lt],Nt=St.format,Gt=St.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let yt=Bl(St);if(yt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-O&&k>=0&&k<=y.height-z&&D.readPixels(P,k,O,z,it.convert(Nt),it.convert(Gt),ht)}finally{let St=Q!==null?wt.get(Q).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(y,P,k,O,z,ht,xt,lt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(gt=gt[xt],Array.isArray(gt)&&(gt=gt[0])),gt)if(P>=0&&P<=y.width-O&&k>=0&&k<=y.height-z){ut.bindFramebuffer(D.FRAMEBUFFER,gt);let St=y.textures[lt],Nt=St.format,Gt=St.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let yt=Bl(St);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Vt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(P,k,O,z,it.convert(Nt),it.convert(Gt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let he=Q!==null?wt.get(Q).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,he);let ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $c(D,ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Vt),D.deleteSync(ee),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,k=0){let O=Math.pow(2,-k),z=Math.floor(y.image.width*O),ht=Math.floor(y.image.height*O),xt=P!==null?P.x:0,lt=P!==null?P.y:0;Dt.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,xt,lt,z,ht),ut.unbindTexture()},this.copyTextureToTexture=function(y,P,k=null,O=null,z=0,ht=0){let xt,lt,gt,St,Nt,Gt,yt,Vt,he,ee=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(k!==null)xt=k.max.x-k.min.x,lt=k.max.y-k.min.y,gt=k.isBox3?k.max.z-k.min.z:1,St=k.min.x,Nt=k.min.y,Gt=k.isBox3?k.min.z:0;else{let qt=Math.pow(2,-z);xt=Math.floor(ee.width*qt),lt=Math.floor(ee.height*qt),y.isDataArrayTexture?gt=ee.depth:y.isData3DTexture?gt=Math.floor(ee.depth*qt):gt=1,St=0,Nt=0,Gt=0}O!==null?(yt=O.x,Vt=O.y,he=O.z):(yt=0,Vt=0,he=0);let Qt=it.convert(P.format),Ae=it.convert(P.type),Mt;P.isData3DTexture?(Dt.setTexture3D(P,0),Mt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Dt.setTexture2DArray(P,0),Mt=D.TEXTURE_2D_ARRAY):(Dt.setTexture2D(P,0),Mt=D.TEXTURE_2D),ut.activeTexture(D.TEXTURE0),ut.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),ut.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ut.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let De=ut.getParameter(D.UNPACK_ROW_LENGTH),Yt=ut.getParameter(D.UNPACK_IMAGE_HEIGHT),oi=ut.getParameter(D.UNPACK_SKIP_PIXELS),we=ut.getParameter(D.UNPACK_SKIP_ROWS),Qs=ut.getParameter(D.UNPACK_SKIP_IMAGES);ut.pixelStorei(D.UNPACK_ROW_LENGTH,ee.width),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ee.height),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,St),ut.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);let qn=y.isDataArrayTexture||y.isData3DTexture,li=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let qt=wt.get(y),Te=wt.get(P),ln=wt.get(qt.__renderTarget),oe=wt.get(Te.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ve=0;ve<gt;ve++)qn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(y).__webglTexture,z,Gt+ve),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,ht,he+ve)),D.blitFramebuffer(St,Nt,St+xt,Nt+lt,yt,Vt,yt+xt,Vt+lt,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||wt.has(y)){let qt=wt.get(y),Te=wt.get(P);ut.bindFramebuffer(D.READ_FRAMEBUFFER,I),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let ln=0;ln<gt;ln++)qn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,z,Gt+ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,z),li?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.__webglTexture,ht,he+ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,ht),z!==0?D.blitFramebuffer(St,Nt,St+xt,Nt+lt,yt,Vt,yt+xt,Vt+lt,D.COLOR_BUFFER_BIT,D.NEAREST):li?D.copyTexSubImage3D(Mt,ht,yt,Vt,he+ln,St,Nt,xt,lt):D.copyTexSubImage2D(Mt,ht,yt,Vt,St,Nt,xt,lt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else li?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Mt,ht,yt,Vt,he,xt,lt,gt,Qt,Ae,ee.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Mt,ht,yt,Vt,he,xt,lt,gt,Qt,ee.data):D.texSubImage3D(Mt,ht,yt,Vt,he,xt,lt,gt,Qt,Ae,ee):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,yt,Vt,xt,lt,Qt,Ae,ee.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,yt,Vt,ee.width,ee.height,Qt,ee.data):D.texSubImage2D(D.TEXTURE_2D,ht,yt,Vt,xt,lt,Qt,Ae,ee);ut.pixelStorei(D.UNPACK_ROW_LENGTH,De),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Yt),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,oi),ut.pixelStorei(D.UNPACK_SKIP_ROWS,we),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,Qs),ht===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Mt),ut.unbindTexture()},this.initRenderTarget=function(y){wt.get(y).__webglFramebuffer===void 0&&Dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Dt.setTextureCube(y,0):y.isData3DTexture?Dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Dt.setTexture2DArray(y,0):Dt.setTexture2D(y,0),ut.unbindTexture()},this.resetState=function(){q=0,V=0,Q=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};function Uh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ce;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Nh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let g=Nh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Nh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ke(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var sg=`
attribute float exposure;
varying vec3 nView,pos,local;
varying vec2 tex;
varying float shade;
void main(){
   nView=normalMatrix*normal;
   vec4 p=modelViewMatrix*vec4(position,1.);
   pos=p.xyz;
   tex=uv;
   local=position;
   shade=exposure;
   gl_Position=projectionMatrix*p;
}`,rg=`
varying vec3 nView,pos,local;
varying vec2 tex;
varying float shade;
uniform vec3 tint;
uniform float shine;
uniform sampler2D art;
float power(float x,float n){return pow(max(x,0.),n);}
float noise(vec3 p){
 p=fract(p*vec3(.1031,.103,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
void main(){
 vec3 v=normalize(-pos), n=normalize(nView);
 vec3 r=reflect(-v,n);
 float grain=noise(floor(local*263.))-.5;
 vec3 k=normalize(vec3(-.55,.82,.57));
 vec3 edge=normalize(vec3(.78,.45,-.63));
 vec3 blue=normalize(vec3(-.83,.33,-.48));
 float light=dot(n,k);
 float nl=max(light,0.);
 float f=1.-max(0.,dot(v,n));
 float ao=smoothstep(-.05,1.2,shade);
 vec3 base=tint;
 #ifdef PRINT
   vec4 img=texture2D(art,tex);
   if(img.a<.4)discard;
   base=img.rgb;
 #endif
 #ifdef FACE
   vec2 p=vec2(abs(local.x),local.y);
   float blush=exp(-dot(pow(abs(p-vec2(.64,-.35)),vec2(2.)),vec2(11.,38.)));
   base=mix(base,vec3(.96,.29,.19),.38*blush);
   float beard=.036*grain-.914+.18*p.x+.8*pow(p.x,4.);
   float beardMask=1.-smoothstep(beard-.07,beard+.12,p.y);
   base=mix(base,vec3(.09,.062,.075)+grain*.088,.96*beardMask);
   float goatee=(1.-smoothstep(.09,.15,p.x+grain*.04))*smoothstep(-.92,-.85,p.y)*(1.-smoothstep(-.84,-.78,p.y));
   base=mix(base,vec3(.19,.115,.068),goatee*.7);
 #endif
 vec3 soft=vec3(.295,.25,.28)+vec3(.81,.85,.84)*smoothstep(-.86,1.,light);
 vec3 bounce=vec3(.176,.15,.135)*power(dot(n,normalize(vec3(.38,-.97,.15))),2.);
 float edgeWhite=power(dot(n,edge),4.);
 float edgeBlue=power(dot(n,blue),4.);
 vec3 rim=vec3(1.,.86,.69)*edgeWhite+vec3(.72,.8,1.)*edgeBlue;
 vec3 color=base*(soft+bounce);
 float highlight=power(dot(r,k),13.)*.33+power(dot(r,k),55.)*.42;
 float strip=smoothstep(.82,.94,dot(r,normalize(vec3(-.65,.81,.06))));
 vec3 spec=(vec3(highlight)+vec3(.8,.89,1.)*strip*.53+rim*.63)*shine;
 #if defined(FACE)||defined(SKIN)
   color+=base*vec3(.069,.012,.0)*(1.-nl);
   color+=vec3(1.,.46,.11)*power(f,2.)*.17;
   color*=mix(vec3(.49,.218,.135),vec3(1.),ao);
   color+=vec3(1.,.7,.58)*(power(dot(r,k),6.)*.104+highlight*.13)*ao;
   color+=rim*vec3(.85,.46,.29)*shade;
 #else
   color*=.2+.8*ao;
   color+=rim*.4*shade;
   color+=spec*ao;
 #endif
 #ifdef HAIR
   color+=vec3(.68,.68,.76)*(.14*power(dot(r,k),3.)+.14*power(dot(r,k),47.))*ao;
   color+=rim*.48*ao+vec3(.26,.28,.34)*power(f,4.)*ao;
 #endif
 #ifdef FABRIC
   color+=vec3(.53,.53,.62)*(.44*power(f,2.)+.054*nl)*ao;
   color+=.067*grain*(.24+.76*ao);
 #endif
 #ifdef METAL
   float m=r.y+.18*r.x;
   float bank=smoothstep(-.12,.01,m)-smoothstep(.02,.42,m);
   float val=.48+.42*smoothstep(-.72,-.1,m)+.47*smoothstep(.12,.64,m)-.68*bank;
   val+=.24*sin(3.*r.x+2.*r.z)+.23*smoothstep(.90,.96,abs(r.x));
   vec3 env=mix(vec3(.85,.75,.66),vec3(.72,.84,1.),smoothstep(.0,.5,m));
   color=mix(color,base*val*env*(.12+.89*ao)+spec*.46,.88);
 #endif
 #ifdef DISPLAY
  color=base+vec3(.17,.16,.16)*power(max(0.,r.y),3.);
 #endif
 #ifdef LED
   color=base;
 #endif
 gl_FragColor=vec4(color+grain*.028,1.);
}`;function Xt(i,t=.25,e="",n=null){let s=new sn({defines:e?{[e]:1}:{},uniforms:{tint:{value:new Wt(i).convertLinearToSRGB()},shine:{value:t},art:{value:n}},vertexShader:sg,fragmentShader:rg});return s.defaultAttributeValues={...s.defaultAttributeValues,exposure:[1]},s}var Fh=Xt(16775405,.54),Xs=Xt(16051684,.29),es=Xt(2105381,.38),ey=Xt(1395455,.56),rn=Xt(1512730,.19),bi=Xt(16726036,.57),ny=Xt(16755504,.9,"METAL"),an=Xt(7828856,.75,"METAL"),ns=Xt(15197667,1,"METAL"),qs=Xt(16776156,0,"LED");var Ys=new L;function on(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ys.copy(t),Ys[n]=0,Ys.normalize();let l=.5*a/(a+o),h=1-Ys.angleTo(i)/c;return Math.sign(Ys[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Ka=class i extends An{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new L,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[M+0]=on(x,l,"z","y",r,n),f[M+1]=1-on(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[M+0]=1-on(x,l,"z","y",r,n),f[M+1]=1-on(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[M+0]=1-on(x,l,"x","z",r,t),f[M+1]=on(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-on(x,l,"x","z",r,t),f[M+1]=1-on(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-on(x,l,"x","y",r,t),f[M+1]=1-on(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[M+0]=on(x,l,"x","y",r,t),f[M+1]=1-on(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Be=Math.PI;function Oh(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}var Pe=(i,...t)=>Oh(i,new Me,...t);function _n(i,t,e,...n){return Oh(i,new Ge(e,t),...n)}function $t(i,t,e,n,s,r,...a){return _n(i,t,r?new Ka(e,n,s,r<.05?1:2,r):new An(e,n,s),...a)}function ge(i,t,e,n,s,r=0,a=0,o=0,c=1,l=22){let h=new Cs(1,l,Math.floor(l*.65)),{position:d,normal:u}=h.attributes,f=(g,x)=>Math.sign(g)*Math.pow(Math.abs(g)<1e-7?0:Math.abs(g),x);for(let g=0;g<d.count;g++){let x=d.getX(g),m=d.getY(g),p=d.getZ(g);d.setXYZ(g,e*f(x,c),n*f(m,c),s*f(p,c)),u.setXYZ(g,f(x,2-c)/e,f(m,2-c)/n,f(p,2-c)/s)}return h.normalizeNormals(),_n(i,t,h,r,a,o)}function $e(i,t,e,n,s,r,a,o="y",c=e,l=28){let h=_n(i,t,new ws(e,c,n,l),s,r,a);return o==="x"&&(h.rotation.z=-Be/2),o==="z"&&(h.rotation.x=Be/2),h}function Ti(i,t,e,n,s,r,a,o="z",c=36){let l=_n(i,t,new gi(e,n,8,c),s,r,a);return o==="y"&&(l.rotation.x=Be/2),o==="x"&&(l.rotation.y=Be/2),l}function $s(i,t,e,n,s=36){let r=new kn(n.map(a=>new L(...a)));return _n(i,t,new _i(r,s,e,9,!1))}function ja(i,t){if(typeof document>"u")return typeof OffscreenCanvas>"u"?null:new OffscreenCanvas(i,t);let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Bh(i,t,e,n,s,r,a){let o=null,c=ja(320,Math.round(320*e/t));if(c){let h=c.getContext("2d");h.scale(c.width/t,c.width/t),a(h,t,e),o=new mi(c),o.anisotropy=4}return _n(i,Xt(16777215,.22,"PRINT",o),new Gn(t,e,3,3),n,s,r)}function xn(i,t,e,n=1,s=24,r=12,a=[0,0,1]){let o=new kn(e.map(u=>new L(...u.slice(0,3)))),c=[],l=[],h=new L(...a);for(let u=0;u<=s;u++){let f=u/s,g=o.getPoint(f),x=o.getTangent(f),m=new L().crossVectors(h,x).normalize(),p=new L().crossVectors(x,m),M=f*(e.length-1),A=Math.min(e.length-2,Math.floor(M)),S=Math.max(1e-4,ri.lerp(e[A][3],e[A+1][3],M-A));for(let w=0;w<r;w++){let E=w*2*Be/r,_=g.clone().addScaledVector(m,S*Math.cos(E)).addScaledVector(p,S*n*Math.sin(E));if(c.push(_.x,_.y,_.z),u<s){let b=u*r+w,N=u*r+(w+1)%r;l.push(b,N,b+r,N,N+r,b+r)}}}let d=new Ce;return d.setAttribute("position",new te(c,3)),d.setIndex(l),d.computeVertexNormals(),_n(i,t,d)}var ag=Xt(14324061,.1,"FACE"),og=Xt(13929816,.13,"SKIN"),lg=Xt(14188624,.11,"SKIN"),Js=[2169121,2431514,2169115,1841176,2366238].map(i=>Xt(i,.08,"HAIR")),dy=Xt(1314840,.075),cg=Xt(656903,.32),hg=Xt(4855570,.025),fy=Xt(14053955,.05,"SKIN"),Qa=Xt(1973798,.07,"FABRIC"),wl=Xt(1513244,.09,"FABRIC"),ug=Xt(1249818,.32),zh=Xt(14623497,.6),Zs=Xt(16726547,.48);function dg(i){let t=Pe(i);ge(t,Js[0],1.184,1.118,1.014,0,.369,-.166,.94,32),ge(t,Js[3],1.12,.78,.887,-.006,.918,.108,.93,28);let e=0;function n(s,r=1){xn(t,Js[e++%5],s,r,17,10)}for(let s of[-1,1])for(let r=0;r<5;r++){let a=.51-r*.28;n([[s*.61,1.08,a,.05],[s*.94,.88,a,.21],[s*1.063,.54,a,.196],[s*1.1,.19,a+.05,.12],[s*1.069,-.168+r*.024,a+.127,.003]])}return n([[.2,1.03,.43,.15],[-.35,1.21,.73,.31],[-.94,1.129,.69,.254],[-1.29,.86,.47,.113],[-1.43,.94,.34,.001]],1.2),n([[.53,.98,.43,.1],[.92,1.14,.52,.31],[1.178,.93,.436,.226],[1.32,.711,.34,.099],[1.411,.689,.32,0]]),n([[-.63,1.01,.41,.163],[-.31,1.43,.45,.21],[.21,1.502,.43,.19],[.61,1.673,.37,.082],[.69,1.88,.31,0]]),n([[-.46,1.22,.3,.092],[-.8,1.41,.42,.192],[-1.135,1.385,.541,.111],[-1.31,1.501,.504,0]]),n([[-.59,1.05,.45,.1],[-.155,1.32,.614,.31],[.392,1.39,.642,.24],[.838,1.49,.416,.13],[1.146,1.636,.18,.002]]),n([[.87,1.225,.47,.03],[.544,1.436,.729,.19],[.163,1.515,.618,.222],[-.208,1.69,.46,.09],[-.266,1.83,.38,.001]]),n([[.19,1.1,.71,.05],[-.131,1.363,.85,.21],[-.671,1.312,.872,.29],[-.99,.972,.93,.205],[-1.246,.85,.822,.011]]),n([[-.25,1.334,.7,.081],[.167,1.203,.88,.295],[.67,1.135,.85,.3],[1.09,.899,.61,.237],[1.318,.938,.47,.003]]),n([[-.73,1.31,.61,.18],[-.93,1.02,.81,.19],[-1.04,.737,.725,.17],[-1.043,.457,.656,.12],[-1.132,.279,.538,.001]]),n([[.91,1.11,.61,.08],[1.058,.858,.65,.19],[1.102,.58,.626,.116],[1.227,.437,.57,.01]]),n([[.062,1.38,.799,.08],[.552,1.196,1.037,.211],[.853,.931,.98,.22],[.974,.573,.787,.128],[1.074,.488,.76,.004]]),n([[.066,1.3,.85,.06],[-.28,1.188,1.035,.212],[-.613,.95,1.102,.22],[-.858,.713,.873,.165],[-1.073,.538,.777,.105],[-1.233,.584,.677,.002]]),n([[.38,1.37,.868,.07],[.021,1.193,1.102,.212],[-.518,.963,1.117,.233],[-.748,.709,1.05,.131],[-.748,.427,.966,.003]],.83),n([[-.334,1.27,.931,.117],[-.019,.995,1.138,.177],[.368,.856,1.14,.132],[.616,.664,1.023,.087],[.66,.421,.977,.002]],1.1),n([[.649,1.267,.883,.073],[.36,1.082,1.119,.196],[.11,.891,1.212,.153],[-.298,.737,1.16,.086],[-.549,.493,1.066,.001]],.95),n([[-.051,1.257,1.051,.06],[-.069,.975,1.186,.138],[.089,.751,1.241,.107],[.198,.579,1.201,.073],[.16,.381,1.133,.004]]),n([[.33,1.37,.993,.09],[.5,1.14,1.112,.115],[.813,.954,1.063,.078],[1.009,.782,.894,.003]]),n([[-.93,.941,.867,.043],[-1.21,.74,.79,.053],[-1.32,.76,.63,.001]]),n([[-.34,1.43,.65,.051],[-.502,1.658,.584,.044],[-.471,1.796,.5,.002]]),n([[.61,1.23,.881,.16],[.117,1.38,.974,.117],[-.374,1.235,1.208,.105],[-.716,.96,1.14,.075],[-.756,.813,1.104,.006]]),n([[.62,1.238,.808,.103],[.297,1.18,1.207,.093],[-.207,1.082,1.302,.058],[-.411,.902,1.29,.009]]),n([[.282,1.244,.89,.062],[.413,1.03,1.185,.079],[.639,.85,1.129,.049],[.751,.744,1.095,.004]]),n([[-.292,1.48,.676,.078],[-.632,1.513,.802,.082],[-.959,1.347,.92,.071],[-1.142,1.142,.931,.004]]),n([[-.308,1.13,1.179,.117],[-.537,.96,1.197,.099],[-.717,.839,1.114,.054],[-.94,.761,1.013,.001]]),n([[.16,1.495,.639,.069],[.723,1.504,.793,.088],[.958,1.298,.885,.024],[1.031,1.102,.934,.001]]),n([[.249,.862,1.121,.034],[.344,.659,1.16,.046],[.33,.481,1.093,.022],[.251,.31,1.089,.001]]),t}function El(i){let t=Pe(i),e=[];for(let n=0;n<=32;n++){let s=Be*n/32;e.push([1.416*Math.cos(s),.057+1.683*Math.sin(s),-.168,n<=1||n>=31?.05:.095])}xn(t,rn,e,2.25,44,10),xn(t,Zs,e.map(([n,s,r,a])=>[n*1.04,s*1.062,r,a*.7]),3.3,44,10);for(let n of[-1,1]){let s=Pe(t,n*1.243,-.09,.006);s.rotation.set(.086,n*.11,n*.099),ge(s,ug,.251,.563,.518,0,0,0,.7,28),Ti(s,es,.443,.015,n*.176,0,0,"x",40).scale.y=1.1;let r=Pe(s,n*.33,.025,0);ge(r,zh,.218,.542,.509,-n*.01,.004,0,.65,28),ge(r,Zs,.225,.522,.488,n*.035,.006,0,.732,32),$e(r,ns,.352,.051,n*.214,.01,0,"x",.352,40),$e(r,zh,.34,.058,n*.224,.01,0,"x",.34,40),$e(r,Zs,.315,.065,n*.237,.01,0,"x",.315,40);for(let a=-1;a<2;a++)$t(r,Xs,.019,.128+.101*(a===0),.041,.008,n*.27,0,.084*a).rotation.x=-.19;$e(r,an,.084,.29,n*.019,.561,0),$t(r,Zs,.204,.274,.327,.072,n*-.044,.748,-.042),$e(r,an,.054,.024,n*.071,.713,-.044,"x"),ge(r,qs,.031,.046,.049,n*.171,-.27,.303,1,10);for(let a=0;a<4;a++)ge(r,rn,.016,.019,.019,n*.148,-.032-a*.05,.433-a*.01,.79,8)}return t}function fg(i){let e=ge(i,ag,1.169,1.24,1.09,0,.02,0,.894,64).geometry,n=e.attributes.position;for(let a=0;a<n.count;a++){let o=n.getX(a),c=n.getY(a);n.setX(a,o*(1-.094*Math.max(0,-c-.25))),n.setZ(a,n.getZ(a)*(1+.028*Math.exp(-Math.pow((c+.35)*4,2))))}e.computeVertexNormals();let s=[],r=[];for(let a of[-1,1]){let o=Pe(i,a*.422,-.103,1.054);o.rotation.y=a*.28;let c=Pe(o);ge(c,cg,.105,.169,.064,0,0,0,1,22),ge(c,qs,.029,.038,.012,-.033,.074,.055,1,14),ge(c,Fh,.012,.013,.006,.034,-.07,.058,1,12),s.push(c);let l=Pe(i,a*.482,.243,1.02);l.rotation.set(-.1,a*.337,0),xn(l,Js[0],[[-a*.279,-.014,0,.015],[-a*.22,.012,.013,.08],[-a*.07,.049,.031,.089],[a*.125,.071,.042,.071],[a*.246,.026,.016,.043],[a*.315,-.04,-.022,.005]],.71,24),r.push(l),xn(i,Js[1],[[a*.008,-.51,1.02,.002],[a*.09,-.526,1.043,.039],[a*.2,-.534,1.025,.047],[a*.306,-.565,.983,.029],[a*.382,-.624,.916,.001]],.79)}return ge(i,lg,.166,.142,.158,0,-.309,1.101,.92,26),xn(i,hg,[[-.308,-.636,.955,.004],[-.215,-.685,.949,.019],[-.03,-.718,.945,.025],[.152,-.696,.953,.024],[.319,-.618,.941,.003]],1.22,32),{eyes:s,brows:r}}function pg(i){ge(i,og,.506,.634,.49,0,-1.278,-.057,.85);let t=Pe(i,0,-2.15,-.122);ge(t,Qa,1.835,1.182,.74,0,-.52,0,.8,36),ge(t,wl,1.445,.793,1.097,0,.54,-.401,.82,32);for(let e of[-1,1])ge(t,Qa,.556,1.026,.66,e*1.554,-.671,.05,.9,26).rotation.z=e*.33,xn(t,Qa,[[e*.08,.222,.33,.185],[e*.598,.502,.519,.401],[e*.948,.644,.116,.415],[e*.757,.68,-.56,.46],[e*.12,.573,-.62,.464]],.86,28,18),xn(t,wl,[[e*.03,.132,.719,.024],[e*.49,.401,.83,.065],[e*.962,.704,.49,.049],[e*1.21,.731,-.084,.004]]),xn(t,wl,[[e*.955,.129,.557,0],[e*1.212,.031,.439,.066],[e*1.359,-.294,.47,.115],[e*1.637,-.59,.477,.004]]),xn(t,Qa,[[e*1.177,-.024,.569,0],[e*1.25,-.241,.537,.068],[e*1.452,-.48,.55,.1],[e*1.647,-.754,.62,0]]),Ti(t,an,.069,.015,e*.5,.355,.854),$s(t,rn,.038,[[e*.51,.357,.833],[e*.47,.29,.962],[e*.483,-.197,.911],[e*.538,-1.014,.793]]);return $s(t,Zs,.025,[[1.49,1.62,0],[1.58,1.07,.04],[1.5,.527,.404],[1.21,.073,.71],[1.096,-.5,.776],[1.195,-1.267,.79]])}function mg(i){let t=Pe(i,-.038,-2.975,1.094);t.rotation.set(-.138,.116,-.044),$t(t,an,3.44,2.09,.102,.051,0,0,0),$t(t,Xt(12040385,.24),3.42,2.075,.105,.052,0,0,.009);function e(n,s,r,a,o){let c=Bh(t,r,r,n,s,.068,(l,h)=>{l.translate(h/2,h/2),l.scale(h/200,h/200),l.fillStyle="#fffdf5",l.strokeStyle="#161218",l.lineWidth=9,o(l)});c.rotation.z=a}return e(-1.169,.602,.68,.245,n=>{n.beginPath(),n.arc(0,0,96,0,Be*2),n.fill(),n.fillStyle="#ffcc27",n.beginPath(),n.arc(0,0,85,0,Be*2),n.fill(),n.stroke(),n.fillStyle="#161218";for(let s of[-1,1])n.beginPath(),n.ellipse(s*25,-22,9,26,0,0,2*Be),n.fill();n.beginPath(),n.arc(0,1,51,.3,Be-.3),n.stroke()}),e(1.092,.64,1.033,-.186,n=>{n.beginPath(),n.roundRect(-97,-43,194,86,19),n.fill(),n.fillStyle="#141214",n.beginPath(),n.roundRect(-90,-36,180,72,13),n.fill(),n.fillStyle="#fff",n.font="bold 35px monospace",n.textAlign="center",n.fillText("@kayden-vs",0,12,164)}),e(-.62,.406,.672,-.19,n=>{n.beginPath(),n.roundRect(-92,-49,184,98,44),n.fill(),n.fillStyle="#168cc7",n.font="italic 1000 98px sans-serif",n.textAlign="center",n.fillText("Go",-4,32,149)}),e(.056,.06,.54,0,n=>{n.fillStyle="#222127",n.font="bold 94px monospace",n.textAlign="center",n.fillText("</>",0,20)}),t}function kh(){let i=new Me,t=pg(i),e=mg(i),n=Pe(i),{eyes:s,brows:r}=fg(n),a=dg(n),o=El(n),c=t.geometry.attributes.position.clone(),l=new L(1.47,-.47,.096),h=l.clone().applyEuler(new Tn(-.135,-.221,-.089)),d=new L;function u(f=0,g=0,x=0,m=0,p=0){let M=Math.pow(Math.max(0,Math.sin(f*1.83-.85)),230);n.rotation.set(-.138+.172*x+.025*Math.sin(f*1.8)+m*.117,-.204+g*.402,-.078-.087*g+.011*Math.sin(f)+m*.036),n.position.y=.034*Math.sin(f*1.6)-m*.044,d.copy(l).applyEuler(n.rotation).sub(h).add(n.position);let A=t.geometry.attributes.position;for(let S=0;S<A.count;S++){let w=1-ri.smoothstep(S/A.count,0,.65);A.setXYZ(S,c.getX(S)+d.x*w,c.getY(S)+d.y*w,c.getZ(S)+d.z*w)}A.needsUpdate=!0,a.rotation.x=m*.048,o.rotation.z=m*.013,s.forEach((S,w)=>{S.scale.y=1-.925*Math.max(M,w===1?p:0),S.position.set(.032+g*.038,-.028*x,0),r[w].position.y=.25+.045*(w===0)+p*.083+Math.sin(f*2.14)*.014})}return u(),{root:i,head:n,screen:e,pose:u}}var Gh=[["Go","C++","TS","Py","JS","SQL"],["API","gRPC","Kafka","REST","Proto","{}"],["Pg","SQL","Redis","DB","ORM","Git"],["Test","OTel","CI","AWS","Linux","\u21B5"]].flatMap((i,t)=>i.map((e,n)=>({label:e,category:t===2&&n===5||t===3&&n>=2?4:t})));function to(i,t,e,n,s,r,a,o=512){let c=null,l,h=ja(o,Math.round(o*e/t));h&&(c=new mi(h),c.anisotropy=4,l=h.getContext("2d"),a(l,h.width,h.height,c));let d=_n(i,Xt(16777215,.12,"PRINT",c),new Gn(t,e),n,s,r);return d.paper=l,d}var Rl=Xt(16316924,1,"METAL");function Le(i,t,e,n,s,r,a="left"){i.fillStyle=t,i.font=e,i.textAlign=a,i.fillText(n,s,r)}async function gg(){if(typeof document<"u"){let t=document.querySelector(".photo img");return await t.decode(),t}let i=await fetch(new URL("rohit.webp",import.meta.url));return createImageBitmap(await i.blob())}function Hh(i){let t=new Me,e=Pe(t,0,-.574,0);$t(e,an,2.83,3.79,.14,.065),$t(e,Xs,2.796,3.776,.16,.079);for(let n of[!1,!0]){let s=to(e,2.694,3.681,0,0,n?-.082:.082,(r,a,o,c)=>{r.fillStyle=n?"#fa401b":"#fcf9ef",r.fillRect(0,0,a,o);let l="#131214";n?(Le(r,l,"bold 66px sans-serif","What happens",36,143),Le(r,l,"bold 66px sans-serif","if I run this",36,216),Le(r,l,"bold 66px sans-serif","twice?",36,289),["I keep coming back to this","question. It\u2019s why I care about","everything from duplicate job","alerts to retries in a payment","system."].forEach((h,d)=>Le(r,l,"40px sans-serif",h,36,451+d*54)),Le(r,l,"bold italic 46px sans-serif","\u2014 Rohit",36,822)):(gg().then(h=>{r.save(),r.beginPath(),r.roundRect(27,151,a-54,563,18),r.clip(),r.drawImage(h,27,124,a-54,(a-54)*(h.naturalHeight||h.height)/(h.naturalWidth||h.width)),r.restore(),h.close?.(),c.needsUpdate=!0,i()}).catch(()=>{}),Le(r,l,"bold italic 58px sans-serif","RR.",30,99),Le(r,"#ed3316","bold 28px monospace","BACKEND ENGINEER",a-32,89,"right"),Le(r,l,"bold 78px sans-serif","Rohit Kumar Roy",26,803),Le(r,l,"32px monospace","JOURNALYST  /  INTERN",32,862),Le(r,l,"bold 32px monospace","2026",a-29,862,"right"));for(let h=0;h<170;h++)r.fillRect(31+h*4.17,911,1+Math.abs(Math.cos(h*1.367))*2.68,85)},768);n&&(s.rotation.y=Be)}return $t(e,es,.48,.096,.195,.04,0,1.735,0),$t(e,Rl,.34,.483,.264,.074,0,1.888,.046),$e(e,ns,.085,.14,0,1.827,.159,"z"),Ti(e,Rl,.163,.039,0,2.222,0),$t(e,bi,.42,.63,.111,.045,0,2.686,0),$t(e,an,.468,.103,.193,.031,0,2.914,0),Ti(e,Rl,.24,.046,0,3.11,0),$e(e,ns,.054,.22,0,2.725,0,"z"),$t(e,an,.485,.152,.19,.03,0,2.523,0),{root:t,card:e}}function Wh(){let i=new Me,t=Pe(i);$t(t,rn,4.85,3.448,.54,.248,0,0,-.136),$t(t,Xs,4.88,3.477,.46,.196,0,0,.074),$t(t,es,4.577,3.14,.24,.115,0,0,.23);let e=[],n=Xt(15789281,.285),s=Xt(8486262,.31);Gh.forEach(({label:o,category:c},l)=>{let h=l%6,d=Math.floor(l/6),u=Pe(t,(h-2.5)*.74,(1.5-d)*.75,.388),f=d===0&&!h||d===3&&h===5,g=d===3||h===5,x=f?bi:g?s:n,m=$t(u,x,.704,.704,.448,.064),p=m.geometry.attributes.position;for(let M=0;M<p.count;M++){let A=1-.21*(p.getZ(M)+.224);p.setX(M,p.getX(M)*A),p.setY(M,p.getY(M)*A)}m.geometry.computeVertexNormals(),to(u,.576,.567,0,0,.225,(M,A,S)=>{Le(M,f||g?"#fffcef":"#191817","bold "+A*(o.length>3?.2:o==="\u21B5"?.52:.34)+"px sans-serif",o,A/2,S*.62,"center")},160),e.push({g:u,cap:m,mat:x,category:c})});for(let o of[-1,1])for(let c=0;c<10;c++)$t(t,an,.1,.018,.131,.004,o*2.43,.06*c-.5,.046);let r=Pe(t,-.75,1.73,-.09);$t(r,an,.45,.15,.24,.049,0,0,0),$t(r,rn,.38,.38,.225,.072,0,.212,0);let a=[[0,.38,0],[.015,.62,.03],[.21,.799,.136]];for(let o=0;o<=120;o++){let c=o*Be/6;a.push([.265+o*.0114,.716+.15*Math.cos(c),.091+.15*Math.sin(c)])}return a.push([1.83,.862,.091],[2.05,.85,.091]),$s(r,bi,.059,a,258),$e(r,rn,.132,.375,2.136,.85,.091,"x"),$e(r,ns,.095,.156,2.391,.85,.091,"x"),Ti(r,an,.115,.023,2.24,.85,.091,"x"),{root:i,body:t,caps:e}}function Xh(){let i=new Me,t=Xt(16118255,1,"METAL");for(let[n,s]of[[-1,1.53],[-1,-1.53],[1.24,-.15]])_n(i,t,new gi(.53,.237,28,54),n,s,0);$e(i,t,.238,2.19,-1,0,0,"y",.238,48);let e=new kn([[-1,1.04,0],[-.878,.39,0],[-.491,.016,0],[.004,-.129,0],[.742,-.15,0]].map(n=>new L(...n)));return _n(i,t,new _i(e,48,.237,32,!1)),{root:i}}var Vh="bold 25px monospace",qh=["#fd6934","#bbff5f","#ffcf45","#8bc9ff","#d3a9ff"];function _g(i,t){let e=i.canvas.width,n=i.canvas.height,s=qh[t];i.save(),i.translate(e*.5,n*.5),i.beginPath(),i.roundRect(-e/2,-n/2,e,n,46),i.clip(),i.fillStyle="#121518",i.fillRect(-e/2,-n/2,e,n);let r=i.createRadialGradient(0,0,0,0,0,e*.6);r.addColorStop(0,s+"38"),r.addColorStop(1,s+"02"),i.fillStyle=r,i.fillRect(-e/2,-n/2,e,n),i.fillStyle=s+"47";for(let a=-22;a<=22;a++)for(let o=-15;o<=15;o++)i.fillRect(a*17,o*17,1.6,1.6);i.strokeStyle=i.fillStyle=i.shadowColor=s,i.lineWidth=9,Le(i,s,Vh,"RR\u20130"+(t+1),-e/2+29,-n/2+50),Le(i,s,Vh,["GO","GO","PY","GO","GO"][t],e/2-30,-n/2+50,"right"),i.shadowBlur=14,Le(i,s,"bold 54px monospace",["RELAY","ZARABA","JOBRADAR","SENTINEL-PROXY","CIPHERBIN"][t],0,n*.38,"center"),i.restore()}function xg(i,t,e,n,s){let{width:r,height:a}=t,o=qh[e];i.save(),i.drawImage(t,0,0),i.translate(r*.5,a*.5),i.beginPath(),i.roundRect(-r/2,-a/2,r,a,46),i.clip(),i.strokeStyle=i.fillStyle=i.shadowColor=o,i.shadowBlur=14;function c(h,d,u,f=!1){i.beginPath(),i.arc(h,d,u,0,Math.PI*2),f?i.fill():i.stroke()}function l(h,d,u,f){i.beginPath(),i.moveTo(h,d),i.lineTo(u,f),i.stroke()}if(i.save(),i.translate(0,-32),e===0){for(let h=-1;h<2;h++){i.beginPath(),i.moveTo(-131,0),i.bezierCurveTo(35,0,-50,h*108,134,h*108),i.lineWidth=5,i.stroke();let d=(n*.48+h*.27+2)%1,u=1-d,f=-131*u**3+105*u*u*d-150*u*d*d+134*d**3;c(f,h*108*d*d*(3-2*d),12,!0),i.lineWidth=10,c(157,h*108,20)}c(-164,0,32),c(-164,0,11,!0)}else if(e===1)for(let h=0;h<12;h++){let d=38*Math.sin(h*1.5+n*1.7)+58-h*12,u=55+39*Math.cos(n*2+h*.75);i.lineWidth=5,l(h*32-176,d-u/2-24,h*32-176,d+u/2+24),i.fillRect(h*32-186,d-u/2,20,u)}else if(e===2){i.lineWidth=4,[40,85,130].forEach(h=>c(0,0,h)),l(-154,0,154,0),l(0,-148,0,148);for(let h=0;h<4;h++)c(Math.cos(h*2)*103,Math.sin(h*1.7)*71,9,!0);i.rotate(n*2),i.lineWidth=8,l(0,0,127,0)}else if(e===3){i.beginPath();for(let h=0;h<10;h++)for(let d=0;d<11;d++){let u=d*24-120,f=h*24-107;Math.abs(u)/26+h*.6<9.5&&h>Math.abs(u)/59-.5&&Math.sin(n*3+d+h)>-.84&&i.rect(u,f,16,16)}i.fill()}else{i.textAlign="center";for(let h=-2;h<=2;h++){let d="";for(let u=0;u<16;u++)d+="01AB/7F@"[Math.floor(n*5+u*37+h*7+19)%8];Le(i,o,"bold 35px monospace",h===0?"{ SECRET }":d,0,h*47+5,"center")}}i.restore(),i.shadowBlur=0,i.fillStyle="#0d101552",i.beginPath();for(let h=-a/2;h<a/2;h+=4)i.rect(-r/2,h,r,1.4);if(i.fill(),i.fillStyle="#fffdde0e",i.fillRect(-r/2,Math.sin(n*1.2)*a/2,r,9),s<1){let h=a*(s-.5);i.fillStyle="#12151888",i.fillRect(-r/2,h,r,a),i.fillStyle=o+"bb",i.fillRect(-r/2,h,r,6)}i.restore()}function Yh(){let i=new Me,t=Xt(15129802,.23),e=Xt(9537404,.17);$t(i,e,3.535,3.028,1.38,.28,0,.186,-.752),$t(i,rn,3.98,3.455,.35,.146,0,0,-.1),$t(i,t,4.131,3.54,1.19,.21,0,0,.54),$t(i,e,3.657,2.79,.31,.15,0,.178,1.003),$t(i,rn,3.451,2.612,.186,.092,0,.178,1.09);let n=to(i,3.364,2.509,0,.178,1.201,()=>{},768);for(let l of[-1,1]){$t(i,e,.629,.166,1.206,.08,l*1.396,-1.784,.15);for(let h=0;h<16;h++)$t(i,rn,.035,1.6,.023,.012,l*1.77,.323,-h*.05-.25)}for(let l=0;l<23;l++)$t(i,es,.024,.182,.011,.004,.83+l*.044,-1.39,1.136);$t(i,rn,.55,.204,.021,.01,-1.49,-1.39,1.133),$t(i,bi,.467,.17,.068,.03,-1.49,-1.39,1.155);for(let l=0;l<2;l++)$e(i,e,.084,.049,-1.036+l*.239,-1.397,1.155,"z");ge(i,qs,.031,.031,.036,-.517,-1.39,1.135);for(let l=0;l<16;l++)$t(i,e,1.99,.028,.029,.012,-.437,1.767,.115+.043*l).rotation.x=Be/2;to(i,.42,.21,.287,-1.376,1.141,(l,h,d)=>Le(l,"#2a2221","italic bold 95px sans-serif","RR.",h*.5,d*.76,"center"),256),n.material.defines.DISPLAY=1;let s=n.paper&&ja(n.paper.canvas.width,n.paper.canvas.height),r=-10,a=-1,o=-5;function c(l,h,d){let u=h!==a;u&&(_g(s.getContext("2d"),h),a=h,o=l),d&&(o=-5);let f=Math.min(1,(l-o)*4.2);!u&&!d&&l-r<1/30&&f===1||(xg(n.paper,s,h,l,f),n.material.uniforms.art.value.needsUpdate=!0,r=l)}return{root:i,draw:c}}function vg(){let i=new Me,t=El(i);return t.position.y=-.54,{root:i}}var $h={avatar:kh,computer:Yh,badge:Hh,keys:Wh,merge:Xh,headset:vg};var Zh=Uint8Array.fromBase64("AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAEAAQEBAQEAAAEAAAACAAAAAAIBAAAAAAEAAAEAAQMBAAAAAAAAAAAAAQEAAQEBAQABAAECAgAAAAAAAAEBAAEAAQEAAAABAgIAAAACAAAAAAABAAAAAQIAAAECAAQBAQIBAgABAAAAAAEAAQAAAAABAAEABAIAAgkEAgIBAAAAAAAAAAEAAAAAAAIBAQEBAQABAAIAAAAAAAAAAAAAAAABAQAAAAEAAQECAQABAAEAAQABAQEAAQAAAgAAAAECAQEAAAEAAAAAAAAAAAEAAAEAAgAAAAACAAEAAAECAAAAAAABAAAAAAMAAQAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAQEBAQAAAAAAAQEAAAAAAAECAQAAAAIBAAAAAQAAAAEAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAEAAAEAAQEAAAABAAAAAQAAAAAAAAEBAAEBAQEBAAAAAAAAAAEAAAAAAQIBAQAAAQEAAAABAQAAAAAAAQAAAQAAAAAAAQAAAQACAAABAAAAAQABAgEAAAAAAgAAAgEAAAAAAAAAAQEBAQAAAQAEAAECAQIAAAEAAAEBAAICAwIAAQACAAAAAAEAAAAAAAEBAwAIDxANBgEAAgABAQEAAQEIExAGBAMBAQABAAAAAAABAwMEAgMI1tjX0LINAAAAAgAAAAO4wc7J0MAcBAIDAAEAAAEBAAACBBDF1kMhht7VtCABABUCACLAvdN6K0zf2rgKAAEAAQEAAAADBLje4UMEBgAFtLmgdmNZXHCek6IFCgQADS/izAgEBQMDAgIAAMzgHAQEAwICAAKchm1XXWBbanwBAAECAwEGB+PCFQcDAgMGDs3dAwEBAwACAAADLWxdRzcuPkQcAAMBAgMCBAQd69u4NBUnudbpHgECAQACAwQBAQdlTTUkKCgzCgEBAgEAAgAAB+7r4trV2ePr8AcBAgMCAgAAAwIGXEUrKCAhLwcBAQAAAgAAAQP3+vTu7vT1+PMFAAEBAgAAAAADLnBLOzInKkAYAwEBAgAAAQMH+vz79/X3+vr3DgEBAAACAQEBAYGBaFU4NzpNVAAAAgEDAgEGKf3+/fz5+vz8+ikCAgECAgIBAgycf3NsZVZUY3kSAAMCAAMAB+f9/v/+/f3+/vzuCAECAgYBAQjDuZmJeHJ0fYWPqgsBAgIBBHn4/f/////+///+9W4FBgYLCD2/0cO4rZ+NjZaeq7m+Lg0IDMX2+f3//////////v3vzxML4ejp6ODRzMTAuLW5vsrZ4t7g4ufx+/z+//////////79+vjj4fr49vDp4+DZ187Pz9Pb4Ovw9PT5+/z9/////////////vz7+vr9/fv58/Du5uTk5OXo7fD2+fr9/v/////////////////+/v79/v79/Pv6+fj08/T08fj2+Pz9/f7//////////////////////v///v7+/f39/f39/f38/P7+/v//////////////////////////////////////////////////////////////////////////AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBAQDAgEAAAAAAAEBAgACAgIFBQYGCwsLCwsHBgYGBQUECQgBAwEAAAABAQECAgICAAhGf4WTlJ6dnaKhiYd4YBgJbkgPBAMBAQEAAQADBQIPWHakqLm1uL6/t7C1s6ifnH9ujH9sYhACAAECAAAGEF5pjqSuusPHztjT09rRy8m0qKSMrZudnotvBgIDBAxgbo6LrLjJzuLn6uXp5ubj3tTPwbmty722urqxmyYNKo2XlpyvvdXd6e7x8/T38+/u8+/k4NLL5dzd4LGCure0t7CBobi0z+Lr8vf5+vz9+vj7+vjv6+Ll8O7v3QIDA9Xb0wECBtXf4fH7+vz//////v3+/v339e3w9/j2EgADAEngRgABAkzU7/n9////////////////+/r39evoCgMAAgjUAQADAC3Q6vj9/v///////////////vn15ME1KgMAAQCqAAEABi0nxuP3+//////////////+/PXkvgUABAQBAAVwBQACAQEFBrjn8fr9/v////////779+W+DgIAAgMBAgoMAwEBAAAAAQvR5/P6/P7///7++/v05s0OBAAAAQIBAAABAQIBAQEAAQC82ez0+Pr7+/v59/Ln1b0EBAABAQABAAIBAAABAQACAAGYwODp7vL09PTy7+vcyZsEAQABAAABAAABAQEAAAABAQEOs9DW5ejp7Ovq59zPswoBAQEAAAIBAAABAAAAAQECAAIEIbLDz9LZ2tnXzsCyHwQBAAABAQECAAAAAAAAAAAAAQIDBAuOsLe4ubSzsXcVBAIAAgIBAAABAAAAAAABAgIAAAAAAAAGBgcHBwcHBwQDAwICAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDDQgLCAkFBgYEAwEAAAADAgICAwMCBwMBBQcNu727rm0RBAAFAQECAgIBAQAAAgEDCQkYYbW71tjd3c7Ciw4AAAABAQEAAQACAgQLEE/E0NTW7u7v59bGnHoKAgIAAAEAAQADAQocv9rk7/Lu/Pj3692+nXwdAgEBAAABAAIFBhHN5u31+Pn8/v767+DCjWlLBgAAAQAAAgMFC9Ho7vf6/P7+///89Oa/lGhJDwABAAABAAIFHuvx9/v9/v//////+ePPm3laOwEAAAABAAIL6vX9/v///v/////++vHXsZF0bA0BAgACAgcl7/z+////////////+/Pav6OZhoYGBQAABhXm+v7//////////////fXg1Mm3tKylLwsOUdj2/f//////////+fn6+ffr4tXNzMzL39vi5/f7//////z6+vn59PT19fTy7uXk49/i6OPm6fD0+vv69/P38fD08PHz9ff49vTs5+fl5Ofp7O/y9vn5+ffz8fDw+Pj5+fn6+Pf29PPy8vLz8/X3+fr7+/v7+vn4+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6AAAEAwMAAQADAAABAAABAAAAAAEBBAMEAAQAAQIBAAAAAAEAAAAFBwMHBAQAAQEBAAAAAAAAAAECImB0CwUBAQEBAAAAAAAAAAEdMDWduBsDAgEAAQEAAgAAAQlIUCPGz7YTAwMAAAAAAAAAASxYcyPf5cZnBgABAAEAAAAAAGN5oNno4s2YDQAAAAAAAAABBGOZuuDn4MqTEAIAAQAAAQAAAyuhyOvo38mIEAIBAAAAAAEBAxSZyezx3793EAQBAQEAAQAAAw6a1ebv3bh/AgEBAAAAAQABAA2e3O3x3bMrAQACAAEAAAACAAi85ezn0ZQNAgEAAQEAAAEBAnzn8+bPRg4GAAAAAAEAAQAA6PjqpwsHAgABAQEAAQEAAAIY0EUAAgAAAQEBAAABAQIBBQ/RCAQBAgEAAAAAAQIBAQADAwgJBwQBAgABAAAAAgIAAgABAgEDAgQAAAEAAAABAAABAgAAAwMBAQIAAQEBAQAAAQIBAwEAAgEAAgIAAgAAAQAAAAEBAgIBAgEDAQEAAAABAAEAAQEAAQEAAQAAAgAAAQAAAQIAAAABAAAAAQAAAgACAAABAQEAAAEBAAABAAACAgEAAQAAAAABAQABAQABAAEAAQEAAAAAAAABAQEAAQAAAAABAQEAAAAAAAEAAQAAAQAAAAEBAQAAAAABAQIAAQEAAgEAAAABNURSaX2Daz8WAA8rN0pXc5WYeUYYAxsuSEZaeZOcekYTCyU4R1FhjKScekYUCS1JXlFuk7KrfEUTCS1IXmh8qMa3iEQSAi1KUWGEt9DAiUoSAyVJPTRrwePIlVYVBipKSVGz3+LDjCgJCAMfGZ7O4+O+NQsAAAMGETOk2s4zFAcBAwMEDAgXDREYDQMGAQEEAggOAwoHCQMCAwEJAgcKBQoGCgUAAAMJAwUHAQsECwUAAAEJBQMHAQsGDgcAAgIDBwEEAwMHCgkAAAABBgcKAAQKBwQAAAQCAgoDBAMIBAMBAQADAQQFAAQGBwUDAQIABQAEBQEECAQDAgICAgQCAgACAAMAAAEDAwQDAwABAwIBAAEDAQACAgIEAwMCAQAEBgcDAAACAgIDAAECAQoiIwYIECUcAgAABggUEgEHDBYPAgAAAwsZDgAFAxMGAgABAwwXDwEEAgwGAQAABAwNDgEFAwwGAgAAAA0LDgEEBQgFAQEAAgAGBwAEBQIEAAIBAQoSBQABBQQEAAEAAQQQCAEECQYCAAACBAcLCgEHBAAAAQADBAIHAwIEBAQAAgEAAgEIBAADBAEAAwEAAQAJBAQCAQAFAgEBAgEJBAQCAQAEAAAAAAEHAwUEBAMAAQIAAwMGAgEAAgABAAICAAQCAQICAgECAQAAAQEFBQQAAQIAAwICAAAEBAEDAgAABAEAAAADAwACAwECAgAAAAEDAAAAAwQAAgEBAAIAAAABBQQAAwEAAAIBAQAABAMEAwIBAAMCAgABAwIDAAAAAQEBAQACAAEAAQAAFBUsWJWig19AJBMNDhw4aZx0TCscEAkPEBQzeKBWMCITBQMEBBQ+fphWIBMFBQQEAxA0en0dEAQFBQIDAg4qeGYSCAMEBAADAgspcikLCgMDAwECAwgnaRgHAAMCAQIAAgYvShgHAAIAAwECAQkjIwAHAAEAAAMAAggUCQEAAAMAAQAABAUPBAUEAQMAAAAAAAYPCAMEAQMAAAEAAAIKBQMDAQMAAQAABAILBQIDAQIAAQAAAgMIBAIEAQEBAgAAAQcNBQEBBAUAAgEAAgIJCQEDAAMDAQEAAgYLAQEDAAMDAgAAAQYCAQIDAQMDAwEAAAkCAgIDAAQCAQAAAQoBAgIDBgQDAgIAAgoCAgEDBgYBAgIBBQEDAgACBAQEBAACAwAGAgUBCgQFAwECHSAvP2GEk4NuWEU+QE9wkpeWlYiLhH1zaF5WUU5NTUdCLR8cHTA1RnK+0trYzL6wlKG+0tLVysa5q6GakYRvaV1bXWJyY1pOPjA1PUdaebChpKa2ycjM0tXDx8exsaudlYWAd3BlTExaZGh/bFE1LTg2NzU/PEhIRUVga292eHh+eoFsbW5yaUtRTDEmJzIwJzY1LRUYEBUVGhkWGyghGx0YJB4dJy8zISorISgoJiEfFBQWEhEXGhUECQkACQUCBAYDAwsHCwoPBAwJBAkJDBEYDQoNEhUSEhYWCA8ECgoKCggKCgoGAwMDBgYGBgYGBgYGBgYGCAgICAgIBgYGBggICg0OFxgpKjIrKB4fIRcfLDI7TElKSkpJRkRAPTk1My4hFBURDA0dIC8/YYSTg25YRT5AT3CSl5aViIuEfXNoXlZRTk1NR0ItHxwdCRs5W1tDQRsOCRsTEzCJuMFyMBtePD5dlcvNt5hedUI8XJO72s+pdX45Hl2PsNDVtn5vPCFciaeqpZBvWjIXXJCOdGtpWlUxG12OhVFJWVVJKQ1UgHtHKz9JNiQUU4l/ORo4NjgaDVSJdy4aKjg4GhRehnU9ISo4OBoXX35uPRwqOCkaHVp+bj0cKikpGRRPd249GyIpKRoTTG5uPBoiKSMkEkxuaTwVIiMjGhNMbmk8FRcjIxcTTG5pPBUdIyMZE0xuaTwWHSMnGRNMbmk8Fh0nLhkOTG5pPBYdLj0kDkNubT4gMD1DJQ5DY20+IDBDQyQOR2NtPiA3QzgkD0djZT0oNzhEKghHbWU9KC5ERCoIPnNhPS06REQqCz5zaz0tOkRELQs/a2s9MTpERC0ORmtrRDFEREQtDkZrZkQxRERELRNGa2pFMEdERC0TSGdxTTlHREQtFlBwcUw5R0RELRdQe3FMOFFERC0XVXtxTDxRRAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQBAAAABAYFBQgMDAkJCQkGBQMAAAQDAQEFBAEAAQMEAgMLHFinwMC0sFAXEgsBAAQBAQAAAQEAAAIABg5sncfO0+Tiz83ASA4FBQQAAQIAAQAAAAEAAUSTtdXl7u7r7Oje1sEbBgQBAAABAAAAAQEEGl6Grtzz8/X1+/Xy597LCwoAAQEDAAIBAAIFLy9krd32+fn6/f7++O/myQoEAwICAgABAQEJJDBrr+j5/fv8/v///vjy6x8EAAABAAABAQExPkaX0/X8/v39//////z69+kCBAEAAAIAAAZQVni04Pr+/v7///////79/PMkAwECAgAECYR+hZ3O7fv////////////+/vroEAUAAA0np56iscna7/v///////////////704GMPDdPPy8bJx9fq+Pz/+vP4+Pn5+/z+//779+7b0+za2dPa1+Tr9fTz8fDw9vf5/Pj6/f37+PTw7Ono4uLn7PDz+Pj28/Lx8fP1+Pj59/Tv6ubv6enp6+3y9PX29/f39vb29vb3+Pf29fTy7+zq6ff39/f39/f39/f39/f39/f39/f39/f39/f39wAAAgAABAAAAAAAAQAAAQAAAgEAAQAAAQMBAAIAAQABAAAAAQEAAQAHAQkGAAIAAAAAAAAAAQEABw55WiAOAAIAAAAAAQAAAQIAFr6vR0IYCAIBAAAAAAABAAMBvMrDGGBGDAEAAQAAAQACAwhcwuDpJIxeLQEAAQAAAAABAAmax+fz7saMPgUAAAEBAQAAAgmGvuPw7s6XUwMAAQAAAQEAAQh9suHv8dWZMQEAAQAAAAAAAwh4qdXp8c+cGAAAAAAAAAEAAQhjp8rr7ceECwAAAQEAAQABAAUnm8Lr49erDAIAAgAAAAEAAQMJc7XS1cSgBwMAAAEAAAABAQECCjmv3uneZgEBAAAAAAABAAEBAQADCJbp9c4SCAAAAAEBAAEAAAACBAMKSsTHFggDAAACAQAAAAEBAAEEAAgHBAYBAAABAQABAAAAAAIAAgMJAwEBAQABAAEBAQEAAQEBAgQBAQQCAAIBAAAAAAAAAQADAgIBAgECAAEAAQACAQAAAAAAAQIEAAADAQABAAEAAAEAAQEBAAABAQIAAAAAAAEBAQAAAAAAAQMAAQEAAQEAAQEBAAAAAQAAAwIBAAEAAgABAQEBAQAAAAACAQECAAEBAAAAAAEBAAEAAAACAgEBAAABAAAAAgEBAAAAAAAAAQEAAAAAAAABAAAAAQEAAAAAAgEDAAAAAQEAAGSBjIBhPjIhEgMKK2qWloBYQz0gDwAPOWuRnYZdRD0rDwEPOmydqpx2UD02IAgQOnumt6d/V0AyIwgQRHm80beJVDkhCQARP4G24MyRTjkqFAITRoO54M1qKDAxGAYPSYPD6+7KY0guEgYMKTC66fPYqzAKAAQDCw8vwuXAIxUKAAAEAwkRFQ4TBgkGAQAAAgkICwQMBgUCAQECAgoHCgQJBgQEAQIABQcHBgEEBQYCAwABBwQFBQIBAwcCAQEDCAcCAgAGBQIBAAMCAQcJBAAGBwQAAgEABAcHAAUABgYCAQIDAQQEAwIABAIDAQABBQYBAQAFAAMDAQABCAAEAgADBwEBAAAEBwACAgADBwEBAAAEBQEDAwAGBgIDBAADBgEEAQACBgMCAQAFBCwRAAMnJwoCAAAAIRwAAgQhFgMBAgAHFBUEAAMTDQQAAQAKEREFAAUVDwMAAQALCwsFAAQUCAEAAQAJCAwHAQEOBQABAAEFBwgAAwYNBgQBAQEABgcGAwgIBwQAAAADBwgAAwgJAAACAQIDAwIBBAcIBgEBAAAABAUGAgYICAQBAAEAAgMFAAEKBAAAAAEAAAAAAQIFAgAAAAAAAwMBAwIFAQAAAQAAAwACBQIIBAQBAAEAAwMBBQAEAAABAAEAAAAAAQIEAAABAAAAAAACAAMEBgACAQAAAgMBAAMEAgAAAAEBAAEAAAMAAAECAAAAAQEAAAMAAAABAAACAgAAAQMAAAACAAABAAEAAQIAAAACAAACAAIBAgEEAAADAQADAAACAQIAAwUCAAMAA0NMWXA8JCITDxIYLjZOZWE4Lw4NAAERHQ8walgiHQ4MAAINGgYiXkwlCAUEAQEBCg0oVU8TAgIEAQEBAQcMLkQZAwECAAACAAMFFUATAwAAAAABAQEHDj8OAAYAAQACBAEHDjQaAwEBAAABAAEGDScWAwECAQABAQEABQIOAAAAAAADAgMBBwILAAAAAgIDAgQAAQIHAAAAAAIEAwQAAAQGAAAAAAEBBAEAAAUFAQAAAAEABQAAAQIFAQIAAQEABAEAAwMKAwQBAAEABAADAgkEAgACAQIDAgACAQIGAQACAAACAQACAAUEBQADAAADAQACAgQEBAADAAADAQACAQIEBAUDAAEDAgYCAQIDBQQCAAEDAgcCAAMJAwcCAAIEAwQEAgMJAwUGAAgMDZKYkZBeR0Q7TlxudYWCZEMuJx4iMEVUU01KSEY9Q1NueYCHlpLU1t3f2r+qoaK619jW1MF7TkBGTlt0fYV9e3d6aoGQnK6+x87U0tfh5uTg3MfFvbaZxZh1a0Q2QGV7dn50bmZ1iYqHnbG5x8nJ0oWOi5OMe2liTEBAPD85Pi8xNjM1Myo6PzlCT05jYGZxhYaFjIUmJCkkJSYuHicfIhsXFRgZEQ0WEhEQExMbHB0dHykhHyctJCQmBAYGCAQHAgQHCAgPBwAEDAQMDQoMCgwPGA0PCQwRCwkJCAcNBAYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY7PT40IB4dGxwmMC4tLSQbEwoJCQwiJCYlKCktKyYoLjE0Nzk7kpiRkF5HRDtOXG51hYJkQy4nHiIwRVRTTUpIRj1DU255gIeWkkdKMiARBRYwVUetcRoRGx9Cnc2tuHZBUGeDpL/PuLZsN0Bel8rk3ra5byskXaHf++m5rmgnIF2g0fTkrp1vLCBVh7LUx51uXTEgUl4oKjZuSGgqI1FEEw4WSFZUKyNJPwwMJlZHUiciREIgDyhHRz8wIkROIA8uR0ZPMCJETSYNKkY+TxsfRE00FCo+PjYkGEJNNBUpPjQ2IxhITTkTJjQ0PiIUPVc5ESA0Mz4iFDFLMhEgMzM8IhQxSy0RIDMzPCYUMUk+GCAzOzAgFDtJPBggOzswGho7STwYIDs7NxobO0k8GCY7OisaG0RKPBgmOjorJxtESjwYJjo6NycZRFU9GC86MjkeGURVRBgpMjM9IxlFVT0cJzNIPSMZRVVOHCxISDcbGUVVRyY9SE1CHhxFYEomPU1DQiMcRWBTLDtDQ0IjHEVnUyw+Q0NCHhxQZ1MsOUNOQh4cUGdTLDlOTjgeI1hpWCw5Tk44HilYclgsPE4oZKvj771xMCcod6LQ9fG9cT9Rd5bE5/jxvXNKZpav1+/88b1xUnevuOHz/fG0ZkZ6uL7m+fvhpVxFgr6/5fn53aFhUXy/yev699SVU1OSycPp+vXQj1FThcPB6Pr0zIxRUoPByOz78sqMSlCFyMfs+/DBfENQjcfN8/jfqGY7VJTNzfH33ahmN0mNzc3y8dGdXzdJjM3X7+rIj1Q2VJzX1O7ku4RKOFif1Nvq165wRjNYoNvf4cOaYywfU5nfztGvf1AlH1mfzr23oIJMIiRUlL1/hJCAViIbVHh/S09velcfIzNHSytBamxSGBkvNysfOFZdQxEkMCQfGDBOYj8MFzMsGBEvT188DCIqFxENLU1cPAsbGBcNDi1gWj8NEhsZDhQ1WWc/FiMyLRQcNFlmPRYvQC8cJDpjXjwVMEFCJC4+Y11GLUZfWS4uPmNjSDBbamAuLj50bE5AbHdfLi5Sf4lqXHp8WS42VoiVc115dVw29Pvy+/ry8vru+vfu7vfu9/fu7vfi9+Xi4uXP5dDP+//6///6+v/3//f39/f39/f39/fl9+Ll5eLQ4svQ/6T/pKP//6P3o6/396/3r6/396/ir7Di4rDLsKfLpLKjsr2jo72vvcmvr8mvycmvr8mwycSwsMSnxLWnssi9yNe9vdfJ19zJydzJ3NzJydzE3NfExNe118m14+jt6Pbt7fb09vz09Pz0/Pz09Pz3/P739/76/v766On26fj29vj8+P/8/P/8///8/P/+///+/v/+///+6c74zs74+M7/zsP//8P/w8P//8P/w7b//7b/trb/ztfO19vOztvD29bDw9bD1tbDw9a21si2tsi2yMS2193b3eTb2+TW5OTW1uTW5OTW1uTI5NzIyNzE3NXE4+3H7dvHx9uo27WoqLWatauamqu5q8u5ucvPy+LP7fTb9Obb2+a15sm1tcmrycKrq8LLwt3Ly93i3e7i9PTm9Obm5ubJ5snJycnCycLCwsLdwt3d3d3u3e7u9Pfm9+7m5u7J7t7Jyd7C3tbCwtbd1ufd3efu5/Lu9/ru+vTu7vTe9Ove3uvW6+TW1uTn5O7n5+7y7vTy1dzf3Ojf3+ji6Obi4ubI5tTIyNTM1N7MzN7I3tfI3OTo5Ozo6Ozm7ODm5uDU4NrU1Nre2uje3ujX6NzX5OTs5Ozs7Ozg7ODg4ODa4Nra2tro2ujo6Ojc6Nzc5OTs5OLs7OLg4s7g4M7azsXa2sXoxdbo6Nbc1tfc5N3i3dfi4tfO18DOzsDFwK/Fxa/Wr8HW1sHXwcnX+v70/vz09Pzr/PXr6/Xk9fDk5PDu8Pju7vj0+Pv0/v/8///8/P/1//719f7w/v3w8P34/f/4+P/7///7/7b/tr7//77+vtH+/tH90a/9/a//r6T//6T/pKT/tsS+xNC+vtDR0NzR0dyv3Lmvr7mkubakpLaktrKkxNXQ1d/Q0N/c3+Lc3OK54si5uci2yMy2tsyyzMiyz9C50LW5ubWatYuamouoi56oqJ7Hns/Hx8/jz+jj0Mu1y661ta6LroCLi4CegJ2enp3Pnc7Pz87ozunoy6eup4+uro+Aj3OAgHOdc62dna3OrcXOzsXpxc7pp7WPtaqPj6pzqpRzc5StlL+trb/Fv8/Fxc/Oz9fOtcmqycGqqsGUwa+UlK+/r8C/v8DPwNfPz9fX193X9Pvy+/ry8vru+vfu7vfu9/fu7vfi9+Xi4uXP5dDP+//6///6+v/3//f39/f39/f39/fl9+Ll5eLQ4svQ/6z/rK///6/3r6/396/3r6/396/ir7Di4rDLsJ/LrLWvtb2vr72vvcqvr8qvysqvr8qwysSwsMSfxLqftci9yNe9vdfK19zKytzK3NzKytzE3NXExNW61ca63ubq5vbq6vb09vz09Pz0/Pz09Pz3/P739/76/v765un26fj29vj8+P/8/P/8///8/P/+///+/v/+///+6c74zs74+M7/zsP//8P/w8P//8P/w7b//7b/trb/ztfO19vOztvD29bDw9bD1tbDw9a21si2tsi2yMS2193b3eTb2+TW5OTW1uTW5OTW1uTI5NzIyNzE3NXE3urH6tbHx9ao1rWoqLWatauamqu5q8u5ucvPy+LP6vTW9OTW1uS15Mm1tcmrycKrq8LLwt3Ly93i3e7i9PTk9OTk5OTJ5MnJycnCycLCwsLdwt3d3d3u3e7u9Pfk9+7k5O7J7t7Jyd7C3tbCwtbd1ufd3efu5/Lu9/ru+vTu7vTe9Ove3uvW6+TW1uTn5O7n5+7y7vTy1dzf3Ojf3+jl6Obl5ebI5tTIyNTM1N7MzN7I3tfI3OTo5Ozo6Ozm7ODm5uDU4NrU1Nre2uje3ujX6NzX5OTs5Ozs7Ozg7ODg4ODa4Nra2tro2ujo6Ojc6Nzc5OTs5OPs7OPg487g4M7azsXa2sXoxdXo6NXc1dXc5N3j3dfj49fO18XOzsXFxa/Fxa/Vr73V1b3VvcbV+v70/vz09Pzr/PXr6/Xk9fDk5PDu8Pju7vj0+Pv0/v/8///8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BhLcdw0EAzmhDAMP1GEIAgs2YQkECst0EQEHQw0KBQvWdBAFB0NGDAcOz3gYAQAXAQYLEJt2HAEAAAAAAgQEBwMCAQIBAQEBAAADAAABAQECAQEDAwEBAQECAQEEAAIDAgECAwMCAAEFAwIAAAMCBgADAwcBAwQEBRfIdggECCofMtLw+XQLBQMZBgu9+fx0CAMCIks/5P3+eggBARvY8Pj//nsOAQEg1vj///yDCgABH9P7///8iwkBAyDb+v3//pMJAAQh2fz//v+bCAMDJM32////mg0ECCvT+P7//5UJAgM11/b///+iCwAFPtn8/v//ogsDCDTj/f///6sTAwdJ7vz9//+uEgUKRO39////rhYCDlHz/////6cYAgxU8f////+sGQATXvP/////rBYEEl70/////60VBgpQ9P////+tFQgVWfT/////qhcED0Hu/////6kSBA5X8f////+pEAQOVfH/////rxUCC0bq/f///68WBAg/7/7///+wGAQGROP7////oxICCDfp/P7//6QQAwQw2/z+//+lCAMIK+L7///+lQkDBjDb+/3//owKBQI23vv///6NBwQCP+L3/P79cwgEAz3Z9vr+/noIBAE1UTfl/P11DwQJCQEEt/f9dgkAAzIeLdPs+n8IAAgIAgEMH8lyBQAAAQACAAkACAQCAAAAAgABAwEGAQAAAAICAQIAABwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcTWJYYGdhOREJBwQGBAMDAgIDBQYABQEDERgjN01TeHyNkoVzSRQJBgQBAAEAAAACAAICEAwQBgYqUzJmfZ2sqZp7NwsHAgMAAwIAAAABAQUIIyMABAYyBg4hd6vAsYwYCwQFAgEAAAAAAwAGBhljSwgBAgYGBAQdotTUoBUGBQABAAEAAQABAAEDe6RtCwAEBgIDBAiG2OXMIwUHAwMBAgEDAQIBCEiduHQAAwUCAQMABj7X8+NiCA0CAAAAAAACBAAEN7PFPAIBBAEAAgUGNtj47LdQGgQAAgABAAICBAhS0NU3BAEDAAIABAo74Prz06NlEAEEAAAABAIVmsjl2C4FBgICAgIFDULg/PfkuYlJCwQBAQAFC1iq2ezcTwkFAgICAgQOdOj679+6jFsuBgQAAQkja6DO5uRtDAMFAgIICRio6fnr3MGRZzsjCAMEGUB1obzT16kQAQUCBQwajtr18uPWvot1SzUZGyQuSXabs8jWxXIQCAVgiqfJ5/Du2cauj3pqVjMyNkNce5aqu8jMw6eHYMnP0tjh4dvNu6yVg2pUSUdKVG2Gl6SwvcjQzsnJzdDRz8rDvKyuoIt+dW5na3N9hpCaoqiywMbLzM2+vr27uLSopJ6ZlI+LiIaNkJOXm5+ipam0uLu+vqOjo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OjzJ5wCwkDAwQFBDIpFgECBQUOgMTUw5UnBAUSequxp6KWfxMHAx54vcx5cVIYBQUIAQACHC8oCAQGDBhQepSVYCgeIiMvRlFLQj8yKicrN2KCeRYWEAYGAwMCAgkHBwUGBQcLCxobGxsaDgwOCwwIDg4HBwcKBgoKFhwWBAQAAAQBAAICAAEEAQECBQIFAwUIBQUDBAIEAQAEBAEDAwMBBQQBAQQBAAACAgECAQABAAECAAABAAMAAQEAAAQEAwMEAwACAQMBAgUBAgIAAQcEAwIEBAUEAAADAAADAgAACAcIBQYHBQMDCwUJERAQCwkBBQYEBwkHFRURCwYGAgICCAgICAICAgIODhUbFQ8LCwYGHDlocGc0GxAFARAVFRVfSC8UCQcAAgAJFhgNEA4DDBolTmlfNicfJC1NqL3FtZVXFA0XKT9MX8yecAsJAwMEBQQyKRYBAgUFDoDE1MOVJwQFEnqrsaeiln8TBwMeeL3MDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0kdLOxrrSwqZSQhmZXOSESDxUVGCdohpygpJ96JM7d5+fi1Mi7sZyGaGFNMwwABgcOEWKwx9Dd29bO9ff49vHp18K9oIVhQkEzBwMBBwYTf8jk7vf69vVMvvH9+/Xm17uYeVg3GRMFBAIEFjG84/H8/vOyTBcehf/+++/lzKlxRxAIBAUIESxqnc/s+f/6dx4XCw4d1f/99uzasnccBQMBAgYbRXCr2/b//9giDAsGCRRF///68eG7fggEAgIABQlMe7Xd+P//WQ4GBgIFDRjr//z047w7CAADAgEBB0GPxOT1//UdDQQCAgUHF8D///jpwzsIAAQCAgEHMaDK5Pf/tRYLBAIEBgsd6P/++OnKOwgCAQIDAQYwoNHo9v7zGA0FBAgKDmf///326MlUCgYBAwABB0Ggz+X1/P5REAkIDhEq2f/+/PLkyHEKAwUDBAIKUJa+4e74/OQqEA4dHrf5/f358OTJmxkGAQIHDCFTg7jS4PD4+6onHXLJ9/v79/Pt3cijdB8ODxIiPV2OqsfW5vH17tpy9/f18u7p6ePazbqCXU0pP01ie4+qu8bU4env8ffp6eff2dLTzsi2o5OGgH1/h42WobO6wMnR2d7h6c3VzsvJxsPBtbGtpqGfnqCipaissLO8wMTHyszNtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQRERERERERERERERERERERERERERERERERERERERERERF/s7q4tLGvp4phV1BHOCcVEg4QQz9GP3KIl56irLWwrH/m4+Hp497Yp1MmHRwUDhYVCQYKFRceFRw2msjT0tbi5Ob4+Pf18uvakhoQEQ4TEhIJBgADBw4TDxUcidjt9Pf6+Pj+/f38+vbuiR8QFQ8SCwIABAQEAAAPDRIbfe72+/7+/v79/////vz3ixgLEgsGBAYIBQUDBQULAxQXf/T7//////3l+P////77xRoXCw4DCwMEBAABBAgFDhEa4/v/////9uUtuvr////98yMRDA4KAwQEAgICBAYKFQke8v7////6xi3jZcn1///++mAODg0GBgEDAgAEAwgJDiBL9v7////BVOP790XK/////N8sEwcEBgADAgEBBQYLFB618////8dF8vur/UZK/////uYrEAUHBgAEAgIBBQgKDSjS9v7//zk1/Kv690Pc/f///r8sEAwGAwICAgQAAwYMCx3G9/7//9VE+frDUcn9/////TkaDBEFAwYBAwAABQUJCxxg9Pv+//7WZcNT3f/+///+7CEVCAkKBAMFAwIBAwUNDw4d3vf7////1lPw+////v79qRgYCQQICAQAAgQHBQgICw8cs/L4/f7//fD+/v79/fz5dQgNDgwGDAgJCgsICgoNDBMXe+jy+vz9/v77+/r49fTuWR4PDg8NDQgBAQgIChALFQ0cUtro8Pj5+/v08/Lw7ObGbxULDBIKEA4PDQ4SEQwRFg8aUMPZ4e3x8/Tm5uTi3te5XycZEQ4WFR0aGRseFhMdExYtarLN09jj5ebU1NHPzcrFklQ0QS4lKx0sLC0qLT4yNDddlbvCxcjKy9SNjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY0yOCspJBseGB0kHh4aFBgZICQjLjY1IR4mIhwcICEgJBoZFhQcJCQsMtrZ1MbFvry2try7tbW0vLzAy8/X19bTzMzGwbvL0MrBu7q9w7/L2dvaBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAsLCwYGAwMEBAQEBAQEBQgICAgICAgICAgICAoKCgsLCwsKCgoKDQ0LAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAurw7Obq7uzp6Oro6ur06Onv6u/r7e3w6ezx6ens7e3w5+ro7PDz6urqNzglKSQbIR4dJB4hKBQYICAkIz81NSElKykcHCQlICQoGRoaIygkMDfa2dTOxcO+vr28u7m6urzAytLZ19fh5NPT0tPQy9DQyMjFy9PV09nb2gQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQMCwkKBgMDBAQEBAQEBAUICAgICAgICAgICAgKCgoLCwsLCgoKCg0NDDk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTn5+vf//f//+/v6+fv9/fb99vj5+vv7+/z9/Pz1/Pv3/+//9P33/fn1+RYYFhcLHBgRFxoXFxEUGBkTFhURERgaFw8YFhYfFRUXDhkWFBYdEQ4W09XUzsXDwr69vLu8urrHyMTN1dLXz8zTzNLT0MvQ0MjIzNLLy9vN1NMEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEDAkJBgMDAwQEBAQEBAQFCAgICAgICAgGCAgICgoICAgLCwoKCgoKDQz///////////////////////////////////////////////////////////////////////////////////////////////////////////8+HCUcBCUlBC0EBS0tBToFLzocHAQcBQQEBQUFBQUFBS8FLy8cOwU7LwUFLwUvKAUFKC8oPy/S4t7i/97e/+T//+Tk/8z/2czi5v/m/////////////9n/5Nnm2f/Z3P//3P/c4P//4OTg2+TS3pHejpGRjoeOhoeHhjqGLTre5I7kjo6OjoaOhoaGhi2GJS3kzI7Mi46Oi4aLhoaGhiWGPiXb4InggYmJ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k5OTk9/f19LBx6qrsrO0tLS0tba9xs/R2NLRyMHDy8fIycrKw8K+wMTT19jfMiwmJiEbGhgXJB4eGhcZGR8gKTUyMSQiIxQVFRUsIR8kHhweLSklJjIFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUF7uvt8Ozr5uvn7vTs6uzp6vPp7+vr6u3w7evo7efs4/Hk6u7u8O/s6u4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQkEBAQHBwcFBQUFBQAEBQUFCQkJCQkJCQcIBAQEBAQEBAcHBAQECQnf39fWz8e+urnAuLy0tLXDxcbP2NjY3NXK0svHyMnKysrCwczS09fe3zUtJi0hExocFyseHiAcGSAiJSk1MjEfIiMnHR0kKCEfJB4cIy0pLTQ1RUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRf39+Pny9//69v/89vv+/vz7+vz+/vP9+fv/9f35//T/9vn6+fv5+f/9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkEBAQEBAcHBQUFBQAABAUFBQkJCQkJCQkKBAQEBAQEBAQHBwQEBAkJ2NLSys/Nvry5wL63tLS8w8XLx9HYztXW1MrLzMjJysrKycjP0tPU1NgcFxAaFBMaGBcYFxcaFxkZHRYWERMTExYcDRUVDxcaGRITGAsODRMZHP///////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBwAABQAAAAAFBQUJCQkJCQkEBAQEBAQEBAQEBwcEBAQEBNfh5OH/5OT/5P//5OT/1//j1+Hb/9v/////////////4//j49vO/87f///f/9/j///j4+PW40EyGjICGhoCLgICLi4CNQIjNTItAi0AAgIAAgAAAgIAIwAjIy0zADMuAAAuAC4oAAAoIyg6I0EamhqQmpqQmpCampqa15rk1xoukC6EkJCEmoSWmpqW5Jbk5C41hDWEhISEloSRlpaR5JHX5Doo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");var Jh=Uint8Array.fromBase64("CAUrBRArKxDpENPp6dP/0/7///7//v//////////BQIQAgcQEAfTB9LT09L+0v3+/v3//f//////////AgIHAgcHBwfSB9HS0tH90f39/f3//f//////////AgMHAw0HBw3RDcLR0cL9wvv9/fv/+///////////AwUNBSENDSHCIa3Cwq37rfn7+/n/+f7///7//v////////////////7///7o/tjo6Ngw2A0wMA0FDQgF///////////+//3+/v3Y/c7Y2M4NzgwNDQwIDAMI///////////9//39/f3O/czOzswMzAwMDAwDDAID///////////9//39/f3M/b7MzL4Mvg0MDA0CDQMC///////////9//z9/fy+/LW+vrUNtRYNDRYDFgED/////////////////////////////////////////////////////////////////////////////////+j/6Pn///n/+f7///7//v3///3//fj///j/+On/6DD5MD35+T3+PU7+/k79Tk/9/U/4Tzn4+DnpOSvpMAU9BQw9PQxODAZOTgZPBgZPTwY5Bgg5OQgrCAgrARYFFg4FBQ4EDgMEBAMEAwMEBAMAAxIAABIFEiEFFrUOtaEODqEDoZIDA5IDkpoDA5oSmqYSEqYhpq0htfyh/PWhofWS9fmSkvma+fWamvWm9fampvat9vmt/P/1///19f/5///5+f/1///19f/2///29v/5//75///////////////////////////////////+///+BQgMCAMMDAMGAwAGBgAGAAAGBgAIAAIICAIIAgUICAMDAwQDAwQABAAAAAAAAAAAAAACAAICAgIFAgIFAwIEAgEEBAEAAQAAAAAAAAAAAAACAAICAgICAgICAgMBAwQBAQQABAEAAAEAAQEAAAECAQECAgECAQMCAwEEAQUEBAUBBQQBAQQBBAQBAQQBBAABAQADAAUD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Uh/pH9Lp6dL+0v7+/v7+/v7+/v7//v/////9//z9Hw7SDqXS0qX+pfz+/vz+/P3+/v3//f7///78/vj8DhalFqGlpaH8ofv8/Pv9+/v9/fv++/7+/v74/vn4FiGhIdahodb71v/7+//7///7+//+///+/v/5//35IU/WT+bW1ub/5v/////////////////////9//79/Pn/+f7///7+/v7+/v7+/v3+/v3j/dDj49Be0CFe+fT+9Pz+/vz+/P3+/v39/fz9/fzQ/JfQ0JchlxAh9Pn8+f78/P79/v39/f38/fr8/PqX+piXl5gQmA8Q+f3+/f/+/v/9//79/f76/vz6+vyY/NWYmNUP1SEP/f/////////+///+/v/8//38/P3V/enV1ekh6VEh/P/4//34+P3x/frx8frz+vvz8/v7+//7+//9///9//79/v79/f76/v36+v37/f77+/7//v////////7//v7+/v7+/v79/v39/f3+/f7+/v7//v3///3+/f7+/uP+49/+/t/939b9/db+1tX+/tX91ej9/ej+6On+417fXjLf3zLWMizW1izVLC3V1S3oLS7o6C7pLlLpUeks6d4sLN4l3sglJcgryMIrK8IuwuMuLuNP4+ZP6f3e/f3e3v3I/enIyOnC6evCwuvj6/3j4/3m/f/m/f/9///9/f/p/+vp6evr6/Dr6/D98P/9/f////////////3///3r/e/r6+/w7+rw8Or/6v3///3//f/////9//r9/frv+u3v7+3q7ezq6uz97Pn9/fn/+f7/XiEyIRAyMhAsEA8sLA8tDw4tLQ4uDhAuLhBSEB9SIRAQEAwQEAwPDAIPDwIOAgIODgIQAggQEAgfCA4fEA8MDwsMDAsCCwICAgICAgMCAgMIAwsICAsOCxYODyELIRELCxECEQsCAgsDCwsDAwsLCxELCxEWESEWIVERUSwRESwLLCULCyULJSsLCysRKy4RES4hLk8h/fz7/Pf7+/fz9+fz8+fx5+Tx8eT45PP4+PP88/n8/Pj3+Ov39+vn68Hn58Hkwcbk5MbzxuXz8+X55fT5+Pnr+fLr6/LB8tzBwdzG3N3Gxt3l3fLl5fL08vn0+f3y/fry8vrc+ubc3Obd5ujd3ejy6Pny8vn5+f35/f76/vn6+vnm+ezm5uzo7O3o6O357fr5+fr9+v/9///////////////////////////////////5//H5//////////////////////////////7///7x/uzx///////////////////////////+//7+/v7s/u/s///////////////////////////+///+/v/v//Tv///////////////////////////////////0//f0+/T/9P7///7//v//////////////////////////9Oz+7Pz+/vz//P//////////////////////////7O787v38/P3//f//////////////////////////7vP98/79/f7//v//////////////////////////8/f+9/7+/v7//v//////////////////////////+//t//zt7fzX/PjX1/jJ+PvJyfvs+/3s7P35/f/5///8///8/P/4///4+P/7///7+//9///9/f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3///3//f7///7//v/////////////////////9//X9/fX+9fX+/vX/9f////////////7//v3///31/er19er16un19en/6fz///z//P///vf99+39/e3q7cDq6sDpwMfp6cf8x+j8/Oj/6Pf///////////////////////////////////////////////////////7///7//v/////////////////////////////+//3+/v3//f/////////////////////////////9///9/f//////////////////////////////////////////////////////////////+fHs8Vns7FnJWRLJyRLXEhzX1xztHFTt7VT7VPT78exZ7C5ZWS4SLgUSEgUcBQUcHAVUBSlUVCn0Kez07O8u7y8uLi8FLwYFBQYFBgYFBQYpBiwpKSzsLO7s7/Qv9GgvL2gGaBkGBhkGGRsGBhssG1osLFruWvPu9Pdo9+hoaOgZ6McZGccbx8AbG8BawO1aWu3z7ffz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/////xEsDSwkDQ0kCiQYCgoYSRhySUlyXXKIXV2IfIibfCyYJJiVJCSVGJWUGBiUcpSpcnKpiKm0iIi0m7S+m5iYlZiVlZWVlJWUlJSUqZSpqamptKm0tLS0vrS+vpjLlcvOlZXOlM7MlJTMqczUqanUtNTatLTavtrdvsvhzuHlzs7lzOXlzMzl1OXq1NTq2urx2trx3fHy3dvtx+3px8fps+nWs7PWCNYkCAgkDSQnDQ0nDicuDu356fn66en61vrt1tbtJO2iJCSiJ6KgJyegLqCXLvn5+vn6+vr67frt7e3tou2noqKnoKeooKCol6iol/n++v7/+vr/7f/57e35p/nmp6fmqObiqKjiqOLQqP7/////////+f//+fn/5v/45ub44vj04uL00PTt0NvHxseqxsaqsaqNsbGNgY1VgYFVelVQenpQfFBdfMezqrOOqqqOjY5fjY1fVV8rVVUrUCstUFAtXS1JXbMIjggIjo4IXwgCX18CKwICKysCLQICLS0CSQIKSQgNCA0FCAgFAgUAAgIAAgAAAgIAAgAEAgIECgQNCg0OBQ4OBQUOAA4MAAAMAAwMAAAMBAwPBAQPDQ8RDe308vT78vL79vv/9vb/+f//+fn/7P/37Oz34ffl4fT4+/j/+/v/////////////////9//49/f45fjl5fj/////////////////////////+P/5+Pj55fnq5f//////////////////////////+f/8+fn86vzx6v///////////////////////////P/6/Pz68fry8Q4uDi4mDg4mDCYhDAwhDCEZDAwZDxkkDw8kESQsES6XJpeWJiaWIZafISGfGZ+fGRmfJJ+cJCScLJyYLJeolqillpaln6Wfn5+fn5+fn5+fnJ+cnJycmJyYmKjQpdDXpaXXn9fan5/an9ran5/anNrVnJzVmNXLmNDt1+3y19fy2vL22tr22vb52tr51fns1dXsy+zhy3ybepucenqcgZykgYGksaTKsbHKxsrixsbi2+Lt25u+nL7MnJzMpMzPpKTPys/mysrm4ub04uL07fT57b6+zL7MzMzMz8zXz8/X5tfm5ubm9Ob09PT0+fT5+b7dzN3xzMzx1/H219f25vb65ub69Pr99PT9+f3++d3y8fL68fH69vr/9vb/+v//+vr//f///f3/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sryysrKypbKlpaWllaWVlZWVmpWampqanZqdnbzdst3asrLapdrVpaXVldXHlZXHmsfImprIncjHnd3t2u3t2trt1e3r1dXrx+vox8foyOjlyMjlx+Xdx3tkeWRXeXlXgVdfgYFfrF+NrKyNwY2xwcGx0LHH0GROV04wV1cwXzAqX18qjSphjY1hsWGQsbGQx5Cvx04IMAgHMDAHKgcCKioCYQICYWECkAICkJACrwIKrwgNBw0FBwcFAgUAAgIAAgACAgICAgIEAgIECgQNCg0OBQ4NBQUNAA0MAAAMAgwHAgIHBAcPBAQPDQ8SDd3l6eX56en59vn/9vb/9v//9vb/7//87+/86fzv6eXo+ej3+fn3//f//////////////P/+/Pz+7/727+jr9+v59/f5//n//////////////v///v7/9v/+9uvt+e35+fn5//n//////////////////////v///u3t+e33+fn3//f+///+//7//////////////////w4vDS8mDQ0mDCYZDAwZBxkZBwcZDxkkDw8kEiQsEi+dJp2fJiafGZ+fGRmfGZ+gGRmgJKCdJCSdLJ2dLJ2dn52fn5+fn5+fn5+foJ+goKCgnaClnZ2lnaWmnZ3Hn8fTn5/Tn9Pan5/aoNraoKDapdrZpaXZptnVpsfd093p09Pp2un22tr22vb22tr22fbv2dnv1e/p1dDlweXYwcHYrNjDrKzDgcOpgYGpeamZeXmZe5mZe+X62Pr02Nj0w/Tnw8PnqefTqanTmdPGmZnGmca8mfr69Pr09PT05/Tn5+fn0+fb09PbxtvNxsbNvM28vPr/9P/+9PT+5/745+f42/j129v1zfXqzc3qvOrdvP///v///v7/+P//+Pj/9f/+9fX+6v736ur33fft3QUOLg4uLi4uLi4uLi4uQy46Qw4OLg4uLi4uLi4uLi4uOi5ZOg4VLhUnLi4nLicnLi4nWSdMWTIXDRcADQ0ADQAADQ0AAgABAhcdAB0AAAAAAAAAAAAAAQAAAR0lACURAAARABERAAARABEAADINOQ0YOTkYQBgYQEAYQxguQw0NGA0YGBgYGBgYGBgYLhguLg0CGAICGBgCGAICGBgCLgIFLgARCREYCQkYCRgcCQkcFRwnFRERGBEYGBgYHBgcHBwcJxwnJxElGCUuGBguHC5CHBxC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052M05ubmJuPmJiPnY+HnZ2HjIeMjJs1jzUej48ehx4lh4cljCUujNrr4uv34uL32ff12dn10PXd0Ovr9+vz9/fz9fPz9fXz3fPX3evf89/n8/Pn8+fm8/Pm1+bT1yscIBwBICABKAEBKCgBMQEdMRwYARgDAQEDAQMGAQEGHQYdHRguAy4lAwMlBiUeBgYeHR41HdTmkeaQkZGQkZCQkZGQN5AcN+bskOyVkJCVkJWOkJCOHI4eHOzule6jlZWjjqOajo6aHpotHjgXnxeqn5+qp6qsp6es5azy5RcXqheqqqqqrKqsrKys8qzy8hc0qjSuqqqurK6urKyu8q7p8jifMJ+VMDCVIJWQICCQN5CRN5+nlaeVlZWVkJWQkJCQkZCRkaflleXolZXokOjikJDikeLUkemu+K6u+Piu9K6t9PSt7q2j7q6urq6orq6oraimra2mo6aao640qDQvqKgvpi8zpqYzmjMtmuXy6PL/6Oj/4v//4uL/1P/m1PLy//L/////////////5v/s5vLp/+n4///4//j0///07PTu7DccIBwBICABMAEBMDABOAEXOBweAR4BAQEBAQEDAQEDFwMXFx4tAS0zAQEzAzMvAwMvFy80F8DCwsC4q6Gfm5iVk5OSkJCPj5GTlZmcoKWxt7zAfYZ+cXx1Z1xqeHxwcXKAeXNyeHVpZXCHiXKDlX3///////////////////////////////////////////////////////////////////////////8BAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAwMDAwMDAQEBAQEBAQEBAQEBAQEBAQMDAwMDAwPAwsLAuKumn5uYlZOTkpCQj4+Rk5WZnKClsbe8wIaZhYODhYOBg4KKiXVtfH2Fe3hjYGdgaH1vjIKG////////////////////////////////////////////////////////////////////////////AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQMDAwMDAwEBAQEBAQEBAQEBAQEBAQEDAwMDAwMDh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eDk5ieoqSlpKGdmI6AaGNbTk5daXd9g4CXoqy0ubq4sqmejXFKOjAtLjMyX2qAfpqrucnNz8rBtKSMXzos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");var Kh=Uint8Array.fromBase64("///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+//7+/v78/vv8/Pv++/7+/v7//v/////////////+//7+/v77/vr7+/r++v7+/v7//v/////////////+//7+/v76/vr6+vr++v7+/v7//v/////////////+//3+/v36/fv6+vv++/7+/v7//v/////////////9//79/f77/vz7+/z+/P7+/v7//v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+//7+/v78/v38/P3+/f/+/v/////////////////+///+/v/9///9/f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+///+/v/8//38/P3+/f/+/v/////////////////////////9///9/f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+y/9OystOi05+iop+fn7efn7e7t9W7u9X11f/1///T//7T0/6f/v+fn/+3//S3t/TV9P7V1f7//v/////+///+/v/////////0///09P/+//z+/vz//P///////+P//+P/45X//5X/lZv//5v8m+D8/OD/4P////Tj9Mzj48yVzI+VlY+bj5Sbm5TglODg4OD/4P//+P/O/9POztOD05KDg5KYkpWYmJXblerb2+r/6v/////T///T0/+S//SSkvSV9O6Vle7q7v/q6v////////////7///70/v/09P/u///u7v/////////////////+//L+/vL/8qP//6P/o5v//5v/m9f//9f/1//////y/8zy8syjzJijo5ibmKubm6vXq77X177/vv//+M7/zv/////+//7+/v78/vv8/Pv++/7+/v71/rv1zoP/g/v///v++/7+/v77/vr7+/r++vj+/vi7+J+7g5j7mPv7+/v++/7+/v76/vr6+vr4+vj4+Pif+KKfmNv72/n7+/n++f3+/v36/fv6+vv4+/j4+Pii+LKi2//5///5+f/9//79/f77/vz7+/z4/P74+P6y/v+y/77/vv/////////////////////////////0/8z0vqv/q/T///T/9P////////////////v///vM+4/Mq5j0mPT09PT/9P/////////////7//T7+/SP9JSPmMz0zP/09P/////////////////0//j09PiU+OCUzP/////////////////////////4///4+P/g///g///////////+//7+/v78/v38/P3+/f/+/v/////////////////+///+/v/9///9/f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////T/9f/+///+/v/8//38/P3+/f/+/v/////////4///4///////////9///9/f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////M5TLlPDIyPDs8Nzs7N9c349fl5TzlPDw8PDc8Lzc3L+Mv4+Pl2TzZMTw8MS8xNi8vNuM22ePX5jTmMjQ0MisyMCsrMNcw59fm4zLjNzIyNzA3ODAwOOc44ufj1jfWOTc3OTg5PTg4PeI92OLXNOw0KezsKecpKufnKtcqO9c0KykrLCkpLCosKioqKjsqMjsr1yzXuSwsuSq5uSoquTK5zDLYPdk9LtnZLt4uMN7eMNkwMdk9OS45Oi4uOjA6KTAwKTEpNjE51jrW5Do65Cnk5Ckp5Dbk2TbX57nn6Lm56Lno4Lm54Mzg5czn4uji6ejo6eDp4ODg4OXg5eXi2OnY2enp2eDZ3uDg3uXe2eXX4+fj/+fn/+z//+zs/9f/5tfj4//j/////////////+b/4+bj2f/Z5P//5P/k5P//5OPk1uP3+PL48vLy8uPy6ePj6Zvp55ub5+Hn8eHh8erx+Or48/Lz6/Ly6+nr7Onp7Ofs5ufn5vHm9PHx9Pj0+Pjz7Ovs1+vr1+zXnOzsnOacFObmFPQUIPT0IPggP/js5NfkzdfXzZzNm5ycmxSbBRQUBSAFHiAgHj8eXT/k2s3av83Nv5u/nZubnQWdDAUFDB4MHx4eH10fQl3s9tL279LS75nv7ZmZ7ebt5+bm5/Dn8vDw8vby+Pb29O/08e/v8e3x7u3t7ufu5efn5fLl7fLy7fjt8/j0R/FHGfHxGe4ZEe7uEeURn+Xln+2f0+3t0/PT6fNHVBlUHRkZHREdFhERFp8Wn5+fn9Ofy9PTy+nL4+lUQx1DGR0dGRYZFBYWFJ8Unp+fnsuewcvLwePB2uPs0ubSzubmzuPOy+Pjy+nL2Onp2OjY1Ojo1OrU4erSmc6ZUc7OUctRr8vLr9ivrdjYrdStTNTUTOFMm+GZ5lHm4FFR4K/gy6+vy63Lyq2tykzK10xM15vX45vm8ODw8eDg8cvx5cvL5crl58rK59fn8NfX8OPw8uPw9vH29/Hx9+X38uXl8ufy8+fn8/Dz+PDw+PL49/LawePByePjyebJzubmzubOzubmzuHOyOHhyNrIv9rBnsmen8nJn86fns7Ons6ens7OnsienMjInL+cnb+eFJ8UE5+fE54TEZ6eEZ4RFJ6eFJwUGZycGZ0ZDJ0UGRMZIBMTIBEgLhERLhQuJxQUJxknHRkZHQwdHwwZQyBDbCAgbC5sjC4ujCeMgycngx2Dah0dah9qQh/2+Pf4/Pf3/PL8/fLy/fP9/fPz/fj9/Pj4/Pf8+Pf48/zz+vz8+v36/f39/f39/P39/Pz8+/z8+/j78/jz6frp9vr69v328v398vzy8fz88fvx+fv7+fP57PPp4/bj8fb28fLx+PLy+PH4+PHx+Pn48Pn58Ozw5Ozj2vHa4/Hx4/jj5vj45vjm5vj45vDm4fDw4eTh2uTq+Oj4+ejo+en59enp9eP18uPj8uby9ebm9ez19uz4+Pn4/Pn5/PX8//X1//L///Ly//X/+vX1+vb69Pb4P/w/rvz8rv+u//////////////r/s/r6s/SzR/Q/Xa5dwK6uwP/A9f//9f/19f//9bP13bOz3UfdVEddQsBCasDAavVqg/X1g/WDjPX1jN2MbN3dbFRsQ1SioqKkrrW8wMTHyMXBvbzGu8nLz8zBu7WuqaWiogwNCggJAg8JCwgHCxANDBAJDgkKBwsRCQ8MDwkM////////////////////////////////////////////////////////////////////////////AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBgYGBgYGAQEBAQEBAQEBAgICAgEBAQEB/Pv236o8JRsZIRYXITms3/L08vDq4aYnGBAGCwkTGy6e2un1/Pb39+3dr3NbSDxLWW+72+vy9/Xy6teKHAoFBAULCQwhhtTm8fbq9fXz9PTw7O7r7vHx8fL19fTv6+LJkjEbFRAOEBUYMofL5Orqvr/R0c/M09DN1c/NzsjQz8PAycTFw7aENyIVDRgkPmqut7m+vrKytrm7uLm9vcOuuLuqpqWprrK4wM3OsYpCHRMcPqG1vbq4tLLj5ePc3+Db3Nrb3N3e3dnZ4+Dd4dzX1rpHIRoeJiRQs9PW4ePj/v7+/Pf18fDw8fHx9PT2/P79/fv6+NxYKB8fGx8eJ1rT8v7+/vj59OzfvnNQRzw8S2m43er29/f17eeiORYTFw8OHCUwrun09vj8+/bfqjwlGxkhFhchOazf8vTy8OrhpicYEAYLCRMbLp7a6fX8yW5BbkNBQUM+Q2A+PmCyYHOybvFD8fJDQ/Jg8vJgYPJz8ulz8fHy8e/y8u/y7+/y8u/p7/Ppvn48flA8PFBIUE9ISE+1T4G1fupQ6utQUOtP6+tPT+uB6+mB6u3r7eTr6+Tr5OHr6+Hp4ePpvjzqPLrq6rrnuq3n562yrT6yPEi6SMC6usCtwMytrcw+zEE+SLXAtenAwOnM6erMzOpB6slB4+HV4aDV1aDaoLTa2rTxtO/x4eSg5J+goJ+0n7m0tLnvue/v5O2f7eWfn+W55d+5ud/v3/PvtYHpgYDp6YDqgH3q6n3JfW7JgemA6euAgOt96+V9feVu5fFu6ePr49Xr69Xl1drl5drx2vHxsnPnc3Hn53HqcXrq6nq+en6+c+lx6fFxcfF68ex6eux+7Op+6fPx89/x8d/s3+Xs7OXq5e3q+P/l//zl5fzd/Pzd3fz0/P/0///8//78/P78/vz8/Pz//P////n++ev+/uv86+n8/On/6fv/+f/e//re3vrf+vrf3/r6+v36///6///6+v/6//r6+vr9+v39//n/+fH///H68ef6+uf95/H9+d7z3r/z87/wv7jw8Lj0uN303t+/38u/v8u4y8W4uMXdxeXd3/rL+vLLy/LF8vbFxfbl9vjl8efo57Ho6LHtsb7t7b75vuv55/Gx8cWxscW+xbq+vrrruunr8fnF+e7Fxe667vG6uvHp8fvp+v3y/f/y8v/2///29v/4///4/f3//f///////////////////fH/8ej//+j/6O3//+3/7fn/9P/w///w8P/z///z8//5///5//////////////////////////v/+/H///H/8e7//+7/7vn//v/////////////////////////99qEeGxsdHhYiHh+f9fr8/v7//////////////////////v37+OtQGhk/RFNSRRkbRuz6/f7+/v7///////////////////78+vrncSMjNlxaQTUhHmTl+Pz+4t3k3+Hn5ujk593j3+Pl6+Dg4ePm47Q4GhcYDxEWIC203ujk4tPQ0snL0tPU1NnR0MrHyLXBxtHZ0tVwJh8WDAwPEx0kddDPydPk5+Xk4uLg39zg4eTn6ODj5eHh3t/SuiYPExQOEhkXMKzY1OPk/v7+/v7+/v7+/v/////////+/Pv46HAmEDBHaFQrFyRa4fj+/v7//////////////////////////fFOJBdAVVNNQx8rW+35/f7+//////////////////////////32oR4bGx0eFiIeH5/1+vz+mZqeoqi2u72+vbe2rKqrrbCztr/Awb+8pqKemZmbnqOmqbu/wbu3raikoaGgrLGztLOzsa+tp6Kbm/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////f89/z+9/f+8v7+8vL++P77+Pz8/vz4/v74/vj3/v73+/f5+/z3+Pfm+Pjm9+bo9/fo+ejw+fn78/v38/P38/f88/P8+fz9+fv79/v39/f3/Pf8/Pz8/fz9/fvt9+3l9/fl/OXu/Pzu/e70/fnz7fPD7e3D68PF6+vF+MXy+PPzw/PFw8PFxcXCxcXC8sL38vP5xfnvxcXvwu/rwsLr9+v39/Tu7O7J7OzJ6sm96uq9973m9+7lyeXDycnDvcPKvb3K5sro5uXtw+3mw8Pmyubqysrq6Orw6Pn97/3/7+//6//+6+v+9/789/39//3//////v///v7//P/8/P30//Ts///s/+zq///q/Or3/Pj76/v/6+v/7f//7e3/+f/7+fv5//n/////////////+//7+/nw//Dq///q/+rm///m++bt+w==");var jh=Uint8Array.fromBase64("Cg8nDyInJyL6Iv36+v38/f78/P7//v//////////DwYiBjkiIjn9Of/9/f/+///+/v//////////////Bgo5CjQ5OTT/NP//////////////////////////Cg80Dxw0NBz/HP//////////////////////////DwkcCSccHCf/J/r///r/+v/////////////////////////////+//7+/v79/v/9/f8l/xglJRgKGAkK///////////+///+/v////////8Y/ysYGCsJKwkJ//////////////////////////8r/yorKyoJKggJ//////////////////////////8q/xsqKhsIGw4I//////////////z///z//Pz///wb/B0bGx0OHQYO//////////////7///7//v////////////////////7//v7///7+/v7+/v7//vT///T/9Pn///n/+fz//v3+/f7+/v7+/v7+/v70/vT09PT59Pj5+fj8+Pr8/SX+JSL+/iL+Iir+/ir0Ki/09C/4Lx34+B36HSf6JQoiChAiIhAqEAYqKgYvBgcvLwcdBwkdHQknCQonBh0JHSQJCSQKJDgKCjgJODEJCTELMSELCyEJIScJHfwk/PwkJPw4/P84OP8x//8xMf8h//8hIf8n//on/Pz8/P/8/P/////////////////////////6///6/P//////////////////////////////////////////////////////////////////////////////CgkQCQsQEAsGCwYGBgYHBgMHBwMJAwkJCQkKCQ8KCQkLCQYLCwYGBgIGBgIDAgIDAwIJAgQJCQQPBAYPCQgGCAQGBgQCBAICAgICAgMCAgMEAwgEBAgGCAoGCA4EDgoEBAoCCgQCAgQDBAMDAwMIAwQICAQKBA8KDgYKBgkKCgkECQoEBAoDCgkDAwkECQsEBAsPCwkP///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////2/8r2//7//v////////////////////////r///rK+lPK/v7//v/////////////////////6//j6+vhT+FBT/v/////////////////////////4//34+P1Q/bhQ///////////////////////////9///9/f+4//a49sj/yP7///7//v//////////////////////////yFH+Ufv+/vv/+///////////////////////////UVr7Wvn7+/n/+f//////////////////////////WtP50/z5+fz//P//////////////////////////0/T89P78/P7//v//////////////////////////9v/E//3ExP1H/fZHR/ZI9vBISPC/8Pm/v/n2+f/2///9///9/f/2///29v/w//vw8Pv5+/75+f7//v/////////////////////7///7+//+///+/v////////////////////////////v///v/+/3///3//f////////////////3///37/fz7+/z9/P79/f7//v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7//v7///7//vn///n/+fn///n/+f///////////vT+9Mf+/sf5x0r5+Ur5SlX5+VX/Vcz//8z/zPb///////3///39/fb9/fb89vr8/Pr++v/+/v/////////9//z9/fz2/Of29uf65+n6+un/6fj///j/+P7////8//z8/Pzn/Ozn5+zp7Orp6er46vr4+Pr++v7+///8///8/P/s//ns7Pnq+fjq6vj6+P76+v7+/v/+///////////5///5+f/4///4+P/+///+/v//////9sq/yiG/vyFIIQ1ISA1HDQlHRwnECSfExCf2J8j2ylMhUw4hIQ4NDgUNDQUJBQUJCQUnBQ8nJw/ID1HIU1AOUAwODgwFDAYFBQYFBgYFBQYPBgsPDwtRC1pRULgMuCgMDCgGKBEGBhEGEQ8GBg8LDyMLCyNaI9NauPYo9swoKMwRzFUREVUPVUoPD0ojSscjI8fTx/TT4vEz8XMzM3MLcxELCxEMEQ8MDA8MDwQMDAQBBAEB8fRz9LBzc7ARsBIRERIPEg4PDw4EDggEBAgBCAQB9PSw9LSwsLQStBISEhIOEg4ODg4IDggICAgECAQE9Pa09ne0tHcSdxESEhEOEQYODgYIBgYICAYEBgQE9uF34Td3dzcRNxcRERcGFw4GBg4GDggGBggECAoEAwYKBgsKCgsOCwsODgsOCwsODgs5C3g5OXjWePbWBgQLBAcLCwcLBwwLCwwLDBILCxJ4Eqp4eKr2qvb2BAQHBAcHBwcMBwwMDAwSDBISEhKqEqyqqqz2rPX2BAUHBQoHBwoMCg8MDA8SDw8SEg+sD3msrHn1efT1BQYKBgcKCgcPBw4PDw4PDg4PDw55DjZ5eTb0Nt70AwoCCgECAgEDAQYDAwYDBgUDAwUFBQkFBQkBCQwBCg4BDgkBAQkGCQoGBgoFCggFBQgJCBMJCRMMEwwMDg4JDhcJCRcKFw8KCg8IDw4ICA4TDhMTExMMEwsMDjkXOVoXF1oPWoQPD4QOhJIODpITkmgTE2gLaDMLOdZa1vJaWvKE8vCEhPCS8O6Sku5o7uxoaOwz7OIz3jbsNl/s7F/xX4jx8Yj1iJD19ZDtkFnt7VnhWTfhNg5fDhhfXxiIGA2IiA2QDQ+QkA9ZDxJZWRI3Ehc3Dg4YDhQYGBQNFA0NDQ0PDQ8PDw8SDxISEhIXEg4XDgcUBwkUFAkNCQQNDQQPBAQPDwQSBAcSEgcOBwgOBwYJBgMJCQMEAwgEBAgECAcEBAcHBwAHBwAIAAoI1vby9vry8vrw+urw8Oru6uzu7uzs7Pns7Pni+fHi9vb69vH6+vHq8cfq6sfsx8ns7Mn5yfD5+fDx8PTx9vXx9e3x8e3H7cvHx8vJy8TJycTwxOvw8Ov06/T09fTt9Pjt7fjL+O7Ly+7E7uvExOvr6/fr6/f09/b09N743uz4+Ozu7PHu7vHr8fXr6/X39e339+327eH2AQEFAQQFBQQDBAIDAwIDAgIDAwICAgMCAgMDAwYDAQQEBAMEBAMCAwICAgICAgICAgIDAgIDAwIGAgQGBAQDBAgDAwgCCAECAgECAQECAgECAQQCAgQEBAQEBAQIBAAICAABAAEBAQEBAQABAQAEAAMEBAMEAwUEBAoACgAAAAABAAcBAQcABwgAAAgDCAMDAwMFAwYF5ubi7+zs1dXO2tPTxsYExgQEBAQEBQUFAwMDAAAA4tvd39rhxr26wKS9rZAJkAkJAAAAAAAABgMDBQUH2s7TzsjTtqWbpY6bhXUIdQUIBAEFAQIFAwIDAgIDz8/JysXFpqaMpJSKdX8EfwQEBAQEBQUFAgICAQEBzc3KxbbDq52VmZCQfn4FfgUFAAAAAQEBAAAAAgICBgYGAAAABAQEAwMDEhL2Evb2+vr6+/v7////////BQUFBAcHCAgLCgoKBgT1BPX1+/v7/Pz8////////BAQEBAQEBQQJBAgJCQXzBfLz+vr6+vr6////////AAAAAwUFCAgICgoKAgLvAu/v9/f39/f3/v7+/v7+AwMDAwMDCAgIBAsICQXjBd/j6+fs6ezs9vb29/f3BQUFAwMDBQkFBAQEBAQEBAQEAgICBQUFAwMDBgYGBwcHCAgIBgYGBggGBQ0BDQsBBAQEBQUFBQUDCAQECPcI9/cIA/YD9vYDBfMF8+0FCOkI6egIBdgA2NgA+/v7+/v7+/v7+/v7+vr3+vf38/Px8/Px4ufi5+fj///////////////////+//7+/Pz8/Pz88vPy9PT06ejp8fHx4+Dj5Ofn4ODQ4MPQ0MPQv8XMzcfNwLjF3NLc19fhzb7QwbTSyaegp5egn5imlpakp5ufl42bzATMBATMsgOjAwOjlAh/CAV/gQCBAACBhgR7BAR7BwMHBAQEAwMDAgICAAAAAAAAAAAAAwMDCAQIAgICAgICBQMDBgYGBQUFAQEBAQEBAQEBAAAAAQEBAAAA////////////////////////////////+Pj49vb2/////////////////////////v7+/v7+9/f39e/1/////////////////////////fz9/Pz98uvt6+bt/v7+/v7+/v7//f3///39/fv9+/j4+vj66uXl6enp+fn59vb29fX18/Pz8PDq8Ofq6OXl6enp19fX4+PjBAQEAQEBBQUFAAAAAwADAAADAgICAwMDCQcJBQcHAQEBAwMEAgICAQEBAgIEAgQEAQEBAQEBAQEBAQEBAwEDAQEDAgACAAACAgICAgICAwEDAQEDBAQEBAQEAQEAAAAAAAAAAQEBAAAAAAAAAwMDBAQEAAAABAQEAQEBAAAAAQEBAQEBAgICAgICBQUFAgICBAQEBAQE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AQEBAQEBAQEBAQEBAQAAAP/////+/v7////7+/v8/Pz29gT2CAQFBQUHBwcGBgYGAgL////////6+vr7+vv18wvzCwsAAAAAAAAHCgMJBQf////////6+vr6+vrx8QjxBQgHBwUHBQUEBAQEBAT////+/v74+Pf39vbv7wTvBAQGBgYICAgHBwcGBgb6+vr38/fw7e3q6uni4gXiBQUFBQABAQEAAAADAwMGAwYAAAADAwMDAwMLC8gLwMjRyeXJ1uXx5PHl8fEFBQUEBAQICAgHBwcGBKgEnKi3rcauv8fb1efW4ugDAAMAAAMDAgMCAgMFBZEFf5GmlreWn7fSw93D0N0AAAADAwMEBAQGBgYCAoECgYGZmaGWnp7ExM6/y8sAAAADAwMFBQUAAAAFAIkAhomdmaSVn5/Fw8u6vMIEBAQDAwMEBwQEBAQEBAQEBAQCAgIFBQUDAwMHBwcEBAQFBQUDAwMBAQEBCAcIDQcGBgYFCAUKCgoJCQkH2QfZ3wcB6wHr6wEF7Ajs8ggI9Aj09QgH9wP39wPh8efz8+rz+fP6+vT1+vn6+fn7+/v7+/v7+/v7+/v5+fn7+/v///////////7//v7////////////+/v6/ucLDxsvKycvNz8/Pz9zP1Nzi2+na2ujy5vLl6/GflaOanaeql6uZkK2tjbqNq7rEtsS2vcTV0t3S2t2FAYgBAYiCA3gDA3h1BZkFBZmnA68DA6/JBNEEBNEGAQYEBAQDAwMCAgIAAAYABgYDAwMEBAQIBAgCAgIAAAADAAADAwMBAQEBAQQBBAQFBQUAAAAEBAQFBQX7+/v5+fn////////////////////////////////28/by8vX+/v7+/f7////////////////////////t5+3n6+38/P38/P3////////////////////////l5ern7Oz5+fv59vv9+v76+v7//P/9///////////a1eHX2+Hr5ubk5OTm5u3m7e3x8fbz+Pj5+fn8/PwICAUBAQEFBQUAAAAEAgMCAAMCAgIDAwMFBQUFBQUCAgIHBwcCAgIBAQEDAwMDAwMBAQEAAAABAQEAAAAFAgMCAgMCAgICAgICAgICAQIDAQMBAQMAAAAAAAAEBAEDAwMAAAABAQECAgECAQEAAAAAAAAAAAABAQEHBwcAAAAHBwYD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AAAAAAAAAAAEBAQDAwMAAAAAAAACAgECAQEAAAAAAAAAAAABAQEHBwcAAAAHBwYDAwMBAQEBAQECAgIBAQECAgIAAAD/////ycm90c3Fo6yOsJOTfX0DfQMDBAQEAQEBAAADAAAA0srMzsnQraSOppGReXkGeQYGAAAAAAAAAAAAAwMDz9rJ2tTJprqPurGPd58FnwUFAQUCBQUCAgMCAwMC3+Xa5ODZw8y7y8u6rL4IvggIBQUFBQUFBAQEBQUB7+/s7uvr3d3d3t7e1dUJ1QkJAAAAAQEBAAAAAgICBgYGAAAAAgICAQEBDQ3fDeXf6Ozw8PPz+fn5+/v7AgICAAcHBgYFBwcHBATxBPHx+Pj5+fr6////////BAYEBgYEBAUIBQgIBQbyBvTy+vv6+/v6////////AwMDBQUFCAoKCgoKAwP0A/b0+/v7+/v7////////AwMDBAQECAgIBQkJCgr3Cvf3+/v7+/v7////////BQUFAwMAAwMDAQEBAgICAgICAAAAAgICAQEBBAAEBQUFBAQEBgYGBgYGBQcBBwEBAAAAAQEBBQUDCAQEBdEF0cYFA6sDq6IDBZMFk3UFBnYGdn8GAH8Af38A2ubP5tTOucSxxMWypb6NvqiNjquWqamUk6+TqqGQ8/Pk8+3k2uPc5OPe2t7L3tHLzdLNzs7IzdHFyMS8/////////////////////////////v7++fn59fX1+vr6+/v7/Pz8/Pz8+/v6+/r6+Pj49/f37+/v7Ozs9gT2BAT29Qb1Bgb19AjyCAXy8ADwAADw5AbkBgbkDAgMCAgLBwMHBgYGCwQIBAQIAAAAAwMDCQQJBgYGAgIGBQUFCQkJBwcHBQMFAwMFBwcHBQUIAQEBAAAA/Pz4+vr19Pn09/Pz7+/n7+fn6Ojo6urq4ODe4eHf/////////v78/v78+/36/fr6+fn5+fn57Ozs6uXq/////////////////////////P78/v787PTm9Ovm//////////////////////////////3/+fTv9fXx//////////////////////////7+/v7+9/f3+fn5AwMAAQEBAAAAAAAAAAAAAAAAAgICAQEBBwcJAwYGAQEBAAADAAAAAQEBAAACAAICAQEBAQEBAQEBAQEBAgECAQECAAIAAgIAAQEBAQEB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AgEBAgACAAICAAAAAAAAAAAAAAAAAAACAAICAAUHBAQEBAAAAAEBAQMDAwMDAwAAAAQEAgAAAAEBAQMDAwUFAgQEBAMDAwICAgICAgMDAwEBAQUFBQQEBP/////4+Pj39vbw8Ojw7Ofd4wPjBwMFBQUEBAQGBgYGAgL////+/v74+Pj4+Pjw8AjwCAgAAAAAAAAFBQAIBQX////////6+/r7+/rx8wXzBQUHBwUHBwUEBAQEBAT////////7+/v6+vr19Qj1CAgHBwcICAgHBwcGBgb////+/v76+vr5+fn19Qn1CQkFBQABAQEAAAAGAwMGAwYAAAABAQEBAQEGBocGfoeYj6KTnaa+t8a/zc0CAgIAAAAGBgUEBAQEBH0EfX2SkpuUnZ29vcvBz88ABAAEBAACBQIFBQIFBX0FmX2VrZ6ttZ7D0s/S388DAwMFBQUEBgYHBwcDA6YDraa4vMC6wb3Z2uTW6OEDAwMEBAQEBAQCBgIHB8kH0cnT2tjV2tPp7/Xl5u0BAQEDAwABAQEBAQEBAQEBAQEAAAACAgIDAwMFBQUCAgIAAAADAwMBAQEBAQMBBwMDAwMBBQEKCgoJCQkEhwSHhwQBgwGDfAEFeAh4mQgGpwansgYDywPLywOXoZelr5uYrpGwp5OQpqymvqy4ycHHx7/W3NbX3dG+x8fOzs7NzcXQ0MnJ0djR39jg5eDh4dvt7/Hn6Oj39/r09Pn//f/9///////////////////////+/v7t6+3q7Oz4+Pn4+Pn6+vr6+vr7+/v6+vr6+vr6+vriAeQBAeTvBu8GBu/yBfMFBfP0A/QDA/T1BvUGBvULBwsICAgHAwcGAgYIBAoEBgoDAwMEBAQJBAkGBgYAAAUFBQUHBwcEBAQFAwUDBQUICAgFBQkEBAQFBQXk5OTY2Njq6urm5ubn5+/n7+/y8vL19vX2+Pb6+vnp6enl5eX4+Pj39/f6+vz6/Pz9/f3+/v7+/v7+/v7m7+bv7+b6/Pv8/Pv////////////////////////y9/L5+fT9/v3///3////////////////////////59Pn4/Pz///////////////////////////////8HBAIBAQECAgIAAAACAgACAAAAAAABAQEAAAAAAAACAgIGBgYAAAABAQEBAQEBAQEAAAAAAAABAQEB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tJ7onuXoCA8YDxkYGBmeGaCenqDloOTlDwIZAg4ZGQ6gDsCgoMDkwOzkCgwODBQODhTMFK3MzK3zre7zDAUUBRoUFBqtGqGtraHuoejuBQYaBhIaGhKhErChobDosOboAgkOCRMODhPAE9HAwNHs0f3sCQkTCQ8TEw/RD9bR0db91v79CQoPCg4PDw7WDszW1sz+zPP+6PS09Lm0tLkXuR0XFx0SHQsS9PS59Lm5ubkduR0dHR0LHQsL9Oa55rC5ubAdsBIdHRILEgYL6/3k/f/k5P/l///l5f/o//To/f3//f/////////////0//T0/e//7+z//+z/7Oj//+j06Ob0EgsICwIICAILAgULCwUCBQkCCwsCCwICAgIFAgUFBQUJBQkJCwYCBgUCAgUFBQgFBQgJCAoJEggeCBgeHhi0GJ60tJ7onuXoCAsYCxMYGBOeE6CenqDloOTlCwITAg4TEw6gDsCgoMDkwOvkCggOCBQODhTEFK3ExK3vrezvCAUUBRoUFBqtGqGtraHsoejsBQYaBhIaGhKhErChobDosOboAgkOCRMODhPAE9HAwNHr0f3rCQkTCQ8TEw/RD9HR0dH90f39CQoPCg4PDw7RDsTR0cT9xO/96PS09Lm0tLkeuR0eHh0SHQsS9PS59Lm5ubkduR0dHR0LHQsL9Oa55rC5ubAdsBIdHRILEgYL6/3k/f/k5P/l///l5f/o//To/f3//f/////////////0//T0/e//7+z//+z/7Oj//+j06Ob0EgsICwIICAIPAgUPDwUCBQkCCwsCCwICAgIFAgUFBQUJBQkJCwYCBgUCAgUFBQgFBQgJCAoJEggXCBgXFxi0GJ60tJ7onuXoCA8YDxkYGBmeGaCenqDloOTlDwIZAhMZGROgE8CgoMDkwOvkCggOCBQODhTEFK3ExK3vrezvCAUUBRoUFBqtGqGtraHsoejsBQYaBhIaGhKhErChobDosOboAgkTCQ8TEw/AD9HAwNHr0f3rCQkPCRMPDxPRE9HR0dH90f39CQoTCg4TEw7RDsTR0cT9xO/96PS09Lm0tLkXuR0XFx0SHQsS9PS59Lm5ubkduR0dHR0LHQsL9Oa55rC5ubAdsBIdHRILEgYL7v3t/f/t7f/u///u7v/o//To/f3//f/////////////0//T0/e//7+z//+z/7Oj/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IRaBtcWdOClGIRgWeZqqji8+QBgIGWiQoHxCRx8IEx5+mqN4QUYXEyQtg5yncC9OHSQoLqK4r3AvRTEoKjK01L9sNUs2KhZAwOzXdjdNPxYPYdP45HlUT0QPDlTh/+h5UlJRDhJU5P/pal9ZLBIQdeT/5mxjbiUQGXXs/+xqVFAeGRx38P/pX0lGFhwbeO//2FhOTyobH5H4/9xlZz4UHxyU+P7iiGk7FBwaqPn+5LJqOh8aH6P7/+3Ab0QfHyew+P7uynZdCCcir/T76b5uWw4iJLLo8eTQlFkmJCKg1+ThypVLHSInk8DQ2NOhNxUnJomuwtXTkDoeJht5lrfMzIpPLRsxfYyyztWGTxkxN5iasc3QklMiN0qurrfNyJE8IkpRx8vCyMSWSBtRaNfl2cvEoUsbaHbm9OXBu5NOGXaF8v/qyrWNSheFi/T/7cm2lUcei5j0/+q9pINRIZii9f/iuqJ8Pyiin/v72qSfdjEmn5z2+LJSjGgpFJzu//3GWXVxf8Tu/v/83I9sebXq/vv9/e62joi68Pv7/f3vzZOOwfH7+P3799uemMDv+PXy8fPbpJm56PXm4ubh0aGUs9fmsLG2urWEgZm2sDEoNTw2MDAtMTEHDRAVCw4UBgwHBw0RDgsHDAcMB/nw5dfFtq+ztbzH3O75/v////////////////759+3fzr+zqKOmtMDX6/b8/////////////////vcWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWyMjMzcjAx8bEy87HzMzExsjF2NDTys/K0NXUwMgvLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vu7SrqqStoaumra22tbmxur3DxM3Q0NDLytG/vLv47+TXzLu7uby8xtzp9fz///////7+/v3+/v79+GNgV1hUU2BYV1ldTVhWVmZkXW5jZFFZUWxOZl9j9PT09PT09PT09PT09PT09PT09PT09PT09PT09Pj4+Pj49PT09PT09PT09Pf09PT5+fj4+Pj4+Pj4DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCIoIiImISEaGxgYGxskJCQlKSUjIyonJiIiJSUi/v/////////////////////9+fLp3tPCurKuq62yucva6/P6/uTn5ejp3+rr6evr6ePs4t3s5NvX2drJtLino6Wtrq/AzdXi1eRGSUdPVlZLS0RPRlVER1NITE1OQEdHPTgvNzY4PDwxL0ZIRFBGDR4XFRAUFBoREhETDhwfGBYSDRYREhYRGhkaEBgXGhgXERgRDQwGBg4LDAQLCQ8PDA0KDQsJEAkDCgwOChIIEAwICgUMBgwDDQwRDxgVDg4aGBQYFBQjEAwTCxQQEgwUEQUMGg4WGxwUEhMTDhARR0dKTU1bTUlMVE5GVEpKW0NKTENLQzY/P0Q/Nzc5RkM4QkpXR93f4N/j3uvq4+nh6+jl5t/f4tXRxLywsKano5+mqaq6xr7I193+//////////////////////358une08K6sq6rrbK5y9rr8/r+");var Qh=Uint8Array.fromBase64("/v/////////////////////////////////////+/fz8+vj17dxWCgUHBx6ixdLV4uXo8vT1/vn6+////////////////////////////////////v38/Pv18u3jfgoEBgofu7/G19rl6/T29/n5+/z9/f7///////////////////////////////7+/fz6+fbv58QUDAYGMMTM19/l8vT19/j5+vz9/f7////////////////////////////////+/v38+/r49vLjHwYFDbbY4OLl5/Hy9/j5+vz9/f7+//////////////////////////////////79/fz8+/j28WsWFTrg6err7e709vf6+/z9/v7////////////////////////////////////+/v39/fz8+/j2a2Xm8vLz9PX2+fr7/Pz9//////////////////////////////////////////7+/v7+/v39/f38/Pz8/Pz8/f39/v7+///////////////////////////////////////////////////////////////////////////8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9/fz9/fz8/Pz8/Pz8/Pv7+/v7+/v7+/v7/Pz8/Pz88vX19PT09PX19fX19fXy8vHx8fT09PX19fX19fX19fX09PT09PT08/Hy8/Hz8vLy8vLy8vLy8uXk5OTi4+Pk5eTj4+Tl5+fl5ubl5eXl5uXk5eXm5ubl5eDi4+Tl5OTj4+Xl5ufm5ubm5ubk5eXV1tPS1NTQ0NTV1dTV1tbW1dfY0tjX1dLR19HR1NXU09TV1NXW1tbW2tHR0dTU1NrZ2NrX0dXVu8HAvL69vby9uru8xMnFxcDBvby8vLy7wLq6uri3t7e2xMbFxr6/wsLCwr+9vb22ubm/v7++u7KysLKwq6WsqamhoqWlo6WlpKmoqLC0trWxr7Wvr7OysqmqqamwsKysrbGxr6eorq+pq6qqs7KmnaaipKSkoaGrq6ejrLCur6Skn5+en6Oio6yvrqaloqanpKSsqqipqaeoqKqtrKyhpaampaWmqqusr7C1tra2sa+qtbS0srW2srK4uK2pqaqrsbK1tbK4uLezrrCxsKiot7e2trW4t7SqrK2tqsTFxMDAw76+wMHBwcHAv76+vr3DwL29vsHAvbi5t7e4ur29v769wr+/wMC/xMXFxMTCxcTExMTQ0tLR0s7Nzs/Pzc3Q0NHU1NPP0NDP09jZ2NLT08/Qz9DQ0dTU1NPT0NHQ0M/Rz8/Nzs/R0NDQ5OTl6Ofi5+jp6ejn5OTk5Onj5uXm5+fo6Ofn5+jn5uXl4eDh4eHh4uLi4ODe3uLi4uLj4+Pk5PLz8/Pz8vLz8/Pz8/Py8vPz8/T09PTz9PT08/P08/Lx8fHx8e7u7u7u7/Pu7+/v8PDw8fHy8vL9/f38/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f39+/39/f3+/v39/f39/f37/f39/f39/f39//////////////////////////////////////////////////////////////////////////7+///////////////////////////////////////+/v7+/v79/f39/fz8/Pz8/P39/f3+/v78/f3+/v/////////////////////////////////+/v39/fz8+/juYlzm8PT09fb3+Pn5+vv8+fv8/f///////////////////////////////////v39/Pz6+PfsdRIRPOHl6O3u8PHz9ff4+ff5+////////////////////////////////////v79/Pz79/Pv3yEGChK62N3i5eft7/L09ff4+f////////////////////////////////////79/fz7+fbw6ckJBwQNPsnT297n6ezv9vf49//////////////////////////////////////+/fz8+vj18eBpCgMHAh66xtbZ5O7w8/X29/7//////////////////////////////////////v38/Pr49e3cVgoFBwceosXS1eLl6PL09f719Onj2NbU0c/LsFAGBQcMWdvr9vv9/v/////////////////////////////////////++Pf19fTy8O7l48rIwrlSDQYHD4Lh7/n8/f7//////////////////////////////////////v389fb18/Hw4dza1dLOoxELCwu36vH6/P3+//////////////////////////////////////7+9/b39vXv7evp593b1s4gCggj3+/y+/z9/v/////////////////////////////////////++vj3+Pb19PLx7+7t7OflfhcUce/z9/39/v7//////////////////////////////////////Pv5+Pv6+fj49/b29fX09PCCXPD4+fr9/v7//////////////////////////////////////v39/Pv+/v39/fz8/Pz8/Pz8/Pz8/Pz9/v7///////////////////////////////////////////7+//////////////////////////////////////////////////////////////////////////z8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P38/P39/Pz8/Pz8/Pz8+/v7+/v7+/v7+/v7/Pz8/Pzy9fX09PT09fX19fX19fLy8fHx9PT09fX19fX19fX19fT09PT09PTz8fLz8/Py8vLy8vLy8vLy5eTk5OLj4+Xl5OPj5OXn5+Xm5uXk4+Xm5eTj5ebm5uXl4eLj5OXk5OPj5ebm5+bm5ubm5uXl5dXW09LU1NDQ1NXV1NXW1tbV19jZ2NfR0tHX19HU1dLT1NXU1dbW1tba0dHR1NTU2tnY19LR1dXAwcC8vr29u73Dw8XEycXFx8G6vLy8vLvAurq6uLe3t7bAxsXGvr/CwsLCv729vba5ub+/v77AsrKzsq2ppaypqaGipaWjpaWkqairsLS2tbGvsKmvs7Kyq6qpqbCwrKytsbGvq6emr6mqqqqzsqajpqKkpKShoaurp6OssK6vra2mn5+fo6KjrKyupqWlpqekq6yqqKmpqqiopq2spKGlpqalpaaqq6yvsLW2traxr6q1tLSytbWyuLi4tLWpqquxsri1t7i4ta6vsLGwqKi3t7a2tbi3tKussa2qxMW/wMDDvr7AwcHBwcC/vr6+vcPAvb2+vby/ure3t7i6vb2/vr3Cv7/AwL/ExcXHxMfFxMTDxNDS0tHSzsvOz8/NzdDQ0dTU08/Q0M/T2NnY0tPUz9DP0NDR1NTU09PQ0dDQz9HPz83Oz9HQ0NDk5OXo5+fn6Onp6Ofk5OTk6OPm5Obn5+jo5+fn6Ofm5eXh4OHh4eHi4uLg4N/e4uLi4uPj4+Tk8vPz8/Py8vPz8/Px8/Lu8/Pz9PT09PP09PTz8/Tz8vHx8fHx8O/u8u7v8+/v7+/w8PDx8fLy8v39/fz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P39/f37/f39/f7+/f39/f39/fv9/f39/f39/f3//////////////////////////////////////////////////////////////////////////////v7+/f39/v79/v39//////////////////////////////////////////////////////39+/n49fT08/Py7uhxY/b6+/z8/f7+//////////////////////////////////////7+/v36+ffz8evp5+bk49yFEwyC7fb5+vv+/v///////////////////////////////////v79/Pv6+Pb08eXj4d7c2tTJIAsLH97s9fj9/f7///////////////////////////////////79/Pr5+Pb08e/l4+HZ2M7JpQ0DCA224fD6/P3+//////////////////////////////////79/fv5+Pb18vDt4uDe29DIu2IIBQYJaODs9/v9/v///////////////////////////////////fz6+ff19fTp49jW1NHPy7BQBgUHDFnb6/b7/f7//////////////////////////////////////vj39f/////////////+/fz7+vn48vDu6+nVzL8UBgYIDsLY4ufp7O7z+/z9/v///////////////////////////////v38+/r6+Pf19PHu49jGFgQFBhLP3Ovu7/Hy8/z8/f7///////////////////////////////79/Pv7+vn49vXy8O3p1iIHBg0x1+Tt7/Dy8/T8/f7+///////////////////////////////+/f38+/v6+fj39e7s5+B4Dg0NdOXp6O/z9PX8/f3+/////////////////////////////////v79/fz8+vj39vTz7uzq3icTKOjo7O719/j8/f3+/v////////////////////////////////7+/v39/fz7+vr59vX09PPVauL19/j5+vv8/P7+/v////////////////////////////////////7+/v7+/v39/f39/fz8+/z9/f39/f7+/v///////////////////////////////////////////////////////////////////////////////////////////////////Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f38/f38/Pz8/Pz8/Pv7+/v7+/v7+/v7+/z8/Pz8/PX19fT09PT19fX19fXy8vLx8fH09PT19fX19fX19fX19PT09PT09PPz8vPz8vLy8vLy8vLy8vXl5OTk4+Pj5eXk4+Pk5efn5ebm5eTl5ebl5OPl5ubm5eXj4uPk5eTk4+Xl5ubn5+bm5ubm5OXl1dLT0tTU0NPU1dXV1dbW1tXR0tnY1tHS0dfX19TV0tPU1dTV1tbW1trV0dHS1NTa2djZ2NHR1cDBwLzBvb27vcPDxcrFxcXAv728vLy8vcDBurq4t7e3vMXGxca+v8LCwsK/vr23trm5v7+/vsCysrCysKukpqmxoaKlpaSlpaSjp6+ztLa1sa+1r6+zsrKrqqmpsLCsrK2vsa+rp66vsKuqqrOypp2hoqKkpKGhq6unq6ywr6+traefn5+jq6ysrK6urqKmp6SkrKqsqamqqKiqraSsqaWmpqWlpqqrrK+wtba2trGvsbW0tLG1trK4uLi0rqmqq7GytbW3uLi3rq6wsbCwqK+3tra1uLe0qqyxrarExcTAwMPDvsDBwcHBwL++vr69w8C/vb69wL+6ure3uLq9vb++wcK/v8DAv8TFxcTEycXExMPE0NLS0dLOy87Pz83N0NDR1NTT0NDQz9PY2djS09TO0M/Q0NPU1NTT09TR0NDQ0c/Pzc7P0dDQ0OTl5ePn5+fn6eno5+Tk5OTk5+Pl5ufn6Ojn5+fo5+bl4eHg4eHh4eLi4eDg397i4uLi4+Pj5OTy8/Pz8/Ly8/Pz8/Pz8vLz8/P09PT09PT09PPz9PPy8fHx8fHw7+7u7u/v7+/v7/Dw8PHx8vLy/f39/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f39/f39/f39/v39/f39/f3+/v79/f39/f38/f/////////////////////////////////////////////////////////////////////////////////////////////////////+/f39/f39+/z8/P39/f3+/v7///////////////////////////////////7+/v39/Pz7+/r69vb19PPXTtX09fb39/j5+vv8///////////////////////////////////+/v38/Pv6+fj39vDv7uvlIw8g5O7v8fL09ff4+f7//////////////////////////////////v38/Pv5+Pf29fPr6uPcaBIOEX3l6evt8PLz9fn///////////////////////////////////79/Pv6+Pf29PLs4t/ZxigIBAoe3ubq8ez09ff4///////////////////////////////////+/fz7+ff18/Du6t/az8ERBgcHE77a4+fq7e/x8/z9/v///////////////////////////////v38+/r5+PLw7uvp1cy/FAYGCA7C2OLn6ezu8/v8/f7///////////////////778Z0wEgkHBgQEBQcDBAgMEieJ7/z+///665onFQkECQcEBgQGCQcKDiuQ8vr+///++/CeJRQKCgYEBAUHBgYJBxAmoe78/v/++/KNJBQNCAgHBAQABgQLCQ8qmvD7//8EBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBASYmJCQYycXCAkGBAQEBAQEBxAQJGaFoK2zs6CPWikQDAcHBAQEBAYGCAgOHmuQmJiYBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEpa2clGMgFwgIBgQEBAQEBwcMECllkJ+wsKmYjlQpEBAHBAQEBAQEBAkIFSdVlJSlpf/93iYOCwgBCAMFBhI33f3//cMeDQgIBgMIBAwLIrj9///9qRwOCQcDCAQHBxIep/3//c8tEgYIBAIGBQYPJsv9///97jcYCwYECQIHCxI45f7//fF2FRIHAwUFCRIYa+b+///99cs7GBAKDAEIFy7U+v7//vzqjRcLAwoLDieZ7vv+///9+O/XjS8PFh0sbeP0+v7///7yoywQCQoMGEKG9v/////9+vbu3tG9o7DS3O31+v7///7UPhwSDg8TEhku1P7////9+vbu59nRxsfY7PD1+v7///qVKRAWDgoQChkwvfz////9+vbx6eXNzNHi7vT4/P////VHIBEPBQcQCREWPfb////9+vby6erb0tjj8PT4/P///9ovFAoKCgQNCBMOLdv////9+vb07Onb3N3i8PT4/P///b4mFQgFCQMMBw0OIdb////9+vf07Ofb3t3i7/P4/f///5weEAgFCgUKBgMRGqH9///9+vfz797f3t3i8vL3/f///ZsQCgcFBwcJCAERG4r8///9+vfz7uDf3t7j8fT2/f///IwVDgYFBQQKBgQPH53+///+/Pvy7eDe3d3k9fj6/P///bQbDAMJAgAGBgoNHq3+///+/Pr39Onk3Ojs8vj6/P///dUcDgEKBAcHCggKHtH9///+/Pr39O7j4urs8ff4/v///epDDgUKBQUGBgkMNev9///+/Pr28+7i4err8vT4/P///e6dEgQFBAUGBQoTl/P9///+/Pr18O3n5enr8vT4/P///fXWMQQMBgUEBg412fP9///+/Pr37+3m5Ojq8vT4/v7//fXfmh8RBggFBRmj4PT9///+/Pr27+zv6efp7+70+v7//fXjx2AaDAsHGmXF5vT8///+/Pn27+zv7eDl6e/0/P7//fXpz6l8Ghghaa3S5/T8///+/Pn17vDu5ubl5u70+f7//vbp1LuPemx6l7fT6vT+///+/Pnz9ero5ubr7O70/P7//vbq2MCtj4iSqsTa6/j+///+/Pnz9ern6uno6/L2+f7//vju2Mi5oJumssnd6/r+///+/Pj27unr6ujn6/H2/P7//vny4c2+sq6wus7f7/r+///+/Pr27ejq6efo6/H1/P7//vnz59DAwLq3zNbl7/r+///+/Pn17efp7OXo6vD0/P///vnz6drOwsHD0eLo8Pv+///9/Pjy7eTp6+vn6+/0/P///vr0497XzM3V4OXs8vv+///9+/jx7eno6+vn6+/0+////vr05t/Z18/Y4ubt8/z+///9+/fx7ejs6urm6+7z+////vr16uDb2NHZ4+fu8/z+///9+/fw8ejq6urt6+74+////vr18ODc2dLf5Oju9Pz+///9+vfw8Ojq6uns6vT3+////vr18OHd2djo5erv9Pz+///+/fn48Ojq6er09vT3+////vr18eHd2uHo6urv+Pz+///+/fn29/Xx8PL09vP3+////vr18eHd4uHt6+rv+Pz+///+/fr28/Xx8PPz9Pf3+////vr28ejl4+3t6+rv9fz+///+/fn28/Ds8PP09Pf5/P///vz49unm4+7u7O/w9fz+///+/fn28vTs7PLy8/f5+////vz48+vm5O7u8O/w9f3+///+/fn28vTs6+3y9Pf5+////vz48+/j5+7u8O/z+f3+///+/fn28vPs7evy9Pf3+v///vz48+/i5O7u7e/z+f3+///+/fn28/Pq6+vt8fT3+v///vz58+/p6unm7e/z+v3+///++/n28vPq6Obo7fT3+v///vz38+/r7+nm6O3z+vv+///++/f29fPj4ubo6vT3+v///vz38u7w7+rt6Ofw9fv+///++/fz7OLj4uPm6vD2+v///vv38uvt4eLk5+vx/P7+///++/ft7ODd0Nnd5u72+v///vv07ufa087b4evv/P7////++/bu15JZTE+N0uzy/P///vv049aKNitJjsnq9v3////+++d1MhkPDQobLofo+v///vjnfB8XCwkQFCmB6Pr////98mIfFBAEBAcJEhta9f3//uxiJhgLCQkJCQoUWvf////9yDMPDA0EBAYFCg8eyf3//bwpEAgHBwYFCQUMI779///7xSMPCgoEBAUECgUa0P3/+8McCAcEBAQFCQUMHbT9/w==");var tu=Uint8Array.fromBase64("BAIBAgECAwAAAgQAAgQCAAACBAIEAwQFBAIECQgKCA0lDgMEBZjSaYqVqGgQAwba67W7xM9CCwcG6u/Q0dfhhgoICd323dje6M8MBxLd9uLe5O/OCwQV3fXi6unw4AwEE9336uro8N4FBxHj9+nZ3+rdCAYT1/Li3t7r5w0CEN7x4d3d6+gPBA7g8d7j4vPrDQcO5Pfs5ufz4gwDCOv37eXn8+cLAgXl9/Lm5vLcCwAL5fnx5+zy5w8EEuT08efn8uULBhLp9erf5/TiDwQV5PXm3t/y4xQCC+T1493f7eMPBA7k9eTR1e/jDgcQ6PXk2t3w5BIEEOT14d3d6+QQARHj9uLj3OzjDAYL5Pnp5Nzs5AwFDeT47OXe7OMMAAvk9ezl3uzpDAAK4fbs3+Xp6QsHDej16d/f7t4LCBDk9eve3+7lBgYO1/Xo2ubv1wkJDeH16dri7uMICg7Z9ere4OfjBwkO2/Xq1dzuzwkLDefx5t/f59EECg3X9uDV09yVCgMN3fbhxsLMOwgHCtnxy5uXqWwFCwfX7a0KAyELBQcUkdFrBgEEBwEHBQMNCwMDAAIBAQMDAwIBAAMAAQMBAQECAwIBAQECAQQDAgICAwACAgAABAUAAAMDAgEJCgoFAwQVCgYGG8bTCQILmCQx0PH73Q0EDH0LCLb2/+INBQ3PZjTf/P/mDAUM0fHw+v7/5gkDC9f8+f3+/+ABAQva/f7////lAgUH2P7/////5AIEDtf+/////90HBxDR///////dCQQN0P//////3QoECtb//////9wKBQna///////gCwQJ2///////4RUDDdv//////+EMBA7a///////hEQMU4P//////4hIDGtv//////+IRAhba///////hFQQY2v//////4hsHF9r//////+MXAhzh///////jFAcY4f//////4xMFE97//////+IOAxTZ///////iCgQR2f//////4goDDdn//////94JARDV///////fDAQP1f//////4Q0FENX//////+EPAhDW///////hEQEQ1/7/////4QwCE9T9/v///90KARPW+/7+/v/dCwQO0+/y+P7+4g0HCcJnPNz9/t4JBQmWDwS2+v3eCQYJjxYqzOr83gIGABUMBg4my78GBQAAAwMDBQUBAQICAgICAAIDAwIBAAEAAgIDAgICvb29vb29vb29vb29vb29vb29vb29vb29vb29vb2UrrHCx8rM1NTX0dHW1dXLwL7Bta6smJaSk5WdlHSWr77R297o4d/e3dje3dfazr7DvaKbg21ZTFN0SXGRwtPq7/Dv7eXj4ePq39jSz8zGtqiDWSMWDUkHFymQ1Of2+vj06OHk5+7l3tjS1NXWxJ1zFAkEBwMCCiiu5/z9/PXv4+Pp6eHh3tff7e7rzHwPAAIDAQAFCn3k/P/+9/Dl5OPr4uDZ4u3y9fbWeg0CAAEDAwYMTOH6//748u7l5Ozj4ePq7/b7+95FCgIAAwIBBQVA3v3///z46ebk5ePr5uzx+P762jUJAAICAAIEAzbj/f///fnx5unu7Ozn7fL5/vrhNggBAwABAQYFQuD+///99ern6u717evu8/r//eJACgQCAQEDAgh+4/3///z27Ovy9vb27O/0/P/+53oQBgUBBAYKHLrx/v///fPu7fL39/f09vr8///wvBkMBwQMDSGJ1Pf////79fb19Pj4+fn5/P7///fZjBgTDH2Zudfw/P////77+ff2+fn6+vv9////++3bqpZ92t7s8fj+//////38+vn7+/v8/f7/////+PLn4dr2+Pr8/v////////79/f39/f7////////9/vn39v/+///////////////////////////////////////////////////////////////////////////f1JMABAEFBAUFY3ojBAQEAQqK0M/SmCUEBy6q0vHw8NWTGAYCK6HL3456WCMGAgUJAgZncjgGBAIJJ1OIj4heNCIhJz1ShqafYjYrIig1XI6OJRkXEQkJCQQEDRQaGggICgoKFRsiHA8PCwsLDhEiIhwWDQoKChAZHSUJCQcDAwUGBgYIAwUFBAIAAAYFBQcHBwcEBAIEBAwHBgULBQMFBgQECQMABgMDAQMBAwMABQIDBAECAwQCAAMAAAIBBQIFAAMDAwAEBAEEAAADBAcGAwQAAgIFBAYCBQADBQUCCQIDAgQDAQcFBAsJEhEPCAICAQIKBQQaFBQNCQMDAwMDAwMFBQUFBQUQFh0WEAwMCRIcOmJ0UjgTDAwHDBUXGm5MPSQRCwwFAAYoKB0RExYYITZQWVk7KyUmJ1evy9rNuWsyHicpOFtu39STAAQBBQQFBWN6IwQEBAEKitDP0pglBAcuqtLx8PDVkxgGAiuhy98VFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFSp2x9LRzczTzse9sqOEWxITERYaJmSOm6ern3cq1Onr7+7r6ejf3djPy7hvCAIFDAwYaLbC2trf2dTu+Pv4+PX08vDo3ci7oXICAAUEDRZzzuLx9vf27kOz+v39/Pz69ezYuIU4HQMFAQ0bR8Tr+P39961DFBuM+P////786713FwgHBQsnj8zj9fv+//+HIRQMDCTg//////3osx8EBAQBAx6j2/H6/v//0h4PDAgIEVr9/////NyGEQQCAgEFDYfT9Pz///9YEgwIAgQJJ/L////61DoEBwMBAgMHTNX2/v//5hwIBQIAAggXt/////rOOAYGAgIABAc00/f+///IFQgEAAMGDijw////+tQ7CgcAAgEFBzja9/////ccCAUDBAoVdfv////81EQIBAMCBgYDU9T7/////2gXBQQJDyLh//////3deQ8EAQMHBApz3fz/////4B4MCRopmv//////++itHAsHBAcNI6Tg+///////sCQaf+H4///////57cuAKREODyKHxe/9///////50H///////////vz05L+edSiAp8bh9f3////////////////////+/Pn06+HTzNvj6vH5/v////////////////////79+/r39vXx9/j2+v7////////////+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/hUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFXykz9HM08uto4poY087FgsLExs0RDJUSX2doayvrrCmfOrs6uzu7evJRiwoHRoaFwwGDA0SFyApI1ipxtjg3eHl6vf6+f359eWlKRMYDQsRCgkEAwQJCwoVFSSR4evx9fb29/z//////PZ7HQ8UFRAFCAQHAwACCg0KFhuU9fb6+/z+/P////////6SFxQNCggDCwYCAgEFBAcSERuG+f7//////+D3///////jJRMSBAwIBQIDBQQDBQsRCx/H/v/////94FS3+//////0FhsVDAYFAwAEAQIBCQwJCCPq//////m7VMBZu/j////8VRgTBwcFBAMCAQMECQsVHUz/////+sdbwPv3J7r/////7yENEQECBwMBAgMGBQkUKOn/////2zv3+6L1PUz1////8SgXBgQFBQECAAMCBg4RG+j////3VEP6ovPzLNj9////3yQWCwgEBgACAgUCBwkRINb/////0iTt88hV2fv/////Ox8TBAkGBAMCBgEBDAUMFUL//////dJjyGDW+//////tJgwICgYGAAECBwYHDAkPDSvu//////zbYPr9//////+sGBAJDwgCBQUDBgAGCxEKExaa////////+v////////liHA0LDwUIBwYGBAcJDAkPDhRm+/////////////////JjHg0SEA0FCQkIBwwMCg4TDRxb8////////////////+pSFxURDw8PEA0OEAkIERMIGiBY4////////////////d1sMxobExcUFBsPExQZGh8PIyRm7Pv////////////78MmdUkFBHTMfKyotNys3LkcxQVqV5/H1/////6ysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrDQrKxoYGhwaFhonGB4eGxIfIx8tNSUtHBYbIxwjISMkIiMjGyEnLTE02t3P0srIv8zNx83MxsC/vMTH0N3X1tTEysPDyMfMyNLSysPBx9LT29oCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICCQkJCQkFCAgFBQUFBQcHBwcHCAgICAQGBgYGBgYGBgYGBgYICgoKCQkDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD6u7v5/Do5/Hu7u/x5vDs8OXt6u7t8Ofn5Obo8u3t6uft7erm6evs7uo0LisaGB8cIh4hJx8eHhsaJiMuNDUuLSscICMiIysjJCgjIyIpJy05NNrd39fRzs7M09XV1NLKxM/J0tfd3dzbztLJyMvKzMjS0srMx8fS0+HaAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgkJCQkJBQgIBQUFBQUHBwcHBAQICAgEBgYGBgYGBgYGBgYGCAoKCgoJSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSvr3/P7///z//v36/P///fr3+v/7+vr8/fv59/7+/f36/v76+/r89/76EBYVGhMUFhoaFBoSGR4VEh8XHxkZEBQcFhgdDxUTHBcUFBEVGRgSHRDP1dHX187R0c3V1dLW0sTF0MrQztfEz9fSycjLysfM0tLSzMzOz8jazwICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIJCQkJCQUCBQUFBQUFBwcHBwQEBAQEBAYGBgYGBgYGBgYGBgkKCgoJCf///////////////////////////////////////////////////////////////////////////////////////////////////////////zMaKBoEKCgEKAQEKCgEMQQoMRoaBBoEBAQEBAQEBAQEKAQiKBosBCwrBAQrBCsvBAQvIi8zIt/p6en/6en/5f//5eX/2v/k2unm/+b/////////////5P/j5Obb/9vm///m/+bm///m4+bZ49/pmumcmpqcipyUioqUMZQoMenlnOWUnJyUlJSQlJSQKJAoKOXalNqHlJSHkIeHkJCHKIczKNnmk+aSk5OSiZKSiYmSLJIrLObmkuaUkpKUkpSMkpKMK4wvK+bblNuZlJSZjJmMjIyML4wzL9rkh+SDh4eDh4N6h4d6M3oaM+Tjg+OHg4OHeod1enp1GnUaGuPZh9mTh4eTdZOJdXWJGoksGjEoiiiKioqKmoqUmpqU35Tp3ygiiiKUioqUlJSUlJSU6ZTm6SIzlDOMlJSMlIyZlJSZ5pnb5joiKCIGKCgGIAYGICAGOgYoOiIpBikCBgYCBgICBgYCKAIiKCk5AjkoAgIoAigkAgIkIiQ+Itjm5eb/5eX/5f//5eX/2v/k2ubm/+b/////////////5P/h5Obb/9vm///m/+bm///m4ebX4djlk+WZk5OZh5mMh4eMOowgOuXlmeWRmZmRjJGMjIyMIIwoIOXakdqVkZGVjJWMjIyMKIw6KNfmkuaUkpKUgZSOgYGOOY4oOebmlOadlJSdjp2Kjo6KKIokKObbnduZnZ2ZipmNioqNJI0+JNrkleSVlZWVjJWMjIyMOowiOuThleGQlZWQjJCIjIyIIogpIuHXkNeSkJCSiJKBiIiBKYE5KToohyiEh4eEk4SMk5OM2Izm2CgihCKKhISKjIqUjIyU5pTm5iI+ij6NioqNlI2ZlJSZ5pnb5kQpICkCICACIQICISECMQIcMSkpAikCAgICAgICAgICHAIbHCkzAjMiAgIiAiIwAgIwGzAsG9Lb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LS0tLS3AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwNrT0tPT0s7Ozci6uLWrm5WMkJWhpa60t73O0Mja6dna29zc6OPh39fJq5pzVUhfaH6Wpa2zvcza3Onu3uDh6uvv8Ovj0rGZfUgJDR5YgJ+3xM7Pz9zj7vDi4+Xr7/X4+ebHhjIXFAMKF2eqwM7T0dTU4enw9uTm6O3y+fz+6KspCwgHBQYPgM7q7erc2Nbl7fb15+jr7vX8//3gcw4FBgMBBhB41PX29O7f2d/u9ebo6uzw9/7/+dxOCAAFAAADB1rW+Pv49PHh4ebm5+nr7fL4/v/83UcGAwICAwMJOdv7/vv28+vi5+fo6Ovu8vj+//3dOQYCAgICBgY33/v/+/f17Ozo6PHw9fb5/f///eFWCgECAAMIClDd/v/8+PXu7fHx8fD59/r9///95IUMBAQEAgQHh+b+//369+/u8fHy8fn5/P7///7ytxsHAQMHBhqz7/3//vv48vLy8vTy+vv8//////TZkCIPBwobldX1/v/+/Pr19PT09vT1/P3//////fbZtYp3irrZ8/v////9+vj29vb59/j9/////////PXr5eDh6PL4/f////78+/r5+fz7/P3////////+/fv6+fn9/v////////79/fz8/////////////////////////////////////////////////////////////////////////////93Mdg0JAgMFBgxxdiYDAgQCCYjK2dCnPwQHNZ7i8e3p2Z4uAwYdmcvdYFAyIw8LCAEAAiQnGBMPDRElMlVcXTsoICAsbLHK0dGmaCUhHyc4T2AhFBMGBgYGAwACAgUFBQYGCwsTGRkZEwwHBwcgO11rXTEaFAsPEhERIQgFBgcDBAcECQQBAgACAAQBBQYFCQoGBwQHCAwNEBMODgUECAQFAwUIAwAEAQEEBAMEAgMABAEDAgADAgMCAgAEAgIGBAMEBAEBAwIEAgMDAQMFBQcAAAQFBAQKAQIDBAMDAwUHBQYEBAUGAwAEBAYDBQgDAAQFAwYGBSIiFA8IBQUHCQwQFxAQCwYGCxYcFyQREQsJCwsbGycaHQkJCQkJFCIijYJkMwgIAwQABl9rQQsJBwsmS4iUgGIrIiEjMVWEl4xXOS0uKTpbgo3dzHYNCQIDBQYMcXYmAwIEAgmIytnQpz8EBzWe4vHt6dmeLgMGHZnL3RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZU4ysusLD0NbV3dXKv30lZZqfo5h/bSUSDgkHDVN9r8vKz9rk5erq6+zr59Xh39vUybpoEgkHCQkLfWyptM7e7fL19/j5+vr59vbx8+3j1GkdCwMFBApsIDiBs9fu+Pv8/v//9aRZm/P7+/fvyEUUEgsEBSAIChpuxez7/v////98GBQahvv//fry6dWfLgAACAQECR6u5/3/////0h0MCQ8cy////fn147AcCAUEAQEHD3rZ/f////tSEAkGCBBe///+/PfZfg8GAgEAAgQIStz8////3CgJBwICCCXt///+99dPAwYBAAADAwY60/j////QGgYGBQIIFtX////30jUDBQAAAQMECDLT+////+wyCwoFCAoh4f////rVQAQFAAEDBQMHR9j7/////1oPDAkMD2n//////NJLCwgDAwQFAAp23fr/////4CcOCA4m5v/////733UTBAUEBAUDKLDr+///////uzAUKq7///////vhpScOBgQPDyJ6yun+////////3Zrl+v/////++urLfx8RDyJlpcfe9P3////////////////////9893MqG4iydHW5/P7/f////////////////////348Onj4Mnz9Pr7/f3+/v////////////////7+/fz49vX08/7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+ERERERERERERERERERERERERERERERERERERERERERERFQ4mRk5gdqqwxc3U1da9s5OgsKuppZiKdVBXUUs8HhYVBgoPFxgVGiZFxt/s7fDt7eTj4d7Vz8ipOyAfGBMTEAwGAAYOBxcOERYjlOn3+Pz5+vv39vPv59yGKBkQCwwFAgAACQgFChUIFw0UjP3+/////v7+/vv58+2PFRQQEAUEAwcJAQUEBQkKEAgafP/////////////+/fmTHRAHCwYDAgABAgMHBwENEQolzP///////ej6//////3HHhAUCwcHAAMCAwQEAgkLDxkn///////5vDW4+v/////0IA4ODwYEAwQDAQEGAgQIDxxE//////nFV854xfn////7Qx8OCgUFAgIBAAICBwkLFCjY/////tJB9frvNsf/////1ycTCQcCBQEAAAMDBAgKFSPg////+FM5/KH5Mk74////3SsPDgcBBQAAAQMCBgsJESDO/////uA59/n3O9P9////0BsaDgMCBQEBAwMDAA4LExZM//////3LX9yI1Pz/////QBwUCAoGAwMDBAQBAgcIChob6f//////2VTW/P/////2Hw4QCQYIAwUEAwIABQwNDgsbpP///////fX///////+pHQsRDw0ECAQDCgcKCwcMFREYZfz///////////////9rIAkQBg0ABQYKBAwNCAgUCRQeZPT///////////////RPHREQBxEKBgYEDhALDhUaDxcfVOf//////////////+BhFw4VEg0PEg4OGhQVGRUdGRovbMr8////////////+uVsKSMTFhkZEwwaMCQqPSwtJkBareL1///////////7+uyaRicsNikmGyEwlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaW29nYzsbIu8TJyc3NzL+wvcbO09vV1NHQzMjAzcfBx8PCyMm+zNPU29stKywgHx0dIRofHSAaGh0ZFxovMC0qLB4jIBscHhkoIx8cEhkYISkqLQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQXt6u3r6eny8urs7Ort5+Ln7Ors5+no6+fx8u/v6uPr7+7q6Onp6Ovo7QMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMMDAcGBAQEBAYGBQUGBgkJCQkJCQkJCQkGBgMDBQcHBwcHBwcHBwcLDNvc3NbQyMjJydPN1MzKycrN0dPb4dvS09HLy83My8fHyMvOy87O1NvbOiwuJR8dJCEiHyQgIRodGRsnLz0zMiweIyAlJh4ZKCEfJB4ZICkvODpISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhI+v37+fn+9//+9/j7+v//+PP6+P/39Pz49v/8+/X5+Pj5+vn//Pv9+voDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDDAcHBgQEBAQGBgUFBgYGCQkJCQkJCQkJBgYDAwcHBwcHBwcHBwcHBgzSz9LWyMvIzdHT1M3My8nIzc7PzNHR0szRy83NzMvCx8vSzs7O09LU0hIWGxAYFxQbGhIXFRoUGRkXGhYPFhEWFxcaFRceGR0YGBYSGRgQFhsS////////////////////////////////////////////////////////////////////////////////////////////////////////////AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwcHBwcEBAQEBAYFBQYGBgkJCQkJCQkJCQYGAwMFBQcHBwcHBwcHBwYH0ePf4//f3//q///q6v/d/+Td493/3f/////////////k/+Hk3dP/0+T//+T/5On//+nh6dbhQSIqIgQqKgQiBAQiIgQtBCMtIjAEMAQEBAQEBAQEBAQjBBsjMDsEOyUEBCUEJSUEBCUbJTQbQSqTKpGTk5GTkZGTk5HdkerdKiKRIoiRkYiRiJGRkZHqkd/qIi2ILY6IiI6Rjo6RkY7fjtHfNCWHJYiHh4iHiJKHh5LTkuTTJSWIJZCIiJCSkJqSkprkmunkJTuQO5GQkJGakZiampjpmNbpLSOOI4GOjoGOgYGOjoHRgePRIxuBG4SBgYSBhISBgYTjhN3jGzSENIeEhIeEh4eEhIfdh9Pd3eST5IyTk4yTjIKTk4JBgiJB5OGM4ZWMjJWClYyCgowijDAi4daV1piVlZiMmJGMjJEwkTsw0ePf4//f3//q///q6v/Y/+HY4+P/4//////////////h/+Ph49r/2uf//+f/5+z//+zj7NzjLB4pHgYpKQYxBgYxMQZJBjBJHikGKQYGBgYGBgYGBgYwBiowKVAGUCUGBiUGJSUGBiUqJTQqLCmNKYqNjYqcioqcnIrYiurYKTGKMZGKipGKkZGKipHqkd/qMUmRSYmRkYmRiZGRkZHfkdHfNCWOJX6Ojn6VfpaVlZbalufaJSV+JZB+fpCWkJSWlpTnlOznJVCQUI+QkI+Uj5iUlJjsmNzsSTCJMHeJiXeRd4qRkYrRiuPRMCp3Kol3d4mKiY+Kio/jj+PjKjSJNI6JiY6PjpWPj5Xjldrj2OGc4ZWcnJWNlZWNjZUslR4s4eOV45WVlZWVlY2VlY0ejSke49yV3JiVlZiNmI+NjY8pj1Ap0ePf4//f3//l///l5f/S/9vS4+P/4//////////////b/97b49r/2uf//+f/5+z//+ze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");var wg={avatar:Zh,computer:Jh,badge:Kh,keys:jh,merge:Qh,headset:tu},{sin:In,cos:eu,PI:Eg,min:Ks,max:eo}=Math,{damp:Rg,smoothstep:nu}=ri,Cg={avatar:11.84,computer:12.24,badge:12.22,keys:13.2,merge:11.45,headset:10.7};function Ig(i,t){let e=0;if(i.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.attributes.position.count;n.geometry.setAttribute("exposure",new ke(t.subarray(e,e+s),1,!0)),e+=s}),e!==t.length)throw Error("Bake vertex visibility again after changing the models")}function Pg(i){let t=[];i.traverse(e=>{e.children.length>1&&t.push(e)});for(let e of t){let n=new Map;for(let s of e.children){if(!s.isMesh)continue;let{material:r,geometry:a}=s,o=[r.id,!!a.index,!!a.attributes.uv].join("/");n.has(o)||n.set(o,[]),n.get(o).push(s)}for(let s of n.values()){if(s.length<3)continue;let r=Uh(s.map(a=>(a.updateMatrix(),a.geometry.applyMatrix4(a.matrix))));e.remove(...s),e.add(new Ge(r,s[0].material))}}}function Lg(i,t,e){let n={alpha:!0,antialias:!1,powerPreference:"high-performance"},s=i.getContext("webgl2",n);if(!s)return null;let r=new $a({canvas:i,context:s,...n}),a=s.getExtension("WEBGL_debug_renderer_info"),o=a&&/SwiftShader|llvmpipe|Software Rasterizer/i.test(s.getParameter(a.UNMASKED_RENDERER_WEBGL));i.addEventListener("webglcontextlost",x=>{x.preventDefault(),t({lost:!0})}),i.addEventListener("webglcontextrestored",()=>t({restored:!0}));let c=new Map;function l(x){let m=()=>t({dirty:x}),p=$h[x](m),M=new vs,A=new Ne(27,1,.12,100);Ig(p.root,wg[x]),A.position.set(0,x==="avatar"?.37:0,Cg[x]),A.lookAt(0,x==="avatar"?-.85:0,0),Pg(p.root),M.add(p.root);let S={...p,scene:M,camera:A,quality:1,samples:0,duration:0};return c.set(x,S),S}let h=new Ls;function d({x,y:m,serial:p}){let M=c.get("keys"),A=-1;if(M){h.setFromCamera({x,y:m},M.camera);let S=h.intersectObjects(M.caps.map(w=>w.cap),!1)[0];S&&(A=M.caps.findIndex(w=>w.cap===S.object))}t({key:A,serial:p})}function u(x,m,p){let{root:M}=x,{id:A,page:S,angle:w,twist:E,age:_}=m,{x:b,y:N,t:C,dt:U,beat:F,paused:G,skill:I,key:H,project:q}=p,V=(J,tt,_t)=>G?tt:Rg(J,tt,_t,U),Q=G?0:S,W=nu(Q,.18,.89);switch(A!=="avatar"&&M.scale.setScalar(1-.19*W),A){case"avatar":M.rotation.y=Q*.59,x.pose(C,b,N,F,!G&&_<.76?In(_/.76*Eg)**4:0);break;case"computer":M.rotation.set(.175+.1*N+Q*.19,.395+.174*b-Q*.51+W*.73,-.043-.018*In(C*1.4)-W*.22),M.position.y=.05*In(C*1.62),x.draw(C,q,G);break;case"badge":{let J=E+.127+.063*In(1.6*C)+.088*b+Q*.16;M.rotation.set(.037+.15*N,0,J),M.position.set(2.52*In(J)-.31,2.52*(1-eu(J)),0),x.card.rotation.y=-.116+.254*b+Q*.65+w;break}case"keys":M.rotation.set(.55+.113*N,-.191+.11*b+Q*.37,-.276-.039*In(C*.52)+Q*.071,"ZXY"),x.caps.forEach((J,tt)=>{let _t=J.category===I,Pt=!G&&tt===H&&_<.27,$=1-nu(1-Q-.033*(tt%6+Math.floor(tt/6)),.11,.56);J.cap.material=_t?bi:J.mat,J.g.rotation.x=-.62*$,J.g.position.z=V(J.g.position.z,Pt?.187:(_t?.495:.388)+.94*$,Pt?38:13)});break;case"merge":M.rotation.set(.13+.177*N+.14*In(.84*C),w-.336+Q*.964+W*1.8+.24*eu(C*.775)+b*.27+E,.18+Q*.46+.18*E);break;case"headset":M.rotation.set(.024+.21*N+F*.225,-.39+.32*b+.31*In(C*.84)+Q*1.69,-.26+.066*In(C*.95)),M.position.y=In(C*1.47)*.093-F*.05;break}}function f(x,m){if(x.duration+=m,++x.samples<30)return;let p=x.duration/x.samples;p>(o?28:18)?x.quality=eo(o?.85:.65,x.quality-.15):p<(o?15:10)&&(x.quality=Ks(1,x.quality+.1)),x.samples=x.duration=0}function g(x){if(s.isContextLost())return;let m=eo(...x.views.map(w=>w.size)),p=x.views.length===1&&!x.paused?c.get(x.views[0].id):null,M=o&&!x.paused?Ks(800,m*Ks(eo(x.dpr,1.25),1.5)):Ks(1440,m*Ks(eo(1.5,x.dpr),2)),A=Math.round(M*(p?.quality??1));A!==i.width&&r.setSize(A,A,!1);let S=performance.now();for(let w of x.views){let E=c.get(w.id)||l(w.id);u(E,w,x),r.render(E.scene,E.camera),e(w.id,i)}p&&f(p,performance.now()-S)}return{render:g,pick:d}}if(typeof document>"u"){let i=e=>self.postMessage(e),t=Lg(new OffscreenCanvas(1,1),i,(e,n)=>{let s=n.transferToImageBitmap();self.postMessage({id:e,image:s},[s])});t?(self.onmessage=({data:e})=>{e.pick?t.pick(e.pick):(t.render(e),i({done:!0}))},i({started:!0})):i({unavailable:!0})}export{Lg as createRenderer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
