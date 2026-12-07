import{c as k0,N as ai,S as _n,C as He,F as Ho,M as Nt,V as Ne,R as X0,a as hn,w as wo,W as sr,b as Ri,d as Ft,L as Qi,H as Wa,U as Ci,D as Dt,B as vn,e as ia,f as ka,p as Y0,g as aa,h as Wi,i as pt,O as q0,P as Ai,j as oa,k as ra,E as K0,l as en,A as $0,m as to,n as qn,o as La,q as Vo,r as sa,s as la,t as e0,u as Z0,v as Jt,x as yi,y as Xa,z as Bt,G as Rn,I as Hi,J as Bi,K as Oa,Q as j0,T as Q0,X as qi,Y as J0,Z as el,_ as tl,$ as nl,a0 as il,a1 as al,a2 as ol,a3 as rl,a4 as sl,a5 as ll,a6 as cl,a7 as fl,a8 as dl,a9 as ul,aa as hl,ab as pl,ac as Wo,ad as Pn,ae as no,af as va,ag as ml,ah as ta,ai as gl,aj as vl,ak as _l,al as xl,am as t0,an as Ml,ao as bl,ap as Sl,aq as El,ar as lt,as as wl,at as Tl,au as Al,av as ko,aw as Vn,ax as Fa,ay as n0,az as i0,aA as a0,aB as Xt,aC as yl,aD as Rl,aE as Cl,aF as Pl,aG as o0,aH as wi,aI as Il,aJ as Ul,aK as Dl,aL as r0,aM as Nl,aN as s0,aO as l0,aP as io,aQ as ao,aR as oo,aS as ro,aT as wt,aU as lr,aV as cr,aW as fr,aX as dr,aY as ur,aZ as hr,a_ as pr,a$ as mr,b0 as gr,b1 as vr,b2 as _r,b3 as xr,b4 as Mr,b5 as br,b6 as Sr,b7 as Er,b8 as wr,b9 as Tr,ba as Ar,bb as yr,bc as Rr,bd as Cr,be as Pr,bf as Ir,bg as Ur,bh as Dr,bi as Nr,bj as Lr,bk as To,bl as Ao,bm as yo,bn as Ro,bo as Co,bp as Po,bq as Io,br as Ll,bs as Or,bt as Ol,bu as Ca,bv as Fl,bw as Fr,bx as Br,by as Uo,bz as Do,bA as No,bB as Bl,bC as c0,bD as Xo,bE as zl,bF as Gl,bG as f0,bH as zr,bI as ke,bJ as Gr,bK as d0,bL as Hl,bM as u0,bN as Vl,bO as Hr,bP as dn,bQ as Wl,bR as kl,bS as Xl,bT as Yl,bU as ql,bV as h0,bW as Kl,bX as $l,bY as Zl,bZ as jl,b_ as Ql,b$ as p0,c0 as Jl,c1 as ec,c2 as tc,c3 as nc,c4 as ic,c5 as ac,c6 as Ba,c7 as fi,c8 as zt,c9 as gn,ca as li,cb as ct,cc as At,cd as Qt,ce as ha,cf as Yo,cg as m0,ch as oc,ci as rc,cj as wn,ck as yt,cl as g0,cm as Lo,cn as Pi,co as $n,cp as Oo,cq as v0,cr as Ya,cs as _0,ct as Ln,cu as sc,cv as lc,cw as An,cx as cc,cy as fc,cz as dc,cA as Vr,cB as x0,cC as uc,cD as M0,cE as hc,cF as pc,cG as mc,cH as Wr,cI as kr,cJ as gc,cK as so,cL as Xr,cM as lo,cN as _a,cO as vc,cP as Yr,cQ as qr,cR as xa,cS as _c}from"./index-7ZAnTQs-.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function b0(){let e=null,t=!1,n=null,i=null;function o(a,r){n(a,r),i=e.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(o),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function xc(e){const t=new WeakMap;function n(s,l){const c=s.array,d=s.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,d),s.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,c){const d=l.array,f=l.updateRanges;if(e.bindBuffer(c,s),f.length===0)e.bufferSubData(c,0,d);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];e.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=t.get(s);(!d||d.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:o,remove:a,update:r}}var Mc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bc=`#ifdef USE_ALPHAHASH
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
#endif`,Sc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ec=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ac=`#ifdef USE_AOMAP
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
#endif`,yc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rc=`#ifdef USE_BATCHING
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
#endif`,Cc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ic=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dc=`#ifdef USE_IRIDESCENCE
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
#endif`,Nc=`#ifdef USE_BUMPMAP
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
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wc=`#define PI 3.141592653589793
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
} // validated`,kc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xc=`vec3 transformedNormal = objectNormal;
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
#endif`,Yc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$c=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zc="gl_FragColor = linearToOutputTexel( gl_FragColor );",jc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,xf=`struct PhysicalMaterial {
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
}`,Mf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pf=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,Bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wf=`#ifdef USE_NORMALMAP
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
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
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
#endif`,Kf=`#ifdef OPAQUE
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,od=`float getShadowMask() {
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
}`,rd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sd=`#ifdef USE_SKINNING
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
#endif`,ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cd=`#ifdef USE_SKINNING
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
#endif`,fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ud=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pd=`#ifdef USE_TRANSMISSION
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
#endif`,md=`#ifdef USE_TRANSMISSION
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
#endif`,gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Md=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bd=`uniform sampler2D t2D;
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
}`,Sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ed=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`#include <common>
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
}`,yd=`#if DEPTH_PACKING == 3200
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
}`,Rd=`#define DISTANCE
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
}`,Cd=`#define DISTANCE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Id=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`uniform float scale;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Nd=`#include <common>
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
}`,Ld=`uniform vec3 diffuse;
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
}`,Od=`#define LAMBERT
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
}`,Fd=`#define LAMBERT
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
}`,Bd=`#define MATCAP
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
}`,zd=`#define MATCAP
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
}`,Gd=`#define NORMAL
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
}`,Hd=`#define NORMAL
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
}`,Vd=`#define PHONG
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
}`,Wd=`#define PHONG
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
}`,kd=`#define STANDARD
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
}`,Xd=`#define STANDARD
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
}`,Yd=`#define TOON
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
}`,qd=`#define TOON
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
}`,Kd=`uniform float size;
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
}`,$d=`uniform vec3 diffuse;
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
}`,Zd=`#include <common>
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
}`,jd=`uniform vec3 color;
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
}`,Qd=`uniform float rotation;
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
}`,Jd=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Mc,alphahash_pars_fragment:bc,alphamap_fragment:Sc,alphamap_pars_fragment:Ec,alphatest_fragment:wc,alphatest_pars_fragment:Tc,aomap_fragment:Ac,aomap_pars_fragment:yc,batching_pars_vertex:Rc,batching_vertex:Cc,begin_vertex:Pc,beginnormal_vertex:Ic,bsdfs:Uc,iridescence_fragment:Dc,bumpmap_pars_fragment:Nc,clipping_planes_fragment:Lc,clipping_planes_pars_fragment:Oc,clipping_planes_pars_vertex:Fc,clipping_planes_vertex:Bc,color_fragment:zc,color_pars_fragment:Gc,color_pars_vertex:Hc,color_vertex:Vc,common:Wc,cube_uv_reflection_fragment:kc,defaultnormal_vertex:Xc,displacementmap_pars_vertex:Yc,displacementmap_vertex:qc,emissivemap_fragment:Kc,emissivemap_pars_fragment:$c,colorspace_fragment:Zc,colorspace_pars_fragment:jc,envmap_fragment:Qc,envmap_common_pars_fragment:Jc,envmap_pars_fragment:ef,envmap_pars_vertex:tf,envmap_physical_pars_fragment:hf,envmap_vertex:nf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:rf,fog_pars_fragment:sf,gradientmap_pars_fragment:lf,lightmap_pars_fragment:cf,lights_lambert_fragment:ff,lights_lambert_pars_fragment:df,lights_pars_begin:uf,lights_toon_fragment:pf,lights_toon_pars_fragment:mf,lights_phong_fragment:gf,lights_phong_pars_fragment:vf,lights_physical_fragment:_f,lights_physical_pars_fragment:xf,lights_fragment_begin:Mf,lights_fragment_maps:bf,lights_fragment_end:Sf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Af,map_fragment:yf,map_pars_fragment:Rf,map_particle_fragment:Cf,map_particle_pars_fragment:Pf,metalnessmap_fragment:If,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Df,morphcolor_vertex:Nf,morphnormal_vertex:Lf,morphtarget_pars_vertex:Of,morphtarget_vertex:Ff,normal_fragment_begin:Bf,normal_fragment_maps:zf,normal_pars_fragment:Gf,normal_pars_vertex:Hf,normal_vertex:Vf,normalmap_pars_fragment:Wf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:qf,opaque_fragment:Kf,packing:$f,premultiplied_alpha_fragment:Zf,project_vertex:jf,dithering_fragment:Qf,dithering_pars_fragment:Jf,roughnessmap_fragment:ed,roughnessmap_pars_fragment:td,shadowmap_pars_fragment:nd,shadowmap_pars_vertex:id,shadowmap_vertex:ad,shadowmask_pars_fragment:od,skinbase_vertex:rd,skinning_pars_vertex:sd,skinning_vertex:ld,skinnormal_vertex:cd,specularmap_fragment:fd,specularmap_pars_fragment:dd,tonemapping_fragment:ud,tonemapping_pars_fragment:hd,transmission_fragment:pd,transmission_pars_fragment:md,uv_pars_fragment:gd,uv_pars_vertex:vd,uv_vertex:_d,worldpos_vertex:xd,background_vert:Md,background_frag:bd,backgroundCube_vert:Sd,backgroundCube_frag:Ed,cube_vert:wd,cube_frag:Td,depth_vert:Ad,depth_frag:yd,distanceRGBA_vert:Rd,distanceRGBA_frag:Cd,equirect_vert:Pd,equirect_frag:Id,linedashed_vert:Ud,linedashed_frag:Dd,meshbasic_vert:Nd,meshbasic_frag:Ld,meshlambert_vert:Od,meshlambert_frag:Fd,meshmatcap_vert:Bd,meshmatcap_frag:zd,meshnormal_vert:Gd,meshnormal_frag:Hd,meshphong_vert:Vd,meshphong_frag:Wd,meshphysical_vert:kd,meshphysical_frag:Xd,meshtoon_vert:Yd,meshtoon_frag:qd,points_vert:Kd,points_frag:$d,shadow_vert:Zd,shadow_frag:jd,sprite_vert:Qd,sprite_frag:Jd},ve={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new en(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new en(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Nn={basic:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:dn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:dn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:dn([ve.points,ve.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:dn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:dn([ve.common,ve.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:dn([ve.sprite,ve.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:dn([ve.common,ve.displacementmap,{referencePosition:{value:new Ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:dn([ve.lights,ve.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Nn.physical={uniforms:dn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new en(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new en},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new en},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ma={r:0,b:0,g:0},hi=new ke,eu=new Nt;function tu(e,t,n,i,o,a,r){const s=new He(0);let l=a===!0?0:1,c,d,f=null,u=0,p=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?n:t).get(M)),M}function v(x){let M=!1;const I=g(x);I===null?h(s,l):I&&I.isColor&&(h(I,1),M=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,M){const I=g(M);I&&(I.isCubeTexture||I.mapping===Xa)?(d===void 0&&(d=new pt(new ra(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:zr(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),hi.copy(M.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),d.material.uniforms.envMap.value=I,d.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(eu.makeRotationFromEuler(hi)),d.material.toneMapped=Ft.getTransfer(I.colorSpace)!==wt,(f!==I||u!==I.version||p!==e.toneMapping)&&(d.material.needsUpdate=!0,f=I,u=I.version,p=e.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new pt(new Xt(2,2),new Jt({name:"BackgroundMaterial",uniforms:zr(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(I.colorSpace)!==wt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||u!==I.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,f=I,u=I.version,p=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,M){x.getRGB(Ma,f0(e)),i.buffers.color.setClear(Ma.r,Ma.g,Ma.b,M,r)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,M=1){s.set(x),l=M,h(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(s,l)},render:v,addToRenderList:m,dispose:w}}function nu(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=u(null);let a=o,r=!1;function s(E,D,V,Y,Z){let k=!1;const q=f(Y,V,D);a!==q&&(a=q,c(a.object)),k=p(E,Y,V,Z),k&&g(E,Y,V,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(E,D,V,Y),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return e.createVertexArray()}function c(E){return e.bindVertexArray(E)}function d(E){return e.deleteVertexArray(E)}function f(E,D,V){const Y=V.wireframe===!0;let Z=i[E.id];Z===void 0&&(Z={},i[E.id]=Z);let k=Z[D.id];k===void 0&&(k={},Z[D.id]=k);let q=k[Y];return q===void 0&&(q=u(l()),k[Y]=q),q}function u(E){const D=[],V=[],Y=[];for(let Z=0;Z<n;Z++)D[Z]=0,V[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:Y,object:E,attributes:{},index:null}}function p(E,D,V,Y){const Z=a.attributes,k=D.attributes;let q=0;const te=V.getAttributes();for(const X in te)if(te[X].location>=0){const G=Z[X];let ee=k[X];if(ee===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),G===void 0||G.attribute!==ee||ee&&G.data!==ee.data)return!0;q++}return a.attributesNum!==q||a.index!==Y}function g(E,D,V,Y){const Z={},k=D.attributes;let q=0;const te=V.getAttributes();for(const X in te)if(te[X].location>=0){let G=k[X];G===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(G=E.instanceColor));const ee={};ee.attribute=G,G&&G.data&&(ee.data=G.data),Z[X]=ee,q++}a.attributes=Z,a.attributesNum=q,a.index=Y}function v(){const E=a.newAttributes;for(let D=0,V=E.length;D<V;D++)E[D]=0}function m(E){h(E,0)}function h(E,D){const V=a.newAttributes,Y=a.enabledAttributes,Z=a.attributeDivisors;V[E]=1,Y[E]===0&&(e.enableVertexAttribArray(E),Y[E]=1),Z[E]!==D&&(e.vertexAttribDivisor(E,D),Z[E]=D)}function w(){const E=a.newAttributes,D=a.enabledAttributes;for(let V=0,Y=D.length;V<Y;V++)D[V]!==E[V]&&(e.disableVertexAttribArray(V),D[V]=0)}function x(E,D,V,Y,Z,k,q){q===!0?e.vertexAttribIPointer(E,D,V,Z,k):e.vertexAttribPointer(E,D,V,Y,Z,k)}function M(E,D,V,Y){v();const Z=Y.attributes,k=V.getAttributes(),q=D.defaultAttributeValues;for(const te in k){const X=k[te];if(X.location>=0){let pe=Z[te];if(pe===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),pe!==void 0){const G=pe.normalized,ee=pe.itemSize,ae=t.get(pe);if(ae===void 0)continue;const O=ae.buffer,K=ae.type,A=ae.bytesPerElement,T=K===e.INT||K===e.UNSIGNED_INT||pe.gpuType===o0;if(pe.isInterleavedBufferAttribute){const P=pe.data,$=P.stride,oe=pe.offset;if(P.isInstancedInterleavedBuffer){for(let ce=0;ce<X.locationSize;ce++)h(X.location+ce,P.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);e.bindBuffer(e.ARRAY_BUFFER,O);for(let ce=0;ce<X.locationSize;ce++)x(X.location+ce,ee/X.locationSize,K,G,$*A,(oe+ee/X.locationSize*ce)*A,T)}else{if(pe.isInstancedBufferAttribute){for(let P=0;P<X.locationSize;P++)h(X.location+P,pe.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let P=0;P<X.locationSize;P++)m(X.location+P);e.bindBuffer(e.ARRAY_BUFFER,O);for(let P=0;P<X.locationSize;P++)x(X.location+P,ee/X.locationSize,K,G,ee*A,ee/X.locationSize*P*A,T)}}else if(q!==void 0){const G=q[te];if(G!==void 0)switch(G.length){case 2:e.vertexAttrib2fv(X.location,G);break;case 3:e.vertexAttrib3fv(X.location,G);break;case 4:e.vertexAttrib4fv(X.location,G);break;default:e.vertexAttrib1fv(X.location,G)}}}}w()}function I(){N();for(const E in i){const D=i[E];for(const V in D){const Y=D[V];for(const Z in Y)d(Y[Z].object),delete Y[Z];delete D[V]}delete i[E]}}function U(E){if(i[E.id]===void 0)return;const D=i[E.id];for(const V in D){const Y=D[V];for(const Z in Y)d(Y[Z].object),delete Y[Z];delete D[V]}delete i[E.id]}function F(E){for(const D in i){const V=i[D];if(V[E.id]===void 0)continue;const Y=V[E.id];for(const Z in Y)d(Y[Z].object),delete Y[Z];delete V[E.id]}}function N(){S(),r=!0,a!==o&&(a=o,c(a.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:N,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:U,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function iu(e,t,n){let i;function o(c){i=c}function a(c,d){e.drawArrays(i,c,d),n.update(d,i,1)}function r(c,d,f){f!==0&&(e.drawArraysInstanced(i,c,d,f),n.update(d,i,f))}function s(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];n.update(p,i,1)}function l(c,d,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*u[v];n.update(g,i,1)}}this.setMode=o,this.render=a,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function au(e,t,n,i){let o;function a(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const F=t.get("EXT_texture_filter_anisotropic");o=e.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(F){return!(F!==qn&&i.convert(F)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(F){const N=F===Wa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Ci&&i.convert(F)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==wi&&!N)}function l(F){if(F==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,U=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:I,maxSamples:U}}function ou(e){const t=this;let n=null,i=0,o=!1,a=!1;const r=new El,s=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||o;return o=u,i=f.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,h=e.get(f);if(!o||g===null||g.length===0||a&&!m)a?d(null):c();else{const w=a?0:i,x=w*4;let M=h.clippingState||null;l.value=M,M=d(g,u,x,p);for(let I=0;I!==x;++I)M[I]=n[I];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(f,u,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const h=p+v*4,w=u.matrixWorldInverse;s.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,M=p;x!==v;++x,M+=4)r.copy(f[x]).applyMatrix4(w,s),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ru(e){let t=new WeakMap;function n(r,s){return s===Do?r.mapping=aa:s===No&&(r.mapping=Wi),r}function i(r){if(r&&r.isTexture){const s=r.mapping;if(s===Do||s===No)if(t.has(r)){const l=t.get(r).texture;return n(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Bl(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",o),n(c.texture,r.mapping)}else return null}}return r}function o(r){const s=r.target;s.removeEventListener("dispose",o);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Vi=4,Kr=[.125,.215,.35,.446,.526,.582],bi=20,co=new q0,$r=new He;let fo=null,uo=0,ho=0,po=!1;const Mi=(1+Math.sqrt(5))/2,Di=1/Mi,Zr=[new Ne(-Mi,Di,0),new Ne(Mi,Di,0),new Ne(-Di,0,Mi),new Ne(Di,0,Mi),new Ne(0,Mi,-Di),new Ne(0,Mi,Di),new Ne(-1,1,-1),new Ne(1,1,-1),new Ne(-1,1,1),new Ne(1,1,1)],su=new Ne;class Fo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,o=100,a={}){const{size:r=256,position:s=su}=a;fo=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,o,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fo,uo,ho),this._renderer.xr.enabled=po,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===aa||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fo=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:Wa,format:qn,colorSpace:ka,depthBuffer:!1},o=jr(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jr(t,n,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lu(a)),this._blurMaterial=cu(a,t,n)}return o}_compileMaterial(t){const n=new pt(this._lodPlanes[0],t);this._renderer.compile(n,co)}_sceneToCubeUV(t,n,i,o,a){const l=new Ai(90,1,n,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor($r),f.toneMapping=ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(o),f.clearDepth(),f.setRenderTarget(null));const v=new oa({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new pt(new ra,v);let h=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,h=!0):(v.color.copy($r),h=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[x],a.y,a.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[x],a.z)):(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[x]));const I=this._cubeSize;ba(o,M*I,x>2?I:0,I,I),f.setRenderTarget(o),h&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=w}_textureToCubeUV(t,n){const i=this._renderer,o=t.mapping===aa||t.mapping===Wi;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qr());const a=o?this._cubemapMaterial:this._equirectMaterial,r=new pt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=t;const l=this._cubeSize;ba(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,co)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Zr[(o-a-1)%Zr.length];this._blur(t,a-1,a,r,s)}n.autoClear=i}_blur(t,n,i,o,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,o,"latitudinal",a),this._halfBlur(r,t,i,i,o,"longitudinal",a)}_halfBlur(t,n,i,o,a,r,s){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new pt(this._lodPlanes[o],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*bi-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):bi;m>bi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const h=[];let w=0;for(let F=0;F<bi;++F){const N=F/v,S=Math.exp(-N*N/2);h.push(S),F===0?w+=S:F<m&&(w+=2*S)}for(let F=0;F<h.length;F++)h[F]=h[F]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=r==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const M=this._sizeLods[o],I=3*M*(o>x-Vi?o-x+Vi:0),U=4*(this._cubeSize-M);ba(n,I,U,3*M,2*M),l.setRenderTarget(n),l.render(f,co)}}function lu(e){const t=[],n=[],i=[];let o=e;const a=e-Vi+1+Kr.length;for(let r=0;r<a;r++){const s=Math.pow(2,o);n.push(s);let l=1/s;r>e-Vi?l=Kr[r-e+Vi-1]:r===0&&(l=0),i.push(l);const c=1/(s-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,v=3,m=2,h=1,w=new Float32Array(v*g*p),x=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let U=0;U<p;U++){const F=U%3*2/3-1,N=U>2?0:-1,S=[F,N,0,F+2/3,N,0,F+2/3,N+1,0,F,N,0,F+2/3,N+1,0,F,N+1,0];w.set(S,v*g*U),x.set(u,m*g*U);const E=[U,U,U,U,U,U];M.set(E,h*g*U)}const I=new Bt;I.setAttribute("position",new Rn(w,v)),I.setAttribute("uv",new Rn(x,m)),I.setAttribute("faceIndex",new Rn(M,h)),t.push(I),o>Vi&&o--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function jr(e,t,n){const i=new Ri(e,t,n);return i.texture.mapping=Xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ba(e,t,n,i,o){e.viewport.set(t,n,i,o),e.scissor.set(t,n,i,o)}function cu(e,t,n){const i=new Float32Array(bi),o=new Ne(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:qo(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Qr(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Jr(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function qo(){return`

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
	`}function fu(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===Do||l===No,d=l===aa||l===Wi;if(c||d){let f=t.get(s);const u=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return n===null&&(n=new Fo(e)),f=c?n.fromEquirectangular(s,f):n.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),f.texture;if(f!==void 0)return f.texture;{const p=s.image;return c&&p&&p.height>0||d&&p&&o(p)?(n===null&&(n=new Fo(e)),f=c?n.fromEquirectangular(s):n.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),s.addEventListener("dispose",a),f.texture):null}}}return s}function o(s){let l=0;const c=6;for(let d=0;d<c;d++)s[d]!==void 0&&l++;return l===c}function a(s){const l=s.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function du(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return t[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const o=n(i);return o===null&&wo("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function uu(e,t,n,i){const o={},a=new WeakMap;function r(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete o[u.id];const p=a.get(u);p&&(t.remove(p),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function s(f,u){return o[u.id]===!0||(u.addEventListener("dispose",r),o[u.id]=!0,n.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)t.update(u[p],e.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const w=p.array;v=p.version;for(let x=0,M=w.length;x<M;x+=3){const I=w[x+0],U=w[x+1],F=w[x+2];u.push(I,U,U,F,F,I)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,M=w.length/3-1;x<M;x+=3){const I=x+0,U=x+1,F=x+2;u.push(I,U,U,F,F,I)}}else return;const m=new(Vl(u)?Hl:u0)(u,1);m.version=v;const h=a.get(f);h&&t.remove(h),a.set(f,m)}function d(f){const u=a.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:s,update:l,getWireframeAttribute:d}}function hu(e,t,n){let i;function o(u){i=u}let a,r;function s(u){a=u.type,r=u.bytesPerElement}function l(u,p){e.drawElements(i,p,a,u*r),n.update(p,i,1)}function c(u,p,g){g!==0&&(e.drawElementsInstanced(i,p,a,u*r,g),n.update(p,i,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,u,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];n.update(m,i,1)}function f(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)c(u[h]/r,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,u,0,v,0,g);let h=0;for(let w=0;w<g;w++)h+=p[w]*v[w];n.update(h,i,1)}}this.setMode=o,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function pu(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,s){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=s*(a/3);break;case e.LINES:n.lines+=s*(a/2);break;case e.LINE_STRIP:n.lines+=s*(a-1);break;case e.LINE_LOOP:n.lines+=s*a;break;case e.POINTS:n.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:i}}function mu(e,t,n){const i=new WeakMap,o=new hn;function a(r,s,l){const c=r.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(s);if(u===void 0||u.count!==f){let S=function(){F.dispose(),i.delete(s),s.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const p=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],h=s.morphAttributes.normal||[],w=s.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let M=s.attributes.position.count*x,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const U=new Float32Array(M*I*4*f),F=new c0(U,M,I,f);F.type=wi,F.needsUpdate=!0;const N=x*4;for(let E=0;E<f;E++){const D=m[E],V=h[E],Y=w[E],Z=M*I*4*E;for(let k=0;k<D.count;k++){const q=k*N;p===!0&&(o.fromBufferAttribute(D,k),U[Z+q+0]=o.x,U[Z+q+1]=o.y,U[Z+q+2]=o.z,U[Z+q+3]=0),g===!0&&(o.fromBufferAttribute(V,k),U[Z+q+4]=o.x,U[Z+q+5]=o.y,U[Z+q+6]=o.z,U[Z+q+7]=0),v===!0&&(o.fromBufferAttribute(Y,k),U[Z+q+8]=o.x,U[Z+q+9]=o.y,U[Z+q+10]=o.z,U[Z+q+11]=Y.itemSize===4?o.w:1)}}u={count:f,texture:F,size:new en(M,I)},i.set(s,u),s.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function gu(e,t,n,i){let o=new WeakMap;function a(l){const c=i.render.frame,d=l.geometry,f=t.get(l,d);if(o.get(f)!==c&&(t.update(f),o.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),o.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;o.get(u)!==c&&(u.update(),o.set(u,c))}return f}function r(){o=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}const S0=new p0,es=new e0(1,1),E0=new c0,w0=new Ql,T0=new jl,ts=[],ns=[],is=new Float32Array(16),as=new Float32Array(9),os=new Float32Array(4);function Xi(e,t,n){const i=e[0];if(i<=0||i>0)return e;const o=t*n;let a=ts[o];if(a===void 0&&(a=new Float32Array(o),ts[o]=a),t!==0){i.toArray(a,0);for(let r=1,s=0;r!==t;++r)s+=n,e[r].toArray(a,s)}return a}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ht(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function qa(e,t){let n=ns[t];n===void 0&&(n=new Int32Array(t),ns[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function vu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _u(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Ht(n,t)}}function xu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Ht(n,t)}}function Mu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Ht(n,t)}}function bu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;os.set(i),e.uniformMatrix2fv(this.addr,!1,os),Ht(n,i)}}function Su(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;as.set(i),e.uniformMatrix3fv(this.addr,!1,as),Ht(n,i)}}function Eu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;is.set(i),e.uniformMatrix4fv(this.addr,!1,is),Ht(n,i)}}function wu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Tu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Ht(n,t)}}function Au(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Ht(n,t)}}function yu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Ht(n,t)}}function Ru(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Ht(n,t)}}function Pu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Ht(n,t)}}function Iu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Ht(n,t)}}function Uu(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let a;this.type===e.SAMPLER_2D_SHADOW?(es.compareFunction=t0,a=es):a=S0,n.setTexture2D(t||a,o)}function Du(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(t||w0,o)}function Nu(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(t||T0,o)}function Lu(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(t||E0,o)}function Ou(e){switch(e){case 5126:return vu;case 35664:return _u;case 35665:return xu;case 35666:return Mu;case 35674:return bu;case 35675:return Su;case 35676:return Eu;case 5124:case 35670:return wu;case 35667:case 35671:return Tu;case 35668:case 35672:return Au;case 35669:case 35673:return yu;case 5125:return Ru;case 36294:return Cu;case 36295:return Pu;case 36296:return Iu;case 35678:case 36198:case 36298:case 36306:case 35682:return Uu;case 35679:case 36299:case 36307:return Du;case 35680:case 36300:case 36308:case 36293:return Nu;case 36289:case 36303:case 36311:case 36292:return Lu}}function Fu(e,t){e.uniform1fv(this.addr,t)}function Bu(e,t){const n=Xi(t,this.size,2);e.uniform2fv(this.addr,n)}function zu(e,t){const n=Xi(t,this.size,3);e.uniform3fv(this.addr,n)}function Gu(e,t){const n=Xi(t,this.size,4);e.uniform4fv(this.addr,n)}function Hu(e,t){const n=Xi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vu(e,t){const n=Xi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Wu(e,t){const n=Xi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ku(e,t){e.uniform1iv(this.addr,t)}function Xu(e,t){e.uniform2iv(this.addr,t)}function Yu(e,t){e.uniform3iv(this.addr,t)}function qu(e,t){e.uniform4iv(this.addr,t)}function Ku(e,t){e.uniform1uiv(this.addr,t)}function $u(e,t){e.uniform2uiv(this.addr,t)}function Zu(e,t){e.uniform3uiv(this.addr,t)}function ju(e,t){e.uniform4uiv(this.addr,t)}function Qu(e,t,n){const i=this.cache,o=t.length,a=qa(n,o);Gt(i,a)||(e.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==o;++r)n.setTexture2D(t[r]||S0,a[r])}function Ju(e,t,n){const i=this.cache,o=t.length,a=qa(n,o);Gt(i,a)||(e.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==o;++r)n.setTexture3D(t[r]||w0,a[r])}function eh(e,t,n){const i=this.cache,o=t.length,a=qa(n,o);Gt(i,a)||(e.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==o;++r)n.setTextureCube(t[r]||T0,a[r])}function th(e,t,n){const i=this.cache,o=t.length,a=qa(n,o);Gt(i,a)||(e.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==o;++r)n.setTexture2DArray(t[r]||E0,a[r])}function nh(e){switch(e){case 5126:return Fu;case 35664:return Bu;case 35665:return zu;case 35666:return Gu;case 35674:return Hu;case 35675:return Vu;case 35676:return Wu;case 5124:case 35670:return ku;case 35667:case 35671:return Xu;case 35668:case 35672:return Yu;case 35669:case 35673:return qu;case 5125:return Ku;case 36294:return $u;case 36295:return Zu;case 36296:return ju;case 35678:case 36198:case 36298:case 36306:case 35682:return Qu;case 35679:case 36299:case 36307:return Ju;case 35680:case 36300:case 36308:case 36293:return eh;case 36289:case 36303:case 36311:case 36292:return th}}class ih{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Ou(n.type)}}class ah{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=nh(n.type)}}class oh{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const o=this.seq;for(let a=0,r=o.length;a!==r;++a){const s=o[a];s.setValue(t,n[s.id],i)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function rs(e,t){e.seq.push(t),e.map[t.id]=t}function rh(e,t,n){const i=e.name,o=i.length;for(mo.lastIndex=0;;){const a=mo.exec(i),r=mo.lastIndex;let s=a[1];const l=a[2]==="]",c=a[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===o){rs(n,c===void 0?new ih(s,e,t):new ah(s,e,t));break}else{let f=n.map[s];f===void 0&&(f=new oh(s),rs(n,f)),n=f}}}class Pa{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(n,o),r=t.getUniformLocation(n,a.name);rh(a,r,this)}}setValue(t,n,i,o){const a=this.map[n];a!==void 0&&a.setValue(t,i,o)}setOptional(t,n,i){const o=n[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,n,i,o){for(let a=0,r=n.length;a!==r;++a){const s=n[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,o)}}static seqWithValue(t,n){const i=[];for(let o=0,a=t.length;o!==a;++o){const r=t[o];r.id in n&&i.push(r)}return i}}function ss(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const sh=37297;let lh=0;function ch(e,t){const n=e.split(`
`),i=[],o=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=o;r<a;r++){const s=r+1;i.push(`${s===t?">":" "} ${s}: ${n[r]}`)}return i.join(`
`)}const ls=new lt;function fh(e){Ft._getMatrix(ls,Ft.workingColorSpace,e);const t=`mat3( ${ls.elements.map(n=>n.toFixed(4))} )`;switch(Ft.getTransfer(e)){case d0:return[t,"LinearTransferOETF"];case wt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cs(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const s=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+ch(e.getShaderSource(t),s)}else return a}function dh(e,t){const n=fh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function uh(e,t){let n;switch(t){case Zl:n="Linear";break;case $l:n="Reinhard";break;case Kl:n="Cineon";break;case h0:n="ACESFilmic";break;case ql:n="AgX";break;case Yl:n="Neutral";break;case Xl:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Sa=new Ne;function hh(){Ft.getLuminanceCoefficients(Sa);const e=Sa.x.toFixed(4),t=Sa.y.toFixed(4),n=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ph(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function mh(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function gh(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=e.getActiveAttrib(t,o),r=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:s}}return n}function Ji(e){return e!==""}function fs(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ds(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bo(e){return e.replace(vh,xh)}const _h=new Map;function xh(e,t){let n=qe[t];if(n===void 0){const i=_h.get(t);if(i!==void 0)n=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bo(n)}const Mh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function us(e){return e.replace(Mh,bh)}function bh(e,t,n,i){let o="";for(let a=parseInt(t);a<parseInt(n);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function hs(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sh(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ko?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Eh(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case aa:case Wi:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wh(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function Th(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case nc:t="ENVMAP_BLENDING_MULTIPLY";break;case tc:t="ENVMAP_BLENDING_MIX";break;case ec:t="ENVMAP_BLENDING_ADD";break}return t}function Ah(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function yh(e,t,n,i){const o=e.getContext(),a=n.defines;let r=n.vertexShader,s=n.fragmentShader;const l=Sh(n),c=Eh(n),d=wh(n),f=Th(n),u=Ah(n),p=ph(n),g=mh(a),v=o.createProgram();let m,h,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ji).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ji).join(`
`),h.length>0&&(h+=`
`)):(m=[hs(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),h=[hs(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ai?"#define TONE_MAPPING":"",n.toneMapping!==ai?qe.tonemapping_pars_fragment:"",n.toneMapping!==ai?uh("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,dh("linearToOutputTexel",n.outputColorSpace),hh(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ji).join(`
`)),r=Bo(r),r=fs(r,n),r=ds(r,n),s=Bo(s),s=fs(s,n),s=ds(s,n),r=us(r),s=us(s),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",n.glslVersion===Hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=w+m+r,M=w+h+s,I=ss(o,o.VERTEX_SHADER,x),U=ss(o,o.FRAGMENT_SHADER,M);o.attachShader(v,I),o.attachShader(v,U),n.index0AttributeName!==void 0?o.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function F(D){if(e.debug.checkShaderErrors){const V=o.getProgramInfoLog(v)||"",Y=o.getShaderInfoLog(I)||"",Z=o.getShaderInfoLog(U)||"",k=V.trim(),q=Y.trim(),te=Z.trim();let X=!0,pe=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,v,I,U);else{const G=cs(o,I,"vertex"),ee=cs(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+G+`
`+ee)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||te==="")&&(pe=!1);pe&&(D.diagnostics={runnable:X,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:te,prefix:h}})}o.deleteShader(I),o.deleteShader(U),N=new Pa(o,v),S=gh(o,v)}let N;this.getUniforms=function(){return N===void 0&&F(this),N};let S;this.getAttributes=function(){return S===void 0&&F(this),S};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=o.getProgramParameter(v,sh)),E},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lh++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=U,this}let Rh=0;class Ch{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Ph(t),n.set(t,i)),i}}class Ph{constructor(t){this.id=Rh++,this.code=t,this.usedTimes=0}}function Ih(e,t,n,i,o,a,r){const s=new Wl,l=new Ch,c=new Set,d=[],f=o.logarithmicDepthBuffer,u=o.vertexTextures;let p=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,D,V,Y){const Z=V.fog,k=Y.geometry,q=S.isMeshStandardMaterial?V.environment:null,te=(S.isMeshStandardMaterial?n:t).get(S.envMap||q),X=te&&te.mapping===Xa?te.image.height:null,pe=g[S.type];S.precision!==null&&(p=o.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=G!==void 0?G.length:0;let ae=0;k.morphAttributes.position!==void 0&&(ae=1),k.morphAttributes.normal!==void 0&&(ae=2),k.morphAttributes.color!==void 0&&(ae=3);let O,K,A,T;if(pe){const dt=Nn[pe];O=dt.vertexShader,K=dt.fragmentShader}else O=S.vertexShader,K=S.fragmentShader,l.update(S),A=l.getVertexShaderID(S),T=l.getFragmentShaderID(S);const P=e.getRenderTarget(),$=e.state.buffers.depth.getReversed(),oe=Y.isInstancedMesh===!0,ce=Y.isBatchedMesh===!0,be=!!S.map,$e=!!S.matcap,C=!!te,gt=!!S.aoMap,Ve=!!S.lightMap,Oe=!!S.bumpMap,Te=!!S.normalMap,Tt=!!S.displacementMap,Re=!!S.emissiveMap,Ye=!!S.metalnessMap,Vt=!!S.roughnessMap,Lt=S.anisotropy>0,y=S.clearcoat>0,_=S.dispersion>0,W=S.iridescence>0,ie=S.sheen>0,le=S.transmission>0,ne=Lt&&!!S.anisotropyMap,Ue=y&&!!S.clearcoatMap,me=y&&!!S.clearcoatNormalMap,Ce=y&&!!S.clearcoatRoughnessMap,Pe=W&&!!S.iridescenceMap,ue=W&&!!S.iridescenceThicknessMap,Me=ie&&!!S.sheenColorMap,ze=ie&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,_e=!!S.specularColorMap,Xe=!!S.specularIntensityMap,L=le&&!!S.transmissionMap,he=le&&!!S.thicknessMap,ge=!!S.gradientMap,we=!!S.alphaMap,fe=S.alphaTest>0,re=!!S.alphaHash,ye=!!S.extensions;let We=ai;S.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(We=e.toneMapping);const _t={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:O,fragmentShader:K,defines:S.defines,customVertexShaderID:A,customFragmentShaderID:T,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ce,batchingColor:ce&&Y._colorsTexture!==null,instancing:oe,instancingColor:oe&&Y.instanceColor!==null,instancingMorph:oe&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:P===null?e.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ka,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:$e,envMap:C,envMapMode:C&&te.mapping,envMapCubeUVHeight:X,aoMap:gt,lightMap:Ve,bumpMap:Oe,normalMap:Te,displacementMap:u&&Tt,emissiveMap:Re,normalMapObjectSpace:Te&&S.normalMapType===Gl,normalMapTangentSpace:Te&&S.normalMapType===zl,metalnessMap:Ye,roughnessMap:Vt,anisotropy:Lt,anisotropyMap:ne,clearcoat:y,clearcoatMap:Ue,clearcoatNormalMap:me,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:W,iridescenceMap:Pe,iridescenceThicknessMap:ue,sheen:ie,sheenColorMap:Me,sheenRoughnessMap:ze,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Xe,transmission:le,transmissionMap:L,thicknessMap:he,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Ca&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:fe,alphaHash:re,combine:S.combine,mapUv:be&&v(S.map.channel),aoMapUv:gt&&v(S.aoMap.channel),lightMapUv:Ve&&v(S.lightMap.channel),bumpMapUv:Oe&&v(S.bumpMap.channel),normalMapUv:Te&&v(S.normalMap.channel),displacementMapUv:Tt&&v(S.displacementMap.channel),emissiveMapUv:Re&&v(S.emissiveMap.channel),metalnessMapUv:Ye&&v(S.metalnessMap.channel),roughnessMapUv:Vt&&v(S.roughnessMap.channel),anisotropyMapUv:ne&&v(S.anisotropyMap.channel),clearcoatMapUv:Ue&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(S.sheenRoughnessMap.channel),specularMapUv:Ie&&v(S.specularMap.channel),specularColorMapUv:_e&&v(S.specularColorMap.channel),specularIntensityMapUv:Xe&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:he&&v(S.thicknessMap.channel),alphaMapUv:we&&v(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Te||Lt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!k.attributes.uv&&(be||we),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:Y.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&Ft.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function h(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)E.push(D),E.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(E,S),x(E,S),E.push(e.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function w(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){s.disableAll(),E.supportsVertexTextures&&s.enable(0),E.instancing&&s.enable(1),E.instancingColor&&s.enable(2),E.instancingMorph&&s.enable(3),E.matcap&&s.enable(4),E.envMap&&s.enable(5),E.normalMapObjectSpace&&s.enable(6),E.normalMapTangentSpace&&s.enable(7),E.clearcoat&&s.enable(8),E.iridescence&&s.enable(9),E.alphaTest&&s.enable(10),E.vertexColors&&s.enable(11),E.vertexAlphas&&s.enable(12),E.vertexUv1s&&s.enable(13),E.vertexUv2s&&s.enable(14),E.vertexUv3s&&s.enable(15),E.vertexTangents&&s.enable(16),E.anisotropy&&s.enable(17),E.alphaHash&&s.enable(18),E.batching&&s.enable(19),E.dispersion&&s.enable(20),E.batchingColor&&s.enable(21),E.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),S.push(s.mask)}function M(S){const E=g[S.type];let D;if(E){const V=Nn[E];D=Xo.clone(V.uniforms)}else D=S.uniforms;return D}function I(S,E){let D;for(let V=0,Y=d.length;V<Y;V++){const Z=d[V];if(Z.cacheKey===E){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new yh(e,E,S,a),d.push(D)),D}function U(S){if(--S.usedTimes===0){const E=d.indexOf(S);d[E]=d[d.length-1],d.pop(),S.destroy()}}function F(S){l.remove(S)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:I,releaseProgram:U,releaseShaderCache:F,programs:d,dispose:N}}function Uh(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let s=e.get(r);return s===void 0&&(s={},e.set(r,s)),s}function i(r){e.delete(r)}function o(r,s,l){e.get(r)[s]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:o,dispose:a}}function Dh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function ps(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ms(){const e=[];let t=0;const n=[],i=[],o=[];function a(){t=0,n.length=0,i.length=0,o.length=0}function r(f,u,p,g,v,m){let h=e[t];return h===void 0?(h={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},e[t]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=m),t++,h}function s(f,u,p,g,v,m){const h=r(f,u,p,g,v,m);p.transmission>0?i.push(h):p.transparent===!0?o.push(h):n.push(h)}function l(f,u,p,g,v,m){const h=r(f,u,p,g,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?o.unshift(h):n.unshift(h)}function c(f,u){n.length>1&&n.sort(f||Dh),i.length>1&&i.sort(u||ps),o.length>1&&o.sort(u||ps)}function d(){for(let f=t,u=e.length;f<u;f++){const p=e[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:o,init:a,push:s,unshift:l,finish:d,sort:c}}function Nh(){let e=new WeakMap;function t(i,o){const a=e.get(i);let r;return a===void 0?(r=new ms,e.set(i,[r])):o>=a.length?(r=new ms,a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function Lh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Ne,color:new He};break;case"SpotLight":n={position:new Ne,direction:new Ne,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ne,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ne,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new Ne,halfWidth:new Ne,halfHeight:new Ne};break}return e[t.id]=n,n}}}function Oh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Fh=0;function Bh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function zh(e){const t=new Lh,n=Oh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Ne);const o=new Ne,a=new Nt,r=new Nt;function s(c){let d=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,w=0,x=0,M=0,I=0,U=0,F=0;c.sort(Bh);for(let S=0,E=c.length;S<E;S++){const D=c[S],V=D.color,Y=D.intensity,Z=D.distance,k=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=V.r*Y,f+=V.g*Y,u+=V.b*Y;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],Y);F++}else if(D.isDirectionalLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,X=n.get(D);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=q,p++}else if(D.isSpotLight){const q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(V).multiplyScalar(Y),q.distance=Z,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[v]=q;const te=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,te.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[v]=te.matrix,D.castShadow){const X=n.get(D);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=k,M++}v++}else if(D.isRectAreaLight){const q=t.get(D);q.color.copy(V).multiplyScalar(Y),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=q,m++}else if(D.isPointLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const te=D.shadow,X=n.get(D);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=q,g++}else if(D.isHemisphereLight){const q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(Y),q.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[h]=q,h++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const N=i.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==h||N.numDirectionalShadows!==w||N.numPointShadows!==x||N.numSpotShadows!==M||N.numSpotMaps!==I||N.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+I-U,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=F,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=h,N.numDirectionalShadows=w,N.numPointShadows=x,N.numSpotShadows=M,N.numSpotMaps=I,N.numLightProbes=F,i.version=Fh++)}function l(c,d){let f=0,u=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){const x=c[h];if(x.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),f++}else if(x.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:s,setupView:l,state:i}}function gs(e){const t=new zh(e),n=[],i=[];function o(d){c.camera=d,n.length=0,i.length=0}function a(d){n.push(d)}function r(d){i.push(d)}function s(){t.setup(n)}function l(d){t.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:s,setupLightsView:l,pushLight:a,pushShadow:r}}function Gh(e){let t=new WeakMap;function n(o,a=0){const r=t.get(o);let s;return r===void 0?(s=new gs(e),t.set(o,[s])):a>=r.length?(s=new gs(e),r.push(s)):s=r[a],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Hh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vh=`uniform sampler2D shadow_pass;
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
}`;function Wh(e,t,n){let i=new Ho;const o=new en,a=new en,r=new hn,s=new wl({depthPacking:Tl}),l=new Al,c={},d=n.maxTextureSize,f={[ia]:vn,[vn]:ia,[Dt]:Dt},u=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new en},radius:{value:4}},vertexShader:Hh,fragmentShader:Vh}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let h=this.type;this.render=function(U,F,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;const S=e.getRenderTarget(),E=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),V=e.state;V.setBlending(yi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Y=h!==Vn&&this.type===Vn,Z=h===Vn&&this.type!==Vn;for(let k=0,q=U.length;k<q;k++){const te=U[k],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const pe=X.getFrameExtents();if(o.multiply(pe),a.copy(X.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(a.x=Math.floor(d/pe.x),o.x=a.x*pe.x,X.mapSize.x=a.x),o.y>d&&(a.y=Math.floor(d/pe.y),o.y=a.y*pe.y,X.mapSize.y=a.y)),X.map===null||Y===!0||Z===!0){const ee=this.type!==Vn?{minFilter:ta,magFilter:ta}:{};X.map!==null&&X.map.dispose(),X.map=new Ri(o.x,o.y,ee),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();const G=X.getViewportCount();for(let ee=0;ee<G;ee++){const ae=X.getViewport(ee);r.set(a.x*ae.x,a.y*ae.y,a.x*ae.z,a.y*ae.w),V.viewport(r),X.updateMatrices(te,ee),i=X.getFrustum(),M(F,N,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===Vn&&w(X,N),X.needsUpdate=!1}h=this.type,m.needsUpdate=!1,e.setRenderTarget(S,E,D)};function w(U,F){const N=t.update(v);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,p.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Ri(o.x,o.y)),u.uniforms.shadow_pass.value=U.map.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(F,null,N,u,v,null),p.uniforms.shadow_pass.value=U.mapPass.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(F,null,N,p,v,null)}function x(U,F,N,S){let E=null;const D=N.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(D!==void 0)E=D;else if(E=N.isPointLight===!0?l:s,e.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const V=E.uuid,Y=F.uuid;let Z=c[V];Z===void 0&&(Z={},c[V]=Z);let k=Z[Y];k===void 0&&(k=E.clone(),Z[Y]=k,F.addEventListener("dispose",I)),E=k}if(E.visible=F.visible,E.wireframe=F.wireframe,S===Vn?E.side=F.shadowSide!==null?F.shadowSide:F.side:E.side=F.shadowSide!==null?F.shadowSide:f[F.side],E.alphaMap=F.alphaMap,E.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,E.map=F.map,E.clipShadows=F.clipShadows,E.clippingPlanes=F.clippingPlanes,E.clipIntersection=F.clipIntersection,E.displacementMap=F.displacementMap,E.displacementScale=F.displacementScale,E.displacementBias=F.displacementBias,E.wireframeLinewidth=F.wireframeLinewidth,E.linewidth=F.linewidth,N.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=e.properties.get(E);V.light=N}return E}function M(U,F,N,S,E){if(U.visible===!1)return;if(U.layers.test(F.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&E===Vn)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,U.matrixWorld);const Y=t.update(U),Z=U.material;if(Array.isArray(Z)){const k=Y.groups;for(let q=0,te=k.length;q<te;q++){const X=k[q],pe=Z[X.materialIndex];if(pe&&pe.visible){const G=x(U,pe,S,E);U.onBeforeShadow(e,U,F,N,Y,G,X),e.renderBufferDirect(N,null,Y,G,U,X),U.onAfterShadow(e,U,F,N,Y,G,X)}}}else if(Z.visible){const k=x(U,Z,S,E);U.onBeforeShadow(e,U,F,N,Y,k,null),e.renderBufferDirect(N,null,Y,k,U,null),U.onAfterShadow(e,U,F,N,Y,k,null)}}const V=U.children;for(let Y=0,Z=V.length;Y<Z;Y++)M(V[Y],F,N,S,E)}function I(U){U.target.removeEventListener("dispose",I);for(const N in c){const S=c[N],E=U.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const kh={[Io]:Po,[Co]:Ao,[Ro]:To,[Oa]:yo,[Po]:Io,[Ao]:Co,[To]:Ro,[yo]:Oa};function Xh(e,t){function n(){let L=!1;const he=new hn;let ge=null;const we=new hn(0,0,0,0);return{setMask:function(fe){ge!==fe&&!L&&(e.colorMask(fe,fe,fe,fe),ge=fe)},setLocked:function(fe){L=fe},setClear:function(fe,re,ye,We,_t){_t===!0&&(fe*=We,re*=We,ye*=We),he.set(fe,re,ye,We),we.equals(he)===!1&&(e.clearColor(fe,re,ye,We),we.copy(he))},reset:function(){L=!1,ge=null,we.set(-1,0,0,0)}}}function i(){let L=!1,he=!1,ge=null,we=null,fe=null;return{setReversed:function(re){if(he!==re){const ye=t.get("EXT_clip_control");re?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),he=re;const We=fe;fe=null,this.setClear(We)}},getReversed:function(){return he},setTest:function(re){re?P(e.DEPTH_TEST):$(e.DEPTH_TEST)},setMask:function(re){ge!==re&&!L&&(e.depthMask(re),ge=re)},setFunc:function(re){if(he&&(re=kh[re]),we!==re){switch(re){case Io:e.depthFunc(e.NEVER);break;case Po:e.depthFunc(e.ALWAYS);break;case Co:e.depthFunc(e.LESS);break;case Oa:e.depthFunc(e.LEQUAL);break;case Ro:e.depthFunc(e.EQUAL);break;case yo:e.depthFunc(e.GEQUAL);break;case Ao:e.depthFunc(e.GREATER);break;case To:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}we=re}},setLocked:function(re){L=re},setClear:function(re){fe!==re&&(he&&(re=1-re),e.clearDepth(re),fe=re)},reset:function(){L=!1,ge=null,we=null,fe=null,he=!1}}}function o(){let L=!1,he=null,ge=null,we=null,fe=null,re=null,ye=null,We=null,_t=null;return{setTest:function(dt){L||(dt?P(e.STENCIL_TEST):$(e.STENCIL_TEST))},setMask:function(dt){he!==dt&&!L&&(e.stencilMask(dt),he=dt)},setFunc:function(dt,Gn,In){(ge!==dt||we!==Gn||fe!==In)&&(e.stencilFunc(dt,Gn,In),ge=dt,we=Gn,fe=In)},setOp:function(dt,Gn,In){(re!==dt||ye!==Gn||We!==In)&&(e.stencilOp(dt,Gn,In),re=dt,ye=Gn,We=In)},setLocked:function(dt){L=dt},setClear:function(dt){_t!==dt&&(e.clearStencil(dt),_t=dt)},reset:function(){L=!1,he=null,ge=null,we=null,fe=null,re=null,ye=null,We=null,_t=null}}}const a=new n,r=new i,s=new o,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,h=null,w=null,x=null,M=null,I=null,U=null,F=new He(0,0,0),N=0,S=!1,E=null,D=null,V=null,Y=null,Z=null;const k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,te=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=te>=2);let pe=null,G={};const ee=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),O=new hn().fromArray(ee),K=new hn().fromArray(ae);function A(L,he,ge,we){const fe=new Uint8Array(4),re=e.createTexture();e.bindTexture(L,re),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ye=0;ye<ge;ye++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(he,0,e.RGBA,1,1,we,0,e.RGBA,e.UNSIGNED_BYTE,fe):e.texImage2D(he+ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return re}const T={};T[e.TEXTURE_2D]=A(e.TEXTURE_2D,e.TEXTURE_2D,1),T[e.TEXTURE_CUBE_MAP]=A(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[e.TEXTURE_2D_ARRAY]=A(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),T[e.TEXTURE_3D]=A(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),s.setClear(0),P(e.DEPTH_TEST),r.setFunc(Oa),Oe(!1),Te(Or),P(e.CULL_FACE),gt(yi);function P(L){d[L]!==!0&&(e.enable(L),d[L]=!0)}function $(L){d[L]!==!1&&(e.disable(L),d[L]=!1)}function oe(L,he){return f[L]!==he?(e.bindFramebuffer(L,he),f[L]=he,L===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=he),L===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=he),!0):!1}function ce(L,he){let ge=p,we=!1;if(L){ge=u.get(he),ge===void 0&&(ge=[],u.set(he,ge));const fe=L.textures;if(ge.length!==fe.length||ge[0]!==e.COLOR_ATTACHMENT0){for(let re=0,ye=fe.length;re<ye;re++)ge[re]=e.COLOR_ATTACHMENT0+re;ge.length=fe.length,we=!0}}else ge[0]!==e.BACK&&(ge[0]=e.BACK,we=!0);we&&e.drawBuffers(ge)}function be(L){return g!==L?(e.useProgram(L),g=L,!0):!1}const $e={[qi]:e.FUNC_ADD,[Q0]:e.FUNC_SUBTRACT,[j0]:e.FUNC_REVERSE_SUBTRACT};$e[ic]=e.MIN,$e[ac]=e.MAX;const C={[hl]:e.ZERO,[ul]:e.ONE,[dl]:e.SRC_COLOR,[fl]:e.SRC_ALPHA,[cl]:e.SRC_ALPHA_SATURATE,[ll]:e.DST_COLOR,[sl]:e.DST_ALPHA,[rl]:e.ONE_MINUS_SRC_COLOR,[ol]:e.ONE_MINUS_SRC_ALPHA,[al]:e.ONE_MINUS_DST_COLOR,[il]:e.ONE_MINUS_DST_ALPHA,[nl]:e.CONSTANT_COLOR,[tl]:e.ONE_MINUS_CONSTANT_COLOR,[el]:e.CONSTANT_ALPHA,[J0]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(L,he,ge,we,fe,re,ye,We,_t,dt){if(L===yi){v===!0&&($(e.BLEND),v=!1);return}if(v===!1&&(P(e.BLEND),v=!0),L!==Fl){if(L!==m||dt!==S){if((h!==qi||M!==qi)&&(e.blendEquation(e.FUNC_ADD),h=qi,M=qi),dt)switch(L){case Ca:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uo:e.blendFunc(e.ONE,e.ONE);break;case Br:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Br:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,x=null,I=null,U=null,F.set(0,0,0),N=0,m=L,S=dt}return}fe=fe||he,re=re||ge,ye=ye||we,(he!==h||fe!==M)&&(e.blendEquationSeparate($e[he],$e[fe]),h=he,M=fe),(ge!==w||we!==x||re!==I||ye!==U)&&(e.blendFuncSeparate(C[ge],C[we],C[re],C[ye]),w=ge,x=we,I=re,U=ye),(We.equals(F)===!1||_t!==N)&&(e.blendColor(We.r,We.g,We.b,_t),F.copy(We),N=_t),m=L,S=!1}function Ve(L,he){L.side===Dt?$(e.CULL_FACE):P(e.CULL_FACE);let ge=L.side===vn;he&&(ge=!ge),Oe(ge),L.blending===Ca&&L.transparent===!1?gt(yi):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const we=L.stencilWrite;s.setTest(we),we&&(s.setMask(L.stencilWriteMask),s.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),s.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):$(e.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(L){E!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),E=L)}function Te(L){L!==Ll?(P(e.CULL_FACE),L!==D&&(L===Or?e.cullFace(e.BACK):L===Ol?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):$(e.CULL_FACE),D=L}function Tt(L){L!==V&&(q&&e.lineWidth(L),V=L)}function Re(L,he,ge){L?(P(e.POLYGON_OFFSET_FILL),(Y!==he||Z!==ge)&&(e.polygonOffset(he,ge),Y=he,Z=ge)):$(e.POLYGON_OFFSET_FILL)}function Ye(L){L?P(e.SCISSOR_TEST):$(e.SCISSOR_TEST)}function Vt(L){L===void 0&&(L=e.TEXTURE0+k-1),pe!==L&&(e.activeTexture(L),pe=L)}function Lt(L,he,ge){ge===void 0&&(pe===null?ge=e.TEXTURE0+k-1:ge=pe);let we=G[ge];we===void 0&&(we={type:void 0,texture:void 0},G[ge]=we),(we.type!==L||we.texture!==he)&&(pe!==ge&&(e.activeTexture(ge),pe=ge),e.bindTexture(L,he||T[L]),we.type=L,we.texture=he)}function y(){const L=G[pe];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{e.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{e.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{e.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{e.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{e.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(){try{e.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{e.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{e.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{e.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{e.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(L){O.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),O.copy(L))}function ze(L){K.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function Ie(L,he){let ge=c.get(he);ge===void 0&&(ge=new WeakMap,c.set(he,ge));let we=ge.get(L);we===void 0&&(we=e.getUniformBlockIndex(he,L.name),ge.set(L,we))}function _e(L,he){const we=c.get(he).get(L);l.get(he)!==we&&(e.uniformBlockBinding(he,we,L.__bindingPointIndex),l.set(he,we))}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},pe=null,G={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,h=null,w=null,x=null,M=null,I=null,U=null,F=new He(0,0,0),N=0,S=!1,E=null,D=null,V=null,Y=null,Z=null,O.set(0,0,e.canvas.width,e.canvas.height),K.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),s.reset()}return{buffers:{color:a,depth:r,stencil:s},enable:P,disable:$,bindFramebuffer:oe,drawBuffers:ce,useProgram:be,setBlending:gt,setMaterial:Ve,setFlipSided:Oe,setCullFace:Te,setLineWidth:Tt,setPolygonOffset:Re,setScissorTest:Ye,activeTexture:Vt,bindTexture:Lt,unbindTexture:y,compressedTexImage2D:_,compressedTexImage3D:W,texImage2D:Pe,texImage3D:ue,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:me,texStorage3D:Ce,texSubImage2D:ie,texSubImage3D:le,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:Me,viewport:ze,reset:Xe}}function Yh(e,t,n,i,o,a,r){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new en,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return p?new OffscreenCanvas(y,_):Jl("canvas")}function v(y,_,W){let ie=1;const le=Lt(y);if((le.width>W||le.height>W)&&(ie=W/Math.max(le.width,le.height)),ie<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const ne=Math.floor(ie*le.width),Ue=Math.floor(ie*le.height);f===void 0&&(f=g(ne,Ue));const me=_?g(ne,Ue):f;return me.width=ne,me.height=Ue,me.getContext("2d").drawImage(y,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ne+"x"+Ue+")."),me}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),y;return y}function m(y){return y.generateMipmaps}function h(y){e.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?e.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(y,_,W,ie,le=!1){if(y!==null){if(e[y]!==void 0)return e[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ne=_;if(_===e.RED&&(W===e.FLOAT&&(ne=e.R32F),W===e.HALF_FLOAT&&(ne=e.R16F),W===e.UNSIGNED_BYTE&&(ne=e.R8)),_===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(ne=e.R8UI),W===e.UNSIGNED_SHORT&&(ne=e.R16UI),W===e.UNSIGNED_INT&&(ne=e.R32UI),W===e.BYTE&&(ne=e.R8I),W===e.SHORT&&(ne=e.R16I),W===e.INT&&(ne=e.R32I)),_===e.RG&&(W===e.FLOAT&&(ne=e.RG32F),W===e.HALF_FLOAT&&(ne=e.RG16F),W===e.UNSIGNED_BYTE&&(ne=e.RG8)),_===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(ne=e.RG8UI),W===e.UNSIGNED_SHORT&&(ne=e.RG16UI),W===e.UNSIGNED_INT&&(ne=e.RG32UI),W===e.BYTE&&(ne=e.RG8I),W===e.SHORT&&(ne=e.RG16I),W===e.INT&&(ne=e.RG32I)),_===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(ne=e.RGB8UI),W===e.UNSIGNED_SHORT&&(ne=e.RGB16UI),W===e.UNSIGNED_INT&&(ne=e.RGB32UI),W===e.BYTE&&(ne=e.RGB8I),W===e.SHORT&&(ne=e.RGB16I),W===e.INT&&(ne=e.RGB32I)),_===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(ne=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(ne=e.RGBA16UI),W===e.UNSIGNED_INT&&(ne=e.RGBA32UI),W===e.BYTE&&(ne=e.RGBA8I),W===e.SHORT&&(ne=e.RGBA16I),W===e.INT&&(ne=e.RGBA32I)),_===e.RGB&&(W===e.UNSIGNED_INT_5_9_9_9_REV&&(ne=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(ne=e.R11F_G11F_B10F)),_===e.RGBA){const Ue=le?d0:Ft.getTransfer(ie);W===e.FLOAT&&(ne=e.RGBA32F),W===e.HALF_FLOAT&&(ne=e.RGBA16F),W===e.UNSIGNED_BYTE&&(ne=Ue===wt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(ne=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(ne=e.RGB5_A1)}return(ne===e.R16F||ne===e.R32F||ne===e.RG16F||ne===e.RG32F||ne===e.RGBA16F||ne===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ne}function M(y,_){let W;return y?_===null||_===la||_===sa?W=e.DEPTH24_STENCIL8:_===wi?W=e.DEPTH32F_STENCIL8:_===Fa&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===la||_===sa?W=e.DEPTH_COMPONENT24:_===wi?W=e.DEPTH_COMPONENT32F:_===Fa&&(W=e.DEPTH_COMPONENT16),W}function I(y,_){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==ta&&y.minFilter!==Hi?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function U(y){const _=y.target;_.removeEventListener("dispose",U),N(_),_.isVideoTexture&&d.delete(_)}function F(y){const _=y.target;_.removeEventListener("dispose",F),E(_)}function N(y){const _=i.get(y);if(_.__webglInit===void 0)return;const W=y.source,ie=u.get(W);if(ie){const le=ie[_.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(y),Object.keys(ie).length===0&&u.delete(W)}i.remove(y)}function S(y){const _=i.get(y);e.deleteTexture(_.__webglTexture);const W=y.source,ie=u.get(W);delete ie[_.__cacheKey],r.memory.textures--}function E(y){const _=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let le=0;le<_.__webglFramebuffer[ie].length;le++)e.deleteFramebuffer(_.__webglFramebuffer[ie][le]);else e.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)e.deleteFramebuffer(_.__webglFramebuffer[ie]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const W=y.textures;for(let ie=0,le=W.length;ie<le;ie++){const ne=i.get(W[ie]);ne.__webglTexture&&(e.deleteTexture(ne.__webglTexture),r.memory.textures--),i.remove(W[ie])}i.remove(y)}let D=0;function V(){D=0}function Y(){const y=D;return y>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+o.maxTextures),D+=1,y}function Z(y){const _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function k(y,_){const W=i.get(y);if(y.isVideoTexture&&Ye(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&W.__version!==y.version){const ie=y.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T(W,y,_);return}}else y.isExternalTexture&&(W.__webglTexture=y.sourceTexture?y.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+_)}function q(y,_){const W=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&W.__version!==y.version){T(W,y,_);return}n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+_)}function te(y,_){const W=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&W.__version!==y.version){T(W,y,_);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+_)}function X(y,_){const W=i.get(y);if(y.version>0&&W.__version!==y.version){P(W,y,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+_)}const pe={[Pn]:e.REPEAT,[Wo]:e.CLAMP_TO_EDGE,[pl]:e.MIRRORED_REPEAT},G={[ta]:e.NEAREST,[ml]:e.NEAREST_MIPMAP_NEAREST,[va]:e.NEAREST_MIPMAP_LINEAR,[Hi]:e.LINEAR,[no]:e.LINEAR_MIPMAP_NEAREST,[Qi]:e.LINEAR_MIPMAP_LINEAR},ee={[Sl]:e.NEVER,[bl]:e.ALWAYS,[Ml]:e.LESS,[t0]:e.LEQUAL,[xl]:e.EQUAL,[_l]:e.GEQUAL,[vl]:e.GREATER,[gl]:e.NOTEQUAL};function ae(y,_){if(_.type===wi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Hi||_.magFilter===no||_.magFilter===va||_.magFilter===Qi||_.minFilter===Hi||_.minFilter===no||_.minFilter===va||_.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(y,e.TEXTURE_WRAP_S,pe[_.wrapS]),e.texParameteri(y,e.TEXTURE_WRAP_T,pe[_.wrapT]),(y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY)&&e.texParameteri(y,e.TEXTURE_WRAP_R,pe[_.wrapR]),e.texParameteri(y,e.TEXTURE_MAG_FILTER,G[_.magFilter]),e.texParameteri(y,e.TEXTURE_MIN_FILTER,G[_.minFilter]),_.compareFunction&&(e.texParameteri(y,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(y,e.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ta||_.minFilter!==va&&_.minFilter!==Qi||_.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");e.texParameterf(y,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,o.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function O(y,_){let W=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",U));const ie=_.source;let le=u.get(ie);le===void 0&&(le={},u.set(ie,le));const ne=Z(_);if(ne!==y.__cacheKey){le[ne]===void 0&&(le[ne]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,W=!0),le[ne].usedTimes++;const Ue=le[y.__cacheKey];Ue!==void 0&&(le[y.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(_)),y.__cacheKey=ne,y.__webglTexture=le[ne].texture}return W}function K(y,_,W){return Math.floor(Math.floor(y/W)/_)}function A(y,_,W,ie){const ne=y.updateRanges;if(ne.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,W,ie,_.data);else{ne.sort((ue,Me)=>ue.start-Me.start);let Ue=0;for(let ue=1;ue<ne.length;ue++){const Me=ne[Ue],ze=ne[ue],Ie=Me.start+Me.count,_e=K(ze.start,_.width,4),Xe=K(Me.start,_.width,4);ze.start<=Ie+1&&_e===Xe&&K(ze.start+ze.count-1,_.width,4)===_e?Me.count=Math.max(Me.count,ze.start+ze.count-Me.start):(++Ue,ne[Ue]=ze)}ne.length=Ue+1;const me=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),Pe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let ue=0,Me=ne.length;ue<Me;ue++){const ze=ne[ue],Ie=Math.floor(ze.start/4),_e=Math.ceil(ze.count/4),Xe=Ie%_.width,L=Math.floor(Ie/_.width),he=_e,ge=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,Xe,L,he,ge,W,ie,_.data)}y.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,me),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Pe)}}function T(y,_,W){let ie=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ie=e.TEXTURE_3D);const le=O(y,_),ne=_.source;n.bindTexture(ie,y.__webglTexture,e.TEXTURE0+W);const Ue=i.get(ne);if(ne.version!==Ue.__version||le===!0){n.activeTexture(e.TEXTURE0+W);const me=Ft.getPrimaries(Ft.workingColorSpace),Ce=_.colorSpace===Bi?null:Ft.getPrimaries(_.colorSpace),Pe=_.colorSpace===Bi||me===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ue=v(_.image,!1,o.maxTextureSize);ue=Vt(_,ue);const Me=a.convert(_.format,_.colorSpace),ze=a.convert(_.type);let Ie=x(_.internalFormat,Me,ze,_.colorSpace,_.isVideoTexture);ae(ie,_);let _e;const Xe=_.mipmaps,L=_.isVideoTexture!==!0,he=Ue.__version===void 0||le===!0,ge=ne.dataReady,we=I(_,ue);if(_.isDepthTexture)Ie=M(_.format===La,_.type),he&&(L?n.texStorage2D(e.TEXTURE_2D,1,Ie,ue.width,ue.height):n.texImage2D(e.TEXTURE_2D,0,Ie,ue.width,ue.height,0,Me,ze,null));else if(_.isDataTexture)if(Xe.length>0){L&&he&&n.texStorage2D(e.TEXTURE_2D,we,Ie,Xe[0].width,Xe[0].height);for(let fe=0,re=Xe.length;fe<re;fe++)_e=Xe[fe],L?ge&&n.texSubImage2D(e.TEXTURE_2D,fe,0,0,_e.width,_e.height,Me,ze,_e.data):n.texImage2D(e.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,Me,ze,_e.data);_.generateMipmaps=!1}else L?(he&&n.texStorage2D(e.TEXTURE_2D,we,Ie,ue.width,ue.height),ge&&A(_,ue,Me,ze)):n.texImage2D(e.TEXTURE_2D,0,Ie,ue.width,ue.height,0,Me,ze,ue.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&he&&n.texStorage3D(e.TEXTURE_2D_ARRAY,we,Ie,Xe[0].width,Xe[0].height,ue.depth);for(let fe=0,re=Xe.length;fe<re;fe++)if(_e=Xe[fe],_.format!==qn)if(Me!==null)if(L){if(ge)if(_.layerUpdates.size>0){const ye=Gr(_e.width,_e.height,_.format,_.type);for(const We of _.layerUpdates){const _t=_e.data.subarray(We*ye/_e.data.BYTES_PER_ELEMENT,(We+1)*ye/_e.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,We,_e.width,_e.height,1,Me,_t)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,ue.depth,Me,_e.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,Ie,_e.width,_e.height,ue.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ge&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,ue.depth,Me,ze,_e.data):n.texImage3D(e.TEXTURE_2D_ARRAY,fe,Ie,_e.width,_e.height,ue.depth,0,Me,ze,_e.data)}else{L&&he&&n.texStorage2D(e.TEXTURE_2D,we,Ie,Xe[0].width,Xe[0].height);for(let fe=0,re=Xe.length;fe<re;fe++)_e=Xe[fe],_.format!==qn?Me!==null?L?ge&&n.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,_e.width,_e.height,Me,_e.data):n.compressedTexImage2D(e.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ge&&n.texSubImage2D(e.TEXTURE_2D,fe,0,0,_e.width,_e.height,Me,ze,_e.data):n.texImage2D(e.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,Me,ze,_e.data)}else if(_.isDataArrayTexture)if(L){if(he&&n.texStorage3D(e.TEXTURE_2D_ARRAY,we,Ie,ue.width,ue.height,ue.depth),ge)if(_.layerUpdates.size>0){const fe=Gr(ue.width,ue.height,_.format,_.type);for(const re of _.layerUpdates){const ye=ue.data.subarray(re*fe/ue.data.BYTES_PER_ELEMENT,(re+1)*fe/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,re,ue.width,ue.height,1,Me,ze,ye)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,ze,ue.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,ue.width,ue.height,ue.depth,0,Me,ze,ue.data);else if(_.isData3DTexture)L?(he&&n.texStorage3D(e.TEXTURE_3D,we,Ie,ue.width,ue.height,ue.depth),ge&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,ze,ue.data)):n.texImage3D(e.TEXTURE_3D,0,Ie,ue.width,ue.height,ue.depth,0,Me,ze,ue.data);else if(_.isFramebufferTexture){if(he)if(L)n.texStorage2D(e.TEXTURE_2D,we,Ie,ue.width,ue.height);else{let fe=ue.width,re=ue.height;for(let ye=0;ye<we;ye++)n.texImage2D(e.TEXTURE_2D,ye,Ie,fe,re,0,Me,ze,null),fe>>=1,re>>=1}}else if(Xe.length>0){if(L&&he){const fe=Lt(Xe[0]);n.texStorage2D(e.TEXTURE_2D,we,Ie,fe.width,fe.height)}for(let fe=0,re=Xe.length;fe<re;fe++)_e=Xe[fe],L?ge&&n.texSubImage2D(e.TEXTURE_2D,fe,0,0,Me,ze,_e):n.texImage2D(e.TEXTURE_2D,fe,Ie,Me,ze,_e);_.generateMipmaps=!1}else if(L){if(he){const fe=Lt(ue);n.texStorage2D(e.TEXTURE_2D,we,Ie,fe.width,fe.height)}ge&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,ze,ue)}else n.texImage2D(e.TEXTURE_2D,0,Ie,Me,ze,ue);m(_)&&h(ie),Ue.__version=ne.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function P(y,_,W){if(_.image.length!==6)return;const ie=O(y,_),le=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+W);const ne=i.get(le);if(le.version!==ne.__version||ie===!0){n.activeTexture(e.TEXTURE0+W);const Ue=Ft.getPrimaries(Ft.workingColorSpace),me=_.colorSpace===Bi?null:Ft.getPrimaries(_.colorSpace),Ce=_.colorSpace===Bi||Ue===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=_.isCompressedTexture||_.image[0].isCompressedTexture,ue=_.image[0]&&_.image[0].isDataTexture,Me=[];for(let re=0;re<6;re++)!Pe&&!ue?Me[re]=v(_.image[re],!0,o.maxCubemapSize):Me[re]=ue?_.image[re].image:_.image[re],Me[re]=Vt(_,Me[re]);const ze=Me[0],Ie=a.convert(_.format,_.colorSpace),_e=a.convert(_.type),Xe=x(_.internalFormat,Ie,_e,_.colorSpace),L=_.isVideoTexture!==!0,he=ne.__version===void 0||ie===!0,ge=le.dataReady;let we=I(_,ze);ae(e.TEXTURE_CUBE_MAP,_);let fe;if(Pe){L&&he&&n.texStorage2D(e.TEXTURE_CUBE_MAP,we,Xe,ze.width,ze.height);for(let re=0;re<6;re++){fe=Me[re].mipmaps;for(let ye=0;ye<fe.length;ye++){const We=fe[ye];_.format!==qn?Ie!==null?L?ge&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,0,0,We.width,We.height,Ie,We.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,Xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,0,0,We.width,We.height,Ie,_e,We.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,Xe,We.width,We.height,0,Ie,_e,We.data)}}}else{if(fe=_.mipmaps,L&&he){fe.length>0&&we++;const re=Lt(Me[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,we,Xe,re.width,re.height)}for(let re=0;re<6;re++)if(ue){L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Me[re].width,Me[re].height,Ie,_e,Me[re].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Xe,Me[re].width,Me[re].height,0,Ie,_e,Me[re].data);for(let ye=0;ye<fe.length;ye++){const _t=fe[ye].image[re].image;L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,0,0,_t.width,_t.height,Ie,_e,_t.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,Xe,_t.width,_t.height,0,Ie,_e,_t.data)}}else{L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ie,_e,Me[re]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Xe,Ie,_e,Me[re]);for(let ye=0;ye<fe.length;ye++){const We=fe[ye];L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,0,0,Ie,_e,We.image[re]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,Xe,Ie,_e,We.image[re])}}}m(_)&&h(e.TEXTURE_CUBE_MAP),ne.__version=le.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function $(y,_,W,ie,le,ne){const Ue=a.convert(W.format,W.colorSpace),me=a.convert(W.type),Ce=x(W.internalFormat,Ue,me,W.colorSpace),Pe=i.get(_),ue=i.get(W);if(ue.__renderTarget=_,!Pe.__hasExternalTextures){const Me=Math.max(1,_.width>>ne),ze=Math.max(1,_.height>>ne);le===e.TEXTURE_3D||le===e.TEXTURE_2D_ARRAY?n.texImage3D(le,ne,Ce,Me,ze,_.depth,0,Ue,me,null):n.texImage2D(le,ne,Ce,Me,ze,0,Ue,me,null)}n.bindFramebuffer(e.FRAMEBUFFER,y),Re(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,le,ue.__webglTexture,0,Tt(_)):(le===e.TEXTURE_2D||le>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,le,ue.__webglTexture,ne),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(y,_,W){if(e.bindRenderbuffer(e.RENDERBUFFER,y),_.depthBuffer){const ie=_.depthTexture,le=ie&&ie.isDepthTexture?ie.type:null,ne=M(_.stencilBuffer,le),Ue=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=Tt(_);Re(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,ne,_.width,_.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,ne,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,ne,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ue,e.RENDERBUFFER,y)}else{const ie=_.textures;for(let le=0;le<ie.length;le++){const ne=ie[le],Ue=a.convert(ne.format,ne.colorSpace),me=a.convert(ne.type),Ce=x(ne.internalFormat,Ue,me,ne.colorSpace),Pe=Tt(_);W&&Re(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,Ce,_.width,_.height):Re(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe,Ce,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=i.get(_.depthTexture);ie.__renderTarget=_,(!ie.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);const le=ie.__webglTexture,ne=Tt(_);if(_.depthTexture.format===Vo)Re(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,le,0,ne):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,le,0);else if(_.depthTexture.format===La)Re(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,le,0,ne):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function be(y){const _=i.get(y),W=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){const ie=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ie){const le=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ie.removeEventListener("dispose",le)};ie.addEventListener("dispose",le),_.__depthDisposeCallback=le}_.__boundDepthTexture=ie}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const ie=y.texture.mipmaps;ie&&ie.length>0?ce(_.__webglFramebuffer[0],y):ce(_.__webglFramebuffer,y)}else if(W){_.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[ie]),_.__webglDepthbuffer[ie]===void 0)_.__webglDepthbuffer[ie]=e.createRenderbuffer(),oe(_.__webglDepthbuffer[ie],y,!1);else{const le=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=_.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,ne)}}else{const ie=y.texture.mipmaps;if(ie&&ie.length>0?n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),oe(_.__webglDepthbuffer,y,!1);else{const le=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,ne)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function $e(y,_,W){const ie=i.get(y);_!==void 0&&$(ie.__webglFramebuffer,y,y.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&be(y)}function C(y){const _=y.texture,W=i.get(y),ie=i.get(_);y.addEventListener("dispose",F);const le=y.textures,ne=y.isWebGLCubeRenderTarget===!0,Ue=le.length>1;if(Ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=_.version,r.memory.textures++),ne){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)W.__webglFramebuffer[me][Ce]=e.createFramebuffer()}else W.__webglFramebuffer[me]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<_.mipmaps.length;me++)W.__webglFramebuffer[me]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(Ue)for(let me=0,Ce=le.length;me<Ce;me++){const Pe=i.get(le[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=e.createTexture(),r.memory.textures++)}if(y.samples>0&&Re(y)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<le.length;me++){const Ce=le[me];W.__webglColorRenderbuffer[me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[me]);const Pe=a.convert(Ce.format,Ce.colorSpace),ue=a.convert(Ce.type),Me=x(Ce.internalFormat,Pe,ue,Ce.colorSpace,y.isXRRenderTarget===!0),ze=Tt(y);e.renderbufferStorageMultisample(e.RENDERBUFFER,ze,Me,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,W.__webglColorRenderbuffer[me])}e.bindRenderbuffer(e.RENDERBUFFER,null),y.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,y,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){n.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(e.TEXTURE_CUBE_MAP,_);for(let me=0;me<6;me++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)$(W.__webglFramebuffer[me][Ce],y,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce);else $(W.__webglFramebuffer[me],y,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(_)&&h(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ue){for(let me=0,Ce=le.length;me<Ce;me++){const Pe=le[me],ue=i.get(Pe);let Me=e.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Me=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Me,ue.__webglTexture),ae(Me,Pe),$(W.__webglFramebuffer,y,Pe,e.COLOR_ATTACHMENT0+me,Me,0),m(Pe)&&h(Me)}n.unbindTexture()}else{let me=e.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(me=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(me,ie.__webglTexture),ae(me,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)$(W.__webglFramebuffer[Ce],y,_,e.COLOR_ATTACHMENT0,me,Ce);else $(W.__webglFramebuffer,y,_,e.COLOR_ATTACHMENT0,me,0);m(_)&&h(me),n.unbindTexture()}y.depthBuffer&&be(y)}function gt(y){const _=y.textures;for(let W=0,ie=_.length;W<ie;W++){const le=_[W];if(m(le)){const ne=w(y),Ue=i.get(le).__webglTexture;n.bindTexture(ne,Ue),h(ne),n.unbindTexture()}}}const Ve=[],Oe=[];function Te(y){if(y.samples>0){if(Re(y)===!1){const _=y.textures,W=y.width,ie=y.height;let le=e.COLOR_BUFFER_BIT;const ne=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ue=i.get(y),me=_.length>1;if(me)for(let Pe=0;Pe<_.length;Pe++)n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Ce=y.texture.mipmaps;Ce&&Ce.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<_.length;Pe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(le|=e.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(le|=e.STENCIL_BUFFER_BIT)),me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);const ue=i.get(_[Pe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ue,0)}e.blitFramebuffer(0,0,W,ie,0,0,W,ie,le,e.NEAREST),l===!0&&(Ve.length=0,Oe.length=0,Ve.push(e.COLOR_ATTACHMENT0+Pe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Ve.push(ne),Oe.push(ne),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<_.length;Pe++){n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);const ue=i.get(_[Pe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.TEXTURE_2D,ue,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const _=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function Tt(y){return Math.min(o.maxSamples,y.samples)}function Re(y){const _=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ye(y){const _=r.render.frame;d.get(y)!==_&&(d.set(y,_),y.update())}function Vt(y,_){const W=y.colorSpace,ie=y.format,le=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||W!==ka&&W!==Bi&&(Ft.getTransfer(W)===wt?(ie!==qn||le!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),_}function Lt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=$e,this.setupRenderTarget=C,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Re}function qh(e,t){function n(i,o=Bi){let a;const r=Ft.getTransfer(o);if(i===Ci)return e.UNSIGNED_BYTE;if(i===n0)return e.UNSIGNED_SHORT_4_4_4_4;if(i===i0)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Rl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cl)return e.BYTE;if(i===Pl)return e.SHORT;if(i===Fa)return e.UNSIGNED_SHORT;if(i===o0)return e.INT;if(i===la)return e.UNSIGNED_INT;if(i===wi)return e.FLOAT;if(i===Wa)return e.HALF_FLOAT;if(i===Il)return e.ALPHA;if(i===Ul)return e.RGB;if(i===qn)return e.RGBA;if(i===Vo)return e.DEPTH_COMPONENT;if(i===La)return e.DEPTH_STENCIL;if(i===Dl)return e.RED;if(i===r0)return e.RED_INTEGER;if(i===Nl)return e.RG;if(i===s0)return e.RG_INTEGER;if(i===l0)return e.RGBA_INTEGER;if(i===io||i===ao||i===oo||i===ro)if(r===wt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lr||i===cr||i===fr||i===dr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===lr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ur||i===hr||i===pr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ur||i===hr)return r===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===pr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mr||i===gr||i===vr||i===_r||i===xr||i===Mr||i===br||i===Sr||i===Er||i===wr||i===Tr||i===Ar||i===yr||i===Rr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_r)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===br)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Er)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ar)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rr)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cr||i===Pr||i===Ir)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Cr)return r===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ir)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ur||i===Dr||i===Nr||i===Lr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ur)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Dr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const Kh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$h=`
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

}`;class Zh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new a0(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Jt({vertexShader:Kh,fragmentShader:$h,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pt(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jh extends K0{constructor(t,n){super();const i=this;let o=null,a=1,r=null,s="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Zh,h={},w=n.getContextAttributes();let x=null,M=null;const I=[],U=[],F=new en;let N=null;const S=new Ai;S.viewport=new hn;const E=new Ai;E.viewport=new hn;const D=[S,E],V=new $0;let Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let P=I[T];return P===void 0&&(P=new to,I[T]=P),P.getTargetRaySpace()},this.getControllerGrip=function(T){let P=I[T];return P===void 0&&(P=new to,I[T]=P),P.getGripSpace()},this.getHand=function(T){let P=I[T];return P===void 0&&(P=new to,I[T]=P),P.getHandSpace()};function k(T){const P=U.indexOf(T.inputSource);if(P===-1)return;const $=I[P];$!==void 0&&($.update(T.inputSource,T.frame,c||r),$.dispatchEvent({type:T.type,data:T.inputSource}))}function q(){o.removeEventListener("select",k),o.removeEventListener("selectstart",k),o.removeEventListener("selectend",k),o.removeEventListener("squeeze",k),o.removeEventListener("squeezestart",k),o.removeEventListener("squeezeend",k),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",te);for(let T=0;T<I.length;T++){const P=U[T];P!==null&&(U[T]=null,I[T].disconnect(P))}Y=null,Z=null,m.reset();for(const T in h)delete h[T];t.setRenderTarget(x),p=null,u=null,f=null,o=null,M=null,A.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){a=T,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){s=T,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(o,n)),f},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(T){if(o=T,o!==null){if(x=t.getRenderTarget(),o.addEventListener("select",k),o.addEventListener("selectstart",k),o.addEventListener("selectend",k),o.addEventListener("squeeze",k),o.addEventListener("squeezestart",k),o.addEventListener("squeezeend",k),o.addEventListener("end",q),o.addEventListener("inputsourceschange",te),w.xrCompatible!==!0&&await n.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,oe=null,ce=null;w.depth&&(ce=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,$=w.stencil?La:Vo,oe=w.stencil?sa:la);const be={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(be),o.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ri(u.textureWidth,u.textureHeight,{format:qn,type:Ci,depthTexture:new e0(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const $={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(o,n,$),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ri(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(s),A.setContext(o),A.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(T){for(let P=0;P<T.removed.length;P++){const $=T.removed[P],oe=U.indexOf($);oe>=0&&(U[oe]=null,I[oe].disconnect($))}for(let P=0;P<T.added.length;P++){const $=T.added[P];let oe=U.indexOf($);if(oe===-1){for(let be=0;be<I.length;be++)if(be>=U.length){U.push($),oe=be;break}else if(U[be]===null){U[be]=$,oe=be;break}if(oe===-1)break}const ce=I[oe];ce&&ce.connect($)}}const X=new Ne,pe=new Ne;function G(T,P,$){X.setFromMatrixPosition(P.matrixWorld),pe.setFromMatrixPosition($.matrixWorld);const oe=X.distanceTo(pe),ce=P.projectionMatrix.elements,be=$.projectionMatrix.elements,$e=ce[14]/(ce[10]-1),C=ce[14]/(ce[10]+1),gt=(ce[9]+1)/ce[5],Ve=(ce[9]-1)/ce[5],Oe=(ce[8]-1)/ce[0],Te=(be[8]+1)/be[0],Tt=$e*Oe,Re=$e*Te,Ye=oe/(-Oe+Te),Vt=Ye*-Oe;if(P.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Vt),T.translateZ(Ye),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),ce[10]===-1)T.projectionMatrix.copy(P.projectionMatrix),T.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{const Lt=$e+Ye,y=C+Ye,_=Tt-Vt,W=Re+(oe-Vt),ie=gt*C/y*Lt,le=Ve*C/y*Lt;T.projectionMatrix.makePerspective(_,W,ie,le,Lt,y),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function ee(T,P){P===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(P.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(o===null)return;let P=T.near,$=T.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&($=m.depthFar)),V.near=E.near=S.near=P,V.far=E.far=S.far=$,(Y!==V.near||Z!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,Z=V.far),V.layers.mask=T.layers.mask|6,S.layers.mask=V.layers.mask&3,E.layers.mask=V.layers.mask&5;const oe=T.parent,ce=V.cameras;ee(V,oe);for(let be=0;be<ce.length;be++)ee(ce[be],oe);ce.length===2?G(V,S,E):V.projectionMatrix.copy(S.projectionMatrix),ae(T,V,oe)};function ae(T,P,$){$===null?T.matrix.copy(P.matrixWorld):(T.matrix.copy($.matrixWorld),T.matrix.invert(),T.matrix.multiply(P.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(P.projectionMatrix),T.projectionMatrixInverse.copy(P.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Z0*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(T){l=T,u!==null&&(u.fixedFoveation=T),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=T)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(T){return h[T]};let O=null;function K(T,P){if(d=P.getViewerPose(c||r),g=P,d!==null){const $=d.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let oe=!1;$.length!==V.cameras.length&&(V.cameras.length=0,oe=!0);for(let C=0;C<$.length;C++){const gt=$[C];let Ve=null;if(p!==null)Ve=p.getViewport(gt);else{const Te=f.getViewSubImage(u,gt);Ve=Te.viewport,C===0&&(t.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(M))}let Oe=D[C];Oe===void 0&&(Oe=new Ai,Oe.layers.enable(C),Oe.viewport=new hn,D[C]=Oe),Oe.matrix.fromArray(gt.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(gt.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),C===0&&(V.matrix.copy(Oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),oe===!0&&V.cameras.push(Oe)}const ce=o.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const C=f.getDepthInformation($[0]);C&&C.isValid&&C.texture&&m.init(C,o.renderState)}if(ce&&ce.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let C=0;C<$.length;C++){const gt=$[C].camera;if(gt){let Ve=h[gt];Ve||(Ve=new a0,h[gt]=Ve);const Oe=f.getCameraImage(gt);Ve.sourceTexture=Oe}}}}for(let $=0;$<I.length;$++){const oe=U[$],ce=I[$];oe!==null&&ce!==void 0&&ce.update(oe,P,c||r)}O&&O(T,P),P.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:P}),g=null}const A=new b0;A.setAnimationLoop(K),this.setAnimationLoop=function(T){O=T},this.dispose=function(){}}}const pi=new ke,Qh=new Nt;function Jh(e,t){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,f0(e)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function o(m,h,w,x,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(m,h):h.isMeshToonMaterial?(a(m,h),f(m,h)):h.isMeshPhongMaterial?(a(m,h),d(m,h)):h.isMeshStandardMaterial?(a(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(a(m,h),g(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),v(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&s(m,h)):h.isPointsMaterial?l(m,h,w,x):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===vn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===vn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const w=t.get(h),x=w.envMap,M=w.envMapRotation;x&&(m.envMap.value=x,pi.copy(M),pi.x*=-1,pi.y*=-1,pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Qh.makeRotationFromEuler(pi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function s(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,w,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=x*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===vn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const w=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function ep(e,t,n,i){let o={},a={},r=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const M=x.program;i.uniformBlockBinding(w,M)}function c(w,x){let M=o[w.id];M===void 0&&(g(w),M=d(w),o[w.id]=M,w.addEventListener("dispose",m));const I=x.program;i.updateUBOMapping(w,I);const U=t.render.frame;a[w.id]!==U&&(u(w),a[w.id]=U)}function d(w){const x=f();w.__bindingPointIndex=x;const M=e.createBuffer(),I=w.__size,U=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,I,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function f(){for(let w=0;w<s;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const x=o[w.id],M=w.uniforms,I=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let U=0,F=M.length;U<F;U++){const N=Array.isArray(M[U])?M[U]:[M[U]];for(let S=0,E=N.length;S<E;S++){const D=N[S];if(p(D,U,S,I)===!0){const V=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value];let Z=0;for(let k=0;k<Y.length;k++){const q=Y[k],te=v(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,V+Z,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(w,x,M,I){const U=w.value,F=x+"_"+M;if(I[F]===void 0)return typeof U=="number"||typeof U=="boolean"?I[F]=U:I[F]=U.clone(),!0;{const N=I[F];if(typeof U=="number"||typeof U=="boolean"){if(N!==U)return I[F]=U,!0}else if(N.equals(U)===!1)return N.copy(U),!0}return!1}function g(w){const x=w.uniforms;let M=0;const I=16;for(let F=0,N=x.length;F<N;F++){const S=Array.isArray(x[F])?x[F]:[x[F]];for(let E=0,D=S.length;E<D;E++){const V=S[E],Y=Array.isArray(V.value)?V.value:[V.value];for(let Z=0,k=Y.length;Z<k;Z++){const q=Y[Z],te=v(q),X=M%I,pe=X%te.boundary,G=X+pe;M+=pe,G!==0&&I-G<te.storage&&(M+=I-G),V.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=te.storage}}}const U=M%I;return U>0&&(M+=I-U),w.__size=M,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),e.deleteBuffer(o[x.id]),delete o[x.id],delete a[x.id]}function h(){for(const w in o)e.deleteBuffer(o[w]);r=[],o={},a={}}return{bind:l,update:c,dispose:h}}class tp{constructor(t={}){const{canvas:n=k0(),context:i=null,depth:o=!0,stencil:a=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,h=null;const w=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let I=!1;this._outputColorSpace=_n;let U=0,F=0,N=null,S=-1,E=null;const D=new hn,V=new hn;let Y=null;const Z=new He(0);let k=0,q=n.width,te=n.height,X=1,pe=null,G=null;const ee=new hn(0,0,q,te),ae=new hn(0,0,q,te);let O=!1;const K=new Ho;let A=!1,T=!1;const P=new Nt,$=new Ne,oe=new hn,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function $e(){return N===null?X:1}let C=i;function gt(b,z){return n.getContext(b,z)}try{const b={alpha:!0,depth:o,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${X0}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",we,!1),n.addEventListener("webglcontextcreationerror",fe,!1),C===null){const z="webgl2";if(C=gt(z,b),C===null)throw gt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Oe,Te,Tt,Re,Ye,Vt,Lt,y,_,W,ie,le,ne,Ue,me,Ce,Pe,ue,Me,ze,Ie,_e,Xe;function L(){Ve=new du(C),Ve.init(),Ie=new qh(C,Ve),Oe=new au(C,Ve,t,Ie),Te=new Xh(C,Ve),Oe.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),Tt=new pu(C),Re=new Uh,Ye=new Yh(C,Ve,Te,Re,Oe,Ie,Tt),Vt=new ru(M),Lt=new fu(M),y=new xc(C),_e=new nu(C,y),_=new uu(C,y,Tt,_e),W=new gu(C,_,y,Tt),ue=new mu(C,Oe,Ye),me=new ou(Re),ie=new Ih(M,Vt,Lt,Ve,Oe,_e,me),le=new Jh(M,Re),ne=new Nh,Ue=new Gh(Ve),Pe=new tu(M,Vt,Lt,Te,W,p,l),Ce=new Wh(M,W,Oe),Xe=new ep(C,Tt,Oe,Te),Me=new iu(C,Ve,Tt),ze=new hu(C,Ve,Tt),Tt.programs=ie.programs,M.capabilities=Oe,M.extensions=Ve,M.properties=Re,M.renderLists=ne,M.shadowMap=Ce,M.state=Te,M.info=Tt}L();const he=new jh(M,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(q,te,!1))},this.getSize=function(b){return b.set(q,te)},this.setSize=function(b,z,j=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,te=z,n.width=Math.floor(b*X),n.height=Math.floor(z*X),j===!0&&(n.style.width=b+"px",n.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(q*X,te*X).floor()},this.setDrawingBufferSize=function(b,z,j){q=b,te=z,X=j,n.width=Math.floor(b*j),n.height=Math.floor(z*j),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(ee)},this.setViewport=function(b,z,j,Q){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,z,j,Q),Te.viewport(D.copy(ee).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(ae)},this.setScissor=function(b,z,j,Q){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,z,j,Q),Te.scissor(V.copy(ae).multiplyScalar(X).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(b){Te.setScissorTest(O=b)},this.setOpaqueSort=function(b){pe=b},this.setTransparentSort=function(b){G=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,j=!0){let Q=0;if(b){let H=!1;if(N!==null){const de=N.texture.format;H=de===l0||de===s0||de===r0}if(H){const de=N.texture.type,xe=de===Ci||de===la||de===Fa||de===sa||de===n0||de===i0,Ae=Pe.getClearColor(),Se=Pe.getClearAlpha(),Be=Ae.r,Ge=Ae.g,De=Ae.b;xe?(g[0]=Be,g[1]=Ge,g[2]=De,g[3]=Se,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Be,v[1]=Ge,v[2]=De,v[3]=Se,C.clearBufferiv(C.COLOR,0,v))}else Q|=C.COLOR_BUFFER_BIT}z&&(Q|=C.DEPTH_BUFFER_BIT),j&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",we,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),Pe.dispose(),ne.dispose(),Ue.dispose(),Re.dispose(),Vt.dispose(),Lt.dispose(),W.dispose(),_e.dispose(),Xe.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",In),he.removeEventListener("sessionend",tr),di.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const b=Tt.autoReset,z=Ce.enabled,j=Ce.autoUpdate,Q=Ce.needsUpdate,H=Ce.type;L(),Tt.autoReset=b,Ce.enabled=z,Ce.autoUpdate=j,Ce.needsUpdate=Q,Ce.type=H}function fe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function re(b){const z=b.target;z.removeEventListener("dispose",re),ye(z)}function ye(b){We(b),Re.remove(b)}function We(b){const z=Re.get(b).programs;z!==void 0&&(z.forEach(function(j){ie.releaseProgram(j)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,j,Q,H,de){z===null&&(z=ce);const xe=H.isMesh&&H.matrixWorld.determinant()<0,Ae=B0(b,z,j,Q,H);Te.setMaterial(Q,xe);let Se=j.index,Be=1;if(Q.wireframe===!0){if(Se=_.getWireframeAttribute(j),Se===void 0)return;Be=2}const Ge=j.drawRange,De=j.attributes.position;let Ze=Ge.start*Be,mt=(Ge.start+Ge.count)*Be;de!==null&&(Ze=Math.max(Ze,de.start*Be),mt=Math.min(mt,(de.start+de.count)*Be)),Se!==null?(Ze=Math.max(Ze,0),mt=Math.min(mt,Se.count)):De!=null&&(Ze=Math.max(Ze,0),mt=Math.min(mt,De.count));const Pt=mt-Ze;if(Pt<0||Pt===1/0)return;_e.setup(H,Q,Ae,j,Se);let bt,vt=Me;if(Se!==null&&(bt=y.get(Se),vt=ze,vt.setIndex(bt)),H.isMesh)Q.wireframe===!0?(Te.setLineWidth(Q.wireframeLinewidth*$e()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(H.isLine){let Le=Q.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*$e()),H.isLineSegments?vt.setMode(C.LINES):H.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else H.isPoints?vt.setMode(C.POINTS):H.isSprite&&vt.setMode(C.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Le=H._multiDrawStarts,Rt=H._multiDrawCounts,tt=H._multiDrawCount,pn=Se?y.get(Se).bytesPerElement:1,Ui=Re.get(Q).currentProgram.getUniforms();for(let mn=0;mn<tt;mn++)Ui.setValue(C,"_gl_DrawID",mn),vt.render(Le[mn]/pn,Rt[mn])}else if(H.isInstancedMesh)vt.renderInstances(Ze,Pt,H.count);else if(j.isInstancedBufferGeometry){const Le=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Rt=Math.min(j.instanceCount,Le);vt.renderInstances(Ze,Pt,Rt)}else vt.render(Ze,Pt)};function _t(b,z,j){b.transparent===!0&&b.side===Dt&&b.forceSinglePass===!1?(b.side=vn,b.needsUpdate=!0,ga(b,z,j),b.side=ia,b.needsUpdate=!0,ga(b,z,j),b.side=Dt):ga(b,z,j)}this.compile=function(b,z,j=null){j===null&&(j=b),h=Ue.get(j),h.init(z),x.push(h),j.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),b!==j&&b.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),h.setupLights();const Q=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const de=H.material;if(de)if(Array.isArray(de))for(let xe=0;xe<de.length;xe++){const Ae=de[xe];_t(Ae,j,H),Q.add(Ae)}else _t(de,j,H),Q.add(de)}),h=x.pop(),Q},this.compileAsync=function(b,z,j=null){const Q=this.compile(b,z,j);return new Promise(H=>{function de(){if(Q.forEach(function(xe){Re.get(xe).currentProgram.isReady()&&Q.delete(xe)}),Q.size===0){H(b);return}setTimeout(de,10)}Ve.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let dt=null;function Gn(b){dt&&dt(b)}function In(){di.stop()}function tr(){di.start()}const di=new b0;di.setAnimationLoop(Gn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(b){dt=b,he.setAnimationLoop(b),b===null?di.stop():di.start()},he.addEventListener("sessionstart",In),he.addEventListener("sessionend",tr),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,z,N),h=Ue.get(b,x.length),h.init(z),x.push(h),P.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(P,sr,z.reversedDepth),T=this.localClippingEnabled,A=me.init(this.clippingPlanes,T),m=ne.get(b,w.length),m.init(),w.push(m),he.enabled===!0&&he.isPresenting===!0){const de=M.xr.getDepthSensingMesh();de!==null&&Ja(de,z,-1/0,M.sortObjects)}Ja(b,z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(pe,G),be=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,be&&Pe.addToRenderList(m,b),this.info.render.frame++,A===!0&&me.beginShadows();const j=h.state.shadowsArray;Ce.render(j,b,z),A===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,H=m.transmissive;if(h.setupLights(),z.isArrayCamera){const de=z.cameras;if(H.length>0)for(let xe=0,Ae=de.length;xe<Ae;xe++){const Se=de[xe];ir(Q,H,b,Se)}be&&Pe.render(b);for(let xe=0,Ae=de.length;xe<Ae;xe++){const Se=de[xe];nr(m,b,Se,Se.viewport)}}else H.length>0&&ir(Q,H,b,z),be&&Pe.render(b),nr(m,b,z);N!==null&&F===0&&(Ye.updateMultisampleRenderTarget(N),Ye.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(M,b,z),_e.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(h=x[x.length-1],A===!0&&me.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ja(b,z,j,Q){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){Q&&oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(P);const xe=W.update(b),Ae=b.material;Ae.visible&&m.push(b,xe,Ae,j,oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){const xe=W.update(b),Ae=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),oe.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),oe.copy(xe.boundingSphere.center)),oe.applyMatrix4(b.matrixWorld).applyMatrix4(P)),Array.isArray(Ae)){const Se=xe.groups;for(let Be=0,Ge=Se.length;Be<Ge;Be++){const De=Se[Be],Ze=Ae[De.materialIndex];Ze&&Ze.visible&&m.push(b,xe,Ze,j,oe.z,De)}}else Ae.visible&&m.push(b,xe,Ae,j,oe.z,null)}}const de=b.children;for(let xe=0,Ae=de.length;xe<Ae;xe++)Ja(de[xe],z,j,Q)}function nr(b,z,j,Q){const H=b.opaque,de=b.transmissive,xe=b.transparent;h.setupLightsView(j),A===!0&&me.setGlobalState(M.clippingPlanes,j),Q&&Te.viewport(D.copy(Q)),H.length>0&&ma(H,z,j),de.length>0&&ma(de,z,j),xe.length>0&&ma(xe,z,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ir(b,z,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new Ri(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Wa:Ci,minFilter:Qi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));const de=h.state.transmissionRenderTarget[Q.id],xe=Q.viewport||D;de.setSize(xe.z*M.transmissionResolutionScale,xe.w*M.transmissionResolutionScale);const Ae=M.getRenderTarget(),Se=M.getActiveCubeFace(),Be=M.getActiveMipmapLevel();M.setRenderTarget(de),M.getClearColor(Z),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),be&&Pe.render(j);const Ge=M.toneMapping;M.toneMapping=ai;const De=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),A===!0&&me.setGlobalState(M.clippingPlanes,Q),ma(b,j,Q),Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let mt=0,Pt=z.length;mt<Pt;mt++){const bt=z[mt],vt=bt.object,Le=bt.geometry,Rt=bt.material,tt=bt.group;if(Rt.side===Dt&&vt.layers.test(Q.layers)){const pn=Rt.side;Rt.side=vn,Rt.needsUpdate=!0,ar(vt,j,Q,Le,Rt,tt),Rt.side=pn,Rt.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de))}M.setRenderTarget(Ae,Se,Be),M.setClearColor(Z,k),De!==void 0&&(Q.viewport=De),M.toneMapping=Ge}function ma(b,z,j){const Q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,de=b.length;H<de;H++){const xe=b[H],Ae=xe.object,Se=xe.geometry,Be=xe.group;let Ge=xe.material;Ge.allowOverride===!0&&Q!==null&&(Ge=Q),Ae.layers.test(j.layers)&&ar(Ae,z,j,Se,Ge,Be)}}function ar(b,z,j,Q,H,de){b.onBeforeRender(M,z,j,Q,H,de),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(M,z,j,Q,b,de),H.transparent===!0&&H.side===Dt&&H.forceSinglePass===!1?(H.side=vn,H.needsUpdate=!0,M.renderBufferDirect(j,z,Q,H,b,de),H.side=ia,H.needsUpdate=!0,M.renderBufferDirect(j,z,Q,H,b,de),H.side=Dt):M.renderBufferDirect(j,z,Q,H,b,de),b.onAfterRender(M,z,j,Q,H,de)}function ga(b,z,j){z.isScene!==!0&&(z=ce);const Q=Re.get(b),H=h.state.lights,de=h.state.shadowsArray,xe=H.state.version,Ae=ie.getParameters(b,H.state,de,z,j),Se=ie.getProgramCacheKey(Ae);let Be=Q.programs;Q.environment=b.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(b.isMeshStandardMaterial?Lt:Vt).get(b.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",re),Be=new Map,Q.programs=Be);let Ge=Be.get(Se);if(Ge!==void 0){if(Q.currentProgram===Ge&&Q.lightsStateVersion===xe)return rr(b,Ae),Ge}else Ae.uniforms=ie.getUniforms(b),b.onBeforeCompile(Ae,M),Ge=ie.acquireProgram(Ae,Se),Be.set(Se,Ge),Q.uniforms=Ae.uniforms;const De=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=me.uniform),rr(b,Ae),Q.needsLights=G0(b),Q.lightsStateVersion=xe,Q.needsLights&&(De.ambientLightColor.value=H.state.ambient,De.lightProbe.value=H.state.probe,De.directionalLights.value=H.state.directional,De.directionalLightShadows.value=H.state.directionalShadow,De.spotLights.value=H.state.spot,De.spotLightShadows.value=H.state.spotShadow,De.rectAreaLights.value=H.state.rectArea,De.ltc_1.value=H.state.rectAreaLTC1,De.ltc_2.value=H.state.rectAreaLTC2,De.pointLights.value=H.state.point,De.pointLightShadows.value=H.state.pointShadow,De.hemisphereLights.value=H.state.hemi,De.directionalShadowMap.value=H.state.directionalShadowMap,De.directionalShadowMatrix.value=H.state.directionalShadowMatrix,De.spotShadowMap.value=H.state.spotShadowMap,De.spotLightMatrix.value=H.state.spotLightMatrix,De.spotLightMap.value=H.state.spotLightMap,De.pointShadowMap.value=H.state.pointShadowMap,De.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=Ge,Q.uniformsList=null,Ge}function or(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Pa.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function rr(b,z){const j=Re.get(b);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function B0(b,z,j,Q,H){z.isScene!==!0&&(z=ce),Ye.resetTextureUnits();const de=z.fog,xe=Q.isMeshStandardMaterial?z.environment:null,Ae=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ka,Se=(Q.isMeshStandardMaterial?Lt:Vt).get(Q.envMap||xe),Be=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ge=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),De=!!j.morphAttributes.position,Ze=!!j.morphAttributes.normal,mt=!!j.morphAttributes.color;let Pt=ai;Q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Pt=M.toneMapping);const bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=bt!==void 0?bt.length:0,Le=Re.get(Q),Rt=h.state.lights;if(A===!0&&(T===!0||b!==E)){const nn=b===E&&Q.id===S;me.setState(Q,b,nn)}let tt=!1;Q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Rt.state.version||Le.outputColorSpace!==Ae||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==Se||Q.fog===!0&&Le.fog!==de||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==me.numPlanes||Le.numIntersection!==me.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==Ge||Le.morphTargets!==De||Le.morphNormals!==Ze||Le.morphColors!==mt||Le.toneMapping!==Pt||Le.morphTargetsCount!==vt)&&(tt=!0):(tt=!0,Le.__version=Q.version);let pn=Le.currentProgram;tt===!0&&(pn=ga(Q,z,H));let Ui=!1,mn=!1,Yi=!1;const Ct=pn.getUniforms(),Mn=Le.uniforms;if(Te.useProgram(pn.program)&&(Ui=!0,mn=!0,Yi=!0),Q.id!==S&&(S=Q.id,mn=!0),Ui||E!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ct.setValue(C,"projectionMatrix",b.projectionMatrix),Ct.setValue(C,"viewMatrix",b.matrixWorldInverse);const fn=Ct.map.cameraPosition;fn!==void 0&&fn.setValue(C,$.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&Ct.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ct.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,mn=!0,Yi=!0)}if(H.isSkinnedMesh){Ct.setOptional(C,H,"bindMatrix"),Ct.setOptional(C,H,"bindMatrixInverse");const nn=H.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ct.setValue(C,"boneTexture",nn.boneTexture,Ye))}H.isBatchedMesh&&(Ct.setOptional(C,H,"batchingTexture"),Ct.setValue(C,"batchingTexture",H._matricesTexture,Ye),Ct.setOptional(C,H,"batchingIdTexture"),Ct.setValue(C,"batchingIdTexture",H._indirectTexture,Ye),Ct.setOptional(C,H,"batchingColorTexture"),H._colorsTexture!==null&&Ct.setValue(C,"batchingColorTexture",H._colorsTexture,Ye));const bn=j.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ue.update(H,j,pn),(mn||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,Ct.setValue(C,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Mn.envMap.value=Se,Mn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&z.environment!==null&&(Mn.envMapIntensity.value=z.environmentIntensity),mn&&(Ct.setValue(C,"toneMappingExposure",M.toneMappingExposure),Le.needsLights&&z0(Mn,Yi),de&&Q.fog===!0&&le.refreshFogUniforms(Mn,de),le.refreshMaterialUniforms(Mn,Q,X,te,h.state.transmissionRenderTarget[b.id]),Pa.upload(C,or(Le),Mn,Ye)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Pa.upload(C,or(Le),Mn,Ye),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ct.setValue(C,"center",H.center),Ct.setValue(C,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(C,"normalMatrix",H.normalMatrix),Ct.setValue(C,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const nn=Q.uniformsGroups;for(let fn=0,eo=nn.length;fn<eo;fn++){const ui=nn[fn];Xe.update(ui,pn),Xe.bind(ui,pn)}}return pn}function z0(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function G0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,z,j){const Q=Re.get(b);Q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Re.get(b.texture).__webglTexture=z,Re.get(b.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const j=Re.get(b);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0};const H0=C.createFramebuffer();this.setRenderTarget=function(b,z=0,j=0){N=b,U=z,F=j;let Q=!0,H=null,de=!1,xe=!1;if(b){const Se=Re.get(b);if(Se.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(C.FRAMEBUFFER,null),Q=!1;else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(b);else if(Se.__hasExternalTextures)Ye.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const De=b.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&Re.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);const Ge=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[z])?H=Ge[z][j]:H=Ge[z],de=!0):b.samples>0&&Ye.useMultisampledRTT(b)===!1?H=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[j]:H=Ge,D.copy(b.viewport),V.copy(b.scissor),Y=b.scissorTest}else D.copy(ee).multiplyScalar(X).floor(),V.copy(ae).multiplyScalar(X).floor(),Y=O;if(j!==0&&(H=H0),Te.bindFramebuffer(C.FRAMEBUFFER,H)&&Q&&Te.drawBuffers(b,H),Te.viewport(D),Te.scissor(V),Te.setScissorTest(Y),de){const Se=Re.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,j)}else if(xe){const Se=z;for(let Be=0;Be<b.textures.length;Be++){const Ge=Re.get(b.textures[Be]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,j,Se)}}else if(b!==null&&j!==0){const Se=Re.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(b,z,j,Q,H,de,xe,Ae=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){Te.bindFramebuffer(C.FRAMEBUFFER,Se);try{const Be=b.textures[Ae],Ge=Be.format,De=Be.type;if(!Oe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-Q&&j>=0&&j<=b.height-H&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae),C.readPixels(z,j,Q,H,Ie.convert(Ge),Ie.convert(De),de))}finally{const Be=N!==null?Re.get(N).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(b,z,j,Q,H,de,xe,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(z>=0&&z<=b.width-Q&&j>=0&&j<=b.height-H){Te.bindFramebuffer(C.FRAMEBUFFER,Se);const Be=b.textures[Ae],Ge=Be.format,De=Be.type;if(!Oe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae),C.readPixels(z,j,Q,H,Ie.convert(Ge),Ie.convert(De),0);const mt=N!==null?Re.get(N).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,mt);const Pt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Y0(C,Pt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(Ze),C.deleteSync(Pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,j=0){const Q=Math.pow(2,-j),H=Math.floor(b.image.width*Q),de=Math.floor(b.image.height*Q),xe=z!==null?z.x:0,Ae=z!==null?z.y:0;Ye.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,xe,Ae,H,de),Te.unbindTexture()};const V0=C.createFramebuffer(),W0=C.createFramebuffer();this.copyTextureToTexture=function(b,z,j=null,Q=null,H=0,de=null){de===null&&(H!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=H,H=0):de=0);let xe,Ae,Se,Be,Ge,De,Ze,mt,Pt;const bt=b.isCompressedTexture?b.mipmaps[de]:b.image;if(j!==null)xe=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Ge=j.min.y,De=j.isBox3?j.min.z:0;else{const bn=Math.pow(2,-H);xe=Math.floor(bt.width*bn),Ae=Math.floor(bt.height*bn),b.isDataArrayTexture?Se=bt.depth:b.isData3DTexture?Se=Math.floor(bt.depth*bn):Se=1,Be=0,Ge=0,De=0}Q!==null?(Ze=Q.x,mt=Q.y,Pt=Q.z):(Ze=0,mt=0,Pt=0);const vt=Ie.convert(z.format),Le=Ie.convert(z.type);let Rt;z.isData3DTexture?(Ye.setTexture3D(z,0),Rt=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ye.setTexture2DArray(z,0),Rt=C.TEXTURE_2D_ARRAY):(Ye.setTexture2D(z,0),Rt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);const tt=C.getParameter(C.UNPACK_ROW_LENGTH),pn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ui=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),Yi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,bt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,bt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);const Ct=b.isDataArrayTexture||b.isData3DTexture,Mn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const bn=Re.get(b),nn=Re.get(z),fn=Re.get(bn.__renderTarget),eo=Re.get(nn.__renderTarget);Te.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,eo.__webglFramebuffer);for(let ui=0;ui<Se;ui++)Ct&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,H,De+ui),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(z).__webglTexture,de,Pt+ui)),C.blitFramebuffer(Be,Ge,xe,Ae,Ze,mt,xe,Ae,C.DEPTH_BUFFER_BIT,C.NEAREST);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Re.has(b)){const bn=Re.get(b),nn=Re.get(z);Te.bindFramebuffer(C.READ_FRAMEBUFFER,V0),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,W0);for(let fn=0;fn<Se;fn++)Ct?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bn.__webglTexture,H,De+fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bn.__webglTexture,H),Mn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,de,Pt+fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,de),H!==0?C.blitFramebuffer(Be,Ge,xe,Ae,Ze,mt,xe,Ae,C.COLOR_BUFFER_BIT,C.NEAREST):Mn?C.copyTexSubImage3D(Rt,de,Ze,mt,Pt+fn,Be,Ge,xe,Ae):C.copyTexSubImage2D(Rt,de,Ze,mt,Be,Ge,xe,Ae);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Mn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Rt,de,Ze,mt,Pt,xe,Ae,Se,vt,Le,bt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Rt,de,Ze,mt,Pt,xe,Ae,Se,vt,bt.data):C.texSubImage3D(Rt,de,Ze,mt,Pt,xe,Ae,Se,vt,Le,bt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,de,Ze,mt,xe,Ae,vt,Le,bt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,de,Ze,mt,bt.width,bt.height,vt,bt.data):C.texSubImage2D(C.TEXTURE_2D,de,Ze,mt,xe,Ae,vt,Le,bt);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ui),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Yi),de===0&&z.generateMipmaps&&C.generateMipmap(Rt),Te.unbindTexture()},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&Ye.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ye.setTextureCube(b,0):b.isData3DTexture?Ye.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ye.setTexture2DArray(b,0):Ye.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){U=0,F=0,N=null,Te.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ft._getUnpackColorSpace()}}function np(){const e={haze:{value:new He(13217422)},zenith:{value:new He(7702931)},light:{value:new He(16769704)},sunDir:{value:new Ne(-.72,.24,-.64)},band:{value:0},cover:{value:.3},night:{value:0},time:{value:0}},t=new Jt({side:vn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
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
}`}),n=new pt(new zt(224,32,14),t);return n.renderOrder=-2,{g:n,uniforms:e}}function ni(e,t=1){const n=new Ba().load(e);return n.colorSpace=_n,n.wrapS=n.wrapT=Pn,n.repeat.set(t,t),n.anisotropy=4,n}function ip(e,t){const n=e.getAttribute("position"),i=e.getAttribute("normal"),o=new Float32Array(n.count*2);for(let a=0;a<n.count;a++){const r=Math.abs(i.getX(a)),s=Math.abs(i.getY(a)),l=Math.abs(i.getZ(a)),c=n.getX(a),d=n.getY(a),f=n.getZ(a);let u=c,p=d;s>.72?(u=c,p=f):r>l&&(u=f),o[a*2]=u/t,o[a*2+1]=p/t}e.setAttribute("uv",new Rn(o,2))}function ap(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");let n=4611;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);t.lineCap="round";for(let a=0;a<14;a++){const r=a/14*Math.PI*2,s=46+i()*62,l=128+Math.cos(r)*s,c=128+Math.sin(r)*s;t.strokeStyle="#514631",t.lineWidth=2,t.beginPath(),t.moveTo(128,130),t.quadraticCurveTo(120+(l-128)*.44,120+(c-128)*.44,l,c),t.stroke();for(let d=0;d<20;d++){const f=.3+i()*.78,u=128+(l-128)*f+(i()-.5)*38,p=130+(c-130)*f+(i()-.5)*36;t.save(),t.translate(u,p),t.rotate(r+i()*2);const g=2.2+i()*4.6;t.fillStyle=["#b78338","#ba8943","#c79448","#977335","#c9a04e","#8f733b","#a66c36","#b48448"][Math.floor(i()*8)],t.beginPath(),t.moveTo(-g,0),t.quadraticCurveTo(0,-g*.8,g*.9,0),t.quadraticCurveTo(-g*.2,g*.65,-g,0),t.fill(),t.restore()}}const o=new fi(e);return o.colorSpace=_n,o}function A0(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);return n.addColorStop(0,"rgba(22,28,21,.58)"),n.addColorStop(.58,"rgba(21,27,22,.31)"),n.addColorStop(1,"rgba(20,25,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new fi(e)}function Ko(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),a={},r={},s=e[0].morphTargetsRelative,l=new Bt;let c=0;for(let d=0;d<e.length;++d){const f=e[d];let u=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p])}if(t){let p;if(n)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(n){let d=0;const f=[];for(let u=0;u<e.length;++u){const p=e[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+d);d+=e[u].attributes.position.count}l.setIndex(f)}for(const d in a){const f=vs(a[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(const d in r){const f=r[d][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<f;++u){const p=[];for(let v=0;v<r[d].length;++v)p.push(r[d][v][u]);const g=vs(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function vs(e){let t,n,i,o=-1,a=0;for(let c=0;c<e.length;++c){const d=e[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=d.itemSize),n!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=d.gpuType),o!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*n}const r=new t(a),s=new Rn(r,n,i);let l=0;for(let c=0;c<e.length;++c){const d=e[c];if(d.isInterleavedBufferAttribute){const f=l/n;for(let u=0,p=d.count;u<p;u++)for(let g=0;g<n;g++){const v=d.getComponent(u,g);s.setComponent(u+f,g,v)}}else r.set(d.array,l);l+=d.count*n}return o!==void 0&&(s.gpuType=o),s}const J=4798509,Ut=5783344,ln=9602677,Je=12819542;let Ia=3149;function op(e=3149){Ia=e}function se(){return Ia=Math.imul(Ia,1664525)+1013904223>>>0,Ia/4294967296}function _s(e){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.fillStyle="#ccc4b9",n.fillRect(0,0,256,256);for(let o=0;o<256;o+=16)for(let a=-32;a<256;a+=32){const r=a+(o%32?16:0),s=Math.floor(152+se()*58);n.fillStyle="rgb("+s+","+(s-4)+","+(s-11)+")",n.beginPath(),n.roundRect(r+1,o+1,30,14,e==="roof"?2:5),n.fill(),n.fillStyle="rgba(255,244,218,.26)",n.fillRect(r+4,o+2,23,1)}for(let o=0;o<6200;o++)n.fillStyle=se()>.5?"#ffffff10":"#39291f0e",n.fillRect(se()*256,se()*256,2,1);const i=new fi(t);return i.wrapS=i.wrapT=Pn,i.colorSpace=_n,i}const xs=96,Ms={wood:1.45,roof:3.1,plaster:4.7,stone:2.6,slate:2.2,floor:2,flags:3.2};class En{constructor(t,n=!1,i=!1){this.spatial=n,this.single=i,this.mats=t}group=new gn;batches=new Map;lanterns=[];mats;add(t,n,i,o,a,r=0,s=0,l=0,c="plain"){const d=new Nt().compose(new Ne(n,i,o),new li().setFromEuler(new ke(r,s,l)),new Ne(1,1,1));t.applyMatrix4(d),c==="plain"&&[J,Ut,8675391,8477499,8547148,7753780,9005643,7361080].includes(a)&&(c="wood"),c==="plain"&&a===ln&&this.mats.stone&&(c="stone"),c==="plain"&&[12819312,11894879,13287584,9597534,12101766,ln].includes(a)&&(c="plaster"),!this.mats[c]&&!this.single&&(c=c==="stone"?"plaster":c==="slate"?"roof":"plain"),Ms[c]&&ip(t,Ms[c]);let f=new He(a);c==="roof"&&f.lerp(new He(16777215),.7),c==="slate"&&f.lerp(new He(9213078),.5),c==="wood"&&f.lerp(new He(16777215),.59),c==="plaster"&&f.lerp(new He(16777215),.27),c==="stone"&&f.lerp(new He(16777215),.35),c==="floor"&&f.lerp(new He(16777215),.4);const u=t.getAttribute("position"),p=[];for(let w=0;w<u.count;w++){const x=.96+.04*Math.sin(u.getY(w)*3+n);p.push(f.r*x,f.g*x,f.b*x)}t.setAttribute("color",new ct(p,3)),t.getAttribute("uv")||t.setAttribute("uv",new ct(new Float32Array(u.count*2),2));const g=t.index?t.toNonIndexed():t;g!==t&&t.dispose();const v=this.single?"plain":c,m=this.spatial?v+":"+Math.floor(n/xs)+":"+Math.floor(o/xs):v,h=this.batches.get(m)||[];h.push(g),this.batches.set(m,h)}box(t,n,i,o,a,r,s,l=0,c=0,d=0,f="plain"){this.add(new ra(o,a,r),t,n,i,s,l,c,d,f)}cyl(t,n,i,o,a,r,s,l=10,c=0,d=0){this.add(new At(o,a,r,l),t,n,i,s,d,0,c)}beam(t,n,i,o=J){const a=new Ne(...t),r=new Ne(...n).sub(a),s=new ra(i,r.length(),i);s.applyQuaternion(new li().setFromUnitVectors(new Ne(0,1,0),r.clone().normalize())),a.addScaledVector(r,.5),this.add(s,a.x,a.y,a.z,o)}done(){for(const[t,n]of this.batches){const i=new pt(Ko(n),this.mats[t.split(":")[0]]);n.forEach(o=>o.dispose()),i.castShadow=t!=="ground"&&t!=="sign",i.receiveShadow=!0,this.group.add(i)}return this.batches.clear(),this.group}}function tn(e,t,n,i=0){e.cyl(t,i+.58,n,.43,.48,1.05,8477499,11);for(const o of[.22,.88])e.cyl(t,i+o,n,.485,.485,.07,4276800,11)}function xn(e,t,n,i=2,o=1){e.box(t,1,n,i,.16,o,8675391);for(const a of[-1,1])for(const r of[-1,1])e.box(t+a*(i/2-.14),.48,n+r*(o/2-.12),.15,.96,.15,J)}function cn(e,t,n,i){e.lanterns.push([t,n,i]),e.box(t,n+.4,i,.51,.12,.48,4144179),e.box(t,n,i,.34,.65,.34,16763761,0,0,0,"light"),e.box(t,n-.36,i,.45,.12,.46,J);for(const o of[-1,1])for(const a of[-1,1])e.box(t+o*.17,n,i+a*.17,.045,.69,.045,J)}const rp=1521728,rn=4354155,Ot=11289898,bs=16110228,je=10128504,Cn=7300956,Ss=14208178,Ka=14274488;function $o(e=256){const t=document.createElement("canvas");return t.width=t.height=e,[t,t.getContext("2d")]}function $a(e,t=!0){const n=new fi(e);return n.colorSpace=_n,t&&(n.wrapS=n.wrapT=Pn),n.anisotropy=4,n}function y0(e,t,n){for(let i=0;i<t;i++)e.fillStyle=se()>.5?"#ffffff0c":"#2a1e140f",e.fillRect(se()*n,se()*n,1+se()*2,1)}function sp(){const[e,t]=$o();t.fillStyle="#857a6c",t.fillRect(0,0,256,256);let n=0;for(;n<256;){const i=26+Math.floor(se()*3)*6;let o=-Math.floor(se()*40);for(;o<256;){const a=34+Math.floor(se()*40),r=170+se()*50;t.fillStyle=`rgb(${r},${r-6},${r-16})`,t.beginPath(),t.roundRect(o+2,n+2,a-3,Math.min(i,256-n)-3,3),t.fill(),t.fillStyle="rgba(255,246,226,.18)",t.fillRect(o+4,n+3,a-8,2),t.fillStyle="rgba(40,30,20,.12)",t.fillRect(o+3,n+i-5,a-6,2),o+=a}n+=i}return y0(t,5e3,256),$a(e)}function lp(){const[e,t]=$o();t.fillStyle="#2e3e3d",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)for(let i=-16;i<256;i+=24){const o=i+(n/16%2?12:0),a=120+se()*70;t.fillStyle=`rgb(${a-10},${a-2},${a+2})`,t.beginPath(),t.roundRect(o+1,n+1,22,15,[0,0,4,4]),t.fill(),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(o+2,n+12,20,2)}return y0(t,3e3,256),$a(e)}function cp(){const[e,t]=$o();t.fillStyle="#6f6551",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=80+se()*90;t.fillStyle=`rgb(${i+10},${i},${i-16})`,t.beginPath(),t.arc(se()*256,se()*256,1+se()*2.6,0,7),t.fill()}for(let n=0;n<260;n++){t.strokeStyle=["#6d7a4f","#8a8a52","#a07d40"][n%3];const i=se()*256,o=se()*256;t.beginPath(),t.moveTo(i,o),t.lineTo(i+(se()-.5)*6,o-4-se()*6),t.stroke()}return $a(e)}const oi={mortuary:0,mill:1,hall:2,inn:3,lodgings:4,apothecary:5,bath:6,cooper:7,bakery:8,weaver:9,house:10,scribe:11,guild:12,widow:13,ferry:14,carver:15},fp={8:16,3:17,2:18,4:19,14:20},dp=[[1,"wheel"],[5,"jars"],[6,"bath"],[7,"barrels"],[8,"bread"],[9,"cloth"],[11,"desk"],[12,"weights"],[15,"wood"],[16,"oven"],[17,"cups"],[18,"bell"],[19,"keys"],[20,"rope"]];function up(){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d"),n="#2a221b",i="#e9b866",o="#efe1bf",a="#a3412a",r="#2f5f66",s=(f,u,p)=>{const g=f%8*128,v=Math.floor(f/8)*128;t.save(),t.translate(g,v),t.fillStyle=u,t.fillRect(0,0,128,128),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(6,6,116,116),t.translate(64,64),t.lineCap=t.lineJoin="round",p(),t.restore()},l=(f,u)=>{t.fillStyle=f,t.beginPath(),u(),t.fill()},c=(f,u,p)=>{t.strokeStyle=f,t.lineWidth=u,t.beginPath(),p(),t.stroke()};s(0,"#3d4a4a",()=>{l(o,()=>{t.moveTo(-40,20),t.quadraticCurveTo(0,-46,40,20),t.closePath()}),c(n,4,()=>{t.moveTo(-20,8),t.quadraticCurveTo(0,18,20,8)})}),s(1,r,()=>{c(o,7,()=>t.arc(0,0,36,0,7));for(let f=0;f<8;f++)c(o,4,()=>{t.moveTo(0,0),t.lineTo(Math.cos(f*.785)*36,Math.sin(f*.785)*36)})}),s(2,a,()=>{l(i,()=>t.arc(0,-6,28,0,7)),l(a,()=>t.arc(0,-6,14,0,7)),l(i,()=>{t.moveTo(-14,16),t.lineTo(-22,44),t.lineTo(-6,34),t.lineTo(0,20),t.moveTo(14,16),t.lineTo(22,44),t.lineTo(6,34),t.lineTo(0,20)})}),s(3,"#c69a52",()=>{l(n,()=>t.ellipse(0,14,14,24,0,0,7));for(const f of[-1,1])c(n,6,()=>{t.moveTo(f*8,-6),t.quadraticCurveTo(f*30,-20,f*26,-46)}),c(n,5,()=>{t.moveTo(f*22,-22),t.lineTo(f*40,-30),t.moveTo(f*26,-34),t.lineTo(f*14,-44)})}),s(4,"#3b3732",()=>{l(o,()=>{t.ellipse(-8,-4,22,26,0,0,7)}),l(o,()=>{t.moveTo(8,-10),t.quadraticCurveTo(50,6,42,30),t.quadraticCurveTo(20,16,6,14)}),l(n,()=>t.arc(-6,-8,6,0,7))}),s(5,"#4d5e45",()=>{l(i,()=>{t.moveTo(-34,-4),t.lineTo(34,-4),t.quadraticCurveTo(30,36,0,38),t.quadraticCurveTo(-30,36,-34,-4)}),c(o,9,()=>{t.moveTo(8,-4),t.lineTo(30,-42)})}),s(6,"#6b4a35",()=>{l(i,()=>{t.moveTo(-30,-6),t.lineTo(30,-6),t.lineTo(22,38),t.lineTo(-22,38)}),c(n,4,()=>{t.moveTo(-26,10),t.lineTo(26,10),t.moveTo(-24,24),t.lineTo(24,24)}),c("#7f9a55",6,()=>{for(let f=0;f<6;f++)t.moveTo(0,-8),t.lineTo(-24+f*10,-46)})}),s(7,"#3e4c48",()=>{l(i,()=>t.ellipse(0,0,28,40,0,0,7)),c(n,5,()=>{t.moveTo(-28,-16),t.lineTo(28,-16),t.moveTo(-28,16),t.lineTo(28,16)})}),s(8,"#7a3d2a",()=>{c(i,11,()=>{t.moveTo(-30,26),t.bezierCurveTo(-60,-40,20,-40,16,8),t.moveTo(30,26),t.bezierCurveTo(60,-40,-20,-40,-16,8)})}),s(9,"#5d4062",()=>{l(i,()=>{t.moveTo(-46,0),t.quadraticCurveTo(0,-22,46,0),t.quadraticCurveTo(0,22,-46,0)}),c("#9fc0c8",4,()=>{t.moveTo(-40,30),t.quadraticCurveTo(0,6,40,34)})}),s(10,"#2f3c46",()=>{l(i,()=>t.ellipse(0,22,34,12,0,0,7)),l("#f3cf72",()=>{t.moveTo(-6,8),t.quadraticCurveTo(-10,-24,0,-44),t.quadraticCurveTo(10,-24,6,8)})}),s(11,"#46413b",()=>{l(o,()=>{t.moveTo(-30,40),t.quadraticCurveTo(-10,-20,40,-44),t.quadraticCurveTo(10,0,-24,40)}),l(n,()=>t.ellipse(22,30,16,10,0,0,7))}),s(12,"#6c5a33",()=>{c(o,6,()=>{t.moveTo(0,-40),t.lineTo(0,36),t.moveTo(-40,-26),t.lineTo(40,-26),t.moveTo(-36,-26),t.lineTo(-44,6),t.moveTo(-36,-26),t.lineTo(-28,6),t.moveTo(36,-26),t.lineTo(28,6),t.moveTo(36,-26),t.lineTo(44,6),t.moveTo(-20,36),t.lineTo(20,36)}),l(i,()=>t.ellipse(-36,8,13,5,0,0,7)),l(i,()=>t.ellipse(36,8,13,5,0,0,7))}),s(13,"#3f5a44",()=>{l("#b6a65a",()=>t.ellipse(0,-4,26,36,0,0,7)),c("#3f5a44",3,()=>{t.moveTo(0,-38),t.lineTo(0,44)})}),s(14,r,()=>{c(o,7,()=>{t.moveTo(-40,-40),t.lineTo(24,24)}),l(o,()=>t.ellipse(30,30,10,18,-.78,0,7)),c("#9fc0c8",5,()=>{t.moveTo(-50,34),t.quadraticCurveTo(-30,22,-10,34),t.quadraticCurveTo(10,46,30,34)})}),s(15,"#7c5a3a",()=>{l(o,()=>{t.moveTo(-44,10),t.lineTo(30,-24),t.lineTo(34,-14),t.lineTo(-40,20)}),l(n,()=>t.roundRect(30,-34,16,26,4))});const d=$a(e,!1);for(const[f,u]of dp){const p=new Image;p.onload=()=>{const g=f%8*128,v=Math.floor(f/8)*128,m=Math.round(128*(290/380));t.fillStyle="#3a2b20",t.fillRect(g,v,128,128),t.drawImage(p,66,205,380,290,g,v+(128-m)/2,128,m),d.needsUpdate=!0},p.src="/art/signs/sign-"+u+".webp"}return d}class Zo{constructor(t,n,i,o){this.k=t,this.x=n,this.z=i,this.s=o}X(t){return this.x+this.s*t}add(t,n,i,o,a,r=0,s=0,l=0,c="plain"){if(this.s<0){const d=new Nt().makeRotationFromEuler(new ke(r,s,l));t.applyMatrix4(d),hp(t),this.k.add(t,this.X(n),i,this.z+o,a,0,0,0,c)}else this.k.add(t,this.X(n),i,this.z+o,a,r,s,l,c)}box(t,n,i,o,a,r,s,l=0,c=0,d=0,f="plain"){this.k.box(this.X(t),n,this.z+i,o,a,r,s,l,this.s*c,this.s*d,f)}cyl(t,n,i,o,a,r,s,l=10,c=0,d=0,f="plain"){this.k.add(new At(o,a,r,l),this.X(t),n,this.z+i,s,d,0,this.s*c,f)}beam(t,n,i,o=J){this.k.beam([this.X(t[0]),t[1],this.z+t[2]],[this.X(n[0]),n[1],this.z+n[2]],i,o)}}function hp(e){e.scale(-1,1,1);const t=n=>{const i=n.array,o=n.itemSize;for(let a=0;a<n.count;a+=3)for(let r=0;r<o;r++){const s=i[(a+1)*o+r];i[(a+1)*o+r]=i[(a+2)*o+r],i[(a+2)*o+r]=s}};if(e.index){const n=e.index.array;for(let i=0;i<n.length;i+=3){const o=n[i+1];n[i+1]=n[i+2],n[i+2]=o}}else for(const n of Object.keys(e.attributes))t(e.attributes[n])}function Es(e){const t=new Bt;return t.setAttribute("position",new ct(e.flat(),3)),t.computeVertexNormals(),t}function Kt(e,t){const n=t.over??.55,i=t.col??Ot,o=t.type??"roof",a=(t.u0+t.u1)/2,r=(t.v0+t.v1)/2;if(t.along==="v"){const s=(t.u1-t.u0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const d of[-1,1])e.box(a+d*(s/2+n/2*Math.cos(l)),t.y+t.rise/2-n/2*Math.sin(l)+.12,r,c,.24,t.v1-t.v0+n*2,i,0,0,-l*d,o);if(e.box(a,t.y+t.rise+.12,r,.34,.26,t.v1-t.v0+n*2,5978668),!t.noGable)for(const d of[t.v0,t.v1])e.add(Es([[t.u0-a,0,0],[t.u1-a,0,0],[0,t.rise,0]]),a,t.y,d,t.wall??Ss,0,0,0,t.wallType??"plain")}else{const s=(t.v1-t.v0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const d of[-1,1])e.box(a,t.y+t.rise/2-n/2*Math.sin(l)+.12,r+d*(s/2+n/2*Math.cos(l)),t.u1-t.u0+n*2,.24,c,i,l*d,0,0,o);if(e.box(a,t.y+t.rise+.12,r,t.u1-t.u0+n*2,.26,.34,5978668),!t.noGable)for(const d of[t.u0,t.u1])e.add(Es([[0,0,t.v0-r],[0,0,t.v1-r],[0,t.rise,0]]),d,t.y,r,t.wall??Ss,0,0,0,t.wallType??"plain")}}function Qe(e,t,n,i,o,a,r,s,l,c="plain"){t.axis==="u"?e.box(t.at+t.n*o,i,n,s,r,a,l,0,0,0,c):e.box(n,i,t.at+t.n*o,a,r,s,l,0,0,0,c)}function kt(e,t,n,i,o=.9,a=1.25,r=!1,s=4354155){if(Qe(e,t,n,i,.02,o+.22,a+.22,.14,Ut),Qe(e,t,n,i,.07,o,a,.08,r?15249506:3426122,r?"light":"plain"),Qe(e,t,n,i,.12,.07,a,.06,J),Qe(e,t,n,i+a*.1,.12,o,.07,.06,J),Qe(e,t,n,i-a/2-.1,.12,o+.36,.1,.22,Ut),s>=0)for(const l of[-1,1])Qe(e,t,n+l*(o/2+.27),i,.08,.42,a+.1,.06,s)}function Fn(e,t,n,i=1.3,o=2.35,a=7227953,r=0){Qe(e,t,n,r+o/2+.12,.02,i+.34,o+.25,.16,J),Qe(e,t,n,r+o/2,.07,i,o,.08,a);for(let s=1;s<4;s++)Qe(e,t,n-i/2+s*i/4,r+o/2,.12,.04,o,.03,3942942);for(const s of[.55,o-.5])Qe(e,t,n,r+s,.13,i*.9,.08,.04,3026476);Qe(e,t,n+i*.32,r+1.15,.16,.1,.1,.08,Je)}function ri(e,t,n,i,o,a,r=1.6,s=!0){const l=Math.max(2,Math.round((i-n)/r)),c=(i-n)/l;for(let d=0;d<=l;d++)Qe(e,t,n+d*c,(o+a)/2,.06,.18,a-o,.12,J);for(const d of[o+.08,a-.08])Qe(e,t,(n+i)/2,d,.06,i-n+.1,.18,.13,J);if(s)for(let d=0;d<l;d+=2){const f=(g,v)=>t.axis==="u"?[t.at+t.n*.06,v,g]:[g,v,t.at+t.n*.06],u=n+d*c,p=d/2%2;e.beam(f(p?u+c:u,o+.1),f(p?u:u+c,a-.1),.14)}}function si(e,t,n,i,o,a=1.1){const s=(g,v)=>t.axis==="u"?[t.at+t.n*g,v,n]:[n,v,t.at+t.n*g];e.beam(s(0,i+a/2+.12),s(1.15+.2,i+a/2+.12),.11),e.beam(s(0,i-.2),s(1.15*.6,i+a/2+.1),.08);for(const g of[.25,1.15])e.beam(s(g,i+a/2+.12),s(g,i+a/2-.02),.03,3026476);const l=new Xt(a,a),c=l.getAttribute("uv"),d=(g,v)=>{const m=v.getAttribute("uv"),h=g%8/8,w=1-(Math.floor(g/8)+1)/4;for(let x=0;x<m.count;x++)m.setXY(x,h+c.getX(x)/8,w+c.getY(x)/4)},f=1.15*.62+.1,u=s(f,i),p=l.clone();d(fp[o]??o,p),d(o,l),t.axis==="u"?(e.add(l,u[0],u[1],u[2]+.04,16777215,0,0,0,"sign"),e.add(p,u[0],u[1],u[2]-.04,16777215,0,Math.PI,0,"sign"),e.box(u[0],u[1],u[2],a+.1,a+.1,.05,3812128)):(e.add(l,u[0]+.04,u[1],u[2],16777215,0,Math.PI/2,0,"sign"),e.add(p,u[0]-.04,u[1],u[2],16777215,0,-Math.PI/2,0,"sign"),e.box(u[0],u[1],u[2],.05,a+.1,a+.1,3812128))}function ci(e,t,n,i,o,a=9398866){e.box(t,i+o/2,n,.9,o,.9,a,0,0,0,"stone"),e.box(t,i+o+.1,n,1.1,.2,1.1,5917246)}function R0(){const e=new ha;return e.moveTo(-.16,-.12),e.lineTo(.06,-.12),e.quadraticCurveTo(.12,-.12,.12,-.06),e.lineTo(.12,-.02),e.lineTo(.36,-.02),e.quadraticCurveTo(.4,.02,.36,.05),e.lineTo(.1,.05),e.lineTo(.1,.08),e.quadraticCurveTo(.04,.2,-.02,.16),e.lineTo(0,.08),e.lineTo(-.16,.08),e.quadraticCurveTo(-.24,.08,-.24,-.02),e.quadraticCurveTo(-.24,-.12,-.16,-.12),new Yo(e,{depth:.015,bevelEnabled:!1})}function pp(e){if(e.stone)return e;const t=n=>new Qt({vertexColors:!0,...n});return e.stone=t({map:sp(),roughness:.93,side:Dt}),e.slate=t({map:lp(),roughness:.7}),e.sign=t({map:up(),roughness:.8}),e.floor=t({map:ni("/art/textures/tex-floor.webp"),roughness:.82}),e.flags=t({map:ni("/art/textures/tex-paving.webp"),roughness:.88}),e.cloth=t({roughness:1,side:Dt}),e}function mp(e){const t=new Qt({vertexColors:!0,roughness:.86,side:Dt}),n=new En({plain:t},!1,!0);e(n);const i=n.done();return i.userData.own=!0,i}function zn(e,t,n,i,o,a={}){const r={value:0},s={value:0},l={value:i},c={value:new He(n)},d=new He(n),f=new Jt({transparent:!0,depthWrite:!1,blending:Uo,side:Dt,uniforms:{time:r,angle:s,col:c,k:l},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float time,k,angle;uniform vec3 col;
void main(){vec2 p=vUv-.5;float a=1.;
${o==="shaft"?"a=smoothstep(.5,.3,abs(p.x))*smoothstep(0.,.6,vUv.y)*(.75+.25*sin(time*.6+vUv.y*7.));":o==="patch"?"a=smoothstep(.5,.18,abs(p.x))*smoothstep(.5,.18,abs(p.y));":`float r=length(p*vec2(1.,${(t/e).toFixed(3)}));float ang=atan(p.y,p.x)-angle;
float spoke=smoothstep(.12,.3,abs(fract(ang*${((a.spokes??8)/(Math.PI*2)).toFixed(4)})-.5));
float rim=smoothstep(.36,.4,r)*(1.-smoothstep(.43,.47,r));
a=smoothstep(.5,.3,abs(p.x))*smoothstep(.5,.3,abs(p.y))*mix(1.,spoke,smoothstep(.06,.1,r))*(1.-rim*.8);`}
gl_FragColor=vec4(col*a*k,1.);}`}),u=new pt(new Xt(e,t),f);let p=null;return u.onBeforeRender=(g,v)=>{if(r.value=performance.now()/1e3,a.angle&&(s.value=a.angle()),a.sun){p||v.traverse(h=>{!p&&h instanceof m0&&(p=h)});const m=p?Math.min(1.2,p.intensity/2):1;l.value=i*m,p&&c.value.copy(d).lerp(p.color,.5)}},u.renderOrder=2,u}function $t(e,t,n,i){const o=i instanceof oc?i:mp(i);return o.position.set(...n.at),o.rotation.y=n.ry??0,o.name=n.id,e.add(o),rc({id:n.id,name:n.name,place:n.place,inside:n.inside,pos:[t.x+n.at[0],n.at[1],t.z+n.at[2]],reach:n.reach,obj:o}),o}const Zt={hand:"Painted hand|Нарисованная рука|Maalitud käsi",estates:"Estates list|Список имущества|Varaloend",curtain:"Linen curtain|Льняная занавесь|Linane kardin",slate:"Arrivals slate|Доска поступлений|Saabujate tahvel",tally:"Lead tally|Свинцовая бирка|Pliimärk",basin:"Basin|Таз|Kauss",mark:"Split wheel mark|Расколотый знак колеса|Lõhenenud rattamärk",stone:"Loose stone|Шатающийся камень|Lahtine kivi",shelf:"Public shelf|Общая полка|Avalik riiul",counter:"Public counter|Открытый стол|Avalik lett",graves:"Two family graves|Две семейные могилы|Kaks perekonnahauda",bench:"Bench under the arcade|Скамья под аркадой|Pink kaaristu all",tub:"Rain tub|Кадка для дождевой воды|Vihmatünn",stones:"Stones table|Стол для камешков|Kivimängu laud",window:"Misted window|Запотевшее окно|Udune aken"};function gp(e,t){let n="market",i=1/0;for(const o of g0){const a=Lo(o,.2),r=Math.hypot(e-a.x,t-a.z);r<i&&(i=r,n=o.id)}return n}function C0(e){e.box(0,0,0,1.5,1.05,.08,5914672),e.box(0,.58,.02,1.62,.1,.14,J),e.box(0,-.58,.02,1.62,.1,.14,J);for(let t=0;t<7;t++){const n=-.52+t%4*.34+(t>3?.17:0),i=t>3?-.22:.2;e.box(n,i,.05,.26,.34,.012,[15326400,14207398,15721676][t%3],0,0,(se()-.5)*.12);for(let o=0;o<5;o++)e.box(n-.02,i+.11-o*.055,.058,.16-o%2*.05,.012,.004,7168597);e.box(n,i+.15,.062,.03,.03,.01,10699050)}}function vp(e,t,n=15919055){e.box(0,0,-.03,.62,.42,.05,4010280);const i=R0();i.scale(1.3,1.3,1),e.add(i,.02,-.04,0,n,0,0,Math.PI/2)}function _p(e,t){const n=new ha;n.moveTo(-6.2,0),n.lineTo(-2.1,0),n.lineTo(-2.1,3.7),n.absarc(0,3.7,2.1,Math.PI,0,!0),n.lineTo(2.1,0),n.lineTo(6.2,0),n.lineTo(6.2,9.6),n.lineTo(-6.2,9.6),n.closePath();const i=new Yo(n,{depth:4.8,bevelEnabled:!1,curveSegments:14});e.add(i,0,0,73.6,je,0,0,0,"stone");for(let r=0;r<=10;r++){const s=Math.PI-r/10*Math.PI;e.box(Math.cos(s)*2.35,3.7+Math.sin(s)*2.35,73.5,.5,.62,.2,11708048,0,0,s-Math.PI/2,"stone")}e.box(0,6.25,73.45,.6,.8,.3,12760734,0,0,0,"stone");for(let r=-3;r<=3;r++)e.box(r*.55,5.2,76,.09,1.7,.09,3813417);for(let r=0;r<3;r++)e.box(0,4.55+r*.55,76,4.1,.09,.09,3813417);for(const r of[-1,1]){e.box(r*1.98,1.9,74.5,.14,3.6,1.9,6177328);for(let s=0;s<4;s++)e.box(r*1.9,.6+s*.95,74.5,.05,.1,1.85,3091754)}for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,73.75,1,1,.5,je,0,0,0,"stone");for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,78.25,1,1,.5,je,0,0,0,"stone");e.box(0,9.7,76,12.6,.25,5,8747627,0,0,0,"stone");for(const r of[-1,1]){const s=r*8.4;e.add(new At(3.1,3.5,13,14),s,6.5,76,je,0,0,0,"stone"),e.add(new At(3.45,3.2,.7,14),s,13.2,76,8747627,0,0,0,"stone"),e.add(new At(.02,3.9,6.2,14),s,16.6,76,rn,0,0,0,"slate"),e.beam([s,19.6,76],[s,21.2,76],.08,Je);for(const[l,c]of[[4.5,.5],[8.2,-.4],[11.3,.1]])e.box(s+3.38*Math.sin(c*r),l,76-3.38*Math.cos(c*r),.26,1,.2,2827810,0,-c*r)}for(const r of[-1,1]){e.box(r*36.5,3.6,76,51,7.2,2.6,je,0,0,0,"stone");for(let s=0;s<26;s++)e.box(r*(12+s*1.96),7.65,75,1,.9,.5,je,0,0,0,"stone");for(let s=0;s<6;s++)e.box(r*(16+s*9),3,74.4,1.2,6,.9,8747627,0,0,0,"stone")}e.box(0,.015,86,6,.03,16,8022610),cn(e,-3.2,3.1,73),cn(e,3.2,3.1,73);const o=2.7,a=57;for(const r of[-.95,.95])e.box(o+r,1.3,a,.16,2.6,.16,J);e.box(o,2.75,a,2.4,.12,.8,7027240,.25),e.box(o,2.62,a,2.2,.1,.18,J),$t(t,{x:0,z:0},{id:"gate:board",place:"gate",inside:!1,name:Zt.estates,at:[o,1.85,a+.1]},C0),$t(t,{x:0,z:0},{id:"gate:hand",place:"gate",inside:!1,name:Zt.hand,at:[o+.95,.95,a+.12]},r=>vp(r))}function xp(e){const t=new Set(["gate"]),n=[[6.2,53,0],[6.2,31,0],[6.2,9,0],[6.2,-13,0],[6.2,-35,0],[6.2,-57,-Math.PI/2]];for(const[i,o,a]of n){const r=gp(i,o);t.has(r)||(t.add(r),$t(e,{x:0,z:0},{id:"route:hand",place:r,inside:!1,name:Zt.hand,at:[i,1.6,o+.12]},s=>{s.box(0,0,-.03,.5,.36,.05,4010280);const l=R0();l.scale(1.1,1.1,1),s.add(l,0,0,0,15919055,0,0,a?0:Math.PI/2)}))}}function Mp(e,t){const n=wn(t.id),i=n.d/2,o=n.w/2,a={axis:"u",at:i,n:1},r=9274742;e.box(0,.3,0,n.d+.3,.6,n.w+.3,Cn,0,0,0,"stone"),e.box(0,n.h/2,0,n.d,n.h,n.w,r,0,0,0,"stone"),Kt(e,{u0:-i,u1:i,v0:-o,v1:o,y:n.h,rise:4.4,along:"v",col:rn,type:"slate",wall:r,wallType:"stone",over:.45});for(const l of[-i,i])for(const c of[-o,o])for(let d=.4;d<n.h;d+=.7)e.box(l,d,c,.5,.32,.5,11774097,0,0,0,"stone");for(const l of[-3.2,3.2]){Qe(e,a,l,2,.03,.7,1.1,.1,10918531,"stone"),Qe(e,a,l,2,.08,.42,.85,.06,2765878);for(const c of[-.1,.1])Qe(e,a,l+c,2,.12,.04,.85,.04,2500132)}for(const l of[-o,o])e.cyl(0,n.h+1.6,l+Math.sign(l)*.04,.45,.45,.1,11774097,14,0,Math.PI/2),e.cyl(0,n.h+1.6,l+Math.sign(l)*.08,.3,.3,.1,2765878,14,0,Math.PI/2);Fn(e,a,0,1.25,2.3,4863528);const s=i+n.out;for(const l of[-1.4,1.4])e.box(s-.2,1.35,l,.24,2.7,.24,J),e.box(s-.2,.15,l,.42,.3,.42,Cn,0,0,0,"stone"),e.box(i+.95,.45,l*1.05,1.6,.12,.42,Cn,0,0,0,"stone");Kt(e,{u0:i-.2,u1:s+.1,v0:-1.75,v1:1.75,y:2.75,rise:1.25,along:"u",col:rn,type:"slate",wall:J,over:.25}),e.box(s-.2,2.75,0,.22,.2,3.2,J),e.box(i+.95,.06,0,n.out+.4,.12,3.1,10589567,0,0,0,"stone"),e.beam([i+.1,2.45,-.95],[i+.7,2.45,-.95],.08,3026476),e.cyl(i+.7,2.25,-.95,.08,.2,.3,Je,10),e.beam([i+.7,2.1,-.95],[i+.7,1.05,-.95],.025,11902584),e.box(i+.7,1,-.95,.07,.18,.07,J),cn(e.k,e.X(i+.45),2.2,e.z+1),si(e,{axis:"v",at:-o,n:-1},2.8,2.5,oi.mortuary,.8),e.box(1.2,.75,-o-.9,2.4,.1,.8,6112822);for(const l of[.2,2.2])e.cyl(l,.4,-o-1.35,.4,.4,.08,J,12,0,Math.PI/2);e.beam([2.4,.78,-o-.7],[3.6,.3,-o-.7],.07),e.beam([2.4,.78,-o-1.1],[3.6,.3,-o-1.1],.07),e.cyl(-2.5,1.5,o+2.2,.2,.22,3,4930092,7);for(let l=0;l<3;l++)e.cyl(-2.5,2.4+l*1.1,o+2.2,.2,1.4-l*.35,1.7,3623229,9)}function bp(e,t){const n=wn(t.id),i=n.d/2,o=n.w/2,a=3.4,r={axis:"u",at:i,n:1},s=14203274;e.box(0,a/2,0,n.d,a,n.w,je,0,0,0,"stone"),e.box(.2,(a+n.h)/2+.1,0,n.d+.4,n.h-a,n.w+.3,s,0,0,0,"plaster"),e.box(.2,a+.1,0,n.d+.7,.22,n.w+.5,J);for(let g=-o;g<=o;g+=1.4)e.box(i+.35,a-.05,g,.5,.18,.16,J);ri(e,{axis:"u",at:i+.4,n:1},-o-.1,o+.1,a+.2,n.h,1.75),ri(e,{axis:"v",at:o+.15,n:1},-i+.2,i+.6,a+.2,n.h,1.6),ri(e,{axis:"v",at:-o-.15,n:-1},-i+.2,i+.6,a+.2,n.h,1.6),Kt(e,{u0:-i-.1,u1:i+.5,v0:-o-.15,v1:o+.15,y:n.h+.1,rise:5.4,along:"v",col:Ot,wall:s,wallType:"plaster"});const l=-1.6;e.box(i+.6,n.h+1.1,l,1.4,2.2,2.2,s,0,0,0,"plaster"),Kt(e,{u0:i-.2,u1:i+1.4,v0:l-1.2,v1:l+1.2,y:n.h+2.2,rise:1.2,along:"u",col:Ot,wall:s,wallType:"plaster",over:.3}),Qe(e,{axis:"u",at:i+1.3,n:1},l,n.h+1,.01,1.1,1.6,.08,3812129),e.beam([i+1.2,n.h+2,l],[i+2.4,n.h+2,l],.2),e.cyl(i+2.3,n.h+1.8,l,.18,.18,.12,3026476,10,0,Math.PI/2),e.beam([i+2.4,n.h+1.7,l],[i+2.4,3.2,l],.03,11902584),e.add(new zt(.4,8,6).scale(1,1.3,.9),i+2.4,2.8,l,14141606);const c={axis:"u",at:i+.4,n:1};for(const g of[-5.2,1,5.2])kt(e,c,g,n.h-1.4,.9,1.1,g>4);kt(e,r,5.4,1.9,.6,.8,!1,-1),Fn(e,r,n.dz,1.6,2.5,6965811),e.box(i+.9,2.95,n.dz,1.6,.12,2.6,Ot,0,0,-.35,"roof");for(const g of[-.8,.8])e.beam([i+.05,2.6,n.dz+g],[i+1.5,2.95,n.dz+g],.08);for(let g=0;g<4;g++)e.add(new zt(.34,8,6).scale(1,1.25,.85),i+.6,.42+(g>2?.6:0),n.dz+1.6+g%3*.6,13811866);si(e,r,n.dz-1.6,3,oi.mill,.9),ci(e,-2,-o+2,n.h+2.4,4.2);const d=i+.2,f=i+2.6,u=-o-1.2,p=-1.4;e.box((d+f)/2,-.75,(u+p)/2,f-d,.1,p-u,1977128);for(const g of[d,f])e.box(g,-.3,(u+p)/2,.3,.8,p-u,Cn,0,0,0,"stone");for(const g of[u,p])e.box((d+f)/2,-.3,g,f-d,.8,.3,Cn,0,0,0,"stone");for(const g of[d+.15,f-.15])e.box(g,1,u+.6,.22,2.6,.22,J);e.box((d+f)/2,2.25,u+.6,f-d,.2,.25,J),e.box((d+f)/2,.2,u+.6,f-d-.3,1.2,.1,6243890),e.beam([(d+f)/2,.8,u+.6],[(d+f)/2,2.9,u+.6],.08);for(const[g,v,m]of[[2.95,12103063,.24],[2.75,14735039,.42]]){const h=new yt(g,.03,4,28,Math.PI*.6);e.add(h,i+.03,2.6-m*.1,-4.6,v,0,Math.PI/2,Math.PI*.2)}}function Sp(e){const t=wn(e.id);return{x:e.x+e.door*(t.d/2+1.4),y:2,z:e.z-4.6}}function Ep(e,t){const n=wn(t.id),i=n.d/2,o=n.w/2,a=i+n.out,r=4.4,s=14733224;e.box(0,r/2,0,n.d,r,n.w,je,0,0,0,"stone"),e.box(n.out/2,(r+n.h)/2,0,n.d+n.out,n.h-r,n.w,s,0,0,0,"plaster"),e.box(n.out/2,r+.05,0,n.d+n.out+.2,.3,n.w+.2,11774097,0,0,0,"stone"),e.box(n.out/2,n.h-.1,0,n.d+n.out+.3,.3,n.w+.3,J);const l=new ha,c=[-8,-4.8,-1.6,1.6,4.8,8];l.moveTo(-8.4,0);for(let h=0;h<c.length-1;h++){const w=c[h]+.4,x=c[h+1]-.4,M=(x-w)/2;l.lineTo(w,0),l.lineTo(w,2.6),l.absarc(w+M,2.6,M,Math.PI,0,!0),l.lineTo(x,0)}l.lineTo(8.4,0),l.lineTo(8.4,r),l.lineTo(-8.4,r),l.closePath();const d=new Yo(l,{depth:.7,bevelEnabled:!1,curveSegments:8});e.add(d,a,0,0,je,0,-Math.PI/2,0,"stone"),e.box((i+a)/2,r-.15,0,n.out,.2,n.w,10128504,0,0,0,"stone");for(let h=0;h<3;h++)e.box(a+.35+h*.4,.1+(2-h)*.08,0,.5,.2+(2-h)*.16,9.8-h*.6,10918531,0,0,0,"stone");const f={axis:"u",at:i,n:1};Fn(e,f,0,2,2.9,5913128);for(const h of[-6.4,-3.2,3.2,6.4])kt(e,f,h,1.9,1,1.4,!1,-1);const u={axis:"u",at:a,n:1};for(const h of[-6.4,-3.6,3.6,6.4])kt(e,u,h,r+1.7,1,1.9,h===-3.6,4354155);Qe(e,u,0,r+1.8,.02,1.9,1.9,.12,3100497),e.cyl(a+.12,r+1.8,0,.7,.7,.08,12884562,16,Math.PI/2),e.cyl(a+.16,r+1.8,0,.42,.42,.08,10699050,16,Math.PI/2),e.box(a+.45,r+.4,0,.7,.12,2.6,J);for(let h=-1.2;h<=1.2;h+=.3)e.box(a+.75,r+.75,h,.06,.7,.06,J);e.box(a+.75,r+1.1,0,.1,.1,2.6,J);const p=-i-.2,g=a+.2;Kt(e,{u0:p,u1:g,v0:-o-.2,v1:o+.2,y:n.h,rise:5.8,along:"v",col:Ot,wall:s,wallType:"plaster"});const v=(p+g)/2,m=n.h+5.6;e.box(v,m+.3,0,1.7,.6,1.7,J);for(const h of[-.7,.7])for(const w of[-.7,.7])e.box(v+h,m+1.4,w,.16,1.8,.16,J);e.cyl(v,m+1.3,0,.14,.42,.6,Je,12),e.box(v,m+2.35,0,1.95,.16,1.95,J),e.add(new At(.02,1.4,1.9,4),v,m+3.35,0,rn,0,Math.PI/4,0,"slate"),e.beam([v,m+4.2,0],[v,m+5,0],.07,Je),ci(e,-1.5,-o+1.5,n.h+2,4.6),ci(e,-1.5,o-1.5,n.h+2,4.6),si(e,{axis:"u",at:a,n:1},-o+.6,r-.9,oi.hall,.85);for(const h of[-4.8,4.8])cn(e.k,e.X(a+.35),3.1,e.z+h)}function wp(e,t){const n=wn(t.id),i=n.d/2,o=n.w/2,a=13209186,r=14861203,s={axis:"u",at:i,n:1},l=.5,c=3.2;e.box(0,c/2,0,n.d,c,n.w,a,0,0,0,"plaster"),e.box(l/2,(c+n.h)/2+.1,0,n.d+l,n.h-c,n.w+.2,r,0,0,0,"plaster"),e.box(l/2,c+.1,0,n.d+l+.2,.24,n.w+.4,J);for(let h=-o;h<=o;h+=1.2)e.box(i+.3,c-.06,h,.6,.18,.16,J);ri(e,s,-o,o,.1,c,2.2,!1),ri(e,{axis:"u",at:i+l,n:1},-o,o,c+.2,n.h,1.4),Kt(e,{u0:-i,u1:i+l+.1,v0:-o-.1,v1:o+.1,y:n.h+.1,rise:5.2,along:"v",col:Ot,wall:r,wallType:"plaster"});for(const h of[-3.4,3.4])e.box(i-.4,n.h+1,h,1.6,1.8,1.6,r,0,0,0,"plaster"),Kt(e,{u0:i-1.2,u1:i+.45,v0:h-.95,v1:h+.95,y:n.h+1.9,rise:.95,along:"u",col:Ot,wall:r,over:.2}),kt(e,{axis:"u",at:i+.4,n:1},h,n.h+.95,.7,.8,h>0,-1);for(const h of[-5.2,-2,4.4])kt(e,s,h,1.6,1.1,1.2,!0,8141355);for(const h of[-5.2,-1.8,1.8,5.2])kt(e,{axis:"u",at:i+l,n:1},h,c+1.5,1,1.15,h<0,8141355);Fn(e,s,n.dz??0,1.5,2.45,6041378),ci(e,-2,3,n.h+2.6,4.2),ci(e,-2,-4.5,n.h+2.6,4.2);const[d,f,u,p]=n.extra[0],g=(u+p)/2,v=5.4;e.box((d+f)/2-.2,v/2,g,f-d+.4,v,p-u,12089687,0,0,0,"plaster"),Kt(e,{u0:d-.4,u1:f+.2,v0:u,v1:p,y:v,rise:3.2,along:"u",col:Ot,wall:12089687,wallType:"plaster",over:.35});const m={axis:"u",at:f,n:1};ri(e,m,u,p,.1,v,1.6),kt(e,m,g-.9,1.6,.9,1.1,!0,8141355),kt(e,m,g+.9,3.9,.9,1.1,!1,8141355),e.beam([f,3.3,p],[f+.9,3.3,p+.3],.08,3026476),e.beam([f+.9,3.3,p+.3],[f+.9,3,p+.3],.03,3026476),e.box(f+.9,2.65,p+.3,.5,.7,.5,13647914,0,0,0,"light"),e.box(f+.9,3.05,p+.3,.62,.12,.62,3025446),e.box(f+.9,2.26,p+.3,.56,.1,.56,3025446),si(e,{axis:"v",at:p,n:1},f-.9,3.9,oi.inn,1.35),e.box(i+1.8,.55,o-.15,3.6,1.1,.4,je,0,0,0,"stone"),e.box(i+3.6,1,o-.15,.55,2,.55,je,0,0,0,"stone"),e.box(i+.5,.45,2.4,.45,.1,2.2,J);for(const h of[1.5,3.3])e.box(i+.5,.22,h,.35,.44,.12,J);e.box(i+2.6,.4,5.6,.8,.8,1.9,Cn,0,0,0,"stone"),e.box(i+2.6,.78,5.6,.6,.05,1.7,2969943,0,0,0,"light"),tn(e.k,e.X(i+.6),e.z+5.9),tn(e.k,e.X(i+.6),e.z+4.9),e.beam([i,2.8,-1.4],[i+2.6,2.8,-1.4],.12),e.beam([i,2.8,1.4],[i+2.6,2.8,1.4],.12),e.beam([i+2.6,0,-1.4],[i+2.6,2.8,-1.4],.14),e.beam([i+2.6,0,1.4],[i+2.6,2.8,1.4],.14);for(let h=-1.4;h<=1.4;h+=.47)e.box(i+1.3,2.9,h,2.7,.07,.07,J);for(let h=0;h<26;h++)e.box(i+se()*2.6,3,-1.5+se()*3,.35,.12,.35,[7109182,9206842,10510638][h%3],0,se()*3);cn(e.k,e.X(i+.35),2.3,e.z+1.2);for(let h=0;h<3;h++)e.cyl(f+.15,2.05,p+.7+h*.3,.07,.06,.16,9071174,8)}function Tp(e,t){const n=wn(t.id),i=n.d/2,o=n.w/2,a={axis:"u",at:i,n:1};e.box(0,n.h/2,0,n.d,n.h,n.w,je,0,0,0,"stone");for(const s of n.extra??[])e.box((s[0]+s[1])/2,3.6,(s[2]+s[3])/2,s[1]-s[0],7.2,s[3]-s[2],je,0,0,0,"stone");for(let s=0;s<6;s++)e.box(i-.25,n.h+.45,-o+.6+s*2.35,.5,.9,1.1,je,0,0,0,"stone"),e.box(-i+.25,n.h+.45,-o+.6+s*2.35,.5,.9,1.1,je,0,0,0,"stone");e.box(0,n.h+.45,-o+.25,n.d,.9,.5,je,0,0,0,"stone"),Kt(e,{u0:-i+.6,u1:i-.6,v0:-o+.6,v1:o-.6,y:n.h,rise:2.6,along:"v",col:rn,type:"slate",wall:je,wallType:"stone",over:.1});for(const s of[-.45,.45])e.box(i-.3,n.h+1.5,-o+1.4+s,.3,1.4,.2,je,0,0,0,"stone");e.box(i-.3,n.h+2.3,-o+1.4,.5,.25,1.3,rn,0,0,0,"slate"),e.cyl(i-.3,n.h+1.6,-o+1.4,.08,.25,.35,Je,10),Fn(e,a,n.dz,1.2,2.3,4928551),e.add(new yt(.78,.16,5,12,Math.PI),i+.06,2.3,n.dz,11774097,0,Math.PI/2,0,"stone");const r=-o+.4;e.add(new At(1.25,1.35,n.h+2.2,12),i-.4,(n.h+2.2)/2,r,je,0,0,0,"stone"),e.add(new Pi(1.6,2.6,12),i-.4,n.h+3.5,r,rn,0,0,0,"slate");for(const s of[2.2,4.4,6.6])Qe(e,{axis:"u",at:i+.82,n:1},r,s,0,.18,.7,.1,2239019);for(const s of[-4.2,3.4])Qe(e,a,s,2.2,.03,.5,1.2,.1,11774097,"stone"),Qe(e,a,s,2.2,.08,.2,.9,.06,2239019),Qe(e,a,s,4.6,.03,.5,1,.1,11774097,"stone"),Qe(e,a,s,4.6,.08,.2,.7,.06,2239019,s>0?"light":"plain");cn(e.k,e.X(i+.4),2.8,e.z+n.dz+1.1),e.box(i+.5,.45,n.dz-1.8,.5,.9,1.4,J)}function Ap(e,t){const n=new Zo(e,t.x,t.z,t.door);if(t.id==="mortuary")Mp(n,t);else if(t.id==="mill")bp(n,t);else if(t.id==="hall")Ep(n,t);else if(t.id==="inn")wp(n,t);else if(t.id==="keeper")Tp(n,t);else return!1;return!0}function yp(e){$t(e,{x:0,z:0},{id:"cemetery:graves",place:"cemetery",inside:!1,name:Zt.graves,at:[-28,0,-72]},t=>{for(const n of[-.95,.95])t.box(n,.15,.6,1.3,.3,2.3,9077106),t.box(n,.32,.6,1.1,.06,2.1,7040588),t.box(n,.85,-.55,1.15,1.4,.24,10852998),t.add(new At(.575,.575,.24,14,1,!1,0,Math.PI),n,1.55,-.55,10852998,Math.PI/2,Math.PI/2,0),t.add(new yt(.2,.03,4,18),n,1.2,-.42,5985612),t.box(n,1.2,-.42,.04,.5,.03,5985612,0,0,.5);t.box(0,.25,1.9,3.3,.5,.12,8221798)})}const P0=10125650,Ni=7166536;function Dn(e,t,n,i){const o=t.d/2,a=t.w/2,r=t.h/i.storeys,s=i.jetty??0,l=i.wallType??"plaster",c=i.base??0,d=t.dz??0;for(let u=0;u<i.storeys;u++){const p=u*r,g=(u+1)*r,v=o+s*u,m=c>0&&u===0;if(e.box((v-o)/2,(p+g)/2,0,t.d+s*u,r,t.w+(u?.1:0),m?je:i.wall,0,0,0,m?"stone":l),u>0&&(e.box((v-o)/2,p+.05,0,t.d+s*u+.2,.22,t.w+.3,J),s>0))for(let x=-a+.3;x<=a;x+=1.1)e.box(v-s/2,p-.06,x,s+.2,.16,.14,J);const h={axis:"u",at:v,n:1};i.timber&&!m&&ri(e,h,-a,a,p+.08,g,1.5,u>0);const w=i.cols??[-a*.55,a*.55];for(const x of w)u===0&&Math.abs(x-d)<1.1||kt(e,h,x,p+r*.55,.85,Math.min(1.3,r*.42),!!i.lit&&(u+Math.round(x))%2===0,i.shutters??5073762);if(i.sideWindows!==!1)for(const x of[-1,1])kt(e,{axis:"v",at:x*(a+(u?.05:0)),n:x},(v-o)/2+.6*x,p+r*.55,.7,Math.min(1.1,r*.38),!1,i.shutters??5073762)}const f=o+s*(i.storeys-1);if(i.stepped){const p=t.w;for(let g=0;g<5;g++){const v=p*(1-g/5),m=t.h+(g+.5)*(i.rise/5);e.box(f-.2,m,0,.45,i.rise/5,v,i.wall,0,0,0,l),e.box(f-.2,m+i.rise/5/2+.06,0,.55,.12,v+.1,11774097,0,0,0,"stone")}}Kt(e,{u0:-o-.05,u1:f+.05,v0:-a-.05,v1:a+.05,y:t.h,rise:i.rise,along:i.ridge,col:i.roof??Ot,type:i.roofType??"roof",wall:i.wall,wallType:l,over:i.over});for(const u of i.dormers??[]){const p=f-.9;e.box(p,t.h+.75,u,1.3,1.5,1.3,i.wall,0,0,0,l),Kt(e,{u0:p-.7,u1:p+.75,v0:u-.8,v1:u+.8,y:t.h+1.5,rise:.8,along:"u",col:i.roof??Ot,type:i.roofType??"roof",wall:i.wall,wallType:l,over:.18}),kt(e,{axis:"u",at:p+.66,n:1},u,t.h+.75,.6,.7,!!i.lit,-1)}for(const[u,p]of i.chimneys??[])ci(e,u,p,t.h+i.rise*.4,i.rise*.75+.8);Fn(e,{axis:"u",at:o,n:1},d,i.door?.w??1.2,i.door?.h??2.3,i.door?.col??6965811),e.box(o+.45,.07,d,.9,.14,1.7,10589567,0,0,0,"stone"),i.sign&&si(e,{axis:"u",at:i.sign.low?o:f,n:1},i.sign.a,i.sign.y,oi[n]??0,i.sign.size??.95)}function Ua(e,t,n,i=26){const o=new Float32Array(i*3),a=new Float32Array(i);for(let d=0;d<i;d++)o.set([(se()-.5)*.8,0,(se()-.5)*.8],d*3),a[d]=se();const r=new Bt;r.setAttribute("position",new Rn(o,3)),r.setAttribute("seed",new Rn(a,1));const s={value:0},l=new Jt({transparent:!0,depthWrite:!1,uniforms:{time:s},vertexShader:`attribute float seed;uniform float time;varying float a;
void main(){float t=fract(time*.07+seed);vec3 p=position;p.y+=t*4.5;p.x+=sin(time*.5+seed*9.)*t*1.2+t*1.4;p.z+=cos(time*.4+seed*7.)*t*.6;
a=sin(t*3.1416)*.32;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(90.+t*260.)/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.91,.88),a*smoothstep(.5,.05,d));}"}),c=new v0(r,l);return c.position.set(e,t,n),c.frustumCulled=!1,c.onBeforeRender=()=>{s.value=performance.now()/1e3},c}function ws(e,t,n,i,o,a=!0){for(let r=0;r<o;r++)for(let s=0;s<5-r;s++){const l=(s-(4-r)/2)*.3;a?e.cyl(t+l,.16+r*.27,n,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,0,Math.PI/2):e.cyl(t,.16+r*.27,n+l,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,Math.PI/2)}}function go(e,t,n,i,o,a){const r=Math.hypot(i-t,o-n),s=Math.max(2,Math.round(r/.5));for(let l=0;l<=s;l++){const c=l/s,d=t+(i-t)*c,f=n+(o-n)*c;e.box(d,.55,f,.09,1.1,.09,7229496)}for(const l of[.4,.9])e.beam([t,l,n],[i,l,o],.07)}const Rp={cathedral(e,t){const n=t.d/2,i=t.w/2,o=11246976;e.box(0,t.h/2,-1,t.d,t.h,t.w-2,o,0,0,0,"stone"),Kt(e,{u0:-n-.1,u1:n+.1,v0:-i+1,v1:i-3,y:t.h,rise:7.5,along:"v",col:rn,type:"slate",wall:o,wallType:"stone",over:.4}),e.add(new At(n-.5,n-.5,t.h*.85,16,1,!1,0,Math.PI),0,t.h*.85/2,-i+1,o,0,Math.PI/2,0,"stone"),e.add(new Pi(n-.1,5,16,1,!1,0,Math.PI),0,t.h*.85+2.5,-i+1,rn,0,Math.PI/2,0,"slate");for(const s of[-1,1])for(let l=-i+3;l<i-4;l+=3.2)e.box(s*(n+.45),t.h*.42,l,.9,t.h*.84,.8,je,0,0,0,"stone"),e.box(s*(n+.75),t.h*.86,l,.4,1.6,.6,je,s*0,0,s*-.35,"stone"),l+1.6<i-4&&(Qe(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.02,1,5.2,.12,11774097,"stone"),Qe(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.06,.7,4.8,.06,4149080,"plain"),e.add(new At(.35,.35,.06,10,1,!1,0,Math.PI),s*(n+.07),t.h*.55+2.4,l+1.6,4149080,Math.PI/2,s>0?Math.PI/2:-Math.PI/2,0));for(const s of[-1,1]){const l=i-2.2,c=s*3.1;e.box(c,10,l,4.4,20,4.4,o,0,0,0,"stone"),e.box(c,20.2,l,4.9,.5,4.9,je,0,0,0,"stone"),e.add(new Pi(3.3,11,8),c,26,l,rn,0,Math.PI/8,0,"slate"),e.beam([c,31.4,l],[c,33.2,l],.12,Je),e.beam([c,32.6,l-.5],[c,32.6,l+.5],.1,Je);for(const d of[12,16.5])Qe(e,{axis:"v",at:l+2.2,n:1},c,d,.02,1,2.4,.1,11774097,"stone"),Qe(e,{axis:"v",at:l+2.2,n:1},c,d,.05,.6,2,.06,2501164)}e.box(0,t.h*.7,i-.1,2.2,2.2,.3,11774097,0,0,0,"stone"),e.cyl(0,t.h*.7,i+.06,1.3,1.3,.12,11774097,18,0,Math.PI/2),e.cyl(0,t.h*.7,i+.12,1,1,.1,6965818,18,0,Math.PI/2,"light");for(let s=0;s<8;s++)e.box(0,t.h*.7,i+.18,.06,2,.04,3814188,0,0,s*Math.PI/8);const a=t.dz;e.box(n+1.2,2.5,a,2.4,5,4.2,o,0,0,0,"stone"),Kt(e,{u0:n,u1:n+2.5,v0:a-2.2,v1:a+2.2,y:5,rise:2.4,along:"u",col:rn,type:"slate",wall:o,wallType:"stone",over:.3});const r=new ha;r.moveTo(-1,0),r.lineTo(-1,2.4),r.absarc(0,2.4,1,Math.PI,0,!0),r.lineTo(1,0),r.closePath(),e.add(new Oo(r),n+2.42,0,a,2761760,0,Math.PI/2,0),e.add(new Oo(r).scale(1.25,1.12,1),n+2.41,0,a,11774097,0,Math.PI/2,0,"stone")},lodgings(e,t,n){Dn(e,t,n.id,{wall:14468770,storeys:3,jetty:.45,ridge:"u",rise:5.2,timber:!0,cols:[-2.6,1,2.8],lit:!0,chimneys:[[-2,-3]],sign:{a:-3.6,y:2.9},shutters:4086372});const i=t.d/2+.45;e.box(i+.45,3.2,-1.6,.9,1.6,1.8,14468770,0,0,0,"plaster"),e.box(i+.45,2.3,-1.6,1,.2,1.9,J),e.box(i+.45,4.1,-1.6,1.1,.18,2,Ot,0,0,0,"roof"),kt(e,{axis:"u",at:i+.9,n:1},-1.6,3.2,1.2,1,!0,-1),e.box(0,.9,t.w/2+3.2,.15,1.8*1.5,.15,J),e.beam([t.d/2-1,3.2,t.w/2],[0,2.6,t.w/2+3.2],.02,14209212);for(let o=0;o<4;o++){const a=.2+o*.2;e.box(t.d/2-1-a*(t.d/2-1),2.65-a*.6-.35,t.w/2+a*3.2,.5,.7,.04,[15261900,13226960,14272416][o%3])}},apothecary(e,t,n){Dn(e,t,n.id,{wall:12174516,base:3.1,storeys:2,ridge:"v",rise:4.6,roof:rn,roofType:"slate",cols:[-2.4,2.4],dormers:[0],timber:!1,chimneys:[[-1.5,2.5]],sign:{a:2.3,y:2.9,size:.8,low:!0},shutters:3497030});const i=t.d/2,o=-2;e.box(i+.45,.45,o,.9,.9,2.2,je,0,0,0,"stone"),e.box(i+.45,1.65,o,.9,1.5,2.2,14853722,0,0,0,"light");for(const a of[-1.05,0,1.05])e.box(i+.92,1.65,o+a,.1,1.55,.1,J);e.box(i+.5,2.5,o,1.15,.2,2.4,J),e.box(i+.55,2.68,o,1.2,.12,2.5,rn,0,0,-.2,"slate");for(let a=0;a<2;a++)for(let r=0;r<6;r++)e.cyl(i+.85,1.12+a*.55+.17,o-.85+r*.34,.1,.13,.34,[9067044,5991994,10250798,4019552][(r+a)%4],8);for(let a=0;a<2;a++)e.box(i+.85,1.1+a*.55,o,.12,.04,2,J)},bath(e,t,n,i){const o=t.d/2,a=t.w/2,r=6966326;e.box(0,t.h/2,0,t.d,t.h,t.w,r,0,0,0,"wood");for(let c=.25;c<t.h;c+=.42)for(const d of[-1,1])e.cyl(d*(o+.02),c,0,.2,.2,t.w+.6,8018494,7,0,Math.PI/2),e.cyl(0,c+.2,d*(a+.02),.2,.2,t.d+.6,8018494,7,Math.PI/2);e.box(0,.25,0,t.d+.4,.5,t.w+.4,Cn,0,0,0,"stone"),Kt(e,{u0:-o-.3,u1:o+.3,v0:-a-.3,v1:a+.3,y:t.h,rise:2.6,along:"v",col:Ni,type:"wood",wall:r,wallType:"wood",over:.7});const s=-2.2;e.box(0,t.h+2.7,s,1.6,1,1.8,J);for(let c=0;c<4;c++)for(const d of[-1,1])e.box(d*.82,t.h+2.35+c*.22,s,.06,.08,1.7,4864044,0,0,d*.5);Kt(e,{u0:-1.1,u1:1.1,v0:s-1.1,v1:s+1.1,y:t.h+3.2,rise:.8,along:"v",col:Ni,type:"wood",wall:J,over:.2}),i.add(Ua(e.X(0),t.h+3.4,e.z+s)),ci(e,-2.5,3.5,t.h+1,2.8,7300956),i.add(Ua(e.X(-2.5),t.h+4,e.z+3.5,14));const l={axis:"u",at:o+.2,n:1};Fn(e,l,t.dz,1.1,2.1,4862756);for(const c of[1.6,4.2])kt(e,l,c,2,.6,.5,!0,-1);ws(e,0,a+1.2,t.d-1,4,!1),e.box(0,2,a+1.2,t.d,.12,1.6,Ni,-.25,0,0,"wood");for(const c of[-o+.4,o-.4])e.box(c,1,a+1.8,.14,2,.14,J);e.box(o+.6,.45,-4.4,.45,.1,2.4,J);for(let c=0;c<3;c++)e.cyl(o+.7,.2,-1.2+c*.55,.2,.16,.38,9071174,10);for(let c=0;c<5;c++)e.cyl(o+.3,2.6,-5.4+c*.35,.12,.03,.55,7305800,6);e.box(o+.35,2.9,-4.7,.05,.05,1.8,J),si(e,l,-3.2,2.9,oi.bath,.85)},cooper(e,t,n){Dn(e,t,n.id,{wall:13214330,storeys:1,ridge:"v",rise:3.4,roof:Ot,cols:[2.2],chimneys:[[-1.5,-2]],timber:!0,sign:{a:2.4,y:2.8,size:.8,low:!0}});const i=t.d/2,o=t.w/2;go(e,i,o,i+3.4,o),go(e,i+3.4,o,i+3.4,o+3.6);for(const a of[-i+.3,0,i-.3])e.box(a,1.25,o+3.4,.16,2.5,.16,J);e.box(0,2.75,o+1.7,t.d+.4,.14,3.9,Ni,-.3,0,0,"wood");for(let a=0;a<6;a++)tn(e.k,e.X(-2.6+a%3*1.05),e.z+o+1.2+Math.floor(a/3)*1.1);tn(e.k,e.X(-2.1),e.z+o+1.7,1.1);for(let a=0;a<12;a++)e.box(i+.3+se()*.3,.75,o+.5+a*.22,.05,1.5,.14,10254928,0,0,-.2);for(let a=0;a<4;a++)e.add(new yt(.5,.03,4,16),i-.05,1.8,-2+a*.12,4012597,0,Math.PI/2,0);e.cyl(i+2,.35,o+2,.35,.25,.7,3814188,8),e.box(i+2,.72,o+2,.4,.06,.4,16751168,0,.6,0,"light"),tn(e.k,e.X(i+2),e.z+o+2,.75),e.cyl(i+1.6,.45,-1.6,.35,.3,.9,8018494,3)},bakery(e,t,n,i){Dn(e,t,n.id,{wall:14730394,base:1.6,storeys:1,ridge:"v",rise:4,roof:Ot,cols:[-2.4,3.2],timber:!0,dormers:[-2],sign:{a:3.6,y:2.6,size:.85,low:!0}});const o=t.d/2,a=t.w/2;e.add(new zt(2.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.9,1),-.6,1,-a-.6,10190948,0,0,0,"stone"),e.box(-.6,.5,-a-.6,4.2,1,4,Cn,0,0,0,"stone"),ci(e,-1.6,-a-1.4,2.4,4.6,9071186),i.add(Ua(e.X(-1.6),7.2,e.z-a-1.4,10));const r={axis:"u",at:o,n:1};Qe(e,r,-1.4,1.2,.25,2,.08,.6,8675391),Qe(e,r,-1.4,1.55,.03,1.8,.8,.06,2759957);for(let s=0;s<5;s++)e.add(new $n(.17,1).scale(1.3,.7,1),o+.32,1.33,-2.2+s*.4,12159564);e.box(o+.6,2.25,-1.4,1.2,.08,2.4,Ot,0,0,-.3,"roof"),ws(e,o+.8,a+1,1.6,3),e.add(new yt(.25,.08,6,12),o+.06,2.4,1.2,12159564,0,Math.PI/2,0)},weaver(e,t,n){const i=t.d/2,o=t.w/2;Dn(e,t,n.id,{wall:13160390,storeys:2,ridge:"v",rise:4.8,roof:rn,roofType:"slate",cols:[-3.2,3.6],chimneys:[[-1.4,3.6]],sign:{a:.5,y:2.9},sideWindows:!1,shutters:5917294});const a={axis:"v",at:-o,n:-1};for(const r of[-1.8,0,1.8])for(const s of[1.9,5.8]){Qe(e,a,r,s,.02,1.15,2.7,.12,Ut),Qe(e,a,r,s,.06,.9,2.45,.06,3820368);for(const l of[-.6,0,.6])Qe(e,a,r,s+l,.1,.9,.05,.04,J)}e.box(i+.9,3.4,-1.2,.08,.08,4.6,J);for(const r of[-3.5,1.1])e.beam([i,3.4,r],[i+.9,3.4,r],.06);for(let r=0;r<3;r++)e.box(i+.92,2.4,-2.8+r*1.3,.03,2,1.05,[3104640,7311270,4017530][r])},house(e,t,n){Dn(e,t,n.id,{wall:11561548,storeys:2,ridge:"u",rise:5,roof:Ot,stepped:!0,cols:[-1.9,1.9],sideWindows:!0,sign:{a:2.6,y:2.8,size:.75,low:!0},shutters:3100497});const i=t.d/2;e.box(i+.05,3.3,0,.12,.95,.75,3812130),e.cyl(i+.12,3.1,0,.12,.08,.14,Je,8),e.box(i+.15,3.28,0,.06,.16,.06,16765562,0,0,0,"light"),e.add(new At(.42,.42,.14,12,1,!1,0,Math.PI),i+.08,3.78,0,11774097,Math.PI/2,Math.PI/2,0,"stone"),e.box(i+.55,.4,2.2,.4,.08,1.4,J)},scribe(e,t,n){const i=t.d/2,o=t.w/2;Dn(e,t,n.id,{wall:14205082,base:3.4,storeys:2,ridge:"v",rise:4.4,roof:Ot,cols:[-2.6,2.6],timber:!0,chimneys:[[-1.2,-3]],sign:{a:1.8,y:2.8,size:.75,low:!0}}),e.box(i-.8,t.h+.85,.6,1.6,1.7,3.6,14205082,0,0,0,"plaster"),e.box(i-.5,t.h+1.85,.6,2.4,.16,4,Ot,0,0,-.18,"roof");for(let r=0;r<4;r++)kt(e,{axis:"u",at:i,n:1},-.6+r*.8,t.h+.85,.6,.9,r%2===0,-1);const a=12;for(let r=0;r<a;r++)e.box(i+.55,.15+r*.28,o-.5-r*.3,.95,.1,.32,8018494);e.beam([i+1.05,0,o-.5],[i+1.05,3.4,o-.5-a*.3],.12),e.beam([i+1.05,1,o-.5],[i+1.05,4.4,o-.5-a*.3],.06);for(let r=0;r<=a;r+=3)e.box(i+1.05,.5+r*.28,o-.5-r*.3,.06,1,.06,J);e.box(i+.55,3.38,o-4.3,1.1,.12,1.2,8018494);for(const r of[o-4.8,o-.6])e.box(i+1,1.7,r,.14,3.4,.14,J);Fn(e,{axis:"u",at:i,n:1},o-4.3,.95,2,5914672,3.44),e.beam([i+.2,t.h+.4,-.9],[i+.2,t.h+.4,2.1],.015,14209212)},guild(e,t,n){const i=t.d/2,o=t.w/2,a=t.out,r=3.2,s=14271386;e.box(0,r/2,0,t.d,r,t.w,je,0,0,0,"stone"),e.box(a/2,(r+t.h)/2,0,t.d+a,t.h-r,t.w,s,0,0,0,"plaster"),ri(e,{axis:"u",at:i+a,n:1},-o,o,r,t.h,1.5);for(let c=-o+.3;c<=o;c+=2.35)e.box(i+a-.2,r/2,c,.3,r,.3,J),e.beam([i+a-.2,r-.9,c],[i+a-.2-.7,r-.05,c+(c<0?.6:-.6)],.12);e.box(i+a/2,r-.1,0,a+.2,.24,t.w,J);for(const c of[-3.6,0,3.6])kt(e,{axis:"u",at:i+a,n:1},c,r+1.5,.95,1.2,c===0,7100979);Kt(e,{u0:-i-.1,u1:i+a+.1,v0:-o-.1,v1:o+.1,y:t.h,rise:5.6,along:"u",col:Ot,wall:s,wallType:"plaster"});const l=t.h+3;e.box(i+a+.9,l,0,2.6,.26,.26,J),e.beam([i+a,l-1.4,0],[i+a+1.4,l-.1,0],.16),e.cyl(i+a+2,l-.25,0,.22,.22,.12,3026476,10,0,Math.PI/2),e.beam([i+a+2.15,l-.3,0],[i+a+2.15,2.2,0],.03,11902584),e.add(new zt(.35,8,6).scale(1,1.3,.9),i+a+2.15,1.9,0,13153418),Qe(e,{axis:"u",at:i+a,n:1},0,l-1.3,.02,1.1,1.6,.1,3812129),e.box(i+.3,2.85,1.5,.12,.12,2.4,J),e.beam([i+.3,2.85,1.5],[i+.3,2.3,1.5],.04,4012597),e.box(i+.3,2.3,1.5,.08,.06,1.8,Je);for(const c of[-1,1])e.beam([i+.3,2.3,1.5+c*.85],[i+.3,1.2,1.5+c*.85],.02,4012597),e.cyl(i+.3,1.15,1.5+c*.85,.4,.3,.08,Je,12);for(let c=0;c<3;c++)e.add(new zt(.32,8,6).scale(1,1.3,.85),i+.6+c%2*.5,.4,-2.5-c*.6,13153418);Fn(e,{axis:"u",at:i,n:1},-1.4,1.5,2.6,5913128),si(e,{axis:"u",at:i+a,n:1},-o+.8,2.3,oi.guild,.9)},widow(e,t,n){Dn(e,t,n.id,{wall:15260868,storeys:3,jetty:.35,ridge:"u",rise:5.6,roof:Ot,timber:!0,cols:[-1.3,1.4],sign:{a:-1.8,y:2.6,size:.7},chimneys:[[-2.8,0]],shutters:7223851,dormers:[]});const i=t.d/2;go(e,i+.3,-t.w/2+.3,i+.3,-1),e.box(i+.15,.15,-1.9,.3,.3,1.6,4864556);for(let o=0;o<6;o++)e.add(new $n(.18,0),i+.15,.35,-2.5+o*.25,[7305800,9209168,10115690][o%3]);for(const o of[-1.3,1.4]){e.box(i+.5,2.6,o,.3,.2,.9,7229496);for(let a=0;a<4;a++)e.add(new $n(.12,0),i+.5,2.78,o-.3+a*.2,[12077626,7305800][a%2])}},ferry(e,t,n){const i=t.d/2,o=t.w/2,a=1.3,r=7230528;for(const f of[-i+.3,0,i-.3])for(const u of[-o+.3,0,o-.3])e.box(f,a/2,u,.3,a,.3,J);e.box(0,a,0,t.d+.2,.2,t.w+.2,J),e.box(0,a+(t.h-a)/2,0,t.d,t.h-a,t.w,r,0,0,0,"wood");for(let f=-o;f<=o;f+=.4)e.box(i+.02,a+(t.h-a)/2,f,.05,t.h-a,.05,4864044);Kt(e,{u0:-i-.2,u1:i+.2,v0:-o-.2,v1:o+.2,y:t.h,rise:4.6,along:"v",col:P0,type:"plain",wall:r,wallType:"wood",over:.8}),e.box(0,t.h+4.55,0,.6,.3,t.w+1.4,7232058);const s={axis:"u",at:i,n:1};Fn(e,s,0,1.1,2.1,4862756,a),kt(e,s,-2.6,a+1.6,.8,.8,!0,3104614),kt(e,s,2.6,a+1.6,.8,.8,!1,3104614);const l=t.out;e.box(i+l/2,a,0,l,.14,3.4,8018494);for(const f of[-1.6,1.6])e.box(i+l-.1,a/2,f,.2,a,.2,J);for(let f=0;f<4;f++)e.box(i+l+.3+f*.3,a-(f+1)*.3,0,.3,.1,1.2,8018494);const c=i+4.4,d=i+10;e.box((c+d)/2,.25,-3.2,d-c,.12,2,8018494);for(let f=c;f<=d;f+=1.4)for(const u of[-4.1,-2.3])e.box(f,-.5,u,.22,1.8,.22,J);e.box(d-.3,1,-2.3,.18,1.6,.18,J),e.cyl(d-.3,1.85,-2.3,.08,.18,.24,Je,10);for(let f=0;f<3;f++)e.add(new yt(.28-f*.05,.05,5,14),c+1,.35+f*.06,-3.4,10718050,Math.PI/2);e.add(new At(.6,.35,3.4,8,1,!1,0,Math.PI).scale(1,1,.6),d-1.6,-.25,-5,6112822,Math.PI/2,0,Math.PI),e.box(i+.4,t.h-.3,0,.1,.1,2,J),si(e,{axis:"v",at:o,n:1},i-1,a+2.2,oi.ferry,.8)},carver(e,t,n){const i=t.d/2,o=t.w/2;Dn(e,t,n.id,{wall:12887164,storeys:1,ridge:"u",rise:3.8,roof:Ni,roofType:"wood",cols:[2.4],timber:!0,sign:{a:3,y:2.9,size:.8,low:!0},chimneys:[[-2.2,2.4]]});const a={axis:"u",at:i,n:1};Qe(e,a,-1.6,1.25,.02,2.8,2.5,.08,2234900),Qe(e,a,-1.6,2.6,.06,3.2,.24,.16,J);for(const r of[-1,1])e.box(i+.75,1.2,-1.6+r*1.5,1.4,2.3,.07,8018494);e.box(i-.6,.85,-1.6,.7,.1,2.4,10254928);for(const r of[-i+.3,i-.3])e.box(r,1.2,o+2.6,.16,2.4,.16,J);e.box(0,2.5,o+1.4,t.d+.3,.12,2.8,Ni,.28,0,0,"wood");for(let r=0;r<7;r++)e.box(0,.25+Math.floor(r/3)*.22,o+1+r%3*.6,t.d-.8,.18,.4,[10254928,11569754,9071174][r%3]);for(let r=0;r<6;r++)e.box(i-.1,1.3,o+.3+r*.25,.08,2.6,.12,10518618,0,0,-.18);e.box(i+1.6,.65,2.6,1.4,.12,.2,J);for(const r of[-1,1])e.beam([i+1.6+r*.6,.65,2.3],[i+1.6+r*.7,0,2.1],.07),e.beam([i+1.6+r*.6,.65,2.9],[i+1.6+r*.7,0,3.1],.07);e.cyl(i+1.6,.85,2.6,.22,.22,1.8,9071174,8,Math.PI/2)}};function Cp(e,t,n){const i=Rp[t.id];return i?(i(new Zo(e,t.x,t.z,t.door),wn(t.id),t,n),!0):!1}function Pp(e,t,n,i,o){const a=new Zo(e,t,n,i),r={w:6+o%4*1.6,d:6+o*3%5,h:3.6+o*7%4*.9},s=[14205082,13214330,14733224,12174516,11561548,14468770];Dn(a,r,"outer",{wall:s[o%s.length],storeys:r.h>5?2:1,jetty:o%3===0?.35:0,ridge:o%2?"u":"v",rise:3+o%3,roof:o%5===0?P0:o%4===0?rn:Ot,roofType:o%5===0?"plain":o%4===0?"slate":"roof",timber:o%2===0,cols:r.w>8?[-r.w*.3,r.w*.3]:[r.w*.25],sideWindows:!1,chimneys:o%3?[[-1,r.w/4]]:[]})}function Ip(e,t,n,i,o){e.cyl(t,n+.14,i,.08,.1,.28,[9067044,5991994,10250798,4019552,11569738][o%5],8),e.cyl(t,n+.31,i,.06,.07,.06,11639918,8)}function jo(e,t,n,i=0,o=1.6){const a=Math.cos(i),r=Math.sin(i),s=(d,f)=>[t+d*a+f*r,n-d*r+f*a];let[l,c]=s(0,0);e.box(l,.9,c,o+.4,1.8,.8,je,0,i,0,"stone"),[l,c]=s(0,.2),e.box(l,.5,c,o-.3,.85,.5,1906452,0,i),e.box(l,.2,c,o-.6,.18,.3,16747066,0,i,0,"light"),[l,c]=s(0,.15),e.box(l,1.9,c,o+.6,.12,1,J,0,i)}function Qo(e,t,n,i=0,o=8141355){e.box(t,.3,n,1,.5,2,J,0,i),e.box(t,.6,n,.95,.16,1.9,Ka,0,i),e.box(t,.66,n+.3*Math.cos(i),1,.12,1.2,o,0,i)}function Up(e,t,n,i,o,a){e.box(t,.01,n,i,.02,o,a),e.box(t,.012,n,i-.25,.02,o-.25,12884562),e.box(t,.014,n,i-.4,.02,o-.4,a)}function zo(e,t,n,i,o=1){e.add(new $n(.2*o,1).scale(1.3,.65,.9),t,n+.1*o,i,11633737)}function Jo(e,t,n,i=0){e.box(t,.48,n,.45,.06,.45,8018494,0,i);const o=t+Math.sin(i)*.2,a=n+Math.cos(i)*.2;e.box(o,.9,a,.45,.8,.05,7229496,0,i);for(const r of[-.18,.18])for(const s of[-.18,.18])e.box(t+r,.24,n+s,.05,.48,.05,J)}const Dp=(e,t,n,i)=>{const o=Yt(e,i,{floor:10130050,floorType:"flags",wall:11774097,wallType:"stone",vault:!0,win:{x:0,y:5.2,w:1.4,h:1.1}});for(const r of[-1,1]){for(let s=-i.z+2;s<i.z-1;s+=3){e.box(r*(i.x-.3),i.h/2,s,.6,i.h,.7,je,0,0,0,"stone"),e.box(r*(i.x-.02),4.6,s+1.5,.05,3.6,.8,14197850,0,0,0,"light");for(const l of[3.2,4.6,6])e.box(r*(i.x-.04),l,s+1.5,.05,.05,.85,3814188)}for(let s=-3;s<i.z-1.5;s+=1.5){e.box(r*2.4,.45,s,2.6,.08,.45,7229496),e.box(r*2.4,.85,s+.26,2.6,.8,.06,5914672);for(const l of[-1.25,1.25])e.box(r*2.4+l,.45,s,.07,.9,.5,J)}}e.box(0,.55,-i.z+2.2,2.6,1.1,1,12892316,0,0,0,"stone"),e.box(0,1.12,-i.z+2.2,2.8,.06,1.2,Ka);for(const r of[-1,-.4,.4,1])Ii(e,r,1.15,-i.z+2.1);e.box(0,.2,-i.z+3.5,3.6,.4,1.4,10919050,0,0,0,"stone"),e.box(-i.x+.05,1.8,4.5,.1,1.4,.9,13681832,0,0,0,"stone"),e.beam([2,i.h,6.5],[2,1.1,6.5],.05,11902584),e.add(new zt(.12,8,6),2,1.05,6.5,14140570),e.box(i.x-.06,1.25,-4.5,.1,2.5,1.3,4862756);for(const r of[.5,1.2,1.9])e.box(i.x-.12,r,-4.5,.04,.08,1.3,3026476);const a=zn(1.6,7,16769712,.12,"shaft");return a.position.set(-2,3.4,-1),a.rotation.set(.25,.6,.3),t.add(a),o},Np=(e,t,n,i)=>{const o=Yt(e,i,{floor:10123861,floorType:"floor",wall:14733224,beams:1.1,ceil:5915444,posts:1.8,win:{x:-1.5,y:1.8,w:1.25,h:1}});return Up(e,.2,.3,2.6,1.8,8141355),xn(e,-1.5,-2.7,1.6,.8),e.box(-1.5,.86,-2.35,.9,.12,.05,7229496),e.box(-1.5,.86,-2.32,.08,.04,.03,Je),e.box(-1.7,1.1,-2.7,.3,.02,.2,15721676,0,.2),e.cyl(-1,1.12,-2.9,.05,.06,.1,2236962,8),Ii(e,-2.1,1.08,-2.9),Jo(e,-1.5,-1.9,Math.PI),Qo(e,i.x-.7,-1.4,0,4086372),jo(e,-i.x+.4,1.2,-Math.PI/2,1.4),Za(e,i.x-.25,1.6,1.6,2,3,-Math.PI/2),e.box(1,.25,2.8,1,.5,.55,5914672),e.box(1,.52,2.8,1.05,.06,.6,7229496),e.box(-i.x+.1,1.9,-1,.06,.06,.4,J),e.add(new Pi(.1,.4,8),-i.x+.3,1.65,-1,14208952,0,0,-Math.PI/2.4),e.box(-i.x+.15,1.2,-.5,.1,1.2,.5,2827810),o},Lp=(e,t,n,i)=>{const o=Yt(e,i,{floor:12760734,floorType:"flags",wall:14079168,dado:9079414,beams:1,ceil:4864556,win:{x:.9,y:1.85,w:1.1,h:.9}});for(const a of[-1,1]){e.box(a*(i.x-.25),1.4,-.4,.5,2.8,4.6,5914672);for(let r=0;r<5;r++){e.box(a*(i.x-.25),.35+r*.55,-.4,.52,.05,4.6,7229496);for(let s=0;s<9;s++)Ip(e,a*(i.x-.35),.38+r*.55,-2.4+s*.5,s+r+(a>0?2:0))}}e.box(0,.5,-1.3,3,1,.6,7229496),e.box(0,1.03,-1.3,3.2,.06,.8,8675391),e.add(new At(.16,.1,.16,12),-.9,1.14,-1.3,9079414),e.beam([-.85,1.1,-1.3],[-.75,1.42,-1.25],.04,10254928),e.box(.5,1.09,-1.35,.5,.06,.36,3428428),e.box(.52,1.13,-1.35,.46,.02,.34,15326400),e.box(1.2,1.4,-1.3,.04,.7,.04,Je),e.box(1.2,1.74,-1.3,.6,.03,.03,Je);for(const a of[-1,1])e.cyl(1.2+a*.28,1.45,-1.3,.1,.06,.04,Je,10);for(let a=0;a<7;a++)e.cyl(-1.2+a*.4,i.h-.5,.8,.08,.02,.45,[7305800,9209168,10115642][a%3],6);return e.box(0,i.h-.25,.8,3,.04,.04,3814188),o},Op=(e,t,n,i)=>{const o=Yt(e,i,{floor:6113850,floorType:"floor",wall:8018494,wallType:"wood",beams:.9,ceil:3812129,win:{x:-3,y:1.9,w:.9,h:.7}});e.box(-3.8,.5,-2.6,1.3,1,1.3,Cn,0,0,0,"stone");for(let a=0;a<14;a++)e.add(new $n(.16,0),-3.8+(se()-.5)*1,1.1,-2.6+(se()-.5)*1,7037530);e.box(-3.8,1.02,-2.6,.9,.06,.9,16747066,0,0,0,"light"),t.add(Ua(-3.8,1.2,-2.6,16));for(let a=0;a<2;a++)e.box(-1,.45+a*.5,-i.z+.5+a*.55,3.6,.08,.6,10254928);e.cyl(-1.2,.5,2.4,.75,.65,1,8018494,16),e.cyl(-1.2,.95,2.4,.66,.66,.02,5205866,16);for(let a=0;a<3;a++)e.cyl(-3.4+a*.5,.18,3.6,.18,.15,.34,9071174,10);for(const a of[-4.4,-2.5,-.6]){e.box(3.5,1,a,3.8,2,.08,9071174);for(let r=1.8;r<5.3;r+=.25)e.box(r,1,a+.05,.05,1.9,.03,7229496)}e.box(1.6,1,-2.5,.08,2,3.8,9071174);for(let a=0;a<6;a++)e.box(1.55,2.25,-4+a*.6,.12,.04,.04,J),e.box(1.48,1.95,-4+a*.6,.06,.5,.3,[15261900,12108996,14272416][a%3]);for(const a of[-3.5,-1.6])pa(e,4.4,a,1.6,Math.PI/2,.45);return cn(e,.4,2.2,.8),o},Fp=(e,t,n,i)=>{const o=Yt(e,i,{floor:7232068,floorType:"plain",wall:13214330,beams:1.5,posts:2,win:{x:1.6,y:1.9,w:1.25,h:1}});for(let a=0;a<60;a++)e.add(new Ya(.05+se()*.07,5),(se()-.5)*7,.012,(se()-.5)*6,12884578,-Math.PI/2,0,se()*6);for(let a=0;a<6;a++)tn(e,-i.x+.6,-3.2+a*1.05);tn(e,-i.x+.6,-2.7,1.08),tn(e,-i.x+.6,-.6,1.08);for(let a=0;a<9;a++)e.box(i.x-.35,1.2,-3.2+a*.24,.1,2.3,.14,10254928,0,0,.15);e.box(.6,.5,-1.2,.35,.1,2,8018494,.15);for(const a of[-2,-.4])e.box(.6,.25,a,.5,.5,.1,J);e.box(.6,.75,-1.7,.3,.3,.12,J);for(let a=0;a<5;a++)e.add(new yt(.45-a*.04,.025,4,16),.5+a*.5,2.3,-i.z+.06,4012597);e.cyl(-.8,.3,1.8,.22,.22,.06,9071174,10);for(let a=0;a<3;a++){const r=a/3*Math.PI*2;e.beam([-.8+Math.cos(r)*.12,.28,1.8+Math.sin(r)*.12],[-.8+Math.cos(r)*.22,0,1.8+Math.sin(r)*.22],.05)}xn(e,1.8,1.4,1.6,.8);for(let a=0;a<4;a++)e.box(1.4+a*.25,1.1,1.4,.05,.05,.5,8225137);return o},Bp=(e,t,n,i)=>{const o=Yt(e,i,{floor:10511434,floorType:"flags",wall:15258800,beams:1.2,ceil:4864556,win:{x:1.4,y:1.9,w:1.25,h:1}});e.add(new zt(1.3,16,9,0,Math.PI*2,0,Math.PI/2),-2.2,1.1,-2.6,9859405,0,0,0,"stone"),e.box(-2.2,.55,-2.6,2.8,1.1,2.6,je,0,0,0,"stone"),e.box(-2.2,1,-1.32,.9,.55,.06,1906452),e.box(-2.2,.85,-1.34,.7,.2,.04,16747066,0,0,0,"light"),e.beam([-1.6,1,-1],[-.2,1.4,.4],.05),e.box(-.2,1.4,.5,.35,.03,.35,10254928,0,.8);for(let a=0;a<4;a++){e.box(i.x-.4,.4+a*.5,-1,.6,.04,2.6,7229496);for(let r=0;r<5;r++)zo(e,i.x-.4,.42+a*.5,-2+r*.5,.85)}for(const a of[-2.3,.3])e.box(i.x-.4,1.05,a,.6,2.1,.06,J);e.box(.4,.7,1.8,1.8,.5,.7,8018494),e.box(.4,.95,1.8,1.6,.04,.55,14733224);for(const a of[-.7,.7])e.box(.4+a,.25,1.8,.1,.5,.6,J);for(let a=0;a<4;a++)za(e,-i.x+.5,0,1.2+a*.6,.9);return e.box(.4,1.05,1.8,1.2,.05,.4,14932160),o},zp=(e,t,n,i)=>{const o=Yt(e,i,{floor:10123861,floorType:"floor",wall:13685960,beams:1.3,ceil:5915444,posts:2.4,win:{x:-.6,y:2.3,w:1,h:2}}),a=-2.6;for(const s of[-1.9,.7])e.box(s,1,a-.6,.12,2,.12,J),e.box(s,1,a+.6,.12,2,.12,J),e.box(s,2,a,.12,.12,1.32,J);e.box(-.6,2,a-.6,2.7,.12,.12,J),e.box(-.6,.9,a+.6,2.7,.14,.14,J),e.box(-.6,.95,a-.6,2.4,.2,.2,3104640);for(let s=0;s<22;s++)e.beam([-1.7+s*.105,1,a+.55],[-1.7+s*.105,1.95,a-.55],.012,s%4?10466749:3104640);e.box(-.6,1.15,a+.1,2.3,.04,.5,3104640),e.add(new At(.03,.03,.5,6),-.6,1.25,a+.1,11569738,0,0,Math.PI/2),pa(e,-.6,a+1.15,1.4),e.add(new yt(.45,.03,4,20),2.2,.95,.5,8018494,0,Math.PI/2),e.box(2.2,.45,.8,.12,.1,1.1,J);for(const s of[.4,1.2])e.box(2.2,.25,s,.08,.5,.08,J);for(let s=0;s<3;s++)e.cyl(-2.6+s*.6,.2,2.6,.25,.2,.4,10254928,10),e.add(new zt(.16,8,6),-2.6+s*.6,.42,2.6,[3104640,12077626,14208952][s]);Za(e,i.x-.25,2.8,1.8,2,3,-Math.PI/2,!1);for(let s=0;s<3;s++)for(let l=0;l<3;l++)e.cyl(i.x-.3,.32+s*.6,2.2+l*.4,.15,.15,.36,[3104640,7311270,14208952,10699050][(l+s)%4],10,0,Math.PI/2);const r=zn(1.2,2.6,14674160,.12,"shaft");return r.position.set(-.6,1.4,-3.6),r.rotation.x=-.5,t.add(r),o},Gp=(e,t,n,i)=>{const o=Yt(e,i,{floor:9071178,floorType:"floor",wall:14203032,beams:.9,ceil:4864556,win:{x:1.2,y:1.7,w:1.1,h:.88}});xn(e,-.3,-.8,2.6,.9),e.box(-.3,1.1,-.8,.9,.04,.5,10254928);for(let a=0;a<12;a++)e.box(-.65+se()*.7,1.125,-.95+se()*.3,.12,.004,.006,5914672,0,se()*3);zo(e,-.5,1.12,-.8),zo(e,-.05,1.12,-.8,.7);for(const a of[-1.5,-.1])pa(e,-.3,a,2.4);jo(e,i.x-.4,.8,Math.PI/2,1.3),e.box(-i.x+.06,1.8,1.4,.12,.8,.6,3812130),e.cyl(-i.x+.16,1.55,1.4,.1,.07,.12,Je,8),e.box(-i.x+.18,1.7,1.4,.05,.14,.05,16765562,0,0,0,"light"),e.box(-1.8,.35,2.2,.6,.35,1,8018494),e.box(-1.8,.55,2.2,.55,.08,.9,Ka);for(const a of[1.7,2.7])e.add(new yt(.3,.04,4,10,Math.PI),-1.8,.2,a,J,0,0,Math.PI);return o},Hp=(e,t,n,i)=>{const o=Yt(e,i,{floor:10123861,floorType:"floor",wall:14997693,beams:.8,ceil:5915444,win:{x:-1,y:1.6,w:1.25,h:1}});for(const a of[-1,1])for(let r=-i.z+.5;r<i.z;r+=.9)e.beam([a*(i.x-.05),1.2,r],[a*.6,i.h-.05,r],.14);for(const a of[-1,1])e.box(a*(i.x-.75),1.95,0,.05,1.8,i.z*2,9071178,0,0,a*.95);e.box(-1,.85,-2.7,1.6,.06,.8,8675391,.25);for(const a of[-1.7,-.3])e.box(a,.4,-2.7,.08,.8,.7,J);e.box(-1,.9,-2.7,.5,.02,.36,15721676,.25),e.cyl(-.3,.95,-2.95,.05,.06,.1,2236962,8),e.beam([-.28,1,-2.95],[-.2,1.3,-3.05],.012,15721676),Jo(e,-1,-1.9,Math.PI);for(const a of[-.6,.6]){e.beam([-i.x+.3,2.1,a],[i.x-.3,2.1,a],.012,14209212);for(let r=0;r<6;r++)e.box(-1.8+r*.7,1.86,a,.42,.5,.01,[15721676,15063227][r%2],0,0,(se()-.5)*.1)}return e.box(1.6,.6,2.4,.8,1.2,.6,7229496),e.box(1.6,1.5,2.4,.08,.8,.08,J),e.add(new At(.03,.03,.9,6),1.6,1.85,2.4,4012597,0,0,Math.PI/2),Za(e,-i.x+.25,2.2,1.4,1.3,2,Math.PI/2),o},Vp=(e,t,n,i)=>{const o=Yt(e,i,{floor:10130050,floorType:"flags",wall:14271386,dado:je,beams:1.4,ceil:4864556,posts:2.3,win:{x:2.2,y:2.2,w:1.25,h:1}});e.box(0,2,-1.8,.14,4,.14,J),e.box(0,3.7,-1.8,3.6,.12,.12,Je);for(const a of[-1,1]){for(const r of[-.35,.35])e.beam([a*1.7,3.7,-1.8],[a*1.7+r,1.5,-1.8+r*.5],.02,4012597);e.cyl(a*1.7,1.45,-1.8,.55,.4,.1,Je,14)}za(e,-1.7,1.45,-1.8,.8);for(let a=0;a<6;a++)e.cyl(1.4+a*.12,1.5+(.12-a*.015),-1.8,.05+a*.012,.05+a*.012,.22-a*.02,Je,10);e.box(-2.8,.85,1.6,2.2,.12,.8,8675391);for(let a=0;a<14;a++)e.box(-3.7+a*.13,.915,1.6,.01,.005,.6,3812129);for(const a of[-3.7,-1.9])e.box(a,.4,1.6,.1,.8,.7,J);e.box(2.6,i.h-.05,2,1.2,.1,1.2,3812129),e.beam([2.6,i.h,2],[2.6,1,2],.03,11902584);for(let a=0;a<8;a++)za(e,3.6+a%2*.7,Math.floor(a/4)*.62,-3.5+a%4*.7,.95);return xn(e,-3,-2.8,1.4,.8),e.box(-3,1.1,-2.8,.6,.05,.4,7221029),o},Wp=(e,t,n,i)=>{const o=Yt(e,i,{floor:9071178,floorType:"floor",wall:15524556,beams:.9,ceil:4864556,posts:1.6,win:{x:.4,y:1.7,w:1.1,h:.88}});Jo(e,.9,-1.6,Math.PI*.85),xn(e,-.4,-1.8,1.2,.7),e.box(-.4,1.1,-1.8,.7,.03,.22,6123146,0,.3);for(let r=0;r<3;r++)e.add(new zt(.06,8,6),-.8+r*.14,1.12,-1.6,[12077626,3104640,12884562][r]);e.cyl(-.95,1.12,-2,.14,.12,.1,10254928,10),Qo(e,-i.x+.7,2.2,0,7223851),jo(e,i.x-.4,1.4,Math.PI/2,1.2),e.box(1.6,.3,3.4,1,.6,.5,5914672),e.box(-i.x+.06,1.7,-.4,.06,.06,.8,J);for(let r=0;r<2;r++)e.box(-i.x+.15,1.3,-.6+r*.4,.05,.8,.3,[6123146,9071178][r]);const a=U0(1.2,1.1,15261900,.03);return a.position.set(.4,1.9,-i.z+.08),t.add(a),o},kp=(e,t,n,i)=>{const o=Yt(e,i,{floor:8018494,floorType:"floor",wall:7230528,wallType:"wood",beams:.8,ceil:3812129,win:{x:.6,y:1.5,w:1.1,h:.88}});e.box(-i.x+.06,1.8,0,.08,.08,2.6,J);for(let a=0;a<5;a++)e.box(-i.x+.15,1.8,-1+a*.5,.1,.06,.06,J);e.beam([-i.x+.2,1.8,-1],[-i.x+.25,.4,-.6],.05,2761760),e.beam([-i.x+.2,1.8,1],[-i.x+.25,.5,1.3],.05,2761760);for(let a=0;a<6;a++)e.add(new zt(.07,6,5),-i.x+.22,.6+a*.2,-.7-a*.05,2761760);for(let a=0;a<3;a++)e.add(new yt(.3-a*.06,.05,5,14),-2.4,.08+a*.07,1.8,2761760,Math.PI/2);for(let a=0;a<2;a++)e.beam([i.x-.2,.1,-1.6+a*.5],[i.x-.35,2.3,-1.4+a*.5],.06,10254928),e.box(i.x-.24,.45,-1.62+a*.5,.06,.7,.18,10254928,0,0,.06);for(let a=0;a<12;a++)e.beam([-1+a*.18,i.h-.1,-i.z+.1],[-1.1+a*.19,1.2+a%3*.1,-i.z+.2],.01,9075290);return Qo(e,2.4,1.8,0,3104614),xn(e,-.4,-.6,1,.7),cn(e,-.4,1.38,-.6),e.cyl(.5,.2,2.2,.25,.25,.4,5914672,10),o},Xp=(e,t,n,i)=>{const o=Yt(e,i,{floor:7232068,floorType:"plain",wall:12887164,beams:1.4,posts:2.1,win:{x:-2.2,y:1.9,w:1.25,h:1}});for(let a=0;a<70;a++)e.add(new Ya(.05+se()*.08,5),(se()-.5)*8,.012,(se()-.5)*7,13674608,-Math.PI/2,0,se()*6);for(let a=0;a<4;a++){const r=-3.2+a*.9,s=-i.x+.4+a*.05;for(const l of[-.4,.4])e.box(s,1.2,r+l,.12,2.4,.12,9071174,0,0,.12);e.box(s+.14,2.38,r,.12,.12,.92,9071174,0,0,.12);for(const l of[.4+a*.15,1.8-a*.1])e.box(s+.02+l*.12,l,r-.4,.14,.18,.06,3812129)}e.box(1.2,.85,-2.6,3.2,.14,.8,10254928);for(const a of[-.2,2.6])e.box(a,.4,-2.6,.12,.8,.7,J);e.box(.6,.98,-2.6,.3,.12,.1,7229496),e.box(1.8,.95,-2.5,.7,.05,.12,8225137,0,.3),e.box(i.x-.06,1.8,-1,.06,1,2.4,7229496);for(let a=0;a<5;a++)e.box(i.x-.12,1.8,-1.9+a*.45,.04,.6,.12,a%2?8225137:10254928);e.box(.4,.65,1.2,1.6,.12,.2,J);for(const a of[-1,1])for(const r of[-.2,.2])e.beam([.4+a*.7,.65,1.2+r],[.4+a*.8,0,1.2+r*1.6],.07);e.cyl(.4,.86,1.2,.2,.2,1.8,9071174,8,Math.PI/2);for(let a=0;a<6;a++)e.box(2.6,.12+a*.12,2.4,2,.1,.3,[10254928,11569754][a%2]);return o},Yp={cathedral:Dp,lodgings:Np,apothecary:Lp,bath:Op,cooper:Fp,bakery:Bp,weaver:zp,house:Gp,scribe:Hp,guild:Vp,widow:Wp,ferry:kp,carver:Xp},I0=()=>performance.now()/1e3;function Yt(e,t,n){const i=t.x*2,o=t.z*2;e.box(0,-.06,0,i+.5,.12,o+.5,n.floor,0,0,0,n.floorType);const a=n.wallType??"plaster";for(const s of[-1,1])e.box(s*(t.x+.12),t.h/2,0,.24,t.h+.2,o+.5,n.wall,0,0,0,a),e.box(0,t.h/2,s*(t.z+.12),i+.5,t.h+.2,.24,n.wall,0,0,0,a),n.dado!==void 0&&(e.box(s*(t.x-.02),.45,0,.06,.9,o,n.dado,0,0,0,"stone"),e.box(0,.45,s*(t.z-.02),i,.9,.06,n.dado,0,0,0,"stone"));if(n.vault){const s=new At(t.x+.2,t.x+.2,o+.4,18,1,!0,-Math.PI/2,Math.PI);e.add(s,0,t.h-.2,0,n.wall,Math.PI/2,0,0,a);for(let l=-t.z+1;l<t.z;l+=2){const c=new yt(t.x+.1,.12,4,16,Math.PI);e.add(c,0,t.h-.2,l,11774097,0,0,0,"stone")}}else{e.box(0,t.h+.1,0,i+.5,.2,o+.5,n.ceil??7033922,0,0,0,"wood");const s=n.beams??1.6;for(let l=-t.x+s/2;l<t.x;l+=s)e.box(l,t.h-.12,0,.26,.3,o,J)}if(n.posts)for(const s of[-1,1])for(let l=-t.z+n.posts;l<t.z-.5;l+=n.posts)e.box(s*(t.x-.08),t.h/2,l,.18,t.h,.2,Ut),e.box(s*(t.x-.08),t.h/2,-l*.98,.18,t.h,.2,Ut);e.box(0,1.2,t.z-.05,1.3,2.4,.1,6177328),e.box(0,2.5,t.z-.06,1.6,.2,.14,J);for(const s of[-1,1])e.box(s*.75,1.25,t.z-.06,.16,2.5,.14,J);e.box(.42,1.1,t.z-.13,.08,.08,.06,Je);const r=n.win;e.box(r.x,r.y-r.h/2-.08,-t.z+.1,r.w+.4,.12,.26,Ut),e.box(r.x,r.y+r.h/2+.06,-t.z+.05,r.w+.3,.12,.12,Ut);for(const s of[-1,1])e.box(r.x+s*(r.w/2+.06),r.y,-t.z+.05,.12,r.h+.2,.12,Ut);return e.box(r.x,r.y,-t.z+.04,.06,r.h,.05,J),e.box(r.x,r.y+r.h*.1,-t.z+.04,r.w,.05,.05,J),r}function U0(e,t,n,i=.06){const o=new Xt(e,t,30,6),a=o.getAttribute("position");for(let c=0;c<a.count;c++){const d=a.getX(c);a.setZ(c,Math.sin(d*5.3)*.07+Math.sin(d*12.1)*.02)}o.computeVertexNormals();const r={value:0},s=new Qt({color:n,roughness:1,side:Dt});s.onBeforeCompile=c=>{c.uniforms.time=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = clamp((${(t/2).toFixed(2)} - position.y) / ${t.toFixed(2)}, 0.0, 1.0);
transformed.z += (sin(time * 1.3 + position.x * 2.1) * 0.6 + sin(time * 0.53 + position.x * 0.7) * 0.4) * ${i.toFixed(3)} * lift * lift;`)};const l=new pt(o,s);return l.onBeforeRender=()=>{r.value=I0()},l}function Za(e,t,n,i,o,a,r=0,s=!0){const l=Math.cos(r),c=Math.sin(r),d=(f,u)=>[t+f*l+u*c,n-f*c+u*l];for(const f of[-1,1]){const[u,p]=d(f*i/2,0);e.box(u,o/2,p,.08,o,.4,J,0,r)}for(let f=0;f<=a;f++){const[u,p]=d(0,0);if(e.box(u,.1+f*(o-.2)/a,p,i,.06,.42,7229496,0,r),s&&f<a){let g=-i/2+.08;for(;g<i/2-.12;){const v=.06+se()*.07,m=.26+se()*.12,[h,w]=d(g+v/2,0);e.box(h,.13+f*(o-.2)/a+m/2,w,v,m,.3,[7221029,3428428,8219205,4864816,9202490][Math.floor(se()*5)],0,r),g+=v+.01}}}}function pa(e,t,n,i,o=0,a=.48){e.box(t,a,n,i,.08,.38,8018494,0,o);for(const r of[-1,1]){const s=r*(i/2-.15),l=t+s*Math.cos(o),c=n-s*Math.sin(o);e.box(l,a/2,c,.08,a,.34,J,0,o)}}function Ii(e,t,n,i){e.cyl(t,n+.08,i,.03,.03,.16,15655620,6),e.box(t,n+.2,i,.03,.06,.03,16765562,0,0,0,"light")}function za(e,t,n,i,o=1){e.add(new zt(.32*o,8,6).scale(1,1.3,.85),t,n+.38*o,i,13811866)}function qp(){const e=new Xt(2.6,1.4,40,18);e.rotateX(-Math.PI/2);const t=e.getAttribute("position"),n=(i,o,a,r,s,l,c)=>{const d=1-((i-a)/s)**2-((o-r)/l)**2;return d>0?c*Math.sqrt(d):0};for(let i=0;i<t.count;i++){const o=t.getX(i),a=t.getZ(i);let r=Math.max(n(o,a,.05,0,.82,.3,.24),n(o,a,-.95,0,.2,.17,.24),n(o,a,.98,.11,.16,.08,.2),n(o,a,.98,-.11,.16,.08,.2),n(o,a,-.55,0,.25,.25,.18));r=r*.92+.03;const s=Math.max(0,Math.abs(a)-.46)+Math.max(0,Math.abs(o)-1.12);r-=s*1.7,t.setY(i,r+Math.sin(o*9+a*4)*.008)}return e.computeVertexNormals(),e}function Kp(e,t,n,i){const o=Yt(e,i,{floor:10130050,floorType:"flags",wall:13880767,dado:9274742,beams:1.3,ceil:4996403,win:{x:1.9,y:1.75,w:1.1,h:.88}});e.box(0,2.72,-1.3,i.x*2,.07,.07,3814188);for(let f=0;f<9;f++)e.add(new yt(.05,.012,4,8),-3.6+f*.6,2.66,-1.3,Je,0,Math.PI/2);const a=U0(3.7,2.55,14866624,.08);$t(t,n,{id:"mortuary:curtain",place:n.id,inside:!0,name:Zt.curtain,at:[-2.1,1.42,-1.3]},a);const r=.1,s=-2.8;e.box(r,.4,s,1.8,.8,.7,Cn,0,0,0,"stone"),e.box(r,.86,s,2.3,.14,.95,10919050,0,0,0,"stone"),e.add(qp(),r,.93,s,Ka),e.cyl(r-1.5,.6,s+.6,.04,.12,1.2,3814188,8),Ii(e,r-1.5,1.2,s+.6);const l=[2.4,0,-3.75];e.cyl(l[0],.45,l[2],.16,.24,.9,je,10),$t(t,n,{id:"mortuary:basin",place:n.id,inside:!0,name:Zt.basin,at:l},f=>{f.add(new At(.42,.26,.2,20,1,!0),0,1,0,10193514),f.add(new At(.26,.26,.02,20),0,.9,0,9075292),f.add(new yt(.42,.025,6,20),0,1.1,0,11902584,Math.PI/2),f.add(new At(.39,.39,.02,20),0,1.06,0,15912846,0,0,0,"light")});const c=zn(1,2.3,bs,.22,"shaft");c.position.set(o.x+.1,1.05,-3.2),c.rotation.set(-.55,0,0),t.add(c);const d=zn(1.2,.9,bs,.3,"patch");d.position.set(2.3,1.12,-3.7),d.rotation.x=-Math.PI/2,t.add(d),$t(t,n,{id:"mortuary:slate",place:n.id,inside:!0,name:Zt.slate,at:[i.x-.06,1.75,1.3],ry:-Math.PI/2},f=>{f.box(0,0,0,1.45,1,.06,6047026),f.box(0,0,.035,1.3,.86,.02,2962740);for(let u=0;u<3;u++)for(let p=0;p<6;p++)f.box(-.42+u*.42+p%2*.03,.32-p*.13,.05,.22+(u+p)%3*.05,.018,.004,14210248);f.box(0,-.53,.07,1.3,.05,.1,6047026),f.box(.3,-.49,.08,.08,.025,.025,15789280)}),e.box(-i.x+.22,1.25,1.2,.42,.06,1.6,7229496);for(const f of[.5,1.9])e.box(-i.x+.22,1.1,f,.36,.25,.05,J);e.box(-i.x+.24,1.36,1.5,.36,.16,.5,6187120),e.box(-i.x+.24,1.32,.85,.3,.1,.4,8088146),e.box(-i.x+.2,1.4,1.95,.22,.24,.12,3943973),e.box(-i.x+.2,1.4,2.1,.22,.24,.12,3943973),$t(t,n,{id:"mortuary:tally",place:n.id,inside:!0,name:Zt.tally,at:[-i.x+.26,1.29,.5],reach:2.4},f=>{f.box(0,0,0,.36,.03,.26,8084028),f.add(new At(.06,.06,.018,14),0,.025,0,9146513),f.add(new yt(.018,.006,4,8),.05,.035,0,7041137,Math.PI/2),f.box(.11,.022,.02,.1,.006,.01,11902584,0,.4)}),pa(e,-i.x+.45,3.2,1.6,Math.PI/2),e.beam([i.x,2.4,3.6],[i.x-.5,2.4,3.6],.05,3026476),e.cyl(i.x-.5,2.22,3.6,.07,.17,.26,Je,10),e.beam([i.x-.5,2.6,3.6],[i.x-.1,2.9,3.6],.02,11902584);for(let f=0;f<5;f++)e.beam([-2+f*.5,2.92,1.9],[-2+f*.5,2.8,1.9],.006,11902584),e.cyl(-2+f*.5,2.66,1.9,.045,.028,.26,[6121024,7236160,6444591][f%3],6);return cn(e,.6,2.2,3.9),o}function $p(e,t,n,i){const o=Yt(e,i,{floor:9274742,floorType:"flags",wall:je,wallType:"stone",vault:!0,win:{x:.9,y:1.7,w:.95,h:.76}});e.box(-i.x+.06,1.65,0,.08,1.4,2.6,6047026);for(let a=0;a<4;a++)for(let r=0;r<7;r++){const s=-1.05+r*.35,l=2.15-a*.32;e.box(-i.x+.14,l,s,.08,.03,.03,Je),(a*7+r)%5!==3&&(e.add(new yt(.05,.012,4,10),-i.x+.16,l-.06,s,4012597,0,Math.PI/2),e.box(-i.x+.16,l-.18,s,.02,.16,.02,4012597),e.box(-i.x+.16,l-.25,s+.03,.02,.04,.05,4012597))}e.beam([i.x,2.5,-1.4],[i.x-.55,2.5,-1.4],.06,3026476),e.cyl(i.x-.55,2.28,-1.4,.08,.2,.3,Je,12),e.beam([i.x-.55,2.12,-1.4],[i.x-.55,1.1,-1.4],.02,11902584),xn(e,1.4,.6,1.4,.8),e.box(1.3,1.1,.6,.5,.05,.36,7221029),e.box(1.32,1.13,.6,.46,.02,.34,15326400),Ii(e,1.85,1.08,.35),e.cyl(1.4,.3,1.5,.2,.2,.6,J,8),e.box(-2.4,.4,-2,1.9,.3,.9,J),e.box(-2.4,.6,-2,1.8,.12,.8,8088146),e.cyl(0,.35,-1,.3,.2,.7,3814188,10),e.cyl(0,.72,-1,.26,.26,.06,16751168,10,0,0),e.box(0,.74,-1,.3,.04,.3,16755021,0,.5,0,"light");for(let a=0;a<3;a++)e.beam([i.x-.3,.05,1.6+a*.3],[i.x-.25,2.4,1.5+a*.3],.05);return e.box(i.x-.3,1.6,1.9,.12,.08,1,J),o}function Zp(e,t,n,i){const o=Yt(e,i,{floor:10123861,floorType:"floor",wall:13350028,dado:je,beams:1.8,posts:2.4,win:{x:-2.6,y:2.1,w:1.25,h:1}});for(const M of[-1,1])e.box(M*(i.x-.03),.8,0,.06,1.6,i.z*2,je,0,0,0,"stone"),e.box(0,.8,M*(i.z-.03),i.x*2,1.6,.06,je,0,0,0,"stone");for(const M of[-1.6,1.6])e.box(M,i.h/2,1.6,.34,i.h,.34,J);const a=-2.6,r=-1.6;e.cyl(a,.45,r,1.05,1.05,.9,7032631,16),e.cyl(a,.93,r,.95,.95,.08,10195586,16),e.box(a,1.6,r,.12,1.3,.12,J),e.add(new At(.75,.12,.85,4),a,2.5,r,8018494,0,Math.PI/4);for(const M of[-1,1])e.box(a+M*.55,1.9,r,.1,1.9,.1,J);e.beam([a+.9,.9,r],[a+1.5,.3,r+.4],.16,8018494);for(let M=0;M<7;M++)za(e,-4.6+M%4*.75,M>3?.62:0,2.6+M%2*.2,1-M%3*.08);e.add(new Pi(.9,.55,12),-.4,.27,3.4,13149284),e.add(new Pi(.6,.4,12),.6,.2,2.6,14138756),e.box(-.5,i.h-.4,-.4,.4,.5,.4,J),e.beam([-.5,i.h-.6,-.4],[-.5,1.2,-.4],.03,4012597),e.add(new yt(.08,.02,4,8),-.5,1.12,-.4,4012597),e.box(.8,2.3,.6,1.4,.06,.06,J),e.beam([.8,2.3,.6],[.8,i.h-.2,.6],.03,4012597);for(const M of[-1,1])e.beam([.8+M*.65,2.3,.6],[.8+M*.65,1.7,.6],.015,4012597),e.cyl(.8+M*.65,1.68,.6,.22,.15,.08,Je,10);const s=1.6,l=.2;e.box(s,i.h/2,(l-i.z)/2,.14,i.h,i.z+l,7229496),e.box((s+i.x)/2+.7,i.h/2,l,i.x-s-1.4,i.h,.14,7229496),e.box(s+.35,i.h/2,l,.7,i.h,.14,7229496),e.box(s+1.2,i.h-1.2,l,1.1,2.4,.14,7229496);for(let M=-i.z+.6;M<l;M+=.9)e.box(s-.08,i.h/2,M,.05,i.h,.05,J);const c=4.2,d=2.1,f=-2.6;e.box(i.x-.06,d,f,.1,3.4,1.5,1907223);const u=zn(1.4,3.2,16766880,.6,"patch");u.position.set(i.x+.9,d,f),u.rotation.y=-Math.PI/2,t.add(u);const p=new gn,g=new En(e.mats);g.add(new yt(1.45,.11,6,28),0,0,0,7229496,0,Math.PI/2);for(let M=0;M<24;M++){const I=M/24*Math.PI*2;g.box(0,Math.cos(I)*1.6,Math.sin(I)*1.6,.14,.18,.12,J,I)}for(let M=0;M<4;M++)g.box(0,0,0,.14,2.9,.16,J,M*Math.PI/4);const v=new En(e.mats);for(let M=0;M<16;M++){const I=M/16*Math.PI*2;v.box(0,2.55*Math.cos(I),2.55*Math.sin(I),1,.5,.12,7361080,I),v.beam([0,0,0],[0,2.5*Math.cos(I),2.5*Math.sin(I)],.1)}const m=g.done();p.add(m);const h=v.done();h.position.set(i.x+1.3-c,0,0),p.add(h),p.position.set(c,d,f),m.children[0].onBeforeRender=()=>{p.rotation.x=I0()*.55},t.add(p),e.cyl((c+i.x)/2,d,f,.2,.2,i.x-c+.6,J,10,Math.PI/2);const w=zn(4.6,3.4,16764810,.5,"spokes",{angle:()=>p.rotation.x,spokes:16,sun:!0});w.position.set(s+.09,2.3,f+.3),w.rotation.y=Math.PI/2,t.add(w);const x=zn(2.6,1.6,16764810,.4,"spokes",{angle:()=>p.rotation.x,spokes:16,sun:!0});return x.rotation.x=-Math.PI/2,x.position.set(3,.02,f),t.add(x),e.box(i.x-.35,.5,-4.4,.5,1,.5,Cn,0,0,0,"stone"),e.beam([i.x-.35,.9,-4.4],[i.x-1.3,2,-4.2],.1),e.beam([i.x-1.3,2,-4.2],[i.x-.05,2.6,-4.6],.03,11902584),$t(t,n,{id:"mill:mark",place:n.id,inside:!0,name:Zt.mark,at:[i.x-.05,1.35,-.9],ry:-Math.PI/2},M=>{M.box(0,0,0,.9,.9,.02,10392192),M.add(new yt(.3,.025,4,22,Math.PI),.02,.01,.02,15129803,0,0,Math.PI/2),M.add(new yt(.3,.025,4,22,Math.PI),-.02,-.03,.02,12563357,0,0,-Math.PI/2);for(let I=0;I<6;I++){const U=I/6*Math.PI*2+.3;M.box(Math.cos(U)*.15+(Math.cos(U)>0?.02:-.02),Math.sin(U)*.15,.02,.3,.02,.01,14208697,0,0,U)}M.box(0,0,.025,.02,.85,.01,4012597,0,0,.08)}),$t(t,n,{id:"mill:stone",place:n.id,inside:!0,name:Zt.stone,at:[i.x-.06,.32,-3.4],ry:-Math.PI/2,reach:2.4},M=>{M.box(0,0,0,.66,.4,.04,1907223),M.box(.02,-.01,.06,.58,.34,.12,11774097,0,.05,.03)}),cn(e,-.2,2.1,4.6),o}function jp(e,t,n,i){const o=Yt(e,i,{floor:10852996,floorType:"flags",wall:14997693,dado:10128504,beams:2,ceil:5915444,posts:2.8,win:{x:-3.2,y:2.6,w:1.5,h:1.2}});for(let s=-i.x+.5;s<i.x;s+=1)for(let l=-i.z+.5;l<i.z;l+=1)(Math.floor(s+10)+Math.floor(l+10))%2&&e.box(s,.005,l,.98,.012,.98,6248267);const a=4.3,r=3.2;e.box((a+i.x)/2,r,-1.6,i.x-a,.2,i.z*2-3.2,7229496,0,0,0,"wood");for(let s=-i.z+.4;s<2.3;s+=2)e.box(a,r/2,s,.24,r,.24,J);e.box(a,r+.95,-1.6,.1,.1,i.z*2-3.2,J);for(let s=-i.z+.4;s<2.3;s+=.3)e.box(a,r+.5,s,.06,.8,.06,Ut);for(let s=0;s<9;s++)e.box(3.7,.18+s*.36,4.7-s*.28,1,.1,.3,8018494);e.beam([3.2,1,4.9],[3.2,4.2,2.3],.08);for(const[s,l]of[[-4.2,10699050],[-1.8,3104614],[.6,12884562]])e.box(a-.05,r-.8,s,.03,1.4,.8,l);xn(e,5.6,-3.4,1.5,.8),e.box(5.5,1.1,-3.4,.45,.04,.6,15326400),e.cyl(5.9,1.12,-3.7,.05,.06,.1,2236962,8),Ii(e,6.1,1.08,-3.1),e.box(4.7,.48,-3.4,.45,.08,.45,8018494),e.box(4.5,.85,-3.4,.06,.8,.45,8018494),$t(t,n,{id:"hall:counter",place:n.id,inside:!0,name:Zt.counter,at:[-1.6,0,-1.3]},s=>{s.box(0,.55,0,6,1.1,.55,7229496),s.box(0,1.14,0,6.3,.08,.8,8675391);for(let l=0;l<8;l++)s.box(-2.6+l*.74,.55,.29,.5,.8,.03,5914672);s.cyl(1.9,1.27,0,.04,.12,.16,Je,10),s.box(-.6,1.21,-.05,.6,.06,.42,3428428),s.box(-.6,1.25,-.05,.56,.02,.4,15326400),s.beam([.3,1.2,.1],[.45,1.5,.2],.015,15721676)}),e.box(-1,.6,-2.3,.4,.08,.4,8018494);for(let s=0;s<4;s++)e.box(-3.4+s*.85,1.2,-i.z+.25,.8,2.4,.4,5914672);new gn,$t(t,n,{id:"hall:shelf",place:n.id,inside:!0,name:Zt.shelf,at:[-i.x+.28,0,1.5],ry:Math.PI/2},s=>Za(s,0,0,2.6,2.4,4)),e.box(-4.4,.5,i.z-.6,1.8,1,.55,8018494),e.box(-4.4,1.03,i.z-.6,2,.06,.7,8675391);for(let s=0;s<3;s++)e.add(new At(.16,.1,.09,12),-5+s*.5,1.1,i.z-.65,10189394);e.add(new $n(.2,1).scale(1.3,.7,1),-3.6,1.15,i.z-.6,11633737),e.cyl(-4.4,2.4,i.z-.07,.42,.42,.06,12884562,16,0,Math.PI/2),e.cyl(-4.4,2.4,i.z-.1,.24,.16,.06,3104614,12,0,Math.PI/2);for(const s of[1.4,2.8])pa(e,-1.2,s,3.4);e.add(new yt(.8,.04,6,20),0,i.h-1.6,.8,4012597,Math.PI/2);for(let s=0;s<6;s++)Ii(e,Math.cos(s)*.8,i.h-1.6,.8+Math.sin(s)*.8);return e.beam([0,i.h-1.6,.8],[0,i.h,.8],.03,4012597),e.cyl(-1.6,3.6,-i.z+.06,.62,.62,.08,12884562,18,0,Math.PI/2),e.cyl(-1.6,3.6,-i.z+.1,.36,.36,.06,10699050,18,0,Math.PI/2),o}function Ts(e,t,n){const i=-n.x,o=-3.4,a=(i+o)/2;xn(e,a,t,o-i-.5,.8);for(const l of[-1,1])e.box(a,.48,t+l*.95,o-i,.08,.45,7229496),e.box(a,.9,t+l*1.3,o-i,1.8,.1,5914672),e.box(a,1.82,t+l*1.3,o-i+.1,.08,.16,J);e.box(o,2.3,t,.05,.05,2.7,3814188);const r=new Xt(1.1,1.9,6,1),s=r.getAttribute("position");for(let l=0;l<s.count;l++)s.setZ(l,Math.sin(s.getX(l)*9)*.05);r.computeVertexNormals(),e.add(r,o,1.35,t-.85,8141355,0,Math.PI/2,0),Ii(e,a,1.08,t)}function Qp(e,t,n,i){const o=Yt(e,i,{floor:10123861,floorType:"floor",wall:14204562,beams:1.2,ceil:4864044,posts:2.2,win:{x:-1.2,y:1.8,w:1.25,h:1}});Ts(e,-3,i),Ts(e,2.9,i),xn(e,1,-1.2,1.5,1.1),$t(t,n,{id:"inn:stones",place:n.id,inside:!0,name:Zt.stones,at:[1,1.1,-1.2]},l=>l.box(0,0,0,.8,.03,.8,3878178));for(let l=0;l<5;l++)e.box(1,1.12,-1.52+l*.16,.66,.006,.012,14272416),e.box(.68+l*.16,1.12,-1.2,.012,.006,.66,14272416);for(let l=0;l<9;l++)e.add(new zt(.045,8,5).scale(1,.5,1),.68+l%5*.16,1.13,-1.52+Math.floor(l*1.7)%5*.16,l%2?1907481:15261900);for(const[l,c]of[[1,0],[1,-2.4],[-.3,-1.2],[2.3,-1.2]])e.cyl(l,.3,c,.2,.18,.6,7229496,8);e.box(i.x-.35,1,-2.2,.7,2,2,je,0,0,0,"stone"),e.box(i.x-.3,.55,-2.2,.62,.9,1.2,1906452),e.box(i.x-.45,.25,-2.2,.4,.22,.9,16747066,0,0,0,"light"),e.box(i.x-.4,2.1,-2.2,.9,.12,2.2,J),e.box(i.x-.35,2.8,-2.2,.6,1.4,1.2,je,0,0,0,"stone");const a=zn(1.6,1.2,16751178,.25,"patch");a.rotation.x=-Math.PI/2,a.position.set(i.x-1,.02,-2.2),t.add(a),e.box(i.x-1.2,.55,2.4,.6,1.1,2.6,7229496),e.box(i.x-1.2,1.12,2.4,.8,.06,2.8,8675391);for(let l=0;l<3;l++)tn(e,i.x-.45,1.4+l*.95);for(let l=0;l<6;l++)e.box(i.x-.06,2.2,1.2+l*.4,.1,.03,.03,4012597),e.cyl(i.x-.16,2.05,1.2+l*.4,.07,.06,.16,9071174,8);const r=3.9;e.box(r,1.15,-i.z+.06,1.1,2.2,.08,4862756),e.box(r,2.35,-i.z+.07,1.4,.18,.14,J);for(const l of[-1,1])e.box(r+l*.62,1.2,-i.z+.07,.14,2.4,.14,J);e.box(r,.025,-i.z+.06,1.05,.035,.09,16760944,0,0,0,"light");const s=zn(1.4,1.1,16756832,.35,"patch");s.rotation.x=-Math.PI/2,s.position.set(r,.015,-i.z+.5),t.add(s),$t(t,n,{id:"inn:board",place:n.id,inside:!0,name:Zt.estates,at:[-2.4,1.75,i.z-.08],ry:Math.PI},C0),cn(e,-1.6,2.75,-2.2),cn(e,-4.6,2.7,0);for(let l=0;l<8;l++)e.box(2+l*.01,.18+l*.4,4.2-l*.02,1.1,.1,.4,8018494,0,0,0);return o}function Jp(e,t){const n=t.group,i=_0(e.id),o=e1[e.id];if(!o)return null;const a=o(t,n,e,i);if(a){const r=new pt(new Xt(a.w,a.h),new oa({visible:!1}));$t(n,e,{id:"room:window",place:e.id,inside:!0,name:Zt.window,at:[a.x,a.y,(a.z??-i.z)+.14]},r)}return a}const e1={mortuary:Kp,mill:Zp,hall:jp,inn:Qp,keeper:$p,...Yp};function t1(e,t,n){Ap(e,t)||Cp(e,t,n)}const As=[16765066,16760184,16172158,16769188,15771752];function ys(e,t,n,i){const o=Math.abs(t)>43;e.cyl(t,i*.34,n,.08,i*.046,i*.68,6705986,7);for(let a=0;a<(o?5:12);a++){const r=a*2.39,s=i*(.12+se()*.23),l=t+Math.cos(r)*s,c=n+Math.sin(r)*s,d=i*(.57+se()*.35);e.beam([t,i*.36,n],[l,d,c],o?.09:.12,6705986);for(let f=0;f<(o?3:7);f++){const u=i*(.3+se()*.23);e.add(new Xt(u,u),l+(se()-.5)*.8,d+i*.035+(se()-.5)*.7,c+(se()-.5)*.8,As[Math.floor(se()*As.length)],(se()-.5)*1.8,se()*Math.PI,(se()-.5)*.7,"foliage")}}}function n1(e,t,n){const i=new oa({map:A0(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=Ko(Ln.map(a=>{const r=new Xt(19,22);return r.rotateX(-Math.PI/2),r.translate(a.x+.6,.029,a.z+1),r}));t.add(new pt(o,i));for(const a of Ln)t1(e,a,t);for(let a=0;a<16;a++){const r=a%2?-1:1,s=r*(71+a*5%7),l=-80+Math.floor(a/2)*19+a*7%5;Pp(e,s,l,-r,a)}for(let a=0;a<15;a++){const r=-87+a*12;e.box(r,3,-90,12,6,2.5,ln);for(let s=0;s<5;s++)e.box(r-5+s*2.4,6.45,-90,1.3,1,2.6,ln)}_p(e,t),xp(t),yp(t);for(const a of[-3,44,-58]){for(let r=0;r<22;r++)e.box(-41+r*.55,.26+Math.sin(r/21*Math.PI)*.32,a,.54,.33,5.2,8547148);for(const r of[-1,1]){e.beam([-41,1.3,a+r*2.4],[-29,1.3,a+r*2.4],.15);for(let s=0;s<5;s++)e.box(-41+s*3,.84,a+r*2.4,.18,1.6,.18,J)}}for(let a=0;a<6;a++){const r=a<3?-8:7,s=-12+a%3*10;e.box(r,.86,s,3.8,.18,2,8873536);for(const l of[-1,1])for(const c of[-1,1])e.box(r+l*1.82,1.55,s+c*.88,.12,3,.12,J);for(let l=0;l<7;l++)e.box(r-1.72+l*.57,3.1,s,.59,.09,2.8,l%2?11969665:[7889747,9525824,6519665][a%3],.09);for(let l=0;l<8;l++)e.cyl(r-1.45+l*.42,1.12,s,.13,.17,.28,[10714675,9922114,8210488][l%3],8)}for(let a=0;a<12;a++){const r=-68+a*11,s=a%2?6.2:-6.2;e.beam([s,0,r],[s,4.2,r],.17),e.beam([s,4,r],[s+.8,4,r],.14),cn(e,s+.7,3.5,r)}for(let a=0;a<100;a++){const r=(se()>.5?1:-1)*(55+se()*45),s=-93+se()*168;ys(e,r,s,3+se()*4)}for(let a=0;a<23;a++){const r=-31+se()*11,s=-82+se()*11;e.box(r,.53,s,.48,.97,.22,ln,0,se()*.4),e.cyl(r,1.04,s,.25,.25,.22,ln,8,Math.PI/2,Math.PI/2)}for(const[a,r,s]of[[-5.8,58,5.1],[9,52,6],[-8,31,5.8],[11,8,4.7],[-19,-10,6],[9,-44,5.3],[-34,-70,5.7],[29,60,4.8],[-18,56,4.3]])ys(e,a,r,s);for(let a=0;a<165;a++){const r=se()*55-22,s=se()*135-69;Math.abs(r)<4&&se()>.22||e.add(new Ya(.039+se()*.061,5),r,.022,s,[12618827,8546621,11497529][a%3],-Math.PI/2,0,se()*6)}for(const a of[54,33,-26]){xn(e,-5.3,a,1.85,.86);for(let s=0;s<3;s++)e.cyl(-5.3-.6+s*.49,1.21,a,.17,.22,.35,9989189,10);tn(e,-5.3+1.5,a+.4),e.box(-5.3,.26,a+1.8,2.4,.51,.46,Ut)}}function i1(e,t){const n=new En(t);sc();const i=Jp(e,n);return i?{k:n,win:{...i,z:-_0(e.id).z+.015}}:{k:a1(e,n),win:{x:0,y:2.4,w:2.05,h:1.88,z:-4.731}}}function a1(e,t){for(let o=0;o<15;o++)t.box(-4.75+o*.68,-.08,0,.66,.15,10,9005643);for(const o of[-1,1]){t.box(o*5,2.2,0,.25,4.4,10,e.colour),t.box(0,2.2,o*5,10,4.4,.25,e.colour);for(let a=-4;a<=4;a+=2)t.box(o*4.82,2.2,a,.24,4.4,.18,Ut),t.box(a,2.2,o*4.82,.18,4.4,.24,Ut)}t.box(0,4.48,0,10,.2,10,J);for(let o=-4;o<=4;o+=2)t.box(o,4.25,0,.27,.31,10,J);xn(t,0,-2.6,3.5,1.4),xn(t,2.9,.8,1.7,.8),t.box(0,2.4,-4.8,2.2,2,.1,12433056,0,0,0,"light");for(const o of[-1,0,1])t.box(o,2.4,-4.7,.12,2.1,.12,Ut);if(t.box(0,2.4,-4.69,2.15,.12,.1,Ut),t.box(-3.1,.55,-1,1.7,.16,.58,Ut),t.box(-3.1,.27,-1,.85,.53,.35,J),cn(t,-1.5,1.55,-2.7),tn(t,3.8,3.5),tn(t,3.8,2.4),t.box(0,1.43,4.78,1.65,2.8,.17,Ut),e.kind==="cloth"||e.kind==="bath")t.box(-2.6,1.77,-2.8,.075,2.85,3.1,11971208),t.cyl(.55,1.2,-2.65,.43,.26,.23,10853497,14);else if(["desk","keys","weights"].includes(e.kind)){for(let o=0;o<6;o++)t.box(-.8+o*.27,1.12+o%2*.04,-2.6,.54,.065,.72,o%2?13943190:9136709,0,o*.16);t.cyl(.96,1.23,-2.8,.12,.15,.3,4341297,9)}else if(e.kind==="wheel"||e.kind==="barrels")for(let o=0;o<4;o++)tn(t,-3.9,-3+o*1.3),t.cyl(.6,1.16,-2.5,.4,.4,.12,ln,16);else for(let o=0;o<9;o++){const a=.22+o%3*.1;t.cyl(-1.25+o*.31,1.1+a/2,-2.55,.105,.17,a,[8413499,10252360,5467746][o%3],9)}if(e.kind==="oven"){t.add(new zt(1.15,14,9,0,Math.PI*2,0,Math.PI/2),-2.55,1.08,-3.3,9859405),t.box(-2.55,.61,-3.3,2.45,1.2,2.3,ln),t.box(-2.55,.89,-2.14,.95,.61,.09,5849906);for(let o=0;o<4;o++){const a=new $n(.26,1);a.scale(1.19,.71,.9),t.add(a,-.9+o*.63,1.25,-2.5,11633737)}}if(e.kind==="bell"){t.cyl(-2.8,2.23,-2,.2,.65,.75,9797967,14),t.box(-2.8,2.85,-2,2.1,.2,.24,J);for(const o of[-1,1])t.box(-2.8+o*.86,1.36,-2,.2,2.72,.2,J);t.cyl(-1.6,2.1,-2,.03,.03,2.35,9335117,7)}if(e.kind==="jars")for(let o=0;o<3;o++){t.box(3.9,1.3+o*.76,-2,1.4,.12,4.1,J);for(let a=0;a<6;a++)t.cyl(3.73,1.59+o*.76,-3.45+a*.54,.125,.195,.45,[7831126,9926468,7693133][(a+o)%3],10),t.cyl(3.73,1.84+o*.76,-3.45+a*.54,.1,.11,.08,11639918,8)}if(e.kind==="bath"&&(t.cyl(-2.7,.58,1.2,1.08,.88,1.12,9005643,16),t.cyl(-2.7,1.15,1.2,.95,.95,.02,6850430,16),t.box(-1.2,1.2,1.1,.09,2.4,3.6,12825751)),e.kind==="weights"){t.box(0,1.94,-2.6,.1,1.64,.1,Je),t.box(0,2.65,-2.6,2.05,.07,.07,Je);for(const o of[-1,1])t.beam([o*.94,2.65,-2.6],[o*.94-.29,1.82,-2.6],.027,Je),t.beam([o*.94,2.65,-2.6],[o*.94+.29,1.82,-2.6],.027,Je),t.cyl(o*.94,1.8,-2.6,.33,.13,.09,Je,12)}if(e.kind==="keys")for(let o=0;o<7;o++){const a=new yt(.09,.025,5,10);t.add(a,-1.7+o*.44,2.05,-4.76,Je),t.box(-1.7+o*.44,1.88,-4.74,.043,.19,.035,Je),t.box(-1.66+o*.44,1.8,-4.74,.1,.04,.034,Je)}if(e.id==="weaver"){t.box(-2.6,1.24,-1.6,2.45,.12,2.4,J);for(let o=0;o<20;o++)t.beam([-3.65+o*.11,1.39,-.52],[-3.65+o*.11,2.43,-2.65],.03,o%3?7506567:11770486);t.box(-2.6,2.48,-2.65,2.65,.17,.18,Ut)}if(e.id==="carver"||e.id==="cooper"){for(let o=0;o<6;o++)t.box(-3.3,1.26,-3.55+o*.27,.17,2.7,.13,9005643,.08,o*.09,.24);for(let o=0;o<4;o++)t.box(-.92+o*.36,1.18,-2.7,.075,.09,.65,8225137)}if((e.id==="lodgings"||e.id==="widow"||e.id==="inn")&&(t.box(-3,.5,1.5,1.64,.8,2.93,J),t.box(-3,1,1.5,1.6,.25,2.82,11509375),t.box(-3,1.15,2.45,1.45,.21,.56,12958884),t.box(-3,1.16,.93,1.65,.12,1.67,7759962)),e.id==="mortuary"){t.box(.3,.85,-.2,1.1,.15,2.6,J);const o=new zt(1,14,9);o.scale(.45,.27,1.15),t.add(o,.3,1,-.2,12630173)}return t}const o1=An;function Rs(e){return lc(e.id)}const sn=Math.PI/180,Cs=(e,t)=>.55*Math.sin(e*.11*sn*57+t)+.3*Math.sin(e*.27*sn*57+t*2.3)+.15*Math.sin(e*.61*sn*57+t*4.1);function vo(e){const[t,n]=e.span??[-180,180],i=e.start??0,o=[],a=[],r=[],s=e.lonSeg+1,l=e.repeat??4;for(let d=0;d<=e.rows;d++){const f=d/e.rows;for(let u=0;u<s;u++){const p=t+(n-t)*u/e.lonSeg,g=e.edge(p),v=i+(g-i)*f,m=e.radius(p,v),h=v*sn,w=p*sn;o.push(e.centre.x+Math.sin(h)*Math.sin(w)*m*e.size.x,e.centre.y+Math.cos(h)*m*e.size.y,e.centre.z+Math.sin(h)*Math.cos(w)*m*e.size.z),a.push(u/e.lonSeg*l*((n-t)/360),1-v/g)}}for(let d=0;d<e.rows;d++)for(let f=0;f<e.lonSeg;f++){const u=d*s+f,p=u+s;r.push(u,p,u+1,u+1,p,p+1)}const c=new Bt;return c.setAttribute("position",new ct(o,3)),c.setAttribute("uv",new ct(a,2)),c.setIndex(r),c.computeVertexNormals(),c}function r1(e,t,n){const i=n.fine?1:.4;return{edge:r=>{const s=Math.abs(r),l=n.fringe?66:e==="short"||e==="crop"?54:58,c=e==="crop"||n.close?80:n.curly?92:86,d=e==="crop"?104:e==="short"?112:n.long?128:n.close?118:n.curly?114:118,f=n.close?8:n.curly?12:n.long?16:2;let u=s<40?l+(c-l)*mi((s-18)/22):s<100?c+f*mi((s-60)/40):c+f+(d-c-f)*mi((s-100)/60);return u+=i*(s<30?2:5)*Cs(r*3.1,t),n.curly&&(u+=i*5*Math.abs(Math.sin(r*6*sn+t))),u},radius:(r,s)=>{const l=Math.max(0,-Math.cos(r*sn)),c=Math.abs(Math.sin(r*sn)),d=1-mi((s-20)/70),f=(e==="crop"?1.035:1.05)+.05*d+.075*l*Math.sin(s*sn)-.025*c*mi((s-55)/30)*(1-l);if(!n.curly)return f+.006*Cs(r*5+s*3,t);const u=Math.abs(Math.sin(r*7*sn+t)*Math.sin(s*9*sn+t*.7));return f+.03+.03*c+.07*u*(.6+.4*mi((s-40)/50))+.02*mi((s-60)/40)}}}function mi(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function s1(e,t){const n=new zt(1,e,t),i=n.getAttribute("uv");for(let o=0;o<i.count;o++)i.setY(o,.35+.5*i.getY(o));return n}function Ps(e,t,n,i,o){const a=[],r=new li,s=new Ne(0,1,0),l=new cc(e,n,t);for(let g=0;g<i;g++){const v=(g+.5)/i,m=l.getPoint(v),h=l.getTangent(v).normalize(),w=o*(1-.45*v),x=l.getLength()/i*.78,M=g%2?1:-1,I=s1(5,4);I.scale(w*.9,x,w*.75),I.rotateZ(M*.45),r.setFromUnitVectors(s,h),I.applyQuaternion(r);const U=new Ne().crossVectors(h,new Ne(0,0,1)).normalize();I.translate(m.x+U.x*M*w*.25,m.y+U.y*M*w*.25,m.z),a.push(I)}const c=l.getPoint(1),d=l.getTangent(1).normalize();r.setFromUnitVectors(s,d);const f=new At(o*.5,o*.5,o*.5,6,1,!0);f.applyQuaternion(r),f.translate(c.x,c.y,c.z);const u=new Pi(o*.55,o*2.2,6,1,!0);u.rotateX(Math.PI),u.applyQuaternion(r),u.translate(c.x+d.x*o,c.y+d.y*o,c.z+d.z*o);const p=u.getAttribute("uv");for(let g=0;g<p.count;g++)p.setY(g,.1+.6*p.getY(g));return a.push(u),{pieces:a,tie:f}}function l1(e,t,n,i){const o=new yt(t,t*.55,n?5:3,n?11:6),a=o.getAttribute("uv");for(let f=0;f<a.count;f++)a.setXY(f,a.getY(f),.2+.6*a.getX(f));const r=o.getAttribute("position"),s=new Ne;for(let f=0;f<r.count;f++){s.fromBufferAttribute(r,f);const u=Math.atan2(s.y,s.x);r.setZ(f,s.z+t*.18*Math.sin(u*2))}o.computeVertexNormals();const l=new zt(t*.7,n?6:4,3,0,Math.PI*2,0,Math.PI/2),c=l.getAttribute("uv");for(let f=0;f<c.count;f++)c.setY(f,.3+.5*c.getY(f));l.rotateX(Math.PI/2);const d=new Nt().compose(e,new li().setFromEuler(i),new Ne(1,1,1));return o.applyMatrix4(d),l.applyMatrix4(d),[o,l]}function c1(e,t,n,i,o){const a=[],r=[],s=[],l=o?4:2,c=o?3:1;for(let f=0;f<=c;f++){const u=f/c;for(let p=0;p<=l;p++){const g=p/l,v=n*(62+34*g),m=70+u*i,h=1.07+.03*Math.sin(g*Math.PI)-.02*u,w=m*sn,x=v*sn;a.push(e.x+Math.sin(w)*Math.sin(x)*h*t.x,e.y+Math.cos(w)*h*t.y,e.z+Math.sin(w)*Math.cos(x)*h*t.z),r.push(g,.75-.75*u)}}for(let f=0;f<c;f++)for(let u=0;u<l;u++){const p=f*(l+1)+u,g=p+l+1;n>0?s.push(p,g,p+1,p+1,g,g+1):s.push(p,p+1,g,p+1,g+1,g)}const d=new Bt;return d.setAttribute("position",new ct(a,3)),d.setAttribute("uv",new ct(r,2)),d.setIndex(s),d.computeVertexNormals(),d}const Is=new Map,jn=(e,t,n=1)=>{const i=o=>Math.max(0,Math.min(255,Math.round(o*t)));return`rgba(${i(e>>16&255)},${i(e>>8&255)},${i(e&255)},${n})`};function f1(e,t,n){const i=e+":"+t+":"+n%5,o=Is.get(i);if(o)return o;const a=128,r=128,s=document.createElement("canvas");s.width=a,s.height=r;const l=s.getContext("2d");let c=n*9301+49297;const d=()=>(c=(c*9301+49297)%233280)/233280,f=(e>>16&255)>180&&(e>>8&255)>170,u=l.createLinearGradient(0,0,0,r);if(u.addColorStop(0,jn(e,.7)),u.addColorStop(.2,jn(e,.92)),u.addColorStop(.7,jn(e,.9)),u.addColorStop(.84,jn(e,.78)),u.addColorStop(.86,jn(e,.78,0)),l.fillStyle=u,l.fillRect(0,0,a,r),l.lineCap="round",t){for(let g=0;g<340;g++){const v=d()*a,m=d()*r*.9,h=2+3.5*d(),w=.7+.5*d();l.strokeStyle=jn(e,w,.75),l.lineWidth=1+1.2*d(),l.beginPath(),l.arc(v,m,h,d()*6,d()*6+3.6),l.stroke()}for(let g=0;g<a;g+=7)l.fillStyle=jn(e,.85+.2*d()),l.beginPath(),l.arc(g+3,r*(.84+.06*d()),3.5+2*d(),0,Math.PI*2),l.fill()}else for(let g=0;g<260;g++){const v=d()*a,m=r*(.84+.15*d()),h=.5+.5*Math.sin(v/a*Math.PI*6+n),w=.78+.22*d()+(f?.12:.28)*h*d(),x=(d()-.5)*6;if(l.strokeStyle=jn(e,w,.55+.35*d()),l.lineWidth=.8+1.4*d(),l.beginPath(),l.moveTo(v,0),l.quadraticCurveTo(v+x,m*.5,v+x*.4,m),l.stroke(),v<4||v>a-4){const M=v<4?a:-a;l.beginPath(),l.moveTo(v+M,0),l.quadraticCurveTo(v+M+x,m*.5,v+M+x*.4,m),l.stroke()}}const p=new fi(s);return p.wrapS=Pn,p.wrapT=Wo,p.colorSpace=_n,p.anisotropy=4,Is.set(i,p),p}function d1(e,t,n,i){const o=[],a=[],r=[],s=i?8:4,l=i?3:1,c=s+1;for(let f=0;f<=l;f++){const u=f/l;for(let p=0;p<c;p++){const g=105+150*p/s,v=g*sn,m=(n(g)-10)*sn,h=1.1,w=Math.sin(m)*Math.sin(v)*h*t.x,x=Math.cos(m)*h*t.y,M=Math.sin(m)*Math.cos(v)*h*t.z,I=1+.35*u,U=f===l?.025*Math.sin(g*.9):0;o.push(e.x+w*I,e.y+x-(.27+U)*u,e.z+M*I-.02*u),a.push(p/s*1.7,.55-.5*u)}}for(let f=0;f<l;f++)for(let u=0;u<s;u++){const p=f*c+u,g=p+c;r.push(p,p+1,g,p+1,g+1,g)}const d=new Bt;return d.setAttribute("position",new ct(o,3)),d.setAttribute("uv",new ct(a,2)),d.setIndex(r),d.computeVertexNormals(),d}const xt=(e,t,n)=>{const i=(a,r)=>a>>r&255,o=a=>Math.round(i(e,a)*(1-n)+i(t,a)*n);return o(16)<<16|o(8)<<8|o(0)},D0={river:1521728,slate:4354155,tile:11289898,ochre:14915142,flame:16110228},Un=6181446,{river:gi,slate:Ki,tile:Qn,ochre:Li,flame:vi}=D0,Kn={river:xt(gi,Un,.15),ink:xt(gi,Un,.5),charcoal:xt(gi,3025704,.6),slate:xt(Ki,Un,.15),sage:xt(Ki,vi,.33),teal:xt(Ki,gi,.45),moss:xt(xt(Ki,Li,.42),Un,.35),tile:xt(Qn,Un,.12),brick:xt(Qn,Un,.38),madder:xt(Qn,gi,.28),wine:xt(Qn,gi,.52),rust:xt(Qn,Li,.38),ochre:xt(Li,Un,.22),mustard:xt(Li,Un,.42),amber:xt(Li,Qn,.25),flame:xt(vi,Li,.18),linen:xt(vi,12168600,.48),oat:xt(vi,Ki,.28),peach:xt(vi,Qn,.32),umber:xt(Un,Qn,.22),dun:xt(Un,vi,.38),ash:xt(gi,vi,.42),leather:7031346},B=Kn,nt=[14857623,14132099,13012331,11893337,15319971,10907470],it={black:2827553,brown:5126699,chestnut:7226409,blond:13212242,red:11686698,grey:10130827,white:14472907,ashen:8221800},un={brown:4863014,grey:6122094,blue:5205894,green:5991237},at=e=>({gap:18,eye:1,brow:0,browW:1,lines:.1,freckles:0,beard:"none",cheeks:.25,mouth:1,smile:0,iris:un.brown,round:0,...e}),ot=e=>({tall:1,wide:1,stoop:0,...e}),Us=[ot({body:{mass:.3},sex:"f",age:2,skin:nt[1],hair:it.brown,hairStyle:"short",headwear:"coif",hat:B.linen,garment:"dress",main:B.brick,second:B.linen,legs:B.brick,prop:"linen",work:"fold",tall:1.02,face:at({gap:17,brow:-.35,browW:1.1,lines:.65,cheeks:.15,mouth:.9,smile:-.3,iris:un.grey})}),ot({apron:B.dun,body:{mass:.7,belly:.5},sex:"f",age:2,skin:nt[1],hair:it.grey,hairStyle:"braid",headwear:"kerchief",hat:B.charcoal,garment:"dress",main:B.umber,second:B.leather,sleeve:B.linen,rolled:!0,legs:B.umber,dust:!0,prop:"sack",work:"scoop",wide:1.12,face:at({gap:19,brow:-.1,browW:1.2,lines:.55,cheeks:.35,smile:.2,round:.4,iris:un.grey})}),ot({body:{mass:0},sex:"m",age:0,skin:nt[0],hair:it.blond,hairStyle:"curly",headwear:"bare",hat:B.madder,garment:"coat",main:xt(B.umber,B.ash,.55),second:B.brick,hem:.28,cowl:!0,legs:B.ink,prop:"ledger",cuffs:!0,work:"write",tall:1.04,wide:.94,face:at({gap:17,brow:.35,lines:.05,beard:"stubble",cheeks:.2,mouth:.9,smile:-.15,iris:un.blue})}),ot({skirt:B.teal,body:{mass:1.5,belly:1,bust:.9},sex:"f",age:3,skin:nt[4],hair:it.white,hairStyle:"curly",headwear:"kerchief",hat:xt(D0.ochre,8018464,.48),garment:"dress",main:B.umber,second:B.linen,apron:B.linen,legs:B.umber,prop:"jug",work:"wipe",rolled:!0,puff:!0,undersleeve:B.linen,neckline:B.linen,petticoat:B.mustard,bow:!0,pouch:Kn.leather,headScale:1.13,neckDrop:.03,hem:.19,tall:.9,wide:1.18,face:at({gap:19,eye:.85,brow:.2,lines:.6,cheeks:.85,mouth:1.1,smile:.8,round:1})}),ot({body:{mass:.1},sex:"m",age:3,skin:nt[2],hair:it.white,hairStyle:"short",headwear:"hood",hat:B.moss,garment:"coat",main:B.moss,second:B.umber,legs:B.umber,prop:"lantern",work:"lamp",tall:.98,wide:.92,stoop:.6,face:at({gap:18,eye:.9,brow:.25,lines:.95,beard:"full",cheeks:.3,smile:.35,iris:un.grey})}),ot({body:{mass:.15},sex:"f",age:0,skin:nt[4],hair:it.red,hairStyle:"curly",headwear:"bare",hat:B.teal,garment:"cloak",main:B.teal,second:B.leather,under:B.umber,skirt:B.ink,apron:B.mustard,sleeve:B.linen,hem:.2,cloakHem:.28,cowl:!0,legs:B.umber,prop:"satchel",rolled:!0,undersleeve:B.linen,wraps:B.oat,cuffs:!0,work:"carry",face:at({gap:18,brow:.1,lines:0,freckles:1,cheeks:.35,smile:.7,iris:un.green})}),ot({body:{mass:.25},sex:"f",age:1,skin:nt[0],hair:it.chestnut,hairStyle:"bun",headwear:"cap",hat:B.linen,garment:"dress",main:B.sage,second:B.leather,apron:B.linen,legs:B.sage,prop:"mortar",work:"grind",tall:1.03,wide:.92,face:at({gap:16,eye:1.05,brow:.05,lines:.15,cheeks:.15,mouth:.85,iris:un.green})}),ot({body:{mass:.3},sex:"f",age:1,skin:nt[2],hair:it.brown,hairStyle:"long",headwear:"kerchief",hat:B.peach,garment:"dress",main:B.slate,second:B.leather,apron:B.oat,rolled:!0,legs:B.slate,prop:"bucket",work:"scrub",wide:1.06,face:at({gap:19,brow:.1,lines:.2,cheeks:.55,smile:.3,round:.3})}),ot({body:{mass:1.1,belly:.6,shoulders:1.18},sex:"m",age:2,skin:nt[3],hair:it.brown,hairStyle:"short",headwear:"cap",hat:B.umber,garment:"tunic",main:B.brick,second:B.leather,apron:B.leather,rolled:!0,legs:B.umber,prop:"hoop",undersleeve:B.linen,breeches:!0,wraps:B.linen,work:"hammer",tall:.97,wide:1.18,face:at({gap:19,brow:-.2,browW:1.4,lines:.5,beard:"moustache",cheeks:.4,mouth:1.1,round:.3})}),ot({body:{mass:.4},sex:"f",age:1,skin:nt[1],hair:it.chestnut,hairStyle:"bun",headwear:"kerchief",hat:B.linen,garment:"dress",main:B.amber,second:B.leather,apron:B.linen,rolled:!0,legs:B.amber,dust:!0,prop:"peel",work:"peel",wide:1.08,face:at({gap:18,brow:.15,lines:.2,cheeks:.6,smile:.4,round:.4})}),ot({body:{mass:.05},sex:"f",age:0,skin:nt[0],hair:it.brown,hairStyle:"braid",braidBack:!0,headwear:"kerchief",hat:B.linen,garment:"dress",main:B.river,second:B.leather,apron:B.sage,legs:B.river,prop:"shuttle",rolled:!0,undersleeve:B.linen,neckline:B.linen,lacing:B.leather,bow:!0,pouch:B.leather,work:"weave",tall:.98,wide:.9,face:at({gap:17,eye:1.1,brow:.2,lines:0,cheeks:.3,mouth:.85,iris:un.blue})}),ot({body:{mass:.9,belly:.7},sex:"m",age:2,skin:nt[2],hair:it.brown,hairStyle:"short",headwear:"cap",hat:B.charcoal,garment:"coat",main:B.umber,second:B.leather,legs:B.ink,prop:"loaves",work:"give",tall:1.04,wide:1.06,face:at({gap:18,brow:-.05,lines:.4,beard:"full",cheeks:.25})}),ot({body:{mass:-.25},sex:"m",age:1,skin:nt[4],hair:it.black,hairStyle:"short",headwear:"cap",hat:B.ink,garment:"coat",main:B.charcoal,second:B.ink,legs:B.ink,prop:"board",work:"write",tall:1.05,wide:.86,face:at({gap:16,eye:.9,brow:.3,lines:.2,cheeks:.1,mouth:.8,smile:.1,iris:un.grey})}),ot({body:{mass:.5},sex:"f",age:2,skin:nt[3],hair:it.black,hairStyle:"bun",headwear:"coif",hat:B.oat,garment:"coat",main:B.slate,second:B.ochre,legs:B.ink,prop:"scales",work:"weigh",tall:1.02,face:at({gap:17,brow:-.25,lines:.4,cheeks:.2,mouth:.9,smile:-.1})}),ot({body:{mass:.35},sex:"f",age:2,skin:nt[0],hair:it.ashen,hairStyle:"bun",headwear:"kerchief",hat:B.sage,garment:"cloak",main:B.wine,under:B.teal,cloakHem:.16,edging:B.mustard,cowl:!0,second:B.leather,apron:B.oat,legs:B.wine,prop:"tape",sleeve:B.linen,neckline:B.linen,lacing:B.leather,petticoat:B.mustard,work:"sew",tall:.96,wide:.95,face:at({gap:17,eye:.95,brow:.3,lines:.5,cheeks:.3,smile:.15,iris:un.blue})}),ot({body:{mass:.7,shoulders:1.12},sex:"m",age:2,skin:nt[3],hair:it.ashen,hairStyle:"long",headwear:"cap",hat:B.ink,garment:"tunic",main:B.river,second:B.leather,legs:B.umber,rolled:!0,prop:"pole",work:"pole",tall:1.06,wide:1.05,face:at({gap:19,brow:-.1,browW:1.3,lines:.6,beard:"full",cheeks:.45})}),ot({body:{mass:.9,shoulders:1.16,belly:.4},sex:"m",age:1,skin:nt[2],hair:it.chestnut,hairStyle:"crop",headwear:"bare",hat:B.ochre,garment:"tunic",main:B.ochre,second:B.leather,apron:B.leather,rolled:!0,legs:B.umber,prop:"saw",work:"saw",tall:1.03,wide:1.1,face:at({gap:18,brow:0,browW:1.2,lines:.15,beard:"stubble",cheeks:.3})}),ot({body:{mass:.25},sex:"f",age:2,skin:nt[1],hair:it.grey,hairStyle:"short",headwear:"hood",hat:B.river,garment:"cloak",main:B.river,second:B.ochre,under:B.slate,legs:B.ink,prop:"keys",work:"keys",tall:1.04,face:at({gap:18,brow:-.3,lines:.45,cheeks:.35,smile:-.1,iris:un.grey})}),ot({body:{mass:.6,belly:.4},sex:"f",age:3,skin:nt[4],hair:it.white,hairStyle:"bun",headwear:"cap",hat:B.linen,garment:"dress",main:B.madder,second:B.leather,apron:B.oat,legs:B.madder,prop:"broom",work:"sweep",tall:.94,face:at({gap:17,eye:.85,brow:-.2,lines:.85,cheeks:.4,mouth:.8,smile:-.2})}),ot({body:{mass:.15},sex:"m",age:1,skin:nt[1],hair:it.chestnut,hairStyle:"long",headwear:"cap",hat:B.tile,garment:"tunic",main:B.peach,second:B.tile,legs:B.umber,prop:"fiddle",work:"fiddle",wide:.92,face:at({gap:18,brow:.3,lines:.15,beard:"moustache",cheeks:.35,smile:.5})}),ot({body:{mass:.25},sex:"f",age:1,skin:nt[2],hair:it.brown,hairStyle:"curly",headwear:"kerchief",hat:B.tile,garment:"dress",main:B.oat,second:B.leather,apron:B.teal,legs:B.oat,prop:"bolt",puff:!0,rolled:!0,undersleeve:B.linen,petticoat:B.mustard,bow:!0,pouch:B.leather,work:"show",face:at({gap:18,eye:1.05,brow:.1,lines:.1,cheeks:.45,smile:.4})}),ot({body:{mass:1.2,belly:.9},sex:"m",age:2,skin:nt[3],hair:it.brown,hairStyle:"short",headwear:"cap",hat:B.tile,garment:"coat",main:B.umber,second:B.mustard,legs:B.ink,prop:"whip",work:"whip",wide:1.08,face:at({gap:19,brow:-.15,lines:.45,beard:"stubble",cheeks:.5})}),ot({body:{mass:.35},sex:"f",age:1,skin:nt[1],hair:it.black,hairStyle:"bun",headwear:"kerchief",hat:B.flame,garment:"dress",main:B.rust,second:B.leather,apron:B.flame,legs:B.rust,prop:"candles",work:"dip",tall:.99,face:at({gap:17,eye:1.05,brow:.05,lines:.15,cheeks:.4,smile:.25})}),ot({body:{mass:.25},sex:"m",age:0,skin:nt[0],hair:it.brown,hairStyle:"curly",headwear:"bare",hat:B.sage,garment:"tunic",main:B.sage,second:B.leather,legs:B.umber,prop:"rope",rolled:!0,undersleeve:B.linen,lacing:B.leather,breeches:!0,wraps:B.linen,cuffs:!0,pouch:B.leather,work:"twist",tall:1.05,wide:.95,face:at({gap:18,brow:.15,lines:0,cheeks:.35,smile:.2,iris:un.blue})}),ot({body:{mass:.35},sex:"f",age:2,skin:nt[0],hair:it.chestnut,hairStyle:"bun",headwear:"cap",hat:B.charcoal,garment:"coat",main:B.river,second:B.flame,legs:B.ink,prop:"scroll",work:"write",tall:.98,wide:.95,face:at({gap:17,brow:.25,lines:.35,cheeks:.25,mouth:.9})}),ot({body:{mass:.5},sex:"m",age:2,skin:nt[2],hair:it.black,hairStyle:"short",headwear:"hood",hat:B.charcoal,garment:"tunic",main:B.ink,second:B.leather,legs:B.umber,rolled:!0,prop:"spade",work:"dig",tall:1.07,wide:1.08,face:at({gap:18,brow:-.25,browW:1.3,lines:.5,beard:"stubble",cheeks:.2,smile:-.2})}),ot({body:{mass:.7,belly:.4},sex:"f",age:1,skin:nt[3],hair:it.chestnut,hairStyle:"long",headwear:"kerchief",hat:B.slate,garment:"dress",main:B.oat,second:B.leather,apron:B.ash,rolled:!0,legs:B.oat,prop:"laundry",work:"wring",wide:1.03,face:at({gap:19,brow:0,lines:.2,cheeks:.55,smile:.3})}),ot({body:{mass:-.2},sex:"m",age:0,skin:nt[1],hair:it.red,hairStyle:"short",headwear:"cap",hat:B.rust,garment:"tunic",main:B.mustard,second:B.leather,legs:B.umber,prop:"staves",work:"carry",tall:.88,wide:.88,face:at({gap:18,eye:1.15,brow:.2,lines:0,freckles:.5,cheeks:.4,smile:.3})}),ot({body:{mass:.15},sex:"f",age:0,skin:nt[1],hair:it.chestnut,hairStyle:"braid",headwear:"kerchief",hat:B.amber,garment:"dress",main:B.sage,second:B.leather,apron:B.oat,legs:B.sage,prop:"herbs",work:"scoop",tall:.97,wide:.92,face:at({gap:18,eye:1.1,brow:.15,lines:0,freckles:.3,cheeks:.45,smile:.35,iris:un.green})}),ot({body:{mass:1.1,belly:.8},sex:"m",age:2,skin:nt[4],hair:it.ashen,hairStyle:"short",headwear:"cap",hat:B.charcoal,garment:"coat",main:B.madder,second:B.ochre,legs:B.umber,prop:"staff",work:"tap",tall:1.07,wide:1.04,face:at({gap:17,brow:-.4,browW:1.2,lines:.45,beard:"moustache",cheeks:.3,smile:-.25})}),ot({body:{mass:.6},sex:"f",age:1,skin:nt[3],hair:it.black,hairStyle:"crop",headwear:"bare",hat:B.charcoal,garment:"tunic",main:B.charcoal,second:B.rust,apron:B.leather,rolled:!0,legs:B.umber,prop:"bell",work:"tap",tall:1.01,wide:1.04,face:at({gap:18,brow:-.05,lines:.15,cheeks:.3,smile:.1})}),ot({body:{mass:.05},sex:"m",age:3,skin:nt[0],hair:it.white,hairStyle:"bald",headwear:"bare",hat:B.ash,cowl:!0,garment:"cloak",main:xt(B.charcoal,B.ash,.35),second:B.leather,under:B.wine,cloakHem:.14,edging:B.leather,cuffs:!0,legs:B.umber,prop:"book",work:"read",tall:.97,wide:.9,stoop:.45,face:at({gap:17,eye:.85,brow:.35,lines:.9,cheeks:.25,mouth:.9,smile:.15,beard:"full",iris:un.grey})})],ca=110,On=10,fa=170,Ds=256,Ns=192,yn=e=>"#"+e.toString(16).padStart(6,"0");function rt(e,t){const n=i=>Math.max(0,Math.min(255,Math.round(t>0?i+(255-i)*t:i*(1+t))));return n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)}function St(e,t){return"rgba("+(e>>16&255)+","+(e>>8&255)+","+(e&255)+","+t.toFixed(3)+")"}function zi(e,t,n){const i=o=>Math.round((e>>o&255)*(1-n)+(t>>o&255)*n);return i(16)<<16|i(8)<<8|i(0)}function u1(e,t,n,i,o){const a=e.canvas.width,r=e.canvas.height,s=a/(2*ca),l=r/(fa-On),c=O=>(.5+O/(2*ca))*a,d=O=>(O-On)/(fa-On)*r,f=t.face,u={...f,gap:f.gap+5},p=t.skin,g=t.age/3;let v=977+n*7919;const m=()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296),h=(O,K,A,T,P,$=0)=>{e.fillStyle=P,e.beginPath(),e.ellipse(c(O),d(K),A*s,T*l,$,0,Math.PI*2),e.fill()},w=(O,K,A,T,P,$=1)=>{e.save(),e.translate(c(O),d(K)),e.scale(1,$);const oe=e.createRadialGradient(0,0,0,0,0,A*s);oe.addColorStop(0,St(T,P)),oe.addColorStop(1,St(T,0)),e.fillStyle=oe,e.fillRect(-A*s,-A*s,2*A*s,2*A*s),e.restore()},x=(O,K,A,T=!0)=>{if(e.strokeStyle=K,e.lineWidth=A*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(c(O[0][0]),d(O[0][1])),T&&O.length===3)e.quadraticCurveTo(c(O[1][0]),d(O[1][1]),c(O[2][0]),d(O[2][1]));else for(const P of O.slice(1))e.lineTo(c(P[0]),d(P[1]));e.stroke()};e.fillStyle=yn(p),e.fillRect(0,0,a,r);const M=e.createLinearGradient(0,0,a,0);M.addColorStop(0,St(rt(p,-.35),.8)),M.addColorStop(.28,St(rt(p,-.08),.25)),M.addColorStop(.5,St(rt(p,.06),.18)),M.addColorStop(.72,St(rt(p,-.1),.3)),M.addColorStop(1,St(rt(p,-.38),.85)),e.fillStyle=M,e.fillRect(0,0,a,r);const I=e.createLinearGradient(0,d(132),0,d(170));I.addColorStop(0,St(rt(p,-.2),0)),I.addColorStop(.55,St(rt(p,-.25),.55)),I.addColorStop(1,St(rt(p,-.35),.9)),e.fillStyle=I,e.fillRect(0,d(132),a,r-d(132)),w(0,70,30,rt(p,.14),.35,.8);for(let O=0;O<90;O++){const K=(m()-.5)*200,A=30+m()*130;w(K,A,4+m()*9,m()>.5?rt(p,.12):zi(p,11557450,.4),.08+m()*.06)}const U=zi(p,12603466,.55);for(const O of[-1,1])w(O*30,114,13+u.round*4,U,.18+u.cheeks*.45,.85),u.round>.2&&w(O*30,104,9,rt(p,.12),.25*u.round);w(0,110.5,6,rt(p,-.25),.3,.5),x([[5,92],[6.5,101],[5.5,107]],St(rt(p,-.28),.22),2.6),x([[-1,92],[-1.5,100],[0,105]],St(rt(p,.2),.3),2.2),h(-3,109.2,1.6,.9,St(rt(p,-.45),.45)),h(3,109.2,1.6,.9,St(rt(p,-.45),.5)),w(0,133,7,rt(p,-.25),.3,.6),w(0,140,9,rt(p,.1),.25,.7);for(const O of[-1,1])w(O*u.gap,89,15*u.eye,rt(p,-.25),.4+g*.15,.7);const F=t.hair,N=yn(rt(F,-.3)),S=["hood","coif","kerchief"].includes(t.headwear);if(t.headwear==="hood"||t.headwear==="coif")for(const O of[-1,1])w(O*60,66,14,rt(p,-.2),.35);else if(t.hairStyle==="bald"){e.fillStyle=St(rt(p,-.12),.5),e.fillRect(0,0,a,d(40));for(const O of[-1,1])e.fillStyle=N,e.beginPath(),e.moveTo(c(O*110),d(70)),e.quadraticCurveTo(c(O*82),d(72),c(O*74),d(88)),e.quadraticCurveTo(c(O*72),d(100),c(O*80),d(112)),e.lineTo(c(O*110),d(120)),e.fill()}else{const O=t.hairStyle==="crop"?52:S?62:50,K=t.hairStyle==="curly"?6:2;e.fillStyle=N,e.beginPath(),e.moveTo(0,0),e.lineTo(0,d(130)),e.lineTo(c(-92),d(124)),e.quadraticCurveTo(c(-78),d(100),c(-74),d(80)),e.quadraticCurveTo(c(-58),d(O+10),c(-30),d(O+K)),e.quadraticCurveTo(c(0),d(O-4),c(30),d(O+K)),e.quadraticCurveTo(c(58),d(O+10),c(74),d(80)),e.quadraticCurveTo(c(78),d(100),c(92),d(124)),e.lineTo(a,d(130)),e.lineTo(a,0),e.fill();for(let A=0;A<70;A++){const T=(m()-.5)*220,P=On+m()*(O-On+4);x([[T,P],[T+(m()-.5)*10,P+6+m()*8]],St(m()>.5?rt(F,.25):rt(F,-.3),.5),.9,!1)}if(t.hairStyle==="curly")for(let A=0;A<16;A++){const T=(m()-.5)*120;h(T,O+3+m()*5,4+m()*3,3.5,N)}}for(const O of[-1,1])w(O*84,98,8,rt(p,-.3),.3);const D=St(rt(p,-.42),.18+u.lines*.35);if(u.lines>.3)for(let O=0;O<3;O++)x([[-18,68+O*4],[0,66.5+O*4-u.brow*2],[18,68+O*4]],D,.7);for(const O of[-1,1])if(x([[O*11,106],[O*19,116],[O*(16+u.mouth*4),128]],St(rt(p,-.35),.12+u.lines*.3+u.smile*.08),1.1),u.lines>.25){for(let K=-1;K<=1;K++)x([[O*(u.gap+11),90+K*2.5],[O*(u.gap+17),89+K*4]],D,.55,!1);x([[O*(u.gap-7),97],[O*u.gap,100],[O*(u.gap+7),97]],D,.6)}for(let O=0;O<u.freckles*70;O++){const K=(m()-.5)*70,A=95+m()*22-Math.abs(K)*.05;h(K,A,.55+m()*.5,.5,St(9062954,.4+m()*.3))}const V=t.hair;if(u.beard==="stubble"||u.beard==="full"){const O=u.beard==="full"?260:220;for(let K=0;K<O;K++){const A=(m()-.5)*140,T=112+m()*52;Math.abs(A)>70-(T-112)*.2||Math.abs(A)<11&&T>117&&T<128||h(A,T,u.beard==="full"?2.4:1.3,u.beard==="full"?3:1.4,St(V,u.beard==="full"?.55:.2))}}(u.beard==="full"||u.beard==="moustache")&&(e.fillStyle=St(V,.92),e.beginPath(),e.moveTo(c(0),d(113)),e.quadraticCurveTo(c(-10),d(112),c(-14*u.mouth),d(124)),e.quadraticCurveTo(c(-8),d(118),c(0),d(118.5)),e.quadraticCurveTo(c(8),d(118),c(14*u.mouth),d(124)),e.quadraticCurveTo(c(10),d(112),c(0),d(113)),e.fill());const Y=14*u.mouth,Z=121.5,k=zi(p,10107956,.45),q=3808538,te=u.smile*2.2;if(o===0)e.fillStyle=St(k,.75),e.beginPath(),e.moveTo(c(-Y),d(Z-te)),e.quadraticCurveTo(c(0),d(Z-2.2),c(Y),d(Z-te)),e.quadraticCurveTo(c(0),d(Z+3.6+te*.3),c(-Y),d(Z-te)),e.fill(),x([[-Y,Z-te],[0,Z+.6+te*.6],[Y,Z-te]],St(q,.75),.9);else{const O=o===1?2.6:5,K=o===1?Y*.9:Y*.62;h(0,Z+O*.3,K+1.2,O+1.4,St(k,.8)),h(0,Z+O*.3,K,O,yn(q)),o===1&&h(0,Z-O*.35,K*.7,O*.35,"#d9cbbb")}w(0,Z+5,4,rt(k,.1),.3,.6);const X=rt(p,-.12),pe=yn(zi(t.hair,2365974,.6)),G=10*u.eye*(1-g*.1),ee=4.1*u.eye*(1-g*.12);for(const O of[-1,1]){const K=O*u.gap,A=90;if(i===2){h(K,A,G+.6,ee+.6,yn(X)),x([[K-G,A],[K,A+ee*.75],[K+G,A]],pe,1.5);continue}e.save(),e.beginPath(),e.moveTo(c(K-G),d(A)),e.quadraticCurveTo(c(K),d(A-ee*1.6),c(K+G),d(A)),e.quadraticCurveTo(c(K),d(A+ee*1.3),c(K-G),d(A)),e.closePath(),e.fillStyle="#e9e0d2",e.fill(),e.clip(),h(K+O*.4,A+.2,ee*1,ee*1.1,yn(u.iris)),h(K+O*.4,A+.2,ee*.48,ee*.52,"#1a1412"),h(K+O*.4-.8,A-.9,.7,.7,"rgba(255,250,240,.85)"),i===1&&h(K,A-ee*1.1,G+1,ee*1.4,yn(X)),e.fillStyle="rgba(40,25,20,.25)",e.fillRect(c(K-G),d(A-ee*2),G*2*s,ee*1.4*l),e.restore();const T=i===1?A-ee*.2:A-ee*1.6;x([[K-G-.5,A+.3],[K,T],[K+G+.5,A-.2]],pe,1.8),x([[K-G*.8,A-ee*1.2],[K,A-ee*2.3],[K+G*.9,A-ee*1.3]],St(rt(p,-.4),.35),.6)}const ae=yn(zi(t.hair,2760728,t.hair>11534336?.45:.2));for(const O of[-1,1]){const K=O*(u.gap-10.5),A=O*(u.gap+12),T=79;x([[K,T-u.brow*3],[O*(u.gap+1),T-2.6+u.brow*.5],[A,T+.6+u.brow*1.5]],ae,3.2*u.browW)}}const Ea={EYE_Y:.36,MOUTH_Y:.7,EYE_X:.173},_o=new Map,$i=new Map;function h1(e,t){if(typeof Image>"u")return null;const n=_o.get(e);if(n!==void 0)return n;const i=$i.get(e);if(i)return i.push(t),null;$i.set(e,[t]);const o=new Image;return o.onload=()=>{_o.set(e,o);for(const a of $i.get(e)??[])a();$i.delete(e)},o.onerror=()=>{_o.set(e,null),$i.delete(e)},o.src="/art/faces/face-"+e+".webp",null}const Ls=new Map,Os=new Map,Fs=new Map;function p1(e,t,n,i,o,a){const r=e.canvas.width,s=e.canvas.height,l=k=>(.5+k/(2*ca))*r,c=k=>(k-On)/(fa-On)*s,d=(121.5-90)/(Ea.MOUTH_Y-Ea.EYE_Y),f=90-Ea.EYE_Y*d,u=f+d,p=(t.face.gap+5)/(2*Ea.EYE_X),g=l(-p),v=l(p)-g,m=c(f),h=c(u)-m,w=i+":"+r;let x=Ls.get(w);if(!x){x=document.createElement("canvas"),x.width=Math.ceil(v),x.height=Math.ceil(h);const k=x.getContext("2d");k.drawImage(n,0,0,x.width,x.height),k.globalCompositeOperation="destination-in";const q=k.createLinearGradient(0,0,x.width,0);q.addColorStop(0,"rgba(0,0,0,0)"),q.addColorStop(.12,"rgba(0,0,0,1)"),q.addColorStop(.88,"rgba(0,0,0,1)"),q.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=q,k.fillRect(0,0,x.width,x.height);const te=k.createLinearGradient(0,0,0,x.height);te.addColorStop(.86,"rgba(0,0,0,1)"),te.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=te,k.fillRect(0,0,x.width,x.height),Ls.set(w,x);const X=document.createElement("canvas");X.width=X.height=1;const pe=X.getContext("2d");pe.drawImage(n,0,0,n.width,n.height*.04,0,0,1,1);const[G,ee,ae]=pe.getImageData(0,0,1,1).data;Os.set(i,`rgb(${G},${ee},${ae})`),pe.clearRect(0,0,1,1),pe.drawImage(n,n.width*.06,n.height*.45,n.width*.08,n.height*.2,0,0,1,1);const[O,K,A]=pe.getImageData(0,0,1,1).data;Fs.set(i,[O,K,A])}const M=Fs.get(i);if(M){const k=g+v/2,q=m+h*.55,te=v*.85,X=h*.75;e.save(),e.translate(k,q),e.scale(1,X/te);const pe=e.createRadialGradient(0,0,0,0,0,te),G=M.join(",");pe.addColorStop(0,`rgba(${G},1)`),pe.addColorStop(.62,`rgba(${G},0.95)`),pe.addColorStop(1,`rgba(${G},0)`),e.fillStyle=pe,e.fillRect(-te,-te,2*te,2*te),e.restore()}const I=["bare","cap","hat"].includes(t.headwear)&&t.hairStyle!=="bald",U=yn(rt(t.hair,-.12)),F=I?U:Os.get(i);if(F&&m>0&&(e.fillStyle=F,e.fillRect(g+v*.06,0,v*.88,m+1)),e.drawImage(x,g,m,v,h),I){const k=e.createLinearGradient(0,m,0,m+h*.13);k.addColorStop(0,U),k.addColorStop(1,U+"00"),e.fillStyle=k,e.fillRect(g+v*.06,m,v*.88,h*.13)}const N=r/(2*ca),S=s/(fa-On),E=yn(rt(t.skin,-.1)),D=yn(zi(t.hair,2365974,.6)),V=t.face.gap+5,Y=10*t.face.eye,Z=4.4*t.face.eye;if(o)for(const k of[-1,1]){const q=k*V,te=o===2?1:.55;e.fillStyle=E,e.beginPath(),e.ellipse(l(q),c(90-Z*(1-te)),(Y+1)*N,Z*te*1.3*S,0,0,Math.PI*2),e.fill(),e.strokeStyle=D,e.lineWidth=1.5*N,e.beginPath(),e.moveTo(l(q-Y),c(90+(o===2?0:-Z*.3))),e.quadraticCurveTo(l(q),c(90+Z*(o===2?.7:.1)),l(q+Y),c(90+(o===2?0:-Z*.3))),e.stroke()}if(a){const k=a===1?2.4:4.6,q=14*t.face.mouth*(a===1?.8:.55);e.fillStyle="#3a1d1a",e.beginPath(),e.ellipse(l(0),c(121.5+k*.35),q*N,k*S,0,0,Math.PI*2),e.fill()}}function Et(e,t,n={}){const i=n.round??2,o=n.phiStart??0,a=n.phiLen??Math.PI*2,r=a>=Math.PI*2-1e-6,s=r?t:t+1,l=[],c=[],d=2/i;e.forEach(([p,g,v,m,h],w)=>{const x=e.length>1?w/(e.length-1):0;for(let M=0;M<s;M++){const I=o+a*M/t,U=Math.sin(I),F=Math.cos(I),N=n.wobble?n.wobble(I,x):1;l.push(p+Math.sign(U)*Math.abs(U)**d*m*N,g,v+Math.sign(F)*Math.abs(F)**d*h*N)}});for(let p=0;p<e.length-1;p++)for(let g=0;g<t;g++){const v=p*s+g,m=p*s+(g+1)%s,h=(p+1)*s+g,w=(p+1)*s+(g+1)%s;c.push(v,h,m,m,h,w)}const f=(p,g)=>{const[v,m,h]=e[p],w=l.length/3;l.push(v,m,h);for(let x=0;x<t;x++){const M=p*s+x,I=p*s+(x+1)%s;g?c.push(w,I,M):c.push(w,M,I)}};n.capTop&&f(0,e[0][1]<e[e.length-1][1]),n.capBottom&&f(e.length-1,e[0][1]>e[e.length-1][1]);const u=new Bt;if(u.setAttribute("position",new ct(l,3)),u.setIndex(c),e.length>1&&e[0][1]<e[1][1]){const p=u.index.array;for(let g=0;g<p.length;g+=3)[p[g+1],p[g+2]]=[p[g+2],p[g+1]]}return u.computeVertexNormals(),u}const ki=1.1;function ja(e){const t=e.sex==="f",n=e.body?.mass??(e.wide-1)*3.5+.3,i=e.age>=2?.15*(e.age-1):0;return{mass:n,belly:e.body?.belly??Math.max(0,n*.6+i),bust:e.body?.bust??(t?.5+Math.max(0,n)*.3:0),shoulders:e.body?.shoulders??(t?.9:1.04)*(1+n*.06),hips:e.body?.hips??(t?1.08:.96)*(1+n*.08)}}function Qa(e){const t=ja(e);return{sx:(.168*t.shoulders+.02*t.mass)*ki,lx:(.082*t.hips+.012*t.mass)*ki,shoulderY:1.4,elbowY:1.105,wristY:.86,hipY:.93,kneeY:.5,ankleY:.085}}function Wn(e,t=0){const n=ja(e),i=e.sex==="f",o=ki*(1+.22*n.mass),a=ki*(1+.32*n.mass),r=.168*n.hips*o,s=(i?.128:.142)*o*(1+.12*n.belly),l=(i?.152:.165)*n.shoulders*o,c=.175*n.shoulders*o,d=n.belly*.085,f=n.bust*.03;return[[.9,r*.97,.112*a,-.005],[.97,r,.112*a,0],[1.04,s,.098*a+d*.7,d*.4],[1.12,s*1.04+d*.2,.1*a+d,d*.6],[1.2,l*.97,.106*a+d*.5+f*.6,d*.25+f*.5],[1.27,l,.112*a+f,f*.9],[1.335,c,.104*a,0],[1.375,c*.93,.094*a,-.006],[1.405,c*.78,.082*a,-.01],[1.43,c*.56,.07*a,-.012],[1.452,.078,.058,-.008],[1.465,.055,.05,-.004]].map(([p,g,v,m])=>[0,p,m,g+t,v+t])}function Bs(e,t,n=0,i=0){const o=ja(e),a=Qa(e),r=ki*(1+.24*o.mass),s=t*a.sx;return[[s-t*.006,a.shoulderY-.035,-.004,.05,.052],[s+t*.004,a.shoulderY-.06,0,.05,.052],[s+t*.006,1.24,.004,.046,.047],[s+t*.006,a.elbowY+.02,.006,.039,.04],[s+t*.004,a.elbowY-.03,.01,.038,.039],[s+t*.002,.99,.014,.036,.034],[s,a.wristY+.015,.018,.027+i,.023+i]].map(([c,d,f,u,p])=>[c,d,f,u*r+n,p*r+n])}function m1(e,t,n=0){const i=ja(e),o=Qa(e),a=ki*(1+.26*i.mass),r=t*o.lx;return[[r+t*.004,o.hipY+.02,0,.082,.086],[r,.8,.004,.074,.076],[r-t*.002,.62,.008,.06,.062],[r-t*.004,o.kneeY+.02,.012,.049,.052],[r-t*.004,.4,.006,.052,.058],[r-t*.003,.28,0,.043,.046],[r-t*.002,.16,-.004,.034,.036],[r,o.ankleY+.03,-.004,.032,.034]].map(([l,c,d,f,u])=>[l,c,d,f*a+n,u*a+n])}function Hn(e,t){if(t<=1||e.length<2)return e;const n=[],i=e.length,o=a=>e[Math.max(0,Math.min(i-1,a))];for(let a=0;a<i-1;a++){const r=o(a-1),s=o(a),l=o(a+1),c=o(a+2);for(let d=0;d<t;d++){const f=d/t,u=f*f,p=u*f;n.push(s.map((g,v)=>.5*(2*s[v]+(-r[v]+l[v])*f+(2*r[v]-5*s[v]+4*l[v]-c[v])*u+(-r[v]+3*s[v]-3*l[v]+c[v])*p)))}}return n.push(e[i-1]),n}function Da(e){return e.filter((t,n)=>n%2===0||n===e.length-1)}const qt=0,Fe=1,Ke=2,Ga=3,da=4,Ha=5,ua=6,kn=7,Si=8,Xn=9,Ti=10,R=(e,t,n)=>new Ne(e,t,n),Bn=e=>Math.max(0,Math.min(1,e)),Sn=e=>{const t=Bn(e);return t*t*(3-2*t)},jt=.126,ht=1.63,zs=1.455,It=R(.86,1.13,.96),Mt=e=>()=>[[e],[1]],Yn=(e,t,n,i)=>o=>{const a=Sn((o.y-n)/(i-n));return[[e,t],[1-a,a]]};class Gs{pos=[];uvs=[];nor=[];col=[];idx=[];si=[];sw=[];seed;hair;dust;lod=1;constructor(t,n=!1){this.seed=t,this.dust=n}rnd(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}add(t,n,i,o={}){if(o.m&&t.applyMatrix4(o.m),this.lod===3){t.computeBoundingBox();const f=t.boundingBox.getSize(new Ne);if(Math.max(f.x,f.y,f.z)<.07){t.dispose();return}}const a=o.uv?t.getAttribute("uv"):void 0,r=t.getAttribute("position"),s=t.getAttribute("normal"),l=this.pos.length/3,c=new He(n),d=new Ne;for(let f=0;f<r.count;f++){d.fromBufferAttribute(r,f),this.pos.push(d.x,d.y,d.z),a?this.uvs.push(a.getX(f),a.getY(f)):this.uvs.push(Math.atan2(d.x,d.z)*.32,d.y*1.25),this.nor.push(s.getX(f),s.getY(f),s.getZ(f));const u=Bn((d.y-.05)/1.45),p=(o.flat??.7+.36*u)*(1+.03*Math.sin(d.x*41+d.y*23+d.z*37)),g=o.folds?1-o.folds*(.5+.5*Math.cos(Math.atan2(d.x,d.z)*7+.6+d.y*2)):1,v=o.flat===void 0?u-.5:0;let m=c.r*p*g*(1+.07*v),h=c.g*p*g,w=c.b*p*g*(1-.09*v);(o.dust??this.dust)&&this.rnd()<.12&&(m=m*.8+.16,h=h*.8+.15,w=w*.8+.13),this.col.push(m,h,w);const[x,M]=i(d),I=M.map((F,N)=>[F,x[N]]).sort((F,N)=>N[0]-F[0]).slice(0,4),U=I.reduce((F,N)=>F+N[0],0)||1;for(let F=0;F<4;F++)this.si.push(I[F]?.[1]??0),this.sw.push((I[F]?.[0]??0)/U)}if(t.index)for(const f of t.index.array)this.idx.push(l+f);else for(let f=0;f<r.count;f++)this.idx.push(l+f);t.dispose()}build(){const t=new Bt;return t.setAttribute("position",new ct(this.pos,3)),t.setAttribute("normal",new ct(this.nor,3)),t.setAttribute("uv",new ct(this.uvs,2)),t.setAttribute("color",new ct(this.col,3)),t.setAttribute("skinIndex",new u0(this.si,4)),t.setAttribute("skinWeight",new ct(this.sw,4)),t.setIndex(this.idx),t}get triangles(){return this.idx.length/3}}function ft(e,t,n,i,o){const a=e.distanceTo(t),r=new At(i,n,a,o,1,!0),s=t.clone().sub(e).normalize(),l=new li().setFromUnitVectors(R(0,1,0),s);return r.applyMatrix4(new Nt().compose(e.clone().add(t).multiplyScalar(.5),l,R(1,1,1))),r}function N0(e,t,n=4,i=R(0,0,1),o=0,a=0){const r=new M0(e),s=(e.length-1)*Math.max(1,n),l=o?o*4:1,c=[],d=[],f=new Ne,u=new Ne,p=new Ne;for(let v=0;v<=s;v++){const m=v/s,h=r.getPoint(m);r.getTangent(m,f),u.crossVectors(f,i).normalize(),p.crossVectors(u,f).normalize();const w=t*(.9+.15*m)/2;for(let x=0;x<=l;x++){const M=x/l,I=o?a*Math.sin(M*o*Math.PI*2+m*1.3)*(.3+.7*m):0;c.push(h.x+u.x*w*(2*M-1)+p.x*I,h.y+u.y*w*(2*M-1)+p.y*I,h.z+u.z*w*(2*M-1)+p.z*I)}if(v<s)for(let x=0;x<l;x++){const M=v*(l+1)+x,I=M+l+1;d.push(M,I,M+1,M+1,I,I+1)}}const g=new Bt;return g.setAttribute("position",new ct(c,3)),g.setIndex(d),g.computeVertexNormals(),g}function ut(e,t,n=8,i=6,o){const a=new zt(1,n,i);return a.applyMatrix4(new Nt().compose(e,new li().setFromEuler(o??new ke),t)),a}function st(e,t,n){const i=new ra(t.x,t.y,t.z);return i.applyMatrix4(new Nt().compose(e,new li().setFromEuler(n??new ke),R(1,1,1))),i}function an(e,t,n=1,i=1,o=0,a=Math.PI*2){const r=new uc(e.map(([s,l])=>new en(s,l)),t,o,a);return r.scale(n,1,i),r}function on(e,t,n,i,o=12,a=Math.PI*2,r=R(1,1,1)){const s=new yt(t,n,4,o,a);return s.applyMatrix4(new Nt().compose(e,new li().setFromEuler(i),r)),s}function g1(e,t){const n=t===!0?1:t===!1?2:t,i=n<=1,o=n===0;let a=i?[-180,-120,-78,-50,-32,-19,-8,0,8,19,32,50,78,120,180]:n===3?[-180,-110,-50,-15,0,15,50,110,180]:[-180,-120,-70,-35,-12,0,12,35,70,120,180],r=i?[0,24,46,64,78,89,99,107,115,123,133,146,162,180]:n===3?[0,45,85,110,145,180]:[0,30,60,85,105,125,150,180];if(o){const v=(m,h)=>m.flatMap((w,x)=>x?Array.from({length:h},(M,I)=>m[x-1]+(w-m[x-1])*(I+1)/h):[w]);a=v(a,3),r=v(r,3)}const s=e.face,l=Bn((e.age-1)/2),c=[],d=[],f=[],u=(v,m)=>Math.exp(-((v/m)**2));for(const v of r)for(const m of a){const h=v*Math.PI/180,w=m*Math.PI/180,x=Math.abs(m);let M=1+.11*u(m,6)*u(v-104,7)+.045*u(m,6)*u(v-94,9)+.04*u(v-80,7)*u(m,38)-.03*u(x-s.gap-3,9)*u(v-90,7)+s.round*.06*u(x-32,15)*u(v-112,13)+.06*u(m,15)*u(v-150,11);if(o){const F=s.gap;M+=(.02+.035*s.cheeks)*u(x-38,14)*u(v-108,11)+.022*u(x-8,4)*u(v-106,4)+.012*u(m,5)*u(v-92,6)-.018*u(x-F,7)*u(v-94,4)+.01*u(x-F,8)*u(v-90,2.5)-(.006+.012*l)*u(x-17-3*s.round,3)*u(v-117,7)+.022*u(m,13)*u(v-122,3.5)-.012*u(m,12)*u(v-125.5,1.4)+.016*u(m,14)*u(v-137,6)-.008*u(m,10)*u(v-131,2.5)+.03*s.round*u(m,32)*u(v-152,8)}const I=1-(.17-s.round*.07)*Sn((v-100)/60)*u(m,90),U=Math.cos(w)<0?1+.07*-Math.cos(w)*Math.sin(h):1;c.push(Math.sin(h)*Math.sin(w)*M*jt*It.x*I,Math.cos(h)*M*jt*It.y+ht,Math.sin(h)*Math.cos(w)*M*jt*It.z*U),d.push(Bn(.5+m/(2*ca)),Bn(1-(v-On)/(fa-On)))}const p=a.length;for(let v=0;v<r.length-1;v++)for(let m=0;m<p-1;m++){const h=v*p+m;v>0&&f.push(h,h+p,h+1),v<r.length-2&&f.push(h+1,h+p,h+p+1)}const g=new Bt;return g.setAttribute("position",new ct(c,3)),g.setAttribute("uv",new ct(d,2)),g.setIndex(f),g.computeVertexNormals(),g}const Va={front:[-.2,-1.3,.04,.5],pole:[-.12,-1.15,.12,.12],down:[.02,-.12,.12,0],tuck:[-.1,-.9,.05,.35],lamp:[-.35,-.55,.1,0],hip:[.05,-1.55,.45,0],raise:[-.65,-.95,.05,.2],cradle:[-.22,-1.25,.02,.55],hug:[-.7,-.55,.05,1.6],steady:[-.35,-.8,.5,1.2],clasp:[.15,-1.65,.35,.5],rim:[.15,-1.4,.25,.4],waist:[.15,-1.3,.3,.7],rollLow:[.15,-1.4,.4,.5],rollHigh:[.15,-1.9,.5,.5]},L0={linen:["front","cradle"],ledger:["clasp","clasp"],jug:["hug","steady"],lantern:[void 0,"lamp"],mortar:["front","front"],bucket:[void 0,"down"],hoop:["rim","rim"],peel:[void 0,"pole"],shuttle:["waist","waist"],loaves:["front","cradle"],board:["front","front"],scales:[void 0,"raise"],tape:["waist","waist"],pole:[void 0,"pole"],saw:[void 0,"down"],keys:[void 0,"tuck"],broom:[void 0,"pole"],fiddle:["down","down"],bolt:["rollLow","rollHigh"],whip:[void 0,"pole"],candles:[void 0,"down"],scroll:[void 0,"front"],spade:[void 0,"pole"],laundry:["hip"],herbs:["front","cradle"],staff:[void 0,"pole"],bell:["down","down"],book:["clasp","clasp"],rope:["clasp","clasp"]},Jn=8017462,Na=5192232,_i=4868938,ti=11569733,xo=4141609,Hs=10849118,Mo=15129803;function v1(e,t,n){const i=n===!0?1:n===!1?2:n,o=i<=1,a=i===0,r=i===3,s=(G,ee,ae,O)=>[G,ee,ae,O][i],l=new Gs(t*131+(o?7:3),!1);l.lod=i,l.hair=new Gs(t*17+5,!1),l.hair.lod=i;const c=Wn(e,.008)[5][3]/.19,d=s(16,10,7,5),f=s(12,7,5,4),u=Qa(e),p=u.sx,g=e.sex==="f",v=e.garment,m=v==="cloak"?e.under??e.main:e.main,h=e.sleeve??m,w=.98,x=v==="coat"?e.hem??.3:v==="tunic"?.6:v==="dress"||v==="cloak"&&g&&!e.short?e.hem??.12:.6,M=x<.25,I=M?.3:v==="coat"?.27:.215,U=G=>{const ee=Sn((G.y-.98)/.16),ae=Math.abs(G.x),O=Sn((ae-.1)/.07)*Sn((G.y-1.27)/.1)*.45;return[[qt,Fe,G.x>0?Ga:Ha],[(1-ee)*(1-O),ee*(1-O),O]]},F=Wn(e,.008);l.add(Et(a?Hn(F,3):r?Da(F):F,s(32,12,8,5),{round:2.3-.15*Math.min(1,Math.max(0,e.body?.mass??0)),capTop:!0,wobble:a?(G,ee)=>1+.008*Math.sin(G*22)*(1-ee)**2:void 0}),m,U);const N=G=>{const ee=Bn((w-G.y)/(w-x)),ae=Bn(.5+G.x/.4),O=Bn(.5+G.z/.3),K=ee*(M?.45+.55*O:.85),A=M?Bn((ee-.5)/.4)*(.25+.75*O):0,T=K*(1-A);return[[qt,kn,Xn,Si,Ti],[1-K,T*ae,T*(1-ae),K*A*ae,K*A*(1-ae)]]},S=Wn(e,.008),E=S[1][3],D=S[1][4],V=(M?.12:v==="coat"?.06:.045)*(1+.25*Math.max(0,e.body?.mass??0)),Y=[],Z=s(16,5,5,2);for(let G=0;G<=Z;G++){const ee=G/Z,ae=w+.02+(x-w-.02)*ee,O=M?.3*ee**1.35+.7*(1-(1-ee)**2.2):ee**1.35;Y.push([0,ae,.006*ee,E+.004+V*O,D+.006+V*.8*O])}if(M){const[,,G,ee,ae]=S[2];Y.unshift([0,w+.07,G*.6,ee*.97,ae*.97])}const k=a?(G,ee)=>1+ee**.85*(.05*Math.sin(G*11+.6+.5*Math.sin(G*3))+.025*Math.sin(G*5+1.3)+.012*Math.sin(G*23+ee*3))+.012*(1-ee)**4*Math.sin(G*30):(G,ee)=>1+ee*(.055*Math.sin(G*9+.6)+.025*Math.sin(G*4+1.3)),q=e.skirt??m,te=Y[Y.length-1];if(l.add(Et(Y,s(72,16,10,7),{round:2.1,wobble:k}),q,N,{folds:a?.06:.12}),e.petticoat!==void 0&&!r){const[,G,ee,ae,O]=te;l.add(Et([[0,G+.04,ee,ae*.96,O*.96],[0,G-.01,ee,ae*1,O*1],[0,G-.035,ee,ae*1.03,O*1.03]],s(96,28,12,0),{wobble:(K,A)=>k(K,1)*(1+.025*A*Math.sin(K*34))}),e.petticoat,N,{folds:.05})}if(o){const[,G,ee,ae,O]=te;l.add(Et([[0,G+.001,ee,ae*.99,O*.99],[0,G+.05,ee,ae*.75,O*.75]],s(72,20,0,0),{wobble:K=>k(K,1)}),q,N,{flat:.5})}if(r||l.add(on(R(0,w+.015,0),.155,.013,new ke(Math.PI/2,0,0),d),e.garment==="dress"?e.second:Kn.leather,Mt(qt),{m:new Nt().makeScale((E+.004)/.155,1,(D+.006)/.155)}),v==="coat"&&(l.add(an([[.17,1.38],[.193,1.25],[.174,1.02],[.18,.9],[I*.83,.62],[I+.004,x]],2,c*1.03,.73,-.12,.24),e.second,N),l.add(on(R(0,1.43,-.005),.12,.035,new ke(Math.PI/2+.25,0,0),d),e.second,Mt(Fe),{m:new Nt().makeScale(c,1,.8)})),e.apron!==void 0){const G=v==="dress"?.2:.5,ee=v==="dress"?1.27:1.33,ae={phiStart:-.78,phiLen:1.56},O=Y.filter(([,A])=>A>=G-.001).map(([A,T,P,$,oe])=>[A,T,P,$+.01,oe+.012]);if(O[O.length-1][1]>G+.01){const[A,,T,P,$]=Y.find(([,oe])=>oe<G)??te;O.push([A,G,T,P+.01,$+.012])}if(l.add(Et(O,s(28,8,4,3),{...ae,wobble:(A,T)=>k(A,T*.6)}),e.apron,N,{folds:.08}),a){const A=O[O.length-1];l.add(Et([[A[0],A[1]+.035,A[2],A[3]+.004,A[4]+.005],[A[0],A[1]+.001,A[2],A[3]+.004,A[4]+.005]],28,{...ae,wobble:T=>k(T,.6)}),e.apron,N,{flat:.82})}const K=Wn(e,.016).filter(([,A])=>A>=.98&&A<=ee+.001);if(l.add(Et(a?Hn(K,2):K,s(12,6,3,2),{phiStart:-.62,phiLen:1.24}),e.apron,U),e.bow&&!r){const A=-(D+.02),T=w+.015,P=s(8,4,2,0);if(l.add(ut(R(0,T,A-.012),R(.032,.028,.02),s(10,6,4,4),s(6,4,3,3)),e.apron,Mt(qt)),i<=2)for(const $ of[-1,1])l.add(on(R($*.065,T+.012,A-.016),.06,.016,new ke(0,0,$*.3),s(16,8,5,0),Math.PI*2,R(1,.62,.4)),e.apron,Mt(qt)),l.add(N0([R($*.012,T-.01,A-.016),R($*.03,T-.13,A-.04),R($*.04,T-.3,A-.06),R($*.05,T-.46,A-.075)],.06,P),e.apron,N)}if(o)for(const A of[-1,1])l.add(ft(R(A*.075,ee,.1),R(A*.06,1.45,.02),.008,.008,3),e.apron,Mt(Fe))}if(e.lacing!==void 0&&i<=1){const G=Wn(e,.012).filter(([,K])=>K>=1.04&&K<=1.33),ee=K=>{const A=G.reduce((T,P)=>Math.abs(P[1]-K)<Math.abs(T[1]-K)?P:T);return A[2]+A[4]},ae=a?6:4,O=.024;for(let K=0;K<ae;K++){const A=1.06+K*.24/ae,T=1.06+(K+1)*.24/ae;for(const P of[-1,1])l.add(ft(R(P*O,A,ee(A)+.004),R(-P*O,T,ee(T)+.004),.0035,.0035,a?5:3),e.lacing,U)}}if(v==="cloak"){const G=e.cloakHem;if(G!==void 0){const ee=[],ae=s(14,7,5,3),O=K=>{const A=Y.reduce((T,P)=>Math.abs(P[1]-K)<Math.abs(T[1]-K)?P:T);return K<w+.05?[A[3],A[4]]:[0,0]};for(let K=0;K<=ae;K++){const A=K/ae,T=1.44+(G-1.44)*A,[P,$]=O(T),oe=.2+.1*Sn(A*3);ee.push([0,T,-.01,Math.max(oe*c+.06*A,P+.035),Math.max(oe*.85+.05*A,$+.035)])}if(l.add(Et(ee,s(56,20,10,5),{phiStart:Math.PI*.2,phiLen:Math.PI*1.6,wobble:(K,A)=>1+A*(.05*Math.sin(K*7+.4+.6*Math.sin(K*2))+(a?.02*Math.sin(K*17+A*2):0))}),e.main,K=>{const A=Sn((K.y-.95)/.35);return[[qt,Fe],[1-A,A]]},{folds:.12}),e.edging!==void 0&&i<=1)for(const K of[-1,1]){const A=K>0?Math.PI*.2:Math.PI*1.8;l.add(ft(R(Math.sin(A)*ee[1][3],ee[1][1],Math.cos(A)*ee[1][4]-.01),R(Math.sin(A)*ee[ae][3]*1.05,ee[ae][1],Math.cos(A)*ee[ae][4]*1.05-.01),.008,.01,4),e.edging,Yn(qt,Fe,.95,1.3))}}else l.add(an([[.2,1.42],[.235,1.3],[.27,1],[.3,.62]],s(24,10,6,5),c,.85,Math.PI*.55,Math.PI*.9),e.main,Yn(qt,Fe,.75,1.15),{folds:.22});e.cowl||l.add(an([[.08,1.48],[.2,1.42],[.25,1.3],[.27,1.16]],s(28,14,8,6),c,.82),e.main,Mt(Fe)),o&&l.add(ut(R(0,1.42,.16),R(.025,.025,.012)),ti,Mt(Fe))}if(e.cowl){const G=e.hoodColour??(v==="cloak"?e.main:e.hat);r||l.add(Et([[0,1.53,0,.075,.072],[0,1.5,-.005,.105,.1],[0,1.455,-.01,.14,.13]],s(32,14,8,6),{wobble:(O,K)=>1+.05*K*Math.sin(O*9)}),G,Yn(Fe,Ke,1.46,1.53),{flat:.9});const ee=Wn(e,.03).filter(([,O])=>O>=1.2).reverse(),ae=r?Da(ee):ee;l.add(Et([[0,1.47,-.01,.13,.12],...ae.map(([O,K,A,T,P])=>[O,K,A-.005,T*(1+.15*(1.45-K)),P])].concat([[0,1.13,-.01,ae[ae.length-1][3]*1.22,ae[ae.length-1][4]*1.15]]),s(48,18,10,6),{wobble:(O,K)=>1+K*K*(.07*Math.sin(O*8+.5)+(a?.02*Math.sin(O*19):0))}),G,Mt(Fe),{folds:.14}),r||l.add(Et([[0,1.56,-.13,.08,.04],[0,1.5,-.165,.12,.075],[0,1.42,-.19,.13,.08],[0,1.33,-.19,.1,.06],[0,1.26,-.175,.04,.025]],s(24,10,6,0),{capBottom:!0,phiStart:Math.PI*.5,phiLen:Math.PI,wobble:(O,K)=>1+.06*Math.sin(O*5+K*3)}),G,Mt(Fe),{folds:.2})}if(l.add(Et([[0,1.43,-.006,.056,.052],[0,1.5,0,.05,.048],[0,1.565,.006,.047,.046]],f+1),Ei(e),Yn(Fe,Ke,1.43,1.5)),e.neckline!==void 0&&i<=2){const G={phiStart:-1.15,phiLen:2.3},ee=Wn(e,.011).filter(([,O])=>O>=1.36),ae=Wn(e,.016).filter(([,O])=>O>=1.33&&O<=1.41);l.add(Et(a?Hn(ee,2):ee,s(20,10,6,0),G),Ei(e),U,{flat:.92}),l.add(Et([[0,1.385,ae[ae.length-1][2]+.004,ae[ae.length-1][3]+.004,ae[ae.length-1][4]+.01],[0,1.36,ae[0][2]+.006,ae[0][3]+.01,ae[0][4]+.016]],s(56,20,8,0),{...G,wobble:(O,K)=>1+.06*K*Math.sin(O*30)}),e.neckline,U,{flat:.98})}const X=s(14,7,5,4),pe=s(10,6,4,4);for(const G of[1,-1]){const ee=G>0?Ga:Ha,ae=G>0?da:ua,O=ce=>{const be=Sn((u.elbowY+.035-ce.y)/.07),$e=Sn((ce.y-(u.shoulderY-.03))/.06)*.35;return[[Fe,ee,ae],[$e,(1-be)*(1-$e),be*(1-$e)]]},K=Bs(e,G,.012,e.rolled?0:.006),A=e.rolled?Ei(e):h;r||l.add(ut(R(G*(u.sx-.006),u.shoulderY-.035,-.004),R(.062,.06,.064),s(12,6,6,0),s(8,4,4,0)),h,O);const T=K.slice(0,5),P=e.puff?(ce,be)=>1+.24*Math.sin(Math.PI*be)**1.6+(a?.03*Math.sin(ce*14+be*2)*Math.sin(Math.PI*be):0):void 0;l.add(Et(a?Hn(T,3):T,X,{round:e.puff?2:2.1,wobble:P}),h,O);const $=e.rolled?Bs(e,G,0).slice(4):K.slice(4);l.add(Et(a?Hn($,2):$,X,{round:2.1,capBottom:!0}),A,O);const oe=K[6][0];e.rolled&&e.undersleeve!==void 0&&!r?l.add(Et([[oe+G*.004,u.elbowY-0,.01,.05,.05],[oe+G*.004,u.elbowY-.04,.012,.062,.06],[oe+G*.003,u.elbowY-.085,.014,.055,.053],[oe+G*.002,u.elbowY-.11,.015,.04,.038]],s(28,10,6,0),{round:2.1,wobble:(ce,be)=>1+.06*Math.sin(ce*12+be*2)*Math.sin(Math.PI*be)}),e.undersleeve,O,{flat:.95}):e.rolled&&!r?l.add(on(R(oe,1.07,.01),.048,.015,new ke(Math.PI/2,0,0),f),h,Mt(ae)):o&&v==="coat"&&l.add(Et([[oe,.97,.016,.048,.046],[oe,u.wristY+.02,.018,.05,.048]],X),e.second,Mt(ae)),a?_1(l,e,R(oe-G*.004,u.wristY,.022),G,Mt(ae)):l.add(ut(R(oe-G*.004,u.wristY-.062,.022),R(.022,.06,.04),pe,s(0,5,5,3)),Ei(e),Mt(ae)),i===1&&l.add(ut(R(oe-G*.012,u.wristY-.04,.05),R(.012,.03,.013),5,3,new ke(.4,0,G*.3)),Ei(e),Mt(ae))}for(const G of[1,-1]){const ee=G>0?kn:Xn,ae=G>0?Si:Ti,O=G*u.lx,K=T=>{const P=Sn((u.kneeY+.04-T.y)/.08);return[[ee,ae],[1-P,P]]},A=m1(e,G,.006);if(l.add(Et(a&&!M?Hn(A,2):r?Da(A):A,M?r?4:5:a?14:f,{round:2.1}),e.legs,K),e.breeches&&!r){const T=A.filter(([,$])=>$>=u.kneeY-.09),P=T.length;l.add(Et(a?Hn(T,2):T,a?16:f+1,{round:2,wobble:($,oe)=>1+.32*Math.sin(Math.PI*Math.min(1,(1-oe)*1.05+.15))*Sn((1-oe)*3)*1+(a?.025*Math.sin($*9+oe*3):0)}),e.legs,K,{folds:.08})}if(e.wraps!==void 0&&i<=2){const T=A.filter(([,$])=>$<=u.kneeY-.04&&$>=.14).map(([$,oe,ce,be,$e])=>[$,oe,ce,be+.012,$e+.012]),P=a?Hn(T,5):o?Hn(T,2):T;l.add(Et(P,s(14,7,5,4),{round:2,wobble:o?($,oe)=>1+.06*Math.abs(Math.sin(oe*Math.PI*(a?7:4)+$*.16)):void 0}),e.wraps,K,{flat:.9})}l.add(Et([[O,.22,-.004,.045,.047],[O,.12,-.004,.042,.045],[O,.05,0,.045,.05]],M?r?4:a?12:6:f+1,{capTop:!1}),xo,Mt(ae),{flat:.82}),l.add(ut(R(O,.045,.05),R(.05+.008*Math.max(0,e.body?.mass??0),.048,.125),pe+2,s(9,5,5,3)),xo,Mt(ae),{flat:.8}),e.cuffs&&i<=2&&l.add(Et([[O,.27,-.004,.056,.058],[O,.215,-.004,.058,.06]],s(14,8,6,0),{wobble:a?T=>1+.04*Math.sin(T*5):void 0}),xo,Mt(ae),{flat:.9}),a&&l.add(ut(R(O,.012,.05),R(.054,.014,.13),14,4),Na,Mt(ae),{flat:.7})}if(e.pouch!==void 0&&!r){const G=w-.17,ee=Y.reduce((T,P)=>Math.abs(P[1]-G)<Math.abs(T[1]-G)?P:T),ae=.62,O=Math.sin(ae)*(ee[3]+.04),K=Math.cos(ae)*(ee[4]+.045),A=s(16,8,5,0);if(l.add(an([[0,-.1],[.055,-.093],[.075,-.05],[.066,0],[.03,.038],[.038,.055]],A,1,.62).translate(O,G,K),e.pouch,N,{flat:.85}),o&&(l.add(ft(R(O-.01,G+.04,K),R(E*.7,w+.01,D*.75),.004,.004,4),e.pouch,Mt(qt)),a))for(const T of[-1,1])l.add(ft(R(O,G+.038,K+.02),R(O+T*.012,G-.02,K+.04),.0025,.0025,4),e.pouch,N),l.add(ut(R(O+T*.012,G-.022,K+.04),R(.006,.006,.006),6,4),e.pouch,N)}return x1(l,e,o,t),M1(l,e,o,p),l}function _1(e,t,n,i,o){const a=Ei(t),r=1+.12*Math.max(0,t.body?.mass??0);e.add(an([[0,0],[.016,-.004],[.021,-.03],[.022,-.06],[.018,-.075],[0,-.08]],12,.62*r,1.05*r).translate(n.x,n.y-.005,n.z),a,o);const s=n.y-.072;for(let f=0;f<4;f++){const u=n.z+(-.016+f*.011)*r,p=[.034,.04,.038,.03][f],g=.0062*r*(f===3?.85:1),v=R(n.x,s,u),m=R(n.x-i*.004,s-p*.55,u+.002),h=R(n.x-i*.011,s-p,u+.004);e.add(ft(v,m,g,g*.95,6),a,o),e.add(ft(m,h,g*.95,g*.82,6),a,o),e.add(ut(h,R(g*.82,g*.9,g*.82),6,4),a,o),e.add(ut(v,R(g*1.05,g*1.05,g*1.05),6,4),a,o)}const l=R(n.x-i*.006,n.y-.03,n.z+.024*r),c=R(n.x-i*.012,n.y-.055,n.z+.036*r),d=R(n.x-i*.016,n.y-.075,n.z+.04*r);e.add(ft(l,c,.009*r,.0075*r,6),a,o),e.add(ft(c,d,.0075*r,.0065*r,6),a,o),e.add(ut(d,R(.0065*r,.0068*r,.0065*r),6,4),a,o)}function bo(e,t,n,i){const o=Wn(e,n).filter(([,a])=>a<=1.43&&a>=t-.001).reverse();return[[0,1.545,.01,i*.82,i*.86],[0,1.49,0,i,i*1.02],[0,1.455,-.005,o[0][3]*.82,o[0][4]*1.05],...o]}function Vs(e,t,n,i){const o=[24,12,9,7][i],a=[14,8,5,4][i],r=[],s=[];for(let c=0;c<=a;c++)for(let d=0;d<=o;d++){const f=-180+360*d/o,u=n*c/a,p=u*Math.PI/180,g=f*Math.PI/180;r.push(Math.sin(p)*Math.sin(g)*jt*e.x,Math.cos(p)*jt*e.y+ht,Math.sin(p)*Math.cos(g)*jt*e.z)}for(let c=0;c<a;c++)for(let d=0;d<o;d++){const f=-180+360*(d+.5)/o,u=n*(c+.5)/a;if(t(f,u))continue;const p=c*(o+1)+d,g=o+1;s.push(p,p+g,p+1,p+1,p+g,p+g+1)}const l=new Bt;return l.setAttribute("position",new ct(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function x1(e,t,n,i=0){const o=t.headwear,a=t.hair,r=t.hat,s=Mt(Ke),l=R(0,ht,0),c=e.lod,d=c===0,f=(N,S,E,D)=>[N,S,E,D][c],u=f(28,12,8,6),p=(N,S,E,D,V=0,Y=0,Z=0)=>{const k=new zt(jt*N,u,f(14,7,5,4),V?Math.PI/2+V:0,V?Math.PI*2-2*V:Math.PI*2,0,S);if(o==="kerchief"&&c<=1){const q=k.getAttribute("position"),te=R(0,.45,-1).normalize(),X=R(1,0,0),pe=new Ne().crossVectors(te,X),G=new Ne;for(let ee=0;ee<q.count;ee++){G.fromBufferAttribute(q,ee);const ae=G.length(),O=G.clone().normalize(),K=Math.atan2(O.dot(pe),O.dot(X)),A=Bn((O.dot(te)+.5)/1.4),T=(Math.abs(Math.sin(K*3.5+.7))**.4-.7)*(d?.16:.1)*A;G.multiplyScalar(ae*(1+T)/ae),q.setXYZ(ee,G.x,G.y,G.z)}k.computeVertexNormals()}else if(d&&o!=="hat"){const q=k.getAttribute("position");for(let te=0;te<q.count;te++){const X=q.getX(te),pe=q.getY(te),G=q.getZ(te),ee=Math.atan2(X,G),ae=1+.018*Math.sin(ee*9+pe*40)*(1-Math.abs(pe)/(jt*N));q.setXYZ(te,X*ae,pe,G*ae)}k.computeVertexNormals()}k.scale(It.x,It.y,It.z),k.rotateX(E),k.translate(0,ht+Y,Z),e.add(k,D,s,{flat:.95})};if((o==="bare"||o==="cap"||o==="hat")&&(["short","crop","bald"].includes(t.hairStyle)||t.hairStyle==="curly"&&t.sex==="m"))for(const N of[-1,1])e.add(ut(R(N*jt*It.x*.97,ht-.008,-.008),R(.012,.025,.017),5,4),Ei(t),s,{flat:.95});const v=e.hair??e,m=t.hairStyle,h=m==="curly",w=o==="coif"||o==="hood"||o==="kerchief",x=o==="cap"||o==="hat",M=t.hair%97+i*.37,I={uv:!0,flat:.95},U=R(jt*It.x,jt*It.y,jt*It.z),F=16777215;if(!w&&m!=="bald"){const N=r1(m,M,{fine:n,curly:h,long:m==="long",fringe:t.hairFront==="fringe",close:h&&t.sex==="m"});if(v.add(vo({centre:l,size:U,edge:N.edge,radius:N.radius,start:x?46:0,lonSeg:f(28,16,8,6),rows:x?f(4,3,1,1):f(10,6,3,2)}),F,s,I),m==="long"&&v.add(d1(l,U,N.edge,n),F,Yn(Fe,Ke,1.44,1.5),I),t.hairFront==="locks")for(const S of[-1,1])v.add(c1(l,U,S,34,n),F,s,I)}if(h&&o==="kerchief"&&c<=1){const N=d?34:14,S=E=>{const D=Math.sin(E*127.1+i*3.7)*43758.5453;return D-Math.floor(D)};for(let E=0;E<N;E++){const D=E%2?1:-1,V=E%5===0,Y=D*(V?24+22*S(E):58+52*S(E)),Z=V?64+8*S(E+9):84+36*S(E+9),k=Z*Math.PI/180,q=Y*Math.PI/180,te=1.06+.04*S(E+17),X=R(Math.sin(k)*Math.sin(q)*jt*It.x*te,Math.cos(k)*jt*It.y*te+ht,Math.sin(k)*Math.cos(q)*jt*It.z*te),pe=.009+.008*S(E+31),G=new yt(pe,pe*.42,d?5:3,d?9:6,Math.PI*(1.4+.5*S(E+5)));G.rotateX(S(E+41)*Math.PI),G.rotateY(S(E+43)*Math.PI),G.rotateZ(S(E+47)*Math.PI),G.translate(X.x,X.y,X.z),v.add(G,F,s,I)}}else if(h&&o==="kerchief")for(const N of[[48,112],[-112,-48]])v.add(vo({centre:l,size:U,edge:S=>104+6*Math.abs(Math.sin(S*.2)),radius:(S,E)=>1.08+.05*Math.abs(Math.sin(S*.12)*Math.sin(E*.15)),start:66,span:N,lonSeg:f(8,4,2,2),rows:f(3,2,1,1),repeat:2}),F,s,I);if(m==="bald"&&v.add(vo({centre:l,size:U,edge:N=>100+10*Math.max(0,-Math.cos(N*Math.PI/180))+4*Math.sin(N*.37),radius:(N,S)=>.99+.05*Sn((S-78)/14)+.03*Math.max(0,-Math.cos(N*Math.PI/180)),start:76,span:[42,318],lonSeg:f(21,12,6,4),rows:f(4,2,1,3),repeat:3}),F,s,I),m==="bun"&&!w)for(const N of l1(o==="cap"?R(0,ht-.035,-.125):R(0,ht+.035,-.13),.03,n,new ke(o==="cap"?.2:-.35,0,0)))v.add(N,F,s,I);if(m==="braid"){const{pieces:N,tie:S}=t.braidBack?Ps(R(0,ht-.085,-.125),R(.005,1.17,-.175),R(0,1.43,-.19),f(12,7,3,2),.036):Ps(R(-.085,ht-.1,-.03),R(-.135,1.19,.15),R(-.14,1.43,.05),f(12,7,3,2),.034);N.forEach((E,D)=>v.add(E,F,D<1?s:Mt(Fe),I)),e.add(S,t.second,Mt(Fe),{flat:.8})}if(t.face.beard==="full"&&e.add(ut(R(0,ht-.11,.045),R(.08,.07,.06),f(16,9,5,3),f(10,6,4,3)),a,s,{flat:.92}),o==="hood"&&(e.add(Vs(R(It.x*1.42,It.y*1.26,It.z*1.3),(N,S)=>Math.abs(N)<50&&S>48,150,c),r,s,{flat:.92,m:new Nt().makeTranslation(0,0,-.012)}),e.add(ut(R(0,ht+.04,-.17),R(.05,.1,.06),6,4,new ke(-1.1,0,0)),r,s),n&&e.add(on(R(0,ht-.01,.085),.105,.026,new ke(-.12,0,0),10,Math.PI*2,R(.95,1.25,1)),r,s,{flat:.88}),e.add(Et(c===3?Da(bo(t,1.2,.03,.11)):bo(t,1.2,.03,.11),f(21,12,8,5),{wobble:(N,S)=>1+.04*S*Math.sin(N*7)}),r,Yn(Fe,Ke,1.45,1.52),{folds:.1})),o==="coif"&&(e.add(Vs(R(It.x*1.1,It.y*1.07,It.z*1.08),(N,S)=>Math.abs(N)<48&&S>52&&S<150,165,c),r,s,{flat:.95}),e.add(Et(bo(t,1.3,.018,.085),f(21,12,8,5),{wobble:(N,S)=>1+.035*S*Math.sin(N*6+1)}),r,Yn(Fe,Ke,1.44,1.52),{folds:.08})),o==="kerchief"&&c<=1){const S=Math.PI*.6,E=-.7;p(1.15,S,E,r,0,.006,-.012);{const D=jt*1.17,V=[];for(let Y=0;Y<=12;Y++){const Z=Math.PI*(.08+.84*Y/12),k=S-.04;V.push(R(-D*Math.cos(Z)*Math.sin(k)*It.x,D*Math.cos(k)*It.y,D*Math.sin(Z)*Math.sin(k)*It.z).applyAxisAngle(R(1,0,0),E).add(R(0,ht+.006,-.012)))}e.add(new hc(new M0(V),f(28,14,8,6),.016,f(8,5,4,3)),r,s,{flat:.88})}e.add(ut(R(0,ht-.02,-.105),R(.1,.085,.07),f(16,10,6,4),f(10,6,4,3)),r,s,{flat:.92});for(const D of[-1,1])e.add(ut(R(D*.035,ht+.035,-.15),R(.05,.038,.034),f(14,8,6,4),f(8,6,4,3),new ke(.4,0,D*.6)),r,s,{flat:.95});e.add(ut(R(0,ht+.02,-.165),R(.03,.03,.026),f(10,6,4,4),f(6,4,3,3)),r,s,{flat:.85});for(const[D,V,Y,Z]of[[-.03,.26,.2,1],[.07,.19,.12,1]])e.add(N0([R(D,ht+0,-.16),R(D*1.2,ht-V*.4,-.19),R(D*1.4+.01,ht-V*.75,-.215),R(D*1.6,ht-V,-.225)],Y,f(10,4,2,2),R(0,0,1),d?Z:0,.03),r,Yn(Fe,Ke,1.44,1.52),{folds:.18})}else if(o==="kerchief"&&(p(1.11,Math.PI*.55,-.75,r,0,.006,-.006),e.add(ut(R(0,ht-.06,-.12),R(.05,.04,.035),6,4),r,s),c<3))for(const N of[-1,1])e.add(st(R(N*.03,ht-.13,-.135),R(.05,.13,.012),new ke(.2,0,N*.25)),r,Yn(Fe,Ke,1.46,1.5));if(o==="cap")if(t.sex==="f"){if(p(1.13,Math.PI*.5,-.55,r,0,.006,-.005),n)for(const N of[-1,1])e.add(ft(R(N*.1,ht-.01,.01),R(N*.05,ht-.12,.08),.007,.007,4),r,s)}else p(1.12,Math.PI*.36,-.28,r,0,.01,-.006),e.add(ft(R(0,ht+.075,.005),R(0,ht+.11,-.01),.128,.12,f(21,12,6,4)),r,s),e.add(st(R(0,ht+.07,.11),R(.15,.012,.07),new ke(.25,0,0)),r,s,{flat:.7});if(o==="hat"){const N=t.prop==="staff",S=t.prop==="herbs"||t.prop==="pole",E=S?.25:.19,D=N?.2:.12,V=ht+.075;e.add(ft(R(0,V,-.01),R(0,V+.016,-.01),E,E*.97,f(28,16,8,5)),r,s,{flat:.85}),e.add(ft(R(0,V+.01,-.01),R(0,V+D,-.015),.118,N?.1:.098,f(21,12,6,4)),r,s,{flat:.95}),n&&e.add(ft(R(0,V+.02,-.01),R(0,V+.045,-.011),.121,.117,12),t.prop==="fiddle"?Kn.flame:t.second,s),t.prop==="fiddle"&&e.add(st(R(.08,V+.1,-.06),R(.015,.18,.04),new ke(-.5,0,-.5)),Kn.flame,s)}}function Ei(e){return new He(e.skin).lerp(new He(11035724),.2).multiplyScalar(.92).getHex()}function Ws(e,t,n){const i=R(t*(e+.008),1.11,0),o=new Nt().makeRotationFromEuler(new ke(n[0],-t*n[3],t*n[2],"XYZ")).multiply(new Nt().makeRotationX(n[1]));return new Nt().makeTranslation(i.x,i.y-.285,i.z+.01).multiply(o.transpose())}function M1(e,t,n,i){const o=t.prop,a=L0[o]??[],r=a[0]?Ws(i,1,Va[a[0]]):null,s=a[1]?Ws(i,-1,Va[a[1]]):null,l=Mt(da),c=Mt(ua),d=Mt(Fe),f=Mt(qt),u=e.lod===0,p=(x,M,I,U)=>[x,M,I,U][e.lod],g=p(16,8,5,4),v=x=>M=>(x&&M.applyMatrix4(x),M),m=v(r),h=v(s),w=(x,M,I,U)=>e.add(h(ft(R(0,x,.02),R(0,M,.02),I,I*.9,g)),U,c,{flat:.9});switch(o){case"linen":e.add(m(st(R(0,.02,-.05),R(.17,.03,.2))),Mo,l,{flat:.95}),e.add(m(st(R(.095,-.07,-.05),R(.012,.18,.19),new ke(0,0,.12))),Mo,l,{flat:.85});break;case"sack":e.add(ut(R(-.16,1.47,-.13),R(.13,.18,.11),g,6,new ke(.3,0,-.6)),11770480,d,{dust:!0,flat:.9}),e.add(ut(R(-.05,1.62,-.1),R(.04,.05,.04),6,4),10783330,d);break;case"ledger":{const x=M=>M.rotateX(-.18).translate(0,1.13,.27);e.add(x(st(R(0,0,0),R(.22,.3,.05))),7024162,d,{flat:.9}),e.add(x(st(R(.014,0,0),R(.2,.285,.042))),14207396,d,{flat:1}),u&&e.add(x(st(R(0,.07,.027),R(.12,.05,.004))),11766346,d,{flat:1});break}case"jug":{const x=M=>M.translate(-.02,1.06,.37);e.add(x(an(u?[[0,-.11],[.06,-.108],[.085,-.08],[.1,-.02],[.098,.04],[.08,.1],[.052,.14],[.042,.165],[.047,.18],[.05,.19],[.044,.192]]:[[0,-.11],[.085,-.09],[.1,0],[.075,.1],[.045,.16],[.05,.19]],g+(u?8:0))),9395515,d,{flat:.9}),e.lod<=1&&e.add(x(on(R(.09,.1,0),.05,.011,new ke(0,0,-.3),u?14:6,Math.PI*1.25,R(.8,1.1,1))),8672314,d,{flat:.85}),u&&e.add(x(ut(R(0,.188,0),R(.036,.004,.036),12,3)),2759700,d,{flat:1});break}case"lantern":e.add(h(on(R(0,-.03,0),.03,.006,new ke(0,0,0),6)),_i,c),e.add(h(st(R(0,-.15,0),R(.11,.16,.11))),16762474,c,{flat:1.35}),e.add(h(st(R(0,-.06,0),R(.13,.025,.13))),_i,c,{flat:.8}),e.add(h(st(R(0,-.24,0),R(.13,.025,.13))),_i,c,{flat:.8});break;case"satchel":e.add(st(R(.24,.86,.03),R(.07,.24,.28),new ke(0,.25,.08)),8148532,f,{flat:.85}),e.add(st(R(.27,.92,.03),R(.03,.12,.29),new ke(0,.25,.08)),6833705,f,{flat:.8}),e.add(st(R(.02,1.2,.148),R(.045,.62,.015),new ke(.04,0,.75)),6833705,d,{flat:.85}),e.add(st(R(.02,1.2,-.13),R(.045,.62,.015),new ke(-.04,0,.75)),6833705,d,{flat:.85});break;case"mortar":e.add(m(an([[0,0],[.07,.01],[.085,.07],[.078,.075],[.06,.025]],g)),10327172,l,{flat:.95}),e.add(h(ft(R(0,.02,.02),R(0,.17,0),.016,.012,5)),9142642,c);break;case"bucket":e.add(h(an([[0,-.36],[.1,-.36],[.115,-.15],[.112,-.14]],g)),Jn,c,{flat:.9}),e.add(h(on(R(0,-.15,0),.11,.007,new ke(0,0,0),8,Math.PI)),_i,c);break;case"hoop":e.add(on(R(0,1,.3),.235,.014,new ke(.12,0,0),p(32,18,10,6)),_i,d,{flat:.9}),e.lod<=1&&e.add(on(R(0,1,.3),.222,.006,new ke(.12,0,0),p(32,18,10,6)),4867136,d,{flat:.8});break;case"peel":w(-.55,1.15,.016,Jn),e.add(h(st(R(0,1.32,.02),R(.3,.36,.016))),10122312,c,{flat:1.05,dust:!0});break;case"loaves":e.add(m(an([[0,0],[.13,.01],[.17,.1],[.165,.11]],g,1,.8)),10516554,l,{flat:.95});for(let x=0;x<3;x++)e.add(m(ut(R(-.07+x*.07,.11,x%2*.03),R(.06,.04,.08),p(10,6,5,4),p(6,4,3,3))),12750157,l,{flat:1.05});e.add(m(on(R(0,.1,0),.15,.008,new ke(0,Math.PI/2,0),p(12,8,6,4),Math.PI)),9071166,l);break;case"board":e.add(m(st(R(-.06,.02,.06),R(.3,.02,.24),new ke(-.45,0,0))),8018490,l,{flat:.9}),e.add(m(st(R(-.06,.032,.06),R(.24,.01,.2),new ke(-.45,0,0))),14734260,l,{flat:1}),e.add(h(ft(R(0,0,0),R(.02,.22,-.02),.005,.004,4)),4208688,c),e.add(h(ut(R(.02,.2,-.02),R(.012,.06,.006),5,4)),15854816,c,{flat:1.1});break;case"scales":e.add(h(ft(R(-.18,-.03,0),R(.18,-.03,0),.007,.007,4)),ti,c);for(const x of[-1,1])e.add(h(ft(R(x*.17,-.03,0),R(x*.17,-.2,0),.003,.003,3)),7037004,c),e.add(h(an([[0,-.22],[.07,-.2],[.075,-.19]],8)),ti,c,{flat:1});break;case"tape":for(const x of[-1,1])e.add(st(R(x*.07,1.27,.15),R(.026,.3,.008),new ke(.12,0,x*.08)),Kn.flame,d,{flat:1.05});e.add(on(R(0,1.44,0),.1,.008,new ke(Math.PI/2-.2,0,0),10),Kn.flame,d),e.add(ut(R(-.11,.9,.235),R(.035,.035,.018),p(10,6,5,4),3),Kn.flame,f,{flat:1});break;case"pole":w(-.9,1.9,.022,Na);break;case"saw":e.add(h(st(R(0,-.03,.06),R(.03,.1,.11))),Jn,c),e.add(h(st(R(0,-.07,.38),R(.008,.13,.56),new ke(-.08,0,0))),9277838,c,{flat:1.1});break;case"keys":e.add(on(R(-.2,.87,.09),.07,.009,new ke(0,.6,0),p(14,10,8,5)),ti,f,{flat:1.1});for(let x=0;x<p(5,3,2,3);x++)e.add(st(R(-.2-.05+x*.025,.76,.1+x*.012),R(.012,.13,.006),new ke(0,.6,(x-2)*.12)),ti,f,{flat:1.1});e.add(h(st(R(0,-.02,.07),R(.012,.012,.16))),ti,c,{flat:1.1}),e.add(h(on(R(0,-.02,-.02),.03,.007,new ke(0,Math.PI/2,0),6)),ti,c,{flat:1.1});break;case"broom":w(-.75,.55,.014,Jn),e.add(h(an([[.02,-.72],[.09,-.95],[0,-.97]],g)),10586706,c,{flat:.95});break;case"fiddle":e.add(m(ut(R(0,-.27,.03),R(.1,.17,.035),g,6)),9390630,l,{flat:1.05}),e.add(m(st(R(0,-.06,.03),R(.03,.2,.03))),3811871,l),e.add(h(ft(R(0,.02,.02),R(0,-.58,.06),.006,.005,4)),5913894,c);break;case"bolt":{const x=R(.24,1,.28),M=R(-.24,1.25,.25);if(e.add(ft(x,M,.075,.075,g),14996912,d,{flat:1}),e.lod<=2)for(const I of[x,M])e.add(ut(I,R(.05,.05,.05),p(10,6,5,4),3),13483414,d,{flat:1});e.add(st(R(.2,.84,.32),R(.11,.3,.014),new ke(.08,.2,-.05)),Kn.teal,d,{flat:1});break}case"shuttle":e.add(ut(R(0,1,.27),R(.15,.022,.03),p(14,8,6,4),4),9069112,d,{flat:.9}),e.lod<=1&&(e.add(ft(R(-.05,1,.296),R(.05,1,.296),.012,.012,p(8,5,4,3)),15260864,d,{flat:1.05}),e.add(ft(R(.05,1,.296),R(.08,.86,.33),.002,.002,3),15260864,d,{flat:1.05}));break;case"whip":w(-.15,.9,.012,Na),e.add(h(ft(R(0,.9,.02),R(.15,1.05,-.2),.005,.004,3)),3877920,c),e.add(h(ft(R(.15,1.05,-.2),R(.25,.8,-.35),.004,.003,3)),3877920,c);break;case"candles":e.add(h(ft(R(-.12,-.03,0),R(.12,-.03,0),.008,.008,4)),Jn,c);for(let x=0;x<p(5,3,2,3);x++){const M=-.1+x*(.2/(p(7,4,2,3)-1)),I=.26+x%2*.05;e.add(h(ft(R(M,-.04,0),R(M*1.15,-.04-I,.01),.019,.023,6)),15785902,c,{flat:1.1})}break;case"rope":for(const[x,M,I,U]of[[.155,.03,0,Hs],[.125,.028,.04,9401936],[.183,.026,-.04,10783842]])(e.lod<=1||x!==.183)&&e.add(on(R(0,1.1,.3),x,M,new ke(.15,I,0),p(24,14,8,5)),U,d,{flat:.95});e.lod<=1&&e.add(ft(R(.03,.95,.31),R(.06,.78,.33),.022,.02,4),Hs,d,{flat:.95});break;case"scroll":e.add(h(ft(R(-.14,.01,.04),R(.14,.01,.04),.026,.026,g)),14997170,c,{flat:1.05}),e.add(an([[0,.74],[.025,.76],[.02,.86],[.012,.88]],6),3090981,f,{m:new Nt().makeTranslation(-.19,0,.1)});break;case"spade":w(-.45,.75,.017,Jn),e.add(h(st(R(0,-.6,.02),R(.19,.27,.02))),7171688,c,{flat:1}),e.add(h(ft(R(-.06,.78,.02),R(.06,.78,.02),.014,.014,4)),Jn,c);break;case"laundry":e.add(an([[0,0],[.17,.01],[.2,.17],[.19,.18]],g,1,.75),11111001,f,{m:new Nt().makeTranslation(.3,.83,.06),flat:.95}),e.add(ut(R(.3,1,.06),R(.16,.06,.12),g,5),Mo,f,{flat:1.05});break;case"staves":for(let x=0;x<p(10,6,3,3);x++)e.add(st(R(-.05+x*.03,1.25,-.17-x%2*.03),R(.05,.95,.018),new ke(.08,0,.55+x*.02)),10253639,d,{flat:.95});e.add(st(R(.02,1.25,-.2),R(.25,.03,.07),new ke(0,0,.55)),_i,d);break;case"herbs":e.add(m(an([[0,0],[.16,.01],[.19,.07],[.18,.08]],g,1,.65)),10189384,l,{flat:.95});for(let x=0;x<p(5,3,2,3);x++)e.add(m(ut(R(-.1+x*.05,.1,x%2*.03-.01),R(.04,.07,.04),5,4)),[6257214,8227914,9071264][x%3],l,{flat:1});break;case"staff":w(-.95,1,.018,Na),e.add(h(ut(R(0,1.03,.02),R(.035,.04,.035),6,5)),ti,c,{flat:1.1});break;case"bell":e.add(m(an([[0,-.03],[.03,-.05],[.055,-.12],[.085,-.2],[0,-.2]],g)),10581820,l,{flat:1.1}),e.add(h(ft(R(0,.02,0),R(0,-.2,.02),.012,.012,4)),Jn,c),e.add(h(st(R(0,-.22,.02),R(.1,.04,.04))),_i,c);break;case"book":{const x=M=>M.rotateX(-.25).translate(0,1.1,.28);e.add(x(st(R(0,0,0),R(.22,.27,.06))),6963752,d,{flat:.95}),e.add(x(st(R(.014,0,0),R(.2,.255,.05))),14207396,d,{flat:1}),e.lod<=1&&e.add(x(st(R(-.105,0,0),R(.02,.275,.066))),5123868,d,{flat:.9});break}}}let xi=null;function b1(){if(xi)return xi;const e=document.createElement("canvas"),t=128;e.width=e.height=t;const n=e.getContext("2d");n.fillStyle="#ebebeb",n.fillRect(0,0,t,t);let i=9173;const o=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);n.lineCap="round";for(let a=0;a<150;a++){const r=o()*t,s=o()*t,l=14+o()*30,c=Math.PI/2+(o()-.5)*.5,d=o()>.5;n.strokeStyle=d?"rgba(255,250,240,"+(.05+o()*.08)+")":"rgba(60,50,45,"+(.03+o()*.05)+")",n.lineWidth=4+o()*7;for(const f of[-t,0,t])for(const u of[-t,0,t])n.beginPath(),n.moveTo(r+f,s+u),n.lineTo(r+f+Math.cos(c)*l,s+u+Math.sin(c)*l),n.stroke()}return xi=new fi(e),xi.colorSpace=_n,xi.wrapS=xi.wrapT=Pn,xi}class S1{canvas=document.createElement("canvas");ctx;tex;eyes=0;mouth=0;scale=1;look;id;constructor(t,n){this.look=t,this.id=n,this.canvas.width=Ds,this.canvas.height=Ns,this.ctx=this.canvas.getContext("2d"),this.tex=new fi(this.canvas),this.tex.colorSpace=_n,this.tex.anisotropy=4,this.paint()}paint(){u1(this.ctx,this.look,this.id,this.eyes,this.mouth);const t=h1(this.id,()=>this.paint());t&&p1(this.ctx,this.look,t,this.id,this.eyes,this.mouth),this.tex.needsUpdate=!0}set(t,n){return t===this.eyes&&n===this.mouth?!1:(this.eyes=t,this.mouth=n,this.paint(),!0)}sharpen(){this.scale!==2&&(this.scale=2,this.canvas.width=Ds*2,this.canvas.height=Ns*2,this.tex.dispose(),this.tex.image=this.canvas,this.paint())}}const ks=()=>({r:Array.from({length:11},()=>[0,0,0]),hy:0,hx:0}),Xs={fold:(e,t)=>{Ee(e,1,-.35+.15*Math.sin(t*1.6),-1.35,-.15),Ee(e,-1,-.45+.2*Math.sin(t*1.6+1),-1.2+.25*Math.sin(t*1.6),.15),e.r[Fe][0]+=.12,e.r[Ke][0]+=.2},scoop:(e,t)=>{const n=Math.sin(t*1.5);Ee(e,1,-.5-.35*n,-.7,-.1),Ee(e,-1,-.5-.35*n,-.7,.1),e.r[Fe][0]+=.3+.15*n,e.r[Ke][0]-=.1},write:(e,t)=>{Ee(e,1,-.3,-1.3,-.08),Ee(e,-1,-.45+.04*Math.sin(t*7),-1.35+.06*Math.sin(t*5.3),.2),e.r[Ke][0]+=.35},wipe:(e,t)=>{Ee(e,1,-.45,-1.2,-.15),Ee(e,-1,-.55+.12*Math.cos(t*3),-1.25+.12*Math.sin(t*3),.25),e.r[Ke][0]+=.15},lamp:(e,t)=>{Ee(e,-1,-1.2+.08*Math.sin(t*1.2),-.5,.05),e.r[Ke][0]-=.25},carry:(e,t)=>{Ee(e,1,-.2,-1.4,.05),Ee(e,-1,-.15,-.3,.1),e.r[Fe][1]+=.08*Math.sin(t*.6)},grind:(e,t)=>{Ee(e,1,-.3,-1.3,-.12),Ee(e,-1,-.35+.1*Math.cos(t*3.4),-1.25+.12*Math.sin(t*3.4),.3),e.r[Ke][0]+=.3},scrub:(e,t)=>{const n=Math.sin(t*3.2);Ee(e,-1,-.8+.3*n,-.5,.1),Ee(e,1,-.5,-.6,.05),e.r[Fe][0]+=.45,e.r[Fe][1]+=.1*n},hammer:(e,t)=>{const n=Math.max(0,Math.sin(t*3.4));Ee(e,-1,-.6-.9*n,-1.2+.4*n,.1),Ee(e,1,-.45,-.9,-.1),e.r[Fe][0]+=.25,e.r[Ke][0]+=.3},peel:(e,t)=>{const n=Math.sin(t*1.4);Ee(e,-1,-.5-.35*n,-1+.3*n,.1),Ee(e,1,-.5-.3*n,-.8,-.2),e.r[Fe][0]+=.15+.08*n},weave:(e,t)=>{const n=Math.sin(t*2.2);Ee(e,-1,-.6,-1+.25*n,-.1+.45*n),Ee(e,1,-.6,-1,.1),e.r[Ke][0]+=.25,e.r[Ke][1]+=.2*n},give:(e,t)=>{const n=.5+.5*Math.sin(t*.9);Ee(e,1,-.4-.6*n,-1.2+.6*n,-.1),e.r[Fe][0]+=.1*n},weigh:(e,t)=>{Ee(e,-1,-1.05+.04*Math.sin(t*1.3),-.75,.05),Ee(e,1,-.3,-1.2,-.1),e.r[Ke][0]-=.12},sew:(e,t)=>{const n=Math.max(0,Math.sin(t*2.4));Ee(e,1,-.35,-1.3,-.12),Ee(e,-1,-.45-.35*n,-1.25+.5*n,.25-.4*n),e.r[Ke][0]+=.35},pole:(e,t)=>{const n=Math.sin(t*1.1);Ee(e,-1,-.6-.25*n,-.7+.3*n,.1),Ee(e,1,-.7-.25*n,-.5,-.25),e.r[Fe][0]+=.2+.15*n},saw:(e,t)=>{const n=Math.sin(t*3);Ee(e,-1,-.55+.35*n,-.75-.35*n,.05),Ee(e,1,-.4,-.6,.05),e.r[Fe][0]+=.4,e.r[Ke][0]+=.2},keys:(e,t)=>{Ee(e,-1,-.55,-1.25+.15*Math.sin(t*5),.1),e.r[Ke][0]+=.3},sweep:(e,t)=>{const n=Math.sin(t*2.2);Ee(e,-1,-.45,-.9,.25+.3*n),Ee(e,1,-.6,-.8,-.3+.25*n),e.r[Fe][0]+=.3,e.r[Fe][1]+=.25*n},fiddle:(e,t)=>{const n=Math.sin(t*2.6);Ee(e,1,-1.3,-1.6,.35),Ee(e,-1,-.6,-1+.5*n,.25+.3*n),e.r[Ke][2]+=.25,e.r[Ke][1]+=.3,e.r[Fe][1]+=.08*n},show:(e,t)=>{const n=.5+.5*Math.sin(t*1.1);Ee(e,1,-.5-.5*n,-.6,.05),Ee(e,-1,-.6-.4*n,-.6,-.05)},whip:(e,t)=>{const n=Math.max(0,Math.sin(t*1.6));Ee(e,-1,-.5-1.2*n,-1+.6*n,.1)},dip:(e,t)=>{const n=Math.sin(t*1.5);Ee(e,-1,-.5-.2*n,-.9-.3*n,.05),Ee(e,1,-.4,-1.1,-.1),e.r[Fe][0]+=.25,e.r[Ke][0]+=.25},twist:(e,t)=>{const n=Math.sin(t*4);Ee(e,1,-.55,-1.1+.2*n,-.1),Ee(e,-1,-.55,-1.1-.2*n,.1),e.r[da][1]+=.6*n,e.r[ua][1]-=.6*n,e.r[Ke][0]+=.2},dig:(e,t)=>{const n=Math.sin(t*1.3);Ee(e,-1,-.7-.35*n,-.6,.05),Ee(e,1,-.8-.3*n,-.4,-.3),e.r[Fe][0]+=.45+.2*n,e.r[Xn][0]-=.25,e.r[Ti][0]+=.3},wring:(e,t)=>{const n=Math.sin(t*2.5);Ee(e,1,-.55,-1.05,-.18),Ee(e,-1,-.55,-1.05,.18),e.r[da][1]+=.7*n,e.r[ua][1]+=.7*n,e.r[Fe][0]+=.15},tap:(e,t)=>{const n=Math.max(0,Math.sin(t*2));Ee(e,-1,-.35-.25*n,-1+.2*n,.1),e.r[Ke][0]+=.15},read:(e,t)=>{Ee(e,1,-.6,-1.2,-.2),Ee(e,-1,-.3,-1,.1),e.r[Ke][0]+=.4+.03*Math.sin(t*.5)}};function Ee(e,t,n,i,o,a=0){const r=t>0?Ga:Ha,s=t>0?da:ua;e.r[r][0]=n,e.r[r][1]=-t*a,e.r[r][2]=t*o,e.r[s][0]=i}class E1{g=new gn;bones=[];levels=[];level=1;held=0;contact=null;head;face;look;material;headMaterial;hairMaterial;skeleton;shadows=!0;cur=ks();yaw=0;headYaw=0;headPitch=0;phase=0;nextBlink=2;blinkT=-1;mouthT=0;stand=null;aimed=!1;id;constructor(t){this.id=t;const n=this.look=Us[t%Us.length];this.nextBlink=1+t*.37%3;const i=Qa(n),o=i.sx,a=i.lx,r=[[-1,R(0,.95,0)],[qt,R(0,.18,0)],[Fe,R(0,zs-1.13,0)],[Fe,R(o,i.shoulderY-1.13,0)],[Ga,R(.006,i.elbowY-i.shoulderY,.006)],[Fe,R(-o,i.shoulderY-1.13,0)],[Ha,R(-.006,i.elbowY-i.shoulderY,.006)],[qt,R(a,i.hipY-.95,0)],[kn,R(0,i.kneeY-i.hipY,.012)],[qt,R(-a,i.hipY-.95,0)],[Xn,R(0,i.kneeY-i.hipY,.012)]];for(const[s,l]of r){const c=new fc;c.position.copy(l),s>=0&&this.bones[s].add(c),this.bones.push(c)}this.bones[Ke].rotation.order="YXZ",this.bones[Fe].rotation.order="YXZ",this.g.add(this.bones[qt]),this.g.updateMatrixWorld(!0),this.skeleton=new dc(this.bones),this.bones[Ke].scale.setScalar(n.headScale??1),this.bones[Ke].position.y-=n.neckDrop??0,this.material=new Qt({vertexColors:!0,map:b1(),roughness:.9,side:Dt}),this.hairMaterial=new Qt({vertexColors:!0,map:f1(n.hair,n.hairStyle==="curly",t),alphaTest:.42,side:Dt,roughness:.78});for(const s of[1,2,3])this.ensure(s);this.levels[1].body.visible=!0,this.levels[1].hair&&(this.levels[1].hair.visible=!0),this.face=new S1(n,t),this.headMaterial=new Qt({map:this.face.tex,roughness:.85}),this.head=new pt(this.levels[1].head,this.headMaterial),this.head.castShadow=!0,this.head.position.set(0,-zs,0),this.bones[Ke].add(this.head),this.g.scale.setScalar(n.tall*.98)}ensure(t){const n=this.levels[t];if(n)return n;const i=v1(this.look,this.id,t),o=g1(this.look,t),a=new Vr(i.build(),this.material),r=[a];let s;i.hair?.triangles&&(s=new Vr(i.hair.build(),this.hairMaterial),r.push(s));for(const c of r)c.bind(this.skeleton,new Nt),c.castShadow=this.shadows,c.frustumCulled=!0,c.boundingSphere=new x0(R(0,.9,0),1.6),c.visible=!1,this.g.add(c);const l={body:a,hair:s,head:o,triangles:i.triangles+(i.hair?.triangles??0)+o.index.count/3};return this.levels[t]=l,l}get triangles(){return this.levels[this.level].triangles}trianglesAt(t){return this.ensure(t).triangles}setLod(t){const n=t===!0?2:t===!1?1:t;if(n===this.level)return;const i=this.levels[this.level],o=this.ensure(n);i.body.visible=!1,i.hair&&(i.hair.visible=!1),o.body.visible=!0,o.hair&&(o.hair.visible=!0),this.head.geometry=o.head,this.level=n,this.held=0,this.contact&&(this.contact.visible=n<=2),this.setShadows(this.shadows)}setShadows(t){this.shadows=t;const n=t&&this.level<=1;for(const i of this.levels)i&&(i.body.castShadow=n);this.head.castShadow=n}setAimed(t){this.aimed=t;for(const n of[this.material,this.headMaterial,this.hairMaterial])n.emissive.set(t?5914918:0),n.emissiveIntensity=t?.55:1}faceTick(t,n,i){this.nextBlink-=t,this.nextBlink<=0&&(this.blinkT=0,this.nextBlink=2.2+(this.id*1.7+performance.now()*.0013)%3.6);let o=0;this.blinkT>=0&&(this.blinkT+=t,o=this.blinkT<.05?1:this.blinkT<.12?2:this.blinkT<.17?1:0,this.blinkT>=.17&&(this.blinkT=-1));let a=0;if(n){this.mouthT+=t;const r=Math.floor(this.mouthT*9);a=[1,2,1,0,2,1,1,0,2,0][(r+this.id)%10]}return i?this.face.set(o,a):!1}animate(t){const n=this.look,i=ks(),o=t.motion?t.t+this.id*1.37:this.id*1.37,a=L0[n.prop]??[],r=n.stoop;Ee(i,1,.07,-.3,.05,.25),Ee(i,-1,.07,-.3,.05,.25),i.r[Fe][0]=.1*r,i.r[Ke][0]=-.12*r,r>0&&(i.r[kn][0]=-.05*r,i.r[Xn][0]=-.05*r,i.r[Si][0]=.08*r,i.r[Ti][0]=.08*r);const s=(f=!1,u=!1)=>{a[0]&&!u&&Ee(i,1,...Va[a[0]]),a[1]&&!f&&Ee(i,-1,...Va[a[1]])},l=t.mode;if(l==="walk"){const f=t.phase,u=n.garment==="dress"||n.garment==="cloak"&&n.sex==="f"&&!n.short,p=u?.36:.46,g=Math.sin(f),v=Math.cos(f);i.r[kn][0]=-p*g-.05,i.r[Xn][0]=p*g-.05,i.r[Si][0]=.15+.55*Math.max(0,-Math.sin(f-.9)),i.r[Ti][0]=.15+.55*Math.max(0,Math.sin(f-.9)),i.hy=-.025*Math.abs(v)+.01,i.r[qt][1]=.08*g,i.r[Fe][1]=-.1*g,i.r[Fe][0]+=.05,Ee(i,1,.32*g,-.25-.15*Math.max(0,-g),.08),Ee(i,-1,-.32*g,-.25-.15*Math.max(0,g),.08),s(),(n.prop==="satchel"||n.prop==="staves"||n.prop==="sack")&&Ee(i,-1,-.2,-1.3,.05)}else if(l==="sit"){const f=t.seat??.48;i.hy=f+.07-.95,i.r[kn][0]=-1.5,i.r[Xn][0]=-1.5,i.r[Si][0]=1.45,i.r[Ti][0]=1.45,i.r[kn][2]=.06,i.r[Xn][2]=-.06,i.r[Fe][0]=.12+.12*r,Ee(i,1,-.45,-.95,-.05),Ee(i,-1,-.45,-.95,.05),t.motion&&(i.r[Fe][0]+=.015*Math.sin(o*1.4)),["read","sew","write","weave","fiddle"].includes(n.work)?Xs[n.work](i,o,1):s()}else if(l==="work")s(),Xs[n.work](i,o,1),i.hx=.012*Math.sin(o*.7);else if(l==="talk"){s(!1,!1);const f=a[1]?a[0]?0:1:-1;if(f!==0){const u=f;Ee(i,u,-.35+.12*Math.sin(o*2.1),-1+.3*Math.sin(o*2.7),u*-.1)}i.r[Ke][0]+=.04*Math.sin(o*2.3),i.hx=.015*Math.sin(o*.6)}else if(l==="listen")Ee(i,1,-.12,-.95,.02,.75),Ee(i,-1,-.12,-.95,.02,.75),s(),i.r[Ke][2]=.08,i.hx=.02*Math.sin(o*.5);else if(l==="give")s(!0),Ee(i,-1,-1.15,-.35,-.1),i.r[Fe][0]+=.12;else if(l==="carry")Ee(i,1,-.3,-1.4,.05,.4),Ee(i,-1,-.3,-1.4,.05,.4),s();else{s();const f=Math.sin(o*.45);i.hx=.028*f,i.r[qt][2]=-.035*f,i.r[Fe][2]=.03*f,i.r[f>0?Ti:Si][0]+=.12*Math.abs(f),i.r[f>0?Xn:kn][0]-=.06*Math.abs(f),i.r[Fe][0]+=.012*Math.sin(o*1.6),i.r[Ke][1]+=.18*Math.sin(o*.21)}l==="lean"&&(i.r[Fe][0]-=.06,i.r[kn][0]=-.25,i.r[Si][0]=.35),i.r[Ke][1]+=t.look,i.r[Ke][0]+=t.lookUp,t.speaking&&(i.r[Ke][0]+=.03*Math.sin(t.t*5.1));const c=1-Math.exp(-t.dt*(l==="walk"?18:7)),d=this.cur;for(let f=0;f<11;f++)for(let u=0;u<3;u++)d.r[f][u]+=(i.r[f][u]-d.r[f][u])*c;d.hy+=(i.hy-d.hy)*c,d.hx+=(i.hx-d.hx)*c;for(let f=0;f<11;f++){const u=this.bones[f],p=d.r[f];u.rotation.x=p[0],u.rotation.y=p[1],u.rotation.z=p[2]}this.bones[qt].position.set(d.hx,.95+d.hy,0)}settle(t){this.animate({...t,dt:10})}}function w1(e){return new E1(e)}const Wt=Math.PI,T1=.63,A1=1.05,Ys=[{name:"at the counter",x:.55,z:-1.35,face:Wt-.55,pose:"work",owner:!0},{name:"by the lantern",x:-1.15,z:-1.15,face:.55,pose:"idle"},{name:"at the side table",x:1.75,z:.75,face:Wt/2,pose:"work",owner:!0},{name:"on the bench",x:-3.1,z:-.98,face:0,pose:"sit",seat:T1},{name:"near the door",x:1.6,z:2.6,face:-2.6,pose:"listen"}],qs={cloth:e=>[{name:"at the table",x:1.15,z:-.55,face:-Wt/2,pose:"work",owner:!0},e[1],{name:"by the curtain",x:-2,z:.2,face:.6,pose:"listen"},e[3],e[4]],oven:e=>[{name:"at the oven",x:-1.4,z:-1.6,face:-2.4,pose:"work",owner:!0},e[0],{name:"by the loaves",x:1.2,z:-1.2,face:-.4,pose:"idle"},e[2],e[4]],jars:e=>[{name:"at the shelves",x:2.85,z:-1.8,face:Wt/2,pose:"work",owner:!0},e[0],e[1],e[3],e[4]],bell:e=>[{name:"by the bell frame",x:-1.35,z:-1,face:-.9,pose:"work",owner:!0},e[0],e[2],e[3],e[4]],weaver:e=>[{name:"at the loom",x:-2.6,z:.25,face:Wt,pose:"work",owner:!0},e[0],e[2],{name:"by the window",x:.9,z:-1.1,face:.3,pose:"idle"},e[4]],bed:e=>[e[0],e[1],{name:"on the bed edge",x:-2.15,z:1.5,face:Wt/2,pose:"sit",seat:A1-.42},e[2],e[4]],wheel:e=>[{name:"by the millstone",x:.6,z:-1.6,face:.2,pose:"work",owner:!0},e[1],e[3],{name:"by the sacks",x:-2.9,z:2.2,face:1.2,pose:"idle"},e[4]],bath:e=>[{name:"by the tub",x:-1.5,z:2.6,face:-2.2,pose:"work",owner:!0},e[0],{name:"at the basin",x:1.3,z:-1.4,face:.4,pose:"idle"},e[2],e[4]]};function y1(e){let t=Ys;const n=e.id==="weaver"?"weaver":["lodgings","widow","inn"].includes(e.id)?"bed":e.kind??"";return qs[n]&&(t=qs[n](Ys)),t}function R1(e){const t=e.door??1,n=t>0?Wt/2:-Wt/2;return[{name:"in the doorway",x:e.x+t*5.4,z:e.z+.2,face:n,pose:"idle",owner:!0},{name:"beside the door",x:e.x+t*5.55,z:e.z-2.4,face:n-t*.35,pose:"lean"},{name:"on the step",x:e.x+t*7.1,z:e.z+1.5,face:-n+t*.5,pose:"talk"},{name:"at the corner",x:e.x+t*6.4,z:e.z+4.4,face:n-t*.7,pose:"listen"},{name:"in the lane",x:e.x+t*8.2,z:e.z-1,face:-n-t*.3,pose:"idle"}]}const C1={market:[{name:"behind the stall",x:-8,z:-3.45,face:0,pose:"work",owner:!0},{name:"behind the far stall",x:7,z:-3.45,face:0,pose:"work",owner:!0},{name:"on the bench",x:.3,z:-7.05,face:0,pose:"sit",seat:.62},{name:"at the stall",x:-7.2,z:-.35,face:Wt+.3,pose:"talk"},{name:"by the fountain stones",x:2.6,z:.8,face:-2.4,pose:"listen"}],gate:[{name:"by the gate post",x:2.5,z:63.2,face:Wt,pose:"idle",owner:!0},{name:"under the arch",x:-1.8,z:71.2,face:Wt-.4,pose:"lean"},{name:"on the bench",x:-5.3,z:55.95,face:Wt,pose:"sit",seat:.51},{name:"by the lodge wall",x:-3.2,z:66.5,face:2.4,pose:"talk"}],bridge:[{name:"on the bank",x:-28.4,z:-7.8,face:-Wt/2,pose:"work",owner:!0},{name:"at the bridge rail",x:-33.2,z:-4.95,face:Wt,pose:"lean"},{name:"at the bridge end",x:-28.2,z:-1.2,face:-Wt/2-.4,pose:"idle"},{name:"on the bridge",x:-36.4,z:-2.1,face:.6,pose:"talk"}],cemetery:[{name:"among the graves",x:-25.2,z:-76.3,face:.3,pose:"work",owner:!0},{name:"by the churchyard gate",x:-23.8,z:-68.2,face:Wt-.3,pose:"idle"},{name:"under the yew",x:-32.6,z:-69.3,face:-.7,pose:"lean"},{name:"on the path",x:-20.6,z:-70.4,face:-Wt/2,pose:"listen"}]};function P1(e){return C1[e.id]??R1(e)}function I1(e,t,n){const i=Math.floor(t/4)+1,o=t%4*(Wt/2)+i*.6,a=n?1.1+i*.5:1.3+i*.8;let r=e.x+Math.sin(o)*a,s=e.z+Math.cos(o)*a;return n&&(r=Math.max(-3.4,Math.min(3.4,r)),s=Math.max(-1.2,Math.min(3.4,s))),{name:"nearby",x:r,z:s,face:Math.atan2(e.x-r,e.z-s),pose:t%2?"listen":"talk"}}function U1(e,t,n,i){const o=t?y1(e):P1(e),a=new Map,r=new Set,s=[...n].sort((l,c)=>+(i(c)===e.id)-+(i(l)===e.id)||l-c);for(const l of s){const c=i(l)===e.id;let d=o.findIndex((f,u)=>!r.has(u)&&(c?!0:!f.owner));if(d<0&&(d=o.findIndex((f,u)=>!r.has(u))),d>=0){r.add(d);const f=o[d];a.set(l,{...f,pose:f.pose==="work"&&!c?"idle":f.pose})}else a.set(l,I1(t?{x:0,z:.8}:o[o.length-1],a.size-o.length,t))}return a}const er={value:0},Zn={fog:{value:new He(14136720)},light:1,tickers:[]},D1=(()=>{const e=new He(14136720);return e.r*.3+e.g*.59+e.b*.11})(),ei=[{x:0,w:6},{x:-7,w:3.4},{x:9,w:3.4},{x:36,w:3.4},{x:-42,w:2.6}],Zi=[-58,-3,44],ji=3.4,wa=-42,Ta=36,et={x0:-11.5,x1:11,z0:-19,z1:11},na={x0:-40,x1:-30,water:-.95,bed:-1.8},Oi=-84,Fi=71.5,ea=(e,t,n=0)=>e>et.x0-n&&e<et.x1+n&&t>et.z0-n&&t<et.z1+n,Aa=e=>e>na.x0-.6&&e<na.x1+.6;function N1(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#3e3a33",t.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){let o=-Math.floor(se()*40);for(;o<512;){const a=40+Math.floor(se()*22),r=105+se()*55,s=se()*14;t.fillStyle=`rgb(${r+s},${r+s*.4},${r-8})`,t.beginPath(),t.roundRect(o+3,i+3,a-5,27,7),t.fill(),t.fillStyle="rgba(255,244,220,.12)",t.fillRect(o+7,i+5,a-14,4),t.fillStyle="rgba(20,16,10,.18)",t.fillRect(o+6,i+24,a-12,3),o+=a}}for(let i=0;i<7e3;i++)t.fillStyle=se()>.5?"#ffffff0c":"#1a140c12",t.fillRect(se()*512,se()*512,2,2);const n=new fi(e);return n.colorSpace=_n,n.wrapS=n.wrapT=Pn,n.anisotropy=4,n}function O0(e){return e.onBeforeCompile=t=>{t.uniforms.wet=er,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float wet;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix(1., .64, wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .34, wet * .85);`)},e.customProgramCacheKey=()=>"wet-ground",e}function F0(e,t,n){const i=[],o=[],a=[],r=[];for(const[l,c,d,f]of e){const u=i.length/3;for(const[p,g]of[[l,c],[l,f],[d,f],[d,c]])i.push(p,t,g),o.push(p/n,-g/n),a.push(0,1,0);r.push(u,u+1,u+2,u,u+2,u+3)}const s=new Bt;return s.setAttribute("position",new ct(i,3)),s.setAttribute("normal",new ct(a,3)),s.setAttribute("uv",new ct(o,2)),s.setIndex(r),s}function So(e,t,n,i,o){const a=O0(new Qt({map:i,color:o,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),r=new pt(F0(e,t,n),a);return r.receiveShadow=!0,r}const ii={vp:`
#include <fog_pars_vertex>
`,v:`
#include <fog_vertex>
`,fp:`
#include <fog_pars_fragment>
`,f:`
#include <fog_fragment>
`};function Ks(e){const t={value:0},n={value:new He(14136720)},i={value:new He(rp)};return{m:new Jt({fog:!0,transparent:!!e.puddle,depthWrite:!e.puddle,polygonOffset:!!e.puddle,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...Xo.clone(ve.fog),time:t,sky:n,deep:i,wet:er,flow:{value:e.flow}},vertexShader:`varying vec3 wp,vp;varying vec2 vUv;${ii.vp}
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;vp=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;${ii.v}}`,fragmentShader:`varying vec3 wp,vp;varying vec2 vUv;uniform float time,wet,flow;uniform vec3 sky,deep;${ii.fp}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){
vec2 p=wp.xz;float t=time;
float hx=cos(p.x*1.9+sin(p.y*.7)+t*.7)*.5+cos((p.x+p.y)*3.1-t*1.3)*.25;
float hz=cos((p.y+t*flow)*2.4+sin(p.x*1.3))*.6+cos((p.y*1.7-p.x*.6)+t*flow*1.6)*.3;
vec3 n=normalize(vec3(hx*.12,1.,hz*.12));
vec2 cell=floor(p/1.1);vec2 f=fract(p/1.1)-.5;float ph=fract(t*.9+hash(cell));
float ring=smoothstep(.05,0.,abs(length(f)-ph*.45))*(1.-ph)*wet;
n.xz+=normalize(f+.001)*ring*.35;n=normalize(n);
vec3 v=normalize(-vp);vec3 nw=n;n=normalize((viewMatrix*vec4(nw,0.)).xyz);
float fr=pow(1.-max(dot(n,v),0.),5.);
vec3 c=mix(deep,sky*.85,.015+.55*fr);
float streak=smoothstep(.93,1.,sin(p.x*4.+sin(p.y*.35+t*.2)*3.)*cos((p.y+t*flow*1.2)*.9));
c+=sky*streak*.05;
c+=vec3(1.,.93,.8)*pow(max(dot(reflect(-v,n),normalize((viewMatrix*vec4(-.72,.42,-.64,0.)).xyz)),0.),120.)*.35*(.5+.5*hx);
float a=1.;
${e.puddle?"float r=length(vUv-.5)*2.;a=wet*smoothstep(1.,.62,r)*.92;c=mix(c,sky*.75,.3);":""}
gl_FragColor=vec4(c,a);
${ii.f}
#include <colorspace_fragment>
}`}),time:t,sky:n}}function $s(e,t,n){e.onBeforeRender=(i,o)=>{n()||(t.time.value=performance.now()/1e3),o.fog&&t.sky.value.copy(o.fog.color)}}function L1(){const e=new Ba().load("/art/backdrops/backdrop-cathedral-mist.webp");return e.colorSpace=_n,e.wrapS=Pn,e}function O1(e){const t=[{r:175,h:46,rep:8,file:"hills-far",fade:.6,shift:0},{r:142,h:38,rep:7,file:"hills-near",fade:.42,shift:.37},{r:112,h:30,rep:6,file:"hills-near",fade:.22,shift:.71}],n=Zn.fog,i={value:1};for(const m of t){const h=[],w=[],x=[];for(let S=0;S<=160;S++){const E=S/160*Math.PI*2,D=Math.sin(E)*m.r,V=-5-Math.cos(E)*m.r,Y=S/160*m.rep+m.shift;if(h.push(D,-2,V,D,m.h-2,V),w.push(Y,0,Y,1),S){const Z=S*2-2;x.push(Z,Z+1,Z+3,Z,Z+3,Z+2)}}const I=new Bt;I.setAttribute("position",new ct(h,3)),I.setAttribute("uv",new ct(w,2)),I.setIndex(x);const U=new Ba().load(`/art/backdrops/backdrop-${m.file}.webp`);U.colorSpace=_n,U.wrapS=Pn;const F=new Jt({side:Dt,uniforms:{fogc:n,light:i,map:{value:U},fade:{value:m.fade}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;uniform float light;uniform float fade;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vUv);if(t.a<.4)discard;
float f=fade+(1.-fade)*.7*(1.-smoothstep(.0,.45,vUv.y));
gl_FragColor=vec4(mix(t.rgb*light,fogc,f),1.);
#include <colorspace_fragment>
}`}),N=new pt(I,F);N.renderOrder=-1,N.frustumCulled=!1,e.add(N)}Zn.tickers.push(()=>i.value=Math.min(1.1,Zn.light));{const m=[],h=[],w=[];for(let N=0;N<=96;N++){const S=N/96*Math.PI*2,E=Math.sin(S)*104,D=-5-Math.cos(S)*104,V=N/96*6;if(m.push(E,-1,D,E,11,D),h.push(V,0,V,1),N){const Y=N*2-2;w.push(Y,Y+1,Y+3,Y,Y+3,Y+2)}}const I=new Bt;I.setAttribute("position",new ct(m,3)),I.setAttribute("uv",new ct(h,2)),I.setIndex(w);const U=new Ba().load("/art/backdrops/backdrop-mist.webp");U.colorSpace=_n,U.wrapS=Pn;const F=new pt(I,new Jt({transparent:!0,depthWrite:!1,side:Dt,uniforms:{fogc:n,map:{value:U}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vUv);
gl_FragColor=vec4(mix(t.rgb,fogc,.6),t.a*.7);
#include <colorspace_fragment>
}`}));F.renderOrder=2,F.frustumCulled=!1,e.add(F)}const o=[],a=[],r=[],s=[],l=new He,c=(m,h,w,x,M)=>(o.push(m,h,w),a.push(M,x),r.push(l.r,l.g,l.b),o.length/3-1);l.set(5659720);const d=96;let f=[];for(let m=0;m<=d;m++){const h=m/d*Math.PI*2,w=Math.sin(h),x=-Math.cos(h),M=[c(w*88,-.35,-5+x*88,1,.3),c(w*114,-.35,-5+x*114,1,.8)];m&&s.push(f[0],M[0],M[1],f[0],M[1],f[1]),f=M}const u=new Bt;u.setAttribute("position",new ct(o,3)),u.setAttribute("uv",new ct(a,2)),u.setAttribute("tint",new ct(r,3)),u.setIndex(s);const p=new Jt({side:Dt,uniforms:{fogc:n,light:i},vertexShader:"attribute vec3 tint;varying vec2 vUv;varying vec3 vTint;void main(){vUv=uv;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vTint;uniform vec3 fogc;uniform float light;
void main(){float fade=vUv.x;float f=fade+(1.-fade)*.85*(1.-smoothstep(.0,.6,vUv.y));
gl_FragColor=vec4(mix(vTint*light,fogc,f),1.);
#include <colorspace_fragment>
}`}),g=new pt(u,p);g.renderOrder=-1,g.frustumCulled=!1,e.add(g);const v=new pt(new Xt(240,16),new Jt({transparent:!0,depthWrite:!1,uniforms:{fogc:n,map:{value:L1()}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vec2(vUv.x*2.,vUv.y));
float a=t.a*.85*smoothstep(0.,.25,vUv.x)*smoothstep(1.,.75,vUv.x);
gl_FragColor=vec4(mix(t.rgb,fogc*1.04,.55),a);
#include <colorspace_fragment>
}`}));v.position.set(-3,6.5,-97),v.renderOrder=3,e.add(v)}function F1(e,t){const i=new Float32Array(1280),o=new Float32Array(320*3);for(let u=0;u<320;u++)i.set([se(),se(),se(),.5+se()],u*4);const a=new Bt;a.setAttribute("position",new Rn(o,3)),a.setAttribute("seed",new Rn(i,4));const r={value:0},s={value:new Ne},l={value:400},c={value:1},d=new Jt({fog:!0,transparent:!0,depthWrite:!1,uniforms:{...Xo.clone(ve.fog),time:r,centre:s,scale:l,light:c},vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec3 centre;varying float vSpin;varying vec3 vCol;${ii.vp}
void main(){const float S=34.,H=11.;
float ph=fract(seed.z+time*seed.w*.035);
float y=H*(1.-ph*1.3);float ground=step(y,.03);y=max(y,.03);
vec2 wind=vec2(.9,.35)*(1.+.6*sin(time*.23+seed.z*3.));
vec2 sway=vec2(sin(time*1.3+seed.z*20.),cos(time*1.1+seed.x*9.))*.7*(1.-ground);
vec2 p=seed.xy*S+wind*time*(.5+seed.w*.3)*(1.-ground*.6)+sway;
p=centre.xz+mod(p-centre.xz+S*.5,S)-S*.5;
vec4 mvPosition=viewMatrix*vec4(p.x,y,p.y,1.);
gl_Position=projectionMatrix*mvPosition;
gl_PointSize=.16*scale/max(.5,-mvPosition.z);
vSpin=time*(2.+seed.w*2.)*(1.-ground*.9)+seed.x*6.;
vCol=mix(vec3(.86,.5,.16),vec3(.95,.74,.3),seed.y)*mix(1.,.7,seed.x);
${ii.v}}`,fragmentShader:`uniform float light;varying float vSpin;varying vec3 vCol;${ii.fp}
void main(){vec2 q=gl_PointCoord-.5;float c=cos(vSpin),s=sin(vSpin);q=mat2(c,-s,s,c)*q;
q.x*=1.+.6*abs(sin(vSpin*.7));
if(length(q*vec2(1.,2.3))>.48)discard;
gl_FragColor=vec4(vCol*light,1.);
${ii.f}
#include <colorspace_fragment>
}`}),f=new v0(a,d);f.frustumCulled=!1,f.onBeforeRender=(u,p,g)=>{t()||(r.value=performance.now()/1e3),s.value.copy(g.position),l.value=u.domElement.height*.5,c.value=Math.min(1.05,Zn.light)},e.add(f)}function B1(e,t,n,i,o){const a=Ln.find(A=>A.id==="mill"),r=wn("mill"),s=r.d/2+.2,l=r.d/2+2.6,c=[a.x+a.door*s,a.z-r.w/2-1.2,a.x+a.door*l,a.z-1.4],d=[[na.x0,-105,na.x1,105],[Math.min(c[0],c[2]),c[1],Math.max(c[0],c[2]),c[3]]],f=[...new Set([-92.5,92.5,...d.flatMap(A=>[A[0],A[2]])])].filter(A=>A>=-92.5&&A<=92.5).sort((A,T)=>A-T),u=[...new Set([-105,105,...d.flatMap(A=>[A[1],A[3]])])].filter(A=>A>=-105&&A<=105).sort((A,T)=>A-T),p=[];for(let A=0;A+1<f.length;A++)for(let T=0;T+1<u.length;T++){const P=(f[A]+f[A+1])/2,$=(u[T]+u[T+1])/2;d.some(([oe,ce,be,$e])=>P>oe&&P<be&&$>ce&&$<$e)||p.push([f[A],u[T],f[A+1],u[T+1]])}const g=n.clone();g.wrapS=g.wrapT=Pn;const v=new pt(F0(p,0,2.25),O0(new Qt({color:11117460,map:g,roughness:.8})));v.receiveShadow=!0,t.add(v);const m=1.6,h=[],w=[],x=[],M=(A,T)=>ei.some(P=>Math.abs(A-P.x)<P.w/2)&&T>Oi&&T<Fi,I=(A,T)=>Zi.some(P=>Math.abs(T-P)<ji/2)&&A>wa-1.3&&A<Ta+1.7;for(const A of ei)for(let T=Oi;T<Fi;T+=m){const P=T+m/2;ea(A.x,P)||An(A.x,P)||h.push([A.x-A.w/2,T,A.x+A.w/2,Math.min(Fi,T+m)])}for(const A of Zi)for(let T=wa;T<Ta;T+=m){const P=T+m/2;Aa(P)||ea(P,A)||An(P,A)||ei.some($=>Math.abs(P-$.x)<$.w/2)||h.push([T,A-ji/2,T+m,A+ji/2])}for(let A=et.x0;A<et.x1;A+=1){const T=Math.min(et.x1,A+1);for(let P=et.z0;P<et.z1;P+=1){const $=Math.min(et.z1,P+1);An((A+T)/2,(P+$)/2)||w.push([A,P,T,$])}}for(let A=-64;A<64;A+=2)Aa(A+1)||(x.push([A,-88.75,A+2,-84.2]),Math.abs(A+1)>3&&x.push([A,72,A+2,74.7]));t.add(So(h,.006,2,N1(),14209732)),t.add(So(w,.007,6.4,ni("/art/textures/tex-paving.webp"),14735560)),t.add(So(x,.006,3,cp(),13682864));const U=(A,T,P,$)=>{let oe=null;for(let ce=A;ce<=T;ce+=.4){const be=ce<T&&P(ce);be&&oe===null&&(oe=ce),!be&&oe!==null&&(ce-oe>.8&&$(oe,ce),oe=null)}},F=[],N=(A,T,P,$)=>{const oe=T-A,ce=(A+T)/2,be=($e,C,gt,Ve,Oe,Te)=>$==="z"?e.box(P+$e,Ve,ce,C,gt,oe,Oe,0,0,0,Te):e.box(ce,Ve,P+$e,oe,gt,C,Oe,0,0,0,Te);be(0,.26,.012,.012,3420202,"plain"),be(-.19,.12,.02,.014,6971990,"stone"),be(.19,.12,.02,.014,6971990,"stone"),F.push($==="z"?[P-.13,A,P+.13,T]:[A,P-.13,T,P+.13])},S=(A,T,P,$)=>{let oe=A;for(;oe<T-.3;){const ce=Math.min(T-oe,.8+se()*.6),be=.85+se()*.25,$e=new He(ln).multiplyScalar(be).getHex(),C=oe+ce/2;$==="z"?e.box(P,.055,C,.26,.11,ce-.05,$e,0,0,0,"stone"):e.box(C,.055,P,ce-.05,.11,.26,$e,0,0,0,"stone"),oe+=ce}};for(const A of ei){const T=P=>$=>!ea(P,$,.3)&&!An(P,$)&&!I(P,$);U(Oi,Fi,T(A.x),(P,$)=>N(P,$,A.x,"z"));for(const P of[-1,1]){const $=A.x+P*(A.w/2-.13);U(Oi,Fi,T($),(oe,ce)=>S(oe,ce,$,"z"))}}for(const A of Zi){const T=P=>$=>!Aa($)&&!ea($,P,.3)&&!An($,P)&&!M($,P);U(wa,Ta,T(A),(P,$)=>N(P,$,A,"x"));for(const P of[-1,1]){const $=A+P*(ji/2-.13);U(wa,Ta,T($),(oe,ce)=>S(oe,ce,$,"x"))}}for(const A of[et.z0,et.z1])U(et.x0,et.x1,T=>!ei.some(P=>Math.abs(T-P.x)<P.w/2+.2)&&!An(T,A),(T,P)=>S(T,P,A,"x"));for(const A of[et.x0,et.x1])U(et.z0,et.z1,T=>!Zi.some(P=>Math.abs(T-P)<ji/2+.2)&&!An(A,T),(T,P)=>S(T,P,A,"z"));for(const A of ei)for(const T of[et.z0-.5,et.z1+.5])if(A.x>et.x0&&A.x<et.x1){e.box(A.x,.016,T,.7,.02,.5,2367773);for(let P=0;P<4;P++)e.box(A.x-.27+P*.18,.028,T,.05,.02,.48,4867648)}const E=[];let D=0,V=0;for(;V<64&&D++<4e3;){const A=se()<.3,T=ei[Math.floor(se()*ei.length)],P=A?et.x0+se()*(et.x1-et.x0):T.x+(se()-.5)*(T.w-.8),$=A?et.z0+se()*(et.z1-et.z0):Oi+se()*(Fi-Oi);if(An(P,$)||Aa(P))continue;const oe=.35+se()*1.1,ce=.3+se()*.8,be=new Ya(1,18);be.rotateX(-Math.PI/2),be.scale(oe,1,ce),be.rotateY(se()*Math.PI),be.translate(P,.031,$),E.push(be),V++}for(const[A,T,P,$]of F){const oe=new Xt(P-A,$-T);oe.rotateX(-Math.PI/2),oe.translate((A+P)/2,.024,(T+$)/2);const ce=oe.getAttribute("uv"),be=P-A<$-T;for(let $e=0;$e<ce.count;$e++){const C=be?ce.getX($e):ce.getY($e);ce.setXY($e,C,.5)}E.push(oe)}const Y=Zs(E),Z=Ks({flow:.4,puddle:!0}),k=new pt(Y,Z.m);k.renderOrder=1,$s(k,Z,o),t.add(k),G1(t,i);let q=null;Zn.tickers.push(()=>{const A=i();A!==q&&(er.value=A?1:0,q=A)});const{x0:te,x1:X,water:pe,bed:G}=na,ee=Ks({flow:1.1}),ae=new Xt(X-te-.8,210),O=new Xt(Math.abs(c[2]-c[0])-.3,c[3]-c[1]-.3);ae.rotateX(-Math.PI/2),ae.translate((te+X)/2,pe,0),O.rotateX(-Math.PI/2),O.translate((c[0]+c[2])/2,-.45,(c[1]+c[3])/2);const K=new pt(Zs([ae,O]),ee.m);$s(K,ee,o),t.add(K),e.box((te+X)/2,G,0,X-te,.1,210,1977128);for(const[A,T]of[[te+.2,1],[X-.2,-1]]){e.box(A,(G+.05)/2,0,.4,.05-G,210,ln,0,0,0,"stone"),e.box(A+T*.21,pe+.12,0,.02,.3,210,3951154);for(let P=-104;P<104;){const $=1+se()*.7,oe=new He(10786948).multiplyScalar(.85+se()*.25).getHex();Zi.some(ce=>Math.abs(P+$/2-ce)<2.6)||e.box(A+T*.05,.07,P+$/2,.55,.14,$-.04,oe,0,0,0,"stone"),P+=$}}for(const[A,T]of[[-90,2.5],[76,2.6]]){e.box((te+X)/2,(G-.2)/2+.05,A,X-te,-G+.3,T,ln,0,0,0,"stone");const P=new ha;P.moveTo(-3,0),P.lineTo(3,0),P.lineTo(3,.2),P.absarc(0,.2,3,0,Math.PI,!1),P.lineTo(-3,0);const $=new Oo(P,10);$.scale(1,.25,1);for(const oe of[-1,1])e.add($.clone(),(te+X)/2,pe-.05,A+oe*(T/2+.02),922900,0,oe<0?Math.PI:0,0)}return O1(t),F1(t,o),z1}function z1(e,t){if(t?.fog){const n=t.fog.color;Zn.fog.value.copy(n),Zn.light=Math.max(.28,(n.r*.3+n.g*.59+n.b*.11)/D1)}for(const n of Zn.tickers)n()}function Zs(e){const t=[],n=[],i=[],o=[];for(const r of e){const s=t.length/3,l=r.getAttribute("position"),c=r.getAttribute("normal"),d=r.getAttribute("uv");for(let u=0;u<l.count;u++)t.push(l.getX(u),l.getY(u),l.getZ(u)),n.push(c.getX(u),c.getY(u),c.getZ(u)),i.push(d.getX(u),d.getY(u));const f=r.getIndex();if(f)for(let u=0;u<f.count;u++)o.push(s+f.getX(u));else for(let u=0;u<l.count;u++)o.push(s+u)}const a=new Bt;return a.setAttribute("position",new ct(t,3)),a.setAttribute("normal",new ct(n,3)),a.setAttribute("uv",new ct(i,2)),a.setIndex(o),a}function G1(e,t){const n={ruts:[],puddle:[],moss:[],damp:[],hands:[]},i=(r,s,l,c,d,f)=>{const u=new Xt(c,c);u.rotateX(-Math.PI/2),u.rotateY(d),u.translate(s,f,l),n[r].push(u)};for(let r=66;r>-82;r-=3.6)ea(0,r,1)||An(0,r)||i("ruts",.9,r,3.4,Math.PI/4,.016);for(let r=0;r<7;r++){const s=et.x0+2+se()*(et.x1-et.x0-4),l=et.z0+2+se()*(et.z1-et.z0-4);An(s,l)||i("puddle",s,l,1.6+se()*1.2,se()*Math.PI,.02)}const o=(r,s,l,c,d,f,u,p=!1)=>{const g=wn(s.id),v=new Xt(f,u);p&&v.scale(-1,1,1),l==="front"?(v.rotateY(s.door*Math.PI/2),v.translate(s.x+s.door*(g.d/2+.03),d+u/2,s.z+c)):v.translate(s.x+c,d+u/2,s.z+g.w/2+.03),n[r].push(v)};for(const r of Ln){const s=wn(r.id),l=1.1,c=s.w/2-l/2;o("moss",r,"front",-r.door*c,.02,l,l),o("moss",r,"front",r.door*c,.02,l,l,!0),o("damp",r,"side",(se()-.5)*(s.d-3),.05,2.4,1.5)}const a=Ln.find(r=>r.id==="mortuary");a&&o("hands",a,"side",0,1.1,1.4,1.4);for(const[r,s]of Object.entries(n)){if(!s.length)continue;const l=ni(`/art/decals/decal-${r}.webp`);l.wrapS=l.wrapT=Wo;const c=new pt(Ko(s),new Qt({map:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:r==="puddle"?.2:.9,opacity:r==="ruts"?.5:r==="puddle"?.55:1,color:r==="puddle"?4871e3:16777215}));c.renderOrder=1,c.receiveShadow=!0,r==="puddle"&&Zn.tickers.push(()=>c.visible=t()),e.add(c)}}const Tn=(e,t,n,i,o,a,r,s,l,c,d,f,u,p,g)=>({t:e,az:t,el:n,sun:i,sunPower:o,haze:a,top:r,glow:s,fog:l,fogDensity:c,hemiSky:d,hemiGround:f,hemiPower:u,exposure:p,lamps:g}),ya=[Tn(0,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Tn(300,200,18,10466518,.38,2899020,1121322,3820124,2042936,.014,8032179,2764854,1.2,1.1,1),Tn(360,95,2,15902330,.75,13081222,5334911,15970442,9276044,.0125,10135480,4603190,.85,1.1,.5),Tn(480,120,14,16765600,1.7,14073504,8363958,16767406,12562072,.0095,16769988,7040870,1.45,1.12,0),Tn(720,182,30,16773334,2.45,14273973,8366019,16773592,13222061,.007,16773340,8093810,1.7,1.08,0),Tn(960,235,15,16767395,2.15,14467482,8823732,16766364,13152914,.008,16770237,7761758,1.55,1.12,0),Tn(1050,255,5,16756066,1.75,14921092,8229796,16756848,13082240,.0092,16765606,7167824,1.3,1.16,.25),Tn(1125,268,-2,15764058,.55,13142648,5004920,15899242,9403e3,.0115,13215648,4077622,.95,1.18,.75),Tn(1170,280,-9,9412552,.4,5597322,2505306,9074064,4082530,.013,8360890,2961720,1.2,1.15,1),Tn(1320,140,24,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Tn(1440,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1)];function Gi(e,t,n){const i=(a,r)=>a>>r&255,o=a=>Math.round(i(e,a)+(i(t,a)-i(e,a))*n);return o(16)<<16|o(8)<<8|o(0)}const H1=(e,t,n)=>e+(t-e)*n;function V1(e,t,n){let i=(t-e+540)%360-180;return e+i*n}function W1(e,t){const n=(e%1440+1440)%1440;let i=0;for(;i<ya.length-2&&ya[i+1].t<=n;)i++;const o=ya[i],a=ya[i+1],r=(n-o.t)/(a.t-o.t),s=r*r*(3-2*r),l={t:n};for(const c of Object.keys(o))c!=="t"&&(c==="az"?l.az=V1(o.az,a.az,s):["sun","haze","top","glow","fog","hemiSky","hemiGround"].includes(c)?l[c]=Gi(o[c],a[c],s):l[c]=H1(o[c],a[c],s));return X1(l,t)}const js=9279388,k1=6253684;function X1(e,t){if(t==="rain"){const n=Math.max(0,Math.min(1,(e.el+4)/12));return{...e,sunPower:e.sunPower*.45,sun:Gi(e.sun,13161180,.35),haze:Gi(e.haze,js,.4*n),top:Gi(e.top,k1,.55*n),fog:Gi(e.fog,js,.45*n),fogDensity:e.fogDensity*1.45,hemiSky:Gi(e.hemiSky,12043209,.4),hemiPower:e.hemiPower*.82,exposure:e.exposure*.97}}return t==="dry"?{...e,el:e.el>0?e.el*.85:e.el,sunPower:e.sunPower*1.12,fogDensity:e.fogDensity*.85,exposure:e.exposure*1.02}:{...e,fogDensity:e.fogDensity*.95}}function Y1(e){const t=Math.max(e.el,6)*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}function q1(e){const t=e.el*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}const K1=[380,150,50],Ra=[3,10],Qs=.15,$1=.5;function Go(e){const t=e.dist<4?1.5:e.dist<8?1.2:1;return e.px*(e.weight??1)*t*(e.aimed?1.3:1)}function Z1(e){if(e.partner)return 0;const t=Go(e);for(let n=0;n<3;n++){const i=K1[n]*(e.cur<=n?1-Qs:1+Qs);if(t>i)return n}return 3}function j1(e){const t=e.map(Z1),n=t.slice(),i=e.map((a,r)=>r).sort((a,r)=>{const s=e[a].partner?1:0,l=e[r].partner?1:0;if(s!==l)return l-s;const c=Go(e[a])*(e[a].cur<=1?1.1:1);return Go(e[r])*(e[r].cur<=1?1.1:1)-c}),o=[0,0];for(const a of i){let r=t[a];const s=e[a];s.partner||(r===0&&o[0]>=Ra[0]&&(r=1),r===1&&o[1]>=Ra[1]&&(r=2),r>s.cur&&s.held<$1&&(r=s.cur),r===0&&o[0]>=Ra[0]&&(r=1),r===1&&o[1]>=Ra[1]&&(r=2)),r<=1&&o[r]++,n[a]=r}return n}function Q1(e,t,n,i){const o=i/(2*Math.tan(n*Math.PI/360));return e*o/Math.max(t,.1)}const Js=e=>Math.atan2(Math.sin(e),Math.cos(e));class im{constructor(t,n){this.host=t,this.state=n,op(),this.renderer=new tp({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=_n,this.renderer.toneMapping=h0,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ko,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,t.append(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-label","Veynholm"),_s("roof"),_s("stone"),this.floorTex=ni("/art/textures/tex-cobbles.webp"),this.mats={plain:new Qt({vertexColors:!0,roughness:.91,side:Dt}),roof:new Qt({map:ni("/art/textures/tex-rooftile.webp"),vertexColors:!0,roughness:.78}),ground:new Qt({vertexColors:!0,roughness:.85}),light:new Qt({vertexColors:!0,emissive:13799739,emissiveIntensity:.42})},this.mats.wood=new Qt({map:ni("/art/textures/tex-timber.webp"),vertexColors:!0,roughness:.87}),this.mats.plaster=new Qt({map:ni("/art/textures/tex-plaster.webp"),vertexColors:!0,roughness:.96,side:Dt}),this.mats.foliage=new Qt({map:ap(),vertexColors:!0,side:Dt,alphaTest:.39,roughness:.96}),this.scene.add(this.sky.g),this.pmrem=new Fo(this.renderer);const i=new pt(this.sky.g.geometry,this.sky.g.material);this.envScene.add(i),this.scene.background=new He(13675141),this.scene.fog=new pc(12823697,.0085),this.hemi=new mc(16770758,7439488,1.75),this.scene.add(this.hemi,this.roomLamp);for(let c=0;c<4;c++){const d=new Wr(16754768,0,12,1.7);this.lamps.push(d),this.scene.add(d)}this.sun=new m0(16764816,2.25),this.sun.position.set(-75,47,-48),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:.5,far:260}),this.sun.shadow.normalBias=.065,this.sun.shadow.bias=-15e-5,this.scene.add(this.sun,this.sun.target,this.exterior,this.room),this.makeTown();const o=new En(this.mats);o.box(0,-.12,0,3.8,.24,22,ln),o.box(0,3.24,0,4,.34,22,Ut);for(const c of[-1,1]){o.box(c*1.95,1.56,0,.26,3.2,22,ln),o.box(0,1.52,c*10.8,3.85,3.1,.2,ln);for(let d=-9;d<10;d+=3)o.box(c*1.73,1.49,d,.24,3,.26,J),o.beam([c*1.74,2.4,d],[c*.97,3.1,d],.18,J),c===1&&o.box(0,3.05,d,3.55,.23,.26,Ut)}for(const c of[-1,1]){for(let d=0;d<4;d++)o.box(0,.1+d*.105,c*(8.7+d*.44),1.85,.2+d*.21,.48,ln);o.box(0,1.35,c*10.62,1.78,2.55,.15,J),cn(o,-1.69,2.06,c*6.4)}tn(o,1.2,2.45),tn(o,1.15,3.52),this.tunnelRoom.add(o.done()),this.scene.add(this.tunnelRoom),this.tunnelRoom.visible=!1;const a=new Float32Array(360*6);for(let c=0;c<a.length;c+=6){let d=(se()-.5)*38,f=se()*19,u=(se()-.5)*38;a.set([d,f,u,d-.045,f+.43,u],c)}const r=new Bt;r.setAttribute("position",new Rn(a,3)),this.rain=new kr(r,new gc({color:15326930,transparent:!0,opacity:.26,depthWrite:!1})),this.scene.add(this.rain),this.actors=so.map(c=>w1(c.id));const s=new oa({map:A0(),transparent:!0,depthWrite:!1}),l=new Xt(1.05,1.1);this.actors.forEach(c=>{const d=new pt(l,s);d.rotation.x=-Math.PI/2,d.position.y=.038,c.g.add(d),c.contact=d,d.visible=c.level<=2,this.scene.add(c.g)}),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.renderer.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.disposing=!0}),this.renderer.domElement.addEventListener("webglcontextrestored",()=>{this.disposing=!1,this.draw(0)}),this.sync(!0),this.draw(0)}renderer;scene=new Xr;exterior=new gn;room=new gn;camera=new Ai(64,1,.08,280);mats;floorTex;sky=np();cart=new gn;awning=new gn;dog=new gn;stool=new gn;boat=new gn;actors=[];lodMode="auto";bench=null;timing={animate:0,render:0};frustum=new Ho;projScreen=new Nt;speaking=-1;clock=0;talkUntil=0;actorPlace="";shadowDue=-1;closeup=null;closeLast=0;closeRunning=!1;wheel=new gn;rain;sun;hemi;lamps=[];roomLamp=new Wr(16756838,0,11,1.7);townLanterns=[];roomLanterns=[];lastSun=new Ne;pmrem=null;envScene=new Xr;envTarget=null;envKey="";ground=null;last="";lastResident="";state;frame=0;distance=0;move={x:0,z:0};keys=new Set;paused=!0;motion=!0;quality=1;resolution=0;adaptive={samples:[],since:0};shadowAt=new Ne(1e9,0,0);sensitivity=1;onPlace=()=>{};onStep=()=>{};disposing=!1;indoor="";walkPhase=0;windowView=new Ri(240,192);windowMaterial=new oa({map:this.windowView.texture});tunnelRoom=new gn;roomAssets=null;ro=null;maxResolution(){const t=window.devicePixelRatio||1;return this.quality===0?Math.min(t,.68):Math.min(t,this.quality===2?2:1.4)}adapt(t){const n=this.adaptive;if(this.quality===0||t<=0||t>1||(n.samples.push(t*1e3),n.since+=t,n.samples.length>240&&n.samples.shift(),n.since<2))return;const i=[...n.samples].sort((l,c)=>l-c),o=i[Math.floor(i.length*.95)],a=this.maxResolution(),r=Math.min(1,a);let s=this.resolution;if(o>36?s=Math.max(r,this.resolution-.25):o<25&&(s=Math.min(a,this.resolution+.25)),n.since=0,n.samples.length=0,s!==this.resolution){this.resolution=s,this.renderer.setPixelRatio(s);const l=this.host.clientWidth||innerWidth,c=this.host.clientHeight||innerHeight;this.renderer.setSize(l,c,!1)}}resize(){const t=this.host.clientWidth||innerWidth,n=this.host.clientHeight||innerHeight;this.renderer.shadowMap.enabled=this.quality!==0;const i=this.quality===2?2048:1024;this.sun.shadow.mapSize.x!==i&&(this.sun.shadow.mapSize.set(i,i),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.renderer.shadowMap.needsUpdate=!0),this.resolution=Math.min(this.resolution,this.maxResolution()),(this.quality===0||this.resolution<1)&&(this.resolution=this.maxResolution()),this.renderer.setPixelRatio(this.resolution),this.renderer.setSize(t,n,!1),this.camera.far=this.quality===0?135:280,this.camera.aspect=t/n,this.camera.fov=t<n?Math.min(110,2*Math.atan(Math.tan(40*Math.PI/180)/(t/n))*180/Math.PI):64,this.camera.updateProjectionMatrix()}makeTown(){pp(this.mats);const t=new En(this.mats,!0);this.exterior.add(t.group),n1(t,this.exterior,this.floorTex),this.townLanterns=t.lanterns.slice(),this.scene.onBeforeRender=B1(t,this.exterior,this.floorTex,()=>this.state.weather==="rain",()=>!this.motion);const n=new En(this.mats);n.box(0,.82,0,1.48,.21,2.6,Ut);for(const p of[-1,1])n.box(p*.78,1.18,0,.1,.7,2.6,9005643),n.cyl(p*.91,.59,.22,.57,.57,.14,Ut,15,Math.PI/2),n.cyl(p*1.01,.59,.22,.4,.4,.055,9337184,12,Math.PI/2),n.beam([p*.53,.72,-1],[p*.63,.9,-3],.13);tn(n,0,.55,1),n.box(0,1.12,-.55,1,.42,.9,10718313),this.cart.add(n.done()),this.exterior.add(this.cart);const i=new En(this.mats),o=lo[0];i.box(0,(o.top+o.bottom)/2,0,3.8,o.top-o.bottom,.045,9926233);for(let p=0;p<7;p++)i.box(-1.72+p*.57,2.7,0,.58,.055,2.6,p%2?10706501:13085571,.17);i.beam([-1.9,0,-1.1],[-1.9,2.95,-1.1],.1),i.beam([1.9,0,-1.1],[1.9,2.95,-1.1],.1),this.awning.add(i.done()),this.awning.position.set(lo[0].x,0,lo[0].z),this.exterior.add(this.awning),$t(this.exterior,{x:0,z:0},{id:"market:bench",place:"market",inside:!1,name:Zt.bench,at:[1.4,0,-7.2]},p=>{p.box(0,.57,0,3.8,.18,.7,J);for(const g of[-1,1])p.box(g*1.4,.3,0,.22,.6,.6,J)}),$t(this.exterior,{x:0,z:0},{id:"market:tub",place:"market",inside:!1,name:Zt.tub,at:[3.9,0,-6.8]},p=>p.cyl(0,.35,0,.51,.39,.66,8477499,12));const a=new En(this.mats);a.box(0,.7,0,.72,.15,.68,8675391);for(const p of[-1,1])for(const g of[-1,1])a.beam([p*.32,.02,g*.3],[p*.25,.69,g*.24],.1);this.stool.add(a.done()),this.stool.position.set(-11.8,0,21),this.exterior.add(this.stool);const r=new En(this.mats);r.cyl(0,.1,0,.22,.13,.12,10583117,3),r.beam([0,.14,0],[0,.44,0],.022),this.boat.add(r.done()),this.exterior.add(this.boat);const s=new En(this.mats),l=new $n(.28,1);l.scale(.69,.86,1.55),s.add(l,0,.44,0,8873035),s.add(new $n(.19,1),0,.68,.34,9990222);for(const p of[-1,1])for(const g of[-1,1])s.beam([p*.11,.05,g*.21],[p*.13,.43,g*.21],.08,7361339);s.beam([0,.46,-.36],[0,.7,-.58],.065,7361339),this.dog.add(s.done()),this.exterior.add(this.dog);const c=new En(this.mats);for(const p of[-.54,.54])for(let g=0;g<20;g++){const v=g*Math.PI/10,m=(g+1)*Math.PI/10;c.beam([p,2.6*Math.cos(v),2.6*Math.sin(v)],[p,2.6*Math.cos(m),2.6*Math.sin(m)],.19),g%2===0&&c.beam([p,0,0],[p,2.6*Math.cos(v),2.6*Math.sin(v)],.13),p>0&&c.box(0,2.65*Math.cos(v),2.65*Math.sin(v),1.5,.42,.18,7361080,v)}this.wheel.add(c.done());const d=Ln.find(p=>p.id==="mill"),f=Sp(d);this.wheel.position.set(f.x,f.y,f.z);const u=zn(6.6,5.8,16767392,.42,"spokes",{angle:()=>this.wheel.rotation.x,spokes:20,sun:!0});u.position.set(d.x+d.door*(wn("mill").d/2+.03),f.y+.4,f.z+.3),u.rotation.y=d.door*Math.PI/2,this.exterior.add(u),this.exterior.add(this.wheel),t.done()}makeRoom(t){this.roomAssets&&(this.room.remove(this.roomAssets),this.roomAssets.traverse(c=>{if(c instanceof pt){c.geometry.dispose();const d=c.material;!Object.values(this.mats).includes(d)&&d!==this.windowMaterial&&d.dispose()}}));const{k:n,win:i}=i1(t,this.mats);this.roomLanterns=n.lanterns.map(([c,d,f])=>[c+t.x,d,f+t.z]);const o=new Ai(67,1.25,.1,180);o.position.set(t.x,2.4,t.z-wn(t.id).w/2-1.4),o.lookAt(t.x-.9,3.8,o.position.z-21);const a=this.renderer.getRenderTarget(),r=this.exterior.visible,s=this.sky.g.visible;this.room.visible=!1,this.exterior.visible=!0,this.sky.g.visible=!0,this.renderer.setRenderTarget(this.windowView),this.renderer.render(this.scene,o),this.renderer.setRenderTarget(a),this.exterior.visible=r,this.sky.g.visible=s,this.room.visible=!0;const l=new pt(new Xt(i.w,i.h),this.windowMaterial);l.position.set(i.x,i.y,i.z??-4.731),this.roomAssets=n.done(),this.roomAssets.add(l),this.room.add(this.roomAssets),this.room.position.set(t.x,0,t.z)}sync(t=!1){const n=this.state,i=n.flags.tunnel?"tunnel":n.inside?n.place:"outside";if(i!==this.last||t){if(n.inside&&!n.flags.tunnel){const a=Ln.find(s=>s.id===n.place),r=Rs(a);this.makeRoom(a),(Math.abs(n.x-a.x)>r.x||Math.abs(n.z-a.z)>r.z)&&(n.x=a.x,n.z=a.z+r.z-.6,n.yaw=0,n.pitch=0)}this.exterior.visible=!n.inside,this.sky.g.visible=!n.inside,this.room.visible=n.inside&&!n.flags.tunnel,this.tunnelRoom.visible=!!n.flags.tunnel,this.last=i,this.lastResident="",this.renderer.shadowMap.needsUpdate=!0}const o=i+"-"+Math.floor(n.time/2)+"-"+n.flags.fees+"-"+n.flags.leena;if(o!==this.lastResident){const a=t||this.actorPlace!==i;this.actorPlace=i,this.lastResident=o,this.placeActors(a)}}placeActors(t){if(this.bench){this.actors.forEach((a,r)=>{a.g.visible=r<this.bench.n,a.setShadows(!0)});return}const n=this.state,i=_a(n),o=new Map;for(let a=0;a<so.length;a++){const r=vc(n,a),s=this.actors[a];if(s.g.visible=!n.flags.tunnel&&(n.inside?r===n.place:!0),!s.g.visible)continue;const l=!n.inside&&!!Yr(n,a);s.setShadows(!l),o.set(r,[...o.get(r)??[],a])}for(const[a,r]of o){const s=qr(a),l=Ln.find(f=>f.id===a),c=!n.inside&&a==="market"?r.filter(f=>[5,19,20].includes(f)):[],d=U1(l??{id:a,x:s.x,z:s.z},n.inside,r.filter(f=>!c.includes(f)),f=>so[f].home);for(const[f,u]of d)this.actors[f].stand={x:n.inside?s.x+u.x:u.x,z:n.inside?s.z+u.z:u.z,y:0,face:u.face,pose:u.pose,seat:u.seat};for(const f of c){const u=this.actors[f];f===19&&i>=1047&&i<1095?u.stand=n.flags.room?{x:2.45,z:-7.05,y:0,face:-.2,pose:"sit",seat:.62}:{x:4.85,z:-5,y:0,face:-.2,pose:"sit",seat:.93}:f===19&&(u.stand={x:3.4,z:-2.6,y:0,face:-.6,pose:"work"}),f===20&&(u.stand={x:-6.3,z:-10.65,y:0,face:1.4,pose:"work"}),f===5&&(u.stand={x:4.5,z:-4.3,y:0,face:2.6,pose:"listen"})}}for(const a of this.actors){if(!a.g.visible||!a.stand)continue;const r=a.stand,s=Math.hypot(a.g.position.x-r.x,a.g.position.z-r.z)>12;(t||s)&&(a.g.position.set(r.x,r.y,r.z),a.yaw=r.face,a.headYaw=0,a.g.rotation.y=a.yaw,a.settle(this.drive(a,r.pose==="work"&&this.motion?"work":r.pose,0)))}this.renderer.shadowMap.needsUpdate=!0,this.shadowDue=this.clock+5}drive(t,n,i){return{mode:n,seat:t.stand?.seat,t:this.clock,dt:i,phase:t.phase,motion:this.motion,look:t.headYaw,lookUp:t.headPitch,speaking:!1}}setAimed(t,n){(typeof t=="number"?this.actors[t]:t)?.setAimed(n)}isSpeaking(t){return this.speaking===t||t===this.state.dialogue&&performance.now()/1e3<this.talkUntil}animateActor(t,n,i){if(!t.g.visible)return;const o=this.state,a=this.camera.position,r=o.inside?null:Yr(o,n),s=t.stand,l=t.g.position;let c=s?.pose??"idle",d=s?.face??t.yaw;if(this.bench){const v=Math.floor(n/6),m=n%6,h=2.2+v*4.5,w=this.bench,x=w.yaw+Math.PI+(m-2.5)*.2,M=w.x+Math.sin(x)*h,I=w.z+Math.cos(x)*h;if(n%2===0){const U=this.clock*.5+n;l.set(M+Math.cos(U)*.6,0,I+Math.sin(U)*.6),t.phase+=i*.5*.6/1.35*Math.PI*2,d=Math.atan2(-Math.sin(U),Math.cos(U)),c="walk"}else l.set(M,0,I),d=Math.atan2(a.x-M,a.z-I)+n%3*.6,c=n%3===0?"talk":this.motion?"work":"idle"}else if(r){const v=Math.hypot(r.x-l.x,r.z-l.z);v<2&&(t.phase+=v/1.35*Math.PI*2),l.set(r.x,0,r.z),d=r.yaw,c="walk"}else if(s){const v=s.x-l.x,m=s.z-l.z,h=Math.hypot(v,m);if(h>.04&&i>0){const w=Math.min(h,i*1.3);l.x+=v/h*w,l.z+=m/h*w,l.y=h<.5?s.y:0,t.phase+=w/1.35*Math.PI*2,d=Math.atan2(v,m),c="walk"}else l.y=s.y}{const v=l.x-a.x,m=l.z-a.z,h=Math.hypot(v,m);if(h<.85){const w=h>.01?.85/h:0;l.x=a.x+(w?v*w:.85),l.z=a.z+m*w}}const f=Math.hypot(a.x-l.x,a.z-l.z),u=f<4&&c!=="walk",p=this.isSpeaking(n);if(this.lodMode==="legacy"&&t.setLod(f>22?2:1),u){const v=Math.atan2(a.x-l.x,a.z-l.z);c!=="sit"&&(d=v,c=p?"talk":"listen");const m=Js(v-t.yaw);t.headYaw+=(xa.clamp(m,-1.2,1.2)-t.headYaw)*(1-Math.exp(-i*14)),t.headPitch+=(xa.clamp((a.y-1.6*t.g.scale.y-l.y)/Math.max(f,.5),-.4,.4)-t.headPitch)*(1-Math.exp(-i*8))}else t.headYaw+=(0-t.headYaw)*(1-Math.exp(-i*4)),t.headPitch+=(0-t.headPitch)*(1-Math.exp(-i*4));t.yaw+=Js(d-t.yaw)*(1-Math.exp(-i*(c==="walk"?10:5))),t.g.rotation.y=t.yaw,u&&(t.headYaw=xa.clamp(t.headYaw,-1.2,1.2));const g=this.drive(t,c,i);g.speaking=p,t.animate(g),t.faceTick(i,p,f<9)}updateLods(t){const n=this.camera,i=n.getWorldDirection(new Ne),o=this.renderer.getDrawingBufferSize(new en).y,a=[],r=[],s=this.state.dialogue;this.actors.forEach((l,c)=>{if(!l.g.visible)return;l.held+=t;const d=l.g.position,f=d.x-n.position.x,u=d.z-n.position.z,p=f*i.x+(d.y+.9-n.position.y)*i.y+u*i.z;a.push(l),r.push({px:p>.2?Q1(1.7*l.g.scale.y,p,n.fov,o):0,dist:Math.hypot(f,u),partner:s>=0&&s===c,aimed:l.aimed,weight:_c[c]?1:1.25,cur:l.level,held:l.held})}),j1(r).forEach((l,c)=>a[c].setLod(l))}stats(){const t=this.renderer.info.render,n=[0,0,0,0],i=new x0;this.projScreen.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projScreen);let o=0,a=0;for(const r of this.actors)r.g.visible&&(i.center.copy(r.g.position).y+=.9,i.radius=1,this.frustum.intersectsSphere(i)&&(o++,n[r.level]++,a+=r.triangles));return{calls:t.calls,triangles:t.triangles,visible:o,lods:n,figureTris:a,pixelRatio:this.renderer.getPixelRatio(),animateMs:this.timing.animate,renderMs:this.timing.render}}benchCrowd(t,n=!1){const i=this.state;this.bench=t>0?{n:t,x:i.x,z:i.z,yaw:i.yaw}:null,this.lodMode=n?"legacy":"auto",this.lastResident="",this.sync(!0)}look(t,n){this.paused||(this.state.yaw-=t*.004*this.sensitivity,this.state.pitch=xa.clamp(this.state.pitch-n*.003*this.sensitivity,-1.13,1.13))}allowed(t,n){if(this.state.flags.tunnel)return Math.abs(t)<1.52&&Math.abs(n)<10.3;if(this.state.inside){const i=qr(this.state.place),o=Rs(Ln.find(a=>a.id===this.state.place));return Math.abs(t-i.x)<o.x&&Math.abs(n-i.z)<o.z}return!o1(t,n)}draw(t){if(this.disposing)return;const n=this.state;this.sync();const i=n.time*.17,o=_a(n),a=n.weather==="rain";this.sky.g.visible=!n.inside&&this.quality!==0,this.sky.g.position.set(n.x,0,n.z),this.sky.uniforms.time.value=n.time;{const d=Eo(J1,(o-1095)/7);this.cart.position.set(d.x,0,d.z),this.cart.rotation.y=o<1095?.18:o>=1102?.6:d.yaw}this.awning.rotation.x=a&&o>=1059&&o<1095&&!n.flags.pole?.12:0;{const d=o<1061?Eo(em,(o-1059)/2):Eo(tm,(o-1061)/7);this.dog.position.set(d.x,0,d.z),this.dog.rotation.y=o<1059?1:o>=1068?-.8:d.yaw}this.stool.rotation.z=Math.floor(n.time/1440)===0?-.08:0,this.boat.visible=Math.floor(n.time/1440)>0,this.boat.position.set(Math.floor(n.time/1440)>1?-34:-11.5,.04,Math.floor(n.time/1440)>1?18:21.3);let r=this.move.x+(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=this.move.z+(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0);if(!this.paused&&!n.chair&&(r||s)){const d=Math.max(1,Math.hypot(r,s)),f=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.move.x,this.move.z)>.95,u=t*(f?5.4:3.4)/d,p=(Math.cos(n.yaw)*r-Math.sin(n.yaw)*s)*u,g=(-Math.sin(n.yaw)*r-Math.cos(n.yaw)*s)*u;if(this.allowed(n.x+p,n.z)&&(n.x+=p),this.allowed(n.x,n.z+g)&&(n.z+=g),this.distance+=u,this.distance>.95&&(this.distance=0,this.onStep()),!n.inside){const v=this.nearest();v!==n.place&&(n.place=v,n.visited.includes(v)||n.visited.push(v),this.onPlace())}}this.camera.position.set(n.x,n.chair?1.12:1.68,n.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(n.pitch,n.yaw,0,"YXZ"),this.wheel.rotation.x=_a(n)<1090?i*3.1:i*.65,this.rain.visible=!n.inside&&n.weather==="rain"&&this.quality!==0&&this.motion,this.rain.visible&&this.rain.position.set(n.x,4-n.time*15%8,n.z),this.closeup=null,this.clock+=t,this.shadowDue>0&&this.clock>this.shadowDue&&(this.shadowDue=-1,this.renderer.shadowMap.needsUpdate=!0);const l=performance.now();this.actors.forEach((d,f)=>this.animateActor(d,f,t)),this.lodMode==="auto"&&this.updateLods(t),this.bench&&(this.renderer.shadowMap.needsUpdate=!0);const c=performance.now();this.applyLight(),this.adapt(t),this.renderer.render(this.scene,this.camera),this.timing.animate=c-l,this.timing.render=performance.now()-c}applyLight(){const t=this.state,n=_a(t),i=W1(n,t.weather),o=Y1(i),a=q1(i),r=this.scene.fog,s=this.scene.background,l=this.quality===0,c=this.mats.light;this.renderer.toneMappingExposure=i.exposure,this.sun.color.set(i.sun);const d=h=>Math.round(h/8)*8;(d(t.x)!==this.shadowAt.x||d(t.z)!==this.shadowAt.z)&&(this.shadowAt.set(d(t.x),0,d(t.z)),this.renderer.shadowMap.needsUpdate=!0),this.sun.target.position.copy(this.shadowAt),this.sun.target.updateMatrixWorld(),this.sun.position.set(o[0]*110,o[1]*110,o[2]*110).add(this.shadowAt);const f=new Ne(...o);f.dot(this.lastSun)<Math.cos(2*Math.PI/180)&&(this.lastSun.copy(f),this.renderer.shadowMap.needsUpdate=!0),c.emissiveIntensity=.42+1.6*i.lamps;const u=Math.max(0,Math.min(1,(i.el+3)/15));if(t.inside&&!t.flags.tunnel){this.sun.intensity=.25+.35*u*(t.weather==="rain"?.6:1),this.hemi.color.set(14205604),this.hemi.groundColor.set(2760985),this.hemi.intensity=.28+.3*u;const h=this.roomLanterns[0];this.roomLamp.intensity=l?0:9+5*(1-u),h&&this.roomLamp.position.set(h[0],h[1]+.05,h[2]),this.scene.environmentIntensity=.12,s.set(2761241),r.color.set(2761241),r.density=.02,this.renderer.toneMappingExposure=1.12;for(const w of this.lamps)w.intensity=0;return}if(this.roomLamp.intensity=0,this.scene.environmentIntensity=.55,t.flags.tunnel){this.scene.environmentIntensity=.05,this.sun.intensity=.05,this.hemi.intensity=.22;const h=new Ne(-1.69,2.06,t.z>0?6.4:-6.4);this.lamps[0].position.copy(h),this.lamps[0].intensity=l?0:10;for(const w of this.lamps.slice(1))w.intensity=0;s.set(1446671),r.color.set(1446671),r.density=.05;return}this.sun.intensity=i.sunPower,this.hemi.color.set(i.hemiSky),this.hemi.groundColor.set(i.hemiGround),this.hemi.intensity=i.hemiPower,s.set(i.fog),r.color.set(i.fog),r.density=i.fogDensity;const p=this.sky.uniforms;p.haze.value.set(i.haze),p.zenith.value.set(i.top),p.light.value.set(i.glow),p.sunDir.value.set(...a);const g=(h,w)=>Math.exp(-(((n-h)/w)**2));if(p.band.value=Math.min(1,.95*g(1080,75)+.55*g(380,55)),p.cover.value=t.weather==="rain"?.95:t.weather==="wind"?.55:.2,p.night.value=Math.max(0,Math.min(1,(-i.el-4)/8)),this.updateEnvironment(n,t.weather),this.ground){const h=this.ground.material,w=t.weather==="rain";h.roughness=w?.36:.74,h.metalness=w?.12:0,h.color.set(w?9341570:12762544)}const m=!l&&i.lamps>.05?this.townLanterns.map(h=>({p:h,d:(h[0]-t.x)**2+(h[2]-t.z)**2})).sort((h,w)=>h.d-w.d).slice(0,this.quality===2?4:2):[];this.lamps.forEach((h,w)=>{const x=m[w];h.intensity=x?26*i.lamps:0,x&&h.position.set(x.p[0],x.p[1]-.1,x.p[2])})}updateEnvironment(t,n){if(!this.pmrem||this.quality===0){this.scene.environment=null;return}const i=n+":"+Math.floor(t/6);if(i===this.envKey)return;this.envKey=i;const o=this.envTarget;this.envTarget=this.pmrem.fromScene(this.envScene,0,.1,400),this.scene.environment=this.envTarget.texture,o?.dispose()}sketch(){this.draw(0);const t=document.createElement("canvas");t.width=300,t.height=160;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(this.renderer.domElement,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data,a=new Float32Array(t.width*t.height);for(let r=0;r<a.length;r++)a[r]=.28*o[r*4]+.55*o[r*4+1]+.17*o[r*4+2];for(let r=0;r<t.height;r++)for(let s=0;s<t.width;s++){const l=r*t.width+s,c=Math.abs(a[l]-a[Math.max(0,l-1)])+Math.abs(a[l]-a[Math.max(0,l-t.width)]),d=Math.min(1,c/65+(a[l]<115&&(s+r)%6===0?.34:0));o[l*4]=229-136*d,o[l*4+1]=211-135*d,o[l*4+2]=170-115*d}return n.putImageData(i,0,0),t.toDataURL("image/webp",.68)}frameResident(t){this.sync();const n=this.actors[t];if(!n?.g.visible)return;const i=this.state,o=n.g.position,a=this.host.clientWidth<700,r=new Ai(a?50:42,this.camera.aspect,.08,280);let s=i.x-o.x,l=i.z-o.z;const c=Math.hypot(s,l);c<.2?(s=Math.sin(n.yaw),l=Math.cos(n.yaw)):(s/=c,l/=c),n.yaw=Math.atan2(s,l),n.g.rotation.y=n.yaw,n.headYaw=0,n.headPitch=0,n.setLod(0),n.face.sharpen(),this.talkUntil=performance.now()/1e3+2.6;const d=n.stand?.pose==="sit"?"sit":"talk";n.settle(this.drive(n,d,0)),n.g.updateMatrixWorld(!0);const f=n.bones[2].getWorldPosition(new Ne);f.y+=.16*n.g.scale.y;const u=a?1.45:1.6;r.position.set(f.x+s*u+l*.16,f.y+.02,f.z+l*u-s*.16);const p=a?0:.45;r.lookAt(f.x-l*p,f.y-(a?.34:.12),f.z+s*p),r.updateProjectionMatrix(),this.closeup={id:t,cam:r},this.renderer.render(this.scene,r),this.closeRunning||(this.closeRunning=!0,this.closeLast=performance.now(),requestAnimationFrame(this.closeTick))}closeTick=t=>{const n=this.closeup;if(!n||this.disposing||!this.renderer.domElement.isConnected||!document.querySelector(".conversation")){this.closeRunning=!1;return}const i=(t-this.closeLast)/1e3;if(i>=1/24){this.closeLast=t;const o=this.actors[n.id],a=this.isSpeaking(n.id),r=o.stand?.pose==="sit"?"sit":a?"talk":"listen";this.clock+=Math.min(i,.1);const s=this.drive(o,r,Math.min(i,.1));s.speaking=a;const l=o.faceTick(Math.min(i,.1),a,!0);(this.motion||l||a)&&(o.animate(s),this.renderer.render(this.scene,n.cam))}requestAnimationFrame(this.closeTick)};dispose(){this.disposing=!0,this.ro?.disconnect(),this.windowView.dispose(),this.windowMaterial.dispose();const t=new Set,n=new Set,i=new Set;this.scene.traverse(o=>{if(o instanceof pt||o instanceof kr){t.add(o.geometry);for(const a of Array.isArray(o.material)?o.material:[o.material]){n.add(a);for(const r of Object.values(a))r instanceof p0&&i.add(r)}}});for(const o of t)o.dispose();for(const o of n)o.dispose();for(const o of i)o.dispose();this.sun.shadow.map?.dispose(),this.envTarget?.dispose(),this.pmrem?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}nearest(){let t="market",n=1/0;for(const i of g0){const o=Lo(i,1),a=Math.hypot(this.state.x-o.x,this.state.z-o.z);a<n&&(n=a,t=i.id)}return t}doorRange(){const t=Ln.find(i=>i.id===this.state.place);if(!t)return!1;const n=Lo(t,1.2);return Math.hypot(this.state.x-n.x,this.state.z-n.z)<4.6}}const J1=[{x:4.9,z:-5},{x:2,z:2},{x:1.2,z:14},{x:.8,z:30},{x:-11.6,z:39}],em=[{x:-4,z:5.4},{x:-8.5,z:8.8}],tm=[{x:-8.5,z:8.8},{x:-2,z:2},{x:4.8,z:-6.5}];function Eo(e,t){const n=e.slice(1).map((c,d)=>Math.hypot(c.x-e[d].x,c.z-e[d].z)),i=n.reduce((c,d)=>c+d,0);let o=Math.min(1,Math.max(0,t))*i,a=0;for(;a<n.length-1&&o>n[a];)o-=n[a++];const r=e[a],s=e[a+1],l=n[a]?Math.min(1,o/n[a]):0;return{x:r.x+(s.x-r.x)*l,z:r.z+(s.z-r.z)*l,yaw:Math.atan2(s.x-r.x,s.z-r.z)}}export{im as World};
