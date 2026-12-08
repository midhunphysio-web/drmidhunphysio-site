var aE="187dev",d1={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},j1={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Z8=0,BH=1,$8=2;var fE=1,J8=2,x1=3,WN=0,J3=1,UN=2,pN=0,M1=1,_H=2,AH=3,kH=4,Y8=5;var X1=100,Q8=101,R8=102,M8=103,X8=104,P8=200,G8=201,K8=202,C8=203,f9=204,W9=205,S8=206,V8=207,q8=208,F8=209,v8=210,w8=211,z8=212,B8=213,_8=214,tE=0,rE=1,eE=2,P1=3,NU=4,EU=5,UU=6,HU=7,Z9=0,A8=1,k8=2,XN=0,$9=1,J9=2,Y9=3,Q9=4,R9=5,M9=6,X9=7,TH="attached",T8="detached",hH=300,gN=301,G1=302,P9=303,G9=304,aN=1000,s3=1001,y1=1002,L3=1003,K9=1004;var b1=1005;var $3=1006,WE=1007;var a3=1008;var G3=1009,C9=1010,S9=1011,tN=1012,ZE=1013,y3=1014,K3=1015,b3=1016,$E=1017,JE=1018,rN=1020,V9=35902,q9=35899,F9=1021,v9=1022,c3=1023,ZN=1026,TN=1027,YE=1028,QE=1029,PN=1030,RE=1031;var ME=1033,XE=33776,PE=33777,GE=33778,KE=33779,OU=35840,LU=35841,IU=35842,DU=35843,fU=36196,WU=37492,ZU=37496,$U=37488,JU=37489,c1=37490,YU=37491,QU=37808,RU=37809,MU=37810,XU=37811,PU=37812,GU=37813,KU=37814,CU=37815,SU=37816,VU=37817,qU=37818,FU=37819,vU=37820,wU=37821,zU=36492,BU=36494,_U=36495,AU=36283,kU=36284,p1=36285,TU=36286;var eN=2300,g1=2301,w9=2302,dH=2303,jH=2400,xH=2401,yH=2402,h8=2500;var d8=0,z9=1,hU=2,j8=3200;var dU=0,x8=1,qN="",Y3="srgb",u3="srgb-linear",u1="linear",n0="srgb";var B9=7680;var y8=519,b8=512,c8=513,p8=514,CE=515,g8=516,u8=517,SE=518,l8=519,_9=35044;var bH="300 es",l3=2000,N1=2001;function n8(N){for(let E=N.length-1;E>=0;--E)if(N[E]>=65535)return!0;return!1}function cH(N){return ArrayBuffer.isView(N)&&!(N instanceof DataView)}function K1(N){return document.createElementNS("http://www.w3.org/1999/xhtml",N)}function m8(){let N=K1("canvas");return N.style.display="block",N}var i8={},VE=null;function qE(...N){let E="THREE."+N.shift();if(VE)VE("log",E,...N);else console.log(E,...N)}function o8(N){let E=N[0];if(typeof E==="string"&&E.startsWith("TSL:")){let U=N[1];if(U&&U.isStackTrace)N[0]+=" "+U.getLocation();else N[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return N}function W0(...N){N=o8(N);let E="THREE."+N.shift();if(VE)VE("warn",E,...N);else{let U=N[0];if(U&&U.isStackTrace)console.warn(U.getError(E));else console.warn(E,...N)}}function w0(...N){N=o8(N);let E="THREE."+N.shift();if(VE)VE("error",E,...N);else{let U=N[0];if(U&&U.isStackTrace)console.error(U.getError(E));else console.error(E,...N)}}function l1(...N){let E=N.join(" ");if(E in i8)return;i8[E]=!0,W0(...N)}function s8(N,E,U){return new Promise(function(H,O){function L(){switch(N.clientWaitSync(E,N.SYNC_FLUSH_COMMANDS_BIT,0)){case N.WAIT_FAILED:O();break;case N.TIMEOUT_EXPIRED:setTimeout(L,U);break;default:H()}}setTimeout(L,U)})}var a8={[tE]:rE,[eE]:UU,[NU]:HU,[P1]:EU,[rE]:tE,[UU]:eE,[HU]:NU,[EU]:P1};class i3{addEventListener(N,E){if(this._listeners===void 0)this._listeners={};let U=this._listeners;if(U[N]===void 0)U[N]=[];if(U[N].indexOf(E)===-1)U[N].push(E)}hasEventListener(N,E){let U=this._listeners;if(U===void 0)return!1;return U[N]!==void 0&&U[N].indexOf(E)!==-1}removeEventListener(N,E){let U=this._listeners;if(U===void 0)return;let H=U[N];if(H!==void 0){let O=H.indexOf(E);if(O!==-1)H.splice(O,1)}}dispatchEvent(N){let E=this._listeners;if(E===void 0)return;let U=E[N.type];if(U!==void 0){N.target=this;let H=U.slice(0);for(let O=0,L=H.length;O<L;O++)H[O].call(this,N);N.target=null}}}var t3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],t8=1234567,FE=Math.PI/180,E1=180/Math.PI;function A3(){let N=Math.random()*4294967295|0,E=Math.random()*4294967295|0,U=Math.random()*4294967295|0,H=Math.random()*4294967295|0;return(t3[N&255]+t3[N>>8&255]+t3[N>>16&255]+t3[N>>24&255]+"-"+t3[E&255]+t3[E>>8&255]+"-"+t3[E>>16&15|64]+t3[E>>24&255]+"-"+t3[U&63|128]+t3[U>>8&255]+"-"+t3[U>>16&255]+t3[U>>24&255]+t3[H&255]+t3[H>>8&255]+t3[H>>16&255]+t3[H>>24&255]).toLowerCase()}function h0(N,E,U){return Math.max(E,Math.min(U,N))}function A9(N,E){return(N%E+E)%E}function Gf(N,E,U,H,O){return H+(N-E)*(O-H)/(U-E)}function Kf(N,E,U){if(N!==E)return(U-N)/(E-N);else return 0}function vE(N,E,U){return(1-U)*N+U*E}function Cf(N,E,U,H){return vE(N,E,1-Math.exp(-U*H))}function Sf(N,E=1){return E-Math.abs(A9(N,E*2)-E)}function Vf(N,E,U){if(N<=E)return 0;if(N>=U)return 1;return N=(N-E)/(U-E),N*N*(3-2*N)}function qf(N,E,U){if(N<=E)return 0;if(N>=U)return 1;return N=(N-E)/(U-E),N*N*N*(N*(N*6-15)+10)}function Ff(N,E){return N+Math.floor(Math.random()*(E-N+1))}function vf(N,E){return N+Math.random()*(E-N)}function wf(N){return N*(0.5-Math.random())}function zf(N){if(N!==void 0)t8=N;let E=t8+=1831565813;return E=Math.imul(E^E>>>15,E|1),E^=E+Math.imul(E^E>>>7,E|61),((E^E>>>14)>>>0)/4294967296}function Bf(N){return N*FE}function _f(N){return N*E1}function Af(N){return N>0&&Number.isInteger(N)&&2**Math.round(Math.log2(N))===N}function kf(N){return Math.pow(2,Math.ceil(Math.log(N)/Math.LN2))}function pH(N){return Math.pow(2,Math.floor(Math.log(N)/Math.LN2))}function Tf(N,E,U,H,O){let{cos:L,sin:I}=Math,D=L(U/2),f=I(U/2),W=L((E+H)/2),Z=I((E+H)/2),J=L((E-H)/2),$=I((E-H)/2),R=L((H-E)/2),M=I((H-E)/2);switch(O){case"XYX":N.set(D*Z,f*J,f*$,D*W);break;case"YZY":N.set(f*$,D*Z,f*J,D*W);break;case"ZXZ":N.set(f*J,f*$,D*Z,D*W);break;case"XZX":N.set(D*Z,f*M,f*R,D*W);break;case"YXY":N.set(f*R,D*Z,f*M,D*W);break;case"ZYZ":N.set(f*M,f*R,D*Z,D*W);break;default:W0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+O)}}function GN(N,E){switch(E.constructor){case Float32Array:return N;case Uint32Array:return N/4294967295;case Uint16Array:return N/65535;case Uint8Array:case Uint8ClampedArray:return N/255;case Int32Array:return Math.max(N/2147483647,-1);case Int16Array:return Math.max(N/32767,-1);case Int8Array:return Math.max(N/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function t0(N,E){switch(E.constructor){case Float32Array:return N;case Uint32Array:return Math.round(N*4294967295);case Uint16Array:return Math.round(N*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(N*255);case Int32Array:return Math.round(N*2147483647);case Int16Array:return Math.round(N*32767);case Int8Array:return Math.round(N*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}var i1={DEG2RAD:FE,RAD2DEG:E1,generateUUID:A3,clamp:h0,euclideanModulo:A9,mapLinear:Gf,inverseLerp:Kf,lerp:vE,damp:Cf,pingpong:Sf,smoothstep:Vf,smootherstep:qf,randInt:Ff,randFloat:vf,randFloatSpread:wf,seededRandom:zf,degToRad:Bf,radToDeg:_f,isPowerOfTwo:Af,ceilPowerOfTwo:kf,floorPowerOfTwo:pH,setQuaternionFromProperEuler:Tf,normalize:t0,denormalize:GN};class Q0{static{this.prototype.isVector2=!0}constructor(N=0,E=0){this.x=N,this.y=E}get width(){return this.x}set width(N){this.x=N}get height(){return this.y}set height(N){this.y=N}set(N,E){return this.x=N,this.y=E,this}setScalar(N){return this.x=N,this.y=N,this}setX(N){return this.x=N,this}setY(N){return this.y=N,this}setComponent(N,E){switch(N){case 0:this.x=E;break;case 1:this.y=E;break;default:throw Error("THREE.Vector2: index is out of range: "+N)}return this}getComponent(N){switch(N){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+N)}}clone(){return new this.constructor(this.x,this.y)}copy(N){return this.x=N.x,this.y=N.y,this}add(N){return this.x+=N.x,this.y+=N.y,this}addScalar(N){return this.x+=N,this.y+=N,this}addVectors(N,E){return this.x=N.x+E.x,this.y=N.y+E.y,this}addScaledVector(N,E){return this.x+=N.x*E,this.y+=N.y*E,this}sub(N){return this.x-=N.x,this.y-=N.y,this}subScalar(N){return this.x-=N,this.y-=N,this}subVectors(N,E){return this.x=N.x-E.x,this.y=N.y-E.y,this}multiply(N){return this.x*=N.x,this.y*=N.y,this}multiplyScalar(N){return this.x*=N,this.y*=N,this}divide(N){return this.x/=N.x,this.y/=N.y,this}divideScalar(N){return this.multiplyScalar(1/N)}applyMatrix3(N){let E=this.x,U=this.y,H=N.elements;return this.x=H[0]*E+H[3]*U+H[6],this.y=H[1]*E+H[4]*U+H[7],this}min(N){return this.x=Math.min(this.x,N.x),this.y=Math.min(this.y,N.y),this}max(N){return this.x=Math.max(this.x,N.x),this.y=Math.max(this.y,N.y),this}clamp(N,E){return this.x=h0(this.x,N.x,E.x),this.y=h0(this.y,N.y,E.y),this}clampScalar(N,E){return this.x=h0(this.x,N,E),this.y=h0(this.y,N,E),this}clampLength(N,E){let U=this.length();return this.divideScalar(U||1).multiplyScalar(h0(U,N,E))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(N){return this.x*N.x+this.y*N.y}cross(N){return this.x*N.y-this.y*N.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(N){let E=Math.sqrt(this.lengthSq()*N.lengthSq());if(E===0)return Math.PI/2;let U=this.dot(N)/E;return Math.acos(h0(U,-1,1))}distanceTo(N){return Math.sqrt(this.distanceToSquared(N))}distanceToSquared(N){let E=this.x-N.x,U=this.y-N.y;return E*E+U*U}manhattanDistanceTo(N){return Math.abs(this.x-N.x)+Math.abs(this.y-N.y)}setLength(N){return this.normalize().multiplyScalar(N)}lerp(N,E){return this.x+=(N.x-this.x)*E,this.y+=(N.y-this.y)*E,this}lerpVectors(N,E,U){return this.x=N.x+(E.x-N.x)*U,this.y=N.y+(E.y-N.y)*U,this}equals(N){return N.x===this.x&&N.y===this.y}fromArray(N,E=0){return this.x=N[E],this.y=N[E+1],this}toArray(N=[],E=0){return N[E]=this.x,N[E+1]=this.y,N}fromBufferAttribute(N,E){return this.x=N.getX(E),this.y=N.getY(E),this}rotateAround(N,E){let U=Math.cos(E),H=Math.sin(E),O=this.x-N.x,L=this.y-N.y;return this.x=O*U-L*H+N.x,this.y=O*H+L*U+N.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class v3{constructor(N=0,E=0,U=0,H=1){this.isQuaternion=!0,this._x=N,this._y=E,this._z=U,this._w=H}static slerpFlat(N,E,U,H,O,L,I){let D=U[H+0],f=U[H+1],W=U[H+2],Z=U[H+3],J=O[L+0],$=O[L+1],R=O[L+2],M=O[L+3];if(Z!==M||D!==J||f!==$||W!==R){let C=D*J+f*$+W*R+Z*M;if(C<0)J=-J,$=-$,R=-R,M=-M,C=-C;let Y=1-I;if(C<0.9995){let Q=Math.acos(C),w=Math.sin(Q);Y=Math.sin(Y*Q)/w,I=Math.sin(I*Q)/w,D=D*Y+J*I,f=f*Y+$*I,W=W*Y+R*I,Z=Z*Y+M*I}else{D=D*Y+J*I,f=f*Y+$*I,W=W*Y+R*I,Z=Z*Y+M*I;let Q=1/Math.sqrt(D*D+f*f+W*W+Z*Z);D*=Q,f*=Q,W*=Q,Z*=Q}}N[E]=D,N[E+1]=f,N[E+2]=W,N[E+3]=Z}static multiplyQuaternionsFlat(N,E,U,H,O,L){let I=U[H],D=U[H+1],f=U[H+2],W=U[H+3],Z=O[L],J=O[L+1],$=O[L+2],R=O[L+3];return N[E]=I*R+W*Z+D*$-f*J,N[E+1]=D*R+W*J+f*Z-I*$,N[E+2]=f*R+W*$+I*J-D*Z,N[E+3]=W*R-I*Z-D*J-f*$,N}get x(){return this._x}set x(N){this._x=N,this._onChangeCallback()}get y(){return this._y}set y(N){this._y=N,this._onChangeCallback()}get z(){return this._z}set z(N){this._z=N,this._onChangeCallback()}get w(){return this._w}set w(N){this._w=N,this._onChangeCallback()}set(N,E,U,H){return this._x=N,this._y=E,this._z=U,this._w=H,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(N){return this._x=N.x,this._y=N.y,this._z=N.z,this._w=N.w,this._onChangeCallback(),this}setFromEuler(N,E=!0){let{_x:U,_y:H,_z:O,_order:L}=N,I=Math.cos,D=Math.sin,f=I(U/2),W=I(H/2),Z=I(O/2),J=D(U/2),$=D(H/2),R=D(O/2);switch(L){case"XYZ":this._x=J*W*Z+f*$*R,this._y=f*$*Z-J*W*R,this._z=f*W*R+J*$*Z,this._w=f*W*Z-J*$*R;break;case"YXZ":this._x=J*W*Z+f*$*R,this._y=f*$*Z-J*W*R,this._z=f*W*R-J*$*Z,this._w=f*W*Z+J*$*R;break;case"ZXY":this._x=J*W*Z-f*$*R,this._y=f*$*Z+J*W*R,this._z=f*W*R+J*$*Z,this._w=f*W*Z-J*$*R;break;case"ZYX":this._x=J*W*Z-f*$*R,this._y=f*$*Z+J*W*R,this._z=f*W*R-J*$*Z,this._w=f*W*Z+J*$*R;break;case"YZX":this._x=J*W*Z+f*$*R,this._y=f*$*Z+J*W*R,this._z=f*W*R-J*$*Z,this._w=f*W*Z-J*$*R;break;case"XZY":this._x=J*W*Z-f*$*R,this._y=f*$*Z-J*W*R,this._z=f*W*R+J*$*Z,this._w=f*W*Z+J*$*R;break;default:W0("Quaternion: .setFromEuler() encountered an unknown order: "+L)}if(E===!0)this._onChangeCallback();return this}setFromAxisAngle(N,E){let U=E/2,H=Math.sin(U);return this._x=N.x*H,this._y=N.y*H,this._z=N.z*H,this._w=Math.cos(U),this._onChangeCallback(),this}setFromRotationMatrix(N){let E=N.elements,U=E[0],H=E[4],O=E[8],L=E[1],I=E[5],D=E[9],f=E[2],W=E[6],Z=E[10],J=U+I+Z;if(J>0){let $=0.5/Math.sqrt(J+1);this._w=0.25/$,this._x=(W-D)*$,this._y=(O-f)*$,this._z=(L-H)*$}else if(U>I&&U>Z){let $=2*Math.sqrt(1+U-I-Z);this._w=(W-D)/$,this._x=0.25*$,this._y=(H+L)/$,this._z=(O+f)/$}else if(I>Z){let $=2*Math.sqrt(1+I-U-Z);this._w=(O-f)/$,this._x=(H+L)/$,this._y=0.25*$,this._z=(D+W)/$}else{let $=2*Math.sqrt(1+Z-U-I);this._w=(L-H)/$,this._x=(O+f)/$,this._y=(D+W)/$,this._z=0.25*$}return this._onChangeCallback(),this}setFromUnitVectors(N,E){let U=N.dot(E)+1;if(U<0.00000001)if(U=0,Math.abs(N.x)>Math.abs(N.z))this._x=-N.y,this._y=N.x,this._z=0,this._w=U;else this._x=0,this._y=-N.z,this._z=N.y,this._w=U;else this._x=N.y*E.z-N.z*E.y,this._y=N.z*E.x-N.x*E.z,this._z=N.x*E.y-N.y*E.x,this._w=U;return this.normalize()}angleTo(N){return 2*Math.acos(Math.abs(h0(this.dot(N),-1,1)))}rotateTowards(N,E){let U=this.angleTo(N);if(U===0)return this;let H=Math.min(1,E/U);return this.slerp(N,H),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(N){return this._x*N._x+this._y*N._y+this._z*N._z+this._w*N._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let N=this.length();if(N===0)this._x=0,this._y=0,this._z=0,this._w=1;else N=1/N,this._x=this._x*N,this._y=this._y*N,this._z=this._z*N,this._w=this._w*N;return this._onChangeCallback(),this}multiply(N){return this.multiplyQuaternions(this,N)}premultiply(N){return this.multiplyQuaternions(N,this)}multiplyQuaternions(N,E){let{_x:U,_y:H,_z:O,_w:L}=N,I=E._x,D=E._y,f=E._z,W=E._w;return this._x=U*W+L*I+H*f-O*D,this._y=H*W+L*D+O*I-U*f,this._z=O*W+L*f+U*D-H*I,this._w=L*W-U*I-H*D-O*f,this._onChangeCallback(),this}slerp(N,E){let{_x:U,_y:H,_z:O,_w:L}=N,I=this.dot(N);if(I<0)U=-U,H=-H,O=-O,L=-L,I=-I;let D=1-E;if(I<0.9995){let f=Math.acos(I),W=Math.sin(f);D=Math.sin(D*f)/W,E=Math.sin(E*f)/W,this._x=this._x*D+U*E,this._y=this._y*D+H*E,this._z=this._z*D+O*E,this._w=this._w*D+L*E,this._onChangeCallback()}else this._x=this._x*D+U*E,this._y=this._y*D+H*E,this._z=this._z*D+O*E,this._w=this._w*D+L*E,this.normalize();return this}slerpQuaternions(N,E,U){return this.copy(N).slerp(E,U)}random(){let N=2*Math.PI*Math.random(),E=2*Math.PI*Math.random(),U=Math.random(),H=Math.sqrt(1-U),O=Math.sqrt(U);return this.set(H*Math.sin(N),H*Math.cos(N),O*Math.sin(E),O*Math.cos(E))}equals(N){return N._x===this._x&&N._y===this._y&&N._z===this._z&&N._w===this._w}fromArray(N,E=0){return this._x=N[E],this._y=N[E+1],this._z=N[E+2],this._w=N[E+3],this._onChangeCallback(),this}toArray(N=[],E=0){return N[E]=this._x,N[E+1]=this._y,N[E+2]=this._z,N[E+3]=this._w,N}fromBufferAttribute(N,E){return this._x=N.getX(E),this._y=N.getY(E),this._z=N.getZ(E),this._w=N.getW(E),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(N){return this._onChangeCallback=N,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(N=0,E=0,U=0){this.x=N,this.y=E,this.z=U}set(N,E,U){if(U===void 0)U=this.z;return this.x=N,this.y=E,this.z=U,this}setScalar(N){return this.x=N,this.y=N,this.z=N,this}setX(N){return this.x=N,this}setY(N){return this.y=N,this}setZ(N){return this.z=N,this}setComponent(N,E){switch(N){case 0:this.x=E;break;case 1:this.y=E;break;case 2:this.z=E;break;default:throw Error("THREE.Vector3: index is out of range: "+N)}return this}getComponent(N){switch(N){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+N)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(N){return this.x=N.x,this.y=N.y,this.z=N.z,this}add(N){return this.x+=N.x,this.y+=N.y,this.z+=N.z,this}addScalar(N){return this.x+=N,this.y+=N,this.z+=N,this}addVectors(N,E){return this.x=N.x+E.x,this.y=N.y+E.y,this.z=N.z+E.z,this}addScaledVector(N,E){return this.x+=N.x*E,this.y+=N.y*E,this.z+=N.z*E,this}sub(N){return this.x-=N.x,this.y-=N.y,this.z-=N.z,this}subScalar(N){return this.x-=N,this.y-=N,this.z-=N,this}subVectors(N,E){return this.x=N.x-E.x,this.y=N.y-E.y,this.z=N.z-E.z,this}multiply(N){return this.x*=N.x,this.y*=N.y,this.z*=N.z,this}multiplyScalar(N){return this.x*=N,this.y*=N,this.z*=N,this}multiplyVectors(N,E){return this.x=N.x*E.x,this.y=N.y*E.y,this.z=N.z*E.z,this}applyEuler(N){return this.applyQuaternion(r8.setFromEuler(N))}applyAxisAngle(N,E){return this.applyQuaternion(r8.setFromAxisAngle(N,E))}applyMatrix3(N){let E=this.x,U=this.y,H=this.z,O=N.elements;return this.x=O[0]*E+O[3]*U+O[6]*H,this.y=O[1]*E+O[4]*U+O[7]*H,this.z=O[2]*E+O[5]*U+O[8]*H,this}applyNormalMatrix(N){return this.applyMatrix3(N).normalize()}applyMatrix4(N){let E=this.x,U=this.y,H=this.z,O=N.elements,L=1/(O[3]*E+O[7]*U+O[11]*H+O[15]);return this.x=(O[0]*E+O[4]*U+O[8]*H+O[12])*L,this.y=(O[1]*E+O[5]*U+O[9]*H+O[13])*L,this.z=(O[2]*E+O[6]*U+O[10]*H+O[14])*L,this}applyQuaternion(N){let E=this.x,U=this.y,H=this.z,O=N.x,L=N.y,I=N.z,D=N.w,f=2*(L*H-I*U),W=2*(I*E-O*H),Z=2*(O*U-L*E);return this.x=E+D*f+L*Z-I*W,this.y=U+D*W+I*f-O*Z,this.z=H+D*Z+O*W-L*f,this}project(N){return this.applyMatrix4(N.matrixWorldInverse).applyMatrix4(N.projectionMatrix)}unproject(N){return this.applyMatrix4(N.projectionMatrixInverse).applyMatrix4(N.matrixWorld)}transformDirection(N){let E=this.x,U=this.y,H=this.z,O=N.elements;return this.x=O[0]*E+O[4]*U+O[8]*H,this.y=O[1]*E+O[5]*U+O[9]*H,this.z=O[2]*E+O[6]*U+O[10]*H,this.normalize()}divide(N){return this.x/=N.x,this.y/=N.y,this.z/=N.z,this}divideScalar(N){return this.multiplyScalar(1/N)}min(N){return this.x=Math.min(this.x,N.x),this.y=Math.min(this.y,N.y),this.z=Math.min(this.z,N.z),this}max(N){return this.x=Math.max(this.x,N.x),this.y=Math.max(this.y,N.y),this.z=Math.max(this.z,N.z),this}clamp(N,E){return this.x=h0(this.x,N.x,E.x),this.y=h0(this.y,N.y,E.y),this.z=h0(this.z,N.z,E.z),this}clampScalar(N,E){return this.x=h0(this.x,N,E),this.y=h0(this.y,N,E),this.z=h0(this.z,N,E),this}clampLength(N,E){let U=this.length();return this.divideScalar(U||1).multiplyScalar(h0(U,N,E))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(N){return this.x*N.x+this.y*N.y+this.z*N.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(N){return this.normalize().multiplyScalar(N)}lerp(N,E){return this.x+=(N.x-this.x)*E,this.y+=(N.y-this.y)*E,this.z+=(N.z-this.z)*E,this}lerpVectors(N,E,U){return this.x=N.x+(E.x-N.x)*U,this.y=N.y+(E.y-N.y)*U,this.z=N.z+(E.z-N.z)*U,this}cross(N){return this.crossVectors(this,N)}crossVectors(N,E){let{x:U,y:H,z:O}=N,L=E.x,I=E.y,D=E.z;return this.x=H*D-O*I,this.y=O*L-U*D,this.z=U*I-H*L,this}projectOnVector(N){let E=N.lengthSq();if(E===0)return this.set(0,0,0);let U=N.dot(this)/E;return this.copy(N).multiplyScalar(U)}projectOnPlane(N){return gH.copy(this).projectOnVector(N),this.sub(gH)}reflect(N){return this.sub(gH.copy(N).multiplyScalar(2*this.dot(N)))}angleTo(N){let E=Math.sqrt(this.lengthSq()*N.lengthSq());if(E===0)return Math.PI/2;let U=this.dot(N)/E;return Math.acos(h0(U,-1,1))}distanceTo(N){return Math.sqrt(this.distanceToSquared(N))}distanceToSquared(N){let E=this.x-N.x,U=this.y-N.y,H=this.z-N.z;return E*E+U*U+H*H}manhattanDistanceTo(N){return Math.abs(this.x-N.x)+Math.abs(this.y-N.y)+Math.abs(this.z-N.z)}setFromSpherical(N){return this.setFromSphericalCoords(N.radius,N.phi,N.theta)}setFromSphericalCoords(N,E,U){let H=Math.sin(E)*N;return this.x=H*Math.sin(U),this.y=Math.cos(E)*N,this.z=H*Math.cos(U),this}setFromCylindrical(N){return this.setFromCylindricalCoords(N.radius,N.theta,N.y)}setFromCylindricalCoords(N,E,U){return this.x=N*Math.sin(E),this.y=U,this.z=N*Math.cos(E),this}setFromMatrixPosition(N){let E=N.elements;return this.x=E[12],this.y=E[13],this.z=E[14],this}setFromMatrixScale(N){let E=this.setFromMatrixColumn(N,0).length(),U=this.setFromMatrixColumn(N,1).length(),H=this.setFromMatrixColumn(N,2).length();return this.x=E,this.y=U,this.z=H,this}setFromMatrixColumn(N,E){return this.fromArray(N.elements,E*4)}setFromMatrix3Column(N,E){return this.fromArray(N.elements,E*3)}setFromEuler(N){return this.x=N._x,this.y=N._y,this.z=N._z,this}setFromColor(N){return this.x=N.r,this.y=N.g,this.z=N.b,this}equals(N){return N.x===this.x&&N.y===this.y&&N.z===this.z}fromArray(N,E=0){return this.x=N[E],this.y=N[E+1],this.z=N[E+2],this}toArray(N=[],E=0){return N[E]=this.x,N[E+1]=this.y,N[E+2]=this.z,N}fromBufferAttribute(N,E){return this.x=N.getX(E),this.y=N.getY(E),this.z=N.getZ(E),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let N=Math.random()*Math.PI*2,E=Math.random()*2-1,U=Math.sqrt(1-E*E);return this.x=U*Math.cos(N),this.y=E,this.z=U*Math.sin(N),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var gH=new z,r8=new v3;class _0{static{this.prototype.isMatrix3=!0}constructor(N,E,U,H,O,L,I,D,f){if(this.elements=[1,0,0,0,1,0,0,0,1],N!==void 0)this.set(N,E,U,H,O,L,I,D,f)}set(N,E,U,H,O,L,I,D,f){let W=this.elements;return W[0]=N,W[1]=H,W[2]=I,W[3]=E,W[4]=O,W[5]=D,W[6]=U,W[7]=L,W[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(N){let E=this.elements,U=N.elements;return E[0]=U[0],E[1]=U[1],E[2]=U[2],E[3]=U[3],E[4]=U[4],E[5]=U[5],E[6]=U[6],E[7]=U[7],E[8]=U[8],this}extractBasis(N,E,U){return N.setFromMatrix3Column(this,0),E.setFromMatrix3Column(this,1),U.setFromMatrix3Column(this,2),this}setFromMatrix4(N){let E=N.elements;return this.set(E[0],E[4],E[8],E[1],E[5],E[9],E[2],E[6],E[10]),this}multiply(N){return this.multiplyMatrices(this,N)}premultiply(N){return this.multiplyMatrices(N,this)}multiplyMatrices(N,E){let U=N.elements,H=E.elements,O=this.elements,L=U[0],I=U[3],D=U[6],f=U[1],W=U[4],Z=U[7],J=U[2],$=U[5],R=U[8],M=H[0],C=H[3],Y=H[6],Q=H[1],w=H[4],B=H[7],K=H[2],q=H[5],F=H[8];return O[0]=L*M+I*Q+D*K,O[3]=L*C+I*w+D*q,O[6]=L*Y+I*B+D*F,O[1]=f*M+W*Q+Z*K,O[4]=f*C+W*w+Z*q,O[7]=f*Y+W*B+Z*F,O[2]=J*M+$*Q+R*K,O[5]=J*C+$*w+R*q,O[8]=J*Y+$*B+R*F,this}multiplyScalar(N){let E=this.elements;return E[0]*=N,E[3]*=N,E[6]*=N,E[1]*=N,E[4]*=N,E[7]*=N,E[2]*=N,E[5]*=N,E[8]*=N,this}determinant(){let N=this.elements,E=N[0],U=N[1],H=N[2],O=N[3],L=N[4],I=N[5],D=N[6],f=N[7],W=N[8];return E*L*W-E*I*f-U*O*W+U*I*D+H*O*f-H*L*D}invert(){let N=this.elements,E=N[0],U=N[1],H=N[2],O=N[3],L=N[4],I=N[5],D=N[6],f=N[7],W=N[8],Z=W*L-I*f,J=I*D-W*O,$=f*O-L*D,R=E*Z+U*J+H*$;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/R;return N[0]=Z*M,N[1]=(H*f-W*U)*M,N[2]=(I*U-H*L)*M,N[3]=J*M,N[4]=(W*E-H*D)*M,N[5]=(H*O-I*E)*M,N[6]=$*M,N[7]=(U*D-f*E)*M,N[8]=(L*E-U*O)*M,this}transpose(){let N,E=this.elements;return N=E[1],E[1]=E[3],E[3]=N,N=E[2],E[2]=E[6],E[6]=N,N=E[5],E[5]=E[7],E[7]=N,this}getNormalMatrix(N){return this.setFromMatrix4(N).invert().transpose()}transposeIntoArray(N){let E=this.elements;return N[0]=E[0],N[1]=E[3],N[2]=E[6],N[3]=E[1],N[4]=E[4],N[5]=E[7],N[6]=E[2],N[7]=E[5],N[8]=E[8],this}setUvTransform(N,E,U,H,O,L,I){let D=Math.cos(O),f=Math.sin(O);return this.set(U*D,U*f,-U*(D*L+f*I)+L+N,-H*f,H*D,-H*(-f*L+D*I)+I+E,0,0,1),this}scale(N,E){return l1("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uH.makeScale(N,E)),this}rotate(N){return l1("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uH.makeRotation(-N)),this}translate(N,E){return l1("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uH.makeTranslation(N,E)),this}makeTranslation(N,E){if(N.isVector2)this.set(1,0,N.x,0,1,N.y,0,0,1);else this.set(1,0,N,0,1,E,0,0,1);return this}makeRotation(N){let E=Math.cos(N),U=Math.sin(N);return this.set(E,-U,0,U,E,0,0,0,1),this}makeScale(N,E){return this.set(N,0,0,0,E,0,0,0,1),this}equals(N){let E=this.elements,U=N.elements;for(let H=0;H<9;H++)if(E[H]!==U[H])return!1;return!0}fromArray(N,E=0){for(let U=0;U<9;U++)this.elements[U]=N[U+E];return this}toArray(N=[],E=0){let U=this.elements;return N[E]=U[0],N[E+1]=U[1],N[E+2]=U[2],N[E+3]=U[3],N[E+4]=U[4],N[E+5]=U[5],N[E+6]=U[6],N[E+7]=U[7],N[E+8]=U[8],N}clone(){return new this.constructor().fromArray(this.elements)}}var uH=new _0;var e8=new _0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),N6=new _0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function hf(){let N={enabled:!0,workingColorSpace:u3,spaces:{},convert:function(O,L,I){if(this.enabled===!1||L===I||!L||!I)return O;if(this.spaces[L].transfer===n0)O.r=hN(O.r),O.g=hN(O.g),O.b=hN(O.b);if(this.spaces[L].primaries!==this.spaces[I].primaries)O.applyMatrix3(this.spaces[L].toXYZ),O.applyMatrix3(this.spaces[I].fromXYZ);if(this.spaces[I].transfer===n0)O.r=n1(O.r),O.g=n1(O.g),O.b=n1(O.b);return O},workingToColorSpace:function(O,L){return this.convert(O,this.workingColorSpace,L)},colorSpaceToWorking:function(O,L){return this.convert(O,L,this.workingColorSpace)},getPrimaries:function(O){return this.spaces[O].primaries},getTransfer:function(O){if(O===qN)return u1;return this.spaces[O].transfer},getToneMappingMode:function(O){return this.spaces[O].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(O,L=this.workingColorSpace){return O.fromArray(this.spaces[L].luminanceCoefficients)},define:function(O){Object.assign(this.spaces,O)},_getMatrix:function(O,L,I){return O.copy(this.spaces[L].toXYZ).multiply(this.spaces[I].fromXYZ)},_getDrawingBufferColorSpace:function(O){return this.spaces[O].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(O=this.workingColorSpace){return this.spaces[O].workingColorSpaceConfig.unpackColorSpace}},E=[0.64,0.33,0.3,0.6,0.15,0.06],U=[0.2126,0.7152,0.0722],H=[0.3127,0.329];return N.define({[u3]:{primaries:E,whitePoint:H,transfer:u1,toXYZ:e8,fromXYZ:N6,luminanceCoefficients:U,workingColorSpaceConfig:{unpackColorSpace:Y3},outputColorSpaceConfig:{drawingBufferColorSpace:Y3}},[Y3]:{primaries:E,whitePoint:H,transfer:n0,toXYZ:e8,fromXYZ:N6,luminanceCoefficients:U,outputColorSpaceConfig:{drawingBufferColorSpace:Y3}}}),N}var T0=hf();function hN(N){return N<0.04045?N*0.0773993808:Math.pow(N*0.9478672986+0.0521327014,2.4)}function n1(N){return N<0.0031308?N*12.92:1.055*Math.pow(N,0.41666)-0.055}var wE;class lH{static getDataURL(N,E="image/png"){if(/^data:/i.test(N.src))return N.src;if(typeof HTMLCanvasElement>"u")return N.src;let U;if(N instanceof HTMLCanvasElement)U=N;else{if(wE===void 0)wE=K1("canvas");wE.width=N.width,wE.height=N.height;let H=wE.getContext("2d");if(N instanceof ImageData)H.putImageData(N,0,0);else H.drawImage(N,0,0,N.width,N.height);U=wE}return U.toDataURL(E)}static sRGBToLinear(N){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){let E=K1("canvas");E.width=N.width,E.height=N.height;let U=E.getContext("2d");U.drawImage(N,0,0,N.width,N.height);let H=U.getImageData(0,0,N.width,N.height),O=H.data;for(let L=0;L<O.length;L++)O[L]=hN(O[L]/255)*255;return U.putImageData(H,0,0),E}else if(N.data){let E=N.data.slice(0);for(let U=0;U<E.length;U++)if(E instanceof Uint8Array||E instanceof Uint8ClampedArray)E[U]=Math.floor(hN(E[U]/255)*255);else E[U]=hN(E[U]);return{data:E,width:N.width,height:N.height}}else return W0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),N}}var df=0;class m1{constructor(N=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=A3(),this.data=N,this.dataReady=!0,this.version=0}getSize(N){let E=this.data;if(typeof HTMLVideoElement<"u"&&E instanceof HTMLVideoElement)N.set(E.videoWidth,E.videoHeight,0);else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)N.set(E.displayWidth,E.displayHeight,0);else if(E!==null)N.set(E.width||0,E.height||0,E.depth||0);else N.set(0,0,0);return N}set needsUpdate(N){if(N===!0)this.version++}toJSON(N){let E=N===void 0||typeof N==="string";if(!E&&N.images[this.uuid]!==void 0)return N.images[this.uuid];let U={uuid:this.uuid,url:""},H=this.data;if(H!==null){let O;if(Array.isArray(H)){O=[];for(let L=0,I=H.length;L<I;L++)if(H[L].isDataTexture)O.push(iH(H[L].image));else O.push(iH(H[L]))}else O=iH(H);U.url=O}if(!E)N.images[this.uuid]=U;return U}}function iH(N){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap)return lH.getDataURL(N);else if(N.data)return{data:Array.from(N.data),width:N.width,height:N.height,type:N.data.constructor.name};else return W0("Texture: Unable to serialize Texture."),{}}var jf=0,nH=new z;class E3 extends i3{constructor(N=E3.DEFAULT_IMAGE,E=E3.DEFAULT_MAPPING,U=s3,H=s3,O=$3,L=a3,I=c3,D=G3,f=E3.DEFAULT_ANISOTROPY,W=qN){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=A3(),this.name="",this.source=new m1(N),this.mipmaps=[],this.mapping=E,this.channel=0,this.wrapS=U,this.wrapT=H,this.magFilter=O,this.minFilter=L,this.anisotropy=f,this.format=I,this.internalFormat=null,this.type=D,this.offset=new Q0(0,0),this.repeat=new Q0(1,1),this.center=new Q0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=W,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=N&&N.depth&&N.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nH).x}get height(){return this.source.getSize(nH).y}get depth(){return this.source.getSize(nH).z}get image(){return this.source.data}set image(N){this.source.data=N}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(N,E){this.updateRanges.push({start:N,count:E})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(N){return this.name=N.name,this.source=N.source,this.mipmaps=N.mipmaps.slice(0),this.mapping=N.mapping,this.channel=N.channel,this.wrapS=N.wrapS,this.wrapT=N.wrapT,this.magFilter=N.magFilter,this.minFilter=N.minFilter,this.anisotropy=N.anisotropy,this.format=N.format,this.internalFormat=N.internalFormat,this.type=N.type,this.normalized=N.normalized,this.offset.copy(N.offset),this.repeat.copy(N.repeat),this.center.copy(N.center),this.rotation=N.rotation,this.matrixAutoUpdate=N.matrixAutoUpdate,this.matrix.copy(N.matrix),this.generateMipmaps=N.generateMipmaps,this.mipmapsAutoUpdate=N.mipmapsAutoUpdate,this.premultiplyAlpha=N.premultiplyAlpha,this.flipY=N.flipY,this.unpackAlignment=N.unpackAlignment,this.colorSpace=N.colorSpace,this.renderTarget=N.renderTarget,this.isRenderTargetTexture=N.isRenderTargetTexture,this.isPMREMTexture=N.isPMREMTexture,this.isArrayTexture=N.isArrayTexture,this.userData=JSON.parse(JSON.stringify(N.userData)),this.needsUpdate=!0,this}setValues(N){for(let E in N){let U=N[E];if(U===void 0){W0(`Texture.setValues(): parameter '${E}' has value of undefined.`);continue}let H=this[E];if(H===void 0){W0(`Texture.setValues(): property '${E}' does not exist.`);continue}if(H&&U&&(H.isVector2&&U.isVector2))H.copy(U);else if(H&&U&&(H.isVector3&&U.isVector3))H.copy(U);else if(H&&U&&(H.isMatrix3&&U.isMatrix3))H.copy(U);else this[E]=U}}toJSON(N){let E=N===void 0||typeof N==="string";if(!E&&N.textures[this.uuid]!==void 0)return N.textures[this.uuid];let U={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(N).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)U.userData=this.userData;if(!E)N.textures[this.uuid]=U;return U}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(N){if(this.mapping!==hH)return N;if(N.applyMatrix3(this.matrix),N.x<0||N.x>1)switch(this.wrapS){case aN:N.x=N.x-Math.floor(N.x);break;case s3:N.x=N.x<0?0:1;break;case y1:if(Math.abs(Math.floor(N.x)%2)===1)N.x=Math.ceil(N.x)-N.x;else N.x=N.x-Math.floor(N.x);break}if(N.y<0||N.y>1)switch(this.wrapT){case aN:N.y=N.y-Math.floor(N.y);break;case s3:N.y=N.y<0?0:1;break;case y1:if(Math.abs(Math.floor(N.y)%2)===1)N.y=Math.ceil(N.y)-N.y;else N.y=N.y-Math.floor(N.y);break}if(this.flipY)N.y=1-N.y;return N}set needsUpdate(N){if(N===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(N){if(N===!0)this.pmremVersion++}}E3.DEFAULT_IMAGE=null;E3.DEFAULT_MAPPING=hH;E3.DEFAULT_ANISOTROPY=1;class l0{static{this.prototype.isVector4=!0}constructor(N=0,E=0,U=0,H=1){this.x=N,this.y=E,this.z=U,this.w=H}get width(){return this.z}set width(N){this.z=N}get height(){return this.w}set height(N){this.w=N}set(N,E,U,H){return this.x=N,this.y=E,this.z=U,this.w=H,this}setScalar(N){return this.x=N,this.y=N,this.z=N,this.w=N,this}setX(N){return this.x=N,this}setY(N){return this.y=N,this}setZ(N){return this.z=N,this}setW(N){return this.w=N,this}setComponent(N,E){switch(N){case 0:this.x=E;break;case 1:this.y=E;break;case 2:this.z=E;break;case 3:this.w=E;break;default:throw Error("THREE.Vector4: index is out of range: "+N)}return this}getComponent(N){switch(N){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+N)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(N){return this.x=N.x,this.y=N.y,this.z=N.z,this.w=N.w!==void 0?N.w:1,this}add(N){return this.x+=N.x,this.y+=N.y,this.z+=N.z,this.w+=N.w,this}addScalar(N){return this.x+=N,this.y+=N,this.z+=N,this.w+=N,this}addVectors(N,E){return this.x=N.x+E.x,this.y=N.y+E.y,this.z=N.z+E.z,this.w=N.w+E.w,this}addScaledVector(N,E){return this.x+=N.x*E,this.y+=N.y*E,this.z+=N.z*E,this.w+=N.w*E,this}sub(N){return this.x-=N.x,this.y-=N.y,this.z-=N.z,this.w-=N.w,this}subScalar(N){return this.x-=N,this.y-=N,this.z-=N,this.w-=N,this}subVectors(N,E){return this.x=N.x-E.x,this.y=N.y-E.y,this.z=N.z-E.z,this.w=N.w-E.w,this}multiply(N){return this.x*=N.x,this.y*=N.y,this.z*=N.z,this.w*=N.w,this}multiplyScalar(N){return this.x*=N,this.y*=N,this.z*=N,this.w*=N,this}applyMatrix4(N){let E=this.x,U=this.y,H=this.z,O=this.w,L=N.elements;return this.x=L[0]*E+L[4]*U+L[8]*H+L[12]*O,this.y=L[1]*E+L[5]*U+L[9]*H+L[13]*O,this.z=L[2]*E+L[6]*U+L[10]*H+L[14]*O,this.w=L[3]*E+L[7]*U+L[11]*H+L[15]*O,this}divide(N){return this.x/=N.x,this.y/=N.y,this.z/=N.z,this.w/=N.w,this}divideScalar(N){return this.multiplyScalar(1/N)}setAxisAngleFromQuaternion(N){this.w=2*Math.acos(N.w);let E=Math.sqrt(1-N.w*N.w);if(E<0.0001)this.x=1,this.y=0,this.z=0;else this.x=N.x/E,this.y=N.y/E,this.z=N.z/E;return this}setAxisAngleFromRotationMatrix(N){let E,U,H,O,L=0.01,I=0.1,D=N.elements,f=D[0],W=D[4],Z=D[8],J=D[1],$=D[5],R=D[9],M=D[2],C=D[6],Y=D[10];if(Math.abs(W-J)<0.01&&Math.abs(Z-M)<0.01&&Math.abs(R-C)<0.01){if(Math.abs(W+J)<0.1&&Math.abs(Z+M)<0.1&&Math.abs(R+C)<0.1&&Math.abs(f+$+Y-3)<0.1)return this.set(1,0,0,0),this;E=Math.PI;let w=(f+1)/2,B=($+1)/2,K=(Y+1)/2,q=(W+J)/4,F=(Z+M)/4,_=(R+C)/4;if(w>B&&w>K)if(w<0.01)U=0,H=0.707106781,O=0.707106781;else U=Math.sqrt(w),H=q/U,O=F/U;else if(B>K)if(B<0.01)U=0.707106781,H=0,O=0.707106781;else H=Math.sqrt(B),U=q/H,O=_/H;else if(K<0.01)U=0.707106781,H=0.707106781,O=0;else O=Math.sqrt(K),U=F/O,H=_/O;return this.set(U,H,O,E),this}let Q=Math.sqrt((C-R)*(C-R)+(Z-M)*(Z-M)+(J-W)*(J-W));if(Math.abs(Q)<0.001)Q=1;return this.x=(C-R)/Q,this.y=(Z-M)/Q,this.z=(J-W)/Q,this.w=Math.acos((f+$+Y-1)/2),this}setFromMatrixPosition(N){let E=N.elements;return this.x=E[12],this.y=E[13],this.z=E[14],this.w=E[15],this}min(N){return this.x=Math.min(this.x,N.x),this.y=Math.min(this.y,N.y),this.z=Math.min(this.z,N.z),this.w=Math.min(this.w,N.w),this}max(N){return this.x=Math.max(this.x,N.x),this.y=Math.max(this.y,N.y),this.z=Math.max(this.z,N.z),this.w=Math.max(this.w,N.w),this}clamp(N,E){return this.x=h0(this.x,N.x,E.x),this.y=h0(this.y,N.y,E.y),this.z=h0(this.z,N.z,E.z),this.w=h0(this.w,N.w,E.w),this}clampScalar(N,E){return this.x=h0(this.x,N,E),this.y=h0(this.y,N,E),this.z=h0(this.z,N,E),this.w=h0(this.w,N,E),this}clampLength(N,E){let U=this.length();return this.divideScalar(U||1).multiplyScalar(h0(U,N,E))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(N){return this.x*N.x+this.y*N.y+this.z*N.z+this.w*N.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(N){return this.normalize().multiplyScalar(N)}lerp(N,E){return this.x+=(N.x-this.x)*E,this.y+=(N.y-this.y)*E,this.z+=(N.z-this.z)*E,this.w+=(N.w-this.w)*E,this}lerpVectors(N,E,U){return this.x=N.x+(E.x-N.x)*U,this.y=N.y+(E.y-N.y)*U,this.z=N.z+(E.z-N.z)*U,this.w=N.w+(E.w-N.w)*U,this}equals(N){return N.x===this.x&&N.y===this.y&&N.z===this.z&&N.w===this.w}fromArray(N,E=0){return this.x=N[E],this.y=N[E+1],this.z=N[E+2],this.w=N[E+3],this}toArray(N=[],E=0){return N[E]=this.x,N[E+1]=this.y,N[E+2]=this.z,N[E+3]=this.w,N}fromBufferAttribute(N,E){return this.x=N.getX(E),this.y=N.getY(E),this.z=N.getZ(E),this.w=N.getW(E),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mH extends i3{constructor(N=1,E=1,U={}){super();U=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$3,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},U),this.isRenderTarget=!0,this.width=N,this.height=E,this.depth=U.depth,this.scissor=new l0(0,0,N,E),this.scissorTest=!1,this.viewport=new l0(0,0,N,E),this.textures=[];let H={width:N,height:E,depth:U.depth},O=new E3(H),L=U.count;for(let I=0;I<L;I++)this.textures[I]=O.clone(),this.textures[I].isRenderTargetTexture=!0,this.textures[I].renderTarget=this;this._setTextureOptions(U),this.depthBuffer=U.depthBuffer,this.stencilBuffer=U.stencilBuffer,this.resolveColorBuffer=U.resolveColorBuffer,this.resolveDepthBuffer=U.resolveDepthBuffer,this.resolveStencilBuffer=U.resolveStencilBuffer,this.storeMultisampledColorBuffer=U.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=U.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=U.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=U.depthTexture,this.samples=U.samples,this.multiview=U.multiview,this.useArrayDepthTexture=U.useArrayDepthTexture}_setTextureOptions(N={}){let E={minFilter:$3,generateMipmaps:!1,flipY:!1,internalFormat:null};if(N.mapping!==void 0)E.mapping=N.mapping;if(N.wrapS!==void 0)E.wrapS=N.wrapS;if(N.wrapT!==void 0)E.wrapT=N.wrapT;if(N.wrapR!==void 0)E.wrapR=N.wrapR;if(N.magFilter!==void 0)E.magFilter=N.magFilter;if(N.minFilter!==void 0)E.minFilter=N.minFilter;if(N.format!==void 0)E.format=N.format;if(N.type!==void 0)E.type=N.type;if(N.anisotropy!==void 0)E.anisotropy=N.anisotropy;if(N.colorSpace!==void 0)E.colorSpace=N.colorSpace;if(N.flipY!==void 0)E.flipY=N.flipY;if(N.generateMipmaps!==void 0)E.generateMipmaps=N.generateMipmaps;if(N.mipmapsAutoUpdate!==void 0)E.mipmapsAutoUpdate=N.mipmapsAutoUpdate;if(N.internalFormat!==void 0)E.internalFormat=N.internalFormat;for(let U=0;U<this.textures.length;U++)this.textures[U].setValues(E)}get texture(){return this.textures[0]}set texture(N){this.textures[0]=N}set depthTexture(N){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(N!==null&&N.renderTarget===null)N.renderTarget=this;this._depthTexture=N}get depthTexture(){return this._depthTexture}setSize(N,E,U=1){if(this.width!==N||this.height!==E||this.depth!==U){this.width=N,this.height=E,this.depth=U;for(let H=0,O=this.textures.length;H<O;H++)if(this.textures[H].image.width=N,this.textures[H].image.height=E,this.textures[H].image.depth=U,this.textures[H].isData3DTexture!==!0)this.textures[H].isArrayTexture=this.textures[H].image.depth>1;this.dispose()}this.viewport.set(0,0,N,E),this.scissor.set(0,0,N,E)}clone(){return new this.constructor().copy(this)}copy(N){this.width=N.width,this.height=N.height,this.depth=N.depth,this.scissor.copy(N.scissor),this.scissorTest=N.scissorTest,this.viewport.copy(N.viewport),this.textures.length=0;for(let E=0,U=N.textures.length;E<U;E++){this.textures[E]=N.textures[E].clone(),this.textures[E].isRenderTargetTexture=!0,this.textures[E].renderTarget=this;let H=Object.assign({},N.textures[E].image);this.textures[E].source=new m1(H)}if(this.depthBuffer=N.depthBuffer,this.stencilBuffer=N.stencilBuffer,this.resolveColorBuffer=N.resolveColorBuffer,this.resolveDepthBuffer=N.resolveDepthBuffer,this.resolveStencilBuffer=N.resolveStencilBuffer,this.storeMultisampledColorBuffer=N.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=N.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=N.storeMultisampledStencilBuffer,N.depthTexture!==null)if(N.depthTexture.renderTarget===N){let E=N.depthTexture.clone();E.renderTarget=null,this.depthTexture=E}else this.depthTexture=N.depthTexture;return this.samples=N.samples,this.multiview=N.multiview,this.useArrayDepthTexture=N.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class r3 extends mH{constructor(N=1,E=1,U={}){super(N,E,U);this.isWebGLRenderTarget=!0}}class jU extends E3{constructor(N=null,E=1,U=1,H=1){super(null);this.isDataArrayTexture=!0,this.image={data:N,width:E,height:U,depth:H},this.magFilter=L3,this.minFilter=L3,this.wrapR=s3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(N){return super.copy(N),this.wrapR=N.wrapR,this}addLayerUpdate(N){this.layerUpdates.add(N)}clearLayerUpdates(){this.layerUpdates.clear()}}class oH extends E3{constructor(N=null,E=1,U=1,H=1){super(null);this.isData3DTexture=!0,this.image={data:N,width:E,height:U,depth:H},this.magFilter=L3,this.minFilter=L3,this.wrapR=s3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(N){return super.copy(N),this.wrapR=N.wrapR,this}}class C0{static{this.prototype.isMatrix4=!0}constructor(N,E,U,H,O,L,I,D,f,W,Z,J,$,R,M,C){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],N!==void 0)this.set(N,E,U,H,O,L,I,D,f,W,Z,J,$,R,M,C)}set(N,E,U,H,O,L,I,D,f,W,Z,J,$,R,M,C){let Y=this.elements;return Y[0]=N,Y[4]=E,Y[8]=U,Y[12]=H,Y[1]=O,Y[5]=L,Y[9]=I,Y[13]=D,Y[2]=f,Y[6]=W,Y[10]=Z,Y[14]=J,Y[3]=$,Y[7]=R,Y[11]=M,Y[15]=C,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new C0().fromArray(this.elements)}copy(N){let E=this.elements,U=N.elements;return E[0]=U[0],E[1]=U[1],E[2]=U[2],E[3]=U[3],E[4]=U[4],E[5]=U[5],E[6]=U[6],E[7]=U[7],E[8]=U[8],E[9]=U[9],E[10]=U[10],E[11]=U[11],E[12]=U[12],E[13]=U[13],E[14]=U[14],E[15]=U[15],this}copyPosition(N){let E=this.elements,U=N.elements;return E[12]=U[12],E[13]=U[13],E[14]=U[14],this}setFromMatrix3(N){let E=N.elements;return this.set(E[0],E[3],E[6],0,E[1],E[4],E[7],0,E[2],E[5],E[8],0,0,0,0,1),this}extractBasis(N,E,U){if(this.determinantAffine()===0)return N.set(1,0,0),E.set(0,1,0),U.set(0,0,1),this;return N.setFromMatrixColumn(this,0),E.setFromMatrixColumn(this,1),U.setFromMatrixColumn(this,2),this}makeBasis(N,E,U){return this.set(N.x,E.x,U.x,0,N.y,E.y,U.y,0,N.z,E.z,U.z,0,0,0,0,1),this}extractRotation(N){if(N.determinantAffine()===0)return this.identity();let E=this.elements,U=N.elements,H=1/zE.setFromMatrixColumn(N,0).length(),O=1/zE.setFromMatrixColumn(N,1).length(),L=1/zE.setFromMatrixColumn(N,2).length();return E[0]=U[0]*H,E[1]=U[1]*H,E[2]=U[2]*H,E[3]=0,E[4]=U[4]*O,E[5]=U[5]*O,E[6]=U[6]*O,E[7]=0,E[8]=U[8]*L,E[9]=U[9]*L,E[10]=U[10]*L,E[11]=0,E[12]=0,E[13]=0,E[14]=0,E[15]=1,this}makeRotationFromEuler(N){let E=this.elements,U=N.x,H=N.y,O=N.z,L=Math.cos(U),I=Math.sin(U),D=Math.cos(H),f=Math.sin(H),W=Math.cos(O),Z=Math.sin(O);if(N.order==="XYZ"){let J=L*W,$=L*Z,R=I*W,M=I*Z;E[0]=D*W,E[4]=-D*Z,E[8]=f,E[1]=$+R*f,E[5]=J-M*f,E[9]=-I*D,E[2]=M-J*f,E[6]=R+$*f,E[10]=L*D}else if(N.order==="YXZ"){let J=D*W,$=D*Z,R=f*W,M=f*Z;E[0]=J+M*I,E[4]=R*I-$,E[8]=L*f,E[1]=L*Z,E[5]=L*W,E[9]=-I,E[2]=$*I-R,E[6]=M+J*I,E[10]=L*D}else if(N.order==="ZXY"){let J=D*W,$=D*Z,R=f*W,M=f*Z;E[0]=J-M*I,E[4]=-L*Z,E[8]=R+$*I,E[1]=$+R*I,E[5]=L*W,E[9]=M-J*I,E[2]=-L*f,E[6]=I,E[10]=L*D}else if(N.order==="ZYX"){let J=L*W,$=L*Z,R=I*W,M=I*Z;E[0]=D*W,E[4]=R*f-$,E[8]=J*f+M,E[1]=D*Z,E[5]=M*f+J,E[9]=$*f-R,E[2]=-f,E[6]=I*D,E[10]=L*D}else if(N.order==="YZX"){let J=L*D,$=L*f,R=I*D,M=I*f;E[0]=D*W,E[4]=M-J*Z,E[8]=R*Z+$,E[1]=Z,E[5]=L*W,E[9]=-I*W,E[2]=-f*W,E[6]=$*Z+R,E[10]=J-M*Z}else if(N.order==="XZY"){let J=L*D,$=L*f,R=I*D,M=I*f;E[0]=D*W,E[4]=-Z,E[8]=f*W,E[1]=J*Z+M,E[5]=L*W,E[9]=$*Z-R,E[2]=R*Z-$,E[6]=I*W,E[10]=M*Z+J}return E[3]=0,E[7]=0,E[11]=0,E[12]=0,E[13]=0,E[14]=0,E[15]=1,this}makeRotationFromQuaternion(N){return this.compose(xf,N,yf)}lookAt(N,E,U){let H=this.elements;if(KN.subVectors(N,E),KN.lengthSq()===0)KN.z=1;if(KN.normalize(),C1.crossVectors(U,KN),C1.lengthSq()===0){if(Math.abs(U.z)===1)KN.x+=0.0001;else KN.z+=0.0001;KN.normalize(),C1.crossVectors(U,KN)}return C1.normalize(),k9.crossVectors(KN,C1),H[0]=C1.x,H[4]=k9.x,H[8]=KN.x,H[1]=C1.y,H[5]=k9.y,H[9]=KN.y,H[2]=C1.z,H[6]=k9.z,H[10]=KN.z,this}multiply(N){return this.multiplyMatrices(this,N)}premultiply(N){return this.multiplyMatrices(N,this)}multiplyMatrices(N,E){let U=N.elements,H=E.elements,O=this.elements,L=U[0],I=U[4],D=U[8],f=U[12],W=U[1],Z=U[5],J=U[9],$=U[13],R=U[2],M=U[6],C=U[10],Y=U[14],Q=U[3],w=U[7],B=U[11],K=U[15],q=H[0],F=H[4],_=H[8],X=H[12],S=H[1],p=H[5],T=H[9],b=H[13],t=H[2],A=H[6],l=H[10],r=H[14],d=H[3],n=H[7],c=H[11],m=H[15];return O[0]=L*q+I*S+D*t+f*d,O[4]=L*F+I*p+D*A+f*n,O[8]=L*_+I*T+D*l+f*c,O[12]=L*X+I*b+D*r+f*m,O[1]=W*q+Z*S+J*t+$*d,O[5]=W*F+Z*p+J*A+$*n,O[9]=W*_+Z*T+J*l+$*c,O[13]=W*X+Z*b+J*r+$*m,O[2]=R*q+M*S+C*t+Y*d,O[6]=R*F+M*p+C*A+Y*n,O[10]=R*_+M*T+C*l+Y*c,O[14]=R*X+M*b+C*r+Y*m,O[3]=Q*q+w*S+B*t+K*d,O[7]=Q*F+w*p+B*A+K*n,O[11]=Q*_+w*T+B*l+K*c,O[15]=Q*X+w*b+B*r+K*m,this}multiplyScalar(N){let E=this.elements;return E[0]*=N,E[4]*=N,E[8]*=N,E[12]*=N,E[1]*=N,E[5]*=N,E[9]*=N,E[13]*=N,E[2]*=N,E[6]*=N,E[10]*=N,E[14]*=N,E[3]*=N,E[7]*=N,E[11]*=N,E[15]*=N,this}determinant(){let N=this.elements,E=N[0],U=N[4],H=N[8],O=N[12],L=N[1],I=N[5],D=N[9],f=N[13],W=N[2],Z=N[6],J=N[10],$=N[14],R=N[3],M=N[7],C=N[11],Y=N[15],Q=D*$-f*J,w=I*$-f*Z,B=I*J-D*Z,K=L*$-f*W,q=L*J-D*W,F=L*Z-I*W;return E*(M*Q-C*w+Y*B)-U*(R*Q-C*K+Y*q)+H*(R*w-M*K+Y*F)-O*(R*B-M*q+C*F)}determinantAffine(){let N=this.elements,E=N[0],U=N[4],H=N[8],O=N[1],L=N[5],I=N[9],D=N[2],f=N[6],W=N[10];return E*(L*W-I*f)-U*(O*W-I*D)+H*(O*f-L*D)}transpose(){let N=this.elements,E;return E=N[1],N[1]=N[4],N[4]=E,E=N[2],N[2]=N[8],N[8]=E,E=N[6],N[6]=N[9],N[9]=E,E=N[3],N[3]=N[12],N[12]=E,E=N[7],N[7]=N[13],N[13]=E,E=N[11],N[11]=N[14],N[14]=E,this}setPosition(N,E,U){let H=this.elements;if(N.isVector3)H[12]=N.x,H[13]=N.y,H[14]=N.z;else H[12]=N,H[13]=E,H[14]=U;return this}invert(){let N=this.elements,E=N[0],U=N[1],H=N[2],O=N[3],L=N[4],I=N[5],D=N[6],f=N[7],W=N[8],Z=N[9],J=N[10],$=N[11],R=N[12],M=N[13],C=N[14],Y=N[15],Q=E*I-U*L,w=E*D-H*L,B=E*f-O*L,K=U*D-H*I,q=U*f-O*I,F=H*f-O*D,_=W*M-Z*R,X=W*C-J*R,S=W*Y-$*R,p=Z*C-J*M,T=Z*Y-$*M,b=J*Y-$*C,t=Q*b-w*T+B*p+K*S-q*X+F*_;if(t===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/t;return N[0]=(I*b-D*T+f*p)*A,N[1]=(H*T-U*b-O*p)*A,N[2]=(M*F-C*q+Y*K)*A,N[3]=(J*q-Z*F-$*K)*A,N[4]=(D*S-L*b-f*X)*A,N[5]=(E*b-H*S+O*X)*A,N[6]=(C*B-R*F-Y*w)*A,N[7]=(W*F-J*B+$*w)*A,N[8]=(L*T-I*S+f*_)*A,N[9]=(U*S-E*T-O*_)*A,N[10]=(R*q-M*B+Y*Q)*A,N[11]=(Z*B-W*q-$*Q)*A,N[12]=(I*X-L*p-D*_)*A,N[13]=(E*p-U*X+H*_)*A,N[14]=(M*w-R*K-C*Q)*A,N[15]=(W*K-Z*w+J*Q)*A,this}scale(N){let E=this.elements,U=N.x,H=N.y,O=N.z;return E[0]*=U,E[4]*=H,E[8]*=O,E[1]*=U,E[5]*=H,E[9]*=O,E[2]*=U,E[6]*=H,E[10]*=O,E[3]*=U,E[7]*=H,E[11]*=O,this}getMaxScaleOnAxis(){let N=this.elements,E=N[0]*N[0]+N[1]*N[1]+N[2]*N[2],U=N[4]*N[4]+N[5]*N[5]+N[6]*N[6],H=N[8]*N[8]+N[9]*N[9]+N[10]*N[10];return Math.sqrt(Math.max(E,U,H))}makeTranslation(N,E,U){if(N.isVector3)this.set(1,0,0,N.x,0,1,0,N.y,0,0,1,N.z,0,0,0,1);else this.set(1,0,0,N,0,1,0,E,0,0,1,U,0,0,0,1);return this}makeRotationX(N){let E=Math.cos(N),U=Math.sin(N);return this.set(1,0,0,0,0,E,-U,0,0,U,E,0,0,0,0,1),this}makeRotationY(N){let E=Math.cos(N),U=Math.sin(N);return this.set(E,0,U,0,0,1,0,0,-U,0,E,0,0,0,0,1),this}makeRotationZ(N){let E=Math.cos(N),U=Math.sin(N);return this.set(E,-U,0,0,U,E,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(N,E){let U=Math.cos(E),H=Math.sin(E),O=1-U,L=N.x,I=N.y,D=N.z,f=O*L,W=O*I;return this.set(f*L+U,f*I-H*D,f*D+H*I,0,f*I+H*D,W*I+U,W*D-H*L,0,f*D-H*I,W*D+H*L,O*D*D+U,0,0,0,0,1),this}makeScale(N,E,U){return this.set(N,0,0,0,0,E,0,0,0,0,U,0,0,0,0,1),this}makeShear(N,E,U,H,O,L){return this.set(1,U,O,0,N,1,L,0,E,H,1,0,0,0,0,1),this}compose(N,E,U){let H=this.elements,O=E._x,L=E._y,I=E._z,D=E._w,f=O+O,W=L+L,Z=I+I,J=O*f,$=O*W,R=O*Z,M=L*W,C=L*Z,Y=I*Z,Q=D*f,w=D*W,B=D*Z,K=U.x,q=U.y,F=U.z;return H[0]=(1-(M+Y))*K,H[1]=($+B)*K,H[2]=(R-w)*K,H[3]=0,H[4]=($-B)*q,H[5]=(1-(J+Y))*q,H[6]=(C+Q)*q,H[7]=0,H[8]=(R+w)*F,H[9]=(C-Q)*F,H[10]=(1-(J+M))*F,H[11]=0,H[12]=N.x,H[13]=N.y,H[14]=N.z,H[15]=1,this}decompose(N,E,U){let H=this.elements;N.x=H[12],N.y=H[13],N.z=H[14];let O=this.determinantAffine();if(O===0)return U.set(1,1,1),E.identity(),this;let L=zE.set(H[0],H[1],H[2]).length(),I=zE.set(H[4],H[5],H[6]).length(),D=zE.set(H[8],H[9],H[10]).length();if(O<0)L=-L;dN.copy(this);let f=1/L,W=1/I,Z=1/D;return dN.elements[0]*=f,dN.elements[1]*=f,dN.elements[2]*=f,dN.elements[4]*=W,dN.elements[5]*=W,dN.elements[6]*=W,dN.elements[8]*=Z,dN.elements[9]*=Z,dN.elements[10]*=Z,E.setFromRotationMatrix(dN),U.x=L,U.y=I,U.z=D,this}makePerspective(N,E,U,H,O,L,I=l3,D=!1){let f=this.elements,W=2*O/(E-N),Z=2*O/(U-H),J=(E+N)/(E-N),$=(U+H)/(U-H),R,M;if(D)R=O/(L-O),M=L*O/(L-O);else if(I===l3)R=-(L+O)/(L-O),M=-2*L*O/(L-O);else if(I===N1)R=-L/(L-O),M=-L*O/(L-O);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+I);return f[0]=W,f[4]=0,f[8]=J,f[12]=0,f[1]=0,f[5]=Z,f[9]=$,f[13]=0,f[2]=0,f[6]=0,f[10]=R,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(N,E,U,H,O,L,I=l3,D=!1){let f=this.elements,W=2/(E-N),Z=2/(U-H),J=-(E+N)/(E-N),$=-(U+H)/(U-H),R,M;if(D)R=1/(L-O),M=L/(L-O);else if(I===l3)R=-2/(L-O),M=-(L+O)/(L-O);else if(I===N1)R=-1/(L-O),M=-O/(L-O);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+I);return f[0]=W,f[4]=0,f[8]=0,f[12]=J,f[1]=0,f[5]=Z,f[9]=0,f[13]=$,f[2]=0,f[6]=0,f[10]=R,f[14]=M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(N){let E=this.elements,U=N.elements;for(let H=0;H<16;H++)if(E[H]!==U[H])return!1;return!0}fromArray(N,E=0){for(let U=0;U<16;U++)this.elements[U]=N[U+E];return this}toArray(N=[],E=0){let U=this.elements;return N[E]=U[0],N[E+1]=U[1],N[E+2]=U[2],N[E+3]=U[3],N[E+4]=U[4],N[E+5]=U[5],N[E+6]=U[6],N[E+7]=U[7],N[E+8]=U[8],N[E+9]=U[9],N[E+10]=U[10],N[E+11]=U[11],N[E+12]=U[12],N[E+13]=U[13],N[E+14]=U[14],N[E+15]=U[15],N}}var zE=new z,dN=new C0,xf=new z(0,0,0),yf=new z(1,1,1),C1=new z,k9=new z,KN=new z;var E6=new C0,U6=new v3;class FN{constructor(N=0,E=0,U=0,H=FN.DEFAULT_ORDER){this.isEuler=!0,this._x=N,this._y=E,this._z=U,this._order=H}get x(){return this._x}set x(N){this._x=N,this._onChangeCallback()}get y(){return this._y}set y(N){this._y=N,this._onChangeCallback()}get z(){return this._z}set z(N){this._z=N,this._onChangeCallback()}get order(){return this._order}set order(N){this._order=N,this._onChangeCallback()}set(N,E,U,H=this._order){return this._x=N,this._y=E,this._z=U,this._order=H,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(N){return this._x=N._x,this._y=N._y,this._z=N._z,this._order=N._order,this._onChangeCallback(),this}setFromRotationMatrix(N,E=this._order,U=!0){let H=N.elements,O=H[0],L=H[4],I=H[8],D=H[1],f=H[5],W=H[9],Z=H[2],J=H[6],$=H[10];switch(E){case"XYZ":if(this._y=Math.asin(h0(I,-1,1)),Math.abs(I)<0.9999999)this._x=Math.atan2(-W,$),this._z=Math.atan2(-L,O);else this._x=Math.atan2(J,f),this._z=0;break;case"YXZ":if(this._x=Math.asin(-h0(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(I,$),this._z=Math.atan2(D,f);else this._y=Math.atan2(-Z,O),this._z=0;break;case"ZXY":if(this._x=Math.asin(h0(J,-1,1)),Math.abs(J)<0.9999999)this._y=Math.atan2(-Z,$),this._z=Math.atan2(-L,f);else this._y=0,this._z=Math.atan2(D,O);break;case"ZYX":if(this._y=Math.asin(-h0(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(J,$),this._z=Math.atan2(D,O);else this._x=0,this._z=Math.atan2(-L,f);break;case"YZX":if(this._z=Math.asin(h0(D,-1,1)),Math.abs(D)<0.9999999)this._x=Math.atan2(-W,f),this._y=Math.atan2(-Z,O);else this._x=0,this._y=Math.atan2(I,$);break;case"XZY":if(this._z=Math.asin(-h0(L,-1,1)),Math.abs(L)<0.9999999)this._x=Math.atan2(J,f),this._y=Math.atan2(I,O);else this._x=Math.atan2(-W,$),this._y=0;break;default:W0("Euler: .setFromRotationMatrix() encountered an unknown order: "+E)}if(this._order=E,U===!0)this._onChangeCallback();return this}setFromQuaternion(N,E,U){return E6.makeRotationFromQuaternion(N),this.setFromRotationMatrix(E6,E,U)}setFromVector3(N,E=this._order){return this.set(N.x,N.y,N.z,E)}reorder(N){return U6.setFromEuler(this),this.setFromQuaternion(U6,N)}equals(N){return N._x===this._x&&N._y===this._y&&N._z===this._z&&N._order===this._order}fromArray(N){if(this._x=N[0],this._y=N[1],this._z=N[2],N[3]!==void 0)this._order=N[3];return this._onChangeCallback(),this}toArray(N=[],E=0){return N[E]=this._x,N[E+1]=this._y,N[E+2]=this._z,N[E+3]=this._order,N}_onChange(N){return this._onChangeCallback=N,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}FN.DEFAULT_ORDER="XYZ";class o1{constructor(){this.mask=1}set(N){this.mask=(1<<N|0)>>>0}enable(N){this.mask|=1<<N|0}enableAll(){this.mask=-1}toggle(N){this.mask^=1<<N|0}disable(N){this.mask&=~(1<<N|0)}disableAll(){this.mask=0}test(N){return(this.mask&N.mask)!==0}isEnabled(N){return(this.mask&(1<<N|0))!==0}}var bf=0,H6=new z,BE=new v3,U1=new C0,T9=new z,xU=new z,cf=new z,pf=new v3,O6=new z(1,0,0),L6=new z(0,1,0),I6=new z(0,0,1),D6={type:"added"},gf={type:"removed"},_E={type:"childadded",child:null},sH={type:"childremoved",child:null};class p0 extends i3{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=A3(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=p0.DEFAULT_UP.clone();let N=new z,E=new FN,U=new v3,H=new z(1,1,1);function O(){U.setFromEuler(E,!1)}function L(){E.setFromQuaternion(U,void 0,!1)}E._onChange(O),U._onChange(L),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:N},rotation:{configurable:!0,enumerable:!0,value:E},quaternion:{configurable:!0,enumerable:!0,value:U},scale:{configurable:!0,enumerable:!0,value:H},modelViewMatrix:{value:new C0},normalMatrix:{value:new _0}}),this.matrix=new C0,this.matrixWorld=new C0,this.matrixAutoUpdate=p0.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=p0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new o1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(N){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(N),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(N){return this.quaternion.premultiply(N),this}setRotationFromAxisAngle(N,E){this.quaternion.setFromAxisAngle(N,E)}setRotationFromEuler(N){this.quaternion.setFromEuler(N,!0)}setRotationFromMatrix(N){this.quaternion.setFromRotationMatrix(N)}setRotationFromQuaternion(N){this.quaternion.copy(N)}rotateOnAxis(N,E){return BE.setFromAxisAngle(N,E),this.quaternion.multiply(BE),this}rotateOnWorldAxis(N,E){return BE.setFromAxisAngle(N,E),this.quaternion.premultiply(BE),this}rotateX(N){return this.rotateOnAxis(O6,N)}rotateY(N){return this.rotateOnAxis(L6,N)}rotateZ(N){return this.rotateOnAxis(I6,N)}translateOnAxis(N,E){return H6.copy(N).applyQuaternion(this.quaternion),this.position.add(H6.multiplyScalar(E)),this}translateX(N){return this.translateOnAxis(O6,N)}translateY(N){return this.translateOnAxis(L6,N)}translateZ(N){return this.translateOnAxis(I6,N)}localToWorld(N){return this.updateWorldMatrix(!0,!1),N.applyMatrix4(this.matrixWorld)}worldToLocal(N){return this.updateWorldMatrix(!0,!1),N.applyMatrix4(U1.copy(this.matrixWorld).invert())}lookAt(N,E,U){if(N.isVector3)T9.copy(N);else T9.set(N,E,U);let H=this.parent;if(this.updateWorldMatrix(!0,!1),xU.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)U1.lookAt(xU,T9,this.up);else U1.lookAt(T9,xU,this.up);if(this.quaternion.setFromRotationMatrix(U1),H)U1.extractRotation(H.matrixWorld),BE.setFromRotationMatrix(U1),this.quaternion.premultiply(BE.invert())}add(N){if(arguments.length>1){for(let E=0;E<arguments.length;E++)this.add(arguments[E]);return this}if(N===this)return w0("Object3D.add: object can't be added as a child of itself.",N),this;if(N&&N.isObject3D)N.removeFromParent(),N.parent=this,this.children.push(N),N.dispatchEvent(D6),_E.child=N,this.dispatchEvent(_E),_E.child=null;else w0("Object3D.add: object not an instance of THREE.Object3D.",N);return this}remove(N){if(arguments.length>1){for(let U=0;U<arguments.length;U++)this.remove(arguments[U]);return this}let E=this.children.indexOf(N);if(E!==-1)N.parent=null,this.children.splice(E,1),N.dispatchEvent(gf),sH.child=N,this.dispatchEvent(sH),sH.child=null;return this}removeFromParent(){let N=this.parent;if(N!==null)N.remove(this);return this}clear(){return this.remove(...this.children)}attach(N){if(this.updateWorldMatrix(!0,!1),U1.copy(this.matrixWorld).invert(),N.parent!==null)N.parent.updateWorldMatrix(!0,!1),U1.multiply(N.parent.matrixWorld);return N.applyMatrix4(U1),N.removeFromParent(),N.parent=this,this.children.push(N),N.updateWorldMatrix(!1,!0),N.dispatchEvent(D6),_E.child=N,this.dispatchEvent(_E),_E.child=null,this}getObjectById(N){return this.getObjectByProperty("id",N)}getObjectByName(N){return this.getObjectByProperty("name",N)}getObjectByProperty(N,E){if(this[N]===E)return this;for(let U=0,H=this.children.length;U<H;U++){let L=this.children[U].getObjectByProperty(N,E);if(L!==void 0)return L}return}getObjectsByProperty(N,E,U=[]){if(this[N]===E)U.push(this);let H=this.children;for(let O=0,L=H.length;O<L;O++)H[O].getObjectsByProperty(N,E,U);return U}getWorldPosition(N){return this.updateWorldMatrix(!0,!1),N.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(N){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xU,N,cf),N}getWorldScale(N){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xU,pf,N),N}getWorldDirection(N){this.updateWorldMatrix(!0,!1);let E=this.matrixWorld.elements;return N.set(E[8],E[9],E[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(N){N(this);let E=this.children;for(let U=0,H=E.length;U<H;U++)E[U].traverse(N)}traverseVisible(N){if(this.visible===!1)return;N(this);let E=this.children;for(let U=0,H=E.length;U<H;U++)E[U].traverseVisible(N)}traverseAncestors(N){let E=this.parent;if(E!==null)N(E),E.traverseAncestors(N)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let N=this.pivot;if(N!==null){let{x:E,y:U,z:H}=N,O=this.matrix.elements;O[12]+=E-O[0]*E-O[4]*U-O[8]*H,O[13]+=U-O[1]*E-O[5]*U-O[9]*H,O[14]+=H-O[2]*E-O[6]*U-O[10]*H}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(N){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||N){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,N=!0}let E=this.children;for(let U=0,H=E.length;U<H;U++)E[U].updateMatrixWorld(N)}updateWorldMatrix(N,E,U=!1){let H=this.parent;if(N===!0&&H!==null)H.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||U){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,U=!0}if(E===!0){let O=this.children;for(let L=0,I=O.length;L<I;L++)O[L].updateWorldMatrix(!1,!0,U)}}toJSON(N){let E=N===void 0||typeof N==="string",U={};if(E)N={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},U.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let H={};if(H.uuid=this.uuid,H.type=this.type,H.name=this.name,H.castShadow=this.castShadow,H.receiveShadow=this.receiveShadow,H.visible=this.visible,H.frustumCulled=this.frustumCulled,H.renderOrder=this.renderOrder,H.static=this.static,H.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)H.userData=this.userData;if(H.layers=this.layers.mask,H.matrix=this.matrix.toArray(),H.up=this.up.toArray(),this.pivot!==null)H.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)H.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)H.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(H.type="InstancedMesh",H.count=this.count,H.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)H.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(H.type="BatchedMesh",H.perObjectFrustumCulled=this.perObjectFrustumCulled,H.sortObjects=this.sortObjects,H.drawRanges=this._drawRanges,H.reservedRanges=this._reservedRanges,H.geometryInfo=this._geometryInfo.map((I)=>({...I,boundingBox:I.boundingBox?I.boundingBox.toJSON():void 0,boundingSphere:I.boundingSphere?I.boundingSphere.toJSON():void 0})),H.instanceInfo=this._instanceInfo.map((I)=>({...I})),H.availableInstanceIds=this._availableInstanceIds.slice(),H.availableGeometryIds=this._availableGeometryIds.slice(),H.nextIndexStart=this._nextIndexStart,H.nextVertexStart=this._nextVertexStart,H.geometryCount=this._geometryCount,H.maxInstanceCount=this._maxInstanceCount,H.maxVertexCount=this._maxVertexCount,H.maxIndexCount=this._maxIndexCount,H.geometryInitialized=this._geometryInitialized,H.matricesTexture=this._matricesTexture.toJSON(N),H.indirectTexture=this._indirectTexture.toJSON(N),this._colorsTexture!==null)H.colorsTexture=this._colorsTexture.toJSON(N);if(this.boundingSphere!==null)H.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)H.boundingBox=this.boundingBox.toJSON()}function O(I,D){if(I[D.uuid]===void 0)I[D.uuid]=D.toJSON(N);return D.uuid}if(this.isScene){if(this.background){if(this.background.isColor)H.background=this.background.toJSON();else if(this.background.isTexture)H.background=this.background.toJSON(N).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)H.environment=this.environment.toJSON(N).uuid}else if(this.isMesh||this.isLine||this.isPoints){H.geometry=O(N.geometries,this.geometry);let I=this.geometry.parameters;if(I!==void 0&&I.shapes!==void 0){let D=I.shapes;if(Array.isArray(D))for(let f=0,W=D.length;f<W;f++){let Z=D[f];O(N.shapes,Z)}else O(N.shapes,D)}}if(this.isSkinnedMesh){if(H.bindMode=this.bindMode,H.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)O(N.skeletons,this.skeleton),H.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let I=[];for(let D=0,f=this.material.length;D<f;D++)I.push(O(N.materials,this.material[D]));H.material=I}else H.material=O(N.materials,this.material);if(this.children.length>0){H.children=[];for(let I=0;I<this.children.length;I++)H.children.push(this.children[I].toJSON(N).object)}if(this.animations.length>0){H.animations=[];for(let I=0;I<this.animations.length;I++){let D=this.animations[I];H.animations.push(O(N.animations,D))}}if(E){let I=L(N.geometries),D=L(N.materials),f=L(N.textures),W=L(N.images),Z=L(N.shapes),J=L(N.skeletons),$=L(N.animations),R=L(N.nodes);if(I.length>0)U.geometries=I;if(D.length>0)U.materials=D;if(f.length>0)U.textures=f;if(W.length>0)U.images=W;if(Z.length>0)U.shapes=Z;if(J.length>0)U.skeletons=J;if($.length>0)U.animations=$;if(R.length>0)U.nodes=R}return U.object=H,U;function L(I){let D=[];for(let f in I){let W=I[f];delete W.metadata,D.push(W)}return D}}clone(N){return new this.constructor().copy(this,N)}copy(N,E=!0){if(this.name=N.name,this.up.copy(N.up),this.position.copy(N.position),this.rotation.order=N.rotation.order,this.quaternion.copy(N.quaternion),this.scale.copy(N.scale),this.pivot=N.pivot!==null?N.pivot.clone():null,this.matrix.copy(N.matrix),this.matrixWorld.copy(N.matrixWorld),this.matrixAutoUpdate=N.matrixAutoUpdate,this.matrixWorldAutoUpdate=N.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=N.matrixWorldNeedsUpdate,this.layers.mask=N.layers.mask,this.visible=N.visible,this.castShadow=N.castShadow,this.receiveShadow=N.receiveShadow,this.frustumCulled=N.frustumCulled,this.renderOrder=N.renderOrder,this.static=N.static,this.animations=N.animations.slice(),this.userData=JSON.parse(JSON.stringify(N.userData)),E===!0)for(let U=0;U<N.children.length;U++){let H=N.children[U];this.add(H.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}p0.DEFAULT_UP=new z(0,1,0);p0.DEFAULT_MATRIX_AUTO_UPDATE=!0;p0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jN extends p0{constructor(){super();this.isGroup=!0,this.type="Group"}}var uf={type:"move"};class yU{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new jN,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new jN,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new jN,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(N){if(this._targetRay!==null)this._targetRay.dispatchEvent(N);if(this._grip!==null)this._grip.dispatchEvent(N);if(this._hand!==null)this._hand.dispatchEvent(N);return this}connect(N){if(N&&N.hand){let E=this._hand;if(E)for(let U of N.hand.values())this._getHandJoint(E,U)}return this.dispatchEvent({type:"connected",data:N}),this}disconnect(N){if(this.dispatchEvent({type:"disconnected",data:N}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(N,E,U){let H=null,O=null,L=null,I=this._targetRay,D=this._grip,f=this._hand;if(N&&E.session.visibilityState!=="visible-blurred"){if(f&&N.hand){L=!0;for(let M of N.hand.values()){let C=E.getJointPose(M,U),Y=this._getHandJoint(f,M);if(C!==null)Y.matrix.fromArray(C.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Y.jointRadius=C.radius;Y.visible=C!==null}let W=f.joints["index-finger-tip"],Z=f.joints["thumb-tip"],J=W.position.distanceTo(Z.position),$=0.02,R=0.005;if(f.inputState.pinching&&J>$+R)f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:N.handedness,target:this});else if(!f.inputState.pinching&&J<=$-R)f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:N.handedness,target:this})}else if(D!==null&&N.gripSpace){if(O=E.getPose(N.gripSpace,U),O!==null){if(D.matrix.fromArray(O.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,O.linearVelocity)D.hasLinearVelocity=!0,D.linearVelocity.copy(O.linearVelocity);else D.hasLinearVelocity=!1;if(O.angularVelocity)D.hasAngularVelocity=!0,D.angularVelocity.copy(O.angularVelocity);else D.hasAngularVelocity=!1;if(D.eventsEnabled)D.dispatchEvent({type:"gripUpdated",data:N,target:this})}}if(I!==null){if(H=E.getPose(N.targetRaySpace,U),H===null&&O!==null)H=O;if(H!==null){if(I.matrix.fromArray(H.transform.matrix),I.matrix.decompose(I.position,I.rotation,I.scale),I.matrixWorldNeedsUpdate=!0,H.linearVelocity)I.hasLinearVelocity=!0,I.linearVelocity.copy(H.linearVelocity);else I.hasLinearVelocity=!1;if(H.angularVelocity)I.hasAngularVelocity=!0,I.angularVelocity.copy(H.angularVelocity);else I.hasAngularVelocity=!1;this.dispatchEvent(uf)}}}if(I!==null)I.visible=H!==null;if(D!==null)D.visible=O!==null;if(f!==null)f.visible=L!==null;return this}_getHandJoint(N,E){if(N.joints[E.jointName]===void 0){let U=new jN;U.matrixAutoUpdate=!1,U.visible=!1,N.joints[E.jointName]=U,N.add(U)}return N.joints[E.jointName]}}var f6={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},S1={h:0,s:0,l:0},h9={h:0,s:0,l:0};function aH(N,E,U){if(U<0)U+=1;if(U>1)U-=1;if(U<0.16666666666666666)return N+(E-N)*6*U;if(U<0.5)return E;if(U<0.6666666666666666)return N+(E-N)*6*(0.6666666666666666-U);return N}class M0{constructor(N,E,U){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(N,E,U)}set(N,E,U){if(E===void 0&&U===void 0){let H=N;if(H&&H.isColor)this.copy(H);else if(typeof H==="number")this.setHex(H);else if(typeof H==="string")this.setStyle(H)}else this.setRGB(N,E,U);return this}setScalar(N){return this.r=N,this.g=N,this.b=N,this}setHex(N,E=Y3){return N=Math.floor(N),this.r=(N>>16&255)/255,this.g=(N>>8&255)/255,this.b=(N&255)/255,T0.colorSpaceToWorking(this,E),this}setRGB(N,E,U,H=T0.workingColorSpace){return this.r=N,this.g=E,this.b=U,T0.colorSpaceToWorking(this,H),this}setHSL(N,E,U,H=T0.workingColorSpace){if(N=A9(N,1),E=h0(E,0,1),U=h0(U,0,1),E===0)this.r=this.g=this.b=U;else{let O=U<=0.5?U*(1+E):U+E-U*E,L=2*U-O;this.r=aH(L,O,N+0.3333333333333333),this.g=aH(L,O,N),this.b=aH(L,O,N-0.3333333333333333)}return T0.colorSpaceToWorking(this,H),this}setStyle(N,E=Y3){function U(O){if(O===void 0)return;if(parseFloat(O)<1)W0("Color: Alpha component of "+N+" will be ignored.")}let H;if(H=/^(\w+)\(([^\)]*)\)/.exec(N)){let O,L=H[1],I=H[2];switch(L){case"rgb":case"rgba":if(O=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(I))return U(O[4]),this.setRGB(Math.min(255,parseInt(O[1],10))/255,Math.min(255,parseInt(O[2],10))/255,Math.min(255,parseInt(O[3],10))/255,E);if(O=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(I))return U(O[4]),this.setRGB(Math.min(100,parseInt(O[1],10))/100,Math.min(100,parseInt(O[2],10))/100,Math.min(100,parseInt(O[3],10))/100,E);break;case"hsl":case"hsla":if(O=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(I))return U(O[4]),this.setHSL(parseFloat(O[1])/360,parseFloat(O[2])/100,parseFloat(O[3])/100,E);break;default:W0("Color: Unknown color model "+N)}}else if(H=/^\#([A-Fa-f\d]+)$/.exec(N)){let O=H[1],L=O.length;if(L===3)return this.setRGB(parseInt(O.charAt(0),16)/15,parseInt(O.charAt(1),16)/15,parseInt(O.charAt(2),16)/15,E);else if(L===6)return this.setHex(parseInt(O,16),E);else W0("Color: Invalid hex color "+N)}else if(N&&N.length>0)return this.setColorName(N,E);return this}setColorName(N,E=Y3){let U=f6[N.toLowerCase()];if(U!==void 0)this.setHex(U,E);else W0("Color: Unknown color "+N);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(N){return this.r=N.r,this.g=N.g,this.b=N.b,this}copySRGBToLinear(N){return this.r=hN(N.r),this.g=hN(N.g),this.b=hN(N.b),this}copyLinearToSRGB(N){return this.r=n1(N.r),this.g=n1(N.g),this.b=n1(N.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(N=Y3){return T0.workingToColorSpace(e3.copy(this),N),Math.round(h0(e3.r*255,0,255))*65536+Math.round(h0(e3.g*255,0,255))*256+Math.round(h0(e3.b*255,0,255))}getHexString(N=Y3){return("000000"+this.getHex(N).toString(16)).slice(-6)}getHSL(N,E=T0.workingColorSpace){T0.workingToColorSpace(e3.copy(this),E);let{r:U,g:H,b:O}=e3,L=Math.max(U,H,O),I=Math.min(U,H,O),D,f,W=(I+L)/2;if(I===L)D=0,f=0;else{let Z=L-I;switch(f=W<=0.5?Z/(L+I):Z/(2-L-I),L){case U:D=(H-O)/Z+(H<O?6:0);break;case H:D=(O-U)/Z+2;break;case O:D=(U-H)/Z+4;break}D/=6}return N.h=D,N.s=f,N.l=W,N}getRGB(N,E=T0.workingColorSpace){return T0.workingToColorSpace(e3.copy(this),E),N.r=e3.r,N.g=e3.g,N.b=e3.b,N}getStyle(N=Y3){T0.workingToColorSpace(e3.copy(this),N);let{r:E,g:U,b:H}=e3;if(N!==Y3)return`color(${N} ${E.toFixed(3)} ${U.toFixed(3)} ${H.toFixed(3)})`;return`rgb(${Math.round(E*255)},${Math.round(U*255)},${Math.round(H*255)})`}offsetHSL(N,E,U){return this.getHSL(S1),this.setHSL(S1.h+N,S1.s+E,S1.l+U)}add(N){return this.r+=N.r,this.g+=N.g,this.b+=N.b,this}addColors(N,E){return this.r=N.r+E.r,this.g=N.g+E.g,this.b=N.b+E.b,this}addScalar(N){return this.r+=N,this.g+=N,this.b+=N,this}sub(N){return this.r=Math.max(0,this.r-N.r),this.g=Math.max(0,this.g-N.g),this.b=Math.max(0,this.b-N.b),this}multiply(N){return this.r*=N.r,this.g*=N.g,this.b*=N.b,this}multiplyScalar(N){return this.r*=N,this.g*=N,this.b*=N,this}lerp(N,E){return this.r+=(N.r-this.r)*E,this.g+=(N.g-this.g)*E,this.b+=(N.b-this.b)*E,this}lerpColors(N,E,U){return this.r=N.r+(E.r-N.r)*U,this.g=N.g+(E.g-N.g)*U,this.b=N.b+(E.b-N.b)*U,this}lerpHSL(N,E){this.getHSL(S1),N.getHSL(h9);let U=vE(S1.h,h9.h,E),H=vE(S1.s,h9.s,E),O=vE(S1.l,h9.l,E);return this.setHSL(U,H,O),this}setFromVector3(N){return this.r=N.x,this.g=N.y,this.b=N.z,this}applyMatrix3(N){let E=this.r,U=this.g,H=this.b,O=N.elements;return this.r=O[0]*E+O[3]*U+O[6]*H,this.g=O[1]*E+O[4]*U+O[7]*H,this.b=O[2]*E+O[5]*U+O[8]*H,this}equals(N){return N.r===this.r&&N.g===this.g&&N.b===this.b}fromArray(N,E=0){return this.r=N[E],this.g=N[E+1],this.b=N[E+2],this}toArray(N=[],E=0){return N[E]=this.r,N[E+1]=this.g,N[E+2]=this.b,N}fromBufferAttribute(N,E){return this.r=N.getX(E),this.g=N.getY(E),this.b=N.getZ(E),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var e3=new M0;M0.NAMES=f6;class d9 extends p0{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new FN,this.environmentIntensity=1,this.environmentRotation=new FN,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(N,E){if(super.copy(N,E),N.background!==null)this.background=N.background.clone();if(N.environment!==null)this.environment=N.environment.clone();if(N.fog!==null)this.fog=N.fog.clone();if(this.backgroundBlurriness=N.backgroundBlurriness,this.backgroundIntensity=N.backgroundIntensity,this.backgroundRotation.copy(N.backgroundRotation),this.environmentIntensity=N.environmentIntensity,this.environmentRotation.copy(N.environmentRotation),N.overrideMaterial!==null)this.overrideMaterial=N.overrideMaterial.clone();return this.matrixAutoUpdate=N.matrixAutoUpdate,this}toJSON(N){let E=super.toJSON(N);if(this.fog!==null)E.object.fog=this.fog.toJSON();return E.object.backgroundBlurriness=this.backgroundBlurriness,E.object.backgroundIntensity=this.backgroundIntensity,E.object.backgroundRotation=this.backgroundRotation.toArray(),E.object.environmentIntensity=this.environmentIntensity,E.object.environmentRotation=this.environmentRotation.toArray(),E}}var xN=new z,H1=new z,tH=new z,O1=new z,AE=new z,kE=new z,W6=new z,rH=new z,eH=new z,NO=new z,EO=new l0,UO=new l0,HO=new l0;class vN{constructor(N=new z,E=new z,U=new z){this.a=N,this.b=E,this.c=U}static getNormal(N,E,U,H){H.subVectors(U,E),xN.subVectors(N,E),H.cross(xN);let O=H.lengthSq();if(O>0)return H.multiplyScalar(1/Math.sqrt(O));return H.set(0,0,0)}static getBarycoord(N,E,U,H,O){xN.subVectors(H,E),H1.subVectors(U,E),tH.subVectors(N,E);let L=xN.dot(xN),I=xN.dot(H1),D=xN.dot(tH),f=H1.dot(H1),W=H1.dot(tH),Z=L*f-I*I;if(Z===0)return O.set(0,0,0),null;let J=1/Z,$=(f*D-I*W)*J,R=(L*W-I*D)*J;return O.set(1-$-R,R,$)}static containsPoint(N,E,U,H){if(this.getBarycoord(N,E,U,H,O1)===null)return!1;return O1.x>=0&&O1.y>=0&&O1.x+O1.y<=1}static getInterpolation(N,E,U,H,O,L,I,D){if(this.getBarycoord(N,E,U,H,O1)===null){if(D.x=0,D.y=0,"z"in D)D.z=0;if("w"in D)D.w=0;return null}return D.setScalar(0),D.addScaledVector(O,O1.x),D.addScaledVector(L,O1.y),D.addScaledVector(I,O1.z),D}static getInterpolatedAttribute(N,E,U,H,O,L){return EO.setScalar(0),UO.setScalar(0),HO.setScalar(0),EO.fromBufferAttribute(N,E),UO.fromBufferAttribute(N,U),HO.fromBufferAttribute(N,H),L.setScalar(0),L.addScaledVector(EO,O.x),L.addScaledVector(UO,O.y),L.addScaledVector(HO,O.z),L}static isFrontFacing(N,E,U,H){return xN.subVectors(U,E),H1.subVectors(N,E),xN.cross(H1).dot(H)<0}set(N,E,U){return this.a.copy(N),this.b.copy(E),this.c.copy(U),this}setFromPointsAndIndices(N,E,U,H){return this.a.copy(N[E]),this.b.copy(N[U]),this.c.copy(N[H]),this}setFromAttributeAndIndices(N,E,U,H){return this.a.fromBufferAttribute(N,E),this.b.fromBufferAttribute(N,U),this.c.fromBufferAttribute(N,H),this}clone(){return new this.constructor().copy(this)}copy(N){return this.a.copy(N.a),this.b.copy(N.b),this.c.copy(N.c),this}getArea(){return xN.subVectors(this.c,this.b),H1.subVectors(this.a,this.b),xN.cross(H1).length()*0.5}getMidpoint(N){return N.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(N){return vN.getNormal(this.a,this.b,this.c,N)}getPlane(N){return N.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(N,E){return vN.getBarycoord(N,this.a,this.b,this.c,E)}getInterpolation(N,E,U,H,O){return vN.getInterpolation(N,this.a,this.b,this.c,E,U,H,O)}containsPoint(N){return vN.containsPoint(N,this.a,this.b,this.c)}isFrontFacing(N){return vN.isFrontFacing(this.a,this.b,this.c,N)}intersectsBox(N){return N.intersectsTriangle(this)}closestPointToPoint(N,E){let U=this.a,H=this.b,O=this.c,L,I;AE.subVectors(H,U),kE.subVectors(O,U),rH.subVectors(N,U);let D=AE.dot(rH),f=kE.dot(rH);if(D<=0&&f<=0)return E.copy(U);eH.subVectors(N,H);let W=AE.dot(eH),Z=kE.dot(eH);if(W>=0&&Z<=W)return E.copy(H);let J=D*Z-W*f;if(J<=0&&D>=0&&W<=0)return L=D/(D-W),E.copy(U).addScaledVector(AE,L);NO.subVectors(N,O);let $=AE.dot(NO),R=kE.dot(NO);if(R>=0&&$<=R)return E.copy(O);let M=$*f-D*R;if(M<=0&&f>=0&&R<=0)return I=f/(f-R),E.copy(U).addScaledVector(kE,I);let C=W*R-$*Z;if(C<=0&&Z-W>=0&&$-R>=0)return W6.subVectors(O,H),I=(Z-W)/(Z-W+($-R)),E.copy(H).addScaledVector(W6,I);let Y=1/(C+M+J);return L=M*Y,I=J*Y,E.copy(U).addScaledVector(AE,L).addScaledVector(kE,I)}equals(N){return N.a.equals(this.a)&&N.b.equals(this.b)&&N.c.equals(this.c)}}class p3{constructor(N=new z(1/0,1/0,1/0),E=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=N,this.max=E}set(N,E){return this.min.copy(N),this.max.copy(E),this}setFromArray(N){this.makeEmpty();for(let E=0,U=N.length;E<U;E+=3)this.expandByPoint(yN.fromArray(N,E));return this}setFromBufferAttribute(N){this.makeEmpty();for(let E=0,U=N.count;E<U;E++)this.expandByPoint(yN.fromBufferAttribute(N,E));return this}setFromPoints(N){this.makeEmpty();for(let E=0,U=N.length;E<U;E++)this.expandByPoint(N[E]);return this}setFromCenterAndSize(N,E){let U=yN.copy(E).multiplyScalar(0.5);return this.min.copy(N).sub(U),this.max.copy(N).add(U),this}setFromObject(N,E=!1){return this.makeEmpty(),this.expandByObject(N,E)}clone(){return new this.constructor().copy(this)}copy(N){return this.min.copy(N.min),this.max.copy(N.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(N){return this.isEmpty()?N.set(0,0,0):N.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(N){return this.isEmpty()?N.set(0,0,0):N.subVectors(this.max,this.min)}expandByPoint(N){return this.min.min(N),this.max.max(N),this}expandByVector(N){return this.min.sub(N),this.max.add(N),this}expandByScalar(N){return this.min.addScalar(-N),this.max.addScalar(N),this}expandByObject(N,E=!1){N.updateWorldMatrix(!1,!1);let U=N.geometry;if(U!==void 0){let O=U.getAttribute("position");if(E===!0&&O!==void 0&&N.isInstancedMesh!==!0)for(let L=0,I=O.count;L<I;L++){if(N.isMesh===!0)N.getVertexPosition(L,yN);else yN.fromBufferAttribute(O,L);yN.applyMatrix4(N.matrixWorld),this.expandByPoint(yN)}else{if(N.boundingBox!==void 0){if(N.boundingBox===null)N.computeBoundingBox();j9.copy(N.boundingBox)}else{if(U.boundingBox===null)U.computeBoundingBox();j9.copy(U.boundingBox)}j9.applyMatrix4(N.matrixWorld),this.union(j9)}}let H=N.children;for(let O=0,L=H.length;O<L;O++)this.expandByObject(H[O],E);return this}containsPoint(N){return N.x>=this.min.x&&N.x<=this.max.x&&N.y>=this.min.y&&N.y<=this.max.y&&N.z>=this.min.z&&N.z<=this.max.z}containsBox(N){return this.min.x<=N.min.x&&N.max.x<=this.max.x&&this.min.y<=N.min.y&&N.max.y<=this.max.y&&this.min.z<=N.min.z&&N.max.z<=this.max.z}getParameter(N,E){return E.set((N.x-this.min.x)/(this.max.x-this.min.x),(N.y-this.min.y)/(this.max.y-this.min.y),(N.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(N){return N.max.x>=this.min.x&&N.min.x<=this.max.x&&N.max.y>=this.min.y&&N.min.y<=this.max.y&&N.max.z>=this.min.z&&N.min.z<=this.max.z}intersectsSphere(N){return this.clampPoint(N.center,yN),yN.distanceToSquared(N.center)<=N.radius*N.radius}intersectsPlane(N){let E,U;if(N.normal.x>0)E=N.normal.x*this.min.x,U=N.normal.x*this.max.x;else E=N.normal.x*this.max.x,U=N.normal.x*this.min.x;if(N.normal.y>0)E+=N.normal.y*this.min.y,U+=N.normal.y*this.max.y;else E+=N.normal.y*this.max.y,U+=N.normal.y*this.min.y;if(N.normal.z>0)E+=N.normal.z*this.min.z,U+=N.normal.z*this.max.z;else E+=N.normal.z*this.max.z,U+=N.normal.z*this.min.z;return E<=-N.constant&&U>=-N.constant}intersectsTriangle(N){if(this.isEmpty())return!1;this.getCenter(bU),x9.subVectors(this.max,bU),TE.subVectors(N.a,bU),hE.subVectors(N.b,bU),dE.subVectors(N.c,bU),V1.subVectors(hE,TE),q1.subVectors(dE,hE),s1.subVectors(TE,dE);let E=[0,-V1.z,V1.y,0,-q1.z,q1.y,0,-s1.z,s1.y,V1.z,0,-V1.x,q1.z,0,-q1.x,s1.z,0,-s1.x,-V1.y,V1.x,0,-q1.y,q1.x,0,-s1.y,s1.x,0];if(!OO(E,TE,hE,dE,x9))return!1;if(E=[1,0,0,0,1,0,0,0,1],!OO(E,TE,hE,dE,x9))return!1;return y9.crossVectors(V1,q1),E=[y9.x,y9.y,y9.z],OO(E,TE,hE,dE,x9)}clampPoint(N,E){return E.copy(N).clamp(this.min,this.max)}distanceToPoint(N){return this.clampPoint(N,yN).distanceTo(N)}getBoundingSphere(N){if(this.isEmpty())N.makeEmpty();else this.getCenter(N.center),N.radius=this.getSize(yN).length()*0.5;return N}intersect(N){if(this.min.max(N.min),this.max.min(N.max),this.isEmpty())this.makeEmpty();return this}union(N){return this.min.min(N.min),this.max.max(N.max),this}applyMatrix4(N){if(this.isEmpty())return this;return L1[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(N),L1[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(N),L1[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(N),L1[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(N),L1[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(N),L1[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(N),L1[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(N),L1[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(N),this.setFromPoints(L1),this}translate(N){return this.min.add(N),this.max.add(N),this}equals(N){return N.min.equals(this.min)&&N.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(N){return this.min.fromArray(N.min),this.max.fromArray(N.max),this}}var L1=[new z,new z,new z,new z,new z,new z,new z,new z],yN=new z,j9=new p3,TE=new z,hE=new z,dE=new z,V1=new z,q1=new z,s1=new z,bU=new z,x9=new z,y9=new z,a1=new z;function OO(N,E,U,H,O){for(let L=0,I=N.length-3;L<=I;L+=3){a1.fromArray(N,L);let D=O.x*Math.abs(a1.x)+O.y*Math.abs(a1.y)+O.z*Math.abs(a1.z),f=E.dot(a1),W=U.dot(a1),Z=H.dot(a1);if(Math.max(-Math.max(f,W,Z),Math.min(f,W,Z))>D)return!1}return!0}var w3=new z,b9=new Q0,lf=0;class k3 extends i3{constructor(N,E,U=!1){super();if(Array.isArray(N))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=N,this.itemSize=E,this.count=N!==void 0?N.length/E:0,this.normalized=U,this.usage=_9,this.updateRanges=[],this.gpuType=K3,this.version=0}onUploadCallback(){}set needsUpdate(N){if(N===!0)this.version++}setUsage(N){return this.usage=N,this}addUpdateRange(N,E){this.updateRanges.push({start:N,count:E})}clearUpdateRanges(){this.updateRanges.length=0}copy(N){return this.name=N.name,this.array=new N.array.constructor(N.array),this.itemSize=N.itemSize,this.count=N.count,this.normalized=N.normalized,this.usage=N.usage,this.gpuType=N.gpuType,this}copyAt(N,E,U){N*=this.itemSize,U*=E.itemSize;for(let H=0,O=this.itemSize;H<O;H++)this.array[N+H]=E.array[U+H];return this}copyArray(N){return this.array.set(N),this}applyMatrix3(N){if(this.itemSize===2)for(let E=0,U=this.count;E<U;E++)b9.fromBufferAttribute(this,E),b9.applyMatrix3(N),this.setXY(E,b9.x,b9.y);else if(this.itemSize===3)for(let E=0,U=this.count;E<U;E++)w3.fromBufferAttribute(this,E),w3.applyMatrix3(N),this.setXYZ(E,w3.x,w3.y,w3.z);return this}applyMatrix4(N){for(let E=0,U=this.count;E<U;E++)w3.fromBufferAttribute(this,E),w3.applyMatrix4(N),this.setXYZ(E,w3.x,w3.y,w3.z);return this}applyNormalMatrix(N){for(let E=0,U=this.count;E<U;E++)w3.fromBufferAttribute(this,E),w3.applyNormalMatrix(N),this.setXYZ(E,w3.x,w3.y,w3.z);return this}transformDirection(N){for(let E=0,U=this.count;E<U;E++)w3.fromBufferAttribute(this,E),w3.transformDirection(N),this.setXYZ(E,w3.x,w3.y,w3.z);return this}set(N,E=0){return this.array.set(N,E),this}getComponent(N,E){let U=this.array[N*this.itemSize+E];if(this.normalized)U=GN(U,this.array);return U}setComponent(N,E,U){if(this.normalized)U=t0(U,this.array);return this.array[N*this.itemSize+E]=U,this}getX(N){let E=this.array[N*this.itemSize];if(this.normalized)E=GN(E,this.array);return E}setX(N,E){if(this.normalized)E=t0(E,this.array);return this.array[N*this.itemSize]=E,this}getY(N){let E=this.array[N*this.itemSize+1];if(this.normalized)E=GN(E,this.array);return E}setY(N,E){if(this.normalized)E=t0(E,this.array);return this.array[N*this.itemSize+1]=E,this}getZ(N){let E=this.array[N*this.itemSize+2];if(this.normalized)E=GN(E,this.array);return E}setZ(N,E){if(this.normalized)E=t0(E,this.array);return this.array[N*this.itemSize+2]=E,this}getW(N){let E=this.array[N*this.itemSize+3];if(this.normalized)E=GN(E,this.array);return E}setW(N,E){if(this.normalized)E=t0(E,this.array);return this.array[N*this.itemSize+3]=E,this}setXY(N,E,U){if(N*=this.itemSize,this.normalized)E=t0(E,this.array),U=t0(U,this.array);return this.array[N+0]=E,this.array[N+1]=U,this}setXYZ(N,E,U,H){if(N*=this.itemSize,this.normalized)E=t0(E,this.array),U=t0(U,this.array),H=t0(H,this.array);return this.array[N+0]=E,this.array[N+1]=U,this.array[N+2]=H,this}setXYZW(N,E,U,H,O){if(N*=this.itemSize,this.normalized)E=t0(E,this.array),U=t0(U,this.array),H=t0(H,this.array),O=t0(O,this.array);return this.array[N+0]=E,this.array[N+1]=U,this.array[N+2]=H,this.array[N+3]=O,this}onUpload(N){return this.onUploadCallback=N,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let N={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return N.name=this.name,N.usage=this.usage,N.gpuType=this.gpuType,N}dispose(){this.dispatchEvent({type:"dispose"})}}class cU extends k3{constructor(N,E,U){super(new Uint16Array(N),E,U)}}class pU extends k3{constructor(N,E,U){super(new Uint32Array(N),E,U)}}class T3 extends k3{constructor(N,E,U){super(new Float32Array(N),E,U)}}var nf=new p3,gU=new z,LO=new z;class z3{constructor(N=new z,E=-1){this.isSphere=!0,this.center=N,this.radius=E}set(N,E){return this.center.copy(N),this.radius=E,this}setFromPoints(N,E){let U=this.center;if(E!==void 0)U.copy(E);else nf.setFromPoints(N).getCenter(U);let H=0;for(let O=0,L=N.length;O<L;O++)H=Math.max(H,U.distanceToSquared(N[O]));return this.radius=Math.sqrt(H),this}copy(N){return this.center.copy(N.center),this.radius=N.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(N){return N.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(N){return N.distanceTo(this.center)-this.radius}intersectsSphere(N){let E=this.radius+N.radius;return N.center.distanceToSquared(this.center)<=E*E}intersectsBox(N){return N.intersectsSphere(this)}intersectsPlane(N){return Math.abs(N.distanceToPoint(this.center))<=this.radius}clampPoint(N,E){let U=this.center.distanceToSquared(N);if(E.copy(N),U>this.radius*this.radius)E.sub(this.center).normalize(),E.multiplyScalar(this.radius).add(this.center);return E}getBoundingBox(N){if(this.isEmpty())return N.makeEmpty(),N;return N.set(this.center,this.center),N.expandByScalar(this.radius),N}applyMatrix4(N){return this.center.applyMatrix4(N),this.radius=this.radius*N.getMaxScaleOnAxis(),this}translate(N){return this.center.add(N),this}expandByPoint(N){if(this.isEmpty())return this.center.copy(N),this.radius=0,this;gU.subVectors(N,this.center);let E=gU.lengthSq();if(E>this.radius*this.radius){let U=Math.sqrt(E),H=(U-this.radius)*0.5;this.center.addScaledVector(gU,H/U),this.radius+=H}return this}union(N){if(N.isEmpty())return this;if(this.isEmpty())return this.copy(N),this;if(this.center.equals(N.center)===!0)this.radius=Math.max(this.radius,N.radius);else LO.subVectors(N.center,this.center).setLength(N.radius),this.expandByPoint(gU.copy(N.center).add(LO)),this.expandByPoint(gU.copy(N.center).sub(LO));return this}equals(N){return N.center.equals(this.center)&&N.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(N){return this.radius=N.radius,this.center.fromArray(N.center),this}}var mf=0,wN=new C0,IO=new p0,jE=new z,CN=new p3,uU=new p3,g3=new z;class C3 extends i3{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=A3(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(N){if(Array.isArray(N))this.index=new((n8(N))?pU:cU)(N,1);else this.index=N;return this}setIndirect(N,E=0){return this.indirect=N,this.indirectOffset=E,this}getIndirect(){return this.indirect}getAttribute(N){return this.attributes[N]}setAttribute(N,E){return this.attributes[N]=E,this}deleteAttribute(N){return delete this.attributes[N],this}hasAttribute(N){return this.attributes[N]!==void 0}addGroup(N,E,U=0){this.groups.push({start:N,count:E,materialIndex:U})}clearGroups(){this.groups=[]}setDrawRange(N,E){this.drawRange.start=N,this.drawRange.count=E}applyMatrix4(N){let E=this.attributes.position;if(E!==void 0)E.applyMatrix4(N),E.needsUpdate=!0;let U=this.attributes.normal;if(U!==void 0){let O=new _0().getNormalMatrix(N);U.applyNormalMatrix(O),U.needsUpdate=!0}let H=this.attributes.tangent;if(H!==void 0)H.transformDirection(N),H.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(N){return wN.makeRotationFromQuaternion(N),this.applyMatrix4(wN),this}rotateX(N){return wN.makeRotationX(N),this.applyMatrix4(wN),this}rotateY(N){return wN.makeRotationY(N),this.applyMatrix4(wN),this}rotateZ(N){return wN.makeRotationZ(N),this.applyMatrix4(wN),this}translate(N,E,U){return wN.makeTranslation(N,E,U),this.applyMatrix4(wN),this}scale(N,E,U){return wN.makeScale(N,E,U),this.applyMatrix4(wN),this}lookAt(N){return IO.lookAt(N),IO.updateMatrix(),this.applyMatrix4(IO.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jE).negate(),this.translate(jE.x,jE.y,jE.z),this}setFromPoints(N){let E=this.getAttribute("position");if(E===void 0){let U=[];for(let H=0,O=N.length;H<O;H++){let L=N[H];U.push(L.x,L.y,L.z||0)}this.setAttribute("position",new T3(U,3))}else{let U=Math.min(N.length,E.count);for(let H=0;H<U;H++){let O=N[H];E.setXYZ(H,O.x,O.y,O.z||0)}if(N.length>E.count)W0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");E.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new p3;let N=this.attributes.position,E=this.morphAttributes.position;if(N&&N.isGLBufferAttribute){w0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(N!==void 0){if(this.boundingBox.setFromBufferAttribute(N),E)for(let U=0,H=E.length;U<H;U++){let O=E[U];if(CN.setFromBufferAttribute(O),this.morphTargetsRelative)g3.addVectors(this.boundingBox.min,CN.min),this.boundingBox.expandByPoint(g3),g3.addVectors(this.boundingBox.max,CN.max),this.boundingBox.expandByPoint(g3);else this.boundingBox.expandByPoint(CN.min),this.boundingBox.expandByPoint(CN.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))w0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new z3;let N=this.attributes.position,E=this.morphAttributes.position;if(N&&N.isGLBufferAttribute){w0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(N){let U=this.boundingSphere.center;if(CN.setFromBufferAttribute(N),E)for(let O=0,L=E.length;O<L;O++){let I=E[O];if(uU.setFromBufferAttribute(I),this.morphTargetsRelative)g3.addVectors(CN.min,uU.min),CN.expandByPoint(g3),g3.addVectors(CN.max,uU.max),CN.expandByPoint(g3);else CN.expandByPoint(uU.min),CN.expandByPoint(uU.max)}CN.getCenter(U);let H=0;for(let O=0,L=N.count;O<L;O++)g3.fromBufferAttribute(N,O),H=Math.max(H,U.distanceToSquared(g3));if(E)for(let O=0,L=E.length;O<L;O++){let I=E[O],D=this.morphTargetsRelative;for(let f=0,W=I.count;f<W;f++){if(g3.fromBufferAttribute(I,f),D)jE.fromBufferAttribute(N,f),g3.add(jE);H=Math.max(H,U.distanceToSquared(g3))}}if(this.boundingSphere.radius=Math.sqrt(H),isNaN(this.boundingSphere.radius))w0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let N=this.index,E=this.attributes;if(N===null||E.position===void 0||E.normal===void 0||E.uv===void 0){w0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:U,normal:H,uv:O}=E,L=this.getAttribute("tangent");if(L===void 0||L.count!==U.count)L=new k3(new Float32Array(4*U.count),4),this.setAttribute("tangent",L);let I=[],D=[],f=new Uint8Array(U.count);for(let X=0;X<U.count;X++)I[X]=new z,D[X]=new z;let W=new z,Z=new z,J=new z,$=new Q0,R=new Q0,M=new Q0,C=new z,Y=new z;function Q(X,S,p){f[X]=f[S]=f[p]=1,W.fromBufferAttribute(U,X),Z.fromBufferAttribute(U,S),J.fromBufferAttribute(U,p),$.fromBufferAttribute(O,X),R.fromBufferAttribute(O,S),M.fromBufferAttribute(O,p),Z.sub(W),J.sub(W),R.sub($),M.sub($);let T=1/(R.x*M.y-M.x*R.y);if(!isFinite(T))return;C.copy(Z).multiplyScalar(M.y).addScaledVector(J,-R.y).multiplyScalar(T),Y.copy(J).multiplyScalar(R.x).addScaledVector(Z,-M.x).multiplyScalar(T),I[X].add(C),I[S].add(C),I[p].add(C),D[X].add(Y),D[S].add(Y),D[p].add(Y)}let w=this.groups;if(w.length===0)w=[{start:0,count:N.count}];for(let X=0,S=w.length;X<S;++X){let p=w[X],T=p.start,b=p.count;for(let t=T,A=T+b;t<A;t+=3)Q(N.getX(t+0),N.getX(t+1),N.getX(t+2))}let B=new z,K=new z,q=new z,F=new z;function _(X){q.fromBufferAttribute(H,X),F.copy(q);let S=I[X];B.copy(S),B.sub(q.multiplyScalar(q.dot(S))).normalize(),K.crossVectors(F,S);let T=K.dot(D[X])<0?-1:1;L.setXYZW(X,B.x,B.y,B.z,T)}for(let X=0,S=U.count;X<S;++X)if(f[X])_(X);this._transformed=!0}computeVertexNormals(){let N=this.index,E=this.getAttribute("position");if(E!==void 0){let U=this.getAttribute("normal");if(U===void 0||U.count!==E.count)U=new k3(new Float32Array(E.count*3),3),this.setAttribute("normal",U);else for(let J=0,$=U.count;J<$;J++)U.setXYZ(J,0,0,0);let H=new z,O=new z,L=new z,I=new z,D=new z,f=new z,W=new z,Z=new z;if(N)for(let J=0,$=N.count;J<$;J+=3){let R=N.getX(J+0),M=N.getX(J+1),C=N.getX(J+2);H.fromBufferAttribute(E,R),O.fromBufferAttribute(E,M),L.fromBufferAttribute(E,C),W.subVectors(L,O),Z.subVectors(H,O),W.cross(Z),I.fromBufferAttribute(U,R),D.fromBufferAttribute(U,M),f.fromBufferAttribute(U,C),I.add(W),D.add(W),f.add(W),U.setXYZ(R,I.x,I.y,I.z),U.setXYZ(M,D.x,D.y,D.z),U.setXYZ(C,f.x,f.y,f.z)}else for(let J=0,$=E.count;J<$;J+=3)H.fromBufferAttribute(E,J+0),O.fromBufferAttribute(E,J+1),L.fromBufferAttribute(E,J+2),W.subVectors(L,O),Z.subVectors(H,O),W.cross(Z),U.setXYZ(J+0,W.x,W.y,W.z),U.setXYZ(J+1,W.x,W.y,W.z),U.setXYZ(J+2,W.x,W.y,W.z);this.normalizeNormals(),U.needsUpdate=!0}}normalizeNormals(){let N=this.attributes.normal;for(let E=0,U=N.count;E<U;E++)g3.fromBufferAttribute(N,E),g3.normalize(),N.setXYZ(E,g3.x,g3.y,g3.z)}toNonIndexed(){function N(I,D){let{array:f,itemSize:W,normalized:Z}=I,J=new f.constructor(D.length*W),$=0,R=0;for(let M=0,C=D.length;M<C;M++){if(I.isInterleavedBufferAttribute)$=D[M]*I.data.stride+I.offset;else $=D[M]*W;for(let Y=0;Y<W;Y++)J[R++]=f[$++]}return new k3(J,W,Z)}if(this.index===null)return W0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let E=new C3,U=this.index.array,H=this.attributes;for(let I in H){let D=H[I],f=N(D,U);E.setAttribute(I,f)}let O=this.morphAttributes;for(let I in O){let D=[],f=O[I];for(let W=0,Z=f.length;W<Z;W++){let J=f[W],$=N(J,U);D.push($)}E.morphAttributes[I]=D}E.morphTargetsRelative=this.morphTargetsRelative;let L=this.groups;for(let I=0,D=L.length;I<D;I++){let f=L[I];E.addGroup(f.start,f.count,f.materialIndex)}return E}toJSON(){let N={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(N.uuid=this.uuid,N.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,N.name=this.name,Object.keys(this.userData).length>0)N.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let D=this.parameters;for(let f in D)if(D[f]!==void 0)N[f]=D[f];return N}N.data={attributes:{}};let E=this.index;if(E!==null)N.data.index={type:E.array.constructor.name,array:Array.prototype.slice.call(E.array)};let U=this.attributes;for(let D in U){let f=U[D];N.data.attributes[D]=f.toJSON(N.data)}let H={},O=!1;for(let D in this.morphAttributes){let f=this.morphAttributes[D],W=[];for(let Z=0,J=f.length;Z<J;Z++){let $=f[Z];W.push($.toJSON(N.data))}if(W.length>0)H[D]=W,O=!0}if(O)N.data.morphAttributes=H,N.data.morphTargetsRelative=this.morphTargetsRelative;let L=this.groups;if(L.length>0)N.data.groups=JSON.parse(JSON.stringify(L));let I=this.boundingSphere;if(I!==null)N.data.boundingSphere=I.toJSON();return N}clone(){return new this.constructor().copy(this)}copy(N){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let E={};this.name=N.name;let U=N.index;if(U!==null)this.setIndex(U.clone());let H=N.attributes;for(let f in H){let W=H[f];this.setAttribute(f,W.clone(E))}let O=N.morphAttributes;for(let f in O){let W=[],Z=O[f];for(let J=0,$=Z.length;J<$;J++)W.push(Z[J].clone(E));this.morphAttributes[f]=W}this.morphTargetsRelative=N.morphTargetsRelative;let L=N.groups;for(let f=0,W=L.length;f<W;f++){let Z=L[f];this.addGroup(Z.start,Z.count,Z.materialIndex)}let I=N.boundingBox;if(I!==null)this.boundingBox=I.clone();let D=N.boundingSphere;if(D!==null)this.boundingSphere=D.clone();return this.drawRange.start=N.drawRange.start,this.drawRange.count=N.drawRange.count,this.userData=N.userData,this._transformed=N._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lU{constructor(N,E){this.isInterleavedBuffer=!0,this.array=N,this.stride=E,this.count=N!==void 0?N.length/E:0,this.usage=_9,this.updateRanges=[],this.version=0,this.uuid=A3()}onUploadCallback(){}set needsUpdate(N){if(N===!0)this.version++}setUsage(N){return this.usage=N,this}addUpdateRange(N,E){this.updateRanges.push({start:N,count:E})}clearUpdateRanges(){this.updateRanges.length=0}copy(N){return this.array=new N.array.constructor(N.array),this.count=N.count,this.stride=N.stride,this.usage=N.usage,this}copyAt(N,E,U){N*=this.stride,U*=E.stride;for(let H=0,O=this.stride;H<O;H++)this.array[N+H]=E.array[U+H];return this}set(N,E=0){return this.array.set(N,E),this}clone(N){if(N.arrayBuffers===void 0)N.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=A3();if(N.arrayBuffers[this.array.buffer._uuid]===void 0)N.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let E=new this.array.constructor(N.arrayBuffers[this.array.buffer._uuid]),U=new this.constructor(E,this.stride);return U.setUsage(this.usage),U}onUpload(N){return this.onUploadCallback=N,this}toJSON(N){if(N.arrayBuffers===void 0)N.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=A3();if(N.arrayBuffers[this.array.buffer._uuid]===void 0)N.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));let E={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return E.usage=this.usage,E}}var HN=new z;class xE{constructor(N,E,U,H=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=N,this.itemSize=E,this.offset=U,this.normalized=H}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(N){this.data.needsUpdate=N}applyMatrix4(N){for(let E=0,U=this.data.count;E<U;E++)HN.fromBufferAttribute(this,E),HN.applyMatrix4(N),this.setXYZ(E,HN.x,HN.y,HN.z);return this}applyNormalMatrix(N){for(let E=0,U=this.count;E<U;E++)HN.fromBufferAttribute(this,E),HN.applyNormalMatrix(N),this.setXYZ(E,HN.x,HN.y,HN.z);return this}transformDirection(N){for(let E=0,U=this.count;E<U;E++)HN.fromBufferAttribute(this,E),HN.transformDirection(N),this.setXYZ(E,HN.x,HN.y,HN.z);return this}getComponent(N,E){let U=this.array[N*this.data.stride+this.offset+E];if(this.normalized)U=GN(U,this.array);return U}setComponent(N,E,U){if(this.normalized)U=t0(U,this.array);return this.data.array[N*this.data.stride+this.offset+E]=U,this}setX(N,E){if(this.normalized)E=t0(E,this.array);return this.data.array[N*this.data.stride+this.offset]=E,this}setY(N,E){if(this.normalized)E=t0(E,this.array);return this.data.array[N*this.data.stride+this.offset+1]=E,this}setZ(N,E){if(this.normalized)E=t0(E,this.array);return this.data.array[N*this.data.stride+this.offset+2]=E,this}setW(N,E){if(this.normalized)E=t0(E,this.array);return this.data.array[N*this.data.stride+this.offset+3]=E,this}getX(N){let E=this.data.array[N*this.data.stride+this.offset];if(this.normalized)E=GN(E,this.array);return E}getY(N){let E=this.data.array[N*this.data.stride+this.offset+1];if(this.normalized)E=GN(E,this.array);return E}getZ(N){let E=this.data.array[N*this.data.stride+this.offset+2];if(this.normalized)E=GN(E,this.array);return E}getW(N){let E=this.data.array[N*this.data.stride+this.offset+3];if(this.normalized)E=GN(E,this.array);return E}setXY(N,E,U){if(N=N*this.data.stride+this.offset,this.normalized)E=t0(E,this.array),U=t0(U,this.array);return this.data.array[N+0]=E,this.data.array[N+1]=U,this}setXYZ(N,E,U,H){if(N=N*this.data.stride+this.offset,this.normalized)E=t0(E,this.array),U=t0(U,this.array),H=t0(H,this.array);return this.data.array[N+0]=E,this.data.array[N+1]=U,this.data.array[N+2]=H,this}setXYZW(N,E,U,H,O){if(N=N*this.data.stride+this.offset,this.normalized)E=t0(E,this.array),U=t0(U,this.array),H=t0(H,this.array),O=t0(O,this.array);return this.data.array[N+0]=E,this.data.array[N+1]=U,this.data.array[N+2]=H,this.data.array[N+3]=O,this}clone(N){if(N===void 0){qE("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let E=[];for(let U=0;U<this.count;U++){let H=U*this.data.stride+this.offset;for(let O=0;O<this.itemSize;O++)E.push(this.data.array[H+O])}return new k3(new this.array.constructor(E),this.itemSize,this.normalized)}else{if(N.interleavedBuffers===void 0)N.interleavedBuffers={};if(N.interleavedBuffers[this.data.uuid]===void 0)N.interleavedBuffers[this.data.uuid]=this.data.clone(N);return new xE(N.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(N){if(N===void 0){qE("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let E=[];for(let U=0;U<this.count;U++){let H=U*this.data.stride+this.offset;for(let O=0;O<this.itemSize;O++)E.push(this.data.array[H+O])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:E,normalized:this.normalized}}else{if(N.interleavedBuffers===void 0)N.interleavedBuffers={};if(N.interleavedBuffers[this.data.uuid]===void 0)N.interleavedBuffers[this.data.uuid]=this.data.toJSON(N);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}var DO=new z,of=new z,sf=new _0;class ON{constructor(N=new z(1,0,0),E=0){this.isPlane=!0,this.normal=N,this.constant=E}set(N,E){return this.normal.copy(N),this.constant=E,this}setComponents(N,E,U,H){return this.normal.set(N,E,U),this.constant=H,this}setFromNormalAndCoplanarPoint(N,E){return this.normal.copy(N),this.constant=-E.dot(this.normal),this}setFromCoplanarPoints(N,E,U){let H=DO.subVectors(U,E).cross(of.subVectors(N,E)).normalize();return this.setFromNormalAndCoplanarPoint(H,N),this}copy(N){return this.normal.copy(N.normal),this.constant=N.constant,this}normalize(){let N=1/this.normal.length();return this.normal.multiplyScalar(N),this.constant*=N,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(N){return this.normal.dot(N)+this.constant}distanceToSphere(N){return this.distanceToPoint(N.center)-N.radius}projectPoint(N,E){return E.copy(N).addScaledVector(this.normal,-this.distanceToPoint(N))}intersectLine(N,E,U=!0){let H=N.delta(DO),O=this.normal.dot(H);if(O===0){if(this.distanceToPoint(N.start)===0)return E.copy(N.start);return null}let L=-(N.start.dot(this.normal)+this.constant)/O;if(U===!0&&(L<0||L>1))return null;return E.copy(N.start).addScaledVector(H,L)}intersectsLine(N){let E=this.distanceToPoint(N.start),U=this.distanceToPoint(N.end);return E<0&&U>0||U<0&&E>0}intersectsBox(N){return N.intersectsPlane(this)}intersectsSphere(N){return N.intersectsPlane(this)}coplanarPoint(N){return N.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(N,E){let U=E||sf.getNormalMatrix(N),H=this.coplanarPoint(DO).applyMatrix4(N),O=this.normal.applyMatrix3(U).normalize();return this.constant=-H.dot(O),this}translate(N){return this.constant-=N.dot(this.normal),this}equals(N){return N.normal.equals(this.normal)&&N.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(N){return this.normal.fromArray(N.normal),this.constant=N.constant,this}}var af=0;class B3 extends i3{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=A3(),this.name="",this.type="Material",this.blending=M1,this.side=WN,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=f9,this.blendDst=W9,this.blendEquation=X1,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new M0(0,0,0),this.blendAlpha=0,this.depthFunc=P1,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y8,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=B9,this.stencilZFail=B9,this.stencilZPass=B9,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(N){if(this._alphaTest>0!==N>0)this.version++;this._alphaTest=N}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(N){if(N===void 0)return;for(let E in N){let U=N[E];if(U===void 0){W0(`Material: parameter '${E}' has value of undefined.`);continue}let H=this[E];if(H===void 0){W0(`Material: '${E}' is not a property of THREE.${this.type}.`);continue}if(H&&H.isColor)H.set(U);else if(H&&H.isVector2&&(U&&U.isVector2)||H&&H.isEuler&&(U&&U.isEuler)||H&&H.isVector3&&(U&&U.isVector3))H.copy(U);else this[E]=U}}toJSON(N){let E=N===void 0||typeof N==="string";if(E)N={textures:{},images:{}};let U={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(U.uuid=this.uuid,U.type=this.type,U.blending=this.blending,U.side=this.side,U.shadowSide=this.shadowSide,U.vertexColors=this.vertexColors,U.opacity=this.opacity,U.transparent=this.transparent,U.blendSrc=this.blendSrc,U.blendDst=this.blendDst,U.blendEquation=this.blendEquation,U.blendSrcAlpha=this.blendSrcAlpha,U.blendDstAlpha=this.blendDstAlpha,U.blendEquationAlpha=this.blendEquationAlpha,U.blendColor=this.blendColor.getHex(),U.blendAlpha=this.blendAlpha,U.depthFunc=this.depthFunc,U.depthTest=this.depthTest,U.depthWrite=this.depthWrite,U.colorWrite=this.colorWrite,U.clipIntersection=this.clipIntersection,U.clipShadows=this.clipShadows,U.stencilWriteMask=this.stencilWriteMask,U.stencilFunc=this.stencilFunc,U.stencilRef=this.stencilRef,U.stencilFuncMask=this.stencilFuncMask,U.stencilFail=this.stencilFail,U.stencilZFail=this.stencilZFail,U.stencilZPass=this.stencilZPass,U.stencilWrite=this.stencilWrite,U.polygonOffset=this.polygonOffset,U.polygonOffsetFactor=this.polygonOffsetFactor,U.polygonOffsetUnits=this.polygonOffsetUnits,U.dithering=this.dithering,U.alphaTest=this.alphaTest,U.alphaHash=this.alphaHash,U.alphaToCoverage=this.alphaToCoverage,U.premultipliedAlpha=this.premultipliedAlpha,U.forceSinglePass=this.forceSinglePass,U.allowOverride=this.allowOverride,U.visible=this.visible,U.toneMapped=this.toneMapped,U.name=this.name,this.color&&this.color.isColor)U.color=this.color.getHex();if(this.roughness!==void 0)U.roughness=this.roughness;if(this.metalness!==void 0)U.metalness=this.metalness;if(this.sheen!==void 0)U.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)U.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)U.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)U.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)U.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)U.specular=this.specular.getHex();if(this.specularIntensity!==void 0)U.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)U.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)U.shininess=this.shininess;if(this.clearcoat!==void 0)U.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)U.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)U.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)U.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(N).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)U.clearcoatMap=this.clearcoatMap.toJSON(N).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)U.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(N).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)U.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(N).uuid,U.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)U.sheenColorMap=this.sheenColorMap.toJSON(N).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)U.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(N).uuid;if(this.dispersion!==void 0)U.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)U.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)U.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)U.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)U.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)U.iridescenceMap=this.iridescenceMap.toJSON(N).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)U.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(N).uuid;if(this.anisotropy!==void 0)U.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)U.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)U.anisotropyMap=this.anisotropyMap.toJSON(N).uuid;if(this.map&&this.map.isTexture)U.map=this.map.toJSON(N).uuid;if(this.matcap&&this.matcap.isTexture)U.matcap=this.matcap.toJSON(N).uuid;if(this.alphaMap&&this.alphaMap.isTexture)U.alphaMap=this.alphaMap.toJSON(N).uuid;if(this.lightMap&&this.lightMap.isTexture)U.lightMap=this.lightMap.toJSON(N).uuid,U.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)U.aoMap=this.aoMap.toJSON(N).uuid,U.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)U.bumpMap=this.bumpMap.toJSON(N).uuid,U.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)U.normalMap=this.normalMap.toJSON(N).uuid,U.normalMapType=this.normalMapType,U.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)U.displacementMap=this.displacementMap.toJSON(N).uuid,U.displacementScale=this.displacementScale,U.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)U.roughnessMap=this.roughnessMap.toJSON(N).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)U.metalnessMap=this.metalnessMap.toJSON(N).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)U.emissiveMap=this.emissiveMap.toJSON(N).uuid;if(this.specularMap&&this.specularMap.isTexture)U.specularMap=this.specularMap.toJSON(N).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)U.specularIntensityMap=this.specularIntensityMap.toJSON(N).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)U.specularColorMap=this.specularColorMap.toJSON(N).uuid;if(this.envMap&&this.envMap.isTexture){if(U.envMap=this.envMap.toJSON(N).uuid,this.combine!==void 0)U.combine=this.combine}if(this.envMapRotation!==void 0)U.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)U.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)U.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)U.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)U.gradientMap=this.gradientMap.toJSON(N).uuid;if(this.transmission!==void 0)U.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)U.transmissionMap=this.transmissionMap.toJSON(N).uuid;if(this.thickness!==void 0)U.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)U.thicknessMap=this.thicknessMap.toJSON(N).uuid;if(this.attenuationDistance!==void 0)U.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)U.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)U.size=this.size;if(this.sizeAttenuation!==void 0)U.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)U.clippingPlanes=this.clippingPlanes.map((O)=>O.toJSON());if(this.rotation!==void 0)U.rotation=this.rotation;if(this.depthPacking!==void 0)U.depthPacking=this.depthPacking;if(this.linewidth!==void 0)U.linewidth=this.linewidth;if(this.linecap!==void 0)U.linecap=this.linecap;if(this.linejoin!==void 0)U.linejoin=this.linejoin;if(this.dashSize!==void 0)U.dashSize=this.dashSize;if(this.gapSize!==void 0)U.gapSize=this.gapSize;if(this.scale!==void 0)U.scale=this.scale;if(this.wireframe!==void 0)U.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)U.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)U.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)U.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)U.flatShading=this.flatShading;if(this.fog!==void 0)U.fog=this.fog;if(Object.keys(this.userData).length>0)U.userData=this.userData;function H(O){let L=[];for(let I in O){let D=O[I];delete D.metadata,L.push(D)}return L}if(E){let O=H(N.textures),L=H(N.images);if(O.length>0)U.textures=O;if(L.length>0)U.images=L}return U}fromJSON(N,E){if(N.uuid!==void 0)this.uuid=N.uuid;if(N.name!==void 0)this.name=N.name;if(N.color!==void 0&&this.color!==void 0)this.color.setHex(N.color);if(N.roughness!==void 0)this.roughness=N.roughness;if(N.metalness!==void 0)this.metalness=N.metalness;if(N.sheen!==void 0)this.sheen=N.sheen;if(N.sheenColor!==void 0)this.sheenColor=new M0().setHex(N.sheenColor);if(N.sheenRoughness!==void 0)this.sheenRoughness=N.sheenRoughness;if(N.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(N.emissive);if(N.specular!==void 0&&this.specular!==void 0)this.specular.setHex(N.specular);if(N.specularIntensity!==void 0)this.specularIntensity=N.specularIntensity;if(N.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(N.specularColor);if(N.shininess!==void 0)this.shininess=N.shininess;if(N.clearcoat!==void 0)this.clearcoat=N.clearcoat;if(N.clearcoatRoughness!==void 0)this.clearcoatRoughness=N.clearcoatRoughness;if(N.diffuseRoughness!==void 0)this.diffuseRoughness=N.diffuseRoughness;if(N.dispersion!==void 0)this.dispersion=N.dispersion;if(N.retroreflectivity!==void 0)this.retroreflectivity=N.retroreflectivity;if(N.iridescence!==void 0)this.iridescence=N.iridescence;if(N.iridescenceIOR!==void 0)this.iridescenceIOR=N.iridescenceIOR;if(N.iridescenceThicknessRange!==void 0)this.iridescenceThicknessRange=N.iridescenceThicknessRange;if(N.transmission!==void 0)this.transmission=N.transmission;if(N.thickness!==void 0)this.thickness=N.thickness;if(N.attenuationDistance!==void 0)this.attenuationDistance=N.attenuationDistance;if(N.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(N.attenuationColor);if(N.anisotropy!==void 0)this.anisotropy=N.anisotropy;if(N.anisotropyRotation!==void 0)this.anisotropyRotation=N.anisotropyRotation;if(N.fog!==void 0)this.fog=N.fog;if(N.flatShading!==void 0)this.flatShading=N.flatShading;if(N.blending!==void 0)this.blending=N.blending;if(N.combine!==void 0)this.combine=N.combine;if(N.side!==void 0)this.side=N.side;if(N.shadowSide!==void 0)this.shadowSide=N.shadowSide;if(N.opacity!==void 0)this.opacity=N.opacity;if(N.transparent!==void 0)this.transparent=N.transparent;if(N.alphaTest!==void 0)this.alphaTest=N.alphaTest;if(N.alphaHash!==void 0)this.alphaHash=N.alphaHash;if(N.depthFunc!==void 0)this.depthFunc=N.depthFunc;if(N.depthTest!==void 0)this.depthTest=N.depthTest;if(N.depthWrite!==void 0)this.depthWrite=N.depthWrite;if(N.colorWrite!==void 0)this.colorWrite=N.colorWrite;if(N.clippingPlanes!==void 0)this.clippingPlanes=N.clippingPlanes.map((U)=>new ON().fromJSON(U));if(N.clipIntersection!==void 0)this.clipIntersection=N.clipIntersection;if(N.clipShadows!==void 0)this.clipShadows=N.clipShadows;if(N.depthPacking!==void 0)this.depthPacking=N.depthPacking;if(N.blendSrc!==void 0)this.blendSrc=N.blendSrc;if(N.blendDst!==void 0)this.blendDst=N.blendDst;if(N.blendEquation!==void 0)this.blendEquation=N.blendEquation;if(N.blendSrcAlpha!==void 0)this.blendSrcAlpha=N.blendSrcAlpha;if(N.blendDstAlpha!==void 0)this.blendDstAlpha=N.blendDstAlpha;if(N.blendEquationAlpha!==void 0)this.blendEquationAlpha=N.blendEquationAlpha;if(N.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(N.blendColor);if(N.blendAlpha!==void 0)this.blendAlpha=N.blendAlpha;if(N.stencilWriteMask!==void 0)this.stencilWriteMask=N.stencilWriteMask;if(N.stencilFunc!==void 0)this.stencilFunc=N.stencilFunc;if(N.stencilRef!==void 0)this.stencilRef=N.stencilRef;if(N.stencilFuncMask!==void 0)this.stencilFuncMask=N.stencilFuncMask;if(N.stencilFail!==void 0)this.stencilFail=N.stencilFail;if(N.stencilZFail!==void 0)this.stencilZFail=N.stencilZFail;if(N.stencilZPass!==void 0)this.stencilZPass=N.stencilZPass;if(N.stencilWrite!==void 0)this.stencilWrite=N.stencilWrite;if(N.wireframe!==void 0)this.wireframe=N.wireframe;if(N.wireframeLinewidth!==void 0)this.wireframeLinewidth=N.wireframeLinewidth;if(N.wireframeLinecap!==void 0)this.wireframeLinecap=N.wireframeLinecap;if(N.wireframeLinejoin!==void 0)this.wireframeLinejoin=N.wireframeLinejoin;if(N.rotation!==void 0)this.rotation=N.rotation;if(N.linewidth!==void 0)this.linewidth=N.linewidth;if(N.linecap!==void 0)this.linecap=N.linecap;if(N.linejoin!==void 0)this.linejoin=N.linejoin;if(N.dashSize!==void 0)this.dashSize=N.dashSize;if(N.gapSize!==void 0)this.gapSize=N.gapSize;if(N.scale!==void 0)this.scale=N.scale;if(N.polygonOffset!==void 0)this.polygonOffset=N.polygonOffset;if(N.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=N.polygonOffsetFactor;if(N.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=N.polygonOffsetUnits;if(N.dithering!==void 0)this.dithering=N.dithering;if(N.alphaToCoverage!==void 0)this.alphaToCoverage=N.alphaToCoverage;if(N.premultipliedAlpha!==void 0)this.premultipliedAlpha=N.premultipliedAlpha;if(N.forceSinglePass!==void 0)this.forceSinglePass=N.forceSinglePass;if(N.allowOverride!==void 0)this.allowOverride=N.allowOverride;if(N.visible!==void 0)this.visible=N.visible;if(N.toneMapped!==void 0)this.toneMapped=N.toneMapped;if(N.userData!==void 0)this.userData=N.userData;if(N.vertexColors!==void 0)if(typeof N.vertexColors==="number")this.vertexColors=N.vertexColors>0;else this.vertexColors=N.vertexColors;if(N.size!==void 0)this.size=N.size;if(N.sizeAttenuation!==void 0)this.sizeAttenuation=N.sizeAttenuation;if(N.map!==void 0)this.map=E[N.map]||null;if(N.matcap!==void 0)this.matcap=E[N.matcap]||null;if(N.alphaMap!==void 0)this.alphaMap=E[N.alphaMap]||null;if(N.bumpMap!==void 0)this.bumpMap=E[N.bumpMap]||null;if(N.bumpScale!==void 0)this.bumpScale=N.bumpScale;if(N.normalMap!==void 0)this.normalMap=E[N.normalMap]||null;if(N.normalMapType!==void 0)this.normalMapType=N.normalMapType;if(N.normalScale!==void 0){let U=N.normalScale;if(Array.isArray(U)===!1)U=[U,U];this.normalScale=new Q0().fromArray(U)}if(N.displacementMap!==void 0)this.displacementMap=E[N.displacementMap]||null;if(N.displacementScale!==void 0)this.displacementScale=N.displacementScale;if(N.displacementBias!==void 0)this.displacementBias=N.displacementBias;if(N.roughnessMap!==void 0)this.roughnessMap=E[N.roughnessMap]||null;if(N.metalnessMap!==void 0)this.metalnessMap=E[N.metalnessMap]||null;if(N.emissiveMap!==void 0)this.emissiveMap=E[N.emissiveMap]||null;if(N.emissiveIntensity!==void 0)this.emissiveIntensity=N.emissiveIntensity;if(N.specularMap!==void 0)this.specularMap=E[N.specularMap]||null;if(N.specularIntensityMap!==void 0)this.specularIntensityMap=E[N.specularIntensityMap]||null;if(N.specularColorMap!==void 0)this.specularColorMap=E[N.specularColorMap]||null;if(N.envMap!==void 0)this.envMap=E[N.envMap]||null;if(N.envMapRotation!==void 0)this.envMapRotation.fromArray(N.envMapRotation);if(N.envMapIntensity!==void 0)this.envMapIntensity=N.envMapIntensity;if(N.reflectivity!==void 0)this.reflectivity=N.reflectivity;if(N.refractionRatio!==void 0)this.refractionRatio=N.refractionRatio;if(N.lightMap!==void 0)this.lightMap=E[N.lightMap]||null;if(N.lightMapIntensity!==void 0)this.lightMapIntensity=N.lightMapIntensity;if(N.aoMap!==void 0)this.aoMap=E[N.aoMap]||null;if(N.aoMapIntensity!==void 0)this.aoMapIntensity=N.aoMapIntensity;if(N.gradientMap!==void 0)this.gradientMap=E[N.gradientMap]||null;if(N.clearcoatMap!==void 0)this.clearcoatMap=E[N.clearcoatMap]||null;if(N.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=E[N.clearcoatRoughnessMap]||null;if(N.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=E[N.clearcoatNormalMap]||null;if(N.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Q0().fromArray(N.clearcoatNormalScale);if(N.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=E[N.diffuseRoughnessMap]||null;if(N.iridescenceMap!==void 0)this.iridescenceMap=E[N.iridescenceMap]||null;if(N.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=E[N.iridescenceThicknessMap]||null;if(N.transmissionMap!==void 0)this.transmissionMap=E[N.transmissionMap]||null;if(N.thicknessMap!==void 0)this.thicknessMap=E[N.thicknessMap]||null;if(N.anisotropyMap!==void 0)this.anisotropyMap=E[N.anisotropyMap]||null;if(N.sheenColorMap!==void 0)this.sheenColorMap=E[N.sheenColorMap]||null;if(N.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=E[N.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(N){this.name=N.name,this.blending=N.blending,this.side=N.side,this.vertexColors=N.vertexColors,this.opacity=N.opacity,this.transparent=N.transparent,this.blendSrc=N.blendSrc,this.blendDst=N.blendDst,this.blendEquation=N.blendEquation,this.blendSrcAlpha=N.blendSrcAlpha,this.blendDstAlpha=N.blendDstAlpha,this.blendEquationAlpha=N.blendEquationAlpha,this.blendColor.copy(N.blendColor),this.blendAlpha=N.blendAlpha,this.depthFunc=N.depthFunc,this.depthTest=N.depthTest,this.depthWrite=N.depthWrite,this.stencilWriteMask=N.stencilWriteMask,this.stencilFunc=N.stencilFunc,this.stencilRef=N.stencilRef,this.stencilFuncMask=N.stencilFuncMask,this.stencilFail=N.stencilFail,this.stencilZFail=N.stencilZFail,this.stencilZPass=N.stencilZPass,this.stencilWrite=N.stencilWrite;let E=N.clippingPlanes,U=null;if(E!==null){let H=E.length;U=Array(H);for(let O=0;O!==H;++O)U[O]=E[O].clone()}return this.clippingPlanes=U,this.clipIntersection=N.clipIntersection,this.clipShadows=N.clipShadows,this.shadowSide=N.shadowSide,this.colorWrite=N.colorWrite,this.precision=N.precision,this.polygonOffset=N.polygonOffset,this.polygonOffsetFactor=N.polygonOffsetFactor,this.polygonOffsetUnits=N.polygonOffsetUnits,this.dithering=N.dithering,this.alphaTest=N.alphaTest,this.alphaHash=N.alphaHash,this.alphaToCoverage=N.alphaToCoverage,this.premultipliedAlpha=N.premultipliedAlpha,this.forceSinglePass=N.forceSinglePass,this.allowOverride=N.allowOverride,this.visible=N.visible,this.toneMapped=N.toneMapped,this.userData=JSON.parse(JSON.stringify(N.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(N){if(N===!0)this.version++}}var I1=new z,fO=new z,c9=new z,p9=new z;class $N{constructor(N=new z,E=new z(0,0,-1)){this.origin=N,this.direction=E}set(N,E){return this.origin.copy(N),this.direction.copy(E),this}copy(N){return this.origin.copy(N.origin),this.direction.copy(N.direction),this}at(N,E){return E.copy(this.origin).addScaledVector(this.direction,N)}lookAt(N){return this.direction.copy(N).sub(this.origin).normalize(),this}recast(N){return this.origin.copy(this.at(N,I1)),this}closestPointToPoint(N,E){E.subVectors(N,this.origin);let U=E.dot(this.direction);if(U<0)return E.copy(this.origin);return E.copy(this.origin).addScaledVector(this.direction,U)}distanceToPoint(N){return Math.sqrt(this.distanceSqToPoint(N))}distanceSqToPoint(N){let E=I1.subVectors(N,this.origin).dot(this.direction);if(E<0)return this.origin.distanceToSquared(N);return I1.copy(this.origin).addScaledVector(this.direction,E),I1.distanceToSquared(N)}distanceSqToSegment(N,E,U,H){fO.copy(N).add(E).multiplyScalar(0.5),c9.copy(E).sub(N).normalize(),p9.copy(this.origin).sub(fO);let O=N.distanceTo(E)*0.5,L=-this.direction.dot(c9),I=p9.dot(this.direction),D=-p9.dot(c9),f=p9.lengthSq(),W=Math.abs(1-L*L),Z,J,$,R;if(W>0)if(Z=L*D-I,J=L*I-D,R=O*W,Z>=0)if(J>=-R)if(J<=R){let M=1/W;Z*=M,J*=M,$=Z*(Z+L*J+2*I)+J*(L*Z+J+2*D)+f}else J=O,Z=Math.max(0,-(L*J+I)),$=-Z*Z+J*(J+2*D)+f;else J=-O,Z=Math.max(0,-(L*J+I)),$=-Z*Z+J*(J+2*D)+f;else if(J<=-R)Z=Math.max(0,-(-L*O+I)),J=Z>0?-O:Math.min(Math.max(-O,-D),O),$=-Z*Z+J*(J+2*D)+f;else if(J<=R)Z=0,J=Math.min(Math.max(-O,-D),O),$=J*(J+2*D)+f;else Z=Math.max(0,-(L*O+I)),J=Z>0?O:Math.min(Math.max(-O,-D),O),$=-Z*Z+J*(J+2*D)+f;else J=L>0?-O:O,Z=Math.max(0,-(L*J+I)),$=-Z*Z+J*(J+2*D)+f;if(U)U.copy(this.origin).addScaledVector(this.direction,Z);if(H)H.copy(fO).addScaledVector(c9,J);return $}intersectSphere(N,E){if(N.radius<0)return null;I1.subVectors(N.center,this.origin);let U=I1.dot(this.direction),H=I1.dot(I1)-U*U,O=N.radius*N.radius;if(H>O)return null;let L=Math.sqrt(O-H),I=U-L,D=U+L;if(D<0)return null;if(I<0)return this.at(D,E);return this.at(I,E)}intersectsSphere(N){if(N.radius<0)return!1;return this.distanceSqToPoint(N.center)<=N.radius*N.radius}distanceToPlane(N){let E=N.normal.dot(this.direction);if(E===0){if(N.distanceToPoint(this.origin)===0)return 0;return null}let U=-(this.origin.dot(N.normal)+N.constant)/E;return U>=0?U:null}intersectPlane(N,E){let U=this.distanceToPlane(N);if(U===null)return null;return this.at(U,E)}intersectsPlane(N){let E=N.distanceToPoint(this.origin);if(E===0)return!0;if(N.normal.dot(this.direction)*E<0)return!0;return!1}intersectBox(N,E){let U,H,O,L,I,D,f=1/this.direction.x,W=1/this.direction.y,Z=1/this.direction.z,J=this.origin;if(f>=0)U=(N.min.x-J.x)*f,H=(N.max.x-J.x)*f;else U=(N.max.x-J.x)*f,H=(N.min.x-J.x)*f;if(W>=0)O=(N.min.y-J.y)*W,L=(N.max.y-J.y)*W;else O=(N.max.y-J.y)*W,L=(N.min.y-J.y)*W;if(U>L||O>H)return null;if(O>U||isNaN(U))U=O;if(L<H||isNaN(H))H=L;if(Z>=0)I=(N.min.z-J.z)*Z,D=(N.max.z-J.z)*Z;else I=(N.max.z-J.z)*Z,D=(N.min.z-J.z)*Z;if(U>D||I>H)return null;if(I>U||U!==U)U=I;if(D<H||H!==H)H=D;if(H<0)return null;return this.at(U>=0?U:H,E)}intersectsBox(N){return this.intersectBox(N,I1)!==null}intersectTriangle(N,E,U,H,O){let L=this.origin,I=this.direction,D=I.x,f=I.y,W=I.z,Z=N.x-L.x,J=N.y-L.y,$=N.z-L.z,R=E.x-L.x,M=E.y-L.y,C=E.z-L.z,Y=U.x-L.x,Q=U.y-L.y,w=U.z-L.z,B=Math.abs(D),K=Math.abs(f),q=Math.abs(W),F,_,X,S,p,T,b,t,A,l,r,d;if(B>=K&&B>=q)if(X=D,T=Z,A=R,d=Y,D>=0)F=f,_=W,S=J,p=$,b=M,t=C,l=Q,r=w;else F=W,_=f,S=$,p=J,b=C,t=M,l=w,r=Q;else if(K>=q)if(X=f,T=J,A=M,d=Q,f>=0)F=W,_=D,S=$,p=Z,b=C,t=R,l=w,r=Y;else F=D,_=W,S=Z,p=$,b=R,t=C,l=Y,r=w;else if(X=W,T=$,A=C,d=w,W>=0)F=D,_=f,S=Z,p=J,b=R,t=M,l=Y,r=Q;else F=f,_=D,S=J,p=Z,b=M,t=R,l=Q,r=Y;if(X===0)return null;let n=F/X,c=_/X,m=1/X,E0=S-n*T,P0=p-c*T,g=b-n*A,f0=t-c*A,G0=l-n*d,k0=r-c*d,A0=G0*f0-k0*g,F0=E0*k0-P0*G0,N3=g*P0-f0*E0;if(H){if(A0<0||F0<0||N3<0)return null}else if((A0<0||F0<0||N3<0)&&(A0>0||F0>0||N3>0))return null;let u0=A0+F0+N3;if(u0===0)return null;let y0=m*(A0*T+F0*A+N3*d);if(u0>0?y0<0:y0>0)return null;return this.at(y0/u0,O)}applyMatrix4(N){return this.origin.applyMatrix4(N),this.direction.transformDirection(N),this}equals(N){return N.origin.equals(this.origin)&&N.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class uN extends B3{constructor(N){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new M0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new FN,this.combine=Z9,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(N)}copy(N){return super.copy(N),this.color.copy(N.color),this.map=N.map,this.lightMap=N.lightMap,this.lightMapIntensity=N.lightMapIntensity,this.aoMap=N.aoMap,this.aoMapIntensity=N.aoMapIntensity,this.specularMap=N.specularMap,this.alphaMap=N.alphaMap,this.envMap=N.envMap,this.envMapRotation.copy(N.envMapRotation),this.combine=N.combine,this.reflectivity=N.reflectivity,this.refractionRatio=N.refractionRatio,this.wireframe=N.wireframe,this.wireframeLinewidth=N.wireframeLinewidth,this.wireframeLinecap=N.wireframeLinecap,this.wireframeLinejoin=N.wireframeLinejoin,this.fog=N.fog,this}}var Z6=new C0,t1=new $N,g9=new z3,$6=new z,u9=new z,l9=new z,i9=new z,WO=new z,n9=new z,J6=new z,m9=new z;class M3 extends p0{constructor(N=new C3,E=new uN){super();this.isMesh=!0,this.type="Mesh",this.geometry=N,this.material=E,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(N,E){if(super.copy(N,E),N.morphTargetInfluences!==void 0)this.morphTargetInfluences=N.morphTargetInfluences.slice();if(N.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},N.morphTargetDictionary);return this.material=Array.isArray(N.material)?N.material.slice():N.material,this.geometry=N.geometry,this}updateMorphTargets(){let E=this.geometry.morphAttributes,U=Object.keys(E);if(U.length>0){let H=E[U[0]];if(H!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let O=0,L=H.length;O<L;O++){let I=H[O].name||String(O);this.morphTargetInfluences.push(0),this.morphTargetDictionary[I]=O}}}}getVertexPosition(N,E){let U=this.geometry,H=U.attributes.position,O=U.morphAttributes.position,L=U.morphTargetsRelative;E.fromBufferAttribute(H,N);let I=this.morphTargetInfluences;if(O&&I){n9.set(0,0,0);for(let D=0,f=O.length;D<f;D++){let W=I[D],Z=O[D];if(W===0)continue;if(WO.fromBufferAttribute(Z,N),L)n9.addScaledVector(WO,W);else n9.addScaledVector(WO.sub(E),W)}E.add(n9)}return E}intersectsFrustum(N){return N.intersectsObject(this)}raycast(N,E){let U=this.geometry,H=this.material,O=this.matrixWorld;if(H===void 0)return;if(U.boundingSphere===null)U.computeBoundingSphere();if(g9.copy(U.boundingSphere),g9.applyMatrix4(O),t1.copy(N.ray).recast(N.near),g9.containsPoint(t1.origin)===!1){if(t1.intersectSphere(g9,$6)===null)return;if(t1.origin.distanceToSquared($6)>(N.far-N.near)**2)return}if(Z6.copy(O).invert(),t1.copy(N.ray).applyMatrix4(Z6),U.boundingBox!==null){if(t1.intersectsBox(U.boundingBox)===!1)return}this._computeIntersections(N,E,t1)}_computeIntersections(N,E,U){let H,O=this.geometry,L=this.material,I=O.index,D=O.attributes.position,f=O.attributes.uv,W=O.attributes.uv1,Z=O.attributes.normal,J=O.groups,$=O.drawRange;if(I!==null)if(Array.isArray(L))for(let R=0,M=J.length;R<M;R++){let C=J[R],Y=L[C.materialIndex],Q=Math.max(C.start,$.start),w=Math.min(I.count,Math.min(C.start+C.count,$.start+$.count));for(let B=Q,K=w;B<K;B+=3){let q=I.getX(B),F=I.getX(B+1),_=I.getX(B+2);if(H=o9(this,Y,N,U,f,W,Z,q,F,_),H)H.faceIndex=Math.floor(B/3),H.face.materialIndex=C.materialIndex,E.push(H)}}else{let R=Math.max(0,$.start),M=Math.min(I.count,$.start+$.count);for(let C=R,Y=M;C<Y;C+=3){let Q=I.getX(C),w=I.getX(C+1),B=I.getX(C+2);if(H=o9(this,L,N,U,f,W,Z,Q,w,B),H)H.faceIndex=Math.floor(C/3),E.push(H)}}else if(D!==void 0)if(Array.isArray(L))for(let R=0,M=J.length;R<M;R++){let C=J[R],Y=L[C.materialIndex],Q=Math.max(C.start,$.start),w=Math.min(D.count,Math.min(C.start+C.count,$.start+$.count));for(let B=Q,K=w;B<K;B+=3){let q=B,F=B+1,_=B+2;if(H=o9(this,Y,N,U,f,W,Z,q,F,_),H)H.faceIndex=Math.floor(B/3),H.face.materialIndex=C.materialIndex,E.push(H)}}else{let R=Math.max(0,$.start),M=Math.min(D.count,$.start+$.count);for(let C=R,Y=M;C<Y;C+=3){let Q=C,w=C+1,B=C+2;if(H=o9(this,L,N,U,f,W,Z,Q,w,B),H)H.faceIndex=Math.floor(C/3),E.push(H)}}}}function tf(N,E,U,H,O,L,I,D){let f;if(E.side===J3)f=H.intersectTriangle(I,L,O,!0,D);else f=H.intersectTriangle(O,L,I,E.side===WN,D);if(f===null)return null;m9.copy(D),m9.applyMatrix4(N.matrixWorld);let W=U.ray.origin.distanceTo(m9);if(W<U.near||W>U.far)return null;return{distance:W,point:m9.clone(),object:N}}function o9(N,E,U,H,O,L,I,D,f,W){N.getVertexPosition(D,u9),N.getVertexPosition(f,l9),N.getVertexPosition(W,i9);let Z=tf(N,E,U,H,u9,l9,i9,J6);if(Z){let J=new z;if(vN.getBarycoord(J6,u9,l9,i9,J),O)Z.uv=vN.getInterpolatedAttribute(O,D,f,W,J,new Q0);if(L)Z.uv1=vN.getInterpolatedAttribute(L,D,f,W,J,new Q0);if(I){if(Z.normal=vN.getInterpolatedAttribute(I,D,f,W,J,new z),Z.normal.dot(H.direction)>0)Z.normal.multiplyScalar(-1)}let $={a:D,b:f,c:W,normal:new z,materialIndex:0};vN.getNormal(u9,l9,i9,$.normal),Z.face=$,Z.barycoord=J}return Z}var iU=new l0,Y6=new l0,Q6=new l0,rf=new l0,R6=new C0,s9=new z,ZO=new z3,M6=new C0,$O=new $N;class a9 extends M3{constructor(N,E){super(N,E);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=TH,this.bindMatrix=new C0,this.bindMatrixInverse=new C0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let N=this.geometry;if(this.boundingBox===null)this.boundingBox=new p3;this.boundingBox.makeEmpty();let E=N.getAttribute("position");for(let U=0;U<E.count;U++)this.getVertexPosition(U,s9),this.boundingBox.expandByPoint(s9)}computeBoundingSphere(){let N=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new z3;this.boundingSphere.makeEmpty();let E=N.getAttribute("position");for(let U=0;U<E.count;U++)this.getVertexPosition(U,s9),this.boundingSphere.expandByPoint(s9)}copy(N,E){if(super.copy(N,E),this.bindMode=N.bindMode,this.bindMatrix.copy(N.bindMatrix),this.bindMatrixInverse.copy(N.bindMatrixInverse),this.skeleton=N.skeleton,N.boundingBox!==null)this.boundingBox=N.boundingBox.clone();if(N.boundingSphere!==null)this.boundingSphere=N.boundingSphere.clone();return this}raycast(N,E){let U=this.material,H=this.matrixWorld;if(U===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ZO.copy(this.boundingSphere),ZO.applyMatrix4(H),N.ray.intersectsSphere(ZO)===!1)return;if(M6.copy(H).invert(),$O.copy(N.ray).applyMatrix4(M6),this.boundingBox!==null){if($O.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(N,E,$O)}getVertexPosition(N,E){return super.getVertexPosition(N,E),this.applyBoneTransform(N,E),E}bind(N,E){if(this.skeleton=N,E===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),E=this.matrixWorld;this.bindMatrix.copy(E),this.bindMatrixInverse.copy(E).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let N=new l0,E=this.geometry.attributes.skinWeight;for(let U=0,H=E.count;U<H;U++){N.fromBufferAttribute(E,U);let O=1/N.manhattanLength();if(O!==1/0)N.multiplyScalar(O);else N.set(1,0,0,0);E.setXYZW(U,N.x,N.y,N.z,N.w)}}updateMatrixWorld(N){if(super.updateMatrixWorld(N),this.bindMode===TH)this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode===T8)this.bindMatrixInverse.copy(this.bindMatrix).invert();else W0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(N,E){let U=this.skeleton,H=this.geometry;if(Y6.fromBufferAttribute(H.attributes.skinIndex,N),Q6.fromBufferAttribute(H.attributes.skinWeight,N),E.isVector4)iU.copy(E),E.set(0,0,0,0);else iU.set(...E,1),E.set(0,0,0);iU.applyMatrix4(this.bindMatrix);for(let O=0;O<4;O++){let L=Q6.getComponent(O);if(L!==0){let I=Y6.getComponent(O);R6.multiplyMatrices(U.bones[I].matrixWorld,U.boneInverses[I]),E.addScaledVector(rf.copy(iU).applyMatrix4(R6),L)}}if(E.isVector4)E.w=iU.w;return E.applyMatrix4(this.bindMatrixInverse)}}class yE extends p0{constructor(){super();this.isBone=!0,this.type="Bone"}}class r1 extends E3{constructor(N=null,E=1,U=1,H,O,L,I,D,f=L3,W=L3,Z,J){super(null,L,I,D,f,W,H,O,Z,J);this.isDataTexture=!0,this.image={data:N,width:E,height:U},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var X6=new C0,ef=new C0;class nU{constructor(N=[],E=[]){this.uuid=A3(),this.bones=N.slice(0),this.boneInverses=E,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let N=this.bones,E=this.boneInverses;if(this.boneMatrices=new Float32Array(N.length*16),E.length===0)this.calculateInverses();else if(N.length!==E.length){W0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let U=0,H=this.bones.length;U<H;U++)this.boneInverses.push(new C0)}}calculateInverses(){this.boneInverses.length=0;for(let N=0,E=this.bones.length;N<E;N++){let U=new C0;if(this.bones[N])U.copy(this.bones[N].matrixWorld).invert();this.boneInverses.push(U)}}pose(){for(let N=0,E=this.bones.length;N<E;N++){let U=this.bones[N];if(U)U.matrixWorld.copy(this.boneInverses[N]).invert()}for(let N=0,E=this.bones.length;N<E;N++){let U=this.bones[N];if(U){if(U.parent&&U.parent.isBone)U.matrix.copy(U.parent.matrixWorld).invert(),U.matrix.multiply(U.matrixWorld);else U.matrix.copy(U.matrixWorld);U.matrix.decompose(U.position,U.quaternion,U.scale)}}}update(){let N=this.bones,E=this.boneInverses,U=this.boneMatrices,H=this.boneTexture;for(let O=0,L=N.length;O<L;O++){let I=N[O]?N[O].matrixWorld:ef;X6.multiplyMatrices(I,E[O]),X6.toArray(U,O*16)}if(H!==null)H.needsUpdate=!0}clone(){return new nU(this.bones,this.boneInverses)}computeBoneTexture(){let N=Math.sqrt(this.bones.length*4);N=Math.ceil(N/4)*4,N=Math.max(N,4);let E=new Float32Array(N*N*4);E.set(this.boneMatrices);let U=new r1(E,N,N,c3,K3);return U.needsUpdate=!0,this.boneMatrices=E,this.boneTexture=U,this}getBoneByName(N){for(let E=0,U=this.bones.length;E<U;E++){let H=this.bones[E];if(H.name===N)return H}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(N,E){this.uuid=N.uuid;for(let U=0,H=N.bones.length;U<H;U++){let O=N.bones[U],L=E[O];if(L===void 0)W0("Skeleton: No bone found with UUID:",O),L=new yE;this.bones.push(L),this.boneInverses.push(new C0().fromArray(N.boneInverses[U]))}return this.init(),this}toJSON(){let N={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};N.uuid=this.uuid;let E=this.bones,U=this.boneInverses;for(let H=0,O=E.length;H<O;H++){let L=E[H];N.bones.push(L.uuid);let I=U[H];N.boneInverses.push(I.toArray())}return N}}class D1 extends k3{constructor(N,E,U,H=1){super(N,E,U);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=H}copy(N){return super.copy(N),this.meshPerAttribute=N.meshPerAttribute,this}toJSON(){let N=super.toJSON();return N.meshPerAttribute=this.meshPerAttribute,N.isInstancedBufferAttribute=!0,N}}var bE=new C0,P6=new C0,t9=[],G6=new p3,NW=new C0,mU=new M3,oU=new z3;class r9 extends M3{constructor(N,E,U){super(N,E);this.isInstancedMesh=!0,this.instanceMatrix=new D1(new Float32Array(U*16),16),this.instanceColor=null,this.morphTexture=null,this.count=U,this.boundingBox=null,this.boundingSphere=null;for(let H=0;H<U;H++)this.setMatrixAt(H,NW)}computeBoundingBox(){let N=this.geometry,E=this.count;if(this.boundingBox===null)this.boundingBox=new p3;if(N.boundingBox===null)N.computeBoundingBox();this.boundingBox.makeEmpty();for(let U=0;U<E;U++)this.getMatrixAt(U,bE),G6.copy(N.boundingBox).applyMatrix4(bE),this.boundingBox.union(G6)}computeBoundingSphere(){let N=this.geometry,E=this.count;if(this.boundingSphere===null)this.boundingSphere=new z3;if(N.boundingSphere===null)N.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let U=0;U<E;U++)this.getMatrixAt(U,bE),oU.copy(N.boundingSphere).applyMatrix4(bE),this.boundingSphere.union(oU)}copy(N,E){if(super.copy(N,E),this.instanceMatrix.copy(N.instanceMatrix),N.morphTexture!==null)this.morphTexture=N.morphTexture.clone();if(N.instanceColor!==null)this.instanceColor=N.instanceColor.clone();if(this.count=N.count,N.boundingBox!==null)this.boundingBox=N.boundingBox.clone();if(N.boundingSphere!==null)this.boundingSphere=N.boundingSphere.clone();return this}getColorAt(N,E){if(this.instanceColor===null)return E.setRGB(1,1,1);else return E.fromArray(this.instanceColor.array,N*3)}getMatrixAt(N,E){return E.fromArray(this.instanceMatrix.array,N*16)}getMorphAt(N,E){let U=E.morphTargetInfluences,H=this.morphTexture.source.data.data,O=U.length+1,L=N*O+1;for(let I=0;I<U.length;I++)U[I]=H[L+I]}raycast(N,E){let U=this.matrixWorld,H=this.count;if(mU.geometry=this.geometry,mU.material=this.material,mU.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(oU.copy(this.boundingSphere),oU.applyMatrix4(U),N.ray.intersectsSphere(oU)===!1)return;for(let O=0;O<H;O++){this.getMatrixAt(O,bE),P6.multiplyMatrices(U,bE),mU.matrixWorld=P6,mU.raycast(N,t9);for(let L=0,I=t9.length;L<I;L++){let D=t9[L];D.instanceId=O,D.object=this,E.push(D)}t9.length=0}}setColorAt(N,E){if(this.instanceColor===null)this.instanceColor=new D1(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return E.toArray(this.instanceColor.array,N*3),this}setMatrixAt(N,E){return E.toArray(this.instanceMatrix.array,N*16),this}setMorphAt(N,E){let U=E.morphTargetInfluences,H=U.length+1;if(this.morphTexture===null)this.morphTexture=new r1(new Float32Array(H*this.count),H,this.count,YE,K3);let O=this.morphTexture.source.data.data,L=0;for(let f=0;f<U.length;f++)L+=U[f];let I=this.geometry.morphTargetsRelative?1:1-L,D=H*N;return O[D]=I,O.set(U,D+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var e1=new z3,EW=new Q0(0.5,0.5),e9=new z;class lN{constructor(N=new ON,E=new ON,U=new ON,H=new ON,O=new ON,L=new ON){this.planes=[N,E,U,H,O,L]}set(N,E,U,H,O,L){let I=this.planes;return I[0].copy(N),I[1].copy(E),I[2].copy(U),I[3].copy(H),I[4].copy(O),I[5].copy(L),this}copy(N){let E=this.planes;for(let U=0;U<6;U++)E[U].copy(N.planes[U]);return this}setFromProjectionMatrix(N,E=l3,U=!1){let H=this.planes,O=N.elements,L=O[0],I=O[1],D=O[2],f=O[3],W=O[4],Z=O[5],J=O[6],$=O[7],R=O[8],M=O[9],C=O[10],Y=O[11],Q=O[12],w=O[13],B=O[14],K=O[15];if(H[0].setComponents(f-L,$-W,Y-R,K-Q).normalize(),H[1].setComponents(f+L,$+W,Y+R,K+Q).normalize(),H[2].setComponents(f+I,$+Z,Y+M,K+w).normalize(),H[3].setComponents(f-I,$-Z,Y-M,K-w).normalize(),U)H[4].setComponents(D,J,C,B).normalize(),H[5].setComponents(f-D,$-J,Y-C,K-B).normalize();else if(H[4].setComponents(f-D,$-J,Y-C,K-B).normalize(),E===l3)H[5].setComponents(f+D,$+J,Y+C,K+B).normalize();else if(E===N1)H[5].setComponents(D,J,C,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+E);return this}intersectsObject(N){if(N.boundingSphere!==void 0){if(N.boundingSphere===null)N.computeBoundingSphere();e1.copy(N.boundingSphere).applyMatrix4(N.matrixWorld)}else{let E=N.geometry;if(E.boundingSphere===null)E.computeBoundingSphere();e1.copy(E.boundingSphere).applyMatrix4(N.matrixWorld)}return this.intersectsSphere(e1)}intersectsSprite(N){e1.center.set(0,0,0);let E=EW.distanceTo(N.center);return e1.radius=0.7071067811865476+E,e1.applyMatrix4(N.matrixWorld),this.intersectsSphere(e1)}intersectsSphere(N){let E=this.planes,U=N.center,H=-N.radius;for(let O=0;O<6;O++)if(E[O].distanceToPoint(U)<H)return!1;return!0}intersectsBox(N){let E=this.planes;for(let U=0;U<6;U++){let H=E[U];if(e9.x=H.normal.x>0?N.max.x:N.min.x,e9.y=H.normal.y>0?N.max.y:N.min.y,e9.z=H.normal.z>0?N.max.z:N.min.z,H.distanceToPoint(e9)<0)return!1}return!0}containsPoint(N){let E=this.planes;for(let U=0;U<6;U++)if(E[U].distanceToPoint(N)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var K6=new C0;class NH{constructor(){this.coordinateSystem=l3,this._frustums=[],this._count=0}setFromArrayCamera(N){let E=N.cameras,U=this._frustums;for(let H=0;H<E.length;H++){let O=E[H];if(K6.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),U[H]===void 0)U[H]=new lN;U[H].setFromProjectionMatrix(K6,O.coordinateSystem,O.reversedDepth)}return this._count=E.length,this}intersectsObject(N){let E=this._frustums;for(let U=0;U<this._count;U++)if(E[U].intersectsObject(N))return!0;return!1}intersectsSprite(N){let E=this._frustums;for(let U=0;U<this._count;U++)if(E[U].intersectsSprite(N))return!0;return!1}intersectsSphere(N){let E=this._frustums;for(let U=0;U<this._count;U++)if(E[U].intersectsSphere(N))return!0;return!1}intersectsBox(N){let E=this._frustums;for(let U=0;U<this._count;U++)if(E[U].intersectsBox(N))return!0;return!1}containsPoint(N){let E=this._frustums;for(let U=0;U<this._count;U++)if(E[U].containsPoint(N))return!0;return!1}copy(N){this.coordinateSystem=N.coordinateSystem;let E=this._frustums,U=N._frustums;for(let H=0;H<N._count;H++){if(E[H]===void 0)E[H]=new lN;E[H].copy(U[H])}return this._count=N._count,this}clone(){return new NH().copy(this)}}class cE extends B3{constructor(N){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new M0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(N)}copy(N){return super.copy(N),this.color.copy(N.color),this.map=N.map,this.linewidth=N.linewidth,this.linecap=N.linecap,this.linejoin=N.linejoin,this.fog=N.fog,this}}var HH=new z,OH=new z,C6=new C0,sU=new $N,EH=new z3,JO=new z,S6=new z;class F1 extends p0{constructor(N=new C3,E=new cE){super();this.isLine=!0,this.type="Line",this.geometry=N,this.material=E,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(N,E){return super.copy(N,E),this.material=Array.isArray(N.material)?N.material.slice():N.material,this.geometry=N.geometry,this}computeLineDistances(){let N=this.geometry;if(N.index===null){let E=N.attributes.position,U=[0];for(let H=1,O=E.count;H<O;H++)HH.fromBufferAttribute(E,H-1),OH.fromBufferAttribute(E,H),U[H]=U[H-1],U[H]+=HH.distanceTo(OH);N.setAttribute("lineDistance",new T3(U,1))}else W0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(N){return N.intersectsObject(this)}raycast(N,E){let U=this.geometry,H=this.matrixWorld,O=N.params.Line.threshold,L=U.drawRange;if(U.boundingSphere===null)U.computeBoundingSphere();if(EH.copy(U.boundingSphere),EH.applyMatrix4(H),EH.radius+=O,N.ray.intersectsSphere(EH)===!1)return;C6.copy(H).invert(),sU.copy(N.ray).applyMatrix4(C6);let I=O/((this.scale.x+this.scale.y+this.scale.z)/3),D=I*I,f=this.isLineSegments?2:1,W=U.index,J=U.attributes.position;if(W!==null){let $=Math.max(0,L.start),R=Math.min(W.count,L.start+L.count);for(let M=$,C=R-1;M<C;M+=f){let Y=W.getX(M),Q=W.getX(M+1),w=UH(this,N,sU,D,Y,Q,M);if(w)E.push(w)}if(this.isLineLoop){let M=W.getX(R-1),C=W.getX($),Y=UH(this,N,sU,D,M,C,R-1);if(Y)E.push(Y)}}else{let $=Math.max(0,L.start),R=Math.min(J.count,L.start+L.count);for(let M=$,C=R-1;M<C;M+=f){let Y=UH(this,N,sU,D,M,M+1,M);if(Y)E.push(Y)}if(this.isLineLoop){let M=UH(this,N,sU,D,R-1,$,R-1);if(M)E.push(M)}}}updateMorphTargets(){let E=this.geometry.morphAttributes,U=Object.keys(E);if(U.length>0){let H=E[U[0]];if(H!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let O=0,L=H.length;O<L;O++){let I=H[O].name||String(O);this.morphTargetInfluences.push(0),this.morphTargetDictionary[I]=O}}}}}function UH(N,E,U,H,O,L,I){let D=N.geometry.attributes.position;if(HH.fromBufferAttribute(D,O),OH.fromBufferAttribute(D,L),U.distanceSqToSegment(HH,OH,JO,S6)>H)return;JO.applyMatrix4(N.matrixWorld);let W=E.ray.origin.distanceTo(JO);if(W<E.near||W>E.far)return;return{distance:W,point:S6.clone().applyMatrix4(N.matrixWorld),index:I,face:null,faceIndex:null,barycoord:null,object:N}}var V6=new z,q6=new z;class LH extends F1{constructor(N,E){super(N,E);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let N=this.geometry;if(N.index===null){let E=N.attributes.position,U=[];for(let H=0,O=E.count;H<O;H+=2)V6.fromBufferAttribute(E,H),q6.fromBufferAttribute(E,H+1),U[H]=H===0?0:U[H-1],U[H+1]=U[H]+V6.distanceTo(q6);N.setAttribute("lineDistance",new T3(U,1))}else W0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class IH extends F1{constructor(N,E){super(N,E);this.isLineLoop=!0,this.type="LineLoop"}}class pE extends B3{constructor(N){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new M0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(N)}copy(N){return super.copy(N),this.color.copy(N.color),this.map=N.map,this.alphaMap=N.alphaMap,this.size=N.size,this.sizeAttenuation=N.sizeAttenuation,this.fog=N.fog,this}}var F6=new C0,YO=new $N,DH=new z3,fH=new z;class WH extends p0{constructor(N=new C3,E=new pE){super();this.isPoints=!0,this.type="Points",this.geometry=N,this.material=E,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(N,E){return super.copy(N,E),this.material=Array.isArray(N.material)?N.material.slice():N.material,this.geometry=N.geometry,this}intersectsFrustum(N){return N.intersectsObject(this)}raycast(N,E){let U=this.geometry,H=this.matrixWorld,O=N.params.Points.threshold,L=U.drawRange;if(U.boundingSphere===null)U.computeBoundingSphere();if(DH.copy(U.boundingSphere),DH.applyMatrix4(H),DH.radius+=O,N.ray.intersectsSphere(DH)===!1)return;F6.copy(H).invert(),YO.copy(N.ray).applyMatrix4(F6);let I=O/((this.scale.x+this.scale.y+this.scale.z)/3),D=I*I,f=U.index,Z=U.attributes.position;if(f!==null){let J=Math.max(0,L.start),$=Math.min(f.count,L.start+L.count);for(let R=J,M=$;R<M;R++){let C=f.getX(R);fH.fromBufferAttribute(Z,C),v6(fH,C,D,H,N,E,this)}}else{let J=Math.max(0,L.start),$=Math.min(Z.count,L.start+L.count);for(let R=J,M=$;R<M;R++)fH.fromBufferAttribute(Z,R),v6(fH,R,D,H,N,E,this)}}updateMorphTargets(){let E=this.geometry.morphAttributes,U=Object.keys(E);if(U.length>0){let H=E[U[0]];if(H!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let O=0,L=H.length;O<L;O++){let I=H[O].name||String(O);this.morphTargetInfluences.push(0),this.morphTargetDictionary[I]=O}}}}}function v6(N,E,U,H,O,L,I){let D=YO.distanceSqToPoint(N);if(D<U){let f=new z;YO.closestPointToPoint(N,f),f.applyMatrix4(H);let W=O.ray.origin.distanceTo(f);if(W<O.near||W>O.far)return;L.push({distance:W,distanceToRay:Math.sqrt(D),point:f,index:E,face:null,faceIndex:null,barycoord:null,object:I})}}class aU extends E3{constructor(N=[],E=gN,U,H,O,L,I,D,f,W){super(N,E,U,H,O,L,I,D,f,W);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(N){this.image=N}}class iN extends E3{constructor(N,E,U=y3,H,O,L,I=L3,D=L3,f,W=ZN,Z=1){if(W!==ZN&&W!==TN)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let J={width:N,height:E,depth:Z};super(J,H,O,L,I,D,W,U,f);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(N){return super.copy(N),this.source=new m1(Object.assign({},N.image)),this.compareFunction=N.compareFunction,this}toJSON(N){let E=super.toJSON(N);return E.compareFunction=this.compareFunction,E}}class QO extends iN{constructor(N,E=y3,U=gN,H,O,L=L3,I=L3,D,f=ZN){let W={width:N,height:N,depth:1},Z=[W,W,W,W,W,W];super(N,N,E,U,H,O,L,I,D,f);this.image=Z,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(N){this.image=N}}class tU extends E3{constructor(N=null){super();this.sourceTexture=N,this.isExternalTexture=!0}copy(N){return super.copy(N),this.sourceTexture=N.sourceTexture,this}}class v1 extends C3{constructor(N=1,E=1,U=1,H=1,O=1,L=1){super();this.type="BoxGeometry",this.parameters={width:N,height:E,depth:U,widthSegments:H,heightSegments:O,depthSegments:L};let I=this;H=Math.floor(H),O=Math.floor(O),L=Math.floor(L);let D=[],f=[],W=[],Z=[],J=0,$=0;R("z","y","x",-1,-1,U,E,N,L,O,0),R("z","y","x",1,-1,U,E,-N,L,O,1),R("x","z","y",1,1,N,U,E,H,L,2),R("x","z","y",1,-1,N,U,-E,H,L,3),R("x","y","z",1,-1,N,E,U,H,O,4),R("x","y","z",-1,-1,N,E,-U,H,O,5),this.setIndex(D),this.setAttribute("position",new T3(f,3)),this.setAttribute("normal",new T3(W,3)),this.setAttribute("uv",new T3(Z,2));function R(M,C,Y,Q,w,B,K,q,F,_,X){let S=B/F,p=K/_,T=B/2,b=K/2,t=q/2,A=F+1,l=_+1,r=0,d=0,n=new z;for(let c=0;c<l;c++){let m=c*p-b;for(let E0=0;E0<A;E0++){let P0=E0*S-T;n[M]=P0*Q,n[C]=m*w,n[Y]=t,f.push(n.x,n.y,n.z),n[M]=0,n[C]=0,n[Y]=q>0?1:-1,W.push(n.x,n.y,n.z),Z.push(E0/F),Z.push(1-c/_),r+=1}}for(let c=0;c<_;c++)for(let m=0;m<F;m++){let E0=J+m+A*c,P0=J+m+A*(c+1),g=J+(m+1)+A*(c+1),f0=J+(m+1)+A*c;D.push(E0,P0,f0),D.push(P0,g,f0),d+=6}I.addGroup($,d,X),$+=d,J+=r}}copy(N){return super.copy(N),this.parameters=Object.assign({},N.parameters),this}static fromJSON(N){return new v1(N.width,N.height,N.depth,N.widthSegments,N.heightSegments,N.depthSegments)}}class gE extends C3{constructor(N=1,E=1,U=1,H=1){super();this.type="PlaneGeometry",this.parameters={width:N,height:E,widthSegments:U,heightSegments:H};let O=N/2,L=E/2,I=Math.floor(U),D=Math.floor(H),f=I+1,W=D+1,Z=N/I,J=E/D,$=[],R=[],M=[],C=[];for(let Y=0;Y<W;Y++){let Q=Y*J-L;for(let w=0;w<f;w++){let B=w*Z-O;R.push(B,-Q,0),M.push(0,0,1),C.push(w/I),C.push(1-Y/D)}}for(let Y=0;Y<D;Y++)for(let Q=0;Q<I;Q++){let w=Q+f*Y,B=Q+f*(Y+1),K=Q+1+f*(Y+1),q=Q+1+f*Y;$.push(w,B,q),$.push(B,K,q)}this.setIndex($),this.setAttribute("position",new T3(R,3)),this.setAttribute("normal",new T3(M,3)),this.setAttribute("uv",new T3(C,2))}copy(N){return super.copy(N),this.parameters=Object.assign({},N.parameters),this}static fromJSON(N){return new gE(N.width,N.height,N.widthSegments,N.heightSegments)}}function f1(N){let E={};for(let U in N){E[U]={};for(let H in N[U]){let O=N[U][H];if(w6(O))if(O.isRenderTargetTexture)W0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),E[U][H]=null;else E[U][H]=O.clone();else if(Array.isArray(O))if(w6(O[0])){let L=[];for(let I=0,D=O.length;I<D;I++)L[I]=O[I].clone();E[U][H]=L}else E[U][H]=O.slice();else E[U][H]=O}}return E}function NN(N){let E={};for(let U=0;U<N.length;U++){let H=f1(N[U]);for(let O in H)E[O]=H[O]}return E}function w6(N){return N&&(N.isColor||N.isMatrix3||N.isMatrix4||N.isVector2||N.isVector3||N.isVector4||N.isTexture||N.isQuaternion)}function z6(N){let E=[];for(let U=0;U<N.length;U++)E.push(N[U].clone());return E}function ZH(N){let E=N.getRenderTarget();if(E===null)return N.outputColorSpace;if(E.isXRRenderTarget===!0)return E.texture.colorSpace;return T0.workingColorSpace}var B6={clone:f1,merge:NN};var _6=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var A6=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;class JN extends B3{constructor(N){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_6,this.fragmentShader=A6,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,N!==void 0)this.setValues(N)}copy(N){return super.copy(N),this.fragmentShader=N.fragmentShader,this.vertexShader=N.vertexShader,this.uniforms=f1(N.uniforms),this.uniformsGroups=z6(N.uniformsGroups),this.defines=Object.assign({},N.defines),this.wireframe=N.wireframe,this.wireframeLinewidth=N.wireframeLinewidth,this.fog=N.fog,this.lights=N.lights,this.clipping=N.clipping,this.extensions=Object.assign({},N.extensions),this.glslVersion=N.glslVersion,this.defaultAttributeValues=Object.assign({},N.defaultAttributeValues),this.index0AttributeName=N.index0AttributeName,this.uniformsNeedUpdate=N.uniformsNeedUpdate,this}toJSON(N){let E=super.toJSON(N);E.glslVersion=this.glslVersion,E.uniforms={};for(let H in this.uniforms){let L=this.uniforms[H].value;if(L&&L.isTexture)E.uniforms[H]={type:"t",value:L.toJSON(N).uuid};else if(L&&L.isColor)E.uniforms[H]={type:"c",value:L.getHex()};else if(L&&L.isVector2)E.uniforms[H]={type:"v2",value:L.toArray()};else if(L&&L.isVector3)E.uniforms[H]={type:"v3",value:L.toArray()};else if(L&&L.isVector4)E.uniforms[H]={type:"v4",value:L.toArray()};else if(L&&L.isMatrix3)E.uniforms[H]={type:"m3",value:L.toArray()};else if(L&&L.isMatrix4)E.uniforms[H]={type:"m4",value:L.toArray()};else E.uniforms[H]={value:L}}if(Object.keys(this.defines).length>0)E.defines=this.defines;E.vertexShader=this.vertexShader,E.fragmentShader=this.fragmentShader,E.lights=this.lights,E.clipping=this.clipping;let U={};for(let H in this.extensions)if(this.extensions[H]===!0)U[H]=!0;if(Object.keys(U).length>0)E.extensions=U;return E}fromJSON(N,E){if(super.fromJSON(N,E),N.uniforms!==void 0)for(let U in N.uniforms){let H=N.uniforms[U];switch(this.uniforms[U]={},H.type){case"t":this.uniforms[U].value=E[H.value]||null;break;case"c":this.uniforms[U].value=new M0().setHex(H.value);break;case"v2":this.uniforms[U].value=new Q0().fromArray(H.value);break;case"v3":this.uniforms[U].value=new z().fromArray(H.value);break;case"v4":this.uniforms[U].value=new l0().fromArray(H.value);break;case"m3":this.uniforms[U].value=new _0().fromArray(H.value);break;case"m4":this.uniforms[U].value=new C0().fromArray(H.value);break;default:this.uniforms[U].value=H.value}}if(N.defines!==void 0)this.defines=N.defines;if(N.vertexShader!==void 0)this.vertexShader=N.vertexShader;if(N.fragmentShader!==void 0)this.fragmentShader=N.fragmentShader;if(N.glslVersion!==void 0)this.glslVersion=N.glslVersion;if(N.extensions!==void 0)for(let U in N.extensions)this.extensions[U]=N.extensions[U];if(N.lights!==void 0)this.lights=N.lights;if(N.clipping!==void 0)this.clipping=N.clipping;return this}}class RO extends JN{constructor(N){super(N);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class NE extends B3{constructor(N){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new M0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new M0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dU,this.normalScale=new Q0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new FN,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(N)}copy(N){return super.copy(N),this.defines={STANDARD:""},this.color.copy(N.color),this.roughness=N.roughness,this.metalness=N.metalness,this.map=N.map,this.lightMap=N.lightMap,this.lightMapIntensity=N.lightMapIntensity,this.aoMap=N.aoMap,this.aoMapIntensity=N.aoMapIntensity,this.emissive.copy(N.emissive),this.emissiveMap=N.emissiveMap,this.emissiveIntensity=N.emissiveIntensity,this.bumpMap=N.bumpMap,this.bumpScale=N.bumpScale,this.normalMap=N.normalMap,this.normalMapType=N.normalMapType,this.normalScale.copy(N.normalScale),this.displacementMap=N.displacementMap,this.displacementScale=N.displacementScale,this.displacementBias=N.displacementBias,this.roughnessMap=N.roughnessMap,this.metalnessMap=N.metalnessMap,this.alphaMap=N.alphaMap,this.envMap=N.envMap,this.envMapRotation.copy(N.envMapRotation),this.envMapIntensity=N.envMapIntensity,this.wireframe=N.wireframe,this.wireframeLinewidth=N.wireframeLinewidth,this.wireframeLinecap=N.wireframeLinecap,this.wireframeLinejoin=N.wireframeLinejoin,this.flatShading=N.flatShading,this.fog=N.fog,this}}class YN extends NE{constructor(N){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return h0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(E){this.ior=(1+0.4*E)/(1-0.4*E)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new M0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new M0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new M0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(N)}get anisotropy(){return this._anisotropy}set anisotropy(N){if(this._anisotropy>0!==N>0)this.version++;this._anisotropy=N}get clearcoat(){return this._clearcoat}set clearcoat(N){if(this._clearcoat>0!==N>0)this.version++;this._clearcoat=N}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(N){if(this._diffuseRoughness>0!==N>0)this.version++;this._diffuseRoughness=N}get iridescence(){return this._iridescence}set iridescence(N){if(this._iridescence>0!==N>0)this.version++;this._iridescence=N}get dispersion(){return this._dispersion}set dispersion(N){if(this._dispersion>0!==N>0)this.version++;this._dispersion=N}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(N){if(this._retroreflectivity>0!==N>0)this.version++;this._retroreflectivity=N}get sheen(){return this._sheen}set sheen(N){if(this._sheen>0!==N>0)this.version++;this._sheen=N}get transmission(){return this._transmission}set transmission(N){if(this._transmission>0!==N>0)this.version++;this._transmission=N}copy(N){return super.copy(N),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=N.anisotropy,this.anisotropyRotation=N.anisotropyRotation,this.anisotropyMap=N.anisotropyMap,this.clearcoat=N.clearcoat,this.clearcoatMap=N.clearcoatMap,this.clearcoatRoughness=N.clearcoatRoughness,this.clearcoatRoughnessMap=N.clearcoatRoughnessMap,this.clearcoatNormalMap=N.clearcoatNormalMap,this.clearcoatNormalScale.copy(N.clearcoatNormalScale),this.diffuseRoughness=N.diffuseRoughness,this.diffuseRoughnessMap=N.diffuseRoughnessMap,this.dispersion=N.dispersion,this.ior=N.ior,this.iridescence=N.iridescence,this.iridescenceMap=N.iridescenceMap,this.iridescenceIOR=N.iridescenceIOR,this.iridescenceThicknessRange=[...N.iridescenceThicknessRange],this.iridescenceThicknessMap=N.iridescenceThicknessMap,this.retroreflectivity=N.retroreflectivity,this.sheen=N.sheen,this.sheenColor.copy(N.sheenColor),this.sheenColorMap=N.sheenColorMap,this.sheenRoughness=N.sheenRoughness,this.sheenRoughnessMap=N.sheenRoughnessMap,this.transmission=N.transmission,this.transmissionMap=N.transmissionMap,this.thickness=N.thickness,this.thicknessMap=N.thicknessMap,this.attenuationDistance=N.attenuationDistance,this.attenuationColor.copy(N.attenuationColor),this.specularIntensity=N.specularIntensity,this.specularIntensityMap=N.specularIntensityMap,this.specularColor.copy(N.specularColor),this.specularColorMap=N.specularColorMap,this}}class MO extends B3{constructor(N){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j8,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(N)}copy(N){return super.copy(N),this.depthPacking=N.depthPacking,this.map=N.map,this.alphaMap=N.alphaMap,this.displacementMap=N.displacementMap,this.displacementScale=N.displacementScale,this.displacementBias=N.displacementBias,this.wireframe=N.wireframe,this.wireframeLinewidth=N.wireframeLinewidth,this}}class XO extends B3{constructor(N){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(N)}copy(N){return super.copy(N),this.map=N.map,this.alphaMap=N.alphaMap,this.displacementMap=N.displacementMap,this.displacementScale=N.displacementScale,this.displacementBias=N.displacementBias,this}}function nN(N,E){if(!N||N.constructor===E)return N;if(typeof E.BYTES_PER_ELEMENT==="number")return new E(N);return Array.prototype.slice.call(N)}function uE(N){return N!==void 0&&N.inTangents!==void 0&&N.outTangents!==void 0}function k6(N){function E(O,L){return N[O]-N[L]}let U=N.length,H=Array(U);for(let O=0;O!==U;++O)H[O]=O;return H.sort(E),H}function PO(N,E,U){let H=N.length,O=new N.constructor(H);for(let L=0,I=0;I!==H;++L){let D=U[L]*E;for(let f=0;f!==E;++f)O[I++]=N[D+f]}return O}function T6(N,E,U,H){let O=1,L=N[0];while(L!==void 0&&L[H]===void 0)L=N[O++];if(L===void 0)return;let I=L[H];if(I===void 0)return;if(Array.isArray(I))do{if(I=L[H],I!==void 0)E.push(L.time),U.push(...I);L=N[O++]}while(L!==void 0);else if(I.toArray!==void 0)do{if(I=L[H],I!==void 0)E.push(L.time),I.toArray(U,U.length);L=N[O++]}while(L!==void 0);else do{if(I=L[H],I!==void 0)E.push(L.time),U.push(I);L=N[O++]}while(L!==void 0)}class QN{constructor(N,E,U,H){this.parameterPositions=N,this._cachedIndex=0,this.resultBuffer=H!==void 0?H:new E.constructor(U),this.sampleValues=E,this.valueSize=U,this.settings=null,this.DefaultSettings_={}}evaluate(N){let E=this.parameterPositions,U=this._cachedIndex,H=E[U],O=E[U-1];U:{N:{let L;E:{H:if(!(N<H)){for(let I=U+2;;){if(H===void 0){if(N<O)break H;return U=E.length,this._cachedIndex=U,this.copySampleValue_(U-1)}if(U===I)break;if(O=H,H=E[++U],N<H)break N}L=E.length;break E}if(!(N>=O)){let I=E[1];if(N<I)U=2,O=I;for(let D=U-2;;){if(O===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(U===D)break;if(H=O,O=E[--U-1],N>=O)break N}L=U,U=0;break E}break U}while(U<L){let I=U+L>>>1;if(N<E[I])L=I;else U=I+1}if(H=E[U],O=E[U-1],O===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(H===void 0)return U=E.length,this._cachedIndex=U,this.copySampleValue_(U-1)}this._cachedIndex=U,this.intervalChanged_(U,O,H)}return this.interpolate_(U,O,N,H)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(N){let E=this.resultBuffer,U=this.sampleValues,H=this.valueSize,O=N*H;for(let L=0;L!==H;++L)E[L]=U[O+L];return E}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class GO extends QN{constructor(N,E,U,H){super(N,E,U,H);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jH,endingEnd:jH}}intervalChanged_(N,E,U){let H=this.parameterPositions,O=N-2,L=N+1,I=H[O],D=H[L];if(I===void 0)switch(this.getSettings_().endingStart){case xH:O=N,I=2*E-U;break;case yH:O=H.length-2,I=E+H[O]-H[O+1];break;default:O=N,I=U}if(D===void 0)switch(this.getSettings_().endingEnd){case xH:L=N,D=2*U-E;break;case yH:L=1,D=U+H[1]-H[0];break;default:L=N-1,D=E}let f=(U-E)*0.5,W=this.valueSize;this._weightPrev=f/(E-I),this._weightNext=f/(D-U),this._offsetPrev=O*W,this._offsetNext=L*W}interpolate_(N,E,U,H){let O=this.resultBuffer,L=this.sampleValues,I=this.valueSize,D=N*I,f=D-I,W=this._offsetPrev,Z=this._offsetNext,J=this._weightPrev,$=this._weightNext,R=(U-E)/(H-E),M=R*R,C=M*R,Y=-J*C+2*J*M-J*R,Q=(1+J)*C+(-1.5-2*J)*M+(-0.5+J)*R+1,w=(-1-$)*C+(1.5+$)*M+0.5*R,B=$*C-$*M;for(let K=0;K!==I;++K)O[K]=Y*L[W+K]+Q*L[f+K]+w*L[D+K]+B*L[Z+K];return O}}class KO extends QN{constructor(N,E,U,H){super(N,E,U,H)}interpolate_(N,E,U,H){let O=this.resultBuffer,L=this.sampleValues,I=this.valueSize,D=N*I,f=D-I,W=(U-E)/(H-E),Z=1-W;for(let J=0;J!==I;++J)O[J]=L[f+J]*Z+L[D+J]*W;return O}}class CO extends QN{constructor(N,E,U,H){super(N,E,U,H)}interpolate_(N){return this.copySampleValue_(N-1)}}class SO extends QN{interpolate_(N,E,U,H){let O=this.resultBuffer,L=this.sampleValues,I=this.valueSize,D=N*I,f=D-I,W=this.inTangents,Z=this.outTangents;if(!W||!Z){let R=(U-E)/(H-E),M=1-R;for(let C=0;C!==I;++C)O[C]=L[f+C]*M+L[D+C]*R;return O}let J=I*2,$=N-1;for(let R=0;R!==I;++R){let M=L[f+R],C=L[D+R],Y=$*J+R*2,Q=Z[Y],w=Z[Y+1],B=N*J+R*2,K=W[B],q=W[B+1],F=HW(U,E,Q,K,H);O[R]=d6(F,M,w,q,C)}return O}}function d6(N,E,U,H,O){let L=1-N;return L*L*L*E+3*L*L*N*U+3*L*N*N*H+N*N*N*O}function UW(N,E,U,H,O){let L=1-N;return 3*L*L*(U-E)+6*L*N*(H-U)+3*N*N*(O-H)}function HW(N,E,U,H,O){let L=(N-E)/(O-E);for(let I=0;I<8;I++){let D=d6(L,E,U,H,O)-N;if(Math.abs(D)<0.0000000001)break;let f=UW(L,E,U,H,O);if(Math.abs(f)<0.0000000001)break;L=Math.max(0,Math.min(1,L-D/f))}return L}class h3{constructor(N,E,U,H){if(N===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(E===void 0||E.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+N);this.name=N,this.times=nN(E,this.TimeBufferType),this.values=nN(U,this.ValueBufferType),this.setInterpolation(H||this.DefaultInterpolation)}static toJSON(N){let E=N.constructor,U;if(E.toJSON!==this.toJSON)U=E.toJSON(N);else{U={name:N.name,times:nN(N.times,Array),values:nN(N.values,Array)};let H=N.getInterpolation();if(H!==N.DefaultInterpolation)U.interpolation=H;if(uE(N.settings))U.settings={inTangents:nN(N.settings.inTangents,Array),outTangents:nN(N.settings.outTangents,Array)}}return U.type=N.ValueTypeName,U}InterpolantFactoryMethodDiscrete(N){return new CO(this.times,this.values,this.getValueSize(),N)}InterpolantFactoryMethodLinear(N){return new KO(this.times,this.values,this.getValueSize(),N)}InterpolantFactoryMethodSmooth(N){return new GO(this.times,this.values,this.getValueSize(),N)}InterpolantFactoryMethodBezier(N){let E=new SO(this.times,this.values,this.getValueSize(),N);if(this.settings)E.inTangents=this.settings.inTangents,E.outTangents=this.settings.outTangents;return E}setInterpolation(N){let E;switch(N){case eN:E=this.InterpolantFactoryMethodDiscrete;break;case g1:E=this.InterpolantFactoryMethodLinear;break;case w9:E=this.InterpolantFactoryMethodSmooth;break;case dH:E=this.InterpolantFactoryMethodBezier;break}if(E===void 0){let U="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(N!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(U);return W0("KeyframeTrack:",U),this}return this.createInterpolant=E,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eN;case this.InterpolantFactoryMethodLinear:return g1;case this.InterpolantFactoryMethodSmooth:return w9;case this.InterpolantFactoryMethodBezier:return dH}}getValueSize(){return this.values.length/this.times.length}shift(N){if(N!==0){let E=this.times;for(let U=0,H=E.length;U!==H;++U)E[U]+=N}return this}scale(N){if(N!==1){let E=this.times;for(let U=0,H=E.length;U!==H;++U)E[U]*=N;if(uE(this.settings))j6(this.settings.inTangents,N),j6(this.settings.outTangents,N)}return this}trim(N,E){let U=this.times,H=U.length,O=0,L=H-1;while(O!==H&&U[O]<N)++O;while(L!==-1&&U[L]>E)--L;if(++L,O!==0||L!==H){if(O>=L)L=Math.max(L,1),O=L-1;let I=this.getValueSize();this.times=U.slice(O,L),this.values=this.values.slice(O*I,L*I)}return this}validate(){let N=!0,E=this.getValueSize();if(E-Math.floor(E)!==0)w0("KeyframeTrack: Invalid value size in track.",this),N=!1;let U=this.times,H=this.values,O=U.length;if(O===0)w0("KeyframeTrack: Track is empty.",this),N=!1;let L=null;for(let I=0;I!==O;I++){let D=U[I];if(typeof D==="number"&&isNaN(D)){w0("KeyframeTrack: Time is not a valid number.",this,I,D),N=!1;break}if(L!==null&&L>D){w0("KeyframeTrack: Out of order keys.",this,I,D,L),N=!1;break}L=D}if(H!==void 0){if(cH(H))for(let I=0,D=H.length;I!==D;++I){let f=H[I];if(isNaN(f)){w0("KeyframeTrack: Value is not a valid number.",this,I,f),N=!1;break}}}return N}optimize(){let N=this.times.slice(),E=this.values.slice(),U=this.getValueSize(),H=this.getInterpolation()===w9,O=N.length-1,L=1;for(let I=1;I<O;++I){let D=!1,f=N[I],W=N[I+1];if(f!==W&&(I!==1||f!==N[0]))if(!H){let Z=I*U,J=Z-U,$=Z+U;for(let R=0;R!==U;++R){let M=E[Z+R];if(M!==E[J+R]||M!==E[$+R]){D=!0;break}}}else D=!0;if(D){if(I!==L){N[L]=N[I];let Z=I*U,J=L*U;for(let $=0;$!==U;++$)E[J+$]=E[Z+$]}++L}}if(O>0){N[L]=N[O];for(let I=O*U,D=L*U,f=0;f!==U;++f)E[D+f]=E[I+f];++L}if(L!==N.length)this.times=N.slice(0,L),this.values=E.slice(0,L*U);else this.times=N,this.values=E;return this}clone(){let N=this.times.slice(),E=this.values.slice(),H=new this.constructor(this.name,N,E);if(H.createInterpolant=this.createInterpolant,uE(this.settings))H.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return H}}function j6(N,E){for(let U=0,H=N.length;U!==H;U+=2)N[U]*=E}h3.prototype.ValueTypeName="";h3.prototype.TimeBufferType=Float32Array;h3.prototype.ValueBufferType=Float32Array;h3.prototype.DefaultInterpolation=g1;class w1 extends h3{constructor(N,E,U){super(N,E,U)}}w1.prototype.ValueTypeName="bool";w1.prototype.ValueBufferType=Array;w1.prototype.DefaultInterpolation=eN;w1.prototype.InterpolantFactoryMethodLinear=void 0;w1.prototype.InterpolantFactoryMethodSmooth=void 0;class $H extends h3{constructor(N,E,U,H){super(N,E,U,H)}}$H.prototype.ValueTypeName="color";class W1 extends h3{constructor(N,E,U,H){super(N,E,U,H)}}W1.prototype.ValueTypeName="number";class VO extends QN{constructor(N,E,U,H){super(N,E,U,H)}interpolate_(N,E,U,H){let O=this.resultBuffer,L=this.sampleValues,I=this.valueSize,D=(U-E)/(H-E),f=N*I;for(let W=f+I;f!==W;f+=4)v3.slerpFlat(O,0,L,f-I,L,f,D);return O}}class Z1 extends h3{constructor(N,E,U,H){super(N,E,U,H)}InterpolantFactoryMethodLinear(N){return new VO(this.times,this.values,this.getValueSize(),N)}}Z1.prototype.ValueTypeName="quaternion";Z1.prototype.InterpolantFactoryMethodSmooth=void 0;class z1 extends h3{constructor(N,E,U){super(N,E,U)}}z1.prototype.ValueTypeName="string";z1.prototype.ValueBufferType=Array;z1.prototype.DefaultInterpolation=eN;z1.prototype.InterpolantFactoryMethodLinear=void 0;z1.prototype.InterpolantFactoryMethodSmooth=void 0;class B1 extends h3{constructor(N,E,U,H){super(N,E,U,H)}}B1.prototype.ValueTypeName="vector";class JH{constructor(N="",E=-1,U=[],H=h8){if(this.name=N,this.tracks=U,this.duration=E,this.blendMode=H,this.uuid=A3(),this.userData={},this.duration<0)this.resetDuration()}static parse(N){let E=[],U=N.tracks,H=1/(N.fps||1);for(let L=0,I=U.length;L!==I;++L)E.push(LW(U[L]).scale(H));let O=new this(N.name,N.duration,E,N.blendMode);return O.uuid=N.uuid,O.userData=JSON.parse(N.userData||"{}"),O}static toJSON(N){let E=[],U=N.tracks,H={name:N.name,duration:N.duration,tracks:E,uuid:N.uuid,blendMode:N.blendMode,userData:JSON.stringify(N.userData)};for(let O=0,L=U.length;O!==L;++O)E.push(h3.toJSON(U[O]));return H}static CreateFromMorphTargetSequence(N,E,U,H){let O=E.length,L=[];for(let I=0;I<O;I++){let D=[],f=[];D.push((I+O-1)%O,I,(I+1)%O),f.push(0,1,0);let W=k6(D);if(D=PO(D,1,W),f=PO(f,1,W),!H&&D[0]===0)D.push(O),f.push(f[0]);L.push(new W1(".morphTargetInfluences["+E[I].name+"]",D,f).scale(1/U))}return new this(N,-1,L)}static findByName(N,E){let U=N;if(!Array.isArray(N)){let H=N;U=H.geometry&&H.geometry.animations||H.animations}for(let H=0;H<U.length;H++)if(U[H].name===E)return U[H];return null}static CreateClipsFromMorphTargetSequences(N,E,U){let H={},O=/^([\w-]*?)([\d]+)$/;for(let I=0,D=N.length;I<D;I++){let f=N[I],W=f.name.match(O);if(W&&W.length>1){let Z=W[1],J=H[Z];if(!J)H[Z]=J=[];J.push(f)}}let L=[];for(let I in H)L.push(this.CreateFromMorphTargetSequence(I,H[I],E,U));return L}resetDuration(){let N=this.tracks,E=0;for(let U=0,H=N.length;U!==H;++U){let O=this.tracks[U];E=Math.max(E,O.times[O.times.length-1])}return this.duration=E,this}trim(){for(let N=0;N<this.tracks.length;N++)this.tracks[N].trim(0,this.duration);return this}validate(){let N=!0;for(let E=0;E<this.tracks.length;E++)N=N&&this.tracks[E].validate();return N}optimize(){for(let N=0;N<this.tracks.length;N++)this.tracks[N].optimize();return this}clone(){let N=[];for(let U=0;U<this.tracks.length;U++)N.push(this.tracks[U].clone());let E=new this.constructor(this.name,this.duration,N,this.blendMode);return E.userData=JSON.parse(JSON.stringify(this.userData)),E}toJSON(){return this.constructor.toJSON(this)}}function OW(N){switch(N.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return W1;case"vector":case"vector2":case"vector3":case"vector4":return B1;case"color":return $H;case"quaternion":return Z1;case"bool":case"boolean":return w1;case"string":return z1}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+N)}function LW(N){if(N.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let E=OW(N.type);if(N.times===void 0){let H=[],O=[];T6(N.keys,H,O,"value"),N.times=H,N.values=O}let U;if(E.parse!==void 0)U=E.parse(N);else U=new E(N.name,N.times,N.values,N.interpolation);if(uE(N.settings))U.settings={inTangents:nN(N.settings.inTangents,Float32Array),outTangents:nN(N.settings.outTangents,Float32Array)};return U}var zN={enabled:!1,files:{},add:function(N,E){if(this.enabled===!1)return;if(x6(N))return;this.files[N]=E},get:function(N){if(this.enabled===!1)return;if(x6(N))return;return this.files[N]},remove:function(N){delete this.files[N]},clear:function(){this.files={}}};function x6(N){try{let E=N.slice(N.indexOf(":")+1);return new URL(E).protocol==="blob:"}catch(E){return!1}}class y6{constructor(N,E,U){let H=this,O=!1,L=0,I=0,D=void 0,f=[];this.onStart=void 0,this.onLoad=N,this.onProgress=E,this.onError=U,this._abortController=null,this.itemStart=function(W){if(I++,O===!1){if(H.onStart!==void 0)H.onStart(W,L,I)}O=!0},this.itemEnd=function(W){if(L++,H.onProgress!==void 0)H.onProgress(W,L,I);if(L===I){if(O=!1,H.onLoad!==void 0)H.onLoad()}},this.itemError=function(W){if(H.onError!==void 0)H.onError(W)},this.resolveURL=function(W){if(W=W.normalize("NFC"),D)return D(W);return W},this.setURLModifier=function(W){return D=W,this},this.addHandler=function(W,Z){return f.push(W,Z),this},this.removeHandler=function(W){let Z=f.indexOf(W);if(Z!==-1)f.splice(Z,2);return this},this.getHandler=function(W){for(let Z=0,J=f.length;Z<J;Z+=2){let $=f[Z],R=f[Z+1];if($.global)$.lastIndex=0;if($.test(W))return R}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var b6=new y6;class SN{constructor(N){if(this.manager=N!==void 0?N:b6,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(N,E){let U=this;return new Promise(function(H,O){U.load(N,H,E,O)})}parse(){}setCrossOrigin(N){return this.crossOrigin=N,this}setWithCredentials(N){return this.withCredentials=N,this}setPath(N){return this.path=N,this}setResourcePath(N){return this.resourcePath=N,this}setRequestHeader(N){return this.requestHeader=N,this}abort(){return this}}SN.DEFAULT_MATERIAL_NAME="__DEFAULT";var $1={};class c6 extends Error{constructor(N,E){super(N);this.response=E}}class rU extends SN{constructor(N){super(N);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(N,E,U,H){if(N===void 0)N="";if(this.path!==void 0)N=this.path+N;N=this.manager.resolveURL(N);let O=zN.get(`file:${N}`);if(O!==void 0){this.manager.itemStart(N),setTimeout(()=>{if(E)E(O);this.manager.itemEnd(N)},0);return}if($1[N]!==void 0){$1[N].push({onLoad:E,onProgress:U,onError:H});return}$1[N]=[],$1[N].push({onLoad:E,onProgress:U,onError:H});let L=new Request(N,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),I=this.mimeType,D=this.responseType;fetch(L).then((f)=>{if(f.status===200||f.status===0){if(f.status===0)W0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;let W=$1[N],Z=f.body.getReader(),J=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),$=J?parseInt(J):0,R=$!==0,M=0,C=new ReadableStream({start(Y){Q();function Q(){Z.read().then(({done:w,value:B})=>{if(w)Y.close();else{M+=B.byteLength;let K=new ProgressEvent("progress",{lengthComputable:R,loaded:M,total:$});for(let q=0,F=W.length;q<F;q++){let _=W[q];if(_.onProgress)_.onProgress(K)}Y.enqueue(B),Q()}},(w)=>{Y.error(w)})}}});return new Response(C)}else throw new c6(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then((f)=>{switch(D){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then((W)=>{return new DOMParser().parseFromString(W,I)});case"json":return f.json();default:if(I==="")return f.text();else{let Z=/charset="?([^;"\s]*)"?/i.exec(I),J=Z&&Z[1]?Z[1].toLowerCase():void 0,$=new TextDecoder(J);return f.arrayBuffer().then((R)=>$.decode(R))}}}).then((f)=>{zN.add(`file:${N}`,f);let W=$1[N];delete $1[N];for(let Z=0,J=W.length;Z<J;Z++){let $=W[Z];if($.onLoad)$.onLoad(f)}}).catch((f)=>{let W=$1[N];if(W===void 0)throw this.manager.itemError(N),f;delete $1[N];for(let Z=0,J=W.length;Z<J;Z++){let $=W[Z];if($.onError)$.onError(f)}this.manager.itemError(N)}).finally(()=>{this.manager.itemEnd(N)}),this.manager.itemStart(N)}setResponseType(N){return this.responseType=N,this}setMimeType(N){return this.mimeType=N,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var lE=new WeakMap;class qO extends SN{constructor(N){super(N)}load(N,E,U,H){if(this.path!==void 0)N=this.path+N;N=this.manager.resolveURL(N);let O=this,L=zN.get(`image:${N}`);if(L!==void 0){if(L.complete===!0)O.manager.itemStart(N),setTimeout(function(){if(E)E(L);O.manager.itemEnd(N)},0);else{let Z=lE.get(L);if(Z===void 0)Z=[],lE.set(L,Z);Z.push({onLoad:E,onError:H})}return L}let I=K1("img");function D(){if(W(),E)E(this);let Z=lE.get(this)||[];for(let J=0;J<Z.length;J++){let $=Z[J];if($.onLoad)$.onLoad(this)}lE.delete(this),O.manager.itemEnd(N)}function f(Z){if(W(),H)H(Z);zN.remove(`image:${N}`);let J=lE.get(this)||[];for(let $=0;$<J.length;$++){let R=J[$];if(R.onError)R.onError(Z)}lE.delete(this),O.manager.itemError(N),O.manager.itemEnd(N)}function W(){I.removeEventListener("load",D,!1),I.removeEventListener("error",f,!1)}if(I.addEventListener("load",D,!1),I.addEventListener("error",f,!1),N.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)I.crossOrigin=this.crossOrigin}return zN.add(`image:${N}`,I),O.manager.itemStart(N),I.src=N,I}}class YH extends SN{constructor(N){super(N)}load(N,E,U,H){let O=new E3,L=new qO(this.manager);return L.setCrossOrigin(this.crossOrigin),L.setPath(this.path),L.load(N,function(I){if(O.image=I,O.needsUpdate=!0,E!==void 0)E(O)},U,H),O}}class J1 extends p0{static registerNode(N){this.prototype._lightNode=N}constructor(N,E=1){super();this.isLight=!0,this.type="Light",this.color=new M0(N),this.intensity=E}copy(N,E){return super.copy(N,E),this.color.copy(N.color),this.intensity=N.intensity,this}toJSON(N){let E=super.toJSON(N);return E.object.color=this.color.getHex(),E.object.intensity=this.intensity,E}}class QH extends J1{constructor(N,E,U){super(N,U);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(p0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new M0(E)}copy(N,E){return super.copy(N,E),this.groundColor.copy(N.groundColor),this}toJSON(N){let E=super.toJSON(N);return E.object.groundColor=this.groundColor.getHex(),E}}var FO=new C0,p6=new z,g6=new z;class EE{constructor(N){this.camera=N,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q0(512,512),this.mapType=G3,this.map=null,this.mapPass=null,this.matrix=new C0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lN,this._frameExtents=new Q0(1,1),this._viewportCount=1,this._viewports=[new l0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(N){let E=this.camera;p6.setFromMatrixPosition(N.matrixWorld),E.position.copy(p6),g6.setFromMatrixPosition(N.target.matrixWorld),E.lookAt(g6),E.updateMatrixWorld(),this._updateMatrix(E,this.matrix,this._frustum)}_updateMatrix(N,E,U,H){FO.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),U.setFromProjectionMatrix(FO,N.coordinateSystem,N.reversedDepth);let O=this._frameExtents,L=H?H.z/O.x:1,I=H?H.w/O.y:1,D=H?H.x/O.x:0,f=H?H.y/O.y:0;if(N.coordinateSystem===N1||N.reversedDepth)E.set(0.5*L,0,0,0.5*L+D,0,0.5*I,0,0.5*I+f,0,0,1,0,0,0,0,1);else E.set(0.5*L,0,0,0.5*L+D,0,0.5*I,0,0.5*I+f,0,0,0.5,0.5,0,0,0,1);E.multiply(FO)}getViewport(N){return this._viewports[N]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(N){return this.camera=N.camera.clone(),this.intensity=N.intensity,this.bias=N.bias,this.radius=N.radius,this.autoUpdate=N.autoUpdate,this.needsUpdate=N.needsUpdate,this.normalBias=N.normalBias,this.blurSamples=N.blurSamples,this.mapSize.copy(N.mapSize),this.biasNode=N.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let N={};return N.intensity=this.intensity,N.bias=this.bias,N.normalBias=this.normalBias,N.radius=this.radius,N.blurSamples=this.blurSamples,N.mapSize=this.mapSize.toArray(),N.camera=this.camera.toJSON(!1).object,delete N.camera.matrix,N}}var RH=new z,MH=new v3,mN=new z;class eU extends p0{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new C0,this.projectionMatrix=new C0,this.projectionMatrixInverse=new C0,this.coordinateSystem=l3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(N,E){return super.copy(N,E),this.matrixWorldInverse.copy(N.matrixWorldInverse),this.projectionMatrix.copy(N.projectionMatrix),this.projectionMatrixInverse.copy(N.projectionMatrixInverse),this.coordinateSystem=N.coordinateSystem,this}getWorldDirection(N){return super.getWorldDirection(N).negate()}updateMatrixWorld(N){if(super.updateMatrixWorld(N),this.matrixWorld.decompose(RH,MH,mN),mN.x===1&&mN.y===1&&mN.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(RH,MH,mN.set(1,1,1)).invert()}updateWorldMatrix(N,E,U=!1){if(super.updateWorldMatrix(N,E,U),this.matrixWorld.decompose(RH,MH,mN),mN.x===1&&mN.y===1&&mN.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(RH,MH,mN.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var _1=new z,u6=new Q0,l6=new Q0;class Q3 extends eU{constructor(N=50,E=1,U=0.1,H=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=N,this.zoom=1,this.near=U,this.far=H,this.focus=10,this.aspect=E,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(N,E){return super.copy(N,E),this.fov=N.fov,this.zoom=N.zoom,this.near=N.near,this.far=N.far,this.focus=N.focus,this.aspect=N.aspect,this.view=N.view===null?null:Object.assign({},N.view),this.filmGauge=N.filmGauge,this.filmOffset=N.filmOffset,this}setFocalLength(N){let E=0.5*this.getFilmHeight()/N;this.fov=E1*2*Math.atan(E),this.updateProjectionMatrix()}getFocalLength(){let N=Math.tan(FE*0.5*this.fov);return 0.5*this.getFilmHeight()/N}getEffectiveFOV(){return E1*2*Math.atan(Math.tan(FE*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(N,E,U){_1.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),E.set(_1.x,_1.y).multiplyScalar(-N/_1.z),_1.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),U.set(_1.x,_1.y).multiplyScalar(-N/_1.z)}getViewSize(N,E){return this.getViewBounds(N,u6,l6),E.subVectors(l6,u6)}setViewOffset(N,E,U,H,O,L){if(this.aspect=N/E,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=N,this.view.fullHeight=E,this.view.offsetX=U,this.view.offsetY=H,this.view.width=O,this.view.height=L,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let N=this.near,E=N*Math.tan(FE*0.5*this.fov)/this.zoom,U=2*E,H=this.aspect*U,O=-0.5*H,L=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:D,fullHeight:f}=L;O+=L.offsetX*H/D,E-=L.offsetY*U/f,H*=L.width/D,U*=L.height/f}let I=this.filmOffset;if(I!==0)O+=N*I/this.getFilmWidth();this.projectionMatrix.makePerspective(O,O+H,E,E-U,N,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(N){let E=super.toJSON(N);if(E.object.fov=this.fov,E.object.zoom=this.zoom,E.object.near=this.near,E.object.far=this.far,E.object.focus=this.focus,E.object.aspect=this.aspect,this.view!==null)E.object.view=Object.assign({},this.view);return E.object.filmGauge=this.filmGauge,E.object.filmOffset=this.filmOffset,E}}class vO extends EE{constructor(){super(new Q3(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(N){let E=this.camera,U=E1*2*N.angle*this.focus,H=this.mapSize.width/this.mapSize.height*this.aspect,O=N.distance||E.far;if(U!==E.fov||H!==E.aspect||O!==E.far)E.fov=U,E.aspect=H,E.far=O,E.updateProjectionMatrix();super.updateMatrices(N)}copy(N){return super.copy(N),this.focus=N.focus,this.aspect=N.aspect,this}toJSON(){let N=super.toJSON();return N.focus=this.focus,N.aspect=this.aspect,N}}class XH extends J1{constructor(N,E,U=0,H=Math.PI/3,O=0,L=2){super(N,E);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(p0.DEFAULT_UP),this.updateMatrix(),this.target=new p0,this.distance=U,this.angle=H,this.penumbra=O,this.decay=L,this.map=null,this.shadow=new vO}get power(){return this.intensity*Math.PI}set power(N){this.intensity=N/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(N,E){return super.copy(N,E),this.distance=N.distance,this.angle=N.angle,this.penumbra=N.penumbra,this.decay=N.decay,this.target=N.target.clone(),this.map=N.map,this.shadow=N.shadow.clone(),this}toJSON(N){let E=super.toJSON(N);if(E.object.distance=this.distance,E.object.angle=this.angle,E.object.decay=this.decay,E.object.penumbra=this.penumbra,E.object.target=this.target.uuid,this.map&&this.map.isTexture)E.object.map=this.map.toJSON(N).uuid;return E.object.shadow=this.shadow.toJSON(),E}}class wO extends EE{constructor(){super(new Q3(90,1,0.5,500));this.isPointLightShadow=!0}}class PH extends J1{constructor(N,E,U=0,H=2){super(N,E);this.isPointLight=!0,this.type="PointLight",this.distance=U,this.decay=H,this.shadow=new wO}get power(){return this.intensity*4*Math.PI}set power(N){this.intensity=N/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(N,E){return super.copy(N,E),this.distance=N.distance,this.decay=N.decay,this.shadow=N.shadow.clone(),this}toJSON(N){let E=super.toJSON(N);return E.object.distance=this.distance,E.object.decay=this.decay,E.object.shadow=this.shadow.toJSON(),E}}class A1 extends eU{constructor(N=-1,E=1,U=1,H=-1,O=0.1,L=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=N,this.right=E,this.top=U,this.bottom=H,this.near=O,this.far=L,this.updateProjectionMatrix()}copy(N,E){return super.copy(N,E),this.left=N.left,this.right=N.right,this.top=N.top,this.bottom=N.bottom,this.near=N.near,this.far=N.far,this.zoom=N.zoom,this.view=N.view===null?null:Object.assign({},N.view),this}setViewOffset(N,E,U,H,O,L){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=N,this.view.fullHeight=E,this.view.offsetX=U,this.view.offsetY=H,this.view.width=O,this.view.height=L,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let N=(this.right-this.left)/(2*this.zoom),E=(this.top-this.bottom)/(2*this.zoom),U=(this.right+this.left)/2,H=(this.top+this.bottom)/2,O=U-N,L=U+N,I=H+E,D=H-E;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,W=(this.top-this.bottom)/this.view.fullHeight/this.zoom;O+=f*this.view.offsetX,L=O+f*this.view.width,I-=W*this.view.offsetY,D=I-W*this.view.height}this.projectionMatrix.makeOrthographic(O,L,I,D,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(N){let E=super.toJSON(N);if(E.object.zoom=this.zoom,E.object.left=this.left,E.object.right=this.right,E.object.top=this.top,E.object.bottom=this.bottom,E.object.near=this.near,E.object.far=this.far,this.view!==null)E.object.view=Object.assign({},this.view);return E}}class zO extends EE{constructor(){super(new A1(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class UE extends J1{constructor(N,E){super(N,E);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(p0.DEFAULT_UP),this.updateMatrix(),this.target=new p0,this.shadow=new zO}dispose(){super.dispose(),this.shadow.dispose()}copy(N){return super.copy(N),this.target=N.target.clone(),this.shadow=N.shadow.clone(),this}toJSON(N){let E=super.toJSON(N);return E.object.shadow=this.shadow.toJSON(),E.object.target=this.target.uuid,E}}class k1{static extractUrlBase(N){let E=N.lastIndexOf("/");if(E===-1)return"./";return N.slice(0,E+1)}static resolveURL(N,E){if(typeof N!=="string"||N==="")return"";if(/^https?:\/\//i.test(E)&&/^\//.test(N))E=E.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(N))return N;if(/^data:.*,.*$/i.test(N))return N;if(/^blob:.*$/i.test(N))return N;return E+N}}var BO=new WeakMap;class GH extends SN{constructor(N){super(N);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")W0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")W0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(N){return this.options=N,this}load(N,E,U,H){if(N===void 0)N="";if(this.path!==void 0)N=this.path+N;N=this.manager.resolveURL(N);let O=this,L=zN.get(`image-bitmap:${N}`);if(L!==void 0){if(O.manager.itemStart(N),L.then){L.then((f)=>{if(BO.has(L)===!0){if(H)H(BO.get(L));O.manager.itemError(N),O.manager.itemEnd(N)}else{if(E)E(f);O.manager.itemEnd(N)}});return}setTimeout(function(){if(E)E(L);O.manager.itemEnd(N)},0);return}let I={};I.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",I.headers=this.requestHeader,I.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let D=fetch(N,I).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign({},O.options,{colorSpaceConversion:"none"}))}).then(function(f){if(zN.add(`image-bitmap:${N}`,f),E)E(f);return O.manager.itemEnd(N),f}).catch(function(f){if(H)H(f);BO.set(D,f),zN.remove(`image-bitmap:${N}`),O.manager.itemError(N),O.manager.itemEnd(N)});zN.add(`image-bitmap:${N}`,D),O.manager.itemStart(N)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var iE=-90,nE=1;class mE extends p0{constructor(N,E,U){super();this.type="CubeCamera",this.renderTarget=U,this.coordinateSystem=null,this.activeMipmapLevel=0;let H=new Q3(iE,nE,N,E);H.layers=this.layers,this.add(H);let O=new Q3(iE,nE,N,E);O.layers=this.layers,this.add(O);let L=new Q3(iE,nE,N,E);L.layers=this.layers,this.add(L);let I=new Q3(iE,nE,N,E);I.layers=this.layers,this.add(I);let D=new Q3(iE,nE,N,E);D.layers=this.layers,this.add(D);let f=new Q3(iE,nE,N,E);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let N=this.coordinateSystem,E=this.children.concat(),[U,H,O,L,I,D]=E;for(let f of E)this.remove(f);if(N===l3)U.up.set(0,1,0),U.lookAt(1,0,0),H.up.set(0,1,0),H.lookAt(-1,0,0),O.up.set(0,0,-1),O.lookAt(0,1,0),L.up.set(0,0,1),L.lookAt(0,-1,0),I.up.set(0,1,0),I.lookAt(0,0,1),D.up.set(0,1,0),D.lookAt(0,0,-1);else if(N===N1)U.up.set(0,-1,0),U.lookAt(-1,0,0),H.up.set(0,-1,0),H.lookAt(1,0,0),O.up.set(0,0,1),O.lookAt(0,1,0),L.up.set(0,0,-1),L.lookAt(0,-1,0),I.up.set(0,-1,0),I.lookAt(0,0,1),D.up.set(0,-1,0),D.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+N);for(let f of E)this.add(f),f.updateMatrixWorld()}update(N,E){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:U,activeMipmapLevel:H}=this;if(this.coordinateSystem!==N.coordinateSystem)this.coordinateSystem=N.coordinateSystem,this.updateCoordinateSystem();let[O,L,I,D,f,W]=this.children,Z=N.getRenderTarget(),J=N.getActiveCubeFace(),$=N.getActiveMipmapLevel(),R=N.xr.enabled;N.xr.enabled=!1;let M=U.texture.mipmapsAutoUpdate;U.texture.mipmapsAutoUpdate=!1;let C=!1;if(N.isWebGLRenderer===!0)C=N.state.buffers.depth.getReversed();else C=N.reversedDepthBuffer;if(N.setRenderTarget(U,0,H),C&&N.autoClear===!1)N.clearDepth();if(N.render(E,O),N.setRenderTarget(U,1,H),C&&N.autoClear===!1)N.clearDepth();if(N.render(E,L),N.setRenderTarget(U,2,H),C&&N.autoClear===!1)N.clearDepth();if(N.render(E,I),N.setRenderTarget(U,3,H),C&&N.autoClear===!1)N.clearDepth();if(N.render(E,D),N.setRenderTarget(U,4,H),C&&N.autoClear===!1)N.clearDepth();if(N.render(E,f),U.texture.mipmapsAutoUpdate=M,N.setRenderTarget(U,5,H),C&&N.autoClear===!1)N.clearDepth();N.render(E,W),N.setRenderTarget(Z,J,$),N.xr.enabled=R,U.texture.needsPMREMUpdate=!0}}class _O extends Q3{constructor(N=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=N}}var AO="\\[\\]\\.:\\/",IW=new RegExp("["+AO+"]","g"),kO="[^"+AO+"]",DW="[^"+AO.replace("\\.","")+"]",fW=/((?:WC+[\/:])*)/.source.replace("WC",kO),WW=/(WCOD+)?/.source.replace("WCOD",DW),ZW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kO),$W=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kO),JW=new RegExp("^"+fW+WW+ZW+$W+"$"),YW=["material","materials","bones","map"];class i6{constructor(N,E,U){let H=U||r0.parseTrackName(E);this._targetGroup=N,this._bindings=N.subscribe_(E,H)}getValue(N,E){this.bind();let U=this._targetGroup.nCachedObjects_,H=this._bindings[U];if(H!==void 0)H.getValue(N,E)}setValue(N,E){let U=this._bindings;for(let H=this._targetGroup.nCachedObjects_,O=U.length;H!==O;++H)U[H].setValue(N,E)}bind(){let N=this._bindings;for(let E=this._targetGroup.nCachedObjects_,U=N.length;E!==U;++E)N[E].bind()}unbind(){let N=this._bindings;for(let E=this._targetGroup.nCachedObjects_,U=N.length;E!==U;++E)N[E].unbind()}}class r0{constructor(N,E,U){this.path=E,this.parsedPath=U||r0.parseTrackName(E),this.node=r0.findNode(N,this.parsedPath.nodeName),this.rootNode=N,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(N,E,U){if(!(N&&N.isAnimationObjectGroup))return new r0(N,E,U);else return new r0.Composite(N,E,U)}static sanitizeNodeName(N){return N.replace(/\s/g,"_").replace(IW,"")}static parseTrackName(N){let E=JW.exec(N);if(E===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+N);let U={nodeName:E[2],objectName:E[3],objectIndex:E[4],propertyName:E[5],propertyIndex:E[6]},H=U.nodeName&&U.nodeName.lastIndexOf(".");if(H!==void 0&&H!==-1){let O=U.nodeName.substring(H+1);if(YW.indexOf(O)!==-1)U.nodeName=U.nodeName.substring(0,H),U.objectName=O}if(U.propertyName===null||U.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+N);return U}static findNode(N,E){if(E===void 0||E===""||E==="."||E===-1||E===N.name||E===N.uuid)return N;if(N.skeleton){let U=N.skeleton.getBoneByName(E);if(U!==void 0)return U}if(N.children){let U=function(O){for(let L=0;L<O.length;L++){let I=O[L];if(I.name===E||I.uuid===E)return I;let D=U(I.children);if(D)return D}return null},H=U(N.children);if(H)return H}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(N,E){N[E]=this.targetObject[this.propertyName]}_getValue_array(N,E){let U=this.resolvedProperty;for(let H=0,O=U.length;H!==O;++H)N[E++]=U[H]}_getValue_arrayElement(N,E){N[E]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(N,E){this.resolvedProperty.toArray(N,E)}_setValue_direct(N,E){this.targetObject[this.propertyName]=N[E]}_setValue_direct_setNeedsUpdate(N,E){this.targetObject[this.propertyName]=N[E],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(N,E){this.targetObject[this.propertyName]=N[E],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(N,E){let U=this.resolvedProperty;for(let H=0,O=U.length;H!==O;++H)U[H]=N[E++]}_setValue_array_setNeedsUpdate(N,E){let U=this.resolvedProperty;for(let H=0,O=U.length;H!==O;++H)U[H]=N[E++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(N,E){let U=this.resolvedProperty;for(let H=0,O=U.length;H!==O;++H)U[H]=N[E++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(N,E){this.resolvedProperty[this.propertyIndex]=N[E]}_setValue_arrayElement_setNeedsUpdate(N,E){this.resolvedProperty[this.propertyIndex]=N[E],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(N,E){this.resolvedProperty[this.propertyIndex]=N[E],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(N,E){this.resolvedProperty.fromArray(N,E)}_setValue_fromArray_setNeedsUpdate(N,E){this.resolvedProperty.fromArray(N,E),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(N,E){this.resolvedProperty.fromArray(N,E),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(N,E){this.bind(),this.getValue(N,E)}_setValue_unbound(N,E){this.bind(),this.setValue(N,E)}bind(){let N=this.node,E=this.parsedPath,U=E.objectName,H=E.propertyName,O=E.propertyIndex;if(!N)N=r0.findNode(this.rootNode,E.nodeName),this.node=N;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!N){W0("PropertyBinding: No target node found for track: "+this.path+".");return}if(U){let f=E.objectIndex;switch(U){case"materials":if(!N.material){w0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!N.material.materials){w0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}N=N.material.materials;break;case"bones":if(!N.skeleton){w0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}N=N.skeleton.bones;for(let W=0;W<N.length;W++)if(N[W].name===f){f=W;break}break;case"map":if("map"in N){N=N.map;break}if(!N.material){w0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!N.material.map){w0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}N=N.material.map;break;default:if(N[U]===void 0){w0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}N=N[U]}if(f!==void 0){if(N[f]===void 0){w0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,N);return}N=N[f]}}let L=N[H];if(L===void 0){let f=E.nodeName;w0("PropertyBinding: Trying to update property for track: "+f+"."+H+" but it wasn't found.",N);return}let I=this.Versioning.None;if(this.targetObject=N,N.isMaterial===!0)I=this.Versioning.NeedsUpdate;else if(N.isObject3D===!0)I=this.Versioning.MatrixWorldNeedsUpdate;let D=this.BindingType.Direct;if(O!==void 0){if(H==="morphTargetInfluences"){if(!N.geometry){w0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!N.geometry.morphAttributes){w0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(N.morphTargetDictionary[O]!==void 0)O=N.morphTargetDictionary[O]}D=this.BindingType.ArrayElement,this.resolvedProperty=L,this.propertyIndex=O}else if(L.fromArray!==void 0&&L.toArray!==void 0)D=this.BindingType.HasFromToArray,this.resolvedProperty=L;else if(Array.isArray(L))D=this.BindingType.EntireArray,this.resolvedProperty=L;else this.propertyName=H;this.getValue=this.GetterByBindingType[D],this.setValue=this.SetterByBindingTypeAndVersioning[D][I]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}r0.Composite=i6;r0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};r0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};r0.prototype.GetterByBindingType=[r0.prototype._getValue_direct,r0.prototype._getValue_array,r0.prototype._getValue_arrayElement,r0.prototype._getValue_toArray];r0.prototype.SetterByBindingTypeAndVersioning=[[r0.prototype._setValue_direct,r0.prototype._setValue_direct_setNeedsUpdate,r0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_array,r0.prototype._setValue_array_setNeedsUpdate,r0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_arrayElement,r0.prototype._setValue_arrayElement_setNeedsUpdate,r0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_fromArray,r0.prototype._setValue_fromArray_setNeedsUpdate,r0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n6=new C0;class KH{constructor(N,E,U=0,H=1/0){this.ray=new $N(N,E),this.near=U,this.far=H,this.camera=null,this.layers=new o1,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(N,E){this.ray.set(N,E)}setFromCamera(N,E){if(E.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(E.matrixWorld),this.ray.direction.set(N.x,N.y,0.5).unproject(E).sub(this.ray.origin).normalize(),this.camera=E;else if(E.isOrthographicCamera)this.ray.origin.set(N.x,N.y,E.projectionMatrix.elements[14]).unproject(E),this.ray.direction.set(0,0,-1).transformDirection(E.matrixWorld),this.camera=E;else w0("Raycaster: Unsupported camera type: "+E.type)}setFromXRController(N){return n6.identity().extractRotation(N.matrixWorld),this.ray.origin.setFromMatrixPosition(N.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n6),this}intersectObject(N,E=!0,U=[]){return TO(N,this,U,E),U.sort(m6),U}intersectObjects(N,E=!0,U=[]){for(let H=0,O=N.length;H<O;H++)TO(N[H],this,U,E);return U.sort(m6),U}}function m6(N,E){return N.distance-E.distance}function TO(N,E,U,H){let O=!0;if(N.layers.test(E.layers)){if(N.raycast(E,U)===!1)O=!1}if(O===!0&&H===!0){let L=N.children;for(let I=0,D=L.length;I<D;I++)TO(L[I],E,U,!0)}}class N9{constructor(N=1,E=0,U=0){this.radius=N,this.phi=E,this.theta=U}set(N,E,U){return this.radius=N,this.phi=E,this.theta=U,this}copy(N){return this.radius=N.radius,this.phi=N.phi,this.theta=N.theta,this}makeSafe(){return this.phi=h0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(N){return this.setFromCartesianCoords(N.x,N.y,N.z)}setFromCartesianCoords(N,E,U){if(this.radius=Math.sqrt(N*N+E*E+U*U),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(N,U),this.phi=Math.acos(h0(E/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class CH extends i3{constructor(N,E=null){super();this.object=N,this.domElement=E,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(N){if(this.domElement!==null)this.disconnect();this.domElement=N}disconnect(){}dispose(){}update(){}}function hO(N,E,U,H){let O=QW(H);switch(U){case F9:return N*E;case YE:return N*E/O.components*O.byteLength;case QE:return N*E/O.components*O.byteLength;case PN:return N*E*2/O.components*O.byteLength;case RE:return N*E*2/O.components*O.byteLength;case v9:return N*E*3/O.components*O.byteLength;case c3:return N*E*4/O.components*O.byteLength;case ME:return N*E*4/O.components*O.byteLength;case XE:case PE:return Math.floor((N+3)/4)*Math.floor((E+3)/4)*8;case GE:case KE:return Math.floor((N+3)/4)*Math.floor((E+3)/4)*16;case LU:case DU:return Math.max(N,16)*Math.max(E,8)/4;case OU:case IU:return Math.max(N,8)*Math.max(E,8)/2;case fU:case WU:case $U:case JU:return Math.floor((N+3)/4)*Math.floor((E+3)/4)*8;case ZU:case c1:case YU:return Math.floor((N+3)/4)*Math.floor((E+3)/4)*16;case QU:return Math.floor((N+3)/4)*Math.floor((E+3)/4)*16;case RU:return Math.floor((N+4)/5)*Math.floor((E+3)/4)*16;case MU:return Math.floor((N+4)/5)*Math.floor((E+4)/5)*16;case XU:return Math.floor((N+5)/6)*Math.floor((E+4)/5)*16;case PU:return Math.floor((N+5)/6)*Math.floor((E+5)/6)*16;case GU:return Math.floor((N+7)/8)*Math.floor((E+4)/5)*16;case KU:return Math.floor((N+7)/8)*Math.floor((E+5)/6)*16;case CU:return Math.floor((N+7)/8)*Math.floor((E+7)/8)*16;case SU:return Math.floor((N+9)/10)*Math.floor((E+4)/5)*16;case VU:return Math.floor((N+9)/10)*Math.floor((E+5)/6)*16;case qU:return Math.floor((N+9)/10)*Math.floor((E+7)/8)*16;case FU:return Math.floor((N+9)/10)*Math.floor((E+9)/10)*16;case vU:return Math.floor((N+11)/12)*Math.floor((E+9)/10)*16;case wU:return Math.floor((N+11)/12)*Math.floor((E+11)/12)*16;case zU:case BU:case _U:return Math.ceil(N/4)*Math.ceil(E/4)*16;case AU:case kU:return Math.ceil(N/4)*Math.ceil(E/4)*8;case p1:case TU:return Math.ceil(N/4)*Math.ceil(E/4)*16}throw Error(`Unable to determine texture byte length for ${U} format.`)}function QW(N){switch(N){case G3:case C9:return{byteLength:1,components:1};case tN:case S9:case b3:return{byteLength:2,components:1};case $E:case JE:return{byteLength:2,components:4};case y3:case ZE:case K3:return{byteLength:4,components:1};case V9:case q9:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${N}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aE}}));if(typeof window<"u")if(window.__THREE__)W0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__=aE;function SH(){let N=null,E=!1,U=null,H=null;function O(L,I){H=N.requestAnimationFrame(O),U(L,I)}return{start:function(){if(E===!0)return;if(U===null)return;if(N===null)return;H=N.requestAnimationFrame(O),E=!0},stop:function(){if(N!==null)N.cancelAnimationFrame(H);E=!1},setAnimationLoop:function(L){U=L},setContext:function(L){N=L}}}function o6(N){let E=new WeakMap;function U(D,f){let{array:W,usage:Z}=D,J=W.byteLength,$=N.createBuffer();N.bindBuffer(f,$),N.bufferData(f,W,Z),D.onUploadCallback();let R;if(W instanceof Float32Array)R=N.FLOAT;else if(typeof Float16Array<"u"&&W instanceof Float16Array)R=N.HALF_FLOAT;else if(W instanceof Uint16Array)if(D.isFloat16BufferAttribute)R=N.HALF_FLOAT;else R=N.UNSIGNED_SHORT;else if(W instanceof Int16Array)R=N.SHORT;else if(W instanceof Uint32Array)R=N.UNSIGNED_INT;else if(W instanceof Int32Array)R=N.INT;else if(W instanceof Int8Array)R=N.BYTE;else if(W instanceof Uint8Array)R=N.UNSIGNED_BYTE;else if(W instanceof Uint8ClampedArray)R=N.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+W);return{buffer:$,type:R,bytesPerElement:W.BYTES_PER_ELEMENT,version:D.version,size:J}}function H(D,f,W){let{array:Z,updateRanges:J}=f;if(N.bindBuffer(W,D),J.length===0)N.bufferSubData(W,0,Z);else{J.sort((R,M)=>R.start-M.start);let $=0;for(let R=1;R<J.length;R++){let M=J[$],C=J[R];if(C.start<=M.start+M.count+1)M.count=Math.max(M.count,C.start+C.count-M.start);else++$,J[$]=C}J.length=$+1;for(let R=0,M=J.length;R<M;R++){let C=J[R];N.bufferSubData(W,C.start*Z.BYTES_PER_ELEMENT,Z,C.start,C.count)}f.clearUpdateRanges()}f.onUploadCallback()}function O(D){if(D.isInterleavedBufferAttribute)D=D.data;return E.get(D)}function L(D){if(D.isInterleavedBufferAttribute)D=D.data;let f=E.get(D);if(f)N.deleteBuffer(f.buffer),E.delete(D)}function I(D,f){if(D.isInterleavedBufferAttribute)D=D.data;if(D.isGLBufferAttribute){let Z=E.get(D);if(!Z||Z.version<D.version)E.set(D,{buffer:D.buffer,type:D.type,bytesPerElement:D.elementSize,version:D.version});return}let W=E.get(D);if(W===void 0)E.set(D,U(D,f));else if(W.version<D.version){if(W.size!==D.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");H(W.buffer,D,f),W.version=D.version}}return{get:O,remove:L,update:I}}var s6=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var a6=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (ατ)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids ατ == 0. Could also do ατ =1-ατ
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var t6=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var r6=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var e6=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var NL=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var EL=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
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

#endif
`;var UL=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var HL=`
#ifdef USE_BATCHING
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

#endif
`;var OL=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var LL=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var IL=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var DL=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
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

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var fL=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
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

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var WL=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var ZL=`
#if NUM_CLIPPING_PLANES > 0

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

#endif
`;var $L=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var JL=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var YL=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var QL=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var RL=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var ML=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var XL=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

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

#endif
`;var PL=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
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

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var GL=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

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

#endif
`;var KL=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var CL=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var SL=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var VL=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var qL=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var FL=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var vL=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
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

#endif
`;var wL=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;var zL=`
#ifdef USE_ENVMAP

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

#endif
`;var BL=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var _L=`
#ifdef USE_ENVMAP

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

#endif
`;var AL=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var kL=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var TL=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var hL=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var dL=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var jL=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var xL=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var yL=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var bL=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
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

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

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

#include <lightprobes_pars_fragment>
`;var cL=`
#ifdef USE_ENVMAP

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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

#endif
`;var pL=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var gL=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var uL=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var lL=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var iL=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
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

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var nL=`

uniform sampler2D dfgLUT;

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

// temporary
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

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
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

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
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

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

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
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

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

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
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

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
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

// Fdez-Agüera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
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

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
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

			// LTC Fresnel Approximation for clearcoat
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

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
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

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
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

	// Both indirect specular and indirect diffuse light accumulate here
	// Compute multiscattering separately for dielectric and metallic, then mix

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

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// Diffuse energy conservation uses dielectric path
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

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var mL=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#endif
`;var oL=`
#if defined( RE_IndirectDiffuse )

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

#endif
`;var sL=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var aL=`
#ifdef USE_LIGHT_PROBES_GRID

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH;

uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;

vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );

	// Remap to texel centers of the probe grid (XY and Z)
	uvw = uvw * resMinusOne / res + 0.5 / res;

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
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

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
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

#endif
`;var tL=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var rL=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var eL=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var N7=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var E7=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var U7=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var H7=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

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

#endif
`;var O7=`
#if defined( USE_POINTS_UV )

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

#endif
`;var L7=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var I7=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var D7=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var f7=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var W7=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Z7=`
#ifdef USE_MORPHTARGETS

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

#endif
`;var $7=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var J7=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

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

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var Y7=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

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

#endif
`;var Q7=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var R7=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var M7=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;var X7=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var P7=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var G7=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var K7=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var C7=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var S7=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var V7=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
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
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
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

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;var q7=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var F7=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var v7=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var w7=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var z7=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var B7=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var _7=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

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

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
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

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;

				// Use IGN to rotate sampling pattern per pixel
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
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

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

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;

			#else

				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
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

#endif
`;var A7=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var k7=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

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

#endif


`;var T7=`
float getShadowMask() {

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var h7=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var d7=`
#ifdef USE_SKINNING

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

#endif
`;var j7=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var x7=`
#ifdef USE_SKINNING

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

#endif
`;var y7=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var b7=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var c7=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var p7=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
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

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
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

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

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

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var g7=`
#ifdef USE_TRANSMISSION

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

#endif
`;var u7=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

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

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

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

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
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

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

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

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var l7=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var i7=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var n7=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var m7=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var o7=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,s7=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var a7=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,t7=`

uniform float backgroundBlurriness;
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

}
`;var r7=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,e7=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var NI=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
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

}
`,EI=`
#if DEPTH_PACKING == 3200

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

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var UI=`
#define DISTANCE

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

}
`,HI=`
#define DISTANCE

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
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;var OI=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,LI=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var II=`
uniform float scale;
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

}
`,DI=`
uniform vec3 diffuse;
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

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var fI=`
#include <common>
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

}
`,WI=`
uniform vec3 diffuse;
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

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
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

}
`;var ZI=`
#define LAMBERT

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

}
`,$I=`
#define LAMBERT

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

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var JI=`
#define MATCAP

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

}
`,YI=`
#define MATCAP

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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var QI=`
#define NORMAL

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

}
`,RI=`
#define NORMAL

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

}
`;var MI=`
#define PHONG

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

}
`,XI=`
#define PHONG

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

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var PI=`
#define STANDARD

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
}
`,GI=`
#define STANDARD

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

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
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

}
`;var KI=`
#define TOON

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

}
`,CI=`
#define TOON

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

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var SI=`
uniform float size;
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

}
`,VI=`
uniform vec3 diffuse;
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

}
`;var qI=`
#include <common>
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

}
`,FI=`
uniform vec3 color;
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

}
`;var vI=`
uniform float rotation;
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

}
`,wI=`
uniform vec3 diffuse;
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

}
`;var j0={alphahash_fragment:s6,alphahash_pars_fragment:a6,alphamap_fragment:t6,alphamap_pars_fragment:r6,alphatest_fragment:e6,alphatest_pars_fragment:NL,aomap_fragment:EL,aomap_pars_fragment:UL,batching_pars_vertex:HL,batching_vertex:OL,begin_vertex:LL,beginnormal_vertex:IL,bsdfs:DL,iridescence_fragment:fL,bumpmap_pars_fragment:WL,clipping_planes_fragment:ZL,clipping_planes_pars_fragment:$L,clipping_planes_pars_vertex:JL,clipping_planes_vertex:YL,color_fragment:QL,color_pars_fragment:RL,color_pars_vertex:ML,color_vertex:XL,common:PL,defaultnormal_vertex:GL,displacementmap_pars_vertex:KL,displacementmap_vertex:CL,emissivemap_fragment:SL,emissivemap_pars_fragment:VL,colorspace_fragment:qL,colorspace_pars_fragment:FL,envmap_fragment:vL,envmap_common_pars_fragment:wL,envmap_pars_fragment:zL,envmap_pars_vertex:BL,envmap_physical_pars_fragment:cL,envmap_vertex:_L,fog_vertex:AL,fog_pars_vertex:kL,fog_fragment:TL,fog_pars_fragment:hL,gradientmap_pars_fragment:dL,lightmap_pars_fragment:jL,lights_lambert_fragment:xL,lights_lambert_pars_fragment:yL,lights_pars_begin:bL,lights_toon_fragment:pL,lights_toon_pars_fragment:gL,lights_phong_fragment:uL,lights_phong_pars_fragment:lL,lights_physical_fragment:iL,lights_physical_pars_fragment:nL,lights_fragment_begin:mL,lights_fragment_maps:oL,lights_fragment_end:sL,lightprobes_pars_fragment:aL,logdepthbuf_fragment:tL,logdepthbuf_pars_fragment:rL,logdepthbuf_pars_vertex:eL,logdepthbuf_vertex:N7,map_fragment:E7,map_pars_fragment:U7,map_particle_fragment:H7,map_particle_pars_fragment:O7,metalnessmap_fragment:L7,metalnessmap_pars_fragment:I7,morphinstance_vertex:D7,morphcolor_vertex:f7,morphnormal_vertex:W7,morphtarget_pars_vertex:Z7,morphtarget_vertex:$7,normal_fragment_begin:J7,normal_fragment_maps:Y7,normal_pars_fragment:Q7,normal_pars_vertex:R7,normal_vertex:M7,normalmap_pars_fragment:X7,clearcoat_normal_fragment_begin:P7,clearcoat_normal_fragment_maps:G7,clearcoat_pars_fragment:K7,iridescence_pars_fragment:C7,opaque_fragment:S7,packing:V7,premultiplied_alpha_fragment:q7,project_vertex:F7,dithering_fragment:v7,dithering_pars_fragment:w7,roughnessmap_fragment:z7,roughnessmap_pars_fragment:B7,shadowmap_pars_fragment:_7,shadowmap_pars_vertex:A7,shadowmap_vertex:k7,shadowmask_pars_fragment:T7,skinbase_vertex:h7,skinning_pars_vertex:d7,skinning_vertex:j7,skinnormal_vertex:x7,specularmap_fragment:y7,specularmap_pars_fragment:b7,tonemapping_fragment:c7,tonemapping_pars_fragment:p7,transmission_fragment:g7,transmission_pars_fragment:u7,uv_pars_fragment:l7,uv_pars_vertex:i7,uv_vertex:n7,worldpos_vertex:m7,background_vert:o7,background_frag:s7,backgroundCube_vert:a7,backgroundCube_frag:t7,cube_vert:r7,cube_frag:e7,depth_vert:NI,depth_frag:EI,distance_vert:UI,distance_frag:HI,equirect_vert:OI,equirect_frag:LI,linedashed_vert:II,linedashed_frag:DI,meshbasic_vert:fI,meshbasic_frag:WI,meshlambert_vert:ZI,meshlambert_frag:$I,meshmatcap_vert:JI,meshmatcap_frag:YI,meshnormal_vert:QI,meshnormal_frag:RI,meshphong_vert:MI,meshphong_frag:XI,meshphysical_vert:PI,meshphysical_frag:GI,meshtoon_vert:KI,meshtoon_frag:CI,points_vert:SI,points_frag:VI,shadow_vert:qI,shadow_frag:FI,sprite_vert:vI,sprite_frag:wI};var Z0={common:{diffuse:{value:new M0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _0},alphaMap:{value:null},alphaMapTransform:{value:new _0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _0}},envmap:{envMap:{value:null},envMapRotation:{value:new _0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _0},normalScale:{value:new Q0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new M0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new M0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _0},alphaTest:{value:0},uvTransform:{value:new _0}},sprite:{diffuse:{value:new M0(16777215)},opacity:{value:1},center:{value:new Q0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _0},alphaMap:{value:null},alphaMapTransform:{value:new _0},alphaTest:{value:0}}};var BN={basic:{uniforms:NN([Z0.common,Z0.specularmap,Z0.envmap,Z0.aomap,Z0.lightmap,Z0.fog]),vertexShader:j0.meshbasic_vert,fragmentShader:j0.meshbasic_frag},lambert:{uniforms:NN([Z0.common,Z0.specularmap,Z0.envmap,Z0.aomap,Z0.lightmap,Z0.emissivemap,Z0.bumpmap,Z0.normalmap,Z0.displacementmap,Z0.fog,Z0.lights,{emissive:{value:new M0(0)},envMapIntensity:{value:1}}]),vertexShader:j0.meshlambert_vert,fragmentShader:j0.meshlambert_frag},phong:{uniforms:NN([Z0.common,Z0.specularmap,Z0.envmap,Z0.aomap,Z0.lightmap,Z0.emissivemap,Z0.bumpmap,Z0.normalmap,Z0.displacementmap,Z0.fog,Z0.lights,{emissive:{value:new M0(0)},specular:{value:new M0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:j0.meshphong_vert,fragmentShader:j0.meshphong_frag},standard:{uniforms:NN([Z0.common,Z0.envmap,Z0.aomap,Z0.lightmap,Z0.emissivemap,Z0.bumpmap,Z0.normalmap,Z0.displacementmap,Z0.roughnessmap,Z0.metalnessmap,Z0.fog,Z0.lights,{emissive:{value:new M0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:j0.meshphysical_vert,fragmentShader:j0.meshphysical_frag},toon:{uniforms:NN([Z0.common,Z0.aomap,Z0.lightmap,Z0.emissivemap,Z0.bumpmap,Z0.normalmap,Z0.displacementmap,Z0.gradientmap,Z0.fog,Z0.lights,{emissive:{value:new M0(0)}}]),vertexShader:j0.meshtoon_vert,fragmentShader:j0.meshtoon_frag},matcap:{uniforms:NN([Z0.common,Z0.bumpmap,Z0.normalmap,Z0.displacementmap,Z0.fog,{matcap:{value:null}}]),vertexShader:j0.meshmatcap_vert,fragmentShader:j0.meshmatcap_frag},points:{uniforms:NN([Z0.points,Z0.fog]),vertexShader:j0.points_vert,fragmentShader:j0.points_frag},dashed:{uniforms:NN([Z0.common,Z0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:j0.linedashed_vert,fragmentShader:j0.linedashed_frag},depth:{uniforms:NN([Z0.common,Z0.displacementmap]),vertexShader:j0.depth_vert,fragmentShader:j0.depth_frag},normal:{uniforms:NN([Z0.common,Z0.bumpmap,Z0.normalmap,Z0.displacementmap,{opacity:{value:1}}]),vertexShader:j0.meshnormal_vert,fragmentShader:j0.meshnormal_frag},sprite:{uniforms:NN([Z0.sprite,Z0.fog]),vertexShader:j0.sprite_vert,fragmentShader:j0.sprite_frag},background:{uniforms:{uvTransform:{value:new _0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:j0.background_vert,fragmentShader:j0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _0}},vertexShader:j0.backgroundCube_vert,fragmentShader:j0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:j0.cube_vert,fragmentShader:j0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:j0.equirect_vert,fragmentShader:j0.equirect_frag},distance:{uniforms:NN([Z0.common,Z0.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:j0.distance_vert,fragmentShader:j0.distance_frag},shadow:{uniforms:NN([Z0.lights,Z0.fog,{color:{value:new M0(0)},opacity:{value:1}}]),vertexShader:j0.shadow_vert,fragmentShader:j0.shadow_frag}};BN.physical={uniforms:NN([BN.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _0},clearcoatNormalScale:{value:new Q0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _0},sheen:{value:0},sheenColor:{value:new M0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _0},transmissionSamplerSize:{value:new Q0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _0},attenuationDistance:{value:0},attenuationColor:{value:new M0(0)},specularColor:{value:new M0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _0},anisotropyVector:{value:new Q0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _0}}]),vertexShader:j0.meshphysical_vert,fragmentShader:j0.meshphysical_frag};var VH={r:0,b:0,g:0},kW=new C0,zI=new _0;zI.set(-1,0,0,0,1,0,0,0,1);function BI(N,E,U,H,O,L){let I=new M0(0),D=O===!0?0:1,f,W,Z=null,J=0,$=null;function R(w){let B=w.isScene===!0?w.background:null;if(B&&B.isTexture){let K=w.backgroundBlurriness>0;B=E.get(B,K)}return B}function M(w){let B=!1,K=R(w);if(K===null)Y(I,D);else if(K&&K.isColor)Y(K,1),B=!0;let q=N.xr.getEnvironmentBlendMode();if(q==="additive")U.buffers.color.setClear(0,0,0,1,L);else if(q==="alpha-blend")U.buffers.color.setClear(0,0,0,0,L);if(N.autoClear||B)U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),N.clear(N.autoClearColor,N.autoClearDepth,N.autoClearStencil)}function C(w,B){let K=R(B);if(K&&K.isCubeTexture){if(W===void 0)W=new M3(new v1(1,1,1),new JN({name:"BackgroundCubeMaterial",uniforms:f1(BN.backgroundCube.uniforms),vertexShader:BN.backgroundCube.vertexShader,fragmentShader:BN.backgroundCube.fragmentShader,side:J3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),W.geometry.deleteAttribute("normal"),W.geometry.deleteAttribute("uv"),W.onBeforeRender=function(q,F,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(W.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),H.update(W);if(W.material.uniforms.envMap.value=K,W.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,W.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,W.material.uniforms.backgroundRotation.value.setFromMatrix4(kW.makeRotationFromEuler(B.backgroundRotation)).transpose(),K.isRenderTargetTexture===!1)W.material.uniforms.backgroundRotation.value.premultiply(zI);if(W.material.toneMapped=T0.getTransfer(K.colorSpace)!==n0,Z!==K||J!==K.version||$!==N.toneMapping)W.material.needsUpdate=!0,Z=K,J=K.version,$=N.toneMapping;W.layers.enableAll(),w.unshift(W,W.geometry,W.material,0,0,null)}else if(K&&K.isTexture){if(f===void 0)f=new M3(new gE(2,2),new JN({name:"BackgroundMaterial",uniforms:f1(BN.background.uniforms),vertexShader:BN.background.vertexShader,fragmentShader:BN.background.fragmentShader,side:WN,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),H.update(f);if(f.material.uniforms.t2D.value=K,f.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,f.material.toneMapped=T0.getTransfer(K.colorSpace)!==n0,K.matrixAutoUpdate===!0)K.updateMatrix();if(f.material.uniforms.uvTransform.value.copy(K.matrix),Z!==K||J!==K.version||$!==N.toneMapping)f.material.needsUpdate=!0,Z=K,J=K.version,$=N.toneMapping;f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)}}function Y(w,B){w.getRGB(VH,ZH(N)),U.buffers.color.setClear(VH.r,VH.g,VH.b,B,L)}function Q(){if(W!==void 0)W.geometry.dispose(),W.material.dispose(),W=void 0;if(f!==void 0)f.geometry.dispose(),f.material.dispose(),f=void 0}return{getClearColor:function(){return I},setClearColor:function(w,B=1){I.set(w),D=B,Y(I,D)},getClearAlpha:function(){return D},setClearAlpha:function(w){D=w,Y(I,D)},render:M,addToRenderList:C,dispose:Q}}function _I(N,E){let U=N.getParameter(N.MAX_VERTEX_ATTRIBS),H={},O=$(null),L=O,I=!1;function D(T,b,t,A,l){let r=!1,d=J(T,A,t,b);if(L!==d)L=d,W(L.object);if(r=R(T,A,t,l),r)M(T,A,t,l);if(l!==null)E.update(l,N.ELEMENT_ARRAY_BUFFER);if(r||I){if(I=!1,K(T,b,t,A),l!==null)N.bindBuffer(N.ELEMENT_ARRAY_BUFFER,E.get(l).buffer)}}function f(){return N.createVertexArray()}function W(T){return N.bindVertexArray(T)}function Z(T){return N.deleteVertexArray(T)}function J(T,b,t,A){let l=A.wireframe===!0,r=H[b.id];if(r===void 0)r={},H[b.id]=r;let d=T.isInstancedMesh===!0?T.id:0,n=r[d];if(n===void 0)n={},r[d]=n;let c=n[t.id];if(c===void 0)c={},n[t.id]=c;let m=c[l];if(m===void 0)m=$(f()),c[l]=m;return m}function $(T){let b=[],t=[],A=[];for(let l=0;l<U;l++)b[l]=0,t[l]=0,A[l]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:t,attributeDivisors:A,object:T,attributes:{},index:null}}function R(T,b,t,A){let l=L.attributes,r=b.attributes,d=0,n=t.getAttributes();for(let c in n)if(n[c].location>=0){let E0=l[c],P0=r[c];if(P0===void 0){if(c==="instanceMatrix"&&T.instanceMatrix)P0=T.instanceMatrix;if(c==="instanceColor"&&T.instanceColor)P0=T.instanceColor}if(E0===void 0)return!0;if(E0.attribute!==P0)return!0;if(P0&&E0.data!==P0.data)return!0;d++}if(L.attributesNum!==d)return!0;if(L.index!==A)return!0;return!1}function M(T,b,t,A){let l={},r=b.attributes,d=0,n=t.getAttributes();for(let c in n)if(n[c].location>=0){let E0=r[c];if(E0===void 0){if(c==="instanceMatrix"&&T.instanceMatrix)E0=T.instanceMatrix;if(c==="instanceColor"&&T.instanceColor)E0=T.instanceColor}let P0={};if(P0.attribute=E0,E0&&E0.data)P0.data=E0.data;l[c]=P0,d++}L.attributes=l,L.attributesNum=d,L.index=A}function C(){let T=L.newAttributes;for(let b=0,t=T.length;b<t;b++)T[b]=0}function Y(T){Q(T,0)}function Q(T,b){let{newAttributes:t,enabledAttributes:A,attributeDivisors:l}=L;if(t[T]=1,A[T]===0)N.enableVertexAttribArray(T),A[T]=1;if(l[T]!==b)N.vertexAttribDivisor(T,b),l[T]=b}function w(){let{newAttributes:T,enabledAttributes:b}=L;for(let t=0,A=b.length;t<A;t++)if(b[t]!==T[t])N.disableVertexAttribArray(t),b[t]=0}function B(T,b,t,A,l,r,d){if(d===!0)N.vertexAttribIPointer(T,b,t,l,r);else N.vertexAttribPointer(T,b,t,A,l,r)}function K(T,b,t,A){C();let l=A.attributes,r=t.getAttributes(),d=b.defaultAttributeValues;for(let n in r){let c=r[n];if(c.location>=0){let m=l[n];if(m===void 0){if(n==="instanceMatrix"&&T.instanceMatrix)m=T.instanceMatrix;if(n==="instanceColor"&&T.instanceColor)m=T.instanceColor}if(m!==void 0){let{normalized:E0,itemSize:P0}=m,g=E.get(m);if(g===void 0)continue;let{buffer:f0,type:G0,bytesPerElement:k0}=g,A0=G0===N.INT||G0===N.UNSIGNED_INT||m.gpuType===ZE;if(m.isInterleavedBufferAttribute){let F0=m.data,N3=F0.stride,u0=m.offset;if(F0.isInstancedInterleavedBuffer){for(let y0=0;y0<c.locationSize;y0++)Q(c.location+y0,F0.meshPerAttribute);if(T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0)A._maxInstanceCount=F0.meshPerAttribute*F0.count}else for(let y0=0;y0<c.locationSize;y0++)Y(c.location+y0);N.bindBuffer(N.ARRAY_BUFFER,f0);for(let y0=0;y0<c.locationSize;y0++)B(c.location+y0,P0/c.locationSize,G0,E0,N3*k0,(u0+P0/c.locationSize*y0)*k0,A0)}else{if(m.isInstancedBufferAttribute){for(let F0=0;F0<c.locationSize;F0++)Q(c.location+F0,m.meshPerAttribute);if(T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0)A._maxInstanceCount=m.meshPerAttribute*m.count}else for(let F0=0;F0<c.locationSize;F0++)Y(c.location+F0);N.bindBuffer(N.ARRAY_BUFFER,f0);for(let F0=0;F0<c.locationSize;F0++)B(c.location+F0,P0/c.locationSize,G0,E0,P0*k0,P0/c.locationSize*F0*k0,A0)}}else if(d!==void 0){let E0=d[n];if(E0!==void 0)switch(E0.length){case 2:N.vertexAttrib2fv(c.location,E0);break;case 3:N.vertexAttrib3fv(c.location,E0);break;case 4:N.vertexAttrib4fv(c.location,E0);break;default:N.vertexAttrib1fv(c.location,E0)}}}}w()}function q(){S();for(let T in H){let b=H[T];for(let t in b){let A=b[t];for(let l in A){let r=A[l];for(let d in r)Z(r[d].object),delete r[d];delete A[l]}}delete H[T]}}function F(T){if(H[T.id]===void 0)return;let b=H[T.id];for(let t in b){let A=b[t];for(let l in A){let r=A[l];for(let d in r)Z(r[d].object),delete r[d];delete A[l]}}delete H[T.id]}function _(T){for(let b in H){let t=H[b];for(let A in t){let l=t[A];if(l[T.id]===void 0)continue;let r=l[T.id];for(let d in r)Z(r[d].object),delete r[d];delete l[T.id]}}}function X(T){for(let b in H){let t=H[b],A=T.isInstancedMesh===!0?T.id:0,l=t[A];if(l===void 0)continue;for(let r in l){let d=l[r];for(let n in d)Z(d[n].object),delete d[n];delete l[r]}if(delete t[A],Object.keys(t).length===0)delete H[b]}}function S(){if(p(),I=!0,L===O)return;L=O,W(L.object)}function p(){O.geometry=null,O.program=null,O.wireframe=!1}return{setup:D,reset:S,resetDefaultState:p,dispose:q,releaseStatesOfGeometry:F,releaseStatesOfObject:X,releaseStatesOfProgram:_,initAttributes:C,enableAttribute:Y,disableUnusedAttributes:w}}function AI(N,E,U){let H;function O(f){H=f}function L(f,W){N.drawArrays(H,f,W),U.update(W,H,1)}function I(f,W,Z){if(Z===0)return;N.drawArraysInstanced(H,f,W,Z),U.update(W,H,Z)}function D(f,W,Z){if(Z===0)return;E.get("WEBGL_multi_draw").multiDrawArraysWEBGL(H,f,0,W,0,Z);let $=0;for(let R=0;R<Z;R++)$+=W[R];U.update($,H,1)}this.setMode=O,this.render=L,this.renderInstances=I,this.renderMultiDraw=D}function kI(N,E,U,H){let O;function L(){if(O!==void 0)return O;if(E.has("EXT_texture_filter_anisotropic")===!0){let _=E.get("EXT_texture_filter_anisotropic");O=N.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else O=0;return O}function I(_){if(_!==c3&&H.convert(_)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function D(_){let X=_===b3&&(E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float"));if(_!==G3&&_!==K3&&!X&&H.convert(_)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function f(_){if(_==="highp"){if(N.getShaderPrecisionFormat(N.VERTEX_SHADER,N.HIGH_FLOAT).precision>0&&N.getShaderPrecisionFormat(N.FRAGMENT_SHADER,N.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(N.getShaderPrecisionFormat(N.VERTEX_SHADER,N.MEDIUM_FLOAT).precision>0&&N.getShaderPrecisionFormat(N.FRAGMENT_SHADER,N.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let W=U.precision!==void 0?U.precision:"highp",Z=f(W);if(Z!==W)W0("WebGLRenderer:",W,"not supported, using",Z,"instead."),W=Z;let J=U.logarithmicDepthBuffer===!0,$=U.reversedDepthBuffer===!0&&E.has("EXT_clip_control");if(U.reversedDepthBuffer===!0&&$===!1)W0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let R=N.getParameter(N.MAX_TEXTURE_IMAGE_UNITS),M=N.getParameter(N.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=N.getParameter(N.MAX_TEXTURE_SIZE),Y=N.getParameter(N.MAX_CUBE_MAP_TEXTURE_SIZE),Q=N.getParameter(N.MAX_VERTEX_ATTRIBS),w=N.getParameter(N.MAX_VERTEX_UNIFORM_VECTORS),B=N.getParameter(N.MAX_VARYING_VECTORS),K=N.getParameter(N.MAX_FRAGMENT_UNIFORM_VECTORS),q=N.getParameter(N.MAX_SAMPLES),F=N.getParameter(N.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:L,getMaxPrecision:f,textureFormatReadable:I,textureTypeReadable:D,precision:W,logarithmicDepthBuffer:J,reversedDepthBuffer:$,maxTextures:R,maxVertexTextures:M,maxTextureSize:C,maxCubemapSize:Y,maxAttributes:Q,maxVertexUniforms:w,maxVaryings:B,maxFragmentUniforms:K,maxSamples:q,samples:F}}function TI(N){let E=this,U=null,H=0,O=!1,L=!1,I=new ON,D=new _0,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(J,$){let R=J.length!==0||$||H!==0||O;return O=$,H=J.length,R},this.beginShadows=function(){L=!0,Z(null)},this.endShadows=function(){L=!1},this.setGlobalState=function(J,$){U=Z(J,$,0)},this.setState=function(J,$,R){let{clippingPlanes:M,clipIntersection:C,clipShadows:Y}=J,Q=N.get(J);if(!O||M===null||M.length===0||L&&!Y)if(L)Z(null);else W();else{let w=L?0:H,B=w*4,K=Q.clippingState||null;f.value=K,K=Z(M,$,B,R);for(let q=0;q!==B;++q)K[q]=U[q];Q.clippingState=K,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function W(){if(f.value!==U)f.value=U,f.needsUpdate=H>0;E.numPlanes=H,E.numIntersection=0}function Z(J,$,R,M){let C=J!==null?J.length:0,Y=null;if(C!==0){if(Y=f.value,M!==!0||Y===null){let Q=R+C*4,w=$.matrixWorldInverse;if(D.getNormalMatrix(w),Y===null||Y.length<Q)Y=new Float32Array(Q);for(let B=0,K=R;B!==C;++B,K+=4)I.copy(J[B]).applyMatrix4(w,D),I.normal.toArray(Y,K),Y[K+3]=I.constant}f.value=Y,f.needsUpdate=!0}return E.numPlanes=C,E.numIntersection=0,Y}}class HE extends r3{constructor(N=1,E={}){super(N,N,E);this.isWebGLCubeRenderTarget=!0;let U={width:N,height:N,depth:1},H=[U,U,U,U,U,U];this.texture=new aU(H),this._setTextureOptions(E),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(N,E){this.texture.type=E.type,this.texture.colorSpace=E.colorSpace,this.texture.generateMipmaps=E.generateMipmaps,this.texture.minFilter=E.minFilter,this.texture.magFilter=E.magFilter;let U={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},H=new v1(5,5,5),O=new JN({name:"CubemapFromEquirect",uniforms:f1(U.uniforms),vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,side:J3,blending:pN});O.uniforms.tEquirect.value=E;let L=new M3(H,O),I=E.minFilter;if(E.minFilter===a3)E.minFilter=$3;return new mE(1,10,this).update(N,L),E.minFilter=I,L.geometry.dispose(),L.material.dispose(),this}clear(N,E=!0,U=!0,H=!0){let O=N.getRenderTarget();for(let L=0;L<6;L++)N.setRenderTarget(this,L),N.clear(E,U,H);N.setRenderTarget(O)}}var hI=256,TW=3,hW=20,yI=256,bI=16,dW=3,jW=new z,xW=new M0;class E9{constructor(N){this._renderer=N,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mE(1,10,null),this._boxMesh=new M3(new v1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(N,E=0,U=0.1,H=100,O={}){let{size:L=256,position:I=jW}=O,D=this._renderer;this._setSize(L);let f=this._allocateTarget(),W=this._getSourceTarget(!0);if(E>0)W.texture.mipmapsAutoUpdate=!1;let{autoClear:Z,autoClearColor:J,autoClearDepth:$,autoClearStencil:R}=D,M=N.background;if(D.autoClear=!0,D.autoClearColor=!0,D.autoClearDepth=!0,D.autoClearStencil=!0,M===null)N.background=D.getClearColor(xW);let C=new mE(U,H,W);if(C.position.copy(I),C.update(D,N),D.autoClear=Z,D.autoClearColor=J,D.autoClearDepth=$,D.autoClearStencil=R,N.background=M,E>0)W.texture.mipmapsAutoUpdate=!0,this._blur(f,E);return this._applyPMREM(f),f}fromEquirectangular(N,E=null){return this._fromTexture(N,E)}fromCubemap(N,E=null){return this._fromTexture(N,E)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xI(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=jI(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(N,E){return E>0?1-Math.sqrt(1-N/E):0}_setSize(N){this._cubeSize=Math.max(hI,pH(N))}_fromTexture(N,E){if(N.mapping===gN||N.mapping===G1)this._setSize(N.image.length===0?hI:N.image[0].width||N.image[0].image.width);else this._setSize(N.image.width/4);let U=E||this._allocateTarget();return this._textureToCubemap(N),this._applyPMREM(U),U}_allocateTarget(){let N=this._cubeSize,E=dI(N,!1,!1),U=Math.log2(N)-TW;for(let H=0;H<=U;H++)E.texture.mipmaps.push({width:N>>H,height:N>>H});return E.texture.name="PMREM",E.texture.isPMREMTexture=!0,E}_getSourceTarget(N=!1){let E=this._cubeSize,U=this._sourceTarget;if(U===null||U.width!==E||N&&U.depthBuffer===!1){if(U!==null)U.dispose();this._sourceTarget=dI(E,!0,N)}return this._sourceTarget}_compileMaterial(N){this._boxMesh.material=N,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(N,E,U){let H=this._boxMesh,O=this._cubeCamera;H.material=U,O.renderTarget=N,O.activeMipmapLevel=E;let L=N.width>>E;N.viewport.set(0,0,L,L),O.update(this._renderer,H),N.viewport.set(0,0,N.width,N.height)}_textureToCubemap(N){let E;if(N.mapping===gN||N.mapping===G1){if(this._cubemapMaterial===null)this._cubemapMaterial=xI();E=this._cubemapMaterial,E.uniforms.flipEnvMap.value=N.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=jI();E=this._equirectMaterial}E.uniforms.envMap.value=N,this._renderCube(this._getSourceTarget(),0,E)}_applyPMREM(N){if(this._ggxMaterial===null)this._ggxMaterial=yW(),this._integrationMaterial=bW();let E=this._cubeSize,U=N.texture.mipmaps.length-1,H=this._ggxMaterial.uniforms;H.envMap.value=this._sourceTarget.texture;let O=this._integrationMaterial.uniforms;O.envMap.value=this._sourceTarget.texture,O.sourceLod.value=Math.log2(E/bI);for(let L=0;L<=U;L++){let I=E9.lodToRoughness(L,U);if(L>U-dW)O.roughness.value=I,this._renderCube(N,L,this._integrationMaterial);else{let D=I>0?Math.log2(E)+0.5*Math.log2(6/(yI*Math.pow(I,4)))+0.5:0;H.roughness.value=I,H.lodBias.value=D,this._renderCube(N,L,this._ggxMaterial)}}}_blur(N,E){if(this._blurMaterial===null)this._blurMaterial=cW();let U=this._blurMaterial,H=U.uniforms,O=this._sourceTarget;H.sigma.value=Math.min(E,Math.PI)/Math.SQRT2,H.envMap.value=O.texture,this._renderCube(N,0,U),H.envMap.value=N.texture,this._renderCube(O,0,U)}}function dI(N,E,U){return new HE(N,{minFilter:a3,generateMipmaps:E,type:b3,colorSpace:u3,depthBuffer:U})}function U9(N,E,U){return new JN({name:N,uniforms:E,vertexShader:j0.cube_vert,fragmentShader:U,side:J3,blending:pN,depthTest:!1,depthWrite:!1})}function yW(){return U9("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yI}u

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
	`)}function bW(){return U9("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bI}},`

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
	`)}function cW(){return U9("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hW}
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
	`)}function jI(){return U9("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xI(){return U9("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cI(N){let E=new WeakMap,U=new WeakMap,H=null;function O($,R=!1){if($===null||$===void 0)return null;if(R)return I($);return L($)}function L($){if($&&$.isTexture){let R=$.mapping;if(R===P9||R===G9)if(E.has($)){let M=E.get($).texture;return D(M,$.mapping)}else{let M=$.image;if(M&&M.height>0){let C=new HE(M.height);return C.fromEquirectangularTexture(N,$),E.set($,C),$.addEventListener("dispose",W),D(C.texture,$.mapping)}else return null}}return $}function I($){if($&&$.isTexture&&$.isPMREMTexture!==!0){let R=$.mapping,M=R===P9||R===G9,C=R===gN||R===G1;if(M||C){let Y=U.get($),Q=Y!==void 0?Y.texture.pmremVersion:0;if($.isRenderTargetTexture&&$.pmremVersion!==Q){if(H===null)H=new E9(N);return Y=M?H.fromEquirectangular($,Y):H.fromCubemap($,Y),Y.texture.pmremVersion=$.pmremVersion,U.set($,Y),Y.texture}else if(Y!==void 0)return Y.texture;else{let w=$.image;if(M&&w&&w.height>0||C&&w&&f(w)){if(H===null)H=new E9(N);return Y=M?H.fromEquirectangular($):H.fromCubemap($),Y.texture.pmremVersion=$.pmremVersion,U.set($,Y),$.addEventListener("dispose",Z),Y.texture}else return null}}}return $}function D($,R){if(R===P9)$.mapping=gN;else if(R===G9)$.mapping=G1;return $}function f($){let R=0,M=6;for(let C=0;C<M;C++)if($[C]!==void 0)R++;return R===M}function W($){let R=$.target;R.removeEventListener("dispose",W);let M=E.get(R);if(M!==void 0)E.delete(R),M.dispose()}function Z($){let R=$.target;R.removeEventListener("dispose",Z);let M=U.get(R);if(M!==void 0)U.delete(R),M.dispose()}function J(){if(E=new WeakMap,U=new WeakMap,H!==null)H.dispose(),H=null}return{get:O,dispose:J}}function pI(N){let E={};function U(H){if(E[H]!==void 0)return E[H];let O=N.getExtension(H);return E[H]=O,O}return{has:function(H){return U(H)!==null},init:function(){U("EXT_color_buffer_float"),U("WEBGL_clip_cull_distance"),U("OES_texture_float_linear"),U("EXT_color_buffer_half_float"),U("WEBGL_multisampled_render_to_texture"),U("WEBGL_render_shared_exponent")},get:function(H){let O=U(H);if(O===null)l1("WebGLRenderer: "+H+" extension not supported.");return O}}}function gI(N,E,U,H){let O={},L=new WeakMap,I=new FinalizationRegistry((M)=>delete O[M]);function D(M){f(M.target)}function f(M){if(M.index!==null)E.remove(M.index);for(let Y in M.attributes)E.remove(M.attributes[Y]);M.removeEventListener("dispose",D),delete O[M.id],I.unregister(M);let C=L.get(M);if(C)E.remove(C),L.delete(M);if(H.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0)delete M._maxInstanceCount;U.memory.geometries--}function W(M,C){if(O[C.id]!==void 0)return C;return C.addEventListener("dispose",D),O[C.id]=new WeakRef(C),I.register(C,C.id,C),U.memory.geometries++,C}function Z(M){let C=M.attributes;for(let Y in C)E.update(C[Y],N.ARRAY_BUFFER)}function J(M){let C=M.index,Y=M.attributes.position,Q=0;if(Y===void 0)return;let w=C!==null?C.array.length:Y.array.length/3-1,K=new(Y.count>=65535?pU:cU)(Math.ceil(w/3)*6,1),q=K.array;if(C!==null){let _=C.array;Q=C.version;for(let X=0,S=0;X<w;X+=3){let p=_[X+0],T=_[X+1],b=_[X+2];q[S++]=p,q[S++]=T,q[S++]=T,q[S++]=b,q[S++]=b,q[S++]=p}}else{Q=Y.version;for(let _=0,X=0;_<w;_+=3){let S=_+0,p=_+1,T=_+2;q[X++]=S,q[X++]=p,q[X++]=p,q[X++]=T,q[X++]=T,q[X++]=S}}K.version=Q;let F=L.get(M);if(F)E.remove(F);L.set(M,K)}function $(M){let C=L.get(M);if(C){let Y=M.index;if(Y!==null){if(C.version<Y.version)J(M)}}else J(M);return L.get(M)}function R(){for(let M in O){let C=O[M].deref();if(C!==void 0)f(C)}}return{get:W,update:Z,getWireframeAttribute:$,dispose:R}}function uI(N,E,U){let H;function O(J){H=J}let L,I;function D(J){L=J.type,I=J.bytesPerElement}function f(J,$){N.drawElements(H,$,L,J*I),U.update($,H,1)}function W(J,$,R){if(R===0)return;N.drawElementsInstanced(H,$,L,J*I,R),U.update($,H,R)}function Z(J,$,R){if(R===0)return;E.get("WEBGL_multi_draw").multiDrawElementsWEBGL(H,$,0,L,J,0,R);let C=0;for(let Y=0;Y<R;Y++)C+=$[Y];U.update(C,H,1)}this.setMode=O,this.setIndex=D,this.render=f,this.renderInstances=W,this.renderMultiDraw=Z}function lI(N){let E={geometries:0,textures:0},U={frame:0,calls:0,triangles:0,points:0,lines:0};function H(L,I,D){switch(U.calls++,I){case N.TRIANGLES:U.triangles+=D*(L/3);break;case N.LINES:U.lines+=D*(L/2);break;case N.LINE_STRIP:U.lines+=D*(L-1);break;case N.LINE_LOOP:U.lines+=D*L;break;case N.POINTS:U.points+=D*L;break;default:w0("WebGLInfo: Unknown draw mode:",I);break}}function O(){U.calls=0,U.triangles=0,U.points=0,U.lines=0}return{memory:E,render:U,programs:null,autoReset:!0,reset:O,update:H}}function iI(N,E,U){let H=new WeakMap,O=new l0;function L(I,D,f){let W=I.morphTargetInfluences,Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=Z!==void 0?Z.length:0,$=H.get(D);if($===void 0||$.count!==J){let S=function(){_.dispose(),H.delete(D),D.removeEventListener("dispose",S)};if($!==void 0)$.texture.dispose();let R=D.morphAttributes.position!==void 0,M=D.morphAttributes.normal!==void 0,C=D.morphAttributes.color!==void 0,Y=D.morphAttributes.position||[],Q=D.morphAttributes.normal||[],w=D.morphAttributes.color||[],B=0;if(R===!0)B=1;if(M===!0)B=2;if(C===!0)B=3;let K=D.attributes.position.count*B,q=1;if(K>E.maxTextureSize)q=Math.ceil(K/E.maxTextureSize),K=E.maxTextureSize;let F=new Float32Array(K*q*4*J),_=new jU(F,K,q,J);_.type=K3,_.needsUpdate=!0;let X=B*4;for(let p=0;p<J;p++){let T=Y[p],b=Q[p],t=w[p],A=K*q*4*p;for(let l=0;l<T.count;l++){let r=l*X;if(R===!0)O.fromBufferAttribute(T,l),F[A+r+0]=O.x,F[A+r+1]=O.y,F[A+r+2]=O.z,F[A+r+3]=0;if(M===!0)O.fromBufferAttribute(b,l),F[A+r+4]=O.x,F[A+r+5]=O.y,F[A+r+6]=O.z,F[A+r+7]=0;if(C===!0)O.fromBufferAttribute(t,l),F[A+r+8]=O.x,F[A+r+9]=O.y,F[A+r+10]=O.z,F[A+r+11]=t.itemSize===4?O.w:1}}$={count:J,texture:_,size:new Q0(K,q)},H.set(D,$),D.addEventListener("dispose",S)}if(I.isInstancedMesh===!0&&I.morphTexture!==null)f.getUniforms().setValue(N,"morphTexture",I.morphTexture,U);else{let R=0;for(let C=0;C<W.length;C++)R+=W[C];let M=D.morphTargetsRelative?1:1-R;f.getUniforms().setValue(N,"morphTargetBaseInfluence",M),f.getUniforms().setValue(N,"morphTargetInfluences",W)}f.getUniforms().setValue(N,"morphTargetsTexture",$.texture,U),f.getUniforms().setValue(N,"morphTargetsTextureSize",$.size)}return{update:L}}function nI(N,E,U,H,O){let L=new WeakMap;function I(W){let Z=O.render.frame,J=W.geometry,$=E.get(W,J);if(L.get($)!==Z)E.update($),L.set($,Z);if(W.isInstancedMesh){if(W.hasEventListener("dispose",f)===!1)W.addEventListener("dispose",f);if(L.get(W)!==Z){if(U.update(W.instanceMatrix,N.ARRAY_BUFFER),W.instanceColor!==null)U.update(W.instanceColor,N.ARRAY_BUFFER);L.set(W,Z)}}if(W.isSkinnedMesh){let R=W.skeleton;if(L.get(R)!==Z)R.update(),L.set(R,Z)}return $}function D(){L=new WeakMap}function f(W){let Z=W.target;if(Z.removeEventListener("dispose",f),H.releaseStatesOfObject(Z),U.remove(Z.instanceMatrix),Z.instanceColor!==null)U.remove(Z.instanceColor)}return{update:I,dispose:D}}var pW={[$9]:"LINEAR_TONE_MAPPING",[J9]:"REINHARD_TONE_MAPPING",[Y9]:"CINEON_TONE_MAPPING",[Q9]:"ACES_FILMIC_TONE_MAPPING",[M9]:"AGX_TONE_MAPPING",[X9]:"NEUTRAL_TONE_MAPPING",[R9]:"CUSTOM_TONE_MAPPING"};function mI(N,E,U,H,O,L){let I=new r3(E,U,{type:N,depthBuffer:O,stencilBuffer:L,samples:H?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),D=null,f=null,W=new C3;W.setAttribute("position",new T3([-1,3,0,-1,-1,0,3,-1,0],3)),W.setAttribute("uv",new T3([0,2,0,0,2,0],2));let Z=new RO({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),J=new M3(W,Z),$=new A1(-1,1,1,-1,0,1),R=null,M=null,C=!1,Y,Q=null,w=[],B=!1;this.setSize=function(K,q){if(I.setSize(K,q),D!==null)D.setSize(K,q);if(f!==null)f.setSize(K,q);for(let F=0;F<w.length;F++){let _=w[F];if(_.setSize)_.setSize(K,q)}},this.setEffects=function(K){w=K,B=w.length>0&&w[0].isRenderPass===!0;let{width:q,height:F}=I;if(w.length>0&&D===null)D=new r3(q,F,{type:b3,depthBuffer:!1,stencilBuffer:!1}),f=new r3(q,F,{type:b3,depthBuffer:!1,stencilBuffer:!1});for(let _=0;_<w.length;_++){let X=w[_];if(X.setSize)X.setSize(q,F)}},this.begin=function(K,q){if(C)return!1;if(K.toneMapping===XN&&w.length===0)return!1;if(Q=q,q!==null){let{width:F,height:_}=q;if(I.width!==F||I.height!==_)this.setSize(F,_)}if(B===!1)K.setRenderTarget(I);return Y=K.toneMapping,K.toneMapping=XN,!0},this.hasRenderPass=function(){return B},this.end=function(K,q){K.toneMapping=Y,C=!0;let F=I,_=D;for(let X=0;X<w.length;X++){let S=w[X];if(S.enabled===!1)continue;if(S.render(K,_,F,q),S.needsSwap!==!1)F=_,_=_===D?f:D}if(R!==K.outputColorSpace||M!==K.toneMapping){if(R=K.outputColorSpace,M=K.toneMapping,Z.defines={},T0.getTransfer(R)===n0)Z.defines.SRGB_TRANSFER="";let X=pW[M];if(X)Z.defines[X]="";Z.needsUpdate=!0}Z.uniforms.tDiffuse.value=F.texture,K.setRenderTarget(Q),K.render(J,$),Q=null,C=!1},this.isCompositing=function(){return C},this.dispose=function(){if(I.dispose(),D!==null)D.dispose();if(f!==null)f.dispose();W.dispose(),Z.dispose()}}var ND=new E3,jO=new iN(1,1),ED=new jU,UD=new oH,HD=new aU,oI=[],sI=[],aI=new Float32Array(16),tI=new Float32Array(9),rI=new Float32Array(4);function oE(N,E,U){let H=N[0];if(H<=0||H>0)return N;let O=E*U,L=oI[O];if(L===void 0)L=new Float32Array(O),oI[O]=L;if(E!==0){H.toArray(L,0);for(let I=1,D=0;I!==E;++I)D+=U,N[I].toArray(L,D)}return L}function d3(N,E){if(N.length!==E.length)return!1;for(let U=0,H=N.length;U<H;U++)if(N[U]!==E[U])return!1;return!0}function j3(N,E){for(let U=0,H=E.length;U<H;U++)N[U]=E[U]}function qH(N,E){let U=sI[E];if(U===void 0)U=new Int32Array(E),sI[E]=U;for(let H=0;H!==E;++H)U[H]=N.allocateTextureUnit();return U}function gW(N,E){let U=this.cache;if(U[0]===E)return;N.uniform1f(this.addr,E),U[0]=E}function uW(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y)N.uniform2f(this.addr,E.x,E.y),U[0]=E.x,U[1]=E.y}else{if(d3(U,E))return;N.uniform2fv(this.addr,E),j3(U,E)}}function lW(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y||U[2]!==E.z)N.uniform3f(this.addr,E.x,E.y,E.z),U[0]=E.x,U[1]=E.y,U[2]=E.z}else if(E.r!==void 0){if(U[0]!==E.r||U[1]!==E.g||U[2]!==E.b)N.uniform3f(this.addr,E.r,E.g,E.b),U[0]=E.r,U[1]=E.g,U[2]=E.b}else{if(d3(U,E))return;N.uniform3fv(this.addr,E),j3(U,E)}}function iW(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y||U[2]!==E.z||U[3]!==E.w)N.uniform4f(this.addr,E.x,E.y,E.z,E.w),U[0]=E.x,U[1]=E.y,U[2]=E.z,U[3]=E.w}else{if(d3(U,E))return;N.uniform4fv(this.addr,E),j3(U,E)}}function nW(N,E){let U=this.cache,H=E.elements;if(H===void 0){if(d3(U,E))return;N.uniformMatrix2fv(this.addr,!1,E),j3(U,E)}else{if(d3(U,H))return;rI.set(H),N.uniformMatrix2fv(this.addr,!1,rI),j3(U,H)}}function mW(N,E){let U=this.cache,H=E.elements;if(H===void 0){if(d3(U,E))return;N.uniformMatrix3fv(this.addr,!1,E),j3(U,E)}else{if(d3(U,H))return;tI.set(H),N.uniformMatrix3fv(this.addr,!1,tI),j3(U,H)}}function oW(N,E){let U=this.cache,H=E.elements;if(H===void 0){if(d3(U,E))return;N.uniformMatrix4fv(this.addr,!1,E),j3(U,E)}else{if(d3(U,H))return;aI.set(H),N.uniformMatrix4fv(this.addr,!1,aI),j3(U,H)}}function sW(N,E){let U=this.cache;if(U[0]===E)return;N.uniform1i(this.addr,E),U[0]=E}function aW(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y)N.uniform2i(this.addr,E.x,E.y),U[0]=E.x,U[1]=E.y}else{if(d3(U,E))return;N.uniform2iv(this.addr,E),j3(U,E)}}function tW(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y||U[2]!==E.z)N.uniform3i(this.addr,E.x,E.y,E.z),U[0]=E.x,U[1]=E.y,U[2]=E.z}else{if(d3(U,E))return;N.uniform3iv(this.addr,E),j3(U,E)}}function rW(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y||U[2]!==E.z||U[3]!==E.w)N.uniform4i(this.addr,E.x,E.y,E.z,E.w),U[0]=E.x,U[1]=E.y,U[2]=E.z,U[3]=E.w}else{if(d3(U,E))return;N.uniform4iv(this.addr,E),j3(U,E)}}function eW(N,E){let U=this.cache;if(U[0]===E)return;N.uniform1ui(this.addr,E),U[0]=E}function NZ(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y)N.uniform2ui(this.addr,E.x,E.y),U[0]=E.x,U[1]=E.y}else{if(d3(U,E))return;N.uniform2uiv(this.addr,E),j3(U,E)}}function EZ(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y||U[2]!==E.z)N.uniform3ui(this.addr,E.x,E.y,E.z),U[0]=E.x,U[1]=E.y,U[2]=E.z}else{if(d3(U,E))return;N.uniform3uiv(this.addr,E),j3(U,E)}}function UZ(N,E){let U=this.cache;if(E.x!==void 0){if(U[0]!==E.x||U[1]!==E.y||U[2]!==E.z||U[3]!==E.w)N.uniform4ui(this.addr,E.x,E.y,E.z,E.w),U[0]=E.x,U[1]=E.y,U[2]=E.z,U[3]=E.w}else{if(d3(U,E))return;N.uniform4uiv(this.addr,E),j3(U,E)}}function HZ(N,E,U){let H=this.cache,O=U.allocateTextureUnit();if(H[0]!==O)N.uniform1i(this.addr,O),H[0]=O;let L;if(this.type===N.SAMPLER_2D_SHADOW)jO.compareFunction=U.isReversedDepthBuffer()?SE:CE,L=jO;else L=ND;U.setTexture2D(E||L,O)}function OZ(N,E,U){let H=this.cache,O=U.allocateTextureUnit();if(H[0]!==O)N.uniform1i(this.addr,O),H[0]=O;U.setTexture3D(E||UD,O)}function LZ(N,E,U){let H=this.cache,O=U.allocateTextureUnit();if(H[0]!==O)N.uniform1i(this.addr,O),H[0]=O;U.setTextureCube(E||HD,O)}function IZ(N,E,U){let H=this.cache,O=U.allocateTextureUnit();if(H[0]!==O)N.uniform1i(this.addr,O),H[0]=O;U.setTexture2DArray(E||ED,O)}function DZ(N){switch(N){case 5126:return gW;case 35664:return uW;case 35665:return lW;case 35666:return iW;case 35674:return nW;case 35675:return mW;case 35676:return oW;case 5124:case 35670:return sW;case 35667:case 35671:return aW;case 35668:case 35672:return tW;case 35669:case 35673:return rW;case 5125:return eW;case 36294:return NZ;case 36295:return EZ;case 36296:return UZ;case 35678:case 36198:case 36298:case 36306:case 35682:return HZ;case 35679:case 36299:case 36307:return OZ;case 35680:case 36300:case 36308:case 36293:return LZ;case 36289:case 36303:case 36311:case 36292:return IZ}}function fZ(N,E){N.uniform1fv(this.addr,E)}function WZ(N,E){let U=oE(E,this.size,2);N.uniform2fv(this.addr,U)}function ZZ(N,E){let U=oE(E,this.size,3);N.uniform3fv(this.addr,U)}function $Z(N,E){let U=oE(E,this.size,4);N.uniform4fv(this.addr,U)}function JZ(N,E){let U=oE(E,this.size,4);N.uniformMatrix2fv(this.addr,!1,U)}function YZ(N,E){let U=oE(E,this.size,9);N.uniformMatrix3fv(this.addr,!1,U)}function QZ(N,E){let U=oE(E,this.size,16);N.uniformMatrix4fv(this.addr,!1,U)}function RZ(N,E){N.uniform1iv(this.addr,E)}function MZ(N,E){N.uniform2iv(this.addr,E)}function XZ(N,E){N.uniform3iv(this.addr,E)}function PZ(N,E){N.uniform4iv(this.addr,E)}function GZ(N,E){N.uniform1uiv(this.addr,E)}function KZ(N,E){N.uniform2uiv(this.addr,E)}function CZ(N,E){N.uniform3uiv(this.addr,E)}function SZ(N,E){N.uniform4uiv(this.addr,E)}function VZ(N,E,U){let H=this.cache,O=E.length,L=qH(U,O);if(!d3(H,L))N.uniform1iv(this.addr,L),j3(H,L);let I;if(this.type===N.SAMPLER_2D_SHADOW)I=jO;else I=ND;for(let D=0;D!==O;++D)U.setTexture2D(E[D]||I,L[D])}function qZ(N,E,U){let H=this.cache,O=E.length,L=qH(U,O);if(!d3(H,L))N.uniform1iv(this.addr,L),j3(H,L);for(let I=0;I!==O;++I)U.setTexture3D(E[I]||UD,L[I])}function FZ(N,E,U){let H=this.cache,O=E.length,L=qH(U,O);if(!d3(H,L))N.uniform1iv(this.addr,L),j3(H,L);for(let I=0;I!==O;++I)U.setTextureCube(E[I]||HD,L[I])}function vZ(N,E,U){let H=this.cache,O=E.length,L=qH(U,O);if(!d3(H,L))N.uniform1iv(this.addr,L),j3(H,L);for(let I=0;I!==O;++I)U.setTexture2DArray(E[I]||ED,L[I])}function wZ(N){switch(N){case 5126:return fZ;case 35664:return WZ;case 35665:return ZZ;case 35666:return $Z;case 35674:return JZ;case 35675:return YZ;case 35676:return QZ;case 5124:case 35670:return RZ;case 35667:case 35671:return MZ;case 35668:case 35672:return XZ;case 35669:case 35673:return PZ;case 5125:return GZ;case 36294:return KZ;case 36295:return CZ;case 36296:return SZ;case 35678:case 36198:case 36298:case 36306:case 35682:return VZ;case 35679:case 36299:case 36307:return qZ;case 35680:case 36300:case 36308:case 36293:return FZ;case 36289:case 36303:case 36311:case 36292:return vZ}}class OD{constructor(N,E,U){this.id=N,this.addr=U,this.cache=[],this.type=E.type,this.setValue=DZ(E.type)}}class LD{constructor(N,E,U){this.id=N,this.addr=U,this.cache=[],this.type=E.type,this.size=E.size,this.setValue=wZ(E.type)}}class ID{constructor(N){this.id=N,this.seq=[],this.map={}}setValue(N,E,U){let H=this.seq;for(let O=0,L=H.length;O!==L;++O){let I=H[O];I.setValue(N,E[I.id],U)}}}var dO=/(\w+)(\])?(\[|\.)?/g;function eI(N,E){N.seq.push(E),N.map[E.id]=E}function zZ(N,E,U){let H=N.name,O=H.length;dO.lastIndex=0;while(!0){let L=dO.exec(H),I=dO.lastIndex,D=L[1],f=L[2]==="]",W=L[3];if(f)D=D|0;if(W===void 0||W==="["&&I+2===O){eI(U,W===void 0?new OD(D,N,E):new LD(D,N,E));break}else{let J=U.map[D];if(J===void 0)J=new ID(D),eI(U,J);U=J}}}class OE{constructor(N,E){this.seq=[],this.map={};let U=N.getProgramParameter(E,N.ACTIVE_UNIFORMS);for(let L=0;L<U;++L){let I=N.getActiveUniform(E,L),D=N.getUniformLocation(E,I.name);zZ(I,D,this)}let H=[],O=[];for(let L of this.seq)if(L.type===N.SAMPLER_2D_SHADOW||L.type===N.SAMPLER_CUBE_SHADOW||L.type===N.SAMPLER_2D_ARRAY_SHADOW)H.push(L);else O.push(L);if(H.length>0)this.seq=H.concat(O)}setValue(N,E,U,H){let O=this.map[E];if(O!==void 0)O.setValue(N,U,H)}setOptional(N,E,U){let H=E[U];if(H!==void 0)this.setValue(N,U,H)}static upload(N,E,U,H){for(let O=0,L=E.length;O!==L;++O){let I=E[O],D=U[I.id];if(D.needsUpdate!==!1)I.setValue(N,D.value,H)}}static seqWithValue(N,E){let U=[];for(let H=0,O=N.length;H!==O;++H){let L=N[H];if(L.id in E)U.push(L)}return U}}function xO(N,E,U){let H=N.createShader(E);return N.shaderSource(H,U),N.compileShader(H),H}var BZ=37297,_Z=0;function AZ(N,E){let U=N.split(`
`),H=[],O=Math.max(E-6,0),L=Math.min(E+6,U.length);for(let I=O;I<L;I++){let D=I+1;H.push(`${D===E?">":" "} ${D}: ${U[I]}`)}return H.join(`
`)}var DD=new _0;function kZ(N){T0._getMatrix(DD,T0.workingColorSpace,N);let E=`mat3( ${DD.elements.map((U)=>U.toFixed(4))} )`;switch(T0.getTransfer(N)){case u1:return[E,"LinearTransferOETF"];case n0:return[E,"sRGBTransferOETF"];default:return W0("WebGLProgram: Unsupported color space: ",N),[E,"LinearTransferOETF"]}}function fD(N,E,U){let H=N.getShaderParameter(E,N.COMPILE_STATUS),L=(N.getShaderInfoLog(E)||"").trim();if(H&&L==="")return"";let I=/ERROR: 0:(\d+)/.exec(L);if(I){let D=parseInt(I[1]);return U.toUpperCase()+`

`+L+`

`+AZ(N.getShaderSource(E),D)}else return L}function TZ(N,E){let U=kZ(E);return[`vec4 ${N}( vec4 value ) {`,`	return ${U[1]}( vec4( value.rgb * ${U[0]}, value.a ) );`,"}"].join(`
`)}var hZ={[$9]:"Linear",[J9]:"Reinhard",[Y9]:"Cineon",[Q9]:"ACESFilmic",[M9]:"AgX",[X9]:"Neutral",[R9]:"Custom"};function dZ(N,E){let U=hZ[E];if(U===void 0)return W0("WebGLProgram: Unsupported toneMapping:",E),"vec3 "+N+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+N+"( vec3 color ) { return "+U+"ToneMapping( color ); }"}var FH=new z;function jZ(){T0.getLuminanceCoefficients(FH);let N=FH.x.toFixed(4),E=FH.y.toFixed(4),U=FH.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${N}, ${E}, ${U} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function xZ(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(H9).join(`
`)}function yZ(N){let E=[];for(let U in N){let H=N[U];if(H===!1)continue;E.push("#define "+U+" "+H)}return E.join(`
`)}function bZ(N,E){let U={},H=N.getProgramParameter(E,N.ACTIVE_ATTRIBUTES);for(let O=0;O<H;O++){let L=N.getActiveAttrib(E,O),I=L.name,D=1;if(L.type===N.FLOAT_MAT2)D=2;if(L.type===N.FLOAT_MAT3)D=3;if(L.type===N.FLOAT_MAT4)D=4;U[I]={type:L.type,location:N.getAttribLocation(E,I),locationSize:D}}return U}function H9(N){return N!==""}function WD(N,E){let U=E.numSpotLightShadows+E.numSpotLightMaps-E.numSpotLightShadowsWithMaps;return N.replace(/NUM_SUN_LIGHTS/g,E.numSunLights).replace(/NUM_DIR_LIGHTS/g,E.numDirLights).replace(/NUM_SPOT_LIGHTS/g,E.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,E.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,U).replace(/NUM_RECT_AREA_LIGHTS/g,E.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,E.numPointLights).replace(/NUM_HEMI_LIGHTS/g,E.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,E.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,E.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,E.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,E.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,E.numPointLightShadows)}function ZD(N,E){return N.replace(/NUM_CLIPPING_PLANES/g,E.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,E.numClippingPlanes-E.numClipIntersection)}var cZ=/^[ \t]*#include +<([\w\d./]+)>/gm;function yO(N){return N.replace(cZ,pZ)}function pZ(N,E){let U=j0[E];if(U===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+E+">");return yO(U)}var gZ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $D(N){return N.replace(gZ,uZ)}function uZ(N,E,U,H){let O="";for(let L=parseInt(E);L<parseInt(U);L++)O+=H.replace(/\[\s*i\s*\]/g,"[ "+L+" ]").replace(/UNROLLED_LOOP_INDEX/g,L);return O}function JD(N){let E=`precision ${N.precision} float;
	precision ${N.precision} int;
	precision ${N.precision} sampler2D;
	precision ${N.precision} samplerCube;
	precision ${N.precision} sampler3D;
	precision ${N.precision} sampler2DArray;
	precision ${N.precision} sampler2DShadow;
	precision ${N.precision} samplerCubeShadow;
	precision ${N.precision} sampler2DArrayShadow;
	precision ${N.precision} isampler2D;
	precision ${N.precision} isampler3D;
	precision ${N.precision} isamplerCube;
	precision ${N.precision} isampler2DArray;
	precision ${N.precision} usampler2D;
	precision ${N.precision} usampler3D;
	precision ${N.precision} usamplerCube;
	precision ${N.precision} usampler2DArray;
	`;if(N.precision==="highp")E+=`
#define HIGH_PRECISION`;else if(N.precision==="mediump")E+=`
#define MEDIUM_PRECISION`;else if(N.precision==="lowp")E+=`
#define LOW_PRECISION`;return E}var lZ={[fE]:"SHADOWMAP_TYPE_PCF",[x1]:"SHADOWMAP_TYPE_VSM"};function iZ(N){return lZ[N.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nZ={[G1]:"ENVMAP_MODE_REFRACTION"};function mZ(N){if(N.envMap===!1)return"ENVMAP_MODE_REFLECTION";return nZ[N.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oZ={[Z9]:"ENVMAP_BLENDING_MULTIPLY",[A8]:"ENVMAP_BLENDING_MIX",[k8]:"ENVMAP_BLENDING_ADD"};function sZ(N){if(N.envMap===!1)return"ENVMAP_BLENDING_NONE";return oZ[N.combine]||"ENVMAP_BLENDING_NONE"}function YD(N,E,U,H){let O=N.getContext(),L=U.defines,I=U.vertexShader,D=U.fragmentShader,f=iZ(U),W=U.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",Z=mZ(U),J=sZ(U),$=xZ(U),R=yZ(L),M=O.createProgram(),C,Y,Q=U.glslVersion?"#version "+U.glslVersion+`
`:"";if(U.isRawShaderMaterial){if(C=["#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,R].filter(H9).join(`
`),C.length>0)C+=`
`;if(Y=["#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,R].filter(H9).join(`
`),Y.length>0)Y+=`
`}else C=[JD(U),"#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,R,U.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",U.batching?"#define USE_BATCHING":"",U.batchingColor?"#define USE_BATCHING_COLOR":"",U.instancing?"#define USE_INSTANCING":"",U.instancingColor?"#define USE_INSTANCING_COLOR":"",U.instancingMorph?"#define USE_INSTANCING_MORPH":"",U.useFog&&U.fog?"#define USE_FOG":"",U.useFog&&U.fogExp2?"#define FOG_EXP2":"",U.map?"#define USE_MAP":"",U.envMap?"#define USE_ENVMAP":"",U.envMap?"#define "+Z:"",U.lightMap?"#define USE_LIGHTMAP":"",U.aoMap?"#define USE_AOMAP":"",U.bumpMap?"#define USE_BUMPMAP":"",U.normalMap?"#define USE_NORMALMAP":"",U.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",U.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",U.displacementMap?"#define USE_DISPLACEMENTMAP":"",U.emissiveMap?"#define USE_EMISSIVEMAP":"",U.anisotropy?"#define USE_ANISOTROPY":"",U.anisotropyMap?"#define USE_ANISOTROPYMAP":"",U.clearcoatMap?"#define USE_CLEARCOATMAP":"",U.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",U.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",U.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",U.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",U.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",U.specularMap?"#define USE_SPECULARMAP":"",U.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",U.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",U.roughnessMap?"#define USE_ROUGHNESSMAP":"",U.metalnessMap?"#define USE_METALNESSMAP":"",U.alphaMap?"#define USE_ALPHAMAP":"",U.alphaHash?"#define USE_ALPHAHASH":"",U.transmission?"#define USE_TRANSMISSION":"",U.transmissionMap?"#define USE_TRANSMISSIONMAP":"",U.thicknessMap?"#define USE_THICKNESSMAP":"",U.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",U.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",U.mapUv?"#define MAP_UV "+U.mapUv:"",U.alphaMapUv?"#define ALPHAMAP_UV "+U.alphaMapUv:"",U.lightMapUv?"#define LIGHTMAP_UV "+U.lightMapUv:"",U.aoMapUv?"#define AOMAP_UV "+U.aoMapUv:"",U.emissiveMapUv?"#define EMISSIVEMAP_UV "+U.emissiveMapUv:"",U.bumpMapUv?"#define BUMPMAP_UV "+U.bumpMapUv:"",U.normalMapUv?"#define NORMALMAP_UV "+U.normalMapUv:"",U.displacementMapUv?"#define DISPLACEMENTMAP_UV "+U.displacementMapUv:"",U.metalnessMapUv?"#define METALNESSMAP_UV "+U.metalnessMapUv:"",U.roughnessMapUv?"#define ROUGHNESSMAP_UV "+U.roughnessMapUv:"",U.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+U.anisotropyMapUv:"",U.clearcoatMapUv?"#define CLEARCOATMAP_UV "+U.clearcoatMapUv:"",U.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+U.clearcoatNormalMapUv:"",U.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+U.clearcoatRoughnessMapUv:"",U.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+U.diffuseRoughnessMapUv:"",U.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+U.iridescenceMapUv:"",U.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+U.iridescenceThicknessMapUv:"",U.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+U.sheenColorMapUv:"",U.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+U.sheenRoughnessMapUv:"",U.specularMapUv?"#define SPECULARMAP_UV "+U.specularMapUv:"",U.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+U.specularColorMapUv:"",U.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+U.specularIntensityMapUv:"",U.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+U.transmissionMapUv:"",U.thicknessMapUv?"#define THICKNESSMAP_UV "+U.thicknessMapUv:"",U.vertexTangents&&U.flatShading===!1?"#define USE_TANGENT":"",U.vertexNormals?"#define HAS_NORMAL":"",U.vertexColors?"#define USE_COLOR":"",U.vertexAlphas?"#define USE_COLOR_ALPHA":"",U.vertexUv1s?"#define USE_UV1":"",U.vertexUv2s?"#define USE_UV2":"",U.vertexUv3s?"#define USE_UV3":"",U.pointsUvs?"#define USE_POINTS_UV":"",U.flatShading?"#define FLAT_SHADED":"",U.skinning?"#define USE_SKINNING":"",U.morphTargets?"#define USE_MORPHTARGETS":"",U.morphNormals&&U.flatShading===!1?"#define USE_MORPHNORMALS":"",U.morphColors?"#define USE_MORPHCOLORS":"",U.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+U.morphTextureStride:"",U.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+U.morphTargetsCount:"",U.doubleSided?"#define DOUBLE_SIDED":"",U.flipSided?"#define FLIP_SIDED":"",U.shadowMapEnabled?"#define USE_SHADOWMAP":"",U.shadowMapEnabled?"#define "+f:"",U.sizeAttenuation?"#define USE_SIZEATTENUATION":"",U.numLightProbes>0?"#define USE_LIGHT_PROBES":"",U.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",U.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(H9).join(`
`),Y=[JD(U),"#define SHADER_TYPE "+U.shaderType,"#define SHADER_NAME "+U.shaderName,R,U.useFog&&U.fog?"#define USE_FOG":"",U.useFog&&U.fogExp2?"#define FOG_EXP2":"",U.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",U.map?"#define USE_MAP":"",U.matcap?"#define USE_MATCAP":"",U.envMap?"#define USE_ENVMAP":"",U.envMap?"#define "+W:"",U.envMap?"#define "+Z:"",U.envMap?"#define "+J:"",U.envMapPMREM?"#define ENVMAP_MAX_LOD "+U.envMapMaxLod+".0":"",U.envMapPMREM?"#define ENVMAP_SIZE "+U.envMapSize+".0":"",U.lightMap?"#define USE_LIGHTMAP":"",U.aoMap?"#define USE_AOMAP":"",U.bumpMap?"#define USE_BUMPMAP":"",U.normalMap?"#define USE_NORMALMAP":"",U.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",U.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",U.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",U.emissiveMap?"#define USE_EMISSIVEMAP":"",U.anisotropy?"#define USE_ANISOTROPY":"",U.anisotropyMap?"#define USE_ANISOTROPYMAP":"",U.clearcoat?"#define USE_CLEARCOAT":"",U.clearcoatMap?"#define USE_CLEARCOATMAP":"",U.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",U.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",U.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",U.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",U.dispersion?"#define USE_DISPERSION":"",U.retroreflection?"#define USE_RETROREFLECTION":"",U.iridescence?"#define USE_IRIDESCENCE":"",U.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",U.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",U.specularMap?"#define USE_SPECULARMAP":"",U.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",U.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",U.roughnessMap?"#define USE_ROUGHNESSMAP":"",U.metalnessMap?"#define USE_METALNESSMAP":"",U.alphaMap?"#define USE_ALPHAMAP":"",U.alphaTest?"#define USE_ALPHATEST":"",U.alphaHash?"#define USE_ALPHAHASH":"",U.sheen?"#define USE_SHEEN":"",U.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",U.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",U.transmission?"#define USE_TRANSMISSION":"",U.transmissionMap?"#define USE_TRANSMISSIONMAP":"",U.thicknessMap?"#define USE_THICKNESSMAP":"",U.vertexTangents&&U.flatShading===!1?"#define USE_TANGENT":"",U.vertexColors||U.instancingColor?"#define USE_COLOR":"",U.vertexAlphas||U.batchingColor?"#define USE_COLOR_ALPHA":"",U.vertexUv1s?"#define USE_UV1":"",U.vertexUv2s?"#define USE_UV2":"",U.vertexUv3s?"#define USE_UV3":"",U.pointsUvs?"#define USE_POINTS_UV":"",U.gradientMap?"#define USE_GRADIENTMAP":"",U.flatShading?"#define FLAT_SHADED":"",U.doubleSided?"#define DOUBLE_SIDED":"",U.flipSided?"#define FLIP_SIDED":"",U.shadowMapEnabled?"#define USE_SHADOWMAP":"",U.shadowMapEnabled?"#define "+f:"",U.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",U.numLightProbes>0?"#define USE_LIGHT_PROBES":"",U.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",U.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",U.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",U.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",U.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",U.toneMapping!==XN?"#define TONE_MAPPING":"",U.toneMapping!==XN?j0.tonemapping_pars_fragment:"",U.toneMapping!==XN?dZ("toneMapping",U.toneMapping):"",U.dithering?"#define DITHERING":"",U.opaque?"#define OPAQUE":"",j0.colorspace_pars_fragment,TZ("linearToOutputTexel",U.outputColorSpace),jZ(),U.useDepthPacking?"#define DEPTH_PACKING "+U.depthPacking:"",`
`].filter(H9).join(`
`);if(I=yO(I),I=WD(I,U),I=ZD(I,U),D=yO(D),D=WD(D,U),D=ZD(D,U),I=$D(I),D=$D(D),U.isRawShaderMaterial!==!0)Q=`#version 300 es
`,C=[$,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,Y=["#define varying in",U.glslVersion===bH?"":"layout(location = 0) out highp vec4 pc_fragColor;",U.glslVersion===bH?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Y;let w=Q+C+I,B=Q+Y+D,K=xO(O,O.VERTEX_SHADER,w),q=xO(O,O.FRAGMENT_SHADER,B);if(O.attachShader(M,K),O.attachShader(M,q),U.index0AttributeName!==void 0)O.bindAttribLocation(M,0,U.index0AttributeName);else if(U.hasPositionAttribute===!0)O.bindAttribLocation(M,0,"position");O.linkProgram(M);function F(p){if(N.debug.checkShaderErrors){let T=O.getProgramInfoLog(M)||"",b=O.getShaderInfoLog(K)||"",t=O.getShaderInfoLog(q)||"",A=T.trim(),l=b.trim(),r=t.trim(),d=!0,n=!0;if(O.getProgramParameter(M,O.LINK_STATUS)===!1)if(d=!1,typeof N.debug.onShaderError==="function")N.debug.onShaderError(O,M,K,q);else{let c=fD(O,K,"vertex"),m=fD(O,q,"fragment");w0("WebGLProgram: Shader Error "+O.getError()+" - VALIDATE_STATUS "+O.getProgramParameter(M,O.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+A+`
`+c+`
`+m)}else if(A!=="")W0("WebGLProgram: Program Info Log:",A);else if(l===""||r==="")n=!1;if(n)p.diagnostics={runnable:d,programLog:A,vertexShader:{log:l,prefix:C},fragmentShader:{log:r,prefix:Y}}}O.deleteShader(K),O.deleteShader(q),_=new OE(O,M),X=bZ(O,M)}let _;this.getUniforms=function(){if(_===void 0)F(this);return _};let X;this.getAttributes=function(){if(X===void 0)F(this);return X};let S=U.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=O.getProgramParameter(M,BZ);return S},this.destroy=function(){H.releaseStatesOfProgram(this),O.deleteProgram(M),this.program=void 0},this.type=U.shaderType,this.name=U.shaderName,this.id=_Z++,this.cacheKey=E,this.usedTimes=1,this.program=M,this.vertexShader=K,this.fragmentShader=q,this}var aZ=0;class bO{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(N,E,U){let H=this._getShaderCacheForMaterial(N);if(H.has(E)===!1)H.add(E),E.usedTimes++;if(H.has(U)===!1)H.add(U),U.usedTimes++;return this}remove(N){let E=this.materialCache.get(N);for(let U of E)if(U.usedTimes--,U.usedTimes===0)this.shaderCache.delete(U.code);return this.materialCache.delete(N),this}getVertexShaderStage(N){return this._getShaderStage(N.vertexShader)}getFragmentShaderStage(N){return this._getShaderStage(N.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(N){let E=this.materialCache,U=E.get(N);if(U===void 0)U=new Set,E.set(N,U);return U}_getShaderStage(N){let E=this.shaderCache,U=E.get(N);if(U===void 0)U=new QD(N),E.set(N,U);return U}}class QD{constructor(N){this.id=aZ++,this.code=N,this.usedTimes=0}}function tZ(N){return N===PN||N===c1||N===p1}function RD(N,E,U,H,O,L){let I=new o1,D=new bO,f=new Set,W=[],Z=new Map,J=H.logarithmicDepthBuffer,$=H.precision,R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(X){if(f.add(X),X===0)return"uv";return`uv${X}`}function C(X,S,p,T,b,t){let A=T.fog,l=b.geometry,r=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?T.environment:null,d=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,n=E.get(X.envMap||r,d),c=R[X.type];if(X.precision!==null){if($=H.getMaxPrecision(X.precision),$!==X.precision)W0("WebGLProgram.getParameters:",X.precision,"not supported, using",$,"instead.")}let m=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,E0=m!==void 0?m.length:0,P0=0;if(l.morphAttributes.position!==void 0)P0=1;if(l.morphAttributes.normal!==void 0)P0=2;if(l.morphAttributes.color!==void 0)P0=3;let g,f0,G0,k0;if(c){let b0=BN[c];g=b0.vertexShader,f0=b0.fragmentShader}else{g=X.vertexShader,f0=X.fragmentShader;let b0=D.getVertexShaderStage(X),q0=D.getFragmentShaderStage(X);D.update(X,b0,q0),G0=b0.id,k0=q0.id}let A0=N.getRenderTarget(),F0=N.state.buffers.depth.getReversed(),N3=b.isInstancedMesh===!0,u0=b.isBatchedMesh===!0,y0=!!X.map,D3=!!X.matcap,m0=!!n,X3=m0&&n.isPMREMTexture===!0,S3=!!X.aoMap,LN=!!X.lightMap,MN=!!X.bumpMap&&X.wireframe===!1,V3=!!X.normalMap,n3=!!X.displacementMap,IN=!!X.emissiveMap,DN=!!X.metalnessMap,AN=!!X.roughnessMap,h=X.anisotropy>0,kN=X.clearcoat>0,U3=X.diffuseRoughness>0,q3=X.dispersion>0,R0=X.retroreflectivity>0,f3=X.iridescence>0,B0=X.sheen>0,d0=X.transmission>0,fN=h&&!!X.anisotropyMap,m3=kN&&!!X.clearcoatMap,V=kN&&!!X.clearcoatNormalMap,P=kN&&!!X.clearcoatRoughnessMap,j=U3&&!!X.diffuseRoughnessMap,U0=f3&&!!X.iridescenceMap,e=f3&&!!X.iridescenceThicknessMap,I0=B0&&!!X.sheenColorMap,H0=B0&&!!X.sheenRoughnessMap,i=!!X.specularMap,s=!!X.specularColorMap,v=!!X.specularIntensityMap,N0=d0&&!!X.transmissionMap,o=d0&&!!X.thicknessMap,a=!!X.gradientMap,D0=!!X.alphaMap,L0=X.alphaTest>0,v0=!!X.alphaHash,K0=!!X.extensions,s0=XN;if(X.toneMapped){if(A0===null||A0.isXRRenderTarget===!0)s0=N.toneMapping}let O0=X3?n.isCompressedCubeTexture?n.image[0].mipmaps:n.mipmaps:null,c0={shaderID:c,shaderType:X.type,shaderName:X.name,vertexShader:g,fragmentShader:f0,defines:X.defines,customVertexShaderID:G0,customFragmentShaderID:k0,isRawShaderMaterial:X.isRawShaderMaterial===!0,glslVersion:X.glslVersion,precision:$,batching:u0,batchingColor:u0&&b._colorsTexture!==null,instancing:N3,instancingColor:N3&&b.instanceColor!==null,instancingMorph:N3&&b.morphTexture!==null,outputColorSpace:A0===null?N.outputColorSpace:A0.isXRRenderTarget===!0?A0.texture.colorSpace:T0.workingColorSpace,alphaToCoverage:!!X.alphaToCoverage,map:y0,matcap:D3,envMap:m0,envMapMode:m0&&n.mapping,envMapPMREM:X3,envMapMaxLod:X3?O0.length-1:null,envMapSize:X3?O0[0].width:null,aoMap:S3,lightMap:LN,bumpMap:MN,normalMap:V3,displacementMap:n3,emissiveMap:IN,normalMapObjectSpace:V3&&X.normalMapType===x8,normalMapTangentSpace:V3&&X.normalMapType===dU,packedNormalMap:V3&&X.normalMapType===dU&&tZ(X.normalMap.format),metalnessMap:DN,roughnessMap:AN,anisotropy:h,anisotropyMap:fN,clearcoat:kN,clearcoatMap:m3,clearcoatNormalMap:V,clearcoatRoughnessMap:P,diffuseRoughness:U3,diffuseRoughnessMap:j,dispersion:q3,retroreflection:R0,iridescence:f3,iridescenceMap:U0,iridescenceThicknessMap:e,sheen:B0,sheenColorMap:I0,sheenRoughnessMap:H0,specularMap:i,specularColorMap:s,specularIntensityMap:v,transmission:d0,transmissionMap:N0,thicknessMap:o,gradientMap:a,opaque:X.transparent===!1&&X.blending===M1&&X.alphaToCoverage===!1,alphaMap:D0,alphaTest:L0,alphaHash:v0,combine:X.combine,mapUv:y0&&M(X.map.channel),aoMapUv:S3&&M(X.aoMap.channel),lightMapUv:LN&&M(X.lightMap.channel),bumpMapUv:MN&&M(X.bumpMap.channel),normalMapUv:V3&&M(X.normalMap.channel),displacementMapUv:n3&&M(X.displacementMap.channel),emissiveMapUv:IN&&M(X.emissiveMap.channel),metalnessMapUv:DN&&M(X.metalnessMap.channel),roughnessMapUv:AN&&M(X.roughnessMap.channel),anisotropyMapUv:fN&&M(X.anisotropyMap.channel),clearcoatMapUv:m3&&M(X.clearcoatMap.channel),clearcoatNormalMapUv:V&&M(X.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&M(X.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&M(X.diffuseRoughnessMap.channel),iridescenceMapUv:U0&&M(X.iridescenceMap.channel),iridescenceThicknessMapUv:e&&M(X.iridescenceThicknessMap.channel),sheenColorMapUv:I0&&M(X.sheenColorMap.channel),sheenRoughnessMapUv:H0&&M(X.sheenRoughnessMap.channel),specularMapUv:i&&M(X.specularMap.channel),specularColorMapUv:s&&M(X.specularColorMap.channel),specularIntensityMapUv:v&&M(X.specularIntensityMap.channel),transmissionMapUv:N0&&M(X.transmissionMap.channel),thicknessMapUv:o&&M(X.thicknessMap.channel),alphaMapUv:D0&&M(X.alphaMap.channel),vertexTangents:!!l.attributes.tangent&&(V3||h),vertexNormals:!!l.attributes.normal,vertexColors:X.vertexColors,vertexAlphas:X.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!l.attributes.uv&&(y0||D0),fog:!!A,useFog:X.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:X.wireframe===!1&&(X.flatShading===!0||l.attributes.normal===void 0&&V3===!1&&(X.isMeshLambertMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isMeshPhysicalMaterial)),sizeAttenuation:X.sizeAttenuation===!0,logarithmicDepthBuffer:J,reversedDepthBuffer:F0,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:l.attributes.position!==void 0,morphTargets:l.morphAttributes.position!==void 0,morphNormals:l.morphAttributes.normal!==void 0,morphColors:l.morphAttributes.color!==void 0,morphTargetsCount:E0,morphTextureStride:P0,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:t.length,numClippingPlanes:L.numPlanes,numClipIntersection:L.numIntersection,dithering:X.dithering,shadowMapEnabled:N.shadowMap.enabled&&p.length>0,shadowMapType:N.shadowMap.type,toneMapping:s0,decodeVideoTexture:y0&&X.map.isVideoTexture===!0&&T0.getTransfer(X.map.colorSpace)===n0,decodeVideoTextureEmissive:IN&&X.emissiveMap.isVideoTexture===!0&&T0.getTransfer(X.emissiveMap.colorSpace)===n0,premultipliedAlpha:X.premultipliedAlpha,doubleSided:X.side===UN,flipSided:X.side===J3,useDepthPacking:X.depthPacking>=0,depthPacking:X.depthPacking||0,index0AttributeName:X.index0AttributeName,extensionClipCullDistance:K0&&X.extensions.clipCullDistance===!0&&U.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K0&&X.extensions.multiDraw===!0||u0)&&U.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:U.has("KHR_parallel_shader_compile"),customProgramCacheKey:X.customProgramCacheKey()};return c0.vertexUv1s=f.has(1),c0.vertexUv2s=f.has(2),c0.vertexUv3s=f.has(3),f.clear(),c0}function Y(X){let S=[];if(X.shaderID)S.push(X.shaderID);else S.push(X.customVertexShaderID),S.push(X.customFragmentShaderID);if(X.defines!==void 0)for(let p in X.defines)S.push(p),S.push(X.defines[p]);if(X.isRawShaderMaterial===!1)Q(S,X),w(S,X),S.push(N.outputColorSpace);return S.push(X.customProgramCacheKey),S.join()}function Q(X,S){X.push(S.precision),X.push(S.outputColorSpace),X.push(S.envMapMode),X.push(S.envMapPMREM),X.push(S.envMapMaxLod),X.push(S.envMapSize),X.push(S.mapUv),X.push(S.alphaMapUv),X.push(S.lightMapUv),X.push(S.aoMapUv),X.push(S.bumpMapUv),X.push(S.normalMapUv),X.push(S.displacementMapUv),X.push(S.emissiveMapUv),X.push(S.metalnessMapUv),X.push(S.roughnessMapUv),X.push(S.anisotropyMapUv),X.push(S.clearcoatMapUv),X.push(S.clearcoatNormalMapUv),X.push(S.clearcoatRoughnessMapUv),X.push(S.diffuseRoughnessMapUv),X.push(S.iridescenceMapUv),X.push(S.iridescenceThicknessMapUv),X.push(S.sheenColorMapUv),X.push(S.sheenRoughnessMapUv),X.push(S.specularMapUv),X.push(S.specularColorMapUv),X.push(S.specularIntensityMapUv),X.push(S.transmissionMapUv),X.push(S.thicknessMapUv),X.push(S.combine),X.push(S.fogExp2),X.push(S.sizeAttenuation),X.push(S.morphTargetsCount),X.push(S.numSunLights),X.push(S.numDirLights),X.push(S.numPointLights),X.push(S.numSpotLights),X.push(S.numSpotLightMaps),X.push(S.numHemiLights),X.push(S.numRectAreaLights),X.push(S.numSunLightShadows),X.push(S.numDirLightShadows),X.push(S.numPointLightShadows),X.push(S.numSpotLightShadows),X.push(S.numSpotLightShadowsWithMaps),X.push(S.numLightProbes),X.push(S.shadowMapType),X.push(S.toneMapping),X.push(S.numClippingPlanes),X.push(S.numClipIntersection),X.push(S.depthPacking)}function w(X,S){if(I.disableAll(),S.instancing)I.enable(0);if(S.instancingColor)I.enable(1);if(S.instancingMorph)I.enable(2);if(S.matcap)I.enable(3);if(S.envMap)I.enable(4);if(S.normalMapObjectSpace)I.enable(5);if(S.normalMapTangentSpace)I.enable(6);if(S.clearcoat)I.enable(7);if(S.iridescence)I.enable(8);if(S.alphaTest)I.enable(9);if(S.vertexColors)I.enable(10);if(S.vertexAlphas)I.enable(11);if(S.vertexUv1s)I.enable(12);if(S.vertexUv2s)I.enable(13);if(S.vertexUv3s)I.enable(14);if(S.vertexTangents)I.enable(15);if(S.anisotropy)I.enable(16);if(S.alphaHash)I.enable(17);if(S.batching)I.enable(18);if(S.dispersion)I.enable(19);if(S.retroreflection)I.enable(24);if(S.diffuseRoughness)I.enable(25);if(S.batchingColor)I.enable(20);if(S.gradientMap)I.enable(21);if(S.packedNormalMap)I.enable(22);if(S.vertexNormals)I.enable(23);if(X.push(I.mask),I.disableAll(),S.fog)I.enable(0);if(S.useFog)I.enable(1);if(S.flatShading)I.enable(2);if(S.logarithmicDepthBuffer)I.enable(3);if(S.reversedDepthBuffer)I.enable(4);if(S.skinning)I.enable(5);if(S.morphTargets)I.enable(6);if(S.morphNormals)I.enable(7);if(S.morphColors)I.enable(8);if(S.premultipliedAlpha)I.enable(9);if(S.shadowMapEnabled)I.enable(10);if(S.doubleSided)I.enable(11);if(S.flipSided)I.enable(12);if(S.useDepthPacking)I.enable(13);if(S.dithering)I.enable(14);if(S.transmission)I.enable(15);if(S.sheen)I.enable(16);if(S.opaque)I.enable(17);if(S.pointsUvs)I.enable(18);if(S.decodeVideoTexture)I.enable(19);if(S.decodeVideoTextureEmissive)I.enable(20);if(S.alphaToCoverage)I.enable(21);if(S.numLightProbeGrids>0)I.enable(22);if(S.hasPositionAttribute)I.enable(23);X.push(I.mask)}function B(X){let S=R[X.type],p;if(S){let T=BN[S];p=B6.clone(T.uniforms)}else p=X.uniforms;return p}function K(X,S){let p=Z.get(S);if(p!==void 0)++p.usedTimes;else p=new YD(N,S,X,O),W.push(p),Z.set(S,p);return p}function q(X){if(--X.usedTimes===0){let S=W.indexOf(X);W[S]=W[W.length-1],W.pop(),Z.delete(X.cacheKey),X.destroy()}}function F(X){D.remove(X)}function _(){D.dispose()}return{getParameters:C,getProgramCacheKey:Y,getUniforms:B,acquireProgram:K,releaseProgram:q,releaseShaderCache:F,programs:W,dispose:_}}function MD(){let N=new WeakMap;function E(I){return N.has(I)}function U(I){let D=N.get(I);if(D===void 0)D={},N.set(I,D);return D}function H(I){N.delete(I)}function O(I,D,f){N.get(I)[D]=f}function L(){N=new WeakMap}return{has:E,get:U,remove:H,update:O,dispose:L}}function rZ(N,E){if(N.groupOrder!==E.groupOrder)return N.groupOrder-E.groupOrder;else if(N.renderOrder!==E.renderOrder)return N.renderOrder-E.renderOrder;else if(N.material.id!==E.material.id)return N.material.id-E.material.id;else if(N.materialVariant!==E.materialVariant)return N.materialVariant-E.materialVariant;else if(N.z!==E.z)return N.z-E.z;else return N.id-E.id}function XD(N,E){if(N.groupOrder!==E.groupOrder)return N.groupOrder-E.groupOrder;else if(N.renderOrder!==E.renderOrder)return N.renderOrder-E.renderOrder;else if(N.z!==E.z)return E.z-N.z;else return N.id-E.id}function PD(){let N=[],E=0,U=[],H=[],O=[];function L(){E=0,U.length=0,H.length=0,O.length=0}function I($){let R=0;if($.isInstancedMesh)R+=2;if($.isSkinnedMesh)R+=1;return R}function D($,R,M,C,Y,Q){let w=N[E];if(w===void 0)w={id:$.id,object:$,geometry:R,material:M,materialVariant:I($),groupOrder:C,renderOrder:$.renderOrder,z:Y,group:Q},N[E]=w;else w.id=$.id,w.object=$,w.geometry=R,w.material=M,w.materialVariant=I($),w.groupOrder=C,w.renderOrder=$.renderOrder,w.z=Y,w.group=Q;return E++,w}function f($,R,M,C,Y,Q,w){if(w.reversedDepth===!0)Y=-Y;let B=D($,R,M,C,Y,Q);if(M.transmission>0)H.push(B);else if(M.transparent===!0)O.push(B);else U.push(B)}function W($,R,M,C,Y,Q){let w=D($,R,M,C,Y,Q);if(M.transmission>0)H.unshift(w);else if(M.transparent===!0)O.unshift(w);else U.unshift(w)}function Z($,R){if(U.length>1)U.sort($||rZ);if(H.length>1)H.sort(R||XD);if(O.length>1)O.sort(R||XD)}function J(){for(let $=E,R=N.length;$<R;$++){let M=N[$];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:U,transmissive:H,transparent:O,init:L,push:f,unshift:W,finish:J,sort:Z}}function GD(){let N=new WeakMap;function E(H,O){let L=N.get(H),I;if(L===void 0)I=new PD,N.set(H,[I]);else if(O>=L.length)I=new PD,L.push(I);else I=L[O];return I}function U(){N=new WeakMap}return{get:E,dispose:U}}function eZ(){let N={};return{get:function(E){if(N[E.id]!==void 0)return N[E.id];let U;switch(E.type){case"SunLight":case"DirectionalLight":U={direction:new z,color:new M0};break;case"SpotLight":U={position:new z,direction:new z,color:new M0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":U={position:new z,color:new M0,distance:0,decay:0};break;case"HemisphereLight":U={direction:new z,skyColor:new M0,groundColor:new M0};break;case"RectAreaLight":U={color:new M0,position:new z,halfWidth:new z,halfHeight:new z};break}return N[E.id]=U,U}}}function N$(){let N={};return{get:function(E){if(N[E.id]!==void 0)return N[E.id];let U;switch(E.type){case"SunLight":case"DirectionalLight":U={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q0};break;case"SpotLight":U={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q0};break;case"PointLight":U={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q0,shadowCameraNear:1,shadowCameraFar:1000};break}return N[E.id]=U,U}}}var E$=0;function U$(N,E){return(E.castShadow?2:0)-(N.castShadow?2:0)+(E.map?1:0)-(N.map?1:0)}function KD(N){let E=new eZ,U=N$(),H={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let W=0;W<9;W++)H.probe.push(new z);let O=new z,L=new C0,I=new C0;function D(W){let Z=0,J=0,$=0;for(let b=0;b<9;b++)H.probe[b].set(0,0,0);let R=0,M=0,C=0,Y=0,Q=0,w=0,B=0,K=0,q=0,F=0,_=0,X=0,S=0,p=0;W.sort(U$);for(let b=0,t=W.length;b<t;b++){let A=W[b],l=A.color,r=A.intensity,d=A.distance,n=null;if(A.shadow&&A.shadow.map)if(A.shadow.map.texture.format===PN)n=A.shadow.map.texture;else n=A.shadow.map.depthTexture||A.shadow.map.texture;if(A.isAmbientLight)Z+=l.r*r,J+=l.g*r,$+=l.b*r;else if(A.isLightProbe){for(let c=0;c<9;c++)H.probe[c].addScaledVector(A.sh.coefficients[c],r);p++}else if(A.isSunLight){let c=E.get(A);if(c.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let m=A.shadow,E0=U.get(A);E0.shadowIntensity=m.intensity,E0.shadowBias=m.bias,E0.shadowNormalBias=m.normalBias,E0.shadowRadius=m.radius,E0.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),H.sunShadow[M]=E0,H.sunShadowMap[M]=n;let P0=m.getViewportCount();for(let g=0;g<P0;g++)H.sunShadowMatrix[C+g]=m.getMatrix(g),H.sunShadowCascade[C+g]=m._cascadeData[g];C+=P0,M++}H.sun[R]=c,R++}else if(A.isDirectionalLight){let c=E.get(A);if(c.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let m=A.shadow,E0=U.get(A);E0.shadowIntensity=m.intensity,E0.shadowBias=m.bias,E0.shadowNormalBias=m.normalBias,E0.shadowRadius=m.radius,E0.shadowMapSize=m.mapSize,H.directionalShadow[Y]=E0,H.directionalShadowMap[Y]=n,H.directionalShadowMatrix[Y]=A.shadow.matrix,q++}H.directional[Y]=c,Y++}else if(A.isSpotLight){let c=E.get(A);c.position.setFromMatrixPosition(A.matrixWorld),c.color.copy(l).multiplyScalar(r),c.distance=d,c.coneCos=Math.cos(A.angle),c.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),c.decay=A.decay,H.spot[w]=c;let m=A.shadow;if(A.map){if(H.spotLightMap[X]=A.map,X++,m.updateMatrices(A),A.castShadow)S++}if(H.spotLightMatrix[w]=m.matrix,A.castShadow){let E0=U.get(A);E0.shadowIntensity=m.intensity,E0.shadowBias=m.bias,E0.shadowNormalBias=m.normalBias,E0.shadowRadius=m.radius,E0.shadowMapSize=m.mapSize,H.spotShadow[w]=E0,H.spotShadowMap[w]=n,_++}w++}else if(A.isRectAreaLight){let c=E.get(A);c.color.copy(l).multiplyScalar(r),c.halfWidth.set(A.width*0.5,0,0),c.halfHeight.set(0,A.height*0.5,0),H.rectArea[B]=c,B++}else if(A.isPointLight){let c=E.get(A);if(c.color.copy(A.color).multiplyScalar(A.intensity),c.distance=A.distance,c.decay=A.decay,A.castShadow){let m=A.shadow,E0=U.get(A);E0.shadowIntensity=m.intensity,E0.shadowBias=m.bias,E0.shadowNormalBias=m.normalBias,E0.shadowRadius=m.radius,E0.shadowMapSize=m.mapSize,E0.shadowCameraNear=m.camera.near,E0.shadowCameraFar=m.camera.far,H.pointShadow[Q]=E0,H.pointShadowMap[Q]=n,H.pointShadowMatrix[Q]=A.shadow.matrix,F++}H.point[Q]=c,Q++}else if(A.isHemisphereLight){let c=E.get(A);c.skyColor.copy(A.color).multiplyScalar(r),c.groundColor.copy(A.groundColor).multiplyScalar(r),H.hemi[K]=c,K++}}if(B>0)if(N.has("OES_texture_float_linear")===!0)H.rectAreaLTC1=Z0.LTC_FLOAT_1,H.rectAreaLTC2=Z0.LTC_FLOAT_2;else H.rectAreaLTC1=Z0.LTC_HALF_1,H.rectAreaLTC2=Z0.LTC_HALF_2;H.ambient[0]=Z,H.ambient[1]=J,H.ambient[2]=$;let T=H.hash;if(T.sunLength!==R||T.directionalLength!==Y||T.pointLength!==Q||T.spotLength!==w||T.rectAreaLength!==B||T.hemiLength!==K||T.numSunShadows!==M||T.numDirectionalShadows!==q||T.numPointShadows!==F||T.numSpotShadows!==_||T.numSpotMaps!==X||T.numLightProbes!==p)H.sun.length=R,H.directional.length=Y,H.spot.length=w,H.rectArea.length=B,H.point.length=Q,H.hemi.length=K,H.sunShadow.length=M,H.sunShadowMap.length=M,H.sunShadowMatrix.length=C,H.sunShadowCascade.length=C,H.directionalShadow.length=q,H.directionalShadowMap.length=q,H.directionalShadowMatrix.length=q,H.pointShadow.length=F,H.pointShadowMap.length=F,H.pointShadowMatrix.length=F,H.spotShadow.length=_,H.spotShadowMap.length=_,H.spotLightMatrix.length=_+X-S,H.spotLightMap.length=X,H.numSpotLightShadowsWithMaps=S,H.numLightProbes=p,T.sunLength=R,T.directionalLength=Y,T.pointLength=Q,T.spotLength=w,T.rectAreaLength=B,T.hemiLength=K,T.numSunShadows=M,T.numDirectionalShadows=q,T.numPointShadows=F,T.numSpotShadows=_,T.numSpotMaps=X,T.numLightProbes=p,H.version=E$++}function f(W,Z){let J=0,$=0,R=0,M=0,C=0,Y=0,Q=Z.matrixWorldInverse;for(let w=0,B=W.length;w<B;w++){let K=W[w];if(K.isSunLight){let q=H.sun[J];q.direction.setFromMatrixPosition(K.matrixWorld),q.direction.transformDirection(Q),J++}else if(K.isDirectionalLight){let q=H.directional[$];q.direction.setFromMatrixPosition(K.matrixWorld),O.setFromMatrixPosition(K.target.matrixWorld),q.direction.sub(O),q.direction.transformDirection(Q),$++}else if(K.isSpotLight){let q=H.spot[M];q.position.setFromMatrixPosition(K.matrixWorld),q.position.applyMatrix4(Q),q.direction.setFromMatrixPosition(K.matrixWorld),O.setFromMatrixPosition(K.target.matrixWorld),q.direction.sub(O),q.direction.transformDirection(Q),M++}else if(K.isRectAreaLight){let q=H.rectArea[C];q.position.setFromMatrixPosition(K.matrixWorld),q.position.applyMatrix4(Q),I.identity(),L.copy(K.matrixWorld),L.premultiply(Q),I.extractRotation(L),q.halfWidth.set(K.width*0.5,0,0),q.halfHeight.set(0,K.height*0.5,0),q.halfWidth.applyMatrix4(I),q.halfHeight.applyMatrix4(I),C++}else if(K.isPointLight){let q=H.point[R];q.position.setFromMatrixPosition(K.matrixWorld),q.position.applyMatrix4(Q),R++}else if(K.isHemisphereLight){let q=H.hemi[Y];q.direction.setFromMatrixPosition(K.matrixWorld),q.direction.transformDirection(Q),Y++}}}return{setup:D,setupView:f,state:H}}function CD(N){let E=new KD(N),U=[],H=[],O=[];function L($){J.camera=$,U.length=0,H.length=0,O.length=0}function I($){U.push($)}function D($){H.push($)}function f($){O.push($)}function W(){E.setup(U)}function Z($){E.setupView(U,$)}let J={lightsArray:U,shadowsArray:H,lightProbeGridArray:O,camera:null,lights:E,transmissionRenderTarget:{},textureUnits:0};return{init:L,state:J,setupLights:W,setupLightsView:Z,pushLight:I,pushShadow:D,pushLightProbeGrid:f}}function SD(N){let E=new WeakMap;function U(O,L=0){let I=E.get(O),D;if(I===void 0)D=new CD(N),E.set(O,[D]);else if(L>=I.length)D=new CD(N),I.push(D);else D=I[L];return D}function H(){E=new WeakMap}return{get:U,dispose:H}}var VD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,qD=`
uniform sampler2D shadow_pass;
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

}
`;var O$=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],L$=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],FD=new C0,O9=new z,cO=new z;function vD(N,E,U){let H=new lN,O=new Q0,L=new Q0,I=new l0,D=new MO,f=new XO,W={},Z=U.maxTextureSize,J={[WN]:J3,[J3]:WN,[UN]:UN},$=new JN({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q0},radius:{value:4}},vertexShader:VD,fragmentShader:qD}),R=$.clone();R.defines.HORIZONTAL_PASS=1;let M=new C3;M.setAttribute("position",new k3(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let C=new M3(M,$),Y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fE;let Q=this.type;this.render=function(F,_,X){if(Y.enabled===!1)return;if(Y.autoUpdate===!1&&Y.needsUpdate===!1)return;if(F.length===0)return;if(this.type===J8)W0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fE;let S=N.getRenderTarget(),p=N.getActiveCubeFace(),T=N.getActiveMipmapLevel(),b=N.state;if(b.setBlending(pN),b.buffers.depth.getReversed()===!0)b.buffers.color.setClear(0,0,0,0);else b.buffers.color.setClear(1,1,1,1);b.buffers.depth.setTest(!0),b.setScissorTest(!1);let t=Q!==this.type;if(t)_.traverse(function(A){if(A.material)if(Array.isArray(A.material))A.material.forEach((l)=>l.needsUpdate=!0);else A.material.needsUpdate=!0});for(let A=0,l=F.length;A<l;A++){let r=F[A],d=r.shadow;if(d===void 0){W0("WebGLShadowMap:",r,"has no shadow.");continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;O.copy(d.mapSize);let n=d.getFrameExtents();if(O.multiply(n),L.copy(d.mapSize),O.x>Z||O.y>Z){if(O.x>Z)L.x=Math.floor(Z/n.x),O.x=L.x*n.x,d.mapSize.x=L.x;if(O.y>Z)L.y=Math.floor(Z/n.y),O.y=L.y*n.y,d.mapSize.y=L.y}let c=N.state.buffers.depth.getReversed();if(d.camera._reversedDepth=c,d.map===null||t===!0){if(d.map!==null){if(d.map.depthTexture!==null)d.map.depthTexture.dispose(),d.map.depthTexture=null;d.map.dispose()}if(this.type===x1){if(r.isPointLight){W0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}d.map=new r3(O.x,O.y,{format:PN,type:b3,minFilter:$3,magFilter:$3,generateMipmaps:!1}),d.map.texture.name=r.name+".shadowMap",d.map.depthTexture=new iN(O.x,O.y,K3),d.map.depthTexture.name=r.name+".shadowMapDepth",d.map.depthTexture.format=ZN,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L3,d.map.depthTexture.magFilter=L3}else{if(r.isPointLight)d.map=new HE(O.x),d.map.depthTexture=new QO(O.x,y3);else d.map=new r3(O.x,O.y),d.map.depthTexture=new iN(O.x,O.y,y3);if(d.map.depthTexture.name=r.name+".shadowMap",d.map.depthTexture.format=ZN,this.type===fE)d.map.depthTexture.compareFunction=c?SE:CE,d.map.depthTexture.minFilter=$3,d.map.depthTexture.magFilter=$3;else d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L3,d.map.depthTexture.magFilter=L3}d.camera.updateProjectionMatrix()}if(d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==O.x||d.map.height!==O.y))d.map.setSize(O.x,O.y);let m=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();if(r.isPointLight!==!0)d.updateMatrices(r,X);for(let E0=0;E0<m;E0++){let P0=d.getCamera(E0);if(r.isPointLight){let{camera:g,matrix:f0}=d,G0=r.distance||g.far;if(G0!==g.far)g.far=G0,g.updateProjectionMatrix();O9.setFromMatrixPosition(r.matrixWorld),g.position.copy(O9),cO.copy(g.position),cO.add(O$[E0]),g.up.copy(L$[E0]),g.lookAt(cO),g.updateMatrixWorld(),f0.makeTranslation(-O9.x,-O9.y,-O9.z),FD.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),d._frustum.setFromProjectionMatrix(FD,g.coordinateSystem,g.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)N.setRenderTarget(d.map,E0),N.clear();else{if(E0===0)N.setRenderTarget(d.map),N.clear();let g=d.getViewport(E0);I.set(L.x*g.x,L.y*g.y,L.x*g.z,L.y*g.w),b.viewport(I)}H=d.getFrustum(E0),K(_,X,P0,r,this.type)}if(d.isPointLightShadow!==!0&&this.type===x1)w(d,X);d.needsUpdate=!1}Q=this.type,Y.needsUpdate=!1,N.setRenderTarget(S,p,T)};function w(F,_){let X=E.update(C);if($.defines.VSM_SAMPLES!==F.blurSamples)$.defines.VSM_SAMPLES=F.blurSamples,R.defines.VSM_SAMPLES=F.blurSamples,$.needsUpdate=!0,R.needsUpdate=!0;if(F.mapPass===null)F.mapPass=new r3(O.x,O.y,{format:PN,type:b3});else if(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)F.mapPass.setSize(F.map.width,F.map.height);$.uniforms.shadow_pass.value=F.map.depthTexture,$.uniforms.resolution.value.set(F.map.width,F.map.height),$.uniforms.radius.value=F.radius,N.setRenderTarget(F.mapPass),N.clear(),N.renderBufferDirect(_,null,X,$,C,null),R.uniforms.shadow_pass.value=F.mapPass.texture,R.uniforms.resolution.value.set(F.map.width,F.map.height),R.uniforms.radius.value=F.radius,N.setRenderTarget(F.map),N.clear(),N.renderBufferDirect(_,null,X,R,C,null)}function B(F,_,X,S){let p=null,T=X.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(T!==void 0)p=T;else if(p=X.isPointLight===!0?f:D,N.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let b=p.uuid,t=_.uuid,A=W[b];if(A===void 0)A={},W[b]=A;let l=A[t];if(l===void 0)l=p.clone(),A[t]=l,_.addEventListener("dispose",q);p=l}if(p.visible=_.visible,p.wireframe=_.wireframe,S===x1)p.side=_.shadowSide!==null?_.shadowSide:_.side;else p.side=_.shadowSide!==null?_.shadowSide:J[_.side];if(p.alphaMap=_.alphaMap,p.alphaTest=_.alphaToCoverage===!0?0.5:_.alphaTest,p.map=_.map,p.clipShadows=_.clipShadows,p.clippingPlanes=_.clippingPlanes,p.clipIntersection=_.clipIntersection,p.displacementMap=_.displacementMap,p.displacementScale=_.displacementScale,p.displacementBias=_.displacementBias,p.wireframeLinewidth=_.wireframeLinewidth,p.linewidth=_.linewidth,X.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let b=N.properties.get(p);b.light=X}return p}function K(F,_,X,S,p){if(F.visible===!1)return;if(F.layers.test(_.layers)&&(F.isMesh||F.isLine||F.isPoints)){if((F.castShadow||F.receiveShadow&&p===x1)&&(!F.frustumCulled||F.intersectsFrustum(H))){F.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,F.matrixWorld);let t=E.update(F),A=F.material;if(Array.isArray(A)){let l=t.groups;for(let r=0,d=l.length;r<d;r++){let n=l[r],c=A[n.materialIndex];if(c&&c.visible){let m=B(F,c,S,p);F.onBeforeShadow(N,F,_,X,t,m,n),N.renderBufferDirect(X,null,t,m,F,n),F.onAfterShadow(N,F,_,X,t,m,n)}}}else if(A.visible){let l=B(F,A,S,p);F.onBeforeShadow(N,F,_,X,t,l,null),N.renderBufferDirect(X,null,t,l,F,null),F.onAfterShadow(N,F,_,X,t,l,null)}}}let b=F.children;for(let t=0,A=b.length;t<A;t++)K(b[t],_,X,S,p)}function q(F){F.target.removeEventListener("dispose",q);for(let X in W){let S=W[X],p=F.target.uuid;if(p in S)S[p].dispose(),delete S[p]}}}function wD(N,E){function U(){let v=!1,N0=new l0,o=null,a=new l0(0,0,0,0);return{setMask:function(D0){if(o!==D0&&!v)N.colorMask(D0,D0,D0,D0),o=D0},setLocked:function(D0){v=D0},setClear:function(D0,L0,v0,K0,s0){if(s0===!0)D0*=K0,L0*=K0,v0*=K0;if(N0.set(D0,L0,v0,K0),a.equals(N0)===!1)N.clearColor(D0,L0,v0,K0),a.copy(N0)},reset:function(){v=!1,o=null,a.set(-1,0,0,0)}}}function H(){let v=!1,N0=!1,o=null,a=null,D0=null;return{setReversed:function(L0){if(N0!==L0){let v0=E.get("EXT_clip_control");if(L0)v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.ZERO_TO_ONE_EXT);else v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.NEGATIVE_ONE_TO_ONE_EXT);N0=L0;let K0=D0;D0=null,this.setClear(K0)}},getReversed:function(){return N0},setTest:function(L0){if(L0)F0(N.DEPTH_TEST);else N3(N.DEPTH_TEST)},setMask:function(L0){if(o!==L0&&!v)N.depthMask(L0),o=L0},setFunc:function(L0){if(N0)L0=a8[L0];if(a!==L0){switch(L0){case tE:N.depthFunc(N.NEVER);break;case rE:N.depthFunc(N.ALWAYS);break;case eE:N.depthFunc(N.LESS);break;case P1:N.depthFunc(N.LEQUAL);break;case NU:N.depthFunc(N.EQUAL);break;case EU:N.depthFunc(N.GEQUAL);break;case UU:N.depthFunc(N.GREATER);break;case HU:N.depthFunc(N.NOTEQUAL);break;default:N.depthFunc(N.LEQUAL)}a=L0}},setLocked:function(L0){v=L0},setClear:function(L0){if(D0!==L0){if(D0=L0,N0)L0=1-L0;N.clearDepth(L0)}},reset:function(){v=!1,o=null,a=null,D0=null,N0=!1}}}function O(){let v=!1,N0=null,o=null,a=null,D0=null,L0=null,v0=null,K0=null,s0=null;return{setTest:function(O0){if(!v)if(O0)F0(N.STENCIL_TEST);else N3(N.STENCIL_TEST)},setMask:function(O0){if(N0!==O0&&!v)N.stencilMask(O0),N0=O0},setFunc:function(O0,c0,b0){if(o!==O0||a!==c0||D0!==b0)N.stencilFunc(O0,c0,b0),o=O0,a=c0,D0=b0},setOp:function(O0,c0,b0){if(L0!==O0||v0!==c0||K0!==b0)N.stencilOp(O0,c0,b0),L0=O0,v0=c0,K0=b0},setLocked:function(O0){v=O0},setClear:function(O0){if(s0!==O0)N.clearStencil(O0),s0=O0},reset:function(){v=!1,N0=null,o=null,a=null,D0=null,L0=null,v0=null,K0=null,s0=null}}}let L=new U,I=new H,D=new O,f=new WeakMap,W=new WeakMap,Z={},J={},$={},R=new WeakMap,M=[],C=null,Y=!1,Q=null,w=null,B=null,K=null,q=null,F=null,_=null,X=new M0(0,0,0),S=0,p=!1,T=null,b=null,t=null,A=null,l=null,r=N.getParameter(N.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,n=0,c=N.getParameter(N.VERSION);if(c.indexOf("WebGL")!==-1)n=parseFloat(/^WebGL (\d)/.exec(c)[1]),d=n>=1;else if(c.indexOf("OpenGL ES")!==-1)n=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),d=n>=2;let m=null,E0={},P0=N.getParameter(N.SCISSOR_BOX),g=N.getParameter(N.VIEWPORT),f0=new l0().fromArray(P0),G0=new l0().fromArray(g);function k0(v,N0,o,a){let D0=new Uint8Array(4),L0=N.createTexture();N.bindTexture(v,L0),N.texParameteri(v,N.TEXTURE_MIN_FILTER,N.NEAREST),N.texParameteri(v,N.TEXTURE_MAG_FILTER,N.NEAREST);for(let v0=0;v0<o;v0++)if(v===N.TEXTURE_3D||v===N.TEXTURE_2D_ARRAY)N.texImage3D(N0,0,N.RGBA,1,1,a,0,N.RGBA,N.UNSIGNED_BYTE,D0);else N.texImage2D(N0+v0,0,N.RGBA,1,1,0,N.RGBA,N.UNSIGNED_BYTE,D0);return L0}let A0={};A0[N.TEXTURE_2D]=k0(N.TEXTURE_2D,N.TEXTURE_2D,1),A0[N.TEXTURE_CUBE_MAP]=k0(N.TEXTURE_CUBE_MAP,N.TEXTURE_CUBE_MAP_POSITIVE_X,6),A0[N.TEXTURE_2D_ARRAY]=k0(N.TEXTURE_2D_ARRAY,N.TEXTURE_2D_ARRAY,1,1),A0[N.TEXTURE_3D]=k0(N.TEXTURE_3D,N.TEXTURE_3D,1,1),L.setClear(0,0,0,1),I.setClear(1),D.setClear(0),F0(N.DEPTH_TEST),I.setFunc(P1),MN(!1),V3(BH),F0(N.CULL_FACE),S3(pN);function F0(v){if(Z[v]!==!0)N.enable(v),Z[v]=!0}function N3(v){if(Z[v]!==!1)N.disable(v),Z[v]=!1}function u0(v,N0){if($[v]!==N0){if(N.bindFramebuffer(v,N0),$[v]=N0,v===N.DRAW_FRAMEBUFFER)$[N.FRAMEBUFFER]=N0;if(v===N.FRAMEBUFFER)$[N.DRAW_FRAMEBUFFER]=N0;return!0}return!1}function y0(v,N0){let o=M,a=!1;if(v){if(o=R.get(N0),o===void 0)o=[],R.set(N0,o);let D0=v.textures;if(o.length!==D0.length||o[0]!==N.COLOR_ATTACHMENT0){for(let L0=0,v0=D0.length;L0<v0;L0++)o[L0]=N.COLOR_ATTACHMENT0+L0;o.length=D0.length,a=!0}}else if(o[0]!==N.BACK)o[0]=N.BACK,a=!0;if(a)N.drawBuffers(o)}function D3(v){if(C!==v)return N.useProgram(v),C=v,!0;return!1}let m0={[X1]:N.FUNC_ADD,[Q8]:N.FUNC_SUBTRACT,[R8]:N.FUNC_REVERSE_SUBTRACT};m0[M8]=N.MIN,m0[X8]=N.MAX;let X3={[P8]:N.ZERO,[G8]:N.ONE,[K8]:N.SRC_COLOR,[f9]:N.SRC_ALPHA,[v8]:N.SRC_ALPHA_SATURATE,[q8]:N.DST_COLOR,[S8]:N.DST_ALPHA,[C8]:N.ONE_MINUS_SRC_COLOR,[W9]:N.ONE_MINUS_SRC_ALPHA,[F8]:N.ONE_MINUS_DST_COLOR,[V8]:N.ONE_MINUS_DST_ALPHA,[w8]:N.CONSTANT_COLOR,[z8]:N.ONE_MINUS_CONSTANT_COLOR,[B8]:N.CONSTANT_ALPHA,[_8]:N.ONE_MINUS_CONSTANT_ALPHA};function S3(v,N0,o,a,D0,L0,v0,K0,s0,O0){if(v===pN){if(Y===!0)N3(N.BLEND),Y=!1;return}if(Y===!1)F0(N.BLEND),Y=!0;if(v!==Y8){if(v!==Q||O0!==p){if(w!==X1||q!==X1)N.blendEquation(N.FUNC_ADD),w=X1,q=X1;if(O0)switch(v){case M1:N.blendFuncSeparate(N.ONE,N.ONE_MINUS_SRC_ALPHA,N.ONE,N.ONE_MINUS_SRC_ALPHA);break;case _H:N.blendFunc(N.ONE,N.ONE);break;case AH:N.blendFuncSeparate(N.ZERO,N.ONE_MINUS_SRC_COLOR,N.ZERO,N.ONE);break;case kH:N.blendFuncSeparate(N.DST_COLOR,N.ONE_MINUS_SRC_ALPHA,N.ZERO,N.ONE);break;default:w0("WebGLState: Invalid blending: ",v);break}else switch(v){case M1:N.blendFuncSeparate(N.SRC_ALPHA,N.ONE_MINUS_SRC_ALPHA,N.ONE,N.ONE_MINUS_SRC_ALPHA);break;case _H:N.blendFuncSeparate(N.SRC_ALPHA,N.ONE,N.ONE,N.ONE);break;case AH:w0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kH:w0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:w0("WebGLState: Invalid blending: ",v);break}B=null,K=null,F=null,_=null,X.set(0,0,0),S=0,Q=v,p=O0}return}if(D0=D0||N0,L0=L0||o,v0=v0||a,N0!==w||D0!==q)N.blendEquationSeparate(m0[N0],m0[D0]),w=N0,q=D0;if(o!==B||a!==K||L0!==F||v0!==_)N.blendFuncSeparate(X3[o],X3[a],X3[L0],X3[v0]),B=o,K=a,F=L0,_=v0;if(K0.equals(X)===!1||s0!==S)N.blendColor(K0.r,K0.g,K0.b,s0),X.copy(K0),S=s0;Q=v,p=!1}function LN(v,N0){v.side===UN?N3(N.CULL_FACE):F0(N.CULL_FACE);let o=v.side===J3;if(N0)o=!o;MN(o),v.blending===M1&&v.transparent===!1?S3(pN):S3(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),I.setFunc(v.depthFunc),I.setTest(v.depthTest),I.setMask(v.depthWrite),L.setMask(v.colorWrite);let a=v.stencilWrite;if(D.setTest(a),a)D.setMask(v.stencilWriteMask),D.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),D.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);IN(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?F0(N.SAMPLE_ALPHA_TO_COVERAGE):N3(N.SAMPLE_ALPHA_TO_COVERAGE)}function MN(v){if(T!==v){if(v)N.frontFace(N.CW);else N.frontFace(N.CCW);T=v}}function V3(v){if(v!==Z8){if(F0(N.CULL_FACE),v!==b)if(v===BH)N.cullFace(N.BACK);else if(v===$8)N.cullFace(N.FRONT);else N.cullFace(N.FRONT_AND_BACK)}else N3(N.CULL_FACE);b=v}function n3(v){if(v!==t){if(d)N.lineWidth(v);t=v}}function IN(v,N0,o){if(v){if(F0(N.POLYGON_OFFSET_FILL),A!==N0||l!==o){if(A=N0,l=o,I.getReversed())N0=-N0,o=-o;N.polygonOffset(N0,o)}}else N3(N.POLYGON_OFFSET_FILL)}function DN(v){if(v)F0(N.SCISSOR_TEST);else N3(N.SCISSOR_TEST)}function AN(v){if(v===void 0)v=N.TEXTURE0+r-1;if(m!==v)N.activeTexture(v),m=v}function h(v,N0,o){if(o===void 0)if(m===null)o=N.TEXTURE0+r-1;else o=m;let a=E0[o];if(a===void 0)a={type:void 0,texture:void 0},E0[o]=a;if(a.type!==v||a.texture!==N0){if(m!==o)N.activeTexture(o),m=o;N.bindTexture(v,N0||A0[v]),a.type=v,a.texture=N0}}function kN(){let v=E0[m];if(v!==void 0&&v.type!==void 0)N.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function U3(){try{N.compressedTexImage2D(...arguments)}catch(v){w0("WebGLState:",v)}}function q3(){try{N.compressedTexImage3D(...arguments)}catch(v){w0("WebGLState:",v)}}function R0(){try{N.texSubImage2D(...arguments)}catch(v){w0("WebGLState:",v)}}function f3(){try{N.texSubImage3D(...arguments)}catch(v){w0("WebGLState:",v)}}function B0(){try{N.compressedTexSubImage2D(...arguments)}catch(v){w0("WebGLState:",v)}}function d0(){try{N.compressedTexSubImage3D(...arguments)}catch(v){w0("WebGLState:",v)}}function fN(){try{N.texStorage2D(...arguments)}catch(v){w0("WebGLState:",v)}}function m3(){try{N.texStorage3D(...arguments)}catch(v){w0("WebGLState:",v)}}function V(){try{N.texImage2D(...arguments)}catch(v){w0("WebGLState:",v)}}function P(){try{N.texImage3D(...arguments)}catch(v){w0("WebGLState:",v)}}function j(v){if(J[v]!==void 0)return J[v];else return N.getParameter(v)}function U0(v,N0){if(J[v]!==N0)N.pixelStorei(v,N0),J[v]=N0}function e(v){if(f0.equals(v)===!1)N.scissor(v.x,v.y,v.z,v.w),f0.copy(v)}function I0(v){if(G0.equals(v)===!1)N.viewport(v.x,v.y,v.z,v.w),G0.copy(v)}function H0(v,N0){let o=W.get(N0);if(o===void 0)o=new WeakMap,W.set(N0,o);let a=o.get(v);if(a===void 0)a=N.getUniformBlockIndex(N0,v.name),o.set(v,a)}function i(v,N0){let a=W.get(N0).get(v);if(f.get(N0)!==a)N.uniformBlockBinding(N0,a,v.__bindingPointIndex),f.set(N0,a)}function s(){N.disable(N.BLEND),N.disable(N.CULL_FACE),N.disable(N.DEPTH_TEST),N.disable(N.POLYGON_OFFSET_FILL),N.disable(N.SCISSOR_TEST),N.disable(N.STENCIL_TEST),N.disable(N.SAMPLE_ALPHA_TO_COVERAGE),N.blendEquation(N.FUNC_ADD),N.blendFunc(N.ONE,N.ZERO),N.blendFuncSeparate(N.ONE,N.ZERO,N.ONE,N.ZERO),N.blendColor(0,0,0,0),N.colorMask(!0,!0,!0,!0),N.clearColor(0,0,0,0),N.depthMask(!0),N.depthFunc(N.LESS),I.setReversed(!1),N.clearDepth(1),N.stencilMask(4294967295),N.stencilFunc(N.ALWAYS,0,4294967295),N.stencilOp(N.KEEP,N.KEEP,N.KEEP),N.clearStencil(0),N.cullFace(N.BACK),N.frontFace(N.CCW),N.polygonOffset(0,0),N.activeTexture(N.TEXTURE0),N.bindFramebuffer(N.FRAMEBUFFER,null),N.bindFramebuffer(N.DRAW_FRAMEBUFFER,null),N.bindFramebuffer(N.READ_FRAMEBUFFER,null),N.useProgram(null),N.lineWidth(1),N.scissor(0,0,N.canvas.width,N.canvas.height),N.viewport(0,0,N.canvas.width,N.canvas.height),N.pixelStorei(N.PACK_ALIGNMENT,4),N.pixelStorei(N.UNPACK_ALIGNMENT,4),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,!1),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),N.pixelStorei(N.UNPACK_COLORSPACE_CONVERSION_WEBGL,N.BROWSER_DEFAULT_WEBGL),N.pixelStorei(N.PACK_ROW_LENGTH,0),N.pixelStorei(N.PACK_SKIP_PIXELS,0),N.pixelStorei(N.PACK_SKIP_ROWS,0),N.pixelStorei(N.UNPACK_ROW_LENGTH,0),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,0),N.pixelStorei(N.UNPACK_SKIP_PIXELS,0),N.pixelStorei(N.UNPACK_SKIP_ROWS,0),N.pixelStorei(N.UNPACK_SKIP_IMAGES,0),Z={},J={},m=null,E0={},$={},R=new WeakMap,M=[],C=null,Y=!1,Q=null,w=null,B=null,K=null,q=null,F=null,_=null,X=new M0(0,0,0),S=0,p=!1,T=null,b=null,t=null,A=null,l=null,f0.set(0,0,N.canvas.width,N.canvas.height),G0.set(0,0,N.canvas.width,N.canvas.height),L.reset(),I.reset(),D.reset()}return{buffers:{color:L,depth:I,stencil:D},enable:F0,disable:N3,bindFramebuffer:u0,drawBuffers:y0,useProgram:D3,setBlending:S3,setMaterial:LN,setFlipSided:MN,setCullFace:V3,setLineWidth:n3,setPolygonOffset:IN,setScissorTest:DN,activeTexture:AN,bindTexture:h,unbindTexture:kN,compressedTexImage2D:U3,compressedTexImage3D:q3,texImage2D:V,texImage3D:P,pixelStorei:U0,getParameter:j,updateUBOMapping:H0,uniformBlockBinding:i,texStorage2D:fN,texStorage3D:m3,texSubImage2D:R0,texSubImage3D:f3,compressedTexSubImage2D:B0,compressedTexSubImage3D:d0,scissor:e,viewport:I0,reset:s}}function zD(N,E,U,H,O,L,I){let D=E.has("WEBGL_multisampled_render_to_texture")?E.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),W=new Q0,Z=new WeakMap,J=new Set,$,R=new WeakMap,M=new Set,C=new FinalizationRegistry((V)=>M.delete(V)),Y=!1;try{Y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(V){}function Q(V,P){return Y?new OffscreenCanvas(V,P):K1("canvas")}function w(V,P,j){let U0=1,e=m3(V);if(e.width>j||e.height>j)U0=j/Math.max(e.width,e.height);if(U0<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let I0=Math.floor(U0*e.width),H0=Math.floor(U0*e.height);if($===void 0)$=Q(I0,H0);let i=P?Q(I0,H0):$;return i.width=I0,i.height=H0,i.getContext("2d").drawImage(V,0,0,I0,H0),W0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+I0+"x"+H0+")."),i}else{if("data"in V)W0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return V}return V}function B(V){return V.generateMipmaps}function K(V){N.generateMipmap(V)}function q(V){if(V.isWebGLCubeRenderTarget)return N.TEXTURE_CUBE_MAP;if(V.isWebGL3DRenderTarget)return N.TEXTURE_3D;if(V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture)return N.TEXTURE_2D_ARRAY;return N.TEXTURE_2D}function F(V,P,j,U0,e,I0=!1){if(V!==null){if(N[V]!==void 0)return N[V];W0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let H0;if(U0){if(H0=E.get("EXT_texture_norm16"),!H0)W0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=P;if(P===N.RED){if(j===N.FLOAT)i=N.R32F;if(j===N.HALF_FLOAT)i=N.R16F;if(j===N.UNSIGNED_BYTE)i=N.R8;if(j===N.UNSIGNED_SHORT&&H0)i=H0.R16_EXT;if(j===N.SHORT&&H0)i=H0.R16_SNORM_EXT}if(P===N.RED_INTEGER){if(j===N.UNSIGNED_BYTE)i=N.R8UI;if(j===N.UNSIGNED_SHORT)i=N.R16UI;if(j===N.UNSIGNED_INT)i=N.R32UI;if(j===N.BYTE)i=N.R8I;if(j===N.SHORT)i=N.R16I;if(j===N.INT)i=N.R32I}if(P===N.RG){if(j===N.FLOAT)i=N.RG32F;if(j===N.HALF_FLOAT)i=N.RG16F;if(j===N.UNSIGNED_BYTE)i=N.RG8;if(j===N.UNSIGNED_SHORT&&H0)i=H0.RG16_EXT;if(j===N.SHORT&&H0)i=H0.RG16_SNORM_EXT}if(P===N.RG_INTEGER){if(j===N.UNSIGNED_BYTE)i=N.RG8UI;if(j===N.UNSIGNED_SHORT)i=N.RG16UI;if(j===N.UNSIGNED_INT)i=N.RG32UI;if(j===N.BYTE)i=N.RG8I;if(j===N.SHORT)i=N.RG16I;if(j===N.INT)i=N.RG32I}if(P===N.RGB_INTEGER){if(j===N.UNSIGNED_BYTE)i=N.RGB8UI;if(j===N.UNSIGNED_SHORT)i=N.RGB16UI;if(j===N.UNSIGNED_INT)i=N.RGB32UI;if(j===N.BYTE)i=N.RGB8I;if(j===N.SHORT)i=N.RGB16I;if(j===N.INT)i=N.RGB32I}if(P===N.RGBA_INTEGER){if(j===N.UNSIGNED_BYTE)i=N.RGBA8UI;if(j===N.UNSIGNED_SHORT)i=N.RGBA16UI;if(j===N.UNSIGNED_INT)i=N.RGBA32UI;if(j===N.BYTE)i=N.RGBA8I;if(j===N.SHORT)i=N.RGBA16I;if(j===N.INT)i=N.RGBA32I}if(P===N.RGB){if(j===N.UNSIGNED_SHORT&&H0)i=H0.RGB16_EXT;if(j===N.SHORT&&H0)i=H0.RGB16_SNORM_EXT;if(j===N.UNSIGNED_INT_5_9_9_9_REV)i=N.RGB9_E5;if(j===N.UNSIGNED_INT_10F_11F_11F_REV)i=N.R11F_G11F_B10F}if(P===N.RGBA){let s=I0?u1:T0.getTransfer(e);if(j===N.FLOAT)i=N.RGBA32F;if(j===N.HALF_FLOAT)i=N.RGBA16F;if(j===N.UNSIGNED_BYTE)i=s===n0?N.SRGB8_ALPHA8:N.RGBA8;if(j===N.UNSIGNED_SHORT&&H0)i=H0.RGBA16_EXT;if(j===N.SHORT&&H0)i=H0.RGBA16_SNORM_EXT;if(j===N.UNSIGNED_SHORT_4_4_4_4)i=N.RGBA4;if(j===N.UNSIGNED_SHORT_5_5_5_1)i=N.RGB5_A1}if(i===N.R16F||i===N.R32F||i===N.RG16F||i===N.RG32F||i===N.RGBA16F||i===N.RGBA32F)E.get("EXT_color_buffer_float");return i}function _(V,P){let j;if(V){if(P===null||P===y3||P===rN)j=N.DEPTH24_STENCIL8;else if(P===K3)j=N.DEPTH32F_STENCIL8;else if(P===tN)j=N.DEPTH24_STENCIL8,W0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(P===null||P===y3||P===rN)j=N.DEPTH_COMPONENT24;else if(P===K3)j=N.DEPTH_COMPONENT32F;else if(P===tN)j=N.DEPTH_COMPONENT16;return j}function X(V,P){if(B(V)===!0||V.isFramebufferTexture&&V.minFilter!==L3&&V.minFilter!==$3)return Math.log2(Math.max(P.width,P.height))+1;else if(V.mipmaps!==void 0&&V.mipmaps.length>0)return V.mipmaps.length;else if(V.isCompressedTexture&&Array.isArray(V.image))return P.mipmaps.length;else return 1}function S(V){let P=new WeakRef(V);H.get(V).__ref=P,M.add(P),C.register(V,P,P)}function p(V){let P=H.get(V).__ref;if(P===void 0)return;M.delete(P),C.unregister(P)}function T(V){t(V.target)}function b(V){A(V.target)}function t(V){if(V.removeEventListener("dispose",T),p(V),r(V),V.isVideoTexture)Z.delete(V);if(V.isHTMLTexture)J.delete(V)}function A(V){V.removeEventListener("dispose",b),p(V),n(V)}function l(){for(let V of M){let P=V.deref();if(P===void 0)continue;if(P.isRenderTarget===!0)A(P);else t(P)}M.clear(),J.clear()}function r(V){let P=H.get(V);if(P.__webglInit===void 0)return;let j=V.source,U0=R.get(j);if(U0){let e=U0[P.__cacheKey];if(e.usedTimes--,e.usedTimes===0)d(V);if(Object.keys(U0).length===0)R.delete(j)}H.remove(V)}function d(V){let P=H.get(V);N.deleteTexture(P.__webglTexture);let j=V.source,U0=R.get(j);delete U0[P.__cacheKey],I.memory.textures--}function n(V){let P=H.get(V);if(P.__depthDisposeCallback)P.__depthDisposeCallback();let j=V.depthTexture;if(j&&j.renderTarget===V)t(j);if(V.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(P.__webglFramebuffer[e]))for(let I0=0;I0<P.__webglFramebuffer[e].length;I0++)N.deleteFramebuffer(P.__webglFramebuffer[e][I0]);else N.deleteFramebuffer(P.__webglFramebuffer[e]);if(P.__webglDepthbuffer)N.deleteRenderbuffer(P.__webglDepthbuffer[e])}else{if(Array.isArray(P.__webglFramebuffer))for(let e=0;e<P.__webglFramebuffer.length;e++)N.deleteFramebuffer(P.__webglFramebuffer[e]);else N.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer)N.deleteRenderbuffer(P.__webglDepthbuffer);if(P.__webglMultisampledFramebuffer)N.deleteFramebuffer(P.__webglMultisampledFramebuffer);if(P.__webglColorRenderbuffer){for(let e=0;e<P.__webglColorRenderbuffer.length;e++)if(P.__webglColorRenderbuffer[e])N.deleteRenderbuffer(P.__webglColorRenderbuffer[e])}if(P.__webglDepthRenderbuffer)N.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let U0=V.textures;for(let e=0,I0=U0.length;e<I0;e++){let H0=H.get(U0[e]);if(H0.__webglTexture)N.deleteTexture(H0.__webglTexture),I.memory.textures--;H.remove(U0[e])}H.remove(V)}let c=0;function m(){c=0}function E0(){return c}function P0(V){c=V}function g(){let V=c;if(V>=O.maxTextures)W0("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+O.maxTextures);return c+=1,V}function f0(V){let P=[];return P.push(V.wrapS),P.push(V.wrapT),P.push(V.wrapR||0),P.push(V.magFilter),P.push(V.minFilter),P.push(V.anisotropy),P.push(V.internalFormat),P.push(V.format),P.push(V.type),P.push(V.generateMipmaps),P.push(V.mipmapsAutoUpdate),P.push(V.premultiplyAlpha),P.push(V.flipY),P.push(V.unpackAlignment),P.push(V.colorSpace),P.join()}function G0(V,P){let j=H.get(V);if(V.isVideoTexture)d0(V);if(V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&j.__version!==V.version){let U0=V.image;if(U0===null)W0("WebGLRenderer: Texture marked for update but no image data found.");else if(U0.complete===!1)W0("WebGLRenderer: Texture marked for update but image is incomplete");else{LN(j,V,P);return}}else if(V.isExternalTexture)j.__webglTexture=V.sourceTexture?V.sourceTexture:null;U.bindTexture(N.TEXTURE_2D,j.__webglTexture,N.TEXTURE0+P)}function k0(V,P){let j=H.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){LN(j,V,P);return}else if(V.isExternalTexture)j.__webglTexture=V.sourceTexture?V.sourceTexture:null;U.bindTexture(N.TEXTURE_2D_ARRAY,j.__webglTexture,N.TEXTURE0+P)}function A0(V,P){let j=H.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){LN(j,V,P);return}U.bindTexture(N.TEXTURE_3D,j.__webglTexture,N.TEXTURE0+P)}function F0(V,P){let j=H.get(V);if(V.version>0&&j.__version!==V.version){MN(j,V,P);return}U.bindTexture(N.TEXTURE_CUBE_MAP,j.__webglTexture,N.TEXTURE0+P)}let N3={[aN]:N.REPEAT,[s3]:N.CLAMP_TO_EDGE,[y1]:N.MIRRORED_REPEAT},u0={[L3]:N.NEAREST,[K9]:N.NEAREST_MIPMAP_NEAREST,[b1]:N.NEAREST_MIPMAP_LINEAR,[$3]:N.LINEAR,[WE]:N.LINEAR_MIPMAP_NEAREST,[a3]:N.LINEAR_MIPMAP_LINEAR},y0={[b8]:N.NEVER,[l8]:N.ALWAYS,[c8]:N.LESS,[CE]:N.LEQUAL,[p8]:N.EQUAL,[SE]:N.GEQUAL,[g8]:N.GREATER,[u8]:N.NOTEQUAL};function D3(V,P){if(P.type===K3&&E.has("OES_texture_float_linear")===!1&&(P.magFilter===$3||P.magFilter===WE||P.magFilter===b1||P.magFilter===a3||P.minFilter===$3||P.minFilter===WE||P.minFilter===b1||P.minFilter===a3))W0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(N.texParameteri(V,N.TEXTURE_WRAP_S,N3[P.wrapS]),N.texParameteri(V,N.TEXTURE_WRAP_T,N3[P.wrapT]),V===N.TEXTURE_3D||V===N.TEXTURE_2D_ARRAY)N.texParameteri(V,N.TEXTURE_WRAP_R,N3[P.wrapR]);if(N.texParameteri(V,N.TEXTURE_MAG_FILTER,u0[P.magFilter]),N.texParameteri(V,N.TEXTURE_MIN_FILTER,u0[P.minFilter]),P.compareFunction)N.texParameteri(V,N.TEXTURE_COMPARE_MODE,N.COMPARE_REF_TO_TEXTURE),N.texParameteri(V,N.TEXTURE_COMPARE_FUNC,y0[P.compareFunction]);if(E.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===L3)return;if(P.minFilter!==b1&&P.minFilter!==a3)return;if(P.type===K3&&E.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||H.get(P).__currentAnisotropy){let j=E.get("EXT_texture_filter_anisotropic");N.texParameterf(V,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,O.getMaxAnisotropy())),H.get(P).__currentAnisotropy=P.anisotropy}}}function m0(V,P){let j=!1;if(V.__webglInit===void 0)V.__webglInit=!0,P.addEventListener("dispose",T),S(P);let U0=P.source,e=R.get(U0);if(e===void 0)e={},R.set(U0,e);let I0=f0(P);if(I0!==V.__cacheKey){if(e[I0]===void 0)e[I0]={texture:N.createTexture(),usedTimes:0},I.memory.textures++,j=!0;e[I0].usedTimes++;let H0=e[V.__cacheKey];if(H0!==void 0){if(e[V.__cacheKey].usedTimes--,H0.usedTimes===0)d(P)}V.__cacheKey=I0,V.__webglTexture=e[I0].texture}return j}function X3(V,P,j){return Math.floor(Math.floor(V/j)/P)}function S3(V,P,j,U0){let I0=V.updateRanges;if(I0.length===0)U.texSubImage2D(N.TEXTURE_2D,0,0,0,P.width,P.height,j,U0,P.data);else{I0.sort((N0,o)=>N0.start-o.start);let H0=0;for(let N0=1;N0<I0.length;N0++){let o=I0[H0],a=I0[N0],D0=o.start+o.count,L0=X3(a.start,P.width,4),v0=X3(o.start,P.width,4);if(a.start<=D0+1&&L0===v0&&X3(a.start+a.count-1,P.width,4)===L0)o.count=Math.max(o.count,a.start+a.count-o.start);else++H0,I0[H0]=a}I0.length=H0+1;let i=U.getParameter(N.UNPACK_ROW_LENGTH),s=U.getParameter(N.UNPACK_SKIP_PIXELS),v=U.getParameter(N.UNPACK_SKIP_ROWS);U.pixelStorei(N.UNPACK_ROW_LENGTH,P.width);for(let N0=0,o=I0.length;N0<o;N0++){let a=I0[N0],D0=Math.floor(a.start/4),L0=Math.ceil(a.count/4),v0=D0%P.width,K0=Math.floor(D0/P.width),s0=L0,O0=1;U.pixelStorei(N.UNPACK_SKIP_PIXELS,v0),U.pixelStorei(N.UNPACK_SKIP_ROWS,K0),U.texSubImage2D(N.TEXTURE_2D,0,v0,K0,s0,1,j,U0,P.data)}V.clearUpdateRanges(),U.pixelStorei(N.UNPACK_ROW_LENGTH,i),U.pixelStorei(N.UNPACK_SKIP_PIXELS,s),U.pixelStorei(N.UNPACK_SKIP_ROWS,v)}}function LN(V,P,j){let U0=N.TEXTURE_2D;if(P.isDataArrayTexture||P.isCompressedArrayTexture)U0=N.TEXTURE_2D_ARRAY;if(P.isData3DTexture)U0=N.TEXTURE_3D;let e=m0(V,P),I0=P.source;U.bindTexture(U0,V.__webglTexture,N.TEXTURE0+j);let H0=H.get(I0);if(I0.version!==H0.__version||e===!0){if(U.activeTexture(N.TEXTURE0+j),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let O0=T0.getPrimaries(T0.workingColorSpace),c0=P.colorSpace===qN?null:T0.getPrimaries(P.colorSpace),b0=P.colorSpace===qN||O0===c0?N.NONE:N.BROWSER_DEFAULT_WEBGL;U.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),U.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),U.pixelStorei(N.UNPACK_COLORSPACE_CONVERSION_WEBGL,b0)}U.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let s=w(P.image,!1,O.maxTextureSize);s=fN(P,s);let v=L.convert(P.format,P.colorSpace),N0=L.convert(P.type),o=F(P.internalFormat,v,N0,P.normalized,P.colorSpace,P.isVideoTexture);D3(U0,P);let a,D0=P.mipmaps,L0=P.isVideoTexture!==!0,v0=H0.__version===void 0||e===!0,K0=I0.dataReady,s0=X(P,s);if(P.isDepthTexture){if(o=_(P.format===TN,P.type),v0)if(L0)U.texStorage2D(N.TEXTURE_2D,1,o,s.width,s.height);else U.texImage2D(N.TEXTURE_2D,0,o,s.width,s.height,0,v,N0,null)}else if(P.isDataTexture)if(D0.length>0){if(L0&&v0)U.texStorage2D(N.TEXTURE_2D,s0,o,D0[0].width,D0[0].height);for(let O0=0,c0=D0.length;O0<c0;O0++)if(a=D0[O0],L0){if(K0)U.texSubImage2D(N.TEXTURE_2D,O0,0,0,a.width,a.height,v,N0,a.data)}else U.texImage2D(N.TEXTURE_2D,O0,o,a.width,a.height,0,v,N0,a.data);P.generateMipmaps=!1}else if(L0){if(v0)U.texStorage2D(N.TEXTURE_2D,s0,o,s.width,s.height);if(K0)S3(P,s,v,N0)}else U.texImage2D(N.TEXTURE_2D,0,o,s.width,s.height,0,v,N0,s.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){if(L0&&v0)U.texStorage3D(N.TEXTURE_2D_ARRAY,s0,o,D0[0].width,D0[0].height,s.depth);for(let O0=0,c0=D0.length;O0<c0;O0++)if(a=D0[O0],P.format!==c3)if(v!==null)if(L0){if(K0)if(P.layerUpdates.size>0){let b0=hO(a.width,a.height,P.format,P.type);for(let q0 of P.layerUpdates){let W3=a.data.subarray(q0*b0/a.data.BYTES_PER_ELEMENT,(q0+1)*b0/a.data.BYTES_PER_ELEMENT);U.compressedTexSubImage3D(N.TEXTURE_2D_ARRAY,O0,0,0,q0,a.width,a.height,1,v,W3)}}else U.compressedTexSubImage3D(N.TEXTURE_2D_ARRAY,O0,0,0,0,a.width,a.height,s.depth,v,a.data)}else U.compressedTexImage3D(N.TEXTURE_2D_ARRAY,O0,o,a.width,a.height,s.depth,0,a.data,0,0);else W0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(L0){if(K0)U.texSubImage3D(N.TEXTURE_2D_ARRAY,O0,0,0,0,a.width,a.height,s.depth,v,N0,a.data)}else U.texImage3D(N.TEXTURE_2D_ARRAY,O0,o,a.width,a.height,s.depth,0,v,N0,a.data);if(P.layerUpdates.size>0)P.clearLayerUpdates()}else{if(L0&&v0)U.texStorage2D(N.TEXTURE_2D,s0,o,D0[0].width,D0[0].height);for(let O0=0,c0=D0.length;O0<c0;O0++)if(a=D0[O0],P.format!==c3)if(v!==null)if(L0){if(K0)U.compressedTexSubImage2D(N.TEXTURE_2D,O0,0,0,a.width,a.height,v,a.data)}else U.compressedTexImage2D(N.TEXTURE_2D,O0,o,a.width,a.height,0,a.data);else W0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(L0){if(K0)U.texSubImage2D(N.TEXTURE_2D,O0,0,0,a.width,a.height,v,N0,a.data)}else U.texImage2D(N.TEXTURE_2D,O0,o,a.width,a.height,0,v,N0,a.data)}else if(P.isDataArrayTexture)if(L0){if(v0)U.texStorage3D(N.TEXTURE_2D_ARRAY,s0,o,s.width,s.height,s.depth);if(K0)if(P.layerUpdates.size>0){let O0=hO(s.width,s.height,P.format,P.type);for(let c0 of P.layerUpdates){let b0=s.data.subarray(c0*O0/s.data.BYTES_PER_ELEMENT,(c0+1)*O0/s.data.BYTES_PER_ELEMENT);U.texSubImage3D(N.TEXTURE_2D_ARRAY,0,0,0,c0,s.width,s.height,1,v,N0,b0)}P.clearLayerUpdates()}else U.texSubImage3D(N.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,v,N0,s.data)}else U.texImage3D(N.TEXTURE_2D_ARRAY,0,o,s.width,s.height,s.depth,0,v,N0,s.data);else if(P.isData3DTexture)if(L0){if(v0)U.texStorage3D(N.TEXTURE_3D,s0,o,s.width,s.height,s.depth);if(K0)U.texSubImage3D(N.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,v,N0,s.data)}else U.texImage3D(N.TEXTURE_3D,0,o,s.width,s.height,s.depth,0,v,N0,s.data);else if(P.isFramebufferTexture){if(v0)if(L0)U.texStorage2D(N.TEXTURE_2D,s0,o,s.width,s.height);else{let{width:O0,height:c0}=s;for(let b0=0;b0<s0;b0++)U.texImage2D(N.TEXTURE_2D,b0,o,O0,c0,0,v,N0,null),O0>>=1,c0>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in N){let O0=N.canvas;if(!O0.hasAttribute("layoutsubtree"))O0.setAttribute("layoutsubtree","true");if(s.parentNode!==O0){O0.appendChild(s),J.add(P),O0.onpaint=(c0)=>{let b0=c0.changedElements;for(let q0 of J)if(b0.includes(q0.image))q0.needsUpdate=!0},O0.requestPaint();return}if(N.texElementImage2D.length===3)N.texElementImage2D(N.TEXTURE_2D,N.RGBA8,s);else{let{RGBA:b0,RGBA:q0,UNSIGNED_BYTE:W3}=N;N.texElementImage2D(N.TEXTURE_2D,0,b0,q0,W3,s)}N.texParameteri(N.TEXTURE_2D,N.TEXTURE_MIN_FILTER,N.LINEAR),N.texParameteri(N.TEXTURE_2D,N.TEXTURE_WRAP_S,N.CLAMP_TO_EDGE),N.texParameteri(N.TEXTURE_2D,N.TEXTURE_WRAP_T,N.CLAMP_TO_EDGE)}}else if(D0.length>0){if(L0&&v0){let O0=m3(D0[0]);U.texStorage2D(N.TEXTURE_2D,s0,o,O0.width,O0.height)}for(let O0=0,c0=D0.length;O0<c0;O0++)if(a=D0[O0],L0){if(K0)U.texSubImage2D(N.TEXTURE_2D,O0,0,0,v,N0,a)}else U.texImage2D(N.TEXTURE_2D,O0,o,v,N0,a);P.generateMipmaps=!1}else if(L0){if(v0){let O0=m3(s);U.texStorage2D(N.TEXTURE_2D,s0,o,O0.width,O0.height)}if(K0)U.texSubImage2D(N.TEXTURE_2D,0,0,0,v,N0,s)}else U.texImage2D(N.TEXTURE_2D,0,o,v,N0,s);if(B(P)&&P.mipmapsAutoUpdate===!0)K(U0);if(H0.__version=I0.version,P.onUpdate)P.onUpdate(P)}V.__version=P.version}function MN(V,P,j){if(P.image.length!==6)return;let U0=m0(V,P),e=P.source;U.bindTexture(N.TEXTURE_CUBE_MAP,V.__webglTexture,N.TEXTURE0+j);let I0=H.get(e);if(e.version!==I0.__version||U0===!0){U.activeTexture(N.TEXTURE0+j);let H0=T0.getPrimaries(T0.workingColorSpace),i=P.colorSpace===qN?null:T0.getPrimaries(P.colorSpace),s=P.colorSpace===qN||H0===i?N.NONE:N.BROWSER_DEFAULT_WEBGL;U.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),U.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),U.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment),U.pixelStorei(N.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let v=P.isCompressedTexture||P.image[0].isCompressedTexture,N0=P.image[0]&&P.image[0].isDataTexture,o=[];for(let q0=0;q0<6;q0++){if(!v&&!N0)o[q0]=w(P.image[q0],!0,O.maxCubemapSize);else o[q0]=N0?P.image[q0].image:P.image[q0];o[q0]=fN(P,o[q0])}let a=o[0],D0=L.convert(P.format,P.colorSpace),L0=L.convert(P.type),v0=F(P.internalFormat,D0,L0,P.normalized,P.colorSpace),K0=P.isVideoTexture!==!0,s0=I0.__version===void 0||U0===!0,O0=e.dataReady,c0=X(P,a);D3(N.TEXTURE_CUBE_MAP,P);let b0;if(P.isDepthTexture){if(v0=_(P.format===TN,P.type),s0)if(K0)U.texStorage2D(N.TEXTURE_CUBE_MAP,1,v0,a.width,a.height);else for(let q0=0;q0<6;q0++)U.texImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,v0,a.width,a.height,0,D0,L0,null)}else if(v){if(K0&&s0)U.texStorage2D(N.TEXTURE_CUBE_MAP,c0,v0,a.width,a.height);for(let q0=0;q0<6;q0++){b0=o[q0].mipmaps;for(let W3=0;W3<b0.length;W3++){let _3=b0[W3];if(P.format!==c3)if(D0!==null)if(K0){if(O0)U.compressedTexSubImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3,0,0,_3.width,_3.height,D0,_3.data)}else U.compressedTexImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3,v0,_3.width,_3.height,0,_3.data);else W0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(K0){if(O0)U.texSubImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3,0,0,_3.width,_3.height,D0,L0,_3.data)}else U.texImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3,v0,_3.width,_3.height,0,D0,L0,_3.data)}}}else{if(b0=P.mipmaps,K0&&s0){if(b0.length>0)c0++;let q0=m3(o[0]);U.texStorage2D(N.TEXTURE_CUBE_MAP,c0,v0,q0.width,q0.height)}for(let q0=0;q0<6;q0++)if(N0){if(K0){if(O0)U.texSubImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,o[q0].width,o[q0].height,D0,L0,o[q0].data)}else U.texImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,v0,o[q0].width,o[q0].height,0,D0,L0,o[q0].data);for(let W3=0;W3<b0.length;W3++){let bN=b0[W3].image[q0].image;if(K0){if(O0)U.texSubImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3+1,0,0,bN.width,bN.height,D0,L0,bN.data)}else U.texImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3+1,v0,bN.width,bN.height,0,D0,L0,bN.data)}}else{if(K0){if(O0)U.texSubImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,D0,L0,o[q0])}else U.texImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,v0,D0,L0,o[q0]);for(let W3=0;W3<b0.length;W3++){let _3=b0[W3];if(K0){if(O0)U.texSubImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3+1,0,0,D0,L0,_3.image[q0])}else U.texImage2D(N.TEXTURE_CUBE_MAP_POSITIVE_X+q0,W3+1,v0,D0,L0,_3.image[q0])}}}if(B(P)&&P.mipmapsAutoUpdate===!0)K(N.TEXTURE_CUBE_MAP);if(I0.__version=e.version,P.onUpdate)P.onUpdate(P)}V.__version=P.version}function V3(V,P,j,U0,e,I0){let H0=L.convert(j.format,j.colorSpace),i=L.convert(j.type),s=F(j.internalFormat,H0,i,j.normalized,j.colorSpace),v=H.get(P),N0=H.get(j);if(N0.__renderTarget=P,!v.__hasExternalTextures){let o=Math.max(1,P.width>>I0),a=Math.max(1,P.height>>I0);if(e===N.TEXTURE_3D||e===N.TEXTURE_2D_ARRAY)U.texImage3D(e,I0,s,o,a,P.depth,0,H0,i,null);else U.texImage2D(e,I0,s,o,a,0,H0,i,null)}if(U.bindFramebuffer(N.FRAMEBUFFER,V),B0(P))D.framebufferTexture2DMultisampleEXT(N.FRAMEBUFFER,U0,e,N0.__webglTexture,0,f3(P));else if(e===N.TEXTURE_2D||e>=N.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=N.TEXTURE_CUBE_MAP_NEGATIVE_Z)N.framebufferTexture2D(N.FRAMEBUFFER,U0,e,N0.__webglTexture,I0);U.bindFramebuffer(N.FRAMEBUFFER,null)}function n3(V,P,j){if(N.bindRenderbuffer(N.RENDERBUFFER,V),P.depthBuffer){let U0=P.depthTexture,e=U0&&U0.isDepthTexture?U0.type:null,I0=_(P.stencilBuffer,e),H0=P.stencilBuffer?N.DEPTH_STENCIL_ATTACHMENT:N.DEPTH_ATTACHMENT;if(B0(P))D.renderbufferStorageMultisampleEXT(N.RENDERBUFFER,f3(P),I0,P.width,P.height);else if(j)N.renderbufferStorageMultisample(N.RENDERBUFFER,f3(P),I0,P.width,P.height);else N.renderbufferStorage(N.RENDERBUFFER,I0,P.width,P.height);N.framebufferRenderbuffer(N.FRAMEBUFFER,H0,N.RENDERBUFFER,V)}else{let U0=P.textures;for(let e=0;e<U0.length;e++){let I0=U0[e],H0=L.convert(I0.format,I0.colorSpace),i=L.convert(I0.type),s=F(I0.internalFormat,H0,i,I0.normalized,I0.colorSpace);if(B0(P))D.renderbufferStorageMultisampleEXT(N.RENDERBUFFER,f3(P),s,P.width,P.height);else if(j)N.renderbufferStorageMultisample(N.RENDERBUFFER,f3(P),s,P.width,P.height);else N.renderbufferStorage(N.RENDERBUFFER,s,P.width,P.height)}}N.bindRenderbuffer(N.RENDERBUFFER,null)}function IN(V,P,j){let U0=P.isWebGLCubeRenderTarget===!0;if(U.bindFramebuffer(N.FRAMEBUFFER,V),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=H.get(P.depthTexture);e.__renderTarget=P;let I0=U0?P.depthTexture.image[0]:P.depthTexture.image;if(!e.__webglTexture||I0.width!==P.width||I0.height!==P.height)I0.width=P.width,I0.height=P.height,P.depthTexture.needsUpdate=!0;if(U0)F0(P.depthTexture,0);else G0(P.depthTexture,0);let H0=e.__webglTexture,i=f3(P),s=U0?N.TEXTURE_CUBE_MAP_POSITIVE_X+j:N.TEXTURE_2D,v=P.depthTexture.format===TN?N.DEPTH_STENCIL_ATTACHMENT:N.DEPTH_ATTACHMENT;if(P.depthTexture.format===ZN)if(B0(P))D.framebufferTexture2DMultisampleEXT(N.FRAMEBUFFER,v,s,H0,0,i);else N.framebufferTexture2D(N.FRAMEBUFFER,v,s,H0,0);else if(P.depthTexture.format===TN)if(B0(P))D.framebufferTexture2DMultisampleEXT(N.FRAMEBUFFER,v,s,H0,0,i);else N.framebufferTexture2D(N.FRAMEBUFFER,v,s,H0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function DN(V){let P=H.get(V),j=V.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==V.depthTexture){let U0=V.depthTexture;if(P.__depthDisposeCallback)P.__depthDisposeCallback();if(U0){let e=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,U0.removeEventListener("dispose",e)};U0.addEventListener("dispose",e),P.__depthDisposeCallback=e}P.__boundDepthTexture=U0}if(V.depthTexture&&!P.__autoAllocateDepthBuffer)if(j)for(let U0=0;U0<6;U0++)IN(P.__webglFramebuffer[U0],V,U0);else{let U0=V.texture.mipmaps;if(U0&&U0.length>0)IN(P.__webglFramebuffer[0],V,0);else IN(P.__webglFramebuffer,V,0)}else if(j){P.__webglDepthbuffer=[];for(let U0=0;U0<6;U0++)if(U.bindFramebuffer(N.FRAMEBUFFER,P.__webglFramebuffer[U0]),P.__webglDepthbuffer[U0]===void 0)P.__webglDepthbuffer[U0]=N.createRenderbuffer(),n3(P.__webglDepthbuffer[U0],V,!1);else{let e=V.stencilBuffer?N.DEPTH_STENCIL_ATTACHMENT:N.DEPTH_ATTACHMENT,I0=P.__webglDepthbuffer[U0];N.bindRenderbuffer(N.RENDERBUFFER,I0),N.framebufferRenderbuffer(N.FRAMEBUFFER,e,N.RENDERBUFFER,I0)}}else{let U0=V.texture.mipmaps;if(U0&&U0.length>0)U.bindFramebuffer(N.FRAMEBUFFER,P.__webglFramebuffer[0]);else U.bindFramebuffer(N.FRAMEBUFFER,P.__webglFramebuffer);if(P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=N.createRenderbuffer(),n3(P.__webglDepthbuffer,V,!1);else{let e=V.stencilBuffer?N.DEPTH_STENCIL_ATTACHMENT:N.DEPTH_ATTACHMENT,I0=P.__webglDepthbuffer;N.bindRenderbuffer(N.RENDERBUFFER,I0),N.framebufferRenderbuffer(N.FRAMEBUFFER,e,N.RENDERBUFFER,I0)}}U.bindFramebuffer(N.FRAMEBUFFER,null)}function AN(V,P,j){let U0=H.get(V);if(P!==void 0)V3(U0.__webglFramebuffer,V,V.texture,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,0);if(j!==void 0)DN(V)}function h(V){let P=V.texture,j=H.get(V),U0=H.get(P);V.addEventListener("dispose",b),S(V);let e=V.textures,I0=V.isWebGLCubeRenderTarget===!0,H0=e.length>1;if(!H0){if(U0.__webglTexture===void 0)U0.__webglTexture=N.createTexture();U0.__version=P.version,I.memory.textures++}if(I0){j.__webglFramebuffer=[];for(let i=0;i<6;i++)if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[i]=[];for(let s=0;s<P.mipmaps.length;s++)j.__webglFramebuffer[i][s]=N.createFramebuffer()}else j.__webglFramebuffer[i]=N.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let i=0;i<P.mipmaps.length;i++)j.__webglFramebuffer[i]=N.createFramebuffer()}else j.__webglFramebuffer=N.createFramebuffer();if(H0)for(let i=0,s=e.length;i<s;i++){let v=H.get(e[i]);if(v.__webglTexture===void 0)v.__webglTexture=N.createTexture(),I.memory.textures++}if(V.samples>0&&B0(V)===!1){j.__webglMultisampledFramebuffer=N.createFramebuffer(),j.__webglColorRenderbuffer=[],U.bindFramebuffer(N.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let i=0;i<e.length;i++){let s=e[i];j.__webglColorRenderbuffer[i]=N.createRenderbuffer(),N.bindRenderbuffer(N.RENDERBUFFER,j.__webglColorRenderbuffer[i]);let v=L.convert(s.format,s.colorSpace),N0=L.convert(s.type),o=F(s.internalFormat,v,N0,s.normalized,s.colorSpace,V.isXRRenderTarget===!0),a=f3(V);N.renderbufferStorageMultisample(N.RENDERBUFFER,a,o,V.width,V.height),N.framebufferRenderbuffer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+i,N.RENDERBUFFER,j.__webglColorRenderbuffer[i])}if(N.bindRenderbuffer(N.RENDERBUFFER,null),V.depthBuffer)j.__webglDepthRenderbuffer=N.createRenderbuffer(),n3(j.__webglDepthRenderbuffer,V,!0);U.bindFramebuffer(N.FRAMEBUFFER,null)}}if(I0){U.bindTexture(N.TEXTURE_CUBE_MAP,U0.__webglTexture),D3(N.TEXTURE_CUBE_MAP,P);for(let i=0;i<6;i++)if(P.mipmaps&&P.mipmaps.length>0)for(let s=0;s<P.mipmaps.length;s++)V3(j.__webglFramebuffer[i][s],V,P,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+i,s);else V3(j.__webglFramebuffer[i],V,P,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(B(P))K(N.TEXTURE_CUBE_MAP);else if(P.mipmaps.length>0)N.texParameteri(N.TEXTURE_CUBE_MAP,N.TEXTURE_MAX_LEVEL,P.mipmaps.length-1);U.unbindTexture()}else if(H0){for(let i=0,s=e.length;i<s;i++){let v=e[i],N0=H.get(v),o=N.TEXTURE_2D;if(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)o=V.isWebGL3DRenderTarget?N.TEXTURE_3D:N.TEXTURE_2D_ARRAY;if(U.bindTexture(o,N0.__webglTexture),D3(o,v),V3(j.__webglFramebuffer,V,v,N.COLOR_ATTACHMENT0+i,o,0),B(v))K(o)}U.unbindTexture()}else{let i=N.TEXTURE_2D;if(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)i=V.isWebGL3DRenderTarget?N.TEXTURE_3D:N.TEXTURE_2D_ARRAY;if(U.bindTexture(i,U0.__webglTexture),D3(i,P),P.mipmaps&&P.mipmaps.length>0)for(let s=0;s<P.mipmaps.length;s++)V3(j.__webglFramebuffer[s],V,P,N.COLOR_ATTACHMENT0,i,s);else V3(j.__webglFramebuffer,V,P,N.COLOR_ATTACHMENT0,i,0);if(B(P))K(i);else if(P.mipmaps.length>0)N.texParameteri(i,N.TEXTURE_MAX_LEVEL,P.mipmaps.length-1);U.unbindTexture()}if(V.depthBuffer)DN(V)}function kN(V){let P=V.textures;for(let j=0,U0=P.length;j<U0;j++){let e=P[j];if(B(e)&&e.mipmapsAutoUpdate===!0){let I0=q(V),H0=H.get(e).__webglTexture;U.bindTexture(I0,H0),K(I0),U.unbindTexture()}}}let U3=[],q3=[];function R0(V){if(V.samples>0){if(B0(V)===!1){let{textures:P,width:j,height:U0}=V,e=N.COLOR_BUFFER_BIT,I0=V.stencilBuffer?N.DEPTH_STENCIL_ATTACHMENT:N.DEPTH_ATTACHMENT,H0=H.get(V),i=P.length>1;if(i)for(let v=0;v<P.length;v++)U.bindFramebuffer(N.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),N.framebufferRenderbuffer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+v,N.RENDERBUFFER,null),U.bindFramebuffer(N.FRAMEBUFFER,H0.__webglFramebuffer),N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0+v,N.TEXTURE_2D,null,0);U.bindFramebuffer(N.READ_FRAMEBUFFER,H0.__webglMultisampledFramebuffer);let s=V.texture.mipmaps;if(s&&s.length>0)U.bindFramebuffer(N.DRAW_FRAMEBUFFER,H0.__webglFramebuffer[0]);else U.bindFramebuffer(N.DRAW_FRAMEBUFFER,H0.__webglFramebuffer);for(let v=0;v<P.length;v++){if(V.resolveDepthBuffer){if(V.depthBuffer)e|=N.DEPTH_BUFFER_BIT;if(V.stencilBuffer&&V.resolveStencilBuffer)e|=N.STENCIL_BUFFER_BIT}if(i){N.framebufferRenderbuffer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.RENDERBUFFER,H0.__webglColorRenderbuffer[v]);let N0=H.get(P[v]).__webglTexture;N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,N0,0)}if(N.blitFramebuffer(0,0,j,U0,0,0,j,U0,e,N.NEAREST),f===!0){if(U3.length=0,q3.length=0,U3.push(N.COLOR_ATTACHMENT0+v),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1)U3.push(I0),q3.push(I0),N.invalidateFramebuffer(N.DRAW_FRAMEBUFFER,q3);N.invalidateFramebuffer(N.READ_FRAMEBUFFER,U3)}}if(U.bindFramebuffer(N.READ_FRAMEBUFFER,null),U.bindFramebuffer(N.DRAW_FRAMEBUFFER,null),i)for(let v=0;v<P.length;v++){U.bindFramebuffer(N.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),N.framebufferRenderbuffer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+v,N.RENDERBUFFER,H0.__webglColorRenderbuffer[v]);let N0=H.get(P[v]).__webglTexture;U.bindFramebuffer(N.FRAMEBUFFER,H0.__webglFramebuffer),N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0+v,N.TEXTURE_2D,N0,0)}U.bindFramebuffer(N.DRAW_FRAMEBUFFER,H0.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&f){let P=V.stencilBuffer?N.DEPTH_STENCIL_ATTACHMENT:N.DEPTH_ATTACHMENT;N.invalidateFramebuffer(N.DRAW_FRAMEBUFFER,[P])}}}function f3(V){return Math.min(O.maxSamples,V.samples)}function B0(V){let P=H.get(V);return V.samples>0&&E.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function d0(V){let P=I.render.frame;if(Z.get(V)!==P)Z.set(V,P),V.update()}function fN(V,P){let{colorSpace:j,format:U0,type:e}=V;if(V.isCompressedTexture===!0||V.isVideoTexture===!0)return P;if(j!==u3&&j!==qN)if(T0.getTransfer(j)===n0){if(U0!==c3||e!==G3)W0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else w0("WebGLTextures: Unsupported texture color space:",j);return P}function m3(V){if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement)W.width=V.naturalWidth||V.width,W.height=V.naturalHeight||V.height;else if(typeof VideoFrame<"u"&&V instanceof VideoFrame)W.width=V.displayWidth,W.height=V.displayHeight;else W.width=V.width,W.height=V.height;return W}this.allocateTextureUnit=g,this.resetTextureUnits=m,this.getTextureUnits=E0,this.setTextureUnits=P0,this.setTexture2D=G0,this.setTexture2DArray=k0,this.setTexture3D=A0,this.setTextureCube=F0,this.rebindTextures=AN,this.setupRenderTarget=h,this.updateRenderTargetMipmap=kN,this.updateMultisampleRenderTarget=R0,this.setupDepthRenderbuffer=DN,this.setupFrameBufferTexture=V3,this.useMultisampledRTT=B0,this.dispose=l,this.isReversedDepthBuffer=function(){return U.buffers.depth.getReversed()}}function BD(N,E){function U(H,O=qN){let L,I=T0.getTransfer(O);if(H===G3)return N.UNSIGNED_BYTE;if(H===$E)return N.UNSIGNED_SHORT_4_4_4_4;if(H===JE)return N.UNSIGNED_SHORT_5_5_5_1;if(H===V9)return N.UNSIGNED_INT_5_9_9_9_REV;if(H===q9)return N.UNSIGNED_INT_10F_11F_11F_REV;if(H===C9)return N.BYTE;if(H===S9)return N.SHORT;if(H===tN)return N.UNSIGNED_SHORT;if(H===ZE)return N.INT;if(H===y3)return N.UNSIGNED_INT;if(H===K3)return N.FLOAT;if(H===b3)return N.HALF_FLOAT;if(H===F9)return N.ALPHA;if(H===v9)return N.RGB;if(H===c3)return N.RGBA;if(H===ZN)return N.DEPTH_COMPONENT;if(H===TN)return N.DEPTH_STENCIL;if(H===YE)return N.RED;if(H===QE)return N.RED_INTEGER;if(H===PN)return N.RG;if(H===RE)return N.RG_INTEGER;if(H===ME)return N.RGBA_INTEGER;if(H===XE||H===PE||H===GE||H===KE)if(I===n0)if(L=E.get("WEBGL_compressed_texture_s3tc_srgb"),L!==null){if(H===XE)return L.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(H===PE)return L.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(H===GE)return L.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(H===KE)return L.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(L=E.get("WEBGL_compressed_texture_s3tc"),L!==null){if(H===XE)return L.COMPRESSED_RGB_S3TC_DXT1_EXT;if(H===PE)return L.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(H===GE)return L.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(H===KE)return L.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(H===OU||H===LU||H===IU||H===DU)if(L=E.get("WEBGL_compressed_texture_pvrtc"),L!==null){if(H===OU)return L.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(H===LU)return L.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(H===IU)return L.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(H===DU)return L.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(H===fU||H===WU||H===ZU||H===$U||H===JU||H===c1||H===YU)if(L=E.get("WEBGL_compressed_texture_etc"),L!==null){if(H===fU||H===WU)return I===n0?L.COMPRESSED_SRGB8_ETC2:L.COMPRESSED_RGB8_ETC2;if(H===ZU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:L.COMPRESSED_RGBA8_ETC2_EAC;if(H===$U)return L.COMPRESSED_R11_EAC;if(H===JU)return L.COMPRESSED_SIGNED_R11_EAC;if(H===c1)return L.COMPRESSED_RG11_EAC;if(H===YU)return L.COMPRESSED_SIGNED_RG11_EAC}else return null;if(H===QU||H===RU||H===MU||H===XU||H===PU||H===GU||H===KU||H===CU||H===SU||H===VU||H===qU||H===FU||H===vU||H===wU)if(L=E.get("WEBGL_compressed_texture_astc"),L!==null){if(H===QU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:L.COMPRESSED_RGBA_ASTC_4x4_KHR;if(H===RU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:L.COMPRESSED_RGBA_ASTC_5x4_KHR;if(H===MU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:L.COMPRESSED_RGBA_ASTC_5x5_KHR;if(H===XU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:L.COMPRESSED_RGBA_ASTC_6x5_KHR;if(H===PU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:L.COMPRESSED_RGBA_ASTC_6x6_KHR;if(H===GU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:L.COMPRESSED_RGBA_ASTC_8x5_KHR;if(H===KU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:L.COMPRESSED_RGBA_ASTC_8x6_KHR;if(H===CU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:L.COMPRESSED_RGBA_ASTC_8x8_KHR;if(H===SU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:L.COMPRESSED_RGBA_ASTC_10x5_KHR;if(H===VU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:L.COMPRESSED_RGBA_ASTC_10x6_KHR;if(H===qU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:L.COMPRESSED_RGBA_ASTC_10x8_KHR;if(H===FU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:L.COMPRESSED_RGBA_ASTC_10x10_KHR;if(H===vU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:L.COMPRESSED_RGBA_ASTC_12x10_KHR;if(H===wU)return I===n0?L.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:L.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(H===zU||H===BU||H===_U)if(L=E.get("EXT_texture_compression_bptc"),L!==null){if(H===zU)return I===n0?L.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:L.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(H===BU)return L.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(H===_U)return L.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(H===AU||H===kU||H===p1||H===TU)if(L=E.get("EXT_texture_compression_rgtc"),L!==null){if(H===AU)return L.COMPRESSED_RED_RGTC1_EXT;if(H===kU)return L.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(H===p1)return L.COMPRESSED_RED_GREEN_RGTC2_EXT;if(H===TU)return L.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(H===rN)return N.UNSIGNED_INT_24_8;return N[H]!==void 0?N[H]:null}return{convert:U}}var I$=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D$=`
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

}`;class pO{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(N,E){if(this.texture===null){let U=new tU(N.texture);if(N.depthNear!==E.depthNear||N.depthFar!==E.depthFar)this.depthNear=N.depthNear,this.depthFar=N.depthFar;this.texture=U}}getMesh(N){if(this.texture!==null){if(this.mesh===null){let E=N.cameras[0].viewport,U=new JN({vertexShader:I$,fragmentShader:D$,uniforms:{depthColor:{value:this.texture},depthWidth:{value:E.z},depthHeight:{value:E.w}}});this.mesh=new M3(new gE(20,20),U)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gO extends i3{constructor(N,E){super();let U=this,H=null,O=1,L=null,I="local-floor",D=1,f=null,W=null,Z=null,J=null,$=null,R=null,M=typeof XRWebGLBinding<"u",C=new pO,Y={},Q=E.getContextAttributes(),w=null,B=null,K=[],q=[],F=new Q0,_=null,X=null,S=new Q3;S.viewport=new l0;let p=new Q3;p.viewport=new l0;let T=[S,p],b=new _O,t=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(g){let f0=K[g];if(f0===void 0)f0=new yU,K[g]=f0;return f0.getTargetRaySpace()},this.getControllerGrip=function(g){let f0=K[g];if(f0===void 0)f0=new yU,K[g]=f0;return f0.getGripSpace()},this.getHand=function(g){let f0=K[g];if(f0===void 0)f0=new yU,K[g]=f0;return f0.getHandSpace()};function l(g){let f0=q.indexOf(g.inputSource);if(f0===-1)return;let G0=K[f0];if(G0!==void 0)G0.update(g.inputSource,g.frame,f||L),G0.dispatchEvent({type:g.type,data:g.inputSource})}function r(){H.removeEventListener("select",l),H.removeEventListener("selectstart",l),H.removeEventListener("selectend",l),H.removeEventListener("squeeze",l),H.removeEventListener("squeezestart",l),H.removeEventListener("squeezeend",l),H.removeEventListener("end",r),H.removeEventListener("inputsourceschange",d);for(let g=0;g<K.length;g++){let f0=q[g];if(f0===null)continue;q[g]=null,K[g].disconnect(f0)}t=null,A=null,C.reset();for(let g in Y)delete Y[g];if(N.setRenderTarget(w),$=null,J=null,Z=null,H=null,B=null,P0.stop(),U.isPresenting=!1,N.setPixelRatio(_),N.setSize(F.width,F.height,!1),X!==null){let g=X.camera;g.fov=X.fov,g.zoom=X.zoom,g.updateProjectionMatrix(),X=null}U.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(g){if(O=g,U.isPresenting===!0)W0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(g){if(I=g,U.isPresenting===!0)W0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||L},this.setReferenceSpace=function(g){f=g},this.getBaseLayer=function(){return J!==null?J:$},this.getBinding=function(){if(Z===null&&M)Z=new XRWebGLBinding(H,E);return Z},this.getFrame=function(){return R},this.getSession=function(){return H},this.setSession=async function(g){if(H=g,H!==null){if(w=N.getRenderTarget(),H.addEventListener("select",l),H.addEventListener("selectstart",l),H.addEventListener("selectend",l),H.addEventListener("squeeze",l),H.addEventListener("squeezestart",l),H.addEventListener("squeezeend",l),H.addEventListener("end",r),H.addEventListener("inputsourceschange",d),Q.xrCompatible!==!0)await E.makeXRCompatible();if(_=N.getPixelRatio(),N.getSize(F),!(M&&("createProjectionLayer"in XRWebGLBinding.prototype))){let G0={antialias:Q.antialias,alpha:!0,depth:Q.depth,stencil:Q.stencil,framebufferScaleFactor:O};$=new XRWebGLLayer(H,E,G0),H.updateRenderState({baseLayer:$}),N.setPixelRatio(1),N.setSize($.framebufferWidth,$.framebufferHeight,!1),B=new r3($.framebufferWidth,$.framebufferHeight,{format:c3,type:G3,colorSpace:N.outputColorSpace,stencilBuffer:Q.stencil,resolveDepthBuffer:$.ignoreDepthValues===!1,resolveStencilBuffer:$.ignoreDepthValues===!1,storeMultisampledDepthBuffer:$.ignoreDepthValues===!1,storeMultisampledStencilBuffer:$.ignoreDepthValues===!1})}else{let G0=null,k0=null,A0=null;if(Q.depth)A0=Q.stencil?E.DEPTH24_STENCIL8:E.DEPTH_COMPONENT24,G0=Q.stencil?TN:ZN,k0=Q.stencil?rN:y3;let F0={colorFormat:E.RGBA8,depthFormat:A0,scaleFactor:O};Z=this.getBinding(),J=Z.createProjectionLayer(F0),H.updateRenderState({layers:[J]}),N.setPixelRatio(1),N.setSize(J.textureWidth,J.textureHeight,!1),B=new r3(J.textureWidth,J.textureHeight,{format:c3,type:G3,depthTexture:new iN(J.textureWidth,J.textureHeight,k0,void 0,void 0,void 0,void 0,void 0,void 0,G0),stencilBuffer:Q.stencil,colorSpace:N.outputColorSpace,samples:Q.antialias?4:0,resolveDepthBuffer:J.ignoreDepthValues===!1,resolveStencilBuffer:J.ignoreDepthValues===!1,storeMultisampledDepthBuffer:J.ignoreDepthValues===!1,storeMultisampledStencilBuffer:J.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(D),f=null,L=await H.requestReferenceSpace(I),P0.setContext(H),P0.start(),U.isPresenting=!0,U.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(H!==null)return H.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function d(g){for(let f0=0;f0<g.removed.length;f0++){let G0=g.removed[f0],k0=q.indexOf(G0);if(k0>=0)q[k0]=null,K[k0].disconnect(G0)}for(let f0=0;f0<g.added.length;f0++){let G0=g.added[f0],k0=q.indexOf(G0);if(k0===-1){for(let F0=0;F0<K.length;F0++)if(F0>=q.length){q.push(G0),k0=F0;break}else if(q[F0]===null){q[F0]=G0,k0=F0;break}if(k0===-1)break}let A0=K[k0];if(A0)A0.connect(G0)}}function n(g,f0){if(f0===null)g.matrixWorld.copy(g.matrix);else g.matrixWorld.multiplyMatrices(f0.matrixWorld,g.matrix);g.matrixWorldInverse.copy(g.matrixWorld).invert()}this.updateCamera=function(g){if(H===null)return;let{near:f0,far:G0}=g;if(C.texture!==null){if(C.depthNear>0)f0=C.depthNear;if(C.depthFar>0)G0=C.depthFar}if(b.near=p.near=S.near=f0,b.far=p.far=S.far=G0,t!==b.near||A!==b.far)H.updateRenderState({depthNear:b.near,depthFar:b.far}),t=b.near,A=b.far;b.layers.mask=g.layers.mask|6,S.layers.mask=b.layers.mask&-5,p.layers.mask=b.layers.mask&-3;let k0=g.parent,A0=b.cameras;n(b,k0);for(let F0=0;F0<A0.length;F0++)n(A0[F0],k0);if(b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),X===null&&g.isPerspectiveCamera)X={camera:g,fov:g.fov,zoom:g.zoom};c(g,b,k0)};function c(g,f0,G0){if(G0===null)g.matrix.copy(f0.matrixWorld);else g.matrix.copy(G0.matrixWorld),g.matrix.invert(),g.matrix.multiply(f0.matrixWorld);if(g.matrix.decompose(g.position,g.quaternion,g.scale),g.updateMatrixWorld(!0),g.projectionMatrix.copy(f0.projectionMatrix),g.projectionMatrixInverse.copy(f0.projectionMatrixInverse),g.isPerspectiveCamera)g.fov=E1*2*Math.atan(1/g.projectionMatrix.elements[5]),g.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(J===null&&$===null)return;return D},this.setFoveation=function(g){if(D=g,J!==null)J.fixedFoveation=g;if($!==null&&$.fixedFoveation!==void 0)$.fixedFoveation=g},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(b)},this.getCameraTexture=function(g){return Y[g]};let m=null;function E0(g,f0){if(W=f0.getViewerPose(f||L),R=f0,W!==null){let G0=W.views;if($!==null)N.setRenderTargetFramebuffer(B,$.framebuffer),N.setRenderTarget(B);let k0=!1;if(G0.length!==b.cameras.length)b.cameras.length=0,k0=!0;for(let u0=0;u0<G0.length;u0++){let y0=G0[u0],D3=null;if($!==null)D3=$.getViewport(y0);else{let X3=Z.getViewSubImage(J,y0);if(D3=X3.viewport,u0===0)N.setRenderTargetTextures(B,X3.colorTexture,X3.depthStencilTexture),N.setRenderTarget(B)}let m0=T[u0];if(m0===void 0)m0=new Q3,m0.layers.enable(u0),m0.viewport=new l0,T[u0]=m0;if(m0.matrix.fromArray(y0.transform.matrix),m0.matrix.decompose(m0.position,m0.quaternion,m0.scale),m0.projectionMatrix.fromArray(y0.projectionMatrix),m0.projectionMatrixInverse.copy(m0.projectionMatrix).invert(),m0.viewport.set(D3.x,D3.y,D3.width,D3.height),u0===0)b.matrix.copy(m0.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(k0===!0)b.cameras.push(m0)}let A0=H.enabledFeatures;if(A0&&A0.includes("depth-sensing")&&H.depthUsage=="gpu-optimized"&&M){Z=U.getBinding();let u0=Z.getDepthInformation(G0[0]);if(u0&&u0.isValid&&u0.texture)C.init(u0,H.renderState)}if(A0&&A0.includes("camera-access")&&M){N.state.unbindTexture(),Z=U.getBinding();for(let u0=0;u0<G0.length;u0++){let y0=G0[u0].camera;if(y0){let D3=Y[y0];if(!D3)D3=new tU,Y[y0]=D3;let m0=Z.getCameraImage(y0);D3.sourceTexture=m0}}}}for(let G0=0;G0<K.length;G0++){let k0=q[G0],A0=K[G0];if(k0!==null&&A0!==void 0)A0.update(k0,f0,f||L)}if(m)m(g,f0);if(f0.detectedPlanes)U.dispatchEvent({type:"planesdetected",data:f0});R=null}let P0=new SH;P0.setAnimationLoop(E0),this.setAnimationLoop=function(g){m=g},this.dispose=function(){}}}var f$=new C0,_D=new _0;_D.set(-1,0,0,0,1,0,0,0,1);function AD(N,E){function U(Y,Q){if(Y.matrixAutoUpdate===!0)Y.updateMatrix();Q.value.copy(Y.matrix)}function H(Y,Q){if(Q.color.getRGB(Y.fogColor.value,ZH(N)),Q.isFog)Y.fogNear.value=Q.near,Y.fogFar.value=Q.far;else if(Q.isFogExp2)Y.fogDensity.value=Q.density}function O(Y,Q,w,B,K){if(Q.isNodeMaterial)Q.uniformsNeedUpdate=!1;else if(Q.isMeshBasicMaterial)L(Y,Q);else if(Q.isMeshLambertMaterial){if(L(Y,Q),Q.envMap)Y.envMapIntensity.value=Q.envMapIntensity}else if(Q.isMeshToonMaterial)L(Y,Q),J(Y,Q);else if(Q.isMeshPhongMaterial){if(L(Y,Q),Z(Y,Q),Q.envMap)Y.envMapIntensity.value=Q.envMapIntensity}else if(Q.isMeshStandardMaterial){if(L(Y,Q),$(Y,Q),Q.isMeshPhysicalMaterial)R(Y,Q,K)}else if(Q.isMeshMatcapMaterial)L(Y,Q),M(Y,Q);else if(Q.isMeshDepthMaterial)L(Y,Q);else if(Q.isMeshDistanceMaterial)L(Y,Q),C(Y,Q);else if(Q.isMeshNormalMaterial)L(Y,Q);else if(Q.isLineBasicMaterial){if(I(Y,Q),Q.isLineDashedMaterial)D(Y,Q)}else if(Q.isPointsMaterial)f(Y,Q,w,B);else if(Q.isSpriteMaterial)W(Y,Q);else if(Q.isShadowMaterial)Y.color.value.copy(Q.color),Y.opacity.value=Q.opacity;else if(Q.isShaderMaterial)Q.uniformsNeedUpdate=!1}function L(Y,Q){if(Y.opacity.value=Q.opacity,Q.color)Y.diffuse.value.copy(Q.color);if(Q.emissive)Y.emissive.value.copy(Q.emissive).multiplyScalar(Q.emissiveIntensity);if(Q.map)Y.map.value=Q.map,U(Q.map,Y.mapTransform);if(Q.alphaMap)Y.alphaMap.value=Q.alphaMap,U(Q.alphaMap,Y.alphaMapTransform);if(Q.bumpMap){if(Y.bumpMap.value=Q.bumpMap,U(Q.bumpMap,Y.bumpMapTransform),Y.bumpScale.value=Q.bumpScale,Q.side===J3)Y.bumpScale.value*=-1}if(Q.normalMap){if(Y.normalMap.value=Q.normalMap,U(Q.normalMap,Y.normalMapTransform),Y.normalScale.value.copy(Q.normalScale),Q.side===J3)Y.normalScale.value.negate()}if(Q.displacementMap)Y.displacementMap.value=Q.displacementMap,U(Q.displacementMap,Y.displacementMapTransform),Y.displacementScale.value=Q.displacementScale,Y.displacementBias.value=Q.displacementBias;if(Q.emissiveMap)Y.emissiveMap.value=Q.emissiveMap,U(Q.emissiveMap,Y.emissiveMapTransform);if(Q.specularMap)Y.specularMap.value=Q.specularMap,U(Q.specularMap,Y.specularMapTransform);if(Q.alphaTest>0)Y.alphaTest.value=Q.alphaTest;let w=E.get(Q),B=w.envMap,K=w.envMapRotation;if(B){if(Y.envMap.value=B,Y.envMapRotation.value.setFromMatrix4(f$.makeRotationFromEuler(K)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)Y.envMapRotation.value.premultiply(_D);Y.reflectivity.value=Q.reflectivity,Y.ior.value=Q.ior,Y.refractionRatio.value=Q.refractionRatio}if(Q.lightMap)Y.lightMap.value=Q.lightMap,Y.lightMapIntensity.value=Q.lightMapIntensity,U(Q.lightMap,Y.lightMapTransform);if(Q.aoMap)Y.aoMap.value=Q.aoMap,Y.aoMapIntensity.value=Q.aoMapIntensity,U(Q.aoMap,Y.aoMapTransform)}function I(Y,Q){if(Y.diffuse.value.copy(Q.color),Y.opacity.value=Q.opacity,Q.map)Y.map.value=Q.map,U(Q.map,Y.mapTransform)}function D(Y,Q){Y.dashSize.value=Q.dashSize,Y.totalSize.value=Q.dashSize+Q.gapSize,Y.scale.value=Q.scale}function f(Y,Q,w,B){if(Y.diffuse.value.copy(Q.color),Y.opacity.value=Q.opacity,Y.size.value=Q.size*w,Y.scale.value=B*0.5,Q.map)Y.map.value=Q.map,U(Q.map,Y.uvTransform);if(Q.alphaMap)Y.alphaMap.value=Q.alphaMap,U(Q.alphaMap,Y.alphaMapTransform);if(Q.alphaTest>0)Y.alphaTest.value=Q.alphaTest}function W(Y,Q){if(Y.diffuse.value.copy(Q.color),Y.opacity.value=Q.opacity,Y.rotation.value=Q.rotation,Q.map)Y.map.value=Q.map,U(Q.map,Y.mapTransform);if(Q.alphaMap)Y.alphaMap.value=Q.alphaMap,U(Q.alphaMap,Y.alphaMapTransform);if(Q.alphaTest>0)Y.alphaTest.value=Q.alphaTest}function Z(Y,Q){Y.specular.value.copy(Q.specular),Y.shininess.value=Math.max(Q.shininess,0.0001)}function J(Y,Q){if(Q.gradientMap)Y.gradientMap.value=Q.gradientMap}function $(Y,Q){if(Y.metalness.value=Q.metalness,Q.metalnessMap)Y.metalnessMap.value=Q.metalnessMap,U(Q.metalnessMap,Y.metalnessMapTransform);if(Y.roughness.value=Q.roughness,Q.roughnessMap)Y.roughnessMap.value=Q.roughnessMap,U(Q.roughnessMap,Y.roughnessMapTransform);if(Q.envMap)Y.envMapIntensity.value=Q.envMapIntensity}function R(Y,Q,w){if(Y.ior.value=Q.ior,Q.diffuseRoughness>0){if(Y.diffuseRoughness.value=Q.diffuseRoughness,Q.diffuseRoughnessMap)Y.diffuseRoughnessMap.value=Q.diffuseRoughnessMap,U(Q.diffuseRoughnessMap,Y.diffuseRoughnessMapTransform)}if(Q.sheen>0){if(Y.sheenColor.value.copy(Q.sheenColor).multiplyScalar(Q.sheen),Y.sheenRoughness.value=Q.sheenRoughness,Q.sheenColorMap)Y.sheenColorMap.value=Q.sheenColorMap,U(Q.sheenColorMap,Y.sheenColorMapTransform);if(Q.sheenRoughnessMap)Y.sheenRoughnessMap.value=Q.sheenRoughnessMap,U(Q.sheenRoughnessMap,Y.sheenRoughnessMapTransform)}if(Q.clearcoat>0){if(Y.clearcoat.value=Q.clearcoat,Y.clearcoatRoughness.value=Q.clearcoatRoughness,Q.clearcoatMap)Y.clearcoatMap.value=Q.clearcoatMap,U(Q.clearcoatMap,Y.clearcoatMapTransform);if(Q.clearcoatRoughnessMap)Y.clearcoatRoughnessMap.value=Q.clearcoatRoughnessMap,U(Q.clearcoatRoughnessMap,Y.clearcoatRoughnessMapTransform);if(Q.clearcoatNormalMap){if(Y.clearcoatNormalMap.value=Q.clearcoatNormalMap,U(Q.clearcoatNormalMap,Y.clearcoatNormalMapTransform),Y.clearcoatNormalScale.value.copy(Q.clearcoatNormalScale),Q.side===J3)Y.clearcoatNormalScale.value.negate()}}if(Q.dispersion>0)Y.dispersion.value=Q.dispersion;if(Q.retroreflectivity>0)Y.retroreflectivity.value=Q.retroreflectivity;if(Q.iridescence>0){if(Y.iridescence.value=Q.iridescence,Y.iridescenceIOR.value=Q.iridescenceIOR,Y.iridescenceThicknessMinimum.value=Q.iridescenceThicknessRange[0],Y.iridescenceThicknessMaximum.value=Q.iridescenceThicknessRange[1],Q.iridescenceMap)Y.iridescenceMap.value=Q.iridescenceMap,U(Q.iridescenceMap,Y.iridescenceMapTransform);if(Q.iridescenceThicknessMap)Y.iridescenceThicknessMap.value=Q.iridescenceThicknessMap,U(Q.iridescenceThicknessMap,Y.iridescenceThicknessMapTransform)}if(Q.transmission>0){if(Y.transmission.value=Q.transmission,Y.transmissionSamplerMap.value=w.texture,Y.transmissionSamplerSize.value.set(w.width,w.height),Q.transmissionMap)Y.transmissionMap.value=Q.transmissionMap,U(Q.transmissionMap,Y.transmissionMapTransform);if(Y.thickness.value=Q.thickness,Q.thicknessMap)Y.thicknessMap.value=Q.thicknessMap,U(Q.thicknessMap,Y.thicknessMapTransform);Y.attenuationDistance.value=Q.attenuationDistance,Y.attenuationColor.value.copy(Q.attenuationColor)}if(Q.anisotropy>0){if(Y.anisotropyVector.value.set(Q.anisotropy*Math.cos(Q.anisotropyRotation),Q.anisotropy*Math.sin(Q.anisotropyRotation)),Q.anisotropyMap)Y.anisotropyMap.value=Q.anisotropyMap,U(Q.anisotropyMap,Y.anisotropyMapTransform)}if(Y.specularIntensity.value=Q.specularIntensity,Y.specularColor.value.copy(Q.specularColor),Q.specularColorMap)Y.specularColorMap.value=Q.specularColorMap,U(Q.specularColorMap,Y.specularColorMapTransform);if(Q.specularIntensityMap)Y.specularIntensityMap.value=Q.specularIntensityMap,U(Q.specularIntensityMap,Y.specularIntensityMapTransform)}function M(Y,Q){if(Q.matcap)Y.matcap.value=Q.matcap}function C(Y,Q){let w=E.get(Q).light;Y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),Y.nearDistance.value=w.shadow.camera.near,Y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:H,refreshMaterialUniforms:O}}function kD(N,E,U,H){let O={},L={},I=[],D=N.getParameter(N.MAX_UNIFORM_BUFFER_BINDINGS);function f(K,q){let F=q.program;H.uniformBlockBinding(K,F)}function W(K,q){let F=O[K.id];if(F===void 0)Y(K),F=Z(K),O[K.id]=F,K.addEventListener("dispose",w);let _=q.program;H.updateUBOMapping(K,_);let X=E.render.frame;if(L[K.id]!==X)$(K),L[K.id]=X}function Z(K){let q=J();K.__bindingPointIndex=q;let F=N.createBuffer(),_=K.__size,X=K.usage;return N.bindBuffer(N.UNIFORM_BUFFER,F),N.bufferData(N.UNIFORM_BUFFER,_,X),N.bindBuffer(N.UNIFORM_BUFFER,null),N.bindBufferBase(N.UNIFORM_BUFFER,q,F),F}function J(){for(let K=0;K<D;K++)if(I.indexOf(K)===-1)return I.push(K),K;return w0("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function $(K){let q=O[K.id],F=K.uniforms,_=K.__cache;N.bindBuffer(N.UNIFORM_BUFFER,q);for(let X=0,S=F.length;X<S;X++){let p=F[X];if(Array.isArray(p))for(let T=0,b=p.length;T<b;T++)R(p[T],X,T,_);else R(p,X,0,_)}N.bindBuffer(N.UNIFORM_BUFFER,null)}function R(K,q,F,_){if(C(K,q,F,_)===!0){let{__offset:X,value:S}=K;if(Array.isArray(S)){let p=0;for(let T=0;T<S.length;T++){let b=S[T],t=Q(b);if(M(b,K.__data,p),typeof b!=="number"&&typeof b!=="boolean"&&!b.isMatrix3&&!ArrayBuffer.isView(b))p+=t.storage/Float32Array.BYTES_PER_ELEMENT}}else M(S,K.__data,0);N.bufferSubData(N.UNIFORM_BUFFER,X,K.__data)}}function M(K,q,F){if(typeof K==="number"||typeof K==="boolean")q[0]=K;else if(K.isMatrix3)q[0]=K.elements[0],q[1]=K.elements[1],q[2]=K.elements[2],q[3]=0,q[4]=K.elements[3],q[5]=K.elements[4],q[6]=K.elements[5],q[7]=0,q[8]=K.elements[6],q[9]=K.elements[7],q[10]=K.elements[8],q[11]=0;else if(ArrayBuffer.isView(K))q.set(new K.constructor(K.buffer,K.byteOffset,q.length));else K.toArray(q,F)}function C(K,q,F,_){let X=K.value,S=q+"_"+F;if(_[S]===void 0){if(typeof X==="number"||typeof X==="boolean")_[S]=X;else if(ArrayBuffer.isView(X))_[S]=X.slice();else _[S]=X.clone();return!0}else{let p=_[S];if(typeof X==="number"||typeof X==="boolean"){if(p!==X)return _[S]=X,!0}else if(ArrayBuffer.isView(X))return!0;else if(p.equals(X)===!1)return p.copy(X),!0}return!1}function Y(K){let q=K.uniforms,F=0,_=16;for(let S=0,p=q.length;S<p;S++){let T=Array.isArray(q[S])?q[S]:[q[S]];for(let b=0,t=T.length;b<t;b++){let A=T[b],l=Array.isArray(A.value)?A.value:[A.value];for(let r=0,d=l.length;r<d;r++){let n=l[r],c=Q(n),m=F%_,E0=m%c.boundary,P0=m+E0;if(F+=E0,P0!==0&&_-P0<c.storage)F+=_-P0;let g=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new g(c.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=F,F+=c.storage}}}let X=F%_;if(X>0)F+=_-X;return K.__size=F,K.__cache={},this}function Q(K){let q={boundary:0,storage:0};if(typeof K==="number"||typeof K==="boolean")q.boundary=4,q.storage=4;else if(K.isVector2)q.boundary=8,q.storage=8;else if(K.isVector3||K.isColor)q.boundary=16,q.storage=12;else if(K.isVector4)q.boundary=16,q.storage=16;else if(K.isMatrix3)q.boundary=48,q.storage=48;else if(K.isMatrix4)q.boundary=64,q.storage=64;else if(K.isTexture)W0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(K))q.boundary=16,q.storage=K.byteLength;else W0("WebGLRenderer: Unsupported uniform value type.",K);return q}function w(K){let q=K.target;q.removeEventListener("dispose",w);let F=I.indexOf(q.__bindingPointIndex);I.splice(F,1),N.deleteBuffer(O[q.id]),delete O[q.id],delete L[q.id]}function B(){for(let K in O)N.deleteBuffer(O[K]);I=[],O={},L={}}return{bind:f,update:W,dispose:B}}var W$=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oN=null;function TD(){if(oN===null)oN=new r1(W$,16,16,PN,b3),oN.name="DFG_LUT",oN.minFilter=$3,oN.magFilter=$3,oN.wrapS=s3,oN.wrapT=s3,oN.generateMipmaps=!1,oN.needsUpdate=!0;return oN}class vH{constructor(N={}){let{canvas:E=m8(),context:U=null,depth:H=!0,stencil:O=!1,alpha:L=!1,antialias:I=!1,premultipliedAlpha:D=!0,preserveDrawingBuffer:f=!1,powerPreference:W="default",failIfMajorPerformanceCaveat:Z=!1,reversedDepthBuffer:J=!1,outputBufferType:$=G3}=N;this.isWebGLRenderer=!0;let R;if(U!==null){if(typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=U.getContextAttributes().alpha}else R=L;let M=$,C=new Set([ME,RE,QE]),Y=new Set([G3,y3,tN,rN,$E,JE]),Q=new Uint32Array(4),w=new Int32Array(4),B=new z,K=null,q=null,F=[],_=[],X=null;this.domElement=E,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=XN,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,p=!1,T=null,b=null,t=null,A=null;this._outputColorSpace=Y3;let l=0,r=0,d=null,n=-1,c=null,m=new l0,E0=new l0,P0=null,g=new M0(0),f0=0,G0=E.width,k0=E.height,A0=1,F0=null,N3=null,u0=new l0(0,0,G0,k0),y0=new l0(0,0,G0,k0),D3=!1,m0=new lN,X3=new NH,S3=!1,LN=!1,MN=new C0,V3=new z,n3=new l0,IN={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},DN=!1;function AN(){return d===null?A0:1}let h=U;function kN(G,k){return E.getContext(G,k)}let U3,q3,R0,f3,B0,d0,fN,m3,V,P,j,U0,e,I0,H0,i,s,v,N0,o,a,D0,L0;try{let G={alpha:!0,depth:H,stencil:O,antialias:I,premultipliedAlpha:D,preserveDrawingBuffer:f,powerPreference:W,failIfMajorPerformanceCaveat:Z};if("setAttribute"in E)E.setAttribute("data-engine",`three.js r${aE}`);if(E.addEventListener("webglcontextlost",s0,!1),E.addEventListener("webglcontextrestored",O0,!1),E.addEventListener("webglcontextcreationerror",c0,!1),h===null){if(h=kN("webgl2",G),h===null)if(kN("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}v0()}catch(G){throw E.removeEventListener("webglcontextlost",s0,!1),E.removeEventListener("webglcontextrestored",O0,!1),E.removeEventListener("webglcontextcreationerror",c0,!1),w0("WebGLRenderer: "+G.message),G}function v0(){if(U3=new pI(h),U3.init(),a=new BD(h,U3),q3=new kI(h,U3,N,a),R0=new wD(h,U3),q3.reversedDepthBuffer&&J)R0.buffers.depth.setReversed(!0);b=h.createFramebuffer(),t=h.createFramebuffer(),A=h.createFramebuffer(),f3=new lI(h),B0=new MD,d0=new zD(h,U3,R0,B0,q3,a,f3),fN=new cI(S),m3=new o6(h),D0=new _I(h,m3),V=new gI(h,m3,f3,D0),P=new nI(h,V,m3,D0,f3),v=new iI(h,q3,d0),H0=new TI(B0),j=new RD(S,fN,U3,q3,D0,H0),U0=new AD(S,B0),e=new GD,I0=new SD(U3),s=new BI(S,fN,R0,P,R,D),i=new vD(S,P,q3),L0=new kD(h,f3,q3,R0),N0=new AI(h,U3,f3),o=new uI(h,U3,f3),f3.programs=j.programs,S.capabilities=q3,S.extensions=U3,S.properties=B0,S.renderLists=e,S.shadowMap=i,S.state=R0,S.info=f3}if(M!==G3)X=new mI(M,E.width,E.height,I,H,O);let K0=new gO(S,h);this.xr=K0,this.getContext=function(){return h},this.getContextAttributes=function(){return h.getContextAttributes()},this.forceContextLoss=function(){let G=U3.get("WEBGL_lose_context");if(G)G.loseContext()},this.forceContextRestore=function(){let G=U3.get("WEBGL_lose_context");if(G)G.restoreContext()},this.getPixelRatio=function(){return A0},this.setPixelRatio=function(G){if(G===void 0)return;A0=G,this.setSize(G0,k0,!1)},this.getSize=function(G){return G.set(G0,k0)},this.setSize=function(G,k,u=!0){if(K0.isPresenting){W0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(G0=G,k0=k,E.width=Math.floor(G*A0),E.height=Math.floor(k*A0),u===!0)E.style.width=G+"px",E.style.height=k+"px";if(X!==null)X.setSize(E.width,E.height);this.setViewport(0,0,G,k)},this.getDrawingBufferSize=function(G){return G.set(G0*A0,k0*A0).floor()},this.setDrawingBufferSize=function(G,k,u){G0=G,k0=k,A0=u,E.width=Math.floor(G*u),E.height=Math.floor(k*u),this.setViewport(0,0,G,k)},this.setEffects=function(G){if(M===G3){w0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(G){for(let k=0;k<G.length;k++)if(G[k].isOutputPass===!0){W0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(G||[])},this.getCurrentViewport=function(G){return G.copy(m)},this.getViewport=function(G){return G.copy(u0)},this.setViewport=function(G,k,u,x){if(G.isVector4)u0.set(G.x,G.y,G.z,G.w);else u0.set(G,k,u,x);R0.viewport(m.copy(u0).multiplyScalar(AN()).round())},this.getScissor=function(G){return G.copy(y0)},this.setScissor=function(G,k,u,x){if(G.isVector4)y0.set(G.x,G.y,G.z,G.w);else y0.set(G,k,u,x);R0.scissor(E0.copy(y0).multiplyScalar(AN()).round())},this.getScissorTest=function(){return D3},this.setScissorTest=function(G){R0.setScissorTest(D3=G)},this.setOpaqueSort=function(G){F0=G},this.setTransparentSort=function(G){N3=G},this.getClearColor=function(G){return G.copy(s.getClearColor())},this.setClearColor=function(){s.setClearColor(...arguments)},this.getClearAlpha=function(){return s.getClearAlpha()},this.setClearAlpha=function(){s.setClearAlpha(...arguments)},this.clear=function(G=!0,k=!0,u=!0){let x=0;if(G){let y=!1;if(d!==null){let J0=d.texture.format;y=C.has(J0)}if(y){let J0=d.texture.type,S0=Y.has(J0),$0=s.getClearColor(),Y0=s.getClearAlpha(),z0=$0.r,x0=$0.g,i0=$0.b;if(S0)Q[0]=z0,Q[1]=x0,Q[2]=i0,Q[3]=Y0,h.clearBufferuiv(h.COLOR,0,Q);else w[0]=z0,w[1]=x0,w[2]=i0,w[3]=Y0,h.clearBufferiv(h.COLOR,0,w)}else x|=h.COLOR_BUFFER_BIT}if(k)x|=h.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(u)x|=h.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(x!==0)h.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(G){G.setRenderer(this),T=G},this.dispose=function(){E.removeEventListener("webglcontextlost",s0,!1),E.removeEventListener("webglcontextrestored",O0,!1),E.removeEventListener("webglcontextcreationerror",c0,!1),s.dispose(),e.dispose(),I0.dispose(),d0.dispose(),B0.dispose(),fN.dispose(),P.dispose(),V.dispose(),D0.dispose(),L0.dispose(),j.dispose(),K0.dispose(),K0.removeEventListener("sessionstart",E8),K0.removeEventListener("sessionend",U8),h1.stop()};function s0(G){G.preventDefault(),qE("WebGLRenderer: Context Lost."),p=!0}function O0(){qE("WebGLRenderer: Context Restored."),p=!1;let G=f3.autoReset,k=i.enabled,u=i.autoUpdate,x=i.needsUpdate,y=i.type;v0(),f3.autoReset=G,i.enabled=k,i.autoUpdate=u,i.needsUpdate=x,i.type=y}function c0(G){w0("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function b0(G){let k=G.target;k.removeEventListener("dispose",b0),q0(k)}function q0(G){W3(G),B0.remove(G)}function W3(G){let k=B0.get(G).programs;if(k!==void 0){if(k.forEach(function(u){j.releaseProgram(u)}),G.isShaderMaterial)j.releaseShaderCache(G)}}this.renderBufferDirect=function(G,k,u,x,y,J0){if(k===null)k=IN;let S0=y.isMesh&&y.matrixWorld.determinantAffine()<0,$0=Mf(G,k,u,x,y);R0.setMaterial(x,S0);let Y0=u.index,z0=1;if(x.wireframe===!0){if(Y0=V.getWireframeAttribute(u),Y0===void 0)return;z0=2}let x0=u.drawRange,i0=u.attributes.position,V0=x0.start*z0,o0=(x0.start+x0.count)*z0;if(J0!==null)V0=Math.max(V0,J0.start*z0),o0=Math.min(o0,(J0.start+J0.count)*z0);if(Y0!==null)V0=Math.max(V0,0),o0=Math.min(o0,Y0.count);else if(i0!==void 0&&i0!==null)V0=Math.max(V0,0),o0=Math.min(o0,i0.count);let F3=o0-V0;if(F3<0||F3===1/0)return;D0.setup(y,x,$0,u,Y0);let Z3,O3=N0;if(Y0!==null)Z3=m3.get(Y0),O3=o,O3.setIndex(Z3);if(y.isMesh)if(x.wireframe===!0)R0.setLineWidth(x.wireframeLinewidth*AN()),O3.setMode(h.LINES);else O3.setMode(h.TRIANGLES);else if(y.isLine){let o3=x.linewidth;if(o3===void 0)o3=1;if(R0.setLineWidth(o3*AN()),y.isLineSegments)O3.setMode(h.LINES);else if(y.isLineLoop)O3.setMode(h.LINE_LOOP);else O3.setMode(h.LINE_STRIP)}else if(y.isPoints)O3.setMode(h.POINTS);else if(y.isSprite)O3.setMode(h.TRIANGLES);if(y.isBatchedMesh)if(!U3.get("WEBGL_multi_draw")){let{_multiDrawStarts:o3,_multiDrawCounts:X0,_multiDrawCount:EN}=y,a0=Y0?m3.get(Y0).bytesPerElement:1,VN=B0.get(x).currentProgram.getUniforms();for(let cN=0;cN<EN;cN++)VN.setValue(h,"_gl_DrawID",cN),O3.render(o3[cN]/a0,X0[cN])}else O3.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else if(y.isInstancedMesh)O3.renderInstances(V0,F3,y.count);else if(u.isInstancedBufferGeometry){let o3=u._maxInstanceCount!==void 0?u._maxInstanceCount:1/0,X0=Math.min(u.instanceCount,o3);O3.renderInstances(V0,F3,X0)}else O3.render(V0,F3)};function _3(G,k,u,x){if(T!==null&&G.isNodeMaterial)T.setObject(x,G);if(S3===!0)H0.setState(G,u,!1);if(G.transparent===!0&&G.side===UN&&G.forceSinglePass===!1)G.side=J3,G.needsUpdate=!0,D9(G,k,x),G.side=WN,G.needsUpdate=!0,D9(G,k,x),G.side=UN;else D9(G,k,x)}this.compile=function(G,k,u=null){if(u===null)u=G;if(T!==null)T.renderStart(G,k,u);if(q=I0.get(u),q.init(k),_.push(q),u.traverseVisible(function(y){if(y.isLight&&y.layers.test(k.layers)){if(q.pushLight(y),y.castShadow)q.pushShadow(y)}}),G!==u)G.traverseVisible(function(y){if(y.isLight&&y.layers.test(k.layers)){if(q.pushLight(y),y.castShadow)q.pushShadow(y)}});if(q.setupLights(),T!==null)T.updateLights(q.state.lightsArray);if(LN=this.localClippingEnabled,S3=H0.init(this.clippingPlanes,LN),S3===!0)H0.setGlobalState(this.clippingPlanes,k);if(T!==null)i.render(q.state.shadowsArray,u,k);let x=new Set;if(G.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;let J0=y.material;if(J0)if(Array.isArray(J0))for(let S0=0;S0<J0.length;S0++){let $0=J0[S0];_3($0,u,k,y),x.add($0)}else _3(J0,u,k,y),x.add(J0)}),q=_.pop(),T!==null)T.renderEnd();return x},this.compileAsync=function(G,k,u=null){let x=this.compile(G,k,u);return new Promise((y)=>{function J0(){if(x.forEach(function(S0){let Y0=B0.get(S0).currentProgram;if(Y0===void 0||Y0.isReady())x.delete(S0)}),x.size===0){y(G);return}setTimeout(J0,10)}if(U3.get("KHR_parallel_shader_compile")!==null)J0();else setTimeout(J0,10)})};let bN=null;function Qf(G){if(bN)bN(G)}function E8(){h1.stop()}function U8(){h1.start()}let h1=new SH;if(h1.setAnimationLoop(Qf),typeof self<"u")h1.setContext(self);this.setAnimationLoop=function(G){bN=G,K0.setAnimationLoop(G),G===null?h1.stop():h1.start()},K0.addEventListener("sessionstart",E8),K0.addEventListener("sessionend",U8),this.render=function(G,k){if(k!==void 0&&k.isCamera!==!0){w0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;if(T!==null)T.renderStart(G,k);let u=K0.enabled===!0&&K0.isPresenting===!0,x=X!==null&&(d===null||u)&&X.begin(S,d);if(G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(K0.enabled===!0&&K0.isPresenting===!0&&(X===null||X.isCompositing()===!1)){if(K0.cameraAutoUpdate===!0)K0.updateCamera(k);k=K0.getCamera()}if(G.isScene===!0)G.onBeforeRender(S,G,k,d);if(q=I0.get(G,_.length),q.init(k),q.state.textureUnits=d0.getTextureUnits(),_.push(q),MN.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera)X3.setFromArrayCamera(k);else m0.setFromProjectionMatrix(MN,l3,k.reversedDepth);if(LN=this.localClippingEnabled,S3=H0.init(this.clippingPlanes,LN),K=e.get(G,F.length),K.init(),F.push(K),K0.enabled===!0&&K0.isPresenting===!0){let S0=S.xr.getDepthSensingMesh();if(S0!==null)zH(S0,k,-1/0,S.sortObjects)}if(zH(G,k,0,S.sortObjects),K.finish(),T!==null)T.updateLights(q.state.lightsArray);if(S.sortObjects===!0)K.sort(F0,N3);if(DN=K0.enabled===!1||K0.isPresenting===!1||K0.hasDepthSensing()===!1,DN)s.addToRenderList(K,G);if(this.info.render.frame++,this.info.autoReset===!0)this.info.reset();if(S3===!0)H0.beginShadows();let y=q.state.shadowsArray;if(i.render(y,G,k),S3===!0)H0.endShadows();if((x&&X.hasRenderPass())===!1){let{opaque:S0,transmissive:$0}=K;if(q.setupLights(),k.isArrayCamera){let Y0=k.cameras;if($0.length>0)for(let z0=0,x0=Y0.length;z0<x0;z0++){let i0=Y0[z0];O8(S0,$0,G,i0)}if(DN)s.render(G);for(let z0=0,x0=Y0.length;z0<x0;z0++){let i0=Y0[z0];H8(K,G,i0,i0.viewport)}}else{if($0.length>0)O8(S0,$0,G,k);if(DN)s.render(G);H8(K,G,k)}}if(d!==null&&r===0)d0.updateMultisampleRenderTarget(d),d0.updateRenderTargetMipmap(d);if(x)X.end(S);if(G.isScene===!0)G.onAfterRender(S,G,k);if(D0.resetDefaultState(),n=-1,c=null,_.pop(),_.length>0){if(q=_[_.length-1],d0.setTextureUnits(q.state.textureUnits),S3===!0)H0.setGlobalState(S.clippingPlanes,q.state.camera)}else q=null;if(F.pop(),F.length>0)K=F[F.length-1];else K=null;if(T!==null)T.renderEnd()};function zH(G,k,u,x){if(G.visible===!1)return;if(G.layers.test(k.layers)){if(G.isGroup)u=G.renderOrder;else if(G.isLOD){if(G.autoUpdate===!0)G.update(k)}else if(G.isLightProbeGrid)q.pushLightProbeGrid(G);else if(G.isLight){if(q.pushLight(G),G.castShadow)q.pushShadow(G)}else if(G.isSprite){let S0=k.isArrayCamera?X3:m0;if(!G.frustumCulled||G.intersectsFrustum(S0)){if(x)n3.setFromMatrixPosition(G.matrixWorld).applyMatrix4(MN);let $0=P.update(G),Y0=G.material;if(Y0.visible)K.push(G,$0,Y0,u,n3.z,null,k)}}else if(G.isMesh||G.isLine||G.isPoints){let S0=k.isArrayCamera?X3:m0;if(!G.frustumCulled||G.intersectsFrustum(S0)){let $0=P.update(G),Y0=G.material;if(x){if(G.boundingSphere!==void 0){if(G.boundingSphere===null)G.computeBoundingSphere();n3.copy(G.boundingSphere.center)}else{if($0.boundingSphere===null)$0.computeBoundingSphere();n3.copy($0.boundingSphere.center)}n3.applyMatrix4(G.matrixWorld).applyMatrix4(MN)}if(Array.isArray(Y0)){let z0=$0.groups;for(let x0=0,i0=z0.length;x0<i0;x0++){let V0=z0[x0],o0=Y0[V0.materialIndex];if(o0&&o0.visible)K.push(G,$0,o0,u,n3.z,V0,k)}}else if(Y0.visible)K.push(G,$0,Y0,u,n3.z,null,k)}}}let J0=G.children;for(let S0=0,$0=J0.length;S0<$0;S0++)zH(J0[S0],k,u,x)}function H8(G,k,u,x){let{opaque:y,transmissive:J0,transparent:S0}=G;if(q.setupLightsView(u),S3===!0)H0.setGlobalState(S.clippingPlanes,u);if(x)R0.viewport(m.copy(x));if(y.length>0)I9(y,k,u);if(J0.length>0)I9(J0,k,u);if(S0.length>0)I9(S0,k,u);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function O8(G,k,u,x){if((u.isScene===!0?u.overrideMaterial:null)!==null)return;if(q.state.transmissionRenderTarget[x.id]===void 0){let V0=U3.has("EXT_color_buffer_half_float")||U3.has("EXT_color_buffer_float");q.state.transmissionRenderTarget[x.id]=new r3(1,1,{generateMipmaps:!0,type:V0?b3:G3,minFilter:a3,samples:Math.max(4,q3.samples),stencilBuffer:O,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:T0.workingColorSpace})}let J0=q.state.transmissionRenderTarget[x.id],S0=x.viewport||m;J0.setSize(S0.z*S.transmissionResolutionScale,S0.w*S.transmissionResolutionScale);let $0=S.getRenderTarget(),Y0=S.getActiveCubeFace(),z0=S.getActiveMipmapLevel();if(S.setRenderTarget(J0),S.getClearColor(g),f0=S.getClearAlpha(),f0<1)S.setClearColor(16777215,0.5);if(S.clear(),DN)s.render(u);let x0=S.toneMapping;S.toneMapping=XN;let i0=x.viewport;if(x.viewport!==void 0)x.viewport=void 0;if(q.setupLightsView(x),S3===!0)H0.setGlobalState(S.clippingPlanes,x);if(I9(G,u,x),d0.updateMultisampleRenderTarget(J0),d0.updateRenderTargetMipmap(J0),U3.has("WEBGL_multisampled_render_to_texture")===!1){let V0=!1;for(let o0=0,F3=k.length;o0<F3;o0++){let Z3=k[o0],{object:O3,geometry:o3,material:X0,group:EN}=Z3;if(X0.side===UN&&O3.layers.test(x.layers)){let a0=X0.side;X0.side=J3,X0.needsUpdate=!0,L8(O3,u,x,o3,X0,EN),X0.side=a0,X0.needsUpdate=!0,V0=!0}}if(V0===!0)d0.updateMultisampleRenderTarget(J0),d0.updateRenderTargetMipmap(J0)}if(S.setRenderTarget($0,Y0,z0),S.setClearColor(g,f0),i0!==void 0)x.viewport=i0;S.toneMapping=x0}function I9(G,k,u){let x=k.isScene===!0?k.overrideMaterial:null;for(let y=0,J0=G.length;y<J0;y++){let S0=G[y],{object:$0,geometry:Y0,group:z0}=S0,x0=S0.material;if(x0.allowOverride===!0&&x!==null)x0=x;if($0.layers.test(u.layers))L8($0,k,u,Y0,x0,z0)}}function L8(G,k,u,x,y,J0){if(T!==null&&y.isNodeMaterial)T.setObject(G,y);if(G.onBeforeRender(S,k,u,x,y,J0),G.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),y.onBeforeRender(S,k,u,x,G,J0),y.transparent===!0&&y.side===UN&&y.forceSinglePass===!1)y.side=J3,y.needsUpdate=!0,S.renderBufferDirect(u,k,x,y,G,J0),y.side=WN,y.needsUpdate=!0,S.renderBufferDirect(u,k,x,y,G,J0),y.side=UN;else S.renderBufferDirect(u,k,x,y,G,J0);G.onAfterRender(S,k,u,x,y,J0)}function D9(G,k,u){if(k.isScene!==!0)k=IN;let x=B0.get(G),y=q.state.lights,J0=q.state.shadowsArray,S0=y.state.version,$0=j.getParameters(G,y.state,J0,k,u,q.state.lightProbeGridArray),Y0=j.getProgramCacheKey($0),z0=x.programs;x.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,x.fog=k.fog;let x0=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;if(x.envMap=fN.get(G.envMap||x.environment,x0),x.envMapRotation=x.environment!==null&&G.envMap===null?k.environmentRotation:G.envMapRotation,z0===void 0)G.addEventListener("dispose",b0),z0=new Map,x.programs=z0;let i0=z0.get(Y0);if(i0!==void 0){if(x.currentProgram===i0&&x.lightsStateVersion===S0)return D8(G,$0),i0}else{if($0.uniforms=j.getUniforms(G),T!==null&&G.isNodeMaterial)T.build(G,u,$0);G.onBeforeCompile($0,S),i0=j.acquireProgram($0,Y0),z0.set(Y0,i0),x.uniforms=$0.uniforms}let V0=x.uniforms;if(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)V0.clippingPlanes=H0.uniform;if(D8(G,$0),x.needsLights=Pf(G),x.lightsStateVersion=S0,x.needsLights)V0.ambientLightColor.value=y.state.ambient,V0.lightProbe.value=y.state.probe,V0.sunLights.value=y.state.sun,V0.sunLightShadows.value=y.state.sunShadow,V0.directionalLights.value=y.state.directional,V0.directionalLightShadows.value=y.state.directionalShadow,V0.spotLights.value=y.state.spot,V0.spotLightShadows.value=y.state.spotShadow,V0.rectAreaLights.value=y.state.rectArea,V0.ltc_1.value=y.state.rectAreaLTC1,V0.ltc_2.value=y.state.rectAreaLTC2,V0.pointLights.value=y.state.point,V0.pointLightShadows.value=y.state.pointShadow,V0.hemisphereLights.value=y.state.hemi,V0.sunShadowMatrix.value=y.state.sunShadowMatrix,V0.sunShadowCascade.value=y.state.sunShadowCascade,V0.directionalShadowMatrix.value=y.state.directionalShadowMatrix,V0.spotLightMatrix.value=y.state.spotLightMatrix,V0.spotLightMap.value=y.state.spotLightMap,V0.pointShadowMatrix.value=y.state.pointShadowMatrix;return x.lightProbeGrid=q.state.lightProbeGridArray.length>0,x.currentProgram=i0,x.uniformsList=null,i0}function I8(G){if(G.uniformsList===null){let k=G.currentProgram.getUniforms();G.uniformsList=OE.seqWithValue(k.seq,G.uniforms)}return G.uniformsList}function D8(G,k){let u=B0.get(G);u.outputColorSpace=k.outputColorSpace,u.batching=k.batching,u.batchingColor=k.batchingColor,u.instancing=k.instancing,u.instancingColor=k.instancingColor,u.instancingMorph=k.instancingMorph,u.skinning=k.skinning,u.morphTargets=k.morphTargets,u.morphNormals=k.morphNormals,u.morphColors=k.morphColors,u.morphTargetsCount=k.morphTargetsCount,u.numClippingPlanes=k.numClippingPlanes,u.numIntersection=k.numClipIntersection,u.vertexAlphas=k.vertexAlphas,u.vertexTangents=k.vertexTangents,u.toneMapping=k.toneMapping}function Rf(G,k){if(G.length===0)return null;if(G.length===1)return G[0].texture!==null?G[0]:null;B.setFromMatrixPosition(k.matrixWorld);for(let u=0,x=G.length;u<x;u++){let y=G[u];if(y.texture!==null&&y.boundingBox.containsPoint(B))return y}return null}function Mf(G,k,u,x,y){if(k.isScene!==!0)k=IN;d0.resetTextureUnits();let J0=k.fog,S0=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,$0=d===null?S.outputColorSpace:d.isXRRenderTarget===!0?d.texture.colorSpace:T0.workingColorSpace,Y0=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z0=fN.get(x.envMap||S0,Y0),x0=x.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,i0=!!u.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),V0=!!u.morphAttributes.position,o0=!!u.morphAttributes.normal,F3=!!u.morphAttributes.color,Z3=XN;if(x.toneMapped){if(d===null||d.isXRRenderTarget===!0)Z3=S.toneMapping}let O3=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,o3=O3!==void 0?O3.length:0,X0=B0.get(x),EN=q.state.lights;if(S3===!0){if(LN===!0||G!==c){let I3=G===c&&x.id===n;H0.setState(x,G,I3)}}let a0=!1;if(x.version===X0.__version){if(X0.needsLights&&X0.lightsStateVersion!==EN.state.version)a0=!0;else if(X0.outputColorSpace!==$0)a0=!0;else if(y.isBatchedMesh&&X0.batching===!1)a0=!0;else if(!y.isBatchedMesh&&X0.batching===!0)a0=!0;else if(y.isBatchedMesh&&X0.batchingColor===!0&&y._colorsTexture===null)a0=!0;else if(y.isBatchedMesh&&X0.batchingColor===!1&&y._colorsTexture!==null)a0=!0;else if(y.isInstancedMesh&&X0.instancing===!1)a0=!0;else if(!y.isInstancedMesh&&X0.instancing===!0)a0=!0;else if(y.isSkinnedMesh&&X0.skinning===!1)a0=!0;else if(!y.isSkinnedMesh&&X0.skinning===!0)a0=!0;else if(y.isInstancedMesh&&X0.instancingColor===!0&&y.instanceColor===null)a0=!0;else if(y.isInstancedMesh&&X0.instancingColor===!1&&y.instanceColor!==null)a0=!0;else if(y.isInstancedMesh&&X0.instancingMorph===!0&&y.morphTexture===null)a0=!0;else if(y.isInstancedMesh&&X0.instancingMorph===!1&&y.morphTexture!==null)a0=!0;else if(X0.envMap!==z0)a0=!0;else if(x.fog===!0&&X0.fog!==J0)a0=!0;else if(X0.numClippingPlanes!==void 0&&(X0.numClippingPlanes!==H0.numPlanes||X0.numIntersection!==H0.numIntersection))a0=!0;else if(X0.vertexAlphas!==x0)a0=!0;else if(X0.vertexTangents!==i0)a0=!0;else if(X0.morphTargets!==V0)a0=!0;else if(X0.morphNormals!==o0)a0=!0;else if(X0.morphColors!==F3)a0=!0;else if(X0.toneMapping!==Z3)a0=!0;else if(X0.morphTargetsCount!==o3)a0=!0;else if(!!X0.lightProbeGrid!==q.state.lightProbeGridArray.length>0)a0=!0}else a0=!0,X0.__version=x.version;let VN=X0.currentProgram;if(a0===!0){if(VN=D9(x,k,y),T&&x.isNodeMaterial)T.onUpdateProgram(x,VN,X0)}let cN=!1,Y1=!1,IE=!1,H3=VN.getUniforms(),P3=X0.uniforms;if(R0.useProgram(VN.program))cN=!0,Y1=!0,IE=!0;if(x.id!==n)n=x.id,Y1=!0;if(X0.needsLights){let I3=Rf(q.state.lightProbeGridArray,y);if(X0.lightProbeGrid!==I3)X0.lightProbeGrid=I3,Y1=!0}if(cN||c!==G){if(R0.buffers.depth.getReversed()&&G.reversedDepth!==!0)G._reversedDepth=!0,G.updateProjectionMatrix();H3.setValue(h,"projectionMatrix",G.projectionMatrix),H3.setValue(h,"viewMatrix",G.matrixWorldInverse);let R1=H3.map.cameraPosition;if(R1!==void 0)R1.setValue(h,V3.setFromMatrixPosition(G.matrixWorld));if(q3.logarithmicDepthBuffer)H3.setValue(h,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2));if(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)H3.setValue(h,"isOrthographic",G.isOrthographicCamera===!0);if(c!==G)c=G,Y1=!0,IE=!0}if(X0.needsLights){if(EN.state.sunShadowMap.length>0)H3.setValue(h,"sunShadowMap",EN.state.sunShadowMap,d0);if(EN.state.directionalShadowMap.length>0)H3.setValue(h,"directionalShadowMap",EN.state.directionalShadowMap,d0);if(EN.state.spotShadowMap.length>0)H3.setValue(h,"spotShadowMap",EN.state.spotShadowMap,d0);if(EN.state.pointShadowMap.length>0)H3.setValue(h,"pointShadowMap",EN.state.pointShadowMap,d0)}if(y.isSkinnedMesh){H3.setOptional(h,y,"bindMatrix"),H3.setOptional(h,y,"bindMatrixInverse");let I3=y.skeleton;if(I3){if(I3.boneTexture===null)I3.computeBoneTexture();H3.setValue(h,"boneTexture",I3.boneTexture,d0)}}if(y.isBatchedMesh){if(H3.setOptional(h,y,"batchingTexture"),H3.setValue(h,"batchingTexture",y._matricesTexture,d0),H3.setOptional(h,y,"batchingIdTexture"),H3.setValue(h,"batchingIdTexture",y._indirectTexture,d0),H3.setOptional(h,y,"batchingColorTexture"),y._colorsTexture!==null)H3.setValue(h,"batchingColorTexture",y._colorsTexture,d0)}let Q1=u.morphAttributes;if(Q1.position!==void 0||Q1.normal!==void 0||Q1.color!==void 0)v.update(y,u,VN);if(Y1||X0.receiveShadow!==y.receiveShadow)X0.receiveShadow=y.receiveShadow,H3.setValue(h,"receiveShadow",y.receiveShadow);if((x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial)&&x.envMap===null&&k.environment!==null)P3.envMapIntensity.value=k.environmentIntensity;if(P3.dfgLUT!==void 0)P3.dfgLUT.value=TD();if(Y1){if(H3.setValue(h,"toneMappingExposure",S.toneMappingExposure),X0.needsLights)Xf(P3,IE);if(J0&&x.fog===!0)U0.refreshFogUniforms(P3,J0);if(U0.refreshMaterialUniforms(P3,x,A0,k0,q.state.transmissionRenderTarget[G.id]),X0.needsLights&&X0.lightProbeGrid){let I3=X0.lightProbeGrid;P3.probesSH.value=I3.texture,P3.probesMin.value.copy(I3.boundingBox.min),P3.probesMax.value.copy(I3.boundingBox.max),P3.probesResolution.value.copy(I3.resolution)}OE.upload(h,I8(X0),P3,d0)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0)OE.upload(h,I8(X0),P3,d0),x.uniformsNeedUpdate=!1;if(x.isSpriteMaterial)H3.setValue(h,"center",y.center);if(H3.setValue(h,"modelViewMatrix",y.modelViewMatrix),H3.setValue(h,"normalMatrix",y.normalMatrix),H3.setValue(h,"modelMatrix",y.matrixWorld),x.uniformsGroups!==void 0){let I3=x.uniformsGroups;for(let R1=0,DE=I3.length;R1<DE;R1++){let W8=I3[R1];L0.update(W8,VN),L0.bind(W8,VN)}}return VN}function Xf(G,k){G.ambientLightColor.needsUpdate=k,G.lightProbe.needsUpdate=k,G.sunLights.needsUpdate=k,G.sunLightShadows.needsUpdate=k,G.directionalLights.needsUpdate=k,G.directionalLightShadows.needsUpdate=k,G.pointLights.needsUpdate=k,G.pointLightShadows.needsUpdate=k,G.spotLights.needsUpdate=k,G.spotLightShadows.needsUpdate=k,G.rectAreaLights.needsUpdate=k,G.hemisphereLights.needsUpdate=k}function Pf(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return l},this.getActiveMipmapLevel=function(){return r},this.getRenderTarget=function(){return d},this.setRenderTargetTextures=function(G,k,u){let x=B0.get(G);if(x.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1)x.__useRenderToTexture=!1;B0.get(G.texture).__webglTexture=k,B0.get(G.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:u,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,k){let u=B0.get(G);u.__webglFramebuffer=k,u.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(G,k=0,u=0){d=G,l=k,r=u;let x=null,y=!1,J0=!1;if(G){let $0=B0.get(G);if($0.__useDefaultFramebuffer!==void 0){R0.bindFramebuffer(h.FRAMEBUFFER,$0.__webglFramebuffer),m.copy(G.viewport),E0.copy(G.scissor),P0=G.scissorTest,R0.viewport(m),R0.scissor(E0),R0.setScissorTest(P0),n=-1;return}else if($0.__webglFramebuffer===void 0)d0.setupRenderTarget(G);else if($0.__hasExternalTextures)d0.rebindTextures(G,B0.get(G.texture).__webglTexture,B0.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let x0=G.depthTexture;if($0.__boundDepthTexture!==x0){if(x0!==null&&B0.has(x0)&&(G.width!==x0.image.width||G.height!==x0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");d0.setupDepthRenderbuffer(G)}}let Y0=G.texture;if(Y0.isData3DTexture||Y0.isDataArrayTexture||Y0.isCompressedArrayTexture)J0=!0;let z0=B0.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget){if(Array.isArray(z0[k]))x=z0[k][u];else x=z0[k];y=!0}else if(G.samples>0&&d0.useMultisampledRTT(G)===!1)x=B0.get(G).__webglMultisampledFramebuffer;else if(Array.isArray(z0))x=z0[u];else x=z0;m.copy(G.viewport),E0.copy(G.scissor),P0=G.scissorTest}else m.copy(u0).multiplyScalar(A0).floor(),E0.copy(y0).multiplyScalar(A0).floor(),P0=D3;if(u!==0)x=b;if(R0.bindFramebuffer(h.FRAMEBUFFER,x))R0.drawBuffers(G,x);if(R0.viewport(m),R0.scissor(E0),R0.setScissorTest(P0),y){let $0=B0.get(G.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+k,$0.__webglTexture,u)}else if(J0){let $0=k;for(let Y0=0;Y0<G.textures.length;Y0++){let z0=B0.get(G.textures[Y0]);h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+Y0,z0.__webglTexture,u,$0)}}else if(G!==null&&u!==0){let $0=B0.get(G.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,$0.__webglTexture,u)}n=-1};function f8(G){let k=B0.get(G);if(k.__readFormat!==G.format||k.__readType!==G.type)k.__readFormat=G.format,k.__readType=G.type,k.__formatReadable=q3.textureFormatReadable(G.format),k.__typeReadable=q3.textureTypeReadable(G.type);return k}if(this.readRenderTargetPixels=function(G,k,u,x,y,J0,S0,$0=0){if(!(G&&G.isWebGLRenderTarget)){w0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Y0=B0.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&S0!==void 0){if(Y0=Y0[S0],Array.isArray(Y0))Y0=Y0[0]}if(Y0){R0.bindFramebuffer(h.FRAMEBUFFER,Y0);try{let z0=G.textures[$0],x0=z0.format,i0=z0.type;if(G.textures.length>1)h.readBuffer(h.COLOR_ATTACHMENT0+$0);let V0=f8(z0);if(V0.__formatReadable===!1){w0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(V0.__typeReadable===!1){w0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=G.width-x&&(u>=0&&u<=G.height-y))h.readPixels(k,u,x,y,a.convert(x0),a.convert(i0),J0)}finally{let z0=d!==null?B0.get(d).__webglFramebuffer:null;R0.bindFramebuffer(h.FRAMEBUFFER,z0)}}},this.readRenderTargetPixelsAsync=async function(G,k,u,x,y,J0,S0,$0=0){if(!(G&&G.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Y0=B0.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&S0!==void 0){if(Y0=Y0[S0],Array.isArray(Y0))Y0=Y0[0]}if(Y0)if(k>=0&&k<=G.width-x&&(u>=0&&u<=G.height-y)){R0.bindFramebuffer(h.FRAMEBUFFER,Y0);let z0=G.textures[$0],x0=z0.format,i0=z0.type;if(G.textures.length>1)h.readBuffer(h.COLOR_ATTACHMENT0+$0);let V0=f8(z0);if(V0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(V0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let o0=h.createBuffer();h.bindBuffer(h.PIXEL_PACK_BUFFER,o0),h.bufferData(h.PIXEL_PACK_BUFFER,J0.byteLength,h.STREAM_READ),h.readPixels(k,u,x,y,a.convert(x0),a.convert(i0),0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null);let F3=d!==null?B0.get(d).__webglFramebuffer:null;R0.bindFramebuffer(h.FRAMEBUFFER,F3);let Z3=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);return h.flush(),await s8(h,Z3,4),h.bindBuffer(h.PIXEL_PACK_BUFFER,o0),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,J0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),h.deleteBuffer(o0),h.deleteSync(Z3),J0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(G,k=null,u=0){let x=Math.pow(2,-u),y=Math.floor(G.image.width*x),J0=Math.floor(G.image.height*x),S0=k!==null?k.x:0,$0=k!==null?k.y:0;d0.setTexture2D(G,0),h.copyTexSubImage2D(h.TEXTURE_2D,u,0,0,S0,$0,y,J0),R0.unbindTexture()},this.copyTextureToTexture=function(G,k,u=null,x=null,y=0,J0=0){let S0,$0,Y0,z0,x0,i0,V0,o0,F3,Z3=G.isCompressedTexture?G.mipmaps[J0]:G.image;if(u!==null)S0=u.max.x-u.min.x,$0=u.max.y-u.min.y,Y0=u.isBox3?u.max.z-u.min.z:1,z0=u.min.x,x0=u.min.y,i0=u.isBox3?u.min.z:0;else{let P3=Math.pow(2,-y);if(S0=Math.floor(Z3.width*P3),$0=Math.floor(Z3.height*P3),G.isDataArrayTexture)Y0=Z3.depth;else if(G.isData3DTexture)Y0=Math.floor(Z3.depth*P3);else Y0=1;z0=0,x0=0,i0=0}if(x!==null)V0=x.x,o0=x.y,F3=x.z;else V0=0,o0=0,F3=0;let O3=a.convert(k.format),o3=a.convert(k.type),X0;if(k.isData3DTexture)d0.setTexture3D(k,0),X0=h.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)d0.setTexture2DArray(k,0),X0=h.TEXTURE_2D_ARRAY;else d0.setTexture2D(k,0),X0=h.TEXTURE_2D;R0.activeTexture(h.TEXTURE0),R0.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,k.flipY),R0.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R0.pixelStorei(h.UNPACK_ALIGNMENT,k.unpackAlignment);let EN=R0.getParameter(h.UNPACK_ROW_LENGTH),a0=R0.getParameter(h.UNPACK_IMAGE_HEIGHT),VN=R0.getParameter(h.UNPACK_SKIP_PIXELS),cN=R0.getParameter(h.UNPACK_SKIP_ROWS),Y1=R0.getParameter(h.UNPACK_SKIP_IMAGES);R0.pixelStorei(h.UNPACK_ROW_LENGTH,Z3.width),R0.pixelStorei(h.UNPACK_IMAGE_HEIGHT,Z3.height),R0.pixelStorei(h.UNPACK_SKIP_PIXELS,z0),R0.pixelStorei(h.UNPACK_SKIP_ROWS,x0),R0.pixelStorei(h.UNPACK_SKIP_IMAGES,i0);let IE=G.isDataArrayTexture||G.isData3DTexture,H3=k.isDataArrayTexture||k.isData3DTexture;if(G.isDepthTexture){let P3=B0.get(G),Q1=B0.get(k),I3=B0.get(P3.__renderTarget),R1=B0.get(Q1.__renderTarget);R0.bindFramebuffer(h.READ_FRAMEBUFFER,I3.__webglFramebuffer),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,R1.__webglFramebuffer);for(let DE=0;DE<Y0;DE++){if(IE)h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,B0.get(G).__webglTexture,y,i0+DE),h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,B0.get(k).__webglTexture,J0,F3+DE);h.blitFramebuffer(z0,x0,S0,$0,V0,o0,S0,$0,h.DEPTH_BUFFER_BIT,h.NEAREST)}R0.bindFramebuffer(h.READ_FRAMEBUFFER,null),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(y!==0||G.isRenderTargetTexture||B0.has(G)){let P3=B0.get(G),Q1=B0.get(k);R0.bindFramebuffer(h.READ_FRAMEBUFFER,t),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,A);for(let I3=0;I3<Y0;I3++){if(IE)h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,P3.__webglTexture,y,i0+I3);else h.framebufferTexture2D(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,P3.__webglTexture,y);if(H3)h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,Q1.__webglTexture,J0,F3+I3);else h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,Q1.__webglTexture,J0);if(y!==0)h.blitFramebuffer(z0,x0,S0,$0,V0,o0,S0,$0,h.COLOR_BUFFER_BIT,h.NEAREST);else if(H3)h.copyTexSubImage3D(X0,J0,V0,o0,F3+I3,z0,x0,S0,$0);else h.copyTexSubImage2D(X0,J0,V0,o0,z0,x0,S0,$0)}R0.bindFramebuffer(h.READ_FRAMEBUFFER,null),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(H3)if(G.isDataTexture||G.isData3DTexture)h.texSubImage3D(X0,J0,V0,o0,F3,S0,$0,Y0,O3,o3,Z3.data);else if(k.isCompressedArrayTexture)h.compressedTexSubImage3D(X0,J0,V0,o0,F3,S0,$0,Y0,O3,Z3.data);else h.texSubImage3D(X0,J0,V0,o0,F3,S0,$0,Y0,O3,o3,Z3);else if(G.isDataTexture)h.texSubImage2D(h.TEXTURE_2D,J0,V0,o0,S0,$0,O3,o3,Z3.data);else if(G.isCompressedTexture)h.compressedTexSubImage2D(h.TEXTURE_2D,J0,V0,o0,Z3.width,Z3.height,O3,Z3.data);else h.texSubImage2D(h.TEXTURE_2D,J0,V0,o0,S0,$0,O3,o3,Z3);if(R0.pixelStorei(h.UNPACK_ROW_LENGTH,EN),R0.pixelStorei(h.UNPACK_IMAGE_HEIGHT,a0),R0.pixelStorei(h.UNPACK_SKIP_PIXELS,VN),R0.pixelStorei(h.UNPACK_SKIP_ROWS,cN),R0.pixelStorei(h.UNPACK_SKIP_IMAGES,Y1),J0===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0)h.generateMipmap(X0);R0.unbindTexture()},this.initRenderTarget=function(G){if(B0.get(G).__webglFramebuffer===void 0)d0.setupRenderTarget(G)},this.initTexture=function(G){if(G.isCubeTexture)d0.setTextureCube(G,0);else if(G.isData3DTexture)d0.setTexture3D(G,0);else if(G.isDataArrayTexture||G.isCompressedArrayTexture)d0.setTexture2DArray(G,0);else d0.setTexture2D(G,0);R0.unbindTexture()},this.resetState=function(){l=0,r=0,d=null,R0.reset(),D0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return l3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(N){this._outputColorSpace=N;let E=this.getContext();E.drawingBufferColorSpace=T0._getDrawingBufferColorSpace(N),E.unpackColorSpace=T0._getUnpackColorSpace()}}var hD={type:"change"},lO={type:"start"},jD={type:"end"},wH=new $N,dD=new ON,$$=Math.cos(70*i1.DEG2RAD),x3=new z,RN=2*Math.PI,e0={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uO=0.000001;class iO extends CH{constructor(N,E=null){super(N,E);if(this.state=e0.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:d1.ROTATE,MIDDLE:d1.DOLLY,RIGHT:d1.PAN},this.touches={ONE:j1.ROTATE,TWO:j1.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new v3,this._lastTargetPosition=new z,this._quat=new v3().setFromUnitVectors(N.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new N9,this._sphericalDelta=new N9,this._scale=1,this._panOffset=new z,this._rotateStart=new Q0,this._rotateEnd=new Q0,this._rotateDelta=new Q0,this._panStart=new Q0,this._panEnd=new Q0,this._panDelta=new Q0,this._dollyStart=new Q0,this._dollyEnd=new Q0,this._dollyDelta=new Q0,this._dollyDirection=new z,this._mouse=new Q0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Y$.bind(this),this._onPointerDown=J$.bind(this),this._onPointerUp=Q$.bind(this),this._onContextMenu=C$.bind(this),this._onMouseWheel=X$.bind(this),this._onKeyDown=P$.bind(this),this._onTouchStart=G$.bind(this),this._onTouchMove=K$.bind(this),this._onMouseDown=R$.bind(this),this._onMouseMove=M$.bind(this),this._interceptControlDown=S$.bind(this),this._interceptControlUp=V$.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(N){if(this._cursorStyle=N,N==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(N){super.connect(N),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=e0.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let N=this.domElement.getRootNode();N.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),N.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(N){N.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=N}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hD),this.update(),this.state=e0.NONE}pan(N,E){this._pan(N,E),this.update()}dollyIn(N){this._dollyIn(N),this.update()}dollyOut(N){this._dollyOut(N),this.update()}rotateLeft(N){this._rotateLeft(N),this.update()}rotateUp(N){this._rotateUp(N),this.update()}update(N=null){let E=this.object.position;if(x3.copy(E).sub(this.target),x3.applyQuaternion(this._quat),this._spherical.setFromVector3(x3),this.autoRotate&&this.state===e0.NONE)this._rotateLeft(this._getAutoRotationAngle(N));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let U=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(U)&&isFinite(H)){if(U<-Math.PI)U+=RN;else if(U>Math.PI)U-=RN;if(H<-Math.PI)H+=RN;else if(H>Math.PI)H-=RN;if(U<=H)this._spherical.theta=Math.max(U,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(U+H)/2?Math.max(U,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let O=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let L=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),O=L!=this._spherical.radius}if(x3.setFromSpherical(this._spherical),x3.applyQuaternion(this._quatInverse),E.copy(this.target).add(x3),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let L=null;if(this.object.isPerspectiveCamera){let I=x3.length();L=this._clampDistance(I*this._scale);let D=I-L;this.object.position.addScaledVector(this._dollyDirection,D),this.object.updateMatrixWorld(),O=!!D}else if(this.object.isOrthographicCamera){let I=new z(this._mouse.x,this._mouse.y,0);I.unproject(this.object);let D=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),O=D!==this.object.zoom;let f=new z(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(I),this.object.updateMatrixWorld(),L=x3.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(L!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(L).add(this.object.position);else if(wH.origin.copy(this.object.position),wH.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wH.direction))<$$)this.object.lookAt(this.target);else dD.setFromNormalAndCoplanarPoint(this.object.up,this.target),wH.intersectPlane(dD,this.target)}else if(this.object.isOrthographicCamera){let L=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),L!==this.object.zoom)this.object.updateProjectionMatrix(),O=!0}if(this._scale=1,this._performCursorZoom=!1,O||this._lastPosition.distanceToSquared(this.object.position)>uO||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uO||this._lastTargetPosition.distanceToSquared(this.target)>uO)return this.dispatchEvent(hD),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(N){if(N!==null)return RN/60*this.autoRotateSpeed*N;else return RN/60/60*this.autoRotateSpeed}_getZoomScale(N){let E=Math.abs(N*0.01);return Math.pow(0.95,this.zoomSpeed*E)}_rotateLeft(N){this._sphericalDelta.theta-=N}_rotateUp(N){this._sphericalDelta.phi-=N}_panLeft(N,E){x3.setFromMatrixColumn(E,0),x3.multiplyScalar(-N),this._panOffset.add(x3)}_panUp(N,E){if(this.screenSpacePanning===!0)x3.setFromMatrixColumn(E,1);else x3.setFromMatrixColumn(E,0),x3.crossVectors(this.object.up,x3);x3.multiplyScalar(N),this._panOffset.add(x3)}_pan(N,E){let U=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;x3.copy(H).sub(this.target);let O=x3.length();O*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*N*O/U.clientHeight,this.object.matrix),this._panUp(2*E*O/U.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(N*(this.object.right-this.object.left)/this.object.zoom/U.clientWidth,this.object.matrix),this._panUp(E*(this.object.top-this.object.bottom)/this.object.zoom/U.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(N){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=N;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(N){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=N;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(N,E){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let U=this.domElement.getBoundingClientRect(),H=N-U.left,O=E-U.top,L=U.width,I=U.height;this._mouse.x=H/L*2-1,this._mouse.y=-(O/I)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(N){return Math.max(this.minDistance,Math.min(this.maxDistance,N))}_handleMouseDownRotate(N){this._rotateStart.set(N.clientX,N.clientY)}_handleMouseDownDolly(N){this._updateZoomParameters(N.clientX,N.clientX),this._dollyStart.set(N.clientX,N.clientY)}_handleMouseDownPan(N){this._panStart.set(N.clientX,N.clientY)}_handleMouseMoveRotate(N){this._rotateEnd.set(N.clientX,N.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let E=this.domElement;this._rotateLeft(RN*this._rotateDelta.x/E.clientHeight),this._rotateUp(RN*this._rotateDelta.y/E.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(N){if(this._dollyEnd.set(N.clientX,N.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(N){this._panEnd.set(N.clientX,N.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(N){if(this._updateZoomParameters(N.clientX,N.clientY),N.deltaY<0)this._dollyIn(this._getZoomScale(N.deltaY));else if(N.deltaY>0)this._dollyOut(this._getZoomScale(N.deltaY));this.update()}_handleKeyDown(N){let E=!1;switch(N.code){case this.keys.UP:if(N.ctrlKey||N.metaKey||N.shiftKey){if(this.enableRotate)this._rotateUp(RN*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);E=!0;break;case this.keys.BOTTOM:if(N.ctrlKey||N.metaKey||N.shiftKey){if(this.enableRotate)this._rotateUp(-RN*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);E=!0;break;case this.keys.LEFT:if(N.ctrlKey||N.metaKey||N.shiftKey){if(this.enableRotate)this._rotateLeft(RN*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);E=!0;break;case this.keys.RIGHT:if(N.ctrlKey||N.metaKey||N.shiftKey){if(this.enableRotate)this._rotateLeft(-RN*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);E=!0;break}if(E)N.preventDefault(),this.update()}_handleTouchStartRotate(N){if(this._pointers.length===1)this._rotateStart.set(N.pageX,N.pageY);else{let E=this._getSecondPointerPosition(N),U=0.5*(N.pageX+E.x),H=0.5*(N.pageY+E.y);this._rotateStart.set(U,H)}}_handleTouchStartPan(N){if(this._pointers.length===1)this._panStart.set(N.pageX,N.pageY);else{let E=this._getSecondPointerPosition(N),U=0.5*(N.pageX+E.x),H=0.5*(N.pageY+E.y);this._panStart.set(U,H)}}_handleTouchStartDolly(N){let E=this._getSecondPointerPosition(N),U=N.pageX-E.x,H=N.pageY-E.y,O=Math.sqrt(U*U+H*H);this._dollyStart.set(0,O)}_handleTouchStartDollyPan(N){if(this.enableZoom)this._handleTouchStartDolly(N);if(this.enablePan)this._handleTouchStartPan(N)}_handleTouchStartDollyRotate(N){if(this.enableZoom)this._handleTouchStartDolly(N);if(this.enableRotate)this._handleTouchStartRotate(N)}_handleTouchMoveRotate(N){if(this._pointers.length==1)this._rotateEnd.set(N.pageX,N.pageY);else{let U=this._getSecondPointerPosition(N),H=0.5*(N.pageX+U.x),O=0.5*(N.pageY+U.y);this._rotateEnd.set(H,O)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let E=this.domElement;this._rotateLeft(RN*this._rotateDelta.x/E.clientHeight),this._rotateUp(RN*this._rotateDelta.y/E.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(N){if(this._pointers.length===1)this._panEnd.set(N.pageX,N.pageY);else{let E=this._getSecondPointerPosition(N),U=0.5*(N.pageX+E.x),H=0.5*(N.pageY+E.y);this._panEnd.set(U,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(N){let E=this._getSecondPointerPosition(N),U=N.pageX-E.x,H=N.pageY-E.y,O=Math.sqrt(U*U+H*H);this._dollyEnd.set(0,O),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let L=(N.pageX+E.x)*0.5,I=(N.pageY+E.y)*0.5;this._updateZoomParameters(L,I)}_handleTouchMoveDollyPan(N){if(this.enableZoom)this._handleTouchMoveDolly(N);if(this.enablePan)this._handleTouchMovePan(N)}_handleTouchMoveDollyRotate(N){if(this.enableZoom)this._handleTouchMoveDolly(N);if(this.enableRotate)this._handleTouchMoveRotate(N)}_addPointer(N){this._pointers.push(N.pointerId)}_removePointer(N){delete this._pointerPositions[N.pointerId];for(let E=0;E<this._pointers.length;E++)if(this._pointers[E]==N.pointerId){this._pointers.splice(E,1);return}}_isTrackingPointer(N){for(let E=0;E<this._pointers.length;E++)if(this._pointers[E]==N.pointerId)return!0;return!1}_trackPointer(N){let E=this._pointerPositions[N.pointerId];if(E===void 0)E=new Q0,this._pointerPositions[N.pointerId]=E;E.set(N.pageX,N.pageY)}_getSecondPointerPosition(N){let E=N.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[E]}_customWheelEvent(N){let E=N.deltaMode,U={clientX:N.clientX,clientY:N.clientY,deltaY:N.deltaY};switch(E){case 1:U.deltaY*=16;break;case 2:U.deltaY*=100;break}if(N.ctrlKey&&!this._controlActive)U.deltaY*=10;return U}}function J$(N){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(N.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(N))return;if(this._addPointer(N),N.pointerType==="touch")this._onTouchStart(N);else this._onMouseDown(N);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Y$(N){if(this.enabled===!1)return;if(N.pointerType==="touch")this._onTouchMove(N);else this._onMouseMove(N)}function Q$(N){switch(this._removePointer(N),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(N.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jD),this.state=e0.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let E=this._pointers[0],U=this._pointerPositions[E];this._onTouchStart({pointerId:E,pageX:U.x,pageY:U.y});break}}function R$(N){let E;switch(N.button){case 0:E=this.mouseButtons.LEFT;break;case 1:E=this.mouseButtons.MIDDLE;break;case 2:E=this.mouseButtons.RIGHT;break;default:E=-1}switch(E){case d1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(N),this.state=e0.DOLLY;break;case d1.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(N),this.state=e0.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(N),this.state=e0.ROTATE}break;case d1.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(N),this.state=e0.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(N),this.state=e0.PAN}break;default:this.state=e0.NONE}if(this.state!==e0.NONE)this.dispatchEvent(lO)}function M$(N){switch(this.state){case e0.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(N);break;case e0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(N);break;case e0.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(N);break}}function X$(N){if(this.enabled===!1||this.enableZoom===!1||this.state!==e0.NONE)return;N.preventDefault(),this.dispatchEvent(lO),this._handleMouseWheel(this._customWheelEvent(N)),this.dispatchEvent(jD)}function P$(N){if(this.enabled===!1)return;this._handleKeyDown(N)}function G$(N){switch(this._trackPointer(N),this._pointers.length){case 1:switch(this.touches.ONE){case j1.ROTATE:if(this.enableRotate===!1){this.state=e0.NONE;break}this._handleTouchStartRotate(N),this.state=e0.TOUCH_ROTATE;break;case j1.PAN:if(this.enablePan===!1){this.state=e0.NONE;break}this._handleTouchStartPan(N),this.state=e0.TOUCH_PAN;break;default:this.state=e0.NONE}break;case 2:switch(this.touches.TWO){case j1.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(N),this.state=e0.TOUCH_DOLLY_PAN;break;case j1.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(N),this.state=e0.TOUCH_DOLLY_ROTATE;break;default:this.state=e0.NONE}break;default:this.state=e0.NONE}if(this.state!==e0.NONE)this.dispatchEvent(lO)}function K$(N){switch(this._trackPointer(N),this.state){case e0.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(N),this.update();break;case e0.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(N),this.update();break;case e0.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(N),this.update();break;case e0.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(N),this.update();break;default:this.state=e0.NONE}}function C$(N){if(this.enabled===!1)return;N.preventDefault()}function S$(N){if(N.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function V$(N){if(N.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function nO(N,E){if(E===d8)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),N;if(E===hU||E===z9){let U=N.getIndex();if(U===null){let L=[],I=N.getAttribute("position");if(I!==void 0){for(let D=0;D<I.count;D++)L.push(D);N.setIndex(L),U=N.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),N}let H=U.count-2,O=[];if(E===hU)for(let L=1;L<=H;L++)O.push(U.getX(0)),O.push(U.getX(L)),O.push(U.getX(L+1));else for(let L=0;L<H;L++)if(L%2===0)O.push(U.getX(L)),O.push(U.getX(L+1)),O.push(U.getX(L+2));else O.push(U.getX(L+2)),O.push(U.getX(L+1)),O.push(U.getX(L));if(O.length/3!==H)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return N.setIndex(O),N.clearGroups(),N}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",E),N}function xD(N){let E=new Map,U=new Map,H=N.clone();return yD(N,H,function(O,L){E.set(L,O),U.set(O,L)}),H.traverse(function(O){if(!O.isSkinnedMesh)return;let L=O,I=E.get(O),D=I.skeleton.bones;L.skeleton=I.skeleton.clone(),L.bindMatrix.copy(I.bindMatrix),L.skeleton.bones=D.map(function(f){return U.get(f)}),L.bind(L.skeleton,L.bindMatrix)}),H}function yD(N,E,U){U(N,E);for(let H=0;H<N.children.length;H++)yD(N.children[H],E.children[H],U)}class eO extends SN{constructor(N){super(N);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(E){return new nD(E)}),this.register(function(E){return new mD(E)}),this.register(function(E){return new oD(E)}),this.register(function(E){return new Hf(E)}),this.register(function(E){return new Of(E)}),this.register(function(E){return new Lf(E)}),this.register(function(E){return new aD(E)}),this.register(function(E){return new tD(E)}),this.register(function(E){return new rD(E)}),this.register(function(E){return new eD(E)}),this.register(function(E){return new iD(E)}),this.register(function(E){return new Nf(E)}),this.register(function(E){return new sD(E)}),this.register(function(E){return new Uf(E)}),this.register(function(E){return new Ef(E)}),this.register(function(E){return new uD(E)}),this.register(function(E){return new aO(E,g0.EXT_MESHOPT_COMPRESSION)}),this.register(function(E){return new aO(E,g0.KHR_MESHOPT_COMPRESSION)}),this.register(function(E){return new If(E)})}load(N,E,U,H){let O=this,L;if(this.resourcePath!=="")L=this.resourcePath;else if(this.path!==""){let f=k1.extractUrlBase(N);L=k1.resolveURL(f,this.path)}else L=k1.extractUrlBase(N);this.manager.itemStart(N);let I=function(f){if(H)H(f);else console.error(f);O.manager.itemError(N),O.manager.itemEnd(N)},D=new rU(this.manager);D.setPath(this.path),D.setResponseType("arraybuffer"),D.setRequestHeader(this.requestHeader),D.setWithCredentials(this.withCredentials),D.load(N,function(f){try{O.parse(f,L,function(W){E(W),O.manager.itemEnd(N)},I)}catch(W){I(W)}},U,I)}setDRACOLoader(N){return this.dracoLoader=N,this}setKTX2Loader(N){return this.ktx2Loader=N,this}setMeshoptDecoder(N){return this.meshoptDecoder=N,this}register(N){if(this.pluginCallbacks.indexOf(N)===-1)this.pluginCallbacks.push(N);return this}unregister(N){if(this.pluginCallbacks.indexOf(N)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(N),1);return this}parse(N,E,U,H){let O,L={},I={},D=new TextDecoder;if(typeof N==="string")O=JSON.parse(N);else if(N instanceof ArrayBuffer)if(D.decode(new Uint8Array(N,0,4))===Df){try{L[g0.KHR_BINARY_GLTF]=new ff(N)}catch(Z){if(H)H(Z);return}O=JSON.parse(L[g0.KHR_BINARY_GLTF].content)}else O=JSON.parse(D.decode(N));else O=N;if(O.asset===void 0||O.asset.version[0]<2){if(H)H(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let f=new Yf(O,{path:E||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let W=0;W<this.pluginCallbacks.length;W++){let Z=this.pluginCallbacks[W](f);if(!Z.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");I[Z.name]=Z,L[Z.name]=!0}if(O.extensionsUsed)for(let W=0;W<O.extensionsUsed.length;++W){let Z=O.extensionsUsed[W],J=O.extensionsRequired||[];switch(Z){case g0.KHR_MATERIALS_UNLIT:L[Z]=new lD;break;case g0.KHR_DRACO_MESH_COMPRESSION:L[Z]=new Wf(O,this.dracoLoader);break;case g0.KHR_TEXTURE_TRANSFORM:L[Z]=new Zf;break;case g0.KHR_MESH_QUANTIZATION:L[Z]=new $f;break;default:if(J.indexOf(Z)>=0&&I[Z]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+Z+'".')}}f.setExtensions(L),f.setPlugins(I),f.parse(U,H)}parseAsync(N,E){let U=this;return new Promise(function(H,O){U.parse(N,E,H,O)})}}function q$(){let N={};return{get:function(E){return N[E]},add:function(E,U){N[E]=U},remove:function(E){delete N[E]},removeAll:function(){N={}}}}function R3(N,E,U){let H=N.json.materials[E];if(H.extensions&&H.extensions[U])return H.extensions[U];return null}var g0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class uD{constructor(N){this.parser=N,this.name=g0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let N=this.parser,E=this.parser.json.nodes||[];for(let U=0,H=E.length;U<H;U++){let O=E[U];if(O.extensions&&O.extensions[this.name]&&O.extensions[this.name].light!==void 0)N._addNodeRef(this.cache,O.extensions[this.name].light)}}_loadLight(N){let E=this.parser,U="light:"+N,H=E.cache.get(U);if(H)return H;let O=E.json,D=((O.extensions&&O.extensions[this.name]||{}).lights||[])[N],f,W=new M0(16777215);if(D.color!==void 0)W.setRGB(D.color[0],D.color[1],D.color[2],u3);let Z=D.range!==void 0?D.range:0;switch(D.type){case"directional":f=new UE(W),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new PH(W),f.distance=Z;break;case"spot":f=new XH(W),f.distance=Z,D.spot=D.spot||{},D.spot.innerConeAngle=D.spot.innerConeAngle!==void 0?D.spot.innerConeAngle:0,D.spot.outerConeAngle=D.spot.outerConeAngle!==void 0?D.spot.outerConeAngle:Math.PI/4,f.angle=D.spot.outerConeAngle,f.penumbra=1-D.spot.innerConeAngle/D.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+D.type)}if(f.position.set(0,0,0),sN(f,D),D.intensity!==void 0)f.intensity=D.intensity;return f.name=E.createUniqueName(D.name||"light_"+N),H=Promise.resolve(f),E.cache.add(U,H),H}getDependency(N,E){if(N!=="light")return;return this._loadLight(E)}createNodeAttachment(N){let E=this,U=this.parser,O=U.json.nodes[N],I=(O.extensions&&O.extensions[this.name]||{}).light;if(I===void 0)return null;return this._loadLight(I).then(function(D){return U._getNodeRef(E.cache,I,D)})}}class lD{constructor(){this.name=g0.KHR_MATERIALS_UNLIT}getMaterialType(){return uN}extendParams(N,E,U){let H=[];N.color=new M0(1,1,1),N.opacity=1;let O=E.pbrMetallicRoughness;if(O){if(Array.isArray(O.baseColorFactor)){let L=O.baseColorFactor;N.color.setRGB(L[0],L[1],L[2],u3),N.opacity=L[3]}if(O.baseColorTexture!==void 0)H.push(U.assignTexture(N,"map",O.baseColorTexture,Y3))}return Promise.all(H)}}class iD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();if(U.emissiveStrength!==void 0)E.emissiveIntensity=U.emissiveStrength;return Promise.resolve()}}class nD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_CLEARCOAT}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(U.clearcoatFactor!==void 0)E.clearcoat=U.clearcoatFactor;if(U.clearcoatTexture!==void 0)H.push(this.parser.assignTexture(E,"clearcoatMap",U.clearcoatTexture));if(U.clearcoatRoughnessFactor!==void 0)E.clearcoatRoughness=U.clearcoatRoughnessFactor;if(U.clearcoatRoughnessTexture!==void 0)H.push(this.parser.assignTexture(E,"clearcoatRoughnessMap",U.clearcoatRoughnessTexture));if(U.clearcoatNormalTexture!==void 0){if(H.push(this.parser.assignTexture(E,"clearcoatNormalMap",U.clearcoatNormalTexture)),U.clearcoatNormalTexture.scale!==void 0){let O=U.clearcoatNormalTexture.scale;E.clearcoatNormalScale=new Q0(O,O)}}return Promise.all(H)}}class mD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(E.diffuseRoughness=U.diffuseRoughnessFactor!==void 0?U.diffuseRoughnessFactor:0,U.diffuseRoughnessTexture!==void 0)H.push(this.parser.assignTexture(E,"diffuseRoughnessMap",U.diffuseRoughnessTexture));return Promise.all(H)}}class oD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_DISPERSION}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();return E.dispersion=U.dispersion!==void 0?U.dispersion:0,Promise.resolve()}}class sD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(U.iridescenceFactor!==void 0)E.iridescence=U.iridescenceFactor;if(U.iridescenceTexture!==void 0)H.push(this.parser.assignTexture(E,"iridescenceMap",U.iridescenceTexture));if(U.iridescenceIor!==void 0)E.iridescenceIOR=U.iridescenceIor;if(E.iridescenceThicknessRange===void 0)E.iridescenceThicknessRange=[100,400];if(U.iridescenceThicknessMinimum!==void 0)E.iridescenceThicknessRange[0]=U.iridescenceThicknessMinimum;if(U.iridescenceThicknessMaximum!==void 0)E.iridescenceThicknessRange[1]=U.iridescenceThicknessMaximum;if(U.iridescenceThicknessTexture!==void 0)H.push(this.parser.assignTexture(E,"iridescenceThicknessMap",U.iridescenceThicknessTexture));return Promise.all(H)}}class aD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_SHEEN}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(E.sheenColor=new M0(0,0,0),E.sheenRoughness=0,E.sheen=1,U.sheenColorFactor!==void 0){let O=U.sheenColorFactor;E.sheenColor.setRGB(O[0],O[1],O[2],u3)}if(U.sheenRoughnessFactor!==void 0)E.sheenRoughness=U.sheenRoughnessFactor;if(U.sheenColorTexture!==void 0)H.push(this.parser.assignTexture(E,"sheenColorMap",U.sheenColorTexture,Y3));if(U.sheenRoughnessTexture!==void 0)H.push(this.parser.assignTexture(E,"sheenRoughnessMap",U.sheenRoughnessTexture));return Promise.all(H)}}class tD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_TRANSMISSION}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(U.transmissionFactor!==void 0)E.transmission=U.transmissionFactor;if(U.transmissionTexture!==void 0)H.push(this.parser.assignTexture(E,"transmissionMap",U.transmissionTexture));return Promise.all(H)}}class rD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_VOLUME}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(E.thickness=U.thicknessFactor!==void 0?U.thicknessFactor:0,U.thicknessTexture!==void 0)H.push(this.parser.assignTexture(E,"thicknessMap",U.thicknessTexture));E.attenuationDistance=U.attenuationDistance||1/0;let O=U.attenuationColor||[1,1,1];return E.attenuationColor=new M0().setRGB(O[0],O[1],O[2],u3),Promise.all(H)}}class eD{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_IOR}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();if(E.ior=U.ior!==void 0?U.ior:1.5,E.ior===0)E.ior=1000;return Promise.resolve()}}class Nf{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_SPECULAR}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(E.specularIntensity=U.specularFactor!==void 0?U.specularFactor:1,U.specularTexture!==void 0)H.push(this.parser.assignTexture(E,"specularIntensityMap",U.specularTexture));let O=U.specularColorFactor||[1,1,1];if(E.specularColor=new M0().setRGB(O[0],O[1],O[2],u3),U.specularColorTexture!==void 0)H.push(this.parser.assignTexture(E,"specularColorMap",U.specularColorTexture,Y3));return Promise.all(H)}}class Ef{constructor(N){this.parser=N,this.name=g0.EXT_MATERIALS_BUMP}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(E.bumpScale=U.bumpFactor!==void 0?U.bumpFactor:1,U.bumpTexture!==void 0)H.push(this.parser.assignTexture(E,"bumpMap",U.bumpTexture));return Promise.all(H)}}class Uf{constructor(N){this.parser=N,this.name=g0.KHR_MATERIALS_ANISOTROPY}getMaterialType(N){return R3(this.parser,N,this.name)!==null?YN:null}extendMaterialParams(N,E){let U=R3(this.parser,N,this.name);if(U===null)return Promise.resolve();let H=[];if(U.anisotropyStrength!==void 0)E.anisotropy=U.anisotropyStrength;if(U.anisotropyRotation!==void 0)E.anisotropyRotation=U.anisotropyRotation;if(U.anisotropyTexture!==void 0)H.push(this.parser.assignTexture(E,"anisotropyMap",U.anisotropyTexture));return Promise.all(H)}}class Hf{constructor(N){this.parser=N,this.name=g0.KHR_TEXTURE_BASISU}loadTexture(N){let E=this.parser,U=E.json,H=U.textures[N];if(!H.extensions||!H.extensions[this.name])return null;let O=H.extensions[this.name],L=E.options.ktx2Loader;if(!L)if(U.extensionsRequired&&U.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return E.loadTextureImage(N,O.source,L)}}class Of{constructor(N){this.parser=N,this.name=g0.EXT_TEXTURE_WEBP}loadTexture(N){let E=this.name,U=this.parser,H=U.json,O=H.textures[N];if(!O.extensions||!O.extensions[E])return null;let L=O.extensions[E],I=H.images[L.source],D=U.textureLoader;if(I.uri){let f=U.options.manager.getHandler(I.uri);if(f!==null)D=f}return U.loadTextureImage(N,L.source,D)}}class Lf{constructor(N){this.parser=N,this.name=g0.EXT_TEXTURE_AVIF}loadTexture(N){let E=this.name,U=this.parser,H=U.json,O=H.textures[N];if(!O.extensions||!O.extensions[E])return null;let L=O.extensions[E],I=H.images[L.source],D=U.textureLoader;if(I.uri){let f=U.options.manager.getHandler(I.uri);if(f!==null)D=f}return U.loadTextureImage(N,L.source,D)}}class aO{constructor(N,E){this.name=E,this.parser=N}loadBufferView(N){let E=this.parser.json,U=E.bufferViews[N];if(U.extensions&&U.extensions[this.name]){let H=U.extensions[this.name],O=this.parser.getDependency("buffer",H.buffer),L=this.parser.options.meshoptDecoder;if(!L||!L.supported)if(E.extensionsRequired&&E.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return O.then(function(I){let D=H.byteOffset||0,f=H.byteLength||0,W=H.count,Z=H.byteStride,J=new Uint8Array(I,D,f);if(L.decodeGltfBufferAsync)return L.decodeGltfBufferAsync(W,Z,J,H.mode,H.filter).then(function($){return $.buffer});else return L.ready.then(function(){let $=new ArrayBuffer(W*Z);return L.decodeGltfBuffer(new Uint8Array($),W,Z,J,H.mode,H.filter),$})})}else return null}}class If{constructor(N){this.name=g0.EXT_MESH_GPU_INSTANCING,this.parser=N}createNodeMesh(N){let E=this.parser.json,U=E.nodes[N];if(!U.extensions||!U.extensions[this.name]||U.mesh===void 0)return null;let H=E.meshes[U.mesh];for(let f of H.primitives)if(f.mode!==_N.TRIANGLES&&f.mode!==_N.TRIANGLE_STRIP&&f.mode!==_N.TRIANGLE_FAN&&f.mode!==void 0)return null;let L=U.extensions[this.name].attributes,I=[],D={};for(let f in L)I.push(this.parser.getDependency("accessor",L[f]).then((W)=>{return D[f]=W,D[f]}));if(I.length<1)return null;return I.push(this.parser.createNodeMesh(N)),Promise.all(I).then((f)=>{let W=f.pop(),Z=W.isGroup?W.children:[W],J=f[0].count,$=[];for(let R of Z){let M=new C0,C=new z,Y=new v3,Q=new z(1,1,1),w=new r9(R.geometry,R.material,J);for(let K=0;K<J;K++){if(D.TRANSLATION)C.fromBufferAttribute(D.TRANSLATION,K);if(D.ROTATION)Y.fromBufferAttribute(D.ROTATION,K);if(D.SCALE)Q.fromBufferAttribute(D.SCALE,K);w.setMatrixAt(K,M.compose(C,Y,Q))}let B=null;for(let K in D)if(K==="_COLOR_0"){let q=D[K];w.instanceColor=new D1(q.array,q.itemSize,q.normalized)}else if(K!=="TRANSLATION"&&K!=="ROTATION"&&K!=="SCALE"){if(B===null){let F=w.geometry;B=new C3,B.name=F.name;for(let _ in F.attributes)B.setAttribute(_,F.attributes[_]);for(let _ in F.morphAttributes)B.morphAttributes[_]=F.morphAttributes[_];if(F.index!==null)B.setIndex(F.index);B.morphTargetsRelative=F.morphTargetsRelative;for(let _ of F.groups)B.addGroup(_.start,_.count,_.materialIndex);if(F.boundingBox!==null)B.boundingBox=F.boundingBox.clone();if(F.boundingSphere!==null)B.boundingSphere=F.boundingSphere.clone();B.drawRange.start=F.drawRange.start,B.drawRange.count=F.drawRange.count,B.userData=Object.assign({},F.userData),w.geometry=B}let q=D[K];B.setAttribute(K,new D1(q.array,q.itemSize,q.normalized))}p0.prototype.copy.call(w,R),this.parser.assignFinalMaterial(w),$.push(w)}if(W.isGroup)return W.clear(),W.add(...$),W;return $[0]})}}var Df="glTF",L9=12,bD={JSON:1313821514,BIN:5130562};class ff{constructor(N){this.name=g0.KHR_BINARY_GLTF,this.content=null,this.body=null;let E=new DataView(N,0,L9),U=new TextDecoder;if(this.header={magic:U.decode(new Uint8Array(N.slice(0,4))),version:E.getUint32(4,!0),length:E.getUint32(8,!0)},this.header.magic!==Df)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let H=this.header.length-L9,O=new DataView(N,L9),L=0;while(L<H){let I=O.getUint32(L,!0);L+=4;let D=O.getUint32(L,!0);if(L+=4,D===bD.JSON){let f=new Uint8Array(N,L9+L,I);this.content=U.decode(f)}else if(D===bD.BIN){let f=L9+L;this.body=N.slice(f,f+I)}L+=I}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Wf{constructor(N,E){if(!E)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=g0.KHR_DRACO_MESH_COMPRESSION,this.json=N,this.dracoLoader=E,this.dracoLoader.preload()}decodePrimitive(N,E){let U=this.json,H=this.dracoLoader,O=N.extensions[this.name].bufferView,L=N.extensions[this.name].attributes,I={},D={},f={};for(let W in L){let Z=tO[W]||W.toLowerCase();I[Z]=L[W]}for(let W in N.attributes){let Z=tO[W]||W.toLowerCase();if(L[W]!==void 0){let J=U.accessors[N.attributes[W]],$=sE[J.componentType];f[Z]=$.name,D[Z]=J.normalized===!0}}return E.getDependency("bufferView",O).then(function(W){return new Promise(function(Z,J){H.decodeDracoFile(W,function($){for(let R in $.attributes){let M=$.attributes[R],C=D[R];if(C!==void 0)M.normalized=C}Z($)},I,f,u3,J)})})}}class Zf{constructor(){this.name=g0.KHR_TEXTURE_TRANSFORM}extendTexture(N,E){if((E.texCoord===void 0||E.texCoord===N.channel)&&E.offset===void 0&&E.rotation===void 0&&E.scale===void 0)return N;if(N=N.clone(),E.texCoord!==void 0)N.channel=E.texCoord;if(E.offset!==void 0)N.offset.fromArray(E.offset);if(E.rotation!==void 0)N.rotation=E.rotation;if(E.scale!==void 0)N.repeat.fromArray(E.scale);if(E.rotation!==void 0){let U=Math.cos(N.rotation),H=Math.sin(N.rotation);N.matrix.set(N.repeat.x*U,N.repeat.y*H,N.offset.x,-N.repeat.x*H,N.repeat.y*U,N.offset.y,0,0,1),N.matrixAutoUpdate=!1}return N.needsUpdate=!0,N}}class $f{constructor(){this.name=g0.KHR_MESH_QUANTIZATION}}class N8 extends QN{constructor(N,E,U,H){super(N,E,U,H)}copySampleValue_(N){let E=this.resultBuffer,U=this.sampleValues,H=this.valueSize,O=N*H*3+H;for(let L=0;L!==H;L++)E[L]=U[O+L];return E}interpolate_(N,E,U,H){let O=this.resultBuffer,L=this.sampleValues,I=this.valueSize,D=I*2,f=I*3,W=H-E,Z=(U-E)/W,J=Z*Z,$=J*Z,R=N*f,M=R-f,C=-2*$+3*J,Y=$-J,Q=1-C,w=Y-J+Z;for(let B=0;B!==I;B++){let K=L[M+B+I],q=L[M+B+D]*W,F=L[R+B+I],_=L[R+B]*W;O[B]=Q*K+w*q+C*F+Y*_}return O}}var F$=new v3;class Jf extends N8{interpolate_(N,E,U,H){let O=super.interpolate_(N,E,U,H);return F$.fromArray(O).normalize().toArray(O),O}}var _N={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sE={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cD={9728:L3,9729:$3,9984:K9,9985:WE,9986:b1,9987:a3},pD={33071:s3,33648:y1,10497:aN},mO={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tO={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},T1={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v$={CUBICSPLINE:void 0,LINEAR:g1,STEP:eN},oO={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w$(N){if(N.DefaultMaterial===void 0)N.DefaultMaterial=new NE({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:WN});return N.DefaultMaterial}function LE(N,E,U){for(let H in U.extensions)if(N[H]===void 0)E.userData.gltfExtensions=E.userData.gltfExtensions||{},E.userData.gltfExtensions[H]=U.extensions[H]}function sN(N,E){if(E.extras!==void 0)if(typeof E.extras==="object")Object.assign(N.userData,E.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+E.extras)}function z$(N,E,U){let H=!1,O=!1,L=!1;for(let W=0,Z=E.length;W<Z;W++){let J=E[W];if(J.POSITION!==void 0)H=!0;if(J.NORMAL!==void 0)O=!0;if(J.COLOR_0!==void 0)L=!0;if(H&&O&&L)break}if(!H&&!O&&!L)return Promise.resolve(N);let I=[],D=[],f=[];for(let W=0,Z=E.length;W<Z;W++){let J=E[W];if(H){let $=J.POSITION!==void 0?U.getDependency("accessor",J.POSITION):N.attributes.position;I.push($)}if(O){let $=J.NORMAL!==void 0?U.getDependency("accessor",J.NORMAL):N.attributes.normal;D.push($)}if(L){let $=J.COLOR_0!==void 0?U.getDependency("accessor",J.COLOR_0):N.attributes.color;f.push($)}}return Promise.all([Promise.all(I),Promise.all(D),Promise.all(f)]).then(function(W){let Z=W[0],J=W[1],$=W[2];if(H)N.morphAttributes.position=Z;if(O)N.morphAttributes.normal=J;if(L)N.morphAttributes.color=$;return N.morphTargetsRelative=!0,N})}function B$(N,E){if(N.updateMorphTargets(),E.weights!==void 0)for(let U=0,H=E.weights.length;U<H;U++)N.morphTargetInfluences[U]=E.weights[U];if(E.extras&&Array.isArray(E.extras.targetNames)){let U=E.extras.targetNames;if(N.morphTargetInfluences.length===U.length){N.morphTargetDictionary={};for(let H=0,O=U.length;H<O;H++)N.morphTargetDictionary[U[H]]=H}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _$(N){let E,U=N.extensions&&N.extensions[g0.KHR_DRACO_MESH_COMPRESSION];if(U)E="draco:"+U.bufferView+":"+U.indices+":"+sO(U.attributes);else E=N.indices+":"+sO(N.attributes)+":"+N.mode;if(N.targets!==void 0)for(let H=0,O=N.targets.length;H<O;H++)E+=":"+sO(N.targets[H]);return E}function sO(N){let E="",U=Object.keys(N).sort();for(let H=0,O=U.length;H<O;H++)E+=U[H]+":"+N[U[H]]+";";return E}function rO(N){switch(N){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A$(N){if(N.search(/\.jpe?g($|\?)/i)>0||N.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(N.search(/\.webp($|\?)/i)>0||N.search(/^data\:image\/webp/)===0)return"image/webp";if(N.search(/\.ktx2($|\?)/i)>0||N.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var k$=new C0;class Yf{constructor(N={},E={}){this.json=N,this.extensions={},this.plugins={},this.options=E,this.cache=new q$,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let U=!1,H=-1,O=!1,L=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let I=navigator.userAgent;U=/^((?!chrome|android).)*safari/i.test(I)===!0;let D=I.match(/Version\/(\d+)/);H=U&&D?parseInt(D[1],10):-1,O=I.indexOf("Firefox")>-1,L=O?I.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||U&&H<17||O&&L<98)this.textureLoader=new YH(this.options.manager);else this.textureLoader=new GH(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rU(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(N){this.extensions=N}setPlugins(N){this.plugins=N}parse(N,E){let U=this,H=this.json,O=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(L){return L._markDefs&&L._markDefs()}),Promise.all(this._invokeAll(function(L){return L.beforeRoot&&L.beforeRoot()})).then(function(){return Promise.all([U.getDependencies("scene"),U.getDependencies("animation"),U.getDependencies("camera")])}).then(function(L){let I={scene:L[0][H.scene||0],scenes:L[0],animations:L[1],cameras:L[2],asset:H.asset,parser:U,userData:{}};return LE(O,I,H),sN(I,H),Promise.all(U._invokeAll(function(D){return D.afterRoot&&D.afterRoot(I)})).then(function(){for(let D of I.scenes)D.updateMatrixWorld();N(I)})}).catch(E)}_markDefs(){let N=this.json.nodes||[],E=this.json.skins||[],U=this.json.meshes||[];for(let H=0,O=E.length;H<O;H++){let L=E[H].joints;for(let I=0,D=L.length;I<D;I++)N[L[I]].isBone=!0}for(let H=0,O=N.length;H<O;H++){let L=N[H];if(L.mesh!==void 0){if(this._addNodeRef(this.meshCache,L.mesh),L.skin!==void 0)U[L.mesh].isSkinnedMesh=!0}if(L.camera!==void 0)this._addNodeRef(this.cameraCache,L.camera)}}_addNodeRef(N,E){if(E===void 0)return;if(N.refs[E]===void 0)N.refs[E]=N.uses[E]=0;N.refs[E]++}_getNodeRef(N,E,U){if(N.refs[E]<=1)return U;let H=U.clone(),O=(L,I)=>{let D=this.associations.get(L);if(D!=null)this.associations.set(I,D);for(let[f,W]of L.children.entries())O(W,I.children[f])};return O(U,H),H.name+="_instance_"+N.uses[E]++,H}_invokeOne(N){let E=Object.values(this.plugins);E.push(this);for(let U=0;U<E.length;U++){let H=N(E[U]);if(H)return H}return null}_invokeAll(N){let E=Object.values(this.plugins);E.unshift(this);let U=[];for(let H=0;H<E.length;H++){let O=N(E[H]);if(O)U.push(O)}return U}getDependency(N,E){let U=N+":"+E,H=this.cache.get(U);if(!H){switch(N){case"scene":H=this.loadScene(E);break;case"node":H=this._invokeOne(function(O){return O.loadNode&&O.loadNode(E)});break;case"mesh":H=this._invokeOne(function(O){return O.loadMesh&&O.loadMesh(E)});break;case"accessor":H=this.loadAccessor(E);break;case"bufferView":H=this._invokeOne(function(O){return O.loadBufferView&&O.loadBufferView(E)});break;case"buffer":H=this.loadBuffer(E);break;case"material":H=this._invokeOne(function(O){return O.loadMaterial&&O.loadMaterial(E)});break;case"texture":H=this._invokeOne(function(O){return O.loadTexture&&O.loadTexture(E)});break;case"skin":H=this.loadSkin(E);break;case"animation":H=this._invokeOne(function(O){return O.loadAnimation&&O.loadAnimation(E)});break;case"camera":H=this.loadCamera(E);break;default:if(H=this._invokeOne(function(O){return O!=this&&O.getDependency&&O.getDependency(N,E)}),!H)throw Error("Unknown type: "+N);break}this.cache.add(U,H)}return H}getDependencies(N){let E=this.cache.get(N);if(!E){let U=this,H=this.json[N+(N==="mesh"?"es":"s")]||[];E=Promise.all(H.map(function(O,L){return U.getDependency(N,L)})),this.cache.add(N,E)}return E}loadBuffer(N){let E=this.json.buffers[N],U=this.fileLoader;if(E.type&&E.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+E.type+" buffer type is not supported.");if(E.uri===void 0&&N===0)return Promise.resolve(this.extensions[g0.KHR_BINARY_GLTF].body);let H=this.options;return new Promise(function(O,L){U.load(k1.resolveURL(E.uri,H.path),O,void 0,function(){L(Error('THREE.GLTFLoader: Failed to load buffer "'+E.uri+'".'))})})}loadBufferView(N){let E=this.json.bufferViews[N];return this.getDependency("buffer",E.buffer).then(function(U){let H=E.byteLength||0,O=E.byteOffset||0;return U.slice(O,O+H)})}loadAccessor(N){let E=this,U=this.json,H=this.json.accessors[N];if(H.bufferView===void 0&&H.sparse===void 0){let L=mO[H.type],I=sE[H.componentType],D=H.normalized===!0,f=new I(H.count*L);return Promise.resolve(new k3(f,L,D))}let O=[];if(H.bufferView!==void 0)O.push(this.getDependency("bufferView",H.bufferView));else O.push(null);if(H.sparse!==void 0)O.push(this.getDependency("bufferView",H.sparse.indices.bufferView)),O.push(this.getDependency("bufferView",H.sparse.values.bufferView));return Promise.all(O).then(function(L){let I=L[0],D=mO[H.type],f=sE[H.componentType],W=f.BYTES_PER_ELEMENT,Z=W*D,J=H.byteOffset||0,$=H.bufferView!==void 0?U.bufferViews[H.bufferView].byteStride:void 0,R=H.normalized===!0,M,C;if($&&$!==Z){let Y=Math.floor(J/$),Q="InterleavedBuffer:"+H.bufferView+":"+H.componentType+":"+Y+":"+H.count,w=E.cache.get(Q);if(!w)M=new f(I,Y*$,H.count*$/W),w=new lU(M,$/W),E.cache.add(Q,w);C=new xE(w,D,J%$/W,R)}else{if(I===null)M=new f(H.count*D);else M=new f(I,J,H.count*D);C=new k3(M,D,R)}if(H.sparse!==void 0){let Y=mO.SCALAR,Q=sE[H.sparse.indices.componentType],w=H.sparse.indices.byteOffset||0,B=H.sparse.values.byteOffset||0,K=new Q(L[1],w,H.sparse.count*Y),q=new f(L[2],B,H.sparse.count*D);if(I!==null)C=new k3(C.array.slice(),C.itemSize,C.normalized);C.normalized=!1;for(let F=0,_=K.length;F<_;F++){let X=K[F];if(C.setX(X,q[F*D]),D>=2)C.setY(X,q[F*D+1]);if(D>=3)C.setZ(X,q[F*D+2]);if(D>=4)C.setW(X,q[F*D+3]);if(D>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}C.normalized=R}return C})}loadTexture(N){let E=this.json,U=this.options,O=E.textures[N].source,L=E.images[O],I=this.textureLoader;if(L.uri){let D=U.manager.getHandler(L.uri);if(D!==null)I=D}return this.loadTextureImage(N,O,I)}loadTextureImage(N,E,U){let H=this,O=this.json,L=O.textures[N],I=O.images[E],D=(I.uri||I.bufferView)+":"+L.sampler;if(this.textureCache[D])return this.textureCache[D];let f=this.loadImageSource(E,U).then(function(W){if(W.flipY=!1,W.name=L.name||I.name||"",W.name===""&&typeof I.uri==="string"&&I.uri.startsWith("data:image/")===!1)W.name=I.uri;let J=(O.samplers||{})[L.sampler]||{};return W.magFilter=cD[J.magFilter]||$3,W.minFilter=cD[J.minFilter]||a3,W.wrapS=pD[J.wrapS]||aN,W.wrapT=pD[J.wrapT]||aN,W.generateMipmaps=!W.isCompressedTexture&&W.minFilter!==L3&&W.minFilter!==$3,H.associations.set(W,{textures:N}),W}).catch(function(){return null});return this.textureCache[D]=f,f}loadImageSource(N,E){let U=this,H=this.json,O=this.options;if(this.sourceCache[N]!==void 0)return this.sourceCache[N].then((Z)=>Z.clone());let L=H.images[N],I=self.URL||self.webkitURL,D=L.uri||"",f=!1;if(L.bufferView!==void 0)D=U.getDependency("bufferView",L.bufferView).then(function(Z){f=!0;let J=new Blob([Z],{type:L.mimeType});return D=I.createObjectURL(J),D});else if(L.uri===void 0)throw Error("THREE.GLTFLoader: Image "+N+" is missing URI and bufferView");let W=Promise.resolve(D).then(function(Z){return new Promise(function(J,$){let R=J;if(E.isImageBitmapLoader===!0)R=function(M){let C=new E3(M);C.needsUpdate=!0,J(C)};E.load(k1.resolveURL(Z,O.path),R,void 0,$)})}).then(function(Z){if(f===!0)I.revokeObjectURL(D);return sN(Z,L),Z.userData.mimeType=L.mimeType||A$(L.uri),Z}).catch(function(Z){throw console.error("THREE.GLTFLoader: Couldn't load texture",D),Z});return this.sourceCache[N]=W,W}assignTexture(N,E,U,H){let O=this;return this.getDependency("texture",U.index).then(function(L){if(!L)return null;if(U.texCoord!==void 0&&U.texCoord>0)L=L.clone(),L.channel=U.texCoord;if(O.extensions[g0.KHR_TEXTURE_TRANSFORM]){let I=U.extensions!==void 0?U.extensions[g0.KHR_TEXTURE_TRANSFORM]:void 0;if(I){let D=O.associations.get(L);L=O.extensions[g0.KHR_TEXTURE_TRANSFORM].extendTexture(L,I),O.associations.set(L,D)}}if(H!==void 0)L.colorSpace=H;return N[E]=L,L})}assignFinalMaterial(N){let{geometry:E,material:U}=N,H=E.attributes.tangent===void 0,O=E.attributes.color!==void 0,L=E.attributes.normal===void 0;if(N.isPoints){let I="PointsMaterial:"+U.uuid,D=this.cache.get(I);if(!D)D=new pE,B3.prototype.copy.call(D,U),D.color.copy(U.color),D.map=U.map,D.sizeAttenuation=!1,this.cache.add(I,D);U=D}else if(N.isLine){let I="LineBasicMaterial:"+U.uuid,D=this.cache.get(I);if(!D)D=new cE,B3.prototype.copy.call(D,U),D.color.copy(U.color),D.map=U.map,this.cache.add(I,D);U=D}if(H||O||L){let I="ClonedMaterial:"+U.uuid+":";if(H)I+="derivative-tangents:";if(O)I+="vertex-colors:";if(L)I+="flat-shading:";let D=this.cache.get(I);if(!D){if(D=U.clone(),O)D.vertexColors=!0;if(L)D.flatShading=!0;if(H){if(D.normalScale)D.normalScale.y*=-1;if(D.clearcoatNormalScale)D.clearcoatNormalScale.y*=-1}this.cache.add(I,D),this.associations.set(D,this.associations.get(U))}U=D}N.material=U}getMaterialType(){return NE}loadMaterial(N){let E=this,U=this.json,H=this.extensions,O=U.materials[N],L,I={},D=O.extensions||{},f=[];if(D[g0.KHR_MATERIALS_UNLIT]){let Z=H[g0.KHR_MATERIALS_UNLIT];L=Z.getMaterialType(),f.push(Z.extendParams(I,O,E))}else{let Z=O.pbrMetallicRoughness||{};if(I.color=new M0(1,1,1),I.opacity=1,Array.isArray(Z.baseColorFactor)){let J=Z.baseColorFactor;I.color.setRGB(J[0],J[1],J[2],u3),I.opacity=J[3]}if(Z.baseColorTexture!==void 0)f.push(E.assignTexture(I,"map",Z.baseColorTexture,Y3));if(I.metalness=Z.metallicFactor!==void 0?Z.metallicFactor:1,I.roughness=Z.roughnessFactor!==void 0?Z.roughnessFactor:1,Z.metallicRoughnessTexture!==void 0)f.push(E.assignTexture(I,"metalnessMap",Z.metallicRoughnessTexture)),f.push(E.assignTexture(I,"roughnessMap",Z.metallicRoughnessTexture));L=this._invokeOne(function(J){return J.getMaterialType&&J.getMaterialType(N)}),f.push(Promise.all(this._invokeAll(function(J){return J.extendMaterialParams&&J.extendMaterialParams(N,I)})))}if(O.doubleSided===!0)I.side=UN;let W=O.alphaMode||oO.OPAQUE;if(W===oO.BLEND)I.transparent=!0,I.depthWrite=!1;else if(I.transparent=!1,W===oO.MASK)I.alphaTest=O.alphaCutoff!==void 0?O.alphaCutoff:0.5;if(O.normalTexture!==void 0&&L!==uN){if(f.push(E.assignTexture(I,"normalMap",O.normalTexture)),I.normalScale=new Q0(1,1),O.normalTexture.scale!==void 0){let Z=O.normalTexture.scale;I.normalScale.set(Z,Z)}}if(O.occlusionTexture!==void 0&&L!==uN){if(f.push(E.assignTexture(I,"aoMap",O.occlusionTexture)),O.occlusionTexture.strength!==void 0)I.aoMapIntensity=O.occlusionTexture.strength}if(O.emissiveFactor!==void 0&&L!==uN){let Z=O.emissiveFactor;I.emissive=new M0().setRGB(Z[0],Z[1],Z[2],u3)}if(O.emissiveTexture!==void 0&&L!==uN)f.push(E.assignTexture(I,"emissiveMap",O.emissiveTexture,Y3));return Promise.all(f).then(function(){let Z=new L(I);if(O.name)Z.name=O.name;if(sN(Z,O),E.associations.set(Z,{materials:N}),O.extensions)LE(H,Z,O);return Z})}createUniqueName(N){let E=r0.sanitizeNodeName(N||"");if(E in this.nodeNamesUsed)return E+"_"+ ++this.nodeNamesUsed[E];else return this.nodeNamesUsed[E]=0,E}loadGeometries(N){let E=this,U=this.extensions,H=this.primitiveCache;function O(I){return U[g0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(I,E).then(function(D){return gD(D,I,E)})}let L=[];for(let I=0,D=N.length;I<D;I++){let f=N[I],W=_$(f),Z=H[W];if(Z)L.push(Z.promise);else{let J;if(f.extensions&&f.extensions[g0.KHR_DRACO_MESH_COMPRESSION])J=O(f);else J=gD(new C3,f,E);if(f.mode===_N.TRIANGLE_STRIP)J=J.then(($)=>nO($,z9));else if(f.mode===_N.TRIANGLE_FAN)J=J.then(($)=>nO($,hU));H[W]={primitive:f,promise:J},L.push(J)}}return Promise.all(L)}loadMesh(N){let E=this,U=this.json,H=this.extensions,O=U.meshes[N],L=O.primitives,I=[];for(let D=0,f=L.length;D<f;D++){let W=L[D].material===void 0?w$(this.cache):this.getDependency("material",L[D].material);I.push(W)}return I.push(E.loadGeometries(L)),Promise.all(I).then(async function(D){let f=D.slice(0,D.length-1),W=D[D.length-1],Z=[];for(let $=0,R=W.length;$<R;$++){let M=W[$],C=L[$],Y,Q=f[$];if(C.mode===_N.TRIANGLES||C.mode===_N.TRIANGLE_STRIP||C.mode===_N.TRIANGLE_FAN||C.mode===void 0){let w=O.isSkinnedMesh===!0,B=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");if(w&&B===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(Y=w&&B?new a9(M,Q):new M3(M,Q),Y.isSkinnedMesh===!0)Y.normalizeSkinWeights()}else if(C.mode===_N.LINES)Y=new LH(M,Q);else if(C.mode===_N.LINE_STRIP)Y=new F1(M,Q);else if(C.mode===_N.LINE_LOOP)Y=new IH(M,Q);else if(C.mode===_N.POINTS)Y=new WH(M,Q);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+C.mode);if(Object.keys(Y.geometry.morphAttributes).length>0)B$(Y,O);if(Y.name=E.createUniqueName(O.name||"mesh_"+N),sN(Y,O),C.extensions)LE(H,Y,C);E.assignFinalMaterial(Y),Z.push(Y)}for(let $=0,R=Z.length;$<R;$++)E.associations.set(Z[$],{meshes:N,primitives:$});if(Z.length===1){if(O.extensions)LE(H,Z[0],O);return Z[0]}let J=new jN;if(O.extensions)LE(H,J,O);E.associations.set(J,{meshes:N});for(let $=0,R=Z.length;$<R;$++)J.add(Z[$]);return J})}loadCamera(N){let E,U=this.json.cameras[N],H=U[U.type];if(!H){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(U.type==="perspective")E=new Q3(i1.radToDeg(H.yfov),H.aspectRatio||1,H.znear||1,H.zfar||2000000);else if(U.type==="orthographic")E=new A1(-H.xmag,H.xmag,H.ymag,-H.ymag,H.znear,H.zfar);if(U.name)E.name=this.createUniqueName(U.name);return sN(E,U),Promise.resolve(E)}loadSkin(N){let E=this.json.skins[N],U=[];for(let H=0,O=E.joints.length;H<O;H++)U.push(this._loadNodeShallow(E.joints[H]));if(E.inverseBindMatrices!==void 0)U.push(this.getDependency("accessor",E.inverseBindMatrices));else U.push(null);return Promise.all(U).then(function(H){let O=H.pop(),L=H,I=[],D=[];for(let f=0,W=L.length;f<W;f++){let Z=L[f];if(Z){I.push(Z);let J=new C0;if(O!==null)J.fromArray(O.array,f*16);D.push(J)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',E.joints[f])}return new nU(I,D)})}loadAnimation(N){let E=this.json,U=this,H=E.animations[N],O=H.name?H.name:"animation_"+N,L=[],I=[],D=[],f=[],W=[];for(let Z=0,J=H.channels.length;Z<J;Z++){let $=H.channels[Z],R=H.samplers[$.sampler],M=$.target,C=M.node,Y=H.parameters!==void 0?H.parameters[R.input]:R.input,Q=H.parameters!==void 0?H.parameters[R.output]:R.output;if(M.node===void 0)continue;L.push(this.getDependency("node",C)),I.push(this.getDependency("accessor",Y)),D.push(this.getDependency("accessor",Q)),f.push(R),W.push(M)}return Promise.all([Promise.all(L),Promise.all(I),Promise.all(D),Promise.all(f),Promise.all(W)]).then(function(Z){let J=Z[0],$=Z[1],R=Z[2],M=Z[3],C=Z[4],Y=[];for(let w=0,B=J.length;w<B;w++){let K=J[w],q=$[w],F=R[w],_=M[w],X=C[w];if(K===void 0)continue;if(K.updateMatrix)K.updateMatrix();let S=U._createAnimationTracks(K,q,F,_,X);if(S)for(let p=0;p<S.length;p++)Y.push(S[p])}let Q=new JH(O,void 0,Y);return sN(Q,H),Q})}createNodeMesh(N){let E=this.json,U=this,H=E.nodes[N];if(H.mesh===void 0)return null;return U.getDependency("mesh",H.mesh).then(function(O){let L=U._getNodeRef(U.meshCache,H.mesh,O);if(H.weights!==void 0)L.traverse(function(I){if(!I.isMesh)return;for(let D=0,f=H.weights.length;D<f;D++)I.morphTargetInfluences[D]=H.weights[D]});return L})}loadNode(N){let E=this.json,U=this,H=E.nodes[N],O=U._loadNodeShallow(N),L=[],I=H.children||[];for(let f=0,W=I.length;f<W;f++)L.push(U.getDependency("node",I[f]));let D=H.skin===void 0?Promise.resolve(null):U.getDependency("skin",H.skin);return Promise.all([O,Promise.all(L),D]).then(function(f){let W=f[0],Z=f[1],J=f[2];if(J!==null)W.traverse(function($){if(!$.isSkinnedMesh)return;$.bind(J,k$)});for(let $=0,R=Z.length;$<R;$++)W.add(Z[$]);if(W.userData.pivot!==void 0&&Z.length>0){let $=W.userData.pivot,R=Z[0];W.pivot=new z().fromArray($),W.position.x-=$[0],W.position.y-=$[1],W.position.z-=$[2],R.position.set(0,0,0),delete W.userData.pivot}return W})}_loadNodeShallow(N){let E=this.json,U=this.extensions,H=this;if(this.nodeCache[N]!==void 0)return this.nodeCache[N];let O=E.nodes[N],L=O.name?H.createUniqueName(O.name):"",I=[],D=H._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(N)});if(D)I.push(D);if(O.camera!==void 0)I.push(H.getDependency("camera",O.camera).then(function(f){return H._getNodeRef(H.cameraCache,O.camera,f)}));return H._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(N)}).forEach(function(f){I.push(f)}),this.nodeCache[N]=Promise.all(I).then(function(f){let W;if(O.isBone===!0)W=new yE;else if(f.length>1)W=new jN;else if(f.length===1)W=f[0];else W=new p0;if(W!==f[0])for(let Z=0,J=f.length;Z<J;Z++)W.add(f[Z]);if(O.name)W.userData.name=O.name,W.name=L;if(sN(W,O),O.extensions)LE(U,W,O);if(O.matrix!==void 0){let Z=new C0;Z.fromArray(O.matrix),W.applyMatrix4(Z)}else{if(O.translation!==void 0)W.position.fromArray(O.translation);if(O.rotation!==void 0)W.quaternion.fromArray(O.rotation);if(O.scale!==void 0)W.scale.fromArray(O.scale)}if(!H.associations.has(W))H.associations.set(W,{});else if(O.mesh!==void 0&&H.meshCache.refs[O.mesh]>1){let Z=H.associations.get(W);H.associations.set(W,{...Z})}return H.associations.get(W).nodes=N,W}),this.nodeCache[N]}loadScene(N){let E=this.extensions,U=this.json.scenes[N],H=this,O=new jN;if(U.name)O.name=H.createUniqueName(U.name);if(sN(O,U),U.extensions)LE(E,O,U);let L=U.nodes||[],I=[];for(let D=0,f=L.length;D<f;D++)I.push(H.getDependency("node",L[D]));return Promise.all(I).then(function(D){for(let W=0,Z=D.length;W<Z;W++){let J=D[W];if(J.parent!==null)O.add(xD(J));else O.add(J)}let f=(W)=>{let Z=new Map;for(let[J,$]of H.associations)if(J instanceof B3||J instanceof E3)Z.set(J,$);return W.traverse((J)=>{let $=H.associations.get(J);if($!=null)Z.set(J,$)}),Z};return H.associations=f(O),O})}_createAnimationTracks(N,E,U,H,O){let L=[],I=N.name?N.name:N.uuid,D=[];function f($){if($.morphTargetInfluences)D.push($.name?$.name:$.uuid)}if(T1[O.path]===T1.weights){if(f(N),N.isGroup)N.children.forEach(f)}else D.push(I);let W;switch(T1[O.path]){case T1.weights:W=W1;break;case T1.rotation:W=Z1;break;case T1.translation:case T1.scale:W=B1;break;default:switch(U.itemSize){case 1:W=W1;break;case 2:case 3:default:W=B1;break}break}let Z=H.interpolation!==void 0?v$[H.interpolation]:g1,J=this._getArrayFromAccessor(U);for(let $=0,R=D.length;$<R;$++){let M=new W(D[$]+"."+T1[O.path],E.array,J,Z);if(H.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(M);L.push(M)}return L}_getArrayFromAccessor(N){let E=N.array;if(N.normalized){let U=rO(E.constructor),H=new Float32Array(E.length);for(let O=0,L=E.length;O<L;O++)H[O]=E[O]*U;E=H}return E}_createCubicSplineTrackInterpolant(N){N.createInterpolant=function(U){return new(this instanceof Z1?Jf:N8)(this.times,this.values,this.getValueSize()/3,U)},N.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function T$(N,E,U){let H=E.attributes,O=new p3;if(H.POSITION!==void 0){let D=U.json.accessors[H.POSITION],f=D.min,W=D.max;if(f!==void 0&&W!==void 0){if(O.set(new z(f[0],f[1],f[2]),new z(W[0],W[1],W[2])),D.normalized){let Z=rO(sE[D.componentType]);O.min.multiplyScalar(Z),O.max.multiplyScalar(Z)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let L=E.targets;if(L!==void 0){let D=new z,f=new z;for(let W=0,Z=L.length;W<Z;W++){let J=L[W];if(J.POSITION!==void 0){let $=U.json.accessors[J.POSITION],R=$.min,M=$.max;if(R!==void 0&&M!==void 0){if(f.setX(Math.max(Math.abs(R[0]),Math.abs(M[0]))),f.setY(Math.max(Math.abs(R[1]),Math.abs(M[1]))),f.setZ(Math.max(Math.abs(R[2]),Math.abs(M[2]))),$.normalized){let C=rO(sE[$.componentType]);f.multiplyScalar(C)}D.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}O.expandByVector(D)}N.boundingBox=O;let I=new z3;O.getCenter(I.center),I.radius=O.min.distanceTo(O.max)/2,N.boundingSphere=I}function gD(N,E,U){let H=E.attributes,O=[];function L(I,D){return U.getDependency("accessor",I).then(function(f){N.setAttribute(D,f)})}for(let I in H){let D=tO[I]||I.toLowerCase();if(D in N.attributes)continue;O.push(L(H[I],D))}if(E.indices!==void 0&&!N.index){let I=U.getDependency("accessor",E.indices).then(function(D){N.setIndex(D)});O.push(I)}if(T0.workingColorSpace!==u3&&"COLOR_0"in H)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${T0.workingColorSpace}" not supported.`);return sN(N,E),T$(N,E,U),Promise.all(O).then(function(){return E.targets!==void 0?z$(N,E.targets,U):N})}async function dv(N,E={}){let U=E.baseUrl||"assets/models",O=await(await fetch(U+"/anatomy-meta.json")).json(),L;try{L=new vH({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(d){throw Error("WebGL context unavailable in this browser.")}let I=Math.max(300,N.clientWidth||640),D=Math.max(360,N.clientHeight||460);L.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),L.setSize(I,D,!1),L.outputColorSpace=Y3,N.replaceChildren(L.domElement),L.domElement.style.width="100%",L.domElement.style.height="100%",L.domElement.style.display="block";let f=new d9;f.background=new M0("#0c1824");let W=new Q3(40,I/D,0.02,100),Z=new iO(W,L.domElement);Z.enableDamping=!0,Z.dampingFactor=0.08,Z.rotateSpeed=0.68,Z.zoomSpeed=0.85;let J=new QH("#f4fbff","#1b2a3a",1.15);f.add(J);let $=new UE("#ffffff",1.55);$.position.set(2.5,4,3),f.add($);let R=new UE("#3df2ce",0.65);R.position.set(-3,1.5,-2.5),f.add(R);let M=new eO,C={},Y=E.initialMode==="muscles"?"muscles":"skeleton",Q=null,w=null,B=new WeakMap,K={anterior:{label:"Full Body",dir:[0,0,1],filter:null},posterior:{label:"Posterior Back",dir:[0,0.05,-1],filter:null},head:{label:"Head & Jaw (TMJ)",dir:[-0.45,0.12,1],groups:["Skull","Face and scalp","Chewing"]},spine:{label:"Spine & Discs",dir:[-0.5,0.05,-1],groups:["Vertebral column","Back","Neck"]},shoulder:{label:"Shoulder & Arm",dir:[0.45,0.12,1],groups:["Right upper limb","Left upper limb","Shoulder","Upper arm","Forearm"]},knee_ankle:{label:"Knee & Leg",dir:[-0.4,0.15,1],groups:["Right lower limb","Left lower limb","Thigh","Lower leg"]},ankle_foot:{label:"Ankle & Foot",dir:[-0.45,0.35,1],groups:["Foot","Lower leg"],subIds:["talus","calcaneus","tibia","fibula","metatarsal","navicular","cuboid","cuneiform","gastrocnemius","soleus","tibialis"]}};function q(d,n){let c=[],m=O[Y]||{};return d.traverse((E0)=>{if(!E0.isMesh)return;let P0=m[E0.name],g=typeof n==="object"&&!Array.isArray(n)?n:null;if(g){if(g.subIds.some((f0)=>E0.name.includes(f0))||P0&&g.groups.includes(P0.g))c.push(E0)}else if(!n||P0&&n.includes(P0.g))c.push(E0)}),c}function F(d){if(!Q)return;let n=K[d]||K.anterior,c=q(Q,n.subIds?n:n.groups||null);if(!c.length)c=q(Q,null);let m=new p3;c.forEach((A0)=>m.expandByObject(A0));let E0=m.getCenter(new z),P0=m.getSize(new z),g=Math.max(0.2,Math.max(P0.x,P0.y,P0.z)*0.5),f0=new z(...n.dir).normalize(),G0=i1.degToRad(W.fov),k0=g/Math.sin(G0/2)*0.72;Z.target.copy(E0),W.position.copy(E0).addScaledVector(f0,k0),Z.minDistance=g*0.14,Z.maxDistance=g*5,Z.update()}function _(d){if(w=d,!Q)return;if(Q.traverse((n)=>{if(!n.isMesh)return;let c=B.get(n);if(!c)return;if(!w)n.material.color.copy(c.color),n.material.emissive.copy(c.emissive),n.material.transparent=c.transparent,n.material.opacity=c.opacity;else if(n.name===w)n.material.color.set("#3df2ce"),n.material.emissive.set("#0b594a"),n.material.transparent=!1,n.material.opacity=1;else n.material.color.copy(c.color),n.material.emissive.copy(c.emissive),n.material.transparent=!0,n.material.opacity=0.24;n.material.needsUpdate=!0}),E.onSelect){let n=w?O[Y]&&O[Y][w]:null;E.onSelect(w,n,Y)}}async function X(d){if(Y=d==="muscles"?"muscles":"skeleton",Q)f.remove(Q);if(w=null,!C[Y]){let n=Y==="muscles"?"/muscles.glb":"/skeleton.glb",c=await M.loadAsync(U+n);c.scene.traverse((m)=>{if(!m.isMesh)return;m.material=m.material.clone(),B.set(m,{color:m.material.color.clone(),emissive:m.material.emissive?m.material.emissive.clone():new M0(0),transparent:m.material.transparent,opacity:m.material.opacity})}),C[Y]=c.scene}return Q=C[Y],f.add(Q),_(null),F(E.initialView||"anterior"),Object.keys(O[Y]||{}).map((n)=>({id:n,...O[Y][n]}))}let S=new KH,p=new Q0,T=null;L.domElement.addEventListener("pointerdown",(d)=>{T={x:d.clientX,y:d.clientY}}),L.domElement.addEventListener("pointerup",(d)=>{if(!T||!Q)return;let n=d.clientX-T.x,c=d.clientY-T.y;if(T=null,n*n+c*c>25)return;let m=L.domElement.getBoundingClientRect();p.x=(d.clientX-m.left)/m.width*2-1,p.y=-((d.clientY-m.top)/m.height)*2+1,S.setFromCamera(p,W);let P0=S.intersectObjects(Q.children,!0).filter((f0)=>f0.object&&f0.object.isMesh&&f0.object.visible),g=P0.find((f0)=>!f0.object.material.transparent||f0.object.material.opacity>=0.95)||P0[0];if(g&&g.object&&g.object.name)_(g.object.name===w?null:g.object.name)});let b=0,t=!1;function A(){if(t)return;b=requestAnimationFrame(A),Z.update(),L.render(f,W)}A();let l=new ResizeObserver(()=>{if(t)return;let d=Math.max(300,N.clientWidth||640),n=Math.max(360,N.clientHeight||460);W.aspect=d/n,W.updateProjectionMatrix(),L.setSize(d,n,!1)});return l.observe(N),{items:await X(Y),views:Object.keys(K).map((d)=>({key:d,label:K[d].label})),setMode:X,frameView:F,select:_,destroy:()=>{t=!0,cancelAnimationFrame(b),l.disconnect(),Z.dispose(),L.dispose()}}}export{dv as mountThreeAnatomyAtlas};
