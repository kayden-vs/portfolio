(()=>{var Mc=0,Ba=1,bc=2;var Fs=1,wc=2,Zi=3,si=0,Fe=1,An=2,yi=0,Ki=1,za=2,ka=3,Ha=4,Tc=5;var Si=100,Ec=101,Ac=102,Rc=103,Cc=104,Ic=200,Pc=201,Lc=202,Dc=203,Ga=204,Va=205,Nc=206,Uc=207,Fc=208,Oc=209,Bc=210,zc=211,kc=212,Hc=213,Gc=214,Tr=0,Er=1,Ar=2,Gi=3,Rr=4,Cr=5,Ir=6,Pr=7,Wa=0,Vc=1,Wc=2,Rn=0,Xa=1,qa=2,Ya=3,$a=4,Ja=5,Za=6,Ka=7;var ja=300,Mi=301,ji=302,co=303,ho=304,Lr=1e3,Mn=1001,Dr=1002,Me=1003,Xc=1004;var Os=1005;var Ne=1006,uo=1007;var Vn=1008;var Xe=1009,Qa=1010,tl=1011,Qi=1012,fo=1013,pn=1014,mn=1015,gn=1016,po=1017,mo=1018,bi=1020,el=35902,nl=35899,il=1021,sl=1022,_n=1023,zn=1026,Wn=1027,rl=1028,go=1029,ri=1030,_o=1031;var xo=1033,Bs=33776,zs=33777,ks=33778,Hs=33779,vo=35840,yo=35841,So=35842,Mo=35843,bo=36196,wo=37492,To=37496,Eo=37488,Ao=37489,Gs=37490,Ro=37491,Co=37808,Io=37809,Po=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Ho=37820,Go=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,Vs=36285,$o=36286;var gs=2300,Nr=2301,br=2302,Pa=2303,La=2400,Da=2401,Na=2402;var qc=3200;var ol=0,Yc=1,Xn="",Ge="srgb",_s="srgb-linear",xs="linear",Kt="srgb";var wr=7680;var $c=519,Jc=512,Zc=513,Kc=514,al=515,jc=516,Qc=517,ll=518,cl=519,th=35044;var hl="300 es",Qe=2e3,vs=2001;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eh(){let i=ys("canvas");return i.style.display="block",i}var Jl={},Vi=null;function ul(...i){let t="THREE."+i.shift();Vi?Vi("log",t,...i):console.log(t,...i)}function nh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=nh(i);let t="THREE."+i.shift();if(Vi)Vi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=nh(i);let t="THREE."+i.shift();if(Vi)Vi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function us(...i){let t=i.join(" ");t in Jl||(Jl[t]=!0,Pt(...i))}function ih(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sh={[Tr]:Tr,[Ar]:Ir,[Rr]:Rr,[Gi]:Cr,[Er]:Er,[Ir]:Ar,[Pr]:Pr,[Cr]:Gi},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zl=1234567,ds=Math.PI/180,Wi=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function dl(i,t){return(i%t+t)%t}function bu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wu(i,t,e){return i!==t?(e-i)/(t-i):0}function fs(i,t,e){return(1-e)*i+e*t}function Tu(i,t,e,n){return fs(i,t,1-Math.exp(-e*n))}function Eu(i,t=1){return t-Math.abs(dl(i,t*2)-t)}function Au(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ru(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Iu(i,t){return i+Math.random()*(t-i)}function Pu(i){return i*(.5-Math.random())}function Lu(i){i!==void 0&&(Zl=i);let t=Zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Du(i){return i*ds}function Nu(i){return i*Wi}function Uu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Fu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ou(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rh(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function oh(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wi={DEG2RAD:ds,RAD2DEG:Wi,generateUUID:ts,clamp:zt,euclideanModulo:dl,mapLinear:bu,inverseLerp:wu,lerp:fs,damp:Tu,pingpong:Eu,smoothstep:Au,smootherstep:Ru,randInt:Cu,randFloat:Iu,randFloatSpread:Pu,seededRandom:Lu,degToRad:Du,radToDeg:Nu,isPowerOfTwo:Uu,ceilPowerOfTwo:Fu,floorPowerOfTwo:fl,setQuaternionFromProperEuler:Ou,normalize:oh,denormalize:rh},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==d||c!==u||h!==g){let m=l*d+c*u+h*g+f*v;m<0&&(d=-d,u=-u,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,a=Math.sin(a*M)/E,l=l*p+d*a,c=c*p+u*a,h=h*p+g*a,f=f*p+v*a}else{l=l*p+d*a,c=c*p+u*a,h=h*p+g*a,f=f*p+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-a*u,t[e+2]=c*g+h*u+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ca=new D,Kl=new wn,Dt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],E=s[4],S=s[7],T=s[2],A=s[5],_=s[8];return r[0]=o*v+a*M+l*T,r[3]=o*m+a*E+l*A,r[6]=o*p+a*S+l*_,r[1]=c*v+h*M+f*T,r[4]=c*m+h*E+f*A,r[7]=c*p+h*S+f*_,r[2]=d*v+u*M+g*T,r[5]=d*m+u*E+g*A,r[8]=d*p+u*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=e*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ha.makeScale(t,e)),this}rotate(t){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ha=new Dt,jl=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:xs,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var Vt=Bu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Ur=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=ys("canvas")),Ri.width=t.width,Ri.height=t.height;let s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,Xi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ua(s[o].image)):r.push(ua(s[o]))}else r=ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ur.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var ku=0,da=new D,Ue=class i extends bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Ne,o=Vn,a=_n,l=Xe,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ts(),this.name="",this.source=new Xi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ja)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case Dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case Dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ja;Ue.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(u+1)/2,T=(p+1)/2,A=(h+d)/4,_=(f+v)/4,b=(g+m)/4;return E>S&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=_/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fr=class extends bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends Fr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Or=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),o=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,v=c*f;e[0]=d+v*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,v=c*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hu,t,Gu)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),$n.crossVectors(n,ke),$n.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),$n.crossVectors(n,ke)),$n.normalize(),ir.crossVectors(ke,$n),s[0]=$n.x,s[4]=ir.x,s[8]=ke.x,s[1]=$n.y,s[5]=ir.y,s[9]=ke.y,s[2]=$n.z,s[6]=ir.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],E=n[7],S=n[11],T=n[15],A=s[0],_=s[4],b=s[8],U=s[12],P=s[1],F=s[5],k=s[9],q=s[13],I=s[2],C=s[6],z=s[10],O=s[14],Z=s[3],B=s[7],W=s[11],tt=s[15];return r[0]=o*A+a*P+l*I+c*Z,r[4]=o*_+a*F+l*C+c*B,r[8]=o*b+a*k+l*z+c*W,r[12]=o*U+a*q+l*O+c*tt,r[1]=h*A+f*P+d*I+u*Z,r[5]=h*_+f*F+d*C+u*B,r[9]=h*b+f*k+d*z+u*W,r[13]=h*U+f*q+d*O+u*tt,r[2]=g*A+v*P+m*I+p*Z,r[6]=g*_+v*F+m*C+p*B,r[10]=g*b+v*k+m*z+p*W,r[14]=g*U+v*q+m*O+p*tt,r[3]=M*A+E*P+S*I+T*Z,r[7]=M*_+E*F+S*C+T*B,r[11]=M*b+E*k+S*z+T*W,r[15]=M*U+E*q+S*O+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15],M=l*u-c*d,E=a*u-c*f,S=a*d-l*f,T=o*u-c*h,A=o*d-l*h,_=o*f-a*h;return e*(v*M-m*E+p*S)-n*(g*M-m*T+p*A)+s*(g*E-v*T+p*_)-r*(g*S-v*A+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=e*a-n*o,E=e*l-s*o,S=e*c-r*o,T=n*l-s*a,A=n*c-r*a,_=s*c-r*l,b=h*v-f*g,U=h*m-d*g,P=h*p-u*g,F=f*m-d*v,k=f*p-u*v,q=d*p-u*m,I=M*q-E*k+S*F+T*P-A*U+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return t[0]=(a*q-l*k+c*F)*C,t[1]=(s*k-n*q-r*F)*C,t[2]=(v*_-m*A+p*T)*C,t[3]=(d*A-f*_-u*T)*C,t[4]=(l*P-o*q-c*U)*C,t[5]=(e*q-s*P+r*U)*C,t[6]=(m*S-g*_-p*E)*C,t[7]=(h*_-d*S+u*E)*C,t[8]=(o*k-a*P+c*b)*C,t[9]=(n*P-e*k-r*b)*C,t[10]=(g*A-v*S+p*M)*C,t[11]=(f*S-h*A-u*M)*C,t[12]=(a*U-o*F-l*b)*C,t[13]=(e*F-n*U+s*b)*C,t[14]=(v*E-g*T-m*M)*C,t[15]=(h*T-f*E+d*M)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,v=o*h,m=o*f,p=a*f,M=l*c,E=l*h,S=l*f,T=n.x,A=n.y,_=n.z;return s[0]=(1-(v+p))*T,s[1]=(u+S)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(u-S)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+E)*_,s[9]=(m-M)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ci.set(s[0],s[1],s[2]).length(),a=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hn.copy(this);let c=1/o,h=1/a,f=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=f,hn.elements[9]*=f,hn.elements[10]*=f,e.setFromRotationMatrix(hn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Qe,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Qe)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qe,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Qe)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===vs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ci=new D,hn=new oe,Hu=new D(0,0,0),Gu=new D(1,1,1),$n=new D,ir=new D,ke=new D,tc=new oe,ec=new wn,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vu=0,nc=new D,Ii=new wn,Dn=new oe,sr=new D,as=new D,Wu=new D,Xu=new wn,ic=new D(1,0,0),sc=new D(0,1,0),rc=new D(0,0,1),oc={type:"added"},qu={type:"removed"},Pi={type:"childadded",child:null},fa={type:"childremoved",child:null},en=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Tn,n=new wn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Dt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(as,sr,this.up):Dn.lookAt(sr,as,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qu),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new D(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yu={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Vt.workingColorSpace){if(t=dl(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pa(o,r,t+1/3),this.g=pa(o,r,t),this.b=pa(o,r,t-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Vt.workingToColorSpace(Re.copy(this),t),Math.round(zt(Re.r*255,0,255))*65536+Math.round(zt(Re.g*255,0,255))*256+Math.round(zt(Re.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ge){Vt.workingToColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(rr);let n=fs(Jn.h,rr.h,e),s=fs(Jn.s,rr.s,e),r=fs(Jn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Wt;Wt.NAMES=ah;var Ms=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},un=new D,Nn=new D,ma=new D,Un=new D,Li=new D,Di=new D,ac=new D,ga=new D,_a=new D,xa=new D,va=new ce,ya=new ce,Sa=new ce,Qn=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Nn.subVectors(n,e),ma.subVectors(t,e);let o=un.dot(un),a=un.dot(Nn),l=un.dot(ma),c=Nn.dot(Nn),h=Nn.dot(ma),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return va.setScalar(0),ya.setScalar(0),Sa.setScalar(0),va.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),Sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(va,r.x),o.addScaledVector(ya,r.y),o.addScaledVector(Sa,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Nn.subVectors(t,e),un.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),un.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Li.subVectors(s,n),Di.subVectors(r,n),ga.subVectors(t,n);let l=Li.dot(ga),c=Di.dot(ga);if(l<=0&&c<=0)return e.copy(n);_a.subVectors(t,s);let h=Li.dot(_a),f=Di.dot(_a);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Li,o);xa.subVectors(t,r);let u=Li.dot(xa),g=Di.dot(xa);if(g>=0&&u<=g)return e.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Di,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return ac.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(ac,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Li,o).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),ar.subVectors(this.max,ls),Ni.subVectors(t.a,ls),Ui.subVectors(t.b,ls),Fi.subVectors(t.c,ls),Zn.subVectors(Ui,Ni),Kn.subVectors(Fi,Ui),ui.subVectors(Ni,Fi);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!Ma(e,Ni,Ui,Fi,ar)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Ni,Ui,Fi,ar))?!1:(lr.crossVectors(Zn,Kn),e=[lr.x,lr.y,lr.z],Ma(e,Ni,Ui,Fi,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fn=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,or=new ti,Ni=new D,Ui=new D,Fi=new D,Zn=new D,Kn=new D,ui=new D,ls=new D,ar=new D,lr=new D,di=new D;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ue=new D,cr=new Et,$u=0,tn=class extends bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):oh(t,this.array)}};var bs=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ju=new ti,cs=new D,ba=new D,$i=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ju.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);let e=cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(ba)),this.expandByPoint(cs.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zu=0,je=new oe,wa=new en,Oi=new D,He=new ti,hs=new ti,ye=new D,ze=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?ws:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(He.min,hs.min),He.expandByPoint(ye),ye.addVectors(He.max,hs.max),He.expandByPoint(ye)):(He.expandByPoint(hs.min),He.expandByPoint(hs.max))}He.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ye.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(t,c),ye.add(Oi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new D,l[U]=new D;let h=new D,f=new D,d=new D,u=new Et,g=new Et,v=new Et,m=new D,p=new D;function M(U,P,F){c[U]=c[P]=c[F]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,F),u.fromBufferAttribute(r,U),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,F),f.sub(h),d.sub(h),g.sub(u),v.sub(u);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(k),p.copy(d).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(k),a[U].add(m),a[P].add(m),a[F].add(m),l[U].add(p),l[P].add(p),l[F].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,P=E.length;U<P;++U){let F=E[U],k=F.start,q=F.count;for(let I=k,C=k+q;I<C;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new D,T=new D,A=new D,_=new D;function b(U){A.fromBufferAttribute(s,U),_.copy(A);let P=a[U];S.copy(P),S.sub(A.multiplyScalar(A.dot(P))).normalize(),T.crossVectors(_,P);let k=T.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,k)}for(let U=0,P=n.count;U<P;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new tn(d,h,f)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ta=new D,Ku=new D,ju=new Dt,fn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ta.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ta),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ju.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qu=0,mi=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Ki,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Va,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var On=new D,Ea=new D,hr=new D,ur=new D,Ts=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ea.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),ur.copy(this.origin).sub(Ea);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hr),a=ur.dot(this.direction),l=-ur.dot(hr),c=ur.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ea).addScaledVector(hr,d),u}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,p=n.x-o.x,M=n.y-o.y,E=n.z-o.z,S=Math.abs(l),T=Math.abs(c),A=Math.abs(h),_,b,U,P,F,k,q,I,C,z,O,Z;if(S>=T&&S>=A?(U=l,k=f,C=g,Z=p,l>=0?(_=c,b=h,P=d,F=u,q=v,I=m,z=M,O=E):(_=h,b=c,P=u,F=d,q=m,I=v,z=E,O=M)):T>=A?(U=c,k=d,C=v,Z=M,c>=0?(_=h,b=l,P=u,F=f,q=m,I=g,z=E,O=p):(_=l,b=h,P=f,F=u,q=g,I=m,z=p,O=E)):(U=h,k=u,C=m,Z=E,h>=0?(_=l,b=c,P=f,F=d,q=g,I=v,z=p,O=M):(_=c,b=l,P=d,F=f,q=v,I=g,z=M,O=p)),U===0)return null;let B=_/U,W=b/U,tt=1/U,_t=P-B*k,Ct=F-W*k,$=q-B*C,dt=I-W*C,xt=z-B*Z,vt=O-W*Z,it=xt*dt-vt*$,wt=_t*vt-Ct*xt,te=$*Ct-dt*_t;if(s){if(it<0||wt<0||te<0)return null}else if((it<0||wt<0||te<0)&&(it>0||wt>0||te>0))return null;let At=it+wt+te;if(At===0)return null;let Yt=tt*(it*k+wt*C+te*Z);return(At>0?Yt<0:Yt>0)?null:this.at(Yt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Br=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lc=new oe,fi=new Ts,dr=new $i,cc=new D,fr=new D,pr=new D,mr=new D,Aa=new D,gr=new D,hc=new D,_r=new D,nn=class extends en{constructor(t=new ze,e=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Aa.fromBufferAttribute(f,t),o?gr.addScaledVector(Aa,h):gr.addScaledVector(Aa.sub(e),h))}e.add(gr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(dr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(dr,cc)===null||fi.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(lc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),E=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let S=M,T=E;S<T;S+=3){let A=a.getX(S),_=a.getX(S+1),b=a.getX(S+2);s=xr(this,p,t,n,c,h,f,A,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let M=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=xr(this,o,t,n,c,h,f,M,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),E=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=M,T=E;S<T;S+=3){let A=S,_=S+1,b=S+2;s=xr(this,p,t,n,c,h,f,A,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let M=m,E=m+1,S=m+2;s=xr(this,o,t,n,c,h,f,M,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function td(i,t,e,n,s,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===si,a),l===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function xr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fr),i.getVertexPosition(l,pr),i.getVertexPosition(c,mr);let h=td(i,t,e,n,fr,pr,mr,hc);if(h){let f=new D;Qn.getBarycoord(hc,fr,pr,mr,f),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,l,c,f,new Et)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,l,c,f,new Et)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Qn.getNormal(fr,pr,mr,d.normal),h.face=d,h.barycoord=f}return h}var zr=class extends Ue{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Me,h=Me,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=new $i,ed=new Et(.5,.5),vr=new D,gi=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qe,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],E=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,p-g,T-M).normalize(),s[1].setComponents(c+o,u+h,p+g,T+M).normalize(),s[2].setComponents(c+a,u+f,p+v,T+E).normalize(),s[3].setComponents(c-a,u-f,p-v,T-E).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,u-d,p-m,T-S).normalize();else if(s[4].setComponents(c-l,u-d,p-m,T-S).normalize(),e===Qe)s[5].setComponents(c+l,u+d,p+m,T+S).normalize();else if(e===vs)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);let e=ed.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new oe,kr=class i{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gi),n[s].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Es=class extends Ue{constructor(t=[],e=Mi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends Ue{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Ue{constructor(t,e,n=pn,s,r,o,a=Me,l=Me,c,h=zn,f=1){if(h!==zn&&h!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},As=class extends kn{constructor(t,e=pn,n=Mi,s,r,o=Me,a=Me,l,c=zn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rs=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function g(v,m,p,M,E,S,T,A,_,b,U){let P=S/_,F=T/b,k=S/2,q=T/2,I=A/2,C=_+1,z=b+1,O=0,Z=0,B=new D;for(let W=0;W<z;W++){let tt=W*F-q;for(let _t=0;_t<C;_t++){let Ct=_t*P-k;B[v]=Ct*M,B[m]=tt*E,B[p]=I,c.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[p]=A>0?1:-1,h.push(B.x,B.y,B.z),f.push(_t/_),f.push(1-W/b),O+=1}}for(let W=0;W<b;W++)for(let tt=0;tt<_;tt++){let _t=d+tt+C*W,Ct=d+tt+C*(W+1),$=d+(tt+1)+C*(W+1),dt=d+(tt+1)+C*W;l.push(_t,Ct,dt),l.push(Ct,$,dt),Z+=6}a.addGroup(u,Z,U),u+=Z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cs=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,v=[],m=n/2,p=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function M(){let S=new D,T=new D,A=0,_=(e-t)/n;for(let b=0;b<=r;b++){let U=[],P=b/r,F=P*(e-t)+t;for(let k=0;k<=s;k++){let q=k/s,I=q*l+a,C=Math.sin(I),z=Math.cos(I);T.x=F*C,T.y=-P*n+m,T.z=F*z,f.push(T.x,T.y,T.z),S.set(C,_,z).normalize(),d.push(S.x,S.y,S.z),u.push(q,1-P),U.push(g++)}v.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let P=v[U][b],F=v[U+1][b],k=v[U+1][b+1],q=v[U][b+1];(t>0||U!==0)&&(h.push(P,F,q),A+=3),(e>0||U!==r-1)&&(h.push(F,k,q),A+=3)}c.addGroup(p,A,0),p+=A}function E(S){let T=g,A=new Et,_=new D,b=0,U=S===!0?t:e,P=S===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*P,0),d.push(0,P,0),u.push(.5,.5),g++;let F=g;for(let k=0;k<=s;k++){let I=k/s*l+a,C=Math.cos(I),z=Math.sin(I);_.x=U*z,_.y=m*P,_.z=U*C,f.push(_.x,_.y,_.z),d.push(0,P,0),A.x=C*.5+.5,A.y=z*.5*P+.5,u.push(A.x,A.y),g++}for(let k=0;k<s;k++){let q=T+k,I=F+k;S===!0?h.push(I,I+1,q):h.push(I+1,I,q),b+=3}c.addGroup(p,b,S===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new oe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(zt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(zt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hr=class extends Is{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ml(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var dc=new D,fc=new D,Ra=new ml,Ca=new ml,Ia=new ml,Hn=class extends sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fc.subVectors(s[0],s[1]).add(s[0]),c=fc);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ra.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,v,m),Ca.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,v,m),Ia.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ca.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ia.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ra.calc(l),Ca.calc(l),Ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function nd(i,t){let e=1-i;return e*e*t}function id(i,t){return 2*(1-i)*i*t}function sd(i,t){return i*i*t}function ps(i,t,e,n){return nd(i,t)+id(i,e)+sd(i,n)}function rd(i,t){let e=1-i;return e*e*e*t}function od(i,t){let e=1-i;return 3*e*e*i*t}function ad(i,t){return 3*(1-i)*i*i*t}function ld(i,t){return i*i*i*t}function ms(i,t,e,n,s){return rd(i,t)+od(i,e)+ad(i,n)+ld(i,s)}var Gr=class extends sn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vr=class extends sn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y),ms(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends sn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends sn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends sn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends sn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y),ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(pc(a,l.x,c.x,h.x,f.x),pc(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:Hr,CatmullRomCurve3:Hn,CubicBezierCurve:Gr,CubicBezierCurve3:Vr,EllipseCurve:Is,LineCurve:Wr,LineCurve3:Xr,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Ps,SplineCurve:Yr});var Gn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let E=0;E<c;E++){let S=E*f-r;g.push(S,-M,0),v.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let E=M+c*p,S=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;u.push(E,S,A),u.push(S,T,A)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ls=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,d=new D,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let M=[],E=p/n,S=o+E*a,T=t*Math.cos(S),A=Math.sqrt(t*t-T*T),_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let U=b/e,P=s+U*r;f.x=-A*Math.cos(P),f.y=T,f.z=A*Math.sin(P),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(U+_,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let E=h[p][M+1],S=h[p][M],T=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&u.push(E,S,A),(p!==n-1||l<Math.PI)&&u.push(S,T,A)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xi=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new D,u=new D,g=new D;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let p=0;p<=s;p++){let M=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,S=(s+1)*v+m;l.push(p,M,S),l.push(M,E,S)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vi=class i extends ze{constructor(t=new Ps(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new Et,h=new D,f=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function v(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),M(),p()}function m(E){h=t.getPointAt(E/e,h);let S=o.normals[E],T=o.binormals[E];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,b=Math.sin(_),U=-Math.cos(_);l.x=U*S.x+b*T.x,l.y=U*S.y+b*T.y,l.z=U*S.z+b*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=e;E++)for(let S=1;S<=s;S++){let T=(s+1)*(E-1)+(S-1),A=(s+1)*E+(S-1),_=(s+1)*E+S,b=(s+1)*(E-1)+S;g.push(T,A,b),g.push(A,_,b)}}function M(){for(let E=0;E<=e;E++)for(let S=0;S<=s;S++)c.x=E/e,c.y=S/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ti(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(mc(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=Ti(i[e]);for(let s in n)t[s]=n[s]}return t}function mc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var lh={clone:Ti,merge:Ce},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$r=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jr=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zr=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kr=class extends ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:La,endingEnd:La}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Da:r=t,a=2*e-n;break;case Na:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Da:o=t,l=2*n-e;break;case Na:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-u)*m+(1.5+u)*v+.5*g,S=u*m-u*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+M*o[c+T]+E*o[l+T]+S*o[f+T];return r}},jr=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Qr=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},to=class extends ei{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let d=a*2,u=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=u*d+g*2,M=f[p],E=f[p+1],S=t*d+g*2,T=h[S],A=h[S+1],_=pd(n,e,M,T,s);r[g]=ch(_,v,E,A,m)}return r}};function ch(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ch(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=fd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var We=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bi(e,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bi(t.times,Array),values:Bi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yr(t.settings)&&(n.settings={inTangents:Bi(t.settings.inTangents,Array),outTangents:Bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new to(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gs:e=this.InterpolantFactoryMethodDiscrete;break;case Nr:e=this.InterpolantFactoryMethodLinear;break;case br:e=this.InterpolantFactoryMethodSmooth;break;case Pa:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return br;case this.InterpolantFactoryMethodBezier:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yr(this.settings)&&(gc(this.settings.inTangents,t),gc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yr(this.settings)&&(_c(this.settings.inTangents,t),_c(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Lt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Mu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===br,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _c(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}We.prototype.ValueTypeName="";We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=Nr;var ni=class extends We{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=gs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="color";var no=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="number";var io=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ds=class extends We{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends We{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=gs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hh=new ro,oo=class{constructor(t){this.manager=t!==void 0?t:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=new D,Mr=new wn,Sn=new D,Ns=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sr,Mr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,Mr,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sr,Mr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,Mr,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jn=new D,xc=new Et,vc=new Et,De=class extends Ns{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,xc,vc),e.subVectors(vc,xc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ao=class extends Ns{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zi=-90,ki=1,Ji=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(zi,ki,t,e);s.layers=this.layers,this.add(s);let r=new De(zi,ki,t,e);r.layers=this.layers,this.add(r);let o=new De(zi,ki,t,e);o.layers=this.layers,this.add(o);let a=new De(zi,ki,t,e);a.layers=this.layers,this.add(a);let l=new De(zi,ki,t,e);l.layers=this.layers,this.add(l);let c=new De(zi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _l="\\[\\]\\.:\\/",md=new RegExp("["+_l+"]","g"),xl="[^"+_l+"]",gd="[^"+_l.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",xl),xd=/(WCOD+)?/.source.replace("WCOD",gd),vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),Sd=new RegExp("^"+_d+xd+vd+yd+"$"),Md=["material","materials","bones","map"],Ua=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(md,"")}static parseTrackName(t){let e=Sd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Md.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Ua;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var yc=new oe,Us=class{constructor(t,e,n=0,s=1/0){this.ray=new Ts(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yc),this}intersectObject(t,e=!0,n=[]){return Fa(t,this,n,e),n.sort(Sc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fa(t[s],this,n,e);return n.sort(Sc),n}};function Sc(i,t){return i.distance-t.distance}function Fa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fa(r[o],t,e,!0)}}var Oa=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function vl(i,t,e,n){let s=bd(n);switch(e){case il:return i*t;case rl:return i*t/s.components*s.byteLength;case go:return i*t/s.components*s.byteLength;case ri:return i*t*2/s.components*s.byteLength;case _o:return i*t*2/s.components*s.byteLength;case sl:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case Bs:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ks:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case vo:case So:return Math.max(i,8)*Math.max(t,8)/2;case bo:case wo:case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Gs:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vs:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(i){switch(i){case Xe:case Qa:return{byteLength:1,components:1};case Qi:case tl:case gn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case pn:case fo:case mn:return{byteLength:4,components:1};case el:case nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xf=`#ifdef USE_ENVMAP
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,wf=`uniform sampler2D dfgLUT;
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
}`,Tf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ap=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform float backgroundBlurriness;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Zp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,tm=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Ed,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:Id,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Nd,batching_vertex:Ud,begin_vertex:Fd,beginnormal_vertex:Od,bsdfs:Bd,iridescence_fragment:zd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Yd,color_vertex:$d,common:Jd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:of,envmap_pars_vertex:af,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:_f,lights_toon_fragment:vf,lights_toon_pars_fragment:yf,lights_phong_fragment:Sf,lights_phong_pars_fragment:Mf,lights_physical_fragment:bf,lights_physical_pars_fragment:wf,lights_fragment_begin:Tf,lights_fragment_maps:Ef,lights_fragment_end:Af,lightprobes_pars_fragment:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:Nf,map_particle_fragment:Uf,map_particle_pars_fragment:Ff,metalnessmap_fragment:Of,metalnessmap_pars_fragment:Bf,morphinstance_vertex:zf,morphcolor_vertex:kf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Vf,normal_fragment_begin:Wf,normal_fragment_maps:Xf,normal_pars_fragment:qf,normal_pars_vertex:Yf,normal_vertex:$f,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Qf,opaque_fragment:tp,packing:ep,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:rp,roughnessmap_fragment:op,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:cp,shadowmap_vertex:hp,shadowmask_pars_fragment:up,skinbase_vertex:dp,skinning_pars_vertex:fp,skinning_vertex:pp,skinnormal_vertex:mp,specularmap_fragment:gp,specularmap_pars_fragment:_p,tonemapping_fragment:xp,tonemapping_pars_fragment:vp,transmission_fragment:yp,transmission_pars_fragment:Sp,uv_pars_fragment:Mp,uv_pars_vertex:bp,uv_vertex:wp,worldpos_vertex:Tp,background_vert:Ep,background_frag:Ap,backgroundCube_vert:Rp,backgroundCube_frag:Cp,cube_vert:Ip,cube_frag:Pp,depth_vert:Lp,depth_frag:Dp,distance_vert:Np,distance_frag:Up,equirect_vert:Fp,equirect_frag:Op,linedashed_vert:Bp,linedashed_frag:zp,meshbasic_vert:kp,meshbasic_frag:Hp,meshlambert_vert:Gp,meshlambert_frag:Vp,meshmatcap_vert:Wp,meshmatcap_frag:Xp,meshnormal_vert:qp,meshnormal_frag:Yp,meshphong_vert:$p,meshphong_frag:Jp,meshphysical_vert:Zp,meshphysical_frag:Kp,meshtoon_vert:jp,meshtoon_frag:Qp,points_vert:tm,points_frag:em,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:rm},mt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},In={basic:{uniforms:Ce([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ce([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ce([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ce([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ce([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ce([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ce([mt.points,mt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ce([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ce([mt.common,mt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ce([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ce([mt.sprite,mt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Ce([mt.common,mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Ce([mt.lights,mt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};In.physical={uniforms:Ce([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Jo={r:0,b:0,g:0},om=new oe,Dh=new Dt;Dh.set(-1,0,0,0,1,0,0,0,1);function am(i,t,e,n,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let S=M.backgroundBlurriness>0;E=t.get(E,S)}return E}function g(M){let E=!1,S=u(M);S===null?m(o,a):S&&S.isColor&&(m(S,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,E){let S=u(E);S&&S.isCubeTexture?(c===void 0&&(c=new nn(new En(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ti(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dh),c.material.toneMapped=Vt.getTransfer(S.colorSpace)!==Kt,(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new nn(new Gn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ti(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(S.colorSpace)!==Kt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,E){M.getRGB(Jo,gl(i)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:v,dispose:p}}function lm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,k,q,I,C){let z=!1,O=f(F,I,q,k);r!==O&&(r=O,c(r.object)),z=u(F,I,q,C),z&&g(F,I,q,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(F,k,q,I),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,k,q,I){let C=I.wireframe===!0,z=n[k.id];z===void 0&&(z={},n[k.id]=z);let O=F.isInstancedMesh===!0?F.id:0,Z=z[O];Z===void 0&&(Z={},z[O]=Z);let B=Z[q.id];B===void 0&&(B={},Z[q.id]=B);let W=B[C];return W===void 0&&(W=d(l()),B[C]=W),W}function d(F){let k=[],q=[],I=[];for(let C=0;C<e;C++)k[C]=0,q[C]=0,I[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:I,object:F,attributes:{},index:null}}function u(F,k,q,I){let C=r.attributes,z=k.attributes,O=0,Z=q.getAttributes();for(let B in Z)if(Z[B].location>=0){let tt=C[B],_t=z[B];if(_t===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(_t=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(_t=F.instanceColor)),tt===void 0||tt.attribute!==_t||_t&&tt.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(F,k,q,I){let C={},z=k.attributes,O=0,Z=q.getAttributes();for(let B in Z)if(Z[B].location>=0){let tt=z[B];tt===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor));let _t={};_t.attribute=tt,tt&&tt.data&&(_t.data=tt.data),C[B]=_t,O++}r.attributes=C,r.attributesNum=O,r.index=I}function v(){let F=r.newAttributes;for(let k=0,q=F.length;k<q;k++)F[k]=0}function m(F){p(F,0)}function p(F,k){let q=r.newAttributes,I=r.enabledAttributes,C=r.attributeDivisors;q[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),C[F]!==k&&(i.vertexAttribDivisor(F,k),C[F]=k)}function M(){let F=r.newAttributes,k=r.enabledAttributes;for(let q=0,I=k.length;q<I;q++)k[q]!==F[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function E(F,k,q,I,C,z,O){O===!0?i.vertexAttribIPointer(F,k,q,C,z):i.vertexAttribPointer(F,k,q,I,C,z)}function S(F,k,q,I){v();let C=I.attributes,z=q.getAttributes(),O=k.defaultAttributeValues;for(let Z in z){let B=z[Z];if(B.location>=0){let W=C[Z];if(W===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(W=F.instanceColor)),W!==void 0){let tt=W.normalized,_t=W.itemSize,Ct=t.get(W);if(Ct===void 0)continue;let $=Ct.buffer,dt=Ct.type,xt=Ct.bytesPerElement,vt=dt===i.INT||dt===i.UNSIGNED_INT||W.gpuType===fo;if(W.isInterleavedBufferAttribute){let it=W.data,wt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,te=W.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let At=0;At<B.locationSize;At++)p(B.location+At,it.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let At=0;At<B.locationSize;At++)m(B.location+At);i.bindBuffer(i.ARRAY_BUFFER,$);for(let At=0;At<B.locationSize;At++)E(B.location+At,_t/B.locationSize,dt,tt,wt*xt,(te+_t/B.locationSize*At)*xt,vt)}else{if(W.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)p(B.location+it,W.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let it=0;it<B.locationSize;it++)m(B.location+it);i.bindBuffer(i.ARRAY_BUFFER,$);for(let it=0;it<B.locationSize;it++)E(B.location+it,_t/B.locationSize,dt,tt,_t*xt,_t/B.locationSize*it*xt,vt)}}else if(O!==void 0){let tt=O[Z];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}M()}function T(){U();for(let F in n){let k=n[F];for(let q in k){let I=k[q];for(let C in I){let z=I[C];for(let O in z)h(z[O].object),delete z[O];delete I[C]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let q in k){let I=k[q];for(let C in I){let z=I[C];for(let O in z)h(z[O].object),delete z[O];delete I[C]}}delete n[F.id]}function _(F){for(let k in n){let q=n[k];for(let I in q){let C=q[I];if(C[F.id]===void 0)continue;let z=C[F.id];for(let O in z)h(z[O].object),delete z[O];delete C[F.id]}}}function b(F){for(let k in n){let q=n[k],I=F.isInstancedMesh===!0?F.id:0,C=q[I];if(C!==void 0){for(let z in C){let O=C[z];for(let Z in O)h(O[Z].object),delete O[Z];delete C[z]}delete q[I],Object.keys(q).length===0&&delete n[k]}}}function U(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function cm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==_n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Xe&&_!==mn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:A}}function um(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,E=M*4,S=p.clippingState||null;l.value=S,S=h(g,d,E,u);for(let T=0;T!==E;++T)S[T]=e[T];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=u+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=u;E!==v;++E,S+=4)o.copy(f[E]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var qs=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Es(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:yi});r.uniforms.tEquirect.value=e;let o=new nn(s,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Ne),new Ji(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},uh=256,dm=3,fm=20,Nh=256,Uh=16,pm=3,mm=new D,gm=new Wt,Ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ji(1,10,null),this._boxMesh=new nn(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mm}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(gm));let m=new Ji(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uh,fl(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===ji?this._setSize(t.image.length===0?uh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dh(t,!1,!1),n=Math.log2(t)-dm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Mi||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=xm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-pm)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Nh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function dh(i,t,e){return new qs(i,{minFilter:Vn,generateMipmaps:t,type:gn,colorSpace:_s,depthBuffer:e})}function Ys(i,t,e){return new rn({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:Fe,blending:yi,depthTest:!1,depthWrite:!1})}function _m(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nh}u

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
	`)}function xm(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uh}},`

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
	`)}function vm(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function fh(){return Ys("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ph(){return Ys("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ym(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===co||u===ho)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new qs(g.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===co||u===ho,v=u===Mi||u===ji;if(g||v){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ko(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Ko(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===co?d.mapping=Mi:u===ho&&(d.mapping=ji),d}function l(d){let u=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Sm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&us("WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=v!==null?v.array.length:m.array.length/3-1,E=m.count>=65535?ws:bs,S=new E(Math.ceil(M/3)*6,1),T=S.array;if(v!==null){let _=v.array;p=v.version;for(let b=0,U=0;b<M;b+=3){let P=_[b+0],F=_[b+1],k=_[b+2];T[U++]=P,T[U++]=F,T[U++]=F,T[U++]=k,T[U++]=k,T[U++]=P}}else{p=m.version;for(let _=0,b=0;_<M;_+=3){let U=_+0,P=_+1,F=_+2;T[b++]=U,T[b++]=P,T[b++]=P,T[b++]=F,T[b++]=F,T[b++]=U}}S.version=p;let A=r.get(g);A&&t.remove(A),r.set(g,S)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function bm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let v=0;for(let m=0;m<u;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let U=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;u===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let S=a.attributes.position.count*E,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*T*4*f),_=new Ss(A,S,T,f);_.type=mn,_.needsUpdate=!0;let b=E*4;for(let P=0;P<f;P++){let F=m[P],k=p[P],q=M[P],I=S*T*4*P;for(let C=0;C<F.count;C++){let z=C*b;u===!0&&(s.fromBufferAttribute(F,C),A[I+z+0]=s.x,A[I+z+1]=s.y,A[I+z+2]=s.z,A[I+z+3]=0),g===!0&&(s.fromBufferAttribute(k,C),A[I+z+4]=s.x,A[I+z+5]=s.y,A[I+z+6]=s.z,A[I+z+7]=0),v===!0&&(s.fromBufferAttribute(q,C),A[I+z+8]=s.x,A[I+z+9]=s.y,A[I+z+10]=s.z,A[I+z+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Et(S,T)},n.set(a,d),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Em(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Am={[Xa]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[Ka]:"NEUTRAL_TONE_MAPPING",[Ja]:"CUSTOM_TONE_MAPPING"};function Rm(i,t,e,n,s,r){let o=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nn(h,f),u=new ao(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,M=null,E=[],S=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),l!==null&&l.setSize(T,A);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(T,A)}},this.setEffects=function(T){E=T,S=E.length>0&&E[0].isRenderPass===!0;let A=o.width,_=o.height;E.length>0&&a===null&&(a=new Ve(A,_,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(A,_,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(U=>U.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new kn(A,_),r===!0&&(c.format=Wn,c.type=bi)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let U=0;U<E.length;U++){let P=E[U];P.setSize&&P.setSize(A,_),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===Rn&&E.length===0)return!1;if(M=A,A!==null){let _=A.width,b=A.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return S===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=Rn,!0},this.hasRenderPass=function(){return S},this.end=function(T,A){T.toneMapping=p,m=!0;let _=o,b=a;for(let U=0;U<E.length;U++){let P=E[U];P.enabled!==!1&&(P.render(T,b,_,A),P.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,f.defines={},Vt.getTransfer(g)===Kt&&(f.defines.SRGB_TRANSFER="");let U=Am[v];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(M),T.render(d,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Fh=new Ue,Oh=new kn(1,1),Bh=new As(1),zh=new Ss,kh=new Or,Hh=new Es,mh=[],gh=[],_h=new Float32Array(16),xh=new Float32Array(9),vh=new Float32Array(4);function ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qo(i,t){let e=gh[t];e===void 0&&(e=new Int32Array(t),gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),me(e,n)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),me(e,n)}}function Um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),me(e,n)}}function Fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function ta(i){return i.version===0&&(i.compareFunction=cl,i.needsUpdate=!0),i}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ta(Oh):r=Fh,e.setTexture2D(t||r,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kh,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ta(Bh):r=Hh,e.setTextureCube(t||r,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zh,s)}function $m(i){switch(i){case 5126:return Cm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Hm;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Jm(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){let e=ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Km(i,t){let e=ns(t,this.size,3);i.uniform3fv(this.addr,e)}function jm(i,t){let e=ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Qm(i,t){let e=ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t0(i,t){let e=ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e0(i,t){let e=ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n0(i,t){i.uniform1iv(this.addr,t)}function i0(i,t){i.uniform2iv(this.addr,t)}function s0(i,t){i.uniform3iv(this.addr,t)}function r0(i,t){i.uniform4iv(this.addr,t)}function o0(i,t){i.uniform1uiv(this.addr,t)}function a0(i,t){i.uniform2uiv(this.addr,t)}function l0(i,t){i.uniform3uiv(this.addr,t)}function c0(i,t){i.uniform4uiv(this.addr,t)}function h0(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ta(Oh):o=Fh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function u0(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kh,r[o])}function d0(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ta(Bh):o=Hh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function f0(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zh,r[o])}function p0(i){switch(i){case 5126:return Jm;case 35664:return Zm;case 35665:return Km;case 35666:return jm;case 35674:return Qm;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return a0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p0(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function yh(i,t){i.seq.push(t),i.map[t.id]=t}function m0(i,t,e){let n=i.name,s=n.length;for(yl.lastIndex=0;;){let r=yl.exec(n),o=yl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yh(e,c===void 0?new Ml(a,i,t):new bl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new wl(a),yh(e,f)),e=f}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);m0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g0=37297,_0=0;function x0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mh=new Dt;function v0(i){Vt._getMatrix(Mh,Vt.workingColorSpace,i);let t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case xs:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x0(i.getShaderSource(t),a)}else return r}function y0(i,t){let e=v0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S0={[Xa]:"Linear",[qa]:"Reinhard",[Ya]:"Cineon",[$a]:"ACESFilmic",[Za]:"AgX",[Ka]:"Neutral",[Ja]:"Custom"};function M0(i,t){let e=S0[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new D;function b0(){Vt.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function T0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xs(i){return i!==""}function wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(A0,R0)}function R0(i,t){let e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tl(e)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(C0,I0)}function I0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var P0={[Fs]:"SHADOWMAP_TYPE_PCF",[Zi]:"SHADOWMAP_TYPE_VSM"};function L0(i){return P0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D0={[ji]:"ENVMAP_MODE_REFRACTION"};function N0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U0={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Vc]:"ENVMAP_BLENDING_MIX",[Wc]:"ENVMAP_BLENDING_ADD"};function F0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U0[i.combine]||"ENVMAP_BLENDING_NONE"}function O0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N0(e),f=F0(e),d=w0(e),u=T0(r),g=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xs).join(`
`),m.length>0&&(m+=`
`)):(v=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),m=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?M0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,y0("linearToOutputTexel",e.outputColorSpace),b0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=Tl(o),o=wh(o,e),o=Th(o,e),a=Tl(a),a=wh(a,e),a=Th(a,e),o=Eh(o),a=Eh(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+v+o,E=p+m+a,S=Sh(s,s.VERTEX_SHADER,M),T=Sh(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(S)||"",q=s.getShaderInfoLog(T)||"",I=F.trim(),C=k.trim(),z=q.trim(),O=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,T);else{let B=bh(s,S,"vertex"),W=bh(s,T,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+B+`
`+W)}else I!==""?Pt("WebGLProgram: Program Info Log:",I):(C===""||z==="")&&(Z=!1);Z&&(P.diagnostics={runnable:O,programLog:I,vertexShader:{log:C,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(S),s.deleteShader(T),_=new es(s,g),b=E0(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,g0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var B0=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=B0++,this.code=t,this.usedTimes=0}};function z0(i){return i===ri||i===Gs||i===Vs}function k0(i,t,e,n,s,r){let o=new qi,a=new El,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,U,P,F,k){let q=P.fog,I=F.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||C,z),Z=d[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Pt("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=W!==void 0?W.length:0,_t=0;I.morphAttributes.position!==void 0&&(_t=1),I.morphAttributes.normal!==void 0&&(_t=2),I.morphAttributes.color!==void 0&&(_t=3);let Ct,$,dt,xt;if(Z){let pt=In[Z];Ct=pt.vertexShader,$=pt.fragmentShader}else{Ct=_.vertexShader,$=_.fragmentShader;let pt=a.getVertexShaderStage(_),jt=a.getFragmentShaderStage(_);a.update(_,pt,jt),dt=pt.id,xt=jt.id}let vt=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),wt=F.isInstancedMesh===!0,te=F.isBatchedMesh===!0,At=!!_.map,Yt=!!_.matcap,Zt=!!O,kt=Zt&&O.isPMREMTexture===!0,be=!!_.aoMap,de=!!_.lightMap,Be=!!_.bumpMap&&_.wireframe===!1,ae=!!_.normalMap,yn=!!_.displacementMap,_e=!!_.emissiveMap,$e=!!_.metalnessMap,Je=!!_.roughnessMap,Ze=_.anisotropy>0,N=_.clearcoat>0,Ke=_.diffuseRoughness>0,se=_.dispersion>0,re=_.retroreflectivity>0,ft=_.iridescence>0,fe=_.sheen>0,It=_.transmission>0,Nt=Ze&&!!_.anisotropyMap,w=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,G=N&&!!_.clearcoatRoughnessMap,et=Ke&&!!_.diffuseRoughnessMap,Q=ft&&!!_.iridescenceMap,rt=ft&&!!_.iridescenceThicknessMap,ht=fe&&!!_.sheenColorMap,J=fe&&!!_.sheenRoughnessMap,K=!!_.specularMap,at=!!_.specularColorMap,R=!!_.specularIntensityMap,j=It&&!!_.transmissionMap,Y=It&&!!_.thicknessMap,lt=!!_.gradientMap,st=!!_.alphaMap,ot=_.alphaTest>0,Tt=!!_.alphaHash,Ot=!!_.extensions,nt=Rn;_.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Rt=kt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ft={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Ct,fragmentShader:$,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:te,batchingColor:te&&F._colorsTexture!==null,instancing:wt,instancingColor:wt&&F.instanceColor!==null,instancingMorph:wt&&F.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:At,matcap:Yt,envMap:Zt,envMapMode:Zt&&O.mapping,envMapPMREM:kt,envMapMaxLod:kt?Rt.length-1:null,envMapSize:kt?Rt[0].width:null,aoMap:be,lightMap:de,bumpMap:Be,normalMap:ae,displacementMap:yn,emissiveMap:_e,normalMapObjectSpace:ae&&_.normalMapType===Yc,normalMapTangentSpace:ae&&_.normalMapType===ol,packedNormalMap:ae&&_.normalMapType===ol&&z0(_.normalMap.format),metalnessMap:$e,roughnessMap:Je,anisotropy:Ze,anisotropyMap:Nt,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:Ke,diffuseRoughnessMap:et,dispersion:se,retroreflection:re,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:fe,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:K,specularColorMap:at,specularIntensityMap:R,transmission:It,transmissionMap:j,thicknessMap:Y,gradientMap:lt,opaque:_.transparent===!1&&_.blending===Ki&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:Tt,combine:_.combine,mapUv:At&&u(_.map.channel),aoMapUv:be&&u(_.aoMap.channel),lightMapUv:de&&u(_.lightMap.channel),bumpMapUv:Be&&u(_.bumpMap.channel),normalMapUv:ae&&u(_.normalMap.channel),displacementMapUv:yn&&u(_.displacementMap.channel),emissiveMapUv:_e&&u(_.emissiveMap.channel),metalnessMapUv:$e&&u(_.metalnessMap.channel),roughnessMapUv:Je&&u(_.roughnessMap.channel),anisotropyMapUv:Nt&&u(_.anisotropyMap.channel),clearcoatMapUv:w&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(_.sheenRoughnessMap.channel),specularMapUv:K&&u(_.specularMap.channel),specularColorMapUv:at&&u(_.specularColorMap.channel),specularIntensityMapUv:R&&u(_.specularIntensityMap.channel),transmissionMapUv:j&&u(_.transmissionMap.channel),thicknessMapUv:Y&&u(_.thicknessMap.channel),alphaMapUv:st&&u(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ae||Ze),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(At||st),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:At&&_.map.isVideoTexture===!0&&Vt.getTransfer(_.map.colorSpace)===Kt,decodeVideoTextureEmissive:_e&&_.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(_.emissiveMap.colorSpace)===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Fe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ot&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&_.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=d[_.type],U;if(b){let P=In[b];U=lh.clone(P.uniforms)}else U=_.uniforms;return U}function E(_,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new O0(i,b,_,s),c.push(U),h.set(b,U)),U}function S(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:A}}function H0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ch(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,g,v,m,p){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=g,M.materialVariant=o(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=m,M.group=p),t++,M}function l(d,u,g,v,m,p,M){M.reversedDepth===!0&&(m=-m);let E=a(d,u,g,v,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(d,u,g,v,m,p){let M=a(d,u,g,v,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||G0),n.length>1&&n.sort(u||Rh),s.length>1&&s.sort(u||Rh)}function f(){for(let d=t,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function V0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ch,i.set(n,[o])):s>=r.length?(o=new Ch,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function W0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function X0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q0=0;function Y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $0(i){let t=new W0,e=X0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new oe,o=new oe;function a(c){let h=0,f=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,M=0,E=0,S=0,T=0,A=0,_=0,b=0,U=0,P=0;c.sort(Y0);for(let k=0,q=c.length;k<q;k++){let I=c[k],C=I.color,z=I.intensity,O=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ri?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=C.r*z,f+=C.g*z,d+=C.b*z;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],z);P++}else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=Z;let _t=W.getViewportCount();for(let Ct=0;Ct<_t;Ct++)n.sunShadowMatrix[v+Ct]=W.getMatrix(Ct),n.sunShadowCascade[v+Ct]=W._cascadeData[Ct];v+=_t,g++}n.sun[u]=B,u++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=B,m++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(C).multiplyScalar(z),B.distance=O,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[M]=B;let W=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[M]=W.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=Z,_++}M++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(C).multiplyScalar(z),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=B,E++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=I.shadow.matrix,A++}n.point[p]=B,p++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(z),B.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[S]=B,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let F=n.hash;(F.sunLength!==u||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==M||F.rectAreaLength!==E||F.hemiLength!==S||F.numSunShadows!==g||F.numDirectionalShadows!==T||F.numPointShadows!==A||F.numSpotShadows!==_||F.numSpotMaps!==b||F.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,F.sunLength=u,F.directionalLength=m,F.pointLength=p,F.spotLength=M,F.rectAreaLength=E,F.hemiLength=S,F.numSunShadows=g,F.numDirectionalShadows=T,F.numPointShadows=A,F.numSpotShadows=_,F.numSpotMaps=b,F.numLightProbes=P,n.version=q0++)}function l(c,h){let f=0,d=0,u=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let S=c[M];if(S.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(S.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Ih(i){let t=new $0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function J0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ih(i),t.set(s,[a])):r>=o.length?(a=new Ih(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`,j0=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Q0=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ph=new oe,Ws=new D,Sl=new D;function tg(i,t,e){let n=new gi,s=new Et,r=new Et,o=new ce,a=new Jr,l=new Zr,c={},h=e.maxTextureSize,f={[si]:Fe,[Fe]:si,[An]:An},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Z0,fragmentShader:K0}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let p=this.type;this.render=function(A,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===wc&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=p!==this.type;q&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(C=>C.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,C=A.length;I<C;I++){let z=A[I],O=z.shadow;if(O===void 0){Pt("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||q===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Zi){if(z.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ve(s.x,s.y,{format:ri,type:gn,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new kn(s.x,s.y,mn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=zn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me}else z.isPointLight?(O.map=new qs(s.x),O.map.depthTexture=new As(s.x,pn)):(O.map=new Ve(s.x,s.y),O.map.depthTexture=new kn(s.x,s.y,pn)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=zn,this.type===Fs?(O.map.depthTexture.compareFunction=B?ll:al,O.map.depthTexture.minFilter=Ne,O.map.depthTexture.magFilter=Ne):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,b);let tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let _t=0;_t<W;_t++){let Ct=O.getCamera(_t);if(z.isPointLight){let $=O.camera,dt=O.matrix,xt=z.distance||$.far;xt!==$.far&&($.far=xt,$.updateProjectionMatrix()),Ws.setFromMatrixPosition(z.matrixWorld),$.position.copy(Ws),Sl.copy($.position),Sl.add(j0[_t]),$.up.copy(Q0[_t]),$.lookAt(Sl),$.updateMatrixWorld(),dt.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Ph.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ph,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(O.map),i.clear());let $=O.getViewport(_t);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(o)}n=O.getFrustum(_t),S(_,b,Ct,z,tt,this.type)}O.isPointLightShadow!==!0&&this.type===Zi&&M(O,b),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,P,F)};function M(A,_){let b=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ve(s.x,s.y,{format:ri,type:gn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,b,u,v,null)}function E(A,_,b,U){let P=null,F=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)P=F;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=P.uuid,q=_.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let C=I[q];C===void 0&&(C=P.clone(),I[q]=C,_.addEventListener("dispose",T)),P=C}if(P.visible=_.visible,P.wireframe=_.wireframe,U===Zi?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=b}return P}function S(A,_,b,U,P,F){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===Zi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=t.update(A),C=A.material;if(Array.isArray(C)){let z=I.groups;for(let O=0,Z=z.length;O<Z;O++){let B=z[O],W=C[B.materialIndex];if(W&&W.visible){let tt=E(A,W,U,F);A.onBeforeShadow(i,A,_,b,I,tt,B),i.renderBufferDirect(b,null,I,tt,A,B),A.onAfterShadow(i,A,_,b,I,tt,B)}}}else if(C.visible){let z=E(A,C,U,F);A.onBeforeShadow(i,A,_,b,I,z,null),i.renderBufferDirect(b,null,I,z,A,null),A.onAfterShadow(i,A,_,b,I,z,null)}}let q=A.children;for(let I=0,C=q.length;I<C;I++)S(q[I],_,b,U,P,F)}function T(A){A.target.removeEventListener("dispose",T);for(let b in c){let U=c[b],P=A.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function eg(i,t){function e(){let R=!1,j=new ce,Y=null,lt=new ce(0,0,0,0);return{setMask:function(st){Y!==st&&!R&&(i.colorMask(st,st,st,st),Y=st)},setLocked:function(st){R=st},setClear:function(st,ot,Tt,Ot,nt){nt===!0&&(st*=Ot,ot*=Ot,Tt*=Ot),j.set(st,ot,Tt,Ot),lt.equals(j)===!1&&(i.clearColor(st,ot,Tt,Ot),lt.copy(j))},reset:function(){R=!1,Y=null,lt.set(-1,0,0,0)}}}function n(){let R=!1,j=!1,Y=null,lt=null,st=null;return{setReversed:function(ot){if(j!==ot){let Tt=t.get("EXT_clip_control");ot?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),j=ot;let Ot=st;st=null,this.setClear(Ot)}},getReversed:function(){return j},setTest:function(ot){ot?it(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(ot){Y!==ot&&!R&&(i.depthMask(ot),Y=ot)},setFunc:function(ot){if(j&&(ot=sh[ot]),lt!==ot){switch(ot){case Tr:i.depthFunc(i.NEVER);break;case Er:i.depthFunc(i.ALWAYS);break;case Ar:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Rr:i.depthFunc(i.EQUAL);break;case Cr:i.depthFunc(i.GEQUAL);break;case Ir:i.depthFunc(i.GREATER);break;case Pr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=ot}},setLocked:function(ot){R=ot},setClear:function(ot){st!==ot&&(st=ot,j&&(ot=1-ot),i.clearDepth(ot))},reset:function(){R=!1,Y=null,lt=null,st=null,j=!1}}}function s(){let R=!1,j=null,Y=null,lt=null,st=null,ot=null,Tt=null,Ot=null,nt=null;return{setTest:function(Rt){R||(Rt?it(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Rt){j!==Rt&&!R&&(i.stencilMask(Rt),j=Rt)},setFunc:function(Rt,Ft,pt){(Y!==Rt||lt!==Ft||st!==pt)&&(i.stencilFunc(Rt,Ft,pt),Y=Rt,lt=Ft,st=pt)},setOp:function(Rt,Ft,pt){(ot!==Rt||Tt!==Ft||Ot!==pt)&&(i.stencilOp(Rt,Ft,pt),ot=Rt,Tt=Ft,Ot=pt)},setLocked:function(Rt){R=Rt},setClear:function(Rt){nt!==Rt&&(i.clearStencil(Rt),nt=Rt)},reset:function(){R=!1,j=null,Y=null,lt=null,st=null,ot=null,Tt=null,Ot=null,nt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],v=null,m=!1,p=null,M=null,E=null,S=null,T=null,A=null,_=null,b=new Wt(0,0,0),U=0,P=!1,F=null,k=null,q=null,I=null,C=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=Z>=2);let W=null,tt={},_t=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),$=new ce().fromArray(_t),dt=new ce().fromArray(Ct);function xt(R,j,Y,lt){let st=new Uint8Array(4),ot=i.createTexture();i.bindTexture(R,ot),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<Y;Tt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(j+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ot}let vt={};vt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Gi),Be(!1),ae(Ba),it(i.CULL_FACE),be(yi);function it(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function wt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function te(R,j){return d[R]!==j?(i.bindFramebuffer(R,j),d[R]=j,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=j),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=j),!0):!1}function At(R,j){let Y=g,lt=!1;if(R){Y=u.get(j),Y===void 0&&(Y=[],u.set(j,Y));let st=R.textures;if(Y.length!==st.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Tt=st.length;ot<Tt;ot++)Y[ot]=i.COLOR_ATTACHMENT0+ot;Y.length=st.length,lt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,lt=!0);lt&&i.drawBuffers(Y)}function Yt(R){return v!==R?(i.useProgram(R),v=R,!0):!1}let Zt={[Si]:i.FUNC_ADD,[Ec]:i.FUNC_SUBTRACT,[Ac]:i.FUNC_REVERSE_SUBTRACT};Zt[Rc]=i.MIN,Zt[Cc]=i.MAX;let kt={[Ic]:i.ZERO,[Pc]:i.ONE,[Lc]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Fc]:i.DST_COLOR,[Nc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[Va]:i.ONE_MINUS_SRC_ALPHA,[Oc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[kc]:i.ONE_MINUS_CONSTANT_COLOR,[Hc]:i.CONSTANT_ALPHA,[Gc]:i.ONE_MINUS_CONSTANT_ALPHA};function be(R,j,Y,lt,st,ot,Tt,Ot,nt,Rt){if(R===yi){m===!0&&(wt(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),R!==Tc){if(R!==p||Rt!==P){if((M!==Si||T!==Si)&&(i.blendEquation(i.FUNC_ADD),M=Si,T=Si),Rt)switch(R){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case za:i.blendFunc(i.ONE,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ha:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",R);break}else switch(R){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ka:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ha:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",R);break}E=null,S=null,A=null,_=null,b.set(0,0,0),U=0,p=R,P=Rt}return}st=st||j,ot=ot||Y,Tt=Tt||lt,(j!==M||st!==T)&&(i.blendEquationSeparate(Zt[j],Zt[st]),M=j,T=st),(Y!==E||lt!==S||ot!==A||Tt!==_)&&(i.blendFuncSeparate(kt[Y],kt[lt],kt[ot],kt[Tt]),E=Y,S=lt,A=ot,_=Tt),(Ot.equals(b)===!1||nt!==U)&&(i.blendColor(Ot.r,Ot.g,Ot.b,nt),b.copy(Ot),U=nt),p=R,P=!1}function de(R,j){R.side===An?wt(i.CULL_FACE):it(i.CULL_FACE);let Y=R.side===Fe;j&&(Y=!Y),Be(Y),R.blending===Ki&&R.transparent===!1?be(yi):be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let lt=R.stencilWrite;a.setTest(lt),lt&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),_e(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function ae(R){R!==Mc?(it(i.CULL_FACE),R!==k&&(R===Ba?i.cullFace(i.BACK):R===bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),k=R}function yn(R){R!==q&&(O&&i.lineWidth(R),q=R)}function _e(R,j,Y){R?(it(i.POLYGON_OFFSET_FILL),(I!==j||C!==Y)&&(I=j,C=Y,o.getReversed()&&(j=-j,Y=-Y),i.polygonOffset(j,Y))):wt(i.POLYGON_OFFSET_FILL)}function $e(R){R?it(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function Je(R){R===void 0&&(R=i.TEXTURE0+z-1),W!==R&&(i.activeTexture(R),W=R)}function Ze(R,j,Y){Y===void 0&&(W===null?Y=i.TEXTURE0+z-1:Y=W);let lt=tt[Y];lt===void 0&&(lt={type:void 0,texture:void 0},tt[Y]=lt),(lt.type!==R||lt.texture!==j)&&(W!==Y&&(i.activeTexture(Y),W=Y),i.bindTexture(R,j||vt[R]),lt.type=R,lt.texture=j)}function N(){let R=tt[W];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(R){Lt("WebGLState:",R)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(R){Lt("WebGLState:",R)}}function re(){try{i.texSubImage2D(...arguments)}catch(R){Lt("WebGLState:",R)}}function ft(){try{i.texSubImage3D(...arguments)}catch(R){Lt("WebGLState:",R)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Lt("WebGLState:",R)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Lt("WebGLState:",R)}}function Nt(){try{i.texStorage2D(...arguments)}catch(R){Lt("WebGLState:",R)}}function w(){try{i.texStorage3D(...arguments)}catch(R){Lt("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){Lt("WebGLState:",R)}}function G(){try{i.texImage3D(...arguments)}catch(R){Lt("WebGLState:",R)}}function et(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function Q(R,j){f[R]!==j&&(i.pixelStorei(R,j),f[R]=j)}function rt(R){$.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function ht(R){dt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),dt.copy(R))}function J(R,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let lt=Y.get(R);lt===void 0&&(lt=i.getUniformBlockIndex(j,R.name),i.uniformBlockBinding(j,lt,lt),Y.set(R,lt))}function K(R,j,Y){let st=c.get(j).get(R);l[st]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,Y),l[st]=Y)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,tt={},d={},l={},u=new WeakMap,g=[],v=null,m=!1,p=null,M=null,E=null,S=null,T=null,A=null,_=null,b=new Wt(0,0,0),U=0,P=!1,F=null,k=null,q=null,I=null,C=null,$.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:wt,bindFramebuffer:te,drawBuffers:At,useProgram:Yt,setBlending:be,setMaterial:de,setFlipSided:Be,setCullFace:ae,setLineWidth:yn,setPolygonOffset:_e,setScissorTest:$e,activeTexture:Je,bindTexture:Ze,unbindTexture:N,compressedTexImage2D:Ke,compressedTexImage3D:se,texImage2D:x,texImage3D:G,pixelStorei:Q,getParameter:et,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Nt,texStorage3D:w,texSubImage2D:re,texSubImage3D:ft,compressedTexSubImage2D:fe,compressedTexSubImage3D:It,scissor:rt,viewport:ht,reset:at}}function ng(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):ys("canvas")}function M(w,x,G){let et=1,Q=Nt(w);if((Q.width>G||Q.height>G)&&(et=G/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let rt=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);d===void 0&&(d=p(rt,ht));let J=x?p(rt,ht):d;return J.width=rt,J.height=ht,J.getContext("2d").drawImage(w,0,0,rt,ht),Pt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+ht+")."),J}else return"data"in w&&Pt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function E(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,x,G,et,Q,rt=!1){if(w!==null){if(i[w]!==void 0)return i[w];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),G===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),x===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),G===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),G===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let K=rt?xs:Vt.getTransfer(Q);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===Kt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),G===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(w,x){let G;return w?x===null||x===pn||x===bi?G=i.DEPTH24_STENCIL8:x===mn?G=i.DEPTH32F_STENCIL8:x===Qi&&(G=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===bi?G=i.DEPTH_COMPONENT24:x===mn?G=i.DEPTH_COMPONENT32F:x===Qi&&(G=i.DEPTH_COMPONENT16),G}function b(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Me&&w.minFilter!==Ne?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function U(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),v.register(w,x,x)}function P(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function F(w){q(w.target)}function k(w){I(w.target)}function q(w){w.removeEventListener("dispose",F),P(w),z(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function I(w){w.removeEventListener("dispose",k),P(w),Z(w)}function C(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):q(x))}g.clear(),f.clear()}function z(w){let x=n.get(w);if(x.__webglInit===void 0)return;let G=w.source,et=u.get(G);if(et){let Q=et[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(w),Object.keys(et).length===0&&u.delete(G)}n.remove(w)}function O(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let G=w.source,et=u.get(G);delete et[x.__cacheKey],o.memory.textures--}function Z(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&q(G),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let rt=0;rt<x.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(x.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=w.textures;for(let Q=0,rt=et.length;Q<rt;Q++){let ht=n.get(et[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(et[Q])}n.remove(w)}let B=0;function W(){B=0}function tt(){return B}function _t(w){B=w}function Ct(){let w=B;return w>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,w}function $(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function dt(w,x){let G=n.get(w);if(w.isVideoTexture&&fe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let et=w.image;if(et===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,w,x);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function xt(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){de(G,w,x);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function vt(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){de(G,w,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function it(w,x){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Be(G,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let wt={[Lr]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},te={[Me]:i.NEAREST,[Xc]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},At={[Jc]:i.NEVER,[cl]:i.ALWAYS,[Zc]:i.LESS,[al]:i.LEQUAL,[Kc]:i.EQUAL,[ll]:i.GEQUAL,[jc]:i.GREATER,[Qc]:i.NOTEQUAL};function Yt(w,x){if(x.type===mn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ne||x.magFilter===uo||x.magFilter===Os||x.magFilter===Vn||x.minFilter===Ne||x.minFilter===uo||x.minFilter===Os||x.minFilter===Vn)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,wt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,wt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,wt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,te[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,te[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Me||x.minFilter!==Os&&x.minFilter!==Vn||x.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(w,x){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",F),U(x));let et=x.source,Q=u.get(et);Q===void 0&&(Q={},u.set(et,Q));let rt=$(x);if(rt!==w.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[rt].usedTimes++;let ht=Q[w.__cacheKey];ht!==void 0&&(Q[w.__cacheKey].usedTimes--,ht.usedTimes===0&&O(x)),w.__cacheKey=rt,w.__webglTexture=Q[rt].texture}return G}function kt(w,x,G){return Math.floor(Math.floor(w/G)/x)}function be(w,x,G,et){let rt=w.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,et,x.data);else{rt.sort((R,j)=>R.start-j.start);let ht=0;for(let R=1;R<rt.length;R++){let j=rt[ht],Y=rt[R],lt=j.start+j.count,st=kt(Y.start,x.width,4),ot=kt(j.start,x.width,4);Y.start<=lt+1&&st===ot&&kt(Y.start+Y.count-1,x.width,4)===st?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++ht,rt[ht]=Y)}rt.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,j=rt.length;R<j;R++){let Y=rt[R],lt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ot=lt%x.width,Tt=Math.floor(lt/x.width),Ot=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,ot,Tt,Ot,nt,G,et,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function de(w,x,G){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let Q=Zt(w,x),rt=x.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+G);let ht=n.get(rt);if(rt.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=Vt.getPrimaries(Vt.workingColorSpace),Rt=x.colorSpace===Xn?null:Vt.getPrimaries(x.colorSpace),Ft=x.colorSpace===Xn||nt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=M(x.image,!1,s.maxTextureSize);K=It(x,K);let at=r.convert(x.format,x.colorSpace),R=r.convert(x.type),j=A(x.internalFormat,at,R,x.normalized,x.colorSpace,x.isVideoTexture);Yt(et,x);let Y,lt=x.mipmaps,st=x.isVideoTexture!==!0,ot=ht.__version===void 0||Q===!0,Tt=rt.dataReady,Ot=b(x,K);if(x.isDepthTexture)j=_(x.format===Wn,x.type),ot&&(st?e.texStorage2D(i.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,at,R,null));else if(x.isDataTexture)if(lt.length>0){st&&ot&&e.texStorage2D(i.TEXTURE_2D,Ot,j,lt[0].width,lt[0].height);for(let nt=0,Rt=lt.length;nt<Rt;nt++)Y=lt[nt],st?Tt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,R,Y.data):e.texImage2D(i.TEXTURE_2D,nt,j,Y.width,Y.height,0,at,R,Y.data);x.generateMipmaps=!1}else st?(ot&&e.texStorage2D(i.TEXTURE_2D,Ot,j,K.width,K.height),Tt&&be(x,K,at,R)):e.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,at,R,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,j,lt[0].width,lt[0].height,K.depth);for(let nt=0,Rt=lt.length;nt<Rt;nt++)if(Y=lt[nt],x.format!==_n)if(at!==null)if(st){if(Tt)if(x.layerUpdates.size>0){let Ft=vl(Y.width,Y.height,x.format,x.type);for(let pt of x.layerUpdates){let jt=Y.data.subarray(pt*Ft/Y.data.BYTES_PER_ELEMENT,(pt+1)*Ft/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,at,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,j,Y.width,Y.height,K.depth,0,Y.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,R,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,j,Y.width,Y.height,K.depth,0,at,R,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(i.TEXTURE_2D,Ot,j,lt[0].width,lt[0].height);for(let nt=0,Rt=lt.length;nt<Rt;nt++)Y=lt[nt],x.format!==_n?at!==null?st?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,j,Y.width,Y.height,0,Y.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Tt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,R,Y.data):e.texImage2D(i.TEXTURE_2D,nt,j,Y.width,Y.height,0,at,R,Y.data)}else if(x.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,j,K.width,K.height,K.depth),Tt)if(x.layerUpdates.size>0){let nt=vl(K.width,K.height,x.format,x.type);for(let Rt of x.layerUpdates){let Ft=K.data.subarray(Rt*nt/K.data.BYTES_PER_ELEMENT,(Rt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,K.width,K.height,1,at,R,Ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,R,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,at,R,K.data);else if(x.isData3DTexture)st?(ot&&e.texStorage3D(i.TEXTURE_3D,Ot,j,K.width,K.height,K.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,R,K.data)):e.texImage3D(i.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,at,R,K.data);else if(x.isFramebufferTexture){if(ot)if(st)e.texStorage2D(i.TEXTURE_2D,Ot,j,K.width,K.height);else{let nt=K.width,Rt=K.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,j,nt,Rt,0,at,R,null),nt>>=1,Rt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),K.parentNode!==nt){nt.appendChild(K),f.add(x),nt.onpaint=Rt=>{let Ft=Rt.changedElements;for(let pt of f)Ft.includes(pt.image)&&(pt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Ft=i.RGBA,pt=i.RGBA,jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ft,pt,jt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&ot){let nt=Nt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,j,nt.width,nt.height)}for(let nt=0,Rt=lt.length;nt<Rt;nt++)Y=lt[nt],st?Tt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,R,Y):e.texImage2D(i.TEXTURE_2D,nt,j,at,R,Y);x.generateMipmaps=!1}else if(st){if(ot){let nt=Nt(K);e.texStorage2D(i.TEXTURE_2D,Ot,j,nt.width,nt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,R,K)}else e.texImage2D(i.TEXTURE_2D,0,j,at,R,K);E(x)&&x.mipmapsAutoUpdate===!0&&S(et),ht.__version=rt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Be(w,x,G){if(x.image.length!==6)return;let et=Zt(w,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let rt=n.get(Q);if(Q.version!==rt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let ht=Vt.getPrimaries(Vt.workingColorSpace),J=x.colorSpace===Xn?null:Vt.getPrimaries(x.colorSpace),K=x.colorSpace===Xn||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,j=[];for(let pt=0;pt<6;pt++)!at&&!R?j[pt]=M(x.image[pt],!0,s.maxCubemapSize):j[pt]=R?x.image[pt].image:x.image[pt],j[pt]=It(x,j[pt]);let Y=j[0],lt=r.convert(x.format,x.colorSpace),st=r.convert(x.type),ot=A(x.internalFormat,lt,st,x.normalized,x.colorSpace),Tt=x.isVideoTexture!==!0,Ot=rt.__version===void 0||et===!0,nt=Q.dataReady,Rt=b(x,Y);Yt(i.TEXTURE_CUBE_MAP,x);let Ft;if(x.isDepthTexture){if(ot=_(x.format===Wn,x.type),Ot)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,Y.width,Y.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,Y.width,Y.height,0,lt,st,null)}else if(at){Tt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ot,Y.width,Y.height);for(let pt=0;pt<6;pt++){Ft=j[pt].mipmaps;for(let jt=0;jt<Ft.length;jt++){let xe=Ft[jt];x.format!==_n?lt!==null?Tt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,0,0,xe.width,xe.height,lt,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,ot,xe.width,xe.height,0,xe.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,0,0,xe.width,xe.height,lt,st,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,ot,xe.width,xe.height,0,lt,st,xe.data)}}}else{if(Ft=x.mipmaps,Tt&&Ot){Ft.length>0&&Rt++;let pt=Nt(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(R){Tt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,j[pt].width,j[pt].height,lt,st,j[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,j[pt].width,j[pt].height,0,lt,st,j[pt].data);for(let jt=0;jt<Ft.length;jt++){let qn=Ft[jt].image[pt].image;Tt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,0,0,qn.width,qn.height,lt,st,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,ot,qn.width,qn.height,0,lt,st,qn.data)}}else{Tt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,lt,st,j[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,lt,st,j[pt]);for(let jt=0;jt<Ft.length;jt++){let xe=Ft[jt];Tt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,0,0,lt,st,xe.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,ot,lt,st,xe.image[pt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),rt.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ae(w,x,G,et,Q,rt){let ht=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=A(G.internalFormat,ht,J,G.normalized,G.colorSpace),at=n.get(x),R=n.get(G);if(R.__renderTarget=x,!at.__hasExternalTextures){let j=Math.max(1,x.width>>rt),Y=Math.max(1,x.height>>rt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,K,j,Y,x.depth,0,ht,J,null):e.texImage2D(Q,rt,K,j,Y,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ft(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,R.__webglTexture,0,re(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,R.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(w,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let et=x.depthTexture,Q=et&&et.isDepthTexture?et.type:null,rt=_(x.stencilBuffer,Q),ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),rt,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),rt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,rt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,w)}else{let et=x.textures;for(let Q=0;Q<et.length;Q++){let rt=et[Q],ht=r.convert(rt.format,rt.colorSpace),J=r.convert(rt.type),K=A(rt.internalFormat,ht,J,rt.normalized,rt.colorSpace);ft(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),K,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(w,x,G){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let rt=et?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||rt.width!==x.width||rt.height!==x.height)&&(rt.width=x.width,rt.height=x.height,x.depthTexture.needsUpdate=!0),et?it(x.depthTexture,0):dt(x.depthTexture,0);let ht=Q.__webglTexture,J=re(x),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,at=x.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===zn)ft(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,ht,0);else if(x.depthTexture.format===Wn)ft(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(w){let x=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=et}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)_e(x.__webglFramebuffer[et],w,et);else w.texture.mipmaps.length>0?_e(x.__webglFramebuffer[0],w,0):_e(x.__webglFramebuffer,w,0);else if(G){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),yn(x.__webglDepthbuffer[et],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),yn(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(w,x,G){let et=n.get(w);x!==void 0&&ae(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$e(w)}function Ze(w){let x=w.texture,G=n.get(w),et=n.get(x);w.addEventListener("dispose",k),U(w);let Q=w.textures,rt=w.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,o.memory.textures++),rt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<x.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,K=Q.length;J<K;J++){let at=n.get(Q[J]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ft(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let at=r.convert(K.format,K.colorSpace),R=r.convert(K.type),j=A(K.internalFormat,at,R,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),Y=re(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,j,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),yn(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ae(G.__webglFramebuffer[J][K],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ae(G.__webglFramebuffer[J],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,K=Q.length;J<K;J++){let at=Q[J],R=n.get(at),j=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,R.__webglTexture),Yt(j,at),ae(G.__webglFramebuffer,w,at,i.COLOR_ATTACHMENT0+J,j,0),E(at)&&S(j)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Yt(J,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ae(G.__webglFramebuffer[K],w,x,i.COLOR_ATTACHMENT0,J,K);else ae(G.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,J,0);E(x)?S(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&$e(w)}function N(w){let x=w.textures;for(let G=0,et=x.length;G<et;G++){let Q=x[G];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let rt=T(w),ht=n.get(Q).__webglTexture;e.bindTexture(rt,ht),S(rt),e.unbindTexture()}}}let Ke=[];function se(w){if(w.samples>0){if(ft(w)===!1){let x=w.textures,G=w.width,et=w.height,Q=i.COLOR_BUFFER_BIT,rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(w),J=x.length>1;if(J)for(let at=0;at<x.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let at=0;at<x.length;at++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let R=n.get(x[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,Q,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+at),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ke.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let at=0;at<x.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let R=n.get(x[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(w){return Math.min(s.maxSamples,w.samples)}function ft(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(w){let x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function It(w,x){let G=w.colorSpace,et=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==_s&&G!==Xn&&(Vt.getTransfer(G)===Kt?(et!==_n||Q!==Xe)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",G)),x}function Nt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=_t,this.setTexture2D=dt,this.setTexture2DArray=xt,this.setTexture3D=vt,this.setTextureCube=it,this.rebindTextures=Je,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ft,this.dispose=C}function ig(i,t){function e(n,s=Xn){let r,o=Vt.getTransfer(s);if(n===Xe)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===el)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qa)return i.BYTE;if(n===tl)return i.SHORT;if(n===Qi)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===sl)return i.RGB;if(n===_n)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===go)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Bs||n===zs||n===ks||n===Hs)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===yo||n===So||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===wo||n===To||n===Eo||n===Ao||n===Gs||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===wo)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gs)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Yo||n===Vs||n===$o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:sg,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new Rl,p={},M=e.getContextAttributes(),E=null,S=null,T=[],A=[],_=new Et,b=null,U=null,P=new De;P.viewport=new ce;let F=new De;F.viewport=new ce;let k=[P,F],q=new lo,I=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let dt=T[$];return dt===void 0&&(dt=new Yi,T[$]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function($){let dt=T[$];return dt===void 0&&(dt=new Yi,T[$]=dt),dt.getGripSpace()},this.getHand=function($){let dt=T[$];return dt===void 0&&(dt=new Yi,T[$]=dt),dt.getHandSpace()};function z($){let dt=A.indexOf($.inputSource);if(dt===-1)return;let xt=T[dt];xt!==void 0&&(xt.update($.inputSource,$.frame,c||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<T.length;$++){let dt=A[$];dt!==null&&(A[$]=null,T[$].disconnect(dt))}I=null,C=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(E),u=null,d=null,f=null,s=null,S=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,vt=null,it=null;M.depth&&(it=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?Wn:zn,vt=M.stencil?bi:pn);let wt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ve(d.textureWidth,d.textureHeight,{format:_n,type:Xe,depthTexture:new kn(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Ve(u.framebufferWidth,u.framebufferHeight,{format:_n,type:Xe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let dt=0;dt<$.removed.length;dt++){let xt=$.removed[dt],vt=A.indexOf(xt);vt>=0&&(A[vt]=null,T[vt].disconnect(xt))}for(let dt=0;dt<$.added.length;dt++){let xt=$.added[dt],vt=A.indexOf(xt);if(vt===-1){for(let wt=0;wt<T.length;wt++)if(wt>=A.length){A.push(xt),vt=wt;break}else if(A[wt]===null){A[wt]=xt,vt=wt;break}if(vt===-1)break}let it=T[vt];it&&it.connect(xt)}}function B($,dt){dt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(dt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let dt=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),q.near=F.near=P.near=dt,q.far=F.far=P.far=xt,(I!==q.near||C!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),I=q.near,C=q.far),q.layers.mask=$.layers.mask|6,P.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let vt=$.parent,it=q.cameras;B(q,vt);for(let wt=0;wt<it.length;wt++)B(it[wt],vt);q.projectionMatrix.copy(P.projectionMatrix),q.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),W($,q,vt)};function W($,dt,xt){xt===null?$.matrix.copy(dt.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(dt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(dt.projectionMatrix),$.projectionMatrixInverse.copy(dt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function($){return p[$]};let tt=null;function _t($,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let vt=!1;xt.length!==q.cameras.length&&(q.cameras.length=0,vt=!0);for(let At=0;At<xt.length;At++){let Yt=xt[At],Zt=null;if(u!==null)Zt=u.getViewport(Yt);else{let be=f.getViewSubImage(d,Yt);Zt=be.viewport,At===0&&(t.setRenderTargetTextures(S,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(S))}let kt=k[At];kt===void 0&&(kt=new De,kt.layers.enable(At),kt.viewport=new ce,k[At]=kt),kt.matrix.fromArray(Yt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Yt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),At===0&&(q.matrix.copy(kt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),vt===!0&&q.cameras.push(kt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let At=f.getDepthInformation(xt[0]);At&&At.isValid&&At.texture&&m.init(At,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let At=0;At<xt.length;At++){let Yt=xt[At].camera;if(Yt){let Zt=p[Yt];Zt||(Zt=new Rs,p[Yt]=Zt);let kt=f.getCameraImage(Yt);Zt.sourceTexture=kt}}}}for(let xt=0;xt<T.length;xt++){let vt=A[xt],it=T[xt];vt!==null&&it!==void 0&&it.update(vt,dt,c||o)}tt&&tt($,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Ct=new Lh;Ct.setAnimationLoop(_t),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},og=new oe,Gh=new Dt;Gh.set(-1,0,0,0,1,0,0,0,1);function ag(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),E=M.envMap,S=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},r={};function o(M,E){let S=E.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,E){let S=s[M.id];S===void 0&&(g(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(M,T);let A=t.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let E=i.createBuffer(),S=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],S=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,_=S.length;A<_;A++){let b=S[A];if(Array.isArray(b))for(let U=0,P=b.length;U<P;U++)h(b[U],A,U,T);else h(b,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,S,T){if(d(M,E,S,T)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let U=0;U<_.length;U++){let P=_[U],F=v(P,!0);f(P,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function f(M,E,S){typeof M=="number"||typeof M=="boolean"?E[S]=M:M.isMatrix3?(E[S]=M.elements[0],E[S+1]=M.elements[1],E[S+2]=M.elements[2],E[S+3]=0,E[S+4]=M.elements[3],E[S+5]=M.elements[4],E[S+6]=M.elements[5],E[S+7]=0,E[S+8]=M.elements[6],E[S+9]=M.elements[7],E[S+10]=M.elements[8],E[S+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-S),S):M.toArray(E,S)}function d(M,E,S,T){let A=M.value,_=E+"_"+S;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let b=T[_],U=!1;for(let P=0;P<A.length;P++)u(A[P],b,P)===!0&&(U=!0);return U}return u(A,T,_)}function u(M,E,S){if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:ArrayBuffer.isView(M)?E[S]=M.slice():E[S]=M.clone(),!0;{let T=E[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return E[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let E=M.uniforms,S=0,T=16;for(let _=0,b=E.length;_<b;_++){let U=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,F=U.length;P<F;P++){let k=U[P],q=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(E[_])||Array.isArray(k.value),C=S;for(let O=0,Z=q.length;O<Z;O++){let B=q[O],W=v(B,I),tt=S%T,_t=tt%W.boundary,Ct=tt+_t;S+=_t,Ct!==0&&T-Ct<W.storage&&(S+=T-Ct),O===0&&(C=S),S+=W.storage}let z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new z((S-C)/Float32Array.BYTES_PER_ELEMENT),k.__offset=C}}let A=S%T;return A>0&&(S+=T-A),M.__size=S,M.__cache={},this}function v(M,E){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function hg(){return Cn===null&&(Cn=new zr(cg,16,16,ri,gn),Cn.name="DFG_LUT",Cn.minFilter=Ne,Cn.magFilter=Ne,Cn.wrapS=Mn,Cn.wrapT=Mn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var jo=class{constructor(t={}){let{canvas:e=eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Xe}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=u,m=new Set([xo,_o,go]),p=new Set([Xe,pn,Qi,bi,po,mo]),M=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,k=null,q=null,I=null,C=null;this._outputColorSpace=Ge;let z=0,O=0,Z=null,B=-1,W=null,tt=new ce,_t=new ce,Ct=null,$=new Wt(0),dt=0,xt=e.width,vt=e.height,it=1,wt=null,te=null,At=new ce(0,0,xt,vt),Yt=new ce(0,0,xt,vt),Zt=!1,kt=new gi,be=new kr,de=!1,Be=!1,ae=new oe,yn=new D,_e=new ce,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ze(){return Z===null?it:1}let N=n;function Ke(y,L){return e.getContext(y,L)}let se,re,ft,fe,It,Nt,w,x,G,et,Q,rt,ht,J,K,at,R,j,Y,lt,st,ot,Tt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){let L="webgl2";if(N=Ke(L,y),N===null)throw Ke(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(y){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Lt("WebGLRenderer: "+y.message),y}function Ot(){se=new Sm(N),se.init(),st=new ig(N,se),re=new hm(N,se,t,st),ft=new eg(N,se),re.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),q=N.createFramebuffer(),I=N.createFramebuffer(),C=N.createFramebuffer(),fe=new wm(N),It=new H0,Nt=new ng(N,se,ft,It,re,st,fe),w=new ym(P),x=new Td(N),ot=new lm(N,x),G=new Mm(N,x,fe,ot),et=new Em(N,G,x,ot,fe),j=new Tm(N,re,Nt),K=new um(It),Q=new k0(P,w,se,re,ot,K),rt=new ag(P,It),ht=new V0,J=new J0(se),R=new am(P,w,ft,et,g,l),at=new tg(P,et,re),Tt=new lg(N,fe,re,ft),Y=new cm(N,se,fe),lt=new bm(N,se,fe),fe.programs=Q.programs,P.capabilities=re,P.extensions=se,P.properties=It,P.renderLists=ht,P.shadowMap=at,P.state=ft,P.info=fe}v!==Xe&&(U=new Rm(v,e.width,e.height,a,s,r));let nt=new Cl(P,N);this.xr=nt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=se.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=se.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(y){y!==void 0&&(it=y,this.setSize(xt,vt,!1))},this.getSize=function(y){return y.set(xt,vt)},this.setSize=function(y,L,X=!0){if(nt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=y,vt=L,e.width=Math.floor(y*it),e.height=Math.floor(L*it),X===!0&&(e.style.width=y+"px",e.style.height=L+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(xt*it,vt*it).floor()},this.setDrawingBufferSize=function(y,L,X){xt=y,vt=L,it=X,e.width=Math.floor(y*X),e.height=Math.floor(L*X),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(v===Xe){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(tt)},this.getViewport=function(y){return y.copy(At)},this.setViewport=function(y,L,X,H){y.isVector4?At.set(y.x,y.y,y.z,y.w):At.set(y,L,X,H),ft.viewport(tt.copy(At).multiplyScalar(Ze()).round())},this.getScissor=function(y){return y.copy(Yt)},this.setScissor=function(y,L,X,H){y.isVector4?Yt.set(y.x,y.y,y.z,y.w):Yt.set(y,L,X,H),ft.scissor(_t.copy(Yt).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(y){ft.setScissorTest(Zt=y)},this.setOpaqueSort=function(y){wt=y},this.setTransparentSort=function(y){te=y},this.getClearColor=function(y){return y.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,X=!0){let H=0;if(y){let V=!1;if(Z!==null){let ut=Z.texture.format;V=m.has(ut)}if(V){let ut=Z.texture.type,yt=p.has(ut),ct=R.getClearColor(),gt=R.getClearAlpha(),bt=ct.r,Ut=ct.g,Ht=ct.b;yt?(M[0]=bt,M[1]=Ut,M[2]=Ht,M[3]=gt,N.clearBufferuiv(N.COLOR,0,M)):(E[0]=bt,E[1]=Ut,E[2]=Ht,E[3]=gt,N.clearBufferiv(N.COLOR,0,E))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),R.dispose(),ht.dispose(),J.dispose(),Nt.dispose(),It.dispose(),w.dispose(),et.dispose(),G.dispose(),ot.dispose(),Tt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",zl),nt.removeEventListener("sessionend",kl),li.stop()};function Rt(y){y.preventDefault(),ul("WebGLRenderer: Context Lost."),F=!0}function Ft(){ul("WebGLRenderer: Context Restored."),F=!1;let y=fe.autoReset,L=at.enabled,X=at.autoUpdate,H=at.needsUpdate,V=at.type;Ot(),fe.autoReset=y,at.enabled=L,at.autoUpdate=X,at.needsUpdate=H,at.type=V}function pt(y){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function jt(y){let L=y.target;L.removeEventListener("dispose",jt),xe(L)}function xe(y){qn(y),It.remove(y)}function qn(y){let L=It.get(y).programs;L!==void 0&&(L.forEach(function(X){Q.releaseProgram(X)}),y.isShaderMaterial&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,X,H,V,ut){L===null&&(L=$e);let yt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ct=xu(y,L,X,H,V);ft.setMaterial(H,yt);let gt=X.index,bt=1;if(H.wireframe===!0){if(gt=G.getWireframeAttribute(X),gt===void 0)return;bt=2}let Ut=X.drawRange,Ht=X.attributes.position,St=Ut.start*bt,Gt=(Ut.start+Ut.count)*bt;ut!==null&&(St=Math.max(St,ut.start*bt),Gt=Math.min(Gt,(ut.start+ut.count)*bt)),gt!==null?(St=Math.max(St,0),Gt=Math.min(Gt,gt.count)):Ht!=null&&(St=Math.max(St,0),Gt=Math.min(Gt,Ht.count));let he=Gt-St;if(he<0||he===1/0)return;ot.setup(V,H,ct,X,gt);let ee,Qt=Y;if(gt!==null&&(ee=x.get(gt),Qt=lt,Qt.setIndex(ee)),V.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*Ze()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if(V.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),ft.setLineWidth(Te*Ze()),V.isLineSegments?Qt.setMode(N.LINES):V.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else V.isPoints?Qt.setMode(N.POINTS):V.isSprite&&Qt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Qt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Te=V._multiDrawStarts,Mt=V._multiDrawCounts,Le=V._multiDrawCount,$t=gt?x.get(gt).bytesPerElement:1,ci=It.get(H).currentProgram.getUniforms();for(let Ee=0;Ee<Le;Ee++)ci.setValue(N,"_gl_DrawID",Ee),Qt.render(Te[Ee]/$t,Mt[Ee])}else if(V.isInstancedMesh)Qt.renderInstances(St,he,V.count);else if(X.isInstancedBufferGeometry){let Te=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Mt=Math.min(X.instanceCount,Te);Qt.renderInstances(St,he,Mt)}else Qt.render(St,he)};function Bl(y,L,X,H){k!==null&&y.isNodeMaterial&&k.setObject(H,y),de===!0&&K.setState(y,X,!1),y.transparent===!0&&y.side===An&&y.forceSinglePass===!1?(y.side=Fe,y.needsUpdate=!0,os(y,L,H),y.side=si,y.needsUpdate=!0,os(y,L,H),y.side=An):os(y,L,H)}this.compile=function(y,L,X=null){X===null&&(X=y),k!==null&&k.renderStart(y,L,X),A=J.get(X),A.init(L),b.push(A),X.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),Be=this.localClippingEnabled,de=K.init(this.clippingPlanes,Be),de===!0&&K.setGlobalState(this.clippingPlanes,L),k!==null&&at.render(A.state.shadowsArray,X,L);let H=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ut=V.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let ct=ut[yt];Bl(ct,X,L,V),H.add(ct)}else Bl(ut,X,L,V),H.add(ut)}),A=b.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(y,L,X=null){let H=this.compile(y,L,X);return new Promise(V=>{function ut(){if(H.forEach(function(yt){let gt=It.get(yt).currentProgram;(gt===void 0||gt.isReady())&&H.delete(yt)}),H.size===0){V(y);return}setTimeout(ut,10)}se.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let aa=null;function gu(y){aa&&aa(y)}function zl(){li.stop()}function kl(){li.start()}let li=new Lh;li.setAnimationLoop(gu),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(y){aa=y,nt.setAnimationLoop(y),y===null?li.stop():li.start()},nt.addEventListener("sessionstart",zl),nt.addEventListener("sessionend",kl),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(y,L);let X=nt.enabled===!0&&nt.isPresenting===!0,H=U!==null&&(Z===null||X)&&U.begin(P,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,L,Z),A=J.get(y,b.length),A.init(L),A.state.textureUnits=Nt.getTextureUnits(),b.push(A),ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?be.setFromArrayCamera(L):kt.setFromProjectionMatrix(ae,Qe,L.reversedDepth),Be=this.localClippingEnabled,de=K.init(this.clippingPlanes,Be),T=ht.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let yt=P.xr.getDepthSensingMesh();yt!==null&&la(yt,L,-1/0,P.sortObjects)}la(y,L,0,P.sortObjects),T.finish(),k!==null&&k.updateLights(A.state.lightsArray),P.sortObjects===!0&&T.sort(wt,te),Je=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Je&&R.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),de===!0&&K.beginShadows();let V=A.state.shadowsArray;if(at.render(V,y,L),de===!0&&K.endShadows(),(H&&U.hasRenderPass())===!1){let yt=T.opaque,ct=T.transmissive;if(A.setupLights(),L.isArrayCamera){let gt=L.cameras;if(ct.length>0)for(let bt=0,Ut=gt.length;bt<Ut;bt++){let Ht=gt[bt];Gl(yt,ct,y,Ht)}Je&&R.render(y);for(let bt=0,Ut=gt.length;bt<Ut;bt++){let Ht=gt[bt];Hl(T,y,Ht,Ht.viewport)}}else ct.length>0&&Gl(yt,ct,y,L),Je&&R.render(y),Hl(T,y,L)}Z!==null&&O===0&&(Nt.updateMultisampleRenderTarget(Z),Nt.updateRenderTargetMipmap(Z)),H&&U.end(P),y.isScene===!0&&y.onAfterRender(P,y,L),ot.resetDefaultState(),B=-1,W=null,b.pop(),b.length>0?(A=b[b.length-1],Nt.setTextureUnits(A.state.textureUnits),de===!0&&K.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,k!==null&&k.renderEnd()};function la(y,L,X,H){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let yt=L.isArrayCamera?be:kt;if(!y.frustumCulled||y.intersectsFrustum(yt)){H&&_e.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ae);let ct=et.update(y),gt=y.material;gt.visible&&T.push(y,ct,gt,X,_e.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let yt=L.isArrayCamera?be:kt;if(!y.frustumCulled||y.intersectsFrustum(yt)){let ct=et.update(y),gt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),_e.copy(y.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),_e.copy(ct.boundingSphere.center)),_e.applyMatrix4(y.matrixWorld).applyMatrix4(ae)),Array.isArray(gt)){let bt=ct.groups;for(let Ut=0,Ht=bt.length;Ut<Ht;Ut++){let St=bt[Ut],Gt=gt[St.materialIndex];Gt&&Gt.visible&&T.push(y,ct,Gt,X,_e.z,St,L)}}else gt.visible&&T.push(y,ct,gt,X,_e.z,null,L)}}}let ut=y.children;for(let yt=0,ct=ut.length;yt<ct;yt++)la(ut[yt],L,X,H)}function Hl(y,L,X,H){let{opaque:V,transmissive:ut,transparent:yt}=y;A.setupLightsView(X),de===!0&&K.setGlobalState(P.clippingPlanes,X),H&&ft.viewport(tt.copy(H)),V.length>0&&er(V,L,X),ut.length>0&&er(ut,L,X),yt.length>0&&er(yt,L,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Gl(y,L,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let St=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new Ve(1,1,{generateMipmaps:!0,type:St?gn:Xe,minFilter:Vn,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let ut=A.state.transmissionRenderTarget[H.id],yt=H.viewport||tt;ut.setSize(yt.z*P.transmissionResolutionScale,yt.w*P.transmissionResolutionScale);let ct=P.getRenderTarget(),gt=P.getActiveCubeFace(),bt=P.getActiveMipmapLevel();P.setRenderTarget(ut),P.getClearColor($),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),Je&&R.render(X);let Ut=P.toneMapping;P.toneMapping=Rn;let Ht=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),de===!0&&K.setGlobalState(P.clippingPlanes,H),er(y,X,H),Nt.updateMultisampleRenderTarget(ut),Nt.updateRenderTargetMipmap(ut),se.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Gt=0,he=L.length;Gt<he;Gt++){let ee=L[Gt],{object:Qt,geometry:Te,material:Mt,group:Le}=ee;if(Mt.side===An&&Qt.layers.test(H.layers)){let $t=Mt.side;Mt.side=Fe,Mt.needsUpdate=!0,Vl(Qt,X,H,Te,Mt,Le),Mt.side=$t,Mt.needsUpdate=!0,St=!0}}St===!0&&(Nt.updateMultisampleRenderTarget(ut),Nt.updateRenderTargetMipmap(ut))}P.setRenderTarget(ct,gt,bt),P.setClearColor($,dt),Ht!==void 0&&(H.viewport=Ht),P.toneMapping=Ut}function er(y,L,X){let H=L.isScene===!0?L.overrideMaterial:null;for(let V=0,ut=y.length;V<ut;V++){let yt=y[V],{object:ct,geometry:gt,group:bt}=yt,Ut=yt.material;Ut.allowOverride===!0&&H!==null&&(Ut=H),ct.layers.test(X.layers)&&Vl(ct,L,X,gt,Ut,bt)}}function Vl(y,L,X,H,V,ut){k!==null&&V.isNodeMaterial&&k.setObject(y,V),y.onBeforeRender(P,L,X,H,V,ut),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(P,L,X,H,y,ut),V.transparent===!0&&V.side===An&&V.forceSinglePass===!1?(V.side=Fe,V.needsUpdate=!0,P.renderBufferDirect(X,L,H,V,y,ut),V.side=si,V.needsUpdate=!0,P.renderBufferDirect(X,L,H,V,y,ut),V.side=An):P.renderBufferDirect(X,L,H,V,y,ut),y.onAfterRender(P,L,X,H,V,ut)}function Wl(y){let L=0;for(let X of y)X.texture!==null&&L++;return L}function os(y,L,X){L.isScene!==!0&&(L=$e);let H=It.get(y),V=A.state.lights,ut=A.state.shadowsArray,yt=V.state.version,ct=Q.getParameters(y,V.state,ut,L,X,A.state.lightProbeGridArray),gt=Q.getProgramCacheKey(ct),bt=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=w.get(y.envMap||H.environment,Ut),H.envMapRotation=H.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,bt===void 0&&(y.addEventListener("dispose",jt),bt=new Map,H.programs=bt,H.programVariants=new Map);let Ht=bt.get(gt);if(Ht!==void 0){if(H.currentProgram===Ht&&H.lightsStateVersion===yt)return ql(y,ct),Ht}else ct.uniforms=Q.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,X,ct),y.onBeforeCompile(ct,P),Ht=Q.acquireProgram(ct,gt),bt.set(gt,Ht),H.uniforms=ct.uniforms;let St=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=K.uniform),ql(y,ct),H.needsLights=yu(y),H.lightsStateVersion=yt,H.needsLights&&(St.ambientLightColor.value=V.state.ambient,St.lightProbe.value=V.state.probe,St.sunLights.value=V.state.sun,St.sunLightShadows.value=V.state.sunShadow,St.directionalLights.value=V.state.directional,St.directionalLightShadows.value=V.state.directionalShadow,St.spotLights.value=V.state.spot,St.spotLightShadows.value=V.state.spotShadow,St.rectAreaLights.value=V.state.rectArea,St.ltc_1.value=V.state.rectAreaLTC1,St.ltc_2.value=V.state.rectAreaLTC2,St.pointLights.value=V.state.point,St.pointLightShadows.value=V.state.pointShadow,St.hemisphereLights.value=V.state.hemi,St.sunShadowMatrix.value=V.state.sunShadowMatrix,St.sunShadowCascade.value=V.state.sunShadowCascade,St.directionalShadowMatrix.value=V.state.directionalShadowMatrix,St.spotLightMatrix.value=V.state.spotLightMatrix,St.spotLightMap.value=V.state.spotLightMap,St.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Wl(A.state.lightProbeGridArray),H.currentProgram=Ht,H.uniformsList=null,Ht}function _u(y,L,X,H,V){let ut=It.get(y),yt=ut.currentProgram.id+","+H+","+V,ct=ut.programVariants.get(yt);return ct===void 0?(ct=os(y,L,X),ut.programVariants.set(yt,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=H,ut.toneMapping=V),ct}function Xl(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=es.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function ql(y,L){let X=It.get(y);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function xu(y,L,X,H,V){L.isScene!==!0&&(L=$e),Nt.resetTextureUnits();let ut=L.fog,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,ct=Z===null?P.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Vt.workingColorSpace,gt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,bt=w.get(H.envMap||yt,gt),Ut=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ht=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),St=!!X.morphAttributes.position,Gt=!!X.morphAttributes.normal,he=!!X.morphAttributes.color,ee=Rn;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ee=P.toneMapping);let Qt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=Qt!==void 0?Qt.length:0,Mt=It.get(H),Le=A.state.lights;if(de===!0&&(Be===!0||y!==W)){let le=y===W&&H.id===B;K.setState(H,y,le)}let $t=!1,ci=!1;H.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Le.state.version||V.isBatchedMesh&&Mt.batching===!1||!V.isBatchedMesh&&Mt.batching===!0||V.isBatchedMesh&&Mt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Mt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Mt.instancing===!1||!V.isInstancedMesh&&Mt.instancing===!0||V.isSkinnedMesh&&Mt.skinning===!1||!V.isSkinnedMesh&&Mt.skinning===!0||V.isInstancedMesh&&Mt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Mt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Mt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Mt.instancingMorph===!1&&V.morphTexture!==null||Mt.envMap!==bt||H.fog===!0&&Mt.fog!==ut||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==K.numPlanes||Mt.numIntersection!==K.numIntersection)||Mt.vertexAlphas!==Ut||Mt.vertexTangents!==Ht||Mt.morphTargets!==St||Mt.morphNormals!==Gt||Mt.morphColors!==he||Mt.morphTargetsCount!==Te||Mt.numLightProbeGrids!==Wl(A.state.lightProbeGridArray)?$t=!0:(Mt.outputColorSpace!==ct||Mt.toneMapping!==ee)&&(ci=!0):($t=!0,Mt.__version=H.version);let Ee=Mt.currentProgram;($t===!0||ci===!0)&&(Ee=ci===!0?_u(H,L,V,ct,ee):os(H,L,V),k&&H.isNodeMaterial&&k.onUpdateProgram(H,Ee,Mt));let nr=!1,Yn=!1,hi=!1,qt=Ee.getUniforms(),we=Mt.uniforms;if(ft.useProgram(Ee.program)&&(nr=!0,Yn=!0,hi=!0),H.id!==B&&(B=H.id,Yn=!0),nr||W!==y){ft.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),qt.setValue(N,"projectionMatrix",y.projectionMatrix),qt.setValue(N,"viewMatrix",y.matrixWorldInverse);let ve=qt.map.cameraPosition;ve!==void 0&&ve.setValue(N,yn.setFromMatrixPosition(y.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&qt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,Yn=!0,hi=!0)}if(Mt.needsLights&&(Le.state.sunShadowMap.length>0&&qt.setValue(N,"sunShadowMap",Le.state.sunShadowMap,Nt),Le.state.directionalShadowMap.length>0&&qt.setValue(N,"directionalShadowMap",Le.state.directionalShadowMap,Nt),Le.state.spotShadowMap.length>0&&qt.setValue(N,"spotShadowMap",Le.state.spotShadowMap,Nt),Le.state.pointShadowMap.length>0&&qt.setValue(N,"pointShadowMap",Le.state.pointShadowMap,Nt)),V.isSkinnedMesh){qt.setOptional(N,V,"bindMatrix"),qt.setOptional(N,V,"bindMatrixInverse");let le=V.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),qt.setValue(N,"boneTexture",le.boneTexture,Nt))}V.isBatchedMesh&&(qt.setOptional(N,V,"batchingTexture"),qt.setValue(N,"batchingTexture",V._matricesTexture,Nt),qt.setOptional(N,V,"batchingIdTexture"),qt.setValue(N,"batchingIdTexture",V._indirectTexture,Nt),qt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&qt.setValue(N,"batchingColorTexture",V._colorsTexture,Nt));let cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&j.update(V,X,Ee),(Yn||Mt.receiveShadow!==V.receiveShadow)&&(Mt.receiveShadow=V.receiveShadow,qt.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(we.envMapIntensity.value=L.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=hg()),Yn){if(qt.setValue(N,"toneMappingExposure",P.toneMappingExposure),Mt.needsLights&&vu(we,hi),ut&&H.fog===!0&&rt.refreshFogUniforms(we,ut),rt.refreshMaterialUniforms(we,H,it,vt,A.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let le=S,ve=0;for(let Ln of A.state.lightProbeGridArray)Ln.texture!==null&&(le.textures[ve]=Ln.texture,le.min[ve]=Ln.boundingBox.min,le.max[ve]=Ln.boundingBox.max,le.resolution[ve]=Ln.resolution,ve++);for(let Ln in le)le[Ln].length=ve;we.probesSH.value=le.textures,we.probesMin.value=le.min,we.probesMax.value=le.max,we.probesResolution.value=le.resolution}es.upload(N,Xl(Mt),we,Nt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(es.upload(N,Xl(Mt),we,Nt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&qt.setValue(N,"center",V.center),qt.setValue(N,"modelViewMatrix",V.modelViewMatrix),qt.setValue(N,"normalMatrix",V.normalMatrix),qt.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let le=H.uniformsGroups;for(let ve=0,Ln=le.length;ve<Ln;ve++){let $l=le[ve];Tt.update($l,Ee),Tt.bind($l,Ee)}}return Ee}function vu(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function yu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,L,X){let H=It.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),It.get(y.texture).__webglTexture=L,It.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let X=It.get(y);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,X=0){Z=y,z=L,O=X;let H=null,V=!1,ut=!1;if(y){let ct=It.get(y);if(ct.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,ct.__webglFramebuffer),tt.copy(y.viewport),_t.copy(y.scissor),Ct=y.scissorTest,ft.viewport(tt),ft.scissor(_t),ft.setScissorTest(Ct),B=-1;return}else if(ct.__webglFramebuffer===void 0)Nt.setupRenderTarget(y);else if(ct.__hasExternalTextures)Nt.rebindTextures(y,It.get(y.texture).__webglTexture,It.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ut=y.depthTexture;if(ct.__boundDepthTexture!==Ut){if(Ut!==null&&It.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(y)}}let gt=y.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ut=!0);let bt=It.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(bt[L])?H=bt[L][X]:H=bt[L],V=!0):y.samples>0&&Nt.useMultisampledRTT(y)===!1?H=It.get(y).__webglMultisampledFramebuffer:Array.isArray(bt)?H=bt[X]:H=bt,tt.copy(y.viewport),_t.copy(y.scissor),Ct=y.scissorTest}else tt.copy(At).multiplyScalar(it).floor(),_t.copy(Yt).multiplyScalar(it).floor(),Ct=Zt;if(X!==0&&(H=q),ft.bindFramebuffer(N.FRAMEBUFFER,H)&&ft.drawBuffers(y,H),ft.viewport(tt),ft.scissor(_t),ft.setScissorTest(Ct),V){let ct=It.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ct.__webglTexture,X)}else if(ut){let ct=L;for(let gt=0;gt<y.textures.length;gt++){let bt=It.get(y.textures[gt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+gt,bt.__webglTexture,X,ct)}}else if(y!==null&&X!==0){let ct=It.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ct.__webglTexture,X)}B=-1};function Yl(y){let L=It.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=re.textureFormatReadable(y.format),L.__typeReadable=re.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,X,H,V,ut,yt,ct=0){if(!(y&&y.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=It.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(gt=gt[yt],Array.isArray(gt)&&(gt=gt[0])),gt){ft.bindFramebuffer(N.FRAMEBUFFER,gt);try{let bt=y.textures[ct],Ut=bt.format,Ht=bt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ct);let St=Yl(bt);if(St.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-H&&X>=0&&X<=y.height-V&&N.readPixels(L,X,H,V,st.convert(Ut),st.convert(Ht),ut)}finally{let bt=Z!==null?It.get(Z).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(y,L,X,H,V,ut,yt,ct=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=It.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(gt=gt[yt],Array.isArray(gt)&&(gt=gt[0])),gt)if(L>=0&&L<=y.width-H&&X>=0&&X<=y.height-V){ft.bindFramebuffer(N.FRAMEBUFFER,gt);let bt=y.textures[ct],Ut=bt.format,Ht=bt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ct);let St=Yl(bt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,ut.byteLength,N.STREAM_READ),N.readPixels(L,X,H,V,st.convert(Ut),st.convert(Ht),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let he=Z!==null?It.get(Z).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,he);let ee=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ih(N,ee,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ut),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Gt),N.deleteSync(ee),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,X=0){let H=Math.pow(2,-X),V=Math.floor(y.image.width*H),ut=Math.floor(y.image.height*H),yt=L!==null?L.x:0,ct=L!==null?L.y:0;Nt.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,yt,ct,V,ut),ft.unbindTexture()},this.copyTextureToTexture=function(y,L,X=null,H=null,V=0,ut=0){let yt,ct,gt,bt,Ut,Ht,St,Gt,he,ee=y.isCompressedTexture?y.mipmaps[ut]:y.image;if(X!==null)yt=X.max.x-X.min.x,ct=X.max.y-X.min.y,gt=X.isBox3?X.max.z-X.min.z:1,bt=X.min.x,Ut=X.min.y,Ht=X.isBox3?X.min.z:0;else{let qt=Math.pow(2,-V);yt=Math.floor(ee.width*qt),ct=Math.floor(ee.height*qt),y.isDataArrayTexture?gt=ee.depth:y.isData3DTexture?gt=Math.floor(ee.depth*qt):gt=1,bt=0,Ut=0,Ht=0}H!==null?(St=H.x,Gt=H.y,he=H.z):(St=0,Gt=0,he=0);let Qt=st.convert(L.format),Te=st.convert(L.type),Mt;L.isData3DTexture?(Nt.setTexture3D(L,0),Mt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Nt.setTexture2DArray(L,0),Mt=N.TEXTURE_2D_ARRAY):(Nt.setTexture2D(L,0),Mt=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Le=ft.getParameter(N.UNPACK_ROW_LENGTH),$t=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),ci=ft.getParameter(N.UNPACK_SKIP_PIXELS),Ee=ft.getParameter(N.UNPACK_SKIP_ROWS),nr=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,ee.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,bt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,Ht);let Yn=y.isDataArrayTexture||y.isData3DTexture,hi=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let qt=It.get(y),we=It.get(L),cn=It.get(qt.__renderTarget),le=It.get(we.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,cn.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ve=0;ve<gt;ve++)Yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(y).__webglTexture,V,Ht+ve),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(L).__webglTexture,ut,he+ve)),N.blitFramebuffer(bt,Ut,bt+yt,Ut+ct,St,Gt,St+yt,Gt+ct,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||It.has(y)){let qt=It.get(y),we=It.get(L);ft.bindFramebuffer(N.READ_FRAMEBUFFER,I),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,C);for(let cn=0;cn<gt;cn++)Yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,V,Ht+cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,V),hi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.__webglTexture,ut,he+cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,ut),V!==0?N.blitFramebuffer(bt,Ut,bt+yt,Ut+ct,St,Gt,St+yt,Gt+ct,N.COLOR_BUFFER_BIT,N.NEAREST):hi?N.copyTexSubImage3D(Mt,ut,St,Gt,he+cn,bt,Ut,yt,ct):N.copyTexSubImage2D(Mt,ut,St,Gt,bt,Ut,yt,ct);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else hi?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Mt,ut,St,Gt,he,yt,ct,gt,Qt,Te,ee.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,ut,St,Gt,he,yt,ct,gt,Qt,ee.data):N.texSubImage3D(Mt,ut,St,Gt,he,yt,ct,gt,Qt,Te,ee):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ut,St,Gt,yt,ct,Qt,Te,ee.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ut,St,Gt,ee.width,ee.height,Qt,ee.data):N.texSubImage2D(N.TEXTURE_2D,ut,St,Gt,yt,ct,Qt,Te,ee);ft.pixelStorei(N.UNPACK_ROW_LENGTH,Le),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,ci),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Ee),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,nr),ut===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Mt),ft.unbindTexture()},this.initRenderTarget=function(y){It.get(y).__webglFramebuffer===void 0&&Nt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Nt.setTextureCube(y,0):y.isData3DTexture?Nt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Nt.setTexture2DArray(y,0):Nt.setTexture2D(y,0),ft.unbindTexture()},this.resetState=function(){z=0,O=0,Z=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var Vh="1.3.30";function qh(i,t,e){return Math.max(i,Math.min(t,e))}function ug(i,t,e){return(1-e)*i+e*t}function dg(i,t,e,n){return ug(i,t,1-Math.exp(-e*n))}function fg(i,t){return(i%t+t)%t}var pg=.05,mg=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=qh(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=dg(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<pg&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function gg(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var _g=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=gg(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Yh=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},xg=100/6,oi={passive:!1};function Wh(i,t){return i===1?xg:i===2?t:1}var vg=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Yh;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,oi),this.element.addEventListener("touchstart",this.onTouchStart,oi),this.element.addEventListener("touchmove",this.onTouchMove,oi),this.element.addEventListener("touchend",this.onTouchEnd,oi)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,oi),this.element.removeEventListener("touchstart",this.onTouchStart,oi),this.element.removeEventListener("touchmove",this.onTouchMove,oi),this.element.removeEventListener("touchend",this.onTouchEnd,oi)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i,s=Wh(n,this.window.width),r=Wh(n,this.window.height);t*=s,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Xh=i=>Math.min(1,1.001-2**(-10*i)),$s=new WeakMap,$h=class Jh{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new mg;emitter=new Yh;dimensions;virtualScroll;static get(t){return $s.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:v=1,autoResize:m=!0,prevent:p,virtualScroll:M,overscroll:E=!0,autoRaf:S=!1,anchors:T=!1,autoToggle:A=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:U=b,stopInertiaOnNavigate:P=!1,respectReducedMotion:F=!0}={}){window.lenisVersion=Vh,window.lenis||(window.lenis={}),window.lenis.version=Vh,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Xh:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:g,wheelMultiplier:v,autoResize:m,prevent:p,virtualScroll:M,overscroll:E,autoRaf:S,anchors:T,autoToggle:A,allowNestedScroll:_,naiveDimensions:U,stopInertiaOnNavigate:P,respectReducedMotion:F},this.dimensions=new _g(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new vg(n,{touchMultiplier:g,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),$s.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),$s.get(this.rootElement)===this&&$s.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().filter(s=>s instanceof HTMLAnchorElement&&s.href).map(s=>new URL(s.href)),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(s.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),o=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=s.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=S=>typeof d=="function"&&d?.(S)||S.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||r&&S.hasAttribute?.("data-lenis-prevent-touch")||o&&S.hasAttribute?.("data-lenis-prevent-wheel"),g=f.find(S=>S instanceof HTMLElement&&(u(S)||this.options.allowNestedScroll&&this.hasNestedScroll(S,{deltaX:e,deltaY:n})));if(g){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!f.slice(f.indexOf(g)).some(S=>S instanceof HTMLElement&&u(S))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,t);return}if(l)return;let v=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!v&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!m){s.cancelable&&s.preventDefault();return}if(!v){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let p=n;this.options.gestureOrientation==="both"?p=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(p=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?p:n)>0||this.animatedScroll===this.limit&&(this._adopter?p:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let M=r&&this.options.syncTouch,E=r&&s.type==="touchend";E&&(p=Math.sign(p)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...M?{lerp:E?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,g=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let v=null;if(typeof u=="string"?(v=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),v||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(v=u),v){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?T.left:T.top}let m=v.getBoundingClientRect(),p=getComputedStyle(v),M=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),E=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(S)?0:S)}}if(typeof u=="number"){if(u+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let v=u-this.animatedScroll;v>this.limit/2?u-=this.limit:v<-this.limit/2&&(u+=this.limit)}}else u=qh(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=Xh:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),r&&(this.targetScroll=v),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!($s.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Jh({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,f,d,u,g,v;if(s-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(t);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),f=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,u=t.scrollHeight,g=t.clientWidth,v=t.clientHeight,l=d>g,c=u>v,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=u,r.clientWidth=g,r.clientHeight=v,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=f}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,u=r.scrollHeight,g=r.clientWidth,v=r.clientHeight,h=r.hasOverscrollBehaviorX,f=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",p,M,E,S,T,A;if(m==="horizontal")p=Math.round(t.scrollLeft),M=d-g,E=e,S=o,T=l,A=h;else if(m==="vertical")p=Math.round(t.scrollTop),M=u-v,E=n,S=a,T=c,A=f;else return!1;return!A&&(p>=M||p<=0)?!0:(E>0?p<M:p>0)&&S&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?fg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function Zh(){let i;function t(){i?.destroy(),i=null,!document.documentElement.classList.contains("still")&&(i=new $h({autoRaf:!0,lerp:.116,syncTouch:!1,stopInertiaOnNavigate:!0,prevent:n=>n.nodeName==="DIALOG"||!!document.querySelector("dialog[open]")}))}t(),addEventListener("motionchange",t);function e(){i?.isScrolling==="smooth"&&i.scrollTo(window.scrollY,{immediate:!0,force:!0})}for(let n of["pointerdown","keydown","popstate"])addEventListener(n,e,{passive:!0});document.addEventListener("click",n=>{let s=n.target.closest('a[href^="#"]');if(!i||!s||n.metaKey||n.shiftKey||n.altKey||n.ctrlKey)return;let r=document.getElementById(s.hash.slice(1));if(!r?.matches("main section"))return;n.preventDefault(),s.hash!==location.hash&&history.pushState(null,"",s.hash);let o=Math.abs(r.getBoundingClientRect().top);i.scrollTo(r,{duration:Math.min(1.75,.74+.215*o/innerHeight),easing:a=>a*a*(3-2*a),onComplete:()=>{r.tabIndex=-1,r.focus({preventScroll:!0})}})})}var yg=`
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
}`,Sg=`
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
}`;function Xt(i,t=.25,e="",n=null){let s=new rn({defines:e?{[e]:1}:{},uniforms:{tint:{value:new Wt(i).convertLinearToSRGB()},shine:{value:t},art:{value:n}},vertexShader:yg,fragmentShader:Sg});return s.defaultAttributeValues={...s.defaultAttributeValues,exposure:[1]},s}var Kh=Xt(16775405,.54),Js=Xt(16051684,.29),ss=Xt(2105381,.38),Ey=Xt(1395455,.56),on=Xt(1512730,.19),Ei=Xt(16726036,.57),Ay=Xt(16755504,.9,"METAL"),an=Xt(7828856,.75,"METAL"),rs=Xt(15197667,1,"METAL"),Zs=Xt(16776156,0,"LED");var Ks=new D;function ln(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ks.copy(t),Ks[n]=0,Ks.normalize();let c=.5*o/(o+a),h=1-Ks.angleTo(i)/l;return Math.sign(Ks[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ea=class i extends En{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new D,m=.5/o;for(let p=0,M=0;p<f.length;p+=3,M+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),u[M+0]=ln(v,c,"z","y",r,n),u[M+1]=1-ln(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),u[M+0]=1-ln(v,c,"z","y",r,n),u[M+1]=1-ln(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),u[M+0]=1-ln(v,c,"x","z",r,t),u[M+1]=ln(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[M+0]=1-ln(v,c,"x","z",r,t),u[M+1]=1-ln(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[M+0]=1-ln(v,c,"x","y",r,t),u[M+1]=1-ln(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),u[M+0]=ln(v,c,"x","y",r,t),u[M+1]=1-ln(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Oe=Math.PI;function jh(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}var Ie=(i,...t)=>jh(i,new Se,...t);function xn(i,t,e,...n){return jh(i,new nn(e,t),...n)}function Jt(i,t,e,n,s,r,...o){return xn(i,t,r?new ea(e,n,s,r<.05?1:2,r):new En(e,n,s),...o)}function ge(i,t,e,n,s,r=0,o=0,a=0,l=1,c=22){let h=new Ls(1,c,Math.floor(c*.65)),{position:f,normal:d}=h.attributes,u=(g,v)=>Math.sign(g)*Math.pow(Math.abs(g)<1e-7?0:Math.abs(g),v);for(let g=0;g<f.count;g++){let v=f.getX(g),m=f.getY(g),p=f.getZ(g);f.setXYZ(g,e*u(v,l),n*u(m,l),s*u(p,l)),d.setXYZ(g,u(v,2-l)/e,u(m,2-l)/n,u(p,2-l)/s)}return h.normalizeNormals(),xn(i,t,h,r,o,a)}function qe(i,t,e,n,s,r,o,a="y",l=e,c=28){let h=xn(i,t,new Cs(e,l,n,c),s,r,o);return a==="x"&&(h.rotation.z=-Oe/2),a==="z"&&(h.rotation.x=Oe/2),h}function Ai(i,t,e,n,s,r,o,a="z",l=36){let c=xn(i,t,new xi(e,n,8,l),s,r,o);return a==="y"&&(c.rotation.x=Oe/2),a==="x"&&(c.rotation.y=Oe/2),c}function js(i,t,e,n,s=36){let r=new Hn(n.map(o=>new D(...o)));return xn(i,t,new vi(r,s,e,9,!1))}function Qh(i,t,e,n,s,r,o){let a=null;if(typeof document<"u"){let c=document.createElement("canvas");c.width=768,c.height=Math.round(768*e/t);let h=c.getContext("2d");h.scale(768/t,768/t),o(h,t,e),a=new _i(c),a.anisotropy=4}return xn(i,Xt(16777215,.22,"PRINT",a),new Gn(t,e,3,3),n,s,r)}function vn(i,t,e,n=1,s=24,r=12,o=[0,0,1]){let a=new Hn(e.map(d=>new D(...d.slice(0,3)))),l=[],c=[],h=new D(...o);for(let d=0;d<=s;d++){let u=d/s,g=a.getPoint(u),v=a.getTangent(u),m=new D().crossVectors(h,v).normalize(),p=new D().crossVectors(v,m),M=u*(e.length-1),E=Math.min(e.length-2,Math.floor(M)),S=Math.max(1e-4,wi.lerp(e[E][3],e[E+1][3],M-E));for(let T=0;T<r;T++){let A=T*2*Oe/r,_=g.clone().addScaledVector(m,S*Math.cos(A)).addScaledVector(p,S*n*Math.sin(A));if(l.push(_.x,_.y,_.z),d<s){let b=d*r+T,U=d*r+(T+1)%r;c.push(b,U,b+r,U,U+r,b+r)}}}let f=new ze;return f.setAttribute("position",new ne(l,3)),f.setIndex(c),f.computeVertexNormals(),xn(i,t,f)}var Mg=Xt(14324061,.1,"FACE"),bg=Xt(13929816,.13,"SKIN"),wg=Xt(14188624,.11,"SKIN"),tr=[2169121,2431514,2169115,1841176,2366238].map(i=>Xt(i,.08,"HAIR")),Oy=Xt(1314840,.075),Tg=Xt(656903,.32),Eg=Xt(4855570,.025),By=Xt(14053955,.05,"SKIN"),na=Xt(1973798,.07,"FABRIC"),Il=Xt(1513244,.09,"FABRIC"),Ag=Xt(1249818,.32),tu=Xt(14623497,.6),Qs=Xt(16726547,.48);function Rg(i){let t=Ie(i);ge(t,tr[0],1.184,1.118,1.014,0,.369,-.166,.94,48),ge(t,tr[3],1.12,.78,.887,-.006,.918,.108,.93,44);let e=0;function n(s,r=1){vn(t,tr[e++%5],s,r,26,14)}for(let s of[-1,1])for(let r=0;r<5;r++){let o=.51-r*.28;n([[s*.61,1.08,o,.05],[s*.94,.88,o,.21],[s*1.063,.54,o,.196],[s*1.1,.19,o+.05,.12],[s*1.069,-.168+r*.024,o+.127,.003]])}return n([[.2,1.03,.43,.15],[-.35,1.21,.73,.31],[-.94,1.129,.69,.254],[-1.29,.86,.47,.113],[-1.43,.94,.34,.001]],1.2),n([[.53,.98,.43,.1],[.92,1.14,.52,.31],[1.178,.93,.436,.226],[1.32,.711,.34,.099],[1.411,.689,.32,0]]),n([[-.63,1.01,.41,.163],[-.31,1.43,.45,.21],[.21,1.502,.43,.19],[.61,1.673,.37,.082],[.69,1.88,.31,0]]),n([[-.46,1.22,.3,.092],[-.8,1.41,.42,.192],[-1.135,1.385,.541,.111],[-1.31,1.501,.504,0]]),n([[-.59,1.05,.45,.1],[-.155,1.32,.614,.31],[.392,1.39,.642,.24],[.838,1.49,.416,.13],[1.146,1.636,.18,.002]]),n([[.87,1.225,.47,.03],[.544,1.436,.729,.19],[.163,1.515,.618,.222],[-.208,1.69,.46,.09],[-.266,1.83,.38,.001]]),n([[.19,1.1,.71,.05],[-.131,1.363,.85,.21],[-.671,1.312,.872,.29],[-.99,.972,.93,.205],[-1.246,.85,.822,.011]]),n([[-.25,1.334,.7,.081],[.167,1.203,.88,.295],[.67,1.135,.85,.3],[1.09,.899,.61,.237],[1.318,.938,.47,.003]]),n([[-.73,1.31,.61,.18],[-.93,1.02,.81,.19],[-1.04,.737,.725,.17],[-1.043,.457,.656,.12],[-1.132,.279,.538,.001]]),n([[.91,1.11,.61,.08],[1.058,.858,.65,.19],[1.102,.58,.626,.116],[1.227,.437,.57,.01]]),n([[.062,1.38,.799,.08],[.552,1.196,1.037,.211],[.853,.931,.98,.22],[.974,.573,.787,.128],[1.074,.488,.76,.004]]),n([[.066,1.3,.85,.06],[-.28,1.188,1.035,.212],[-.613,.95,1.102,.22],[-.858,.713,.873,.165],[-1.073,.538,.777,.105],[-1.233,.584,.677,.002]]),n([[.38,1.37,.868,.07],[.021,1.193,1.102,.212],[-.518,.963,1.117,.233],[-.748,.709,1.05,.131],[-.748,.427,.966,.003]],.83),n([[-.334,1.27,.931,.117],[-.019,.995,1.138,.177],[.368,.856,1.14,.132],[.616,.664,1.023,.087],[.66,.421,.977,.002]],1.1),n([[.649,1.267,.883,.073],[.36,1.082,1.119,.196],[.11,.891,1.212,.153],[-.298,.737,1.16,.086],[-.549,.493,1.066,.001]],.95),n([[-.051,1.257,1.051,.06],[-.069,.975,1.186,.138],[.089,.751,1.241,.107],[.198,.579,1.201,.073],[.16,.381,1.133,.004]]),n([[.33,1.37,.993,.09],[.5,1.14,1.112,.115],[.813,.954,1.063,.078],[1.009,.782,.894,.003]]),n([[-.93,.941,.867,.043],[-1.21,.74,.79,.053],[-1.32,.76,.63,.001]]),n([[-.34,1.43,.65,.051],[-.502,1.658,.584,.044],[-.471,1.796,.5,.002]]),n([[.61,1.23,.881,.16],[.117,1.38,.974,.117],[-.374,1.235,1.208,.105],[-.716,.96,1.14,.075],[-.756,.813,1.104,.006]]),n([[.62,1.238,.808,.103],[.297,1.18,1.207,.093],[-.207,1.082,1.302,.058],[-.411,.902,1.29,.009]]),n([[.282,1.244,.89,.062],[.413,1.03,1.185,.079],[.639,.85,1.129,.049],[.751,.744,1.095,.004]]),n([[-.292,1.48,.676,.078],[-.632,1.513,.802,.082],[-.959,1.347,.92,.071],[-1.142,1.142,.931,.004]]),n([[-.308,1.13,1.179,.117],[-.537,.96,1.197,.099],[-.717,.839,1.114,.054],[-.94,.761,1.013,.001]]),n([[.16,1.495,.639,.069],[.723,1.504,.793,.088],[.958,1.298,.885,.024],[1.031,1.102,.934,.001]]),n([[.249,.862,1.121,.034],[.344,.659,1.16,.046],[.33,.481,1.093,.022],[.251,.31,1.089,.001]]),t}function Pl(i){let t=Ie(i),e=[];for(let n=0;n<=32;n++){let s=Oe*n/32;e.push([1.416*Math.cos(s),.057+1.683*Math.sin(s),-.168,n<=1||n>=31?.05:.095])}vn(t,on,e,2.25,64,12),vn(t,Qs,e.map(([n,s,r,o])=>[n*1.04,s*1.062,r,o*.7]),3.3,64,12);for(let n of[-1,1]){let s=Ie(t,n*1.243,-.09,.006);s.rotation.set(.086,n*.11,n*.099),ge(s,Ag,.251,.563,.518,0,0,0,.7,36),Ai(s,ss,.443,.015,n*.176,0,0,"x",52).scale.y=1.1;let r=Ie(s,n*.33,.025,0);ge(r,tu,.218,.542,.509,-n*.01,.004,0,.65,36),ge(r,Qs,.225,.522,.488,n*.035,.006,0,.732,44),qe(r,rs,.352,.051,n*.214,.01,0,"x",.352,60),qe(r,tu,.34,.058,n*.224,.01,0,"x",.34,60),qe(r,Qs,.315,.065,n*.237,.01,0,"x",.315,60);for(let o=-1;o<2;o++)Jt(r,Js,.019,.128+.101*(o===0),.041,.008,n*.27,0,.084*o).rotation.x=-.19;qe(r,an,.084,.29,n*.019,.561,0),Jt(r,Qs,.204,.274,.327,.072,n*-.044,.748,-.042),qe(r,an,.054,.024,n*.071,.713,-.044,"x"),ge(r,Zs,.031,.046,.049,n*.171,-.27,.303);for(let o=0;o<4;o++)ge(r,on,.016,.019,.019,n*.148,-.032-o*.05,.433-o*.01,.79,12)}return t}function Cg(i){let e=ge(i,Mg,1.169,1.24,1.09,0,.02,0,.894,84).geometry,n=e.attributes.position;for(let o=0;o<n.count;o++){let a=n.getX(o),l=n.getY(o);n.setX(o,a*(1-.094*Math.max(0,-l-.25))),n.setZ(o,n.getZ(o)*(1+.028*Math.exp(-Math.pow((l+.35)*4,2))))}e.computeVertexNormals();let s=[],r=[];for(let o of[-1,1]){let a=Ie(i,o*.422,-.103,1.054);a.rotation.y=o*.28;let l=Ie(a);ge(l,Tg,.105,.169,.064,0,0,0,1,32),ge(l,Zs,.029,.038,.012,-.033,.074,.055,1,14),ge(l,Kh,.012,.013,.006,.034,-.07,.058,1,12),s.push(l);let c=Ie(i,o*.482,.243,1.02);c.rotation.set(-.1,o*.337,0),vn(c,tr[0],[[-o*.279,-.014,0,.015],[-o*.22,.012,.013,.08],[-o*.07,.049,.031,.089],[o*.125,.071,.042,.071],[o*.246,.026,.016,.043],[o*.315,-.04,-.022,.005]],.71,24),r.push(c),vn(i,tr[1],[[o*.008,-.51,1.02,.002],[o*.09,-.526,1.043,.039],[o*.2,-.534,1.025,.047],[o*.306,-.565,.983,.029],[o*.382,-.624,.916,.001]],.79)}return ge(i,wg,.166,.142,.158,0,-.309,1.101,.92,42),vn(i,Eg,[[-.308,-.636,.955,.004],[-.215,-.685,.949,.019],[-.03,-.718,.945,.025],[.152,-.696,.953,.024],[.319,-.618,.941,.003]],1.22,32),{eyes:s,brows:r}}function Ig(i){ge(i,bg,.506,.634,.49,0,-1.278,-.057,.85);let t=Ie(i,0,-2.15,-.122);ge(t,na,1.835,1.182,.74,0,-.52,0,.8,52),ge(t,Il,1.445,.793,1.097,0,.54,-.401,.82,52);for(let e of[-1,1])ge(t,na,.556,1.026,.66,e*1.554,-.671,.05,.9,38).rotation.z=e*.33,vn(t,na,[[e*.08,.222,.33,.185],[e*.598,.502,.519,.401],[e*.948,.644,.116,.415],[e*.757,.68,-.56,.46],[e*.12,.573,-.62,.464]],.86,42,32),vn(t,Il,[[e*.03,.132,.719,.024],[e*.49,.401,.83,.065],[e*.962,.704,.49,.049],[e*1.21,.731,-.084,.004]]),vn(t,Il,[[e*.955,.129,.557,0],[e*1.212,.031,.439,.066],[e*1.359,-.294,.47,.115],[e*1.637,-.59,.477,.004]]),vn(t,na,[[e*1.177,-.024,.569,0],[e*1.25,-.241,.537,.068],[e*1.452,-.48,.55,.1],[e*1.647,-.754,.62,0]]),Ai(t,an,.069,.015,e*.5,.355,.854),js(t,on,.038,[[e*.51,.357,.833],[e*.47,.29,.962],[e*.483,-.197,.911],[e*.538,-1.014,.793]]);return js(t,Qs,.025,[[1.49,1.62,0],[1.58,1.07,.04],[1.5,.527,.404],[1.21,.073,.71],[1.096,-.5,.776],[1.195,-1.267,.79]])}function Pg(i){let t=Ie(i,-.038,-2.975,1.094);t.rotation.set(-.138,.116,-.044),Jt(t,an,3.44,2.09,.102,.051,0,0,0),Jt(t,Xt(12040385,.24),3.42,2.075,.105,.052,0,0,.009);function e(n,s,r,o,a){let l=Qh(t,r,r,n,s,.068,(c,h)=>{c.translate(h/2,h/2),c.scale(h/200,h/200),c.fillStyle="#fffdf5",c.strokeStyle="#161218",c.lineWidth=9,a(c)});l.rotation.z=o}return e(-1.169,.602,.68,.245,n=>{n.beginPath(),n.arc(0,0,96,0,Oe*2),n.fill(),n.fillStyle="#ffcc27",n.beginPath(),n.arc(0,0,85,0,Oe*2),n.fill(),n.stroke(),n.fillStyle="#161218";for(let s of[-1,1])n.beginPath(),n.ellipse(s*25,-22,9,26,0,0,2*Oe),n.fill();n.beginPath(),n.arc(0,1,51,.3,Oe-.3),n.stroke()}),e(1.092,.64,1.033,-.186,n=>{n.beginPath(),n.roundRect(-97,-43,194,86,19),n.fill(),n.fillStyle="#141214",n.beginPath(),n.roundRect(-90,-36,180,72,13),n.fill(),n.fillStyle="#fff",n.font="bold 35px monospace",n.textAlign="center",n.fillText("@kayden-vs",0,12,164)}),e(-.62,.406,.672,-.19,n=>{n.beginPath(),n.roundRect(-92,-49,184,98,44),n.fill(),n.fillStyle="#168cc7",n.font="italic 1000 98px sans-serif",n.textAlign="center",n.fillText("Go",-4,32,149)}),e(.056,.06,.54,0,n=>{n.fillStyle="#222127",n.font="bold 94px monospace",n.textAlign="center",n.fillText("</>",0,20)}),t}function eu(){let i=new Se,t=Ig(i),e=Pg(i),n=Ie(i),{eyes:s,brows:r}=Cg(n),o=Rg(n),a=Pl(n),l=t.geometry.attributes.position.clone(),c=new D(1.47,-.47,.096),h=c.clone().applyEuler(new Tn(-.135,-.221,-.089)),f=new D;function d(u=0,g=0,v=0,m=0,p=0){let M=Math.pow(Math.max(0,Math.sin(u*1.83-.85)),230);n.rotation.set(-.138+.172*v+.025*Math.sin(u*1.8)+m*.117,-.204+g*.402,-.078-.087*g+.011*Math.sin(u)+m*.036),n.position.y=.034*Math.sin(u*1.6)-m*.044,f.copy(c).applyEuler(n.rotation).sub(h).add(n.position);let E=t.geometry.attributes.position;for(let S=0;S<E.count;S++){let T=1-wi.smoothstep(S/E.count,0,.65);E.setXYZ(S,l.getX(S)+f.x*T,l.getY(S)+f.y*T,l.getZ(S)+f.z*T)}E.needsUpdate=!0,o.rotation.x=m*.048,a.rotation.z=m*.013,s.forEach((S,T)=>{S.scale.y=1-.925*Math.max(M,T===1?p:0),S.position.set(.032+g*.038,-.028*v,0),r[T].position.y=.25+.045*(T===0)+p*.083+Math.sin(u*2.14)*.014})}return d(),{root:i,head:n,screen:e,pose:d}}function ia(i,t,e,n,s,r,o,a=512){let l=null,c;if(typeof document<"u"){let f=document.createElement("canvas");f.width=a,f.height=Math.round(a*e/t),l=new _i(f),l.anisotropy=4,c=f.getContext("2d"),o(c,f.width,f.height,l)}let h=xn(i,Xt(16777215,.12,"PRINT",l),new Gn(t,e),n,s,r);return h.paper=c,h}var Ll=Xt(16316924,1,"METAL");function Pe(i,t,e,n,s,r,o="left"){i.fillStyle=t,i.font=e,i.textAlign=o,i.fillText(n,s,r)}function iu(i){let t=new Se,e=Ie(t,0,-.574,0);Jt(e,an,2.83,3.79,.14,.065),Jt(e,Js,2.796,3.776,.16,.079);for(let n of[!1,!0]){let s=ia(e,2.694,3.681,0,0,n?-.082:.082,(r,o,a,l)=>{r.fillStyle=n?"#fa401b":"#fcf9ef",r.fillRect(0,0,o,a);let c="#131214";if(n)Pe(r,c,"bold 66px sans-serif","What happens",36,143),Pe(r,c,"bold 66px sans-serif","if I run this",36,216),Pe(r,c,"bold 66px sans-serif","twice?",36,289),["I keep coming back to this","question. It\u2019s why I care about","everything from duplicate job","alerts to retries in a payment","system."].forEach((h,f)=>Pe(r,c,"40px sans-serif",h,36,451+f*54)),Pe(r,c,"bold italic 46px sans-serif","\u2014 Rohit",36,822);else{let h=new Image;h.onload=()=>{r.save(),r.beginPath(),r.roundRect(27,151,o-54,563,18),r.clip(),r.drawImage(h,27,124,o-54,(o-54)*h.height/h.width),r.restore(),l.needsUpdate=!0,i()},h.src="assets/studio/rohit.webp",Pe(r,c,"bold italic 58px sans-serif","RR.",30,99),Pe(r,"#ed3316","bold 28px monospace","BACKEND ENGINEER",o-32,89,"right"),Pe(r,c,"bold 78px sans-serif","Rohit Kumar Roy",26,803),Pe(r,c,"32px monospace","JOURNALYST  /  INTERN",32,862),Pe(r,c,"bold 32px monospace","2026",o-29,862,"right")}for(let h=0;h<170;h++)r.fillRect(31+h*4.17,911,1+Math.abs(Math.cos(h*1.367))*2.68,85)},768);n&&(s.rotation.y=Oe)}return Jt(e,ss,.48,.096,.195,.04,0,1.735,0),Jt(e,Ll,.34,.483,.264,.074,0,1.888,.046),qe(e,rs,.085,.14,0,1.827,.159,"z"),Ai(e,Ll,.163,.039,0,2.222,0),Jt(e,Ei,.42,.63,.111,.045,0,2.686,0),Jt(e,an,.468,.103,.193,.031,0,2.914,0),Ai(e,Ll,.24,.046,0,3.11,0),qe(e,rs,.054,.22,0,2.725,0,"z"),Jt(e,an,.485,.152,.19,.03,0,2.523,0),{root:t,card:e}}function su(){let i=new Se,t=Ie(i);Jt(t,on,4.85,3.448,.54,.248,0,0,-.136),Jt(t,Js,4.88,3.477,.46,.196,0,0,.074),Jt(t,ss,4.577,3.14,.24,.115,0,0,.23);let e=[["Go","C++","TS","Py","JS","SQL"],["API","gRPC","Kafka","REST","Proto","{}"],["Pg","SQL","Redis","DB","ORM","Git"],["Test","OTel","CI","AWS","Linux","\u21B5"]],n=[[0,0,0,0,0,0],[1,1,1,1,1,1],[2,2,2,2,2,4],[3,3,4,4,4,4]],s=[],r=Xt(15789281,.285),o=Xt(8486262,.31);e.forEach((c,h)=>c.forEach((f,d)=>{let u=Ie(t,(d-2.5)*.74,(1.5-h)*.75,.388),g=h===0&&!d||h===3&&d===5,v=h===3||d===5,m=g?Ei:v?o:r,p=Jt(u,m,.704,.704,.448,.064),M=p.geometry.attributes.position;for(let S=0;S<M.count;S++){let T=1-.21*(M.getZ(S)+.224);M.setX(S,M.getX(S)*T),M.setY(S,M.getY(S)*T)}p.geometry.computeVertexNormals();let E=ia(u,.576,.567,0,0,.225,(S,T,A)=>{Pe(S,g||v?"#fffcef":"#191817","bold "+(f.length>3?51:f==="\u21B5"?134:87)+"px sans-serif",f,T/2,A*.62,"center")},256);s.push({g:u,cap:p,mat:m,label:f,category:n[h][d]})}));for(let c of[-1,1])for(let h=0;h<10;h++)Jt(t,an,.1,.018,.131,.004,c*2.43,.06*h-.5,.046);let a=Ie(t,-.75,1.73,-.09);Jt(a,an,.45,.15,.24,.049,0,0,0),Jt(a,on,.38,.38,.225,.072,0,.212,0);let l=[[0,.38,0],[.015,.62,.03],[.21,.799,.136]];for(let c=0;c<=120;c++){let h=c*Oe/6;l.push([.265+c*.0114,.716+.15*Math.cos(h),.091+.15*Math.sin(h)])}return l.push([1.83,.862,.091],[2.05,.85,.091]),js(a,Ei,.059,l,258),qe(a,on,.132,.375,2.136,.85,.091,"x"),qe(a,rs,.095,.156,2.391,.85,.091,"x"),Ai(a,an,.115,.023,2.24,.85,.091,"x"),{root:i,body:t,caps:s}}function ru(){let i=new Se,t=Xt(16118255,1,"METAL");for(let[n,s]of[[-1,1.53],[-1,-1.53],[1.24,-.15]])xn(i,t,new xi(.53,.237,28,54),n,s,0);qe(i,t,.238,2.19,-1,0,0,"y",.238,48);let e=new Hn([[-1,1.04,0],[-.878,.39,0],[-.491,.016,0],[.004,-.129,0],[.742,-.15,0]].map(n=>new D(...n)));return xn(i,t,new vi(e,48,.237,32,!1)),{root:i}}var nu="bold 25px monospace";function Lg(i,t,e,n){let s=i.canvas.width,r=i.canvas.height,o=["#fd6934","#bbff5f","#ffcf45","#8bc9ff","#d3a9ff"][t];i.save(),i.translate(s*.5,r*.5),i.beginPath(),i.roundRect(-s/2,-r/2,s,r,46),i.clip(),i.fillStyle="#121518",i.fillRect(-s/2,-r/2,s,r);let a=i.createRadialGradient(0,0,0,0,0,s*.6);a.addColorStop(0,o+"38"),a.addColorStop(1,o+"02"),i.fillStyle=a,i.fillRect(-s/2,-r/2,s,r),i.fillStyle=o+"47";for(let h=-22;h<=22;h++)for(let f=-15;f<=15;f++)i.fillRect(h*17,f*17,1.6,1.6);i.strokeStyle=i.fillStyle=i.shadowColor=o,i.lineWidth=9,Pe(i,o,nu,"RR\u20130"+(t+1),-s/2+29,-r/2+50),Pe(i,o,nu,["GO","GO","PY","GO","GO"][t],s/2-30,-r/2+50,"right"),i.shadowBlur=14;function l(h,f,d,u=!1){i.beginPath(),i.arc(h,f,d,0,Math.PI*2),u?i.fill():i.stroke()}function c(h,f,d,u){i.beginPath(),i.moveTo(h,f),i.lineTo(d,u),i.stroke()}if(i.save(),i.translate(0,-32),t===0){for(let h=-1;h<2;h++){i.beginPath(),i.moveTo(-131,0),i.bezierCurveTo(35,0,-50,h*108,134,h*108),i.lineWidth=5,i.stroke();let f=(e*.48+h*.27+2)%1;l(-131+265*f,h*108*(f*f*(3-2*f)),12,!0),i.lineWidth=10,l(157,h*108,20)}l(-164,0,32),l(-164,0,11,!0)}else if(t===1)for(let h=0;h<12;h++){let f=38*Math.sin(h*1.5+e*1.7)+58-h*12,d=55+39*Math.cos(e*2+h*.75);i.lineWidth=5,c(h*32-176,f-d/2-24,h*32-176,f+d/2+24),i.fillRect(h*32-186,f-d/2,20,d)}else if(t===2){i.lineWidth=4,[40,85,130].forEach(h=>l(0,0,h)),c(-154,0,154,0),c(0,-148,0,148);for(let h=0;h<4;h++)l(Math.cos(h*2)*103,Math.sin(h*1.7)*71,9,!0);i.rotate(e*2),i.lineWidth=8,c(0,0,127,0)}else if(t===3)for(let h=0;h<10;h++)for(let f=0;f<11;f++){let d=f*24-120,u=h*24-107;Math.abs(d)/26+h*.6<9.5&&h>Math.abs(d)/59-.5&&Math.sin(e*3+f+h)>-.84&&i.fillRect(d,u,16,16)}else{i.textAlign="center";for(let h=-2;h<=2;h++){let f="";for(let d=0;d<16;d++)f+="01AB/7F@"[Math.floor(e*5+d*37+h*7+19)%8];Pe(i,o,"bold 35px monospace",h===0?"{ SECRET }":f,0,h*47+5,"center")}}i.restore(),Pe(i,o,"bold 54px monospace",["RELAY","ZARABA","JOBRADAR","SENTINEL-PROXY","CIPHERBIN"][t],0,r*.38,"center"),i.shadowBlur=0,i.fillStyle="#0d101552";for(let h=-r/2;h<r/2;h+=4)i.fillRect(-s/2,h,s,1.4);i.fillStyle="#fffdde0e",i.fillRect(-s/2,Math.sin(e*1.2)*r/2,s,9),n<1&&(i.fillStyle=o+"e3",i.fillRect(-s/2,r*(n-.5),s,10)),i.restore()}function ou(){let i=new Se,t=Xt(15129802,.23),e=Xt(9537404,.17);Jt(i,e,3.535,3.028,1.38,.28,0,.186,-.752),Jt(i,on,3.98,3.455,.35,.146,0,0,-.1),Jt(i,t,4.131,3.54,1.19,.21,0,0,.54),Jt(i,e,3.657,2.79,.31,.15,0,.178,1.003),Jt(i,on,3.451,2.612,.186,.092,0,.178,1.09);let n=ia(i,3.364,2.509,0,.178,1.201,()=>{},768);for(let l of[-1,1]){Jt(i,e,.629,.166,1.206,.08,l*1.396,-1.784,.15);for(let c=0;c<16;c++)Jt(i,on,.035,1.6,.023,.012,l*1.77,.323,-c*.05-.25)}for(let l=0;l<23;l++)Jt(i,ss,.024,.182,.011,.004,.83+l*.044,-1.39,1.136);Jt(i,on,.55,.204,.021,.01,-1.49,-1.39,1.133),Jt(i,Ei,.467,.17,.068,.03,-1.49,-1.39,1.155);for(let l=0;l<2;l++)qe(i,e,.084,.049,-1.036+l*.239,-1.397,1.155,"z");ge(i,Zs,.031,.031,.036,-.517,-1.39,1.135);for(let l=0;l<16;l++)Jt(i,e,1.99,.028,.029,.012,-.437,1.767,.115+.043*l).rotation.x=Oe/2;ia(i,.42,.21,.287,-1.376,1.141,(l,c,h)=>Pe(l,"#2a2221","italic bold 95px sans-serif","RR.",c*.5,h*.76,"center"),256),n.material.defines.DISPLAY=1;let s=-10,r=-1,o=-5;function a(l,c){c!==r&&(r=c,o=l);let h=Math.min(1,(l-o)*3.8);l-s<1/20&&h===1||(Lg(n.paper,c,l,l===0?1:h),n.material.uniforms.art.value.needsUpdate=!0,s=l)}return{root:i,draw:a}}function Dg(){let i=new Se,t=Pl(i);return t.position.y=-.54,{root:i}}var Dl={avatar:eu,computer:ou,badge:iu,keys:su,merge:ru,headset:Dg};var au=Uint8Array.fromBase64("AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAEAAQEBAQEAAAEAAAACAAAAAAIBAAAAAAEAAAEAAQMBAAAAAAAAAAAAAQEAAQEBAQABAAECAgAAAAAAAAEBAAEAAQEAAAABAgIAAAACAAAAAAABAAAAAQIAAAECAAQBAQIBAgABAAAAAAEAAQAAAAABAAEABAIAAgAEAgIBAAAAAAAAAAEAAAAAAAIBAQEBAQABAAIAAAAAAAAAAAAAAAABAQAAAAEAAQECAQABAAEAAQAAAQEAAQAAAgAAAAECAQEAAAEAAAAAAAAAAAEAAAEAAgAAAAACAAEAAAECAAAAAAABAAAAAAMAAQAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAQEBAQAAAAAAAQEAAAAAAAECAQAAAAIBAAAAAQAAAAEAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAABAAEBAQAAAAAAAAAAAAABAQAAAQEAAQEAAAAAAAEAAAEAAAAAAAAAAAEBAAABAAAAAAEBAQEBAAABAAAAAAEBAAEAAAIBAAAAAAECAQABAQEAAQEBAAAAAAAAAAAAAAAAAAABAAABAAAAAQEBAAABAQICAgICAQEAAAABAgAAAQABAAEBAQAAAAAAAQAAAAAAAQAAAAEAAAECAAACAQEAAgABAQIAAQEAAAAAAAEAAAEAAAABAAEBAAABAQEBAAABAAEAAAAAAAIAAQEBAwICAgAAAwACAQAAAAAAAAAAAAAAAAICAAAAAQAEAQICAQABAAABAAAAAAEBAAAAAQIAAAEAAAAAAAMCAgIFAgEAAAAAAAEBAAAAAQIAAwMDBAECAgAAAAEDAQAAAAABAQEAAAABAQAAAgABAgAHCQwFBQcFBAACAQAAAQAAAAAAAgACCAoJCAUCAQIAAgIBAAAAAAABAAAAAAABAgIBAQEDB3LFxse2KA0DAQEAAAIAAAAAAQACDTupurWoeBIFAAMBAgACAQEAAAAAAwAAAAACAQAGCR1y2trb2t/WxzcIAAAAAAIBAQAAAC25zNbB3dvT0sxLCAEEAgABAAEBAAAAAgEBAAADD0vQ1NpKJR6I29rNupQQAgAABAABAAGdu7Gy120bHVnX2tnEFgUBAgEAAQEBAAAAAQADBA3L3uLVSggCBgIFV8i8n4c3EkCHZSs6i7ecrkMECQUEAgct3uDPKgQCAQEAAgEBAQAAAQAp0uHbNwkIBAcDAAECNLObhHRhX01RT3uGi50jBwMGAgYABggHWOLSOQcIBgMDAwEABAIDRtjgYAcGAwQDAgAEAgAAjZR6cWJWYk5bY3NwYAEDAQABBAMEAAUALuTbnw4LAwMBBAMGB6nT3SoAAAgAAwEFAAEAAAMcgmtaRj9ANS5BS1YQAAAFAgQDAgADBQUCxOXbvmMUDw0MEFm61uPUBwEDBgEBAAMDAAECAQJ1YlVLNjMvKjU5PgMAAAABAQABAwQAAgMP7Ovk0cjAtL7D1N/r7gwEAgMBAwACAgECAgEAAWtZTTstJCceHitBAQACAAICAQABAQIABQLs7uvl29za2uDk6/LxAgQDAgIAAgECAAACAAMFZVpFPCkoHyEkLT8CAgAAAAACAwACAAAABPL59fTw7u7s9PX09e0GBQEBAQEBAgEBAQEBAwdqW0k6LyonIiY3QQQDAQECAAECAgECAwIN9fr7+vb09Pb2+fn59BECAgECAgIBAAIBAAIEFnxmVUIzMzApLDtYDAECAAIAAAEBAQMEAhX5+/z7+/j2+Pj6+/r3FAUBAwACAQEAAAABAQB5gHZrVkk3Njw5RF5fAAEBAQICAQIEAQMCY/r9/f38/Pj5+vz8+/lfBQEDAQMBAAEDAAAACYiGe3BqZVFOSUdYankSAwABAgIAAAMCAw3o/f7+/v79/Pv8/f38++cIBQEDAAAAAwAAAQaNnZWBdnJvaWpkZXODlYIAAQAAAAAEAAAFR/b8/v/////9/f7+/v389FMIAgMCAAYDAAAFQsK4opOKhHhydHV+hI+amlgAAgMCAwACBRff+Pz+///////+/////v756RwGBQMGAAcGBp7OzcW+s6CTjImJf4iOmaCpvZULCgYCAwk54/f5/P7//////////////v314D4OBwBRar3N3dnPy8jDs7CwppqbnaOts8HQys+3XlCT1OX1+/z9/v/////////////+/vru5disUeTq6Ozp4uDb0c3Gw8HAt7i7v8fM2d3k39/i5+ry+vv8/f7///////////////7++/r48+zk9PLz9e7r5+Lg3NfNzMvMyszP1tre5+vw8u/z9fn7/Pz9//////////////////78+/r6+PT9/fn19PLw7efl4N/e3d7e2drg4+bt9Pf5+vr8/v7///////////////////////7+/v39/f39/Pz6+fTy8e/t5+fm5ufo6u3v8PL4+vr8/f7////////////////////////////+/v79/v79/fz8+/r59fTz8/Lz8/Dw8/T19vj5/P39/v7//////////////////////////////v7///7+/v39/fz8+/v7+/j4+Pn5+vv8/Pz9/f3////////////////////////////////////////+/v7+/v7+/v7+/v7+/v7+/v7+/v7///////////////////////////////////////////////////////////////////////////////////////////////////////////8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwEBAQMCAgIBAQEBAQEBAQECAgICAgMDAwMEBAQEBAQEBQUFBQUFBQUFBQUFBQQEBAQEBAQBBQUEBAMCAQAAAAAAAAAAAAABAQIAAAABAgICAgUGBgsSFRYlIzMrGBgXFxALCgcGBgYGBQUIBQQCAwMBAQABAQEBAAABAgEDAgECAgIAAgcMIlh3fIWIgoyJipKIkY+FiIdta2pEHw8JCCYKCQUEAwIBAQEAAQAAAAACAwMBAAAEBAAOLHKBhpudp6+wsrKvsKiop6empZyXlXp4cGImbl9IFgsEAwIBAgEBAQABAgABAwUEAgsPSG5+mqOosrq7tri9vr/AwLWwtrWzqaegnpuKeW54c2peWBoKBQIBAQAAAQABAQQEBQ4fTGJthZSmrLW9wMLEycvGx8fHzcvJyMe8srCspKGYeJKDiXJ0aWMXAwMCAgMCAQACAgcYVmB1eY2WqLO8vsjLzdrY2tvb1tzd3dvQzszKx7yzsauSrJGgmI2Mi3VJBQAAAQICAwUWVl9ofoeEmKSquMjOz9nm5+nj4uPo5eTj4uDW09HOyr7Btqy6rqukpKWlo5d6EQUHAwQJLHeEiYiSj5mzuLzNzNXm6Ovt7u/v7e7r6+rp5+jm2NXY2cvFuszDvreuu7u7srGfaxMOGHGPmZ2gnZmxqrvC1dfg6ezv8fLz9Pj48/Pw8O/y8/Hl5eLg3dXM4tTN0NjXysK6trOpn4uXqKimrrO1sba5zNTc4uru8fT29/j4+/v7+Pb19Pj49vHr6ebj3eLo4t7h5OQoBwUUysLIusK+rQ4HBy3EwrvM2Orw8PT3+Pr7/P39/f37+vr8/Pz7+fHv7ezk6O/q5+7svgUCBAEE1dXZ1M0IAwQFCbPa5uLi7/T3+fr8/f7+///+/v79/P7+/v39+PXz8evv8/L38vAfAgADAQAQ19rkGQACAgILJ83j7PD5+vz+/v/////////////+///////++vj29PP49ff28QkBAwEAAQXZ5NoDAAQAAwYO2ODj+Pn8/v/////////////////////////8+/v3+Pbz8O7KCAICAQECAM7YyQQAAQEAAwrA3e7v+Pz+///////////////////////////++vf28uzk4OAeAwECAgIBbcuBAAACAgIDEtTa4Ovz+f39/v///////////////////////v359/Ll3MJ3PjQCAwEAAgBUq1oBAgIAAgg8OHbA1uTz+Pv9///////////////////////++/bz5dQzEQMDBwcCAQIEAV6aXwMAAwAAAgQJCQYw3ODv+Pr//f7//////////////////fz58ubUvAsCBgUFAwECAgAESG1KAwAAAAEAAAUFAQ221ejw8/r8/f7//////////////v37+PXt17waCAIAAwMAAAMBAAISEhMBAAEBAgIDAgMDBhjI1uvv9/r8/f7//////////v38+/b17dLHGgsEAAABAgEBAgACBQUGAQAAAAAABQICAAABCbbQ4+7y9vn7/P3+/v7+/v37+vj48ufhzMALBAIBAAMAAgMAAQAAAgABAgEBAQAAAQECAgIAocPQ6e3z9vj5+vv7/Pv7+vj39fHo4dTHmwQFAQEBAAEAAgABAgMAAQMCAgABAAEBAwIAAAAeusTY6O7x9Pb29/f49/f29PPw7OPcz7sgBQMBAAMAAAEBAwQCAQEAAAABAQACAgABAwEAAAWju8zf4+rt7/Hy8/Pz8vHw7uvj2869qQgDAgABAQIAAAABAAABAgAAAAADAgECAAECAAMDAzG3x9Le5efp6uvt7u7t7Ovo4NzSxrMzAwIBAgEAAAEBAAAAAAAAAAEBAAAAAAAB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AwAAAgACDBd4uLjE19vd4+Tn5t7a1se2HQoDAwMCAQABAQABAQAAAAAAAQEACHaOtcPP3Oru7u7r7e/o4NvVxEUOBQECAQEAAQEAAAABAQAAAAABO2aHpMnc5O/x8/Pz9vjz7efj3M5jCwQDAAMBAQAAAAEAAAAAAAAGRE5nhL/b6/b19vf3/Pz79u7s6OLTIQUIAAEAAgIAAQIAAAECAgUuIDxZhbvY7Pf5+Pn6/f38/v348erlzRcGBQECAwAAAgABAAEBAQgXJTFUj7rf8vv9+/v7/v7+///6+PXv5IgIAgIDAAABAAEBAAABAhEzKzxppNHm9Pz9/Pz8/v/////++ffz7+cZBAMAAAABAQAAAAAAAy45OlqButrw+v3+/v39/////////Pz5+PNyAwIDAQAAAAEAAQECCkxMUHeezOP2/f7+/v7+//////////38+/boGgMDAQMCAQICAgAFYFdoaoaz2e75/v////////////////79/PvvtgkCAgIAAgABBgpKhH6CiJnG3O/6/v/////////////////+/v316kcGBQIAAAIKDlaSmJ2ep7rQ5vD7/v/////////////////////88+SDEAIBAo+urq2so6+3wNLf6/P9///////////////////////8+vXl0cOQj9PQx8vBxsnG0eDo9Pn8//r69Pn4+Pj5+fr7/P3+///+/Pj17uXW0+Tj4eDT1NTW2uTq7vPz8vH29fX19fX2+vv7/P3+///9+/f08u/r5Onn5N/h3d/j3+bs8Pb29fTz8vHx8vPu8PX3+Pj4+Pb49fHy8O7r6eno6OLk5Ofr7/Hz9/n49/Xz8vHx8fLz9ff4+Pj59/bz8Ozo5+Tu6eTm6+zt7/H19/j4+fn29vX08/Pz8/P09fb3+Pj49/b18O3q6Obl5O7u7u/x8/T19vb39/j4+Pj49/f39/j4+Pj49/f29vX19PPy8e/v7vf39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39wAAAAIDAAAAAQICAQEBAQAAAAABAAABAAEBAAEBAQEAAQABBAMAAAAAAQIAAAMAAAEBAQAAAQEAAAAAAAABAAEBAQADAgAAAAQBAgcEAwAAAgEAAAEAAAAAAAABAAEAAAEBAAQDBQAABgELBwcDAAACAAEAAQAAAAAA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ycLJwsLCwt3C3d3d3e7d7u709+T37uTk7snu3snJ3sLe1sLC1t3W593d5+7n8u73+u769O7u9N70697e69br5NbW5Ofk7ufn7vLu9PLV3N/c6N/f6OLo5uLi5sjm1MjI1MzU3szM3sje18jc5Ojk7Ojo7Obs4Obm4NTg2tTU2t7a6N7e6Nfo3Nfk5Ozk7Ozs7ODs4ODg4Nrg2tra2uja6Ojo6Nzo3Nzk5Ozk4uzs4uDizuDgztrOxdraxejF1ujo1tzW19zk3eLd1+Li187XwM7OwMXAr8XFr9avwdbWwdfBydf6/vT+/PT0/Ov89evr9eT18OTk8O7w+O7u+PT4+/T+//z///z8//X//vX1/vD+/fDw/fj9//j4//v///v/tv+2vv//vv6+0f7+0f3Rr/39r/+vpP//pP+kpP+2xL7E0L6+0NHQ3NHR3K/cua+vuaS5tqSktqS2sqTE1dDV39DQ39zf4tzc4rniyLm5yLbIzLa2zLLMyLLP0LnQtbm5tZq1i5qai6iLnqionseez8fHz+PP6OPQy7XLrrW1rouugIuLgJ6AnZ6enc+dx8/Px+jH6ejLp66nj66uj4CPcICAcJ1wrZ2drcetxcfHxenFzumntY+1qo+PqnCqjXBwja2Nv62tv8W/z8XFz87P1861yarJwaqqwY3Br42Nr7+vwL+/wM/A18/P19fX3df0+/L7+vLy+u769+7u9+739+7u9+L35eLi5c/l0M/7//r///r6//f/9/f39/f39/f39+X34uXl4tDiy9D/rP+sr///r/evr/f3r/evr/f3r+KvsOLisMuwn8usta+1va+vva+9yq+vyq/Kyq+vyrDKxLCwxJ/Eup+1yL3I172918rX3MrK3Mrc3MrK3MTc1cTE1brVxrre4erh9urq9vP2/PPz/PP8/PPz/Pf8/vf3/vr+/vrh5fbl+Pb2+Pz4//z8//z///z8//7///7+//7///7lzvjOzvj4zv/Ow///w//Dw///w//Dtv//tv+2tv/O187X287O28Pb1sPD1sPW1sPD1rbWyLa2yLbIxLbX3dvd5Nvb5Nbk5NbW5Nbk5NbW5Mjk3MjI3MTc1cTe6sfq1sfH1qjWtaiotZq1q5qaq7mry7m5y8/L4s/q89bz5NbW5LXkybW1yavJwqurwsvC3cvL3eLd7uLz8+Tz5OTk5MnkycnJycLJwsLCwt3C3d3d3e7d7u7z9+T37uTk7snu3snJ3sLe1sLC1t3W593d5+7n8u73+u769O7u9N70697e69br5NbW5Ofk7ufn7vLu9PLV3N/c6N/f6OXo5uXl5sjm1MjI1MzU3szM3sje18jc5Ojk7Ojo7Obs4Obm4NTg2tTU2t7a6N7e6Nfo3Nfk5Ozk7Ozs7ODs4ODg4Nrg2tra2uja6Ojo6Nzo3Nzk5Ozk4+zs4+DjzuDgztrOxdraxejF1ejo1dzV1dzk3ePd1+Pj187Xxc7OxcXFq8XFq9Wru9XVu9W7xtX6/vT+/PT0/Ov89evr9eT18OTk8O7w+O7u+PT4+/T+//z///z8//X//vX1/vD+/vDw/vj+//j4//v///v/tv+2vv//vv6+0f7+0f7RuP7+uP+4r///r/+vrP+2xL7E0L6+0NHQ3NHR3Ljcubi4ua+5uK+vuKy4tazE1dDV39DQ39zf5dzc5bnlyLm5yLjIzLi4zLXMyLXP0LnQtbm5tZq1i5qai6iLnqionseeyMfHyN7I4d7Qy7XLrrW1rouufYuLfZ59nZ6encidx8jIx+HH5eHLn66fj66uj32PcH19cJ1wrZ2drcetxcfHxeXFzuWfuo+6pY+PpXCljXBwja2Nv62tv8W/1cXF1c7V1866xqXGu6Wlu427q42Nq7+rxb+/xdXF19XV19fX3df+/v7+/v7+/v7+/v7+/v7+/f39/f7+/f7+/v7+/v7+/v7+//7+/v///v////7//////v7+//7+/v///v7///7+AQAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEAAQEBAQEBAAEBAQAAAQEBAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAAAAAAAAAAAAAQEBAQEBAQEAAQEBAQEBAAAAAAEAAAAAAAEBAQEAAAABAQEBAAABAAAAAAAAAAAAAAAAAQAAAAEBAgAAAAAAAQEBAAEAAAAAAQAAAAAAAQEAAAAAAAABAQEAAQEBAAECAgAAAAAAAAAAAAAAAQEBAAAAAQIBAAABAAEAAAABAAABAgEAAAAAAAABAQAAAAABAQIAAQEBAAAAAAAAAAEAAAAAAAAAAQECAQIBAQEBAQIBAAAAAQACAQABAQEAAAEBAAAAAAAAAAEBAAEBAQEBAQEBAQEAAAAAAAEAAAABAQEAAAEAAAAAAQAAAgEBAQEBAQEBAAABAQECAQEBAgABAAEAAgEBAQAAAAEAAAIBAAAAAQEBAAEAAAAAAAEBAQEBAQEAAAABAAABAAABAQAAAQICAQEAAQEAAAEBAAACAAABAQAAAAEBAQAAAgEAAAABAQEAAAEAAQAAAAAAAAABAAAAAgABAAAAAQIBAAEBAgIAAQEAAAEAAAEBAQEAAAAAAQEBAAEBAQECAAAAAQAAAQEAAAEAAAEAAQABAAEAAQEAAAAAAQABAQECAQEAAAEBAQEAAAECAQECAQEAAAAAAAAAAQEAAQABAAAAAAABAAECAgEBAQAAAAEAAAEBAQECAQEBAQABAQEAAAAAAQEBAQIBAAAAAQAAAAEAAAACAgIAAQAAAgICAAAAAAAAAAABAgEBAAABAAABAAABAAABAQEBAAIAAAEAAQAAAQAAAQAAAQEAAAEAAQEBAgAAAQEAAAAAAQEAAAEBAAAAAAABAQEBAgABAgEBAQEBAAAAAAECAQEAAAABAAEAAAEAAAAAAAEAAAEAAAAAAQAAAQEBAAAAAQEAAAECAAAAAQAAAAABAAABAQEBAQEBAgEBAAAAAQEBAQECAQIBAgAAAQEAAAAAAAECAQEBAAAAAAEBAQIDAwEAAAAAAQAAAQEAAAAAAQIAAQAAAAABAAEAAQEBAQEAAAEBAQACAAAAAAEAAQEAAQACAQIAAQEBAAABAAEAAQABAgAAAAECAgAAAQIAAQEBAAECAgECAQEAAAABAQIAAQEBAAAAAQEBAAAAAAABAAICAAAAAQAAAAIAAQABAAAAAAABAAEAAAEAAQIAAAAAAAEBAgAAAQEDAQAAAAECAAEBAQAAAAEAAAEBAQEAAAAAAAEAAQAAAQECAQEAAQAAAQIAAAEAAQACAAAAAQEAAAABAAEBAAEAAAIBAgABAQECAAEAAAIAAQAAAgAAAQEBAgAAAAACAAEAAAEAAQEBAgABAQEAAgIAAAABAAAAAQEBAgMDAwMAAAMAAwICAQIAAgABAQABAQAAAQECAAABAQIAAAABAQEDAwAAAQIBAAAAAgIAAQEAAAAAAAACAAEBAAABAAEBAQEBAQAAAAEBAAIAAQABAgMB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09OkYykNAggqb6XR3tmmZCgIAgU4fa/X5d+rZykKAwM2h7vc+OayazMIAARCisTu+uizaywHBAlBj9bv++OzbCwJAQZMntzz++O0bC0MAw1NqN30++KzZi0KBA1Wqt/0+uKzay0EAg9dt+P3+eCxYyICBBZew+v+99yoXyADBQ1pxuz+9tueYCAEAxNjyO399dqmXiABBBRvyvH99NakXR4HBBVhzPL88tSiWx0HBhZqyfL678+VUhsFAx9mzPD15sqPTRoDACJ9zu3058aMQhcAACV2yOzy5cWJShUAASdvuuzx48N4ORMAByp0xOrx4sBzLg0BAy1vuOTx2qFfIQwCDjOEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIWOj5GSk5SVlZWVlZWUk5KRiYiHhXFkYko/PjU9PC0lLjU2QkNET2B0hIOOkZSWnJ6goqKjoqKhn52bmZCNiod8QS4sIhoYFhUVFRUWFxocO0FNWoOCj5SdoaWoqqytrq6tq6mmop+bkY2IWTApHxcUEQ8NDA0ODA4QFx0gOWCCi5Gcoqitsb63wcPDw8G2r6uln5aQilwnHBYTEAsHBQQFCAoJERATHCNei4KToaivtcPHy83Ozs3LyL24rKWek4NSJBgTDwoIBgUAAQIHBwcKEhcdUIKClaWuv8bM0NXX2NjX1dbNyLmqopePSSQUDw0HBwQEBQsHBQQEBw0UHDiCgqCqvcbO1tvf4OHj4+Hf1dDDt6acj0AcFAoJAwABBAMAAwMEAAMJExs2goSTscLM2N7j5+jq6+vv5t3X0MKxoJFBFAsHBQQGAgUCAgIFBgYIDBQeP4SKl7zO19/m6+3w8fb29erl39fJv6WTQRgNBQcIBAQDAQABAgUABA8OGzeKjqXB093n8PT29/r6+vf18OXe08ewnEAXCAgHAgAAAAEEAQMCBQIFDhk5jpG0zdnm7fX4+vz9/f39/PXr49nNuJ80FgwBCAACAAIBAAIAAgYDAw8bO5GevNHd6vH5/P3+/v////789Ofe0r2iNRkNBwIAAAMBAgACAQAABwYNGUmeq7/T5e34+/3+/////////fPr4dXApEwZDAYCBQUAAAIAAAECBQUGDBdKq7TD3Ofw+Pz9/v////////727OLXyqViFwwIAwQDAwEBAwACBgUICgodVbS4xd7o8fj8/f7+/v/////+9u3k0suvfiIJCwsGBQECAwIBAQACBgURHXC4u8fe6fL4+/z8/P3+/v///fXt3tLFuZUqFAwCCQIBAAIEAAUDBQYJFih9u73J3ujw9fj5+vr7/f38/Pry5tzRxbmYNhkIAAUFBQYFAQICBQUKERkukb29yN3m7fH09fb3+Pf29ffz6eLZzsO4mkIdCwQDBgAABgEEBAkIAwsbSqK9vsja4uPp7fDy8vLy8fDt6eTd1cvAtp1cMxMIBwkEAgUFCQkDBgwOKV6bvrbI197k4+fq6+zt7Ovq5eLd18/GvbSfgj8VEg0LCwkKCQAACg0TGj2Bpra2xs7a39zg4uTl5ubl497a1tDJwru4qZZQMR4XEg8ODwsHBQsXHDJkjJ+2tcTM1NnW2dvd3t7e3dvV0s/Jw723saqWbF8sJhsYGBMSDA8THDdNe5mhtbPCycvTztHT1dbW1dXPzcrHw765tK6qkox8W0IsKiogICEgMzxofIOTrrOzt8PGytDKy8zLzMzGxsTCwL25tbG0rqaSjYB8aWhUW1JbXWF0iY2Rlq6zs7W4wsTGyMHCwsO9vby7uri2u7G2tK6in52aj46NjIuLjJSNj5qdoKWts7KztLW3vrq6u7u8s7u7u7q5uLe2tbOyq6SjoqGgn5+enp6fn6Cho6SssbKxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxM2Sq5P722rN4MhAIPG258f3tz6VuMw4OOHi16/3tz6VtIAsPOXm16/3tzqViHwsPOXm+7P3px5tiHwgPOYG38f3pvpFYGQkQOHe98frivpBOGQcQSn/A8frhvY9YEQUUQHzF9fngvI5NDwMTSn6+8vjeuYxKDQUWSn648/jeuYtEDQMUR3647fjduINIDQMaR3647fjdt4NDDQQbR3697fjct4JDDQUbSH+97fjcs4JDDAQZSIW97fjds39DDAIZSIC+7fjeuH9DDAIZSoC+7fjeuYdMDAIZRoC+7fjeuYtNDQIZSYG58vjeuohNDQIZSYHC8/jeuoxNDAEcSYvC8/jfu4xNDAAcSX7C8fjfu41TDAAbSYfC8fjgu41NDAIYSn7A7/nduY5TFAMcSn6/7vbfuoxLEwMYSn227fngu41REwEXOH227PngvI1RCgEROHW75/fhvI0+EgMRM2uu4vjhvIk9EQYRNWym4/ngu4hHBgYSNmWf3vjdsYA6BgYUKlme3vbZqnAzCgMUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAICAQEBAAAAAAAAAQEBAQIDAQABAQICAwMBAQAAAAADAwMEBAQEAgICAgEBAQAAAgIBAAABAAIBAAABAAABAAEBAQIEAwIAAAEAAAABAgMEBQYFBQQGBgQDAgMBAAAAAwEBBAEBAgAAAQAAAAABAQAAAAEBAgABAgEBAgIEBggKCAwNBQYDAwQDBAIAAwIBAwMDAAABAAACAgEBAAABAAECAQMBAQACAAACAwQHBwcNFi1Kgn2KRSoTCwgDAgEEAgMCAQACAQEAAAABAQIAAAEBAAEBAAAAAgACAwMDAw8cyO709fX29vX087MoBQQFAgICAgABAAACAAABAQEAAAEAAgEAAQACAgIAAgIEBxer6vT5+vr5+vr6+Pf182sPAwMGAgQAAAACAgEAAgEBAAEAAAAAAwAAAQEAAQMBBRbd7PP6+/7+///9/fz7+vXwthMDBAQDAgACAAABAAABAAEBAgABAAACAQACAQECAArP4/L4/P7///////7+/v379uWuDQMDAgEBAAAAAQMDAAABAgAAAQEAAAEAAQAFAACdwyTA9v7/////////////97sqwYsEAgABAwABAQEAAQAAAAIAAAECAQAAAAEAAwAAEggJJvb9///////////+/fYxBQoMBAABAAAAAQICAAIBAAEBAQAAAAAAAQAAAQEBAwQFBBzz/v///////////vz1JAQDBgMBAQEBAgEBAAAAAAAAAQAAAAADAAEBAgEBAAMCAgM38f3////////////+8TMDAgMBAQEEAAAAAQABAQIBAAABAQIBAQEAAAADAgEAAQIEsPj9//////////////etCAIBAQEABAACAAIBAAAAAAABAAABAAAAAQAAAwIAAQIDDNL4/v7+/v////7////50gsFAQMAAQIBAQEAAAIAAAEAAAEBAQEBAAABAAEBAwAAAQ3k9f39/v7+/f39/f///O0OAwIBAQAAAgABAAABAQEAAAEAAAEAAQABAAABAQICRwI46/b4+f39/Pz8/Pz+/vvxPQRWAAADAAABAAAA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BXbecQsDAAUbXwMFBnneag0DAQQiNwQEA3HYaxIDBAhDSgMKAmjYZBIDBAhsPgUGAnDQURoCAwtqOgcGBVfBTA4DARN6NgcGDD7BQQwAARl/KwYGDEi8QAUEABt7LwgGDE66PQUEAh1wIwcFCES+NwkACB5dAwgGCEG5QAwBBC5NAwcHDES/TgsFBChbFwsDCy7FVhIABSVlEQECCjTBVhoAAQQCAgUGEBhVVQ0CAgEBAwAFAgsHAAAAAAICAAICAwEDAwUCAQIBAwEBAgIBAAMBAgABAQICAwMCAwEAAAECAQEBAwQCAwMCAgADAwEDAQUBAAIEAwADAwECAwMABAIAAwEAAAMEBQYDAAEFAgAEAQYEDSR/JAYFAyFcDyRZvOPTTQYFABcXDyDM7PjTSQkFBAcFCAnB+PvMSQYGAg8JDRW7+P/QTAUDABNYpJXr/P/WSgUBABRr4un4/f/SSQsCAQN97Pj//f/SUgcBAQiE7/r////SWwYAAhJ66/z////ZWgQAAxB66v39///gaQQABAx36vj////gcgQAAw176f3//f/mcQQCBQl86ff////meQYCCAlw5Pf////mdAoEBh1+6Pv+///ocwQDBBKF6vr+///ocwQBBSCA7vz9///pgggABSCP7v39/v/tgQkDBByO8P3////tgAkDBCeW8fv////xiQ4DBC2g+//9///xkA4GCiyf+P/////xkAcDByqt/P3////xiAYCBiqx/P/////xiQkDCTey+//////viQkBDT6y+//////viQcACEK3/P/////vjwcECTS3/P/////ujwwGCTO1/f/////uig0GBzKt+v/////zgQgIDTS2/P/////wgg8EDjS1/P/////vggsEDCiu/P/////viw0EBzax+//////xiwwEATix+//////xiw0HBjix+v/////xkQ4CBSKi9v7////xkRMEBh2Z+f7////xkRQGBxmc9f7////xhAwCASOc8vv////xgQ4DAR+R9fz+///vgQ0CBBGG9f3+///weQsDAxSI7Pz////rcAQDBhSE8fz////lbAYDBByD8fz9///dbQYDAyCQ8f/////cbggFAByQ7/z////cZQYEARyI7Pz8/v/RUwUGASah8vj9/v/VTgYDAh2P4/L6/P/VRQcEASJ3nKnn/P7WRQUEARgPAgi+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DhQQR9n2+/7///////31+//////+/fvoYhIUEAUKBgsMBgMEBQUCAwMKBAgMDxISbOH5/f//////+/WX3fz//////vz5jBoYFA8QBgoHAQMEBAIBAgcECAUPBwoRePT+///////93ZcxT9r9//////77wyEXEwgQCAQCBQEDAwEAAgQCCQsMFAwY3Pv////////cWDHBTUjd/P/////88zkTFA8GCwMFAQECAgABBQMDCQoKExsz5Pv//////u1ZUsH65Gxw6P7////9+VweFw0IBwMEAAIBAgACAgMDBgkPESNe7/v/////5HJv5frc/9Elg/P////++rooHBEHBwUGAQACAgACAAUEBgwSHSi57/3////8ZCrW/dyr7ecrPez//////d82HBcHBwMFAQMCAgEBAQMFAQwOGzTE8vv////rMCzX3avE/Mgof/r//////bEgGxIHBwIDAgMCAwMCAQILAA0NGSWe8vr+///0gDbZ/cTx80mM7f3////++WEmFhMJCwIEAwMAAwIAAQELAwsGGCk77fr9////7ZN09vGYW17u/f/////94CoUEAgPBwQDAAMBAwEAAQQKCQoIFRMs1/j8/f///+uBVpguiOn8/v/////+qiIWCQwLBwUEBAEEAwAAAQUJBA8SDBAXrfX5+/7///zslC7P6Pr//////v79bhwUDBAHCAgDAwIDBAMDBAUEBQgOCQ0RY/D2+fv+////7c/5+/3//v7+/f3oUhUSDBAHAAsLBgQBAwMICQYGCAsIEg4ZTtvv9vj9/v7///n+/v7+/f39/PrJPggGCBEQBQUKCAkJCgwGBAoGDwkJDA4RPbTq8fX7/P3+/v78/Pz7+vj4+fGxNRQTEQoOCQgOBwUJBgcFBw0LCgoRCBAcQLTk6/Dz+fv7/Pz4+Pj39fPv7eqtMhcODhAMEhEQCwcFBQYEBw8OBxAXCRQcR6Dc4+nt9Pb3+Pjy8vHw7uvo49+hSSARFBATEQwTEQ4QEBAOEBQNEBQWDRIfQZ7E1t3i5u/x8vLo6Ofm5OLf2MSUSygWHhcWFBYSFhYXFRcZFxsPEhcXFBMfVqPFztPX2+Xn6Ojc3Nvb2dfSzbKhVyooJxwZHB8cIh0aGRoiIBgXGSMjIC4uaaC4w8nMz9Hb3NzGys7LzcXGwbqmf1dRNjgoMTI0IzAwJzMgODQnOUZBM19LeJivsMHCwcLFxsZ9fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX0yLC0lKSkkIhseGRkdHR8eHSAaFRgYFyYgHSQjKSk2LCohHiYmIx0cHBwaHyEgIyoTGBkWFxQcJCMkJTky2trV1MbGxcO9tL6+tr25u7S1tbq0vLy8wMLOz9fY19fW08jHzMTIwcLCy8vLysjJu8S9vb2+v9LM2drb2gQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAsLCwsJBgMDAwMDBAQEBAQEBAQEBAUFCAgICAgICAgICAgICAgICAgKCgoKCgsLCwsLCgoKCgoKDQ0NDQsCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLq7O7s7Ozq7PHs6eno4+jo7eXq6vLo7e3v7Orq6+Xt5+3w8PDs8fHp6u7s5+3t6/Dn6u/o8uLw7O7q6urqNywwJSkpJCIbIR4dHR0fHh0nKBUYGBciICskIy4pNSwmISYmJikiHBwcICYhICMqKCAZGhspIyglJCw5N9rg2NTSzcXDwr6+vr29vLu8ubq6u7zAycrN0tnX2NfX2N3X09PT0tDQy8vQ0NDIycjEysvMy9XW2dna4doEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQMCwsJCQYGAwMDBAQEBAQEBAQEBAUFBQgICAgICAgICAgICAgICAgICgoKCgoLCwsLCwsKCgoKCg0NDQ0MOTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5+f/99/7//fr7//n9+/39+fz1/fP59vn79vr8+Pj/+/n/++/7/fn9/P/5/P7+9//+7/r/9P329/v9+f3/+RYSFBYWHAsVFBgSFxcdFxcWFRETGBgXEBMdFxUUDhEXGhoWGA8LHRYVFR8cFRUcEQ4TGRYXFBYSGBERGRbT1tXU0s3Fw8LCvr69vby7uLW6usLHxMHExcvV19LX0N3M0tPM087T0sfLy8PQyMnIyb3S1MvL09bNyNXTBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEDAkFCQUGAwMDAwQEBAQEBAQEBAQFBQUICAgICAgICAgICAYICAgICAoKCggICAgLCwgLCgoKCgoKCg0MDP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8+HCUcBCUlBC0EBS0tBToFLzocHAQcBQQEBQUFBQUFBS8FLy8cOwU7LwUFLwUvKAUFKC8oPy/S4t7i/97e/+T//+Tk/8z/2czi5v/m/////////////9n/5Nnm2f/Z3P//3P/c4P//4OTg2+TS3pHejpGRjoeOhoeHhjqGLTre5I7kjo6OjoaOhoaGhi2GJS3kzI7Mi46Oi4aLhoaGhiWGPiXb4InggYmJgYCBgYCAgTuBLzvg3IHcjIGBjIGMjIGBjC+MKC/c2YzZkYyMkYyRkYyMkSiRPyjM2YvZfIuLfIZ8coaGcj5yHD7Z5HzkgHx8gHKAd3Jydxx3HBzk24DbiYCAiXeJgHd3gByAOxw6L4cve4eHe5F7k5GRk9KT4tIvL3svk3t7k5OTk5OTk+KT5uIvP5M/kZOTkZORkZOTkeaR2eY5JCwkBiwsBjMGBjMzBjsGIjskGwYbBQYGBQYFBQYGBSIFKyIbQgVCLwUFLwUvKAUFKCsoNyvY4uPi/+Pj/+P//+Pj/9X/5NXi4P/g/////////////+T/5OTg1v/W5f//5f/l4P//4OTg2+TY45HjjpGRjpGOhZGRhTuFMzvj447jjo6OjoWOjoWFjjOOLDPj1Y7Vko6Oko6Sko6OkiySOSzb4JngipmZipmKipmZikKKL0Lg5YrljIqKjIqMioqKii+KKC/l1ozWkYyMkYqRiIqKiCiINyjV5JLkm5KSm5Kbk5KSkzmTJDnk5Jvkm5ubm5Obm5OTmySbGyTk25vbmZubmZuZmZubmRuZQhs7IpEik5GRk5GTk5GRk9iT4tgiK5Mre5OTe5N7k5OTk+KT4OIrN3s3iHt7iJOIkZOTkeCR1uBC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l5KTg42Gg5qfqrCutbe5vLy9vsDCw8rKy8vJv7i2trq4v7y0s7GtrKumnJq1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1Dw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDA0ZGR01WUpsV3yKk6GjpKeelopvSEhQe3qMmpmXnY14cGJbUEM7IhoSDBIMBRAaJioxKCM0L0RztLrJzc/R1NbX2NDL0MfExsO3s66cXTUyMyApFBIWFwwFCBEUExwaHSIhGR80gL3U2Nzf4ufo6e7m5d/i39vWzal1MRkUGBoUDQgGBRIICg4LERAOExQTFBogdMjj6Ozr7/H19vb2+fT08enj3cZmGhQNFxAHBAMGBwgKAwQJFAcLChIQDxIdTbXq8PX6/Pr7/Pz8/v37+vjs5bNIHRIOEAgIBwgEBQMDAwMHCg0KCQwLDw8XQ8rx9vn9/v3+/v7//////vz28MlEDwsTDwgCCAACAwMDAgMCBAgECQ4KFRMPRND2+v3+//////////////379dlMFQkRCAwHCAYBAQMCBAQFAwIIBQ8IDQ4TV+34/P7/////+PX7//////7/+OleHRAJCQ8HCQECBAEEAwUCBQUHCQgODgsZhfn9/v////3447Dm9P3//////fSTHxISCgoCCQQBAgUDAAEDAwQJCggRFBUnwf3+//////3RQi1s3fr//////vXQJBEYCAoABwIAAgQAAwADBgIFBQcQHQ8x7v7//////eVPgrVzV+P7//////3qKBUYDA0JBgQDAwIDAQICBAMEBw4MFB5k/P7/////4Wt97fjtYnPy/////v3vViUREAsIBQYCAwEBAAECAgEGBwoOHSi0/f/////3fTnO++/8zTd/9f///fz2xDMSEQoJBQIDAgEAAAEDAgUGCAoTHTXZ/v/////gNzfw7J316Sw16f///PnwxDYYFAoFBgMEAgAAAAICAQUGCgoUHSqu/v/////3kCrh+tH93yiQ+f/9+/jvrykZFAUFCgMEAgAAAQACBAUHBw4MExxZ+//////97I1m6vznaIff///8+vbpWyIUDg0JBgMBAwABAAABAwcDCA4PDhcv6f///////+5nQqN5W+7///z7+PPcJBQRCw0IBAEEAwIAAAABAg0EBQsQEhQarf////////zufTZ07f3//Pv59e2+IBkGDAgJBQEFBgIAAwEDBggEBgcLCREdbvL+/v7+/v7679Lu+v/7+vn28OVrHBcJFQYJCAIDAwQDBgYIAwQDCgsKDw8ZQOH8/f39/fz7/Pj7/Pf5+Pby7OJRGRIIFwUHCgoHBAQGBggGBwYIDQoNEAUNM8Lz+vv8/Pr7/Pz8+vTz9fLt5rY4FxEMEAsEDQkHBgYGBgYHCAsPDAkQCwwWObPz9/j59vf4+vr69PDu6+bg37I/HREMDg4NEAoIAAYGBQcKDQoLBw0PCRUcPpjk8u7w8fLz9/fx8Oro497Y0J06FQ0OFQ8HDQ8LBgUFFA8OEBAOExYKERcbNYzV5ebo5+nx8uvq6eLf29bQuH0/HhUUDxIQDBARFBMUFhYXGA0TGR8WEhYaTYjN2dfa3OTl6eHg39zTz8rFuZ1KIxwWFBkaFBkcFBYWEhkaIx8rHxUbFCwlbpfMxtHa19jQ0NDU09HPxMLCsKBuPysdIB8VKRgmGicSOTQlOTgyLjI9MjNfjaa0sbrDyL/JxMTCvcC/urKpoJt4cFQ9ODQtJC8oJCo5hoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaG39/Y0tLRwb++s7GvsruztLqztLOstba9vMbHz9HR2NLR0dDKwbvCy8fIyMjJysrKw8LCvr/AysrT19jY3zIuKyYtJSEbERocGBcXJh4fHRocFxkaIx8gJikmLTIxIyQdIiMcGxUcFRUpJyEfHB4eIBwfIyciJCUlLDIFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQXq7uvt8fDs8Obm7+zn4vH08ezq7u7p5uTz7+/v6+vr6+/t7ejt5ubo6O3n5+nj8e3k6uTp7vDw7Ozs6u7qAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQkEBAQEBAcHBwcHBQUFBQUFBQAABAUFBQUJCQkJCQkJCQkJCQgEBAQEBAQEBAQEBAQEBwcHBAQEBAQJCd/f2NfS0c/Hxr69urm3v7i6s7SzrLW7xMXGzM/R2Nje0dzV1crDy8vMyMjIycrKysrJwsHBytLS09fY3t8yLismLSUhIBgaHBgXFyolHyAgHBwZGiMiICYpOi0yMSsfIiIjISIdIx0kKSchHyUkIyAcHyotKSMtLiwyRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVF/fr5+Pf58v/1//nx9vb5/P/1+//8/vz4+/r3/Pz9/v35/f/y+/b79fz9+f/47/769vz2+v/8+/n8+fn3/QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBwQEBAcEBwUFBQUFBQAAAAQFBQUFBQkJCQkJCQkJCQkIBwQEBAQEBAQEBAQEBAcHBwQEBAQJCQTY0tLS0tHPzca+vbu5t7++vbm0s728w8TFxsfH0djY2MvV0NbU0tLLzMjIyMnKysrKycjIyc/Sy9PUzdrYHBkREBUaFA0RGhwYFxMTFxgSGhwXGRocHRcbFhQRExMWExYXHBoOFRgVDxEUGhQWEhMZFRIRDg0LEx0fHP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAAABQUFAAAAAAAABQUFBQUFCQkJCQkJCQkEBAQEBAQEBAQEBAQEBAQHBwQEBAQEBAQE1+Hk4f/k5P/k///k5P/X/+PX4dv/2//////////////j/+Pj287/zt///9//3+P//+Pj49bjQTIaMgIaGgIuAgIuLgI1AiM1Mi0CLQACAgACAAACAgAjACMjLTMAMy4AAC4ALigAACgjKDojQRqaGpCampCakJqamprXmuTXGi6QLoSQkISahJaampbkluTkLjWENYSEhISWhJGWlpHkkdfkOiiBKJCBgZCNkJmNjZnOmd/OKC6QLpGQkJGZkZmZmZnfmePfLjORM5KRkZKZkpiZmZjjmNbjNSOEI4KEhIKRgoyRkYzXjOHXIyOCI4KCgoKMgoyMjIzhjNvhIzqCOoGCgoGMgY2MjI3bjc7b1+Oa45CampCakJCampBBkDJB4+OQ45qQkJqQmoqQkIoyii0y49aa1piampiKmJKKipItkjMt1+Hk4f/k5P/k///k5P/X/+PX4d//3//////////////j/+Pj39X/1eP//+P/4+P//+Pj49bjPSMoIwAoKAAhAAAhIQA5ADE5IywALAAAAAAAAAAAAAAxACMxLDYANi8AAC8ALzcAADcjN0YjPSiSKJCSkpCSkJCSkpDXkOTXKCGQIZKQkJKQkpqQkJrkmuTkITmSOZCSkpCakJqamprkmtfkRjeGN3+Ghn+Xf4aXl4bVhuPVNy9/L4h/f4iGiJmGhpnjmePjLzaINoeIiIeZh4+ZmY/jj9bjOTGQMY6QkI6ajpWampXXleHXMSOOI3uOjnuVe4yVlYzhjN/hI0Z7RoZ7e4aMhpeMjJffl9Xf1+OS45mSkpmSmZKSkpI9kiM94+OZ44iZmYiSiIiSkogjiCwj49aI1o+IiI+Ij4eIiIcshzYs1+Xh5f/h4f/h///h4f/Q/97Q5eX/5f/////////////e/+Pe5dj/2OP//+P/4+P//+Pj49bjMxsoGwAoKAAoAAAoKAA5ACw5GxsAGwAAAAAAAAAAAAAsADEsGzgAOC8AAC8ALyIAACIxIkYxMyiMKI2MjI2MjZaMjJbQluHQKCiNKJaNjZaWlpaWlpbhluHhKDmWOZqWlpqWmpqWlprhmtfhRiKXIpeXl5ebl5ebm5fYl+PYIi+XL5eXl5eXl5eXl5fjl+PjLziXOH6Xl36XfoSXl4TjhNbjOSyaLJWampWalZuampvXm+XXLDGVMYyVlYybjJubm5vlm+XlMUaMRpeMjJebl5ubm5vlm9jl0N6M3n2MjH2MfX2MjH0zfRsz3uN944d9fYd9h319fX0bfRsb49aH1oSHh4R9hH59fX4bfjgbTsHm8vX29/b28+KSPSYeDAgHBggIBwQLDBEUJE4FBQUHBQcDCQsMBAYHCQMBAQUEAgIAAQQDAgYDBRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUxaaq3wcHGysO2mFc7IxQLCwsIBAQECAwMEhkgMQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYGBgYGAgICAgICAgICAgICAgICAgICAvf6+/r++/v+/P7//Pz/+///+/v/+v/++vr+9f749fr4/vj6/v76//r4///4//j7///7/vv8/v78+Pz1+Pjs+uzz+vrz+PNj+Phj+2Pt+/vt/O35/Pz59fns9ezW89bN8/PNY80/Y2M/7T/P7e3P+c/Y+fnY7NjP7Na5zbmMzc2MP4woPz8ozyivz8+v2K+42Ni4z7i5zxAJDAkFDAwFEgUEEhIEWgQ2Wlo2XDY9XFw9cj1GcgkFBQUEBQUEBAQABAQANgASNjYSPRIdPT0dRh03RgUEBAQEBAQEAAQEAAAEEgQNEhINHQ0sHR0sNyxWNwQCBAIABAQABAAABAQADQARDQ0RLBEsLCwsVixaVgIIAAgAAAAAAAAAAAAAEQAUEREULBQxLCwxWjFIWhAMJQwnJSUngieugoKuw67Nw8PN583u5+fu9e769QwSJxIoJycorii4rq64zbjRzc3R7tHx7u7x+vH7+hJaKFqHKCiHuIfHuLjH0cfK0dHK8crt8fHt++38+1pch1yMh4eMx4y6x8e6yrrJysrJ7cnv7e3v/O/7/FxyjHKRjIyRupG1urq1ybXOycnO787m7+/m++b3+0gxWjE9Wlo9bz1Rb29RfVFTfX1To1N4o6N4uXiMuTEUPRQZPT0ZURkdUVEdUx0YU1MYeBgleHgljCUojBQAGQADGRkDHQMRHR0RGBEtGBgtJS1yJSVyKHKvKAAAAwAFAwMFEQUOEREOLQ5NLS1Nck2GcnKGr4a4rwAIBQgBBQUBDgEPDg4PTQ9oTU1ohmiahoaauJq5uHJGkUaBkZGBtYGxtbWxzrHOzs7O5s7u5ubu9+7690Y3gTdygYFysXK2sbG2zrbKzs7K7srv7u7v+u/4+jdWclaGcnKGtoaytrayyrLFysrF78Xo7+/o+Ojs+FZahlpwhoZwsnCMsrKMxYyexcWe6J7D6OjD7MPW7FpIcEhacHBajFpvjIxvnm99np59w32jw8Oj1qO51vX45/jn5+fnw+e9w8O9gr1KgoJKJUoYJSUYEBgJEPj15/Xg5+fgveCxvb2xSrEmSkomGCYIGBgICQgFCfXs4OzV4ODVsdWjsbGjJqMSJiYSCBIICAgIBQgEBezP1c+21dW2o7Z0o6N0EnQKEhIKCAoBCAgBBAECBM+5trmatraadJpodHRoCmgPCgoPAQ8BAQEBAgEIAqJmVEI8Q0VgbnOCjpq2v8LEw8vDw8vCycPEubOicUMmJhscHTtZZ3Z7d4qQlJuZkJCRiZubm5mQjHH29vb29vb29vb29vb29vb29vb29vb29vb29vb25tW+nsbm5e/t9Pb29vj7+/v7+/v7+/v79vby8eYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCwsJCQkGBgYKCgoMDAwMDAwMDAwMDAkJCQkLCwsSEhISEhISEhISEhISEhISEhISEhISEgsODRIUFw0SGB4ZGBsZGhcWDw4NDw0LBAoMDxAWGSkqJCIiJB4YChcMAgoEBAQFDAULFB0kKjE4QC4eJyUTEAYJBQYEBQMMBQ8dHTM/VWZiUzMjGRUTCgIEAwIDAgMJDhwdQGuHsZx9TzonGg8IBwUECAIGCg8QFCVQmtXm4bd4OSQeFQ4JAgYFBgcGBxAZPWW88fz354JHLyARCgcFBQMHCAURFx1DbNb///zwpFkxJBsJBwkJBQgQCxcOJz95y/7+/eusWjYgEhMSBQsFEA4IEhgxS3Ww6fn23aRiQjMUFBAHCwkODRAZIyM+XJK00NW8kVs6LCAbFRUTCw0WGiIrKjxMYG+Dm4lkTjouJCQbEg0UFiYlLiYmNjhGTE9DQT04Ni0mKSEhHiUmPT09PT09PT09PT09PT09PT09PT09PT1JSUlJSUlJSUlJSUlJLD9TbZGLcEsuICMeLB5CX7bg0KxjKBoKEB4WLnLZ/frSaSwTBQgWFTCP5f74yHYpEgQGFRs+eLnn3p9kKxsJEBspOkpmkZ9xTzseJhkpSUlJSUlJSUlJSUlJSSsrKysrKysrKysrKysfIUFVb1tPQC4gGBgfEiJRk8LAlUQgGgoQEhAlV7b29qZFJBMFCBAOJFO5//WWUyISBAgOFSJRpdXLi08rHAkNFSExSldpc1Y+Kx4gGSEzMzMzMzMzMzMzMzMzJSUlJSUlJSUlJSUlJRIhNEBSR0YrKhoTEhISIipego1sMCAVCggSECdEeO7igjodCgUDEA4kQ5P95o5JHBIECA4VIj9swLhtOysQCQ0VIS5CUGFqVj8rHiAZIS8vLy8vLy8vLy8vLy8lJSUlJSUlJSUlJSUlEhwuL0I+LS4nIBMYEgwiKld+g1YwIBUKCQwQITZnvtV1Oh0TBQMQDRxDdO30nUAiEgQHDRUaP3m8tG9NLBwJDRUhLjtgYGNWRCseJhkhLy8vLy8vLy8vLy8vLw==");var lu=Uint8Array.fromBase64("CAUrBRArKxDpENPp6dP/0/7///7//v//////////BQIQAgcQEAfTB9LT09L+0v3+/v3//f//////////AgIHAgcHBwfSB9HS0tH90f39/f3//f//////////AgMHAw0HBw3RDcLR0cL9wvv9/fv/+///////////AwUNBSENDSHCIa3Cwq37rfn7+/n/+f7///7//v////////////////7///7o/tjo6Ngw2A0wMA0FDQgF///////////+//3+/v3Y/c7Y2M4NzgwNDQwIDAMI///////////9//39/f3O/czOzswMzAwMDAwDDAID///////////9//39/f3M/b7MzL4Mvg0MDA0CDQMC///////////9//z9/fy+/LW+vrUNtRYNDRYDFgED/////////////////////////////////////////////////////////////////////////////////+j/6Pn///n/+f7///7//v3///3//fj///j/+On/6DD5MD35+T3+PU7+/k79Tk/9/U/4Tzn4+DnpOSvpMAU9BQw9PQxODAZOTgZPBgZPTwY5Bgg5OQgrCAgrARYFFg4FBQ4EDgMEBAMEAwMEBAMAAxIAABIFEiEFFrUOtaEODqEDoZIDA5IDkpoDA5oSmqYSEqYhpq0htfyh/PWhofWS9fmSkvma+fWamvWm9fampvat9vmt/P/1///19f/5///5+f/1///19f/2///29v/5//75///////////////////////////////////+///+BQgMCAMMDAMGAwAGBgAGAAAGBgAIAAIICAIIAgUICAMDAwQDAwQABAAAAAAAAAAAAAACAAICAgIFAgIFAwIEAgEEBAEAAQAAAAAAAAAAAAACAAICAgICAgICAgMBAwQBAQQABAEAAAEAAQEAAAECAQECAgECAQMCAwEEAQUEBAUBBQQBAQQBBAQBAQQBBAABAQADAAUD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Uh/pH9Lp6dL+0v7+/v7+/v7+/v7//v/////9//z9Hw7SDqXS0qX+pfz+/vz+/P3+/v3//f7///78/vj8DhalFqGlpaH8ofv8/Pv9+/v9/fv++/7+/v74/vn4FiGhIdahodb71v/7+//7///7+//+///+/v/5//35IU/WT+bW1ub/5v/////////////////////9//79/Pn/+f7///7+/v7+/v7+/v3+/v3j/dDj49Be0CFe+fT+9Pz+/vz+/P3+/v39/fz9/fzQ/JfQ0JchlxAh9Pn8+f78/P79/v39/f38/fr8/PqX+piXl5gQmA8Q+f3+/f/+/v/9//79/f76/vz6+vyY/NWYmNUP1SEP/f/////////+///+/v/8//38/P3V/enV1ekh6VEh/P/4//34+P3x/frx8frz+vvz8/v7+//7+//9///9//79/v79/f76/v36+v37/f77+/7//v////////7//v7+/v7+/v79/v39/f3+/f7+/v7//v3///3+/f7+/uP+49/+/t/939b9/db+1tX+/tX91ej9/ej+6On+417fXjLf3zLWMizW1izVLC3V1S3oLS7o6C7pLlLpUeks6d4sLN4l3sglJcgryMIrK8IuwuMuLuNP4+ZP6f3e/f3e3v3I/enIyOnC6evCwuvj6/3j4/3m/f/m/f/9///9/f/p/+vp6evr6/Dr6/D98P/9/f////////////3///3r/e/r6+/w7+rw8Or/6v3///3//f/////9//r9/frv+u3v7+3q7ezq6uz97Pn9/fn/+f7/XiEyIRAyMhAsEA8sLA8tDw4tLQ4uDhAuLhBSEB9SIRAQEAwQEAwPDAIPDwIOAgIODgIQAggQEAgfCA4fEA8MDwsMDAsCCwICAgICAgMCAgMIAwsICAsOCxYODyELIRELCxECEQsCAgsDCwsDAwsLCxELCxEWESEWIVERUSwRESwLLCULCyULJSsLCysRKy4RES4hLk8h/fz7/Pf7+/fz9+fz8+fx5+Tx8eT45PP4+PP88/n8/Pj3+Ov39+vn68Hn58Hkwcbk5MbzxuXz8+X55fT5+Pnr+fLr6/LB8tzBwdzG3N3Gxt3l3fLl5fL08vn0+f3y/fry8vrc+ubc3Obd5ujd3ejy6Pny8vn5+f35/f76/vn6+vnm+ezm5uzo7O3o6O357fr5+fr9+v/9///////////////////////////////////5//H5//////////////////////////////7///7x/uzx///////////////////////////+//7+/v7s/u/s///////////////////////////+///+/v/v//Tv///////////////////////////////////0//f0+/T/9P7///7//v//////////////////////////9Oz+7Pz+/vz//P//////////////////////////7O787v38/P3//f//////////////////////////7vP98/79/f7//v//////////////////////////8/f+9/7+/v7//v//////////////////////////+//t//zt7fzX/PjX1/jJ+PvJyfvs+/3s7P35/f/5///8///8/P/4///4+P/7///7+//9///9/f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3///3//f7///7//v/////////////////////9//X9/fX+9fX+/vX/9f////////////7//v3///31/er19er16un19en/6fz///z//P///vf99+39/e3q7cDq6sDpwMfp6cf8x+j8/Oj/6Pf///////////////////////////////////////////////////////7///7//v/////////////////////////////+//3+/v3//f/////////////////////////////9///9/f//////////////////////////////////////////////////////////////+fHs8Vns7FnJWRLJyRLXEhzX1xztHFTt7VT7VPT78exZ7C5ZWS4SLgUSEgUcBQUcHAVUBSlUVCn0Kez07O8u7y8uLi8FLwYFBQYFBgYFBQYpBiwpKSzsLO7s7/Qv9GgvL2gGaBkGBhkGGRsGBhssG1osLFruWvPu9Pdo9+hoaOgZ6McZGccbx8AbG8BawO1aWu3z7ffzHTYNNhENDREGEQYGBgYGBgYGBgYGBgQGBgQBBAEBNlMRUxARERAGEAUGBgUGBQUGBgUEBQQEBAQBBAIBU2kQaRAQEBAFEAQFBQQFBAQFBQQEBAMEBAMCAwICaUQQRAkQEAkECQEEBAEEAQEEBAEDAQUDAwUCBQECRB4JHgcJCQcBBwYBAQYBBgYBAQYFBgMFBQMBAwABAAUGBQUGBgUEBQgEBAgICAgICAgICAsICAsbC0YbBQEFAQMFBQMIAwUICAUIBQUICAULBRELCxFGEVpGAQEDAQMDAwMFAwUFBQUFBQUFBQURBRERERFaEVRaAQQDBAIDAwIFAgUFBQUFBQUFBQURBQ8REQ9UDzRUBAACAAICAgIFAggFBQgFCAgFBQgPCAoPDwo0ChU0AAYCBgECAgEDAQIDAwICAgACAgABAAQBAQQBBAYBBgQBBAcBAQcCBwgCAggACAgAAAgECAYEBAYGBgYGBAgHCAcHBwcIBwgICAgICAgICAgGCAYGBgYGBgYGCAgHCA8HBw8IDw8ICA8IDwwICAwGDBYGBhYGFg0GCBsPGzoPDzoPOloPD1oMWlsMDFsWWzoWFjoNOh0NFQo5Chg5ORhUGAtUVAtcCwtcXAs5Cwo5OQoeCgceCggYCAMYGAMLAwgLCwgLCAYLCwYKBgUKCgUHBQYHCAgDCAMDAwMIAwIICAIGAgIGBgIFAgUFBQUGBQYGCAIDAgADAwACAAACAgACAAECAgEFAQQFBQQGBAMGAgAAAAMAAAMAAwIAAAIBAgEBAQEEAQAEBAADAAADG0Y6Rt86Ot9a3/taWvtb+/tbW/s6++I6OuId4jYdRlrfWvrf3/r7+vX7+/X79fP7+/Pi8/fi4vc291M2WlT6VPr6+vr1+vb19fbz9vTz8/T39Pf39/dT92lTVDT6NN/6+t/23+j29uj06Pj09Pj3+OP39+Np40RpNBXfFTnf3znoOVTo6FT4VFz4+FzjXDnj4zlEOR5EAQEBAQQBAQQCBAICAgIDAgIDAwICAgMCAgMAAwUAAQIEAgAEBAACAAICAgICAgICAgIDAgADAwAFAAEFAgIAAgAAAAACAAECAgECAQECAgEAAQAAAAABAAEBAgEAAQAAAAABAAABAQABAAABAQAAAAEAAAEBAQQBAQAAAAAAAAAAAAEAAAEAAQIAAAIBAgMBAQMEAwAE2ehS6GBSUmAMYBUMDBUMFRUMDBUMFQgMDAgBCAEB6Opg6ntgYHsVexIVFRIVEhIVFRIIEggICAgBCAQB6up76nZ7e3YSdhESEhESERESEhEIEQcICAcEBwQE6ud252p2dmoRahARERAREBARERAHEAUHBwUEBQEE59Rq1EhqakgQSBoQEBoQGhoQEBoFGgYFBQYBBggBAAUOBQsODgsLCwsLCwsQCxEQEBFSEWtSUmvYa+rYBQQLBAYLCwYLBhILCxIREhIRERJrEn9ra3/qf+zqBAQGBAcGBgcSBxISEhISEhISEhJ/End/f3fsd+vsBAUHBQYHBwYSBhgSEhgSGBgSEhh3GGV3d2XrZebrBQUGBQoGBgoYCg0YGA0YDQ0YGA1lDT9lZT/mP9bmAA4CDgcCAgcDBwoDAwoDCgkDAwkBCQkBAQkBCQwBDgsHCxcHBxcKFxcKChcJFxcJCRcJFxMJCRMMEwwMCxAXEBcXFxcXFxcXFxcXFxcXFxcTFxMTExMMEwwMEFIXUmQXF2QXZIoXF4oXipEXF5ETkWUTE2UMZVIMUthk2OlkZOmK6e2Kiu2R7e2Rke1l7edlZedS59lS1j/hP2Th4WThZKvh4avnq5rn55rhmmvh4WvUa0jUPw1kDRhkZBirGBmrqxmaGRmamhlrGRhraxhIGBpIDQ0YDRgYGBgZGBkZGRkZGRkZGRkYGRgYGBgaGBoaDQoYCgsYGAsZCwgZGQgZCAgZGQgYCAoYGAoaCgYaCgULBQMLCwMIAwcICAcIBwYICAYKBgAKCgAGAAgG2Orp6vbp6fbt9vvt7fvt+/vt7fvn+/jn5/jZ+OjZ6uz27Pv29vv7+//7+//7///7+//4//34+P3o/ero7Ov76/v7+/v/+//////////////9//39/f3q/erq6+b75vH7+/H/8fT///T/9Pv///v9+/T9/fTq9Ofq5tbx1uHx8eH04eH09OH74ef7++f05+H09OHn4dTnAQEBAQQBAQQDBAIDAwIDAgIDAwICAgMCAgMAAwUAAQQEBAMEBAMCAwICAgICAgICAgIDAgADAwAFAAQFBAQDBAMDAwMCAwECAgECAQECAgEAAQAAAAAEAAQEBAEDAQADAwABAAABAQABAAABAQAAAAMAAAMEAwUEAQgACAAAAAAAAAYAAAYABgcAAAcDBwMDAwMFAwUF/////xEsDSwkDQ0kCiQYCgoYSRhySUlyXXKIXV2IfIibfCyYJJiVJCSVGJWUGBiUcpSpcnKpiKm0iIi0m7S+m5iYlZiVlZWVlJWUlJSUqZSpqamptKm0tLS0vrS+vpjLlcvOlZXOlM7MlJTMqczUqanUtNTatLTavtrdvsvhzuHlzs7lzOXlzMzl1OXq1NTq2urx2trx3fHy3dvtx+3px8fps+nWs7PWCNYkCAgkDSQnDQ0nDicuDu356fn66en61vrt1tbtJO2iJCSiJ6KgJyegLqCXLvn5+vn6+vr67frt7e3tou2noqKnoKeooKCol6iol/n++v7/+vr/7f/57e35p/nmp6fmqObiqKjiqOLQqP7/////////+f//+fn/5v/45ub44vj04uL00PTt0NvHxseqxsaqsaqNsbGNgY1VgYFVelVQenpQfFBdfMezqrOOqqqOjY5fjY1fVV8rVVUrUCstUFAtXS1JXbMIjggIjo4IXwgCX18CKwICKysCLQICLS0CSQIKSQgNCA0FCAgFAgUAAgIAAgAAAgIAAgAEAgIECgQNCg0OBQ4OBQUOAA4MAAAMAAwMAAAMBAwPBAQPDQ8RDe308vT78vL79vv/9vb/+f//+fn/7P/37Oz34ffl4fT4+/j/+/v/////////////////9//49/f45fjl5fj/////////////////////////+P/5+Pj55fnq5f//////////////////////////+f/8+fn86vzx6v///////////////////////////P/6/Pz68fry8Q4uDi4mDg4mDCYhDAwhDCEZDAwZDxkkDw8kESQsES6XJpeWJiaWIZafISGfGZ+fGRmfJJ+cJCScLJyYLJeolqillpaln6Wfn5+fn5+fn5+fnJ+cnJycmJyYmKjQpdDXpaXXn9fan5/an9ran5/anNrVnJzVmNXLmNDt1+3y19fy2vL22tr22vb52tr51fns1dXsy+zhy3ybepucenqcgZykgYGksaTKsbHKxsrixsbi2+Lt25u+nL7MnJzMpMzPpKTPys/mysrm4ub04uL07fT57b6+zL7MzMzMz8zXz8/X5tfm5ubm9Ob09PT0+fT5+b7dzN3xzMzx1/H219f25vb65ub69Pr99PT9+f3++d3y8fL68fH69vr/9vb/+v//+vr//f///f3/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sryysrKypbKlpaWllaWVlZWVmpWampqanZqdnbzdst3asrLapdrVpaXVldXHlZXHmsfImprIncjHnd3t2u3t2trt1e3r1dXrx+vox8foyOjlyMjlx+Xdx3tkeWRXeXlXgVdfgYFfrF+NrKyNwY2xwcGx0LHH0GROV04wV1cwXzAqX18qjSphjY1hsWGQsbGQx5Cvx04IMAgHMDAHKgcCKioCYQICYWECkAICkJACrwIKrwgNBw0FBwcFAgUAAgIAAgACAgICAgIEAgIECgQNCg0OBQ4NBQUNAA0MAAAMAgwHAgIHBAcPBAQPDQ8SDd3l6eX56en59vn/9vb/9v//9vb/7//87+/86fzv6eXo+ej3+fn3//f//////////////P/+/Pz+7/727+jr9+v59/f5//n//////////////v///v7/9v/+9uvt+e35+fn5//n//////////////////////v///u3t+e33+fn3//f+///+//7//////////////////w4vDS8mDQ0mDCYZDAwZBxkZBwcZDxkkDw8kEiQsEi+dJp2fJiafGZ+fGRmfGZ+gGRmgJKCdJCSdLJ2dLJ2dn52fn5+fn5+fn5+foJ+goKCgnaClnZ2lnaWmnZ3Hn8fTn5/Tn9Pan5/aoNraoKDapdrZpaXZptnVpsfd093p09Pp2un22tr22vb22tr22fbv2dnv1e/p1dDlweXYwcHYrNjDrKzDgcOpgYGpeamZeXmZe5mZe+X62Pr02Nj0w/Tnw8PnqefTqanTmdPGmZnGmca8mfr69Pr09PT05/Tn5+fn0+fb09PbxtvNxsbNvM28vPr/9P/+9PT+5/745+f42/j129v1zfXqzc3qvOrdvP///v///v7/+P//+Pj/9f/+9fX+6v736ur33fft3QUOLg4uLi4uLi4uLi4uQy46Qw4OLg4uLi4uLi4uLi4uOi5ZOg4VLhUnLi4nLicnLi4nWSdMWTIXDRcADQ0ADQAADQ0AAgABAhcdAB0AAAAAAAAAAAAAAQAAAR0lACURAAARABERAAARABEAADINOQ0YOTkYQBgYQEAYQxguQw0NGA0YGBgYGBgYGBgYLhguLg0CGAICGBgCGAICGBgCLgIFLgARCREYCQkYCRgcCQkcFRwnFRERGBEYGBgYHBgcHBwcJxwnJxElGCUuGBguHC5CHBxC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052M05ubmJuPmJiPnY+HnZ2HjIeMjJs1jzUej48ehx4lh4cljCUujNrr4uv34uL32ff12dn10PXd0Ovr9+vz9/fz9fPz9fXz3fPX3evf89/n8/Pn8+fm8/Pm1+bT1yscIBwBICABKAEBKCgBMQEdMRwYARgDAQEDAQMGAQEGHQYdHRguAy4lAwMlBiUeBgYeHR41HdTmkeaQkZGQkZCQkZGQN5AcN+bskOyVkJCVkJWOkJCOHI4eHOzule6jlZWjjqOajo6aHpotHjgXnxeqn5+qp6qsp6es5azy5RcXqheqqqqqrKqsrKys8qzy8hc0qjSuqqqurK6urKyu8q7p8jifMJ+VMDCVIJWQICCQN5CRN5+nlaeVlZWVkJWQkJCQkZCRkaflleXolZXokOjikJDikeLUkemu+K6u+Piu9K6t9PSt7q2j7q6urq6orq6oraimra2mo6aao640qDQvqKgvpi8zpqYzmjMtmuXy6PL/6Oj/4v//4uL/1P/m1PLy//L/////////////5v/s5vLp/+n4///4//j0///07PTu7DccIBwBICABMAEBMDABOAEXOBweAR4BAQEBAQEDAQEDFwMXFx4tAS0zAQEzAzMvAwMvFy80F8DCwsC4q6Gfm5iVk5OSkJCPj5GTlZmcoKWxt7zAfYZ+cXx1Z1xqeHxwcXKAeXNyeHVpZXCHiXKDlX3///////////////////////////////////////////////////////////////////////////8BAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAwMDAwMDAQEBAQEBAQEBAQEBAQEBAQMDAwMDAwPAwsLAuKumn5uYlZOTkpCQj4+Rk5WZnKClsbe8wIaZhYODhYOBg4KKiXVtfH2Fe3hjYGdgaH1vjIKG////////////////////////////////////////////////////////////////////////////AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQMDAwMDAwEBAQEBAQEBAQEBAQEBAQEDAwMDAwMDh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eDk5ieoqSlpKGdmI6AaGNbTk5daXd9g4CXoqy0ubq4sqmejXFKOjAtLjMyX2qAfpqrucnNz8rBtKSMXzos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");var cu=Uint8Array.fromBase64("///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+//7+/v78/vv8/Pv++/7+/v7//v/////////////+//7+/v77/vr7+/r++v7+/v7//v/////////////+//7+/v76/vr6+vr++v7+/v7//v/////////////+//3+/v36/fv6+vv++/7+/v7//v/////////////9//79/f77/vz7+/z+/P7+/v7//v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+//7+/v78/v38/P3+/f/+/v/////////////////+///+/v/9///9/f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+///+/v/8//38/P3+/f/+/v/////////////////////////9///9/f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+y/9OystOi05+iop+fn7efn7e7t9W7u9X11f/1///T//7T0/6f/v+fn/+3//S3t/TV9P7V1f7//v/////+///+/v/////////0///09P/+//z+/vz//P///////+P//+P/45X//5X/lZv//5v8m+D8/OD/4P////Tj9Mzj48yVzI+VlY+bj5Sbm5TglODg4OD/4P//+P/O/9POztOD05KDg5KYkpWYmJXblerb2+r/6v/////T///T0/+S//SSkvSV9O6Vle7q7v/q6v////////////7///70/v/09P/u///u7v/////////////////+//L+/vL/8qP//6P/o5v//5v/m9f//9f/1//////y/8zy8syjzJijo5ibmKubm6vXq77X177/vv//+M7/zv/////+//7+/v78/vv8/Pv++/7+/v71/rv1zoP/g/v///v++/7+/v77/vr7+/r++vj+/vi7+J+7g5j7mPv7+/v++/7+/v76/vr6+vr4+vj4+Pif+KKfmNv72/n7+/n++f3+/v36/fv6+vv4+/j4+Pii+LKi2//5///5+f/9//79/f77/vz7+/z4/P74+P6y/v+y/77/vv/////////////////////////////0/8z0vqv/q/T///T/9P////////////////v///vM+4/Mq5j0mPT09PT/9P/////////////7//T7+/SP9JSPmMz0zP/09P/////////////////0//j09PiU+OCUzP/////////////////////////4///4+P/g///g///////////+//7+/v78/v38/P3+/f/+/v/////////////////+///+/v/9///9/f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////T/9f/+///+/v/8//38/P3+/f/+/v/////////4///4///////////9///9/f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////M5TLlPDIyPDs8Nzs7N9c349fl5TzlPDw8PDc8Lzc3L+Mv4+Pl2TzZMTw8MS8xNi8vNuM22ePX5jTmMjQ0MisyMCsrMNcw59fm4zLjNzIyNzA3ODAwOOc44ufj1jfWOTc3OTg5PTg4PeI92OLXNOw0KezsKecpKufnKtcqO9c0KykrLCkpLCosKioqKjsqMjsr1yzXuSwsuSq5uSoquTK5zDLYPdk9LtnZLt4uMN7eMNkwMdk9OS45Oi4uOjA6KTAwKTEpNjE51jrW5Do65Cnk5Ckp5Dbk2TbX57nn6Lm56Lno4Lm54Mzg5czn4uji6ejo6eDp4ODg4OXg5eXi2OnY2enp2eDZ3uDg3uXe2eXX4+fj/+fn/+z//+zs/9f/5tfj4//j/////////////+b/4+bj2f/Z5P//5P/k5P//5OPk1uP3+PL48vLy8uPy6ePj6Zvp55ub5+Hn8eHh8erx+Or48/Lz6/Ly6+nr7Onp7Ofs5ufn5vHm9PHx9Pj0+Pjz7Ovs1+vr1+zXnOzsnOacFObmFPQUIPT0IPggP/js5NfkzdfXzZzNm5ycmxSbBRQUBSAFHiAgHj8eXT/k2s3av83Nv5u/nZubnQWdDAUFDB4MHx4eH10fQl3s9tL279LS75nv7ZmZ7ebt5+bm5/Dn8vDw8vby+Pb29O/08e/v8e3x7u3t7ufu5efn5fLl7fLy7fjt8/j0R/FHGfHxGe4ZEe7uEeURn+Xln+2f0+3t0/PT6fNHVBlUHRkZHREdFhERFp8Wn5+fn9Ofy9PTy+nL4+lUQx1DGR0dGRYZFBYWFJ8Unp+fnsuewcvLwePB2uPs0ubSzubmzuPOy+Pjy+nL2Onp2OjY1Ojo1OrU4erSmc6ZUc7OUctRr8vLr9ivrdjYrdStTNTUTOFMm+GZ5lHm4FFR4K/gy6+vy63Lyq2tykzK10xM15vX45vm8ODw8eDg8cvx5cvL5crl58rK59fn8NfX8OPw8uPw9vH29/Hx9+X38uXl8ufy8+fn8/Dz+PDw+PL49/LawePByePjyebJzubmzubOzubmzuHOyOHhyNrIv9rBnsmen8nJn86fns7Ons6ens7OnsienMjInL+cnb+eFJ8UE5+fE54TEZ6eEZ4RFJ6eFJwUGZycGZ0ZDJ0UGRMZIBMTIBEgLhERLhQuJxQUJxknHRkZHQwdHwwZQyBDbCAgbC5sjC4ujCeMgycngx2Dah0dah9qQh/2+Pf4/Pf3/PL8/fLy/fP9/fPz/fj9/Pj4/Pf8+Pf48/zz+vz8+v36/f39/f39/P39/Pz8+/z8+/j78/jz6frp9vr69v328v398vzy8fz88fvx+fv7+fP57PPp4/bj8fb28fLx+PLy+PH4+PHx+Pn48Pn58Ozw5Ozj2vHa4/Hx4/jj5vj45vjm5vj45vDm4fDw4eTh2uTq+Oj4+ejo+en59enp9eP18uPj8uby9ebm9ez19uz4+Pn4/Pn5/PX8//X1//L///Ly//X/+vX1+vb69Pb4P/w/rvz8rv+u//////////////r/s/r6s/SzR/Q/Xa5dwK6uwP/A9f//9f/19f//9bP13bOz3UfdVEddQsBCasDAavVqg/X1g/WDjPX1jN2MbN3dbFRsQ1SioqKkrrW8wMTHyMXBvbzGu8nLz8zBu7WuqaWiogwNCggJAg8JCwgHCxANDBAJDgkKBwsRCQ8MDwkM////////////////////////////////////////////////////////////////////////////AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBgYGBgYGAQEBAQEBAQEBAgICAgEBAQEB/Pv236o8JRsZIRYXITms3/L08vDq4aYnGBAGCwkTGy6e2un1/Pb39+3dr3NbSDxLWW+72+vy9/Xy6teKHAoFBAULCQwhhtTm8fbq9fXz9PTw7O7r7vHx8fL19fTv6+LJkjEbFRAOEBUYMofL5Orqvr/R0c/M09DN1c/NzsjQz8PAycTFw7aENyIVDRgkPmqut7m+vrKytrm7uLm9vcOuuLuqpqWprrK4wM3OsYpCHRMcPqG1vbq4tLLj5ePc3+Db3Nrb3N3e3dnZ4+Dd4dzX1rpHIRoeJiRQs9PW4ePj/v7+/Pf18fDw8fHx9PT2/P79/fv6+NxYKB8fGx8eJ1rT8v7+/vj59OzfvnNQRzw8S2m43er29/f17eeiORYTFw8OHCUwrun09vj8+/bfqjwlGxkhFhchOazf8vTy8OrhpicYEAYLCRMbLp7a6fX8yW5BbkNBQUM+Q2A+PmCyYHOybvFD8fJDQ/Jg8vJgYPJz8ulz8fHy8e/y8u/y7+/y8u/p7/Ppvn48flA8PFBIUE9ISE+1T4G1fupQ6utQUOtP6+tPT+uB6+mB6u3r7eTr6+Tr5OHr6+Hp4ePpvjzqPLrq6rrnuq3n562yrT6yPEi6SMC6usCtwMytrcw+zEE+SLXAtenAwOnM6erMzOpB6slB4+HV4aDV1aDaoLTa2rTxtO/x4eSg5J+goJ+0n7m0tLnvue/v5O2f7eWfn+W55d+5ud/v3/PvtYHpgYDp6YDqgH3q6n3JfW7JgemA6euAgOt96+V9feVu5fFu6ePr49Xr69Xl1drl5drx2vHxsnPnc3Hn53HqcXrq6nq+en6+c+lx6fFxcfF68ex6eux+7Op+6fPx89/x8d/s3+Xs7OXq5e3q+P/l//zl5fzd/Pzd3fz0/P/0///8//78/P78/vz8/Pz//P////n++ev+/uv86+n8/On/6fv/+f/e//re3vrf+vrf3/r6+v36///6///6+v/6//r6+vr9+v39//n/+fH///H68ef6+uf95/H9+d7z3r/z87/wv7jw8Lj0uN303t+/38u/v8u4y8W4uMXdxeXd3/rL+vLLy/LF8vbFxfbl9vjl8efo57Ho6LHtsb7t7b75vuv55/Gx8cWxscW+xbq+vrrruunr8fnF+e7Fxe667vG6uvHp8fvp+v3y/f/y8v/2///29v/4///4/f3//f///////////////////fH/8ej//+j/6O3//+3/7fn/9P/w///w8P/z///z8//5///5//////////////////////////v/+/H///H/8e7//+7/7vn//v/////////////////////////99qEeGxsdHhYiHh+f9fr8/v7//////////////////////v37+OtQGhk/RFNSRRkbRuz6/f7+/v7///////////////////78+vrncSMjNlxaQTUhHmTl+Pz+4t3k3+Hn5ujk593j3+Pl6+Dg4ePm47Q4GhcYDxEWIC203ujk4tPQ0snL0tPU1NnR0MrHyLXBxtHZ0tVwJh8WDAwPEx0kddDPydPk5+Xk4uLg39zg4eTn6ODj5eHh3t/SuiYPExQOEhkXMKzY1OPk/v7+/v7+/v7+/v/////////+/Pv46HAmEDBHaFQrFyRa4fj+/v7//////////////////////////fFOJBdAVVNNQx8rW+35/f7+//////////////////////////32oR4bGx0eFiIeH5/1+vz+mZqeoqi2u72+vbe2rKqrrbCztr/Awb+8pqKemZmbnqOmqbu/wbu3raikoaGgrLGztLOzsa+tp6Kbm/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////f89/z+9/f+8v7+8vL++P77+Pz8/vz4/v74/vj3/v73+/f5+/z3+Pfm+Pjm9+bo9/fo+ejw+fn78/v38/P38/f88/P8+fz9+fv79/v39/f3/Pf8/Pz8/fz9/fvt9+3l9/fl/OXu/Pzu/e70/fnz7fPD7e3D68PF6+vF+MXy+PPzw/PFw8PFxcXCxcXC8sL38vP5xfnvxcXvwu/rwsLr9+v39/Tu7O7J7OzJ6sm96uq9973m9+7lyeXDycnDvcPKvb3K5sro5uXtw+3mw8Pmyubqysrq6Orw6Pn97/3/7+//6//+6+v+9/789/39//3//////v///v7//P/8/P30//Ts///s/+zq///q/Or3/Pj76/v/6+v/7f//7e3/+f/7+fv5//n/////////////+//7+/nw//Dq///q/+rm///m++bt+w==");var hu=Uint8Array.fromBase64("Cg8nDyInJyL6Iv36+v38/f78/P7//v//////////DwYiBjkiIjn9Of/9/f/+///+/v//////////////Bgo5CjQ5OTT/NP//////////////////////////Cg80Dxw0NBz/HP//////////////////////////DwkcCSccHCf/J/r///r/+v/////////////////////////////+//7+/v79/v/9/f8l/xglJRgKGAkK///////////+///+/v////////8Y/ysYGCsJKwkJ//////////////////////////8r/yorKyoJKggJ//////////////////////////8q/xsqKhsIGw4I//////////////z///z//Pz///wb/B0bGx0OHQYO//////////////7///7//v////////////////////7//v7///7+/v7+/v7//vT///T/9Pn///n/+fz//v3+/f7+/v7+/v7+/v70/vT09PT59Pj5+fj8+Pr8/SX+JSL+/iL+Iir+/ir0Ki/09C/4Lx34+B36HSf6JQoiChAiIhAqEAYqKgYvBgcvLwcdBwkdHQknCQonBh0JHSQJCSQKJDgKCjgJODEJCTELMSELCyEJIScJHfwk/PwkJPw4/P84OP8x//8xMf8h//8hIf8n//on/Pz8/P/8/P/////////////////////////6///6/P//////////////////////////////////////////////////////////////////////////////CgkQCQsQEAsGCwYGBgYHBgMHBwMJAwkJCQkKCQ8KCQkLCQYLCwYGBgIGBgIDAgIDAwIJAgQJCQQPBAYPCQgGCAQGBgQCBAICAgICAgMCAgMEAwgEBAgGCAoGCA4EDgoEBAoCCgQCAgQDBAMDAwMIAwQICAQKBA8KDgYKBgkKCgkECQoEBAoDCgkDAwkECQsEBAsPCwkP///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////2/8r2//7//v////////////////////////r///rK+lPK/v7//v/////////////////////6//j6+vhT+FBT/v/////////////////////////4//34+P1Q/bhQ///////////////////////////9///9/f+4//a49sj/yP7///7//v//////////////////////////yFH+Ufv+/vv/+///////////////////////////UVr7Wvn7+/n/+f//////////////////////////WtP50/z5+fz//P//////////////////////////0/T89P78/P7//v//////////////////////////9v/E//3ExP1H/fZHR/ZI9vBISPC/8Pm/v/n2+f/2///9///9/f/2///29v/w//vw8Pv5+/75+f7//v/////////////////////7///7+//+///+/v////////////////////////////v///v/+/3///3//f////////////////3///37/fz7+/z9/P79/f7//v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7//v7///7//vn///n/+fn///n/+f///////////vT+9Mf+/sf5x0r5+Ur5SlX5+VX/Vcz//8z/zPb///////3///39/fb9/fb89vr8/Pr++v/+/v/////////9//z9/fz2/Of29uf65+n6+un/6fj///j/+P7////8//z8/Pzn/Ozn5+zp7Orp6er46vr4+Pr++v7+///8///8/P/s//ns7Pnq+fjq6vj6+P76+v7+/v/+///////////5///5+f/4///4+P/+///+/v//////9sq/yiG/vyFIIQ1ISA1HDQlHRwnECSfExCf2J8j2ylMhUw4hIQ4NDgUNDQUJBQUJCQUnBQ8nJw/ID1HIU1AOUAwODgwFDAYFBQYFBgYFBQYPBgsPDwtRC1pRULgMuCgMDCgGKBEGBhEGEQ8GBg8LDyMLCyNaI9NauPYo9swoKMwRzFUREVUPVUoPD0ojSscjI8fTx/TT4vEz8XMzM3MLcxELCxEMEQ8MDA8MDwQMDAQBBAEB8fRz9LBzc7ARsBIRERIPEg4PDw4EDggEBAgBCAQB9PSw9LSwsLQStBISEhIOEg4ODg4IDggICAgECAQE9Pa09ne0tHcSdxESEhEOEQYODgYIBgYICAYEBgQE9uF34Td3dzcRNxcRERcGFw4GBg4GDggGBggECAoEAwYKBgsKCgsOCwsODgsOCwsODgs5C3g5OXjWePbWBgQLBAcLCwcLBwwLCwwLDBILCxJ4Eqp4eKr2qvb2BAQHBAcHBwcMBwwMDAwSDBISEhKqEqyqqqz2rPX2BAUHBQoHBwoMCg8MDA8SDw8SEg+sD3msrHn1efT1BQYKBgcKCgcPBw4PDw4PDg4PDw55DjZ5eTb0Nt70AwoCCgECAgEDAQYDAwYDBgUDAwUFBQkFBQkBCQwBCg4BDgkBAQkGCQoGBgoFCggFBQgJCBMJCRMMEwwMDg4JDhcJCRcKFw8KCg8IDw4ICA4TDhMTExMMEwsMDjkXOVoXF1oPWoQPD4QOhJIODpITkmgTE2gLaDMLOdZa1vJaWvKE8vCEhPCS8O6Sku5o7uxoaOwz7OIz3jbsNl/s7F/xX4jx8Yj1iJD19ZDtkFnt7VnhWTfhNg5fDhhfXxiIGA2IiA2QDQ+QkA9ZDxJZWRI3Ehc3Dg4YDhQYGBQNFA0NDQ0PDQ8PDw8SDxISEhIXEg4XDgcUBwkUFAkNCQQNDQQPBAQPDwQSBAcSEgcOBwgOBwYJBgMJCQMEAwgEBAgECAcEBAcHBwAHBwAIAAoI1vby9vry8vrw+urw8Oru6uzu7uzs7Pns7Pni+fHi9vb69vH6+vHq8cfq6sfsx8ns7Mn5yfD5+fDx8PTx9vXx9e3x8e3H7cvHx8vJy8TJycTwxOvw8Ov06/T09fTt9Pjt7fjL+O7Ly+7E7uvExOvr6/fr6/f09/b09N743uz4+Ozu7PHu7vHr8fXr6/X39e339+327eH2AQEFAQQFBQQDBAIDAwIDAgIDAwICAgMCAgMDAwYDAQQEBAMEBAMCAwICAgICAgICAgIDAgIDAwIGAgQGBAQDBAgDAwgCCAECAgECAQECAgECAQQCAgQEBAQEBAQIBAAICAABAAEBAQEBAQABAQAEAAMEBAMEAwUEBAoACgAAAAABAAcBAQcABwgAAAgDCAMDAwMFAwYF5ubi7+zs1dXO2tPTxsYExgQEBAQEBQUFAwMDAAAA4tvd39rhxr26wKS9rZAJkAkJAAAAAAAABgMDBQUH2s7TzsjTtqWbpY6bhXUIdQUIBAEFAQIFAwIDAgIDz8/JysXFpqaMpJSKdX8EfwQEBAQEBQUFAgICAQEBzc3KxbbDq52VmZCQfn4FfgUFAAAAAQEBAAAAAgICBgYGAAAABAQEAwMDEhL2Evb2+vr6+/v7////////BQUFBAcHCAgLCgoKBgT1BPX1+/v7/Pz8////////BAQEBAQEBQQJBAgJCQXzBfLz+vr6+vr6////////AAAAAwUFCAgICgoKAgLvAu/v9/f39/f3/v7+/v7+AwMDAwMDCAgIBAsICQXjBd/j6+fs6ezs9vb29/f3BQUFAwMDBQkFBAQEBAQEBAQEAgICBQUFAwMDBgYGBwcHCAgIBgYGBggGBQ0BDQsBBAQEBQUFBQUDCAQECPcI9/cIA/YD9vYDBfMF8+0FCOkI6egIBdgA2NgA+/v7+/v7+/v7+/v7+vr3+vf38/Px8/Px4ufi5+fj///////////////////+//7+/Pz8/Pz88vPy9PT06ejp8fHx4+Dj5Ofn4ODQ4MPQ0MPQv8XMzcfNwLjF3NLc19fhzb7QwbTSyaegp5egn5imlpakp5ufl42bzATMBATMsgOjAwOjlAh/CAV/gQCBAACBhgR7BAR7BwMHBAQEAwMDAgICAAAAAAAAAAAAAwMDCAQIAgICAgICBQMDBgYGBQUFAQEBAQEBAQEBAAAAAQEBAAAA////////////////////////////////+Pj49vb2/////////////////////////v7+/v7+9/f39e/1/////////////////////////fz9/Pz98uvt6+bt/v7+/v7+/v7//f3///39/fv9+/j4+vj66uXl6enp+fn59vb29fX18/Pz8PDq8Ofq6OXl6enp19fX4+PjBAQEAQEBBQUFAAAAAwADAAADAgICAwMDCQcJBQcHAQEBAwMEAgICAQEBAgIEAgQEAQEBAQEBAQEBAQEBAwEDAQEDAgACAAACAgICAgICAwEDAQEDBAQEBAQEAQEAAAAAAAAAAQEBAAAAAAAAAwMDBAQEAAAABAQEAQEBAAAAAQEBAQEBAgICAgICBQUFAgICBAQEBAQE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AQEBAQEBAQEBAQEBAQAAAP/////+/v7////7+/v8/Pz29gT2CAQFBQUHBwcGBgYGAgL////////6+vr7+vv18wvzCwsAAAAAAAAHCgMJBQf////////6+vr6+vrx8QjxBQgHBwUHBQUEBAQEBAT////+/v74+Pf39vbv7wTvBAQGBgYICAgHBwcGBgb6+vr38/fw7e3q6uni4gXiBQUFBQABAQEAAAADAwMGAwYAAAADAwMDAwMLC8gLwMjRyeXJ1uXx5PHl8fEFBQUEBAQICAgHBwcGBKgEnKi3rcauv8fb1efW4ugDAAMAAAMDAgMCAgMFBZEFf5GmlreWn7fSw93D0N0AAAADAwMEBAQGBgYCAoECgYGZmaGWnp7ExM6/y8sAAAADAwMFBQUAAAAFAIkAhomdmaSVn5/Fw8u6vMIEBAQDAwMEBwQEBAQEBAQEBAQCAgIFBQUDAwMHBwcEBAQFBQUDAwMBAQEBCAcIDQcGBgYFCAUKCgoJCQkH2QfZ3wcB6wHr6wEF7Ajs8ggI9Aj09QgH9wP39wPh8efz8+rz+fP6+vT1+vn6+fn7+/v7+/v7+/v7+/v5+fn7+/v///////////7//v7////////////+/v6/ucLDxsvKycvNz8/Pz9zP1Nzi2+na2ujy5vLl6/GflaOanaeql6uZkK2tjbqNq7rEtsS2vcTV0t3S2t2FAYgBAYiCA3gDA3h1BZkFBZmnA68DA6/JBNEEBNEGAQYEBAQDAwMCAgIAAAYABgYDAwMEBAQIBAgCAgIAAAADAAADAwMBAQEBAQQBBAQFBQUAAAAEBAQFBQX7+/v5+fn////////////////////////////////28/by8vX+/v7+/f7////////////////////////t5+3n6+38/P38/P3////////////////////////l5ern7Oz5+fv59vv9+v76+v7//P/9///////////a1eHX2+Hr5ubk5OTm5u3m7e3x8fbz+Pj5+fn8/PwICAUBAQEFBQUAAAAEAgMCAAMCAgIDAwMFBQUFBQUCAgIHBwcCAgIBAQEDAwMDAwMBAQEAAAABAQEAAAAFAgMCAgMCAgICAgICAgICAQIDAQMBAQMAAAAAAAAEBAEDAwMAAAABAQECAgECAQEAAAAAAAAAAAABAQEHBwcAAAAHBwYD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AAAAAAAAAAAEBAQDAwMAAAAAAAACAgECAQEAAAAAAAAAAAABAQEHBwcAAAAHBwYDAwMBAQEBAQECAgIBAQECAgIAAAD/////ycm90c3Fo6yOsJOTfX0DfQMDBAQEAQEBAAADAAAA0srMzsnQraSOppGReXkGeQYGAAAAAAAAAAAAAwMDz9rJ2tTJprqPurGPd58FnwUFAQUCBQUCAgMCAwMC3+Xa5ODZw8y7y8u6rL4IvggIBQUFBQUFBAQEBQUB7+/s7uvr3d3d3t7e1dUJ1QkJAAAAAQEBAAAAAgICBgYGAAAAAgICAQEBDQ3fDeXf6Ozw8PPz+fn5+/v7AgICAAcHBgYFBwcHBATxBPHx+Pj5+fr6////////BAYEBgYEBAUIBQgIBQbyBvTy+vv6+/v6////////AwMDBQUFCAoKCgoKAwP0A/b0+/v7+/v7////////AwMDBAQECAgIBQkJCgr3Cvf3+/v7+/v7////////BQUFAwMAAwMDAQEBAgICAgICAAAAAgICAQEBBAAEBQUFBAQEBgYGBgYGBQcBBwEBAAAAAQEBBQUDCAQEBdEF0cYFA6sDq6IDBZMFk3UFBnYGdn8GAH8Af38A2ubP5tTOucSxxMWypb6NvqiNjquWqamUk6+TqqGQ8/Pk8+3k2uPc5OPe2t7L3tHLzdLNzs7IzdHFyMS8/////////////////////////////v7++fn59fX1+vr6+/v7/Pz8/Pz8+/v6+/r6+Pj49/f37+/v7Ozs9gT2BAT29Qb1Bgb19AjyCAXy8ADwAADw5AbkBgbkDAgMCAgLBwMHBgYGCwQIBAQIAAAAAwMDCQQJBgYGAgIGBQUFCQkJBwcHBQMFAwMFBwcHBQUIAQEBAAAA/Pz4+vr19Pn09/Pz7+/n7+fn6Ojo6urq4ODe4eHf/////////v78/v78+/36/fr6+fn5+fn57Ozs6uXq/////////////////////////P78/v787PTm9Ovm//////////////////////////////3/+fTv9fXx//////////////////////////7+/v7+9/f3+fn5AwMAAQEBAAAAAAAAAAAAAAAAAgICAQEBBwcJAwYGAQEBAAADAAAAAQEBAAACAAICAQEBAQEBAQEBAQEBAgECAQECAAIAAgIAAQEBAQEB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AgEBAgACAAICAAAAAAAAAAAAAAAAAAACAAICAAUHBAQEBAAAAAEBAQMDAwMDAwAAAAQEAgAAAAEBAQMDAwUFAgQEBAMDAwICAgICAgMDAwEBAQUFBQQEBP/////4+Pj39vbw8Ojw7Ofd4wPjBwMFBQUEBAQGBgYGAgL////+/v74+Pj4+Pjw8AjwCAgAAAAAAAAFBQAIBQX////////6+/r7+/rx8wXzBQUHBwUHBwUEBAQEBAT////////7+/v6+vr19Qj1CAgHBwcICAgHBwcGBgb////+/v76+vr5+fn19Qn1CQkFBQABAQEAAAAGAwMGAwYAAAABAQEBAQEGBocGfoeYj6KTnaa+t8a/zc0CAgIAAAAGBgUEBAQEBH0EfX2SkpuUnZ29vcvBz88ABAAEBAACBQIFBQIFBX0FmX2VrZ6ttZ7D0s/S388DAwMFBQUEBgYHBwcDA6YDraa4vMC6wb3Z2uTW6OEDAwMEBAQEBAQCBgIHB8kH0cnT2tjV2tPp7/Xl5u0BAQEDAwABAQEBAQEBAQEBAQEAAAACAgIDAwMFBQUCAgIAAAADAwMBAQEBAQMBBwMDAwMBBQEKCgoJCQkEhwSHhwQBgwGDfAEFeAh4mQgGpwansgYDywPLywOXoZelr5uYrpGwp5OQpqymvqy4ycHHx7/W3NbX3dG+x8fOzs7NzcXQ0MnJ0djR39jg5eDh4dvt7/Hn6Oj39/r09Pn//f/9///////////////////////+/v7t6+3q7Oz4+Pn4+Pn6+vr6+vr7+/v6+vr6+vr6+vriAeQBAeTvBu8GBu/yBfMFBfP0A/QDA/T1BvUGBvULBwsICAgHAwcGAgYIBAoEBgoDAwMEBAQJBAkGBgYAAAUFBQUHBwcEBAQFAwUDBQUICAgFBQkEBAQFBQXk5OTY2Njq6urm5ubn5+/n7+/y8vL19vX2+Pb6+vnp6enl5eX4+Pj39/f6+vz6/Pz9/f3+/v7+/v7+/v7m7+bv7+b6/Pv8/Pv////////////////////////y9/L5+fT9/v3///3////////////////////////59Pn4/Pz///////////////////////////////8HBAIBAQECAgIAAAACAgACAAAAAAABAQEAAAAAAAACAgIGBgYAAAABAQEBAQEBAQEAAAAAAAABAQEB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tJ7onuXoCA8YDxkYGBmeGaCenqDloOTlDwIZAg4ZGQ6gDsCgoMDkwOzkCgwODBQODhTMFK3MzK3zre7zDAUUBRoUFBqtGqGtraHuoejuBQYaBhIaGhKhErChobDosOboAgkOCRMODhPAE9HAwNHs0f3sCQkTCQ8TEw/RD9bR0db91v79CQoPCg4PDw7WDszW1sz+zPP+6PS09Lm0tLkXuR0XFx0SHQsS9PS59Lm5ubkduR0dHR0LHQsL9Oa55rC5ubAdsBIdHRILEgYL6/3k/f/k5P/l///l5f/o//To/f3//f/////////////0//T0/e//7+z//+z/7Oj//+j06Ob0EgsICwIICAILAgULCwUCBQkCCwsCCwICAgIFAgUFBQUJBQkJCwYCBgUCAgUFBQgFBQgJCAoJEggeCBgeHhi0GJ60tJ7onuXoCAsYCxMYGBOeE6CenqDloOTlCwITAg4TEw6gDsCgoMDkwOvkCggOCBQODhTEFK3ExK3vrezvCAUUBRoUFBqtGqGtraHsoejsBQYaBhIaGhKhErChobDosOboAgkOCRMODhPAE9HAwNHr0f3rCQkTCQ8TEw/RD9HR0dH90f39CQoPCg4PDw7RDsTR0cT9xO/96PS09Lm0tLkeuR0eHh0SHQsS9PS59Lm5ubkduR0dHR0LHQsL9Oa55rC5ubAdsBIdHRILEgYL6/3k/f/k5P/l///l5f/o//To/f3//f/////////////0//T0/e//7+z//+z/7Oj//+j06Ob0EgsICwIICAIPAgUPDwUCBQkCCwsCCwICAgIFAgUFBQUJBQkJCwYCBgUCAgUFBQgFBQgJCAoJEggXCBgXFxi0GJ60tJ7onuXoCA8YDxkYGBmeGaCenqDloOTlDwIZAhMZGROgE8CgoMDkwOvkCggOCBQODhTEFK3ExK3vrezvCAUUBRoUFBqtGqGtraHsoejsBQYaBhIaGhKhErChobDosOboAgkTCQ8TEw/AD9HAwNHr0f3rCQkPCRMPDxPRE9HR0dH90f39CQoTCg4TEw7RDsTR0cT9xO/96PS09Lm0tLkXuR0XFx0SHQsS9PS59Lm5ubkduR0dHR0LHQsL9Oa55rC5ubAdsBIdHRILEgYL7v3t/f/t7f/u///u7v/o//To/f3//f/////////////0//T0/e//7+z//+z/7Oj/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IRaBtcWdOClGIRgWeZqqji8+QBgIGWiQoHxCRx8IEx5+mqN4QUYXEyQtg5yncC9OHSQoLqK4r3AvRTEoKjK01L9sNUs2KhZAwOzXdjdNPxYPYdP45HlUT0QPDlTh/+h5UlJRDhJU5P/pal9ZLBIQdeT/5mxjbiUQGXXs/+xqVFAeGRx38P/pX0lGFhwbeO//2FhOTyobH5H4/9xlZz4UHxyU+P7iiGk7FBwaqPn+5LJqOh8aH6P7/+3Ab0QfHyew+P7uynZdCCcir/T76b5uWw4iJLLo8eTQlFkmJCKg1+ThypVLHSInk8DQ2NOhNxUnJomuwtXTkDoeJht5lrfMzIpPLRsxfYyyztWGTxkxN5iasc3QklMiN0qurrfNyJE8IkpRx8vCyMSWSBtRaNfl2cvEoUsbaHbm9OXBu5NOGXaF8v/qyrWNSheFi/T/7cm2lUcei5j0/+q9pINRIZii9f/iuqJ8Pyiin/v72qSfdjEmn5z2+LJSjGgpFJzu//3GWXVxf8Tu/v/83I9sebXq/vv9/e62joi68Pv7/f3vzZOOwfH7+P3799uemMDv+PXy8fPbpJm56PXm4ubh0aGUs9fmsLG2urWEgZm2sDEoNTw2MDAtMTEHDRAVCw4UBgwHBw0RDgsHDAcMB/nw5dfFtq+ztbzH3O75/v////////////////759+3fzr+zqKOmtMDX6/b8/////////////////vcWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWyMjMzcjAx8bEy87HzMzExsjF2NDTys/K0NXUwMgvLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vu7SrqqStoaumra22tbmxur3DxM3Q0NDLytG/vLv47+TXzLu7uby8xtzp9fz///////7+/v3+/v79+GNgV1hUU2BYV1ldTVhWVmZkXW5jZFFZUWxOZl9j9PT09PT09PT09PT09PT09PT09PT09PT09PT09Pj4+Pj49PT09PT09PT09Pf09PT5+fj4+Pj4+Pj4DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCIoIiImISEaGxgYGxskJCQlKSUjIyonJiIiJSUi/v/////////////////////9+fLp3tPCurKuq62yucva6/P6/uTn5ejp3+rr6evr6ePs4t3s5NvX2drJtLino6Wtrq/AzdXi1eRGSUdPVlZLS0RPRlVER1NITE1OQEdHPTgvNzY4PDwxL0ZIRFBGDR4XFRAUFBoREhETDhwfGBYSDRYREhYRGhkaEBgXGhgXERgRDQwGBg4LDAQLCQ8PDA0KDQsJEAkDCgwOChIIEAwICgUMBgwDDQwRDxgVDg4aGBQYFBQjEAwTCxQQEgwUEQUMGg4WGxwUEhMTDhARR0dKTU1bTUlMVE5GVEpKW0NKTENLQzY/P0Q/Nzc5RkM4QkpXR93f4N/j3uvq4+nh6+jl5t/f4tXRxLywsKano5+mqaq6xr7I193+//////////////////////358une08K6sq6rrbK5y9rr8/r+");var uu=Uint8Array.fromBase64("/v/////////////////////////////////////+/fz8+vj17dxWCgUHBx6ixdLV4uXo8vT1/vn6+////////////////////////////////////v38/Pv18u3jfgoEBgofu7/G19rl6/T29/n5+/z9/f7///////////////////////////////7+/fz6+fbv58QUDAYGMMTM19/l8vT19/j5+vz9/f7////////////////////////////////+/v38+/r49vLjHwYFDbbY4OLl5/Hy9/j5+vz9/f7+//////////////////////////////////79/fz8+/j28WsWFTrg6err7e709vf6+/z9/v7////////////////////////////////////+/v39/fz8+/j2a2Xm8vLz9PX2+fr7/Pz9//////////////////////////////////////////7+/v7+/v39/f38/Pz8/Pz8/f39/v7+///////////////////////////////////////////////////////////////////////////8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9/fz9/fz8/Pz8/Pz8/Pv7+/v7+/v7+/v7/Pz8/Pz88vX19PT09PX19fX19fXy8vHx8fT09PX19fX19fX19fX09PT09PT08/Hy8/Hz8vLy8vLy8vLy8uXk5OTi4+Pk5eTj4+Tl5+fl5ubl5eXl5uXk5eXm5ubl5eDi4+Tl5OTj4+Xl5ufm5ubm5ubk5eXV1tPS1NTQ0NTV1dTV1tbW1dfY0tjX1dLR19HR1NXU09TV1NXW1tbW2tHR0dTU1NrZ2NrX0dXVu8HAvL69vby9uru8xMnFxcDBvby8vLy7wLq6uri3t7e2xMbFxr6/wsLCwr+9vb22ubm/v7++u7KysLKwq6WsqamhoqWlo6WlpKmoqLC0trWxr7Wvr7OysqmqqamwsKysrbGxr6eorq+pq6qqs7KmnaaipKSkoaGrq6ejrLCur6Skn5+en6Oio6yvrqaloqanpKSsqqipqaeoqKqtrKyhpaampaWmqqusr7C1tra2sa+qtbS0srW2srK4uK2pqaqrsbK1tbK4uLezrrCxsKiot7e2trW4t7SqrK2tqsTFxMDAw76+wMHBwcHAv76+vr3DwL29vsHAvbi5t7e4ur29v769wr+/wMC/xMXFxMTCxcTExMTQ0tLR0s7Nzs/Pzc3Q0NHU1NPP0NDP09jZ2NLT08/Qz9DQ0dTU1NPT0NHQ0M/Rz8/Nzs/R0NDQ5OTl6Ofi5+jp6ejn5OTk5Onj5uXm5+fo6Ofn5+jn5uXl4eDh4eHh4uLi4ODe3uLi4uLj4+Pk5PLz8/Pz8vLz8/Pz8/Py8vPz8/T09PTz9PT08/P08/Lx8fHx8e7u7u7u7/Pu7+/v8PDw8fHy8vL9/f38/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f39+/39/f3+/v39/f39/f37/f39/f39/f39//////////////////////////////////////////////////////////////////////////7+///////////////////////////////////////+/v7+/v79/f39/fz8/Pz8/P39/f3+/v78/f3+/v/////////////////////////////////+/v39/fz8+/juYlzm8PT09fb3+Pn5+vv8+fv8/f///////////////////////////////////v39/Pz6+PfsdRIRPOHl6O3u8PHz9ff4+ff5+////////////////////////////////////v79/Pz79/Pv3yEGChK62N3i5eft7/L09ff4+f////////////////////////////////////79/fz7+fbw6ckJBwQNPsnT297n6ezv9vf49//////////////////////////////////////+/fz8+vj18eBpCgMHAh66xtbZ5O7w8/X29/7//////////////////////////////////////v38/Pr49e3cVgoFBwceosXS1eLl6PL09f719Onj2NbU0c/LsFAGBQcMWdvr9vv9/v/////////////////////////////////////++Pf19fTy8O7l48rIwrlSDQYHD4Lh7/n8/f7//////////////////////////////////////v389fb18/Hw4dza1dLOoxELCwu36vH6/P3+//////////////////////////////////////7+9/b39vXv7evp593b1s4gCggj3+/y+/z9/v/////////////////////////////////////++vj3+Pb19PLx7+7t7OflfhcUce/z9/39/v7//////////////////////////////////////Pv5+Pv6+fj49/b29fX09PCCXPD4+fr9/v7//////////////////////////////////////v39/Pv+/v39/fz8/Pz8/Pz8/Pz8/Pz9/v7///////////////////////////////////////////7+//////////////////////////////////////////////////////////////////////////z8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P38/P39/Pz8/Pz8/Pz8+/v7+/v7+/v7+/v7/Pz8/Pzy9fX09PT09fX19fX19fLy8fHx9PT09fX19fX19fX19fT09PT09PTz8fLz8/Py8vLy8vLy8vLy5eTk5OLj4+Xl5OPj5OXn5+Xm5uXk4+Xm5eTj5ebm5uXl4eLj5OXk5OPj5ebm5+bm5ubm5uXl5dXW09LU1NDQ1NXV1NXW1tbV19jZ2NfR0tHX19HU1dLT1NXU1dbW1tba0dHR1NTU2tnY19LR1dXAwcC8vr29u73Dw8XEycXFx8G6vLy8vLvAurq6uLe3t7bAxsXGvr/CwsLCv729vba5ub+/v77AsrKzsq2ppaypqaGipaWjpaWkqairsLS2tbGvsKmvs7Kyq6qpqbCwrKytsbGvq6emr6mqqqqzsqajpqKkpKShoaurp6OssK6vra2mn5+fo6KjrKyupqWlpqekq6yqqKmpqqiopq2spKGlpqalpaaqq6yvsLW2traxr6q1tLSytbWyuLi4tLWpqquxsri1t7i4ta6vsLGwqKi3t7a2tbi3tKussa2qxMW/wMDDvr7AwcHBwcC/vr6+vcPAvb2+vby/ure3t7i6vb2/vr3Cv7/AwL/ExcXHxMfFxMTDxNDS0tHSzsvOz8/NzdDQ0dTU08/Q0M/T2NnY0tPUz9DP0NDR1NTU09PQ0dDQz9HPz83Oz9HQ0NDk5OXo5+fn6Onp6Ofk5OTk6OPm5Obn5+jo5+fn6Ofm5eXh4OHh4eHi4uLg4N/e4uLi4uPj4+Tk8vPz8/Py8vPz8/Px8/Lu8/Pz9PT09PP09PTz8/Tz8vHx8fHx8O/u8u7v8+/v7+/w8PDx8fLy8v39/fz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P39/f37/f39/f7+/f39/f39/fv9/f39/f39/f3//////////////////////////////////////////////////////////////////////////////v7+/f39/v79/v39//////////////////////////////////////////////////////39+/n49fT08/Py7uhxY/b6+/z8/f7+//////////////////////////////////////7+/v36+ffz8evp5+bk49yFEwyC7fb5+vv+/v///////////////////////////////////v79/Pv6+Pb08eXj4d7c2tTJIAsLH97s9fj9/f7///////////////////////////////////79/Pr5+Pb08e/l4+HZ2M7JpQ0DCA224fD6/P3+//////////////////////////////////79/fv5+Pb18vDt4uDe29DIu2IIBQYJaODs9/v9/v///////////////////////////////////fz6+ff19fTp49jW1NHPy7BQBgUHDFnb6/b7/f7//////////////////////////////////////vj39f/////////////+/fz7+vn48vDu6+nVzL8UBgYIDsLY4ufp7O7z+/z9/v///////////////////////////////v38+/r6+Pf19PHu49jGFgQFBhLP3Ovu7/Hy8/z8/f7///////////////////////////////79/Pv7+vn49vXy8O3p1iIHBg0x1+Tt7/Dy8/T8/f7+///////////////////////////////+/f38+/v6+fj39e7s5+B4Dg0NdOXp6O/z9PX8/f3+/////////////////////////////////v79/fz8+vj39vTz7uzq3icTKOjo7O719/j8/f3+/v////////////////////////////////7+/v39/fz7+vr59vX09PPVauL19/j5+vv8/P7+/v////////////////////////////////////7+/v7+/v39/f39/fz8+/z9/f39/f7+/v///////////////////////////////////////////////////////////////////////////////////////////////////Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f38/f38/Pz8/Pz8/Pv7+/v7+/v7+/v7+/z8/Pz8/PX19fT09PT19fX19fXy8vLx8fH09PT19fX19fX19fX19PT09PT09PPz8vPz8vLy8vLy8vLy8vXl5OTk4+Pj5eXk4+Pk5efn5ebm5eTl5ebl5OPl5ubm5eXj4uPk5eTk4+Xl5ubn5+bm5ubm5OXl1dLT0tTU0NPU1dXV1dbW1tXR0tnY1tHS0dfX19TV0tPU1dTV1tbW1trV0dHS1NTa2djZ2NHR1cDBwLzBvb27vcPDxcrFxcXAv728vLy8vcDBurq4t7e3vMXGxca+v8LCwsK/vr23trm5v7+/vsCysrCysKukpqmxoaKlpaSlpaSjp6+ztLa1sa+1r6+zsrKrqqmpsLCsrK2vsa+rp66vsKuqqrOypp2hoqKkpKGhq6unq6ywr6+traefn5+jq6ysrK6urqKmp6SkrKqsqamqqKiqraSsqaWmpqWlpqqrrK+wtba2trGvsbW0tLG1trK4uLi0rqmqq7GytbW3uLi3rq6wsbCwqK+3tra1uLe0qqyxrarExcTAwMPDvsDBwcHBwL++vr69w8C/vb69wL+6ure3uLq9vb++wcK/v8DAv8TFxcTEycXExMPE0NLS0dLOy87Pz83N0NDR1NTT0NDQz9PY2djS09TO0M/Q0NPU1NTT09TR0NDQ0c/Pzc7P0dDQ0OTl5ePn5+fn6eno5+Tk5OTk5+Pl5ufn6Ojn5+fo5+bl4eHg4eHh4eLi4eDg397i4uLi4+Pj5OTy8/Pz8/Ly8/Pz8/Pz8vLz8/P09PT09PT09PPz9PPy8fHx8fHw7+7u7u/v7+/v7/Dw8PHx8vLy/f39/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/f39/f39/f39/v39/f39/f3+/v79/f39/f38/f/////////////////////////////////////////////////////////////////////////////////////////////////////+/f39/f39+/z8/P39/f3+/v7///////////////////////////////////7+/v39/Pz7+/r69vb19PPXTtX09fb39/j5+vv8///////////////////////////////////+/v38/Pv6+fj39vDv7uvlIw8g5O7v8fL09ff4+f7//////////////////////////////////v38/Pv5+Pf29fPr6uPcaBIOEX3l6evt8PLz9fn///////////////////////////////////79/Pv6+Pf29PLs4t/ZxigIBAoe3ubq8ez09ff4///////////////////////////////////+/fz7+ff18/Du6t/az8ERBgcHE77a4+fq7e/x8/z9/v///////////////////////////////v38+/r5+PLw7uvp1cy/FAYGCA7C2OLn6ezu8/v8/f7///////////////////778Z0wEgkHBgQEBQcDBAgMEieJ7/z+///665onFQkECQcEBgQGCQcKDiuQ8vr+///++/CeJRQKCgYEBAUHBgYJBxAmoe78/v/++/KNJBQNCAgHBAQABgQLCQ8qmvD7//8EBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBASYmJCQYycXCAkGBAQEBAQEBxAQJGaFoK2zs6CPWikQDAcHBAQEBAYGCAgOHmuQmJiYBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEpa2clGMgFwgIBgQEBAQEBwcMECllkJ+wsKmYjlQpEBAHBAQEBAQEBAkIFSdVlJSlpf/93iYOCwgBCAMFBhI33f3//cMeDQgIBgMIBAwLIrj9///9qRwOCQcDCAQHBxIep/3//c8tEgYIBAIGBQYPJsv9///97jcYCwYECQIHCxI45f7//fF2FRIHAwUFCRIYa+b+///99cs7GBAKDAEIFy7U+v7//vzqjRcLAwoLDieZ7vv+///9+O/XjS8PFh0sbeP0+v7///7yoywQCQoMGEKG9v/////9+vbu3tG9o7DS3O31+v7///7UPhwSDg8TEhku1P7////9+vbu59nRxsfY7PD1+v7///qVKRAWDgoQChkwvfz////9+vbx6eXNzNHi7vT4/P////VHIBEPBQcQCREWPfb////9+vby6erb0tjj8PT4/P///9ovFAoKCgQNCBMOLdv////9+vb07Onb3N3i8PT4/P///b4mFQgFCQMMBw0OIdb////9+vf07Ofb3t3i7/P4/f///5weEAgFCgUKBgMRGqH9///9+vfz797f3t3i8vL3/f///ZsQCgcFBwcJCAERG4r8///9+vfz7uDf3t7j8fT2/f///IwVDgYFBQQKBgQPH53+///+/Pvy7eDe3d3k9fj6/P///bQbDAMJAgAGBgoNHq3+///+/Pr39Onk3Ojs8vj6/P///dUcDgEKBAcHCggKHtH9///+/Pr39O7j4urs8ff4/v///epDDgUKBQUGBgkMNev9///+/Pr28+7i4err8vT4/P///e6dEgQFBAUGBQoTl/P9///+/Pr18O3n5enr8vT4/P///fXWMQQMBgUEBg412fP9///+/Pr37+3m5Ojq8vT4/v7//fXfmh8RBggFBRmj4PT9///+/Pr27+zv6efp7+70+v7//fXjx2AaDAsHGmXF5vT8///+/Pn27+zv7eDl6e/0/P7//fXpz6l8Ghghaa3S5/T8///+/Pn17vDu5ubl5u70+f7//vbp1LuPemx6l7fT6vT+///+/Pnz9ero5ubr7O70/P7//vbq2MCtj4iSqsTa6/j+///+/Pnz9ern6uno6/L2+f7//vju2Mi5oJumssnd6/r+///+/Pj27unr6ujn6/H2/P7//vny4c2+sq6wus7f7/r+///+/Pr27ejq6efo6/H1/P7//vnz59DAwLq3zNbl7/r+///+/Pn17efp7OXo6vD0/P///vnz6drOwsHD0eLo8Pv+///9/Pjy7eTp6+vn6+/0/P///vr0497XzM3V4OXs8vv+///9+/jx7eno6+vn6+/0+////vr05t/Z18/Y4ubt8/z+///9+/fx7ejs6urm6+7z+////vr16uDb2NHZ4+fu8/z+///9+/fw8ejq6urt6+74+////vr18ODc2dLf5Oju9Pz+///9+vfw8Ojq6uns6vT3+////vr18OHd2djo5erv9Pz+///+/fn48Ojq6er09vT3+////vr18eHd2uHo6urv+Pz+///+/fn29/Xx8PL09vP3+////vr18eHd4uHt6+rv+Pz+///+/fr28/Xx8PPz9Pf3+////vr28ejl4+3t6+rv9fz+///+/fn28/Ds8PP09Pf5/P///vz49unm4+7u7O/w9fz+///+/fn28vTs7PLy8/f5+////vz48+vm5O7u8O/w9f3+///+/fn28vTs6+3y9Pf5+////vz48+/j5+7u8O/z+f3+///+/fn28vPs7evy9Pf3+v///vz48+/i5O7u7e/z+f3+///+/fn28/Pq6+vt8fT3+v///vz58+/p6unm7e/z+v3+///++/n28vPq6Obo7fT3+v///vz38+/r7+nm6O3z+vv+///++/f29fPj4ubo6vT3+v///vz38u7w7+rt6Ofw9fv+///++/fz7OLj4uPm6vD2+v///vv38uvt4eLk5+vx/P7+///++/ft7ODd0Nnd5u72+v///vv07ufa087b4evv/P7////++/bu15JZTE+N0uzy/P///vv049aKNitJjsnq9v3////+++d1MhkPDQobLofo+v///vjnfB8XCwkQFCmB6Pr////98mIfFBAEBAcJEhta9f3//uxiJhgLCQkJCQoUWvf////9yDMPDA0EBAYFCg8eyf3//bwpEAgHBwYFCQUMI779///7xSMPCgoEBAUECgUa0P3/+8McCAcEBAQFCQUMHbT9/w==");var du=Uint8Array.fromBase64("BAMAAQEAAgICAwMBAwIAAgECAAMDAQADBAIAAgMCAQMIAgQDAgUEBgMEBAMKCwoFBwgHCAUBAw0Pgq4QIy1oix8IBwNB+c+PmqKspC0IBQhG+9i1xcXEsA4GCQNC++HOwMnTvyYGCQlD/uDP0Njc3EUGBQ5X/+ve2Nzj6kcJBw1K/+vg1tzk9GILBAta/+vg5+nv+EwMBA9d/+vk5uju+mMLBBBa/+/o6+jq+2kEBA9l/+/o4d/j+2EECxBu/+ng2eLi+3AKBgxr/+ng3t7k+3kKBAl8/+jg3d3k+34KAgqF/+jg3d3j+4wKAgmQ/+jd4+Lo+4cJBgqP//Lr4+ft/YgIBwyP//Lr5uft/ZwGAwqY//Ls5ebt/ZwEAgiY//Hx5uXt/aQHAgmU//Xx5urs/Z4GBgiU//Xx5+fs/acJBAeh//Xx5+fs/agGBQmg/+3p3+fv/aUMBgKg/+3l3+bv/akNBAWg/+7m39/u/aUIAweg/+7i3t/t/acFAwyh/+7j3d7m/aoFBA2i/+7j3N7h+6gKBwqf/+/j0dTp/acLBQqe/+/j2tzp/Z4NAQan/+/c3dzk/ZcMAwue/+/c3dzk/KEMAwqm/+no5Nvk/pgJBQah/+/o5Nvk/KYJBAmh/+/s5N7k/KEDAQmt/+/s5d7l/KYIAQac/+/s5d7m/J4IAAeU/vLs5eXn/I0IBgab/u7r39/o+5QGCgic/u/q39/o+5QICAuI/vDq39/p+4oGBgh7/u/q3t/p+3gFBwl0/vDo2uDq+30CBw5o/vDo2tzo+3AFCgdr/vDp2tjo+2sICwZi/vDp3tnk+2EICQZe/vDq1dvh+FYHCwZe/uzd1+Pp80wFCQlP/urZ29/i70kFCQhP/vHf1NXY0j4KBA1X/vHbz8zTxSIFAg08/u3VurrAsQwCAQ9M/uXCmpujoioBAA9L/tCtNSdliRkEAg0+89CMCQQFBAYCBQsWgK0ZBQICAgABAwUFDwkGBgABAwABBAQFAgADAgAAAgIBAgIDAgACAQACAQECAgUEAgEAAgECAQABAgICAgEEAwIAAwMBAAEEAgACBAIAAgEEAAYEBAMCAgIBAgECAgQACQcEAwMGDQMFBA0tnCwHAwhNgQwsXbnr+XIHAglRMwMjw+76/GoLAwldHAcJrvX9/n8LBAhfQhAOx/j9/m0LBQp22Kuc7Pv+/4wJBAl/7O7w+v3//4wEAgp99Pz5+/3//5ACAwl/+fz8/f7//4YCAQmG+f3+/////5ECBgWe+/7//////4wCBQWT+////////50HBAiT+////////54HBA2c+////////5gHBgyb+////////6MEBAqa+////////6QIAAiZ+////////6QIAwag/f///////6UIBQWg/f///////6UKBASg/f///////64MBQWk/f///////7YPAwqj/f///////64LAQek/f///////7cJBAyq/f///////6wOAg2q/f///////7wOAw2m/f///////7AOAw2m/f///////68LAgyu/f///////6ULBAyd/f///////64NBQ+m/f///////60JBgqm/////////6EMAQWd/////////6kMAgWm/////////6kLBgqj/////////58HBAum/v///////6AKAxGd/v///////6gGBA+g/P///////6AHBAye/P///////6kHAQme/P///////qkFAQyg+////////qIFAAya+////////qIIBAua+////////qILBwia/f///////qMMBAyb+////////pMIAg2I/f///////qILAA2J+/7//////owKAg2K+/7//////pAIAg+H+/7+/////o0IAQ+N+/3+/v///n8IAgtz+fr8/f7//o8IBAh77u3w+P7+/nsFCAhr2Lqg7f39/ncFCAd0RwsMx/f9/ngEBQdRHgkHuPj8/mkHBghLLw0jxe75/nMCCAc/exY8Z7/m+FYBBgACCgQGBgssmCgCAwAEAQQGBwQEBQkEAwIAAQICAAIDBAAAAwMAAgICAgMBAgQEAAIAAgMCAgEBAwMEtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJmys7S+xsfIydHR1M7LzNPT08rIw727ubi7q62rqaehn6Oiopl/n6u6vsrQ19jY2dvc29vV29vS0s/NxcK2sa2nlYuEf3Jua3h/Zo6ntcXN3efp6+vr5ODf3+Hg6NrY2M3KxsO+tp6VcWFKLiooZlFsgKO81uTu8PHx7uzl4+Lk5Ovh4NvT0c7Lx7ysnXlWHhENDlEIESRToMzi8Pf6+Pby5+Hk6Ofu3ODe2tLR1NTTxbeVTxcOBwUIBAUKEE2u4PT8/Pv48u7j4Ono597h3NzV193f3N/RqWgWAwIBBAEAAwsYhdD3/f/++fTv5eLj6erq4t/Y2eHt8PHy6Ll6EAEAAQEBAgICCzrL8f3///r18Obl5Orr4+Pg2uLr8PX4+vDGTgwBAgEBAwIEAgsxyfL8///79fHo5uXk7OPj4uTq7fL4+/zuxjILBAADAwICAgQGJr/z/v///vry7+fl5O3j4+vm6+70+v3+88UdCwEABAIAAgEHBSTH8v7///77+PHv5unl7Ozs5+zw9fv+/vDFJQoBAwIAAAMDBwQkye7+///++/Tx5+bp7vTs7ejt8PX7/vzxwSUKAwMDAAMAAgQGN9D0/////vn16+jq8e717e3r7fH2/P/+8dI1DAQBAgMBAQMEClrU9v////769uzp6/Hv9vbu7O7y9/3///nWSxEIBAUBBAQHBRSU4/f////++/Lu7fPy9vb39/Pw8/n9///53Z8YCwkFBAgJDBBExO76//////jz8PTz8/j4+Pj59/r8/v///OvHVBYQBAgQFihjttry/f////78+ff29fT5+fn5+fn7/f////3w4LBgJxcQiaCszNrw+v7//////fv5+Pf2+fn6+vr7/P7////+++3ezrCkidfb3ezw9v3///////79/Pr5+Pr7+/v8/f7////////38efg3dfy8vb4+vz+/////////v39/Pz8/Pz9/f7//////////vn39fPy+/39/v7+//////////////7+/v7+/v////////////////37+///////////////////////////////////////////////////////////////////////////////////////////////////29qmQwEEBgIDAwMGBWN6PwICBQIDAghYm9TPxrVkFwYBBz2c1OTw8PDpx4soFwUDIXi71duPhW9JHQcHBQQJAgQOX1pdHAQCBQEJHURxjYZ4W0I5IBogJzlPbI6mjmxHNiseIxUvRWpyjyUgGRcRCQkJBAQEAhQUGhUPCAgICgoKFRUbIh0UDwkLCwsLDhEcIiIcFhYNCgoKChATGR0lCQkKCAMDBgACBgYHBgMGCAYEAQADBAUEBgcHBAYICAYEBgIEAgkJBQcFBwwFAwMFBQQEAgkDAQEAAwMBAwMDAwUCAAIDAwIBAwMCAgMDBAACBAABAwQCBQMFAgEDBwICAgQEAwQDAAQCAwQICQABBAQAAwIEAQMGAgECAAIDCAQCBAcDAwMGBQMDAAcEAwwJCRITEAcKBQYAAQIGBgUEGhQUDQ0JAwMDAwMDAwMDBQUFBQUFBQUQEBYWEBAQDAwMCRMcJD9kaFtSNxMMDAwHBwwUFBpuTD0lHRIQDgcFAAEMHicgGBITFREZFis5aWRWSzQlISAoLFytvtPazcWjWjsfIyMpMj5bbtvapkMBBAYCAwMDBgVjej8CAgUCAwIIWJvUz8a1ZBcGAQc9nNTk8PDw6ceLKBcFAyF4u9XbFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFSAziqy9x8fHycS9tLGwoZiOd0ETFBYTFxofQ1x8f4ubkJBkKiBc0eLl6Ofn5uXZ3NvX1s7EwJ9oCgUJChAPFiVhoq2zwr/LxsRc6e7v9PPy8e/s7unn5NnRyLSuZAkKBwYKDQUQabjD0+Hq7uvt6e70/Pv5+Pj19PP27OfbyLyokW4BAQMDAwwPGnvN3e309/n59e5Sfev8/f38+/z6+fHp176ebEMlAgEDAQsWKzO95/X6/fz644xSHSVX5v///v/+/Pnx5r2mNBYIBgUFBiEmYKnd8/j8/v//1T4YHQ8PG3L5///////+9ty0Qg4JBgYGAwVBl9Dn7/f7/v//9YEgEQ8KCw0mr////////vXTlB8GAgQEAQAEF4vL6vT6/v///8ImEgwKBwcGGVb+//////7w0lsTBgYCAgICBg5UyOj3/P////pDFA4JBwQHBRMp3v/////+8Ls3BQAGAAECAgUJMcXs+f7////aIgoGBQQAAgQLF7L//////eq4KQYAAwQCAwMCCCq96/r+////pxwKBgUAAAMEDRa///////zmtiIHBAMCAgIDAggjtuf6/v///6oZCwYFAAMIDQ401f/////85rYwDAUDAAIEAwMDJLjt+v/////fMBIGAgMECAwYSv3//////uy+NwoBBQICBAYABTfB7fv//////WEbDgUEBgoSJ9n///////7tzF8PAgMBAQQHBw9Tw+z9///////XMQ4MBgwULIz2///////978aDFwkEAwIFCQcjhczz/v///////YsfDwwpL4Tx/////////fLaqjgSDAUHCAwSPqzT9f/////////vYy0pn8/0//////////v15L6YOSERDxAZNY3E4fr+/////////+zIn/////////////78+uzevqd5Oh4+eabE3uv7/v/////////////////////////+/fr18N7LxMCkusfR5uzy+v3//////////////////////////v37+vfx7+fl5eXn7fH09vz///////////////////////////79/Pv7+vj39/f3+fr6+/z9////////////////////////////////////////////////////////////////FRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVRE1xmKi6urG1wLGhkX6ESVs/KiQWDQgNDQ0iK0ZIU19XfoaIipiSkJGIXktE2Nnd3t7d4eDbx7SKWEItPiMeJCAaEAIKDxgkGCMoNEFBbZyoq7u/x8rTzs7Y7O7t7O7t7+7o15wzJhgiHSQUFhkTCwkICgwKExsYGx0iKYjK0Nrf4+Hj5ejs9vj49fn4+PTvrVscGA0XFAgSEg0KCQcFBAUJCxENFxUSHVbI4+nt8fPy8fX2+vz8/v7+/vrwuVcfEBQTBhQRDQUHAwIBAgEGCQoKDQ4OGFLP6/H2+Pn6+/r6/f////////z400sbERgPEA4IAgQECgUAAgQCAw4KCg8NHVLX9/v9/f3+/v39///////////+0EkXExYKCwoCAgkHBQICBAQEBAkBCw4QFlXg+/7+////////8vn/////////+2knDwkMBAkJCgsEAQAABQcCAggOCxIKH2Tu/v/////////ykuT2/f//////+48fDhMUBg4EBgQCAgQDAgQFBggPDBIPIo3+/////////euSKF3n+f///////9IXCA8RCwsGBAACAQQBAAMEBQMOBhEOI8P////////z01wommdN6/r//////+kzHxEOCQcFBAQCAgIBAAMEBQYLEQ8cK+///////vffTl2a++1bcvH9//////hmIhUOCgYIAgIFAgEAAgQFBQUKDhclYPr/////++t1X+372v/TJoj2/v/////AIhoSCgcIAQADAQMBAQMEBAQHDhYmvv//////+3015f/aovPmKVHn///////xNhkSBwYJAgQCBAICAwQEBwQLDRo44f//////7zYq3eKiyf+9Oan9//////+tKSAWBgcFBAMDAQIDAgIBBgcLDRMbqP//////9Ic2tv/J+/d+lvj///////xrHRQRBgUFBwQDAQECBAMBBgcJFBMkSP///////feGevD7r5Fo7/v//////+cnHxkTBgUGBgACAwIEBQMBCAYHDBgVNO////////ztc3CvOn/p/f///////7UnDBkJCwcEBgACAQIEBAQGBwMLDxMRKKP7///////96ZA6yuv9/f//////94EeChcCCQsCBwIDAwQEBQUECAcNEAwZFHf//////////O3K////////////3VMTCxkMDgcIBQkHAwQGAwEECAoMDg0UFUbm////////////////////////xEccEAoNDQsJCAgJBwYEBQUICAsKDxMQFD66///////////////////////8tDUeDxAPDgwEAAUKCQUEBAgHDggNEQ4PGj6w///////////////////////4qzkZExURCQsNCAcNCwoKDBMUCAoSDhEWG0uY+v/////////////////////upEEaExAQEREREQ4RDxESCgYIDxYUBxQcIEOr8fn////////////////////zy0crHRcSFhwTExkVDhMTDRIWGhwVEhIfJFCp7Pv/////////////////+/zYxmFCJyolHyolGCEZEBgdHh4cHS4oJBkiLWux5/D8////////8///+vLy9dfjuHx0WjYoQTtDQzEqMSwqGi0uLh86LUBIaou9wubr9/r/+f/zj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+PNC4qIxoYExcdHBIaFhohIRsXHh4cGxQTHycjHy8tLS4uLR4bFhYXIyIcIyQkIyUhIiEZIxscIScmLSo4NNrZ2M/Qxcq+v7+3wMXNx83NwMbAxb+4v8TGz9DX3dfc3dTMxcrKyMPEw8fGyMjSytLCysPAxsfPyNPU2toCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIJCQkJCQkJBQUICAUFBQUFBQUFBQcHBwcHBwcICAgICAgEBAYGBgYGBgYGBgYGBgYGBgYGCQgKCgoKCgkJAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD6u7p6uvn7Ojq5/Hx6enu7+/k5urw7O3t5e3r6u7u7evr5/Dk5Obv6Oju7e3t6ufn7enq6uvr6fDr5+vu6jQuLiMiGBgdHRwiGh4iIScoGB4eIBsbEyYnJy42LTUyNy0tGxYaFx0iJSMmJCMlISghKSMbHCkpJi0yNDTa3d3f19DR0M7O0dLN1NXV1MzSy8rExcjJzdLX193d3N3b2dbKysnIy8rKxszI0tLSysrMzMjHz9LT29raAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICCQkJCQkJCQUFCAgIBQUFBQUFBQUHBwcHBwcEBAgICAgEBAYGBgYGBgYGBgYGBgYGBgYGBgYICgoKCgoJCUpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSvr38vz+/f/8//z/+v74/fr/9P/99v38/Pf7///89/r2+vz9/vv5/ff+//75/f34+v738fr+9/r9/vf++foQGhAVFhoTFxgWFRoaGhMaEhoZGhsVFBMfGBYfGRUZFxUUGxYWFhcdDxUVFhccGAwUExQRFRYZFxESHBYQz8/Q0dbN19DR0dHYzdjO1dTW1tLRxM/I0NHP0NfK19Xaz9fKysrJyMfJxcvMzNLS0tLUzMjTzs/SyNTazwICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgkJCQkJCQkFBQIFBQUFBQUFBQUFBwcHBwcEBAQEBAQEBAQEBgYGBgYGBgYGBgYGBgYGBgYGCAgKCgoJCQn/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////MxooGgQoKAQoBAQoKAQxBCgxGhoEGgQEBAQEBAQEBAQoBCIoGiwELCsEBCsEKy8EBC8iLzMi3+np6f/p6f/l///l5f/a/+Ta6eb/5v/////////////k/+Pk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///++fLn4dnZ3uDo8vb8/v////79/Pv6+fj4+/n6+/z///////////37+ffw8PDz+P3//////////v39/Pz8+/39/v7+/////////////v79/fz9/f///////////////v7+/f3//////////////////////////////////////////////////////////////////////////////////////////////////93Xn00MBwMEAwUHBA1xc1MZAwMCBgMIcJjP2dOydR8KCAY0n9Ll8e3v5syMHg4GCgt5rcjdalkyMSMQDAgIBAACBiQlIRETDxEPDx8qS1ZkW1MyJx4XIy5nn8bK0cu/n2k3IhYfJTBHXWohFBMMBgYGBgYDAAICAgULBQUGBgYLCw4TGRkZGRMMBwcHBxUkO2RrdVcnGhQUCg8NEREUIQUGBQkHAwQDCAUHBAUBBAUCAAIDAwEBBwQECQoJBgcCBQYJDA4LFBMPEAkAAQYGBgUEBAYFAwEAAgEDAgUEBQIDAwMDAAEBAAMBAAMCAgMCAgMBBQIABAYFBAUBBAAFBAMDAwMDAgQBAQMFBQcEAAABAgMGBAUFAQIDBAQFAAIDBgQIBQYECAUEBgcGAAEEBwYDBAMKAgAIBgUDBAYFBSIaGg8PCAgFBQcJBgwQGRAQCwsGBgYLERcgFyAXEQsLCwsLCxYbGycfHA8JCQkJCQkUFBwiiINvQx8IBQYDBAAGCGlnUiQMBQcIDRdBaH6SdGJNKxsVIiA2UXCXl5RvSTkmKiQhOkd3gYjd159NDAcDBAMFBwQNcXNTGQMDAgYDCHCYz9nTsnUfCggGNJ/S5fHt7+bMjB4OBgoLea3I3RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRk4cYmTq8DBwcLCyMjFvrynhDkeJ3aChYOLf31fNiIjDAoSDhg4cqG8xsvP0djZ2+bk5ufn5d/MWrjH0Mi8v7GeZRYTDgkHCQ0QcmSowsXL1Nnr7vHy7u/v8vLy7+jp6OXi3dvUyWUUDwsGCwkHC2RznqS4y93k8fP29/n8/fr7+/rw8/r29O/s4NJyHxAJCAUFBglzK0Jsm8DU6vP5+/z8/v//+umHZ3/l/fr4+PPswjwbFhAKBgUGKwcMDzqiwef0/P3+/////OpgHhspSuT//v37+PDluFQvFwoCAAcFBQkUT7Hi9v3///////hgIQ8OERpi9v/+/fz29OnJojwJBQQFAgMFCx6Q1vX///////+/JhUJCAoRJNf///79+vftyYUaCAUDAgEBBAUPaM3y/v/////2WRsMBgYHBxlR9f///vz568BeEQUDAgEAAAMGDTfG6f7/////2TMMCgUCAgULK9j////++erFOQUIAwEAAAQFBAgouuj7/////6obDwQGBAIFCRiz//////vqtyUEBAMBAAICBgEIIbTr/f////+yGA0ECQUDBQoSnv/////87bcdBAUDAAIBAgQFCiq16f3/////2C8YCQcFCAgRIej//////em+IgUEAgIBBAQCBQk7wO/9//////xfHBEGBgsOG4D0//////3uwTcNBQUDBAMGAAEMSMTw/f//////2SsUBwcMFy/Z///////888VTFAUEBAMCBAADIoDI8/z///////iUIhkRESuh9f///////fTWjxwKCgMCBgYFCTyw1Pb9/////////WspIyCK8/////////3z3KZDGAwIBhAQIDaRz933/v/////////ryqjA///////////98ePJj0IeERAfRXykxtvw+P7////////////9/////////////fvp2suogUYflrjKz9zq9fr9///////////////////////////58uzf18G1luXl5e/1+vz9/v///////////////////////v7++ff08O3r6eX5+fr8/P3+/v7+/v///////////////////v7+/f38/Pv39/n5/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/hEREREREREREREREREREREREREREREREREREREREREREREREREREREREREREQoWDh8kOm5wcYyWpaOptLuzr7CCZ0tHWXBzipybkImHhnZVW0pHPjQhFw4OCgkPDhYtHyUpHk1lkMvT3+Xi3N/g5OHQ0dLRzsvIxbmxj3FZLzEzKCMgGBAOCQcHCRUUGRknFx8hOpXB6u3u8/Lu7+zs5+Xj4drW0cy7jy4aFA4cFxYSDwoDBwAHCAoPDw0SExIZKlKz8vP39/z49fv6+vb08u/p5NrFZScWEg4NDAsHBgEAAAcJCAkNFRENEQwSFFW+/P37/v7+/f39/fr6+fb07+q9SRgMFg0MEQkJBwUFBwYHBQEHDQ4EDhARG0/Y/v/////////////+/Pv5+fLKTxcREQsNCAIGAwQGBgEDBwUEBQsGDBQPGkXf//////////////////79/PjhVB0SDwoIBgQFAwIAAQIFBgcEBQcQExcNJFvn//////////3z/P7//////v3wXB4WDw8OBgQGAAIAAgEAAgcFCgQMCA0SH3/0/////////MyU3ff+//////71exwLCgoMBQcGAgIAAQIDAQUBCAYNDxEZJMb////////441E4YeP6///////+xh4XEQkQAwcGAQMEAgEBBAUFBwcJEBkYLvP///////nbX2CVXUrd/f7/////7DUaDwkLCAYCAwMBAQABAwMIBAgLERkkd////////e5tZOj56Hdx3/r/////+2onFBQKCggDBAIBAAEAAwQFBQgLDxg0rf//////9Y4ty//f/LssfPb/////+780ExQLCAcABAICAQACBQQDBwYMERhP0v//////6T8v7umh3+AnPu3//////9NBExEMBwYABgIBAAEBAgIECQULBRYswP//////9Zkw0/7T+9Mvmvn//////74wIRIQBwgABgIBAQMDAwUGCQIMChIiUP3//////OyUhuX741mF6v//////+l4cGQ8JBwUCAwMDAwMEAwQBCAAODxodNfD///////3wcmmvXGTy////////6CoWExAIBggJBAMAAwMGAQABCAcJBhMZKKj////////965U/iej8////////qiQUChEKBAMJAwQFAwIEAQICBQoHDRURGm36/////////vfK8/3////////vbR8OEA4MCwgECAYCAgQCBAEFCgkLDw4MIE7Y//////////34+//////////kVR4NEg0DCQgFBQYFBAoHCAkNCQUOFQ4PGEjB///////////////////////APyAOBw0GFAcABQcGCgYHCAsFAwYSBxQXDDqp+/////////////////////uuMRwPDBAPEgwFAwMFBgkKDgsJCw8RDBIRFTGr8v////////////////////mtPRcOFRENDwwPCwoICRARCw0PDxgSEhARHEKa5/v//////////////////+CRSCIUEA0REhESEBEQEBYXCwwSFhsXFBUbKVGq2f//////////////////9+WkViccGRMOGBQXGRUUFhgYGSMdIh4WGCMfLVa21uzz////////////////7N66YjwhGiYcFR8fHRwaGCoYRTBDQjlEST89YrC289vp9/j4/fv6+/r9+fP077+5hl46XD9BMkoiRjErKnNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc9va2dLRx8bCyLvEycnJyc3HzczDxrDGxcbO0tPU4dXb1NHLzMzIyMDNxcfBwsfCw8LBwcnLyczNzNTV29stMyQsJh8fHBwdIxsaHB0dICAaGRsdGhkXGSEnLyotKishHx4jHx8bIiceHxkoIyAfGRcSFRkYIC0pKS8tBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUF7eXu7err6eTu8u3t6ujs7Orq7e3q4vHn7O/l7PHs6fPv6+/r8fLq7+rv6uro6+vv6e/u6O7p6e3r6+3o7QMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwwHDAcGBgQEBAQEBAYGBgUFBQYGBgkJCQkJCQkJCQkJCQkJCQYGBgMDAwUHBwcHBwcHBwcHBwcHBwcGCwzb2tnW1tXUzMjIzcnJyczNzc3My8rJyszN0dLT2+Hh29jS09LMy8rLzc3MzMjHx8PIz8jOzs7OzdPU3NvbLTMrLiYfHxwcHyMhGhwdJCAgIRkVHRoZGyEmJy8zMyorLB8eIyMfJSIhHhkfKCMgHyAdGRoZICEoLyk4LUhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISPr7+fv89Pn+8/f59/72/vj5/vrs+P/5+fP//vj9+/f/+Pz/8/b0/vz4//X7+/j7+/n+8/n6+vz59v32+PoDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMMDAcHBgYEBAQEBAQGBgYFBQUGBgYGCQkJCQkJCQkJCQkJCQkGBgYDAwMHBwcHBwcHBwcHBwcHBwcHBgYM0NPW0snVyMnKyMzN0czM1NTNzMvLyczQzdHOz8/b0dvN0tPS0c3Ny8jNzMzIwsfIy8vIzs7Ozs7O0tXQ0BIQEBsVExgWFRQdGxoQEhcUGhoTFRMaGRcZGhYVFBYWExYRFxcYGRUWHB4ZGR0dFBgTEhIPGRgaDxYbGxL/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBwcHBwcEBAQEBAQEBAYGBQUFBgYGBgkJCQkJCQkJCQkJCQkHBgYDAwMDBQUHBwcHBwcHBwcHBwcHBwcGB9Hj3+P/39//6v//6ur/3f/k3ePd/93/////////////5P/h5N3T/9Pk///k/+Tp///p4enW4UEiKiIEKioEIgQEIiIELQQjLSIwBDAEBAQEBAQEBAQEIwQbIzA7BDslBAQlBCUlBAQlGyU0G0EqkyqRk5ORk5GRk5OR3ZHq3SoikSKIkZGIkYiRkZGR6pHf6iItiC2OiIiOkY6OkZGO347R3zQlhyWIh4eIh4iSh4eS05Lk0yUliCWQiIiQkpCakpKa5Jrp5CU7kDuRkJCRmpGYmpqY6ZjW6S0jjiOBjo6BjoGBjo6B0YHj0SMbgRuEgYGEgYSEgYGE44Td4xs0hDSHhISHhIeHhISH3YfT3d3kk+SMk5OMk4yCk5OCQYIiQeThjOGVjIyVgpWMgoKMIowwIuHWldaYlZWYjJiRjIyRMJE7MNHj3+P/39//6v//6ur/2P/h2OPj/+P/////////////4f/j4ePa/9rn///n/+fs///s4+zc4yweKR4GKSkGMQYGMTEGSQYwSR4pBikGBgYGBgYGBgYGMAYqMClQBlAlBgYlBiUlBgYlKiU0KiwpjSmKjY2KnIqKnJyK2Irq2CkxijGRioqRipGRioqR6pHf6jFJkUmJkZGJkYmRkZGR35HR3zQljiV+jo5+lX6WlZWW2pbn2iUlfiWQfn6QlpCUlpaU55Ts5yVQkFCPkJCPlI+YlJSY7Jjc7EkwiTB3iYl3kXeKkZGK0Yrj0TAqdyqJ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");Zh();var kg={avatar:au,computer:lu,badge:cu,keys:hu,merge:uu,headset:du},Ol=typeof OffscreenCanvas<"u"&&!!document.createElement("canvas").getContext("bitmaprenderer"),Ye=Ol?new OffscreenCanvas(1,1):document.createElement("canvas"),{sin:Pn,cos:Nl,PI:ai,abs:Hg,max:Gg,min:Ul}=Math,{clamp:sa,smoothstep:Fl,damp:fu}=wi,ra=()=>document.documentElement.classList.contains("still"),oa=Object.keys(Dl).map(i=>document.getElementById(i)),pu=[...document.querySelectorAll("#skills dl>div")],Vg=[...document.querySelectorAll(".pr")],Wg={avatar:11.84,computer:12.24,badge:12.22,keys:13.2,merge:11.45,headset:10.7};function Xg(i,t){let e=0;if(i.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.attributes.position.count;n.geometry.setAttribute("exposure",new tn(t.subarray(e,e+s),1,!0)),e+=s}),e!==t.length)throw Error("Bake vertex visibility again after changing the models")}function qg(){let i=performance.now(),t=new jo({canvas:Ye,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1,t.setClearColor(0,0);let e=new Map,n=new Et,s=new Et,r=new Us,o=0,a=1,l,c=0,h=scrollY,f=0,d=!0,u=0,g=null,v=null,m=null,p=t.getContext(),M=p.getExtension("WEBGL_debug_renderer_info"),E=M&&/SwiftShader|llvmpipe/i.test(p.getParameter(M.UNMASKED_RENDERER_WEBGL));function S(){l||(l=requestAnimationFrame(I))}function T(){d=!0,S()}function A(C){let z=C.id,O=Dl[z](S),Z=new Ms,B=new De(27,1,.12,100);Xg(O.root,kg[z]),B.position.set(0,z==="avatar"?.37:0,Wg[z]),B.lookAt(0,z==="avatar"?-.85:0,0),Z.add(O.root);let W=document.createElement("canvas");W.className="model",W.setAttribute("aria-hidden","true"),C.prepend(W);let tt=W.getContext(Ol?"bitmaprenderer":"2d"),_t={...O,el:C,scene:Z,camera:B,ctx:tt,surface:W,rotate:0,angle:0,twist:0,velocity:0,press:-5,key:null};return e.set(z,_t),_t}function _(C){return e.get(C.id)||A(C)}function b(C,z){let O=z.surface.getBoundingClientRect(),Z=new Et((C.clientX-O.left)*2/O.width-1,1-(C.clientY-O.top)*2/O.height);r.setFromCamera(Z,z.camera);let B=r.intersectObjects(z.caps.map(W=>W.cap),!1)[0];return B?z.caps.find(W=>W.cap===B.object):null}function U(C){v=C,pu.forEach((z,O)=>z.classList.toggle("lit",O===C)),S()}let P=C=>window.dispatchEvent(new CustomEvent("chime",{detail:C}));pu.forEach((C,z)=>{C.onpointerenter=()=>U(z),C.onpointerleave=()=>U(null)}),Vg.forEach((C,z)=>{let O=()=>{g=z,S()},Z=()=>{g===z&&(g=null),S()};C.addEventListener("pointerenter",O),C.addEventListener("pointerleave",Z),C.addEventListener("focus",O),C.addEventListener("blur",Z)}),oa.forEach(C=>{let z=C.id;if(z==="computer")return;let O=!1;C.addEventListener("pointerdown",B=>{if(B.button||!B.isPrimary||document.body.classList.contains("flat"))return;O=!1;let W=_(C);z==="keys"&&(W.key=b(B,W)),!(z!=="badge"&&z!=="merge")&&(m={m:W,x:B.clientX,tilt:W.twist,angle:W.angle,pointer:B.pointerId},C.setPointerCapture(B.pointerId))}),C.addEventListener("pointermove",B=>{if(m?.pointer!==B.pointerId||m.m.el!==C)return;let W=(B.clientX-m.x)/C.clientWidth;Hg(W)<.012||(O=!0,z==="badge"?m.m.twist=sa(m.tilt+W*1.54,-.62,.62):m.m.rotate=m.m.angle=m.angle+W*7,S())});function Z(B){m?.pointer===B.pointerId&&(z==="merge"&&O&&!ra()&&(m.m.rotate=2*ai*Math.round(m.m.angle/(2*ai))),m.m.velocity=0,m=null,S())}C.addEventListener("pointerup",Z),C.addEventListener("pointercancel",Z),C.addEventListener("click",B=>{if(O&&B.detail||document.body.classList.contains("flat"))return;let W=_(C);W.press=o,z==="badge"&&(W.rotate+=ai,C.setAttribute("aria-pressed",String(Math.round(W.rotate/ai)%2===1)),P(2)),z==="merge"&&(W.rotate+=ra()?ai/2:ai*2,P(3)),z==="keys"&&((!B.detail||!W.key)&&(W.key=W.caps.find(tt=>tt.category===((v??-1)+1)%5)),U(W.key.category),P(W.key.category)),S()})}),addEventListener("pointermove",C=>{C.pointerType==="touch"||ra()||n.set(C.clientX/innerWidth*2-1,C.clientY/innerHeight*2-1)}),document.addEventListener("pointerleave",()=>n.set(0,0)),window.addEventListener("selectproject",S),window.addEventListener("motionchange",S),document.addEventListener("keydown",C=>{if(C.metaKey||C.ctrlKey||C.altKey||C.repeat||document.querySelector("dialog[open]")||document.body.dataset.page!=="skills")return;let z=e.get("keys");if(!z)return;let O=C.key.toLowerCase();if(!/^[a-z]$/.test(O))return;let Z=z.caps.find(B=>B.label.toLowerCase().startsWith(O));Z&&(z.key=Z,z.press=o,U(Z.category),P(Z.category),S())}),window.addEventListener("resize",T),window.addEventListener("scroll",S,{passive:!0}),new ResizeObserver(()=>{d=!0,S()}).observe(document.querySelector("main")),document.fonts.ready.then(()=>{d=!0,S()}),document.addEventListener("visibilitychange",()=>{c=0,S()}),Ye.addEventListener("webglcontextlost",C=>{C.preventDefault(),mu()}),Ye.addEventListener("webglcontextrestored",()=>{document.body.classList.remove("flat"),oa.forEach(C=>C.disabled=!1),T()});function F(C,z,O,Z){let{root:B,el:W}=C,{x:tt,y:_t}=s,Ct=(wt,te,At)=>Z?te:fu(wt,te,At,O),dt=document.body.classList.contains("listening")&&!Z?.5-.5*Nl((o-u)*ai*2*1.2):0,xt=o-C.press,vt=Z?0:z,it=Fl(vt,.18,.89);switch(W.id!=="avatar"&&B.scale.setScalar(1-.19*it),C.angle=Ct(C.angle,C.rotate,6.3),W.id){case"avatar":B.rotation.y=vt*.59,B.position.y=-.69*(1-a)**2,B.rotation.x=.025*(1-a),C.pose(o,tt-.36*(1-a),_t+1.67*(1-a),dt,!Z&&xt<.76?Pn(xt/.76*ai)**4:0);break;case"computer":B.rotation.set(.175+.1*_t+vt*.19,.395+.174*tt-vt*.51+it*.73,-.043-.018*Pn(o*1.4)-it*.22),B.position.y=.05*Pn(o*1.62),C.draw(o,window.projectIndex||0);break;case"badge":{m?.m!==C&&(Z?C.twist=0:(C.velocity+=(-71*C.twist-6.45*C.velocity+f*5.8)*O,C.twist+=C.velocity*O));let wt=C.twist+.127+.063*Pn(1.6*o)+.088*tt+vt*.16;B.rotation.set(.037+.15*_t,0,wt),B.position.set(2.52*Pn(wt)-.31,2.52*(1-Nl(wt)),0),C.card.rotation.y=-.116+.254*tt+vt*.65+C.angle;break}case"keys":B.rotation.set(.55+.113*_t,-.191+.11*tt+vt*.37,-.276-.039*Pn(o*.52)+vt*.071,"ZXY"),C.caps.forEach((wt,te)=>{let At=wt.category===v,Yt=!Z&&wt===C.key&&xt<.27,Zt=1-Fl(1-vt-.033*(te%6+Math.floor(te/6)),.11,.56);wt.cap.material=At?Ei:wt.mat,wt.g.rotation.x=-.62*Zt,wt.g.position.z=Ct(wt.g.position.z,Yt?.187:(At?.495:.388)+.94*Zt,Yt?38:13)});break;case"merge":C.twist=Ct(C.twist,g===null?0:(g-1.5)*.285,7),B.rotation.set(.13+.177*_t+.14*Pn(.84*o),C.angle-.336+vt*.964+it*1.8+.24*Nl(o*.775)+tt*.27+C.twist,.18+vt*.46+.18*C.twist);break;case"headset":B.rotation.set(.024+.21*_t+dt*.225,-.39+.32*tt+.31*Pn(o*.84)+vt*1.69,-.26+.066*Pn(o*.95)),B.position.y=Pn(o*1.47)*.093-dt*.05;break}}let k=[];function q(){k=oa.map(O=>{let Z=O.getBoundingClientRect(),B=O.closest("section").getBoundingClientRect();return{el:O,left:Z.x,top:Z.y+scrollY,size:Z.width,end:B.bottom+scrollY}});let C=Gg(1,...k.map(O=>O.size)),z=Math.round(Ul(E?1150:1840,C*Ul(devicePixelRatio,E?1.25:2)));z!==Ye.width&&t.setSize(z,z,!1),d=!1}function I(C){if(l=null,document.hidden||p.isContextLost())return;let z=ra(),O=Math.min(.055,(C-c)/1e3)||.016;a=z?1:Fl((C-i)*.001,.015,1.32),c=C,z||(o+=O),document.body.classList.contains("listening")||(u=o),z?s.set(0,0):s.lerp(n,1-Math.exp(-6.8*O)),d&&q();let Z=innerHeight,B=scrollY;f=z?0:fu(f,sa((B-h)/(Z*O),-3,3),9,O),h=B;let W=!1;for(let{el:tt,left:_t,top:Ct,size:$,end:dt}of k){let xt=Ul(Ct+$,dt)-B,vt=Ct-B;if(vt>=Z||xt<=0||!$)continue;let it=_(tt);W=!0;let wt=tt.id==="avatar"?sa(-B/Z,-1,0):sa((vt+$/2-Z/2)/(.56*(Z+$)),-1,1);F(it,wt,O,z),t.clear(),t.render(it.scene,it.camera),(it.surface.width!==Ye.width||it.surface.height!==Ye.height)&&(it.surface.width=Ye.width,it.surface.height=Ye.height),Ol?it.ctx.transferFromImageBitmap(Ye.transferToImageBitmap()):(it.ctx.clearRect(0,0,Ye.width,Ye.height),it.ctx.drawImage(Ye,0,0))}document.body.classList.contains("ready")||document.body.classList.add("ready"),W&&!z&&S()}T()}function mu(){document.body.classList.add("flat");for(let i of oa)(i.id==="keys"||i.id==="merge")&&(i.disabled=!0)}document.getElementById("badge").addEventListener("click",i=>{if(document.body.classList.contains("flat")){let t=i.currentTarget.classList.toggle("backside");i.currentTarget.setAttribute("aria-pressed",t)}});location.protocol!=="file:"&&Ye.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})?qg():mu();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
