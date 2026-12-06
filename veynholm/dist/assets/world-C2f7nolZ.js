import{c as N0,N as Qn,S as Ln,C as He,F as Xs,V as ze,R as L0,a as sn,w as va,M as Dt,W as ja,b as Ei,d as It,L as ji,H as Vo,U as wi,D as Ut,B as mn,e as no,f as Wo,p as F0,g as io,h as Gi,i as vt,O as O0,P as Si,j as No,k as oo,E as B0,l as Qt,A as G0,m as Jo,n as Wn,o as Lo,q as Na,r as ao,s as ro,t as Ys,u as z0,v as ln,x as bi,y as ko,z as kt,G as wn,I as Fi,J as Di,K as Fo,Q as H0,T as V0,X as Xi,Y as W0,Z as k0,_ as X0,$ as Y0,a0 as q0,a1 as K0,a2 as $0,a3 as Z0,a4 as j0,a5 as Q0,a6 as J0,a7 as el,a8 as tl,a9 as nl,aa as il,ab as ol,ac as qs,ad as ai,ae as ea,af as go,ag as al,ah as eo,ai as rl,aj as sl,ak as ll,al as cl,am as Ks,an as fl,ao as dl,ap as ul,aq as hl,ar as at,as as pl,at as ml,au as gl,av as La,aw as Bn,ax as Oo,ay as $s,az as Zs,aA as js,aB as Jt,aC as _l,aD as vl,aE as xl,aF as Ml,aG as Qs,aH as xi,aI as Sl,aJ as bl,aK as El,aL as Js,aM as wl,aN as e0,aO as t0,aP as ta,aQ as na,aR as ia,aS as oa,aT as _t,aU as Qa,aV as Ja,aW as er,aX as tr,aY as nr,aZ as ir,a_ as or,a$ as ar,b0 as rr,b1 as sr,b2 as lr,b3 as cr,b4 as fr,b5 as dr,b6 as ur,b7 as hr,b8 as pr,b9 as mr,ba as gr,bb as _r,bc as vr,bd as xr,be as Mr,bf as Sr,bg as br,bh as Er,bi as wr,bj as Tr,bk as xa,bl as Ma,bm as Sa,bn as ba,bo as Ea,bp as wa,bq as Ta,br as Tl,bs as Ar,bt as Al,bu as Po,bv as Rl,bw as Rr,bx as yr,by as Aa,bz as Ra,bA as ya,bB as yl,bC as n0,bD as Fa,bE as Cl,bF as Pl,bG as i0,bH as Cr,bI as Ve,bJ as Pr,bK as o0,bL as Il,bM as a0,bN as Ul,bO as Ir,bP as nn,bQ as Dl,bR as Nl,bS as Ll,bT as Fl,bU as Ol,bV as r0,bW as Bl,bX as Gl,bY as zl,bZ as Hl,b_ as Vl,b$ as s0,c0 as Wl,c1 as kl,c2 as Xl,c3 as Yl,c4 as ql,c5 as Kl,c6 as $l,c7 as ri,c8 as Ft,c9 as un,ca as ii,cb as ht,cc as Mt,cd as Kt,ce as l0,cf as uo,cg as Oa,ch as Nn,ci as Zl,cj as jl,ck as c0,cl as Ca,cm as wt,cn as Ti,co as kn,cp as Pa,cq as f0,cr as Xo,cs as d0,ct as $n,cu as Ql,cv as Jl,cw as Gn,cx as ec,cy as tc,cz as nc,cA as _o,cB as ic,cC as oc,cD as ac,cE as rc,cF as Ur,cG as Dr,cH as sc,cI as aa,cJ as Nr,cK as ra,cL as vo,cM as lc,cN as Lr,cO as Fr,cP as xo}from"./index-CbPWMSt_.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function u0(){let e=null,t=!1,n=null,i=null;function a(o,r){n(o,r),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function cc(e){const t=new WeakMap;function n(s,l){const c=s.array,d=s.usage,f=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,d),s.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,c){const d=l.array,f=l.updateRanges;if(e.bindBuffer(c,s),f.length===0)e.bufferSubData(c,0,d);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];e.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=t.get(s);(!d||d.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:o,update:r}}var fc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dc=`#ifdef USE_ALPHAHASH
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
#endif`,uc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gc=`#ifdef USE_AOMAP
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
#endif`,_c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vc=`#ifdef USE_BATCHING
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
#endif`,xc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ec=`#ifdef USE_IRIDESCENCE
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
#endif`,wc=`#ifdef USE_BUMPMAP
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
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ic=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dc=`#define PI 3.141592653589793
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
} // validated`,Nc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lc=`vec3 transformedNormal = objectNormal;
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
#endif`,Fc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vc=`#ifdef USE_ENVMAP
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
#endif`,Wc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kc=`#ifdef USE_ENVMAP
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
#endif`,Xc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yc=`#ifdef USE_ENVMAP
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
#endif`,qc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$c=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jc=`#ifdef USE_GRADIENTMAP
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
}`,Qc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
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
#endif`,cf=`struct PhysicalMaterial {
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
}`,ff=`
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$f=`float getShadowMask() {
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
#endif`,ad=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`#include <common>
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
}`,_d=`#if DEPTH_PACKING == 3200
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
}`,vd=`#define DISTANCE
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
}`,xd=`#define DISTANCE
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`uniform float scale;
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
}`,Ed=`uniform vec3 diffuse;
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
}`,wd=`#include <common>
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
}`,Td=`uniform vec3 diffuse;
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
}`,Ad=`#define LAMBERT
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
}`,Rd=`#define LAMBERT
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
}`,yd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Pd=`#define NORMAL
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
}`,Id=`#define NORMAL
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
}`,Ud=`#define PHONG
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
}`,Dd=`#define PHONG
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
}`,Nd=`#define STANDARD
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
}`,Ld=`#define STANDARD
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
}`,Fd=`#define TOON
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
}`,Od=`#define TOON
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
}`,Bd=`uniform float size;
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
}`,Gd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,Hd=`uniform vec3 color;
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
}`,Vd=`uniform float rotation;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:fc,alphahash_pars_fragment:dc,alphamap_fragment:uc,alphamap_pars_fragment:hc,alphatest_fragment:pc,alphatest_pars_fragment:mc,aomap_fragment:gc,aomap_pars_fragment:_c,batching_pars_vertex:vc,batching_vertex:xc,begin_vertex:Mc,beginnormal_vertex:Sc,bsdfs:bc,iridescence_fragment:Ec,bumpmap_pars_fragment:wc,clipping_planes_fragment:Tc,clipping_planes_pars_fragment:Ac,clipping_planes_pars_vertex:Rc,clipping_planes_vertex:yc,color_fragment:Cc,color_pars_fragment:Pc,color_pars_vertex:Ic,color_vertex:Uc,common:Dc,cube_uv_reflection_fragment:Nc,defaultnormal_vertex:Lc,displacementmap_pars_vertex:Fc,displacementmap_vertex:Oc,emissivemap_fragment:Bc,emissivemap_pars_fragment:Gc,colorspace_fragment:zc,colorspace_pars_fragment:Hc,envmap_fragment:Vc,envmap_common_pars_fragment:Wc,envmap_pars_fragment:kc,envmap_pars_vertex:Xc,envmap_physical_pars_fragment:nf,envmap_vertex:Yc,fog_vertex:qc,fog_pars_vertex:Kc,fog_fragment:$c,fog_pars_fragment:Zc,gradientmap_pars_fragment:jc,lightmap_pars_fragment:Qc,lights_lambert_fragment:Jc,lights_lambert_pars_fragment:ef,lights_pars_begin:tf,lights_toon_fragment:of,lights_toon_pars_fragment:af,lights_phong_fragment:rf,lights_phong_pars_fragment:sf,lights_physical_fragment:lf,lights_physical_pars_fragment:cf,lights_fragment_begin:ff,lights_fragment_maps:df,lights_fragment_end:uf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:mf,logdepthbuf_vertex:gf,map_fragment:_f,map_pars_fragment:vf,map_particle_fragment:xf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:Ef,morphcolor_vertex:wf,morphnormal_vertex:Tf,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:yf,normal_fragment_maps:Cf,normal_pars_fragment:Pf,normal_pars_vertex:If,normal_vertex:Uf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Of,opaque_fragment:Bf,packing:Gf,premultiplied_alpha_fragment:zf,project_vertex:Hf,dithering_fragment:Vf,dithering_pars_fragment:Wf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:Xf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:qf,shadowmap_vertex:Kf,shadowmask_pars_fragment:$f,skinbase_vertex:Zf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:Jf,specularmap_fragment:ed,specularmap_pars_fragment:td,tonemapping_fragment:nd,tonemapping_pars_fragment:id,transmission_fragment:od,transmission_pars_fragment:ad,uv_pars_fragment:rd,uv_pars_vertex:sd,uv_vertex:ld,worldpos_vertex:cd,background_vert:fd,background_frag:dd,backgroundCube_vert:ud,backgroundCube_frag:hd,cube_vert:pd,cube_frag:md,depth_vert:gd,depth_frag:_d,distanceRGBA_vert:vd,distanceRGBA_frag:xd,equirect_vert:Md,equirect_frag:Sd,linedashed_vert:bd,linedashed_frag:Ed,meshbasic_vert:wd,meshbasic_frag:Td,meshlambert_vert:Ad,meshlambert_frag:Rd,meshmatcap_vert:yd,meshmatcap_frag:Cd,meshnormal_vert:Pd,meshnormal_frag:Id,meshphong_vert:Ud,meshphong_frag:Dd,meshphysical_vert:Nd,meshphysical_frag:Ld,meshtoon_vert:Fd,meshtoon_frag:Od,points_vert:Bd,points_frag:Gd,shadow_vert:zd,shadow_frag:Hd,sprite_vert:Vd,sprite_frag:Wd},pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Cn={basic:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:nn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:nn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:nn([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:nn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:nn([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:nn([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:nn([pe.common,pe.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:nn([pe.lights,pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Cn.physical={uniforms:nn([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Mo={r:0,b:0,g:0},ci=new Ve,kd=new Dt;function Xd(e,t,n,i,a,o,r){const s=new He(0);let l=o===!0?0:1,c,d,f=null,h=0,p=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?n:t).get(M)),M}function v(E){let M=!1;const y=g(E);y===null?u(s,l):y&&y.isColor&&(u(y,1),M=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(E,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===ko)?(d===void 0&&(d=new vt(new oo(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Cr(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,N,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),ci.copy(M.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(kd.makeRotationFromEuler(ci)),d.material.toneMapped=It.getTransfer(y.colorSpace)!==_t,(f!==y||h!==y.version||p!==e.toneMapping)&&(d.material.needsUpdate=!0,f=y,h=y.version,p=e.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new vt(new Jt(2,2),new ln({name:"BackgroundMaterial",uniforms:Cr(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=It.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,p=e.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,M){E.getRGB(Mo,i0(e)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,r)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,M=1){s.set(E),l=M,u(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(s,l)},render:v,addToRenderList:m,dispose:T}}function Yd(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=h(null);let o=a,r=!1;function s(b,L,O,K,W){let z=!1;const k=f(K,O,L);o!==k&&(o=k,c(o.object)),z=p(b,K,O,W),z&&g(b,K,O,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,M(b,L,O,K),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function c(b){return e.bindVertexArray(b)}function d(b){return e.deleteVertexArray(b)}function f(b,L,O){const K=O.wireframe===!0;let W=i[b.id];W===void 0&&(W={},i[b.id]=W);let z=W[L.id];z===void 0&&(z={},W[L.id]=z);let k=z[K];return k===void 0&&(k=h(l()),z[K]=k),k}function h(b){const L=[],O=[],K=[];for(let W=0;W<n;W++)L[W]=0,O[W]=0,K[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:K,object:b,attributes:{},index:null}}function p(b,L,O,K){const W=o.attributes,z=L.attributes;let k=0;const Z=O.getAttributes();for(const H in Z)if(Z[H].location>=0){const ce=W[H];let ve=z[H];if(ve===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),ce===void 0||ce.attribute!==ve||ve&&ce.data!==ve.data)return!0;k++}return o.attributesNum!==k||o.index!==K}function g(b,L,O,K){const W={},z=L.attributes;let k=0;const Z=O.getAttributes();for(const H in Z)if(Z[H].location>=0){let ce=z[H];ce===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));const ve={};ve.attribute=ce,ce&&ce.data&&(ve.data=ce.data),W[H]=ve,k++}o.attributes=W,o.attributesNum=k,o.index=K}function v(){const b=o.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function m(b){u(b,0)}function u(b,L){const O=o.newAttributes,K=o.enabledAttributes,W=o.attributeDivisors;O[b]=1,K[b]===0&&(e.enableVertexAttribArray(b),K[b]=1),W[b]!==L&&(e.vertexAttribDivisor(b,L),W[b]=L)}function T(){const b=o.newAttributes,L=o.enabledAttributes;for(let O=0,K=L.length;O<K;O++)L[O]!==b[O]&&(e.disableVertexAttribArray(O),L[O]=0)}function E(b,L,O,K,W,z,k){k===!0?e.vertexAttribIPointer(b,L,O,W,z):e.vertexAttribPointer(b,L,O,K,W,z)}function M(b,L,O,K){v();const W=K.attributes,z=O.getAttributes(),k=L.defaultAttributeValues;for(const Z in z){const H=z[Z];if(H.location>=0){let ue=W[Z];if(ue===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){const ce=ue.normalized,ve=ue.itemSize,qe=t.get(ue);if(qe===void 0)continue;const te=qe.buffer,me=qe.type,D=qe.bytesPerElement,C=me===e.INT||me===e.UNSIGNED_INT||ue.gpuType===Qs;if(ue.isInterleavedBufferAttribute){const I=ue.data,J=I.stride,fe=ue.offset;if(I.isInstancedInterleavedBuffer){for(let le=0;le<H.locationSize;le++)u(H.location+le,I.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);e.bindBuffer(e.ARRAY_BUFFER,te);for(let le=0;le<H.locationSize;le++)E(H.location+le,ve/H.locationSize,me,ce,J*D,(fe+ve/H.locationSize*le)*D,C)}else{if(ue.isInstancedBufferAttribute){for(let I=0;I<H.locationSize;I++)u(H.location+I,ue.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let I=0;I<H.locationSize;I++)m(H.location+I);e.bindBuffer(e.ARRAY_BUFFER,te);for(let I=0;I<H.locationSize;I++)E(H.location+I,ve/H.locationSize,me,ce,ve*D,ve/H.locationSize*I*D,C)}}else if(k!==void 0){const ce=k[Z];if(ce!==void 0)switch(ce.length){case 2:e.vertexAttrib2fv(H.location,ce);break;case 3:e.vertexAttrib3fv(H.location,ce);break;case 4:e.vertexAttrib4fv(H.location,ce);break;default:e.vertexAttrib1fv(H.location,ce)}}}}T()}function y(){X();for(const b in i){const L=i[b];for(const O in L){const K=L[O];for(const W in K)d(K[W].object),delete K[W];delete L[O]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const O in L){const K=L[O];for(const W in K)d(K[W].object),delete K[W];delete L[O]}delete i[b.id]}function N(b){for(const L in i){const O=i[L];if(O[b.id]===void 0)continue;const K=O[b.id];for(const W in K)d(K[W].object),delete K[W];delete O[b.id]}}function X(){S(),r=!0,o!==a&&(o=a,c(o.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:X,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:R,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function qd(e,t,n){let i;function a(c){i=c}function o(c,d){e.drawArrays(i,c,d),n.update(d,i,1)}function r(c,d,f){f!==0&&(e.drawArraysInstanced(i,c,d,f),n.update(d,i,f))}function s(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];n.update(p,i,1)}function l(c,d,f,h){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*h[v];n.update(g,i,1)}}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Kd(e,t,n,i){let a;function o(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(N){return!(N!==Wn&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(N){const X=N===Vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==wi&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==xi&&!X)}function l(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:y,maxSamples:R}}function $d(e){const t=this;let n=null,i=0,a=!1,o=!1;const r=new hl,s=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||a;return a=h,i=f.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,u=e.get(f);if(!a||g===null||g.length===0||o&&!m)o?d(null):c();else{const T=o?0:i,E=T*4;let M=u.clippingState||null;l.value=M,M=d(g,h,E,p);for(let y=0;y!==E;++y)M[y]=n[y];u.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(f,h,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const u=p+v*4,T=h.matrixWorldInverse;s.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,M=p;E!==v;++E,M+=4)r.copy(f[E]).applyMatrix4(T,s),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zd(e){let t=new WeakMap;function n(r,s){return s===Ra?r.mapping=io:s===ya&&(r.mapping=Gi),r}function i(r){if(r&&r.isTexture){const s=r.mapping;if(s===Ra||s===ya)if(t.has(r)){const l=t.get(r).texture;return n(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new yl(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",a),n(c.texture,r.mapping)}else return null}}return r}function a(r){const s=r.target;s.removeEventListener("dispose",a);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Oi=4,Or=[.125,.215,.35,.446,.526,.582],_i=20,sa=new O0,Br=new He;let la=null,ca=0,fa=0,da=!1;const gi=(1+Math.sqrt(5))/2,yi=1/gi,Gr=[new ze(-gi,yi,0),new ze(gi,yi,0),new ze(-yi,0,gi),new ze(yi,0,gi),new ze(0,gi,-yi),new ze(0,gi,yi),new ze(-1,1,-1),new ze(1,1,-1),new ze(-1,1,1),new ze(1,1,1)],jd=new ze;class Ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,a=100,o={}){const{size:r=256,position:s=jd}=o;la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ca,fa),this._renderer.xr.enabled=da,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===io||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:Vo,format:Wn,colorSpace:Wo,depthBuffer:!1},a=zr(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zr(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(o)),this._blurMaterial=Jd(o,t,n)}return a}_compileMaterial(t){const n=new vt(this._lodPlanes[0],t);this._renderer.compile(n,sa)}_sceneToCubeUV(t,n,i,a,o){const l=new Si(90,1,n,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Br),f.toneMapping=Qn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null));const v=new No({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new vt(new oo,v);let u=!1;const T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,u=!0):(v.color.copy(Br),u=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[E],o.y,o.z)):M===1?(l.up.set(0,0,c[E]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[E],o.z)):(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[E]));const y=this._cubeSize;So(a,M*y,E>2?y:0,y,y),f.setRenderTarget(a),u&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=T}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===io||t.mapping===Gi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hr());const o=a?this._cubemapMaterial:this._equirectMaterial,r=new vt(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=t;const l=this._cubeSize;So(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,sa)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let o=1;o<a;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Gr[(a-o-1)%Gr.length];this._blur(t,o-1,o,r,s)}n.autoClear=i}_blur(t,n,i,a,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,a,"latitudinal",o),this._halfBlur(r,t,i,i,a,"longitudinal",o)}_halfBlur(t,n,i,a,o,r,s){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new vt(this._lodPlanes[a],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*_i-1),v=o/g,m=isFinite(o)?1+Math.floor(d*v):_i;m>_i&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const u=[];let T=0;for(let N=0;N<_i;++N){const X=N/v,S=Math.exp(-X*X/2);u.push(S),N===0?T+=S:N<m&&(T+=2*S)}for(let N=0;N<u.length;N++)u[N]=u[N]/T;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=r==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-i;const M=this._sizeLods[a],y=3*M*(a>E-Oi?a-E+Oi:0),R=4*(this._cubeSize-M);So(n,y,R,3*M,2*M),l.setRenderTarget(n),l.render(f,sa)}}function Qd(e){const t=[],n=[],i=[];let a=e;const o=e-Oi+1+Or.length;for(let r=0;r<o;r++){const s=Math.pow(2,a);n.push(s);let l=1/s;r>e-Oi?l=Or[r-e+Oi-1]:r===0&&(l=0),i.push(l);const c=1/(s-2),d=-c,f=1+c,h=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,v=3,m=2,u=1,T=new Float32Array(v*g*p),E=new Float32Array(m*g*p),M=new Float32Array(u*g*p);for(let R=0;R<p;R++){const N=R%3*2/3-1,X=R>2?0:-1,S=[N,X,0,N+2/3,X,0,N+2/3,X+1,0,N,X,0,N+2/3,X+1,0,N,X+1,0];T.set(S,v*g*R),E.set(h,m*g*R);const b=[R,R,R,R,R,R];M.set(b,u*g*R)}const y=new kt;y.setAttribute("position",new wn(T,v)),y.setAttribute("uv",new wn(E,m)),y.setAttribute("faceIndex",new wn(M,u)),t.push(y),a>Oi&&a--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function zr(e,t,n){const i=new Ei(e,t,n);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function Jd(e,t,n){const i=new Float32Array(_i),a=new ze(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Hr(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Vr(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function eu(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===Ra||l===ya,d=l===io||l===Gi;if(c||d){let f=t.get(s);const h=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return n===null&&(n=new Ia(e)),f=c?n.fromEquirectangular(s,f):n.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),f.texture;if(f!==void 0)return f.texture;{const p=s.image;return c&&p&&p.height>0||d&&p&&a(p)?(n===null&&(n=new Ia(e)),f=c?n.fromEquirectangular(s):n.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),s.addEventListener("dispose",o),f.texture):null}}}return s}function a(s){let l=0;const c=6;for(let d=0;d<c;d++)s[d]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function tu(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&va("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function nu(e,t,n,i){const a={},o=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete a[h.id];const p=o.get(h);p&&(t.remove(p),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function s(f,h){return a[h.id]===!0||(h.addEventListener("dispose",r),a[h.id]=!0,n.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)t.update(h[p],e.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const T=p.array;v=p.version;for(let E=0,M=T.length;E<M;E+=3){const y=T[E+0],R=T[E+1],N=T[E+2];h.push(y,R,R,N,N,y)}}else if(g!==void 0){const T=g.array;v=g.version;for(let E=0,M=T.length/3-1;E<M;E+=3){const y=E+0,R=E+1,N=E+2;h.push(y,R,R,N,N,y)}}else return;const m=new(Ul(h)?Il:a0)(h,1);m.version=v;const u=o.get(f);u&&t.remove(u),o.set(f,m)}function d(f){const h=o.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return o.get(f)}return{get:s,update:l,getWireframeAttribute:d}}function iu(e,t,n){let i;function a(h){i=h}let o,r;function s(h){o=h.type,r=h.bytesPerElement}function l(h,p){e.drawElements(i,p,o,h*r),n.update(p,i,1)}function c(h,p,g){g!==0&&(e.drawElementsInstanced(i,p,o,h*r,g),n.update(p,i,g))}function d(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,h,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];n.update(m,i,1)}function f(h,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<h.length;u++)c(h[u]/r,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,h,0,v,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*v[T];n.update(u,i,1)}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function ou(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=s*(o/3);break;case e.LINES:n.lines+=s*(o/2);break;case e.LINE_STRIP:n.lines+=s*(o-1);break;case e.LINE_LOOP:n.lines+=s*o;break;case e.POINTS:n.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function au(e,t,n){const i=new WeakMap,a=new sn;function o(r,s,l){const c=r.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(s);if(h===void 0||h.count!==f){let S=function(){N.dispose(),i.delete(s),s.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const p=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],T=s.morphAttributes.color||[];let E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=s.attributes.position.count*E,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*y*4*f),N=new n0(R,M,y,f);N.type=xi,N.needsUpdate=!0;const X=E*4;for(let b=0;b<f;b++){const L=m[b],O=u[b],K=T[b],W=M*y*4*b;for(let z=0;z<L.count;z++){const k=z*X;p===!0&&(a.fromBufferAttribute(L,z),R[W+k+0]=a.x,R[W+k+1]=a.y,R[W+k+2]=a.z,R[W+k+3]=0),g===!0&&(a.fromBufferAttribute(O,z),R[W+k+4]=a.x,R[W+k+5]=a.y,R[W+k+6]=a.z,R[W+k+7]=0),v===!0&&(a.fromBufferAttribute(K,z),R[W+k+8]=a.x,R[W+k+9]=a.y,R[W+k+10]=a.z,R[W+k+11]=K.itemSize===4?a.w:1)}}h={count:f,texture:N,size:new Qt(M,y)},i.set(s,h),s.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:o}}function ru(e,t,n,i){let a=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,f=t.get(l,d);if(a.get(f)!==c&&(t.update(f),a.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;a.get(h)!==c&&(h.update(),a.set(h,c))}return f}function r(){a=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:r}}const h0=new s0,Wr=new Ys(1,1),p0=new n0,m0=new Vl,g0=new Hl,kr=[],Xr=[],Yr=new Float32Array(16),qr=new Float32Array(9),Kr=new Float32Array(4);function Hi(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let o=kr[a];if(o===void 0&&(o=new Float32Array(a),kr[a]=o),t!==0){i.toArray(o,0);for(let r=1,s=0;r!==t;++r)s+=n,e[r].toArray(o,s)}return o}function Ot(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Bt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Yo(e,t){let n=Xr[t];n===void 0&&(n=new Int32Array(t),Xr[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function su(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ot(n,t))return;e.uniform2fv(this.addr,t),Bt(n,t)}}function cu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ot(n,t))return;e.uniform3fv(this.addr,t),Bt(n,t)}}function fu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ot(n,t))return;e.uniform4fv(this.addr,t),Bt(n,t)}}function du(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bt(n,t)}else{if(Ot(n,i))return;Kr.set(i),e.uniformMatrix2fv(this.addr,!1,Kr),Bt(n,i)}}function uu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bt(n,t)}else{if(Ot(n,i))return;qr.set(i),e.uniformMatrix3fv(this.addr,!1,qr),Bt(n,i)}}function hu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ot(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bt(n,t)}else{if(Ot(n,i))return;Yr.set(i),e.uniformMatrix4fv(this.addr,!1,Yr),Bt(n,i)}}function pu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ot(n,t))return;e.uniform2iv(this.addr,t),Bt(n,t)}}function gu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ot(n,t))return;e.uniform3iv(this.addr,t),Bt(n,t)}}function _u(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ot(n,t))return;e.uniform4iv(this.addr,t),Bt(n,t)}}function vu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ot(n,t))return;e.uniform2uiv(this.addr,t),Bt(n,t)}}function Mu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ot(n,t))return;e.uniform3uiv(this.addr,t),Bt(n,t)}}function Su(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ot(n,t))return;e.uniform4uiv(this.addr,t),Bt(n,t)}}function bu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?(Wr.compareFunction=Ks,o=Wr):o=h0,n.setTexture2D(t||o,a)}function Eu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||m0,a)}function wu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||g0,a)}function Tu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||p0,a)}function Au(e){switch(e){case 5126:return su;case 35664:return lu;case 35665:return cu;case 35666:return fu;case 35674:return du;case 35675:return uu;case 35676:return hu;case 5124:case 35670:return pu;case 35667:case 35671:return mu;case 35668:case 35672:return gu;case 35669:case 35673:return _u;case 5125:return vu;case 36294:return xu;case 36295:return Mu;case 36296:return Su;case 35678:case 36198:case 36298:case 36306:case 35682:return bu;case 35679:case 36299:case 36307:return Eu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Tu}}function Ru(e,t){e.uniform1fv(this.addr,t)}function yu(e,t){const n=Hi(t,this.size,2);e.uniform2fv(this.addr,n)}function Cu(e,t){const n=Hi(t,this.size,3);e.uniform3fv(this.addr,n)}function Pu(e,t){const n=Hi(t,this.size,4);e.uniform4fv(this.addr,n)}function Iu(e,t){const n=Hi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Uu(e,t){const n=Hi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Du(e,t){const n=Hi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nu(e,t){e.uniform1iv(this.addr,t)}function Lu(e,t){e.uniform2iv(this.addr,t)}function Fu(e,t){e.uniform3iv(this.addr,t)}function Ou(e,t){e.uniform4iv(this.addr,t)}function Bu(e,t){e.uniform1uiv(this.addr,t)}function Gu(e,t){e.uniform2uiv(this.addr,t)}function zu(e,t){e.uniform3uiv(this.addr,t)}function Hu(e,t){e.uniform4uiv(this.addr,t)}function Vu(e,t,n){const i=this.cache,a=t.length,o=Yo(n,a);Ot(i,o)||(e.uniform1iv(this.addr,o),Bt(i,o));for(let r=0;r!==a;++r)n.setTexture2D(t[r]||h0,o[r])}function Wu(e,t,n){const i=this.cache,a=t.length,o=Yo(n,a);Ot(i,o)||(e.uniform1iv(this.addr,o),Bt(i,o));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||m0,o[r])}function ku(e,t,n){const i=this.cache,a=t.length,o=Yo(n,a);Ot(i,o)||(e.uniform1iv(this.addr,o),Bt(i,o));for(let r=0;r!==a;++r)n.setTextureCube(t[r]||g0,o[r])}function Xu(e,t,n){const i=this.cache,a=t.length,o=Yo(n,a);Ot(i,o)||(e.uniform1iv(this.addr,o),Bt(i,o));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||p0,o[r])}function Yu(e){switch(e){case 5126:return Ru;case 35664:return yu;case 35665:return Cu;case 35666:return Pu;case 35674:return Iu;case 35675:return Uu;case 35676:return Du;case 5124:case 35670:return Nu;case 35667:case 35671:return Lu;case 35668:case 35672:return Fu;case 35669:case 35673:return Ou;case 5125:return Bu;case 36294:return Gu;case 36295:return zu;case 36296:return Hu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Wu;case 35680:case 36300:case 36308:case 36293:return ku;case 36289:case 36303:case 36311:case 36292:return Xu}}class qu{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Au(n.type)}}class Ku{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Yu(n.type)}}class $u{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let o=0,r=a.length;o!==r;++o){const s=a[o];s.setValue(t,n[s.id],i)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function $r(e,t){e.seq.push(t),e.map[t.id]=t}function Zu(e,t,n){const i=e.name,a=i.length;for(ua.lastIndex=0;;){const o=ua.exec(i),r=ua.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===a){$r(n,c===void 0?new qu(s,e,t):new Ku(s,e,t));break}else{let f=n.map[s];f===void 0&&(f=new $u(s),$r(n,f)),n=f}}}class Io{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(n,a),r=t.getUniformLocation(n,o.name);Zu(o,r,this)}}setValue(t,n,i,a){const o=this.map[n];o!==void 0&&o.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let o=0,r=n.length;o!==r;++o){const s=n[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,o=t.length;a!==o;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function Zr(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const ju=37297;let Qu=0;function Ju(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let r=a;r<o;r++){const s=r+1;i.push(`${s===t?">":" "} ${s}: ${n[r]}`)}return i.join(`
`)}const jr=new at;function eh(e){It._getMatrix(jr,It.workingColorSpace,e);const t=`mat3( ${jr.elements.map(n=>n.toFixed(4))} )`;switch(It.getTransfer(e)){case o0:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Qr(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=(e.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const s=parseInt(r[1]);return n.toUpperCase()+`

`+o+`

`+Ju(e.getShaderSource(t),s)}else return o}function th(e,t){const n=eh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function nh(e,t){let n;switch(t){case zl:n="Linear";break;case Gl:n="Reinhard";break;case Bl:n="Cineon";break;case r0:n="ACESFilmic";break;case Ol:n="AgX";break;case Fl:n="Neutral";break;case Ll:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const bo=new ze;function ih(){It.getLuminanceCoefficients(bo);const e=bo.x.toFixed(4),t=bo.y.toFixed(4),n=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function ah(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function rh(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=e.getActiveAttrib(t,a),r=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),n[r]={type:o.type,location:e.getAttribLocation(t,r),locationSize:s}}return n}function Qi(e){return e!==""}function Jr(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function es(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(e){return e.replace(sh,ch)}const lh=new Map;function ch(e,t){let n=Ye[t];if(n===void 0){const i=lh.get(t);if(i!==void 0)n=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ua(n)}const fh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ts(e){return e.replace(fh,dh)}function dh(e,t,n,i){let a="";for(let o=parseInt(t);o<parseInt(n);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function ns(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function uh(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===La?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function hh(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case io:case Gi:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ph(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Gi:t="ENVMAP_MODE_REFRACTION";break}return t}function mh(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Xl:t="ENVMAP_BLENDING_MIX";break;case kl:t="ENVMAP_BLENDING_ADD";break}return t}function gh(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function _h(e,t,n,i){const a=e.getContext(),o=n.defines;let r=n.vertexShader,s=n.fragmentShader;const l=uh(n),c=hh(n),d=ph(n),f=mh(n),h=gh(n),p=oh(n),g=ah(o),v=a.createProgram();let m,u,T=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Qi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Qi).join(`
`),u.length>0&&(u+=`
`)):(m=[ns(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),u=[ns(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qn?"#define TONE_MAPPING":"",n.toneMapping!==Qn?Ye.tonemapping_pars_fragment:"",n.toneMapping!==Qn?nh("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,th("linearToOutputTexel",n.outputColorSpace),ih(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qi).join(`
`)),r=Ua(r),r=Jr(r,n),r=es(r,n),s=Ua(s),s=Jr(s,n),s=es(s,n),r=ts(r),s=ts(s),n.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",n.glslVersion===Ir?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ir?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=T+m+r,M=T+u+s,y=Zr(a,a.VERTEX_SHADER,E),R=Zr(a,a.FRAGMENT_SHADER,M);a.attachShader(v,y),a.attachShader(v,R),n.index0AttributeName!==void 0?a.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function N(L){if(e.debug.checkShaderErrors){const O=a.getProgramInfoLog(v)||"",K=a.getShaderInfoLog(y)||"",W=a.getShaderInfoLog(R)||"",z=O.trim(),k=K.trim(),Z=W.trim();let H=!0,ue=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,y,R);else{const ce=Qr(a,y,"vertex"),ve=Qr(a,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+ce+`
`+ve)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||Z==="")&&(ue=!1);ue&&(L.diagnostics={runnable:H,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:u}})}a.deleteShader(y),a.deleteShader(R),X=new Io(a,v),S=rh(a,v)}let X;this.getUniforms=function(){return X===void 0&&N(this),X};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(v,ju)),b},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qu++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=R,this}let vh=0;class xh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Mh(t),n.set(t,i)),i}}class Mh{constructor(t){this.id=vh++,this.code=t,this.usedTimes=0}}function Sh(e,t,n,i,a,o,r){const s=new Dl,l=new xh,c=new Set,d=[],f=a.logarithmicDepthBuffer,h=a.vertexTextures;let p=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,L,O,K){const W=O.fog,z=K.geometry,k=S.isMeshStandardMaterial?O.environment:null,Z=(S.isMeshStandardMaterial?n:t).get(S.envMap||k),H=Z&&Z.mapping===ko?Z.image.height:null,ue=g[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ve=ce!==void 0?ce.length:0;let qe=0;z.morphAttributes.position!==void 0&&(qe=1),z.morphAttributes.normal!==void 0&&(qe=2),z.morphAttributes.color!==void 0&&(qe=3);let te,me,D,C;if(ue){const st=Cn[ue];te=st.vertexShader,me=st.fragmentShader}else te=S.vertexShader,me=S.fragmentShader,l.update(S),D=l.getVertexShaderID(S),C=l.getFragmentShaderID(S);const I=e.getRenderTarget(),J=e.state.buffers.depth.getReversed(),fe=K.isInstancedMesh===!0,le=K.isBatchedMesh===!0,Ie=!!S.map,rt=!!S.matcap,A=!!Z,dt=!!S.aoMap,Be=!!S.lightMap,Ne=!!S.bumpMap,Ee=!!S.normalMap,xt=!!S.displacementMap,Ae=!!S.emissiveMap,Xe=!!S.metalnessMap,Gt=!!S.roughnessMap,yt=S.anisotropy>0,w=S.clearcoat>0,_=S.dispersion>0,G=S.iridescence>0,Q=S.sheen>0,ie=S.transmission>0,j=yt&&!!S.anisotropyMap,Pe=w&&!!S.clearcoatMap,de=w&&!!S.clearcoatNormalMap,Re=w&&!!S.clearcoatRoughnessMap,ye=G&&!!S.iridescenceMap,re=G&&!!S.iridescenceThicknessMap,xe=Q&&!!S.sheenColorMap,Fe=Q&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,ge=!!S.specularColorMap,ke=!!S.specularIntensityMap,P=ie&&!!S.transmissionMap,se=ie&&!!S.thicknessMap,he=!!S.gradientMap,be=!!S.alphaMap,oe=S.alphaTest>0,ee=!!S.alphaHash,Te=!!S.extensions;let We=Qn;S.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(We=e.toneMapping);const pt={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:me,defines:S.defines,customVertexShaderID:D,customFragmentShaderID:C,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:le,batchingColor:le&&K._colorsTexture!==null,instancing:fe,instancingColor:fe&&K.instanceColor!==null,instancingMorph:fe&&K.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:I===null?e.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Wo,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:rt,envMap:A,envMapMode:A&&Z.mapping,envMapCubeUVHeight:H,aoMap:dt,lightMap:Be,bumpMap:Ne,normalMap:Ee,displacementMap:h&&xt,emissiveMap:Ae,normalMapObjectSpace:Ee&&S.normalMapType===Pl,normalMapTangentSpace:Ee&&S.normalMapType===Cl,metalnessMap:Xe,roughnessMap:Gt,anisotropy:yt,anisotropyMap:j,clearcoat:w,clearcoatMap:Pe,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:_,iridescence:G,iridescenceMap:ye,iridescenceThicknessMap:re,sheen:Q,sheenColorMap:xe,sheenRoughnessMap:Fe,specularMap:Ce,specularColorMap:ge,specularIntensityMap:ke,transmission:ie,transmissionMap:P,thicknessMap:se,gradientMap:he,opaque:S.transparent===!1&&S.blending===Po&&S.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:ee,combine:S.combine,mapUv:Ie&&v(S.map.channel),aoMapUv:dt&&v(S.aoMap.channel),lightMapUv:Be&&v(S.lightMap.channel),bumpMapUv:Ne&&v(S.bumpMap.channel),normalMapUv:Ee&&v(S.normalMap.channel),displacementMapUv:xt&&v(S.displacementMap.channel),emissiveMapUv:Ae&&v(S.emissiveMap.channel),metalnessMapUv:Xe&&v(S.metalnessMap.channel),roughnessMapUv:Gt&&v(S.roughnessMap.channel),anisotropyMapUv:j&&v(S.anisotropyMap.channel),clearcoatMapUv:Pe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(S.sheenRoughnessMap.channel),specularMapUv:Ce&&v(S.specularMap.channel),specularColorMapUv:ge&&v(S.specularColorMap.channel),specularIntensityMapUv:ke&&v(S.specularIntensityMap.channel),transmissionMapUv:P&&v(S.transmissionMap.channel),thicknessMapUv:se&&v(S.thicknessMap.channel),alphaMapUv:be&&v(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ee||yt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!z.attributes.uv&&(Ie||be),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:K.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:qe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&It.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:Ae&&S.emissiveMap.isVideoTexture===!0&&It.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ut,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function u(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(T(b,S),E(b,S),b.push(e.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function T(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function E(S,b){s.disableAll(),b.supportsVertexTextures&&s.enable(0),b.instancing&&s.enable(1),b.instancingColor&&s.enable(2),b.instancingMorph&&s.enable(3),b.matcap&&s.enable(4),b.envMap&&s.enable(5),b.normalMapObjectSpace&&s.enable(6),b.normalMapTangentSpace&&s.enable(7),b.clearcoat&&s.enable(8),b.iridescence&&s.enable(9),b.alphaTest&&s.enable(10),b.vertexColors&&s.enable(11),b.vertexAlphas&&s.enable(12),b.vertexUv1s&&s.enable(13),b.vertexUv2s&&s.enable(14),b.vertexUv3s&&s.enable(15),b.vertexTangents&&s.enable(16),b.anisotropy&&s.enable(17),b.alphaHash&&s.enable(18),b.batching&&s.enable(19),b.dispersion&&s.enable(20),b.batchingColor&&s.enable(21),b.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),S.push(s.mask)}function M(S){const b=g[S.type];let L;if(b){const O=Cn[b];L=Fa.clone(O.uniforms)}else L=S.uniforms;return L}function y(S,b){let L;for(let O=0,K=d.length;O<K;O++){const W=d[O];if(W.cacheKey===b){L=W,++L.usedTimes;break}}return L===void 0&&(L=new _h(e,b,S,o),d.push(L)),L}function R(S){if(--S.usedTimes===0){const b=d.indexOf(S);d[b]=d[d.length-1],d.pop(),S.destroy()}}function N(S){l.remove(S)}function X(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:y,releaseProgram:R,releaseShaderCache:N,programs:d,dispose:X}}function bh(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let s=e.get(r);return s===void 0&&(s={},e.set(r,s)),s}function i(r){e.delete(r)}function a(r,s,l){e.get(r)[s]=l}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:o}}function Eh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function is(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function os(){const e=[];let t=0;const n=[],i=[],a=[];function o(){t=0,n.length=0,i.length=0,a.length=0}function r(f,h,p,g,v,m){let u=e[t];return u===void 0?(u={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},e[t]=u):(u.id=f.id,u.object=f,u.geometry=h,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=v,u.group=m),t++,u}function s(f,h,p,g,v,m){const u=r(f,h,p,g,v,m);p.transmission>0?i.push(u):p.transparent===!0?a.push(u):n.push(u)}function l(f,h,p,g,v,m){const u=r(f,h,p,g,v,m);p.transmission>0?i.unshift(u):p.transparent===!0?a.unshift(u):n.unshift(u)}function c(f,h){n.length>1&&n.sort(f||Eh),i.length>1&&i.sort(h||is),a.length>1&&a.sort(h||is)}function d(){for(let f=t,h=e.length;f<h;f++){const p=e[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:a,init:o,push:s,unshift:l,finish:d,sort:c}}function wh(){let e=new WeakMap;function t(i,a){const o=e.get(i);let r;return o===void 0?(r=new os,e.set(i,[r])):a>=o.length?(r=new os,o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function Th(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new ze,color:new He};break;case"SpotLight":n={position:new ze,direction:new ze,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ze,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ze,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[t.id]=n,n}}}function Ah(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Rh=0;function yh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ch(e){const t=new Th,n=Ah(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ze);const a=new ze,o=new Dt,r=new Dt;function s(c){let d=0,f=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,T=0,E=0,M=0,y=0,R=0,N=0;c.sort(yh);for(let S=0,b=c.length;S<b;S++){const L=c[S],O=L.color,K=L.intensity,W=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*K,f+=O.g*K,h+=O.b*K;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],K);N++}else if(L.isDirectionalLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,H=n.get(L);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,T++}i.directional[p]=k,p++}else if(L.isSpotLight){const k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(K),k.distance=W,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[v]=k;const Z=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,Z.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=Z.matrix,L.castShadow){const H=n.get(L);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=z,M++}v++}else if(L.isRectAreaLight){const k=t.get(L);k.color.copy(O).multiplyScalar(K),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=k,m++}else if(L.isPointLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const Z=L.shadow,H=n.get(L);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=k,g++}else if(L.isHemisphereLight){const k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(K),k.groundColor.copy(L.groundColor).multiplyScalar(K),i.hemi[u]=k,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const X=i.hash;(X.directionalLength!==p||X.pointLength!==g||X.spotLength!==v||X.rectAreaLength!==m||X.hemiLength!==u||X.numDirectionalShadows!==T||X.numPointShadows!==E||X.numSpotShadows!==M||X.numSpotMaps!==y||X.numLightProbes!==N)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=N,X.directionalLength=p,X.pointLength=g,X.spotLength=v,X.rectAreaLength=m,X.hemiLength=u,X.numDirectionalShadows=T,X.numPointShadows=E,X.numSpotShadows=M,X.numSpotMaps=y,X.numLightProbes=N,i.version=Rh++)}function l(c,d){let f=0,h=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){const E=c[u];if(E.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),f++}else if(E.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),r.identity(),o.copy(E.matrixWorld),o.premultiply(m),r.extractRotation(o),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:s,setupView:l,state:i}}function as(e){const t=new Ch(e),n=[],i=[];function a(d){c.camera=d,n.length=0,i.length=0}function o(d){n.push(d)}function r(d){i.push(d)}function s(){t.setup(n)}function l(d){t.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:r}}function Ph(e){let t=new WeakMap;function n(a,o=0){const r=t.get(a);let s;return r===void 0?(s=new as(e),t.set(a,[s])):o>=r.length?(s=new as(e),r.push(s)):s=r[o],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Ih=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uh=`uniform sampler2D shadow_pass;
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
}`;function Dh(e,t,n){let i=new Xs;const a=new Qt,o=new Qt,r=new sn,s=new pl({depthPacking:ml}),l=new gl,c={},d=n.maxTextureSize,f={[no]:mn,[mn]:no,[Ut]:Ut},h=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Ih,fragmentShader:Uh}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new kt;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let u=this.type;this.render=function(R,N,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=e.getRenderTarget(),b=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(bi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const K=u!==Bn&&this.type===Bn,W=u===Bn&&this.type!==Bn;for(let z=0,k=R.length;z<k;z++){const Z=R[z],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const ue=H.getFrameExtents();if(a.multiply(ue),o.copy(H.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/ue.x),a.x=o.x*ue.x,H.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/ue.y),a.y=o.y*ue.y,H.mapSize.y=o.y)),H.map===null||K===!0||W===!0){const ve=this.type!==Bn?{minFilter:eo,magFilter:eo}:{};H.map!==null&&H.map.dispose(),H.map=new Ei(a.x,a.y,ve),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const ce=H.getViewportCount();for(let ve=0;ve<ce;ve++){const qe=H.getViewport(ve);r.set(o.x*qe.x,o.y*qe.y,o.x*qe.z,o.y*qe.w),O.viewport(r),H.updateMatrices(Z,ve),i=H.getFrustum(),M(N,X,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Bn&&T(H,X),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(S,b,L)};function T(R,N){const X=t.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ei(a.x,a.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(N,null,X,h,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(N,null,X,p,v,null)}function E(R,N,X,S){let b=null;const L=X.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)b=L;else if(b=X.isPointLight===!0?l:s,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const O=b.uuid,K=N.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let z=W[K];z===void 0&&(z=b.clone(),W[K]=z,N.addEventListener("dispose",y)),b=z}if(b.visible=N.visible,b.wireframe=N.wireframe,S===Bn?b.side=N.shadowSide!==null?N.shadowSide:N.side:b.side=N.shadowSide!==null?N.shadowSide:f[N.side],b.alphaMap=N.alphaMap,b.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,b.map=N.map,b.clipShadows=N.clipShadows,b.clippingPlanes=N.clippingPlanes,b.clipIntersection=N.clipIntersection,b.displacementMap=N.displacementMap,b.displacementScale=N.displacementScale,b.displacementBias=N.displacementBias,b.wireframeLinewidth=N.wireframeLinewidth,b.linewidth=N.linewidth,X.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=e.properties.get(b);O.light=X}return b}function M(R,N,X,S,b){if(R.visible===!1)return;if(R.layers.test(N.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Bn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld);const K=t.update(R),W=R.material;if(Array.isArray(W)){const z=K.groups;for(let k=0,Z=z.length;k<Z;k++){const H=z[k],ue=W[H.materialIndex];if(ue&&ue.visible){const ce=E(R,ue,S,b);R.onBeforeShadow(e,R,N,X,K,ce,H),e.renderBufferDirect(X,null,K,ce,R,H),R.onAfterShadow(e,R,N,X,K,ce,H)}}}else if(W.visible){const z=E(R,W,S,b);R.onBeforeShadow(e,R,N,X,K,z,null),e.renderBufferDirect(X,null,K,z,R,null),R.onAfterShadow(e,R,N,X,K,z,null)}}const O=R.children;for(let K=0,W=O.length;K<W;K++)M(O[K],N,X,S,b)}function y(R){R.target.removeEventListener("dispose",y);for(const X in c){const S=c[X],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Nh={[Ta]:wa,[Ea]:Ma,[ba]:xa,[Fo]:Sa,[wa]:Ta,[Ma]:Ea,[xa]:ba,[Sa]:Fo};function Lh(e,t){function n(){let P=!1;const se=new sn;let he=null;const be=new sn(0,0,0,0);return{setMask:function(oe){he!==oe&&!P&&(e.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){P=oe},setClear:function(oe,ee,Te,We,pt){pt===!0&&(oe*=We,ee*=We,Te*=We),se.set(oe,ee,Te,We),be.equals(se)===!1&&(e.clearColor(oe,ee,Te,We),be.copy(se))},reset:function(){P=!1,he=null,be.set(-1,0,0,0)}}}function i(){let P=!1,se=!1,he=null,be=null,oe=null;return{setReversed:function(ee){if(se!==ee){const Te=t.get("EXT_clip_control");ee?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),se=ee;const We=oe;oe=null,this.setClear(We)}},getReversed:function(){return se},setTest:function(ee){ee?I(e.DEPTH_TEST):J(e.DEPTH_TEST)},setMask:function(ee){he!==ee&&!P&&(e.depthMask(ee),he=ee)},setFunc:function(ee){if(se&&(ee=Nh[ee]),be!==ee){switch(ee){case Ta:e.depthFunc(e.NEVER);break;case wa:e.depthFunc(e.ALWAYS);break;case Ea:e.depthFunc(e.LESS);break;case Fo:e.depthFunc(e.LEQUAL);break;case ba:e.depthFunc(e.EQUAL);break;case Sa:e.depthFunc(e.GEQUAL);break;case Ma:e.depthFunc(e.GREATER);break;case xa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=ee}},setLocked:function(ee){P=ee},setClear:function(ee){oe!==ee&&(se&&(ee=1-ee),e.clearDepth(ee),oe=ee)},reset:function(){P=!1,he=null,be=null,oe=null,se=!1}}}function a(){let P=!1,se=null,he=null,be=null,oe=null,ee=null,Te=null,We=null,pt=null;return{setTest:function(st){P||(st?I(e.STENCIL_TEST):J(e.STENCIL_TEST))},setMask:function(st){se!==st&&!P&&(e.stencilMask(st),se=st)},setFunc:function(st,Fn,An){(he!==st||be!==Fn||oe!==An)&&(e.stencilFunc(st,Fn,An),he=st,be=Fn,oe=An)},setOp:function(st,Fn,An){(ee!==st||Te!==Fn||We!==An)&&(e.stencilOp(st,Fn,An),ee=st,Te=Fn,We=An)},setLocked:function(st){P=st},setClear:function(st){pt!==st&&(e.clearStencil(st),pt=st)},reset:function(){P=!1,se=null,he=null,be=null,oe=null,ee=null,Te=null,We=null,pt=null}}}const o=new n,r=new i,s=new a,l=new WeakMap,c=new WeakMap;let d={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,u=null,T=null,E=null,M=null,y=null,R=null,N=new He(0,0,0),X=0,S=!1,b=null,L=null,O=null,K=null,W=null;const z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Z>=2);let ue=null,ce={};const ve=e.getParameter(e.SCISSOR_BOX),qe=e.getParameter(e.VIEWPORT),te=new sn().fromArray(ve),me=new sn().fromArray(qe);function D(P,se,he,be){const oe=new Uint8Array(4),ee=e.createTexture();e.bindTexture(P,ee),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<he;Te++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,oe):e.texImage2D(se+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ee}const C={};C[e.TEXTURE_2D]=D(e.TEXTURE_2D,e.TEXTURE_2D,1),C[e.TEXTURE_CUBE_MAP]=D(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[e.TEXTURE_2D_ARRAY]=D(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),C[e.TEXTURE_3D]=D(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),I(e.DEPTH_TEST),r.setFunc(Fo),Ne(!1),Ee(Ar),I(e.CULL_FACE),dt(bi);function I(P){d[P]!==!0&&(e.enable(P),d[P]=!0)}function J(P){d[P]!==!1&&(e.disable(P),d[P]=!1)}function fe(P,se){return f[P]!==se?(e.bindFramebuffer(P,se),f[P]=se,P===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=se),P===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=se),!0):!1}function le(P,se){let he=p,be=!1;if(P){he=h.get(se),he===void 0&&(he=[],h.set(se,he));const oe=P.textures;if(he.length!==oe.length||he[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,Te=oe.length;ee<Te;ee++)he[ee]=e.COLOR_ATTACHMENT0+ee;he.length=oe.length,be=!0}}else he[0]!==e.BACK&&(he[0]=e.BACK,be=!0);be&&e.drawBuffers(he)}function Ie(P){return g!==P?(e.useProgram(P),g=P,!0):!1}const rt={[Xi]:e.FUNC_ADD,[V0]:e.FUNC_SUBTRACT,[H0]:e.FUNC_REVERSE_SUBTRACT};rt[ql]=e.MIN,rt[Kl]=e.MAX;const A={[il]:e.ZERO,[nl]:e.ONE,[tl]:e.SRC_COLOR,[el]:e.SRC_ALPHA,[J0]:e.SRC_ALPHA_SATURATE,[Q0]:e.DST_COLOR,[j0]:e.DST_ALPHA,[Z0]:e.ONE_MINUS_SRC_COLOR,[$0]:e.ONE_MINUS_SRC_ALPHA,[K0]:e.ONE_MINUS_DST_COLOR,[q0]:e.ONE_MINUS_DST_ALPHA,[Y0]:e.CONSTANT_COLOR,[X0]:e.ONE_MINUS_CONSTANT_COLOR,[k0]:e.CONSTANT_ALPHA,[W0]:e.ONE_MINUS_CONSTANT_ALPHA};function dt(P,se,he,be,oe,ee,Te,We,pt,st){if(P===bi){v===!0&&(J(e.BLEND),v=!1);return}if(v===!1&&(I(e.BLEND),v=!0),P!==Rl){if(P!==m||st!==S){if((u!==Xi||M!==Xi)&&(e.blendEquation(e.FUNC_ADD),u=Xi,M=Xi),st)switch(P){case Po:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Aa:e.blendFunc(e.ONE,e.ONE);break;case yr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Po:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Aa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,E=null,y=null,R=null,N.set(0,0,0),X=0,m=P,S=st}return}oe=oe||se,ee=ee||he,Te=Te||be,(se!==u||oe!==M)&&(e.blendEquationSeparate(rt[se],rt[oe]),u=se,M=oe),(he!==T||be!==E||ee!==y||Te!==R)&&(e.blendFuncSeparate(A[he],A[be],A[ee],A[Te]),T=he,E=be,y=ee,R=Te),(We.equals(N)===!1||pt!==X)&&(e.blendColor(We.r,We.g,We.b,pt),N.copy(We),X=pt),m=P,S=!1}function Be(P,se){P.side===Ut?J(e.CULL_FACE):I(e.CULL_FACE);let he=P.side===mn;se&&(he=!he),Ne(he),P.blending===Po&&P.transparent===!1?dt(bi):dt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),o.setMask(P.colorWrite);const be=P.stencilWrite;s.setTest(be),be&&(s.setMask(P.stencilWriteMask),s.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),s.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ae(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):J(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(P){b!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),b=P)}function Ee(P){P!==Tl?(I(e.CULL_FACE),P!==L&&(P===Ar?e.cullFace(e.BACK):P===Al?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):J(e.CULL_FACE),L=P}function xt(P){P!==O&&(k&&e.lineWidth(P),O=P)}function Ae(P,se,he){P?(I(e.POLYGON_OFFSET_FILL),(K!==se||W!==he)&&(e.polygonOffset(se,he),K=se,W=he)):J(e.POLYGON_OFFSET_FILL)}function Xe(P){P?I(e.SCISSOR_TEST):J(e.SCISSOR_TEST)}function Gt(P){P===void 0&&(P=e.TEXTURE0+z-1),ue!==P&&(e.activeTexture(P),ue=P)}function yt(P,se,he){he===void 0&&(ue===null?he=e.TEXTURE0+z-1:he=ue);let be=ce[he];be===void 0&&(be={type:void 0,texture:void 0},ce[he]=be),(be.type!==P||be.texture!==se)&&(ue!==he&&(e.activeTexture(he),ue=he),e.bindTexture(P,se||C[P]),be.type=P,be.texture=se)}function w(){const P=ce[ue];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function re(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xe(P){te.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),te.copy(P))}function Fe(P){me.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function Ce(P,se){let he=c.get(se);he===void 0&&(he=new WeakMap,c.set(se,he));let be=he.get(P);be===void 0&&(be=e.getUniformBlockIndex(se,P.name),he.set(P,be))}function ge(P,se){const be=c.get(se).get(P);l.get(se)!==be&&(e.uniformBlockBinding(se,be,P.__bindingPointIndex),l.set(se,be))}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},ue=null,ce={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,u=null,T=null,E=null,M=null,y=null,R=null,N=new He(0,0,0),X=0,S=!1,b=null,L=null,O=null,K=null,W=null,te.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:I,disable:J,bindFramebuffer:fe,drawBuffers:le,useProgram:Ie,setBlending:dt,setMaterial:Be,setFlipSided:Ne,setCullFace:Ee,setLineWidth:xt,setPolygonOffset:Ae,setScissorTest:Xe,activeTexture:Gt,bindTexture:yt,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:G,texImage2D:ye,texImage3D:re,updateUBOMapping:Ce,uniformBlockBinding:ge,texStorage2D:de,texStorage3D:Re,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Pe,scissor:xe,viewport:Fe,reset:ke}}function Fh(e,t,n,i,a,o,r){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,d=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):Wl("canvas")}function v(w,_,G){let Q=1;const ie=yt(w);if((ie.width>G||ie.height>G)&&(Q=G/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(Q*ie.width),Pe=Math.floor(Q*ie.height);f===void 0&&(f=g(j,Pe));const de=_?g(j,Pe):f;return de.width=j,de.height=Pe,de.getContext("2d").drawImage(w,0,0,j,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Pe+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(w,_,G,Q,ie=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=_;if(_===e.RED&&(G===e.FLOAT&&(j=e.R32F),G===e.HALF_FLOAT&&(j=e.R16F),G===e.UNSIGNED_BYTE&&(j=e.R8)),_===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.R8UI),G===e.UNSIGNED_SHORT&&(j=e.R16UI),G===e.UNSIGNED_INT&&(j=e.R32UI),G===e.BYTE&&(j=e.R8I),G===e.SHORT&&(j=e.R16I),G===e.INT&&(j=e.R32I)),_===e.RG&&(G===e.FLOAT&&(j=e.RG32F),G===e.HALF_FLOAT&&(j=e.RG16F),G===e.UNSIGNED_BYTE&&(j=e.RG8)),_===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.RG8UI),G===e.UNSIGNED_SHORT&&(j=e.RG16UI),G===e.UNSIGNED_INT&&(j=e.RG32UI),G===e.BYTE&&(j=e.RG8I),G===e.SHORT&&(j=e.RG16I),G===e.INT&&(j=e.RG32I)),_===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.RGB8UI),G===e.UNSIGNED_SHORT&&(j=e.RGB16UI),G===e.UNSIGNED_INT&&(j=e.RGB32UI),G===e.BYTE&&(j=e.RGB8I),G===e.SHORT&&(j=e.RGB16I),G===e.INT&&(j=e.RGB32I)),_===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),G===e.UNSIGNED_INT&&(j=e.RGBA32UI),G===e.BYTE&&(j=e.RGBA8I),G===e.SHORT&&(j=e.RGBA16I),G===e.INT&&(j=e.RGBA32I)),_===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),_===e.RGBA){const Pe=ie?o0:It.getTransfer(Q);G===e.FLOAT&&(j=e.RGBA32F),G===e.HALF_FLOAT&&(j=e.RGBA16F),G===e.UNSIGNED_BYTE&&(j=Pe===_t?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(w,_){let G;return w?_===null||_===ro||_===ao?G=e.DEPTH24_STENCIL8:_===xi?G=e.DEPTH32F_STENCIL8:_===Oo&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ro||_===ao?G=e.DEPTH_COMPONENT24:_===xi?G=e.DEPTH_COMPONENT32F:_===Oo&&(G=e.DEPTH_COMPONENT16),G}function y(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==eo&&w.minFilter!==Fi?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){const _=w.target;_.removeEventListener("dispose",R),X(_),_.isVideoTexture&&d.delete(_)}function N(w){const _=w.target;_.removeEventListener("dispose",N),b(_)}function X(w){const _=i.get(w);if(_.__webglInit===void 0)return;const G=w.source,Q=h.get(G);if(Q){const ie=Q[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(w),Object.keys(Q).length===0&&h.delete(G)}i.remove(w)}function S(w){const _=i.get(w);e.deleteTexture(_.__webglTexture);const G=w.source,Q=h.get(G);delete Q[_.__cacheKey],r.memory.textures--}function b(w){const _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let ie=0;ie<_.__webglFramebuffer[Q].length;ie++)e.deleteFramebuffer(_.__webglFramebuffer[Q][ie]);else e.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)e.deleteFramebuffer(_.__webglFramebuffer[Q]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const G=w.textures;for(let Q=0,ie=G.length;Q<ie;Q++){const j=i.get(G[Q]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(G[Q])}i.remove(w)}let L=0;function O(){L=0}function K(){const w=L;return w>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+a.maxTextures),L+=1,w}function W(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function z(w,_){const G=i.get(w);if(w.isVideoTexture&&Xe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){const Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(G,w,_);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+_)}function k(w,_){const G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){C(G,w,_);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+_)}function Z(w,_){const G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){C(G,w,_);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+_)}function H(w,_){const G=i.get(w);if(w.version>0&&G.__version!==w.version){I(G,w,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+_)}const ue={[ai]:e.REPEAT,[qs]:e.CLAMP_TO_EDGE,[ol]:e.MIRRORED_REPEAT},ce={[eo]:e.NEAREST,[al]:e.NEAREST_MIPMAP_NEAREST,[go]:e.NEAREST_MIPMAP_LINEAR,[Fi]:e.LINEAR,[ea]:e.LINEAR_MIPMAP_NEAREST,[ji]:e.LINEAR_MIPMAP_LINEAR},ve={[ul]:e.NEVER,[dl]:e.ALWAYS,[fl]:e.LESS,[Ks]:e.LEQUAL,[cl]:e.EQUAL,[ll]:e.GEQUAL,[sl]:e.GREATER,[rl]:e.NOTEQUAL};function qe(w,_){if(_.type===xi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Fi||_.magFilter===ea||_.magFilter===go||_.magFilter===ji||_.minFilter===Fi||_.minFilter===ea||_.minFilter===go||_.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,ue[_.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,ue[_.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,ue[_.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,ce[_.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,ce[_.minFilter]),_.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,ve[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===eo||_.minFilter!==go&&_.minFilter!==ji||_.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function te(w,_){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));const Q=_.source;let ie=h.get(Q);ie===void 0&&(ie={},h.set(Q,ie));const j=W(_);if(j!==w.__cacheKey){ie[j]===void 0&&(ie[j]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ie[j].usedTimes++;const Pe=ie[w.__cacheKey];Pe!==void 0&&(ie[w.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(_)),w.__cacheKey=j,w.__webglTexture=ie[j].texture}return G}function me(w,_,G){return Math.floor(Math.floor(w/G)/_)}function D(w,_,G,Q){const j=w.updateRanges;if(j.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,G,Q,_.data);else{j.sort((re,xe)=>re.start-xe.start);let Pe=0;for(let re=1;re<j.length;re++){const xe=j[Pe],Fe=j[re],Ce=xe.start+xe.count,ge=me(Fe.start,_.width,4),ke=me(xe.start,_.width,4);Fe.start<=Ce+1&&ge===ke&&me(Fe.start+Fe.count-1,_.width,4)===ge?xe.count=Math.max(xe.count,Fe.start+Fe.count-xe.start):(++Pe,j[Pe]=Fe)}j.length=Pe+1;const de=e.getParameter(e.UNPACK_ROW_LENGTH),Re=e.getParameter(e.UNPACK_SKIP_PIXELS),ye=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let re=0,xe=j.length;re<xe;re++){const Fe=j[re],Ce=Math.floor(Fe.start/4),ge=Math.ceil(Fe.count/4),ke=Ce%_.width,P=Math.floor(Ce/_.width),se=ge,he=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ke),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,ke,P,se,he,G,Q,_.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,de),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),e.pixelStorei(e.UNPACK_SKIP_ROWS,ye)}}function C(w,_,G){let Q=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=e.TEXTURE_3D);const ie=te(w,_),j=_.source;n.bindTexture(Q,w.__webglTexture,e.TEXTURE0+G);const Pe=i.get(j);if(j.version!==Pe.__version||ie===!0){n.activeTexture(e.TEXTURE0+G);const de=It.getPrimaries(It.workingColorSpace),Re=_.colorSpace===Di?null:It.getPrimaries(_.colorSpace),ye=_.colorSpace===Di||de===Re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let re=v(_.image,!1,a.maxTextureSize);re=Gt(_,re);const xe=o.convert(_.format,_.colorSpace),Fe=o.convert(_.type);let Ce=E(_.internalFormat,xe,Fe,_.colorSpace,_.isVideoTexture);qe(Q,_);let ge;const ke=_.mipmaps,P=_.isVideoTexture!==!0,se=Pe.__version===void 0||ie===!0,he=j.dataReady,be=y(_,re);if(_.isDepthTexture)Ce=M(_.format===Lo,_.type),se&&(P?n.texStorage2D(e.TEXTURE_2D,1,Ce,re.width,re.height):n.texImage2D(e.TEXTURE_2D,0,Ce,re.width,re.height,0,xe,Fe,null));else if(_.isDataTexture)if(ke.length>0){P&&se&&n.texStorage2D(e.TEXTURE_2D,be,Ce,ke[0].width,ke[0].height);for(let oe=0,ee=ke.length;oe<ee;oe++)ge=ke[oe],P?he&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ge.width,ge.height,xe,Fe,ge.data):n.texImage2D(e.TEXTURE_2D,oe,Ce,ge.width,ge.height,0,xe,Fe,ge.data);_.generateMipmaps=!1}else P?(se&&n.texStorage2D(e.TEXTURE_2D,be,Ce,re.width,re.height),he&&D(_,re,xe,Fe)):n.texImage2D(e.TEXTURE_2D,0,Ce,re.width,re.height,0,xe,Fe,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&se&&n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ce,ke[0].width,ke[0].height,re.depth);for(let oe=0,ee=ke.length;oe<ee;oe++)if(ge=ke[oe],_.format!==Wn)if(xe!==null)if(P){if(he)if(_.layerUpdates.size>0){const Te=Pr(ge.width,ge.height,_.format,_.type);for(const We of _.layerUpdates){const pt=ge.data.subarray(We*Te/ge.data.BYTES_PER_ELEMENT,(We+1)*Te/ge.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,We,ge.width,ge.height,1,xe,pt)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,re.depth,xe,ge.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,Ce,ge.width,ge.height,re.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?he&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,re.depth,xe,Fe,ge.data):n.texImage3D(e.TEXTURE_2D_ARRAY,oe,Ce,ge.width,ge.height,re.depth,0,xe,Fe,ge.data)}else{P&&se&&n.texStorage2D(e.TEXTURE_2D,be,Ce,ke[0].width,ke[0].height);for(let oe=0,ee=ke.length;oe<ee;oe++)ge=ke[oe],_.format!==Wn?xe!==null?P?he&&n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,ge.width,ge.height,xe,ge.data):n.compressedTexImage2D(e.TEXTURE_2D,oe,Ce,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?he&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ge.width,ge.height,xe,Fe,ge.data):n.texImage2D(e.TEXTURE_2D,oe,Ce,ge.width,ge.height,0,xe,Fe,ge.data)}else if(_.isDataArrayTexture)if(P){if(se&&n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ce,re.width,re.height,re.depth),he)if(_.layerUpdates.size>0){const oe=Pr(re.width,re.height,_.format,_.type);for(const ee of _.layerUpdates){const Te=re.data.subarray(ee*oe/re.data.BYTES_PER_ELEMENT,(ee+1)*oe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,xe,Fe,Te)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Fe,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ce,re.width,re.height,re.depth,0,xe,Fe,re.data);else if(_.isData3DTexture)P?(se&&n.texStorage3D(e.TEXTURE_3D,be,Ce,re.width,re.height,re.depth),he&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Fe,re.data)):n.texImage3D(e.TEXTURE_3D,0,Ce,re.width,re.height,re.depth,0,xe,Fe,re.data);else if(_.isFramebufferTexture){if(se)if(P)n.texStorage2D(e.TEXTURE_2D,be,Ce,re.width,re.height);else{let oe=re.width,ee=re.height;for(let Te=0;Te<be;Te++)n.texImage2D(e.TEXTURE_2D,Te,Ce,oe,ee,0,xe,Fe,null),oe>>=1,ee>>=1}}else if(ke.length>0){if(P&&se){const oe=yt(ke[0]);n.texStorage2D(e.TEXTURE_2D,be,Ce,oe.width,oe.height)}for(let oe=0,ee=ke.length;oe<ee;oe++)ge=ke[oe],P?he&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,xe,Fe,ge):n.texImage2D(e.TEXTURE_2D,oe,Ce,xe,Fe,ge);_.generateMipmaps=!1}else if(P){if(se){const oe=yt(re);n.texStorage2D(e.TEXTURE_2D,be,Ce,oe.width,oe.height)}he&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,Fe,re)}else n.texImage2D(e.TEXTURE_2D,0,Ce,xe,Fe,re);m(_)&&u(Q),Pe.__version=j.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function I(w,_,G){if(_.image.length!==6)return;const Q=te(w,_),ie=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+G);const j=i.get(ie);if(ie.version!==j.__version||Q===!0){n.activeTexture(e.TEXTURE0+G);const Pe=It.getPrimaries(It.workingColorSpace),de=_.colorSpace===Di?null:It.getPrimaries(_.colorSpace),Re=_.colorSpace===Di||Pe===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ye=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let ee=0;ee<6;ee++)!ye&&!re?xe[ee]=v(_.image[ee],!0,a.maxCubemapSize):xe[ee]=re?_.image[ee].image:_.image[ee],xe[ee]=Gt(_,xe[ee]);const Fe=xe[0],Ce=o.convert(_.format,_.colorSpace),ge=o.convert(_.type),ke=E(_.internalFormat,Ce,ge,_.colorSpace),P=_.isVideoTexture!==!0,se=j.__version===void 0||Q===!0,he=ie.dataReady;let be=y(_,Fe);qe(e.TEXTURE_CUBE_MAP,_);let oe;if(ye){P&&se&&n.texStorage2D(e.TEXTURE_CUBE_MAP,be,ke,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){oe=xe[ee].mipmaps;for(let Te=0;Te<oe.length;Te++){const We=oe[Te];_.format!==Wn?Ce!==null?P?he&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,We.width,We.height,Ce,We.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,ke,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?he&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,We.width,We.height,Ce,ge,We.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,ke,We.width,We.height,0,Ce,ge,We.data)}}}else{if(oe=_.mipmaps,P&&se){oe.length>0&&be++;const ee=yt(xe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,be,ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){P?he&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,xe[ee].width,xe[ee].height,Ce,ge,xe[ee].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,xe[ee].width,xe[ee].height,0,Ce,ge,xe[ee].data);for(let Te=0;Te<oe.length;Te++){const pt=oe[Te].image[ee].image;P?he&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,pt.width,pt.height,Ce,ge,pt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,ke,pt.width,pt.height,0,Ce,ge,pt.data)}}else{P?he&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,ge,xe[ee]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,Ce,ge,xe[ee]);for(let Te=0;Te<oe.length;Te++){const We=oe[Te];P?he&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Ce,ge,We.image[ee]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,ke,Ce,ge,We.image[ee])}}}m(_)&&u(e.TEXTURE_CUBE_MAP),j.__version=ie.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function J(w,_,G,Q,ie,j){const Pe=o.convert(G.format,G.colorSpace),de=o.convert(G.type),Re=E(G.internalFormat,Pe,de,G.colorSpace),ye=i.get(_),re=i.get(G);if(re.__renderTarget=_,!ye.__hasExternalTextures){const xe=Math.max(1,_.width>>j),Fe=Math.max(1,_.height>>j);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?n.texImage3D(ie,j,Re,xe,Fe,_.depth,0,Pe,de,null):n.texImage2D(ie,j,Re,xe,Fe,0,Pe,de,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),Ae(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,ie,re.__webglTexture,0,xt(_)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,ie,re.__webglTexture,j),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(w,_,G){if(e.bindRenderbuffer(e.RENDERBUFFER,w),_.depthBuffer){const Q=_.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=M(_.stencilBuffer,ie),Pe=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=xt(_);Ae(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de,j,_.width,_.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,de,j,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,j,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pe,e.RENDERBUFFER,w)}else{const Q=_.textures;for(let ie=0;ie<Q.length;ie++){const j=Q[ie],Pe=o.convert(j.format,j.colorSpace),de=o.convert(j.type),Re=E(j.internalFormat,Pe,de,j.colorSpace),ye=xt(_);G&&Ae(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye,Re,_.width,_.height):Ae(_)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye,Re,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,Re,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z(_.depthTexture,0);const ie=Q.__webglTexture,j=xt(_);if(_.depthTexture.format===Na)Ae(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(_.depthTexture.format===Lo)Ae(_)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ie(w){const _=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const Q=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){const ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=Q}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Q=w.texture.mipmaps;Q&&Q.length>0?le(_.__webglFramebuffer[0],w):le(_.__webglFramebuffer,w)}else if(G){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=e.createRenderbuffer(),fe(_.__webglDepthbuffer[Q],w,!1);else{const ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,j)}}else{const Q=w.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),fe(_.__webglDepthbuffer,w,!1);else{const ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,j)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function rt(w,_,G){const Q=i.get(w);_!==void 0&&J(Q.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Ie(w)}function A(w){const _=w.texture,G=i.get(w),Q=i.get(_);w.addEventListener("dispose",N);const ie=w.textures,j=w.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=_.version,r.memory.textures++),j){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let Re=0;Re<_.mipmaps.length;Re++)G.__webglFramebuffer[de][Re]=e.createFramebuffer()}else G.__webglFramebuffer[de]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)G.__webglFramebuffer[de]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Pe)for(let de=0,Re=ie.length;de<Re;de++){const ye=i.get(ie[de]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&Ae(w)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){const Re=ie[de];G.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[de]);const ye=o.convert(Re.format,Re.colorSpace),re=o.convert(Re.type),xe=E(Re.internalFormat,ye,re,Re.colorSpace,w.isXRRenderTarget===!0),Fe=xt(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,xe,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,G.__webglColorRenderbuffer[de])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(G.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),qe(e.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let Re=0;Re<_.mipmaps.length;Re++)J(G.__webglFramebuffer[de][Re],w,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else J(G.__webglFramebuffer[de],w,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let de=0,Re=ie.length;de<Re;de++){const ye=ie[de],re=i.get(ye);let xe=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xe=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(xe,re.__webglTexture),qe(xe,ye),J(G.__webglFramebuffer,w,ye,e.COLOR_ATTACHMENT0+de,xe,0),m(ye)&&u(xe)}n.unbindTexture()}else{let de=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(de,Q.__webglTexture),qe(de,_),_.mipmaps&&_.mipmaps.length>0)for(let Re=0;Re<_.mipmaps.length;Re++)J(G.__webglFramebuffer[Re],w,_,e.COLOR_ATTACHMENT0,de,Re);else J(G.__webglFramebuffer,w,_,e.COLOR_ATTACHMENT0,de,0);m(_)&&u(de),n.unbindTexture()}w.depthBuffer&&Ie(w)}function dt(w){const _=w.textures;for(let G=0,Q=_.length;G<Q;G++){const ie=_[G];if(m(ie)){const j=T(w),Pe=i.get(ie).__webglTexture;n.bindTexture(j,Pe),u(j),n.unbindTexture()}}}const Be=[],Ne=[];function Ee(w){if(w.samples>0){if(Ae(w)===!1){const _=w.textures,G=w.width,Q=w.height;let ie=e.COLOR_BUFFER_BIT;const j=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=i.get(w),de=_.length>1;if(de)for(let ye=0;ye<_.length;ye++)n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Re=w.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ye=0;ye<_.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),de){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[ye]);const re=i.get(_[ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}e.blitFramebuffer(0,0,G,Q,0,0,G,Q,ie,e.NEAREST),l===!0&&(Be.length=0,Ne.length=0,Be.push(e.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Be.push(j),Ne.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ne)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<_.length;ye++){n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[ye]);const re=i.get(_[ye]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const _=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function xt(w){return Math.min(a.maxSamples,w.samples)}function Ae(w){const _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Xe(w){const _=r.render.frame;d.get(w)!==_&&(d.set(w,_),w.update())}function Gt(w,_){const G=w.colorSpace,Q=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Wo&&G!==Di&&(It.getTransfer(G)===_t?(Q!==Wn||ie!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=O,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=rt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ae}function Oh(e,t){function n(i,a=Di){let o;const r=It.getTransfer(a);if(i===wi)return e.UNSIGNED_BYTE;if(i===$s)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Zs)return e.UNSIGNED_SHORT_5_5_5_1;if(i===_l)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===vl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===xl)return e.BYTE;if(i===Ml)return e.SHORT;if(i===Oo)return e.UNSIGNED_SHORT;if(i===Qs)return e.INT;if(i===ro)return e.UNSIGNED_INT;if(i===xi)return e.FLOAT;if(i===Vo)return e.HALF_FLOAT;if(i===Sl)return e.ALPHA;if(i===bl)return e.RGB;if(i===Wn)return e.RGBA;if(i===Na)return e.DEPTH_COMPONENT;if(i===Lo)return e.DEPTH_STENCIL;if(i===El)return e.RED;if(i===Js)return e.RED_INTEGER;if(i===wl)return e.RG;if(i===e0)return e.RG_INTEGER;if(i===t0)return e.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===oa)if(r===_t)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===Ja||i===er||i===tr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Qa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===er)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nr||i===ir||i===or)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===nr||i===ir)return r===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===or)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ar||i===rr||i===sr||i===lr||i===cr||i===fr||i===dr||i===ur||i===hr||i===pr||i===mr||i===gr||i===_r||i===vr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ar)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ur)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_r)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vr)return r===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xr||i===Mr||i===Sr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===xr)return r===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===br||i===Er||i===wr||i===Tr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===br)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Er)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const Bh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gh=`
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

}`;class zh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new js(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new ln({vertexShader:Bh,fragmentShader:Gh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hh extends B0{constructor(t,n){super();const i=this;let a=null,o=1,r=null,s="local-floor",l=1,c=null,d=null,f=null,h=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new zh,u={},T=n.getContextAttributes();let E=null,M=null;const y=[],R=[],N=new Qt;let X=null;const S=new Si;S.viewport=new sn;const b=new Si;b.viewport=new sn;const L=[S,b],O=new G0;let K=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let I=y[C];return I===void 0&&(I=new Jo,y[C]=I),I.getTargetRaySpace()},this.getControllerGrip=function(C){let I=y[C];return I===void 0&&(I=new Jo,y[C]=I),I.getGripSpace()},this.getHand=function(C){let I=y[C];return I===void 0&&(I=new Jo,y[C]=I),I.getHandSpace()};function z(C){const I=R.indexOf(C.inputSource);if(I===-1)return;const J=y[I];J!==void 0&&(J.update(C.inputSource,C.frame,c||r),J.dispatchEvent({type:C.type,data:C.inputSource}))}function k(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",Z);for(let C=0;C<y.length;C++){const I=R[C];I!==null&&(R[C]=null,y[C].disconnect(I))}K=null,W=null,m.reset();for(const C in u)delete u[C];t.setRenderTarget(E),p=null,h=null,f=null,a=null,M=null,D.stop(),i.isPresenting=!1,t.setPixelRatio(X),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){o=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){s=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(a,n)),f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(C){if(a=C,a!==null){if(E=t.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",k),a.addEventListener("inputsourceschange",Z),T.xrCompatible!==!0&&await n.makeXRCompatible(),X=t.getPixelRatio(),t.getSize(N),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,fe=null,le=null;T.depth&&(le=T.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=T.stencil?Lo:Na,fe=T.stencil?ao:ro);const Ie={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:o};f=this.getBinding(),h=f.createProjectionLayer(Ie),a.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Ei(h.textureWidth,h.textureHeight,{format:Wn,type:wi,depthTexture:new Ys(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(a,n,J),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ei(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(s),D.setContext(a),D.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(C){for(let I=0;I<C.removed.length;I++){const J=C.removed[I],fe=R.indexOf(J);fe>=0&&(R[fe]=null,y[fe].disconnect(J))}for(let I=0;I<C.added.length;I++){const J=C.added[I];let fe=R.indexOf(J);if(fe===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=R.length){R.push(J),fe=Ie;break}else if(R[Ie]===null){R[Ie]=J,fe=Ie;break}if(fe===-1)break}const le=y[fe];le&&le.connect(J)}}const H=new ze,ue=new ze;function ce(C,I,J){H.setFromMatrixPosition(I.matrixWorld),ue.setFromMatrixPosition(J.matrixWorld);const fe=H.distanceTo(ue),le=I.projectionMatrix.elements,Ie=J.projectionMatrix.elements,rt=le[14]/(le[10]-1),A=le[14]/(le[10]+1),dt=(le[9]+1)/le[5],Be=(le[9]-1)/le[5],Ne=(le[8]-1)/le[0],Ee=(Ie[8]+1)/Ie[0],xt=rt*Ne,Ae=rt*Ee,Xe=fe/(-Ne+Ee),Gt=Xe*-Ne;if(I.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Gt),C.translateZ(Xe),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),le[10]===-1)C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{const yt=rt+Xe,w=A+Xe,_=xt-Gt,G=Ae+(fe-Gt),Q=dt*A/w*yt,ie=Be*A/w*yt;C.projectionMatrix.makePerspective(_,G,Q,ie,yt,w),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function ve(C,I){I===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(I.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(a===null)return;let I=C.near,J=C.far;m.texture!==null&&(m.depthNear>0&&(I=m.depthNear),m.depthFar>0&&(J=m.depthFar)),O.near=b.near=S.near=I,O.far=b.far=S.far=J,(K!==O.near||W!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),K=O.near,W=O.far),O.layers.mask=C.layers.mask|6,S.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const fe=C.parent,le=O.cameras;ve(O,fe);for(let Ie=0;Ie<le.length;Ie++)ve(le[Ie],fe);le.length===2?ce(O,S,b):O.projectionMatrix.copy(S.projectionMatrix),qe(C,O,fe)};function qe(C,I,J){J===null?C.matrix.copy(I.matrixWorld):(C.matrix.copy(J.matrixWorld),C.matrix.invert(),C.matrix.multiply(I.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrixInverse.copy(I.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=z0*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(C){l=C,h!==null&&(h.fixedFoveation=C),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=C)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(C){return u[C]};let te=null;function me(C,I){if(d=I.getViewerPose(c||r),g=I,d!==null){const J=d.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let fe=!1;J.length!==O.cameras.length&&(O.cameras.length=0,fe=!0);for(let A=0;A<J.length;A++){const dt=J[A];let Be=null;if(p!==null)Be=p.getViewport(dt);else{const Ee=f.getViewSubImage(h,dt);Be=Ee.viewport,A===0&&(t.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(M))}let Ne=L[A];Ne===void 0&&(Ne=new Si,Ne.layers.enable(A),Ne.viewport=new sn,L[A]=Ne),Ne.matrix.fromArray(dt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(dt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Be.x,Be.y,Be.width,Be.height),A===0&&(O.matrix.copy(Ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),fe===!0&&O.cameras.push(Ne)}const le=a.enabledFeatures;if(le&&le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const A=f.getDepthInformation(J[0]);A&&A.isValid&&A.texture&&m.init(A,a.renderState)}if(le&&le.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let A=0;A<J.length;A++){const dt=J[A].camera;if(dt){let Be=u[dt];Be||(Be=new js,u[dt]=Be);const Ne=f.getCameraImage(dt);Be.sourceTexture=Ne}}}}for(let J=0;J<y.length;J++){const fe=R[J],le=y[J];fe!==null&&le!==void 0&&le.update(fe,I,c||r)}te&&te(C,I),I.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:I}),g=null}const D=new u0;D.setAnimationLoop(me),this.setAnimationLoop=function(C){te=C},this.dispose=function(){}}}const fi=new Ve,Vh=new Dt;function Wh(e,t){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,i0(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function a(m,u,T,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(m,u):u.isMeshToonMaterial?(o(m,u),f(m,u)):u.isMeshPhongMaterial?(o(m,u),d(m,u)):u.isMeshStandardMaterial?(o(m,u),h(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(o(m,u),g(m,u)):u.isMeshDepthMaterial?o(m,u):u.isMeshDistanceMaterial?(o(m,u),v(m,u)):u.isMeshNormalMaterial?o(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&s(m,u)):u.isPointsMaterial?l(m,u,T,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===mn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===mn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const T=t.get(u),E=T.envMap,M=T.envMapRotation;E&&(m.envMap.value=E,fi.copy(M),fi.x*=-1,fi.y*=-1,fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vh.makeRotationFromEuler(fi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function s(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=E*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){const T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function kh(e,t,n,i){let a={},o={},r=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const M=E.program;i.uniformBlockBinding(T,M)}function c(T,E){let M=a[T.id];M===void 0&&(g(T),M=d(T),a[T.id]=M,T.addEventListener("dispose",m));const y=E.program;i.updateUBOMapping(T,y);const R=t.render.frame;o[T.id]!==R&&(h(T),o[T.id]=R)}function d(T){const E=f();T.__bindingPointIndex=E;const M=e.createBuffer(),y=T.__size,R=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,y,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,M),M}function f(){for(let T=0;T<s;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){const E=a[T.id],M=T.uniforms,y=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let R=0,N=M.length;R<N;R++){const X=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,b=X.length;S<b;S++){const L=X[S];if(p(L,R,S,y)===!0){const O=L.__offset,K=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let z=0;z<K.length;z++){const k=K[z],Z=v(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,O+W,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(T,E,M,y){const R=T.value,N=E+"_"+M;if(y[N]===void 0)return typeof R=="number"||typeof R=="boolean"?y[N]=R:y[N]=R.clone(),!0;{const X=y[N];if(typeof R=="number"||typeof R=="boolean"){if(X!==R)return y[N]=R,!0}else if(X.equals(R)===!1)return X.copy(R),!0}return!1}function g(T){const E=T.uniforms;let M=0;const y=16;for(let N=0,X=E.length;N<X;N++){const S=Array.isArray(E[N])?E[N]:[E[N]];for(let b=0,L=S.length;b<L;b++){const O=S[b],K=Array.isArray(O.value)?O.value:[O.value];for(let W=0,z=K.length;W<z;W++){const k=K[W],Z=v(k),H=M%y,ue=H%Z.boundary,ce=H+ue;M+=ue,ce!==0&&y-ce<Z.storage&&(M+=y-ce),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=Z.storage}}}const R=M%y;return R>0&&(M+=y-R),T.__size=M,T.__cache={},this}function v(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){const E=T.target;E.removeEventListener("dispose",m);const M=r.indexOf(E.__bindingPointIndex);r.splice(M,1),e.deleteBuffer(a[E.id]),delete a[E.id],delete o[E.id]}function u(){for(const T in a)e.deleteBuffer(a[T]);r=[],a={},o={}}return{bind:l,update:c,dispose:u}}class Xh{constructor(t={}){const{canvas:n=N0(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,u=null;const T=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let y=!1;this._outputColorSpace=Ln;let R=0,N=0,X=null,S=-1,b=null;const L=new sn,O=new sn;let K=null;const W=new He(0);let z=0,k=n.width,Z=n.height,H=1,ue=null,ce=null;const ve=new sn(0,0,k,Z),qe=new sn(0,0,k,Z);let te=!1;const me=new Xs;let D=!1,C=!1;const I=new Dt,J=new ze,fe=new sn,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function rt(){return X===null?H:1}let A=i;function dt(x,F){return n.getContext(x,F)}try{const x={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${L0}`),n.addEventListener("webglcontextlost",he,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",oe,!1),A===null){const F="webgl2";if(A=dt(F,x),A===null)throw dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Be,Ne,Ee,xt,Ae,Xe,Gt,yt,w,_,G,Q,ie,j,Pe,de,Re,ye,re,xe,Fe,Ce,ge,ke;function P(){Be=new tu(A),Be.init(),Ce=new Oh(A,Be),Ne=new Kd(A,Be,t,Ce),Ee=new Lh(A,Be),Ne.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),xt=new ou(A),Ae=new bh,Xe=new Fh(A,Be,Ee,Ae,Ne,Ce,xt),Gt=new Zd(M),yt=new eu(M),w=new cc(A),ge=new Yd(A,w),_=new nu(A,w,xt,ge),G=new ru(A,_,w,xt),re=new au(A,Ne,Xe),de=new $d(Ae),Q=new Sh(M,Gt,yt,Be,Ne,ge,de),ie=new Wh(M,Ae),j=new wh,Pe=new Ph(Be),ye=new Xd(M,Gt,yt,Ee,G,p,l),Re=new Dh(M,G,Ne),ke=new kh(A,xt,Ne,Ee),xe=new qd(A,Be,xt),Fe=new iu(A,Be,xt),xt.programs=Q.programs,M.capabilities=Ne,M.extensions=Be,M.properties=Ae,M.renderLists=j,M.shadowMap=Re,M.state=Ee,M.info=xt}P();const se=new Hh(M,A);this.xr=se,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const x=Be.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Be.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(x){x!==void 0&&(H=x,this.setSize(k,Z,!1))},this.getSize=function(x){return x.set(k,Z)},this.setSize=function(x,F,Y=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=x,Z=F,n.width=Math.floor(x*H),n.height=Math.floor(F*H),Y===!0&&(n.style.width=x+"px",n.style.height=F+"px"),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(k*H,Z*H).floor()},this.setDrawingBufferSize=function(x,F,Y){k=x,Z=F,H=Y,n.width=Math.floor(x*Y),n.height=Math.floor(F*Y),this.setViewport(0,0,x,F)},this.getCurrentViewport=function(x){return x.copy(L)},this.getViewport=function(x){return x.copy(ve)},this.setViewport=function(x,F,Y,q){x.isVector4?ve.set(x.x,x.y,x.z,x.w):ve.set(x,F,Y,q),Ee.viewport(L.copy(ve).multiplyScalar(H).round())},this.getScissor=function(x){return x.copy(qe)},this.setScissor=function(x,F,Y,q){x.isVector4?qe.set(x.x,x.y,x.z,x.w):qe.set(x,F,Y,q),Ee.scissor(O.copy(qe).multiplyScalar(H).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(x){Ee.setScissorTest(te=x)},this.setOpaqueSort=function(x){ue=x},this.setTransparentSort=function(x){ce=x},this.getClearColor=function(x){return x.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,Y=!0){let q=0;if(x){let B=!1;if(X!==null){const ae=X.texture.format;B=ae===t0||ae===e0||ae===Js}if(B){const ae=X.texture.type,_e=ae===wi||ae===ro||ae===Oo||ae===ao||ae===$s||ae===Zs,we=ye.getClearColor(),Me=ye.getClearAlpha(),Le=we.r,Oe=we.g,Ue=we.b;_e?(g[0]=Le,g[1]=Oe,g[2]=Ue,g[3]=Me,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Le,v[1]=Oe,v[2]=Ue,v[3]=Me,A.clearBufferiv(A.COLOR,0,v))}else q|=A.COLOR_BUFFER_BIT}F&&(q|=A.DEPTH_BUFFER_BIT),Y&&(q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),ye.dispose(),j.dispose(),Pe.dispose(),Ae.dispose(),Gt.dispose(),yt.dispose(),G.dispose(),ge.dispose(),ke.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",An),se.removeEventListener("sessionend",Xa),si.stop()};function he(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const x=xt.autoReset,F=Re.enabled,Y=Re.autoUpdate,q=Re.needsUpdate,B=Re.type;P(),xt.autoReset=x,Re.enabled=F,Re.autoUpdate=Y,Re.needsUpdate=q,Re.type=B}function oe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ee(x){const F=x.target;F.removeEventListener("dispose",ee),Te(F)}function Te(x){We(x),Ae.remove(x)}function We(x){const F=Ae.get(x).programs;F!==void 0&&(F.forEach(function(Y){Q.releaseProgram(Y)}),x.isShaderMaterial&&Q.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,Y,q,B,ae){F===null&&(F=le);const _e=B.isMesh&&B.matrixWorld.determinant()<0,we=y0(x,F,Y,q,B);Ee.setMaterial(q,_e);let Me=Y.index,Le=1;if(q.wireframe===!0){if(Me=_.getWireframeAttribute(Y),Me===void 0)return;Le=2}const Oe=Y.drawRange,Ue=Y.attributes.position;let Ke=Oe.start*Le,ct=(Oe.start+Oe.count)*Le;ae!==null&&(Ke=Math.max(Ke,ae.start*Le),ct=Math.min(ct,(ae.start+ae.count)*Le)),Me!==null?(Ke=Math.max(Ke,0),ct=Math.min(ct,Me.count)):Ue!=null&&(Ke=Math.max(Ke,0),ct=Math.min(ct,Ue.count));const Tt=ct-Ke;if(Tt<0||Tt===1/0)return;ge.setup(B,q,we,Y,Me);let mt,ut=xe;if(Me!==null&&(mt=w.get(Me),ut=Fe,ut.setIndex(mt)),B.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*rt()),ut.setMode(A.LINES)):ut.setMode(A.TRIANGLES);else if(B.isLine){let De=q.linewidth;De===void 0&&(De=1),Ee.setLineWidth(De*rt()),B.isLineSegments?ut.setMode(A.LINES):B.isLineLoop?ut.setMode(A.LINE_LOOP):ut.setMode(A.LINE_STRIP)}else B.isPoints?ut.setMode(A.POINTS):B.isSprite&&ut.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)va("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const De=B._multiDrawStarts,St=B._multiDrawCounts,Je=B._multiDrawCount,cn=Me?w.get(Me).bytesPerElement:1,Ri=Ae.get(q).currentProgram.getUniforms();for(let fn=0;fn<Je;fn++)Ri.setValue(A,"_gl_DrawID",fn),ut.render(De[fn]/cn,St[fn])}else if(B.isInstancedMesh)ut.renderInstances(Ke,Tt,B.count);else if(Y.isInstancedBufferGeometry){const De=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,St=Math.min(Y.instanceCount,De);ut.renderInstances(Ke,Tt,St)}else ut.render(Ke,Tt)};function pt(x,F,Y){x.transparent===!0&&x.side===Ut&&x.forceSinglePass===!1?(x.side=mn,x.needsUpdate=!0,mo(x,F,Y),x.side=no,x.needsUpdate=!0,mo(x,F,Y),x.side=Ut):mo(x,F,Y)}this.compile=function(x,F,Y=null){Y===null&&(Y=x),u=Pe.get(Y),u.init(F),E.push(u),Y.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),x!==Y&&x.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),u.setupLights();const q=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ae=B.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const we=ae[_e];pt(we,Y,B),q.add(we)}else pt(ae,Y,B),q.add(ae)}),u=E.pop(),q},this.compileAsync=function(x,F,Y=null){const q=this.compile(x,F,Y);return new Promise(B=>{function ae(){if(q.forEach(function(_e){Ae.get(_e).currentProgram.isReady()&&q.delete(_e)}),q.size===0){B(x);return}setTimeout(ae,10)}Be.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let st=null;function Fn(x){st&&st(x)}function An(){si.stop()}function Xa(){si.start()}const si=new u0;si.setAnimationLoop(Fn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(x){st=x,se.setAnimationLoop(x),x===null?si.stop():si.start()},se.addEventListener("sessionstart",An),se.addEventListener("sessionend",Xa),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,F,X),u=Pe.get(x,E.length),u.init(F),E.push(u),I.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),me.setFromProjectionMatrix(I,ja,F.reversedDepth),C=this.localClippingEnabled,D=de.init(this.clippingPlanes,C),m=j.get(x,T.length),m.init(),T.push(m),se.enabled===!0&&se.isPresenting===!0){const ae=M.xr.getDepthSensingMesh();ae!==null&&jo(ae,F,-1/0,M.sortObjects)}jo(x,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ue,ce),Ie=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ie&&ye.addToRenderList(m,x),this.info.render.frame++,D===!0&&de.beginShadows();const Y=u.state.shadowsArray;Re.render(Y,x,F),D===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(u.setupLights(),F.isArrayCamera){const ae=F.cameras;if(B.length>0)for(let _e=0,we=ae.length;_e<we;_e++){const Me=ae[_e];qa(q,B,x,Me)}Ie&&ye.render(x);for(let _e=0,we=ae.length;_e<we;_e++){const Me=ae[_e];Ya(m,x,Me,Me.viewport)}}else B.length>0&&qa(q,B,x,F),Ie&&ye.render(x),Ya(m,x,F);X!==null&&N===0&&(Xe.updateMultisampleRenderTarget(X),Xe.updateRenderTargetMipmap(X)),x.isScene===!0&&x.onAfterRender(M,x,F),ge.resetDefaultState(),S=-1,b=null,E.pop(),E.length>0?(u=E[E.length-1],D===!0&&de.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function jo(x,F,Y,q){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)Y=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)u.pushLight(x),x.castShadow&&u.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||me.intersectsSprite(x)){q&&fe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(I);const _e=G.update(x),we=x.material;we.visible&&m.push(x,_e,we,Y,fe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||me.intersectsObject(x))){const _e=G.update(x),we=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),fe.copy(x.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),fe.copy(_e.boundingSphere.center)),fe.applyMatrix4(x.matrixWorld).applyMatrix4(I)),Array.isArray(we)){const Me=_e.groups;for(let Le=0,Oe=Me.length;Le<Oe;Le++){const Ue=Me[Le],Ke=we[Ue.materialIndex];Ke&&Ke.visible&&m.push(x,_e,Ke,Y,fe.z,Ue)}}else we.visible&&m.push(x,_e,we,Y,fe.z,null)}}const ae=x.children;for(let _e=0,we=ae.length;_e<we;_e++)jo(ae[_e],F,Y,q)}function Ya(x,F,Y,q){const B=x.opaque,ae=x.transmissive,_e=x.transparent;u.setupLightsView(Y),D===!0&&de.setGlobalState(M.clippingPlanes,Y),q&&Ee.viewport(L.copy(q)),B.length>0&&po(B,F,Y),ae.length>0&&po(ae,F,Y),_e.length>0&&po(_e,F,Y),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function qa(x,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new Ei(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Vo:wi,minFilter:ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const ae=u.state.transmissionRenderTarget[q.id],_e=q.viewport||L;ae.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);const we=M.getRenderTarget(),Me=M.getActiveCubeFace(),Le=M.getActiveMipmapLevel();M.setRenderTarget(ae),M.getClearColor(W),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),Ie&&ye.render(Y);const Oe=M.toneMapping;M.toneMapping=Qn;const Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),D===!0&&de.setGlobalState(M.clippingPlanes,q),po(x,Y,q),Xe.updateMultisampleRenderTarget(ae),Xe.updateRenderTargetMipmap(ae),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ct=0,Tt=F.length;ct<Tt;ct++){const mt=F[ct],ut=mt.object,De=mt.geometry,St=mt.material,Je=mt.group;if(St.side===Ut&&ut.layers.test(q.layers)){const cn=St.side;St.side=mn,St.needsUpdate=!0,Ka(ut,Y,q,De,St,Je),St.side=cn,St.needsUpdate=!0,Ke=!0}}Ke===!0&&(Xe.updateMultisampleRenderTarget(ae),Xe.updateRenderTargetMipmap(ae))}M.setRenderTarget(we,Me,Le),M.setClearColor(W,z),Ue!==void 0&&(q.viewport=Ue),M.toneMapping=Oe}function po(x,F,Y){const q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ae=x.length;B<ae;B++){const _e=x[B],we=_e.object,Me=_e.geometry,Le=_e.group;let Oe=_e.material;Oe.allowOverride===!0&&q!==null&&(Oe=q),we.layers.test(Y.layers)&&Ka(we,F,Y,Me,Oe,Le)}}function Ka(x,F,Y,q,B,ae){x.onBeforeRender(M,F,Y,q,B,ae),x.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(M,F,Y,q,x,ae),B.transparent===!0&&B.side===Ut&&B.forceSinglePass===!1?(B.side=mn,B.needsUpdate=!0,M.renderBufferDirect(Y,F,q,B,x,ae),B.side=no,B.needsUpdate=!0,M.renderBufferDirect(Y,F,q,B,x,ae),B.side=Ut):M.renderBufferDirect(Y,F,q,B,x,ae),x.onAfterRender(M,F,Y,q,B,ae)}function mo(x,F,Y){F.isScene!==!0&&(F=le);const q=Ae.get(x),B=u.state.lights,ae=u.state.shadowsArray,_e=B.state.version,we=Q.getParameters(x,B.state,ae,F,Y),Me=Q.getProgramCacheKey(we);let Le=q.programs;q.environment=x.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(x.isMeshStandardMaterial?yt:Gt).get(x.envMap||q.environment),q.envMapRotation=q.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,Le===void 0&&(x.addEventListener("dispose",ee),Le=new Map,q.programs=Le);let Oe=Le.get(Me);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===_e)return Za(x,we),Oe}else we.uniforms=Q.getUniforms(x),x.onBeforeCompile(we,M),Oe=Q.acquireProgram(we,Me),Le.set(Me,Oe),q.uniforms=we.uniforms;const Ue=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ue.clippingPlanes=de.uniform),Za(x,we),q.needsLights=P0(x),q.lightsStateVersion=_e,q.needsLights&&(Ue.ambientLightColor.value=B.state.ambient,Ue.lightProbe.value=B.state.probe,Ue.directionalLights.value=B.state.directional,Ue.directionalLightShadows.value=B.state.directionalShadow,Ue.spotLights.value=B.state.spot,Ue.spotLightShadows.value=B.state.spotShadow,Ue.rectAreaLights.value=B.state.rectArea,Ue.ltc_1.value=B.state.rectAreaLTC1,Ue.ltc_2.value=B.state.rectAreaLTC2,Ue.pointLights.value=B.state.point,Ue.pointLightShadows.value=B.state.pointShadow,Ue.hemisphereLights.value=B.state.hemi,Ue.directionalShadowMap.value=B.state.directionalShadowMap,Ue.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ue.spotShadowMap.value=B.state.spotShadowMap,Ue.spotLightMatrix.value=B.state.spotLightMatrix,Ue.spotLightMap.value=B.state.spotLightMap,Ue.pointShadowMap.value=B.state.pointShadowMap,Ue.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Oe,q.uniformsList=null,Oe}function $a(x){if(x.uniformsList===null){const F=x.currentProgram.getUniforms();x.uniformsList=Io.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function Za(x,F){const Y=Ae.get(x);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function y0(x,F,Y,q,B){F.isScene!==!0&&(F=le),Xe.resetTextureUnits();const ae=F.fog,_e=q.isMeshStandardMaterial?F.environment:null,we=X===null?M.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Wo,Me=(q.isMeshStandardMaterial?yt:Gt).get(q.envMap||_e),Le=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Oe=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!Y.morphAttributes.position,Ke=!!Y.morphAttributes.normal,ct=!!Y.morphAttributes.color;let Tt=Qn;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Tt=M.toneMapping);const mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ut=mt!==void 0?mt.length:0,De=Ae.get(q),St=u.state.lights;if(D===!0&&(C===!0||x!==b)){const qt=x===b&&q.id===S;de.setState(q,x,qt)}let Je=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==St.state.version||De.outputColorSpace!==we||B.isBatchedMesh&&De.batching===!1||!B.isBatchedMesh&&De.batching===!0||B.isBatchedMesh&&De.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&De.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&De.instancing===!1||!B.isInstancedMesh&&De.instancing===!0||B.isSkinnedMesh&&De.skinning===!1||!B.isSkinnedMesh&&De.skinning===!0||B.isInstancedMesh&&De.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&De.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&De.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&De.instancingMorph===!1&&B.morphTexture!==null||De.envMap!==Me||q.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==de.numPlanes||De.numIntersection!==de.numIntersection)||De.vertexAlphas!==Le||De.vertexTangents!==Oe||De.morphTargets!==Ue||De.morphNormals!==Ke||De.morphColors!==ct||De.toneMapping!==Tt||De.morphTargetsCount!==ut)&&(Je=!0):(Je=!0,De.__version=q.version);let cn=De.currentProgram;Je===!0&&(cn=mo(q,F,B));let Ri=!1,fn=!1,ki=!1;const bt=cn.getUniforms(),_n=De.uniforms;if(Ee.useProgram(cn.program)&&(Ri=!0,fn=!0,ki=!0),q.id!==S&&(S=q.id,fn=!0),Ri||b!==x){Ee.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),bt.setValue(A,"projectionMatrix",x.projectionMatrix),bt.setValue(A,"viewMatrix",x.matrixWorldInverse);const tn=bt.map.cameraPosition;tn!==void 0&&tn.setValue(A,J.setFromMatrixPosition(x.matrixWorld)),Ne.logarithmicDepthBuffer&&bt.setValue(A,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(A,"isOrthographic",x.isOrthographicCamera===!0),b!==x&&(b=x,fn=!0,ki=!0)}if(B.isSkinnedMesh){bt.setOptional(A,B,"bindMatrix"),bt.setOptional(A,B,"bindMatrixInverse");const qt=B.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),bt.setValue(A,"boneTexture",qt.boneTexture,Xe))}B.isBatchedMesh&&(bt.setOptional(A,B,"batchingTexture"),bt.setValue(A,"batchingTexture",B._matricesTexture,Xe),bt.setOptional(A,B,"batchingIdTexture"),bt.setValue(A,"batchingIdTexture",B._indirectTexture,Xe),bt.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&bt.setValue(A,"batchingColorTexture",B._colorsTexture,Xe));const vn=Y.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&re.update(B,Y,cn),(fn||De.receiveShadow!==B.receiveShadow)&&(De.receiveShadow=B.receiveShadow,bt.setValue(A,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(_n.envMap.value=Me,_n.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),fn&&(bt.setValue(A,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&C0(_n,ki),ae&&q.fog===!0&&ie.refreshFogUniforms(_n,ae),ie.refreshMaterialUniforms(_n,q,H,Z,u.state.transmissionRenderTarget[x.id]),Io.upload(A,$a(De),_n,Xe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Io.upload(A,$a(De),_n,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(A,"center",B.center),bt.setValue(A,"modelViewMatrix",B.modelViewMatrix),bt.setValue(A,"normalMatrix",B.normalMatrix),bt.setValue(A,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const qt=q.uniformsGroups;for(let tn=0,Qo=qt.length;tn<Qo;tn++){const li=qt[tn];ke.update(li,cn),ke.bind(li,cn)}}return cn}function C0(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function P0(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(x,F,Y){const q=Ae.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ae.get(x.texture).__webglTexture=F,Ae.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,F){const Y=Ae.get(x);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0};const I0=A.createFramebuffer();this.setRenderTarget=function(x,F=0,Y=0){X=x,R=F,N=Y;let q=!0,B=null,ae=!1,_e=!1;if(x){const Me=Ae.get(x);if(Me.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(A.FRAMEBUFFER,null),q=!1;else if(Me.__webglFramebuffer===void 0)Xe.setupRenderTarget(x);else if(Me.__hasExternalTextures)Xe.rebindTextures(x,Ae.get(x.texture).__webglTexture,Ae.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Ue=x.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&Ae.has(Ue)&&(x.width!==Ue.image.width||x.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(x)}}const Le=x.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);const Oe=Ae.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?B=Oe[F][Y]:B=Oe[F],ae=!0):x.samples>0&&Xe.useMultisampledRTT(x)===!1?B=Ae.get(x).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[Y]:B=Oe,L.copy(x.viewport),O.copy(x.scissor),K=x.scissorTest}else L.copy(ve).multiplyScalar(H).floor(),O.copy(qe).multiplyScalar(H).floor(),K=te;if(Y!==0&&(B=I0),Ee.bindFramebuffer(A.FRAMEBUFFER,B)&&q&&Ee.drawBuffers(x,B),Ee.viewport(L),Ee.scissor(O),Ee.setScissorTest(K),ae){const Me=Ae.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,Y)}else if(_e){const Me=F;for(let Le=0;Le<x.textures.length;Le++){const Oe=Ae.get(x.textures[Le]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Le,Oe.__webglTexture,Y,Me)}}else if(x!==null&&Y!==0){const Me=Ae.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Me.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(x,F,Y,q,B,ae,_e,we=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){Ee.bindFramebuffer(A.FRAMEBUFFER,Me);try{const Le=x.textures[we],Oe=Le.format,Ue=Le.type;if(!Ne.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-q&&Y>=0&&Y<=x.height-B&&(x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+we),A.readPixels(F,Y,q,B,Ce.convert(Oe),Ce.convert(Ue),ae))}finally{const Le=X!==null?Ae.get(X).__webglFramebuffer:null;Ee.bindFramebuffer(A.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(x,F,Y,q,B,ae,_e,we=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(F>=0&&F<=x.width-q&&Y>=0&&Y<=x.height-B){Ee.bindFramebuffer(A.FRAMEBUFFER,Me);const Le=x.textures[we],Oe=Le.format,Ue=Le.type;if(!Ne.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.bufferData(A.PIXEL_PACK_BUFFER,ae.byteLength,A.STREAM_READ),x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+we),A.readPixels(F,Y,q,B,Ce.convert(Oe),Ce.convert(Ue),0);const ct=X!==null?Ae.get(X).__webglFramebuffer:null;Ee.bindFramebuffer(A.FRAMEBUFFER,ct);const Tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await F0(A,Tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ae),A.deleteBuffer(Ke),A.deleteSync(Tt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,F=null,Y=0){const q=Math.pow(2,-Y),B=Math.floor(x.image.width*q),ae=Math.floor(x.image.height*q),_e=F!==null?F.x:0,we=F!==null?F.y:0;Xe.setTexture2D(x,0),A.copyTexSubImage2D(A.TEXTURE_2D,Y,0,0,_e,we,B,ae),Ee.unbindTexture()};const U0=A.createFramebuffer(),D0=A.createFramebuffer();this.copyTextureToTexture=function(x,F,Y=null,q=null,B=0,ae=null){ae===null&&(B!==0?(va("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let _e,we,Me,Le,Oe,Ue,Ke,ct,Tt;const mt=x.isCompressedTexture?x.mipmaps[ae]:x.image;if(Y!==null)_e=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Oe=Y.min.y,Ue=Y.isBox3?Y.min.z:0;else{const vn=Math.pow(2,-B);_e=Math.floor(mt.width*vn),we=Math.floor(mt.height*vn),x.isDataArrayTexture?Me=mt.depth:x.isData3DTexture?Me=Math.floor(mt.depth*vn):Me=1,Le=0,Oe=0,Ue=0}q!==null?(Ke=q.x,ct=q.y,Tt=q.z):(Ke=0,ct=0,Tt=0);const ut=Ce.convert(F.format),De=Ce.convert(F.type);let St;F.isData3DTexture?(Xe.setTexture3D(F,0),St=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xe.setTexture2DArray(F,0),St=A.TEXTURE_2D_ARRAY):(Xe.setTexture2D(F,0),St=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);const Je=A.getParameter(A.UNPACK_ROW_LENGTH),cn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ri=A.getParameter(A.UNPACK_SKIP_PIXELS),fn=A.getParameter(A.UNPACK_SKIP_ROWS),ki=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,mt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,mt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Le),A.pixelStorei(A.UNPACK_SKIP_ROWS,Oe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ue);const bt=x.isDataArrayTexture||x.isData3DTexture,_n=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){const vn=Ae.get(x),qt=Ae.get(F),tn=Ae.get(vn.__renderTarget),Qo=Ae.get(qt.__renderTarget);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,tn.__webglFramebuffer),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,Qo.__webglFramebuffer);for(let li=0;li<Me;li++)bt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.get(x).__webglTexture,B,Ue+li),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.get(F).__webglTexture,ae,Tt+li)),A.blitFramebuffer(Le,Oe,_e,we,Ke,ct,_e,we,A.DEPTH_BUFFER_BIT,A.NEAREST);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||Ae.has(x)){const vn=Ae.get(x),qt=Ae.get(F);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,U0),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,D0);for(let tn=0;tn<Me;tn++)bt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,vn.__webglTexture,B,Ue+tn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,vn.__webglTexture,B),_n?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,qt.__webglTexture,ae,Tt+tn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,qt.__webglTexture,ae),B!==0?A.blitFramebuffer(Le,Oe,_e,we,Ke,ct,_e,we,A.COLOR_BUFFER_BIT,A.NEAREST):_n?A.copyTexSubImage3D(St,ae,Ke,ct,Tt+tn,Le,Oe,_e,we):A.copyTexSubImage2D(St,ae,Ke,ct,Le,Oe,_e,we);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else _n?x.isDataTexture||x.isData3DTexture?A.texSubImage3D(St,ae,Ke,ct,Tt,_e,we,Me,ut,De,mt.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(St,ae,Ke,ct,Tt,_e,we,Me,ut,mt.data):A.texSubImage3D(St,ae,Ke,ct,Tt,_e,we,Me,ut,De,mt):x.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ae,Ke,ct,_e,we,ut,De,mt.data):x.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ae,Ke,ct,mt.width,mt.height,ut,mt.data):A.texSubImage2D(A.TEXTURE_2D,ae,Ke,ct,_e,we,ut,De,mt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Je),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,cn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ri),A.pixelStorei(A.UNPACK_SKIP_ROWS,fn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ki),ae===0&&F.generateMipmaps&&A.generateMipmap(St),Ee.unbindTexture()},this.initRenderTarget=function(x){Ae.get(x).__webglFramebuffer===void 0&&Xe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Xe.setTextureCube(x,0):x.isData3DTexture?Xe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Xe.setTexture2DArray(x,0):Xe.setTexture2D(x,0),Ee.unbindTexture()},this.resetState=function(){R=0,N=0,X=null,Ee.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ja}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=It._getDrawingBufferColorSpace(t),n.unpackColorSpace=It._getUnpackColorSpace()}}function Yh(){const e={haze:{value:new He(13217422)},zenith:{value:new He(7702931)},light:{value:new He(16769704)},sunDir:{value:new ze(-.72,.24,-.64)},band:{value:0},cover:{value:.3},night:{value:0},time:{value:0}},t=new ln({side:mn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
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
}`}),n=new vt(new Ft(224,32,14),t);return n.renderOrder=-2,{g:n,uniforms:e}}function Eo(e,t=1){const n=new $l().load(e);return n.colorSpace=Ln,n.wrapS=n.wrapT=ai,n.repeat.set(t,t),n.anisotropy=4,n}function qh(e,t){const n=e.getAttribute("position"),i=e.getAttribute("normal"),a=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){const r=Math.abs(i.getX(o)),s=Math.abs(i.getY(o)),l=Math.abs(i.getZ(o)),c=n.getX(o),d=n.getY(o),f=n.getZ(o);let h=c,p=d;s>.72?(h=c,p=f):r>l&&(h=f),a[o*2]=h/t,a[o*2+1]=p/t}e.setAttribute("uv",new wn(a,2))}function Kh(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");let n=4611;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);t.lineCap="round";for(let o=0;o<14;o++){const r=o/14*Math.PI*2,s=46+i()*62,l=128+Math.cos(r)*s,c=128+Math.sin(r)*s;t.strokeStyle="#514631",t.lineWidth=2,t.beginPath(),t.moveTo(128,130),t.quadraticCurveTo(120+(l-128)*.44,120+(c-128)*.44,l,c),t.stroke();for(let d=0;d<20;d++){const f=.3+i()*.78,h=128+(l-128)*f+(i()-.5)*38,p=130+(c-130)*f+(i()-.5)*36;t.save(),t.translate(h,p),t.rotate(r+i()*2);const g=2.2+i()*4.6;t.fillStyle=["#b78338","#ba8943","#c79448","#977335","#c9a04e","#8f733b","#a66c36","#b48448"][Math.floor(i()*8)],t.beginPath(),t.moveTo(-g,0),t.quadraticCurveTo(0,-g*.8,g*.9,0),t.quadraticCurveTo(-g*.2,g*.65,-g,0),t.fill(),t.restore()}}const a=new ri(e);return a.colorSpace=Ln,a}function _0(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);return n.addColorStop(0,"rgba(22,28,21,.58)"),n.addColorStop(.58,"rgba(21,27,22,.31)"),n.addColorStop(1,"rgba(20,25,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new ri(e)}function v0(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},r={},s=e[0].morphTargetsRelative,l=new kt;let c=0;for(let d=0;d<e.length;++d){const f=e[d];let h=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p])}if(t){let p;if(n)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(n){let d=0;const f=[];for(let h=0;h<e.length;++h){const p=e[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+d);d+=e[h].attributes.position.count}l.setIndex(f)}for(const d in o){const f=rs(o[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(const d in r){const f=r[d][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<f;++h){const p=[];for(let v=0;v<r[d].length;++v)p.push(r[d][v][h]);const g=rs(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function rs(e){let t,n,i,a=-1,o=0;for(let c=0;c<e.length;++c){const d=e[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=d.itemSize),n!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=d.gpuType),a!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*n}const r=new t(o),s=new wn(r,n,i);let l=0;for(let c=0;c<e.length;++c){const d=e[c];if(d.isInterleavedBufferAttribute){const f=l/n;for(let h=0,p=d.count;h<p;h++)for(let g=0;g<n;g++){const v=d.getComponent(h,g);s.setComponent(h+f,g,v)}}else r.set(d.array,l);l+=d.count*n}return a!==void 0&&(s.gpuType=a),s}const $=4798509,Rt=5783344,jt=9602677,je=12819542;let Uo=3149;function $h(e=3149){Uo=e}function ne(){return Uo=Math.imul(Uo,1664525)+1013904223>>>0,Uo/4294967296}function ss(e){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.fillStyle="#ccc4b9",n.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let o=-32;o<256;o+=32){const r=o+(a%32?16:0),s=Math.floor(152+ne()*58);n.fillStyle="rgb("+s+","+(s-4)+","+(s-11)+")",n.beginPath(),n.roundRect(r+1,a+1,30,14,e==="roof"?2:5),n.fill(),n.fillStyle="rgba(255,244,218,.26)",n.fillRect(r+4,a+2,23,1)}for(let a=0;a<6200;a++)n.fillStyle=ne()>.5?"#ffffff10":"#39291f0e",n.fillRect(ne()*256,ne()*256,2,1);const i=new ri(t);return i.wrapS=i.wrapT=ai,i.colorSpace=Ln,i}const ls=48,cs={wood:1.45,roof:3.1,plaster:4.7,stone:2.6,slate:2.2,floor:2,flags:3.2};class xn{constructor(t,n=!1,i=!1){this.spatial=n,this.single=i,this.mats=t}group=new un;batches=new Map;lanterns=[];mats;add(t,n,i,a,o,r=0,s=0,l=0,c="plain"){const d=new Dt().compose(new ze(n,i,a),new ii().setFromEuler(new Ve(r,s,l)),new ze(1,1,1));t.applyMatrix4(d),c==="plain"&&[$,Rt,8675391,8477499,8547148,7753780,9005643,7361080].includes(o)&&(c="wood"),c==="plain"&&o===jt&&this.mats.stone&&(c="stone"),c==="plain"&&[12819312,11894879,13287584,9597534,12101766,jt].includes(o)&&(c="plaster"),!this.mats[c]&&!this.single&&(c=c==="stone"?"plaster":c==="slate"?"roof":"plain"),cs[c]&&qh(t,cs[c]);let f=new He(o);c==="roof"&&f.lerp(new He(16777215),.7),c==="slate"&&f.lerp(new He(9213078),.5),c==="wood"&&f.lerp(new He(16777215),.59),c==="plaster"&&f.lerp(new He(16777215),.27),c==="stone"&&f.lerp(new He(16777215),.35),c==="floor"&&f.lerp(new He(16777215),.4);const h=t.getAttribute("position"),p=[];for(let T=0;T<h.count;T++){const E=.96+.04*Math.sin(h.getY(T)*3+n);p.push(f.r*E,f.g*E,f.b*E)}t.setAttribute("color",new ht(p,3)),t.getAttribute("uv")||t.setAttribute("uv",new ht(new Float32Array(h.count*2),2));const g=t.index?t.toNonIndexed():t;g!==t&&t.dispose();const v=this.single?"plain":c,m=this.spatial?v+":"+Math.floor(n/ls)+":"+Math.floor(a/ls):v,u=this.batches.get(m)||[];u.push(g),this.batches.set(m,u)}box(t,n,i,a,o,r,s,l=0,c=0,d=0,f="plain"){this.add(new oo(a,o,r),t,n,i,s,l,c,d,f)}cyl(t,n,i,a,o,r,s,l=10,c=0,d=0){this.add(new Mt(a,o,r,l),t,n,i,s,d,0,c)}beam(t,n,i,a=$){const o=new ze(...t),r=new ze(...n).sub(o),s=new oo(i,r.length(),i);s.applyQuaternion(new ii().setFromUnitVectors(new ze(0,1,0),r.clone().normalize())),o.addScaledVector(r,.5),this.add(s,o.x,o.y,o.z,a)}done(){for(const[t,n]of this.batches){const i=new vt(v0(n),this.mats[t.split(":")[0]]);n.forEach(a=>a.dispose()),i.castShadow=t!=="ground"&&t!=="sign",i.receiveShadow=!0,this.group.add(i)}return this.batches.clear(),this.group}}function Yt(e,t,n,i=0){e.cyl(t,i+.58,n,.43,.48,1.05,8477499,11);for(const a of[.22,.88])e.cyl(t,i+a,n,.485,.485,.07,4276800,11)}function gn(e,t,n,i=2,a=1){e.box(t,1,n,i,.16,a,8675391);for(const o of[-1,1])for(const r of[-1,1])e.box(t+o*(i/2-.14),.48,n+r*(a/2-.12),.15,.96,.15,$)}function en(e,t,n,i){e.lanterns.push([t,n,i]),e.box(t,n+.4,i,.51,.12,.48,4144179),e.box(t,n,i,.34,.65,.34,16763761,0,0,0,"light"),e.box(t,n-.36,i,.45,.12,.46,$);for(const a of[-1,1])for(const o of[-1,1])e.box(t+a*.17,n,i+o*.17,.045,.69,.045,$)}const Zh=1521728,$t=4354155,Pt=11289898,fs=16110228,$e=10128504,Tn=7300956,ds=14208178,qo=14274488;function Vi(e=256){const t=document.createElement("canvas");return t.width=t.height=e,[t,t.getContext("2d")]}function Wi(e,t=!0){const n=new ri(e);return n.colorSpace=Ln,t&&(n.wrapS=n.wrapT=ai),n.anisotropy=4,n}function Ga(e,t,n){for(let i=0;i<t;i++)e.fillStyle=ne()>.5?"#ffffff0c":"#2a1e140f",e.fillRect(ne()*n,ne()*n,1+ne()*2,1)}function jh(){const[e,t]=Vi();t.fillStyle="#857a6c",t.fillRect(0,0,256,256);let n=0;for(;n<256;){const i=26+Math.floor(ne()*3)*6;let a=-Math.floor(ne()*40);for(;a<256;){const o=34+Math.floor(ne()*40),r=170+ne()*50;t.fillStyle=`rgb(${r},${r-6},${r-16})`,t.beginPath(),t.roundRect(a+2,n+2,o-3,Math.min(i,256-n)-3,3),t.fill(),t.fillStyle="rgba(255,246,226,.18)",t.fillRect(a+4,n+3,o-8,2),t.fillStyle="rgba(40,30,20,.12)",t.fillRect(a+3,n+i-5,o-6,2),a+=o}n+=i}return Ga(t,5e3,256),Wi(e)}function Qh(){const[e,t]=Vi();t.fillStyle="#2e3e3d",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)for(let i=-16;i<256;i+=24){const a=i+(n/16%2?12:0),o=120+ne()*70;t.fillStyle=`rgb(${o-10},${o-2},${o+2})`,t.beginPath(),t.roundRect(a+1,n+1,22,15,[0,0,4,4]),t.fill(),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(a+2,n+12,20,2)}return Ga(t,3e3,256),Wi(e)}function x0(){const[e,t]=Vi(512);t.fillStyle="#4b453d",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=64)for(let i=0;i<512;i+=64){const a=ne()>.6,o=a?2:1;for(let r=0;r<o;r++){const s=128+ne()*50,l=a?32:64;t.fillStyle=`rgb(${s+8},${s},${s-12})`,t.beginPath(),t.roundRect(i+r*l+3,n+3,l-6,58,6),t.fill(),t.fillStyle="rgba(255,240,210,.1)",t.fillRect(i+r*l+6,n+6,l-14,3)}}for(let n=0;n<9e3;n++)t.fillStyle=ne()>.5?"#ffffff0d":"#1e18100f",t.fillRect(ne()*512,ne()*512,2,2);return Wi(e)}function Jh(){const[e,t]=Vi();t.fillStyle="#6f6551",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=80+ne()*90;t.fillStyle=`rgb(${i+10},${i},${i-16})`,t.beginPath(),t.arc(ne()*256,ne()*256,1+ne()*2.6,0,7),t.fill()}for(let n=0;n<260;n++){t.strokeStyle=["#6d7a4f","#8a8a52","#a07d40"][n%3];const i=ne()*256,a=ne()*256;t.beginPath(),t.moveTo(i,a),t.lineTo(i+(ne()-.5)*6,a-4-ne()*6),t.stroke()}return Wi(e)}function ep(){const[e,t]=Vi();for(let n=0;n<256;n+=32){const i=120+ne()*40;t.fillStyle=`rgb(${i+30},${i+4},${i-24})`,t.fillRect(n,0,32,256),t.fillStyle="rgba(40,26,14,.5)",t.fillRect(n,0,2,256);const a=ne()*256;t.fillRect(n,a,32,2);for(let o=0;o<18;o++)t.fillStyle="rgba(60,36,20,.16)",t.fillRect(n+3+ne()*26,ne()*256,1,30+ne()*60)}return Ga(t,2e3,256),Wi(e)}const Jn={mortuary:0,mill:1,hall:2,inn:3,lodgings:4,apothecary:5,bath:6,cooper:7,bakery:8,weaver:9,house:10,scribe:11,guild:12,widow:13,ferry:14,carver:15};function tp(){const[e,t]=Vi(512),n="#2a221b",i="#e9b866",a="#efe1bf",o="#a3412a",r="#2f5f66",s=(d,f,h)=>{const p=d%4*128,g=Math.floor(d/4)*128;t.save(),t.translate(p,g),t.fillStyle=f,t.fillRect(0,0,128,128),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(6,6,116,116),t.translate(64,64),t.lineCap=t.lineJoin="round",h(),t.restore()},l=(d,f)=>{t.fillStyle=d,t.beginPath(),f(),t.fill()},c=(d,f,h)=>{t.strokeStyle=d,t.lineWidth=f,t.beginPath(),h(),t.stroke()};return s(0,"#3d4a4a",()=>{l(a,()=>{t.moveTo(-40,20),t.quadraticCurveTo(0,-46,40,20),t.closePath()}),c(n,4,()=>{t.moveTo(-20,8),t.quadraticCurveTo(0,18,20,8)})}),s(1,r,()=>{c(a,7,()=>t.arc(0,0,36,0,7));for(let d=0;d<8;d++)c(a,4,()=>{t.moveTo(0,0),t.lineTo(Math.cos(d*.785)*36,Math.sin(d*.785)*36)})}),s(2,o,()=>{l(i,()=>t.arc(0,-6,28,0,7)),l(o,()=>t.arc(0,-6,14,0,7)),l(i,()=>{t.moveTo(-14,16),t.lineTo(-22,44),t.lineTo(-6,34),t.lineTo(0,20),t.moveTo(14,16),t.lineTo(22,44),t.lineTo(6,34),t.lineTo(0,20)})}),s(3,"#c69a52",()=>{l(n,()=>t.ellipse(0,14,14,24,0,0,7));for(const d of[-1,1])c(n,6,()=>{t.moveTo(d*8,-6),t.quadraticCurveTo(d*30,-20,d*26,-46)}),c(n,5,()=>{t.moveTo(d*22,-22),t.lineTo(d*40,-30),t.moveTo(d*26,-34),t.lineTo(d*14,-44)})}),s(4,"#3b3732",()=>{l(a,()=>{t.ellipse(-8,-4,22,26,0,0,7)}),l(a,()=>{t.moveTo(8,-10),t.quadraticCurveTo(50,6,42,30),t.quadraticCurveTo(20,16,6,14)}),l(n,()=>t.arc(-6,-8,6,0,7))}),s(5,"#4d5e45",()=>{l(i,()=>{t.moveTo(-34,-4),t.lineTo(34,-4),t.quadraticCurveTo(30,36,0,38),t.quadraticCurveTo(-30,36,-34,-4)}),c(a,9,()=>{t.moveTo(8,-4),t.lineTo(30,-42)})}),s(6,"#6b4a35",()=>{l(i,()=>{t.moveTo(-30,-6),t.lineTo(30,-6),t.lineTo(22,38),t.lineTo(-22,38)}),c(n,4,()=>{t.moveTo(-26,10),t.lineTo(26,10),t.moveTo(-24,24),t.lineTo(24,24)}),c("#7f9a55",6,()=>{for(let d=0;d<6;d++)t.moveTo(0,-8),t.lineTo(-24+d*10,-46)})}),s(7,"#3e4c48",()=>{l(i,()=>t.ellipse(0,0,28,40,0,0,7)),c(n,5,()=>{t.moveTo(-28,-16),t.lineTo(28,-16),t.moveTo(-28,16),t.lineTo(28,16)})}),s(8,"#7a3d2a",()=>{c(i,11,()=>{t.moveTo(-30,26),t.bezierCurveTo(-60,-40,20,-40,16,8),t.moveTo(30,26),t.bezierCurveTo(60,-40,-20,-40,-16,8)})}),s(9,"#5d4062",()=>{l(i,()=>{t.moveTo(-46,0),t.quadraticCurveTo(0,-22,46,0),t.quadraticCurveTo(0,22,-46,0)}),c("#9fc0c8",4,()=>{t.moveTo(-40,30),t.quadraticCurveTo(0,6,40,34)})}),s(10,"#2f3c46",()=>{l(i,()=>t.ellipse(0,22,34,12,0,0,7)),l("#f3cf72",()=>{t.moveTo(-6,8),t.quadraticCurveTo(-10,-24,0,-44),t.quadraticCurveTo(10,-24,6,8)})}),s(11,"#46413b",()=>{l(a,()=>{t.moveTo(-30,40),t.quadraticCurveTo(-10,-20,40,-44),t.quadraticCurveTo(10,0,-24,40)}),l(n,()=>t.ellipse(22,30,16,10,0,0,7))}),s(12,"#6c5a33",()=>{c(a,6,()=>{t.moveTo(0,-40),t.lineTo(0,36),t.moveTo(-40,-26),t.lineTo(40,-26),t.moveTo(-36,-26),t.lineTo(-44,6),t.moveTo(-36,-26),t.lineTo(-28,6),t.moveTo(36,-26),t.lineTo(28,6),t.moveTo(36,-26),t.lineTo(44,6),t.moveTo(-20,36),t.lineTo(20,36)}),l(i,()=>t.ellipse(-36,8,13,5,0,0,7)),l(i,()=>t.ellipse(36,8,13,5,0,0,7))}),s(13,"#3f5a44",()=>{l("#b6a65a",()=>t.ellipse(0,-4,26,36,0,0,7)),c("#3f5a44",3,()=>{t.moveTo(0,-38),t.lineTo(0,44)})}),s(14,r,()=>{c(a,7,()=>{t.moveTo(-40,-40),t.lineTo(24,24)}),l(a,()=>t.ellipse(30,30,10,18,-.78,0,7)),c("#9fc0c8",5,()=>{t.moveTo(-50,34),t.quadraticCurveTo(-30,22,-10,34),t.quadraticCurveTo(10,46,30,34)})}),s(15,"#7c5a3a",()=>{l(a,()=>{t.moveTo(-44,10),t.lineTo(30,-24),t.lineTo(34,-14),t.lineTo(-40,20)}),l(n,()=>t.roundRect(30,-34,16,26,4))}),Wi(e,!1)}class za{constructor(t,n,i,a){this.k=t,this.x=n,this.z=i,this.s=a}X(t){return this.x+this.s*t}add(t,n,i,a,o,r=0,s=0,l=0,c="plain"){if(this.s<0){const d=new Dt().makeRotationFromEuler(new Ve(r,s,l));t.applyMatrix4(d),np(t),this.k.add(t,this.X(n),i,this.z+a,o,0,0,0,c)}else this.k.add(t,this.X(n),i,this.z+a,o,r,s,l,c)}box(t,n,i,a,o,r,s,l=0,c=0,d=0,f="plain"){this.k.box(this.X(t),n,this.z+i,a,o,r,s,l,this.s*c,this.s*d,f)}cyl(t,n,i,a,o,r,s,l=10,c=0,d=0,f="plain"){this.k.add(new Mt(a,o,r,l),this.X(t),n,this.z+i,s,d,0,this.s*c,f)}beam(t,n,i,a=$){this.k.beam([this.X(t[0]),t[1],this.z+t[2]],[this.X(n[0]),n[1],this.z+n[2]],i,a)}}function np(e){e.scale(-1,1,1);const t=n=>{const i=n.array,a=n.itemSize;for(let o=0;o<n.count;o+=3)for(let r=0;r<a;r++){const s=i[(o+1)*a+r];i[(o+1)*a+r]=i[(o+2)*a+r],i[(o+2)*a+r]=s}};if(e.index){const n=e.index.array;for(let i=0;i<n.length;i+=3){const a=n[i+1];n[i+1]=n[i+2],n[i+2]=a}}else for(const n of Object.keys(e.attributes))t(e.attributes[n])}function us(e){const t=new kt;return t.setAttribute("position",new ht(e.flat(),3)),t.computeVertexNormals(),t}function Wt(e,t){const n=t.over??.55,i=t.col??Pt,a=t.type??"roof",o=(t.u0+t.u1)/2,r=(t.v0+t.v1)/2;if(t.along==="v"){const s=(t.u1-t.u0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const d of[-1,1])e.box(o+d*(s/2+n/2*Math.cos(l)),t.y+t.rise/2-n/2*Math.sin(l)+.12,r,c,.24,t.v1-t.v0+n*2,i,0,0,-l*d,a);if(e.box(o,t.y+t.rise+.12,r,.34,.26,t.v1-t.v0+n*2,5978668),!t.noGable)for(const d of[t.v0,t.v1])e.add(us([[t.u0-o,0,0],[t.u1-o,0,0],[0,t.rise,0]]),o,t.y,d,t.wall??ds,0,0,0,t.wallType??"plain")}else{const s=(t.v1-t.v0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const d of[-1,1])e.box(o,t.y+t.rise/2-n/2*Math.sin(l)+.12,r+d*(s/2+n/2*Math.cos(l)),t.u1-t.u0+n*2,.24,c,i,l*d,0,0,a);if(e.box(o,t.y+t.rise+.12,r,t.u1-t.u0+n*2,.26,.34,5978668),!t.noGable)for(const d of[t.u0,t.u1])e.add(us([[0,0,t.v0-r],[0,0,t.v1-r],[0,t.rise,0]]),d,t.y,r,t.wall??ds,0,0,0,t.wallType??"plain")}}function Ze(e,t,n,i,a,o,r,s,l,c="plain"){t.axis==="u"?e.box(t.at+t.n*a,i,n,s,r,o,l,0,0,0,c):e.box(n,i,t.at+t.n*a,o,r,s,l,0,0,0,c)}function Ht(e,t,n,i,a=.9,o=1.25,r=!1,s=4354155){if(Ze(e,t,n,i,.02,a+.22,o+.22,.14,Rt),Ze(e,t,n,i,.07,a,o,.08,r?15249506:3426122,r?"light":"plain"),Ze(e,t,n,i,.12,.07,o,.06,$),Ze(e,t,n,i+o*.1,.12,a,.07,.06,$),Ze(e,t,n,i-o/2-.1,.12,a+.36,.1,.22,Rt),s>=0)for(const l of[-1,1])Ze(e,t,n+l*(a/2+.27),i,.08,.42,o+.1,.06,s)}function Un(e,t,n,i=1.3,a=2.35,o=7227953,r=0){Ze(e,t,n,r+a/2+.12,.02,i+.34,a+.25,.16,$),Ze(e,t,n,r+a/2,.07,i,a,.08,o);for(let s=1;s<4;s++)Ze(e,t,n-i/2+s*i/4,r+a/2,.12,.04,a,.03,3942942);for(const s of[.55,a-.5])Ze(e,t,n,r+s,.13,i*.9,.08,.04,3026476);Ze(e,t,n+i*.32,r+1.15,.16,.1,.1,.08,je)}function ei(e,t,n,i,a,o,r=1.6,s=!0){const l=Math.max(2,Math.round((i-n)/r)),c=(i-n)/l;for(let d=0;d<=l;d++)Ze(e,t,n+d*c,(a+o)/2,.06,.18,o-a,.12,$);for(const d of[a+.08,o-.08])Ze(e,t,(n+i)/2,d,.06,i-n+.1,.18,.13,$);if(s)for(let d=0;d<l;d+=2){const f=(g,v)=>t.axis==="u"?[t.at+t.n*.06,v,g]:[g,v,t.at+t.n*.06],h=n+d*c,p=d/2%2;e.beam(f(p?h+c:h,a+.1),f(p?h:h+c,o-.1),.14)}}function ti(e,t,n,i,a,o=1.1){const s=(v,m)=>t.axis==="u"?[t.at+t.n*v,m,n]:[n,m,t.at+t.n*v];e.beam(s(0,i+o/2+.12),s(1.15+.2,i+o/2+.12),.11),e.beam(s(0,i-.2),s(1.15*.6,i+o/2+.1),.08);for(const v of[.25,1.15])e.beam(s(v,i+o/2+.12),s(v,i+o/2-.02),.03,3026476);const l=new Jt(o,o),c=l.getAttribute("uv"),d=a%4/4,f=1-(Math.floor(a/4)+1)/4;for(let v=0;v<c.count;v++)c.setXY(v,d+c.getX(v)/4,f+c.getY(v)/4);const h=1.15*.62+.1,p=s(h,i),g=l.clone();t.axis==="u"?(e.add(l,p[0],p[1],p[2]+.04,16777215,0,0,0,"sign"),e.add(g,p[0],p[1],p[2]-.04,16777215,0,Math.PI,0,"sign"),e.box(p[0],p[1],p[2],o+.1,o+.1,.05,3812128)):(e.add(l,p[0]+.04,p[1],p[2],16777215,0,Math.PI/2,0,"sign"),e.add(g,p[0]-.04,p[1],p[2],16777215,0,-Math.PI/2,0,"sign"),e.box(p[0],p[1],p[2],.05,o+.1,o+.1,3812128))}function oi(e,t,n,i,a,o=9398866){e.box(t,i+a/2,n,.9,a,.9,o,0,0,0,"stone"),e.box(t,i+a+.1,n,1.1,.2,1.1,5917246)}function M0(){const e=new uo;return e.moveTo(-.16,-.12),e.lineTo(.06,-.12),e.quadraticCurveTo(.12,-.12,.12,-.06),e.lineTo(.12,-.02),e.lineTo(.36,-.02),e.quadraticCurveTo(.4,.02,.36,.05),e.lineTo(.1,.05),e.lineTo(.1,.08),e.quadraticCurveTo(.04,.2,-.02,.16),e.lineTo(0,.08),e.lineTo(-.16,.08),e.quadraticCurveTo(-.24,.08,-.24,-.02),e.quadraticCurveTo(-.24,-.12,-.16,-.12),new Oa(e,{depth:.015,bevelEnabled:!1})}function ip(e){if(e.stone)return e;const t=n=>new Kt({vertexColors:!0,...n});return e.stone=t({map:jh(),roughness:.93,side:Ut}),e.slate=t({map:Qh(),roughness:.7}),e.sign=t({map:tp(),roughness:.8}),e.floor=t({map:ep(),roughness:.82}),e.flags=t({map:x0(),roughness:.88}),e.cloth=t({roughness:1,side:Ut}),e}function op(e){const t=new Kt({vertexColors:!0,roughness:.86,side:Ut}),n=new xn({plain:t},!1,!0);e(n);const i=n.done();return i.userData.own=!0,i}function Dn(e,t,n,i,a,o={}){const r={value:0},s={value:0},l={value:i},c={value:new He(n)},d=new He(n),f=new ln({transparent:!0,depthWrite:!1,blending:Aa,side:Ut,uniforms:{time:r,angle:s,col:c,k:l},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float time,k,angle;uniform vec3 col;
void main(){vec2 p=vUv-.5;float a=1.;
${a==="shaft"?"a=smoothstep(.5,.3,abs(p.x))*smoothstep(0.,.6,vUv.y)*(.75+.25*sin(time*.6+vUv.y*7.));":a==="patch"?"a=smoothstep(.5,.18,abs(p.x))*smoothstep(.5,.18,abs(p.y));":`float r=length(p*vec2(1.,${(t/e).toFixed(3)}));float ang=atan(p.y,p.x)-angle;
float spoke=smoothstep(.12,.3,abs(fract(ang*${((o.spokes??8)/(Math.PI*2)).toFixed(4)})-.5));
float rim=smoothstep(.36,.4,r)*(1.-smoothstep(.43,.47,r));
a=smoothstep(.5,.3,abs(p.x))*smoothstep(.5,.3,abs(p.y))*mix(1.,spoke,smoothstep(.06,.1,r))*(1.-rim*.8);`}
gl_FragColor=vec4(col*a*k,1.);}`}),h=new vt(new Jt(e,t),f);let p=null;return h.onBeforeRender=(g,v)=>{if(r.value=performance.now()/1e3,o.angle&&(s.value=o.angle()),o.sun){p||v.traverse(u=>{!p&&u instanceof l0&&(p=u)});const m=p?Math.min(1.2,p.intensity/2):1;l.value=i*m,p&&c.value.copy(d).lerp(p.color,.5)}},h.renderOrder=2,h}function hn(e,t,n,i){const a=i instanceof Zl?i:op(i);return a.position.set(...n.at),a.rotation.y=n.ry??0,a.name=n.id,e.add(a),jl({id:n.id,name:n.name,place:n.place,inside:n.inside,pos:[t.x+n.at[0],n.at[1],t.z+n.at[2]],reach:n.reach,obj:a}),a}const pn={hand:"Painted hand|Нарисованная рука|Maalitud käsi",estates:"Estates list|Список наследств|Pärandite nimekiri",curtain:"Linen curtain|Льняная занавесь|Linane kardin",slate:"Arrivals slate|Доска поступлений|Saabujate tahvel",tally:"Lead tally|Свинцовая бирка|Pliimärk",basin:"Basin|Таз|Kauss",mark:"Split wheel mark|Расколотый знак колеса|Lõhenenud rattamärk",stone:"Loose stone|Шатающийся камень|Lahtine kivi",shelf:"Public shelf|Общая полка|Avalik riiul",counter:"Public counter|Общая стойка|Avalik lett",graves:"Two family graves|Две семейные могилы|Kaks perekonnahauda"};function ap(e,t){let n="market",i=1/0;for(const a of c0){const o=Ca(a,.2),r=Math.hypot(e-o.x,t-o.z);r<i&&(i=r,n=a.id)}return n}function S0(e){e.box(0,0,0,1.5,1.05,.08,5914672),e.box(0,.58,.02,1.62,.1,.14,$),e.box(0,-.58,.02,1.62,.1,.14,$);for(let t=0;t<7;t++){const n=-.52+t%4*.34+(t>3?.17:0),i=t>3?-.22:.2;e.box(n,i,.05,.26,.34,.012,[15326400,14207398,15721676][t%3],0,0,(ne()-.5)*.12);for(let a=0;a<5;a++)e.box(n-.02,i+.11-a*.055,.058,.16-a%2*.05,.012,.004,7168597);e.box(n,i+.15,.062,.03,.03,.01,10699050)}}function rp(e,t,n=15919055){e.box(0,0,-.03,.62,.42,.05,4010280);const i=M0();i.scale(1.3,1.3,1),e.add(i,.02,-.04,0,n,0,0,Math.PI/2)}function sp(e,t){const n=new uo;n.moveTo(-6.2,0),n.lineTo(-2.1,0),n.lineTo(-2.1,3.7),n.absarc(0,3.7,2.1,Math.PI,0,!0),n.lineTo(2.1,0),n.lineTo(6.2,0),n.lineTo(6.2,9.6),n.lineTo(-6.2,9.6),n.closePath();const i=new Oa(n,{depth:4.8,bevelEnabled:!1,curveSegments:14});e.add(i,0,0,73.6,$e,0,0,0,"stone");for(let r=0;r<=10;r++){const s=Math.PI-r/10*Math.PI;e.box(Math.cos(s)*2.35,3.7+Math.sin(s)*2.35,73.5,.5,.62,.2,11708048,0,0,s-Math.PI/2,"stone")}e.box(0,6.25,73.45,.6,.8,.3,12760734,0,0,0,"stone");for(let r=-3;r<=3;r++)e.box(r*.55,5.2,76,.09,1.7,.09,3813417);for(let r=0;r<3;r++)e.box(0,4.55+r*.55,76,4.1,.09,.09,3813417);for(const r of[-1,1]){e.box(r*1.98,1.9,74.5,.14,3.6,1.9,6177328);for(let s=0;s<4;s++)e.box(r*1.9,.6+s*.95,74.5,.05,.1,1.85,3091754)}for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,73.75,1,1,.5,$e,0,0,0,"stone");for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,78.25,1,1,.5,$e,0,0,0,"stone");e.box(0,9.7,76,12.6,.25,5,8747627,0,0,0,"stone");for(const r of[-1,1]){const s=r*8.4;e.add(new Mt(3.1,3.5,13,14),s,6.5,76,$e,0,0,0,"stone"),e.add(new Mt(3.45,3.2,.7,14),s,13.2,76,8747627,0,0,0,"stone"),e.add(new Mt(.02,3.9,6.2,14),s,16.6,76,$t,0,0,0,"slate"),e.beam([s,19.6,76],[s,21.2,76],.08,je);for(const[l,c]of[[4.5,.5],[8.2,-.4],[11.3,.1]])e.box(s+3.38*Math.sin(c*r),l,76-3.38*Math.cos(c*r),.26,1,.2,2827810,0,-c*r)}for(const r of[-1,1]){e.box(r*36.5,3.6,76,51,7.2,2.6,$e,0,0,0,"stone");for(let s=0;s<26;s++)e.box(r*(12+s*1.96),7.65,75,1,.9,.5,$e,0,0,0,"stone");for(let s=0;s<6;s++)e.box(r*(16+s*9),3,74.4,1.2,6,.9,8747627,0,0,0,"stone")}e.box(0,.015,86,6,.03,16,8022610),en(e,-3.2,3.1,73),en(e,3.2,3.1,73);const a=2.7,o=57;for(const r of[-.95,.95])e.box(a+r,1.3,o,.16,2.6,.16,$);e.box(a,2.75,o,2.4,.12,.8,7027240,.25),e.box(a,2.62,o,2.2,.1,.18,$),hn(t,{x:0,z:0},{id:"gate:board",place:"gate",inside:!1,name:pn.estates,at:[a,1.85,o+.1]},S0),hn(t,{x:0,z:0},{id:"gate:hand",place:"gate",inside:!1,name:pn.hand,at:[a+.95,.95,o+.12]},r=>rp(r))}function lp(e){const t=new Set(["gate"]),n=[[6.2,53,0],[6.2,31,0],[6.2,9,0],[6.2,-13,0],[6.2,-35,0],[6.2,-57,-Math.PI/2]];for(const[i,a,o]of n){const r=ap(i,a);t.has(r)||(t.add(r),hn(e,{x:0,z:0},{id:"route:hand",place:r,inside:!1,name:pn.hand,at:[i,1.6,a+.12]},s=>{s.box(0,0,-.03,.5,.36,.05,4010280);const l=M0();l.scale(1.1,1.1,1),s.add(l,0,0,0,15919055,0,0,o?0:Math.PI/2)}))}}function cp(e,t){const n=Nn(t.id),i=n.d/2,a=n.w/2,o={axis:"u",at:i,n:1},r=9274742;e.box(0,.3,0,n.d+.3,.6,n.w+.3,Tn,0,0,0,"stone"),e.box(0,n.h/2,0,n.d,n.h,n.w,r,0,0,0,"stone"),Wt(e,{u0:-i,u1:i,v0:-a,v1:a,y:n.h,rise:4.4,along:"v",col:$t,type:"slate",wall:r,wallType:"stone",over:.45});for(const l of[-i,i])for(const c of[-a,a])for(let d=.4;d<n.h;d+=.7)e.box(l,d,c,.5,.32,.5,11774097,0,0,0,"stone");for(const l of[-3.2,3.2]){Ze(e,o,l,2,.03,.7,1.1,.1,10918531,"stone"),Ze(e,o,l,2,.08,.42,.85,.06,2765878);for(const c of[-.1,.1])Ze(e,o,l+c,2,.12,.04,.85,.04,2500132)}for(const l of[-a,a])e.cyl(0,n.h+1.6,l+Math.sign(l)*.04,.45,.45,.1,11774097,14,0,Math.PI/2),e.cyl(0,n.h+1.6,l+Math.sign(l)*.08,.3,.3,.1,2765878,14,0,Math.PI/2);Un(e,o,0,1.25,2.3,4863528);const s=i+n.out;for(const l of[-1.4,1.4])e.box(s-.2,1.35,l,.24,2.7,.24,$),e.box(s-.2,.15,l,.42,.3,.42,Tn,0,0,0,"stone"),e.box(i+.95,.45,l*1.05,1.6,.12,.42,Tn,0,0,0,"stone");Wt(e,{u0:i-.2,u1:s+.1,v0:-1.75,v1:1.75,y:2.75,rise:1.25,along:"u",col:$t,type:"slate",wall:$,over:.25}),e.box(s-.2,2.75,0,.22,.2,3.2,$),e.box(i+.95,.06,0,n.out+.4,.12,3.1,10589567,0,0,0,"stone"),e.beam([i+.1,2.45,-.95],[i+.7,2.45,-.95],.08,3026476),e.cyl(i+.7,2.25,-.95,.08,.2,.3,je,10),e.beam([i+.7,2.1,-.95],[i+.7,1.05,-.95],.025,11902584),e.box(i+.7,1,-.95,.07,.18,.07,$),en(e.k,e.X(i+.45),2.2,e.z+1),ti(e,{axis:"v",at:-a,n:-1},2.8,2.5,Jn.mortuary,.8),e.box(1.2,.75,-a-.9,2.4,.1,.8,6112822);for(const l of[.2,2.2])e.cyl(l,.4,-a-1.35,.4,.4,.08,$,12,0,Math.PI/2);e.beam([2.4,.78,-a-.7],[3.6,.3,-a-.7],.07),e.beam([2.4,.78,-a-1.1],[3.6,.3,-a-1.1],.07),e.cyl(-2.5,1.5,a+2.2,.2,.22,3,4930092,7);for(let l=0;l<3;l++)e.cyl(-2.5,2.4+l*1.1,a+2.2,.2,1.4-l*.35,1.7,3623229,9)}function fp(e,t){const n=Nn(t.id),i=n.d/2,a=n.w/2,o=3.4,r={axis:"u",at:i,n:1},s=14203274;e.box(0,o/2,0,n.d,o,n.w,$e,0,0,0,"stone"),e.box(.2,(o+n.h)/2+.1,0,n.d+.4,n.h-o,n.w+.3,s,0,0,0,"plaster"),e.box(.2,o+.1,0,n.d+.7,.22,n.w+.5,$);for(let g=-a;g<=a;g+=1.4)e.box(i+.35,o-.05,g,.5,.18,.16,$);ei(e,{axis:"u",at:i+.4,n:1},-a-.1,a+.1,o+.2,n.h,1.75),ei(e,{axis:"v",at:a+.15,n:1},-i+.2,i+.6,o+.2,n.h,1.6),ei(e,{axis:"v",at:-a-.15,n:-1},-i+.2,i+.6,o+.2,n.h,1.6),Wt(e,{u0:-i-.1,u1:i+.5,v0:-a-.15,v1:a+.15,y:n.h+.1,rise:5.4,along:"v",col:Pt,wall:s,wallType:"plaster"});const l=-1.6;e.box(i+.6,n.h+1.1,l,1.4,2.2,2.2,s,0,0,0,"plaster"),Wt(e,{u0:i-.2,u1:i+1.4,v0:l-1.2,v1:l+1.2,y:n.h+2.2,rise:1.2,along:"u",col:Pt,wall:s,wallType:"plaster",over:.3}),Ze(e,{axis:"u",at:i+1.3,n:1},l,n.h+1,.01,1.1,1.6,.08,3812129),e.beam([i+1.2,n.h+2,l],[i+2.4,n.h+2,l],.2),e.cyl(i+2.3,n.h+1.8,l,.18,.18,.12,3026476,10,0,Math.PI/2),e.beam([i+2.4,n.h+1.7,l],[i+2.4,3.2,l],.03,11902584),e.add(new Ft(.4,8,6).scale(1,1.3,.9),i+2.4,2.8,l,14141606);const c={axis:"u",at:i+.4,n:1};for(const g of[-5.2,1,5.2])Ht(e,c,g,n.h-1.4,.9,1.1,g>4);Ht(e,r,5.4,1.9,.6,.8,!1,-1),Un(e,r,n.dz,1.6,2.5,6965811),e.box(i+.9,2.95,n.dz,1.6,.12,2.6,Pt,0,0,-.35,"roof");for(const g of[-.8,.8])e.beam([i+.05,2.6,n.dz+g],[i+1.5,2.95,n.dz+g],.08);for(let g=0;g<4;g++)e.add(new Ft(.34,8,6).scale(1,1.25,.85),i+.6,.42+(g>2?.6:0),n.dz+1.6+g%3*.6,13811866);ti(e,r,n.dz-1.6,3,Jn.mill,.9),oi(e,-2,-a+2,n.h+2.4,4.2);const d=i+.2,f=i+2.6,h=-a-1.2,p=-1.4;e.box((d+f)/2,-.75,(h+p)/2,f-d,.1,p-h,1977128);for(const g of[d,f])e.box(g,-.3,(h+p)/2,.3,.8,p-h,Tn,0,0,0,"stone");for(const g of[h,p])e.box((d+f)/2,-.3,g,f-d,.8,.3,Tn,0,0,0,"stone");for(const g of[d+.15,f-.15])e.box(g,1,h+.6,.22,2.6,.22,$);e.box((d+f)/2,2.25,h+.6,f-d,.2,.25,$),e.box((d+f)/2,.2,h+.6,f-d-.3,1.2,.1,6243890),e.beam([(d+f)/2,.8,h+.6],[(d+f)/2,2.9,h+.6],.08);for(const[g,v,m]of[[2.95,12103063,.24],[2.75,14735039,.42]]){const u=new wt(g,.03,4,28,Math.PI*.6);e.add(u,i+.03,2.6-m*.1,-4.6,v,0,Math.PI/2,Math.PI*.2)}}function dp(e){const t=Nn(e.id);return{x:e.x+e.door*(t.d/2+1.4),y:2,z:e.z-4.6}}function up(e,t){const n=Nn(t.id),i=n.d/2,a=n.w/2,o=i+n.out,r=4.4,s=14733224;e.box(0,r/2,0,n.d,r,n.w,$e,0,0,0,"stone"),e.box(n.out/2,(r+n.h)/2,0,n.d+n.out,n.h-r,n.w,s,0,0,0,"plaster"),e.box(n.out/2,r+.05,0,n.d+n.out+.2,.3,n.w+.2,11774097,0,0,0,"stone"),e.box(n.out/2,n.h-.1,0,n.d+n.out+.3,.3,n.w+.3,$);const l=new uo,c=[-8,-4.8,-1.6,1.6,4.8,8];l.moveTo(-8.4,0);for(let u=0;u<c.length-1;u++){const T=c[u]+.4,E=c[u+1]-.4,M=(E-T)/2;l.lineTo(T,0),l.lineTo(T,2.6),l.absarc(T+M,2.6,M,Math.PI,0,!0),l.lineTo(E,0)}l.lineTo(8.4,0),l.lineTo(8.4,r),l.lineTo(-8.4,r),l.closePath();const d=new Oa(l,{depth:.7,bevelEnabled:!1,curveSegments:8});e.add(d,o,0,0,$e,0,-Math.PI/2,0,"stone"),e.box((i+o)/2,r-.15,0,n.out,.2,n.w,10128504,0,0,0,"stone");for(let u=0;u<3;u++)e.box(o+.35+u*.4,.1+(2-u)*.08,0,.5,.2+(2-u)*.16,9.8-u*.6,10918531,0,0,0,"stone");const f={axis:"u",at:i,n:1};Un(e,f,0,2,2.9,5913128);for(const u of[-6.4,-3.2,3.2,6.4])Ht(e,f,u,1.9,1,1.4,!1,-1);const h={axis:"u",at:o,n:1};for(const u of[-6.4,-3.6,3.6,6.4])Ht(e,h,u,r+1.7,1,1.9,u===-3.6,4354155);Ze(e,h,0,r+1.8,.02,1.9,1.9,.12,3100497),e.cyl(o+.12,r+1.8,0,.7,.7,.08,12884562,16,Math.PI/2),e.cyl(o+.16,r+1.8,0,.42,.42,.08,10699050,16,Math.PI/2),e.box(o+.45,r+.4,0,.7,.12,2.6,$);for(let u=-1.2;u<=1.2;u+=.3)e.box(o+.75,r+.75,u,.06,.7,.06,$);e.box(o+.75,r+1.1,0,.1,.1,2.6,$);const p=-i-.2,g=o+.2;Wt(e,{u0:p,u1:g,v0:-a-.2,v1:a+.2,y:n.h,rise:5.8,along:"v",col:Pt,wall:s,wallType:"plaster"});const v=(p+g)/2,m=n.h+5.6;e.box(v,m+.3,0,1.7,.6,1.7,$);for(const u of[-.7,.7])for(const T of[-.7,.7])e.box(v+u,m+1.4,T,.16,1.8,.16,$);e.cyl(v,m+1.3,0,.14,.42,.6,je,12),e.box(v,m+2.35,0,1.95,.16,1.95,$),e.add(new Mt(.02,1.4,1.9,4),v,m+3.35,0,$t,0,Math.PI/4,0,"slate"),e.beam([v,m+4.2,0],[v,m+5,0],.07,je),oi(e,-1.5,-a+1.5,n.h+2,4.6),oi(e,-1.5,a-1.5,n.h+2,4.6),ti(e,{axis:"u",at:o,n:1},-a+.6,r-.9,Jn.hall,.85);for(const u of[-4.8,4.8])en(e.k,e.X(o+.35),3.1,e.z+u)}function hp(e,t){const n=Nn(t.id),i=n.d/2,a=n.w/2,o=13209186,r=14861203,s={axis:"u",at:i,n:1},l=.5,c=3.2;e.box(0,c/2,0,n.d,c,n.w,o,0,0,0,"plaster"),e.box(l/2,(c+n.h)/2+.1,0,n.d+l,n.h-c,n.w+.2,r,0,0,0,"plaster"),e.box(l/2,c+.1,0,n.d+l+.2,.24,n.w+.4,$);for(let u=-a;u<=a;u+=1.2)e.box(i+.3,c-.06,u,.6,.18,.16,$);ei(e,s,-a,a,.1,c,2.2,!1),ei(e,{axis:"u",at:i+l,n:1},-a,a,c+.2,n.h,1.4),Wt(e,{u0:-i,u1:i+l+.1,v0:-a-.1,v1:a+.1,y:n.h+.1,rise:5.2,along:"v",col:Pt,wall:r,wallType:"plaster"});for(const u of[-3.4,3.4])e.box(i-.4,n.h+1,u,1.6,1.8,1.6,r,0,0,0,"plaster"),Wt(e,{u0:i-1.2,u1:i+.45,v0:u-.95,v1:u+.95,y:n.h+1.9,rise:.95,along:"u",col:Pt,wall:r,over:.2}),Ht(e,{axis:"u",at:i+.4,n:1},u,n.h+.95,.7,.8,u>0,-1);for(const u of[-5.2,-2,4.4])Ht(e,s,u,1.6,1.1,1.2,!0,8141355);for(const u of[-5.2,-1.8,1.8,5.2])Ht(e,{axis:"u",at:i+l,n:1},u,c+1.5,1,1.15,u<0,8141355);Un(e,s,n.dz??0,1.5,2.45,6041378),oi(e,-2,3,n.h+2.6,4.2),oi(e,-2,-4.5,n.h+2.6,4.2);const[d,f,h,p]=n.extra[0],g=(h+p)/2,v=5.4;e.box((d+f)/2-.2,v/2,g,f-d+.4,v,p-h,12089687,0,0,0,"plaster"),Wt(e,{u0:d-.4,u1:f+.2,v0:h,v1:p,y:v,rise:3.2,along:"u",col:Pt,wall:12089687,wallType:"plaster",over:.35});const m={axis:"u",at:f,n:1};ei(e,m,h,p,.1,v,1.6),Ht(e,m,g-.9,1.6,.9,1.1,!0,8141355),Ht(e,m,g+.9,3.9,.9,1.1,!1,8141355),e.beam([f,3.3,p],[f+.9,3.3,p+.3],.08,3026476),e.beam([f+.9,3.3,p+.3],[f+.9,3,p+.3],.03,3026476),e.box(f+.9,2.65,p+.3,.5,.7,.5,13647914,0,0,0,"light"),e.box(f+.9,3.05,p+.3,.62,.12,.62,3025446),e.box(f+.9,2.26,p+.3,.56,.1,.56,3025446),ti(e,{axis:"v",at:p,n:1},f-.9,3.9,Jn.inn,1.35),e.box(i+1.8,.55,a-.15,3.6,1.1,.4,$e,0,0,0,"stone"),e.box(i+3.6,1,a-.15,.55,2,.55,$e,0,0,0,"stone"),e.box(i+.5,.45,2.4,.45,.1,2.2,$);for(const u of[1.5,3.3])e.box(i+.5,.22,u,.35,.44,.12,$);e.box(i+2.6,.4,5.6,.8,.8,1.9,Tn,0,0,0,"stone"),e.box(i+2.6,.78,5.6,.6,.05,1.7,2969943,0,0,0,"light"),Yt(e.k,e.X(i+.6),e.z+5.9),Yt(e.k,e.X(i+.6),e.z+4.9),e.beam([i,2.8,-1.4],[i+2.6,2.8,-1.4],.12),e.beam([i,2.8,1.4],[i+2.6,2.8,1.4],.12),e.beam([i+2.6,0,-1.4],[i+2.6,2.8,-1.4],.14),e.beam([i+2.6,0,1.4],[i+2.6,2.8,1.4],.14);for(let u=-1.4;u<=1.4;u+=.47)e.box(i+1.3,2.9,u,2.7,.07,.07,$);for(let u=0;u<26;u++)e.box(i+ne()*2.6,3,-1.5+ne()*3,.35,.12,.35,[7109182,9206842,10510638][u%3],0,ne()*3);en(e.k,e.X(i+.35),2.3,e.z+1.2);for(let u=0;u<3;u++)e.cyl(f+.15,2.05,p+.7+u*.3,.07,.06,.16,9071174,8)}function pp(e,t){const n=Nn(t.id),i=n.d/2,a=n.w/2,o={axis:"u",at:i,n:1};e.box(0,n.h/2,0,n.d,n.h,n.w,$e,0,0,0,"stone");for(const s of n.extra??[])e.box((s[0]+s[1])/2,3.6,(s[2]+s[3])/2,s[1]-s[0],7.2,s[3]-s[2],$e,0,0,0,"stone");for(let s=0;s<6;s++)e.box(i-.25,n.h+.45,-a+.6+s*2.35,.5,.9,1.1,$e,0,0,0,"stone"),e.box(-i+.25,n.h+.45,-a+.6+s*2.35,.5,.9,1.1,$e,0,0,0,"stone");e.box(0,n.h+.45,-a+.25,n.d,.9,.5,$e,0,0,0,"stone"),Wt(e,{u0:-i+.6,u1:i-.6,v0:-a+.6,v1:a-.6,y:n.h,rise:2.6,along:"v",col:$t,type:"slate",wall:$e,wallType:"stone",over:.1});for(const s of[-.45,.45])e.box(i-.3,n.h+1.5,-a+1.4+s,.3,1.4,.2,$e,0,0,0,"stone");e.box(i-.3,n.h+2.3,-a+1.4,.5,.25,1.3,$t,0,0,0,"slate"),e.cyl(i-.3,n.h+1.6,-a+1.4,.08,.25,.35,je,10),Un(e,o,n.dz,1.2,2.3,4928551),e.add(new wt(.78,.16,5,12,Math.PI),i+.06,2.3,n.dz,11774097,0,Math.PI/2,0,"stone");const r=-a+.4;e.add(new Mt(1.25,1.35,n.h+2.2,12),i-.4,(n.h+2.2)/2,r,$e,0,0,0,"stone"),e.add(new Ti(1.6,2.6,12),i-.4,n.h+3.5,r,$t,0,0,0,"slate");for(const s of[2.2,4.4,6.6])Ze(e,{axis:"u",at:i+.82,n:1},r,s,0,.18,.7,.1,2239019);for(const s of[-4.2,3.4])Ze(e,o,s,2.2,.03,.5,1.2,.1,11774097,"stone"),Ze(e,o,s,2.2,.08,.2,.9,.06,2239019),Ze(e,o,s,4.6,.03,.5,1,.1,11774097,"stone"),Ze(e,o,s,4.6,.08,.2,.7,.06,2239019,s>0?"light":"plain");en(e.k,e.X(i+.4),2.8,e.z+n.dz+1.1),e.box(i+.5,.45,n.dz-1.8,.5,.9,1.4,$)}function mp(e,t){const n=new za(e,t.x,t.z,t.door);if(t.id==="mortuary")cp(n,t);else if(t.id==="mill")fp(n,t);else if(t.id==="hall")up(n,t);else if(t.id==="inn")hp(n,t);else if(t.id==="keeper")pp(n,t);else return!1;return!0}function gp(e){hn(e,{x:0,z:0},{id:"cemetery:graves",place:"cemetery",inside:!1,name:pn.graves,at:[-28,0,-72]},t=>{for(const n of[-.95,.95])t.box(n,.15,.6,1.3,.3,2.3,9077106),t.box(n,.32,.6,1.1,.06,2.1,7040588),t.box(n,.85,-.55,1.15,1.4,.24,10852998),t.add(new Mt(.575,.575,.24,14,1,!1,0,Math.PI),n,1.55,-.55,10852998,Math.PI/2,Math.PI/2,0),t.add(new wt(.2,.03,4,18),n,1.2,-.42,5985612),t.box(n,1.2,-.42,.04,.5,.03,5985612,0,0,.5);t.box(0,.25,1.9,3.3,.5,.12,8221798)})}const b0=10125650,Ci=7166536;function yn(e,t,n,i){const a=t.d/2,o=t.w/2,r=t.h/i.storeys,s=i.jetty??0,l=i.wallType??"plaster",c=i.base??0,d=t.dz??0;for(let h=0;h<i.storeys;h++){const p=h*r,g=(h+1)*r,v=a+s*h,m=c>0&&h===0;if(e.box((v-a)/2,(p+g)/2,0,t.d+s*h,r,t.w+(h?.1:0),m?$e:i.wall,0,0,0,m?"stone":l),h>0&&(e.box((v-a)/2,p+.05,0,t.d+s*h+.2,.22,t.w+.3,$),s>0))for(let E=-o+.3;E<=o;E+=1.1)e.box(v-s/2,p-.06,E,s+.2,.16,.14,$);const u={axis:"u",at:v,n:1};i.timber&&!m&&ei(e,u,-o,o,p+.08,g,1.5,h>0);const T=i.cols??[-o*.55,o*.55];for(const E of T)h===0&&Math.abs(E-d)<1.1||Ht(e,u,E,p+r*.55,.85,Math.min(1.3,r*.42),!!i.lit&&(h+Math.round(E))%2===0,i.shutters??5073762);if(i.sideWindows!==!1)for(const E of[-1,1])Ht(e,{axis:"v",at:E*(o+(h?.05:0)),n:E},(v-a)/2+.6*E,p+r*.55,.7,Math.min(1.1,r*.38),!1,i.shutters??5073762)}const f=a+s*(i.storeys-1);if(i.stepped){const p=t.w;for(let g=0;g<5;g++){const v=p*(1-g/5),m=t.h+(g+.5)*(i.rise/5);e.box(f-.2,m,0,.45,i.rise/5,v,i.wall,0,0,0,l),e.box(f-.2,m+i.rise/5/2+.06,0,.55,.12,v+.1,11774097,0,0,0,"stone")}}Wt(e,{u0:-a-.05,u1:f+.05,v0:-o-.05,v1:o+.05,y:t.h,rise:i.rise,along:i.ridge,col:i.roof??Pt,type:i.roofType??"roof",wall:i.wall,wallType:l,over:i.over});for(const h of i.dormers??[]){const p=f-.9;e.box(p,t.h+.75,h,1.3,1.5,1.3,i.wall,0,0,0,l),Wt(e,{u0:p-.7,u1:p+.75,v0:h-.8,v1:h+.8,y:t.h+1.5,rise:.8,along:"u",col:i.roof??Pt,type:i.roofType??"roof",wall:i.wall,wallType:l,over:.18}),Ht(e,{axis:"u",at:p+.66,n:1},h,t.h+.75,.6,.7,!!i.lit,-1)}for(const[h,p]of i.chimneys??[])oi(e,h,p,t.h+i.rise*.4,i.rise*.75+.8);Un(e,{axis:"u",at:a,n:1},d,i.door?.w??1.2,i.door?.h??2.3,i.door?.col??6965811),e.box(a+.45,.07,d,.9,.14,1.7,10589567,0,0,0,"stone"),i.sign&&ti(e,{axis:"u",at:i.sign.low?a:f,n:1},i.sign.a,i.sign.y,Jn[n]??0,i.sign.size??.95)}function Do(e,t,n,i=26){const a=new Float32Array(i*3),o=new Float32Array(i);for(let d=0;d<i;d++)a.set([(ne()-.5)*.8,0,(ne()-.5)*.8],d*3),o[d]=ne();const r=new kt;r.setAttribute("position",new wn(a,3)),r.setAttribute("seed",new wn(o,1));const s={value:0},l=new ln({transparent:!0,depthWrite:!1,uniforms:{time:s},vertexShader:`attribute float seed;uniform float time;varying float a;
void main(){float t=fract(time*.07+seed);vec3 p=position;p.y+=t*4.5;p.x+=sin(time*.5+seed*9.)*t*1.2+t*1.4;p.z+=cos(time*.4+seed*7.)*t*.6;
a=sin(t*3.1416)*.32;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(90.+t*260.)/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.91,.88),a*smoothstep(.5,.05,d));}"}),c=new f0(r,l);return c.position.set(e,t,n),c.frustumCulled=!1,c.onBeforeRender=()=>{s.value=performance.now()/1e3},c}function hs(e,t,n,i,a,o=!0){for(let r=0;r<a;r++)for(let s=0;s<5-r;s++){const l=(s-(4-r)/2)*.3;o?e.cyl(t+l,.16+r*.27,n,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,0,Math.PI/2):e.cyl(t,.16+r*.27,n+l,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,Math.PI/2)}}function ha(e,t,n,i,a,o){const r=Math.hypot(i-t,a-n),s=Math.max(2,Math.round(r/.5));for(let l=0;l<=s;l++){const c=l/s,d=t+(i-t)*c,f=n+(a-n)*c;e.box(d,.55,f,.09,1.1,.09,7229496)}for(const l of[.4,.9])e.beam([t,l,n],[i,l,a],.07)}const _p={cathedral(e,t){const n=t.d/2,i=t.w/2,a=11246976;e.box(0,t.h/2,-1,t.d,t.h,t.w-2,a,0,0,0,"stone"),Wt(e,{u0:-n-.1,u1:n+.1,v0:-i+1,v1:i-3,y:t.h,rise:7.5,along:"v",col:$t,type:"slate",wall:a,wallType:"stone",over:.4}),e.add(new Mt(n-.5,n-.5,t.h*.85,16,1,!1,0,Math.PI),0,t.h*.85/2,-i+1,a,0,Math.PI/2,0,"stone"),e.add(new Ti(n-.1,5,16,1,!1,0,Math.PI),0,t.h*.85+2.5,-i+1,$t,0,Math.PI/2,0,"slate");for(const s of[-1,1])for(let l=-i+3;l<i-4;l+=3.2)e.box(s*(n+.45),t.h*.42,l,.9,t.h*.84,.8,$e,0,0,0,"stone"),e.box(s*(n+.75),t.h*.86,l,.4,1.6,.6,$e,s*0,0,s*-.35,"stone"),l+1.6<i-4&&(Ze(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.02,1,5.2,.12,11774097,"stone"),Ze(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.06,.7,4.8,.06,4149080,"plain"),e.add(new Mt(.35,.35,.06,10,1,!1,0,Math.PI),s*(n+.07),t.h*.55+2.4,l+1.6,4149080,Math.PI/2,s>0?Math.PI/2:-Math.PI/2,0));for(const s of[-1,1]){const l=i-2.2,c=s*3.1;e.box(c,10,l,4.4,20,4.4,a,0,0,0,"stone"),e.box(c,20.2,l,4.9,.5,4.9,$e,0,0,0,"stone"),e.add(new Ti(3.3,11,8),c,26,l,$t,0,Math.PI/8,0,"slate"),e.beam([c,31.4,l],[c,33.2,l],.12,je),e.beam([c,32.6,l-.5],[c,32.6,l+.5],.1,je);for(const d of[12,16.5])Ze(e,{axis:"v",at:l+2.2,n:1},c,d,.02,1,2.4,.1,11774097,"stone"),Ze(e,{axis:"v",at:l+2.2,n:1},c,d,.05,.6,2,.06,2501164)}e.box(0,t.h*.7,i-.1,2.2,2.2,.3,11774097,0,0,0,"stone"),e.cyl(0,t.h*.7,i+.06,1.3,1.3,.12,11774097,18,0,Math.PI/2),e.cyl(0,t.h*.7,i+.12,1,1,.1,6965818,18,0,Math.PI/2,"light");for(let s=0;s<8;s++)e.box(0,t.h*.7,i+.18,.06,2,.04,3814188,0,0,s*Math.PI/8);const o=t.dz;e.box(n+1.2,2.5,o,2.4,5,4.2,a,0,0,0,"stone"),Wt(e,{u0:n,u1:n+2.5,v0:o-2.2,v1:o+2.2,y:5,rise:2.4,along:"u",col:$t,type:"slate",wall:a,wallType:"stone",over:.3});const r=new uo;r.moveTo(-1,0),r.lineTo(-1,2.4),r.absarc(0,2.4,1,Math.PI,0,!0),r.lineTo(1,0),r.closePath(),e.add(new Pa(r),n+2.42,0,o,2761760,0,Math.PI/2,0),e.add(new Pa(r).scale(1.25,1.12,1),n+2.41,0,o,11774097,0,Math.PI/2,0,"stone")},lodgings(e,t,n){yn(e,t,n.id,{wall:14468770,storeys:3,jetty:.45,ridge:"u",rise:5.2,timber:!0,cols:[-2.6,1,2.8],lit:!0,chimneys:[[-2,-3]],sign:{a:-3.6,y:2.9},shutters:4086372});const i=t.d/2+.45;e.box(i+.45,3.2,-1.6,.9,1.6,1.8,14468770,0,0,0,"plaster"),e.box(i+.45,2.3,-1.6,1,.2,1.9,$),e.box(i+.45,4.1,-1.6,1.1,.18,2,Pt,0,0,0,"roof"),Ht(e,{axis:"u",at:i+.9,n:1},-1.6,3.2,1.2,1,!0,-1),e.box(0,.9,t.w/2+3.2,.15,1.8*1.5,.15,$),e.beam([t.d/2-1,3.2,t.w/2],[0,2.6,t.w/2+3.2],.02,14209212);for(let a=0;a<4;a++){const o=.2+a*.2;e.box(t.d/2-1-o*(t.d/2-1),2.65-o*.6-.35,t.w/2+o*3.2,.5,.7,.04,[15261900,13226960,14272416][a%3])}},apothecary(e,t,n){yn(e,t,n.id,{wall:12174516,base:3.1,storeys:2,ridge:"v",rise:4.6,roof:$t,roofType:"slate",cols:[-2.4,2.4],dormers:[0],timber:!1,chimneys:[[-1.5,2.5]],sign:{a:2.3,y:2.9,size:.8,low:!0},shutters:3497030});const i=t.d/2,a=-2;e.box(i+.45,.45,a,.9,.9,2.2,$e,0,0,0,"stone"),e.box(i+.45,1.65,a,.9,1.5,2.2,14853722,0,0,0,"light");for(const o of[-1.05,0,1.05])e.box(i+.92,1.65,a+o,.1,1.55,.1,$);e.box(i+.5,2.5,a,1.15,.2,2.4,$),e.box(i+.55,2.68,a,1.2,.12,2.5,$t,0,0,-.2,"slate");for(let o=0;o<2;o++)for(let r=0;r<6;r++)e.cyl(i+.85,1.12+o*.55+.17,a-.85+r*.34,.1,.13,.34,[9067044,5991994,10250798,4019552][(r+o)%4],8);for(let o=0;o<2;o++)e.box(i+.85,1.1+o*.55,a,.12,.04,2,$)},bath(e,t,n,i){const a=t.d/2,o=t.w/2,r=6966326;e.box(0,t.h/2,0,t.d,t.h,t.w,r,0,0,0,"wood");for(let c=.25;c<t.h;c+=.42)for(const d of[-1,1])e.cyl(d*(a+.02),c,0,.2,.2,t.w+.6,8018494,7,0,Math.PI/2),e.cyl(0,c+.2,d*(o+.02),.2,.2,t.d+.6,8018494,7,Math.PI/2);e.box(0,.25,0,t.d+.4,.5,t.w+.4,Tn,0,0,0,"stone"),Wt(e,{u0:-a-.3,u1:a+.3,v0:-o-.3,v1:o+.3,y:t.h,rise:2.6,along:"v",col:Ci,type:"wood",wall:r,wallType:"wood",over:.7});const s=-2.2;e.box(0,t.h+2.7,s,1.6,1,1.8,$);for(let c=0;c<4;c++)for(const d of[-1,1])e.box(d*.82,t.h+2.35+c*.22,s,.06,.08,1.7,4864044,0,0,d*.5);Wt(e,{u0:-1.1,u1:1.1,v0:s-1.1,v1:s+1.1,y:t.h+3.2,rise:.8,along:"v",col:Ci,type:"wood",wall:$,over:.2}),i.add(Do(e.X(0),t.h+3.4,e.z+s)),oi(e,-2.5,3.5,t.h+1,2.8,7300956),i.add(Do(e.X(-2.5),t.h+4,e.z+3.5,14));const l={axis:"u",at:a+.2,n:1};Un(e,l,t.dz,1.1,2.1,4862756);for(const c of[1.6,4.2])Ht(e,l,c,2,.6,.5,!0,-1);hs(e,0,o+1.2,t.d-1,4,!1),e.box(0,2,o+1.2,t.d,.12,1.6,Ci,-.25,0,0,"wood");for(const c of[-a+.4,a-.4])e.box(c,1,o+1.8,.14,2,.14,$);e.box(a+.6,.45,-4.4,.45,.1,2.4,$);for(let c=0;c<3;c++)e.cyl(a+.7,.2,-1.2+c*.55,.2,.16,.38,9071174,10);for(let c=0;c<5;c++)e.cyl(a+.3,2.6,-5.4+c*.35,.12,.03,.55,7305800,6);e.box(a+.35,2.9,-4.7,.05,.05,1.8,$),ti(e,l,-3.2,2.9,Jn.bath,.85)},cooper(e,t,n){yn(e,t,n.id,{wall:13214330,storeys:1,ridge:"v",rise:3.4,roof:Pt,cols:[2.2],chimneys:[[-1.5,-2]],timber:!0,sign:{a:2.4,y:2.8,size:.8,low:!0}});const i=t.d/2,a=t.w/2;ha(e,i,a,i+3.4,a),ha(e,i+3.4,a,i+3.4,a+3.6);for(const o of[-i+.3,0,i-.3])e.box(o,1.25,a+3.4,.16,2.5,.16,$);e.box(0,2.75,a+1.7,t.d+.4,.14,3.9,Ci,-.3,0,0,"wood");for(let o=0;o<6;o++)Yt(e.k,e.X(-2.6+o%3*1.05),e.z+a+1.2+Math.floor(o/3)*1.1);Yt(e.k,e.X(-2.1),e.z+a+1.7,1.1);for(let o=0;o<12;o++)e.box(i+.3+ne()*.3,.75,a+.5+o*.22,.05,1.5,.14,10254928,0,0,-.2);for(let o=0;o<4;o++)e.add(new wt(.5,.03,4,16),i-.05,1.8,-2+o*.12,4012597,0,Math.PI/2,0);e.cyl(i+2,.35,a+2,.35,.25,.7,3814188,8),e.box(i+2,.72,a+2,.4,.06,.4,16751168,0,.6,0,"light"),Yt(e.k,e.X(i+2),e.z+a+2,.75),e.cyl(i+1.6,.45,-1.6,.35,.3,.9,8018494,3)},bakery(e,t,n,i){yn(e,t,n.id,{wall:14730394,base:1.6,storeys:1,ridge:"v",rise:4,roof:Pt,cols:[-2.4,3.2],timber:!0,dormers:[-2],sign:{a:3.6,y:2.6,size:.85,low:!0}});const a=t.d/2,o=t.w/2;e.add(new Ft(2.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.9,1),-.6,1,-o-.6,10190948,0,0,0,"stone"),e.box(-.6,.5,-o-.6,4.2,1,4,Tn,0,0,0,"stone"),oi(e,-1.6,-o-1.4,2.4,4.6,9071186),i.add(Do(e.X(-1.6),7.2,e.z-o-1.4,10));const r={axis:"u",at:a,n:1};Ze(e,r,-1.4,1.2,.25,2,.08,.6,8675391),Ze(e,r,-1.4,1.55,.03,1.8,.8,.06,2759957);for(let s=0;s<5;s++)e.add(new kn(.17,1).scale(1.3,.7,1),a+.32,1.33,-2.2+s*.4,12159564);e.box(a+.6,2.25,-1.4,1.2,.08,2.4,Pt,0,0,-.3,"roof"),hs(e,a+.8,o+1,1.6,3),e.add(new wt(.25,.08,6,12),a+.06,2.4,1.2,12159564,0,Math.PI/2,0)},weaver(e,t,n){const i=t.d/2,a=t.w/2;yn(e,t,n.id,{wall:13160390,storeys:2,ridge:"v",rise:4.8,roof:$t,roofType:"slate",cols:[-3.2,3.6],chimneys:[[-1.4,3.6]],sign:{a:.5,y:2.9},sideWindows:!1,shutters:5917294});const o={axis:"v",at:-a,n:-1};for(const r of[-1.8,0,1.8])for(const s of[1.9,5.8]){Ze(e,o,r,s,.02,1.15,2.7,.12,Rt),Ze(e,o,r,s,.06,.9,2.45,.06,3820368);for(const l of[-.6,0,.6])Ze(e,o,r,s+l,.1,.9,.05,.04,$)}e.box(i+.9,3.4,-1.2,.08,.08,4.6,$);for(const r of[-3.5,1.1])e.beam([i,3.4,r],[i+.9,3.4,r],.06);for(let r=0;r<3;r++)e.box(i+.92,2.4,-2.8+r*1.3,.03,2,1.05,[3104640,7311270,4017530][r])},house(e,t,n){yn(e,t,n.id,{wall:11561548,storeys:2,ridge:"u",rise:5,roof:Pt,stepped:!0,cols:[-1.9,1.9],sideWindows:!0,sign:{a:2.6,y:2.8,size:.75,low:!0},shutters:3100497});const i=t.d/2;e.box(i+.05,3.3,0,.12,.95,.75,3812130),e.cyl(i+.12,3.1,0,.12,.08,.14,je,8),e.box(i+.15,3.28,0,.06,.16,.06,16765562,0,0,0,"light"),e.add(new Mt(.42,.42,.14,12,1,!1,0,Math.PI),i+.08,3.78,0,11774097,Math.PI/2,Math.PI/2,0,"stone"),e.box(i+.55,.4,2.2,.4,.08,1.4,$)},scribe(e,t,n){const i=t.d/2,a=t.w/2;yn(e,t,n.id,{wall:14205082,base:3.4,storeys:2,ridge:"v",rise:4.4,roof:Pt,cols:[-2.6,2.6],timber:!0,chimneys:[[-1.2,-3]],sign:{a:1.8,y:2.8,size:.75,low:!0}}),e.box(i-.8,t.h+.85,.6,1.6,1.7,3.6,14205082,0,0,0,"plaster"),e.box(i-.5,t.h+1.85,.6,2.4,.16,4,Pt,0,0,-.18,"roof");for(let r=0;r<4;r++)Ht(e,{axis:"u",at:i,n:1},-.6+r*.8,t.h+.85,.6,.9,r%2===0,-1);const o=12;for(let r=0;r<o;r++)e.box(i+.55,.15+r*.28,a-.5-r*.3,.95,.1,.32,8018494);e.beam([i+1.05,0,a-.5],[i+1.05,3.4,a-.5-o*.3],.12),e.beam([i+1.05,1,a-.5],[i+1.05,4.4,a-.5-o*.3],.06);for(let r=0;r<=o;r+=3)e.box(i+1.05,.5+r*.28,a-.5-r*.3,.06,1,.06,$);e.box(i+.55,3.38,a-4.3,1.1,.12,1.2,8018494);for(const r of[a-4.8,a-.6])e.box(i+1,1.7,r,.14,3.4,.14,$);Un(e,{axis:"u",at:i,n:1},a-4.3,.95,2,5914672,3.44),e.beam([i+.2,t.h+.4,-.9],[i+.2,t.h+.4,2.1],.015,14209212)},guild(e,t,n){const i=t.d/2,a=t.w/2,o=t.out,r=3.2,s=14271386;e.box(0,r/2,0,t.d,r,t.w,$e,0,0,0,"stone"),e.box(o/2,(r+t.h)/2,0,t.d+o,t.h-r,t.w,s,0,0,0,"plaster"),ei(e,{axis:"u",at:i+o,n:1},-a,a,r,t.h,1.5);for(let c=-a+.3;c<=a;c+=2.35)e.box(i+o-.2,r/2,c,.3,r,.3,$),e.beam([i+o-.2,r-.9,c],[i+o-.2-.7,r-.05,c+(c<0?.6:-.6)],.12);e.box(i+o/2,r-.1,0,o+.2,.24,t.w,$);for(const c of[-3.6,0,3.6])Ht(e,{axis:"u",at:i+o,n:1},c,r+1.5,.95,1.2,c===0,7100979);Wt(e,{u0:-i-.1,u1:i+o+.1,v0:-a-.1,v1:a+.1,y:t.h,rise:5.6,along:"u",col:Pt,wall:s,wallType:"plaster"});const l=t.h+3;e.box(i+o+.9,l,0,2.6,.26,.26,$),e.beam([i+o,l-1.4,0],[i+o+1.4,l-.1,0],.16),e.cyl(i+o+2,l-.25,0,.22,.22,.12,3026476,10,0,Math.PI/2),e.beam([i+o+2.15,l-.3,0],[i+o+2.15,2.2,0],.03,11902584),e.add(new Ft(.35,8,6).scale(1,1.3,.9),i+o+2.15,1.9,0,13153418),Ze(e,{axis:"u",at:i+o,n:1},0,l-1.3,.02,1.1,1.6,.1,3812129),e.box(i+.3,2.85,1.5,.12,.12,2.4,$),e.beam([i+.3,2.85,1.5],[i+.3,2.3,1.5],.04,4012597),e.box(i+.3,2.3,1.5,.08,.06,1.8,je);for(const c of[-1,1])e.beam([i+.3,2.3,1.5+c*.85],[i+.3,1.2,1.5+c*.85],.02,4012597),e.cyl(i+.3,1.15,1.5+c*.85,.4,.3,.08,je,12);for(let c=0;c<3;c++)e.add(new Ft(.32,8,6).scale(1,1.3,.85),i+.6+c%2*.5,.4,-2.5-c*.6,13153418);Un(e,{axis:"u",at:i,n:1},-1.4,1.5,2.6,5913128),ti(e,{axis:"u",at:i+o,n:1},-a+.8,2.3,Jn.guild,.9)},widow(e,t,n){yn(e,t,n.id,{wall:15260868,storeys:3,jetty:.35,ridge:"u",rise:5.6,roof:Pt,timber:!0,cols:[-1.3,1.4],sign:{a:-1.8,y:2.6,size:.7},chimneys:[[-2.8,0]],shutters:7223851,dormers:[]});const i=t.d/2;ha(e,i+.3,-t.w/2+.3,i+.3,-1),e.box(i+.15,.15,-1.9,.3,.3,1.6,4864556);for(let a=0;a<6;a++)e.add(new kn(.18,0),i+.15,.35,-2.5+a*.25,[7305800,9209168,10115690][a%3]);for(const a of[-1.3,1.4]){e.box(i+.5,2.6,a,.3,.2,.9,7229496);for(let o=0;o<4;o++)e.add(new kn(.12,0),i+.5,2.78,a-.3+o*.2,[12077626,7305800][o%2])}},ferry(e,t,n){const i=t.d/2,a=t.w/2,o=1.3,r=7230528;for(const f of[-i+.3,0,i-.3])for(const h of[-a+.3,0,a-.3])e.box(f,o/2,h,.3,o,.3,$);e.box(0,o,0,t.d+.2,.2,t.w+.2,$),e.box(0,o+(t.h-o)/2,0,t.d,t.h-o,t.w,r,0,0,0,"wood");for(let f=-a;f<=a;f+=.4)e.box(i+.02,o+(t.h-o)/2,f,.05,t.h-o,.05,4864044);Wt(e,{u0:-i-.2,u1:i+.2,v0:-a-.2,v1:a+.2,y:t.h,rise:4.6,along:"v",col:b0,type:"plain",wall:r,wallType:"wood",over:.8}),e.box(0,t.h+4.55,0,.6,.3,t.w+1.4,7232058);const s={axis:"u",at:i,n:1};Un(e,s,0,1.1,2.1,4862756,o),Ht(e,s,-2.6,o+1.6,.8,.8,!0,3104614),Ht(e,s,2.6,o+1.6,.8,.8,!1,3104614);const l=t.out;e.box(i+l/2,o,0,l,.14,3.4,8018494);for(const f of[-1.6,1.6])e.box(i+l-.1,o/2,f,.2,o,.2,$);for(let f=0;f<4;f++)e.box(i+l+.3+f*.3,o-(f+1)*.3,0,.3,.1,1.2,8018494);const c=i+4.4,d=i+10;e.box((c+d)/2,.25,-3.2,d-c,.12,2,8018494);for(let f=c;f<=d;f+=1.4)for(const h of[-4.1,-2.3])e.box(f,-.5,h,.22,1.8,.22,$);e.box(d-.3,1,-2.3,.18,1.6,.18,$),e.cyl(d-.3,1.85,-2.3,.08,.18,.24,je,10);for(let f=0;f<3;f++)e.add(new wt(.28-f*.05,.05,5,14),c+1,.35+f*.06,-3.4,10718050,Math.PI/2);e.add(new Mt(.6,.35,3.4,8,1,!1,0,Math.PI).scale(1,1,.6),d-1.6,-.25,-5,6112822,Math.PI/2,0,Math.PI),e.box(i+.4,t.h-.3,0,.1,.1,2,$),ti(e,{axis:"v",at:a,n:1},i-1,o+2.2,Jn.ferry,.8)},carver(e,t,n){const i=t.d/2,a=t.w/2;yn(e,t,n.id,{wall:12887164,storeys:1,ridge:"u",rise:3.8,roof:Ci,roofType:"wood",cols:[2.4],timber:!0,sign:{a:3,y:2.9,size:.8,low:!0},chimneys:[[-2.2,2.4]]});const o={axis:"u",at:i,n:1};Ze(e,o,-1.6,1.25,.02,2.8,2.5,.08,2234900),Ze(e,o,-1.6,2.6,.06,3.2,.24,.16,$);for(const r of[-1,1])e.box(i+.75,1.2,-1.6+r*1.5,1.4,2.3,.07,8018494);e.box(i-.6,.85,-1.6,.7,.1,2.4,10254928);for(const r of[-i+.3,i-.3])e.box(r,1.2,a+2.6,.16,2.4,.16,$);e.box(0,2.5,a+1.4,t.d+.3,.12,2.8,Ci,.28,0,0,"wood");for(let r=0;r<7;r++)e.box(0,.25+Math.floor(r/3)*.22,a+1+r%3*.6,t.d-.8,.18,.4,[10254928,11569754,9071174][r%3]);for(let r=0;r<6;r++)e.box(i-.1,1.3,a+.3+r*.25,.08,2.6,.12,10518618,0,0,-.18);e.box(i+1.6,.65,2.6,1.4,.12,.2,$);for(const r of[-1,1])e.beam([i+1.6+r*.6,.65,2.3],[i+1.6+r*.7,0,2.1],.07),e.beam([i+1.6+r*.6,.65,2.9],[i+1.6+r*.7,0,3.1],.07);e.cyl(i+1.6,.85,2.6,.22,.22,1.8,9071174,8,Math.PI/2)}};function vp(e,t,n){const i=_p[t.id];return i?(i(new za(e,t.x,t.z,t.door),Nn(t.id),t,n),!0):!1}function xp(e,t,n,i,a){const o=new za(e,t,n,i),r={w:6+a%4*1.6,d:6+a*3%5,h:3.6+a*7%4*.9},s=[14205082,13214330,14733224,12174516,11561548,14468770];yn(o,r,"outer",{wall:s[a%s.length],storeys:r.h>5?2:1,jetty:a%3===0?.35:0,ridge:a%2?"u":"v",rise:3+a%3,roof:a%5===0?b0:a%4===0?$t:Pt,roofType:a%5===0?"plain":a%4===0?"slate":"roof",timber:a%2===0,cols:r.w>8?[-r.w*.3,r.w*.3]:[r.w*.25],sideWindows:!1,chimneys:a%3?[[-1,r.w/4]]:[]})}function Mp(e,t,n,i,a){e.cyl(t,n+.14,i,.08,.1,.28,[9067044,5991994,10250798,4019552,11569738][a%5],8),e.cyl(t,n+.31,i,.06,.07,.06,11639918,8)}function Ha(e,t,n,i=0,a=1.6){const o=Math.cos(i),r=Math.sin(i),s=(d,f)=>[t+d*o+f*r,n-d*r+f*o];let[l,c]=s(0,0);e.box(l,.9,c,a+.4,1.8,.8,$e,0,i,0,"stone"),[l,c]=s(0,.2),e.box(l,.5,c,a-.3,.85,.5,1906452,0,i),e.box(l,.2,c,a-.6,.18,.3,16747066,0,i,0,"light"),[l,c]=s(0,.15),e.box(l,1.9,c,a+.6,.12,1,$,0,i)}function Va(e,t,n,i=0,a=8141355){e.box(t,.3,n,1,.5,2,$,0,i),e.box(t,.6,n,.95,.16,1.9,qo,0,i),e.box(t,.66,n+.3*Math.cos(i),1,.12,1.2,a,0,i)}function Sp(e,t,n,i,a,o){e.box(t,.01,n,i,.02,a,o),e.box(t,.012,n,i-.25,.02,a-.25,12884562),e.box(t,.014,n,i-.4,.02,a-.4,o)}function Da(e,t,n,i,a=1){e.add(new kn(.2*a,1).scale(1.3,.65,.9),t,n+.1*a,i,11633737)}function Wa(e,t,n,i=0){e.box(t,.48,n,.45,.06,.45,8018494,0,i);const a=t+Math.sin(i)*.2,o=n+Math.cos(i)*.2;e.box(a,.9,o,.45,.8,.05,7229496,0,i);for(const r of[-.18,.18])for(const s of[-.18,.18])e.box(t+r,.24,n+s,.05,.48,.05,$)}const bp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10130050,floorType:"flags",wall:11774097,wallType:"stone",vault:!0,win:{x:0,y:5.2,w:1.4,h:1.1}});for(const r of[-1,1]){for(let s=-i.z+2;s<i.z-1;s+=3){e.box(r*(i.x-.3),i.h/2,s,.6,i.h,.7,$e,0,0,0,"stone"),e.box(r*(i.x-.02),4.6,s+1.5,.05,3.6,.8,14197850,0,0,0,"light");for(const l of[3.2,4.6,6])e.box(r*(i.x-.04),l,s+1.5,.05,.05,.85,3814188)}for(let s=-3;s<i.z-1.5;s+=1.5){e.box(r*2.4,.45,s,2.6,.08,.45,7229496),e.box(r*2.4,.85,s+.26,2.6,.8,.06,5914672);for(const l of[-1.25,1.25])e.box(r*2.4+l,.45,s,.07,.9,.5,$)}}e.box(0,.55,-i.z+2.2,2.6,1.1,1,12892316,0,0,0,"stone"),e.box(0,1.12,-i.z+2.2,2.8,.06,1.2,qo);for(const r of[-1,-.4,.4,1])Ai(e,r,1.15,-i.z+2.1);e.box(0,.2,-i.z+3.5,3.6,.4,1.4,10919050,0,0,0,"stone"),e.box(-i.x+.05,1.8,4.5,.1,1.4,.9,13681832,0,0,0,"stone"),e.beam([2,i.h,6.5],[2,1.1,6.5],.05,11902584),e.add(new Ft(.12,8,6),2,1.05,6.5,14140570),e.box(i.x-.06,1.25,-4.5,.1,2.5,1.3,4862756);for(const r of[.5,1.2,1.9])e.box(i.x-.12,r,-4.5,.04,.08,1.3,3026476);const o=Dn(1.6,7,16769712,.12,"shaft");return o.position.set(-2,3.4,-1),o.rotation.set(.25,.6,.3),t.add(o),a},Ep=(e,t,n,i)=>{const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:14733224,beams:1.1,ceil:5915444,posts:1.8,win:{x:-1.5,y:1.8,w:1.25,h:1}});return Sp(e,.2,.3,2.6,1.8,8141355),gn(e,-1.5,-2.7,1.6,.8),e.box(-1.5,.86,-2.35,.9,.12,.05,7229496),e.box(-1.5,.86,-2.32,.08,.04,.03,je),e.box(-1.7,1.1,-2.7,.3,.02,.2,15721676,0,.2),e.cyl(-1,1.12,-2.9,.05,.06,.1,2236962,8),Ai(e,-2.1,1.08,-2.9),Wa(e,-1.5,-1.9,Math.PI),Va(e,i.x-.7,-1.4,0,4086372),Ha(e,-i.x+.4,1.2,-Math.PI/2,1.4),Ko(e,i.x-.25,1.6,1.6,2,3,-Math.PI/2),e.box(1,.25,2.8,1,.5,.55,5914672),e.box(1,.52,2.8,1.05,.06,.6,7229496),e.box(-i.x+.1,1.9,-1,.06,.06,.4,$),e.add(new Ti(.1,.4,8),-i.x+.3,1.65,-1,14208952,0,0,-Math.PI/2.4),e.box(-i.x+.15,1.2,-.5,.1,1.2,.5,2827810),a},wp=(e,t,n,i)=>{const a=Vt(e,i,{floor:12760734,floorType:"flags",wall:14079168,dado:9079414,beams:1,ceil:4864556,win:{x:.9,y:1.85,w:1.1,h:.9}});for(const o of[-1,1]){e.box(o*(i.x-.25),1.4,-.4,.5,2.8,4.6,5914672);for(let r=0;r<5;r++){e.box(o*(i.x-.25),.35+r*.55,-.4,.52,.05,4.6,7229496);for(let s=0;s<9;s++)Mp(e,o*(i.x-.35),.38+r*.55,-2.4+s*.5,s+r+(o>0?2:0))}}e.box(0,.5,-1.3,3,1,.6,7229496),e.box(0,1.03,-1.3,3.2,.06,.8,8675391),e.add(new Mt(.16,.1,.16,12),-.9,1.14,-1.3,9079414),e.beam([-.85,1.1,-1.3],[-.75,1.42,-1.25],.04,10254928),e.box(.5,1.09,-1.35,.5,.06,.36,3428428),e.box(.52,1.13,-1.35,.46,.02,.34,15326400),e.box(1.2,1.4,-1.3,.04,.7,.04,je),e.box(1.2,1.74,-1.3,.6,.03,.03,je);for(const o of[-1,1])e.cyl(1.2+o*.28,1.45,-1.3,.1,.06,.04,je,10);for(let o=0;o<7;o++)e.cyl(-1.2+o*.4,i.h-.5,.8,.08,.02,.45,[7305800,9209168,10115642][o%3],6);return e.box(0,i.h-.25,.8,3,.04,.04,3814188),a},Tp=(e,t,n,i)=>{const a=Vt(e,i,{floor:6113850,floorType:"floor",wall:8018494,wallType:"wood",beams:.9,ceil:3812129,win:{x:-3,y:1.9,w:.9,h:.7}});e.box(-3.8,.5,-2.6,1.3,1,1.3,Tn,0,0,0,"stone");for(let o=0;o<14;o++)e.add(new kn(.16,0),-3.8+(ne()-.5)*1,1.1,-2.6+(ne()-.5)*1,7037530);e.box(-3.8,1.02,-2.6,.9,.06,.9,16747066,0,0,0,"light"),t.add(Do(-3.8,1.2,-2.6,16));for(let o=0;o<2;o++)e.box(-1,.45+o*.5,-i.z+.5+o*.55,3.6,.08,.6,10254928);e.cyl(-1.2,.5,2.4,.75,.65,1,8018494,16),e.cyl(-1.2,.95,2.4,.66,.66,.02,5205866,16);for(let o=0;o<3;o++)e.cyl(-3.4+o*.5,.18,3.6,.18,.15,.34,9071174,10);for(const o of[-4.4,-2.5,-.6]){e.box(3.5,1,o,3.8,2,.08,9071174);for(let r=1.8;r<5.3;r+=.25)e.box(r,1,o+.05,.05,1.9,.03,7229496)}e.box(1.6,1,-2.5,.08,2,3.8,9071174);for(let o=0;o<6;o++)e.box(1.55,2.25,-4+o*.6,.12,.04,.04,$),e.box(1.48,1.95,-4+o*.6,.06,.5,.3,[15261900,12108996,14272416][o%3]);for(const o of[-3.5,-1.6])ho(e,4.4,o,1.6,Math.PI/2,.45);return en(e,.4,2.2,.8),a},Ap=(e,t,n,i)=>{const a=Vt(e,i,{floor:7232068,floorType:"plain",wall:13214330,beams:1.5,posts:2,win:{x:1.6,y:1.9,w:1.25,h:1}});for(let o=0;o<60;o++)e.add(new Xo(.05+ne()*.07,5),(ne()-.5)*7,.012,(ne()-.5)*6,12884578,-Math.PI/2,0,ne()*6);for(let o=0;o<6;o++)Yt(e,-i.x+.6,-3.2+o*1.05);Yt(e,-i.x+.6,-2.7,1.08),Yt(e,-i.x+.6,-.6,1.08);for(let o=0;o<9;o++)e.box(i.x-.35,1.2,-3.2+o*.24,.1,2.3,.14,10254928,0,0,.15);e.box(.6,.5,-1.2,.35,.1,2,8018494,.15);for(const o of[-2,-.4])e.box(.6,.25,o,.5,.5,.1,$);e.box(.6,.75,-1.7,.3,.3,.12,$);for(let o=0;o<5;o++)e.add(new wt(.45-o*.04,.025,4,16),.5+o*.5,2.3,-i.z+.06,4012597);e.cyl(-.8,.3,1.8,.22,.22,.06,9071174,10);for(let o=0;o<3;o++){const r=o/3*Math.PI*2;e.beam([-.8+Math.cos(r)*.12,.28,1.8+Math.sin(r)*.12],[-.8+Math.cos(r)*.22,0,1.8+Math.sin(r)*.22],.05)}gn(e,1.8,1.4,1.6,.8);for(let o=0;o<4;o++)e.box(1.4+o*.25,1.1,1.4,.05,.05,.5,8225137);return a},Rp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10511434,floorType:"flags",wall:15258800,beams:1.2,ceil:4864556,win:{x:1.4,y:1.9,w:1.25,h:1}});e.add(new Ft(1.3,16,9,0,Math.PI*2,0,Math.PI/2),-2.2,1.1,-2.6,9859405,0,0,0,"stone"),e.box(-2.2,.55,-2.6,2.8,1.1,2.6,$e,0,0,0,"stone"),e.box(-2.2,1,-1.32,.9,.55,.06,1906452),e.box(-2.2,.85,-1.34,.7,.2,.04,16747066,0,0,0,"light"),e.beam([-1.6,1,-1],[-.2,1.4,.4],.05),e.box(-.2,1.4,.5,.35,.03,.35,10254928,0,.8);for(let o=0;o<4;o++){e.box(i.x-.4,.4+o*.5,-1,.6,.04,2.6,7229496);for(let r=0;r<5;r++)Da(e,i.x-.4,.42+o*.5,-2+r*.5,.85)}for(const o of[-2.3,.3])e.box(i.x-.4,1.05,o,.6,2.1,.06,$);e.box(.4,.7,1.8,1.8,.5,.7,8018494),e.box(.4,.95,1.8,1.6,.04,.55,14733224);for(const o of[-.7,.7])e.box(.4+o,.25,1.8,.1,.5,.6,$);for(let o=0;o<4;o++)Bo(e,-i.x+.5,0,1.2+o*.6,.9);return e.box(.4,1.05,1.8,1.2,.05,.4,14932160),a},yp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:13685960,beams:1.3,ceil:5915444,posts:2.4,win:{x:-.6,y:2.3,w:1,h:2}}),o=-2.6;for(const s of[-1.9,.7])e.box(s,1,o-.6,.12,2,.12,$),e.box(s,1,o+.6,.12,2,.12,$),e.box(s,2,o,.12,.12,1.32,$);e.box(-.6,2,o-.6,2.7,.12,.12,$),e.box(-.6,.9,o+.6,2.7,.14,.14,$),e.box(-.6,.95,o-.6,2.4,.2,.2,3104640);for(let s=0;s<22;s++)e.beam([-1.7+s*.105,1,o+.55],[-1.7+s*.105,1.95,o-.55],.012,s%4?10466749:3104640);e.box(-.6,1.15,o+.1,2.3,.04,.5,3104640),e.add(new Mt(.03,.03,.5,6),-.6,1.25,o+.1,11569738,0,0,Math.PI/2),ho(e,-.6,o+1.15,1.4),e.add(new wt(.45,.03,4,20),2.2,.95,.5,8018494,0,Math.PI/2),e.box(2.2,.45,.8,.12,.1,1.1,$);for(const s of[.4,1.2])e.box(2.2,.25,s,.08,.5,.08,$);for(let s=0;s<3;s++)e.cyl(-2.6+s*.6,.2,2.6,.25,.2,.4,10254928,10),e.add(new Ft(.16,8,6),-2.6+s*.6,.42,2.6,[3104640,12077626,14208952][s]);Ko(e,i.x-.25,2.8,1.8,2,3,-Math.PI/2,!1);for(let s=0;s<3;s++)for(let l=0;l<3;l++)e.cyl(i.x-.3,.32+s*.6,2.2+l*.4,.15,.15,.36,[3104640,7311270,14208952,10699050][(l+s)%4],10,0,Math.PI/2);const r=Dn(1.2,2.6,14674160,.12,"shaft");return r.position.set(-.6,1.4,-3.6),r.rotation.x=-.5,t.add(r),a},Cp=(e,t,n,i)=>{const a=Vt(e,i,{floor:9071178,floorType:"floor",wall:14203032,beams:.9,ceil:4864556,win:{x:1.2,y:1.7,w:1.1,h:.88}});gn(e,-.3,-.8,2.6,.9),e.box(-.3,1.1,-.8,.9,.04,.5,10254928);for(let o=0;o<12;o++)e.box(-.65+ne()*.7,1.125,-.95+ne()*.3,.12,.004,.006,5914672,0,ne()*3);Da(e,-.5,1.12,-.8),Da(e,-.05,1.12,-.8,.7);for(const o of[-1.5,-.1])ho(e,-.3,o,2.4);Ha(e,i.x-.4,.8,Math.PI/2,1.3),e.box(-i.x+.06,1.8,1.4,.12,.8,.6,3812130),e.cyl(-i.x+.16,1.55,1.4,.1,.07,.12,je,8),e.box(-i.x+.18,1.7,1.4,.05,.14,.05,16765562,0,0,0,"light"),e.box(-1.8,.35,2.2,.6,.35,1,8018494),e.box(-1.8,.55,2.2,.55,.08,.9,qo);for(const o of[1.7,2.7])e.add(new wt(.3,.04,4,10,Math.PI),-1.8,.2,o,$,0,0,Math.PI);return a},Pp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:14997693,beams:.8,ceil:5915444,win:{x:-1,y:1.6,w:1.25,h:1}});for(const o of[-1,1])for(let r=-i.z+.5;r<i.z;r+=.9)e.beam([o*(i.x-.05),1.2,r],[o*.6,i.h-.05,r],.14);for(const o of[-1,1])e.box(o*(i.x-.75),1.95,0,.05,1.8,i.z*2,9071178,0,0,o*.95);e.box(-1,.85,-2.7,1.6,.06,.8,8675391,.25);for(const o of[-1.7,-.3])e.box(o,.4,-2.7,.08,.8,.7,$);e.box(-1,.9,-2.7,.5,.02,.36,15721676,.25),e.cyl(-.3,.95,-2.95,.05,.06,.1,2236962,8),e.beam([-.28,1,-2.95],[-.2,1.3,-3.05],.012,15721676),Wa(e,-1,-1.9,Math.PI);for(const o of[-.6,.6]){e.beam([-i.x+.3,2.1,o],[i.x-.3,2.1,o],.012,14209212);for(let r=0;r<6;r++)e.box(-1.8+r*.7,1.86,o,.42,.5,.01,[15721676,15063227][r%2],0,0,(ne()-.5)*.1)}return e.box(1.6,.6,2.4,.8,1.2,.6,7229496),e.box(1.6,1.5,2.4,.08,.8,.08,$),e.add(new Mt(.03,.03,.9,6),1.6,1.85,2.4,4012597,0,0,Math.PI/2),Ko(e,-i.x+.25,2.2,1.4,1.3,2,Math.PI/2),a},Ip=(e,t,n,i)=>{const a=Vt(e,i,{floor:10130050,floorType:"flags",wall:14271386,dado:$e,beams:1.4,ceil:4864556,posts:2.3,win:{x:2.2,y:2.2,w:1.25,h:1}});e.box(0,2,-1.8,.14,4,.14,$),e.box(0,3.7,-1.8,3.6,.12,.12,je);for(const o of[-1,1]){for(const r of[-.35,.35])e.beam([o*1.7,3.7,-1.8],[o*1.7+r,1.5,-1.8+r*.5],.02,4012597);e.cyl(o*1.7,1.45,-1.8,.55,.4,.1,je,14)}Bo(e,-1.7,1.45,-1.8,.8);for(let o=0;o<6;o++)e.cyl(1.4+o*.12,1.5+(.12-o*.015),-1.8,.05+o*.012,.05+o*.012,.22-o*.02,je,10);e.box(-2.8,.85,1.6,2.2,.12,.8,8675391);for(let o=0;o<14;o++)e.box(-3.7+o*.13,.915,1.6,.01,.005,.6,3812129);for(const o of[-3.7,-1.9])e.box(o,.4,1.6,.1,.8,.7,$);e.box(2.6,i.h-.05,2,1.2,.1,1.2,3812129),e.beam([2.6,i.h,2],[2.6,1,2],.03,11902584);for(let o=0;o<8;o++)Bo(e,3.6+o%2*.7,Math.floor(o/4)*.62,-3.5+o%4*.7,.95);return gn(e,-3,-2.8,1.4,.8),e.box(-3,1.1,-2.8,.6,.05,.4,7221029),a},Up=(e,t,n,i)=>{const a=Vt(e,i,{floor:9071178,floorType:"floor",wall:15524556,beams:.9,ceil:4864556,posts:1.6,win:{x:.4,y:1.7,w:1.1,h:.88}});Wa(e,.9,-1.6,Math.PI*.85),gn(e,-.4,-1.8,1.2,.7),e.box(-.4,1.1,-1.8,.7,.03,.22,6123146,0,.3);for(let r=0;r<3;r++)e.add(new Ft(.06,8,6),-.8+r*.14,1.12,-1.6,[12077626,3104640,12884562][r]);e.cyl(-.95,1.12,-2,.14,.12,.1,10254928,10),Va(e,-i.x+.7,2.2,0,7223851),Ha(e,i.x-.4,1.4,Math.PI/2,1.2),e.box(1.6,.3,3.4,1,.6,.5,5914672),e.box(-i.x+.06,1.7,-.4,.06,.06,.8,$);for(let r=0;r<2;r++)e.box(-i.x+.15,1.3,-.6+r*.4,.05,.8,.3,[6123146,9071178][r]);const o=w0(1.2,1.1,15261900,.03);return o.position.set(.4,1.9,-i.z+.08),t.add(o),a},Dp=(e,t,n,i)=>{const a=Vt(e,i,{floor:8018494,floorType:"floor",wall:7230528,wallType:"wood",beams:.8,ceil:3812129,win:{x:.6,y:1.5,w:1.1,h:.88}});e.box(-i.x+.06,1.8,0,.08,.08,2.6,$);for(let o=0;o<5;o++)e.box(-i.x+.15,1.8,-1+o*.5,.1,.06,.06,$);e.beam([-i.x+.2,1.8,-1],[-i.x+.25,.4,-.6],.05,2761760),e.beam([-i.x+.2,1.8,1],[-i.x+.25,.5,1.3],.05,2761760);for(let o=0;o<6;o++)e.add(new Ft(.07,6,5),-i.x+.22,.6+o*.2,-.7-o*.05,2761760);for(let o=0;o<3;o++)e.add(new wt(.3-o*.06,.05,5,14),-2.4,.08+o*.07,1.8,2761760,Math.PI/2);for(let o=0;o<2;o++)e.beam([i.x-.2,.1,-1.6+o*.5],[i.x-.35,2.3,-1.4+o*.5],.06,10254928),e.box(i.x-.24,.45,-1.62+o*.5,.06,.7,.18,10254928,0,0,.06);for(let o=0;o<12;o++)e.beam([-1+o*.18,i.h-.1,-i.z+.1],[-1.1+o*.19,1.2+o%3*.1,-i.z+.2],.01,9075290);return Va(e,2.4,1.8,0,3104614),gn(e,-.4,-.6,1,.7),en(e,-.4,1.38,-.6),e.cyl(.5,.2,2.2,.25,.25,.4,5914672,10),a},Np=(e,t,n,i)=>{const a=Vt(e,i,{floor:7232068,floorType:"plain",wall:12887164,beams:1.4,posts:2.1,win:{x:-2.2,y:1.9,w:1.25,h:1}});for(let o=0;o<70;o++)e.add(new Xo(.05+ne()*.08,5),(ne()-.5)*8,.012,(ne()-.5)*7,13674608,-Math.PI/2,0,ne()*6);for(let o=0;o<4;o++){const r=-3.2+o*.9,s=-i.x+.4+o*.05;for(const l of[-.4,.4])e.box(s,1.2,r+l,.12,2.4,.12,9071174,0,0,.12);e.box(s+.14,2.38,r,.12,.12,.92,9071174,0,0,.12);for(const l of[.4+o*.15,1.8-o*.1])e.box(s+.02+l*.12,l,r-.4,.14,.18,.06,3812129)}e.box(1.2,.85,-2.6,3.2,.14,.8,10254928);for(const o of[-.2,2.6])e.box(o,.4,-2.6,.12,.8,.7,$);e.box(.6,.98,-2.6,.3,.12,.1,7229496),e.box(1.8,.95,-2.5,.7,.05,.12,8225137,0,.3),e.box(i.x-.06,1.8,-1,.06,1,2.4,7229496);for(let o=0;o<5;o++)e.box(i.x-.12,1.8,-1.9+o*.45,.04,.6,.12,o%2?8225137:10254928);e.box(.4,.65,1.2,1.6,.12,.2,$);for(const o of[-1,1])for(const r of[-.2,.2])e.beam([.4+o*.7,.65,1.2+r],[.4+o*.8,0,1.2+r*1.6],.07);e.cyl(.4,.86,1.2,.2,.2,1.8,9071174,8,Math.PI/2);for(let o=0;o<6;o++)e.box(2.6,.12+o*.12,2.4,2,.1,.3,[10254928,11569754][o%2]);return a},Lp={cathedral:bp,lodgings:Ep,apothecary:wp,bath:Tp,cooper:Ap,bakery:Rp,weaver:yp,house:Cp,scribe:Pp,guild:Ip,widow:Up,ferry:Dp,carver:Np},E0=()=>performance.now()/1e3;function Vt(e,t,n){const i=t.x*2,a=t.z*2;e.box(0,-.06,0,i+.5,.12,a+.5,n.floor,0,0,0,n.floorType);const o=n.wallType??"plaster";for(const s of[-1,1])e.box(s*(t.x+.12),t.h/2,0,.24,t.h+.2,a+.5,n.wall,0,0,0,o),e.box(0,t.h/2,s*(t.z+.12),i+.5,t.h+.2,.24,n.wall,0,0,0,o),n.dado!==void 0&&(e.box(s*(t.x-.02),.45,0,.06,.9,a,n.dado,0,0,0,"stone"),e.box(0,.45,s*(t.z-.02),i,.9,.06,n.dado,0,0,0,"stone"));if(n.vault){const s=new Mt(t.x+.2,t.x+.2,a+.4,18,1,!0,-Math.PI/2,Math.PI);e.add(s,0,t.h-.2,0,n.wall,Math.PI/2,0,0,o);for(let l=-t.z+1;l<t.z;l+=2){const c=new wt(t.x+.1,.12,4,16,Math.PI);e.add(c,0,t.h-.2,l,11774097,0,0,0,"stone")}}else{e.box(0,t.h+.1,0,i+.5,.2,a+.5,n.ceil??7033922,0,0,0,"wood");const s=n.beams??1.6;for(let l=-t.x+s/2;l<t.x;l+=s)e.box(l,t.h-.12,0,.26,.3,a,$)}if(n.posts)for(const s of[-1,1])for(let l=-t.z+n.posts;l<t.z-.5;l+=n.posts)e.box(s*(t.x-.08),t.h/2,l,.18,t.h,.2,Rt),e.box(s*(t.x-.08),t.h/2,-l*.98,.18,t.h,.2,Rt);e.box(0,1.2,t.z-.05,1.3,2.4,.1,6177328),e.box(0,2.5,t.z-.06,1.6,.2,.14,$);for(const s of[-1,1])e.box(s*.75,1.25,t.z-.06,.16,2.5,.14,$);e.box(.42,1.1,t.z-.13,.08,.08,.06,je);const r=n.win;e.box(r.x,r.y-r.h/2-.08,-t.z+.1,r.w+.4,.12,.26,Rt),e.box(r.x,r.y+r.h/2+.06,-t.z+.05,r.w+.3,.12,.12,Rt);for(const s of[-1,1])e.box(r.x+s*(r.w/2+.06),r.y,-t.z+.05,.12,r.h+.2,.12,Rt);return e.box(r.x,r.y,-t.z+.04,.06,r.h,.05,$),e.box(r.x,r.y+r.h*.1,-t.z+.04,r.w,.05,.05,$),r}function w0(e,t,n,i=.06){const a=new Jt(e,t,30,6),o=a.getAttribute("position");for(let c=0;c<o.count;c++){const d=o.getX(c);o.setZ(c,Math.sin(d*5.3)*.07+Math.sin(d*12.1)*.02)}a.computeVertexNormals();const r={value:0},s=new Kt({color:n,roughness:1,side:Ut});s.onBeforeCompile=c=>{c.uniforms.time=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = clamp((${(t/2).toFixed(2)} - position.y) / ${t.toFixed(2)}, 0.0, 1.0);
transformed.z += (sin(time * 1.3 + position.x * 2.1) * 0.6 + sin(time * 0.53 + position.x * 0.7) * 0.4) * ${i.toFixed(3)} * lift * lift;`)};const l=new vt(a,s);return l.onBeforeRender=()=>{r.value=E0()},l}function Ko(e,t,n,i,a,o,r=0,s=!0){const l=Math.cos(r),c=Math.sin(r),d=(f,h)=>[t+f*l+h*c,n-f*c+h*l];for(const f of[-1,1]){const[h,p]=d(f*i/2,0);e.box(h,a/2,p,.08,a,.4,$,0,r)}for(let f=0;f<=o;f++){const[h,p]=d(0,0);if(e.box(h,.1+f*(a-.2)/o,p,i,.06,.42,7229496,0,r),s&&f<o){let g=-i/2+.08;for(;g<i/2-.12;){const v=.06+ne()*.07,m=.26+ne()*.12,[u,T]=d(g+v/2,0);e.box(u,.13+f*(a-.2)/o+m/2,T,v,m,.3,[7221029,3428428,8219205,4864816,9202490][Math.floor(ne()*5)],0,r),g+=v+.01}}}}function ho(e,t,n,i,a=0,o=.48){e.box(t,o,n,i,.08,.38,8018494,0,a);for(const r of[-1,1]){const s=r*(i/2-.15),l=t+s*Math.cos(a),c=n-s*Math.sin(a);e.box(l,o/2,c,.08,o,.34,$,0,a)}}function Ai(e,t,n,i){e.cyl(t,n+.08,i,.03,.03,.16,15655620,6),e.box(t,n+.2,i,.03,.06,.03,16765562,0,0,0,"light")}function Bo(e,t,n,i,a=1){e.add(new Ft(.32*a,8,6).scale(1,1.3,.85),t,n+.38*a,i,13811866)}function Fp(){const e=new Jt(2.6,1.4,40,18);e.rotateX(-Math.PI/2);const t=e.getAttribute("position"),n=(i,a,o,r,s,l,c)=>{const d=1-((i-o)/s)**2-((a-r)/l)**2;return d>0?c*Math.sqrt(d):0};for(let i=0;i<t.count;i++){const a=t.getX(i),o=t.getZ(i);let r=Math.max(n(a,o,.05,0,.82,.3,.24),n(a,o,-.95,0,.2,.17,.24),n(a,o,.98,.11,.16,.08,.2),n(a,o,.98,-.11,.16,.08,.2),n(a,o,-.55,0,.25,.25,.18));r=r*.92+.03;const s=Math.max(0,Math.abs(o)-.46)+Math.max(0,Math.abs(a)-1.12);r-=s*1.7,t.setY(i,r+Math.sin(a*9+o*4)*.008)}return e.computeVertexNormals(),e}function Op(e,t,n,i){const a=Vt(e,i,{floor:10130050,floorType:"flags",wall:13880767,dado:9274742,beams:1.3,ceil:4996403,win:{x:1.9,y:1.75,w:1.1,h:.88}});e.box(0,2.72,-1.3,i.x*2,.07,.07,3814188);for(let f=0;f<9;f++)e.add(new wt(.05,.012,4,8),-3.6+f*.6,2.66,-1.3,je,0,Math.PI/2);const o=w0(3.7,2.55,14866624,.08);hn(t,n,{id:"mortuary:curtain",place:n.id,inside:!0,name:pn.curtain,at:[-2.1,1.42,-1.3]},o);const r=.1,s=-2.8;e.box(r,.4,s,1.8,.8,.7,Tn,0,0,0,"stone"),e.box(r,.86,s,2.3,.14,.95,10919050,0,0,0,"stone"),e.add(Fp(),r,.93,s,qo),e.cyl(r-1.5,.6,s+.6,.04,.12,1.2,3814188,8),Ai(e,r-1.5,1.2,s+.6);const l=[2.4,0,-3.75];e.cyl(l[0],.45,l[2],.16,.24,.9,$e,10),hn(t,n,{id:"mortuary:basin",place:n.id,inside:!0,name:pn.basin,at:l},f=>{f.add(new Mt(.42,.26,.2,20,1,!0),0,1,0,10193514),f.add(new Mt(.26,.26,.02,20),0,.9,0,9075292),f.add(new wt(.42,.025,6,20),0,1.1,0,11902584,Math.PI/2),f.add(new Mt(.39,.39,.02,20),0,1.06,0,15912846,0,0,0,"light")});const c=Dn(1,2.3,fs,.22,"shaft");c.position.set(a.x+.1,1.05,-3.2),c.rotation.set(-.55,0,0),t.add(c);const d=Dn(1.2,.9,fs,.3,"patch");d.position.set(2.3,1.12,-3.7),d.rotation.x=-Math.PI/2,t.add(d),hn(t,n,{id:"mortuary:slate",place:n.id,inside:!0,name:pn.slate,at:[i.x-.06,1.75,1.3],ry:-Math.PI/2},f=>{f.box(0,0,0,1.45,1,.06,6047026),f.box(0,0,.035,1.3,.86,.02,2962740);for(let h=0;h<3;h++)for(let p=0;p<6;p++)f.box(-.42+h*.42+p%2*.03,.32-p*.13,.05,.22+(h+p)%3*.05,.018,.004,14210248);f.box(0,-.53,.07,1.3,.05,.1,6047026),f.box(.3,-.49,.08,.08,.025,.025,15789280)}),e.box(-i.x+.22,1.25,1.2,.42,.06,1.6,7229496);for(const f of[.5,1.9])e.box(-i.x+.22,1.1,f,.36,.25,.05,$);e.box(-i.x+.24,1.36,1.5,.36,.16,.5,6187120),e.box(-i.x+.24,1.32,.85,.3,.1,.4,8088146),e.box(-i.x+.2,1.4,1.95,.22,.24,.12,3943973),e.box(-i.x+.2,1.4,2.1,.22,.24,.12,3943973),hn(t,n,{id:"mortuary:tally",place:n.id,inside:!0,name:pn.tally,at:[-i.x+.26,1.29,.5],reach:2.4},f=>{f.box(0,0,0,.36,.03,.26,8084028),f.add(new Mt(.06,.06,.018,14),0,.025,0,9146513),f.add(new wt(.018,.006,4,8),.05,.035,0,7041137,Math.PI/2),f.box(.11,.022,.02,.1,.006,.01,11902584,0,.4)}),ho(e,-i.x+.45,3.2,1.6,Math.PI/2),e.beam([i.x,2.4,3.6],[i.x-.5,2.4,3.6],.05,3026476),e.cyl(i.x-.5,2.22,3.6,.07,.17,.26,je,10),e.beam([i.x-.5,2.6,3.6],[i.x-.1,2.9,3.6],.02,11902584);for(let f=0;f<5;f++)e.beam([-2+f*.5,2.92,1.9],[-2+f*.5,2.8,1.9],.006,11902584),e.cyl(-2+f*.5,2.66,1.9,.045,.028,.26,[6121024,7236160,6444591][f%3],6);return en(e,.6,2.2,3.9),a}function Bp(e,t,n,i){const a=Vt(e,i,{floor:9274742,floorType:"flags",wall:$e,wallType:"stone",vault:!0,win:{x:.9,y:1.7,w:.95,h:.76}});e.box(-i.x+.06,1.65,0,.08,1.4,2.6,6047026);for(let o=0;o<4;o++)for(let r=0;r<7;r++){const s=-1.05+r*.35,l=2.15-o*.32;e.box(-i.x+.14,l,s,.08,.03,.03,je),(o*7+r)%5!==3&&(e.add(new wt(.05,.012,4,10),-i.x+.16,l-.06,s,4012597,0,Math.PI/2),e.box(-i.x+.16,l-.18,s,.02,.16,.02,4012597),e.box(-i.x+.16,l-.25,s+.03,.02,.04,.05,4012597))}e.beam([i.x,2.5,-1.4],[i.x-.55,2.5,-1.4],.06,3026476),e.cyl(i.x-.55,2.28,-1.4,.08,.2,.3,je,12),e.beam([i.x-.55,2.12,-1.4],[i.x-.55,1.1,-1.4],.02,11902584),gn(e,1.4,.6,1.4,.8),e.box(1.3,1.1,.6,.5,.05,.36,7221029),e.box(1.32,1.13,.6,.46,.02,.34,15326400),Ai(e,1.85,1.08,.35),e.cyl(1.4,.3,1.5,.2,.2,.6,$,8),e.box(-2.4,.4,-2,1.9,.3,.9,$),e.box(-2.4,.6,-2,1.8,.12,.8,8088146),e.cyl(0,.35,-1,.3,.2,.7,3814188,10),e.cyl(0,.72,-1,.26,.26,.06,16751168,10,0,0),e.box(0,.74,-1,.3,.04,.3,16755021,0,.5,0,"light");for(let o=0;o<3;o++)e.beam([i.x-.3,.05,1.6+o*.3],[i.x-.25,2.4,1.5+o*.3],.05);return e.box(i.x-.3,1.6,1.9,.12,.08,1,$),a}function Gp(e,t,n,i){const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:13350028,dado:$e,beams:1.8,posts:2.4,win:{x:-2.6,y:2.1,w:1.25,h:1}});for(const M of[-1,1])e.box(M*(i.x-.03),.8,0,.06,1.6,i.z*2,$e,0,0,0,"stone"),e.box(0,.8,M*(i.z-.03),i.x*2,1.6,.06,$e,0,0,0,"stone");for(const M of[-1.6,1.6])e.box(M,i.h/2,1.6,.34,i.h,.34,$);const o=-2.6,r=-1.6;e.cyl(o,.45,r,1.05,1.05,.9,7032631,16),e.cyl(o,.93,r,.95,.95,.08,10195586,16),e.box(o,1.6,r,.12,1.3,.12,$),e.add(new Mt(.75,.12,.85,4),o,2.5,r,8018494,0,Math.PI/4);for(const M of[-1,1])e.box(o+M*.55,1.9,r,.1,1.9,.1,$);e.beam([o+.9,.9,r],[o+1.5,.3,r+.4],.16,8018494);for(let M=0;M<7;M++)Bo(e,-4.6+M%4*.75,M>3?.62:0,2.6+M%2*.2,1-M%3*.08);e.add(new Ti(.9,.55,12),-.4,.27,3.4,13149284),e.add(new Ti(.6,.4,12),.6,.2,2.6,14138756),e.box(-.5,i.h-.4,-.4,.4,.5,.4,$),e.beam([-.5,i.h-.6,-.4],[-.5,1.2,-.4],.03,4012597),e.add(new wt(.08,.02,4,8),-.5,1.12,-.4,4012597),e.box(.8,2.3,.6,1.4,.06,.06,$),e.beam([.8,2.3,.6],[.8,i.h-.2,.6],.03,4012597);for(const M of[-1,1])e.beam([.8+M*.65,2.3,.6],[.8+M*.65,1.7,.6],.015,4012597),e.cyl(.8+M*.65,1.68,.6,.22,.15,.08,je,10);const s=1.6,l=.2;e.box(s,i.h/2,(l-i.z)/2,.14,i.h,i.z+l,7229496),e.box((s+i.x)/2+.7,i.h/2,l,i.x-s-1.4,i.h,.14,7229496),e.box(s+.35,i.h/2,l,.7,i.h,.14,7229496),e.box(s+1.2,i.h-1.2,l,1.1,2.4,.14,7229496);for(let M=-i.z+.6;M<l;M+=.9)e.box(s-.08,i.h/2,M,.05,i.h,.05,$);const c=4.2,d=2.1,f=-2.6;e.box(i.x-.06,d,f,.1,3.4,1.5,1907223);const h=Dn(1.4,3.2,16766880,.6,"patch");h.position.set(i.x+.9,d,f),h.rotation.y=-Math.PI/2,t.add(h);const p=new un,g=new xn(e.mats);g.add(new wt(1.45,.11,6,28),0,0,0,7229496,0,Math.PI/2);for(let M=0;M<24;M++){const y=M/24*Math.PI*2;g.box(0,Math.cos(y)*1.6,Math.sin(y)*1.6,.14,.18,.12,$,y)}for(let M=0;M<4;M++)g.box(0,0,0,.14,2.9,.16,$,M*Math.PI/4);const v=new xn(e.mats);for(let M=0;M<16;M++){const y=M/16*Math.PI*2;v.box(0,2.55*Math.cos(y),2.55*Math.sin(y),1,.5,.12,7361080,y),v.beam([0,0,0],[0,2.5*Math.cos(y),2.5*Math.sin(y)],.1)}const m=g.done();p.add(m);const u=v.done();u.position.set(i.x+1.3-c,0,0),p.add(u),p.position.set(c,d,f),m.children[0].onBeforeRender=()=>{p.rotation.x=E0()*.55},t.add(p),e.cyl((c+i.x)/2,d,f,.2,.2,i.x-c+.6,$,10,Math.PI/2);const T=Dn(4.6,3.4,16764810,.5,"spokes",{angle:()=>p.rotation.x,spokes:16,sun:!0});T.position.set(s+.09,2.3,f+.3),T.rotation.y=Math.PI/2,t.add(T);const E=Dn(2.6,1.6,16764810,.4,"spokes",{angle:()=>p.rotation.x,spokes:16,sun:!0});return E.rotation.x=-Math.PI/2,E.position.set(3,.02,f),t.add(E),e.box(i.x-.35,.5,-4.4,.5,1,.5,Tn,0,0,0,"stone"),e.beam([i.x-.35,.9,-4.4],[i.x-1.3,2,-4.2],.1),e.beam([i.x-1.3,2,-4.2],[i.x-.05,2.6,-4.6],.03,11902584),hn(t,n,{id:"mill:mark",place:n.id,inside:!0,name:pn.mark,at:[i.x-.05,1.35,-.9],ry:-Math.PI/2},M=>{M.box(0,0,0,.9,.9,.02,10392192),M.add(new wt(.3,.025,4,22,Math.PI),.02,.01,.02,15129803,0,0,Math.PI/2),M.add(new wt(.3,.025,4,22,Math.PI),-.02,-.03,.02,12563357,0,0,-Math.PI/2);for(let y=0;y<6;y++){const R=y/6*Math.PI*2+.3;M.box(Math.cos(R)*.15+(Math.cos(R)>0?.02:-.02),Math.sin(R)*.15,.02,.3,.02,.01,14208697,0,0,R)}M.box(0,0,.025,.02,.85,.01,4012597,0,0,.08)}),hn(t,n,{id:"mill:stone",place:n.id,inside:!0,name:pn.stone,at:[i.x-.06,.32,-3.4],ry:-Math.PI/2,reach:2.4},M=>{M.box(0,0,0,.66,.4,.04,1907223),M.box(.02,-.01,.06,.58,.34,.12,11774097,0,.05,.03)}),en(e,-.2,2.1,4.6),a}function zp(e,t,n,i){const a=Vt(e,i,{floor:10852996,floorType:"flags",wall:14997693,dado:10128504,beams:2,ceil:5915444,posts:2.8,win:{x:-3.2,y:2.6,w:1.5,h:1.2}});for(let s=-i.x+.5;s<i.x;s+=1)for(let l=-i.z+.5;l<i.z;l+=1)(Math.floor(s+10)+Math.floor(l+10))%2&&e.box(s,.005,l,.98,.012,.98,6248267);const o=4.3,r=3.2;e.box((o+i.x)/2,r,-1.6,i.x-o,.2,i.z*2-3.2,7229496,0,0,0,"wood");for(let s=-i.z+.4;s<2.3;s+=2)e.box(o,r/2,s,.24,r,.24,$);e.box(o,r+.95,-1.6,.1,.1,i.z*2-3.2,$);for(let s=-i.z+.4;s<2.3;s+=.3)e.box(o,r+.5,s,.06,.8,.06,Rt);for(let s=0;s<9;s++)e.box(3.7,.18+s*.36,4.7-s*.28,1,.1,.3,8018494);e.beam([3.2,1,4.9],[3.2,4.2,2.3],.08);for(const[s,l]of[[-4.2,10699050],[-1.8,3104614],[.6,12884562]])e.box(o-.05,r-.8,s,.03,1.4,.8,l);gn(e,5.6,-3.4,1.5,.8),e.box(5.5,1.1,-3.4,.45,.04,.6,15326400),e.cyl(5.9,1.12,-3.7,.05,.06,.1,2236962,8),Ai(e,6.1,1.08,-3.1),e.box(4.7,.48,-3.4,.45,.08,.45,8018494),e.box(4.5,.85,-3.4,.06,.8,.45,8018494),hn(t,n,{id:"hall:counter",place:n.id,inside:!0,name:pn.counter,at:[-1.6,0,-1.3]},s=>{s.box(0,.55,0,6,1.1,.55,7229496),s.box(0,1.14,0,6.3,.08,.8,8675391);for(let l=0;l<8;l++)s.box(-2.6+l*.74,.55,.29,.5,.8,.03,5914672);s.cyl(1.9,1.27,0,.04,.12,.16,je,10),s.box(-.6,1.21,-.05,.6,.06,.42,3428428),s.box(-.6,1.25,-.05,.56,.02,.4,15326400),s.beam([.3,1.2,.1],[.45,1.5,.2],.015,15721676)}),e.box(-1,.6,-2.3,.4,.08,.4,8018494);for(let s=0;s<4;s++)e.box(-3.4+s*.85,1.2,-i.z+.25,.8,2.4,.4,5914672);new un,hn(t,n,{id:"hall:shelf",place:n.id,inside:!0,name:pn.shelf,at:[-i.x+.28,0,1.5],ry:Math.PI/2},s=>Ko(s,0,0,2.6,2.4,4)),e.box(-4.4,.5,i.z-.6,1.8,1,.55,8018494),e.box(-4.4,1.03,i.z-.6,2,.06,.7,8675391);for(let s=0;s<3;s++)e.add(new Mt(.16,.1,.09,12),-5+s*.5,1.1,i.z-.65,10189394);e.add(new kn(.2,1).scale(1.3,.7,1),-3.6,1.15,i.z-.6,11633737),e.cyl(-4.4,2.4,i.z-.07,.42,.42,.06,12884562,16,0,Math.PI/2),e.cyl(-4.4,2.4,i.z-.1,.24,.16,.06,3104614,12,0,Math.PI/2);for(const s of[1.4,2.8])ho(e,-1.2,s,3.4);e.add(new wt(.8,.04,6,20),0,i.h-1.6,.8,4012597,Math.PI/2);for(let s=0;s<6;s++)Ai(e,Math.cos(s)*.8,i.h-1.6,.8+Math.sin(s)*.8);return e.beam([0,i.h-1.6,.8],[0,i.h,.8],.03,4012597),e.cyl(-1.6,3.6,-i.z+.06,.62,.62,.08,12884562,18,0,Math.PI/2),e.cyl(-1.6,3.6,-i.z+.1,.36,.36,.06,10699050,18,0,Math.PI/2),a}function ps(e,t,n){const i=-n.x,a=-3.4,o=(i+a)/2;gn(e,o,t,a-i-.5,.8);for(const l of[-1,1])e.box(o,.48,t+l*.95,a-i,.08,.45,7229496),e.box(o,.9,t+l*1.3,a-i,1.8,.1,5914672),e.box(o,1.82,t+l*1.3,a-i+.1,.08,.16,$);e.box(a,2.3,t,.05,.05,2.7,3814188);const r=new Jt(1.1,1.9,6,1),s=r.getAttribute("position");for(let l=0;l<s.count;l++)s.setZ(l,Math.sin(s.getX(l)*9)*.05);r.computeVertexNormals(),e.add(r,a,1.35,t-.85,8141355,0,Math.PI/2,0),Ai(e,o,1.08,t)}function Hp(e,t,n,i){const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:14204562,beams:1.2,ceil:4864044,posts:2.2,win:{x:-1.2,y:1.8,w:1.25,h:1}});ps(e,-3,i),ps(e,2.9,i),gn(e,1,-1.2,1.5,1.1),e.box(1,1.1,-1.2,.8,.03,.8,3878178);for(let l=0;l<5;l++)e.box(1,1.12,-1.52+l*.16,.66,.006,.012,14272416),e.box(.68+l*.16,1.12,-1.2,.012,.006,.66,14272416);for(let l=0;l<9;l++)e.add(new Ft(.045,8,5).scale(1,.5,1),.68+l%5*.16,1.13,-1.52+Math.floor(l*1.7)%5*.16,l%2?1907481:15261900);for(const[l,c]of[[1,0],[1,-2.4],[-.3,-1.2],[2.3,-1.2]])e.cyl(l,.3,c,.2,.18,.6,7229496,8);e.box(i.x-.35,1,-2.2,.7,2,2,$e,0,0,0,"stone"),e.box(i.x-.3,.55,-2.2,.62,.9,1.2,1906452),e.box(i.x-.45,.25,-2.2,.4,.22,.9,16747066,0,0,0,"light"),e.box(i.x-.4,2.1,-2.2,.9,.12,2.2,$),e.box(i.x-.35,2.8,-2.2,.6,1.4,1.2,$e,0,0,0,"stone");const o=Dn(1.6,1.2,16751178,.25,"patch");o.rotation.x=-Math.PI/2,o.position.set(i.x-1,.02,-2.2),t.add(o),e.box(i.x-1.2,.55,2.4,.6,1.1,2.6,7229496),e.box(i.x-1.2,1.12,2.4,.8,.06,2.8,8675391);for(let l=0;l<3;l++)Yt(e,i.x-.45,1.4+l*.95);for(let l=0;l<6;l++)e.box(i.x-.06,2.2,1.2+l*.4,.1,.03,.03,4012597),e.cyl(i.x-.16,2.05,1.2+l*.4,.07,.06,.16,9071174,8);const r=3.9;e.box(r,1.15,-i.z+.06,1.1,2.2,.08,4862756),e.box(r,2.35,-i.z+.07,1.4,.18,.14,$);for(const l of[-1,1])e.box(r+l*.62,1.2,-i.z+.07,.14,2.4,.14,$);e.box(r,.025,-i.z+.06,1.05,.035,.09,16760944,0,0,0,"light");const s=Dn(1.4,1.1,16756832,.35,"patch");s.rotation.x=-Math.PI/2,s.position.set(r,.015,-i.z+.5),t.add(s),hn(t,n,{id:"inn:board",place:n.id,inside:!0,name:pn.estates,at:[-2.4,1.75,i.z-.08],ry:Math.PI},S0),en(e,-1.6,2.75,-2.2),en(e,-4.6,2.7,0);for(let l=0;l<8;l++)e.box(2+l*.01,.18+l*.4,4.2-l*.02,1.1,.1,.4,8018494,0,0,0);return a}function Vp(e,t){const n=t.group,i=d0(e.id),a=Wp[e.id];return a?a(t,n,e,i):null}const Wp={mortuary:Op,mill:Gp,hall:zp,inn:Hp,keeper:Bp,...Lp};function kp(e,t,n){mp(e,t)||vp(e,t,n)}const ms=[16765066,16760184,16172158,16769188,15771752];function gs(e,t,n,i){const a=Math.abs(t)>43;e.cyl(t,i*.34,n,.08,i*.046,i*.68,6705986,7);for(let o=0;o<(a?5:12);o++){const r=o*2.39,s=i*(.12+ne()*.23),l=t+Math.cos(r)*s,c=n+Math.sin(r)*s,d=i*(.57+ne()*.35);e.beam([t,i*.36,n],[l,d,c],a?.09:.12,6705986);for(let f=0;f<(a?3:7);f++){const h=i*(.3+ne()*.23);e.add(new Jt(h,h),l+(ne()-.5)*.8,d+i*.035+(ne()-.5)*.7,c+(ne()-.5)*.8,ms[Math.floor(ne()*ms.length)],(ne()-.5)*1.8,ne()*Math.PI,(ne()-.5)*.7,"foliage")}}}function Xp(e,t,n){const i=new No({map:_0(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),a=v0($n.map(o=>{const r=new Jt(19,22);return r.rotateX(-Math.PI/2),r.translate(o.x+.6,.029,o.z+1),r}));t.add(new vt(a,i));for(const o of $n)kp(e,o,t);for(let o=0;o<16;o++){const r=o%2?-1:1,s=r*(71+o*5%7),l=-80+Math.floor(o/2)*19+o*7%5;xp(e,s,l,-r,o)}for(let o=0;o<15;o++){const r=-87+o*12;e.box(r,3,-90,12,6,2.5,jt);for(let s=0;s<5;s++)e.box(r-5+s*2.4,6.45,-90,1.3,1,2.6,jt)}sp(e,t),lp(t),gp(t);for(const o of[-3,44,-58]){for(let r=0;r<22;r++)e.box(-41+r*.55,.26+Math.sin(r/21*Math.PI)*.32,o,.54,.33,5.2,8547148);for(const r of[-1,1]){e.beam([-41,1.3,o+r*2.4],[-29,1.3,o+r*2.4],.15);for(let s=0;s<5;s++)e.box(-41+s*3,.84,o+r*2.4,.18,1.6,.18,$)}}for(let o=0;o<6;o++){const r=o<3?-8:7,s=-12+o%3*10;e.box(r,.86,s,3.8,.18,2,8873536);for(const l of[-1,1])for(const c of[-1,1])e.box(r+l*1.82,1.55,s+c*.88,.12,3,.12,$);for(let l=0;l<7;l++)e.box(r-1.72+l*.57,3.1,s,.59,.09,2.8,l%2?11969665:[7889747,9525824,6519665][o%3],.09);for(let l=0;l<8;l++)e.cyl(r-1.45+l*.42,1.12,s,.13,.17,.28,[10714675,9922114,8210488][l%3],8)}for(let o=0;o<12;o++){const r=-68+o*11,s=o%2?6.2:-6.2;e.beam([s,0,r],[s,4.2,r],.17),e.beam([s,4,r],[s+.8,4,r],.14),en(e,s+.7,3.5,r)}for(let o=0;o<100;o++){const r=(ne()>.5?1:-1)*(55+ne()*45),s=-93+ne()*168;gs(e,r,s,3+ne()*4)}for(let o=0;o<23;o++){const r=-31+ne()*11,s=-82+ne()*11;e.box(r,.53,s,.48,.97,.22,jt,0,ne()*.4),e.cyl(r,1.04,s,.25,.25,.22,jt,8,Math.PI/2,Math.PI/2)}for(const[o,r,s]of[[-5.8,58,5.1],[9,52,6],[-8,31,5.8],[11,8,4.7],[-19,-10,6],[9,-44,5.3],[-34,-70,5.7],[29,60,4.8],[-18,56,4.3]])gs(e,o,r,s);for(let o=0;o<165;o++){const r=ne()*55-22,s=ne()*135-69;Math.abs(r)<4&&ne()>.22||e.add(new Xo(.039+ne()*.061,5),r,.022,s,[12618827,8546621,11497529][o%3],-Math.PI/2,0,ne()*6)}for(const o of[54,33,-26]){gn(e,-5.3,o,1.85,.86);for(let s=0;s<3;s++)e.cyl(-5.3-.6+s*.49,1.21,o,.17,.22,.35,9989189,10);Yt(e,-5.3+1.5,o+.4),e.box(-5.3,.26,o+1.8,2.4,.51,.46,Rt)}}function Yp(e,t){const n=new xn(t);Ql();const i=Vp(e,n);return i?{k:n,win:{...i,z:-d0(e.id).z+.015}}:{k:qp(e,n),win:{x:0,y:2.4,w:2.05,h:1.88,z:-4.731}}}function qp(e,t){for(let a=0;a<15;a++)t.box(-4.75+a*.68,-.08,0,.66,.15,10,9005643);for(const a of[-1,1]){t.box(a*5,2.2,0,.25,4.4,10,e.colour),t.box(0,2.2,a*5,10,4.4,.25,e.colour);for(let o=-4;o<=4;o+=2)t.box(a*4.82,2.2,o,.24,4.4,.18,Rt),t.box(o,2.2,a*4.82,.18,4.4,.24,Rt)}t.box(0,4.48,0,10,.2,10,$);for(let a=-4;a<=4;a+=2)t.box(a,4.25,0,.27,.31,10,$);gn(t,0,-2.6,3.5,1.4),gn(t,2.9,.8,1.7,.8),t.box(0,2.4,-4.8,2.2,2,.1,12433056,0,0,0,"light");for(const a of[-1,0,1])t.box(a,2.4,-4.7,.12,2.1,.12,Rt);if(t.box(0,2.4,-4.69,2.15,.12,.1,Rt),t.box(-3.1,.55,-1,1.7,.16,.58,Rt),t.box(-3.1,.27,-1,.85,.53,.35,$),en(t,-1.5,1.55,-2.7),Yt(t,3.8,3.5),Yt(t,3.8,2.4),t.box(0,1.43,4.78,1.65,2.8,.17,Rt),e.kind==="cloth"||e.kind==="bath")t.box(-2.6,1.77,-2.8,.075,2.85,3.1,11971208),t.cyl(.55,1.2,-2.65,.43,.26,.23,10853497,14);else if(["desk","keys","weights"].includes(e.kind)){for(let a=0;a<6;a++)t.box(-.8+a*.27,1.12+a%2*.04,-2.6,.54,.065,.72,a%2?13943190:9136709,0,a*.16);t.cyl(.96,1.23,-2.8,.12,.15,.3,4341297,9)}else if(e.kind==="wheel"||e.kind==="barrels")for(let a=0;a<4;a++)Yt(t,-3.9,-3+a*1.3),t.cyl(.6,1.16,-2.5,.4,.4,.12,jt,16);else for(let a=0;a<9;a++){const o=.22+a%3*.1;t.cyl(-1.25+a*.31,1.1+o/2,-2.55,.105,.17,o,[8413499,10252360,5467746][a%3],9)}if(e.kind==="oven"){t.add(new Ft(1.15,14,9,0,Math.PI*2,0,Math.PI/2),-2.55,1.08,-3.3,9859405),t.box(-2.55,.61,-3.3,2.45,1.2,2.3,jt),t.box(-2.55,.89,-2.14,.95,.61,.09,5849906);for(let a=0;a<4;a++){const o=new kn(.26,1);o.scale(1.19,.71,.9),t.add(o,-.9+a*.63,1.25,-2.5,11633737)}}if(e.kind==="bell"){t.cyl(-2.8,2.23,-2,.2,.65,.75,9797967,14),t.box(-2.8,2.85,-2,2.1,.2,.24,$);for(const a of[-1,1])t.box(-2.8+a*.86,1.36,-2,.2,2.72,.2,$);t.cyl(-1.6,2.1,-2,.03,.03,2.35,9335117,7)}if(e.kind==="jars")for(let a=0;a<3;a++){t.box(3.9,1.3+a*.76,-2,1.4,.12,4.1,$);for(let o=0;o<6;o++)t.cyl(3.73,1.59+a*.76,-3.45+o*.54,.125,.195,.45,[7831126,9926468,7693133][(o+a)%3],10),t.cyl(3.73,1.84+a*.76,-3.45+o*.54,.1,.11,.08,11639918,8)}if(e.kind==="bath"&&(t.cyl(-2.7,.58,1.2,1.08,.88,1.12,9005643,16),t.cyl(-2.7,1.15,1.2,.95,.95,.02,6850430,16),t.box(-1.2,1.2,1.1,.09,2.4,3.6,12825751)),e.kind==="weights"){t.box(0,1.94,-2.6,.1,1.64,.1,je),t.box(0,2.65,-2.6,2.05,.07,.07,je);for(const a of[-1,1])t.beam([a*.94,2.65,-2.6],[a*.94-.29,1.82,-2.6],.027,je),t.beam([a*.94,2.65,-2.6],[a*.94+.29,1.82,-2.6],.027,je),t.cyl(a*.94,1.8,-2.6,.33,.13,.09,je,12)}if(e.kind==="keys")for(let a=0;a<7;a++){const o=new wt(.09,.025,5,10);t.add(o,-1.7+a*.44,2.05,-4.76,je),t.box(-1.7+a*.44,1.88,-4.74,.043,.19,.035,je),t.box(-1.66+a*.44,1.8,-4.74,.1,.04,.034,je)}if(e.id==="weaver"){t.box(-2.6,1.24,-1.6,2.45,.12,2.4,$);for(let a=0;a<20;a++)t.beam([-3.65+a*.11,1.39,-.52],[-3.65+a*.11,2.43,-2.65],.03,a%3?7506567:11770486);t.box(-2.6,2.48,-2.65,2.65,.17,.18,Rt)}if(e.id==="carver"||e.id==="cooper"){for(let a=0;a<6;a++)t.box(-3.3,1.26,-3.55+a*.27,.17,2.7,.13,9005643,.08,a*.09,.24);for(let a=0;a<4;a++)t.box(-.92+a*.36,1.18,-2.7,.075,.09,.65,8225137)}if((e.id==="lodgings"||e.id==="widow"||e.id==="inn")&&(t.box(-3,.5,1.5,1.64,.8,2.93,$),t.box(-3,1,1.5,1.6,.25,2.82,11509375),t.box(-3,1.15,2.45,1.45,.21,.56,12958884),t.box(-3,1.16,.93,1.65,.12,1.67,7759962)),e.id==="mortuary"){t.box(.3,.85,-.2,1.1,.15,2.6,$);const a=new Ft(1,14,9);a.scale(.45,.27,1.15),t.add(a,.3,1,-.2,12630173)}return t}const Kp=Gn;function _s(e){return Jl(e.id)}const Zt=Math.PI/180,vs=(e,t)=>.55*Math.sin(e*.11*Zt*57+t)+.3*Math.sin(e*.27*Zt*57+t*2.3)+.15*Math.sin(e*.61*Zt*57+t*4.1);function pa(e){const[t,n]=e.span??[-180,180],i=e.start??0,a=[],o=[],r=[],s=e.lonSeg+1,l=e.repeat??4;for(let d=0;d<=e.rows;d++){const f=d/e.rows;for(let h=0;h<s;h++){const p=t+(n-t)*h/e.lonSeg,g=e.edge(p),v=i+(g-i)*f,m=e.radius(p,v),u=v*Zt,T=p*Zt;a.push(e.centre.x+Math.sin(u)*Math.sin(T)*m*e.size.x,e.centre.y+Math.cos(u)*m*e.size.y,e.centre.z+Math.sin(u)*Math.cos(T)*m*e.size.z),o.push(h/e.lonSeg*l*((n-t)/360),1-v/g)}}for(let d=0;d<e.rows;d++)for(let f=0;f<e.lonSeg;f++){const h=d*s+f,p=h+s;r.push(h,p,h+1,h+1,p,p+1)}const c=new kt;return c.setAttribute("position",new ht(a,3)),c.setAttribute("uv",new ht(o,2)),c.setIndex(r),c.computeVertexNormals(),c}function $p(e,t,n){const i=n.fine?1:.4;return{edge:r=>{const s=Math.abs(r),l=n.fringe?66:e==="short"||e==="crop"?54:58,c=e==="crop"||n.close?80:n.curly?92:86,d=e==="crop"?104:e==="short"?112:n.long?128:n.close?118:n.curly?114:118,f=n.close?8:n.curly?12:n.long?16:2;let h=s<40?l+(c-l)*di((s-18)/22):s<100?c+f*di((s-60)/40):c+f+(d-c-f)*di((s-100)/60);return h+=i*(s<30?2:5)*vs(r*3.1,t),n.curly&&(h+=i*5*Math.abs(Math.sin(r*6*Zt+t))),h},radius:(r,s)=>{const l=Math.max(0,-Math.cos(r*Zt)),c=Math.abs(Math.sin(r*Zt)),d=1-di((s-20)/70),f=(e==="crop"?1.035:1.05)+.05*d+.075*l*Math.sin(s*Zt)-.025*c*di((s-55)/30)*(1-l);if(!n.curly)return f+.006*vs(r*5+s*3,t);const h=Math.abs(Math.sin(r*7*Zt+t)*Math.sin(s*9*Zt+t*.7));return f+.03+.03*c+.07*h*(.6+.4*di((s-40)/50))+.02*di((s-60)/40)}}}function di(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Zp(e,t){const n=new Ft(1,e,t),i=n.getAttribute("uv");for(let a=0;a<i.count;a++)i.setY(a,.35+.5*i.getY(a));return n}function xs(e,t,n,i,a){const o=[],r=new ii,s=new ze(0,1,0),l=new ec(e,n,t);for(let g=0;g<i;g++){const v=(g+.5)/i,m=l.getPoint(v),u=l.getTangent(v).normalize(),T=a*(1-.45*v),E=l.getLength()/i*.78,M=g%2?1:-1,y=Zp(5,4);y.scale(T*.9,E,T*.75),y.rotateZ(M*.45),r.setFromUnitVectors(s,u),y.applyQuaternion(r);const R=new ze().crossVectors(u,new ze(0,0,1)).normalize();y.translate(m.x+R.x*M*T*.25,m.y+R.y*M*T*.25,m.z),o.push(y)}const c=l.getPoint(1),d=l.getTangent(1).normalize();r.setFromUnitVectors(s,d);const f=new Mt(a*.5,a*.5,a*.5,6,1,!0);f.applyQuaternion(r),f.translate(c.x,c.y,c.z);const h=new Ti(a*.55,a*2.2,6,1,!0);h.rotateX(Math.PI),h.applyQuaternion(r),h.translate(c.x+d.x*a,c.y+d.y*a,c.z+d.z*a);const p=h.getAttribute("uv");for(let g=0;g<p.count;g++)p.setY(g,.1+.6*p.getY(g));return o.push(h),{pieces:o,tie:f}}function jp(e,t,n,i){const a=new wt(t,t*.55,n?5:3,n?11:6),o=a.getAttribute("uv");for(let f=0;f<o.count;f++)o.setXY(f,o.getY(f),.2+.6*o.getX(f));const r=a.getAttribute("position"),s=new ze;for(let f=0;f<r.count;f++){s.fromBufferAttribute(r,f);const h=Math.atan2(s.y,s.x);r.setZ(f,s.z+t*.18*Math.sin(h*2))}a.computeVertexNormals();const l=new Ft(t*.7,n?6:4,3,0,Math.PI*2,0,Math.PI/2),c=l.getAttribute("uv");for(let f=0;f<c.count;f++)c.setY(f,.3+.5*c.getY(f));l.rotateX(Math.PI/2);const d=new Dt().compose(e,new ii().setFromEuler(i),new ze(1,1,1));return a.applyMatrix4(d),l.applyMatrix4(d),[a,l]}function Qp(e,t,n,i,a){const o=[],r=[],s=[],l=a?4:2,c=a?3:1;for(let f=0;f<=c;f++){const h=f/c;for(let p=0;p<=l;p++){const g=p/l,v=n*(62+34*g),m=70+h*i,u=1.07+.03*Math.sin(g*Math.PI)-.02*h,T=m*Zt,E=v*Zt;o.push(e.x+Math.sin(T)*Math.sin(E)*u*t.x,e.y+Math.cos(T)*u*t.y,e.z+Math.sin(T)*Math.cos(E)*u*t.z),r.push(g,.75-.75*h)}}for(let f=0;f<c;f++)for(let h=0;h<l;h++){const p=f*(l+1)+h,g=p+l+1;n>0?s.push(p,g,p+1,p+1,g,g+1):s.push(p,p+1,g,p+1,g+1,g)}const d=new kt;return d.setAttribute("position",new ht(o,3)),d.setAttribute("uv",new ht(r,2)),d.setIndex(s),d.computeVertexNormals(),d}const Ms=new Map,Xn=(e,t,n=1)=>{const i=a=>Math.max(0,Math.min(255,Math.round(a*t)));return`rgba(${i(e>>16&255)},${i(e>>8&255)},${i(e&255)},${n})`};function Jp(e,t,n){const i=e+":"+t+":"+n%5,a=Ms.get(i);if(a)return a;const o=128,r=128,s=document.createElement("canvas");s.width=o,s.height=r;const l=s.getContext("2d");let c=n*9301+49297;const d=()=>(c=(c*9301+49297)%233280)/233280,f=(e>>16&255)>180&&(e>>8&255)>170,h=l.createLinearGradient(0,0,0,r);if(h.addColorStop(0,Xn(e,.7)),h.addColorStop(.2,Xn(e,.92)),h.addColorStop(.7,Xn(e,.9)),h.addColorStop(.84,Xn(e,.78)),h.addColorStop(.86,Xn(e,.78,0)),l.fillStyle=h,l.fillRect(0,0,o,r),l.lineCap="round",t){for(let g=0;g<340;g++){const v=d()*o,m=d()*r*.9,u=2+3.5*d(),T=.7+.5*d();l.strokeStyle=Xn(e,T,.75),l.lineWidth=1+1.2*d(),l.beginPath(),l.arc(v,m,u,d()*6,d()*6+3.6),l.stroke()}for(let g=0;g<o;g+=7)l.fillStyle=Xn(e,.85+.2*d()),l.beginPath(),l.arc(g+3,r*(.84+.06*d()),3.5+2*d(),0,Math.PI*2),l.fill()}else for(let g=0;g<260;g++){const v=d()*o,m=r*(.84+.15*d()),u=.5+.5*Math.sin(v/o*Math.PI*6+n),T=.78+.22*d()+(f?.12:.28)*u*d(),E=(d()-.5)*6;if(l.strokeStyle=Xn(e,T,.55+.35*d()),l.lineWidth=.8+1.4*d(),l.beginPath(),l.moveTo(v,0),l.quadraticCurveTo(v+E,m*.5,v+E*.4,m),l.stroke(),v<4||v>o-4){const M=v<4?o:-o;l.beginPath(),l.moveTo(v+M,0),l.quadraticCurveTo(v+M+E,m*.5,v+M+E*.4,m),l.stroke()}}const p=new ri(s);return p.wrapS=ai,p.wrapT=qs,p.colorSpace=Ln,p.anisotropy=4,Ms.set(i,p),p}function e1(e,t,n,i){const a=[],o=[],r=[],s=i?8:4,l=i?3:1,c=s+1;for(let f=0;f<=l;f++){const h=f/l;for(let p=0;p<c;p++){const g=105+150*p/s,v=g*Zt,m=(n(g)-10)*Zt,u=1.1,T=Math.sin(m)*Math.sin(v)*u*t.x,E=Math.cos(m)*u*t.y,M=Math.sin(m)*Math.cos(v)*u*t.z,y=1+.35*h,R=f===l?.025*Math.sin(g*.9):0;a.push(e.x+T*y,e.y+E-(.27+R)*h,e.z+M*y-.02*h),o.push(p/s*1.7,.55-.5*h)}}for(let f=0;f<l;f++)for(let h=0;h<s;h++){const p=f*c+h,g=p+c;r.push(p,p+1,g,p+1,g+1,g)}const d=new kt;return d.setAttribute("position",new ht(a,3)),d.setAttribute("uv",new ht(o,2)),d.setIndex(r),d.computeVertexNormals(),d}const Et=(e,t,n)=>{const i=(o,r)=>o>>r&255,a=o=>Math.round(i(e,o)*(1-n)+i(t,o)*n);return a(16)<<16|a(8)<<8|a(0)},t1={river:1521728,slate:4354155,tile:11289898,ochre:14915142,flame:16110228},Rn=6181446,{river:ui,slate:Yi,tile:Yn,ochre:Pi,flame:hi}=t1,Pn={river:Et(ui,Rn,.15),ink:Et(ui,Rn,.5),charcoal:Et(ui,3025704,.6),slate:Et(Yi,Rn,.15),sage:Et(Yi,hi,.33),teal:Et(Yi,ui,.45),moss:Et(Et(Yi,Pi,.42),Rn,.35),tile:Et(Yn,Rn,.12),brick:Et(Yn,Rn,.38),madder:Et(Yn,ui,.28),wine:Et(Yn,ui,.52),rust:Et(Yn,Pi,.38),ochre:Et(Pi,Rn,.22),mustard:Et(Pi,Rn,.42),amber:Et(Pi,Yn,.25),flame:Et(hi,Pi,.18),linen:Et(hi,12168600,.48),oat:Et(hi,Yi,.28),peach:Et(hi,Yn,.32),umber:Et(Rn,Yn,.22),dun:Et(Rn,hi,.38),ash:Et(ui,hi,.42),leather:7031346},V=Pn,et=[14857623,14132099,13012331,11893337,15319971,10907470],tt={black:2827553,brown:5126699,chestnut:7226409,blond:13212242,red:11686698,grey:10130827,white:14472907,ashen:8221800},on={brown:4863014,grey:6122094,blue:5205894,green:5991237},nt=e=>({gap:18,eye:1,brow:0,browW:1,lines:.1,freckles:0,beard:"none",cheeks:.25,mouth:1,smile:0,iris:on.brown,round:0,...e}),it=e=>({tall:1,wide:1,stoop:0,...e}),Ss=[it({body:{mass:.3},sex:"f",age:2,skin:et[1],hair:tt.brown,hairStyle:"short",headwear:"coif",hat:V.linen,garment:"dress",main:V.brick,second:V.linen,legs:V.brick,prop:"linen",work:"fold",tall:1.02,face:nt({gap:17,brow:-.35,browW:1.1,lines:.65,cheeks:.15,mouth:.9,smile:-.3,iris:on.grey})}),it({apron:V.dun,body:{mass:.7,belly:.5},sex:"f",age:2,skin:et[1],hair:tt.grey,hairStyle:"braid",headwear:"kerchief",hat:V.charcoal,garment:"dress",main:V.umber,second:V.leather,sleeve:V.linen,rolled:!0,legs:V.umber,dust:!0,prop:"sack",work:"scoop",wide:1.12,face:nt({gap:19,brow:-.1,browW:1.2,lines:.55,cheeks:.35,smile:.2,round:.4,iris:on.grey})}),it({body:{mass:0},sex:"m",age:0,skin:et[0],hair:tt.blond,hairStyle:"curly",headwear:"bare",hat:V.madder,garment:"cloak",main:V.madder,second:V.leather,under:V.umber,cowl:!0,legs:V.ink,prop:"ledger",work:"write",tall:1.04,wide:.94,face:nt({gap:17,brow:.35,lines:.05,beard:"stubble",cheeks:.2,mouth:.9,smile:-.15,iris:on.blue})}),it({skirt:V.teal,body:{mass:1.5,belly:1,bust:.9},sex:"f",age:3,skin:et[4],hair:tt.white,hairStyle:"curly",headwear:"kerchief",hat:V.mustard,garment:"dress",main:V.umber,second:V.linen,apron:V.linen,legs:V.umber,prop:"jug",work:"wipe",tall:.95,wide:1.18,face:nt({gap:19,eye:.85,brow:.2,lines:.6,cheeks:.85,mouth:1.1,smile:.8,round:1})}),it({body:{mass:.1},sex:"m",age:3,skin:et[2],hair:tt.white,hairStyle:"short",headwear:"hood",hat:V.moss,garment:"coat",main:V.moss,second:V.umber,legs:V.umber,prop:"lantern",work:"lamp",tall:.98,wide:.92,stoop:.6,face:nt({gap:18,eye:.9,brow:.25,lines:.95,beard:"full",cheeks:.3,smile:.35,iris:on.grey})}),it({body:{mass:.15},sex:"f",age:0,skin:et[4],hair:tt.red,hairStyle:"curly",headwear:"bare",hat:V.teal,garment:"cloak",main:V.teal,second:V.leather,under:V.oat,short:!0,cowl:!0,legs:V.umber,prop:"satchel",work:"carry",face:nt({gap:18,brow:.1,lines:0,freckles:1,cheeks:.35,smile:.7,iris:on.green})}),it({body:{mass:.25},sex:"f",age:1,skin:et[0],hair:tt.chestnut,hairStyle:"bun",headwear:"cap",hat:V.linen,garment:"dress",main:V.sage,second:V.leather,apron:V.linen,legs:V.sage,prop:"mortar",work:"grind",tall:1.03,wide:.92,face:nt({gap:16,eye:1.05,brow:.05,lines:.15,cheeks:.15,mouth:.85,iris:on.green})}),it({body:{mass:.3},sex:"f",age:1,skin:et[2],hair:tt.brown,hairStyle:"long",headwear:"kerchief",hat:V.peach,garment:"dress",main:V.slate,second:V.leather,apron:V.oat,rolled:!0,legs:V.slate,prop:"bucket",work:"scrub",wide:1.06,face:nt({gap:19,brow:.1,lines:.2,cheeks:.55,smile:.3,round:.3})}),it({body:{mass:1.1,belly:.6,shoulders:1.18},sex:"m",age:2,skin:et[3],hair:tt.brown,hairStyle:"short",headwear:"cap",hat:V.umber,garment:"tunic",main:V.brick,second:V.leather,apron:V.leather,rolled:!0,legs:V.umber,prop:"hoop",work:"hammer",tall:.97,wide:1.18,face:nt({gap:19,brow:-.2,browW:1.4,lines:.5,beard:"moustache",cheeks:.4,mouth:1.1,round:.3})}),it({body:{mass:.4},sex:"f",age:1,skin:et[1],hair:tt.chestnut,hairStyle:"bun",headwear:"kerchief",hat:V.linen,garment:"dress",main:V.amber,second:V.leather,apron:V.linen,rolled:!0,legs:V.amber,dust:!0,prop:"peel",work:"peel",wide:1.08,face:nt({gap:18,brow:.15,lines:.2,cheeks:.6,smile:.4,round:.4})}),it({body:{mass:.05},sex:"f",age:0,skin:et[0],hair:tt.brown,hairStyle:"braid",braidBack:!0,headwear:"kerchief",hat:V.linen,garment:"dress",main:V.river,second:V.leather,apron:V.sage,legs:V.river,prop:"shuttle",work:"weave",tall:.98,wide:.9,face:nt({gap:17,eye:1.1,brow:.2,lines:0,cheeks:.3,mouth:.85,iris:on.blue})}),it({body:{mass:.9,belly:.7},sex:"m",age:2,skin:et[2],hair:tt.brown,hairStyle:"short",headwear:"cap",hat:V.charcoal,garment:"coat",main:V.umber,second:V.leather,legs:V.ink,prop:"loaves",work:"give",tall:1.04,wide:1.06,face:nt({gap:18,brow:-.05,lines:.4,beard:"full",cheeks:.25})}),it({body:{mass:-.25},sex:"m",age:1,skin:et[4],hair:tt.black,hairStyle:"short",headwear:"cap",hat:V.ink,garment:"coat",main:V.charcoal,second:V.ink,legs:V.ink,prop:"board",work:"write",tall:1.05,wide:.86,face:nt({gap:16,eye:.9,brow:.3,lines:.2,cheeks:.1,mouth:.8,smile:.1,iris:on.grey})}),it({body:{mass:.5},sex:"f",age:2,skin:et[3],hair:tt.black,hairStyle:"bun",headwear:"coif",hat:V.oat,garment:"coat",main:V.slate,second:V.ochre,legs:V.ink,prop:"scales",work:"weigh",tall:1.02,face:nt({gap:17,brow:-.25,lines:.4,cheeks:.2,mouth:.9,smile:-.1})}),it({body:{mass:.35},sex:"f",age:2,skin:et[0],hair:tt.ashen,hairStyle:"bun",headwear:"kerchief",hat:V.sage,garment:"cloak",main:V.wine,under:V.teal,second:V.leather,apron:V.oat,legs:V.wine,prop:"tape",work:"sew",tall:.96,wide:.95,face:nt({gap:17,eye:.95,brow:.3,lines:.5,cheeks:.3,smile:.15,iris:on.blue})}),it({body:{mass:.7,shoulders:1.12},sex:"m",age:2,skin:et[3],hair:tt.ashen,hairStyle:"long",headwear:"cap",hat:V.ink,garment:"tunic",main:V.river,second:V.leather,legs:V.umber,rolled:!0,prop:"pole",work:"pole",tall:1.06,wide:1.05,face:nt({gap:19,brow:-.1,browW:1.3,lines:.6,beard:"full",cheeks:.45})}),it({body:{mass:.9,shoulders:1.16,belly:.4},sex:"m",age:1,skin:et[2],hair:tt.chestnut,hairStyle:"crop",headwear:"bare",hat:V.ochre,garment:"tunic",main:V.ochre,second:V.leather,apron:V.leather,rolled:!0,legs:V.umber,prop:"saw",work:"saw",tall:1.03,wide:1.1,face:nt({gap:18,brow:0,browW:1.2,lines:.15,beard:"stubble",cheeks:.3})}),it({body:{mass:.25},sex:"f",age:2,skin:et[1],hair:tt.grey,hairStyle:"short",headwear:"hood",hat:V.river,garment:"cloak",main:V.river,second:V.ochre,under:V.slate,legs:V.ink,prop:"keys",work:"keys",tall:1.04,face:nt({gap:18,brow:-.3,lines:.45,cheeks:.35,smile:-.1,iris:on.grey})}),it({body:{mass:.6,belly:.4},sex:"f",age:3,skin:et[4],hair:tt.white,hairStyle:"bun",headwear:"cap",hat:V.linen,garment:"dress",main:V.madder,second:V.leather,apron:V.oat,legs:V.madder,prop:"broom",work:"sweep",tall:.94,face:nt({gap:17,eye:.85,brow:-.2,lines:.85,cheeks:.4,mouth:.8,smile:-.2})}),it({body:{mass:.15},sex:"m",age:1,skin:et[1],hair:tt.chestnut,hairStyle:"long",headwear:"cap",hat:V.tile,garment:"tunic",main:V.peach,second:V.tile,legs:V.umber,prop:"fiddle",work:"fiddle",wide:.92,face:nt({gap:18,brow:.3,lines:.15,beard:"moustache",cheeks:.35,smile:.5})}),it({body:{mass:.25},sex:"f",age:1,skin:et[2],hair:tt.brown,hairStyle:"curly",headwear:"kerchief",hat:V.tile,garment:"dress",main:V.oat,second:V.leather,apron:V.teal,legs:V.oat,prop:"bolt",work:"show",face:nt({gap:18,eye:1.05,brow:.1,lines:.1,cheeks:.45,smile:.4})}),it({body:{mass:1.2,belly:.9},sex:"m",age:2,skin:et[3],hair:tt.brown,hairStyle:"short",headwear:"cap",hat:V.tile,garment:"coat",main:V.umber,second:V.mustard,legs:V.ink,prop:"whip",work:"whip",wide:1.08,face:nt({gap:19,brow:-.15,lines:.45,beard:"stubble",cheeks:.5})}),it({body:{mass:.35},sex:"f",age:1,skin:et[1],hair:tt.black,hairStyle:"bun",headwear:"kerchief",hat:V.flame,garment:"dress",main:V.rust,second:V.leather,apron:V.flame,legs:V.rust,prop:"candles",work:"dip",tall:.99,face:nt({gap:17,eye:1.05,brow:.05,lines:.15,cheeks:.4,smile:.25})}),it({body:{mass:.25},sex:"m",age:0,skin:et[0],hair:tt.brown,hairStyle:"curly",headwear:"bare",hat:V.sage,garment:"tunic",main:V.sage,second:V.leather,legs:V.umber,prop:"rope",work:"twist",tall:1.05,wide:.95,face:nt({gap:18,brow:.15,lines:0,cheeks:.35,smile:.2,iris:on.blue})}),it({body:{mass:.35},sex:"f",age:2,skin:et[0],hair:tt.chestnut,hairStyle:"bun",headwear:"cap",hat:V.charcoal,garment:"coat",main:V.river,second:V.flame,legs:V.ink,prop:"scroll",work:"write",tall:.98,wide:.95,face:nt({gap:17,brow:.25,lines:.35,cheeks:.25,mouth:.9})}),it({body:{mass:.5},sex:"m",age:2,skin:et[2],hair:tt.black,hairStyle:"short",headwear:"hood",hat:V.charcoal,garment:"tunic",main:V.ink,second:V.leather,legs:V.umber,rolled:!0,prop:"spade",work:"dig",tall:1.07,wide:1.08,face:nt({gap:18,brow:-.25,browW:1.3,lines:.5,beard:"stubble",cheeks:.2,smile:-.2})}),it({body:{mass:.7,belly:.4},sex:"f",age:1,skin:et[3],hair:tt.chestnut,hairStyle:"long",headwear:"kerchief",hat:V.slate,garment:"dress",main:V.oat,second:V.leather,apron:V.ash,rolled:!0,legs:V.oat,prop:"laundry",work:"wring",wide:1.03,face:nt({gap:19,brow:0,lines:.2,cheeks:.55,smile:.3})}),it({body:{mass:-.2},sex:"m",age:0,skin:et[1],hair:tt.red,hairStyle:"short",headwear:"cap",hat:V.rust,garment:"tunic",main:V.mustard,second:V.leather,legs:V.umber,prop:"staves",work:"carry",tall:.88,wide:.88,face:nt({gap:18,eye:1.15,brow:.2,lines:0,freckles:.5,cheeks:.4,smile:.3})}),it({body:{mass:.15},sex:"f",age:0,skin:et[1],hair:tt.chestnut,hairStyle:"braid",headwear:"kerchief",hat:V.amber,garment:"dress",main:V.sage,second:V.leather,apron:V.oat,legs:V.sage,prop:"herbs",work:"scoop",tall:.97,wide:.92,face:nt({gap:18,eye:1.1,brow:.15,lines:0,freckles:.3,cheeks:.45,smile:.35,iris:on.green})}),it({body:{mass:1.1,belly:.8},sex:"m",age:2,skin:et[4],hair:tt.ashen,hairStyle:"short",headwear:"cap",hat:V.charcoal,garment:"coat",main:V.madder,second:V.ochre,legs:V.umber,prop:"staff",work:"tap",tall:1.07,wide:1.04,face:nt({gap:17,brow:-.4,browW:1.2,lines:.45,beard:"moustache",cheeks:.3,smile:-.25})}),it({body:{mass:.6},sex:"f",age:1,skin:et[3],hair:tt.black,hairStyle:"crop",headwear:"bare",hat:V.charcoal,garment:"tunic",main:V.charcoal,second:V.rust,apron:V.leather,rolled:!0,legs:V.umber,prop:"bell",work:"tap",tall:1.01,wide:1.04,face:nt({gap:18,brow:-.05,lines:.15,cheeks:.3,smile:.1})}),it({body:{mass:.05},sex:"m",age:3,skin:et[0],hair:tt.white,hairStyle:"bald",headwear:"bare",hat:V.ash,cowl:!0,garment:"cloak",main:V.ash,second:V.leather,under:V.wine,legs:V.umber,prop:"book",work:"read",tall:.97,wide:.9,stoop:.45,face:nt({gap:17,eye:.85,brow:.35,lines:.9,cheeks:.25,mouth:.9,smile:.15,beard:"full",iris:on.grey})})],so=110,In=10,lo=170,bs=256,Es=192,bn=e=>"#"+e.toString(16).padStart(6,"0");function ot(e,t){const n=i=>Math.max(0,Math.min(255,Math.round(t>0?i+(255-i)*t:i*(1+t))));return n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)}function gt(e,t){return"rgba("+(e>>16&255)+","+(e>>8&255)+","+(e&255)+","+t.toFixed(3)+")"}function Ni(e,t,n){const i=a=>Math.round((e>>a&255)*(1-n)+(t>>a&255)*n);return i(16)<<16|i(8)<<8|i(0)}function n1(e,t,n,i,a){const o=e.canvas.width,r=e.canvas.height,s=o/(2*so),l=r/(lo-In),c=te=>(.5+te/(2*so))*o,d=te=>(te-In)/(lo-In)*r,f=t.face,h={...f,gap:f.gap+5},p=t.skin,g=t.age/3;let v=977+n*7919;const m=()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296),u=(te,me,D,C,I,J=0)=>{e.fillStyle=I,e.beginPath(),e.ellipse(c(te),d(me),D*s,C*l,J,0,Math.PI*2),e.fill()},T=(te,me,D,C,I,J=1)=>{e.save(),e.translate(c(te),d(me)),e.scale(1,J);const fe=e.createRadialGradient(0,0,0,0,0,D*s);fe.addColorStop(0,gt(C,I)),fe.addColorStop(1,gt(C,0)),e.fillStyle=fe,e.fillRect(-D*s,-D*s,2*D*s,2*D*s),e.restore()},E=(te,me,D,C=!0)=>{if(e.strokeStyle=me,e.lineWidth=D*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(c(te[0][0]),d(te[0][1])),C&&te.length===3)e.quadraticCurveTo(c(te[1][0]),d(te[1][1]),c(te[2][0]),d(te[2][1]));else for(const I of te.slice(1))e.lineTo(c(I[0]),d(I[1]));e.stroke()};e.fillStyle=bn(p),e.fillRect(0,0,o,r);const M=e.createLinearGradient(0,0,o,0);M.addColorStop(0,gt(ot(p,-.35),.8)),M.addColorStop(.28,gt(ot(p,-.08),.25)),M.addColorStop(.5,gt(ot(p,.06),.18)),M.addColorStop(.72,gt(ot(p,-.1),.3)),M.addColorStop(1,gt(ot(p,-.38),.85)),e.fillStyle=M,e.fillRect(0,0,o,r);const y=e.createLinearGradient(0,d(132),0,d(170));y.addColorStop(0,gt(ot(p,-.2),0)),y.addColorStop(.55,gt(ot(p,-.25),.55)),y.addColorStop(1,gt(ot(p,-.35),.9)),e.fillStyle=y,e.fillRect(0,d(132),o,r-d(132)),T(0,70,30,ot(p,.14),.35,.8);for(let te=0;te<90;te++){const me=(m()-.5)*200,D=30+m()*130;T(me,D,4+m()*9,m()>.5?ot(p,.12):Ni(p,11557450,.4),.08+m()*.06)}const R=Ni(p,12603466,.55);for(const te of[-1,1])T(te*30,114,13+h.round*4,R,.18+h.cheeks*.45,.85),h.round>.2&&T(te*30,104,9,ot(p,.12),.25*h.round);T(0,110.5,6,ot(p,-.25),.3,.5),E([[5,92],[6.5,101],[5.5,107]],gt(ot(p,-.28),.22),2.6),E([[-1,92],[-1.5,100],[0,105]],gt(ot(p,.2),.3),2.2),u(-3,109.2,1.6,.9,gt(ot(p,-.45),.45)),u(3,109.2,1.6,.9,gt(ot(p,-.45),.5)),T(0,133,7,ot(p,-.25),.3,.6),T(0,140,9,ot(p,.1),.25,.7);for(const te of[-1,1])T(te*h.gap,89,15*h.eye,ot(p,-.25),.4+g*.15,.7);const N=t.hair,X=bn(ot(N,-.3)),S=["hood","coif","kerchief"].includes(t.headwear);if(t.headwear==="hood"||t.headwear==="coif")for(const te of[-1,1])T(te*60,66,14,ot(p,-.2),.35);else if(t.hairStyle==="bald"){e.fillStyle=gt(ot(p,-.12),.5),e.fillRect(0,0,o,d(40));for(const te of[-1,1])e.fillStyle=X,e.beginPath(),e.moveTo(c(te*110),d(70)),e.quadraticCurveTo(c(te*82),d(72),c(te*74),d(88)),e.quadraticCurveTo(c(te*72),d(100),c(te*80),d(112)),e.lineTo(c(te*110),d(120)),e.fill()}else{const te=t.hairStyle==="crop"?52:S?62:50,me=t.hairStyle==="curly"?6:2;e.fillStyle=X,e.beginPath(),e.moveTo(0,0),e.lineTo(0,d(130)),e.lineTo(c(-92),d(124)),e.quadraticCurveTo(c(-78),d(100),c(-74),d(80)),e.quadraticCurveTo(c(-58),d(te+10),c(-30),d(te+me)),e.quadraticCurveTo(c(0),d(te-4),c(30),d(te+me)),e.quadraticCurveTo(c(58),d(te+10),c(74),d(80)),e.quadraticCurveTo(c(78),d(100),c(92),d(124)),e.lineTo(o,d(130)),e.lineTo(o,0),e.fill();for(let D=0;D<70;D++){const C=(m()-.5)*220,I=In+m()*(te-In+4);E([[C,I],[C+(m()-.5)*10,I+6+m()*8]],gt(m()>.5?ot(N,.25):ot(N,-.3),.5),.9,!1)}if(t.hairStyle==="curly")for(let D=0;D<16;D++){const C=(m()-.5)*120;u(C,te+3+m()*5,4+m()*3,3.5,X)}}for(const te of[-1,1])T(te*84,98,8,ot(p,-.3),.3);const L=gt(ot(p,-.42),.18+h.lines*.35);if(h.lines>.3)for(let te=0;te<3;te++)E([[-18,68+te*4],[0,66.5+te*4-h.brow*2],[18,68+te*4]],L,.7);for(const te of[-1,1])if(E([[te*11,106],[te*19,116],[te*(16+h.mouth*4),128]],gt(ot(p,-.35),.12+h.lines*.3+h.smile*.08),1.1),h.lines>.25){for(let me=-1;me<=1;me++)E([[te*(h.gap+11),90+me*2.5],[te*(h.gap+17),89+me*4]],L,.55,!1);E([[te*(h.gap-7),97],[te*h.gap,100],[te*(h.gap+7),97]],L,.6)}for(let te=0;te<h.freckles*70;te++){const me=(m()-.5)*70,D=95+m()*22-Math.abs(me)*.05;u(me,D,.55+m()*.5,.5,gt(9062954,.4+m()*.3))}const O=t.hair;if(h.beard==="stubble"||h.beard==="full"){const te=h.beard==="full"?260:220;for(let me=0;me<te;me++){const D=(m()-.5)*140,C=112+m()*52;Math.abs(D)>70-(C-112)*.2||Math.abs(D)<11&&C>117&&C<128||u(D,C,h.beard==="full"?2.4:1.3,h.beard==="full"?3:1.4,gt(O,h.beard==="full"?.55:.2))}}(h.beard==="full"||h.beard==="moustache")&&(e.fillStyle=gt(O,.92),e.beginPath(),e.moveTo(c(0),d(113)),e.quadraticCurveTo(c(-10),d(112),c(-14*h.mouth),d(124)),e.quadraticCurveTo(c(-8),d(118),c(0),d(118.5)),e.quadraticCurveTo(c(8),d(118),c(14*h.mouth),d(124)),e.quadraticCurveTo(c(10),d(112),c(0),d(113)),e.fill());const K=14*h.mouth,W=121.5,z=Ni(p,10107956,.45),k=3808538,Z=h.smile*2.2;if(a===0)e.fillStyle=gt(z,.75),e.beginPath(),e.moveTo(c(-K),d(W-Z)),e.quadraticCurveTo(c(0),d(W-2.2),c(K),d(W-Z)),e.quadraticCurveTo(c(0),d(W+3.6+Z*.3),c(-K),d(W-Z)),e.fill(),E([[-K,W-Z],[0,W+.6+Z*.6],[K,W-Z]],gt(k,.75),.9);else{const te=a===1?2.6:5,me=a===1?K*.9:K*.62;u(0,W+te*.3,me+1.2,te+1.4,gt(z,.8)),u(0,W+te*.3,me,te,bn(k)),a===1&&u(0,W-te*.35,me*.7,te*.35,"#d9cbbb")}T(0,W+5,4,ot(z,.1),.3,.6);const H=ot(p,-.12),ue=bn(Ni(t.hair,2365974,.6)),ce=10*h.eye*(1-g*.1),ve=4.1*h.eye*(1-g*.12);for(const te of[-1,1]){const me=te*h.gap,D=90;if(i===2){u(me,D,ce+.6,ve+.6,bn(H)),E([[me-ce,D],[me,D+ve*.75],[me+ce,D]],ue,1.5);continue}e.save(),e.beginPath(),e.moveTo(c(me-ce),d(D)),e.quadraticCurveTo(c(me),d(D-ve*1.6),c(me+ce),d(D)),e.quadraticCurveTo(c(me),d(D+ve*1.3),c(me-ce),d(D)),e.closePath(),e.fillStyle="#e9e0d2",e.fill(),e.clip(),u(me+te*.4,D+.2,ve*1,ve*1.1,bn(h.iris)),u(me+te*.4,D+.2,ve*.48,ve*.52,"#1a1412"),u(me+te*.4-.8,D-.9,.7,.7,"rgba(255,250,240,.85)"),i===1&&u(me,D-ve*1.1,ce+1,ve*1.4,bn(H)),e.fillStyle="rgba(40,25,20,.25)",e.fillRect(c(me-ce),d(D-ve*2),ce*2*s,ve*1.4*l),e.restore();const C=i===1?D-ve*.2:D-ve*1.6;E([[me-ce-.5,D+.3],[me,C],[me+ce+.5,D-.2]],ue,1.8),E([[me-ce*.8,D-ve*1.2],[me,D-ve*2.3],[me+ce*.9,D-ve*1.3]],gt(ot(p,-.4),.35),.6)}const qe=bn(Ni(t.hair,2760728,t.hair>11534336?.45:.2));for(const te of[-1,1]){const me=te*(h.gap-10.5),D=te*(h.gap+12),C=79;E([[me,C-h.brow*3],[te*(h.gap+1),C-2.6+h.brow*.5],[D,C+.6+h.brow*1.5]],qe,3.2*h.browW)}}const wo={EYE_Y:.36,MOUTH_Y:.7,EYE_X:.173},ma=new Map,qi=new Map;function i1(e,t){if(typeof Image>"u")return null;const n=ma.get(e);if(n!==void 0)return n;const i=qi.get(e);if(i)return i.push(t),null;qi.set(e,[t]);const a=new Image;return a.onload=()=>{ma.set(e,a);for(const o of qi.get(e)??[])o();qi.delete(e)},a.onerror=()=>{ma.set(e,null),qi.delete(e)},a.src="/art/faces/face-"+e+".webp",null}const ws=new Map,Ts=new Map,As=new Map;function o1(e,t,n,i,a,o){const r=e.canvas.width,s=e.canvas.height,l=z=>(.5+z/(2*so))*r,c=z=>(z-In)/(lo-In)*s,d=(121.5-90)/(wo.MOUTH_Y-wo.EYE_Y),f=90-wo.EYE_Y*d,h=f+d,p=(t.face.gap+5)/(2*wo.EYE_X),g=l(-p),v=l(p)-g,m=c(f),u=c(h)-m,T=i+":"+r;let E=ws.get(T);if(!E){E=document.createElement("canvas"),E.width=Math.ceil(v),E.height=Math.ceil(u);const z=E.getContext("2d");z.drawImage(n,0,0,E.width,E.height),z.globalCompositeOperation="destination-in";const k=z.createLinearGradient(0,0,E.width,0);k.addColorStop(0,"rgba(0,0,0,0)"),k.addColorStop(.12,"rgba(0,0,0,1)"),k.addColorStop(.88,"rgba(0,0,0,1)"),k.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=k,z.fillRect(0,0,E.width,E.height);const Z=z.createLinearGradient(0,0,0,E.height);Z.addColorStop(.86,"rgba(0,0,0,1)"),Z.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=Z,z.fillRect(0,0,E.width,E.height),ws.set(T,E);const H=document.createElement("canvas");H.width=H.height=1;const ue=H.getContext("2d");ue.drawImage(n,0,0,n.width,n.height*.04,0,0,1,1);const[ce,ve,qe]=ue.getImageData(0,0,1,1).data;Ts.set(i,`rgb(${ce},${ve},${qe})`),ue.clearRect(0,0,1,1),ue.drawImage(n,n.width*.06,n.height*.45,n.width*.08,n.height*.2,0,0,1,1);const[te,me,D]=ue.getImageData(0,0,1,1).data;As.set(i,[te,me,D])}const M=As.get(i);if(M){const z=g+v/2,k=m+u*.55,Z=v*.85,H=u*.75;e.save(),e.translate(z,k),e.scale(1,H/Z);const ue=e.createRadialGradient(0,0,0,0,0,Z),ce=M.join(",");ue.addColorStop(0,`rgba(${ce},1)`),ue.addColorStop(.62,`rgba(${ce},0.95)`),ue.addColorStop(1,`rgba(${ce},0)`),e.fillStyle=ue,e.fillRect(-Z,-Z,2*Z,2*Z),e.restore()}const y=["bare","cap","hat"].includes(t.headwear)&&t.hairStyle!=="bald",R=bn(ot(t.hair,-.12)),N=y?R:Ts.get(i);if(N&&m>0&&(e.fillStyle=N,e.fillRect(g+v*.06,0,v*.88,m+1)),e.drawImage(E,g,m,v,u),y){const z=e.createLinearGradient(0,m,0,m+u*.13);z.addColorStop(0,R),z.addColorStop(1,R+"00"),e.fillStyle=z,e.fillRect(g+v*.06,m,v*.88,u*.13)}const X=r/(2*so),S=s/(lo-In),b=bn(ot(t.skin,-.1)),L=bn(Ni(t.hair,2365974,.6)),O=t.face.gap+5,K=10*t.face.eye,W=4.4*t.face.eye;if(a)for(const z of[-1,1]){const k=z*O,Z=a===2?1:.55;e.fillStyle=b,e.beginPath(),e.ellipse(l(k),c(90-W*(1-Z)),(K+1)*X,W*Z*1.3*S,0,0,Math.PI*2),e.fill(),e.strokeStyle=L,e.lineWidth=1.5*X,e.beginPath(),e.moveTo(l(k-K),c(90+(a===2?0:-W*.3))),e.quadraticCurveTo(l(k),c(90+W*(a===2?.7:.1)),l(k+K),c(90+(a===2?0:-W*.3))),e.stroke()}if(o){const z=o===1?2.4:4.6,k=14*t.face.mouth*(o===1?.8:.55);e.fillStyle="#3a1d1a",e.beginPath(),e.ellipse(l(0),c(121.5+z*.35),k*X,z*S,0,0,Math.PI*2),e.fill()}}function dn(e,t,n={}){const i=n.round??2,a=n.phiStart??0,o=n.phiLen??Math.PI*2,r=o>=Math.PI*2-1e-6,s=r?t:t+1,l=[],c=[],d=2/i;e.forEach(([p,g,v,m,u],T)=>{const E=e.length>1?T/(e.length-1):0;for(let M=0;M<s;M++){const y=a+o*M/t,R=Math.sin(y),N=Math.cos(y),X=n.wobble?n.wobble(y,E):1;l.push(p+Math.sign(R)*Math.abs(R)**d*m*X,g,v+Math.sign(N)*Math.abs(N)**d*u*X)}});for(let p=0;p<e.length-1;p++)for(let g=0;g<t;g++){const v=p*s+g,m=p*s+(g+1)%s,u=(p+1)*s+g,T=(p+1)*s+(g+1)%s;c.push(v,u,m,m,u,T)}const f=(p,g)=>{const[v,m,u]=e[p],T=l.length/3;l.push(v,m,u);for(let E=0;E<t;E++){const M=p*s+E,y=p*s+(E+1)%s;g?c.push(T,y,M):c.push(T,M,y)}};n.capTop&&f(0,e[0][1]<e[e.length-1][1]),n.capBottom&&f(e.length-1,e[0][1]>e[e.length-1][1]);const h=new kt;if(h.setAttribute("position",new ht(l,3)),h.setIndex(c),e.length>1&&e[0][1]<e[1][1]){const p=h.index.array;for(let g=0;g<p.length;g+=3)[p[g+1],p[g+2]]=[p[g+2],p[g+1]]}return h.computeVertexNormals(),h}const zi=1.1;function $o(e){const t=e.sex==="f",n=e.body?.mass??(e.wide-1)*3.5+.3,i=e.age>=2?.15*(e.age-1):0;return{mass:n,belly:e.body?.belly??Math.max(0,n*.6+i),bust:e.body?.bust??(t?.5+Math.max(0,n)*.3:0),shoulders:e.body?.shoulders??(t?.9:1.04)*(1+n*.06),hips:e.body?.hips??(t?1.08:.96)*(1+n*.08)}}function Zo(e){const t=$o(e);return{sx:(.168*t.shoulders+.02*t.mass)*zi,lx:(.082*t.hips+.012*t.mass)*zi,shoulderY:1.4,elbowY:1.105,wristY:.86,hipY:.93,kneeY:.5,ankleY:.085}}function Ji(e,t=0){const n=$o(e),i=e.sex==="f",a=zi*(1+.22*n.mass),o=zi*(1+.32*n.mass),r=.168*n.hips*a,s=(i?.128:.142)*a*(1+.12*n.belly),l=(i?.152:.165)*n.shoulders*a,c=.175*n.shoulders*a,d=n.belly*.085,f=n.bust*.03;return[[.9,r*.97,.112*o,-.005],[.97,r,.112*o,0],[1.04,s,.098*o+d*.7,d*.4],[1.12,s*1.04+d*.2,.1*o+d,d*.6],[1.2,l*.97,.106*o+d*.5+f*.6,d*.25+f*.5],[1.27,l,.112*o+f,f*.9],[1.335,c,.104*o,0],[1.375,c*.93,.094*o,-.006],[1.405,c*.78,.082*o,-.01],[1.43,c*.56,.07*o,-.012],[1.452,.078,.058,-.008],[1.465,.055,.05,-.004]].map(([p,g,v,m])=>[0,p,m,g+t,v+t])}function Rs(e,t,n=0,i=0){const a=$o(e),o=Zo(e),r=zi*(1+.24*a.mass),s=t*o.sx;return[[s-t*.006,o.shoulderY-.035,-.004,.05,.052],[s+t*.004,o.shoulderY-.06,0,.05,.052],[s+t*.006,1.24,.004,.046,.047],[s+t*.006,o.elbowY+.02,.006,.039,.04],[s+t*.004,o.elbowY-.03,.01,.038,.039],[s+t*.002,.99,.014,.036,.034],[s,o.wristY+.015,.018,.027+i,.023+i]].map(([c,d,f,h,p])=>[c,d,f,h*r+n,p*r+n])}function a1(e,t,n=0){const i=$o(e),a=Zo(e),o=zi*(1+.26*i.mass),r=t*a.lx;return[[r+t*.004,a.hipY+.02,0,.082,.086],[r,.8,.004,.074,.076],[r-t*.002,.62,.008,.06,.062],[r-t*.004,a.kneeY+.02,.012,.049,.052],[r-t*.004,.4,.006,.052,.058],[r-t*.003,.28,0,.043,.046],[r-t*.002,.16,-.004,.034,.036],[r,a.ankleY+.03,-.004,.032,.034]].map(([l,c,d,f,h])=>[l,c,d,f*o+n,h*o+n])}const Mn=0,Ge=1,Qe=2,Go=3,co=4,zo=5,fo=6,zn=7,vi=8,Hn=9,Mi=10,U=(e,t,n)=>new ze(e,t,n),Zn=e=>Math.max(0,Math.min(1,e)),Vn=e=>{const t=Zn(e);return t*t*(3-2*t)},En=.126,Ct=1.63,ys=1.455,Xt=U(.86,1.13,.96),Nt=e=>()=>[[e],[1]],Bi=(e,t,n,i)=>a=>{const o=Vn((a.y-n)/(i-n));return[[e,t],[1-o,o]]};class Cs{constructor(t,n=!1){this.dust=n,this.seed=t}pos=[];uvs=[];nor=[];col=[];idx=[];si=[];sw=[];seed;hair;rnd(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}add(t,n,i,a={}){a.m&&t.applyMatrix4(a.m);const o=a.uv?t.getAttribute("uv"):void 0,r=t.getAttribute("position"),s=t.getAttribute("normal"),l=this.pos.length/3,c=new He(n),d=new ze;for(let f=0;f<r.count;f++){d.fromBufferAttribute(r,f),this.pos.push(d.x,d.y,d.z),o?this.uvs.push(o.getX(f),o.getY(f)):this.uvs.push(Math.atan2(d.x,d.z)*.32,d.y*1.25),this.nor.push(s.getX(f),s.getY(f),s.getZ(f));const h=Zn((d.y-.05)/1.45),p=(a.flat??.7+.36*h)*(1+.03*Math.sin(d.x*41+d.y*23+d.z*37)),g=a.folds?1-a.folds*(.5+.5*Math.cos(Math.atan2(d.x,d.z)*7+.6+d.y*2)):1,v=a.flat===void 0?h-.5:0;let m=c.r*p*g*(1+.07*v),u=c.g*p*g,T=c.b*p*g*(1-.09*v);(a.dust??this.dust)&&this.rnd()<.12&&(m=m*.8+.16,u=u*.8+.15,T=T*.8+.13),this.col.push(m,u,T);const[E,M]=i(d),y=M.map((N,X)=>[N,E[X]]).sort((N,X)=>X[0]-N[0]).slice(0,4),R=y.reduce((N,X)=>N+X[0],0)||1;for(let N=0;N<4;N++)this.si.push(y[N]?.[1]??0),this.sw.push((y[N]?.[0]??0)/R)}if(t.index)for(const f of t.index.array)this.idx.push(l+f);else for(let f=0;f<r.count;f++)this.idx.push(l+f);t.dispose()}build(){const t=new kt;return t.setAttribute("position",new ht(this.pos,3)),t.setAttribute("normal",new ht(this.nor,3)),t.setAttribute("uv",new ht(this.uvs,2)),t.setAttribute("color",new ht(this.col,3)),t.setAttribute("skinIndex",new a0(this.si,4)),t.setAttribute("skinWeight",new ht(this.sw,4)),t.setIndex(this.idx),t}get triangles(){return this.idx.length/3}}function At(e,t,n,i,a){const o=e.distanceTo(t),r=new Mt(i,n,o,a,1,!0),s=t.clone().sub(e).normalize(),l=new ii().setFromUnitVectors(U(0,1,0),s);return r.applyMatrix4(new Dt().compose(e.clone().add(t).multiplyScalar(.5),l,U(1,1,1))),r}function Lt(e,t,n=8,i=6,a){const o=new Ft(1,n,i);return o.applyMatrix4(new Dt().compose(e,new ii().setFromEuler(a??new Ve),t)),o}function lt(e,t,n){const i=new oo(t.x,t.y,t.z);return i.applyMatrix4(new Dt().compose(e,new ii().setFromEuler(n??new Ve),U(1,1,1))),i}function an(e,t,n=1,i=1,a=0,o=Math.PI*2){const r=new oc(e.map(([s,l])=>new Qt(s,l)),t,a,o);return r.scale(n,1,i),r}function rn(e,t,n,i,a=12,o=Math.PI*2,r=U(1,1,1)){const s=new wt(t,n,4,a,o);return s.applyMatrix4(new Dt().compose(e,new ii().setFromEuler(i),r)),s}function Ps(e,t){const n=t?[-180,-120,-78,-50,-32,-19,-8,0,8,19,32,50,78,120,180]:[-180,-120,-70,-35,-12,0,12,35,70,120,180],i=t?[0,24,46,64,78,89,99,107,115,123,133,146,162,180]:[0,30,60,85,105,125,150,180],a=e.face,o=[],r=[],s=[],l=(f,h)=>Math.exp(-((f/h)**2));for(const f of i)for(const h of n){const p=f*Math.PI/180,g=h*Math.PI/180,v=Math.abs(h);let m=1+.11*l(h,6)*l(f-104,7)+.045*l(h,6)*l(f-94,9)+.04*l(f-80,7)*l(h,38)-.03*l(v-a.gap-3,9)*l(f-90,7)+a.round*.06*l(v-32,15)*l(f-112,13)+.06*l(h,15)*l(f-150,11);const u=1-(.17-a.round*.07)*Vn((f-100)/60)*l(h,90),T=Math.cos(g)<0?1+.07*-Math.cos(g)*Math.sin(p):1;o.push(Math.sin(p)*Math.sin(g)*m*En*Xt.x*u,Math.cos(p)*m*En*Xt.y+Ct,Math.sin(p)*Math.cos(g)*m*En*Xt.z*T),r.push(Zn(.5+h/(2*so)),Zn(1-(f-In)/(lo-In)))}const c=n.length;for(let f=0;f<i.length-1;f++)for(let h=0;h<c-1;h++){const p=f*c+h;f>0&&s.push(p,p+c,p+1),f<i.length-2&&s.push(p+1,p+c,p+c+1)}const d=new kt;return d.setAttribute("position",new ht(o,3)),d.setAttribute("uv",new ht(r,2)),d.setIndex(s),d.computeVertexNormals(),d}const Ho={front:[-.2,-1.3,.04,.5],pole:[-.12,-1.15,.12,.12],down:[.02,-.12,.12,0],tuck:[-.1,-.9,.05,.35],lamp:[-.35,-.55,.1,0],hip:[.05,-1.55,.45,0],raise:[-.65,-.95,.05,.2],cradle:[-.22,-1.25,.02,.55]},T0={linen:["front","cradle"],ledger:["front","cradle"],jug:[void 0,"down"],lantern:[void 0,"lamp"],mortar:["front","front"],bucket:[void 0,"down"],hoop:["down","down"],peel:[void 0,"pole"],shuttle:[void 0,"front"],loaves:["front","cradle"],board:["front","front"],scales:[void 0,"raise"],tape:["front","cradle"],pole:[void 0,"pole"],saw:[void 0,"down"],keys:[void 0,"tuck"],broom:[void 0,"pole"],fiddle:["down","down"],bolt:["tuck"],whip:[void 0,"pole"],candles:[void 0,"down"],scroll:[void 0,"front"],spade:[void 0,"pole"],laundry:["hip"],herbs:["front","cradle"],staff:[void 0,"pole"],bell:["down","down"],book:["front","pole"]},On=8017462,Ki=5192232,pi=4868938,Kn=11569733,Is=4141609,r1=10849118,ga=15129803;function Us(e,t,n){const i=new Cs(t*131+(n?7:3),!1);i.hair=new Cs(t*17+5,!1);const a=Ji(e,.008)[5][3]/.19,o=n?10:7,r=n?7:5,s=Zo(e),l=s.sx,c=e.sex==="f",d=e.garment,f=d==="cloak"?e.under??e.main:e.main,h=e.sleeve??f,p=.98,g=d==="coat"?.3:d==="tunic"?.6:d==="dress"||d==="cloak"&&c&&!e.short?.12:.6,v=g<.2,m=v?.3:d==="coat"?.27:.215,u=O=>{const K=Vn((O.y-.98)/.16),W=Math.abs(O.x),z=Vn((W-.1)/.07)*Vn((O.y-1.27)/.1)*.45;return[[Mn,Ge,O.x>0?Go:zo],[(1-K)*(1-z),K*(1-z),z]]};i.add(dn(Ji(e,.008),n?12:8,{round:2.3,capTop:!0}),f,u);const T=O=>{const K=Zn((p-O.y)/(p-g)),W=Zn(.5+O.x/.4),z=Zn(.5+O.z/.3),k=K*(v?.45+.55*z:.85),Z=v?Zn((K-.5)/.4)*(.25+.75*z):0,H=k*(1-Z);return[[Mn,zn,Hn,vi,Mi],[1-k,H*W,H*(1-W),k*Z*W,k*Z*(1-W)]]},E=Ji(e,.008),M=E[1][3],y=E[1][4],R=(v?.12:d==="coat"?.06:.045)*(1+.25*Math.max(0,e.body?.mass??0)),N=[];for(let O=0;O<=5;O++){const K=O/5,W=p+.02+(g-p-.02)*K,z=K**1.35;N.push([0,W,.006*K,M+.004+R*z,y+.006+R*.8*z])}const X=(O,K)=>1+K*(.055*Math.sin(O*9+.6)+.025*Math.sin(O*4+1.3)),S=d==="dress"?e.skirt??f:f;if(i.add(dn(N,n?16:10,{round:2.1,wobble:X}),S,T,{folds:.12}),n){const[,O,K,W,z]=N[5];i.add(dn([[0,O+.001,K,W*.99,z*.99],[0,O+.05,K,W*.75,z*.75]],20,{wobble:k=>X(k,1)}),S,T,{flat:.5})}if(i.add(rn(U(0,p+.015,0),.155,.013,new Ve(Math.PI/2,0,0),o),e.garment==="dress"?e.second:Pn.leather,Nt(Mn),{m:new Dt().makeScale((M+.004)/.155,1,(y+.006)/.155)}),d==="coat"&&(i.add(an([[.17,1.38],[.193,1.25],[.174,1.02],[.18,.9],[m*.83,.62],[m+.004,g]],2,a*1.03,.73,-.12,.24),e.second,T),i.add(rn(U(0,1.43,-.005),.12,.035,new Ve(Math.PI/2+.25,0,0),o),e.second,Nt(Ge),{m:new Dt().makeScale(a,1,.8)})),e.apron!==void 0){const O=d==="dress"?.2:.5,K=d==="dress"?1.27:1.33,W={phiStart:-.78,phiLen:1.56},z=N.filter(([,Z])=>Z>=O-.001).map(([Z,H,ue,ce,ve])=>[Z,H,ue,ce+.01,ve+.012]);if(z[z.length-1][1]>O+.01){const[Z,,H,ue,ce]=N.find(([,ve])=>ve<O)??N[5];z.push([Z,O,H,ue+.01,ce+.012])}i.add(dn(z,n?8:4,{...W,wobble:(Z,H)=>X(Z,H*.6)}),e.apron,T,{folds:.08});const k=Ji(e,.016).filter(([,Z])=>Z>=.98&&Z<=K+.001);if(i.add(dn(k,n?6:3,{phiStart:-.62,phiLen:1.24}),e.apron,u),n)for(const Z of[-1,1])i.add(At(U(Z*.075,K,.1),U(Z*.06,1.45,.02),.008,.008,3),e.apron,Nt(Ge))}d==="cloak"&&(i.add(an([[.2,1.42],[.235,1.3],[.27,1],[.3,.62]],n?10:6,a,.85,Math.PI*.55,Math.PI*.9),e.main,Bi(Mn,Ge,.75,1.15),{folds:.22}),e.cowl?i.add(an([[.075,1.48],[.13,1.515],[.2,1.49],[.245,1.42],[.26,1.33],[.235,1.25],[.18,1.23]],n?14:8,a,.85),e.main,Nt(Ge)):i.add(an([[.08,1.48],[.2,1.42],[.25,1.3],[.27,1.16]],n?14:8,a,.82),e.main,Nt(Ge)),n&&i.add(Lt(U(0,1.42,.16),U(.025,.025,.012)),Kn,Nt(Ge))),i.add(dn([[0,1.43,-.006,.056,.052],[0,1.5,0,.05,.048],[0,1.565,.006,.047,.046]],r+1),e.skin,Bi(Ge,Qe,1.43,1.5));const b=n?7:5,L=n?6:4;for(const O of[1,-1]){const K=O>0?Go:zo,W=O>0?co:fo,z=ue=>{const ce=Vn((s.elbowY+.035-ue.y)/.07),ve=Vn((ue.y-(s.shoulderY-.03))/.06)*.35;return[[Ge,K,W],[ve,(1-ce)*(1-ve),ce*(1-ve)]]},k=Rs(e,O,.012,e.rolled?0:.006),Z=e.rolled?e.skin:h;i.add(Lt(U(O*(s.sx-.006),s.shoulderY-.035,-.004),U(.062,.06,.064),6,4),h,z),i.add(dn(k.slice(0,5),b,{round:2.1}),h,z),i.add(dn(e.rolled?Rs(e,O,0).slice(4):k.slice(4),b,{round:2.1,capBottom:!0}),Z,z);const H=k[6][0];e.rolled?i.add(rn(U(H,1.07,.01),.048,.015,new Ve(Math.PI/2,0,0),r),h,Nt(W)):n&&d==="coat"&&i.add(dn([[H,.97,.016,.048,.046],[H,s.wristY+.02,.018,.05,.048]],b),e.second,Nt(W)),i.add(Lt(U(H-O*.004,s.wristY-.062,.022),U(.022,.06,.04),L,5),e.skin,Nt(W)),n&&i.add(Lt(U(H-O*.012,s.wristY-.04,.05),U(.012,.03,.013),5,3,new Ve(.4,0,O*.3)),e.skin,Nt(W))}for(const O of[1,-1]){const K=O>0?zn:Hn,W=O>0?vi:Mi,z=O*s.lx,k=Z=>{const H=Vn((s.kneeY+.04-Z.y)/.08);return[[K,W],[1-H,H]]};i.add(dn(a1(e,O,.006),v?5:r,{round:2.1}),e.legs,k),i.add(dn([[z,.22,-.004,.045,.047],[z,.12,-.004,.042,.045],[z,.05,0,.045,.05]],v?6:r+1,{capTop:!1}),Is,Nt(W),{flat:.82}),i.add(Lt(U(z,.045,.05),U(.05,.048,.125),L+2,5),Is,Nt(W),{flat:.8})}return s1(i,e,n,t),l1(i,e,n,l),i}function Ds(e,t,n,i){const a=Ji(e,n).filter(([,o])=>o<=1.43&&o>=t-.001).reverse();return[[0,1.545,.01,i*.82,i*.86],[0,1.49,0,i,i*1.02],[0,1.455,-.005,a[0][3]*.82,a[0][4]*1.05],...a]}function Ns(e,t,n,i){const a=i?12:9,o=i?8:5,r=[],s=[];for(let c=0;c<=o;c++)for(let d=0;d<=a;d++){const f=-180+360*d/a,h=n*c/o,p=h*Math.PI/180,g=f*Math.PI/180;r.push(Math.sin(p)*Math.sin(g)*En*e.x,Math.cos(p)*En*e.y+Ct,Math.sin(p)*Math.cos(g)*En*e.z)}for(let c=0;c<o;c++)for(let d=0;d<a;d++){const f=-180+360*(d+.5)/a,h=n*(c+.5)/o;if(t(f,h))continue;const p=c*(a+1)+d,g=a+1;s.push(p,p+g,p+1,p+1,p+g,p+g+1)}const l=new kt;return l.setAttribute("position",new ht(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function s1(e,t,n,i=0){const a=t.headwear,o=t.hair,r=t.hat,s=Nt(Qe),l=U(0,Ct,0),c=n?12:8,d=(y,R,N,X,S=0,b=0,L=0)=>{const O=new Ft(En*y,c,n?7:5,S?Math.PI/2+S:0,S?Math.PI*2-2*S:Math.PI*2,0,R);O.scale(Xt.x,Xt.y,Xt.z),O.rotateX(N),O.translate(0,Ct+b,L),e.add(O,X,s,{flat:.95})};if((a==="bare"||a==="cap"||a==="hat")&&(["short","crop","bald"].includes(t.hairStyle)||t.hairStyle==="curly"&&t.sex==="m"))for(const y of[-1,1])e.add(Lt(U(y*En*Xt.x*.97,Ct-.008,-.008),U(.012,.025,.017),5,4),t.skin,s,{flat:.95});const h=e.hair??e,p=t.hairStyle,g=p==="curly",v=a==="coif"||a==="hood"||a==="kerchief",m=a==="cap"||a==="hat",u=t.hair%97+i*.37,T={uv:!0,flat:.95},E=U(En*Xt.x,En*Xt.y,En*Xt.z),M=16777215;if(!v&&p!=="bald"){const y=$p(p,u,{fine:n,curly:g,long:p==="long",fringe:t.hairFront==="fringe",close:g&&t.sex==="m"});if(h.add(pa({centre:l,size:E,edge:y.edge,radius:y.radius,start:m?46:0,lonSeg:n?16:8,rows:n?m?3:6:m?1:3}),M,s,T),p==="long"&&h.add(e1(l,E,y.edge,n),M,Bi(Ge,Qe,1.44,1.5),T),t.hairFront==="locks")for(const R of[-1,1])h.add(Qp(l,E,R,34,n),M,s,T)}if(g&&a==="kerchief")for(const y of[[48,112],[-112,-48]])h.add(pa({centre:l,size:E,edge:R=>104+6*Math.abs(Math.sin(R*.2)),radius:(R,N)=>1.08+.05*Math.abs(Math.sin(R*.12)*Math.sin(N*.15)),start:66,span:y,lonSeg:n?4:2,rows:n?2:1,repeat:2}),M,s,T);if(p==="bald"&&h.add(pa({centre:l,size:E,edge:y=>100+10*Math.max(0,-Math.cos(y*Math.PI/180))+4*Math.sin(y*.37),radius:(y,R)=>.99+.05*Vn((R-78)/14)+.03*Math.max(0,-Math.cos(y*Math.PI/180)),start:76,span:[42,318],lonSeg:n?12:6,rows:n?2:1,repeat:3}),M,s,T),p==="bun"&&!v)for(const y of jp(a==="cap"?U(0,Ct-.035,-.125):U(0,Ct+.035,-.13),.03,n,new Ve(a==="cap"?.2:-.35,0,0)))h.add(y,M,s,T);if(p==="braid"){const{pieces:y,tie:R}=t.braidBack?xs(U(0,Ct-.085,-.125),U(.005,1.17,-.175),U(0,1.43,-.19),n?7:3,.036):xs(U(-.085,Ct-.1,-.03),U(-.135,1.19,.15),U(-.14,1.43,.05),n?7:3,.034);y.forEach((N,X)=>h.add(N,M,X<1?s:Nt(Ge),T)),e.add(R,t.second,Nt(Ge),{flat:.8})}if(t.face.beard==="full"&&e.add(Lt(U(0,Ct-.11,.045),U(.08,.07,.06),n?9:5,n?6:4),o,s,{flat:.92}),a==="hood"&&(e.add(Ns(U(Xt.x*1.42,Xt.y*1.26,Xt.z*1.3),(y,R)=>Math.abs(y)<50&&R>48,150,n),r,s,{flat:.92,m:new Dt().makeTranslation(0,0,-.012)}),e.add(Lt(U(0,Ct+.04,-.17),U(.05,.1,.06),6,4,new Ve(-1.1,0,0)),r,s),n&&e.add(rn(U(0,Ct-.01,.085),.105,.026,new Ve(-.12,0,0),10,Math.PI*2,U(.95,1.25,1)),r,s,{flat:.88}),e.add(dn(Ds(t,1.2,.03,.11),n?12:8,{wobble:(y,R)=>1+.04*R*Math.sin(y*7)}),r,Bi(Ge,Qe,1.45,1.52),{folds:.1})),a==="coif"&&(e.add(Ns(U(Xt.x*1.1,Xt.y*1.07,Xt.z*1.08),(y,R)=>Math.abs(y)<48&&R>52&&R<150,165,n),r,s,{flat:.95}),e.add(dn(Ds(t,1.3,.018,.085),n?12:8,{wobble:(y,R)=>1+.035*R*Math.sin(y*6+1)}),r,Bi(Ge,Qe,1.44,1.52),{folds:.08})),a==="kerchief"){d(1.11,Math.PI*.55,-.75,r,0,.006,-.006),e.add(Lt(U(0,Ct-.06,-.12),U(.05,.04,.035),6,4),r,s);for(const y of[-1,1])e.add(lt(U(y*.03,Ct-.13,-.135),U(.05,.13,.012),new Ve(.2,0,y*.25)),r,Bi(Ge,Qe,1.46,1.5))}if(a==="cap")if(t.sex==="f"){if(d(1.13,Math.PI*.5,-.55,r,0,.006,-.005),n)for(const y of[-1,1])e.add(At(U(y*.1,Ct-.01,.01),U(y*.05,Ct-.12,.08),.007,.007,4),r,s)}else d(1.12,Math.PI*.36,-.28,r,0,.01,-.006),e.add(At(U(0,Ct+.075,.005),U(0,Ct+.11,-.01),.128,.12,n?12:6),r,s),e.add(lt(U(0,Ct+.07,.11),U(.15,.012,.07),new Ve(.25,0,0)),r,s,{flat:.7});if(a==="hat"){const y=t.prop==="staff",R=t.prop==="herbs"||t.prop==="pole",N=R?.25:.19,X=y?.2:.12,S=Ct+.075;e.add(At(U(0,S,-.01),U(0,S+.016,-.01),N,N*.97,n?16:8),r,s,{flat:.85}),e.add(At(U(0,S+.01,-.01),U(0,S+X,-.015),.118,y?.1:.098,n?12:6),r,s,{flat:.95}),n&&e.add(At(U(0,S+.02,-.01),U(0,S+.045,-.011),.121,.117,12),t.prop==="fiddle"?Pn.flame:t.second,s),t.prop==="fiddle"&&e.add(lt(U(.08,S+.1,-.06),U(.015,.18,.04),new Ve(-.5,0,-.5)),Pn.flame,s)}}function Ls(e,t,n){const i=U(t*(e+.008),1.11,0),a=new Dt().makeRotationFromEuler(new Ve(n[0],-t*n[3],t*n[2],"XYZ")).multiply(new Dt().makeRotationX(n[1]));return new Dt().makeTranslation(i.x,i.y-.285,i.z+.01).multiply(a.transpose())}function l1(e,t,n,i){const a=t.prop,o=T0[a]??[],r=o[0]?Ls(i,1,Ho[o[0]]):null,s=o[1]?Ls(i,-1,Ho[o[1]]):null,l=Nt(co),c=Nt(fo),d=Nt(Ge),f=Nt(Mn),h=n?8:5,p=u=>T=>(u&&T.applyMatrix4(u),T),g=p(r),v=p(s),m=(u,T,E,M)=>e.add(v(At(U(0,u,.02),U(0,T,.02),E,E*.9,h)),M,c,{flat:.9});switch(a){case"linen":e.add(g(lt(U(0,.02,-.05),U(.17,.03,.2))),ga,l,{flat:.95}),e.add(g(lt(U(.095,-.07,-.05),U(.012,.18,.19),new Ve(0,0,.12))),ga,l,{flat:.85});break;case"sack":e.add(Lt(U(-.16,1.47,-.13),U(.13,.18,.11),h,6,new Ve(.3,0,-.6)),11770480,d,{dust:!0,flat:.9}),e.add(Lt(U(-.05,1.62,-.1),U(.04,.05,.04),6,4),10783330,d);break;case"ledger":e.add(g(lt(U(-.05,.06,.04),U(.22,.3,.05),new Ve(0,0,.1))),7024162,l,{flat:.9}),e.add(g(lt(U(-.05,.06,.07),U(.2,.28,.012),new Ve(0,0,.1))),14207396,l,{flat:1});break;case"jug":e.add(v(an([[0,-.3],[.07,-.29],[.085,-.2],[.06,-.1],[.045,-.06],[.05,-.03]],h)),9395515,c,{flat:.9});break;case"lantern":e.add(v(rn(U(0,-.03,0),.03,.006,new Ve(0,0,0),6)),pi,c),e.add(v(lt(U(0,-.15,0),U(.11,.16,.11))),16762474,c,{flat:1.35}),e.add(v(lt(U(0,-.06,0),U(.13,.025,.13))),pi,c,{flat:.8}),e.add(v(lt(U(0,-.24,0),U(.13,.025,.13))),pi,c,{flat:.8});break;case"satchel":e.add(lt(U(.24,.86,.03),U(.07,.24,.28),new Ve(0,.25,.08)),8148532,f,{flat:.85}),e.add(lt(U(.27,.92,.03),U(.03,.12,.29),new Ve(0,.25,.08)),6833705,f,{flat:.8}),e.add(lt(U(.02,1.2,.148),U(.045,.62,.015),new Ve(.04,0,.75)),6833705,d,{flat:.85}),e.add(lt(U(.02,1.2,-.13),U(.045,.62,.015),new Ve(-.04,0,.75)),6833705,d,{flat:.85});break;case"mortar":e.add(g(an([[0,0],[.07,.01],[.085,.07],[.078,.075],[.06,.025]],h)),10327172,l,{flat:.95}),e.add(v(At(U(0,.02,.02),U(0,.17,0),.016,.012,5)),9142642,c);break;case"bucket":e.add(v(an([[0,-.36],[.1,-.36],[.115,-.15],[.112,-.14]],h)),On,c,{flat:.9}),e.add(v(rn(U(0,-.15,0),.11,.007,new Ve(0,0,0),8,Math.PI)),pi,c);break;case"hoop":e.add(g(rn(U(0,-.22,.03),.24,.014,new Ve(0,Math.PI/2,0),n?18:10)),pi,l,{flat:.9}),e.add(v(At(U(0,.03,0),U(0,-.24,.02),.014,.014,5)),On,c),e.add(v(At(U(-.06,-.26,.02),U(.06,-.26,.02),.04,.04,6)),Ki,c);break;case"peel":m(-.55,1.15,.016,On),e.add(v(lt(U(0,1.32,.02),U(.3,.36,.016))),10122312,c,{flat:1.05,dust:!0});break;case"shuttle":e.add(v(Lt(U(0,0,.05),U(.025,.025,.11),6,4)),10185275,c),e.add(rn(U(.15,1.36,.02),.07,.03,new Ve(.3,.5,0),8),Pn.river,d,{flat:1.05});break;case"loaves":e.add(g(an([[0,0],[.13,.01],[.17,.1],[.165,.11]],h,1,.8)),10516554,l,{flat:.95});for(let u=0;u<3;u++)e.add(g(Lt(U(-.07+u*.07,.11,u%2*.03),U(.06,.04,.08),6,4)),12750157,l,{flat:1.05});e.add(g(rn(U(0,.1,0),.15,.008,new Ve(0,Math.PI/2,0),8,Math.PI)),9071166,l);break;case"board":e.add(g(lt(U(-.06,.02,.06),U(.3,.02,.24),new Ve(-.45,0,0))),8018490,l,{flat:.9}),e.add(g(lt(U(-.06,.032,.06),U(.24,.01,.2),new Ve(-.45,0,0))),14734260,l,{flat:1}),e.add(v(At(U(0,0,0),U(.02,.22,-.02),.005,.004,4)),4208688,c),e.add(v(Lt(U(.02,.2,-.02),U(.012,.06,.006),5,4)),15854816,c,{flat:1.1});break;case"scales":e.add(v(At(U(-.18,-.03,0),U(.18,-.03,0),.007,.007,4)),Kn,c);for(const u of[-1,1])e.add(v(At(U(u*.17,-.03,0),U(u*.17,-.2,0),.003,.003,3)),7037004,c),e.add(v(an([[0,-.22],[.07,-.2],[.075,-.19]],8)),Kn,c,{flat:1});break;case"tape":for(const u of[-1,1])e.add(lt(U(u*.07,1.27,.15),U(.026,.3,.008),new Ve(.12,0,u*.08)),Pn.flame,d,{flat:1.05});e.add(rn(U(0,1.44,0),.1,.008,new Ve(Math.PI/2-.2,0,0),10),Pn.flame,d),e.add(g(lt(U(0,.02,.03),U(.2,.05,.14))),Pn.sage,l,{flat:.95}),e.add(Lt(U(i+.012,.93,.04),U(.03,.022,.03),6,4),Pn.tile,l);break;case"pole":m(-.9,1.9,.022,Ki);break;case"saw":e.add(v(lt(U(0,-.03,.06),U(.03,.1,.11))),On,c),e.add(v(lt(U(0,-.07,.38),U(.008,.13,.56),new Ve(-.08,0,0))),9277838,c,{flat:1.1});break;case"keys":e.add(rn(U(-.2,.87,.09),.07,.009,new Ve(0,.6,0),10),Kn,f,{flat:1.1});for(let u=0;u<(n?3:2);u++)e.add(lt(U(-.2-.05+u*.025,.76,.1+u*.012),U(.012,.13,.006),new Ve(0,.6,(u-2)*.12)),Kn,f,{flat:1.1});e.add(v(lt(U(0,-.02,.07),U(.012,.012,.16))),Kn,c,{flat:1.1}),e.add(v(rn(U(0,-.02,-.02),.03,.007,new Ve(0,Math.PI/2,0),6)),Kn,c,{flat:1.1});break;case"broom":m(-.75,.55,.014,On),e.add(v(an([[.02,-.72],[.09,-.95],[0,-.97]],h)),10586706,c,{flat:.95});break;case"fiddle":e.add(g(Lt(U(0,-.27,.03),U(.1,.17,.035),h,6)),9390630,l,{flat:1.05}),e.add(g(lt(U(0,-.06,.03),U(.03,.2,.03))),3811871,l),e.add(v(At(U(0,.02,.02),U(0,-.58,.06),.006,.005,4)),5913894,c);break;case"bolt":e.add(g(At(U(0,0,-.28),U(0,0,.32),.075,.075,h)),14996912,l,{flat:1}),e.add(g(lt(U(0,-.17,.25),U(.018,.32,.18),new Ve(.1,0,0))),Pn.teal,l,{flat:1});break;case"whip":m(-.15,.9,.012,Ki),e.add(v(At(U(0,.9,.02),U(.15,1.05,-.2),.005,.004,3)),3877920,c),e.add(v(At(U(.15,1.05,-.2),U(.25,.8,-.35),.004,.003,3)),3877920,c);break;case"candles":e.add(v(At(U(-.12,-.03,0),U(.12,-.03,0),.008,.008,4)),On,c);for(let u=0;u<(n?3:2);u++){const T=-.1+u*(.2/((n?4:2)-1)),E=.26+u%2*.05;e.add(v(At(U(T,-.04,0),U(T*1.15,-.04-E,.01),.019,.023,6)),15785902,c,{flat:1.1})}break;case"rope":e.add(rn(U(0,1.17,.02),.2,.035,new Ve(.15,0,.75),n?14:8),r1,d,{flat:.95}),e.add(rn(U(0,1.17,.02),.17,.03,new Ve(.15,.1,.75),n?14:8),9401936,d,{flat:.95});break;case"scroll":e.add(v(At(U(-.14,.01,.04),U(.14,.01,.04),.026,.026,h)),14997170,c,{flat:1.05}),e.add(an([[0,.74],[.025,.76],[.02,.86],[.012,.88]],6),3090981,f,{m:new Dt().makeTranslation(-.19,0,.1)});break;case"spade":m(-.45,.75,.017,On),e.add(v(lt(U(0,-.6,.02),U(.19,.27,.02))),7171688,c,{flat:1}),e.add(v(At(U(-.06,.78,.02),U(.06,.78,.02),.014,.014,4)),On,c);break;case"laundry":e.add(an([[0,0],[.17,.01],[.2,.17],[.19,.18]],h,1,.75),11111001,f,{m:new Dt().makeTranslation(.3,.83,.06),flat:.95}),e.add(Lt(U(.3,1,.06),U(.16,.06,.12),h,5),ga,f,{flat:1.05});break;case"staves":for(let u=0;u<(n?6:3);u++)e.add(lt(U(-.05+u*.03,1.25,-.17-u%2*.03),U(.05,.95,.018),new Ve(.08,0,.55+u*.02)),10253639,d,{flat:.95});e.add(lt(U(.02,1.25,-.2),U(.25,.03,.07),new Ve(0,0,.55)),pi,d);break;case"herbs":e.add(g(an([[0,0],[.16,.01],[.19,.07],[.18,.08]],h,1,.65)),10189384,l,{flat:.95});for(let u=0;u<(n?3:2);u++)e.add(g(Lt(U(-.1+u*.05,.1,u%2*.03-.01),U(.04,.07,.04),5,4)),[6257214,8227914,9071264][u%3],l,{flat:1});break;case"staff":m(-.95,1,.018,Ki),e.add(v(Lt(U(0,1.03,.02),U(.035,.04,.035),6,5)),Kn,c,{flat:1.1});break;case"bell":e.add(g(an([[0,-.03],[.03,-.05],[.055,-.12],[.085,-.2],[0,-.2]],h)),10581820,l,{flat:1.1}),e.add(v(At(U(0,.02,0),U(0,-.2,.02),.012,.012,4)),On,c),e.add(v(lt(U(0,-.22,.02),U(.1,.04,.04))),pi,c);break;case"book":e.add(g(lt(U(-.04,.05,.04),U(.17,.23,.045),new Ve(-.2,0,.1))),4017994,l,{flat:.95}),m(-.83,.05,.014,Ki);break}}let mi=null;function c1(){if(mi)return mi;const e=document.createElement("canvas"),t=128;e.width=e.height=t;const n=e.getContext("2d");n.fillStyle="#ebebeb",n.fillRect(0,0,t,t);let i=9173;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);n.lineCap="round";for(let o=0;o<150;o++){const r=a()*t,s=a()*t,l=14+a()*30,c=Math.PI/2+(a()-.5)*.5,d=a()>.5;n.strokeStyle=d?"rgba(255,250,240,"+(.05+a()*.08)+")":"rgba(60,50,45,"+(.03+a()*.05)+")",n.lineWidth=4+a()*7;for(const f of[-t,0,t])for(const h of[-t,0,t])n.beginPath(),n.moveTo(r+f,s+h),n.lineTo(r+f+Math.cos(c)*l,s+h+Math.sin(c)*l),n.stroke()}return mi=new ri(e),mi.colorSpace=Ln,mi.wrapS=mi.wrapT=ai,mi}class f1{constructor(t,n){this.look=t,this.id=n,this.canvas.width=bs,this.canvas.height=Es,this.ctx=this.canvas.getContext("2d"),this.tex=new ri(this.canvas),this.tex.colorSpace=Ln,this.tex.anisotropy=4,this.paint()}canvas=document.createElement("canvas");ctx;tex;eyes=0;mouth=0;scale=1;paint(){n1(this.ctx,this.look,this.id,this.eyes,this.mouth);const t=i1(this.id,()=>this.paint());t&&o1(this.ctx,this.look,t,this.id,this.eyes,this.mouth),this.tex.needsUpdate=!0}set(t,n){return t===this.eyes&&n===this.mouth?!1:(this.eyes=t,this.mouth=n,this.paint(),!0)}sharpen(){this.scale!==2&&(this.scale=2,this.canvas.width=bs*2,this.canvas.height=Es*2,this.tex.dispose(),this.tex.image=this.canvas,this.paint())}}const Fs=()=>({r:Array.from({length:11},()=>[0,0,0]),hy:0,hx:0}),Os={fold:(e,t)=>{Se(e,1,-.35+.15*Math.sin(t*1.6),-1.35,-.15),Se(e,-1,-.45+.2*Math.sin(t*1.6+1),-1.2+.25*Math.sin(t*1.6),.15),e.r[Ge][0]+=.12,e.r[Qe][0]+=.2},scoop:(e,t)=>{const n=Math.sin(t*1.5);Se(e,1,-.5-.35*n,-.7,-.1),Se(e,-1,-.5-.35*n,-.7,.1),e.r[Ge][0]+=.3+.15*n,e.r[Qe][0]-=.1},write:(e,t)=>{Se(e,1,-.3,-1.3,-.08),Se(e,-1,-.45+.04*Math.sin(t*7),-1.35+.06*Math.sin(t*5.3),.2),e.r[Qe][0]+=.35},wipe:(e,t)=>{Se(e,1,-.45,-1.2,-.15),Se(e,-1,-.55+.12*Math.cos(t*3),-1.25+.12*Math.sin(t*3),.25),e.r[Qe][0]+=.15},lamp:(e,t)=>{Se(e,-1,-1.2+.08*Math.sin(t*1.2),-.5,.05),e.r[Qe][0]-=.25},carry:(e,t)=>{Se(e,1,-.2,-1.4,.05),Se(e,-1,-.15,-.3,.1),e.r[Ge][1]+=.08*Math.sin(t*.6)},grind:(e,t)=>{Se(e,1,-.3,-1.3,-.12),Se(e,-1,-.35+.1*Math.cos(t*3.4),-1.25+.12*Math.sin(t*3.4),.3),e.r[Qe][0]+=.3},scrub:(e,t)=>{const n=Math.sin(t*3.2);Se(e,-1,-.8+.3*n,-.5,.1),Se(e,1,-.5,-.6,.05),e.r[Ge][0]+=.45,e.r[Ge][1]+=.1*n},hammer:(e,t)=>{const n=Math.max(0,Math.sin(t*3.4));Se(e,-1,-.6-.9*n,-1.2+.4*n,.1),Se(e,1,-.45,-.9,-.1),e.r[Ge][0]+=.25,e.r[Qe][0]+=.3},peel:(e,t)=>{const n=Math.sin(t*1.4);Se(e,-1,-.5-.35*n,-1+.3*n,.1),Se(e,1,-.5-.3*n,-.8,-.2),e.r[Ge][0]+=.15+.08*n},weave:(e,t)=>{const n=Math.sin(t*2.2);Se(e,-1,-.6,-1+.25*n,-.1+.45*n),Se(e,1,-.6,-1,.1),e.r[Qe][0]+=.25,e.r[Qe][1]+=.2*n},give:(e,t)=>{const n=.5+.5*Math.sin(t*.9);Se(e,1,-.4-.6*n,-1.2+.6*n,-.1),e.r[Ge][0]+=.1*n},weigh:(e,t)=>{Se(e,-1,-1.05+.04*Math.sin(t*1.3),-.75,.05),Se(e,1,-.3,-1.2,-.1),e.r[Qe][0]-=.12},sew:(e,t)=>{const n=Math.max(0,Math.sin(t*2.4));Se(e,1,-.35,-1.3,-.12),Se(e,-1,-.45-.35*n,-1.25+.5*n,.25-.4*n),e.r[Qe][0]+=.35},pole:(e,t)=>{const n=Math.sin(t*1.1);Se(e,-1,-.6-.25*n,-.7+.3*n,.1),Se(e,1,-.7-.25*n,-.5,-.25),e.r[Ge][0]+=.2+.15*n},saw:(e,t)=>{const n=Math.sin(t*3);Se(e,-1,-.55+.35*n,-.75-.35*n,.05),Se(e,1,-.4,-.6,.05),e.r[Ge][0]+=.4,e.r[Qe][0]+=.2},keys:(e,t)=>{Se(e,-1,-.55,-1.25+.15*Math.sin(t*5),.1),e.r[Qe][0]+=.3},sweep:(e,t)=>{const n=Math.sin(t*2.2);Se(e,-1,-.45,-.9,.25+.3*n),Se(e,1,-.6,-.8,-.3+.25*n),e.r[Ge][0]+=.3,e.r[Ge][1]+=.25*n},fiddle:(e,t)=>{const n=Math.sin(t*2.6);Se(e,1,-1.3,-1.6,.35),Se(e,-1,-.6,-1+.5*n,.25+.3*n),e.r[Qe][2]+=.25,e.r[Qe][1]+=.3,e.r[Ge][1]+=.08*n},show:(e,t)=>{const n=.5+.5*Math.sin(t*1.1);Se(e,1,-.5-.5*n,-.6,.05),Se(e,-1,-.6-.4*n,-.6,-.05)},whip:(e,t)=>{const n=Math.max(0,Math.sin(t*1.6));Se(e,-1,-.5-1.2*n,-1+.6*n,.1)},dip:(e,t)=>{const n=Math.sin(t*1.5);Se(e,-1,-.5-.2*n,-.9-.3*n,.05),Se(e,1,-.4,-1.1,-.1),e.r[Ge][0]+=.25,e.r[Qe][0]+=.25},twist:(e,t)=>{const n=Math.sin(t*4);Se(e,1,-.55,-1.1+.2*n,-.1),Se(e,-1,-.55,-1.1-.2*n,.1),e.r[co][1]+=.6*n,e.r[fo][1]-=.6*n,e.r[Qe][0]+=.2},dig:(e,t)=>{const n=Math.sin(t*1.3);Se(e,-1,-.7-.35*n,-.6,.05),Se(e,1,-.8-.3*n,-.4,-.3),e.r[Ge][0]+=.45+.2*n,e.r[Hn][0]-=.25,e.r[Mi][0]+=.3},wring:(e,t)=>{const n=Math.sin(t*2.5);Se(e,1,-.55,-1.05,-.18),Se(e,-1,-.55,-1.05,.18),e.r[co][1]+=.7*n,e.r[fo][1]+=.7*n,e.r[Ge][0]+=.15},tap:(e,t)=>{const n=Math.max(0,Math.sin(t*2));Se(e,-1,-.35-.25*n,-1+.2*n,.1),e.r[Qe][0]+=.15},read:(e,t)=>{Se(e,1,-.6,-1.2,-.2),Se(e,-1,-.3,-1,.1),e.r[Qe][0]+=.4+.03*Math.sin(t*.5)}};function Se(e,t,n,i,a,o=0){const r=t>0?Go:zo,s=t>0?co:fo;e.r[r][0]=n,e.r[r][1]=-t*o,e.r[r][2]=t*a,e.r[s][0]=i}class d1{constructor(t){this.id=t;const n=this.look=Ss[t%Ss.length];this.nextBlink=1+t*.37%3;const i=Us(n,t,!0),a=Us(n,t,!1);this.headFine=Ps(n,!0),this.headCoarse=Ps(n,!1),this.triangles=i.triangles+this.headFine.index.count/3;const o=Zo(n),r=o.sx,s=o.lx,l=[[-1,U(0,.95,0)],[Mn,U(0,.18,0)],[Ge,U(0,ys-1.13,0)],[Ge,U(r,o.shoulderY-1.13,0)],[Go,U(.006,o.elbowY-o.shoulderY,.006)],[Ge,U(-r,o.shoulderY-1.13,0)],[zo,U(-.006,o.elbowY-o.shoulderY,.006)],[Mn,U(s,o.hipY-.95,0)],[zn,U(0,o.kneeY-o.hipY,.012)],[Mn,U(-s,o.hipY-.95,0)],[Hn,U(0,o.kneeY-o.hipY,.012)]];for(const[f,h]of l){const p=new tc;p.position.copy(h),f>=0&&this.bones[f].add(p),this.bones.push(p)}this.bones[Qe].rotation.order="YXZ",this.bones[Ge].rotation.order="YXZ",this.g.add(this.bones[Mn]),this.g.updateMatrixWorld(!0);const c=new nc(this.bones);this.material=new Kt({vertexColors:!0,map:c1(),roughness:.9,side:Ut}),this.body=new _o(i.build(),this.material),this.far=new _o(a.build(),this.material),this.hairMaterial=new Kt({vertexColors:!0,map:Jp(n.hair,n.hairStyle==="curly",t),alphaTest:.42,side:Ut,roughness:.78});const d=[this.body,this.far];i.hair?.triangles&&(this.hair=new _o(i.hair.build(),this.hairMaterial),this.hairFar=new _o(a.hair.build(),this.hairMaterial),this.triangles+=i.hair.triangles,d.push(this.hair,this.hairFar),this.hairFar.visible=!1);for(const f of d)f.bind(c),f.castShadow=!0,f.frustumCulled=!0,f.boundingSphere=new ic(U(0,.9,0),1.6),this.g.add(f);this.far.visible=!1,this.hairFar&&(this.hairFar.visible=!1),this.face=new f1(n,t),this.headMaterial=new Kt({map:this.face.tex,roughness:.85}),this.head=new vt(this.headFine,this.headMaterial),this.head.castShadow=!0,this.head.position.set(0,-ys,0),this.bones[Qe].add(this.head),this.g.scale.setScalar(n.tall*.98)}g=new un;bones=[];body;far;head;headFine;headCoarse;face;look;material;headMaterial;hairMaterial;hair;hairFar;triangles;cur=Fs();yaw=0;headYaw=0;headPitch=0;phase=0;nextBlink=2;blinkT=-1;mouthT=0;stand=null;lod=!1;aimed=!1;setLod(t){t!==this.lod&&(this.lod=t,this.body.visible=!t,this.far.visible=t,this.hair&&(this.hair.visible=!t),this.hairFar&&(this.hairFar.visible=t),this.head.geometry=t?this.headCoarse:this.headFine)}setAimed(t){this.aimed=t;for(const n of[this.material,this.headMaterial,this.hairMaterial])n.emissive.set(t?5914918:0),n.emissiveIntensity=t?.55:1}faceTick(t,n,i){this.nextBlink-=t,this.nextBlink<=0&&(this.blinkT=0,this.nextBlink=2.2+(this.id*1.7+performance.now()*.0013)%3.6);let a=0;this.blinkT>=0&&(this.blinkT+=t,a=this.blinkT<.05?1:this.blinkT<.12?2:this.blinkT<.17?1:0,this.blinkT>=.17&&(this.blinkT=-1));let o=0;if(n){this.mouthT+=t;const r=Math.floor(this.mouthT*9);o=[1,2,1,0,2,1,1,0,2,0][(r+this.id)%10]}return i?this.face.set(a,o):!1}animate(t){const n=this.look,i=Fs(),a=t.motion?t.t+this.id*1.37:this.id*1.37,o=T0[n.prop]??[],r=n.stoop;Se(i,1,.07,-.3,.05,.25),Se(i,-1,.07,-.3,.05,.25),i.r[Ge][0]=.1*r,i.r[Qe][0]=-.12*r,r>0&&(i.r[zn][0]=-.05*r,i.r[Hn][0]=-.05*r,i.r[vi][0]=.08*r,i.r[Mi][0]=.08*r);const s=(f=!1,h=!1)=>{o[0]&&!h&&Se(i,1,...Ho[o[0]]),o[1]&&!f&&Se(i,-1,...Ho[o[1]])},l=t.mode;if(l==="walk"){const f=t.phase,h=n.garment==="dress"||n.garment==="cloak"&&n.sex==="f"&&!n.short,p=h?.36:.46,g=Math.sin(f),v=Math.cos(f);i.r[zn][0]=-p*g-.05,i.r[Hn][0]=p*g-.05,i.r[vi][0]=.15+.55*Math.max(0,-Math.sin(f-.9)),i.r[Mi][0]=.15+.55*Math.max(0,Math.sin(f-.9)),i.hy=-.025*Math.abs(v)+.01,i.r[Mn][1]=.08*g,i.r[Ge][1]=-.1*g,i.r[Ge][0]+=.05,Se(i,1,.32*g,-.25-.15*Math.max(0,-g),.08),Se(i,-1,-.32*g,-.25-.15*Math.max(0,g),.08),s(),(n.prop==="satchel"||n.prop==="staves"||n.prop==="sack")&&Se(i,-1,-.2,-1.3,.05)}else if(l==="sit"){const f=t.seat??.48;i.hy=f+.07-.95,i.r[zn][0]=-1.5,i.r[Hn][0]=-1.5,i.r[vi][0]=1.45,i.r[Mi][0]=1.45,i.r[zn][2]=.06,i.r[Hn][2]=-.06,i.r[Ge][0]=.12+.12*r,Se(i,1,-.45,-.95,-.05),Se(i,-1,-.45,-.95,.05),t.motion&&(i.r[Ge][0]+=.015*Math.sin(a*1.4)),["read","sew","write","weave","fiddle"].includes(n.work)?Os[n.work](i,a,1):s()}else if(l==="work")s(),Os[n.work](i,a,1),i.hx=.012*Math.sin(a*.7);else if(l==="talk"){s(!1,!1);const f=o[1]?o[0]?0:1:-1;if(f!==0){const h=f;Se(i,h,-.35+.12*Math.sin(a*2.1),-1+.3*Math.sin(a*2.7),h*-.1)}i.r[Qe][0]+=.04*Math.sin(a*2.3),i.hx=.015*Math.sin(a*.6)}else if(l==="listen")Se(i,1,-.12,-.95,.02,.75),Se(i,-1,-.12,-.95,.02,.75),s(),i.r[Qe][2]=.08,i.hx=.02*Math.sin(a*.5);else if(l==="give")s(!0),Se(i,-1,-1.15,-.35,-.1),i.r[Ge][0]+=.12;else if(l==="carry")Se(i,1,-.3,-1.4,.05,.4),Se(i,-1,-.3,-1.4,.05,.4),s();else{s();const f=Math.sin(a*.45);i.hx=.028*f,i.r[Mn][2]=-.035*f,i.r[Ge][2]=.03*f,i.r[f>0?Mi:vi][0]+=.12*Math.abs(f),i.r[f>0?Hn:zn][0]-=.06*Math.abs(f),i.r[Ge][0]+=.012*Math.sin(a*1.6),i.r[Qe][1]+=.18*Math.sin(a*.21)}l==="lean"&&(i.r[Ge][0]-=.06,i.r[zn][0]=-.25,i.r[vi][0]=.35),i.r[Qe][1]+=t.look,i.r[Qe][0]+=t.lookUp,t.speaking&&(i.r[Qe][0]+=.03*Math.sin(t.t*5.1));const c=1-Math.exp(-t.dt*(l==="walk"?18:7)),d=this.cur;for(let f=0;f<11;f++)for(let h=0;h<3;h++)d.r[f][h]+=(i.r[f][h]-d.r[f][h])*c;d.hy+=(i.hy-d.hy)*c,d.hx+=(i.hx-d.hx)*c;for(let f=0;f<11;f++){const h=this.bones[f],p=d.r[f];h.rotation.x=p[0],h.rotation.y=p[1],h.rotation.z=p[2]}this.bones[Mn].position.set(d.hx,.95+d.hy,0)}settle(t){this.animate({...t,dt:10})}}function u1(e){return new d1(e)}const zt=Math.PI,h1=.63,p1=1.05,Bs=[{name:"at the counter",x:.55,z:-1.35,face:zt-.55,pose:"work",owner:!0},{name:"by the lantern",x:-1.15,z:-1.15,face:.55,pose:"idle"},{name:"at the side table",x:1.75,z:.75,face:zt/2,pose:"work",owner:!0},{name:"on the bench",x:-3.1,z:-.98,face:0,pose:"sit",seat:h1},{name:"near the door",x:1.6,z:2.6,face:-2.6,pose:"listen"}],Gs={cloth:e=>[{name:"at the table",x:1.15,z:-.55,face:-zt/2,pose:"work",owner:!0},e[1],{name:"by the curtain",x:-2,z:.2,face:.6,pose:"listen"},e[3],e[4]],oven:e=>[{name:"at the oven",x:-1.4,z:-1.6,face:-2.4,pose:"work",owner:!0},e[0],{name:"by the loaves",x:1.2,z:-1.2,face:-.4,pose:"idle"},e[2],e[4]],jars:e=>[{name:"at the shelves",x:2.85,z:-1.8,face:zt/2,pose:"work",owner:!0},e[0],e[1],e[3],e[4]],bell:e=>[{name:"by the bell frame",x:-1.35,z:-1,face:-.9,pose:"work",owner:!0},e[0],e[2],e[3],e[4]],weaver:e=>[{name:"at the loom",x:-2.6,z:.25,face:zt,pose:"work",owner:!0},e[0],e[2],{name:"by the window",x:.9,z:-1.1,face:.3,pose:"idle"},e[4]],bed:e=>[e[0],e[1],{name:"on the bed edge",x:-2.15,z:1.5,face:zt/2,pose:"sit",seat:p1-.42},e[2],e[4]],wheel:e=>[{name:"by the millstone",x:.6,z:-1.6,face:.2,pose:"work",owner:!0},e[1],e[3],{name:"by the sacks",x:-2.9,z:2.2,face:1.2,pose:"idle"},e[4]],bath:e=>[{name:"by the tub",x:-1.5,z:2.6,face:-2.2,pose:"work",owner:!0},e[0],{name:"at the basin",x:1.3,z:-1.4,face:.4,pose:"idle"},e[2],e[4]]};function m1(e){let t=Bs;const n=e.id==="weaver"?"weaver":["lodgings","widow","inn"].includes(e.id)?"bed":e.kind??"";return Gs[n]&&(t=Gs[n](Bs)),t}function g1(e){const t=e.door??1,n=t>0?zt/2:-zt/2;return[{name:"in the doorway",x:e.x+t*5.4,z:e.z+.2,face:n,pose:"idle",owner:!0},{name:"beside the door",x:e.x+t*5.55,z:e.z-2.4,face:n-t*.35,pose:"lean"},{name:"on the step",x:e.x+t*7.1,z:e.z+1.5,face:-n+t*.5,pose:"talk"},{name:"at the corner",x:e.x+t*6.4,z:e.z+4.4,face:n-t*.7,pose:"listen"},{name:"in the lane",x:e.x+t*8.2,z:e.z-1,face:-n-t*.3,pose:"idle"}]}const _1={market:[{name:"behind the stall",x:-8,z:-3.45,face:0,pose:"work",owner:!0},{name:"behind the far stall",x:7,z:-3.45,face:0,pose:"work",owner:!0},{name:"on the bench",x:.3,z:-7.05,face:0,pose:"sit",seat:.62},{name:"at the stall",x:-7.2,z:-.35,face:zt+.3,pose:"talk"},{name:"by the fountain stones",x:2.6,z:.8,face:-2.4,pose:"listen"}],gate:[{name:"by the gate post",x:2.5,z:63.2,face:zt,pose:"idle",owner:!0},{name:"under the arch",x:-1.8,z:71.2,face:zt-.4,pose:"lean"},{name:"on the bench",x:-5.3,z:55.95,face:zt,pose:"sit",seat:.51},{name:"by the lodge wall",x:-3.2,z:66.5,face:2.4,pose:"talk"}],bridge:[{name:"on the bank",x:-28.4,z:-7.8,face:-zt/2,pose:"work",owner:!0},{name:"at the bridge rail",x:-33.2,z:-4.95,face:zt,pose:"lean"},{name:"at the bridge end",x:-28.2,z:-1.2,face:-zt/2-.4,pose:"idle"},{name:"on the bridge",x:-36.4,z:-2.1,face:.6,pose:"talk"}],cemetery:[{name:"among the graves",x:-25.2,z:-76.3,face:.3,pose:"work",owner:!0},{name:"by the churchyard gate",x:-23.8,z:-68.2,face:zt-.3,pose:"idle"},{name:"under the yew",x:-32.6,z:-69.3,face:-.7,pose:"lean"},{name:"on the path",x:-20.6,z:-70.4,face:-zt/2,pose:"listen"}]};function v1(e){return _1[e.id]??g1(e)}function x1(e,t,n){const i=Math.floor(t/4)+1,a=t%4*(zt/2)+i*.6,o=n?1.1+i*.5:1.3+i*.8;let r=e.x+Math.sin(a)*o,s=e.z+Math.cos(a)*o;return n&&(r=Math.max(-3.4,Math.min(3.4,r)),s=Math.max(-1.2,Math.min(3.4,s))),{name:"nearby",x:r,z:s,face:Math.atan2(e.x-r,e.z-s),pose:t%2?"listen":"talk"}}function M1(e,t,n,i){const a=t?m1(e):v1(e),o=new Map,r=new Set,s=[...n].sort((l,c)=>+(i(c)===e.id)-+(i(l)===e.id)||l-c);for(const l of s){const c=i(l)===e.id;let d=a.findIndex((f,h)=>!r.has(h)&&(c?!0:!f.owner));if(d<0&&(d=a.findIndex((f,h)=>!r.has(h))),d>=0){r.add(d);const f=a[d];o.set(l,{...f,pose:f.pose==="work"&&!c?"idle":f.pose})}else o.set(l,x1(t?{x:0,z:.8}:a[a.length-1],o.size-a.length,t))}return o}const ka={value:0},ni={fog:{value:new He(14136720)},light:1,tickers:[]},S1=(()=>{const e=new He(14136720);return e.r*.3+e.g*.59+e.b*.11})(),qn=[{x:0,w:6},{x:-7,w:3.4},{x:9,w:3.4},{x:36,w:3.4},{x:-42,w:2.6}],$i=[-58,-3,44],Zi=3.4,To=-42,Ao=36,ft={x0:-11.5,x1:11,z0:-19,z1:11},to={x0:-40,x1:-30,water:-.95,bed:-1.8},Ii=-84,Ui=71.5,Ro=(e,t,n=0)=>e>ft.x0-n&&e<ft.x1+n&&t>ft.z0-n&&t<ft.z1+n,yo=e=>e>to.x0-.6&&e<to.x1+.6;function b1(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#3e3a33",t.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){let a=-Math.floor(ne()*40);for(;a<512;){const o=40+Math.floor(ne()*22),r=105+ne()*55,s=ne()*14;t.fillStyle=`rgb(${r+s},${r+s*.4},${r-8})`,t.beginPath(),t.roundRect(a+3,i+3,o-5,27,7),t.fill(),t.fillStyle="rgba(255,244,220,.12)",t.fillRect(a+7,i+5,o-14,4),t.fillStyle="rgba(20,16,10,.18)",t.fillRect(a+6,i+24,o-12,3),a+=o}}for(let i=0;i<7e3;i++)t.fillStyle=ne()>.5?"#ffffff0c":"#1a140c12",t.fillRect(ne()*512,ne()*512,2,2);const n=new ri(e);return n.colorSpace=Ln,n.wrapS=n.wrapT=ai,n.anisotropy=4,n}function A0(e){return e.onBeforeCompile=t=>{t.uniforms.wet=ka,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float wet;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix(1., .64, wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .34, wet * .85);`)},e.customProgramCacheKey=()=>"wet-ground",e}function R0(e,t,n){const i=[],a=[],o=[],r=[];for(const[l,c,d,f]of e){const h=i.length/3;for(const[p,g]of[[l,c],[l,f],[d,f],[d,c]])i.push(p,t,g),a.push(p/n,-g/n),o.push(0,1,0);r.push(h,h+1,h+2,h,h+2,h+3)}const s=new kt;return s.setAttribute("position",new ht(i,3)),s.setAttribute("normal",new ht(o,3)),s.setAttribute("uv",new ht(a,2)),s.setIndex(r),s}function _a(e,t,n,i,a){const o=A0(new Kt({map:i,color:a,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),r=new vt(R0(e,t,n),o);return r.receiveShadow=!0,r}const jn={vp:`
#include <fog_pars_vertex>
`,v:`
#include <fog_vertex>
`,fp:`
#include <fog_pars_fragment>
`,f:`
#include <fog_fragment>
`};function zs(e){const t={value:0},n={value:new He(14136720)},i={value:new He(Zh)};return{m:new ln({fog:!0,transparent:!!e.puddle,depthWrite:!e.puddle,polygonOffset:!!e.puddle,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...Fa.clone(pe.fog),time:t,sky:n,deep:i,wet:ka,flow:{value:e.flow}},vertexShader:`varying vec3 wp,vp;varying vec2 vUv;${jn.vp}
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;vp=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;${jn.v}}`,fragmentShader:`varying vec3 wp,vp;varying vec2 vUv;uniform float time,wet,flow;uniform vec3 sky,deep;${jn.fp}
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
${jn.f}
#include <colorspace_fragment>
}`}),time:t,sky:n}}function Hs(e,t,n){e.onBeforeRender=(i,a)=>{n()||(t.time.value=performance.now()/1e3),a.fog&&t.sky.value.copy(a.fog.color)}}function E1(e){const t=[{r:112,h0:9,amp:9,col:6055504,fade:.3,seed:1.3},{r:142,h0:17,amp:13,col:7043190,fade:.52,seed:4.1},{r:175,h0:26,amp:18,col:9082778,fade:.72,seed:7.7}],n=ni.fog,i=[],a=[],o=[],r=[],s=new He,l=(m,u,T,E,M)=>(i.push(m,u,T),a.push(M,E),o.push(s.r,s.g,s.b),i.length/3-1);for(const m of t){s.set(m.col);const u=160;let T=[];for(let E=0;E<=u;E++){const M=E/u*Math.PI*2,y=m.h0+m.amp*(.55*Math.sin(M*3+m.seed)+.3*Math.sin(M*7+m.seed*2.3)+.15*Math.sin(M*17+m.seed*5.1)),R=Math.max(3,y),N=Math.sin(M)*m.r,X=-5-Math.cos(M)*m.r,S=[l(N,-2,X,0,m.fade),l(N,R,X,(R+2)/(m.h0+m.amp+2),m.fade)];E&&r.push(T[0],T[1],S[1],T[0],S[1],S[0]),T=S}}s.set(5659720);const c=96;let d=[];for(let m=0;m<=c;m++){const u=m/c*Math.PI*2,T=Math.sin(u),E=-Math.cos(u),M=[l(T*88,-.35,-5+E*88,1,.3),l(T*114,-.35,-5+E*114,1,.8)];m&&r.push(d[0],M[0],M[1],d[0],M[1],d[1]),d=M}const f=new kt;f.setAttribute("position",new ht(i,3)),f.setAttribute("uv",new ht(a,2)),f.setAttribute("tint",new ht(o,3)),f.setIndex(r);const h={value:1},p=new ln({side:Ut,uniforms:{fogc:n,light:h},vertexShader:"attribute vec3 tint;varying vec2 vUv;varying vec3 vTint;void main(){vUv=uv;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vTint;uniform vec3 fogc;uniform float light;
void main(){float fade=vUv.x;float f=fade+(1.-fade)*.85*(1.-smoothstep(.0,.6,vUv.y));
gl_FragColor=vec4(mix(vTint*light,fogc,f),1.);
#include <colorspace_fragment>
}`}),g=new vt(f,p);g.renderOrder=-1,g.frustumCulled=!1,ni.tickers.push(()=>h.value=Math.min(1.1,ni.light)),e.add(g);const v=new vt(new Jt(240,16),new ln({transparent:!0,depthWrite:!1,uniforms:{fogc:n},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;
void main(){float a=pow(1.-smoothstep(.05,1.,vUv.y),1.6)*.82*smoothstep(0.,.25,vUv.x)*smoothstep(1.,.75,vUv.x);
gl_FragColor=vec4(fogc*1.04,a);
#include <colorspace_fragment>
}`}));v.position.set(-3,6.5,-97),v.renderOrder=3,e.add(v)}function w1(e,t){const i=new Float32Array(1280),a=new Float32Array(320*3);for(let h=0;h<320;h++)i.set([ne(),ne(),ne(),.5+ne()],h*4);const o=new kt;o.setAttribute("position",new wn(a,3)),o.setAttribute("seed",new wn(i,4));const r={value:0},s={value:new ze},l={value:400},c={value:1},d=new ln({fog:!0,transparent:!0,depthWrite:!1,uniforms:{...Fa.clone(pe.fog),time:r,centre:s,scale:l,light:c},vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec3 centre;varying float vSpin;varying vec3 vCol;${jn.vp}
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
${jn.v}}`,fragmentShader:`uniform float light;varying float vSpin;varying vec3 vCol;${jn.fp}
void main(){vec2 q=gl_PointCoord-.5;float c=cos(vSpin),s=sin(vSpin);q=mat2(c,-s,s,c)*q;
q.x*=1.+.6*abs(sin(vSpin*.7));
if(length(q*vec2(1.,2.3))>.48)discard;
gl_FragColor=vec4(vCol*light,1.);
${jn.f}
#include <colorspace_fragment>
}`}),f=new f0(o,d);f.frustumCulled=!1,f.onBeforeRender=(h,p,g)=>{t()||(r.value=performance.now()/1e3),s.value.copy(g.position),l.value=h.domElement.height*.5,c.value=Math.min(1.05,ni.light)},e.add(f)}function T1(e,t,n,i,a){const o=$n.find(D=>D.id==="mill"),r=Nn("mill"),s=r.d/2+.2,l=r.d/2+2.6,c=[o.x+o.door*s,o.z-r.w/2-1.2,o.x+o.door*l,o.z-1.4],d=[[to.x0,-105,to.x1,105],[Math.min(c[0],c[2]),c[1],Math.max(c[0],c[2]),c[3]]],f=[...new Set([-92.5,92.5,...d.flatMap(D=>[D[0],D[2]])])].filter(D=>D>=-92.5&&D<=92.5).sort((D,C)=>D-C),h=[...new Set([-105,105,...d.flatMap(D=>[D[1],D[3]])])].filter(D=>D>=-105&&D<=105).sort((D,C)=>D-C),p=[];for(let D=0;D+1<f.length;D++)for(let C=0;C+1<h.length;C++){const I=(f[D]+f[D+1])/2,J=(h[C]+h[C+1])/2;d.some(([fe,le,Ie,rt])=>I>fe&&I<Ie&&J>le&&J<rt)||p.push([f[D],h[C],f[D+1],h[C+1]])}const g=n.clone();g.wrapS=g.wrapT=ai;const v=new vt(R0(p,0,2.25),A0(new Kt({color:11117460,map:g,roughness:.8})));v.receiveShadow=!0,t.add(v);const m=1.6,u=[],T=[],E=[],M=(D,C)=>qn.some(I=>Math.abs(D-I.x)<I.w/2)&&C>Ii&&C<Ui,y=(D,C)=>$i.some(I=>Math.abs(C-I)<Zi/2)&&D>To-1.3&&D<Ao+1.7;for(const D of qn)for(let C=Ii;C<Ui;C+=m){const I=C+m/2;Ro(D.x,I)||Gn(D.x,I)||u.push([D.x-D.w/2,C,D.x+D.w/2,Math.min(Ui,C+m)])}for(const D of $i)for(let C=To;C<Ao;C+=m){const I=C+m/2;yo(I)||Ro(I,D)||Gn(I,D)||qn.some(J=>Math.abs(I-J.x)<J.w/2)||u.push([C,D-Zi/2,C+m,D+Zi/2])}for(let D=ft.x0;D<ft.x1;D+=1){const C=Math.min(ft.x1,D+1);for(let I=ft.z0;I<ft.z1;I+=1){const J=Math.min(ft.z1,I+1);Gn((D+C)/2,(I+J)/2)||T.push([D,I,C,J])}}for(let D=-64;D<64;D+=2)yo(D+1)||(E.push([D,-88.75,D+2,-84.2]),Math.abs(D+1)>3&&E.push([D,72,D+2,74.7]));t.add(_a(u,.006,2,b1(),14209732)),t.add(_a(T,.007,6.4,x0(),14735560)),t.add(_a(E,.006,3,Jh(),13682864));const R=(D,C,I,J)=>{let fe=null;for(let le=D;le<=C;le+=.4){const Ie=le<C&&I(le);Ie&&fe===null&&(fe=le),!Ie&&fe!==null&&(le-fe>.8&&J(fe,le),fe=null)}},N=[],X=(D,C,I,J)=>{const fe=C-D,le=(D+C)/2,Ie=(rt,A,dt,Be,Ne,Ee)=>J==="z"?e.box(I+rt,Be,le,A,dt,fe,Ne,0,0,0,Ee):e.box(le,Be,I+rt,fe,dt,A,Ne,0,0,0,Ee);Ie(0,.26,.012,.012,3420202,"plain"),Ie(-.19,.12,.02,.014,6971990,"stone"),Ie(.19,.12,.02,.014,6971990,"stone"),N.push(J==="z"?[I-.13,D,I+.13,C]:[D,I-.13,C,I+.13])},S=(D,C,I,J)=>{let fe=D;for(;fe<C-.3;){const le=Math.min(C-fe,.8+ne()*.6),Ie=.85+ne()*.25,rt=new He(jt).multiplyScalar(Ie).getHex(),A=fe+le/2;J==="z"?e.box(I,.055,A,.26,.11,le-.05,rt,0,0,0,"stone"):e.box(A,.055,I,le-.05,.11,.26,rt,0,0,0,"stone"),fe+=le}};for(const D of qn){const C=I=>J=>!Ro(I,J,.3)&&!Gn(I,J)&&!y(I,J);R(Ii,Ui,C(D.x),(I,J)=>X(I,J,D.x,"z"));for(const I of[-1,1]){const J=D.x+I*(D.w/2-.13);R(Ii,Ui,C(J),(fe,le)=>S(fe,le,J,"z"))}}for(const D of $i){const C=I=>J=>!yo(J)&&!Ro(J,I,.3)&&!Gn(J,I)&&!M(J,I);R(To,Ao,C(D),(I,J)=>X(I,J,D,"x"));for(const I of[-1,1]){const J=D+I*(Zi/2-.13);R(To,Ao,C(J),(fe,le)=>S(fe,le,J,"x"))}}for(const D of[ft.z0,ft.z1])R(ft.x0,ft.x1,C=>!qn.some(I=>Math.abs(C-I.x)<I.w/2+.2)&&!Gn(C,D),(C,I)=>S(C,I,D,"x"));for(const D of[ft.x0,ft.x1])R(ft.z0,ft.z1,C=>!$i.some(I=>Math.abs(C-I)<Zi/2+.2)&&!Gn(D,C),(C,I)=>S(C,I,D,"z"));for(const D of qn)for(const C of[ft.z0-.5,ft.z1+.5])if(D.x>ft.x0&&D.x<ft.x1){e.box(D.x,.016,C,.7,.02,.5,2367773);for(let I=0;I<4;I++)e.box(D.x-.27+I*.18,.028,C,.05,.02,.48,4867648)}const b=[];let L=0,O=0;for(;O<64&&L++<4e3;){const D=ne()<.3,C=qn[Math.floor(ne()*qn.length)],I=D?ft.x0+ne()*(ft.x1-ft.x0):C.x+(ne()-.5)*(C.w-.8),J=D?ft.z0+ne()*(ft.z1-ft.z0):Ii+ne()*(Ui-Ii);if(Gn(I,J)||yo(I))continue;const fe=.35+ne()*1.1,le=.3+ne()*.8,Ie=new Xo(1,18);Ie.rotateX(-Math.PI/2),Ie.scale(fe,1,le),Ie.rotateY(ne()*Math.PI),Ie.translate(I,.031,J),b.push(Ie),O++}for(const[D,C,I,J]of N){const fe=new Jt(I-D,J-C);fe.rotateX(-Math.PI/2),fe.translate((D+I)/2,.024,(C+J)/2);const le=fe.getAttribute("uv"),Ie=I-D<J-C;for(let rt=0;rt<le.count;rt++){const A=Ie?le.getX(rt):le.getY(rt);le.setXY(rt,A,.5)}b.push(fe)}const K=Vs(b),W=zs({flow:.4,puddle:!0}),z=new vt(K,W.m);z.renderOrder=1,Hs(z,W,a),t.add(z);let k=null;ni.tickers.push(()=>{const D=i();D!==k&&(ka.value=D?1:0,k=D)});const{x0:Z,x1:H,water:ue,bed:ce}=to,ve=zs({flow:1.1}),qe=new Jt(H-Z-.8,210),te=new Jt(Math.abs(c[2]-c[0])-.3,c[3]-c[1]-.3);qe.rotateX(-Math.PI/2),qe.translate((Z+H)/2,ue,0),te.rotateX(-Math.PI/2),te.translate((c[0]+c[2])/2,-.45,(c[1]+c[3])/2);const me=new vt(Vs([qe,te]),ve.m);Hs(me,ve,a),t.add(me),e.box((Z+H)/2,ce,0,H-Z,.1,210,1977128);for(const[D,C]of[[Z+.2,1],[H-.2,-1]]){e.box(D,(ce+.05)/2,0,.4,.05-ce,210,jt,0,0,0,"stone"),e.box(D+C*.21,ue+.12,0,.02,.3,210,3951154);for(let I=-104;I<104;){const J=1+ne()*.7,fe=new He(10786948).multiplyScalar(.85+ne()*.25).getHex();$i.some(le=>Math.abs(I+J/2-le)<2.6)||e.box(D+C*.05,.07,I+J/2,.55,.14,J-.04,fe,0,0,0,"stone"),I+=J}}for(const[D,C]of[[-90,2.5],[76,2.6]]){e.box((Z+H)/2,(ce-.2)/2+.05,D,H-Z,-ce+.3,C,jt,0,0,0,"stone");const I=new uo;I.moveTo(-3,0),I.lineTo(3,0),I.lineTo(3,.2),I.absarc(0,.2,3,0,Math.PI,!1),I.lineTo(-3,0);const J=new Pa(I,10);J.scale(1,.25,1);for(const fe of[-1,1])e.add(J.clone(),(Z+H)/2,ue-.05,D+fe*(C/2+.02),922900,0,fe<0?Math.PI:0,0)}return E1(t),w1(t,a),A1}function A1(e,t){if(t?.fog){const n=t.fog.color;ni.fog.value.copy(n),ni.light=Math.max(.28,(n.r*.3+n.g*.59+n.b*.11)/S1)}for(const n of ni.tickers)n()}function Vs(e){const t=[],n=[],i=[],a=[];for(const r of e){const s=t.length/3,l=r.getAttribute("position"),c=r.getAttribute("normal"),d=r.getAttribute("uv");for(let h=0;h<l.count;h++)t.push(l.getX(h),l.getY(h),l.getZ(h)),n.push(c.getX(h),c.getY(h),c.getZ(h)),i.push(d.getX(h),d.getY(h));const f=r.getIndex();if(f)for(let h=0;h<f.count;h++)a.push(s+f.getX(h));else for(let h=0;h<l.count;h++)a.push(s+h)}const o=new kt;return o.setAttribute("position",new ht(t,3)),o.setAttribute("normal",new ht(n,3)),o.setAttribute("uv",new ht(i,2)),o.setIndex(a),o}const Sn=(e,t,n,i,a,o,r,s,l,c,d,f,h,p,g)=>({t:e,az:t,el:n,sun:i,sunPower:a,haze:o,top:r,glow:s,fog:l,fogDensity:c,hemiSky:d,hemiGround:f,hemiPower:h,exposure:p,lamps:g}),Co=[Sn(0,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Sn(300,200,18,10466518,.38,2899020,1121322,3820124,2042936,.014,8032179,2764854,1.2,1.1,1),Sn(360,95,2,15902330,.75,13081222,5334911,15970442,9276044,.0125,10135480,4603190,.85,1.1,.5),Sn(480,120,14,16765600,1.7,14073504,8363958,16767406,12562072,.0095,16769988,7040870,1.45,1.12,0),Sn(720,182,30,16773334,2.45,14273973,8366019,16773592,13222061,.007,16773340,8093810,1.7,1.08,0),Sn(960,235,15,16767395,2.15,14467482,8823732,16766364,13152914,.008,16770237,7761758,1.55,1.12,0),Sn(1050,255,5,16756066,1.75,14921092,8229796,16756848,13082240,.0092,16765606,7167824,1.3,1.16,.25),Sn(1125,268,-2,15764058,.55,13142648,5004920,15899242,9403e3,.0115,13215648,4077622,.95,1.18,.75),Sn(1170,280,-9,9412552,.4,5597322,2505306,9074064,4082530,.013,8360890,2961720,1.2,1.15,1),Sn(1320,140,24,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Sn(1440,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1)];function Li(e,t,n){const i=(o,r)=>o>>r&255,a=o=>Math.round(i(e,o)+(i(t,o)-i(e,o))*n);return a(16)<<16|a(8)<<8|a(0)}const R1=(e,t,n)=>e+(t-e)*n;function y1(e,t,n){let i=(t-e+540)%360-180;return e+i*n}function C1(e,t){const n=(e%1440+1440)%1440;let i=0;for(;i<Co.length-2&&Co[i+1].t<=n;)i++;const a=Co[i],o=Co[i+1],r=(n-a.t)/(o.t-a.t),s=r*r*(3-2*r),l={t:n};for(const c of Object.keys(a))c!=="t"&&(c==="az"?l.az=y1(a.az,o.az,s):["sun","haze","top","glow","fog","hemiSky","hemiGround"].includes(c)?l[c]=Li(a[c],o[c],s):l[c]=R1(a[c],o[c],s));return I1(l,t)}const Ws=9279388,P1=6253684;function I1(e,t){if(t==="rain"){const n=Math.max(0,Math.min(1,(e.el+4)/12));return{...e,sunPower:e.sunPower*.45,sun:Li(e.sun,13161180,.35),haze:Li(e.haze,Ws,.4*n),top:Li(e.top,P1,.55*n),fog:Li(e.fog,Ws,.45*n),fogDensity:e.fogDensity*1.45,hemiSky:Li(e.hemiSky,12043209,.4),hemiPower:e.hemiPower*.82,exposure:e.exposure*.97}}return t==="dry"?{...e,el:e.el>0?e.el*.85:e.el,sunPower:e.sunPower*1.12,fogDensity:e.fogDensity*.85,exposure:e.exposure*1.02}:{...e,fogDensity:e.fogDensity*.95}}function U1(e){const t=Math.max(e.el,6)*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}function D1(e){const t=e.el*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}const ks=e=>Math.atan2(Math.sin(e),Math.cos(e));class L1{constructor(t,n){this.host=t,this.state=n,$h(),this.renderer=new Xh({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ln,this.renderer.toneMapping=r0,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=La,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,t.append(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-label","Veynholm"),ss("roof"),ss("stone"),this.floorTex=Eo("/art/material-3.webp"),this.mats={plain:new Kt({vertexColors:!0,roughness:.91,side:Ut}),roof:new Kt({map:Eo("/art/material-2.webp"),vertexColors:!0,roughness:.78}),ground:new Kt({vertexColors:!0,roughness:.85}),light:new Kt({vertexColors:!0,emissive:13799739,emissiveIntensity:.42})},this.mats.wood=new Kt({map:Eo("/art/material-1.webp"),vertexColors:!0,roughness:.87}),this.mats.plaster=new Kt({map:Eo("/art/material-0.webp"),vertexColors:!0,roughness:.96,side:Ut}),this.mats.foliage=new Kt({map:Kh(),vertexColors:!0,side:Ut,alphaTest:.39,roughness:.96}),this.scene.add(this.sky.g),this.pmrem=new Ia(this.renderer);const i=new vt(this.sky.g.geometry,this.sky.g.material);this.envScene.add(i),this.scene.background=new He(13675141),this.scene.fog=new ac(12823697,.0085),this.hemi=new rc(16770758,7439488,1.75),this.scene.add(this.hemi,this.roomLamp);for(let s=0;s<4;s++){const l=new Ur(16754768,0,12,1.7);this.lamps.push(l),this.scene.add(l)}this.sun=new l0(16764816,2.25),this.sun.position.set(-75,47,-48),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-95,right:95,top:98,bottom:-99,near:.5,far:260}),this.sun.shadow.normalBias=.065,this.sun.shadow.bias=-15e-5,this.scene.add(this.sun,this.exterior,this.room),this.makeTown();const a=new xn(this.mats);a.box(0,-.12,0,3.8,.24,22,jt),a.box(0,3.24,0,4,.34,22,Rt);for(const s of[-1,1]){a.box(s*1.95,1.56,0,.26,3.2,22,jt),a.box(0,1.52,s*10.8,3.85,3.1,.2,jt);for(let l=-9;l<10;l+=3)a.box(s*1.73,1.49,l,.24,3,.26,$),a.beam([s*1.74,2.4,l],[s*.97,3.1,l],.18,$),s===1&&a.box(0,3.05,l,3.55,.23,.26,Rt)}for(const s of[-1,1]){for(let l=0;l<4;l++)a.box(0,.1+l*.105,s*(8.7+l*.44),1.85,.2+l*.21,.48,jt);a.box(0,1.35,s*10.62,1.78,2.55,.15,$),en(a,-1.69,2.06,s*6.4)}Yt(a,1.2,2.45),Yt(a,1.15,3.52),this.tunnelRoom.add(a.done()),this.scene.add(this.tunnelRoom),this.tunnelRoom.visible=!1;const o=new Float32Array(360*6);for(let s=0;s<o.length;s+=6){let l=(ne()-.5)*38,c=ne()*19,d=(ne()-.5)*38;o.set([l,c,d,l-.045,c+.43,d],s)}const r=new kt;r.setAttribute("position",new wn(o,3)),this.rain=new Dr(r,new sc({color:15326930,transparent:!0,opacity:.26,depthWrite:!1})),this.scene.add(this.rain),this.actors=aa.map(s=>u1(s.id)),this.actors.forEach(s=>{const l=new vt(new Jt(1.05,1.1),new No({map:_0(),transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.038,s.g.add(l),this.scene.add(s.g)}),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.renderer.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.disposing=!0}),this.renderer.domElement.addEventListener("webglcontextrestored",()=>{this.disposing=!1,this.draw(0)}),this.sync(!0),this.draw(0)}renderer;scene=new Nr;exterior=new un;room=new un;camera=new Si(64,1,.08,280);mats;floorTex;sky=Yh();cart=new un;awning=new un;dog=new un;stool=new un;boat=new un;actors=[];speaking=-1;clock=0;talkUntil=0;actorPlace="";shadowDue=-1;closeup=null;closeLast=0;closeRunning=!1;wheel=new un;rain;sun;hemi;lamps=[];roomLamp=new Ur(16756838,0,11,1.7);townLanterns=[];roomLanterns=[];lastSun=new ze;pmrem=null;envScene=new Nr;envTarget=null;envKey="";ground=null;last="";lastResident="";state;frame=0;distance=0;move={x:0,z:0};keys=new Set;paused=!0;motion=!0;quality=1;sensitivity=1;onPlace=()=>{};onStep=()=>{};disposing=!1;indoor="";walkPhase=0;windowView=new Ei(240,192);windowMaterial=new No({map:this.windowView.texture});tunnelRoom=new un;roomAssets=null;ro=null;resize(){const t=this.host.clientWidth||innerWidth,n=this.host.clientHeight||innerHeight;this.renderer.shadowMap.enabled=this.quality!==0,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality===0?.68:1.4)),this.renderer.setSize(t,n,!1),this.camera.far=this.quality===0?135:280,this.camera.aspect=t/n,this.camera.fov=t<n?Math.min(110,2*Math.atan(Math.tan(40*Math.PI/180)/(t/n))*180/Math.PI):64,this.camera.updateProjectionMatrix()}makeTown(){ip(this.mats);const t=new xn(this.mats,!0);this.exterior.add(t.group),Xp(t,this.exterior,this.floorTex),this.townLanterns=t.lanterns.slice(),this.scene.onBeforeRender=T1(t,this.exterior,this.floorTex,()=>this.state.weather==="rain",()=>!this.motion);const n=new xn(this.mats);n.box(0,.82,0,1.48,.21,2.6,Rt);for(const p of[-1,1])n.box(p*.78,1.18,0,.1,.7,2.6,9005643),n.cyl(p*.91,.59,.22,.57,.57,.14,Rt,15,Math.PI/2),n.cyl(p*1.01,.59,.22,.4,.4,.055,9337184,12,Math.PI/2),n.beam([p*.53,.72,-1],[p*.63,.9,-3],.13);Yt(n,0,.55,1),n.box(0,1.12,-.55,1,.42,.9,10718313),this.cart.add(n.done()),this.exterior.add(this.cart);const i=new xn(this.mats),a=ra[0];i.box(0,(a.top+a.bottom)/2,0,3.8,a.top-a.bottom,.045,9926233);for(let p=0;p<7;p++)i.box(-1.72+p*.57,2.7,0,.58,.055,2.6,p%2?10706501:13085571,.17);i.beam([-1.9,0,-1.1],[-1.9,2.95,-1.1],.1),i.beam([1.9,0,-1.1],[1.9,2.95,-1.1],.1),this.awning.add(i.done()),this.awning.position.set(ra[0].x,0,ra[0].z),this.exterior.add(this.awning),t.box(1.4,.57,-7.2,3.8,.18,.7,$);for(const p of[-1,1])t.box(1.4+p*1.4,.3,-7.2,.22,.6,.6,$);t.cyl(3.9,.35,-6.8,.51,.39,.66,8477499,12);const o=new xn(this.mats);o.box(0,.7,0,.72,.15,.68,8675391);for(const p of[-1,1])for(const g of[-1,1])o.beam([p*.32,.02,g*.3],[p*.25,.69,g*.24],.1);this.stool.add(o.done()),this.stool.position.set(-11.8,0,21),this.exterior.add(this.stool);const r=new xn(this.mats);r.cyl(0,.1,0,.22,.13,.12,10583117,3),r.beam([0,.14,0],[0,.44,0],.022),this.boat.add(r.done()),this.exterior.add(this.boat);const s=new xn(this.mats),l=new kn(.28,1);l.scale(.69,.86,1.55),s.add(l,0,.44,0,8873035),s.add(new kn(.19,1),0,.68,.34,9990222);for(const p of[-1,1])for(const g of[-1,1])s.beam([p*.11,.05,g*.21],[p*.13,.43,g*.21],.08,7361339);s.beam([0,.46,-.36],[0,.7,-.58],.065,7361339),this.dog.add(s.done()),this.exterior.add(this.dog);const c=new xn(this.mats);for(const p of[-.54,.54])for(let g=0;g<20;g++){const v=g*Math.PI/10,m=(g+1)*Math.PI/10;c.beam([p,2.6*Math.cos(v),2.6*Math.sin(v)],[p,2.6*Math.cos(m),2.6*Math.sin(m)],.19),g%2===0&&c.beam([p,0,0],[p,2.6*Math.cos(v),2.6*Math.sin(v)],.13),p>0&&c.box(0,2.65*Math.cos(v),2.65*Math.sin(v),1.5,.42,.18,7361080,v)}this.wheel.add(c.done());const d=$n.find(p=>p.id==="mill"),f=dp(d);this.wheel.position.set(f.x,f.y,f.z);const h=Dn(6.6,5.8,16767392,.42,"spokes",{angle:()=>this.wheel.rotation.x,spokes:20,sun:!0});h.position.set(d.x+d.door*(Nn("mill").d/2+.03),f.y+.4,f.z+.3),h.rotation.y=d.door*Math.PI/2,this.exterior.add(h),this.exterior.add(this.wheel),t.done()}makeRoom(t){this.roomAssets&&(this.room.remove(this.roomAssets),this.roomAssets.traverse(c=>{if(c instanceof vt){c.geometry.dispose();const d=c.material;!Object.values(this.mats).includes(d)&&d!==this.windowMaterial&&d.dispose()}}));const{k:n,win:i}=Yp(t,this.mats);this.roomLanterns=n.lanterns.map(([c,d,f])=>[c+t.x,d,f+t.z]);const a=new Si(67,1.25,.1,180);a.position.set(t.x,2.4,t.z-Nn(t.id).w/2-1.4),a.lookAt(t.x-.9,3.8,a.position.z-21);const o=this.renderer.getRenderTarget(),r=this.exterior.visible,s=this.sky.g.visible;this.room.visible=!1,this.exterior.visible=!0,this.sky.g.visible=!0,this.renderer.setRenderTarget(this.windowView),this.renderer.render(this.scene,a),this.renderer.setRenderTarget(o),this.exterior.visible=r,this.sky.g.visible=s,this.room.visible=!0;const l=new vt(new Jt(i.w,i.h),this.windowMaterial);l.position.set(i.x,i.y,i.z??-4.731),this.roomAssets=n.done(),this.roomAssets.add(l),this.room.add(this.roomAssets),this.room.position.set(t.x,0,t.z)}sync(t=!1){const n=this.state,i=n.flags.tunnel?"tunnel":n.inside?n.place:"outside";if(i!==this.last||t){if(n.inside&&!n.flags.tunnel){const o=$n.find(s=>s.id===n.place),r=_s(o);this.makeRoom(o),(Math.abs(n.x-o.x)>r.x||Math.abs(n.z-o.z)>r.z)&&(n.x=o.x,n.z=o.z+r.z-.6,n.yaw=0,n.pitch=0)}this.exterior.visible=!n.inside,this.sky.g.visible=!n.inside,this.room.visible=n.inside&&!n.flags.tunnel,this.tunnelRoom.visible=!!n.flags.tunnel,this.last=i,this.lastResident="",this.renderer.shadowMap.needsUpdate=!0}const a=i+"-"+Math.floor(n.time/2)+"-"+n.flags.fees+"-"+n.flags.leena;if(a!==this.lastResident){const o=t||this.actorPlace!==i;this.actorPlace=i,this.lastResident=a,this.placeActors(o)}}placeActors(t){const n=this.state,i=vo(n),a=new Map;for(let o=0;o<aa.length;o++){const r=lc(n,o),s=this.actors[o];if(s.g.visible=!n.flags.tunnel&&(n.inside?r===n.place:!0),!s.g.visible)continue;const l=!n.inside&&!!Lr(n,o);s.body.castShadow=s.far.castShadow=s.head.castShadow=!l,a.set(r,[...a.get(r)??[],o])}for(const[o,r]of a){const s=Fr(o),l=$n.find(f=>f.id===o),c=!n.inside&&o==="market"?r.filter(f=>[5,19,20].includes(f)):[],d=M1(l??{id:o,x:s.x,z:s.z},n.inside,r.filter(f=>!c.includes(f)),f=>aa[f].home);for(const[f,h]of d)this.actors[f].stand={x:n.inside?s.x+h.x:h.x,z:n.inside?s.z+h.z:h.z,y:0,face:h.face,pose:h.pose,seat:h.seat};for(const f of c){const h=this.actors[f];f===19&&i>=1047&&i<1095?h.stand=n.flags.room?{x:2.45,z:-7.05,y:0,face:-.2,pose:"sit",seat:.62}:{x:4.85,z:-5,y:0,face:-.2,pose:"sit",seat:.93}:f===19&&(h.stand={x:3.4,z:-2.6,y:0,face:-.6,pose:"work"}),f===20&&(h.stand={x:-6.3,z:-10.65,y:0,face:1.4,pose:"work"}),f===5&&(h.stand={x:4.5,z:-4.3,y:0,face:2.6,pose:"listen"})}}for(const o of this.actors){if(!o.g.visible||!o.stand)continue;const r=o.stand,s=Math.hypot(o.g.position.x-r.x,o.g.position.z-r.z)>12;(t||s)&&(o.g.position.set(r.x,r.y,r.z),o.yaw=r.face,o.headYaw=0,o.g.rotation.y=o.yaw,o.settle(this.drive(o,r.pose==="work"&&this.motion?"work":r.pose,0)))}this.renderer.shadowMap.needsUpdate=!0,this.shadowDue=this.clock+5}drive(t,n,i){return{mode:n,seat:t.stand?.seat,t:this.clock,dt:i,phase:t.phase,motion:this.motion,look:t.headYaw,lookUp:t.headPitch,speaking:!1}}setAimed(t,n){(typeof t=="number"?this.actors[t]:t)?.setAimed(n)}isSpeaking(t){return this.speaking===t||t===this.state.dialogue&&performance.now()/1e3<this.talkUntil}animateActor(t,n,i){if(!t.g.visible)return;const a=this.state,o=this.camera.position,r=a.inside?null:Lr(a,n),s=t.stand,l=t.g.position;let c=s?.pose??"idle",d=s?.face??t.yaw;if(r){const v=Math.hypot(r.x-l.x,r.z-l.z);v<2&&(t.phase+=v/1.35*Math.PI*2),l.set(r.x,0,r.z),d=r.yaw,c="walk"}else if(s){const v=s.x-l.x,m=s.z-l.z,u=Math.hypot(v,m);if(u>.04&&i>0){const T=Math.min(u,i*1.3);l.x+=v/u*T,l.z+=m/u*T,l.y=u<.5?s.y:0,t.phase+=T/1.35*Math.PI*2,d=Math.atan2(v,m),c="walk"}else l.y=s.y}{const v=l.x-o.x,m=l.z-o.z,u=Math.hypot(v,m);if(u<.85){const T=u>.01?.85/u:0;l.x=o.x+(T?v*T:.85),l.z=o.z+m*T}}const f=Math.hypot(o.x-l.x,o.z-l.z),h=f<4&&c!=="walk",p=this.isSpeaking(n);if(t.setLod(f>22),h){const v=Math.atan2(o.x-l.x,o.z-l.z);c!=="sit"&&(d=v,c=p?"talk":"listen");const m=ks(v-t.yaw);t.headYaw+=(xo.clamp(m,-1.2,1.2)-t.headYaw)*(1-Math.exp(-i*14)),t.headPitch+=(xo.clamp((o.y-1.6*t.g.scale.y-l.y)/Math.max(f,.5),-.4,.4)-t.headPitch)*(1-Math.exp(-i*8))}else t.headYaw+=(0-t.headYaw)*(1-Math.exp(-i*4)),t.headPitch+=(0-t.headPitch)*(1-Math.exp(-i*4));t.yaw+=ks(d-t.yaw)*(1-Math.exp(-i*(c==="walk"?10:5))),t.g.rotation.y=t.yaw,h&&(t.headYaw=xo.clamp(t.headYaw,-1.2,1.2));const g=this.drive(t,c,i);g.speaking=p,t.animate(g),t.faceTick(i,p,f<9)}look(t,n){this.paused||(this.state.yaw-=t*.004*this.sensitivity,this.state.pitch=xo.clamp(this.state.pitch-n*.003*this.sensitivity,-1.13,1.13))}allowed(t,n){if(this.state.flags.tunnel)return Math.abs(t)<1.52&&Math.abs(n)<10.3;if(this.state.inside){const i=Fr(this.state.place),a=_s($n.find(o=>o.id===this.state.place));return Math.abs(t-i.x)<a.x&&Math.abs(n-i.z)<a.z}return!Kp(t,n)}draw(t){if(this.disposing)return;const n=this.state;this.sync();const i=n.time*.17,a=vo(n),o=n.weather==="rain";this.sky.g.visible=!n.inside&&this.quality!==0,this.sky.g.position.set(n.x,0,n.z),this.sky.uniforms.time.value=n.time,this.cart.position.set(a>=1095?-11.6:4.9,0,a>=1095?39:-5),this.cart.rotation.y=a>=1095?.6:.18,this.awning.rotation.x=o&&a>=1059&&a<1095&&!n.flags.pole?.12:0,this.dog.position.set(a>=1059?4.8:-4,0,a>=1059?-6.5:5.4),this.dog.rotation.y=a>=1059?-.8:1,this.stool.rotation.z=Math.floor(n.time/1440)===0?-.08:0,this.boat.visible=Math.floor(n.time/1440)>0,this.boat.position.set(Math.floor(n.time/1440)>1?-34:-11.5,.04,Math.floor(n.time/1440)>1?18:21.3);let r=this.move.x+(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=this.move.z+(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0);if(!this.paused&&!n.chair&&(r||s)){const l=Math.max(1,Math.hypot(r,s)),c=t*2.05/l,d=(Math.cos(n.yaw)*r-Math.sin(n.yaw)*s)*c,f=(-Math.sin(n.yaw)*r-Math.cos(n.yaw)*s)*c;if(this.allowed(n.x+d,n.z)&&(n.x+=d),this.allowed(n.x,n.z+f)&&(n.z+=f),this.distance+=c,this.distance>.95&&(this.distance=0,this.onStep()),!n.inside){const h=this.nearest();h!==n.place&&(n.place=h,n.visited.includes(h)||n.visited.push(h),this.onPlace())}}this.camera.position.set(n.x,n.chair?1.12:1.68,n.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(n.pitch,n.yaw,0,"YXZ"),this.wheel.rotation.x=vo(n)<1090?i*3.1:i*.65,this.rain.visible=!n.inside&&n.weather==="rain"&&this.quality!==0&&this.motion,this.rain.visible&&this.rain.position.set(n.x,4-n.time*15%8,n.z),this.closeup=null,this.clock+=t,this.shadowDue>0&&this.clock>this.shadowDue&&(this.shadowDue=-1,this.renderer.shadowMap.needsUpdate=!0),this.actors.forEach((l,c)=>this.animateActor(l,c,t)),this.applyLight(),this.renderer.render(this.scene,this.camera)}applyLight(){const t=this.state,n=vo(t),i=C1(n,t.weather),a=U1(i),o=D1(i),r=this.scene.fog,s=this.scene.background,l=this.quality===0,c=this.mats.light;this.renderer.toneMappingExposure=i.exposure,this.sun.color.set(i.sun),this.sun.position.set(a[0]*110,a[1]*110,a[2]*110);const d=new ze(...a);d.dot(this.lastSun)<Math.cos(2*Math.PI/180)&&(this.lastSun.copy(d),this.renderer.shadowMap.needsUpdate=!0),c.emissiveIntensity=.42+1.6*i.lamps;const f=Math.max(0,Math.min(1,(i.el+3)/15));if(t.inside&&!t.flags.tunnel){this.sun.intensity=.25+.35*f*(t.weather==="rain"?.6:1),this.hemi.color.set(14205604),this.hemi.groundColor.set(2760985),this.hemi.intensity=.28+.3*f;const m=this.roomLanterns[0];this.roomLamp.intensity=l?0:9+5*(1-f),m&&this.roomLamp.position.set(m[0],m[1]+.05,m[2]),this.scene.environmentIntensity=.12,s.set(2761241),r.color.set(2761241),r.density=.02,this.renderer.toneMappingExposure=1.12;for(const u of this.lamps)u.intensity=0;return}if(this.roomLamp.intensity=0,this.scene.environmentIntensity=.55,t.flags.tunnel){this.scene.environmentIntensity=.05,this.sun.intensity=.05,this.hemi.intensity=.22;const m=new ze(-1.69,2.06,t.z>0?6.4:-6.4);this.lamps[0].position.copy(m),this.lamps[0].intensity=l?0:10;for(const u of this.lamps.slice(1))u.intensity=0;s.set(1446671),r.color.set(1446671),r.density=.05;return}this.sun.intensity=i.sunPower,this.hemi.color.set(i.hemiSky),this.hemi.groundColor.set(i.hemiGround),this.hemi.intensity=i.hemiPower,s.set(i.fog),r.color.set(i.fog),r.density=i.fogDensity;const h=this.sky.uniforms;h.haze.value.set(i.haze),h.zenith.value.set(i.top),h.light.value.set(i.glow),h.sunDir.value.set(...o);const p=(m,u)=>Math.exp(-(((n-m)/u)**2));if(h.band.value=Math.min(1,.95*p(1080,75)+.55*p(380,55)),h.cover.value=t.weather==="rain"?.95:t.weather==="wind"?.55:.2,h.night.value=Math.max(0,Math.min(1,(-i.el-4)/8)),this.updateEnvironment(n,t.weather),this.ground){const m=this.ground.material,u=t.weather==="rain";m.roughness=u?.36:.74,m.metalness=u?.12:0,m.color.set(u?9341570:12762544)}const v=!l&&i.lamps>.05?this.townLanterns.map(m=>({p:m,d:(m[0]-t.x)**2+(m[2]-t.z)**2})).sort((m,u)=>m.d-u.d).slice(0,4):[];this.lamps.forEach((m,u)=>{const T=v[u];m.intensity=T?26*i.lamps:0,T&&m.position.set(T.p[0],T.p[1]-.1,T.p[2])})}updateEnvironment(t,n){if(!this.pmrem||this.quality===0){this.scene.environment=null;return}const i=n+":"+Math.floor(t/6);if(i===this.envKey)return;this.envKey=i;const a=this.envTarget;this.envTarget=this.pmrem.fromScene(this.envScene,0,.1,400),this.scene.environment=this.envTarget.texture,a?.dispose()}sketch(){this.draw(0);const t=document.createElement("canvas");t.width=300,t.height=160;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(this.renderer.domElement,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data,o=new Float32Array(t.width*t.height);for(let r=0;r<o.length;r++)o[r]=.28*a[r*4]+.55*a[r*4+1]+.17*a[r*4+2];for(let r=0;r<t.height;r++)for(let s=0;s<t.width;s++){const l=r*t.width+s,c=Math.abs(o[l]-o[Math.max(0,l-1)])+Math.abs(o[l]-o[Math.max(0,l-t.width)]),d=Math.min(1,c/65+(o[l]<115&&(s+r)%6===0?.34:0));a[l*4]=229-136*d,a[l*4+1]=211-135*d,a[l*4+2]=170-115*d}return n.putImageData(i,0,0),t.toDataURL("image/webp",.68)}frameResident(t){this.sync();const n=this.actors[t];if(!n?.g.visible)return;const i=this.state,a=n.g.position,o=this.host.clientWidth<700,r=new Si(o?50:42,this.camera.aspect,.08,280);let s=i.x-a.x,l=i.z-a.z;const c=Math.hypot(s,l);c<.2?(s=Math.sin(n.yaw),l=Math.cos(n.yaw)):(s/=c,l/=c),n.yaw=Math.atan2(s,l),n.g.rotation.y=n.yaw,n.headYaw=0,n.headPitch=0,n.setLod(!1),n.face.sharpen(),this.talkUntil=performance.now()/1e3+2.6;const d=n.stand?.pose==="sit"?"sit":"talk";n.settle(this.drive(n,d,0)),n.g.updateMatrixWorld(!0);const f=n.bones[2].getWorldPosition(new ze);f.y+=.16*n.g.scale.y;const h=o?1.45:1.6;r.position.set(f.x+s*h+l*.16,f.y+.02,f.z+l*h-s*.16);const p=o?0:.45;r.lookAt(f.x-l*p,f.y-(o?.34:.12),f.z+s*p),r.updateProjectionMatrix(),this.closeup={id:t,cam:r},this.renderer.render(this.scene,r),this.closeRunning||(this.closeRunning=!0,this.closeLast=performance.now(),requestAnimationFrame(this.closeTick))}closeTick=t=>{const n=this.closeup;if(!n||this.disposing||!this.renderer.domElement.isConnected||!document.querySelector(".conversation")){this.closeRunning=!1;return}const i=(t-this.closeLast)/1e3;if(i>=1/24){this.closeLast=t;const a=this.actors[n.id],o=this.isSpeaking(n.id),r=a.stand?.pose==="sit"?"sit":o?"talk":"listen";this.clock+=Math.min(i,.1);const s=this.drive(a,r,Math.min(i,.1));s.speaking=o;const l=a.faceTick(Math.min(i,.1),o,!0);(this.motion||l||o)&&(a.animate(s),this.renderer.render(this.scene,n.cam))}requestAnimationFrame(this.closeTick)};dispose(){this.disposing=!0,this.ro?.disconnect(),this.windowView.dispose(),this.windowMaterial.dispose();const t=new Set,n=new Set,i=new Set;this.scene.traverse(a=>{if(a instanceof vt||a instanceof Dr){t.add(a.geometry);for(const o of Array.isArray(a.material)?a.material:[a.material]){n.add(o);for(const r of Object.values(o))r instanceof s0&&i.add(r)}}});for(const a of t)a.dispose();for(const a of n)a.dispose();for(const a of i)a.dispose();this.sun.shadow.map?.dispose(),this.envTarget?.dispose(),this.pmrem?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}nearest(){let t="market",n=1/0;for(const i of c0){const a=Ca(i,1),o=Math.hypot(this.state.x-a.x,this.state.z-a.z);o<n&&(n=o,t=i.id)}return t}doorRange(){const t=$n.find(i=>i.id===this.state.place);if(!t)return!1;const n=Ca(t,1.2);return Math.hypot(this.state.x-n.x,this.state.z-n.z)<4.6}}export{L1 as World};
