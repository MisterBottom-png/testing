import{c as W0,N as ii,S as _n,C as He,F as Ha,M as Dt,V as Ne,R as k0,a as hn,w as Ea,W as sr,b as Ri,d as Ft,L as Ji,H as Wo,U as Ci,D as Ut,B as vn,e as oo,f as ko,p as X0,g as ao,h as ki,i as pt,O as Y0,P as Ai,j as ro,k as so,E as q0,l as tn,A as K0,m as ta,n as qn,o as Lo,q as Va,r as lo,s as co,t as Js,u as $0,v as en,x as yi,y as Xo,z as Bt,G as Rn,I as Vi,J as Bi,K as Oo,Q as Z0,T as j0,X as Ki,Y as Q0,Z as J0,_ as el,$ as tl,a0 as nl,a1 as il,a2 as ol,a3 as al,a4 as rl,a5 as sl,a6 as ll,a7 as cl,a8 as fl,a9 as dl,aa as ul,ab as hl,ac as Wa,ad as Pn,ae as na,af as xo,ag as pl,ah as no,ai as ml,aj as gl,ak as vl,al as _l,am as e0,an as xl,ao as Ml,ap as bl,aq as Sl,ar as st,as as El,at as wl,au as Tl,av as ka,aw as kn,ax as Fo,ay as t0,az as n0,aA as i0,aB as Xt,aC as Al,aD as yl,aE as Rl,aF as Cl,aG as o0,aH as wi,aI as Pl,aJ as Il,aK as Ul,aL as a0,aM as Dl,aN as r0,aO as s0,aP as ia,aQ as oa,aR as aa,aS as ra,aT as bt,aU as lr,aV as cr,aW as fr,aX as dr,aY as ur,aZ as hr,a_ as pr,a$ as mr,b0 as gr,b1 as vr,b2 as _r,b3 as xr,b4 as Mr,b5 as br,b6 as Sr,b7 as Er,b8 as wr,b9 as Tr,ba as Ar,bb as yr,bc as Rr,bd as Cr,be as Pr,bf as Ir,bg as Ur,bh as Dr,bi as Nr,bj as Lr,bk as wa,bl as Ta,bm as Aa,bn as ya,bo as Ra,bp as Ca,bq as Pa,br as Nl,bs as Or,bt as Ll,bu as Io,bv as Ol,bw as Fr,bx as Br,by as Ia,bz as Ua,bA as Da,bB as Fl,bC as l0,bD as Xa,bE as Bl,bF as zl,bG as c0,bH as zr,bI as Ge,bJ as Gr,bK as f0,bL as Gl,bM as d0,bN as Hl,bO as Hr,bP as dn,bQ as Vl,bR as Wl,bS as kl,bT as Xl,bU as Yl,bV as u0,bW as ql,bX as Kl,bY as $l,bZ as Zl,b_ as jl,b$ as h0,c0 as Ql,c1 as Jl,c2 as ec,c3 as tc,c4 as nc,c5 as ic,c6 as Bo,c7 as ci,c8 as zt,c9 as gn,ca as si,cb as lt,cc as Tt,cd as Jt,ce as mo,cf as Ya,cg as p0,ch as oc,ci as ac,cj as En,ck as At,cl as m0,cm as Na,cn as Pi,co as Kn,cp as La,cq as g0,cr as Yo,cs as v0,ct as On,cu as rc,cv as sc,cw as Tn,cx as lc,cy as cc,cz as fc,cA as Vr,cB as _0,cC as dc,cD as x0,cE as uc,cF as hc,cG as pc,cH as Wr,cI as kr,cJ as mc,cK as sa,cL as Xr,cM as la,cN as Mo,cO as gc,cP as Yr,cQ as qr,cR as bo,cS as vc}from"./index-CY8gPsDS.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function M0(){let e=null,t=!1,n=null,i=null;function a(o,r){n(o,r),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function _c(e){const t=new WeakMap;function n(s,l){const c=s.array,h=s.usage,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),s.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,c){const h=l.array,f=l.updateRanges;if(e.bindBuffer(c,s),f.length===0)e.bufferSubData(c,0,h);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const v=f[m];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=t.get(s);(!h||h.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:o,update:r}}var xc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mc=`#ifdef USE_ALPHAHASH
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
#endif`,bc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ec=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tc=`#ifdef USE_AOMAP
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
#endif`,Ac=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yc=`#ifdef USE_BATCHING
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
#endif`,Rc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ic=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uc=`#ifdef USE_IRIDESCENCE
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
#endif`,Dc=`#ifdef USE_BUMPMAP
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
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vc=`#define PI 3.141592653589793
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
} // validated`,Wc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kc=`vec3 transformedNormal = objectNormal;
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
#endif`,Xc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$c="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jc=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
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
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,df=`uniform bool receiveShadow;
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
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,_f=`struct PhysicalMaterial {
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,id=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,ad=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ld=`#ifdef USE_SKINNING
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
#endif`,cd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,pd=`#ifdef USE_TRANSMISSION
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
#endif`,md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_d=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Md=`uniform sampler2D t2D;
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
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`#include <common>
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
}`,Ad=`#if DEPTH_PACKING == 3200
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
}`,yd=`#define DISTANCE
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
}`,Rd=`#define DISTANCE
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`uniform float scale;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Ld=`#define LAMBERT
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
}`,Od=`#define LAMBERT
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
}`,Fd=`#define MATCAP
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
}`,Bd=`#define MATCAP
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
}`,zd=`#define NORMAL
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
}`,Gd=`#define NORMAL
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
}`,Hd=`#define PHONG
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
}`,Vd=`#define PHONG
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
}`,Wd=`#define STANDARD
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
}`,kd=`#define STANDARD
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
}`,Xd=`#define TOON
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
}`,Yd=`#define TOON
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
}`,qd=`uniform float size;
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
}`,Kd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Zd=`uniform vec3 color;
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
}`,jd=`uniform float rotation;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:xc,alphahash_pars_fragment:Mc,alphamap_fragment:bc,alphamap_pars_fragment:Sc,alphatest_fragment:Ec,alphatest_pars_fragment:wc,aomap_fragment:Tc,aomap_pars_fragment:Ac,batching_pars_vertex:yc,batching_vertex:Rc,begin_vertex:Cc,beginnormal_vertex:Pc,bsdfs:Ic,iridescence_fragment:Uc,bumpmap_pars_fragment:Dc,clipping_planes_fragment:Nc,clipping_planes_pars_fragment:Lc,clipping_planes_pars_vertex:Oc,clipping_planes_vertex:Fc,color_fragment:Bc,color_pars_fragment:zc,color_pars_vertex:Gc,color_vertex:Hc,common:Vc,cube_uv_reflection_fragment:Wc,defaultnormal_vertex:kc,displacementmap_pars_vertex:Xc,displacementmap_vertex:Yc,emissivemap_fragment:qc,emissivemap_pars_fragment:Kc,colorspace_fragment:$c,colorspace_pars_fragment:Zc,envmap_fragment:jc,envmap_common_pars_fragment:Qc,envmap_pars_fragment:Jc,envmap_pars_vertex:ef,envmap_physical_pars_fragment:uf,envmap_vertex:tf,fog_vertex:nf,fog_pars_vertex:of,fog_fragment:af,fog_pars_fragment:rf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:ff,lights_pars_begin:df,lights_toon_fragment:hf,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:vf,lights_physical_pars_fragment:_f,lights_fragment_begin:xf,lights_fragment_maps:Mf,lights_fragment_end:bf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:wf,logdepthbuf_vertex:Tf,map_fragment:Af,map_pars_fragment:yf,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:If,morphinstance_vertex:Uf,morphcolor_vertex:Df,morphnormal_vertex:Nf,morphtarget_pars_vertex:Lf,morphtarget_vertex:Of,normal_fragment_begin:Ff,normal_fragment_maps:Bf,normal_pars_fragment:zf,normal_pars_vertex:Gf,normal_vertex:Hf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:Yf,opaque_fragment:qf,packing:Kf,premultiplied_alpha_fragment:$f,project_vertex:Zf,dithering_fragment:jf,dithering_pars_fragment:Qf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:ed,shadowmap_pars_fragment:td,shadowmap_pars_vertex:nd,shadowmap_vertex:id,shadowmask_pars_fragment:od,skinbase_vertex:ad,skinning_pars_vertex:rd,skinning_vertex:sd,skinnormal_vertex:ld,specularmap_fragment:cd,specularmap_pars_fragment:fd,tonemapping_fragment:dd,tonemapping_pars_fragment:ud,transmission_fragment:hd,transmission_pars_fragment:pd,uv_pars_fragment:md,uv_pars_vertex:gd,uv_vertex:vd,worldpos_vertex:_d,background_vert:xd,background_frag:Md,backgroundCube_vert:bd,backgroundCube_frag:Sd,cube_vert:Ed,cube_frag:wd,depth_vert:Td,depth_frag:Ad,distanceRGBA_vert:yd,distanceRGBA_frag:Rd,equirect_vert:Cd,equirect_frag:Pd,linedashed_vert:Id,linedashed_frag:Ud,meshbasic_vert:Dd,meshbasic_frag:Nd,meshlambert_vert:Ld,meshlambert_frag:Od,meshmatcap_vert:Fd,meshmatcap_frag:Bd,meshnormal_vert:zd,meshnormal_frag:Gd,meshphong_vert:Hd,meshphong_frag:Vd,meshphysical_vert:Wd,meshphysical_frag:kd,meshtoon_vert:Xd,meshtoon_frag:Yd,points_vert:qd,points_frag:Kd,shadow_vert:$d,shadow_frag:Zd,sprite_vert:jd,sprite_frag:Qd},ve={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new tn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new tn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ln={basic:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:dn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:dn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:dn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:dn([ve.points,ve.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:dn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:dn([ve.common,ve.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:dn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:dn([ve.sprite,ve.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:dn([ve.common,ve.displacementmap,{referencePosition:{value:new Ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:dn([ve.lights,ve.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ln.physical={uniforms:dn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new tn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new tn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new tn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const So={r:0,b:0,g:0},ui=new Ge,Jd=new Dt;function eu(e,t,n,i,a,o,r){const s=new He(0);let l=o===!0?0:1,c,h,f=null,d=0,m=null;function g(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?n:t).get(b)),b}function v(x){let b=!1;const P=g(x);P===null?u(s,l):P&&P.isColor&&(u(P,1),b=!0);const I=e.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(x,b){const P=g(b);P&&(P.isCubeTexture||P.mapping===Xo)?(h===void 0&&(h=new pt(new so(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:zr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),ui.copy(b.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jd.makeRotationFromEuler(ui)),h.material.toneMapped=Ft.getTransfer(P.colorSpace)!==bt,(f!==P||d!==P.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,f=P,d=P.version,m=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new pt(new Xt(2,2),new en({name:"BackgroundMaterial",uniforms:zr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(P.colorSpace)!==bt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||d!==P.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,f=P,d=P.version,m=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,b){x.getRGB(So,c0(e)),i.buffers.color.setClear(So.r,So.g,So.b,b,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,b=1){s.set(x),l=b,u(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(s,l)},render:v,addToRenderList:p,dispose:w}}function tu(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null);let o=a,r=!1;function s(E,D,V,Y,K){let k=!1;const q=f(Y,V,D);o!==q&&(o=q,c(o.object)),k=m(E,Y,V,K),k&&g(E,Y,V,K),K!==null&&t.update(K,e.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,b(E,D,V,Y),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return e.createVertexArray()}function c(E){return e.bindVertexArray(E)}function h(E){return e.deleteVertexArray(E)}function f(E,D,V){const Y=V.wireframe===!0;let K=i[E.id];K===void 0&&(K={},i[E.id]=K);let k=K[D.id];k===void 0&&(k={},K[D.id]=k);let q=k[Y];return q===void 0&&(q=d(l()),k[Y]=q),q}function d(E){const D=[],V=[],Y=[];for(let K=0;K<n;K++)D[K]=0,V[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:Y,object:E,attributes:{},index:null}}function m(E,D,V,Y){const K=o.attributes,k=D.attributes;let q=0;const J=V.getAttributes();for(const X in J)if(J[X].location>=0){const H=K[X];let ie=k[X];if(ie===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),H===void 0||H.attribute!==ie||ie&&H.data!==ie.data)return!0;q++}return o.attributesNum!==q||o.index!==Y}function g(E,D,V,Y){const K={},k=D.attributes;let q=0;const J=V.getAttributes();for(const X in J)if(J[X].location>=0){let H=k[X];H===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(H=E.instanceColor));const ie={};ie.attribute=H,H&&H.data&&(ie.data=H.data),K[X]=ie,q++}o.attributes=K,o.attributesNum=q,o.index=Y}function v(){const E=o.newAttributes;for(let D=0,V=E.length;D<V;D++)E[D]=0}function p(E){u(E,0)}function u(E,D){const V=o.newAttributes,Y=o.enabledAttributes,K=o.attributeDivisors;V[E]=1,Y[E]===0&&(e.enableVertexAttribArray(E),Y[E]=1),K[E]!==D&&(e.vertexAttribDivisor(E,D),K[E]=D)}function w(){const E=o.newAttributes,D=o.enabledAttributes;for(let V=0,Y=D.length;V<Y;V++)D[V]!==E[V]&&(e.disableVertexAttribArray(V),D[V]=0)}function x(E,D,V,Y,K,k,q){q===!0?e.vertexAttribIPointer(E,D,V,K,k):e.vertexAttribPointer(E,D,V,Y,K,k)}function b(E,D,V,Y){v();const K=Y.attributes,k=V.getAttributes(),q=D.defaultAttributeValues;for(const J in k){const X=k[J];if(X.location>=0){let pe=K[J];if(pe===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),pe!==void 0){const H=pe.normalized,ie=pe.itemSize,le=t.get(pe);if(le===void 0)continue;const G=le.buffer,te=le.type,y=le.bytesPerElement,A=te===e.INT||te===e.UNSIGNED_INT||pe.gpuType===o0;if(pe.isInterleavedBufferAttribute){const U=pe.data,$=U.stride,ae=pe.offset;if(U.isInstancedInterleavedBuffer){for(let ce=0;ce<X.locationSize;ce++)u(X.location+ce,U.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ce=0;ce<X.locationSize;ce++)p(X.location+ce);e.bindBuffer(e.ARRAY_BUFFER,G);for(let ce=0;ce<X.locationSize;ce++)x(X.location+ce,ie/X.locationSize,te,H,$*y,(ae+ie/X.locationSize*ce)*y,A)}else{if(pe.isInstancedBufferAttribute){for(let U=0;U<X.locationSize;U++)u(X.location+U,pe.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let U=0;U<X.locationSize;U++)p(X.location+U);e.bindBuffer(e.ARRAY_BUFFER,G);for(let U=0;U<X.locationSize;U++)x(X.location+U,ie/X.locationSize,te,H,ie*y,ie/X.locationSize*U*y,A)}}else if(q!==void 0){const H=q[J];if(H!==void 0)switch(H.length){case 2:e.vertexAttrib2fv(X.location,H);break;case 3:e.vertexAttrib3fv(X.location,H);break;case 4:e.vertexAttrib4fv(X.location,H);break;default:e.vertexAttrib1fv(X.location,H)}}}}w()}function P(){N();for(const E in i){const D=i[E];for(const V in D){const Y=D[V];for(const K in Y)h(Y[K].object),delete Y[K];delete D[V]}delete i[E]}}function I(E){if(i[E.id]===void 0)return;const D=i[E.id];for(const V in D){const Y=D[V];for(const K in Y)h(Y[K].object),delete Y[K];delete D[V]}delete i[E.id]}function O(E){for(const D in i){const V=i[D];if(V[E.id]===void 0)continue;const Y=V[E.id];for(const K in Y)h(Y[K].object),delete Y[K];delete V[E.id]}}function N(){S(),r=!0,o!==a&&(o=a,c(o.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:N,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function nu(e,t,n){let i;function a(c){i=c}function o(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function r(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function s(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];n.update(m,i,1)}function l(c,h,f,d){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*d[v];n.update(g,i,1)}}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function iu(e,t,n,i){let a;function o(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(O){return!(O!==qn&&i.convert(O)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(O){const N=O===Wo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==Ci&&i.convert(O)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==wi&&!N)}function l(O){if(O==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,I=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:P,maxSamples:I}}function ou(e){const t=this;let n=null,i=0,a=!1,o=!1;const r=new Sl,s=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||a;return a=d,i=f.length,m},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,u=e.get(f);if(!a||g===null||g.length===0||o&&!p)o?h(null):c();else{const w=o?0:i,x=w*4;let b=u.clippingState||null;l.value=b,b=h(g,d,x,m);for(let P=0;P!==x;++P)b[P]=n[P];u.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,m,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const u=m+v*4,w=d.matrixWorldInverse;s.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,b=m;x!==v;++x,b+=4)r.copy(f[x]).applyMatrix4(w,s),r.normal.toArray(p,b),p[b+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function au(e){let t=new WeakMap;function n(r,s){return s===Ua?r.mapping=ao:s===Da&&(r.mapping=ki),r}function i(r){if(r&&r.isTexture){const s=r.mapping;if(s===Ua||s===Da)if(t.has(r)){const l=t.get(r).texture;return n(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Fl(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",a),n(c.texture,r.mapping)}else return null}}return r}function a(r){const s=r.target;s.removeEventListener("dispose",a);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Wi=4,Kr=[.125,.215,.35,.446,.526,.582],Mi=20,ca=new Y0,$r=new He;let fa=null,da=0,ua=0,ha=!1;const xi=(1+Math.sqrt(5))/2,Di=1/xi,Zr=[new Ne(-xi,Di,0),new Ne(xi,Di,0),new Ne(-Di,0,xi),new Ne(Di,0,xi),new Ne(0,xi,-Di),new Ne(0,xi,Di),new Ne(-1,1,-1),new Ne(1,1,-1),new Ne(-1,1,1),new Ne(1,1,1)],ru=new Ne;class Oa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,a=100,o={}){const{size:r=256,position:s=ru}=o;fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,ua),this._renderer.xr.enabled=ha,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ao||t.mapping===ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Wo,format:qn,colorSpace:ko,depthBuffer:!1},a=jr(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jr(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=su(o)),this._blurMaterial=lu(o,t,n)}return a}_compileMaterial(t){const n=new pt(this._lodPlanes[0],t);this._renderer.compile(n,ca)}_sceneToCubeUV(t,n,i,a,o){const l=new Ai(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor($r),f.toneMapping=ii,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null));const v=new ro({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new pt(new so,v);let u=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,u=!0):(v.color.copy($r),u=!0);for(let x=0;x<6;x++){const b=x%3;b===0?(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[x],o.y,o.z)):b===1?(l.up.set(0,0,c[x]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[x],o.z)):(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[x]));const P=this._cubeSize;Eo(a,b*P,x>2?P:0,P,P),f.setRenderTarget(a),u&&f.render(p,l),f.render(t,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=d,t.background=w}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===ao||t.mapping===ki;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qr());const o=a?this._cubemapMaterial:this._equirectMaterial,r=new pt(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=t;const l=this._cubeSize;Eo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,ca)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let o=1;o<a;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Zr[(a-o-1)%Zr.length];this._blur(t,o-1,o,r,s)}n.autoClear=i}_blur(t,n,i,a,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,a,"latitudinal",o),this._halfBlur(r,t,i,i,a,"longitudinal",o)}_halfBlur(t,n,i,a,o,r,s){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new pt(this._lodPlanes[a],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Mi-1),v=o/g,p=isFinite(o)?1+Math.floor(h*v):Mi;p>Mi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);const u=[];let w=0;for(let O=0;O<Mi;++O){const N=O/v,S=Math.exp(-N*N/2);u.push(S),O===0?w+=S:O<p&&(w+=2*S)}for(let O=0;O<u.length;O++)u[O]=u[O]/w;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=r==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const b=this._sizeLods[a],P=3*b*(a>x-Wi?a-x+Wi:0),I=4*(this._cubeSize-b);Eo(n,P,I,3*b,2*b),l.setRenderTarget(n),l.render(f,ca)}}function su(e){const t=[],n=[],i=[];let a=e;const o=e-Wi+1+Kr.length;for(let r=0;r<o;r++){const s=Math.pow(2,a);n.push(s);let l=1/s;r>e-Wi?l=Kr[r-e+Wi-1]:r===0&&(l=0),i.push(l);const c=1/(s-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,v=3,p=2,u=1,w=new Float32Array(v*g*m),x=new Float32Array(p*g*m),b=new Float32Array(u*g*m);for(let I=0;I<m;I++){const O=I%3*2/3-1,N=I>2?0:-1,S=[O,N,0,O+2/3,N,0,O+2/3,N+1,0,O,N,0,O+2/3,N+1,0,O,N+1,0];w.set(S,v*g*I),x.set(d,p*g*I);const E=[I,I,I,I,I,I];b.set(E,u*g*I)}const P=new Bt;P.setAttribute("position",new Rn(w,v)),P.setAttribute("uv",new Rn(x,p)),P.setAttribute("faceIndex",new Rn(b,u)),t.push(P),a>Wi&&a--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function jr(e,t,n){const i=new Ri(e,t,n);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eo(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function lu(e,t,n){const i=new Float32Array(Mi),a=new Ne(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:qa(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Qr(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Jr(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function qa(){return`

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
	`}function cu(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===Ua||l===Da,h=l===ao||l===ki;if(c||h){let f=t.get(s);const d=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return n===null&&(n=new Oa(e)),f=c?n.fromEquirectangular(s,f):n.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),f.texture;if(f!==void 0)return f.texture;{const m=s.image;return c&&m&&m.height>0||h&&m&&a(m)?(n===null&&(n=new Oa(e)),f=c?n.fromEquirectangular(s):n.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),s.addEventListener("dispose",o),f.texture):null}}}return s}function a(s){let l=0;const c=6;for(let h=0;h<c;h++)s[h]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function fu(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&Ea("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function du(e,t,n,i){const a={},o=new WeakMap;function r(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete a[d.id];const m=o.get(d);m&&(t.remove(m),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function s(f,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)t.update(d[m],e.ARRAY_BUFFER)}function c(f){const d=[],m=f.index,g=f.attributes.position;let v=0;if(m!==null){const w=m.array;v=m.version;for(let x=0,b=w.length;x<b;x+=3){const P=w[x+0],I=w[x+1],O=w[x+2];d.push(P,I,I,O,O,P)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,b=w.length/3-1;x<b;x+=3){const P=x+0,I=x+1,O=x+2;d.push(P,I,I,O,O,P)}}else return;const p=new(Hl(d)?Gl:d0)(d,1);p.version=v;const u=o.get(f);u&&t.remove(u),o.set(f,p)}function h(f){const d=o.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return o.get(f)}return{get:s,update:l,getWireframeAttribute:h}}function uu(e,t,n){let i;function a(d){i=d}let o,r;function s(d){o=d.type,r=d.bytesPerElement}function l(d,m){e.drawElements(i,m,o,d*r),n.update(m,i,1)}function c(d,m,g){g!==0&&(e.drawElementsInstanced(i,m,o,d*r,g),n.update(m,i,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,d,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];n.update(p,i,1)}function f(d,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/r,m[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,o,d,0,v,0,g);let u=0;for(let w=0;w<g;w++)u+=m[w]*v[w];n.update(u,i,1)}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function hu(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=s*(o/3);break;case e.LINES:n.lines+=s*(o/2);break;case e.LINE_STRIP:n.lines+=s*(o-1);break;case e.LINE_LOOP:n.lines+=s*o;break;case e.POINTS:n.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function pu(e,t,n){const i=new WeakMap,a=new hn;function o(r,s,l){const c=r.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(s);if(d===void 0||d.count!==f){let S=function(){O.dispose(),i.delete(s),s.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],w=s.morphAttributes.color||[];let x=0;m===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let b=s.attributes.position.count*x,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const I=new Float32Array(b*P*4*f),O=new l0(I,b,P,f);O.type=wi,O.needsUpdate=!0;const N=x*4;for(let E=0;E<f;E++){const D=p[E],V=u[E],Y=w[E],K=b*P*4*E;for(let k=0;k<D.count;k++){const q=k*N;m===!0&&(a.fromBufferAttribute(D,k),I[K+q+0]=a.x,I[K+q+1]=a.y,I[K+q+2]=a.z,I[K+q+3]=0),g===!0&&(a.fromBufferAttribute(V,k),I[K+q+4]=a.x,I[K+q+5]=a.y,I[K+q+6]=a.z,I[K+q+7]=0),v===!0&&(a.fromBufferAttribute(Y,k),I[K+q+8]=a.x,I[K+q+9]=a.y,I[K+q+10]=a.z,I[K+q+11]=Y.itemSize===4?a.w:1)}}d={count:f,texture:O,size:new tn(b,P)},i.set(s,d),s.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=s.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:o}}function mu(e,t,n,i){let a=new WeakMap;function o(l){const c=i.render.frame,h=l.geometry,f=t.get(l,h);if(a.get(f)!==c&&(t.update(f),a.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return f}function r(){a=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:r}}const b0=new h0,es=new Js(1,1),S0=new l0,E0=new jl,w0=new Zl,ts=[],ns=[],is=new Float32Array(16),os=new Float32Array(9),as=new Float32Array(4);function Yi(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let o=ts[a];if(o===void 0&&(o=new Float32Array(a),ts[a]=o),t!==0){i.toArray(o,0);for(let r=1,s=0;r!==t;++r)s+=n,e[r].toArray(o,s)}return o}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ht(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function qo(e,t){let n=ns[t];n===void 0&&(n=new Int32Array(t),ns[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function gu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Ht(n,t)}}function _u(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Ht(n,t)}}function xu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Ht(n,t)}}function Mu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;as.set(i),e.uniformMatrix2fv(this.addr,!1,as),Ht(n,i)}}function bu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;os.set(i),e.uniformMatrix3fv(this.addr,!1,os),Ht(n,i)}}function Su(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;is.set(i),e.uniformMatrix4fv(this.addr,!1,is),Ht(n,i)}}function Eu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Ht(n,t)}}function Tu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Ht(n,t)}}function Au(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Ht(n,t)}}function yu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ru(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Ht(n,t)}}function Cu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Ht(n,t)}}function Pu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Ht(n,t)}}function Iu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?(es.compareFunction=e0,o=es):o=b0,n.setTexture2D(t||o,a)}function Uu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||E0,a)}function Du(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||w0,a)}function Nu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||S0,a)}function Lu(e){switch(e){case 5126:return gu;case 35664:return vu;case 35665:return _u;case 35666:return xu;case 35674:return Mu;case 35675:return bu;case 35676:return Su;case 5124:case 35670:return Eu;case 35667:case 35671:return wu;case 35668:case 35672:return Tu;case 35669:case 35673:return Au;case 5125:return yu;case 36294:return Ru;case 36295:return Cu;case 36296:return Pu;case 35678:case 36198:case 36298:case 36306:case 35682:return Iu;case 35679:case 36299:case 36307:return Uu;case 35680:case 36300:case 36308:case 36293:return Du;case 36289:case 36303:case 36311:case 36292:return Nu}}function Ou(e,t){e.uniform1fv(this.addr,t)}function Fu(e,t){const n=Yi(t,this.size,2);e.uniform2fv(this.addr,n)}function Bu(e,t){const n=Yi(t,this.size,3);e.uniform3fv(this.addr,n)}function zu(e,t){const n=Yi(t,this.size,4);e.uniform4fv(this.addr,n)}function Gu(e,t){const n=Yi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hu(e,t){const n=Yi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vu(e,t){const n=Yi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Wu(e,t){e.uniform1iv(this.addr,t)}function ku(e,t){e.uniform2iv(this.addr,t)}function Xu(e,t){e.uniform3iv(this.addr,t)}function Yu(e,t){e.uniform4iv(this.addr,t)}function qu(e,t){e.uniform1uiv(this.addr,t)}function Ku(e,t){e.uniform2uiv(this.addr,t)}function $u(e,t){e.uniform3uiv(this.addr,t)}function Zu(e,t){e.uniform4uiv(this.addr,t)}function ju(e,t,n){const i=this.cache,a=t.length,o=qo(n,a);Gt(i,o)||(e.uniform1iv(this.addr,o),Ht(i,o));for(let r=0;r!==a;++r)n.setTexture2D(t[r]||b0,o[r])}function Qu(e,t,n){const i=this.cache,a=t.length,o=qo(n,a);Gt(i,o)||(e.uniform1iv(this.addr,o),Ht(i,o));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||E0,o[r])}function Ju(e,t,n){const i=this.cache,a=t.length,o=qo(n,a);Gt(i,o)||(e.uniform1iv(this.addr,o),Ht(i,o));for(let r=0;r!==a;++r)n.setTextureCube(t[r]||w0,o[r])}function eh(e,t,n){const i=this.cache,a=t.length,o=qo(n,a);Gt(i,o)||(e.uniform1iv(this.addr,o),Ht(i,o));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||S0,o[r])}function th(e){switch(e){case 5126:return Ou;case 35664:return Fu;case 35665:return Bu;case 35666:return zu;case 35674:return Gu;case 35675:return Hu;case 35676:return Vu;case 5124:case 35670:return Wu;case 35667:case 35671:return ku;case 35668:case 35672:return Xu;case 35669:case 35673:return Yu;case 5125:return qu;case 36294:return Ku;case 36295:return $u;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return ju;case 35679:case 36299:case 36307:return Qu;case 35680:case 36300:case 36308:case 36293:return Ju;case 36289:case 36303:case 36311:case 36292:return eh}}class nh{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Lu(n.type)}}class ih{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=th(n.type)}}class oh{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let o=0,r=a.length;o!==r;++o){const s=a[o];s.setValue(t,n[s.id],i)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function rs(e,t){e.seq.push(t),e.map[t.id]=t}function ah(e,t,n){const i=e.name,a=i.length;for(pa.lastIndex=0;;){const o=pa.exec(i),r=pa.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===a){rs(n,c===void 0?new nh(s,e,t):new ih(s,e,t));break}else{let f=n.map[s];f===void 0&&(f=new oh(s),rs(n,f)),n=f}}}class Uo{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(n,a),r=t.getUniformLocation(n,o.name);ah(o,r,this)}}setValue(t,n,i,a){const o=this.map[n];o!==void 0&&o.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let o=0,r=n.length;o!==r;++o){const s=n[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,o=t.length;a!==o;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function ss(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const rh=37297;let sh=0;function lh(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let r=a;r<o;r++){const s=r+1;i.push(`${s===t?">":" "} ${s}: ${n[r]}`)}return i.join(`
`)}const ls=new st;function ch(e){Ft._getMatrix(ls,Ft.workingColorSpace,e);const t=`mat3( ${ls.elements.map(n=>n.toFixed(4))} )`;switch(Ft.getTransfer(e)){case f0:return[t,"LinearTransferOETF"];case bt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cs(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=(e.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const s=parseInt(r[1]);return n.toUpperCase()+`

`+o+`

`+lh(e.getShaderSource(t),s)}else return o}function fh(e,t){const n=ch(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function dh(e,t){let n;switch(t){case $l:n="Linear";break;case Kl:n="Reinhard";break;case ql:n="Cineon";break;case u0:n="ACESFilmic";break;case Yl:n="AgX";break;case Xl:n="Neutral";break;case kl:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wo=new Ne;function uh(){Ft.getLuminanceCoefficients(wo);const e=wo.x.toFixed(4),t=wo.y.toFixed(4),n=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function ph(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function mh(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=e.getActiveAttrib(t,a),r=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),n[r]={type:o.type,location:e.getAttribLocation(t,r),locationSize:s}}return n}function eo(e){return e!==""}function fs(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ds(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(e){return e.replace(gh,_h)}const vh=new Map;function _h(e,t){let n=qe[t];if(n===void 0){const i=vh.get(t);if(i!==void 0)n=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fa(n)}const xh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function us(e){return e.replace(xh,Mh)}function Mh(e,t,n,i){let a="";for(let o=parseInt(t);o<parseInt(n);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function hs(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function bh(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ka?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Wl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Sh(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ao:case ki:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eh(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ki:t="ENVMAP_MODE_REFRACTION";break}return t}function wh(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case ec:t="ENVMAP_BLENDING_MIX";break;case Jl:t="ENVMAP_BLENDING_ADD";break}return t}function Th(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Ah(e,t,n,i){const a=e.getContext(),o=n.defines;let r=n.vertexShader,s=n.fragmentShader;const l=bh(n),c=Sh(n),h=Eh(n),f=wh(n),d=Th(n),m=hh(n),g=ph(o),v=a.createProgram();let p,u,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(eo).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(eo).join(`
`),u.length>0&&(u+=`
`)):(p=[hs(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),u=[hs(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ii?"#define TONE_MAPPING":"",n.toneMapping!==ii?qe.tonemapping_pars_fragment:"",n.toneMapping!==ii?dh("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,fh("linearToOutputTexel",n.outputColorSpace),uh(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(eo).join(`
`)),r=Fa(r),r=fs(r,n),r=ds(r,n),s=Fa(s),s=fs(s,n),s=ds(s,n),r=us(r),s=us(s),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",n.glslVersion===Hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=w+p+r,b=w+u+s,P=ss(a,a.VERTEX_SHADER,x),I=ss(a,a.FRAGMENT_SHADER,b);a.attachShader(v,P),a.attachShader(v,I),n.index0AttributeName!==void 0?a.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function O(D){if(e.debug.checkShaderErrors){const V=a.getProgramInfoLog(v)||"",Y=a.getShaderInfoLog(P)||"",K=a.getShaderInfoLog(I)||"",k=V.trim(),q=Y.trim(),J=K.trim();let X=!0,pe=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,P,I);else{const H=cs(a,P,"vertex"),ie=cs(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+H+`
`+ie)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||J==="")&&(pe=!1);pe&&(D.diagnostics={runnable:X,programLog:k,vertexShader:{log:q,prefix:p},fragmentShader:{log:J,prefix:u}})}a.deleteShader(P),a.deleteShader(I),N=new Uo(a,v),S=mh(a,v)}let N;this.getUniforms=function(){return N===void 0&&O(this),N};let S;this.getAttributes=function(){return S===void 0&&O(this),S};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(v,rh)),E},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sh++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=I,this}let yh=0;class Rh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Ch(t),n.set(t,i)),i}}class Ch{constructor(t){this.id=yh++,this.code=t,this.usedTimes=0}}function Ph(e,t,n,i,a,o,r){const s=new Vl,l=new Rh,c=new Set,h=[],f=a.logarithmicDepthBuffer,d=a.vertexTextures;let m=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,E,D,V,Y){const K=V.fog,k=Y.geometry,q=S.isMeshStandardMaterial?V.environment:null,J=(S.isMeshStandardMaterial?n:t).get(S.envMap||q),X=J&&J.mapping===Xo?J.image.height:null,pe=g[S.type];S.precision!==null&&(m=a.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const H=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ie=H!==void 0?H.length:0;let le=0;k.morphAttributes.position!==void 0&&(le=1),k.morphAttributes.normal!==void 0&&(le=2),k.morphAttributes.color!==void 0&&(le=3);let G,te,y,A;if(pe){const ct=Ln[pe];G=ct.vertexShader,te=ct.fragmentShader}else G=S.vertexShader,te=S.fragmentShader,l.update(S),y=l.getVertexShaderID(S),A=l.getFragmentShaderID(S);const U=e.getRenderTarget(),$=e.state.buffers.depth.getReversed(),ae=Y.isInstancedMesh===!0,ce=Y.isBatchedMesh===!0,be=!!S.map,$e=!!S.matcap,C=!!J,gt=!!S.aoMap,We=!!S.lightMap,Oe=!!S.bumpMap,Te=!!S.normalMap,Et=!!S.displacementMap,Re=!!S.emissiveMap,Ye=!!S.metalnessMap,Vt=!!S.roughnessMap,Nt=S.anisotropy>0,T=S.clearcoat>0,_=S.dispersion>0,W=S.iridescence>0,ne=S.sheen>0,se=S.transmission>0,ee=Nt&&!!S.anisotropyMap,Ue=T&&!!S.clearcoatMap,me=T&&!!S.clearcoatNormalMap,Ce=T&&!!S.clearcoatRoughnessMap,Pe=W&&!!S.iridescenceMap,ue=W&&!!S.iridescenceThicknessMap,Me=ne&&!!S.sheenColorMap,Be=ne&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,_e=!!S.specularColorMap,Xe=!!S.specularIntensityMap,L=se&&!!S.transmissionMap,he=se&&!!S.thicknessMap,ge=!!S.gradientMap,we=!!S.alphaMap,fe=S.alphaTest>0,oe=!!S.alphaHash,ye=!!S.extensions;let ke=ii;S.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ke=e.toneMapping);const _t={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:G,fragmentShader:te,defines:S.defines,customVertexShaderID:y,customFragmentShaderID:A,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ce,batchingColor:ce&&Y._colorsTexture!==null,instancing:ae,instancingColor:ae&&Y.instanceColor!==null,instancingMorph:ae&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:U===null?e.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ko,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:$e,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:X,aoMap:gt,lightMap:We,bumpMap:Oe,normalMap:Te,displacementMap:d&&Et,emissiveMap:Re,normalMapObjectSpace:Te&&S.normalMapType===zl,normalMapTangentSpace:Te&&S.normalMapType===Bl,metalnessMap:Ye,roughnessMap:Vt,anisotropy:Nt,anisotropyMap:ee,clearcoat:T,clearcoatMap:Ue,clearcoatNormalMap:me,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:W,iridescenceMap:Pe,iridescenceThicknessMap:ue,sheen:ne,sheenColorMap:Me,sheenRoughnessMap:Be,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Xe,transmission:se,transmissionMap:L,thicknessMap:he,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Io&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:fe,alphaHash:oe,combine:S.combine,mapUv:be&&v(S.map.channel),aoMapUv:gt&&v(S.aoMap.channel),lightMapUv:We&&v(S.lightMap.channel),bumpMapUv:Oe&&v(S.bumpMap.channel),normalMapUv:Te&&v(S.normalMap.channel),displacementMapUv:Et&&v(S.displacementMap.channel),emissiveMapUv:Re&&v(S.emissiveMap.channel),metalnessMapUv:Ye&&v(S.metalnessMap.channel),roughnessMapUv:Vt&&v(S.roughnessMap.channel),anisotropyMapUv:ee&&v(S.anisotropyMap.channel),clearcoatMapUv:Ue&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(S.sheenRoughnessMap.channel),specularMapUv:Ie&&v(S.specularMap.channel),specularColorMapUv:_e&&v(S.specularColorMap.channel),specularIntensityMapUv:Xe&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:he&&v(S.thicknessMap.channel),alphaMapUv:we&&v(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Te||Nt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!k.attributes.uv&&(be||we),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:Y.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:le,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&Ft.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ut,flipSided:S.side===vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function u(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)E.push(D),E.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(E,S),x(E,S),E.push(e.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function w(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){s.disableAll(),E.supportsVertexTextures&&s.enable(0),E.instancing&&s.enable(1),E.instancingColor&&s.enable(2),E.instancingMorph&&s.enable(3),E.matcap&&s.enable(4),E.envMap&&s.enable(5),E.normalMapObjectSpace&&s.enable(6),E.normalMapTangentSpace&&s.enable(7),E.clearcoat&&s.enable(8),E.iridescence&&s.enable(9),E.alphaTest&&s.enable(10),E.vertexColors&&s.enable(11),E.vertexAlphas&&s.enable(12),E.vertexUv1s&&s.enable(13),E.vertexUv2s&&s.enable(14),E.vertexUv3s&&s.enable(15),E.vertexTangents&&s.enable(16),E.anisotropy&&s.enable(17),E.alphaHash&&s.enable(18),E.batching&&s.enable(19),E.dispersion&&s.enable(20),E.batchingColor&&s.enable(21),E.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),S.push(s.mask)}function b(S){const E=g[S.type];let D;if(E){const V=Ln[E];D=Xa.clone(V.uniforms)}else D=S.uniforms;return D}function P(S,E){let D;for(let V=0,Y=h.length;V<Y;V++){const K=h[V];if(K.cacheKey===E){D=K,++D.usedTimes;break}}return D===void 0&&(D=new Ah(e,E,S,o),h.push(D)),D}function I(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function O(S){l.remove(S)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:b,acquireProgram:P,releaseProgram:I,releaseShaderCache:O,programs:h,dispose:N}}function Ih(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let s=e.get(r);return s===void 0&&(s={},e.set(r,s)),s}function i(r){e.delete(r)}function a(r,s,l){e.get(r)[s]=l}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:o}}function Uh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function ps(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ms(){const e=[];let t=0;const n=[],i=[],a=[];function o(){t=0,n.length=0,i.length=0,a.length=0}function r(f,d,m,g,v,p){let u=e[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},e[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=v,u.group=p),t++,u}function s(f,d,m,g,v,p){const u=r(f,d,m,g,v,p);m.transmission>0?i.push(u):m.transparent===!0?a.push(u):n.push(u)}function l(f,d,m,g,v,p){const u=r(f,d,m,g,v,p);m.transmission>0?i.unshift(u):m.transparent===!0?a.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||Uh),i.length>1&&i.sort(d||ps),a.length>1&&a.sort(d||ps)}function h(){for(let f=t,d=e.length;f<d;f++){const m=e[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:a,init:o,push:s,unshift:l,finish:h,sort:c}}function Dh(){let e=new WeakMap;function t(i,a){const o=e.get(i);let r;return o===void 0?(r=new ms,e.set(i,[r])):a>=o.length?(r=new ms,o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Ne,color:new He};break;case"SpotLight":n={position:new Ne,direction:new Ne,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ne,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ne,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new Ne,halfWidth:new Ne,halfHeight:new Ne};break}return e[t.id]=n,n}}}function Lh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Oh=0;function Fh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Bh(e){const t=new Nh,n=Lh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Ne);const a=new Ne,o=new Dt,r=new Dt;function s(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,g=0,v=0,p=0,u=0,w=0,x=0,b=0,P=0,I=0,O=0;c.sort(Fh);for(let S=0,E=c.length;S<E;S++){const D=c[S],V=D.color,Y=D.intensity,K=D.distance,k=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=V.r*Y,f+=V.g*Y,d+=V.b*Y;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],Y);O++}else if(D.isDirectionalLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,X=n.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=q,m++}else if(D.isSpotLight){const q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(V).multiplyScalar(Y),q.distance=K,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[v]=q;const J=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,J.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[v]=J.matrix,D.castShadow){const X=n.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=k,b++}v++}else if(D.isRectAreaLight){const q=t.get(D);q.color.copy(V).multiplyScalar(Y),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=q,p++}else if(D.isPointLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const J=D.shadow,X=n.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=q,g++}else if(D.isHemisphereLight){const q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(Y),q.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[u]=q,u++}}p>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const N=i.hash;(N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==p||N.hemiLength!==u||N.numDirectionalShadows!==w||N.numPointShadows!==x||N.numSpotShadows!==b||N.numSpotMaps!==P||N.numLightProbes!==O)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=b+P-I,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=O,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=p,N.hemiLength=u,N.numDirectionalShadows=w,N.numPointShadows=x,N.numSpotShadows=b,N.numSpotMaps=P,N.numLightProbes=O,i.version=Oh++)}function l(c,h){let f=0,d=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const x=c[u];if(x.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(p),f++}else if(x.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),r.identity(),o.copy(x.matrixWorld),o.premultiply(p),r.extractRotation(o),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const b=i.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:s,setupView:l,state:i}}function gs(e){const t=new Bh(e),n=[],i=[];function a(h){c.camera=h,n.length=0,i.length=0}function o(h){n.push(h)}function r(h){i.push(h)}function s(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:r}}function zh(e){let t=new WeakMap;function n(a,o=0){const r=t.get(a);let s;return r===void 0?(s=new gs(e),t.set(a,[s])):o>=r.length?(s=new gs(e),r.push(s)):s=r[o],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Gh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hh=`uniform sampler2D shadow_pass;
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
}`;function Vh(e,t,n){let i=new Ha;const a=new tn,o=new tn,r=new hn,s=new El({depthPacking:wl}),l=new Tl,c={},h=n.maxTextureSize,f={[oo]:vn,[vn]:oo,[Ut]:Ut},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tn},radius:{value:4}},vertexShader:Gh,fragmentShader:Hh}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let u=this.type;this.render=function(I,O,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const S=e.getRenderTarget(),E=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),V=e.state;V.setBlending(yi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Y=u!==kn&&this.type===kn,K=u===kn&&this.type!==kn;for(let k=0,q=I.length;k<q;k++){const J=I[k],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);const pe=X.getFrameExtents();if(a.multiply(pe),o.copy(X.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(o.x=Math.floor(h/pe.x),a.x=o.x*pe.x,X.mapSize.x=o.x),a.y>h&&(o.y=Math.floor(h/pe.y),a.y=o.y*pe.y,X.mapSize.y=o.y)),X.map===null||Y===!0||K===!0){const ie=this.type!==kn?{minFilter:no,magFilter:no}:{};X.map!==null&&X.map.dispose(),X.map=new Ri(a.x,a.y,ie),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();const H=X.getViewportCount();for(let ie=0;ie<H;ie++){const le=X.getViewport(ie);r.set(o.x*le.x,o.y*le.y,o.x*le.z,o.y*le.w),V.viewport(r),X.updateMatrices(J,ie),i=X.getFrustum(),b(O,N,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===kn&&w(X,N),X.needsUpdate=!1}u=this.type,p.needsUpdate=!1,e.setRenderTarget(S,E,D)};function w(I,O){const N=t.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ri(a.x,a.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(O,null,N,d,v,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(O,null,N,m,v,null)}function x(I,O,N,S){let E=null;const D=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)E=D;else if(E=N.isPointLight===!0?l:s,e.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const V=E.uuid,Y=O.uuid;let K=c[V];K===void 0&&(K={},c[V]=K);let k=K[Y];k===void 0&&(k=E.clone(),K[Y]=k,O.addEventListener("dispose",P)),E=k}if(E.visible=O.visible,E.wireframe=O.wireframe,S===kn?E.side=O.shadowSide!==null?O.shadowSide:O.side:E.side=O.shadowSide!==null?O.shadowSide:f[O.side],E.alphaMap=O.alphaMap,E.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,E.map=O.map,E.clipShadows=O.clipShadows,E.clippingPlanes=O.clippingPlanes,E.clipIntersection=O.clipIntersection,E.displacementMap=O.displacementMap,E.displacementScale=O.displacementScale,E.displacementBias=O.displacementBias,E.wireframeLinewidth=O.wireframeLinewidth,E.linewidth=O.linewidth,N.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=e.properties.get(E);V.light=N}return E}function b(I,O,N,S,E){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&E===kn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);const Y=t.update(I),K=I.material;if(Array.isArray(K)){const k=Y.groups;for(let q=0,J=k.length;q<J;q++){const X=k[q],pe=K[X.materialIndex];if(pe&&pe.visible){const H=x(I,pe,S,E);I.onBeforeShadow(e,I,O,N,Y,H,X),e.renderBufferDirect(N,null,Y,H,I,X),I.onAfterShadow(e,I,O,N,Y,H,X)}}}else if(K.visible){const k=x(I,K,S,E);I.onBeforeShadow(e,I,O,N,Y,k,null),e.renderBufferDirect(N,null,Y,k,I,null),I.onAfterShadow(e,I,O,N,Y,k,null)}}const V=I.children;for(let Y=0,K=V.length;Y<K;Y++)b(V[Y],O,N,S,E)}function P(I){I.target.removeEventListener("dispose",P);for(const N in c){const S=c[N],E=I.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const Wh={[Pa]:Ca,[Ra]:Ta,[ya]:wa,[Oo]:Aa,[Ca]:Pa,[Ta]:Ra,[wa]:ya,[Aa]:Oo};function kh(e,t){function n(){let L=!1;const he=new hn;let ge=null;const we=new hn(0,0,0,0);return{setMask:function(fe){ge!==fe&&!L&&(e.colorMask(fe,fe,fe,fe),ge=fe)},setLocked:function(fe){L=fe},setClear:function(fe,oe,ye,ke,_t){_t===!0&&(fe*=ke,oe*=ke,ye*=ke),he.set(fe,oe,ye,ke),we.equals(he)===!1&&(e.clearColor(fe,oe,ye,ke),we.copy(he))},reset:function(){L=!1,ge=null,we.set(-1,0,0,0)}}}function i(){let L=!1,he=!1,ge=null,we=null,fe=null;return{setReversed:function(oe){if(he!==oe){const ye=t.get("EXT_clip_control");oe?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),he=oe;const ke=fe;fe=null,this.setClear(ke)}},getReversed:function(){return he},setTest:function(oe){oe?U(e.DEPTH_TEST):$(e.DEPTH_TEST)},setMask:function(oe){ge!==oe&&!L&&(e.depthMask(oe),ge=oe)},setFunc:function(oe){if(he&&(oe=Wh[oe]),we!==oe){switch(oe){case Pa:e.depthFunc(e.NEVER);break;case Ca:e.depthFunc(e.ALWAYS);break;case Ra:e.depthFunc(e.LESS);break;case Oo:e.depthFunc(e.LEQUAL);break;case ya:e.depthFunc(e.EQUAL);break;case Aa:e.depthFunc(e.GEQUAL);break;case Ta:e.depthFunc(e.GREATER);break;case wa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}we=oe}},setLocked:function(oe){L=oe},setClear:function(oe){fe!==oe&&(he&&(oe=1-oe),e.clearDepth(oe),fe=oe)},reset:function(){L=!1,ge=null,we=null,fe=null,he=!1}}}function a(){let L=!1,he=null,ge=null,we=null,fe=null,oe=null,ye=null,ke=null,_t=null;return{setTest:function(ct){L||(ct?U(e.STENCIL_TEST):$(e.STENCIL_TEST))},setMask:function(ct){he!==ct&&!L&&(e.stencilMask(ct),he=ct)},setFunc:function(ct,Hn,In){(ge!==ct||we!==Hn||fe!==In)&&(e.stencilFunc(ct,Hn,In),ge=ct,we=Hn,fe=In)},setOp:function(ct,Hn,In){(oe!==ct||ye!==Hn||ke!==In)&&(e.stencilOp(ct,Hn,In),oe=ct,ye=Hn,ke=In)},setLocked:function(ct){L=ct},setClear:function(ct){_t!==ct&&(e.clearStencil(ct),_t=ct)},reset:function(){L=!1,he=null,ge=null,we=null,fe=null,oe=null,ye=null,ke=null,_t=null}}}const o=new n,r=new i,s=new a,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,u=null,w=null,x=null,b=null,P=null,I=null,O=new He(0,0,0),N=0,S=!1,E=null,D=null,V=null,Y=null,K=null;const k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=J>=2);let pe=null,H={};const ie=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),G=new hn().fromArray(ie),te=new hn().fromArray(le);function y(L,he,ge,we){const fe=new Uint8Array(4),oe=e.createTexture();e.bindTexture(L,oe),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ye=0;ye<ge;ye++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(he,0,e.RGBA,1,1,we,0,e.RGBA,e.UNSIGNED_BYTE,fe):e.texImage2D(he+ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return oe}const A={};A[e.TEXTURE_2D]=y(e.TEXTURE_2D,e.TEXTURE_2D,1),A[e.TEXTURE_CUBE_MAP]=y(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[e.TEXTURE_2D_ARRAY]=y(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),A[e.TEXTURE_3D]=y(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),U(e.DEPTH_TEST),r.setFunc(Oo),Oe(!1),Te(Or),U(e.CULL_FACE),gt(yi);function U(L){h[L]!==!0&&(e.enable(L),h[L]=!0)}function $(L){h[L]!==!1&&(e.disable(L),h[L]=!1)}function ae(L,he){return f[L]!==he?(e.bindFramebuffer(L,he),f[L]=he,L===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=he),L===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=he),!0):!1}function ce(L,he){let ge=m,we=!1;if(L){ge=d.get(he),ge===void 0&&(ge=[],d.set(he,ge));const fe=L.textures;if(ge.length!==fe.length||ge[0]!==e.COLOR_ATTACHMENT0){for(let oe=0,ye=fe.length;oe<ye;oe++)ge[oe]=e.COLOR_ATTACHMENT0+oe;ge.length=fe.length,we=!0}}else ge[0]!==e.BACK&&(ge[0]=e.BACK,we=!0);we&&e.drawBuffers(ge)}function be(L){return g!==L?(e.useProgram(L),g=L,!0):!1}const $e={[Ki]:e.FUNC_ADD,[j0]:e.FUNC_SUBTRACT,[Z0]:e.FUNC_REVERSE_SUBTRACT};$e[nc]=e.MIN,$e[ic]=e.MAX;const C={[ul]:e.ZERO,[dl]:e.ONE,[fl]:e.SRC_COLOR,[cl]:e.SRC_ALPHA,[ll]:e.SRC_ALPHA_SATURATE,[sl]:e.DST_COLOR,[rl]:e.DST_ALPHA,[al]:e.ONE_MINUS_SRC_COLOR,[ol]:e.ONE_MINUS_SRC_ALPHA,[il]:e.ONE_MINUS_DST_COLOR,[nl]:e.ONE_MINUS_DST_ALPHA,[tl]:e.CONSTANT_COLOR,[el]:e.ONE_MINUS_CONSTANT_COLOR,[J0]:e.CONSTANT_ALPHA,[Q0]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(L,he,ge,we,fe,oe,ye,ke,_t,ct){if(L===yi){v===!0&&($(e.BLEND),v=!1);return}if(v===!1&&(U(e.BLEND),v=!0),L!==Ol){if(L!==p||ct!==S){if((u!==Ki||b!==Ki)&&(e.blendEquation(e.FUNC_ADD),u=Ki,b=Ki),ct)switch(L){case Io:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ia:e.blendFunc(e.ONE,e.ONE);break;case Br:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Io:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ia:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Br:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,x=null,P=null,I=null,O.set(0,0,0),N=0,p=L,S=ct}return}fe=fe||he,oe=oe||ge,ye=ye||we,(he!==u||fe!==b)&&(e.blendEquationSeparate($e[he],$e[fe]),u=he,b=fe),(ge!==w||we!==x||oe!==P||ye!==I)&&(e.blendFuncSeparate(C[ge],C[we],C[oe],C[ye]),w=ge,x=we,P=oe,I=ye),(ke.equals(O)===!1||_t!==N)&&(e.blendColor(ke.r,ke.g,ke.b,_t),O.copy(ke),N=_t),p=L,S=!1}function We(L,he){L.side===Ut?$(e.CULL_FACE):U(e.CULL_FACE);let ge=L.side===vn;he&&(ge=!ge),Oe(ge),L.blending===Io&&L.transparent===!1?gt(yi):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),o.setMask(L.colorWrite);const we=L.stencilWrite;s.setTest(we),we&&(s.setMask(L.stencilWriteMask),s.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),s.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?U(e.SAMPLE_ALPHA_TO_COVERAGE):$(e.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(L){E!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),E=L)}function Te(L){L!==Nl?(U(e.CULL_FACE),L!==D&&(L===Or?e.cullFace(e.BACK):L===Ll?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):$(e.CULL_FACE),D=L}function Et(L){L!==V&&(q&&e.lineWidth(L),V=L)}function Re(L,he,ge){L?(U(e.POLYGON_OFFSET_FILL),(Y!==he||K!==ge)&&(e.polygonOffset(he,ge),Y=he,K=ge)):$(e.POLYGON_OFFSET_FILL)}function Ye(L){L?U(e.SCISSOR_TEST):$(e.SCISSOR_TEST)}function Vt(L){L===void 0&&(L=e.TEXTURE0+k-1),pe!==L&&(e.activeTexture(L),pe=L)}function Nt(L,he,ge){ge===void 0&&(pe===null?ge=e.TEXTURE0+k-1:ge=pe);let we=H[ge];we===void 0&&(we={type:void 0,texture:void 0},H[ge]=we),(we.type!==L||we.texture!==he)&&(pe!==ge&&(e.activeTexture(ge),pe=ge),e.bindTexture(L,he||A[L]),we.type=L,we.texture=he)}function T(){const L=H[pe];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{e.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{e.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{e.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{e.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{e.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(){try{e.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{e.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{e.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{e.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{e.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(L){G.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function Be(L){te.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),te.copy(L))}function Ie(L,he){let ge=c.get(he);ge===void 0&&(ge=new WeakMap,c.set(he,ge));let we=ge.get(L);we===void 0&&(we=e.getUniformBlockIndex(he,L.name),ge.set(L,we))}function _e(L,he){const we=c.get(he).get(L);l.get(he)!==we&&(e.uniformBlockBinding(he,we,L.__bindingPointIndex),l.set(he,we))}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},pe=null,H={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,u=null,w=null,x=null,b=null,P=null,I=null,O=new He(0,0,0),N=0,S=!1,E=null,D=null,V=null,Y=null,K=null,G.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:U,disable:$,bindFramebuffer:ae,drawBuffers:ce,useProgram:be,setBlending:gt,setMaterial:We,setFlipSided:Oe,setCullFace:Te,setLineWidth:Et,setPolygonOffset:Re,setScissorTest:Ye,activeTexture:Vt,bindTexture:Nt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:W,texImage2D:Pe,texImage3D:ue,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:me,texStorage3D:Ce,texSubImage2D:ne,texSubImage3D:se,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:Me,viewport:Be,reset:Xe}}function Xh(e,t,n,i,a,o,r){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tn,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return m?new OffscreenCanvas(T,_):Ql("canvas")}function v(T,_,W){let ne=1;const se=Nt(T);if((se.width>W||se.height>W)&&(ne=W/Math.max(se.width,se.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ee=Math.floor(ne*se.width),Ue=Math.floor(ne*se.height);f===void 0&&(f=g(ee,Ue));const me=_?g(ee,Ue):f;return me.width=ee,me.height=Ue,me.getContext("2d").drawImage(T,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Ue+")."),me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),T;return T}function p(T){return T.generateMipmaps}function u(T){e.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(T,_,W,ne,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=_;if(_===e.RED&&(W===e.FLOAT&&(ee=e.R32F),W===e.HALF_FLOAT&&(ee=e.R16F),W===e.UNSIGNED_BYTE&&(ee=e.R8)),_===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(ee=e.R8UI),W===e.UNSIGNED_SHORT&&(ee=e.R16UI),W===e.UNSIGNED_INT&&(ee=e.R32UI),W===e.BYTE&&(ee=e.R8I),W===e.SHORT&&(ee=e.R16I),W===e.INT&&(ee=e.R32I)),_===e.RG&&(W===e.FLOAT&&(ee=e.RG32F),W===e.HALF_FLOAT&&(ee=e.RG16F),W===e.UNSIGNED_BYTE&&(ee=e.RG8)),_===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(ee=e.RG8UI),W===e.UNSIGNED_SHORT&&(ee=e.RG16UI),W===e.UNSIGNED_INT&&(ee=e.RG32UI),W===e.BYTE&&(ee=e.RG8I),W===e.SHORT&&(ee=e.RG16I),W===e.INT&&(ee=e.RG32I)),_===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(ee=e.RGB8UI),W===e.UNSIGNED_SHORT&&(ee=e.RGB16UI),W===e.UNSIGNED_INT&&(ee=e.RGB32UI),W===e.BYTE&&(ee=e.RGB8I),W===e.SHORT&&(ee=e.RGB16I),W===e.INT&&(ee=e.RGB32I)),_===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(ee=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(ee=e.RGBA16UI),W===e.UNSIGNED_INT&&(ee=e.RGBA32UI),W===e.BYTE&&(ee=e.RGBA8I),W===e.SHORT&&(ee=e.RGBA16I),W===e.INT&&(ee=e.RGBA32I)),_===e.RGB&&(W===e.UNSIGNED_INT_5_9_9_9_REV&&(ee=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(ee=e.R11F_G11F_B10F)),_===e.RGBA){const Ue=se?f0:Ft.getTransfer(ne);W===e.FLOAT&&(ee=e.RGBA32F),W===e.HALF_FLOAT&&(ee=e.RGBA16F),W===e.UNSIGNED_BYTE&&(ee=Ue===bt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(ee=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(ee=e.RGB5_A1)}return(ee===e.R16F||ee===e.R32F||ee===e.RG16F||ee===e.RG32F||ee===e.RGBA16F||ee===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ee}function b(T,_){let W;return T?_===null||_===co||_===lo?W=e.DEPTH24_STENCIL8:_===wi?W=e.DEPTH32F_STENCIL8:_===Fo&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===co||_===lo?W=e.DEPTH_COMPONENT24:_===wi?W=e.DEPTH_COMPONENT32F:_===Fo&&(W=e.DEPTH_COMPONENT16),W}function P(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==no&&T.minFilter!==Vi?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function I(T){const _=T.target;_.removeEventListener("dispose",I),N(_),_.isVideoTexture&&h.delete(_)}function O(T){const _=T.target;_.removeEventListener("dispose",O),E(_)}function N(T){const _=i.get(T);if(_.__webglInit===void 0)return;const W=T.source,ne=d.get(W);if(ne){const se=ne[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(T),Object.keys(ne).length===0&&d.delete(W)}i.remove(T)}function S(T){const _=i.get(T);e.deleteTexture(_.__webglTexture);const W=T.source,ne=d.get(W);delete ne[_.__cacheKey],r.memory.textures--}function E(T){const _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(_.__webglFramebuffer[ne]))for(let se=0;se<_.__webglFramebuffer[ne].length;se++)e.deleteFramebuffer(_.__webglFramebuffer[ne][se]);else e.deleteFramebuffer(_.__webglFramebuffer[ne]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[ne])}else{if(Array.isArray(_.__webglFramebuffer))for(let ne=0;ne<_.__webglFramebuffer.length;ne++)e.deleteFramebuffer(_.__webglFramebuffer[ne]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ne=0;ne<_.__webglColorRenderbuffer.length;ne++)_.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[ne]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const W=T.textures;for(let ne=0,se=W.length;ne<se;ne++){const ee=i.get(W[ne]);ee.__webglTexture&&(e.deleteTexture(ee.__webglTexture),r.memory.textures--),i.remove(W[ne])}i.remove(T)}let D=0;function V(){D=0}function Y(){const T=D;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),D+=1,T}function K(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function k(T,_){const W=i.get(T);if(T.isVideoTexture&&Ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){const ne=T.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(W,T,_);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+_)}function q(T,_){const W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){A(W,T,_);return}n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+_)}function J(T,_){const W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){A(W,T,_);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+_)}function X(T,_){const W=i.get(T);if(T.version>0&&W.__version!==T.version){U(W,T,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+_)}const pe={[Pn]:e.REPEAT,[Wa]:e.CLAMP_TO_EDGE,[hl]:e.MIRRORED_REPEAT},H={[no]:e.NEAREST,[pl]:e.NEAREST_MIPMAP_NEAREST,[xo]:e.NEAREST_MIPMAP_LINEAR,[Vi]:e.LINEAR,[na]:e.LINEAR_MIPMAP_NEAREST,[Ji]:e.LINEAR_MIPMAP_LINEAR},ie={[bl]:e.NEVER,[Ml]:e.ALWAYS,[xl]:e.LESS,[e0]:e.LEQUAL,[_l]:e.EQUAL,[vl]:e.GEQUAL,[gl]:e.GREATER,[ml]:e.NOTEQUAL};function le(T,_){if(_.type===wi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Vi||_.magFilter===na||_.magFilter===xo||_.magFilter===Ji||_.minFilter===Vi||_.minFilter===na||_.minFilter===xo||_.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,pe[_.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,pe[_.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,pe[_.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,H[_.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,H[_.minFilter]),_.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ie[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===no||_.minFilter!==xo&&_.minFilter!==Ji||_.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function G(T,_){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",I));const ne=_.source;let se=d.get(ne);se===void 0&&(se={},d.set(ne,se));const ee=K(_);if(ee!==T.__cacheKey){se[ee]===void 0&&(se[ee]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,W=!0),se[ee].usedTimes++;const Ue=se[T.__cacheKey];Ue!==void 0&&(se[T.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(_)),T.__cacheKey=ee,T.__webglTexture=se[ee].texture}return W}function te(T,_,W){return Math.floor(Math.floor(T/W)/_)}function y(T,_,W,ne){const ee=T.updateRanges;if(ee.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,W,ne,_.data);else{ee.sort((ue,Me)=>ue.start-Me.start);let Ue=0;for(let ue=1;ue<ee.length;ue++){const Me=ee[Ue],Be=ee[ue],Ie=Me.start+Me.count,_e=te(Be.start,_.width,4),Xe=te(Me.start,_.width,4);Be.start<=Ie+1&&_e===Xe&&te(Be.start+Be.count-1,_.width,4)===_e?Me.count=Math.max(Me.count,Be.start+Be.count-Me.start):(++Ue,ee[Ue]=Be)}ee.length=Ue+1;const me=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),Pe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let ue=0,Me=ee.length;ue<Me;ue++){const Be=ee[ue],Ie=Math.floor(Be.start/4),_e=Math.ceil(Be.count/4),Xe=Ie%_.width,L=Math.floor(Ie/_.width),he=_e,ge=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,Xe,L,he,ge,W,ne,_.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,me),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Pe)}}function A(T,_,W){let ne=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ne=e.TEXTURE_3D);const se=G(T,_),ee=_.source;n.bindTexture(ne,T.__webglTexture,e.TEXTURE0+W);const Ue=i.get(ee);if(ee.version!==Ue.__version||se===!0){n.activeTexture(e.TEXTURE0+W);const me=Ft.getPrimaries(Ft.workingColorSpace),Ce=_.colorSpace===Bi?null:Ft.getPrimaries(_.colorSpace),Pe=_.colorSpace===Bi||me===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ue=v(_.image,!1,a.maxTextureSize);ue=Vt(_,ue);const Me=o.convert(_.format,_.colorSpace),Be=o.convert(_.type);let Ie=x(_.internalFormat,Me,Be,_.colorSpace,_.isVideoTexture);le(ne,_);let _e;const Xe=_.mipmaps,L=_.isVideoTexture!==!0,he=Ue.__version===void 0||se===!0,ge=ee.dataReady,we=P(_,ue);if(_.isDepthTexture)Ie=b(_.format===Lo,_.type),he&&(L?n.texStorage2D(e.TEXTURE_2D,1,Ie,ue.width,ue.height):n.texImage2D(e.TEXTURE_2D,0,Ie,ue.width,ue.height,0,Me,Be,null));else if(_.isDataTexture)if(Xe.length>0){L&&he&&n.texStorage2D(e.TEXTURE_2D,we,Ie,Xe[0].width,Xe[0].height);for(let fe=0,oe=Xe.length;fe<oe;fe++)_e=Xe[fe],L?ge&&n.texSubImage2D(e.TEXTURE_2D,fe,0,0,_e.width,_e.height,Me,Be,_e.data):n.texImage2D(e.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,Me,Be,_e.data);_.generateMipmaps=!1}else L?(he&&n.texStorage2D(e.TEXTURE_2D,we,Ie,ue.width,ue.height),ge&&y(_,ue,Me,Be)):n.texImage2D(e.TEXTURE_2D,0,Ie,ue.width,ue.height,0,Me,Be,ue.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&he&&n.texStorage3D(e.TEXTURE_2D_ARRAY,we,Ie,Xe[0].width,Xe[0].height,ue.depth);for(let fe=0,oe=Xe.length;fe<oe;fe++)if(_e=Xe[fe],_.format!==qn)if(Me!==null)if(L){if(ge)if(_.layerUpdates.size>0){const ye=Gr(_e.width,_e.height,_.format,_.type);for(const ke of _.layerUpdates){const _t=_e.data.subarray(ke*ye/_e.data.BYTES_PER_ELEMENT,(ke+1)*ye/_e.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,ke,_e.width,_e.height,1,Me,_t)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,ue.depth,Me,_e.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,Ie,_e.width,_e.height,ue.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ge&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,ue.depth,Me,Be,_e.data):n.texImage3D(e.TEXTURE_2D_ARRAY,fe,Ie,_e.width,_e.height,ue.depth,0,Me,Be,_e.data)}else{L&&he&&n.texStorage2D(e.TEXTURE_2D,we,Ie,Xe[0].width,Xe[0].height);for(let fe=0,oe=Xe.length;fe<oe;fe++)_e=Xe[fe],_.format!==qn?Me!==null?L?ge&&n.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,_e.width,_e.height,Me,_e.data):n.compressedTexImage2D(e.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ge&&n.texSubImage2D(e.TEXTURE_2D,fe,0,0,_e.width,_e.height,Me,Be,_e.data):n.texImage2D(e.TEXTURE_2D,fe,Ie,_e.width,_e.height,0,Me,Be,_e.data)}else if(_.isDataArrayTexture)if(L){if(he&&n.texStorage3D(e.TEXTURE_2D_ARRAY,we,Ie,ue.width,ue.height,ue.depth),ge)if(_.layerUpdates.size>0){const fe=Gr(ue.width,ue.height,_.format,_.type);for(const oe of _.layerUpdates){const ye=ue.data.subarray(oe*fe/ue.data.BYTES_PER_ELEMENT,(oe+1)*fe/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,Me,Be,ye)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,Be,ue.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,ue.width,ue.height,ue.depth,0,Me,Be,ue.data);else if(_.isData3DTexture)L?(he&&n.texStorage3D(e.TEXTURE_3D,we,Ie,ue.width,ue.height,ue.depth),ge&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,Be,ue.data)):n.texImage3D(e.TEXTURE_3D,0,Ie,ue.width,ue.height,ue.depth,0,Me,Be,ue.data);else if(_.isFramebufferTexture){if(he)if(L)n.texStorage2D(e.TEXTURE_2D,we,Ie,ue.width,ue.height);else{let fe=ue.width,oe=ue.height;for(let ye=0;ye<we;ye++)n.texImage2D(e.TEXTURE_2D,ye,Ie,fe,oe,0,Me,Be,null),fe>>=1,oe>>=1}}else if(Xe.length>0){if(L&&he){const fe=Nt(Xe[0]);n.texStorage2D(e.TEXTURE_2D,we,Ie,fe.width,fe.height)}for(let fe=0,oe=Xe.length;fe<oe;fe++)_e=Xe[fe],L?ge&&n.texSubImage2D(e.TEXTURE_2D,fe,0,0,Me,Be,_e):n.texImage2D(e.TEXTURE_2D,fe,Ie,Me,Be,_e);_.generateMipmaps=!1}else if(L){if(he){const fe=Nt(ue);n.texStorage2D(e.TEXTURE_2D,we,Ie,fe.width,fe.height)}ge&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,Be,ue)}else n.texImage2D(e.TEXTURE_2D,0,Ie,Me,Be,ue);p(_)&&u(ne),Ue.__version=ee.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function U(T,_,W){if(_.image.length!==6)return;const ne=G(T,_),se=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+W);const ee=i.get(se);if(se.version!==ee.__version||ne===!0){n.activeTexture(e.TEXTURE0+W);const Ue=Ft.getPrimaries(Ft.workingColorSpace),me=_.colorSpace===Bi?null:Ft.getPrimaries(_.colorSpace),Ce=_.colorSpace===Bi||Ue===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=_.isCompressedTexture||_.image[0].isCompressedTexture,ue=_.image[0]&&_.image[0].isDataTexture,Me=[];for(let oe=0;oe<6;oe++)!Pe&&!ue?Me[oe]=v(_.image[oe],!0,a.maxCubemapSize):Me[oe]=ue?_.image[oe].image:_.image[oe],Me[oe]=Vt(_,Me[oe]);const Be=Me[0],Ie=o.convert(_.format,_.colorSpace),_e=o.convert(_.type),Xe=x(_.internalFormat,Ie,_e,_.colorSpace),L=_.isVideoTexture!==!0,he=ee.__version===void 0||ne===!0,ge=se.dataReady;let we=P(_,Be);le(e.TEXTURE_CUBE_MAP,_);let fe;if(Pe){L&&he&&n.texStorage2D(e.TEXTURE_CUBE_MAP,we,Xe,Be.width,Be.height);for(let oe=0;oe<6;oe++){fe=Me[oe].mipmaps;for(let ye=0;ye<fe.length;ye++){const ke=fe[ye];_.format!==qn?Ie!==null?L?ge&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,0,0,ke.width,ke.height,Ie,ke.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,Xe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,0,0,ke.width,ke.height,Ie,_e,ke.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye,Xe,ke.width,ke.height,0,Ie,_e,ke.data)}}}else{if(fe=_.mipmaps,L&&he){fe.length>0&&we++;const oe=Nt(Me[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,we,Xe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Me[oe].width,Me[oe].height,Ie,_e,Me[oe].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,Me[oe].width,Me[oe].height,0,Ie,_e,Me[oe].data);for(let ye=0;ye<fe.length;ye++){const _t=fe[ye].image[oe].image;L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,0,0,_t.width,_t.height,Ie,_e,_t.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,Xe,_t.width,_t.height,0,Ie,_e,_t.data)}}else{L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ie,_e,Me[oe]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,Ie,_e,Me[oe]);for(let ye=0;ye<fe.length;ye++){const ke=fe[ye];L?ge&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,0,0,Ie,_e,ke.image[oe]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye+1,Xe,Ie,_e,ke.image[oe])}}}p(_)&&u(e.TEXTURE_CUBE_MAP),ee.__version=se.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function $(T,_,W,ne,se,ee){const Ue=o.convert(W.format,W.colorSpace),me=o.convert(W.type),Ce=x(W.internalFormat,Ue,me,W.colorSpace),Pe=i.get(_),ue=i.get(W);if(ue.__renderTarget=_,!Pe.__hasExternalTextures){const Me=Math.max(1,_.width>>ee),Be=Math.max(1,_.height>>ee);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?n.texImage3D(se,ee,Ce,Me,Be,_.depth,0,Ue,me,null):n.texImage2D(se,ee,Ce,Me,Be,0,Ue,me,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),Re(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,se,ue.__webglTexture,0,Et(_)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,se,ue.__webglTexture,ee),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(T,_,W){if(e.bindRenderbuffer(e.RENDERBUFFER,T),_.depthBuffer){const ne=_.depthTexture,se=ne&&ne.isDepthTexture?ne.type:null,ee=b(_.stencilBuffer,se),Ue=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=Et(_);Re(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,ee,_.width,_.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,ee,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,ee,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ue,e.RENDERBUFFER,T)}else{const ne=_.textures;for(let se=0;se<ne.length;se++){const ee=ne[se],Ue=o.convert(ee.format,ee.colorSpace),me=o.convert(ee.type),Ce=x(ee.internalFormat,Ue,me,ee.colorSpace),Pe=Et(_);W&&Re(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,Ce,_.width,_.height):Re(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe,Ce,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(_.depthTexture);ne.__renderTarget=_,(!ne.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);const se=ne.__webglTexture,ee=Et(_);if(_.depthTexture.format===Va)Re(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(_.depthTexture.format===Lo)Re(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function be(T){const _=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const ne=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ne){const se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ne.removeEventListener("dispose",se)};ne.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=ne}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const ne=T.texture.mipmaps;ne&&ne.length>0?ce(_.__webglFramebuffer[0],T):ce(_.__webglFramebuffer,T)}else if(W){_.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[ne]),_.__webglDepthbuffer[ne]===void 0)_.__webglDepthbuffer[ne]=e.createRenderbuffer(),ae(_.__webglDepthbuffer[ne],T,!1);else{const se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,ee)}}else{const ne=T.texture.mipmaps;if(ne&&ne.length>0?n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),ae(_.__webglDepthbuffer,T,!1);else{const se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,ee)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function $e(T,_,W){const ne=i.get(T);_!==void 0&&$(ne.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&be(T)}function C(T){const _=T.texture,W=i.get(T),ne=i.get(_);T.addEventListener("dispose",O);const se=T.textures,ee=T.isWebGLCubeRenderTarget===!0,Ue=se.length>1;if(Ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=_.version,r.memory.textures++),ee){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)W.__webglFramebuffer[me][Ce]=e.createFramebuffer()}else W.__webglFramebuffer[me]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<_.mipmaps.length;me++)W.__webglFramebuffer[me]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(Ue)for(let me=0,Ce=se.length;me<Ce;me++){const Pe=i.get(se[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=e.createTexture(),r.memory.textures++)}if(T.samples>0&&Re(T)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const Ce=se[me];W.__webglColorRenderbuffer[me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[me]);const Pe=o.convert(Ce.format,Ce.colorSpace),ue=o.convert(Ce.type),Me=x(Ce.internalFormat,Pe,ue,Ce.colorSpace,T.isXRRenderTarget===!0),Be=Et(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Be,Me,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,W.__webglColorRenderbuffer[me])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(W.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ee){n.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),le(e.TEXTURE_CUBE_MAP,_);for(let me=0;me<6;me++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)$(W.__webglFramebuffer[me][Ce],T,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce);else $(W.__webglFramebuffer[me],T,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(_)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ue){for(let me=0,Ce=se.length;me<Ce;me++){const Pe=se[me],ue=i.get(Pe);let Me=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Me=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Me,ue.__webglTexture),le(Me,Pe),$(W.__webglFramebuffer,T,Pe,e.COLOR_ATTACHMENT0+me,Me,0),p(Pe)&&u(Me)}n.unbindTexture()}else{let me=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(me=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(me,ne.__webglTexture),le(me,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)$(W.__webglFramebuffer[Ce],T,_,e.COLOR_ATTACHMENT0,me,Ce);else $(W.__webglFramebuffer,T,_,e.COLOR_ATTACHMENT0,me,0);p(_)&&u(me),n.unbindTexture()}T.depthBuffer&&be(T)}function gt(T){const _=T.textures;for(let W=0,ne=_.length;W<ne;W++){const se=_[W];if(p(se)){const ee=w(T),Ue=i.get(se).__webglTexture;n.bindTexture(ee,Ue),u(ee),n.unbindTexture()}}}const We=[],Oe=[];function Te(T){if(T.samples>0){if(Re(T)===!1){const _=T.textures,W=T.width,ne=T.height;let se=e.COLOR_BUFFER_BIT;const ee=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ue=i.get(T),me=_.length>1;if(me)for(let Pe=0;Pe<_.length;Pe++)n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Ce=T.texture.mipmaps;Ce&&Ce.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<_.length;Pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);const ue=i.get(_[Pe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ue,0)}e.blitFramebuffer(0,0,W,ne,0,0,W,ne,se,e.NEAREST),l===!0&&(We.length=0,Oe.length=0,We.push(e.COLOR_ATTACHMENT0+Pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(We.push(ee),Oe.push(ee),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<_.length;Pe++){n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);const ue=i.get(_[Pe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pe,e.TEXTURE_2D,ue,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function Et(T){return Math.min(a.maxSamples,T.samples)}function Re(T){const _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ye(T){const _=r.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Vt(T,_){const W=T.colorSpace,ne=T.format,se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==ko&&W!==Bi&&(Ft.getTransfer(W)===bt?(ne!==qn||se!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),_}function Nt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=$e,this.setupRenderTarget=C,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Re}function Yh(e,t){function n(i,a=Bi){let o;const r=Ft.getTransfer(a);if(i===Ci)return e.UNSIGNED_BYTE;if(i===t0)return e.UNSIGNED_SHORT_4_4_4_4;if(i===n0)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Al)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===yl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rl)return e.BYTE;if(i===Cl)return e.SHORT;if(i===Fo)return e.UNSIGNED_SHORT;if(i===o0)return e.INT;if(i===co)return e.UNSIGNED_INT;if(i===wi)return e.FLOAT;if(i===Wo)return e.HALF_FLOAT;if(i===Pl)return e.ALPHA;if(i===Il)return e.RGB;if(i===qn)return e.RGBA;if(i===Va)return e.DEPTH_COMPONENT;if(i===Lo)return e.DEPTH_STENCIL;if(i===Ul)return e.RED;if(i===a0)return e.RED_INTEGER;if(i===Dl)return e.RG;if(i===r0)return e.RG_INTEGER;if(i===s0)return e.RGBA_INTEGER;if(i===ia||i===oa||i===aa||i===ra)if(r===bt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ia)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ia)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lr||i===cr||i===fr||i===dr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===lr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ur||i===hr||i===pr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ur||i===hr)return r===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===pr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mr||i===gr||i===vr||i===_r||i===xr||i===Mr||i===br||i===Sr||i===Er||i===wr||i===Tr||i===Ar||i===yr||i===Rr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===mr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_r)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===br)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Er)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ar)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rr)return r===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cr||i===Pr||i===Ir)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Cr)return r===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ir)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ur||i===Dr||i===Nr||i===Lr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ur)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Dr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const qh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kh=`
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

}`;class $h{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new i0(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new en({vertexShader:qh,fragmentShader:Kh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pt(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zh extends q0{constructor(t,n){super();const i=this;let a=null,o=1,r=null,s="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",p=new $h,u={},w=n.getContextAttributes();let x=null,b=null;const P=[],I=[],O=new tn;let N=null;const S=new Ai;S.viewport=new hn;const E=new Ai;E.viewport=new hn;const D=[S,E],V=new K0;let Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let U=P[A];return U===void 0&&(U=new ta,P[A]=U),U.getTargetRaySpace()},this.getControllerGrip=function(A){let U=P[A];return U===void 0&&(U=new ta,P[A]=U),U.getGripSpace()},this.getHand=function(A){let U=P[A];return U===void 0&&(U=new ta,P[A]=U),U.getHandSpace()};function k(A){const U=I.indexOf(A.inputSource);if(U===-1)return;const $=P[U];$!==void 0&&($.update(A.inputSource,A.frame,c||r),$.dispatchEvent({type:A.type,data:A.inputSource}))}function q(){a.removeEventListener("select",k),a.removeEventListener("selectstart",k),a.removeEventListener("selectend",k),a.removeEventListener("squeeze",k),a.removeEventListener("squeezestart",k),a.removeEventListener("squeezeend",k),a.removeEventListener("end",q),a.removeEventListener("inputsourceschange",J);for(let A=0;A<P.length;A++){const U=I[A];U!==null&&(I[A]=null,P[A].disconnect(U))}Y=null,K=null,p.reset();for(const A in u)delete u[A];t.setRenderTarget(x),m=null,d=null,f=null,a=null,b=null,y.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){o=A,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){s=A,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(a,n)),f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(A){if(a=A,a!==null){if(x=t.getRenderTarget(),a.addEventListener("select",k),a.addEventListener("selectstart",k),a.addEventListener("selectend",k),a.addEventListener("squeeze",k),a.addEventListener("squeezestart",k),a.addEventListener("squeezeend",k),a.addEventListener("end",q),a.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await n.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(O),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ae=null,ce=null;w.depth&&(ce=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,$=w.stencil?Lo:Va,ae=w.stencil?lo:co);const be={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(be),a.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ri(d.textureWidth,d.textureHeight,{format:qn,type:Ci,depthTexture:new Js(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(a,n,$),a.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ri(m.framebufferWidth,m.framebufferHeight,{format:qn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(s),y.setContext(a),y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(A){for(let U=0;U<A.removed.length;U++){const $=A.removed[U],ae=I.indexOf($);ae>=0&&(I[ae]=null,P[ae].disconnect($))}for(let U=0;U<A.added.length;U++){const $=A.added[U];let ae=I.indexOf($);if(ae===-1){for(let be=0;be<P.length;be++)if(be>=I.length){I.push($),ae=be;break}else if(I[be]===null){I[be]=$,ae=be;break}if(ae===-1)break}const ce=P[ae];ce&&ce.connect($)}}const X=new Ne,pe=new Ne;function H(A,U,$){X.setFromMatrixPosition(U.matrixWorld),pe.setFromMatrixPosition($.matrixWorld);const ae=X.distanceTo(pe),ce=U.projectionMatrix.elements,be=$.projectionMatrix.elements,$e=ce[14]/(ce[10]-1),C=ce[14]/(ce[10]+1),gt=(ce[9]+1)/ce[5],We=(ce[9]-1)/ce[5],Oe=(ce[8]-1)/ce[0],Te=(be[8]+1)/be[0],Et=$e*Oe,Re=$e*Te,Ye=ae/(-Oe+Te),Vt=Ye*-Oe;if(U.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Vt),A.translateZ(Ye),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),ce[10]===-1)A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const Nt=$e+Ye,T=C+Ye,_=Et-Vt,W=Re+(ae-Vt),ne=gt*C/T*Nt,se=We*C/T*Nt;A.projectionMatrix.makePerspective(_,W,ne,se,Nt,T),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function ie(A,U){U===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(U.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(a===null)return;let U=A.near,$=A.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&($=p.depthFar)),V.near=E.near=S.near=U,V.far=E.far=S.far=$,(Y!==V.near||K!==V.far)&&(a.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,K=V.far),V.layers.mask=A.layers.mask|6,S.layers.mask=V.layers.mask&3,E.layers.mask=V.layers.mask&5;const ae=A.parent,ce=V.cameras;ie(V,ae);for(let be=0;be<ce.length;be++)ie(ce[be],ae);ce.length===2?H(V,S,E):V.projectionMatrix.copy(S.projectionMatrix),le(A,V,ae)};function le(A,U,$){$===null?A.matrix.copy(U.matrixWorld):(A.matrix.copy($.matrixWorld),A.matrix.invert(),A.matrix.multiply(U.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=$0*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(A){l=A,d!==null&&(d.fixedFoveation=A),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=A)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(A){return u[A]};let G=null;function te(A,U){if(h=U.getViewerPose(c||r),g=U,h!==null){const $=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let ae=!1;$.length!==V.cameras.length&&(V.cameras.length=0,ae=!0);for(let C=0;C<$.length;C++){const gt=$[C];let We=null;if(m!==null)We=m.getViewport(gt);else{const Te=f.getViewSubImage(d,gt);We=Te.viewport,C===0&&(t.setRenderTargetTextures(b,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(b))}let Oe=D[C];Oe===void 0&&(Oe=new Ai,Oe.layers.enable(C),Oe.viewport=new hn,D[C]=Oe),Oe.matrix.fromArray(gt.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(gt.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(We.x,We.y,We.width,We.height),C===0&&(V.matrix.copy(Oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ae===!0&&V.cameras.push(Oe)}const ce=a.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const C=f.getDepthInformation($[0]);C&&C.isValid&&C.texture&&p.init(C,a.renderState)}if(ce&&ce.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let C=0;C<$.length;C++){const gt=$[C].camera;if(gt){let We=u[gt];We||(We=new i0,u[gt]=We);const Oe=f.getCameraImage(gt);We.sourceTexture=Oe}}}}for(let $=0;$<P.length;$++){const ae=I[$],ce=P[$];ae!==null&&ce!==void 0&&ce.update(ae,U,c||r)}G&&G(A,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),g=null}const y=new M0;y.setAnimationLoop(te),this.setAnimationLoop=function(A){G=A},this.dispose=function(){}}}const hi=new Ge,jh=new Dt;function Qh(e,t){function n(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,c0(e)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function a(p,u,w,x,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(p,u):u.isMeshToonMaterial?(o(p,u),f(p,u)):u.isMeshPhongMaterial?(o(p,u),h(p,u)):u.isMeshStandardMaterial?(o(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,b)):u.isMeshMatcapMaterial?(o(p,u),g(p,u)):u.isMeshDepthMaterial?o(p,u):u.isMeshDistanceMaterial?(o(p,u),v(p,u)):u.isMeshNormalMaterial?o(p,u):u.isLineBasicMaterial?(r(p,u),u.isLineDashedMaterial&&s(p,u)):u.isPointsMaterial?l(p,u,w,x):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,n(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,n(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===vn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,n(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===vn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,n(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,n(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const w=t.get(u),x=w.envMap,b=w.envMapRotation;x&&(p.envMap.value=x,hi.copy(b),hi.x*=-1,hi.y*=-1,hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),p.envMapRotation.value.setFromMatrix4(jh.makeRotationFromEuler(hi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,p.aoMapTransform))}function r(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,n(u.map,p.mapTransform))}function s(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,w,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=x*.5,u.map&&(p.map.value=u.map,n(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,n(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){const w=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Jh(e,t,n,i){let a={},o={},r=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const b=x.program;i.uniformBlockBinding(w,b)}function c(w,x){let b=a[w.id];b===void 0&&(g(w),b=h(w),a[w.id]=b,w.addEventListener("dispose",p));const P=x.program;i.updateUBOMapping(w,P);const I=t.render.frame;o[w.id]!==I&&(d(w),o[w.id]=I)}function h(w){const x=f();w.__bindingPointIndex=x;const b=e.createBuffer(),P=w.__size,I=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,P,I),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,b),b}function f(){for(let w=0;w<s;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const x=a[w.id],b=w.uniforms,P=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let I=0,O=b.length;I<O;I++){const N=Array.isArray(b[I])?b[I]:[b[I]];for(let S=0,E=N.length;S<E;S++){const D=N[S];if(m(D,I,S,P)===!0){const V=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value];let K=0;for(let k=0;k<Y.length;k++){const q=Y[k],J=v(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,V+K,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,K),K+=J.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(w,x,b,P){const I=w.value,O=x+"_"+b;if(P[O]===void 0)return typeof I=="number"||typeof I=="boolean"?P[O]=I:P[O]=I.clone(),!0;{const N=P[O];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return P[O]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function g(w){const x=w.uniforms;let b=0;const P=16;for(let O=0,N=x.length;O<N;O++){const S=Array.isArray(x[O])?x[O]:[x[O]];for(let E=0,D=S.length;E<D;E++){const V=S[E],Y=Array.isArray(V.value)?V.value:[V.value];for(let K=0,k=Y.length;K<k;K++){const q=Y[K],J=v(q),X=b%P,pe=X%J.boundary,H=X+pe;b+=pe,H!==0&&P-H<J.storage&&(b+=P-H),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=J.storage}}}const I=b%P;return I>0&&(b+=P-I),w.__size=b,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function p(w){const x=w.target;x.removeEventListener("dispose",p);const b=r.indexOf(x.__bindingPointIndex);r.splice(b,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete o[x.id]}function u(){for(const w in a)e.deleteBuffer(a[w]);r=[],a={},o={}}return{bind:l,update:c,dispose:u}}class ep{constructor(t={}){const{canvas:n=W0(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,u=null;const w=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1;this._outputColorSpace=_n;let I=0,O=0,N=null,S=-1,E=null;const D=new hn,V=new hn;let Y=null;const K=new He(0);let k=0,q=n.width,J=n.height,X=1,pe=null,H=null;const ie=new hn(0,0,q,J),le=new hn(0,0,q,J);let G=!1;const te=new Ha;let y=!1,A=!1;const U=new Dt,$=new Ne,ae=new hn,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function $e(){return N===null?X:1}let C=i;function gt(M,F){return n.getContext(M,F)}try{const M={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${k0}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",we,!1),n.addEventListener("webglcontextcreationerror",fe,!1),C===null){const F="webgl2";if(C=gt(F,M),C===null)throw gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let We,Oe,Te,Et,Re,Ye,Vt,Nt,T,_,W,ne,se,ee,Ue,me,Ce,Pe,ue,Me,Be,Ie,_e,Xe;function L(){We=new fu(C),We.init(),Ie=new Yh(C,We),Oe=new iu(C,We,t,Ie),Te=new kh(C,We),Oe.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),Et=new hu(C),Re=new Ih,Ye=new Xh(C,We,Te,Re,Oe,Ie,Et),Vt=new au(b),Nt=new cu(b),T=new _c(C),_e=new tu(C,T),_=new du(C,T,Et,_e),W=new mu(C,_,T,Et),ue=new pu(C,Oe,Ye),me=new ou(Re),ne=new Ph(b,Vt,Nt,We,Oe,_e,me),se=new Qh(b,Re),ee=new Dh,Ue=new zh(We),Pe=new eu(b,Vt,Nt,Te,W,m,l),Ce=new Vh(b,W,Oe),Xe=new Jh(C,Et,Oe,Te),Me=new nu(C,We,Et),Be=new uu(C,We,Et),Et.programs=ne.programs,b.capabilities=Oe,b.extensions=We,b.properties=Re,b.renderLists=ee,b.shadowMap=Ce,b.state=Te,b.info=Et}L();const he=new Zh(b,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(q,J,!1))},this.getSize=function(M){return M.set(q,J)},this.setSize=function(M,F,Z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=M,J=F,n.width=Math.floor(M*X),n.height=Math.floor(F*X),Z===!0&&(n.style.width=M+"px",n.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(q*X,J*X).floor()},this.setDrawingBufferSize=function(M,F,Z){q=M,J=F,X=Z,n.width=Math.floor(M*Z),n.height=Math.floor(F*Z),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(ie)},this.setViewport=function(M,F,Z,j){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,F,Z,j),Te.viewport(D.copy(ie).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,F,Z,j){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,F,Z,j),Te.scissor(V.copy(le).multiplyScalar(X).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(M){Te.setScissorTest(G=M)},this.setOpaqueSort=function(M){pe=M},this.setTransparentSort=function(M){H=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Z=!0){let j=0;if(M){let z=!1;if(N!==null){const de=N.texture.format;z=de===s0||de===r0||de===a0}if(z){const de=N.texture.type,xe=de===Ci||de===co||de===Fo||de===lo||de===t0||de===n0,Ae=Pe.getClearColor(),Se=Pe.getClearAlpha(),Fe=Ae.r,ze=Ae.g,De=Ae.b;xe?(g[0]=Fe,g[1]=ze,g[2]=De,g[3]=Se,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Fe,v[1]=ze,v[2]=De,v[3]=Se,C.clearBufferiv(C.COLOR,0,v))}else j|=C.COLOR_BUFFER_BIT}F&&(j|=C.DEPTH_BUFFER_BIT),Z&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",we,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),Pe.dispose(),ee.dispose(),Ue.dispose(),Re.dispose(),Vt.dispose(),Nt.dispose(),W.dispose(),_e.dispose(),Xe.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",In),he.removeEventListener("sessionend",tr),fi.stop()};function ge(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const M=Et.autoReset,F=Ce.enabled,Z=Ce.autoUpdate,j=Ce.needsUpdate,z=Ce.type;L(),Et.autoReset=M,Ce.enabled=F,Ce.autoUpdate=Z,Ce.needsUpdate=j,Ce.type=z}function fe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function oe(M){const F=M.target;F.removeEventListener("dispose",oe),ye(F)}function ye(M){ke(M),Re.remove(M)}function ke(M){const F=Re.get(M).programs;F!==void 0&&(F.forEach(function(Z){ne.releaseProgram(Z)}),M.isShaderMaterial&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Z,j,z,de){F===null&&(F=ce);const xe=z.isMesh&&z.matrixWorld.determinant()<0,Ae=F0(M,F,Z,j,z);Te.setMaterial(j,xe);let Se=Z.index,Fe=1;if(j.wireframe===!0){if(Se=_.getWireframeAttribute(Z),Se===void 0)return;Fe=2}const ze=Z.drawRange,De=Z.attributes.position;let Ze=ze.start*Fe,mt=(ze.start+ze.count)*Fe;de!==null&&(Ze=Math.max(Ze,de.start*Fe),mt=Math.min(mt,(de.start+de.count)*Fe)),Se!==null?(Ze=Math.max(Ze,0),mt=Math.min(mt,Se.count)):De!=null&&(Ze=Math.max(Ze,0),mt=Math.min(mt,De.count));const Ct=mt-Ze;if(Ct<0||Ct===1/0)return;_e.setup(z,j,Ae,Z,Se);let xt,vt=Me;if(Se!==null&&(xt=T.get(Se),vt=Be,vt.setIndex(xt)),z.isMesh)j.wireframe===!0?(Te.setLineWidth(j.wireframeLinewidth*$e()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(z.isLine){let Le=j.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*$e()),z.isLineSegments?vt.setMode(C.LINES):z.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else z.isPoints?vt.setMode(C.POINTS):z.isSprite&&vt.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,yt=z._multiDrawCounts,tt=z._multiDrawCount,pn=Se?T.get(Se).bytesPerElement:1,Ui=Re.get(j).currentProgram.getUniforms();for(let mn=0;mn<tt;mn++)Ui.setValue(C,"_gl_DrawID",mn),vt.render(Le[mn]/pn,yt[mn])}else if(z.isInstancedMesh)vt.renderInstances(Ze,Ct,z.count);else if(Z.isInstancedBufferGeometry){const Le=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,yt=Math.min(Z.instanceCount,Le);vt.renderInstances(Ze,Ct,yt)}else vt.render(Ze,Ct)};function _t(M,F,Z){M.transparent===!0&&M.side===Ut&&M.forceSinglePass===!1?(M.side=vn,M.needsUpdate=!0,_o(M,F,Z),M.side=oo,M.needsUpdate=!0,_o(M,F,Z),M.side=Ut):_o(M,F,Z)}this.compile=function(M,F,Z=null){Z===null&&(Z=M),u=Ue.get(Z),u.init(F),x.push(u),Z.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),M!==Z&&M.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();const j=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const de=z.material;if(de)if(Array.isArray(de))for(let xe=0;xe<de.length;xe++){const Ae=de[xe];_t(Ae,Z,z),j.add(Ae)}else _t(de,Z,z),j.add(de)}),u=x.pop(),j},this.compileAsync=function(M,F,Z=null){const j=this.compile(M,F,Z);return new Promise(z=>{function de(){if(j.forEach(function(xe){Re.get(xe).currentProgram.isReady()&&j.delete(xe)}),j.size===0){z(M);return}setTimeout(de,10)}We.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ct=null;function Hn(M){ct&&ct(M)}function In(){fi.stop()}function tr(){fi.start()}const fi=new M0;fi.setAnimationLoop(Hn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(M){ct=M,he.setAnimationLoop(M),M===null?fi.stop():fi.start()},he.addEventListener("sessionstart",In),he.addEventListener("sessionend",tr),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,F,N),u=Ue.get(M,x.length),u.init(F),x.push(u),U.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),te.setFromProjectionMatrix(U,sr,F.reversedDepth),A=this.localClippingEnabled,y=me.init(this.clippingPlanes,A),p=ee.get(M,w.length),p.init(),w.push(p),he.enabled===!0&&he.isPresenting===!0){const de=b.xr.getDepthSensingMesh();de!==null&&Jo(de,F,-1/0,b.sortObjects)}Jo(M,F,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(pe,H),be=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,be&&Pe.addToRenderList(p,M),this.info.render.frame++,y===!0&&me.beginShadows();const Z=u.state.shadowsArray;Ce.render(Z,M,F),y===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,z=p.transmissive;if(u.setupLights(),F.isArrayCamera){const de=F.cameras;if(z.length>0)for(let xe=0,Ae=de.length;xe<Ae;xe++){const Se=de[xe];ir(j,z,M,Se)}be&&Pe.render(M);for(let xe=0,Ae=de.length;xe<Ae;xe++){const Se=de[xe];nr(p,M,Se,Se.viewport)}}else z.length>0&&ir(j,z,M,F),be&&Pe.render(M),nr(p,M,F);N!==null&&O===0&&(Ye.updateMultisampleRenderTarget(N),Ye.updateRenderTargetMipmap(N)),M.isScene===!0&&M.onAfterRender(b,M,F),_e.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(u=x[x.length-1],y===!0&&me.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Jo(M,F,Z,j){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||te.intersectsSprite(M)){j&&ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(U);const xe=W.update(M),Ae=M.material;Ae.visible&&p.push(M,xe,Ae,Z,ae.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||te.intersectsObject(M))){const xe=W.update(M),Ae=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ae.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ae.copy(xe.boundingSphere.center)),ae.applyMatrix4(M.matrixWorld).applyMatrix4(U)),Array.isArray(Ae)){const Se=xe.groups;for(let Fe=0,ze=Se.length;Fe<ze;Fe++){const De=Se[Fe],Ze=Ae[De.materialIndex];Ze&&Ze.visible&&p.push(M,xe,Ze,Z,ae.z,De)}}else Ae.visible&&p.push(M,xe,Ae,Z,ae.z,null)}}const de=M.children;for(let xe=0,Ae=de.length;xe<Ae;xe++)Jo(de[xe],F,Z,j)}function nr(M,F,Z,j){const z=M.opaque,de=M.transmissive,xe=M.transparent;u.setupLightsView(Z),y===!0&&me.setGlobalState(b.clippingPlanes,Z),j&&Te.viewport(D.copy(j)),z.length>0&&vo(z,F,Z),de.length>0&&vo(de,F,Z),xe.length>0&&vo(xe,F,Z),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ir(M,F,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new Ri(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Wo:Ci,minFilter:Ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));const de=u.state.transmissionRenderTarget[j.id],xe=j.viewport||D;de.setSize(xe.z*b.transmissionResolutionScale,xe.w*b.transmissionResolutionScale);const Ae=b.getRenderTarget(),Se=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(de),b.getClearColor(K),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear(),be&&Pe.render(Z);const ze=b.toneMapping;b.toneMapping=ii;const De=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),y===!0&&me.setGlobalState(b.clippingPlanes,j),vo(M,Z,j),Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let mt=0,Ct=F.length;mt<Ct;mt++){const xt=F[mt],vt=xt.object,Le=xt.geometry,yt=xt.material,tt=xt.group;if(yt.side===Ut&&vt.layers.test(j.layers)){const pn=yt.side;yt.side=vn,yt.needsUpdate=!0,or(vt,Z,j,Le,yt,tt),yt.side=pn,yt.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de))}b.setRenderTarget(Ae,Se,Fe),b.setClearColor(K,k),De!==void 0&&(j.viewport=De),b.toneMapping=ze}function vo(M,F,Z){const j=F.isScene===!0?F.overrideMaterial:null;for(let z=0,de=M.length;z<de;z++){const xe=M[z],Ae=xe.object,Se=xe.geometry,Fe=xe.group;let ze=xe.material;ze.allowOverride===!0&&j!==null&&(ze=j),Ae.layers.test(Z.layers)&&or(Ae,F,Z,Se,ze,Fe)}}function or(M,F,Z,j,z,de){M.onBeforeRender(b,F,Z,j,z,de),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(b,F,Z,j,M,de),z.transparent===!0&&z.side===Ut&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,b.renderBufferDirect(Z,F,j,z,M,de),z.side=oo,z.needsUpdate=!0,b.renderBufferDirect(Z,F,j,z,M,de),z.side=Ut):b.renderBufferDirect(Z,F,j,z,M,de),M.onAfterRender(b,F,Z,j,z,de)}function _o(M,F,Z){F.isScene!==!0&&(F=ce);const j=Re.get(M),z=u.state.lights,de=u.state.shadowsArray,xe=z.state.version,Ae=ne.getParameters(M,z.state,de,F,Z),Se=ne.getProgramCacheKey(Ae);let Fe=j.programs;j.environment=M.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(M.isMeshStandardMaterial?Nt:Vt).get(M.envMap||j.environment),j.envMapRotation=j.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Fe===void 0&&(M.addEventListener("dispose",oe),Fe=new Map,j.programs=Fe);let ze=Fe.get(Se);if(ze!==void 0){if(j.currentProgram===ze&&j.lightsStateVersion===xe)return rr(M,Ae),ze}else Ae.uniforms=ne.getUniforms(M),M.onBeforeCompile(Ae,b),ze=ne.acquireProgram(Ae,Se),Fe.set(Se,ze),j.uniforms=Ae.uniforms;const De=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=me.uniform),rr(M,Ae),j.needsLights=z0(M),j.lightsStateVersion=xe,j.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.directionalShadowMap.value=z.state.directionalShadowMap,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotShadowMap.value=z.state.spotShadowMap,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMap.value=z.state.pointShadowMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=ze,j.uniformsList=null,ze}function ar(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=Uo.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function rr(M,F){const Z=Re.get(M);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function F0(M,F,Z,j,z){F.isScene!==!0&&(F=ce),Ye.resetTextureUnits();const de=F.fog,xe=j.isMeshStandardMaterial?F.environment:null,Ae=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ko,Se=(j.isMeshStandardMaterial?Nt:Vt).get(j.envMap||xe),Fe=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ze=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!Z.morphAttributes.position,Ze=!!Z.morphAttributes.normal,mt=!!Z.morphAttributes.color;let Ct=ii;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ct=b.toneMapping);const xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=xt!==void 0?xt.length:0,Le=Re.get(j),yt=u.state.lights;if(y===!0&&(A===!0||M!==E)){const on=M===E&&j.id===S;me.setState(j,M,on)}let tt=!1;j.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==yt.state.version||Le.outputColorSpace!==Ae||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Se||j.fog===!0&&Le.fog!==de||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==me.numPlanes||Le.numIntersection!==me.numIntersection)||Le.vertexAlphas!==Fe||Le.vertexTangents!==ze||Le.morphTargets!==De||Le.morphNormals!==Ze||Le.morphColors!==mt||Le.toneMapping!==Ct||Le.morphTargetsCount!==vt)&&(tt=!0):(tt=!0,Le.__version=j.version);let pn=Le.currentProgram;tt===!0&&(pn=_o(j,F,z));let Ui=!1,mn=!1,qi=!1;const Rt=pn.getUniforms(),Mn=Le.uniforms;if(Te.useProgram(pn.program)&&(Ui=!0,mn=!0,qi=!0),j.id!==S&&(S=j.id,mn=!0),Ui||E!==M){Te.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Rt.setValue(C,"projectionMatrix",M.projectionMatrix),Rt.setValue(C,"viewMatrix",M.matrixWorldInverse);const fn=Rt.map.cameraPosition;fn!==void 0&&fn.setValue(C,$.setFromMatrixPosition(M.matrixWorld)),Oe.logarithmicDepthBuffer&&Rt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Rt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),E!==M&&(E=M,mn=!0,qi=!0)}if(z.isSkinnedMesh){Rt.setOptional(C,z,"bindMatrix"),Rt.setOptional(C,z,"bindMatrixInverse");const on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Rt.setValue(C,"boneTexture",on.boneTexture,Ye))}z.isBatchedMesh&&(Rt.setOptional(C,z,"batchingTexture"),Rt.setValue(C,"batchingTexture",z._matricesTexture,Ye),Rt.setOptional(C,z,"batchingIdTexture"),Rt.setValue(C,"batchingIdTexture",z._indirectTexture,Ye),Rt.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&Rt.setValue(C,"batchingColorTexture",z._colorsTexture,Ye));const bn=Z.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ue.update(z,Z,pn),(mn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Rt.setValue(C,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Mn.envMap.value=Se,Mn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Mn.envMapIntensity.value=F.environmentIntensity),mn&&(Rt.setValue(C,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&B0(Mn,qi),de&&j.fog===!0&&se.refreshFogUniforms(Mn,de),se.refreshMaterialUniforms(Mn,j,X,J,u.state.transmissionRenderTarget[M.id]),Uo.upload(C,ar(Le),Mn,Ye)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Uo.upload(C,ar(Le),Mn,Ye),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Rt.setValue(C,"center",z.center),Rt.setValue(C,"modelViewMatrix",z.modelViewMatrix),Rt.setValue(C,"normalMatrix",z.normalMatrix),Rt.setValue(C,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const on=j.uniformsGroups;for(let fn=0,ea=on.length;fn<ea;fn++){const di=on[fn];Xe.update(di,pn),Xe.bind(di,pn)}}return pn}function B0(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function z0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,F,Z){const j=Re.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Re.get(M.texture).__webglTexture=F,Re.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){const Z=Re.get(M);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0};const G0=C.createFramebuffer();this.setRenderTarget=function(M,F=0,Z=0){N=M,I=F,O=Z;let j=!0,z=null,de=!1,xe=!1;if(M){const Se=Re.get(M);if(Se.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(Se.__hasExternalTextures)Ye.rebindTextures(M,Re.get(M.texture).__webglTexture,Re.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const De=M.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&Re.has(De)&&(M.width!==De.image.width||M.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}const Fe=M.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(xe=!0);const ze=Re.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?z=ze[F][Z]:z=ze[F],de=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?z=Re.get(M).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[Z]:z=ze,D.copy(M.viewport),V.copy(M.scissor),Y=M.scissorTest}else D.copy(ie).multiplyScalar(X).floor(),V.copy(le).multiplyScalar(X).floor(),Y=G;if(Z!==0&&(z=G0),Te.bindFramebuffer(C.FRAMEBUFFER,z)&&j&&Te.drawBuffers(M,z),Te.viewport(D),Te.scissor(V),Te.setScissorTest(Y),de){const Se=Re.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,Z)}else if(xe){const Se=F;for(let Fe=0;Fe<M.textures.length;Fe++){const ze=Re.get(M.textures[Fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,Z,Se)}}else if(M!==null&&Z!==0){const Se=Re.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(M,F,Z,j,z,de,xe,Ae=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){Te.bindFramebuffer(C.FRAMEBUFFER,Se);try{const Fe=M.textures[Ae],ze=Fe.format,De=Fe.type;if(!Oe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-j&&Z>=0&&Z<=M.height-z&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae),C.readPixels(F,Z,j,z,Ie.convert(ze),Ie.convert(De),de))}finally{const Fe=N!==null?Re.get(N).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(M,F,Z,j,z,de,xe,Ae=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(F>=0&&F<=M.width-j&&Z>=0&&Z<=M.height-z){Te.bindFramebuffer(C.FRAMEBUFFER,Se);const Fe=M.textures[Ae],ze=Fe.format,De=Fe.type;if(!Oe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ae),C.readPixels(F,Z,j,z,Ie.convert(ze),Ie.convert(De),0);const mt=N!==null?Re.get(N).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,mt);const Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await X0(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(Ze),C.deleteSync(Ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Z=0){const j=Math.pow(2,-Z),z=Math.floor(M.image.width*j),de=Math.floor(M.image.height*j),xe=F!==null?F.x:0,Ae=F!==null?F.y:0;Ye.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,xe,Ae,z,de),Te.unbindTexture()};const H0=C.createFramebuffer(),V0=C.createFramebuffer();this.copyTextureToTexture=function(M,F,Z=null,j=null,z=0,de=null){de===null&&(z!==0?(Ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=z,z=0):de=0);let xe,Ae,Se,Fe,ze,De,Ze,mt,Ct;const xt=M.isCompressedTexture?M.mipmaps[de]:M.image;if(Z!==null)xe=Z.max.x-Z.min.x,Ae=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Fe=Z.min.x,ze=Z.min.y,De=Z.isBox3?Z.min.z:0;else{const bn=Math.pow(2,-z);xe=Math.floor(xt.width*bn),Ae=Math.floor(xt.height*bn),M.isDataArrayTexture?Se=xt.depth:M.isData3DTexture?Se=Math.floor(xt.depth*bn):Se=1,Fe=0,ze=0,De=0}j!==null?(Ze=j.x,mt=j.y,Ct=j.z):(Ze=0,mt=0,Ct=0);const vt=Ie.convert(F.format),Le=Ie.convert(F.type);let yt;F.isData3DTexture?(Ye.setTexture3D(F,0),yt=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ye.setTexture2DArray(F,0),yt=C.TEXTURE_2D_ARRAY):(Ye.setTexture2D(F,0),yt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const tt=C.getParameter(C.UNPACK_ROW_LENGTH),pn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ui=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),qi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,xt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ze),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);const Rt=M.isDataArrayTexture||M.isData3DTexture,Mn=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const bn=Re.get(M),on=Re.get(F),fn=Re.get(bn.__renderTarget),ea=Re.get(on.__renderTarget);Te.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let di=0;di<Se;di++)Rt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(M).__webglTexture,z,De+di),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,de,Ct+di)),C.blitFramebuffer(Fe,ze,xe,Ae,Ze,mt,xe,Ae,C.DEPTH_BUFFER_BIT,C.NEAREST);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Re.has(M)){const bn=Re.get(M),on=Re.get(F);Te.bindFramebuffer(C.READ_FRAMEBUFFER,H0),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,V0);for(let fn=0;fn<Se;fn++)Rt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bn.__webglTexture,z,De+fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bn.__webglTexture,z),Mn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,on.__webglTexture,de,Ct+fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,on.__webglTexture,de),z!==0?C.blitFramebuffer(Fe,ze,xe,Ae,Ze,mt,xe,Ae,C.COLOR_BUFFER_BIT,C.NEAREST):Mn?C.copyTexSubImage3D(yt,de,Ze,mt,Ct+fn,Fe,ze,xe,Ae):C.copyTexSubImage2D(yt,de,Ze,mt,Fe,ze,xe,Ae);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Mn?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(yt,de,Ze,mt,Ct,xe,Ae,Se,vt,Le,xt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(yt,de,Ze,mt,Ct,xe,Ae,Se,vt,xt.data):C.texSubImage3D(yt,de,Ze,mt,Ct,xe,Ae,Se,vt,Le,xt):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,de,Ze,mt,xe,Ae,vt,Le,xt.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,de,Ze,mt,xt.width,xt.height,vt,xt.data):C.texSubImage2D(C.TEXTURE_2D,de,Ze,mt,xe,Ae,vt,Le,xt);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ui),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qi),de===0&&F.generateMipmaps&&C.generateMipmap(yt),Te.unbindTexture()},this.initRenderTarget=function(M){Re.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),Te.unbindTexture()},this.resetState=function(){I=0,O=0,N=null,Te.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ft._getUnpackColorSpace()}}function tp(){const e={haze:{value:new He(13217422)},zenith:{value:new He(7702931)},light:{value:new He(16769704)},sunDir:{value:new Ne(-.72,.24,-.64)},band:{value:0},cover:{value:.3},night:{value:0},time:{value:0}},t=new en({side:vn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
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
}`}),n=new pt(new zt(224,32,14),t);return n.renderOrder=-2,{g:n,uniforms:e}}function ti(e,t=1){const n=new Bo().load(e);return n.colorSpace=_n,n.wrapS=n.wrapT=Pn,n.repeat.set(t,t),n.anisotropy=4,n}function np(e,t){const n=e.getAttribute("position"),i=e.getAttribute("normal"),a=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){const r=Math.abs(i.getX(o)),s=Math.abs(i.getY(o)),l=Math.abs(i.getZ(o)),c=n.getX(o),h=n.getY(o),f=n.getZ(o);let d=c,m=h;s>.72?(d=c,m=f):r>l&&(d=f),a[o*2]=d/t,a[o*2+1]=m/t}e.setAttribute("uv",new Rn(a,2))}function ip(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");let n=4611;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);t.lineCap="round";for(let o=0;o<14;o++){const r=o/14*Math.PI*2,s=46+i()*62,l=128+Math.cos(r)*s,c=128+Math.sin(r)*s;t.strokeStyle="#514631",t.lineWidth=2,t.beginPath(),t.moveTo(128,130),t.quadraticCurveTo(120+(l-128)*.44,120+(c-128)*.44,l,c),t.stroke();for(let h=0;h<20;h++){const f=.3+i()*.78,d=128+(l-128)*f+(i()-.5)*38,m=130+(c-130)*f+(i()-.5)*36;t.save(),t.translate(d,m),t.rotate(r+i()*2);const g=2.2+i()*4.6;t.fillStyle=["#b78338","#ba8943","#c79448","#977335","#c9a04e","#8f733b","#a66c36","#b48448"][Math.floor(i()*8)],t.beginPath(),t.moveTo(-g,0),t.quadraticCurveTo(0,-g*.8,g*.9,0),t.quadraticCurveTo(-g*.2,g*.65,-g,0),t.fill(),t.restore()}}const a=new ci(e);return a.colorSpace=_n,a}function T0(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);return n.addColorStop(0,"rgba(22,28,21,.58)"),n.addColorStop(.58,"rgba(21,27,22,.31)"),n.addColorStop(1,"rgba(20,25,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new ci(e)}function Ka(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},r={},s=e[0].morphTargetsRelative,l=new Bt;let c=0;for(let h=0;h<e.length;++h){const f=e[h];let d=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.morphAttributes[m])}if(t){let m;if(n)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(n){let h=0;const f=[];for(let d=0;d<e.length;++d){const m=e[d].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+h);h+=e[d].attributes.position.count}l.setIndex(f)}for(const h in o){const f=vs(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const m=[];for(let v=0;v<r[h].length;++v)m.push(r[h][v][d]);const g=vs(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function vs(e){let t,n,i,a=-1,o=0;for(let c=0;c<e.length;++c){const h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*n}const r=new t(o),s=new Rn(r,n,i);let l=0;for(let c=0;c<e.length;++c){const h=e[c];if(h.isInterleavedBufferAttribute){const f=l/n;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<n;g++){const v=h.getComponent(d,g);s.setComponent(d+f,g,v)}}else r.set(h.array,l);l+=h.count*n}return a!==void 0&&(s.gpuType=a),s}const Q=4798509,It=5783344,ln=9602677,Je=12819542;let Do=3149;function op(e=3149){Do=e}function re(){return Do=Math.imul(Do,1664525)+1013904223>>>0,Do/4294967296}function _s(e){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.fillStyle="#ccc4b9",n.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let o=-32;o<256;o+=32){const r=o+(a%32?16:0),s=Math.floor(152+re()*58);n.fillStyle="rgb("+s+","+(s-4)+","+(s-11)+")",n.beginPath(),n.roundRect(r+1,a+1,30,14,e==="roof"?2:5),n.fill(),n.fillStyle="rgba(255,244,218,.26)",n.fillRect(r+4,a+2,23,1)}for(let a=0;a<6200;a++)n.fillStyle=re()>.5?"#ffffff10":"#39291f0e",n.fillRect(re()*256,re()*256,2,1);const i=new ci(t);return i.wrapS=i.wrapT=Pn,i.colorSpace=_n,i}const xs=48,Ms={wood:1.45,roof:3.1,plaster:4.7,stone:2.6,slate:2.2,floor:2,flags:3.2};class Sn{constructor(t,n=!1,i=!1){this.spatial=n,this.single=i,this.mats=t}group=new gn;batches=new Map;lanterns=[];mats;add(t,n,i,a,o,r=0,s=0,l=0,c="plain"){const h=new Dt().compose(new Ne(n,i,a),new si().setFromEuler(new Ge(r,s,l)),new Ne(1,1,1));t.applyMatrix4(h),c==="plain"&&[Q,It,8675391,8477499,8547148,7753780,9005643,7361080].includes(o)&&(c="wood"),c==="plain"&&o===ln&&this.mats.stone&&(c="stone"),c==="plain"&&[12819312,11894879,13287584,9597534,12101766,ln].includes(o)&&(c="plaster"),!this.mats[c]&&!this.single&&(c=c==="stone"?"plaster":c==="slate"?"roof":"plain"),Ms[c]&&np(t,Ms[c]);let f=new He(o);c==="roof"&&f.lerp(new He(16777215),.7),c==="slate"&&f.lerp(new He(9213078),.5),c==="wood"&&f.lerp(new He(16777215),.59),c==="plaster"&&f.lerp(new He(16777215),.27),c==="stone"&&f.lerp(new He(16777215),.35),c==="floor"&&f.lerp(new He(16777215),.4);const d=t.getAttribute("position"),m=[];for(let w=0;w<d.count;w++){const x=.96+.04*Math.sin(d.getY(w)*3+n);m.push(f.r*x,f.g*x,f.b*x)}t.setAttribute("color",new lt(m,3)),t.getAttribute("uv")||t.setAttribute("uv",new lt(new Float32Array(d.count*2),2));const g=t.index?t.toNonIndexed():t;g!==t&&t.dispose();const v=this.single?"plain":c,p=this.spatial?v+":"+Math.floor(n/xs)+":"+Math.floor(a/xs):v,u=this.batches.get(p)||[];u.push(g),this.batches.set(p,u)}box(t,n,i,a,o,r,s,l=0,c=0,h=0,f="plain"){this.add(new so(a,o,r),t,n,i,s,l,c,h,f)}cyl(t,n,i,a,o,r,s,l=10,c=0,h=0){this.add(new Tt(a,o,r,l),t,n,i,s,h,0,c)}beam(t,n,i,a=Q){const o=new Ne(...t),r=new Ne(...n).sub(o),s=new so(i,r.length(),i);s.applyQuaternion(new si().setFromUnitVectors(new Ne(0,1,0),r.clone().normalize())),o.addScaledVector(r,.5),this.add(s,o.x,o.y,o.z,a)}done(){for(const[t,n]of this.batches){const i=new pt(Ka(n),this.mats[t.split(":")[0]]);n.forEach(a=>a.dispose()),i.castShadow=t!=="ground"&&t!=="sign",i.receiveShadow=!0,this.group.add(i)}return this.batches.clear(),this.group}}function nn(e,t,n,i=0){e.cyl(t,i+.58,n,.43,.48,1.05,8477499,11);for(const a of[.22,.88])e.cyl(t,i+a,n,.485,.485,.07,4276800,11)}function xn(e,t,n,i=2,a=1){e.box(t,1,n,i,.16,a,8675391);for(const o of[-1,1])for(const r of[-1,1])e.box(t+o*(i/2-.14),.48,n+r*(a/2-.12),.15,.96,.15,Q)}function cn(e,t,n,i){e.lanterns.push([t,n,i]),e.box(t,n+.4,i,.51,.12,.48,4144179),e.box(t,n,i,.34,.65,.34,16763761,0,0,0,"light"),e.box(t,n-.36,i,.45,.12,.46,Q);for(const a of[-1,1])for(const o of[-1,1])e.box(t+a*.17,n,i+o*.17,.045,.69,.045,Q)}const ap=1521728,an=4354155,Ot=11289898,bs=16110228,je=10128504,Cn=7300956,Ss=14208178,Ko=14274488;function $a(e=256){const t=document.createElement("canvas");return t.width=t.height=e,[t,t.getContext("2d")]}function $o(e,t=!0){const n=new ci(e);return n.colorSpace=_n,t&&(n.wrapS=n.wrapT=Pn),n.anisotropy=4,n}function A0(e,t,n){for(let i=0;i<t;i++)e.fillStyle=re()>.5?"#ffffff0c":"#2a1e140f",e.fillRect(re()*n,re()*n,1+re()*2,1)}function rp(){const[e,t]=$a();t.fillStyle="#857a6c",t.fillRect(0,0,256,256);let n=0;for(;n<256;){const i=26+Math.floor(re()*3)*6;let a=-Math.floor(re()*40);for(;a<256;){const o=34+Math.floor(re()*40),r=170+re()*50;t.fillStyle=`rgb(${r},${r-6},${r-16})`,t.beginPath(),t.roundRect(a+2,n+2,o-3,Math.min(i,256-n)-3,3),t.fill(),t.fillStyle="rgba(255,246,226,.18)",t.fillRect(a+4,n+3,o-8,2),t.fillStyle="rgba(40,30,20,.12)",t.fillRect(a+3,n+i-5,o-6,2),a+=o}n+=i}return A0(t,5e3,256),$o(e)}function sp(){const[e,t]=$a();t.fillStyle="#2e3e3d",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)for(let i=-16;i<256;i+=24){const a=i+(n/16%2?12:0),o=120+re()*70;t.fillStyle=`rgb(${o-10},${o-2},${o+2})`,t.beginPath(),t.roundRect(a+1,n+1,22,15,[0,0,4,4]),t.fill(),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(a+2,n+12,20,2)}return A0(t,3e3,256),$o(e)}function lp(){const[e,t]=$a();t.fillStyle="#6f6551",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=80+re()*90;t.fillStyle=`rgb(${i+10},${i},${i-16})`,t.beginPath(),t.arc(re()*256,re()*256,1+re()*2.6,0,7),t.fill()}for(let n=0;n<260;n++){t.strokeStyle=["#6d7a4f","#8a8a52","#a07d40"][n%3];const i=re()*256,a=re()*256;t.beginPath(),t.moveTo(i,a),t.lineTo(i+(re()-.5)*6,a-4-re()*6),t.stroke()}return $o(e)}const oi={mortuary:0,mill:1,hall:2,inn:3,lodgings:4,apothecary:5,bath:6,cooper:7,bakery:8,weaver:9,house:10,scribe:11,guild:12,widow:13,ferry:14,carver:15},cp={8:16,3:17,2:18,4:19,14:20},fp=[[1,"wheel"],[5,"jars"],[6,"bath"],[7,"barrels"],[8,"bread"],[9,"cloth"],[11,"desk"],[12,"weights"],[15,"wood"],[16,"oven"],[17,"cups"],[18,"bell"],[19,"keys"],[20,"rope"]];function dp(){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d"),n="#2a221b",i="#e9b866",a="#efe1bf",o="#a3412a",r="#2f5f66",s=(f,d,m)=>{const g=f%8*128,v=Math.floor(f/8)*128;t.save(),t.translate(g,v),t.fillStyle=d,t.fillRect(0,0,128,128),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(6,6,116,116),t.translate(64,64),t.lineCap=t.lineJoin="round",m(),t.restore()},l=(f,d)=>{t.fillStyle=f,t.beginPath(),d(),t.fill()},c=(f,d,m)=>{t.strokeStyle=f,t.lineWidth=d,t.beginPath(),m(),t.stroke()};s(0,"#3d4a4a",()=>{l(a,()=>{t.moveTo(-40,20),t.quadraticCurveTo(0,-46,40,20),t.closePath()}),c(n,4,()=>{t.moveTo(-20,8),t.quadraticCurveTo(0,18,20,8)})}),s(1,r,()=>{c(a,7,()=>t.arc(0,0,36,0,7));for(let f=0;f<8;f++)c(a,4,()=>{t.moveTo(0,0),t.lineTo(Math.cos(f*.785)*36,Math.sin(f*.785)*36)})}),s(2,o,()=>{l(i,()=>t.arc(0,-6,28,0,7)),l(o,()=>t.arc(0,-6,14,0,7)),l(i,()=>{t.moveTo(-14,16),t.lineTo(-22,44),t.lineTo(-6,34),t.lineTo(0,20),t.moveTo(14,16),t.lineTo(22,44),t.lineTo(6,34),t.lineTo(0,20)})}),s(3,"#c69a52",()=>{l(n,()=>t.ellipse(0,14,14,24,0,0,7));for(const f of[-1,1])c(n,6,()=>{t.moveTo(f*8,-6),t.quadraticCurveTo(f*30,-20,f*26,-46)}),c(n,5,()=>{t.moveTo(f*22,-22),t.lineTo(f*40,-30),t.moveTo(f*26,-34),t.lineTo(f*14,-44)})}),s(4,"#3b3732",()=>{l(a,()=>{t.ellipse(-8,-4,22,26,0,0,7)}),l(a,()=>{t.moveTo(8,-10),t.quadraticCurveTo(50,6,42,30),t.quadraticCurveTo(20,16,6,14)}),l(n,()=>t.arc(-6,-8,6,0,7))}),s(5,"#4d5e45",()=>{l(i,()=>{t.moveTo(-34,-4),t.lineTo(34,-4),t.quadraticCurveTo(30,36,0,38),t.quadraticCurveTo(-30,36,-34,-4)}),c(a,9,()=>{t.moveTo(8,-4),t.lineTo(30,-42)})}),s(6,"#6b4a35",()=>{l(i,()=>{t.moveTo(-30,-6),t.lineTo(30,-6),t.lineTo(22,38),t.lineTo(-22,38)}),c(n,4,()=>{t.moveTo(-26,10),t.lineTo(26,10),t.moveTo(-24,24),t.lineTo(24,24)}),c("#7f9a55",6,()=>{for(let f=0;f<6;f++)t.moveTo(0,-8),t.lineTo(-24+f*10,-46)})}),s(7,"#3e4c48",()=>{l(i,()=>t.ellipse(0,0,28,40,0,0,7)),c(n,5,()=>{t.moveTo(-28,-16),t.lineTo(28,-16),t.moveTo(-28,16),t.lineTo(28,16)})}),s(8,"#7a3d2a",()=>{c(i,11,()=>{t.moveTo(-30,26),t.bezierCurveTo(-60,-40,20,-40,16,8),t.moveTo(30,26),t.bezierCurveTo(60,-40,-20,-40,-16,8)})}),s(9,"#5d4062",()=>{l(i,()=>{t.moveTo(-46,0),t.quadraticCurveTo(0,-22,46,0),t.quadraticCurveTo(0,22,-46,0)}),c("#9fc0c8",4,()=>{t.moveTo(-40,30),t.quadraticCurveTo(0,6,40,34)})}),s(10,"#2f3c46",()=>{l(i,()=>t.ellipse(0,22,34,12,0,0,7)),l("#f3cf72",()=>{t.moveTo(-6,8),t.quadraticCurveTo(-10,-24,0,-44),t.quadraticCurveTo(10,-24,6,8)})}),s(11,"#46413b",()=>{l(a,()=>{t.moveTo(-30,40),t.quadraticCurveTo(-10,-20,40,-44),t.quadraticCurveTo(10,0,-24,40)}),l(n,()=>t.ellipse(22,30,16,10,0,0,7))}),s(12,"#6c5a33",()=>{c(a,6,()=>{t.moveTo(0,-40),t.lineTo(0,36),t.moveTo(-40,-26),t.lineTo(40,-26),t.moveTo(-36,-26),t.lineTo(-44,6),t.moveTo(-36,-26),t.lineTo(-28,6),t.moveTo(36,-26),t.lineTo(28,6),t.moveTo(36,-26),t.lineTo(44,6),t.moveTo(-20,36),t.lineTo(20,36)}),l(i,()=>t.ellipse(-36,8,13,5,0,0,7)),l(i,()=>t.ellipse(36,8,13,5,0,0,7))}),s(13,"#3f5a44",()=>{l("#b6a65a",()=>t.ellipse(0,-4,26,36,0,0,7)),c("#3f5a44",3,()=>{t.moveTo(0,-38),t.lineTo(0,44)})}),s(14,r,()=>{c(a,7,()=>{t.moveTo(-40,-40),t.lineTo(24,24)}),l(a,()=>t.ellipse(30,30,10,18,-.78,0,7)),c("#9fc0c8",5,()=>{t.moveTo(-50,34),t.quadraticCurveTo(-30,22,-10,34),t.quadraticCurveTo(10,46,30,34)})}),s(15,"#7c5a3a",()=>{l(a,()=>{t.moveTo(-44,10),t.lineTo(30,-24),t.lineTo(34,-14),t.lineTo(-40,20)}),l(n,()=>t.roundRect(30,-34,16,26,4))});const h=$o(e,!1);for(const[f,d]of fp){const m=new Image;m.onload=()=>{const g=f%8*128,v=Math.floor(f/8)*128,p=Math.round(128*(290/380));t.fillStyle="#3a2b20",t.fillRect(g,v,128,128),t.drawImage(m,66,205,380,290,g,v+(128-p)/2,128,p),h.needsUpdate=!0},m.src="/art/signs/sign-"+d+".webp"}return h}class Za{constructor(t,n,i,a){this.k=t,this.x=n,this.z=i,this.s=a}X(t){return this.x+this.s*t}add(t,n,i,a,o,r=0,s=0,l=0,c="plain"){if(this.s<0){const h=new Dt().makeRotationFromEuler(new Ge(r,s,l));t.applyMatrix4(h),up(t),this.k.add(t,this.X(n),i,this.z+a,o,0,0,0,c)}else this.k.add(t,this.X(n),i,this.z+a,o,r,s,l,c)}box(t,n,i,a,o,r,s,l=0,c=0,h=0,f="plain"){this.k.box(this.X(t),n,this.z+i,a,o,r,s,l,this.s*c,this.s*h,f)}cyl(t,n,i,a,o,r,s,l=10,c=0,h=0,f="plain"){this.k.add(new Tt(a,o,r,l),this.X(t),n,this.z+i,s,h,0,this.s*c,f)}beam(t,n,i,a=Q){this.k.beam([this.X(t[0]),t[1],this.z+t[2]],[this.X(n[0]),n[1],this.z+n[2]],i,a)}}function up(e){e.scale(-1,1,1);const t=n=>{const i=n.array,a=n.itemSize;for(let o=0;o<n.count;o+=3)for(let r=0;r<a;r++){const s=i[(o+1)*a+r];i[(o+1)*a+r]=i[(o+2)*a+r],i[(o+2)*a+r]=s}};if(e.index){const n=e.index.array;for(let i=0;i<n.length;i+=3){const a=n[i+1];n[i+1]=n[i+2],n[i+2]=a}}else for(const n of Object.keys(e.attributes))t(e.attributes[n])}function Es(e){const t=new Bt;return t.setAttribute("position",new lt(e.flat(),3)),t.computeVertexNormals(),t}function qt(e,t){const n=t.over??.55,i=t.col??Ot,a=t.type??"roof",o=(t.u0+t.u1)/2,r=(t.v0+t.v1)/2;if(t.along==="v"){const s=(t.u1-t.u0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const h of[-1,1])e.box(o+h*(s/2+n/2*Math.cos(l)),t.y+t.rise/2-n/2*Math.sin(l)+.12,r,c,.24,t.v1-t.v0+n*2,i,0,0,-l*h,a);if(e.box(o,t.y+t.rise+.12,r,.34,.26,t.v1-t.v0+n*2,5978668),!t.noGable)for(const h of[t.v0,t.v1])e.add(Es([[t.u0-o,0,0],[t.u1-o,0,0],[0,t.rise,0]]),o,t.y,h,t.wall??Ss,0,0,0,t.wallType??"plain")}else{const s=(t.v1-t.v0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const h of[-1,1])e.box(o,t.y+t.rise/2-n/2*Math.sin(l)+.12,r+h*(s/2+n/2*Math.cos(l)),t.u1-t.u0+n*2,.24,c,i,l*h,0,0,a);if(e.box(o,t.y+t.rise+.12,r,t.u1-t.u0+n*2,.26,.34,5978668),!t.noGable)for(const h of[t.u0,t.u1])e.add(Es([[0,0,t.v0-r],[0,0,t.v1-r],[0,t.rise,0]]),h,t.y,r,t.wall??Ss,0,0,0,t.wallType??"plain")}}function Qe(e,t,n,i,a,o,r,s,l,c="plain"){t.axis==="u"?e.box(t.at+t.n*a,i,n,s,r,o,l,0,0,0,c):e.box(n,i,t.at+t.n*a,o,r,s,l,0,0,0,c)}function kt(e,t,n,i,a=.9,o=1.25,r=!1,s=4354155){if(Qe(e,t,n,i,.02,a+.22,o+.22,.14,It),Qe(e,t,n,i,.07,a,o,.08,r?15249506:3426122,r?"light":"plain"),Qe(e,t,n,i,.12,.07,o,.06,Q),Qe(e,t,n,i+o*.1,.12,a,.07,.06,Q),Qe(e,t,n,i-o/2-.1,.12,a+.36,.1,.22,It),s>=0)for(const l of[-1,1])Qe(e,t,n+l*(a/2+.27),i,.08,.42,o+.1,.06,s)}function Bn(e,t,n,i=1.3,a=2.35,o=7227953,r=0){Qe(e,t,n,r+a/2+.12,.02,i+.34,a+.25,.16,Q),Qe(e,t,n,r+a/2,.07,i,a,.08,o);for(let s=1;s<4;s++)Qe(e,t,n-i/2+s*i/4,r+a/2,.12,.04,a,.03,3942942);for(const s of[.55,a-.5])Qe(e,t,n,r+s,.13,i*.9,.08,.04,3026476);Qe(e,t,n+i*.32,r+1.15,.16,.1,.1,.08,Je)}function ai(e,t,n,i,a,o,r=1.6,s=!0){const l=Math.max(2,Math.round((i-n)/r)),c=(i-n)/l;for(let h=0;h<=l;h++)Qe(e,t,n+h*c,(a+o)/2,.06,.18,o-a,.12,Q);for(const h of[a+.08,o-.08])Qe(e,t,(n+i)/2,h,.06,i-n+.1,.18,.13,Q);if(s)for(let h=0;h<l;h+=2){const f=(g,v)=>t.axis==="u"?[t.at+t.n*.06,v,g]:[g,v,t.at+t.n*.06],d=n+h*c,m=h/2%2;e.beam(f(m?d+c:d,a+.1),f(m?d:d+c,o-.1),.14)}}function ri(e,t,n,i,a,o=1.1){const s=(g,v)=>t.axis==="u"?[t.at+t.n*g,v,n]:[n,v,t.at+t.n*g];e.beam(s(0,i+o/2+.12),s(1.15+.2,i+o/2+.12),.11),e.beam(s(0,i-.2),s(1.15*.6,i+o/2+.1),.08);for(const g of[.25,1.15])e.beam(s(g,i+o/2+.12),s(g,i+o/2-.02),.03,3026476);const l=new Xt(o,o),c=l.getAttribute("uv"),h=(g,v)=>{const p=v.getAttribute("uv"),u=g%8/8,w=1-(Math.floor(g/8)+1)/4;for(let x=0;x<p.count;x++)p.setXY(x,u+c.getX(x)/8,w+c.getY(x)/4)},f=1.15*.62+.1,d=s(f,i),m=l.clone();h(cp[a]??a,m),h(a,l),t.axis==="u"?(e.add(l,d[0],d[1],d[2]+.04,16777215,0,0,0,"sign"),e.add(m,d[0],d[1],d[2]-.04,16777215,0,Math.PI,0,"sign"),e.box(d[0],d[1],d[2],o+.1,o+.1,.05,3812128)):(e.add(l,d[0]+.04,d[1],d[2],16777215,0,Math.PI/2,0,"sign"),e.add(m,d[0]-.04,d[1],d[2],16777215,0,-Math.PI/2,0,"sign"),e.box(d[0],d[1],d[2],.05,o+.1,o+.1,3812128))}function li(e,t,n,i,a,o=9398866){e.box(t,i+a/2,n,.9,a,.9,o,0,0,0,"stone"),e.box(t,i+a+.1,n,1.1,.2,1.1,5917246)}function y0(){const e=new mo;return e.moveTo(-.16,-.12),e.lineTo(.06,-.12),e.quadraticCurveTo(.12,-.12,.12,-.06),e.lineTo(.12,-.02),e.lineTo(.36,-.02),e.quadraticCurveTo(.4,.02,.36,.05),e.lineTo(.1,.05),e.lineTo(.1,.08),e.quadraticCurveTo(.04,.2,-.02,.16),e.lineTo(0,.08),e.lineTo(-.16,.08),e.quadraticCurveTo(-.24,.08,-.24,-.02),e.quadraticCurveTo(-.24,-.12,-.16,-.12),new Ya(e,{depth:.015,bevelEnabled:!1})}function hp(e){if(e.stone)return e;const t=n=>new Jt({vertexColors:!0,...n});return e.stone=t({map:rp(),roughness:.93,side:Ut}),e.slate=t({map:sp(),roughness:.7}),e.sign=t({map:dp(),roughness:.8}),e.floor=t({map:ti("/art/textures/tex-floor.webp"),roughness:.82}),e.flags=t({map:ti("/art/textures/tex-paving.webp"),roughness:.88}),e.cloth=t({roughness:1,side:Ut}),e}function pp(e){const t=new Jt({vertexColors:!0,roughness:.86,side:Ut}),n=new Sn({plain:t},!1,!0);e(n);const i=n.done();return i.userData.own=!0,i}function Gn(e,t,n,i,a,o={}){const r={value:0},s={value:0},l={value:i},c={value:new He(n)},h=new He(n),f=new en({transparent:!0,depthWrite:!1,blending:Ia,side:Ut,uniforms:{time:r,angle:s,col:c,k:l},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float time,k,angle;uniform vec3 col;
void main(){vec2 p=vUv-.5;float a=1.;
${a==="shaft"?"a=smoothstep(.5,.3,abs(p.x))*smoothstep(0.,.6,vUv.y)*(.75+.25*sin(time*.6+vUv.y*7.));":a==="patch"?"a=smoothstep(.5,.18,abs(p.x))*smoothstep(.5,.18,abs(p.y));":`float r=length(p*vec2(1.,${(t/e).toFixed(3)}));float ang=atan(p.y,p.x)-angle;
float spoke=smoothstep(.12,.3,abs(fract(ang*${((o.spokes??8)/(Math.PI*2)).toFixed(4)})-.5));
float rim=smoothstep(.36,.4,r)*(1.-smoothstep(.43,.47,r));
a=smoothstep(.5,.3,abs(p.x))*smoothstep(.5,.3,abs(p.y))*mix(1.,spoke,smoothstep(.06,.1,r))*(1.-rim*.8);`}
gl_FragColor=vec4(col*a*k,1.);}`}),d=new pt(new Xt(e,t),f);let m=null;return d.onBeforeRender=(g,v)=>{if(r.value=performance.now()/1e3,o.angle&&(s.value=o.angle()),o.sun){m||v.traverse(u=>{!m&&u instanceof p0&&(m=u)});const p=m?Math.min(1.2,m.intensity/2):1;l.value=i*p,m&&c.value.copy(h).lerp(m.color,.5)}},d.renderOrder=2,d}function Kt(e,t,n,i){const a=i instanceof oc?i:pp(i);return a.position.set(...n.at),a.rotation.y=n.ry??0,a.name=n.id,e.add(a),ac({id:n.id,name:n.name,place:n.place,inside:n.inside,pos:[t.x+n.at[0],n.at[1],t.z+n.at[2]],reach:n.reach,obj:a}),a}const $t={hand:"Painted hand|Нарисованная рука|Maalitud käsi",estates:"Estates list|Список наследств|Pärandite nimekiri",curtain:"Linen curtain|Льняная занавесь|Linane kardin",slate:"Arrivals slate|Доска поступлений|Saabujate tahvel",tally:"Lead tally|Свинцовая бирка|Pliimärk",basin:"Basin|Таз|Kauss",mark:"Split wheel mark|Расколотый знак колеса|Lõhenenud rattamärk",stone:"Loose stone|Шатающийся камень|Lahtine kivi",shelf:"Public shelf|Общая полка|Avalik riiul",counter:"Public counter|Общая стойка|Avalik lett",graves:"Two family graves|Две семейные могилы|Kaks perekonnahauda",bench:"Bench under the arcade|Скамья под аркадой|Pink kaaristu all",tub:"Rain tub|Кадка для дождя|Vihmatünn",stones:"Stones table|Стол для камешков|Kivimängu laud",window:"Misted window|Запотевшее окно|Udune aken"};function mp(e,t){let n="market",i=1/0;for(const a of m0){const o=Na(a,.2),r=Math.hypot(e-o.x,t-o.z);r<i&&(i=r,n=a.id)}return n}function R0(e){e.box(0,0,0,1.5,1.05,.08,5914672),e.box(0,.58,.02,1.62,.1,.14,Q),e.box(0,-.58,.02,1.62,.1,.14,Q);for(let t=0;t<7;t++){const n=-.52+t%4*.34+(t>3?.17:0),i=t>3?-.22:.2;e.box(n,i,.05,.26,.34,.012,[15326400,14207398,15721676][t%3],0,0,(re()-.5)*.12);for(let a=0;a<5;a++)e.box(n-.02,i+.11-a*.055,.058,.16-a%2*.05,.012,.004,7168597);e.box(n,i+.15,.062,.03,.03,.01,10699050)}}function gp(e,t,n=15919055){e.box(0,0,-.03,.62,.42,.05,4010280);const i=y0();i.scale(1.3,1.3,1),e.add(i,.02,-.04,0,n,0,0,Math.PI/2)}function vp(e,t){const n=new mo;n.moveTo(-6.2,0),n.lineTo(-2.1,0),n.lineTo(-2.1,3.7),n.absarc(0,3.7,2.1,Math.PI,0,!0),n.lineTo(2.1,0),n.lineTo(6.2,0),n.lineTo(6.2,9.6),n.lineTo(-6.2,9.6),n.closePath();const i=new Ya(n,{depth:4.8,bevelEnabled:!1,curveSegments:14});e.add(i,0,0,73.6,je,0,0,0,"stone");for(let r=0;r<=10;r++){const s=Math.PI-r/10*Math.PI;e.box(Math.cos(s)*2.35,3.7+Math.sin(s)*2.35,73.5,.5,.62,.2,11708048,0,0,s-Math.PI/2,"stone")}e.box(0,6.25,73.45,.6,.8,.3,12760734,0,0,0,"stone");for(let r=-3;r<=3;r++)e.box(r*.55,5.2,76,.09,1.7,.09,3813417);for(let r=0;r<3;r++)e.box(0,4.55+r*.55,76,4.1,.09,.09,3813417);for(const r of[-1,1]){e.box(r*1.98,1.9,74.5,.14,3.6,1.9,6177328);for(let s=0;s<4;s++)e.box(r*1.9,.6+s*.95,74.5,.05,.1,1.85,3091754)}for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,73.75,1,1,.5,je,0,0,0,"stone");for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,78.25,1,1,.5,je,0,0,0,"stone");e.box(0,9.7,76,12.6,.25,5,8747627,0,0,0,"stone");for(const r of[-1,1]){const s=r*8.4;e.add(new Tt(3.1,3.5,13,14),s,6.5,76,je,0,0,0,"stone"),e.add(new Tt(3.45,3.2,.7,14),s,13.2,76,8747627,0,0,0,"stone"),e.add(new Tt(.02,3.9,6.2,14),s,16.6,76,an,0,0,0,"slate"),e.beam([s,19.6,76],[s,21.2,76],.08,Je);for(const[l,c]of[[4.5,.5],[8.2,-.4],[11.3,.1]])e.box(s+3.38*Math.sin(c*r),l,76-3.38*Math.cos(c*r),.26,1,.2,2827810,0,-c*r)}for(const r of[-1,1]){e.box(r*36.5,3.6,76,51,7.2,2.6,je,0,0,0,"stone");for(let s=0;s<26;s++)e.box(r*(12+s*1.96),7.65,75,1,.9,.5,je,0,0,0,"stone");for(let s=0;s<6;s++)e.box(r*(16+s*9),3,74.4,1.2,6,.9,8747627,0,0,0,"stone")}e.box(0,.015,86,6,.03,16,8022610),cn(e,-3.2,3.1,73),cn(e,3.2,3.1,73);const a=2.7,o=57;for(const r of[-.95,.95])e.box(a+r,1.3,o,.16,2.6,.16,Q);e.box(a,2.75,o,2.4,.12,.8,7027240,.25),e.box(a,2.62,o,2.2,.1,.18,Q),Kt(t,{x:0,z:0},{id:"gate:board",place:"gate",inside:!1,name:$t.estates,at:[a,1.85,o+.1]},R0),Kt(t,{x:0,z:0},{id:"gate:hand",place:"gate",inside:!1,name:$t.hand,at:[a+.95,.95,o+.12]},r=>gp(r))}function _p(e){const t=new Set(["gate"]),n=[[6.2,53,0],[6.2,31,0],[6.2,9,0],[6.2,-13,0],[6.2,-35,0],[6.2,-57,-Math.PI/2]];for(const[i,a,o]of n){const r=mp(i,a);t.has(r)||(t.add(r),Kt(e,{x:0,z:0},{id:"route:hand",place:r,inside:!1,name:$t.hand,at:[i,1.6,a+.12]},s=>{s.box(0,0,-.03,.5,.36,.05,4010280);const l=y0();l.scale(1.1,1.1,1),s.add(l,0,0,0,15919055,0,0,o?0:Math.PI/2)}))}}function xp(e,t){const n=En(t.id),i=n.d/2,a=n.w/2,o={axis:"u",at:i,n:1},r=9274742;e.box(0,.3,0,n.d+.3,.6,n.w+.3,Cn,0,0,0,"stone"),e.box(0,n.h/2,0,n.d,n.h,n.w,r,0,0,0,"stone"),qt(e,{u0:-i,u1:i,v0:-a,v1:a,y:n.h,rise:4.4,along:"v",col:an,type:"slate",wall:r,wallType:"stone",over:.45});for(const l of[-i,i])for(const c of[-a,a])for(let h=.4;h<n.h;h+=.7)e.box(l,h,c,.5,.32,.5,11774097,0,0,0,"stone");for(const l of[-3.2,3.2]){Qe(e,o,l,2,.03,.7,1.1,.1,10918531,"stone"),Qe(e,o,l,2,.08,.42,.85,.06,2765878);for(const c of[-.1,.1])Qe(e,o,l+c,2,.12,.04,.85,.04,2500132)}for(const l of[-a,a])e.cyl(0,n.h+1.6,l+Math.sign(l)*.04,.45,.45,.1,11774097,14,0,Math.PI/2),e.cyl(0,n.h+1.6,l+Math.sign(l)*.08,.3,.3,.1,2765878,14,0,Math.PI/2);Bn(e,o,0,1.25,2.3,4863528);const s=i+n.out;for(const l of[-1.4,1.4])e.box(s-.2,1.35,l,.24,2.7,.24,Q),e.box(s-.2,.15,l,.42,.3,.42,Cn,0,0,0,"stone"),e.box(i+.95,.45,l*1.05,1.6,.12,.42,Cn,0,0,0,"stone");qt(e,{u0:i-.2,u1:s+.1,v0:-1.75,v1:1.75,y:2.75,rise:1.25,along:"u",col:an,type:"slate",wall:Q,over:.25}),e.box(s-.2,2.75,0,.22,.2,3.2,Q),e.box(i+.95,.06,0,n.out+.4,.12,3.1,10589567,0,0,0,"stone"),e.beam([i+.1,2.45,-.95],[i+.7,2.45,-.95],.08,3026476),e.cyl(i+.7,2.25,-.95,.08,.2,.3,Je,10),e.beam([i+.7,2.1,-.95],[i+.7,1.05,-.95],.025,11902584),e.box(i+.7,1,-.95,.07,.18,.07,Q),cn(e.k,e.X(i+.45),2.2,e.z+1),ri(e,{axis:"v",at:-a,n:-1},2.8,2.5,oi.mortuary,.8),e.box(1.2,.75,-a-.9,2.4,.1,.8,6112822);for(const l of[.2,2.2])e.cyl(l,.4,-a-1.35,.4,.4,.08,Q,12,0,Math.PI/2);e.beam([2.4,.78,-a-.7],[3.6,.3,-a-.7],.07),e.beam([2.4,.78,-a-1.1],[3.6,.3,-a-1.1],.07),e.cyl(-2.5,1.5,a+2.2,.2,.22,3,4930092,7);for(let l=0;l<3;l++)e.cyl(-2.5,2.4+l*1.1,a+2.2,.2,1.4-l*.35,1.7,3623229,9)}function Mp(e,t){const n=En(t.id),i=n.d/2,a=n.w/2,o=3.4,r={axis:"u",at:i,n:1},s=14203274;e.box(0,o/2,0,n.d,o,n.w,je,0,0,0,"stone"),e.box(.2,(o+n.h)/2+.1,0,n.d+.4,n.h-o,n.w+.3,s,0,0,0,"plaster"),e.box(.2,o+.1,0,n.d+.7,.22,n.w+.5,Q);for(let g=-a;g<=a;g+=1.4)e.box(i+.35,o-.05,g,.5,.18,.16,Q);ai(e,{axis:"u",at:i+.4,n:1},-a-.1,a+.1,o+.2,n.h,1.75),ai(e,{axis:"v",at:a+.15,n:1},-i+.2,i+.6,o+.2,n.h,1.6),ai(e,{axis:"v",at:-a-.15,n:-1},-i+.2,i+.6,o+.2,n.h,1.6),qt(e,{u0:-i-.1,u1:i+.5,v0:-a-.15,v1:a+.15,y:n.h+.1,rise:5.4,along:"v",col:Ot,wall:s,wallType:"plaster"});const l=-1.6;e.box(i+.6,n.h+1.1,l,1.4,2.2,2.2,s,0,0,0,"plaster"),qt(e,{u0:i-.2,u1:i+1.4,v0:l-1.2,v1:l+1.2,y:n.h+2.2,rise:1.2,along:"u",col:Ot,wall:s,wallType:"plaster",over:.3}),Qe(e,{axis:"u",at:i+1.3,n:1},l,n.h+1,.01,1.1,1.6,.08,3812129),e.beam([i+1.2,n.h+2,l],[i+2.4,n.h+2,l],.2),e.cyl(i+2.3,n.h+1.8,l,.18,.18,.12,3026476,10,0,Math.PI/2),e.beam([i+2.4,n.h+1.7,l],[i+2.4,3.2,l],.03,11902584),e.add(new zt(.4,8,6).scale(1,1.3,.9),i+2.4,2.8,l,14141606);const c={axis:"u",at:i+.4,n:1};for(const g of[-5.2,1,5.2])kt(e,c,g,n.h-1.4,.9,1.1,g>4);kt(e,r,5.4,1.9,.6,.8,!1,-1),Bn(e,r,n.dz,1.6,2.5,6965811),e.box(i+.9,2.95,n.dz,1.6,.12,2.6,Ot,0,0,-.35,"roof");for(const g of[-.8,.8])e.beam([i+.05,2.6,n.dz+g],[i+1.5,2.95,n.dz+g],.08);for(let g=0;g<4;g++)e.add(new zt(.34,8,6).scale(1,1.25,.85),i+.6,.42+(g>2?.6:0),n.dz+1.6+g%3*.6,13811866);ri(e,r,n.dz-1.6,3,oi.mill,.9),li(e,-2,-a+2,n.h+2.4,4.2);const h=i+.2,f=i+2.6,d=-a-1.2,m=-1.4;e.box((h+f)/2,-.75,(d+m)/2,f-h,.1,m-d,1977128);for(const g of[h,f])e.box(g,-.3,(d+m)/2,.3,.8,m-d,Cn,0,0,0,"stone");for(const g of[d,m])e.box((h+f)/2,-.3,g,f-h,.8,.3,Cn,0,0,0,"stone");for(const g of[h+.15,f-.15])e.box(g,1,d+.6,.22,2.6,.22,Q);e.box((h+f)/2,2.25,d+.6,f-h,.2,.25,Q),e.box((h+f)/2,.2,d+.6,f-h-.3,1.2,.1,6243890),e.beam([(h+f)/2,.8,d+.6],[(h+f)/2,2.9,d+.6],.08);for(const[g,v,p]of[[2.95,12103063,.24],[2.75,14735039,.42]]){const u=new At(g,.03,4,28,Math.PI*.6);e.add(u,i+.03,2.6-p*.1,-4.6,v,0,Math.PI/2,Math.PI*.2)}}function bp(e){const t=En(e.id);return{x:e.x+e.door*(t.d/2+1.4),y:2,z:e.z-4.6}}function Sp(e,t){const n=En(t.id),i=n.d/2,a=n.w/2,o=i+n.out,r=4.4,s=14733224;e.box(0,r/2,0,n.d,r,n.w,je,0,0,0,"stone"),e.box(n.out/2,(r+n.h)/2,0,n.d+n.out,n.h-r,n.w,s,0,0,0,"plaster"),e.box(n.out/2,r+.05,0,n.d+n.out+.2,.3,n.w+.2,11774097,0,0,0,"stone"),e.box(n.out/2,n.h-.1,0,n.d+n.out+.3,.3,n.w+.3,Q);const l=new mo,c=[-8,-4.8,-1.6,1.6,4.8,8];l.moveTo(-8.4,0);for(let u=0;u<c.length-1;u++){const w=c[u]+.4,x=c[u+1]-.4,b=(x-w)/2;l.lineTo(w,0),l.lineTo(w,2.6),l.absarc(w+b,2.6,b,Math.PI,0,!0),l.lineTo(x,0)}l.lineTo(8.4,0),l.lineTo(8.4,r),l.lineTo(-8.4,r),l.closePath();const h=new Ya(l,{depth:.7,bevelEnabled:!1,curveSegments:8});e.add(h,o,0,0,je,0,-Math.PI/2,0,"stone"),e.box((i+o)/2,r-.15,0,n.out,.2,n.w,10128504,0,0,0,"stone");for(let u=0;u<3;u++)e.box(o+.35+u*.4,.1+(2-u)*.08,0,.5,.2+(2-u)*.16,9.8-u*.6,10918531,0,0,0,"stone");const f={axis:"u",at:i,n:1};Bn(e,f,0,2,2.9,5913128);for(const u of[-6.4,-3.2,3.2,6.4])kt(e,f,u,1.9,1,1.4,!1,-1);const d={axis:"u",at:o,n:1};for(const u of[-6.4,-3.6,3.6,6.4])kt(e,d,u,r+1.7,1,1.9,u===-3.6,4354155);Qe(e,d,0,r+1.8,.02,1.9,1.9,.12,3100497),e.cyl(o+.12,r+1.8,0,.7,.7,.08,12884562,16,Math.PI/2),e.cyl(o+.16,r+1.8,0,.42,.42,.08,10699050,16,Math.PI/2),e.box(o+.45,r+.4,0,.7,.12,2.6,Q);for(let u=-1.2;u<=1.2;u+=.3)e.box(o+.75,r+.75,u,.06,.7,.06,Q);e.box(o+.75,r+1.1,0,.1,.1,2.6,Q);const m=-i-.2,g=o+.2;qt(e,{u0:m,u1:g,v0:-a-.2,v1:a+.2,y:n.h,rise:5.8,along:"v",col:Ot,wall:s,wallType:"plaster"});const v=(m+g)/2,p=n.h+5.6;e.box(v,p+.3,0,1.7,.6,1.7,Q);for(const u of[-.7,.7])for(const w of[-.7,.7])e.box(v+u,p+1.4,w,.16,1.8,.16,Q);e.cyl(v,p+1.3,0,.14,.42,.6,Je,12),e.box(v,p+2.35,0,1.95,.16,1.95,Q),e.add(new Tt(.02,1.4,1.9,4),v,p+3.35,0,an,0,Math.PI/4,0,"slate"),e.beam([v,p+4.2,0],[v,p+5,0],.07,Je),li(e,-1.5,-a+1.5,n.h+2,4.6),li(e,-1.5,a-1.5,n.h+2,4.6),ri(e,{axis:"u",at:o,n:1},-a+.6,r-.9,oi.hall,.85);for(const u of[-4.8,4.8])cn(e.k,e.X(o+.35),3.1,e.z+u)}function Ep(e,t){const n=En(t.id),i=n.d/2,a=n.w/2,o=13209186,r=14861203,s={axis:"u",at:i,n:1},l=.5,c=3.2;e.box(0,c/2,0,n.d,c,n.w,o,0,0,0,"plaster"),e.box(l/2,(c+n.h)/2+.1,0,n.d+l,n.h-c,n.w+.2,r,0,0,0,"plaster"),e.box(l/2,c+.1,0,n.d+l+.2,.24,n.w+.4,Q);for(let u=-a;u<=a;u+=1.2)e.box(i+.3,c-.06,u,.6,.18,.16,Q);ai(e,s,-a,a,.1,c,2.2,!1),ai(e,{axis:"u",at:i+l,n:1},-a,a,c+.2,n.h,1.4),qt(e,{u0:-i,u1:i+l+.1,v0:-a-.1,v1:a+.1,y:n.h+.1,rise:5.2,along:"v",col:Ot,wall:r,wallType:"plaster"});for(const u of[-3.4,3.4])e.box(i-.4,n.h+1,u,1.6,1.8,1.6,r,0,0,0,"plaster"),qt(e,{u0:i-1.2,u1:i+.45,v0:u-.95,v1:u+.95,y:n.h+1.9,rise:.95,along:"u",col:Ot,wall:r,over:.2}),kt(e,{axis:"u",at:i+.4,n:1},u,n.h+.95,.7,.8,u>0,-1);for(const u of[-5.2,-2,4.4])kt(e,s,u,1.6,1.1,1.2,!0,8141355);for(const u of[-5.2,-1.8,1.8,5.2])kt(e,{axis:"u",at:i+l,n:1},u,c+1.5,1,1.15,u<0,8141355);Bn(e,s,n.dz??0,1.5,2.45,6041378),li(e,-2,3,n.h+2.6,4.2),li(e,-2,-4.5,n.h+2.6,4.2);const[h,f,d,m]=n.extra[0],g=(d+m)/2,v=5.4;e.box((h+f)/2-.2,v/2,g,f-h+.4,v,m-d,12089687,0,0,0,"plaster"),qt(e,{u0:h-.4,u1:f+.2,v0:d,v1:m,y:v,rise:3.2,along:"u",col:Ot,wall:12089687,wallType:"plaster",over:.35});const p={axis:"u",at:f,n:1};ai(e,p,d,m,.1,v,1.6),kt(e,p,g-.9,1.6,.9,1.1,!0,8141355),kt(e,p,g+.9,3.9,.9,1.1,!1,8141355),e.beam([f,3.3,m],[f+.9,3.3,m+.3],.08,3026476),e.beam([f+.9,3.3,m+.3],[f+.9,3,m+.3],.03,3026476),e.box(f+.9,2.65,m+.3,.5,.7,.5,13647914,0,0,0,"light"),e.box(f+.9,3.05,m+.3,.62,.12,.62,3025446),e.box(f+.9,2.26,m+.3,.56,.1,.56,3025446),ri(e,{axis:"v",at:m,n:1},f-.9,3.9,oi.inn,1.35),e.box(i+1.8,.55,a-.15,3.6,1.1,.4,je,0,0,0,"stone"),e.box(i+3.6,1,a-.15,.55,2,.55,je,0,0,0,"stone"),e.box(i+.5,.45,2.4,.45,.1,2.2,Q);for(const u of[1.5,3.3])e.box(i+.5,.22,u,.35,.44,.12,Q);e.box(i+2.6,.4,5.6,.8,.8,1.9,Cn,0,0,0,"stone"),e.box(i+2.6,.78,5.6,.6,.05,1.7,2969943,0,0,0,"light"),nn(e.k,e.X(i+.6),e.z+5.9),nn(e.k,e.X(i+.6),e.z+4.9),e.beam([i,2.8,-1.4],[i+2.6,2.8,-1.4],.12),e.beam([i,2.8,1.4],[i+2.6,2.8,1.4],.12),e.beam([i+2.6,0,-1.4],[i+2.6,2.8,-1.4],.14),e.beam([i+2.6,0,1.4],[i+2.6,2.8,1.4],.14);for(let u=-1.4;u<=1.4;u+=.47)e.box(i+1.3,2.9,u,2.7,.07,.07,Q);for(let u=0;u<26;u++)e.box(i+re()*2.6,3,-1.5+re()*3,.35,.12,.35,[7109182,9206842,10510638][u%3],0,re()*3);cn(e.k,e.X(i+.35),2.3,e.z+1.2);for(let u=0;u<3;u++)e.cyl(f+.15,2.05,m+.7+u*.3,.07,.06,.16,9071174,8)}function wp(e,t){const n=En(t.id),i=n.d/2,a=n.w/2,o={axis:"u",at:i,n:1};e.box(0,n.h/2,0,n.d,n.h,n.w,je,0,0,0,"stone");for(const s of n.extra??[])e.box((s[0]+s[1])/2,3.6,(s[2]+s[3])/2,s[1]-s[0],7.2,s[3]-s[2],je,0,0,0,"stone");for(let s=0;s<6;s++)e.box(i-.25,n.h+.45,-a+.6+s*2.35,.5,.9,1.1,je,0,0,0,"stone"),e.box(-i+.25,n.h+.45,-a+.6+s*2.35,.5,.9,1.1,je,0,0,0,"stone");e.box(0,n.h+.45,-a+.25,n.d,.9,.5,je,0,0,0,"stone"),qt(e,{u0:-i+.6,u1:i-.6,v0:-a+.6,v1:a-.6,y:n.h,rise:2.6,along:"v",col:an,type:"slate",wall:je,wallType:"stone",over:.1});for(const s of[-.45,.45])e.box(i-.3,n.h+1.5,-a+1.4+s,.3,1.4,.2,je,0,0,0,"stone");e.box(i-.3,n.h+2.3,-a+1.4,.5,.25,1.3,an,0,0,0,"slate"),e.cyl(i-.3,n.h+1.6,-a+1.4,.08,.25,.35,Je,10),Bn(e,o,n.dz,1.2,2.3,4928551),e.add(new At(.78,.16,5,12,Math.PI),i+.06,2.3,n.dz,11774097,0,Math.PI/2,0,"stone");const r=-a+.4;e.add(new Tt(1.25,1.35,n.h+2.2,12),i-.4,(n.h+2.2)/2,r,je,0,0,0,"stone"),e.add(new Pi(1.6,2.6,12),i-.4,n.h+3.5,r,an,0,0,0,"slate");for(const s of[2.2,4.4,6.6])Qe(e,{axis:"u",at:i+.82,n:1},r,s,0,.18,.7,.1,2239019);for(const s of[-4.2,3.4])Qe(e,o,s,2.2,.03,.5,1.2,.1,11774097,"stone"),Qe(e,o,s,2.2,.08,.2,.9,.06,2239019),Qe(e,o,s,4.6,.03,.5,1,.1,11774097,"stone"),Qe(e,o,s,4.6,.08,.2,.7,.06,2239019,s>0?"light":"plain");cn(e.k,e.X(i+.4),2.8,e.z+n.dz+1.1),e.box(i+.5,.45,n.dz-1.8,.5,.9,1.4,Q)}function Tp(e,t){const n=new Za(e,t.x,t.z,t.door);if(t.id==="mortuary")xp(n,t);else if(t.id==="mill")Mp(n,t);else if(t.id==="hall")Sp(n,t);else if(t.id==="inn")Ep(n,t);else if(t.id==="keeper")wp(n,t);else return!1;return!0}function Ap(e){Kt(e,{x:0,z:0},{id:"cemetery:graves",place:"cemetery",inside:!1,name:$t.graves,at:[-28,0,-72]},t=>{for(const n of[-.95,.95])t.box(n,.15,.6,1.3,.3,2.3,9077106),t.box(n,.32,.6,1.1,.06,2.1,7040588),t.box(n,.85,-.55,1.15,1.4,.24,10852998),t.add(new Tt(.575,.575,.24,14,1,!1,0,Math.PI),n,1.55,-.55,10852998,Math.PI/2,Math.PI/2,0),t.add(new At(.2,.03,4,18),n,1.2,-.42,5985612),t.box(n,1.2,-.42,.04,.5,.03,5985612,0,0,.5);t.box(0,.25,1.9,3.3,.5,.12,8221798)})}const C0=10125650,Ni=7166536;function Dn(e,t,n,i){const a=t.d/2,o=t.w/2,r=t.h/i.storeys,s=i.jetty??0,l=i.wallType??"plaster",c=i.base??0,h=t.dz??0;for(let d=0;d<i.storeys;d++){const m=d*r,g=(d+1)*r,v=a+s*d,p=c>0&&d===0;if(e.box((v-a)/2,(m+g)/2,0,t.d+s*d,r,t.w+(d?.1:0),p?je:i.wall,0,0,0,p?"stone":l),d>0&&(e.box((v-a)/2,m+.05,0,t.d+s*d+.2,.22,t.w+.3,Q),s>0))for(let x=-o+.3;x<=o;x+=1.1)e.box(v-s/2,m-.06,x,s+.2,.16,.14,Q);const u={axis:"u",at:v,n:1};i.timber&&!p&&ai(e,u,-o,o,m+.08,g,1.5,d>0);const w=i.cols??[-o*.55,o*.55];for(const x of w)d===0&&Math.abs(x-h)<1.1||kt(e,u,x,m+r*.55,.85,Math.min(1.3,r*.42),!!i.lit&&(d+Math.round(x))%2===0,i.shutters??5073762);if(i.sideWindows!==!1)for(const x of[-1,1])kt(e,{axis:"v",at:x*(o+(d?.05:0)),n:x},(v-a)/2+.6*x,m+r*.55,.7,Math.min(1.1,r*.38),!1,i.shutters??5073762)}const f=a+s*(i.storeys-1);if(i.stepped){const m=t.w;for(let g=0;g<5;g++){const v=m*(1-g/5),p=t.h+(g+.5)*(i.rise/5);e.box(f-.2,p,0,.45,i.rise/5,v,i.wall,0,0,0,l),e.box(f-.2,p+i.rise/5/2+.06,0,.55,.12,v+.1,11774097,0,0,0,"stone")}}qt(e,{u0:-a-.05,u1:f+.05,v0:-o-.05,v1:o+.05,y:t.h,rise:i.rise,along:i.ridge,col:i.roof??Ot,type:i.roofType??"roof",wall:i.wall,wallType:l,over:i.over});for(const d of i.dormers??[]){const m=f-.9;e.box(m,t.h+.75,d,1.3,1.5,1.3,i.wall,0,0,0,l),qt(e,{u0:m-.7,u1:m+.75,v0:d-.8,v1:d+.8,y:t.h+1.5,rise:.8,along:"u",col:i.roof??Ot,type:i.roofType??"roof",wall:i.wall,wallType:l,over:.18}),kt(e,{axis:"u",at:m+.66,n:1},d,t.h+.75,.6,.7,!!i.lit,-1)}for(const[d,m]of i.chimneys??[])li(e,d,m,t.h+i.rise*.4,i.rise*.75+.8);Bn(e,{axis:"u",at:a,n:1},h,i.door?.w??1.2,i.door?.h??2.3,i.door?.col??6965811),e.box(a+.45,.07,h,.9,.14,1.7,10589567,0,0,0,"stone"),i.sign&&ri(e,{axis:"u",at:i.sign.low?a:f,n:1},i.sign.a,i.sign.y,oi[n]??0,i.sign.size??.95)}function No(e,t,n,i=26){const a=new Float32Array(i*3),o=new Float32Array(i);for(let h=0;h<i;h++)a.set([(re()-.5)*.8,0,(re()-.5)*.8],h*3),o[h]=re();const r=new Bt;r.setAttribute("position",new Rn(a,3)),r.setAttribute("seed",new Rn(o,1));const s={value:0},l=new en({transparent:!0,depthWrite:!1,uniforms:{time:s},vertexShader:`attribute float seed;uniform float time;varying float a;
void main(){float t=fract(time*.07+seed);vec3 p=position;p.y+=t*4.5;p.x+=sin(time*.5+seed*9.)*t*1.2+t*1.4;p.z+=cos(time*.4+seed*7.)*t*.6;
a=sin(t*3.1416)*.32;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(90.+t*260.)/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.91,.88),a*smoothstep(.5,.05,d));}"}),c=new g0(r,l);return c.position.set(e,t,n),c.frustumCulled=!1,c.onBeforeRender=()=>{s.value=performance.now()/1e3},c}function ws(e,t,n,i,a,o=!0){for(let r=0;r<a;r++)for(let s=0;s<5-r;s++){const l=(s-(4-r)/2)*.3;o?e.cyl(t+l,.16+r*.27,n,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,0,Math.PI/2):e.cyl(t,.16+r*.27,n+l,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,Math.PI/2)}}function ma(e,t,n,i,a,o){const r=Math.hypot(i-t,a-n),s=Math.max(2,Math.round(r/.5));for(let l=0;l<=s;l++){const c=l/s,h=t+(i-t)*c,f=n+(a-n)*c;e.box(h,.55,f,.09,1.1,.09,7229496)}for(const l of[.4,.9])e.beam([t,l,n],[i,l,a],.07)}const yp={cathedral(e,t){const n=t.d/2,i=t.w/2,a=11246976;e.box(0,t.h/2,-1,t.d,t.h,t.w-2,a,0,0,0,"stone"),qt(e,{u0:-n-.1,u1:n+.1,v0:-i+1,v1:i-3,y:t.h,rise:7.5,along:"v",col:an,type:"slate",wall:a,wallType:"stone",over:.4}),e.add(new Tt(n-.5,n-.5,t.h*.85,16,1,!1,0,Math.PI),0,t.h*.85/2,-i+1,a,0,Math.PI/2,0,"stone"),e.add(new Pi(n-.1,5,16,1,!1,0,Math.PI),0,t.h*.85+2.5,-i+1,an,0,Math.PI/2,0,"slate");for(const s of[-1,1])for(let l=-i+3;l<i-4;l+=3.2)e.box(s*(n+.45),t.h*.42,l,.9,t.h*.84,.8,je,0,0,0,"stone"),e.box(s*(n+.75),t.h*.86,l,.4,1.6,.6,je,s*0,0,s*-.35,"stone"),l+1.6<i-4&&(Qe(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.02,1,5.2,.12,11774097,"stone"),Qe(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.06,.7,4.8,.06,4149080,"plain"),e.add(new Tt(.35,.35,.06,10,1,!1,0,Math.PI),s*(n+.07),t.h*.55+2.4,l+1.6,4149080,Math.PI/2,s>0?Math.PI/2:-Math.PI/2,0));for(const s of[-1,1]){const l=i-2.2,c=s*3.1;e.box(c,10,l,4.4,20,4.4,a,0,0,0,"stone"),e.box(c,20.2,l,4.9,.5,4.9,je,0,0,0,"stone"),e.add(new Pi(3.3,11,8),c,26,l,an,0,Math.PI/8,0,"slate"),e.beam([c,31.4,l],[c,33.2,l],.12,Je),e.beam([c,32.6,l-.5],[c,32.6,l+.5],.1,Je);for(const h of[12,16.5])Qe(e,{axis:"v",at:l+2.2,n:1},c,h,.02,1,2.4,.1,11774097,"stone"),Qe(e,{axis:"v",at:l+2.2,n:1},c,h,.05,.6,2,.06,2501164)}e.box(0,t.h*.7,i-.1,2.2,2.2,.3,11774097,0,0,0,"stone"),e.cyl(0,t.h*.7,i+.06,1.3,1.3,.12,11774097,18,0,Math.PI/2),e.cyl(0,t.h*.7,i+.12,1,1,.1,6965818,18,0,Math.PI/2,"light");for(let s=0;s<8;s++)e.box(0,t.h*.7,i+.18,.06,2,.04,3814188,0,0,s*Math.PI/8);const o=t.dz;e.box(n+1.2,2.5,o,2.4,5,4.2,a,0,0,0,"stone"),qt(e,{u0:n,u1:n+2.5,v0:o-2.2,v1:o+2.2,y:5,rise:2.4,along:"u",col:an,type:"slate",wall:a,wallType:"stone",over:.3});const r=new mo;r.moveTo(-1,0),r.lineTo(-1,2.4),r.absarc(0,2.4,1,Math.PI,0,!0),r.lineTo(1,0),r.closePath(),e.add(new La(r),n+2.42,0,o,2761760,0,Math.PI/2,0),e.add(new La(r).scale(1.25,1.12,1),n+2.41,0,o,11774097,0,Math.PI/2,0,"stone")},lodgings(e,t,n){Dn(e,t,n.id,{wall:14468770,storeys:3,jetty:.45,ridge:"u",rise:5.2,timber:!0,cols:[-2.6,1,2.8],lit:!0,chimneys:[[-2,-3]],sign:{a:-3.6,y:2.9},shutters:4086372});const i=t.d/2+.45;e.box(i+.45,3.2,-1.6,.9,1.6,1.8,14468770,0,0,0,"plaster"),e.box(i+.45,2.3,-1.6,1,.2,1.9,Q),e.box(i+.45,4.1,-1.6,1.1,.18,2,Ot,0,0,0,"roof"),kt(e,{axis:"u",at:i+.9,n:1},-1.6,3.2,1.2,1,!0,-1),e.box(0,.9,t.w/2+3.2,.15,1.8*1.5,.15,Q),e.beam([t.d/2-1,3.2,t.w/2],[0,2.6,t.w/2+3.2],.02,14209212);for(let a=0;a<4;a++){const o=.2+a*.2;e.box(t.d/2-1-o*(t.d/2-1),2.65-o*.6-.35,t.w/2+o*3.2,.5,.7,.04,[15261900,13226960,14272416][a%3])}},apothecary(e,t,n){Dn(e,t,n.id,{wall:12174516,base:3.1,storeys:2,ridge:"v",rise:4.6,roof:an,roofType:"slate",cols:[-2.4,2.4],dormers:[0],timber:!1,chimneys:[[-1.5,2.5]],sign:{a:2.3,y:2.9,size:.8,low:!0},shutters:3497030});const i=t.d/2,a=-2;e.box(i+.45,.45,a,.9,.9,2.2,je,0,0,0,"stone"),e.box(i+.45,1.65,a,.9,1.5,2.2,14853722,0,0,0,"light");for(const o of[-1.05,0,1.05])e.box(i+.92,1.65,a+o,.1,1.55,.1,Q);e.box(i+.5,2.5,a,1.15,.2,2.4,Q),e.box(i+.55,2.68,a,1.2,.12,2.5,an,0,0,-.2,"slate");for(let o=0;o<2;o++)for(let r=0;r<6;r++)e.cyl(i+.85,1.12+o*.55+.17,a-.85+r*.34,.1,.13,.34,[9067044,5991994,10250798,4019552][(r+o)%4],8);for(let o=0;o<2;o++)e.box(i+.85,1.1+o*.55,a,.12,.04,2,Q)},bath(e,t,n,i){const a=t.d/2,o=t.w/2,r=6966326;e.box(0,t.h/2,0,t.d,t.h,t.w,r,0,0,0,"wood");for(let c=.25;c<t.h;c+=.42)for(const h of[-1,1])e.cyl(h*(a+.02),c,0,.2,.2,t.w+.6,8018494,7,0,Math.PI/2),e.cyl(0,c+.2,h*(o+.02),.2,.2,t.d+.6,8018494,7,Math.PI/2);e.box(0,.25,0,t.d+.4,.5,t.w+.4,Cn,0,0,0,"stone"),qt(e,{u0:-a-.3,u1:a+.3,v0:-o-.3,v1:o+.3,y:t.h,rise:2.6,along:"v",col:Ni,type:"wood",wall:r,wallType:"wood",over:.7});const s=-2.2;e.box(0,t.h+2.7,s,1.6,1,1.8,Q);for(let c=0;c<4;c++)for(const h of[-1,1])e.box(h*.82,t.h+2.35+c*.22,s,.06,.08,1.7,4864044,0,0,h*.5);qt(e,{u0:-1.1,u1:1.1,v0:s-1.1,v1:s+1.1,y:t.h+3.2,rise:.8,along:"v",col:Ni,type:"wood",wall:Q,over:.2}),i.add(No(e.X(0),t.h+3.4,e.z+s)),li(e,-2.5,3.5,t.h+1,2.8,7300956),i.add(No(e.X(-2.5),t.h+4,e.z+3.5,14));const l={axis:"u",at:a+.2,n:1};Bn(e,l,t.dz,1.1,2.1,4862756);for(const c of[1.6,4.2])kt(e,l,c,2,.6,.5,!0,-1);ws(e,0,o+1.2,t.d-1,4,!1),e.box(0,2,o+1.2,t.d,.12,1.6,Ni,-.25,0,0,"wood");for(const c of[-a+.4,a-.4])e.box(c,1,o+1.8,.14,2,.14,Q);e.box(a+.6,.45,-4.4,.45,.1,2.4,Q);for(let c=0;c<3;c++)e.cyl(a+.7,.2,-1.2+c*.55,.2,.16,.38,9071174,10);for(let c=0;c<5;c++)e.cyl(a+.3,2.6,-5.4+c*.35,.12,.03,.55,7305800,6);e.box(a+.35,2.9,-4.7,.05,.05,1.8,Q),ri(e,l,-3.2,2.9,oi.bath,.85)},cooper(e,t,n){Dn(e,t,n.id,{wall:13214330,storeys:1,ridge:"v",rise:3.4,roof:Ot,cols:[2.2],chimneys:[[-1.5,-2]],timber:!0,sign:{a:2.4,y:2.8,size:.8,low:!0}});const i=t.d/2,a=t.w/2;ma(e,i,a,i+3.4,a),ma(e,i+3.4,a,i+3.4,a+3.6);for(const o of[-i+.3,0,i-.3])e.box(o,1.25,a+3.4,.16,2.5,.16,Q);e.box(0,2.75,a+1.7,t.d+.4,.14,3.9,Ni,-.3,0,0,"wood");for(let o=0;o<6;o++)nn(e.k,e.X(-2.6+o%3*1.05),e.z+a+1.2+Math.floor(o/3)*1.1);nn(e.k,e.X(-2.1),e.z+a+1.7,1.1);for(let o=0;o<12;o++)e.box(i+.3+re()*.3,.75,a+.5+o*.22,.05,1.5,.14,10254928,0,0,-.2);for(let o=0;o<4;o++)e.add(new At(.5,.03,4,16),i-.05,1.8,-2+o*.12,4012597,0,Math.PI/2,0);e.cyl(i+2,.35,a+2,.35,.25,.7,3814188,8),e.box(i+2,.72,a+2,.4,.06,.4,16751168,0,.6,0,"light"),nn(e.k,e.X(i+2),e.z+a+2,.75),e.cyl(i+1.6,.45,-1.6,.35,.3,.9,8018494,3)},bakery(e,t,n,i){Dn(e,t,n.id,{wall:14730394,base:1.6,storeys:1,ridge:"v",rise:4,roof:Ot,cols:[-2.4,3.2],timber:!0,dormers:[-2],sign:{a:3.6,y:2.6,size:.85,low:!0}});const a=t.d/2,o=t.w/2;e.add(new zt(2.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.9,1),-.6,1,-o-.6,10190948,0,0,0,"stone"),e.box(-.6,.5,-o-.6,4.2,1,4,Cn,0,0,0,"stone"),li(e,-1.6,-o-1.4,2.4,4.6,9071186),i.add(No(e.X(-1.6),7.2,e.z-o-1.4,10));const r={axis:"u",at:a,n:1};Qe(e,r,-1.4,1.2,.25,2,.08,.6,8675391),Qe(e,r,-1.4,1.55,.03,1.8,.8,.06,2759957);for(let s=0;s<5;s++)e.add(new Kn(.17,1).scale(1.3,.7,1),a+.32,1.33,-2.2+s*.4,12159564);e.box(a+.6,2.25,-1.4,1.2,.08,2.4,Ot,0,0,-.3,"roof"),ws(e,a+.8,o+1,1.6,3),e.add(new At(.25,.08,6,12),a+.06,2.4,1.2,12159564,0,Math.PI/2,0)},weaver(e,t,n){const i=t.d/2,a=t.w/2;Dn(e,t,n.id,{wall:13160390,storeys:2,ridge:"v",rise:4.8,roof:an,roofType:"slate",cols:[-3.2,3.6],chimneys:[[-1.4,3.6]],sign:{a:.5,y:2.9},sideWindows:!1,shutters:5917294});const o={axis:"v",at:-a,n:-1};for(const r of[-1.8,0,1.8])for(const s of[1.9,5.8]){Qe(e,o,r,s,.02,1.15,2.7,.12,It),Qe(e,o,r,s,.06,.9,2.45,.06,3820368);for(const l of[-.6,0,.6])Qe(e,o,r,s+l,.1,.9,.05,.04,Q)}e.box(i+.9,3.4,-1.2,.08,.08,4.6,Q);for(const r of[-3.5,1.1])e.beam([i,3.4,r],[i+.9,3.4,r],.06);for(let r=0;r<3;r++)e.box(i+.92,2.4,-2.8+r*1.3,.03,2,1.05,[3104640,7311270,4017530][r])},house(e,t,n){Dn(e,t,n.id,{wall:11561548,storeys:2,ridge:"u",rise:5,roof:Ot,stepped:!0,cols:[-1.9,1.9],sideWindows:!0,sign:{a:2.6,y:2.8,size:.75,low:!0},shutters:3100497});const i=t.d/2;e.box(i+.05,3.3,0,.12,.95,.75,3812130),e.cyl(i+.12,3.1,0,.12,.08,.14,Je,8),e.box(i+.15,3.28,0,.06,.16,.06,16765562,0,0,0,"light"),e.add(new Tt(.42,.42,.14,12,1,!1,0,Math.PI),i+.08,3.78,0,11774097,Math.PI/2,Math.PI/2,0,"stone"),e.box(i+.55,.4,2.2,.4,.08,1.4,Q)},scribe(e,t,n){const i=t.d/2,a=t.w/2;Dn(e,t,n.id,{wall:14205082,base:3.4,storeys:2,ridge:"v",rise:4.4,roof:Ot,cols:[-2.6,2.6],timber:!0,chimneys:[[-1.2,-3]],sign:{a:1.8,y:2.8,size:.75,low:!0}}),e.box(i-.8,t.h+.85,.6,1.6,1.7,3.6,14205082,0,0,0,"plaster"),e.box(i-.5,t.h+1.85,.6,2.4,.16,4,Ot,0,0,-.18,"roof");for(let r=0;r<4;r++)kt(e,{axis:"u",at:i,n:1},-.6+r*.8,t.h+.85,.6,.9,r%2===0,-1);const o=12;for(let r=0;r<o;r++)e.box(i+.55,.15+r*.28,a-.5-r*.3,.95,.1,.32,8018494);e.beam([i+1.05,0,a-.5],[i+1.05,3.4,a-.5-o*.3],.12),e.beam([i+1.05,1,a-.5],[i+1.05,4.4,a-.5-o*.3],.06);for(let r=0;r<=o;r+=3)e.box(i+1.05,.5+r*.28,a-.5-r*.3,.06,1,.06,Q);e.box(i+.55,3.38,a-4.3,1.1,.12,1.2,8018494);for(const r of[a-4.8,a-.6])e.box(i+1,1.7,r,.14,3.4,.14,Q);Bn(e,{axis:"u",at:i,n:1},a-4.3,.95,2,5914672,3.44),e.beam([i+.2,t.h+.4,-.9],[i+.2,t.h+.4,2.1],.015,14209212)},guild(e,t,n){const i=t.d/2,a=t.w/2,o=t.out,r=3.2,s=14271386;e.box(0,r/2,0,t.d,r,t.w,je,0,0,0,"stone"),e.box(o/2,(r+t.h)/2,0,t.d+o,t.h-r,t.w,s,0,0,0,"plaster"),ai(e,{axis:"u",at:i+o,n:1},-a,a,r,t.h,1.5);for(let c=-a+.3;c<=a;c+=2.35)e.box(i+o-.2,r/2,c,.3,r,.3,Q),e.beam([i+o-.2,r-.9,c],[i+o-.2-.7,r-.05,c+(c<0?.6:-.6)],.12);e.box(i+o/2,r-.1,0,o+.2,.24,t.w,Q);for(const c of[-3.6,0,3.6])kt(e,{axis:"u",at:i+o,n:1},c,r+1.5,.95,1.2,c===0,7100979);qt(e,{u0:-i-.1,u1:i+o+.1,v0:-a-.1,v1:a+.1,y:t.h,rise:5.6,along:"u",col:Ot,wall:s,wallType:"plaster"});const l=t.h+3;e.box(i+o+.9,l,0,2.6,.26,.26,Q),e.beam([i+o,l-1.4,0],[i+o+1.4,l-.1,0],.16),e.cyl(i+o+2,l-.25,0,.22,.22,.12,3026476,10,0,Math.PI/2),e.beam([i+o+2.15,l-.3,0],[i+o+2.15,2.2,0],.03,11902584),e.add(new zt(.35,8,6).scale(1,1.3,.9),i+o+2.15,1.9,0,13153418),Qe(e,{axis:"u",at:i+o,n:1},0,l-1.3,.02,1.1,1.6,.1,3812129),e.box(i+.3,2.85,1.5,.12,.12,2.4,Q),e.beam([i+.3,2.85,1.5],[i+.3,2.3,1.5],.04,4012597),e.box(i+.3,2.3,1.5,.08,.06,1.8,Je);for(const c of[-1,1])e.beam([i+.3,2.3,1.5+c*.85],[i+.3,1.2,1.5+c*.85],.02,4012597),e.cyl(i+.3,1.15,1.5+c*.85,.4,.3,.08,Je,12);for(let c=0;c<3;c++)e.add(new zt(.32,8,6).scale(1,1.3,.85),i+.6+c%2*.5,.4,-2.5-c*.6,13153418);Bn(e,{axis:"u",at:i,n:1},-1.4,1.5,2.6,5913128),ri(e,{axis:"u",at:i+o,n:1},-a+.8,2.3,oi.guild,.9)},widow(e,t,n){Dn(e,t,n.id,{wall:15260868,storeys:3,jetty:.35,ridge:"u",rise:5.6,roof:Ot,timber:!0,cols:[-1.3,1.4],sign:{a:-1.8,y:2.6,size:.7},chimneys:[[-2.8,0]],shutters:7223851,dormers:[]});const i=t.d/2;ma(e,i+.3,-t.w/2+.3,i+.3,-1),e.box(i+.15,.15,-1.9,.3,.3,1.6,4864556);for(let a=0;a<6;a++)e.add(new Kn(.18,0),i+.15,.35,-2.5+a*.25,[7305800,9209168,10115690][a%3]);for(const a of[-1.3,1.4]){e.box(i+.5,2.6,a,.3,.2,.9,7229496);for(let o=0;o<4;o++)e.add(new Kn(.12,0),i+.5,2.78,a-.3+o*.2,[12077626,7305800][o%2])}},ferry(e,t,n){const i=t.d/2,a=t.w/2,o=1.3,r=7230528;for(const f of[-i+.3,0,i-.3])for(const d of[-a+.3,0,a-.3])e.box(f,o/2,d,.3,o,.3,Q);e.box(0,o,0,t.d+.2,.2,t.w+.2,Q),e.box(0,o+(t.h-o)/2,0,t.d,t.h-o,t.w,r,0,0,0,"wood");for(let f=-a;f<=a;f+=.4)e.box(i+.02,o+(t.h-o)/2,f,.05,t.h-o,.05,4864044);qt(e,{u0:-i-.2,u1:i+.2,v0:-a-.2,v1:a+.2,y:t.h,rise:4.6,along:"v",col:C0,type:"plain",wall:r,wallType:"wood",over:.8}),e.box(0,t.h+4.55,0,.6,.3,t.w+1.4,7232058);const s={axis:"u",at:i,n:1};Bn(e,s,0,1.1,2.1,4862756,o),kt(e,s,-2.6,o+1.6,.8,.8,!0,3104614),kt(e,s,2.6,o+1.6,.8,.8,!1,3104614);const l=t.out;e.box(i+l/2,o,0,l,.14,3.4,8018494);for(const f of[-1.6,1.6])e.box(i+l-.1,o/2,f,.2,o,.2,Q);for(let f=0;f<4;f++)e.box(i+l+.3+f*.3,o-(f+1)*.3,0,.3,.1,1.2,8018494);const c=i+4.4,h=i+10;e.box((c+h)/2,.25,-3.2,h-c,.12,2,8018494);for(let f=c;f<=h;f+=1.4)for(const d of[-4.1,-2.3])e.box(f,-.5,d,.22,1.8,.22,Q);e.box(h-.3,1,-2.3,.18,1.6,.18,Q),e.cyl(h-.3,1.85,-2.3,.08,.18,.24,Je,10);for(let f=0;f<3;f++)e.add(new At(.28-f*.05,.05,5,14),c+1,.35+f*.06,-3.4,10718050,Math.PI/2);e.add(new Tt(.6,.35,3.4,8,1,!1,0,Math.PI).scale(1,1,.6),h-1.6,-.25,-5,6112822,Math.PI/2,0,Math.PI),e.box(i+.4,t.h-.3,0,.1,.1,2,Q),ri(e,{axis:"v",at:a,n:1},i-1,o+2.2,oi.ferry,.8)},carver(e,t,n){const i=t.d/2,a=t.w/2;Dn(e,t,n.id,{wall:12887164,storeys:1,ridge:"u",rise:3.8,roof:Ni,roofType:"wood",cols:[2.4],timber:!0,sign:{a:3,y:2.9,size:.8,low:!0},chimneys:[[-2.2,2.4]]});const o={axis:"u",at:i,n:1};Qe(e,o,-1.6,1.25,.02,2.8,2.5,.08,2234900),Qe(e,o,-1.6,2.6,.06,3.2,.24,.16,Q);for(const r of[-1,1])e.box(i+.75,1.2,-1.6+r*1.5,1.4,2.3,.07,8018494);e.box(i-.6,.85,-1.6,.7,.1,2.4,10254928);for(const r of[-i+.3,i-.3])e.box(r,1.2,a+2.6,.16,2.4,.16,Q);e.box(0,2.5,a+1.4,t.d+.3,.12,2.8,Ni,.28,0,0,"wood");for(let r=0;r<7;r++)e.box(0,.25+Math.floor(r/3)*.22,a+1+r%3*.6,t.d-.8,.18,.4,[10254928,11569754,9071174][r%3]);for(let r=0;r<6;r++)e.box(i-.1,1.3,a+.3+r*.25,.08,2.6,.12,10518618,0,0,-.18);e.box(i+1.6,.65,2.6,1.4,.12,.2,Q);for(const r of[-1,1])e.beam([i+1.6+r*.6,.65,2.3],[i+1.6+r*.7,0,2.1],.07),e.beam([i+1.6+r*.6,.65,2.9],[i+1.6+r*.7,0,3.1],.07);e.cyl(i+1.6,.85,2.6,.22,.22,1.8,9071174,8,Math.PI/2)}};function Rp(e,t,n){const i=yp[t.id];return i?(i(new Za(e,t.x,t.z,t.door),En(t.id),t,n),!0):!1}function Cp(e,t,n,i,a){const o=new Za(e,t,n,i),r={w:6+a%4*1.6,d:6+a*3%5,h:3.6+a*7%4*.9},s=[14205082,13214330,14733224,12174516,11561548,14468770];Dn(o,r,"outer",{wall:s[a%s.length],storeys:r.h>5?2:1,jetty:a%3===0?.35:0,ridge:a%2?"u":"v",rise:3+a%3,roof:a%5===0?C0:a%4===0?an:Ot,roofType:a%5===0?"plain":a%4===0?"slate":"roof",timber:a%2===0,cols:r.w>8?[-r.w*.3,r.w*.3]:[r.w*.25],sideWindows:!1,chimneys:a%3?[[-1,r.w/4]]:[]})}function Pp(e,t,n,i,a){e.cyl(t,n+.14,i,.08,.1,.28,[9067044,5991994,10250798,4019552,11569738][a%5],8),e.cyl(t,n+.31,i,.06,.07,.06,11639918,8)}function ja(e,t,n,i=0,a=1.6){const o=Math.cos(i),r=Math.sin(i),s=(h,f)=>[t+h*o+f*r,n-h*r+f*o];let[l,c]=s(0,0);e.box(l,.9,c,a+.4,1.8,.8,je,0,i,0,"stone"),[l,c]=s(0,.2),e.box(l,.5,c,a-.3,.85,.5,1906452,0,i),e.box(l,.2,c,a-.6,.18,.3,16747066,0,i,0,"light"),[l,c]=s(0,.15),e.box(l,1.9,c,a+.6,.12,1,Q,0,i)}function Qa(e,t,n,i=0,a=8141355){e.box(t,.3,n,1,.5,2,Q,0,i),e.box(t,.6,n,.95,.16,1.9,Ko,0,i),e.box(t,.66,n+.3*Math.cos(i),1,.12,1.2,a,0,i)}function Ip(e,t,n,i,a,o){e.box(t,.01,n,i,.02,a,o),e.box(t,.012,n,i-.25,.02,a-.25,12884562),e.box(t,.014,n,i-.4,.02,a-.4,o)}function Ba(e,t,n,i,a=1){e.add(new Kn(.2*a,1).scale(1.3,.65,.9),t,n+.1*a,i,11633737)}function Ja(e,t,n,i=0){e.box(t,.48,n,.45,.06,.45,8018494,0,i);const a=t+Math.sin(i)*.2,o=n+Math.cos(i)*.2;e.box(a,.9,o,.45,.8,.05,7229496,0,i);for(const r of[-.18,.18])for(const s of[-.18,.18])e.box(t+r,.24,n+s,.05,.48,.05,Q)}const Up=(e,t,n,i)=>{const a=Yt(e,i,{floor:10130050,floorType:"flags",wall:11774097,wallType:"stone",vault:!0,win:{x:0,y:5.2,w:1.4,h:1.1}});for(const r of[-1,1]){for(let s=-i.z+2;s<i.z-1;s+=3){e.box(r*(i.x-.3),i.h/2,s,.6,i.h,.7,je,0,0,0,"stone"),e.box(r*(i.x-.02),4.6,s+1.5,.05,3.6,.8,14197850,0,0,0,"light");for(const l of[3.2,4.6,6])e.box(r*(i.x-.04),l,s+1.5,.05,.05,.85,3814188)}for(let s=-3;s<i.z-1.5;s+=1.5){e.box(r*2.4,.45,s,2.6,.08,.45,7229496),e.box(r*2.4,.85,s+.26,2.6,.8,.06,5914672);for(const l of[-1.25,1.25])e.box(r*2.4+l,.45,s,.07,.9,.5,Q)}}e.box(0,.55,-i.z+2.2,2.6,1.1,1,12892316,0,0,0,"stone"),e.box(0,1.12,-i.z+2.2,2.8,.06,1.2,Ko);for(const r of[-1,-.4,.4,1])Ii(e,r,1.15,-i.z+2.1);e.box(0,.2,-i.z+3.5,3.6,.4,1.4,10919050,0,0,0,"stone"),e.box(-i.x+.05,1.8,4.5,.1,1.4,.9,13681832,0,0,0,"stone"),e.beam([2,i.h,6.5],[2,1.1,6.5],.05,11902584),e.add(new zt(.12,8,6),2,1.05,6.5,14140570),e.box(i.x-.06,1.25,-4.5,.1,2.5,1.3,4862756);for(const r of[.5,1.2,1.9])e.box(i.x-.12,r,-4.5,.04,.08,1.3,3026476);const o=Gn(1.6,7,16769712,.12,"shaft");return o.position.set(-2,3.4,-1),o.rotation.set(.25,.6,.3),t.add(o),a},Dp=(e,t,n,i)=>{const a=Yt(e,i,{floor:10123861,floorType:"floor",wall:14733224,beams:1.1,ceil:5915444,posts:1.8,win:{x:-1.5,y:1.8,w:1.25,h:1}});return Ip(e,.2,.3,2.6,1.8,8141355),xn(e,-1.5,-2.7,1.6,.8),e.box(-1.5,.86,-2.35,.9,.12,.05,7229496),e.box(-1.5,.86,-2.32,.08,.04,.03,Je),e.box(-1.7,1.1,-2.7,.3,.02,.2,15721676,0,.2),e.cyl(-1,1.12,-2.9,.05,.06,.1,2236962,8),Ii(e,-2.1,1.08,-2.9),Ja(e,-1.5,-1.9,Math.PI),Qa(e,i.x-.7,-1.4,0,4086372),ja(e,-i.x+.4,1.2,-Math.PI/2,1.4),Zo(e,i.x-.25,1.6,1.6,2,3,-Math.PI/2),e.box(1,.25,2.8,1,.5,.55,5914672),e.box(1,.52,2.8,1.05,.06,.6,7229496),e.box(-i.x+.1,1.9,-1,.06,.06,.4,Q),e.add(new Pi(.1,.4,8),-i.x+.3,1.65,-1,14208952,0,0,-Math.PI/2.4),e.box(-i.x+.15,1.2,-.5,.1,1.2,.5,2827810),a},Np=(e,t,n,i)=>{const a=Yt(e,i,{floor:12760734,floorType:"flags",wall:14079168,dado:9079414,beams:1,ceil:4864556,win:{x:.9,y:1.85,w:1.1,h:.9}});for(const o of[-1,1]){e.box(o*(i.x-.25),1.4,-.4,.5,2.8,4.6,5914672);for(let r=0;r<5;r++){e.box(o*(i.x-.25),.35+r*.55,-.4,.52,.05,4.6,7229496);for(let s=0;s<9;s++)Pp(e,o*(i.x-.35),.38+r*.55,-2.4+s*.5,s+r+(o>0?2:0))}}e.box(0,.5,-1.3,3,1,.6,7229496),e.box(0,1.03,-1.3,3.2,.06,.8,8675391),e.add(new Tt(.16,.1,.16,12),-.9,1.14,-1.3,9079414),e.beam([-.85,1.1,-1.3],[-.75,1.42,-1.25],.04,10254928),e.box(.5,1.09,-1.35,.5,.06,.36,3428428),e.box(.52,1.13,-1.35,.46,.02,.34,15326400),e.box(1.2,1.4,-1.3,.04,.7,.04,Je),e.box(1.2,1.74,-1.3,.6,.03,.03,Je);for(const o of[-1,1])e.cyl(1.2+o*.28,1.45,-1.3,.1,.06,.04,Je,10);for(let o=0;o<7;o++)e.cyl(-1.2+o*.4,i.h-.5,.8,.08,.02,.45,[7305800,9209168,10115642][o%3],6);return e.box(0,i.h-.25,.8,3,.04,.04,3814188),a},Lp=(e,t,n,i)=>{const a=Yt(e,i,{floor:6113850,floorType:"floor",wall:8018494,wallType:"wood",beams:.9,ceil:3812129,win:{x:-3,y:1.9,w:.9,h:.7}});e.box(-3.8,.5,-2.6,1.3,1,1.3,Cn,0,0,0,"stone");for(let o=0;o<14;o++)e.add(new Kn(.16,0),-3.8+(re()-.5)*1,1.1,-2.6+(re()-.5)*1,7037530);e.box(-3.8,1.02,-2.6,.9,.06,.9,16747066,0,0,0,"light"),t.add(No(-3.8,1.2,-2.6,16));for(let o=0;o<2;o++)e.box(-1,.45+o*.5,-i.z+.5+o*.55,3.6,.08,.6,10254928);e.cyl(-1.2,.5,2.4,.75,.65,1,8018494,16),e.cyl(-1.2,.95,2.4,.66,.66,.02,5205866,16);for(let o=0;o<3;o++)e.cyl(-3.4+o*.5,.18,3.6,.18,.15,.34,9071174,10);for(const o of[-4.4,-2.5,-.6]){e.box(3.5,1,o,3.8,2,.08,9071174);for(let r=1.8;r<5.3;r+=.25)e.box(r,1,o+.05,.05,1.9,.03,7229496)}e.box(1.6,1,-2.5,.08,2,3.8,9071174);for(let o=0;o<6;o++)e.box(1.55,2.25,-4+o*.6,.12,.04,.04,Q),e.box(1.48,1.95,-4+o*.6,.06,.5,.3,[15261900,12108996,14272416][o%3]);for(const o of[-3.5,-1.6])go(e,4.4,o,1.6,Math.PI/2,.45);return cn(e,.4,2.2,.8),a},Op=(e,t,n,i)=>{const a=Yt(e,i,{floor:7232068,floorType:"plain",wall:13214330,beams:1.5,posts:2,win:{x:1.6,y:1.9,w:1.25,h:1}});for(let o=0;o<60;o++)e.add(new Yo(.05+re()*.07,5),(re()-.5)*7,.012,(re()-.5)*6,12884578,-Math.PI/2,0,re()*6);for(let o=0;o<6;o++)nn(e,-i.x+.6,-3.2+o*1.05);nn(e,-i.x+.6,-2.7,1.08),nn(e,-i.x+.6,-.6,1.08);for(let o=0;o<9;o++)e.box(i.x-.35,1.2,-3.2+o*.24,.1,2.3,.14,10254928,0,0,.15);e.box(.6,.5,-1.2,.35,.1,2,8018494,.15);for(const o of[-2,-.4])e.box(.6,.25,o,.5,.5,.1,Q);e.box(.6,.75,-1.7,.3,.3,.12,Q);for(let o=0;o<5;o++)e.add(new At(.45-o*.04,.025,4,16),.5+o*.5,2.3,-i.z+.06,4012597);e.cyl(-.8,.3,1.8,.22,.22,.06,9071174,10);for(let o=0;o<3;o++){const r=o/3*Math.PI*2;e.beam([-.8+Math.cos(r)*.12,.28,1.8+Math.sin(r)*.12],[-.8+Math.cos(r)*.22,0,1.8+Math.sin(r)*.22],.05)}xn(e,1.8,1.4,1.6,.8);for(let o=0;o<4;o++)e.box(1.4+o*.25,1.1,1.4,.05,.05,.5,8225137);return a},Fp=(e,t,n,i)=>{const a=Yt(e,i,{floor:10511434,floorType:"flags",wall:15258800,beams:1.2,ceil:4864556,win:{x:1.4,y:1.9,w:1.25,h:1}});e.add(new zt(1.3,16,9,0,Math.PI*2,0,Math.PI/2),-2.2,1.1,-2.6,9859405,0,0,0,"stone"),e.box(-2.2,.55,-2.6,2.8,1.1,2.6,je,0,0,0,"stone"),e.box(-2.2,1,-1.32,.9,.55,.06,1906452),e.box(-2.2,.85,-1.34,.7,.2,.04,16747066,0,0,0,"light"),e.beam([-1.6,1,-1],[-.2,1.4,.4],.05),e.box(-.2,1.4,.5,.35,.03,.35,10254928,0,.8);for(let o=0;o<4;o++){e.box(i.x-.4,.4+o*.5,-1,.6,.04,2.6,7229496);for(let r=0;r<5;r++)Ba(e,i.x-.4,.42+o*.5,-2+r*.5,.85)}for(const o of[-2.3,.3])e.box(i.x-.4,1.05,o,.6,2.1,.06,Q);e.box(.4,.7,1.8,1.8,.5,.7,8018494),e.box(.4,.95,1.8,1.6,.04,.55,14733224);for(const o of[-.7,.7])e.box(.4+o,.25,1.8,.1,.5,.6,Q);for(let o=0;o<4;o++)zo(e,-i.x+.5,0,1.2+o*.6,.9);return e.box(.4,1.05,1.8,1.2,.05,.4,14932160),a},Bp=(e,t,n,i)=>{const a=Yt(e,i,{floor:10123861,floorType:"floor",wall:13685960,beams:1.3,ceil:5915444,posts:2.4,win:{x:-.6,y:2.3,w:1,h:2}}),o=-2.6;for(const s of[-1.9,.7])e.box(s,1,o-.6,.12,2,.12,Q),e.box(s,1,o+.6,.12,2,.12,Q),e.box(s,2,o,.12,.12,1.32,Q);e.box(-.6,2,o-.6,2.7,.12,.12,Q),e.box(-.6,.9,o+.6,2.7,.14,.14,Q),e.box(-.6,.95,o-.6,2.4,.2,.2,3104640);for(let s=0;s<22;s++)e.beam([-1.7+s*.105,1,o+.55],[-1.7+s*.105,1.95,o-.55],.012,s%4?10466749:3104640);e.box(-.6,1.15,o+.1,2.3,.04,.5,3104640),e.add(new Tt(.03,.03,.5,6),-.6,1.25,o+.1,11569738,0,0,Math.PI/2),go(e,-.6,o+1.15,1.4),e.add(new At(.45,.03,4,20),2.2,.95,.5,8018494,0,Math.PI/2),e.box(2.2,.45,.8,.12,.1,1.1,Q);for(const s of[.4,1.2])e.box(2.2,.25,s,.08,.5,.08,Q);for(let s=0;s<3;s++)e.cyl(-2.6+s*.6,.2,2.6,.25,.2,.4,10254928,10),e.add(new zt(.16,8,6),-2.6+s*.6,.42,2.6,[3104640,12077626,14208952][s]);Zo(e,i.x-.25,2.8,1.8,2,3,-Math.PI/2,!1);for(let s=0;s<3;s++)for(let l=0;l<3;l++)e.cyl(i.x-.3,.32+s*.6,2.2+l*.4,.15,.15,.36,[3104640,7311270,14208952,10699050][(l+s)%4],10,0,Math.PI/2);const r=Gn(1.2,2.6,14674160,.12,"shaft");return r.position.set(-.6,1.4,-3.6),r.rotation.x=-.5,t.add(r),a},zp=(e,t,n,i)=>{const a=Yt(e,i,{floor:9071178,floorType:"floor",wall:14203032,beams:.9,ceil:4864556,win:{x:1.2,y:1.7,w:1.1,h:.88}});xn(e,-.3,-.8,2.6,.9),e.box(-.3,1.1,-.8,.9,.04,.5,10254928);for(let o=0;o<12;o++)e.box(-.65+re()*.7,1.125,-.95+re()*.3,.12,.004,.006,5914672,0,re()*3);Ba(e,-.5,1.12,-.8),Ba(e,-.05,1.12,-.8,.7);for(const o of[-1.5,-.1])go(e,-.3,o,2.4);ja(e,i.x-.4,.8,Math.PI/2,1.3),e.box(-i.x+.06,1.8,1.4,.12,.8,.6,3812130),e.cyl(-i.x+.16,1.55,1.4,.1,.07,.12,Je,8),e.box(-i.x+.18,1.7,1.4,.05,.14,.05,16765562,0,0,0,"light"),e.box(-1.8,.35,2.2,.6,.35,1,8018494),e.box(-1.8,.55,2.2,.55,.08,.9,Ko);for(const o of[1.7,2.7])e.add(new At(.3,.04,4,10,Math.PI),-1.8,.2,o,Q,0,0,Math.PI);return a},Gp=(e,t,n,i)=>{const a=Yt(e,i,{floor:10123861,floorType:"floor",wall:14997693,beams:.8,ceil:5915444,win:{x:-1,y:1.6,w:1.25,h:1}});for(const o of[-1,1])for(let r=-i.z+.5;r<i.z;r+=.9)e.beam([o*(i.x-.05),1.2,r],[o*.6,i.h-.05,r],.14);for(const o of[-1,1])e.box(o*(i.x-.75),1.95,0,.05,1.8,i.z*2,9071178,0,0,o*.95);e.box(-1,.85,-2.7,1.6,.06,.8,8675391,.25);for(const o of[-1.7,-.3])e.box(o,.4,-2.7,.08,.8,.7,Q);e.box(-1,.9,-2.7,.5,.02,.36,15721676,.25),e.cyl(-.3,.95,-2.95,.05,.06,.1,2236962,8),e.beam([-.28,1,-2.95],[-.2,1.3,-3.05],.012,15721676),Ja(e,-1,-1.9,Math.PI);for(const o of[-.6,.6]){e.beam([-i.x+.3,2.1,o],[i.x-.3,2.1,o],.012,14209212);for(let r=0;r<6;r++)e.box(-1.8+r*.7,1.86,o,.42,.5,.01,[15721676,15063227][r%2],0,0,(re()-.5)*.1)}return e.box(1.6,.6,2.4,.8,1.2,.6,7229496),e.box(1.6,1.5,2.4,.08,.8,.08,Q),e.add(new Tt(.03,.03,.9,6),1.6,1.85,2.4,4012597,0,0,Math.PI/2),Zo(e,-i.x+.25,2.2,1.4,1.3,2,Math.PI/2),a},Hp=(e,t,n,i)=>{const a=Yt(e,i,{floor:10130050,floorType:"flags",wall:14271386,dado:je,beams:1.4,ceil:4864556,posts:2.3,win:{x:2.2,y:2.2,w:1.25,h:1}});e.box(0,2,-1.8,.14,4,.14,Q),e.box(0,3.7,-1.8,3.6,.12,.12,Je);for(const o of[-1,1]){for(const r of[-.35,.35])e.beam([o*1.7,3.7,-1.8],[o*1.7+r,1.5,-1.8+r*.5],.02,4012597);e.cyl(o*1.7,1.45,-1.8,.55,.4,.1,Je,14)}zo(e,-1.7,1.45,-1.8,.8);for(let o=0;o<6;o++)e.cyl(1.4+o*.12,1.5+(.12-o*.015),-1.8,.05+o*.012,.05+o*.012,.22-o*.02,Je,10);e.box(-2.8,.85,1.6,2.2,.12,.8,8675391);for(let o=0;o<14;o++)e.box(-3.7+o*.13,.915,1.6,.01,.005,.6,3812129);for(const o of[-3.7,-1.9])e.box(o,.4,1.6,.1,.8,.7,Q);e.box(2.6,i.h-.05,2,1.2,.1,1.2,3812129),e.beam([2.6,i.h,2],[2.6,1,2],.03,11902584);for(let o=0;o<8;o++)zo(e,3.6+o%2*.7,Math.floor(o/4)*.62,-3.5+o%4*.7,.95);return xn(e,-3,-2.8,1.4,.8),e.box(-3,1.1,-2.8,.6,.05,.4,7221029),a},Vp=(e,t,n,i)=>{const a=Yt(e,i,{floor:9071178,floorType:"floor",wall:15524556,beams:.9,ceil:4864556,posts:1.6,win:{x:.4,y:1.7,w:1.1,h:.88}});Ja(e,.9,-1.6,Math.PI*.85),xn(e,-.4,-1.8,1.2,.7),e.box(-.4,1.1,-1.8,.7,.03,.22,6123146,0,.3);for(let r=0;r<3;r++)e.add(new zt(.06,8,6),-.8+r*.14,1.12,-1.6,[12077626,3104640,12884562][r]);e.cyl(-.95,1.12,-2,.14,.12,.1,10254928,10),Qa(e,-i.x+.7,2.2,0,7223851),ja(e,i.x-.4,1.4,Math.PI/2,1.2),e.box(1.6,.3,3.4,1,.6,.5,5914672),e.box(-i.x+.06,1.7,-.4,.06,.06,.8,Q);for(let r=0;r<2;r++)e.box(-i.x+.15,1.3,-.6+r*.4,.05,.8,.3,[6123146,9071178][r]);const o=I0(1.2,1.1,15261900,.03);return o.position.set(.4,1.9,-i.z+.08),t.add(o),a},Wp=(e,t,n,i)=>{const a=Yt(e,i,{floor:8018494,floorType:"floor",wall:7230528,wallType:"wood",beams:.8,ceil:3812129,win:{x:.6,y:1.5,w:1.1,h:.88}});e.box(-i.x+.06,1.8,0,.08,.08,2.6,Q);for(let o=0;o<5;o++)e.box(-i.x+.15,1.8,-1+o*.5,.1,.06,.06,Q);e.beam([-i.x+.2,1.8,-1],[-i.x+.25,.4,-.6],.05,2761760),e.beam([-i.x+.2,1.8,1],[-i.x+.25,.5,1.3],.05,2761760);for(let o=0;o<6;o++)e.add(new zt(.07,6,5),-i.x+.22,.6+o*.2,-.7-o*.05,2761760);for(let o=0;o<3;o++)e.add(new At(.3-o*.06,.05,5,14),-2.4,.08+o*.07,1.8,2761760,Math.PI/2);for(let o=0;o<2;o++)e.beam([i.x-.2,.1,-1.6+o*.5],[i.x-.35,2.3,-1.4+o*.5],.06,10254928),e.box(i.x-.24,.45,-1.62+o*.5,.06,.7,.18,10254928,0,0,.06);for(let o=0;o<12;o++)e.beam([-1+o*.18,i.h-.1,-i.z+.1],[-1.1+o*.19,1.2+o%3*.1,-i.z+.2],.01,9075290);return Qa(e,2.4,1.8,0,3104614),xn(e,-.4,-.6,1,.7),cn(e,-.4,1.38,-.6),e.cyl(.5,.2,2.2,.25,.25,.4,5914672,10),a},kp=(e,t,n,i)=>{const a=Yt(e,i,{floor:7232068,floorType:"plain",wall:12887164,beams:1.4,posts:2.1,win:{x:-2.2,y:1.9,w:1.25,h:1}});for(let o=0;o<70;o++)e.add(new Yo(.05+re()*.08,5),(re()-.5)*8,.012,(re()-.5)*7,13674608,-Math.PI/2,0,re()*6);for(let o=0;o<4;o++){const r=-3.2+o*.9,s=-i.x+.4+o*.05;for(const l of[-.4,.4])e.box(s,1.2,r+l,.12,2.4,.12,9071174,0,0,.12);e.box(s+.14,2.38,r,.12,.12,.92,9071174,0,0,.12);for(const l of[.4+o*.15,1.8-o*.1])e.box(s+.02+l*.12,l,r-.4,.14,.18,.06,3812129)}e.box(1.2,.85,-2.6,3.2,.14,.8,10254928);for(const o of[-.2,2.6])e.box(o,.4,-2.6,.12,.8,.7,Q);e.box(.6,.98,-2.6,.3,.12,.1,7229496),e.box(1.8,.95,-2.5,.7,.05,.12,8225137,0,.3),e.box(i.x-.06,1.8,-1,.06,1,2.4,7229496);for(let o=0;o<5;o++)e.box(i.x-.12,1.8,-1.9+o*.45,.04,.6,.12,o%2?8225137:10254928);e.box(.4,.65,1.2,1.6,.12,.2,Q);for(const o of[-1,1])for(const r of[-.2,.2])e.beam([.4+o*.7,.65,1.2+r],[.4+o*.8,0,1.2+r*1.6],.07);e.cyl(.4,.86,1.2,.2,.2,1.8,9071174,8,Math.PI/2);for(let o=0;o<6;o++)e.box(2.6,.12+o*.12,2.4,2,.1,.3,[10254928,11569754][o%2]);return a},Xp={cathedral:Up,lodgings:Dp,apothecary:Np,bath:Lp,cooper:Op,bakery:Fp,weaver:Bp,house:zp,scribe:Gp,guild:Hp,widow:Vp,ferry:Wp,carver:kp},P0=()=>performance.now()/1e3;function Yt(e,t,n){const i=t.x*2,a=t.z*2;e.box(0,-.06,0,i+.5,.12,a+.5,n.floor,0,0,0,n.floorType);const o=n.wallType??"plaster";for(const s of[-1,1])e.box(s*(t.x+.12),t.h/2,0,.24,t.h+.2,a+.5,n.wall,0,0,0,o),e.box(0,t.h/2,s*(t.z+.12),i+.5,t.h+.2,.24,n.wall,0,0,0,o),n.dado!==void 0&&(e.box(s*(t.x-.02),.45,0,.06,.9,a,n.dado,0,0,0,"stone"),e.box(0,.45,s*(t.z-.02),i,.9,.06,n.dado,0,0,0,"stone"));if(n.vault){const s=new Tt(t.x+.2,t.x+.2,a+.4,18,1,!0,-Math.PI/2,Math.PI);e.add(s,0,t.h-.2,0,n.wall,Math.PI/2,0,0,o);for(let l=-t.z+1;l<t.z;l+=2){const c=new At(t.x+.1,.12,4,16,Math.PI);e.add(c,0,t.h-.2,l,11774097,0,0,0,"stone")}}else{e.box(0,t.h+.1,0,i+.5,.2,a+.5,n.ceil??7033922,0,0,0,"wood");const s=n.beams??1.6;for(let l=-t.x+s/2;l<t.x;l+=s)e.box(l,t.h-.12,0,.26,.3,a,Q)}if(n.posts)for(const s of[-1,1])for(let l=-t.z+n.posts;l<t.z-.5;l+=n.posts)e.box(s*(t.x-.08),t.h/2,l,.18,t.h,.2,It),e.box(s*(t.x-.08),t.h/2,-l*.98,.18,t.h,.2,It);e.box(0,1.2,t.z-.05,1.3,2.4,.1,6177328),e.box(0,2.5,t.z-.06,1.6,.2,.14,Q);for(const s of[-1,1])e.box(s*.75,1.25,t.z-.06,.16,2.5,.14,Q);e.box(.42,1.1,t.z-.13,.08,.08,.06,Je);const r=n.win;e.box(r.x,r.y-r.h/2-.08,-t.z+.1,r.w+.4,.12,.26,It),e.box(r.x,r.y+r.h/2+.06,-t.z+.05,r.w+.3,.12,.12,It);for(const s of[-1,1])e.box(r.x+s*(r.w/2+.06),r.y,-t.z+.05,.12,r.h+.2,.12,It);return e.box(r.x,r.y,-t.z+.04,.06,r.h,.05,Q),e.box(r.x,r.y+r.h*.1,-t.z+.04,r.w,.05,.05,Q),r}function I0(e,t,n,i=.06){const a=new Xt(e,t,30,6),o=a.getAttribute("position");for(let c=0;c<o.count;c++){const h=o.getX(c);o.setZ(c,Math.sin(h*5.3)*.07+Math.sin(h*12.1)*.02)}a.computeVertexNormals();const r={value:0},s=new Jt({color:n,roughness:1,side:Ut});s.onBeforeCompile=c=>{c.uniforms.time=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = clamp((${(t/2).toFixed(2)} - position.y) / ${t.toFixed(2)}, 0.0, 1.0);
transformed.z += (sin(time * 1.3 + position.x * 2.1) * 0.6 + sin(time * 0.53 + position.x * 0.7) * 0.4) * ${i.toFixed(3)} * lift * lift;`)};const l=new pt(a,s);return l.onBeforeRender=()=>{r.value=P0()},l}function Zo(e,t,n,i,a,o,r=0,s=!0){const l=Math.cos(r),c=Math.sin(r),h=(f,d)=>[t+f*l+d*c,n-f*c+d*l];for(const f of[-1,1]){const[d,m]=h(f*i/2,0);e.box(d,a/2,m,.08,a,.4,Q,0,r)}for(let f=0;f<=o;f++){const[d,m]=h(0,0);if(e.box(d,.1+f*(a-.2)/o,m,i,.06,.42,7229496,0,r),s&&f<o){let g=-i/2+.08;for(;g<i/2-.12;){const v=.06+re()*.07,p=.26+re()*.12,[u,w]=h(g+v/2,0);e.box(u,.13+f*(a-.2)/o+p/2,w,v,p,.3,[7221029,3428428,8219205,4864816,9202490][Math.floor(re()*5)],0,r),g+=v+.01}}}}function go(e,t,n,i,a=0,o=.48){e.box(t,o,n,i,.08,.38,8018494,0,a);for(const r of[-1,1]){const s=r*(i/2-.15),l=t+s*Math.cos(a),c=n-s*Math.sin(a);e.box(l,o/2,c,.08,o,.34,Q,0,a)}}function Ii(e,t,n,i){e.cyl(t,n+.08,i,.03,.03,.16,15655620,6),e.box(t,n+.2,i,.03,.06,.03,16765562,0,0,0,"light")}function zo(e,t,n,i,a=1){e.add(new zt(.32*a,8,6).scale(1,1.3,.85),t,n+.38*a,i,13811866)}function Yp(){const e=new Xt(2.6,1.4,40,18);e.rotateX(-Math.PI/2);const t=e.getAttribute("position"),n=(i,a,o,r,s,l,c)=>{const h=1-((i-o)/s)**2-((a-r)/l)**2;return h>0?c*Math.sqrt(h):0};for(let i=0;i<t.count;i++){const a=t.getX(i),o=t.getZ(i);let r=Math.max(n(a,o,.05,0,.82,.3,.24),n(a,o,-.95,0,.2,.17,.24),n(a,o,.98,.11,.16,.08,.2),n(a,o,.98,-.11,.16,.08,.2),n(a,o,-.55,0,.25,.25,.18));r=r*.92+.03;const s=Math.max(0,Math.abs(o)-.46)+Math.max(0,Math.abs(a)-1.12);r-=s*1.7,t.setY(i,r+Math.sin(a*9+o*4)*.008)}return e.computeVertexNormals(),e}function qp(e,t,n,i){const a=Yt(e,i,{floor:10130050,floorType:"flags",wall:13880767,dado:9274742,beams:1.3,ceil:4996403,win:{x:1.9,y:1.75,w:1.1,h:.88}});e.box(0,2.72,-1.3,i.x*2,.07,.07,3814188);for(let f=0;f<9;f++)e.add(new At(.05,.012,4,8),-3.6+f*.6,2.66,-1.3,Je,0,Math.PI/2);const o=I0(3.7,2.55,14866624,.08);Kt(t,n,{id:"mortuary:curtain",place:n.id,inside:!0,name:$t.curtain,at:[-2.1,1.42,-1.3]},o);const r=.1,s=-2.8;e.box(r,.4,s,1.8,.8,.7,Cn,0,0,0,"stone"),e.box(r,.86,s,2.3,.14,.95,10919050,0,0,0,"stone"),e.add(Yp(),r,.93,s,Ko),e.cyl(r-1.5,.6,s+.6,.04,.12,1.2,3814188,8),Ii(e,r-1.5,1.2,s+.6);const l=[2.4,0,-3.75];e.cyl(l[0],.45,l[2],.16,.24,.9,je,10),Kt(t,n,{id:"mortuary:basin",place:n.id,inside:!0,name:$t.basin,at:l},f=>{f.add(new Tt(.42,.26,.2,20,1,!0),0,1,0,10193514),f.add(new Tt(.26,.26,.02,20),0,.9,0,9075292),f.add(new At(.42,.025,6,20),0,1.1,0,11902584,Math.PI/2),f.add(new Tt(.39,.39,.02,20),0,1.06,0,15912846,0,0,0,"light")});const c=Gn(1,2.3,bs,.22,"shaft");c.position.set(a.x+.1,1.05,-3.2),c.rotation.set(-.55,0,0),t.add(c);const h=Gn(1.2,.9,bs,.3,"patch");h.position.set(2.3,1.12,-3.7),h.rotation.x=-Math.PI/2,t.add(h),Kt(t,n,{id:"mortuary:slate",place:n.id,inside:!0,name:$t.slate,at:[i.x-.06,1.75,1.3],ry:-Math.PI/2},f=>{f.box(0,0,0,1.45,1,.06,6047026),f.box(0,0,.035,1.3,.86,.02,2962740);for(let d=0;d<3;d++)for(let m=0;m<6;m++)f.box(-.42+d*.42+m%2*.03,.32-m*.13,.05,.22+(d+m)%3*.05,.018,.004,14210248);f.box(0,-.53,.07,1.3,.05,.1,6047026),f.box(.3,-.49,.08,.08,.025,.025,15789280)}),e.box(-i.x+.22,1.25,1.2,.42,.06,1.6,7229496);for(const f of[.5,1.9])e.box(-i.x+.22,1.1,f,.36,.25,.05,Q);e.box(-i.x+.24,1.36,1.5,.36,.16,.5,6187120),e.box(-i.x+.24,1.32,.85,.3,.1,.4,8088146),e.box(-i.x+.2,1.4,1.95,.22,.24,.12,3943973),e.box(-i.x+.2,1.4,2.1,.22,.24,.12,3943973),Kt(t,n,{id:"mortuary:tally",place:n.id,inside:!0,name:$t.tally,at:[-i.x+.26,1.29,.5],reach:2.4},f=>{f.box(0,0,0,.36,.03,.26,8084028),f.add(new Tt(.06,.06,.018,14),0,.025,0,9146513),f.add(new At(.018,.006,4,8),.05,.035,0,7041137,Math.PI/2),f.box(.11,.022,.02,.1,.006,.01,11902584,0,.4)}),go(e,-i.x+.45,3.2,1.6,Math.PI/2),e.beam([i.x,2.4,3.6],[i.x-.5,2.4,3.6],.05,3026476),e.cyl(i.x-.5,2.22,3.6,.07,.17,.26,Je,10),e.beam([i.x-.5,2.6,3.6],[i.x-.1,2.9,3.6],.02,11902584);for(let f=0;f<5;f++)e.beam([-2+f*.5,2.92,1.9],[-2+f*.5,2.8,1.9],.006,11902584),e.cyl(-2+f*.5,2.66,1.9,.045,.028,.26,[6121024,7236160,6444591][f%3],6);return cn(e,.6,2.2,3.9),a}function Kp(e,t,n,i){const a=Yt(e,i,{floor:9274742,floorType:"flags",wall:je,wallType:"stone",vault:!0,win:{x:.9,y:1.7,w:.95,h:.76}});e.box(-i.x+.06,1.65,0,.08,1.4,2.6,6047026);for(let o=0;o<4;o++)for(let r=0;r<7;r++){const s=-1.05+r*.35,l=2.15-o*.32;e.box(-i.x+.14,l,s,.08,.03,.03,Je),(o*7+r)%5!==3&&(e.add(new At(.05,.012,4,10),-i.x+.16,l-.06,s,4012597,0,Math.PI/2),e.box(-i.x+.16,l-.18,s,.02,.16,.02,4012597),e.box(-i.x+.16,l-.25,s+.03,.02,.04,.05,4012597))}e.beam([i.x,2.5,-1.4],[i.x-.55,2.5,-1.4],.06,3026476),e.cyl(i.x-.55,2.28,-1.4,.08,.2,.3,Je,12),e.beam([i.x-.55,2.12,-1.4],[i.x-.55,1.1,-1.4],.02,11902584),xn(e,1.4,.6,1.4,.8),e.box(1.3,1.1,.6,.5,.05,.36,7221029),e.box(1.32,1.13,.6,.46,.02,.34,15326400),Ii(e,1.85,1.08,.35),e.cyl(1.4,.3,1.5,.2,.2,.6,Q,8),e.box(-2.4,.4,-2,1.9,.3,.9,Q),e.box(-2.4,.6,-2,1.8,.12,.8,8088146),e.cyl(0,.35,-1,.3,.2,.7,3814188,10),e.cyl(0,.72,-1,.26,.26,.06,16751168,10,0,0),e.box(0,.74,-1,.3,.04,.3,16755021,0,.5,0,"light");for(let o=0;o<3;o++)e.beam([i.x-.3,.05,1.6+o*.3],[i.x-.25,2.4,1.5+o*.3],.05);return e.box(i.x-.3,1.6,1.9,.12,.08,1,Q),a}function $p(e,t,n,i){const a=Yt(e,i,{floor:10123861,floorType:"floor",wall:13350028,dado:je,beams:1.8,posts:2.4,win:{x:-2.6,y:2.1,w:1.25,h:1}});for(const b of[-1,1])e.box(b*(i.x-.03),.8,0,.06,1.6,i.z*2,je,0,0,0,"stone"),e.box(0,.8,b*(i.z-.03),i.x*2,1.6,.06,je,0,0,0,"stone");for(const b of[-1.6,1.6])e.box(b,i.h/2,1.6,.34,i.h,.34,Q);const o=-2.6,r=-1.6;e.cyl(o,.45,r,1.05,1.05,.9,7032631,16),e.cyl(o,.93,r,.95,.95,.08,10195586,16),e.box(o,1.6,r,.12,1.3,.12,Q),e.add(new Tt(.75,.12,.85,4),o,2.5,r,8018494,0,Math.PI/4);for(const b of[-1,1])e.box(o+b*.55,1.9,r,.1,1.9,.1,Q);e.beam([o+.9,.9,r],[o+1.5,.3,r+.4],.16,8018494);for(let b=0;b<7;b++)zo(e,-4.6+b%4*.75,b>3?.62:0,2.6+b%2*.2,1-b%3*.08);e.add(new Pi(.9,.55,12),-.4,.27,3.4,13149284),e.add(new Pi(.6,.4,12),.6,.2,2.6,14138756),e.box(-.5,i.h-.4,-.4,.4,.5,.4,Q),e.beam([-.5,i.h-.6,-.4],[-.5,1.2,-.4],.03,4012597),e.add(new At(.08,.02,4,8),-.5,1.12,-.4,4012597),e.box(.8,2.3,.6,1.4,.06,.06,Q),e.beam([.8,2.3,.6],[.8,i.h-.2,.6],.03,4012597);for(const b of[-1,1])e.beam([.8+b*.65,2.3,.6],[.8+b*.65,1.7,.6],.015,4012597),e.cyl(.8+b*.65,1.68,.6,.22,.15,.08,Je,10);const s=1.6,l=.2;e.box(s,i.h/2,(l-i.z)/2,.14,i.h,i.z+l,7229496),e.box((s+i.x)/2+.7,i.h/2,l,i.x-s-1.4,i.h,.14,7229496),e.box(s+.35,i.h/2,l,.7,i.h,.14,7229496),e.box(s+1.2,i.h-1.2,l,1.1,2.4,.14,7229496);for(let b=-i.z+.6;b<l;b+=.9)e.box(s-.08,i.h/2,b,.05,i.h,.05,Q);const c=4.2,h=2.1,f=-2.6;e.box(i.x-.06,h,f,.1,3.4,1.5,1907223);const d=Gn(1.4,3.2,16766880,.6,"patch");d.position.set(i.x+.9,h,f),d.rotation.y=-Math.PI/2,t.add(d);const m=new gn,g=new Sn(e.mats);g.add(new At(1.45,.11,6,28),0,0,0,7229496,0,Math.PI/2);for(let b=0;b<24;b++){const P=b/24*Math.PI*2;g.box(0,Math.cos(P)*1.6,Math.sin(P)*1.6,.14,.18,.12,Q,P)}for(let b=0;b<4;b++)g.box(0,0,0,.14,2.9,.16,Q,b*Math.PI/4);const v=new Sn(e.mats);for(let b=0;b<16;b++){const P=b/16*Math.PI*2;v.box(0,2.55*Math.cos(P),2.55*Math.sin(P),1,.5,.12,7361080,P),v.beam([0,0,0],[0,2.5*Math.cos(P),2.5*Math.sin(P)],.1)}const p=g.done();m.add(p);const u=v.done();u.position.set(i.x+1.3-c,0,0),m.add(u),m.position.set(c,h,f),p.children[0].onBeforeRender=()=>{m.rotation.x=P0()*.55},t.add(m),e.cyl((c+i.x)/2,h,f,.2,.2,i.x-c+.6,Q,10,Math.PI/2);const w=Gn(4.6,3.4,16764810,.5,"spokes",{angle:()=>m.rotation.x,spokes:16,sun:!0});w.position.set(s+.09,2.3,f+.3),w.rotation.y=Math.PI/2,t.add(w);const x=Gn(2.6,1.6,16764810,.4,"spokes",{angle:()=>m.rotation.x,spokes:16,sun:!0});return x.rotation.x=-Math.PI/2,x.position.set(3,.02,f),t.add(x),e.box(i.x-.35,.5,-4.4,.5,1,.5,Cn,0,0,0,"stone"),e.beam([i.x-.35,.9,-4.4],[i.x-1.3,2,-4.2],.1),e.beam([i.x-1.3,2,-4.2],[i.x-.05,2.6,-4.6],.03,11902584),Kt(t,n,{id:"mill:mark",place:n.id,inside:!0,name:$t.mark,at:[i.x-.05,1.35,-.9],ry:-Math.PI/2},b=>{b.box(0,0,0,.9,.9,.02,10392192),b.add(new At(.3,.025,4,22,Math.PI),.02,.01,.02,15129803,0,0,Math.PI/2),b.add(new At(.3,.025,4,22,Math.PI),-.02,-.03,.02,12563357,0,0,-Math.PI/2);for(let P=0;P<6;P++){const I=P/6*Math.PI*2+.3;b.box(Math.cos(I)*.15+(Math.cos(I)>0?.02:-.02),Math.sin(I)*.15,.02,.3,.02,.01,14208697,0,0,I)}b.box(0,0,.025,.02,.85,.01,4012597,0,0,.08)}),Kt(t,n,{id:"mill:stone",place:n.id,inside:!0,name:$t.stone,at:[i.x-.06,.32,-3.4],ry:-Math.PI/2,reach:2.4},b=>{b.box(0,0,0,.66,.4,.04,1907223),b.box(.02,-.01,.06,.58,.34,.12,11774097,0,.05,.03)}),cn(e,-.2,2.1,4.6),a}function Zp(e,t,n,i){const a=Yt(e,i,{floor:10852996,floorType:"flags",wall:14997693,dado:10128504,beams:2,ceil:5915444,posts:2.8,win:{x:-3.2,y:2.6,w:1.5,h:1.2}});for(let s=-i.x+.5;s<i.x;s+=1)for(let l=-i.z+.5;l<i.z;l+=1)(Math.floor(s+10)+Math.floor(l+10))%2&&e.box(s,.005,l,.98,.012,.98,6248267);const o=4.3,r=3.2;e.box((o+i.x)/2,r,-1.6,i.x-o,.2,i.z*2-3.2,7229496,0,0,0,"wood");for(let s=-i.z+.4;s<2.3;s+=2)e.box(o,r/2,s,.24,r,.24,Q);e.box(o,r+.95,-1.6,.1,.1,i.z*2-3.2,Q);for(let s=-i.z+.4;s<2.3;s+=.3)e.box(o,r+.5,s,.06,.8,.06,It);for(let s=0;s<9;s++)e.box(3.7,.18+s*.36,4.7-s*.28,1,.1,.3,8018494);e.beam([3.2,1,4.9],[3.2,4.2,2.3],.08);for(const[s,l]of[[-4.2,10699050],[-1.8,3104614],[.6,12884562]])e.box(o-.05,r-.8,s,.03,1.4,.8,l);xn(e,5.6,-3.4,1.5,.8),e.box(5.5,1.1,-3.4,.45,.04,.6,15326400),e.cyl(5.9,1.12,-3.7,.05,.06,.1,2236962,8),Ii(e,6.1,1.08,-3.1),e.box(4.7,.48,-3.4,.45,.08,.45,8018494),e.box(4.5,.85,-3.4,.06,.8,.45,8018494),Kt(t,n,{id:"hall:counter",place:n.id,inside:!0,name:$t.counter,at:[-1.6,0,-1.3]},s=>{s.box(0,.55,0,6,1.1,.55,7229496),s.box(0,1.14,0,6.3,.08,.8,8675391);for(let l=0;l<8;l++)s.box(-2.6+l*.74,.55,.29,.5,.8,.03,5914672);s.cyl(1.9,1.27,0,.04,.12,.16,Je,10),s.box(-.6,1.21,-.05,.6,.06,.42,3428428),s.box(-.6,1.25,-.05,.56,.02,.4,15326400),s.beam([.3,1.2,.1],[.45,1.5,.2],.015,15721676)}),e.box(-1,.6,-2.3,.4,.08,.4,8018494);for(let s=0;s<4;s++)e.box(-3.4+s*.85,1.2,-i.z+.25,.8,2.4,.4,5914672);new gn,Kt(t,n,{id:"hall:shelf",place:n.id,inside:!0,name:$t.shelf,at:[-i.x+.28,0,1.5],ry:Math.PI/2},s=>Zo(s,0,0,2.6,2.4,4)),e.box(-4.4,.5,i.z-.6,1.8,1,.55,8018494),e.box(-4.4,1.03,i.z-.6,2,.06,.7,8675391);for(let s=0;s<3;s++)e.add(new Tt(.16,.1,.09,12),-5+s*.5,1.1,i.z-.65,10189394);e.add(new Kn(.2,1).scale(1.3,.7,1),-3.6,1.15,i.z-.6,11633737),e.cyl(-4.4,2.4,i.z-.07,.42,.42,.06,12884562,16,0,Math.PI/2),e.cyl(-4.4,2.4,i.z-.1,.24,.16,.06,3104614,12,0,Math.PI/2);for(const s of[1.4,2.8])go(e,-1.2,s,3.4);e.add(new At(.8,.04,6,20),0,i.h-1.6,.8,4012597,Math.PI/2);for(let s=0;s<6;s++)Ii(e,Math.cos(s)*.8,i.h-1.6,.8+Math.sin(s)*.8);return e.beam([0,i.h-1.6,.8],[0,i.h,.8],.03,4012597),e.cyl(-1.6,3.6,-i.z+.06,.62,.62,.08,12884562,18,0,Math.PI/2),e.cyl(-1.6,3.6,-i.z+.1,.36,.36,.06,10699050,18,0,Math.PI/2),a}function Ts(e,t,n){const i=-n.x,a=-3.4,o=(i+a)/2;xn(e,o,t,a-i-.5,.8);for(const l of[-1,1])e.box(o,.48,t+l*.95,a-i,.08,.45,7229496),e.box(o,.9,t+l*1.3,a-i,1.8,.1,5914672),e.box(o,1.82,t+l*1.3,a-i+.1,.08,.16,Q);e.box(a,2.3,t,.05,.05,2.7,3814188);const r=new Xt(1.1,1.9,6,1),s=r.getAttribute("position");for(let l=0;l<s.count;l++)s.setZ(l,Math.sin(s.getX(l)*9)*.05);r.computeVertexNormals(),e.add(r,a,1.35,t-.85,8141355,0,Math.PI/2,0),Ii(e,o,1.08,t)}function jp(e,t,n,i){const a=Yt(e,i,{floor:10123861,floorType:"floor",wall:14204562,beams:1.2,ceil:4864044,posts:2.2,win:{x:-1.2,y:1.8,w:1.25,h:1}});Ts(e,-3,i),Ts(e,2.9,i),xn(e,1,-1.2,1.5,1.1),Kt(t,n,{id:"inn:stones",place:n.id,inside:!0,name:$t.stones,at:[1,1.1,-1.2]},l=>l.box(0,0,0,.8,.03,.8,3878178));for(let l=0;l<5;l++)e.box(1,1.12,-1.52+l*.16,.66,.006,.012,14272416),e.box(.68+l*.16,1.12,-1.2,.012,.006,.66,14272416);for(let l=0;l<9;l++)e.add(new zt(.045,8,5).scale(1,.5,1),.68+l%5*.16,1.13,-1.52+Math.floor(l*1.7)%5*.16,l%2?1907481:15261900);for(const[l,c]of[[1,0],[1,-2.4],[-.3,-1.2],[2.3,-1.2]])e.cyl(l,.3,c,.2,.18,.6,7229496,8);e.box(i.x-.35,1,-2.2,.7,2,2,je,0,0,0,"stone"),e.box(i.x-.3,.55,-2.2,.62,.9,1.2,1906452),e.box(i.x-.45,.25,-2.2,.4,.22,.9,16747066,0,0,0,"light"),e.box(i.x-.4,2.1,-2.2,.9,.12,2.2,Q),e.box(i.x-.35,2.8,-2.2,.6,1.4,1.2,je,0,0,0,"stone");const o=Gn(1.6,1.2,16751178,.25,"patch");o.rotation.x=-Math.PI/2,o.position.set(i.x-1,.02,-2.2),t.add(o),e.box(i.x-1.2,.55,2.4,.6,1.1,2.6,7229496),e.box(i.x-1.2,1.12,2.4,.8,.06,2.8,8675391);for(let l=0;l<3;l++)nn(e,i.x-.45,1.4+l*.95);for(let l=0;l<6;l++)e.box(i.x-.06,2.2,1.2+l*.4,.1,.03,.03,4012597),e.cyl(i.x-.16,2.05,1.2+l*.4,.07,.06,.16,9071174,8);const r=3.9;e.box(r,1.15,-i.z+.06,1.1,2.2,.08,4862756),e.box(r,2.35,-i.z+.07,1.4,.18,.14,Q);for(const l of[-1,1])e.box(r+l*.62,1.2,-i.z+.07,.14,2.4,.14,Q);e.box(r,.025,-i.z+.06,1.05,.035,.09,16760944,0,0,0,"light");const s=Gn(1.4,1.1,16756832,.35,"patch");s.rotation.x=-Math.PI/2,s.position.set(r,.015,-i.z+.5),t.add(s),Kt(t,n,{id:"inn:board",place:n.id,inside:!0,name:$t.estates,at:[-2.4,1.75,i.z-.08],ry:Math.PI},R0),cn(e,-1.6,2.75,-2.2),cn(e,-4.6,2.7,0);for(let l=0;l<8;l++)e.box(2+l*.01,.18+l*.4,4.2-l*.02,1.1,.1,.4,8018494,0,0,0);return a}function Qp(e,t){const n=t.group,i=v0(e.id),a=Jp[e.id];if(!a)return null;const o=a(t,n,e,i);if(o){const r=new pt(new Xt(o.w,o.h),new ro({visible:!1}));Kt(n,e,{id:"room:window",place:e.id,inside:!0,name:$t.window,at:[o.x,o.y,(o.z??-i.z)+.14]},r)}return o}const Jp={mortuary:qp,mill:$p,hall:Zp,inn:jp,keeper:Kp,...Xp};function e1(e,t,n){Tp(e,t)||Rp(e,t,n)}const As=[16765066,16760184,16172158,16769188,15771752];function ys(e,t,n,i){const a=Math.abs(t)>43;e.cyl(t,i*.34,n,.08,i*.046,i*.68,6705986,7);for(let o=0;o<(a?5:12);o++){const r=o*2.39,s=i*(.12+re()*.23),l=t+Math.cos(r)*s,c=n+Math.sin(r)*s,h=i*(.57+re()*.35);e.beam([t,i*.36,n],[l,h,c],a?.09:.12,6705986);for(let f=0;f<(a?3:7);f++){const d=i*(.3+re()*.23);e.add(new Xt(d,d),l+(re()-.5)*.8,h+i*.035+(re()-.5)*.7,c+(re()-.5)*.8,As[Math.floor(re()*As.length)],(re()-.5)*1.8,re()*Math.PI,(re()-.5)*.7,"foliage")}}}function t1(e,t,n){const i=new ro({map:T0(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),a=Ka(On.map(o=>{const r=new Xt(19,22);return r.rotateX(-Math.PI/2),r.translate(o.x+.6,.029,o.z+1),r}));t.add(new pt(a,i));for(const o of On)e1(e,o,t);for(let o=0;o<16;o++){const r=o%2?-1:1,s=r*(71+o*5%7),l=-80+Math.floor(o/2)*19+o*7%5;Cp(e,s,l,-r,o)}for(let o=0;o<15;o++){const r=-87+o*12;e.box(r,3,-90,12,6,2.5,ln);for(let s=0;s<5;s++)e.box(r-5+s*2.4,6.45,-90,1.3,1,2.6,ln)}vp(e,t),_p(t),Ap(t);for(const o of[-3,44,-58]){for(let r=0;r<22;r++)e.box(-41+r*.55,.26+Math.sin(r/21*Math.PI)*.32,o,.54,.33,5.2,8547148);for(const r of[-1,1]){e.beam([-41,1.3,o+r*2.4],[-29,1.3,o+r*2.4],.15);for(let s=0;s<5;s++)e.box(-41+s*3,.84,o+r*2.4,.18,1.6,.18,Q)}}for(let o=0;o<6;o++){const r=o<3?-8:7,s=-12+o%3*10;e.box(r,.86,s,3.8,.18,2,8873536);for(const l of[-1,1])for(const c of[-1,1])e.box(r+l*1.82,1.55,s+c*.88,.12,3,.12,Q);for(let l=0;l<7;l++)e.box(r-1.72+l*.57,3.1,s,.59,.09,2.8,l%2?11969665:[7889747,9525824,6519665][o%3],.09);for(let l=0;l<8;l++)e.cyl(r-1.45+l*.42,1.12,s,.13,.17,.28,[10714675,9922114,8210488][l%3],8)}for(let o=0;o<12;o++){const r=-68+o*11,s=o%2?6.2:-6.2;e.beam([s,0,r],[s,4.2,r],.17),e.beam([s,4,r],[s+.8,4,r],.14),cn(e,s+.7,3.5,r)}for(let o=0;o<100;o++){const r=(re()>.5?1:-1)*(55+re()*45),s=-93+re()*168;ys(e,r,s,3+re()*4)}for(let o=0;o<23;o++){const r=-31+re()*11,s=-82+re()*11;e.box(r,.53,s,.48,.97,.22,ln,0,re()*.4),e.cyl(r,1.04,s,.25,.25,.22,ln,8,Math.PI/2,Math.PI/2)}for(const[o,r,s]of[[-5.8,58,5.1],[9,52,6],[-8,31,5.8],[11,8,4.7],[-19,-10,6],[9,-44,5.3],[-34,-70,5.7],[29,60,4.8],[-18,56,4.3]])ys(e,o,r,s);for(let o=0;o<165;o++){const r=re()*55-22,s=re()*135-69;Math.abs(r)<4&&re()>.22||e.add(new Yo(.039+re()*.061,5),r,.022,s,[12618827,8546621,11497529][o%3],-Math.PI/2,0,re()*6)}for(const o of[54,33,-26]){xn(e,-5.3,o,1.85,.86);for(let s=0;s<3;s++)e.cyl(-5.3-.6+s*.49,1.21,o,.17,.22,.35,9989189,10);nn(e,-5.3+1.5,o+.4),e.box(-5.3,.26,o+1.8,2.4,.51,.46,It)}}function n1(e,t){const n=new Sn(t);rc();const i=Qp(e,n);return i?{k:n,win:{...i,z:-v0(e.id).z+.015}}:{k:i1(e,n),win:{x:0,y:2.4,w:2.05,h:1.88,z:-4.731}}}function i1(e,t){for(let a=0;a<15;a++)t.box(-4.75+a*.68,-.08,0,.66,.15,10,9005643);for(const a of[-1,1]){t.box(a*5,2.2,0,.25,4.4,10,e.colour),t.box(0,2.2,a*5,10,4.4,.25,e.colour);for(let o=-4;o<=4;o+=2)t.box(a*4.82,2.2,o,.24,4.4,.18,It),t.box(o,2.2,a*4.82,.18,4.4,.24,It)}t.box(0,4.48,0,10,.2,10,Q);for(let a=-4;a<=4;a+=2)t.box(a,4.25,0,.27,.31,10,Q);xn(t,0,-2.6,3.5,1.4),xn(t,2.9,.8,1.7,.8),t.box(0,2.4,-4.8,2.2,2,.1,12433056,0,0,0,"light");for(const a of[-1,0,1])t.box(a,2.4,-4.7,.12,2.1,.12,It);if(t.box(0,2.4,-4.69,2.15,.12,.1,It),t.box(-3.1,.55,-1,1.7,.16,.58,It),t.box(-3.1,.27,-1,.85,.53,.35,Q),cn(t,-1.5,1.55,-2.7),nn(t,3.8,3.5),nn(t,3.8,2.4),t.box(0,1.43,4.78,1.65,2.8,.17,It),e.kind==="cloth"||e.kind==="bath")t.box(-2.6,1.77,-2.8,.075,2.85,3.1,11971208),t.cyl(.55,1.2,-2.65,.43,.26,.23,10853497,14);else if(["desk","keys","weights"].includes(e.kind)){for(let a=0;a<6;a++)t.box(-.8+a*.27,1.12+a%2*.04,-2.6,.54,.065,.72,a%2?13943190:9136709,0,a*.16);t.cyl(.96,1.23,-2.8,.12,.15,.3,4341297,9)}else if(e.kind==="wheel"||e.kind==="barrels")for(let a=0;a<4;a++)nn(t,-3.9,-3+a*1.3),t.cyl(.6,1.16,-2.5,.4,.4,.12,ln,16);else for(let a=0;a<9;a++){const o=.22+a%3*.1;t.cyl(-1.25+a*.31,1.1+o/2,-2.55,.105,.17,o,[8413499,10252360,5467746][a%3],9)}if(e.kind==="oven"){t.add(new zt(1.15,14,9,0,Math.PI*2,0,Math.PI/2),-2.55,1.08,-3.3,9859405),t.box(-2.55,.61,-3.3,2.45,1.2,2.3,ln),t.box(-2.55,.89,-2.14,.95,.61,.09,5849906);for(let a=0;a<4;a++){const o=new Kn(.26,1);o.scale(1.19,.71,.9),t.add(o,-.9+a*.63,1.25,-2.5,11633737)}}if(e.kind==="bell"){t.cyl(-2.8,2.23,-2,.2,.65,.75,9797967,14),t.box(-2.8,2.85,-2,2.1,.2,.24,Q);for(const a of[-1,1])t.box(-2.8+a*.86,1.36,-2,.2,2.72,.2,Q);t.cyl(-1.6,2.1,-2,.03,.03,2.35,9335117,7)}if(e.kind==="jars")for(let a=0;a<3;a++){t.box(3.9,1.3+a*.76,-2,1.4,.12,4.1,Q);for(let o=0;o<6;o++)t.cyl(3.73,1.59+a*.76,-3.45+o*.54,.125,.195,.45,[7831126,9926468,7693133][(o+a)%3],10),t.cyl(3.73,1.84+a*.76,-3.45+o*.54,.1,.11,.08,11639918,8)}if(e.kind==="bath"&&(t.cyl(-2.7,.58,1.2,1.08,.88,1.12,9005643,16),t.cyl(-2.7,1.15,1.2,.95,.95,.02,6850430,16),t.box(-1.2,1.2,1.1,.09,2.4,3.6,12825751)),e.kind==="weights"){t.box(0,1.94,-2.6,.1,1.64,.1,Je),t.box(0,2.65,-2.6,2.05,.07,.07,Je);for(const a of[-1,1])t.beam([a*.94,2.65,-2.6],[a*.94-.29,1.82,-2.6],.027,Je),t.beam([a*.94,2.65,-2.6],[a*.94+.29,1.82,-2.6],.027,Je),t.cyl(a*.94,1.8,-2.6,.33,.13,.09,Je,12)}if(e.kind==="keys")for(let a=0;a<7;a++){const o=new At(.09,.025,5,10);t.add(o,-1.7+a*.44,2.05,-4.76,Je),t.box(-1.7+a*.44,1.88,-4.74,.043,.19,.035,Je),t.box(-1.66+a*.44,1.8,-4.74,.1,.04,.034,Je)}if(e.id==="weaver"){t.box(-2.6,1.24,-1.6,2.45,.12,2.4,Q);for(let a=0;a<20;a++)t.beam([-3.65+a*.11,1.39,-.52],[-3.65+a*.11,2.43,-2.65],.03,a%3?7506567:11770486);t.box(-2.6,2.48,-2.65,2.65,.17,.18,It)}if(e.id==="carver"||e.id==="cooper"){for(let a=0;a<6;a++)t.box(-3.3,1.26,-3.55+a*.27,.17,2.7,.13,9005643,.08,a*.09,.24);for(let a=0;a<4;a++)t.box(-.92+a*.36,1.18,-2.7,.075,.09,.65,8225137)}if((e.id==="lodgings"||e.id==="widow"||e.id==="inn")&&(t.box(-3,.5,1.5,1.64,.8,2.93,Q),t.box(-3,1,1.5,1.6,.25,2.82,11509375),t.box(-3,1.15,2.45,1.45,.21,.56,12958884),t.box(-3,1.16,.93,1.65,.12,1.67,7759962)),e.id==="mortuary"){t.box(.3,.85,-.2,1.1,.15,2.6,Q);const a=new zt(1,14,9);a.scale(.45,.27,1.15),t.add(a,.3,1,-.2,12630173)}return t}const o1=Tn;function Rs(e){return sc(e.id)}const sn=Math.PI/180,Cs=(e,t)=>.55*Math.sin(e*.11*sn*57+t)+.3*Math.sin(e*.27*sn*57+t*2.3)+.15*Math.sin(e*.61*sn*57+t*4.1);function ga(e){const[t,n]=e.span??[-180,180],i=e.start??0,a=[],o=[],r=[],s=e.lonSeg+1,l=e.repeat??4;for(let h=0;h<=e.rows;h++){const f=h/e.rows;for(let d=0;d<s;d++){const m=t+(n-t)*d/e.lonSeg,g=e.edge(m),v=i+(g-i)*f,p=e.radius(m,v),u=v*sn,w=m*sn;a.push(e.centre.x+Math.sin(u)*Math.sin(w)*p*e.size.x,e.centre.y+Math.cos(u)*p*e.size.y,e.centre.z+Math.sin(u)*Math.cos(w)*p*e.size.z),o.push(d/e.lonSeg*l*((n-t)/360),1-v/g)}}for(let h=0;h<e.rows;h++)for(let f=0;f<e.lonSeg;f++){const d=h*s+f,m=d+s;r.push(d,m,d+1,d+1,m,m+1)}const c=new Bt;return c.setAttribute("position",new lt(a,3)),c.setAttribute("uv",new lt(o,2)),c.setIndex(r),c.computeVertexNormals(),c}function a1(e,t,n){const i=n.fine?1:.4;return{edge:r=>{const s=Math.abs(r),l=n.fringe?66:e==="short"||e==="crop"?54:58,c=e==="crop"||n.close?80:n.curly?92:86,h=e==="crop"?104:e==="short"?112:n.long?128:n.close?118:n.curly?114:118,f=n.close?8:n.curly?12:n.long?16:2;let d=s<40?l+(c-l)*pi((s-18)/22):s<100?c+f*pi((s-60)/40):c+f+(h-c-f)*pi((s-100)/60);return d+=i*(s<30?2:5)*Cs(r*3.1,t),n.curly&&(d+=i*5*Math.abs(Math.sin(r*6*sn+t))),d},radius:(r,s)=>{const l=Math.max(0,-Math.cos(r*sn)),c=Math.abs(Math.sin(r*sn)),h=1-pi((s-20)/70),f=(e==="crop"?1.035:1.05)+.05*h+.075*l*Math.sin(s*sn)-.025*c*pi((s-55)/30)*(1-l);if(!n.curly)return f+.006*Cs(r*5+s*3,t);const d=Math.abs(Math.sin(r*7*sn+t)*Math.sin(s*9*sn+t*.7));return f+.03+.03*c+.07*d*(.6+.4*pi((s-40)/50))+.02*pi((s-60)/40)}}}function pi(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function r1(e,t){const n=new zt(1,e,t),i=n.getAttribute("uv");for(let a=0;a<i.count;a++)i.setY(a,.35+.5*i.getY(a));return n}function Ps(e,t,n,i,a){const o=[],r=new si,s=new Ne(0,1,0),l=new lc(e,n,t);for(let g=0;g<i;g++){const v=(g+.5)/i,p=l.getPoint(v),u=l.getTangent(v).normalize(),w=a*(1-.45*v),x=l.getLength()/i*.78,b=g%2?1:-1,P=r1(5,4);P.scale(w*.9,x,w*.75),P.rotateZ(b*.45),r.setFromUnitVectors(s,u),P.applyQuaternion(r);const I=new Ne().crossVectors(u,new Ne(0,0,1)).normalize();P.translate(p.x+I.x*b*w*.25,p.y+I.y*b*w*.25,p.z),o.push(P)}const c=l.getPoint(1),h=l.getTangent(1).normalize();r.setFromUnitVectors(s,h);const f=new Tt(a*.5,a*.5,a*.5,6,1,!0);f.applyQuaternion(r),f.translate(c.x,c.y,c.z);const d=new Pi(a*.55,a*2.2,6,1,!0);d.rotateX(Math.PI),d.applyQuaternion(r),d.translate(c.x+h.x*a,c.y+h.y*a,c.z+h.z*a);const m=d.getAttribute("uv");for(let g=0;g<m.count;g++)m.setY(g,.1+.6*m.getY(g));return o.push(d),{pieces:o,tie:f}}function s1(e,t,n,i){const a=new At(t,t*.55,n?5:3,n?11:6),o=a.getAttribute("uv");for(let f=0;f<o.count;f++)o.setXY(f,o.getY(f),.2+.6*o.getX(f));const r=a.getAttribute("position"),s=new Ne;for(let f=0;f<r.count;f++){s.fromBufferAttribute(r,f);const d=Math.atan2(s.y,s.x);r.setZ(f,s.z+t*.18*Math.sin(d*2))}a.computeVertexNormals();const l=new zt(t*.7,n?6:4,3,0,Math.PI*2,0,Math.PI/2),c=l.getAttribute("uv");for(let f=0;f<c.count;f++)c.setY(f,.3+.5*c.getY(f));l.rotateX(Math.PI/2);const h=new Dt().compose(e,new si().setFromEuler(i),new Ne(1,1,1));return a.applyMatrix4(h),l.applyMatrix4(h),[a,l]}function l1(e,t,n,i,a){const o=[],r=[],s=[],l=a?4:2,c=a?3:1;for(let f=0;f<=c;f++){const d=f/c;for(let m=0;m<=l;m++){const g=m/l,v=n*(62+34*g),p=70+d*i,u=1.07+.03*Math.sin(g*Math.PI)-.02*d,w=p*sn,x=v*sn;o.push(e.x+Math.sin(w)*Math.sin(x)*u*t.x,e.y+Math.cos(w)*u*t.y,e.z+Math.sin(w)*Math.cos(x)*u*t.z),r.push(g,.75-.75*d)}}for(let f=0;f<c;f++)for(let d=0;d<l;d++){const m=f*(l+1)+d,g=m+l+1;n>0?s.push(m,g,m+1,m+1,g,g+1):s.push(m,m+1,g,m+1,g+1,g)}const h=new Bt;return h.setAttribute("position",new lt(o,3)),h.setAttribute("uv",new lt(r,2)),h.setIndex(s),h.computeVertexNormals(),h}const Is=new Map,Zn=(e,t,n=1)=>{const i=a=>Math.max(0,Math.min(255,Math.round(a*t)));return`rgba(${i(e>>16&255)},${i(e>>8&255)},${i(e&255)},${n})`};function c1(e,t,n){const i=e+":"+t+":"+n%5,a=Is.get(i);if(a)return a;const o=128,r=128,s=document.createElement("canvas");s.width=o,s.height=r;const l=s.getContext("2d");let c=n*9301+49297;const h=()=>(c=(c*9301+49297)%233280)/233280,f=(e>>16&255)>180&&(e>>8&255)>170,d=l.createLinearGradient(0,0,0,r);if(d.addColorStop(0,Zn(e,.7)),d.addColorStop(.2,Zn(e,.92)),d.addColorStop(.7,Zn(e,.9)),d.addColorStop(.84,Zn(e,.78)),d.addColorStop(.86,Zn(e,.78,0)),l.fillStyle=d,l.fillRect(0,0,o,r),l.lineCap="round",t){for(let g=0;g<340;g++){const v=h()*o,p=h()*r*.9,u=2+3.5*h(),w=.7+.5*h();l.strokeStyle=Zn(e,w,.75),l.lineWidth=1+1.2*h(),l.beginPath(),l.arc(v,p,u,h()*6,h()*6+3.6),l.stroke()}for(let g=0;g<o;g+=7)l.fillStyle=Zn(e,.85+.2*h()),l.beginPath(),l.arc(g+3,r*(.84+.06*h()),3.5+2*h(),0,Math.PI*2),l.fill()}else for(let g=0;g<260;g++){const v=h()*o,p=r*(.84+.15*h()),u=.5+.5*Math.sin(v/o*Math.PI*6+n),w=.78+.22*h()+(f?.12:.28)*u*h(),x=(h()-.5)*6;if(l.strokeStyle=Zn(e,w,.55+.35*h()),l.lineWidth=.8+1.4*h(),l.beginPath(),l.moveTo(v,0),l.quadraticCurveTo(v+x,p*.5,v+x*.4,p),l.stroke(),v<4||v>o-4){const b=v<4?o:-o;l.beginPath(),l.moveTo(v+b,0),l.quadraticCurveTo(v+b+x,p*.5,v+b+x*.4,p),l.stroke()}}const m=new ci(s);return m.wrapS=Pn,m.wrapT=Wa,m.colorSpace=_n,m.anisotropy=4,Is.set(i,m),m}function f1(e,t,n,i){const a=[],o=[],r=[],s=i?8:4,l=i?3:1,c=s+1;for(let f=0;f<=l;f++){const d=f/l;for(let m=0;m<c;m++){const g=105+150*m/s,v=g*sn,p=(n(g)-10)*sn,u=1.1,w=Math.sin(p)*Math.sin(v)*u*t.x,x=Math.cos(p)*u*t.y,b=Math.sin(p)*Math.cos(v)*u*t.z,P=1+.35*d,I=f===l?.025*Math.sin(g*.9):0;a.push(e.x+w*P,e.y+x-(.27+I)*d,e.z+b*P-.02*d),o.push(m/s*1.7,.55-.5*d)}}for(let f=0;f<l;f++)for(let d=0;d<s;d++){const m=f*c+d,g=m+c;r.push(m,m+1,g,m+1,g+1,g)}const h=new Bt;return h.setAttribute("position",new lt(a,3)),h.setAttribute("uv",new lt(o,2)),h.setIndex(r),h.computeVertexNormals(),h}const wt=(e,t,n)=>{const i=(o,r)=>o>>r&255,a=o=>Math.round(i(e,o)*(1-n)+i(t,o)*n);return a(16)<<16|a(8)<<8|a(0)},U0={river:1521728,slate:4354155,tile:11289898,ochre:14915142,flame:16110228},Un=6181446,{river:mi,slate:$i,tile:jn,ochre:Li,flame:gi}=U0,yn={river:wt(mi,Un,.15),ink:wt(mi,Un,.5),charcoal:wt(mi,3025704,.6),slate:wt($i,Un,.15),sage:wt($i,gi,.33),teal:wt($i,mi,.45),moss:wt(wt($i,Li,.42),Un,.35),tile:wt(jn,Un,.12),brick:wt(jn,Un,.38),madder:wt(jn,mi,.28),wine:wt(jn,mi,.52),rust:wt(jn,Li,.38),ochre:wt(Li,Un,.22),mustard:wt(Li,Un,.42),amber:wt(Li,jn,.25),flame:wt(gi,Li,.18),linen:wt(gi,12168600,.48),oat:wt(gi,$i,.28),peach:wt(gi,jn,.32),umber:wt(Un,jn,.22),dun:wt(Un,gi,.38),ash:wt(mi,gi,.42),leather:7031346},B=yn,nt=[14857623,14132099,13012331,11893337,15319971,10907470],it={black:2827553,brown:5126699,chestnut:7226409,blond:13212242,red:11686698,grey:10130827,white:14472907,ashen:8221800},un={brown:4863014,grey:6122094,blue:5205894,green:5991237},ot=e=>({gap:18,eye:1,brow:0,browW:1,lines:.1,freckles:0,beard:"none",cheeks:.25,mouth:1,smile:0,iris:un.brown,round:0,...e}),at=e=>({tall:1,wide:1,stoop:0,...e}),Us=[at({body:{mass:.3},sex:"f",age:2,skin:nt[1],hair:it.brown,hairStyle:"short",headwear:"coif",hat:B.linen,garment:"dress",main:B.brick,second:B.linen,legs:B.brick,prop:"linen",work:"fold",tall:1.02,face:ot({gap:17,brow:-.35,browW:1.1,lines:.65,cheeks:.15,mouth:.9,smile:-.3,iris:un.grey})}),at({apron:B.dun,body:{mass:.7,belly:.5},sex:"f",age:2,skin:nt[1],hair:it.grey,hairStyle:"braid",headwear:"kerchief",hat:B.charcoal,garment:"dress",main:B.umber,second:B.leather,sleeve:B.linen,rolled:!0,legs:B.umber,dust:!0,prop:"sack",work:"scoop",wide:1.12,face:ot({gap:19,brow:-.1,browW:1.2,lines:.55,cheeks:.35,smile:.2,round:.4,iris:un.grey})}),at({body:{mass:0},sex:"m",age:0,skin:nt[0],hair:it.blond,hairStyle:"curly",headwear:"bare",hat:B.madder,garment:"cloak",main:B.madder,second:B.leather,under:B.umber,cowl:!0,legs:B.ink,prop:"ledger",cuffs:!0,work:"write",tall:1.04,wide:.94,face:ot({gap:17,brow:.35,lines:.05,beard:"stubble",cheeks:.2,mouth:.9,smile:-.15,iris:un.blue})}),at({skirt:B.teal,body:{mass:1.5,belly:1,bust:.9},sex:"f",age:3,skin:nt[4],hair:it.white,hairStyle:"curly",headwear:"kerchief",hat:wt(U0.ochre,8018464,.48),garment:"dress",main:B.umber,second:B.linen,apron:B.linen,legs:B.umber,prop:"jug",work:"wipe",rolled:!0,puff:!0,undersleeve:B.linen,neckline:B.linen,petticoat:B.mustard,bow:!0,pouch:yn.leather,headScale:1.13,neckDrop:.03,hem:.19,tall:.9,wide:1.18,face:ot({gap:19,eye:.85,brow:.2,lines:.6,cheeks:.85,mouth:1.1,smile:.8,round:1})}),at({body:{mass:.1},sex:"m",age:3,skin:nt[2],hair:it.white,hairStyle:"short",headwear:"hood",hat:B.moss,garment:"coat",main:B.moss,second:B.umber,legs:B.umber,prop:"lantern",work:"lamp",tall:.98,wide:.92,stoop:.6,face:ot({gap:18,eye:.9,brow:.25,lines:.95,beard:"full",cheeks:.3,smile:.35,iris:un.grey})}),at({body:{mass:.15},sex:"f",age:0,skin:nt[4],hair:it.red,hairStyle:"curly",headwear:"bare",hat:B.teal,garment:"cloak",main:B.teal,second:B.leather,under:B.oat,short:!0,cowl:!0,legs:B.umber,prop:"satchel",rolled:!0,undersleeve:B.linen,wraps:B.oat,cuffs:!0,work:"carry",face:ot({gap:18,brow:.1,lines:0,freckles:1,cheeks:.35,smile:.7,iris:un.green})}),at({body:{mass:.25},sex:"f",age:1,skin:nt[0],hair:it.chestnut,hairStyle:"bun",headwear:"cap",hat:B.linen,garment:"dress",main:B.sage,second:B.leather,apron:B.linen,legs:B.sage,prop:"mortar",work:"grind",tall:1.03,wide:.92,face:ot({gap:16,eye:1.05,brow:.05,lines:.15,cheeks:.15,mouth:.85,iris:un.green})}),at({body:{mass:.3},sex:"f",age:1,skin:nt[2],hair:it.brown,hairStyle:"long",headwear:"kerchief",hat:B.peach,garment:"dress",main:B.slate,second:B.leather,apron:B.oat,rolled:!0,legs:B.slate,prop:"bucket",work:"scrub",wide:1.06,face:ot({gap:19,brow:.1,lines:.2,cheeks:.55,smile:.3,round:.3})}),at({body:{mass:1.1,belly:.6,shoulders:1.18},sex:"m",age:2,skin:nt[3],hair:it.brown,hairStyle:"short",headwear:"cap",hat:B.umber,garment:"tunic",main:B.brick,second:B.leather,apron:B.leather,rolled:!0,legs:B.umber,prop:"hoop",undersleeve:B.linen,breeches:!0,wraps:B.linen,work:"hammer",tall:.97,wide:1.18,face:ot({gap:19,brow:-.2,browW:1.4,lines:.5,beard:"moustache",cheeks:.4,mouth:1.1,round:.3})}),at({body:{mass:.4},sex:"f",age:1,skin:nt[1],hair:it.chestnut,hairStyle:"bun",headwear:"kerchief",hat:B.linen,garment:"dress",main:B.amber,second:B.leather,apron:B.linen,rolled:!0,legs:B.amber,dust:!0,prop:"peel",work:"peel",wide:1.08,face:ot({gap:18,brow:.15,lines:.2,cheeks:.6,smile:.4,round:.4})}),at({body:{mass:.05},sex:"f",age:0,skin:nt[0],hair:it.brown,hairStyle:"braid",braidBack:!0,headwear:"kerchief",hat:B.linen,garment:"dress",main:B.river,second:B.leather,apron:B.sage,legs:B.river,prop:"shuttle",rolled:!0,undersleeve:B.linen,neckline:B.linen,lacing:B.leather,bow:!0,pouch:B.leather,work:"weave",tall:.98,wide:.9,face:ot({gap:17,eye:1.1,brow:.2,lines:0,cheeks:.3,mouth:.85,iris:un.blue})}),at({body:{mass:.9,belly:.7},sex:"m",age:2,skin:nt[2],hair:it.brown,hairStyle:"short",headwear:"cap",hat:B.charcoal,garment:"coat",main:B.umber,second:B.leather,legs:B.ink,prop:"loaves",work:"give",tall:1.04,wide:1.06,face:ot({gap:18,brow:-.05,lines:.4,beard:"full",cheeks:.25})}),at({body:{mass:-.25},sex:"m",age:1,skin:nt[4],hair:it.black,hairStyle:"short",headwear:"cap",hat:B.ink,garment:"coat",main:B.charcoal,second:B.ink,legs:B.ink,prop:"board",work:"write",tall:1.05,wide:.86,face:ot({gap:16,eye:.9,brow:.3,lines:.2,cheeks:.1,mouth:.8,smile:.1,iris:un.grey})}),at({body:{mass:.5},sex:"f",age:2,skin:nt[3],hair:it.black,hairStyle:"bun",headwear:"coif",hat:B.oat,garment:"coat",main:B.slate,second:B.ochre,legs:B.ink,prop:"scales",work:"weigh",tall:1.02,face:ot({gap:17,brow:-.25,lines:.4,cheeks:.2,mouth:.9,smile:-.1})}),at({body:{mass:.35},sex:"f",age:2,skin:nt[0],hair:it.ashen,hairStyle:"bun",headwear:"kerchief",hat:B.sage,garment:"cloak",main:B.wine,under:B.teal,second:B.leather,apron:B.oat,legs:B.wine,prop:"tape",sleeve:B.linen,neckline:B.linen,lacing:B.leather,petticoat:B.mustard,work:"sew",tall:.96,wide:.95,face:ot({gap:17,eye:.95,brow:.3,lines:.5,cheeks:.3,smile:.15,iris:un.blue})}),at({body:{mass:.7,shoulders:1.12},sex:"m",age:2,skin:nt[3],hair:it.ashen,hairStyle:"long",headwear:"cap",hat:B.ink,garment:"tunic",main:B.river,second:B.leather,legs:B.umber,rolled:!0,prop:"pole",work:"pole",tall:1.06,wide:1.05,face:ot({gap:19,brow:-.1,browW:1.3,lines:.6,beard:"full",cheeks:.45})}),at({body:{mass:.9,shoulders:1.16,belly:.4},sex:"m",age:1,skin:nt[2],hair:it.chestnut,hairStyle:"crop",headwear:"bare",hat:B.ochre,garment:"tunic",main:B.ochre,second:B.leather,apron:B.leather,rolled:!0,legs:B.umber,prop:"saw",work:"saw",tall:1.03,wide:1.1,face:ot({gap:18,brow:0,browW:1.2,lines:.15,beard:"stubble",cheeks:.3})}),at({body:{mass:.25},sex:"f",age:2,skin:nt[1],hair:it.grey,hairStyle:"short",headwear:"hood",hat:B.river,garment:"cloak",main:B.river,second:B.ochre,under:B.slate,legs:B.ink,prop:"keys",work:"keys",tall:1.04,face:ot({gap:18,brow:-.3,lines:.45,cheeks:.35,smile:-.1,iris:un.grey})}),at({body:{mass:.6,belly:.4},sex:"f",age:3,skin:nt[4],hair:it.white,hairStyle:"bun",headwear:"cap",hat:B.linen,garment:"dress",main:B.madder,second:B.leather,apron:B.oat,legs:B.madder,prop:"broom",work:"sweep",tall:.94,face:ot({gap:17,eye:.85,brow:-.2,lines:.85,cheeks:.4,mouth:.8,smile:-.2})}),at({body:{mass:.15},sex:"m",age:1,skin:nt[1],hair:it.chestnut,hairStyle:"long",headwear:"cap",hat:B.tile,garment:"tunic",main:B.peach,second:B.tile,legs:B.umber,prop:"fiddle",work:"fiddle",wide:.92,face:ot({gap:18,brow:.3,lines:.15,beard:"moustache",cheeks:.35,smile:.5})}),at({body:{mass:.25},sex:"f",age:1,skin:nt[2],hair:it.brown,hairStyle:"curly",headwear:"kerchief",hat:B.tile,garment:"dress",main:B.oat,second:B.leather,apron:B.teal,legs:B.oat,prop:"bolt",puff:!0,rolled:!0,undersleeve:B.linen,petticoat:B.mustard,bow:!0,pouch:B.leather,work:"show",face:ot({gap:18,eye:1.05,brow:.1,lines:.1,cheeks:.45,smile:.4})}),at({body:{mass:1.2,belly:.9},sex:"m",age:2,skin:nt[3],hair:it.brown,hairStyle:"short",headwear:"cap",hat:B.tile,garment:"coat",main:B.umber,second:B.mustard,legs:B.ink,prop:"whip",work:"whip",wide:1.08,face:ot({gap:19,brow:-.15,lines:.45,beard:"stubble",cheeks:.5})}),at({body:{mass:.35},sex:"f",age:1,skin:nt[1],hair:it.black,hairStyle:"bun",headwear:"kerchief",hat:B.flame,garment:"dress",main:B.rust,second:B.leather,apron:B.flame,legs:B.rust,prop:"candles",work:"dip",tall:.99,face:ot({gap:17,eye:1.05,brow:.05,lines:.15,cheeks:.4,smile:.25})}),at({body:{mass:.25},sex:"m",age:0,skin:nt[0],hair:it.brown,hairStyle:"curly",headwear:"bare",hat:B.sage,garment:"tunic",main:B.sage,second:B.leather,legs:B.umber,prop:"rope",rolled:!0,undersleeve:B.linen,lacing:B.leather,breeches:!0,wraps:B.linen,cuffs:!0,pouch:B.leather,work:"twist",tall:1.05,wide:.95,face:ot({gap:18,brow:.15,lines:0,cheeks:.35,smile:.2,iris:un.blue})}),at({body:{mass:.35},sex:"f",age:2,skin:nt[0],hair:it.chestnut,hairStyle:"bun",headwear:"cap",hat:B.charcoal,garment:"coat",main:B.river,second:B.flame,legs:B.ink,prop:"scroll",work:"write",tall:.98,wide:.95,face:ot({gap:17,brow:.25,lines:.35,cheeks:.25,mouth:.9})}),at({body:{mass:.5},sex:"m",age:2,skin:nt[2],hair:it.black,hairStyle:"short",headwear:"hood",hat:B.charcoal,garment:"tunic",main:B.ink,second:B.leather,legs:B.umber,rolled:!0,prop:"spade",work:"dig",tall:1.07,wide:1.08,face:ot({gap:18,brow:-.25,browW:1.3,lines:.5,beard:"stubble",cheeks:.2,smile:-.2})}),at({body:{mass:.7,belly:.4},sex:"f",age:1,skin:nt[3],hair:it.chestnut,hairStyle:"long",headwear:"kerchief",hat:B.slate,garment:"dress",main:B.oat,second:B.leather,apron:B.ash,rolled:!0,legs:B.oat,prop:"laundry",work:"wring",wide:1.03,face:ot({gap:19,brow:0,lines:.2,cheeks:.55,smile:.3})}),at({body:{mass:-.2},sex:"m",age:0,skin:nt[1],hair:it.red,hairStyle:"short",headwear:"cap",hat:B.rust,garment:"tunic",main:B.mustard,second:B.leather,legs:B.umber,prop:"staves",work:"carry",tall:.88,wide:.88,face:ot({gap:18,eye:1.15,brow:.2,lines:0,freckles:.5,cheeks:.4,smile:.3})}),at({body:{mass:.15},sex:"f",age:0,skin:nt[1],hair:it.chestnut,hairStyle:"braid",headwear:"kerchief",hat:B.amber,garment:"dress",main:B.sage,second:B.leather,apron:B.oat,legs:B.sage,prop:"herbs",work:"scoop",tall:.97,wide:.92,face:ot({gap:18,eye:1.1,brow:.15,lines:0,freckles:.3,cheeks:.45,smile:.35,iris:un.green})}),at({body:{mass:1.1,belly:.8},sex:"m",age:2,skin:nt[4],hair:it.ashen,hairStyle:"short",headwear:"cap",hat:B.charcoal,garment:"coat",main:B.madder,second:B.ochre,legs:B.umber,prop:"staff",work:"tap",tall:1.07,wide:1.04,face:ot({gap:17,brow:-.4,browW:1.2,lines:.45,beard:"moustache",cheeks:.3,smile:-.25})}),at({body:{mass:.6},sex:"f",age:1,skin:nt[3],hair:it.black,hairStyle:"crop",headwear:"bare",hat:B.charcoal,garment:"tunic",main:B.charcoal,second:B.rust,apron:B.leather,rolled:!0,legs:B.umber,prop:"bell",work:"tap",tall:1.01,wide:1.04,face:ot({gap:18,brow:-.05,lines:.15,cheeks:.3,smile:.1})}),at({body:{mass:.05},sex:"m",age:3,skin:nt[0],hair:it.white,hairStyle:"bald",headwear:"bare",hat:B.ash,cowl:!0,garment:"cloak",main:B.ash,second:B.leather,under:B.wine,cuffs:!0,legs:B.umber,prop:"book",work:"read",tall:.97,wide:.9,stoop:.45,face:ot({gap:17,eye:.85,brow:.35,lines:.9,cheeks:.25,mouth:.9,smile:.15,beard:"full",iris:un.grey})})],fo=110,Fn=10,uo=170,Ds=256,Ns=192,An=e=>"#"+e.toString(16).padStart(6,"0");function rt(e,t){const n=i=>Math.max(0,Math.min(255,Math.round(t>0?i+(255-i)*t:i*(1+t))));return n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)}function Mt(e,t){return"rgba("+(e>>16&255)+","+(e>>8&255)+","+(e&255)+","+t.toFixed(3)+")"}function zi(e,t,n){const i=a=>Math.round((e>>a&255)*(1-n)+(t>>a&255)*n);return i(16)<<16|i(8)<<8|i(0)}function d1(e,t,n,i,a){const o=e.canvas.width,r=e.canvas.height,s=o/(2*fo),l=r/(uo-Fn),c=G=>(.5+G/(2*fo))*o,h=G=>(G-Fn)/(uo-Fn)*r,f=t.face,d={...f,gap:f.gap+5},m=t.skin,g=t.age/3;let v=977+n*7919;const p=()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296),u=(G,te,y,A,U,$=0)=>{e.fillStyle=U,e.beginPath(),e.ellipse(c(G),h(te),y*s,A*l,$,0,Math.PI*2),e.fill()},w=(G,te,y,A,U,$=1)=>{e.save(),e.translate(c(G),h(te)),e.scale(1,$);const ae=e.createRadialGradient(0,0,0,0,0,y*s);ae.addColorStop(0,Mt(A,U)),ae.addColorStop(1,Mt(A,0)),e.fillStyle=ae,e.fillRect(-y*s,-y*s,2*y*s,2*y*s),e.restore()},x=(G,te,y,A=!0)=>{if(e.strokeStyle=te,e.lineWidth=y*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(c(G[0][0]),h(G[0][1])),A&&G.length===3)e.quadraticCurveTo(c(G[1][0]),h(G[1][1]),c(G[2][0]),h(G[2][1]));else for(const U of G.slice(1))e.lineTo(c(U[0]),h(U[1]));e.stroke()};e.fillStyle=An(m),e.fillRect(0,0,o,r);const b=e.createLinearGradient(0,0,o,0);b.addColorStop(0,Mt(rt(m,-.35),.8)),b.addColorStop(.28,Mt(rt(m,-.08),.25)),b.addColorStop(.5,Mt(rt(m,.06),.18)),b.addColorStop(.72,Mt(rt(m,-.1),.3)),b.addColorStop(1,Mt(rt(m,-.38),.85)),e.fillStyle=b,e.fillRect(0,0,o,r);const P=e.createLinearGradient(0,h(132),0,h(170));P.addColorStop(0,Mt(rt(m,-.2),0)),P.addColorStop(.55,Mt(rt(m,-.25),.55)),P.addColorStop(1,Mt(rt(m,-.35),.9)),e.fillStyle=P,e.fillRect(0,h(132),o,r-h(132)),w(0,70,30,rt(m,.14),.35,.8);for(let G=0;G<90;G++){const te=(p()-.5)*200,y=30+p()*130;w(te,y,4+p()*9,p()>.5?rt(m,.12):zi(m,11557450,.4),.08+p()*.06)}const I=zi(m,12603466,.55);for(const G of[-1,1])w(G*30,114,13+d.round*4,I,.18+d.cheeks*.45,.85),d.round>.2&&w(G*30,104,9,rt(m,.12),.25*d.round);w(0,110.5,6,rt(m,-.25),.3,.5),x([[5,92],[6.5,101],[5.5,107]],Mt(rt(m,-.28),.22),2.6),x([[-1,92],[-1.5,100],[0,105]],Mt(rt(m,.2),.3),2.2),u(-3,109.2,1.6,.9,Mt(rt(m,-.45),.45)),u(3,109.2,1.6,.9,Mt(rt(m,-.45),.5)),w(0,133,7,rt(m,-.25),.3,.6),w(0,140,9,rt(m,.1),.25,.7);for(const G of[-1,1])w(G*d.gap,89,15*d.eye,rt(m,-.25),.4+g*.15,.7);const O=t.hair,N=An(rt(O,-.3)),S=["hood","coif","kerchief"].includes(t.headwear);if(t.headwear==="hood"||t.headwear==="coif")for(const G of[-1,1])w(G*60,66,14,rt(m,-.2),.35);else if(t.hairStyle==="bald"){e.fillStyle=Mt(rt(m,-.12),.5),e.fillRect(0,0,o,h(40));for(const G of[-1,1])e.fillStyle=N,e.beginPath(),e.moveTo(c(G*110),h(70)),e.quadraticCurveTo(c(G*82),h(72),c(G*74),h(88)),e.quadraticCurveTo(c(G*72),h(100),c(G*80),h(112)),e.lineTo(c(G*110),h(120)),e.fill()}else{const G=t.hairStyle==="crop"?52:S?62:50,te=t.hairStyle==="curly"?6:2;e.fillStyle=N,e.beginPath(),e.moveTo(0,0),e.lineTo(0,h(130)),e.lineTo(c(-92),h(124)),e.quadraticCurveTo(c(-78),h(100),c(-74),h(80)),e.quadraticCurveTo(c(-58),h(G+10),c(-30),h(G+te)),e.quadraticCurveTo(c(0),h(G-4),c(30),h(G+te)),e.quadraticCurveTo(c(58),h(G+10),c(74),h(80)),e.quadraticCurveTo(c(78),h(100),c(92),h(124)),e.lineTo(o,h(130)),e.lineTo(o,0),e.fill();for(let y=0;y<70;y++){const A=(p()-.5)*220,U=Fn+p()*(G-Fn+4);x([[A,U],[A+(p()-.5)*10,U+6+p()*8]],Mt(p()>.5?rt(O,.25):rt(O,-.3),.5),.9,!1)}if(t.hairStyle==="curly")for(let y=0;y<16;y++){const A=(p()-.5)*120;u(A,G+3+p()*5,4+p()*3,3.5,N)}}for(const G of[-1,1])w(G*84,98,8,rt(m,-.3),.3);const D=Mt(rt(m,-.42),.18+d.lines*.35);if(d.lines>.3)for(let G=0;G<3;G++)x([[-18,68+G*4],[0,66.5+G*4-d.brow*2],[18,68+G*4]],D,.7);for(const G of[-1,1])if(x([[G*11,106],[G*19,116],[G*(16+d.mouth*4),128]],Mt(rt(m,-.35),.12+d.lines*.3+d.smile*.08),1.1),d.lines>.25){for(let te=-1;te<=1;te++)x([[G*(d.gap+11),90+te*2.5],[G*(d.gap+17),89+te*4]],D,.55,!1);x([[G*(d.gap-7),97],[G*d.gap,100],[G*(d.gap+7),97]],D,.6)}for(let G=0;G<d.freckles*70;G++){const te=(p()-.5)*70,y=95+p()*22-Math.abs(te)*.05;u(te,y,.55+p()*.5,.5,Mt(9062954,.4+p()*.3))}const V=t.hair;if(d.beard==="stubble"||d.beard==="full"){const G=d.beard==="full"?260:220;for(let te=0;te<G;te++){const y=(p()-.5)*140,A=112+p()*52;Math.abs(y)>70-(A-112)*.2||Math.abs(y)<11&&A>117&&A<128||u(y,A,d.beard==="full"?2.4:1.3,d.beard==="full"?3:1.4,Mt(V,d.beard==="full"?.55:.2))}}(d.beard==="full"||d.beard==="moustache")&&(e.fillStyle=Mt(V,.92),e.beginPath(),e.moveTo(c(0),h(113)),e.quadraticCurveTo(c(-10),h(112),c(-14*d.mouth),h(124)),e.quadraticCurveTo(c(-8),h(118),c(0),h(118.5)),e.quadraticCurveTo(c(8),h(118),c(14*d.mouth),h(124)),e.quadraticCurveTo(c(10),h(112),c(0),h(113)),e.fill());const Y=14*d.mouth,K=121.5,k=zi(m,10107956,.45),q=3808538,J=d.smile*2.2;if(a===0)e.fillStyle=Mt(k,.75),e.beginPath(),e.moveTo(c(-Y),h(K-J)),e.quadraticCurveTo(c(0),h(K-2.2),c(Y),h(K-J)),e.quadraticCurveTo(c(0),h(K+3.6+J*.3),c(-Y),h(K-J)),e.fill(),x([[-Y,K-J],[0,K+.6+J*.6],[Y,K-J]],Mt(q,.75),.9);else{const G=a===1?2.6:5,te=a===1?Y*.9:Y*.62;u(0,K+G*.3,te+1.2,G+1.4,Mt(k,.8)),u(0,K+G*.3,te,G,An(q)),a===1&&u(0,K-G*.35,te*.7,G*.35,"#d9cbbb")}w(0,K+5,4,rt(k,.1),.3,.6);const X=rt(m,-.12),pe=An(zi(t.hair,2365974,.6)),H=10*d.eye*(1-g*.1),ie=4.1*d.eye*(1-g*.12);for(const G of[-1,1]){const te=G*d.gap,y=90;if(i===2){u(te,y,H+.6,ie+.6,An(X)),x([[te-H,y],[te,y+ie*.75],[te+H,y]],pe,1.5);continue}e.save(),e.beginPath(),e.moveTo(c(te-H),h(y)),e.quadraticCurveTo(c(te),h(y-ie*1.6),c(te+H),h(y)),e.quadraticCurveTo(c(te),h(y+ie*1.3),c(te-H),h(y)),e.closePath(),e.fillStyle="#e9e0d2",e.fill(),e.clip(),u(te+G*.4,y+.2,ie*1,ie*1.1,An(d.iris)),u(te+G*.4,y+.2,ie*.48,ie*.52,"#1a1412"),u(te+G*.4-.8,y-.9,.7,.7,"rgba(255,250,240,.85)"),i===1&&u(te,y-ie*1.1,H+1,ie*1.4,An(X)),e.fillStyle="rgba(40,25,20,.25)",e.fillRect(c(te-H),h(y-ie*2),H*2*s,ie*1.4*l),e.restore();const A=i===1?y-ie*.2:y-ie*1.6;x([[te-H-.5,y+.3],[te,A],[te+H+.5,y-.2]],pe,1.8),x([[te-H*.8,y-ie*1.2],[te,y-ie*2.3],[te+H*.9,y-ie*1.3]],Mt(rt(m,-.4),.35),.6)}const le=An(zi(t.hair,2760728,t.hair>11534336?.45:.2));for(const G of[-1,1]){const te=G*(d.gap-10.5),y=G*(d.gap+12),A=79;x([[te,A-d.brow*3],[G*(d.gap+1),A-2.6+d.brow*.5],[y,A+.6+d.brow*1.5]],le,3.2*d.browW)}}const To={EYE_Y:.36,MOUTH_Y:.7,EYE_X:.173},va=new Map,Zi=new Map;function u1(e,t){if(typeof Image>"u")return null;const n=va.get(e);if(n!==void 0)return n;const i=Zi.get(e);if(i)return i.push(t),null;Zi.set(e,[t]);const a=new Image;return a.onload=()=>{va.set(e,a);for(const o of Zi.get(e)??[])o();Zi.delete(e)},a.onerror=()=>{va.set(e,null),Zi.delete(e)},a.src="/art/faces/face-"+e+".webp",null}const Ls=new Map,Os=new Map,Fs=new Map;function h1(e,t,n,i,a,o){const r=e.canvas.width,s=e.canvas.height,l=k=>(.5+k/(2*fo))*r,c=k=>(k-Fn)/(uo-Fn)*s,h=(121.5-90)/(To.MOUTH_Y-To.EYE_Y),f=90-To.EYE_Y*h,d=f+h,m=(t.face.gap+5)/(2*To.EYE_X),g=l(-m),v=l(m)-g,p=c(f),u=c(d)-p,w=i+":"+r;let x=Ls.get(w);if(!x){x=document.createElement("canvas"),x.width=Math.ceil(v),x.height=Math.ceil(u);const k=x.getContext("2d");k.drawImage(n,0,0,x.width,x.height),k.globalCompositeOperation="destination-in";const q=k.createLinearGradient(0,0,x.width,0);q.addColorStop(0,"rgba(0,0,0,0)"),q.addColorStop(.12,"rgba(0,0,0,1)"),q.addColorStop(.88,"rgba(0,0,0,1)"),q.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=q,k.fillRect(0,0,x.width,x.height);const J=k.createLinearGradient(0,0,0,x.height);J.addColorStop(.86,"rgba(0,0,0,1)"),J.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=J,k.fillRect(0,0,x.width,x.height),Ls.set(w,x);const X=document.createElement("canvas");X.width=X.height=1;const pe=X.getContext("2d");pe.drawImage(n,0,0,n.width,n.height*.04,0,0,1,1);const[H,ie,le]=pe.getImageData(0,0,1,1).data;Os.set(i,`rgb(${H},${ie},${le})`),pe.clearRect(0,0,1,1),pe.drawImage(n,n.width*.06,n.height*.45,n.width*.08,n.height*.2,0,0,1,1);const[G,te,y]=pe.getImageData(0,0,1,1).data;Fs.set(i,[G,te,y])}const b=Fs.get(i);if(b){const k=g+v/2,q=p+u*.55,J=v*.85,X=u*.75;e.save(),e.translate(k,q),e.scale(1,X/J);const pe=e.createRadialGradient(0,0,0,0,0,J),H=b.join(",");pe.addColorStop(0,`rgba(${H},1)`),pe.addColorStop(.62,`rgba(${H},0.95)`),pe.addColorStop(1,`rgba(${H},0)`),e.fillStyle=pe,e.fillRect(-J,-J,2*J,2*J),e.restore()}const P=["bare","cap","hat"].includes(t.headwear)&&t.hairStyle!=="bald",I=An(rt(t.hair,-.12)),O=P?I:Os.get(i);if(O&&p>0&&(e.fillStyle=O,e.fillRect(g+v*.06,0,v*.88,p+1)),e.drawImage(x,g,p,v,u),P){const k=e.createLinearGradient(0,p,0,p+u*.13);k.addColorStop(0,I),k.addColorStop(1,I+"00"),e.fillStyle=k,e.fillRect(g+v*.06,p,v*.88,u*.13)}const N=r/(2*fo),S=s/(uo-Fn),E=An(rt(t.skin,-.1)),D=An(zi(t.hair,2365974,.6)),V=t.face.gap+5,Y=10*t.face.eye,K=4.4*t.face.eye;if(a)for(const k of[-1,1]){const q=k*V,J=a===2?1:.55;e.fillStyle=E,e.beginPath(),e.ellipse(l(q),c(90-K*(1-J)),(Y+1)*N,K*J*1.3*S,0,0,Math.PI*2),e.fill(),e.strokeStyle=D,e.lineWidth=1.5*N,e.beginPath(),e.moveTo(l(q-Y),c(90+(a===2?0:-K*.3))),e.quadraticCurveTo(l(q),c(90+K*(a===2?.7:.1)),l(q+Y),c(90+(a===2?0:-K*.3))),e.stroke()}if(o){const k=o===1?2.4:4.6,q=14*t.face.mouth*(o===1?.8:.55);e.fillStyle="#3a1d1a",e.beginPath(),e.ellipse(l(0),c(121.5+k*.35),q*N,k*S,0,0,Math.PI*2),e.fill()}}function Lt(e,t,n={}){const i=n.round??2,a=n.phiStart??0,o=n.phiLen??Math.PI*2,r=o>=Math.PI*2-1e-6,s=r?t:t+1,l=[],c=[],h=2/i;e.forEach(([m,g,v,p,u],w)=>{const x=e.length>1?w/(e.length-1):0;for(let b=0;b<s;b++){const P=a+o*b/t,I=Math.sin(P),O=Math.cos(P),N=n.wobble?n.wobble(P,x):1;l.push(m+Math.sign(I)*Math.abs(I)**h*p*N,g,v+Math.sign(O)*Math.abs(O)**h*u*N)}});for(let m=0;m<e.length-1;m++)for(let g=0;g<t;g++){const v=m*s+g,p=m*s+(g+1)%s,u=(m+1)*s+g,w=(m+1)*s+(g+1)%s;c.push(v,u,p,p,u,w)}const f=(m,g)=>{const[v,p,u]=e[m],w=l.length/3;l.push(v,p,u);for(let x=0;x<t;x++){const b=m*s+x,P=m*s+(x+1)%s;g?c.push(w,P,b):c.push(w,b,P)}};n.capTop&&f(0,e[0][1]<e[e.length-1][1]),n.capBottom&&f(e.length-1,e[0][1]>e[e.length-1][1]);const d=new Bt;if(d.setAttribute("position",new lt(l,3)),d.setIndex(c),e.length>1&&e[0][1]<e[1][1]){const m=d.index.array;for(let g=0;g<m.length;g+=3)[m[g+1],m[g+2]]=[m[g+2],m[g+1]]}return d.computeVertexNormals(),d}const Xi=1.1;function jo(e){const t=e.sex==="f",n=e.body?.mass??(e.wide-1)*3.5+.3,i=e.age>=2?.15*(e.age-1):0;return{mass:n,belly:e.body?.belly??Math.max(0,n*.6+i),bust:e.body?.bust??(t?.5+Math.max(0,n)*.3:0),shoulders:e.body?.shoulders??(t?.9:1.04)*(1+n*.06),hips:e.body?.hips??(t?1.08:.96)*(1+n*.08)}}function Qo(e){const t=jo(e);return{sx:(.168*t.shoulders+.02*t.mass)*Xi,lx:(.082*t.hips+.012*t.mass)*Xi,shoulderY:1.4,elbowY:1.105,wristY:.86,hipY:.93,kneeY:.5,ankleY:.085}}function Jn(e,t=0){const n=jo(e),i=e.sex==="f",a=Xi*(1+.22*n.mass),o=Xi*(1+.32*n.mass),r=.168*n.hips*a,s=(i?.128:.142)*a*(1+.12*n.belly),l=(i?.152:.165)*n.shoulders*a,c=.175*n.shoulders*a,h=n.belly*.085,f=n.bust*.03;return[[.9,r*.97,.112*o,-.005],[.97,r,.112*o,0],[1.04,s,.098*o+h*.7,h*.4],[1.12,s*1.04+h*.2,.1*o+h,h*.6],[1.2,l*.97,.106*o+h*.5+f*.6,h*.25+f*.5],[1.27,l,.112*o+f,f*.9],[1.335,c,.104*o,0],[1.375,c*.93,.094*o,-.006],[1.405,c*.78,.082*o,-.01],[1.43,c*.56,.07*o,-.012],[1.452,.078,.058,-.008],[1.465,.055,.05,-.004]].map(([m,g,v,p])=>[0,m,p,g+t,v+t])}function Bs(e,t,n=0,i=0){const a=jo(e),o=Qo(e),r=Xi*(1+.24*a.mass),s=t*o.sx;return[[s-t*.006,o.shoulderY-.035,-.004,.05,.052],[s+t*.004,o.shoulderY-.06,0,.05,.052],[s+t*.006,1.24,.004,.046,.047],[s+t*.006,o.elbowY+.02,.006,.039,.04],[s+t*.004,o.elbowY-.03,.01,.038,.039],[s+t*.002,.99,.014,.036,.034],[s,o.wristY+.015,.018,.027+i,.023+i]].map(([c,h,f,d,m])=>[c,h,f,d*r+n,m*r+n])}function p1(e,t,n=0){const i=jo(e),a=Qo(e),o=Xi*(1+.26*i.mass),r=t*a.lx;return[[r+t*.004,a.hipY+.02,0,.082,.086],[r,.8,.004,.074,.076],[r-t*.002,.62,.008,.06,.062],[r-t*.004,a.kneeY+.02,.012,.049,.052],[r-t*.004,.4,.006,.052,.058],[r-t*.003,.28,0,.043,.046],[r-t*.002,.16,-.004,.034,.036],[r,a.ankleY+.03,-.004,.032,.034]].map(([l,c,h,f,d])=>[l,c,h,f*o+n,d*o+n])}function Vn(e,t){if(t<=1||e.length<2)return e;const n=[],i=e.length,a=o=>e[Math.max(0,Math.min(i-1,o))];for(let o=0;o<i-1;o++){const r=a(o-1),s=a(o),l=a(o+1),c=a(o+2);for(let h=0;h<t;h++){const f=h/t,d=f*f,m=d*f;n.push(s.map((g,v)=>.5*(2*s[v]+(-r[v]+l[v])*f+(2*r[v]-5*s[v]+4*l[v]-c[v])*d+(-r[v]+3*s[v]-3*l[v]+c[v])*m)))}}return n.push(e[i-1]),n}function za(e){return e.filter((t,n)=>n%2===0||n===e.length-1)}const rn=0,Ve=1,Ke=2,Go=3,ho=4,Ho=5,po=6,Xn=7,bi=8,Yn=9,Ti=10,R=(e,t,n)=>new Ne(e,t,n),zn=e=>Math.max(0,Math.min(1,e)),Nn=e=>{const t=zn(e);return t*t*(3-2*t)},jt=.126,dt=1.63,zs=1.455,Pt=R(.86,1.13,.96),St=e=>()=>[[e],[1]],Si=(e,t,n,i)=>a=>{const o=Nn((a.y-n)/(i-n));return[[e,t],[1-o,o]]};class Gs{pos=[];uvs=[];nor=[];col=[];idx=[];si=[];sw=[];seed;hair;dust;lod=1;constructor(t,n=!1){this.seed=t,this.dust=n}rnd(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}add(t,n,i,a={}){if(a.m&&t.applyMatrix4(a.m),this.lod===3){t.computeBoundingBox();const f=t.boundingBox.getSize(new Ne);if(Math.max(f.x,f.y,f.z)<.07){t.dispose();return}}const o=a.uv?t.getAttribute("uv"):void 0,r=t.getAttribute("position"),s=t.getAttribute("normal"),l=this.pos.length/3,c=new He(n),h=new Ne;for(let f=0;f<r.count;f++){h.fromBufferAttribute(r,f),this.pos.push(h.x,h.y,h.z),o?this.uvs.push(o.getX(f),o.getY(f)):this.uvs.push(Math.atan2(h.x,h.z)*.32,h.y*1.25),this.nor.push(s.getX(f),s.getY(f),s.getZ(f));const d=zn((h.y-.05)/1.45),m=(a.flat??.7+.36*d)*(1+.03*Math.sin(h.x*41+h.y*23+h.z*37)),g=a.folds?1-a.folds*(.5+.5*Math.cos(Math.atan2(h.x,h.z)*7+.6+h.y*2)):1,v=a.flat===void 0?d-.5:0;let p=c.r*m*g*(1+.07*v),u=c.g*m*g,w=c.b*m*g*(1-.09*v);(a.dust??this.dust)&&this.rnd()<.12&&(p=p*.8+.16,u=u*.8+.15,w=w*.8+.13),this.col.push(p,u,w);const[x,b]=i(h),P=b.map((O,N)=>[O,x[N]]).sort((O,N)=>N[0]-O[0]).slice(0,4),I=P.reduce((O,N)=>O+N[0],0)||1;for(let O=0;O<4;O++)this.si.push(P[O]?.[1]??0),this.sw.push((P[O]?.[0]??0)/I)}if(t.index)for(const f of t.index.array)this.idx.push(l+f);else for(let f=0;f<r.count;f++)this.idx.push(l+f);t.dispose()}build(){const t=new Bt;return t.setAttribute("position",new lt(this.pos,3)),t.setAttribute("normal",new lt(this.nor,3)),t.setAttribute("uv",new lt(this.uvs,2)),t.setAttribute("color",new lt(this.col,3)),t.setAttribute("skinIndex",new d0(this.si,4)),t.setAttribute("skinWeight",new lt(this.sw,4)),t.setIndex(this.idx),t}get triangles(){return this.idx.length/3}}function ut(e,t,n,i,a){const o=e.distanceTo(t),r=new Tt(i,n,o,a,1,!0),s=t.clone().sub(e).normalize(),l=new si().setFromUnitVectors(R(0,1,0),s);return r.applyMatrix4(new Dt().compose(e.clone().add(t).multiplyScalar(.5),l,R(1,1,1))),r}function D0(e,t,n=4,i=R(0,0,1),a=0,o=0){const r=new x0(e),s=(e.length-1)*Math.max(1,n),l=a?a*4:1,c=[],h=[],f=new Ne,d=new Ne,m=new Ne;for(let v=0;v<=s;v++){const p=v/s,u=r.getPoint(p);r.getTangent(p,f),d.crossVectors(f,i).normalize(),m.crossVectors(d,f).normalize();const w=t*(.9+.15*p)/2;for(let x=0;x<=l;x++){const b=x/l,P=a?o*Math.sin(b*a*Math.PI*2+p*1.3)*(.3+.7*p):0;c.push(u.x+d.x*w*(2*b-1)+m.x*P,u.y+d.y*w*(2*b-1)+m.y*P,u.z+d.z*w*(2*b-1)+m.z*P)}if(v<s)for(let x=0;x<l;x++){const b=v*(l+1)+x,P=b+l+1;h.push(b,P,b+1,b+1,P,P+1)}}const g=new Bt;return g.setAttribute("position",new lt(c,3)),g.setIndex(h),g.computeVertexNormals(),g}function ht(e,t,n=8,i=6,a){const o=new zt(1,n,i);return o.applyMatrix4(new Dt().compose(e,new si().setFromEuler(a??new Ge),t)),o}function ft(e,t,n){const i=new so(t.x,t.y,t.z);return i.applyMatrix4(new Dt().compose(e,new si().setFromEuler(n??new Ge),R(1,1,1))),i}function Qt(e,t,n=1,i=1,a=0,o=Math.PI*2){const r=new dc(e.map(([s,l])=>new tn(s,l)),t,a,o);return r.scale(n,1,i),r}function Zt(e,t,n,i,a=12,o=Math.PI*2,r=R(1,1,1)){const s=new At(t,n,4,a,o);return s.applyMatrix4(new Dt().compose(e,new si().setFromEuler(i),r)),s}function m1(e,t){const n=t===!0?1:t===!1?2:t,i=n<=1,a=n===0;let o=i?[-180,-120,-78,-50,-32,-19,-8,0,8,19,32,50,78,120,180]:n===3?[-180,-110,-50,-15,0,15,50,110,180]:[-180,-120,-70,-35,-12,0,12,35,70,120,180],r=i?[0,24,46,64,78,89,99,107,115,123,133,146,162,180]:n===3?[0,45,85,110,145,180]:[0,30,60,85,105,125,150,180];if(a){const v=(p,u)=>p.flatMap((w,x)=>x?Array.from({length:u},(b,P)=>p[x-1]+(w-p[x-1])*(P+1)/u):[w]);o=v(o,3),r=v(r,3)}const s=e.face,l=zn((e.age-1)/2),c=[],h=[],f=[],d=(v,p)=>Math.exp(-((v/p)**2));for(const v of r)for(const p of o){const u=v*Math.PI/180,w=p*Math.PI/180,x=Math.abs(p);let b=1+.11*d(p,6)*d(v-104,7)+.045*d(p,6)*d(v-94,9)+.04*d(v-80,7)*d(p,38)-.03*d(x-s.gap-3,9)*d(v-90,7)+s.round*.06*d(x-32,15)*d(v-112,13)+.06*d(p,15)*d(v-150,11);if(a){const O=s.gap;b+=(.02+.035*s.cheeks)*d(x-38,14)*d(v-108,11)+.022*d(x-8,4)*d(v-106,4)+.012*d(p,5)*d(v-92,6)-.018*d(x-O,7)*d(v-94,4)+.01*d(x-O,8)*d(v-90,2.5)-(.006+.012*l)*d(x-17-3*s.round,3)*d(v-117,7)+.022*d(p,13)*d(v-122,3.5)-.012*d(p,12)*d(v-125.5,1.4)+.016*d(p,14)*d(v-137,6)-.008*d(p,10)*d(v-131,2.5)+.03*s.round*d(p,32)*d(v-152,8)}const P=1-(.17-s.round*.07)*Nn((v-100)/60)*d(p,90),I=Math.cos(w)<0?1+.07*-Math.cos(w)*Math.sin(u):1;c.push(Math.sin(u)*Math.sin(w)*b*jt*Pt.x*P,Math.cos(u)*b*jt*Pt.y+dt,Math.sin(u)*Math.cos(w)*b*jt*Pt.z*I),h.push(zn(.5+p/(2*fo)),zn(1-(v-Fn)/(uo-Fn)))}const m=o.length;for(let v=0;v<r.length-1;v++)for(let p=0;p<m-1;p++){const u=v*m+p;v>0&&f.push(u,u+m,u+1),v<r.length-2&&f.push(u+1,u+m,u+m+1)}const g=new Bt;return g.setAttribute("position",new lt(c,3)),g.setAttribute("uv",new lt(h,2)),g.setIndex(f),g.computeVertexNormals(),g}const Vo={front:[-.2,-1.3,.04,.5],pole:[-.12,-1.15,.12,.12],down:[.02,-.12,.12,0],tuck:[-.1,-.9,.05,.35],lamp:[-.35,-.55,.1,0],hip:[.05,-1.55,.45,0],raise:[-.65,-.95,.05,.2],cradle:[-.22,-1.25,.02,.55],hug:[-.7,-.55,.05,1.6],steady:[-.35,-.8,.5,1.2]},N0={linen:["front","cradle"],ledger:["front","cradle"],jug:["hug","steady"],lantern:[void 0,"lamp"],mortar:["front","front"],bucket:[void 0,"down"],hoop:["down","down"],peel:[void 0,"pole"],shuttle:[void 0,"front"],loaves:["front","cradle"],board:["front","front"],scales:[void 0,"raise"],tape:["front","cradle"],pole:[void 0,"pole"],saw:[void 0,"down"],keys:[void 0,"tuck"],broom:[void 0,"pole"],fiddle:["down","down"],bolt:["tuck"],whip:[void 0,"pole"],candles:[void 0,"down"],scroll:[void 0,"front"],spade:[void 0,"pole"],laundry:["hip"],herbs:["front","cradle"],staff:[void 0,"pole"],bell:["down","down"],book:["front","pole"]},Wn=8017462,Gi=5192232,vi=4868938,ei=11569733,_a=4141609,g1=10849118,xa=15129803;function v1(e,t,n){const i=n===!0?1:n===!1?2:n,a=i<=1,o=i===0,r=i===3,s=(H,ie,le,G)=>[H,ie,le,G][i],l=new Gs(t*131+(a?7:3),!1);l.lod=i,l.hair=new Gs(t*17+5,!1),l.hair.lod=i;const c=Jn(e,.008)[5][3]/.19,h=s(16,10,7,5),f=s(12,7,5,4),d=Qo(e),m=d.sx,g=e.sex==="f",v=e.garment,p=v==="cloak"?e.under??e.main:e.main,u=e.sleeve??p,w=.98,x=v==="coat"?.3:v==="tunic"?.6:v==="dress"||v==="cloak"&&g&&!e.short?e.hem??.12:.6,b=x<.25,P=b?.3:v==="coat"?.27:.215,I=H=>{const ie=Nn((H.y-.98)/.16),le=Math.abs(H.x),G=Nn((le-.1)/.07)*Nn((H.y-1.27)/.1)*.45;return[[rn,Ve,H.x>0?Go:Ho],[(1-ie)*(1-G),ie*(1-G),G]]},O=Jn(e,.008);l.add(Lt(o?Vn(O,3):r?za(O):O,s(32,12,8,5),{round:2.3-.15*Math.min(1,Math.max(0,e.body?.mass??0)),capTop:!0,wobble:o?(H,ie)=>1+.008*Math.sin(H*22)*(1-ie)**2:void 0}),p,I);const N=H=>{const ie=zn((w-H.y)/(w-x)),le=zn(.5+H.x/.4),G=zn(.5+H.z/.3),te=ie*(b?.45+.55*G:.85),y=b?zn((ie-.5)/.4)*(.25+.75*G):0,A=te*(1-y);return[[rn,Xn,Yn,bi,Ti],[1-te,A*le,A*(1-le),te*y*le,te*y*(1-le)]]},S=Jn(e,.008),E=S[1][3],D=S[1][4],V=(b?.12:v==="coat"?.06:.045)*(1+.25*Math.max(0,e.body?.mass??0)),Y=[],K=s(16,5,5,2);for(let H=0;H<=K;H++){const ie=H/K,le=w+.02+(x-w-.02)*ie,G=b?.3*ie**1.35+.7*(1-(1-ie)**2.2):ie**1.35;Y.push([0,le,.006*ie,E+.004+V*G,D+.006+V*.8*G])}if(b){const[,,H,ie,le]=S[2];Y.unshift([0,w+.07,H*.6,ie*.97,le*.97])}const k=o?(H,ie)=>1+ie**.85*(.05*Math.sin(H*11+.6+.5*Math.sin(H*3))+.025*Math.sin(H*5+1.3)+.012*Math.sin(H*23+ie*3))+.012*(1-ie)**4*Math.sin(H*30):(H,ie)=>1+ie*(.055*Math.sin(H*9+.6)+.025*Math.sin(H*4+1.3)),q=v==="dress"?e.skirt??p:p,J=Y[Y.length-1];if(l.add(Lt(Y,s(72,16,10,7),{round:2.1,wobble:k}),q,N,{folds:o?.06:.12}),e.petticoat!==void 0&&!r){const[,H,ie,le,G]=J;l.add(Lt([[0,H+.04,ie,le*.96,G*.96],[0,H-.01,ie,le*1,G*1],[0,H-.035,ie,le*1.03,G*1.03]],s(96,28,12,0),{wobble:(te,y)=>k(te,1)*(1+.025*y*Math.sin(te*34))}),e.petticoat,N,{folds:.05})}if(a){const[,H,ie,le,G]=J;l.add(Lt([[0,H+.001,ie,le*.99,G*.99],[0,H+.05,ie,le*.75,G*.75]],s(72,20,0,0),{wobble:te=>k(te,1)}),q,N,{flat:.5})}if(r||l.add(Zt(R(0,w+.015,0),.155,.013,new Ge(Math.PI/2,0,0),h),e.garment==="dress"?e.second:yn.leather,St(rn),{m:new Dt().makeScale((E+.004)/.155,1,(D+.006)/.155)}),v==="coat"&&(l.add(Qt([[.17,1.38],[.193,1.25],[.174,1.02],[.18,.9],[P*.83,.62],[P+.004,x]],2,c*1.03,.73,-.12,.24),e.second,N),l.add(Zt(R(0,1.43,-.005),.12,.035,new Ge(Math.PI/2+.25,0,0),h),e.second,St(Ve),{m:new Dt().makeScale(c,1,.8)})),e.apron!==void 0){const H=v==="dress"?.2:.5,ie=v==="dress"?1.27:1.33,le={phiStart:-.78,phiLen:1.56},G=Y.filter(([,y])=>y>=H-.001).map(([y,A,U,$,ae])=>[y,A,U,$+.01,ae+.012]);if(G[G.length-1][1]>H+.01){const[y,,A,U,$]=Y.find(([,ae])=>ae<H)??J;G.push([y,H,A,U+.01,$+.012])}if(l.add(Lt(G,s(28,8,4,3),{...le,wobble:(y,A)=>k(y,A*.6)}),e.apron,N,{folds:.08}),o){const y=G[G.length-1];l.add(Lt([[y[0],y[1]+.035,y[2],y[3]+.004,y[4]+.005],[y[0],y[1]+.001,y[2],y[3]+.004,y[4]+.005]],28,{...le,wobble:A=>k(A,.6)}),e.apron,N,{flat:.82})}const te=Jn(e,.016).filter(([,y])=>y>=.98&&y<=ie+.001);if(l.add(Lt(o?Vn(te,2):te,s(12,6,3,2),{phiStart:-.62,phiLen:1.24}),e.apron,I),e.bow&&!r){const y=-(D+.02),A=w+.015,U=s(8,4,2,0);if(l.add(ht(R(0,A,y-.012),R(.032,.028,.02),s(10,6,4,4),s(6,4,3,3)),e.apron,St(rn)),i<=2)for(const $ of[-1,1])l.add(Zt(R($*.065,A+.012,y-.016),.06,.016,new Ge(0,0,$*.3),s(16,8,5,0),Math.PI*2,R(1,.62,.4)),e.apron,St(rn)),l.add(D0([R($*.012,A-.01,y-.016),R($*.03,A-.13,y-.04),R($*.04,A-.3,y-.06),R($*.05,A-.46,y-.075)],.06,U),e.apron,N)}if(a)for(const y of[-1,1])l.add(ut(R(y*.075,ie,.1),R(y*.06,1.45,.02),.008,.008,3),e.apron,St(Ve))}if(e.lacing!==void 0&&i<=1){const H=Jn(e,.012).filter(([,te])=>te>=1.04&&te<=1.33),ie=te=>{const y=H.reduce((A,U)=>Math.abs(U[1]-te)<Math.abs(A[1]-te)?U:A);return y[2]+y[4]},le=o?6:4,G=.024;for(let te=0;te<le;te++){const y=1.06+te*.24/le,A=1.06+(te+1)*.24/le;for(const U of[-1,1])l.add(ut(R(U*G,y,ie(y)+.004),R(-U*G,A,ie(A)+.004),.0035,.0035,o?5:3),e.lacing,I)}}if(v==="cloak"&&(l.add(Qt([[.2,1.42],[.235,1.3],[.27,1],[.3,.62]],s(24,10,6,5),c,.85,Math.PI*.55,Math.PI*.9),e.main,Si(rn,Ve,.75,1.15),{folds:.22}),e.cowl?l.add(Qt([[.075,1.48],[.13,1.515],[.2,1.49],[.245,1.42],[.26,1.33],[.235,1.25],[.18,1.23]],s(28,14,8,6),c,.85),e.main,St(Ve)):l.add(Qt([[.08,1.48],[.2,1.42],[.25,1.3],[.27,1.16]],s(28,14,8,6),c,.82),e.main,St(Ve)),a&&l.add(ht(R(0,1.42,.16),R(.025,.025,.012)),ei,St(Ve))),l.add(Lt([[0,1.43,-.006,.056,.052],[0,1.5,0,.05,.048],[0,1.565,.006,.047,.046]],f+1),Ei(e),Si(Ve,Ke,1.43,1.5)),e.neckline!==void 0&&i<=2){const H={phiStart:-1.15,phiLen:2.3},ie=Jn(e,.011).filter(([,G])=>G>=1.36),le=Jn(e,.016).filter(([,G])=>G>=1.33&&G<=1.41);l.add(Lt(o?Vn(ie,2):ie,s(20,10,6,0),H),Ei(e),I,{flat:.92}),l.add(Lt([[0,1.385,le[le.length-1][2]+.004,le[le.length-1][3]+.004,le[le.length-1][4]+.01],[0,1.36,le[0][2]+.006,le[0][3]+.01,le[0][4]+.016]],s(56,20,8,0),{...H,wobble:(G,te)=>1+.06*te*Math.sin(G*30)}),e.neckline,I,{flat:.98})}const X=s(14,7,5,4),pe=s(10,6,4,4);for(const H of[1,-1]){const ie=H>0?Go:Ho,le=H>0?ho:po,G=ce=>{const be=Nn((d.elbowY+.035-ce.y)/.07),$e=Nn((ce.y-(d.shoulderY-.03))/.06)*.35;return[[Ve,ie,le],[$e,(1-be)*(1-$e),be*(1-$e)]]},te=Bs(e,H,.012,e.rolled?0:.006),y=e.rolled?Ei(e):u;r||l.add(ht(R(H*(d.sx-.006),d.shoulderY-.035,-.004),R(.062,.06,.064),s(12,6,6,0),s(8,4,4,0)),u,G);const A=te.slice(0,5),U=e.puff?(ce,be)=>1+.24*Math.sin(Math.PI*be)**1.6+(o?.03*Math.sin(ce*14+be*2)*Math.sin(Math.PI*be):0):void 0;l.add(Lt(o?Vn(A,3):A,X,{round:e.puff?2:2.1,wobble:U}),u,G);const $=e.rolled?Bs(e,H,0).slice(4):te.slice(4);l.add(Lt(o?Vn($,2):$,X,{round:2.1,capBottom:!0}),y,G);const ae=te[6][0];e.rolled&&e.undersleeve!==void 0&&!r?l.add(Lt([[ae+H*.004,d.elbowY-0,.01,.05,.05],[ae+H*.004,d.elbowY-.04,.012,.062,.06],[ae+H*.003,d.elbowY-.085,.014,.055,.053],[ae+H*.002,d.elbowY-.11,.015,.04,.038]],s(28,10,6,0),{round:2.1,wobble:(ce,be)=>1+.06*Math.sin(ce*12+be*2)*Math.sin(Math.PI*be)}),e.undersleeve,G,{flat:.95}):e.rolled&&!r?l.add(Zt(R(ae,1.07,.01),.048,.015,new Ge(Math.PI/2,0,0),f),u,St(le)):a&&v==="coat"&&l.add(Lt([[ae,.97,.016,.048,.046],[ae,d.wristY+.02,.018,.05,.048]],X),e.second,St(le)),o?_1(l,e,R(ae-H*.004,d.wristY,.022),H,St(le)):l.add(ht(R(ae-H*.004,d.wristY-.062,.022),R(.022,.06,.04),pe,s(0,5,5,3)),Ei(e),St(le)),i===1&&l.add(ht(R(ae-H*.012,d.wristY-.04,.05),R(.012,.03,.013),5,3,new Ge(.4,0,H*.3)),Ei(e),St(le))}for(const H of[1,-1]){const ie=H>0?Xn:Yn,le=H>0?bi:Ti,G=H*d.lx,te=A=>{const U=Nn((d.kneeY+.04-A.y)/.08);return[[ie,le],[1-U,U]]},y=p1(e,H,.006);if(l.add(Lt(o&&!b?Vn(y,2):r?za(y):y,b?r?4:5:o?14:f,{round:2.1}),e.legs,te),e.breeches&&!r){const A=y.filter(([,$])=>$>=d.kneeY-.09),U=A.length;l.add(Lt(o?Vn(A,2):A,o?16:f+1,{round:2,wobble:($,ae)=>1+.32*Math.sin(Math.PI*Math.min(1,(1-ae)*1.05+.15))*Nn((1-ae)*3)*1+(o?.025*Math.sin($*9+ae*3):0)}),e.legs,te,{folds:.08})}if(e.wraps!==void 0&&i<=2){const A=y.filter(([,$])=>$<=d.kneeY-.04&&$>=.14).map(([$,ae,ce,be,$e])=>[$,ae,ce,be+.012,$e+.012]),U=o?Vn(A,5):a?Vn(A,2):A;l.add(Lt(U,s(14,7,5,4),{round:2,wobble:a?($,ae)=>1+.06*Math.abs(Math.sin(ae*Math.PI*(o?7:4)+$*.16)):void 0}),e.wraps,te,{flat:.9})}l.add(Lt([[G,.22,-.004,.045,.047],[G,.12,-.004,.042,.045],[G,.05,0,.045,.05]],b?r?4:o?12:6:f+1,{capTop:!1}),_a,St(le),{flat:.82}),l.add(ht(R(G,.045,.05),R(.05+.008*Math.max(0,e.body?.mass??0),.048,.125),pe+2,s(9,5,5,3)),_a,St(le),{flat:.8}),e.cuffs&&i<=2&&l.add(Lt([[G,.27,-.004,.056,.058],[G,.215,-.004,.058,.06]],s(14,8,6,0),{wobble:o?A=>1+.04*Math.sin(A*5):void 0}),_a,St(le),{flat:.9}),o&&l.add(ht(R(G,.012,.05),R(.054,.014,.13),14,4),Gi,St(le),{flat:.7})}if(e.pouch!==void 0&&!r){const H=w-.17,ie=Y.reduce((A,U)=>Math.abs(U[1]-H)<Math.abs(A[1]-H)?U:A),le=.62,G=Math.sin(le)*(ie[3]+.04),te=Math.cos(le)*(ie[4]+.045),y=s(16,8,5,0);if(l.add(Qt([[0,-.1],[.055,-.093],[.075,-.05],[.066,0],[.03,.038],[.038,.055]],y,1,.62).translate(G,H,te),e.pouch,N,{flat:.85}),a&&(l.add(ut(R(G-.01,H+.04,te),R(E*.7,w+.01,D*.75),.004,.004,4),e.pouch,St(rn)),o))for(const A of[-1,1])l.add(ut(R(G,H+.038,te+.02),R(G+A*.012,H-.02,te+.04),.0025,.0025,4),e.pouch,N),l.add(ht(R(G+A*.012,H-.022,te+.04),R(.006,.006,.006),6,4),e.pouch,N)}return x1(l,e,a,t),M1(l,e,a,m),l}function _1(e,t,n,i,a){const o=Ei(t),r=1+.12*Math.max(0,t.body?.mass??0);e.add(Qt([[0,0],[.016,-.004],[.021,-.03],[.022,-.06],[.018,-.075],[0,-.08]],12,.62*r,1.05*r).translate(n.x,n.y-.005,n.z),o,a);const s=n.y-.072;for(let f=0;f<4;f++){const d=n.z+(-.016+f*.011)*r,m=[.034,.04,.038,.03][f],g=.0062*r*(f===3?.85:1),v=R(n.x,s,d),p=R(n.x-i*.004,s-m*.55,d+.002),u=R(n.x-i*.011,s-m,d+.004);e.add(ut(v,p,g,g*.95,6),o,a),e.add(ut(p,u,g*.95,g*.82,6),o,a),e.add(ht(u,R(g*.82,g*.9,g*.82),6,4),o,a),e.add(ht(v,R(g*1.05,g*1.05,g*1.05),6,4),o,a)}const l=R(n.x-i*.006,n.y-.03,n.z+.024*r),c=R(n.x-i*.012,n.y-.055,n.z+.036*r),h=R(n.x-i*.016,n.y-.075,n.z+.04*r);e.add(ut(l,c,.009*r,.0075*r,6),o,a),e.add(ut(c,h,.0075*r,.0065*r,6),o,a),e.add(ht(h,R(.0065*r,.0068*r,.0065*r),6,4),o,a)}function Ma(e,t,n,i){const a=Jn(e,n).filter(([,o])=>o<=1.43&&o>=t-.001).reverse();return[[0,1.545,.01,i*.82,i*.86],[0,1.49,0,i,i*1.02],[0,1.455,-.005,a[0][3]*.82,a[0][4]*1.05],...a]}function Hs(e,t,n,i){const a=[24,12,9,7][i],o=[14,8,5,4][i],r=[],s=[];for(let c=0;c<=o;c++)for(let h=0;h<=a;h++){const f=-180+360*h/a,d=n*c/o,m=d*Math.PI/180,g=f*Math.PI/180;r.push(Math.sin(m)*Math.sin(g)*jt*e.x,Math.cos(m)*jt*e.y+dt,Math.sin(m)*Math.cos(g)*jt*e.z)}for(let c=0;c<o;c++)for(let h=0;h<a;h++){const f=-180+360*(h+.5)/a,d=n*(c+.5)/o;if(t(f,d))continue;const m=c*(a+1)+h,g=a+1;s.push(m,m+g,m+1,m+1,m+g,m+g+1)}const l=new Bt;return l.setAttribute("position",new lt(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function x1(e,t,n,i=0){const a=t.headwear,o=t.hair,r=t.hat,s=St(Ke),l=R(0,dt,0),c=e.lod,h=c===0,f=(N,S,E,D)=>[N,S,E,D][c],d=f(28,12,8,6),m=(N,S,E,D,V=0,Y=0,K=0)=>{const k=new zt(jt*N,d,f(14,7,5,4),V?Math.PI/2+V:0,V?Math.PI*2-2*V:Math.PI*2,0,S);if(a==="kerchief"&&c<=1){const q=k.getAttribute("position"),J=R(0,.45,-1).normalize(),X=R(1,0,0),pe=new Ne().crossVectors(J,X),H=new Ne;for(let ie=0;ie<q.count;ie++){H.fromBufferAttribute(q,ie);const le=H.length(),G=H.clone().normalize(),te=Math.atan2(G.dot(pe),G.dot(X)),y=zn((G.dot(J)+.5)/1.4),A=(Math.abs(Math.sin(te*3.5+.7))**.4-.7)*(h?.16:.1)*y;H.multiplyScalar(le*(1+A)/le),q.setXYZ(ie,H.x,H.y,H.z)}k.computeVertexNormals()}else if(h&&a!=="hat"){const q=k.getAttribute("position");for(let J=0;J<q.count;J++){const X=q.getX(J),pe=q.getY(J),H=q.getZ(J),ie=Math.atan2(X,H),le=1+.018*Math.sin(ie*9+pe*40)*(1-Math.abs(pe)/(jt*N));q.setXYZ(J,X*le,pe,H*le)}k.computeVertexNormals()}k.scale(Pt.x,Pt.y,Pt.z),k.rotateX(E),k.translate(0,dt+Y,K),e.add(k,D,s,{flat:.95})};if((a==="bare"||a==="cap"||a==="hat")&&(["short","crop","bald"].includes(t.hairStyle)||t.hairStyle==="curly"&&t.sex==="m"))for(const N of[-1,1])e.add(ht(R(N*jt*Pt.x*.97,dt-.008,-.008),R(.012,.025,.017),5,4),Ei(t),s,{flat:.95});const v=e.hair??e,p=t.hairStyle,u=p==="curly",w=a==="coif"||a==="hood"||a==="kerchief",x=a==="cap"||a==="hat",b=t.hair%97+i*.37,P={uv:!0,flat:.95},I=R(jt*Pt.x,jt*Pt.y,jt*Pt.z),O=16777215;if(!w&&p!=="bald"){const N=a1(p,b,{fine:n,curly:u,long:p==="long",fringe:t.hairFront==="fringe",close:u&&t.sex==="m"});if(v.add(ga({centre:l,size:I,edge:N.edge,radius:N.radius,start:x?46:0,lonSeg:f(28,16,8,6),rows:x?f(4,3,1,1):f(10,6,3,2)}),O,s,P),p==="long"&&v.add(f1(l,I,N.edge,n),O,Si(Ve,Ke,1.44,1.5),P),t.hairFront==="locks")for(const S of[-1,1])v.add(l1(l,I,S,34,n),O,s,P)}if(u&&a==="kerchief"&&c<=1){const N=h?34:14,S=E=>{const D=Math.sin(E*127.1+i*3.7)*43758.5453;return D-Math.floor(D)};for(let E=0;E<N;E++){const D=E%2?1:-1,V=E%5===0,Y=D*(V?24+22*S(E):58+52*S(E)),K=V?64+8*S(E+9):84+36*S(E+9),k=K*Math.PI/180,q=Y*Math.PI/180,J=1.06+.04*S(E+17),X=R(Math.sin(k)*Math.sin(q)*jt*Pt.x*J,Math.cos(k)*jt*Pt.y*J+dt,Math.sin(k)*Math.cos(q)*jt*Pt.z*J),pe=.009+.008*S(E+31),H=new At(pe,pe*.42,h?5:3,h?9:6,Math.PI*(1.4+.5*S(E+5)));H.rotateX(S(E+41)*Math.PI),H.rotateY(S(E+43)*Math.PI),H.rotateZ(S(E+47)*Math.PI),H.translate(X.x,X.y,X.z),v.add(H,O,s,P)}}else if(u&&a==="kerchief")for(const N of[[48,112],[-112,-48]])v.add(ga({centre:l,size:I,edge:S=>104+6*Math.abs(Math.sin(S*.2)),radius:(S,E)=>1.08+.05*Math.abs(Math.sin(S*.12)*Math.sin(E*.15)),start:66,span:N,lonSeg:f(8,4,2,2),rows:f(3,2,1,1),repeat:2}),O,s,P);if(p==="bald"&&v.add(ga({centre:l,size:I,edge:N=>100+10*Math.max(0,-Math.cos(N*Math.PI/180))+4*Math.sin(N*.37),radius:(N,S)=>.99+.05*Nn((S-78)/14)+.03*Math.max(0,-Math.cos(N*Math.PI/180)),start:76,span:[42,318],lonSeg:f(21,12,6,4),rows:f(4,2,1,3),repeat:3}),O,s,P),p==="bun"&&!w)for(const N of s1(a==="cap"?R(0,dt-.035,-.125):R(0,dt+.035,-.13),.03,n,new Ge(a==="cap"?.2:-.35,0,0)))v.add(N,O,s,P);if(p==="braid"){const{pieces:N,tie:S}=t.braidBack?Ps(R(0,dt-.085,-.125),R(.005,1.17,-.175),R(0,1.43,-.19),f(12,7,3,2),.036):Ps(R(-.085,dt-.1,-.03),R(-.135,1.19,.15),R(-.14,1.43,.05),f(12,7,3,2),.034);N.forEach((E,D)=>v.add(E,O,D<1?s:St(Ve),P)),e.add(S,t.second,St(Ve),{flat:.8})}if(t.face.beard==="full"&&e.add(ht(R(0,dt-.11,.045),R(.08,.07,.06),f(16,9,5,3),f(10,6,4,3)),o,s,{flat:.92}),a==="hood"&&(e.add(Hs(R(Pt.x*1.42,Pt.y*1.26,Pt.z*1.3),(N,S)=>Math.abs(N)<50&&S>48,150,c),r,s,{flat:.92,m:new Dt().makeTranslation(0,0,-.012)}),e.add(ht(R(0,dt+.04,-.17),R(.05,.1,.06),6,4,new Ge(-1.1,0,0)),r,s),n&&e.add(Zt(R(0,dt-.01,.085),.105,.026,new Ge(-.12,0,0),10,Math.PI*2,R(.95,1.25,1)),r,s,{flat:.88}),e.add(Lt(c===3?za(Ma(t,1.2,.03,.11)):Ma(t,1.2,.03,.11),f(21,12,8,5),{wobble:(N,S)=>1+.04*S*Math.sin(N*7)}),r,Si(Ve,Ke,1.45,1.52),{folds:.1})),a==="coif"&&(e.add(Hs(R(Pt.x*1.1,Pt.y*1.07,Pt.z*1.08),(N,S)=>Math.abs(N)<48&&S>52&&S<150,165,c),r,s,{flat:.95}),e.add(Lt(Ma(t,1.3,.018,.085),f(21,12,8,5),{wobble:(N,S)=>1+.035*S*Math.sin(N*6+1)}),r,Si(Ve,Ke,1.44,1.52),{folds:.08})),a==="kerchief"&&c<=1){const S=Math.PI*.6,E=-.7;m(1.15,S,E,r,0,.006,-.012);{const D=jt*1.17,V=[];for(let Y=0;Y<=12;Y++){const K=Math.PI*(.08+.84*Y/12),k=S-.04;V.push(R(-D*Math.cos(K)*Math.sin(k)*Pt.x,D*Math.cos(k)*Pt.y,D*Math.sin(K)*Math.sin(k)*Pt.z).applyAxisAngle(R(1,0,0),E).add(R(0,dt+.006,-.012)))}e.add(new uc(new x0(V),f(28,14,8,6),.016,f(8,5,4,3)),r,s,{flat:.88})}e.add(ht(R(0,dt-.02,-.105),R(.1,.085,.07),f(16,10,6,4),f(10,6,4,3)),r,s,{flat:.92});for(const D of[-1,1])e.add(ht(R(D*.035,dt+.035,-.15),R(.05,.038,.034),f(14,8,6,4),f(8,6,4,3),new Ge(.4,0,D*.6)),r,s,{flat:.95});e.add(ht(R(0,dt+.02,-.165),R(.03,.03,.026),f(10,6,4,4),f(6,4,3,3)),r,s,{flat:.85});for(const[D,V,Y,K]of[[-.03,.26,.2,1],[.07,.19,.12,1]])e.add(D0([R(D,dt+0,-.16),R(D*1.2,dt-V*.4,-.19),R(D*1.4+.01,dt-V*.75,-.215),R(D*1.6,dt-V,-.225)],Y,f(10,4,2,2),R(0,0,1),h?K:0,.03),r,Si(Ve,Ke,1.44,1.52),{folds:.18})}else if(a==="kerchief"&&(m(1.11,Math.PI*.55,-.75,r,0,.006,-.006),e.add(ht(R(0,dt-.06,-.12),R(.05,.04,.035),6,4),r,s),c<3))for(const N of[-1,1])e.add(ft(R(N*.03,dt-.13,-.135),R(.05,.13,.012),new Ge(.2,0,N*.25)),r,Si(Ve,Ke,1.46,1.5));if(a==="cap")if(t.sex==="f"){if(m(1.13,Math.PI*.5,-.55,r,0,.006,-.005),n)for(const N of[-1,1])e.add(ut(R(N*.1,dt-.01,.01),R(N*.05,dt-.12,.08),.007,.007,4),r,s)}else m(1.12,Math.PI*.36,-.28,r,0,.01,-.006),e.add(ut(R(0,dt+.075,.005),R(0,dt+.11,-.01),.128,.12,f(21,12,6,4)),r,s),e.add(ft(R(0,dt+.07,.11),R(.15,.012,.07),new Ge(.25,0,0)),r,s,{flat:.7});if(a==="hat"){const N=t.prop==="staff",S=t.prop==="herbs"||t.prop==="pole",E=S?.25:.19,D=N?.2:.12,V=dt+.075;e.add(ut(R(0,V,-.01),R(0,V+.016,-.01),E,E*.97,f(28,16,8,5)),r,s,{flat:.85}),e.add(ut(R(0,V+.01,-.01),R(0,V+D,-.015),.118,N?.1:.098,f(21,12,6,4)),r,s,{flat:.95}),n&&e.add(ut(R(0,V+.02,-.01),R(0,V+.045,-.011),.121,.117,12),t.prop==="fiddle"?yn.flame:t.second,s),t.prop==="fiddle"&&e.add(ft(R(.08,V+.1,-.06),R(.015,.18,.04),new Ge(-.5,0,-.5)),yn.flame,s)}}function Ei(e){return new He(e.skin).lerp(new He(11035724),.2).multiplyScalar(.92).getHex()}function Vs(e,t,n){const i=R(t*(e+.008),1.11,0),a=new Dt().makeRotationFromEuler(new Ge(n[0],-t*n[3],t*n[2],"XYZ")).multiply(new Dt().makeRotationX(n[1]));return new Dt().makeTranslation(i.x,i.y-.285,i.z+.01).multiply(a.transpose())}function M1(e,t,n,i){const a=t.prop,o=N0[a]??[],r=o[0]?Vs(i,1,Vo[o[0]]):null,s=o[1]?Vs(i,-1,Vo[o[1]]):null,l=St(ho),c=St(po),h=St(Ve),f=St(rn),d=e.lod===0,m=(x,b,P,I)=>[x,b,P,I][e.lod],g=m(16,8,5,4),v=x=>b=>(x&&b.applyMatrix4(x),b),p=v(r),u=v(s),w=(x,b,P,I)=>e.add(u(ut(R(0,x,.02),R(0,b,.02),P,P*.9,g)),I,c,{flat:.9});switch(a){case"linen":e.add(p(ft(R(0,.02,-.05),R(.17,.03,.2))),xa,l,{flat:.95}),e.add(p(ft(R(.095,-.07,-.05),R(.012,.18,.19),new Ge(0,0,.12))),xa,l,{flat:.85});break;case"sack":e.add(ht(R(-.16,1.47,-.13),R(.13,.18,.11),g,6,new Ge(.3,0,-.6)),11770480,h,{dust:!0,flat:.9}),e.add(ht(R(-.05,1.62,-.1),R(.04,.05,.04),6,4),10783330,h);break;case"ledger":e.add(p(ft(R(-.05,.06,.04),R(.22,.3,.05),new Ge(0,0,.1))),7024162,l,{flat:.9}),e.add(p(ft(R(-.05,.06,.07),R(.2,.28,.012),new Ge(0,0,.1))),14207396,l,{flat:1});break;case"jug":{const x=b=>b.translate(-.02,1.06,.37);e.add(x(Qt(d?[[0,-.11],[.06,-.108],[.085,-.08],[.1,-.02],[.098,.04],[.08,.1],[.052,.14],[.042,.165],[.047,.18],[.05,.19],[.044,.192]]:[[0,-.11],[.085,-.09],[.1,0],[.075,.1],[.045,.16],[.05,.19]],g+(d?8:0))),9395515,h,{flat:.9}),e.lod<=1&&e.add(x(Zt(R(.09,.1,0),.05,.011,new Ge(0,0,-.3),d?14:6,Math.PI*1.25,R(.8,1.1,1))),8672314,h,{flat:.85}),d&&e.add(x(ht(R(0,.188,0),R(.036,.004,.036),12,3)),2759700,h,{flat:1});break}case"lantern":e.add(u(Zt(R(0,-.03,0),.03,.006,new Ge(0,0,0),6)),vi,c),e.add(u(ft(R(0,-.15,0),R(.11,.16,.11))),16762474,c,{flat:1.35}),e.add(u(ft(R(0,-.06,0),R(.13,.025,.13))),vi,c,{flat:.8}),e.add(u(ft(R(0,-.24,0),R(.13,.025,.13))),vi,c,{flat:.8});break;case"satchel":e.add(ft(R(.24,.86,.03),R(.07,.24,.28),new Ge(0,.25,.08)),8148532,f,{flat:.85}),e.add(ft(R(.27,.92,.03),R(.03,.12,.29),new Ge(0,.25,.08)),6833705,f,{flat:.8}),e.add(ft(R(.02,1.2,.148),R(.045,.62,.015),new Ge(.04,0,.75)),6833705,h,{flat:.85}),e.add(ft(R(.02,1.2,-.13),R(.045,.62,.015),new Ge(-.04,0,.75)),6833705,h,{flat:.85});break;case"mortar":e.add(p(Qt([[0,0],[.07,.01],[.085,.07],[.078,.075],[.06,.025]],g)),10327172,l,{flat:.95}),e.add(u(ut(R(0,.02,.02),R(0,.17,0),.016,.012,5)),9142642,c);break;case"bucket":e.add(u(Qt([[0,-.36],[.1,-.36],[.115,-.15],[.112,-.14]],g)),Wn,c,{flat:.9}),e.add(u(Zt(R(0,-.15,0),.11,.007,new Ge(0,0,0),8,Math.PI)),vi,c);break;case"hoop":e.add(p(Zt(R(0,-.22,.03),.24,.014,new Ge(0,Math.PI/2,0),m(32,18,10,6))),vi,l,{flat:.9}),e.add(u(ut(R(0,.03,0),R(0,-.24,.02),.014,.014,5)),Wn,c),e.add(u(ut(R(-.06,-.26,.02),R(.06,-.26,.02),.04,.04,6)),Gi,c);break;case"peel":w(-.55,1.15,.016,Wn),e.add(u(ft(R(0,1.32,.02),R(.3,.36,.016))),10122312,c,{flat:1.05,dust:!0});break;case"shuttle":e.add(u(ht(R(0,0,.05),R(.025,.025,.11),6,4)),10185275,c),e.add(Zt(R(.15,1.36,.02),.07,.03,new Ge(.3,.5,0),8),yn.river,h,{flat:1.05});break;case"loaves":e.add(p(Qt([[0,0],[.13,.01],[.17,.1],[.165,.11]],g,1,.8)),10516554,l,{flat:.95});for(let x=0;x<3;x++)e.add(p(ht(R(-.07+x*.07,.11,x%2*.03),R(.06,.04,.08),m(10,6,5,4),m(6,4,3,3))),12750157,l,{flat:1.05});e.add(p(Zt(R(0,.1,0),.15,.008,new Ge(0,Math.PI/2,0),m(12,8,6,4),Math.PI)),9071166,l);break;case"board":e.add(p(ft(R(-.06,.02,.06),R(.3,.02,.24),new Ge(-.45,0,0))),8018490,l,{flat:.9}),e.add(p(ft(R(-.06,.032,.06),R(.24,.01,.2),new Ge(-.45,0,0))),14734260,l,{flat:1}),e.add(u(ut(R(0,0,0),R(.02,.22,-.02),.005,.004,4)),4208688,c),e.add(u(ht(R(.02,.2,-.02),R(.012,.06,.006),5,4)),15854816,c,{flat:1.1});break;case"scales":e.add(u(ut(R(-.18,-.03,0),R(.18,-.03,0),.007,.007,4)),ei,c);for(const x of[-1,1])e.add(u(ut(R(x*.17,-.03,0),R(x*.17,-.2,0),.003,.003,3)),7037004,c),e.add(u(Qt([[0,-.22],[.07,-.2],[.075,-.19]],8)),ei,c,{flat:1});break;case"tape":for(const x of[-1,1])e.add(ft(R(x*.07,1.27,.15),R(.026,.3,.008),new Ge(.12,0,x*.08)),yn.flame,h,{flat:1.05});e.add(Zt(R(0,1.44,0),.1,.008,new Ge(Math.PI/2-.2,0,0),10),yn.flame,h),e.add(p(ft(R(0,.02,.03),R(.2,.05,.14))),yn.sage,l,{flat:.95}),e.add(ht(R(i+.012,.93,.04),R(.03,.022,.03),6,4),yn.tile,l);break;case"pole":w(-.9,1.9,.022,Gi);break;case"saw":e.add(u(ft(R(0,-.03,.06),R(.03,.1,.11))),Wn,c),e.add(u(ft(R(0,-.07,.38),R(.008,.13,.56),new Ge(-.08,0,0))),9277838,c,{flat:1.1});break;case"keys":e.add(Zt(R(-.2,.87,.09),.07,.009,new Ge(0,.6,0),m(14,10,8,5)),ei,f,{flat:1.1});for(let x=0;x<m(5,3,2,3);x++)e.add(ft(R(-.2-.05+x*.025,.76,.1+x*.012),R(.012,.13,.006),new Ge(0,.6,(x-2)*.12)),ei,f,{flat:1.1});e.add(u(ft(R(0,-.02,.07),R(.012,.012,.16))),ei,c,{flat:1.1}),e.add(u(Zt(R(0,-.02,-.02),.03,.007,new Ge(0,Math.PI/2,0),6)),ei,c,{flat:1.1});break;case"broom":w(-.75,.55,.014,Wn),e.add(u(Qt([[.02,-.72],[.09,-.95],[0,-.97]],g)),10586706,c,{flat:.95});break;case"fiddle":e.add(p(ht(R(0,-.27,.03),R(.1,.17,.035),g,6)),9390630,l,{flat:1.05}),e.add(p(ft(R(0,-.06,.03),R(.03,.2,.03))),3811871,l),e.add(u(ut(R(0,.02,.02),R(0,-.58,.06),.006,.005,4)),5913894,c);break;case"bolt":e.add(p(ut(R(0,0,-.28),R(0,0,.32),.075,.075,g)),14996912,l,{flat:1}),e.add(p(ft(R(0,-.17,.25),R(.018,.32,.18),new Ge(.1,0,0))),yn.teal,l,{flat:1});break;case"whip":w(-.15,.9,.012,Gi),e.add(u(ut(R(0,.9,.02),R(.15,1.05,-.2),.005,.004,3)),3877920,c),e.add(u(ut(R(.15,1.05,-.2),R(.25,.8,-.35),.004,.003,3)),3877920,c);break;case"candles":e.add(u(ut(R(-.12,-.03,0),R(.12,-.03,0),.008,.008,4)),Wn,c);for(let x=0;x<m(5,3,2,3);x++){const b=-.1+x*(.2/(m(7,4,2,3)-1)),P=.26+x%2*.05;e.add(u(ut(R(b,-.04,0),R(b*1.15,-.04-P,.01),.019,.023,6)),15785902,c,{flat:1.1})}break;case"rope":e.add(Zt(R(0,1.17,.02),.2,.035,new Ge(.15,0,.75),m(24,14,8,5)),g1,h,{flat:.95}),e.add(Zt(R(0,1.17,.02),.17,.03,new Ge(.15,.1,.75),m(24,14,8,5)),9401936,h,{flat:.95});break;case"scroll":e.add(u(ut(R(-.14,.01,.04),R(.14,.01,.04),.026,.026,g)),14997170,c,{flat:1.05}),e.add(Qt([[0,.74],[.025,.76],[.02,.86],[.012,.88]],6),3090981,f,{m:new Dt().makeTranslation(-.19,0,.1)});break;case"spade":w(-.45,.75,.017,Wn),e.add(u(ft(R(0,-.6,.02),R(.19,.27,.02))),7171688,c,{flat:1}),e.add(u(ut(R(-.06,.78,.02),R(.06,.78,.02),.014,.014,4)),Wn,c);break;case"laundry":e.add(Qt([[0,0],[.17,.01],[.2,.17],[.19,.18]],g,1,.75),11111001,f,{m:new Dt().makeTranslation(.3,.83,.06),flat:.95}),e.add(ht(R(.3,1,.06),R(.16,.06,.12),g,5),xa,f,{flat:1.05});break;case"staves":for(let x=0;x<m(10,6,3,3);x++)e.add(ft(R(-.05+x*.03,1.25,-.17-x%2*.03),R(.05,.95,.018),new Ge(.08,0,.55+x*.02)),10253639,h,{flat:.95});e.add(ft(R(.02,1.25,-.2),R(.25,.03,.07),new Ge(0,0,.55)),vi,h);break;case"herbs":e.add(p(Qt([[0,0],[.16,.01],[.19,.07],[.18,.08]],g,1,.65)),10189384,l,{flat:.95});for(let x=0;x<m(5,3,2,3);x++)e.add(p(ht(R(-.1+x*.05,.1,x%2*.03-.01),R(.04,.07,.04),5,4)),[6257214,8227914,9071264][x%3],l,{flat:1});break;case"staff":w(-.95,1,.018,Gi),e.add(u(ht(R(0,1.03,.02),R(.035,.04,.035),6,5)),ei,c,{flat:1.1});break;case"bell":e.add(p(Qt([[0,-.03],[.03,-.05],[.055,-.12],[.085,-.2],[0,-.2]],g)),10581820,l,{flat:1.1}),e.add(u(ut(R(0,.02,0),R(0,-.2,.02),.012,.012,4)),Wn,c),e.add(u(ft(R(0,-.22,.02),R(.1,.04,.04))),vi,c);break;case"book":e.add(p(ft(R(-.04,.05,.04),R(.17,.23,.045),new Ge(-.2,0,.1))),4017994,l,{flat:.95}),w(-.83,.05,.014,Gi);break}}let _i=null;function b1(){if(_i)return _i;const e=document.createElement("canvas"),t=128;e.width=e.height=t;const n=e.getContext("2d");n.fillStyle="#ebebeb",n.fillRect(0,0,t,t);let i=9173;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);n.lineCap="round";for(let o=0;o<150;o++){const r=a()*t,s=a()*t,l=14+a()*30,c=Math.PI/2+(a()-.5)*.5,h=a()>.5;n.strokeStyle=h?"rgba(255,250,240,"+(.05+a()*.08)+")":"rgba(60,50,45,"+(.03+a()*.05)+")",n.lineWidth=4+a()*7;for(const f of[-t,0,t])for(const d of[-t,0,t])n.beginPath(),n.moveTo(r+f,s+d),n.lineTo(r+f+Math.cos(c)*l,s+d+Math.sin(c)*l),n.stroke()}return _i=new ci(e),_i.colorSpace=_n,_i.wrapS=_i.wrapT=Pn,_i}class S1{canvas=document.createElement("canvas");ctx;tex;eyes=0;mouth=0;scale=1;look;id;constructor(t,n){this.look=t,this.id=n,this.canvas.width=Ds,this.canvas.height=Ns,this.ctx=this.canvas.getContext("2d"),this.tex=new ci(this.canvas),this.tex.colorSpace=_n,this.tex.anisotropy=4,this.paint()}paint(){d1(this.ctx,this.look,this.id,this.eyes,this.mouth);const t=u1(this.id,()=>this.paint());t&&h1(this.ctx,this.look,t,this.id,this.eyes,this.mouth),this.tex.needsUpdate=!0}set(t,n){return t===this.eyes&&n===this.mouth?!1:(this.eyes=t,this.mouth=n,this.paint(),!0)}sharpen(){this.scale!==2&&(this.scale=2,this.canvas.width=Ds*2,this.canvas.height=Ns*2,this.tex.dispose(),this.tex.image=this.canvas,this.paint())}}const Ws=()=>({r:Array.from({length:11},()=>[0,0,0]),hy:0,hx:0}),ks={fold:(e,t)=>{Ee(e,1,-.35+.15*Math.sin(t*1.6),-1.35,-.15),Ee(e,-1,-.45+.2*Math.sin(t*1.6+1),-1.2+.25*Math.sin(t*1.6),.15),e.r[Ve][0]+=.12,e.r[Ke][0]+=.2},scoop:(e,t)=>{const n=Math.sin(t*1.5);Ee(e,1,-.5-.35*n,-.7,-.1),Ee(e,-1,-.5-.35*n,-.7,.1),e.r[Ve][0]+=.3+.15*n,e.r[Ke][0]-=.1},write:(e,t)=>{Ee(e,1,-.3,-1.3,-.08),Ee(e,-1,-.45+.04*Math.sin(t*7),-1.35+.06*Math.sin(t*5.3),.2),e.r[Ke][0]+=.35},wipe:(e,t)=>{Ee(e,1,-.45,-1.2,-.15),Ee(e,-1,-.55+.12*Math.cos(t*3),-1.25+.12*Math.sin(t*3),.25),e.r[Ke][0]+=.15},lamp:(e,t)=>{Ee(e,-1,-1.2+.08*Math.sin(t*1.2),-.5,.05),e.r[Ke][0]-=.25},carry:(e,t)=>{Ee(e,1,-.2,-1.4,.05),Ee(e,-1,-.15,-.3,.1),e.r[Ve][1]+=.08*Math.sin(t*.6)},grind:(e,t)=>{Ee(e,1,-.3,-1.3,-.12),Ee(e,-1,-.35+.1*Math.cos(t*3.4),-1.25+.12*Math.sin(t*3.4),.3),e.r[Ke][0]+=.3},scrub:(e,t)=>{const n=Math.sin(t*3.2);Ee(e,-1,-.8+.3*n,-.5,.1),Ee(e,1,-.5,-.6,.05),e.r[Ve][0]+=.45,e.r[Ve][1]+=.1*n},hammer:(e,t)=>{const n=Math.max(0,Math.sin(t*3.4));Ee(e,-1,-.6-.9*n,-1.2+.4*n,.1),Ee(e,1,-.45,-.9,-.1),e.r[Ve][0]+=.25,e.r[Ke][0]+=.3},peel:(e,t)=>{const n=Math.sin(t*1.4);Ee(e,-1,-.5-.35*n,-1+.3*n,.1),Ee(e,1,-.5-.3*n,-.8,-.2),e.r[Ve][0]+=.15+.08*n},weave:(e,t)=>{const n=Math.sin(t*2.2);Ee(e,-1,-.6,-1+.25*n,-.1+.45*n),Ee(e,1,-.6,-1,.1),e.r[Ke][0]+=.25,e.r[Ke][1]+=.2*n},give:(e,t)=>{const n=.5+.5*Math.sin(t*.9);Ee(e,1,-.4-.6*n,-1.2+.6*n,-.1),e.r[Ve][0]+=.1*n},weigh:(e,t)=>{Ee(e,-1,-1.05+.04*Math.sin(t*1.3),-.75,.05),Ee(e,1,-.3,-1.2,-.1),e.r[Ke][0]-=.12},sew:(e,t)=>{const n=Math.max(0,Math.sin(t*2.4));Ee(e,1,-.35,-1.3,-.12),Ee(e,-1,-.45-.35*n,-1.25+.5*n,.25-.4*n),e.r[Ke][0]+=.35},pole:(e,t)=>{const n=Math.sin(t*1.1);Ee(e,-1,-.6-.25*n,-.7+.3*n,.1),Ee(e,1,-.7-.25*n,-.5,-.25),e.r[Ve][0]+=.2+.15*n},saw:(e,t)=>{const n=Math.sin(t*3);Ee(e,-1,-.55+.35*n,-.75-.35*n,.05),Ee(e,1,-.4,-.6,.05),e.r[Ve][0]+=.4,e.r[Ke][0]+=.2},keys:(e,t)=>{Ee(e,-1,-.55,-1.25+.15*Math.sin(t*5),.1),e.r[Ke][0]+=.3},sweep:(e,t)=>{const n=Math.sin(t*2.2);Ee(e,-1,-.45,-.9,.25+.3*n),Ee(e,1,-.6,-.8,-.3+.25*n),e.r[Ve][0]+=.3,e.r[Ve][1]+=.25*n},fiddle:(e,t)=>{const n=Math.sin(t*2.6);Ee(e,1,-1.3,-1.6,.35),Ee(e,-1,-.6,-1+.5*n,.25+.3*n),e.r[Ke][2]+=.25,e.r[Ke][1]+=.3,e.r[Ve][1]+=.08*n},show:(e,t)=>{const n=.5+.5*Math.sin(t*1.1);Ee(e,1,-.5-.5*n,-.6,.05),Ee(e,-1,-.6-.4*n,-.6,-.05)},whip:(e,t)=>{const n=Math.max(0,Math.sin(t*1.6));Ee(e,-1,-.5-1.2*n,-1+.6*n,.1)},dip:(e,t)=>{const n=Math.sin(t*1.5);Ee(e,-1,-.5-.2*n,-.9-.3*n,.05),Ee(e,1,-.4,-1.1,-.1),e.r[Ve][0]+=.25,e.r[Ke][0]+=.25},twist:(e,t)=>{const n=Math.sin(t*4);Ee(e,1,-.55,-1.1+.2*n,-.1),Ee(e,-1,-.55,-1.1-.2*n,.1),e.r[ho][1]+=.6*n,e.r[po][1]-=.6*n,e.r[Ke][0]+=.2},dig:(e,t)=>{const n=Math.sin(t*1.3);Ee(e,-1,-.7-.35*n,-.6,.05),Ee(e,1,-.8-.3*n,-.4,-.3),e.r[Ve][0]+=.45+.2*n,e.r[Yn][0]-=.25,e.r[Ti][0]+=.3},wring:(e,t)=>{const n=Math.sin(t*2.5);Ee(e,1,-.55,-1.05,-.18),Ee(e,-1,-.55,-1.05,.18),e.r[ho][1]+=.7*n,e.r[po][1]+=.7*n,e.r[Ve][0]+=.15},tap:(e,t)=>{const n=Math.max(0,Math.sin(t*2));Ee(e,-1,-.35-.25*n,-1+.2*n,.1),e.r[Ke][0]+=.15},read:(e,t)=>{Ee(e,1,-.6,-1.2,-.2),Ee(e,-1,-.3,-1,.1),e.r[Ke][0]+=.4+.03*Math.sin(t*.5)}};function Ee(e,t,n,i,a,o=0){const r=t>0?Go:Ho,s=t>0?ho:po;e.r[r][0]=n,e.r[r][1]=-t*o,e.r[r][2]=t*a,e.r[s][0]=i}class E1{g=new gn;bones=[];levels=[];level=1;held=0;head;face;look;material;headMaterial;hairMaterial;skeleton;shadows=!0;cur=Ws();yaw=0;headYaw=0;headPitch=0;phase=0;nextBlink=2;blinkT=-1;mouthT=0;stand=null;aimed=!1;id;constructor(t){this.id=t;const n=this.look=Us[t%Us.length];this.nextBlink=1+t*.37%3;const i=Qo(n),a=i.sx,o=i.lx,r=[[-1,R(0,.95,0)],[rn,R(0,.18,0)],[Ve,R(0,zs-1.13,0)],[Ve,R(a,i.shoulderY-1.13,0)],[Go,R(.006,i.elbowY-i.shoulderY,.006)],[Ve,R(-a,i.shoulderY-1.13,0)],[Ho,R(-.006,i.elbowY-i.shoulderY,.006)],[rn,R(o,i.hipY-.95,0)],[Xn,R(0,i.kneeY-i.hipY,.012)],[rn,R(-o,i.hipY-.95,0)],[Yn,R(0,i.kneeY-i.hipY,.012)]];for(const[s,l]of r){const c=new cc;c.position.copy(l),s>=0&&this.bones[s].add(c),this.bones.push(c)}this.bones[Ke].rotation.order="YXZ",this.bones[Ve].rotation.order="YXZ",this.g.add(this.bones[rn]),this.g.updateMatrixWorld(!0),this.skeleton=new fc(this.bones),this.bones[Ke].scale.setScalar(n.headScale??1),this.bones[Ke].position.y-=n.neckDrop??0,this.material=new Jt({vertexColors:!0,map:b1(),roughness:.9,side:Ut}),this.hairMaterial=new Jt({vertexColors:!0,map:c1(n.hair,n.hairStyle==="curly",t),alphaTest:.42,side:Ut,roughness:.78});for(const s of[1,2,3])this.ensure(s);this.levels[1].body.visible=!0,this.levels[1].hair&&(this.levels[1].hair.visible=!0),this.face=new S1(n,t),this.headMaterial=new Jt({map:this.face.tex,roughness:.85}),this.head=new pt(this.levels[1].head,this.headMaterial),this.head.castShadow=!0,this.head.position.set(0,-zs,0),this.bones[Ke].add(this.head),this.g.scale.setScalar(n.tall*.98)}ensure(t){const n=this.levels[t];if(n)return n;const i=v1(this.look,this.id,t),a=m1(this.look,t),o=new Vr(i.build(),this.material),r=[o];let s;i.hair?.triangles&&(s=new Vr(i.hair.build(),this.hairMaterial),r.push(s));for(const c of r)c.bind(this.skeleton,new Dt),c.castShadow=this.shadows,c.frustumCulled=!0,c.boundingSphere=new _0(R(0,.9,0),1.6),c.visible=!1,this.g.add(c);const l={body:o,hair:s,head:a,triangles:i.triangles+(i.hair?.triangles??0)+a.index.count/3};return this.levels[t]=l,l}get triangles(){return this.levels[this.level].triangles}trianglesAt(t){return this.ensure(t).triangles}setLod(t){const n=t===!0?2:t===!1?1:t;if(n===this.level)return;const i=this.levels[this.level],a=this.ensure(n);i.body.visible=!1,i.hair&&(i.hair.visible=!1),a.body.visible=!0,a.hair&&(a.hair.visible=!0),this.head.geometry=a.head,this.level=n,this.held=0}setShadows(t){this.shadows=t;for(const n of this.levels)n&&(n.body.castShadow=t);this.head.castShadow=t}setAimed(t){this.aimed=t;for(const n of[this.material,this.headMaterial,this.hairMaterial])n.emissive.set(t?5914918:0),n.emissiveIntensity=t?.55:1}faceTick(t,n,i){this.nextBlink-=t,this.nextBlink<=0&&(this.blinkT=0,this.nextBlink=2.2+(this.id*1.7+performance.now()*.0013)%3.6);let a=0;this.blinkT>=0&&(this.blinkT+=t,a=this.blinkT<.05?1:this.blinkT<.12?2:this.blinkT<.17?1:0,this.blinkT>=.17&&(this.blinkT=-1));let o=0;if(n){this.mouthT+=t;const r=Math.floor(this.mouthT*9);o=[1,2,1,0,2,1,1,0,2,0][(r+this.id)%10]}return i?this.face.set(a,o):!1}animate(t){const n=this.look,i=Ws(),a=t.motion?t.t+this.id*1.37:this.id*1.37,o=N0[n.prop]??[],r=n.stoop;Ee(i,1,.07,-.3,.05,.25),Ee(i,-1,.07,-.3,.05,.25),i.r[Ve][0]=.1*r,i.r[Ke][0]=-.12*r,r>0&&(i.r[Xn][0]=-.05*r,i.r[Yn][0]=-.05*r,i.r[bi][0]=.08*r,i.r[Ti][0]=.08*r);const s=(f=!1,d=!1)=>{o[0]&&!d&&Ee(i,1,...Vo[o[0]]),o[1]&&!f&&Ee(i,-1,...Vo[o[1]])},l=t.mode;if(l==="walk"){const f=t.phase,d=n.garment==="dress"||n.garment==="cloak"&&n.sex==="f"&&!n.short,m=d?.36:.46,g=Math.sin(f),v=Math.cos(f);i.r[Xn][0]=-m*g-.05,i.r[Yn][0]=m*g-.05,i.r[bi][0]=.15+.55*Math.max(0,-Math.sin(f-.9)),i.r[Ti][0]=.15+.55*Math.max(0,Math.sin(f-.9)),i.hy=-.025*Math.abs(v)+.01,i.r[rn][1]=.08*g,i.r[Ve][1]=-.1*g,i.r[Ve][0]+=.05,Ee(i,1,.32*g,-.25-.15*Math.max(0,-g),.08),Ee(i,-1,-.32*g,-.25-.15*Math.max(0,g),.08),s(),(n.prop==="satchel"||n.prop==="staves"||n.prop==="sack")&&Ee(i,-1,-.2,-1.3,.05)}else if(l==="sit"){const f=t.seat??.48;i.hy=f+.07-.95,i.r[Xn][0]=-1.5,i.r[Yn][0]=-1.5,i.r[bi][0]=1.45,i.r[Ti][0]=1.45,i.r[Xn][2]=.06,i.r[Yn][2]=-.06,i.r[Ve][0]=.12+.12*r,Ee(i,1,-.45,-.95,-.05),Ee(i,-1,-.45,-.95,.05),t.motion&&(i.r[Ve][0]+=.015*Math.sin(a*1.4)),["read","sew","write","weave","fiddle"].includes(n.work)?ks[n.work](i,a,1):s()}else if(l==="work")s(),ks[n.work](i,a,1),i.hx=.012*Math.sin(a*.7);else if(l==="talk"){s(!1,!1);const f=o[1]?o[0]?0:1:-1;if(f!==0){const d=f;Ee(i,d,-.35+.12*Math.sin(a*2.1),-1+.3*Math.sin(a*2.7),d*-.1)}i.r[Ke][0]+=.04*Math.sin(a*2.3),i.hx=.015*Math.sin(a*.6)}else if(l==="listen")Ee(i,1,-.12,-.95,.02,.75),Ee(i,-1,-.12,-.95,.02,.75),s(),i.r[Ke][2]=.08,i.hx=.02*Math.sin(a*.5);else if(l==="give")s(!0),Ee(i,-1,-1.15,-.35,-.1),i.r[Ve][0]+=.12;else if(l==="carry")Ee(i,1,-.3,-1.4,.05,.4),Ee(i,-1,-.3,-1.4,.05,.4),s();else{s();const f=Math.sin(a*.45);i.hx=.028*f,i.r[rn][2]=-.035*f,i.r[Ve][2]=.03*f,i.r[f>0?Ti:bi][0]+=.12*Math.abs(f),i.r[f>0?Yn:Xn][0]-=.06*Math.abs(f),i.r[Ve][0]+=.012*Math.sin(a*1.6),i.r[Ke][1]+=.18*Math.sin(a*.21)}l==="lean"&&(i.r[Ve][0]-=.06,i.r[Xn][0]=-.25,i.r[bi][0]=.35),i.r[Ke][1]+=t.look,i.r[Ke][0]+=t.lookUp,t.speaking&&(i.r[Ke][0]+=.03*Math.sin(t.t*5.1));const c=1-Math.exp(-t.dt*(l==="walk"?18:7)),h=this.cur;for(let f=0;f<11;f++)for(let d=0;d<3;d++)h.r[f][d]+=(i.r[f][d]-h.r[f][d])*c;h.hy+=(i.hy-h.hy)*c,h.hx+=(i.hx-h.hx)*c;for(let f=0;f<11;f++){const d=this.bones[f],m=h.r[f];d.rotation.x=m[0],d.rotation.y=m[1],d.rotation.z=m[2]}this.bones[rn].position.set(h.hx,.95+h.hy,0)}settle(t){this.animate({...t,dt:10})}}function w1(e){return new E1(e)}const Wt=Math.PI,T1=.63,A1=1.05,Xs=[{name:"at the counter",x:.55,z:-1.35,face:Wt-.55,pose:"work",owner:!0},{name:"by the lantern",x:-1.15,z:-1.15,face:.55,pose:"idle"},{name:"at the side table",x:1.75,z:.75,face:Wt/2,pose:"work",owner:!0},{name:"on the bench",x:-3.1,z:-.98,face:0,pose:"sit",seat:T1},{name:"near the door",x:1.6,z:2.6,face:-2.6,pose:"listen"}],Ys={cloth:e=>[{name:"at the table",x:1.15,z:-.55,face:-Wt/2,pose:"work",owner:!0},e[1],{name:"by the curtain",x:-2,z:.2,face:.6,pose:"listen"},e[3],e[4]],oven:e=>[{name:"at the oven",x:-1.4,z:-1.6,face:-2.4,pose:"work",owner:!0},e[0],{name:"by the loaves",x:1.2,z:-1.2,face:-.4,pose:"idle"},e[2],e[4]],jars:e=>[{name:"at the shelves",x:2.85,z:-1.8,face:Wt/2,pose:"work",owner:!0},e[0],e[1],e[3],e[4]],bell:e=>[{name:"by the bell frame",x:-1.35,z:-1,face:-.9,pose:"work",owner:!0},e[0],e[2],e[3],e[4]],weaver:e=>[{name:"at the loom",x:-2.6,z:.25,face:Wt,pose:"work",owner:!0},e[0],e[2],{name:"by the window",x:.9,z:-1.1,face:.3,pose:"idle"},e[4]],bed:e=>[e[0],e[1],{name:"on the bed edge",x:-2.15,z:1.5,face:Wt/2,pose:"sit",seat:A1-.42},e[2],e[4]],wheel:e=>[{name:"by the millstone",x:.6,z:-1.6,face:.2,pose:"work",owner:!0},e[1],e[3],{name:"by the sacks",x:-2.9,z:2.2,face:1.2,pose:"idle"},e[4]],bath:e=>[{name:"by the tub",x:-1.5,z:2.6,face:-2.2,pose:"work",owner:!0},e[0],{name:"at the basin",x:1.3,z:-1.4,face:.4,pose:"idle"},e[2],e[4]]};function y1(e){let t=Xs;const n=e.id==="weaver"?"weaver":["lodgings","widow","inn"].includes(e.id)?"bed":e.kind??"";return Ys[n]&&(t=Ys[n](Xs)),t}function R1(e){const t=e.door??1,n=t>0?Wt/2:-Wt/2;return[{name:"in the doorway",x:e.x+t*5.4,z:e.z+.2,face:n,pose:"idle",owner:!0},{name:"beside the door",x:e.x+t*5.55,z:e.z-2.4,face:n-t*.35,pose:"lean"},{name:"on the step",x:e.x+t*7.1,z:e.z+1.5,face:-n+t*.5,pose:"talk"},{name:"at the corner",x:e.x+t*6.4,z:e.z+4.4,face:n-t*.7,pose:"listen"},{name:"in the lane",x:e.x+t*8.2,z:e.z-1,face:-n-t*.3,pose:"idle"}]}const C1={market:[{name:"behind the stall",x:-8,z:-3.45,face:0,pose:"work",owner:!0},{name:"behind the far stall",x:7,z:-3.45,face:0,pose:"work",owner:!0},{name:"on the bench",x:.3,z:-7.05,face:0,pose:"sit",seat:.62},{name:"at the stall",x:-7.2,z:-.35,face:Wt+.3,pose:"talk"},{name:"by the fountain stones",x:2.6,z:.8,face:-2.4,pose:"listen"}],gate:[{name:"by the gate post",x:2.5,z:63.2,face:Wt,pose:"idle",owner:!0},{name:"under the arch",x:-1.8,z:71.2,face:Wt-.4,pose:"lean"},{name:"on the bench",x:-5.3,z:55.95,face:Wt,pose:"sit",seat:.51},{name:"by the lodge wall",x:-3.2,z:66.5,face:2.4,pose:"talk"}],bridge:[{name:"on the bank",x:-28.4,z:-7.8,face:-Wt/2,pose:"work",owner:!0},{name:"at the bridge rail",x:-33.2,z:-4.95,face:Wt,pose:"lean"},{name:"at the bridge end",x:-28.2,z:-1.2,face:-Wt/2-.4,pose:"idle"},{name:"on the bridge",x:-36.4,z:-2.1,face:.6,pose:"talk"}],cemetery:[{name:"among the graves",x:-25.2,z:-76.3,face:.3,pose:"work",owner:!0},{name:"by the churchyard gate",x:-23.8,z:-68.2,face:Wt-.3,pose:"idle"},{name:"under the yew",x:-32.6,z:-69.3,face:-.7,pose:"lean"},{name:"on the path",x:-20.6,z:-70.4,face:-Wt/2,pose:"listen"}]};function P1(e){return C1[e.id]??R1(e)}function I1(e,t,n){const i=Math.floor(t/4)+1,a=t%4*(Wt/2)+i*.6,o=n?1.1+i*.5:1.3+i*.8;let r=e.x+Math.sin(a)*o,s=e.z+Math.cos(a)*o;return n&&(r=Math.max(-3.4,Math.min(3.4,r)),s=Math.max(-1.2,Math.min(3.4,s))),{name:"nearby",x:r,z:s,face:Math.atan2(e.x-r,e.z-s),pose:t%2?"listen":"talk"}}function U1(e,t,n,i){const a=t?y1(e):P1(e),o=new Map,r=new Set,s=[...n].sort((l,c)=>+(i(c)===e.id)-+(i(l)===e.id)||l-c);for(const l of s){const c=i(l)===e.id;let h=a.findIndex((f,d)=>!r.has(d)&&(c?!0:!f.owner));if(h<0&&(h=a.findIndex((f,d)=>!r.has(d))),h>=0){r.add(h);const f=a[h];o.set(l,{...f,pose:f.pose==="work"&&!c?"idle":f.pose})}else o.set(l,I1(t?{x:0,z:.8}:a[a.length-1],o.size-a.length,t))}return o}const er={value:0},$n={fog:{value:new He(14136720)},light:1,tickers:[]},D1=(()=>{const e=new He(14136720);return e.r*.3+e.g*.59+e.b*.11})(),Qn=[{x:0,w:6},{x:-7,w:3.4},{x:9,w:3.4},{x:36,w:3.4},{x:-42,w:2.6}],ji=[-58,-3,44],Qi=3.4,Ao=-42,yo=36,et={x0:-11.5,x1:11,z0:-19,z1:11},io={x0:-40,x1:-30,water:-.95,bed:-1.8},Oi=-84,Fi=71.5,to=(e,t,n=0)=>e>et.x0-n&&e<et.x1+n&&t>et.z0-n&&t<et.z1+n,Ro=e=>e>io.x0-.6&&e<io.x1+.6;function N1(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#3e3a33",t.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){let a=-Math.floor(re()*40);for(;a<512;){const o=40+Math.floor(re()*22),r=105+re()*55,s=re()*14;t.fillStyle=`rgb(${r+s},${r+s*.4},${r-8})`,t.beginPath(),t.roundRect(a+3,i+3,o-5,27,7),t.fill(),t.fillStyle="rgba(255,244,220,.12)",t.fillRect(a+7,i+5,o-14,4),t.fillStyle="rgba(20,16,10,.18)",t.fillRect(a+6,i+24,o-12,3),a+=o}}for(let i=0;i<7e3;i++)t.fillStyle=re()>.5?"#ffffff0c":"#1a140c12",t.fillRect(re()*512,re()*512,2,2);const n=new ci(e);return n.colorSpace=_n,n.wrapS=n.wrapT=Pn,n.anisotropy=4,n}function L0(e){return e.onBeforeCompile=t=>{t.uniforms.wet=er,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float wet;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix(1., .64, wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .34, wet * .85);`)},e.customProgramCacheKey=()=>"wet-ground",e}function O0(e,t,n){const i=[],a=[],o=[],r=[];for(const[l,c,h,f]of e){const d=i.length/3;for(const[m,g]of[[l,c],[l,f],[h,f],[h,c]])i.push(m,t,g),a.push(m/n,-g/n),o.push(0,1,0);r.push(d,d+1,d+2,d,d+2,d+3)}const s=new Bt;return s.setAttribute("position",new lt(i,3)),s.setAttribute("normal",new lt(o,3)),s.setAttribute("uv",new lt(a,2)),s.setIndex(r),s}function ba(e,t,n,i,a){const o=L0(new Jt({map:i,color:a,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),r=new pt(O0(e,t,n),o);return r.receiveShadow=!0,r}const ni={vp:`
#include <fog_pars_vertex>
`,v:`
#include <fog_vertex>
`,fp:`
#include <fog_pars_fragment>
`,f:`
#include <fog_fragment>
`};function qs(e){const t={value:0},n={value:new He(14136720)},i={value:new He(ap)};return{m:new en({fog:!0,transparent:!!e.puddle,depthWrite:!e.puddle,polygonOffset:!!e.puddle,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...Xa.clone(ve.fog),time:t,sky:n,deep:i,wet:er,flow:{value:e.flow}},vertexShader:`varying vec3 wp,vp;varying vec2 vUv;${ni.vp}
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;vp=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;${ni.v}}`,fragmentShader:`varying vec3 wp,vp;varying vec2 vUv;uniform float time,wet,flow;uniform vec3 sky,deep;${ni.fp}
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
${ni.f}
#include <colorspace_fragment>
}`}),time:t,sky:n}}function Ks(e,t,n){e.onBeforeRender=(i,a)=>{n()||(t.time.value=performance.now()/1e3),a.fog&&t.sky.value.copy(a.fog.color)}}function L1(){const e=new Bo().load("/art/backdrops/backdrop-cathedral-mist.webp");return e.colorSpace=_n,e.wrapS=Pn,e}function O1(e){const t=[{r:175,h:46,rep:8,file:"hills-far",fade:.6,shift:0},{r:142,h:38,rep:7,file:"hills-near",fade:.42,shift:.37},{r:112,h:30,rep:6,file:"hills-near",fade:.22,shift:.71}],n=$n.fog,i={value:1};for(const p of t){const u=[],w=[],x=[];for(let S=0;S<=160;S++){const E=S/160*Math.PI*2,D=Math.sin(E)*p.r,V=-5-Math.cos(E)*p.r,Y=S/160*p.rep+p.shift;if(u.push(D,-2,V,D,p.h-2,V),w.push(Y,0,Y,1),S){const K=S*2-2;x.push(K,K+1,K+3,K,K+3,K+2)}}const P=new Bt;P.setAttribute("position",new lt(u,3)),P.setAttribute("uv",new lt(w,2)),P.setIndex(x);const I=new Bo().load(`/art/backdrops/backdrop-${p.file}.webp`);I.colorSpace=_n,I.wrapS=Pn;const O=new en({side:Ut,uniforms:{fogc:n,light:i,map:{value:I},fade:{value:p.fade}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;uniform float light;uniform float fade;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vUv);if(t.a<.4)discard;
float f=fade+(1.-fade)*.7*(1.-smoothstep(.0,.45,vUv.y));
gl_FragColor=vec4(mix(t.rgb*light,fogc,f),1.);
#include <colorspace_fragment>
}`}),N=new pt(P,O);N.renderOrder=-1,N.frustumCulled=!1,e.add(N)}$n.tickers.push(()=>i.value=Math.min(1.1,$n.light));{const p=[],u=[],w=[];for(let N=0;N<=96;N++){const S=N/96*Math.PI*2,E=Math.sin(S)*104,D=-5-Math.cos(S)*104,V=N/96*6;if(p.push(E,-1,D,E,11,D),u.push(V,0,V,1),N){const Y=N*2-2;w.push(Y,Y+1,Y+3,Y,Y+3,Y+2)}}const P=new Bt;P.setAttribute("position",new lt(p,3)),P.setAttribute("uv",new lt(u,2)),P.setIndex(w);const I=new Bo().load("/art/backdrops/backdrop-mist.webp");I.colorSpace=_n,I.wrapS=Pn;const O=new pt(P,new en({transparent:!0,depthWrite:!1,side:Ut,uniforms:{fogc:n,map:{value:I}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vUv);
gl_FragColor=vec4(mix(t.rgb,fogc,.6),t.a*.7);
#include <colorspace_fragment>
}`}));O.renderOrder=2,O.frustumCulled=!1,e.add(O)}const a=[],o=[],r=[],s=[],l=new He,c=(p,u,w,x,b)=>(a.push(p,u,w),o.push(b,x),r.push(l.r,l.g,l.b),a.length/3-1);l.set(5659720);const h=96;let f=[];for(let p=0;p<=h;p++){const u=p/h*Math.PI*2,w=Math.sin(u),x=-Math.cos(u),b=[c(w*88,-.35,-5+x*88,1,.3),c(w*114,-.35,-5+x*114,1,.8)];p&&s.push(f[0],b[0],b[1],f[0],b[1],f[1]),f=b}const d=new Bt;d.setAttribute("position",new lt(a,3)),d.setAttribute("uv",new lt(o,2)),d.setAttribute("tint",new lt(r,3)),d.setIndex(s);const m=new en({side:Ut,uniforms:{fogc:n,light:i},vertexShader:"attribute vec3 tint;varying vec2 vUv;varying vec3 vTint;void main(){vUv=uv;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vTint;uniform vec3 fogc;uniform float light;
void main(){float fade=vUv.x;float f=fade+(1.-fade)*.85*(1.-smoothstep(.0,.6,vUv.y));
gl_FragColor=vec4(mix(vTint*light,fogc,f),1.);
#include <colorspace_fragment>
}`}),g=new pt(d,m);g.renderOrder=-1,g.frustumCulled=!1,e.add(g);const v=new pt(new Xt(240,16),new en({transparent:!0,depthWrite:!1,uniforms:{fogc:n,map:{value:L1()}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;uniform sampler2D map;
void main(){vec4 t=texture2D(map,vec2(vUv.x*2.,vUv.y));
float a=t.a*.85*smoothstep(0.,.25,vUv.x)*smoothstep(1.,.75,vUv.x);
gl_FragColor=vec4(mix(t.rgb,fogc*1.04,.55),a);
#include <colorspace_fragment>
}`}));v.position.set(-3,6.5,-97),v.renderOrder=3,e.add(v)}function F1(e,t){const i=new Float32Array(1280),a=new Float32Array(320*3);for(let d=0;d<320;d++)i.set([re(),re(),re(),.5+re()],d*4);const o=new Bt;o.setAttribute("position",new Rn(a,3)),o.setAttribute("seed",new Rn(i,4));const r={value:0},s={value:new Ne},l={value:400},c={value:1},h=new en({fog:!0,transparent:!0,depthWrite:!1,uniforms:{...Xa.clone(ve.fog),time:r,centre:s,scale:l,light:c},vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec3 centre;varying float vSpin;varying vec3 vCol;${ni.vp}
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
${ni.v}}`,fragmentShader:`uniform float light;varying float vSpin;varying vec3 vCol;${ni.fp}
void main(){vec2 q=gl_PointCoord-.5;float c=cos(vSpin),s=sin(vSpin);q=mat2(c,-s,s,c)*q;
q.x*=1.+.6*abs(sin(vSpin*.7));
if(length(q*vec2(1.,2.3))>.48)discard;
gl_FragColor=vec4(vCol*light,1.);
${ni.f}
#include <colorspace_fragment>
}`}),f=new g0(o,h);f.frustumCulled=!1,f.onBeforeRender=(d,m,g)=>{t()||(r.value=performance.now()/1e3),s.value.copy(g.position),l.value=d.domElement.height*.5,c.value=Math.min(1.05,$n.light)},e.add(f)}function B1(e,t,n,i,a){const o=On.find(y=>y.id==="mill"),r=En("mill"),s=r.d/2+.2,l=r.d/2+2.6,c=[o.x+o.door*s,o.z-r.w/2-1.2,o.x+o.door*l,o.z-1.4],h=[[io.x0,-105,io.x1,105],[Math.min(c[0],c[2]),c[1],Math.max(c[0],c[2]),c[3]]],f=[...new Set([-92.5,92.5,...h.flatMap(y=>[y[0],y[2]])])].filter(y=>y>=-92.5&&y<=92.5).sort((y,A)=>y-A),d=[...new Set([-105,105,...h.flatMap(y=>[y[1],y[3]])])].filter(y=>y>=-105&&y<=105).sort((y,A)=>y-A),m=[];for(let y=0;y+1<f.length;y++)for(let A=0;A+1<d.length;A++){const U=(f[y]+f[y+1])/2,$=(d[A]+d[A+1])/2;h.some(([ae,ce,be,$e])=>U>ae&&U<be&&$>ce&&$<$e)||m.push([f[y],d[A],f[y+1],d[A+1]])}const g=n.clone();g.wrapS=g.wrapT=Pn;const v=new pt(O0(m,0,2.25),L0(new Jt({color:11117460,map:g,roughness:.8})));v.receiveShadow=!0,t.add(v);const p=1.6,u=[],w=[],x=[],b=(y,A)=>Qn.some(U=>Math.abs(y-U.x)<U.w/2)&&A>Oi&&A<Fi,P=(y,A)=>ji.some(U=>Math.abs(A-U)<Qi/2)&&y>Ao-1.3&&y<yo+1.7;for(const y of Qn)for(let A=Oi;A<Fi;A+=p){const U=A+p/2;to(y.x,U)||Tn(y.x,U)||u.push([y.x-y.w/2,A,y.x+y.w/2,Math.min(Fi,A+p)])}for(const y of ji)for(let A=Ao;A<yo;A+=p){const U=A+p/2;Ro(U)||to(U,y)||Tn(U,y)||Qn.some($=>Math.abs(U-$.x)<$.w/2)||u.push([A,y-Qi/2,A+p,y+Qi/2])}for(let y=et.x0;y<et.x1;y+=1){const A=Math.min(et.x1,y+1);for(let U=et.z0;U<et.z1;U+=1){const $=Math.min(et.z1,U+1);Tn((y+A)/2,(U+$)/2)||w.push([y,U,A,$])}}for(let y=-64;y<64;y+=2)Ro(y+1)||(x.push([y,-88.75,y+2,-84.2]),Math.abs(y+1)>3&&x.push([y,72,y+2,74.7]));t.add(ba(u,.006,2,N1(),14209732)),t.add(ba(w,.007,6.4,ti("/art/textures/tex-paving.webp"),14735560)),t.add(ba(x,.006,3,lp(),13682864));const I=(y,A,U,$)=>{let ae=null;for(let ce=y;ce<=A;ce+=.4){const be=ce<A&&U(ce);be&&ae===null&&(ae=ce),!be&&ae!==null&&(ce-ae>.8&&$(ae,ce),ae=null)}},O=[],N=(y,A,U,$)=>{const ae=A-y,ce=(y+A)/2,be=($e,C,gt,We,Oe,Te)=>$==="z"?e.box(U+$e,We,ce,C,gt,ae,Oe,0,0,0,Te):e.box(ce,We,U+$e,ae,gt,C,Oe,0,0,0,Te);be(0,.26,.012,.012,3420202,"plain"),be(-.19,.12,.02,.014,6971990,"stone"),be(.19,.12,.02,.014,6971990,"stone"),O.push($==="z"?[U-.13,y,U+.13,A]:[y,U-.13,A,U+.13])},S=(y,A,U,$)=>{let ae=y;for(;ae<A-.3;){const ce=Math.min(A-ae,.8+re()*.6),be=.85+re()*.25,$e=new He(ln).multiplyScalar(be).getHex(),C=ae+ce/2;$==="z"?e.box(U,.055,C,.26,.11,ce-.05,$e,0,0,0,"stone"):e.box(C,.055,U,ce-.05,.11,.26,$e,0,0,0,"stone"),ae+=ce}};for(const y of Qn){const A=U=>$=>!to(U,$,.3)&&!Tn(U,$)&&!P(U,$);I(Oi,Fi,A(y.x),(U,$)=>N(U,$,y.x,"z"));for(const U of[-1,1]){const $=y.x+U*(y.w/2-.13);I(Oi,Fi,A($),(ae,ce)=>S(ae,ce,$,"z"))}}for(const y of ji){const A=U=>$=>!Ro($)&&!to($,U,.3)&&!Tn($,U)&&!b($,U);I(Ao,yo,A(y),(U,$)=>N(U,$,y,"x"));for(const U of[-1,1]){const $=y+U*(Qi/2-.13);I(Ao,yo,A($),(ae,ce)=>S(ae,ce,$,"x"))}}for(const y of[et.z0,et.z1])I(et.x0,et.x1,A=>!Qn.some(U=>Math.abs(A-U.x)<U.w/2+.2)&&!Tn(A,y),(A,U)=>S(A,U,y,"x"));for(const y of[et.x0,et.x1])I(et.z0,et.z1,A=>!ji.some(U=>Math.abs(A-U)<Qi/2+.2)&&!Tn(y,A),(A,U)=>S(A,U,y,"z"));for(const y of Qn)for(const A of[et.z0-.5,et.z1+.5])if(y.x>et.x0&&y.x<et.x1){e.box(y.x,.016,A,.7,.02,.5,2367773);for(let U=0;U<4;U++)e.box(y.x-.27+U*.18,.028,A,.05,.02,.48,4867648)}const E=[];let D=0,V=0;for(;V<64&&D++<4e3;){const y=re()<.3,A=Qn[Math.floor(re()*Qn.length)],U=y?et.x0+re()*(et.x1-et.x0):A.x+(re()-.5)*(A.w-.8),$=y?et.z0+re()*(et.z1-et.z0):Oi+re()*(Fi-Oi);if(Tn(U,$)||Ro(U))continue;const ae=.35+re()*1.1,ce=.3+re()*.8,be=new Yo(1,18);be.rotateX(-Math.PI/2),be.scale(ae,1,ce),be.rotateY(re()*Math.PI),be.translate(U,.031,$),E.push(be),V++}for(const[y,A,U,$]of O){const ae=new Xt(U-y,$-A);ae.rotateX(-Math.PI/2),ae.translate((y+U)/2,.024,(A+$)/2);const ce=ae.getAttribute("uv"),be=U-y<$-A;for(let $e=0;$e<ce.count;$e++){const C=be?ce.getX($e):ce.getY($e);ce.setXY($e,C,.5)}E.push(ae)}const Y=$s(E),K=qs({flow:.4,puddle:!0}),k=new pt(Y,K.m);k.renderOrder=1,Ks(k,K,a),t.add(k),G1(t,i);let q=null;$n.tickers.push(()=>{const y=i();y!==q&&(er.value=y?1:0,q=y)});const{x0:J,x1:X,water:pe,bed:H}=io,ie=qs({flow:1.1}),le=new Xt(X-J-.8,210),G=new Xt(Math.abs(c[2]-c[0])-.3,c[3]-c[1]-.3);le.rotateX(-Math.PI/2),le.translate((J+X)/2,pe,0),G.rotateX(-Math.PI/2),G.translate((c[0]+c[2])/2,-.45,(c[1]+c[3])/2);const te=new pt($s([le,G]),ie.m);Ks(te,ie,a),t.add(te),e.box((J+X)/2,H,0,X-J,.1,210,1977128);for(const[y,A]of[[J+.2,1],[X-.2,-1]]){e.box(y,(H+.05)/2,0,.4,.05-H,210,ln,0,0,0,"stone"),e.box(y+A*.21,pe+.12,0,.02,.3,210,3951154);for(let U=-104;U<104;){const $=1+re()*.7,ae=new He(10786948).multiplyScalar(.85+re()*.25).getHex();ji.some(ce=>Math.abs(U+$/2-ce)<2.6)||e.box(y+A*.05,.07,U+$/2,.55,.14,$-.04,ae,0,0,0,"stone"),U+=$}}for(const[y,A]of[[-90,2.5],[76,2.6]]){e.box((J+X)/2,(H-.2)/2+.05,y,X-J,-H+.3,A,ln,0,0,0,"stone");const U=new mo;U.moveTo(-3,0),U.lineTo(3,0),U.lineTo(3,.2),U.absarc(0,.2,3,0,Math.PI,!1),U.lineTo(-3,0);const $=new La(U,10);$.scale(1,.25,1);for(const ae of[-1,1])e.add($.clone(),(J+X)/2,pe-.05,y+ae*(A/2+.02),922900,0,ae<0?Math.PI:0,0)}return O1(t),F1(t,a),z1}function z1(e,t){if(t?.fog){const n=t.fog.color;$n.fog.value.copy(n),$n.light=Math.max(.28,(n.r*.3+n.g*.59+n.b*.11)/D1)}for(const n of $n.tickers)n()}function $s(e){const t=[],n=[],i=[],a=[];for(const r of e){const s=t.length/3,l=r.getAttribute("position"),c=r.getAttribute("normal"),h=r.getAttribute("uv");for(let d=0;d<l.count;d++)t.push(l.getX(d),l.getY(d),l.getZ(d)),n.push(c.getX(d),c.getY(d),c.getZ(d)),i.push(h.getX(d),h.getY(d));const f=r.getIndex();if(f)for(let d=0;d<f.count;d++)a.push(s+f.getX(d));else for(let d=0;d<l.count;d++)a.push(s+d)}const o=new Bt;return o.setAttribute("position",new lt(t,3)),o.setAttribute("normal",new lt(n,3)),o.setAttribute("uv",new lt(i,2)),o.setIndex(a),o}function G1(e,t){const n={ruts:[],puddle:[],moss:[],damp:[],hands:[]},i=(r,s,l,c,h,f)=>{const d=new Xt(c,c);d.rotateX(-Math.PI/2),d.rotateY(h),d.translate(s,f,l),n[r].push(d)};for(let r=66;r>-82;r-=3.6)to(0,r,1)||Tn(0,r)||i("ruts",.9,r,3.4,Math.PI/4,.016);for(let r=0;r<7;r++){const s=et.x0+2+re()*(et.x1-et.x0-4),l=et.z0+2+re()*(et.z1-et.z0-4);Tn(s,l)||i("puddle",s,l,1.6+re()*1.2,re()*Math.PI,.02)}const a=(r,s,l,c,h,f,d,m=!1)=>{const g=En(s.id),v=new Xt(f,d);m&&v.scale(-1,1,1),l==="front"?(v.rotateY(s.door*Math.PI/2),v.translate(s.x+s.door*(g.d/2+.03),h+d/2,s.z+c)):v.translate(s.x+c,h+d/2,s.z+g.w/2+.03),n[r].push(v)};for(const r of On){const s=En(r.id),l=1.1,c=s.w/2-l/2;a("moss",r,"front",-r.door*c,.02,l,l),a("moss",r,"front",r.door*c,.02,l,l,!0),a("damp",r,"side",(re()-.5)*(s.d-3),.05,2.4,1.5)}const o=On.find(r=>r.id==="mortuary");o&&a("hands",o,"side",0,1.1,1.4,1.4);for(const[r,s]of Object.entries(n)){if(!s.length)continue;const l=ti(`/art/decals/decal-${r}.webp`);l.wrapS=l.wrapT=Wa;const c=new pt(Ka(s),new Jt({map:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:r==="puddle"?.2:.9,opacity:r==="ruts"?.5:r==="puddle"?.55:1,color:r==="puddle"?4871e3:16777215}));c.renderOrder=1,c.receiveShadow=!0,r==="puddle"&&$n.tickers.push(()=>c.visible=t()),e.add(c)}}const wn=(e,t,n,i,a,o,r,s,l,c,h,f,d,m,g)=>({t:e,az:t,el:n,sun:i,sunPower:a,haze:o,top:r,glow:s,fog:l,fogDensity:c,hemiSky:h,hemiGround:f,hemiPower:d,exposure:m,lamps:g}),Co=[wn(0,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),wn(300,200,18,10466518,.38,2899020,1121322,3820124,2042936,.014,8032179,2764854,1.2,1.1,1),wn(360,95,2,15902330,.75,13081222,5334911,15970442,9276044,.0125,10135480,4603190,.85,1.1,.5),wn(480,120,14,16765600,1.7,14073504,8363958,16767406,12562072,.0095,16769988,7040870,1.45,1.12,0),wn(720,182,30,16773334,2.45,14273973,8366019,16773592,13222061,.007,16773340,8093810,1.7,1.08,0),wn(960,235,15,16767395,2.15,14467482,8823732,16766364,13152914,.008,16770237,7761758,1.55,1.12,0),wn(1050,255,5,16756066,1.75,14921092,8229796,16756848,13082240,.0092,16765606,7167824,1.3,1.16,.25),wn(1125,268,-2,15764058,.55,13142648,5004920,15899242,9403e3,.0115,13215648,4077622,.95,1.18,.75),wn(1170,280,-9,9412552,.4,5597322,2505306,9074064,4082530,.013,8360890,2961720,1.2,1.15,1),wn(1320,140,24,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),wn(1440,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1)];function Hi(e,t,n){const i=(o,r)=>o>>r&255,a=o=>Math.round(i(e,o)+(i(t,o)-i(e,o))*n);return a(16)<<16|a(8)<<8|a(0)}const H1=(e,t,n)=>e+(t-e)*n;function V1(e,t,n){let i=(t-e+540)%360-180;return e+i*n}function W1(e,t){const n=(e%1440+1440)%1440;let i=0;for(;i<Co.length-2&&Co[i+1].t<=n;)i++;const a=Co[i],o=Co[i+1],r=(n-a.t)/(o.t-a.t),s=r*r*(3-2*r),l={t:n};for(const c of Object.keys(a))c!=="t"&&(c==="az"?l.az=V1(a.az,o.az,s):["sun","haze","top","glow","fog","hemiSky","hemiGround"].includes(c)?l[c]=Hi(a[c],o[c],s):l[c]=H1(a[c],o[c],s));return X1(l,t)}const Zs=9279388,k1=6253684;function X1(e,t){if(t==="rain"){const n=Math.max(0,Math.min(1,(e.el+4)/12));return{...e,sunPower:e.sunPower*.45,sun:Hi(e.sun,13161180,.35),haze:Hi(e.haze,Zs,.4*n),top:Hi(e.top,k1,.55*n),fog:Hi(e.fog,Zs,.45*n),fogDensity:e.fogDensity*1.45,hemiSky:Hi(e.hemiSky,12043209,.4),hemiPower:e.hemiPower*.82,exposure:e.exposure*.97}}return t==="dry"?{...e,el:e.el>0?e.el*.85:e.el,sunPower:e.sunPower*1.12,fogDensity:e.fogDensity*.85,exposure:e.exposure*1.02}:{...e,fogDensity:e.fogDensity*.95}}function Y1(e){const t=Math.max(e.el,6)*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}function q1(e){const t=e.el*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}const K1=[380,150,50],Po=[3,10],js=.15,$1=.5;function Ga(e){const t=e.dist<4?1.5:e.dist<8?1.2:1;return e.px*(e.weight??1)*t*(e.aimed?1.3:1)}function Z1(e){if(e.partner)return 0;const t=Ga(e);for(let n=0;n<3;n++){const i=K1[n]*(e.cur<=n?1-js:1+js);if(t>i)return n}return 3}function j1(e){const t=e.map(Z1),n=t.slice(),i=e.map((o,r)=>r).sort((o,r)=>{const s=e[o].partner?1:0,l=e[r].partner?1:0;if(s!==l)return l-s;const c=Ga(e[o])*(e[o].cur<=1?1.1:1);return Ga(e[r])*(e[r].cur<=1?1.1:1)-c}),a=[0,0];for(const o of i){let r=t[o];const s=e[o];s.partner||(r===0&&a[0]>=Po[0]&&(r=1),r===1&&a[1]>=Po[1]&&(r=2),r>s.cur&&s.held<$1&&(r=s.cur),r===0&&a[0]>=Po[0]&&(r=1),r===1&&a[1]>=Po[1]&&(r=2)),r<=1&&a[r]++,n[o]=r}return n}function Q1(e,t,n,i){const a=i/(2*Math.tan(n*Math.PI/360));return e*a/Math.max(t,.1)}const Qs=e=>Math.atan2(Math.sin(e),Math.cos(e));class im{constructor(t,n){this.host=t,this.state=n,op(),this.renderer=new ep({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=_n,this.renderer.toneMapping=u0,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ka,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,t.append(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-label","Veynholm"),_s("roof"),_s("stone"),this.floorTex=ti("/art/textures/tex-cobbles.webp"),this.mats={plain:new Jt({vertexColors:!0,roughness:.91,side:Ut}),roof:new Jt({map:ti("/art/textures/tex-rooftile.webp"),vertexColors:!0,roughness:.78}),ground:new Jt({vertexColors:!0,roughness:.85}),light:new Jt({vertexColors:!0,emissive:13799739,emissiveIntensity:.42})},this.mats.wood=new Jt({map:ti("/art/textures/tex-timber.webp"),vertexColors:!0,roughness:.87}),this.mats.plaster=new Jt({map:ti("/art/textures/tex-plaster.webp"),vertexColors:!0,roughness:.96,side:Ut}),this.mats.foliage=new Jt({map:ip(),vertexColors:!0,side:Ut,alphaTest:.39,roughness:.96}),this.scene.add(this.sky.g),this.pmrem=new Oa(this.renderer);const i=new pt(this.sky.g.geometry,this.sky.g.material);this.envScene.add(i),this.scene.background=new He(13675141),this.scene.fog=new hc(12823697,.0085),this.hemi=new pc(16770758,7439488,1.75),this.scene.add(this.hemi,this.roomLamp);for(let s=0;s<4;s++){const l=new Wr(16754768,0,12,1.7);this.lamps.push(l),this.scene.add(l)}this.sun=new p0(16764816,2.25),this.sun.position.set(-75,47,-48),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-95,right:95,top:98,bottom:-99,near:.5,far:260}),this.sun.shadow.normalBias=.065,this.sun.shadow.bias=-15e-5,this.scene.add(this.sun,this.exterior,this.room),this.makeTown();const a=new Sn(this.mats);a.box(0,-.12,0,3.8,.24,22,ln),a.box(0,3.24,0,4,.34,22,It);for(const s of[-1,1]){a.box(s*1.95,1.56,0,.26,3.2,22,ln),a.box(0,1.52,s*10.8,3.85,3.1,.2,ln);for(let l=-9;l<10;l+=3)a.box(s*1.73,1.49,l,.24,3,.26,Q),a.beam([s*1.74,2.4,l],[s*.97,3.1,l],.18,Q),s===1&&a.box(0,3.05,l,3.55,.23,.26,It)}for(const s of[-1,1]){for(let l=0;l<4;l++)a.box(0,.1+l*.105,s*(8.7+l*.44),1.85,.2+l*.21,.48,ln);a.box(0,1.35,s*10.62,1.78,2.55,.15,Q),cn(a,-1.69,2.06,s*6.4)}nn(a,1.2,2.45),nn(a,1.15,3.52),this.tunnelRoom.add(a.done()),this.scene.add(this.tunnelRoom),this.tunnelRoom.visible=!1;const o=new Float32Array(360*6);for(let s=0;s<o.length;s+=6){let l=(re()-.5)*38,c=re()*19,h=(re()-.5)*38;o.set([l,c,h,l-.045,c+.43,h],s)}const r=new Bt;r.setAttribute("position",new Rn(o,3)),this.rain=new kr(r,new mc({color:15326930,transparent:!0,opacity:.26,depthWrite:!1})),this.scene.add(this.rain),this.actors=sa.map(s=>w1(s.id)),this.actors.forEach(s=>{const l=new pt(new Xt(1.05,1.1),new ro({map:T0(),transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.038,s.g.add(l),this.scene.add(s.g)}),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.renderer.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.disposing=!0}),this.renderer.domElement.addEventListener("webglcontextrestored",()=>{this.disposing=!1,this.draw(0)}),this.sync(!0),this.draw(0)}renderer;scene=new Xr;exterior=new gn;room=new gn;camera=new Ai(64,1,.08,280);mats;floorTex;sky=tp();cart=new gn;awning=new gn;dog=new gn;stool=new gn;boat=new gn;actors=[];lodMode="auto";bench=null;timing={animate:0,render:0};frustum=new Ha;projScreen=new Dt;speaking=-1;clock=0;talkUntil=0;actorPlace="";shadowDue=-1;closeup=null;closeLast=0;closeRunning=!1;wheel=new gn;rain;sun;hemi;lamps=[];roomLamp=new Wr(16756838,0,11,1.7);townLanterns=[];roomLanterns=[];lastSun=new Ne;pmrem=null;envScene=new Xr;envTarget=null;envKey="";ground=null;last="";lastResident="";state;frame=0;distance=0;move={x:0,z:0};keys=new Set;paused=!0;motion=!0;quality=1;sensitivity=1;onPlace=()=>{};onStep=()=>{};disposing=!1;indoor="";walkPhase=0;windowView=new Ri(240,192);windowMaterial=new ro({map:this.windowView.texture});tunnelRoom=new gn;roomAssets=null;ro=null;resize(){const t=this.host.clientWidth||innerWidth,n=this.host.clientHeight||innerHeight;this.renderer.shadowMap.enabled=this.quality!==0,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality===0?.68:1.4)),this.renderer.setSize(t,n,!1),this.camera.far=this.quality===0?135:280,this.camera.aspect=t/n,this.camera.fov=t<n?Math.min(110,2*Math.atan(Math.tan(40*Math.PI/180)/(t/n))*180/Math.PI):64,this.camera.updateProjectionMatrix()}makeTown(){hp(this.mats);const t=new Sn(this.mats,!0);this.exterior.add(t.group),t1(t,this.exterior,this.floorTex),this.townLanterns=t.lanterns.slice(),this.scene.onBeforeRender=B1(t,this.exterior,this.floorTex,()=>this.state.weather==="rain",()=>!this.motion);const n=new Sn(this.mats);n.box(0,.82,0,1.48,.21,2.6,It);for(const m of[-1,1])n.box(m*.78,1.18,0,.1,.7,2.6,9005643),n.cyl(m*.91,.59,.22,.57,.57,.14,It,15,Math.PI/2),n.cyl(m*1.01,.59,.22,.4,.4,.055,9337184,12,Math.PI/2),n.beam([m*.53,.72,-1],[m*.63,.9,-3],.13);nn(n,0,.55,1),n.box(0,1.12,-.55,1,.42,.9,10718313),this.cart.add(n.done()),this.exterior.add(this.cart);const i=new Sn(this.mats),a=la[0];i.box(0,(a.top+a.bottom)/2,0,3.8,a.top-a.bottom,.045,9926233);for(let m=0;m<7;m++)i.box(-1.72+m*.57,2.7,0,.58,.055,2.6,m%2?10706501:13085571,.17);i.beam([-1.9,0,-1.1],[-1.9,2.95,-1.1],.1),i.beam([1.9,0,-1.1],[1.9,2.95,-1.1],.1),this.awning.add(i.done()),this.awning.position.set(la[0].x,0,la[0].z),this.exterior.add(this.awning),Kt(this.exterior,{x:0,z:0},{id:"market:bench",place:"market",inside:!1,name:$t.bench,at:[1.4,0,-7.2]},m=>{m.box(0,.57,0,3.8,.18,.7,Q);for(const g of[-1,1])m.box(g*1.4,.3,0,.22,.6,.6,Q)}),Kt(this.exterior,{x:0,z:0},{id:"market:tub",place:"market",inside:!1,name:$t.tub,at:[3.9,0,-6.8]},m=>m.cyl(0,.35,0,.51,.39,.66,8477499,12));const o=new Sn(this.mats);o.box(0,.7,0,.72,.15,.68,8675391);for(const m of[-1,1])for(const g of[-1,1])o.beam([m*.32,.02,g*.3],[m*.25,.69,g*.24],.1);this.stool.add(o.done()),this.stool.position.set(-11.8,0,21),this.exterior.add(this.stool);const r=new Sn(this.mats);r.cyl(0,.1,0,.22,.13,.12,10583117,3),r.beam([0,.14,0],[0,.44,0],.022),this.boat.add(r.done()),this.exterior.add(this.boat);const s=new Sn(this.mats),l=new Kn(.28,1);l.scale(.69,.86,1.55),s.add(l,0,.44,0,8873035),s.add(new Kn(.19,1),0,.68,.34,9990222);for(const m of[-1,1])for(const g of[-1,1])s.beam([m*.11,.05,g*.21],[m*.13,.43,g*.21],.08,7361339);s.beam([0,.46,-.36],[0,.7,-.58],.065,7361339),this.dog.add(s.done()),this.exterior.add(this.dog);const c=new Sn(this.mats);for(const m of[-.54,.54])for(let g=0;g<20;g++){const v=g*Math.PI/10,p=(g+1)*Math.PI/10;c.beam([m,2.6*Math.cos(v),2.6*Math.sin(v)],[m,2.6*Math.cos(p),2.6*Math.sin(p)],.19),g%2===0&&c.beam([m,0,0],[m,2.6*Math.cos(v),2.6*Math.sin(v)],.13),m>0&&c.box(0,2.65*Math.cos(v),2.65*Math.sin(v),1.5,.42,.18,7361080,v)}this.wheel.add(c.done());const h=On.find(m=>m.id==="mill"),f=bp(h);this.wheel.position.set(f.x,f.y,f.z);const d=Gn(6.6,5.8,16767392,.42,"spokes",{angle:()=>this.wheel.rotation.x,spokes:20,sun:!0});d.position.set(h.x+h.door*(En("mill").d/2+.03),f.y+.4,f.z+.3),d.rotation.y=h.door*Math.PI/2,this.exterior.add(d),this.exterior.add(this.wheel),t.done()}makeRoom(t){this.roomAssets&&(this.room.remove(this.roomAssets),this.roomAssets.traverse(c=>{if(c instanceof pt){c.geometry.dispose();const h=c.material;!Object.values(this.mats).includes(h)&&h!==this.windowMaterial&&h.dispose()}}));const{k:n,win:i}=n1(t,this.mats);this.roomLanterns=n.lanterns.map(([c,h,f])=>[c+t.x,h,f+t.z]);const a=new Ai(67,1.25,.1,180);a.position.set(t.x,2.4,t.z-En(t.id).w/2-1.4),a.lookAt(t.x-.9,3.8,a.position.z-21);const o=this.renderer.getRenderTarget(),r=this.exterior.visible,s=this.sky.g.visible;this.room.visible=!1,this.exterior.visible=!0,this.sky.g.visible=!0,this.renderer.setRenderTarget(this.windowView),this.renderer.render(this.scene,a),this.renderer.setRenderTarget(o),this.exterior.visible=r,this.sky.g.visible=s,this.room.visible=!0;const l=new pt(new Xt(i.w,i.h),this.windowMaterial);l.position.set(i.x,i.y,i.z??-4.731),this.roomAssets=n.done(),this.roomAssets.add(l),this.room.add(this.roomAssets),this.room.position.set(t.x,0,t.z)}sync(t=!1){const n=this.state,i=n.flags.tunnel?"tunnel":n.inside?n.place:"outside";if(i!==this.last||t){if(n.inside&&!n.flags.tunnel){const o=On.find(s=>s.id===n.place),r=Rs(o);this.makeRoom(o),(Math.abs(n.x-o.x)>r.x||Math.abs(n.z-o.z)>r.z)&&(n.x=o.x,n.z=o.z+r.z-.6,n.yaw=0,n.pitch=0)}this.exterior.visible=!n.inside,this.sky.g.visible=!n.inside,this.room.visible=n.inside&&!n.flags.tunnel,this.tunnelRoom.visible=!!n.flags.tunnel,this.last=i,this.lastResident="",this.renderer.shadowMap.needsUpdate=!0}const a=i+"-"+Math.floor(n.time/2)+"-"+n.flags.fees+"-"+n.flags.leena;if(a!==this.lastResident){const o=t||this.actorPlace!==i;this.actorPlace=i,this.lastResident=a,this.placeActors(o)}}placeActors(t){if(this.bench){this.actors.forEach((o,r)=>{o.g.visible=r<this.bench.n,o.setShadows(!0)});return}const n=this.state,i=Mo(n),a=new Map;for(let o=0;o<sa.length;o++){const r=gc(n,o),s=this.actors[o];if(s.g.visible=!n.flags.tunnel&&(n.inside?r===n.place:!0),!s.g.visible)continue;const l=!n.inside&&!!Yr(n,o);s.setShadows(!l),a.set(r,[...a.get(r)??[],o])}for(const[o,r]of a){const s=qr(o),l=On.find(f=>f.id===o),c=!n.inside&&o==="market"?r.filter(f=>[5,19,20].includes(f)):[],h=U1(l??{id:o,x:s.x,z:s.z},n.inside,r.filter(f=>!c.includes(f)),f=>sa[f].home);for(const[f,d]of h)this.actors[f].stand={x:n.inside?s.x+d.x:d.x,z:n.inside?s.z+d.z:d.z,y:0,face:d.face,pose:d.pose,seat:d.seat};for(const f of c){const d=this.actors[f];f===19&&i>=1047&&i<1095?d.stand=n.flags.room?{x:2.45,z:-7.05,y:0,face:-.2,pose:"sit",seat:.62}:{x:4.85,z:-5,y:0,face:-.2,pose:"sit",seat:.93}:f===19&&(d.stand={x:3.4,z:-2.6,y:0,face:-.6,pose:"work"}),f===20&&(d.stand={x:-6.3,z:-10.65,y:0,face:1.4,pose:"work"}),f===5&&(d.stand={x:4.5,z:-4.3,y:0,face:2.6,pose:"listen"})}}for(const o of this.actors){if(!o.g.visible||!o.stand)continue;const r=o.stand,s=Math.hypot(o.g.position.x-r.x,o.g.position.z-r.z)>12;(t||s)&&(o.g.position.set(r.x,r.y,r.z),o.yaw=r.face,o.headYaw=0,o.g.rotation.y=o.yaw,o.settle(this.drive(o,r.pose==="work"&&this.motion?"work":r.pose,0)))}this.renderer.shadowMap.needsUpdate=!0,this.shadowDue=this.clock+5}drive(t,n,i){return{mode:n,seat:t.stand?.seat,t:this.clock,dt:i,phase:t.phase,motion:this.motion,look:t.headYaw,lookUp:t.headPitch,speaking:!1}}setAimed(t,n){(typeof t=="number"?this.actors[t]:t)?.setAimed(n)}isSpeaking(t){return this.speaking===t||t===this.state.dialogue&&performance.now()/1e3<this.talkUntil}animateActor(t,n,i){if(!t.g.visible)return;const a=this.state,o=this.camera.position,r=a.inside?null:Yr(a,n),s=t.stand,l=t.g.position;let c=s?.pose??"idle",h=s?.face??t.yaw;if(this.bench){const v=Math.floor(n/6),p=n%6,u=2.2+v*4.5,w=this.bench,x=w.yaw+Math.PI+(p-2.5)*.2,b=w.x+Math.sin(x)*u,P=w.z+Math.cos(x)*u;if(n%2===0){const I=this.clock*.5+n;l.set(b+Math.cos(I)*.6,0,P+Math.sin(I)*.6),t.phase+=i*.5*.6/1.35*Math.PI*2,h=Math.atan2(-Math.sin(I),Math.cos(I)),c="walk"}else l.set(b,0,P),h=Math.atan2(o.x-b,o.z-P)+n%3*.6,c=n%3===0?"talk":this.motion?"work":"idle"}else if(r){const v=Math.hypot(r.x-l.x,r.z-l.z);v<2&&(t.phase+=v/1.35*Math.PI*2),l.set(r.x,0,r.z),h=r.yaw,c="walk"}else if(s){const v=s.x-l.x,p=s.z-l.z,u=Math.hypot(v,p);if(u>.04&&i>0){const w=Math.min(u,i*1.3);l.x+=v/u*w,l.z+=p/u*w,l.y=u<.5?s.y:0,t.phase+=w/1.35*Math.PI*2,h=Math.atan2(v,p),c="walk"}else l.y=s.y}{const v=l.x-o.x,p=l.z-o.z,u=Math.hypot(v,p);if(u<.85){const w=u>.01?.85/u:0;l.x=o.x+(w?v*w:.85),l.z=o.z+p*w}}const f=Math.hypot(o.x-l.x,o.z-l.z),d=f<4&&c!=="walk",m=this.isSpeaking(n);if(this.lodMode==="legacy"&&t.setLod(f>22?2:1),d){const v=Math.atan2(o.x-l.x,o.z-l.z);c!=="sit"&&(h=v,c=m?"talk":"listen");const p=Qs(v-t.yaw);t.headYaw+=(bo.clamp(p,-1.2,1.2)-t.headYaw)*(1-Math.exp(-i*14)),t.headPitch+=(bo.clamp((o.y-1.6*t.g.scale.y-l.y)/Math.max(f,.5),-.4,.4)-t.headPitch)*(1-Math.exp(-i*8))}else t.headYaw+=(0-t.headYaw)*(1-Math.exp(-i*4)),t.headPitch+=(0-t.headPitch)*(1-Math.exp(-i*4));t.yaw+=Qs(h-t.yaw)*(1-Math.exp(-i*(c==="walk"?10:5))),t.g.rotation.y=t.yaw,d&&(t.headYaw=bo.clamp(t.headYaw,-1.2,1.2));const g=this.drive(t,c,i);g.speaking=m,t.animate(g),t.faceTick(i,m,f<9)}updateLods(t){const n=this.camera,i=n.getWorldDirection(new Ne),a=this.renderer.getDrawingBufferSize(new tn).y,o=[],r=[],s=this.state.dialogue;this.actors.forEach((l,c)=>{if(!l.g.visible)return;l.held+=t;const h=l.g.position,f=h.x-n.position.x,d=h.z-n.position.z,m=f*i.x+(h.y+.9-n.position.y)*i.y+d*i.z;o.push(l),r.push({px:m>.2?Q1(1.7*l.g.scale.y,m,n.fov,a):0,dist:Math.hypot(f,d),partner:s>=0&&s===c,aimed:l.aimed,weight:vc[c]?1:1.25,cur:l.level,held:l.held})}),j1(r).forEach((l,c)=>o[c].setLod(l))}stats(){const t=this.renderer.info.render,n=[0,0,0,0],i=new _0;this.projScreen.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projScreen);let a=0,o=0;for(const r of this.actors)r.g.visible&&(i.center.copy(r.g.position).y+=.9,i.radius=1,this.frustum.intersectsSphere(i)&&(a++,n[r.level]++,o+=r.triangles));return{calls:t.calls,triangles:t.triangles,visible:a,lods:n,figureTris:o,pixelRatio:this.renderer.getPixelRatio(),animateMs:this.timing.animate,renderMs:this.timing.render}}benchCrowd(t,n=!1){const i=this.state;this.bench=t>0?{n:t,x:i.x,z:i.z,yaw:i.yaw}:null,this.lodMode=n?"legacy":"auto",this.lastResident="",this.sync(!0)}look(t,n){this.paused||(this.state.yaw-=t*.004*this.sensitivity,this.state.pitch=bo.clamp(this.state.pitch-n*.003*this.sensitivity,-1.13,1.13))}allowed(t,n){if(this.state.flags.tunnel)return Math.abs(t)<1.52&&Math.abs(n)<10.3;if(this.state.inside){const i=qr(this.state.place),a=Rs(On.find(o=>o.id===this.state.place));return Math.abs(t-i.x)<a.x&&Math.abs(n-i.z)<a.z}return!o1(t,n)}draw(t){if(this.disposing)return;const n=this.state;this.sync();const i=n.time*.17,a=Mo(n),o=n.weather==="rain";this.sky.g.visible=!n.inside&&this.quality!==0,this.sky.g.position.set(n.x,0,n.z),this.sky.uniforms.time.value=n.time;{const h=Sa(J1,(a-1095)/7);this.cart.position.set(h.x,0,h.z),this.cart.rotation.y=a<1095?.18:a>=1102?.6:h.yaw}this.awning.rotation.x=o&&a>=1059&&a<1095&&!n.flags.pole?.12:0;{const h=a<1061?Sa(em,(a-1059)/2):Sa(tm,(a-1061)/7);this.dog.position.set(h.x,0,h.z),this.dog.rotation.y=a<1059?1:a>=1068?-.8:h.yaw}this.stool.rotation.z=Math.floor(n.time/1440)===0?-.08:0,this.boat.visible=Math.floor(n.time/1440)>0,this.boat.position.set(Math.floor(n.time/1440)>1?-34:-11.5,.04,Math.floor(n.time/1440)>1?18:21.3);let r=this.move.x+(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=this.move.z+(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0);if(!this.paused&&!n.chair&&(r||s)){const h=Math.max(1,Math.hypot(r,s)),f=t*2.05/h,d=(Math.cos(n.yaw)*r-Math.sin(n.yaw)*s)*f,m=(-Math.sin(n.yaw)*r-Math.cos(n.yaw)*s)*f;if(this.allowed(n.x+d,n.z)&&(n.x+=d),this.allowed(n.x,n.z+m)&&(n.z+=m),this.distance+=f,this.distance>.95&&(this.distance=0,this.onStep()),!n.inside){const g=this.nearest();g!==n.place&&(n.place=g,n.visited.includes(g)||n.visited.push(g),this.onPlace())}}this.camera.position.set(n.x,n.chair?1.12:1.68,n.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(n.pitch,n.yaw,0,"YXZ"),this.wheel.rotation.x=Mo(n)<1090?i*3.1:i*.65,this.rain.visible=!n.inside&&n.weather==="rain"&&this.quality!==0&&this.motion,this.rain.visible&&this.rain.position.set(n.x,4-n.time*15%8,n.z),this.closeup=null,this.clock+=t,this.shadowDue>0&&this.clock>this.shadowDue&&(this.shadowDue=-1,this.renderer.shadowMap.needsUpdate=!0);const l=performance.now();this.actors.forEach((h,f)=>this.animateActor(h,f,t)),this.lodMode==="auto"&&this.updateLods(t),this.bench&&(this.renderer.shadowMap.needsUpdate=!0);const c=performance.now();this.applyLight(),this.renderer.render(this.scene,this.camera),this.timing.animate=c-l,this.timing.render=performance.now()-c}applyLight(){const t=this.state,n=Mo(t),i=W1(n,t.weather),a=Y1(i),o=q1(i),r=this.scene.fog,s=this.scene.background,l=this.quality===0,c=this.mats.light;this.renderer.toneMappingExposure=i.exposure,this.sun.color.set(i.sun),this.sun.position.set(a[0]*110,a[1]*110,a[2]*110);const h=new Ne(...a);h.dot(this.lastSun)<Math.cos(2*Math.PI/180)&&(this.lastSun.copy(h),this.renderer.shadowMap.needsUpdate=!0),c.emissiveIntensity=.42+1.6*i.lamps;const f=Math.max(0,Math.min(1,(i.el+3)/15));if(t.inside&&!t.flags.tunnel){this.sun.intensity=.25+.35*f*(t.weather==="rain"?.6:1),this.hemi.color.set(14205604),this.hemi.groundColor.set(2760985),this.hemi.intensity=.28+.3*f;const p=this.roomLanterns[0];this.roomLamp.intensity=l?0:9+5*(1-f),p&&this.roomLamp.position.set(p[0],p[1]+.05,p[2]),this.scene.environmentIntensity=.12,s.set(2761241),r.color.set(2761241),r.density=.02,this.renderer.toneMappingExposure=1.12;for(const u of this.lamps)u.intensity=0;return}if(this.roomLamp.intensity=0,this.scene.environmentIntensity=.55,t.flags.tunnel){this.scene.environmentIntensity=.05,this.sun.intensity=.05,this.hemi.intensity=.22;const p=new Ne(-1.69,2.06,t.z>0?6.4:-6.4);this.lamps[0].position.copy(p),this.lamps[0].intensity=l?0:10;for(const u of this.lamps.slice(1))u.intensity=0;s.set(1446671),r.color.set(1446671),r.density=.05;return}this.sun.intensity=i.sunPower,this.hemi.color.set(i.hemiSky),this.hemi.groundColor.set(i.hemiGround),this.hemi.intensity=i.hemiPower,s.set(i.fog),r.color.set(i.fog),r.density=i.fogDensity;const d=this.sky.uniforms;d.haze.value.set(i.haze),d.zenith.value.set(i.top),d.light.value.set(i.glow),d.sunDir.value.set(...o);const m=(p,u)=>Math.exp(-(((n-p)/u)**2));if(d.band.value=Math.min(1,.95*m(1080,75)+.55*m(380,55)),d.cover.value=t.weather==="rain"?.95:t.weather==="wind"?.55:.2,d.night.value=Math.max(0,Math.min(1,(-i.el-4)/8)),this.updateEnvironment(n,t.weather),this.ground){const p=this.ground.material,u=t.weather==="rain";p.roughness=u?.36:.74,p.metalness=u?.12:0,p.color.set(u?9341570:12762544)}const v=!l&&i.lamps>.05?this.townLanterns.map(p=>({p,d:(p[0]-t.x)**2+(p[2]-t.z)**2})).sort((p,u)=>p.d-u.d).slice(0,4):[];this.lamps.forEach((p,u)=>{const w=v[u];p.intensity=w?26*i.lamps:0,w&&p.position.set(w.p[0],w.p[1]-.1,w.p[2])})}updateEnvironment(t,n){if(!this.pmrem||this.quality===0){this.scene.environment=null;return}const i=n+":"+Math.floor(t/6);if(i===this.envKey)return;this.envKey=i;const a=this.envTarget;this.envTarget=this.pmrem.fromScene(this.envScene,0,.1,400),this.scene.environment=this.envTarget.texture,a?.dispose()}sketch(){this.draw(0);const t=document.createElement("canvas");t.width=300,t.height=160;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(this.renderer.domElement,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data,o=new Float32Array(t.width*t.height);for(let r=0;r<o.length;r++)o[r]=.28*a[r*4]+.55*a[r*4+1]+.17*a[r*4+2];for(let r=0;r<t.height;r++)for(let s=0;s<t.width;s++){const l=r*t.width+s,c=Math.abs(o[l]-o[Math.max(0,l-1)])+Math.abs(o[l]-o[Math.max(0,l-t.width)]),h=Math.min(1,c/65+(o[l]<115&&(s+r)%6===0?.34:0));a[l*4]=229-136*h,a[l*4+1]=211-135*h,a[l*4+2]=170-115*h}return n.putImageData(i,0,0),t.toDataURL("image/webp",.68)}frameResident(t){this.sync();const n=this.actors[t];if(!n?.g.visible)return;const i=this.state,a=n.g.position,o=this.host.clientWidth<700,r=new Ai(o?50:42,this.camera.aspect,.08,280);let s=i.x-a.x,l=i.z-a.z;const c=Math.hypot(s,l);c<.2?(s=Math.sin(n.yaw),l=Math.cos(n.yaw)):(s/=c,l/=c),n.yaw=Math.atan2(s,l),n.g.rotation.y=n.yaw,n.headYaw=0,n.headPitch=0,n.setLod(0),n.face.sharpen(),this.talkUntil=performance.now()/1e3+2.6;const h=n.stand?.pose==="sit"?"sit":"talk";n.settle(this.drive(n,h,0)),n.g.updateMatrixWorld(!0);const f=n.bones[2].getWorldPosition(new Ne);f.y+=.16*n.g.scale.y;const d=o?1.45:1.6;r.position.set(f.x+s*d+l*.16,f.y+.02,f.z+l*d-s*.16);const m=o?0:.45;r.lookAt(f.x-l*m,f.y-(o?.34:.12),f.z+s*m),r.updateProjectionMatrix(),this.closeup={id:t,cam:r},this.renderer.render(this.scene,r),this.closeRunning||(this.closeRunning=!0,this.closeLast=performance.now(),requestAnimationFrame(this.closeTick))}closeTick=t=>{const n=this.closeup;if(!n||this.disposing||!this.renderer.domElement.isConnected||!document.querySelector(".conversation")){this.closeRunning=!1;return}const i=(t-this.closeLast)/1e3;if(i>=1/24){this.closeLast=t;const a=this.actors[n.id],o=this.isSpeaking(n.id),r=a.stand?.pose==="sit"?"sit":o?"talk":"listen";this.clock+=Math.min(i,.1);const s=this.drive(a,r,Math.min(i,.1));s.speaking=o;const l=a.faceTick(Math.min(i,.1),o,!0);(this.motion||l||o)&&(a.animate(s),this.renderer.render(this.scene,n.cam))}requestAnimationFrame(this.closeTick)};dispose(){this.disposing=!0,this.ro?.disconnect(),this.windowView.dispose(),this.windowMaterial.dispose();const t=new Set,n=new Set,i=new Set;this.scene.traverse(a=>{if(a instanceof pt||a instanceof kr){t.add(a.geometry);for(const o of Array.isArray(a.material)?a.material:[a.material]){n.add(o);for(const r of Object.values(o))r instanceof h0&&i.add(r)}}});for(const a of t)a.dispose();for(const a of n)a.dispose();for(const a of i)a.dispose();this.sun.shadow.map?.dispose(),this.envTarget?.dispose(),this.pmrem?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}nearest(){let t="market",n=1/0;for(const i of m0){const a=Na(i,1),o=Math.hypot(this.state.x-a.x,this.state.z-a.z);o<n&&(n=o,t=i.id)}return t}doorRange(){const t=On.find(i=>i.id===this.state.place);if(!t)return!1;const n=Na(t,1.2);return Math.hypot(this.state.x-n.x,this.state.z-n.z)<4.6}}const J1=[{x:4.9,z:-5},{x:2,z:2},{x:1.2,z:14},{x:.8,z:30},{x:-11.6,z:39}],em=[{x:-4,z:5.4},{x:-8.5,z:8.8}],tm=[{x:-8.5,z:8.8},{x:-2,z:2},{x:4.8,z:-6.5}];function Sa(e,t){const n=e.slice(1).map((c,h)=>Math.hypot(c.x-e[h].x,c.z-e[h].z)),i=n.reduce((c,h)=>c+h,0);let a=Math.min(1,Math.max(0,t))*i,o=0;for(;o<n.length-1&&a>n[o];)a-=n[o++];const r=e[o],s=e[o+1],l=n[o]?Math.min(1,a/n[o]):0;return{x:r.x+(s.x-r.x)*l,z:r.z+(s.z-r.z)*l,yaw:Math.atan2(s.x-r.x,s.z-r.z)}}export{im as World};
