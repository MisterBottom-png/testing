import{c as ko,N as Sn,S as zn,C as Ke,F as lo,V as Ve,R as Vo,a as Ht,w as ra,M as wt,W as La,b as Hn,d as Tt,L as ri,H as Bi,U as kn,D as Yt,B as qt,e as li,f as Gi,p as zo,g as ci,h as Zn,i as yt,O as Wo,P as On,j as Ui,k as fi,E as Xo,l as Ft,A as Yo,m as Wi,n as un,o as Di,q as Ea,r as di,s as ui,t as co,u as qo,v as Mn,x as Bn,y as Hi,z as xn,G as Gn,I as Kn,J as Yn,K as Ii,Q as Ko,T as $o,X as ti,Y as Zo,Z as Qo,_ as jo,$ as Jo,a0 as es,a1 as ts,a2 as ns,a3 as is,a4 as as,a5 as rs,a6 as os,a7 as ss,a8 as ls,a9 as cs,aa as fs,ab as ds,ac as us,ad as _i,ae as Xi,af as Ei,ag as hs,ah as si,ai as ps,aj as ms,ak as _s,al as gs,am as fo,an as vs,ao as Ss,ap as Es,aq as Ms,ar as tt,as as xs,at as Ts,au as bs,av as Ma,aw as ln,ax as Ni,ay as uo,az as ho,aA as po,aB as Vn,aC as ws,aD as As,aE as Rs,aF as Cs,aG as mo,aH as Nn,aI as Ps,aJ as ys,aK as Ls,aL as _o,aM as Us,aN as go,aO as vo,aP as Yi,aQ as qi,aR as Ki,aS as $i,aT as dt,aU as Ua,aV as Da,aW as Ia,aX as Na,aY as Fa,aZ as Oa,a_ as Ba,a$ as Ga,b0 as Ha,b1 as ka,b2 as Va,b3 as za,b4 as Wa,b5 as Xa,b6 as Ya,b7 as qa,b8 as Ka,b9 as $a,ba as Za,bb as Qa,bc as ja,bd as Ja,be as er,bf as tr,bg as nr,bh as ir,bi as ar,bj as rr,bk as oa,bl as sa,bm as la,bn as ca,bo as fa,bp as da,bq as ua,br as Ds,bs as or,bt as Is,bu as Ci,bv as Ns,bw as sr,bx as lr,by as cr,bz as ha,bA as pa,bB as Fs,bC as So,bD as Os,bE as Bs,bF as Gs,bG as Eo,bH as fr,bI as Oe,bJ as dr,bK as Mo,bL as Hs,bM as xo,bN as ks,bO as ur,bP as Bt,bQ as Vs,bR as zs,bS as Ws,bT as Xs,bU as Ys,bV as To,bW as qs,bX as Ks,bY as $s,bZ as Zs,b_ as Qs,b$ as bo,c0 as js,c1 as Js,c2 as el,c3 as tl,c4 as nl,c5 as il,c6 as al,c7 as gi,c8 as Qn,c9 as Qt,ca as jn,cb as jt,cc as wo,cd as tn,ce as rn,cf as Fi,cg as rl,ch as Ao,ci as ol,cj as sl,ck as hr,cl as ll,cm as cl,cn as fl,co as dl,cp as pr,cq as ul,cr as mr,cs as hl,ct as Zi,cu as _r,cv as Qi,cw as Mi,cx as pl,cy as gr,cz as vr,cA as xi,cB as ml}from"./index-Ck96-xqx.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ro(){let e=null,n=!1,t=null,i=null;function r(a,o){t(a,o),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function _l(e){const n=new WeakMap;function t(s,f){const d=s.array,p=s.usage,u=d.byteLength,c=e.createBuffer();e.bindBuffer(f,c),e.bufferData(f,d,p),s.onUploadCallback();let _;if(d instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=e.HALF_FLOAT;else if(d instanceof Uint16Array)s.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=e.SHORT;else if(d instanceof Uint32Array)_=e.UNSIGNED_INT;else if(d instanceof Int32Array)_=e.INT;else if(d instanceof Int8Array)_=e.BYTE;else if(d instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:c,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:s.version,size:u}}function i(s,f,d){const p=f.array,u=f.updateRanges;if(e.bindBuffer(d,s),u.length===0)e.bufferSubData(d,0,p);else{u.sort((_,M)=>_.start-M.start);let c=0;for(let _=1;_<u.length;_++){const M=u[c],x=u[_];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++c,u[c]=x)}u.length=c+1;for(let _=0,M=u.length;_<M;_++){const x=u[_];e.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const f=n.get(s);f&&(e.deleteBuffer(f.buffer),n.delete(s))}function o(s,f){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=n.get(s);(!p||p.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const d=n.get(s);if(d===void 0)n.set(s,t(s,f));else if(d.version<s.version){if(d.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,s,f),d.version=s.version}}return{get:r,remove:a,update:o}}var gl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vl=`#ifdef USE_ALPHAHASH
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
#endif`,Sl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,El=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ml=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tl=`#ifdef USE_AOMAP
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
#endif`,bl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wl=`#ifdef USE_BATCHING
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
#endif`,Al=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yl=`#ifdef USE_IRIDESCENCE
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
#endif`,Ll=`#ifdef USE_BUMPMAP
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
#endif`,Ul=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Il=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ol=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hl=`#define PI 3.141592653589793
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
} // validated`,kl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vl=`vec3 transformedNormal = objectNormal;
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
#endif`,zl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ql="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$l=`#ifdef USE_ENVMAP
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
#endif`,Zl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ql=`#ifdef USE_ENVMAP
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
#endif`,jl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jl=`#ifdef USE_ENVMAP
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
#endif`,ec=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ic=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ac=`#ifdef USE_GRADIENTMAP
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
}`,rc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lc=`uniform bool receiveShadow;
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
#endif`,cc=`#ifdef USE_ENVMAP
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
#endif`,fc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pc=`PhysicalMaterial material;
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
#endif`,mc=`struct PhysicalMaterial {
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
}`,_c=`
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
#endif`,gc=`#if defined( RE_IndirectDiffuse )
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
#endif`,vc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ec=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ac=`#if defined( USE_POINTS_UV )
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
#endif`,Rc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uc=`#ifdef USE_MORPHTARGETS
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
#endif`,Dc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ic=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gc=`#ifdef USE_NORMALMAP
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
#endif`,Hc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$c=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Jc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tf=`float getShadowMask() {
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
}`,nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,df=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,bf=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,yf=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,If=`#define LAMBERT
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
}`,Nf=`#define MATCAP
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define NORMAL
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
}`,Gf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,Vf=`#define STANDARD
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
}`,zf=`#define TOON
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
}`,Wf=`#define TOON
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
}`,Xf=`uniform float size;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Kf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:gl,alphahash_pars_fragment:vl,alphamap_fragment:Sl,alphamap_pars_fragment:El,alphatest_fragment:Ml,alphatest_pars_fragment:xl,aomap_fragment:Tl,aomap_pars_fragment:bl,batching_pars_vertex:wl,batching_vertex:Al,begin_vertex:Rl,beginnormal_vertex:Cl,bsdfs:Pl,iridescence_fragment:yl,bumpmap_pars_fragment:Ll,clipping_planes_fragment:Ul,clipping_planes_pars_fragment:Dl,clipping_planes_pars_vertex:Il,clipping_planes_vertex:Nl,color_fragment:Fl,color_pars_fragment:Ol,color_pars_vertex:Bl,color_vertex:Gl,common:Hl,cube_uv_reflection_fragment:kl,defaultnormal_vertex:Vl,displacementmap_pars_vertex:zl,displacementmap_vertex:Wl,emissivemap_fragment:Xl,emissivemap_pars_fragment:Yl,colorspace_fragment:ql,colorspace_pars_fragment:Kl,envmap_fragment:$l,envmap_common_pars_fragment:Zl,envmap_pars_fragment:Ql,envmap_pars_vertex:jl,envmap_physical_pars_fragment:cc,envmap_vertex:Jl,fog_vertex:ec,fog_pars_vertex:tc,fog_fragment:nc,fog_pars_fragment:ic,gradientmap_pars_fragment:ac,lightmap_pars_fragment:rc,lights_lambert_fragment:oc,lights_lambert_pars_fragment:sc,lights_pars_begin:lc,lights_toon_fragment:fc,lights_toon_pars_fragment:dc,lights_phong_fragment:uc,lights_phong_pars_fragment:hc,lights_physical_fragment:pc,lights_physical_pars_fragment:mc,lights_fragment_begin:_c,lights_fragment_maps:gc,lights_fragment_end:vc,logdepthbuf_fragment:Sc,logdepthbuf_pars_fragment:Ec,logdepthbuf_pars_vertex:Mc,logdepthbuf_vertex:xc,map_fragment:Tc,map_pars_fragment:bc,map_particle_fragment:wc,map_particle_pars_fragment:Ac,metalnessmap_fragment:Rc,metalnessmap_pars_fragment:Cc,morphinstance_vertex:Pc,morphcolor_vertex:yc,morphnormal_vertex:Lc,morphtarget_pars_vertex:Uc,morphtarget_vertex:Dc,normal_fragment_begin:Ic,normal_fragment_maps:Nc,normal_pars_fragment:Fc,normal_pars_vertex:Oc,normal_vertex:Bc,normalmap_pars_fragment:Gc,clearcoat_normal_fragment_begin:Hc,clearcoat_normal_fragment_maps:kc,clearcoat_pars_fragment:Vc,iridescence_pars_fragment:zc,opaque_fragment:Wc,packing:Xc,premultiplied_alpha_fragment:Yc,project_vertex:qc,dithering_fragment:Kc,dithering_pars_fragment:$c,roughnessmap_fragment:Zc,roughnessmap_pars_fragment:Qc,shadowmap_pars_fragment:jc,shadowmap_pars_vertex:Jc,shadowmap_vertex:ef,shadowmask_pars_fragment:tf,skinbase_vertex:nf,skinning_pars_vertex:af,skinning_vertex:rf,skinnormal_vertex:of,specularmap_fragment:sf,specularmap_pars_fragment:lf,tonemapping_fragment:cf,tonemapping_pars_fragment:ff,transmission_fragment:df,transmission_pars_fragment:uf,uv_pars_fragment:hf,uv_pars_vertex:pf,uv_vertex:mf,worldpos_vertex:_f,background_vert:gf,background_frag:vf,backgroundCube_vert:Sf,backgroundCube_frag:Ef,cube_vert:Mf,cube_frag:xf,depth_vert:Tf,depth_frag:bf,distanceRGBA_vert:wf,distanceRGBA_frag:Af,equirect_vert:Rf,equirect_frag:Cf,linedashed_vert:Pf,linedashed_frag:yf,meshbasic_vert:Lf,meshbasic_frag:Uf,meshlambert_vert:Df,meshlambert_frag:If,meshmatcap_vert:Nf,meshmatcap_frag:Ff,meshnormal_vert:Of,meshnormal_frag:Bf,meshphong_vert:Gf,meshphong_frag:Hf,meshphysical_vert:kf,meshphysical_frag:Vf,meshtoon_vert:zf,meshtoon_frag:Wf,points_vert:Xf,points_frag:Yf,shadow_vert:qf,shadow_frag:Kf,sprite_vert:$f,sprite_frag:Zf},se={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},nn={basic:{uniforms:Bt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Bt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Bt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Bt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Bt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Bt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Bt([se.points,se.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Bt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Bt([se.common,se.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Bt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Bt([se.sprite,se.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Bt([se.common,se.displacementmap,{referencePosition:{value:new Ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Bt([se.lights,se.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};nn.physical={uniforms:Bt([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Ti={r:0,b:0,g:0},wn=new Oe,Qf=new wt;function jf(e,n,t,i,r,a,o){const s=new Ke(0);let f=a===!0?0:1,d,p,u=null,c=0,_=null;function M(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?t:n).get(b)),b}function x(C){let b=!1;const I=M(C);I===null?l(s,f):I&&I.isColor&&(l(I,1),b=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(C,b){const I=M(b);I&&(I.isCubeTexture||I.mapping===Hi)?(p===void 0&&(p=new yt(new fi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:fr(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,D,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),wn.copy(b.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),p.material.uniforms.envMap.value=I,p.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Qf.makeRotationFromEuler(wn)),p.material.toneMapped=Tt.getTransfer(I.colorSpace)!==dt,(u!==I||c!==I.version||_!==e.toneMapping)&&(p.material.needsUpdate=!0,u=I,c=I.version,_=e.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null)):I&&I.isTexture&&(d===void 0&&(d=new yt(new Vn(2,2),new Mn({name:"BackgroundMaterial",uniforms:fr(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=I,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=Tt.getTransfer(I.colorSpace)!==dt,I.matrixAutoUpdate===!0&&I.updateMatrix(),d.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||c!==I.version||_!==e.toneMapping)&&(d.material.needsUpdate=!0,u=I,c=I.version,_=e.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null))}function l(C,b){C.getRGB(Ti,Eo(e)),i.buffers.color.setClear(Ti.r,Ti.g,Ti.b,b,o)}function A(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return s},setClearColor:function(C,b=1){s.set(C),f=b,l(s,f)},getClearAlpha:function(){return f},setClearAlpha:function(C){f=C,l(s,f)},render:x,addToRenderList:h,dispose:A}}function Jf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=c(null);let a=r,o=!1;function s(v,L,k,q,X){let Q=!1;const Y=u(q,k,L);a!==Y&&(a=Y,d(a.object)),Q=_(v,q,k,X),Q&&M(v,q,k,X),X!==null&&n.update(X,e.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,b(v,L,k,q),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(X).buffer))}function f(){return e.createVertexArray()}function d(v){return e.bindVertexArray(v)}function p(v){return e.deleteVertexArray(v)}function u(v,L,k){const q=k.wireframe===!0;let X=i[v.id];X===void 0&&(X={},i[v.id]=X);let Q=X[L.id];Q===void 0&&(Q={},X[L.id]=Q);let Y=Q[q];return Y===void 0&&(Y=c(f()),Q[q]=Y),Y}function c(v){const L=[],k=[],q=[];for(let X=0;X<t;X++)L[X]=0,k[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:q,object:v,attributes:{},index:null}}function _(v,L,k,q){const X=a.attributes,Q=L.attributes;let Y=0;const ie=k.getAttributes();for(const z in ie)if(ie[z].location>=0){const me=X[z];let xe=Q[z];if(xe===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor)),me===void 0||me.attribute!==xe||xe&&me.data!==xe.data)return!0;Y++}return a.attributesNum!==Y||a.index!==q}function M(v,L,k,q){const X={},Q=L.attributes;let Y=0;const ie=k.getAttributes();for(const z in ie)if(ie[z].location>=0){let me=Q[z];me===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));const xe={};xe.attribute=me,me&&me.data&&(xe.data=me.data),X[z]=xe,Y++}a.attributes=X,a.attributesNum=Y,a.index=q}function x(){const v=a.newAttributes;for(let L=0,k=v.length;L<k;L++)v[L]=0}function h(v){l(v,0)}function l(v,L){const k=a.newAttributes,q=a.enabledAttributes,X=a.attributeDivisors;k[v]=1,q[v]===0&&(e.enableVertexAttribArray(v),q[v]=1),X[v]!==L&&(e.vertexAttribDivisor(v,L),X[v]=L)}function A(){const v=a.newAttributes,L=a.enabledAttributes;for(let k=0,q=L.length;k<q;k++)L[k]!==v[k]&&(e.disableVertexAttribArray(k),L[k]=0)}function C(v,L,k,q,X,Q,Y){Y===!0?e.vertexAttribIPointer(v,L,k,X,Q):e.vertexAttribPointer(v,L,k,q,X,Q)}function b(v,L,k,q){x();const X=q.attributes,Q=k.getAttributes(),Y=L.defaultAttributeValues;for(const ie in Q){const z=Q[ie];if(z.location>=0){let Se=X[ie];if(Se===void 0&&(ie==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),ie==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),Se!==void 0){const me=Se.normalized,xe=Se.itemSize,$e=n.get(Se);if($e===void 0)continue;const Z=$e.buffer,fe=$e.type,oe=$e.bytesPerElement,G=fe===e.INT||fe===e.UNSIGNED_INT||Se.gpuType===mo;if(Se.isInterleavedBufferAttribute){const $=Se.data,ue=$.stride,ye=Se.offset;if($.isInstancedInterleavedBuffer){for(let Re=0;Re<z.locationSize;Re++)l(z.location+Re,$.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Re=0;Re<z.locationSize;Re++)h(z.location+Re);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let Re=0;Re<z.locationSize;Re++)C(z.location+Re,xe/z.locationSize,fe,me,ue*oe,(ye+xe/z.locationSize*Re)*oe,G)}else{if(Se.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)l(z.location+$,Se.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let $=0;$<z.locationSize;$++)h(z.location+$);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let $=0;$<z.locationSize;$++)C(z.location+$,xe/z.locationSize,fe,me,xe*oe,xe/z.locationSize*$*oe,G)}}else if(Y!==void 0){const me=Y[ie];if(me!==void 0)switch(me.length){case 2:e.vertexAttrib2fv(z.location,me);break;case 3:e.vertexAttrib3fv(z.location,me);break;case 4:e.vertexAttrib4fv(z.location,me);break;default:e.vertexAttrib1fv(z.location,me)}}}}A()}function I(){H();for(const v in i){const L=i[v];for(const k in L){const q=L[k];for(const X in q)p(q[X].object),delete q[X];delete L[k]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;const L=i[v.id];for(const k in L){const q=L[k];for(const X in q)p(q[X].object),delete q[X];delete L[k]}delete i[v.id]}function D(v){for(const L in i){const k=i[L];if(k[v.id]===void 0)continue;const q=k[v.id];for(const X in q)p(q[X].object),delete q[X];delete k[v.id]}}function H(){S(),o=!0,a!==r&&(a=r,d(a.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:H,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:h,disableUnusedAttributes:A}}function ed(e,n,t){let i;function r(d){i=d}function a(d,p){e.drawArrays(i,d,p),t.update(p,i,1)}function o(d,p,u){u!==0&&(e.drawArraysInstanced(i,d,p,u),t.update(p,i,u))}function s(d,p,u){if(u===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,p,0,u);let _=0;for(let M=0;M<u;M++)_+=p[M];t.update(_,i,1)}function f(d,p,u,c){if(u===0)return;const _=n.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<d.length;M++)o(d[M],p[M],c[M]);else{_.multiDrawArraysInstancedWEBGL(i,d,0,p,0,c,0,u);let M=0;for(let x=0;x<u;x++)M+=p[x]*c[x];t.update(M,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=f}function td(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const D=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==un&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(D){const H=D===Bi&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(D!==kn&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Nn&&!H)}function f(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const p=f(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const u=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=M>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:s,precision:d,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:_,maxVertexTextures:M,maxTextureSize:x,maxCubemapSize:h,maxAttributes:l,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:b,vertexTextures:I,maxSamples:P}}function nd(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new Ms,s=new tt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const _=u.length!==0||c||i!==0||r;return r=c,i=u.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,c){t=p(u,c,0)},this.setState=function(u,c,_){const M=u.clippingPlanes,x=u.clipIntersection,h=u.clipShadows,l=e.get(u);if(!r||M===null||M.length===0||a&&!h)a?p(null):d();else{const A=a?0:i,C=A*4;let b=l.clippingState||null;f.value=b,b=p(M,c,C,_);for(let I=0;I!==C;++I)b[I]=t[I];l.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function p(u,c,_,M){const x=u!==null?u.length:0;let h=null;if(x!==0){if(h=f.value,M!==!0||h===null){const l=_+x*4,A=c.matrixWorldInverse;s.getNormalMatrix(A),(h===null||h.length<l)&&(h=new Float32Array(l));for(let C=0,b=_;C!==x;++C,b+=4)o.copy(u[C]).applyMatrix4(A,s),o.normal.toArray(h,b),h[b+3]=o.constant}f.value=h,f.needsUpdate=!0}return n.numPlanes=x,n.numIntersection=0,h}}function id(e){let n=new WeakMap;function t(o,s){return s===ha?o.mapping=ci:s===pa&&(o.mapping=Zn),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===ha||s===pa)if(n.has(o)){const f=n.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const d=new Fs(f.height);return d.fromEquirectangularTexture(e,o),n.set(o,d),o.addEventListener("dispose",r),t(d.texture,o.mapping)}else return null}}return o}function r(o){const s=o.target;s.removeEventListener("dispose",r);const f=n.get(s);f!==void 0&&(n.delete(s),f.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const $n=4,Sr=[.125,.215,.35,.446,.526,.582],Un=20,ji=new Wo,Er=new Ke;let Ji=null,ea=0,ta=0,na=!1;const Ln=(1+Math.sqrt(5))/2,Xn=1/Ln,Mr=[new Ve(-Ln,Xn,0),new Ve(Ln,Xn,0),new Ve(-Xn,0,Ln),new Ve(Xn,0,Ln),new Ve(0,Ln,-Xn),new Ve(0,Ln,Xn),new Ve(-1,1,-1),new Ve(1,1,-1),new Ve(-1,1,1),new Ve(1,1,1)],ad=new Ve;class ma{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=ad}=a;Ji=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,i,r,f,s),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=br(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ji,ea,ta),this._renderer.xr.enabled=na,n.scissorTest=!1,bi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===ci||n.mapping===Zn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ji=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Bi,format:un,colorSpace:Gi,depthBuffer:!1},r=xr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xr(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rd(a)),this._blurMaterial=od(a,n,t)}return r}_compileMaterial(n){const t=new yt(this._lodPlanes[0],n);this._renderer.compile(t,ji)}_sceneToCubeUV(n,t,i,r,a){const f=new On(90,1,t,i),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,_=u.toneMapping;u.getClearColor(Er),u.toneMapping=Sn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new Ui({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),h=new yt(new fi,x);let l=!1;const A=n.background;A?A.isColor&&(x.color.copy(A),n.background=null,l=!0):(x.color.copy(Er),l=!0);for(let C=0;C<6;C++){const b=C%3;b===0?(f.up.set(0,d[C],0),f.position.set(a.x,a.y,a.z),f.lookAt(a.x+p[C],a.y,a.z)):b===1?(f.up.set(0,0,d[C]),f.position.set(a.x,a.y,a.z),f.lookAt(a.x,a.y+p[C],a.z)):(f.up.set(0,d[C],0),f.position.set(a.x,a.y,a.z),f.lookAt(a.x,a.y,a.z+p[C]));const I=this._cubeSize;bi(r,b*I,C>2?I:0,I,I),u.setRenderTarget(r),l&&u.render(h,f),u.render(n,f)}h.geometry.dispose(),h.material.dispose(),u.toneMapping=_,u.autoClear=c,n.background=A}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===ci||n.mapping===Zn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=br()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tr());const a=r?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=n;const f=this._cubeSize;bi(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,ji)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Mr[(r-a-1)%Mr.length];this._blur(n,a-1,a,o,s)}t.autoClear=i}_blur(n,t,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,r,"latitudinal",a),this._halfBlur(o,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,o,s){const f=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,u=new yt(this._lodPlanes[r],d),c=d.uniforms,_=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*Un-1),x=a/M,h=isFinite(a)?1+Math.floor(p*x):Un;h>Un&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Un}`);const l=[];let A=0;for(let D=0;D<Un;++D){const H=D/x,S=Math.exp(-H*H/2);l.push(S),D===0?A+=S:D<h&&(A+=2*S)}for(let D=0;D<l.length;D++)l[D]=l[D]/A;c.envMap.value=n.texture,c.samples.value=h,c.weights.value=l,c.latitudinal.value=o==="latitudinal",s&&(c.poleAxis.value=s);const{_lodMax:C}=this;c.dTheta.value=M,c.mipInt.value=C-i;const b=this._sizeLods[r],I=3*b*(r>C-$n?r-C+$n:0),P=4*(this._cubeSize-b);bi(t,I,P,3*b,2*b),f.setRenderTarget(t),f.render(u,ji)}}function rd(e){const n=[],t=[],i=[];let r=e;const a=e-$n+1+Sr.length;for(let o=0;o<a;o++){const s=Math.pow(2,r);t.push(s);let f=1/s;o>e-$n?f=Sr[o-e+$n-1]:o===0&&(f=0),i.push(f);const d=1/(s-2),p=-d,u=1+d,c=[p,p,u,p,u,u,p,p,u,u,p,u],_=6,M=6,x=3,h=2,l=1,A=new Float32Array(x*M*_),C=new Float32Array(h*M*_),b=new Float32Array(l*M*_);for(let P=0;P<_;P++){const D=P%3*2/3-1,H=P>2?0:-1,S=[D,H,0,D+2/3,H,0,D+2/3,H+1,0,D,H,0,D+2/3,H+1,0,D,H+1,0];A.set(S,x*M*P),C.set(c,h*M*P);const v=[P,P,P,P,P,P];b.set(v,l*M*P)}const I=new xn;I.setAttribute("position",new Gn(A,x)),I.setAttribute("uv",new Gn(C,h)),I.setAttribute("faceIndex",new Gn(b,l)),n.push(I),r>$n&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function xr(e,n,t){const i=new Hn(e,n,t);return i.texture.mapping=Hi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bi(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function od(e,n,t){const i=new Float32Array(Un),r=new Ve(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Un,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Tr(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function br(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function xa(){return`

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
	`}function sd(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const f=s.mapping,d=f===ha||f===pa,p=f===ci||f===Zn;if(d||p){let u=n.get(s);const c=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new ma(e)),u=d?t.fromEquirectangular(s,u):t.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,n.set(s,u),u.texture;if(u!==void 0)return u.texture;{const _=s.image;return d&&_&&_.height>0||p&&_&&r(_)?(t===null&&(t=new ma(e)),u=d?t.fromEquirectangular(s):t.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,n.set(s,u),s.addEventListener("dispose",a),u.texture):null}}}return s}function r(s){let f=0;const d=6;for(let p=0;p<d;p++)s[p]!==void 0&&f++;return f===d}function a(s){const f=s.target;f.removeEventListener("dispose",a);const d=n.get(f);d!==void 0&&(n.delete(f),d.dispose())}function o(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ld(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ra("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function cd(e,n,t,i){const r={},a=new WeakMap;function o(u){const c=u.target;c.index!==null&&n.remove(c.index);for(const M in c.attributes)n.remove(c.attributes[M]);c.removeEventListener("dispose",o),delete r[c.id];const _=a.get(c);_&&(n.remove(_),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function s(u,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,t.memory.geometries++),c}function f(u){const c=u.attributes;for(const _ in c)n.update(c[_],e.ARRAY_BUFFER)}function d(u){const c=[],_=u.index,M=u.attributes.position;let x=0;if(_!==null){const A=_.array;x=_.version;for(let C=0,b=A.length;C<b;C+=3){const I=A[C+0],P=A[C+1],D=A[C+2];c.push(I,P,P,D,D,I)}}else if(M!==void 0){const A=M.array;x=M.version;for(let C=0,b=A.length/3-1;C<b;C+=3){const I=C+0,P=C+1,D=C+2;c.push(I,P,P,D,D,I)}}else return;const h=new(ks(c)?Hs:xo)(c,1);h.version=x;const l=a.get(u);l&&n.remove(l),a.set(u,h)}function p(u){const c=a.get(u);if(c){const _=u.index;_!==null&&c.version<_.version&&d(u)}else d(u);return a.get(u)}return{get:s,update:f,getWireframeAttribute:p}}function fd(e,n,t){let i;function r(c){i=c}let a,o;function s(c){a=c.type,o=c.bytesPerElement}function f(c,_){e.drawElements(i,_,a,c*o),t.update(_,i,1)}function d(c,_,M){M!==0&&(e.drawElementsInstanced(i,_,a,c*o,M),t.update(_,i,M))}function p(c,_,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,c,0,M);let h=0;for(let l=0;l<M;l++)h+=_[l];t.update(h,i,1)}function u(c,_,M,x){if(M===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let l=0;l<c.length;l++)d(c[l]/o,_[l],x[l]);else{h.multiDrawElementsInstancedWEBGL(i,_,0,a,c,0,x,0,M);let l=0;for(let A=0;A<M;A++)l+=_[A]*x[A];t.update(l,i,1)}}this.setMode=r,this.setIndex=s,this.render=f,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=u}function dd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ud(e,n,t){const i=new WeakMap,r=new Ht;function a(o,s,f){const d=o.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=p!==void 0?p.length:0;let c=i.get(s);if(c===void 0||c.count!==u){let S=function(){D.dispose(),i.delete(s),s.removeEventListener("dispose",S)};c!==void 0&&c.texture.dispose();const _=s.morphAttributes.position!==void 0,M=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],A=s.morphAttributes.color||[];let C=0;_===!0&&(C=1),M===!0&&(C=2),x===!0&&(C=3);let b=s.attributes.position.count*C,I=1;b>n.maxTextureSize&&(I=Math.ceil(b/n.maxTextureSize),b=n.maxTextureSize);const P=new Float32Array(b*I*4*u),D=new So(P,b,I,u);D.type=Nn,D.needsUpdate=!0;const H=C*4;for(let v=0;v<u;v++){const L=h[v],k=l[v],q=A[v],X=b*I*4*v;for(let Q=0;Q<L.count;Q++){const Y=Q*H;_===!0&&(r.fromBufferAttribute(L,Q),P[X+Y+0]=r.x,P[X+Y+1]=r.y,P[X+Y+2]=r.z,P[X+Y+3]=0),M===!0&&(r.fromBufferAttribute(k,Q),P[X+Y+4]=r.x,P[X+Y+5]=r.y,P[X+Y+6]=r.z,P[X+Y+7]=0),x===!0&&(r.fromBufferAttribute(q,Q),P[X+Y+8]=r.x,P[X+Y+9]=r.y,P[X+Y+10]=r.z,P[X+Y+11]=q.itemSize===4?r.w:1)}}c={count:u,texture:D,size:new Ft(b,I)},i.set(s,c),s.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let _=0;for(let x=0;x<d.length;x++)_+=d[x];const M=s.morphTargetsRelative?1:1-_;f.getUniforms().setValue(e,"morphTargetBaseInfluence",M),f.getUniforms().setValue(e,"morphTargetInfluences",d)}f.getUniforms().setValue(e,"morphTargetsTexture",c.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:a}}function hd(e,n,t,i){let r=new WeakMap;function a(f){const d=i.render.frame,p=f.geometry,u=n.get(f,p);if(r.get(u)!==d&&(n.update(u),r.set(u,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",s)===!1&&f.addEventListener("dispose",s),r.get(f)!==d&&(t.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,e.ARRAY_BUFFER),r.set(f,d))),f.isSkinnedMesh){const c=f.skeleton;r.get(c)!==d&&(c.update(),r.set(c,d))}return u}function o(){r=new WeakMap}function s(f){const d=f.target;d.removeEventListener("dispose",s),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Co=new bo,wr=new co(1,1),Po=new So,yo=new Qs,Lo=new Zs,Ar=[],Rr=[],Cr=new Float32Array(16),Pr=new Float32Array(9),yr=new Float32Array(4);function Jn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Ar[r];if(a===void 0&&(a=new Float32Array(r),Ar[r]=a),n!==0){i.toArray(a,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(a,s)}return a}function At(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Rt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ki(e,n){let t=Rr[n];t===void 0&&(t=new Int32Array(n),Rr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function pd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(At(t,n))return;e.uniform2fv(this.addr,n),Rt(t,n)}}function _d(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(At(t,n))return;e.uniform3fv(this.addr,n),Rt(t,n)}}function gd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(At(t,n))return;e.uniform4fv(this.addr,n),Rt(t,n)}}function vd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(At(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Rt(t,n)}else{if(At(t,i))return;yr.set(i),e.uniformMatrix2fv(this.addr,!1,yr),Rt(t,i)}}function Sd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(At(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Rt(t,n)}else{if(At(t,i))return;Pr.set(i),e.uniformMatrix3fv(this.addr,!1,Pr),Rt(t,i)}}function Ed(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(At(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Rt(t,n)}else{if(At(t,i))return;Cr.set(i),e.uniformMatrix4fv(this.addr,!1,Cr),Rt(t,i)}}function Md(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(At(t,n))return;e.uniform2iv(this.addr,n),Rt(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(At(t,n))return;e.uniform3iv(this.addr,n),Rt(t,n)}}function bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(At(t,n))return;e.uniform4iv(this.addr,n),Rt(t,n)}}function wd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Ad(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(At(t,n))return;e.uniform2uiv(this.addr,n),Rt(t,n)}}function Rd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(At(t,n))return;e.uniform3uiv(this.addr,n),Rt(t,n)}}function Cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(At(t,n))return;e.uniform4uiv(this.addr,n),Rt(t,n)}}function Pd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(wr.compareFunction=fo,a=wr):a=Co,t.setTexture2D(n||a,r)}function yd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||yo,r)}function Ld(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Lo,r)}function Ud(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Po,r)}function Dd(e){switch(e){case 5126:return pd;case 35664:return md;case 35665:return _d;case 35666:return gd;case 35674:return vd;case 35675:return Sd;case 35676:return Ed;case 5124:case 35670:return Md;case 35667:case 35671:return xd;case 35668:case 35672:return Td;case 35669:case 35673:return bd;case 5125:return wd;case 36294:return Ad;case 36295:return Rd;case 36296:return Cd;case 35678:case 36198:case 36298:case 36306:case 35682:return Pd;case 35679:case 36299:case 36307:return yd;case 35680:case 36300:case 36308:case 36293:return Ld;case 36289:case 36303:case 36311:case 36292:return Ud}}function Id(e,n){e.uniform1fv(this.addr,n)}function Nd(e,n){const t=Jn(n,this.size,2);e.uniform2fv(this.addr,t)}function Fd(e,n){const t=Jn(n,this.size,3);e.uniform3fv(this.addr,t)}function Od(e,n){const t=Jn(n,this.size,4);e.uniform4fv(this.addr,t)}function Bd(e,n){const t=Jn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Gd(e,n){const t=Jn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Hd(e,n){const t=Jn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function kd(e,n){e.uniform1iv(this.addr,n)}function Vd(e,n){e.uniform2iv(this.addr,n)}function zd(e,n){e.uniform3iv(this.addr,n)}function Wd(e,n){e.uniform4iv(this.addr,n)}function Xd(e,n){e.uniform1uiv(this.addr,n)}function Yd(e,n){e.uniform2uiv(this.addr,n)}function qd(e,n){e.uniform3uiv(this.addr,n)}function Kd(e,n){e.uniform4uiv(this.addr,n)}function $d(e,n,t){const i=this.cache,r=n.length,a=ki(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)t.setTexture2D(n[o]||Co,a[o])}function Zd(e,n,t){const i=this.cache,r=n.length,a=ki(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||yo,a[o])}function Qd(e,n,t){const i=this.cache,r=n.length,a=ki(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)t.setTextureCube(n[o]||Lo,a[o])}function jd(e,n,t){const i=this.cache,r=n.length,a=ki(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Po,a[o])}function Jd(e){switch(e){case 5126:return Id;case 35664:return Nd;case 35665:return Fd;case 35666:return Od;case 35674:return Bd;case 35675:return Gd;case 35676:return Hd;case 5124:case 35670:return kd;case 35667:case 35671:return Vd;case 35668:case 35672:return zd;case 35669:case 35673:return Wd;case 5125:return Xd;case 36294:return Yd;case 36295:return qd;case 36296:return Kd;case 35678:case 36198:case 36298:case 36306:case 35682:return $d;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return Qd;case 36289:case 36303:case 36311:case 36292:return jd}}class eu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dd(t.type)}}class tu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jd(t.type)}}class nu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function Lr(e,n){e.seq.push(n),e.map[n.id]=n}function iu(e,n,t){const i=e.name,r=i.length;for(ia.lastIndex=0;;){const a=ia.exec(i),o=ia.lastIndex;let s=a[1];const f=a[2]==="]",d=a[3];if(f&&(s=s|0),d===void 0||d==="["&&o+2===r){Lr(t,d===void 0?new eu(s,e,n):new tu(s,e,n));break}else{let u=t.map[s];u===void 0&&(u=new nu(s),Lr(t,u)),t=u}}}class Pi{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=n.getActiveUniform(t,r),o=n.getUniformLocation(t,a.name);iu(a,o,this)}}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],f=i[s.id];f.needsUpdate!==!1&&s.setValue(n,f.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Ur(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const au=37297;let ru=0;function ou(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const Dr=new tt;function su(e){Tt._getMatrix(Dr,Tt.workingColorSpace,e);const n=`mat3( ${Dr.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(e)){case Mo:return[n,"LinearTransferOETF"];case dt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ir(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+ou(e.getShaderSource(n),s)}else return a}function lu(e,n){const t=su(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cu(e,n){let t;switch(n){case $s:t="Linear";break;case Ks:t="Reinhard";break;case qs:t="Cineon";break;case To:t="ACESFilmic";break;case Ys:t="AgX";break;case Xs:t="Neutral";break;case Ws:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wi=new Ve;function fu(){Tt.getLuminanceCoefficients(wi);const e=wi.x.toFixed(4),n=wi.y.toFixed(4),t=wi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function du(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oi).join(`
`)}function uu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function hu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function oi(e){return e!==""}function Nr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Fr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const pu=/^[ \t]*#include +<([\w\d./]+)>/gm;function _a(e){return e.replace(pu,_u)}const mu=new Map;function _u(e,n){let t=ke[n];if(t===void 0){const i=mu.get(n);if(i!==void 0)t=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return _a(t)}const gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Or(e){return e.replace(gu,vu)}function vu(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Br(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Su(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ma?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===zs?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ln&&(n="SHADOWMAP_TYPE_VSM"),n}function Eu(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ci:case Zn:n="ENVMAP_TYPE_CUBE";break;case Hi:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Mu(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Zn:n="ENVMAP_MODE_REFRACTION";break}return n}function xu(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case tl:n="ENVMAP_BLENDING_MULTIPLY";break;case el:n="ENVMAP_BLENDING_MIX";break;case Js:n="ENVMAP_BLENDING_ADD";break}return n}function Tu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function bu(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const f=Su(t),d=Eu(t),p=Mu(t),u=xu(t),c=Tu(t),_=du(t),M=uu(a),x=r.createProgram();let h,l,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(oi).join(`
`),h.length>0&&(h+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(oi).join(`
`),l.length>0&&(l+=`
`)):(h=[Br(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oi).join(`
`),l=[Br(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Sn?cu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,lu("linearToOutputTexel",t.outputColorSpace),fu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oi).join(`
`)),o=_a(o),o=Nr(o,t),o=Fr(o,t),s=_a(s),s=Nr(s,t),s=Fr(s,t),o=Or(o),s=Or(s),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,h=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,l=["#define varying in",t.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const C=A+h+o,b=A+l+s,I=Ur(r,r.VERTEX_SHADER,C),P=Ur(r,r.FRAGMENT_SHADER,b);r.attachShader(x,I),r.attachShader(x,P),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function D(L){if(e.debug.checkShaderErrors){const k=r.getProgramInfoLog(x)||"",q=r.getShaderInfoLog(I)||"",X=r.getShaderInfoLog(P)||"",Q=k.trim(),Y=q.trim(),ie=X.trim();let z=!0,Se=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,I,P);else{const me=Ir(r,I,"vertex"),xe=Ir(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Q+`
`+me+`
`+xe)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(Y===""||ie==="")&&(Se=!1);Se&&(L.diagnostics={runnable:z,programLog:Q,vertexShader:{log:Y,prefix:h},fragmentShader:{log:ie,prefix:l}})}r.deleteShader(I),r.deleteShader(P),H=new Pi(r,x),S=hu(r,x)}let H;this.getUniforms=function(){return H===void 0&&D(this),H};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,au)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ru++,this.cacheKey=n,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=P,this}let wu=0;class Au{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Ru(n),t.set(n,i)),i}}class Ru{constructor(n){this.id=wu++,this.code=n,this.usedTimes=0}}function Cu(e,n,t,i,r,a,o){const s=new Vs,f=new Au,d=new Set,p=[],u=r.logarithmicDepthBuffer,c=r.vertexTextures;let _=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return d.add(S),S===0?"uv":`uv${S}`}function h(S,v,L,k,q){const X=k.fog,Q=q.geometry,Y=S.isMeshStandardMaterial?k.environment:null,ie=(S.isMeshStandardMaterial?t:n).get(S.envMap||Y),z=ie&&ie.mapping===Hi?ie.image.height:null,Se=M[S.type];S.precision!==null&&(_=r.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));const me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xe=me!==void 0?me.length:0;let $e=0;Q.morphAttributes.position!==void 0&&($e=1),Q.morphAttributes.normal!==void 0&&($e=2),Q.morphAttributes.color!==void 0&&($e=3);let Z,fe,oe,G;if(Se){const nt=nn[Se];Z=nt.vertexShader,fe=nt.fragmentShader}else Z=S.vertexShader,fe=S.fragmentShader,f.update(S),oe=f.getVertexShaderID(S),G=f.getFragmentShaderID(S);const $=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),ye=q.isInstancedMesh===!0,Re=q.isBatchedMesh===!0,We=!!S.map,Ut=!!S.matcap,T=!!ie,ut=!!S.aoMap,Be=!!S.lightMap,De=!!S.bumpMap,Ee=!!S.normalMap,ht=!!S.displacementMap,Me=!!S.emissiveMap,He=!!S.metalnessMap,Ct=!!S.roughnessMap,xt=S.anisotropy>0,E=S.clearcoat>0,m=S.dispersion>0,N=S.iridescence>0,W=S.sheen>0,j=S.transmission>0,V=xt&&!!S.anisotropyMap,Ae=E&&!!S.clearcoatMap,ae=E&&!!S.clearcoatNormalMap,Te=E&&!!S.clearcoatRoughnessMap,be=N&&!!S.iridescenceMap,te=N&&!!S.iridescenceThicknessMap,de=W&&!!S.sheenColorMap,Ue=W&&!!S.sheenRoughnessMap,we=!!S.specularMap,le=!!S.specularColorMap,Ge=!!S.specularIntensityMap,R=j&&!!S.transmissionMap,ne=j&&!!S.thicknessMap,re=!!S.gradientMap,_e=!!S.alphaMap,J=S.alphaTest>0,K=!!S.alphaHash,ve=!!S.extensions;let Fe=Sn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Fe=e.toneMapping);const lt={shaderID:Se,shaderType:S.type,shaderName:S.name,vertexShader:Z,fragmentShader:fe,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:Re,batchingColor:Re&&q._colorsTexture!==null,instancing:ye,instancingColor:ye&&q.instanceColor!==null,instancingMorph:ye&&q.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Gi,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:Ut,envMap:T,envMapMode:T&&ie.mapping,envMapCubeUVHeight:z,aoMap:ut,lightMap:Be,bumpMap:De,normalMap:Ee,displacementMap:c&&ht,emissiveMap:Me,normalMapObjectSpace:Ee&&S.normalMapType===Gs,normalMapTangentSpace:Ee&&S.normalMapType===Bs,metalnessMap:He,roughnessMap:Ct,anisotropy:xt,anisotropyMap:V,clearcoat:E,clearcoatMap:Ae,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:m,iridescence:N,iridescenceMap:be,iridescenceThicknessMap:te,sheen:W,sheenColorMap:de,sheenRoughnessMap:Ue,specularMap:we,specularColorMap:le,specularIntensityMap:Ge,transmission:j,transmissionMap:R,thicknessMap:ne,gradientMap:re,opaque:S.transparent===!1&&S.blending===Ci&&S.alphaToCoverage===!1,alphaMap:_e,alphaTest:J,alphaHash:K,combine:S.combine,mapUv:We&&x(S.map.channel),aoMapUv:ut&&x(S.aoMap.channel),lightMapUv:Be&&x(S.lightMap.channel),bumpMapUv:De&&x(S.bumpMap.channel),normalMapUv:Ee&&x(S.normalMap.channel),displacementMapUv:ht&&x(S.displacementMap.channel),emissiveMapUv:Me&&x(S.emissiveMap.channel),metalnessMapUv:He&&x(S.metalnessMap.channel),roughnessMapUv:Ct&&x(S.roughnessMap.channel),anisotropyMapUv:V&&x(S.anisotropyMap.channel),clearcoatMapUv:Ae&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(S.sheenRoughnessMap.channel),specularMapUv:we&&x(S.specularMap.channel),specularColorMapUv:le&&x(S.specularColorMap.channel),specularIntensityMapUv:Ge&&x(S.specularIntensityMap.channel),transmissionMapUv:R&&x(S.transmissionMap.channel),thicknessMapUv:ne&&x(S.thicknessMap.channel),alphaMapUv:_e&&x(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ee||xt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Q.attributes.uv&&(We||_e),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:q.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:$e,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&Tt.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:Me&&S.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Yt,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ve&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return lt.vertexUv1s=d.has(1),lt.vertexUv2s=d.has(2),lt.vertexUv3s=d.has(3),d.clear(),lt}function l(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)v.push(L),v.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(A(v,S),C(v,S),v.push(e.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function A(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function C(S,v){s.disableAll(),v.supportsVertexTextures&&s.enable(0),v.instancing&&s.enable(1),v.instancingColor&&s.enable(2),v.instancingMorph&&s.enable(3),v.matcap&&s.enable(4),v.envMap&&s.enable(5),v.normalMapObjectSpace&&s.enable(6),v.normalMapTangentSpace&&s.enable(7),v.clearcoat&&s.enable(8),v.iridescence&&s.enable(9),v.alphaTest&&s.enable(10),v.vertexColors&&s.enable(11),v.vertexAlphas&&s.enable(12),v.vertexUv1s&&s.enable(13),v.vertexUv2s&&s.enable(14),v.vertexUv3s&&s.enable(15),v.vertexTangents&&s.enable(16),v.anisotropy&&s.enable(17),v.alphaHash&&s.enable(18),v.batching&&s.enable(19),v.dispersion&&s.enable(20),v.batchingColor&&s.enable(21),v.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),S.push(s.mask)}function b(S){const v=M[S.type];let L;if(v){const k=nn[v];L=Os.clone(k.uniforms)}else L=S.uniforms;return L}function I(S,v){let L;for(let k=0,q=p.length;k<q;k++){const X=p[k];if(X.cacheKey===v){L=X,++L.usedTimes;break}}return L===void 0&&(L=new bu(e,v,S,a),p.push(L)),L}function P(S){if(--S.usedTimes===0){const v=p.indexOf(S);p[v]=p[p.length-1],p.pop(),S.destroy()}}function D(S){f.remove(S)}function H(){f.dispose()}return{getParameters:h,getProgramCacheKey:l,getUniforms:b,acquireProgram:I,releaseProgram:P,releaseShaderCache:D,programs:p,dispose:H}}function Pu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,f){e.get(o)[s]=f}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function yu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Gr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Hr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(u,c,_,M,x,h){let l=e[n];return l===void 0?(l={id:u.id,object:u,geometry:c,material:_,groupOrder:M,renderOrder:u.renderOrder,z:x,group:h},e[n]=l):(l.id=u.id,l.object=u,l.geometry=c,l.material=_,l.groupOrder=M,l.renderOrder=u.renderOrder,l.z=x,l.group=h),n++,l}function s(u,c,_,M,x,h){const l=o(u,c,_,M,x,h);_.transmission>0?i.push(l):_.transparent===!0?r.push(l):t.push(l)}function f(u,c,_,M,x,h){const l=o(u,c,_,M,x,h);_.transmission>0?i.unshift(l):_.transparent===!0?r.unshift(l):t.unshift(l)}function d(u,c){t.length>1&&t.sort(u||yu),i.length>1&&i.sort(c||Gr),r.length>1&&r.sort(c||Gr)}function p(){for(let u=n,c=e.length;u<c;u++){const _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:s,unshift:f,finish:p,sort:d}}function Lu(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new Hr,e.set(i,[o])):r>=a.length?(o=new Hr,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Uu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ve,color:new Ke};break;case"SpotLight":t={position:new Ve,direction:new Ve,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ve,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ve,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new Ve,halfWidth:new Ve,halfHeight:new Ve};break}return e[n.id]=t,t}}}function Du(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Iu=0;function Nu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Fu(e){const n=new Uu,t=Du(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new Ve);const r=new Ve,a=new wt,o=new wt;function s(d){let p=0,u=0,c=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let _=0,M=0,x=0,h=0,l=0,A=0,C=0,b=0,I=0,P=0,D=0;d.sort(Nu);for(let S=0,v=d.length;S<v;S++){const L=d[S],k=L.color,q=L.intensity,X=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=k.r*q,u+=k.g*q,c+=k.b*q;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],q);D++}else if(L.isDirectionalLight){const Y=n.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ie=L.shadow,z=t.get(L);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,i.directionalShadow[_]=z,i.directionalShadowMap[_]=Q,i.directionalShadowMatrix[_]=L.shadow.matrix,A++}i.directional[_]=Y,_++}else if(L.isSpotLight){const Y=n.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(q),Y.distance=X,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[x]=Y;const ie=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,ie.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[x]=ie.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=Q,b++}x++}else if(L.isRectAreaLight){const Y=n.get(L);Y.color.copy(k).multiplyScalar(q),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[h]=Y,h++}else if(L.isPointLight){const Y=n.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const ie=L.shadow,z=t.get(L);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,z.shadowCameraNear=ie.camera.near,z.shadowCameraFar=ie.camera.far,i.pointShadow[M]=z,i.pointShadowMap[M]=Q,i.pointShadowMatrix[M]=L.shadow.matrix,C++}i.point[M]=Y,M++}else if(L.isHemisphereLight){const Y=n.get(L);Y.skyColor.copy(L.color).multiplyScalar(q),Y.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[l]=Y,l++}}h>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=u,i.ambient[2]=c;const H=i.hash;(H.directionalLength!==_||H.pointLength!==M||H.spotLength!==x||H.rectAreaLength!==h||H.hemiLength!==l||H.numDirectionalShadows!==A||H.numPointShadows!==C||H.numSpotShadows!==b||H.numSpotMaps!==I||H.numLightProbes!==D)&&(i.directional.length=_,i.spot.length=x,i.rectArea.length=h,i.point.length=M,i.hemi.length=l,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=b+I-P,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,H.directionalLength=_,H.pointLength=M,H.spotLength=x,H.rectAreaLength=h,H.hemiLength=l,H.numDirectionalShadows=A,H.numPointShadows=C,H.numSpotShadows=b,H.numSpotMaps=I,H.numLightProbes=D,i.version=Iu++)}function f(d,p){let u=0,c=0,_=0,M=0,x=0;const h=p.matrixWorldInverse;for(let l=0,A=d.length;l<A;l++){const C=d[l];if(C.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),u++}else if(C.isSpotLight){const b=i.spot[_];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(h),_++}else if(C.isRectAreaLight){const b=i.rectArea[M];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(h),o.identity(),a.copy(C.matrixWorld),a.premultiply(h),o.extractRotation(a),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),M++}else if(C.isPointLight){const b=i.point[c];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(h),c++}else if(C.isHemisphereLight){const b=i.hemi[x];b.direction.setFromMatrixPosition(C.matrixWorld),b.direction.transformDirection(h),x++}}}return{setup:s,setupView:f,state:i}}function kr(e){const n=new Fu(e),t=[],i=[];function r(p){d.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function o(p){i.push(p)}function s(){n.setup(t)}function f(p){n.setupView(t,p)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:s,setupLightsView:f,pushLight:a,pushShadow:o}}function Ou(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let s;return o===void 0?(s=new kr(e),n.set(r,[s])):a>=o.length?(s=new kr(e),o.push(s)):s=o[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Bu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gu=`uniform sampler2D shadow_pass;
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
}`;function Hu(e,n,t){let i=new lo;const r=new Ft,a=new Ft,o=new Ht,s=new xs({depthPacking:Ts}),f=new bs,d={},p=t.maxTextureSize,u={[li]:qt,[qt]:li,[Yt]:Yt},c=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Bu,fragmentShader:Gu}),_=c.clone();_.defines.HORIZONTAL_PASS=1;const M=new xn;M.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new yt(M,c),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let l=this.type;this.render=function(P,D,H){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||P.length===0)return;const S=e.getRenderTarget(),v=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),k=e.state;k.setBlending(Bn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=l!==ln&&this.type===ln,X=l===ln&&this.type!==ln;for(let Q=0,Y=P.length;Q<Y;Q++){const ie=P[Q],z=ie.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const Se=z.getFrameExtents();if(r.multiply(Se),a.copy(z.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/Se.x),r.x=a.x*Se.x,z.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/Se.y),r.y=a.y*Se.y,z.mapSize.y=a.y)),z.map===null||q===!0||X===!0){const xe=this.type!==ln?{minFilter:si,magFilter:si}:{};z.map!==null&&z.map.dispose(),z.map=new Hn(r.x,r.y,xe),z.map.texture.name=ie.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const me=z.getViewportCount();for(let xe=0;xe<me;xe++){const $e=z.getViewport(xe);o.set(a.x*$e.x,a.y*$e.y,a.x*$e.z,a.y*$e.w),k.viewport(o),z.updateMatrices(ie,xe),i=z.getFrustum(),b(D,H,z.camera,ie,this.type)}z.isPointLightShadow!==!0&&this.type===ln&&A(z,H),z.needsUpdate=!1}l=this.type,h.needsUpdate=!1,e.setRenderTarget(S,v,L)};function A(P,D){const H=n.update(x);c.defines.VSM_SAMPLES!==P.blurSamples&&(c.defines.VSM_SAMPLES=P.blurSamples,_.defines.VSM_SAMPLES=P.blurSamples,c.needsUpdate=!0,_.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Hn(r.x,r.y)),c.uniforms.shadow_pass.value=P.map.texture,c.uniforms.resolution.value=P.mapSize,c.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(D,null,H,c,x,null),_.uniforms.shadow_pass.value=P.mapPass.texture,_.uniforms.resolution.value=P.mapSize,_.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(D,null,H,_,x,null)}function C(P,D,H,S){let v=null;const L=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)v=L;else if(v=H.isPointLight===!0?f:s,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const k=v.uuid,q=D.uuid;let X=d[k];X===void 0&&(X={},d[k]=X);let Q=X[q];Q===void 0&&(Q=v.clone(),X[q]=Q,D.addEventListener("dispose",I)),v=Q}if(v.visible=D.visible,v.wireframe=D.wireframe,S===ln?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:u[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,H.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=e.properties.get(v);k.light=H}return v}function b(P,D,H,S,v){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===ln)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);const q=n.update(P),X=P.material;if(Array.isArray(X)){const Q=q.groups;for(let Y=0,ie=Q.length;Y<ie;Y++){const z=Q[Y],Se=X[z.materialIndex];if(Se&&Se.visible){const me=C(P,Se,S,v);P.onBeforeShadow(e,P,D,H,q,me,z),e.renderBufferDirect(H,null,q,me,P,z),P.onAfterShadow(e,P,D,H,q,me,z)}}}else if(X.visible){const Q=C(P,X,S,v);P.onBeforeShadow(e,P,D,H,q,Q,null),e.renderBufferDirect(H,null,q,Q,P,null),P.onAfterShadow(e,P,D,H,q,Q,null)}}const k=P.children;for(let q=0,X=k.length;q<X;q++)b(k[q],D,H,S,v)}function I(P){P.target.removeEventListener("dispose",I);for(const H in d){const S=d[H],v=P.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const ku={[ua]:da,[fa]:sa,[ca]:oa,[Ii]:la,[da]:ua,[sa]:fa,[oa]:ca,[la]:Ii};function Vu(e,n){function t(){let R=!1;const ne=new Ht;let re=null;const _e=new Ht(0,0,0,0);return{setMask:function(J){re!==J&&!R&&(e.colorMask(J,J,J,J),re=J)},setLocked:function(J){R=J},setClear:function(J,K,ve,Fe,lt){lt===!0&&(J*=Fe,K*=Fe,ve*=Fe),ne.set(J,K,ve,Fe),_e.equals(ne)===!1&&(e.clearColor(J,K,ve,Fe),_e.copy(ne))},reset:function(){R=!1,re=null,_e.set(-1,0,0,0)}}}function i(){let R=!1,ne=!1,re=null,_e=null,J=null;return{setReversed:function(K){if(ne!==K){const ve=n.get("EXT_clip_control");K?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ne=K;const Fe=J;J=null,this.setClear(Fe)}},getReversed:function(){return ne},setTest:function(K){K?$(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(K){re!==K&&!R&&(e.depthMask(K),re=K)},setFunc:function(K){if(ne&&(K=ku[K]),_e!==K){switch(K){case ua:e.depthFunc(e.NEVER);break;case da:e.depthFunc(e.ALWAYS);break;case fa:e.depthFunc(e.LESS);break;case Ii:e.depthFunc(e.LEQUAL);break;case ca:e.depthFunc(e.EQUAL);break;case la:e.depthFunc(e.GEQUAL);break;case sa:e.depthFunc(e.GREATER);break;case oa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=K}},setLocked:function(K){R=K},setClear:function(K){J!==K&&(ne&&(K=1-K),e.clearDepth(K),J=K)},reset:function(){R=!1,re=null,_e=null,J=null,ne=!1}}}function r(){let R=!1,ne=null,re=null,_e=null,J=null,K=null,ve=null,Fe=null,lt=null;return{setTest:function(nt){R||(nt?$(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(nt){ne!==nt&&!R&&(e.stencilMask(nt),ne=nt)},setFunc:function(nt,on,Jt){(re!==nt||_e!==on||J!==Jt)&&(e.stencilFunc(nt,on,Jt),re=nt,_e=on,J=Jt)},setOp:function(nt,on,Jt){(K!==nt||ve!==on||Fe!==Jt)&&(e.stencilOp(nt,on,Jt),K=nt,ve=on,Fe=Jt)},setLocked:function(nt){R=nt},setClear:function(nt){lt!==nt&&(e.clearStencil(nt),lt=nt)},reset:function(){R=!1,ne=null,re=null,_e=null,J=null,K=null,ve=null,Fe=null,lt=null}}}const a=new t,o=new i,s=new r,f=new WeakMap,d=new WeakMap;let p={},u={},c=new WeakMap,_=[],M=null,x=!1,h=null,l=null,A=null,C=null,b=null,I=null,P=null,D=new Ke(0,0,0),H=0,S=!1,v=null,L=null,k=null,q=null,X=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ie=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(z)[1]),Y=ie>=1):z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Y=ie>=2);let Se=null,me={};const xe=e.getParameter(e.SCISSOR_BOX),$e=e.getParameter(e.VIEWPORT),Z=new Ht().fromArray(xe),fe=new Ht().fromArray($e);function oe(R,ne,re,_e){const J=new Uint8Array(4),K=e.createTexture();e.bindTexture(R,K),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ve=0;ve<re;ve++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(ne+ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return K}const G={};G[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),G[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),G[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),$(e.DEPTH_TEST),o.setFunc(Ii),De(!1),Ee(or),$(e.CULL_FACE),ut(Bn);function $(R){p[R]!==!0&&(e.enable(R),p[R]=!0)}function ue(R){p[R]!==!1&&(e.disable(R),p[R]=!1)}function ye(R,ne){return u[R]!==ne?(e.bindFramebuffer(R,ne),u[R]=ne,R===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ne),R===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ne),!0):!1}function Re(R,ne){let re=_,_e=!1;if(R){re=c.get(ne),re===void 0&&(re=[],c.set(ne,re));const J=R.textures;if(re.length!==J.length||re[0]!==e.COLOR_ATTACHMENT0){for(let K=0,ve=J.length;K<ve;K++)re[K]=e.COLOR_ATTACHMENT0+K;re.length=J.length,_e=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,_e=!0);_e&&e.drawBuffers(re)}function We(R){return M!==R?(e.useProgram(R),M=R,!0):!1}const Ut={[ti]:e.FUNC_ADD,[$o]:e.FUNC_SUBTRACT,[Ko]:e.FUNC_REVERSE_SUBTRACT};Ut[nl]=e.MIN,Ut[il]=e.MAX;const T={[fs]:e.ZERO,[cs]:e.ONE,[ls]:e.SRC_COLOR,[ss]:e.SRC_ALPHA,[os]:e.SRC_ALPHA_SATURATE,[rs]:e.DST_COLOR,[as]:e.DST_ALPHA,[is]:e.ONE_MINUS_SRC_COLOR,[ns]:e.ONE_MINUS_SRC_ALPHA,[ts]:e.ONE_MINUS_DST_COLOR,[es]:e.ONE_MINUS_DST_ALPHA,[Jo]:e.CONSTANT_COLOR,[jo]:e.ONE_MINUS_CONSTANT_COLOR,[Qo]:e.CONSTANT_ALPHA,[Zo]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(R,ne,re,_e,J,K,ve,Fe,lt,nt){if(R===Bn){x===!0&&(ue(e.BLEND),x=!1);return}if(x===!1&&($(e.BLEND),x=!0),R!==Ns){if(R!==h||nt!==S){if((l!==ti||b!==ti)&&(e.blendEquation(e.FUNC_ADD),l=ti,b=ti),nt)switch(R){case Ci:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFunc(e.ONE,e.ONE);break;case lr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case sr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ci:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case lr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}A=null,C=null,I=null,P=null,D.set(0,0,0),H=0,h=R,S=nt}return}J=J||ne,K=K||re,ve=ve||_e,(ne!==l||J!==b)&&(e.blendEquationSeparate(Ut[ne],Ut[J]),l=ne,b=J),(re!==A||_e!==C||K!==I||ve!==P)&&(e.blendFuncSeparate(T[re],T[_e],T[K],T[ve]),A=re,C=_e,I=K,P=ve),(Fe.equals(D)===!1||lt!==H)&&(e.blendColor(Fe.r,Fe.g,Fe.b,lt),D.copy(Fe),H=lt),h=R,S=!1}function Be(R,ne){R.side===Yt?ue(e.CULL_FACE):$(e.CULL_FACE);let re=R.side===qt;ne&&(re=!re),De(re),R.blending===Ci&&R.transparent===!1?ut(Bn):ut(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),a.setMask(R.colorWrite);const _e=R.stencilWrite;s.setTest(_e),_e&&(s.setMask(R.stencilWriteMask),s.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),s.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Me(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function De(R){v!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),v=R)}function Ee(R){R!==Ds?($(e.CULL_FACE),R!==L&&(R===or?e.cullFace(e.BACK):R===Is?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ue(e.CULL_FACE),L=R}function ht(R){R!==k&&(Y&&e.lineWidth(R),k=R)}function Me(R,ne,re){R?($(e.POLYGON_OFFSET_FILL),(q!==ne||X!==re)&&(e.polygonOffset(ne,re),q=ne,X=re)):ue(e.POLYGON_OFFSET_FILL)}function He(R){R?$(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ct(R){R===void 0&&(R=e.TEXTURE0+Q-1),Se!==R&&(e.activeTexture(R),Se=R)}function xt(R,ne,re){re===void 0&&(Se===null?re=e.TEXTURE0+Q-1:re=Se);let _e=me[re];_e===void 0&&(_e={type:void 0,texture:void 0},me[re]=_e),(_e.type!==R||_e.texture!==ne)&&(Se!==re&&(e.activeTexture(re),Se=re),e.bindTexture(R,ne||G[R]),_e.type=R,_e.texture=ne)}function E(){const R=me[Se];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function m(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ae(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(R){Z.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function Ue(R){fe.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),fe.copy(R))}function we(R,ne){let re=d.get(ne);re===void 0&&(re=new WeakMap,d.set(ne,re));let _e=re.get(R);_e===void 0&&(_e=e.getUniformBlockIndex(ne,R.name),re.set(R,_e))}function le(R,ne){const _e=d.get(ne).get(R);f.get(ne)!==_e&&(e.uniformBlockBinding(ne,_e,R.__bindingPointIndex),f.set(ne,_e))}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),p={},Se=null,me={},u={},c=new WeakMap,_=[],M=null,x=!1,h=null,l=null,A=null,C=null,b=null,I=null,P=null,D=new Ke(0,0,0),H=0,S=!1,v=null,L=null,k=null,q=null,X=null,Z.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:$,disable:ue,bindFramebuffer:ye,drawBuffers:Re,useProgram:We,setBlending:ut,setMaterial:Be,setFlipSided:De,setCullFace:Ee,setLineWidth:ht,setPolygonOffset:Me,setScissorTest:He,activeTexture:Ct,bindTexture:xt,unbindTexture:E,compressedTexImage2D:m,compressedTexImage3D:N,texImage2D:be,texImage3D:te,updateUBOMapping:we,uniformBlockBinding:le,texStorage2D:ae,texStorage3D:Te,texSubImage2D:W,texSubImage3D:j,compressedTexSubImage2D:V,compressedTexSubImage3D:Ae,scissor:de,viewport:Ue,reset:Ge}}function zu(e,n,t,i,r,a,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ft,p=new WeakMap;let u;const c=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(E,m){return _?new OffscreenCanvas(E,m):js("canvas")}function x(E,m,N){let W=1;const j=xt(E);if((j.width>N||j.height>N)&&(W=N/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const V=Math.floor(W*j.width),Ae=Math.floor(W*j.height);u===void 0&&(u=M(V,Ae));const ae=m?M(V,Ae):u;return ae.width=V,ae.height=Ae,ae.getContext("2d").drawImage(E,0,0,V,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+V+"x"+Ae+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function h(E){return E.generateMipmaps}function l(E){e.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(E,m,N,W,j=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V=m;if(m===e.RED&&(N===e.FLOAT&&(V=e.R32F),N===e.HALF_FLOAT&&(V=e.R16F),N===e.UNSIGNED_BYTE&&(V=e.R8)),m===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.R8UI),N===e.UNSIGNED_SHORT&&(V=e.R16UI),N===e.UNSIGNED_INT&&(V=e.R32UI),N===e.BYTE&&(V=e.R8I),N===e.SHORT&&(V=e.R16I),N===e.INT&&(V=e.R32I)),m===e.RG&&(N===e.FLOAT&&(V=e.RG32F),N===e.HALF_FLOAT&&(V=e.RG16F),N===e.UNSIGNED_BYTE&&(V=e.RG8)),m===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.RG8UI),N===e.UNSIGNED_SHORT&&(V=e.RG16UI),N===e.UNSIGNED_INT&&(V=e.RG32UI),N===e.BYTE&&(V=e.RG8I),N===e.SHORT&&(V=e.RG16I),N===e.INT&&(V=e.RG32I)),m===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.RGB8UI),N===e.UNSIGNED_SHORT&&(V=e.RGB16UI),N===e.UNSIGNED_INT&&(V=e.RGB32UI),N===e.BYTE&&(V=e.RGB8I),N===e.SHORT&&(V=e.RGB16I),N===e.INT&&(V=e.RGB32I)),m===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),N===e.UNSIGNED_INT&&(V=e.RGBA32UI),N===e.BYTE&&(V=e.RGBA8I),N===e.SHORT&&(V=e.RGBA16I),N===e.INT&&(V=e.RGBA32I)),m===e.RGB&&(N===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),m===e.RGBA){const Ae=j?Mo:Tt.getTransfer(W);N===e.FLOAT&&(V=e.RGBA32F),N===e.HALF_FLOAT&&(V=e.RGBA16F),N===e.UNSIGNED_BYTE&&(V=Ae===dt?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function b(E,m){let N;return E?m===null||m===ui||m===di?N=e.DEPTH24_STENCIL8:m===Nn?N=e.DEPTH32F_STENCIL8:m===Ni&&(N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===ui||m===di?N=e.DEPTH_COMPONENT24:m===Nn?N=e.DEPTH_COMPONENT32F:m===Ni&&(N=e.DEPTH_COMPONENT16),N}function I(E,m){return h(E)===!0||E.isFramebufferTexture&&E.minFilter!==si&&E.minFilter!==Kn?Math.log2(Math.max(m.width,m.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?m.mipmaps.length:1}function P(E){const m=E.target;m.removeEventListener("dispose",P),H(m),m.isVideoTexture&&p.delete(m)}function D(E){const m=E.target;m.removeEventListener("dispose",D),v(m)}function H(E){const m=i.get(E);if(m.__webglInit===void 0)return;const N=E.source,W=c.get(N);if(W){const j=W[m.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(E),Object.keys(W).length===0&&c.delete(N)}i.remove(E)}function S(E){const m=i.get(E);e.deleteTexture(m.__webglTexture);const N=E.source,W=c.get(N);delete W[m.__cacheKey],o.memory.textures--}function v(E){const m=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(m.__webglFramebuffer[W]))for(let j=0;j<m.__webglFramebuffer[W].length;j++)e.deleteFramebuffer(m.__webglFramebuffer[W][j]);else e.deleteFramebuffer(m.__webglFramebuffer[W]);m.__webglDepthbuffer&&e.deleteRenderbuffer(m.__webglDepthbuffer[W])}else{if(Array.isArray(m.__webglFramebuffer))for(let W=0;W<m.__webglFramebuffer.length;W++)e.deleteFramebuffer(m.__webglFramebuffer[W]);else e.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&e.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&e.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let W=0;W<m.__webglColorRenderbuffer.length;W++)m.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(m.__webglColorRenderbuffer[W]);m.__webglDepthRenderbuffer&&e.deleteRenderbuffer(m.__webglDepthRenderbuffer)}const N=E.textures;for(let W=0,j=N.length;W<j;W++){const V=i.get(N[W]);V.__webglTexture&&(e.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(N[W])}i.remove(E)}let L=0;function k(){L=0}function q(){const E=L;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),L+=1,E}function X(E){const m=[];return m.push(E.wrapS),m.push(E.wrapT),m.push(E.wrapR||0),m.push(E.magFilter),m.push(E.minFilter),m.push(E.anisotropy),m.push(E.internalFormat),m.push(E.format),m.push(E.type),m.push(E.generateMipmaps),m.push(E.premultiplyAlpha),m.push(E.flipY),m.push(E.unpackAlignment),m.push(E.colorSpace),m.join()}function Q(E,m){const N=i.get(E);if(E.isVideoTexture&&He(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){const W=E.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(N,E,m);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+m)}function Y(E,m){const N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){G(N,E,m);return}t.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+m)}function ie(E,m){const N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){G(N,E,m);return}t.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+m)}function z(E,m){const N=i.get(E);if(E.version>0&&N.__version!==E.version){$(N,E,m);return}t.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+m)}const Se={[_i]:e.REPEAT,[us]:e.CLAMP_TO_EDGE,[ds]:e.MIRRORED_REPEAT},me={[si]:e.NEAREST,[hs]:e.NEAREST_MIPMAP_NEAREST,[Ei]:e.NEAREST_MIPMAP_LINEAR,[Kn]:e.LINEAR,[Xi]:e.LINEAR_MIPMAP_NEAREST,[ri]:e.LINEAR_MIPMAP_LINEAR},xe={[Es]:e.NEVER,[Ss]:e.ALWAYS,[vs]:e.LESS,[fo]:e.LEQUAL,[gs]:e.EQUAL,[_s]:e.GEQUAL,[ms]:e.GREATER,[ps]:e.NOTEQUAL};function $e(E,m){if(m.type===Nn&&n.has("OES_texture_float_linear")===!1&&(m.magFilter===Kn||m.magFilter===Xi||m.magFilter===Ei||m.magFilter===ri||m.minFilter===Kn||m.minFilter===Xi||m.minFilter===Ei||m.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,Se[m.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Se[m.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Se[m.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,me[m.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,me[m.minFilter]),m.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,xe[m.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===si||m.minFilter!==Ei&&m.minFilter!==ri||m.type===Nn&&n.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){const N=n.get("EXT_texture_filter_anisotropic");e.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,r.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function Z(E,m){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,m.addEventListener("dispose",P));const W=m.source;let j=c.get(W);j===void 0&&(j={},c.set(W,j));const V=X(m);if(V!==E.__cacheKey){j[V]===void 0&&(j[V]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,N=!0),j[V].usedTimes++;const Ae=j[E.__cacheKey];Ae!==void 0&&(j[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(m)),E.__cacheKey=V,E.__webglTexture=j[V].texture}return N}function fe(E,m,N){return Math.floor(Math.floor(E/N)/m)}function oe(E,m,N,W){const V=E.updateRanges;if(V.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,m.width,m.height,N,W,m.data);else{V.sort((te,de)=>te.start-de.start);let Ae=0;for(let te=1;te<V.length;te++){const de=V[Ae],Ue=V[te],we=de.start+de.count,le=fe(Ue.start,m.width,4),Ge=fe(de.start,m.width,4);Ue.start<=we+1&&le===Ge&&fe(Ue.start+Ue.count-1,m.width,4)===le?de.count=Math.max(de.count,Ue.start+Ue.count-de.start):(++Ae,V[Ae]=Ue)}V.length=Ae+1;const ae=e.getParameter(e.UNPACK_ROW_LENGTH),Te=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,m.width);for(let te=0,de=V.length;te<de;te++){const Ue=V[te],we=Math.floor(Ue.start/4),le=Math.ceil(Ue.count/4),Ge=we%m.width,R=Math.floor(we/m.width),ne=le,re=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),t.texSubImage2D(e.TEXTURE_2D,0,Ge,R,ne,re,N,W,m.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ae),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Te),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function G(E,m,N){let W=e.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),m.isData3DTexture&&(W=e.TEXTURE_3D);const j=Z(E,m),V=m.source;t.bindTexture(W,E.__webglTexture,e.TEXTURE0+N);const Ae=i.get(V);if(V.version!==Ae.__version||j===!0){t.activeTexture(e.TEXTURE0+N);const ae=Tt.getPrimaries(Tt.workingColorSpace),Te=m.colorSpace===Yn?null:Tt.getPrimaries(m.colorSpace),be=m.colorSpace===Yn||ae===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let te=x(m.image,!1,r.maxTextureSize);te=Ct(m,te);const de=a.convert(m.format,m.colorSpace),Ue=a.convert(m.type);let we=C(m.internalFormat,de,Ue,m.colorSpace,m.isVideoTexture);$e(W,m);let le;const Ge=m.mipmaps,R=m.isVideoTexture!==!0,ne=Ae.__version===void 0||j===!0,re=V.dataReady,_e=I(m,te);if(m.isDepthTexture)we=b(m.format===Di,m.type),ne&&(R?t.texStorage2D(e.TEXTURE_2D,1,we,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,we,te.width,te.height,0,de,Ue,null));else if(m.isDataTexture)if(Ge.length>0){R&&ne&&t.texStorage2D(e.TEXTURE_2D,_e,we,Ge[0].width,Ge[0].height);for(let J=0,K=Ge.length;J<K;J++)le=Ge[J],R?re&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,de,Ue,le.data):t.texImage2D(e.TEXTURE_2D,J,we,le.width,le.height,0,de,Ue,le.data);m.generateMipmaps=!1}else R?(ne&&t.texStorage2D(e.TEXTURE_2D,_e,we,te.width,te.height),re&&oe(m,te,de,Ue)):t.texImage2D(e.TEXTURE_2D,0,we,te.width,te.height,0,de,Ue,te.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){R&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,we,Ge[0].width,Ge[0].height,te.depth);for(let J=0,K=Ge.length;J<K;J++)if(le=Ge[J],m.format!==un)if(de!==null)if(R){if(re)if(m.layerUpdates.size>0){const ve=dr(le.width,le.height,m.format,m.type);for(const Fe of m.layerUpdates){const lt=le.data.subarray(Fe*ve/le.data.BYTES_PER_ELEMENT,(Fe+1)*ve/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,Fe,le.width,le.height,1,de,lt)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,te.depth,de,le.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,we,le.width,le.height,te.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?re&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,te.depth,de,Ue,le.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,we,le.width,le.height,te.depth,0,de,Ue,le.data)}else{R&&ne&&t.texStorage2D(e.TEXTURE_2D,_e,we,Ge[0].width,Ge[0].height);for(let J=0,K=Ge.length;J<K;J++)le=Ge[J],m.format!==un?de!==null?R?re&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,de,le.data):t.compressedTexImage2D(e.TEXTURE_2D,J,we,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?re&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le.width,le.height,de,Ue,le.data):t.texImage2D(e.TEXTURE_2D,J,we,le.width,le.height,0,de,Ue,le.data)}else if(m.isDataArrayTexture)if(R){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,_e,we,te.width,te.height,te.depth),re)if(m.layerUpdates.size>0){const J=dr(te.width,te.height,m.format,m.type);for(const K of m.layerUpdates){const ve=te.data.subarray(K*J/te.data.BYTES_PER_ELEMENT,(K+1)*J/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,de,Ue,ve)}m.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,Ue,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,we,te.width,te.height,te.depth,0,de,Ue,te.data);else if(m.isData3DTexture)R?(ne&&t.texStorage3D(e.TEXTURE_3D,_e,we,te.width,te.height,te.depth),re&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,Ue,te.data)):t.texImage3D(e.TEXTURE_3D,0,we,te.width,te.height,te.depth,0,de,Ue,te.data);else if(m.isFramebufferTexture){if(ne)if(R)t.texStorage2D(e.TEXTURE_2D,_e,we,te.width,te.height);else{let J=te.width,K=te.height;for(let ve=0;ve<_e;ve++)t.texImage2D(e.TEXTURE_2D,ve,we,J,K,0,de,Ue,null),J>>=1,K>>=1}}else if(Ge.length>0){if(R&&ne){const J=xt(Ge[0]);t.texStorage2D(e.TEXTURE_2D,_e,we,J.width,J.height)}for(let J=0,K=Ge.length;J<K;J++)le=Ge[J],R?re&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,de,Ue,le):t.texImage2D(e.TEXTURE_2D,J,we,de,Ue,le);m.generateMipmaps=!1}else if(R){if(ne){const J=xt(te);t.texStorage2D(e.TEXTURE_2D,_e,we,J.width,J.height)}re&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Ue,te)}else t.texImage2D(e.TEXTURE_2D,0,we,de,Ue,te);h(m)&&l(W),Ae.__version=V.version,m.onUpdate&&m.onUpdate(m)}E.__version=m.version}function $(E,m,N){if(m.image.length!==6)return;const W=Z(E,m),j=m.source;t.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+N);const V=i.get(j);if(j.version!==V.__version||W===!0){t.activeTexture(e.TEXTURE0+N);const Ae=Tt.getPrimaries(Tt.workingColorSpace),ae=m.colorSpace===Yn?null:Tt.getPrimaries(m.colorSpace),Te=m.colorSpace===Yn||Ae===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const be=m.isCompressedTexture||m.image[0].isCompressedTexture,te=m.image[0]&&m.image[0].isDataTexture,de=[];for(let K=0;K<6;K++)!be&&!te?de[K]=x(m.image[K],!0,r.maxCubemapSize):de[K]=te?m.image[K].image:m.image[K],de[K]=Ct(m,de[K]);const Ue=de[0],we=a.convert(m.format,m.colorSpace),le=a.convert(m.type),Ge=C(m.internalFormat,we,le,m.colorSpace),R=m.isVideoTexture!==!0,ne=V.__version===void 0||W===!0,re=j.dataReady;let _e=I(m,Ue);$e(e.TEXTURE_CUBE_MAP,m);let J;if(be){R&&ne&&t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Ge,Ue.width,Ue.height);for(let K=0;K<6;K++){J=de[K].mipmaps;for(let ve=0;ve<J.length;ve++){const Fe=J[ve];m.format!==un?we!==null?R?re&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,Fe.width,Fe.height,we,Fe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,Ge,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,Fe.width,Fe.height,we,le,Fe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,Ge,Fe.width,Fe.height,0,we,le,Fe.data)}}}else{if(J=m.mipmaps,R&&ne){J.length>0&&_e++;const K=xt(de[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(te){R?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de[K].width,de[K].height,we,le,de[K].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,de[K].width,de[K].height,0,we,le,de[K].data);for(let ve=0;ve<J.length;ve++){const lt=J[ve].image[K].image;R?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,lt.width,lt.height,we,le,lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,Ge,lt.width,lt.height,0,we,le,lt.data)}}else{R?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we,le,de[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,we,le,de[K]);for(let ve=0;ve<J.length;ve++){const Fe=J[ve];R?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,we,le,Fe.image[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,Ge,we,le,Fe.image[K])}}}h(m)&&l(e.TEXTURE_CUBE_MAP),V.__version=j.version,m.onUpdate&&m.onUpdate(m)}E.__version=m.version}function ue(E,m,N,W,j,V){const Ae=a.convert(N.format,N.colorSpace),ae=a.convert(N.type),Te=C(N.internalFormat,Ae,ae,N.colorSpace),be=i.get(m),te=i.get(N);if(te.__renderTarget=m,!be.__hasExternalTextures){const de=Math.max(1,m.width>>V),Ue=Math.max(1,m.height>>V);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,V,Te,de,Ue,m.depth,0,Ae,ae,null):t.texImage2D(j,V,Te,de,Ue,0,Ae,ae,null)}t.bindFramebuffer(e.FRAMEBUFFER,E),Me(m)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,j,te.__webglTexture,0,ht(m)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,j,te.__webglTexture,V),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(E,m,N){if(e.bindRenderbuffer(e.RENDERBUFFER,E),m.depthBuffer){const W=m.depthTexture,j=W&&W.isDepthTexture?W.type:null,V=b(m.stencilBuffer,j),Ae=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=ht(m);Me(m)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae,V,m.width,m.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,V,m.width,m.height):e.renderbufferStorage(e.RENDERBUFFER,V,m.width,m.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ae,e.RENDERBUFFER,E)}else{const W=m.textures;for(let j=0;j<W.length;j++){const V=W[j],Ae=a.convert(V.format,V.colorSpace),ae=a.convert(V.type),Te=C(V.internalFormat,Ae,ae,V.colorSpace),be=ht(m);N&&Me(m)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,be,Te,m.width,m.height):Me(m)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be,Te,m.width,m.height):e.renderbufferStorage(e.RENDERBUFFER,Te,m.width,m.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Re(E,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,E),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(m.depthTexture);W.__renderTarget=m,(!W.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),Q(m.depthTexture,0);const j=W.__webglTexture,V=ht(m);if(m.depthTexture.format===Ea)Me(m)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(m.depthTexture.format===Di)Me(m)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function We(E){const m=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==E.depthTexture){const W=E.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),W){const j=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),m.__depthDisposeCallback=j}m.__boundDepthTexture=W}if(E.depthTexture&&!m.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const W=E.texture.mipmaps;W&&W.length>0?Re(m.__webglFramebuffer[0],E):Re(m.__webglFramebuffer,E)}else if(N){m.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer[W]),m.__webglDepthbuffer[W]===void 0)m.__webglDepthbuffer[W]=e.createRenderbuffer(),ye(m.__webglDepthbuffer[W],E,!1);else{const j=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=m.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,V)}}else{const W=E.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=e.createRenderbuffer(),ye(m.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=m.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,V)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(E,m,N){const W=i.get(E);m!==void 0&&ue(W.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&We(E)}function T(E){const m=E.texture,N=i.get(E),W=i.get(m);E.addEventListener("dispose",D);const j=E.textures,V=E.isWebGLCubeRenderTarget===!0,Ae=j.length>1;if(Ae||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=m.version,o.memory.textures++),V){N.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(m.mipmaps&&m.mipmaps.length>0){N.__webglFramebuffer[ae]=[];for(let Te=0;Te<m.mipmaps.length;Te++)N.__webglFramebuffer[ae][Te]=e.createFramebuffer()}else N.__webglFramebuffer[ae]=e.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){N.__webglFramebuffer=[];for(let ae=0;ae<m.mipmaps.length;ae++)N.__webglFramebuffer[ae]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Ae)for(let ae=0,Te=j.length;ae<Te;ae++){const be=i.get(j[ae]);be.__webglTexture===void 0&&(be.__webglTexture=e.createTexture(),o.memory.textures++)}if(E.samples>0&&Me(E)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ae=0;ae<j.length;ae++){const Te=j[ae];N.__webglColorRenderbuffer[ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ae]);const be=a.convert(Te.format,Te.colorSpace),te=a.convert(Te.type),de=C(Te.internalFormat,be,te,Te.colorSpace,E.isXRRenderTarget===!0),Ue=ht(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,de,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,N.__webglColorRenderbuffer[ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(V){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),$e(e.TEXTURE_CUBE_MAP,m);for(let ae=0;ae<6;ae++)if(m.mipmaps&&m.mipmaps.length>0)for(let Te=0;Te<m.mipmaps.length;Te++)ue(N.__webglFramebuffer[ae][Te],E,m,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te);else ue(N.__webglFramebuffer[ae],E,m,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);h(m)&&l(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ae=0,Te=j.length;ae<Te;ae++){const be=j[ae],te=i.get(be);let de=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(de=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),$e(de,be),ue(N.__webglFramebuffer,E,be,e.COLOR_ATTACHMENT0+ae,de,0),h(be)&&l(de)}t.unbindTexture()}else{let ae=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ae,W.__webglTexture),$e(ae,m),m.mipmaps&&m.mipmaps.length>0)for(let Te=0;Te<m.mipmaps.length;Te++)ue(N.__webglFramebuffer[Te],E,m,e.COLOR_ATTACHMENT0,ae,Te);else ue(N.__webglFramebuffer,E,m,e.COLOR_ATTACHMENT0,ae,0);h(m)&&l(ae),t.unbindTexture()}E.depthBuffer&&We(E)}function ut(E){const m=E.textures;for(let N=0,W=m.length;N<W;N++){const j=m[N];if(h(j)){const V=A(E),Ae=i.get(j).__webglTexture;t.bindTexture(V,Ae),l(V),t.unbindTexture()}}}const Be=[],De=[];function Ee(E){if(E.samples>0){if(Me(E)===!1){const m=E.textures,N=E.width,W=E.height;let j=e.COLOR_BUFFER_BIT;const V=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=i.get(E),ae=m.length>1;if(ae)for(let be=0;be<m.length;be++)t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Te=E.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<m.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);const te=i.get(m[be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,N,W,0,0,N,W,j,e.NEAREST),f===!0&&(Be.length=0,De.length=0,Be.push(e.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Be.push(V),De.push(V),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,De)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ae)for(let be=0;be<m.length;be++){t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);const te=i.get(m[be]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&f){const m=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[m])}}}function ht(E){return Math.min(r.maxSamples,E.samples)}function Me(E){const m=i.get(E);return E.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function He(E){const m=o.render.frame;p.get(E)!==m&&(p.set(E,m),E.update())}function Ct(E,m){const N=E.colorSpace,W=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Gi&&N!==Yn&&(Tt.getTransfer(N)===dt?(W!==un||j!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),m}function xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(d.width=E.naturalWidth||E.width,d.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(d.width=E.displayWidth,d.height=E.displayHeight):(d.width=E.width,d.height=E.height),d}this.allocateTextureUnit=q,this.resetTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=ie,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=T,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Me}function Wu(e,n){function t(i,r=Yn){let a;const o=Tt.getTransfer(r);if(i===kn)return e.UNSIGNED_BYTE;if(i===uo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ws)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===As)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rs)return e.BYTE;if(i===Cs)return e.SHORT;if(i===Ni)return e.UNSIGNED_SHORT;if(i===mo)return e.INT;if(i===ui)return e.UNSIGNED_INT;if(i===Nn)return e.FLOAT;if(i===Bi)return e.HALF_FLOAT;if(i===Ps)return e.ALPHA;if(i===ys)return e.RGB;if(i===un)return e.RGBA;if(i===Ea)return e.DEPTH_COMPONENT;if(i===Di)return e.DEPTH_STENCIL;if(i===Ls)return e.RED;if(i===_o)return e.RED_INTEGER;if(i===Us)return e.RG;if(i===go)return e.RG_INTEGER;if(i===vo)return e.RGBA_INTEGER;if(i===Yi||i===qi||i===Ki||i===$i)if(o===dt)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Yi)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ki)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$i)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Yi)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qi)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ki)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$i)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ua||i===Da||i===Ia||i===Na)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ua)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Da)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ia)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Na)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fa||i===Oa||i===Ba)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Fa||i===Oa)return o===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ba)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ga||i===Ha||i===ka||i===Va||i===za||i===Wa||i===Xa||i===Ya||i===qa||i===Ka||i===$a||i===Za||i===Qa||i===ja)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ga)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ha)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ka)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Va)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===za)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ya)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ka)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$a)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Za)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qa)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ja)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===er||i===tr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Ja)return o===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===er)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nr||i===ir||i===ar||i===rr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===nr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ir)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ar)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===di?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Xu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yu=`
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

}`;class qu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new po(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Mn({vertexShader:Xu,fragmentShader:Yu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ku extends Xo{constructor(n,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",f=1,d=null,p=null,u=null,c=null,_=null,M=null;const x=typeof XRWebGLBinding<"u",h=new qu,l={},A=t.getContextAttributes();let C=null,b=null;const I=[],P=[],D=new Ft;let H=null;const S=new On;S.viewport=new Ht;const v=new On;v.viewport=new Ht;const L=[S,v],k=new Yo;let q=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=I[G];return $===void 0&&($=new Wi,I[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=I[G];return $===void 0&&($=new Wi,I[G]=$),$.getGripSpace()},this.getHand=function(G){let $=I[G];return $===void 0&&($=new Wi,I[G]=$),$.getHandSpace()};function Q(G){const $=P.indexOf(G.inputSource);if($===-1)return;const ue=I[$];ue!==void 0&&(ue.update(G.inputSource,G.frame,d||o),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ie);for(let G=0;G<I.length;G++){const $=P[G];$!==null&&(P[G]=null,I[G].disconnect($))}q=null,X=null,h.reset();for(const G in l)delete l[G];n.setRenderTarget(C),_=null,c=null,u=null,r=null,b=null,oe.stop(),i.isPresenting=!1,n.setPixelRatio(H),n.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(G){d=G},this.getBaseLayer=function(){return c!==null?c:_},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ie),A.xrCompatible!==!0&&await t.makeXRCompatible(),H=n.getPixelRatio(),n.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ye=null,Re=null;A.depth&&(Re=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=A.stencil?Di:Ea,ye=A.stencil?di:ui);const We={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:a};u=this.getBinding(),c=u.createProjectionLayer(We),r.updateRenderState({layers:[c]}),n.setPixelRatio(1),n.setSize(c.textureWidth,c.textureHeight,!1),b=new Hn(c.textureWidth,c.textureHeight,{format:un,type:kn,depthTexture:new co(c.textureWidth,c.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const ue={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Hn(_.framebufferWidth,_.framebufferHeight,{format:un,type:kn,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),d=null,o=await r.requestReferenceSpace(s),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ie(G){for(let $=0;$<G.removed.length;$++){const ue=G.removed[$],ye=P.indexOf(ue);ye>=0&&(P[ye]=null,I[ye].disconnect(ue))}for(let $=0;$<G.added.length;$++){const ue=G.added[$];let ye=P.indexOf(ue);if(ye===-1){for(let We=0;We<I.length;We++)if(We>=P.length){P.push(ue),ye=We;break}else if(P[We]===null){P[We]=ue,ye=We;break}if(ye===-1)break}const Re=I[ye];Re&&Re.connect(ue)}}const z=new Ve,Se=new Ve;function me(G,$,ue){z.setFromMatrixPosition($.matrixWorld),Se.setFromMatrixPosition(ue.matrixWorld);const ye=z.distanceTo(Se),Re=$.projectionMatrix.elements,We=ue.projectionMatrix.elements,Ut=Re[14]/(Re[10]-1),T=Re[14]/(Re[10]+1),ut=(Re[9]+1)/Re[5],Be=(Re[9]-1)/Re[5],De=(Re[8]-1)/Re[0],Ee=(We[8]+1)/We[0],ht=Ut*De,Me=Ut*Ee,He=ye/(-De+Ee),Ct=He*-De;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ct),G.translateZ(He),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Re[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const xt=Ut+He,E=T+He,m=ht-Ct,N=Me+(ye-Ct),W=ut*T/E*xt,j=Be*T/E*xt;G.projectionMatrix.makePerspective(m,N,W,j,xt,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function xe(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let $=G.near,ue=G.far;h.texture!==null&&(h.depthNear>0&&($=h.depthNear),h.depthFar>0&&(ue=h.depthFar)),k.near=v.near=S.near=$,k.far=v.far=S.far=ue,(q!==k.near||X!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),q=k.near,X=k.far),k.layers.mask=G.layers.mask|6,S.layers.mask=k.layers.mask&3,v.layers.mask=k.layers.mask&5;const ye=G.parent,Re=k.cameras;xe(k,ye);for(let We=0;We<Re.length;We++)xe(Re[We],ye);Re.length===2?me(k,S,v):k.projectionMatrix.copy(S.projectionMatrix),$e(G,k,ye)};function $e(G,$,ue){ue===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=qo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(c===null&&_===null))return f},this.setFoveation=function(G){f=G,c!==null&&(c.fixedFoveation=G),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=G)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(G){return l[G]};let Z=null;function fe(G,$){if(p=$.getViewerPose(d||o),M=$,p!==null){const ue=p.views;_!==null&&(n.setRenderTargetFramebuffer(b,_.framebuffer),n.setRenderTarget(b));let ye=!1;ue.length!==k.cameras.length&&(k.cameras.length=0,ye=!0);for(let T=0;T<ue.length;T++){const ut=ue[T];let Be=null;if(_!==null)Be=_.getViewport(ut);else{const Ee=u.getViewSubImage(c,ut);Be=Ee.viewport,T===0&&(n.setRenderTargetTextures(b,Ee.colorTexture,Ee.depthStencilTexture),n.setRenderTarget(b))}let De=L[T];De===void 0&&(De=new On,De.layers.enable(T),De.viewport=new Ht,L[T]=De),De.matrix.fromArray(ut.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ut.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Be.x,Be.y,Be.width,Be.height),T===0&&(k.matrix.copy(De.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ye===!0&&k.cameras.push(De)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const T=u.getDepthInformation(ue[0]);T&&T.isValid&&T.texture&&h.init(T,r.renderState)}if(Re&&Re.includes("camera-access")&&x){n.state.unbindTexture(),u=i.getBinding();for(let T=0;T<ue.length;T++){const ut=ue[T].camera;if(ut){let Be=l[ut];Be||(Be=new po,l[ut]=Be);const De=u.getCameraImage(ut);Be.sourceTexture=De}}}}for(let ue=0;ue<I.length;ue++){const ye=P[ue],Re=I[ue];ye!==null&&Re!==void 0&&Re.update(ye,$,d||o)}Z&&Z(G,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),M=null}const oe=new Ro;oe.setAnimationLoop(fe),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}}const An=new Oe,$u=new wt;function Zu(e,n){function t(h,l){h.matrixAutoUpdate===!0&&h.updateMatrix(),l.value.copy(h.matrix)}function i(h,l){l.color.getRGB(h.fogColor.value,Eo(e)),l.isFog?(h.fogNear.value=l.near,h.fogFar.value=l.far):l.isFogExp2&&(h.fogDensity.value=l.density)}function r(h,l,A,C,b){l.isMeshBasicMaterial||l.isMeshLambertMaterial?a(h,l):l.isMeshToonMaterial?(a(h,l),u(h,l)):l.isMeshPhongMaterial?(a(h,l),p(h,l)):l.isMeshStandardMaterial?(a(h,l),c(h,l),l.isMeshPhysicalMaterial&&_(h,l,b)):l.isMeshMatcapMaterial?(a(h,l),M(h,l)):l.isMeshDepthMaterial?a(h,l):l.isMeshDistanceMaterial?(a(h,l),x(h,l)):l.isMeshNormalMaterial?a(h,l):l.isLineBasicMaterial?(o(h,l),l.isLineDashedMaterial&&s(h,l)):l.isPointsMaterial?f(h,l,A,C):l.isSpriteMaterial?d(h,l):l.isShadowMaterial?(h.color.value.copy(l.color),h.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(h,l){h.opacity.value=l.opacity,l.color&&h.diffuse.value.copy(l.color),l.emissive&&h.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(h.map.value=l.map,t(l.map,h.mapTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,t(l.alphaMap,h.alphaMapTransform)),l.bumpMap&&(h.bumpMap.value=l.bumpMap,t(l.bumpMap,h.bumpMapTransform),h.bumpScale.value=l.bumpScale,l.side===qt&&(h.bumpScale.value*=-1)),l.normalMap&&(h.normalMap.value=l.normalMap,t(l.normalMap,h.normalMapTransform),h.normalScale.value.copy(l.normalScale),l.side===qt&&h.normalScale.value.negate()),l.displacementMap&&(h.displacementMap.value=l.displacementMap,t(l.displacementMap,h.displacementMapTransform),h.displacementScale.value=l.displacementScale,h.displacementBias.value=l.displacementBias),l.emissiveMap&&(h.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,h.emissiveMapTransform)),l.specularMap&&(h.specularMap.value=l.specularMap,t(l.specularMap,h.specularMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest);const A=n.get(l),C=A.envMap,b=A.envMapRotation;C&&(h.envMap.value=C,An.copy(b),An.x*=-1,An.y*=-1,An.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),h.envMapRotation.value.setFromMatrix4($u.makeRotationFromEuler(An)),h.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=l.reflectivity,h.ior.value=l.ior,h.refractionRatio.value=l.refractionRatio),l.lightMap&&(h.lightMap.value=l.lightMap,h.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,h.lightMapTransform)),l.aoMap&&(h.aoMap.value=l.aoMap,h.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,h.aoMapTransform))}function o(h,l){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,l.map&&(h.map.value=l.map,t(l.map,h.mapTransform))}function s(h,l){h.dashSize.value=l.dashSize,h.totalSize.value=l.dashSize+l.gapSize,h.scale.value=l.scale}function f(h,l,A,C){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,h.size.value=l.size*A,h.scale.value=C*.5,l.map&&(h.map.value=l.map,t(l.map,h.uvTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,t(l.alphaMap,h.alphaMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest)}function d(h,l){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,h.rotation.value=l.rotation,l.map&&(h.map.value=l.map,t(l.map,h.mapTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,t(l.alphaMap,h.alphaMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest)}function p(h,l){h.specular.value.copy(l.specular),h.shininess.value=Math.max(l.shininess,1e-4)}function u(h,l){l.gradientMap&&(h.gradientMap.value=l.gradientMap)}function c(h,l){h.metalness.value=l.metalness,l.metalnessMap&&(h.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,h.metalnessMapTransform)),h.roughness.value=l.roughness,l.roughnessMap&&(h.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,h.roughnessMapTransform)),l.envMap&&(h.envMapIntensity.value=l.envMapIntensity)}function _(h,l,A){h.ior.value=l.ior,l.sheen>0&&(h.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),h.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(h.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,h.sheenColorMapTransform)),l.sheenRoughnessMap&&(h.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,h.sheenRoughnessMapTransform))),l.clearcoat>0&&(h.clearcoat.value=l.clearcoat,h.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(h.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,h.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(h.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===qt&&h.clearcoatNormalScale.value.negate())),l.dispersion>0&&(h.dispersion.value=l.dispersion),l.iridescence>0&&(h.iridescence.value=l.iridescence,h.iridescenceIOR.value=l.iridescenceIOR,h.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(h.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,h.iridescenceMapTransform)),l.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),l.transmission>0&&(h.transmission.value=l.transmission,h.transmissionSamplerMap.value=A.texture,h.transmissionSamplerSize.value.set(A.width,A.height),l.transmissionMap&&(h.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,h.transmissionMapTransform)),h.thickness.value=l.thickness,l.thicknessMap&&(h.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=l.attenuationDistance,h.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(h.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(h.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=l.specularIntensity,h.specularColor.value.copy(l.specularColor),l.specularColorMap&&(h.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,h.specularColorMapTransform)),l.specularIntensityMap&&(h.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,h.specularIntensityMapTransform))}function M(h,l){l.matcap&&(h.matcap.value=l.matcap)}function x(h,l){const A=n.get(l).light;h.referencePosition.value.setFromMatrixPosition(A.matrixWorld),h.nearDistance.value=A.shadow.camera.near,h.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Qu(e,n,t,i){let r={},a={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,C){const b=C.program;i.uniformBlockBinding(A,b)}function d(A,C){let b=r[A.id];b===void 0&&(M(A),b=p(A),r[A.id]=b,A.addEventListener("dispose",h));const I=C.program;i.updateUBOMapping(A,I);const P=n.render.frame;a[A.id]!==P&&(c(A),a[A.id]=P)}function p(A){const C=u();A.__bindingPointIndex=C;const b=e.createBuffer(),I=A.__size,P=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,I,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,b),b}function u(){for(let A=0;A<s;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(A){const C=r[A.id],b=A.uniforms,I=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let P=0,D=b.length;P<D;P++){const H=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,v=H.length;S<v;S++){const L=H[S];if(_(L,P,S,I)===!0){const k=L.__offset,q=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let Q=0;Q<q.length;Q++){const Y=q[Q],ie=x(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,e.bufferSubData(e.UNIFORM_BUFFER,k+X,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,X),X+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(A,C,b,I){const P=A.value,D=C+"_"+b;if(I[D]===void 0)return typeof P=="number"||typeof P=="boolean"?I[D]=P:I[D]=P.clone(),!0;{const H=I[D];if(typeof P=="number"||typeof P=="boolean"){if(H!==P)return I[D]=P,!0}else if(H.equals(P)===!1)return H.copy(P),!0}return!1}function M(A){const C=A.uniforms;let b=0;const I=16;for(let D=0,H=C.length;D<H;D++){const S=Array.isArray(C[D])?C[D]:[C[D]];for(let v=0,L=S.length;v<L;v++){const k=S[v],q=Array.isArray(k.value)?k.value:[k.value];for(let X=0,Q=q.length;X<Q;X++){const Y=q[X],ie=x(Y),z=b%I,Se=z%ie.boundary,me=z+Se;b+=Se,me!==0&&I-me<ie.storage&&(b+=I-me),k.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=ie.storage}}}const P=b%I;return P>0&&(b+=I-P),A.__size=b,A.__cache={},this}function x(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function h(A){const C=A.target;C.removeEventListener("dispose",h);const b=o.indexOf(C.__bindingPointIndex);o.splice(b,1),e.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function l(){for(const A in r)e.deleteBuffer(r[A]);o=[],r={},a={}}return{bind:f,update:d,dispose:l}}class ju{constructor(n={}){const{canvas:t=ko(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1}=n;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const M=new Uint32Array(4),x=new Int32Array(4);let h=null,l=null;const A=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let I=!1;this._outputColorSpace=zn;let P=0,D=0,H=null,S=-1,v=null;const L=new Ht,k=new Ht;let q=null;const X=new Ke(0);let Q=0,Y=t.width,ie=t.height,z=1,Se=null,me=null;const xe=new Ht(0,0,Y,ie),$e=new Ht(0,0,Y,ie);let Z=!1;const fe=new lo;let oe=!1,G=!1;const $=new wt,ue=new Ve,ye=new Ht,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function Ut(){return H===null?z:1}let T=i;function ut(g,y){return t.getContext(g,y)}try{const g={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vo}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",J,!1),T===null){const y="webgl2";if(T=ut(y,g),T===null)throw ut(y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Be,De,Ee,ht,Me,He,Ct,xt,E,m,N,W,j,V,Ae,ae,Te,be,te,de,Ue,we,le,Ge;function R(){Be=new ld(T),Be.init(),we=new Wu(T,Be),De=new td(T,Be,n,we),Ee=new Vu(T,Be),De.reversedDepthBuffer&&c&&Ee.buffers.depth.setReversed(!0),ht=new dd(T),Me=new Pu,He=new zu(T,Be,Ee,Me,De,we,ht),Ct=new id(b),xt=new sd(b),E=new _l(T),le=new Jf(T,E),m=new cd(T,E,ht,le),N=new hd(T,m,E,ht),te=new ud(T,De,He),ae=new nd(Me),W=new Cu(b,Ct,xt,Be,De,le,ae),j=new Zu(b,Me),V=new Lu,Ae=new Ou(Be),be=new jf(b,Ct,xt,Ee,N,_,f),Te=new Hu(b,N,De),Ge=new Qu(T,ht,De,Ee),de=new ed(T,Be,ht),Ue=new fd(T,Be,ht),ht.programs=W.programs,b.capabilities=De,b.extensions=Be,b.properties=Me,b.renderLists=V,b.shadowMap=Te,b.state=Ee,b.info=ht}R();const ne=new Ku(b,T);this.xr=ne,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const g=Be.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=Be.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(g){g!==void 0&&(z=g,this.setSize(Y,ie,!1))},this.getSize=function(g){return g.set(Y,ie)},this.setSize=function(g,y,O=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=g,ie=y,t.width=Math.floor(g*z),t.height=Math.floor(y*z),O===!0&&(t.style.width=g+"px",t.style.height=y+"px"),this.setViewport(0,0,g,y)},this.getDrawingBufferSize=function(g){return g.set(Y*z,ie*z).floor()},this.setDrawingBufferSize=function(g,y,O){Y=g,ie=y,z=O,t.width=Math.floor(g*O),t.height=Math.floor(y*O),this.setViewport(0,0,g,y)},this.getCurrentViewport=function(g){return g.copy(L)},this.getViewport=function(g){return g.copy(xe)},this.setViewport=function(g,y,O,B){g.isVector4?xe.set(g.x,g.y,g.z,g.w):xe.set(g,y,O,B),Ee.viewport(L.copy(xe).multiplyScalar(z).round())},this.getScissor=function(g){return g.copy($e)},this.setScissor=function(g,y,O,B){g.isVector4?$e.set(g.x,g.y,g.z,g.w):$e.set(g,y,O,B),Ee.scissor(k.copy($e).multiplyScalar(z).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(g){Ee.setScissorTest(Z=g)},this.setOpaqueSort=function(g){Se=g},this.setTransparentSort=function(g){me=g},this.getClearColor=function(g){return g.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(g=!0,y=!0,O=!0){let B=0;if(g){let U=!1;if(H!==null){const ee=H.texture.format;U=ee===vo||ee===go||ee===_o}if(U){const ee=H.texture.type,ce=ee===kn||ee===ui||ee===Ni||ee===di||ee===uo||ee===ho,ge=be.getClearColor(),he=be.getClearAlpha(),Le=ge.r,Ie=ge.g,Ce=ge.b;ce?(M[0]=Le,M[1]=Ie,M[2]=Ce,M[3]=he,T.clearBufferuiv(T.COLOR,0,M)):(x[0]=Le,x[1]=Ie,x[2]=Ce,x[3]=he,T.clearBufferiv(T.COLOR,0,x))}else B|=T.COLOR_BUFFER_BIT}y&&(B|=T.DEPTH_BUFFER_BIT),O&&(B|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",J,!1),be.dispose(),V.dispose(),Ae.dispose(),Me.dispose(),Ct.dispose(),xt.dispose(),N.dispose(),le.dispose(),Ge.dispose(),W.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Jt),ne.removeEventListener("sessionend",wa),Tn.stop()};function re(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const g=ht.autoReset,y=Te.enabled,O=Te.autoUpdate,B=Te.needsUpdate,U=Te.type;R(),ht.autoReset=g,Te.enabled=y,Te.autoUpdate=O,Te.needsUpdate=B,Te.type=U}function J(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function K(g){const y=g.target;y.removeEventListener("dispose",K),ve(y)}function ve(g){Fe(g),Me.remove(g)}function Fe(g){const y=Me.get(g).programs;y!==void 0&&(y.forEach(function(O){W.releaseProgram(O)}),g.isShaderMaterial&&W.releaseShaderCache(g))}this.renderBufferDirect=function(g,y,O,B,U,ee){y===null&&(y=Re);const ce=U.isMesh&&U.matrixWorld.determinant()<0,ge=No(g,y,O,B,U);Ee.setMaterial(B,ce);let he=O.index,Le=1;if(B.wireframe===!0){if(he=m.getWireframeAttribute(O),he===void 0)return;Le=2}const Ie=O.drawRange,Ce=O.attributes.position;let ze=Ie.start*Le,ot=(Ie.start+Ie.count)*Le;ee!==null&&(ze=Math.max(ze,ee.start*Le),ot=Math.min(ot,(ee.start+ee.count)*Le)),he!==null?(ze=Math.max(ze,0),ot=Math.min(ot,he.count)):Ce!=null&&(ze=Math.max(ze,0),ot=Math.min(ot,Ce.count));const vt=ot-ze;if(vt<0||vt===1/0)return;le.setup(U,B,ge,O,he);let ct,st=de;if(he!==null&&(ct=E.get(he),st=Ue,st.setIndex(ct)),U.isMesh)B.wireframe===!0?(Ee.setLineWidth(B.wireframeLinewidth*Ut()),st.setMode(T.LINES)):st.setMode(T.TRIANGLES);else if(U.isLine){let Pe=B.linewidth;Pe===void 0&&(Pe=1),Ee.setLineWidth(Pe*Ut()),U.isLineSegments?st.setMode(T.LINES):U.isLineLoop?st.setMode(T.LINE_LOOP):st.setMode(T.LINE_STRIP)}else U.isPoints?st.setMode(T.POINTS):U.isSprite&&st.setMode(T.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))st.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Pe=U._multiDrawStarts,_t=U._multiDrawCounts,Ze=U._multiDrawCount,kt=he?E.get(he).bytesPerElement:1,Wn=Me.get(B).currentProgram.getUniforms();for(let Vt=0;Vt<Ze;Vt++)Wn.setValue(T,"_gl_DrawID",Vt),st.render(Pe[Vt]/kt,_t[Vt])}else if(U.isInstancedMesh)st.renderInstances(ze,vt,U.count);else if(O.isInstancedBufferGeometry){const Pe=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,_t=Math.min(O.instanceCount,Pe);st.renderInstances(ze,vt,_t)}else st.render(ze,vt)};function lt(g,y,O){g.transparent===!0&&g.side===Yt&&g.forceSinglePass===!1?(g.side=qt,g.needsUpdate=!0,Si(g,y,O),g.side=li,g.needsUpdate=!0,Si(g,y,O),g.side=Yt):Si(g,y,O)}this.compile=function(g,y,O=null){O===null&&(O=g),l=Ae.get(O),l.init(y),C.push(l),O.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(l.pushLight(U),U.castShadow&&l.pushShadow(U))}),g!==O&&g.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(l.pushLight(U),U.castShadow&&l.pushShadow(U))}),l.setupLights();const B=new Set;return g.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ee=U.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const ge=ee[ce];lt(ge,O,U),B.add(ge)}else lt(ee,O,U),B.add(ee)}),l=C.pop(),B},this.compileAsync=function(g,y,O=null){const B=this.compile(g,y,O);return new Promise(U=>{function ee(){if(B.forEach(function(ce){Me.get(ce).currentProgram.isReady()&&B.delete(ce)}),B.size===0){U(g);return}setTimeout(ee,10)}Be.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let nt=null;function on(g){nt&&nt(g)}function Jt(){Tn.stop()}function wa(){Tn.start()}const Tn=new Ro;Tn.setAnimationLoop(on),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(g){nt=g,ne.setAnimationLoop(g),g===null?Tn.stop():Tn.start()},ne.addEventListener("sessionstart",Jt),ne.addEventListener("sessionend",wa),this.render=function(g,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(y),y=ne.getCamera()),g.isScene===!0&&g.onBeforeRender(b,g,y,H),l=Ae.get(g,C.length),l.init(y),C.push(l),$.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),fe.setFromProjectionMatrix($,La,y.reversedDepth),G=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,G),h=V.get(g,A.length),h.init(),A.push(h),ne.enabled===!0&&ne.isPresenting===!0){const ee=b.xr.getDepthSensingMesh();ee!==null&&Vi(ee,y,-1/0,b.sortObjects)}Vi(g,y,0,b.sortObjects),h.finish(),b.sortObjects===!0&&h.sort(Se,me),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&be.addToRenderList(h,g),this.info.render.frame++,oe===!0&&ae.beginShadows();const O=l.state.shadowsArray;Te.render(O,g,y),oe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=h.opaque,U=h.transmissive;if(l.setupLights(),y.isArrayCamera){const ee=y.cameras;if(U.length>0)for(let ce=0,ge=ee.length;ce<ge;ce++){const he=ee[ce];Ra(B,U,g,he)}We&&be.render(g);for(let ce=0,ge=ee.length;ce<ge;ce++){const he=ee[ce];Aa(h,g,he,he.viewport)}}else U.length>0&&Ra(B,U,g,y),We&&be.render(g),Aa(h,g,y);H!==null&&D===0&&(He.updateMultisampleRenderTarget(H),He.updateRenderTargetMipmap(H)),g.isScene===!0&&g.onAfterRender(b,g,y),le.resetDefaultState(),S=-1,v=null,C.pop(),C.length>0?(l=C[C.length-1],oe===!0&&ae.setGlobalState(b.clippingPlanes,l.state.camera)):l=null,A.pop(),A.length>0?h=A[A.length-1]:h=null};function Vi(g,y,O,B){if(g.visible===!1)return;if(g.layers.test(y.layers)){if(g.isGroup)O=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(y);else if(g.isLight)l.pushLight(g),g.castShadow&&l.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||fe.intersectsSprite(g)){B&&ye.setFromMatrixPosition(g.matrixWorld).applyMatrix4($);const ce=N.update(g),ge=g.material;ge.visible&&h.push(g,ce,ge,O,ye.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||fe.intersectsObject(g))){const ce=N.update(g),ge=g.material;if(B&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),ye.copy(g.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),ye.copy(ce.boundingSphere.center)),ye.applyMatrix4(g.matrixWorld).applyMatrix4($)),Array.isArray(ge)){const he=ce.groups;for(let Le=0,Ie=he.length;Le<Ie;Le++){const Ce=he[Le],ze=ge[Ce.materialIndex];ze&&ze.visible&&h.push(g,ce,ze,O,ye.z,Ce)}}else ge.visible&&h.push(g,ce,ge,O,ye.z,null)}}const ee=g.children;for(let ce=0,ge=ee.length;ce<ge;ce++)Vi(ee[ce],y,O,B)}function Aa(g,y,O,B){const U=g.opaque,ee=g.transmissive,ce=g.transparent;l.setupLightsView(O),oe===!0&&ae.setGlobalState(b.clippingPlanes,O),B&&Ee.viewport(L.copy(B)),U.length>0&&vi(U,y,O),ee.length>0&&vi(ee,y,O),ce.length>0&&vi(ce,y,O),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ra(g,y,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[B.id]===void 0&&(l.state.transmissionRenderTarget[B.id]=new Hn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Bi:kn,minFilter:ri,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const ee=l.state.transmissionRenderTarget[B.id],ce=B.viewport||L;ee.setSize(ce.z*b.transmissionResolutionScale,ce.w*b.transmissionResolutionScale);const ge=b.getRenderTarget(),he=b.getActiveCubeFace(),Le=b.getActiveMipmapLevel();b.setRenderTarget(ee),b.getClearColor(X),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),We&&be.render(O);const Ie=b.toneMapping;b.toneMapping=Sn;const Ce=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),l.setupLightsView(B),oe===!0&&ae.setGlobalState(b.clippingPlanes,B),vi(g,O,B),He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ot=0,vt=y.length;ot<vt;ot++){const ct=y[ot],st=ct.object,Pe=ct.geometry,_t=ct.material,Ze=ct.group;if(_t.side===Yt&&st.layers.test(B.layers)){const kt=_t.side;_t.side=qt,_t.needsUpdate=!0,Ca(st,O,B,Pe,_t,Ze),_t.side=kt,_t.needsUpdate=!0,ze=!0}}ze===!0&&(He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee))}b.setRenderTarget(ge,he,Le),b.setClearColor(X,Q),Ce!==void 0&&(B.viewport=Ce),b.toneMapping=Ie}function vi(g,y,O){const B=y.isScene===!0?y.overrideMaterial:null;for(let U=0,ee=g.length;U<ee;U++){const ce=g[U],ge=ce.object,he=ce.geometry,Le=ce.group;let Ie=ce.material;Ie.allowOverride===!0&&B!==null&&(Ie=B),ge.layers.test(O.layers)&&Ca(ge,y,O,he,Ie,Le)}}function Ca(g,y,O,B,U,ee){g.onBeforeRender(b,y,O,B,U,ee),g.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),U.onBeforeRender(b,y,O,B,g,ee),U.transparent===!0&&U.side===Yt&&U.forceSinglePass===!1?(U.side=qt,U.needsUpdate=!0,b.renderBufferDirect(O,y,B,U,g,ee),U.side=li,U.needsUpdate=!0,b.renderBufferDirect(O,y,B,U,g,ee),U.side=Yt):b.renderBufferDirect(O,y,B,U,g,ee),g.onAfterRender(b,y,O,B,U,ee)}function Si(g,y,O){y.isScene!==!0&&(y=Re);const B=Me.get(g),U=l.state.lights,ee=l.state.shadowsArray,ce=U.state.version,ge=W.getParameters(g,U.state,ee,y,O),he=W.getProgramCacheKey(ge);let Le=B.programs;B.environment=g.isMeshStandardMaterial?y.environment:null,B.fog=y.fog,B.envMap=(g.isMeshStandardMaterial?xt:Ct).get(g.envMap||B.environment),B.envMapRotation=B.environment!==null&&g.envMap===null?y.environmentRotation:g.envMapRotation,Le===void 0&&(g.addEventListener("dispose",K),Le=new Map,B.programs=Le);let Ie=Le.get(he);if(Ie!==void 0){if(B.currentProgram===Ie&&B.lightsStateVersion===ce)return ya(g,ge),Ie}else ge.uniforms=W.getUniforms(g),g.onBeforeCompile(ge,b),Ie=W.acquireProgram(ge,he),Le.set(he,Ie),B.uniforms=ge.uniforms;const Ce=B.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),ya(g,ge),B.needsLights=Oo(g),B.lightsStateVersion=ce,B.needsLights&&(Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Ie,B.uniformsList=null,Ie}function Pa(g){if(g.uniformsList===null){const y=g.currentProgram.getUniforms();g.uniformsList=Pi.seqWithValue(y.seq,g.uniforms)}return g.uniformsList}function ya(g,y){const O=Me.get(g);O.outputColorSpace=y.outputColorSpace,O.batching=y.batching,O.batchingColor=y.batchingColor,O.instancing=y.instancing,O.instancingColor=y.instancingColor,O.instancingMorph=y.instancingMorph,O.skinning=y.skinning,O.morphTargets=y.morphTargets,O.morphNormals=y.morphNormals,O.morphColors=y.morphColors,O.morphTargetsCount=y.morphTargetsCount,O.numClippingPlanes=y.numClippingPlanes,O.numIntersection=y.numClipIntersection,O.vertexAlphas=y.vertexAlphas,O.vertexTangents=y.vertexTangents,O.toneMapping=y.toneMapping}function No(g,y,O,B,U){y.isScene!==!0&&(y=Re),He.resetTextureUnits();const ee=y.fog,ce=B.isMeshStandardMaterial?y.environment:null,ge=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Gi,he=(B.isMeshStandardMaterial?xt:Ct).get(B.envMap||ce),Le=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ie=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!O.morphAttributes.position,ze=!!O.morphAttributes.normal,ot=!!O.morphAttributes.color;let vt=Sn;B.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(vt=b.toneMapping);const ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,st=ct!==void 0?ct.length:0,Pe=Me.get(B),_t=l.state.lights;if(oe===!0&&(G===!0||g!==v)){const It=g===v&&B.id===S;ae.setState(B,g,It)}let Ze=!1;B.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==_t.state.version||Pe.outputColorSpace!==ge||U.isBatchedMesh&&Pe.batching===!1||!U.isBatchedMesh&&Pe.batching===!0||U.isBatchedMesh&&Pe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Pe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Pe.instancing===!1||!U.isInstancedMesh&&Pe.instancing===!0||U.isSkinnedMesh&&Pe.skinning===!1||!U.isSkinnedMesh&&Pe.skinning===!0||U.isInstancedMesh&&Pe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Pe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Pe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Pe.instancingMorph===!1&&U.morphTexture!==null||Pe.envMap!==he||B.fog===!0&&Pe.fog!==ee||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ae.numPlanes||Pe.numIntersection!==ae.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ie||Pe.morphTargets!==Ce||Pe.morphNormals!==ze||Pe.morphColors!==ot||Pe.toneMapping!==vt||Pe.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Pe.__version=B.version);let kt=Pe.currentProgram;Ze===!0&&(kt=Si(B,y,U));let Wn=!1,Vt=!1,ei=!1;const gt=kt.getUniforms(),Kt=Pe.uniforms;if(Ee.useProgram(kt.program)&&(Wn=!0,Vt=!0,ei=!0),B.id!==S&&(S=B.id,Vt=!0),Wn||v!==g){Ee.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),gt.setValue(T,"projectionMatrix",g.projectionMatrix),gt.setValue(T,"viewMatrix",g.matrixWorldInverse);const Ot=gt.map.cameraPosition;Ot!==void 0&&Ot.setValue(T,ue.setFromMatrixPosition(g.matrixWorld)),De.logarithmicDepthBuffer&&gt.setValue(T,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&gt.setValue(T,"isOrthographic",g.isOrthographicCamera===!0),v!==g&&(v=g,Vt=!0,ei=!0)}if(U.isSkinnedMesh){gt.setOptional(T,U,"bindMatrix"),gt.setOptional(T,U,"bindMatrixInverse");const It=U.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(T,"boneTexture",It.boneTexture,He))}U.isBatchedMesh&&(gt.setOptional(T,U,"batchingTexture"),gt.setValue(T,"batchingTexture",U._matricesTexture,He),gt.setOptional(T,U,"batchingIdTexture"),gt.setValue(T,"batchingIdTexture",U._indirectTexture,He),gt.setOptional(T,U,"batchingColorTexture"),U._colorsTexture!==null&&gt.setValue(T,"batchingColorTexture",U._colorsTexture,He));const $t=O.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&te.update(U,O,kt),(Vt||Pe.receiveShadow!==U.receiveShadow)&&(Pe.receiveShadow=U.receiveShadow,gt.setValue(T,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Kt.envMap.value=he,Kt.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&y.environment!==null&&(Kt.envMapIntensity.value=y.environmentIntensity),Vt&&(gt.setValue(T,"toneMappingExposure",b.toneMappingExposure),Pe.needsLights&&Fo(Kt,ei),ee&&B.fog===!0&&j.refreshFogUniforms(Kt,ee),j.refreshMaterialUniforms(Kt,B,z,ie,l.state.transmissionRenderTarget[g.id]),Pi.upload(T,Pa(Pe),Kt,He)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Pi.upload(T,Pa(Pe),Kt,He),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&gt.setValue(T,"center",U.center),gt.setValue(T,"modelViewMatrix",U.modelViewMatrix),gt.setValue(T,"normalMatrix",U.normalMatrix),gt.setValue(T,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const It=B.uniformsGroups;for(let Ot=0,zi=It.length;Ot<zi;Ot++){const bn=It[Ot];Ge.update(bn,kt),Ge.bind(bn,kt)}}return kt}function Fo(g,y){g.ambientLightColor.needsUpdate=y,g.lightProbe.needsUpdate=y,g.directionalLights.needsUpdate=y,g.directionalLightShadows.needsUpdate=y,g.pointLights.needsUpdate=y,g.pointLightShadows.needsUpdate=y,g.spotLights.needsUpdate=y,g.spotLightShadows.needsUpdate=y,g.rectAreaLights.needsUpdate=y,g.hemisphereLights.needsUpdate=y}function Oo(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(g,y,O){const B=Me.get(g);B.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Me.get(g.texture).__webglTexture=y,Me.get(g.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,y){const O=Me.get(g);O.__webglFramebuffer=y,O.__useDefaultFramebuffer=y===void 0};const Bo=T.createFramebuffer();this.setRenderTarget=function(g,y=0,O=0){H=g,P=y,D=O;let B=!0,U=null,ee=!1,ce=!1;if(g){const he=Me.get(g);if(he.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(T.FRAMEBUFFER,null),B=!1;else if(he.__webglFramebuffer===void 0)He.setupRenderTarget(g);else if(he.__hasExternalTextures)He.rebindTextures(g,Me.get(g.texture).__webglTexture,Me.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const Ce=g.depthTexture;if(he.__boundDepthTexture!==Ce){if(Ce!==null&&Me.has(Ce)&&(g.width!==Ce.image.width||g.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(g)}}const Le=g.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ce=!0);const Ie=Me.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Ie[y])?U=Ie[y][O]:U=Ie[y],ee=!0):g.samples>0&&He.useMultisampledRTT(g)===!1?U=Me.get(g).__webglMultisampledFramebuffer:Array.isArray(Ie)?U=Ie[O]:U=Ie,L.copy(g.viewport),k.copy(g.scissor),q=g.scissorTest}else L.copy(xe).multiplyScalar(z).floor(),k.copy($e).multiplyScalar(z).floor(),q=Z;if(O!==0&&(U=Bo),Ee.bindFramebuffer(T.FRAMEBUFFER,U)&&B&&Ee.drawBuffers(g,U),Ee.viewport(L),Ee.scissor(k),Ee.setScissorTest(q),ee){const he=Me.get(g.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+y,he.__webglTexture,O)}else if(ce){const he=y;for(let Le=0;Le<g.textures.length;Le++){const Ie=Me.get(g.textures[Le]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Le,Ie.__webglTexture,O,he)}}else if(g!==null&&O!==0){const he=Me.get(g.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,he.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(g,y,O,B,U,ee,ce,ge=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Me.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he){Ee.bindFramebuffer(T.FRAMEBUFFER,he);try{const Le=g.textures[ge],Ie=Le.format,Ce=Le.type;if(!De.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=g.width-B&&O>=0&&O<=g.height-U&&(g.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+ge),T.readPixels(y,O,B,U,we.convert(Ie),we.convert(Ce),ee))}finally{const Le=H!==null?Me.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(T.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(g,y,O,B,U,ee,ce,ge=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Me.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he)if(y>=0&&y<=g.width-B&&O>=0&&O<=g.height-U){Ee.bindFramebuffer(T.FRAMEBUFFER,he);const Le=g.textures[ge],Ie=Le.format,Ce=Le.type;if(!De.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ze),T.bufferData(T.PIXEL_PACK_BUFFER,ee.byteLength,T.STREAM_READ),g.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+ge),T.readPixels(y,O,B,U,we.convert(Ie),we.convert(Ce),0);const ot=H!==null?Me.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(T.FRAMEBUFFER,ot);const vt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await zo(T,vt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ze),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ee),T.deleteBuffer(ze),T.deleteSync(vt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,y=null,O=0){const B=Math.pow(2,-O),U=Math.floor(g.image.width*B),ee=Math.floor(g.image.height*B),ce=y!==null?y.x:0,ge=y!==null?y.y:0;He.setTexture2D(g,0),T.copyTexSubImage2D(T.TEXTURE_2D,O,0,0,ce,ge,U,ee),Ee.unbindTexture()};const Go=T.createFramebuffer(),Ho=T.createFramebuffer();this.copyTextureToTexture=function(g,y,O=null,B=null,U=0,ee=null){ee===null&&(U!==0?(ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=U,U=0):ee=0);let ce,ge,he,Le,Ie,Ce,ze,ot,vt;const ct=g.isCompressedTexture?g.mipmaps[ee]:g.image;if(O!==null)ce=O.max.x-O.min.x,ge=O.max.y-O.min.y,he=O.isBox3?O.max.z-O.min.z:1,Le=O.min.x,Ie=O.min.y,Ce=O.isBox3?O.min.z:0;else{const $t=Math.pow(2,-U);ce=Math.floor(ct.width*$t),ge=Math.floor(ct.height*$t),g.isDataArrayTexture?he=ct.depth:g.isData3DTexture?he=Math.floor(ct.depth*$t):he=1,Le=0,Ie=0,Ce=0}B!==null?(ze=B.x,ot=B.y,vt=B.z):(ze=0,ot=0,vt=0);const st=we.convert(y.format),Pe=we.convert(y.type);let _t;y.isData3DTexture?(He.setTexture3D(y,0),_t=T.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(He.setTexture2DArray(y,0),_t=T.TEXTURE_2D_ARRAY):(He.setTexture2D(y,0),_t=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,y.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,y.unpackAlignment);const Ze=T.getParameter(T.UNPACK_ROW_LENGTH),kt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Wn=T.getParameter(T.UNPACK_SKIP_PIXELS),Vt=T.getParameter(T.UNPACK_SKIP_ROWS),ei=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ct.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ct.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Le),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ce);const gt=g.isDataArrayTexture||g.isData3DTexture,Kt=y.isDataArrayTexture||y.isData3DTexture;if(g.isDepthTexture){const $t=Me.get(g),It=Me.get(y),Ot=Me.get($t.__renderTarget),zi=Me.get(It.__renderTarget);Ee.bindFramebuffer(T.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let bn=0;bn<he;bn++)gt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Me.get(g).__webglTexture,U,Ce+bn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Me.get(y).__webglTexture,ee,vt+bn)),T.blitFramebuffer(Le,Ie,ce,ge,ze,ot,ce,ge,T.DEPTH_BUFFER_BIT,T.NEAREST);Ee.bindFramebuffer(T.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(U!==0||g.isRenderTargetTexture||Me.has(g)){const $t=Me.get(g),It=Me.get(y);Ee.bindFramebuffer(T.READ_FRAMEBUFFER,Go),Ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ho);for(let Ot=0;Ot<he;Ot++)gt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,$t.__webglTexture,U,Ce+Ot):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,$t.__webglTexture,U),Kt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,It.__webglTexture,ee,vt+Ot):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,It.__webglTexture,ee),U!==0?T.blitFramebuffer(Le,Ie,ce,ge,ze,ot,ce,ge,T.COLOR_BUFFER_BIT,T.NEAREST):Kt?T.copyTexSubImage3D(_t,ee,ze,ot,vt+Ot,Le,Ie,ce,ge):T.copyTexSubImage2D(_t,ee,ze,ot,Le,Ie,ce,ge);Ee.bindFramebuffer(T.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Kt?g.isDataTexture||g.isData3DTexture?T.texSubImage3D(_t,ee,ze,ot,vt,ce,ge,he,st,Pe,ct.data):y.isCompressedArrayTexture?T.compressedTexSubImage3D(_t,ee,ze,ot,vt,ce,ge,he,st,ct.data):T.texSubImage3D(_t,ee,ze,ot,vt,ce,ge,he,st,Pe,ct):g.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ee,ze,ot,ce,ge,st,Pe,ct.data):g.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ee,ze,ot,ct.width,ct.height,st,ct.data):T.texSubImage2D(T.TEXTURE_2D,ee,ze,ot,ce,ge,st,Pe,ct);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ze),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,kt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Wn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Vt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ei),ee===0&&y.generateMipmaps&&T.generateMipmap(_t),Ee.unbindTexture()},this.initRenderTarget=function(g){Me.get(g).__webglFramebuffer===void 0&&He.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?He.setTextureCube(g,0):g.isData3DTexture?He.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?He.setTexture2DArray(g,0):He.setTexture2D(g,0),Ee.unbindTexture()},this.resetState=function(){P=0,D=0,H=null,Ee.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return La}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Tt._getUnpackColorSpace()}}function Ju(){const e={haze:{value:new Ke(13217422)},zenith:{value:new Ke(7702931)},light:{value:new Ke(16769704)},sunDir:{value:new Ve(-.72,.24,-.64)},band:{value:0},cover:{value:.3},night:{value:0},time:{value:0}},n=new Mn({side:qt,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
float hash(vec2 p){return fract(sin(dot(p,vec2(123.4,79.7)))*43758.54);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 dir=normalize(v);float y=max(.0,dir.y);
vec3 sd=normalize(sunDir);float s=max(0.,dot(normalize(vec3(dir.x,max(dir.y,0.),dir.z)),sd));
vec3 sky=mix(haze,zenith,smoothstep(0.,.62,y));
float low=1.-smoothstep(0.,.38,y);
sky+=light*(.55*pow(s,5.)*low+.22*pow(s,32.));
float strip=exp(-pow((y-.035)/.05,2.));
sky=mix(sky,light,clamp(band*strip*(.4+.6*pow(s,1.5)),0.,1.));
float disc=smoothstep(.9994,.9998,s)*step(-.02,sd.y);
vec2 p=dir.xz/(y+.18)*1.8+vec2(time*.00008,0);
float clouds=noise(p)*.5+noise(p*2.1)*.27+noise(p*4.4)*.14+noise(p*8.6)*.08;
float edge=mix(.66,.36,cover);
float c=smoothstep(edge,edge+.26,clouds)*smoothstep(0.,.16,y)*mix(.85,1.,cover);
c*=1.-band*.85*(1.-smoothstep(.04,.2,y));
vec3 cloudCol=mix(haze*.78,zenith*.92+light*.12,smoothstep(.0,.6,y));
cloudCol=mix(cloudCol,light*.95,pow(s,3.)*.55*(1.-cover*.6));
vec3 col=mix(sky+light*disc*(1.-cover),cloudCol,c);
float star=step(.9965,hash(floor(dir.xz/(y+.05)*120.)))*night*smoothstep(.08,.3,y)*(1.-c);
col+=vec3(star*.8);
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}),t=new yt(new Qn(224,32,14),n);return t.renderOrder=-2,{g:t,uniforms:e}}function Ai(e,n=1){const t=new al().load(e);return t.colorSpace=zn,t.wrapS=t.wrapT=_i,t.repeat.set(n,n),t.anisotropy=4,t}function eh(e,n){const t=e.getAttribute("position"),i=e.getAttribute("normal"),r=new Float32Array(t.count*2);for(let a=0;a<t.count;a++){const o=Math.abs(i.getX(a)),s=Math.abs(i.getY(a)),f=Math.abs(i.getZ(a)),d=t.getX(a),p=t.getY(a),u=t.getZ(a);let c=d,_=p;s>.72?(c=d,_=u):o>f&&(c=u),r[a*2]=c/n,r[a*2+1]=_/n}e.setAttribute("uv",new Gn(r,2))}function th(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");let t=4611;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);n.lineCap="round";for(let a=0;a<14;a++){const o=a/14*Math.PI*2,s=46+i()*62,f=128+Math.cos(o)*s,d=128+Math.sin(o)*s;n.strokeStyle="#514631",n.lineWidth=2,n.beginPath(),n.moveTo(128,130),n.quadraticCurveTo(120+(f-128)*.44,120+(d-128)*.44,f,d),n.stroke();for(let p=0;p<20;p++){const u=.3+i()*.78,c=128+(f-128)*u+(i()-.5)*38,_=130+(d-130)*u+(i()-.5)*36;n.save(),n.translate(c,_),n.rotate(o+i()*2);const M=2.2+i()*4.6;n.fillStyle=["#b78338","#ba8943","#c79448","#977335","#c9a04e","#8f733b","#a66c36","#b48448"][Math.floor(i()*8)],n.beginPath(),n.moveTo(-M,0),n.quadraticCurveTo(0,-M*.8,M*.9,0),n.quadraticCurveTo(-M*.2,M*.65,-M,0),n.fill(),n.restore()}}const r=new gi(e);return r.colorSpace=zn,r}function Uo(){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),t=n.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(22,28,21,.58)"),t.addColorStop(.58,"rgba(21,27,22,.31)"),t.addColorStop(1,"rgba(20,25,20,0)"),n.fillStyle=t,n.fillRect(0,0,64,64),new gi(e)}function nh(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,f=new xn;let d=0;for(let p=0;p<e.length;++p){const u=e[p];let c=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in u.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.attributes[_]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in u.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;o[_]===void 0&&(o[_]=[]),o[_].push(u.morphAttributes[_])}if(n){let _;if(t)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;f.addGroup(d,_,p),d+=_}}if(t){let p=0;const u=[];for(let c=0;c<e.length;++c){const _=e[c].index;for(let M=0;M<_.count;++M)u.push(_.getX(M)+p);p+=e[c].attributes.position.count}f.setIndex(u)}for(const p in a){const u=Vr(a[p]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;f.setAttribute(p,u)}for(const p in o){const u=o[p][0].length;if(u===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[p]=[];for(let c=0;c<u;++c){const _=[];for(let x=0;x<o[p].length;++x)_.push(o[p][x][c]);const M=Vr(_);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;f.morphAttributes[p].push(M)}}return f}function Vr(e){let n,t,i,r=-1,a=0;for(let d=0;d<e.length;++d){const p=e[d];if(n===void 0&&(n=p.array.constructor),n!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*t}const o=new n(a),s=new Gn(o,t,i);let f=0;for(let d=0;d<e.length;++d){const p=e[d];if(p.isInterleavedBufferAttribute){const u=f/t;for(let c=0,_=p.count;c<_;c++)for(let M=0;M<t;M++){const x=p.getComponent(c,M);s.setComponent(c+u,M,x)}}else o.set(p.array,f);f+=p.count*t}return r!==void 0&&(s.gpuType=r),s}const ih=[9589052,9455152,8404784,10377021,6964280],qe=4798509,bt=5783344,yi=4806746,Lt=9602677,zt=12819542;let Li=3149;function ah(e=3149){Li=e}function Ye(){return Li=Math.imul(Li,1664525)+1013904223>>>0,Li/4294967296}function zr(e){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#ccc4b9",t.fillRect(0,0,256,256);for(let r=0;r<256;r+=16)for(let a=-32;a<256;a+=32){const o=a+(r%32?16:0),s=Math.floor(152+Ye()*58);t.fillStyle="rgb("+s+","+(s-4)+","+(s-11)+")",t.beginPath(),t.roundRect(o+1,r+1,30,14,e==="roof"?2:5),t.fill(),t.fillStyle="rgba(255,244,218,.26)",t.fillRect(o+4,r+2,23,1)}for(let r=0;r<6200;r++)t.fillStyle=Ye()>.5?"#ffffff10":"#39291f0e",t.fillRect(Ye()*256,Ye()*256,2,1);const i=new gi(n);return i.wrapS=i.wrapT=_i,i.colorSpace=zn,i}class cn{constructor(n,t=!1){this.spatial=t,this.mats=n}group=new Qt;batches=new Map;lanterns=[];mats;add(n,t,i,r,a,o=0,s=0,f=0,d="plain"){const p=new wt().compose(new Ve(t,i,r),new jn().setFromEuler(new Oe(o,s,f)),new Ve(1,1,1));n.applyMatrix4(p),d==="plain"&&[qe,bt,8675391,8477499,8547148,7753780,9005643,7361080].includes(a)&&(d="wood"),d==="plain"&&[12819312,11894879,13287584,9597534,12101766,Lt].includes(a)&&(d="plaster"),["wood","plaster","roof"].includes(d)&&eh(n,d==="wood"?1.45:d==="roof"?3.1:4.7);let u=new Ke(a);d==="roof"&&u.lerp(new Ke(16777215),.7),d==="wood"&&u.lerp(new Ke(16777215),.59),d==="plaster"&&u.lerp(new Ke(16777215),.27);const c=n.getAttribute("position"),_=[];for(let l=0;l<c.count;l++){const A=.96+.04*Math.sin(c.getY(l)*3+t);_.push(u.r*A,u.g*A,u.b*A)}n.setAttribute("color",new jt(_,3)),n.getAttribute("uv")||n.setAttribute("uv",new jt(new Float32Array(c.count*2),2));const M=n.index?n.toNonIndexed():n;M!==n&&n.dispose();const x=this.spatial?d+":"+Math.floor(t/32)+":"+Math.floor(r/32):d,h=this.batches.get(x)||[];h.push(M),this.batches.set(x,h)}box(n,t,i,r,a,o,s,f=0,d=0,p=0,u="plain"){this.add(new fi(r,a,o),n,t,i,s,f,d,p,u)}cyl(n,t,i,r,a,o,s,f=10,d=0,p=0){this.add(new wo(r,a,o,f),n,t,i,s,p,0,d)}beam(n,t,i,r=qe){const a=new Ve(...n),o=new Ve(...t).sub(a),s=new fi(i,o.length(),i);s.applyQuaternion(new jn().setFromUnitVectors(new Ve(0,1,0),o.clone().normalize())),a.addScaledVector(o,.5),this.add(s,a.x,a.y,a.z,r)}done(){for(const[n,t]of this.batches){const i=new yt(nh(t),this.mats[n.split(":")[0]]);t.forEach(r=>r.dispose()),i.castShadow=n!=="ground",i.receiveShadow=!0,this.group.add(i)}return this.batches.clear(),this.group}}function rh(e,n,t,i,r,a,o,s){const f=new xn,d=[];function p(C,b,I){d.push(...C,...b,...I)}const u=[-i/2,0,-r/2],c=[i/2,0,-r/2],_=[0,o,-r/2],M=[-i/2,0,r/2],x=[i/2,0,r/2],h=[0,o,r/2];p(u,_,c),p(M,x,h),f.setAttribute("position",new jt(d,3)),f.computeVertexNormals(),e.add(f,n,a,t,s);const l=Math.atan2(o,i/2),A=Math.hypot(i/2,o);for(const C of[-1,1])e.box(n+C*i/4,a+o/2,t,A+.7,.22,r+1,ih[Math.floor(Ye()*5)],0,0,-l*C,"roof");e.box(n,a+o+.08,t,.27,.25,r+1,6897456)}function Wr(e,n,t,i,r,a){e.box(n,t,i,.17,1.52,1.1,bt),e.box(n+r*.1,t,i,.12,1.25,.84,a?15182423:4808801,0,0,0,a?"light":"plain"),e.box(n+r*.18,t,i,.09,.11,1.08,qe),e.box(n+r*.18,t,i,.09,1.4,.08,qe),e.box(n+r*.13,t-.78,i,.35,.13,1.32,bt);for(const o of[-1,1])e.box(n,t,i+o*.69,.13,1.4,.25,4743514)}function En(e,n,t,i=0){e.cyl(n,i+.58,t,.43,.48,1.05,8477499,11);for(const r of[.22,.88])e.cyl(n,i+r,t,.485,.485,.07,4276800,11)}function ga(e,n,t,i=2,r=1){e.box(n,1,t,i,.16,r,8675391);for(const a of[-1,1])for(const o of[-1,1])e.box(n+a*(i/2-.14),.48,t+o*(r/2-.12),.15,.96,.15,qe)}function hi(e,n,t,i){e.lanterns.push([n,t,i]),e.box(n,t+.4,i,.51,.12,.48,4144179),e.box(n,t,i,.34,.65,.34,16763761,0,0,0,"light"),e.box(n,t-.36,i,.45,.12,.46,qe);for(const r of[-1,1])for(const a of[-1,1])e.box(n+r*.17,t,i+a*.17,.045,.69,.045,qe)}function oh(e,n,t,i,r){e.beam([n,t+.75,i],[n,t+.75,i+.92],.14),e.box(n,t,i+.7,.12,1.03,1.06,[4742741,7487025,4281942][r%3]),e.cyl(n+.09,t,i+.7,.29,.29,.08,zt,r%2?8:4,Math.PI/2),e.cyl(n-.09,t,i+.7,.21,.21,.08,zt,6,Math.PI/2)}function Xr(e,n,t){const{x:i,z:r,door:a}=n,o=9,s=n.id==="cathedral"?18:10+t%3,f=n.id==="cathedral"?13:5.7+t%3,d=n.id==="cathedral"?6:4.2+t%3*.55,p=n.colour;e.box(i,.45,r,o+.25,.9,s+.2,Lt),e.box(i,f/2+.5,r,o,f-1,s,p),e.box(i,f*.72,r,o+.35,f*.51,s+.35,p),rh(e,i,r,o+.3,s+.4,f,d,p);for(const c of[-1,1]){const _=i+c*(o/2+.22);for(let M=-s/2;M<=s/2+.2;M+=s/4)e.box(_,f/2,r+M,.2,f,.17,qe),M<s/2&&e.beam([_,f*.52,r+M],[_,f-.18,r+M+s/4],.17);for(const M of[1,f*.49,f-.2])e.box(_,M,r,.18,.21,s+.4,qe);for(const M of[-s*.3,0,s*.3])Wr(e,_,f*.72,r+M,c,(t+M)%2<1);for(const M of[-s*.32,s*.32])Wr(e,_,2.1,r+M,c,!1)}for(const c of[r-s/2-.18,r+s/2+.18]){for(const _ of[f*.5,f])e.box(i,_,c,o+.3,.2,.17,qe);for(const _ of[-3,-1.5,0,1.5,3]){const M=d*(1-Math.abs(_)/(o/2));e.box(i+_,f+M/2,c,.17,M+.08,.16,qe)}e.box(i,f+1.4,c,.98,1.15,.22,3753028)}const u=i+a*4.78;e.box(u,1.4,r,.22,2.8,1.65,4274479);for(let c=0;c<5;c++)e.box(u+a*.14,1.36,r-.6+c*.3,.13,2.56,.265,7753780);for(const c of[.67,2.03])e.box(u+a*.25,c,r,.08,.105,1.48,3685431);e.box(u+a*.34,1.32,r+.45,.15,.13,.16,zt),e.box(u+a*.4,.12,r,1.1,.24,2.3,Lt),hi(e,u+a*.4,2.75,r+1.35),oh(e,u+a*.65,3.8,r-1.6,t),En(e,u+a*.72,r+s*.35),e.box(i+2,f+d*.8,r-2,.94,3.6,.89,9924180),e.box(i+2,f+d*.8+1.8,r-2,1.13,.25,1.05,7361859);for(const c of[-1,1]){const _=r+c*(s/2+.24);e.box(i,f+1.4,_+c*.04,.76,1.01,.12,9858880,0,0,0,"light"),e.box(i,f+1.4,_+c*.13,.09,1.14,.11,qe),e.box(i,f+1.36,_+c*.11,.95,.095,.13,qe);for(const M of[-2.45,2.45])e.box(i+M,f*.7,_,1.14,1.4,.15,bt),e.box(i+M,f*.7,_+c*.095,.88,1.13,.09,6781043),e.box(i+M,f*.7,_+c*.17,.08,1.2,.1,qe),e.box(i+M,f*.7,_+c*.17,.9,.09,.1,qe)}if(["inn","hall","guild","apothecary"].includes(n.id)){const c=i+a*6;for(const _ of[-3.6,0,3.6])e.box(c,.18,r+_,.6,.35,.6,Lt),e.box(c,1.75,r+_,.24,3.1,.24,bt),e.beam([c,2.65,r+_],[c,3.4,r+_+.65],.13);e.box(c-a*.7,3.55,r,2.5,.18,8.2,n.id==="inn"?9324082:yi,0,0,-a*.15),e.box(c,3.28,r,.19,.23,8,qe)}if(n.id==="inn")for(const c of[-2.7,2.5])hi(e,i+a*6.2,2.65,r+c),e.box(i+a*6.2,2.65,r+c,.42,.55,.42,12209970,0,0,0,"light");if((n.id==="bakery"||n.id==="bath")&&(e.cyl(i+2,f+d-.2,r+2,.65,.83,3.6,9990999,9),e.cyl(i+2,f+d+1.6,r+2,.82,.78,.28,bt,9)),["scribe","weaver","lodgings","widow"].includes(n.id)){const c=i+a*4.85;for(const _ of[-2.5,2.5])e.beam([c,3.2,r+_],[c+a*1.1,4.14,r+_],.18);e.box(c+a*.5,4.05,r,1.4,.2,6.1,qe),e.box(c+a*1.14,4.73,r,.12,.14,6,bt);for(let _=-2.8;_<3;_+=.66)e.box(c+a*1.14,4.42,r+_,.095,.65,.095,bt)}if(n.id==="cathedral")for(const c of[-3.6,3.6])e.box(i+c,9,r+8,4.2,18,4.2,11246976),e.box(i+c,17,r+8,4.7,.45,4.7,yi),e.cyl(i+c,22.4,r+8,.01,3.3,10.7,yi,4),e.beam([i+c,27,r+8],[i+c,29,r+8],.12,zt),e.beam([i+c-.5,28.5,r+8],[i+c+.5,28.5,r+8],.12,zt),e.box(i+c,15,r+10.1,.9,2.1,.15,4278081)}function Yr(e,n,t,i){const r=Math.abs(n)>43;e.cyl(n,i*.34,t,.08,i*.046,i*.68,6705986,7);for(let a=0;a<(r?5:12);a++){const o=a*2.39,s=i*(.12+Ye()*.23),f=n+Math.cos(o)*s,d=t+Math.sin(o)*s,p=i*(.57+Ye()*.35);e.beam([n,i*.36,t],[f,p,d],r?.09:.12,6705986);for(let u=0;u<(r?3:7);u++){const c=i*(.3+Ye()*.23);e.add(new Vn(c,c),f+(Ye()-.5)*.8,p+i*.035+(Ye()-.5)*.7,d+(Ye()-.5)*.8,16116682,(Ye()-.5)*1.8,Ye()*Math.PI,(Ye()-.5)*.7,"foliage")}}}function sh(e,n,t){const i=t.clone();i.wrapS=i.wrapT=_i,i.repeat.set(82,92);const r=new yt(new Vn(185,210),new tn({color:12762544,map:i,roughness:.72}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,n.add(r);const a=new Ui({map:Uo(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(const o of rn){const s=new yt(new Vn(19,22),a);s.rotation.x=-Math.PI/2,s.position.set(o.x+.6,.029,o.z+1),n.add(s)}for(let o=0;o<17;o++){const s=-140+o*18,f=6+Ye()*16,d=new Fi(1,2);d.scale(27,f,17),e.add(d,s,0,-103-Ye()*19,8491136)}for(const o of rn)Xr(e,o,rn.indexOf(o));for(let o=0;o<26;o++){let s=o%2?-72:70,f=-78+Math.floor(o/2)*13;Xr(e,{...rn[o%18],x:s,z:f,id:"outer",door:s<0?1:-1},o)}for(let o=0;o<15;o++){const s=-87+o*12;e.box(s,3,-90,12,6,2.5,Lt);for(let f=0;f<5;f++)e.box(s-5+f*2.4,6.45,-90,1.3,1,2.6,Lt)}for(const o of[-1,1])e.cyl(o*6,5,75,3,3.7,10,Lt,10),e.cyl(o*6,12.5,75,.05,4,5.5,yi,10),e.box(o*35,3.5,76,54,7,2.6,Lt);e.box(0,8.2,75,10,2.8,3.4,Lt),e.box(-35,-.02,0,9,.07,198,3235170);for(let o=0;o<330;o++)e.box(-39+Ye()*8,.022,-90+Ye()*180,.1+Ye()*2,.014,.035,8886929);for(const o of[-3,44,-58]){for(let s=0;s<22;s++)e.box(-41+s*.55,.26+Math.sin(s/21*Math.PI)*.32,o,.54,.33,5.2,8547148);for(const s of[-1,1]){e.beam([-41,1.3,o+s*2.4],[-29,1.3,o+s*2.4],.15);for(let f=0;f<5;f++)e.box(-41+f*3,.84,o+s*2.4,.18,1.6,.18,qe)}}for(let o=0;o<6;o++){const s=o<3?-8:7,f=-12+o%3*10;e.box(s,.86,f,3.8,.18,2,8873536);for(const d of[-1,1])for(const p of[-1,1])e.box(s+d*1.82,1.55,f+p*.88,.12,3,.12,qe);for(let d=0;d<7;d++)e.box(s-1.72+d*.57,3.1,f,.59,.09,2.8,d%2?11969665:[7889747,9525824,6519665][o%3],.09);for(let d=0;d<8;d++)e.cyl(s-1.45+d*.42,1.12,f,.13,.17,.28,[10714675,9922114,8210488][d%3],8)}for(let o=0;o<12;o++){const s=-68+o*11,f=o%2?6.2:-6.2;e.beam([f,0,s],[f,4.2,s],.17),e.beam([f,4,s],[f+.8,4,s],.14),hi(e,f+.7,3.5,s)}for(let o=0;o<100;o++){const s=(Ye()>.5?1:-1)*(55+Ye()*45),f=-93+Ye()*168;Yr(e,s,f,3+Ye()*4)}for(let o=0;o<23;o++){const s=-31+Ye()*11,f=-82+Ye()*11;e.box(s,.53,f,.48,.97,.22,Lt,0,Ye()*.4),e.cyl(s,1.04,f,.25,.25,.22,Lt,8,Math.PI/2,Math.PI/2)}for(const[o,s,f]of[[-5.8,58,5.1],[9,52,6],[-8,31,5.8],[11,8,4.7],[-19,-10,6],[9,-44,5.3],[-34,-70,5.7],[29,60,4.8],[-18,56,4.3]])Yr(e,o,s,f);for(let o=0;o<165;o++){const s=Ye()*55-22,f=Ye()*135-69;Math.abs(s)<4&&Ye()>.22||e.add(new rl(.039+Ye()*.061,5),s,.022,f,[12618827,8546621,11497529][o%3],-Math.PI/2,0,Ye()*6)}for(const o of[54,33,-26]){ga(e,-5.3,o,1.85,.86);for(let f=0;f<3;f++)e.cyl(-5.3-.6+f*.49,1.21,o,.17,.22,.35,9989189,10);En(e,-5.3+1.5,o+.4),e.box(-5.3,.26,o+1.8,2.4,.51,.46,bt)}}function lh(e,n){const t=new cn(n),i=5,r=5;for(let a=0;a<15;a++)t.box(-4.75+a*.68,-.08,0,.66,.15,10,9005643);for(const a of[-1,1]){t.box(a*i,2.2,0,.25,4.4,10,e.colour),t.box(0,2.2,a*r,10,4.4,.25,e.colour);for(let o=-4;o<=4;o+=2)t.box(a*4.82,2.2,o,.24,4.4,.18,bt),t.box(o,2.2,a*4.82,.18,4.4,.24,bt)}t.box(0,4.48,0,10,.2,10,qe);for(let a=-4;a<=4;a+=2)t.box(a,4.25,0,.27,.31,10,qe);ga(t,0,-2.6,3.5,1.4),ga(t,2.9,.8,1.7,.8),t.box(0,2.4,-4.8,2.2,2,.1,12433056,0,0,0,"light");for(const a of[-1,0,1])t.box(a,2.4,-4.7,.12,2.1,.12,bt);if(t.box(0,2.4,-4.69,2.15,.12,.1,bt),t.box(-3.1,.55,-1,1.7,.16,.58,bt),t.box(-3.1,.27,-1,.85,.53,.35,qe),hi(t,-1.5,1.55,-2.7),En(t,3.8,3.5),En(t,3.8,2.4),t.box(0,1.43,4.78,1.65,2.8,.17,bt),e.kind==="cloth"||e.kind==="bath")t.box(-2.6,1.77,-2.8,.075,2.85,3.1,11971208),t.cyl(.55,1.2,-2.65,.43,.26,.23,10853497,14);else if(["desk","keys","weights"].includes(e.kind)){for(let a=0;a<6;a++)t.box(-.8+a*.27,1.12+a%2*.04,-2.6,.54,.065,.72,a%2?13943190:9136709,0,a*.16);t.cyl(.96,1.23,-2.8,.12,.15,.3,4341297,9)}else if(e.kind==="wheel"||e.kind==="barrels")for(let a=0;a<4;a++)En(t,-3.9,-3+a*1.3),t.cyl(.6,1.16,-2.5,.4,.4,.12,Lt,16);else for(let a=0;a<9;a++){const o=.22+a%3*.1;t.cyl(-1.25+a*.31,1.1+o/2,-2.55,.105,.17,o,[8413499,10252360,5467746][a%3],9)}if(e.kind==="oven"){t.add(new Qn(1.15,14,9,0,Math.PI*2,0,Math.PI/2),-2.55,1.08,-3.3,9859405),t.box(-2.55,.61,-3.3,2.45,1.2,2.3,Lt),t.box(-2.55,.89,-2.14,.95,.61,.09,5849906);for(let a=0;a<4;a++){const o=new Fi(.26,1);o.scale(1.19,.71,.9),t.add(o,-.9+a*.63,1.25,-2.5,11633737)}}if(e.kind==="bell"){t.cyl(-2.8,2.23,-2,.2,.65,.75,9797967,14),t.box(-2.8,2.85,-2,2.1,.2,.24,qe);for(const a of[-1,1])t.box(-2.8+a*.86,1.36,-2,.2,2.72,.2,qe);t.cyl(-1.6,2.1,-2,.03,.03,2.35,9335117,7)}if(e.kind==="jars")for(let a=0;a<3;a++){t.box(3.9,1.3+a*.76,-2,1.4,.12,4.1,qe);for(let o=0;o<6;o++)t.cyl(3.73,1.59+a*.76,-3.45+o*.54,.125,.195,.45,[7831126,9926468,7693133][(o+a)%3],10),t.cyl(3.73,1.84+a*.76,-3.45+o*.54,.1,.11,.08,11639918,8)}if(e.kind==="bath"&&(t.cyl(-2.7,.58,1.2,1.08,.88,1.12,9005643,16),t.cyl(-2.7,1.15,1.2,.95,.95,.02,6850430,16),t.box(-1.2,1.2,1.1,.09,2.4,3.6,12825751)),e.kind==="weights"){t.box(0,1.94,-2.6,.1,1.64,.1,zt),t.box(0,2.65,-2.6,2.05,.07,.07,zt);for(const a of[-1,1])t.beam([a*.94,2.65,-2.6],[a*.94-.29,1.82,-2.6],.027,zt),t.beam([a*.94,2.65,-2.6],[a*.94+.29,1.82,-2.6],.027,zt),t.cyl(a*.94,1.8,-2.6,.33,.13,.09,zt,12)}if(e.kind==="keys")for(let a=0;a<7;a++){const o=new Ao(.09,.025,5,10);t.add(o,-1.7+a*.44,2.05,-4.76,zt),t.box(-1.7+a*.44,1.88,-4.74,.043,.19,.035,zt),t.box(-1.66+a*.44,1.8,-4.74,.1,.04,.034,zt)}if(e.id==="weaver"){t.box(-2.6,1.24,-1.6,2.45,.12,2.4,qe);for(let a=0;a<20;a++)t.beam([-3.65+a*.11,1.39,-.52],[-3.65+a*.11,2.43,-2.65],.03,a%3?7506567:11770486);t.box(-2.6,2.48,-2.65,2.65,.17,.18,bt)}if(e.id==="carver"||e.id==="cooper"){for(let a=0;a<6;a++)t.box(-3.3,1.26,-3.55+a*.27,.17,2.7,.13,9005643,.08,a*.09,.24);for(let a=0;a<4;a++)t.box(-.92+a*.36,1.18,-2.7,.075,.09,.65,8225137)}if((e.id==="lodgings"||e.id==="widow"||e.id==="inn")&&(t.box(-3,.5,1.5,1.64,.8,2.93,qe),t.box(-3,1,1.5,1.6,.25,2.82,11509375),t.box(-3,1.15,2.45,1.45,.21,.56,12958884),t.box(-3,1.16,.93,1.65,.12,1.67,7759962)),e.id==="mortuary"){t.box(.3,.85,-.2,1.1,.15,2.6,qe);const a=new Qn(1,14,9);a.scale(.45,.27,1.15),t.add(a,.3,1,-.2,12630173)}return t}function ch(e,n){return Math.abs(e)>64||n>72||n<-85||e>-40&&e<-30&&[-3,44,-58].every(t=>Math.abs(n-t)>2.35)?!0:rn.some(t=>Math.abs(t.x-e)<4.98&&Math.abs(t.z-n)<(t.id==="cathedral"?9.5:5.6+rn.indexOf(t)%3/2))}function fh(e){return{x:4.45,z:4.45}}const pt=(e,n,t)=>{const i=(a,o)=>a>>o&255,r=a=>Math.round(i(e,a)*(1-t)+i(n,a)*t);return r(16)<<16|r(8)<<8|r(0)},dh={river:1521728,slate:4354155,tile:11289898,ochre:14915142,flame:16110228},en=6181446,{river:hn,slate:ni,tile:pn,ochre:Rn,flame:Cn}=dh,an={river:pt(hn,en,.15),ink:pt(hn,en,.5),charcoal:pt(hn,3025704,.6),slate:pt(ni,en,.15),sage:pt(ni,Cn,.33),teal:pt(ni,hn,.45),moss:pt(pt(ni,Rn,.42),en,.35),olive:pt(Rn,hn,.55),tile:pt(pn,en,.12),brick:pt(pn,en,.38),madder:pt(pn,hn,.28),wine:pt(pn,hn,.52),rust:pt(pn,Rn,.38),ochre:pt(Rn,en,.22),mustard:pt(Rn,en,.42),amber:pt(Rn,pn,.25),flame:pt(Cn,Rn,.18),linen:pt(Cn,12168600,.48),oat:pt(Cn,ni,.28),peach:pt(Cn,pn,.32),umber:pt(en,pn,.22),dun:pt(en,Cn,.38),ash:pt(hn,Cn,.42),leather:7031346},F=an,Qe=[14857623,14132099,13012331,11893337,15319971,10907470],je={black:2827553,brown:5126699,chestnut:7226409,blond:13212242,red:11686698,grey:10130827,white:14472907,ashen:8221800},Gt={brown:4863014,grey:6122094,blue:5205894,green:5991237},Je=e=>({gap:18,eye:1,brow:0,browW:1,lines:.1,freckles:0,beard:"none",cheeks:.25,mouth:1,smile:0,iris:Gt.brown,round:0,...e}),et=e=>({tall:1,wide:1,stoop:0,...e}),qr=[et({sex:"f",age:2,skin:Qe[1],hair:je.brown,hairStyle:"short",headwear:"coif",hat:F.linen,garment:"dress",main:F.brick,second:F.linen,apron:F.linen,legs:F.brick,prop:"linen",work:"fold",tall:1.02,face:Je({gap:17,brow:-.35,browW:1.1,lines:.65,cheeks:.15,mouth:.9,smile:-.3,iris:Gt.grey})}),et({sex:"f",age:2,skin:Qe[1],hair:je.grey,hairStyle:"braid",headwear:"kerchief",hat:F.charcoal,garment:"dress",main:F.ink,second:F.leather,sleeve:F.linen,rolled:!0,legs:F.ink,dust:!0,prop:"sack",work:"scoop",wide:1.12,face:Je({gap:19,brow:-.1,browW:1.2,lines:.55,cheeks:.35,smile:.2,round:.4,iris:Gt.grey})}),et({sex:"m",age:0,skin:Qe[0],hair:je.blond,hairStyle:"curly",headwear:"bare",hat:F.madder,garment:"cloak",main:F.madder,second:F.leather,under:F.linen,cowl:!0,legs:F.ink,prop:"ledger",work:"write",tall:1.04,wide:.94,face:Je({gap:17,brow:.35,lines:.05,beard:"stubble",cheeks:.2,mouth:.9,smile:-.15,iris:Gt.blue})}),et({sex:"f",age:3,skin:Qe[4],hair:je.white,hairStyle:"curly",headwear:"kerchief",hat:F.mustard,garment:"dress",main:F.umber,second:F.linen,apron:F.peach,legs:F.umber,prop:"jug",work:"wipe",tall:.95,wide:1.18,face:Je({gap:19,eye:.85,brow:.2,lines:.6,cheeks:.85,mouth:1.1,smile:.8,round:1})}),et({sex:"m",age:3,skin:Qe[2],hair:je.white,hairStyle:"short",headwear:"hood",hat:F.moss,garment:"coat",main:F.moss,second:F.umber,legs:F.umber,prop:"lantern",work:"lamp",tall:.98,wide:.92,stoop:.6,face:Je({gap:18,eye:.9,brow:.25,lines:.95,beard:"full",cheeks:.3,smile:.35,iris:Gt.grey})}),et({sex:"f",age:0,skin:Qe[4],hair:je.red,hairStyle:"curly",headwear:"bare",hat:F.teal,garment:"cloak",main:F.teal,second:F.leather,under:F.oat,short:!0,cowl:!0,legs:F.umber,prop:"satchel",work:"carry",face:Je({gap:18,brow:.1,lines:0,freckles:1,cheeks:.35,smile:.7,iris:Gt.green})}),et({sex:"f",age:1,skin:Qe[0],hair:je.chestnut,hairStyle:"bun",headwear:"cap",hat:F.linen,garment:"dress",main:F.sage,second:F.leather,apron:F.linen,legs:F.sage,prop:"mortar",work:"grind",tall:1.03,wide:.92,face:Je({gap:16,eye:1.05,brow:.05,lines:.15,cheeks:.15,mouth:.85,iris:Gt.green})}),et({sex:"f",age:1,skin:Qe[2],hair:je.brown,hairStyle:"long",headwear:"kerchief",hat:F.peach,garment:"dress",main:F.slate,second:F.leather,apron:F.oat,rolled:!0,legs:F.slate,prop:"bucket",work:"scrub",wide:1.06,face:Je({gap:19,brow:.1,lines:.2,cheeks:.55,smile:.3,round:.3})}),et({sex:"m",age:2,skin:Qe[3],hair:je.ashen,hairStyle:"short",headwear:"cap",hat:F.umber,garment:"tunic",main:F.rust,second:F.leather,apron:F.leather,rolled:!0,legs:F.ink,prop:"hoop",work:"hammer",tall:.97,wide:1.18,face:Je({gap:19,brow:-.2,browW:1.4,lines:.5,beard:"moustache",cheeks:.4,mouth:1.1,round:.3})}),et({sex:"f",age:1,skin:Qe[1],hair:je.chestnut,hairStyle:"bun",headwear:"kerchief",hat:F.linen,garment:"dress",main:F.amber,second:F.leather,apron:F.linen,rolled:!0,legs:F.amber,dust:!0,prop:"peel",work:"peel",wide:1.08,face:Je({gap:18,brow:.15,lines:.2,cheeks:.6,smile:.4,round:.4})}),et({sex:"f",age:0,skin:Qe[0],hair:je.brown,hairStyle:"long",headwear:"bare",hat:F.river,garment:"dress",main:F.river,second:F.leather,apron:F.sage,legs:F.river,prop:"shuttle",work:"weave",tall:.98,wide:.9,face:Je({gap:17,eye:1.1,brow:.2,lines:0,cheeks:.3,mouth:.85,iris:Gt.blue})}),et({sex:"m",age:2,skin:Qe[2],hair:je.brown,hairStyle:"short",headwear:"hat",hat:F.ink,garment:"coat",main:F.dun,second:F.leather,legs:F.ink,prop:"loaves",work:"give",tall:1.04,wide:1.06,face:Je({gap:18,brow:-.05,lines:.4,beard:"full",cheeks:.25})}),et({sex:"m",age:1,skin:Qe[4],hair:je.black,hairStyle:"short",headwear:"cap",hat:F.ink,garment:"coat",main:F.ash,second:F.ink,legs:F.ink,prop:"board",work:"write",tall:1.05,wide:.86,face:Je({gap:16,eye:.9,brow:.3,lines:.2,cheeks:.1,mouth:.8,smile:.1,iris:Gt.grey})}),et({sex:"f",age:2,skin:Qe[3],hair:je.black,hairStyle:"bun",headwear:"coif",hat:F.oat,garment:"coat",main:F.slate,second:F.ochre,legs:F.ink,prop:"scales",work:"weigh",tall:1.02,face:Je({gap:17,brow:-.25,lines:.4,cheeks:.2,mouth:.9,smile:-.1})}),et({sex:"f",age:2,skin:Qe[0],hair:je.ashen,hairStyle:"bun",headwear:"kerchief",hat:F.sage,garment:"cloak",main:F.wine,under:F.oat,second:F.leather,apron:F.oat,legs:F.wine,prop:"tape",work:"sew",tall:.96,wide:.95,face:Je({gap:17,eye:.95,brow:.3,lines:.5,cheeks:.3,smile:.15,iris:Gt.blue})}),et({sex:"m",age:2,skin:Qe[3],hair:je.ashen,hairStyle:"long",headwear:"hat",hat:F.dun,garment:"tunic",main:F.river,second:F.leather,legs:F.umber,rolled:!0,prop:"pole",work:"pole",tall:1.06,wide:1.05,face:Je({gap:19,brow:-.1,browW:1.3,lines:.6,beard:"full",cheeks:.45})}),et({sex:"m",age:1,skin:Qe[2],hair:je.chestnut,hairStyle:"crop",headwear:"bare",hat:F.ochre,garment:"tunic",main:F.ochre,second:F.leather,apron:F.leather,rolled:!0,legs:F.umber,prop:"saw",work:"saw",tall:1.03,wide:1.1,face:Je({gap:18,brow:0,browW:1.2,lines:.15,beard:"stubble",cheeks:.3})}),et({sex:"f",age:2,skin:Qe[1],hair:je.grey,hairStyle:"short",headwear:"hood",hat:F.river,garment:"cloak",main:F.river,second:F.ochre,under:F.slate,legs:F.ink,prop:"keys",work:"keys",tall:1.04,face:Je({gap:18,brow:-.3,lines:.45,cheeks:.35,smile:-.1,iris:Gt.grey})}),et({sex:"f",age:3,skin:Qe[4],hair:je.white,hairStyle:"bun",headwear:"cap",hat:F.linen,garment:"dress",main:F.madder,second:F.leather,apron:F.oat,legs:F.madder,prop:"broom",work:"sweep",tall:.94,face:Je({gap:17,eye:.85,brow:-.2,lines:.85,cheeks:.4,mouth:.8,smile:-.2})}),et({sex:"m",age:1,skin:Qe[1],hair:je.chestnut,hairStyle:"long",headwear:"hat",hat:F.tile,garment:"tunic",main:F.peach,second:F.tile,legs:F.tile,prop:"fiddle",work:"fiddle",wide:.92,face:Je({gap:18,brow:.3,lines:.15,beard:"moustache",cheeks:.35,smile:.5})}),et({sex:"f",age:1,skin:Qe[2],hair:je.black,hairStyle:"braid",headwear:"kerchief",hat:F.tile,garment:"dress",main:F.oat,second:F.leather,apron:F.teal,legs:F.oat,prop:"bolt",work:"show",face:Je({gap:18,eye:1.05,brow:.1,lines:.1,cheeks:.45,smile:.4})}),et({sex:"m",age:2,skin:Qe[3],hair:je.brown,hairStyle:"short",headwear:"cap",hat:F.tile,garment:"coat",main:F.umber,second:F.mustard,legs:F.ink,prop:"whip",work:"whip",wide:1.08,face:Je({gap:19,brow:-.15,lines:.45,beard:"stubble",cheeks:.5})}),et({sex:"f",age:1,skin:Qe[1],hair:je.black,hairStyle:"bun",headwear:"kerchief",hat:F.flame,garment:"dress",main:F.rust,second:F.leather,apron:F.flame,legs:F.rust,prop:"candles",work:"dip",tall:.99,face:Je({gap:17,eye:1.05,brow:.05,lines:.15,cheeks:.4,smile:.25})}),et({sex:"m",age:0,skin:Qe[0],hair:je.blond,hairStyle:"crop",headwear:"bare",hat:F.sage,garment:"tunic",main:F.sage,second:F.leather,legs:F.ink,prop:"rope",work:"twist",tall:1.05,wide:.95,face:Je({gap:18,brow:.15,lines:0,cheeks:.35,smile:.2,iris:Gt.blue})}),et({sex:"f",age:2,skin:Qe[0],hair:je.chestnut,hairStyle:"bun",headwear:"hat",hat:F.charcoal,garment:"coat",main:F.river,second:F.flame,legs:F.ink,prop:"scroll",work:"write",tall:.98,wide:.95,face:Je({gap:17,brow:.25,lines:.35,cheeks:.25,mouth:.9})}),et({sex:"m",age:2,skin:Qe[2],hair:je.black,hairStyle:"short",headwear:"hood",hat:F.charcoal,garment:"tunic",main:F.ink,second:F.leather,legs:F.umber,rolled:!0,prop:"spade",work:"dig",tall:1.07,wide:1.08,face:Je({gap:18,brow:-.25,browW:1.3,lines:.5,beard:"stubble",cheeks:.2,smile:-.2})}),et({sex:"f",age:1,skin:Qe[3],hair:je.chestnut,hairStyle:"long",headwear:"kerchief",hat:F.slate,garment:"dress",main:F.oat,second:F.leather,apron:F.ash,rolled:!0,legs:F.oat,prop:"laundry",work:"wring",wide:1.03,face:Je({gap:19,brow:0,lines:.2,cheeks:.55,smile:.3})}),et({sex:"m",age:0,skin:Qe[1],hair:je.red,hairStyle:"short",headwear:"cap",hat:F.rust,garment:"tunic",main:F.mustard,second:F.leather,legs:F.ink,prop:"staves",work:"carry",tall:.88,wide:.88,face:Je({gap:18,eye:1.15,brow:.2,lines:0,freckles:.5,cheeks:.4,smile:.3})}),et({sex:"f",age:0,skin:Qe[1],hair:je.chestnut,hairStyle:"braid",headwear:"hat",hat:F.flame,garment:"dress",main:F.olive,second:F.leather,apron:F.oat,legs:F.olive,prop:"herbs",work:"scoop",tall:.97,wide:.92,face:Je({gap:18,eye:1.1,brow:.15,lines:0,freckles:.3,cheeks:.45,smile:.35,iris:Gt.green})}),et({sex:"m",age:2,skin:Qe[4],hair:je.ashen,hairStyle:"short",headwear:"hat",hat:F.charcoal,garment:"coat",main:F.wine,second:F.ochre,legs:F.charcoal,prop:"staff",work:"tap",tall:1.07,wide:1.04,face:Je({gap:17,brow:-.4,browW:1.2,lines:.45,beard:"moustache",cheeks:.3,smile:-.25})}),et({sex:"f",age:1,skin:Qe[3],hair:je.black,hairStyle:"crop",headwear:"bare",hat:F.charcoal,garment:"tunic",main:F.charcoal,second:F.rust,apron:F.leather,rolled:!0,legs:F.umber,prop:"bell",work:"tap",tall:1.01,wide:1.04,face:Je({gap:18,brow:-.05,lines:.15,cheeks:.3,smile:.1})}),et({sex:"m",age:3,skin:Qe[0],hair:je.white,hairStyle:"bald",headwear:"bare",hat:F.ink,garment:"cloak",main:F.ink,second:F.leather,under:F.slate,legs:F.charcoal,prop:"book",work:"read",tall:.97,wide:.9,stoop:.45,face:Je({gap:17,eye:.85,brow:.35,lines:.9,cheeks:.25,mouth:.9,smile:.15,iris:Gt.grey})})],va=110,Dn=10,Sa=170,Kr=256,$r=192,mn=e=>"#"+e.toString(16).padStart(6,"0");function at(e,n){const t=i=>Math.max(0,Math.min(255,Math.round(n>0?i+(255-i)*n:i*(1+n))));return t(e>>16&255)<<16|t(e>>8&255)<<8|t(e&255)}function ft(e,n){return"rgba("+(e>>16&255)+","+(e>>8&255)+","+(e&255)+","+n.toFixed(3)+")"}function ii(e,n,t){const i=r=>Math.round((e>>r&255)*(1-t)+(n>>r&255)*t);return i(16)<<16|i(8)<<8|i(0)}function uh(e,n,t,i,r){const a=e.canvas.width,o=e.canvas.height,s=a/(2*va),f=o/(Sa-Dn),d=Z=>(.5+Z/(2*va))*a,p=Z=>(Z-Dn)/(Sa-Dn)*o,u=n.face,c={...u,gap:u.gap+5},_=n.skin,M=n.age/3;let x=977+t*7919;const h=()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296),l=(Z,fe,oe,G,$,ue=0)=>{e.fillStyle=$,e.beginPath(),e.ellipse(d(Z),p(fe),oe*s,G*f,ue,0,Math.PI*2),e.fill()},A=(Z,fe,oe,G,$,ue=1)=>{e.save(),e.translate(d(Z),p(fe)),e.scale(1,ue);const ye=e.createRadialGradient(0,0,0,0,0,oe*s);ye.addColorStop(0,ft(G,$)),ye.addColorStop(1,ft(G,0)),e.fillStyle=ye,e.fillRect(-oe*s,-oe*s,2*oe*s,2*oe*s),e.restore()},C=(Z,fe,oe,G=!0)=>{if(e.strokeStyle=fe,e.lineWidth=oe*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(d(Z[0][0]),p(Z[0][1])),G&&Z.length===3)e.quadraticCurveTo(d(Z[1][0]),p(Z[1][1]),d(Z[2][0]),p(Z[2][1]));else for(const $ of Z.slice(1))e.lineTo(d($[0]),p($[1]));e.stroke()};e.fillStyle=mn(_),e.fillRect(0,0,a,o);const b=e.createLinearGradient(0,0,a,0);b.addColorStop(0,ft(at(_,-.35),.8)),b.addColorStop(.28,ft(at(_,-.08),.25)),b.addColorStop(.5,ft(at(_,.06),.18)),b.addColorStop(.72,ft(at(_,-.1),.3)),b.addColorStop(1,ft(at(_,-.38),.85)),e.fillStyle=b,e.fillRect(0,0,a,o);const I=e.createLinearGradient(0,p(132),0,p(170));I.addColorStop(0,ft(at(_,-.2),0)),I.addColorStop(.55,ft(at(_,-.25),.55)),I.addColorStop(1,ft(at(_,-.35),.9)),e.fillStyle=I,e.fillRect(0,p(132),a,o-p(132)),A(0,70,30,at(_,.14),.35,.8);for(let Z=0;Z<90;Z++){const fe=(h()-.5)*200,oe=30+h()*130;A(fe,oe,4+h()*9,h()>.5?at(_,.12):ii(_,11557450,.4),.08+h()*.06)}const P=ii(_,12603466,.55);for(const Z of[-1,1])A(Z*30,114,13+c.round*4,P,.18+c.cheeks*.45,.85),c.round>.2&&A(Z*30,104,9,at(_,.12),.25*c.round);A(0,110.5,6,at(_,-.25),.3,.5),C([[5,92],[6.5,101],[5.5,107]],ft(at(_,-.28),.22),2.6),C([[-1,92],[-1.5,100],[0,105]],ft(at(_,.2),.3),2.2),l(-3,109.2,1.6,.9,ft(at(_,-.45),.45)),l(3,109.2,1.6,.9,ft(at(_,-.45),.5)),A(0,133,7,at(_,-.25),.3,.6),A(0,140,9,at(_,.1),.25,.7);for(const Z of[-1,1])A(Z*c.gap,89,15*c.eye,at(_,-.25),.4+M*.15,.7);const D=n.hair,H=mn(D),S=["hood","coif","kerchief"].includes(n.headwear);if(n.headwear==="hood"||n.headwear==="coif")for(const Z of[-1,1])A(Z*60,66,14,at(_,-.2),.35);else if(n.hairStyle==="bald"){e.fillStyle=ft(at(_,-.12),.5),e.fillRect(0,0,a,p(40));for(const Z of[-1,1])e.fillStyle=H,e.beginPath(),e.moveTo(d(Z*110),p(70)),e.quadraticCurveTo(d(Z*82),p(72),d(Z*74),p(88)),e.quadraticCurveTo(d(Z*72),p(100),d(Z*80),p(112)),e.lineTo(d(Z*110),p(120)),e.fill()}else{const Z=n.hairStyle==="crop"?52:S?62:50,fe=n.hairStyle==="curly"?6:2;e.fillStyle=H,e.beginPath(),e.moveTo(0,0),e.lineTo(0,p(130)),e.lineTo(d(-92),p(124)),e.quadraticCurveTo(d(-78),p(100),d(-74),p(80)),e.quadraticCurveTo(d(-58),p(Z+10),d(-30),p(Z+fe)),e.quadraticCurveTo(d(0),p(Z-4),d(30),p(Z+fe)),e.quadraticCurveTo(d(58),p(Z+10),d(74),p(80)),e.quadraticCurveTo(d(78),p(100),d(92),p(124)),e.lineTo(a,p(130)),e.lineTo(a,0),e.fill();for(let oe=0;oe<70;oe++){const G=(h()-.5)*220,$=Dn+h()*(Z-Dn+4);C([[G,$],[G+(h()-.5)*10,$+6+h()*8]],ft(h()>.5?at(D,.25):at(D,-.3),.5),.9,!1)}if(n.hairStyle==="curly")for(let oe=0;oe<16;oe++){const G=(h()-.5)*120;l(G,Z+3+h()*5,4+h()*3,3.5,H)}}for(const Z of[-1,1])A(Z*84,98,8,at(_,-.3),.3);const L=ft(at(_,-.42),.18+c.lines*.35);if(c.lines>.3)for(let Z=0;Z<3;Z++)C([[-18,68+Z*4],[0,66.5+Z*4-c.brow*2],[18,68+Z*4]],L,.7);for(const Z of[-1,1])if(C([[Z*11,106],[Z*19,116],[Z*(16+c.mouth*4),128]],ft(at(_,-.35),.12+c.lines*.3+c.smile*.08),1.1),c.lines>.25){for(let fe=-1;fe<=1;fe++)C([[Z*(c.gap+11),90+fe*2.5],[Z*(c.gap+17),89+fe*4]],L,.55,!1);C([[Z*(c.gap-7),97],[Z*c.gap,100],[Z*(c.gap+7),97]],L,.6)}for(let Z=0;Z<c.freckles*70;Z++){const fe=(h()-.5)*70,oe=95+h()*22-Math.abs(fe)*.05;l(fe,oe,.55+h()*.5,.5,ft(9062954,.4+h()*.3))}const k=n.hair;if(c.beard==="stubble"||c.beard==="full"){const Z=c.beard==="full"?260:220;for(let fe=0;fe<Z;fe++){const oe=(h()-.5)*140,G=112+h()*52;Math.abs(oe)>70-(G-112)*.2||Math.abs(oe)<11&&G>117&&G<128||l(oe,G,c.beard==="full"?2.4:1.3,c.beard==="full"?3:1.4,ft(k,c.beard==="full"?.55:.2))}}(c.beard==="full"||c.beard==="moustache")&&(e.fillStyle=ft(k,.92),e.beginPath(),e.moveTo(d(0),p(113)),e.quadraticCurveTo(d(-10),p(112),d(-14*c.mouth),p(124)),e.quadraticCurveTo(d(-8),p(118),d(0),p(118.5)),e.quadraticCurveTo(d(8),p(118),d(14*c.mouth),p(124)),e.quadraticCurveTo(d(10),p(112),d(0),p(113)),e.fill());const q=14*c.mouth,X=121.5,Q=ii(_,10107956,.45),Y=3808538,ie=c.smile*2.2;if(r===0)e.fillStyle=ft(Q,.75),e.beginPath(),e.moveTo(d(-q),p(X-ie)),e.quadraticCurveTo(d(0),p(X-2.2),d(q),p(X-ie)),e.quadraticCurveTo(d(0),p(X+3.6+ie*.3),d(-q),p(X-ie)),e.fill(),C([[-q,X-ie],[0,X+.6+ie*.6],[q,X-ie]],ft(Y,.75),.9);else{const Z=r===1?2.6:5,fe=r===1?q*.9:q*.62;l(0,X+Z*.3,fe+1.2,Z+1.4,ft(Q,.8)),l(0,X+Z*.3,fe,Z,mn(Y)),r===1&&l(0,X-Z*.35,fe*.7,Z*.35,"#d9cbbb")}A(0,X+5,4,at(Q,.1),.3,.6);const z=at(_,-.12),Se=mn(ii(n.hair,2365974,.6)),me=10*c.eye*(1-M*.1),xe=4.1*c.eye*(1-M*.12);for(const Z of[-1,1]){const fe=Z*c.gap,oe=90;if(i===2){l(fe,oe,me+.6,xe+.6,mn(z)),C([[fe-me,oe],[fe,oe+xe*.75],[fe+me,oe]],Se,1.5);continue}e.save(),e.beginPath(),e.moveTo(d(fe-me),p(oe)),e.quadraticCurveTo(d(fe),p(oe-xe*1.6),d(fe+me),p(oe)),e.quadraticCurveTo(d(fe),p(oe+xe*1.3),d(fe-me),p(oe)),e.closePath(),e.fillStyle="#e9e0d2",e.fill(),e.clip(),l(fe+Z*.4,oe+.2,xe*1,xe*1.1,mn(c.iris)),l(fe+Z*.4,oe+.2,xe*.48,xe*.52,"#1a1412"),l(fe+Z*.4-.8,oe-.9,.7,.7,"rgba(255,250,240,.85)"),i===1&&l(fe,oe-xe*1.1,me+1,xe*1.4,mn(z)),e.fillStyle="rgba(40,25,20,.25)",e.fillRect(d(fe-me),p(oe-xe*2),me*2*s,xe*1.4*f),e.restore();const G=i===1?oe-xe*.2:oe-xe*1.6;C([[fe-me-.5,oe+.3],[fe,G],[fe+me+.5,oe-.2]],Se,1.8),C([[fe-me*.8,oe-xe*1.2],[fe,oe-xe*2.3],[fe+me*.9,oe-xe*1.3]],ft(at(_,-.4),.35),.6)}const $e=mn(ii(n.hair,2760728,n.hair>11534336?.45:.2));for(const Z of[-1,1]){const fe=Z*(c.gap-10.5),oe=Z*(c.gap+12),G=79;C([[fe,G-c.brow*3],[Z*(c.gap+1),G-2.6+c.brow*.5],[oe,G+.6+c.brow*1.5]],$e,3.2*c.browW)}}const Wt=0,Ne=1,Xe=2,Ta=3,pi=4,ba=5,mi=6,fn=7,In=8,dn=9,Fn=10,w=(e,n,t)=>new Ve(e,n,t),gn=e=>Math.max(0,Math.min(1,e)),Do=e=>{const n=gn(e);return n*n*(3-2*n)},Xt=.112,St=1.615,Zr=1.455,Dt=w(.86,1.13,.96),mt=e=>()=>[[e],[1]],vn=(e,n,t,i)=>r=>{const a=Do((r.y-t)/(i-t));return[[e,n],[1-a,a]]};class hh{constructor(n,t=!1){this.dust=t,this.seed=n}pos=[];uvs=[];nor=[];col=[];idx=[];si=[];sw=[];seed;rnd(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}add(n,t,i,r={}){r.m&&n.applyMatrix4(r.m);const a=n.getAttribute("position"),o=n.getAttribute("normal"),s=this.pos.length/3,f=new Ke(t),d=new Ve;for(let p=0;p<a.count;p++){d.fromBufferAttribute(a,p),this.pos.push(d.x,d.y,d.z),this.uvs.push(Math.atan2(d.x,d.z)*.32,d.y*1.25),this.nor.push(o.getX(p),o.getY(p),o.getZ(p));const u=gn((d.y-.05)/1.45),c=(r.flat??.7+.36*u)*(1+.03*Math.sin(d.x*41+d.y*23+d.z*37)),_=r.folds?1-r.folds*(.5+.5*Math.cos(Math.atan2(d.x,d.z)*7+.6+d.y*2)):1,M=r.flat===void 0?u-.5:0;let x=f.r*c*_*(1+.07*M),h=f.g*c*_,l=f.b*c*_*(1-.09*M);(r.dust??this.dust)&&this.rnd()<.12&&(x=x*.8+.16,h=h*.8+.15,l=l*.8+.13),this.col.push(x,h,l);const[A,C]=i(d),b=C.map((P,D)=>[P,A[D]]).sort((P,D)=>D[0]-P[0]).slice(0,4),I=b.reduce((P,D)=>P+D[0],0)||1;for(let P=0;P<4;P++)this.si.push(b[P]?.[1]??0),this.sw.push((b[P]?.[0]??0)/I)}if(n.index)for(const p of n.index.array)this.idx.push(s+p);else for(let p=0;p<a.count;p++)this.idx.push(s+p);n.dispose()}build(){const n=new xn;return n.setAttribute("position",new jt(this.pos,3)),n.setAttribute("normal",new jt(this.nor,3)),n.setAttribute("uv",new jt(this.uvs,2)),n.setAttribute("color",new jt(this.col,3)),n.setAttribute("skinIndex",new xo(this.si,4)),n.setAttribute("skinWeight",new jt(this.sw,4)),n.setIndex(this.idx),n}get triangles(){return this.idx.length/3}}function rt(e,n,t,i,r){const a=e.distanceTo(n),o=new wo(i,t,a,r,1,!0),s=n.clone().sub(e).normalize(),f=new jn().setFromUnitVectors(w(0,1,0),s);return o.applyMatrix4(new wt().compose(e.clone().add(n).multiplyScalar(.5),f,w(1,1,1))),o}function Et(e,n,t=8,i=6,r){const a=new Qn(1,t,i);return a.applyMatrix4(new wt().compose(e,new jn().setFromEuler(r??new Oe),n)),a}function it(e,n,t){const i=new fi(n.x,n.y,n.z);return i.applyMatrix4(new wt().compose(e,new jn().setFromEuler(t??new Oe),w(1,1,1))),i}function Mt(e,n,t=1,i=1,r=0,a=Math.PI*2){const o=new cl(e.map(([s,f])=>new Ft(s,f)),n,r,a);return o.scale(t,1,i),o}function Nt(e,n,t,i,r=12,a=Math.PI*2,o=w(1,1,1)){const s=new Ao(n,t,4,r,a);return s.applyMatrix4(new wt().compose(e,new jn().setFromEuler(i),o)),s}function Qr(e,n){const t=n?[-180,-120,-78,-50,-32,-19,-8,0,8,19,32,50,78,120,180]:[-180,-120,-70,-35,-12,0,12,35,70,120,180],i=n?[0,24,46,64,78,89,99,107,115,123,133,146,162,180]:[0,30,60,85,105,125,150,180],r=e.face,a=[],o=[],s=[],f=(u,c)=>Math.exp(-((u/c)**2));for(const u of i)for(const c of t){const _=u*Math.PI/180,M=c*Math.PI/180,x=Math.abs(c);let h=1+.11*f(c,6)*f(u-104,7)+.045*f(c,6)*f(u-94,9)+.04*f(u-80,7)*f(c,38)-.03*f(x-r.gap-3,9)*f(u-90,7)+r.round*.06*f(x-32,15)*f(u-112,13)+.06*f(c,15)*f(u-150,11);const l=1-(.17-r.round*.07)*Do((u-100)/60)*f(c,90),A=Math.cos(M)<0?1+.07*-Math.cos(M)*Math.sin(_):1;a.push(Math.sin(_)*Math.sin(M)*h*Xt*Dt.x*l,Math.cos(_)*h*Xt*Dt.y+St,Math.sin(_)*Math.cos(M)*h*Xt*Dt.z*A),o.push(gn(.5+c/(2*va)),gn(1-(u-Dn)/(Sa-Dn)))}const d=t.length;for(let u=0;u<i.length-1;u++)for(let c=0;c<d-1;c++){const _=u*d+c;u>0&&s.push(_,_+d,_+1),u<i.length-2&&s.push(_+1,_+d,_+d+1)}const p=new xn;return p.setAttribute("position",new jt(a,3)),p.setAttribute("uv",new jt(o,2)),p.setIndex(s),p.computeVertexNormals(),p}const Oi={front:[-.2,-1.3,.04,.5],pole:[-.12,-1.15,.12,.12],down:[.02,-.12,.12,0],tuck:[-.1,-.9,.05,.35],lamp:[-.35,-.55,.1,0],hip:[.05,-1.55,.45,0],raise:[-.65,-.95,.05,.2]},Io={linen:["front"],ledger:["front"],jug:[void 0,"down"],lantern:[void 0,"lamp"],mortar:["front","front"],bucket:[void 0,"down"],hoop:["down","down"],peel:[void 0,"pole"],shuttle:[void 0,"front"],loaves:["front"],board:["front","front"],scales:[void 0,"raise"],tape:["front"],pole:[void 0,"pole"],saw:[void 0,"down"],keys:[void 0,"tuck"],broom:[void 0,"pole"],fiddle:["down","down"],bolt:["tuck"],whip:[void 0,"pole"],candles:[void 0,"down"],scroll:[void 0,"front"],spade:[void 0,"pole"],laundry:["hip"],herbs:["front"],staff:[void 0,"pole"],bell:["down","down"],book:["front","pole"]},sn=8017462,ai=5192232,Pn=4868938,_n=11569733,jr=4141609,ph=10849118,aa=15129803;function Jr(e,n,t){const i=new hh(n*131+(t?7:3),!1),r=e.wide,a=t?10:7,o=t?7:5,s=.19*r+.035,f=.088*Math.min(r,1.08),d=e.sex==="f",p=e.garment,u=p==="cloak"?e.under??e.main:e.main,c=e.sleeve??u,_=.98,M=p==="coat"?.3:p==="tunic"?.6:p==="dress"||p==="cloak"&&d&&!e.short?.06:.6,x=M<.2,h=x?.3:p==="coat"?.27:.215,l=[[0,.9],[d?.14:.15,.93],[d?.15:.16,1.02],[.172,1.14],[d?.19:.185,1.25],[.19,1.33],[.175,1.39],[.13,1.435],[.06,1.46],[0,1.465]];i.add(Mt(l,a,r,d?.74:.7),u,vn(Wt,Ne,.98,1.12));const A=I=>{const P=gn((_-I.y)/(_-M)),D=gn(.5+I.x/.4),H=gn(.5+I.z/.3),S=P*(x?.45+.55*H:.85),v=x?gn((P-.5)/.4)*(.25+.75*H):0,L=S*(1-v);return[[Wt,fn,dn,In,Fn],[1-S,L*D,L*(1-D),S*v*D,S*v*(1-D)]]},C=[[.15,_+.02],[.175,.9],[h*.82,(_+M)/2+.05],[h,M]];if(i.add(Mt(C,t?14:8,r,.82),u,A,{folds:.24}),t&&i.add(Mt([[h*.97,M+.001],[h*.6,M+.06]],10,r,.82),u,A,{flat:.5}),i.add(Nt(w(0,_,0),.155,.018,new Oe(Math.PI/2,0,0),a),e.garment==="dress"?e.second:an.leather,mt(Wt),{m:new wt().makeScale(r,1,.75)}),p==="coat"&&(i.add(Mt([[.17,1.38],[.193,1.25],[.174,1.02],[.18,.9],[h*.83,.62],[h+.004,M]],2,r*1.03,.73,-.12,.24),e.second,A),i.add(Nt(w(0,1.43,-.005),.12,.035,new Oe(Math.PI/2+.25,0,0),a),e.second,mt(Ne),{m:new wt().makeScale(r,1,.8)})),e.apron!==void 0){const I=p==="dress"?.18:.5,P=p==="dress"?1.27:1.33;if(i.add(Mt([[.163,_+.02],[.185,.9],[h*.86,(_+Math.max(M,.3))/2+.05],[Math.max(h,.22)*1,I]],3,r*1.03,.88,-.75,1.5),e.apron,A),i.add(Mt([[.19,P],[.193,1.2],[.175,1.08],[.158,.99]],3,r*1.03,(d?.74:.7)*1.12,-.55,1.1),e.apron,vn(Wt,Ne,.98,1.12)),t)for(const D of[-1,1])i.add(rt(w(D*.08,P,.12),w(D*.06,1.455,.02),.008,.008,3),e.apron,mt(Ne))}p==="cloak"&&(i.add(Mt([[.2,1.42],[.235,1.3],[.27,1],[.3,.62]],t?10:6,r,.85,Math.PI*.55,Math.PI*.9),e.main,vn(Wt,Ne,.75,1.15),{folds:.22}),e.cowl?i.add(Mt([[.075,1.48],[.13,1.515],[.2,1.49],[.245,1.42],[.26,1.33],[.235,1.25],[.18,1.23]],t?14:8,r,.85),e.main,mt(Ne)):i.add(Mt([[.08,1.48],[.2,1.42],[.25,1.3],[.27,1.16]],t?14:8,r,.82),e.main,mt(Ne)),t&&i.add(Et(w(0,1.42,.16),w(.025,.025,.012)),_n,mt(Ne))),i.add(rt(w(0,1.38,0),w(0,1.56,.005),.052,.047,o),e.skin,vn(Ne,Xe,1.43,1.5));const b=t?6:4;for(const I of[1,-1]){const P=I>0?Ta:ba,D=I>0?pi:mi,H=I*s,S=H+I*.008;i.add(Et(w(H-I*.01,1.38,0),w(.058,.056,.056),b,4),c,mt(P)),i.add(rt(w(H,1.37,0),w(S,1.1,0),.05,.046,o),c,mt(P)),i.add(Et(w(S,1.11,0),w(.046,.046,.046),5,4),c,mt(D));const v=e.rolled?e.skin:c;i.add(rt(w(S,1.11,0),w(S,.875,.005),.043,.034,o),v,mt(D)),e.rolled?i.add(Nt(w(S,1.08,0),.05,.016,new Oe(Math.PI/2,0,0),o),c,mt(D)):t&&p==="coat"&&i.add(rt(w(S,.97,.002),w(S,.89,.004),.047,.052,o),e.second,mt(D)),i.add(Et(w(S-I*.002,.83,.008),w(.033,.056,.026),b,4),e.skin,mt(D)),t&&i.add(Et(w(S-I*.024,.848,.024),w(.013,.028,.013),5,3,new Oe(.3,0,I*.4)),e.skin,mt(D))}for(const I of[1,-1]){const P=I>0?fn:dn,D=I>0?In:Fn,H=I*f;i.add(rt(w(H,.95,0),w(H,.47,.01),.074,.058,o),e.legs,mt(P)),i.add(rt(w(H,.53,.012),w(H,.1,0),.057,.043,o),e.legs,mt(D)),i.add(Et(w(H,.07,.035),w(.052,.07,.105),b,4),jr,mt(D),{flat:.8}),t&&i.add(rt(w(H,.22,0),w(H,.1,.004),.05,.053,o),jr,mt(D),{flat:.85})}return mh(i,e,t),_h(i,e,t,s),i}function eo(e,n,t,i){const r=i?18:9,a=i?10:5,o=[],s=[];for(let d=0;d<=a;d++)for(let p=0;p<=r;p++){const u=-180+360*p/r,c=t*d/a,_=c*Math.PI/180,M=u*Math.PI/180;o.push(Math.sin(_)*Math.sin(M)*Xt*e.x,Math.cos(_)*Xt*e.y+St,Math.sin(_)*Math.cos(M)*Xt*e.z)}for(let d=0;d<a;d++)for(let p=0;p<r;p++){const u=-180+360*(p+.5)/r,c=t*(d+.5)/a;if(n(u,c))continue;const _=d*(r+1)+p,M=r+1;s.push(_,_+M,_+1,_+1,_+M,_+M+1)}const f=new xn;return f.setAttribute("position",new jt(o,3)),f.setIndex(s),f.computeVertexNormals(),f}function mh(e,n,t){const i=n.headwear,r=n.hair,a=n.hat,o=mt(Xe);w(0,St,0);const s=t?16:8,f=(u,c,_,M,x=0,h=0,l=0)=>{const A=new Qn(Xt*u,s,t?9:5,x?Math.PI/2+x:0,x?Math.PI*2-2*x:Math.PI*2,0,c);A.scale(Dt.x,Dt.y,Dt.z),A.rotateX(_),A.translate(0,St+h,l),e.add(A,M,o,{flat:.95})};if(i==="bare"||i==="cap"||i==="hat")for(const u of[-1,1])e.add(Et(w(u*Xt*Dt.x*.97,St-.008,-.008),w(.016,.03,.022),5,4),n.skin,o,{flat:.95});if((i==="bare"||i==="cap"||i==="hat")&&n.hairStyle!=="bald"){if(f(1.07,Math.PI*.6,-.85,r,0,.004,-.004),n.hairStyle==="curly"){const u=new Qn(Xt*1.12,t?16:8,t?10:5,0,Math.PI*2,0,Math.PI*.7),c=u.getAttribute("position"),_=new Ve;for(let M=0;M<c.count;M++){_.fromBufferAttribute(c,M);const x=_.clone().normalize(),h=.5+.5*Math.sin(x.x*13+1.3)*Math.sin(x.y*11+.4)*Math.sin(x.z*12+2.1);_.multiplyScalar(.92+.3*h),c.setXYZ(M,_.x,_.y,_.z)}u.computeVertexNormals(),u.scale(Dt.x*1.06,Dt.y,Dt.z),u.rotateX(-.95),u.translate(0,St+.008,-.012),e.add(u,r,o,{flat:.95})}n.hairStyle==="long"&&e.add(Mt([[Xt*1.02,St+.02],[Xt*1.08,St-.08],[Xt*1.05,St-.17]],t?8:4,1,.95,Math.PI*.62,Math.PI*.76),r,vn(Ne,Xe,1.44,1.5),{flat:.9})}if(n.hairStyle==="bald"&&e.add(Nt(w(0,St-.005,-.01),Xt*1,.024,new Oe(Math.PI/2+.1,0,0),t?12:6,Math.PI),r,o,{m:new wt().makeRotationY(Math.PI)}),n.hairStyle==="bun"&&e.add(Et(w(0,St+.06,-.12),w(.05,.045,.045),7,5),r,o,{flat:.9}),n.hairStyle==="braid")for(let u=0;u<(t?7:3);u++){const c=u/(t?6:2);e.add(Et(w(-.1-c*.04,1.52-c*.33,.04+c*.12),w(.03,.045,.03),6,4),r,u<1?o:mt(Ne),{flat:.95})}if(n.face.beard==="full"&&e.add(Et(w(0,St-.11,.045),w(.08,.07,.06),t?9:5,t?6:4),r,o,{flat:.92}),i==="hood"&&(e.add(eo(w(Dt.x*1.42,Dt.y*1.26,Dt.z*1.3),(u,c)=>Math.abs(u)<50&&c>48,150,t),a,o,{flat:.92,m:new wt().makeTranslation(0,0,-.012)}),e.add(Et(w(0,St+.04,-.17),w(.05,.1,.06),6,4,new Oe(-1.1,0,0)),a,o),t&&e.add(Nt(w(0,St-.01,.085),.105,.026,new Oe(-.12,0,0),14,Math.PI*2,w(.95,1.25,1)),a,o,{flat:.88}),e.add(Mt([[.11,1.53],[.17,1.46],[.235,1.36],[.27,1.22],[.26,1.15]],t?14:8,n.wide,.85),a,vn(Ne,Xe,1.45,1.52))),i==="coif"&&(e.add(eo(w(Dt.x*1.17,Dt.y*1.1,Dt.z*1.1),(u,c)=>Math.abs(u)<46&&c>56&&c<150,170,t),a,o,{flat:.95}),e.add(Mt([[.07,1.56],[.09,1.48],[.13,1.43],[.2,1.37],[.215,1.32]],t?14:8,n.wide,.86),a,vn(Ne,Xe,1.44,1.52))),i==="kerchief"){f(1.11,Math.PI*.55,-.75,a,0,.006,-.006),e.add(Et(w(0,St-.06,-.12),w(.05,.04,.035),6,4),a,o);for(const u of[-1,1])e.add(it(w(u*.03,St-.13,-.135),w(.05,.13,.012),new Oe(.2,0,u*.25)),a,vn(Ne,Xe,1.46,1.5))}if(i==="cap")if(n.sex==="f"){if(f(1.13,Math.PI*.5,-.55,a,0,.006,-.005),t)for(const u of[-1,1])e.add(rt(w(u*.1,St-.01,.01),w(u*.05,St-.12,.08),.007,.007,4),a,o)}else f(1.12,Math.PI*.36,-.28,a,0,.01,-.006),e.add(rt(w(0,St+.075,.005),w(0,St+.11,-.01),.128,.12,t?12:6),a,o),e.add(it(w(0,St+.07,.11),w(.15,.012,.07),new Oe(.25,0,0)),a,o,{flat:.7});if(i==="hat"){const u=n.prop==="staff",c=n.prop==="herbs"||n.prop==="pole",_=c?.25:.19,M=u?.2:.12,x=St+.075;e.add(rt(w(0,x,-.01),w(0,x+.016,-.01),_,_*.97,t?16:8),a,o,{flat:.85}),e.add(rt(w(0,x+.01,-.01),w(0,x+M,-.015),.118,u?.1:.098,t?12:6),a,o,{flat:.95}),t&&e.add(rt(w(0,x+.02,-.01),w(0,x+.045,-.011),.121,.117,12),n.prop==="fiddle"?an.flame:n.second,o),n.prop==="fiddle"&&e.add(it(w(.08,x+.1,-.06),w(.015,.18,.04),new Oe(-.5,0,-.5)),an.flame,o)}}function to(e,n,t){const i=w(n*(e+.008),1.11,0),r=new wt().makeRotationFromEuler(new Oe(t[0],-n*t[3],n*t[2],"XYZ")).multiply(new wt().makeRotationX(t[1]));return new wt().makeTranslation(i.x,i.y-.285,i.z+.01).multiply(r.transpose())}function _h(e,n,t,i){const r=n.prop,a=Io[r]??[],o=a[0]?to(i,1,Oi[a[0]]):null,s=a[1]?to(i,-1,Oi[a[1]]):null,f=mt(pi),d=mt(mi),p=mt(Ne),u=mt(Wt),c=t?8:5,_=l=>A=>(l&&A.applyMatrix4(l),A),M=_(o),x=_(s),h=(l,A,C,b)=>e.add(x(rt(w(0,l,.02),w(0,A,.02),C,C*.9,c)),b,d,{flat:.9});switch(r){case"linen":e.add(M(it(w(0,.02,-.05),w(.17,.03,.2))),aa,f,{flat:.95}),e.add(M(it(w(.095,-.07,-.05),w(.012,.18,.19),new Oe(0,0,.12))),aa,f,{flat:.85});break;case"sack":e.add(Et(w(-.16,1.47,-.13),w(.13,.18,.11),c,6,new Oe(.3,0,-.6)),11770480,p,{dust:!0,flat:.9}),e.add(Et(w(-.05,1.62,-.1),w(.04,.05,.04),6,4),10783330,p);break;case"ledger":e.add(M(it(w(-.05,.06,.04),w(.22,.3,.05),new Oe(0,0,.1))),7024162,f,{flat:.9}),e.add(M(it(w(-.05,.06,.07),w(.2,.28,.012),new Oe(0,0,.1))),14207396,f,{flat:1});break;case"jug":e.add(x(Mt([[0,-.3],[.07,-.29],[.085,-.2],[.06,-.1],[.045,-.06],[.05,-.03]],c)),9395515,d,{flat:.9});break;case"lantern":e.add(x(Nt(w(0,-.03,0),.03,.006,new Oe(0,0,0),6)),Pn,d),e.add(x(it(w(0,-.15,0),w(.11,.16,.11))),16762474,d,{flat:1.35}),e.add(x(it(w(0,-.06,0),w(.13,.025,.13))),Pn,d,{flat:.8}),e.add(x(it(w(0,-.24,0),w(.13,.025,.13))),Pn,d,{flat:.8});break;case"satchel":e.add(it(w(.24,.86,.03),w(.07,.24,.28),new Oe(0,.25,.08)),8148532,u,{flat:.85}),e.add(it(w(.27,.92,.03),w(.03,.12,.29),new Oe(0,.25,.08)),6833705,u,{flat:.8}),e.add(it(w(.02,1.2,.148),w(.045,.62,.015),new Oe(.04,0,.75)),6833705,p,{flat:.85}),e.add(it(w(.02,1.2,-.13),w(.045,.62,.015),new Oe(-.04,0,.75)),6833705,p,{flat:.85});break;case"mortar":e.add(M(Mt([[0,0],[.07,.01],[.085,.07],[.078,.075],[.06,.025]],c)),10327172,f,{flat:.95}),e.add(x(rt(w(0,.02,.02),w(0,.17,0),.016,.012,5)),9142642,d);break;case"bucket":e.add(x(Mt([[0,-.36],[.1,-.36],[.115,-.15],[.112,-.14]],c)),sn,d,{flat:.9}),e.add(x(Nt(w(0,-.15,0),.11,.007,new Oe(0,0,0),8,Math.PI)),Pn,d);break;case"hoop":e.add(M(Nt(w(0,-.22,.03),.24,.014,new Oe(0,Math.PI/2,0),t?18:10)),Pn,f,{flat:.9}),e.add(x(rt(w(0,.03,0),w(0,-.24,.02),.014,.014,5)),sn,d),e.add(x(rt(w(-.06,-.26,.02),w(.06,-.26,.02),.04,.04,6)),ai,d);break;case"peel":h(-.55,1.15,.016,sn),e.add(x(it(w(0,1.32,.02),w(.3,.36,.016))),10122312,d,{flat:1.05,dust:!0});break;case"shuttle":e.add(x(Et(w(0,0,.05),w(.025,.025,.11),6,4)),10185275,d),e.add(Nt(w(.15,1.36,.02),.07,.03,new Oe(.3,.5,0),8),an.river,p,{flat:1.05});break;case"loaves":e.add(M(Mt([[0,0],[.13,.01],[.17,.1],[.165,.11]],c,1,.8)),10516554,f,{flat:.95});for(let l=0;l<3;l++)e.add(M(Et(w(-.07+l*.07,.11,l%2*.03),w(.06,.04,.08),6,4)),12750157,f,{flat:1.05});e.add(M(Nt(w(0,.1,0),.15,.008,new Oe(0,Math.PI/2,0),8,Math.PI)),9071166,f);break;case"board":e.add(M(it(w(-.06,.02,.06),w(.3,.02,.24),new Oe(-.45,0,0))),8018490,f,{flat:.9}),e.add(M(it(w(-.06,.032,.06),w(.24,.01,.2),new Oe(-.45,0,0))),14734260,f,{flat:1}),e.add(x(rt(w(0,0,0),w(.02,.22,-.02),.005,.004,4)),4208688,d),e.add(x(Et(w(.02,.2,-.02),w(.012,.06,.006),5,4)),15854816,d,{flat:1.1});break;case"scales":e.add(x(rt(w(-.18,-.03,0),w(.18,-.03,0),.007,.007,4)),_n,d);for(const l of[-1,1])e.add(x(rt(w(l*.17,-.03,0),w(l*.17,-.2,0),.003,.003,3)),7037004,d),e.add(x(Mt([[0,-.22],[.07,-.2],[.075,-.19]],8)),_n,d,{flat:1});break;case"tape":for(const l of[-1,1])e.add(it(w(l*.07,1.27,.15),w(.026,.3,.008),new Oe(.12,0,l*.08)),an.flame,p,{flat:1.05});e.add(Nt(w(0,1.44,0),.1,.008,new Oe(Math.PI/2-.2,0,0),10),an.flame,p),e.add(M(it(w(0,.02,.03),w(.2,.05,.14))),an.sage,f,{flat:.95}),e.add(Et(w(i+.012,.93,.04),w(.03,.022,.03),6,4),an.tile,f);break;case"pole":h(-.9,1.9,.022,ai);break;case"saw":e.add(x(it(w(0,-.03,.06),w(.03,.1,.11))),sn,d),e.add(x(it(w(0,-.07,.38),w(.008,.13,.56),new Oe(-.08,0,0))),9277838,d,{flat:1.1});break;case"keys":e.add(Nt(w(-.2,.87,.09),.07,.009,new Oe(0,.6,0),10),_n,u,{flat:1.1});for(let l=0;l<(t?5:2);l++)e.add(it(w(-.2-.05+l*.025,.76,.1+l*.012),w(.012,.13,.006),new Oe(0,.6,(l-2)*.12)),_n,u,{flat:1.1});e.add(x(it(w(0,-.02,.07),w(.012,.012,.16))),_n,d,{flat:1.1}),e.add(x(Nt(w(0,-.02,-.02),.03,.007,new Oe(0,Math.PI/2,0),6)),_n,d,{flat:1.1});break;case"broom":h(-.75,.55,.014,sn),e.add(x(Mt([[.02,-.72],[.09,-.95],[0,-.97]],c)),10586706,d,{flat:.95});break;case"fiddle":e.add(M(Et(w(0,-.27,.03),w(.1,.17,.035),c,6)),9390630,f,{flat:1.05}),e.add(M(it(w(0,-.06,.03),w(.03,.2,.03))),3811871,f),e.add(x(rt(w(0,.02,.02),w(0,-.58,.06),.006,.005,4)),5913894,d);break;case"bolt":e.add(M(rt(w(0,0,-.28),w(0,0,.32),.075,.075,c)),14996912,f,{flat:1}),e.add(M(it(w(0,-.17,.25),w(.018,.32,.18),new Oe(.1,0,0))),an.teal,f,{flat:1});break;case"whip":h(-.15,.9,.012,ai),e.add(x(rt(w(0,.9,.02),w(.15,1.05,-.2),.005,.004,3)),3877920,d),e.add(x(rt(w(.15,1.05,-.2),w(.25,.8,-.35),.004,.003,3)),3877920,d);break;case"candles":e.add(x(rt(w(-.12,-.03,0),w(.12,-.03,0),.008,.008,4)),sn,d);for(let l=0;l<(t?4:2);l++){const A=-.1+l*(.2/((t?4:2)-1)),C=.26+l%2*.05;e.add(x(rt(w(A,-.04,0),w(A*1.15,-.04-C,.01),.019,.023,6)),15785902,d,{flat:1.1})}break;case"rope":e.add(Nt(w(0,1.17,.02),.2,.035,new Oe(.15,0,.75),t?14:8),ph,p,{flat:.95}),e.add(Nt(w(0,1.17,.02),.17,.03,new Oe(.15,.1,.75),t?14:8),9401936,p,{flat:.95});break;case"scroll":e.add(x(rt(w(-.14,.01,.04),w(.14,.01,.04),.026,.026,c)),14997170,d,{flat:1.05}),e.add(Mt([[0,.74],[.025,.76],[.02,.86],[.012,.88]],6),3090981,u,{m:new wt().makeTranslation(-.19,0,.1)});break;case"spade":h(-.45,.75,.017,sn),e.add(x(it(w(0,-.6,.02),w(.19,.27,.02))),7171688,d,{flat:1}),e.add(x(rt(w(-.06,.78,.02),w(.06,.78,.02),.014,.014,4)),sn,d);break;case"laundry":e.add(Mt([[0,0],[.17,.01],[.2,.17],[.19,.18]],c,1,.75),11111001,u,{m:new wt().makeTranslation(.3,.83,.06),flat:.95}),e.add(Et(w(.3,1,.06),w(.16,.06,.12),c,5),aa,u,{flat:1.05});break;case"staves":for(let l=0;l<(t?6:3);l++)e.add(it(w(-.05+l*.03,1.25,-.17-l%2*.03),w(.05,.95,.018),new Oe(.08,0,.55+l*.02)),10253639,p,{flat:.95});e.add(it(w(.02,1.25,-.2),w(.25,.03,.07),new Oe(0,0,.55)),Pn,p);break;case"herbs":e.add(M(Mt([[0,0],[.16,.01],[.19,.07],[.18,.08]],c,1,.65)),10189384,f,{flat:.95});for(let l=0;l<(t?5:2);l++)e.add(M(Et(w(-.1+l*.05,.1,l%2*.03-.01),w(.04,.07,.04),5,4)),[6257214,8227914,9071264][l%3],f,{flat:1});break;case"staff":h(-.95,1,.018,ai),e.add(x(Et(w(0,1.03,.02),w(.035,.04,.035),6,5)),_n,d,{flat:1.1});break;case"bell":e.add(M(Mt([[0,-.03],[.03,-.05],[.055,-.12],[.085,-.2],[0,-.2]],c)),10581820,f,{flat:1.1}),e.add(x(rt(w(0,.02,0),w(0,-.2,.02),.012,.012,4)),sn,d),e.add(x(it(w(0,-.22,.02),w(.1,.04,.04))),Pn,d);break;case"book":e.add(M(it(w(-.04,.05,.04),w(.17,.23,.045),new Oe(-.2,0,.1))),4017994,f,{flat:.95}),h(-.83,.05,.014,ai);break}}let yn=null;function gh(){if(yn)return yn;const e=document.createElement("canvas"),n=128;e.width=e.height=n;const t=e.getContext("2d");t.fillStyle="#ebebeb",t.fillRect(0,0,n,n);let i=9173;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);t.lineCap="round";for(let a=0;a<150;a++){const o=r()*n,s=r()*n,f=14+r()*30,d=Math.PI/2+(r()-.5)*.5,p=r()>.5;t.strokeStyle=p?"rgba(255,250,240,"+(.05+r()*.08)+")":"rgba(60,50,45,"+(.03+r()*.05)+")",t.lineWidth=4+r()*7;for(const u of[-n,0,n])for(const c of[-n,0,n])t.beginPath(),t.moveTo(o+u,s+c),t.lineTo(o+u+Math.cos(d)*f,s+c+Math.sin(d)*f),t.stroke()}return yn=new gi(e),yn.colorSpace=zn,yn.wrapS=yn.wrapT=_i,yn}class vh{constructor(n,t){this.look=n,this.id=t,this.canvas.width=Kr,this.canvas.height=$r,this.ctx=this.canvas.getContext("2d"),this.tex=new gi(this.canvas),this.tex.colorSpace=zn,this.tex.anisotropy=4,this.paint()}canvas=document.createElement("canvas");ctx;tex;eyes=0;mouth=0;scale=1;paint(){uh(this.ctx,this.look,this.id,this.eyes,this.mouth),this.tex.needsUpdate=!0}set(n,t){return n===this.eyes&&t===this.mouth?!1:(this.eyes=n,this.mouth=t,this.paint(),!0)}sharpen(){this.scale!==2&&(this.scale=2,this.canvas.width=Kr*2,this.canvas.height=$r*2,this.tex.dispose(),this.tex.image=this.canvas,this.paint())}}const no=()=>({r:Array.from({length:11},()=>[0,0,0]),hy:0,hx:0}),io={fold:(e,n)=>{pe(e,1,-.35+.15*Math.sin(n*1.6),-1.35,-.15),pe(e,-1,-.45+.2*Math.sin(n*1.6+1),-1.2+.25*Math.sin(n*1.6),.15),e.r[Ne][0]+=.12,e.r[Xe][0]+=.2},scoop:(e,n)=>{const t=Math.sin(n*1.5);pe(e,1,-.5-.35*t,-.7,-.1),pe(e,-1,-.5-.35*t,-.7,.1),e.r[Ne][0]+=.3+.15*t,e.r[Xe][0]-=.1},write:(e,n)=>{pe(e,1,-.3,-1.3,-.08),pe(e,-1,-.45+.04*Math.sin(n*7),-1.35+.06*Math.sin(n*5.3),.2),e.r[Xe][0]+=.35},wipe:(e,n)=>{pe(e,1,-.45,-1.2,-.15),pe(e,-1,-.55+.12*Math.cos(n*3),-1.25+.12*Math.sin(n*3),.25),e.r[Xe][0]+=.15},lamp:(e,n)=>{pe(e,-1,-1.2+.08*Math.sin(n*1.2),-.5,.05),e.r[Xe][0]-=.25},carry:(e,n)=>{pe(e,1,-.2,-1.4,.05),pe(e,-1,-.15,-.3,.1),e.r[Ne][1]+=.08*Math.sin(n*.6)},grind:(e,n)=>{pe(e,1,-.3,-1.3,-.12),pe(e,-1,-.35+.1*Math.cos(n*3.4),-1.25+.12*Math.sin(n*3.4),.3),e.r[Xe][0]+=.3},scrub:(e,n)=>{const t=Math.sin(n*3.2);pe(e,-1,-.8+.3*t,-.5,.1),pe(e,1,-.5,-.6,.05),e.r[Ne][0]+=.45,e.r[Ne][1]+=.1*t},hammer:(e,n)=>{const t=Math.max(0,Math.sin(n*3.4));pe(e,-1,-.6-.9*t,-1.2+.4*t,.1),pe(e,1,-.45,-.9,-.1),e.r[Ne][0]+=.25,e.r[Xe][0]+=.3},peel:(e,n)=>{const t=Math.sin(n*1.4);pe(e,-1,-.5-.35*t,-1+.3*t,.1),pe(e,1,-.5-.3*t,-.8,-.2),e.r[Ne][0]+=.15+.08*t},weave:(e,n)=>{const t=Math.sin(n*2.2);pe(e,-1,-.6,-1+.25*t,-.1+.45*t),pe(e,1,-.6,-1,.1),e.r[Xe][0]+=.25,e.r[Xe][1]+=.2*t},give:(e,n)=>{const t=.5+.5*Math.sin(n*.9);pe(e,1,-.4-.6*t,-1.2+.6*t,-.1),e.r[Ne][0]+=.1*t},weigh:(e,n)=>{pe(e,-1,-1.05+.04*Math.sin(n*1.3),-.75,.05),pe(e,1,-.3,-1.2,-.1),e.r[Xe][0]-=.12},sew:(e,n)=>{const t=Math.max(0,Math.sin(n*2.4));pe(e,1,-.35,-1.3,-.12),pe(e,-1,-.45-.35*t,-1.25+.5*t,.25-.4*t),e.r[Xe][0]+=.35},pole:(e,n)=>{const t=Math.sin(n*1.1);pe(e,-1,-.6-.25*t,-.7+.3*t,.1),pe(e,1,-.7-.25*t,-.5,-.25),e.r[Ne][0]+=.2+.15*t},saw:(e,n)=>{const t=Math.sin(n*3);pe(e,-1,-.55+.35*t,-.75-.35*t,.05),pe(e,1,-.4,-.6,.05),e.r[Ne][0]+=.4,e.r[Xe][0]+=.2},keys:(e,n)=>{pe(e,-1,-.55,-1.25+.15*Math.sin(n*5),.1),e.r[Xe][0]+=.3},sweep:(e,n)=>{const t=Math.sin(n*2.2);pe(e,-1,-.45,-.9,.25+.3*t),pe(e,1,-.6,-.8,-.3+.25*t),e.r[Ne][0]+=.3,e.r[Ne][1]+=.25*t},fiddle:(e,n)=>{const t=Math.sin(n*2.6);pe(e,1,-1.3,-1.6,.35),pe(e,-1,-.6,-1+.5*t,.25+.3*t),e.r[Xe][2]+=.25,e.r[Xe][1]+=.3,e.r[Ne][1]+=.08*t},show:(e,n)=>{const t=.5+.5*Math.sin(n*1.1);pe(e,1,-.5-.5*t,-.6,.05),pe(e,-1,-.6-.4*t,-.6,-.05)},whip:(e,n)=>{const t=Math.max(0,Math.sin(n*1.6));pe(e,-1,-.5-1.2*t,-1+.6*t,.1)},dip:(e,n)=>{const t=Math.sin(n*1.5);pe(e,-1,-.5-.2*t,-.9-.3*t,.05),pe(e,1,-.4,-1.1,-.1),e.r[Ne][0]+=.25,e.r[Xe][0]+=.25},twist:(e,n)=>{const t=Math.sin(n*4);pe(e,1,-.55,-1.1+.2*t,-.1),pe(e,-1,-.55,-1.1-.2*t,.1),e.r[pi][1]+=.6*t,e.r[mi][1]-=.6*t,e.r[Xe][0]+=.2},dig:(e,n)=>{const t=Math.sin(n*1.3);pe(e,-1,-.7-.35*t,-.6,.05),pe(e,1,-.8-.3*t,-.4,-.3),e.r[Ne][0]+=.45+.2*t,e.r[dn][0]-=.25,e.r[Fn][0]+=.3},wring:(e,n)=>{const t=Math.sin(n*2.5);pe(e,1,-.55,-1.05,-.18),pe(e,-1,-.55,-1.05,.18),e.r[pi][1]+=.7*t,e.r[mi][1]+=.7*t,e.r[Ne][0]+=.15},tap:(e,n)=>{const t=Math.max(0,Math.sin(n*2));pe(e,-1,-.35-.25*t,-1+.2*t,.1),e.r[Xe][0]+=.15},read:(e,n)=>{pe(e,1,-.6,-1.2,-.2),pe(e,-1,-.3,-1,.1),e.r[Xe][0]+=.4+.03*Math.sin(n*.5)}};function pe(e,n,t,i,r,a=0){const o=n>0?Ta:ba,s=n>0?pi:mi;e.r[o][0]=t,e.r[o][1]=-n*a,e.r[o][2]=n*r,e.r[s][0]=i}class Sh{constructor(n){this.id=n;const t=this.look=qr[n%qr.length];this.nextBlink=1+n*.37%3;const i=Jr(t,n,!0),r=Jr(t,n,!1);this.headFine=Qr(t,!0),this.headCoarse=Qr(t,!1),this.triangles=i.triangles+this.headFine.index.count/3;const a=.19*t.wide+.035,o=.088*Math.min(t.wide,1.08),s=[[-1,w(0,.95,0)],[Wt,w(0,.18,0)],[Ne,w(0,Zr-1.13,0)],[Ne,w(a,1.39-1.13,0)],[Ta,w(.008,1.11-1.39,0)],[Ne,w(-a,1.39-1.13,0)],[ba,w(-.008,1.11-1.39,0)],[Wt,w(o,.92-.95,0)],[fn,w(0,.49-.92,0)],[Wt,w(-o,.92-.95,0)],[dn,w(0,.49-.92,0)]];for(const[d,p]of s){const u=new ol;u.position.copy(p),d>=0&&this.bones[d].add(u),this.bones.push(u)}this.bones[Xe].rotation.order="YXZ",this.bones[Ne].rotation.order="YXZ",this.g.add(this.bones[Wt]),this.g.updateMatrixWorld(!0);const f=new sl(this.bones);this.material=new tn({vertexColors:!0,map:gh(),roughness:.9,side:Yt}),this.body=new hr(i.build(),this.material),this.far=new hr(r.build(),this.material);for(const d of[this.body,this.far])d.bind(f),d.castShadow=!0,d.frustumCulled=!0,d.boundingSphere=new ll(w(0,.9,0),1.6),this.g.add(d);this.far.visible=!1,this.face=new vh(t,n),this.headMaterial=new tn({map:this.face.tex,roughness:.85}),this.head=new yt(this.headFine,this.headMaterial),this.head.castShadow=!0,this.head.position.set(0,-Zr,0),this.bones[Xe].add(this.head),this.g.scale.setScalar(t.tall*.98)}g=new Qt;bones=[];body;far;head;headFine;headCoarse;face;look;material;headMaterial;triangles;cur=no();yaw=0;headYaw=0;headPitch=0;phase=0;nextBlink=2;blinkT=-1;mouthT=0;stand=null;lod=!1;aimed=!1;setLod(n){n!==this.lod&&(this.lod=n,this.body.visible=!n,this.far.visible=n,this.head.geometry=n?this.headCoarse:this.headFine)}setAimed(n){this.aimed=n;for(const t of[this.material,this.headMaterial])t.emissive.set(n?5914918:0),t.emissiveIntensity=n?.55:1}faceTick(n,t,i){this.nextBlink-=n,this.nextBlink<=0&&(this.blinkT=0,this.nextBlink=2.2+(this.id*1.7+performance.now()*.0013)%3.6);let r=0;this.blinkT>=0&&(this.blinkT+=n,r=this.blinkT<.05?1:this.blinkT<.12?2:this.blinkT<.17?1:0,this.blinkT>=.17&&(this.blinkT=-1));let a=0;if(t){this.mouthT+=n;const o=Math.floor(this.mouthT*9);a=[1,2,1,0,2,1,1,0,2,0][(o+this.id)%10]}return i?this.face.set(r,a):!1}animate(n){const t=this.look,i=no(),r=n.motion?n.t+this.id*1.37:this.id*1.37,a=Io[t.prop]??[],o=t.stoop;pe(i,1,.05,-.15,.07),pe(i,-1,.05,-.15,.07),i.r[Ne][0]=.1*o,i.r[Xe][0]=-.12*o,o>0&&(i.r[fn][0]=-.05*o,i.r[dn][0]=-.05*o,i.r[In][0]=.08*o,i.r[Fn][0]=.08*o);const s=(u=!1,c=!1)=>{a[0]&&!c&&pe(i,1,...Oi[a[0]]),a[1]&&!u&&pe(i,-1,...Oi[a[1]])},f=n.mode;if(f==="walk"){const u=n.phase,c=t.garment==="dress"||t.garment==="cloak"&&t.sex==="f"&&!t.short,_=c?.36:.46,M=Math.sin(u),x=Math.cos(u);i.r[fn][0]=-_*M-.05,i.r[dn][0]=_*M-.05,i.r[In][0]=.15+.55*Math.max(0,-Math.sin(u-.9)),i.r[Fn][0]=.15+.55*Math.max(0,Math.sin(u-.9)),i.hy=-.025*Math.abs(x)+.01,i.r[Wt][1]=.08*M,i.r[Ne][1]=-.1*M,i.r[Ne][0]+=.05,pe(i,1,.32*M,-.25-.15*Math.max(0,-M),.08),pe(i,-1,-.32*M,-.25-.15*Math.max(0,M),.08),s(),(t.prop==="satchel"||t.prop==="staves"||t.prop==="sack")&&pe(i,-1,-.2,-1.3,.05)}else if(f==="sit"){const u=n.seat??.48;i.hy=u+.07-.95,i.r[fn][0]=-1.5,i.r[dn][0]=-1.5,i.r[In][0]=1.45,i.r[Fn][0]=1.45,i.r[fn][2]=.06,i.r[dn][2]=-.06,i.r[Ne][0]=.12+.12*o,pe(i,1,-.45,-.95,-.05),pe(i,-1,-.45,-.95,.05),n.motion&&(i.r[Ne][0]+=.015*Math.sin(r*1.4)),["read","sew","write","weave","fiddle"].includes(t.work)?io[t.work](i,r,1):s()}else if(f==="work")s(),io[t.work](i,r,1),i.hx=.012*Math.sin(r*.7);else if(f==="talk"){s(!1,!1);const u=a[1]?a[0]?0:1:-1;if(u!==0){const c=u;pe(i,c,-.35+.12*Math.sin(r*2.1),-1+.3*Math.sin(r*2.7),c*-.1)}i.r[Xe][0]+=.04*Math.sin(r*2.3),i.hx=.015*Math.sin(r*.6)}else if(f==="listen")pe(i,1,-.12,-.95,.02,.75),pe(i,-1,-.12,-.95,.02,.75),s(),i.r[Xe][2]=.08,i.hx=.02*Math.sin(r*.5);else if(f==="give")s(!0),pe(i,-1,-1.15,-.35,-.1),i.r[Ne][0]+=.12;else if(f==="carry")pe(i,1,-.3,-1.4,.05,.4),pe(i,-1,-.3,-1.4,.05,.4),s();else{s();const u=Math.sin(r*.45);i.hx=.028*u,i.r[Wt][2]=-.035*u,i.r[Ne][2]=.03*u,i.r[u>0?Fn:In][0]+=.12*Math.abs(u),i.r[u>0?dn:fn][0]-=.06*Math.abs(u),i.r[Ne][0]+=.012*Math.sin(r*1.6),i.r[Xe][1]+=.18*Math.sin(r*.21)}f==="lean"&&(i.r[Ne][0]-=.06,i.r[fn][0]=-.25,i.r[In][0]=.35),i.r[Xe][1]+=n.look,i.r[Xe][0]+=n.lookUp,n.speaking&&(i.r[Xe][0]+=.03*Math.sin(n.t*5.1));const d=1-Math.exp(-n.dt*(f==="walk"?18:7)),p=this.cur;for(let u=0;u<11;u++)for(let c=0;c<3;c++)p.r[u][c]+=(i.r[u][c]-p.r[u][c])*d;p.hy+=(i.hy-p.hy)*d,p.hx+=(i.hx-p.hx)*d;for(let u=0;u<11;u++){const c=this.bones[u],_=p.r[u];c.rotation.x=_[0],c.rotation.y=_[1],c.rotation.z=_[2]}this.bones[Wt].position.set(p.hx,.95+p.hy,0)}settle(n){this.animate({...n,dt:10})}}function Eh(e){return new Sh(e)}const Pt=Math.PI,Mh=.63,xh=1.05,ao=[{name:"at the counter",x:.55,z:-1.35,face:Pt-.55,pose:"work",owner:!0},{name:"by the lantern",x:-1.15,z:-1.15,face:.55,pose:"idle"},{name:"at the side table",x:1.75,z:.75,face:Pt/2,pose:"work",owner:!0},{name:"on the bench",x:-3.1,z:-.98,face:0,pose:"sit",seat:Mh},{name:"near the door",x:1.6,z:2.6,face:-2.6,pose:"listen"}],ro={cloth:e=>[{name:"at the table",x:1.15,z:-.55,face:-Pt/2,pose:"work",owner:!0},e[1],{name:"by the curtain",x:-2,z:.2,face:.6,pose:"listen"},e[3],e[4]],oven:e=>[{name:"at the oven",x:-1.4,z:-1.6,face:-2.4,pose:"work",owner:!0},e[0],{name:"by the loaves",x:1.2,z:-1.2,face:-.4,pose:"idle"},e[2],e[4]],jars:e=>[{name:"at the shelves",x:2.85,z:-1.8,face:Pt/2,pose:"work",owner:!0},e[0],e[1],e[3],e[4]],bell:e=>[{name:"by the bell frame",x:-1.35,z:-1,face:-.9,pose:"work",owner:!0},e[0],e[2],e[3],e[4]],weaver:e=>[{name:"at the loom",x:-2.6,z:.25,face:Pt,pose:"work",owner:!0},e[0],e[2],{name:"by the window",x:.9,z:-1.1,face:.3,pose:"idle"},e[4]],bed:e=>[e[0],e[1],{name:"on the bed edge",x:-2.15,z:1.5,face:Pt/2,pose:"sit",seat:xh-.42},e[2],e[4]],wheel:e=>[{name:"by the millstone",x:.6,z:-1.6,face:.2,pose:"work",owner:!0},e[1],e[3],{name:"by the sacks",x:-2.9,z:2.2,face:1.2,pose:"idle"},e[4]],bath:e=>[{name:"by the tub",x:-1.5,z:2.6,face:-2.2,pose:"work",owner:!0},e[0],{name:"at the basin",x:1.3,z:-1.4,face:.4,pose:"idle"},e[2],e[4]]};function Th(e){let n=ao;const t=e.id==="weaver"?"weaver":["lodgings","widow","inn"].includes(e.id)?"bed":e.kind??"";return ro[t]&&(n=ro[t](ao)),n}function bh(e){const n=e.door??1,t=n>0?Pt/2:-Pt/2;return[{name:"in the doorway",x:e.x+n*5.4,z:e.z+.2,face:t,pose:"idle",owner:!0},{name:"beside the door",x:e.x+n*5.55,z:e.z-2.4,face:t-n*.35,pose:"lean"},{name:"on the step",x:e.x+n*7.1,z:e.z+1.5,face:-t+n*.5,pose:"talk"},{name:"at the corner",x:e.x+n*6.4,z:e.z+4.4,face:t-n*.7,pose:"listen"},{name:"in the lane",x:e.x+n*8.2,z:e.z-1,face:-t-n*.3,pose:"idle"}]}const wh={market:[{name:"behind the stall",x:-8,z:-3.45,face:0,pose:"work",owner:!0},{name:"behind the far stall",x:7,z:-3.45,face:0,pose:"work",owner:!0},{name:"on the bench",x:.3,z:-7.05,face:0,pose:"sit",seat:.62},{name:"at the stall",x:-7.2,z:-.35,face:Pt+.3,pose:"talk"},{name:"by the fountain stones",x:2.6,z:.8,face:-2.4,pose:"listen"}],gate:[{name:"by the gate post",x:2.5,z:63.2,face:Pt,pose:"idle",owner:!0},{name:"under the arch",x:-1.8,z:71.2,face:Pt-.4,pose:"lean"},{name:"on the bench",x:-5.3,z:55.95,face:Pt,pose:"sit",seat:.51},{name:"by the lodge wall",x:-3.2,z:66.5,face:2.4,pose:"talk"}],bridge:[{name:"on the bank",x:-28.4,z:-7.8,face:-Pt/2,pose:"work",owner:!0},{name:"at the bridge rail",x:-33.2,z:-4.95,face:Pt,pose:"lean"},{name:"at the bridge end",x:-28.2,z:-1.2,face:-Pt/2-.4,pose:"idle"},{name:"on the bridge",x:-36.4,z:-2.1,face:.6,pose:"talk"}],cemetery:[{name:"among the graves",x:-25.2,z:-76.3,face:.3,pose:"work",owner:!0},{name:"by the churchyard gate",x:-23.8,z:-68.2,face:Pt-.3,pose:"idle"},{name:"under the yew",x:-32.6,z:-69.3,face:-.7,pose:"lean"},{name:"on the path",x:-20.6,z:-70.4,face:-Pt/2,pose:"listen"}]};function Ah(e){return wh[e.id]??bh(e)}function Rh(e,n,t){const i=Math.floor(n/4)+1,r=n%4*(Pt/2)+i*.6,a=t?1.1+i*.5:1.3+i*.8;let o=e.x+Math.sin(r)*a,s=e.z+Math.cos(r)*a;return t&&(o=Math.max(-3.4,Math.min(3.4,o)),s=Math.max(-1.2,Math.min(3.4,s))),{name:"nearby",x:o,z:s,face:Math.atan2(e.x-o,e.z-s),pose:n%2?"listen":"talk"}}function Ch(e,n,t,i){const r=n?Th(e):Ah(e),a=new Map,o=new Set,s=[...t].sort((f,d)=>+(i(d)===e.id)-+(i(f)===e.id)||f-d);for(const f of s){const d=i(f)===e.id;let p=r.findIndex((u,c)=>!o.has(c)&&(d?!0:!u.owner));if(p<0&&(p=r.findIndex((u,c)=>!o.has(c))),p>=0){o.add(p);const u=r[p];a.set(f,{...u,pose:u.pose==="work"&&!d?"idle":u.pose})}else a.set(f,Rh(n?{x:0,z:.8}:r[r.length-1],a.size-r.length,n))}return a}const Zt=(e,n,t,i,r,a,o,s,f,d,p,u,c,_,M)=>({t:e,az:n,el:t,sun:i,sunPower:r,haze:a,top:o,glow:s,fog:f,fogDensity:d,hemiSky:p,hemiGround:u,hemiPower:c,exposure:_,lamps:M}),Ri=[Zt(0,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Zt(300,200,18,10466518,.38,2899020,1121322,3820124,2042936,.014,8032179,2764854,1.2,1.1,1),Zt(360,95,2,15902330,.75,13081222,5334911,15970442,9276044,.0125,10135480,4603190,.85,1.1,.5),Zt(480,120,14,16765600,1.7,14073504,8363958,16767406,12562072,.0095,16769988,7040870,1.45,1.12,0),Zt(720,182,30,16773334,2.45,14273973,8366019,16773592,13222061,.007,16773340,8093810,1.7,1.08,0),Zt(960,235,15,16767395,2.15,14467482,8823732,16766364,13152914,.008,16770237,7761758,1.55,1.12,0),Zt(1050,255,5,16756066,1.75,14921092,8229796,16756848,13082240,.0092,16765606,7167824,1.3,1.16,.25),Zt(1125,268,-2,15764058,.55,13142648,5004920,15899242,9403e3,.0115,13215648,4077622,.95,1.18,.75),Zt(1170,280,-9,9412552,.4,5597322,2505306,9074064,4082530,.013,8360890,2961720,1.2,1.15,1),Zt(1320,140,24,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Zt(1440,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1)];function qn(e,n,t){const i=(a,o)=>a>>o&255,r=a=>Math.round(i(e,a)+(i(n,a)-i(e,a))*t);return r(16)<<16|r(8)<<8|r(0)}const Ph=(e,n,t)=>e+(n-e)*t;function yh(e,n,t){let i=(n-e+540)%360-180;return e+i*t}function Lh(e,n){const t=(e%1440+1440)%1440;let i=0;for(;i<Ri.length-2&&Ri[i+1].t<=t;)i++;const r=Ri[i],a=Ri[i+1],o=(t-r.t)/(a.t-r.t),s=o*o*(3-2*o),f={t};for(const d of Object.keys(r))d!=="t"&&(d==="az"?f.az=yh(r.az,a.az,s):["sun","haze","top","glow","fog","hemiSky","hemiGround"].includes(d)?f[d]=qn(r[d],a[d],s):f[d]=Ph(r[d],a[d],s));return Dh(f,n)}const oo=9279388,Uh=6253684;function Dh(e,n){if(n==="rain"){const t=Math.max(0,Math.min(1,(e.el+4)/12));return{...e,sunPower:e.sunPower*.45,sun:qn(e.sun,13161180,.35),haze:qn(e.haze,oo,.4*t),top:qn(e.top,Uh,.55*t),fog:qn(e.fog,oo,.45*t),fogDensity:e.fogDensity*1.45,hemiSky:qn(e.hemiSky,12043209,.4),hemiPower:e.hemiPower*.82,exposure:e.exposure*.97}}return n==="dry"?{...e,el:e.el>0?e.el*.85:e.el,sunPower:e.sunPower*1.12,fogDensity:e.fogDensity*.85,exposure:e.exposure*1.02}:{...e,fogDensity:e.fogDensity*.95}}function Ih(e){const n=Math.max(e.el,6)*Math.PI/180,t=e.az*Math.PI/180;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}function Nh(e){const n=e.el*Math.PI/180,t=e.az*Math.PI/180;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}const so=e=>Math.atan2(Math.sin(e),Math.cos(e));class Oh{constructor(n,t){this.host=n,this.state=t,ah(),this.renderer=new ju({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=zn,this.renderer.toneMapping=To,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ma,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,n.append(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-label","Veynholm"),zr("roof"),zr("stone"),this.floorTex=Ai("/art/material-3.webp"),this.mats={plain:new tn({vertexColors:!0,roughness:.91,side:Yt}),roof:new tn({map:Ai("/art/material-2.webp"),vertexColors:!0,roughness:.78}),ground:new tn({vertexColors:!0,roughness:.85}),light:new tn({vertexColors:!0,emissive:13799739,emissiveIntensity:.42})},this.mats.wood=new tn({map:Ai("/art/material-1.webp"),vertexColors:!0,roughness:.87}),this.mats.plaster=new tn({map:Ai("/art/material-0.webp"),vertexColors:!0,roughness:.96,side:Yt}),this.mats.foliage=new tn({map:th(),vertexColors:!0,side:Yt,alphaTest:.39,roughness:.96}),this.scene.add(this.sky.g),this.pmrem=new ma(this.renderer);const i=new yt(this.sky.g.geometry,this.sky.g.material);this.envScene.add(i),this.scene.background=new Ke(13675141),this.scene.fog=new fl(12823697,.0085),this.hemi=new dl(16770758,7439488,1.75),this.scene.add(this.hemi,this.roomLamp);for(let s=0;s<4;s++){const f=new pr(16754768,0,12,1.7);this.lamps.push(f),this.scene.add(f)}this.sun=new ul(16764816,2.25),this.sun.position.set(-75,47,-48),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-95,right:95,top:98,bottom:-99,near:.5,far:260}),this.sun.shadow.normalBias=.065,this.sun.shadow.bias=-15e-5,this.scene.add(this.sun,this.exterior,this.room),this.makeTown();const r=new cn(this.mats);r.box(0,-.12,0,3.8,.24,22,Lt),r.box(0,3.24,0,4,.34,22,bt);for(const s of[-1,1]){r.box(s*1.95,1.56,0,.26,3.2,22,Lt),r.box(0,1.52,s*10.8,3.85,3.1,.2,Lt);for(let f=-9;f<10;f+=3)r.box(s*1.73,1.49,f,.24,3,.26,qe),r.beam([s*1.74,2.4,f],[s*.97,3.1,f],.18,qe),s===1&&r.box(0,3.05,f,3.55,.23,.26,bt)}for(const s of[-1,1]){for(let f=0;f<4;f++)r.box(0,.1+f*.105,s*(8.7+f*.44),1.85,.2+f*.21,.48,Lt);r.box(0,1.35,s*10.62,1.78,2.55,.15,qe),hi(r,-1.69,2.06,s*6.4)}En(r,1.2,2.45),En(r,1.15,3.52),this.tunnelRoom.add(r.done()),this.scene.add(this.tunnelRoom),this.tunnelRoom.visible=!1;const a=new Float32Array(360*6);for(let s=0;s<a.length;s+=6){let f=(Ye()-.5)*38,d=Ye()*19,p=(Ye()-.5)*38;a.set([f,d,p,f-.045,d+.43,p],s)}const o=new xn;o.setAttribute("position",new Gn(a,3)),this.rain=new mr(o,new hl({color:15326930,transparent:!0,opacity:.26,depthWrite:!1})),this.scene.add(this.rain),this.actors=Zi.map(s=>Eh(s.id)),this.actors.forEach(s=>{const f=new yt(new Vn(1.05,1.1),new Ui({map:Uo(),transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.038,s.g.add(f),this.scene.add(s.g)}),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(n),this.renderer.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.disposing=!0}),this.renderer.domElement.addEventListener("webglcontextrestored",()=>{this.disposing=!1,this.draw(0)}),this.sync(!0),this.draw(0)}renderer;scene=new _r;exterior=new Qt;room=new Qt;camera=new On(64,1,.08,280);mats;floorTex;sky=Ju();cart=new Qt;awning=new Qt;dog=new Qt;stool=new Qt;boat=new Qt;actors=[];speaking=-1;clock=0;talkUntil=0;actorPlace="";shadowDue=-1;closeup=null;closeLast=0;closeRunning=!1;wheel=new Qt;rain;sun;hemi;lamps=[];roomLamp=new pr(16756838,0,11,1.7);townLanterns=[];roomLanterns=[];lastSun=new Ve;pmrem=null;envScene=new _r;envTarget=null;envKey="";ground=null;last="";lastResident="";state;frame=0;distance=0;move={x:0,z:0};keys=new Set;paused=!0;motion=!0;quality=1;sensitivity=1;onPlace=()=>{};onStep=()=>{};disposing=!1;indoor="";walkPhase=0;windowView=new Hn(240,192);windowMaterial=new Ui({map:this.windowView.texture});tunnelRoom=new Qt;roomAssets=null;ro=null;resize(){const n=this.host.clientWidth||innerWidth,t=this.host.clientHeight||innerHeight;this.renderer.shadowMap.enabled=this.quality!==0,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality===0?.68:1.4)),this.renderer.setSize(n,t,!1),this.camera.far=this.quality===0?135:280,this.camera.aspect=n/t,this.camera.fov=n<t?Math.min(110,2*Math.atan(Math.tan(40*Math.PI/180)/(n/t))*180/Math.PI):64,this.camera.updateProjectionMatrix()}makeTown(){const n=new cn(this.mats,!0);this.exterior.add(n.group),sh(n,this.exterior,this.floorTex),this.townLanterns=n.lanterns.slice();let t=0;this.exterior.traverse(u=>{const c=u.geometry;c?.parameters?.width&&c.parameters.width*c.parameters.height>t&&(t=c.parameters.width*c.parameters.height,this.ground=u)});const i=new cn(this.mats);i.box(0,.82,0,1.48,.21,2.6,bt);for(const u of[-1,1])i.box(u*.78,1.18,0,.1,.7,2.6,9005643),i.cyl(u*.91,.59,.22,.57,.57,.14,bt,15,Math.PI/2),i.cyl(u*1.01,.59,.22,.4,.4,.055,9337184,12,Math.PI/2),i.beam([u*.53,.72,-1],[u*.63,.9,-3],.13);En(i,0,.55,1),i.box(0,1.12,-.55,1,.42,.9,10718313),this.cart.add(i.done()),this.exterior.add(this.cart);const r=new cn(this.mats),a=Qi[0];r.box(0,(a.top+a.bottom)/2,0,3.8,a.top-a.bottom,.045,9926233);for(let u=0;u<7;u++)r.box(-1.72+u*.57,2.7,0,.58,.055,2.6,u%2?10706501:13085571,.17);r.beam([-1.9,0,-1.1],[-1.9,2.95,-1.1],.1),r.beam([1.9,0,-1.1],[1.9,2.95,-1.1],.1),this.awning.add(r.done()),this.awning.position.set(Qi[0].x,0,Qi[0].z),this.exterior.add(this.awning),n.box(1.4,.57,-7.2,3.8,.18,.7,qe);for(const u of[-1,1])n.box(1.4+u*1.4,.3,-7.2,.22,.6,.6,qe);n.cyl(3.9,.35,-6.8,.51,.39,.66,8477499,12);const o=new cn(this.mats);o.box(0,.7,0,.72,.15,.68,8675391);for(const u of[-1,1])for(const c of[-1,1])o.beam([u*.32,.02,c*.3],[u*.25,.69,c*.24],.1);this.stool.add(o.done()),this.stool.position.set(-11.8,0,21),this.exterior.add(this.stool);const s=new cn(this.mats);s.cyl(0,.1,0,.22,.13,.12,10583117,3),s.beam([0,.14,0],[0,.44,0],.022),this.boat.add(s.done()),this.exterior.add(this.boat);const f=new cn(this.mats),d=new Fi(.28,1);d.scale(.69,.86,1.55),f.add(d,0,.44,0,8873035),f.add(new Fi(.19,1),0,.68,.34,9990222);for(const u of[-1,1])for(const c of[-1,1])f.beam([u*.11,.05,c*.21],[u*.13,.43,c*.21],.08,7361339);f.beam([0,.46,-.36],[0,.7,-.58],.065,7361339),this.dog.add(f.done()),this.exterior.add(this.dog);const p=new cn(this.mats);for(const u of[-.54,.54])for(let c=0;c<20;c++){const _=c*Math.PI/10,M=(c+1)*Math.PI/10;p.beam([u,2.6*Math.cos(_),2.6*Math.sin(_)],[u,2.6*Math.cos(M),2.6*Math.sin(M)],.19),c%2===0&&p.beam([u,0,0],[u,2.6*Math.cos(_),2.6*Math.sin(_)],.13),u>0&&p.box(0,2.65*Math.cos(_),2.65*Math.sin(_),1.5,.42,.18,7361080,_)}this.wheel.add(p.done()),this.wheel.position.set(-41.4,2.6,-7.2),this.exterior.add(this.wheel),n.done()}makeRoom(n){this.roomAssets&&(this.room.remove(this.roomAssets),this.roomAssets.traverse(f=>{f instanceof yt&&f.geometry.dispose()}));const t=lh(n,this.mats);this.roomLanterns=t.lanterns.map(([f,d,p])=>[f+n.x,d,p+n.z]);const i=new On(67,1.25,.1,180);i.position.set(n.x,2.4,n.z-(n.id==="cathedral"?10:6.7)),i.lookAt(n.x-.9,3.8,i.position.z-21);const r=this.renderer.getRenderTarget(),a=this.exterior.visible,o=this.sky.g.visible;this.room.visible=!1,this.exterior.visible=!0,this.sky.g.visible=!0,this.renderer.setRenderTarget(this.windowView),this.renderer.render(this.scene,i),this.renderer.setRenderTarget(r),this.exterior.visible=a,this.sky.g.visible=o,this.room.visible=!0;const s=new yt(new Vn(2.05,1.88),this.windowMaterial);s.position.set(0,2.4,-4.731),this.roomAssets=t.done(),this.roomAssets.add(s),this.room.add(this.roomAssets),this.room.position.set(n.x,0,n.z)}sync(n=!1){const t=this.state,i=t.flags.tunnel?"tunnel":t.inside?t.place:"outside";if(i!==this.last||n){if(t.inside&&!t.flags.tunnel){const a=rn.find(o=>o.id===t.place);this.makeRoom(a),(Math.abs(t.x-a.x)>4.4||Math.abs(t.z-a.z)>4.4)&&(t.x=a.x,t.z=a.z+3.4,t.yaw=0,t.pitch=0)}this.exterior.visible=!t.inside,this.sky.g.visible=!t.inside,this.room.visible=t.inside&&!t.flags.tunnel,this.tunnelRoom.visible=!!t.flags.tunnel,this.last=i,this.lastResident="",this.renderer.shadowMap.needsUpdate=!0}const r=i+"-"+Math.floor(t.time/2)+"-"+t.flags.fees+"-"+t.flags.leena;if(r!==this.lastResident){const a=n||this.actorPlace!==i;this.actorPlace=i,this.lastResident=r,this.placeActors(a)}}placeActors(n){const t=this.state,i=Mi(t),r=new Map;for(let a=0;a<Zi.length;a++){const o=pl(t,a),s=this.actors[a];if(s.g.visible=!t.flags.tunnel&&(t.inside?o===t.place:!0),!s.g.visible)continue;const f=!t.inside&&!!gr(t,a);s.body.castShadow=s.far.castShadow=s.head.castShadow=!f,r.set(o,[...r.get(o)??[],a])}for(const[a,o]of r){const s=vr(a),f=rn.find(u=>u.id===a),d=!t.inside&&a==="market"?o.filter(u=>[5,19,20].includes(u)):[],p=Ch(f??{id:a,x:s.x,z:s.z},t.inside,o.filter(u=>!d.includes(u)),u=>Zi[u].home);for(const[u,c]of p)this.actors[u].stand={x:t.inside?s.x+c.x:c.x,z:t.inside?s.z+c.z:c.z,y:0,face:c.face,pose:c.pose,seat:c.seat};for(const u of d){const c=this.actors[u];u===19&&i>=1047&&i<1095?c.stand=t.flags.room?{x:2.45,z:-7.05,y:0,face:-.2,pose:"sit",seat:.62}:{x:4.85,z:-5,y:0,face:-.2,pose:"sit",seat:.93}:u===19&&(c.stand={x:3.4,z:-2.6,y:0,face:-.6,pose:"work"}),u===20&&(c.stand={x:-6.3,z:-10.65,y:0,face:1.4,pose:"work"}),u===5&&(c.stand={x:4.5,z:-4.3,y:0,face:2.6,pose:"listen"})}}for(const a of this.actors){if(!a.g.visible||!a.stand)continue;const o=a.stand,s=Math.hypot(a.g.position.x-o.x,a.g.position.z-o.z)>12;(n||s)&&(a.g.position.set(o.x,o.y,o.z),a.yaw=o.face,a.headYaw=0,a.g.rotation.y=a.yaw,a.settle(this.drive(a,o.pose==="work"&&this.motion?"work":o.pose,0)))}this.renderer.shadowMap.needsUpdate=!0,this.shadowDue=this.clock+5}drive(n,t,i){return{mode:t,seat:n.stand?.seat,t:this.clock,dt:i,phase:n.phase,motion:this.motion,look:n.headYaw,lookUp:n.headPitch,speaking:!1}}setAimed(n,t){(typeof n=="number"?this.actors[n]:n)?.setAimed(t)}isSpeaking(n){return this.speaking===n||n===this.state.dialogue&&performance.now()/1e3<this.talkUntil}animateActor(n,t,i){if(!n.g.visible)return;const r=this.state,a=this.camera.position,o=r.inside?null:gr(r,t),s=n.stand,f=n.g.position;let d=s?.pose??"idle",p=s?.face??n.yaw;if(o){const x=Math.hypot(o.x-f.x,o.z-f.z);x<2&&(n.phase+=x/1.35*Math.PI*2),f.set(o.x,0,o.z),p=o.yaw,d="walk"}else if(s){const x=s.x-f.x,h=s.z-f.z,l=Math.hypot(x,h);if(l>.04&&i>0){const A=Math.min(l,i*1.3);f.x+=x/l*A,f.z+=h/l*A,f.y=l<.5?s.y:0,n.phase+=A/1.35*Math.PI*2,p=Math.atan2(x,h),d="walk"}else f.y=s.y}{const x=f.x-a.x,h=f.z-a.z,l=Math.hypot(x,h);if(l<.85){const A=l>.01?.85/l:0;f.x=a.x+(A?x*A:.85),f.z=a.z+h*A}}const u=Math.hypot(a.x-f.x,a.z-f.z),c=u<4&&d!=="walk",_=this.isSpeaking(t);if(n.setLod(u>22),c){const x=Math.atan2(a.x-f.x,a.z-f.z);d!=="sit"&&(p=x,d=_?"talk":"listen");const h=so(x-n.yaw);n.headYaw+=(xi.clamp(h,-1.2,1.2)-n.headYaw)*(1-Math.exp(-i*14)),n.headPitch+=(xi.clamp((a.y-1.6*n.g.scale.y-f.y)/Math.max(u,.5),-.4,.4)-n.headPitch)*(1-Math.exp(-i*8))}else n.headYaw+=(0-n.headYaw)*(1-Math.exp(-i*4)),n.headPitch+=(0-n.headPitch)*(1-Math.exp(-i*4));n.yaw+=so(p-n.yaw)*(1-Math.exp(-i*(d==="walk"?10:5))),n.g.rotation.y=n.yaw,c&&(n.headYaw=xi.clamp(n.headYaw,-1.2,1.2));const M=this.drive(n,d,i);M.speaking=_,n.animate(M),n.faceTick(i,_,u<9)}look(n,t){this.paused||(this.state.yaw-=n*.004*this.sensitivity,this.state.pitch=xi.clamp(this.state.pitch-t*.003*this.sensitivity,-1.13,1.13))}allowed(n,t){if(this.state.flags.tunnel)return Math.abs(n)<1.52&&Math.abs(t)<10.3;if(this.state.inside){const i=vr(this.state.place),r=fh(rn.find(a=>a.id===this.state.place));return Math.abs(n-i.x)<r.x&&Math.abs(t-i.z)<r.z}return!ch(n,t)}draw(n){if(this.disposing)return;const t=this.state;this.sync();const i=t.time*.17,r=Mi(t),a=t.weather==="rain";this.sky.g.visible=!t.inside&&this.quality!==0,this.sky.g.position.set(t.x,0,t.z),this.sky.uniforms.time.value=t.time,this.cart.position.set(r>=1095?-11.6:4.9,0,r>=1095?39:-5),this.cart.rotation.y=r>=1095?.6:.18,this.awning.rotation.x=a&&r>=1059&&r<1095&&!t.flags.pole?.12:0,this.dog.position.set(r>=1059?4.8:-4,0,r>=1059?-6.5:5.4),this.dog.rotation.y=r>=1059?-.8:1,this.stool.rotation.z=Math.floor(t.time/1440)===0?-.08:0,this.boat.visible=Math.floor(t.time/1440)>0,this.boat.position.set(Math.floor(t.time/1440)>1?-34:-11.5,.04,Math.floor(t.time/1440)>1?18:21.3);let o=this.move.x+(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=this.move.z+(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0);if(!this.paused&&!t.chair&&(o||s)){const f=Math.max(1,Math.hypot(o,s)),d=n*2.05/f,p=(Math.cos(t.yaw)*o-Math.sin(t.yaw)*s)*d,u=(-Math.sin(t.yaw)*o-Math.cos(t.yaw)*s)*d;if(this.allowed(t.x+p,t.z)&&(t.x+=p),this.allowed(t.x,t.z+u)&&(t.z+=u),this.distance+=d,this.distance>.95&&(this.distance=0,this.onStep()),!t.inside){const c=this.nearest();c!==t.place&&(t.place=c,t.visited.includes(c)||t.visited.push(c),this.onPlace())}}this.camera.position.set(t.x,t.chair?1.12:1.68,t.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.wheel.rotation.x=Mi(t)<1090?i*3.1:i*.65,this.rain.visible=!t.inside&&t.weather==="rain"&&this.quality!==0&&this.motion,this.rain.visible&&this.rain.position.set(t.x,4-t.time*15%8,t.z),this.closeup=null,this.clock+=n,this.shadowDue>0&&this.clock>this.shadowDue&&(this.shadowDue=-1,this.renderer.shadowMap.needsUpdate=!0),this.actors.forEach((f,d)=>this.animateActor(f,d,n)),this.applyLight(),this.renderer.render(this.scene,this.camera)}applyLight(){const n=this.state,t=Mi(n),i=Lh(t,n.weather),r=Ih(i),a=Nh(i),o=this.scene.fog,s=this.scene.background,f=this.quality===0,d=this.mats.light;this.renderer.toneMappingExposure=i.exposure,this.sun.color.set(i.sun),this.sun.position.set(r[0]*110,r[1]*110,r[2]*110);const p=new Ve(...r);p.dot(this.lastSun)<Math.cos(2*Math.PI/180)&&(this.lastSun.copy(p),this.renderer.shadowMap.needsUpdate=!0),d.emissiveIntensity=.42+1.6*i.lamps;const u=Math.max(0,Math.min(1,(i.el+3)/15));if(n.inside&&!n.flags.tunnel){this.sun.intensity=.25+.35*u*(n.weather==="rain"?.6:1),this.hemi.color.set(14205604),this.hemi.groundColor.set(2760985),this.hemi.intensity=.28+.3*u;const h=this.roomLanterns[0];this.roomLamp.intensity=f?0:9+5*(1-u),h&&this.roomLamp.position.set(h[0],h[1]+.05,h[2]),this.scene.environmentIntensity=.12,s.set(2761241),o.color.set(2761241),o.density=.02,this.renderer.toneMappingExposure=1.12;for(const l of this.lamps)l.intensity=0;return}if(this.roomLamp.intensity=0,this.scene.environmentIntensity=.55,n.flags.tunnel){this.scene.environmentIntensity=.05,this.sun.intensity=.05,this.hemi.intensity=.22;const h=new Ve(-1.69,2.06,n.z>0?6.4:-6.4);this.lamps[0].position.copy(h),this.lamps[0].intensity=f?0:10;for(const l of this.lamps.slice(1))l.intensity=0;s.set(1446671),o.color.set(1446671),o.density=.05;return}this.sun.intensity=i.sunPower,this.hemi.color.set(i.hemiSky),this.hemi.groundColor.set(i.hemiGround),this.hemi.intensity=i.hemiPower,s.set(i.fog),o.color.set(i.fog),o.density=i.fogDensity;const c=this.sky.uniforms;c.haze.value.set(i.haze),c.zenith.value.set(i.top),c.light.value.set(i.glow),c.sunDir.value.set(...a);const _=(h,l)=>Math.exp(-(((t-h)/l)**2));if(c.band.value=Math.min(1,.95*_(1080,75)+.55*_(380,55)),c.cover.value=n.weather==="rain"?.95:n.weather==="wind"?.55:.2,c.night.value=Math.max(0,Math.min(1,(-i.el-4)/8)),this.updateEnvironment(t,n.weather),this.ground){const h=this.ground.material,l=n.weather==="rain";h.roughness=l?.36:.74,h.metalness=l?.12:0,h.color.set(l?9341570:12762544)}const x=!f&&i.lamps>.05?this.townLanterns.map(h=>({p:h,d:(h[0]-n.x)**2+(h[2]-n.z)**2})).sort((h,l)=>h.d-l.d).slice(0,4):[];this.lamps.forEach((h,l)=>{const A=x[l];h.intensity=A?26*i.lamps:0,A&&h.position.set(A.p[0],A.p[1]-.1,A.p[2])})}updateEnvironment(n,t){if(!this.pmrem||this.quality===0){this.scene.environment=null;return}const i=t+":"+Math.floor(n/6);if(i===this.envKey)return;this.envKey=i;const r=this.envTarget;this.envTarget=this.pmrem.fromScene(this.envScene,0,.1,400),this.scene.environment=this.envTarget.texture,r?.dispose()}sketch(){this.draw(0);const n=document.createElement("canvas");n.width=300,n.height=160;const t=n.getContext("2d",{willReadFrequently:!0});t.drawImage(this.renderer.domElement,0,0,n.width,n.height);const i=t.getImageData(0,0,n.width,n.height),r=i.data,a=new Float32Array(n.width*n.height);for(let o=0;o<a.length;o++)a[o]=.28*r[o*4]+.55*r[o*4+1]+.17*r[o*4+2];for(let o=0;o<n.height;o++)for(let s=0;s<n.width;s++){const f=o*n.width+s,d=Math.abs(a[f]-a[Math.max(0,f-1)])+Math.abs(a[f]-a[Math.max(0,f-n.width)]),p=Math.min(1,d/65+(a[f]<115&&(s+o)%6===0?.34:0));r[f*4]=229-136*p,r[f*4+1]=211-135*p,r[f*4+2]=170-115*p}return t.putImageData(i,0,0),n.toDataURL("image/webp",.68)}frameResident(n){this.sync();const t=this.actors[n];if(!t?.g.visible)return;const i=this.state,r=t.g.position,a=this.host.clientWidth<700,o=new On(a?50:42,this.camera.aspect,.08,280);let s=i.x-r.x,f=i.z-r.z;const d=Math.hypot(s,f);d<.2?(s=Math.sin(t.yaw),f=Math.cos(t.yaw)):(s/=d,f/=d),t.yaw=Math.atan2(s,f),t.g.rotation.y=t.yaw,t.headYaw=0,t.headPitch=0,t.setLod(!1),t.face.sharpen(),this.talkUntil=performance.now()/1e3+2.6;const p=t.stand?.pose==="sit"?"sit":"talk";t.settle(this.drive(t,p,0)),t.g.updateMatrixWorld(!0);const u=t.bones[2].getWorldPosition(new Ve);u.y+=.16*t.g.scale.y;const c=a?1.45:1.6;o.position.set(u.x+s*c+f*.16,u.y+.02,u.z+f*c-s*.16);const _=a?0:.45;o.lookAt(u.x-f*_,u.y-(a?.34:.12),u.z+s*_),o.updateProjectionMatrix(),this.closeup={id:n,cam:o},this.renderer.render(this.scene,o),this.closeRunning||(this.closeRunning=!0,this.closeLast=performance.now(),requestAnimationFrame(this.closeTick))}closeTick=n=>{const t=this.closeup;if(!t||this.disposing||!this.renderer.domElement.isConnected||!document.querySelector(".conversation")){this.closeRunning=!1;return}const i=(n-this.closeLast)/1e3;if(i>=1/24){this.closeLast=n;const r=this.actors[t.id],a=this.isSpeaking(t.id),o=r.stand?.pose==="sit"?"sit":a?"talk":"listen";this.clock+=Math.min(i,.1);const s=this.drive(r,o,Math.min(i,.1));s.speaking=a;const f=r.faceTick(Math.min(i,.1),a,!0);(this.motion||f||a)&&(r.animate(s),this.renderer.render(this.scene,t.cam))}requestAnimationFrame(this.closeTick)};dispose(){this.disposing=!0,this.ro?.disconnect(),this.windowView.dispose(),this.windowMaterial.dispose();const n=new Set,t=new Set,i=new Set;this.scene.traverse(r=>{if(r instanceof yt||r instanceof mr){n.add(r.geometry);for(const a of Array.isArray(r.material)?r.material:[r.material]){t.add(a);for(const o of Object.values(a))o instanceof bo&&i.add(o)}}});for(const r of n)r.dispose();for(const r of t)r.dispose();for(const r of i)r.dispose();this.sun.shadow.map?.dispose(),this.envTarget?.dispose(),this.pmrem?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}nearest(){let n="market",t=1/0;for(const i of ml){const r=i.x+("door"in i?i.door*5.5:0),a=Math.hypot(this.state.x-r,this.state.z-i.z);a<t&&(t=a,n=i.id)}return n}doorRange(){const n=rn.find(t=>t.id===this.state.place);return!!n&&Math.hypot(this.state.x-(n.x+n.door*5.7),this.state.z-n.z)<4.6}}export{Oh as World};
