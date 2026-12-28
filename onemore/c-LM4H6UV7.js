import{F,own,raw,tr}from"./c-EB2GJL3L.js";var Kl=0,Po=1,Ql=2,Ts=1,jl=2,Gi=3,Cn=0,De=1,ln=2,$e=0,oi=1,ki=2,Lo=3,Do=4,No=5,li=100,tc=101,ec=102,nc=103,ic=104,Uo=200,Fo=201,sc=202,rc=203,ea=204,na=205,ac=206,oc=207,lc=208,cc=209,hc=210,uc=211,dc=212,fc=213,pc=214,xr=0,vr=1,yr=2,Di=3,Mr=4,Sr=5,br=6,Tr=7,Oo=0,mc=1,gc=2,Ke=0,As=1,Es=2,ws=3,Cs=4,Hi=5,Rs=6,Is=7,Bo=300,Yn=301,ci=302,ia=303,sa=304,Ps=306,as=1e3,sn=1001,Ar=1002,ve=1003,_c=1004,Ls=1005,_e=1006,ra=1007,Rn=1008,We=1009,zo=1010,Vo=1011,Wi=1012,aa=1013,cn=1014,Xe=1015,Ae=1016,oa=1017,la=1018,Xi=1020,Go=35902,ko=35899,Ho=1021,Wo=1022,qe=1023,pn=1026,Zn=1027,ca=1028,ha=1029,Jn=1030,ua=1031,da=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,fa=35840,pa=35841,ma=35842,ga=35843,_a=36196,xa=37492,va=37496,ya=37488,Ma=37489,Os=37490,Sa=37491,ba=37808,Ta=37809,Aa=37810,Ea=37811,wa=37812,Ca=37813,Ra=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Na=37819,Ua=37820,Fa=37821,Oa=36492,Ba=36494,za=36495,Va=36283,Ga=36284,Bs=36285,ka=36286,os=2300,Er=2301,gr=2302,Ao=2303,Eo=2400,wo=2401,Co=2402,xc=3200,Xo=0,vc=1,gn="",ze="srgb",ls="srgb-linear",cs="linear",qt="srgb",_r=7680,yc=519,Mc=512,Sc=513,bc=514,Ha=515,Tc=516,Ac=517,Wa=518,Ec=519,qo=35044,wc=35048,Yo="300 es",rn=2e3,hs=2001;function vh(i19){for(let t=i19.length-1;t>=0;--t)if(i19[t]>=65535)return!0;return!1}function yh(i19){return ArrayBuffer.isView(i19)&&!(i19 instanceof DataView)}function us(i19){return document.createElementNS("http://www.w3.org/1999/xhtml",i19)}function Cc(){let i19=us("canvas");return i19.style.display="block",i19}var Cl={},Ni=null;function ds(...i19){let t="THREE."+i19.shift();Ni?Ni("log",t,...i19):console.log(t,...i19)}function Rc(i19){let t=i19[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i19[1];e&&e.isStackTrace?i19[0]+=" "+e.getLocation():i19[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i19}function It(...i19){i19=Rc(i19);let t="THREE."+i19.shift();if(Ni)Ni("warn",t,...i19);else{let e=i19[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i19)}}function Rt(...i19){i19=Rc(i19);let t="THREE."+i19.shift();if(Ni)Ni("error",t,...i19);else{let e=i19[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i19)}}function ni(...i19){let t=i19.join(" ");t in Cl||(Cl[t]=!0,It(...i19))}function Ic(i19,t,e){return new Promise(function(n,s){function r(){switch(i19.clientWaitSync(t,i19.SYNC_FLUSH_COMMANDS_BIT,0)){case i19.WAIT_FAILED:s();break;case i19.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pc={[xr]:vr,[yr]:br,[Mr]:Tr,[Di]:Sr,[vr]:xr,[br]:yr,[Tr]:Mr,[Sr]:Di},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a2=s.length;r<a2;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eo=Math.PI/180,wr=180/Math.PI;function Vn(){let i19=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i19&255]+Pe[i19>>8&255]+Pe[i19>>16&255]+Pe[i19>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function kt(i19,t,e){return Math.max(t,Math.min(e,i19))}function Mh(i19,t){return(i19%t+t)%t}function no(i19,t,e){return(1-e)*i19+e*t}function fn(i19,t){switch(t.constructor){case Float32Array:return i19;case Uint32Array:return i19/4294967295;case Uint16Array:return i19/65535;case Uint8Array:case Uint8ClampedArray:return i19/255;case Int32Array:return Math.max(i19/2147483647,-1);case Int16Array:return Math.max(i19/32767,-1);case Int8Array:return Math.max(i19/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qt(i19,t){switch(t.constructor){case Float32Array:return i19;case Uint32Array:return Math.round(i19*4294967295);case Uint16Array:return Math.round(i19*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i19*255);case Int32Array:return Math.round(i19*2147483647);case Int16Array:return Math.round(i19*32767);case Int8Array:return Math.round(i19*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var wt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a2=this.y-t.y;return this.x=r*n-a2*s+t.x,this.y=r*s+a2*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a2,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a2+0],p=r[a2+1],_=r[a2+2],M=r[a2+3];if(f!==M||l!==u||c!==p||h!==_){let g=l*u+c*p+h*_+f*M;g<0&&(u=-u,p=-p,_=-_,M=-M,g=-g);let d=1-o;if(g<.9995){let E=Math.acos(g),D2=Math.sin(E);d=Math.sin(d*E)/D2,o=Math.sin(o*E)/D2,l=l*d+u*o,c=c*d+p*o,h=h*d+_*o,f=f*d+M*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+_*o,f=f*d+M*o;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a2){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a2],u=r[a2+1],p=r[a2+2],_=r[a2+3];return t[e]=o*_+h*f+l*p-c*u,t[e+1]=l*_+h*u+c*f-o*p,t[e+2]=c*_+h*p+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a2=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),_=l(r/2);switch(a2){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a2)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a2=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a2-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a2)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a2)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a2-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a2=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a2*o+s*c-r*l,this._y=s*h+a2*l+r*o-n*c,this._z=r*h+a2*c+n*l-s*o,this._w=a2*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a2=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a2=-a2,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a2*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a2*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F2=class i2{static{i2.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a2=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a2,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a2,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a2,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a2=t.y,o=t.z,l=t.w,c=2*(a2*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a2*e);return this.x=e+l*c+a2*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a2*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a2=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a2-n*l,this.z=n*o-s*a2,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new F2,Rl=new an,Pt=class i3{static{i3.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a2,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a2,o,l,c)}set(t,e,n,s,r,a2,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a2,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a2=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],_=n[8],M=s[0],g=s[3],d=s[6],E=s[1],D2=s[4],y=s[7],b=s[2],T=s[5],w=s[8];return r[0]=a2*M+o*E+l*b,r[3]=a2*g+o*D2+l*T,r[6]=a2*d+o*y+l*w,r[1]=c*M+h*E+f*b,r[4]=c*g+h*D2+f*T,r[7]=c*d+h*y+f*w,r[2]=u*M+p*E+_*b,r[5]=u*g+p*D2+_*T,r[8]=u*d+p*y+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a2=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a2*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a2*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a2=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a2-o*c,u=o*l-h*r,p=c*r-a2*l,_=e*f+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a2)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a2*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a2,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a2+c*o)+a2+t,-s*c,s*l,-s*(-c*a2+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},so=new Pt,Il=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){let i19={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a2){return this.enabled===!1||r===a2||!r||!a2||(this.spaces[r].transfer===qt&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[a2].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a2].fromXYZ)),this.spaces[a2].transfer===qt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a2){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a2].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ni("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i19.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ni("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i19.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i19.define({[ls]:{primaries:t,whitePoint:n,transfer:cs,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:qt,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i19}var Bt=Sh();function An(i19){return i19<.04045?i19*.0773993808:Math.pow(i19*.9478672986+.0521327014,2.4)}function Li(i19){return i19<.0031308?i19*12.92:1.055*Math.pow(i19,.41666)-.055}var pi,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pi===void 0&&(pi=us("canvas")),pi.width=t.width,pi.height=t.height;let s=pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a2=0;a2<r.length;a2++)r[a2]=An(r[a2]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bh=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a2=0,o=s.length;a2<o;a2++)s[a2].isDataTexture?r.push(ro(s[a2].image)):r.push(ro(s[a2]))}else r=ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ro(i19){return typeof HTMLImageElement<"u"&&i19 instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i19 instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i19 instanceof ImageBitmap?Cr.getDataURL(i19):i19.data?{data:Array.from(i19.data),width:i19.width,height:i19.height,type:i19.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Th=0,ao=new F2,we=class i4 extends mn{constructor(t=i4.DEFAULT_IMAGE,e=i4.DEFAULT_MAPPING,n=sn,s=sn,r=_e,a2=Rn,o=qe,l=We,c=i4.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Vn(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a2,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Bo;we.DEFAULT_ANISOTROPY=1;var le=class i5{static{i5.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a2=t.elements;return this.x=a2[0]*e+a2[4]*n+a2[8]*s+a2[12]*r,this.y=a2[1]*e+a2[5]*n+a2[9]*s+a2[13]*r,this.z=a2[2]*e+a2[6]*n+a2[10]*s+a2[14]*r,this.w=a2[3]*e+a2[7]*n+a2[11]*s+a2[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],M=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D2=(c+1)/2,y=(p+1)/2,b=(d+1)/2,T=(h+u)/4,w=(f+M)/4,x=(_+g)/4;return D2>y&&D2>b?D2<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D2),s=T/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=x/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=x/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-_)*(g-_)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(f-M)/E,this.z=(u-h)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rr=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new we(s),a2=n.count;for(let o=0;o<a2;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fe=class extends Rr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fs=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ir=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},se=class i6{static{i6.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a2,o,l,c,h,f,u,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a2,o,l,c,h,f,u,p,_,M,g)}set(t,e,n,s,r,a2,o,l,c,h,f,u,p,_,M,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a2,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=_,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i6().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a2=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a2,e[9]=n[9]*a2,e[10]=n[10]*a2,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a2=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a2*h,p=a2*f,_=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+p*c,e[10]=a2*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,_=c*h,M=c*f;e[0]=u+M*o,e[4]=_*o-p,e[8]=a2*c,e[1]=a2*f,e[5]=a2*h,e[9]=-o,e[2]=p*o-_,e[6]=M+u*o,e[10]=a2*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,_=c*h,M=c*f;e[0]=u-M*o,e[4]=-a2*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a2*h,e[9]=M-u*o,e[2]=-a2*c,e[6]=o,e[10]=a2*l}else if(t.order==="ZYX"){let u=a2*h,p=a2*f,_=o*h,M=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a2*l}else if(t.order==="YZX"){let u=a2*l,p=a2*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-u*f,e[8]=_*f+p,e[1]=f,e[5]=a2*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=u-M*f}else if(t.order==="XZY"){let u=a2*l,p=a2*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a2*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Eh)}lookAt(t,e,n){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Nn.crossVectors(n,Ve),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Nn.crossVectors(n,Ve)),Nn.normalize(),Ys.crossVectors(Ve,Nn),s[0]=Nn.x,s[4]=Ys.x,s[8]=Ve.x,s[1]=Nn.y,s[5]=Ys.y,s[9]=Ve.y,s[2]=Nn.z,s[6]=Ys.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a2=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],_=n[2],M=n[6],g=n[10],d=n[14],E=n[3],D2=n[7],y=n[11],b=n[15],T=s[0],w=s[4],x=s[8],A2=s[12],R=s[1],N2=s[5],O=s[9],G=s[13],P3=s[2],k=s[6],Z=s[10],J=s[14],nt=s[3],X=s[7],j=s[11],et=s[15];return r[0]=a2*T+o*R+l*P3+c*nt,r[4]=a2*w+o*N2+l*k+c*X,r[8]=a2*x+o*O+l*Z+c*j,r[12]=a2*A2+o*G+l*J+c*et,r[1]=h*T+f*R+u*P3+p*nt,r[5]=h*w+f*N2+u*k+p*X,r[9]=h*x+f*O+u*Z+p*j,r[13]=h*A2+f*G+u*J+p*et,r[2]=_*T+M*R+g*P3+d*nt,r[6]=_*w+M*N2+g*k+d*X,r[10]=_*x+M*O+g*Z+d*j,r[14]=_*A2+M*G+g*J+d*et,r[3]=E*T+D2*R+y*P3+b*nt,r[7]=E*w+D2*N2+y*k+b*X,r[11]=E*x+D2*O+y*Z+b*j,r[15]=E*A2+D2*G+y*J+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a2=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],M=t[7],g=t[11],d=t[15],E=l*p-c*u,D2=o*p-c*f,y=o*u-l*f,b=a2*p-c*h,T=a2*u-l*h,w=a2*f-o*h;return e*(M*E-g*D2+d*y)-n*(_*E-g*b+d*T)+s*(_*D2-M*b+d*w)-r*(_*y-M*T+g*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a2=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a2*h-o*c)-n*(r*h-o*l)+s*(r*c-a2*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a2=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],M=t[13],g=t[14],d=t[15],E=e*o-n*a2,D2=e*l-s*a2,y=e*c-r*a2,b=n*l-s*o,T=n*c-r*o,w=s*c-r*l,x=h*M-f*_,A2=h*g-u*_,R=h*d-p*_,N2=f*g-u*M,O=f*d-p*M,G=u*d-p*g,P3=E*G-D2*O+y*N2+b*R-T*A2+w*x;if(P3===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P3;return t[0]=(o*G-l*O+c*N2)*k,t[1]=(s*O-n*G-r*N2)*k,t[2]=(M*w-g*T+d*b)*k,t[3]=(u*T-f*w-p*b)*k,t[4]=(l*R-a2*G-c*A2)*k,t[5]=(e*G-s*R+r*A2)*k,t[6]=(g*y-_*w-d*D2)*k,t[7]=(h*w-u*y+p*D2)*k,t[8]=(a2*O-o*R+c*x)*k,t[9]=(n*R-e*O-r*x)*k,t[10]=(_*T-M*y+d*E)*k,t[11]=(f*y-h*T-p*E)*k,t[12]=(o*A2-a2*N2-l*x)*k,t[13]=(e*N2-n*A2+s*x)*k,t[14]=(M*D2-_*b-g*E)*k,t[15]=(h*b-f*D2+u*E)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a2=t.x,o=t.y,l=t.z,c=r*a2,h=r*o;return this.set(c*a2+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a2,0,c*l-s*o,h*l+s*a2,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a2){return this.set(1,n,r,0,t,1,a2,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a2=e._y,o=e._z,l=e._w,c=r+r,h=a2+a2,f=o+o,u=r*c,p=r*h,_=r*f,M=a2*h,g=a2*f,d=o*f,E=l*c,D2=l*h,y=l*f,b=n.x,T=n.y,w=n.z;return s[0]=(1-(M+d))*b,s[1]=(p+y)*b,s[2]=(_-D2)*b,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(u+d))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(_+D2)*w,s[9]=(g-E)*w,s[10]=(1-(u+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a2=mi.set(s[0],s[1],s[2]).length(),o=mi.set(s[4],s[5],s[6]).length(),l=mi.set(s[8],s[9],s[10]).length();r<0&&(a2=-a2),je.copy(this);let c=1/a2,h=1/o,f=1/l;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=f,je.elements[9]*=f,je.elements[10]*=f,e.setFromRotationMatrix(je),n.x=a2,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a2,o=rn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),_,M;if(l)_=r/(a2-r),M=a2*r/(a2-r);else if(o===rn)_=-(a2+r)/(a2-r),M=-2*a2*r/(a2-r);else if(o===hs)_=-a2/(a2-r),M=-a2*r/(a2-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a2,o=rn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),_,M;if(l)_=1/(a2-r),M=a2/(a2-r);else if(o===rn)_=-2/(a2-r),M=-(a2+r)/(a2-r);else if(o===hs)_=-1/(a2-r),M=-r/(a2-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mi=new F2,je=new se,Ah=new F2(0,0,0),Eh=new F2(1,1,1),Nn=new F2,Ys=new F2,Ve=new F2,Ll=new se,Dl=new an,En=class i7{constructor(t=0,e=0,n=0,s=i7.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a2=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a2,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a2,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a2,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(a2,-1,1)),Math.abs(a2)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wh=0,Nl=new F2,gi=new an,vn=new se,Zs=new F2,Ki=new F2,Ch=new F2,Rh=new an,Ul=new F2(1,0,0),Fl=new F2(0,1,0),Ol=new F2(0,0,1),Bl={type:"added"},Ih={type:"removed"},_i={type:"childadded",child:null},oo={type:"childremoved",child:null},ke=class i8 extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i8.DEFAULT_UP.clone();let t=new F2,e=new En,n=new an,s=new F2(1,1,1);function r(){n.setFromEuler(e,!1)}function a2(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a2),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Pt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Ki,Zs,this.up):vn.lookAt(Zs,Ki,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(vn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),_i.child=t,this.dispatchEvent(_i),_i.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a2=this.children[n].getObjectByProperty(t,e);if(a2!==void 0)return a2}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a2=s.length;r<a2;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,Ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,Rh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a2=0,o=r.length;a2<o;a2++)r[a2].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a2(t.geometries),l=a2(t.materials),c=a2(t.textures),h=a2(t.images),f=a2(t.shapes),u=a2(t.skeletons),p=a2(t.animations),_=a2(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a2(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new F2(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ph={type:"move"},Fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F2,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F2),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F2,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F2,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a2=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a2=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),d=this._getHandJoint(c,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ph)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a2!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Js={h:0,s:0,l:0};function lo(i19,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i19+(t-i19)*6*e:e<1/2?t:e<2/3?i19+(t-i19)*6*(2/3-e):i19}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Bt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Bt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Bt.workingColorSpace){if(t=Mh(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a2=2*n-r;this.r=lo(a2,r,t+1/3),this.g=lo(a2,r,t),this.b=lo(a2,r,t-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a2=s[1],o=s[2];switch(a2){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a2=r.length;if(a2===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a2===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Bt.workingToColorSpace(Le.copy(this),t),Math.round(kt(Le.r*255,0,255))*65536+Math.round(kt(Le.g*255,0,255))*256+Math.round(kt(Le.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Bt.workingColorSpace){Bt.workingToColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,a2=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a2)/2;if(o===a2)l=0,c=0;else{let f=a2-o;switch(c=h<=.5?f/(a2+o):f/(2-a2-o),a2){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Bt.workingColorSpace){return Bt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=ze){Bt.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Js);let n=no(Un.h,Js.h,e),s=no(Un.s,Js.s,e),r=no(Un.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Nt;Nt.NAMES=Lc;var Pr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=new F2,yn=new F2,co=new F2,Mn=new F2,xi=new F2,vi=new F2,zl=new F2,ho=new F2,uo=new F2,fo=new F2,po=new le,mo=new le,go=new le,Tn=class i9{constructor(t=new F2,e=new F2,n=new F2){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),yn.subVectors(n,e),co.subVectors(t,e);let a2=tn.dot(tn),o=tn.dot(yn),l=tn.dot(co),c=yn.dot(yn),h=yn.dot(co),f=a2*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,_=(a2*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,s,r,a2,o,l){return this.getBarycoord(t,e,n,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(a2,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a2){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),a2.setScalar(0),a2.addScaledVector(po,r.x),a2.addScaledVector(mo,r.y),a2.addScaledVector(go,r.z),a2}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),yn.subVectors(t,e),tn.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i9.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i9.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i9.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i9.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i9.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a2,o;xi.subVectors(s,n),vi.subVectors(r,n),ho.subVectors(t,n);let l=xi.dot(ho),c=vi.dot(ho);if(l<=0&&c<=0)return e.copy(n);uo.subVectors(t,s);let h=xi.dot(uo),f=vi.dot(uo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a2=l/(l-h),e.copy(n).addScaledVector(xi,a2);fo.subVectors(t,r);let p=xi.dot(fo),_=vi.dot(fo);if(_>=0&&p<=_)return e.copy(r);let M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(vi,o);let g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return zl.subVectors(r,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(zl,o);let d=1/(g+M+u);return a2=M*d,o=u*d,e.copy(n).addScaledVector(xi,a2).addScaledVector(vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new F2(1/0,1/0,1/0),e=new F2(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a2=0,o=r.count;a2<o;a2++)t.isMesh===!0?t.getVertexPosition(a2,en):en.fromBufferAttribute(r,a2),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let s=t.children;for(let r=0,a2=s.length;r<a2;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Ks.subVectors(this.max,Qi),yi.subVectors(t.a,Qi),Mi.subVectors(t.b,Qi),Si.subVectors(t.c,Qi),Fn.subVectors(Mi,yi),On.subVectors(Si,Mi),Qn.subVectors(yi,Si);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Qn.y,Qn.x,0];return!_o(e,yi,Mi,Si,Ks)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,yi,Mi,Si,Ks))?!1:(Qs.crossVectors(Fn,On),e=[Qs.x,Qs.y,Qs.z],_o(e,yi,Mi,Si,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new F2,new F2,new F2,new F2,new F2,new F2,new F2,new F2],en=new F2,$s=new on,yi=new F2,Mi=new F2,Si=new F2,Fn=new F2,On=new F2,Qn=new F2,Qi=new F2,Ks=new F2,Qs=new F2,jn=new F2;function _o(i19,t,e,n,s){for(let r=0,a2=i19.length-3;r<=a2;r+=3){jn.fromArray(i19,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ge=new F2,js=new wt,Lh=0,Ee=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=Xe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}},gs=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}},he=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dh=new on,ji=new F2,xo=new F2,wn=class{constructor(t=new F2,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a2=t.length;r<a2;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);let e=ji.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ji,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(xo)),this.expandByPoint(ji.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nh=0,Je=new se,vo=new ke,bi=new F2,Ge=new on,ts=new on,Te=new F2,ye=class i10 extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a2=t[s];n.push(a2.x,a2.y,a2.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F2(-1/0,-1/0,-1/0),new F2(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F2,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a2=e.length;r<a2;r++){let o=e[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Ge.min,ts.min),Ge.expandByPoint(Te),Te.addVectors(Ge.max,ts.max),Ge.expandByPoint(Te)):(Ge.expandByPoint(ts.min),Ge.expandByPoint(ts.max))}Ge.getCenter(n);let s=0;for(let r=0,a2=t.count;r<a2;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a2=e.length;r<a2;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Te.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(t,c),Te.add(bi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a2=this.getAttribute("tangent");(a2===void 0||a2.count!==n.count)&&(a2=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a2));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new F2,l[x]=new F2;let c=new F2,h=new F2,f=new F2,u=new wt,p=new wt,_=new wt,M=new F2,g=new F2;function d(x,A2,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,A2),f.fromBufferAttribute(n,R),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,A2),_.fromBufferAttribute(r,R),h.sub(c),f.sub(c),p.sub(u),_.sub(u);let N2=1/(p.x*_.y-_.x*p.y);isFinite(N2)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N2),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(N2),o[x].add(M),o[A2].add(M),o[R].add(M),l[x].add(g),l[A2].add(g),l[R].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let x=0,A2=E.length;x<A2;++x){let R=E[x],N2=R.start,O=R.count;for(let G=N2,P3=N2+O;G<P3;G+=3)d(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let D2=new F2,y=new F2,b=new F2,T=new F2;function w(x){b.fromBufferAttribute(s,x),T.copy(b);let A2=o[x];D2.copy(A2),D2.sub(b.multiplyScalar(b.dot(A2))).normalize(),y.crossVectors(T,A2);let N2=y.dot(l[x])<0?-1:1;a2.setXYZW(x,D2.x,D2.y,D2.z,N2)}for(let x=0,A2=E.length;x<A2;++x){let R=E[x],N2=R.start,O=R.count;for(let G=N2,P3=N2+O;G<P3;G+=3)w(t.getX(G+0)),w(t.getX(G+1)),w(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F2,r=new F2,a2=new F2,o=new F2,l=new F2,c=new F2,h=new F2,f=new F2;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a2.fromBufferAttribute(e,g),h.subVectors(a2,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a2.fromBufferAttribute(e,u+2),h.subVectors(a2,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let d=0;d<h;d++)u[_++]=c[p++]}return new Ee(u,h,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i10,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a2=this.groups;for(let o=0,l=a2.length;o<l;o++){let c=a2[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a2=this.groups;a2.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a2)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a2=t.groups;for(let c=0,h=a2.length;c<h;c++){let f=a2[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Fe=new F2,ii=class i11{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ds("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i11(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ds("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=new F2,Uh=new F2,Fh=new Pt,nn=class{constructor(t=new F2(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yo.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a2=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a2<0||a2>1)?null:e.copy(t.start).addScaledVector(s,a2)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fh.getNormalMatrix(t),s=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Oh=0,Gn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=oi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a2=[];for(let o in r){let l=r[o];delete l.metadata,a2.push(l)}return a2}if(e){let r=s(t.textures),a2=s(t.images);r.length>0&&(n.textures=r),a2.length>0&&(n.images=a2)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_s=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ti,es=new F2,Ai=new F2,Ei=new F2,wi=new wt,ns=new wt,Dc=new se,tr2=new F2,is=new F2,er=new F2,Vl=new wt,Mo=new wt,Gl=new wt,Lr=class extends ke{constructor(t=new _s){if(super(),this.isSprite=!0,this.type="Sprite",Ti===void 0){Ti=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oi(e,5);Ti.setIndex([0,1,2,0,2,3]),Ti.setAttribute("position",new ii(n,3,0,!1)),Ti.setAttribute("uv",new ii(n,2,3,!1))}this.geometry=Ti,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),Dc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ei.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ei.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a2=this.center;nr(tr2.set(-.5,-.5,0),Ei,a2,Ai,s,r),nr(is.set(.5,-.5,0),Ei,a2,Ai,s,r),nr(er.set(.5,.5,0),Ei,a2,Ai,s,r),Vl.set(0,0),Mo.set(1,0),Gl.set(1,1);let o=t.ray.intersectTriangle(tr2,is,er,!1,es);if(o===null&&(nr(is.set(-.5,.5,0),Ei,a2,Ai,s,r),Mo.set(0,1),o=t.ray.intersectTriangle(tr2,er,is,!1,es),o===null))return;let l=t.ray.origin.distanceTo(es);l<t.near||l>t.far||e.push({distance:l,point:es.clone(),uv:Tn.getInterpolation(es,tr2,is,er,Vl,Mo,Gl,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function nr(i19,t,e,n,s,r){wi.subVectors(i19,e).addScalar(.5).multiply(n),s!==void 0?(ns.x=r*wi.x-s*wi.y,ns.y=s*wi.x+r*wi.y):ns.copy(wi),i19.copy(t),i19.x+=ns.x,i19.y+=ns.y,i19.applyMatrix4(Dc)}var bn=new F2,So=new F2,ir=new F2,sr=new F2,Dr=class{constructor(t=new F2,e=new F2(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a2=-this.direction.dot(ir),o=sr.dot(this.direction),l=-sr.dot(ir),c=sr.lengthSq(),h=Math.abs(1-a2*a2),f,u,p,_;if(h>0)if(f=a2*l-o,u=a2*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let M=1/h;f*=M,u*=M,p=f*(f+a2*u+2*o)+u*(a2*f+u+2*l)+c}else u=r,f=Math.max(0,-(a2*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a2*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a2*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a2*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a2>0?-r:r,f=Math.max(0,-(a2*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(So).addScaledVector(ir,u),p}intersectSphere(t,e){if(t.radius<0)return null;bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a2=Math.sqrt(r-s),o=n-a2,l=n+a2;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a2,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a2=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a2=(t.min.y-u.y)*h),n>a2||r>s||((r>n||isNaN(n))&&(n=r),(a2<s||isNaN(s))&&(s=a2),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){let a2=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a2.x,u=t.y-a2.y,p=t.z-a2.z,_=e.x-a2.x,M=e.y-a2.y,g=e.z-a2.z,d=n.x-a2.x,E=n.y-a2.y,D2=n.z-a2.z,y=Math.abs(l),b=Math.abs(c),T=Math.abs(h),w,x,A2,R,N2,O,G,P3,k,Z,J,nt;if(y>=b&&y>=T?(A2=l,O=f,k=_,nt=d,l>=0?(w=c,x=h,R=u,N2=p,G=M,P3=g,Z=E,J=D2):(w=h,x=c,R=p,N2=u,G=g,P3=M,Z=D2,J=E)):b>=T?(A2=c,O=u,k=M,nt=E,c>=0?(w=h,x=l,R=p,N2=f,G=g,P3=_,Z=D2,J=d):(w=l,x=h,R=f,N2=p,G=_,P3=g,Z=d,J=D2)):(A2=h,O=p,k=g,nt=D2,h>=0?(w=l,x=c,R=f,N2=u,G=_,P3=M,Z=d,J=E):(w=c,x=l,R=u,N2=f,G=M,P3=_,Z=E,J=d)),A2===0)return null;let X=w/A2,j=x/A2,et=1/A2,Et=R-X*O,Tt=N2-j*O,te=G-X*k,Ht=P3-j*k,Yt=Z-X*nt,q=J-j*nt,Q=Yt*Ht-q*te,_t=Et*q-Tt*Yt,Lt=te*Tt-Ht*Et;if(s){if(Q<0||_t<0||Lt<0)return null}else if((Q<0||_t<0||Lt<0)&&(Q>0||_t>0||Lt>0))return null;let mt=Q+_t+Lt;if(mt===0)return null;let Ot=et*(Q*O+_t*k+Lt*nt);return(mt>0?Ot<0:Ot>0)?null:this.at(Ot/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kl=new se,ti=new Dr,rr=new wn,Hl=new F2,ar=new F2,or=new F2,lr=new F2,bo=new F2,cr=new F2,Wl=new F2,hr=new F2,Ce=class extends ke{constructor(t=new ye,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a2=s.length;r<a2;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a2=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(bo.fromBufferAttribute(f,t),a2?cr.addScaledVector(bo,h):cr.addScaledVector(bo.sub(e),h))}e.add(cr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(rr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(rr,Hl)===null||ti.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(kl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(kl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a2=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a2))for(let _=0,M=u.length;_<M;_++){let g=u[_],d=a2[g.materialIndex],E=Math.max(g.start,p.start),D2=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=E,b=D2;y<b;y+=3){let T=o.getX(y),w=o.getX(y+1),x=o.getX(y+2);s=ur(this,d,t,n,c,h,f,T,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let g=_,d=M;g<d;g+=3){let E=o.getX(g),D2=o.getX(g+1),y=o.getX(g+2);s=ur(this,a2,t,n,c,h,f,E,D2,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a2))for(let _=0,M=u.length;_<M;_++){let g=u[_],d=a2[g.materialIndex],E=Math.max(g.start,p.start),D2=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=E,b=D2;y<b;y+=3){let T=y,w=y+1,x=y+2;s=ur(this,d,t,n,c,h,f,T,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,d=M;g<d;g+=3){let E=g,D2=g+1,y=g+2;s=ur(this,a2,t,n,c,h,f,E,D2,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Bh(i19,t,e,n,s,r,a2,o){let l;if(t.side===De?l=n.intersectTriangle(a2,r,s,!0,o):l=n.intersectTriangle(s,r,a2,t.side===Cn,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i19.matrixWorld);let c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i19}}function ur(i19,t,e,n,s,r,a2,o,l,c){i19.getVertexPosition(o,ar),i19.getVertexPosition(l,or),i19.getVertexPosition(c,lr);let h=Bh(i19,t,e,n,ar,or,lr,Wl);if(h){let f=new F2;Tn.getBarycoord(Wl,ar,or,lr,f),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,l,c,f,new wt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,l,c,f,new wt)),a2&&(h.normal=Tn.getInterpolatedAttribute(a2,o,l,c,f,new F2),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F2,materialIndex:0};Tn.getNormal(ar,or,lr,u.normal),h.face=u,h.barycoord=f}return h}var Bi=class extends we{constructor(t=null,e=1,n=1,s,r,a2,o,l,c=ve,h=ve,f,u){super(null,a2,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},si=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ci=new se,Xl=new se,dr=[],ql=new on,zh=new se,ss=new Ce,rs=new wn,Nr=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ci),ql.copy(t.boundingBox).applyMatrix4(Ci),this.boundingBox.union(ql)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ci),rs.copy(t.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a2=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a2+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),t.ray.intersectsSphere(rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ci),Xl.multiplyMatrices(n,Ci),ss.matrixWorld=Xl,ss.raycast(t,dr);for(let a2=0,o=dr.length;a2<o;a2++){let l=dr[a2];l.instanceId=r,l.object=this,e.push(l)}dr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,ca,Xe));let r=this.morphTexture.source.data.data,a2=0;for(let c=0;c<n.length;c++)a2+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a2,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ei=new wn,Vh=new wt(.5,.5),fr=new F2,xs=class{constructor(t=new nn,e=new nn,n=new nn,s=new nn,r=new nn,a2=new nn){this.planes=[t,e,n,s,r,a2]}set(t,e,n,s,r,a2){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a2),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn,n=!1){let s=this.planes,r=t.elements,a2=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],M=r[9],g=r[10],d=r[11],E=r[12],D2=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a2,p-h,d-_,b-E).normalize(),s[1].setComponents(c+a2,p+h,d+_,b+E).normalize(),s[2].setComponents(c+o,p+f,d+M,b+D2).normalize(),s[3].setComponents(c-o,p-f,d-M,b-D2).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,p-u,d-g,b-y).normalize();else if(s[4].setComponents(c-l,p-u,d-g,b-y).normalize(),e===rn)s[5].setComponents(c+l,p+u,d+g,b+y).normalize();else if(e===hs)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Vh.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ur=class extends we{constructor(t,e,n,s,r=_e,a2=_e,o,l,c){super(t,e,n,s,r,a2,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;!("requestVideoFrameCallback"in t)&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},vs=class extends we{constructor(t=[],e=Yn,n,s,r,a2,o,l,c,h){super(t,e,n,s,r,a2,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends we{constructor(t,e,n,s,r,a2,o,l,c){super(t,e,n,s,r,a2,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class extends we{constructor(t,e,n=cn,s,r,a2,o=ve,l=ve,c,h=pn,f=1){if(h!==pn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a2,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends Hn{constructor(t,e=cn,n=Yn,s,r,a2=ve,o=ve,l,c=pn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a2,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ys=class extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class i12 extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a2=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a2};let o=this;s=Math.floor(s),r=Math.floor(r),a2=Math.floor(a2);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,n,e,t,a2,r,0),_("z","y","x",1,-1,n,e,-t,a2,r,1),_("x","z","y",1,1,t,n,e,s,a2,2),_("x","z","y",1,-1,t,n,-e,s,a2,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function _(M,g,d,E,D2,y,b,T,w,x,A2){let R=y/w,N2=b/x,O=y/2,G=b/2,P3=T/2,k=w+1,Z=x+1,J=0,nt=0,X=new F2;for(let j=0;j<Z;j++){let et=j*N2-G;for(let Et=0;Et<k;Et++){let Tt=Et*R-O;X[M]=Tt*E,X[g]=et*D2,X[d]=P3,c.push(X.x,X.y,X.z),X[M]=0,X[g]=0,X[d]=T>0?1:-1,h.push(X.x,X.y,X.z),f.push(Et/w),f.push(1-j/x),J+=1}}for(let j=0;j<x;j++)for(let et=0;et<w;et++){let Et=u+et+k*j,Tt=u+et+k*(j+1),te=u+(et+1)+k*(j+1),Ht=u+(et+1)+k*j;l.push(Et,Tt,Ht),l.push(Tt,te,Ht),nt+=6}o.addGroup(p,nt,A2),p+=nt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i12(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Br=class i13 extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a2=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a2,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],_=0,M=[],g=n/2,d=0;E(),a2===!1&&(t>0&&D2(!0),e>0&&D2(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(p,2));function E(){let y=new F2,b=new F2,T=0,w=(e-t)/n;for(let x=0;x<=r;x++){let A2=[],R=x/r,N2=R*(e-t)+t;for(let O=0;O<=s;O++){let G=O/s,P3=G*l+o,k=Math.sin(P3),Z=Math.cos(P3);b.x=N2*k,b.y=-R*n+g,b.z=N2*Z,f.push(b.x,b.y,b.z),y.set(k,w,Z).normalize(),u.push(y.x,y.y,y.z),p.push(G,1-R),A2.push(_++)}M.push(A2)}for(let x=0;x<s;x++)for(let A2=0;A2<r;A2++){let R=M[A2][x],N2=M[A2+1][x],O=M[A2+1][x+1],G=M[A2][x+1];(t>0||A2!==0)&&(h.push(R,N2,G),T+=3),(e>0||A2!==r-1)&&(h.push(N2,O,G),T+=3)}c.addGroup(d,T,0),d+=T}function D2(y){let b=_,T=new wt,w=new F2,x=0,A2=y===!0?t:e,R=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*R,0),u.push(0,R,0),p.push(.5,.5),_++;let N2=_;for(let O=0;O<=s;O++){let P3=O/s*l+o,k=Math.cos(P3),Z=Math.sin(P3);w.x=A2*Z,w.y=g*R,w.z=A2*k,f.push(w.x,w.y,w.z),u.push(0,R,0),T.x=k*.5+.5,T.y=Z*.5*R+.5,p.push(T.x,T.y),_++}for(let O=0;O<s;O++){let G=b+O,P3=N2+O;y===!0?h.push(P3,P3+1,G):h.push(P3+1,P3,G),x+=3}c.addGroup(d,x,y===!0?1:2),d+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i13(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class i14 extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a2=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],_=[],M=[],g=[];for(let d=0;d<h;d++){let E=d*u-a2;for(let D2=0;D2<c;D2++){let y=D2*f-r;_.push(y,-E,0),M.push(0,0,1),g.push(D2/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let D2=E+c*d,y=E+c*(d+1),b=E+1+c*(d+1),T=E+1+c*d;p.push(D2,y,T),p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i14(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class i15 extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a2=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a2,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F2,p=new F2,_=new F2;for(let M=0;M<=n;M++){let g=a2+M/n*o;for(let d=0;d<=s;d++){let E=d/s*r;p.x=(t+e*Math.cos(g))*Math.cos(E),p.y=(t+e*Math.cos(g))*Math.sin(E),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),f.push(d/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let d=(s+1)*M+g-1,E=(s+1)*(M-1)+g-1,D2=(s+1)*(M-1)+g,y=(s+1)*M+g;l.push(d,E,y),l.push(E,D2,y)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i15(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hi(i19){let t={};for(let e in i19){t[e]={};for(let n in i19[e]){let s=i19[e][n];if(Yl(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yl(s[0])){let r=[];for(let a2=0,o=s.length;a2<o;a2++)r[a2]=s[a2].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ne(i19){let t={};for(let e=0;e<i19.length;e++){let n=hi(i19[e]);for(let s in n)t[s]=n[s]}return t}function Yl(i19){return i19&&(i19.isColor||i19.isMatrix3||i19.isMatrix4||i19.isVector2||i19.isVector3||i19.isVector4||i19.isTexture||i19.isQuaternion)}function Gh(i19){let t=[];for(let e=0;e<i19.length;e++)t.push(i19[e].clone());return t}function Zo(i19){let t=i19.getRenderTarget();return t===null?i19.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var In={clone:hi,merge:Ne},kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hi(t.uniforms),this.uniformsGroups=Gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a2=this.uniforms[s].value;a2&&a2.isTexture?e.uniforms[s]={type:"t",value:a2.toJSON(t).uuid}:a2&&a2.isColor?e.uniforms[s]={type:"c",value:a2.getHex()}:a2&&a2.isVector2?e.uniforms[s]={type:"v2",value:a2.toArray()}:a2&&a2.isVector3?e.uniforms[s]={type:"v3",value:a2.toArray()}:a2&&a2.isVector4?e.uniforms[s]={type:"v4",value:a2.toArray()}:a2&&a2.isMatrix3?e.uniforms[s]={type:"m3",value:a2.toArray()}:a2&&a2.isMatrix4?e.uniforms[s]={type:"m4",value:a2.toArray()}:e.uniforms[s]={value:a2}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F2().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vi=class extends ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gr=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ri(i19,t){return!i19||i19.constructor===t?i19:typeof t.BYTES_PER_ELEMENT=="number"?new t(i19):Array.prototype.slice.call(i19)}function To(i19){return i19!==void 0&&i19.inTangents!==void 0&&i19.outTangents!==void 0}var Wn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a2;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a2=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a2=n,n=0;break e}break n}for(;n<a2;){let o=n+a2>>>1;t<e[o]?a2=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a2=0;a2!==s;++a2)e[a2]=n[r+a2];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kr=class extends Wn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eo,endingEnd:Eo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a2=t+1,o=s[r],l=s[a2];if(o===void 0)switch(this.getSettings_().endingStart){case wo:r=t,o=2*e-n;break;case Co:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wo:a2=t,l=2*n-e;break;case Co:a2=1,l=n+s[1]-s[0];break;default:a2=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a2*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,d=-u*g+2*u*M-u*_,E=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*_+1,D2=(-1-p)*g+(1.5+p)*M+.5*_,y=p*g-p*M;for(let b=0;b!==o;++b)r[b]=d*a2[h+b]+E*a2[c+b]+D2*a2[l+b]+y*a2[f+b];return r}},Hr=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a2[c+u]*f+a2[l+u]*h;return r}},Wr=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xr=class extends Wn{interpolate_(t,e,n,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),M=1-_;for(let g=0;g!==o;++g)r[g]=a2[c+g]*M+a2[l+g]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let M=a2[c+_],g=a2[l+_],d=p*u+_*2,E=f[d],D2=f[d+1],y=t*u+_*2,b=h[y],T=h[y+1],w=Xh(n,e,E,b,s);r[_]=Nc(w,M,D2,T,g)}return r}};function Nc(i19,t,e,n,s){let r=1-i19;return r*r*r*t+3*r*r*i19*e+3*r*i19*i19*n+i19*i19*i19*s}function Wh(i19,t,e,n,s){let r=1-i19;return 3*r*r*(e-t)+6*r*i19*(n-e)+3*i19*i19*(s-n)}function Xh(i19,t,e,n,s){let r=(i19-t)/(s-t);for(let a2=0;a2<8;a2++){let o=Nc(r,t,e,n,s)-i19;if(Math.abs(o)<1e-10)break;let l=Wh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var He=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ri(e,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ri(t.times,Array),values:Ri(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),To(t.settings)&&(n.settings={inTangents:Ri(t.settings.inTangents,Array),outTangents:Ri(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case os:e=this.InterpolantFactoryMethodDiscrete;break;case Er:e=this.InterpolantFactoryMethodLinear;break;case gr:e=this.InterpolantFactoryMethodSmooth;break;case Ao:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return gr;case this.InterpolantFactoryMethodBezier:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;To(this.settings)&&(Zl(this.settings.inTangents,t),Zl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a2=s-1;for(;r!==s&&n[r]<t;)++r;for(;a2!==-1&&n[a2]>e;)--a2;if(++a2,r!==0||a2!==s){r>=a2&&(a2=Math.max(a2,1),r=a2-1);let o=this.getValueSize();this.times=n.slice(r,a2),this.values=this.values.slice(r*o,a2*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a2=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a2!==null&&a2>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a2),t=!1;break}a2=l}if(s!==void 0&&yh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gr,r=t.length-1,a2=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[u+_]||M!==e[p+_]){l=!0;break}}}if(l){if(o!==a2){t[a2]=t[o];let f=o*n,u=a2*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a2}}if(r>0){t[a2]=t[r];for(let o=r*n,l=a2*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a2}return a2!==t.length?(this.times=t.slice(0,a2),this.values=e.slice(0,a2*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zl(i19,t){for(let e=0,n=i19.length;e!==n;e+=2)i19[e]*=t}He.prototype.ValueTypeName="";He.prototype.TimeBufferType=Float32Array;He.prototype.ValueBufferType=Float32Array;He.prototype.DefaultInterpolation=Er;var Xn=class extends He{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=os;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends He{constructor(t,e,n,s){super(t,e,n,s)}};qr.prototype.ValueTypeName="color";var Yr=class extends He{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="number";var Zr=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a2,c-o,a2,c,l);return r}},Ms=class extends He{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends He{constructor(t,e,n){super(t,e,n)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=os;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends He{constructor(t,e,n,s){super(t,e,n,s)}};Jr.prototype.ValueTypeName="vector";var $r=class{constructor(t,e,n){let s=this,r=!1,a2=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a2,o),r=!0},this.itemEnd=function(h){a2++,s.onProgress!==void 0&&s.onProgress(h,a2,o),a2===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uc=new $r,Kr=class{constructor(t){this.manager=t!==void 0?t:Uc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new F2,mr=new an,dn=new F2,Ss=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pr,mr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(pr,mr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bn=new F2,Jl=new wt,$l=new wt,Oe=class extends Ss{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,$l),e.subVectors($l,Jl)}setViewOffset(t,e,n,s,r,a2){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a2,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a2=this.view;if(this.view!==null&&this.view.enabled){let l=a2.fullWidth,c=a2.fullHeight;r+=a2.offsetX*s/l,e-=a2.offsetY*n/c,s*=a2.width/l,n*=a2.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ai=class extends Ss{constructor(t=-1,e=1,n=1,s=-1,r=.1,a2=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a2,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a2){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a2,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a2=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a2=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a2,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qr=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ii=-90,Pi=1,jr=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Ii,Pi,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Ii,Pi,t,e);r.layers=this.layers,this.add(r);let a2=new Oe(Ii,Pi,t,e);a2.layers=this.layers,this.add(a2);let o=new Oe(Ii,Pi,t,e);o.layers=this.layers,this.add(o);let l=new Oe(Ii,Pi,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Ii,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a2,o,l]=e;for(let c of e)this.remove(c);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a2.up.set(0,0,1),a2.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a2.up.set(0,0,-1),a2.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a2,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a2),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ta=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},bs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=qh.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qh(){this._document.hidden===!1&&this.reset()}var Jo="\\[\\]\\.:\\/",Yh=new RegExp("["+Jo+"]","g"),$o="[^"+Jo+"]",Zh="[^"+Jo.replace("\\.","")+"]",Jh=/((?:WC+[\/:])*)/.source.replace("WC",$o),$h=/(WCOD+)?/.source.replace("WCOD",Zh),Kh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$o),Qh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$o),jh=new RegExp("^"+Jh+$h+Kh+Qh+"$"),tu=["material","materials","bones","map"],Ro=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i16{constructor(t,e,n){this.path=e,this.parsedPath=n||i16.parseTrackName(e),this.node=i16.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i16.Composite(t,e,n):new i16(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yh,"")}static parseTrackName(t){let e=jh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a2=0;a2<r.length;a2++){let o=r[a2];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i16.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a2=t[s];if(a2===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a2,this.propertyIndex=r}else a2.fromArray!==void 0&&a2.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a2):Array.isArray(a2)?(l=this.BindingType.EntireArray,this.resolvedProperty=a2):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Ro;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jm=new Float32Array(1),Io=class i17{static{i17.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ko(i19,t,e,n){let s=eu(n);switch(e){case Ho:return i19*t;case ca:return i19*t/s.components*s.byteLength;case ha:return i19*t/s.components*s.byteLength;case Jn:return i19*t*2/s.components*s.byteLength;case ua:return i19*t*2/s.components*s.byteLength;case Wo:return i19*t*3/s.components*s.byteLength;case qe:return i19*t*4/s.components*s.byteLength;case da:return i19*t*4/s.components*s.byteLength;case Ds:case Ns:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i19,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(i19,8)*Math.max(t,8)/2;case _a:case xa:case ya:case Ma:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*8;case va:case Os:case Sa:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i19+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i19+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i19+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i19+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i19+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i19+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i19+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i19+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i19+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i19+9)/10)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i19+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i19+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i19+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Ba:case za:return Math.ceil(i19/4)*Math.ceil(t/4)*16;case Va:case Ga:return Math.ceil(i19/4)*Math.ceil(t/4)*8;case Bs:case ka:return Math.ceil(i19/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eu(i19){switch(i19){case We:case zo:return{byteLength:1,components:1};case Wi:case Vo:case Ae:return{byteLength:2,components:1};case oa:case la:return{byteLength:2,components:4};case cn:case aa:case Xe:return{byteLength:4,components:1};case Go:case ko:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i19}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ih(){let i19=null,t=!1,e=null,n=null;function s(r,a2){n=i19.requestAnimationFrame(s),e(r,a2)}return{start:function(){t!==!0&&e!==null&&i19!==null&&(n=i19.requestAnimationFrame(s),t=!0)},stop:function(){i19!==null&&i19.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i19=r}}}function au(i19){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i19.createBuffer();i19.bindBuffer(l,u),i19.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i19.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i19.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i19.HALF_FLOAT:p=i19.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i19.SHORT;else if(c instanceof Uint32Array)p=i19.UNSIGNED_INT;else if(c instanceof Int32Array)p=i19.INT;else if(c instanceof Int8Array)p=i19.BYTE;else if(c instanceof Uint8Array)p=i19.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i19.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i19.bindBuffer(c,o),f.length===0)i19.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let M=f[p];i19.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i19.deleteBuffer(l.buffer),t.delete(o))}function a2(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a2}}var ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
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
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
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
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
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
#endif`,gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yu=`#ifdef USE_IRIDESCENCE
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
#endif`,Mu=`#ifdef USE_BUMPMAP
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Iu=`#define PI 3.141592653589793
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
} // validated`,Pu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lu=`vec3 transformedNormal = objectNormal;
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
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zu=`#ifdef USE_GRADIENTMAP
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
}`,Ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ju=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,rd=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,ad=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,od=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cd=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_d=`#if defined( USE_POINTS_UV )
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
#endif`,xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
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
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Od=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qd=`float getShadowMask() {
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
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zd=`#ifdef USE_SKINNING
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
#endif`,Jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,Kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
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
#endif`,nf=`#ifdef USE_TRANSMISSION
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
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cf=`uniform sampler2D t2D;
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
}`,hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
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
}`,mf=`#if DEPTH_PACKING == 3200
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
}`,gf=`#define DISTANCE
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
}`,_f=`#define DISTANCE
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`uniform float scale;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Sf=`#include <common>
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
}`,bf=`uniform vec3 diffuse;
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
}`,Tf=`#define LAMBERT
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
}`,Af=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Ef=`#define MATCAP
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
}`,wf=`#define MATCAP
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
}`,Cf=`#define NORMAL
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
}`,Rf=`#define NORMAL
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
}`,If=`#define PHONG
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
}`,Pf=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Lf=`#define STANDARD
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
}`,Df=`#define STANDARD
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
}`,Nf=`#define TOON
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
}`,Uf=`#define TOON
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
}`,Ff=`uniform float size;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,zf=`uniform vec3 color;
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
}`,Vf=`uniform float rotation;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:ou,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:hu,alphatest_fragment:uu,alphatest_pars_fragment:du,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:gu,begin_vertex:_u,beginnormal_vertex:xu,bsdfs:vu,iridescence_fragment:yu,bumpmap_pars_fragment:Mu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Tu,clipping_planes_vertex:Au,color_fragment:Eu,color_pars_fragment:wu,color_pars_vertex:Cu,color_vertex:Ru,common:Iu,cube_uv_reflection_fragment:Pu,defaultnormal_vertex:Lu,displacementmap_pars_vertex:Du,displacementmap_vertex:Nu,emissivemap_fragment:Uu,emissivemap_pars_fragment:Fu,colorspace_fragment:Ou,colorspace_pars_fragment:Bu,envmap_fragment:zu,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Gu,envmap_pars_vertex:ku,envmap_physical_pars_fragment:ju,envmap_vertex:Hu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:qu,fog_pars_fragment:Yu,gradientmap_pars_fragment:Zu,lightmap_pars_fragment:Ju,lights_lambert_fragment:$u,lights_lambert_pars_fragment:Ku,lights_pars_begin:Qu,lights_toon_fragment:td,lights_toon_pars_fragment:ed,lights_phong_fragment:nd,lights_phong_pars_fragment:id,lights_physical_fragment:sd,lights_physical_pars_fragment:rd,lights_fragment_begin:ad,lights_fragment_maps:od,lights_fragment_end:ld,lightprobes_pars_fragment:cd,logdepthbuf_fragment:hd,logdepthbuf_pars_fragment:ud,logdepthbuf_pars_vertex:dd,logdepthbuf_vertex:fd,map_fragment:pd,map_pars_fragment:md,map_particle_fragment:gd,map_particle_pars_fragment:_d,metalnessmap_fragment:xd,metalnessmap_pars_fragment:vd,morphinstance_vertex:yd,morphcolor_vertex:Md,morphnormal_vertex:Sd,morphtarget_pars_vertex:bd,morphtarget_vertex:Td,normal_fragment_begin:Ad,normal_fragment_maps:Ed,normal_pars_fragment:wd,normal_pars_vertex:Cd,normal_vertex:Rd,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Nd,opaque_fragment:Ud,packing:Fd,premultiplied_alpha_fragment:Od,project_vertex:Bd,dithering_fragment:zd,dithering_pars_fragment:Vd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:kd,shadowmap_pars_fragment:Hd,shadowmap_pars_vertex:Wd,shadowmap_vertex:Xd,shadowmask_pars_fragment:qd,skinbase_vertex:Yd,skinning_pars_vertex:Zd,skinning_vertex:Jd,skinnormal_vertex:$d,specularmap_fragment:Kd,specularmap_pars_fragment:Qd,tonemapping_fragment:jd,tonemapping_pars_fragment:tf,transmission_fragment:ef,transmission_pars_fragment:nf,uv_pars_fragment:sf,uv_pars_vertex:rf,uv_vertex:af,worldpos_vertex:of,background_vert:lf,background_frag:cf,backgroundCube_vert:hf,backgroundCube_frag:uf,cube_vert:df,cube_frag:ff,depth_vert:pf,depth_frag:mf,distance_vert:gf,distance_frag:_f,equirect_vert:xf,equirect_frag:vf,linedashed_vert:yf,linedashed_frag:Mf,meshbasic_vert:Sf,meshbasic_frag:bf,meshlambert_vert:Tf,meshlambert_frag:Af,meshmatcap_vert:Ef,meshmatcap_frag:wf,meshnormal_vert:Cf,meshnormal_frag:Rf,meshphong_vert:If,meshphong_frag:Pf,meshphysical_vert:Lf,meshphysical_frag:Df,meshtoon_vert:Nf,meshtoon_frag:Uf,points_vert:Ff,points_frag:Of,shadow_vert:Bf,shadow_frag:zf,sprite_vert:Vf,sprite_frag:Gf},ht={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F2},probesMax:{value:new F2},probesResolution:{value:new F2}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},xn={basic:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ne([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ne([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ne([ht.points,ht.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ne([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ne([ht.common,ht.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ne([ht.sprite,ht.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Ne([ht.common,ht.displacementmap,{referencePosition:{value:new F2},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Ne([ht.lights,ht.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};xn.physical={uniforms:Ne([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Xa={r:0,b:0,g:0},kf=new se,sh=new Pt;sh.set(-1,0,0,0,1,0,0,0,1);function Hf(i19,t,e,n,s,r){let a2=new Nt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function p(E){let D2=E.isScene===!0?E.background:null;if(D2&&D2.isTexture){let y=E.backgroundBlurriness>0;D2=t.get(D2,y)}return D2}function _(E){let D2=!1,y=p(E);y===null?g(a2,o):y&&y.isColor&&(g(y,1),D2=!0);let b=i19.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i19.autoClear||D2)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i19.clear(i19.autoClearColor,i19.autoClearDepth,i19.autoClearStencil))}function M(E,D2){let y=p(D2);y&&(y.isCubeTexture||y.mapping===Ps)?(c===void 0&&(c=new Ce(new ri(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:hi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=D2.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D2.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kf.makeRotationFromEuler(D2.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sh),c.material.toneMapped=Bt.getTransfer(y.colorSpace)!==qt,(h!==y||f!==y.version||u!==i19.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i19.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ce(new zi(2,2),new ue({name:"BackgroundMaterial",uniforms:hi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=D2.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i19.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i19.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,D2){E.getRGB(Xa,Zo(i19)),e.buffers.color.setClear(Xa.r,Xa.g,Xa.b,D2,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a2},setClearColor:function(E,D2=1){a2.set(E),o=D2,g(a2,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(a2,o)},render:_,addToRenderList:M,dispose:d}}function Wf(i19,t){let e=i19.getParameter(i19.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a2=!1;function o(N2,O,G,P3,k){let Z=!1,J=f(N2,P3,G,O);r!==J&&(r=J,c(r.object)),Z=p(N2,P3,G,k),Z&&_(N2,P3,G,k),k!==null&&t.update(k,i19.ELEMENT_ARRAY_BUFFER),(Z||a2)&&(a2=!1,y(N2,O,G,P3),k!==null&&i19.bindBuffer(i19.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i19.createVertexArray()}function c(N2){return i19.bindVertexArray(N2)}function h(N2){return i19.deleteVertexArray(N2)}function f(N2,O,G,P3){let k=P3.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let J=N2.isInstancedMesh===!0?N2.id:0,nt=Z[J];nt===void 0&&(nt={},Z[J]=nt);let X=nt[G.id];X===void 0&&(X={},nt[G.id]=X);let j=X[k];return j===void 0&&(j=u(l()),X[k]=j),j}function u(N2){let O=[],G=[],P3=[];for(let k=0;k<e;k++)O[k]=0,G[k]=0,P3[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:P3,object:N2,attributes:{},index:null}}function p(N2,O,G,P3){let k=r.attributes,Z=O.attributes,J=0,nt=G.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=k[X],Et=Z[X];if(Et===void 0&&(X==="instanceMatrix"&&N2.instanceMatrix&&(Et=N2.instanceMatrix),X==="instanceColor"&&N2.instanceColor&&(Et=N2.instanceColor)),et===void 0||et.attribute!==Et||Et&&et.data!==Et.data)return!0;J++}return r.attributesNum!==J||r.index!==P3}function _(N2,O,G,P3){let k={},Z=O.attributes,J=0,nt=G.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=Z[X];et===void 0&&(X==="instanceMatrix"&&N2.instanceMatrix&&(et=N2.instanceMatrix),X==="instanceColor"&&N2.instanceColor&&(et=N2.instanceColor));let Et={};Et.attribute=et,et&&et.data&&(Et.data=et.data),k[X]=Et,J++}r.attributes=k,r.attributesNum=J,r.index=P3}function M(){let N2=r.newAttributes;for(let O=0,G=N2.length;O<G;O++)N2[O]=0}function g(N2){d(N2,0)}function d(N2,O){let G=r.newAttributes,P3=r.enabledAttributes,k=r.attributeDivisors;G[N2]=1,P3[N2]===0&&(i19.enableVertexAttribArray(N2),P3[N2]=1),k[N2]!==O&&(i19.vertexAttribDivisor(N2,O),k[N2]=O)}function E(){let N2=r.newAttributes,O=r.enabledAttributes;for(let G=0,P3=O.length;G<P3;G++)O[G]!==N2[G]&&(i19.disableVertexAttribArray(G),O[G]=0)}function D2(N2,O,G,P3,k,Z,J){J===!0?i19.vertexAttribIPointer(N2,O,G,k,Z):i19.vertexAttribPointer(N2,O,G,P3,k,Z)}function y(N2,O,G,P3){M();let k=P3.attributes,Z=G.getAttributes(),J=O.defaultAttributeValues;for(let nt in Z){let X=Z[nt];if(X.location>=0){let j=k[nt];if(j===void 0&&(nt==="instanceMatrix"&&N2.instanceMatrix&&(j=N2.instanceMatrix),nt==="instanceColor"&&N2.instanceColor&&(j=N2.instanceColor)),j!==void 0){let et=j.normalized,Et=j.itemSize,Tt=t.get(j);if(Tt===void 0)continue;let te=Tt.buffer,Ht=Tt.type,Yt=Tt.bytesPerElement,q=Ht===i19.INT||Ht===i19.UNSIGNED_INT||j.gpuType===aa;if(j.isInterleavedBufferAttribute){let Q=j.data,_t=Q.stride,Lt=j.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt,Q.meshPerAttribute);N2.isInstancedMesh!==!0&&P3._maxInstanceCount===void 0&&(P3._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)g(X.location+mt);i19.bindBuffer(i19.ARRAY_BUFFER,te);for(let mt=0;mt<X.locationSize;mt++)D2(X.location+mt,Et/X.locationSize,Ht,et,_t*Yt,(Lt+Et/X.locationSize*mt)*Yt,q)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q,j.meshPerAttribute);N2.isInstancedMesh!==!0&&P3._maxInstanceCount===void 0&&(P3._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<X.locationSize;Q++)g(X.location+Q);i19.bindBuffer(i19.ARRAY_BUFFER,te);for(let Q=0;Q<X.locationSize;Q++)D2(X.location+Q,Et/X.locationSize,Ht,et,Et*Yt,Et/X.locationSize*Q*Yt,q)}}else if(J!==void 0){let et=J[nt];if(et!==void 0)switch(et.length){case 2:i19.vertexAttrib2fv(X.location,et);break;case 3:i19.vertexAttrib3fv(X.location,et);break;case 4:i19.vertexAttrib4fv(X.location,et);break;default:i19.vertexAttrib1fv(X.location,et)}}}}E()}function b(){A2();for(let N2 in n){let O=n[N2];for(let G in O){let P3=O[G];for(let k in P3){let Z=P3[k];for(let J in Z)h(Z[J].object),delete Z[J];delete P3[k]}}delete n[N2]}}function T(N2){if(n[N2.id]===void 0)return;let O=n[N2.id];for(let G in O){let P3=O[G];for(let k in P3){let Z=P3[k];for(let J in Z)h(Z[J].object),delete Z[J];delete P3[k]}}delete n[N2.id]}function w(N2){for(let O in n){let G=n[O];for(let P3 in G){let k=G[P3];if(k[N2.id]===void 0)continue;let Z=k[N2.id];for(let J in Z)h(Z[J].object),delete Z[J];delete k[N2.id]}}}function x(N2){for(let O in n){let G=n[O],P3=N2.isInstancedMesh===!0?N2.id:0,k=G[P3];if(k!==void 0){for(let Z in k){let J=k[Z];for(let nt in J)h(J[nt].object),delete J[nt];delete k[Z]}delete G[P3],Object.keys(G).length===0&&delete n[O]}}}function A2(){R(),a2=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A2,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:g,disableUnusedAttributes:E}}function Xf(i19,t,e){let n;function s(l){n=l}function r(l,c){i19.drawArrays(n,l,c),e.update(c,n,1)}function a2(l,c,h){h!==0&&(i19.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a2,this.renderMultiDraw=o}function qf(i19,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i19.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a2(w){return!(w!==qe&&n.convert(w)!==i19.getParameter(i19.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===Ae&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==We&&w!==Xe&&!x&&n.convert(w)!==i19.getParameter(i19.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i19.getShaderPrecisionFormat(i19.VERTEX_SHADER,i19.HIGH_FLOAT).precision>0&&i19.getShaderPrecisionFormat(i19.FRAGMENT_SHADER,i19.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i19.getShaderPrecisionFormat(i19.VERTEX_SHADER,i19.MEDIUM_FLOAT).precision>0&&i19.getShaderPrecisionFormat(i19.FRAGMENT_SHADER,i19.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i19.getParameter(i19.MAX_TEXTURE_IMAGE_UNITS),_=i19.getParameter(i19.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i19.getParameter(i19.MAX_TEXTURE_SIZE),g=i19.getParameter(i19.MAX_CUBE_MAP_TEXTURE_SIZE),d=i19.getParameter(i19.MAX_VERTEX_ATTRIBS),E=i19.getParameter(i19.MAX_VERTEX_UNIFORM_VECTORS),D2=i19.getParameter(i19.MAX_VARYING_VECTORS),y=i19.getParameter(i19.MAX_FRAGMENT_UNIFORM_VECTORS),b=i19.getParameter(i19.MAX_SAMPLES),T=i19.getParameter(i19.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a2,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:D2,maxFragmentUniforms:y,maxSamples:b,samples:T}}function Yf(i19){let t=this,e=null,n=0,s=!1,r=!1,a2=new nn,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,d=i19.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,D2=E*4,y=d.clippingState||null;l.value=y,y=h(_,u,D2,p);for(let b=0;b!==D2;++b)y[b]=e[b];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,_){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let d=p+M*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let D2=0,y=p;D2!==M;++D2,y+=4)a2.copy(f[D2]).applyMatrix4(E,o),a2.normal.toArray(g,y),g[y+3]=a2.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Yi=4,Zf=6,Jf=20,$f=256,zs=new ai,Fc=new Nt,Qo=null,jo=0,tl=0,el=!1,Kf=new F2,ui=new F2,Ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a2=256,position:o=Kf}=r;Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a2);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,jo,tl),this._renderer.xr.enabled=el,t.scissorTest=!1,qi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yn||t.mapping===ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:Ae,format:qe,colorSpace:ls,depthBuffer:!1},s=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Qf(r)),this._blurMaterial=tp(r,t,e),this._ggxMaterial=jf(r,t,e)}return s}_compileMaterial(t){let e=new Ce(new ye,t);this._renderer.compile(e,zs)}_sceneToCubeUV(t,e,n,s,r){let l=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Fc),f.toneMapping=Ke,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ce(new ri,new kn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,g=M.material,d=!1,E=t.background;E?E.isColor&&(g.color.copy(E),t.background=null,d=!0):(g.color.copy(Fc),d=!0);for(let D2=0;D2<6;D2++){let y=D2%3;y===0?(l.up.set(0,c[D2],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[D2],r.y,r.z)):y===1?(l.up.set(0,0,c[D2]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[D2],r.z)):(l.up.set(0,c[D2],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[D2]));let b=this._cubeSize;qi(s,y*b,D2>2?b:0,b,b),f.setRenderTarget(s),d&&f.render(M,l),f.render(t,l)}f.toneMapping=p,f.autoClear=u,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Yn||t.mapping===ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let r=s?this._cubemapMaterial:this._equirectMaterial,a2=this._lodMeshes[0];a2.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;qi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a2,zs)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a2=this._ggxMaterial,o=this._lodMeshes[n];o.material=a2;let l=a2.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,p=f*u,{_lodMax:_}=this,M=this._sizeLods[n],g=3*M*(n>_-Yi?n-_+Yi:0),d=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=_-e,qi(r,g,d,3*M,2*M),s.setRenderTarget(r),s.render(o,zs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,qi(t,g,d,3*M,2*M),s.setRenderTarget(t),s.render(o,zs)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a2=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a2),this._blurPass(r,t,n,n,a2)}_blurPass(t,e,n,s,r){let a2=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Yi?s-this._lodMax+Yi:0),u=4*(this._cubeSize-h);qi(e,f,u,3*h,2*h),a2.setRenderTarget(e),a2.render(l,zs)}};function Qf(i19){let t=[],e=[],n=i19,s=i19-Yi+1+Zf;for(let r=0;r<s;r++){let a2=Math.pow(2,n);t.push(a2);let o=1/(a2-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,_=new Float32Array(p*u*f),M=new Float32Array(p*u*f);for(let d=0;d<f;d++){let E=d%3*2/3-1,D2=d>2?0:-1,y=[E,D2,0,E+2/3,D2,0,E+2/3,D2+1,0,E,D2,0,E+2/3,D2+1,0,E,D2+1,0];_.set(y,p*u*d);for(let b=0;b<u;b++){let T=h[b*2]*2-1,w=h[b*2+1]*2-1;d===0?ui.set(1,w,T):d===1?ui.set(-T,1,-w):d===2?ui.set(-T,w,1):d===3?ui.set(-1,w,-T):d===4?ui.set(-T,-1,w):ui.set(T,w,-1),ui.toArray(M,(d*u+b)*p)}}let g=new ye;g.setAttribute("position",new Ee(_,p)),g.setAttribute("outputDirection",new Ee(M,p)),e.push(new Ce(g,null)),n>Yi&&n--}return{lodMeshes:e,sizeLods:t}}function Oc(i19,t,e){let n=new fe(i19,t,e);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qi(i19,t,e,n,s){i19.viewport.set(t,e,n,s),i19.scissor.set(t,e,n,s)}function jf(i19,t,e){return new ue({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$f,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i19}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ja(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function tp(i19,t,e){return new ue({name:"SphericalGaussianBlur",defines:{SAMPLES:Jf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i19}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ja(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Bc(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function zc(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Ja(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Za=class extends fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:$e});r.uniforms.tEquirect.value=e;let a2=new Ce(s,r),o=e.minFilter;return e.minFilter===Rn&&(e.minFilter=_e),new jr(1,10,this).update(t,a2),e.minFilter=o,a2.geometry.dispose(),a2.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a2=0;a2<6;a2++)t.setRenderTarget(this,a2),t.clear(e,n,s);t.setRenderTarget(r)}};function ep(i19){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a2(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ia||p===sa)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Za(_.height);return M.fromEquirectangularTexture(i19,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a2(u){if(u&&u.isTexture){let p=u.mapping,_=p===ia||p===sa,M=p===Yn||p===ci;if(_||M){let g=e.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Ya(i19)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return _&&E&&E.height>0||M&&E&&l(E)?(n===null&&(n=new Ya(i19)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===ia?u.mapping=Yn:p===sa&&(u.mapping=ci),u}function l(u){let p=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function np(i19){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i19.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function ip(i19,t,e,n){let s={},r=new WeakMap;function a2(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",a2),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a2),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i19.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,_=f.attributes.position,M=0;if(_===void 0)return;if(p!==null){let E=p.array;M=p.version;for(let D2=0,y=E.length;D2<y;D2+=3){let b=E[D2+0],T=E[D2+1],w=E[D2+2];u.push(b,T,T,w,w,b)}}else{let E=_.array;M=_.version;for(let D2=0,y=E.length/3-1;D2<y;D2+=3){let b=D2+0,T=D2+1,w=D2+2;u.push(b,T,T,w,w,b)}}let g=new(_.count>=65535?gs:ms)(u,1);g.version=M;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function sp(i19,t,e){let n;function s(f){n=f}let r,a2;function o(f){r=f.type,a2=f.bytesPerElement}function l(f,u){i19.drawElements(n,u,r,f*a2),e.update(u,n,1)}function c(f,u,p){p!==0&&(i19.drawElementsInstanced(n,u,r,f*a2,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let M=0;for(let g=0;g<p;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rp(i19){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a2,o){switch(e.calls++,a2){case i19.TRIANGLES:e.triangles+=o*(r/3);break;case i19.LINES:e.lines+=o*(r/2);break;case i19.LINE_STRIP:e.lines+=o*(r-1);break;case i19.LINE_LOOP:e.lines+=o*r;break;case i19.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a2);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ap(i19,t,e){let n=new WeakMap,s=new le;function r(a2,o,l){let c=a2.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A2=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",A2)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],D2=0;p===!0&&(D2=1),_===!0&&(D2=2),M===!0&&(D2=3);let y=o.attributes.position.count*D2,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*b*4*f),w=new fs(T,y,b,f);w.type=Xe,w.needsUpdate=!0;let x=D2*4;for(let R=0;R<f;R++){let N2=g[R],O=d[R],G=E[R],P3=y*b*4*R;for(let k=0;k<N2.count;k++){let Z=k*x;p===!0&&(s.fromBufferAttribute(N2,k),T[P3+Z+0]=s.x,T[P3+Z+1]=s.y,T[P3+Z+2]=s.z,T[P3+Z+3]=0),_===!0&&(s.fromBufferAttribute(O,k),T[P3+Z+4]=s.x,T[P3+Z+5]=s.y,T[P3+Z+6]=s.z,T[P3+Z+7]=0),M===!0&&(s.fromBufferAttribute(G,k),T[P3+Z+8]=s.x,T[P3+Z+9]=s.y,T[P3+Z+10]=s.z,T[P3+Z+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new wt(y,b)},n.set(o,u),o.addEventListener("dispose",A2)}if(a2.isInstancedMesh===!0&&a2.morphTexture!==null)l.getUniforms().setValue(i19,"morphTexture",a2.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i19,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i19,"morphTargetInfluences",c)}l.getUniforms().setValue(i19,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i19,"morphTargetsTextureSize",u.size)}return{update:r}}function op(i19,t,e,n,s){let r=new WeakMap;function a2(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i19.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i19.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a2,dispose:o}}var lp={[As]:"LINEAR_TONE_MAPPING",[Es]:"REINHARD_TONE_MAPPING",[ws]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[Rs]:"AGX_TONE_MAPPING",[Is]:"NEUTRAL_TONE_MAPPING",[Hi]:"CUSTOM_TONE_MAPPING"};function cp(i19,t,e,n,s,r){let a2=new fe(t,e,{type:i19,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ye;c.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new he([0,2,0,0,2,0],2));let h=new Vi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(c,h),u=new ai(-1,1,1,-1,0,1),p=null,_=null,M=!1,g,d=null,E=[],D2=!1;this.setSize=function(y,b){a2.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let T=0;T<E.length;T++){let w=E[T];w.setSize&&w.setSize(y,b)}},this.setEffects=function(y){E=y,D2=E.length>0&&E[0].isRenderPass===!0;let b=a2.width,T=a2.height;E.length>0&&o===null&&(o=new fe(b,T,{type:Ae,depthBuffer:!1,stencilBuffer:!1}),l=new fe(b,T,{type:Ae,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<E.length;w++){let x=E[w];x.setSize&&x.setSize(b,T)}},this.begin=function(y,b){if(M||y.toneMapping===Ke&&E.length===0)return!1;if(d=b,b!==null){let T=b.width,w=b.height;(a2.width!==T||a2.height!==w)&&this.setSize(T,w)}return D2===!1&&y.setRenderTarget(a2),g=y.toneMapping,y.toneMapping=Ke,!0},this.hasRenderPass=function(){return D2},this.end=function(y,b){y.toneMapping=g,M=!0;let T=a2,w=o;for(let x=0;x<E.length;x++){let A2=E[x];A2.enabled!==!1&&(A2.render(y,w,T,b),A2.needsSwap!==!1&&(T=w,w=w===o?l:o))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,h.defines={},Bt.getTransfer(p)===qt&&(h.defines.SRGB_TRANSFER="");let x=lp[_];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(d),y.render(f,u),d=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a2.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var rh=new we,sl=new Hn(1,1),ah=new fs,oh=new Ir,lh=new vs,Vc=[],Gc=[],kc=new Float32Array(16),Hc=new Float32Array(9),Wc=new Float32Array(4);function Ji(i19,t,e){let n=i19[0];if(n<=0||n>0)return i19;let s=t*e,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n.toArray(r,0);for(let a2=1,o=0;a2!==t;++a2)o+=e,i19[a2].toArray(r,o)}return r}function Me(i19,t){if(i19.length!==t.length)return!1;for(let e=0,n=i19.length;e<n;e++)if(i19[e]!==t[e])return!1;return!0}function Se(i19,t){for(let e=0,n=t.length;e<n;e++)i19[e]=t[e]}function $a(i19,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=i19.allocateTextureUnit();return e}function hp(i19,t){let e=this.cache;e[0]!==t&&(i19.uniform1f(this.addr,t),e[0]=t)}function up(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i19.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i19.uniform2fv(this.addr,t),Se(e,t)}}function dp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i19.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i19.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i19.uniform3fv(this.addr,t),Se(e,t)}}function fp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i19.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i19.uniform4fv(this.addr,t),Se(e,t)}}function pp(i19,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i19.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Wc.set(n),i19.uniformMatrix2fv(this.addr,!1,Wc),Se(e,n)}}function mp(i19,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i19.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Hc.set(n),i19.uniformMatrix3fv(this.addr,!1,Hc),Se(e,n)}}function gp(i19,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i19.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;kc.set(n),i19.uniformMatrix4fv(this.addr,!1,kc),Se(e,n)}}function _p(i19,t){let e=this.cache;e[0]!==t&&(i19.uniform1i(this.addr,t),e[0]=t)}function xp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i19.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i19.uniform2iv(this.addr,t),Se(e,t)}}function vp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i19.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i19.uniform3iv(this.addr,t),Se(e,t)}}function yp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i19.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i19.uniform4iv(this.addr,t),Se(e,t)}}function Mp(i19,t){let e=this.cache;e[0]!==t&&(i19.uniform1ui(this.addr,t),e[0]=t)}function Sp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i19.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i19.uniform2uiv(this.addr,t),Se(e,t)}}function bp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i19.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i19.uniform3uiv(this.addr,t),Se(e,t)}}function Tp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i19.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i19.uniform4uiv(this.addr,t),Se(e,t)}}function Ap(i19,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i19.uniform1i(this.addr,s),n[0]=s);let r;this.type===i19.SAMPLER_2D_SHADOW?(sl.compareFunction=e.isReversedDepthBuffer()?Wa:Ha,r=sl):r=rh,e.setTexture2D(t||r,s)}function Ep(i19,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i19.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||oh,s)}function wp(i19,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i19.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lh,s)}function Cp(i19,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i19.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ah,s)}function Rp(i19){switch(i19){case 5126:return hp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return yp;case 5125:return Mp;case 36294:return Sp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Cp}}function Ip(i19,t){i19.uniform1fv(this.addr,t)}function Pp(i19,t){let e=Ji(t,this.size,2);i19.uniform2fv(this.addr,e)}function Lp(i19,t){let e=Ji(t,this.size,3);i19.uniform3fv(this.addr,e)}function Dp(i19,t){let e=Ji(t,this.size,4);i19.uniform4fv(this.addr,e)}function Np(i19,t){let e=Ji(t,this.size,4);i19.uniformMatrix2fv(this.addr,!1,e)}function Up(i19,t){let e=Ji(t,this.size,9);i19.uniformMatrix3fv(this.addr,!1,e)}function Fp(i19,t){let e=Ji(t,this.size,16);i19.uniformMatrix4fv(this.addr,!1,e)}function Op(i19,t){i19.uniform1iv(this.addr,t)}function Bp(i19,t){i19.uniform2iv(this.addr,t)}function zp(i19,t){i19.uniform3iv(this.addr,t)}function Vp(i19,t){i19.uniform4iv(this.addr,t)}function Gp(i19,t){i19.uniform1uiv(this.addr,t)}function kp(i19,t){i19.uniform2uiv(this.addr,t)}function Hp(i19,t){i19.uniform3uiv(this.addr,t)}function Wp(i19,t){i19.uniform4uiv(this.addr,t)}function Xp(i19,t,e){let n=this.cache,s=t.length,r=$a(e,s);Me(n,r)||(i19.uniform1iv(this.addr,r),Se(n,r));let a2;this.type===i19.SAMPLER_2D_SHADOW?a2=sl:a2=rh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a2,r[o])}function qp(i19,t,e){let n=this.cache,s=t.length,r=$a(e,s);Me(n,r)||(i19.uniform1iv(this.addr,r),Se(n,r));for(let a2=0;a2!==s;++a2)e.setTexture3D(t[a2]||oh,r[a2])}function Yp(i19,t,e){let n=this.cache,s=t.length,r=$a(e,s);Me(n,r)||(i19.uniform1iv(this.addr,r),Se(n,r));for(let a2=0;a2!==s;++a2)e.setTextureCube(t[a2]||lh,r[a2])}function Zp(i19,t,e){let n=this.cache,s=t.length,r=$a(e,s);Me(n,r)||(i19.uniform1iv(this.addr,r),Se(n,r));for(let a2=0;a2!==s;++a2)e.setTexture2DArray(t[a2]||ah,r[a2])}function Jp(i19){switch(i19){case 5126:return Ip;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Np;case 35675:return Up;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return Vp;case 5125:return Gp;case 36294:return kp;case 36295:return Hp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}var rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rp(e.type)}},al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jp(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a2=s.length;r!==a2;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function Xc(i19,t){i19.seq.push(t),i19.map[t.id]=t}function $p(i19,t,e){let n=i19.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),a2=nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a2+2===s){Xc(e,c===void 0?new rl(o,i19,t):new al(o,i19,t));break}else{let f=e.map[o];f===void 0&&(f=new ol(o),Xc(e,f)),e=f}}}var Zi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a2=0;a2<n;++a2){let o=t.getActiveUniform(e,a2),l=t.getUniformLocation(e,o.name);$p(o,l,this)}let s=[],r=[];for(let a2 of this.seq)a2.type===t.SAMPLER_2D_SHADOW||a2.type===t.SAMPLER_CUBE_SHADOW||a2.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a2):r.push(a2);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a2=e.length;r!==a2;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a2=t[s];a2.id in e&&n.push(a2)}return n}};function qc(i19,t,e){let n=i19.createShader(t);return i19.shaderSource(n,e),i19.compileShader(n),n}var Kp=37297,Qp=0;function jp(i19,t){let e=i19.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a2=s;a2<r;a2++){let o=a2+1;n.push(`${o===t?">":" "} ${o}: ${e[a2]}`)}return n.join(`
`)}var Yc=new Pt;function tm(i19){Bt._getMatrix(Yc,Bt.workingColorSpace,i19);let t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(i19)){case cs:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i19),[t,"LinearTransferOETF"]}}function Zc(i19,t,e){let n=i19.getShaderParameter(t,i19.COMPILE_STATUS),r=(i19.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a2=/ERROR: 0:(\d+)/.exec(r);if(a2){let o=parseInt(a2[1]);return e.toUpperCase()+`

`+r+`

`+jp(i19.getShaderSource(t),o)}else return r}function em(i19,t){let e=tm(t);return[`vec4 ${i19}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var nm={[As]:"Linear",[Es]:"Reinhard",[ws]:"Cineon",[Cs]:"ACESFilmic",[Rs]:"AgX",[Is]:"Neutral",[Hi]:"Custom"};function im(i19,t){let e=nm[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i19+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i19+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new F2;function sm(){Bt.getLuminanceCoefficients(qa);let i19=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i19}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i19){return[i19.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i19.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function am(i19){let t=[];for(let e in i19){let n=i19[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function om(i19,t){let e={},n=i19.getProgramParameter(t,i19.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i19.getActiveAttrib(t,s),a2=r.name,o=1;r.type===i19.FLOAT_MAT2&&(o=2),r.type===i19.FLOAT_MAT3&&(o=3),r.type===i19.FLOAT_MAT4&&(o=4),e[a2]={type:r.type,location:i19.getAttribLocation(t,a2),locationSize:o}}return e}function Gs(i19){return i19!==""}function Jc(i19,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i19.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $c(i19,t){return i19.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i19){return i19.replace(lm,hm)}var cm=new Map;function hm(i19,t){let e=Ut[t];if(e===void 0){let n=cm.get(t);if(n!==void 0)e=Ut[n],It('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ll(e)}var um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i19){return i19.replace(um,dm)}function dm(i19,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(i19){let t=`precision ${i19.precision} float;
	precision ${i19.precision} int;
	precision ${i19.precision} sampler2D;
	precision ${i19.precision} samplerCube;
	precision ${i19.precision} sampler3D;
	precision ${i19.precision} sampler2DArray;
	precision ${i19.precision} sampler2DShadow;
	precision ${i19.precision} samplerCubeShadow;
	precision ${i19.precision} sampler2DArrayShadow;
	precision ${i19.precision} isampler2D;
	precision ${i19.precision} isampler3D;
	precision ${i19.precision} isamplerCube;
	precision ${i19.precision} isampler2DArray;
	precision ${i19.precision} usampler2D;
	precision ${i19.precision} usampler3D;
	precision ${i19.precision} usamplerCube;
	precision ${i19.precision} usampler2DArray;
	`;return i19.precision==="highp"?t+=`
#define HIGH_PRECISION`:i19.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i19.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var fm={[Ts]:"SHADOWMAP_TYPE_PCF",[Gi]:"SHADOWMAP_TYPE_VSM"};function pm(i19){return fm[i19.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mm={[Yn]:"ENVMAP_TYPE_CUBE",[ci]:"ENVMAP_TYPE_CUBE",[Ps]:"ENVMAP_TYPE_CUBE_UV"};function gm(i19){return i19.envMap===!1?"ENVMAP_TYPE_CUBE":mm[i19.envMapMode]||"ENVMAP_TYPE_CUBE"}var _m={[ci]:"ENVMAP_MODE_REFRACTION"};function xm(i19){return i19.envMap===!1?"ENVMAP_MODE_REFLECTION":_m[i19.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vm={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[mc]:"ENVMAP_BLENDING_MIX",[gc]:"ENVMAP_BLENDING_ADD"};function ym(i19){return i19.envMap===!1?"ENVMAP_BLENDING_NONE":vm[i19.combine]||"ENVMAP_BLENDING_NONE"}function Mm(i19){let t=i19.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sm(i19,t,e,n){let s=i19.getContext(),r=e.defines,a2=e.vertexShader,o=e.fragmentShader,l=pm(e),c=gm(e),h=xm(e),f=ym(e),u=Mm(e),p=rm(e),_=am(r),M=s.createProgram(),g,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),d.length>0&&(d+=`
`)):(g=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),d=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ke?"#define TONE_MAPPING":"",e.toneMapping!==Ke?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Ke?im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,em("linearToOutputTexel",e.outputColorSpace),sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a2=ll(a2),a2=Jc(a2,e),a2=$c(a2,e),o=ll(o),o=Jc(o,e),o=$c(o,e),a2=Kc(a2),o=Kc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let D2=E+g+a2,y=E+d+o,b=qc(s,s.VERTEX_SHADER,D2),T=qc(s,s.FRAGMENT_SHADER,y);s.attachShader(M,b),s.attachShader(M,T),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(N2){if(i19.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",G=s.getShaderInfoLog(b)||"",P3=s.getShaderInfoLog(T)||"",k=O.trim(),Z=G.trim(),J=P3.trim(),nt=!0,X=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(nt=!1,typeof i19.debug.onShaderError=="function")i19.debug.onShaderError(s,M,b,T);else{let j=Zc(s,b,"vertex"),et=Zc(s,T,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N2.name+`
Material Type: `+N2.type+`

Program Info Log: `+k+`
`+j+`
`+et)}else k!==""?It("WebGLProgram: Program Info Log:",k):(Z===""||J==="")&&(X=!1);X&&(N2.diagnostics={runnable:nt,programLog:k,vertexShader:{log:Z,prefix:g},fragmentShader:{log:J,prefix:d}})}s.deleteShader(b),s.deleteShader(T),x=new Zi(s,M),A2=om(s,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A2;this.getAttributes=function(){return A2===void 0&&w(this),A2};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,Kp)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=T,this}var bm=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hl(t),e.set(t,n)),n}},hl=class{constructor(t){this.id=bm++,this.code=t,this.usedTimes=0}};function Tm(i19){return i19===Jn||i19===Os||i19===Bs}function Am(i19,t,e,n,s,r){let a2=new ps,o=new cl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,A2,R,N2,O,G){let P3=N2.fog,k=O.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N2.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,nt=t.get(x.envMap||Z,J),X=nt&&nt.mapping===Ps?nt.image.height:null,j=p[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Et=et!==void 0?et.length:0,Tt=0;k.morphAttributes.position!==void 0&&(Tt=1),k.morphAttributes.normal!==void 0&&(Tt=2),k.morphAttributes.color!==void 0&&(Tt=3);let te,Ht,Yt,q;if(j){let ne=xn[j];te=ne.vertexShader,Ht=ne.fragmentShader}else{te=x.vertexShader,Ht=x.fragmentShader;let ne=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,ne,Zt),Yt=ne.id,q=Zt.id}let Q=i19.getRenderTarget(),_t=i19.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,mt=O.isBatchedMesh===!0,Ot=!!x.map,xe=!!x.matcap,zt=!!nt,Xt=!!x.aoMap,ee=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,be=!!x.displacementMap,Be=!!x.emissiveMap,ce=!!x.metalnessMap,pe=!!x.roughnessMap,L2=x.anisotropy>0,Re=x.clearcoat>0,$t=x.dispersion>0,S=x.retroreflectivity>0,m=x.iridescence>0,U=x.sheen>0,V=x.transmission>0,W2=L2&&!!x.anisotropyMap,it=Re&&!!x.clearcoatMap,st2=Re&&!!x.clearcoatNormalMap,Y=Re&&!!x.clearcoatRoughnessMap,K=m&&!!x.iridescenceMap,rt=m&&!!x.iridescenceThicknessMap,St=U&&!!x.sheenColorMap,ct=U&&!!x.sheenRoughnessMap,at=!!x.specularMap,bt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,Dt=V&&!!x.transmissionMap,I=V&&!!x.thicknessMap,ot=!!x.gradientMap,$=!!x.alphaMap,lt=x.alphaTest>0,ft=!!x.alphaHash,tt=!!x.extensions,At=Ke;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=i19.toneMapping);let yt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:Ht,defines:x.defines,customVertexShaderID:Yt,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:mt,batchingColor:mt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,outputColorSpace:Q===null?i19.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:xe,envMap:zt,envMapMode:zt&&nt.mapping,envMapCubeUVHeight:X,aoMap:Xt,lightMap:ee,bumpMap:Gt,normalMap:oe,displacementMap:be,emissiveMap:Be,normalMapObjectSpace:oe&&x.normalMapType===vc,normalMapTangentSpace:oe&&x.normalMapType===Xo,packedNormalMap:oe&&x.normalMapType===Xo&&Tm(x.normalMap.format),metalnessMap:ce,roughnessMap:pe,anisotropy:L2,anisotropyMap:W2,clearcoat:Re,clearcoatMap:it,clearcoatNormalMap:st2,clearcoatRoughnessMap:Y,dispersion:$t,retroreflection:S,iridescence:m,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:U,sheenColorMap:St,sheenRoughnessMap:ct,specularMap:at,specularColorMap:bt,specularIntensityMap:Ct,transmission:V,transmissionMap:Dt,thicknessMap:I,gradientMap:ot,opaque:x.transparent===!1&&x.blending===oi&&x.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:ft,combine:x.combine,mapUv:Ot&&_(x.map.channel),aoMapUv:Xt&&_(x.aoMap.channel),lightMapUv:ee&&_(x.lightMap.channel),bumpMapUv:Gt&&_(x.bumpMap.channel),normalMapUv:oe&&_(x.normalMap.channel),displacementMapUv:be&&_(x.displacementMap.channel),emissiveMapUv:Be&&_(x.emissiveMap.channel),metalnessMapUv:ce&&_(x.metalnessMap.channel),roughnessMapUv:pe&&_(x.roughnessMap.channel),anisotropyMapUv:W2&&_(x.anisotropyMap.channel),clearcoatMapUv:it&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:st2&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&_(x.sheenRoughnessMap.channel),specularMapUv:at&&_(x.specularMap.channel),specularColorMapUv:bt&&_(x.specularColorMap.channel),specularIntensityMapUv:Ct&&_(x.specularIntensityMap.channel),transmissionMapUv:Dt&&_(x.transmissionMap.channel),thicknessMapUv:I&&_(x.thicknessMap.channel),alphaMapUv:$&&_(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||L2),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Ot||$),fog:!!P3,useFog:x.fog===!0,fogExp2:!!P3&&P3.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Tt,numSunLights:A2.sun.length,numDirLights:A2.directional.length,numPointLights:A2.point.length,numSpotLights:A2.spot.length,numSpotLightMaps:A2.spotLightMap.length,numRectAreaLights:A2.rectArea.length,numHemiLights:A2.hemi.length,numSunLightShadows:A2.sunShadowMap.length,numDirLightShadows:A2.directionalShadowMap.length,numPointLightShadows:A2.pointShadowMap.length,numSpotLightShadows:A2.spotShadowMap.length,numSpotLightShadowsWithMaps:A2.numSpotLightShadowsWithMaps,numLightProbes:A2.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i19.shadowMap.enabled&&R.length>0,shadowMapType:i19.shadowMap.type,toneMapping:At,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&Bt.getTransfer(x.map.colorSpace)===qt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(x.emissiveMap.colorSpace)===qt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===De,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function g(x){let A2=[];if(x.shaderID?A2.push(x.shaderID):(A2.push(x.customVertexShaderID),A2.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)A2.push(R),A2.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(A2,x),E(A2,x),A2.push(i19.outputColorSpace)),A2.push(x.customProgramCacheKey),A2.join()}function d(x,A2){x.push(A2.precision),x.push(A2.outputColorSpace),x.push(A2.envMapMode),x.push(A2.envMapCubeUVHeight),x.push(A2.mapUv),x.push(A2.alphaMapUv),x.push(A2.lightMapUv),x.push(A2.aoMapUv),x.push(A2.bumpMapUv),x.push(A2.normalMapUv),x.push(A2.displacementMapUv),x.push(A2.emissiveMapUv),x.push(A2.metalnessMapUv),x.push(A2.roughnessMapUv),x.push(A2.anisotropyMapUv),x.push(A2.clearcoatMapUv),x.push(A2.clearcoatNormalMapUv),x.push(A2.clearcoatRoughnessMapUv),x.push(A2.iridescenceMapUv),x.push(A2.iridescenceThicknessMapUv),x.push(A2.sheenColorMapUv),x.push(A2.sheenRoughnessMapUv),x.push(A2.specularMapUv),x.push(A2.specularColorMapUv),x.push(A2.specularIntensityMapUv),x.push(A2.transmissionMapUv),x.push(A2.thicknessMapUv),x.push(A2.combine),x.push(A2.fogExp2),x.push(A2.sizeAttenuation),x.push(A2.morphTargetsCount),x.push(A2.morphAttributeCount),x.push(A2.numSunLights),x.push(A2.numDirLights),x.push(A2.numPointLights),x.push(A2.numSpotLights),x.push(A2.numSpotLightMaps),x.push(A2.numHemiLights),x.push(A2.numRectAreaLights),x.push(A2.numSunLightShadows),x.push(A2.numDirLightShadows),x.push(A2.numPointLightShadows),x.push(A2.numSpotLightShadows),x.push(A2.numSpotLightShadowsWithMaps),x.push(A2.numLightProbes),x.push(A2.shadowMapType),x.push(A2.toneMapping),x.push(A2.numClippingPlanes),x.push(A2.numClipIntersection),x.push(A2.depthPacking)}function E(x,A2){a2.disableAll(),A2.instancing&&a2.enable(0),A2.instancingColor&&a2.enable(1),A2.instancingMorph&&a2.enable(2),A2.matcap&&a2.enable(3),A2.envMap&&a2.enable(4),A2.normalMapObjectSpace&&a2.enable(5),A2.normalMapTangentSpace&&a2.enable(6),A2.clearcoat&&a2.enable(7),A2.iridescence&&a2.enable(8),A2.alphaTest&&a2.enable(9),A2.vertexColors&&a2.enable(10),A2.vertexAlphas&&a2.enable(11),A2.vertexUv1s&&a2.enable(12),A2.vertexUv2s&&a2.enable(13),A2.vertexUv3s&&a2.enable(14),A2.vertexTangents&&a2.enable(15),A2.anisotropy&&a2.enable(16),A2.alphaHash&&a2.enable(17),A2.batching&&a2.enable(18),A2.dispersion&&a2.enable(19),A2.retroreflection&&a2.enable(24),A2.batchingColor&&a2.enable(20),A2.gradientMap&&a2.enable(21),A2.packedNormalMap&&a2.enable(22),A2.vertexNormals&&a2.enable(23),x.push(a2.mask),a2.disableAll(),A2.fog&&a2.enable(0),A2.useFog&&a2.enable(1),A2.flatShading&&a2.enable(2),A2.logarithmicDepthBuffer&&a2.enable(3),A2.reversedDepthBuffer&&a2.enable(4),A2.skinning&&a2.enable(5),A2.morphTargets&&a2.enable(6),A2.morphNormals&&a2.enable(7),A2.morphColors&&a2.enable(8),A2.premultipliedAlpha&&a2.enable(9),A2.shadowMapEnabled&&a2.enable(10),A2.doubleSided&&a2.enable(11),A2.flipSided&&a2.enable(12),A2.useDepthPacking&&a2.enable(13),A2.dithering&&a2.enable(14),A2.transmission&&a2.enable(15),A2.sheen&&a2.enable(16),A2.opaque&&a2.enable(17),A2.pointsUvs&&a2.enable(18),A2.decodeVideoTexture&&a2.enable(19),A2.decodeVideoTextureEmissive&&a2.enable(20),A2.alphaToCoverage&&a2.enable(21),A2.numLightProbeGrids>0&&a2.enable(22),A2.hasPositionAttribute&&a2.enable(23),x.push(a2.mask)}function D2(x){let A2=p[x.type],R;if(A2){let N2=xn[A2];R=In.clone(N2.uniforms)}else R=x.uniforms;return R}function y(x,A2){let R=h.get(A2);return R!==void 0?++R.usedTimes:(R=new Sm(i19,A2,x,s),c.push(R),h.set(A2,R)),R}function b(x){if(--x.usedTimes===0){let A2=c.indexOf(x);c[A2]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:D2,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:w}}function Em(){let i19=new WeakMap;function t(a2){return i19.has(a2)}function e(a2){let o=i19.get(a2);return o===void 0&&(o={},i19.set(a2,o)),o}function n(a2){i19.delete(a2)}function s(a2,o,l){i19.get(a2)[o]=l}function r(){i19=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wm(i19,t){return i19.groupOrder!==t.groupOrder?i19.groupOrder-t.groupOrder:i19.renderOrder!==t.renderOrder?i19.renderOrder-t.renderOrder:i19.material.id!==t.material.id?i19.material.id-t.material.id:i19.materialVariant!==t.materialVariant?i19.materialVariant-t.materialVariant:i19.z!==t.z?i19.z-t.z:i19.id-t.id}function jc(i19,t){return i19.groupOrder!==t.groupOrder?i19.groupOrder-t.groupOrder:i19.renderOrder!==t.renderOrder?i19.renderOrder-t.renderOrder:i19.z!==t.z?t.z-i19.z:i19.id-t.id}function th(){let i19=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a2(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,g,d){let E=i19[t];return E===void 0?(E={id:u.id,object:u,geometry:p,material:_,materialVariant:a2(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:d},i19[t]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=_,E.materialVariant=a2(u),E.groupOrder=M,E.renderOrder=u.renderOrder,E.z=g,E.group=d),t++,E}function l(u,p,_,M,g,d,E){E.reversedDepth===!0&&(g=-g);let D2=o(u,p,_,M,g,d);_.transmission>0?n.push(D2):_.transparent===!0?s.push(D2):e.push(D2)}function c(u,p,_,M,g,d){let E=o(u,p,_,M,g,d);_.transmission>0?n.unshift(E):_.transparent===!0?s.unshift(E):e.unshift(E)}function h(u,p){e.length>1&&e.sort(u||wm),n.length>1&&n.sort(p||jc),s.length>1&&s.sort(p||jc)}function f(){for(let u=t,p=i19.length;u<p;u++){let _=i19[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Cm(){let i19=new WeakMap;function t(n,s){let r=i19.get(n),a2;return r===void 0?(a2=new th,i19.set(n,[a2])):s>=r.length?(a2=new th,r.push(a2)):a2=r[s],a2}function e(){i19=new WeakMap}return{get:t,dispose:e}}function Rm(){let i19={};return{get:function(t){if(i19[t.id]!==void 0)return i19[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F2,color:new Nt};break;case"SpotLight":e={position:new F2,direction:new F2,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F2,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F2,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F2,halfWidth:new F2,halfHeight:new F2};break}return i19[t.id]=e,e}}}function Im(){let i19={};return{get:function(t){if(i19[t.id]!==void 0)return i19[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i19[t.id]=e,e}}}var Pm=0;function Lm(i19,t){return(t.castShadow?2:0)-(i19.castShadow?2:0)+(t.map?1:0)-(i19.map?1:0)}function Dm(i19){let t=new Rm,e=Im(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F2);let s=new F2,r=new se,a2=new se;function o(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let p=0,_=0,M=0,g=0,d=0,E=0,D2=0,y=0,b=0,T=0,w=0,x=0,A2=0,R=0;c.sort(Lm);for(let O=0,G=c.length;O<G;O++){let P3=c[O],k=P3.color,Z=P3.intensity,J=P3.distance,nt=null;if(P3.shadow&&P3.shadow.map&&(P3.shadow.map.texture.format===Jn?nt=P3.shadow.map.texture:nt=P3.shadow.map.depthTexture||P3.shadow.map.texture),P3.isAmbientLight)h+=k.r*Z,f+=k.g*Z,u+=k.b*Z;else if(P3.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P3.sh.coefficients[X],Z);R++}else if(P3.isSunLight){let X=t.get(P3);if(X.color.copy(P3.color).multiplyScalar(P3.intensity),P3.castShadow){let j=P3.shadow,et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=et,n.sunShadowMap[_]=nt;let Et=j.getViewportCount();for(let Tt=0;Tt<Et;Tt++)n.sunShadowMatrix[M+Tt]=j.getMatrix(Tt),n.sunShadowCascade[M+Tt]=j._cascadeData[Tt];M+=Et,_++}n.sun[p]=X,p++}else if(P3.isDirectionalLight){let X=t.get(P3);if(X.color.copy(P3.color).multiplyScalar(P3.intensity),P3.castShadow){let j=P3.shadow,et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=nt,n.directionalShadowMatrix[g]=P3.shadow.matrix,b++}n.directional[g]=X,g++}else if(P3.isSpotLight){let X=t.get(P3);X.position.setFromMatrixPosition(P3.matrixWorld),X.color.copy(k).multiplyScalar(Z),X.distance=J,X.coneCos=Math.cos(P3.angle),X.penumbraCos=Math.cos(P3.angle*(1-P3.penumbra)),X.decay=P3.decay,n.spot[E]=X;let j=P3.shadow;if(P3.map&&(n.spotLightMap[x]=P3.map,x++,j.updateMatrices(P3),P3.castShadow&&A2++),n.spotLightMatrix[E]=j.matrix,P3.castShadow){let et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[E]=et,n.spotShadowMap[E]=nt,w++}E++}else if(P3.isRectAreaLight){let X=t.get(P3);X.color.copy(k).multiplyScalar(Z),X.halfWidth.set(P3.width*.5,0,0),X.halfHeight.set(0,P3.height*.5,0),n.rectArea[D2]=X,D2++}else if(P3.isPointLight){let X=t.get(P3);if(X.color.copy(P3.color).multiplyScalar(P3.intensity),X.distance=P3.distance,X.decay=P3.decay,P3.castShadow){let j=P3.shadow,et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[d]=et,n.pointShadowMap[d]=nt,n.pointShadowMatrix[d]=P3.shadow.matrix,T++}n.point[d]=X,d++}else if(P3.isHemisphereLight){let X=t.get(P3);X.skyColor.copy(P3.color).multiplyScalar(Z),X.groundColor.copy(P3.groundColor).multiplyScalar(Z),n.hemi[y]=X,y++}}D2>0&&(i19.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N2=n.hash;(N2.sunLength!==p||N2.directionalLength!==g||N2.pointLength!==d||N2.spotLength!==E||N2.rectAreaLength!==D2||N2.hemiLength!==y||N2.numSunShadows!==_||N2.numDirectionalShadows!==b||N2.numPointShadows!==T||N2.numSpotShadows!==w||N2.numSpotMaps!==x||N2.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=D2,n.point.length=d,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+x-A2,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A2,n.numLightProbes=R,N2.sunLength=p,N2.directionalLength=g,N2.pointLength=d,N2.spotLength=E,N2.rectAreaLength=D2,N2.hemiLength=y,N2.numSunShadows=_,N2.numDirectionalShadows=b,N2.numPointShadows=T,N2.numSpotShadows=w,N2.numSpotMaps=x,N2.numLightProbes=R,n.version=Pm++)}function l(c,h){let f=0,u=0,p=0,_=0,M=0,g=0,d=h.matrixWorldInverse;for(let E=0,D2=c.length;E<D2;E++){let y=c[E];if(y.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),f++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),u++}else if(y.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),_++}else if(y.isRectAreaLight){let b=n.rectArea[M];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),a2.identity(),r.copy(y.matrixWorld),r.premultiply(d),a2.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a2),b.halfHeight.applyMatrix4(a2),M++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n}}function eh(i19){let t=new Dm(i19),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a2(u){e.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a2,pushShadow:o,pushLightProbeGrid:l}}function Nm(i19){let t=new WeakMap;function e(s,r=0){let a2=t.get(s),o;return a2===void 0?(o=new eh(i19),t.set(s,[o])):r>=a2.length?(o=new eh(i19),a2.push(o)):o=a2[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
}`,Om=[new F2(1,0,0),new F2(-1,0,0),new F2(0,1,0),new F2(0,-1,0),new F2(0,0,1),new F2(0,0,-1)],Bm=[new F2(0,-1,0),new F2(0,-1,0),new F2(0,0,1),new F2(0,0,-1),new F2(0,-1,0),new F2(0,-1,0)],nh=new se,Vs=new F2,il=new F2;function zm(i19,t,e){let n=new xs,s=new wt,r=new wt,a2=new le,o=new Vr,l=new Gr,c={},h=e.maxTextureSize,f={[Cn]:De,[De]:Cn,[ln]:ln},u=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Um,fragmentShader:Fm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new ye;_.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ce(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let d=this.type;this.render=function(T,w,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===jl&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let A2=i19.getRenderTarget(),R=i19.getActiveCubeFace(),N2=i19.getActiveMipmapLevel(),O=i19.state;O.setBlending($e),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=d!==this.type;G&&w.traverse(function(P3){P3.material&&(Array.isArray(P3.material)?P3.material.forEach(k=>k.needsUpdate=!0):P3.material.needsUpdate=!0)});for(let P3=0,k=T.length;P3<k;P3++){let Z=T[P3],J=Z.shadow;if(J===void 0){It("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let nt=J.getFrameExtents();s.multiply(nt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,J.mapSize.y=r.y));let X=i19.state.buffers.depth.getReversed();if(J.camera._reversedDepth=X,J.map===null||G===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Gi){if(Z.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new fe(s.x,s.y,{format:Jn,type:Ae,minFilter:_e,magFilter:_e,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new Hn(s.x,s.y,Xe),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=pn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve}else Z.isPointLight?(J.map=new Za(s.x),J.map.depthTexture=new Or(s.x,cn)):(J.map=new fe(s.x,s.y),J.map.depthTexture=new Hn(s.x,s.y,cn)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=pn,this.type===Ts?(J.map.depthTexture.compareFunction=X?Wa:Ha,J.map.depthTexture.minFilter=_e,J.map.depthTexture.magFilter=_e):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let j=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,x);for(let et=0;et<j;et++){let Et=J.getCamera(et);if(Z.isPointLight){let Tt=J.camera,te=J.matrix,Ht=Z.distance||Tt.far;Ht!==Tt.far&&(Tt.far=Ht,Tt.updateProjectionMatrix()),Vs.setFromMatrixPosition(Z.matrixWorld),Tt.position.copy(Vs),il.copy(Tt.position),il.add(Om[et]),Tt.up.copy(Bm[et]),Tt.lookAt(il),Tt.updateMatrixWorld(),te.makeTranslation(-Vs.x,-Vs.y,-Vs.z),nh.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),J._frustum.setFromProjectionMatrix(nh,Tt.coordinateSystem,Tt.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i19.setRenderTarget(J.map,et),i19.clear();else{et===0&&(i19.setRenderTarget(J.map),i19.clear());let Tt=J.getViewport(et);a2.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),O.viewport(a2)}n=J.getFrustum(et),y(w,x,Et,Z,this.type)}J.isPointLightShadow!==!0&&this.type===Gi&&E(J,x),J.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i19.setRenderTarget(A2,R,N2)};function E(T,w){let x=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new fe(s.x,s.y,{format:Jn,type:Ae}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i19.setRenderTarget(T.mapPass),i19.clear(),i19.renderBufferDirect(w,null,x,u,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i19.setRenderTarget(T.map),i19.clear(),i19.renderBufferDirect(w,null,x,p,M,null)}function D2(T,w,x,A2){let R=null,N2=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N2!==void 0)R=N2;else if(R=x.isPointLight===!0?l:o,i19.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=R.uuid,G=w.uuid,P3=c[O];P3===void 0&&(P3={},c[O]=P3);let k=P3[G];k===void 0&&(k=R.clone(),P3[G]=k,w.addEventListener("dispose",b)),R=k}if(R.visible=w.visible,R.wireframe=w.wireframe,A2===Gi?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:f[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i19.properties.get(R);O.light=x}return R}function y(T,w,x,A2,R){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Gi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let G=t.update(T),P3=T.material;if(Array.isArray(P3)){let k=G.groups;for(let Z=0,J=k.length;Z<J;Z++){let nt=k[Z],X=P3[nt.materialIndex];if(X&&X.visible){let j=D2(T,X,A2,R);T.onBeforeShadow(i19,T,w,x,G,j,nt),i19.renderBufferDirect(x,null,G,j,T,nt),T.onAfterShadow(i19,T,w,x,G,j,nt)}}}else if(P3.visible){let k=D2(T,P3,A2,R);T.onBeforeShadow(i19,T,w,x,G,k,null),i19.renderBufferDirect(x,null,G,k,T,null),T.onAfterShadow(i19,T,w,x,G,k,null)}}let O=T.children;for(let G=0,P3=O.length;G<P3;G++)y(O[G],w,x,A2,R)}function b(T){T.target.removeEventListener("dispose",b);for(let x in c){let A2=c[x],R=T.target.uuid;R in A2&&(A2[R].dispose(),delete A2[R])}}}function Vm(i19,t){function e(){let I=!1,ot=new le,$=null,lt=new le(0,0,0,0);return{setMask:function(ft){$!==ft&&!I&&(i19.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){I=ft},setClear:function(ft,tt,At,yt,ne){ne===!0&&(ft*=yt,tt*=yt,At*=yt),ot.set(ft,tt,At,yt),lt.equals(ot)===!1&&(i19.clearColor(ft,tt,At,yt),lt.copy(ot))},reset:function(){I=!1,$=null,lt.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,$=null,lt=null,ft=null;return{setReversed:function(tt){if(ot!==tt){let At=t.get("EXT_clip_control");tt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;let yt=ft;ft=null,this.setClear(yt)}},getReversed:function(){return ot},setTest:function(tt){tt?Q(i19.DEPTH_TEST):_t(i19.DEPTH_TEST)},setMask:function(tt){$!==tt&&!I&&(i19.depthMask(tt),$=tt)},setFunc:function(tt){if(ot&&(tt=Pc[tt]),lt!==tt){switch(tt){case xr:i19.depthFunc(i19.NEVER);break;case vr:i19.depthFunc(i19.ALWAYS);break;case yr:i19.depthFunc(i19.LESS);break;case Di:i19.depthFunc(i19.LEQUAL);break;case Mr:i19.depthFunc(i19.EQUAL);break;case Sr:i19.depthFunc(i19.GEQUAL);break;case br:i19.depthFunc(i19.GREATER);break;case Tr:i19.depthFunc(i19.NOTEQUAL);break;default:i19.depthFunc(i19.LEQUAL)}lt=tt}},setLocked:function(tt){I=tt},setClear:function(tt){ft!==tt&&(ft=tt,ot&&(tt=1-tt),i19.clearDepth(tt))},reset:function(){I=!1,$=null,lt=null,ft=null,ot=!1}}}function s(){let I=!1,ot=null,$=null,lt=null,ft=null,tt=null,At=null,yt=null,ne=null;return{setTest:function(Zt){I||(Zt?Q(i19.STENCIL_TEST):_t(i19.STENCIL_TEST))},setMask:function(Zt){ot!==Zt&&!I&&(i19.stencilMask(Zt),ot=Zt)},setFunc:function(Zt,Qe,hn){($!==Zt||lt!==Qe||ft!==hn)&&(i19.stencilFunc(Zt,Qe,hn),$=Zt,lt=Qe,ft=hn)},setOp:function(Zt,Qe,hn){(tt!==Zt||At!==Qe||yt!==hn)&&(i19.stencilOp(Zt,Qe,hn),tt=Zt,At=Qe,yt=hn)},setLocked:function(Zt){I=Zt},setClear:function(Zt){ne!==Zt&&(i19.clearStencil(Zt),ne=Zt)},reset:function(){I=!1,ot=null,$=null,lt=null,ft=null,tt=null,At=null,yt=null,ne=null}}}let r=new e,a2=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],M=null,g=!1,d=null,E=null,D2=null,y=null,b=null,T=null,w=null,x=new Nt(0,0,0),A2=0,R=!1,N2=null,O=null,G=null,P3=null,k=null,Z=i19.getParameter(i19.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,nt=0,X=i19.getParameter(i19.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=nt>=2);let j=null,et={},Et=i19.getParameter(i19.SCISSOR_BOX),Tt=i19.getParameter(i19.VIEWPORT),te=new le().fromArray(Et),Ht=new le().fromArray(Tt);function Yt(I,ot,$,lt){let ft=new Uint8Array(4),tt=i19.createTexture();i19.bindTexture(I,tt),i19.texParameteri(I,i19.TEXTURE_MIN_FILTER,i19.NEAREST),i19.texParameteri(I,i19.TEXTURE_MAG_FILTER,i19.NEAREST);for(let At=0;At<$;At++)I===i19.TEXTURE_3D||I===i19.TEXTURE_2D_ARRAY?i19.texImage3D(ot,0,i19.RGBA,1,1,lt,0,i19.RGBA,i19.UNSIGNED_BYTE,ft):i19.texImage2D(ot+At,0,i19.RGBA,1,1,0,i19.RGBA,i19.UNSIGNED_BYTE,ft);return tt}let q={};q[i19.TEXTURE_2D]=Yt(i19.TEXTURE_2D,i19.TEXTURE_2D,1),q[i19.TEXTURE_CUBE_MAP]=Yt(i19.TEXTURE_CUBE_MAP,i19.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i19.TEXTURE_2D_ARRAY]=Yt(i19.TEXTURE_2D_ARRAY,i19.TEXTURE_2D_ARRAY,1,1),q[i19.TEXTURE_3D]=Yt(i19.TEXTURE_3D,i19.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a2.setClear(1),o.setClear(0),Q(i19.DEPTH_TEST),a2.setFunc(Di),Gt(!1),oe(Po),Q(i19.CULL_FACE),Xt($e);function Q(I){h[I]!==!0&&(i19.enable(I),h[I]=!0)}function _t(I){h[I]!==!1&&(i19.disable(I),h[I]=!1)}function Lt(I,ot){return u[I]!==ot?(i19.bindFramebuffer(I,ot),u[I]=ot,I===i19.DRAW_FRAMEBUFFER&&(u[i19.FRAMEBUFFER]=ot),I===i19.FRAMEBUFFER&&(u[i19.DRAW_FRAMEBUFFER]=ot),!0):!1}function mt(I,ot){let $=_,lt=!1;if(I){$=p.get(ot),$===void 0&&($=[],p.set(ot,$));let ft=I.textures;if($.length!==ft.length||$[0]!==i19.COLOR_ATTACHMENT0){for(let tt=0,At=ft.length;tt<At;tt++)$[tt]=i19.COLOR_ATTACHMENT0+tt;$.length=ft.length,lt=!0}}else $[0]!==i19.BACK&&($[0]=i19.BACK,lt=!0);lt&&i19.drawBuffers($)}function Ot(I){return M!==I?(i19.useProgram(I),M=I,!0):!1}let xe={[li]:i19.FUNC_ADD,[tc]:i19.FUNC_SUBTRACT,[ec]:i19.FUNC_REVERSE_SUBTRACT};xe[nc]=i19.MIN,xe[ic]=i19.MAX;let zt={[Uo]:i19.ZERO,[Fo]:i19.ONE,[sc]:i19.SRC_COLOR,[ea]:i19.SRC_ALPHA,[hc]:i19.SRC_ALPHA_SATURATE,[lc]:i19.DST_COLOR,[ac]:i19.DST_ALPHA,[rc]:i19.ONE_MINUS_SRC_COLOR,[na]:i19.ONE_MINUS_SRC_ALPHA,[cc]:i19.ONE_MINUS_DST_COLOR,[oc]:i19.ONE_MINUS_DST_ALPHA,[uc]:i19.CONSTANT_COLOR,[dc]:i19.ONE_MINUS_CONSTANT_COLOR,[fc]:i19.CONSTANT_ALPHA,[pc]:i19.ONE_MINUS_CONSTANT_ALPHA};function Xt(I,ot,$,lt,ft,tt,At,yt,ne,Zt){if(I===$e){g===!0&&(_t(i19.BLEND),g=!1);return}if(g===!1&&(Q(i19.BLEND),g=!0),I!==No){if(I!==d||Zt!==R){if((E!==li||b!==li)&&(i19.blendEquation(i19.FUNC_ADD),E=li,b=li),Zt)switch(I){case oi:i19.blendFuncSeparate(i19.ONE,i19.ONE_MINUS_SRC_ALPHA,i19.ONE,i19.ONE_MINUS_SRC_ALPHA);break;case ki:i19.blendFunc(i19.ONE,i19.ONE);break;case Lo:i19.blendFuncSeparate(i19.ZERO,i19.ONE_MINUS_SRC_COLOR,i19.ZERO,i19.ONE);break;case Do:i19.blendFuncSeparate(i19.DST_COLOR,i19.ONE_MINUS_SRC_ALPHA,i19.ZERO,i19.ONE);break;default:Rt("WebGLState: Invalid blending: ",I);break}else switch(I){case oi:i19.blendFuncSeparate(i19.SRC_ALPHA,i19.ONE_MINUS_SRC_ALPHA,i19.ONE,i19.ONE_MINUS_SRC_ALPHA);break;case ki:i19.blendFuncSeparate(i19.SRC_ALPHA,i19.ONE,i19.ONE,i19.ONE);break;case Lo:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",I);break}D2=null,y=null,T=null,w=null,x.set(0,0,0),A2=0,d=I,R=Zt}return}ft=ft||ot,tt=tt||$,At=At||lt,(ot!==E||ft!==b)&&(i19.blendEquationSeparate(xe[ot],xe[ft]),E=ot,b=ft),($!==D2||lt!==y||tt!==T||At!==w)&&(i19.blendFuncSeparate(zt[$],zt[lt],zt[tt],zt[At]),D2=$,y=lt,T=tt,w=At),(yt.equals(x)===!1||ne!==A2)&&(i19.blendColor(yt.r,yt.g,yt.b,ne),x.copy(yt),A2=ne),d=I,R=!1}function ee(I,ot){I.side===ln?_t(i19.CULL_FACE):Q(i19.CULL_FACE);let $=I.side===De;ot&&($=!$),Gt($),I.blending===oi&&I.transparent===!1?Xt($e):Xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a2.setFunc(I.depthFunc),a2.setTest(I.depthTest),a2.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;o.setTest(lt),lt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(i19.SAMPLE_ALPHA_TO_COVERAGE):_t(i19.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(I){N2!==I&&(I?i19.frontFace(i19.CW):i19.frontFace(i19.CCW),N2=I)}function oe(I){I!==Kl?(Q(i19.CULL_FACE),I!==O&&(I===Po?i19.cullFace(i19.BACK):I===Ql?i19.cullFace(i19.FRONT):i19.cullFace(i19.FRONT_AND_BACK))):_t(i19.CULL_FACE),O=I}function be(I){I!==G&&(J&&i19.lineWidth(I),G=I)}function Be(I,ot,$){I?(Q(i19.POLYGON_OFFSET_FILL),(P3!==ot||k!==$)&&(P3=ot,k=$,a2.getReversed()&&(ot=-ot),i19.polygonOffset(ot,$))):_t(i19.POLYGON_OFFSET_FILL)}function ce(I){I?Q(i19.SCISSOR_TEST):_t(i19.SCISSOR_TEST)}function pe(I){I===void 0&&(I=i19.TEXTURE0+Z-1),j!==I&&(i19.activeTexture(I),j=I)}function L2(I,ot,$){$===void 0&&(j===null?$=i19.TEXTURE0+Z-1:$=j);let lt=et[$];lt===void 0&&(lt={type:void 0,texture:void 0},et[$]=lt),(lt.type!==I||lt.texture!==ot)&&(j!==$&&(i19.activeTexture($),j=$),i19.bindTexture(I,ot||q[I]),lt.type=I,lt.texture=ot)}function Re(){let I=et[j];I!==void 0&&I.type!==void 0&&(i19.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $t(){try{i19.compressedTexImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function S(){try{i19.compressedTexImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function m(){try{i19.texSubImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function U(){try{i19.texSubImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function V(){try{i19.compressedTexSubImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function W2(){try{i19.compressedTexSubImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function it(){try{i19.texStorage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function st2(){try{i19.texStorage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function Y(){try{i19.texImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function K(){try{i19.texImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function rt(I){return f[I]!==void 0?f[I]:i19.getParameter(I)}function St(I,ot){f[I]!==ot&&(i19.pixelStorei(I,ot),f[I]=ot)}function ct(I){te.equals(I)===!1&&(i19.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function at(I){Ht.equals(I)===!1&&(i19.viewport(I.x,I.y,I.z,I.w),Ht.copy(I))}function bt(I,ot){let $=c.get(ot);$===void 0&&($=new WeakMap,c.set(ot,$));let lt=$.get(I);lt===void 0&&(lt=i19.getUniformBlockIndex(ot,I.name),$.set(I,lt))}function Ct(I,ot){let lt=c.get(ot).get(I);l.get(ot)!==lt&&(i19.uniformBlockBinding(ot,lt,I.__bindingPointIndex),l.set(ot,lt))}function Dt(){i19.disable(i19.BLEND),i19.disable(i19.CULL_FACE),i19.disable(i19.DEPTH_TEST),i19.disable(i19.POLYGON_OFFSET_FILL),i19.disable(i19.SCISSOR_TEST),i19.disable(i19.STENCIL_TEST),i19.disable(i19.SAMPLE_ALPHA_TO_COVERAGE),i19.blendEquation(i19.FUNC_ADD),i19.blendFunc(i19.ONE,i19.ZERO),i19.blendFuncSeparate(i19.ONE,i19.ZERO,i19.ONE,i19.ZERO),i19.blendColor(0,0,0,0),i19.colorMask(!0,!0,!0,!0),i19.clearColor(0,0,0,0),i19.depthMask(!0),i19.depthFunc(i19.LESS),a2.setReversed(!1),i19.clearDepth(1),i19.stencilMask(4294967295),i19.stencilFunc(i19.ALWAYS,0,4294967295),i19.stencilOp(i19.KEEP,i19.KEEP,i19.KEEP),i19.clearStencil(0),i19.cullFace(i19.BACK),i19.frontFace(i19.CCW),i19.polygonOffset(0,0),i19.activeTexture(i19.TEXTURE0),i19.bindFramebuffer(i19.FRAMEBUFFER,null),i19.bindFramebuffer(i19.DRAW_FRAMEBUFFER,null),i19.bindFramebuffer(i19.READ_FRAMEBUFFER,null),i19.useProgram(null),i19.lineWidth(1),i19.scissor(0,0,i19.canvas.width,i19.canvas.height),i19.viewport(0,0,i19.canvas.width,i19.canvas.height),i19.pixelStorei(i19.PACK_ALIGNMENT,4),i19.pixelStorei(i19.UNPACK_ALIGNMENT,4),i19.pixelStorei(i19.UNPACK_FLIP_Y_WEBGL,!1),i19.pixelStorei(i19.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i19.pixelStorei(i19.UNPACK_COLORSPACE_CONVERSION_WEBGL,i19.BROWSER_DEFAULT_WEBGL),i19.pixelStorei(i19.PACK_ROW_LENGTH,0),i19.pixelStorei(i19.PACK_SKIP_PIXELS,0),i19.pixelStorei(i19.PACK_SKIP_ROWS,0),i19.pixelStorei(i19.UNPACK_ROW_LENGTH,0),i19.pixelStorei(i19.UNPACK_IMAGE_HEIGHT,0),i19.pixelStorei(i19.UNPACK_SKIP_PIXELS,0),i19.pixelStorei(i19.UNPACK_SKIP_ROWS,0),i19.pixelStorei(i19.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,et={},u={},p=new WeakMap,_=[],M=null,g=!1,d=null,E=null,D2=null,y=null,b=null,T=null,w=null,x=new Nt(0,0,0),A2=0,R=!1,N2=null,O=null,G=null,P3=null,k=null,te.set(0,0,i19.canvas.width,i19.canvas.height),Ht.set(0,0,i19.canvas.width,i19.canvas.height),r.reset(),a2.reset(),o.reset()}return{buffers:{color:r,depth:a2,stencil:o},enable:Q,disable:_t,bindFramebuffer:Lt,drawBuffers:mt,useProgram:Ot,setBlending:Xt,setMaterial:ee,setFlipSided:Gt,setCullFace:oe,setLineWidth:be,setPolygonOffset:Be,setScissorTest:ce,activeTexture:pe,bindTexture:L2,unbindTexture:Re,compressedTexImage2D:$t,compressedTexImage3D:S,texImage2D:Y,texImage3D:K,pixelStorei:St,getParameter:rt,updateUBOMapping:bt,uniformBlockBinding:Ct,texStorage2D:it,texStorage3D:st2,texSubImage2D:m,texSubImage3D:U,compressedTexSubImage2D:V,compressedTexSubImage3D:W2,scissor:ct,viewport:at,reset:Dt}}function Gm(i19,t,e,n,s,r,a2){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,f=new Set,u,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(S,m){return _?new OffscreenCanvas(S,m):us("canvas")}function g(S,m,U){let V=1,W2=$t(S);if((W2.width>U||W2.height>U)&&(V=U/Math.max(W2.width,W2.height)),V<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let it=Math.floor(V*W2.width),st2=Math.floor(V*W2.height);u===void 0&&(u=M(it,st2));let Y=m?M(it,st2):u;return Y.width=it,Y.height=st2,Y.getContext("2d").drawImage(S,0,0,it,st2),It("WebGLRenderer: Texture has been resized from ("+W2.width+"x"+W2.height+") to ("+it+"x"+st2+")."),Y}else return"data"in S&&It("WebGLRenderer: Image in DataTexture is too big ("+W2.width+"x"+W2.height+")."),S;return S}function d(S){return S.generateMipmaps}function E(S){i19.generateMipmap(S)}function D2(S){return S.isWebGLCubeRenderTarget?i19.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i19.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i19.TEXTURE_2D_ARRAY:i19.TEXTURE_2D}function y(S,m,U,V,W2,it=!1){if(S!==null){if(i19[S]!==void 0)return i19[S];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let st2;V&&(st2=t.get("EXT_texture_norm16"),st2||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=m;if(m===i19.RED&&(U===i19.FLOAT&&(Y=i19.R32F),U===i19.HALF_FLOAT&&(Y=i19.R16F),U===i19.UNSIGNED_BYTE&&(Y=i19.R8),U===i19.UNSIGNED_SHORT&&st2&&(Y=st2.R16_EXT),U===i19.SHORT&&st2&&(Y=st2.R16_SNORM_EXT)),m===i19.RED_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.R8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.R16UI),U===i19.UNSIGNED_INT&&(Y=i19.R32UI),U===i19.BYTE&&(Y=i19.R8I),U===i19.SHORT&&(Y=i19.R16I),U===i19.INT&&(Y=i19.R32I)),m===i19.RG&&(U===i19.FLOAT&&(Y=i19.RG32F),U===i19.HALF_FLOAT&&(Y=i19.RG16F),U===i19.UNSIGNED_BYTE&&(Y=i19.RG8),U===i19.UNSIGNED_SHORT&&st2&&(Y=st2.RG16_EXT),U===i19.SHORT&&st2&&(Y=st2.RG16_SNORM_EXT)),m===i19.RG_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.RG8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.RG16UI),U===i19.UNSIGNED_INT&&(Y=i19.RG32UI),U===i19.BYTE&&(Y=i19.RG8I),U===i19.SHORT&&(Y=i19.RG16I),U===i19.INT&&(Y=i19.RG32I)),m===i19.RGB_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.RGB8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.RGB16UI),U===i19.UNSIGNED_INT&&(Y=i19.RGB32UI),U===i19.BYTE&&(Y=i19.RGB8I),U===i19.SHORT&&(Y=i19.RGB16I),U===i19.INT&&(Y=i19.RGB32I)),m===i19.RGBA_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.RGBA8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.RGBA16UI),U===i19.UNSIGNED_INT&&(Y=i19.RGBA32UI),U===i19.BYTE&&(Y=i19.RGBA8I),U===i19.SHORT&&(Y=i19.RGBA16I),U===i19.INT&&(Y=i19.RGBA32I)),m===i19.RGB&&(U===i19.UNSIGNED_SHORT&&st2&&(Y=st2.RGB16_EXT),U===i19.SHORT&&st2&&(Y=st2.RGB16_SNORM_EXT),U===i19.UNSIGNED_INT_5_9_9_9_REV&&(Y=i19.RGB9_E5),U===i19.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i19.R11F_G11F_B10F)),m===i19.RGBA){let K=it?cs:Bt.getTransfer(W2);U===i19.FLOAT&&(Y=i19.RGBA32F),U===i19.HALF_FLOAT&&(Y=i19.RGBA16F),U===i19.UNSIGNED_BYTE&&(Y=K===qt?i19.SRGB8_ALPHA8:i19.RGBA8),U===i19.UNSIGNED_SHORT&&st2&&(Y=st2.RGBA16_EXT),U===i19.SHORT&&st2&&(Y=st2.RGBA16_SNORM_EXT),U===i19.UNSIGNED_SHORT_4_4_4_4&&(Y=i19.RGBA4),U===i19.UNSIGNED_SHORT_5_5_5_1&&(Y=i19.RGB5_A1)}return(Y===i19.R16F||Y===i19.R32F||Y===i19.RG16F||Y===i19.RG32F||Y===i19.RGBA16F||Y===i19.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(S,m){let U;return S?m===null||m===cn||m===Xi?U=i19.DEPTH24_STENCIL8:m===Xe?U=i19.DEPTH32F_STENCIL8:m===Wi&&(U=i19.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===cn||m===Xi?U=i19.DEPTH_COMPONENT24:m===Xe?U=i19.DEPTH_COMPONENT32F:m===Wi&&(U=i19.DEPTH_COMPONENT16),U}function T(S,m){return d(S)===!0||S.isFramebufferTexture&&S.minFilter!==ve&&S.minFilter!==_e?Math.log2(Math.max(m.width,m.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?m.mipmaps.length:1}function w(S){let m=S.target;m.removeEventListener("dispose",w),A2(m),m.isVideoTexture&&h.delete(m),m.isHTMLTexture&&f.delete(m)}function x(S){let m=S.target;m.removeEventListener("dispose",x),N2(m)}function A2(S){let m=n.get(S);if(m.__webglInit===void 0)return;let U=S.source,V=p.get(U);if(V){let W2=V[m.__cacheKey];W2.usedTimes--,W2.usedTimes===0&&R(S),Object.keys(V).length===0&&p.delete(U)}n.remove(S)}function R(S){let m=n.get(S);i19.deleteTexture(m.__webglTexture);let U=S.source,V=p.get(U);delete V[m.__cacheKey],a2.memory.textures--}function N2(S){let m=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(m.__webglFramebuffer[V]))for(let W2=0;W2<m.__webglFramebuffer[V].length;W2++)i19.deleteFramebuffer(m.__webglFramebuffer[V][W2]);else i19.deleteFramebuffer(m.__webglFramebuffer[V]);m.__webglDepthbuffer&&i19.deleteRenderbuffer(m.__webglDepthbuffer[V])}else{if(Array.isArray(m.__webglFramebuffer))for(let V=0;V<m.__webglFramebuffer.length;V++)i19.deleteFramebuffer(m.__webglFramebuffer[V]);else i19.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i19.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i19.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let V=0;V<m.__webglColorRenderbuffer.length;V++)m.__webglColorRenderbuffer[V]&&i19.deleteRenderbuffer(m.__webglColorRenderbuffer[V]);m.__webglDepthRenderbuffer&&i19.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let U=S.textures;for(let V=0,W2=U.length;V<W2;V++){let it=n.get(U[V]);it.__webglTexture&&(i19.deleteTexture(it.__webglTexture),a2.memory.textures--),n.remove(U[V])}n.remove(S)}let O=0;function G(){O=0}function P3(){return O}function k(S){O=S}function Z(){let S=O;return S>=s.maxTextures&&It("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,S}function J(S){let m=[];return m.push(S.wrapS),m.push(S.wrapT),m.push(S.wrapR||0),m.push(S.magFilter),m.push(S.minFilter),m.push(S.anisotropy),m.push(S.internalFormat),m.push(S.format),m.push(S.type),m.push(S.generateMipmaps),m.push(S.premultiplyAlpha),m.push(S.flipY),m.push(S.unpackAlignment),m.push(S.colorSpace),m.join()}function nt(S,m){let U=n.get(S);if(S.isVideoTexture&&L2(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){let V=S.image;if(V===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(U,S,m);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i19.TEXTURE_2D,U.__webglTexture,i19.TEXTURE0+m)}function X(S,m){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){_t(U,S,m);return}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i19.TEXTURE_2D_ARRAY,U.__webglTexture,i19.TEXTURE0+m)}function j(S,m){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){_t(U,S,m);return}e.bindTexture(i19.TEXTURE_3D,U.__webglTexture,i19.TEXTURE0+m)}function et(S,m){let U=n.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&U.__version!==S.version){Lt(U,S,m);return}e.bindTexture(i19.TEXTURE_CUBE_MAP,U.__webglTexture,i19.TEXTURE0+m)}let Et={[as]:i19.REPEAT,[sn]:i19.CLAMP_TO_EDGE,[Ar]:i19.MIRRORED_REPEAT},Tt={[ve]:i19.NEAREST,[_c]:i19.NEAREST_MIPMAP_NEAREST,[Ls]:i19.NEAREST_MIPMAP_LINEAR,[_e]:i19.LINEAR,[ra]:i19.LINEAR_MIPMAP_NEAREST,[Rn]:i19.LINEAR_MIPMAP_LINEAR},te={[Mc]:i19.NEVER,[Ec]:i19.ALWAYS,[Sc]:i19.LESS,[Ha]:i19.LEQUAL,[bc]:i19.EQUAL,[Wa]:i19.GEQUAL,[Tc]:i19.GREATER,[Ac]:i19.NOTEQUAL};function Ht(S,m){if(m.type===Xe&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===_e||m.magFilter===ra||m.magFilter===Ls||m.magFilter===Rn||m.minFilter===_e||m.minFilter===ra||m.minFilter===Ls||m.minFilter===Rn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i19.texParameteri(S,i19.TEXTURE_WRAP_S,Et[m.wrapS]),i19.texParameteri(S,i19.TEXTURE_WRAP_T,Et[m.wrapT]),(S===i19.TEXTURE_3D||S===i19.TEXTURE_2D_ARRAY)&&i19.texParameteri(S,i19.TEXTURE_WRAP_R,Et[m.wrapR]),i19.texParameteri(S,i19.TEXTURE_MAG_FILTER,Tt[m.magFilter]),i19.texParameteri(S,i19.TEXTURE_MIN_FILTER,Tt[m.minFilter]),m.compareFunction&&(i19.texParameteri(S,i19.TEXTURE_COMPARE_MODE,i19.COMPARE_REF_TO_TEXTURE),i19.texParameteri(S,i19.TEXTURE_COMPARE_FUNC,te[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===ve||m.minFilter!==Ls&&m.minFilter!==Rn||m.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i19.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Yt(S,m){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,m.addEventListener("dispose",w));let V=m.source,W2=p.get(V);W2===void 0&&(W2={},p.set(V,W2));let it=J(m);if(it!==S.__cacheKey){W2[it]===void 0&&(W2[it]={texture:i19.createTexture(),usedTimes:0},a2.memory.textures++,U=!0),W2[it].usedTimes++;let st2=W2[S.__cacheKey];st2!==void 0&&(W2[S.__cacheKey].usedTimes--,st2.usedTimes===0&&R(m)),S.__cacheKey=it,S.__webglTexture=W2[it].texture}return U}function q(S,m,U){return Math.floor(Math.floor(S/U)/m)}function Q(S,m,U,V){let it=S.updateRanges;if(it.length===0)e.texSubImage2D(i19.TEXTURE_2D,0,0,0,m.width,m.height,U,V,m.data);else{it.sort((St,ct)=>St.start-ct.start);let st2=0;for(let St=1;St<it.length;St++){let ct=it[st2],at=it[St],bt=ct.start+ct.count,Ct=q(at.start,m.width,4),Dt=q(ct.start,m.width,4);at.start<=bt+1&&Ct===Dt&&q(at.start+at.count-1,m.width,4)===Ct?ct.count=Math.max(ct.count,at.start+at.count-ct.start):(++st2,it[st2]=at)}it.length=st2+1;let Y=e.getParameter(i19.UNPACK_ROW_LENGTH),K=e.getParameter(i19.UNPACK_SKIP_PIXELS),rt=e.getParameter(i19.UNPACK_SKIP_ROWS);e.pixelStorei(i19.UNPACK_ROW_LENGTH,m.width);for(let St=0,ct=it.length;St<ct;St++){let at=it[St],bt=Math.floor(at.start/4),Ct=Math.ceil(at.count/4),Dt=bt%m.width,I=Math.floor(bt/m.width),ot=Ct;e.pixelStorei(i19.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i19.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i19.TEXTURE_2D,0,Dt,I,ot,1,U,V,m.data)}S.clearUpdateRanges(),e.pixelStorei(i19.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i19.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i19.UNPACK_SKIP_ROWS,rt)}}function _t(S,m,U){let V=i19.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(V=i19.TEXTURE_2D_ARRAY),m.isData3DTexture&&(V=i19.TEXTURE_3D);let W2=Yt(S,m),it=m.source;e.bindTexture(V,S.__webglTexture,i19.TEXTURE0+U);let st2=n.get(it);if(it.version!==st2.__version||W2===!0){if(e.activeTexture(i19.TEXTURE0+U),!(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)){let $=Bt.getPrimaries(Bt.workingColorSpace),lt=m.colorSpace===gn?null:Bt.getPrimaries(m.colorSpace),ft=m.colorSpace===gn||$===lt?i19.NONE:i19.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i19.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i19.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i19.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}e.pixelStorei(i19.UNPACK_ALIGNMENT,m.unpackAlignment);let K=g(m.image,!1,s.maxTextureSize);K=Re(m,K);let rt=r.convert(m.format,m.colorSpace),St=r.convert(m.type),ct=y(m.internalFormat,rt,St,m.normalized,m.colorSpace,m.isVideoTexture);Ht(V,m);let at,bt=m.mipmaps,Ct=m.isVideoTexture!==!0,Dt=st2.__version===void 0||W2===!0,I=it.dataReady,ot=T(m,K);if(m.isDepthTexture)ct=b(m.format===Zn,m.type),Dt&&(Ct?e.texStorage2D(i19.TEXTURE_2D,1,ct,K.width,K.height):e.texImage2D(i19.TEXTURE_2D,0,ct,K.width,K.height,0,rt,St,null));else if(m.isDataTexture)if(bt.length>0){Ct&&Dt&&e.texStorage2D(i19.TEXTURE_2D,ot,ct,bt[0].width,bt[0].height);for(let $=0,lt=bt.length;$<lt;$++)at=bt[$],Ct?I&&e.texSubImage2D(i19.TEXTURE_2D,$,0,0,at.width,at.height,rt,St,at.data):e.texImage2D(i19.TEXTURE_2D,$,ct,at.width,at.height,0,rt,St,at.data);m.generateMipmaps=!1}else Ct?(Dt&&e.texStorage2D(i19.TEXTURE_2D,ot,ct,K.width,K.height),I&&Q(m,K,rt,St)):e.texImage2D(i19.TEXTURE_2D,0,ct,K.width,K.height,0,rt,St,K.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Ct&&Dt&&e.texStorage3D(i19.TEXTURE_2D_ARRAY,ot,ct,bt[0].width,bt[0].height,K.depth);for(let $=0,lt=bt.length;$<lt;$++)if(at=bt[$],m.format!==qe)if(rt!==null)if(Ct){if(I)if(m.layerUpdates.size>0){let ft=Ko(at.width,at.height,m.format,m.type);for(let tt of m.layerUpdates){let At=at.data.subarray(tt*ft/at.data.BYTES_PER_ELEMENT,(tt+1)*ft/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i19.TEXTURE_2D_ARRAY,$,0,0,tt,at.width,at.height,1,rt,At)}}else e.compressedTexSubImage3D(i19.TEXTURE_2D_ARRAY,$,0,0,0,at.width,at.height,K.depth,rt,at.data)}else e.compressedTexImage3D(i19.TEXTURE_2D_ARRAY,$,ct,at.width,at.height,K.depth,0,at.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?I&&e.texSubImage3D(i19.TEXTURE_2D_ARRAY,$,0,0,0,at.width,at.height,K.depth,rt,St,at.data):e.texImage3D(i19.TEXTURE_2D_ARRAY,$,ct,at.width,at.height,K.depth,0,rt,St,at.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{Ct&&Dt&&e.texStorage2D(i19.TEXTURE_2D,ot,ct,bt[0].width,bt[0].height);for(let $=0,lt=bt.length;$<lt;$++)at=bt[$],m.format!==qe?rt!==null?Ct?I&&e.compressedTexSubImage2D(i19.TEXTURE_2D,$,0,0,at.width,at.height,rt,at.data):e.compressedTexImage2D(i19.TEXTURE_2D,$,ct,at.width,at.height,0,at.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?I&&e.texSubImage2D(i19.TEXTURE_2D,$,0,0,at.width,at.height,rt,St,at.data):e.texImage2D(i19.TEXTURE_2D,$,ct,at.width,at.height,0,rt,St,at.data)}else if(m.isDataArrayTexture)if(Ct){if(Dt&&e.texStorage3D(i19.TEXTURE_2D_ARRAY,ot,ct,K.width,K.height,K.depth),I)if(m.layerUpdates.size>0){let $=Ko(K.width,K.height,m.format,m.type);for(let lt of m.layerUpdates){let ft=K.data.subarray(lt*$/K.data.BYTES_PER_ELEMENT,(lt+1)*$/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i19.TEXTURE_2D_ARRAY,0,0,0,lt,K.width,K.height,1,rt,St,ft)}m.clearLayerUpdates()}else e.texSubImage3D(i19.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)}else e.texImage3D(i19.TEXTURE_2D_ARRAY,0,ct,K.width,K.height,K.depth,0,rt,St,K.data);else if(m.isData3DTexture)Ct?(Dt&&e.texStorage3D(i19.TEXTURE_3D,ot,ct,K.width,K.height,K.depth),I&&e.texSubImage3D(i19.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)):e.texImage3D(i19.TEXTURE_3D,0,ct,K.width,K.height,K.depth,0,rt,St,K.data);else if(m.isFramebufferTexture){if(Dt)if(Ct)e.texStorage2D(i19.TEXTURE_2D,ot,ct,K.width,K.height);else{let $=K.width,lt=K.height;for(let ft=0;ft<ot;ft++)e.texImage2D(i19.TEXTURE_2D,ft,ct,$,lt,0,rt,St,null),$>>=1,lt>>=1}}else if(m.isHTMLTexture){if("texElementImage2D"in i19){let $=i19.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),K.parentNode!==$){$.appendChild(K),f.add(m),$.onpaint=lt=>{let ft=lt.changedElements;for(let tt of f)ft.includes(tt.image)&&(tt.needsUpdate=!0)},$.requestPaint();return}if(i19.texElementImage2D.length===3)i19.texElementImage2D(i19.TEXTURE_2D,i19.RGBA8,K);else{let ft=i19.RGBA,tt=i19.RGBA,At=i19.UNSIGNED_BYTE;i19.texElementImage2D(i19.TEXTURE_2D,0,ft,tt,At,K)}i19.texParameteri(i19.TEXTURE_2D,i19.TEXTURE_MIN_FILTER,i19.LINEAR),i19.texParameteri(i19.TEXTURE_2D,i19.TEXTURE_WRAP_S,i19.CLAMP_TO_EDGE),i19.texParameteri(i19.TEXTURE_2D,i19.TEXTURE_WRAP_T,i19.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Ct&&Dt){let $=$t(bt[0]);e.texStorage2D(i19.TEXTURE_2D,ot,ct,$.width,$.height)}for(let $=0,lt=bt.length;$<lt;$++)at=bt[$],Ct?I&&e.texSubImage2D(i19.TEXTURE_2D,$,0,0,rt,St,at):e.texImage2D(i19.TEXTURE_2D,$,ct,rt,St,at);m.generateMipmaps=!1}else if(Ct){if(Dt){let $=$t(K);e.texStorage2D(i19.TEXTURE_2D,ot,ct,$.width,$.height)}I&&e.texSubImage2D(i19.TEXTURE_2D,0,0,0,rt,St,K)}else e.texImage2D(i19.TEXTURE_2D,0,ct,rt,St,K);d(m)&&E(V),st2.__version=it.version,m.onUpdate&&m.onUpdate(m)}S.__version=m.version}function Lt(S,m,U){if(m.image.length!==6)return;let V=Yt(S,m),W2=m.source;e.bindTexture(i19.TEXTURE_CUBE_MAP,S.__webglTexture,i19.TEXTURE0+U);let it=n.get(W2);if(W2.version!==it.__version||V===!0){e.activeTexture(i19.TEXTURE0+U);let st2=Bt.getPrimaries(Bt.workingColorSpace),Y=m.colorSpace===gn?null:Bt.getPrimaries(m.colorSpace),K=m.colorSpace===gn||st2===Y?i19.NONE:i19.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i19.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i19.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i19.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(i19.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=m.isCompressedTexture||m.image[0].isCompressedTexture,St=m.image[0]&&m.image[0].isDataTexture,ct=[];for(let tt=0;tt<6;tt++)!rt&&!St?ct[tt]=g(m.image[tt],!0,s.maxCubemapSize):ct[tt]=St?m.image[tt].image:m.image[tt],ct[tt]=Re(m,ct[tt]);let at=ct[0],bt=r.convert(m.format,m.colorSpace),Ct=r.convert(m.type),Dt=y(m.internalFormat,bt,Ct,m.normalized,m.colorSpace),I=m.isVideoTexture!==!0,ot=it.__version===void 0||V===!0,$=W2.dataReady,lt=T(m,at);Ht(i19.TEXTURE_CUBE_MAP,m);let ft;if(rt){I&&ot&&e.texStorage2D(i19.TEXTURE_CUBE_MAP,lt,Dt,at.width,at.height);for(let tt=0;tt<6;tt++){ft=ct[tt].mipmaps;for(let At=0;At<ft.length;At++){let yt=ft[At];m.format!==qe?bt!==null?I?$&&e.compressedTexSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,Dt,yt.width,yt.height,0,yt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?$&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,yt.width,yt.height,bt,Ct,yt.data):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,Dt,yt.width,yt.height,0,bt,Ct,yt.data)}}}else{if(ft=m.mipmaps,I&&ot){ft.length>0&&lt++;let tt=$t(ct[0]);e.texStorage2D(i19.TEXTURE_CUBE_MAP,lt,Dt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(St){I?$&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ct[tt].width,ct[tt].height,bt,Ct,ct[tt].data):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Dt,ct[tt].width,ct[tt].height,0,bt,Ct,ct[tt].data);for(let At=0;At<ft.length;At++){let ne=ft[At].image[tt].image;I?$&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,ne.width,ne.height,bt,Ct,ne.data):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,Dt,ne.width,ne.height,0,bt,Ct,ne.data)}}else{I?$&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,bt,Ct,ct[tt]):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Dt,bt,Ct,ct[tt]);for(let At=0;At<ft.length;At++){let yt=ft[At];I?$&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,bt,Ct,yt.image[tt]):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,Dt,bt,Ct,yt.image[tt])}}}d(m)&&E(i19.TEXTURE_CUBE_MAP),it.__version=W2.version,m.onUpdate&&m.onUpdate(m)}S.__version=m.version}function mt(S,m,U,V,W2,it){let st2=r.convert(U.format,U.colorSpace),Y=r.convert(U.type),K=y(U.internalFormat,st2,Y,U.normalized,U.colorSpace),rt=n.get(m),St=n.get(U);if(St.__renderTarget=m,!rt.__hasExternalTextures){let ct=Math.max(1,m.width>>it),at=Math.max(1,m.height>>it);W2===i19.TEXTURE_3D||W2===i19.TEXTURE_2D_ARRAY?e.texImage3D(W2,it,K,ct,at,m.depth,0,st2,Y,null):e.texImage2D(W2,it,K,ct,at,0,st2,Y,null)}e.bindFramebuffer(i19.FRAMEBUFFER,S),pe(m)?o.framebufferTexture2DMultisampleEXT(i19.FRAMEBUFFER,V,W2,St.__webglTexture,0,ce(m)):(W2===i19.TEXTURE_2D||W2>=i19.TEXTURE_CUBE_MAP_POSITIVE_X&&W2<=i19.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i19.framebufferTexture2D(i19.FRAMEBUFFER,V,W2,St.__webglTexture,it),e.bindFramebuffer(i19.FRAMEBUFFER,null)}function Ot(S,m,U){if(i19.bindRenderbuffer(i19.RENDERBUFFER,S),m.depthBuffer){let V=m.depthTexture,W2=V&&V.isDepthTexture?V.type:null,it=b(m.stencilBuffer,W2),st2=m.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT;pe(m)?o.renderbufferStorageMultisampleEXT(i19.RENDERBUFFER,ce(m),it,m.width,m.height):U?i19.renderbufferStorageMultisample(i19.RENDERBUFFER,ce(m),it,m.width,m.height):i19.renderbufferStorage(i19.RENDERBUFFER,it,m.width,m.height),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,st2,i19.RENDERBUFFER,S)}else{let V=m.textures;for(let W2=0;W2<V.length;W2++){let it=V[W2],st2=r.convert(it.format,it.colorSpace),Y=r.convert(it.type),K=y(it.internalFormat,st2,Y,it.normalized,it.colorSpace);pe(m)?o.renderbufferStorageMultisampleEXT(i19.RENDERBUFFER,ce(m),K,m.width,m.height):U?i19.renderbufferStorageMultisample(i19.RENDERBUFFER,ce(m),K,m.width,m.height):i19.renderbufferStorage(i19.RENDERBUFFER,K,m.width,m.height)}}i19.bindRenderbuffer(i19.RENDERBUFFER,null)}function xe(S,m,U){let V=m.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i19.FRAMEBUFFER,S),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W2=n.get(m.depthTexture);if(W2.__renderTarget=m,(!W2.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),V){if(W2.__webglInit===void 0&&(W2.__webglInit=!0,m.depthTexture.addEventListener("dispose",w)),W2.__webglTexture===void 0){W2.__webglTexture=i19.createTexture(),e.bindTexture(i19.TEXTURE_CUBE_MAP,W2.__webglTexture),Ht(i19.TEXTURE_CUBE_MAP,m.depthTexture);let rt=r.convert(m.depthTexture.format),St=r.convert(m.depthTexture.type),ct;m.depthTexture.format===pn?ct=i19.DEPTH_COMPONENT24:m.depthTexture.format===Zn&&(ct=i19.DEPTH24_STENCIL8);for(let at=0;at<6;at++)i19.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ct,m.width,m.height,0,rt,St,null)}}else nt(m.depthTexture,0);let it=W2.__webglTexture,st2=ce(m),Y=V?i19.TEXTURE_CUBE_MAP_POSITIVE_X+U:i19.TEXTURE_2D,K=m.depthTexture.format===Zn?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT;if(m.depthTexture.format===pn)pe(m)?o.framebufferTexture2DMultisampleEXT(i19.FRAMEBUFFER,K,Y,it,0,st2):i19.framebufferTexture2D(i19.FRAMEBUFFER,K,Y,it,0);else if(m.depthTexture.format===Zn)pe(m)?o.framebufferTexture2DMultisampleEXT(i19.FRAMEBUFFER,K,Y,it,0,st2):i19.framebufferTexture2D(i19.FRAMEBUFFER,K,Y,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(S){let m=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==S.depthTexture){let V=S.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),V){let W2=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,V.removeEventListener("dispose",W2)};V.addEventListener("dispose",W2),m.__depthDisposeCallback=W2}m.__boundDepthTexture=V}if(S.depthTexture&&!m.__autoAllocateDepthBuffer)if(U)for(let V=0;V<6;V++)xe(m.__webglFramebuffer[V],S,V);else{let V=S.texture.mipmaps;V&&V.length>0?xe(m.__webglFramebuffer[0],S,0):xe(m.__webglFramebuffer,S,0)}else if(U){m.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i19.FRAMEBUFFER,m.__webglFramebuffer[V]),m.__webglDepthbuffer[V]===void 0)m.__webglDepthbuffer[V]=i19.createRenderbuffer(),Ot(m.__webglDepthbuffer[V],S,!1);else{let W2=S.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT,it=m.__webglDepthbuffer[V];i19.bindRenderbuffer(i19.RENDERBUFFER,it),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,W2,i19.RENDERBUFFER,it)}}else{let V=S.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i19.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i19.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i19.createRenderbuffer(),Ot(m.__webglDepthbuffer,S,!1);else{let W2=S.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT,it=m.__webglDepthbuffer;i19.bindRenderbuffer(i19.RENDERBUFFER,it),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,W2,i19.RENDERBUFFER,it)}}e.bindFramebuffer(i19.FRAMEBUFFER,null)}function Xt(S,m,U){let V=n.get(S);m!==void 0&&mt(V.__webglFramebuffer,S,S.texture,i19.COLOR_ATTACHMENT0,i19.TEXTURE_2D,0),U!==void 0&&zt(S)}function ee(S){let m=S.texture,U=n.get(S),V=n.get(m);S.addEventListener("dispose",x);let W2=S.textures,it=S.isWebGLCubeRenderTarget===!0,st2=W2.length>1;if(st2||(V.__webglTexture===void 0&&(V.__webglTexture=i19.createTexture()),V.__version=m.version,a2.memory.textures++),it){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let K=0;K<m.mipmaps.length;K++)U.__webglFramebuffer[Y][K]=i19.createFramebuffer()}else U.__webglFramebuffer[Y]=i19.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<m.mipmaps.length;Y++)U.__webglFramebuffer[Y]=i19.createFramebuffer()}else U.__webglFramebuffer=i19.createFramebuffer();if(st2)for(let Y=0,K=W2.length;Y<K;Y++){let rt=n.get(W2[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=i19.createTexture(),a2.memory.textures++)}if(S.samples>0&&pe(S)===!1){U.__webglMultisampledFramebuffer=i19.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i19.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<W2.length;Y++){let K=W2[Y];U.__webglColorRenderbuffer[Y]=i19.createRenderbuffer(),i19.bindRenderbuffer(i19.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let rt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),ct=y(K.internalFormat,rt,St,K.normalized,K.colorSpace,S.isXRRenderTarget===!0),at=ce(S);i19.renderbufferStorageMultisample(i19.RENDERBUFFER,at,ct,S.width,S.height),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,i19.COLOR_ATTACHMENT0+Y,i19.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}i19.bindRenderbuffer(i19.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i19.createRenderbuffer(),Ot(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i19.FRAMEBUFFER,null)}}if(it){e.bindTexture(i19.TEXTURE_CUBE_MAP,V.__webglTexture),Ht(i19.TEXTURE_CUBE_MAP,m);for(let Y=0;Y<6;Y++)if(m.mipmaps&&m.mipmaps.length>0)for(let K=0;K<m.mipmaps.length;K++)mt(U.__webglFramebuffer[Y][K],S,m,i19.COLOR_ATTACHMENT0,i19.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else mt(U.__webglFramebuffer[Y],S,m,i19.COLOR_ATTACHMENT0,i19.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);d(m)&&E(i19.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st2){for(let Y=0,K=W2.length;Y<K;Y++){let rt=W2[Y],St=n.get(rt),ct=i19.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ct=S.isWebGL3DRenderTarget?i19.TEXTURE_3D:i19.TEXTURE_2D_ARRAY),e.bindTexture(ct,St.__webglTexture),Ht(ct,rt),mt(U.__webglFramebuffer,S,rt,i19.COLOR_ATTACHMENT0+Y,ct,0),d(rt)&&E(ct)}e.unbindTexture()}else{let Y=i19.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Y=S.isWebGL3DRenderTarget?i19.TEXTURE_3D:i19.TEXTURE_2D_ARRAY),e.bindTexture(Y,V.__webglTexture),Ht(Y,m),m.mipmaps&&m.mipmaps.length>0)for(let K=0;K<m.mipmaps.length;K++)mt(U.__webglFramebuffer[K],S,m,i19.COLOR_ATTACHMENT0,Y,K);else mt(U.__webglFramebuffer,S,m,i19.COLOR_ATTACHMENT0,Y,0);d(m)&&E(Y),e.unbindTexture()}S.depthBuffer&&zt(S)}function Gt(S){let m=S.textures;for(let U=0,V=m.length;U<V;U++){let W2=m[U];if(d(W2)){let it=D2(S),st2=n.get(W2).__webglTexture;e.bindTexture(it,st2),E(it),e.unbindTexture()}}}let oe=[],be=[];function Be(S){if(S.samples>0){if(pe(S)===!1){let m=S.textures,U=S.width,V=S.height,W2=i19.COLOR_BUFFER_BIT,it=S.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT,st2=n.get(S),Y=m.length>1;if(Y)for(let rt=0;rt<m.length;rt++)e.bindFramebuffer(i19.FRAMEBUFFER,st2.__webglMultisampledFramebuffer),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.RENDERBUFFER,null),e.bindFramebuffer(i19.FRAMEBUFFER,st2.__webglFramebuffer),i19.framebufferTexture2D(i19.DRAW_FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.TEXTURE_2D,null,0);e.bindFramebuffer(i19.READ_FRAMEBUFFER,st2.__webglMultisampledFramebuffer);let K=S.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,st2.__webglFramebuffer[0]):e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,st2.__webglFramebuffer);for(let rt=0;rt<m.length;rt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(W2|=i19.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(W2|=i19.STENCIL_BUFFER_BIT)),Y){i19.framebufferRenderbuffer(i19.READ_FRAMEBUFFER,i19.COLOR_ATTACHMENT0,i19.RENDERBUFFER,st2.__webglColorRenderbuffer[rt]);let St=n.get(m[rt]).__webglTexture;i19.framebufferTexture2D(i19.DRAW_FRAMEBUFFER,i19.COLOR_ATTACHMENT0,i19.TEXTURE_2D,St,0)}i19.blitFramebuffer(0,0,U,V,0,0,U,V,W2,i19.NEAREST),l===!0&&(oe.length=0,be.length=0,oe.push(i19.COLOR_ATTACHMENT0+rt),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&(oe.push(it),be.push(it),i19.invalidateFramebuffer(i19.DRAW_FRAMEBUFFER,be)),i19.invalidateFramebuffer(i19.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i19.READ_FRAMEBUFFER,null),e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<m.length;rt++){e.bindFramebuffer(i19.FRAMEBUFFER,st2.__webglMultisampledFramebuffer),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.RENDERBUFFER,st2.__webglColorRenderbuffer[rt]);let St=n.get(m[rt]).__webglTexture;e.bindFramebuffer(i19.FRAMEBUFFER,st2.__webglFramebuffer),i19.framebufferTexture2D(i19.DRAW_FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.TEXTURE_2D,St,0)}e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,st2.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let m=S.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT;i19.invalidateFramebuffer(i19.DRAW_FRAMEBUFFER,[m])}}}function ce(S){return Math.min(s.maxSamples,S.samples)}function pe(S){let m=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function L2(S){let m=a2.render.frame;h.get(S)!==m&&(h.set(S,m),S.update())}function Re(S,m){let U=S.colorSpace,V=S.format,W2=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==ls&&U!==gn&&(Bt.getTransfer(U)===qt?(V!==qe||W2!==We)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",U)),m}function $t(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=G,this.getTextureUnits=P3,this.setTextureUnits=k,this.setTexture2D=nt,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=et,this.rebindTextures=Xt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=pe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function km(i19,t){function e(n,s=gn){let r,a2=Bt.getTransfer(s);if(n===We)return i19.UNSIGNED_BYTE;if(n===oa)return i19.UNSIGNED_SHORT_4_4_4_4;if(n===la)return i19.UNSIGNED_SHORT_5_5_5_1;if(n===Go)return i19.UNSIGNED_INT_5_9_9_9_REV;if(n===ko)return i19.UNSIGNED_INT_10F_11F_11F_REV;if(n===zo)return i19.BYTE;if(n===Vo)return i19.SHORT;if(n===Wi)return i19.UNSIGNED_SHORT;if(n===aa)return i19.INT;if(n===cn)return i19.UNSIGNED_INT;if(n===Xe)return i19.FLOAT;if(n===Ae)return i19.HALF_FLOAT;if(n===Ho)return i19.ALPHA;if(n===Wo)return i19.RGB;if(n===qe)return i19.RGBA;if(n===pn)return i19.DEPTH_COMPONENT;if(n===Zn)return i19.DEPTH_STENCIL;if(n===ca)return i19.RED;if(n===ha)return i19.RED_INTEGER;if(n===Jn)return i19.RG;if(n===ua)return i19.RG_INTEGER;if(n===da)return i19.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a2===qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===xa||n===va||n===ya||n===Ma||n===Os||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===xa)return a2===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ya)return r.COMPRESSED_R11_EAC;if(n===Ma)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ba||n===Ta||n===Aa||n===Ea||n===wa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return a2===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ga||n===Bs||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i19.UNSIGNED_INT_24_8:i19[n]!==void 0?i19[n]:null}return{convert:e}}var Hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wm=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:Hm,fragmentShader:Wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a2=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,M=typeof XRWebGLBinding<"u",g=new ul,d={},E=e.getContextAttributes(),D2=null,y=null,b=[],T=[],w=new wt,x=null,A2=null,R=new Oe;R.viewport=new le;let N2=new Oe;N2.viewport=new le;let O=[R,N2],G=new ta,P3=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=b[q];return Q===void 0&&(Q=new Fi,b[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=b[q];return Q===void 0&&(Q=new Fi,b[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=b[q];return Q===void 0&&(Q=new Fi,b[q]=Q),Q.getHandSpace()};function Z(q){let Q=T.indexOf(q.inputSource);if(Q===-1)return;let _t=b[Q];_t!==void 0&&(_t.update(q.inputSource,q.frame,c||a2),_t.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",nt);for(let q=0;q<b.length;q++){let Q=T[q];Q!==null&&(T[q]=null,b[q].disconnect(Q))}P3=null,k=null,g.reset();for(let q in d)delete d[q];if(t.setRenderTarget(D2),p=null,u=null,f=null,s=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),A2!==null){let q=A2.camera;q.fov=A2.fov,q.zoom=A2.zoom,q.updateProjectionMatrix(),A2=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a2},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(D2=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",nt),E.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Lt=null,mt=null;E.depth&&(mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=E.stencil?Zn:pn,Lt=E.stencil?Xi:cn);let Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new fe(u.textureWidth,u.textureHeight,{format:qe,type:We,depthTexture:new Hn(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fe(p.framebufferWidth,p.framebufferHeight,{format:qe,type:We,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a2=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(q){for(let Q=0;Q<q.removed.length;Q++){let _t=q.removed[Q],Lt=T.indexOf(_t);Lt>=0&&(T[Lt]=null,b[Lt].disconnect(_t))}for(let Q=0;Q<q.added.length;Q++){let _t=q.added[Q],Lt=T.indexOf(_t);if(Lt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=T.length){T.push(_t),Lt=Ot;break}else if(T[Ot]===null){T[Ot]=_t,Lt=Ot;break}if(Lt===-1)break}let mt=b[Lt];mt&&mt.connect(_t)}}let X=new F2,j=new F2;function et(q,Q,_t){X.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);let Lt=X.distanceTo(j),mt=Q.projectionMatrix.elements,Ot=_t.projectionMatrix.elements,xe=mt[14]/(mt[10]-1),zt=mt[14]/(mt[10]+1),Xt=(mt[9]+1)/mt[5],ee=(mt[9]-1)/mt[5],Gt=(mt[8]-1)/mt[0],oe=(Ot[8]+1)/Ot[0],be=xe*Gt,Be=xe*oe,ce=Lt/(-Gt+oe),pe=ce*-Gt;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pe),q.translateZ(ce),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),mt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let L2=xe+ce,Re=zt+ce,$t=be-pe,S=Be+(Lt-pe),m=Xt*zt/Re*L2,U=ee*zt/Re*L2;q.projectionMatrix.makePerspective($t,S,m,U,L2,Re),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Et(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,_t=q.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),G.near=N2.near=R.near=Q,G.far=N2.far=R.far=_t,(P3!==G.near||k!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),P3=G.near,k=G.far),G.layers.mask=q.layers.mask|6,R.layers.mask=G.layers.mask&-5,N2.layers.mask=G.layers.mask&-3;let Lt=q.parent,mt=G.cameras;Et(G,Lt);for(let Ot=0;Ot<mt.length;Ot++)Et(mt[Ot],Lt);mt.length===2?et(G,R,N2):G.projectionMatrix.copy(R.projectionMatrix),A2===null&&q.isPerspectiveCamera&&(A2={camera:q,fov:q.fov,zoom:q.zoom}),Tt(q,G,Lt)};function Tt(q,Q,_t){_t===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(_t.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(q){return d[q]};let te=null;function Ht(q,Q){if(h=Q.getViewerPose(c||a2),_=Q,h!==null){let _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Lt=!1;_t.length!==G.cameras.length&&(G.cameras.length=0,Lt=!0);for(let zt=0;zt<_t.length;zt++){let Xt=_t[zt],ee=null;if(p!==null)ee=p.getViewport(Xt);else{let oe=f.getViewSubImage(u,Xt);ee=oe.viewport,zt===0&&(t.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(y))}let Gt=O[zt];Gt===void 0&&(Gt=new Oe,Gt.layers.enable(zt),Gt.viewport=new le,O[zt]=Gt),Gt.matrix.fromArray(Xt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Xt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ee.x,ee.y,ee.width,ee.height),zt===0&&(G.matrix.copy(Gt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Lt===!0&&G.cameras.push(Gt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let zt=f.getDepthInformation(_t[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<_t.length;zt++){let Xt=_t[zt].camera;if(Xt){let ee=d[Xt];ee||(ee=new ys,d[Xt]=ee);let Gt=f.getCameraImage(Xt);ee.sourceTexture=Gt}}}}for(let _t=0;_t<b.length;_t++){let Lt=T[_t],mt=b[_t];Lt!==null&&mt!==void 0&&mt.update(Lt,Q,c||a2)}te&&te(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),_=null}let Yt=new ih;Yt.setAnimationLoop(Ht),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}},Xm=new se,ch=new Pt;ch.set(-1,0,0,0,1,0,0,0,1);function qm(i19,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Zo(i19)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,D2,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),_(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a2(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,E,D2):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===De&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===De&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=t.get(d),D2=E.envMap,y=E.envMapRotation;D2&&(g.envMap.value=D2,g.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(y)).transpose(),D2.isCubeTexture&&D2.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ch),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a2(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,E,D2){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=D2*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===De&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let E=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ym(i19,t,e,n){let s={},r={},a2=[],o=i19.getParameter(i19.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let T=b.program;n.uniformBlockBinding(y,T)}function c(y,b){let T=s[y.id];T===void 0&&(g(y),T=h(y),s[y.id]=T,y.addEventListener("dispose",E));let w=b.program;n.updateUBOMapping(y,w);let x=t.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function h(y){let b=f();y.__bindingPointIndex=b;let T=i19.createBuffer(),w=y.__size,x=y.usage;return i19.bindBuffer(i19.UNIFORM_BUFFER,T),i19.bufferData(i19.UNIFORM_BUFFER,w,x),i19.bindBuffer(i19.UNIFORM_BUFFER,null),i19.bindBufferBase(i19.UNIFORM_BUFFER,b,T),T}function f(){for(let y=0;y<o;y++)if(a2.indexOf(y)===-1)return a2.push(y),y;return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=s[y.id],T=y.uniforms,w=y.__cache;i19.bindBuffer(i19.UNIFORM_BUFFER,b);for(let x=0,A2=T.length;x<A2;x++){let R=T[x];if(Array.isArray(R))for(let N2=0,O=R.length;N2<O;N2++)p(R[N2],x,N2,w);else p(R,x,0,w)}i19.bindBuffer(i19.UNIFORM_BUFFER,null)}function p(y,b,T,w){if(M(y,b,T,w)===!0){let x=y.__offset,A2=y.value;if(Array.isArray(A2)){let R=0;for(let N2=0;N2<A2.length;N2++){let O=A2[N2],G=d(O);_(O,y.__data,R),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(R+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A2,y.__data,0);i19.bufferSubData(i19.UNIFORM_BUFFER,x,y.__data)}}function _(y,b,T){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,T)}function M(y,b,T,w){let x=y.value,A2=b+"_"+T;if(w[A2]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A2]=x:ArrayBuffer.isView(x)?w[A2]=x.slice():w[A2]=x.clone(),!0;{let R=w[A2];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return w[A2]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function g(y){let b=y.uniforms,T=0,w=16;for(let A2=0,R=b.length;A2<R;A2++){let N2=Array.isArray(b[A2])?b[A2]:[b[A2]];for(let O=0,G=N2.length;O<G;O++){let P3=N2[O],k=Array.isArray(P3.value)?P3.value:[P3.value];for(let Z=0,J=k.length;Z<J;Z++){let nt=k[Z],X=d(nt),j=T%w,et=j%X.boundary,Et=j+et;T+=et,Et!==0&&w-Et<X.storage&&(T+=w-Et),P3.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P3.__offset=T,T+=X.storage}}}let x=T%w;return x>0&&(T+=w-x),y.__size=T,y.__cache={},this}function d(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):It("WebGLRenderer: Unsupported uniform value type.",y),b}function E(y){let b=y.target;b.removeEventListener("dispose",E);let T=a2.indexOf(b.__bindingPointIndex);a2.splice(T,1),i19.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function D2(){for(let y in s)i19.deleteBuffer(s[y]);a2=[],s={},r={}}return{bind:l,update:c,dispose:D2}}var Zm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function Jm(){return _n===null&&(_n=new Bi(Zm,16,16,Jn,Ae),_n.name="DFG_LUT",_n.minFilter=_e,_n.magFilter=_e,_n.wrapS=sn,_n.wrapT=sn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var fl=class{constructor(t={}){let{canvas:e=Cc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a2=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=We}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a2;let M=p,g=new Set([da,ua,ha]),d=new Set([We,cn,Wi,Xi,oa,la]),E=new Uint32Array(4),D2=new Int32Array(4),y=new F2,b=null,T=null,w=[],x=[],A2=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ke,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N2=!1,O=null,G=null,P3=null,k=null;this._outputColorSpace=ze;let Z=0,J=0,nt=null,X=-1,j=null,et=new le,Et=new le,Tt=null,te=new Nt(0),Ht=0,Yt=e.width,q=e.height,Q=1,_t=null,Lt=null,mt=new le(0,0,Yt,q),Ot=new le(0,0,Yt,q),xe=!1,zt=new xs,Xt=!1,ee=!1,Gt=new se,oe=new F2,be=new le,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function pe(){return nt===null?Q:1}let L2=n;function Re(v,C){return e.getContext(v,C)}let $t,S,m,U,V,W2,it,st2,Y,K,rt,St,ct,at,bt,Ct,Dt,I,ot,$,lt,ft,tt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Qe,!1),L2===null){let C="webgl2";if(L2=Re(C,v),L2===null)throw Re(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(v){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Rt("WebGLRenderer: "+v.message),v}function At(){$t=new np(L2),$t.init(),lt=new km(L2,$t),S=new qf(L2,$t,t,lt),m=new Vm(L2,$t),S.reversedDepthBuffer&&u&&m.buffers.depth.setReversed(!0),G=L2.createFramebuffer(),P3=L2.createFramebuffer(),k=L2.createFramebuffer(),U=new rp(L2),V=new Em,W2=new Gm(L2,$t,m,V,S,lt,U),it=new ep(R),st2=new au(L2),ft=new Wf(L2,st2),Y=new ip(L2,st2,U,ft),K=new op(L2,Y,st2,ft,U),I=new ap(L2,S,W2),bt=new Yf(V),rt=new Am(R,it,$t,S,ft,bt),St=new qm(R,V),ct=new Cm,at=new Nm($t),Dt=new Hf(R,it,m,K,_,l),Ct=new zm(R,K,S),tt=new Ym(L2,U,S,m),ot=new Xf(L2,$t,U),$=new sp(L2,$t,U),U.programs=rt.programs,R.capabilities=S,R.extensions=$t,R.properties=V,R.renderLists=ct,R.shadowMap=Ct,R.state=m,R.info=U}M!==We&&(A2=new cp(M,e.width,e.height,o,s,r));let yt=new dl(R,L2);this.xr=yt,this.getContext=function(){return L2},this.getContextAttributes=function(){return L2.getContextAttributes()},this.forceContextLoss=function(){let v=$t.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=$t.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize(Yt,q,!1))},this.getSize=function(v){return v.set(Yt,q)},this.setSize=function(v,C,H=!0){if(yt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Yt=v,q=C,e.width=Math.floor(v*Q),e.height=Math.floor(C*Q),H===!0&&(e.style.width=v+"px",e.style.height=C+"px"),A2!==null&&A2.setSize(e.width,e.height),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(Yt*Q,q*Q).floor()},this.setDrawingBufferSize=function(v,C,H){Yt=v,q=C,Q=H,e.width=Math.floor(v*H),e.height=Math.floor(C*H),this.setViewport(0,0,v,C)},this.setEffects=function(v){if(M===We){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let C=0;C<v.length;C++)if(v[C].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A2.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(mt)},this.setViewport=function(v,C,H,B){v.isVector4?mt.set(v.x,v.y,v.z,v.w):mt.set(v,C,H,B),m.viewport(et.copy(mt).multiplyScalar(Q).round())},this.getScissor=function(v){return v.copy(Ot)},this.setScissor=function(v,C,H,B){v.isVector4?Ot.set(v.x,v.y,v.z,v.w):Ot.set(v,C,H,B),m.scissor(Et.copy(Ot).multiplyScalar(Q).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){m.setScissorTest(xe=v)},this.setOpaqueSort=function(v){_t=v},this.setTransparentSort=function(v){Lt=v},this.getClearColor=function(v){return v.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,H=!0){let B=0;if(v){let z=!1;if(nt!==null){let dt=nt.texture.format;z=g.has(dt)}if(z){let dt=nt.texture.type,gt=d.has(dt),ut=Dt.getClearColor(),xt=Dt.getClearAlpha(),Mt=ut.r,Ft=ut.g,Vt=ut.b;gt?(E[0]=Mt,E[1]=Ft,E[2]=Vt,E[3]=xt,L2.clearBufferuiv(L2.COLOR,0,E)):(D2[0]=Mt,D2[1]=Ft,D2[2]=Vt,D2[3]=xt,L2.clearBufferiv(L2.COLOR,0,D2))}else B|=L2.COLOR_BUFFER_BIT}C&&(B|=L2.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=L2.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&L2.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Dt.dispose(),ct.dispose(),at.dispose(),V.dispose(),it.dispose(),K.dispose(),ft.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",vl),yt.removeEventListener("sessionend",yl),Kn.stop()};function ne(v){v.preventDefault(),ds("WebGLRenderer: Context Lost."),N2=!0}function Zt(){ds("WebGLRenderer: Context Restored."),N2=!1;let v=U.autoReset,C=Ct.enabled,H=Ct.autoUpdate,B=Ct.needsUpdate,z=Ct.type;At(),U.autoReset=v,Ct.enabled=C,Ct.autoUpdate=H,Ct.needsUpdate=B,Ct.type=z}function Qe(v){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function hn(v){let C=v.target;C.removeEventListener("dispose",hn),dh(C)}function dh(v){fh(v),V.remove(v)}function fh(v){let C=V.get(v).programs;C!==void 0&&(C.forEach(function(H){rt.releaseProgram(H)}),v.isShaderMaterial&&rt.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,H,B,z,dt){C===null&&(C=Be);let gt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ut=gh(v,C,H,B,z);m.setMaterial(B,gt);let xt=H.index,Mt=1;if(B.wireframe===!0){if(xt=Y.getWireframeAttribute(H),xt===void 0)return;Mt=2}let Ft=H.drawRange,Vt=H.attributes.position,vt=Ft.start*Mt,Jt=(Ft.start+Ft.count)*Mt;dt!==null&&(vt=Math.max(vt,dt.start*Mt),Jt=Math.min(Jt,(dt.start+dt.count)*Mt)),xt!==null?(vt=Math.max(vt,0),Jt=Math.min(Jt,xt.count)):Vt!=null&&(vt=Math.max(vt,0),Jt=Math.min(Jt,Vt.count));let me=Jt-vt;if(me<0||me===1/0)return;ft.setup(z,B,ut,H,xt);let re,jt=ot;if(xt!==null&&(re=st2.get(xt),jt=$,jt.setIndex(re)),z.isMesh)B.wireframe===!0?(m.setLineWidth(B.wireframeLinewidth*pe()),jt.setMode(L2.LINES)):jt.setMode(L2.TRIANGLES);else if(z.isLine){let Ie=B.linewidth;Ie===void 0&&(Ie=1),m.setLineWidth(Ie*pe()),z.isLineSegments?jt.setMode(L2.LINES):z.isLineLoop?jt.setMode(L2.LINE_LOOP):jt.setMode(L2.LINE_STRIP)}else z.isPoints?jt.setMode(L2.POINTS):z.isSprite&&jt.setMode(L2.TRIANGLES);if(z.isBatchedMesh)if($t.get("WEBGL_multi_draw"))jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ie=z._multiDrawStarts,pt=z._multiDrawCounts,Ue=z._multiDrawCount,Wt=xt?st2.get(xt).bytesPerElement:1,Ze=V.get(B).currentProgram.getUniforms();for(let un=0;un<Ue;un++)Ze.setValue(L2,"_gl_DrawID",un),jt.render(Ie[un]/Wt,pt[un])}else if(z.isInstancedMesh)jt.renderInstances(vt,me,z.count);else if(H.isInstancedBufferGeometry){let Ie=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pt=Math.min(H.instanceCount,Ie);jt.renderInstances(vt,me,pt)}else jt.render(vt,me)};function xl(v,C,H,B){O!==null&&v.isNodeMaterial&&O.setObject(B,v),Xt===!0&&bt.setState(v,H,!1),v.transparent===!0&&v.side===ln&&v.forceSinglePass===!1?(v.side=De,v.needsUpdate=!0,qs(v,C,B),v.side=Cn,v.needsUpdate=!0,qs(v,C,B),v.side=ln):qs(v,C,B)}this.compile=function(v,C,H=null){H===null&&(H=v),O!==null&&O.renderStart(v,C,H),T=at.get(H),T.init(C),x.push(T),H.traverseVisible(function(z){z.isLight&&z.layers.test(C.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(C.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),ee=this.localClippingEnabled,Xt=bt.init(this.clippingPlanes,ee),Xt===!0&&bt.setGlobalState(this.clippingPlanes,C),O!==null&&Ct.render(T.state.shadowsArray,H,C);let B=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let gt=0;gt<dt.length;gt++){let ut=dt[gt];xl(ut,H,C,z),B.add(ut)}else xl(dt,H,C,z),B.add(dt)}),T=x.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(v,C,H=null){let B=this.compile(v,C,H);return new Promise(z=>{function dt(){if(B.forEach(function(gt){let xt=V.get(gt).currentProgram;(xt===void 0||xt.isReady())&&B.delete(gt)}),B.size===0){z(v);return}setTimeout(dt,10)}$t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ja=null;function ph(v){ja&&ja(v)}function vl(){Kn.stop()}function yl(){Kn.start()}let Kn=new ih;Kn.setAnimationLoop(ph),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(v){ja=v,yt.setAnimationLoop(v),v===null?Kn.stop():Kn.start()},yt.addEventListener("sessionstart",vl),yt.addEventListener("sessionend",yl),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N2===!0)return;O!==null&&O.renderStart(v,C);let H=yt.enabled===!0&&yt.isPresenting===!0,B=A2!==null&&(nt===null||H)&&A2.begin(R,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(A2===null||A2.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(C),C=yt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,C,nt),T=at.get(v,x.length),T.init(C),T.state.textureUnits=W2.getTextureUnits(),x.push(T),Gt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),zt.setFromProjectionMatrix(Gt,rn,C.reversedDepth),ee=this.localClippingEnabled,Xt=bt.init(this.clippingPlanes,ee),b=ct.get(v,w.length),b.init(),w.push(b),yt.enabled===!0&&yt.isPresenting===!0){let gt=R.xr.getDepthSensingMesh();gt!==null&&to(gt,C,-1/0,R.sortObjects)}to(v,C,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&b.sort(_t,Lt),ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ce&&Dt.addToRenderList(b,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Xt===!0&&bt.beginShadows();let z=T.state.shadowsArray;if(Ct.render(z,v,C),Xt===!0&&bt.endShadows(),(B&&A2.hasRenderPass())===!1){let gt=b.opaque,ut=b.transmissive;if(T.setupLights(),C.isArrayCamera){let xt=C.cameras;if(ut.length>0)for(let Mt=0,Ft=xt.length;Mt<Ft;Mt++){let Vt=xt[Mt];Sl(gt,ut,v,Vt)}ce&&Dt.render(v);for(let Mt=0,Ft=xt.length;Mt<Ft;Mt++){let Vt=xt[Mt];Ml(b,v,Vt,Vt.viewport)}}else ut.length>0&&Sl(gt,ut,v,C),ce&&Dt.render(v),Ml(b,v,C)}nt!==null&&J===0&&(W2.updateMultisampleRenderTarget(nt),W2.updateRenderTargetMipmap(nt)),B&&A2.end(R),v.isScene===!0&&v.onAfterRender(R,v,C),ft.resetDefaultState(),X=-1,j=null,x.pop(),x.length>0?(T=x[x.length-1],W2.setTextureUnits(T.state.textureUnits),Xt===!0&&bt.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?b=w[w.length-1]:b=null,O!==null&&O.renderEnd()};function to(v,C,H,B){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLightProbeGrid)T.pushLightProbeGrid(v);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(zt)){B&&be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Gt);let gt=K.update(v),ut=v.material;ut.visible&&b.push(v,gt,ut,H,be.z,null,C)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(zt))){let gt=K.update(v),ut=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),be.copy(v.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),be.copy(gt.boundingSphere.center)),be.applyMatrix4(v.matrixWorld).applyMatrix4(Gt)),Array.isArray(ut)){let xt=gt.groups;for(let Mt=0,Ft=xt.length;Mt<Ft;Mt++){let Vt=xt[Mt],vt=ut[Vt.materialIndex];vt&&vt.visible&&b.push(v,gt,vt,H,be.z,Vt,C)}}else ut.visible&&b.push(v,gt,ut,H,be.z,null,C)}}let dt=v.children;for(let gt=0,ut=dt.length;gt<ut;gt++)to(dt[gt],C,H,B)}function Ml(v,C,H,B){let{opaque:z,transmissive:dt,transparent:gt}=v;T.setupLightsView(H),Xt===!0&&bt.setGlobalState(R.clippingPlanes,H),B&&m.viewport(et.copy(B)),z.length>0&&Xs(z,C,H),dt.length>0&&Xs(dt,C,H),gt.length>0&&Xs(gt,C,H),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function Sl(v,C,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let vt=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new fe(1,1,{generateMipmaps:!0,type:vt?Ae:We,minFilter:Rn,samples:Math.max(4,S.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let dt=T.state.transmissionRenderTarget[B.id],gt=B.viewport||et;dt.setSize(gt.z*R.transmissionResolutionScale,gt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),xt=R.getActiveCubeFace(),Mt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(te),Ht=R.getClearAlpha(),Ht<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Dt.render(H);let Ft=R.toneMapping;R.toneMapping=Ke;let Vt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),Xt===!0&&bt.setGlobalState(R.clippingPlanes,B),Xs(v,H,B),W2.updateMultisampleRenderTarget(dt),W2.updateRenderTargetMipmap(dt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Jt=0,me=C.length;Jt<me;Jt++){let re=C[Jt],{object:jt,geometry:Ie,material:pt,group:Ue}=re;if(pt.side===ln&&jt.layers.test(B.layers)){let Wt=pt.side;pt.side=De,pt.needsUpdate=!0,bl(jt,H,B,Ie,pt,Ue),pt.side=Wt,pt.needsUpdate=!0,vt=!0}}vt===!0&&(W2.updateMultisampleRenderTarget(dt),W2.updateRenderTargetMipmap(dt))}R.setRenderTarget(ut,xt,Mt),R.setClearColor(te,Ht),Vt!==void 0&&(B.viewport=Vt),R.toneMapping=Ft}function Xs(v,C,H){let B=C.isScene===!0?C.overrideMaterial:null;for(let z=0,dt=v.length;z<dt;z++){let gt=v[z],{object:ut,geometry:xt,group:Mt}=gt,Ft=gt.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),ut.layers.test(H.layers)&&bl(ut,C,H,xt,Ft,Mt)}}function bl(v,C,H,B,z,dt){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(R,C,H,B,z,dt),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,C,H,B,v,dt),z.transparent===!0&&z.side===ln&&z.forceSinglePass===!1?(z.side=De,z.needsUpdate=!0,R.renderBufferDirect(H,C,B,z,v,dt),z.side=Cn,z.needsUpdate=!0,R.renderBufferDirect(H,C,B,z,v,dt),z.side=ln):R.renderBufferDirect(H,C,B,z,v,dt),v.onAfterRender(R,C,H,B,z,dt)}function qs(v,C,H){C.isScene!==!0&&(C=Be);let B=V.get(v),z=T.state.lights,dt=T.state.shadowsArray,gt=z.state.version,ut=rt.getParameters(v,z.state,dt,C,H,T.state.lightProbeGridArray),xt=rt.getProgramCacheKey(ut),Mt=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,B.fog=C.fog;let Ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=it.get(v.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,Mt===void 0&&(v.addEventListener("dispose",hn),Mt=new Map,B.programs=Mt);let Vt=Mt.get(xt);if(Vt!==void 0){if(B.currentProgram===Vt&&B.lightsStateVersion===gt)return Al(v,ut),Vt}else ut.uniforms=rt.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,H,ut),v.onBeforeCompile(ut,R),Vt=rt.acquireProgram(ut,xt),Mt.set(xt,Vt),B.uniforms=ut.uniforms;let vt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=bt.uniform),Al(v,ut),B.needsLights=xh(v),B.lightsStateVersion=gt,B.needsLights&&(vt.ambientLightColor.value=z.state.ambient,vt.lightProbe.value=z.state.probe,vt.sunLights.value=z.state.sun,vt.sunLightShadows.value=z.state.sunShadow,vt.directionalLights.value=z.state.directional,vt.directionalLightShadows.value=z.state.directionalShadow,vt.spotLights.value=z.state.spot,vt.spotLightShadows.value=z.state.spotShadow,vt.rectAreaLights.value=z.state.rectArea,vt.ltc_1.value=z.state.rectAreaLTC1,vt.ltc_2.value=z.state.rectAreaLTC2,vt.pointLights.value=z.state.point,vt.pointLightShadows.value=z.state.pointShadow,vt.hemisphereLights.value=z.state.hemi,vt.sunShadowMatrix.value=z.state.sunShadowMatrix,vt.sunShadowCascade.value=z.state.sunShadowCascade,vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,vt.spotLightMatrix.value=z.state.spotLightMatrix,vt.spotLightMap.value=z.state.spotLightMap,vt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.lightProbeGrid=T.state.lightProbeGridArray.length>0,B.currentProgram=Vt,B.uniformsList=null,Vt}function Tl(v){if(v.uniformsList===null){let C=v.currentProgram.getUniforms();v.uniformsList=Zi.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function Al(v,C){let H=V.get(v);H.outputColorSpace=C.outputColorSpace,H.batching=C.batching,H.batchingColor=C.batchingColor,H.instancing=C.instancing,H.instancingColor=C.instancingColor,H.instancingMorph=C.instancingMorph,H.skinning=C.skinning,H.morphTargets=C.morphTargets,H.morphNormals=C.morphNormals,H.morphColors=C.morphColors,H.morphTargetsCount=C.morphTargetsCount,H.numClippingPlanes=C.numClippingPlanes,H.numIntersection=C.numClipIntersection,H.vertexAlphas=C.vertexAlphas,H.vertexTangents=C.vertexTangents,H.toneMapping=C.toneMapping}function mh(v,C){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;y.setFromMatrixPosition(C.matrixWorld);for(let H=0,B=v.length;H<B;H++){let z=v[H];if(z.texture!==null&&z.boundingBox.containsPoint(y))return z}return null}function gh(v,C,H,B,z){C.isScene!==!0&&(C=Be),W2.resetTextureUnits();let dt=C.fog,gt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?C.environment:null,ut=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Bt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Mt=it.get(B.envMap||gt,xt),Ft=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),vt=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,me=!!H.morphAttributes.color,re=Ke;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(re=R.toneMapping);let jt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ie=jt!==void 0?jt.length:0,pt=V.get(B),Ue=T.state.lights;if(Xt===!0&&(ee===!0||v!==j)){let ie=v===j&&B.id===X;bt.setState(B,v,ie)}let Wt=!1;B.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Ue.state.version||pt.outputColorSpace!==ut||z.isBatchedMesh&&pt.batching===!1||!z.isBatchedMesh&&pt.batching===!0||z.isBatchedMesh&&pt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&pt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&pt.instancing===!1||!z.isInstancedMesh&&pt.instancing===!0||z.isSkinnedMesh&&pt.skinning===!1||!z.isSkinnedMesh&&pt.skinning===!0||z.isInstancedMesh&&pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&pt.instancingMorph===!1&&z.morphTexture!==null||pt.envMap!==Mt||B.fog===!0&&pt.fog!==dt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==bt.numPlanes||pt.numIntersection!==bt.numIntersection)||pt.vertexAlphas!==Ft||pt.vertexTangents!==Vt||pt.morphTargets!==vt||pt.morphNormals!==Jt||pt.morphColors!==me||pt.toneMapping!==re||pt.morphTargetsCount!==Ie||!!pt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(Wt=!0):(Wt=!0,pt.__version=B.version);let Ze=pt.currentProgram;Wt===!0&&(Ze=qs(B,C,z),O&&B.isNodeMaterial&&O.onUpdateProgram(B,Ze,pt));let un=!1,Pn=!1,di=!1,Kt=Ze.getUniforms(),de=pt.uniforms;if(m.useProgram(Ze.program)&&(un=!0,Pn=!0,di=!0),B.id!==X&&(X=B.id,Pn=!0),pt.needsLights){let ie=mh(T.state.lightProbeGridArray,z);pt.lightProbeGrid!==ie&&(pt.lightProbeGrid=ie,Pn=!0)}if(un||j!==v){m.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Kt.setValue(L2,"projectionMatrix",v.projectionMatrix),Kt.setValue(L2,"viewMatrix",v.matrixWorldInverse);let Dn=Kt.map.cameraPosition;Dn!==void 0&&Dn.setValue(L2,oe.setFromMatrixPosition(v.matrixWorld)),S.logarithmicDepthBuffer&&Kt.setValue(L2,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Kt.setValue(L2,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Pn=!0,di=!0)}if(pt.needsLights&&(Ue.state.sunShadowMap.length>0&&Kt.setValue(L2,"sunShadowMap",Ue.state.sunShadowMap,W2),Ue.state.directionalShadowMap.length>0&&Kt.setValue(L2,"directionalShadowMap",Ue.state.directionalShadowMap,W2),Ue.state.spotShadowMap.length>0&&Kt.setValue(L2,"spotShadowMap",Ue.state.spotShadowMap,W2),Ue.state.pointShadowMap.length>0&&Kt.setValue(L2,"pointShadowMap",Ue.state.pointShadowMap,W2)),z.isSkinnedMesh){Kt.setOptional(L2,z,"bindMatrix"),Kt.setOptional(L2,z,"bindMatrixInverse");let ie=z.skeleton;ie&&(ie.boneTexture===null&&ie.computeBoneTexture(),Kt.setValue(L2,"boneTexture",ie.boneTexture,W2))}z.isBatchedMesh&&(Kt.setOptional(L2,z,"batchingTexture"),Kt.setValue(L2,"batchingTexture",z._matricesTexture,W2),Kt.setOptional(L2,z,"batchingIdTexture"),Kt.setValue(L2,"batchingIdTexture",z._indirectTexture,W2),Kt.setOptional(L2,z,"batchingColorTexture"),z._colorsTexture!==null&&Kt.setValue(L2,"batchingColorTexture",z._colorsTexture,W2));let Ln=H.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&I.update(z,H,Ze),(Pn||pt.receiveShadow!==z.receiveShadow)&&(pt.receiveShadow=z.receiveShadow,Kt.setValue(L2,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&C.environment!==null&&(de.envMapIntensity.value=C.environmentIntensity),de.dfgLUT!==void 0&&(de.dfgLUT.value=Jm()),Pn){if(Kt.setValue(L2,"toneMappingExposure",R.toneMappingExposure),pt.needsLights&&_h(de,di),dt&&B.fog===!0&&St.refreshFogUniforms(de,dt),St.refreshMaterialUniforms(de,B,Q,q,T.state.transmissionRenderTarget[v.id]),pt.needsLights&&pt.lightProbeGrid){let ie=pt.lightProbeGrid;de.probesSH.value=ie.texture,de.probesMin.value.copy(ie.boundingBox.min),de.probesMax.value.copy(ie.boundingBox.max),de.probesResolution.value.copy(ie.resolution)}Zi.upload(L2,Tl(pt),de,W2)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Zi.upload(L2,Tl(pt),de,W2),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Kt.setValue(L2,"center",z.center),Kt.setValue(L2,"modelViewMatrix",z.modelViewMatrix),Kt.setValue(L2,"normalMatrix",z.normalMatrix),Kt.setValue(L2,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ie=B.uniformsGroups;for(let Dn=0,fi=ie.length;Dn<fi;Dn++){let wl=ie[Dn];tt.update(wl,Ze),tt.bind(wl,Ze)}}return Ze}function _h(v,C){v.ambientLightColor.needsUpdate=C,v.lightProbe.needsUpdate=C,v.sunLights.needsUpdate=C,v.sunLightShadows.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function xh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,C,H){let B=V.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),V.get(v.texture).__webglTexture=C,V.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){let H=V.get(v);H.__webglFramebuffer=C,H.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(v,C=0,H=0){nt=v,Z=C,J=H;let B=null,z=!1,dt=!1;if(v){let ut=V.get(v);if(ut.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(L2.FRAMEBUFFER,ut.__webglFramebuffer),et.copy(v.viewport),Et.copy(v.scissor),Tt=v.scissorTest,m.viewport(et),m.scissor(Et),m.setScissorTest(Tt),X=-1;return}else if(ut.__webglFramebuffer===void 0)W2.setupRenderTarget(v);else if(ut.__hasExternalTextures)W2.rebindTextures(v,V.get(v.texture).__webglTexture,V.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ft=v.depthTexture;if(ut.__boundDepthTexture!==Ft){if(Ft!==null&&V.has(Ft)&&(v.width!==Ft.image.width||v.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W2.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Mt=V.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Mt[C])?B=Mt[C][H]:B=Mt[C],z=!0):v.samples>0&&W2.useMultisampledRTT(v)===!1?B=V.get(v).__webglMultisampledFramebuffer:Array.isArray(Mt)?B=Mt[H]:B=Mt,et.copy(v.viewport),Et.copy(v.scissor),Tt=v.scissorTest}else et.copy(mt).multiplyScalar(Q).floor(),Et.copy(Ot).multiplyScalar(Q).floor(),Tt=xe;if(H!==0&&(B=G),m.bindFramebuffer(L2.FRAMEBUFFER,B)&&m.drawBuffers(v,B),m.viewport(et),m.scissor(Et),m.setScissorTest(Tt),z){let ut=V.get(v.texture);L2.framebufferTexture2D(L2.FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_CUBE_MAP_POSITIVE_X+C,ut.__webglTexture,H)}else if(dt){let ut=C;for(let xt=0;xt<v.textures.length;xt++){let Mt=V.get(v.textures[xt]);L2.framebufferTextureLayer(L2.FRAMEBUFFER,L2.COLOR_ATTACHMENT0+xt,Mt.__webglTexture,H,ut)}}else if(v!==null&&H!==0){let ut=V.get(v.texture);L2.framebufferTexture2D(L2.FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_2D,ut.__webglTexture,H)}X=-1};function El(v){let C=V.get(v);return(C.__readFormat!==v.format||C.__readType!==v.type)&&(C.__readFormat=v.format,C.__readType=v.type,C.__formatReadable=S.textureFormatReadable(v.format),C.__typeReadable=S.textureTypeReadable(v.type)),C}this.readRenderTargetPixels=function(v,C,H,B,z,dt,gt,ut=0){if(!(v&&v.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=V.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt){m.bindFramebuffer(L2.FRAMEBUFFER,xt);try{let Mt=v.textures[ut],Ft=Mt.format,Vt=Mt.type;v.textures.length>1&&L2.readBuffer(L2.COLOR_ATTACHMENT0+ut);let vt=El(Mt);if(vt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-B&&H>=0&&H<=v.height-z&&L2.readPixels(C,H,B,z,lt.convert(Ft),lt.convert(Vt),dt)}finally{let Mt=nt!==null?V.get(nt).__webglFramebuffer:null;m.bindFramebuffer(L2.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(v,C,H,B,z,dt,gt,ut=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=V.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt)if(C>=0&&C<=v.width-B&&H>=0&&H<=v.height-z){m.bindFramebuffer(L2.FRAMEBUFFER,xt);let Mt=v.textures[ut],Ft=Mt.format,Vt=Mt.type;v.textures.length>1&&L2.readBuffer(L2.COLOR_ATTACHMENT0+ut);let vt=El(Mt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=L2.createBuffer();L2.bindBuffer(L2.PIXEL_PACK_BUFFER,Jt),L2.bufferData(L2.PIXEL_PACK_BUFFER,dt.byteLength,L2.STREAM_READ),L2.readPixels(C,H,B,z,lt.convert(Ft),lt.convert(Vt),0),L2.bindBuffer(L2.PIXEL_PACK_BUFFER,null);let me=nt!==null?V.get(nt).__webglFramebuffer:null;m.bindFramebuffer(L2.FRAMEBUFFER,me);let re=L2.fenceSync(L2.SYNC_GPU_COMMANDS_COMPLETE,0);return L2.flush(),await Ic(L2,re,4),L2.bindBuffer(L2.PIXEL_PACK_BUFFER,Jt),L2.getBufferSubData(L2.PIXEL_PACK_BUFFER,0,dt),L2.bindBuffer(L2.PIXEL_PACK_BUFFER,null),L2.deleteBuffer(Jt),L2.deleteSync(re),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,H=0){let B=Math.pow(2,-H),z=Math.floor(v.image.width*B),dt=Math.floor(v.image.height*B),gt=C!==null?C.x:0,ut=C!==null?C.y:0;W2.setTexture2D(v,0),L2.copyTexSubImage2D(L2.TEXTURE_2D,H,0,0,gt,ut,z,dt),m.unbindTexture()},this.copyTextureToTexture=function(v,C,H=null,B=null,z=0,dt=0){let gt,ut,xt,Mt,Ft,Vt,vt,Jt,me,re=v.isCompressedTexture?v.mipmaps[dt]:v.image;if(H!==null)gt=H.max.x-H.min.x,ut=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,Mt=H.min.x,Ft=H.min.y,Vt=H.isBox3?H.min.z:0;else{let de=Math.pow(2,-z);gt=Math.floor(re.width*de),ut=Math.floor(re.height*de),v.isDataArrayTexture?xt=re.depth:v.isData3DTexture?xt=Math.floor(re.depth*de):xt=1,Mt=0,Ft=0,Vt=0}B!==null?(vt=B.x,Jt=B.y,me=B.z):(vt=0,Jt=0,me=0);let jt=lt.convert(C.format),Ie=lt.convert(C.type),pt;C.isData3DTexture?(W2.setTexture3D(C,0),pt=L2.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(W2.setTexture2DArray(C,0),pt=L2.TEXTURE_2D_ARRAY):(W2.setTexture2D(C,0),pt=L2.TEXTURE_2D),m.activeTexture(L2.TEXTURE0),m.pixelStorei(L2.UNPACK_FLIP_Y_WEBGL,C.flipY),m.pixelStorei(L2.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),m.pixelStorei(L2.UNPACK_ALIGNMENT,C.unpackAlignment);let Ue=m.getParameter(L2.UNPACK_ROW_LENGTH),Wt=m.getParameter(L2.UNPACK_IMAGE_HEIGHT),Ze=m.getParameter(L2.UNPACK_SKIP_PIXELS),un=m.getParameter(L2.UNPACK_SKIP_ROWS),Pn=m.getParameter(L2.UNPACK_SKIP_IMAGES);m.pixelStorei(L2.UNPACK_ROW_LENGTH,re.width),m.pixelStorei(L2.UNPACK_IMAGE_HEIGHT,re.height),m.pixelStorei(L2.UNPACK_SKIP_PIXELS,Mt),m.pixelStorei(L2.UNPACK_SKIP_ROWS,Ft),m.pixelStorei(L2.UNPACK_SKIP_IMAGES,Vt);let di=v.isDataArrayTexture||v.isData3DTexture,Kt=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){let de=V.get(v),Ln=V.get(C),ie=V.get(de.__renderTarget),Dn=V.get(Ln.__renderTarget);m.bindFramebuffer(L2.READ_FRAMEBUFFER,ie.__webglFramebuffer),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let fi=0;fi<xt;fi++)di&&(L2.framebufferTextureLayer(L2.READ_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,V.get(v).__webglTexture,z,Vt+fi),L2.framebufferTextureLayer(L2.DRAW_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,V.get(C).__webglTexture,dt,me+fi)),L2.blitFramebuffer(Mt,Ft,gt,ut,vt,Jt,gt,ut,L2.DEPTH_BUFFER_BIT,L2.NEAREST);m.bindFramebuffer(L2.READ_FRAMEBUFFER,null),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||V.has(v)){let de=V.get(v),Ln=V.get(C);m.bindFramebuffer(L2.READ_FRAMEBUFFER,P3),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,k);for(let ie=0;ie<xt;ie++)di?L2.framebufferTextureLayer(L2.READ_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,de.__webglTexture,z,Vt+ie):L2.framebufferTexture2D(L2.READ_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_2D,de.__webglTexture,z),Kt?L2.framebufferTextureLayer(L2.DRAW_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,Ln.__webglTexture,dt,me+ie):L2.framebufferTexture2D(L2.DRAW_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_2D,Ln.__webglTexture,dt),z!==0?L2.blitFramebuffer(Mt,Ft,gt,ut,vt,Jt,gt,ut,L2.COLOR_BUFFER_BIT,L2.NEAREST):Kt?L2.copyTexSubImage3D(pt,dt,vt,Jt,me+ie,Mt,Ft,gt,ut):L2.copyTexSubImage2D(pt,dt,vt,Jt,Mt,Ft,gt,ut);m.bindFramebuffer(L2.READ_FRAMEBUFFER,null),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,null)}else Kt?v.isDataTexture||v.isData3DTexture?L2.texSubImage3D(pt,dt,vt,Jt,me,gt,ut,xt,jt,Ie,re.data):C.isCompressedArrayTexture?L2.compressedTexSubImage3D(pt,dt,vt,Jt,me,gt,ut,xt,jt,re.data):L2.texSubImage3D(pt,dt,vt,Jt,me,gt,ut,xt,jt,Ie,re):v.isDataTexture?L2.texSubImage2D(L2.TEXTURE_2D,dt,vt,Jt,gt,ut,jt,Ie,re.data):v.isCompressedTexture?L2.compressedTexSubImage2D(L2.TEXTURE_2D,dt,vt,Jt,re.width,re.height,jt,re.data):L2.texSubImage2D(L2.TEXTURE_2D,dt,vt,Jt,gt,ut,jt,Ie,re);m.pixelStorei(L2.UNPACK_ROW_LENGTH,Ue),m.pixelStorei(L2.UNPACK_IMAGE_HEIGHT,Wt),m.pixelStorei(L2.UNPACK_SKIP_PIXELS,Ze),m.pixelStorei(L2.UNPACK_SKIP_ROWS,un),m.pixelStorei(L2.UNPACK_SKIP_IMAGES,Pn),dt===0&&C.generateMipmaps&&L2.generateMipmap(pt),m.unbindTexture()},this.initRenderTarget=function(v){V.get(v).__webglFramebuffer===void 0&&W2.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?W2.setTextureCube(v,0):v.isData3DTexture?W2.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?W2.setTexture2DArray(v,0):W2.setTexture2D(v,0),m.unbindTexture()},this.resetState=function(){Z=0,J=0,nt=null,m.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Bt._getUnpackColorSpace()}},$i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Ye=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$m=new ai(-1,1,1,-1,0,1),pl=class extends ye{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}},Km=new pl,$n=class{constructor(t){this._mesh=new Ce(Km,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$m)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}},Ka=class extends Ye{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=In.clone(t.uniforms),this.material=new ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $n(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ks=class extends Ye{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a2,o;this.inverse?(a2=0,o=1):(a2=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a2,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qa=class extends Ye{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}},ml=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ae}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ka($i),this.copyPass.material.blending=$e,this.timer=new bs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a2=this.passes[s];if(a2.enabled!==!1){if(a2.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a2.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a2.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ks!==void 0&&(a2 instanceof ks?n=!0:a2 instanceof Qa&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},gl=class extends Ye{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a2;this.overrideMaterial!==null&&(a2=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a2),t.autoClear=s}},hh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Hs=class i18 extends Ye{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a2=Math.round(this.resolution.y/2);this.renderTargetBright=new fe(r,a2,{type:Ae,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new fe(r,a2,{type:Ae,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new fe(r,a2,{type:Ae,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a2=Math.round(a2/2)}let o=hh;this.highPassUniforms=In.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a2=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/r,1/a2),r=Math.round(r/2),a2=Math.round(a2/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F2(1,1,1),new F2(1,1,1),new F2(1,1,1),new F2(1,1,1),new F2(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=In.clone($i.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,premultipliedAlpha:!0,blending:ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new $n(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a2=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i18.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i18.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a2}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a2=0;a2<t;a2++)e.push(.39894*Math.exp(-.5*a2*a2/(n*n))/n);let s=[],r=[];for(let a2=1;a2<t;a2+=2){let o=e[a2],l=a2+1<t?e[a2+1]:0,c=o+l;s.push((a2*o+(a2+1)*l)/c),r.push(c)}return new ue({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Hs.BlurDirectionX=new wt(1,0);Hs.BlurDirectionY=new wt(0,1);var Ws={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},_l=class extends Ye{constructor(){super(),this.isOutputPass=!0,this.uniforms=In.clone(Ws.uniforms),this.material=new Vi({name:Ws.name,uniforms:this.uniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader}),this._fsQuad=new $n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===As?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Is?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var a="vec3 CustomToneMapping( vec3 color ) { return color; }";Ut.tonemapping_pars_fragment.includes(a)?Ut.tonemapping_pars_fragment=Ut.tonemapping_pars_fragment.replace(a,`vec3 CustomToneMapping( vec3 c ) {
  const mat3 I=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),vec3(.0951212405381588,.761241990602591,.0767994186031903),vec3(.0482516061458583,.101439036467562,.811302368396859));
  const mat3 O=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
  c=max(I*(LINEAR_SRGB_TO_LINEAR_REC2020*(c*toneMappingExposure)),1e-10); c=(log2(c)+12.47393)/16.5; c=clamp((c-.606)*1.22+.606,0.,1.);
  vec3 x2=c*c,x4=x2*x2; c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=O*c; c=pow(max(vec3(0.),c),vec3(2.2)); return clamp(LINEAR_REC2020_TO_LINEAR_SRGB*c,0.,1.); }`):console.warn("調色沒套上");var EXPO=1.95;Ut.colorspace_pars_fragment+=`
#ifdef UNTONE
const float IT[65]=float[65](0.01857,0.15230,0.23386,0.27591,0.30545,0.32891,0.34874,0.36613,0.38176,0.39605,0.40930,0.42171,0.43342,0.44456,0.45520,0.46542,0.47527,0.48481,0.49407,0.50308,0.51188,0.52049,0.52893,0.53722,0.54538,0.55343,0.56138,0.56923,0.57702,0.58474,0.59242,0.60005,0.60765,0.61523,0.62280,0.63038,0.63796,0.64557,0.65320,0.66088,0.66862,0.67642,0.68431,0.69229,0.70039,0.70862,0.71700,0.72556,0.73432,0.74332,0.75259,0.76219,0.77216,0.78257,0.79353,0.80513,0.81754,0.83098,0.84575,0.86235,0.88153,0.90461,0.93358,0.96898,1.00000);
float itn(float q){ float x=clamp(q,0.,1.)*64.; int i=int(min(x,63.)); return mix(IT[i],IT[i+1],x-float(i)); }
vec3 untone(vec3 c){ c=min(c,vec3(.93)); vec3 y=mat3(vec3(0.899797,0.111421,0.111421),vec3(0.087200,0.875576,0.087200),vec3(0.013003,0.013003,0.801379))*pow(max(mat3(vec3(0.627400,0.069100,0.016400),vec3(0.329300,0.919500,0.088000),vec3(0.043300,0.011300,0.895600))*c,vec3(0.)),vec3(.4545455)); float l=dot(y,vec3(.2126,.7152,.0722)); vec3 q=l+(y-l)/1.12, k=vec3(itn(q.r),itn(q.g),itn(q.b)); k=exp2(((k-.606)/1.22+.606)*16.5-12.47393); return max(mat3(vec3(2.114514,-0.370541,-0.165953),vec3(-1.027466,1.552986,-0.254686),vec3(-0.087107,-0.182332,1.420629))*k,vec3(-.5))/1.950; }
#endif
`;Ut.colorspace_fragment=`
#ifdef UNTONE
	gl_FragColor.rgb = untone( gl_FragColor.rgb );
#endif
`+Ut.colorspace_fragment;var L=[],st={hi:!1},hiOn=()=>{st.hi=!0},disp=m=>(L.push(new WeakRef(m)),st.hi&&(m.defines={...m.defines,UNTONE:""}),m),hiOff=()=>{st.hi=!1;for(let r of L){let m=r.deref();m?.defines?.UNTONE===""&&(delete m.defines.UNTONE,m.needsUpdate=!0)}};var MIN=[0,2,3,5,7,8,10],HAR=[0,2,3,5,7,8,11],MAJ=[0,2,4,5,7,9,11],P=s=>s.trim().split(/\s+/).map(x=>x==="."?null:+x),deg=(sc2,root,d)=>root+sc2[(d%7+7)%7]+12*Math.floor(d/7),SONGS=[{id:"neon",heat:.8,title:"Neon Corridor",sub:"霓虹長廊",genre:"TRANCE",bpm:140,hue:"#ff4a2e",root:57,sc:MIN,prog:[0,5,2,6],leadI:"lead",arpI:"pluck",kick:"kick",swing:1,A:["7 . . 9 . . 11 . 9 . 7 . 6 . 7 .","9 . . 7 . . 5 . 7 . 9 . 11 . 9 .","13 . . 11 . . 9 . 11 . 9 . 8 . 9 .","10 . . 8 . . 6 . 8 . 10 . 13 . 10 ."],B:["11 . 11 9 . 11 . 13 . 11 9 . 7 . 9 .","9 . 9 7 . 9 . 12 . 11 9 . 7 . 5 .","9 . 9 11 . 13 . 11 . 9 11 . 13 . 14 .","13 . 13 10 . 13 . 15 . 13 10 . 8 . 10 ."],arp:"0 1 2 3 1 2 3 4 2 3 4 5 3 2 1 2",form:[[4,"k h b"],[8,"k h b c a p"],[8,"k h b c A p"],[4,"P p a"],[4,"P a A r"],[8,"k h b c B a p s"],[8,"k h b c B a p s o"],[4,"k h b a"]]},{id:"token",heat:.92,title:"Last Token",sub:"最後一枚代幣",genre:"CHIP BREAK",bpm:165,hue:"#ffc21a",root:60,sc:MAJ,prog:[3,4,2,5],leadI:"chip",arpI:"arp",kick:"kick",brk:1,A:["7 . 9 10 . 9 7 . 5 . 7 . 9 . 10 .","11 . 10 8 . 6 8 . 11 . 13 . 11 . 8 .","9 . 11 13 . 11 9 . 6 . 9 . 11 . 9 .","12 . 11 9 . 7 9 . 12 . 14 . 12 . 9 ."],B:["14 . . 12 . . 10 . 12 . 14 . 12 10 7 .","13 . . 11 . . 8 . 11 . 13 . 15 13 11 .","13 . . 11 . . 9 . 11 . 13 . 11 9 6 .","12 . . 14 . . 16 . 14 . 12 . 9 . 12 ."],arp:"0 2 1 3 2 4 3 5 4 3 5 4 3 2 1 2",form:[[4,"a k"],[8,"k h b c A"],[8,"k h b c A a x"],[4,"p b a x"],[4,"p a B r"],[8,"k h b c B a s"],[8,"k h b c B a s x"],[8,"k h b c A a s o"],[4,"k b a"]]},{id:"glass",heat:1.02,title:"Glass Staircase",sub:"玻璃階梯",genre:"PIANO CORE",bpm:178,hue:"#6fc6ff",root:62,sc:HAR,prog:[0,5,3,4,0,2,3,4],leadI:"piano",arpI:"piano",kick:"kick",rel:1,brk:1,A:["7 . . 9 . . 11 . 9 . 11 . 14 . 11 .","11 . . 9 . . 7 . 9 . 7 . 4 . 7 .","7 . 9 . 11 . 14 . . 11 . 9 11 . 9 .","14 . 11 . 9 . 11 . 7 . 9 . 11 . . ."],B:["14 . 14 11 . 14 . 16 . 14 11 . 9 . 11 .","14 . 11 9 . 11 . 14 . 11 9 . 7 . 9 .","11 . 11 9 . 11 . 14 . 16 14 . 11 . 14 .","18 . 16 14 . 16 . 14 . 11 14 . 11 . 9 ."],arp:"0 1 2 3 4 5 6 7 8 7 6 5 4 3 2 1",form:[[4,"P"],[8,"k h b A"],[8,"k h b c A a"],[4,"p a"],[4,"P p A r"],[8,"k h b c B a p"],[8,"k h b c B a p s"],[8,"k h b c A a p o"],[8,"k h b c B a p s o"],[2,"P"]]},{id:"delirium",heat:1.22,title:"Delirium Protocol",sub:"譫妄協定",genre:"HARDCORE",bpm:200,hue:"#e8f0f4",root:54,sc:MIN,prog:[0,0,5,6],leadI:"lead",arpI:"acid",kick:"hkick",hard:1,A:["7 7 . 7 10 . 9 7 . 7 . 5 7 . 4 .","7 7 . 7 11 . 10 7 . 11 . 10 9 . 7 .","9 9 . 9 12 . 11 9 . 7 . 9 12 . 14 .","13 13 . 10 13 . 15 13 . 10 . 8 10 . 13 ."],B:["14 . 11 14 . 11 14 . 16 14 . 11 9 . 11 .","14 . 11 14 . 11 14 . 18 16 . 14 16 . 14 .","12 . 9 12 . 9 12 . 14 12 . 16 14 . 12 .","13 . 10 13 . 15 17 . 15 13 . 10 13 . 15 ."],arp:"0 3 1 4 2 5 0 3 1 4 2 5 3 1 4 2",form:[[4,"k h a"],[8,"k h b c a s"],[8,"k h b c A a"],[4,"p A x"],[4,"p a A r x"],[8,"k h b c B a s"],[8,"k h b c B a s o x"],[4,"P x"],[4,"a r x p"],[8,"k h b c A a s o"],[8,"k h b c B a s o x"],[2,"k"]]}];function compose(S){let sp2=60/S.bpm,ev=[],f=x=>+x.toFixed(3),add2=(b,inst,m,d,v,tr3)=>ev.push({b,k:`${inst}|${m}|${f(d*sp2)}`,v,tr:tr3,m:typeof m=="number"?m:60,d}),arpP=P(S.arp),bar=0,marks=[];for(let[n,spec]of S.form){let T=new Set(spec.split(" "));marks.push([bar,spec]);for(let i19=0;i19<n;i19++,bar++){let b0=bar*4,ch2=S.prog[bar%S.prog.length],cr2=ch2>3?ch2-7:ch2,last=i19===n-1,D2=(x,o=0)=>deg(S.sc,S.root+o,x),tone=j=>cr2+[0,2,4][(j%3+3)%3]+7*Math.floor(j/3);if(i19===0&&bar&&add2(b0,"crash",60,2,.9,"crash"),T.has("k")){let pat=S.hard?[0,1,2,3,...i19%2?[3.5]:[],...i19%4===3?[2.5,3.75]:[]]:S.brk?[0,.75,2.5,...i19%2?[3.25]:[1.5]]:[0,1,2,3];for(let p of pat)last&&p>=3||add2(b0+p,S.kick,36,.3,1,"kick")}if(T.has("c"))for(let p of[1,3])last&&p===3||add2(b0+p,S.brk||S.hard?"snare":"clap",60,.2,.85,"snare");if(T.has("h"))for(let p=0;p<16;p++)p%4===2?add2(b0+p/4,"ohat",60,.1,.6,"hat"):(S.hard||S.brk||p%2||T.has("s"))&&add2(b0+p/4,"hat",60,.05,p%2?.4:.55,"hat");if(last&&(T.has("k")||T.has("r"))){let step=S.hard?8:4;for(let p=0;p<step;p++)add2(b0+3+p/step,p%2&&!S.hard?"tom":"snare",52-p,.1,.55+.4*p/step,"fill")}if(T.has("r")){i19===0&&add2(b0,"rise",60,n*4,.8,"fx");let st2=i19<n/2?8:16;for(let p=0;p<st2-(last?st2/4:0);p++)add2(b0+p*4/st2,"snare",60,.1,.3+.5*(i19+p/st2)/n,"fill")}if(T.has("b"))for(let p=0;p<8;p++)(S.brk?[0,3,4,6].includes(p)||i19%2&&p===7:p%2===1||S.hard)&&add2(b0+p/2,"bass",D2(cr2-14)<30?D2(cr2-7):D2(cr2-14),.42,.8,"bass");if(T.has("p")&&add2(b0,"pad",[tone(0),tone(1),tone(2),tone(4)].map(x=>D2(x)).join(),3.95,.75,"pad"),T.has("P")){for(let x of[tone(0)-7,tone(2)-7,tone(3)])add2(b0,"piano",D2(x),3,.7,"chord");for(let p=0;p<8;p++)add2(b0+p/2,"piano",D2(tone([0,2,3,4,5,4,3,2][p])),.6,.75,"lead")}if(T.has("a"))for(let p=0;p<16;p++)add2(b0+p/4,S.arpI,D2(tone(arpP[p]+(S.id==="glass"&&i19%2?1:0)),S.id==="token"?12:0),.24,p%4?.5:.65,"arp");for(let L2 of["A","B"])if(T.has(L2)){let m=P(S[L2][bar%4]);m.forEach((x,p)=>{if(x==null)return;let len2=1;for(;p+len2<16&&m[p+len2]==null;)len2++;let y=S.rel?cr2+x:x;add2(b0+p/4,S.leadI,D2(y,S.hard?12:(S.rel,0)),len2/4*.92,.9,"lead"),T.has("o")&&p%4===0&&add2(b0+p/4,S.leadI,D2(y-7),len2/4*.92,.5,"chord")})}if(T.has("s"))for(let p of S.hard?[.5,1.5,2.5,3.5]:[0,.75,1.5,2.5])last&&p>=3||add2(b0+p,"stab",[tone(0),tone(1),tone(2)].map(x=>D2(x+7)).join(),.22,.5,"stab");if(T.has("x"))for(let[q,p]of(S.hard?[0,.5,1,1.5,2,2.5,3]:i19%2?[2,2.5,3]:[2,3]).entries())add2(b0+p,"scr",60+q%2,.2,.7,"scr")}}let beats=bar*4;for(let e of ev)e.k.startsWith("pad")&&(e.k+=`|${f(sp2)}`);return add2(beats,S.kick,36,.3,1,"kick"),add2(beats,"crash",60,2,1,"crash"),ev.sort((a2,b)=>a2.b-b.b),{ev,beats,marks}}var DIFFS=[{id:"N",name:"NORMAL",c:"#5db8ff"},{id:"H",name:"HYPER",c:"#ffc21a"},{id:"A",name:"ANOTHER",c:"#ff4a2e"},{id:"X",name:"發狂",c:"#e8f0f4"}];function rng(s){return s=s>>>0||1,()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var PRI={crash:9,scr:9,lead:10,fill:8,snare:8,chord:6.5,stab:7,arp:6,kick:5,bass:4,hat:3},RULE={N:{use:["crash","lead","snare","fill"],chord:1,gap:.5,cap:4.4,jack:420,ln:1},H:{use:["crash","scr","lead","snare","fill","stab","arp","kick"],chord:2,gap:.25,cap:8.5,jack:260,ln:1},A:{use:["crash","scr","lead","snare","fill","stab","arp","kick","chord"],chord:3,gap:.125,cap:15,jack:165,ln:0},X:{use:Object.keys(PRI),chord:5,gap:.125,cap:29,jack:118,ln:0}},cache=new Map;function builtin(id2,d){let key=id2+d;if(cache.has(key))return cache.get(key);let S=SONGS.find(s=>s.id===id2),R=RULE[d];if(!S||!R)return null;let{ev,beats}=compose(S),ms2=6e4/S.bpm,lead=2e3,R0=rng(id2.length*97+d.charCodeAt(0)*31+S.bpm),ticks=new Map;for(let e of ev){let k=Math.round(e.b*48);(ticks.get(k)||ticks.set(k,[]).get(k)).push(e)}let notes=[],bgm=[],lastT=Array(8).fill(-1e9),busy=Array(8).fill(-1e9),recent=[],lastTick=-1e9,lastLane=4,mean=66,lnGate=-1e9;for(let k of[...ticks.keys()].sort((a2,b)=>a2-b)){let es2=ticks.get(k),b=k/48,t=lead+b*ms2,seen=new Set,cand=[];for(let e of es2)R.use.includes(e.tr)&&!seen.has(e.k)?(seen.add(e.k),cand.push(e)):bgm.push({t,s:e.k,v:e.v});for(cand.sort((x,y)=>PRI[y.tr]-PRI[x.tr]);recent.length&&recent[0]<t-1e3;)recent.shift();let strong=k%48===0,mid=k%24===0,room=Math.floor(R.cap*(S.heat||1)-recent.length),lim=R.chord;d==="N"&&(lim=strong&&k%192===0?2:1),d==="H"&&!mid&&(lim=1),d==="A"&&!mid&&(lim=2),d==="X"&&!mid&&(lim=strong?5:3),b-lastTick<R.gap-.01&&(lim=0),d==="H"&&!mid&&cand[0]&&cand[0].tr!=="lead"&&cand[0].tr!=="fill"&&(lim=0),lim=Math.min(lim,Math.max(0,room));let used=new Set,n=0;for(let e of cand){let lane=-1;if(n<lim)if(e.tr==="crash"||e.tr==="scr")t-lastT[0]>(d==="X"?140:d==="A"?180:500)&&busy[0]<t&&(lane=0);else{let pitched=["lead","arp","piano","chord"].includes(e.tr);pitched&&(mean+=(e.m-mean)*.16);let want=pitched?Math.max(1,Math.min(7,4+(e.m-mean)*.3)):1+R0()*7,best=1e9;for(let l=1;l<=7;l++){if(used.has(l)||busy[l]>t-60)continue;let c2=Math.abs(l-want)*(d==="X"?.55:.9)+R0()*2.6,g=t-lastT[l];g<R.jack&&(c2+=6+(R.jack-g)*.12),d==="N"&&used.size&&Math.abs(l-lastLane)<2&&(c2+=3),used.has(0)&&d!=="X"&&l<3&&(c2+=6),c2<best&&(best=c2,lane=l)}best>14&&(lane=-1)}if(lane<0){bgm.push({t,s:e.k,v:e.v});continue}used.add(lane),n++,recent.push(t);let len2=0;R.ln&&e.tr==="lead"&&e.d>=.65&&strong&&t-lnGate>ms2*7&&(len2=Math.round(e.d*ms2),busy[lane]=t+len2+120,lnGate=t),lastT[lane]=t+len2,lane&&(lastLane=lane),notes.push({t,y:b,lane,len:len2,y2:b+len2/ms2,s:e.k,v:e.v})}n&&(lastTick=b)}let bars=[];for(let b=0;b<=beats;b+=4)bars.push(b);let c=finish({id:id2,d,title:S.title,sub:S.sub,artist:"原創曲",genre:S.genre,hue:S.hue,notes,bgm,bars,timing:[{t:lead,y:0,bpm:S.bpm}],rank:3,bpm:S.bpm});return cache.set(key,c),c}function finish(c){c.notes.sort((a2,b)=>a2.t-b.t||a2.lane-b.lane),c.notes.forEach((n,i19)=>n.i=i19),c.bgm.sort((a2,b)=>a2.t-b.t);let N2=c.notes.length;c.total=c.total||160+(N2+Math.max(0,Math.min(200,N2-400)))*.16,c.end=Math.max(0,...c.notes.map(n=>n.t+n.len),...c.bgm.slice(-1).map(n=>n.t)),c.dur=c.end+1800;let j=0,w=[];for(let i19=0;i19<N2;i19++){for(;c.notes[i19].t-c.notes[j].t>1e3;)j++;w.push(i19-j+1)}return w.sort((a2,b)=>a2-b),c.peak=w[Math.floor(w.length*.97)]||0,c.nps=N2/Math.max(1,(c.end-(c.notes[0]?.t||0))/1e3),c.level=c.level||autoLevel(c),c}function autoLevel(c){let p=(c.peak+c.nps*1.25)/2;return c.d==="X"?"★"+Math.max(1,Math.round((p-10)*.95)):"☆"+Math.max(1,Math.min(12,Math.round(p*.72+1)))}function yAt(c,t){let T=c.timing,lo2=0,hi2=T.length-1;for(;lo2<hi2;){let m=lo2+hi2+1>>1;T[m].t<=t?lo2=m:hi2=m-1}let s=T[lo2],v=s.y+(t-s.t)*s.bpm/6e4,nx=T[lo2+1];return nx?Math.min(v,nx.y):v}var RANDS=["OFF","MIRROR","RANDOM","R-RANDOM","S-RANDOM"];function shuffle(c,mode,sd2){if(!mode||mode==="OFF")return c;let r=rng(sd2),map=[0,1,2,3,4,5,6,7];if(mode==="MIRROR"&&(map=[0,7,6,5,4,3,2,1]),mode==="R-RANDOM"){let k=1+Math.floor(r()*6),f=r()<.5;map=map.map(l=>l?((f?7-l:l-1)+k)%7+1:0)}if(mode==="RANDOM")for(let i19=7;i19>1;i19--){let j=1+Math.floor(r()*i19);[map[i19],map[j]]=[map[j],map[i19]]}let notes=c.notes.map(n=>({...n,lane:map[n.lane]}));if(mode==="S-RANDOM"){let last=Array(8).fill(-1e9);for(let n of notes){if(!n.lane)continue;let o=[1,2,3,4,5,6,7].filter(l2=>last[l2]<n.t-1),far=o.filter(l2=>last[l2]<n.t-110),p=far.length?far:o,l=p.length?p[Math.floor(r()*p.length)]:n.lane;n.lane=l,last[l]=Math.max(last[l],n.t+n.len)}}return{...c,notes}}function kit(SR2){let TAU=Math.PI*2,hz=m=>440*2**((m-69)/12),seed=7,rnd=()=>(seed=seed*16807%2147483647)/10737418235e-1-1,buf=d=>new Float32Array(Math.max(64,Math.ceil(d*SR2))),tanh=Math.tanh;function saw(ph,dt){let v=2*ph-1;if(ph<dt){let x=ph/dt;v-=x+x-x*x-1}else if(ph>1-dt){let x=(ph-1)/dt;v-=x*x+x+x+1}return v}function svf(){let lo2=0,bd2=0;return(x,fc2,q,mode=0)=>{let f=2*Math.sin(Math.PI*Math.min(fc2,9e3)/(SR2*2)),hi2;for(let i19=0;i19<2;i19++)lo2+=f*bd2,hi2=x-lo2-q*bd2,bd2+=f*hi2;return mode===0?lo2:mode===1?hi2:bd2}}let fade=(a2,n=200)=>{for(let i19=0;i19<n&&i19<a2.length;i19++)a2[a2.length-1-i19]*=i19/n;return a2},peak=(a2,p)=>{let m=1e-6;for(let v of a2)m=Math.max(m,Math.abs(v));let k=p/m;for(let i19=0;i19<a2.length;i19++)a2[i19]*=k;return a2},I={kick(){let a2=buf(.32),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p+=(47+190*Math.exp(-t*38))/SR2,a2[i19]=tanh(1.7*Math.sin(TAU*p)*Math.exp(-t*9))+(t<.004?rnd()*.4:0)}return peak(fade(a2),.95)},hkick(){let a2=buf(.3),p=0,f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p+=(52+330*Math.exp(-t*30))/SR2;let x=tanh(5.5*Math.sin(TAU*p)*Math.exp(-t*6));a2[i19]=f(x,2600,1.1)*Math.exp(-t*5)}return peak(fade(a2,900),.95)},snare(){let a2=buf(.24),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=f(rnd(),1500,1,1)*Math.exp(-t*19)*.8+Math.sin(TAU*(188*t+1.6*(1-Math.exp(-t*60))))*Math.exp(-t*24)*.75}return peak(fade(a2),.72)},clap(){let a2=buf(.26),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,e=Math.exp(-Math.max(0,t-.026)*20);t<.026&&(e=Math.exp(-(t%.0088)*260)),a2[i19]=f(rnd(),1500,.55,2)*e}return peak(fade(a2),.62)},hat(){let a2=buf(.07),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=f(rnd(),8200,1,1)*Math.exp(-t*75)}return peak(fade(a2),.3)},ohat(){let a2=buf(.22),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=f(rnd(),7200,1,1)*Math.exp(-t*15)}return peak(fade(a2),.3)},crash(){let a2=buf(1.7),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,m=0;for(let h of[317,421,563,797])m+=Math.sign(Math.sin(TAU*h*7.3*t));a2[i19]=f(rnd()+m*.16,4200,1,1)*(Math.exp(-t*3)+.5*Math.exp(-t*14))}return peak(fade(a2,4e3),.42)},tom(m){let a2=buf(.28),f0=hz(m),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p+=f0*(1+1.2*Math.exp(-t*32))/SR2,a2[i19]=Math.sin(TAU*p)*Math.exp(-t*11)+rnd()*.1*Math.exp(-t*60)}return peak(fade(a2),.7)},scr(m){let a2=buf(.17),f=svf(),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2/.17,up2=m%2?t:1-t,fr2=260+1500*up2*Math.sin(Math.PI*t);p=(p+fr2/SR2)%1,a2[i19]=f(saw(p,.01)*.6+rnd()*.7,500+3600*up2,.4,2)*Math.sin(Math.PI*t)}return peak(fade(a2),.55)},rise(m,d){let a2=buf(d),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/a2.length;a2[i19]=f(rnd(),400+7500*t*t,.35,2)*t*t}return peak(fade(a2),.32)},bass(m,d){let a2=buf(d+.05),f=svf(),f0=hz(m),dt=f0/SR2,p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p=(p+dt)%1;let g=t<d?1:Math.exp(-(t-d)*90);a2[i19]=tanh(1.4*f(saw(p,dt),140+1500*Math.exp(-t*13),.55)+.7*Math.sin(TAU*p))*g*Math.min(1,t*400)}return peak(fade(a2),.62)},acid(m,d){let a2=buf(d+.04),f=svf(),dt=hz(m)/SR2,p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p=(p+dt)%1,a2[i19]=tanh(2.4*f(saw(p,dt),260+4200*Math.exp(-t*17),.16))*(t<d?1:Math.exp(-(t-d)*120))*Math.exp(-t*3)}return peak(fade(a2),.46)},lead(m,d){let a2=buf(d+.22),hp2=svf(),lp2=svf(),f0=hz(m),D2=[-.011,-.005,0,.0055,.0115],P3=[.1,.37,.62,.81,.23];for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,s=0;for(let k=0;k<5;k++){let dt=f0*(1+D2[k])/SR2;P3[k]=(P3[k]+dt)%1,s+=saw(P3[k],dt)}s=lp2(hp2(s,f0*.8,1,1),2600+5200*Math.exp(-t*7),.7),a2[i19]=s*Math.min(1,t*260)*(.62+.38*Math.exp(-t*9))*(t<d?1:Math.exp(-(t-d)*20))}return peak(fade(a2),.5)},pluck(m,d){let a2=buf(Math.max(.3,d)),f=svf(),f0=hz(m),p=0,q=.4;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,dt=f0/SR2;p=(p+dt)%1,q=(q+dt*1.006)%1,a2[i19]=f(saw(p,dt)+saw(q,dt),350+6200*Math.exp(-t*21),.5)*Math.exp(-t*8.5)*Math.min(1,t*900)}return peak(fade(a2),.42)},chip(m,d){let a2=buf(d+.05),f0=hz(m),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,dt=f0*(1+.004*Math.sin(TAU*6*t)*Math.min(1,t*6))/SR2;p=(p+dt)%1;let s=saw(p,dt)-saw((p+.25)%1,dt);a2[i19]=s*(.55+.45*Math.exp(-t*14))*(t<d?1:Math.exp(-(t-d)*90))*Math.min(1,t*700)}return peak(fade(a2),.36)},arp(m,d){let a2=buf(.2),f0=hz(m),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,dt=f0/SR2;p=(p+dt)%1,a2[i19]=(saw(p,dt)-saw((p+.5)%1,dt))*Math.exp(-t*19)*Math.min(1,t*900)}return peak(fade(a2),.27)},piano(m,d){let a2=buf(Math.min(2.2,d+.5)),f0=hz(m),n=Math.min(9,Math.floor(9e3/f0)),part=[];for(let k=1;k<=n;k++)for(let u of[1,1.0009])part.push({w:TAU*k*f0*u*Math.sqrt(1+35e-5*k*k)/SR2,g:1/k**1.35*(k%7?1:.3),d:(1.5+.55*k)*(f0/262)**.45});for(let{w,g,d:dc2}of part){let co2=2*Math.cos(w),y1=Math.sin(-w),y2=Math.sin(-2*w),e=g,de=Math.exp(-dc2/SR2);for(let i19=0;i19<a2.length;i19++){let y=co2*y1-y2;y2=y1,y1=y,a2[i19]+=y*e,e*=de}}for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=(a2[i19]+rnd()*.25*Math.exp(-t*160))*Math.min(1,t*1500)*(t<d?1:Math.exp(-(t-d)*9))}return peak(fade(a2,800),.6)},bell(m,d){let a2=buf(1.1),f0=hz(m);for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=Math.sin(TAU*f0*t+2.6*Math.exp(-t*7)*Math.sin(TAU*f0*3.01*t))*Math.exp(-t*4.4)}return peak(fade(a2,800),.4)}};function pad(ms2,d,beat){let L2=buf(d+.3),R=buf(d+.3),fl2=svf(),fr2=svf(),v=[];for(let m of ms2)for(let[c,pan]of[[-.006,.15],[.006,.85],[0,.5]])v.push({p:Math.abs(rnd()),dt:hz(m)*(1+c)/SR2,pan});for(let i19=0;i19<L2.length;i19++){let t=i19/SR2,l=0,r=0;for(let o of v){o.p=(o.p+o.dt)%1;let s=saw(o.p,o.dt);l+=s*(1-o.pan),r+=s*o.pan}let e=Math.min(1,t*9)*(t<d?1:Math.exp(-(t-d)*16))*(beat?.22+.78*Math.min(1,t%beat/beat*1.7):1);L2[i19]=fl2(l,2100,.9)*e,R[i19]=fr2(r,2100,.9)*e}let k=.3/Math.max(...[L2,R].map(a2=>a2.reduce((m,x)=>Math.max(m,Math.abs(x)),1e-6)));for(let i19=0;i19<L2.length;i19++)L2[i19]*=k,R[i19]*=k;return[fade(L2),fade(R)]}function render2(key){let[n,m,d,b]=key.split("|");if(seed=7+[...key].reduce((a2,c)=>a2+c.charCodeAt(0),0),n==="pad")return pad(m.split(",").map(Number),+d,+b);if(n==="stab"){let ps2=m.split(",").map(x=>I.lead(+x,+d)),o=new Float32Array(ps2[0].length);for(let p of ps2)for(let i19=0;i19<o.length;i19++)o[i19]+=p[i19]||0;return[peak(o,.5)]}return[I[n](+m||60,+d||.1)]}return render2}var render=kit(44100);var WIN=[[8,24,40,200],[15,30,60,200],[18,40,100,200],[21,60,120,200]],JN=["PGREAT","GREAT","GOOD","BAD","POOR","POOR"],JC=["#dff6ff","#ffd23a","#7fe08a","#c58cff","#ff5a4a","#ff5a4a"],GAUGES={EASY:{s:20,clear:80,d:g=>[1.2*g,1.2*g,.6*g,-3.2,-4.8,-1.6]},GROOVE:{s:20,clear:80,d:g=>[g,g,g/2,-4,-6,-2]},HARD:{s:100,clear:0,hard:1,d:()=>[.1,.1,.05,-6,-10,-2]},EXHARD:{s:100,clear:0,hard:1,d:()=>[.1,.1,0,-12,-20,-4]}},Session=class{constructor(chart,o={}){this.c=chart,this.o=o,this.n=chart.notes.length,this.win=WIN[Math.max(0,Math.min(3,chart.rank))],this.j=new Int8Array(this.n).fill(-1),this.cnt=[0,0,0,0,0,0],this.ex=0,this.combo=0,this.max=0,this.fast=0,this.slow=0,this.gn=o.gauge||"GROOVE",this.G=GAUGES[this.gn],this.gd=this.G.d(chart.total/Math.max(1,this.n)),this.g=this.G.s,this.hist=[],this.lane=Array.from({length:8},()=>[]),chart.notes.forEach(n=>this.lane[n.lane].push(n)),this.ptr=Array(8).fill(0),this.hold=Array(8).fill(null),this.down=Array(8).fill(!1),this.kt=Array(8).fill(-1e9),this.ht=Array(8).fill(-1e9),this.hj=Array(8).fill(0),this.last=null,this.done=0,this.failed=!1,this.draw0=0,this.log=[],this.missPtr=0}add(n,j,dt,t){if(n){if(this.j[n.i]>=0)return;this.j[n.i]=j,this.done++}this.cnt[j]++,j<2&&(this.ex+=2-j),j<3?(this.combo++,this.max=Math.max(this.max,this.combo)):j<5&&(this.combo=0),j&&j<4&&(dt<0?this.fast++:this.slow++);let d=this.gd[j];this.G.hard&&d<0&&this.g<32&&this.gn==="HARD"&&(d*=.6),this.g=Math.max(this.G.hard?0:2,Math.min(100,this.g+d)),this.G.hard&&this.g<=0&&(this.failed=!0),n&&j<4&&(this.ht[n.lane]=t,this.hj[n.lane]=j),this.last={j,dt,t},n&&(this.log.push([n.i,j,t,dt]),this.log.length>160&&this.log.splice(0,60))}press(l,t){this.down[l]=!0,this.kt[l]=t;let L2=this.lane[l],B=this.win[3],p=this.ptr[l];for(;p<L2.length&&(this.j[L2[p].i]>=0||L2[p].t<t-B);)p++;this.ptr[l]=p;let a2=L2[p];if(!a2)return L2[L2.length-1]||null;for(let q=p+1;q<L2.length&&a2.t<t-this.win[2];q++)if(!(this.j[L2[q].i]>=0))if(Math.abs(L2[q].t-t)<=this.win[2])a2=L2[q];else break;let dt=t-a2.t,ad2=Math.abs(dt);if(ad2>B)return a2.t-t<1e3&&!this.hold[l]&&this.add(null,5,0,t),a2;let j=ad2<=this.win[0]?0:ad2<=this.win[1]?1:ad2<=this.win[2]?2:3;return a2.len&&j<3?(this.hold[l]={n:a2,j,dt},this.ht[l]=t,this.hj[l]=j):this.add(a2,j,dt,t),a2}release(l,t){this.down[l]=!1;let h=this.hold[l];if(!h)return;this.hold[l]=null;let e=h.n.t+h.n.len;this.add(h.n,t<e-150?3:h.j,h.dt,t)}update(t){for(let l=0;l<8;l++){let h=this.hold[l];h&&(t>=h.n.t+h.n.len?(this.hold[l]=null,this.add(h.n,h.j,h.dt,t)):this.ht[l]=t)}let N2=this.c.notes,p=this.missPtr;for(let i19=p;i19<N2.length&&N2[i19].t<t-this.win[3];i19++){let n=N2[i19];this.j[i19]<0&&this.hold[n.lane]?.n!==n&&this.add(n,4,0,t),i19===this.missPtr&&this.j[i19]>=0&&this.missPtr++}this.sample(t)}sample(t){(!this.ls||t-this.ls>500)&&(this.ls=t,this.hist.push(this.g))}get rate(){return this.done?this.ex/(2*this.done):0}get final(){return this.n?this.ex/(2*this.n):0}get clear(){return!this.failed&&this.done>=this.n&&this.g>=this.G.clear}get fc(){return this.cnt[3]+this.cnt[4]===0}},DJ=r=>r>=8/9?"AAA":r>=7/9?"AA":r>=6/9?"A":r>=5/9?"B":r>=4/9?"C":r>=3/9?"D":r>=2/9?"E":"F";function simulate(c,skill,seed){let r=rng(seed),ga2=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.283*r()),w=WIN[Math.min(3,c.rank)],ev=[],j=0;for(let n of c.notes){for(;c.notes[j].t<n.t-1e3;)j++;let den=n.i-j+1,strain=Math.max(0,den/skill-.55);if(r()<strain*strain*.16){ev.push([n,4,0,n.t+w[3]]);continue}let dt=ga2()*(9+20*strain+(skill>90?-9:0)),a2=Math.abs(dt),q=a2<=w[0]?0:a2<=w[1]?1:a2<=w[2]?2:3;ev.push([n,q,dt,n.t+dt])}return ev.sort((a2,b)=>a2[3]-b[3])}var A={ctx:null,k:0};function audioInit(){if(A.ctx)return A.ctx.resume?.()?.catch?.(()=>{}),!0;let C=window.AudioContext||window.webkitAudioContext,x;try{x=new C({latencyHint:"interactive"}),A.master=x.createGain(),A.rev=x.createGain()}catch(e){return A.err=e,A.ctx=null,!1}A.ctx=x,A.master.gain.value=.5,A.rev.gain.value=.1;try{let lim=x.createDynamicsCompressor();lim.threshold.value=-9,lim.ratio.value=8,lim.attack.value=.002,lim.release.value=.12,A.master.connect(lim).connect(x.destination)}catch(e){A.err=e,A.master.connect(x.destination)}try{let R=x.sampleRate,ir2=x.createBuffer(2,Math.round(R*1.3),R);for(let c=0;c<2;c++){let d=ir2.getChannelData(c);for(let i19=0;i19<d.length;i19++)d[i19]=(Math.random()*2-1)*(1-i19/d.length)**3.2}let cv2=x.createConvolver();cv2.buffer=ir2,A.rev.connect(cv2).connect(A.master)}catch(e){A.err=e}try{let s=x.createBufferSource();s.buffer=x.createBuffer(1,1,44100),s.connect(x.destination),s.start(),x.resume()?.catch?.(()=>{})}catch(e){A.err=e}return A.k=x.currentTime-performance.now()/1e3,clock(),!0}function clock(){if(!A.ctx)return;let k=A.ctx.currentTime-performance.now()/1e3;Math.abs(k-A.k)>.12||A.ctx.state!=="running"?A.k=k:A.k=k>A.k?k:A.k+(k-A.k)*.01}var now=()=>performance.now()/1e3+A.k,latency=()=>A.ctx?.outputLatency||A.ctx?.baseLatency||0,wk=null,asked=new Map,fail=()=>{wk=!1;for(let L2 of asked.values())for(let f of L2)f(null);asked.clear()};function make(k){if(wk===null)try{let u=URL.createObjectURL(new Blob([`const r=(${kit})(${44100});onmessage=e=>{let c=null;try{c=r(e.data)}catch{}postMessage({k:e.data,c},c?c.map(x=>x.buffer):[])}`],{type:"text/javascript"}));wk=new Worker(u),wk.onmessage=e=>{let L2=asked.get(e.data.k)||[];asked.delete(e.data.k),wk.ok=1;for(let f of L2)f(e.data.c)},wk.onerror=e=>{e.preventDefault?.(),fail()},setTimeout(()=>{wk&&!wk.ok&&asked.size&&(wk.terminate(),fail())},9e3)}catch{wk=!1}return wk?new Promise(r=>{let L2=asked.get(k);if(L2)return L2.push(r);asked.set(k,[r]),wk.postMessage(k)}):Promise.resolve(null)}var Bank=class{constructor(){this.m=new Map,this.size=0,this.max=matchMedia("(pointer:coarse)").matches?6e7:2e8}add(k,c){let b=A.ctx.createBuffer(c.length,c[0].length,44100);return c.forEach((d,i19)=>b.copyToChannel(d,i19)),this.m.set(k,b),this.size+=c.length*c[0].length*4,b}get(k){return this.m.get(k)||this.add(k,render(k))}async load(keys,prog=()=>{}){if(!A.ctx)return prog(1);keys=[...new Set(keys)];for(let k of keys){let b=this.m.get(k);b&&(this.m.delete(k),this.m.set(k,b))}let need=keys.filter(k=>!this.m.has(k)),n=need.length,i19=0,done=0;if(n)for(let[k,b]of this.m){if(this.size<this.max)break;this.m.delete(k),this.size-=b.length*b.numberOfChannels*4}await Promise.all([0,1,2].map(async()=>{for(;i19<n;){let k=need[i19++],c=await make(k);this.m.has(k)||(c?this.add(k,c):(this.get(k),await new Promise(r=>document.hidden?setTimeout(r):requestAnimationFrame(()=>setTimeout(r))))),prog(++done/n)}})),prog(1)}},Player=class{constructor(sess,bank,out,startAt){this.s=sess,this.bank=bank,this.out=out,this.t0=startAt,this.bp=0,this.kp=0,this.live=new Set,this.on=!0}time(perf){return((perf===void 0?now():perf/1e3+A.k)-this.t0)*1e3}shot(k,v,when){if(!A.ctx)return;let b=this.bank.get(k);if(!b)return;let x=A.ctx,s=x.createBufferSource(),g=x.createGain();s.buffer=b,g.gain.value=v*.55,s.connect(g).connect(this.out);let w=Math.max(x.currentTime,when);s.start(w),this.live.add(s),s.onended=()=>{this.live.delete(s),s.disconnect(),g.disconnect()}}seek(t){let B=this.s.c.bgm,p=0;for(;p<B.length&&B[p].t<t-30;)p++;this.bp=p}pump(ahead=.16){let t=this.time()+ahead*1e3,B=this.s.c.bgm;for(;this.bp<B.length&&B[this.bp].t<=t;){let e=B[this.bp++];this.on&&this.shot(e.s,e.v,this.t0+e.t/1e3)}}stop(){for(let s of this.live)try{s.stop()}catch{}this.live.clear()}},Replay=class{constructor(sess,ev){this.s=sess,this.ev=ev||[],this.p=0,this.q=0,this.snap=[]}push(e){let i19=this.ev.length;for(;i19>0&&this.ev[i19-1][3]>e[3];)i19--;this.ev.splice(i19,0,e),i19<this.p&&(this.p=i19),i19<this.q&&(this.q=i19)}sound(t,pl2){for(;this.q<this.ev.length&&this.ev[this.q][3]<=t+160;){let e=this.ev[this.q++];pl2&&pl2.on&&e[1]<4&&e[3]>t-60&&e[0].s&&!e[0].snd&&pl2.shot(e[0].s,e[0].v,pl2.t0+e[3]/1e3)}}update(t){let s=this.s;for(let l=0;l<8;l++)s.down[l]=s.hold[l]?t<s.hold[l].e:t-s.kt[l]<75;for(let l=0;l<8;l++)s.hold[l]&&(t>=s.hold[l].e?s.hold[l]=null:s.ht[l]=t);for(;this.p<this.ev.length&&this.ev[this.p][3]<=t;){let e=this.ev[this.p++],n=e[0];s.j[n.i]>=0||(s.add(n,e[1],e[2],e[3]),e[1]<4&&(s.kt[n.lane]=e[3],s.down[n.lane]=!0,n.len&&(s.hold[n.lane]={n,e:n.t+n.len})))}for(;this.snap.length&&this.snap[0].p<=t;){let q=this.snap.shift();s.ex=q.x,s.combo=q.c,s.g=q.g,s.max=Math.max(s.max,q.m||q.c)}s.sample(t)}},NC=["#ff4a2e","#eef4f7","#2f8fff","#eef4f7","#2f8fff","#eef4f7","#2f8fff","#eef4f7"],ND=["#a01c0c","#9fb2bd","#0f4a9c","#9fb2bd","#0f4a9c","#9fb2bd","#0f4a9c","#9fb2bd"],LW=[1.75,1.08,.9,1.08,.9,1.08,.9,1.08],LS=LW.reduce((a2,b)=>a2+b),acc=0,LX=LW.map(w=>{let x=acc/LS;return acc+=w,x}),LX2=LX.map((x,l)=>l?x-LX[1]:1-LX[1]),laneX=(l,side)=>(side===2?LX2:LX)[l],laneW=l=>LW[l]/LS,laneAt=(u,side)=>{for(let l=0;l<8;l++){let a2=laneX(l,side);if(u>=a2&&u<a2+laneW(l))return l}return side===2?0:7};function drawField(g,x,y,w,h,s,t,o={}){let c=s.c,u=w/300,jy=y+h*(o.jy||.87),vis=o.vis||520,hm2=6e4/c.bpm,ppb=(jy-y)*hm2/vis,Y=yAt(c,t),lx=l=>x+laneX(l,o.side)*w,lw=l=>LW[l]/LS*w;g.save(),g.beginPath(),g.rect(x,y,w,h),g.clip(),g.fillStyle="#07090b",g.fillRect(x,y,w,h);for(let l=0;l<8;l++)g.fillStyle=l?l%2?"#0e1216":"#0a0d10":"#17100f",g.fillRect(lx(l),y,lw(l),h);for(let l=0;l<8;l++){let k=s.down[l]?1:Math.max(0,1-(t-s.kt[l])/130);if(k>0){let gr2=g.createLinearGradient(0,jy,0,jy-h*.5),a2=Math.round(k*120).toString(16).padStart(2,"0");gr2.addColorStop(0,NC[l]+a2),gr2.addColorStop(1,NC[l]+"00"),g.fillStyle=gr2,g.fillRect(lx(l),jy-h*.5,lw(l),h*.5)}}g.fillStyle="#ffffff14";for(let l=0;l<8;l++)lx(l)>x+1&&g.fillRect(lx(l),y,1,h);g.fillStyle="#ffffff30";for(let b of c.bars){let py=jy-(b-Y)*ppb;if(py<y)break;py<=jy&&g.fillRect(x,py,w,1)}g.fillStyle="#ff4a2e",g.fillRect(x,jy-2*u,w,3*u);let N2=c.notes,nh2=Math.max(4,8.5*u),i19=s.draw0;for(;i19<N2.length&&(s.j[i19]>=0||N2[i19].t+N2[i19].len<t-400);)i19++;for(s.draw0=i19;i19<N2.length;i19++){let n=N2[i19],py=jy-(n.y-Y)*ppb;if(py<y-4&&n.t>t){if(o.unsorted)continue;break}let hd2=s.hold[n.lane]?.n===n;if(s.j[n.i]>=0&&!hd2)continue;py>jy&&(py=jy);let X=lx(n.lane)+1,W2=lw(n.lane)-2;if(n.len){let e=Math.max(y,jy-(n.y2-Y)*ppb);e<jy&&(g.fillStyle=hd2?"#ffe9a8":NC[n.lane]+"a0",g.fillRect(X+W2*.1,e,W2*.8,py-e),g.fillStyle=NC[n.lane],g.fillRect(X,e-nh2*.5,W2,nh2*.5))}n.t<t-210&&!hd2||(g.fillStyle=ND[n.lane],g.fillRect(X,py-nh2,W2,nh2),g.fillStyle=NC[n.lane],g.fillRect(X,py-nh2,W2,nh2*.68),g.fillStyle="#ffffff90",g.fillRect(X,py-nh2,W2,Math.max(1,nh2*.14)))}if(o.sud){let sh2=(jy-y)*o.sud;g.fillStyle="#15191d",g.fillRect(x,y,w,sh2),g.fillStyle="#ff4a2e",g.fillRect(x,y+sh2-2,w,2),o.big&&(g.fillStyle="#7fe08a",g.font=`600 ${14*u}px ${F}`,g.textAlign="center",g.fillText("綠數字 "+Math.round(vis*(1-o.sud)*.6),x+w/2,y+sh2-12*u))}g.globalCompositeOperation="lighter";for(let l=0;l<8;l++){let k=(t-s.ht[l])/190;if(k>=0&&k<1){let cx=lx(l)+lw(l)/2,r=lw(l)*(.55+k*.75),a2=1-k,col=s.hj[l]?"#ffb02a":"#9fe4ff",gr2=g.createRadialGradient(cx,jy,0,cx,jy,r);gr2.addColorStop(0,"#ffffff"+Math.round(a2*230).toString(16).padStart(2,"0")),gr2.addColorStop(.35,col+Math.round(a2*150).toString(16).padStart(2,"0")),gr2.addColorStop(1,col+"00"),g.fillStyle=gr2,g.fillRect(cx-r,jy-r,2*r,2*r),g.strokeStyle=col+Math.round(a2*160).toString(16).padStart(2,"0"),g.lineWidth=2*u*a2,g.beginPath(),g.arc(cx,jy,r*.8,0,7),g.stroke()}}g.globalCompositeOperation="source-over";let kh2=y+h-jy;g.fillStyle="#101417",g.fillRect(x,jy+u,w,kh2);for(let l=0;l<8;l++){let X=lx(l)+2,W2=lw(l)-4,d=s.down[l];if(l){g.fillStyle=d?l%2?"#fff":"#58aaff":l%2?"#aab7bf":"#1d3350";let H=kh2*(l%2,.5),Yk=jy+kh2*(l%2?.4:.1);g.fillRect(X,Yk+(d?2:0),W2,H)}else{let r=Math.min(W2/2,kh2*.42),cx=X+W2/2,cy=jy+kh2*.5;g.fillStyle=d?"#ff4a2e":"#262b30",g.beginPath(),g.arc(cx,cy,r,0,7),g.fill(),g.strokeStyle="#59626a",g.lineWidth=u,g.stroke(),g.fillStyle="#0c0f11",g.beginPath(),g.arc(cx,cy,r*.3,0,7),g.fill()}}if(s.last&&t-s.last.t<700&&t>=s.last.t-50){let L2=s.last,age=(t-L2.t)/700,fy=jy-h*.24,sc2=1+Math.max(0,.16-age)*1.2;g.save(),g.translate(x+w/2,fy),g.scale(sc2,sc2),g.globalAlpha=Math.min(1,(1-age)*3),g.textAlign="center",g.font=`700 ${31*u}px ${F}`;let tx=JN[L2.j]+(L2.j<3&&s.combo?" "+s.combo:"");g.lineWidth=5*u,g.strokeStyle="#000b",g.strokeText(tx,0,0),g.fillStyle=L2.j===0&&Math.floor(t/45)%2?"#8fe0ff":JC[L2.j],g.fillText(tx,0,0),o.fs&&L2.j&&L2.j<4&&(g.font=`600 ${14*u}px ${F}`,g.fillStyle=L2.dt<0?"#5db8ff":"#ff8a5a",g.fillText(`${L2.dt<0?"FAST":"SLOW"} ${Math.abs(Math.round(L2.dt))}`,0,-34*u)),g.restore()}g.restore()}function drawGauge(g,x,y,w,h,s){let v=Math.round(s.g/2),cl3=s.G.hard?0:s.G.clear/2,gap=w/50;for(let i19=0;i19<50;i19++){let on2=i19<v,hi2=i19>=cl3;g.fillStyle=on2?s.G.hard?s.gn==="EXHARD"?"#ffc21a":"#ff4a2e":hi2?"#ff4a2e":"#3fb6ff":hi2&&!s.G.hard?"#3a1712":"#16222b",g.fillRect(x+i19*gap,y+(hi2&&!s.G.hard?0:h*.22),Math.max(1,gap-1.4),h*(hi2&&!s.G.hard?1:.78))}}function fit(g,tx,x,y,max){let s=tr(String(tx));if(g.measureText(s).width>max){for(;s.length>1&&g.measureText(s+"…").width>max;)s=s.slice(0,-1);s+="…"}g.fillText(s,x,y)}function drawCab(g,W2,H,v,t){g.fillStyle="#05070a",g.fillRect(0,0,W2,H);let s=v.s,c=s.c,fw=W2*.37,R2=v.side===2;drawField(g,R2?W2-fw:0,0,fw,H,s,t,{vis:560,jy:.9,unsorted:c.id==="live",side:v.side});let x=R2?W2*.03:fw+W2*.035,w=W2-fw-W2*.065;g.textAlign="left";let Y=yAt(c,Math.max(0,t)),pulse=1-(Y%1+1)%1;g.save(),g.beginPath(),g.rect(R2?0:fw,0,W2-fw,H),g.clip(),g.translate((R2?0:fw)+(W2-fw)*(R2?.38:.62),H*.5),g.strokeStyle=c.hue;for(let i19=0;i19<9;i19++){g.globalAlpha=(.12+.5*pulse*pulse)*(1-i19/10),g.lineWidth=2+5*pulse,g.beginPath();let r=16+i19*23+pulse*12,a2=Y*.12*(i19%2?1:-1)+i19*.5;g.arc(0,0,r,a2,a2+2.1+1.5*Math.sin(Y*.2+i19)),g.stroke()}g.restore(),g.fillStyle=c.hue,g.font=`700 ${W2*.044}px ${F}`,fit(g,c.title,x,H*.11,w),g.fillStyle="#c9d4da",g.font=`500 ${W2*.024}px ${F}`,fit(g,`${c.dn||""} ${c.level||""}　BPM ${Math.round(c.bpm)}`,x,H*.175,w),g.fillStyle="#fff",g.font=`700 ${W2*.06}px ${F}`,g.fillText(String(s.ex).padStart(4,"0"),x,H*.73),g.fillStyle="#9db0ba",g.font=`500 ${W2*.024}px ${F}`,g.fillText("EX SCORE",x,H*.61),g.textAlign="right",g.fillText("MAX COMBO",x+w,H*.61),g.fillStyle="#fff",g.font=`700 ${W2*.06}px ${F}`,g.fillText(s.max,x+w,H*.73),g.textAlign="left",drawGauge(g,x,H*.8,w*.82,H*.07,s),g.fillStyle="#fff",g.font=`600 ${W2*.03}px ${F}`,g.textAlign="right",g.fillText(Math.floor(s.g)+"%",x+w,H*.866),g.textAlign="left",g.fillStyle="#ffffff22",g.fillRect(x,H*.93,w,3),g.fillStyle=c.hue,g.fillRect(x,H*.93,w*Math.max(0,Math.min(1,t/c.dur)),3),g.fillStyle="#e6edf0",g.font=`600 ${W2*.028}px ${F}`,fit(g,v.name,x,H*.985,w)}var now2=()=>performance.now(),nap=(ms2=0)=>new Promise(r=>setTimeout(r,ms2)),un64=s=>{if(typeof s!="string")return s;let t=atob(s),a2=new Uint8Array(t.length);for(let i19=0;i19<a2.length;i19++)a2[i19]=t.charCodeAt(i19);return a2.buffer},unz=({h,n,z})=>{let s=new Uint8Array(un64(z)),b=new ArrayBuffer(n),o=0,w16=(T,at,nv,c,step)=>{let a2=new T(b,at,nv*step);for(let k=0;k<c;k++){let v=0;for(let i19=0;i19<nv;i19++){let d=s[o+i19]|s[o+nv+i19]<<8;v=v+(d>>1^-(d&1))&65535,a2[i19*step+k]=v}o+=nv*2}},w8=(at,nv,c)=>{let a2=new Uint8Array(b,at,nv*4);for(let k=0;k<c;k++){let v=0;for(let i19=0;i19<nv;i19++)v=v+s[o+i19]&255,a2[i19*4+k]=v;o+=nv}};for(let e of h.g){let N2=e.ni,a2=new(e.w===4?Uint32Array:Uint16Array)(b,e.i,N2),hi2=0;for(let i19=0;i19<N2;i19++){let v=hi2-(s[o+i19]|s[o+N2+i19]<<8|s[o+2*N2+i19]<<16);a2[i19]=v,v===hi2&&hi2++}o+=N2*3,w16(Uint16Array,e.p,e.nv,3,4),e.nw!==void 0&&w8(e.nw,e.nv,4),e.c!==void 0&&w8(e.c,e.nv,3),e.u!==void 0&&w16(Int16Array,e.u,e.nv,2,2),e.l!==void 0&&w16(Uint16Array,e.l,e.nv,2,2)}return{h,b}},PL=[1,2,1,1,2,3];function walk(s,o,[m,c,st2,L2],b,enc){let N2=0;for(let q of L2)N2+=q[1];let A2=m===1||m>3&&st2===2?Uint16Array:m>3?Uint32Array:Uint8Array,at=0;for(let[off2,n]of L2){if(m>3){let a2=new A2(b,off2,n),x=o+at,y=x+N2,z=y+N2,hi2=0;if(m===4)for(let i19=0;i19<n;i19++){let r=i19%3?a2[i19-1]:i19?a2[i19-3]:0;if(enc){let d=a2[i19]-r<<16>>16,u=d<<1^d>>15;s[x+i19]=u,s[y+i19]=u>>8}else{let d=s[x+i19]|s[y+i19]<<8;a2[i19]=r+(d>>1^-(d&1))}}else for(let i19=0;i19<n;i19++){if(enc){let d=hi2-a2[i19];s[x+i19]=d,s[y+i19]=d>>8,s[z+i19]=d>>16}else a2[i19]=hi2-(s[x+i19]|s[y+i19]<<8|s[z+i19]<<16);a2[i19]>=hi2&&(hi2=a2[i19]+1)}}else{let a2=new A2(b,off2,n*st2);for(let k=0;k<c;k++){let x=o+at+k*PL[m]*N2,y=x+N2,v=0;if(m===1)for(let i19=0,j=k;i19<n;i19++,j+=st2)if(enc){let d=a2[j]-v<<16>>16,u=d<<1^d>>15;v=a2[j],s[x+i19]=u,s[y+i19]=u>>8}else{let d=s[x+i19]|s[y+i19]<<8;a2[j]=v=v+(d>>1^-(d&1))&65535}else if(m===2)for(let i19=0,j=k;i19<n;i19++,j+=st2)enc?(s[x+i19]=a2[j]-v,v=a2[j]):a2[j]=v=v+s[x+i19]&255;else for(let i19=0,j=k;i19<n;i19++,j+=st2)enc?s[x+i19]=a2[j]:a2[j]=s[x+i19]}}at+=n}return o+N2*PL[m]*(m>3?1:c)}var isPack=b=>b.byteLength>8&&new DataView(b).getUint32(0,!0)===3228235;async function unpack(ab,gun2){let z=new DataView(ab).getUint32(4,!0),s=new Uint8Array(await gun2(new Uint8Array(ab,8,z))),H=new DataView(s.buffer).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(s.subarray(4,4+H))),b=new ArrayBuffer(h.n),o=4+H,t=now2();for(let S of h.S)o=walk(s,o,S,b),now2()-t>24&&!globalThis.document?.hidden&&(await nap(),t=now2());let out=h.o;out.b=b;let p=8+z;for(let[k,n]of h.p)out[k]=new Uint8Array(ab,p,n),p+=n;return out}var LOOKS=[[3,"薰衣草・連帽毛衣"],[4,"薰衣草・單肩短版"],[5,"薰衣草・偶像舞台"],[1,"短髮"],[2,"鮑伯頭"],[6,"高麗菜"]],isLav=st2=>st2>2&&st2<6,HAIR=[["#4b3d8f","#9f8fe8","#efe8ff"],["#0f2f3f","#2b8093","#a8ece6"],["#9c3a1e","#ff8650","#ffe0b0"],["#7a2048","#f0689c","#ffd9e8"],["#1a1720","#4a4152","#a79cb4"],["#7a5a1c","#ecc258","#fff3c4"],["#1c4a34","#4fae7c","#d4f7dd"],["#5a6070","#c4cad6","#ffffff"]],TOP=["#f3eee6","#ffd257","#2a2e3d","#ff9fc0","#7fb6f0","#3f7a63","#e4574f","#b9a2f0"],BOT=["#3a62c8","#d8c6a4","#6a4f7c","#2f313c","#6d7a4a","#8a3346","#5b7fb5","#9aa0ac"],ACC=[["#ffa884","#39e6ff"],["#4fd6c4","#6bffe6"],["#ff5f8a","#ffd257"],["#9b7bff","#d9c8ff"],["#ffd23f","#fff3b0"],["#5aa9ff","#9fd8ff"],["#e4574f","#ff9b7a"],["#2a2e3d","#ffffff"]],EYE=[["#0c2440","#1aa6c4","#d4fff6"],["#3a1c08","#d9822b","#ffe7b0"],["#0e3322","#35b86b","#e4ffd9"]],GRP=3*8**4,AVMAX=3*GRP-1,DEF=[[0,0,0,0],[1,2,1,1],[2,1,2,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],avEnc=(st2,h,t,b,a2)=>(st2/3|0)*GRP+st2%3+3*(h+8*(t+8*(b+8*a2))),avDec=av=>{av=Math.max(0,Math.min(AVMAX,av|0));let r=av%GRP,s=r%3,q=(r-s)/3,st2=(av/GRP|0)*3+s;return[st2?Math.min(st2,6):3,q&7,q>>3&7,q>>6&7,q>>9&7]},avDef=st2=>avEnc(st2,...DEF[st2]),avSt=av=>avDec(av)[0];var sub=(a2,b)=>[a2[0]-b[0],a2[1]-b[1],a2[2]-b[2]],add=(a2,b,s=1)=>[a2[0]+b[0]*s,a2[1]+b[1]*s,a2[2]+b[2]*s],dot=(a2,b)=>a2[0]*b[0]+a2[1]*b[1]+a2[2]*b[2],len=a2=>Math.hypot(a2[0],a2[1],a2[2]),nz=a2=>{let l=len(a2)||1;return[a2[0]/l,a2[1]/l,a2[2]/l]},cross=(a2,b)=>[a2[1]*b[2]-a2[2]*b[1],a2[2]*b[0]-a2[0]*b[2],a2[0]*b[1]-a2[1]*b[0]],lerp=(a2,b,t)=>[a2[0]+(b[0]-a2[0])*t,a2[1]+(b[1]-a2[1])*t,a2[2]+(b[2]-a2[2])*t],cl2=(x,a2,b)=>x<a2?a2:x>b?b:x,qm2=(a2,b)=>[a2[3]*b[0]+a2[0]*b[3]+a2[1]*b[2]-a2[2]*b[1],a2[3]*b[1]-a2[0]*b[2]+a2[1]*b[3]+a2[2]*b[0],a2[3]*b[2]+a2[0]*b[1]-a2[1]*b[0]+a2[2]*b[3],a2[3]*b[3]-a2[0]*b[0]-a2[1]*b[1]-a2[2]*b[2]],qc2=a2=>[-a2[0],-a2[1],-a2[2],a2[3]],qr2=(q,v)=>{let[x,y,z,w]=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]},qn2=q=>{let l=Math.hypot(...q)||1;return[q[0]/l,q[1]/l,q[2]/l,q[3]/l]},ql2=(a2,b,t)=>{let s=a2[0]*b[0]+a2[1]*b[1]+a2[2]*b[2]+a2[3]*b[3]<0?-t:t,u=1-t;return qn2([a2[0]*u+b[0]*s,a2[1]*u+b[1]*s,a2[2]*u+b[2]*s,a2[3]*u+b[3]*s])},qa2=(x,y,z,a2)=>{let s=Math.sin(a2/2);return[x*s,y*s,z*s,Math.cos(a2/2)]},qmat=(a2,b,c)=>{let t=a2[0]+b[1]+c[2];if(t>0){let s2=Math.sqrt(t+1)*2;return[(b[2]-c[1])/s2,(c[0]-a2[2])/s2,(a2[1]-b[0])/s2,s2/4]}if(a2[0]>b[1]&&a2[0]>c[2]){let s2=Math.sqrt(1+a2[0]-b[1]-c[2])*2;return[s2/4,(b[0]+a2[1])/s2,(c[0]+a2[2])/s2,(b[2]-c[1])/s2]}if(b[1]>c[2]){let s2=Math.sqrt(1+b[1]-a2[0]-c[2])*2;return[(b[0]+a2[1])/s2,s2/4,(c[1]+b[2])/s2,(c[0]-a2[2])/s2]}let s=Math.sqrt(1+c[2]-a2[0]-b[1])*2;return[(c[0]+a2[2])/s,(c[1]+b[2])/s,s/4,(a2[1]-b[0])/s]},frame=(d,u)=>{let a2=nz(d),b=nz(add(u,a2,-dot(u,a2)));return qmat(a2,b,cross(a2,b))},turn=(d0,u0,d1,u1)=>qm2(frame(d1,u1),qc2(frame(d0,u0))),lin=h=>{let q=parseInt(h.slice(1),16),f=v=>(v/=255,v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return[f(q>>16),f(q>>8&255),f(q&255)]},mul=(c,k)=>c.map(v=>Math.min(1,v*k)),srgb=h=>{let q=parseInt(h.slice(1),16);return new F2((q>>16)/255,(q>>8&255)/255,(q&255)/255)},PAR=[-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,0,16,17];for(let h=0;h<2;h++)for(let k=0;k<5;k++)PAR.push(h?12:8,19+h*10+k*2);var FN=["Thumb","Index","Middle","Ring","Little"],KEY=[null,...[0,1,2,3,4,5,6].map(i19=>({x:-.04695+i19*.02165,z:i19%2?.23:.294,y:1.0065}))],DISC={x:-.255,z:.25,r:.118,y:1.003},MAP=[{1:0,2:2,3:1},{4:1,5:0,6:2,7:3}],BODY=[{up:1.24,fo:1.1,bx:.185,bz:.06,cr:.045,ln:1},{up:1.48,fo:1.1,bx:.165,bz:.06,cr:.095,ln:1.12},{up:1.24,fo:1.1,bx:.185,bz:.06,cr:.03,ln:1}],BODY2={up:1.13,fo:1.05,bx:.185,bz:.06,cr:.06,ln:1},VS=`
#define NB 117
#ifdef SHADOW
uniform mat4 uInv; uniform vec4 uSB; uniform vec3 uSL; varying float vH;
#endif
uniform vec4 uB[NB]; uniform vec3 uP[21]; uniform vec4 uLo; uniform vec4 uM; uniform vec3 uSw; uniform vec3 uAC[6]; uniform float uO; uniform float uMir; uniform vec3 uLv; uniform float uGain; uniform vec3 uPov; uniform float uBoo;
attribute vec4 nw; attribute vec4 bi; attribute vec4 bw; attribute vec4 sl; attribute vec3 mo0; attribute vec3 mo1; attribute vec3 nl; attribute vec3 hd; attribute vec4 jt; uniform vec3 uJt[6]; uniform vec4 uJn[4]; uniform vec4 uJa[4]; uniform vec4 uJb[4]; uniform float uSi; uniform float uBd; uniform vec4 uKL[8]; uniform vec4 uKM;
varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA; varying vec3 vNl; varying vec3 vG; varying vec3 vHd;
#ifdef V2
varying vec2 vS; uniform vec4 uFx; uniform vec3 uPa; uniform vec3 uPb;
#endif
#ifdef V3
uniform sampler2D uMt; uniform vec2 uMi; uniform float uMw[NM]; varying vec4 vE; varying float vEd;
#endif
float arm(int j){ return j>18||j==7||j==8||j==11||j==12||(uPov.y<0.&&(j==6||j==10))?1.:0.; }
void main(){
#ifdef V3
  vec3 p=position*uLo.w+uLo.xyz; vE=vec4(mo0,mo1.y); vEd=mo1.z; if(mo1.x>.5){ int vi=gl_VertexID-int(uMi.x); if(vi>=0&&vi<int(uMi.y)) for(int m=0;m<NM;m++){ float k=uMw[m]; if(k>.003) p+=texelFetch(uMt,ivec2(vi%1024,vi/1024+m*((int(uMi.y)+1023)/1024)),0).xyz*k; } } /* 表情 */
#else
  vec3 p=position*uLo.w+uLo.xyz+mo0*uM.x+mo1*uM.y;
#endif
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); ivec4 I=ivec4(bi+.5)*3; vA=1.; if(uPov.x>.5){ ivec4 j=ivec4(bi+.5); vA=smoothstep(.35,.8,dot(vec4(arm(j.x),arm(j.y),arm(j.z),arm(j.w)),bw)); 
#ifdef V2
    float u=dot(vec3(abs(p.x),p.yz)-uPa,uPb);
#else
    float u=(abs(p.x)-uPov.y)/uPov.z;
#endif

#ifdef V2
    if(uPov.y>=0.) vA*=uO>0.?smoothstep(.22,.32,u):smoothstep(-.04,.20,u); }
#else
    vA*=uO>0.?smoothstep(.09,.15,u):smoothstep(-.06,.12,u); }
#endif
    /* 手元視角：只畫手和整條前臂，手肘那頭淡掉；上臂會擋住鍵所以不畫 */
  a+=uB[I.x]*bw.x+uB[I.y]*bw.y+uB[I.z]*bw.z+uB[I.w]*bw.w; b+=uB[I.x+1]*bw.x+uB[I.y+1]*bw.y+uB[I.z+1]*bw.z+uB[I.w+1]*bw.w; c+=uB[I.x+2]*bw.x+uB[I.y+2]*bw.y+uB[I.z+2]*bw.z+uB[I.w+2]*bw.w;
#ifdef V3
  if(uSi>.001&&sl.x>3.5&&sl.x<5.5){ float f=uSi*smoothstep(-.075,.02,p.z-uJt[4].z)*smoothstep(.035,-.05,p.y-uJt[4].y), t=smoothstep(-.08,.08,p.x); a=mix(a,mix(uB[48],uB[39],t),f); b=mix(b,mix(uB[49],uB[40],t),f); c=mix(c,mix(uB[50],uB[41],t),f); p.z-=(p.z-uJt[4].z)*.30*f; } /* 坐著：裙子前片跟著大腿走，蓋在腿上 */
#endif
  vec4 h=vec4(p,1.); vec3 q=vec3(dot(a,h),dot(b,h),dot(c,h)), n=normalize(vec3(dot(a.xyz,nw.xyz),dot(b.xyz,nw.xyz),dot(c.xyz,nw.xyz)));
  if(jt.y*uBd>5.){ float k=jt.y/255.*uBd; int i=int(jt.x+.5); vec3 o=h.xyz-uJt[i], o1=o; mat3 m=mat3(a.xyz,b.xyz,c.xyz), z=.5*(m+inverse(transpose(m))); z=.5*(z+inverse(transpose(z)));
    if(i<4){ vec4 d=dot(o,uJb[i].xyz)>0.?uJb[i]:uJa[i]; o1+=d.xyz*dot(o,d.xyz)*d.w; float e=dot(o,uJn[i].xyz); o1+=uJn[i].xyz*e*uJn[i].w*k*(e>0.?1.:.62); k=smoothstep(0.,.30,k)*uBd*jt.z/255.; }
    q+=(o1*z-o*m)*k; n=normalize(mix(n,nw.xyz*z,k)); } /* 手肘、膝蓋、大腿根彎起來時，兩根骨頭平均會把中間擠扁：換成轉到一半的角度，粗細不變。手肘和膝蓋的轉折處還要更寬（真的關節彎起來，斜角那一刀本來就比較寬） */
  q+=uSw*nw.w;
  vec4 w=modelMatrix*vec4(q,1.); if(uBoo>.5) vA*=smoothstep(.77,.84,w.y); /* 面對觀眾的版型：台子下面不畫腳 */ vec3 wn=normalize(mat3(modelMatrix)*n); vec3 s=wn*wn; vL=(s.x*(wn.x>0.?uAC[0]:uAC[1])+s.y*(wn.y>0.?uAC[2]:uAC[3])+s.z*(wn.z>0.?uAC[4]:uAC[5]))*uGain; vNl=nl; vHd=hd; vG=vec3(0.);
  if(uPov.x>.5){ float m=dot(vL,vec3(.3,.45,.25)); vL=mix(vL,m*vec3(1.08,1.,.94),.62)*1.12; }
#ifdef V3
  if(uPov.x>.5) vL*=.74; /* 手元：不要過曝 */
#endif
  /* 手元：館內紫光別把膚色染掉 */
  if(uKM.w>.5) for(int i=0;i<8;i++){ if(uKL[i].w<.02) continue; vec3 d=uKL[i].xyz-w.xyz; float r=dot(d,d), q=i==0?.0090:.0016; vec3 kc=i==0?vec3(1.,.16,.20):(i==2||i==4||i==6)?vec3(.16,.46,1.):vec3(.62,.58,.52); vG+=kc*uKL[i].w*(.30+.70*max(0.,dot(wn,normalize(d+vec3(0.,-.004,0.)))))*q/(r+q)*.85; } /* 亮著的鍵照在手指上 */
  int A=int(sl.x+.5),B=int(sl.y+.5); vC=uP[A]; vD=uP[B]; vT=sl.z/255.; vK=vec2(sl.w,A==18?1.:0.); vU=uv;
#ifdef V2
  vS=sl.xy;
#ifndef V3
  if(sl.w>5.5) vU+=uFx.zw; else if(sl.w>4.5) vU+=uFx.xy;
#endif
#endif
  vV=cameraPosition-w.xyz; vN=wn;
  if(uO>0.){ float d=length(vV); float ow=1.;
#ifdef V3
    ow=1.-sl.z/255.;
#endif
    w.xyz+=wn*uO*ow*clamp(d*.55,.45,2.2); }
  if(uMir>.5){ w.y=(w.x>uLv.x?uLv.z:uLv.y)-w.y; vN.y=-vN.y; }
  gl_Position=projectionMatrix*viewMatrix*w;
#ifdef V3
  if(uO>0.&&sl.z>254.5) gl_Position=vec4(2.,2.,2.,1.); /* 內裡不描線 */
#endif
#ifdef V2
#ifdef V3
  float bz=sl.z*.0001;
#else
  float bz=.0045;
#endif
  if(sl.w>4.5&&uMir<.5){ vec4 z=projectionMatrix*viewMatrix*vec4(w.xyz+normalize(vV)*bz,1.); gl_Position.z=z.z/z.w*gl_Position.w; } /* 五官貼在臉上，往鏡頭靠一點點才不會被臉蓋住 */
#endif
#ifdef SHADOW
  vec3 cq=(uInv*w).xyz; vH=max(0.,cq.y-uSL.z); gl_Position=vec4((cq.x+vH*uSL.x-uSB.x)/uSB.z,-(cq.z+vH*uSL.y-uSB.y)/uSB.w,0.,1.); /* 沿著光的方向壓到檯面上 */
#endif
}`,FS=`
uniform sampler2D map; uniform vec3 uH[3]; uniform vec3 uE[3]; uniform vec3 uS[3]; uniform vec3 uD; uniform vec3 uRim; uniform float uO; uniform float uFade;
varying vec3 vNl; varying vec3 vG; varying vec3 vHd; uniform vec3 uKn[5];
varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA;
vec3 gr(vec3 a,vec3 b,vec3 c,float t){ vec3 s=t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.); return pow(max(s,vec3(0.)),vec3(2.2)); }
void main(){
  vec4 t=texture2D(map,vU); float al=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.); if(al<.1) discard; if(vA<.995){ float q=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),cv=clamp(vA+(q-.5)*.25,0.,1.); if(vA<.02||cv<.13) discard; al*=cv; }
  float fw=clamp(fwidth(vT)*.9,.02,.5); vec3 cl=mix(vC,vD,smoothstep(.5-fw,.5+fw,vT)); float g=pow(t.r,.4545); vec3 c= vK.x<.5? t.rgb*cl : vK.x<1.5? gr(uH[0],uH[1],uH[2],g) : vK.x<2.5? gr(uE[0],uE[1],uE[2],g) : gr(uS[0],uS[1],uS[2],g);
  if(vHd.z>.02&&uO<=0.){ float f=smoothstep(.02,.45,vHd.z), kb=0., tn=0., tg=0.; vec2 q=vHd.xy; for(int i=0;i<4;i++){ vec2 a=uKn[i].xy, d=(q-a)/vec2(.0070,.0082); kb+=exp(-dot(d,d)); vec2 b=vec2(a.x*.30,.026), e=b-a; float h=clamp(dot(q-a,e)/dot(e,e),0.,1.), x=length(q-a-e*h); float w=smoothstep(.02,.16,h)*(1.-smoothstep(.40,1.,h)); tn+=exp(-x*x/3.6e-6)*w; tg+=exp(-x*x/2.6e-5)*w; }
    c*=mix(vec3(1.),vec3(1.02,.835,.82),min(kb,1.)*.62*f); c*=1.+(tn*.075-tg*.030)*f; } /* 指關節泛紅、手背的筋 */
  if(vHd.z!=0.&&uO<=0.) c*=mix(vec3(.66,.50,.56),vec3(1.),smoothstep(uKn[4].x-.001,uKn[4].x+.0095,vHd.y)); /* 袖口落在手腕上的影子 */
  vec3 n=normalize(vN+vec3(1e-5)), v=normalize(vV); float d=dot(n,uD), k=smoothstep(-.10,.06,d); vec3 L=mix(vL,vec3(dot(vL,vec3(.33))),.25);
  if(uO>0.){ c=mix(c*.20,vec3(.030,.018,.045),.45)*(L+.10); }
  else { vec3 sh=c*mix(vec3(.60,.52,.74),vec3(.74,.62,.72),clamp(c.r*1.2,0.,1.)); float r=pow(1.-clamp(dot(n,v),0.,1.),3.5); float hl=0.; if(vNl.z>.05){ vec2 q=vNl.xy; float e=pow(abs(q.x),2.6)+pow(abs(q.y),q.y>0.?2.4:2.0), w=max(fwidth(e),.02)*1.2, m=1.-smoothstep(1.-w,1.+w,e), in_=1.-smoothstep(.72,1.,e); vec3 nc=mix(c*vec3(1.02,.84,.86),vec3(1.,.90,.88),smoothstep(.45,.80,q.y)*.75); c=mix(c,mix(c*vec3(.86,.62,.62),nc,in_),m*smoothstep(.05,.35,vNl.z)); sh=mix(sh,c*.86,m); hl=m*in_*smoothstep(.34,.0,abs(q.x+.26))*smoothstep(1.,.2,abs(q.y+.1))*.16; } /* 指甲 */
    c=mix(mix(sh,c,k)*(L*1.0+.06)+uRim*r*(.30+.5*c)+c*vG+hl*L,vC*1.5,vK.y); }
  gl_FragColor=vec4(c*uFade,al);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,FS2=`
uniform sampler2D map; uniform sampler2D map2; uniform vec3 uP[21]; uniform vec3 uQ[21]; uniform vec4 uG[21]; uniform vec3 uD; uniform vec3 uRim; uniform float uO; uniform float uFade; uniform float uMir; uniform vec4 uTn; uniform vec3 uKn[5];
varying vec2 vS; varying vec3 vNl; varying vec3 vG; varying vec3 vHd; varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA;
#ifdef V3
varying vec4 vE; varying float vEd;
#endif
void main(){
  vec3 t1=texture2D(map,vU).rgb, t2=texture2D(map2,vU).rgb, N=normalize(vN+vec3(1e-5)), V=normalize(vV), dp1=dFdx(-vV), dp2=dFdy(-vV); vec2 d1=dFdx(vU), d2=dFdy(vU); float K=vK.x, al=1.; int a=int(vS.x+.5), b=int(vS.y+.5);
  if(vA<.995){ float q=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),cv=clamp(vA+(q-.5)*.25,0.,1.); if(vA<.02||cv<.13) discard; al*=cv; }
  float lm=dot(vL,vec3(.3333)); vec3 L=mix(vL,vec3(lm),uTn.y)*pow(max(lm,.02),-uTn.z)*uTn.x; /* 館內的光只染一點色，角色本身保持乾淨明亮 */
  vec3 c; 
  if(K>4.5){ if(uO>0.) discard; al*=t2.b; if(al<.02) discard; c=pow(t1,vec3(2.2));
#ifdef V3
    if(K>5.5) c=mix(uQ[13]*.30,uQ[13]*.95,smoothstep(.02,.24,c.r)); /* 眉毛跟著頭髮的顏色 */
#endif
    c*=(vec3(dot(L,vec3(.3333)))*.55+L*.45); }
  else if(uO>0.){ if(K<1.5) a=0; vec3 s=uQ[a]; if(a==12&&t1.g>.5) s=uQ[13];
#ifdef V3
    if(K>.5&&K<1.5) s=mix(pow(t1,vec3(2.2))*.8,s,smoothstep(.25,.62,t1.g));
#endif
    c=(a==12||a==13?
#ifdef V3
      s*mix(.46,.34,t1.g):
#else
      s*mix(.30,.22,t1.g):
#endif
      s*s*.62+s*.10+vec3(.004,.002,.008))*(L*.9+.08); }
  else {
    vec3 n=N, B=vec3(0.,-1.,0.);
    if(K>.5&&uMir<.5){ vec3 x2=cross(dp2,N), x1=cross(N,dp1), T=x2*d1.x+x1*d2.x; B=x2*d1.y+x1*d2.y; T*=inversesqrt(max(dot(T,T),1e-24)); B*=inversesqrt(max(dot(B,B),1e-24)); vec2 s=(t2.xy*255.-127.5)/127.5; n=normalize(N+T*s.x+B*s.y); }
    float ao=K<.5?1.:t2.b;
#ifdef V3
    if(K>.5) ao*=1.-vE.x;
#endif
    vec4 g=uG[a]; vec3 cA, cS; bool sk=K<.5;
#ifdef V3
    if(K>.5&&K<1.5){ cA=pow(t1,vec3(2.2)); cS=cA*uQ[0]/max(uP[0],vec3(.01)); sk=true; } else
#endif
    if(K<.5){ cA=pow(t1,vec3(2.2))*uP[20]; 
      if(vHd.z>.02){ float f=smoothstep(.02,.45,vHd.z), kb=0., tn=0., tg=0.; vec2 q=vHd.xy; for(int i=0;i<4;i++){ vec2 a_=uKn[i].xy, d=(q-a_)/vec2(.0070,.0082); kb+=exp(-dot(d,d)); vec2 b_=vec2(a_.x*.30,.026), e=b_-a_; float h=clamp(dot(q-a_,e)/dot(e,e),0.,1.), x=length(q-a_-e*h); float w=smoothstep(.02,.16,h)*(1.-smoothstep(.40,1.,h)); tn+=exp(-x*x/3.6e-6)*w; tg+=exp(-x*x/2.6e-5)*w; }
        cA*=mix(vec3(1.),vec3(1.02,.835,.82),min(kb,1.)*.62*f); cA*=1.+(tn*.075-tg*.030)*f; }
      if(vHd.z!=0.) cA*=mix(vec3(.70,.54,.56),vec3(1.),smoothstep(uKn[4].x-.001,uKn[4].x+.0095,vHd.y));
      cS=cA*uQ[0]/max(uP[0],vec3(.01)); }
    else { float m=t1.r*1.25, mx_=t1.g;
#ifdef V3
      if(a==12){ mx_=smoothstep(.22,.80,vE.y+(t1.r-.8)*.8); m*=1.-.17*smoothstep(.35,1.,vEd); mx_=min(1.,mx_+.16*smoothstep(.5,1.,vEd)); }
#endif
      cA=mix(uP[a],uP[b],mx_)*m; cS=mix(uQ[a],uQ[b],mx_)*m; }
    float sh=(dot(n,uD)*.5+.5)*mix(a==12||a==13?.84:.42,1.,smoothstep(.26,.74,ao)), w=clamp(fwidth(sh)*.8,.006,.05)+g.w, lit=smoothstep(.47-w,.47+w,sh), deep=smoothstep(.12,.46,ao);
    if(K<.5&&vNl.z>.05){ vec2 q=vNl.xy; float e=pow(abs(q.x),2.6)+pow(abs(q.y),q.y>0.?2.4:2.0), w2=max(fwidth(e),.02)*1.2, m=1.-smoothstep(1.-w2,1.+w2,e), in_=1.-smoothstep(.72,1.,e); vec3 nc=mix(cA*vec3(1.02,.84,.86),vec3(1.,.90,.88),smoothstep(.45,.80,q.y)*.75); cA=mix(cA,mix(cA*vec3(.86,.62,.62),nc,in_),m*smoothstep(.05,.35,vNl.z)); cS=mix(cS,cA*.86,m); cA+=m*in_*smoothstep(.34,.0,abs(q.x+.26))*smoothstep(1.,.2,abs(q.y+.1))*.16; } /* 指甲 */
    c=mix(cS*mix(vec3(.70,.66,.76),vec3(1.),deep),cA,lit);
    if(a==0||sk) c+=cA*vec3(.20,.035,.0)*(4.*lit*(1.-lit)); /* 皮膚：明暗交界透一點紅 */
    vec3 H=normalize(uD+V); float gl=K<.5?0.:t1.b;
#ifdef V3
    if(a==12){ float r=abs(vE.z*3.+(t1.b-.5)*1.5); gl=vE.w*(1.-smoothstep(.50,.92,r)); }
#endif
    if(a==12){ vec3 Hh=normalize(vec3(V.x,V.y+.55,V.z)); float s=gl*smoothstep(-.10,.30,dot(N,Hh))*mix(.50,1.,lit); 
#ifdef V3
      c=mix(c,mix(cA*1.10,vec3(1.),.54),s*.92); }
#else
      c=mix(c,mix(cA*1.15,vec3(1.),.66),s*.92); }
#endif
    /* 頭髮那圈亮光：位置照設計圖，背光時變淡 */
    else if(g.x>0.){ float s=pow(max(dot(n,H),0.),g.y); s=smoothstep(.32,.52,s); c=mix(c,mix(cA,vec3(1.),.85),s*g.x*gl*mix(.3,1.,lit)); }
    float f=1.-max(dot(n,V),0.), rm=smoothstep(.60,.74,1.-max(dot(N,V),0.))*smoothstep(-.15,.45,dot(N,normalize(uD+vec3(0.,.35,-.25))))*smoothstep(.25,.6,ao);
    c=c*L+(cA*.55+.10)*uRim*rm*g.z*(sk?.45:1.)+cA*vG+(a==0?.0:.03)*cA*f*f*L;
    if(vK.y>.5){ c=uP[18]*mix(.95,1.25,f)*t1.r*1.25;
#ifdef V3
      c*=mix(vec3(.42,.62,.78),vec3(1.06),smoothstep(-.55,.25,N.y)); c+=vec3(.22)*smoothstep(.55,.75,N.y);
#endif
    }
  }
  c*=uFade; float mx=max(c.r,max(c.g,c.b)); if(mx>.92) c=mix(c,vec3(mx),smoothstep(.92,1.8,mx)*.35); gl_FragColor=vec4(min(c,1.),al);
  #include <colorspace_fragment>
}`,BOO={value:0},LVL={value:new F2(9.45,0,-.24)},FS4=`
uniform sampler2D map; uniform sampler2D map2; uniform vec3 uT4[3]; uniform vec3 uH4[3]; uniform vec3 uR4[3]; uniform vec3 uOn; uniform vec3 uNc; uniform vec4 uGv; uniform vec3 uD; uniform vec3 uRim; uniform float uO; uniform float uFade; uniform vec4 uTn; uniform vec3 uKn[5];
varying vec2 vS; varying vec3 vNl; varying vec3 vG; varying vec3 vHd; varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA; varying vec4 vE; varying float vEd;
void main(){
  vec3 c=pow(texture2D(map,vU).rgb,vec3(2.2)), m=texture2D(map2,vU).rgb*uOn, N=normalize(vN+vec3(1e-5)), V=normalize(vV); float al=1.;
  if(vA<.995){ float q=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),cv=clamp(vA+(q-.5)*.05,0.,1.); if(vA<.02||cv<.03) discard; al*=cv; }
  for(int k=0;k<3;k++){ if(m[k]<.004) continue; float l=dot(c,vec3(.30,.52,.18))/uR4[k].x; vec3 z=uT4[k]*pow(l,uR4[k].y); z=mix(z,uH4[k]*min(l*.62,1.6),smoothstep(1.05,2.3,l)*.8); c=mix(c,z,m[k]); } /* 換顏色：明暗照原本畫的，只換色 */
  float lm=dot(vL,vec3(.3333)); vec3 L=mix(vL,vec3(lm),uTn.y)*pow(max(lm,.02),-uTn.z)*uTn.x;
  if(uO>0.){ c=(vS.x>11.5&&vS.x<12.5?c*vec3(.34,.28,.38):c*c*.45+c*.15+vec3(.004,.002,.008))*(L*.9+.08); }
  else {
    bool hand=vS.x<.5; 
    if(hand&&uGv.x<.5){
      if(vHd.z>.02){ float f=smoothstep(.02,.45,vHd.z), kb=0., tn=0., tg=0.; vec2 q=vHd.xy; for(int i=0;i<4;i++){ vec2 a_=uKn[i].xy, d=(q-a_)/vec2(.0070,.0082); kb+=exp(-dot(d,d)); vec2 b_=vec2(a_.x*.30,.026), e=b_-a_; float h=clamp(dot(q-a_,e)/dot(e,e),0.,1.), x=length(q-a_-e*h); float w=smoothstep(.02,.16,h)*(1.-smoothstep(.40,1.,h)); tn+=exp(-x*x/3.6e-6)*w; tg+=exp(-x*x/2.6e-5)*w; }
        c*=mix(vec3(1.),vec3(1.02,.835,.82),min(kb,1.)*.62*f); c*=1.+(tn*.040-tg*.022)*f; }
      if(vNl.z>.05){ vec2 q=vNl.xy; float e=pow(abs(q.x),2.6)+pow(abs(q.y),q.y>0.?2.4:2.0), w2=max(fwidth(e),.02)*1.2, k=1.-smoothstep(1.-w2,1.+w2,e), in_=1.-smoothstep(.72,1.,e); c=mix(c,mix(c*vec3(.80,.60,.62),uNc*mix(.82,1.12,smoothstep(-.6,.8,q.y)),in_),k*smoothstep(.05,.35,vNl.z)); c+=k*in_*smoothstep(.34,.0,abs(q.x+.26))*smoothstep(1.,.2,abs(q.y+.1))*.22; } } /* 指甲：塗了顏色的 */
    if(hand&&vHd.z!=0.) c*=mix(vec3(.80,.70,.74),vec3(1.),smoothstep(uKn[4].x-.003,uKn[4].x+.0095,vHd.y)); /* 袖口的影子 */
    float d=dot(N,uD)*.5+.5, g=smoothstep(.10,.86,d); vec3 sh=mix(mix(vec3(.80,.77,.88),vec3(.92,.88,.93),clamp(c.r*1.3,0.,1.)),vec3(1.06,1.05,1.03),g);
    if(vK.x>.5) sh=mix(sh,vec3(1.),.75); /* 眼睛不吃陰影 */
    if(hand) sh=mix(vec3(.80,.66,.70),vec3(1.07,1.05,1.03),smoothstep(.26,.62,d)); /* 手的底色是平的，明暗在這裡加 */
    if(vS.x>12.5&&vS.x<13.5) sh=mix(vec3(.50,.58,.46),vec3(.93,.92,.90),smoothstep(.16,.84,d)); /* 高麗菜的手和手臂 */
    float f=1.-max(dot(N,V),0.), rm=smoothstep(.62,.80,f)*smoothstep(-.15,.45,dot(N,normalize(uD+vec3(0.,.35,-.25))));
    c=c*sh*L+(c*.6+.06)*uRim*rm*uTn.w+c*vG;
  }
  c*=uFade; float mx=max(c.r,max(c.g,c.b)); if(mx>.92) c=mix(c,vec3(mx),smoothstep(.92,1.8,mx)*.35); gl_FragColor=vec4(min(c,1.),al);
  #include <colorspace_fragment>
}`,RES=null,i162=s=>new Int16Array(un64(s)),UA=navigator.userAgent,BMP=!!window.createImageBitmap&&!/iP(hone|ad|od)/.test(UA)&&!(/Macintosh/.test(UA)&&!/Chrom|Firefox/.test(UA)),shut=new Map,unpic=b=>createImageBitmap(b,{premultiplyAlpha:"none",colorSpaceConversion:"none"});async function pic(b,lin_,later){let tx=new we,thaw=async()=>{if(tx.image)return;let im2=BMP?await unpic(b).catch(()=>null):null;if(im2)tx.onUpdate=()=>{tx.image?.close&&(tx.image.close(),shut.set(tx,b))},tx.addEventListener("dispose",()=>shut.delete(tx));else{im2=new Image;let u=URL.createObjectURL(b);try{await new Promise((ok,no2)=>{im2.onload=ok,im2.onerror=()=>no2(Error("圖載不進來")),im2.src=u}),later||await Promise.race([im2.decode?.().catch(()=>{}),nap(1e3)])}finally{URL.revokeObjectURL(u)}}tx.image=im2,tx.needsUpdate=!0};return tx.flipY=!1,tx.colorSpace=lin_?gn:ze,later?tx.thaw=thaw:await thaw(),tx}var repic=()=>Promise.all([...shut].map(async([tx,b])=>{shut.delete(tx),tx.image=await unpic(b),tx.needsUpdate=!0})),webp=t=>new Blob([un64(t)],{type:"image/webp"});async function loadActors(json2,prog=()=>{},only=[3]){if(RES)return RES;let R={st:[],mv:{},w:[],json:json2},n=1+only.length,done=0,mv=json2("moves.json").then(m=>{for(let k in m)R.mv[k]={n:m[k].n,fps:m[k].fps,q:Float32Array.from(i162(m[k].q),v=>v/32767),d:Float32Array.from(i162(m[k].d),v=>v/32767)};prog(++done/n)});return await Promise.all([mv,...only.map(async i19=>{R.st[i19]=await load1(json2,i19),prog(++done/n)})]),RES=R}var haveLook=st2=>!!RES?.st[st2];function needLook(st2){if(!RES)return!1;if(RES.st[st2])return!0;let w=RES.w[st2]||={n:0,on:0,t:0};return!w.on&&w.n<2&&performance.now()-w.t>1500&&(w.on=1,w.n++,load1(RES.json,st2).then(async r=>{await RES.up?.(r),RES.st[st2]=r,w.on=0,w.n=0,setTimeout(()=>prep(st2),700)},e=>{console.warn("造型載入失敗",st2,e?.message||e),w.on=0,w.t=performance.now()})),!1}function trim(used,t){for(let k in RES?.st){let S=RES.st[k];if(S){if(used.has(+k)){S.t=t;continue}if(!(t-(S.t??=t)<60)){delete RES.st[k],RES.w[k]=null;for(let x of[S.tx,S.tx2,S.mt,S.fine,...S.G])x?.dispose()}}}}var gpu=f=>{RES&&(RES.up=f)},lookBad=st2=>{let w=RES?.w[st2];return!!w&&!w.on&&w.n>=2&&!RES.st[st2]};async function load1(json2,i19){let{h,b,t,t2,m}=await json2(`a${i19}.json`),B=un64(b),nv=h.nv,O=h.o,A2=(a2,s,nn2)=>new Ee(a2,s,nn2),at={position:new ii(new Oi(new Uint16Array(B,O[0],nv*4),4),3,0,!0),uv:A2(new Uint16Array(B,O[2],nv*2),2,!0),bi:A2(new Uint8Array(B,O[3],nv*4),4),bw:A2(new Uint8Array(B,O[4],nv*4),4,!0),sl:A2(new Uint8Array(B,O[5],nv*4),4)},nr2=new Int8Array(nv*4),n0=new Int8Array(B,O[1],nv*4),p0=new Uint16Array(B,O[0],nv*4);for(let v=0;v<nv;v++)nr2[v*4]=n0[v*4],nr2[v*4+1]=n0[v*4+1],nr2[v*4+2]=n0[v*4+2],nr2[v*4+3]=Math.round(p0[v*4+3]/65535*127);at.nw=A2(nr2,4,!0);for(let[k,o]of[["mo0",O[6]],["mo1",O[7]]]){let m2=new Int8Array(nv*4);h.v===4&&k==="mo0"||m2.set(new Int8Array(B,o,h.nf*4)),at[k]=new ii(new Oi(m2,4),3,0,!0)}cuff(h,B,O,nv);{let I_=new Uint8Array(B,O[3],nv*4),W_=new Uint8Array(B,O[4],nv*4),q=new Uint8Array(nv*4),w={};for(let v=0;v<nv;v++){for(let k in w)delete w[k];for(let k=0;k<4;k++)W_[v*4+k]&&(w[I_[v*4+k]]=(w[I_[v*4+k]]||0)+W_[v*4+k]/255);let[a_,b_,c_]=hinge(w);q[v*4]=a_,q[v*4+1]=b_,q[v*4+2]=c_}at.jt=A2(q,4)}let ix=new Uint16Array(B,O[8]),G=h.l.map(([s,c])=>{let g=new ye;for(let k in at)g.setAttribute(k,at[k]);return g.setIndex(A2(ix.slice(s,s+c),1)),g.boundingSphere=new wn(new F2(0,h.h/2,0),h.h*.72),g.boundingBox=new on(new F2(-.8,0,-.8),new F2(.8,h.h,.8)),g}),map=async(b3,lin_)=>{let tx3=await pic(b3,lin_);return tx3.generateMipmaps=!0,tx3.minFilter=Rn,tx3.anisotropy=4,tx3},b2=t2&&webp(t2),tx=await map(webp(t),h.v>=2),tx2=b2&&h.v!==4?await map(b2,!0):null,J=h.J,X=h.x,r={h,G,tx,tx2,mk2:async()=>map(m?await json2.pic(`a${i19}m.webp`):b2,!0),v2:h.v>=2,v3:h.v>=3,v4:h.v===4,fix:h.fix||null,J,B,O,nv,ix,hip:J[0][1],eye:(J[4][1]+X.leftEye[1])/2+.02,eyeY:X.leftEye[1],hands:[],body:h.body||(h.v>=2?BODY2:BODY[i19]),al:J.map((p,j)=>j===6||j===10?(h.body||(h.v>=2?BODY2:BODY[i19])).up:j===7||j===11?(h.body||(h.v>=2?BODY2:BODY[i19])).fo:1),ad:J.map((p,j)=>isArm(j)?nz(sub(J[j+1],p)):null),jd:HG.slice(0,4).map(q=>nz(sub(J[q[1]+1],J[q[1]])))};if(h.v>=3){let[f0,nf2]=h.mf,M=h.mn.length,D2=new Int8Array(B,O[9],nf2*M*3),Hh2=Math.ceil(nf2/1024),F3=new Float32Array(1024*Hh2*M*4);for(let v=0;v<nf2;v++)for(let m2=0;m2<M;m2++)for(let k=0;k<3;k++)F3[(m2*Hh2*1024+v)*4+k]=D2[(v*M+m2)*3+k]/127*h.ms3[m2];let x=new Bi(F3,1024,Hh2*M,qe,Xe);x.needsUpdate=!0,r.mt=x,r.mi=new wt(f0,nf2),r.nm=M,r.mk=Object.fromEntries(h.mn.map((n,i20)=>[n,i20]))}for(let s=0;s<2;s++){let w=8+s*4,f=19+s*10,S=s?"right":"left",fw=h.hf?h.hf[s]:nz(sub(J[f+4],J[w])),sd2=nz(sub(J[f+2],J[f+8])),up2=nz(cross(fw,sd2));if(s&&(up2=up2.map(v=>-v)),h.hu?up2=nz(add(h.hu[s],fw,-dot(h.hu[s],fw))):up2[1]<0&&(up2=up2.map(v=>-v)),r.hands.push({w,f,fw,up:up2,sd:nz(add(sd2,fw,-dot(sd2,fw))),ua:sub(J[w-1],J[w-2]),fa:sub(J[w],J[w-1]),fg:FN.map((nm2,k)=>{let a2=J[f+k*2],b3=J[f+k*2+1],d=X[S+nm2+"Distal"]||b3,dir=nz(sub(d,b3)),tip=add(d,dir,k?.017:.02);return{a:a2,b:b3,tip,la:len(sub(b3,a2)),lb:len(sub(tip,b3)),da:nz(sub(b3,a2)),db:nz(sub(tip,b3))}})}),h.hk){let H=r.hands[s],e=sub(J[f+4],J[w]);H.o=[dot(e,H.sd)*h.hk,dot(e,H.up)*h.hk-.008,dot(e,H.fw)*h.hk-.0945]}}return r}var prep=i19=>{let R=RES?.st[i19];return!R||R.fine?null:R.fp||=new Promise(ok=>{let go2=()=>{let t=performance.now(),q=R.fine?{done:1,value:R.fine}:0;for(;!q.done&&performance.now()-t<5;)q=(R.fg||=knead(R)).next();if(!q.done)return setTimeout(go2,12);R.fine=q.value,R.fg=null,ok()};go2()})};function fine(R){if(!R.fine){let g=R.fg||=knead(R),q;do q=g.next();while(!q.done);R.fine=q.value,R.fg=null}return R.fine}var HG=[[6,7],[10,11],[13,14],[16,17],[0,13],[0,16]],hinge=w=>{let b=0,id2=0,sh2=0;return HG.forEach(([p,c],i19)=>{let x=w[p]||0,y=w[c]||0,k=x&&y?4*x*y/(x+y):0;k>b&&(b=k,id2=i19,sh2=Math.min(255,Math.round(255*cl2((x+y-.5)/.4,0,1))))}),[id2,Math.min(255,Math.round(255*b)),sh2]},wAt=(h,s)=>{let J=h.J,w=J[s?12:8],k=J[(s?29:19)+4],fw=nz(sub(k,w));return{w,fw,ln:len(sub(k,w))}};function cuff(h,B,O,nv){let p=new Uint16Array(B,O[0],nv*4),bi2=new Uint8Array(B,O[3],nv*4),bw=new Uint8Array(B,O[4],nv*4),sl2=new Uint8Array(B,O[5],nv*4),lo2=h.lo,sc2=h.sc;if(!h.cuffed){h.cuffed=1;for(let s of[0,1]){let{w,fw}=wAt(h,s),f=s?11:7,q=s?12:8,ed2=-1;for(let v=0;v<nv;v++){let a2=0,b=0,ia2=-1,fr2=-1;for(let k=0;k<4;k++){let j=bi2[v*4+k],x=bw[v*4+k];if(!x){fr2=k;continue}j===f?(a2+=x,ia2=k):(j===q||j>18+s*10&&j<29+s*10)&&(b+=x)}if(a2+b<128)continue;let P3=[0,1,2].map(k=>p[v*4+k]/65535*sc2+lo2[k]),d=sub(P3,w),t=dot(d,fw);if(sl2[v*4]){let x=cl2((t+.11)/.102,0,1),up2=.026*x*x*(3-2*x);if(up2>0){t-=up2;for(let k=0;k<3;k++)p[v*4+k]=Math.round((P3[k]-fw[k]*up2-lo2[k])/sc2*65535)}t>-.03&&(ed2=Math.max(ed2,t))}else if(t<.016){let g=.13*cl2((.016-t)/.012,0,1);for(let k=0;k<3;k++)p[v*4+k]=Math.round((P3[k]-(d[k]-fw[k]*t)*g-lo2[k])/sc2*65535)}if(sl2[v*4]&&ia2>=0){let mv=Math.round(bw[v*4+ia2]*cl2((t+.004)/.03,0,1));mv&&fr2>=0&&(bw[v*4+ia2]-=mv,bi2[v*4+fr2]=q,bw[v*4+fr2]=mv)}}h.edge=ed2}}}function*knead(R){let{h,B,O,nv,ix}=R,[s0,n0]=h.l[0],p0=new Uint16Array(B,O[0],nv*4),nr2=new Int8Array(B,O[1],nv*4),uv=new Uint16Array(B,O[2],nv*2),bi2=new Uint8Array(B,O[3],nv*4),bw=new Uint8Array(B,O[4],nv*4),sl2=new Uint8Array(B,O[5],nv*4),id2=new Map,V=[],F3=[],isA=j=>j>18||j===7||j===8||j===11||j===12||h.cab&&(j===6||j===10),ex=[Math.abs(h.J[7][0]),Math.abs(h.J[8][0])],cutx=ex[0]-(ex[1]-ex[0])*.1,NU=h.nu||[[.5255,.533,.6255,.6335],[.235,.294]],fwd=sub(h.J[8],h.J[7]),fl2=dot(fwd,fwd),alongA=v=>dot(sub([Math.abs(p0[v*4]/65535*h.sc+h.lo[0]),p0[v*4+1]/65535*h.sc+h.lo[1],p0[v*4+2]/65535*h.sc+h.lo[2]],h.J[7]),fwd)/fl2,isN=v=>{if(h.v===4)return sl2[v*4+1]===9;let x=uv[v*2]/65535,y=uv[v*2+1]/65535;return!sl2[v*4]&&y>NU[1][0]&&y<NU[1][1]&&(x>NU[0][0]&&x<NU[0][1]||x>NU[0][2]&&x<NU[0][3])},NL=R.hands.map(H=>H.fg.map(()=>[1,-1,9])),dorsal=R.hands.map(H=>H.fg.map((f,k)=>{let u0=k?H.up:nz(add(add([0,0,0],H.up,.55),H.sd,.85)),d=nz(add(u0,f.db,-dot(u0,f.db)));return{d,l:cross(f.db,d)}})),aw=new Uint16Array(nv);for(let v=0;v<nv;v++)for(let k=0;k<4;k++)isA(bi2[v*4+k])&&(aw[v]+=bw[v*4+k]);yield;let get2=v=>{let i19=id2.get(v);if(i19!==void 0)return i19;let w={};for(let k=0;k<4;k++)bw[v*4+k]&&(w[bi2[v*4+k]]=(w[bi2[v*4+k]]||0)+bw[v*4+k]/255);return i19=V.length,id2.set(v,i19),V.push({p:[0,1,2].map(k=>p0[v*4+k]/65535*h.sc+h.lo[k]),n:nz([nr2[v*4],nr2[v*4+1],nr2[v*4+2]]),u:[uv[v*2]/65535,uv[v*2+1]/65535],w,s:[sl2[v*4],sl2[v*4+1],sl2[v*4+2],sl2[v*4+3]]}),i19};for(let i19=s0;i19<s0+n0;i19+=3){if(i19%1500||(yield),aw[ix[i19]]<90&&aw[ix[i19+1]]<90&&aw[ix[i19+2]]<90)continue;let t=[ix[i19],ix[i19+1],ix[i19+2]];if(!(h.v>=2?!h.cab&&Math.max(...t.map(alongA))<-.1:Math.max(...t.map(v=>Math.abs(p0[v*4]/65535*h.sc+h.lo[0])))<cutx)){if(t.every(isN)){for(let v of t){let P4=[0,1,2].map(k=>p0[v*4+k]/65535*h.sc+h.lo[k]);R.hands.forEach((H,q)=>H.fg.forEach((f,k)=>{let j=H.f+k*2+1,w=0;for(let z=0;z<4;z++)bi2[v*4+z]===j&&(w+=bw[v*4+z]);if(w<150)return;let e=sub(P4,f.b),y=dot(e,f.db)/f.lb,x=dot(e,dorsal[q][k].l),r=NL[q][k];r[0]=Math.min(r[0],x),r[1]=Math.max(r[1],x),r[2]=Math.min(r[2],y)}))}continue}F3.push(t.map(get2))}}let E=new Map,G=[],mid=(a2,b)=>{let key=a2<b?a2*65536+b:b*65536+a2,i19=E.get(key);if(i19!==void 0)return i19;let A3=V[a2],C=V[b],m=lerp(A3.p,C.p,.5),pa2=add(m,A3.n,-dot(sub(m,A3.p),A3.n)),pb=add(m,C.n,-dot(sub(m,C.p),C.n)),k=dot(A3.n,C.n)<.2?0:A3.s[0]?.45:.72,w={};for(let o of[A3.w,C.w])for(let j in o)w[j]=(w[j]||0)+o[j]/2;let same=A3.s[0]===C.s[0]&&A3.s[1]===C.s[1];return i19=V.length,E.set(key,i19),V.push({p:lerp(m,lerp(pa2,pb,.5),k),n:nz(add(A3.n,C.n)),u:[(A3.u[0]+C.u[0])/2,(A3.u[1]+C.u[1])/2],w,s:same?[A3.s[0],A3.s[1],(A3.s[2]+C.s[2])/2,A3.s[3]]:A3.s}),i19},n_=0;for(let[a2,b,c]of F3){++n_%100||(yield);let x=mid(a2,b),y=mid(b,c),z=mid(c,a2);G.push(a2,x,z,x,b,y,z,y,c,x,y,z)}let own2=v=>{if(v.s[0])return null;let j=0,m=0;for(let x in v.w)v.w[x]>m&&(m=v.w[x],j=+x);if(j<19)return null;let q=j>28?1:0,k=j-19-q*10>>1,d=j-19&1;return{q,k,f:R.hands[q].fg[k],d:d&&m>=.6}};{let T0=new Map,id_=new Map,P_=[],N_=[],K_=[],A_=[];for(let[i19,v]of V.entries()){i19%300||(yield);let o=own2(v);if(!o||!o.d)continue;let f=o.f,y=dot(sub(v.p,f.b),f.db)/f.lb;if(y<.72)continue;let q=(Math.round(v.p[0]*2e4)+32768)*4294967296+(Math.round(v.p[1]*2e4)+32768)*65536+Math.round(v.p[2]*2e4)+32768,g2=id_.get(q);g2===void 0&&(id_.set(q,g2=P_.length),P_.push(v.p),N_.push(v.n),K_.push(cl2((y-.76)/.14,0,1)),A_.push(new Set)),T0.set(i19,g2)}for(let i19=0;i19<G.length;i19+=3){i19%4500||(yield);let t=[T0.get(G[i19]),T0.get(G[i19+1]),T0.get(G[i19+2])];for(let a2=0;a2<3;a2++)for(let b=0;b<3;b++)t[a2]!==void 0&&t[b]!==void 0&&t[a2]!==t[b]&&A_[t[a2]].add(t[b])}for(let r=0;r<6;r++){yield;let q=P_.map((x,i19)=>{let m=[0,0,0],c=0;for(let j of A_[i19])m=add(m,P_[j]),c++;return c>2?lerp(x,m.map(v=>v/c),.55*K_[i19]):x});yield;let o=N_.map((x,i19)=>{let m=x;for(let j of A_[i19])m=add(m,N_[j],.5*K_[i19]);return nz(m)});for(let i19=0;i19<q.length;i19++)P_[i19]=q[i19],N_[i19]=o[i19]}for(let[i19,g2]of T0)V[i19].p=P_[g2],V[i19].n=N_[g2]}let n=V.length,P3=new Float32Array(n*3),N2=new Float32Array(n*4),U=new Float32Array(n*2),I=new Uint8Array(n*4),W2=new Uint8Array(n*4),S=new Uint8Array(n*4),JT_=new Uint8Array(n*4),L2=new Float32Array(n*3),D3=new Float32Array(n*3),OW=[];for(let v of V)OW.length%1e3||(yield),OW.push(own2(v));let ST=R.hands.map(H=>H.fg.map(()=>[1,-1,0]));yield,V.forEach((v,i19)=>{let o=OW[i19];if(!o||!o.d)return;let{q,k,f}=o,e=sub(v.p,f.b),t=dot(e,f.db)/f.lb,x=dot(e,dorsal[q][k].l),z=ST[q][k];z[2]=Math.max(z[2],t),t>.25&&t<.85&&(z[0]=Math.min(z[0],x),z[1]=Math.max(z[1],x))});let wd2=R.hands.map((H,q)=>H.fg.map((f,k)=>{let[a2,b,y1]=ST[q][k],r=NL[q][k],up2=.14,y0=r[2]-up2,ye2=y1-up2;return{c:(r[0]+r[1])/2,w:Math.max((r[1]-r[0])*.6,(b-a2)*.32),m:(y0+ye2)/2,l:(ye2-y0)/2}}));for(let[i19,v]of V.entries()){i19%250||(yield);for(let k=0;k<3;k++)P3[i19*3+k]=(v.p[k]-h.lo[k])/h.sc;N2.set(v.n,i19*4),U.set(v.u,i19*2);let w=Object.entries(v.w).sort((a2,b)=>b[1]-a2[1]).slice(0,4),t=w.reduce((a2,x)=>a2+x[1],0),r=255;w.forEach(([j,x],k)=>{I[i19*4+k]=+j;let y=k===w.length-1?r:Math.round(x/t*255);W2[i19*4+k]=y,r-=y}),S.set(v.s.map(Math.round),i19*4);{let q=hinge(v.w);JT_[i19*4]=q[0],JT_[i19*4+1]=q[1],JT_[i19*4+2]=q[2]}if(!v.s[0]){let H=R.hands[v.p[0]*h.J[8][0]>0?0:1],e=sub(v.p,h.J[H.w]);D3[i19*3]=dot(e,H.sd),D3[i19*3+1]=dot(e,H.fw),D3[i19*3+2]=dot(v.n,H.up)||1e-4}if(L2[i19*3+1]=-9,OW[i19]){let{q,k,f}=OW[i19],e=sub(v.p,f.b),D2=dorsal[q][k],g2=wd2[q][k];L2[i19*3]=(dot(e,D2.l)-g2.c)/g2.w,L2[i19*3+1]=(dot(e,f.db)/f.lb-g2.m)/g2.l,L2[i19*3+2]=dot(v.n,D2.d)}}let g=new ye,A2=(a2,k,z)=>new Ee(a2,k,z);return g.setAttribute("position",A2(P3,3)),g.setAttribute("nw",A2(N2,4)),g.setAttribute("uv",A2(U,2)),g.setAttribute("bi",A2(I,4)),g.setAttribute("bw",A2(W2,4,!0)),g.setAttribute("sl",A2(S,4)),g.setAttribute("jt",A2(JT_,4)),g.setAttribute("nl",A2(L2,3)),g.setAttribute("hd",A2(D3,3)),g.setIndex(A2(n>65535?Uint32Array.from(G):Uint16Array.from(G),1)),g.boundingSphere=R.G[0].boundingSphere,g.boundingBox=R.G[0].boundingBox,g}function shadowOf(P3,box,light){return P3.shm||=new Ce(fine(P3.S),new ue({uniforms:{...P3.u,uInv:{value:new se},uSB:{value:box},uSL:{value:light}},defines:P3.S.v3?{SHADOW:1,V2:1,V3:1,NM:P3.S.nm}:P3.S.v2?{SHADOW:1,V2:1}:{SHADOW:1},vertexShader:VS,fragmentShader:"varying float vA; varying float vH; void main(){ gl_FragColor=vec4(vA*(1.-.8*smoothstep(.0,.15,vH)),0.,0.,1.); }",side:ln,depthTest:!1,depthWrite:!1,transparent:!0,blending:No,blendEquation:104,blendSrc:Fo,blendDst:Fo}))}var blank=()=>new F2,other=S=>S.v4?{...S,v2:!1,v3:!1,v4:!1}:{...S,v2:!0,v3:!0,v4:!0,nm:1,mk:{EYE_Close:0},mt:NONE,mi:new wt,h:{...S.h,v:4,nail:[1,1,1],ref:[[.5,.5,.5],[.5,.5,.5],[.5,.5,.5]]}};function newActor(av,S0){let st2=avDec(av)[0];RES.st[st2]||(st2=RES.st.findIndex(x=>x));let S=S0||RES.st[st2],pv=()=>new F2(0,S.h.cab?-1:Math.abs(S.J[7][0]),Math.abs(S.J[8][0])-Math.abs(S.J[7][0])),u={uB:{value:Array.from({length:117},()=>new le)},uP:{value:Array.from({length:21},blank)},uLo:{value:new le(...S.h.lo,S.h.sc)},uM:{value:new le},uJt:{value:HG.map(q=>new F2(...S.J[q[1]]))},uJn:{value:[0,0,0,0].map(()=>new le)},uJa:{value:[0,0,0,0].map(()=>new le)},uJb:{value:[0,0,0,0].map(()=>new le)},uSi:{value:0},uBd:{value:1},uSw:{value:blank()},uAC:{value:Array.from({length:6},()=>new F2(.4,.4,.4))},uO:{value:0},uMir:{value:0},uGain:{value:1.5},uBoo:BOO,uLv:LVL,map:{value:S.tx},uH:{value:[0,0,0].map(blank)},uE:{value:[0,0,0].map(blank)},uS:{value:[0,0,0].map(blank)},uD:{value:new F2(.35,.55,.75)},uRim:{value:new F2(.3,.3,.4)},uFade:{value:1},uPov:{value:pv()},uKL:{value:Array.from({length:8},()=>new le)},uKM:{value:new le},uKn:{value:[1,2,3,4].map(k=>{let H=S.hands[0],e=sub(H.fg[k].a,S.J[H.w]);return new F2(dot(e,H.sd),dot(e,H.fw),0)}).concat(new F2(S.h.edge,0,0))}};if(S.v2){let d=sub(S.J[8],S.J[7]);Object.assign(u,{map2:{value:S.v4?NONE:S.tx2},uQ:{value:Array.from({length:21},blank)},uG:{value:Array.from({length:21},()=>new le)},uFx:{value:new le},uTn:{value:new le(S.v3?1.24:1.12,S.v3?.62:.55,.58,0)},uPa:{value:new F2(...S.J[7])},uPb:{value:new F2(...d).multiplyScalar(1/dot(d,d))}}),S.v4&&(u.uTn.value.set(1.18,.66,.6,.9),Object.assign(u,{uT4:{value:[0,0,0].map(blank)},uH4:{value:[0,0,0].map(blank)},uR4:{value:[0,0,0].map(()=>new F2(1,1,0))},uOn:{value:blank()},uNc:{value:new F2(...S.h.nail)},uGv:{value:new le(S.h.glove?1:0,0,0,0)}})),S.v3&&Object.assign(u,{uMt:{value:S.mt},uMi:{value:S.mi},uMw:{value:new Array(S.nm).fill(0)}})}let mk=(o,side)=>{let m=new ue({uniforms:o,vertexShader:VS,fragmentShader:S.v4?FS4:S.v2?FS2:FS,side,defines:S.v3?{V2:1,V3:1,NM:S.nm}:S.v2?{V2:1}:{},toneMapped:!S.v2});return S.v2&&disp(m),m.alphaToCoverage=!S.v2,Object.assign(m,{blending:5,blendSrc:S.v2?204:201,blendDst:S.v2?205:200,blendSrcAlpha:201,blendDstAlpha:205}),m},m0=mk(u,Cn),m1=mk({...u,uO:{value:S.v2?.00115:.0016},uPov:{value:pv()}},De),mr2=mk({...u,uMir:{value:1},uFade:{value:.8},uPov:{value:pv()}},De),P3={av,st:st2,S,al:S.h.cab?S.al.slice():S.al,u,mesh:new Ce(S.G[1],m0),line:new Ce(S.G[1],m1),mir:new Ce(S.G[2],mr2),Q:Array.from({length:39},()=>[0,0,0,1]),X:Array.from({length:39},()=>[0,0,0]),ph:Math.random()*9,bl:1+Math.random()*3,fg:[0,1].map(()=>FN.map(()=>({p:0,t:null}))),wr:[null,null],sig:0,spin:0,hit:0,smile:0,sw:[0,0,0],sv:[0,0,0],look:null};return u.uM.value.set(0,0,0,0),P3.line.renderOrder=0,dress(P3,av),P3}function dress(P3,av){if(P3.S.v4)return dress4(P3,av);if(P3.S.v2)return dress2(P3,av);let[st2,h,t,b,a2]=avDec(av),p=P3.u.uP.value,set=(i19,c)=>p[i19].set(...c),W2=lin("#ffffff"),tc2=lin(TOP[t]),bc2=lin(BOT[b]),ac2=lin(ACC[a2][0]),gl2=lin(ACC[a2][1]);P3.av=av,set(0,W2),set(1,tc2),set(2,mul(tc2,.8)),set(3,mul(tc2,.7)),set(4,mul(tc2,.78)),set(5,st2===2?W2:ac2),set(6,bc2),set(7,mul(bc2,.82)),set(8,mul(bc2,.9)),set(9,mul(bc2,.74)),set(10,mul(W2,.95)),set(11,ac2),set(12,mul(W2,.93)),set(13,W2),set(14,st2===1?lin("#2a2e3d"):ac2),set(15,W2),set(16,st2===1?lin("#23262f"):st2===2?ac2:W2),set(17,st2===2?W2:ac2),set(18,gl2),set(19,lin("#3a2f31"));let hd2=lin(HAIR[h][0]),hm2=lin(HAIR[h][1]);set(20,hd2.map((v,i19)=>v*.75+hm2[i19]*.25)),HAIR[h].forEach((c,i19)=>P3.u.uH.value[i19].copy(srgb(c))),EYE[(st2+(h>2?h:0))%3].forEach((c,i19)=>P3.u.uE.value[i19].copy(srgb(c)));let s=srgb(BOT[b]);P3.u.uS.value[0].copy(s).multiplyScalar(.52),P3.u.uS.value[1].copy(s),P3.u.uS.value[2].copy(s).lerp(new F2(1,1,1),.38)}var HAIR2=[["#d3cbf8","#a294e6","#8a78e0","#5b4cc0"],["#7fd0d6","#3f9fb0","#2f8aa0","#175a72"],["#ffb488","#ea7a56","#dd5e3c","#a13a24"],["#ffb9d2","#ec7fa6","#de5b8c","#a2345f"],["#6a6274","#463f52","#3a3346","#221d2c"],["#ffe39a","#e6b252","#d79a34","#96651a"],["#9fdcb6","#5cb287","#3f9a70","#226848"],["#eef1f6","#b9bfcf","#a6aec2","#747c94"]],TOP2=[["#f8f1ea","#c3b3bf"],["#ffd970","#dd9b45"],["#3b4054","#23263a"],["#ffb3cd","#d97a9f"],["#9cc8f5","#5f8fd0"],["#4f9079","#2f5f5a"],["#ee6d64","#ac3a48"],["#c9b6f5","#8f78cc"]],BOT2=[["#3a68d2","#22409a"],["#e2d1b0","#b0946f"],["#7f5f95","#533a6c"],["#3b3e4e","#23253a"],["#7f8f58","#505f3a"],["#a34460","#6b2744"],["#6f94c8","#41639c"],["#adb3c0","#7a8098"]],ACC2=[["#ffbb9f","#e28d77","#4fe9f5"],["#6fe0d0","#33a59f","#8dfff0"],["#ff7fa3","#cc4a78","#ffe071"],["#b49bff","#7a5fd0","#e0d2ff"],["#ffd95e","#dc9e33","#fff3b0"],["#7cbcff","#4680d0","#b0e2ff"],["#f0736a","#b03c4a","#ffae8f"],["#454a5e","#262a3c","#ffffff"]],PAL2={hair:HAIR2.map(h=>h[0]),top:TOP2.map(c=>c[0]),bot:BOT2.map(c=>c[0]),acc:ACC2.map(c=>c[0])},LEAF=[["#8fc22f","#dff0a0"],["#8a5aa8","#ead2f2"],["#dfe6c4","#ffffff"],["#e0644a","#ffd9b8"],["#4fa9b8","#d4f7f2"],["#e8c04a","#fff3c4"],["#5a6070","#d6dbe6"],["#e58ab0","#ffe3ee"]];function pal4(st2){let r=RES?.st[st2]?.h.ref,hx=(c,d)=>c?"#"+c.map(v=>Math.round(255*Math.min(1,Math.max(0,v))**(1/2.2)).toString(16).padStart(2,"0")).join(""):d;return st2===6?{hair:LEAF.map(c=>c[0])}:{hair:[hx(r?.[0],"#7468b8"),...HAIR2.slice(1).map(h=>h[0])],top:[hx(r?.[1],"#e8e0d4"),...TOP2.slice(1).map(c=>c[0])],bot:[hx(r?.[2],"#3b6cc4"),...BOT2.slice(1).map(c=>c[0])]}}var NONE=new Bi(new Uint8Array([0,0,0,255]),1,1);NONE.needsUpdate=!0;var mask=S=>(!S.tx2&&!S.t2p&&(S.t2n=(S.t2n||0)+1)<3&&(S.t2p=S.mk2().then(t=>{S.tx2=t},()=>{S.t2p=null})),!!S.tx2||S.t2n>2),dyed=av=>{let[st2,h,t,b]=avDec(av),S=RES?.st[st2];return!S?.v4||!(h||t&&st2!==6||b&&st2!==6)||mask(S)};function tint(P3){let w=P3.on4,S=P3.S,u=P3.u;if(w){if(w[0]||w[1]||w[2]){if(!mask(S))return;S.tx2?u.map2.value=S.tx2:w.fill(0)}u.uOn.value.set(...w),P3.on4=null}}function dress4(P3,av){let[st2,h,t,b]=avDec(av),u=P3.u,R=P3.S.h.ref,mid=(x,y,k)=>{let p=lin(x),q=lin(y);return p.map((v,i19)=>v+(q[i19]-v)*k)},W2=[.3,.52,.18];P3.av=av,P3.on4=[h?1:0,t&&st2!==6?1:0,b&&st2!==6?1:0],tint(P3);let set=(k,c,hi2,g)=>{u.uT4.value[k].set(...c),u.uH4.value[k].set(...hi2),u.uR4.value[k].set(Math.max(.01,dot(R[k],W2)),g,0)};st2===6?set(0,lin(LEAF[h][0]),lin(LEAF[h][1]),1):(set(0,mid(HAIR2[h][1],HAIR2[h][2],.5),lin(HAIR2[h][0]),.92),set(1,mid(TOP2[t][0],TOP2[t][1],.28),mid(TOP2[t][0],"#ffffff",.25),.95),set(2,mid(BOT2[b][0],BOT2[b][1],.25),mid(BOT2[b][0],"#ffffff",.2),.95))}var MAT={0:[0,1,.55,.012],1:[0,1,.3,.022],2:[0,1,.25,.022],3:[.25,24,.4,.01],4:[.18,18,.4,.014],5:[0,1,.2,.01],6:[.1,10,.5,.02],7:[.35,30,.55,.008],8:[.35,30,.55,.008],9:[.9,46,.7,.006],10:[.45,16,.5,.02],12:[0,1,.34,.012],13:[0,1,.5,.012],14:[0,1,.5,.012],17:[.1,20,.4,.01],18:[.6,40,.4,.01]};function dress2(P3,av){let[,h,t,b,a2]=avDec(av),p=P3.u.uP.value,q=P3.u.uQ.value,g=P3.u.uG.value,set=(i19,x,y)=>{p[i19].set(...lin(x)),q[i19].set(...lin(y))},H=HAIR2[h],C=ACC2[a2],m2=(x,k)=>"#"+[1,3,5].map(i19=>Math.round(parseInt(x.slice(i19,i19+2),16)*k).toString(16).padStart(2,"0")).join("");P3.av=av;for(let i19=0;i19<21;i19++){let m=MAT[i19]||MAT[1];g[i19].set(...m)}set(0,"#ffeadd","#f2bcab"),set(14,"#ffb8a9","#e8978a"),set(1,...TOP2[t]),set(2,m2(TOP2[t][0],.87),m2(TOP2[t][1],.82)),set(3,C[0],C[1]),set(4,...BOT2[b]),set(5,m2(BOT2[b][1],.82),m2(BOT2[b][1],.55)),set(6,"#66494a","#3d2a33"),set(7,"#fdfcff","#b9b3cc"),set(8,C[0],C[1]),set(9,"#ffffff","#bdb8d0"),set(10,C[0],C[1]),set(18,C[2],C[2]),set(12,H[0],H[1]),set(13,H[2],H[3]),set(17,"#f4f2fa","#aaa4c0"),p[20].set(1.08,1.46,1.62)}var samp=(c,t,j,out)=>{let f=t*c.fps%c.n,i19=f|0,k=(i19+1)%c.n,u=f-i19,a2=(i19*19+j)*4,b=(k*19+j)*4,q=c.q;return ql2([q[a2],q[a2+1],q[a2+2],q[a2+3]],[q[b],q[b+1],q[b+2],q[b+3]],u)},off=(c,t)=>{let f=t*c.fps%c.n,i19=(f|0)*3,k=((f|0)+1)%c.n*3,u=f-(f|0),d=c.d;return[d[i19]+(d[k]-d[i19])*u,d[i19+1]+(d[k+1]-d[i19+1])*u,d[i19+2]+(d[k+2]-d[i19+2])*u]};function pose(P3,o){let{S,Q,X}=P3,J=S.J,dt=o.dt,cw=RES.mv[P3.st===1?"walkm":"walkf"],ci2=RES.mv[P3.st===1?"idlem":"idlef"],w=o.w,k=1-Math.exp(-dt*12),arm=o.arm||0;P3.hk=1+(HK-1)*arm;let cab=S.h.cab;if(cab)P3.hk=CW+(S.h.hk-CW)*arm,poseCab(P3,o,arm);else{for(let j=0;j<19;j++){let a2=w<.999?samp(ci2,o.it,j):null,b=w>.001?samp(cw,o.wt,j):null;if(Q[j]=a2&&b?ql2(a2,b,w):a2||b,o.still){let e=o.still[j];if(Q[j]=[0,0,0,1],e)for(let[k2,x]of[[0,[1,0,0]],[1,[0,1,0]],[2,[0,0,1]]])e[k2]&&(Q[j]=qm2(qa2(...x,e[k2]),Q[j]))}}let d0=off(ci2,o.it),d1=off(cw,o.wt),hs2=S.hip,sway=P3.beat||0;if(X[0]=[J[0][0]+(d0[0]*(1-w)+d1[0]*w)*hs2+Math.sin(o.it*1.7)*.006*arm,J[0][1]+(d0[1]*(1-w)+d1[1]*w)*hs2-arm*(.012+.01*sway),J[0][2]+(d0[2]*(1-w)+d1[2]*w)*hs2-arm*.02],arm>.01){let B2=S.body,m=o.play?.side===2?-1:1,sz=P3.sc?.z||0,L2=[.02,.09,.16,.08,.02],tw=Math.sin(o.it*1.7)*.012,lg=len(sub(J[14],J[13]))+len(sub(J[15],J[14])),kb=Math.acos(cl2(1-(B2.cr+.006*sway)/lg,.5,1));X[0]=[X[0][0]+(m*B2.bx*(o.hs?.66:1)+Math.sin(o.it*.9)*.004)*arm,X[0][1]-B2.cr*arm,X[0][2]+(B2.bz+.012*sz)*arm];for(let j=0;j<5;j++)Q[j]=qm2(ql2([0,0,0,1],qa2(1,0,0,L2[j]*B2.ln+.012*sway+(j===1||j===2?.035*sz:0)),arm),Q[j]);for(let j of[5,9])Q[j]=qm2(qa2(1,0,0,L2[2]*B2.ln*arm),Q[j]);for(let[j,e]of[[13,1],[16,-1]])Q[j]=ql2(Q[j],turn(sub(J[j+1],J[j]),[0,0,1],[e*.19,-Math.cos(kb),Math.sin(kb)],[0,0,1]),arm*.92),Q[j+1]=ql2(Q[j+1],turn(sub(J[j+2],J[j+1]),[0,0,1],[e*.15,-Math.cos(kb),-Math.sin(kb)],[0,0,1]),arm*.92),Q[j+2]=ql2(Q[j+2],qa2(0,1,0,e*.22),arm);Q[0]=qm2(qa2(0,1,0,(tw-m*(.05-.1*sz))*arm),Q[0])}if(S.fix&&!o.still)for(let j in S.fix)Q[j]=qm2(Q[j],S.fix[j]);let st2=o.sit||0;if(st2>.001){let T=len(sub(J[14],J[13])),L2=len(sub(J[15],J[14])),an2=.16,ky=J[15][1]+L2*Math.cos(an2),hy=o.sh+.088,dy=cl2(ky-hy,-T*.8,T*.6),dz=Math.sqrt(T*T-dy*dy),br2=Math.sin(o.it*1.5)*.006;X[0]=lerp(X[0],[0,hy+J[0][1]-J[13][1],.055-dz],st2);let B2=[-.2,-.19,-.13,-.05,-.02];for(let j=0;j<5;j++)Q[j]=qm2(qa2(1,0,0,(B2[j]+(j>0&&j<3?br2:0))*st2),Q[j]);for(let j of[5,9])Q[j]=qm2(qa2(1,0,0,B2[2]*st2),Q[j]);for(let[j,e]of[[13,1],[16,-1]])Q[j]=ql2(Q[j],turn(sub(J[j+1],J[j]),[0,0,1],[e*(.056-Math.abs(J[13][0])),dy,dz],[0,1,0]),st2),Q[j+1]=ql2(Q[j+1],turn(sub(J[j+2],J[j+1]),[0,0,1],[e*.035,-Math.cos(an2),Math.sin(an2+(e>0?.06:0))],[0,0,1]),st2),Q[j+2]=ql2(Q[j+2],qa2(0,1,0,e*.13),st2)}if(fk(P3,0,5),o.look){let h=X[4],d=sub(o.look,[h[0],h[1]+.07,h[2]]),yaw=cl2(Math.atan2(d[0],d[2]),-1.05,1.05),pit=cl2(Math.atan2(-d[1],Math.hypot(d[0],d[2])),-.45,.55),q=qm2(qa2(0,1,0,yaw),qa2(1,0,0,pit));P3.hq=P3.hq?ql2(P3.hq,q,1-Math.exp(-dt*7)):q;let m=.82;Q[3]=ql2(Q[3],ql2([0,0,0,1],P3.hq,.45),m*.8),Q[4]=ql2(Q[4],P3.hq,m),fk(P3,3,5)}else P3.hq=null;if(!o.still)for(let[u,s]of[[6,1],[10,-1]]){let q=qa2(0,0,1,s*(S.v2?.16:.085));for(let i19=0;i19<3;i19++)Q[u+i19]=qm2(q,Q[u+i19])}if(fk(P3,5,19),st2>.001)for(let h=0;h<2;h++){let e=h?-1:1,a2=X[h?16:13],d=sub(X[h?17:14],a2),W2=add(add(a2,d,.6),[e*.03,.142,0]);reach(P3,h,W2,nz([-e*.3,d[1]*1.6-.1,1]),nz([e*.22,1,.1]),st2,[e*.85,-.35,-.45])}for(let h=0;h<2;h++){let H=S.hands[h],qh2=Q[H.w];for(let f=0;f<5;f++){let c=f?.3+f*.05+.05*Math.sin(o.it*.8+f):.1,ax=nz(cross(H.fw,H.up)),s=-1;Q[H.f+f*2]=qm2(qh2,qa2(...ax,s*c)),Q[H.f+f*2+1]=qm2(qh2,qa2(...ax,s*c*2.1))}}if(arm>.01&&o.play&&(o.hs?hands2:hands)(P3,o,arm),o.wave>.01){let H=S.hands[1],t=o.wt*9;reach(P3,1,add(X[10],[-.2,.27+Math.sin(t)*.012,.16]),nz([Math.sin(t)*.42-.1,1,.05]),[0,.05,-1],o.wave,[-.8,-.6,.1]);for(let f=0;f<5;f++){let q=Q[H.w];Q[H.f+f*2]=ql2(Q[H.f+f*2],q,o.wave),Q[H.f+f*2+1]=ql2(Q[H.f+f*2+1],q,o.wave)}}fk(P3,19,39)}P3.bl-=dt,P3.bl<0&&(P3.bl=2+Math.random()*3.6);let bk=P3.bl<.14?Math.sin(P3.bl/.14*Math.PI):0;if(P3.smile+=((o.smile||0)-P3.smile)*Math.min(1,dt*6),P3.u.uM.value.set(S.h.ms[0]*bk*(1-P3.smile),S.h.ms[1]*P3.smile,0,0),S.v2&&face2(P3,o,arm),o.vel){for(let i19=0;i19<3;i19+=2){let tg=cl2(-o.vel[i19]*.055,-.12,.12);P3.sv[i19]+=((tg-P3.sw[i19])*60-P3.sv[i19]*9)*dt,P3.sw[i19]+=P3.sv[i19]*dt}P3.u.uSw.value.set(P3.sw[0]+Math.sin(o.it*1.1)*.004,0,P3.sw[2]+Math.sin(o.it*.9+1)*.004)}P3.u.uSi.value=S.v4&&!cab&&o.sit||0,cab&&(P3.u.uBd.value=cl2((Math.min(P3.al[6],P3.al[10])-.85)/.15,0,1));for(let i19=0;i19<4;i19++){let[p,c]=HG[i19],d=S.jd[i19],v=qr2(Q[c],d),e=sub(v,qr2(Q[p],d)),l=len(e),cs2=Math.sqrt(Math.max(.16,1-l*l/4)),n=l>.02?qr2(qc2(ql2(Q[p],Q[c],.5)),nz(e)):[0,0,0],g=i19<2,T_=g&&cab?.55+.45*Math.min(1,P3.al[c]):1;P3.u.uJn.value[i19].set(...n,Math.min(.62,1/cs2-1)),P3.u.uJa.value[i19].set(...g?S.ad[p]:d,g?P3.al[p]/T_-1:0),P3.u.uJb.value[i19].set(...g?S.ad[c]:d,g?P3.al[c]/T_-1:0)}let B=P3.u.uB.value;for(let j=0;j<39;j++){let[x,y,z,s]=Q[j],p=J[j],q=X[j],a2=1-2*(y*y+z*z),b=2*(x*y-z*s),c=2*(x*z+y*s),d=2*(x*y+z*s),e=1-2*(x*x+z*z),f=2*(y*z-x*s),g=2*(x*z-y*s),h=2*(y*z+x*s),i19=1-2*(x*x+y*y),v=isArm(j)?S.ad[j]:null,tk=v&&S.h.cab?.55+.45*Math.min(1,P3.al[j]):1,r=v?P3.al[j]/tk-1:0,u0=v?(a2*v[0]+b*v[1]+c*v[2])*r:0,u1=v?(d*v[0]+e*v[1]+f*v[2])*r:0,u2=v?(g*v[0]+h*v[1]+i19*v[2])*r:0,V0=v?v[0]:0,V1=v?v[1]:0,V2=v?v[2]:0,hs2=isHand(j)?P3.hk:j===5&&S.h.stool?P3.s5:tk,m=[a2+u0*V0,b+u0*V1,c+u0*V2,d+u1*V0,e+u1*V1,f+u1*V2,g+u2*V0,h+u2*V1,i19+u2*V2].map(v2=>v2*hs2);for(let k2=0;k2<3;k2++)B[j*3+k2].set(m[k2*3],m[k2*3+1],m[k2*3+2],q[k2]-m[k2*3]*p[0]-m[k2*3+1]*p[1]-m[k2*3+2]*p[2])}}var FACE3=[[{},{}],[{EYE_Close:.24,BRW_Joy:.22},{MTH_Fun:.62}],[{EYE_Angry:.95,BRW_Angry:.85},{MTH_Neutral:.6}],[{EYE_Surprised:.55,BRW_Surprised:.5},{MTH_O:.24}],[{EYE_Close:1},{MTH_Angry:.5}],[{EYE_Angry:.8,EYE_Close:.2,BRW_Angry:1.05}],[{EYE_Close:.55}]];function face3(P3,o,arm){let M=P3.u.uMw.value,mk=P3.S.mk,dt=Math.min(o.dt||.016,.1),e=0,m=0;o.face?[e,m]=o.face:P3.smile>.5?(e=1,m=1):arm>.5&&o.play&&(e=2,m=2);let T_=P3.f3||={w:new Float32Array(M.length),t:new Float32Array(M.length)};if(T_.t.fill(0),e)for(let k2 in FACE3[e][0])T_.t[mk[k2]]=Math.max(T_.t[mk[k2]],FACE3[e][0][k2]);for(let k2 in FACE3[m][1])T_.t[mk[k2]]=Math.max(T_.t[mk[k2]],FACE3[m][1][k2]);if(o.mw){T_.t.fill(0);for(let k2 in o.mw)T_.t[mk[k2]]=o.mw[k2]}let k=1-Math.exp(-dt*14);for(let i19=0;i19<M.length;i19++)T_.w[i19]+=(T_.t[i19]-T_.w[i19])*k,M[i19]=T_.w[i19];P3.bl<.16&&e!==4&&e!==1&&(M[mk.EYE_Close]=Math.max(M[mk.EYE_Close],Math.sin(P3.bl/.16*Math.PI)))}function face2(P3,o,arm){if(P3.S.v3)return face3(P3,o,arm);let h=P3.S.h,e=0,m=0;o.face?[e,m]=o.face:P3.smile>.5?(e=1,m=1):arm>.5&&o.play&&(e=2,m=2),P3.bl<.15&&e!==4&&(e=P3.bl>.115||P3.bl<.035?6:4);let a2=h.fe[e],b=h.fm[m];P3.u.uFx.value.set(a2[0],a2[1],b[0],b[1])}var HK=1.27,isHand=j=>j===8||j===12||j>18,isArm=j=>j===6||j===7||j===10||j===11;function fk(P3,a2,b){let{Q,X}=P3,J=P3.S.J,L2=P3.al;for(let j=Math.max(1,a2);j<b;j++){let p=PAR[j];X[j]=add(X[p],qr2(Q[p],sub(J[j],J[p])),isHand(p)?P3.hk:L2[p])}}function poseCab(P3,o,arm){let{S,Q,X}=P3,J=S.J,H=S.h,dt=o.dt,it=o.it,w=o.w*(1-arm),ph=o.wt*12,B=S.body,m=o.play?.side===2?-1:1,a5=sm2(arm),k=1-Math.exp(-dt*6),up2=P3.smile*(1-arm),wv=o.wave||0,beat=P3.beat||0,yaw=0,pit=0;if(o.look){let d=sub(o.look,[m*B.bx*arm,.85*J[4][1]+H.stool*a5,B.bz*arm]);yaw=cl2(Math.atan2(d[0],d[2]),-.75,.75),pit=cl2(Math.atan2(-d[1],Math.hypot(d[0],d[2])),-.34,.26)}P3.cy=(P3.cy||0)+(yaw-(P3.cy||0))*k,P3.cp=(P3.cp||0)+(pit-(P3.cp||0))*k,P3.rl=(P3.rl||0)*Math.exp(-dt*9);let q=o.still?[0,0,0,1]:qm2(qa2(0,1,0,P3.cy+Math.sin(ph)*.1*w),qm2(qa2(1,0,0,P3.cp+.05*w),qa2(0,0,1,Math.sin(ph)*.1*w+Math.sin(it*1.25)*.016*(1-w)+P3.rl*arm)));X[0]=[m*B.bx*arm,J[0][1]+(o.still?0:Math.abs(Math.cos(ph))*.026*w+Math.sin(it*2.1)*.004+Math.abs(Math.sin(it*7))*.05*up2)+H.stool*a5+arm*(1-arm)*.55-.014*beat*arm,J[0][2]+B.bz*arm];for(let j=0;j<19;j++)Q[j]=q;let sit=o.sit||0;sit>.001&&(X[0]=lerp(X[0],[0,J[0][1]+o.sh-.325+Math.sin(it*2.1)*.003,-.155],sit));for(let[j,s]of[[13,0],[16,Math.PI]]){let f=Math.sin(ph+s)*.66*w,b=Math.max(0,Math.cos(ph+s))*.8*w,z=arm*(1-arm)*2;if(Q[j]=qa2(1,0,0,-f-z),Q[j+1]=qa2(1,0,0,-f+b+z),Q[j+2]=qa2(1,0,0,-f*.4+b*.5),sit>.001){let sw=Math.sin(it*2.6+s)*.16;Q[j]=ql2(Q[j],qa2(1,0,0,-1.32),sit),Q[j+1]=ql2(Q[j+1],qa2(1,0,0,-1.02+sw),sit),Q[j+2]=ql2(Q[j+2],qa2(1,0,0,-.62+sw),sit)}}for(let j=6;j<12;j++)P3.al[j]=1;fk(P3,0,19);let at=v=>add(X[0],qr2(q,sub(v,J[0]))),T=(h,W2,fw,u,mix)=>rubber(P3,h,at(W2),qr2(q,nz(fw)),qr2(q,nz(u)),mix,qr2(q,[h?-.7:.7,-.6,-.5]),1.02,.1);for(let h=0;h<2;h++){let s=h?-1:1,f=Math.sin(ph)*w*s,b=Math.sin(it*1.7+s)*.005,u=o.still?0:up2,z=Math.sin(it*14+s)*.5,t=it*11;T(h,[s*.292,.402+b+.012*Math.abs(f),.045+.07*f],[s*(.34+.03*b),-.93,.1+.52*f],[s*.84,.3,.46],1),u>.01&&T(h,[s*(.4+.02*z),.6+.02*z,.19],[s*(.26+.22*z),.95,.12],[0,.12,-1],u),h&&wv>.01&&T(h,[-.405+.02*Math.sin(t),.59,.2],[Math.sin(t)*.4-.2,1,.08],[0,.08,-1],wv)}if(arm>.01&&o.play){(o.hs?hands2:hands)(P3,o,arm);let hit=P3.fg.some(F3=>F3.some(f=>f.p>.5));hit&&!P3.ht&&(P3.rl+=(Math.random()-.5)*.05),P3.ht=hit}for(let h=0;h<2;h++){let G=S.hands[h],qh2=Q[G.w],ax=nz(cross(G.fw,G.up)),op2=h?Math.max(up2,wv):up2,pl2=arm>.01&&o.play&&o.near!==!1?1-arm:1;if(pl2>.001)for(let f=0;f<5;f++){let c=(f?.2+f*.035+.05*Math.sin(it*.8+f):.06)*(1-op2)-.1*op2,i19=G.f+f*2,a2=qm2(qh2,qa2(...ax,-c)),b=qm2(qh2,qa2(...ax,-c*(f?2.1:1.6)));Q[i19]=pl2<1?ql2(Q[i19],a2,pl2):a2,Q[i19+1]=pl2<1?ql2(Q[i19+1],b,pl2):b}}fk(P3,19,39),X[5]=[X[0][0],0,X[0][2]],Q[5]=[0,0,0,1],P3.s5=a5<.003?0:a5}function rubber(P3,h,W2,fw,up2,mix,pole,k=1.06,mn2=1){let u=S_W(P3,h),H=P3.S.hands[h],L2=len(sub(W2,P3.X[u]))*k/(len(H.ua)+len(H.fa));P3.al[u]=P3.al[u+1]=P3.al[u]+(Math.max(mn2,L2)-P3.al[u])*mix,reach(P3,h,W2,fw,up2,mix,pole)}var CW=.88,S_W=(P3,h)=>P3.S.hands[h].w-2;function palm(P3,h,W2,fw,up2,mix,pole,bk){let H=P3.S.hands[h];if(!H.o)return reach(P3,h,W2,fw,up2,mix,pole);let sd2=nz(cross(fw,up2)).map(v=>h?-v:v),[x,y,z]=H.o,u=S_W(P3,h);W2=add(add(add(W2,sd2,-x),up2,-y),fw,-z-bk),rubber(P3,h,W2,fw,up2,mix,add(nz([pole[0],0,pole[2]]),[0,1,0],1.6),1.17)}function reach(P3,h,W2,fw,up2,mix,pole){let{Q,X,S}=P3,H=S.hands[h],u=H.w-2,A2=X[u],a2=len(H.ua)*P3.al[u],b=len(H.fa)*P3.al[u+1],w0=X[H.w];mix<1&&(W2=lerp(w0,W2,mix));let d=sub(W2,A2),L2=len(d),mx=(a2+b)*.995;L2>mx&&(d=d.map(v=>v*mx/L2),L2=mx,W2=add(A2,d));let D2=d.map(v=>v/L2),pp2=nz(add(pole,D2,-dot(pole,D2))),c=cl2((a2*a2+L2*L2-b*b)/(2*a2*L2),-1,1),s=Math.sqrt(1-c*c),E=add(add(A2,D2,a2*c),pp2,a2*s),hx=nz(cross(pp2,D2)),ud2=nz(H.ua),fd2=nz(H.fa),h0=nz(cross(ud2,[0,0,1])),qu2=turn(ud2,h0,sub(E,A2),hx),qf2=turn(fd2,nz(cross(fd2,[0,0,1])),sub(W2,E),hx),qh2=turn(H.fw,H.up,fw,up2);Q[u]=mix<1?ql2(Q[u],qu2,mix):qu2;let rel=qm2(qc2(qf2),qh2),ax=fd2,tw=2*Math.atan2(rel[0]*ax[0]+rel[1]*ax[1]+rel[2]*ax[2],rel[3]),t2=Math.atan2(Math.sin(tw),Math.cos(tw)),qf22=qm2(qf2,qa2(...ax,t2*.55));Q[u+1]=mix<1?ql2(Q[u+1],qf22,mix):qf22,Q[H.w]=mix<1?ql2(Q[H.w],qh2,mix):qh2,fk(P3,u+1,u+3)}function finger(P3,h,f,tgt,m,pu2=.1){let{Q,X,S}=P3,H=S.hands[h],F3=H.fg[f],qh2=Q[H.w],J=S.J,t=add(J[H.w],qr2(qc2(qh2),sub(tgt,X[H.w])),1/P3.hk),d=sub(t,F3.a),L2=len(d),mn2=Math.abs(F3.la-F3.lb)+.006,mx=F3.la+F3.lb-8e-4,l2=cl2(L2,mn2,mx),D2=d.map(v=>v/(L2||1)),p0=f?H.up:nz(add(add([0,0,0],H.up,pu2),H.sd,1)),pp2=nz(add(p0,D2,-dot(p0,D2))),c=cl2((F3.la*F3.la+l2*l2-F3.lb*F3.lb)/(2*F3.la*l2),-1,1),s=Math.sqrt(1-c*c),E=add(add(F3.a,D2,F3.la*c),pp2,F3.la*s),T_=add(F3.a,D2,l2),a2=qm2(qh2,turn(F3.da,H.up,sub(E,F3.a),H.up)),b=qm2(qh2,turn(F3.db,H.up,sub(T_,E),H.up)),i19=H.f+f*2;Q[i19]=m<1?ql2(Q[i19],a2,m):a2,Q[i19+1]=m<1?ql2(Q[i19+1],b,m):b}var sm2=x=>(x=cl2(x,0,1),x*x*(3-2*x)),HV=.01,HI=.021,PR=.0036,TIP=[{0:[-.003,.316,-.02],1:[.003,.289,-.018],2:[.01,.245,-.012]},{0:[0,.304,0],1:[.003,.2445,0],2:[-.004,.233,0],3:[-.004,.266,0]}],FREE=[{3:[-.019,.015,.209,2,.8],4:[-.046,.028,.17,2,.5]},{4:[.1,.014,.279,3,.75]}];function sweep(P3,g,t,nx0,kt0){let c=P3.sc||={z:0,a:0,b:0,w:0,t0:-1e9,d:100,n:-1e9,k:kt0,ret:0,mv:0};t<c.t0-400&&(c.t0=c.n=-1e9,c.k=kt0);let fire=(w,q)=>{let gap=w-c.n,f=cl2(gap/240,.5,1);c.n=w,c.a=c.z,c.w=0,c.q=q||0,c.b=q?q>0?.5+.5*f:.5-.5*f:c.z>.5?.5-.5*f:.5+.5*f,q&&Math.abs(c.b-c.z)<.3&&(c.a=cl2(c.z-q*.22,0,1)),c.t0=w-14,c.d=gap<170?Math.max(55,gap*.72):108,c.ret=0};g.on!==!1&&(nx0<20&&Math.abs(t+nx0-c.n)>70&&fire(t+nx0,g.nd),kt0!==c.k&&(c.k=kt0,kt0>-1e8&&t-kt0<300&&(Math.abs(kt0-c.n)>110||g.dir&&c.q&&g.dir!==c.q)&&fire(kt0,g.dir))),(c.q?!c.ret&&nx0>260&&t-c.n>150:c.b>.5&&nx0>330&&t-c.n>118)&&(c.a=c.z,c.b=c.q?.5:0,c.t0=t,c.d=c.q?220:150,c.ret=1),c.w=nx0<100&&nx0>=20&&t-c.n>110?(c.b>.5?.15:-.13)*sm2((100-nx0)/75):c.w*.8;let z=c.a+(c.b-c.a)*sm2((t-c.t0)/c.d)+c.w;return c.lift=c.ret?Math.sin(cl2((t-c.t0)/c.d,0,1)*Math.PI):0,c.ret||(c.mv+=z-c.z),c.z=z,c}var env=(hold,a2,u,lo2,mid,hi2,k=1)=>{if(hold)return lo2;let y=lo2+(hi2-lo2)*sm2(a2/(74*k))-(hi2-mid)*sm2((a2-95)/190);return u<200&&(y=Math.max(y,mid+(hi2-mid)*sm2((200-u)/95)*sm2(a2/60))),u<62?Math.min(y,lo2+(hi2-lo2)*(1-((62-u)/62)**2)):y};function hands(P3,o,arm){let g=o.play,m=g.side===2?-1:1,c=o.step,dt=o.dt,t=g.t,{X,S}=P3,lane=s=>m>0||!s?s:8-s,kt2=s=>g.kt[lane(s)],dn2=s=>!!g.down[lane(s)],nx=s=>{let n=g.next?g.next[lane(s)]:1e9;return n===void 0||n<-20?1e9:Math.max(0,n)},near=o.near!==!1,tf2=q=>[c[0]+c[3]*q[0]+c[4]*q[2],c[1]+q[1],c[2]-c[4]*q[0]+c[3]*q[2]],td2=q=>[c[3]*q[0]+c[4]*q[2],q[1],c[3]*q[2]-c[4]*q[0]],mx=q=>[m*q[0],q[1],q[2]],sc2=sweep(P3,g,t,nx(0),kt2(0)),sz=sc2.z,live=g.on!==!1,it=o.it,busy=0;for(let s=0;s<8;s++)(dn2(s)||t-kt2(s)>=0&&t-kt2(s)<900||nx(s)<900)&&(busy=1);P3.bz=(P3.bz??0)+((live&&busy?1:0)-(P3.bz??0))*(1-Math.exp(-dt*(busy?9:2.6)));let bz=P3.bz,hit=0;for(let q=0;q<2;q++){let h=q===0==m>0?0:1,M=MAP[q],F3=P3.fg[h],hd2=(P3.hd||=[0,1].map(()=>({r:0,d:0,x:0,f:0})))[h],mid=bz?HV:HV*.8,hi2=HV+(HI-HV)*bz,rl2=0,sx=0,sw=0,fz=0,fw_=0,au2=1e9,uu2=1e9,hh2=0,fl2=0;for(let s in M){let f=F3[M[s]],on2=dn2(+s),r=t-kt2(+s),hold=on2||r>=0&&r<38,u=nx(+s);hold&&(f.up=t),f.up>t+5&&(f.up=-1e9);let a2=t-(f.up??-1e9),y=env(hold,a2,u,-PR,mid,hi2);f.h=f.h===void 0?y:f.h+(y-f.h)*(1-Math.exp(-dt*(y<f.h?130:70))),f.p=cl2(1-(f.h+PR)/.008,0,1),f.fs=(f.fs||0)+(sm2((u-70)/110)*sm2((a2-30)/90)-(f.fs||0))*(1-Math.exp(-dt*24)),fl2+=f.fs/3,hh2||=hold,au2=Math.min(au2,a2),uu2=Math.min(uu2,u),hit=Math.max(hit,f.p);let w=Math.max(hold?1:0,u<90?1-u/90:0,a2<60?.8*(1-a2/60):0),k=[-1,-.45,.35,.95,1][M[s]];rl2+=k*w;let W2=w+.12;sx+=KEY[s].x*W2,fz+=(KEY[s].z>.26?1:-1)*w,fw_+=w,sw+=W2}let e=1-Math.exp(-dt*38),cx=q?.0505:-.0253,by=env(hh2,au2,uu2,0,.35,1,1.05)*bz;hd2.r+=(cl2(rl2,-1.1,1.1)*bz-hd2.r)*e,hd2.d+=(by-hd2.d)*(1-Math.exp(-dt*60)),hd2.x+=((sx/sw-cx)*bz-hd2.x)*(1-Math.exp(-dt*24)),hd2.f+=((fw_?fz/fw_:0)*bz-hd2.f)*(1-Math.exp(-dt*24));let jx=Math.sin(it*1.3+q*2)*.0014,jz=Math.sin(it*1.05+q*4+1)*.0016,lf2=q?0:sc2.lift*.012,Wn2,yn2,E0,dy,W0;q?(yn2=.15,Wn2=[.042,1.05,.42],dy=hd2.r*.085+Math.sin(it*.8)*.014,W0=[Wn2[0]+hd2.x*.3+jx,Wn2[1]+.0085*hd2.d,Wn2[2]+jz+.006*hd2.f+.003*hd2.d],E0=[W0[0]-.05,W0[1]+.05,W0[2]+.222]):(yn2=Math.PI/2-(.27-(.3-.24*fl2)*sz),Wn2=[-.168,1.044,.293-.058*sz],dy=hd2.r*-.05+Math.sin(it*.7)*.012,W0=[Wn2[0]+hd2.x*.3+jx-.003*hd2.d,Wn2[1]+.006*hd2.d+lf2,Wn2[2]+jz+.0045*hd2.f],E0=[W0[0]-.226,W0[1]+.034,W0[2]+.046-.03*sz]);let yaw=yn2+dy,ro2=hd2.r*(q?.13:.16);if(bz<.999){let R=q?[.04,1.052,.396]:[-.144,1.05,.33],ry=q?.13:.8;W0=lerp(R,W0,bz),yaw=ry+(yaw-ry)*bz,E0=lerp(q?[-.01,1.1,.618]:[-.31,1.105,.47],E0,bz)}let wr2=P3.wr[h]=P3.wr[h]?lerp(P3.wr[h],W0,1-Math.exp(-dt*70)):W0,sg=q?1:-1,fwn=[Math.sin(yaw),0,-Math.cos(yaw)],sd2=[Math.cos(yaw),0,Math.sin(yaw)],cr2=Math.cos(ro2),sr2=Math.sin(ro2),upv=[sd2[0]*sr2*sg,cr2,sd2[2]*sr2*sg],fw=nz([fwn[0],-.04+.035*hd2.d,fwn[2]]);if(palm(P3,h,tf2(mx(wr2)),td2(mx(fw)),td2(mx(upv)),arm,sub(tf2(mx(E0)),X[S.hands[h].w-2]),q?0:.014),!near)continue;let cy=Math.cos(yaw-yn2),sy=Math.sin(yaw-yn2),ride=p=>{let d=sub(p,Wn2),x=d[0]*cy-d[2]*sy,z=d[0]*sy+d[2]*cy,l=x*sd2[0]+z*sd2[2];return[wr2[0]+x+sd2[0]*l*(cr2-1),wr2[1]+d[1]-l*sr2*sg,wr2[2]+z+sd2[2]*l*(cr2-1)]};for(let f=0;f<5;f++){let s=0;for(let z in M)M[z]===f&&(s=+z);let st2=F3[f],p,k=0;if(s){let K=KEY[s],[px,pz,pk]=TIP[q][f];p=[K.x+px,K.y+.0075+(q?0:.005*sz*st2.fs),pz+pk*sz-(q?0:.034*sz*st2.fs)],k=cl2(1.35-(st2.h+PR)/(HV*1.1),0,1)}else{let[x,y,z,n,a2]=FREE[q][f];if(p=[x,1.0065+y+((F3[n].h??HV)-HV)*a2,z],!q){let w=yn2-Math.PI/2+.27,cw=Math.cos(w),sw_=Math.sin(w),d0=x+.168,d2=z-.293,b2=f===4?1:.8;p[0]+=(Wn2[0]+d0*cw-d2*sw_-x)*b2,p[2]+=(Wn2[2]+d0*sw_+d2*cw-z)*b2}}let r=ride(p),b=s?st2.h:0,cu2=Math.max(0,(s?st2.h:F3[FREE[q][f][3]].h??HV)-HV)*.55;r[1]+=b-hd2.d*(q?.0085:.006)*.55,r[0]-=fwn[0]*cu2,r[2]-=fwn[2]*cu2,k?(p[1]+=b,p=lerp(r,p,k)):p=r,p[1]=Math.max(p[1],1.0065+.0075-PR),st2.t=st2.t?lerp(st2.t,p,1-Math.exp(-dt*140)):p,finger(P3,h,f,tf2(mx(st2.t)),arm)}}P3.beat=Math.max(hit,(P3.beat||0)*Math.exp(-dt*7))*.8}var TP2={1:[.015,.288],2:[-.007,.242],3:[-.002,.295],4:[.002,.246],5:[-.011,.301],6:[-.004,.237],7:[.004,.285],8:[.008,.302]},HOLD=[{W:[-.128,1.05,.374],y:.23,f:[[-.033,.009,.286],[-.035,.01,.226],[-.072,.016,.188],[-.098,.017,.19],[-.121,.015,.223]]},{W:[.066,1.05,.408],y:-.045,f:[[.011,.008,.302],[.019,.01,.248],[.057,.011,.236],[.0935,.015,.233],[.115,.012,.272]]}],SPIN={W:[-.147,1.049,.37],y:-.045,f:[[-.038,.011,.29],[-.076,.015,.19],[-.123,.012,.178],[-.169,0,.19],[-.208,0,.224]]},toH=(q,W2,y)=>{let d=[q[0]-W2[0],q[2]-W2[2]],c=Math.cos(y),s=Math.sin(y);return[d[0]*c+d[1]*s,q[1],d[0]*s-d[1]*c]},HL=HOLD.map(H=>H.f.map(q=>toH(q,H.W,H.y))),SL=SPIN.f.map(q=>toH(q,SPIN.W,SPIN.y)),KL=Object.fromEntries(Object.entries(TP2).map(([k,[dx,z]])=>{let K=KEY[k>7?3:k];return[k,[K.x+dx,0,z]]}));function hands2(P3,o,arm){let g=o.play,m=g.side===2?-1:1,c=o.step,dt=o.dt,t=g.t,{X,S}=P3,lane=s=>m>0||!s?s:8-s,kt2=s=>g.kt[lane(s)],dn2=s=>!!g.down[lane(s)],nx=s=>{let n=g.next?g.next[lane(s)]:1e9;return n===void 0||n<-20?1e9:Math.max(0,n)},near=o.near!==!1,tf2=q=>[c[0]+c[3]*q[0]+c[4]*q[2],c[1]+q[1],c[2]-c[4]*q[0]+c[3]*q[2]],td2=q=>[c[3]*q[0]+c[4]*q[2],q[1],c[3]*q[2]-c[4]*q[0]],mx=q=>[m*q[0],q[1],q[2]],ez=r=>1-Math.exp(-dt*r),sc2=sweep(P3,g,t,nx(0),kt2(0)),live=g.on!==!1,it=o.it,busy=0;for(let s=0;s<8;s++)(dn2(s)||t-kt2(s)>=0&&t-kt2(s)<900||nx(s)<900)&&(busy=1);P3.bz=(P3.bz??0)+((live&&busy?1:0)-(P3.bz??0))*ez(busy?9:2.6);let bz=P3.bz,hit=0,Z=P3.z2||={up:Array(8).fill(-1e9),own:0,sk:0},K=[];for(let s=1;s<8;s++){let on2=dn2(s),r=t-kt2(s),hold=on2||r>=0&&r<38,u=nx(s);hold&&(Z.up[s]=t),Z.up[s]>t+5&&(Z.up[s]=-1e9);let a2=t-Z.up[s];K[s]={hold,u,a:a2,w:hold?1:Math.max(u<120?.95*(1-u/120):0,a2<60?.8*(1-a2/60):0)}}{let a2=K[1],b=K[3];(a2.hold||a2.u<90)&&(b.hold||b.u<90)&&(a2.hold&&b.hold||Math.abs((a2.hold?0:a2.u)-(b.hold?0:b.u))<55)?Z.own=1:!b.hold&&b.a>70&&(b.u>200||b.u<110)&&(Z.own=0)}{let u=nx(0),a2=t-kt2(0),go2=live&&(u<155||a2>=0&&a2<135||u<340&&a2<340&&a2>=0);Z.sk+=((go2?1:0)-Z.sk)*ez(go2?a2<60&&a2>=0?75:30:13),Z.sk<.002&&(Z.sk=0)}let sk=Z.sk*bz,tb=Math.max(K[1].w,Z.own?0:K[3].w),tw=P3.tw=(P3.tw??0)+(tb-(P3.tw??0))*ez(tb>(P3.tw??0)?70:14),zz=(sc2.z-.3)*sk*(1-.82*tw);for(let q=0;q<2;q++){let h=q===0==m>0?0:1,F3=P3.fg[h],hd2=(P3.hd||=[0,1].map(()=>({r:0,d:0,x:0,f:0})))[h],M=q?[Z.own?[5,3]:[5],[4],[6],[],[7]]:[Z.own?[1]:[1,3],[2],[],[],[]],mid=bz?HV:HV*.8,hi2=HV+(HI-HV)*bz,au2=1e9,uu2=1e9,hh2=0,fz=0,fw_=0,rl2=0,mvx=0,fin=M.map((L2,f)=>{let st2=F3[f];if(!L2.length)return st2.p=0,null;let hold=!1,a2=1e9,u=1e9,s=L2[0],b=-1;for(let k of L2){let e2=K[k];hold||=e2.hold,a2=Math.min(a2,e2.a),u=Math.min(u,e2.u),e2.w>b+.001&&(b=e2.w,s=k)}b<.001&&(s=st2.s2&&L2.includes(st2.s2)&&a2<260?st2.s2:L2[0]),st2.s2=s;let y=env(hold,a2,u,-PR,mid,hi2);st2.h=st2.h===void 0?y:st2.h+(y-st2.h)*ez(y<st2.h?130:70),st2.p=cl2(1-(st2.h+PR)/.008,0,1),hh2||=hold,au2=Math.min(au2,a2),uu2=Math.min(uu2,u),hit=Math.max(hit,st2.p);let w=Math.max(0,b);rl2+=[-1,-.45,.3,.8,1][f]*w,fz+=(KEY[s].z>.26?1:-1)*w,fw_+=w,q||(mvx+=(s===3?.022:s===2?.01:-.002)*w);let two=L2.length>1&&K[5].w>.3&&K[3].w>.3&&q;return{s:q&&s===3?8:s,two,w}}),by=env(hh2,au2,uu2,0,.35,1,1.05)*bz;hd2.r+=(cl2(rl2,-1.1,1.1)*bz-hd2.r)*ez(38),hd2.d+=(by-hd2.d)*ez(60),hd2.x+=(mvx*bz-hd2.x)*ez(30),hd2.f+=((fw_?fz/Math.max(1,fw_):0)*bz-hd2.f)*ez(24);let H=HOLD[q],e=q?0:sk,jx=Math.sin(it*1.3+q*2)*.0014,jz=Math.sin(it*1.05+q*4+1)*.0016,W0=lerp(H.W,SPIN.W,e),yaw=H.y+(SPIN.y-H.y)*e+.13*e*tw;W0=[W0[0]+jx+(q?hd2.r*.006:hd2.x*(1+.5*e)),W0[1]+.008*hd2.d+(q?0:sc2.lift*.01*e),W0[2]+jz+.005*hd2.f+.0025*hd2.d-(q?0:.062*zz)],yaw+=q?hd2.r*.07+Math.sin(it*.8)*.012:(K[2].w*.15-K[3].w*(Z.own?0:.05))*bz*(1-.5*e)+Math.sin(it*.7)*.012;let ro2=hd2.r*(q?.11:.1)-(q?0:.1*e);if(!q){let G=S.hands[h],B=G.tb||=[0,1].map(f=>{let F_=G.fg[f],a2=sub(F_.a,S.J[G.w]),v=G.o||[0,0,0],k=G.o?S.h.hk:HK;return[dot(a2,G.sd)*k-v[0],dot(a2,G.up)*k-v[1],dot(a2,G.fw)*k-v[2],(F_.la+F_.lb)*k]}),c_=Math.cos(yaw),s_=Math.sin(yaw),w1=K[1].w,w3=Z.own?0:K[3].w;for(let[f,s,w,l0,l1]of[[0,w3>w1?3:1,Math.max(w1,w3),.97,.988],[1,2,K[2].w,0,.985]])if(w>.01){let b=B[f],dx=KL[s][0]-W0[0]-c_*b[0]-s_*b[2],dz=KL[s][2]-W0[2]-s_*b[0]+c_*b[2],L2=Math.hypot(dx,dz),v=W0[1]+b[1]-1.0125,r=k=>Math.sqrt(Math.max(1e-6,(b[3]*k)**2-v*v)),hi_=r(l1),lo2=l0?r(l0):0,mv=(L2>hi_?L2-hi_:L2<lo2?L2-lo2:0)*w*bz/L2;W0[0]+=dx*mv,W0[2]+=dz*mv}}let E0=q?[W0[0]-.03,W0[1]+.05,W0[2]+.225]:[W0[0]-.13+.03*e,W0[1]+.046,W0[2]+.185];if(bz<.999){let R=q?[.062,1.052,.404]:[-.12,1.052,.386],ry=q?.02:.26;W0=lerp(R,W0,bz),yaw=ry+(yaw-ry)*bz}let wr2=P3.wr[h]=P3.wr[h]?lerp(P3.wr[h],W0,ez(e>.3?95:70)):W0,sg=q?1:-1,fwn=[Math.sin(yaw),0,-Math.cos(yaw)],sd2=[Math.cos(yaw),0,Math.sin(yaw)],cr2=Math.cos(ro2),sr2=Math.sin(ro2),upv=[sd2[0]*sr2*sg,cr2,sd2[2]*sr2*sg],fw=nz([fwn[0],-.05+.035*hd2.d,fwn[2]]);if(palm(P3,h,tf2(mx(wr2)),td2(mx(fw)),td2(mx(upv)),arm,sub(tf2(mx(E0)),X[S.hands[h].w-2]),q?.008:0),!!near)for(let f=0;f<5;f++){let st2=F3[f],a2=fin[f],L0=HL[q][f],L2=e?lerp(L0,SL[f],e):L0,b=a2?st2.h-HV:0,cu2=(!q&&!f?.15:1)*Math.max(0,a2?b:(F3[f>2&&q?4:1].h??HV)-HV)*.55,fwd=L2[2]-cu2,y0=1.0065+.0075+(a2?st2.h:L2[1]+b)+(a2?(L2[1]-HV)*.5:0),p=[wr2[0]+sd2[0]*L2[0]+fwn[0]*fwd,y0-hd2.d*.004-L2[0]*sr2*sg*(e?.3:1),wr2[2]+sd2[2]*L2[0]+fwn[2]*fwd];if(!q&&f>2&&e>.02){let y=DISC.y+.0092+sc2.lift*.012;p[1]+=(y-p[1])*sm2(e*1.2)}if(a2){let k=cl2(1.35-(st2.h+PR)/(HV*1.1),0,1)*(a2.w>.02?1:0),T=a2.two?[(KEY[3].x+KEY[5].x)/2+.002,0,.299]:KL[a2.s];if(k){let tgt=[T[0],1.014+st2.h,T[2]];p=lerp(p,tgt,k)}}p[1]=Math.max(p[1],!q&&f>2&&e>.02?DISC.y+.0085:1.0065+.0075-PR),st2.t=st2.t?lerp(st2.t,p,ez(140)):p,finger(P3,h,f,tf2(mx(st2.t)),arm,.7)}}P3.beat=Math.max(hit,(P3.beat||0)*Math.exp(-dt*7))*.8}var D=["M13.7 25.6V61.9H2.5V75.2H13.7V97.6H28.1V75.2H71.9V82.2C71.9 83.8 71.2 84.3 69.4 84.3C67.7 84.3 61.1 84.4 56.2 84.1C58.2 87.6 60.5 93.8 61.2 97.7C69.6 97.7 75.7 97.5 80.3 95.3C84.9 93.1 86.4 89.3 86.4 82.4V75.2H97.5V61.9H86.4V25.6H56.9V20.8H93.3V7.5H6.8V20.8H42.3V25.6ZM71.9 61.9H56.9V56.2H71.9ZM28.1 61.9V56.2H42.3V61.9ZM71.9 44H56.9V38.6H71.9ZM28.1 44V38.6H42.3V44Z","M252.2 51.4H274V55.2H252.2ZM252.2 64.2H274V68H252.2ZM252.2 38.7H274V42.5H252.2ZM205.9 9.1C210.6 14.1 216.5 21.1 219.3 25.4L230.3 17.3C227.2 13.3 221.5 7.1 216.6 2.4ZM238.6 28.7V78H288.3V28.7H267.4L269.3 25.3H295.7V13.7H281L286.3 6.2L272.4 2.4C271.1 5.8 268.7 10.2 266.6 13.7H253.2L256.5 12.3C255.1 9.8 252.4 5.7 250.5 2.7L239 7.2L242.7 13.7H231.3V25.3H254L253.3 28.7ZM206.1 62.6C207 61.7 210.1 61 212.4 61H219.4C216.2 73.5 210 82.7 201.1 87.9C203.8 89.8 208.5 94.8 210.3 97.5C215.1 94.4 219.3 90.1 222.8 84.7C230.3 94 241.3 95.8 258.4 95.8C270.5 95.8 283.4 95.5 294.4 94.8C295.1 90.9 297 84.4 299 81.5C287 82.7 269.5 83.4 258.7 83.4C244.2 83.3 234 82.2 228.3 73.5C230.7 67.3 232.5 60.2 233.7 52.1L226.8 49.6L224.6 49.9H219.6C224.6 43.3 230.4 34.7 234 29.3L225.4 25.5L224.2 26H204V37.4H215.2C212 42 208.6 46.4 207.1 47.9C205.1 50 203.4 50.8 201.7 51.2C202.9 53.7 205.4 59.7 206.1 62.6Z","M320.3 40.6H333.9V47H320.3ZM334.8 62.7C337.8 68.4 340.7 76.1 341.6 81.1L352.1 76.1C351 71.2 347.9 63.8 344.7 58.2ZM309.7 59.4C308.2 68.2 305.5 77.4 301.6 83.3C304.3 84.8 309.1 88.3 311.3 90.2C312.1 88.9 312.9 87.4 313.7 85.7C315.2 89 316.7 93.6 317.2 96.9C322.7 96.9 326.9 96.7 330.4 94.8C333.9 92.8 334.7 89.5 334.7 84V58H347.1V29.5H307.9V58H321.9V83.7C321.9 84.7 321.6 85 320.5 85L314.1 84.9C317.1 78.3 319.7 69.9 321.3 61.9ZM318.6 5.1C319.6 7.6 320.6 10.6 321.4 13.4H304.2V26H350.2V13.4H336.1C335.2 10 333.5 5.7 331.9 2.3ZM363.8 2.7C363.7 11 363.8 19.4 363.5 27.8H351.5V40.7H362.7C360.9 59.2 356.2 76.4 343.2 88.7C346.9 90.9 351 94.7 353.2 97.9C361.8 89.3 367.4 78.6 370.9 66.9V81.5C370.9 88.9 371.8 91.3 373.7 93.2C375.5 95 378.6 95.9 381.1 95.9C382.9 95.9 385.4 95.9 387.4 95.9C389.3 95.9 391.8 95.6 393.5 94.6C395.5 93.6 396.8 92 397.7 89.4C398.5 87 399 81.6 399.2 76.7C395.6 75.5 390.6 73 388.1 70.6C388.1 75.8 388 80.1 387.8 81.9C387.6 83.8 387.4 84.6 387 84.8C386.8 85.1 386.4 85.2 386 85.2C385.5 85.2 384.9 85.2 384.5 85.2C384 85.2 383.7 85 383.5 84.7C383.3 84.3 383.3 83.3 383.3 81.8V44.1H375.5L375.9 40.7H397V27.8H376.8C377.1 22.6 377.2 17.4 377.3 12.3C380.9 17.2 384.7 23.2 386.3 27.2L396.2 21.1C394.2 16.6 389.4 10 385.4 5.3L377.3 10L377.4 2.7Z","M463.5 34.7V43H443.4V56.8H463.5V82C463.5 83.5 462.9 83.9 461.2 83.9C459.6 83.9 453.5 83.9 449 83.7C451 87.5 453.1 93.5 453.8 97.6C461.7 97.6 467.8 97.3 472.5 95.2C477.2 93 478.6 89.4 478.6 82.3V56.8H497.5V43H478.6V36.8C485.7 30 492 21.5 496.8 14.2L487.1 7.2L483.7 7.9H447.1V21H474.4C471.3 26 467.4 31.1 463.5 34.7ZM402.2 23.5 403.5 37.2 407.9 36.9C406.7 44.4 405.2 51.3 403.8 56.9L418.1 70.7C414.3 76.8 409.2 82.6 402.1 87.5C405.3 89.8 410.2 94.7 412.3 97.8C419.1 92.8 424.4 87.1 428.4 81C432.2 85 435.6 88.7 438 91.8L447.6 79.7C444.7 76.2 440.3 72 435.5 67.5C440 56.1 441.4 44.4 441.7 34.7L446.8 34.3L446.9 21.3L441.8 21.6V16.6H428.3V22.3L424 22.5C424.8 16 425.5 9.5 426 3.4L411.6 2.7C411.3 9.2 410.7 16.2 409.8 23.2ZM418.9 52.6C420 47.4 421 41.8 422 36L428.1 35.6C427.8 42.2 426.8 49.8 424.3 57.4Z"],P2=null;var LW2=498.5,BAR=[104.5,41,92.2,16];function logo(g,x,y,h,fill="#f5f2ff",bar="#ff4d74"){P2||=D.map(d=>new Path2D(d));let k=h/100;g.save(),g.translate(x,y),g.scale(k,k),g.fillStyle=fill;for(let p of P2)g.fill(p);g.fillStyle=bar,g.beginPath(),g.roundRect(...BAR,5),g.fill(),g.restore()}var END=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,NOISE=`float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }`,FOG="vec3 haze(vec3 c,float d,float x){ float f=(1.-exp(-max(0.,d-7.)*.026))*smoothstep(5.6,9.8,x); return mix(c,vec3(.040,.050,.092),f*.42); }",ENV=`float sq(float x){ return x*x; }
float boxl(vec2 d,vec2 h,float s){ vec2 q=1.-smoothstep(h-s*.7,h+s,abs(d)); return q.x*q.y; }
vec3 envc(vec3 w,vec3 r,float s){ float u=r.y; vec3 c=mix(vec3(.040,.034,.050),vec3(.215,.188,.200),smoothstep(-.75,.35,u)); if(w.x>9.5) c=mix(vec3(.026,.032,.056),vec3(.020,.028,.062),smoothstep(-.2,.7,u))+vec3(.20,.15,.17)*exp(-sq((u-.14)*5.))*smoothstep(-.1,.4,r.x)+vec3(.95,.92,1.05)*exp(-sq((u-.80)*9.))*(.55+.45*smoothstep(-.4,.4,-r.x))+vec3(.55,.60,.85)*exp(-sq((u-.42)*14.))*.35;
 if(u>.03&&w.x<9.5){ float t=(2.90-w.y)/u; vec2 q=w.xz+r.xz*t; s+=t*.03; float a=q.x<5.6?boxl(vec2(mod(q.x+7.55,2.7)-1.35,abs(q.y)-1.45),vec2(.14,.75),s)*step(-7.6,q.x):boxl(vec2(q.x-7.45,mod(q.y,2.655)-1.3275),vec2(.14,.62),s)*step(q.x,9.); c+=vec3(1.,.84,.66)*a*min(9.,1.15/(s+.05)); }
 return c; }`,LANES=`uniform vec4 uCA[10]; uniform vec4 uCB[10]; uniform vec4 uCH[10]; uniform vec4 uCS[10]; uniform float uT;
vec3 lcol(int l){ return l==0?vec3(1.,.13,.10):(l==1||l==3||l==5||l==7)?vec3(1.,.97,.92):vec3(.12,.42,1.); }
float llv(int c,int l){ vec4 a=uCA[c],b=uCB[c]; return l==0?a.x:l==1?a.y:l==2?a.z:l==3?a.w:l==4?b.x:l==5?b.y:l==6?b.z:b.w; }
vec3 ringc(float u,int c,float seg){ float a=(fract(.75-u)-.155)/.69; vec3 g=vec3(1.,.335,.125)*(1.02+.10*sin(uT*1.3+uCS[c].y)); g*=mix(1.,.72,step(.001,uCH[c].w)); if(a>0.&&a<1.){ int s=int(a*8.); int l=uCS[c].x>1.5?(s==7?0:s+1):s; float k=1.-smoothstep(.34,.52,abs(fract(a*8.)-.5)); g+=lcol(l)*llv(c,l)*k*2.6; } return g*(.80+.20*seg); }`,MREF=`vec3 mref(vec3 w,vec3 r){ vec3 c=vec3(0.); if(abs(r.z)>.02){ float t=(sign(r.z)*4.25-w.z)/r.z; vec3 h=w+r*t; float dx=mod(h.x+7.55,2.7)-1.35, m=step(-7.6,h.x)*step(h.x,5.6)*step(0.,t), b=.10+.05*t; c+=m*(vec3(1.,.36,.13)*exp(-sq(dx/(.60+b)))*(exp(-sq((h.y-.16)/(.10+b)))*1.0+exp(-sq((h.y-2.1)/(.22+b)))*.55)+vec3(.40,.17,1.)*exp(-sq(dx/(.42+b)))*exp(-sq((h.y-1.58)/(.30+b)))*.95); }
 if(r.x<-.02){ float t=(-9.47-w.x)/r.x; vec3 h=w+r*t; c+=vec3(.10,.34,1.)*exp(-sq(h.z/(1.6+.1*t)))*exp(-sq((h.y-1.8)/(.8+.08*t)))*.42*exp(-t*.10)*step(0.,t); } return c; }`;var N=5.6,W=5.98,ZM=10.9+.4,WALL=[[-9.6,W,-ZM,-N,9],[-9.6,W,N,ZM,9]],ROWS=[[-7.2,5.45,-N,-4.22,2.4],[-7.2,5.45,4.22,N,2.4],[-9.6,-7.78,-2.84,2.84,3.4]],SX=4.36,SY=2.8,STAIR=[5.8,10.06],pair2=(xs2,z,h)=>[1,-1].flatMap(s=>xs2.map(x=>[x,s*z,s>0?0:Math.PI,h])),SOFA2=[-1,1].flatMap(s=>[-.72,-.36,0,.36,.72].map(k=>{let x=-6.063-k*.5,z=s*(1.57+k*.866);return[x-.35,x+.35,z-.306,z+.306,.84]})),grid=(g,w,h,a2,b,c,d,e)=>{let q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,a2),q.addColorStop(.5,b),q.addColorStop(1,a2),g.fillStyle=q,g.fillRect(0,0,w,h)},SHOPS=[{n:"雨夜騎樓",pre:"h",bg:"#141a2c",tiles:["dter","bter","asp","red","con","foam","wood","sofa"],street:{x:0,y:0,top:8.24},mirror:!0,wet:()=>!0,gain:x=>x>9.42?1.25:1.3,spawn:{x:13.9,z:5.2,yaw:1.12,pitch:.03},title:[{me:[11.7,-1.55],p:[16,1.5,1.2],at:[7.6,2.15,.55],fov:50},{me:[12.7,1.72],p:[16.3,1.38,2.9],at:[8,1.42,.3],fov:62}],fog:FOG,env:ENV,mref:MREF,led:"1.,.36,.14",floor:x=>x>9.42?-.12:0,roof:x=>x<5.8?2.66:x<9.6?2.96:7,far:[16.4,14],solids:[...ROWS,[-9.6,-7.1,3.1,N,3.4],[-9.6,-8.7,-N,-2.84,3.4],[-8.92,-7.1,-N,-5.06,3.4],[-6.08,-2.28,-.8,.8,.86],[-.36,2.56,-.94,.94,1.05],...WALL,[5.45,6.18,-5.66,-4.99,3.4],[5.45,6.18,4.99,5.66,3.4],[5.6,6.18,-ZM,-10.18,3.4],[5.6,6.18,10.18,ZM,3.4],[8.76,9.42,-5.64,-5,3.4],[8.76,9.42,5,5.64,3.4],[8.76,9.42,-ZM,-10.26,3.4],[8.76,9.42,10.26,ZM,3.4],[6.52,7.2,4.42,5.04,1.15],[6.34,6.76,-4.82,-4.38,.92],[6.22,6.7,5.18,5.66,1.3],[6.22,7.16,-6.28,-5.7,1.18],[8.4,8.86,-4.99,-4.5,1.2],[8.42,8.9,4.52,4.99,.9],[8.4,8.84,5.76,6.22,1.2],[8.12,8.74,-8.86,-7.04,1.1],[6.02,6.7,-9.78,-9.06,.64],[6.16,6.58,-10.2,-9.78,1.2],[6.16,6.56,9.75,10.18,.66],[9.6,11.56,-4.66,-3.04,1.15],[9.6,11.56,2.98,3.72,1.15],[9.6,11.56,7.16,8.8,1.15],[9.6,11.56,-9.12,-8.38,1.15],[9.78,10.18,10,10.4,.7]],seats:pair2([-4.3625,-3.5375,-5.1875,-2.7125],.735,.43),plate(g,w,h){grid(g,w,h,"#0d1230","#1d1f52");let x0=(w-72-LW2*.92)/2;g.strokeStyle="#ffa884",g.lineWidth=8,g.beginPath(),g.arc(x0+32,h/2,32,0,7),g.stroke(),g.fillStyle="#ffa884",g.beginPath(),g.arc(x0+32,h/2,8,0,7),g.fill(),logo(g,x0+84,h/2-45,92,"#fff4ea")}},{n:"大型遊樂場",pre:"p",bg:"#0b0a16",tiles:["carp","awal","acei","nvt","red","h_bter","h_asp","h_con"],street:{x:SX,y:SY,top:8.62},spawn:{x:13.9,z:1.7,yaw:1.44,pitch:.05},title:[{me:[12.4,-1.05],p:[17.4,SY+1.4,1.9],at:[10.4,SY+1.86,1.35],fov:47},{me:[14.1,1.35],p:[18.3,SY+1.42,2.6],at:[11.2,SY+1.75,.35],fov:64}],led:".13,.85,.95",gate:{in:5.6,out:10.2,z:2.24,top:4.06,lid:5.3,y:SY},gain:x=>x>SX+9.42?1.25:x>STAIR[1]?1.3:1.42,wet:x=>x>STAIR[1],viv:"vec3 viv(vec3 c){ float w=(1.-smoothstep(.09,.17,max(c.g,c.b)/max(c.r,1e-4)))*smoothstep(0.,.02,c.r); c.gb=mix(c.gb,clamp(c.gb,vec2(.0055,.0080),vec2(.0085,.0112)),w); c.b-=.22*max(0.,min(c.r,c.g)-2.5*c.b); return c; }",fog:"vec3 haze(vec3 c,float d,float x){ float k=smoothstep(8.6,11.2,x); return mix(c,mix(vec3(.046,.020,.030),vec3(.040,.050,.092),k),mix((1.-exp(-max(0.,d-6.)*.020))*.34,(1.-exp(-max(0.,d-7.)*.026))*.42*smoothstep(9.9,14.2,x),k)); }",env:ENV.replace("vec3 envc(","vec3 envs(")+`
vec3 envc(vec3 w,vec3 r,float s){ if(w.x>9.9&&w.y>${(SY-.3).toFixed(2)}) return envs(w-vec3(${SX.toFixed(2)},${SY.toFixed(2)},0.),r,s);
 float u=r.y; vec3 c=mix(vec3(.052,.020,.024),vec3(.060,.034,.046),smoothstep(-.75,.35,u))+vec3(1.,.58,.26)*exp(-sq((u-.32)*6.5))*.17+vec3(.40,.34,.95)*exp(-sq((u-.02)*7.))*.07;
 if(u>.03){ float t=(3.42-w.y)/u; vec2 q=w.xz+r.xz*t; s+=t*.03; float a=boxl(vec2(mod(q.x+8.9,2.7)-1.35,abs(q.y)-2.05),vec2(.11,.11),s)*step(-8.6,q.x)*step(q.x,5.); c+=vec3(1.,.74,.46)*a*min(14.,1.5/(s+.04)); }
 if(abs(r.z)>.05){ float t=(sign(r.z)*5.52-w.z)/r.z; vec3 h=w+r*t; c+=vec3(1.,.62,.28)*exp(-sq((h.y-2.67)/(.12+s*t*.6)))*step(-7.3,h.x)*step(h.x,5.6)*min(1.6,.42/(s+.08)); }
 return c; }`,floor:(x,z)=>x>SX+9.42?SY-.12:x>=STAIR[1]?SY:x>STAIR[0]&&Math.abs(z)<2.3?SY*(x-STAIR[0])/(STAIR[1]-STAIR[0]):0,roof:x=>x<5.5?2.98:x<8.1?3.86+(x-5.6)*.496:x<10.4?5.08:x<SX+9.6?SY+2.96:SY+7,far:[SX+16.4,14],solids:[...ROWS,[-9.6,-9.14,4.3,7.6,1.1],[-9.6,-9.58,2.84,9.3,1.1],[-9.6,-9.56,-4.98,-2.84,2.5],[-9.6,-9.46,-9.7,-4.9,2.1],[-8.86,-7.2,-ZM,-8.6,2],[-8.1,-7.2,8.42,ZM,1],[-7.98,-7.14,5.12,5.95,4.4],[-7.98,-7.14,-5.95,-5.12,4.4],[-7.3,5.6,-ZM,-N,4.4],[-7.3,5.6,N,ZM,4.4],[-9.7,-7.2,-ZM,-9.56,4.4],[-9.7,-7.2,9.16,ZM,4.4],[-5.84,-2.52,-.86,.86,.96],[.6,1.6,-.5,.5,1.05],[5.46,10.52,-ZM,-2.1,9],[5.46,10.52,2.1,ZM,9],[5.08,5.46,-3.18,-2.7,.82],[13.13,13.78,-5.64,-5,6.2],[13.13,13.78,5,5.64,6.2],[13.13,13.78,-ZM,-10.26,6.2],[13.13,13.78,10.26,ZM,6.2],[10.9,11.78,-3.82,-3,3.9],[10.62,11.12,2.78,3.96,3.9],[11,11.46,3.6,4.1,3.5],[10.52,11.08,-4.46,-3.86,3.9],[12.76,13.22,-4.98,-4.48,3.7],[12.74,13.2,5.76,6.22,3.8],[12.48,13.1,-8.86,-7.04,3.9],[10.52,11.02,-10.2,-9,3.5],[13.96,15.92,-5.36,-3.72,3.9],[13.96,15.92,3.68,4.42,3.9],[13.96,15.92,7.16,8.8,3.9],[13.96,15.92,-9.12,-8.38,3.9],[14.14,14.54,10,10.4,3.5]],seats:pair2([-4.18,-3.588,-4.772,-2.996,-5.364],.835,.4825),plate(g,w,h){grid(g,w,h,"#4d0911","#8a1420");let x0=(w-76-LW2*.92)/2,st2=r=>{g.beginPath();for(let i19=0;i19<10;i19++){let a2=Math.PI*i19/5,q=i19%2?r*.47:r;g.lineTo(x0+34+q*Math.sin(a2),h/2+2-q*Math.cos(a2))}g.closePath(),g.fill()};g.fillStyle="#ffb52e",st2(40),g.fillStyle="#fff0a8",st2(24),logo(g,x0+86,h/2-45,92,"#fff4ea")}},{n:"英倫書房",pre:"c",bg:"#0c0a0c",tiles:["hbf","brk","wal","pln","stn","cob","slt","grn","pav"],street:{x:2.15,y:0,top:8.4},yard:!0,fsE:.59408,big:{p:[-9.533,2.158],s:[2.12,1.1925],art:[.2578,.0066,.7827,.5325]},cabY:-.06,step:0,idle:{bg:["#0a0705","#20120a","#4c270d"],C:["#ff9a3c","#ffc46a","#d96a1e","#ffdf9e","#b4501a"],G:["#ffe9b8","#ffb04a99","#ff8a2440","#ff8a2400"],F:["#ffb45a","#fff2d8","#ff9a3c"],dim:"#0c0704c0",mark:"#ffd98a",key:["#d98a2e","#fff4e0"],sh:"#140a04a0"},spawn:{x:13.5,z:1.5,yaw:1.4,pitch:.06},title:[{me:[12.55,-1],p:[17.3,1.42,2.25],at:[10.4,1.95,1.42],fov:47},{me:[13.1,1.15],p:[17.2,1.42,2.5],at:[11,1.62,.3],fov:60}],led:"1.,.60,.20",disc:".60,.33,.085",dot:"1.,.66,.24",gate:{in:5.6,out:10.2,z:2.3,top:2.98,lid:3.4,y:0},gain:x=>x>10.2?1.25:1.4,wet:x=>x>10.2,fog:"vec3 haze(vec3 c,float d,float x){ float k=smoothstep(9.6,11.4,x); return mix(c,mix(vec3(.052,.030,.018),vec3(.036,.058,.125),k),mix((1.-exp(-max(0.,d-6.)*.018))*.22,(1.-exp(-max(0.,d-6.)*.024))*.40,k)); }",env:`float sq(float x){ return x*x; }
float boxl(vec2 d,vec2 h,float s){ vec2 q=1.-smoothstep(h-s*.7,h+s,abs(d)); return q.x*q.y; }
vec3 envc(vec3 w,vec3 r,float s){ float u=r.y; vec3 c;
 if(w.x>10.15){ c=mix(vec3(.016,.024,.030),vec3(.052,.092,.215),smoothstep(-.25,.25,u)); c=mix(c,vec3(.026,.046,.125),smoothstep(.3,.95,u));
  if(r.x<-.02){ float t=(10.3-w.x)/r.x; if(t>0.){ vec3 h=w+r*t; float q=s+t*.03; c+=vec3(1.,.50,.17)*(boxl(h.zy-vec2(6.,2.05),vec2(3.2,1.5),q)+boxl(h.zy-vec2(-6.,1.7),vec2(3.3,1.6),q)*.8+boxl(h.zy-vec2(0.,1.3),vec2(.9,1.3),q)*.8)*.40; } }
  else if(r.x>.02){ vec3 h=w+r*((22.8-w.x)/r.x); c+=vec3(1.,.55,.22)*exp(-sq((h.y-1.9)/1.7))*.14*step(abs(h.z),14.); }
  return c; }
 c=mix(vec3(.030,.016,.010),vec3(.060,.032,.018),smoothstep(-.6,.5,u))+vec3(1.,.55,.24)*exp(-sq((u-.25)*5.))*.06;
 float k=smoothstep(4.9,6.5,w.x); // 從書房走到走廊，反光慢慢換過去，地上才不會有一條線
 if(abs(r.z)>.04){ float sg=sign(r.z);
  if(k<.99){ float t=(sg*5.55-w.z)/r.z; if(t>0.){ float q=s+t*.03; vec3 h=w+r*t; c+=(vec3(.085,.200,.600)*boxl(vec2(mod(h.x+7.55,2.7)-1.35,h.y-2.60),vec2(.92,1.50),q)*smoothstep(-9.9-q,-9.2+q,h.x)*(1.-smoothstep(5.2-q,5.9+q,h.x))*.62+vec3(1.,.64,.30)*exp(-(sq(mod(h.x+10.25,5.4)-2.7)+sq(h.y-2.28))/sq(.17+q))*min(1.2,.30/(q+.06)))*(1.-k); } }
  if(k>.01&&r.z<0.){ float t=(-2.25-w.z)/r.z; if(t>0.){ vec3 h=w+r*t; c+=vec3(.085,.200,.600)*boxl(vec2(mod(h.x-6.13,1.78)-.89,h.y-1.75),vec2(.68,.95),s+t*.03)*step(5.9,h.x)*.6*k; } } }
 if(u>.03&&w.y<3.){ float t=(3.08-w.y)/u, e=s+t*.03; vec2 q=w.xz+r.xz*t; bool st=w.x<5.9; vec2 o=st?vec2(mod(q.x+6.875,4.05)-2.025,abs(q.y)-1.75):vec2(mod(q.x-5.95,2.)-1.,q.y), d=normalize(r.xz+1e-4); if(st&&q.y<0.) d.y=-d.y;
  float k1=dot(o,d)/(.17+e*1.35), k2=dot(o,vec2(-d.y,d.x))/(.15+e*.55), a=exp(-k1*k1-k2*k2)*(st?step(-6.9,q.x)*step(q.x,5.3):step(q.x,9.9)); c+=vec3(1.,.66,.33)*a*min(10.,1.5/(e+.04))*mix(1.,.62,smoothstep(.2,.6,e)); } // 吊燈：地板上拉成順著視線的長條，不是一坨
 if(r.x<-.02&&w.x<5.6){ float t=(-9.2-w.x)/r.x; vec3 h=w+r*t; c+=vec3(1.,.40,.10)*boxl(vec2(h.z,h.y-.55),vec2(.46,.40),s+t*.025)*1.7; }
 return c; }`,sky:"float n=ns(d.xz/(k+.35)*3.1)*.6+ns(d.xz/(k+.35)*7.3+4.)*.4; vec3 c=mix(vec3(.0161,.0228,.0710),vec3(.0062,.0098,.0340),smoothstep(.42,.95,k)); c*=1.+(n-.5)*.9*smoothstep(.45,.70,k);",floor:x=>x>11.6?-.12:0,roof:x=>x<5.4?3.5:x<9.9?2.36:x<10.7?2.3:7,far:[18.2,14],solids:[...ROWS.slice(0,2),[-9.6,-8.96,-3.2,1.96,3],[-9.6,-8.9,2.88,N,3],[-9.6,-8.98,-N,-3.16,3],[-8.98,-7.36,-N,-3.5,1.2],[-8.7,-7.86,-2.72,-2.12,3.8],...SOFA2,[-2.22,-1.02,-2.12,2.12,1.2],[5,5.6,-3.16,-2.68,1.35],[5,5.6,2.68,3.16,1.35],...WALL,[5.4,10.58,-ZM,-2.14,9],[5.4,10.58,2.14,ZM,9],[5.77,9.95,-2.3,-1.84,1.1],[7.66,8.16,-2,-1.44,1.7],[7.8,8.2,1.84,2.3,1.1],[9.9,10.6,-2.3,-.93,9],[9.9,10.6,.93,2.3,9],[9.02,9.97,-1.16,-.93,2.4],[9.02,9.97,.93,1.16,2.4],[10.55,11.36,-2.16,-1.52,2],[10.55,11.36,1.52,2.16,2],[10.3,11.68,-ZM,-2.6,1],[10.3,11.68,2.6,ZM,1],[11.7,11.94,4.08,4.32,.3],[11.7,11.94,8.08,8.32,.3],[11.7,11.94,-3.72,-3.48,.3],[11.7,11.94,-7.92,-7.68,.3],[14.9,17.1,-1.1,1.1,1.2],[15.06,15.76,-4.3,-2.8,.95],[15.06,15.76,2.36,3.86,.95],[15.18,15.42,-6.32,-6.08,2.4],[15.18,15.42,5.48,5.72,2.4]],glow(add2,slim){for(let x of[-4.85,-.8,3.25])for(let s of[-1,1])add2(x,3.02,s*1.75,.92,"#ffbd6e",.24);for(let x of[6.95,8.95])add2(x,2.36,0,.62,"#ffbd6e",.2);for(let s of[-1,1]){for(let x of[-7.55,-2.15,3.25])add2(x,2.24,s*5.06,.78,"#ffa04c",.4);add2(5.36,2.1,s*2.92,.7,"#ffa04c",.36),add2(-1.72,1.05,s*1.84,.95,"#ffb45e",.3),add2(10.8,2.32,s*1.86,.95,"#ff9a3c",.55)}add2(-7.94,1,-5.12,.85,"#ffb45e",.26),add2(-9.36,1.42,3.41,.8,"#ffb45e",.24),add2(6.12,2.2,2.06,.62,"#ffa04c",.34);for(let x of[5.96,7.91,9.73])add2(x,2.14,-1.8,.62,"#ffa04c",.32);add2(-8.95,.62,0,1.9,"#ff7a24",.15),add2(-8.9,.5,0,1,"#ffb04a",.3);for(let[x,z]of[[15.3,5.6],[15.3,-6.2],[17.9,11.4],[17.9,-12]])add2(x,1.95,z,1.15,"#ffb050",.42);for(let z of[4.2,8.2,-3.6,-7.8])add2(11.82,.02,z,.55,"#ffb050",.34);if(!slim)for(let z of[-9,-3,4,10])add2(22.2,2,z,4.2,"#ff9a3c",.055)},seats:[[-1.209,-.995,1.414,.509],[-1.209,.995,1.727,.509],[-8.175,-3.774,-.907,.48],...[-3.91,-3.19,2.74,3.46].map(z=>[15.09,z,-Math.PI/2,.45]),...[-1,1].flatMap(s=>[[-6.318,s*1.0215],[-6.666,s*1.6235]].map(p=>[...p,-Math.PI/2-s*Math.PI/6,.46,1]))],plate(g,w,h){grid(g,w,h,"#0b0907","#1d140a");let x0=(w-72-LW2*.92)/2;g.strokeStyle="#d9a24a",g.lineWidth=7,g.beginPath(),g.arc(x0+32,h/2,31,0,7),g.stroke(),g.fillStyle="#ffd98a",g.beginPath(),g.arc(x0+32,h/2,9,0,7),g.fill(),logo(g,x0+84,h/2-45,92,"#ffe3a8")}}],shopOf=i19=>SHOPS[i19]?i19|0:0;var CABS=[];for(let r=0;r<2;r++)for(let i19=0;i19<5;i19++)CABS.push({x:-6.2+i19*2.7,z:r?4.55:-4.55,ry:r?Math.PI:0});var CABY=.05,OX=.335,standAt=(i19,dx=0,dz=.62)=>{let c=CABS[i19],s=c.ry?-1:1;return{x:c.x+s*dx,z:c.z+s*dz,yaw:c.ry}},seatAt=(i19,side=1,dx=0,dz=.62)=>standAt(i19,(side===2?-1:1)*(dx-OX),dz),ROOM={x0:-9.5,x1:14.6,z:10.9},SLIM=matchMedia("(pointer:coarse)").matches,SPOTS=[...[-7.55,-4.85,-2.15,.55,3.25].flatMap(x=>[[x,2.05],[x,-2.05]]),[-6.2,0],[-.8,0],[4.6,0],[-8.75,-6.2],[-8.75,-8.5],[-8.55,6.2],[-8.55,8.2]],STARS=[[3.35,3.3,1.22,.25],[3.35,3.3,-1.22,.25],[.15,3.05,1.02,.21],[.15,3.05,-1.02,.21],[-3,2.92,.85,.17],[-3,2.92,-.85,.17],[-5.9,3.25,1.3,.22],[-5.9,3.25,-1.3,.22],[-9,3.18,-7.35,.2],[-8.05,3.15,7.2,.21],[-9.3,3.35,4.2,.17],[-8.7,3.35,-4.6,.18]],VIZ=`vec3 viz(vec3 d){ vec3 t=pow(clamp(d,0.,1.),vec3(3.08))*.65; float l=dot(t,vec3(.2126,.7152,.0722)); return l+(t-l)*1.15; }
`,cv=(w,h,f,o)=>{let c=document.createElement("canvas");return c.width=w,c.height=h,f(c.getContext("2d",o),w,h),c},tex=c=>{let t=new Fr(c);return t.colorSpace=ze,t.anisotropy=8,t},made={},asset=n=>{let e=window.KH_ASSETS?.[n];return e?made[n]||=URL.createObjectURL(new Blob([Uint8Array.from(atob(e),c=>c.charCodeAt(0))],{type:{json:"application/json"}[n.split(".").pop()]||"image/"+n.split(".").pop()})):"assets/"+(window.KH_MAP?.[n]||n)},json=async n=>{let r=await fetch(asset(n));if(!r.ok)throw Error(n+" "+r.status);let B=await r.arrayBuffer();if(isPack(B))return unpack(B,gun);let o=JSON.parse(new TextDecoder().decode(B));if(!o.gz)return o;if(!window.DecompressionStream)throw Error("瀏覽器版本太舊，更新後再開一次");return new Response(new Blob([un642(o.gz)]).stream().pipeThrough(new DecompressionStream("gzip"))).json()},un642=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;var pre=new Map,began=0,grab=async(n,low)=>{for(let k=0;;k++)try{let r=await fetch(asset(n),low?{priority:"low"}:void 0);if(r.ok)return await r.arrayBuffer();throw r.status===404&&began<2&&window.KH_MAP&&!sessionStorage.kh_re&&(sessionStorage.kh_re=1,location.reload(),await new Promise(()=>{})),Error(n+" "+r.status)}catch(e){if(k>2)throw Object.assign(e,{net:1});await nap(500*3**k)}},get=n=>{let p=pre.get(n);return pre.delete(n),p?p.catch(()=>grab(n)):grab(n)},gun=async b=>window.DecompressionStream?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await import("./c-5FVT5YRQ.js")).gunzipSync(b).slice().buffer,data=async n=>{let b=await get(n);return isPack(b)?unpack(b,gun):JSON.parse(new TextDecoder().decode(b))};data.pic=json.pic=n=>get(n).then(b=>new Blob([b],{type:"image/webp"}));var pict=async(n,o={})=>{let t=await pic(await data.pic(n),o.lin,!0);return o.rep&&(t.wrapS=t.wrapT=as),o.lin&&!o.mip?(t.generateMipmaps=!1,t.minFilter=_e):t.anisotropy=8,t},tileOf=(P3,n)=>(n[1]==="_"?n:P3.pre+"_"+n)+".webp",files=P3=>[...["geo.json","cab.json","at.webp","lm.webp","probe.json",...P3.street?["fs.webp",...P3.yard?[]:["bd0.webp","bd1.webp","bd2.webp","bd3.webp"]]:[]].map(n=>P3.pre+"_"+n),...P3.tiles.map(n=>tileOf(P3,n))];function preload(av,shop=0){if(!(began>1)){for(let n of[...files(SHOPS[shopOf(shop)]),`a${avSt(av)}.json`,"moves.json"])if(!pre.has(n)){let p=grab(n,!0);p.catch(()=>{}),pre.set(n,p)}}}var Hall=class{constructor(canvas,hi2){this.hi=hi2,hi2&&hiOn();let r=this.r=new fl({canvas,antialias:!hi2,alpha:!0,powerPreference:"high-performance"});this.hc=-1,this.hm=new ue({vertexShader:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(0.); }",blending:0}),r.toneMapping=Hi,r.toneMappingExposure=EXPO,this.sc=new Pr,this.sc.background=new Nt("#141a2c"),this.cam=new Oe(66,1,.05,130),this.cam.rotation.order="YXZ",this.cam.position.set(13.6,1.5,5),this.look={yaw:1.2,pitch:.06},this.people=new Map,this.clock=0,this.scr=[],this.tm={value:0},this.mu={value:0},this.lit={value:1},this.px={value:.0011},this.lost=0,canvas.addEventListener("webglcontextlost",()=>{this.lost=performance.now()}),canvas.addEventListener("webglcontextrestored",async()=>{try{await repic()}catch(e){console.error(e)}this.cabK="",this.lost=0,this.back?.()})}build(){}async load(prog,av=0,shop=0){this.unload();let P3=this.shop=SHOPS[shopOf(shop)];CABY=P3.cabY??.05,this.sc.background=new Nt(P3.bg);let f=P3.pre+"_",FAR_=P3.street?["fs",...P3.yard?[]:["bd0","bd1","bd2","bd3"]]:[],all=5+P3.tiles.length+FAR_.length,done=0;began=Math.max(began,1);let st2=p=>p.then(v=>(prog(++done/all),v)),W2=this.W=new zn,[G,C,PR2,lm2,at,ex,,...tl2]=await Promise.all([st2(data(f+"geo.json")),st2(data(f+"cab.json")),data(f+"probe.json"),st2(pict(f+"lm.webp",{lin:1})),st2(pict(f+"at.webp")),Promise.all(FAR_.map(n=>st2(pict(f+n+".webp",{lin:1,mip:1})))),loadActors(data,()=>prog(++done/all),[avSt(av)]),...P3.tiles.map(n=>st2(pict(tileOf(P3,n),{rep:1})))]);if(this.W!==W2)return;this.sc.add(W2),this.sol=this.nodes=null;let[fs2,...bd2]=ex,X={lm:lm2,at,fs:fs2};P3.tiles.forEach((n,i19)=>X["T_"+n.replace(/^h_/,"")]=tl2[i19]),P3.street&&LVL.value.set(9.45+P3.street.x,2*P3.street.y,2*(P3.street.y-.12)),this.probe={...PR2,d:new Uint8Array(un642(PR2.b))},this.scene(G.z?unz(G):G,X,bd2),this.cabinets(C),document.hidden||await nap(),this.glow(),this.ring||this.misc(),this.soft(),this.big4=[lm2,at,...ex,...tl2],this.low&&this.thin();try{await this.prime(av)}catch(e){console.error("prime",e)}for(let t of this.big4)await t.thaw();this.big4=null,began=2,prog(1)}soft(){this.sc.traverse(o=>{let m=o.material;m&&m.blending===ki&&Object.assign(m,{blending:No,blendSrc:ea,blendDst:Fo,blendSrcAlpha:Uo,blendDstAlpha:Fo})})}unload(){let W2=this.W;if(this.W=null,this.cul=[],this.flo=[],this.mir=[],this.lines=[],this.tiny=[],this.scr=[],this.signs=[],this.cabK="",this.vis=this.rn=this.bigP=this.ringM=this.rg=null,this.hc=-1,!W2)return;this.sc.remove(W2);let seen=new Set,kill=t=>{t?.isTexture&&!t.isVideoTexture&&!seen.has(t)&&(seen.add(t),t.dispose(),t.image?.getContext&&(t.image.width=t.image.height=0))};W2.traverse(o=>{o.geometry?.dispose(),o.isInstancedMesh&&o.dispose();for(let m of[].concat(o.material||[])){for(let k in m.uniforms)kill(m.uniforms[k].value);kill(m.map),m.dispose()}})}async deck(av,booth,prog=()=>{},shop=0,wide=booth){this.solo=!0,this.boo=!!booth,this.wide=!!wide,BOO.value=booth?1:0,this.cul=[],this.lines=[],this.flo=[],this.sc.background=null,this.shop=SHOPS[shopOf(shop)],CABY=this.shop.cabY??.05,this.W=this.sc;let[C]=await Promise.all([json(this.shop.pre+"_cab.json"),loadActors(json,prog,[avSt(av)])]),no2=()=>new Ce(new ye,new kn);if(this.big=no2(),this.bigM=no2(),this.waveM=this.big.material,this.cabinets(C),this.misc(),booth&&(this.shM.visible=!1),this.soft(),this.r.setClearColor(0,0),booth){for(let o of[this.rg,this.ringM,this.sub])o&&(o.visible=!1);this.scr[0].sp.parent.visible=!1,this.signs[0].m.visible=!1;let c=cv(1536,320,()=>{}),t=tex(c),dk=disp(new kn({color:"#1c1638",toneMapped:!1}));t.generateMipmaps=!1,t.minFilter=_e;let m=new Ce(new ri(1.6,.372,.05),[dk,dk,dk,dk,dk,disp(new kn({map:t,toneMapped:!1}))]);m.position.set(CABS[0].x-OX,CABY+.826,CABS[0].z+.03),this.sc.add(m),this.panel={g:c.getContext("2d"),t,c,m}}}scene({h,b},X,bd2){let B=typeof b=="string"?un642(b):b,S=this.W,SH=this.shop,ST=SH.street||{x:0,y:0},DEF2=`#define SX ${ST.x.toFixed(3)}
#define SY ${ST.y.toFixed(3)}
#define CX ${(9.45+ST.x).toFixed(3)}
`,mul2=h.mul.toFixed(2),base={uBL:{value:new F2(...h.lo)},uBS:{value:h.sc},lm:{value:X.lm},uT:this.tm,uPx:this.px,uMu:this.mu},VS2=`${DEF2}uniform vec3 uBL; uniform float uBS; uniform float uUS; uniform float uPx; attribute vec4 nw; attribute vec3 cl; attribute vec2 tu; attribute vec2 lu; varying vec4 vN; varying vec3 vC; varying vec2 vU; varying vec2 vL; varying vec3 vW;
void main(){ vec3 p=position*uBS+uBL; vW=p; vC=cl; vU=tu*uUS; vL=lu; vN=nw;
#ifdef OL
 float d=distance(cameraPosition,p); p+=nw.xyz*clamp(d*uPx,.0010,.0085)*nw.w; if(d>16.){ gl_Position=vec4(3.,3.,3.,1.); return; }
 p+=(p-cameraPosition)*min(.02,.0035/max(d,.05)); // 描邊沿著視線往後退 3.5 公厘：畫面上位置不變，只是不會跟貼在一起的面搶著畫（黃護角上一點一點的黑）
#endif
#ifdef MIR
 p.y=2.*(p.x>CX?SY-.12:SY)-p.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,VIV=VIZ+(SH.viv||"vec3 viv(vec3 c){ return c; }"),FS3=(body,fn2="")=>`${DEF2}uniform sampler2D lm; uniform sampler2D map; uniform float uT; uniform float uMu; uniform float uST; varying vec4 vN; varying vec3 vC; varying vec2 vU; varying vec2 vL; varying vec3 vW;
${SH.fog}
${SH.env}
${VIV}
${NOISE}
vec3 dec(vec3 c,float m){ return pow(clamp(c,0.,1.),vec3(2.2))*m; }
${fn2}
void main(){ vec3 c; float al=1.; float dist=length(cameraPosition-vW);
#ifdef MIR
 if(vW.y<(vW.x>CX?SY-.11:SY+.006)) discard;
#endif
${body}
#ifdef MIR
 c*=.86;
#endif
#ifdef LOW
 al=1.;
#endif
#ifndef NOHZ
 c=haze(c,dist,vW.x);
#endif
 gl_FragColor=vec4(c,al);${END}}`,SHINE="vec3 shine(vec3 a,float g){ if(g<.02) return a; vec3 n=normalize(vN.xyz+1e-5), v=normalize(cameraPosition-vW), r=reflect(-v,n); float f=pow(1.-clamp(dot(n,v),0.,1.),4.)*(1.-.85*smoothstep(4.,11.,distance(cameraPosition,vW))), l=dot(a,vec3(.3,.5,.2)), k=clamp(l*5.,.18,1.), w=2.6*length(fwidth(n)); /* 細管子上的反光比一個像素還細，會變成一點一點：依法線變化把反光糊開 */ if(g>.9) return a*.66+envc(vW,r,.10+w)*((a/(l+.012))*.52*(.45+.55*f)+f*.20)*k; return a+envc(vW,r,.16+w)*g*((g>.5?.17:.055)+.75*f)*k; }",L2=`dec(texture2D(lm,vL).rgb,${mul2})`,V=`dec(vC,${mul2})`,KIND={lm:`c=texture2D(map,vU).rgb*${L2};`,sx:`c=shine(texture2D(map,vU).rgb*${V},vN.w);`,at:`c=shine(texture2D(map,vU).rgb*${V}*1.25,vN.w);`,sm:`c=shine(${V},vN.w);`,em:"c=dec(vC,EM);",vz:"c=viz(vC)*1.3;",sg:"c=texture2D(map,vU).rgb*uST;",fs:`vec3 k=clamp(vC,0.,1.); c=dec(texture2D(map,vU).rgb,${mul2})*k*k;${SH.fsE?` { float r=vU.y,t=r<${SH.fsE}?r/${SH.fsE}*3.2:(r-${SH.fsE})/(1.-${SH.fsE}); if(vW.x>12.||abs(vW.z)>14.){ vec3 sk; { vec3 d=normalize(vW-cameraPosition); float k=abs(d.y); ${SH.sky} sk=c; } c=mix(sk,c,smoothstep(.015,.17,t)); } }`:""}`,ol:"c=vec3(.0062,.0048,.0105);",mq:"float k=fract((floor(vW.x*4.)-floor(vW.z*4.)+floor(vW.y*4.))*.25+uT*.85); c=dec(vC,EM)*(.62+.75*smoothstep(0.,.18,k)*(1.-smoothstep(.42,.62,k)));",eq:"bool st=vW.x<-9.; float q=st?floor(vW.z/.262+.5)*1.7+40.:floor(vW.x+.5)*3.1+sign(vW.z)*2., L=.34+.66*abs(sin(uT*2.1+q)*sin(uT*1.27+q*1.7)); L=mix(L,1.,uMu*.45); float y=st?(vW.y-3.34)/.95:(vW.y-1.10)/1.84; c=viz(vC)*mix(.10,1.30,1.-smoothstep(L-.004,L+.004,y));",T_carp:`vec3 a=texture2D(map,vU).rgb; float n=(1.-smoothstep(1.2,5.,dist)); c=a*(1.+n*((ns(vW.xz*260.)-.5)*.55+(ns(vW.xz*90.)-.5)*.28))*${L2}; vec3 v=normalize(cameraPosition-vW); c*=1.+.30*pow(1.-clamp(v.y,0.,1.),4.);`,T_hbf:`vec3 a=texture2D(map,vU).rgb,l=${L2}, v=normalize(cameraPosition-vW); vec3 n=normalize(vec3((ns(vW.xz*vec2(5.,5.))-.5)*.030+(ns(vW.xz*17.)-.5)*.012,1.,(ns(vW.xz*5.+7.)-.5)*.030+(ns(vW.xz*17.+3.)-.5)*.012)); float f=pow(1.-clamp(v.y,0.,1.),3.4), g=dot(a,vec3(.35,.45,.2)); vec3 r=reflect(-v,n); r.y=abs(r.y); c=a*l*(1.-.30*f)+envc(vW,r,mix(.95,.34,smoothstep(.02,.22,f)))*(.006+.48*f)*mix(.55,1.25,smoothstep(.006,.05,g))*clamp(dot(l,vec3(.8))+.35,.35,1.2);`,T_grn:`vec3 a=texture2D(map,vU).rgb,l=${L2}; vec3 n=normalize(cross(dFdx(vW),dFdy(vW))), v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; float f=pow(1.-clamp(dot(n,v),0.,1.),4.); c=a*l+envc(vW,reflect(-v,n),.45)*(.020+.20*f)*clamp(dot(l,vec3(1.2)),.1,1.);`,T_slt:`vec3 a=texture2D(map,vU).rgb,l=${L2}; vec3 n=normalize(cross(dFdx(vW),dFdy(vW))), v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; n=normalize(n+vec3(ns(vW.zy*5.)-.5,0.,ns(vW.yz*5.+3.)-.5)*.10); float f=pow(1.-clamp(dot(n,v),0.,1.),3.); c=a*l+vec3(.10,.17,.38)*(.10+.75*f)*(.45+.9*ns(vW.zy*vec2(1.3,.5)));`,T_red:`vec3 a=texture2D(map,vU).rgb,l=${L2}; vec3 n=normalize(cross(dFdx(vW),dFdy(vW))), v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; n=normalize(n+vec3(ns(vW.zy*9.)-.5,ns(vW.xz*9.+3.)-.5,ns(vW.xy*9.+7.)-.5)*.022); float f=pow(1.-clamp(dot(n,v),0.,1.),4.); c=a*l+envc(vW,reflect(-v,n),.30)*(.040+.34*f)*clamp(dot(l,vec3(1.2)),.1,1.);`},JT=this.JT="float jt(vec2 q,float s,float w){ vec2 e=abs(fract(q/s+.5)-.5)*s; float f=fwidth(q.x)+fwidth(q.y); return (1.-smoothstep(w,w+f,min(e.x,e.y)))*(1.-smoothstep(.03,.12,f)); }",RIP="float rip(vec2 p){ float o=0.; for(int k=0;k<2;k++){ vec2 q=p*(k==0?3.1:4.7)+float(k)*7.3, c=floor(q), f=fract(q)-.5; float h=h1(c+float(k)*3.1), t=fract(uT*(.7+.5*h)+h*9.); vec2 e=f-(vec2(h1(c+5.2),h1(c+8.7))-.5)*.5; float r=length(e)-t*.42; o+=sin(r*70.)*(1.-smoothstep(0.,.055,abs(r)))*(1.-t)*step(.35,h); } return o; }",WET={...SH.street?{T_dter:[`vec3 a=texture2D(map,vU).rgb; vec3 v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),3.); c=a*${L2}*(1.-.42*jt(vW.xz+vec2(.6,0.),1.2,.0035)); al=(.12+.50*f)*(.80+.20*ns(vW.xz*1.7)); c*=1.-al*.30; vec3 r=reflect(-v,vec3(0.,1.,0.)); c+=(mref(vW,r)*(.045+.75*f)+envc(vW,r,.55)*(.02+.42*f))*(.70+.60*ns(vW.xz*vec2(3.,2.1)+5.));`,JT+`
`+SH.mref],T_bter:[`vec3 a=texture2D(map,vU).rgb; vec3 v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),3.2), w=smoothstep(.30,.75,ns(vW.xz*vec2(.9,.55)+3.)); w=max(w,smoothstep(8.4,9.3,vW.x-SX)*.8); c=a*${L2}*mix(1.,.74,w)*(1.-.40*jt(vW.xz+vec2(-.25,0.),1.2,.0035)); al=mix(.06,.15,w)+f*mix(.34,.58,w); c*=1.-al*.2; vec3 r=reflect(-v,vec3(0.,1.,0.)); c+=envc(vW,r,.50)*(.025+.50*f)*mix(.7,1.2,w);`,JT],T_asp:[`vec2 q=vW.xz; vec3 a=texture2D(map,vU).rgb, v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),2.6), g=dot(a,vec3(3.2)), w=smoothstep(.40,.62,ns(q*vec2(.55,.32)+11.)*.62+ns(q*1.6+4.)*.30+.10*(1.-smoothstep(0.,1.6,vW.x-SX-9.5))); float r=dist<9.?rip(q)*(1.-smoothstep(4.,9.,dist)):0.; c=a*${L2}*mix(1.20,.60,w); c+=vec3(.35,.40,.55)*max(0.,r)*.06*(.4+w)*${L2}; al=clamp(mix(.10+.36*f,.34+.60*f,w)*(1.+r*.8)*mix(.72+.35*min(1.6,g),1.,w),0.,.96);`,RIP],T_cob:[`vec2 q=vW.xz; vec3 a=texture2D(map,vU).rgb, v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),2.4), g=dot(a,vec3(3.2)), w=smoothstep(.34,.62,ns(q*vec2(.50,.36)+11.)*.62+ns(q*1.7+4.)*.38), r=dist<9.?rip(q)*(1.-smoothstep(4.,9.,dist)):0.; float k=mix(mix(.12,1.,smoothstep(.05,.30,g)),.72,smoothstep(8.,18.,dist)); c=a*${L2}*mix(1.18,.74,w)*(1.-.25*f); vec3 n=normalize(vec3((ns(q*9.)-.5)*.10,1.,(ns(q*9.+5.)-.5)*.10)); c+=envc(vW,reflect(-v,n),.40)*(.05+.35*f)*k; c+=vec3(.35,.42,.60)*max(0.,r)*.05; al=clamp(mix(.10+.40*f,.26+.62*f,w)*k*(1.+r*.8),0.,.93);`,RIP],T_pav:[`vec2 q=vW.xz; vec3 a=texture2D(map,vU).rgb, v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),3.), g=dot(a,vec3(2.)), w=smoothstep(.36,.66,ns(q*vec2(.8,.6)+3.)*.6+ns(q*2.3)*.4), k=mix(.2,1.,smoothstep(.06,.24,g)); c=a*${L2}*mix(1.12,.80,w)*(1.-.2*f); c+=envc(vW,reflect(-v,vec3(0.,1.,0.)),.45)*(.03+.40*f)*k; al=clamp(mix(.05,.20,w)+f*mix(.30,.62,w),0.,.85)*k;`,JT]}:{}},geo=e=>{let g=new ye,ib=(o,A2,n,s,nn2)=>new ii(new Oi(new A2(B,o,e.nv*n),n),s,0,nn2);return g.setAttribute("position",ib(e.p,Uint16Array,4,3,!0)),e.nw!==void 0&&g.setAttribute("nw",ib(e.nw,Int8Array,4,4,!0)),e.c!==void 0&&g.setAttribute("cl",ib(e.c,Uint8Array,4,3,!0)),e.u!==void 0&&g.setAttribute("tu",ib(e.u,Int16Array,2,2,!0)),e.l!==void 0&&g.setAttribute("lu",ib(e.l,Uint16Array,2,2,!0)),g.setIndex(new Ee(new(e.w===4?Uint32Array:Uint16Array)(B,e.i,e.ni),1)),g.boundingSphere=new wn(new F2(4,4,0),30),g};this.cul=[],this.flo=[],this.mir=[],this.lines=[],this.tiny=[];for(let e of h.g){let g=geo(e),wet=WET[e.n],u={...base,map:{value:e.k==="sg"?X.at:X[e.n]||null},uUS:{value:e.us||1},uST:{value:e.st||1}},df2={EM:(e.em||1).toFixed(2),...SH.yard&&e.k==="fs"?{NOHZ:1}:{}},body=(KIND[e.n]&&e.k==="lm"?KIND[e.n]:KIND[e.k])+(/^(lm|sm|at|sx)$/.test(e.k)?" c=viv(c);":""),fn2=e.k==="sm"||e.k==="at"||e.k==="sx"?SHINE:"",mk=o=>new ue({uniforms:u,defines:df2,vertexShader:VS2,...o}),add2=(m,o={})=>{let q=new Ce(g,m);return q.matrixAutoUpdate=!1,q.frustumCulled=!1,Object.assign(q,o),S.add(q),e.bb&&(q.bb=q.renderOrder===2?[e.bb[0],2*ST.y-e.bb[4]-.24,e.bb[2],e.bb[3],2*ST.y-e.bb[1],e.bb[5]]:e.bb,this.cul.push(q)),q};if(wet){this.flo.push(add2(mk({fragmentShader:FS3(wet[0],wet[1]),transparent:!0,blending:No,blendSrc:Fo,blendDst:ea,blendSrcAlpha:200,blendDstAlpha:201}),{renderOrder:-5,frustumCulled:!1}));continue}if(e.k==="ol"){this.lines.push(add2(mk({fragmentShader:FS3(KIND.ol),defines:{...df2,OL:1},side:De}),{near:11}));continue}let q0=add2(mk({fragmentShader:FS3(body,fn2)}));e.nm===2&&(this.tiny.push(q0),q0.near=6),!e.nm&&SH.street&&this.mir.push(add2(mk({fragmentShader:FS3(body,fn2),defines:{...df2,MIR:1},side:De}),{renderOrder:2}))}SH.street&&!SH.yard&&this.ends(bd2,mul2,X);let sky=SH.street&&new Ce(new Br(38,38,120,24,1,!1),new ue({side:De,depthWrite:!1,vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z=gl_Position.w; }",fragmentShader:`${NOISE}
varying vec3 w; void main(){ vec3 d=normalize(w-cameraPosition); float k=abs(d.y); ${SH.sky||"vec3 c=mix(vec3(.040,.050,.092),vec3(.0095,.0140,.0360),smoothstep(0.,.62,k));"} c*=1.+(h1(gl_FragCoord.xy)-.5)*.10; gl_FragColor=vec4(c,1.);${END}}`}));sky&&(sky.position.set(10,0,0),sky.renderOrder=2.5,sky.frustumCulled=!1,S.add(sky)),this.waveM=disp(new ue({uniforms:{uT:this.tm},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; varying vec2 v; void main(){ float x=v.x, y=v.y; vec3 c=mix(vec3(.010,.018,.085),vec3(.050,.016,.105),x)*(.6+.8*y); vec3 q=mix(vec3(.05,.55,1.),vec3(1.,.36,.14),smoothstep(.25,.80,x)), z=mix(vec3(.10,.22,1.),vec3(1.,.20,.36),smoothstep(.30,.85,x)); for(int i=0;i<13;i++){ float k=float(i)/12.; float a=.5+.27*sin(x*4.6+1.0+k*.75+uT*.22)*(.35+.65*sin(x*3.1416+k*.4)), b=.5-.25*sin(x*4.1+.4+k*.62-uT*.17)*(.45+.55*cos(x*2.6+k*.5)); c+=q*.0016/(abs(y-a)+.0022)*(.35+.65*k)+z*.0013/(abs(y-b)+.0022)*(1.-.6*k); } gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));let BG=this.bg=SH.big||{p:[-9.47,1.84],s:[4.1,2.306]};if(BG.art){let[a2,b2,c,d]=BG.art;this.waveM=new ue({uniforms:{map:{value:X.fs},uT:this.tm},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float uT; varying vec2 v;
${NOISE}
void main(){ vec2 k=(vec2(ns(v*vec2(95.,54.)),ns(v*vec2(60.,84.)+9.))-.5)*vec2(.0020,.0024); vec3 c=pow(texture2D(map,vec2(mix(${a2},${c},v.x),mix(${d},${b2},v.y))+k).rgb,vec3(2.2))*${mul2}; vec2 g=v*vec2(420.,236.); float f=fwidth(g.x); c*=1.+(ns(g)-.5)*.16*(1.-smoothstep(.35,1.1,f)); // 畫布的紋路，遠了就不畫
 c*=vec3(1.,.95,.85)*(1.+smoothstep(.02,.30,c.r-1.3*c.b)*.14*sin(uT*1.3+ns(v*7.)*19.)); vec2 e=abs(v-.5)*2.; c*=1.-.38*pow(max(e.x,e.y),7.); // 畫舊了偏暖，窗裡的燈慢慢明滅
 vec2 r=vec2(v.x*86.+v.y*4.,v.y*6.); float q=floor(r.x); r.y+=uT*(.75+.5*h1(vec2(q,3.)))+h1(vec2(q,7.))*9.; float s=fract(r.y); s=smoothstep(0.,.05,s)*(1.-smoothstep(.08,.24,s))*step(.66,h1(vec2(q,floor(r.y))))*(1.-smoothstep(.0,.42,abs(fract(r.x)-.5))); c+=vec3(.30,.42,.70)*s*.16*(.35+.65*v.y); gl_FragColor=vec4(c*.80,1.);${END}}`})}this.big=new Ce(new zi(...BG.s),disp(new kn({toneMapped:!1,color:"#222"}))),this.big.position.set(...BG.p,0),this.big.rotation.y=Math.PI/2,S.add(this.big),this.bigM=new Ce(this.big.geometry,this.big.material),this.bigM.position.set(BG.p[0],-BG.p[1],0),this.bigM.rotation.y=Math.PI/2,this.bigM.scale.y=-1,SH.mirror&&S.add(this.bigM)}ends(bd2,mul2,X_){let JT=this.JT,S=this.W,ST=this.shop.street,O3=`vec3(${ST.x.toFixed(3)},${ST.y.toFixed(3)},0.)`,L2=72,Z=15,PIC=[{x:[9.3,18.66],y:[-.14,12.2],c:[13.4,1.62,9]},{x:[5.86,9.46],y:[-.02,3.46],c:[7.6,1.62,10]}],FN2=`uniform sampler2D map; uniform vec4 uR; uniform vec4 uC; varying vec3 vP; varying vec3 vW;
${this.shop.fog}
${this.shop.env}
${NOISE}
vec3 pic(){ float t=uC.z/(max(abs(vP.z),uC.z>9.5?15.42:15.)-(15.-uC.z)); /* 騎樓照片最邊緣拍到牆的切面，跳過 */ vec2 q=uC.xy+(vP.xy-uC.xy)*t, u=vec2((q.x-uR.x)*uR.y,(uR.z-q.y)*uR.w); if(uC.w>0.) u.x=1.-u.x; return pow(texture2D(map,clamp(u,.001,.999)).rgb,vec3(2.2))*${mul2}; }
float deep(){ return 1.-exp(-max(0.,abs(vP.z)-15.)*.022); }`,VS2=`uniform float uM; varying vec3 vP; varying vec3 vW; void main(){ vP=position; vW=position+${O3};
#ifdef MIR
 vW.y=uM-vW.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,HZ=["vec3(.043,.050,.088)","vec3(.049,.052,.083)"],AM=[".50",".46"],FT=[[X_.T_asp,5,"0.0346,0.0428,0.0614"],[X_.T_bter,1.7,"0.3158,0.2727,0.2603"]];bd2.forEach((t,k)=>{let s=k%2?1:-1,w=k>>1,q=PIC[w],M=2*ST.y+(w?0:-.24),z0=s*Z,z1=s*(Z+L2),u={map:{value:t},uR:{value:new le(q.x[0],1/(q.x[1]-q.x[0]),q.y[1],1/(q.y[1]-q.y[0]))},uC:{value:new le(...q.c,s)},uM:{value:M},uT:this.tm,ft:{value:FT[w][0]}},X=(x,a2,b,n)=>[[x,a2,z0],[x,a2,z1],[x,b,z1],[x,b,z0],[n,0,0]],Y=(y,a2,b,n)=>[[a2,y,z0],[b,y,z0],[b,y,z1],[a2,y,z1],[0,n,0]],C=(a2,b,c,d,z=Z+L2)=>[[a2,c,s*z],[b,c,s*z],[b,d,s*z],[a2,d,s*z],[0,0,-s]],PIL=[19.4,24.68,35.32,40.6,49.4,54.68,65.32,70.6,79.4],side=(x,n)=>PIL.map(z=>[[x,0,s*(z-.29)],[x,0,s*(z+.29)],[x,3.06,s*(z+.29)],[x,3.06,s*(z-.29)],[n,0,0]]),geo=L3=>{let p=[],ix=[],A2=new F2,B=new F2;for(let f of L3){let o=p.length/3,v=f.slice(0,4).map(a2=>new F2(...a2));v.forEach(a2=>p.push(a2.x,a2.y,a2.z));let d=A2.subVectors(v[1],v[0]).cross(B.subVectors(v[2],v[0])).dot(new F2(...f[4]));ix.push(...(d>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(i19=>i19+o))}let g=new ye;return g.setAttribute("position",new Ee(new Float32Array(p),3)),g.setIndex(ix),g},wall=geo(w?[X(5.9,0,3.42,1),Y(3.42,5.9,8.8,-1),X(8.8,3.06,3.42,-1),Y(3.06,8.8,9.42,-1),C(5.9,9.42,0,3.42),...side(8.8,-1)]:[X(18.61,.02,ST.top,-1),Y(.022,17,18.61,1),X(17,-.12,.022,-1),X(9.42,3.06,12.1,1),X(9.42,-.12,0,1),C(9.42,18.61,-.12,ST.top),...side(9.38,1),...PIL.map(z=>C(8.8,9.38,0,3.06,z-.29))]),floor=geo([w?Y(0,5.9,9.42,1):Y(-.12,9.42,17,1)]),add2=(g,o,x)=>{let m=new Ce(g,new ue({uniforms:u,vertexShader:VS2,...o}));m.frustumCulled=!1,m.matrixAutoUpdate=!1,Object.assign(m,x);let a2=Math.min(z0,z1),b=Math.max(z0,z1),y=m.renderOrder===2?[M-ST.y-12.1,M-ST.y]:[ST.y-.13,ST.y+12.1];return m.bb=[(w?5.9:9.42)+ST.x,y[0],a2,(w?9.42:18.62)+ST.x,y[1],b],this.cul.push(m),S.add(m),m},FW=`${FN2}
void main(){ vec3 c=pic(); float d=distance(cameraPosition,vW), f=deep(); c=mix(haze(c,d,vW.x),${HZ[w]},f*${AM[w]}); c*=1.+(h1(gl_FragCoord.xy)-.5)*.05;
#ifdef MIR
 c*=.86;
#endif
 gl_FragColor=vec4(c,1.);${END}}`;add2(wall,{fragmentShader:FW}),add2(wall,{fragmentShader:FW,defines:{MIR:1},side:De},{renderOrder:2}),this.flo.push(add2(floor,{transparent:!0,blending:No,blendSrc:Fo,blendDst:ea,blendSrcAlpha:200,blendDstAlpha:201,fragmentShader:`${FN2}
${JT}
uniform sampler2D ft;
void main(){ vec3 a=texture2D(ft,vec2(-vW.z,vW.x)/${FT[w][1].toFixed(1)}).rgb, c=pic()*a/vec3(${FT[w][2]}), v=normalize(cameraPosition-vW); float d=distance(cameraPosition,vW), F=deep()*${AM[w]}, al; vec2 q=vW.xz;
${w?"float f=pow(1.-clamp(v.y,0.,1.),3.2), w=smoothstep(.30,.75,ns(q*vec2(.9,.55)+3.)); w=max(w,smoothstep(8.4,9.3,vP.x)*.8); al=mix(.06,.15,w)+f*mix(.34,.58,w); c*=.60*mix(1.,.74,w)*(1.-al*.2)*(1.-.40*jt(q+vec2(-.25,0.),1.2,.0035)); c+=envc(vW,reflect(-v,vec3(0.,1.,0.)),.50)*(.025+.50*f)*mix(.7,1.2,w);":"float f=pow(1.-clamp(v.y,0.,1.),2.6), w=smoothstep(.40,.62,ns(q*vec2(.55,.32)+11.)*.62+ns(q*1.6+4.)*.30+.10*(1.-smoothstep(0.,1.6,vP.x-9.5))); c*=.42*mix(1.20,.60,w); al=clamp(mix(.10+.36*f,.34+.60*f,w)*mix(.72+.35*min(1.6,dot(a,vec3(3.2))),1.,w),0.,.96);"}
#ifdef LOW
 al=0.;
#endif
 c=mix(haze(c,d,vW.x),${HZ[w]}*(1.-al),F);
#ifdef LOW
 al=1.;
#endif
 gl_FragColor=vec4(c,al);${END}}`},{renderOrder:-5}))})}cabinets({h,b}){let B=typeof b=="string"?un642(b):b,S=this.W,SH=this.shop,ENV2=SH.env,PI=Math.PI,V4=()=>Array.from({length:10},()=>new le),U=this.cu={uCA:{value:V4()},uCB:{value:V4()},uCH:{value:V4()},uCS:{value:V4()},uT:this.tm,uPx:this.px};this.side=Array(10).fill(1);let mats=CABS.map((c,i19)=>new se().makeRotationY(c.ry).setPosition(c.x,this.solo&&i19?-900:CABY,c.z));this.mats=mats,CABS.forEach((c,i19)=>U.uCS.value[i19].set(1,i19*.7,0,0));let attr=e2=>{let g=new ye,p=new Uint16Array(B.slice(e2.p,e2.p+e2.nv*8)),n=new Int8Array(B.slice(e2.n,e2.n+e2.nv*4));return g.setAttribute("position",new ii(new Oi(p,4),3,0,!0)),g.setAttribute("nw",new Ee(n,4,!0)),g.setAttribute("cl",new Ee(new Uint8Array(B,e2.c,e2.nv*4),4)),g},index=(e2,l)=>{let[o,n]=e2.l[l];return new Ee(new Uint16Array(B,o,n).slice(),1)},VS2=`uniform vec3 uBL; uniform float uBS; uniform float uPx; attribute vec4 nw; attribute vec4 cl; attribute float ci; varying vec3 vC; varying vec3 vN; varying vec3 vW; varying vec3 vP; varying float vG; flat varying int vI; varying float vF;
#ifdef WIDE
uniform vec4 uCS[10];
#endif
void main(){ vP=position*uBS+uBL; vec3 vQ=vP;
#ifdef WIDE
 { float s=uCS[0].x>1.5?1.:-1.; if(vP.x*s>.555&&length(vec2(vP.x*s-.59,vP.z-.25))>.146) vQ.x+=s*WIDE*(vP.y<.3?3.:1.); } /* 他那一側的檯面往外拉長 */
#endif
 vec4 w=instanceMatrix*vec4(vQ,1.); vN=mat3(instanceMatrix)*nw.xyz;
#ifdef OL
 float od=distance(cameraPosition,w.xyz); w.xyz+=vN*clamp(od*uPx,.0008,.0080); w.xyz+=(w.xyz-cameraPosition)*min(.02,.0035/max(od,.05)); // 往後退一點，見上面
#endif
 vW=w.xyz; vC=cl.rgb/255.; vF=cl.a; vG=nw.w; vI=int(ci+.5); if(vI>99) vI-=100;
#ifdef MIR
 w.y=-w.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,ARC=h.ring?"":`const vec4 BQ[15]=vec4[15](${[[-.655,.27],[-.56,.165],[-.468,.365],[-.362,.225],[-.272,.295],[-.196,.4],[-.118,.325],[-.052,.33],[.03,.5],[.128,.3],[.214,.385],[.3,.27],[.372,.245],[.462,.345],[.56,.205]].map(([x,h2])=>`vec4(${x.toFixed(3)},${((34*x+(x>0?4:-4))*PI/180).toFixed(4)},${h2.toFixed(3)},0.)`).join()});
`,FS3=`${LANES}
${ARC}uniform float uK; varying vec3 vC; varying vec3 vN; varying vec3 vW; varying vec3 vP; varying float vG; flat varying int vI; varying float vF;
${ENV2}
${VIZ}${SH.viv||"vec3 viv(vec3 c){ return c; }"}
${NOISE}
float tread(vec2 p){ p/=.062; float fw=fwidth(p.x)+fwidth(p.y); vec2 q=vec2(p.x-p.y*.57735,p.y*1.1547), f=fract(q); vec3 b=f.x+f.y<1.?vec3(1.-f.x-f.y,f.x,f.y):vec3(f.x+f.y-1.,1.-f.x,1.-f.y); float m=min(b.x,min(b.y,b.z)), k=b.x==m?.72:b.y==m?1.0:1.34; if(f.x+f.y>=1.) k=2.06-k; k*=mix(.42,1.,smoothstep(.015,.06,m)); return mix(k,1.,smoothstep(.35,1.1,fw)); }
void main(){
#ifdef BOOTH
 if(vP.y>1.012||vP.y<.72||vP.z<.045) discard;
#endif
 vec3 c;
#ifdef ARC
 if(vF>49.5){ float hot=uCH[vI].w, br=.90+.10*sin(uT*1.1+uCS[vI].y*2.); /* 書房：琥珀色的直紋燈（一條一條的玻璃柱，跟著鍵亮起來）、頂燈、柱子上的扇形光 */
  if(vF<50.5){ float x=abs(vP.x)-.723, u=clamp(abs(x)/.074,0.,1.), t=(vP.y-1.497)/.312, id=floor((abs(vP.x)-.649)/.148*7.); float e=llv(vI,int(mod(id+(vP.x>0.?4.:0.),8.))); float rib=pow(clamp(abs(dot(normalize(vN),normalize(cameraPosition-vW))),0.,1.),1.3), g=exp(-sq(t*1.02+.10)*1.7)*(1.-.30*u*u); vec3 a=mix(vec3(.62,.24,.03),vec3(1.,.82,.40),clamp(g*(.45+.75*rib)+hot*.10+e*.5,0.,1.)); c=viz(a)*mix(.50,1.,rib)*(1.15*br+hot*.25+e*.7); }
  else if(vF<51.5) c=viz(vec3(1.,.90,.62))*(1.5*br+hot*.5); else c=viz(mix(vec3(.66,.32,.06),vec3(1.,.84,.44),exp(-max(0.,vP.y-.30)*7.)))*(1.1*br+hot*.6); }
 else if(vF>5.5||(vF>1.5&&vF<2.5)){ float hot=uCH[vI].w; if(vF>39.){ float i=vF-40.; i=i>4.5?9.-i:i; c=vec3(1.,.70,.36)*(1.4+4.6*smoothstep(.0,.25,fract(uT*(.7+hot*.9)-i*.2))*(1.-smoothstep(.45,.75,fract(uT*(.7+hot*.9)-i*.2)))); }
  else if(vF>15.){ float id=floor(vF+.5); vec4 B=BQ[int(id-15.5)]; vec2 q=vP.xy-vec2(B.x,2.075), d=vec2(sin(B.y),cos(B.y)); float v=dot(q,d)/B.z, u=dot(q,vec2(d.y,-d.x)), n=B.z/.058, g=fract(v*n), fw=fwidth(v*n); int k=int(mod(id*3.+.5,8.)); float idle=.42+.30*sin(uT*1.6+id*1.9+uCS[vI].y), L=mix(idle,.30+.24*sin(uT*7.+id*2.3)+.62*llv(vI,k)+.20*uCH[vI].w,step(.001,hot)); float on=1.-smoothstep(L-.02,L+.02,(floor(v*n)+.5)/n), ln=mix(smoothstep(.04,.04+fw,g)*(1.-smoothstep(.93-fw,.93,g)),.9,smoothstep(.4,1.2,fw)); c=viz(vC)*mix(.34,1.45,on)*(.50+.50*ln); vec3 nn=normalize(vN); c*=.72+.40*max(0.,nn.y)+.16*max(0.,dot(nn,normalize(cameraPosition-vW))); }
  else if(vF<2.5) c=viz(vC)*1.35; else c=mix(vec3(.66,.180,-.075),vec3(1.22,.46,-.17),clamp(normalize(vN).y*.5+.5,0.,1.))*(1.+.12*sin(uT*2.3+uCS[vI].y)+hot*.7); }
 else
#endif
 if(vF>.5&&vF<2.5){ vec3 e=pow(clamp(vC,0.,1.),vec3(2.2)); vec4 H=uCH[vI]; if(vF<1.5){ e=vec3(1.,.335,.125); e=mix(e,H.rgb,step(.001,H.w)*.28)*(.95+H.w*1.1); } c=e*uK; }
 else if(vF>3.5&&vF<4.5){ vec2 p=vec2(vP.x,vP.y-.15); float g=exp(-sq(p.x/.24)-sq((p.y+.03)/.10)); vec2 q=p/.017; q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q)-.5; float fw=fwidth(q.x)+fwidth(q.y), d=length(f*vec2(1.,.92)+(vec2(h1(floor(q)),h1(floor(q)+7.))-.5)*.22), w=mix(1.-smoothstep(.30,.30+fw,d),.42,smoothstep(.5,1.4,fw)); c=mix(vec3(.30,.105,.045)*(.35+1.1*g),vec3(1.,.42,.16)*(.55+3.6*g),w)*(1.+uCH[vI].w*.6); }
 else { c=pow(clamp(vC,0.,1.),vec3(2.2))*5.; if(vF>2.5&&vF<3.5) c*=tread(vP.xz)*1.15; if(vF>4.5){ vec2 d=vec2(abs(vP.x)-.772,abs(vP.y-1.576)-.115), q=d/.0085; q.x+=.5*mod(floor(q.y),2.); float fw=fwidth(q.x)+fwidth(q.y); c*=mix(mix(.38,1.25,smoothstep(.26,.26+fw,length(fract(q)-.5))),1.,smoothstep(.5,1.4,fw)); }
  vec3 n=normalize(vN+vec3(1e-5)), v=normalize(cameraPosition-vW); if(vG>.94||(vG>.75&&vG<.84)){ float y=(vP.y+vP.z*.7)*520., x=vP.x*9.; float fw=fwidth(y); n=normalize(n+vec3(0.,(ns(vec2(x,y))-.5)*.10*(1.-smoothstep(.5,2.,fw)),0.)); c*=1.+(ns(vec2(x*1.7,y*.8))-.5)*.22*(1.-smoothstep(.5,2.,fw)); }
  vec3 r=reflect(-v,n); float f=pow(1.-clamp(dot(n,v),0.,1.),4.), l=dot(c,vec3(.3,.5,.2)), k=clamp(l*6.,.22,1.); float sw=2.6*length(fwidth(n)); if(vG>.84&&vG<.94) c=c*.8+envc(vW,r,.07+sw)*(.055+.85*f); /* 鋼琴烤漆：黑色本身不亮，亮的是上面那層亮光漆照出來的窗和燈 */ else if(vG>.75) c=c*.66+envc(vW,r,.08+sw)*((c/(l+.012))*.50*(.45+.55*f)+f*.26)*k; else if(vG>.02) c+=envc(vW,r,.12+sw)*(vG*.115+f*vG*1.1)*k; c=viv(c); }
#ifdef MIR
 if(vW.y<.004) discard; c*=.85;
#endif
 gl_FragColor=vec4(clamp(c,-.6,12.),1.);${END}}`,mat=(e2,mir,side,ol2)=>new ue({uniforms:{...U,uBL:{value:new F2(...e2.lo)},uBS:{value:e2.sc},uK:{value:5.2}},defines:{...ol2?{OL:1}:mir?{MIR:1}:{},...this.boo?{BOOTH:1}:{},...this.wide?{WIDE:this.boo?".60":".22"}:{},...ARC&&!ol2?{ARC:1}:{}},vertexShader:VS2,fragmentShader:ol2?`varying vec3 vP; void main(){
#ifdef BOOTH
 if(vP.y>1.012||vP.y<.72||vP.z<.045) discard;
#endif
 gl_FragColor=vec4(.0062,.0048,.0105,1.);${END}}`:FS3,side:side||(mir||ol2?De:Cn)}),inst=(g,m,n)=>{let o=new Nr(g,m,n);o.frustumCulled=!1;let c=new si(new Float32Array(n),1);return c.setUsage(wc),g.setAttribute("ci",c),o.ci=c,S.add(o),o},e=h.body,hu2=h.hull;{let one=(l,mir)=>{let g=attr(e);return g.setIndex(index(e,l)),inst(g,mat(e,mir),10)},hl2=l=>{let g=attr(hu2);return g.setIndex(index(hu2,l)),inst(g,mat(hu2,0,0,1),10)};this.cab={near:one(0,0),far:one(1,0),tiny:one(2,0),...SH.mirror?{mir:one(2,1)}:{},hn:hl2(0),hf:hl2(1)},this.cab.mir&&(this.cab.mir.renderOrder=2)}{let d=h.disc,mk=l=>{let g=attr(d);return g.setIndex(index(d,l)),inst(g,mat(d),20)},R=DISC.r,Z0=.9835,vinyl=()=>{let pos=[],nor=[],ix=[],lathe=pr2=>{let o=pos.length/3;pr2.forEach(([r,y,nr2,ny])=>{for(let i19=0;i19<=112;i19++){let a2=i19/112*Math.PI*2;pos.push(r*Math.cos(a2),Z0+y,r*Math.sin(a2)),nor.push(nr2*Math.cos(a2),ny,nr2*Math.sin(a2))}});for(let k=0;k<pr2.length-1;k++)for(let i19=0;i19<112;i19++){let a2=o+k*113+i19,b2=a2+112+1;ix.push(a2,a2+1,b2,a2+1,b2+1,b2)}};lathe([[R+.0132,.0074,.6,.8],[R+.0126,.0084,.3,.95],[R+.0064,.0084,0,1]].reverse()),lathe([[4e-4,.0212,0,1],[R*.986,.0212,0,1],[R*.9975,.0195,.7,.7],[R*1.0005,.0165,1,0],[R*1.0005,.005,1,0]]);let g=new ye;return g.setAttribute("position",new Ee(new Float32Array(pos),3)),g.setAttribute("normal",new Ee(new Float32Array(nor),3)),g.setIndex(new Ee(new Uint16Array(ix),1)),inst(g,new ue({uniforms:U,side:ln,vertexShader:"attribute float ci; varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec2 vO; flat varying int vI; flat varying float vZ; void main(){ vP=position; int q=int(ci+.5); vZ=q>99?0.:1.; vI=q>99?q-100:q; vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vO=vec2(instanceMatrix[3][0],instanceMatrix[3][2]); vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${LANES}
#define R ${R.toFixed(4)}
varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec2 vO; flat varying int vI; flat varying float vZ;
${ENV2}
void main(){ float r=length(vP.xz)/R, fw=max(fwidth(r),1e-4), k0=llv(vI,0)*vZ; vec3 n=normalize(vN), v=normalize(cameraPosition-vW), rd=normalize(vec3(vW.x-vO.x,1e-5,vW.z-vO.y)), c; vec4 H=uCH[vI]*vZ; vec3 led=mix(vec3(${SH.led}),H.rgb*1.2+.10,step(.001,H.w)*.4)*(.9+.7*H.w)+lcol(0)*k0*2.8;
 if(vP.y<${(Z0+.0095).toFixed(4)}&&r>1.002){ float a=abs((r-1.)*R*1000.-9.7), w=fw*R*1000.; vec3 e=envc(vW,reflect(-v,n),.08); c=vec3(.050,.046,.060)+e*.10; c+=led*exp(-a*.55)*.8; c=mix(led*2.3,c,smoothstep(1.25-w,1.25+w,a)); } /* 外圈燈環 */
 else { float g=smoothstep(.305,.315,r)*(1.-smoothstep(.912,.920,r)), f=r*R*1000./1.9, aa=1.-smoothstep(.18,.5,fw*R*1000./1.9), s=sin(f*6.2832)*aa; float gap=0.; for(int i=0;i<3;i++){ float q=i==0?.47:i==1?.63:.80; gap=max(gap,1.-smoothstep(.0035,.0035+fw*1.5,abs(r-q))); } g*=1.-gap;
  vec3 e=mix(envc(vW,reflect(-v,normalize(n+rd*.36*g)),.12),envc(vW,reflect(-v,normalize(n-rd*.36*g)),.12),.5+.5*s); float fr=pow(1.-clamp(dot(n,v),0.,1.),4.); c=vec3(.0135,.0125,.020)*(1.+.55*s*g)+e*(.040+.038*g+.5*fr)*(1.+.4*s*g);
  float lb=1.-smoothstep(.300-fw,.300+fw,r); vec3 lc=vec3(${SH.disc||".50,.43,.37"})*(.86+.14*smoothstep(.0,.3,r)); lc*=1.-.5*(1.-smoothstep(.004,.004+fw*1.5,abs(r-.262))); lc=mix(vec3(.05,.045,.06),lc,smoothstep(.090-fw,.090+fw,r)); lc=mix(vec3(.55,.53,.62)+e*.3,lc,smoothstep(.046-fw,.046+fw,r)); c=mix(c,lc,lb);
  vec2 q=vP.xz/R; float d=max(abs(q.x)-.019,abs(q.y+.62)-.145), m=1.-smoothstep(-fw,fw,d); c+=vec3(${SH.dot||".10,.75,1."})*(m*3.2+exp(-max(d,0.)*26.)*.42*(1.-m)*g); c+=led*exp(-(1.-r)*R*170.)*.16*step(r,1.); }
 gl_FragColor=vec4(clamp(c,0.,60.),1.);${END}}`}),20)};this.discs=[vinyl(),mk(1)],this.spin=Array(10).fill(0),this.on1=Array(10).fill(null)}let cap=(k,n)=>{let q=h[k],g=attr(q);g.setIndex(index(q,0));let m=new ue({uniforms:{...U,uBL:{value:new F2(...q.lo)},uBS:{value:q.sc}},vertexShader:`${LANES}
uniform vec3 uBL; uniform float uBS; attribute vec4 nw; attribute vec4 cl; attribute float ci; attribute float ln; varying vec3 vC; void main(){ int c=int(ci+.5),l=int(ln+.5); float k=c>99?0.:llv(c,l), d=smoothstep(.55,1.,k); vec4 w=instanceMatrix*vec4(position*uBS+uBL,1.); w.y-=.0045*d; vec3 b=pow(cl.rgb/255.,vec3(2.2))*5.; vC=b*(1.-.4*k)+lcol(l)*k*(l==1||l==3||l==5||l==7?mix(.16,1.15,pow(max(0.,nw.y),3.)):mix(.7,1.75,max(0.,nw.y))); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.);${END}}`}),o=inst(g,m,n);return o.ln=new si(new Float32Array(n),1),g.setAttribute("ln",o.ln),o};this.kw=cap("kw",80),this.kb=cap("kb",60);let quad=new zi(2,2),pl2=(q,n,vs2,fs2,o={})=>{let g=quad.clone(),m=new ue({uniforms:{...U,...o.u||{}},vertexShader:`attribute float ci; attribute float ln; varying vec2 vU; flat varying int vI; flat varying int vL; void main(){ vU=position.xy; vI=int(ci+.5); vL=int(ln+.5); ${vs2} }`,fragmentShader:`${LANES}
varying vec2 vU; flat varying int vI; flat varying int vL; ${o.fn||""} void main(){ ${fs2} }`,...o.add?{transparent:!0,depthWrite:!1,blending:ki,side:ln}:{}}),r=inst(g,m,n);return r.ln=new si(new Float32Array(n),1),g.setAttribute("ln",r.ln),r},GP="gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);";this.kg=pl2(0,80,GP,"float k=llv(vI,vL); if(k<.02) discard; float d=length(vU*vec2(1.,.92)); float a=exp(-d*d*3.4)*.95*(1.-smoothstep(.62,1.,d)); gl_FragColor=vec4(lcol(vL)*a*k*(vL==0?.26:vL==1||vL==3||vL==5||vL==7?.30:.95),1.);",{add:1}),this.kg.renderOrder=6;let lab=tex(cv(256,64,(g,w,hh2)=>{g.fillStyle="#000",g.fillRect(0,0,w,hh2),g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle",g.font=`700 54px ${F}`,g.fillText("1P",64,34),g.fillText("2P",192,34)})),fr2=q=>new se().makeBasis(new F2(...q.x),new F2(...q.y),new F2(...q.x).cross(new F2(...q.y)).normalize()).setPosition(...q.c);this.sub=pl2(0,20,GP,`int I=vI>99?vI-100:vI; float A=vI>99?0.:1., s=vL==2?-1.:1.; vec2 p=vec2(vU.x*3.33,vU.y), q=vec2(p.x*s,p.y); vec3 c=vec3(.006,.010,.020); float on=step(.001,uCH[I].w)*A, d=length(q-vec2(-2.28,0.))-.74; float k0=llv(I,0)*A; vec3 z=lcol(0)*(.05+k0*1.25); c=mix(c,z,(1.-smoothstep(-.03,.03,abs(d+.10)-.10))); c+=lcol(0)*k0*.5*step(d,-.2);
 for(int i=0;i<7;i++){ int l=s>0.?i+1:7-i; bool b=i==1||i==3||i==5; vec2 m=vec2(-.98+float(i)*.415,b?.42:-.42), e=abs(q-m)-vec2(.345,.36); float k=llv(I,l)*A, a=(1.-smoothstep(-.03,.03,max(e.x,e.y))); c=mix(c,lcol(l)*(b?.10:.085)+lcol(l)*k*1.3,a); }
 vec2 t=vec2((p.x*s-2.62)*s*.62+.5,.5+p.y*.95); if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){ float g=texture2D(uLab,vec2((t.x+(s>0.?0.:1.))*.5,t.y)).r; c+=vec3(.55,.9,1.)*g*mix(.35,1.,on); } gl_FragColor=vec4(c*mix(.55,1.,on),1.);
#include <colorspace_fragment>
`,{u:{uLab:{value:lab}},fn:"uniform sampler2D uLab;"}),disp(this.sub.material);let M=new se,sq=h.halo_sub;if(this.subM=[1,-1].map(k=>fr2({...sq,c:[k*sq.c[0],sq.c[1],sq.c[2]]})),h.ring){let r=h.ring,g=new ye;g.setAttribute("position",new ii(new Oi(new Uint16Array(B,r.p,r.nv*4),4),3,0,!0)),g.setAttribute("tu",new Ee(new Uint16Array(B,r.u,r.nv*2),2,!0)),g.setIndex(new Ee(new Uint16Array(B,r.i,r.ni),1));let mk=mir=>{let m=new ue({uniforms:{...U,uBL:{value:new F2(...r.lo)},uBS:{value:r.sc}},defines:mir?{MIR:1}:{},side:mir?De:Cn,vertexShader:`uniform vec3 uBL; uniform float uBS; attribute vec2 tu; attribute float ci; varying vec2 vU; flat varying int vI; void main(){ vU=tu; vI=int(ci+.5); vec4 w=instanceMatrix*vec4(position*uBS+uBL,1.);
#ifdef MIR
 w.y=-w.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${LANES}
varying vec2 vU; flat varying int vI; void main(){ vec3 c=ringc(vU.x,vI,1.)*(1.+.7*vU.y)*2.0; gl_FragColor=vec4(c,1.);${END}}`}),o=inst(mir?g.clone():g,m,10);return mats.forEach((x,i19)=>{o.setMatrixAt(i19,x),o.ci.setX(i19,i19)}),o};this.ringM=mk(0);let gl2=mir=>{let o=pl2(0,10,GP,`float r=length(vU)*1.25, u=fract(atan(vU.y,vU.x)/6.2832), d=abs(r-.68); if(r>1.24) discard; float g=exp(-d*11.)*.20+exp(-d*6.5)*.060; vec3 c=(ringc(u-.03,vI,.6)+ringc(u+.03,vI,.6)+ringc(u,vI,.6))*.33; gl_FragColor=vec4(c*g*(1.-smoothstep(.80,1.24,r))*uM,1.);
#include <colorspace_fragment>
`,{add:1,u:{uM:{value:mir?.55:1}},fn:"uniform float uM;"});return mats.forEach((x,i19)=>{let q=new se().makeScale(1.25,1.25*(mir?-1:1),1).setPosition(0,1.49*(mir?-1:1)-(mir?2*CABY:0),-.262);o.setMatrixAt(i19,M.multiplyMatrices(x,q)),o.ci.setX(i19,i19)}),o};this.rg=gl2(0),this.rg.renderOrder=5,this.solo||(gl2(1).renderOrder=3)}let mq=h.halo_main,nq=h.halo_name,plane=(q,w)=>{let g=new zi(2,2);return g.applyMatrix4(fr2(q)),g},mg=plane(mq),ng=plane(nq);CABS.forEach((c,i19)=>{let can=cv(640,360,(q,w,hh2)=>{q.fillStyle="#000",q.fillRect(0,0,w,hh2)},SLIM?{willReadFrequently:!0}:void 0),tx=tex(can);tx.generateMipmaps=!1,tx.minFilter=_e;let sm3=disp(new kn({map:tx,toneMapped:!1})),G=new zn;G.position.set(c.x,CABY,c.z),G.rotation.y=c.ry,S.add(G);let bz=new Ce(mg,new kn({color:"#000"}));G.add(bz),G.visible=!(this.solo&&i19);let sp2=new Ce(new zi(2,2),sm3);sp2.matrixAutoUpdate=!1;let f0=fr2(mq);sp2.matrix.copy(f0);let lift=new F2().setFromMatrixColumn(f0,2).multiplyScalar(.0012);sp2.matrix.setPosition(new F2(...mq.c).add(lift)),G.add(sp2),this.scr.push({can,g2:can.getContext("2d"),tx,sm:sm3,next:0,hue:new Nt("#59666e"),vt:null,src:null,sp:sp2,f0,lv:new Float32Array(8),pu:0})}),this.signs=CABS.map(c=>{let can=cv(1024,128,()=>{}),t=tex(can);t.generateMipmaps=!1,t.minFilter=_e;let p=new Ce(ng,disp(new kn({map:t,color:"#dcdcdc",toneMapped:!1}))),G=new zn;return G.position.set(c.x,CABY,c.z),G.rotation.y=c.ry,G.add(p),G.visible=!(this.solo&&c!==CABS[0]),S.add(G),{g:can.getContext("2d"),t,k:"",m:G}}),CABS.forEach((_,i19)=>this.sign(i19,null)),this.place(),this.big.material.map=this.scr[0].tx}place(){let M=new se,E=new se;CABS.forEach((c,i19)=>{let w=this.mats[i19];for(let s of[1,2]){let m=s===2?-1:1,on2=this.side[i19]===s,id2=on2?i19:i19+100,q=i19*2+s-1;this.sub.setMatrixAt(q,M.multiplyMatrices(w,this.subM[s-1])),this.sub.ci.setX(q,id2),this.sub.ln.setX(q,s);for(let l=0;l<8;l++){let k=l&&m<0?8-l:l,p=l?KEY[k]:DISC,x=m*(p.x-OX);if(l){let up2=k%2===0,o=up2?this.kb:this.kw,n=q*(up2?3:4)+(up2?k/2-1:(k-1)/2);o.setMatrixAt(n,M.multiplyMatrices(w,E.makeTranslation(x,0,p.z))),o.ci.setX(n,id2),o.ln.setX(n,l)}if(!on2)continue;let g=i19*8+l;E.makeRotationX(-Math.PI/2+(l?.55:0)),E.scale(new F2(l?.053:.17,l?.075:.17,1)),E.setPosition(x,l?1.03:1.024,l?p.z-.01:p.z),this.kg.setMatrixAt(g,M.multiplyMatrices(w,E)),this.kg.ci.setX(g,i19),this.kg.ln.setX(g,l)}}this.cu.uCS.value[i19].x=this.side[i19]});for(let o of[this.sub,this.kw,this.kb,this.kg])o.instanceMatrix.needsUpdate=o.ci.needsUpdate=o.ln.needsUpdate=!0}turn(i19,s){s=s===2?2:1,this.side&&this.side[i19]!==s&&(this.side[i19]=s,this.sub&&this.place())}lod(){let C=this.cam.position,d=CABS.map((c,i19)=>[Math.hypot(c.x-C.x,c.z-C.z)-(this.nr?.has(i19)?.35:0),i19]).sort((a2,b)=>a2[0]-b[0]),nr2=this.nr=new Set(d.filter(([v],k2)=>v<(SLIM?4.2:6.5)&&k2<(SLIM?2:5)).map(q=>q[1])),tn2=new Set(d.filter(([v])=>v>(SLIM?11:14)).map(q=>q[1])),V=this.vis||CABS.map(()=>3),k=[...nr2].join()+"|"+tn2.size+V.join("");if(k!==this.cabK){this.cabK=k;{let q=this.cab,n={near:0,far:0,tiny:0,...q.mir?{mir:0}:{},hn:0,hf:0},put=(k2,i19)=>{q[k2].setMatrixAt(n[k2],this.mats[i19]),q[k2].ci.setX(n[k2]++,i19)};for(let i19=0;i19<10;i19++){let c=nr2.has(i19),f=tn2.has(i19);V[i19]&1&&(put(c?"near":f?"tiny":"far",i19),f||put(c?"hn":"hf",i19)),V[i19]&2&&q.mir&&put("mir",i19)}for(let k2 in n){let o=q[k2];o.count=n[k2],o.visible=n[k2]>0&&!(this.low&&k2==="hf"),o.instanceMatrix.needsUpdate=o.ci.needsUpdate=!0}}}}cull(){if(this.solo)return this.cam.updateMatrixWorld(),this.vis||=CABS.map((_,i19)=>i19?0:1),this.lod();let c=this.cam;c.updateMatrixWorld();let e=(this.m6||=new se).multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).elements,P3=this.pl||=[[],[],[],[],[]],C=c.position;for(let k=0;k<4;k++){let w=e[k*4+3],x=e[k*4],y=e[k*4+1],z=e[k*4+2];P3[0][k]=w+x,P3[1][k]=w-x,P3[2][k]=w+y,P3[3][k]=w-y,P3[4][k]=w+z}let gate=this.through(C),see=b=>{for(let p of P3)if(p[0]*(p[0]>0?b[3]:b[0])+p[1]*(p[1]>0?b[4]:b[1])+p[2]*(p[2]>0?b[5]:b[2])+p[3]<0)return!1;return!gate||gate(b)},far=b=>Math.hypot(Math.max(0,b[0]-C.x,C.x-b[3]),Math.max(0,b[2]-C.z,C.z-b[5]));for(let q of this.cul)q.visible=!(this.low&&(q.renderOrder===2||this.lines.includes(q)))&&see(q.bb)&&(q.near===void 0||far(q.bb)<q.near);if(this.rn){let g=this.shop.gate;this.rn.visible=!g||see([g.out+3.9,g.y,-13,g.out+12.5,g.y+10,13])}this.vis=CABS.map(o=>{let s=o.ry?-1:1,z0=o.z-s*.6,z1=o.z+s*1.1,b=[o.x-.98,0,Math.min(z0,z1),o.x+.98,2.5,Math.max(z0,z1)];return(see(b)?1:0)+(see([b[0],-2.6,b[2],b[3],0,b[5]])?2:0)}),this.lod()}through(C){let g=this.shop.gate;if(!g||C.x>g.in&&C.x<g.out)return null;let up2=C.x<=g.in,X=up2?g.in:g.out,S=up2?1:-1,d=Math.max(.05,Math.abs(X-C.x)),at=(v,c,x)=>c+(v-c)*Math.abs(x-C.x)/d,td2=Math.abs(g.out-C.x);return b=>{let n=up2?b[0]:b[3],f=up2?b[3]:b[0];if((n-X)*S<-.02)return!0;let lo2=Math.min(at(-g.z,C.z,n),at(-g.z,C.z,f)),hi2=Math.max(at(g.z,C.z,n),at(g.z,C.z,f));if(b[5]<lo2||b[2]>hi2)return!1;let t=up2?g.top:g.lid;return b[1]>Math.max(at(t,C.y,n),at(t,C.y,f))?!1:up2?n<g.out||b[4]>Math.min(C.y+(g.y-C.y)*(n-C.x)/td2,C.y+(g.y-C.y)*(f-C.x)/td2)-.02:!0}}rain(){let N2=this.hi?1100:620,g=new Qr,S=this.W;g.setAttribute("position",new Ee(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),g.setIndex([0,1,2,2,1,3]);let a2=new Float32Array(N2*4);for(let i19=0;i19<N2*4;i19++)a2[i19]=Math.random();g.setAttribute("rd",new si(a2,4)),g.instanceCount=N2;let o=this.rn=new Ce(g,new ue({uniforms:{uT:this.tm},transparent:!0,depthWrite:!1,blending:ki,side:ln,vertexShader:`attribute vec4 rd; uniform float uT; varying float vA; void main(){ float z=(fract(rd.y-cameraPosition.z/22.)-.5)*22.; float x=${(9.6+this.shop.street.x).toFixed(2)}+rd.x*8.6; float sp=7.5+rd.w*2.5, y=${this.shop.street.y.toFixed(2)}+(1.-fract(rd.z+uT*sp/10.))*10.; vec3 b=vec3(x,y-.12,cameraPosition.z+z); vec3 d=normalize(vec3(cameraPosition.x-b.x,0.,cameraPosition.z-b.z)); vec3 s=vec3(-d.z,0.,d.x); float D=distance(cameraPosition.xz,b.xz); b+=s*position.x*(.0016+.0010*D*.35)+vec3(.05,1.,.02)*position.y*(.30+.22*rd.w); vA=(1.-position.y)*smoothstep(.35,1.2,D)*(1.-smoothstep(9.,13.,D)); gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:"varying float vA; void main(){ gl_FragColor=vec4(vec3(.50,.56,.72)*vA*.34,1.); }"}));o.frustumCulled=!1,o.renderOrder=8,S.add(o)}glow(){this.shop.street&&this.rain();let S=this.W,L2=[],add2=(x,y,z,s,c,k)=>L2.push([x,y,z,s,new Nt(c).multiplyScalar(k)]);if(this.shop.glow)this.shop.glow(add2,SLIM);else if(!this.shop.mirror)this.lamps(add2);else{for(let i19=0;i19<5;i19++)for(let s of[-1,1])add2(-7.55+i19*2.7,2.23,s*5.2,.62,"#ff9a4a",.42);for(let s of[-1,1])add2(6.3,2.31,s*5.12,.66,"#ff9a4a",.46);add2(16.2,5.55,3.4,1.5,"#ffc583",.5),add2(16.2,5.55,-9.6,1.5,"#ffc583",.5),add2(9.95,4.46,1.9,1.7,"#fff0dc",.16),add2(9.95,4.46,-1.9,1.7,"#fff0dc",.16),add2(-9.35,2.58,4.28,1.5,"#ffd9a8",.14),add2(-8.7,1.2,-3.35,1.25,"#7fb6ff",.2);for(let[z,c,k]of[[-11.2,"#ffb060",.045],[-6.6,"#ff9a4a",.06],[-2,"#8f5cff",.07],[2.6,"#ffa050",.07],[7.3,"#5fd0ff",.07]])add2(18,1.7,z,3.6,c,k)}let q=new Qr;q.setAttribute("position",new Ee(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),q.setIndex([0,1,2,2,1,3]),q.setAttribute("gp",new si(new Float32Array(L2.flatMap(l=>l.slice(0,4))),4)),q.setAttribute("gc",new si(new Float32Array(L2.flatMap(l=>[l[4].r,l[4].g,l[4].b])),3)),q.instanceCount=L2.length;let w=new Ce(q,new ue({transparent:!0,depthWrite:!1,blending:ki,vertexShader:"attribute vec4 gp; attribute vec3 gc; varying vec2 v; varying vec3 c; void main(){ v=position.xy; vec4 p=viewMatrix*vec4(gp.xyz,1.); c=gc*smoothstep(.35,1.1+gp.w*1.3,-p.z); /* 鏡頭貼到燈旁邊，光暈就淡掉，不要整個畫面蒙一層霧 */ p.xy+=v*gp.w; p.z+=min(.25,gp.w*.3); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 v; varying vec3 c; void main(){ float d=length(v), a=max(0.,1.-d); gl_FragColor=vec4(c*(pow(a,2.6)+.35*pow(a,9.)),1.); }"}));w.frustumCulled=!1,w.renderOrder=7,S.add(w)}lamps(add2){let b=this.probe.bulb||[],step=SLIM?2:1;for(let i19=0;i19<b.length;i19+=3*step)add2(b[i19],b[i19+1],b[i19+2],SLIM?.19:.15,"#ffb668",SLIM?.26:.2);for(let[x,y,z,r]of STARS)add2(x,y,z,r*2.6,"#ffb44a",.15);let X=this.shop.street.x,Y=this.shop.street.y,up2=(x,y,z,...q)=>add2(x+X,y+Y,z,...q);add2(-9.4,1.35,-5.78,1.1,"#a88cff",.1),add2(-8.35,1.35,-8.6,1.1,"#a88cff",.08),add2(-9.5,1.45,-6.8,1.25,"#6fb8ff",.17),add2(-11.7,2.05,8.1,1.5,"#ffb45a",.16),add2(-11.4,1.9,5,2.6,"#ffc583",.06);for(let s of[-1,1])add2(9.35,4.52,s*2.08,1,"#ffb42e",.2),add2(6.95,3.3,s*2.08,.7,"#ffb42e",.16),add2(8.45,3.95,s*2.08,.8,"#ff4fd0",.13),add2(7.95,4,s*2.08,.8,"#35c8ff",.13),add2(5.42,2.5,s*2.72,.7,"#ff9a4a",.42),up2(6.33,2.37,s*2.6,.68,"#ff9a4a",.46),up2(9.75,4,s*1.7,2.4,"#ff7a3a",.07);for(let z of[3.4,-9.6])up2(16.2,5.55,z,1.5,"#ffc583",.5);for(let[z,c2,k]of[[-12.2,"#ffb060",.055],[-7.2,"#ffb060",.07],[-2.2,"#a24fff",.1],[2.8,"#ffa050",.07],[7.8,"#5fd0ff",.08],[12.8,"#ffc583",.04]])up2(18,1.7,z,3.6,c2,k);if(SLIM)return;let n=SPOTS.length,g=new Qr,c=new Br(.1,1.02,3.2,20,1,!0);g.setAttribute("position",c.attributes.position),g.setAttribute("normal",c.attributes.normal),g.setIndex(c.index),g.setAttribute("gp",new si(new Float32Array(SPOTS.flatMap(([x,z])=>[x,z])),2)),g.instanceCount=n;let o=new Ce(g,new ue({transparent:!0,depthWrite:!1,side:ln,blending:ki,vertexShader:"attribute vec2 gp; varying vec3 vN; varying vec3 vP; varying float vH; void main(){ vec3 p=position+vec3(gp.x,1.88,gp.y); vP=p; vN=normal; vH=position.y/3.2+.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`${NOISE}
varying vec3 vN; varying vec3 vP; varying float vH; void main(){ vec3 v=normalize(cameraPosition-vP); float f=abs(dot(normalize(vN),v)); float a=pow(f,2.2)*smoothstep(.02,1.,vH)*vH*.030*smoothstep(.8,2.6,distance(cameraPosition,vP)); a*=.94+.12*h1(gl_FragCoord.xy); gl_FragColor=vec4(vec3(1.,.78,.52)*a,1.); }`}));o.frustumCulled=!1,o.renderOrder=6,this.W.add(o)}misc(){let S=this.sc,sh2=tex(cv(128,128,g=>{let k=g.createRadialGradient(64,64,6,64,64,64);k.addColorStop(0,"#000b"),k.addColorStop(.5,"#0006"),k.addColorStop(1,"#0000"),g.fillStyle=k,g.fillRect(0,0,128,128)}));if(this.shM=new kn({map:sh2,transparent:!0,depthWrite:!1,toneMapped:!1}),this.ring=new Ce(new zr(.24,.016,6,44).rotateX(-Math.PI/2).scale(1,.35,1),disp(new kn({color:"#5fe6ff",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}))),this.ring.renderOrder=9,this.ring.visible=!1,S.add(this.ring),this.hi){let c=this.comp=new ml(this.r,new fe(4,4,{type:Ae,samples:4}));c.addPass(new gl(S,this.cam)),c.addPass(this.bloom=new Hs(new wt(4,4),.044,.45,2)),c.addPass(new _l);let b=this.bloom.blendMaterial;b&&Object.assign(b,{blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201})}}light(x,z,out){if(this.solo){[[.74,.7,.8],[.7,.7,.84],[.92,.9,.96],[.5,.44,.56],[.8,.76,.82],[.62,.58,.74]].forEach((c,i20)=>out[i20].set(...c));return}let p=this.probe,n=p.nx,fx=Math.max(0,Math.min(n-1.001,x-p.x0)),fz=Math.max(0,Math.min(p.nz-1.001,z-p.z0)),i19=fx|0,j=fz|0,u=fx-i19,v=fz-j,d=p.d,g=k=>{let q=d[k]/255;return q*q*p.mul};for(let a2=0;a2<6;a2++){let o=(k,c2)=>(k*6+a2)*3+c2,k0=j*n+i19,k1=k0+n,c=[0,1,2].map(c2=>(g(o(k0,c2))*(1-u)+g(o(k0+1,c2))*u)*(1-v)+(g(o(k1,c2))*(1-u)+g(o(k1+1,c2))*u)*v);out[a2].set(...c)}}sign(i19,r){let q=this.signs[i19],k=r?r.l+r.t+r.v:"-";if(q.k===k)return;q.k=k;let g=q.g,w=1024,h=128;if(g.textBaseline="middle",g.textAlign="left",!r)this.shop.plate(g,w,h);else{let hot=r.k>1;g.fillStyle=hot?"#2a1a02":r.k?"#062338":"#0c0f16",g.fillRect(0,0,w,h),g.fillStyle=hot?"#ffcf3a":"#7fe9ff",g.font=`700 58px ${F}`,g.fillText(r.l,26,h/2+4);let lw=r.l?g.measureText(r.l).width+48:26;g.font=`700 58px ${F}`;let vw=Math.min(430,g.measureText(r.v).width);g.fillStyle="#ffffff",g.font=`600 46px ${F}`;let t=r.t;for(;t.length>1&&g.measureText(t).width>w-lw-vw-60;)t=t.slice(0,-1);g.fillText(t===r.t?t:t+"…",lw,h/2+4),g.textAlign="right",g.fillStyle=hot?"#ffcf3a":"#bfe6ff",g.font=`700 58px ${F}`,g.fillText(r.v,w-26,h/2+4,430)}q.t.needsUpdate=!0}warm(){}async prime(av){let r=this.r,S=this.sc,all=[],at=P4=>{P4.root.position.set(this.cam.position.x-2,0,this.cam.position.z),P4.mir.visible=P4.line.visible=!0,P4.mesh.updateMatrixWorld(!0)};(this.veil=r.domElement).style.visibility="hidden",this.size(320,180,1);let end=performance.now()+6e3,late=()=>performance.now()>end,P3=this.person("warm",av);fine(P3.S);let Q=this.person("warm2",av,other(P3.S));this.label(P3,"暖機","暖機"),at(P3),at(Q),this.mark(0,0),this.lod();{let q=this.cab;for(let o of[q.near,q.far,q.tiny,q.mir,q.hn,q.hf])o&&(o.visible=!0,o.count=Math.max(1,o.count))}let vt=new Ur(document.createElement("video"));vt.colorSpace=ze;let ex=[this.hm,this.waveM,disp(new kn({map:vt,toneMapped:!1}))].map(m=>{let q=new Ce(this.big.geometry,m);return q.position.copy(this.cam.position),S.add(q),q}),rest=()=>document.hidden?0:nap(),cook=(sc2,to)=>{r.setRenderTarget(to);let p=r.compileAsync(sc2,this.cam);return r.setRenderTarget(null),p},ps2=[];S.traverse(o=>{(o.isMesh||o.isSprite)&&(all.push([o,o.frustumCulled,o.visible]),o.frustumCulled=!1)});try{for(let q of[P3,Q])this.shade(q,0),ps2.push(cook(this.shS,this.shT));ps2.push(cook(S,this.comp?this.comp.readBuffer:null)),await Promise.race([Promise.all(ps2),nap(4e3)]);for(let t of[...this.big4,P3.S.tx]){if(late())break;await t.thaw?.(),r.initTexture(t),await rest()}for(let q of[P3,Q])this.shade(q,0),this.shade_();for(let i19=0;i19<all.length&&!late();i19+=12)all.forEach(([o],k)=>{o.visible=k>=i19&&k<i19+12}),r.setRenderTarget(this.comp?this.comp.readBuffer:null),r.render(S,this.cam),r.setRenderTarget(null),await rest();this.comp&&!late()&&this.paint()}finally{this.shade(null),this.shS?.clear();for(let[o,f,v]of all)o.frustumCulled=f,o.visible=v;this.mark(),S.remove(P3.root,Q.root,...ex),this.people.delete("warm"),this.people.delete("warm2"),this.cabK="",P3.tag.material.map.dispose(),this.keep=[P3,Q].flatMap(q=>[q.mesh,q.line,q.mir,q.shm,q.tag]).map(q=>q?.material).filter(m=>m),P3.tag.material.map=null;for(let m of this.keep)for(let k in m.uniforms)delete m.uniforms[k];this.keep.push(ex[2].material)}gpu(async S2=>{r.initTexture(S2.tx),await nap(16)})}person(id2,av,S0){let P3=newActor(av,S0),root=new zn;root.add(P3.mesh,P3.line,P3.mir),P3.mir.frustumCulled=!1,P3.mir.renderOrder=2,Object.assign(P3,{id:id2,root,w:0,wt:Math.random()*3,it:Math.random()*20,arm:0,wave:0,smileT:0,x:null,tag:null,lt:-1,st:0,vx:0,vz:0});let s=new Ce(this.shG||=new zi(.92,.78).rotateX(-Math.PI/2),this.shM);return s.position.y=.012,s.renderOrder=-4,root.add(s),this.sc.add(root),this.people.set(id2,P3),P3}label(P3,name,say){let nm2=own(name),k=nm2+"|"+(say||"");if(P3.lk===k||(P3.lk=k,this.untag(P3),!name&&!say))return;let c=cv(512,200,raw(g=>{g.textAlign="center",g.font=`600 30px ${F}`;let n=nm2.slice(0,16),w=g.measureText(n).width+28;if(n&&(g.fillStyle="#1a1230d8",g.beginPath(),g.roundRect(256-w/2,152,w,44,10),g.fill(),g.strokeStyle="#7fe9ffb0",g.lineWidth=2,g.stroke(),g.fillStyle="#fff",g.fillText(n,256,185)),say){let L2=[],C=[...say];g.font=`600 ${C.length>13?32:36}px ${F}`;let cur="";for(let c2 of C){if(g.measureText(cur+c2).width>460){let k2=/[^ \u3000-\u9fff]{2}$/.test(cur+c2)?cur.lastIndexOf(" "):-1;if(L2.push(k2>5?cur.slice(0,k2):cur),cur=k2>5?cur.slice(k2+1):"",L2.length===2)break}cur+=c2}L2.length<2&&cur?L2.push(cur):(cur||C.length>L2.join("").length)&&(L2[1]=L2[1].slice(0,-1)+"…");let W2=Math.min(504,Math.max(...L2.map(s2=>g.measureText(s2).width))+40),h=L2.length*42+20,y=122-h;g.fillStyle="#f6f4ff",g.beginPath(),g.roundRect(256-W2/2,y,W2,h,16),g.fill(),g.beginPath(),g.moveTo(244,120),g.lineTo(256,138),g.lineTo(268,120),g.fill(),g.fillStyle="#1a1230",L2.forEach((s2,i19)=>g.fillText(s2,256,y+44+i19*42))}})),s=P3.tag=new Lr(disp(new _s({map:tex(c),depthWrite:!1,toneMapped:!1})));s.scale.set(1.15,.45,1),s.position.y=P3.S.h.h+.3,s.renderOrder=10,P3.root.add(s)}untag(P3){let t=P3.tag;if(t){let m=t.material.map;m.dispose(),m.image.width=m.image.height=0,t.material.dispose(),P3.root.remove(t),P3.tag=null}}remove(id2){let P3=this.people.get(id2);if(P3){this.sc.remove(P3.root),this.untag(P3);for(let m of[P3.mesh,P3.line,P3.mir,P3.shm])m?.material.dispose();this.shP===P3&&this.shade(null),this.people.delete(id2)}}sync(actors,dt){let ids=new Set;this.clock+=dt,this.tm.value=this.clock%1e3,this.ring.visible&&this.ring.scale.setScalar(1+(this.ring.scale.x-1)*Math.exp(-dt*9)),this.ring.material.opacity=.55+.35*Math.sin(this.clock*7);let C=this.cam.position,near=[],pov=null,povC=-1;for(let a2 of actors){ids.add(a2.id);let P3=this.people.get(a2.id);if(!P3||P3.av!==a2.av){let st2=avSt(a2.av),ok=needLook(st2)?dyed(a2.av):lookBad(st2);if(P3&&P3.st0===st2)dress(P3,a2.av);else if(ok){let o=P3;if(P3&&this.remove(a2.id),P3=this.person(a2.id,a2.av),P3.st0=st2,o)for(let k2 of["x","z","ry","fl","arm","w","wt","it"])P3[k2]=o[k2]}if(!P3)continue}P3.on4&&tint(P3),P3.x===null&&(P3.x=a2.x,P3.z=a2.z,P3.ry=a2.ry),a2.id!=="me"&&a2.cab<0&&!this.solo&&!a2.sit&&([a2.x,a2.z]=this.push(a2.x,a2.z,.2));let k=1-Math.exp(-dt*9),ox=P3.x,oz=P3.z;Math.hypot(a2.x-P3.x,a2.z-P3.z)>4&&(P3.x=a2.x,P3.z=a2.z),a2.snap?(P3.x=a2.x,P3.z=a2.z):(P3.x+=(a2.x-P3.x)*k,P3.z+=(a2.z-P3.z)*k);let dr2=(a2.ry-P3.ry)%(2*Math.PI);dr2>Math.PI&&(dr2-=2*Math.PI),dr2<-Math.PI&&(dr2+=2*Math.PI),P3.ry+=dr2*(a2.snap?1-Math.exp(-dt*13):k);let sp2=a2.push?.9:dt?Math.hypot(P3.x-ox,P3.z-oz)/dt:0;P3.w+=((sp2>.25?1:0)-P3.w)*k,P3.wt+=dt*Math.max(.6,Math.min(1.9,sp2/1.3)),P3.it+=dt,a2.sit&&(P3.sh=a2.sit),P3.si=Math.max(0,Math.min(1,(P3.si||0)+(a2.sit?dt:-dt)/.42)),P3.sq=P3.si*P3.si*(3-2*P3.si);let fy=this.lvl(P3.x,P3.z);P3.fl=(P3.fl??fy)+(fy-(P3.fl??fy))*Math.min(1,dt*14),P3.root.position.set(P3.x,P3.fl,P3.z),P3.root.rotation.y=P3.ry;let far=Math.hypot(P3.x-C.x,P3.z-C.z),hide=a2.hide||a2.id!=="me"&&far<.5&&!a2.pov;if(P3.root.visible=!hide,hide)continue;if(this.label(P3,a2.name,a2.say),P3.tag){let q=Math.min(1,Math.max(.34,far/3));P3.tag.visible=far>.9&&!a2.pov,P3.tag.scale.set(1.15*q,.45*q,1),P3.tag.position.y=P3.S.h.h+.075+.225*q-(P3.sq||0)*(P3.S.h.cab?.325-P3.sh:P3.S.J[13][1]-P3.sh-.088)}P3.mesh.material.uniforms.uPov.value.x=P3.line.material.uniforms.uPov.value.x=a2.pov?1:0,P3.pov=!!a2.pov,a2.pov&&(pov=P3,povC=a2.cab),P3.far=far,near.push(P3);let c=a2.cab>=0?CABS[a2.cab]:null,at=!!c&&sp2<.3;P3.arm+=((at&&(a2.sess||a2.tap||a2.arms)?1:0)-P3.arm)*Math.min(1,dt*5);let on2=P3.arm>.02&&!!c;P3.on=on2,P3.cb=a2.cab;let cy=Math.cos(P3.ry),sy=Math.sin(P3.ry),loc=(x,y,z)=>{let dx=x-P3.x,dz=z-P3.z;return[dx*cy-dz*sy,y-P3.fl,dx*sy+dz*cy]},see=null;if(on2)see=loc(c.x,1.5,c.z-.19*(c.ry?-1:1));else if(a2.see>=0&&P3.w<.4){let q=CABS[a2.see];see=loc(q.x,1.52,q.z)}else a2.look&&(see=loc(...a2.look));let play=null;if(on2){let cc2=Math.cos(c.ry-P3.ry),ss2=Math.sin(c.ry-P3.ry),v=seatAt(a2.cab,this.side[a2.cab],0,0),o=loc(v.x,CABY,v.z),S=a2.sess,t=a2.time||0;P3.stp=[o[0],o[1],o[2],cc2,ss2],S?play={side:this.side[a2.cab],kt:S.kt,down:S.down,next:S.next||this.ahead(S,t),t,on:S.on,dir:S.dir||0,nd:S.nd||0}:a2.tap?play=this.fake(P3,a2.cab):play=P3.rest||={side:1,kt:Array(8).fill(-1e9),down:Array(8).fill(!1),t:0,on:!1},play.side=this.side[a2.cab];let H=this.on1[a2.cab]||={};H.P!==P3&&(H.P=P3,H.mv=void 0),H.at=this.clock}(a2.say&&a2.say!==P3.said||a2.wave&&a2.wave!==P3.wv0)&&(P3.wave=2.2),P3.said=a2.say,P3.wv0=a2.wave,P3.wave=Math.max(0,P3.wave-dt);let wv=!on2&&P3.w<.5&&P3.wave>0?Math.min(1,P3.wave*4,(2.2-P3.wave)*5):0;P3.wv=(P3.wv||0)+(wv-(P3.wv||0))*Math.min(1,dt*12);let vx=dt?(P3.x-ox)/dt:0,vz=dt?(P3.z-oz)/dt:0;if((far<16||(this.clock*20|0)%2)&&pose(P3,{dt,w:P3.w*(1-P3.sq),wt:P3.wt,it:P3.it,look:see,arm:on2?P3.arm:0,play,hs:a2.hs?1:0,step:P3.stp,near:far<(SLIM?5.5:8),sit:P3.sq,sh:P3.sh,wave:P3.wv,smile:a2.say||a2.joy?1:0,vel:[vx*cy-vz*sy,0,vx*sy+vz*cy]}),this.clock-P3.lt>.12||a2.snap){P3.lt=this.clock;let A2=P3.u.uAC.value;this.light(P3.x,P3.z,A2);let r=P3.u.uRim.value,q=A2.reduce((m,v2)=>v2.x+v2.y+v2.z>m.x+m.y+m.z?v2:m,A2[0]);if(r.copy(q).multiplyScalar(1.5),on2){let h=this.cu.uCH.value[a2.cab];r.x+=h.x*.25,r.y+=h.y*.25,r.z+=h.z*.25}P3.u.uGain.value=this.shop.gain(P3.x);let w=Math.cos(-P3.ry),v=Math.sin(-P3.ry),fx=this.look;P3.u.uD.value.set(-Math.sin(fx.yaw+.7)*-1,.75,-Math.cos(fx.yaw+.7)*-1).normalize()}}near.sort((p,q)=>p.far-q.far),near.forEach((P3,i19)=>{let l=P3.pov?9:P3.far<3.6&&i19<2?0:P3.far<8&&i19<8?1:2;P3.lodN!==l&&(P3.lodN=l,P3.mesh.geometry=P3.line.geometry=l===9?fine(P3.S):P3.S.G[l]),this.keyLight(P3,P3.on?P3.cb:-1),P3.mesh.renderOrder=P3.line.renderOrder=P3.pov?0:-1,P3.line.visible=P3.far<7&&i19<6,P3.mir.visible=!this.solo&&this.shop.wet(P3.x)&&P3.far<9&&i19<8});for(let id2 of[...this.people.keys()])ids.has(id2)||this.remove(id2);if(this.clock-(this.trT||0)>5){this.trT=this.clock;let u=new Set(actors.map(a2=>avSt(a2.av)));for(let P3 of this.people.values())u.add(P3.st);trim(u,this.clock)}this.lod(),this.shade(pov,povC)}keyLight(P3,i19){let u=P3.u,on2=i19>=0&&P3.far<4.5;if(u.uKM.value.w=on2?1:0,!on2)return;let m=this.side[i19]===2?-1:1,v=this.v3||=new F2,lv=this.scr[i19].lv;for(let l=0;l<8;l++){let p=l?KEY[m<0?8-l:l]:DISC;v.set(m*(p.x-OX),p.y+.003,p.z).applyMatrix4(this.mats[i19]),u.uKL.value[l].set(v.x,v.y,v.z,lv[l])}}shade(P3,i19){if(this.shP=P3,!P3){this.shQ&&(this.shQ.visible=!1);return}if(!this.shQ){this.shT=new fe(512,256,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.shS=new Pr,this.shB=new le(0,.27,.56,.22),this.shL=new F2(0,.42,1.0065);let g=new zi(2,2);this.shQ=new Ce(g,new ue({uniforms:{uM:{value:this.shT.texture},uSB:{value:this.shB}},transparent:!0,depthWrite:!1,vertexShader:"uniform vec4 uSB; varying vec2 vU; varying float vZ; void main(){ vU=position.xy*.5+.5; vec3 p=vec3(uSB.x+position.x*uSB.z,1.0094,uSB.y-position.y*uSB.w); vZ=p.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform sampler2D uM; uniform vec4 uSB; varying vec2 vU; varying float vZ; void main(){ float a=0.,b=0.; vec2 k=.5/uSB.zw; for(int i=0;i<14;i++){ float f=float(i), r=sqrt((f+.5)/14.); vec2 d=vec2(cos(f*2.39996),sin(f*2.39996))*r*k; a+=texture2D(uM,vU+d*.0045).r; b+=texture2D(uM,vU+d*.017).r; } float s=(a*.55+b*.45)/14.*(1.-smoothstep(.415,.44,vZ)); if(s<.004) discard; gl_FragColor=vec4(.012,.0,.035,s*.66); }"})),this.shQ.matrixAutoUpdate=!1,this.shQ.frustumCulled=!1,this.shQ.renderOrder=4,this.sc.add(this.shQ)}let m=this.side[i19]===2?-1:1;this.shB.x=m*(-.13-OX),this.shB.z=.42;let M=this.mats[i19],o=shadowOf(P3,this.shB,this.shL);this.shS.children[0]!==o&&(this.shS.clear(),this.shS.add(o),o.frustumCulled=!1,o.matrixAutoUpdate=!1),P3.root.updateMatrixWorld(!0),o.matrix.copy(P3.mesh.matrixWorld),o.matrixWorld.copy(o.matrix),o.material.uniforms.uInv.value.copy(M).invert(),this.shQ.matrix.copy(M),this.shQ.matrixWorld.copy(M),this.shQ.visible=!0}ahead(S,t){let c=S.c||S.chart,N2=c?.notes;if(!N2)return null;let o=S.ah||={n:Array(8).fill(1e9),i:0};for(o.t!==void 0&&t<o.t-500&&(o.i=0),o.t=t;o.i<N2.length&&N2[o.i].t<t-20;)o.i++;o.n.fill(1e9);for(let i19=o.i;i19<N2.length&&N2[i19].t<t+500;i19++){let l=N2[i19].lane;l>=0&&l<8&&N2[i19].t-t<o.n[l]&&(o.n[l]=Math.max(0,N2[i19].t-t))}return o.n}fake(P3,cab){let f=P3.fk||={side:1,kt:Array(8).fill(-1e9),down:Array(8).fill(!1),next:Array(8).fill(1e9),t:0,on:!0,q:[]};for(f.t=this.clock*1e3;f.q.length<14;){let last=f.q.length?f.q[f.q.length-1][0]:f.t+200;f.q.push([last+[95,95,190,95,380][Math.random()*5|0],Math.random()<.08?0:1+(Math.random()*7|0)])}for(f.next.fill(1e9);f.q.length&&f.q[0][0]<=f.t;){let[t,l]=f.q.shift();f.kt[l]=t}for(let[t,l]of f.q)f.next[l]=Math.min(f.next[l],t-f.t);return f}screens(views,focus){let cam=this.cam.position,order=CABS.map((c,i19)=>[Math.hypot(c.x-cam.x,c.z-cam.z),i19]).sort((a2,b)=>a2[0]-b[0]),budget=this.hi?5:SLIM?1:2,moved=!1,L2=this.look,fx=-Math.sin(L2.yaw),fz=-Math.cos(L2.yaw),U=this.cu,dt=Math.min(.1,Math.max(0,this.clock-(this.sT||0)));this.sT=this.clock;for(let[d,i19]of order){let q=this.scr[i19],v=views[i19],video=v.video&&v.video.videoWidth?v.video:null,sd2=v.side===2?2:1;if(this.side[i19]!==sd2&&(this.side[i19]=sd2,moved=!0),video){q.src!==video&&(q.vt?.dispose(),q.vt=new Ur(video),q.vt.colorSpace=ze,q.src=video,q.sm.needsUpdate=!0);let r=video.videoWidth/video.videoHeight/(.98/.551);if(q.ar!==r){q.ar=r,q.sp.matrix.copy(q.f0).scale(new F2(Math.min(1,r),Math.min(1,1/r),1));let e=q.f0.elements;q.sp.matrix.setPosition(e[12]+e[8]*.0012,e[13]+e[9]*.0012,e[14]+e[10]*.0012),q.sp.matrixWorldNeedsUpdate=!0}q.sm.map=q.vt}else{if(q.src){q.vt.dispose(),q.vt=q.src=null,q.sm.needsUpdate=!0,q.ar=1,q.sp.matrix.copy(q.f0);let e=q.f0.elements;q.sp.matrix.setPosition(e[12]+e[8]*.0012,e[13]+e[9]*.0012,e[14]+e[10]*.0012),q.sp.matrixWorldNeedsUpdate=!0}q.sm.map=q.tx,this.clock>=q.next&&budget>0&&(d<34||i19===focus)&&(!SLIM||i19===focus||(CABS[i19].x-cam.x)*fx+(CABS[i19].z-cam.z)*fz>-1)&&(budget--,v.draw(q.g2,640,360),q.tx.needsUpdate=!0,q.next=this.clock+(d>14?1.5:v.s?SLIM?i19===focus||d<3.5?.03:d<7?.06:.2:i19===focus?0:d<3.5?.025:d<7?.06:.12:.5))}let s=v.k||(v.eye||v.kp?null:v.s),A2=U.uCA.value[i19],B=U.uCB.value[i19],lv=q.lv,dc2=Math.exp(-dt*36),hit=0;for(let l=0;l<8;l++){let on2=!!s?.down[l];on2&&(hit=1),lv[l]=on2?1:lv[l]*dc2<.01?0:lv[l]*dc2}A2.set(lv[0],lv[1],lv[2],lv[3]),B.set(lv[4],lv[5],lv[6],lv[7]),q.pu=Math.max(hit,q.pu*Math.exp(-dt*9)),q.hue.set(v.hue||"#59666e");let act=s||v.s||video?.25+.75*q.pu:0;U.uCH.value[i19].set(q.hue.r,q.hue.g,q.hue.b,act),U.uCS.value[i19].y+=dt*(act?1.1:.35);let H=this.on1[i19];if(H&&this.clock-H.at<.25){let mv=H.P.sc?.mv||0;H.mv!==void 0&&(this.spin[i19]+=(mv-H.mv)*.62*(sd2===2?1:-1)),H.mv=mv}else lv[0]>.3&&(this.spin[i19]+=dt*6*(sd2===2?1:-1))}this.mu.value=this.scr.reduce((m,q)=>Math.max(m,q.pu),0),moved&&this.place();let M=this.m4||=new se,E=this.m5||=new se,dn2=[0,0];CABS.forEach((c,i19)=>{let f2=Math.hypot(c.x-cam.x,c.z-cam.z)<3.4?0:1,o=this.discs[f2];for(let s of[1,2]){let on2=this.side[i19]===s,k=dn2[f2]++;E.makeRotationY(on2?-this.spin[i19]:0).setPosition((s===2?-1:1)*(DISC.x-OX),0,DISC.z),o.setMatrixAt(k,M.multiplyMatrices(this.mats[i19],E)),o.ci.setX(k,on2?i19:i19+100)}}),this.discs.forEach((o,f2)=>{o.count=dn2[f2],o.visible=dn2[f2]>0,o.instanceMatrix.needsUpdate=o.ci.needsUpdate=!0});let f=focus>=0?focus:0,bm2=this.bigP||=this.big.material,nm2=this.scr[f].sm.map;bm2.map!==nm2&&(!!bm2.map?.isVideoTexture!=!!nm2?.isVideoTexture&&(bm2.needsUpdate=!0),bm2.map=nm2),bm2.color.set("#e4e4e4");{let v=views[f],on2=v&&!(v.demo&&this.bg.art)&&(v.s||v.k||v.air||v.video&&v.video.videoWidth),w=on2?bm2:this.waveM;this.bigM.material=w,this.hc!==10&&(this.big.material=w)}}hole(i19){if(this.hc===i19)return;let set=(k,on2)=>{let q=this.scr[k];q?q.sp.material=on2?this.hm:q.sm:k===10&&(this.big.material=on2?this.hm:this.bigM.material)};this.hc>=0&&set(this.hc,0),this.hc=i19,i19>=0&&set(i19,1)}quad(i19){let m=i19===10?this.big:this.scr[i19]?.sp;if(!m)return null;let w=innerWidth,h=innerHeight,v=this.v4||=new le,o=[],hx=i19===10?this.bg.s[0]/2:1,hy=i19===10?this.bg.s[1]/2:1;m.updateWorldMatrix(!0,!1);for(let[x,y]of[[-hx,hy],[hx,hy],[hx,-hy],[-hx,-hy]]){if(v.set(x,y,0,1).applyMatrix4(m.matrixWorld).applyMatrix4(this.cam.matrixWorldInverse).applyMatrix4(this.cam.projectionMatrix),v.w<.12)return null;o.push([(v.x/v.w*.5+.5)*w,(.5-v.y/v.w*.5)*h])}let s=0;for(let k=0;k<4;k++){let a2=o[k],b=o[(k+1)%4];s+=a2[0]*b[1]-b[0]*a2[1]}if(s<60)return null;let X=o.map(p=>p[0]),Y=o.map(p=>p[1]);return Math.max(...X)<0||Math.min(...X)>w||Math.max(...Y)<0||Math.min(...Y)>h?null:o}lvl(x,z){return Math.abs(z)<3.45||Math.abs(z)>5.1||x>5.5?this.shop.floor(x,z):CABS.find(c2=>{let u=Math.abs(x-c2.x),v=(z-c2.z)*(c2.ry?-1:1);return u<.81&&v<1.01&&(!this.shop.mirror||(u-.53)*.34+(v-1.01)*.28<0)})?this.shop.step??.11:0}base(x,z){return Math.max(0,this.shop.floor(x,z))}solids(){return this.sol||=this.shop.solids}push(x,z,r){for(let k=0;k<3;k++){x=Math.max(ROOM.x0+r,Math.min(ROOM.x1-r,x)),z=Math.max(-ROOM.z+r,Math.min(ROOM.z-r,z));let ok=!0;for(let b of this.solids()){let cx=Math.max(b[0],Math.min(b[1],x)),cz=Math.max(b[2],Math.min(b[3],z)),dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz);if(!(d>=r))if(ok=!1,d>1e-6)x=cx+dx/d*r,z=cz+dz/d*r;else{let e=[x-b[0],b[1]-x,z-b[2],b[3]-z],i19=e.indexOf(Math.min(...e));i19===0?x=b[0]-r:i19===1?x=b[1]+r:i19===2?z=b[2]-r:z=b[3]+r}}if(ok)break}return[x,z]}move(x,z,vx,vz,r=.28){let L2=Math.hypot(vx,vz);if(L2<1e-6)return[x,z];let n=Math.max(1,Math.ceil(L2/.12)),X=x,Z=z;for(let i19=0;i19<n;i19++)[X,Z]=this.push(X+vx/n,Z+vz/n,r);if(((X-x)*vx+(Z-z)*vz)/L2>L2*.5)return[X,Z];let tx=X+vx/L2*.1,tz=Z+vz/L2*.1,b=this.solids().find(b2=>{let cx=Math.max(b2[0],Math.min(b2[1],tx)),cz=Math.max(b2[2],Math.min(b2[3],tz));return Math.hypot(tx-cx,tz-cz)<r});if(!b)return[X,Z];let side=Z>b[2]&&Z<b[3]?1:X>b[0]&&X<b[1]?0:Math.abs(vx)>Math.abs(vz)?1:0,[p,lo2,hi2,l0,l1,vt]=side?[Z,b[2]-r,b[3]+r,-ROOM.z+r,ROOM.z-r,vz]:[X,b[0]-r,b[1]+r,ROOM.x0+r,ROOM.x1-r,vx],a2=lo2<l0||!this.open(side?X:lo2-.02,side?lo2-.02:Z,r-.01)?99:p-lo2,c=hi2>l1||!this.open(side?X:hi2+.02,side?hi2+.02:Z,r-.01)?99:hi2-p,go2=Math.abs(vt)>L2*.12&&(vt<0?a2:c)<99?Math.sign(vt):a2<c?-1:1;if(Math.abs(vt)>L2*.35&&(vt<0?a2:c)>=99)return[X,Z];if((go2<0?a2:c)>(Math.abs(vt)>L2*.12?3:1.3))return[X,Z];let s=go2*L2*.9;return this.push(X+(side?0:s),Z+(side?s:0),r)}open(x,z,r=.275){return x>=ROOM.x0+r&&x<=ROOM.x1-r&&Math.abs(z)<=ROOM.z-r&&!this.solids().some(b=>Math.hypot(x-Math.max(b[0],Math.min(b[1],x)),z-Math.max(b[2],Math.min(b[3],z)))<r)}line(x0,z0,x1,z1){let n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/.06));for(let i19=1;i19<=n;i19++)if(!this.open(x0+(x1-x0)*i19/n,z0+(z1-z0)*i19/n))return!1;return!0}spot(x,z){if(this.open(x,z,.3))return[x,z];let b=1e9,o=[this.shop.spawn.x,this.shop.spawn.z];for(let X=ROOM.x0;X<=ROOM.x1;X+=.15)for(let Z=-ROOM.z;Z<=ROOM.z;Z+=.15){let d=(X-x)**2+(Z-z)**2;d<b&&this.open(X,Z,.3)&&(b=d,o=[X,Z])}return o}route(x0,z0,x1,z1){if([x1,z1]=this.spot(x1,z1),this.line(x0,z0,x1,z1))return[[x1,z1]];let g=.33,N2=this.nodes||=this.solids().flatMap(b=>[[b[0]-g,b[2]-g],[b[1]+g,b[2]-g],[b[0]-g,b[3]+g],[b[1]+g,b[3]+g]]).filter(p=>this.open(p[0],p[1],.3)),P3=[[x0,z0],...N2,[x1,z1]],L2=P3.length-1,D2=P3.map((_,i19)=>i19?1e9:0),from=[],done=new Set;for(;;){let u=-1;for(let i19=0;i19<=L2;i19++)!done.has(i19)&&(u<0||D2[i19]<D2[u])&&(u=i19);if(u<0||D2[u]>=1e9||u===L2)break;done.add(u);for(let v=1;v<=L2;v++){if(done.has(v))continue;let d=D2[u]+Math.hypot(P3[u][0]-P3[v][0],P3[u][1]-P3[v][1]);d<D2[v]&&this.line(...P3[u],...P3[v])&&(D2[v]=d,from[v]=u)}}if(D2[L2]>=1e9)return[[x1,z1]];let out=[];for(let v=L2;v;v=from[v])out.unshift(P3[v]);return out}tap(px,py){let o=this.cam.position,d=new F2(px/innerWidth*2-1,1-py/innerHeight*2,.5).unproject(this.cam).sub(o).normalize(),best=60,hit=null,box=(x0,x1,y0,y1,z0,z1,h)=>{let a2=0,b=best;for(let[p,v,lo2,hi2]of[[o.x,d.x,x0,x1],[o.y,d.y,y0,y1],[o.z,d.z,z0,z1]]){if(Math.abs(v)<1e-7){if(p<lo2||p>hi2)return;continue}let t0=(lo2-p)/v,t1=(hi2-p)/v;if(t0>t1&&([t0,t1]=[t1,t0]),a2=Math.max(a2,t0),b=Math.min(b,t1),a2>b)return}a2>.05&&(best=a2,hit=h||{x:o.x+d.x*a2,z:o.z+d.z*a2})};CABS.forEach((c,i19)=>box(c.x-.92,c.x+.92,0,2.42,c.ry?c.z-1:c.z-.5,c.ry?c.z+.5:c.z+1,{cab:i19}));for(let[id2,P3]of this.people)id2!=="me"&&P3.root.visible&&box(P3.x-.32,P3.x+.32,P3.fl||0,(P3.fl||0)+1.85,P3.z-.32,P3.z+.32,{id:id2});for(let b of this.solids().slice(2))box(b[0],b[1],-.2,b[4],b[2],b[3]);if(d.y<-1e-4){let fl2=t=>o.y+d.y*t-this.shop.floor(o.x+d.x*t,o.z+d.z*t),a2=0,b=0;for(;b<best&&fl2(b)>0;)a2=b,b+=.12;if(b<best){for(let i19=0;i19<12;i19++){let m=(a2+b)/2;fl2(m)>0?a2=m:b=m}best=b,hit={x:o.x+d.x*b,z:o.z+d.z*b}}}if(!hit){let t=Math.min(d.x?((d.x>0?ROOM.x1:ROOM.x0)-o.x)/d.x:99,d.z?((d.z>0?ROOM.z:-ROOM.z)-o.z)/d.z:99);hit={x:o.x+d.x*t,z:o.z+d.z*t}}return hit.x!==void 0&&(hit.x=Math.max(ROOM.x0,Math.min(ROOM.x1,hit.x)),hit.z=Math.max(-ROOM.z,Math.min(ROOM.z,hit.z))),hit}mark(x,z){let m=this.ring;m.visible=x!==void 0,m.visible&&(m.position.set(x,this.lvl(x,z)+.016,z),m.scale.setScalar(1.7))}free(x,y,z,dx,dy,dz,D2,r=.2){let own2=this.solids().filter(b=>!(b[4]<2&&x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])),n=Math.ceil(D2/.08);for(let i19=1;i19<=n;i19++){let t=D2*i19/n,X=x+dx*t,Y=y+dy*t,Z=z+dz*t;if(X<ROOM.x0+r||X>this.shop.far[0]||Math.abs(Z)>this.shop.far[1]||Y>this.shop.roof(X)||Y<this.shop.floor(X,Z)+.22||own2.some(b=>Y<b[4]+.1&&X>b[0]-r&&X<b[1]+r&&Z>b[2]-r&&Z<b[3]+r))return D2*(i19-1)/n}return D2}size(w,h,dpr){this.r.setPixelRatio(dpr),this.r.setSize(w,h,!1),this.comp?.setPixelRatio(dpr),this.comp?.setSize(w,h),this.cam.aspect=w/h,this.lens(this.tp)}lens(tp2,sh2=0,fov=0,sx=0){this.tp=tp2;let w=innerWidth,hh2=innerHeight,k=[sh2,sx,w,hh2].join();this.lk!==k&&(this.lk=k,sh2||sx?this.cam.setViewOffset(w,hh2,sx*w,-sh2*hh2,w,hh2):this.cam.clearViewOffset());let f=fov||(this.cam.aspect<1?tp2?66:76:tp2?56:60);(this.cam.fov!==f||this.asp!==this.cam.aspect)&&(this.cam.fov=f,this.asp=this.cam.aspect,this.cam.updateProjectionMatrix())}lite(){if(this.hi){if(!this.cut){this.cut=1;let go2=()=>{this.hi=!1,hiOff(),this.comp?.dispose?.(),this.bloom?.dispose(),this.comp=this.bloom=null};Promise.race([this.r.compileAsync(this.sc,this.cam),nap(8e3)]).then(go2,go2)}return!0}return this.low?!1:(this.low=!0,this.thin(),!0)}thin(){this.cabK="";for(let o of this.lines)o.visible=!1;this.sc.traverse(o=>{(o.renderOrder===2||o.renderOrder===3)&&(o.visible=!1)}),this.rn&&(this.rn.geometry.instanceCount>>=1);for(let o of this.flo){let m=o.material;m.blending=oi,m.transparent=!1,m.defines={...m.defines,LOW:1},m.needsUpdate=!0}}shade_(){let r=this.r,c=r.getClearColor(this.cc||=new Nt),k=r.getClearAlpha(),ac2=r.autoClear;r.setRenderTarget(this.shT),r.setClearColor(0,0),r.clear(!0,!1,!1),r.autoClear=!1,r.render(this.shS,this.cam),r.autoClear=ac2,r.setRenderTarget(null),r.setClearColor(c,k)}paint(){this.comp?this.comp.render():this.r.render(this.sc,this.cam)}render(){this.lost||(this.cam.rotation.set(this.look.pitch,this.look.yaw,0),this.shP&&this.shQ.visible&&this.shade_(),this.cull(),this.paint(),this.veil&&(this.veil.style.visibility="",this.veil=null))}};export{SONGS,DIFFS,builtin,RANDS,shuffle,JN,GAUGES,Session,DJ,simulate,A,audioInit,clock,now,latency,Bank,Player,Replay,laneX,laneW,laneAt,drawField,drawGauge,fit,drawCab,LOOKS,isLav,HAIR,TOP,BOT,ACC,AVMAX,avEnc,avDec,avDef,haveLook,pal4,SHOPS,shopOf,CABS,CABY,OX,standAt,seatAt,ROOM,asset,preload,Hall};
