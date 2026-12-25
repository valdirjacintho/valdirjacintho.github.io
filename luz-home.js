(()=>{var Xh=0,Jl=1,qh=2;var th=1,Yh=2,Vn=3,ai=0,Je=1,Hn=2,Ln=0,ls=1,Pi=2,$l=3,Kl=4,Zh=5,Ti=100,Jh=101,$h=102,Kh=103,Qh=104,jh=200,tu=201,eu=202,nu=203,Ya=204,Za=205,iu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,Ja=0,$a=1,Ka=2,fs=3,Qa=4,ja=5,to=6,eo=7,eh=0,fu=1,du=2,ri=0,pu=1,mu=2,gu=3,_u=4,xu=5,vu=6,yu=7;var nh=300,ds=301,ps=302,no=303,io=304,ra=306,so=1e3,Ci=1001,ro=1002,Tn=1003,Mu=1004;var ur=1005;var In=1006,_a=1007;var Ri=1008;var qn=1009,ih=1010,sh=1011,Hs=1012,ul=1013,Ii=1014,Gn=1015,on=1016,fl=1017,dl=1018,ms=1020,rh=35902,ah=1021,oh=1022,wn=1023,lh=1024,ch=1025,cs=1026,gs=1027,hh=1028,pl=1029,uh=1030,ml=1031;var gl=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,_o=37811,xo=37812,vo=37813,yo=37814,Mo=37815,So=37816,bo=37817,wo=37818,To=37819,Eo=37820,Ao=37821,zr=36492,Co=36494,Ro=36495,fh=36283,Po=36284,Io=36285,Lo=36286;var kr=2300,Do=2301,xa=2302,Ql=2400,jl=2401,tc=2402;var Su=3200,bu=3201;var wu=0,Tu=1,si="",dn="srgb",ci="srgb-linear",aa="linear",be="srgb";var qi=7680;var ec=519,Eu=512,Au=513,Cu=514,dh=515,Ru=516,Pu=517,Iu=518,Lu=519,nc=35044,ph=35048;var ic="300 es",Wn=2e3,Vr=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var va=Math.PI/180,Uo=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function ya(i,t,e){return(1-e)*i+e*t}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],S=s[0],m=s[3],u=s[6],R=s[1],T=s[4],w=s[7],$=s[2],F=s[5],P=s[8];return r[0]=a*S+o*R+l*$,r[3]=a*m+o*T+l*F,r[6]=a*u+o*w+l*P,r[1]=c*S+h*R+f*$,r[4]=c*m+h*T+f*F,r[7]=c*u+h*w+f*P,r[2]=d*S+p*R+_*$,r[5]=d*m+p*T+_*F,r[8]=d*u+p*w+_*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,_=e*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=f*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ma=new ie;function mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uu(){let i=Hr("canvas");return i.style.display="block",i}var sc={};function zs(i){i in sc||(sc[i]=!0,console.warn(i))}function Nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ou(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rc=[.64,.33,.3,.6,.15,.06],ac=[.2126,.7152,.0722],oc=[.3127,.329],lc=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[ci]:{primaries:rc,whitePoint:oc,transfer:aa,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:ac,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:rc,whitePoint:oc,transfer:be,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:ac,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var Yi,No=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=Hr("canvas")),Yi.width=t.width,Yi.height=t.height;let n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bu=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zu=0,pn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=In,a=Ri,o=wn,l=qn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Zs(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case so:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case so:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=nh;pn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],_=l[9],S=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(p+1)/2,$=(u+1)/2,F=(h+d)/4,P=(f+S)/4,g=(_+m)/4;return T>w&&T>$?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=F/n,r=P/n):w>$?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=F/s,r=g/s):$<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt($),n=P/r,s=g/r),this.set(n,s,r,e),this}let R=Math.sqrt((m-_)*(m-_)+(f-S)*(f-S)+(d-h)*(d-h));return Math.abs(R)<.001&&(R=1),this.x=(m-_)/R,this.y=(f-S)/R,this.z=(d-h)/R,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Gr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],S=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=S;return}if(f!==S||l!==d||c!==p||h!==_){let m=1-o,u=l*d+c*p+h*_+f*S,R=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){let $=Math.sqrt(T),F=Math.atan2($,u*R);m=Math.sin(m*F)/$,o=Math.sin(o*F)/$}let w=o*R;if(l=l*m+d*w,c=c*m+p*w,h=h*m+_*w,f=f*m+S*w,m===1-o){let $=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=$,c*=$,h*=$,f*=$}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*p-c*d,t[e+1]=l*_+h*d+c*f-o*p,t[e+2]=c*_+h*p+o*d-l*f,t[e+3]=h*_-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"YZX":this._x=d*h*f+c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f-d*p*_;break;case"XZY":this._x=d*h*f-c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ba=new K,hc=new li,Li=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),dr.subVectors(this.max,Ns),Zi.subVectors(t.a,Ns),Ji.subVectors(t.b,Ns),$i.subVectors(t.c,Ns),Qn.subVectors(Ji,Zi),jn.subVectors($i,Ji),xi.subVectors(Zi,$i);let e=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-xi.z,xi.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,xi.z,0,-xi.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-xi.y,xi.x,0];return!wa(e,Zi,Ji,$i,dr)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,Zi,Ji,$i,dr))?!1:(pr.crossVectors(Qn,jn),e=[pr.x,pr.y,pr.z],wa(e,Zi,Ji,$i,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new K,new K,new K,new K,new K,new K,new K,new K],yn=new K,fr=new Li,Zi=new K,Ji=new K,$i=new K,Qn=new K,jn=new K,xi=new K,Ns=new K,dr=new K,pr=new K,vi=new K;function wa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ku=new Li,Fs=new K,Ta=new K,_s=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ku.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Ta)),this.expandByPoint(Fs.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new K,Ea=new K,mr=new K,ti=new K,Aa=new K,gr=new K,Ca=new K,Gs=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ea.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Ea);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=ti.dot(this.direction),l=-ti.dot(mr),c=ti.lengthSq(),h=Math.abs(1-a*a),f,d,p,_;if(h>0)if(f=a*l-o,d=a*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let S=1/h;f*=S,d*=S,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ea).addScaledVector(mr,d),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){Aa.subVectors(e,t),gr.subVectors(n,t),Ca.crossVectors(Aa,gr);let a=this.direction.dot(Ca),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,t);let l=o*this.direction.dot(gr.crossVectors(ti,gr));if(l<0)return null;let c=o*this.direction.dot(Aa.cross(ti));if(c<0||l+c>a)return null;let h=-o*ti.dot(Ca);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,p,_,S,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,p,_,S,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,p,_,S,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=_,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,_=o*h,S=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,_=c*h,S=c*f;e[0]=d+S*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,_=c*h,S=c*f;e[0]=d-S*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*f,_=o*h,S=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+S,e[1]=l*f,e[5]=S*c+d,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=S-d*f,e[8]=_*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=d-S*f}else if(t.order==="XZY"){let d=a*l,p=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+S,e[5]=a*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Hu)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ei.crossVectors(n,cn),ei.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ei.crossVectors(n,cn)),ei.normalize(),_r.crossVectors(cn,ei),s[0]=ei.x,s[4]=_r.x,s[8]=cn.x,s[1]=ei.y,s[5]=_r.y,s[9]=cn.y,s[2]=ei.z,s[6]=_r.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],S=n[6],m=n[10],u=n[14],R=n[3],T=n[7],w=n[11],$=n[15],F=s[0],P=s[4],g=s[8],y=s[12],b=s[1],O=s[5],it=s[9],Z=s[13],nt=s[2],ct=s[6],ht=s[10],mt=s[14],X=s[3],xt=s[7],vt=s[11],kt=s[15];return r[0]=a*F+o*b+l*nt+c*X,r[4]=a*P+o*O+l*ct+c*xt,r[8]=a*g+o*it+l*ht+c*vt,r[12]=a*y+o*Z+l*mt+c*kt,r[1]=h*F+f*b+d*nt+p*X,r[5]=h*P+f*O+d*ct+p*xt,r[9]=h*g+f*it+d*ht+p*vt,r[13]=h*y+f*Z+d*mt+p*kt,r[2]=_*F+S*b+m*nt+u*X,r[6]=_*P+S*O+m*ct+u*xt,r[10]=_*g+S*it+m*ht+u*vt,r[14]=_*y+S*Z+m*mt+u*kt,r[3]=R*F+T*b+w*nt+$*X,r[7]=R*P+T*O+w*ct+$*xt,r[11]=R*g+T*it+w*ht+$*vt,r[15]=R*y+T*Z+w*mt+$*kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],_=t[3],S=t[7],m=t[11],u=t[15];return _*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*p-n*l*p)+S*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],_=t[12],S=t[13],m=t[14],u=t[15],R=f*m*c-S*d*c+S*l*p-o*m*p-f*l*u+o*d*u,T=_*d*c-h*m*c-_*l*p+a*m*p+h*l*u-a*d*u,w=h*S*c-_*f*c+_*o*p-a*S*p-h*o*u+a*f*u,$=_*f*l-h*S*l-_*o*d+a*S*d+h*o*m-a*f*m,F=e*R+n*T+s*w+r*$;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return t[0]=R*P,t[1]=(S*d*r-f*m*r-S*s*p+n*m*p+f*s*u-n*d*u)*P,t[2]=(o*m*r-S*l*r+S*s*c-n*m*c-o*s*u+n*l*u)*P,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*p-n*l*p)*P,t[4]=T*P,t[5]=(h*m*r-_*d*r+_*s*p-e*m*p-h*s*u+e*d*u)*P,t[6]=(_*l*r-a*m*r-_*s*c+e*m*c+a*s*u-e*l*u)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*P,t[8]=w*P,t[9]=(_*f*r-h*S*r-_*n*p+e*S*p+h*n*u-e*f*u)*P,t[10]=(a*S*r-_*o*r+_*n*c-e*S*c-a*n*u+e*o*u)*P,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*p-e*o*p)*P,t[12]=$*P,t[13]=(h*S*s-_*f*s+_*n*d-e*S*d-h*n*m+e*f*m)*P,t[14]=(_*o*s-a*S*s-_*n*l+e*S*l+a*n*m-e*o*m)*P,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,_=r*f,S=a*h,m=a*f,u=o*f,R=l*c,T=l*h,w=l*f,$=n.x,F=n.y,P=n.z;return s[0]=(1-(S+u))*$,s[1]=(p+w)*$,s[2]=(_-T)*$,s[3]=0,s[4]=(p-w)*F,s[5]=(1-(d+u))*F,s[6]=(m+R)*F,s[7]=0,s[8]=(_+T)*P,s[9]=(m-R)*P,s[10]=(1-(d+S))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/a,f=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(o===Wn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,p=(n+s)*h,_,S;if(o===Wn)_=(a+r)*f,S=-2*f;else if(o===Vr)_=r*f,S=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=S,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ki=new K,Mn=new Te,Vu=new K(0,0,0),Hu=new K(1,1,1),ei=new K,_r=new K,cn=new K,uc=new Te,fc=new li,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fc.setFromEuler(this),this.setFromQuaternion(fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gu=0,dc=new K,Qi=new li,Bn=new Te,xr=new K,Os=new K,Wu=new K,Xu=new li,pc=new K(1,0,0),mc=new K(0,1,0),gc=new K(0,0,1),_c={type:"added"},qu={type:"removed"},ji={type:"childadded",child:null},Ra={type:"childremoved",child:null},gn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new mn,n=new li,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ie}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(mc,t)}rotateZ(t){return this.rotateOnAxis(gc,t)}translateOnAxis(t,e){return dc.copy(t).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(mc,t)}translateZ(t){return this.translateOnAxis(gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Os,xr,this.up):Bn.lookAt(xr,Os,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qu),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new K(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new K,zn=new K,Pa=new K,kn=new K,ts=new K,es=new K,xc=new K,Ia=new K,La=new K,Da=new K,Ua=new Re,Na=new Re,Fa=new Re,Ei=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),zn.subVectors(n,e),Pa.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(zn),l=Sn.dot(Pa),c=zn.dot(zn),h=zn.dot(Pa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ua.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),zn.subVectors(t,e),Sn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Sn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ts.subVectors(s,n),es.subVectors(r,n),Ia.subVectors(t,n);let l=ts.dot(Ia),c=es.dot(Ia);if(l<=0&&c<=0)return e.copy(n);La.subVectors(t,s);let h=ts.dot(La),f=es.dot(La);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ts,a);Da.subVectors(t,r);let p=ts.dot(Da),_=es.dot(Da);if(_>=0&&p<=_)return e.copy(r);let S=p*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(es,o);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return xc.subVectors(r,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(xc,o);let u=1/(m+S+d);return a=S*u,o=d*u,e.copy(n).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Du(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oa(a,r,t+1/3),this.g=Oa(a,r,t),this.b=Oa(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ge.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ze(Ye.r*255,0,255))*65536+Math.round(Ze(Ye.g*255,0,255))*256+Math.round(Ze(Ye.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=dn){ge.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(vr);let n=ya(ni.h,vr.h,e),s=ya(ni.s,vr.s,e),r=ya(ni.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new te;te.NAMES=gh;var Yu=0,Di=class extends oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Zs(),this.name="",this.blending=ls,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xs=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new K,yr=new Xt,an=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var Xr=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var nn=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zu=0,fn=new Te,Ba=new gn,ns=new K,hn=new Li,Bs=new Li,He=new K,un=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(hn.min,Bs.min),hn.expandByPoint(He),He.addVectors(hn.max,Bs.max),hn.expandByPoint(He)):(hn.expandByPoint(Bs.min),hn.expandByPoint(Bs.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(t,c),He.add(ns)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let g=0;g<n.count;g++)o[g]=new K,l[g]=new K;let c=new K,h=new K,f=new K,d=new Xt,p=new Xt,_=new Xt,S=new K,m=new K;function u(g,y,b){c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,g),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,b),h.sub(c),f.sub(c),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(O),o[g].add(S),o[y].add(S),o[b].add(S),l[g].add(m),l[y].add(m),l[b].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let g=0,y=R.length;g<y;++g){let b=R[g],O=b.start,it=b.count;for(let Z=O,nt=O+it;Z<nt;Z+=3)u(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let T=new K,w=new K,$=new K,F=new K;function P(g){$.fromBufferAttribute(s,g),F.copy($);let y=o[g];T.copy(y),T.sub($.multiplyScalar($.dot(y))).normalize(),w.crossVectors(F,y);let O=w.dot(l[g])<0?-1:1;a.setXYZW(g,T.x,T.y,T.z,O)}for(let g=0,y=R.length;g<y;++g){let b=R[g],O=b.start,it=b.count;for(let Z=O,nt=O+it;Z<nt;Z+=3)P(t.getX(Z+0)),P(t.getX(Z+1)),P(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,f=new K;if(t)for(let d=0,p=t.count;d<p;d+=3){let _=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,_=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let u=0;u<h;u++)d[_++]=c[p++]}return new an(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new Te,yi=new Gs,Mr=new _s,yc=new K,Sr=new K,br=new K,wr=new K,za=new K,Tr=new K,Mc=new K,Er=new K,We=class extends gn{constructor(t=new un,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(za.fromBufferAttribute(f,t),a?Tr.addScaledVector(za,h):Tr.addScaledVector(za.sub(e),h))}e.add(Tr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Mr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Mr,yc)===null||yi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(vc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let m=d[_],u=a[m.materialIndex],R=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=R,$=T;w<$;w+=3){let F=o.getX(w),P=o.getX(w+1),g=o.getX(w+2);s=Ar(this,u,t,n,c,h,f,F,P,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=_,u=S;m<u;m+=3){let R=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=Ar(this,a,t,n,c,h,f,R,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let m=d[_],u=a[m.materialIndex],R=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=R,$=T;w<$;w+=3){let F=w,P=w+1,g=w+2;s=Ar(this,u,t,n,c,h,f,F,P,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=_,u=S;m<u;m+=3){let R=m,T=m+1,w=m+2;s=Ar(this,a,t,n,c,h,f,R,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ju(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ai,o),l===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Sr),i.getVertexPosition(l,br),i.getVertexPosition(c,wr);let h=Ju(i,t,e,n,Sr,br,wr,Mc);if(h){let f=new K;Ei.getBarycoord(Mc,Sr,br,wr,f),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,l,c,f,new Xt)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,l,c,f,new Xt)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,l,c,f,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new K,materialIndex:0};Ei.getNormal(Sr,br,wr,d.normal),h.face=d,h.barycoord=f}return h}var Xs=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(f,2));function _(S,m,u,R,T,w,$,F,P,g,y){let b=w/P,O=$/g,it=w/2,Z=$/2,nt=F/2,ct=P+1,ht=g+1,mt=0,X=0,xt=new K;for(let vt=0;vt<ht;vt++){let kt=vt*O-Z;for(let le=0;le<ct;le++){let Rt=le*b-it;xt[S]=Rt*R,xt[m]=kt*T,xt[u]=nt,c.push(xt.x,xt.y,xt.z),xt[S]=0,xt[m]=0,xt[u]=F>0?1:-1,h.push(xt.x,xt.y,xt.z),f.push(le/P),f.push(1-vt/g),mt+=1}}for(let vt=0;vt<g;vt++)for(let kt=0;kt<P;kt++){let le=d+kt+ct*vt,Rt=d+kt+ct*(vt+1),ot=d+(kt+1)+ct*(vt+1),_t=d+(kt+1)+ct*vt;l.push(le,Rt,_t),l.push(Rt,ot,_t),X+=6}o.addGroup(p,X,y),p+=X,d+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function $u(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Ms={clone:vs,merge:tn},Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Yr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new K,Sc=new Xt,bc=new Xt,en=class extends Yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Sc,bc),e.subVectors(bc,Sc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},is=-90,ss=1,Bo=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new en(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new en(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new en(is,ss,t,e);o.layers=this.layers,this.add(o);let l=new en(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new en(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Zr=class extends pn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zo=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Ln});r.uniforms.tEquirect.value=e;let a=new We(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=In),new Bo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ka=new K,ju=new K,tf=new ie,bn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ka.subVectors(n,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tf.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new _s,Cr=new K,Jr=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],_=s[9],S=s[10],m=s[11],u=s[12],R=s[13],T=s[14],w=s[15];if(n[0].setComponents(l-r,d-c,m-p,w-u).normalize(),n[1].setComponents(l+r,d+c,m+p,w+u).normalize(),n[2].setComponents(l+a,d+h,m+_,w+R).normalize(),n[3].setComponents(l-a,d-h,m-_,w-R).normalize(),n[4].setComponents(l-o,d-f,m-S,w-T).normalize(),e===Wn)n[5].setComponents(l+o,d+f,m+S,w+T).normalize();else if(e===Vr)n[5].setComponents(o,f,S,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cr.x=s.normal.x>0?t.max.x:t.min.x,Cr.y=s.normal.y>0?t.max.y:t.min.y,Cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ef(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){let _=f[d],S=f[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,f[d]=S)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let S=f[p];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ui=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,p=[],_=[],S=[],m=[];for(let u=0;u<h;u++){let R=u*d-a;for(let T=0;T<c;T++){let w=T*f-r;_.push(w,-R,0),S.push(0,0,1),m.push(T/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let R=0;R<o;R++){let T=R+c*u,w=R+c*(u+1),$=R+1+c*(u+1),F=R+1+c*u;p.push(T,w,F),p.push(w,$,F)}this.setIndex(p),this.setAttribute("position",new nn(_,3)),this.setAttribute("normal",new nn(S,3)),this.setAttribute("uv",new nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Jf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,ed=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,nd=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,id=`#if defined( RE_IndirectDiffuse )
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
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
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
#endif`,vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Td=`#ifdef USE_NORMALMAP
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
#endif`,Ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Id=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ld=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Hd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:of,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:ff,begin_vertex:df,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:bf,color_pars_vertex:wf,color_vertex:Tf,common:Ef,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Rf,displacementmap_vertex:Pf,emissivemap_fragment:If,emissivemap_pars_fragment:Lf,colorspace_fragment:Df,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Jf,envmap_vertex:zf,fog_vertex:kf,fog_pars_vertex:Vf,fog_fragment:Hf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Yf,lights_pars_begin:Zf,lights_toon_fragment:$f,lights_toon_pars_fragment:Kf,lights_phong_fragment:Qf,lights_phong_pars_fragment:jf,lights_physical_fragment:td,lights_physical_pars_fragment:ed,lights_fragment_begin:nd,lights_fragment_maps:id,lights_fragment_end:sd,logdepthbuf_fragment:rd,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:od,logdepthbuf_vertex:ld,map_fragment:cd,map_pars_fragment:hd,map_particle_fragment:ud,map_particle_pars_fragment:fd,metalnessmap_fragment:dd,metalnessmap_pars_fragment:pd,morphinstance_vertex:md,morphcolor_vertex:gd,morphnormal_vertex:_d,morphtarget_pars_vertex:xd,morphtarget_vertex:vd,normal_fragment_begin:yd,normal_fragment_maps:Md,normal_pars_fragment:Sd,normal_pars_vertex:bd,normal_vertex:wd,normalmap_pars_fragment:Td,clearcoat_normal_fragment_begin:Ed,clearcoat_normal_fragment_maps:Ad,clearcoat_pars_fragment:Cd,iridescence_pars_fragment:Rd,opaque_fragment:Pd,packing:Id,premultiplied_alpha_fragment:Ld,project_vertex:Dd,dithering_fragment:Ud,dithering_pars_fragment:Nd,roughnessmap_fragment:Fd,roughnessmap_pars_fragment:Od,shadowmap_pars_fragment:Bd,shadowmap_pars_vertex:zd,shadowmap_vertex:kd,shadowmask_pars_fragment:Vd,skinbase_vertex:Hd,skinning_pars_vertex:Gd,skinning_vertex:Wd,skinnormal_vertex:Xd,specularmap_fragment:qd,specularmap_pars_fragment:Yd,tonemapping_fragment:Zd,tonemapping_pars_fragment:Jd,transmission_fragment:$d,transmission_pars_fragment:Kd,uv_pars_fragment:Qd,uv_pars_vertex:jd,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:up,equirect_vert:fp,equirect_frag:dp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:xp,meshlambert_frag:vp,meshmatcap_vert:yp,meshmatcap_frag:Mp,meshnormal_vert:Sp,meshnormal_frag:bp,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Cp,meshtoon_frag:Rp,points_vert:Pp,points_frag:Ip,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},Tt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Pn={basic:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:tn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:tn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:tn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:tn([Tt.lights,Tt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Pn.physical={uniforms:tn([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Rr={r:0,b:0,g:0},Si=new mn,Fp=new Te;function Op(i,t,e,n,s,r,a){let o=new te(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function _(R){let T=R.isScene===!0?R.background:null;return T&&T.isTexture&&(T=(R.backgroundBlurriness>0?e:t).get(T)),T}function S(R){let T=!1,w=_(R);w===null?u(o,l):w&&w.isColor&&(u(w,1),T=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(R,T){let w=_(T);w&&(w.isCubeTexture||w.mapping===ra)?(h===void 0&&(h=new We(new Xs(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:vs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function($,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(T.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(Si)),h.material.toneMapped=ge.getTransfer(w.colorSpace)!==be,(f!==w||d!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new We(new Ui(2,2),new Pe({name:"BackgroundMaterial",uniforms:vs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ge.getTransfer(w.colorSpace)!==be,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function u(R,T){R.getRGB(Rr,_h(i)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(R,T=1){o.set(R),l=T,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,u(o,l)},render:S,addToRenderList:m}}function Bp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,O,it,Z,nt){let ct=!1,ht=f(Z,it,O);r!==ht&&(r=ht,c(r.object)),ct=p(b,Z,it,nt),ct&&_(b,Z,it,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ct||a)&&(a=!1,w(b,O,it,Z),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,O,it){let Z=it.wireframe===!0,nt=n[b.id];nt===void 0&&(nt={},n[b.id]=nt);let ct=nt[O.id];ct===void 0&&(ct={},nt[O.id]=ct);let ht=ct[Z];return ht===void 0&&(ht=d(l()),ct[Z]=ht),ht}function d(b){let O=[],it=[],Z=[];for(let nt=0;nt<e;nt++)O[nt]=0,it[nt]=0,Z[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:it,attributeDivisors:Z,object:b,attributes:{},index:null}}function p(b,O,it,Z){let nt=r.attributes,ct=O.attributes,ht=0,mt=it.getAttributes();for(let X in mt)if(mt[X].location>=0){let vt=nt[X],kt=ct[X];if(kt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(kt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(kt=b.instanceColor)),vt===void 0||vt.attribute!==kt||kt&&vt.data!==kt.data)return!0;ht++}return r.attributesNum!==ht||r.index!==Z}function _(b,O,it,Z){let nt={},ct=O.attributes,ht=0,mt=it.getAttributes();for(let X in mt)if(mt[X].location>=0){let vt=ct[X];vt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor));let kt={};kt.attribute=vt,vt&&vt.data&&(kt.data=vt.data),nt[X]=kt,ht++}r.attributes=nt,r.attributesNum=ht,r.index=Z}function S(){let b=r.newAttributes;for(let O=0,it=b.length;O<it;O++)b[O]=0}function m(b){u(b,0)}function u(b,O){let it=r.newAttributes,Z=r.enabledAttributes,nt=r.attributeDivisors;it[b]=1,Z[b]===0&&(i.enableVertexAttribArray(b),Z[b]=1),nt[b]!==O&&(i.vertexAttribDivisor(b,O),nt[b]=O)}function R(){let b=r.newAttributes,O=r.enabledAttributes;for(let it=0,Z=O.length;it<Z;it++)O[it]!==b[it]&&(i.disableVertexAttribArray(it),O[it]=0)}function T(b,O,it,Z,nt,ct,ht){ht===!0?i.vertexAttribIPointer(b,O,it,nt,ct):i.vertexAttribPointer(b,O,it,Z,nt,ct)}function w(b,O,it,Z){S();let nt=Z.attributes,ct=it.getAttributes(),ht=O.defaultAttributeValues;for(let mt in ct){let X=ct[mt];if(X.location>=0){let xt=nt[mt];if(xt===void 0&&(mt==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),mt==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){let vt=xt.normalized,kt=xt.itemSize,le=t.get(xt);if(le===void 0)continue;let Rt=le.buffer,ot=le.type,_t=le.bytesPerElement,Ot=ot===i.INT||ot===i.UNSIGNED_INT||xt.gpuType===ul;if(xt.isInterleavedBufferAttribute){let Et=xt.data,Gt=Et.stride,$t=xt.offset;if(Et.isInstancedInterleavedBuffer){for(let ce=0;ce<X.locationSize;ce++)u(X.location+ce,Et.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let ce=0;ce<X.locationSize;ce++)T(X.location+ce,kt/X.locationSize,ot,vt,Gt*_t,($t+kt/X.locationSize*ce)*_t,Ot)}else{if(xt.isInstancedBufferAttribute){for(let Et=0;Et<X.locationSize;Et++)u(X.location+Et,xt.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Et=0;Et<X.locationSize;Et++)m(X.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Et=0;Et<X.locationSize;Et++)T(X.location+Et,kt/X.locationSize,ot,vt,kt*_t,kt/X.locationSize*Et*_t,Ot)}}else if(ht!==void 0){let vt=ht[mt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(X.location,vt);break;case 3:i.vertexAttrib3fv(X.location,vt);break;case 4:i.vertexAttrib4fv(X.location,vt);break;default:i.vertexAttrib1fv(X.location,vt)}}}}R()}function $(){g();for(let b in n){let O=n[b];for(let it in O){let Z=O[it];for(let nt in Z)h(Z[nt].object),delete Z[nt];delete O[it]}delete n[b]}}function F(b){if(n[b.id]===void 0)return;let O=n[b.id];for(let it in O){let Z=O[it];for(let nt in Z)h(Z[nt].object),delete Z[nt];delete O[it]}delete n[b.id]}function P(b){for(let O in n){let it=n[O];if(it[b.id]===void 0)continue;let Z=it[b.id];for(let nt in Z)h(Z[nt].object),delete Z[nt];delete it[b.id]}}function g(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:g,resetDefaultState:y,dispose:$,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:m,disableUnusedAttributes:R}}function zp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let S=0;S<f;S++)_+=h[S]*d[S];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let g=P===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==qn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!g)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),$=_>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:R,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:$,maxSamples:F}}function Vp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let _=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let R=r?0:n,T=R*4,w=u.clippingState||null;l.value=w,w=h(_,d,T,p);for(let $=0;$!==T;++$)w[$]=e[$];u.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,_){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,_!==!0||m===null){let u=p+S*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(m===null||m.length<u)&&(m=new Float32Array(u));for(let T=0,w=p;T!==S;++T,w+=4)a.copy(f[T]).applyMatrix4(R,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function Hp(i){let t=new WeakMap;function e(a,o){return o===no?a.mapping=ds:o===io&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===no||o===io)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qs=class extends Yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},as=4,wc=[.125,.215,.35,.446,.526,.582],Ai=20,Va=new qs,Tc=new te,Ha=null,Ga=0,Wa=0,Xa=!1,wi=(1+Math.sqrt(5))/2,rs=1/wi,Ec=[new K(-wi,rs,0),new K(wi,rs,0),new K(-rs,0,wi),new K(rs,0,wi),new K(0,wi,-rs),new K(0,wi,rs),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],$r=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:on,format:wn,colorSpace:ci,depthBuffer:!1},s=Ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gp(r)),this._blurMaterial=Wp(r,t,e)}return s}_compileMaterial(t){let e=new We(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s){let o=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Tc),h.toneMapping=ri,h.autoClear=!1;let p=new xs({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),_=new We(new Xs,p),S=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,S=!0):(p.color.copy(Tc),S=!0);for(let u=0;u<6;u++){let R=u%3;R===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):R===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let T=this._cubeSize;Pr(s,R*T,u>2?T:0,T,T),h.setRenderTarget(s),S&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ec[(s-r-1)%Ec.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new We(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ai-1),S=r/_,m=isFinite(r)?1+Math.floor(h*S):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);let u=[],R=0;for(let P=0;P<Ai;++P){let g=P/S,y=Math.exp(-g*g/2);u.push(y),P===0?R+=y:P<m&&(R+=2*y)}for(let P=0;P<u.length;P++)u[P]=u[P]/R;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=_,d.mipInt.value=T-n;let w=this._sizeLods[s],$=3*w*(s>T-as?s-T+as:0),F=4*(this._cubeSize-w);Pr(e,$,F,3*w,2*w),l.setRenderTarget(e),l.render(f,Va)}};function Gp(i){let t=[],e=[],n=[],s=i,r=i-as+1+wc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-as?l=wc[a-i+as-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,S=3,m=2,u=1,R=new Float32Array(S*_*p),T=new Float32Array(m*_*p),w=new Float32Array(u*_*p);for(let F=0;F<p;F++){let P=F%3*2/3-1,g=F>2?0:-1,y=[P,g,0,P+2/3,g,0,P+2/3,g+1,0,P,g,0,P+2/3,g+1,0,P,g+1,0];R.set(y,S*_*F),T.set(d,m*_*F);let b=[F,F,F,F,F,F];w.set(b,u*_*F)}let $=new un;$.setAttribute("position",new an(R,S)),$.setAttribute("uv",new an(T,m)),$.setAttribute("faceIndex",new an(w,u)),t.push($),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ac(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wp(i,t,e){let n=new Float32Array(Ai),s=new K(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Cc(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Rc(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function Xp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===no||l===io,h=l===ds||l===ps;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new $r(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new $r(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yp(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let S=d.morphAttributes[_];for(let m=0,u=S.length;m<u;m++)t.remove(S[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let _ in d)t.update(d[_],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let _ in p){let S=p[_];for(let m=0,u=S.length;m<u;m++)t.update(S[m],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,_=f.attributes.position,S=0;if(p!==null){let R=p.array;S=p.version;for(let T=0,w=R.length;T<w;T+=3){let $=R[T+0],F=R[T+1],P=R[T+2];d.push($,F,F,P,P,$)}}else if(_!==void 0){let R=_.array;S=_.version;for(let T=0,w=R.length/3-1;T<w;T+=3){let $=T+0,F=T+1,P=T+2;d.push($,F,F,P,P,$)}}else return;let m=new(mh(d)?qr:Xr)(d,1);m.version=S;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Zp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*a,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let m=0;for(let u=0;u<_;u++)m+=p[u];e.update(m,n,1)}function f(d,p,_,S){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/a,p[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,S,0,_);let u=0;for(let R=0;R<_;R++)u+=p[R]*S[R];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Jp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let y=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],T=0;p===!0&&(T=1),_===!0&&(T=2),S===!0&&(T=3);let w=o.attributes.position.count*T,$=1;w>t.maxTextureSize&&($=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let F=new Float32Array(w*$*4*f),P=new Wr(F,w,$,f);P.type=Gn,P.needsUpdate=!0;let g=T*4;for(let b=0;b<f;b++){let O=m[b],it=u[b],Z=R[b],nt=w*$*4*b;for(let ct=0;ct<O.count;ct++){let ht=ct*g;p===!0&&(s.fromBufferAttribute(O,ct),F[nt+ht+0]=s.x,F[nt+ht+1]=s.y,F[nt+ht+2]=s.z,F[nt+ht+3]=0),_===!0&&(s.fromBufferAttribute(it,ct),F[nt+ht+4]=s.x,F[nt+ht+5]=s.y,F[nt+ht+6]=s.z,F[nt+ht+7]=0),S===!0&&(s.fromBufferAttribute(Z,ct),F[nt+ht+8]=s.x,F[nt+ht+9]=s.y,F[nt+ht+10]=s.z,F[nt+ht+11]=Z.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new Xt(w,$)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Kp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Kr=class extends pn{constructor(t,e,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ii),n===void 0&&h===gs&&(n=ms),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vh=new pn,Pc=new Kr(1,1),yh=new Wr,Mh=new Oo,Sh=new Zr,Ic=[],Lc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Nc=new Float32Array(4);function Ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Nc.set(n),i.uniformMatrix2fv(this.addr,!1,Nc),ze(e,n)}}function im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Uc.set(n),i.uniformMatrix3fv(this.addr,!1,Uc),ze(e,n)}}function sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Dc.set(n),i.uniformMatrix4fv(this.addr,!1,Dc),ze(e,n)}}function rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pc.compareFunction=dh,r=Pc):r=vh,e.setTexture2D(t||r,s)}function pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mh,s)}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sh,s)}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yh,s)}function _m(i){switch(i){case 5126:return Qp;case 35664:return jp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(i,t){i.uniform1fv(this.addr,t)}function vm(i,t){let e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function ym(i,t){let e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Mm(i,t){let e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Sm(i,t){let e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bm(i,t){let e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wm(i,t){let e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tm(i,t){i.uniform1iv(this.addr,t)}function Em(i,t){i.uniform2iv(this.addr,t)}function Am(i,t){i.uniform3iv(this.addr,t)}function Cm(i,t){i.uniform4iv(this.addr,t)}function Rm(i,t){i.uniform1uiv(this.addr,t)}function Pm(i,t){i.uniform2uiv(this.addr,t)}function Im(i,t){i.uniform3uiv(this.addr,t)}function Lm(i,t){i.uniform4uiv(this.addr,t)}function Dm(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||vh,r[a])}function Um(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mh,r[a])}function Nm(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Sh,r[a])}function Fm(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yh,r[a])}function Om(i){switch(i){case 5126:return xm;case 35664:return vm;case 35665:return ym;case 35666:return Mm;case 35674:return Sm;case 35675:return bm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Pm;case 36295:return Im;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}var ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_m(e.type)}},Vo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Om(e.type)}},Ho=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function Fc(i,t){i.seq.push(t),i.map[t.id]=t}function Bm(i,t,e){let n=i.name,s=n.length;for(qa.lastIndex=0;;){let r=qa.exec(n),a=qa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fc(e,c===void 0?new ko(o,i,t):new Vo(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ho(o),Fc(e,f)),e=f}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Bm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Oc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zm=37297,km=0;function Vm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bc=new ie;function Hm(i){ge._getMatrix(Bc,ge.workingColorSpace,i);let t=`mat3( ${Bc.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Vm(i.getShaderSource(t),a)}else return s}function Gm(i,t){let e=Hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(i,t){let e;switch(t){case pu:e="Linear";break;case mu:e="Reinhard";break;case gu:e="Cineon";break;case _u:e="ACESFilmic";break;case vu:e="AgX";break;case yu:e="Neutral";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ir=new K;function Xm(){ge.getLuminanceCoefficients(Ir);let i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Ym(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function kc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(Jm,Km)}var $m=new Map;function Km(i,t){let e=oe[t];if(e===void 0){let n=$m.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Go(e)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(i){return i.replace(Qm,jm)}function jm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function t0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function e0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function i0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case fu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function s0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function r0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t0(e),c=e0(e),h=n0(e),f=i0(e),d=s0(e),p=qm(e),_=Ym(r),S=s.createProgram(),m,u,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ks).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ks).join(`
`),u.length>0&&(u+=`
`)):(m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),u=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?oe.tonemapping_pars_fragment:"",e.toneMapping!==ri?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=Go(a),a=kc(a,e),a=Vc(a,e),o=Go(o),o=kc(o,e),o=Vc(o,e),a=Hc(a),o=Hc(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let T=R+m+a,w=R+u+o,$=Oc(s,s.VERTEX_SHADER,T),F=Oc(s,s.FRAGMENT_SHADER,w);s.attachShader(S,$),s.attachShader(S,F),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function P(O){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(S).trim(),Z=s.getShaderInfoLog($).trim(),nt=s.getShaderInfoLog(F).trim(),ct=!0,ht=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,$,F);else{let mt=zc(s,$,"vertex"),X=zc(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+it+`
`+mt+`
`+X)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(Z===""||nt==="")&&(ht=!1);ht&&(O.diagnostics={runnable:ct,programLog:it,vertexShader:{log:Z,prefix:m},fragmentShader:{log:nt,prefix:u}})}s.deleteShader($),s.deleteShader(F),g=new us(s,S),y=Zm(s,S)}let g;this.getUniforms=function(){return g===void 0&&P(this),g};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(S,zm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=$,this.fragmentShader=F,this}var a0=0,Wo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xo(t),e.set(t,n)),n}},Xo=class{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}};function o0(i,t,e,n,s,r,a){let o=new Ws,l=new Wo,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,O,it,Z){let nt=it.fog,ct=Z.geometry,ht=y.isMeshStandardMaterial?it.environment:null,mt=(y.isMeshStandardMaterial?e:t).get(y.envMap||ht),X=mt&&mt.mapping===ra?mt.image.height:null,xt=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let vt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,kt=vt!==void 0?vt.length:0,le=0;ct.morphAttributes.position!==void 0&&(le=1),ct.morphAttributes.normal!==void 0&&(le=2),ct.morphAttributes.color!==void 0&&(le=3);let Rt,ot,_t,Ot;if(xt){let de=Pn[xt];Rt=de.vertexShader,ot=de.fragmentShader}else Rt=y.vertexShader,ot=y.fragmentShader,l.update(y),_t=l.getVertexShaderID(y),Ot=l.getFragmentShaderID(y);let Et=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),$t=Z.isInstancedMesh===!0,ce=Z.isBatchedMesh===!0,we=!!y.map,ee=!!y.matcap,Ae=!!mt,G=!!y.aoMap,Ie=!!y.lightMap,se=!!y.bumpMap,ue=!!y.normalMap,Vt=!!y.displacementMap,ye=!!y.emissiveMap,Ft=!!y.metalnessMap,E=!!y.roughnessMap,v=y.anisotropy>0,Q=y.clearcoat>0,dt=y.dispersion>0,pt=y.iridescence>0,ut=y.sheen>0,zt=y.transmission>0,At=v&&!!y.anisotropyMap,It=Q&&!!y.clearcoatMap,ne=Q&&!!y.clearcoatNormalMap,yt=Q&&!!y.clearcoatRoughnessMap,Lt=pt&&!!y.iridescenceMap,Ht=pt&&!!y.iridescenceThicknessMap,qt=ut&&!!y.sheenColorMap,Dt=ut&&!!y.sheenRoughnessMap,re=!!y.specularMap,jt=!!y.specularColorMap,Me=!!y.specularIntensityMap,k=zt&&!!y.transmissionMap,Ct=zt&&!!y.thicknessMap,at=!!y.gradientMap,ft=!!y.alphaMap,bt=y.alphaTest>0,wt=!!y.alphaHash,Wt=!!y.extensions,Se=ri;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Le={shaderID:xt,shaderType:y.type,shaderName:y.name,vertexShader:Rt,fragmentShader:ot,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:Ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ce,batchingColor:ce&&Z._colorsTexture!==null,instancing:$t,instancingColor:$t&&Z.instanceColor!==null,instancingMorph:$t&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ci,alphaToCoverage:!!y.alphaToCoverage,map:we,matcap:ee,envMap:Ae,envMapMode:Ae&&mt.mapping,envMapCubeUVHeight:X,aoMap:G,lightMap:Ie,bumpMap:se,normalMap:ue,displacementMap:d&&Vt,emissiveMap:ye,normalMapObjectSpace:ue&&y.normalMapType===Tu,normalMapTangentSpace:ue&&y.normalMapType===wu,metalnessMap:Ft,roughnessMap:E,anisotropy:v,anisotropyMap:At,clearcoat:Q,clearcoatMap:It,clearcoatNormalMap:ne,clearcoatRoughnessMap:yt,dispersion:dt,iridescence:pt,iridescenceMap:Lt,iridescenceThicknessMap:Ht,sheen:ut,sheenColorMap:qt,sheenRoughnessMap:Dt,specularMap:re,specularColorMap:jt,specularIntensityMap:Me,transmission:zt,transmissionMap:k,thicknessMap:Ct,gradientMap:at,opaque:y.transparent===!1&&y.blending===ls&&y.alphaToCoverage===!1,alphaMap:ft,alphaTest:bt,alphaHash:wt,combine:y.combine,mapUv:we&&S(y.map.channel),aoMapUv:G&&S(y.aoMap.channel),lightMapUv:Ie&&S(y.lightMap.channel),bumpMapUv:se&&S(y.bumpMap.channel),normalMapUv:ue&&S(y.normalMap.channel),displacementMapUv:Vt&&S(y.displacementMap.channel),emissiveMapUv:ye&&S(y.emissiveMap.channel),metalnessMapUv:Ft&&S(y.metalnessMap.channel),roughnessMapUv:E&&S(y.roughnessMap.channel),anisotropyMapUv:At&&S(y.anisotropyMap.channel),clearcoatMapUv:It&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&S(y.sheenRoughnessMap.channel),specularMapUv:re&&S(y.specularMap.channel),specularColorMapUv:jt&&S(y.specularColorMap.channel),specularIntensityMapUv:Me&&S(y.specularIntensityMap.channel),transmissionMapUv:k&&S(y.transmissionMap.channel),thicknessMapUv:Ct&&S(y.thicknessMap.channel),alphaMapUv:ft&&S(y.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(ue||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!ct.attributes.uv&&(we||ft),fog:!!nt,useFog:y.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Gt,skinning:Z.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:le,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:we&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:ye&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Hn,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function u(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let O in y.defines)b.push(O),b.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(R(b,y),T(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function R(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function T(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function w(y){let b=_[y.type],O;if(b){let it=Pn[b];O=Ms.clone(it.uniforms)}else O=y.uniforms;return O}function $(y,b){let O;for(let it=0,Z=h.length;it<Z;it++){let nt=h[it];if(nt.cacheKey===b){O=nt,++O.usedTimes;break}}return O===void 0&&(O=new r0(i,b,y,r),h.push(O)),O}function F(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function P(y){l.remove(y)}function g(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:w,acquireProgram:$,releaseProgram:F,releaseShaderCache:P,programs:h,dispose:g}}function l0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,p,_,S,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:S,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=S,u.group=m),t++,u}function o(f,d,p,_,S,m){let u=a(f,d,p,_,S,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,_,S,m){let u=a(f,d,p,_,S,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||c0),n.length>1&&n.sort(d||Wc),s.length>1&&s.sort(d||Wc)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function h0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xc,i.set(n,[a])):s>=r.length?(a=new Xc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function u0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new te};break;case"SpotLight":e={position:new K,direction:new K,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function f0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var d0=0;function p0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m0(i){let t=new u0,e=f0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new Te,a=new Te;function o(c){let h=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,S=0,m=0,u=0,R=0,T=0,w=0,$=0,F=0,P=0;c.sort(p0);for(let y=0,b=c.length;y<b;y++){let O=c[y],it=O.color,Z=O.intensity,nt=O.distance,ct=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=it.r*Z,f+=it.g*Z,d+=it.b*Z;else if(O.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(O.sh.coefficients[ht],Z);P++}else if(O.isDirectionalLight){let ht=t.get(O);if(ht.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let mt=O.shadow,X=e.get(O);X.shadowIntensity=mt.intensity,X.shadowBias=mt.bias,X.shadowNormalBias=mt.normalBias,X.shadowRadius=mt.radius,X.shadowMapSize=mt.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=ct,n.directionalShadowMatrix[p]=O.shadow.matrix,R++}n.directional[p]=ht,p++}else if(O.isSpotLight){let ht=t.get(O);ht.position.setFromMatrixPosition(O.matrixWorld),ht.color.copy(it).multiplyScalar(Z),ht.distance=nt,ht.coneCos=Math.cos(O.angle),ht.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ht.decay=O.decay,n.spot[S]=ht;let mt=O.shadow;if(O.map&&(n.spotLightMap[$]=O.map,$++,mt.updateMatrices(O),O.castShadow&&F++),n.spotLightMatrix[S]=mt.matrix,O.castShadow){let X=e.get(O);X.shadowIntensity=mt.intensity,X.shadowBias=mt.bias,X.shadowNormalBias=mt.normalBias,X.shadowRadius=mt.radius,X.shadowMapSize=mt.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=ct,w++}S++}else if(O.isRectAreaLight){let ht=t.get(O);ht.color.copy(it).multiplyScalar(Z),ht.halfWidth.set(O.width*.5,0,0),ht.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=ht,m++}else if(O.isPointLight){let ht=t.get(O);if(ht.color.copy(O.color).multiplyScalar(O.intensity),ht.distance=O.distance,ht.decay=O.decay,O.castShadow){let mt=O.shadow,X=e.get(O);X.shadowIntensity=mt.intensity,X.shadowBias=mt.bias,X.shadowNormalBias=mt.normalBias,X.shadowRadius=mt.radius,X.shadowMapSize=mt.mapSize,X.shadowCameraNear=mt.camera.near,X.shadowCameraFar=mt.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=ct,n.pointShadowMatrix[_]=O.shadow.matrix,T++}n.point[_]=ht,_++}else if(O.isHemisphereLight){let ht=t.get(O);ht.skyColor.copy(O.color).multiplyScalar(Z),ht.groundColor.copy(O.groundColor).multiplyScalar(Z),n.hemi[u]=ht,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let g=n.hash;(g.directionalLength!==p||g.pointLength!==_||g.spotLength!==S||g.rectAreaLength!==m||g.hemiLength!==u||g.numDirectionalShadows!==R||g.numPointShadows!==T||g.numSpotShadows!==w||g.numSpotMaps!==$||g.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=w+$-F,n.spotLightMap.length=$,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,g.directionalLength=p,g.pointLength=_,g.spotLength=S,g.rectAreaLength=m,g.hemiLength=u,g.numDirectionalShadows=R,g.numPointShadows=T,g.numSpotShadows=w,g.numSpotMaps=$,g.numLightProbes=P,n.version=d0++)}function l(c,h){let f=0,d=0,p=0,_=0,S=0,m=h.matrixWorldInverse;for(let u=0,R=c.length;u<R;u++){let T=c[u];if(T.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(T.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let w=n.hemi[S];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:n}}function qc(i){let t=new m0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function g0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qc(i),t.set(s,[o])):r>=a.length?(o=new qc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var qo=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;function v0(i,t,e){let n=new Jr,s=new Xt,r=new Xt,a=new Re,o=new qo({depthPacking:bu}),l=new Yo,c={},h=e.maxTextureSize,f={[ai]:Je,[Je]:ai,[Hn]:Hn},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:_0,fragmentShader:x0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new un;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new We(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let u=this.type;this.render=function(F,P,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||F.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),it=i.state;it.setBlending(Ln),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let Z=u!==Vn&&this.type===Vn,nt=u===Vn&&this.type!==Vn;for(let ct=0,ht=F.length;ct<ht;ct++){let mt=F[ct],X=mt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let xt=X.getFrameExtents();if(s.multiply(xt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,X.mapSize.y=r.y)),X.map===null||Z===!0||nt===!0){let kt=this.type!==Vn?{minFilter:Tn,magFilter:Tn}:{};X.map!==null&&X.map.dispose(),X.map=new Ge(s.x,s.y,kt),X.map.texture.name=mt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let vt=X.getViewportCount();for(let kt=0;kt<vt;kt++){let le=X.getViewport(kt);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),it.viewport(a),X.updateMatrices(mt,kt),n=X.getFrustum(),w(P,g,X.camera,mt,this.type)}X.isPointLightShadow!==!0&&this.type===Vn&&R(X,g),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,O)};function R(F,P){let g=t.update(S);d.defines.VSM_SAMPLES!==F.blurSamples&&(d.defines.VSM_SAMPLES=F.blurSamples,p.defines.VSM_SAMPLES=F.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ge(s.x,s.y)),d.uniforms.shadow_pass.value=F.map.texture,d.uniforms.resolution.value=F.mapSize,d.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(P,null,g,d,S,null),p.uniforms.shadow_pass.value=F.mapPass.texture,p.uniforms.resolution.value=F.mapSize,p.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(P,null,g,p,S,null)}function T(F,P,g,y){let b=null,O=g.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(O!==void 0)b=O;else if(b=g.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let it=b.uuid,Z=P.uuid,nt=c[it];nt===void 0&&(nt={},c[it]=nt);let ct=nt[Z];ct===void 0&&(ct=b.clone(),nt[Z]=ct,P.addEventListener("dispose",$)),b=ct}if(b.visible=P.visible,b.wireframe=P.wireframe,y===Vn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:f[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,g.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let it=i.properties.get(b);it.light=g}return b}function w(F,P,g,y,b){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&b===Vn)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,F.matrixWorld);let Z=t.update(F),nt=F.material;if(Array.isArray(nt)){let ct=Z.groups;for(let ht=0,mt=ct.length;ht<mt;ht++){let X=ct[ht],xt=nt[X.materialIndex];if(xt&&xt.visible){let vt=T(F,xt,y,b);F.onBeforeShadow(i,F,P,g,Z,vt,X),i.renderBufferDirect(g,null,Z,vt,F,X),F.onAfterShadow(i,F,P,g,Z,vt,X)}}}else if(nt.visible){let ct=T(F,nt,y,b);F.onBeforeShadow(i,F,P,g,Z,ct,null),i.renderBufferDirect(g,null,Z,ct,F,null),F.onAfterShadow(i,F,P,g,Z,ct,null)}}let it=F.children;for(let Z=0,nt=it.length;Z<nt;Z++)w(it[Z],P,g,y,b)}function $(F){F.target.removeEventListener("dispose",$);for(let g in c){let y=c[g],b=F.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var y0={[Ja]:$a,[Ka]:to,[Qa]:eo,[fs]:ja,[$a]:Ja,[to]:Ka,[eo]:Qa,[ja]:fs};function M0(i,t){function e(){let k=!1,Ct=new Re,at=null,ft=new Re(0,0,0,0);return{setMask:function(bt){at!==bt&&!k&&(i.colorMask(bt,bt,bt,bt),at=bt)},setLocked:function(bt){k=bt},setClear:function(bt,wt,Wt,Se,Le){Le===!0&&(bt*=Se,wt*=Se,Wt*=Se),Ct.set(bt,wt,Wt,Se),ft.equals(Ct)===!1&&(i.clearColor(bt,wt,Wt,Se),ft.copy(Ct))},reset:function(){k=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let k=!1,Ct=!1,at=null,ft=null,bt=null;return{setReversed:function(wt){if(Ct!==wt){let Wt=t.get("EXT_clip_control");Ct?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let Se=bt;bt=null,this.setClear(Se)}Ct=wt},getReversed:function(){return Ct},setTest:function(wt){wt?Et(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(wt){at!==wt&&!k&&(i.depthMask(wt),at=wt)},setFunc:function(wt){if(Ct&&(wt=y0[wt]),ft!==wt){switch(wt){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=wt}},setLocked:function(wt){k=wt},setClear:function(wt){bt!==wt&&(Ct&&(wt=1-wt),i.clearDepth(wt),bt=wt)},reset:function(){k=!1,at=null,ft=null,bt=null,Ct=!1}}}function s(){let k=!1,Ct=null,at=null,ft=null,bt=null,wt=null,Wt=null,Se=null,Le=null;return{setTest:function(de){k||(de?Et(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(de){Ct!==de&&!k&&(i.stencilMask(de),Ct=de)},setFunc:function(de,Xe,Ke){(at!==de||ft!==Xe||bt!==Ke)&&(i.stencilFunc(de,Xe,Ke),at=de,ft=Xe,bt=Ke)},setOp:function(de,Xe,Ke){(wt!==de||Wt!==Xe||Se!==Ke)&&(i.stencilOp(de,Xe,Ke),wt=de,Wt=Xe,Se=Ke)},setLocked:function(de){k=de},setClear:function(de){Le!==de&&(i.clearStencil(de),Le=de)},reset:function(){k=!1,Ct=null,at=null,ft=null,bt=null,wt=null,Wt=null,Se=null,Le=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],_=null,S=!1,m=null,u=null,R=null,T=null,w=null,$=null,F=null,P=new te(0,0,0),g=0,y=!1,b=null,O=null,it=null,Z=null,nt=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ht=!1,mt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(X)[1]),ht=mt>=1):X.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ht=mt>=2);let xt=null,vt={},kt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Rt=new Re().fromArray(kt),ot=new Re().fromArray(le);function _t(k,Ct,at,ft){let bt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(k,wt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<at;Wt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Ct+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return wt}let Ot={};Ot[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(fs),se(!1),ue(Jl),Et(i.CULL_FACE),G(Ln);function Et(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Gt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function $t(k,Ct){return f[k]!==Ct?(i.bindFramebuffer(k,Ct),f[k]=Ct,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ct),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function ce(k,Ct){let at=p,ft=!1;if(k){at=d.get(Ct),at===void 0&&(at=[],d.set(Ct,at));let bt=k.textures;if(at.length!==bt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Wt=bt.length;wt<Wt;wt++)at[wt]=i.COLOR_ATTACHMENT0+wt;at.length=bt.length,ft=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ft=!0);ft&&i.drawBuffers(at)}function we(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let ee={[Ti]:i.FUNC_ADD,[Jh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};ee[Kh]=i.MIN,ee[Qh]=i.MAX;let Ae={[jh]:i.ZERO,[tu]:i.ONE,[eu]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(k,Ct,at,ft,bt,wt,Wt,Se,Le,de){if(k===Ln){S===!0&&(Gt(i.BLEND),S=!1);return}if(S===!1&&(Et(i.BLEND),S=!0),k!==Zh){if(k!==m||de!==y){if((u!==Ti||w!==Ti)&&(i.blendEquation(i.FUNC_ADD),u=Ti,w=Ti),de)switch(k){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}R=null,T=null,$=null,F=null,P.set(0,0,0),g=0,m=k,y=de}return}bt=bt||Ct,wt=wt||at,Wt=Wt||ft,(Ct!==u||bt!==w)&&(i.blendEquationSeparate(ee[Ct],ee[bt]),u=Ct,w=bt),(at!==R||ft!==T||wt!==$||Wt!==F)&&(i.blendFuncSeparate(Ae[at],Ae[ft],Ae[wt],Ae[Wt]),R=at,T=ft,$=wt,F=Wt),(Se.equals(P)===!1||Le!==g)&&(i.blendColor(Se.r,Se.g,Se.b,Le),P.copy(Se),g=Le),m=k,y=!1}function Ie(k,Ct){k.side===Hn?Gt(i.CULL_FACE):Et(i.CULL_FACE);let at=k.side===Je;Ct&&(at=!at),se(at),k.blending===ls&&k.transparent===!1?G(Ln):G(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ft=k.stencilWrite;o.setTest(ft),ft&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function ue(k){k!==Xh?(Et(i.CULL_FACE),k!==O&&(k===Jl?i.cullFace(i.BACK):k===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),O=k}function Vt(k){k!==it&&(ht&&i.lineWidth(k),it=k)}function ye(k,Ct,at){k?(Et(i.POLYGON_OFFSET_FILL),(Z!==Ct||nt!==at)&&(i.polygonOffset(Ct,at),Z=Ct,nt=at)):Gt(i.POLYGON_OFFSET_FILL)}function Ft(k){k?Et(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function E(k){k===void 0&&(k=i.TEXTURE0+ct-1),xt!==k&&(i.activeTexture(k),xt=k)}function v(k,Ct,at){at===void 0&&(xt===null?at=i.TEXTURE0+ct-1:at=xt);let ft=vt[at];ft===void 0&&(ft={type:void 0,texture:void 0},vt[at]=ft),(ft.type!==k||ft.texture!==Ct)&&(xt!==at&&(i.activeTexture(at),xt=at),i.bindTexture(k,Ct||Ot[k]),ft.type=k,ft.texture=Ct)}function Q(){let k=vt[xt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(k){Rt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Rt.copy(k))}function Dt(k){ot.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ot.copy(k))}function re(k,Ct){let at=c.get(Ct);at===void 0&&(at=new WeakMap,c.set(Ct,at));let ft=at.get(k);ft===void 0&&(ft=i.getUniformBlockIndex(Ct,k.name),at.set(k,ft))}function jt(k,Ct){let ft=c.get(Ct).get(k);l.get(Ct)!==ft&&(i.uniformBlockBinding(Ct,ft,k.__bindingPointIndex),l.set(Ct,ft))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,vt={},f={},d=new WeakMap,p=[],_=null,S=!1,m=null,u=null,R=null,T=null,w=null,$=null,F=null,P=new te(0,0,0),g=0,y=!1,b=null,O=null,it=null,Z=null,nt=null,Rt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Gt,bindFramebuffer:$t,drawBuffers:ce,useProgram:we,setBlending:G,setMaterial:Ie,setFlipSided:se,setCullFace:ue,setLineWidth:Vt,setPolygonOffset:ye,setScissorTest:Ft,activeTexture:E,bindTexture:v,unbindTexture:Q,compressedTexImage2D:dt,compressedTexImage3D:pt,texImage2D:Lt,texImage3D:Ht,updateUBOMapping:re,uniformBlockBinding:jt,texStorage2D:ne,texStorage3D:yt,texSubImage2D:ut,texSubImage3D:zt,compressedTexSubImage2D:At,compressedTexSubImage3D:It,scissor:qt,viewport:Dt,reset:Me}}function Yc(i,t,e,n){let s=S0(n);switch(e){case ah:return i*t;case lh:return i*t;case ch:return i*t*2;case hh:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case Co:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fh:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(i){switch(i){case qn:case ih:return{byteLength:1,components:1};case Hs:case sh:case on:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case Ii:case ul:case Gn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function b0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,v){return p?new OffscreenCanvas(E,v):Hr("canvas")}function S(E,v,Q){let dt=1,pt=Ft(E);if((pt.width>Q||pt.height>Q)&&(dt=Q/Math.max(pt.width,pt.height)),dt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ut=Math.floor(dt*pt.width),zt=Math.floor(dt*pt.height);f===void 0&&(f=_(ut,zt));let At=v?_(ut,zt):f;return At.width=ut,At.height=zt,At.getContext("2d").drawImage(E,0,0,ut,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ut+"x"+zt+")."),At}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){i.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,Q,dt,pt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ut=v;if(v===i.RED&&(Q===i.FLOAT&&(ut=i.R32F),Q===i.HALF_FLOAT&&(ut=i.R16F),Q===i.UNSIGNED_BYTE&&(ut=i.R8)),v===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.R8UI),Q===i.UNSIGNED_SHORT&&(ut=i.R16UI),Q===i.UNSIGNED_INT&&(ut=i.R32UI),Q===i.BYTE&&(ut=i.R8I),Q===i.SHORT&&(ut=i.R16I),Q===i.INT&&(ut=i.R32I)),v===i.RG&&(Q===i.FLOAT&&(ut=i.RG32F),Q===i.HALF_FLOAT&&(ut=i.RG16F),Q===i.UNSIGNED_BYTE&&(ut=i.RG8)),v===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Q===i.UNSIGNED_INT&&(ut=i.RG32UI),Q===i.BYTE&&(ut=i.RG8I),Q===i.SHORT&&(ut=i.RG16I),Q===i.INT&&(ut=i.RG32I)),v===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Q===i.UNSIGNED_INT&&(ut=i.RGB32UI),Q===i.BYTE&&(ut=i.RGB8I),Q===i.SHORT&&(ut=i.RGB16I),Q===i.INT&&(ut=i.RGB32I)),v===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Q===i.BYTE&&(ut=i.RGBA8I),Q===i.SHORT&&(ut=i.RGBA16I),Q===i.INT&&(ut=i.RGBA32I)),v===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),v===i.RGBA){let zt=pt?aa:ge.getTransfer(dt);Q===i.FLOAT&&(ut=i.RGBA32F),Q===i.HALF_FLOAT&&(ut=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ut=zt===be?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function w(E,v){let Q;return E?v===null||v===Ii||v===ms?Q=i.DEPTH24_STENCIL8:v===Gn?Q=i.DEPTH32F_STENCIL8:v===Hs&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ii||v===ms?Q=i.DEPTH_COMPONENT24:v===Gn?Q=i.DEPTH_COMPONENT32F:v===Hs&&(Q=i.DEPTH_COMPONENT16),Q}function $(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tn&&E.minFilter!==In?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function F(E){let v=E.target;v.removeEventListener("dispose",F),g(v),v.isVideoTexture&&h.delete(v)}function P(E){let v=E.target;v.removeEventListener("dispose",P),b(v)}function g(E){let v=n.get(E);if(v.__webglInit===void 0)return;let Q=E.source,dt=d.get(Q);if(dt){let pt=dt[v.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&y(E),Object.keys(dt).length===0&&d.delete(Q)}n.remove(E)}function y(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let Q=E.source,dt=d.get(Q);delete dt[v.__cacheKey],a.memory.textures--}function b(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(v.__webglFramebuffer[dt]))for(let pt=0;pt<v.__webglFramebuffer[dt].length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[dt][pt]);else i.deleteFramebuffer(v.__webglFramebuffer[dt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[dt])}else{if(Array.isArray(v.__webglFramebuffer))for(let dt=0;dt<v.__webglFramebuffer.length;dt++)i.deleteFramebuffer(v.__webglFramebuffer[dt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let dt=0;dt<v.__webglColorRenderbuffer.length;dt++)v.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[dt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=E.textures;for(let dt=0,pt=Q.length;dt<pt;dt++){let ut=n.get(Q[dt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(Q[dt])}n.remove(E)}let O=0;function it(){O=0}function Z(){let E=O;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),O+=1,E}function nt(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ct(E,v){let Q=n.get(E);if(E.isVideoTexture&&Vt(E),E.isRenderTargetTexture===!1&&E.version>0&&Q.__version!==E.version){let dt=E.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(Q,E,v);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+v)}function ht(E,v){let Q=n.get(E);if(E.version>0&&Q.__version!==E.version){ot(Q,E,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+v)}function mt(E,v){let Q=n.get(E);if(E.version>0&&Q.__version!==E.version){ot(Q,E,v);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+v)}function X(E,v){let Q=n.get(E);if(E.version>0&&Q.__version!==E.version){_t(Q,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+v)}let xt={[so]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},vt={[Tn]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},kt={[Eu]:i.NEVER,[Lu]:i.ALWAYS,[Au]:i.LESS,[dh]:i.LEQUAL,[Cu]:i.EQUAL,[Iu]:i.GEQUAL,[Ru]:i.GREATER,[Pu]:i.NOTEQUAL};function le(E,v){if(v.type===Gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===In||v.magFilter===_a||v.magFilter===ur||v.magFilter===Ri||v.minFilter===In||v.minFilter===_a||v.minFilter===ur||v.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,xt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,xt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,xt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,vt[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,vt[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,kt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tn||v.minFilter!==ur&&v.minFilter!==Ri||v.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Rt(E,v){let Q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F));let dt=v.source,pt=d.get(dt);pt===void 0&&(pt={},d.set(dt,pt));let ut=nt(v);if(ut!==E.__cacheKey){pt[ut]===void 0&&(pt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),pt[ut].usedTimes++;let zt=pt[E.__cacheKey];zt!==void 0&&(pt[E.__cacheKey].usedTimes--,zt.usedTimes===0&&y(v)),E.__cacheKey=ut,E.__webglTexture=pt[ut].texture}return Q}function ot(E,v,Q){let dt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(dt=i.TEXTURE_3D);let pt=Rt(E,v),ut=v.source;e.bindTexture(dt,E.__webglTexture,i.TEXTURE0+Q);let zt=n.get(ut);if(ut.version!==zt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Q);let At=ge.getPrimaries(ge.workingColorSpace),It=v.colorSpace===si?null:ge.getPrimaries(v.colorSpace),ne=v.colorSpace===si||At===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let yt=S(v.image,!1,s.maxTextureSize);yt=ye(v,yt);let Lt=r.convert(v.format,v.colorSpace),Ht=r.convert(v.type),qt=T(v.internalFormat,Lt,Ht,v.colorSpace,v.isVideoTexture);le(dt,v);let Dt,re=v.mipmaps,jt=v.isVideoTexture!==!0,Me=zt.__version===void 0||pt===!0,k=ut.dataReady,Ct=$(v,yt);if(v.isDepthTexture)qt=w(v.format===gs,v.type),Me&&(jt?e.texStorage2D(i.TEXTURE_2D,1,qt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,qt,yt.width,yt.height,0,Lt,Ht,null));else if(v.isDataTexture)if(re.length>0){jt&&Me&&e.texStorage2D(i.TEXTURE_2D,Ct,qt,re[0].width,re[0].height);for(let at=0,ft=re.length;at<ft;at++)Dt=re[at],jt?k&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Dt.width,Dt.height,Lt,Ht,Dt.data):e.texImage2D(i.TEXTURE_2D,at,qt,Dt.width,Dt.height,0,Lt,Ht,Dt.data);v.generateMipmaps=!1}else jt?(Me&&e.texStorage2D(i.TEXTURE_2D,Ct,qt,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Lt,Ht,yt.data)):e.texImage2D(i.TEXTURE_2D,0,qt,yt.width,yt.height,0,Lt,Ht,yt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,qt,re[0].width,re[0].height,yt.depth);for(let at=0,ft=re.length;at<ft;at++)if(Dt=re[at],v.format!==wn)if(Lt!==null)if(jt){if(k)if(v.layerUpdates.size>0){let bt=Yc(Dt.width,Dt.height,v.format,v.type);for(let wt of v.layerUpdates){let Wt=Dt.data.subarray(wt*bt/Dt.data.BYTES_PER_ELEMENT,(wt+1)*bt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,wt,Dt.width,Dt.height,1,Lt,Wt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Dt.width,Dt.height,yt.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,qt,Dt.width,Dt.height,yt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Dt.width,Dt.height,yt.depth,Lt,Ht,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,qt,Dt.width,Dt.height,yt.depth,0,Lt,Ht,Dt.data)}else{jt&&Me&&e.texStorage2D(i.TEXTURE_2D,Ct,qt,re[0].width,re[0].height);for(let at=0,ft=re.length;at<ft;at++)Dt=re[at],v.format!==wn?Lt!==null?jt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,qt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?k&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Dt.width,Dt.height,Lt,Ht,Dt.data):e.texImage2D(i.TEXTURE_2D,at,qt,Dt.width,Dt.height,0,Lt,Ht,Dt.data)}else if(v.isDataArrayTexture)if(jt){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,qt,yt.width,yt.height,yt.depth),k)if(v.layerUpdates.size>0){let at=Yc(yt.width,yt.height,v.format,v.type);for(let ft of v.layerUpdates){let bt=yt.data.subarray(ft*at/yt.data.BYTES_PER_ELEMENT,(ft+1)*at/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,yt.width,yt.height,1,Lt,Ht,bt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Lt,Ht,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,yt.width,yt.height,yt.depth,0,Lt,Ht,yt.data);else if(v.isData3DTexture)jt?(Me&&e.texStorage3D(i.TEXTURE_3D,Ct,qt,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Lt,Ht,yt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,yt.width,yt.height,yt.depth,0,Lt,Ht,yt.data);else if(v.isFramebufferTexture){if(Me)if(jt)e.texStorage2D(i.TEXTURE_2D,Ct,qt,yt.width,yt.height);else{let at=yt.width,ft=yt.height;for(let bt=0;bt<Ct;bt++)e.texImage2D(i.TEXTURE_2D,bt,qt,at,ft,0,Lt,Ht,null),at>>=1,ft>>=1}}else if(re.length>0){if(jt&&Me){let at=Ft(re[0]);e.texStorage2D(i.TEXTURE_2D,Ct,qt,at.width,at.height)}for(let at=0,ft=re.length;at<ft;at++)Dt=re[at],jt?k&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Lt,Ht,Dt):e.texImage2D(i.TEXTURE_2D,at,qt,Lt,Ht,Dt);v.generateMipmaps=!1}else if(jt){if(Me){let at=Ft(yt);e.texStorage2D(i.TEXTURE_2D,Ct,qt,at.width,at.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Ht,yt)}else e.texImage2D(i.TEXTURE_2D,0,qt,Lt,Ht,yt);m(v)&&u(dt),zt.__version=ut.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function _t(E,v,Q){if(v.image.length!==6)return;let dt=Rt(E,v),pt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+Q);let ut=n.get(pt);if(pt.version!==ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+Q);let zt=ge.getPrimaries(ge.workingColorSpace),At=v.colorSpace===si?null:ge.getPrimaries(v.colorSpace),It=v.colorSpace===si||zt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ne=v.isCompressedTexture||v.image[0].isCompressedTexture,yt=v.image[0]&&v.image[0].isDataTexture,Lt=[];for(let ft=0;ft<6;ft++)!ne&&!yt?Lt[ft]=S(v.image[ft],!0,s.maxCubemapSize):Lt[ft]=yt?v.image[ft].image:v.image[ft],Lt[ft]=ye(v,Lt[ft]);let Ht=Lt[0],qt=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),re=T(v.internalFormat,qt,Dt,v.colorSpace),jt=v.isVideoTexture!==!0,Me=ut.__version===void 0||dt===!0,k=pt.dataReady,Ct=$(v,Ht);le(i.TEXTURE_CUBE_MAP,v);let at;if(ne){jt&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,re,Ht.width,Ht.height);for(let ft=0;ft<6;ft++){at=Lt[ft].mipmaps;for(let bt=0;bt<at.length;bt++){let wt=at[bt];v.format!==wn?qt!==null?jt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt,0,0,wt.width,wt.height,qt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt,re,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt,0,0,wt.width,wt.height,qt,Dt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt,re,wt.width,wt.height,0,qt,Dt,wt.data)}}}else{if(at=v.mipmaps,jt&&Me){at.length>0&&Ct++;let ft=Ft(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,re,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Lt[ft].width,Lt[ft].height,qt,Dt,Lt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,re,Lt[ft].width,Lt[ft].height,0,qt,Dt,Lt[ft].data);for(let bt=0;bt<at.length;bt++){let Wt=at[bt].image[ft].image;jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt+1,0,0,Wt.width,Wt.height,qt,Dt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt+1,re,Wt.width,Wt.height,0,qt,Dt,Wt.data)}}else{jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,qt,Dt,Lt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,re,qt,Dt,Lt[ft]);for(let bt=0;bt<at.length;bt++){let wt=at[bt];jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt+1,0,0,qt,Dt,wt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt+1,re,qt,Dt,wt.image[ft])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),ut.__version=pt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ot(E,v,Q,dt,pt,ut){let zt=r.convert(Q.format,Q.colorSpace),At=r.convert(Q.type),It=T(Q.internalFormat,zt,At,Q.colorSpace),ne=n.get(v),yt=n.get(Q);if(yt.__renderTarget=v,!ne.__hasExternalTextures){let Lt=Math.max(1,v.width>>ut),Ht=Math.max(1,v.height>>ut);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ut,It,Lt,Ht,v.depth,0,zt,At,null):e.texImage2D(pt,ut,It,Lt,Ht,0,zt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,pt,yt.__webglTexture,0,se(v)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,pt,yt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(E,v,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let dt=v.depthTexture,pt=dt&&dt.isDepthTexture?dt.type:null,ut=w(v.stencilBuffer,pt),zt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=se(v);ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ut,v.width,v.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ut,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ut,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,E)}else{let dt=v.textures;for(let pt=0;pt<dt.length;pt++){let ut=dt[pt],zt=r.convert(ut.format,ut.colorSpace),At=r.convert(ut.type),It=T(ut.internalFormat,zt,At,ut.colorSpace),ne=se(v);Q&&ue(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,It,v.width,v.height):ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,It,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,It,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=n.get(v.depthTexture);dt.__renderTarget=v,(!dt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ct(v.depthTexture,0);let pt=dt.__webglTexture,ut=se(v);if(v.depthTexture.format===cs)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(v.depthTexture.format===gs)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function $t(E){let v=n.get(E),Q=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let dt=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),dt){let pt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,dt.removeEventListener("dispose",pt)};dt.addEventListener("dispose",pt),v.__depthDisposeCallback=pt}v.__boundDepthTexture=dt}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Gt(v.__webglFramebuffer,E)}else if(Q){v.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[dt]),v.__webglDepthbuffer[dt]===void 0)v.__webglDepthbuffer[dt]=i.createRenderbuffer(),Et(v.__webglDepthbuffer[dt],E,!1);else{let pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Et(v.__webglDepthbuffer,E,!1);else{let dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(E,v,Q){let dt=n.get(E);v!==void 0&&Ot(dt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&$t(E)}function we(E){let v=E.texture,Q=n.get(E),dt=n.get(v);E.addEventListener("dispose",P);let pt=E.textures,ut=E.isWebGLCubeRenderTarget===!0,zt=pt.length>1;if(zt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=v.version,a.memory.textures++),ut){Q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(v.mipmaps&&v.mipmaps.length>0){Q.__webglFramebuffer[At]=[];for(let It=0;It<v.mipmaps.length;It++)Q.__webglFramebuffer[At][It]=i.createFramebuffer()}else Q.__webglFramebuffer[At]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Q.__webglFramebuffer=[];for(let At=0;At<v.mipmaps.length;At++)Q.__webglFramebuffer[At]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let At=0,It=pt.length;At<It;At++){let ne=n.get(pt[At]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ue(E)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let At=0;At<pt.length;At++){let It=pt[At];Q.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[At]);let ne=r.convert(It.format,It.colorSpace),yt=r.convert(It.type),Lt=T(It.internalFormat,ne,yt,It.colorSpace,E.isXRRenderTarget===!0),Ht=se(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Q.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(Q.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),le(i.TEXTURE_CUBE_MAP,v);for(let At=0;At<6;At++)if(v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)Ot(Q.__webglFramebuffer[At][It],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,It);else Ot(Q.__webglFramebuffer[At],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let At=0,It=pt.length;At<It;At++){let ne=pt[At],yt=n.get(ne);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),le(i.TEXTURE_2D,ne),Ot(Q.__webglFramebuffer,E,ne,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),m(ne)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(At=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,dt.__webglTexture),le(At,v),v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)Ot(Q.__webglFramebuffer[It],E,v,i.COLOR_ATTACHMENT0,At,It);else Ot(Q.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,At,0);m(v)&&u(At),e.unbindTexture()}E.depthBuffer&&$t(E)}function ee(E){let v=E.textures;for(let Q=0,dt=v.length;Q<dt;Q++){let pt=v[Q];if(m(pt)){let ut=R(E),zt=n.get(pt).__webglTexture;e.bindTexture(ut,zt),u(ut),e.unbindTexture()}}}let Ae=[],G=[];function Ie(E){if(E.samples>0){if(ue(E)===!1){let v=E.textures,Q=E.width,dt=E.height,pt=i.COLOR_BUFFER_BIT,ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(E),At=v.length>1;if(At)for(let It=0;It<v.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let It=0;It<v.length;It++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);let ne=n.get(v[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,Q,dt,0,0,Q,dt,pt,i.NEAREST),l===!0&&(Ae.length=0,G.length=0,Ae.push(i.COLOR_ATTACHMENT0+It),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ae.push(ut),G.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let It=0;It<v.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);let ne=n.get(v[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function se(E){return Math.min(s.maxSamples,E.samples)}function ue(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Vt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function ye(E,v){let Q=E.colorSpace,dt=E.format,pt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Q!==ci&&Q!==si&&(ge.getTransfer(Q)===be?(dt!==wn||pt!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),v}function Ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=it,this.setTexture2D=ct,this.setTexture2DArray=ht,this.setTexture3D=mt,this.setTextureCube=X,this.rebindTextures=ce,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=ue}function w0(i,t){function e(n,s=si){let r,a=ge.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===wn)return i.RGBA;if(n===lh)return i.LUMINANCE;if(n===ch)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===Co||n===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===Po||n===Io||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zo=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},os=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new os;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`,Jo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:E0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$o=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,_=null,S=new Jo,m=e.getContextAttributes(),u=null,R=null,T=[],w=[],$=new Xt,F=null,P=new en;P.viewport=new Re;let g=new en;g.viewport=new Re;let y=[P,g],b=new Zo,O=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let _t=T[ot];return _t===void 0&&(_t=new Vs,T[ot]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(ot){let _t=T[ot];return _t===void 0&&(_t=new Vs,T[ot]=_t),_t.getGripSpace()},this.getHand=function(ot){let _t=T[ot];return _t===void 0&&(_t=new Vs,T[ot]=_t),_t.getHandSpace()};function Z(ot){let _t=w.indexOf(ot.inputSource);if(_t===-1)return;let Ot=T[_t];Ot!==void 0&&(Ot.update(ot.inputSource,ot.frame,c||a),Ot.dispatchEvent({type:ot.type,data:ot.inputSource}))}function nt(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ct);for(let ot=0;ot<T.length;ot++){let _t=w[ot];_t!==null&&(w[ot]=null,T[ot].disconnect(_t))}O=null,it=null,S.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,R=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize($.width,$.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ct),m.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize($),s.renderState.layers===void 0){let _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new Ge(p.framebufferWidth,p.framebufferHeight,{format:wn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let _t=null,Ot=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?gs:cs,Ot=m.stencil?ms:Ii);let Gt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new Ge(d.textureWidth,d.textureHeight,{format:wn,type:qn,depthTexture:new Kr(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ct(ot){for(let _t=0;_t<ot.removed.length;_t++){let Ot=ot.removed[_t],Et=w.indexOf(Ot);Et>=0&&(w[Et]=null,T[Et].disconnect(Ot))}for(let _t=0;_t<ot.added.length;_t++){let Ot=ot.added[_t],Et=w.indexOf(Ot);if(Et===-1){for(let $t=0;$t<T.length;$t++)if($t>=w.length){w.push(Ot),Et=$t;break}else if(w[$t]===null){w[$t]=Ot,Et=$t;break}if(Et===-1)break}let Gt=T[Et];Gt&&Gt.connect(Ot)}}let ht=new K,mt=new K;function X(ot,_t,Ot){ht.setFromMatrixPosition(_t.matrixWorld),mt.setFromMatrixPosition(Ot.matrixWorld);let Et=ht.distanceTo(mt),Gt=_t.projectionMatrix.elements,$t=Ot.projectionMatrix.elements,ce=Gt[14]/(Gt[10]-1),we=Gt[14]/(Gt[10]+1),ee=(Gt[9]+1)/Gt[5],Ae=(Gt[9]-1)/Gt[5],G=(Gt[8]-1)/Gt[0],Ie=($t[8]+1)/$t[0],se=ce*G,ue=ce*Ie,Vt=Et/(-G+Ie),ye=Vt*-G;if(_t.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(ye),ot.translateZ(Vt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),Gt[10]===-1)ot.projectionMatrix.copy(_t.projectionMatrix),ot.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let Ft=ce+Vt,E=we+Vt,v=se-ye,Q=ue+(Et-ye),dt=ee*we/E*Ft,pt=Ae*we/E*Ft;ot.projectionMatrix.makePerspective(v,Q,dt,pt,Ft,E),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function xt(ot,_t){_t===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(_t.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let _t=ot.near,Ot=ot.far;S.texture!==null&&(S.depthNear>0&&(_t=S.depthNear),S.depthFar>0&&(Ot=S.depthFar)),b.near=g.near=P.near=_t,b.far=g.far=P.far=Ot,(O!==b.near||it!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,it=b.far),P.layers.mask=ot.layers.mask|2,g.layers.mask=ot.layers.mask|4,b.layers.mask=P.layers.mask|g.layers.mask;let Et=ot.parent,Gt=b.cameras;xt(b,Et);for(let $t=0;$t<Gt.length;$t++)xt(Gt[$t],Et);Gt.length===2?X(b,P,g):b.projectionMatrix.copy(P.projectionMatrix),vt(ot,b,Et)};function vt(ot,_t,Ot){Ot===null?ot.matrix.copy(_t.matrixWorld):(ot.matrix.copy(Ot.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(_t.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(_t.projectionMatrix),ot.projectionMatrixInverse.copy(_t.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Uo*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ot){l=ot,d!==null&&(d.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(b)};let kt=null;function le(ot,_t){if(h=_t.getViewerPose(c||a),_=_t,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let Et=!1;Ot.length!==b.cameras.length&&(b.cameras.length=0,Et=!0);for(let $t=0;$t<Ot.length;$t++){let ce=Ot[$t],we=null;if(p!==null)we=p.getViewport(ce);else{let Ae=f.getViewSubImage(d,ce);we=Ae.viewport,$t===0&&(t.setRenderTargetTextures(R,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(R))}let ee=y[$t];ee===void 0&&(ee=new en,ee.layers.enable($t),ee.viewport=new Re,y[$t]=ee),ee.matrix.fromArray(ce.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(we.x,we.y,we.width,we.height),$t===0&&(b.matrix.copy(ee.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Et===!0&&b.cameras.push(ee)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let $t=f.getDepthInformation(Ot[0]);$t&&$t.isValid&&$t.texture&&S.init(t,$t,s.renderState)}}for(let Ot=0;Ot<T.length;Ot++){let Et=w[Ot],Gt=T[Ot];Et!==null&&Gt!==void 0&&Gt.update(Et,_t,c||a)}kt&&kt(ot,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}let Rt=new xh;Rt.setAnimationLoop(le),this.setAnimationLoop=function(ot){kt=ot},this.dispose=function(){}}},bi=new mn,C0=new Te;function R0(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,_h(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,R,T,w){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,w)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),S(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,R,T):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Je&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Je&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let R=t.get(u),T=R.envMap,w=R.envMapRotation;T&&(m.envMap.value=T,bi.copy(w),bi.x*=-1,bi.y*=-1,bi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(bi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,R,T){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*R,m.scale.value=T*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,R){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Je&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){let R=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,T){let w=T.program;n.uniformBlockBinding(R,w)}function c(R,T){let w=s[R.id];w===void 0&&(_(R),w=h(R),s[R.id]=w,R.addEventListener("dispose",m));let $=T.program;n.updateUBOMapping(R,$);let F=t.render.frame;r[R.id]!==F&&(d(R),r[R.id]=F)}function h(R){let T=f();R.__bindingPointIndex=T;let w=i.createBuffer(),$=R.__size,F=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,$,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,w),w}function f(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let T=s[R.id],w=R.uniforms,$=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let F=0,P=w.length;F<P;F++){let g=Array.isArray(w[F])?w[F]:[w[F]];for(let y=0,b=g.length;y<b;y++){let O=g[y];if(p(O,F,y,$)===!0){let it=O.__offset,Z=Array.isArray(O.value)?O.value:[O.value],nt=0;for(let ct=0;ct<Z.length;ct++){let ht=Z[ct],mt=S(ht);typeof ht=="number"||typeof ht=="boolean"?(O.__data[0]=ht,i.bufferSubData(i.UNIFORM_BUFFER,it+nt,O.__data)):ht.isMatrix3?(O.__data[0]=ht.elements[0],O.__data[1]=ht.elements[1],O.__data[2]=ht.elements[2],O.__data[3]=0,O.__data[4]=ht.elements[3],O.__data[5]=ht.elements[4],O.__data[6]=ht.elements[5],O.__data[7]=0,O.__data[8]=ht.elements[6],O.__data[9]=ht.elements[7],O.__data[10]=ht.elements[8],O.__data[11]=0):(ht.toArray(O.__data,nt),nt+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,T,w,$){let F=R.value,P=T+"_"+w;if($[P]===void 0)return typeof F=="number"||typeof F=="boolean"?$[P]=F:$[P]=F.clone(),!0;{let g=$[P];if(typeof F=="number"||typeof F=="boolean"){if(g!==F)return $[P]=F,!0}else if(g.equals(F)===!1)return g.copy(F),!0}return!1}function _(R){let T=R.uniforms,w=0,$=16;for(let P=0,g=T.length;P<g;P++){let y=Array.isArray(T[P])?T[P]:[T[P]];for(let b=0,O=y.length;b<O;b++){let it=y[b],Z=Array.isArray(it.value)?it.value:[it.value];for(let nt=0,ct=Z.length;nt<ct;nt++){let ht=Z[nt],mt=S(ht),X=w%$,xt=X%mt.boundary,vt=X+xt;w+=xt,vt!==0&&$-vt<mt.storage&&(w+=$-vt),it.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=w,w+=mt.storage}}}let F=w%$;return F>0&&(w+=$-F),R.__size=w,R.__cache={},this}function S(R){let T={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(T.boundary=4,T.storage=4):R.isVector2?(T.boundary=8,T.storage=8):R.isVector3||R.isColor?(T.boundary=16,T.storage=12):R.isVector4?(T.boundary=16,T.storage=16):R.isMatrix3?(T.boundary=48,T.storage=48):R.isMatrix4?(T.boundary=64,T.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),T}function m(R){let T=R.target;T.removeEventListener("dispose",m);let w=a.indexOf(T.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Qr=class{constructor(t={}){let{canvas:e=Uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),S=new Int32Array(4),m=null,u=null,R=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=ri,this.toneMappingExposure=1;let w=this,$=!1,F=0,P=0,g=null,y=-1,b=null,O=new Re,it=new Re,Z=null,nt=new te(0),ct=0,ht=e.width,mt=e.height,X=1,xt=null,vt=null,kt=new Re(0,0,ht,mt),le=new Re(0,0,ht,mt),Rt=!1,ot=new Jr,_t=!1,Ot=!1,Et=new Te,Gt=new Te,$t=new K,ce=new Re,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Ae(){return g===null?X:1}let G=n;function Ie(M,V){return e.getContext(M,V)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),G===null){let V="webgl2";if(G=Ie(V,M),G===null)throw Ie(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let se,ue,Vt,ye,Ft,E,v,Q,dt,pt,ut,zt,At,It,ne,yt,Lt,Ht,qt,Dt,re,jt,Me,k;function Ct(){se=new qp(G),se.init(),jt=new w0(G,se),ue=new kp(G,se,t,jt),Vt=new M0(G,se),ue.reverseDepthBuffer&&d&&Vt.buffers.depth.setReversed(!0),ye=new Jp(G),Ft=new l0,E=new b0(G,se,Vt,Ft,ue,jt,ye),v=new Hp(w),Q=new Xp(w),dt=new ef(G),Me=new Bp(G,dt),pt=new Yp(G,dt,ye,Me),ut=new Kp(G,pt,dt,ye),qt=new $p(G,ue,E),yt=new Vp(Ft),zt=new o0(w,v,Q,se,ue,Me,yt),At=new R0(w,Ft),It=new h0,ne=new g0(se),Ht=new Op(w,v,Q,Vt,ut,p,l),Lt=new v0(w,ut,ue),k=new P0(G,ye,ue,Vt),Dt=new zp(G,se,ye),re=new Zp(G,se,ye),ye.programs=zt.programs,w.capabilities=ue,w.extensions=se,w.properties=Ft,w.renderLists=It,w.shadowMap=Lt,w.state=Vt,w.info=ye}Ct();let at=new $o(w,G);this.xr=at,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let M=se.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=se.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(ht,mt,!1))},this.getSize=function(M){return M.set(ht,mt)},this.setSize=function(M,V,tt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=M,mt=V,e.width=Math.floor(M*X),e.height=Math.floor(V*X),tt===!0&&(e.style.width=M+"px",e.style.height=V+"px"),this.setViewport(0,0,M,V)},this.getDrawingBufferSize=function(M){return M.set(ht*X,mt*X).floor()},this.setDrawingBufferSize=function(M,V,tt){ht=M,mt=V,X=tt,e.width=Math.floor(M*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,M,V)},this.getCurrentViewport=function(M){return M.copy(O)},this.getViewport=function(M){return M.copy(kt)},this.setViewport=function(M,V,tt,et){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,V,tt,et),Vt.viewport(O.copy(kt).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,V,tt,et){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,V,tt,et),Vt.scissor(it.copy(le).multiplyScalar(X).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(M){Vt.setScissorTest(Rt=M)},this.setOpaqueSort=function(M){xt=M},this.setTransparentSort=function(M){vt=M},this.getClearColor=function(M){return M.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(M=!0,V=!0,tt=!0){let et=0;if(M){let D=!1;if(g!==null){let gt=g.texture.format;D=gt===gl||gt===ml||gt===pl}if(D){let gt=g.texture.type,St=gt===qn||gt===Ii||gt===Hs||gt===ms||gt===fl||gt===dl,Ut=Ht.getClearColor(),Nt=Ht.getClearAlpha(),Yt=Ut.r,Jt=Ut.g,Bt=Ut.b;St?(_[0]=Yt,_[1]=Jt,_[2]=Bt,_[3]=Nt,G.clearBufferuiv(G.COLOR,0,_)):(S[0]=Yt,S[1]=Jt,S[2]=Bt,S[3]=Nt,G.clearBufferiv(G.COLOR,0,S))}else et|=G.COLOR_BUFFER_BIT}V&&(et|=G.DEPTH_BUFFER_BIT),tt&&(et|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),It.dispose(),ne.dispose(),Ft.dispose(),v.dispose(),Q.dispose(),ut.dispose(),Me.dispose(),k.dispose(),zt.dispose(),at.dispose(),at.removeEventListener("sessionstart",ui),at.removeEventListener("sessionend",fi),Kt.stop()};function ft(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;let M=ye.autoReset,V=Lt.enabled,tt=Lt.autoUpdate,et=Lt.needsUpdate,D=Lt.type;Ct(),ye.autoReset=M,Lt.enabled=V,Lt.autoUpdate=tt,Lt.needsUpdate=et,Lt.type=D}function wt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Wt(M){let V=M.target;V.removeEventListener("dispose",Wt),Se(V)}function Se(M){Le(M),Ft.remove(M)}function Le(M){let V=Ft.get(M).programs;V!==void 0&&(V.forEach(function(tt){zt.releaseProgram(tt)}),M.isShaderMaterial&&zt.releaseShaderCache(M))}this.renderBufferDirect=function(M,V,tt,et,D,gt){V===null&&(V=we);let St=D.isMesh&&D.matrixWorld.determinant()<0,Ut=$n(M,V,tt,et,D);Vt.setMaterial(et,St);let Nt=tt.index,Yt=1;if(et.wireframe===!0){if(Nt=pt.getWireframeAttribute(tt),Nt===void 0)return;Yt=2}let Jt=tt.drawRange,Bt=tt.attributes.position,he=Jt.start*Yt,_e=(Jt.start+Jt.count)*Yt;gt!==null&&(he=Math.max(he,gt.start*Yt),_e=Math.min(_e,(gt.start+gt.count)*Yt)),Nt!==null?(he=Math.max(he,0),_e=Math.min(_e,Nt.count)):Bt!=null&&(he=Math.max(he,0),_e=Math.min(_e,Bt.count));let xe=_e-he;if(xe<0||xe===1/0)return;Me.setup(D,et,Ut,tt,Nt);let De,Zt=Dt;if(Nt!==null&&(De=dt.get(Nt),Zt=re,Zt.setIndex(De)),D.isMesh)et.wireframe===!0?(Vt.setLineWidth(et.wireframeLinewidth*Ae()),Zt.setMode(G.LINES)):Zt.setMode(G.TRIANGLES);else if(D.isLine){let Pt=et.linewidth;Pt===void 0&&(Pt=1),Vt.setLineWidth(Pt*Ae()),D.isLineSegments?Zt.setMode(G.LINES):D.isLineLoop?Zt.setMode(G.LINE_LOOP):Zt.setMode(G.LINE_STRIP)}else D.isPoints?Zt.setMode(G.POINTS):D.isSprite&&Zt.setMode(G.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Zt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Zt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Pt=D._multiDrawStarts,_n=D._multiDrawCounts,ae=D._multiDrawCount,ke=Nt?dt.get(Nt).bytesPerElement:1,Qe=Ft.get(et).currentProgram.getUniforms();for(let Fe=0;Fe<ae;Fe++)Qe.setValue(G,"_gl_DrawID",Fe),Zt.render(Pt[Fe]/ke,_n[Fe])}else if(D.isInstancedMesh)Zt.renderInstances(he,xe,D.count);else if(tt.isInstancedBufferGeometry){let Pt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,_n=Math.min(tt.instanceCount,Pt);Zt.renderInstances(he,xe,_n)}else Zt.render(he,xe)};function de(M,V,tt){M.transparent===!0&&M.side===Hn&&M.forceSinglePass===!1?(M.side=Je,M.needsUpdate=!0,Un(M,V,tt),M.side=ai,M.needsUpdate=!0,Un(M,V,tt),M.side=Hn):Un(M,V,tt)}this.compile=function(M,V,tt=null){tt===null&&(tt=M),u=ne.get(tt),u.init(V),T.push(u),tt.traverseVisible(function(D){D.isLight&&D.layers.test(V.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),M!==tt&&M.traverseVisible(function(D){D.isLight&&D.layers.test(V.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),u.setupLights();let et=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let gt=D.material;if(gt)if(Array.isArray(gt))for(let St=0;St<gt.length;St++){let Ut=gt[St];de(Ut,tt,D),et.add(Ut)}else de(gt,tt,D),et.add(gt)}),T.pop(),u=null,et},this.compileAsync=function(M,V,tt=null){let et=this.compile(M,V,tt);return new Promise(D=>{function gt(){if(et.forEach(function(St){Ft.get(St).currentProgram.isReady()&&et.delete(St)}),et.size===0){D(M);return}setTimeout(gt,10)}se.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Xe=null;function Ke(M){Xe&&Xe(M)}function ui(){Kt.stop()}function fi(){Kt.start()}let Kt=new xh;Kt.setAnimationLoop(Ke),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(M){Xe=M,at.setAnimationLoop(M),M===null?Kt.stop():Kt.start()},at.addEventListener("sessionstart",ui),at.addEventListener("sessionend",fi),this.render=function(M,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(V),V=at.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,V,g),u=ne.get(M,T.length),u.init(V),T.push(u),Gt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ot.setFromProjectionMatrix(Gt),Ot=this.localClippingEnabled,_t=yt.init(this.clippingPlanes,Ot),m=It.get(M,R.length),m.init(),R.push(m),at.enabled===!0&&at.isPresenting===!0){let gt=w.xr.getDepthSensingMesh();gt!==null&&zi(gt,V,-1/0,w.sortObjects)}zi(M,V,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(xt,vt),ee=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ee&&Ht.addToRenderList(m,M),this.info.render.frame++,_t===!0&&yt.beginShadows();let tt=u.state.shadowsArray;Lt.render(tt,M,V),_t===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,D=m.transmissive;if(u.setupLights(),V.isArrayCamera){let gt=V.cameras;if(D.length>0)for(let St=0,Ut=gt.length;St<Ut;St++){let Nt=gt[St];ki(et,D,M,Nt)}ee&&Ht.render(M);for(let St=0,Ut=gt.length;St<Ut;St++){let Nt=gt[St];ir(m,M,Nt,Nt.viewport)}}else D.length>0&&ki(et,D,M,V),ee&&Ht.render(M),ir(m,M,V);g!==null&&(E.updateMultisampleRenderTarget(g),E.updateRenderTargetMipmap(g)),M.isScene===!0&&M.onAfterRender(w,M,V),Me.resetDefaultState(),y=-1,b=null,T.pop(),T.length>0?(u=T[T.length-1],_t===!0&&yt.setGlobalState(w.clippingPlanes,u.state.camera)):u=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function zi(M,V,tt,et){if(M.visible===!1)return;if(M.layers.test(V.layers)){if(M.isGroup)tt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(V);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ot.intersectsSprite(M)){et&&ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Gt);let St=ut.update(M),Ut=M.material;Ut.visible&&m.push(M,St,Ut,tt,ce.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ot.intersectsObject(M))){let St=ut.update(M),Ut=M.material;if(et&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ce.copy(M.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ce.copy(St.boundingSphere.center)),ce.applyMatrix4(M.matrixWorld).applyMatrix4(Gt)),Array.isArray(Ut)){let Nt=St.groups;for(let Yt=0,Jt=Nt.length;Yt<Jt;Yt++){let Bt=Nt[Yt],he=Ut[Bt.materialIndex];he&&he.visible&&m.push(M,St,he,tt,ce.z,Bt)}}else Ut.visible&&m.push(M,St,Ut,tt,ce.z,null)}}let gt=M.children;for(let St=0,Ut=gt.length;St<Ut;St++)zi(gt[St],V,tt,et)}function ir(M,V,tt,et){let D=M.opaque,gt=M.transmissive,St=M.transparent;u.setupLightsView(tt),_t===!0&&yt.setGlobalState(w.clippingPlanes,tt),et&&Vt.viewport(O.copy(et)),D.length>0&&Jn(D,V,tt),gt.length>0&&Jn(gt,V,tt),St.length>0&&Jn(St,V,tt),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function ki(M,V,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[et.id]===void 0&&(u.state.transmissionRenderTarget[et.id]=new Ge(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?on:qn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let gt=u.state.transmissionRenderTarget[et.id],St=et.viewport||O;gt.setSize(St.z,St.w);let Ut=w.getRenderTarget();w.setRenderTarget(gt),w.getClearColor(nt),ct=w.getClearAlpha(),ct<1&&w.setClearColor(16777215,.5),w.clear(),ee&&Ht.render(tt);let Nt=w.toneMapping;w.toneMapping=ri;let Yt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),u.setupLightsView(et),_t===!0&&yt.setGlobalState(w.clippingPlanes,et),Jn(M,tt,et),E.updateMultisampleRenderTarget(gt),E.updateRenderTargetMipmap(gt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Bt=0,he=V.length;Bt<he;Bt++){let _e=V[Bt],xe=_e.object,De=_e.geometry,Zt=_e.material,Pt=_e.group;if(Zt.side===Hn&&xe.layers.test(et.layers)){let _n=Zt.side;Zt.side=Je,Zt.needsUpdate=!0,di(xe,tt,et,De,Zt,Pt),Zt.side=_n,Zt.needsUpdate=!0,Jt=!0}}Jt===!0&&(E.updateMultisampleRenderTarget(gt),E.updateRenderTargetMipmap(gt))}w.setRenderTarget(Ut),w.setClearColor(nt,ct),Yt!==void 0&&(et.viewport=Yt),w.toneMapping=Nt}function Jn(M,V,tt){let et=V.isScene===!0?V.overrideMaterial:null;for(let D=0,gt=M.length;D<gt;D++){let St=M[D],Ut=St.object,Nt=St.geometry,Yt=et===null?St.material:et,Jt=St.group;Ut.layers.test(tt.layers)&&di(Ut,V,tt,Nt,Yt,Jt)}}function di(M,V,tt,et,D,gt){M.onBeforeRender(w,V,tt,et,D,gt),M.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(w,V,tt,et,M,gt),D.transparent===!0&&D.side===Hn&&D.forceSinglePass===!1?(D.side=Je,D.needsUpdate=!0,w.renderBufferDirect(tt,V,et,D,M,gt),D.side=ai,D.needsUpdate=!0,w.renderBufferDirect(tt,V,et,D,M,gt),D.side=Hn):w.renderBufferDirect(tt,V,et,D,M,gt),M.onAfterRender(w,V,tt,et,D,gt)}function Un(M,V,tt){V.isScene!==!0&&(V=we);let et=Ft.get(M),D=u.state.lights,gt=u.state.shadowsArray,St=D.state.version,Ut=zt.getParameters(M,D.state,gt,V,tt),Nt=zt.getProgramCacheKey(Ut),Yt=et.programs;et.environment=M.isMeshStandardMaterial?V.environment:null,et.fog=V.fog,et.envMap=(M.isMeshStandardMaterial?Q:v).get(M.envMap||et.environment),et.envMapRotation=et.environment!==null&&M.envMap===null?V.environmentRotation:M.envMapRotation,Yt===void 0&&(M.addEventListener("dispose",Wt),Yt=new Map,et.programs=Yt);let Jt=Yt.get(Nt);if(Jt!==void 0){if(et.currentProgram===Jt&&et.lightsStateVersion===St)return Cn(M,Ut),Jt}else Ut.uniforms=zt.getUniforms(M),M.onBeforeCompile(Ut,w),Jt=zt.acquireProgram(Ut,Nt),Yt.set(Nt,Jt),et.uniforms=Ut.uniforms;let Bt=et.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Bt.clippingPlanes=yt.uniform),Cn(M,Ut),et.needsLights=pi(M),et.lightsStateVersion=St,et.needsLights&&(Bt.ambientLightColor.value=D.state.ambient,Bt.lightProbe.value=D.state.probe,Bt.directionalLights.value=D.state.directional,Bt.directionalLightShadows.value=D.state.directionalShadow,Bt.spotLights.value=D.state.spot,Bt.spotLightShadows.value=D.state.spotShadow,Bt.rectAreaLights.value=D.state.rectArea,Bt.ltc_1.value=D.state.rectAreaLTC1,Bt.ltc_2.value=D.state.rectAreaLTC2,Bt.pointLights.value=D.state.point,Bt.pointLightShadows.value=D.state.pointShadow,Bt.hemisphereLights.value=D.state.hemi,Bt.directionalShadowMap.value=D.state.directionalShadowMap,Bt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Bt.spotShadowMap.value=D.state.spotShadowMap,Bt.spotLightMatrix.value=D.state.spotLightMatrix,Bt.spotLightMap.value=D.state.spotLightMap,Bt.pointShadowMap.value=D.state.pointShadowMap,Bt.pointShadowMatrix.value=D.state.pointShadowMatrix),et.currentProgram=Jt,et.uniformsList=null,Jt}function Vi(M){if(M.uniformsList===null){let V=M.currentProgram.getUniforms();M.uniformsList=us.seqWithValue(V.seq,M.uniforms)}return M.uniformsList}function Cn(M,V){let tt=Ft.get(M);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function $n(M,V,tt,et,D){V.isScene!==!0&&(V=we),E.resetTextureUnits();let gt=V.fog,St=et.isMeshStandardMaterial?V.environment:null,Ut=g===null?w.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:ci,Nt=(et.isMeshStandardMaterial?Q:v).get(et.envMap||St),Yt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Jt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Bt=!!tt.morphAttributes.position,he=!!tt.morphAttributes.normal,_e=!!tt.morphAttributes.color,xe=ri;et.toneMapped&&(g===null||g.isXRRenderTarget===!0)&&(xe=w.toneMapping);let De=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Zt=De!==void 0?De.length:0,Pt=Ft.get(et),_n=u.state.lights;if(_t===!0&&(Ot===!0||M!==b)){let Ue=M===b&&et.id===y;yt.setState(et,M,Ue)}let ae=!1;et.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==_n.state.version||Pt.outputColorSpace!==Ut||D.isBatchedMesh&&Pt.batching===!1||!D.isBatchedMesh&&Pt.batching===!0||D.isBatchedMesh&&Pt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Pt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Pt.instancing===!1||!D.isInstancedMesh&&Pt.instancing===!0||D.isSkinnedMesh&&Pt.skinning===!1||!D.isSkinnedMesh&&Pt.skinning===!0||D.isInstancedMesh&&Pt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Pt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Pt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Pt.instancingMorph===!1&&D.morphTexture!==null||Pt.envMap!==Nt||et.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==yt.numPlanes||Pt.numIntersection!==yt.numIntersection)||Pt.vertexAlphas!==Yt||Pt.vertexTangents!==Jt||Pt.morphTargets!==Bt||Pt.morphNormals!==he||Pt.morphColors!==_e||Pt.toneMapping!==xe||Pt.morphTargetsCount!==Zt)&&(ae=!0):(ae=!0,Pt.__version=et.version);let ke=Pt.currentProgram;ae===!0&&(ke=Un(et,V,D));let Qe=!1,Fe=!1,Hi=!1,me=ke.getUniforms(),Ve=Pt.uniforms;if(Vt.useProgram(ke.program)&&(Qe=!0,Fe=!0,Hi=!0),et.id!==y&&(y=et.id,Fe=!0),Qe||b!==M){Vt.buffers.depth.getReversed()?(Et.copy(M.projectionMatrix),Fu(Et),Ou(Et),me.setValue(G,"projectionMatrix",Et)):me.setValue(G,"projectionMatrix",M.projectionMatrix),me.setValue(G,"viewMatrix",M.matrixWorldInverse);let sn=me.map.cameraPosition;sn!==void 0&&sn.setValue(G,$t.setFromMatrixPosition(M.matrixWorld)),ue.logarithmicDepthBuffer&&me.setValue(G,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&me.setValue(G,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,Fe=!0,Hi=!0)}if(D.isSkinnedMesh){me.setOptional(G,D,"bindMatrix"),me.setOptional(G,D,"bindMatrixInverse");let Ue=D.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),me.setValue(G,"boneTexture",Ue.boneTexture,E))}D.isBatchedMesh&&(me.setOptional(G,D,"batchingTexture"),me.setValue(G,"batchingTexture",D._matricesTexture,E),me.setOptional(G,D,"batchingIdTexture"),me.setValue(G,"batchingIdTexture",D._indirectTexture,E),me.setOptional(G,D,"batchingColorTexture"),D._colorsTexture!==null&&me.setValue(G,"batchingColorTexture",D._colorsTexture,E));let xn=tt.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&qt.update(D,tt,ke),(Fe||Pt.receiveShadow!==D.receiveShadow)&&(Pt.receiveShadow=D.receiveShadow,me.setValue(G,"receiveShadow",D.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ve.envMap.value=Nt,Ve.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&V.environment!==null&&(Ve.envMapIntensity.value=V.environmentIntensity),Fe&&(me.setValue(G,"toneMappingExposure",w.toneMappingExposure),Pt.needsLights&&sr(Ve,Hi),gt&&et.fog===!0&&At.refreshFogUniforms(Ve,gt),At.refreshMaterialUniforms(Ve,et,X,mt,u.state.transmissionRenderTarget[M.id]),us.upload(G,Vi(Pt),Ve,E)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(us.upload(G,Vi(Pt),Ve,E),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&me.setValue(G,"center",D.center),me.setValue(G,"modelViewMatrix",D.modelViewMatrix),me.setValue(G,"normalMatrix",D.normalMatrix),me.setValue(G,"modelMatrix",D.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Ue=et.uniformsGroups;for(let sn=0,Rn=Ue.length;sn<Rn;sn++){let vn=Ue[sn];k.update(vn,ke),k.bind(vn,ke)}}return ke}function sr(M,V){M.ambientLightColor.needsUpdate=V,M.lightProbe.needsUpdate=V,M.directionalLights.needsUpdate=V,M.directionalLightShadows.needsUpdate=V,M.pointLights.needsUpdate=V,M.pointLightShadows.needsUpdate=V,M.spotLights.needsUpdate=V,M.spotLightShadows.needsUpdate=V,M.rectAreaLights.needsUpdate=V,M.hemisphereLights.needsUpdate=V}function pi(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(M,V,tt){Ft.get(M.texture).__webglTexture=V,Ft.get(M.depthTexture).__webglTexture=tt;let et=Ft.get(M);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,V){let tt=Ft.get(M);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(M,V=0,tt=0){g=M,F=V,P=tt;let et=!0,D=null,gt=!1,St=!1;if(M){let Nt=Ft.get(M);if(Nt.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(G.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(Nt.__hasExternalTextures)E.rebindTextures(M,Ft.get(M.texture).__webglTexture,Ft.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Bt=M.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&Ft.has(Bt)&&(M.width!==Bt.image.width||M.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}let Yt=M.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);let Jt=Ft.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Jt[V])?D=Jt[V][tt]:D=Jt[V],gt=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?D=Ft.get(M).__webglMultisampledFramebuffer:Array.isArray(Jt)?D=Jt[tt]:D=Jt,O.copy(M.viewport),it.copy(M.scissor),Z=M.scissorTest}else O.copy(kt).multiplyScalar(X).floor(),it.copy(le).multiplyScalar(X).floor(),Z=Rt;if(Vt.bindFramebuffer(G.FRAMEBUFFER,D)&&et&&Vt.drawBuffers(M,D),Vt.viewport(O),Vt.scissor(it),Vt.setScissorTest(Z),gt){let Nt=Ft.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Nt.__webglTexture,tt)}else if(St){let Nt=Ft.get(M.texture),Yt=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,tt||0,Yt)}y=-1},this.readRenderTargetPixels=function(M,V,tt,et,D,gt,St){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&St!==void 0&&(Ut=Ut[St]),Ut){Vt.bindFramebuffer(G.FRAMEBUFFER,Ut);try{let Nt=M.texture,Yt=Nt.format,Jt=Nt.type;if(!ue.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=M.width-et&&tt>=0&&tt<=M.height-D&&G.readPixels(V,tt,et,D,jt.convert(Yt),jt.convert(Jt),gt)}finally{let Nt=g!==null?Ft.get(g).__webglFramebuffer:null;Vt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(M,V,tt,et,D,gt,St){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&St!==void 0&&(Ut=Ut[St]),Ut){let Nt=M.texture,Yt=Nt.format,Jt=Nt.type;if(!ue.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=M.width-et&&tt>=0&&tt<=M.height-D){Vt.bindFramebuffer(G.FRAMEBUFFER,Ut);let Bt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Bt),G.bufferData(G.PIXEL_PACK_BUFFER,gt.byteLength,G.STREAM_READ),G.readPixels(V,tt,et,D,jt.convert(Yt),jt.convert(Jt),0);let he=g!==null?Ft.get(g).__webglFramebuffer:null;Vt.bindFramebuffer(G.FRAMEBUFFER,he);let _e=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Nu(G,_e,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Bt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,gt),G.deleteBuffer(Bt),G.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,V=null,tt=0){M.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1]);let et=Math.pow(2,-tt),D=Math.floor(M.image.width*et),gt=Math.floor(M.image.height*et),St=V!==null?V.x:0,Ut=V!==null?V.y:0;E.setTexture2D(M,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,St,Ut,D,gt),Vt.unbindTexture()},this.copyTextureToTexture=function(M,V,tt=null,et=null,D=0){M.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,M=arguments[1],V=arguments[2],D=arguments[3]||0,tt=null);let gt,St,Ut,Nt,Yt,Jt,Bt,he,_e,xe=M.isCompressedTexture?M.mipmaps[D]:M.image;tt!==null?(gt=tt.max.x-tt.min.x,St=tt.max.y-tt.min.y,Ut=tt.isBox3?tt.max.z-tt.min.z:1,Nt=tt.min.x,Yt=tt.min.y,Jt=tt.isBox3?tt.min.z:0):(gt=xe.width,St=xe.height,Ut=xe.depth||1,Nt=0,Yt=0,Jt=0),et!==null?(Bt=et.x,he=et.y,_e=et.z):(Bt=0,he=0,_e=0);let De=jt.convert(V.format),Zt=jt.convert(V.type),Pt;V.isData3DTexture?(E.setTexture3D(V,0),Pt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(E.setTexture2DArray(V,0),Pt=G.TEXTURE_2D_ARRAY):(E.setTexture2D(V,0),Pt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let _n=G.getParameter(G.UNPACK_ROW_LENGTH),ae=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ke=G.getParameter(G.UNPACK_SKIP_PIXELS),Qe=G.getParameter(G.UNPACK_SKIP_ROWS),Fe=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,xe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Nt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Yt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Jt);let Hi=M.isDataArrayTexture||M.isData3DTexture,me=V.isDataArrayTexture||V.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Ve=Ft.get(M),xn=Ft.get(V),Ue=Ft.get(Ve.__renderTarget),sn=Ft.get(xn.__renderTarget);Vt.bindFramebuffer(G.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Rn=0;Rn<Ut;Rn++)Hi&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(M).__webglTexture,D,Jt+Rn),M.isDepthTexture?(me&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(V).__webglTexture,D,_e+Rn),G.blitFramebuffer(Nt,Yt,gt,St,Bt,he,gt,St,G.DEPTH_BUFFER_BIT,G.NEAREST)):me?G.copyTexSubImage3D(Pt,D,Bt,he,_e+Rn,Nt,Yt,gt,St):G.copyTexSubImage2D(Pt,D,Bt,he,_e+Rn,Nt,Yt,gt,St);Vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else me?M.isDataTexture||M.isData3DTexture?G.texSubImage3D(Pt,D,Bt,he,_e,gt,St,Ut,De,Zt,xe.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Pt,D,Bt,he,_e,gt,St,Ut,De,xe.data):G.texSubImage3D(Pt,D,Bt,he,_e,gt,St,Ut,De,Zt,xe):M.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,D,Bt,he,gt,St,De,Zt,xe.data):M.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,D,Bt,he,xe.width,xe.height,De,xe.data):G.texSubImage2D(G.TEXTURE_2D,D,Bt,he,gt,St,De,Zt,xe);G.pixelStorei(G.UNPACK_ROW_LENGTH,_n),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ae),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),G.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Fe),D===0&&V.generateMipmaps&&G.generateMipmap(Pt),Vt.unbindTexture()},this.copyTextureToTexture3D=function(M,V,tt=null,et=null,D=0){return M.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,M=arguments[2],V=arguments[3],D=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,V,tt,et,D)},this.initRenderTarget=function(M){Ft.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),Vt.unbindTexture()},this.resetState=function(){F=0,P=0,g=null,Vt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var jr=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ko=class extends Di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zc=new Te,Qo=new Gs,Lr=new _s,Dr=new K,ta=class extends gn{constructor(t=new un,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Zc.copy(s).invert(),Qo.copy(t.ray).applyMatrix4(Zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,S=p;_<S;_++){let m=c.getX(_);Dr.fromBufferAttribute(f,m),Jc(Dr,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,S=p;_<S;_++)Dr.fromBufferAttribute(f,_),Jc(Dr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jc(i,t,e,n,s,r,a){let o=Qo.distanceSqToPoint(i);if(o<e){let l=new K;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Xt:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new K,s=[],r=[],a=[],o=new K,l=new Te;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new K)}r[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function $c(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}var Ys=class extends jo{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set($c(o,l.x,c.x,h.x,f.x),$c(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}};var ea=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new K,d=new K,p=[],_=[],S=[],m=[];for(let u=0;u<=n;u++){let R=[],T=u/n,w=0;u===0&&a===0?w=.5/e:u===n&&l===Math.PI&&(w=-.5/e);for(let $=0;$<=e;$++){let F=$/e;f.x=-t*Math.cos(s+F*r)*Math.sin(a+T*o),f.y=t*Math.cos(a+T*o),f.z=t*Math.sin(s+F*r)*Math.sin(a+T*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),m.push(F+w,1-T),R.push(c++)}h.push(R)}for(let u=0;u<n;u++)for(let R=0;R<e;R++){let T=h[u][R+1],w=h[u][R],$=h[u+1][R],F=h[u+1][R+1];(u!==0||a>0)&&p.push(T,w,F),(u!==n-1||l<Math.PI)&&p.push(w,$,F)}this.setIndex(p),this.setAttribute("position",new nn(_,3)),this.setAttribute("normal",new nn(S,3)),this.setAttribute("uv",new nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ur(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jl:r=t,o=2*e-n;break;case tc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jl:a=t,l=2*n-e;break;case tc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),S=_*_,m=S*_,u=-d*m+2*d*S-d*_,R=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*_+1,T=(-1-p)*m+(1.5+p)*S+.5*_,w=p*m-p*S;for(let $=0;$!==o;++$)r[$]=u*a[h+$]+R*a[c+$]+T*a[l+$]+w*a[f+$];return r}},el=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},nl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&I0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let _=0;_!==n;++_){let S=e[f+_];if(S!==e[d+_]||S!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Do;var Ni=class extends En{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=kr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends En{};il.prototype.ValueTypeName="color";var sl=class extends En{};sl.prototype.ValueTypeName="number";var rl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)li.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends En{InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends En{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=kr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends En{};al.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},L0=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Kc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Kc(){return performance.now()}var xl="\\[\\]\\.:\\/",D0=new RegExp("["+xl+"]","g"),vl="[^"+xl+"]",U0="[^"+xl.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",vl),F0=/(WCOD+)?/.source.replace("WCOD",U0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),z0=new RegExp("^"+N0+F0+O0+B0+"$"),k0=["material","materials","bones","map"],cl=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=cl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);var Qc=new Te,sa=class{constructor(t,e,n=0,s=1/0){this.ray=new Gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qc),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(jc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hl(t[s],this,n,e);return n.sort(jc),n}};function jc(i,t){return i.distance-t.distance}function hl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)hl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},H0=new qs(-1,1,1,-1,0,1),yl=class extends un{constructor(){super(),this.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nn([0,2,0,0,2,0],2))}},G0=new yl,bs=class{constructor(t){this._mesh=new We(G0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,H0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ws=class extends An{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ms.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new bs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Js=class extends An{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ca=class extends An{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ha=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Xt);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ws(la),this.copyPass.material.blending=Ln,this.clock=new ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Js!==void 0&&(a instanceof Js?n=!0:a instanceof ca&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ua=class extends An{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new te}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var bh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ts=class i extends An{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(r,a,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Ge(r,a,{type:on});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ge(r,a,{type:on});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=bh;this.highPassUniforms=Ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Xt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=la;this.copyUniforms=Ms.clone(h.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new te,this.oldClearAlpha=1,this.basic=new xs,this.fsQuad=new bs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ts.BlurDirectionX=new Xt(1,0);Ts.BlurDirectionY=new Xt(0,1);function Ml(i,t){let e=null,n={an:0,incl:null,w:960,h:600,ox:0,oy:.035,lg:1,pt:1},s={"#tela":i,".trilha":document.createElement("div"),"#auto":document.createElement("button"),"#som":document.createElement("button"),".topo img":t,cl:{add(){},remove(){}}},r={},a=!1,o=!1,l=()=>{},c=1920,h=1080,f=P=>s[P],d=()=>[],p=[],_=Array(19).fill(""),S=-2.25,m=window.__poster?32e4:matchMedia("(pointer:coarse)").matches?9e4:22e4,u=Math.floor(m*.012),R=(P,g=0,y=1)=>Math.min(y,Math.max(g,P)),T=(P,g,y)=>P+(g-P)*y,w=(P,g,y)=>(y=R((y-P)/(g-P)),y*y*(3-2*y)),$;try{$=new Qr({canvas:f("#tela"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__poster})}catch{}$?F():s.cl.remove("viva");function F(){s.cl.add("viva"),$.outputColorSpace=ci;let P=7,g=()=>{P=P+1831565813|0;let x=Math.imul(P^P>>>15,1|P);return x=x+Math.imul(x^x>>>7,61|x)^x,((x^x>>>14)>>>0)/4294967296},y=()=>Math.sqrt(-2*Math.log(1-g()))*Math.cos(6.28318*g()),b=(x,A)=>{let L=Math.sin(x*127.1+A*311.7)*43758.5453;return L-Math.floor(L)},O=(x,A)=>{let L=Math.floor(x),W=Math.floor(A),N=x-L,Y=A-W;return N=N*N*(3-2*N),Y=Y*Y*(3-2*Y),T(T(b(L,W),b(L+1,W),N),T(b(L,W+1),b(L+1,W+1),N),Y)},it=[.02,.36,1],Z=[.24,.66,1],nt=[.8,.92,1],ct=[1,.035,.06],ht=[1,.62,.25],mt=()=>({p:new Float32Array(m*3),n:new Float32Array(m*4),c:new Float32Array(m*3)}),X=(x,A,L,W,N,Y,J=1,rt=0,q=0,z=0,H=0)=>{let I=A*3,C=A*4;x.p[I]=L,x.p[I+1]=W,x.p[I+2]=N,x.c[I]=Y[0]*J,x.c[I+1]=Y[1]*J,x.c[I+2]=Y[2]*J,x.n[C]=rt,x.n[C+1]=q,x.n[C+2]=z,x.n[C+3]=H},xt=x=>{P=99;for(let A=m-u;A<m;A++)X(x,A,(g()-.5)*15,S+.1+g()*6.5,(g()-.5)*13,g()<.08?ct:Z,.35+g()*.5)},vt=m-u;function kt(){let x=mt();P=11;for(let A=0;A+2<vt;A+=3){let L=g()<.17,W=L?Math.sqrt(-2*Math.log(1-g()))*.27:.35+3.5*Math.pow(g(),.72),N=Math.floor(g()*3)*2.0944,Y=L?g()*6.283:N+Math.log(W+.35)*2.5+y()*(.2+.16/W)+(g()<.28?y()*.9:0),J=Math.cos(Y)*W,rt=Math.sin(Y)*W,q=y()*(L?.24:.055+.05*O(J*2,rt*2))*(1+W*.12),z=.5+1.1*O(J*1.7+9,rt*1.7+4),H=L?g()<.5?nt:ht:g()<.012?ct:g()<.25?nt:g()<.5?Z:it,I=(L?.95:.82*z)*(g()<.02?3:1);for(let C=0;C<3;C++){let B=C*2.0943951,U=Math.cos(B),st=Math.sin(B);X(x,A+C,J*U+rt*st,q,-J*st+rt*U,H,I)}}return xt(x),x}function le(){let x=mt();P=21;let A=(W,N)=>{let Y=N+.28,J=Math.atan2(Y,W),rt=Math.hypot(W*1.12,Y*(Y>0?.8:.93)+.1*Math.sin(W*2.2)),q=N+2.6+.55*Math.cos(W*1.15),z=w(-.55,-1.55,N);return rt=T(rt,2.75-q*.95+0,z*.85),rt+.085*Math.sin(J*2+rt*2.6)+.1*(O(W*1.3+5,N*1.3)-.5)},L=0;for(;L<vt;){let W=(g()*2-1)*1.62,N=(g()*2-1)*2.12,Y=(W/1.62)**2+(N/2.12)**2;if(Y>1)continue;let J=A(W,N)*7.6,rt=Math.cos(J*6.28318);if(rt<.12||O(W*5.5+40,N*5.5)<.17||O(W*19,N*19)<.13)continue;let z=w(1,.8,Y);if(g()>.12+.88*z)continue;let H=w(.12,.9,rt),I=.85*Math.sqrt(Math.max(0,1-Y*.92))-.42+.045*H,C=W*.52,B=N*.3,U=.8,st=.004,j=(A(W+st,N)-A(W-st,N))/(2*st),lt=(A(W,N+st)-A(W,N-st))/(2*st),Mt=Math.sin(J*6.28318)*.55;C+=j*Mt,B+=lt*Mt;let Qt=Math.hypot(C,B,U),pe=Math.floor(J+.5),ve=Math.atan2(N+.28,W),je=pe==6&&ve>-.5&&ve<2.45;X(x,L++,W,N+.05,I+y()*.012,je?ct:g()<.16?nt:g()<.55?Z:it,je?2.1:.5+.75*H,C/Qt,B/Qt,U/Qt)}return xt(x),x}let Rt=(...x)=>new K(...x);function ot(x,A,L,W,N,Y){let J=g()*2-1,rt=g()*6.283,q=g();W>.075&&(q<.42?J=(Math.floor(g()*7)+.5)/7*2-1:q<.84&&(rt=Math.floor(g()*10)/10*6.283));let z=Math.sqrt(Math.max(0,1-J*J)),H=z*Math.cos(rt),I=J,C=z*Math.sin(rt);X(x,A,L.x+H*W,L.y+I*W,L.z+C*W,N,Y,H,I,C)}function _t(x,A,L,W,N,Y,J,rt){let q=W.clone().sub(L),z=q.length(),H=Math.min(.42,z),I=g(),C=L.clone().addScaledVector(q,T(H/2/z,1-H/2/z,I));X(x,A,C.x+y()*J,C.y+y()*J,C.z+y()*J,N,Y,q.x/z*H,q.y/z*H,q.z/z*H,rt||1)}let Ot=[],Et=[];function Gt(){let x=mt();P=31;let A=[];for(;A.length<88;){let j,lt=-1;for(let Mt=0;Mt<16;Mt++){let Qt=Rt(g()*2-1,g()*2-1,g()*2-1);if(Qt.length()>1)continue;Qt.multiply(Rt(2.5,2,2.3));let pe=A.length?Math.min(...A.map(ve=>ve.distanceTo(Qt))):9;pe>lt&&(lt=pe,j=Qt)}j&&A.push(j)}A.forEach(j=>j.y+=.1);let L=new Map,W=A.map(()=>[]);A.forEach((j,lt)=>A.map((Mt,Qt)=>[j.distanceTo(Mt),Qt]).sort((Mt,Qt)=>Mt[0]-Qt[0]).slice(1,4).forEach(([,Mt])=>L.set(Math.min(lt,Mt)+"-"+Math.max(lt,Mt),[lt,Mt]))),L.forEach(([j,lt])=>{W[j].push(lt),W[lt].push(j)});let N=A.reduce((j,lt,Mt)=>lt.x-.4*lt.z<A[j].x-.4*A[j].z?Mt:j,0),Y=new Map([[N,-1]]),J=[N];for(let j of J)for(let lt of W[j])Y.has(lt)||(Y.set(lt,j),J.push(lt));let rt=[...Y.keys()].reduce((j,lt)=>A[lt].x+.5*A[lt].z+.3*A[lt].y>A[j].x+.5*A[j].z+.3*A[j].y?lt:j,N),q=[];for(let j=rt;j!=-1;j=Y.get(j))q.push(j);Ot=A,Et=q;let z=new Set(q.slice(1).map((j,lt)=>Math.min(j,q[lt])+"-"+Math.max(j,q[lt]))),H=[...L].filter(([j])=>!z.has(j)).map(([,j])=>j),I=A.map((j,lt)=>q.includes(lt)?.105:.042+.075*g()**2),C=A.map((j,lt)=>lt).filter(j=>!q.includes(j)),B=H.map(([j,lt])=>A[j].distanceTo(A[lt])),U=0,st=B.map(j=>U+=j);for(let j=0;j<vt;j++){let lt=g();if(lt<.44){let Mt=C[Math.floor(g()*C.length)];ot(x,j,A[Mt],I[Mt],Mt%4?Z:nt,1.35)}else if(lt<.55){let Mt=q[Math.floor(g()*q.length)];ot(x,j,A[Mt],I[Mt],ct,1.9)}else if(lt<.66){let Mt=Math.floor(g()*(q.length-1));_t(x,j,A[q[Mt+1]],A[q[Mt]],ct,1.9,.0034,1.6)}else{let Mt=g()*U,Qt=st.findIndex(je=>je>=Mt),[pe,ve]=H[Qt];_t(x,j,A[pe],A[ve],it,.95,.0012,.7)}}return xt(x),x}function $t(){let x=mt();P=41;let A=[...Array(6)].map((W,N)=>{let Y=N/6*6.28318+.52;return{a:Y,x:Math.sin(Y)*2.75,z:Math.cos(Y)*2.75,v:N==1}}),L=(W,N,Y)=>{let J=T(2.4,.78,N),rt=S+.55+.32*Y-Math.sin(N*3.1416)*(.38+.2*Y)+N*.75,q=(Y-1)*.16*Math.sin(N*3.1416);return Rt(Math.sin(W.a)*J+Math.cos(W.a)*q,rt,Math.cos(W.a)*J-Math.sin(W.a)*q)};for(let W=0;W<vt;W++){let N=g();if(N<.46){let Y=A[Math.floor(g()*6)],J=.36,rt=1.95,q=g(),z,H,I,C=0,B=0,U=0,st=1;if(q<.26){let Mt=Math.floor(g()*4),Qt=g();if(g()<.5)z=Mt&1?J:-J,I=Mt&2?J:-J,H=Qt*rt;else{H=g()<.5?0:rt;let pe=(Qt*2-1)*J;Mt<2?(z=pe,I=Mt?J:-J):(I=pe,z=Mt&1?J:-J)}st=2}else{let Mt=Math.floor(g()*4),Qt=Mt*1.5708;C=Math.sin(Qt),U=Math.cos(Qt);let pe=13,ve=Math.floor(g()*pe),je=(ve+.5)*rt/pe,Kn=b(ve+Mt*9,Y.a*50),_i=(g()*2-1)*J*.84;H=je,q<.62?(H=je+(g()<.5?-1:1)*rt/pe*.33,st=.75):q<.8?(_i=(g()<.5?-1:1)*J*.84,H=je+(g()*2-1)*rt/pe*.33,st=.75):(_i=-J*.72+J*1.3*Kn*g(),st=1.5),z=C*J+Math.cos(Qt)*_i,I=U*J-Math.sin(Qt)*_i}let j=Math.cos(Y.a),lt=Math.sin(Y.a);X(x,W,Y.x+z*j+I*lt,S+.03+H,Y.z-z*lt+I*j,Y.v?ct:st>1.9?nt:Z,(Y.v?1.2:.8)*st,C*j+U*lt,B,-C*lt+U*j)}else if(N<.68){let Y=A[Math.floor(g()*6)],J=Math.floor(g()*3),rt=g()*.94,q=L(Y,rt,J),z=L(Y,rt+.06,J),H=z.clone().sub(q);X(x,W,q.x+y()*.0028,q.y+y()*.0028,q.z+y()*.0028,Y.v?ct:g()<.2?nt:Z,1.15,H.x*1.7,H.y*1.7,H.z*1.7,1.3)}else if(N<.8){let Y=Math.floor(g()*3),J=[1.35,1.18,1.02][Y],rt=[-1.75,-1.45,-1.15][Y],q=g()*6.283;X(x,W,Math.cos(q)*J+y()*.0025,rt+y()*.0025,Math.sin(q)*J+y()*.0025,nt,1,-Math.sin(q)*.4,0,Math.cos(q)*.4,1)}else{let Y=g()*2-1,J=g()*6.283,rt=Math.sqrt(1-Y*Y),q=Math.round(Y*7)/7,z=g()<.5,H=z?q:Y,I=Math.sqrt(Math.max(0,1-H*H)),C=z?J:Math.round(J/6.283*16)/16*6.283;X(x,W,I*Math.cos(C)*.92,H*.92+.35,I*Math.sin(C)*.92,N>.97?ct:g()<.25?nt:Z,1.15,I*Math.cos(C),H,I*Math.sin(C))}}return xt(x),x}function ce(){let x=mt();P=51;let A=new Ys([[0,0],[.42,0],[.45,.07],[.42,.14],[.33,.19],[.31,.26],[.21,.38],[.155,.8],[.135,1.25],[.26,1.31],[.26,1.36],[.145,1.42],[.185,1.6],[.3,1.86],[.25,1.88],[.1,1.8],[0,1.8]].map(J=>new Xt(...J))).getPoints(500),L=0,W=[];for(let J=1;J<A.length;J++)L+=(Math.abs(A[J].x)+Math.abs(A[J-1].x)+.03)*A[J].distanceTo(A[J-1]),W.push(L);let N=1.98,Y=S+.02;for(let J=0;J<vt;J++){let rt=g();if(rt<.7){let q=g()*L,z=0,H=W.length-1;for(;z<H;){let Kn=z+H>>1;W[Kn]<q?z=Kn+1:H=Kn}let I=g();I<.6&&(z=Math.min(W.length-1,Math.round(z/7)*7));let C=A[z],B=A[z+1],U=I<.6?0:g(),st=Math.abs(T(C.x,B.x,U)),j=T(C.y,B.y,U),lt=B.x-C.x,Mt=B.y-C.y,Qt=Math.hypot(lt,Mt)||1,pe=I>=.6&&I<.93?Math.floor(g()*40)/40*6.2832:g()*6.283,ve=Mt/Qt,je=-lt/Qt;X(x,J,Math.cos(pe)*st*N,Y+j*N,Math.sin(pe)*st*N,g()<.35?nt:Z,.95,Math.cos(pe)*ve,je,Math.sin(pe)*ve)}else if(rt<.79){let q=Math.floor(g()*10),z=q/9*6.283,H=q==9?Rt(0,1.95,0):Rt(Math.cos(z)*.275,1.9,Math.sin(z)*.275);ot(x,J,H.multiplyScalar(N).add(Rt(0,Y,0)),(q==9?.105:.052)*N,q==9?ct:nt,q==9?1.9:1.3)}else{let q,z;do q=Math.floor(g()*8),z=Math.floor(g()*8);while((q+z)%2);let H=g()<.45,I=g(),C=g(),B=.86,U=I,st=C;H?g()<.5?U=g()<.5?.02:.98:st=g()<.5?.02:.98:g()<.5?U=Math.round(U*12)/12*.96+.02:st=Math.round(st*12)/12*.96+.02;let j=q==6&&z==5;X(x,J,(q-3.5-.5+U)*B,S+.02,(z-3.5-.5+st)*B,j?ct:it,j?1.6:H?1.5:.3)}}return xt(x),x}function we(x){let A=mt(),L=1.55,W=S+.024,N=new Float32Array(vt);P=51;for(let H=0;H<vt;H++)N[H]=g();let Y=[...Array(9)].map((H,I)=>{let C=-1.08+I/8*2.65;return[Math.max(0,Math.cos(C)*.245),1.13+Math.sin(C)*.245]}),J=x?[[0,0],[.42,0],[.45,.07],[.42,.14],[.33,.19],[.31,.26],[.21,.38],[.155,.8],[.135,1.25],[.26,1.31],[.26,1.36],[.145,1.42],[.185,1.6],[.3,1.86],[.25,1.88],[.1,1.8],[0,1.8]]:[[0,0],[.4,0],[.43,.07],[.4,.14],[.31,.19],[.29,.26],[.19,.38],[.125,.6],[.11,.76],[.24,.82],[.24,.87],...Y],rt=new Ys(J.map(H=>new Xt(...H))).getPoints(500),q=0,z=[];for(let H=1;H<rt.length;H++)q+=(Math.abs(rt[H].x)+Math.abs(rt[H-1].x)+.03)*rt[H].distanceTo(rt[H-1]),z.push(q);P=52;for(let H=0;H<vt;H++){if(N[H]>=.7)continue;let I=g()*q,C=g(),B=g(),U=g(),st=g(),j=0,lt=z.length-1;for(;j<lt;){let ga=j+lt>>1;z[ga]<I?j=ga+1:lt=ga}C<.6&&(j=Math.min(z.length-1,Math.round(j/7)*7));let Mt=rt[j],Qt=rt[j+1],pe=C<.6?0:B,ve=Math.abs(T(Mt.x,Qt.x,pe)),je=T(Mt.y,Qt.y,pe),Kn=Qt.x-Mt.x,_i=Qt.y-Mt.y,Yl=Math.hypot(Kn,_i)||1,hr=C>=.6&&C<.93?Math.floor(U*40)/40*6.2832:U*6.283,Zl=_i/Yl,Wh=-Kn/Yl;X(A,H,Math.cos(hr)*ve*L,W+je*L,Math.sin(hr)*ve*L,st<.35?nt:Z,.95,Math.cos(hr)*Zl,Wh,Math.sin(hr)*Zl)}P=53;for(let H=0;H<vt;H++){if(N[H]<.7||N[H]>=.79)continue;if(!x){ot(A,H,Rt(0,1.13*L+W,0),.245*L,nt,.8);continue}let I=Math.floor(g()*10),C=I/9*6.283,B=I==9?Rt(0,1.95,0):Rt(Math.cos(C)*.275,1.9,Math.sin(C)*.275);ot(A,H,B.multiplyScalar(L).add(Rt(0,W,0)),(I==9?.105:.052)*L,I==9?ct:nt,I==9?1.9:1.3)}P=54;for(let H=0;H<vt;H++){if(N[H]<.79)continue;let I,C;do I=Math.floor(g()*6),C=Math.floor(g()*6);while((I+C)%2);let B=g()<.45,U=g(),st=g(),j=1.3,lt=U,Mt=st;B?g()<.5?lt=g()<.5?.02:.98:Mt=g()<.5?.02:.98:g()<.5?lt=Math.round(lt*16)/16*.96+.02:Mt=Math.round(Mt*16)/16*.96+.02,X(A,H,(I-3+lt)*j,S+.012,(C-3+Mt)*j,it,B?1.5:.3)}return xt(A),A}let ee=1.25,Ae=-.18;function G(){let x=mt();P=71;let A=ee/2,L=.028,W=[[0,-A,A,ee,A,A],[-A,0,-A,A,ee,A],[A,0,-A,A,ee,A],[0,A,A,ee,A,A]];for(let N=0;N<vt;N++){let Y=g();if(Y<.11){ot(x,N,Rt(0,Ae,0),.36,Y<.02?ct:nt,1.5);continue}let J=Math.floor(g()*4),[rt,q,z,...H]=W[J],I=H.map(lt=>lt-L),C=J==3,B=g(),U=[0,0,0],st=[0,0,0],j;if(B<.36){let lt=I[0]+I[1]+I[2],Mt=g()*lt,Qt=Mt<I[0]?0:Mt<I[0]+I[1]?1:2;for(let pe=0;pe<3;pe++)U[pe]=pe==Qt?(g()*2-1)*I[pe]:(g()<.5?-1:1)*I[pe];j=1.75}else{let lt=[I[1]*I[2],I[0]*I[2],I[0]*I[1]],Mt=g()*(lt[0]+lt[1]+lt[2]),Qt=Mt<lt[0]?0:Mt<lt[0]+lt[1]?1:2,pe=g()<.5?-1:1;for(let ve=0;ve<3;ve++)U[ve]=ve==Qt?pe*I[ve]:(g()*2-1)*I[ve];if(st[Qt]=pe,B<.93){let ve=(Qt+1+Math.floor(g()*2))%3,je=ee/5;U[ve]=Math.max(-I[ve],Math.min(I[ve],Math.round((U[ve]+H[ve])/je)*je-H[ve]))}j=B<.93?1.7:.8}X(x,N,rt+U[0],Ae+q+U[1],z+U[2],C?ct:j>1.5?g()<.6?nt:Z:g()<.55?Z:it,(C?1.35:.85)*j,st[0],st[1],st[2],-(J+1))}return xt(x),x}let Ie=[[-74,-52],[8,-84],[62,-14],[-18,18],[-92,46],[28,78],[102,58]].map(x=>[x[0]/33,x[1]/33]),se=[1,1.45,.95,1.7,.8,1.25,1.1],ue=[[0,1],[0,3],[1,2],[2,3],[3,4],[3,5],[2,6],[5,6]];function Vt(){let x=mt();P=91;let A=.4;for(let L=0;L<vt;L++){let W=g();if(W<.7){let N=Math.floor(g()*7),Y=se[N],[J,rt]=Ie[N],q=g(),z,H,I,C=0,B=0,U=0,st;if(q<.36){if(g()*(16*A+4*Y)<4*Y)z=g()<.5?-A:A,I=g()<.5?-A:A,H=g()*Y;else{let lt=(g()*2-1)*A,Mt=g()<.5?-A:A;H=g()<.5?0:Y,g()<.5?(z=lt,I=Mt):(z=Mt,I=lt)}st=1.8}else if(q<.56)B=1,H=Y,z=(g()*2-1)*A,I=(g()*2-1)*A,g()<.8&&(g()<.5?z=Math.round(z/A*3)/3*A:I=Math.round(I/A*3)/3*A),st=1.3;else{let j=Math.floor(g()*4)*1.5708;C=Math.round(Math.sin(j)),U=Math.round(Math.cos(j));let lt=(g()*2-1)*A;H=g()*Y;let Mt=A*2/3;g()<.9&&(g()<.5?lt=Math.round(lt/A*3)/3*A:H=Math.min(Y,Math.round(H/Mt)*Mt)),z=C*A+(C?0:lt),I=U*A+(C?lt:0),st=1.25}X(x,L,J+z,S+.03+H,rt+I,st>1.5?g()<.6?nt:Z:g()<.5?Z:it,st,C,B,U,-(10+N))}else if(W<.78){let N=Math.floor(g()*7),[Y,J]=Ie[N],rt=A*1.32,q=(g()*2-1)*rt,z=g()<.5?-rt:rt,H=g()<.5;X(x,L,Y+(H?q:z),S+.013,J+(H?z:q),it,1.1)}else if(W<.82){let N=Math.floor(g()*7);ot(x,L,Rt(Ie[N][0],S+.03+se[N],Ie[N][1]),.075,nt,1.4);let Y=L*4;x.n[Y+3]=-(10+N)}else{let N=Math.floor(g()*8),[Y,J]=ue[N],rt=g();X(x,L,T(Ie[Y][0],Ie[J][0],rt)+y()*.0022,S+.03+T(se[Y],se[J],rt)+y()*.0022,T(Ie[Y][1],Ie[J][1],rt)+y()*.0022,it,1.35,rt,0,0,-(20+N))}}return xt(x),x}let ye=[[0,[[316,248.2],[317.1,250.4],[318.5,253.9],[322.1,256.8],[326.1,258],[324.8,260.5],[322.1,260.7],[320.7,259],[319,258.8],[316,258.8]]],[0,[[347,162.7],[346.2,165.3],[345.5,168.7],[345.5,172],[344.9,172.8],[344.7,174.9],[344.5,176.7],[348.1,179.6],[347.7,182],[349.4,183.6],[349.3,185.3],[346.6,189.8],[342.4,191.7],[336.8,192.5],[333.7,192.1],[334.3,194.3],[333.7,197],[334.2,198.9],[332.5,200.2],[329.7,200.7],[327,199.4],[325.9,200.3],[326.3,204.1],[328.2,205.2],[329.7,204],[330.5,206],[328,207.2],[325.7,209.6],[325.3,213.5],[324.6,215.6],[322,215.7],[319.8,217.7],[318.9,220.7],[321.7,223.7],[324.4,224.6],[323.4,228.3],[320.1,230.7],[318.3,235.8],[315.7,237.5],[314.6,239.6],[315.5,244.2],[317.3,246.9],[316.2,246.7],[313.6,245.9],[306.7,245.3],[305.6,242.7],[305.6,239.3],[303.8,239.6],[302.8,238],[302.5,233.4],[304.7,231.5],[305.6,228.8],[305.2,226.7],[306.7,223.1],[307.8,217.7],[307.5,215.4],[308.7,214.6],[308.4,213.2],[307.1,212.4],[308,210.7],[306.7,209.3],[306.1,204.8],[307.2,204.1],[306.7,199.5],[307.4,195.7],[308.2,192.5],[309.8,191.1],[309,187.7],[309,184.4],[311.1,182.1],[311,179.2],[312.7,175.9],[312.7,172.8],[311.9,172.2],[310.6,166.4],[312.4,163.1],[312.1,159.9],[313.1,157],[315,154],[316.9,152],[316.1,150.8],[316.7,149.8],[316.6,144.6],[319.6,143.1],[320.6,139.9],[320.3,139.1],[322.6,136.4],[326.3,137.1],[328,139.3],[329.1,136.9],[332.3,137],[332.7,137.7],[337.9,142.6],[340.2,143.1],[343.6,145.4],[346.5,146.6],[346.9,148],[344.2,152.8],[347,153.6],[350.2,154.1],[352.4,153.6],[354.9,151.2],[355.4,148.4],[356.8,147.8],[358.2,149.6],[358.1,152.1],[355.8,153.9],[353.9,155.2],[350.7,158.3]]],[0,[[316,248.2],[316,258.8],[319,258.8],[320.7,259],[319.8,261],[317.4,262.5],[316,262.3],[314.3,261.9],[312.3,260.5],[309.3,259.7],[305.8,257],[302.9,254.4],[299,249.2],[301.3,250.1],[305.3,253.3],[309,255],[310.5,252.8],[311.4,249.6],[314,247.7]]],[0,[[313.3,123.7],[314.7,125.7],[315,127.8],[316.5,129.1],[315.6,132],[317.1,135.4],[318.3,139.6],[320.3,139.1],[320.6,139.9],[319.6,143.1],[316.6,144.6],[316.7,149.8],[316.1,150.8],[316.9,152],[315,154],[313.1,157],[312.1,159.9],[312.4,163.1],[310.6,166.4],[311.9,172.2],[312.7,172.8],[312.7,175.9],[311,179.2],[311.1,182.1],[309,184.4],[309,187.7],[309.8,191.1],[308.2,192.5],[307.4,195.7],[306.7,199.5],[307.2,204.1],[306.1,204.8],[306.7,209.3],[308,210.7],[307.1,212.4],[308.4,213.2],[308.7,214.6],[307.5,215.4],[307.8,217.7],[306.7,223.1],[305.2,226.7],[305.6,228.8],[304.7,231.5],[302.5,233.4],[302.8,238],[303.8,239.6],[305.6,239.3],[305.6,242.7],[306.7,245.3],[313.6,245.9],[316.2,246.7],[313.7,246.6],[312.3,247.8],[309.8,249.4],[309.3,253.8],[308.1,254],[304.9,252.4],[301.7,249.1],[298.2,246.5],[297.3,243.6],[298.1,241],[296.7,238],[296.4,230.6],[297.6,226.6],[300.5,223.3],[296.3,222.2],[298.9,218.6],[299.9,212],[303,213.3],[304.5,205.3],[302.6,204.3],[301.7,209.1],[300,208.5],[300.8,203.1],[301.8,196.2],[303.1,193.7],[302.3,190.2],[302,186.2],[303.2,186.1],[305,180.4],[306.9,174.9],[308.1,169.9],[307.4,165],[308.3,162.3],[307.9,158.3],[309.6,154.4],[310.1,148.3],[311,141.9],[311.9,135.1],[311.7,130.1],[311.1,126],[312.5,125.2]]],[0,[[307.3,16.8],[307.6,18.5],[307.4,19.6],[306.7,20.1],[307.4,21],[307.3,21.8],[305.5,21.3],[304.1,21.5],[302.4,21.3],[301.1,21.8],[299.6,20.9],[299.8,20],[302.4,20.4],[304.6,20.6],[305.6,20],[304.3,18.7],[304.3,17.5],[302.5,17.1],[303.2,16.2],[304.9,16.4]]],[0,[[307.3,21.8],[307.4,21],[306.7,20.1],[307.4,19.6],[307.6,18.5],[307.3,16.8],[307.7,16.3],[309.9,16.3],[311.5,17.1],[312.3,17],[312.8,18.1],[314.3,18],[314.2,18.9],[315.5,19],[316.9,20.1],[315.8,21.3],[314.5,20.7],[313.2,20.8],[312.3,20.7],[311.8,21.2],[310.7,21.4],[310.3,20.7],[309.3,21.1],[308.2,23.1],[307.5,22.6]]],[0,[[286.9,-4.8],[288.2,-5],[290.1,-4.9],[290.1,-4.1],[287.1,-3.6]]],[0,[[290.2,-5.5],[292.4,-4.1],[292,-1.9],[291.4,-2.3],[291.5,-3.9],[290.2,-5.2]]],[0,[[289.1,.1],[289.9,.2],[290.9,2.8],[290.9,4.6],[290.2,4.7],[289.5,3],[288.5,2.1]]],[0,[[336.9,244.6],[340.3,241.9],[342.7,243],[344.4,241.2],[346.6,243.2],[345.8,244.8],[342,246.2],[340.7,244.6],[338.3,246.7]]],[0,[[179.5,-23.4],[182.7,-23.6],[186.3,-24],[186.1,-23.3],[190.3,-21.7],[196.7,-19.4],[202.3,-19.4],[204.6,-19.4],[204.6,-20.8],[209.4,-20.8],[210.5,-19.6],[211.9,-18.6],[213.6,-17.1],[214.5,-15.4],[215.2,-13.6],[216.7,-12.7],[219,-11.7],[220.8,-14.2],[223.1,-14.3],[225,-13],[226.4,-10.8],[227.4,-8.9],[229.1,-7.1],[229.7,-4.9],[230.5,-3.4],[232.7,-2.5],[234.7,-1.8],[235.8,-1.9],[234.7,.8],[234.2,3],[234,7.1],[233.7,8.6],[234.2,10.3],[235.1,11.7],[235.6,14.1],[237.5,16.3],[238.2,18],[239.3,19.5],[242.3,20.3],[243.4,21.5],[245.9,20.7],[248,20.4],[250.1,19.8],[251.9,19.3],[253.7,18.1],[254.4,16.4],[254.6,13.9],[255.1,13],[257,12.2],[260,11.5],[262.5,11.6],[264.2,11.3],[264.8,12],[264.7,13.4],[263.2,15.2],[262.6,17],[263.1,17.6],[262.7,18.8],[262,21.2],[261.2,20.4],[260.7,20.4],[260.1,20.5],[259.1,22.3],[258.6,21.9],[258.3,22.1],[258.3,22.5],[255.7,22.5],[253.1,22.5],[253,24.1],[251.8,24.1],[252.8,25.1],[253.9,25.8],[254.2,26.4],[254.6,26.6],[254.6,27.6],[250.9,27.6],[249.6,30],[250,30.5],[249.7,31.2],[249.6,32.1],[246.4,28.9],[245,28],[242.7,27.2],[241.1,27.4],[238.8,28.5],[237.4,28.8],[235.4,28.1],[233.3,27.5],[230.7,26.2],[228.6,25.7],[225.4,24.4],[223,23],[222.3,22.2],[220.8,22],[217.9,21.1],[216.7,19.7],[213.7,18],[212.3,16.1],[211.6,14.7],[212.6,14.4],[212.3,13.5],[212.9,12.7],[212.9,11.7],[212,10.3],[211.7,9.1],[210.8,7.6],[208.3,4.6],[205.5,2.1],[204.1,.2],[201.7,-1],[201.2,-1.7],[201.6,-3.7],[200.2,-4.4],[198.5,-5.9],[197.8,-8.1],[196.3,-8.4],[194.6,-10.1],[193.3,-11.6],[193.2,-12.6],[191.7,-15.1],[190.7,-17.6],[190.7,-18.8],[188.7,-20.2],[187.8,-20],[186.2,-20.9],[185.7,-19.6],[186.2,-18],[186.5,-15.5],[187.4,-14.2],[189.5,-12],[190,-11.2],[190.4,-11],[190.8,-9.9],[191.3,-9.9],[191.8,-7.9],[192.7,-7.1],[193.3,-6],[195.1,-4.4],[196,-1.4],[196.8,-.1],[197.6,1.3],[197.8,2.9],[199.1,3],[200.2,4.4],[201.3,5.8],[201.2,6.3],[200,7.5],[199.5,7.4],[198.8,5.6],[196.9,3.8],[194.9,2.3],[193.5,1.6],[193.6,-.6],[193.1,-2.3],[191.8,-3.3],[189.9,-4.7],[189.5,-4.3],[188.8,-5.1],[187,-5.9],[185.4,-7.7],[185.6,-7.9],[186.7,-7.8],[187.8,-9],[187.9,-10.4],[185.7,-12.7],[184.1,-13.6],[183,-15.6],[182,-17.8],[180.7,-20.4]]],[0,[[347,162.7],[348.8,162.3],[351.6,164.9],[352.6,164.8],[355.5,166.9],[357.8,168.7],[359.4,171],[358.1,172.6],[358.9,174.5],[357.7,176.6],[354.5,178.5],[352.4,177.8],[350.9,178.2],[348.3,176.7],[346.4,176.8],[344.7,174.9],[344.9,172.8],[345.5,172],[345.5,168.7],[346.2,165.3]]],[1,[[358.9,174.5],[358.1,172.6],[359.4,171],[357.8,168.7],[355.5,166.9],[352.6,164.8],[351.6,164.9],[348.8,162.3],[347,162.7],[350.7,158.3],[353.9,155.2],[355.8,153.9],[358.1,152.1],[358.2,149.6],[356.8,147.8],[355.4,148.4],[355.9,146.6],[356.3,144.8],[356.3,143.1],[355.3,142.5],[354.3,143],[353.2,142.9],[352.9,141.7],[352.6,138.9],[352.1,138],[350.2,137.2],[349,137.8],[346.1,137.2],[346.3,133.1],[345.4,131.4],[346.3,130.8],[346,129.1],[346.8,127.8],[347.3,125.4],[346.6,123.6],[345.1,122.8],[344.8,121.6],[345.2,119.9],[339.8,119.8],[338.7,116.4],[339.6,116.3],[339.5,115.1],[339,114.2],[338.9,112.6],[337.2,111.7],[335.4,111.7],[334.3,110.9],[332.4,110.3],[331.3,109.2],[328.1,108.8],[325.1,106.2],[325.3,104.3],[325,103.2],[325.3,101],[321.6,101.5],[320.1,102.6],[317.6,103.7],[317,104.6],[315.5,104.7],[313.5,104.4],[311.9,104.9],[310.6,104.6],[310.8,100.2],[308.5,101.9],[306,101.9],[304.9,100.3],[303.1,100.2],[303.7,98.9],[302.1,97.2],[300.9,94.7],[301.7,94.1],[301.7,92.9],[303.4,92.1],[303.1,90.6],[303.8,89.6],[304,88.3],[307.2,86.4],[309.5,85.8],[309.9,85.4],[312.4,85.5],[313.7,77.8],[313.8,76.6],[313.3,75],[312.1,73.9],[312.1,71.9],[313.7,71.4],[314.2,71.7],[314.3,70.7],[312.7,70.4],[312.7,68.6],[318.1,68.7],[319.1,67.7],[319.8,68.6],[320.4,70.2],[320.9,69.9],[322.5,71.4],[324.7,71.2],[325.2,70.3],[327.3,69.7],[328.5,69.2],[328.8,68],[330.8,67.2],[330.6,66.6],[328.3,66.4],[327.9,64.6],[328,62.7],[326.7,62],[327.2,61.7],[329.3,62.1],[331.6,62.8],[332.4,62.1],[334.4,61.7],[337.5,60.6],[338.6,59.6],[338.2,58.8],[339.7,58.7],[340.3,59.3],[340,60.5],[340.9,61],[341.6,62.3],[340.8,63.3],[340.3,65.7],[341.1,67.1],[341.3,68.4],[343,69.7],[344.4,69.9],[344.7,69.3],[345.6,69.2],[346.9,68.7],[347.8,67.9],[349.3,68.2],[350,68.1],[351.5,68.3],[351.8,67.7],[351.3,67.2],[351.6,66.4],[352.7,66.6],[354.1,66.3],[355.7,66.9],[356.9,67.5],[357.8,66.7],[358.4,66.9],[358.8,67.6],[360.1,67.4],[361.2,66.4],[362.1,64.3],[363.7,61.7],[364.7,61.6],[365.4,63.1],[367,68.1],[368.5,68.5],[368.5,70.5],[366.4,72.8],[367.3,73.6],[372.3,74.1],[372.4,76.9],[374.5,75.1],[378.1,76.1],[382.7,77.8],[384.1,79.4],[383.7,81],[386.9,80.1],[392.4,81.6],[396.6,81.5],[400.8,83.8],[404.4,87],[406.5,87.8],[408.9,87.9],[409.9,88.8],[410.9,92.4],[411.4,94.1],[410.2,98.8],[408.8,100.7],[404.8,104.7],[403.1,107.9],[401,110.4],[400.3,110.5],[399.5,112.6],[399.7,118.1],[398.9,122.6],[398.6,124.5],[397.7,125.7],[397.2,129.7],[394.4,133.6],[393.9,136.7],[391.6,138],[390.9,139.9],[387.9,139.8],[383.5,141],[381.5,142.4],[378.3,143.3],[375,145.7],[372.6,148.8],[372.2,151.2],[372.7,152.9],[372.2,156.1],[371.5,157.7],[369.6,159.5],[366.4,165.2],[364,167.8],[362.1,169.4],[360.8,172.5]]],[0,[[313.5,104.4],[315.5,104.7],[317,104.6],[317.6,103.7],[320.1,102.6],[321.6,101.5],[325.3,101],[325,103.2],[325.3,104.3],[325.1,106.2],[328.1,108.8],[331.3,109.2],[332.4,110.3],[334.3,110.9],[335.4,111.7],[337.2,111.7],[338.9,112.6],[339,114.2],[339.5,115.1],[339.6,116.3],[338.7,116.4],[339.8,119.8],[345.2,119.9],[344.8,121.6],[345.1,122.8],[346.6,123.6],[347.3,125.4],[346.8,127.8],[346,129.1],[346.3,130.8],[345.4,131.4],[345.4,130.5],[342.8,129],[340.1,128.9],[335.2,129.8],[333.9,132.4],[333.8,134],[332.7,137.7],[332.3,137],[329.1,136.9],[328,139.3],[326.3,137.1],[322.6,136.4],[320.3,139.1],[318.3,139.6],[317.1,135.4],[315.6,132],[316.5,129.1],[315,127.8],[314.7,125.7],[313.3,123.7],[315.1,120.5],[313.9,118],[314.5,117.1],[314,116],[315.1,114.5],[315.2,112.1],[315.3,110],[315.9,109.1]]],[0,[[312.4,85.5],[309.9,85.4],[309.5,85.8],[307.2,86.4],[304,88.3],[303.8,89.6],[303.1,90.6],[303.4,92.1],[301.7,92.9],[301.7,94.1],[300.9,94.7],[302.1,97.2],[303.7,98.9],[303.1,100.2],[304.9,100.3],[306,101.9],[308.5,101.9],[310.8,100.2],[310.6,104.6],[311.9,104.9],[313.5,104.4],[315.9,109.1],[315.3,110],[315.2,112.1],[315.1,114.5],[314,116],[314.5,117.1],[313.9,118],[315.1,120.5],[313.3,123.7],[312.5,125.2],[311.1,126],[308.3,124.2],[308,123],[302.4,120.1],[297.4,116.9],[295.2,115.1],[294.1,112.7],[294.5,111.9],[292.1,108.1],[289.4,102.8],[286.7,97.1],[285.6,95.8],[284.7,93.7],[282.5,91.9],[280.5,90.7],[281.4,89.5],[280,86.8],[280.9,84.8],[283.1,83],[283.5,84.2],[282.7,84.9],[282.8,85.9],[283.9,85.7],[285.1,86],[286.2,87.4],[287.8,86.2],[288.4,84.3],[290.1,81.9],[293.5,80.8],[296.5,77.8],[297.4,76],[297,73.9],[297.8,73.6],[299.6,74.9],[300.5,76.2],[301.8,77],[303.5,79.9],[305.6,80.3],[307.1,79.5],[308.2,80],[309.8,79.8],[312,81.1],[310.2,84],[311,84]]],[0,[[320.9,69.9],[320.4,70.2],[319.8,68.6],[319.1,67.7],[318.1,68.7],[312.7,68.6],[312.7,70.4],[314.3,70.7],[314.2,71.7],[313.7,71.4],[312.1,71.9],[312.1,73.9],[313.3,75],[313.8,76.6],[313.7,77.8],[312.4,85.5],[311,84],[310.2,84],[312,81.1],[309.8,79.8],[308.2,80],[307.1,79.5],[305.6,80.3],[303.5,79.9],[301.8,77],[300.5,76.2],[299.6,74.9],[297.8,73.6],[297,73.9],[295.8,73.2],[294.4,72.3],[293.6,72.7],[291.2,72.3],[290.6,71.1],[290,71.1],[287.2,69.5],[286.8,68.7],[287.9,68.5],[287.8,67],[288.4,66],[289.8,65.8],[291,64.1],[292.1,62.6],[291,61.9],[291.6,60.3],[290.9,57.7],[291.5,57],[291.1,54.6],[290,53],[290.3,51.7],[291.2,51.9],[291.8,51],[291.1,49.4],[291.5,48.9],[292.9,49],[295,47],[296.2,46.7],[296.2,45.8],[296.7,43.4],[298.3,42],[300.1,42],[300.3,41.4],[302.5,41.6],[304.7,40.2],[305.8,39.5],[307.2,38.2],[308.2,38.3],[308.9,39.1],[308.4,40.1],[306.6,40.5],[305.9,42],[304.8,42.8],[304,43.9],[303.6,45.9],[302.8,47.6],[304.3,47.8],[304.6,49.1],[305.3,49.7],[305.5,50.8],[305.2,51.9],[305.3,52.5],[306,52.7],[306.6,53.7],[310.2,53.4],[311.9,53.8],[313.9,56.2],[315,55.9],[317,56.1],[318.6,55.8],[319.6,56.2],[319.1,57.8],[318.5,58.7],[318.3,60.7],[318.8,62.6],[319.6,63.5],[319.7,64.1],[318.3,65.5],[319.3,66.1],[320.1,67.1]]],[0,[[291.5,48.9],[291.1,49.4],[291.8,51],[291.2,51.9],[290.3,51.7],[290,53],[289,52.2],[288.4,50.7],[289.1,49.9],[288.4,49.7],[287.9,48.8],[286.5,48],[285.2,48.2],[284.7,49.2],[283.5,49.9],[282.9,50],[282.7,50.6],[284,52.1],[283.2,52.5],[282.8,52.9],[281.5,53.1],[281,51.4],[280.7,51.8],[279.7,51.7],[279.2,50.5],[278,50.3],[277.3,50],[276.1,50],[276,50.6],[275.7,50.2],[275.8,49.6],[276,49.1],[275.9,48.5],[276.4,48.2],[275.8,47.8],[275.8,46.6],[276.8,46.4],[277.9,47.4],[277.8,48],[278.9,48.1],[279.2,47.9],[280,48.6],[281.3,48.4],[282.5,47.7],[284.2,47.1],[285.2,46.3],[286.8,46.4],[286.7,46.7],[288.2,46.8],[289.5,47.3],[290.4,48.1]]],[0,[[276.8,46.4],[275.8,46.6],[275.8,47.8],[276.4,48.2],[275.9,48.5],[276,49.1],[275.8,49.6],[275.7,50.2],[274.1,49.6],[273.6,49],[273.9,48.5],[273.8,47.9],[273,47.2],[271.9,46.6],[270.9,46.2],[270.7,45.4],[270,44.9],[270.2,45.7],[269.6,46.4],[269,45.6],[268.1,45.3],[267.7,44.8],[267.7,43.9],[268.1,43],[267.3,42.6],[267.9,42],[268.4,41.7],[270.2,42.4],[270.9,42],[271.8,42.3],[272.2,42.9],[273,43.1],[273.7,42.5],[274.4,44],[275.5,45.2]]],[0,[[273.7,42.5],[273,43.1],[272.2,42.9],[271.8,42.3],[270.9,42],[270.2,42.4],[268.4,41.7],[267.9,42],[267,41.1],[265.6,40],[265,39],[263.8,38.1],[262.4,36.8],[262.7,36.3],[263.2,36.8],[263.4,36.6],[264.3,36.5],[264.6,35.8],[265.1,35.8],[265,34.4],[265.7,34.3],[266.2,34.3],[266.9,33.5],[267.7,34.1],[268,33.8],[268.5,33.4],[269.5,32.6],[269.5,32],[269.8,32],[270.2,31.3],[270.4,31.3],[270.9,31.7],[271.5,31.8],[272.1,31.5],[272.8,31.5],[273.8,31.1],[274.2,30.7],[275.1,30.7],[274.9,31],[274.8,31.7],[275.1,32.7],[274.4,33.7],[274.1,34.9],[274,36.2],[274.2,36.9],[274.2,38.2],[273.8,38.5],[273.5,39.7],[273.7,40.5],[273.2,41.2],[273.3,42]]],[0,[[275.1,30.7],[274.2,30.7],[273.8,31.1],[272.8,31.5],[272.1,31.5],[271.5,31.8],[270.9,31.7],[270.4,31.3],[270.2,31.3],[269.8,32],[269.5,32],[269.5,32.6],[268.5,33.4],[268,33.8],[267.7,34.1],[266.9,33.5],[266.2,34.3],[265.7,34.3],[265,34.4],[265.1,35.8],[264.6,35.8],[264.3,36.5],[263.4,36.6],[262.9,35.7],[262.1,35.4],[262.3,34.3],[261.9,33.9],[261.3,33.7],[260.1,34.1],[260,33.7],[259.1,33.2],[258.5,32.7],[257.7,32.4],[258.3,31.7],[258,31.1],[258.3,30.5],[259.6,29.7],[260.9,28.6],[261.2,28.7],[261.8,28.2],[262.6,28.2],[262.8,28.4],[263.3,28.3],[264.6,28.5],[265.9,28.5],[266.8,28.1],[267.1,27.8],[268,28],[268.7,28.1],[269.4,28.1],[270,27.8],[271.3,28.2],[271.7,28.3],[272.6,28.8],[273.4,29.5],[274.4,29.9]]],[0,[[257.7,32.4],[258.5,32.7],[259.1,33.2],[260,33.7],[260.1,34.1],[261.3,33.7],[261.9,33.9],[262.3,34.3],[262.1,35.4],[261.8,36.1],[260.1,36.1],[259.1,35.8],[258,35.2],[256.4,35],[255.6,34.4],[255.7,34],[256.7,33.3],[257.2,32.9],[257,32.6]]],[0,[[249.6,32.1],[249.7,31.2],[250,30.5],[249.6,30],[250.9,27.6],[254.6,27.6],[254.6,26.6],[254.2,26.4],[253.9,25.8],[252.8,25.1],[251.8,24.1],[253,24.1],[253.1,22.5],[255.7,22.5],[258.3,22.5],[258.3,24.8],[258,28.1],[258.9,28.1],[259.8,28.7],[260,28.2],[260.9,28.6],[259.6,29.7],[258.3,30.5],[258,31.1],[258.3,31.7],[257.7,32.4],[257,32.6],[257.2,32.9],[256.7,33.3],[255.7,34],[255.6,34.4],[254.2,33.9],[252.4,33.8],[251.1,33.3]]],[0,[[258.3,22.5],[258.3,22.1],[258.6,21.9],[259.1,22.3],[260.1,20.5],[260.7,20.4],[260.7,20.9],[261.2,20.9],[261.1,21.7],[260.7,23],[260.9,23.4],[260.6,24.5],[260.8,24.8],[260.5,26.3],[259.9,27],[259.4,27.1],[258.9,28.1],[258,28.1],[258.3,24.8]]],[0,[[338.2,58.8],[338.6,59.6],[337.5,60.6],[334.4,61.7],[332.4,62.1],[331.6,62.8],[329.3,62.1],[327.2,61.7],[326.7,62],[328,62.7],[327.9,64.6],[328.3,66.4],[330.6,66.6],[330.8,67.2],[328.8,68],[328.5,69.2],[327.3,69.7],[325.2,70.3],[324.7,71.2],[322.5,71.4],[320.9,69.9],[320.1,67.1],[319.3,66.1],[318.3,65.5],[319.7,64.1],[319.6,63.5],[318.8,62.6],[318.3,60.7],[318.5,58.7],[319.1,57.8],[319.6,56.2],[318.6,55.8],[317,56.1],[315,55.9],[313.9,56.2],[311.9,53.8],[310.2,53.4],[306.6,53.7],[306,52.7],[305.3,52.5],[305.2,51.9],[305.5,50.8],[305.3,49.7],[304.6,49.1],[304.3,47.8],[302.8,47.6],[303.6,45.9],[304,43.9],[304.8,42.8],[305.9,42],[306.6,40.5],[308.4,40.1],[308.3,40.7],[306.7,41.1],[307.6,42.4],[307.5,43.9],[306.3,45.5],[307.4,47.8],[308.6,47.6],[309.2,45.5],[308.3,44.5],[308.2,42.4],[311.7,41.2],[311.3,39.9],[312.3,38.9],[313.3,41],[315.3,41],[317.1,42.6],[317.2,43.6],[319.7,43.6],[322.7,43.3],[324.4,44.6],[326.5,44.9],[328.1,44],[328.1,43.3],[331.6,43.1],[335,43.1],[332.6,43.9],[333.6,45.3],[335.8,45.5],[337.9,46.9],[338.4,49.2],[339.8,49.1],[340.9,49.8],[338.7,51.5],[338.5,52.5],[339.4,53.6],[338.7,54.1],[337,54.5],[337.1,55.9],[336.3,56.6]]],[0,[[350,68.1],[349.3,68.2],[347.8,67.9],[346.9,68.7],[345.6,69.2],[344.7,69.3],[344.4,69.9],[343,69.7],[341.3,68.4],[341.1,67.1],[340.3,65.7],[340.8,63.3],[341.6,62.3],[340.9,61],[340,60.5],[340.3,59.3],[339.7,58.7],[338.2,58.8],[336.3,56.6],[337.1,55.9],[337,54.5],[338.7,54.1],[339.4,53.6],[338.5,52.5],[338.7,51.5],[340.9,49.8],[342.8,50.8],[344.5,52.7],[344.6,54.2],[345.7,54.2],[347.2,55.6],[348.3,56.6],[347.8,59.1],[346.1,59.9],[346.3,60.5],[345.8,62],[347,64],[347.9,64],[348.3,65.6]]],[0,[[355.7,66.9],[354.1,66.3],[352.7,66.6],[351.6,66.4],[351.3,67.2],[351.8,67.7],[351.5,68.3],[350,68.1],[348.3,65.6],[347.9,64],[347,64],[345.8,62],[346.3,60.5],[346.1,59.9],[347.8,59.1],[348.3,56.6],[351.7,57.2],[352,56.6],[354.2,56.4],[357.3,57.2],[355.8,59.6],[356,61.6],[357.1,63.2],[356.6,64.4],[356.4,65.7]]],[0,[[297,73.9],[297.4,76],[296.5,77.8],[293.5,80.8],[290.1,81.9],[288.4,84.3],[287.8,86.2],[286.2,87.4],[285.1,86],[283.9,85.7],[282.8,85.9],[282.7,84.9],[283.5,84.2],[283.1,83],[284.6,80.9],[284,79.7],[283,81],[281.3,79.7],[281.9,79],[281.4,76.4],[282.4,76],[282.9,74.2],[283.9,72.4],[283.7,71.3],[285.3,70.7],[287.2,69.5],[290,71.1],[290.6,71.1],[291.2,72.3],[293.6,72.7],[294.4,72.3],[295.8,73.2]]],[0,[[322.6,20.4],[324,20.7],[324.5,21.3],[323.8,22],[321.7,22],[320.1,22.1],[319.9,20.8],[320.3,20.4]]],[0,[[290.8,20.5],[292.7,20.7],[294.2,21.5],[294.7,22.3],[292.7,22.3],[291.9,22.8],[290.3,22.3],[288.7,21.3],[289,20.6],[290.2,20.4]]],[0,[[277.6,6.3],[280,6.5],[282.3,6.6],[284.9,7.6],[286,8.7],[288.7,8.4],[289.6,9.1],[292,11],[293.8,12.4],[294.7,12.3],[296.4,12.9],[296.2,13.8],[298.3,13.9],[300.4,15.1],[300.1,15.8],[298.2,16.2],[296.3,16.4],[294.3,16.1],[290.3,16.4],[292.2,14.7],[291.1,14],[289.2,13.8],[288.3,12.9],[287.6,11.2],[286,11.3],[283.4,10.5],[282.5,9.8],[278.9,9.4],[277.9,8.8],[279,8],[276.2,7.9],[274.2,9.4],[273,9.5],[272.6,10.2],[271.2,10.6],[270,10.3],[271.5,9.3],[272.1,8.2],[273.4,7.6],[274.8,7],[276.9,6.7]]],[0,[[345.4,131.4],[346.3,133.1],[346.1,137.2],[349,137.8],[350.2,137.2],[352.1,138],[352.6,138.9],[352.9,141.7],[353.2,142.9],[354.3,143],[355.3,142.5],[356.3,143.1],[356.3,144.8],[355.9,146.6],[355.4,148.4],[354.9,151.2],[352.4,153.6],[350.2,154.1],[347,153.6],[344.2,152.8],[346.9,148],[346.5,146.6],[343.6,145.4],[340.2,143.1],[337.9,142.6],[332.7,137.7],[333.8,134],[333.9,132.4],[335.2,129.8],[340.1,128.9],[342.8,129],[345.4,130.5]]],[0,[[335.5,43],[337.2,42.6],[337.7,42.7],[337.6,44.8],[335.3,45.1],[334.8,44.9],[335.6,44.1]]]],Ft=[[377.9,141.7],[387.6,139.7],[374.4,118.5],[385.5,130.7],[370.5,147.5],[365,162.1],[400.8,110.3],[411,96.2],[400.7,83.9],[340.3,82.3],[372.7,77.6],[351.3,117.9],[300.7,60.2],[292.4,107.6],[310.4,173.4],[344.9,177.3],[351.1,178.4],[347.1,147],[317.4,120.6],[288.4,74],[320.9,43.8],[285.4,48.1],[263.8,33.5],[230.2,17.7],[272.5,45.4],[254.5,31.9]],E=[[0,1],[0,3],[0,2],[0,4],[4,5],[3,6],[6,7],[7,8],[2,9],[2,10],[2,11],[0,17],[5,16],[15,16],[15,14],[11,18],[18,13],[13,19],[12,19],[12,20],[12,21],[21,24],[24,22],[22,25],[25,23],[9,12],[0,15],[17,14]],v=[0,1,1,1,1,2,2,3,4,2,2,2,3,4,2,1,2,1,3,4,4,4,6,8,5,7],Q=.66,dt=.0232,pt=(x,A,L)=>{let W=(A-122)*dt;return Rt((x-322)*dt,-.22-W*Math.sin(Q)+(L||0)*Math.cos(Q),W*Math.cos(Q)+(L||0)*Math.sin(Q))};function ut(){let x=mt();P=95;let A=[],L=[],W=0;for(let[z,H]of ye)for(let I=0;I<H.length;I++){let C=H[I],B=H[(I+1)%H.length],U=Math.hypot(C[0]-B[0],C[1]-B[1]);U&&(W+=U*(z?1.7:1),A.push([C,B,z]),L.push(W))}let N=(z,H,I)=>{let C=!1;for(let B=0,U=z.length-1;B<z.length;U=B++){let st=z[B],j=z[U];st[1]>I!=j[1]>I&&H<(j[0]-st[0])*(I-st[1])/(j[1]-st[1])+st[0]&&(C=!C)}return C},Y=[];for(let z=196;z<416;z+=3.1)for(let H=-6;H<266;H+=3.1){let I=ye.find(C=>N(C[1],z,H));I&&Y.push([z,H,I[0]])}let J=E.map(([z,H])=>Math.hypot(Ft[z][0]-Ft[H][0],Ft[z][1]-Ft[H][1])),rt=[],q=0;for(let z of J)rt.push(q+=z+14);for(let z=0;z<vt;z++){let H=g();if(H<.31){let I=g()*W,C=0,B=L.length-1;for(;C<B;){let Qt=C+B>>1;L[Qt]<I?C=Qt+1:B=Qt}let[U,st,j]=A[C],lt=g(),Mt=pt(T(U[0],st[0],lt),T(U[1],st[1],lt));X(x,z,Mt.x+y()*.003,Mt.y+y()*.003,Mt.z+y()*.003,j?g()<.4?nt:Z:g()<.4?Z:it,j?1.25:.85)}else if(H<.5){let I=Y[Math.floor(g()*Y.length)],C=pt(I[0],I[1]),B=g()*6.283,U=.012*Math.sqrt(g());X(x,z,C.x+Math.cos(B)*U,C.y+.004,C.z+Math.sin(B)*U,it,I[2]?1.25:.7)}else if(H<.7){let I=Math.floor(g()*Ft.length),C=v[I]==0,B=pt(Ft[I][0],Ft[I][1],C?.09:.045);ot(x,z,B,C?.105:.052,C?ct:nt,C?2.2:1.6),x.n[z*4+3]=-(300+v[I])}else{let I=g()*q,C=rt.findIndex(Mt=>Mt>=I),[B,U]=E[C],st=g(),j=.06+.0085*J[C],lt=pt(T(Ft[B][0],Ft[U][0],st),T(Ft[B][1],Ft[U][1],st),.045+4*j*st*(1-st));X(x,z,lt.x+y()*.003,lt.y+y()*.003,lt.z+y()*.003,Z,1.25,st,v[B],b(C,3),-200)}}return xt(x),x}function zt(){let x=Math.PI/180,A=[],L=.5,W=.5;for(let N=170;N>=-40;N-=6)A.push([L+.3*Math.cos(N*x),W+.3*Math.sin(N*x)]);A.push([-.3,-1.015],[-.3,-1.35],[1.18,-1.35],[1.18,-.86],[.45,-.86]);for(let N=-40;N<=170;N+=6)A.push([L+.82*Math.cos(N*x),W+.82*Math.sin(N*x)]);return[A,[[-1.32,-1.35],[-.8,-1.35],[-.8,.42],[-1.32,.42]]]}let At=(x,A,L)=>{let W=!1;for(let N=0,Y=x.length-1;N<x.length;Y=N++){let J=x[N],rt=x[Y];J[1]>L!=rt[1]>L&&A<(rt[0]-J[0])*(L-J[1])/(rt[1]-J[1])+J[0]&&(W=!W)}return W};function It(){let x=mt();P=103;let A=zt(),L=.27,W=.06,N=-.12,Y=[],J=0;for(let H of A)for(let I=0;I<H.length;I++){let C=H[I],B=H[(I+1)%H.length],U=Math.hypot(C[0]-B[0],C[1]-B[1]);J+=U,Y.push([C,B,U,J])}let rt=H=>{let I=0,C=Y.length-1;for(;I<C;){let Mt=I+C>>1;Y[Mt][3]<H?I=Mt+1:C=Mt}let[B,U,st,j]=Y[I],lt=R((H-j+st)/st);return[T(B[0],U[0],lt),T(B[1],U[1],lt),(U[1]-B[1])/st,-(U[0]-B[0])/st]},q=(H,I,C,B)=>A.some(U=>At(U,H+C*.02,I+B*.02))?-1:1,z=.17;for(let H=0;H<vt;H++){let I=g();if(I<.36){let[C,B]=rt(g()*J),U=g()<.6?L:-L;X(x,H,C+W+y()*.002,B+N+y()*.002,U,g()<.65?nt:Z,U>0?2.1:1.2)}else if(I<.58){let C=Math.floor(J/z),B=g()<.55,U=B?Math.floor(g()*C)/C*J:g()*J,[st,j,lt,Mt]=rt(U),Qt=q(st,j,lt,Mt),pe=B?(g()*2-1)*L:Math.round((g()*2-1)*1.5)/1.5*L;X(x,H,st+W,j+N,pe,g()<.5?Z:it,1.25,lt*Qt,Mt*Qt,0)}else if(I<.89){let C,B,U=0;do C=-1.32+g()*2.6,B=-1.35+g()*2.7,g()<.86&&(g()<.5?C=Math.round(C/z)*z:B=Math.round(B/z)*z);while(!A.some(j=>At(j,C,B))&&++U<60);let st=g()<.7?1:-1;X(x,H,C+W,B+N,st*L,g()<.45?Z:it,1.45,0,0,st)}else{let C=g()*2-1,B=g()*6.283,U=g(),st=U<.45?Math.round(C*5)/5:C,j=Math.sqrt(Math.max(0,1-st*st)),lt=U>.45&&U<.9?Math.round(B/6.283*14)/14*6.283:B,Mt=.33;X(x,H,-1.06+W+j*Math.cos(lt)*Mt,.93+N+st*Mt,j*Math.sin(lt)*Mt,ct,1.9,j*Math.cos(lt),st,j*Math.sin(lt))}}return xt(x),x}let ne=[[0,.12,"p",1],[-1.72,1.02,"p",1],[1.72,1,"p",0],[-1.78,-.82,"p",0],[1.78,-.86,"p",1],[-.72,1.12,"t",1],[.82,1.14,"c",0],[.86,-.98,"t",1],[-.66,-1,"v",0],[2.55,.08,"e",0],[-2.55,.08,"e",0]],yt=[[1,5,1],[5,0,1],[0,7,1],[7,4,1],[0,6,0],[6,2,0],[0,3,0],[3,8,0],[8,0,0],[2,9,0],[4,9,0],[1,10,0],[3,10,0]],Lt=(()=>{let x=(L,W,N,Y,J,rt,q=18)=>[...Array(q+1)].map((z,H)=>{let I=(J+(rt-J)*H/q)*Math.PI/180;return[L+N*Math.cos(I),W+Y*Math.sin(I)]}),A=(L,W,N,Y)=>[[L-N,W-Y],[L+N,W-Y],[L+N,W+Y],[L-N,W+Y],[L-N,W-Y]];return{p:[x(0,.115,.095,.105,0,360),[[-.19,-.2],...x(0,-.17,.19,.16,180,0),[.19,-.2],[-.19,-.2]]],t:[A(0,0,.115,.215),A(0,.03,.08,.125),[[-.03,-.16],[.03,-.16]]],c:[A(0,0,.23,.15),[[-.23,.06],[.23,.06]],[[-.17,-.07],[-.04,-.07]]],e:[A(0,0,.16,.21),[[-.08,.12],[-.03,.12]],[[.03,.12],[.08,.12]],[[-.08,.02],[-.03,.02]],[[.03,.02],[.08,.02]],[[-.04,-.21],[-.04,-.1],[.04,-.1],[.04,-.21]]],v:[[[-.27,-.08],[-.27,.02],[-.17,.045],[-.1,.14],[.09,.14],[.17,.04],[.27,.01],[.27,-.08],[-.27,-.08]],x(-.15,-.09,.055,.055,0,360),x(.15,-.09,.055,.055,0,360)]}})();function Ht(){let x=mt();P=107;let A=1.04,L=.02,W=[],N=[],Y=0,J=0;ne.forEach(([z,H,I,C])=>Lt[I].forEach(B=>{for(let U=1;U<B.length;U++){let st=B[U-1],j=B[U],lt=Math.hypot(st[0]-j[0],st[1]-j[1]);Y+=lt,W.push([z+st[0],H+st[1],z+j[0],H+j[1],C,Y])}})),yt.forEach(([z,H,I])=>{let C=Rt(ne[z][0],ne[z][1],0),B=Rt(ne[H][0],ne[H][1],0),U=B.clone().sub(C).normalize();C.addScaledVector(U,.3),B.addScaledVector(U,-.33),J+=C.distanceTo(B)*(I?1.8:1),N.push([C,B,I,J])});let rt=3,q=1.62;for(let z=0;z<vt;z++){let H=g();if(H<.46){let I=g()*Y,C=0,B=W.length-1;for(;C<B;){let j=C+B>>1;W[j][5]<I?C=j+1:B=j}let U=W[C],st=g();X(x,z,(T(U[0],U[2],st)+y()*.004)*A,(T(U[1],U[3],st)+y()*.004)*A+L,y()*.004,U[4]?ct:g()<.6?nt:Z,U[4]?2:1.5)}else if(H<.52){let I=ne[Math.floor(g()*ne.length)],C=g()<.4,B=C?.12:.21;X(x,z,(I[0]+(g()*2-1)*B)*A,(I[1]-(C?.375:.305)+y()*.006)*A+L,0,Z,.8)}else if(H<.8){let I=g()*J,[C,B,U]=N.find(lt=>lt[3]>=I),st=C.clone().multiplyScalar(A),j=B.clone().multiplyScalar(A);st.y+=L,j.y+=L,_t(x,z,st,j,U?ct:it,U?1.9:1.25,.0022,U?1.4:.6)}else if(H<.85){let I=N[Math.floor(g()*N.length)],C=I[1].clone().sub(I[0]).normalize(),B=g()*.11,U=g()<.5?-1:1;X(x,z,(I[1].x-C.x*B-C.y*U*B*.5)*A,(I[1].y-C.y*B+C.x*U*B*.5)*A+L,0,I[2]?ct:Z,1.5)}else if(H<.93){let I=g()*(rt+q)<rt,C=g()<.5?-1:1;X(x,z,(I?(g()*2-1)*rt:C*rt)*A,(I?C*q:(g()*2-1)*q)*A+L,0,Z,.9)}else X(x,z,Math.round((g()*2-1)*rt/.3)*.3*A+y()*.004,Math.round((g()*2-1)*(q-.1)/.3)*.3*A+L+y()*.004,-.02,it,.75)}return xt(x),x}function qt(){let x=mt();P=73;let A=1.62,L=1.3,W=.15,N=[[-.42,.72],[-.42,-.72],[.8,0]],Y=.1,J=(rt,q)=>{let z=9,H=!0;for(let I=0;I<3;I++){let C=N[I],B=N[(I+1)%3],U=B[0]-C[0],st=B[1]-C[1],j=rt-C[0],lt=q-C[1],Mt=Math.min(1,Math.max(0,(j*U+lt*st)/(U*U+st*st)));z=Math.min(z,Math.hypot(j-U*Mt,lt-st*Mt)),U*lt-st*j<0&&(H=!1)}return H?-z:z};for(let rt=0;rt<vt;)if(g()<.56){let q=g()*6.2832,z=Math.sqrt(L*L+g()*(A*A-L*L));X(x,rt++,z*Math.cos(q),z*Math.sin(q)+W,y()*.035,[.8,.012,.03],2.3,0,0,0)}else{let q=g()*1.5-.56,z=g()*1.76-.88;if(J(q,z)>Y)continue;X(x,rt++,q,z+W,y()*.035,[.95,.96,1],1.15,0,0,0)}return xt(x),x}function Dt(x){let A=mt();P=61;let L=294,W=248,N=document.createElement("canvas");N.width=L,N.height=W;let Y=N.getContext("2d",{willReadFrequently:!0});Y.drawImage(x,0,0,L,W);let J=Y.getImageData(0,0,L,W).data,rt=z=>Math.pow(z/255,2.2),q=0;for(;q<vt;){let z=g()*L|0,H=g()*W|0,I=(H*L+z)*4;if(J[I+3]<130||g()>J[I+3]/255)continue;let C=rt(J[I]),B=rt(J[I+1]),U=rt(J[I+2]),st=Math.min(C,B,U)>.35,j=U>C*1.4;X(A,q++,((z+g())/L-.5)*4.5,(.5-(H+g())/W)*3.79+.15,y()*.035,[C,B,U],st?1.15:j?3.6:2.3,0,0,0)}return xt(A),A}let re=[[-66.88,1.22],[-66.62,.99],[-66.43,.82],[-66.35,.77],[-66.3,.75],[-66.19,.76],[-66.06,.79],[-66,.81],[-65.93,.86],[-65.81,.94],[-65.72,.98],[-65.68,.98],[-65.64,.97],[-65.57,.93],[-65.52,.84],[-65.56,.75],[-65.55,.69],[-65.47,.69],[-65.41,.79],[-65.36,.87],[-65.26,.93],[-65.17,1.02],[-65.1,1.11],[-65.03,1.16],[-64.91,1.22],[-64.82,1.26],[-64.73,1.25],[-64.67,1.29],[-64.58,1.37],[-64.53,1.43],[-64.49,1.45],[-64.41,1.45],[-64.31,1.46],[-64.2,1.53],[-64.11,1.62],[-64.07,1.77],[-64.04,1.91],[-64.01,1.93],[-63.97,1.95],[-63.94,1.97],[-63.84,1.98],[-63.68,2.05],[-63.57,2.12],[-63.46,2.14],[-63.43,2.16],[-63.39,2.22],[-63.37,2.34],[-63.39,2.41],[-63.59,2.43],[-63.71,2.43],[-63.92,2.45],[-64.02,2.48],[-64.05,2.5],[-64.05,2.52],[-64.03,2.58],[-64.01,2.67],[-64.04,2.8],[-64.14,3.01],[-64.22,3.21],[-64.23,3.34],[-64.23,3.49],[-64.22,3.59],[-64.28,3.66],[-64.57,3.9],[-64.67,4.01],[-64.7,4.09],[-64.82,4.23],[-64.79,4.28],[-64.72,4.27],[-64.67,4.24],[-64.62,4.16],[-64.58,4.14],[-64.53,4.14],[-64.26,4.14],[-64.19,4.13],[-64.15,4.1],[-64.12,4.07],[-64.07,3.97],[-64.02,3.93],[-63.91,3.93],[-63.75,3.93],[-63.65,3.94],[-63.6,3.92],[-63.53,3.89],[-63.38,3.94],[-63.34,3.94],[-63.29,3.92],[-63.14,3.76],[-63.05,3.69],[-62.97,3.59],[-62.86,3.59],[-62.76,3.67],[-62.74,3.94],[-62.71,4.02],[-62.66,4.04],[-62.61,4.04],[-62.55,4.08],[-62.47,4.14],[-62.41,4.16],[-62.15,4.1],[-62.08,4.13],[-61.82,4.2],[-61.56,4.29],[-61.48,4.4],[-61.37,4.43],[-61.28,4.52],[-61.21,4.51],[-61.1,4.5],[-61.04,4.52],[-61,4.54],[-60.96,4.57],[-60.91,4.69],[-60.83,4.73],[-60.74,4.77],[-60.68,4.83],[-60.63,4.89],[-60.6,4.95],[-60.6,5],[-60.63,5.08],[-60.67,5.16],[-60.71,5.19],[-60.74,5.2],[-60.65,5.22],[-60.58,5.19],[-60.46,5.19],[-60.41,5.21],[-60.33,5.2],[-60.24,5.26],[-60.18,5.24],[-60.14,5.24],[-60.1,5.19],[-60.08,5.14],[-59.99,5.08],[-60,4.99],[-60.01,4.91],[-60.03,4.81],[-60.03,4.74],[-60.07,4.67],[-60.13,4.6],[-60.14,4.57],[-60.15,4.53],[-60.11,4.51],[-60.05,4.5],[-59.96,4.5],[-59.91,4.48],[-59.83,4.48],[-59.74,4.42],[-59.7,4.38],[-59.7,4.35],[-59.73,4.29],[-59.74,4.23],[-59.72,4.19],[-59.69,4.16],[-59.62,4.02],[-59.59,3.98],[-59.56,3.96],[-59.55,3.93],[-59.58,3.88],[-59.6,3.82],[-59.67,3.75],[-59.68,3.7],[-59.73,3.67],[-59.86,3.59],[-59.83,3.46],[-59.83,3.4],[-59.83,3.35],[-59.87,3.28],[-59.95,3.09],[-59.97,2.99],[-60,2.77],[-59.99,2.69],[-59.96,2.59],[-59.89,2.36],[-59.85,2.33],[-59.76,2.27],[-59.74,2.12],[-59.75,1.96],[-59.76,1.9],[-59.74,1.87],[-59.7,1.86],[-59.67,1.84],[-59.67,1.8],[-59.67,1.75],[-59.6,1.72],[-59.54,1.7],[-59.48,1.63],[-59.38,1.53],[-59.34,1.51],[-59.32,1.46],[-59.23,1.38],[-59.1,1.34],[-58.97,1.3],[-58.92,1.25],[-58.86,1.2],[-58.82,1.2],[-58.79,1.21],[-58.73,1.25],[-58.69,1.28],[-58.61,1.28],[-58.51,1.29],[-58.5,1.31],[-58.49,1.35],[-58.51,1.44],[-58.47,1.47],[-58.39,1.48],[-58.38,1.53],[-58.36,1.56],[-58.34,1.59],[-58.32,1.59],[-58.28,1.58],[-58.23,1.56],[-58.17,1.55],[-58.14,1.52],[-58.09,1.51],[-58.03,1.52],[-58.01,1.54],[-57.99,1.58],[-57.98,1.65],[-57.95,1.65],[-57.87,1.67],[-57.8,1.7],[-57.69,1.71],[-57.6,1.7],[-57.54,1.73],[-57.5,1.77],[-57.41,1.91],[-57.37,1.94],[-57.32,1.96],[-57.27,1.96],[-57.19,1.98],[-57.12,2.01],[-57.09,2.01],[-57.04,1.94],[-57.01,1.92],[-56.97,1.92],[-56.84,1.88],[-56.77,1.89],[-56.69,1.91],[-56.62,1.92],[-56.56,1.91],[-56.53,1.93],[-56.48,1.94],[-56.45,1.93],[-56.39,1.92],[-56.23,1.89],[-56.02,1.84],[-55.96,1.86],[-55.93,1.89],[-55.92,1.98],[-55.91,2.04],[-55.96,2.1],[-56.02,2.16],[-56.07,2.24],[-56.14,2.26],[-56.13,2.3],[-56.09,2.34],[-56.04,2.37],[-56.02,2.39],[-55.99,2.5],[-55.98,2.52],[-55.96,2.52],[-55.94,2.52],[-55.89,2.49],[-55.73,2.41],[-55.66,2.42],[-55.38,2.44],[-55.35,2.49],[-55.29,2.5],[-55.19,2.55],[-55.15,2.55],[-55.11,2.54],[-55.07,2.55],[-55.01,2.59],[-54.98,2.6],[-54.97,2.55],[-54.93,2.5],[-54.88,2.45],[-54.85,2.44],[-54.77,2.46],[-54.72,2.44],[-54.7,2.4],[-54.7,2.36],[-54.66,2.33],[-54.62,2.33],[-54.59,2.31],[-54.55,2.29],[-54.51,2.25],[-54.43,2.21],[-54.29,2.16],[-54.23,2.15],[-54.17,2.14],[-54.13,2.12],[-54.09,2.15],[-53.94,2.23],[-53.88,2.28],[-53.83,2.31],[-53.79,2.35],[-53.77,2.35],[-53.75,2.34],[-53.74,2.31],[-53.68,2.29],[-53.56,2.26],[-53.51,2.25],[-53.43,2.28],[-53.37,2.32],[-53.33,2.34],[-53.29,2.3],[-53.25,2.23],[-53.23,2.21],[-53.18,2.21],[-53.08,2.2],[-53.01,2.18],[-52.97,2.18],[-52.9,2.21],[-52.87,2.27],[-52.78,2.32],[-52.7,2.36],[-52.65,2.43],[-52.58,2.53],[-52.56,2.57],[-52.56,2.65],[-52.45,2.86],[-52.42,2.9],[-52.4,2.97],[-52.36,3.05],[-52.36,3.12],[-52.33,3.18],[-52.27,3.24],[-52.23,3.27],[-52.16,3.37],[-52.12,3.45],[-52,3.65],[-51.99,3.7],[-51.94,3.73],[-51.93,3.78],[-51.88,3.83],[-51.83,3.87],[-51.81,3.93],[-51.77,3.99],[-51.68,4.04],[-51.65,4.06],[-51.56,4.23],[-51.55,4.31],[-51.46,4.31],[-51.33,4.22],[-51.22,4.09],[-51.08,3.67],[-51.05,3.28],[-50.99,3.08],[-50.83,2.65],[-50.82,2.57],[-50.79,2.48],[-50.74,2.38],[-50.68,2.21],[-50.68,2.18],[-50.72,2.13],[-50.66,2.13],[-50.61,2.1],[-50.58,2],[-50.54,1.93],[-50.46,1.83],[-50.31,1.8],[-50.19,1.79],[-50.05,1.73],[-49.96,1.66],[-49.88,1.42],[-49.91,1.27],[-49.9,1.16],[-49.94,1.12],[-50.05,1.05],[-50.07,1.01],[-50.29,.84],[-50.34,.75],[-50.46,.64],[-50.58,.42],[-50.76,.22],[-50.82,.17],[-50.91,.16],[-50.97,.13],[-51.1,-.03],[-51.28,-.08],[-51.3,-.18],[-51.4,-.39],[-51.5,-.51],[-51.55,-.55],[-51.7,-.76],[-51.72,-.86],[-51.72,-1.02],[-51.82,-1.12],[-51.92,-1.18],[-51.94,-1.32],[-51.98,-1.37],[-52.02,-1.4],[-52.23,-1.36],[-52.56,-1.51],[-52.66,-1.55],[-52.31,-1.56],[-52.2,-1.64],[-51.95,-1.59],[-51.65,-1.4],[-51.53,-1.35],[-51.3,-1.22],[-51.2,-1.14],[-51.03,-1.03],[-50.99,-.99],[-50.9,-.94],[-50.84,-1],[-50.84,-1.04],[-50.92,-1.12],[-50.9,-1.16],[-50.85,-1.23],[-50.83,-1.31],[-50.82,-1.38],[-50.79,-1.49],[-50.68,-1.64],[-50.68,-1.7],[-50.69,-1.76],[-50.64,-1.82],[-50.59,-1.85],[-50.4,-2.01],[-50.26,-1.92],[-50.17,-1.9],[-50.12,-1.86],[-50,-1.83],[-49.9,-1.87],[-49.72,-1.93],[-49.59,-1.87],[-49.32,-1.73],[-49.4,-1.97],[-49.46,-2.19],[-49.51,-2.28],[-49.55,-2.52],[-49.6,-2.58],[-49.64,-2.66],[-49.57,-2.63],[-49.52,-2.6],[-49.46,-2.5],[-49.41,-2.34],[-49.21,-1.92],[-49.15,-1.88],[-48.99,-1.83],[-48.71,-1.49],[-48.6,-1.49],[-48.53,-1.57],[-48.46,-1.61],[-48.45,-1.52],[-48.35,-1.48],[-48.45,-1.44],[-48.47,-1.39],[-48.48,-1.32],[-48.41,-1.23],[-48.45,-1.15],[-48.31,-1.04],[-48.32,-.96],[-48.27,-.9],[-48.2,-.83],[-48.13,-.79],[-48.12,-.74],[-48.07,-.71],[-48.03,-.71],[-47.96,-.77],[-47.88,-.69],[-47.81,-.66],[-47.77,-.68],[-47.73,-.71],[-47.69,-.73],[-47.65,-.72],[-47.56,-.67],[-47.47,-.75],[-47.42,-.77],[-47.43,-.72],[-47.46,-.68],[-47.44,-.65],[-47.4,-.63],[-47.27,-.65],[-47.2,-.68],[-47.13,-.75],[-47.03,-.75],[-46.94,-.74],[-46.89,-.78],[-46.81,-.78],[-46.77,-.84],[-46.64,-.92],[-46.62,-.97],[-46.52,-1],[-46.42,-1.03],[-46.32,-1.04],[-46.22,-1.03],[-46.22,-1.1],[-46.14,-1.12],[-46.05,-1.1],[-45.97,-1.19],[-45.78,-1.25],[-45.64,-1.35],[-45.56,-1.33],[-45.46,-1.36],[-45.35,-1.57],[-45.33,-1.72],[-45.28,-1.7],[-45.24,-1.63],[-45.18,-1.51],[-45.08,-1.47],[-45.03,-1.51],[-44.92,-1.59],[-44.83,-1.67],[-44.79,-1.72],[-44.72,-1.73],[-44.78,-1.8],[-44.72,-1.79],[-44.65,-1.75],[-44.59,-1.84],[-44.55,-1.95],[-44.54,-2.05],[-44.58,-2.11],[-44.62,-2.15],[-44.66,-2.23],[-44.71,-2.24],[-44.76,-2.26],[-44.7,-2.32],[-44.66,-2.37],[-44.58,-2.23],[-44.52,-2.19],[-44.44,-2.17],[-44.39,-2.27],[-44.38,-2.37],[-44.52,-2.41],[-44.52,-2.48],[-44.56,-2.52],[-44.59,-2.57],[-44.61,-2.68],[-44.64,-2.76],[-44.72,-3.14],[-44.72,-3.2],[-44.62,-3.14],[-44.44,-2.94],[-44.38,-2.74],[-44.31,-2.54],[-44.23,-2.47],[-44.18,-2.47],[-44.11,-2.49],[-44.1,-2.56],[-44.11,-2.6],[-44.19,-2.7],[-44.22,-2.75],[-44.19,-2.81],[-44.01,-2.64],[-43.93,-2.58],[-43.86,-2.59],[-43.73,-2.52],[-43.45,-2.5],[-43.44,-2.41],[-43.38,-2.38],[-43.23,-2.39],[-42.94,-2.46],[-42.83,-2.53],[-42.68,-2.59],[-42.59,-2.66],[-42.25,-2.79],[-42,-2.81],[-41.88,-2.75],[-41.72,-2.81],[-41.64,-2.88],[-41.48,-2.92],[-41.32,-2.94],[-41.19,-2.89],[-40.88,-2.87],[-40.47,-2.8],[-40.24,-2.81],[-39.97,-2.86],[-39.77,-2.99],[-39.61,-3.06],[-39.51,-3.13],[-39.35,-3.2],[-39.02,-3.39],[-38.9,-3.5],[-38.69,-3.65],[-38.48,-3.72],[-38.36,-3.88],[-38.27,-3.95],[-38.05,-4.22],[-37.79,-4.4],[-37.63,-4.59],[-37.3,-4.71],[-37.18,-4.91],[-36.96,-4.94],[-36.86,-4.97],[-36.75,-5.05],[-36.59,-5.1],[-36.39,-5.08],[-36.16,-5.09],[-35.98,-5.05],[-35.55,-5.13],[-35.48,-5.17],[-35.39,-5.25],[-35.24,-5.57],[-35.14,-5.92],[-35.09,-6.18],[-34.99,-6.39],[-34.93,-6.79],[-34.88,-6.91],[-34.88,-7],[-34.83,-7.02],[-34.81,-7.29],[-34.82,-7.39],[-34.86,-7.53],[-34.86,-7.59],[-34.85,-7.63],[-34.87,-7.69],[-34.88,-7.75],[-34.84,-7.87],[-34.84,-7.97],[-34.89,-8.09],[-34.97,-8.41],[-35.16,-8.93],[-35.34,-9.23],[-35.6,-9.54],[-35.76,-9.7],[-35.83,-9.72],[-35.89,-9.69],[-35.85,-9.77],[-35.89,-9.85],[-36.06,-10.08],[-36.22,-10.22],[-36.4,-10.48],[-36.41,-10.49],[-36.64,-10.59],[-36.77,-10.67],[-36.94,-10.82],[-37.09,-11.05],[-37.13,-11.09],[-37.18,-11.07],[-37.18,-11.19],[-37.32,-11.38],[-37.36,-11.4],[-37.36,-11.35],[-37.33,-11.31],[-37.32,-11.27],[-37.32,-11.22],[-37.36,-11.25],[-37.44,-11.39],[-37.41,-11.5],[-37.47,-11.65],[-37.69,-12.1],[-37.96,-12.48],[-38.02,-12.59],[-38.24,-12.84],[-38.4,-12.97],[-38.45,-12.97],[-38.5,-12.96],[-38.53,-12.76],[-38.66,-12.64],[-38.69,-12.62],[-38.75,-12.75],[-38.79,-12.78],[-38.85,-12.79],[-38.78,-12.84],[-38.76,-12.91],[-38.83,-13.03],[-38.84,-13.15],[-38.96,-13.27],[-39.03,-13.36],[-39.07,-13.48],[-39.09,-13.59],[-39.03,-13.56],[-39.01,-13.58],[-38.99,-13.61],[-39,-13.67],[-39.04,-13.76],[-39.03,-13.99],[-39.05,-14.04],[-39.01,-14.1],[-38.96,-14],[-38.94,-14.03],[-39.06,-14.65],[-39.01,-14.94],[-39,-15.25],[-38.94,-15.56],[-38.89,-15.84],[-38.88,-15.86],[-38.96,-16.19],[-39.06,-16.5],[-39.12,-16.76],[-39.16,-17.04],[-39.2,-17.18],[-39.22,-17.32],[-39.17,-17.64],[-39.16,-17.7],[-39.28,-17.85],[-39.41,-17.92],[-39.49,-17.99],[-39.65,-18.25],[-39.74,-18.64],[-39.74,-18.85],[-39.7,-19.28],[-39.73,-19.45],[-39.78,-19.57],[-39.84,-19.65],[-40,-19.74],[-40.14,-19.97],[-40.2,-20.21],[-40.3,-20.29],[-40.32,-20.43],[-40.39,-20.57],[-40.6,-20.78],[-40.73,-20.85],[-40.79,-20.91],[-40.83,-21.03],[-40.96,-21.24],[-41.05,-21.5],[-41.02,-21.6],[-41.02,-21.61],[-40.99,-21.92],[-41,-22],[-41.12,-22.08],[-41.58,-22.24],[-41.7,-22.31],[-41.98,-22.58],[-42,-22.64],[-41.99,-22.74],[-41.94,-22.79],[-41.99,-22.85],[-42.04,-22.95],[-42.12,-22.94],[-42.58,-22.94],[-42.83,-22.97],[-42.96,-22.97],[-43.02,-22.94],[-43.08,-22.9],[-43.1,-22.85],[-43.07,-22.77],[-43.09,-22.72],[-43.16,-22.73],[-43.23,-22.75],[-43.24,-22.79],[-43.24,-22.83],[-43.21,-22.88],[-43.2,-22.94],[-43.22,-22.99],[-43.37,-23],[-43.53,-23.05],[-43.74,-23.07],[-43.9,-23.1],[-43.97,-23.06],[-43.9,-23.03],[-43.79,-23.05],[-43.68,-23.01],[-43.7,-22.97],[-43.86,-22.91],[-44.05,-22.94],[-44.15,-23.01],[-44.37,-23],[-44.64,-23.06],[-44.68,-23.11],[-44.67,-23.21],[-44.62,-23.23],[-44.57,-23.27],[-44.62,-23.32],[-44.67,-23.33],[-44.95,-23.38],[-45.21,-23.58],[-45.33,-23.6],[-45.42,-23.69],[-45.43,-23.76],[-45.46,-23.8],[-45.53,-23.81],[-45.66,-23.77],[-45.84,-23.76],[-45.97,-23.79],[-46.63,-24.11],[-46.87,-24.24],[-47.14,-24.49],[-47.59,-24.78],[-47.83,-24.95],[-47.88,-25],[-47.91,-25],[-47.99,-25.04],[-47.96,-25.07],[-47.91,-25.07],[-47.93,-25.17],[-48.02,-25.24],[-48.2,-25.42],[-48.24,-25.4],[-48.18,-25.31],[-48.27,-25.31],[-48.4,-25.27],[-48.46,-25.31],[-48.43,-25.4],[-48.48,-25.44],[-48.56,-25.45],[-48.65,-25.44],[-48.73,-25.37],[-48.69,-25.49],[-48.51,-25.52],[-48.43,-25.55],[-48.4,-25.6],[-48.54,-25.82],[-48.67,-25.84],[-48.68,-25.87],[-48.61,-25.87],[-48.58,-25.94],[-48.62,-26.18],[-48.68,-26.23],[-48.71,-26.23],[-48.75,-26.27],[-48.7,-26.35],[-48.65,-26.41],[-48.66,-26.52],[-48.68,-26.61],[-48.68,-26.7],[-48.62,-26.88],[-48.6,-27.06],[-48.57,-27.12],[-48.56,-27.2],[-48.6,-27.26],[-48.57,-27.37],[-48.64,-27.56],[-48.61,-27.83],[-48.62,-28.08],[-48.65,-28.21],[-48.69,-28.31],[-48.8,-28.44],[-48.8,-28.58],[-49.02,-28.7],[-49.27,-28.87],[-49.5,-29.08],[-49.75,-29.36],[-50.04,-29.8],[-50.3,-30.43],[-50.62,-30.9],[-50.75,-31.07],[-50.92,-31.26],[-51.15,-31.48],[-51.46,-31.7],[-51.8,-31.9],[-51.92,-31.99],[-52.04,-32.12],[-52.07,-32.06],[-52.04,-31.98],[-52.06,-31.91],[-52.06,-31.83],[-51.99,-31.82],[-51.89,-31.87],[-51.84,-31.83],[-51.8,-31.8],[-51.68,-31.78],[-51.45,-31.56],[-51.27,-31.48],[-51.17,-31.34],[-51.16,-31.27],[-51.16,-31.12],[-51.1,-31.08],[-50.98,-31.09],[-50.95,-31.05],[-50.96,-31.01],[-50.94,-30.9],[-50.77,-30.81],[-50.69,-30.7],[-50.72,-30.43],[-50.69,-30.41],[-50.61,-30.46],[-50.58,-30.44],[-50.55,-30.32],[-50.56,-30.25],[-50.65,-30.24],[-50.93,-30.37],[-51.03,-30.37],[-51.04,-30.26],[-51.18,-30.21],[-51.23,-30.12],[-51.25,-30.06],[-51.3,-30.04],[-51.3,-30.14],[-51.28,-30.24],[-51.16,-30.36],[-51.19,-30.41],[-51.25,-30.47],[-51.29,-30.59],[-51.28,-30.75],[-51.32,-30.7],[-51.36,-30.67],[-51.38,-30.85],[-51.46,-30.91],[-51.49,-30.98],[-51.46,-31.05],[-51.51,-31.11],[-51.72,-31.24],[-51.93,-31.34],[-51.97,-31.38],[-51.99,-31.49],[-52.03,-31.6],[-52.12,-31.7],[-52.2,-31.89],[-52.19,-31.97],[-52.17,-32.09],[-52.13,-32.17],[-52.19,-32.22],[-52.27,-32.32],[-52.34,-32.44],[-52.51,-32.88],[-52.65,-33.14],[-52.76,-33.27],[-52.92,-33.4],[-53.37,-33.74],[-53.4,-33.74],[-53.46,-33.71],[-53.52,-33.68],[-53.53,-33.66],[-53.54,-33.62],[-53.53,-33.5],[-53.53,-33.17],[-53.51,-33.11],[-53.48,-33.07],[-53.39,-33.01],[-53.31,-32.93],[-53.21,-32.82],[-53.12,-32.74],[-53.16,-32.68],[-53.23,-32.63],[-53.36,-32.58],[-53.49,-32.5],[-53.6,-32.4],[-53.65,-32.3],[-53.7,-32.19],[-53.75,-32.1],[-53.76,-32.06],[-53.8,-32.04],[-53.88,-31.99],[-53.92,-31.95],[-53.98,-31.93],[-54.1,-31.9],[-54.22,-31.86],[-54.37,-31.75],[-54.48,-31.62],[-54.53,-31.54],[-54.59,-31.49],[-54.9,-31.39],[-55.04,-31.28],[-55.09,-31.31],[-55.17,-31.28],[-55.26,-31.22],[-55.28,-31.18],[-55.31,-31.14],[-55.35,-31.09],[-55.37,-31.05],[-55.45,-30.96],[-55.56,-30.88],[-55.6,-30.85],[-55.63,-30.86],[-55.65,-30.89],[-55.67,-30.92],[-55.71,-30.95],[-55.76,-30.99],[-55.81,-31.04],[-55.87,-31.07],[-55.95,-31.08],[-56,-31.08],[-56.01,-31.06],[-56.02,-30.99],[-56,-30.84],[-56.04,-30.78],[-56.1,-30.71],[-56.18,-30.63],[-56.41,-30.45],[-56.72,-30.19],[-56.83,-30.11],[-56.94,-30.1],[-57.03,-30.11],[-57.12,-30.15],[-57.19,-30.26],[-57.21,-30.28],[-57.38,-30.28],[-57.55,-30.26],[-57.61,-30.19],[-57.56,-30.14],[-57.4,-30.03],[-57.32,-29.94],[-57.3,-29.86],[-57.22,-29.78],[-57.09,-29.72],[-56.94,-29.59],[-56.77,-29.42],[-56.67,-29.29],[-56.64,-29.2],[-56.57,-29.14],[-56.48,-29.09],[-56.39,-29],[-56.32,-28.85],[-56.23,-28.74],[-56.1,-28.65],[-56.03,-28.58],[-56.02,-28.53],[-55.99,-28.49],[-55.93,-28.47],[-55.9,-28.44],[-55.91,-28.4],[-55.89,-28.37],[-55.86,-28.35],[-55.81,-28.36],[-55.73,-28.39],[-55.69,-28.38],[-55.67,-28.34],[-55.69,-28.3],[-55.74,-28.26],[-55.73,-28.2],[-55.58,-28.12],[-55.48,-28.09],[-55.41,-28.04],[-55.35,-27.96],[-55.24,-27.9],[-55.1,-27.87],[-55.06,-27.84],[-55.07,-27.8],[-55.04,-27.77],[-54.96,-27.75],[-54.91,-27.71],[-54.9,-27.65],[-54.88,-27.6],[-54.83,-27.55],[-54.78,-27.53],[-54.72,-27.54],[-54.66,-27.53],[-54.61,-27.48],[-54.55,-27.45],[-54.48,-27.46],[-54.45,-27.45],[-54.33,-27.42],[-54.26,-27.38],[-54.2,-27.29],[-54.16,-27.25],[-54.11,-27.28],[-54.04,-27.24],[-53.93,-27.16],[-53.92,-27.16],[-53.84,-27.12],[-53.76,-26.98],[-53.72,-26.88],[-53.73,-26.81],[-53.75,-26.75],[-53.74,-26.67],[-53.72,-26.44],[-53.71,-26.35],[-53.67,-26.29],[-53.67,-26.23],[-53.75,-26.08],[-53.82,-25.96],[-53.87,-25.75],[-53.89,-25.67],[-53.96,-25.65],[-54.01,-25.58],[-54.09,-25.57],[-54.12,-25.54],[-54.15,-25.52],[-54.21,-25.53],[-54.25,-25.57],[-54.33,-25.57],[-54.38,-25.59],[-54.45,-25.62],[-54.5,-25.61],[-54.54,-25.58],[-54.61,-25.58],[-54.61,-25.43],[-54.47,-25.22],[-54.44,-25.12],[-54.45,-25.07],[-54.41,-24.87],[-54.31,-24.53],[-54.28,-24.31],[-54.32,-24.2],[-54.32,-24.13],[-54.27,-24.07],[-54.24,-24.05],[-54.37,-23.97],[-54.44,-23.9],[-54.53,-23.85],[-54.63,-23.81],[-54.67,-23.83],[-54.72,-23.85],[-54.82,-23.89],[-54.93,-23.95],[-54.98,-23.98],[-55.08,-24],[-55.19,-24.02],[-55.29,-24],[-55.37,-23.99],[-55.42,-23.95],[-55.44,-23.87],[-55.44,-23.79],[-55.46,-23.69],[-55.52,-23.63],[-55.54,-23.58],[-55.54,-23.52],[-55.54,-23.46],[-55.52,-23.42],[-55.53,-23.36],[-55.55,-23.32],[-55.55,-23.25],[-55.56,-23.15],[-55.6,-23.1],[-55.62,-23.03],[-55.62,-22.96],[-55.65,-22.89],[-55.65,-22.81],[-55.63,-22.74],[-55.62,-22.67],[-55.65,-22.62],[-55.71,-22.59],[-55.75,-22.51],[-55.75,-22.41],[-55.8,-22.35],[-55.85,-22.31],[-55.91,-22.31],[-55.99,-22.28],[-56.07,-22.28],[-56.19,-22.28],[-56.25,-22.27],[-56.28,-22.23],[-56.35,-22.18],[-56.4,-22.09],[-56.45,-22.08],[-56.52,-22.1],[-56.55,-22.14],[-56.58,-22.18],[-56.63,-22.23],[-56.7,-22.23],[-56.77,-22.26],[-56.85,-22.27],[-56.94,-22.27],[-57.03,-22.24],[-57.14,-22.22],[-57.24,-22.2],[-57.33,-22.22],[-57.39,-22.2],[-57.48,-22.19],[-57.57,-22.18],[-57.64,-22.13],[-57.72,-22.1],[-57.76,-22.11],[-57.82,-22.14],[-57.88,-22.14],[-57.96,-22.11],[-57.98,-22.05],[-57.98,-22.01],[-57.96,-21.97],[-57.93,-21.91],[-57.95,-21.85],[-57.94,-21.8],[-57.93,-21.75],[-57.92,-21.7],[-57.93,-21.65],[-57.93,-21.6],[-57.94,-21.55],[-57.94,-21.49],[-57.9,-21.42],[-57.87,-21.36],[-57.89,-21.3],[-57.89,-21.27],[-57.86,-21.21],[-57.83,-21.13],[-57.83,-21],[-57.86,-20.92],[-57.89,-20.9],[-57.9,-20.87],[-57.88,-20.84],[-57.9,-20.81],[-57.91,-20.78],[-57.89,-20.75],[-57.92,-20.69],[-57.96,-20.67],[-57.98,-20.66],[-57.99,-20.59],[-58.01,-20.52],[-58,-20.47],[-58.03,-20.42],[-58.06,-20.39],[-58.09,-20.33],[-58.12,-20.29],[-58.14,-20.24],[-58.16,-20.16],[-58.09,-20.15],[-58.07,-20.11],[-58.02,-20.06],[-57.96,-20.04],[-57.89,-20.02],[-57.86,-19.98],[-58.03,-19.83],[-58.13,-19.74],[-58.07,-19.62],[-57.97,-19.42],[-57.88,-19.23],[-57.8,-19.08],[-57.78,-19.05],[-57.72,-19.04],[-57.73,-18.97],[-57.73,-18.92],[-57.78,-18.91],[-57.72,-18.73],[-57.64,-18.48],[-57.57,-18.28],[-57.55,-18.25],[-57.51,-18.24],[-57.49,-18.22],[-57.55,-18.18],[-57.59,-18.12],[-57.66,-17.95],[-57.78,-17.67],[-57.79,-17.57],[-57.83,-17.51],[-57.9,-17.53],[-57.99,-17.51],[-58.21,-17.36],[-58.35,-17.28],[-58.39,-17.23],[-58.42,-17.08],[-58.46,-16.91],[-58.48,-16.7],[-58.47,-16.65],[-58.35,-16.49],[-58.35,-16.41],[-58.34,-16.34],[-58.34,-16.28],[-58.38,-16.28],[-58.42,-16.31],[-58.5,-16.33],[-58.54,-16.33],[-58.96,-16.31],[-59.43,-16.3],[-59.83,-16.28],[-60.18,-16.27],[-60.19,-16.13],[-60.21,-15.9],[-60.22,-15.74],[-60.24,-15.48],[-60.38,-15.32],[-60.53,-15.14],[-60.58,-15.1],[-60.4,-15.09],[-60.27,-15.09],[-60.3,-14.62],[-60.34,-14.57],[-60.37,-14.42],[-60.4,-14.33],[-60.46,-14.26],[-60.48,-14.18],[-60.46,-14.13],[-60.43,-14.1],[-60.4,-14.02],[-60.42,-13.94],[-60.46,-13.86],[-60.51,-13.79],[-60.59,-13.75],[-60.72,-13.67],[-60.91,-13.56],[-61.08,-13.49],[-61.13,-13.5],[-61.41,-13.53],[-61.51,-13.54],[-61.58,-13.52],[-61.79,-13.53],[-61.88,-13.47],[-61.94,-13.41],[-62.1,-13.24],[-62.12,-13.16],[-62.17,-13.13],[-62.26,-13.14],[-62.35,-13.13],[-62.53,-13.06],[-62.69,-13],[-62.76,-13],[-62.84,-12.95],[-62.96,-12.85],[-63.02,-12.81],[-63.04,-12.75],[-63.07,-12.67],[-63.12,-12.65],[-63.18,-12.67],[-63.25,-12.71],[-63.35,-12.68],[-63.47,-12.6],[-63.54,-12.55],[-63.59,-12.52],[-63.69,-12.48],[-63.79,-12.47],[-63.94,-12.53],[-64.06,-12.51],[-64.26,-12.48],[-64.42,-12.44],[-64.48,-12.33],[-64.51,-12.25],[-64.61,-12.2],[-64.69,-12.15],[-64.78,-12.06],[-64.83,-12.03],[-64.91,-12.01],[-64.99,-11.98],[-65,-11.92],[-65.03,-11.85],[-65.04,-11.83],[-65.09,-11.74],[-65.12,-11.73],[-65.14,-11.75],[-65.16,-11.77],[-65.18,-11.75],[-65.19,-11.71],[-65.18,-11.65],[-65.21,-11.58],[-65.28,-11.51],[-65.32,-11.44],[-65.32,-11.36],[-65.34,-11.31],[-65.37,-11.29],[-65.39,-11.25],[-65.39,-11.18],[-65.37,-11.11],[-65.32,-11.02],[-65.34,-10.89],[-65.4,-10.71],[-65.44,-10.59],[-65.45,-10.51],[-65.44,-10.45],[-65.4,-10.39],[-65.31,-10.25],[-65.3,-10.15],[-65.32,-10.03],[-65.33,-9.94],[-65.31,-9.87],[-65.34,-9.79],[-65.4,-9.71],[-65.44,-9.71],[-65.49,-9.73],[-65.56,-9.8],[-65.64,-9.81],[-65.71,-9.77],[-65.93,-9.79],[-66.26,-9.83],[-66.4,-9.87],[-66.48,-9.89],[-66.57,-9.9],[-66.73,-9.98],[-67.11,-10.27],[-67.19,-10.31],[-67.28,-10.32],[-67.33,-10.36],[-67.42,-10.39],[-67.58,-10.51],[-67.67,-10.6],[-67.72,-10.68],[-67.79,-10.69],[-67.83,-10.66],[-67.99,-10.67],[-68.07,-10.7],[-68.16,-10.79],[-68.27,-10.93],[-68.31,-10.97],[-68.4,-11.02],[-68.5,-11.05],[-68.62,-11.11],[-68.68,-11.11],[-68.73,-11.12],[-68.77,-11.1],[-68.78,-11.04],[-68.85,-11.01],[-69,-10.99],[-69.23,-10.96],[-69.46,-10.95],[-69.58,-10.95],[-69.67,-10.95],[-69.84,-10.93],[-69.96,-10.93],[-70.07,-10.98],[-70.22,-11.05],[-70.29,-11.06],[-70.34,-11.07],[-70.39,-11.06],[-70.45,-11.02],[-70.53,-10.95],[-70.59,-10.98],[-70.64,-11.01],[-70.64,-10.84],[-70.64,-10.59],[-70.64,-10.36],[-70.64,-10.18],[-70.64,-9.97],[-70.64,-9.82],[-70.59,-9.77],[-70.57,-9.71],[-70.6,-9.62],[-70.59,-9.54],[-70.57,-9.49],[-70.54,-9.44],[-70.61,-9.46],[-70.64,-9.48],[-70.67,-9.52],[-70.76,-9.57],[-70.81,-9.63],[-70.88,-9.67],[-70.97,-9.77],[-71.04,-9.82],[-71.12,-9.85],[-71.24,-9.97],[-71.34,-9.99],[-71.61,-10.01],[-71.89,-10.01],[-72.14,-10.01],[-72.18,-10],[-72.18,-9.91],[-72.17,-9.84],[-72.26,-9.77],[-72.27,-9.69],[-72.29,-9.63],[-72.32,-9.56],[-72.38,-9.51],[-72.46,-9.49],[-72.6,-9.45],[-72.81,-9.41],[-73.01,-9.41],[-73.21,-9.41],[-73.09,-9.27],[-72.97,-9.12],[-72.97,-8.99],[-73.07,-8.88],[-73.12,-8.81],[-73.2,-8.72],[-73.3,-8.65],[-73.36,-8.57],[-73.35,-8.51],[-73.36,-8.48],[-73.4,-8.46],[-73.44,-8.43],[-73.49,-8.39],[-73.55,-8.35],[-73.55,-8.3],[-73.57,-8.25],[-73.61,-8.19],[-73.61,-8.14],[-73.64,-8.07],[-73.68,-8.02],[-73.72,-7.98],[-73.78,-7.94],[-73.77,-7.9],[-73.73,-7.88],[-73.72,-7.83],[-73.72,-7.78],[-73.77,-7.75],[-73.82,-7.74],[-73.9,-7.66],[-73.95,-7.61],[-73.98,-7.59],[-74,-7.56],[-73.98,-7.54],[-73.96,-7.51],[-73.95,-7.46],[-73.96,-7.42],[-73.96,-7.38],[-73.93,-7.37],[-73.89,-7.37],[-73.85,-7.35],[-73.81,-7.34],[-73.75,-7.34],[-73.72,-7.31],[-73.72,-7.26],[-73.76,-7.17],[-73.79,-7.13],[-73.81,-7.08],[-73.78,-6.97],[-73.76,-6.91],[-73.69,-6.83],[-73.5,-6.68],[-73.32,-6.58],[-73.24,-6.56],[-73.18,-6.53],[-73.14,-6.47],[-73.13,-6.4],[-73.14,-6.34],[-73.17,-6.26],[-73.2,-6.16],[-73.24,-6.1],[-73.21,-6.03],[-73.16,-5.93],[-73.07,-5.79],[-72.98,-5.63],[-72.97,-5.59],[-72.96,-5.5],[-72.92,-5.3],[-72.9,-5.2],[-72.91,-5.16],[-72.89,-5.12],[-72.83,-5.09],[-72.7,-5.07],[-72.61,-5.01],[-72.47,-4.9],[-72.35,-4.79],[-72.26,-4.75],[-72.08,-4.64],[-71.98,-4.57],[-71.94,-4.55],[-71.84,-4.5],[-71.67,-4.49],[-71.52,-4.47],[-71.44,-4.44],[-71.32,-4.42],[-71.24,-4.39],[-71.15,-4.39],[-70.97,-4.35],[-70.92,-4.3],[-70.86,-4.23],[-70.8,-4.17],[-70.72,-4.16],[-70.63,-4.17],[-70.53,-4.17],[-70.4,-4.15],[-70.34,-4.19],[-70.32,-4.25],[-70.24,-4.3],[-70.18,-4.3],[-70.13,-4.29],[-70.05,-4.33],[-70,-4.33],[-69.97,-4.3],[-69.96,-4.24],[-69.95,-4.2],[-69.91,-4],[-69.85,-3.66],[-69.8,-3.36],[-69.73,-3.02],[-69.67,-2.67],[-69.6,-2.31],[-69.55,-2.02],[-69.51,-1.78],[-69.48,-1.62],[-69.44,-1.42],[-69.42,-1.25],[-69.4,-1.2],[-69.41,-1.15],[-69.45,-1.09],[-69.45,-1.07],[-69.44,-1.03],[-69.45,-1],[-69.49,-.97],[-69.52,-.95],[-69.54,-.92],[-69.55,-.88],[-69.58,-.84],[-69.58,-.8],[-69.61,-.76],[-69.62,-.72],[-69.6,-.68],[-69.59,-.64],[-69.6,-.6],[-69.61,-.55],[-69.63,-.51],[-69.67,-.48],[-69.75,-.45],[-69.83,-.38],[-69.92,-.32],[-70.04,-.2],[-70.07,-.14],[-70.07,.02],[-70.07,.19],[-70.06,.45],[-70.05,.58],[-69.99,.59],[-69.93,.59],[-69.86,.6],[-69.81,.61],[-69.76,.63],[-69.72,.65],[-69.67,.67],[-69.64,.66],[-69.6,.68],[-69.57,.7],[-69.53,.72],[-69.47,.73],[-69.42,.7],[-69.39,.67],[-69.36,.65],[-69.33,.66],[-69.31,.65],[-69.28,.63],[-69.26,.63],[-69.21,.63],[-69.17,.64],[-69.15,.64],[-69.15,.66],[-69.16,.69],[-69.18,.71],[-69.17,.75],[-69.17,.8],[-69.16,.86],[-69.19,.9],[-69.22,.96],[-69.26,1.02],[-69.31,1.05],[-69.36,1.06],[-69.4,1.04],[-69.44,1.04],[-69.47,1.06],[-69.52,1.06],[-69.57,1.07],[-69.62,1.07],[-69.72,1.06],[-69.75,1.08],[-69.8,1.08],[-69.85,1.06],[-69.85,1.31],[-69.85,1.54],[-69.85,1.71],[-69.8,1.71],[-69.74,1.73],[-69.65,1.74],[-69.58,1.77],[-69.54,1.77],[-69.47,1.76],[-69.4,1.73],[-69.32,1.72],[-69.12,1.72],[-68.91,1.72],[-68.68,1.72],[-68.44,1.72],[-68.24,1.72],[-68.18,1.72],[-68.21,1.77],[-68.25,1.85],[-68.24,1.9],[-68.22,1.96],[-68.19,1.99],[-68.13,1.96],[-68.08,1.86],[-68.03,1.79],[-67.99,1.75],[-67.93,1.75],[-67.88,1.76],[-67.82,1.79],[-67.71,1.92],[-67.61,2.04],[-67.56,2.07],[-67.5,2.11],[-67.46,2.12],[-67.4,2.12],[-67.35,2.09],[-67.32,2.03],[-67.21,1.84],[-67.12,1.7],[-67.09,1.62],[-67.09,1.4],[-67.09,1.21],[-67.08,1.18],[-67.07,1.18],[-66.88,1.22]];function jt(x){let A=0,L=[0];for(let W=1;W<x.length;W++)A+=x[W].distanceTo(x[W-1]),L.push(A);return W=>{let N=W*A,Y=0,J=L.length-1;for(;J-Y>1;){let rt=Y+J>>1;L[rt]<N?Y=rt:J=rt}return x[Y].clone().lerp(x[J],(N-L[Y])/(L[J]-L[Y]||1))}}function Me(){let x=mt();P=71;let A=.14,L=Math.cos(.2),W=Math.sin(.2),N=(C,B,U)=>{let st=(C+54)*A,j=-(B+14.5)*A;return Rt(st,-1.72+U*1.12+-j*W*.9,j*L)},Y=(C,B)=>{let U=!1;for(let st=0,j=re.length-1;st<re.length;j=st++){let lt=re[st],Mt=re[j];lt[1]>B!=Mt[1]>B&&C<(Mt[0]-lt[0])*(B-lt[1])/(Mt[1]-lt[1])+lt[0]&&(U=!U)}return U},J=[0,1.25,2.5].map(C=>jt(re.map(B=>N(B[0],B[1],C)))),rt=[];for(let C=-74;C<-34;C+=.62)for(let B=-34;B<6;B+=.62)Y(C,B)&&rt.push([C,B]);let q=[[-56.1,-15.6,.15],[-49.3,-16.7,.75],[-47.9,-15.8,1.3],[-43.9,-19.9,1.95],[-46.6,-23.5,2.75]].map(C=>N(...C)),z=[[-34.9,-8.05,.2],[-38.5,-12.97,.8],[-40.3,-20.3,1.4],[-43.9,-19.9,1.95],[-49.27,-25.43,2.7]].map(C=>N(...C)),H=[[-56.1,-15.6],[-49.3,-16.7],[-47.9,-15.8],[-43.9,-19.9],[-46.6,-23.5],[-34.9,-8.05],[-38.5,-12.97],[-40.3,-20.3],[-49.27,-25.43]].map(C=>N(C[0],C[1],0)),I=[...q,z[0],z[1],z[2],z[4]];for(let C=0;C<vt;C++){let B=g();if(B<.27){let U=J[0](g());X(x,C,U.x+y()*.01,U.y+y()*.008,U.z+y()*.01,g()<.12?nt:g()<.6?Z:it,.62)}else if(B<.47){let U=rt[Math.floor(g()*rt.length)],st=N(U[0],U[1],0);X(x,C,st.x+y()*.008,st.y,st.z+y()*.008,it,.62)}else if(B<.57){let U=g()<.5?1:2,st=J[U](g());X(x,C,st.x+y()*.008,st.y+y()*.006,st.z+y()*.008,it,U==1?.46:.34)}else if(B<.66){let U=Math.floor(g()*9);_t(x,C,H[U],I[U],Z,.42,.006,.5)}else if(B<.7){let U=Math.floor(g()*9),st=g()*6.283,j=.1+.07*Math.floor(g()*2);X(x,C,H[U].x+Math.cos(st)*j,H[U].y+.01,H[U].z+Math.sin(st)*j,Z,.8)}else if(B<.79){let U=Math.floor(g()*9);U==3?ot(x,C,I[3],.17,g()<.25?nt:ct,2.1):ot(x,C,I[U],.085,U<5?ct:nt,U<5?1.8:1.3)}else if(B<.9){let U=Math.floor(g()*4);_t(x,C,q[U],q[U+1],ct,1.35,.012,1.5)}else{let U=Math.floor(g()*4);_t(x,C,z[U],z[U+1],g()<.3?nt:Z,.95,.012,1.5)}}return xt(x),x}function k(){let x=mt();P=81;let A=20,L=Rt(.35,.2,0),W=(I,C)=>{let B=I/(A-1)*2-1,U=T(-2.95,L.x,C),st=1-Math.pow(C,2.6),j=Math.pow(Math.sin(3.1416*Math.min(1,C*1.04)),.9)*st;return Rt(U,L.y+B*.34*st+j*(1.25*Math.sin(C*17+B*1.6)*(.45+.55*Math.sin(C*6.5+B*2.2+1))),B*1.6*st)},N=[];for(;N.length<34;){let I,C=-1;for(let B=0;B<14;B++){let U=Rt(g()*2-1,g()*2-1,g()*2-1);if(U.length()>1)continue;U.multiply(Rt(1.25,1.75,1.35)).add(Rt(1.95,.25,0));let st=Math.min(U.distanceTo(L)*.8,...N.map(j=>j.distanceTo(U)));st>C&&(C=st,I=U)}I&&N.push(I)}let Y=new Map;N.forEach((I,C)=>N.map((B,U)=>[I.distanceTo(B),U]).sort((B,U)=>B[0]-U[0]).slice(1,3).forEach(([,B])=>Y.set(Math.min(C,B)+"-"+Math.max(C,B),[N[C],N[B]])));let J=[...Y.values()];N.map((I,C)=>[I.distanceTo(L),C]).sort((I,C)=>I[0]-C[0]).slice(0,7).forEach(([,I])=>J.push([L,N[I]]));let q=N.reduce((I,C,B)=>C.x+.5*C.y>N[I].x+.5*N[I].y?B:I,0),z=N.reduce((I,C,B)=>{let U=L.clone().lerp(N[q],.5);return B!=q&&C.distanceTo(U)<N[I].distanceTo(U)?B:I},q?0:1),H=[[L,N[z]],[N[z],N[q]]];for(let I=0;I<vt;I++){let C=g();if(C<.5){let B=Math.floor(g()*A),U=g()*.985,st=W(B,U),j=W(B,Math.min(1,U+.004)),lt=j.clone().sub(st).multiplyScalar(6),Mt=Math.pow(g(),3);X(x,I,st.x+y()*.007,st.y+y()*.007,st.z+y()*.007,g()<.08+.3*U*U*U?nt:g()<.5?Z:it,.42*(1-.55*U*U)+(Mt>.9?.8:0),lt.x,lt.y,lt.z,.9)}else if(C<.57)ot(x,I,L,g()<.6?.2:.27,g()<.35?nt:Z,.95);else if(C<.75){let B=Math.floor(g()*N.length),U=B==q;ot(x,I,N[B],U?.17:B==z?.12:.075+.05*b(B,3),U||B==z?ct:B%4?Z:nt,U?2.1:1.15)}else if(C<.93){let B=J[Math.floor(g()*J.length)];_t(x,I,B[0],B[1],it,.85,.006,.8)}else{let B=H[Math.floor(g()*2)];_t(x,I,B[0],B[1],ct,1.9,.011,1.5)}}return xt(x),x}function Ct(){let x=mt();P=91;let A=5,L=.47,W=3,N=[...Array(A)].map((J,rt)=>{let q=(rt-2)*1.32,z=rt==W;return{c:Rt(q+(z?.1:0),-.25+.3*Math.sin(rt*1.5+.4)+(z?.62:0),.55*Math.cos(rt*1.25)),e:new mn(z?.42:.12,.55+.12*rt,z?-.38:0),v:z}});N.forEach(J=>J.m=new Te().makeRotationFromEuler(J.e));let Y=[];for(let J=0;J<A-1;J++){let rt=N[J],q=N[J+1],z=rt.v||q.v,H=q.c.clone().sub(rt.c),I=H.length();H.normalize();let C=Rt(0,1,0).cross(H).normalize(),B=H.clone().cross(C).normalize(),U=I-2*L*1.05,st=3;for(let j=0;j<st;j++){let lt=rt.c.clone().addScaledVector(H,L*1.05+U*(j+.5)/st);Y.push({c:z&&j==1?lt.clone().add(Rt(0,-.55,.12)):lt,d:z&&j==1?H.clone().add(B).normalize():H,p:j%2?C:B,r:U/st*.86,v:z&&j==1,q:z})}}for(let J=0;J<vt;J++){let rt=g();if(rt<.36){let q=N[Math.floor(g()*A)],z=Math.floor(g()*12),H=g()*2-1,I=z&1?1:-1,C=z&2?1:-1,B=z>>2,U=B==0?Rt(H,I,C):B==1?Rt(I,H,C):Rt(I,C,H);U.multiplyScalar(L).applyMatrix4(q.m).add(q.c),X(x,J,U.x+y()*.008,U.y+y()*.008,U.z+y()*.008,q.v?ct:g()<.15?nt:g()<.7?Z:it,q.v?1.15:.62)}else if(rt<.7){let q=N[Math.floor(g()*A)],z=Math.floor(g()*6),H=z&1?1:-1,I=z>>1,C=Math.floor(g()*11),B=Math.floor(g()*11);if(b(C+z*13,B+q.c.x*31)<.46){J--;continue}C=(C+.15+g()*.7)/11*1.76-.88,B=(B+.3+g()*.4)/11*1.76-.88;let U=I==0?Rt(H,C,B):I==1?Rt(C,H,B):Rt(C,B,H),st=(I==0?Rt(H,0,0):I==1?Rt(0,H,0):Rt(0,0,H)).applyMatrix4(q.m);U.multiplyScalar(L).applyMatrix4(q.m).add(q.c),X(x,J,U.x,U.y,U.z,q.v?ct:g()<.6?Z:it,q.v?1.5:1.25,st.x,st.y,st.z)}else if(rt<.97){let q=Y[Math.floor(g()*Y.length)],z=q.v?.9+g()*4.5:g()*6.283,H=g()*6.283,I=.022,C=Math.cos(z)*q.r*1.05,B=Math.sin(z)*q.r*.62,U=q.c.clone().addScaledVector(q.d,C*(1+I*Math.cos(H)/q.r)).addScaledVector(q.p,B*(1+I*Math.cos(H)/q.r)).addScaledVector(q.d.clone().cross(q.p),I*Math.sin(H));X(x,J,U.x,U.y,U.z,q.v?ct:g()<.2?nt:Z,q.v?1.1:.62)}else{let q=N[W];X(x,J,q.c.x+y()*.5,q.c.y-.4-Math.abs(y())*.6,q.c.z+y()*.35,ct,1)}}return xt(x),x}function at(x){let A=mt();P=61;let L=483,W=document.createElement("canvas");W.width=W.height=L;let N=W.getContext("2d",{willReadFrequently:!0});N.drawImage(x,0,0,L,L);let Y=N.getImageData(0,0,L,L).data,J=q=>Math.pow(q/255,2.2),rt=0;for(;rt<vt;){let q=g()*L|0,z=g()*L|0,H=(z*L+q)*4,I=Y[H+3]/255;if(I<.1||g()>I*I+.05)continue;let C=J(Y[H]),B=J(Y[H+1]),U=J(Y[H+2]),st=Math.max(C,B,U);X(A,rt++,((q+g())/L-.5)*4.55,(.5-(z+g())/L)*4.55+.12,y()*.03+.1*(st-.4),[C,B,U],(C>U*1.5,1.7),0,0,0)}return xt(A),A}let ft=new jr,bt=new en(38,1,.1,90),wt=new un,Wt=(x,A)=>{let L=new an(new Float32Array(m*A),A);return L.setUsage(ph),wt.setAttribute(x,L),L},Se=Wt("position",3),Le=Wt("b",3),de=Wt("na",4),Xe=Wt("nb",4),Ke=Wt("ca",3),ui=Wt("cb",3),fi=Wt("s",4);{P=3;for(let x=0;x<m*4;x++)fi.array[x]=g();for(let x=0;x+2<vt;x+=3)for(let A=1;A<3;A++)for(let L=0;L<4;L++)fi.array[(x+A)*4+L]=fi.array[x*4+L]}let Kt={m:{value:1},t:{value:0},rot:{value:new Te},mir:{value:0},px:{value:1},foco:{value:9},ro:{value:Rt()},rd:{value:Rt(0,0,-1)},pt:{value:0},on:{value:[0,1,2].map(()=>new Re(0,0,0,-9))},luz:{value:Rt(1,1,1)},cal:{value:a?0:1},amb:{value:vt},mv:{value:Rt()},alv:{value:Rt()},pc:{value:[0,1,2,3].map(()=>new Re)},bri:{value:0},lv:{value:Array(7).fill(0)},gl:{value:Array(7).fill(0)},lk:{value:Array(8).fill(0)},fx:{value:0},fph:{value:0}},zi="uniform vec4 on[3];uniform float t;",ir=new Pe({uniforms:Kt,transparent:!0,depthTest:!1,depthWrite:!1,blending:Pi,vertexShader:zi+`attribute vec3 b,ca,cb;attribute vec4 na,nb,s;uniform float m,mir,px,foco,pt,cal,amb;uniform mat4 rot;uniform vec3 ro,rd,luz,mv,alv;uniform vec4 pc[4];uniform float bri,lv[7],gl[7],lk[8],fx,fph;varying vec3 vc;varying float vb;
vec3 rem(vec3 p,float q){return vec3(sin(p.y*1.7+q)+sin(p.z*2.3-q*.7),sin(p.z*1.9+q*1.1)+sin(p.x*2.1+q*.6),sin(p.x*1.6-q)+sin(p.y*2.5+q*.8));}
void main(){float e=clamp(m*1.45-s.x*.45,0.,1.);e=e*e*e*(e*(e*6.-15.)+10.);float ar=sin(3.14159*e)*step(.002,distance(position,b));
vec4 n=mix(na,nb,step(.5,e));vec3 c=mix(ca,cb,e);float al=1.;vec3 p=mix(position,b,e);
bool livre=float(gl_VertexID)>=amb;const float chao=${S.toFixed(2)}+.018;
if(!livre&&max(position.y,b.y)<chao&&alv.z>0.){vec2 h=abs(p.xz-alv.xy);if(max(h.x,h.y)<.651)c=mix(c,vec3(1.,.035,.06)*(.35+1.6*max(c.b,.2)) ,alv.z);}
if(n.w>0.){float f=fract(s.z+t*.55*n.w);p+=n.xyz*(f-.5)*(1.-ar);al*=mix(sin(3.14159*f)*1.35,1.,ar);}
float g=ar*(s.y-.35)*2.6*cal;float cg=cos(g),sg=sin(g);p.xz=mat2(cg,-sg,sg,cg)*p.xz;p+=rem(p*.55+s.xyz*.5,t*.35)*ar*.55*cal;p+=rem(p*1.4+s.wzy*3.,t*.5)*(livre?.22:.0006);
if(!livre&&min(position.y,b.y)>chao)p+=mv;
if(n.w<-9.5&&n.w>-19.){int bi=int(-n.w-9.5);p.y+=lv[bi];c*=.72+1.0*gl[bi];}
else if(n.w<-19.&&n.w>-30.){int ki=int(-n.w-19.5);const int LA[8]=int[8](0,0,1,2,3,3,2,5),LB[8]=int[8](1,3,2,3,4,5,6,6);float u=n.x;p.y+=mix(lv[LA[ki]],lv[LB[ki]],u);float pu=exp(-pow((fract(u-t*.45)-.5)*7.,2.));c=mix(c*(.8+pu),vec3(1.,.04,.07)*(1.5+2.2*pu),lk[ki]);n.xyz=vec3(0.);}
else if(n.w<-199.&&n.w>-201.){float lo=fx-n.y;al*=step(n.x,lo)*(1.+2.5*smoothstep(.12,0.,lo-n.x)*step(lo,1.05));float pu=exp(-pow((fract(n.x-fph+n.z)-.5)*9.,2.));c=c*.62+pu*vec3(.75,.92,1.)*1.7;n.xyz=vec3(0.);}
else if(n.w<-299.){float lo=fx-(-n.w-300.);c*=.35+1.05*smoothstep(-.05,.12,lo)+1.4*exp(-pow((lo-.12)/.16,2.));}
if(n.w<0.&&n.w>-9.){int gi=int(-n.w-.5);const float hh=${(ee/2).toFixed(4)},cyy=${Ae.toFixed(3)};vec3 ce=gi==0?vec3(0.,cyy-hh,hh):gi==1?vec3(-hh,cyy,-hh):gi==2?vec3(hh,cyy,-hh):vec3(0.,cyy+hh,hh);
vec3 ei=normalize(gi==0?vec3(.3,1.,.2):gi==1?vec3(1.,.4,.2):gi==2?vec3(-.4,1.,.5):vec3(.6,.5,-1.));float an=pc[gi].w,cn=cos(an),sn=sin(an);vec3 qq=p-ce;
p=qq*cn+cross(ei,qq)*sn+ei*dot(ei,qq)*(1.-cn)+ce+pc[gi].xyz;vec3 nn=n.xyz;n.xyz=nn*cn+cross(ei,nn)*sn+ei*dot(ei,nn)*(1.-cn);c*=1.+bri;}
vec3 w=livre?p:(rot*vec4(p,1.)).xyz;vec3 nw=mat3(rot)*n.xyz;
float br=1.;for(int i=0;i<3;i++){float ag=t-on[i].w;if(ag<0.||ag>3.2)continue;vec3 d=w-on[i].xyz;float r=length(d)+1e-3,k=exp(-pow((r-ag*4.6)/.42,2.))*exp(-ag*1.25);w+=d/r*k*.62;w.y+=k*.12;br+=k*3.2;}
vec3 o=w-ro;float a=dot(o,rd);vec3 q=o-rd*a;float d2=dot(q,q);float pk=pt*exp(-d2/.30);w+=normalize(q+1e-4)*pk*.42+vec3(sin(t*2.+s.x*40.),cos(t*1.7+s.y*40.),0.)*pk*.05;br+=pk*1.3;
w.y=max(w.y,${S.toFixed(2)}+.012);
if(n.w<=0.&&dot(n.xyz,n.xyz)>.1&&ar<.98){vec3 v=normalize(cameraPosition-w);float f=dot(nw,v),l=max(dot(nw,normalize(luz)),0.),l2=max(dot(nw,normalize(vec3(-.8,.25,-.5))),0.),ri=pow(1.-abs(f),3.);float h=pow(max(dot(nw,normalize(normalize(luz)+v)),0.),28.);float k=(.05+1.7*l*l+.40*l2+1.5*ri+3.2*h)*smoothstep(-.12,.22,f);c=mix(mix(c,c*vec3(.45,.75,1.25),l2*(1.-l)),vec3(1.),h*.6);al*=mix(k,1.,ar);}
if(mir>.5)w.y=${(2*S).toFixed(2)}-w.y;
vec4 mv=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mv;float z=-mv.z;float cz=abs(z-foco)/foco;float bo=livre?1.+9.*pow(s.w,4.):1.;float co=1.+max(cz-.22,0.)*(livre?9.:.9);
float tam=px*(.62+.9*pow(s.w,8.))*bo*co/z;vb=smoothstep(2.2,5.,co*bo);float ex=max(1.1/tam,1.);tam=max(tam,1.1);
vc=c*br*al*(.86+.14*sin(t*(1.+2.*s.y)+s.x*60.))*(livre?.30:1.)/(ex*ex*co*co*(livre?bo:1.));vc*=smoothstep(.6,2.4,z);gl_PointSize=min(tam*2.2,90.);}`,fragmentShader:"varying vec3 vc;varying float vb;uniform float gan;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float g=exp(-r*3.2)*(1.-smoothstep(.55,1.,r))*1.25,d=(1.-smoothstep(.72,1.,r))*(.45+.55*smoothstep(.3,.9,r))*.5;gl_FragColor=vec4(vc*mix(g,d,vb)*gan,1.);}"});Kt.gan={value:.42};let ki=new ta(wt,ir);ki.frustumCulled=!1,ki.renderOrder=5,ft.add(ki);let Jn="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}",di={t:Kt.t,ton:{value:new te(.02,.3,.9)}},Un=new We(new ea(60,40,24),new Pe({side:Je,depthWrite:!1,uniforms:di,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Jn+"varying vec3 d;uniform float t;uniform vec3 ton;void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(vec3(.0012,.0040,.014),vec3(.0006,.0018,.008),smoothstep(0.,.7,y));vec2 q=vec2(atan(v.x,-v.z)*1.6,y*3.);float n=fb(q*1.3+vec2(t*.008,0.)),n2=fb(q*3.1-vec2(t*.012,2.)+n);c+=ton*.016*pow(n*n2*2.2,2.2)*exp(-pow((y-.22)*3.4,2.))*smoothstep(.0,.16,y);c+=ton*.006*exp(-pow(max(y,0.)*9.,2.));vec2 g=vec2(atan(v.x,-v.z)*70.,y*75.),i=floor(g),f=fract(g)-.5;float s=h(i);vec2 o=(vec2(h(i+3.),h(i+7.))-.5)*.7;float e=step(.955,s)*exp(-dot(f-o,f-o)*170.)*(.6+.4*sin(t*(1.+2.*h(i+1.))+s*90.));c+=vec3(.55,.78,1.)*e*.55*smoothstep(.02,.35,y);gl_FragColor=vec4(c,1.);}"}));Un.renderOrder=-5,ft.add(Un);let Vi=new Ge(8,8,{type:on}),Cn={t:Kt.t,on:Kt.on,rf:{value:Vi.texture},re:{value:new Xt},ton:di.ton,cor:{value:new te(.1,.4,1)},pp:{value:Rt(99,0,0)}},$n=new We(new Ui(120,120),new Pe({uniforms:Cn,depthWrite:!1,vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:zi+Jn+`varying vec3 w;uniform sampler2D rf;uniform vec2 re;uniform vec3 ton,cor,pp;
void main(){vec3 v=normalize(cameraPosition-w);float z=length(cameraPosition-w);vec2 p=w.xz;float R=length(p);vec2 g=vec2(vn(p*2.1+vec2(t*.22,t*.1))-vn(p*2.1+vec2(.35,0)+vec2(t*.22,t*.1)),vn(p*2.1+vec2(3.,-t*.16))-vn(p*2.1+vec2(3.,.35)-vec2(0.,t*.16)))*.55;g+=vec2(vn(p*7.+t*.4)-.5,vn(p*7.+9.-t*.35)-.5)*.10;float lum=0.;
for(int i=0;i<3;i++){float ag=t-on[i].w;if(ag<0.||ag>6.)continue;vec2 d=p-on[i].xz;float r=length(d)+1e-3,x=r-ag*3.;float k=exp(-x*x/1.1)*exp(-ag*.62);g+=d/r*sin(x*9.)*k*.75;lum+=pow(max(cos(x*9.),0.),6.)*k;}
vec2 dp=p-pp.xz;float rp=length(dp)+1e-3;g+=dp/rp*sin(rp*11.-t*7.)*exp(-rp*1.6)*.30;
float fr=.045+.955*pow(1.-max(v.y,0.),4.2);vec2 uv=gl_FragCoord.xy/re+g*vec2(.006,.011)*clamp(7./z,.2,1.2);vec3 r=vec3(0.);float sw=0.;for(int i=0;i<7;i++){float k=float(i)-3.;float q=exp(-k*k*.18);r+=texture2D(rf,uv+vec2(k*.0005,k*.0016*(1.+R*.12))).rgb*q;sw+=q;}r/=sw;
vec2 gr=abs(fract(p/.86)-.5);float ln=smoothstep(.485,.5,max(gr.x,gr.y))*exp(-R*.33);
vec3 c=vec3(.0010,.0032,.012)+r*(.22+.60*fr)+cor*(.014*exp(-R*R*.12)+.005*exp(-R*.35));c+=ton*ln*.028;c+=mix(cor,vec3(.5,.8,1.),.5)*lum*.42;
c+=ton*.030*exp(-abs(v.y)*9.)*smoothstep(4.,20.,R);float f=1.-exp(-z*z*.0010-pow(z/24.,6.));c=mix(c,vec3(.0012,.0040,.014)+ton*.006,f);gl_FragColor=vec4(c,1.);}`}));$n.rotation.x=-Math.PI/2,$n.position.y=S,$n.renderOrder=1,ft.add($n);let sr={t:Kt.t,cor:Cn.cor,k:{value:1}},pi=new We(new Ui(9,9.5),new Pe({uniforms:sr,transparent:!0,depthTest:!1,depthWrite:!1,blending:Pi,vertexShader:`varying vec2 u;void main(){u=uv;vec3 c=vec3(0.,${(S+4.75).toFixed(2)},0.);vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x+vec3(0.,position.y,0.),1.);}`,fragmentShader:Jn+"varying vec2 u;uniform float t,k;uniform vec3 cor;void main(){float y=u.y,x=(u.x-.5)*2.;float w=mix(.62,.10,y);float a=exp(-pow(x/w,2.)*2.2)*smoothstep(0.,.12,y)*smoothstep(1.,.55,y)*(.35+.65*y);a*=.55+.75*fb(vec2(x/w*2.2+t*.05,y*1.4-t*.03));gl_FragColor=vec4(cor*a*.018*k,1.);}"}));pi.renderOrder=2,pi.frustumCulled=!1,ft.add(pi);let M=new Ge(8,8,{type:on,samples:0}),V=new ha($,M);V.addPass(new ua(ft,bt));let tt=new Ts(new Xt(64,64),.22,.6,.55);V.addPass(tt);let et=new ws({uniforms:{tDiffuse:{value:null},t:{value:0},ab:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,ab;void main(){vec2 q=u-.5;float r=dot(q,q);vec2 o=q*r*ab*.03;vec3 c=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b);c*=1.-.95*smoothstep(.16,.85,r*1.7);c=max(c-vec3(.0045,.0045,.0035),0.)*1.22;float L=max(c.r,max(c.g,c.b));vec3 k=c*(1.+L*.10)/(1.+L);k=mix(k,vec3(dot(k,vec3(.3,.55,.15))),smoothstep(1.4,9.,L)*.55);c=pow(max(k,0.),vec3(1./2.2));float n=fract(sin(dot(gl_FragCoord.xy+0.,vec2(12.9898,78.233)))*43758.5);vec3 fu=vec3(5.,13.,31.)/255.;c=max(c,fu)+min(c,fu)*.35*smoothstep(0.,.25,max(c.r,max(c.g,c.b)));gl_FragColor=vec4(c+(n-.5)*.008,1.);}"});V.addPass(et);let D=1,gt=1,St=Math.min(devicePixelRatio||1,o?1.75:1.6),Ut=m;function Nt(){D=n.w,gt=n.h,$.setPixelRatio(St),$.setSize(D,gt,!1),V.setPixelRatio(St),V.setSize(D,gt),tt.setSize(D*St*.5,gt*St*.5),Vi.setSize(Math.ceil(D*St*.75),Math.ceil(gt*St*.75)),Cn.re.value.set(D*St,gt*St),bt.aspect=D/gt,Bt()}let Yt=()=>D>760||D>gt*1.2,Jt=x=>Math.max(x.d*(n.zoom||1),x.l/(.3443*D/gt*n.lg));function Bt(){bt.setViewOffset(D,gt,-D*n.ox,gt*n.oy,D,gt),bt.updateProjectionMatrix()}let he=[{f:kt,d:11.2,l:3.7,h:1.9,giro:.1,cor:[.1,.36,1]},{f:le,d:8.9,l:1.9,h:.35,frente:.42,cor:[.08,.42,1]},{f:Gt,d:9.6,l:2.65,h:.8,giro:.16,cor:[.16,.36,1]},{f:$t,d:11.6,l:2.95,h:2.7,giro:.14,cor:[.06,.46,1]},{f:ce,d:10.8,l:2,h:1.9,giro:.2,cor:[.1,.46,1]},{f:()=>Dt(_e),d:10.4,l:2.5,h:.3,frente:.38,cor:[.3,.34,.85]},{f:Me,giro:0,d:10.6,l:2.7,h:4.4,cor:[.08,.4,1]},{f:k,giro:0,d:10.2,l:3,h:.9,cor:[.1,.4,1]},{f:Ct,giro:0,d:10.4,l:3,h:1.5,cor:[.1,.38,1]},{f:()=>at(_e),giro:0,d:10.6,l:2.4,h:.3,cor:[.2,.34,.95]},{id:"peao",f:()=>we(0),d:9.2,l:2.5,h:2.1,giro:0,cor:[.1,.46,1]},{id:"dama",f:()=>we(1),d:9.2,l:2.5,h:2.1,giro:0,cor:[.1,.46,1]},{id:"lance",f:()=>we(1),d:9.8,l:3.1,h:3,giro:0,cor:[.1,.46,1]},{id:"cubo",f:G,d:9.6,l:3,h:2.3,giro:0,cor:[.1,.46,1]},{id:"blocos",f:Vt,d:10.2,l:3.6,h:4.2,giro:0,cor:[.1,.46,1]},{id:"latam",f:ut,d:9.6,l:3,h:2.2,giro:0,cor:[.08,.4,1]},{id:"i2",f:It,d:8.6,l:2.6,h:2.2,giro:0,cor:[.1,.46,1]},{id:"grafico",f:Ht,d:9.4,l:3.3,h:2.2,giro:0,cor:[.08,.4,1]},{id:"play",f:qt,d:10.4,l:2.5,h:.3,frente:.38,cor:[.42,.24,.62]}],_e=f(".topo img"),xe=[],De=x=>xe[x]||(xe[x]=he[x].f()),Zt=0,Pt=1,_n=2.7,ae=0,ke=0,Qe=0,Fe=0,Hi=0,me=11.2,Ve=1.9,xn=0,Ue=!a,sn=0,Rn=0,vn=0,Bh=0,Oe=null,Gi=0,Wi=(x,A,L,W)=>{A.array.set(x.p),L.array.set(x.n),W.array.set(x.c),A.needsUpdate=L.needsUpdate=W.needsUpdate=!0};function zh(){let x=Kt.m.value,A=Se.array,L=Le.array,W=fi.array,N=Ke.array,Y=ui.array,J=de.array,rt=Xe.array;for(let q=0;q<m;q++){let z=R(x*1.45-W[q*4]*.45);z=z*z*z*(z*(z*6-15)+10);let H=Math.sin(3.14159*z),I=H*(W[q*4+1]-.35)*2.6*Kt.cal.value,C=Math.cos(I),B=Math.sin(I),U=T(A[q*3],L[q*3],z),st=T(A[q*3+1],L[q*3+1],z),j=T(A[q*3+2],L[q*3+2],z);A[q*3]=C*U+B*j,A[q*3+1]=st,A[q*3+2]=-B*U+C*j;for(let lt=0;lt<3;lt++)N[q*3+lt]=T(N[q*3+lt],Y[q*3+lt],z);if(z>.5)for(let lt=0;lt<4;lt++)J[q*4+lt]=rt[q*4+lt]}Se.needsUpdate=Ke.needsUpdate=de.needsUpdate=!0}let kh=d("main section"),Is=f(".trilha");Is.innerHTML=_.map(x=>`<button type="button"><i></i>${x}</button>`).join("");let Ls=[...Is.children];function Bl(x){kh.forEach((L,W)=>{L.classList.toggle("at",W==x),L.inert=W!=x}),Ls.forEach((L,W)=>{W==x?L.setAttribute("aria-current","true"):L.removeAttribute("aria-current"),L.firstChild.style.transform=`scaleX(${W<x?1:0})`});let A=Ls[x];Is.scrollWidth>Is.clientWidth&&Is.scrollTo({left:A.offsetLeft-20,behavior:a?"auto":"smooth"})}function mi(x,A){if(x=(x+6)%6,A&&Vh(),x==Zt)return;let L=De(x);if(Pt<1)zh();else{let W=xe[Zt];Wi(W,Se,de,Ke)}if(Wi(L,Le,Xe,ui),Zt=x,Pt=0,Kt.m.value=0,sn=0,xn=1,ae-=Math.round(ae/6.28318)*6.28318,Bl(x),Nn.troca(x),A)try{history.replaceState(null,"","#"+p[x])}catch{}}function Vh(){Ue=!1,f("#auto").setAttribute("aria-pressed","false")}{let x=De(0);Wi(x,Se,de,Ke),Wi(x,Le,Xe,ui)}let Nn={x:null,g:null,liga(){if(!this.x){let x=this.x=new(window.AudioContext||webkitAudioContext),A=this.g=x.createGain();A.gain.value=0;let L=x.createDynamicsCompressor();A.connect(L),L.connect(x.destination);let W=x.sampleRate*3,N=x.createBuffer(2,W,x.sampleRate);for(let rt=0;rt<2;rt++){let q=N.getChannelData(rt);for(let z=0;z<W;z++)q[z]=(Math.random()*2-1)*Math.pow(1-z/W,2.6)}let Y=this.v=x.createConvolver();Y.buffer=N;let J=x.createGain();J.gain.value=.55,Y.connect(J),J.connect(A)}this.x.resume(),this.g.gain.setTargetAtTime(.9,this.x.currentTime,.5),this.on=!0,this.A[Zt].slice(1).forEach((x,A)=>this.nota(x+12,.06,.15+A*.13,2.6))},des(){this.on=!1,this.g&&this.g.gain.setTargetAtTime(0,this.x.currentTime,.25)},A:[[38,57,62,65,69],[36,55,60,64,67],[34,53,58,62,69],[41,53,60,65,69],[43,55,59,62,67],[38,57,62,66,74]],hz:x=>440*2**((x-69)/12),nota(x,A=.09,L=0,W=1.8){let N=this.x,Y=N.currentTime+L,J=N.createOscillator(),rt=N.createGain();J.frequency.value=this.hz(x),rt.gain.setValueAtTime(0,Y),rt.gain.linearRampToValueAtTime(A,Y+.008),rt.gain.exponentialRampToValueAtTime(1e-4,Y+W),J.connect(rt),rt.connect(this.g),rt.connect(this.v),J.start(Y),J.stop(Y+W+.1)},troca(x){if(!this.on)return;let A=this.x,L=A.currentTime,W=A.createBufferSource(),N=A.createBiquadFilter(),Y=A.createGain();W.buffer=this.v.buffer,N.type="bandpass",N.Q.value=.9,N.frequency.setValueAtTime(260,L),N.frequency.exponentialRampToValueAtTime(2600,L+1.1),N.frequency.exponentialRampToValueAtTime(400,L+2.6),Y.gain.setValueAtTime(0,L),Y.gain.linearRampToValueAtTime(.3,L+.9),Y.gain.linearRampToValueAtTime(0,L+2.7),W.connect(N),N.connect(Y),Y.connect(this.g),W.start(L),this.A[x].slice(1).forEach((J,rt)=>this.nota(J+12,.06,1.3+rt*.13,2.6))},onda(){if(!this.on)return;let x=this.A[Zt];this.nota(x[1+Math.floor(Math.random()*4)]+24,.07),this.nota(x[0],.25,0,1.4)}},Xi=document.createElement("i"),zl=new Xt,gi=new sa,kl=new bn(Rt(0,1,0),-S),ma=Rt(),rr=(x,A)=>{zl.set(x/D*2-1,1-A/gt*2),gi.setFromCamera(zl,bt),Kt.rd.value.copy(gi.ray.direction),Kt.ro.value.copy(gi.ray.origin),gi.ray.intersectPlane(kl,ma)&&ma.length()<9?Cn.pp.value.copy(ma):Cn.pp.value.set(99,0,0)};function Hh(x,A){rr(x,A);let L=gi.ray.direction,W=gi.ray.origin,N=-W.dot(L),Y=W.clone().addScaledVector(L,N);Y.y<S&&L.y<0&&gi.ray.intersectPlane(kl,Y),Kt.on.value[Bh++%3].set(Y.x,Y.y,Y.z,vn),xn=Math.max(xn,.7),Nn.onda()}Xi.addEventListener("pointerdown",x=>{if(!x.button){Oe={x:x.clientX,y:x.clientY,x0:x.clientX,y0:x.clientY,t:performance.now()};try{Xi.setPointerCapture(x.pointerId)}catch{}Gi=1,rr(x.clientX,x.clientY)}}),Xi.addEventListener("pointermove",x=>{if(rr(x.clientX,x.clientY),Gi=1,Rn=vn,Oe){let A=x.clientX-Oe.x,L=x.clientY-Oe.y;Oe.x=x.clientX,Oe.y=x.clientY,ke=A*.0062,Fe=L*.0038,ae+=ke,Qe=R(Qe+Fe,-.35,.75),Math.hypot(x.clientX-Oe.x0,x.clientY-Oe.y0)>8&&s.cl.add("mexeu")}});let Vl=x=>{if(!Oe)return;let A=Math.hypot(x.clientX-Oe.x0,x.clientY-Oe.y0),L=performance.now()-Oe.t;x.type=="pointerup"&&A<8&&L<500?(Hh(x.clientX,x.clientY),s.cl.add("mexeu")):x.type=="pointerup"&&x.pointerType=="touch"&&L<420&&Math.abs(x.clientX-Oe.x0)>90&&Math.abs(x.clientY-Oe.y0)<60&&mi(Zt+(x.clientX<Oe.x0?1:-1),!0),Oe=null,x.pointerType=="touch"&&(Gi=0)};Xi.addEventListener("pointerup",Vl),Xi.addEventListener("pointercancel",Vl),Xi.addEventListener("pointerleave",()=>{Oe||(Gi=0)});let Hl=0;l("wheel",x=>{if(x.ctrlKey)return;let A=performance.now();A-Hl<950||Math.abs(x.deltaY)<12||(Hl=A,mi(Zt+(x.deltaY>0?1:-1),!0))},{passive:!0}),l("keydown",x=>{if(!(x.metaKey||x.ctrlKey||x.altKey)){if(x.key=="ArrowRight"||x.key=="ArrowDown"||x.key=="PageDown")mi(Zt+1,!0);else if(x.key=="ArrowLeft"||x.key=="ArrowUp"||x.key=="PageUp")mi(Zt-1,!0);else return;x.preventDefault()}}),Ls.forEach((x,A)=>x.addEventListener("click",()=>mi(A,!0))),f("#auto").addEventListener("click",x=>{Ue=!Ue,sn=0,x.currentTarget.setAttribute("aria-pressed",Ue)}),f("#auto").setAttribute("aria-pressed",Ue),f("#som").addEventListener("click",x=>{let A=!Nn.on;A?Nn.liga():Nn.des(),x.currentTarget.setAttribute("aria-pressed",A)}),document.addEventListener("visibilitychange",()=>{document.hidden?Nn.x&&Nn.x.suspend():(lr=performance.now(),Nn.on&&Nn.x.resume())}),l("resize",Nt);let ar=new Te,Gl=new mn,Wl=Rt(),or=new te;function Xl(x){vn+=x,Kt.t.value=vn,et.uniforms.t.value=vn;let A=he[Zt];Pt<1&&(Pt=Math.min(1,Pt+x/(a?.9:_n)),Kt.m.value=Pt),Ue&&!document.hidden?(sn+=x/9.5,Ls[Zt].firstChild.style.transform=`scaleX(${R(sn)})`,sn>=1&&Pt==1&&mi(Zt+1)):Ls[Zt].firstChild.style.transform="scaleX(1)";let L=1-Math.exp(-x*2.2);if(!Oe)if(ae+=ke,ke*=Math.exp(-x*3),Fe*=Math.exp(-x*4),Qe+=Fe,Qe=T(Qe,0,1-Math.exp(-x*.9)),A.frente){let Y=a?0:Math.sin(vn*.42)*A.frente;Math.abs(ke)<.004&&(ae=T(ae,Y,1-Math.exp(-x*1.6)))}else a||(ae+=A.giro*x);me=T(me,Jt(A),L),Ve=T(Ve,A.h,L);let W=n.an;bt.position.set(Math.sin(W)*me,Ve+Qe*3.2,Math.cos(W)*me),Wl.set(0,-.12-Ve*.05,0),bt.lookAt(Wl),bt.updateMatrixWorld(),Kt.foco.value=bt.position.length(),Gl.set(0,ae,0),ar.makeRotationFromEuler(Gl),n.incl!=null&&(ar.premultiply(new Te().makeRotationX(n.incl)),ar.setPosition(0,.12,0)),Kt.rot.value.copy(ar),Kt.luz.value.set(Math.sin(vn*.35)*1.1+.5,.9,1.15),Kt.pt.value=T(Kt.pt.value,Oe?0:Gi,1-Math.exp(-x*5)),or.setRGB(...A.cor),Cn.cor.value.lerp(or,L),di.ton.value.lerp(or,L*.6),xn*=Math.exp(-x*1.6),et.uniforms.ab.value=xn,sr.k.value=1+.8*Math.sin(3.1416*Pt);let N=gt*St*.012*n.pt*Math.sqrt(22e4/Ut)*(Yt()?1:.86);Kt.px.value=N,$n.visible=pi.visible=Un.visible=!1,Kt.mir.value=1,Kt.px.value=N*.62,$.setRenderTarget(Vi),$.setClearColor(0,1),$.clear(),$.render(ft,bt),$.setRenderTarget(null),$n.visible=pi.visible=Un.visible=!0,Kt.mir.value=0,Kt.px.value=N,V.render()}let lr=performance.now(),Ds=[],cr=0;function Gh(x){requestAnimationFrame(Gh);let A=Math.min(.05,(x-lr)/1e3),L=x-lr;if(lr=x,!document.hidden&&(Xl(A),cr<5&&L<400&&(Ds.push(L),Ds.length>=50))){Ds.sort((N,Y)=>N-Y);let W=Ds[25];Ds=[],cr++,W>24?St>1.01?(St=Math.max(1,St*.78),Nt()):Ut>6e4?(Ut=Math.floor(Ut*.66),wt.setDrawRange(0,Ut)):St>.7&&(St=.7,Nt()):cr>2&&(cr=5)}}Nt(),Bl(0),window.__pronta=1;let ql=()=>{let x=p.indexOf(location.hash.slice(1));(x>0||x==0&&Zt)&&mi(x,!0)};l("hashchange",ql),r||(_e.decode?_e.decode():Promise.resolve()).catch(()=>{}).then(ql),e={R:$,pega:De,EX:n,poster(){return i.toDataURL("image/webp",.86)},ajusta(x,A){St=x,Ut=A,wt.setDrawRange(0,A),Nt()},NOS:Ie,HOP:v,ALT:se,LIG:ue,PISO:S,CID:Ft,mp:pt,proj(x){return x.applyMatrix4(Kt.rot.value).project(bt),[(x.x+1)/2*D,(1-x.y)/2*gt]},V:Rt,nos:()=>Et.map(x=>Ot[x]),pts:()=>Ot,idx:x=>he.findIndex(A=>A.id==x),carrega(x,A){Wi(De(A??x),Se,de,Ke),Wi(De(x),Le,Xe,ui),Zt=x},quadro(x){let A=he[x.k],L=he[x.de==null?x.k:x.de],W=x.de==null?1:w(0,1,x.m);Ue=!1,Pt=x.de==null?1:x.m,Kt.m.value=Pt,vn=x.t,ae=x.yaw,Qe=x.pit,ke=Fe=0,me=T(Jt(L),Jt(A),W),Ve=T(L.h,A.h,W);let N=A.cor.map((Y,J)=>T(L.cor[J],Y,W));Cn.cor.value.setRGB(...N),di.ton.value.setRGB(...N),or.setRGB(...N),n.an=x.an,n.incl=x.incl,Kt.mv.value.set(...x.mv||[0,0,0]),Kt.alv.value.set(...x.al||[0,0,0]);for(let Y=0;Y<4;Y++)Kt.pc.value[Y].set(...x.pc?x.pc[Y]:[0,0,0,0]);Kt.bri.value=x.bri||0,x.lv&&(Kt.lv.value=x.lv,Kt.gl.value=x.gl,Kt.lk.value=x.lk),x.fx!=null&&(Kt.fx.value=x.fx,Kt.fph.value=x.fph),bt.position.set(Math.sin(x.an)*me,Ve+Qe*3.2,Math.cos(x.an)*me),bt.lookAt(0,-.12-Ve*.05,0),bt.updateMatrixWorld(),x.pt>.01&&rr(x.x,x.y),Kt.pt.value=Gi=x.pt,Xl(1e-5)}}}return e}var Ih={hero:{k:2,A:.42,y0:.12,ox:0,oy:-.066,lg:.5,zoom:1.12,ciclo:{de:0,G:5,IDA:3.2,R:10,VOLTA:3.6,incl:.52}},hub:{k:3,A:.2,y0:0,ox:.22,oy:.03,lg:.56,zoom:.92},rainha:{k:4,A:.45,y0:.3,ox:-.22,oy:0,lg:.56,zoom:.92},cubo:{k:"cubo",A:.34,y0:.62,ox:-.22,oy:.035,lg:.56,zoom:1.13,passo:Z0,final:0,parado:{pc:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[.1,.62,.3,.28]]}},blocos:{k:"blocos",A:.2,y0:.62,ox:-.225,oy:.13,lg:.52,zoom:1,passo:X0,parado:{lv:[.25,0,.25,.85,.25,.25,0],gl:[.4,.2,.4,1,.4,.4,.2],lk:[0,1,0,1,1,1,0,0]}},produtos:{k:"grafico",capa:"i2",yc:.42,A:.16,y0:.1,ox:.235,oy:.03,lg:.54,zoom:1,ciclo:{de:"i2",G:4.2,IDA:2.8,R:7,VOLTA:2.8},passo:(i,t,e)=>({yw:.36*(1-e)})},latam:{k:"latam",A:.13,y0:0,ox:.2,oy:.045,lg:.5,zoom:1,passo:q0,nomes:[[0,"S\xE3o Paulo","baixo"],[12,"Bogot\xE1"],[13,"Lima","esq"],[15,"Buenos Aires","baixo"],[23,{pt:"Cidade do M\xE9xico",en:"Mexico City",es:"Ciudad de M\xE9xico"}]],parado:{fx:20,fph:.3}},segmentos:{k:1,A:.3,y0:0,ox:0,oy:-.085,lg:.4,zoom:1.36},parceiros:{k:2,A:.16,y0:.12,ox:0,oy:-.1,lg:1,zoom:1.12,cz:1.3,ciclo:{de:0,G:3,IDA:3,R:14,VOLTA:3.2,incl:.44}},canal:{k:"play",capa:5,ciclo:{de:5,G:4,IDA:2.4,R:5,VOLTA:2.4},A:.26,y0:.1,ox:-.225,oy:.03,lg:.5,zoom:1.08},promove:{k:"dama",A:.22,y0:.42,ox:-.22,oy:.02,lg:.56,zoom:.96,ciclo:{de:"peao",G:4,IDA:3,R:8,VOLTA:3},passo:wh,final:[[3,1],1]},datahub:{k:3,A:.2,y0:0,ox:.225,oy:.085,lg:.47,zoom:1.04},peao:{k:"dama",A:.22,y0:.42,ox:.215,oy:.085,lg:.5,zoom:1,ciclo:{de:"peao",G:4,IDA:3,R:8,VOLTA:3},passo:wh,final:[[3,1],1]},lance:{k:"lance",A:.16,y0:.55,ox:.225,oy:.045,lg:.5,zoom:.96,passo:J0,final:[[3,3],0]}},tr=(i,t)=>[(i-2.5)*1.3,(t-2.5)*1.3];function wh(i,t,e){let n=tr(3,3),s=tr(3,1),r=i<t.G?ln((i-1.7)/1.3):i<t.G+t.IDA+t.R?1:1-ln((i-t.G-t.IDA-t.R)/t.VOLTA),a=i<t.G?.16*Math.sin(3.14159*pa((i-1.7)/1.3,0,1)):0;return{mv:[n[0]+(s[0]-n[0])*r,a,n[1]+(s[1]-n[1])*r],al:[s[0],s[1],i<t.G+t.IDA+t.R?ln((i-.8)/.8):1-ln((i-t.G-t.IDA-t.R)/1.5)]}}var W0=[3,1,5,2,0,6,4],Oi={lv:Array(7).fill(0),gl:Array(7).fill(0),lk:Array(8).fill(0),t:0};function X0(i){let t=Math.min(.06,Math.max(0,i-Oi.t));Oi.t=i;let e=W0[Math.floor(i/2.8)%7];if(Cs>.1&&Zn==null){let a=95;fe.NOS.forEach(([o,l],c)=>{let h=fe.proj(fe.V(o,fe.PISO+fe.ALT[c]*.7+Oi.lv[c],l)),f=Math.hypot(h[0]-Dl,h[1]-Ks);f<a&&(a=f,e=c)})}let n=new Set(fe.LIG.filter(a=>a.includes(e)).flat()),s=1-Math.exp(-t*4.2),r=(a,o,l)=>a[o]+=(l-a[o])*s;for(let a=0;a<7;a++)r(Oi.lv,a,a==e?.85:n.has(a)?.25:0),r(Oi.gl,a,a==e?1:n.has(a)?.4:.15);return fe.LIG.forEach((a,o)=>r(Oi.lk,o,a.includes(e)?1:0)),Oi}var Sl=9;function q0(i){let t=i%18,e=t<7?Sl*ln((t-.6)/6.4)*1.02:t<12.6?Sl*1.02:Sl*1.02*(1-ln((t-12.6)/4.6)),n=t<11.6?t*.42:11.6*.42-(t-11.6)*.62;return{fx:Math.max(0,e),fph:n+10}}var Y0=[[-.5,-.2,.8,.6],[-1.2,.25,-.45,-.7],[1.2,.05,-.4,.75],[.6,.72,.55,-.85]];function Z0(i){let t=i%16;return{bri:.55*Math.exp(-Math.pow((t-6.5)/.55,2)),pc:Y0.map((n,s)=>{let r=ln((t-1.6-s*.95)/1.6),a=ln((t-12.6-(3-s)*.22)/2.4),o=1-r+r*a,l=o*.07;return[n[0]*o,n[1]*o+l*Math.sin(i*1.1+s*1.7),n[2]*o,n[3]*o+l*Math.sin(i*.8+s)]})}}var Th=[[2,2],[4,2],[3,3],[1,3]],Eh=3.4;function J0(i){let t=Math.floor(i/Eh),e=i-t*Eh,n=tr(...Th[t%4]),s=tr(...Th[(t+1)%4]),r=ln((e-1.5)/1.4),a=e<.9?null:1;return{mv:[n[0]+(s[0]-n[0])*r,.2*Math.sin(3.14159*pa((e-1.5)/1.4,0,1)),n[1]+(s[1]-n[1])*r],al:a?[s[0],s[1],ln((e-.9)/.5)]:[n[0],n[1],t?1-ln(e/.8):0]}}var pa=(i,t,e)=>Math.min(e,Math.max(t,i)),ln=i=>(i=pa(i,0,1),i*i*(3-2*i)),Ah=[...document.querySelectorAll(".luz")],$0=new URLSearchParams(location.search),Ll=$0.has("luz")||window.__poster,K0=matchMedia("(prefers-reduced-motion:reduce)").matches,Q0=matchMedia("(pointer:coarse)").matches,j0=navigator.connection&&navigator.connection.saveData,nr=document.createElement("canvas");nr.width=588;nr.height=496;var Lh=!1;if(document.querySelector("[data-cena=canal]")||window.__poster){let i=new Image;i.onload=()=>{let e=588*i.height/i.width;nr.getContext("2d").drawImage(i,0,(496-e)/2,588,e),Lh=!0,window.__olhoOk=1},i.src="img/seeai-eye.png"}var fe=null,$e=null,Ee=null,er=0,Cl=0,As=0,Ps=!1,Es=[],fa=new Map,Dh=0,Uh=0,bl=0,wl=0,Dl=0,Ks=0,Cs=0,Tl=0,Nh=0,Qs=0,da=0,Zn=null,Dn=0,$s=0,El=0,Al=0,Ch=0,t1=0,Rl={},Rs=i=>typeof i=="string"?fe.idx(i):i,Pl=Q0?[[1.6,8e4],[1.25,55e3],[1,36e3],[.8,24e3]]:[[1.5,22e4],[1.25,15e4],[1,95e3],[.8,6e4],[.62,38e3]],Yn=window.LUZHOME={get fase(){return Dn},set fase(i){Dn=i},get e(){return{m:Yn.m,cena:Ee&&Ee.n,niv:As,morto:Ps,md:Yn.md,gpu:Yn.gpu}}};function Ul(i,t){let e=i.getBoundingClientRect(),n=innerWidth<=1100,s=fe.EX;s.w=Math.max(200,Math.round(e.width)),s.h=Math.max(200,Math.round(e.height)),s.ox=n?0:t.ox,s.oy=n?0:t.oy,s.lg=n?.86:t.lg,s.zoom=n?t.cz||.8:t.zoom,fe.ajusta(Math.min(Pl[As][0],devicePixelRatio||1)*Math.min(1,1500/s.w),Pl[As][1])}function e1(){$e=document.createElement("canvas"),$e.setAttribute("aria-hidden","true");try{fe=Ml($e,nr)}catch{fe=null}if(!fe)return Ps=!0,!1;let i=fe.R.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");if(Yn.gpu=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"",!Ll&&/swiftshader|llvmpipe|software|basic render/i.test(Yn.gpu))return n1(),!1;let e=$e;return e.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),e!==$e)return;let s=Ee&&Ee.h;if(Fl(),e.remove(),fe=$e=null,++t1>4){Ps=!0,Ol();return}setTimeout(()=>{s&&hi&&!Ee&&Nl(s)},700)}),!0}function n1(){Ps=!0,cancelAnimationFrame(er),Ee=null,$e&&$e.remove();let i=document.querySelector(".luz-ctl");i&&(i.hidden=!0)}var i1=document.documentElement.lang.slice(0,2),js=null;function s1(i,t){js||(js=i.c.nomes.map(([e,n,s])=>{let r=document.createElement("span");return r.className="luz-nome"+(s?" "+s:""),r.textContent=n.pt?n[i1]||n.pt:n,i.h.append(r),{e:r,i:e}}));for(let e of js){let[n,s]=fe.proj(fe.mp(...fe.CID[e.i],.05));e.e.style.transform=`translate(${n.toFixed(1)}px,${s.toFixed(1)}px)`,e.e.style.opacity=(.95*ln((t-fe.HOP[e.i])*3+.2)).toFixed(2)}}function Nl(i){if(Ps||Ee&&Ee.h===i||!fe&&!e1())return;let t=i.dataset.cena,e=Ih[t];if(t==="canal"&&!Lh){setTimeout(()=>i.classList.contains("foco")&&hi&&Nl(i),400);return}cancelAnimationFrame(er),Ee&&(Rl[Ee.n]=Dn),Dn=Rl[t]||0,$e.classList.remove("on"),i.append($e),Ee={h:i,n:t,c:e,t:0,q:0,g:0},Qs=da=0,Ul(i,e),e.ciclo?fe.carrega(Rs(e.k),Rs(e.ciclo.de)):fe.carrega(Rs(e.k)),Es=[],Cl=performance.now(),er=requestAnimationFrame(Fh)}function Fl(){js&&js.forEach(i=>i.e.style.opacity=0),Ee&&(Rl[Ee.n]=Dn),cancelAnimationFrame(er),$e&&$e.classList.remove("on"),Ee&&Ee.n==="hero"&&window.LUZREDE&&LUZREDE(1,null),Ee&&Ee.n==="parceiros"&&window.LUZPARC&&LUZPARC(1,null),Ee=null}function Fh(i){er=requestAnimationFrame(Fh);let t=i-Cl,e=Math.min(.05,t/1e3);if(Cl=i,document.hidden||!Ee)return;let n=Ee,s=n.c;$s&&(As+=$s,$s=0,Ul(n.h,s));let r=1-Math.exp(-e*5);bl+=(Dh-bl)*r,wl+=(Uh-wl)*r,i-Nh>420&&(Cs=0),Tl+=(Cs*.72-Tl)*(1-Math.exp(-e*(Cs?7:1.6))),Zn||(Qs+=da*e,da*=Math.exp(-e*3.2),Qs*=Math.exp(-e*.5)),n.q>2&&(n.t+=e);let a=1,o=null,l=null,c={},h=Rs(s.k);if(s.ciclo){let{G:f,IDA:d,R:p,VOLTA:_}=s.ciclo,S=f+d+p+_;n.q>2&&Zn==null&&(Dn=(Dn+Math.min(.3,t/1e3))%S);let m=Dn;a=m<f?0:m<f+d?ln((m-f)/d):m<f+d+p?1:1-ln((m-f-d-p)/_),o=Rs(s.ciclo.de),l=s.ciclo.incl?s.ciclo.incl*(1-a):null,n.g=a>=1?0:n.g+(s.ciclo.incl?e*.12:0),Yn.m=a,s.passo&&(c=s.passo(m,s.ciclo,a))}else s.passo&&(n.q>2&&Zn==null&&(Dn+=Math.min(.3,t/1e3)),c=s.passo(Dn));if(fe.quadro({...c,k:h,de:o,m:a,t:6+n.t,yaw:s.y0+(c.yw||0)+s.A*Math.sin(n.t*.55)+Qs+n.g*(1-a),pit:-wl*.2,an:bl*.34,incl:l,x:Dl,y:Ks,pt:Tl}),s.nomes&&s1(n,c.fx),n.n==="hero"&&window.LUZREDE&&LUZREDE(a,fe),n.n==="parceiros"&&window.LUZPARC&&LUZPARC(a,fe),++n.q===3&&$e.classList.add("on"),n.q>8&&t<900&&(Es.push(t),Es.length>=40)){if(Es.sort((f,d)=>f-d),Yn.md=Es[20],Es=[],Ll)return;Yn.md>27?(El=0,++Al>=3&&(Al=0,As<Pl.length-1&&($s=1))):(Al=0,Yn.md<18&&As>0&&Ch<6&&++El>=5&&(El=0,Ch++,$s=-1))}}var hi=!1,Il=null;try{Il=localStorage.getItem("seeai-movimento")}catch{}var Rh=new IntersectionObserver(i=>{i.forEach(n=>fa.set(n.target,n.isIntersecting?n.intersectionRect.height:0));let t=null,e=60;fa.forEach((n,s)=>{n>e&&(e=n,t=s)}),document.documentElement.classList.toggle("luz-foco",!!t),fa.forEach((n,s)=>s.classList.toggle("foco",s===t)),hi&&(t?Nl(t):Fl())},{threshold:[0,.15,.3,.45,.6,.75,.9,1]});(function(){let t=[...document.querySelectorAll(".nav-desktop a,.nav-mobile-link")].filter(r=>r.hash&&r.pathname===location.pathname&&document.getElementById(r.hash.slice(1)));if(t.length<4)return;let e=[...document.querySelectorAll("section")],n=0,s=()=>{n=0;let r=null;for(let o of e)o.getBoundingClientRect().top<=innerHeight*.45&&(r=o);let a=r&&(r.dataset.menu||r.id);for(let o of t){let l=o.hash==="#"+a;o.classList.toggle("is-active",l),l?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")}};addEventListener("scroll",()=>{n||(n=requestAnimationFrame(s))},{passive:!0}),s()})();var Bi=document.querySelector(".luz-ctl");function Ol(){if(!Bi)return;Bi.hidden=Ps,Bi.setAttribute("aria-pressed",hi);let i=({en:["Pause motion","Turn motion on"],es:["Pausar movimiento","Activar movimiento"]}[document.documentElement.lang.slice(0,2)]||["Pausar movimento","Ligar movimento"])[hi?0:1];Bi.querySelector("span").textContent=i,Bi.title=i}function Oh(i){hi=i,Ol(),Ah.forEach(t=>Rh.unobserve(t)),fa.clear(),i||Fl(),Ah.forEach(t=>Rh.observe(t))}Bi&&Bi.addEventListener("click",()=>{Oh(!hi);try{localStorage.setItem("seeai-movimento",hi?"1":"0")}catch{}});if(!window.__poster){let i=Ll||(Il?Il==="1":!(K0||j0));Ol(),(window.requestIdleCallback||(t=>setTimeout(t,300)))(()=>Oh(!!i),{timeout:1500})}addEventListener("pointermove",i=>{if(i.pointerType==="touch"||!Ee)return;let t=Ee.h.getBoundingClientRect();if(Dh=i.clientX/innerWidth*2-1,Uh=i.clientY/innerHeight*2-1,Dl=i.clientX-t.left,Ks=i.clientY-t.top,Cs=Ks>0&&Ks<t.height?1:0,Nh=performance.now(),Zn!=null){let e=i.clientX-Zn;Zn=i.clientX,Qs+=e*.006,da=pa(e*.15,-3,3),Cs=0}},{passive:!0});addEventListener("pointerdown",i=>{i.button||i.pointerType==="touch"||!Ee||!i.target.closest(".hero-3d,.faixa-3d")||i.target.closest("a,button,h1,h2,p")||(Zn=i.clientX,i.preventDefault())});addEventListener("pointerup",()=>Zn=null);var Ph;addEventListener("resize",()=>{clearTimeout(Ph),Ph=setTimeout(()=>Ee&&Ul(Ee.h,Ee.c),200)});window.__fazPoster=(i,t,e,n)=>{fe||($e=document.createElement("canvas"),fe=Ml($e,nr),window.__cv=$e);let s=Ih[i],r=fe.EX;r.w=t,r.h=e,r.ox=n?0:s.ox,r.oy=n?0:s.oy,r.lg=n?.86:s.lg,r.pt=1,r.zoom=n?s.cz||.8:s.zoom,fe.ajusta(1.25,32e4);let a=Rs(s.capa||s.k);fe.carrega(a);let o=s.final?tr(...s.final[0]):null;return fe.quadro({...s.parado||{},mv:o?[o[0],0,o[1]]:null,al:o?[o[0],o[1],s.final[1]]:null,k:a,de:null,m:1,t:8,yaw:(s.yc??s.y0)+s.A*.5,pit:0,an:0,incl:null,x:0,y:0,pt:0}),fe.poster()};window.__pontos=()=>fe.nos().map(i=>fe.proj(i.clone()));window.__todos=()=>fe.pts().map(i=>{let t=i.clone(),e=fe.proj(t);return[Math.round(e[0]),Math.round(e[1]),+t.z.toFixed(4)]});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
