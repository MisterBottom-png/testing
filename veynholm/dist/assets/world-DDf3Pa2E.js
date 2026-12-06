import{c as T0,N as Zn,S as Vn,C as Ge,F as Fs,V as ke,R as w0,a as an,w as ha,M as Dt,W as Ya,b as _i,d as Ut,L as Ki,H as Bo,U as vi,D as Nt,B as mn,e as Ji,f as Go,p as A0,g as eo,h as Ni,i as _t,O as R0,P as mi,j as Po,k as to,E as y0,l as jt,A as C0,m as $o,n as Hn,o as Io,q as Ca,r as no,s as io,t as Os,u as P0,v as rn,x as gi,y as Ho,z as sn,G as bn,I as Ii,J as yi,K as Uo,Q as I0,T as U0,X as Vi,Y as D0,Z as N0,_ as L0,$ as F0,a0 as O0,a1 as B0,a2 as G0,a3 as H0,a4 as z0,a5 as V0,a6 as W0,a7 as k0,a8 as X0,a9 as Y0,aa as q0,ab as K0,ac as $0,ad as Mi,ae as Zo,af as ho,ag as Z0,ah as ji,ai as j0,aj as Q0,ak as J0,al as el,am as Bs,an as tl,ao as nl,ap as il,aq as ol,ar as ot,as as al,at as rl,au as sl,av as Pa,aw as Fn,ax as Do,ay as Gs,az as Hs,aA as zs,aB as Qt,aC as ll,aD as cl,aE as fl,aF as dl,aG as Vs,aH as hi,aI as ul,aJ as hl,aK as pl,aL as Ws,aM as ml,aN as ks,aO as Xs,aP as jo,aQ as Qo,aR as Jo,aS as ea,aT as gt,aU as qa,aV as Ka,aW as $a,aX as Za,aY as ja,aZ as Qa,a_ as Ja,a$ as er,b0 as tr,b1 as nr,b2 as ir,b3 as or,b4 as ar,b5 as rr,b6 as sr,b7 as lr,b8 as cr,b9 as fr,ba as dr,bb as ur,bc as hr,bd as pr,be as mr,bf as gr,bg as _r,bh as vr,bi as xr,bj as Mr,bk as pa,bl as ma,bm as ga,bn as _a,bo as va,bp as xa,bq as Ma,br as gl,bs as Sr,bt as _l,bu as Ao,bv as vl,bw as br,bx as Er,by as Sa,bz as ba,bA as Ea,bB as xl,bC as Ys,bD as Ia,bE as Ml,bF as Sl,bG as qs,bH as Tr,bI as He,bJ as wr,bK as Ks,bL as bl,bM as $s,bN as El,bO as Ar,bP as tn,bQ as Tl,bR as wl,bS as Al,bT as Rl,bU as yl,bV as Zs,bW as Cl,bX as Pl,bY as Il,bZ as Ul,b_ as Dl,b$ as js,c0 as Nl,c1 as Ll,c2 as Fl,c3 as Ol,c4 as Bl,c5 as Gl,c6 as Hl,c7 as Si,c8 as zt,c9 as dn,ca as Li,cb as Pt,cc as bt,cd as on,ce as Qs,cf as lo,cg as Ua,ch as Dn,ci as zl,cj as Vl,ck as Js,cl as Ta,cm as Rt,cn as Fi,co as zn,cp as wa,cq as e0,cr as zo,cs as t0,ct as qn,cu as Wl,cv as kl,cw as On,cx as Xl,cy as Yl,cz as Rr,cA as ql,cB as Kl,cC as $l,cD as Zl,cE as yr,cF as Cr,cG as jl,cH as ta,cI as Pr,cJ as na,cK as po,cL as Ql,cM as Ir,cN as Ur,cO as mo}from"./index-Dts2AFYp.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function n0(){let e=null,t=!1,n=null,i=null;function a(o,r){n(o,r),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function Jl(e){const t=new WeakMap;function n(s,l){const c=s.array,u=s.usage,f=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,u),s.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,c){const u=l.array,f=l.updateRanges;if(e.bindBuffer(c,s),f.length===0)e.bufferSubData(c,0,u);else{f.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<f.length;p++){const v=f[h],x=f[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,v=f.length;p<v;p++){const x=f[p];e.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=t.get(s);(!u||u.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:o,update:r}}var ec=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tc=`#ifdef USE_ALPHAHASH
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
#endif`,nc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ic=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ac=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rc=`#ifdef USE_AOMAP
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
#endif`,sc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lc=`#ifdef USE_BATCHING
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
#endif`,cc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hc=`#ifdef USE_IRIDESCENCE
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
#endif`,pc=`#ifdef USE_BUMPMAP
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
#endif`,mc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ec=`#define PI 3.141592653589793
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
} // validated`,Tc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wc=`vec3 transformedNormal = objectNormal;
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
#endif`,Ac=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ic=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uc=`#ifdef USE_ENVMAP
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
#endif`,Dc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nc=`#ifdef USE_ENVMAP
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
#endif`,Lc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fc=`#ifdef USE_ENVMAP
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
#endif`,Oc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zc=`#ifdef USE_GRADIENTMAP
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
}`,Vc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xc=`uniform bool receiveShadow;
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
#endif`,Yc=`#ifdef USE_ENVMAP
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
#endif`,qc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$c=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jc=`PhysicalMaterial material;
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
#endif`,Qc=`struct PhysicalMaterial {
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
}`,Jc=`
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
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
#endif`,_f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,Hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,td=`uniform sampler2D t2D;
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
}`,nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,id=`#ifdef ENVMAP_TYPE_CUBE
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
}`,od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ad=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`#include <common>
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
}`,sd=`#if DEPTH_PACKING == 3200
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
}`,ld=`#define DISTANCE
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
}`,cd=`#define DISTANCE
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ud=`uniform float scale;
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
}`,hd=`uniform vec3 diffuse;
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
}`,pd=`#include <common>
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#define LAMBERT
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
}`,_d=`#define LAMBERT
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
}`,vd=`#define MATCAP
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
}`,xd=`#define MATCAP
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
}`,Md=`#define NORMAL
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
}`,Sd=`#define NORMAL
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
}`,bd=`#define PHONG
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
}`,Ed=`#define PHONG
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
}`,Td=`#define STANDARD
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
}`,wd=`#define STANDARD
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
}`,Ad=`#define TOON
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
}`,Rd=`#define TOON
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
}`,yd=`uniform float size;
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
}`,Cd=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Id=`uniform vec3 color;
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
}`,Ud=`uniform float rotation;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:ec,alphahash_pars_fragment:tc,alphamap_fragment:nc,alphamap_pars_fragment:ic,alphatest_fragment:oc,alphatest_pars_fragment:ac,aomap_fragment:rc,aomap_pars_fragment:sc,batching_pars_vertex:lc,batching_vertex:cc,begin_vertex:fc,beginnormal_vertex:dc,bsdfs:uc,iridescence_fragment:hc,bumpmap_pars_fragment:pc,clipping_planes_fragment:mc,clipping_planes_pars_fragment:gc,clipping_planes_pars_vertex:_c,clipping_planes_vertex:vc,color_fragment:xc,color_pars_fragment:Mc,color_pars_vertex:Sc,color_vertex:bc,common:Ec,cube_uv_reflection_fragment:Tc,defaultnormal_vertex:wc,displacementmap_pars_vertex:Ac,displacementmap_vertex:Rc,emissivemap_fragment:yc,emissivemap_pars_fragment:Cc,colorspace_fragment:Pc,colorspace_pars_fragment:Ic,envmap_fragment:Uc,envmap_common_pars_fragment:Dc,envmap_pars_fragment:Nc,envmap_pars_vertex:Lc,envmap_physical_pars_fragment:Yc,envmap_vertex:Fc,fog_vertex:Oc,fog_pars_vertex:Bc,fog_fragment:Gc,fog_pars_fragment:Hc,gradientmap_pars_fragment:zc,lightmap_pars_fragment:Vc,lights_lambert_fragment:Wc,lights_lambert_pars_fragment:kc,lights_pars_begin:Xc,lights_toon_fragment:qc,lights_toon_pars_fragment:Kc,lights_phong_fragment:$c,lights_phong_pars_fragment:Zc,lights_physical_fragment:jc,lights_physical_pars_fragment:Qc,lights_fragment_begin:Jc,lights_fragment_maps:ef,lights_fragment_end:tf,logdepthbuf_fragment:nf,logdepthbuf_pars_fragment:of,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:rf,map_fragment:sf,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:ff,metalnessmap_fragment:df,metalnessmap_pars_fragment:uf,morphinstance_vertex:hf,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:_f,normal_fragment_begin:vf,normal_fragment_maps:xf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:bf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Rf,opaque_fragment:yf,packing:Cf,premultiplied_alpha_fragment:Pf,project_vertex:If,dithering_fragment:Uf,dithering_pars_fragment:Df,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Ff,shadowmap_pars_vertex:Of,shadowmap_vertex:Bf,shadowmask_pars_fragment:Gf,skinbase_vertex:Hf,skinning_pars_vertex:zf,skinning_vertex:Vf,skinnormal_vertex:Wf,specularmap_fragment:kf,specularmap_pars_fragment:Xf,tonemapping_fragment:Yf,tonemapping_pars_fragment:qf,transmission_fragment:Kf,transmission_pars_fragment:$f,uv_pars_fragment:Zf,uv_pars_vertex:jf,uv_vertex:Qf,worldpos_vertex:Jf,background_vert:ed,background_frag:td,backgroundCube_vert:nd,backgroundCube_frag:id,cube_vert:od,cube_frag:ad,depth_vert:rd,depth_frag:sd,distanceRGBA_vert:ld,distanceRGBA_frag:cd,equirect_vert:fd,equirect_frag:dd,linedashed_vert:ud,linedashed_frag:hd,meshbasic_vert:pd,meshbasic_frag:md,meshlambert_vert:gd,meshlambert_frag:_d,meshmatcap_vert:vd,meshmatcap_frag:xd,meshnormal_vert:Md,meshnormal_frag:Sd,meshphong_vert:bd,meshphong_frag:Ed,meshphysical_vert:Td,meshphysical_frag:wd,meshtoon_vert:Ad,meshtoon_frag:Rd,points_vert:yd,points_frag:Cd,shadow_vert:Pd,shadow_frag:Id,sprite_vert:Ud,sprite_frag:Dd},ue={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},yn={basic:{uniforms:tn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:tn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:tn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:tn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:tn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:tn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:tn([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:tn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:tn([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:tn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:tn([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:tn([ue.common,ue.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:tn([ue.lights,ue.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};yn.physical={uniforms:tn([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const go={r:0,b:0,g:0},oi=new He,Nd=new Dt;function Ld(e,t,n,i,a,o,r){const s=new Ge(0);let l=o===!0?0:1,c,u,f=null,h=0,p=null;function v(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?n:t).get(M)),M}function x(T){let M=!1;const O=v(T);O===null?d(s,l):O&&O.isColor&&(d(O,1),M=!0);const y=e.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(T,M){const O=v(M);O&&(O.isCubeTexture||O.mapping===Ho)?(u===void 0&&(u=new _t(new to(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Tr(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,B,$){this.matrixWorld.copyPosition($.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),oi.copy(M.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Nd.makeRotationFromEuler(oi)),u.material.toneMapped=Ut.getTransfer(O.colorSpace)!==gt,(f!==O||h!==O.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,f=O,h=O.version,p=e.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(c===void 0&&(c=new _t(new Qt(2,2),new rn({name:"BackgroundMaterial",uniforms:Tr(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=O,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(O.colorSpace)!==gt,O.matrixAutoUpdate===!0&&O.updateMatrix(),c.material.uniforms.uvTransform.value.copy(O.matrix),(f!==O||h!==O.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,f=O,h=O.version,p=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,M){T.getRGB(go,qs(e)),i.buffers.color.setClear(go.r,go.g,go.b,M,r)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,M=1){s.set(T),l=M,d(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(s,l)},render:x,addToRenderList:m,dispose:w}}function Fd(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=h(null);let o=a,r=!1;function s(S,N,I,W,V){let q=!1;const K=f(W,I,N);o!==K&&(o=K,c(o.object)),q=p(S,W,I,V),q&&v(S,W,I,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,M(S,N,I,W),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function u(S){return e.deleteVertexArray(S)}function f(S,N,I){const W=I.wireframe===!0;let V=i[S.id];V===void 0&&(V={},i[S.id]=V);let q=V[N.id];q===void 0&&(q={},V[N.id]=q);let K=q[W];return K===void 0&&(K=h(l()),q[W]=K),K}function h(S){const N=[],I=[],W=[];for(let V=0;V<n;V++)N[V]=0,I[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:W,object:S,attributes:{},index:null}}function p(S,N,I,W){const V=o.attributes,q=N.attributes;let K=0;const Q=I.getAttributes();for(const z in Q)if(Q[z].location>=0){const he=V[z];let xe=q[z];if(xe===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;K++}return o.attributesNum!==K||o.index!==W}function v(S,N,I,W){const V={},q=N.attributes;let K=0;const Q=I.getAttributes();for(const z in Q)if(Q[z].location>=0){let he=q[z];he===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),V[z]=xe,K++}o.attributes=V,o.attributesNum=K,o.index=W}function x(){const S=o.newAttributes;for(let N=0,I=S.length;N<I;N++)S[N]=0}function m(S){d(S,0)}function d(S,N){const I=o.newAttributes,W=o.enabledAttributes,V=o.attributeDivisors;I[S]=1,W[S]===0&&(e.enableVertexAttribArray(S),W[S]=1),V[S]!==N&&(e.vertexAttribDivisor(S,N),V[S]=N)}function w(){const S=o.newAttributes,N=o.enabledAttributes;for(let I=0,W=N.length;I<W;I++)N[I]!==S[I]&&(e.disableVertexAttribArray(I),N[I]=0)}function T(S,N,I,W,V,q,K){K===!0?e.vertexAttribIPointer(S,N,I,V,q):e.vertexAttribPointer(S,N,I,W,V,q)}function M(S,N,I,W){x();const V=W.attributes,q=I.getAttributes(),K=N.defaultAttributeValues;for(const Q in q){const z=q[Q];if(z.location>=0){let ge=V[Q];if(ge===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor)),ge!==void 0){const he=ge.normalized,xe=ge.itemSize,qe=t.get(ge);if(qe===void 0)continue;const te=qe.buffer,pe=qe.type,D=qe.bytesPerElement,R=pe===e.INT||pe===e.UNSIGNED_INT||ge.gpuType===Vs;if(ge.isInterleavedBufferAttribute){const P=ge.data,J=P.stride,ce=ge.offset;if(P.isInstancedInterleavedBuffer){for(let le=0;le<z.locationSize;le++)d(z.location+le,P.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let le=0;le<z.locationSize;le++)m(z.location+le);e.bindBuffer(e.ARRAY_BUFFER,te);for(let le=0;le<z.locationSize;le++)T(z.location+le,xe/z.locationSize,pe,he,J*D,(ce+xe/z.locationSize*le)*D,R)}else{if(ge.isInstancedBufferAttribute){for(let P=0;P<z.locationSize;P++)d(z.location+P,ge.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let P=0;P<z.locationSize;P++)m(z.location+P);e.bindBuffer(e.ARRAY_BUFFER,te);for(let P=0;P<z.locationSize;P++)T(z.location+P,xe/z.locationSize,pe,he,xe*D,xe/z.locationSize*P*D,R)}}else if(K!==void 0){const he=K[Q];if(he!==void 0)switch(he.length){case 2:e.vertexAttrib2fv(z.location,he);break;case 3:e.vertexAttrib3fv(z.location,he);break;case 4:e.vertexAttrib4fv(z.location,he);break;default:e.vertexAttrib1fv(z.location,he)}}}}w()}function O(){$();for(const S in i){const N=i[S];for(const I in N){const W=N[I];for(const V in W)u(W[V].object),delete W[V];delete N[I]}delete i[S]}}function y(S){if(i[S.id]===void 0)return;const N=i[S.id];for(const I in N){const W=N[I];for(const V in W)u(W[V].object),delete W[V];delete N[I]}delete i[S.id]}function B(S){for(const N in i){const I=i[N];if(I[S.id]===void 0)continue;const W=I[S.id];for(const V in W)u(W[V].object),delete W[V];delete I[S.id]}}function $(){b(),r=!0,o!==a&&(o=a,c(o.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:$,resetDefaultState:b,dispose:O,releaseStatesOfGeometry:y,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Od(e,t,n){let i;function a(c){i=c}function o(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function r(c,u,f){f!==0&&(e.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function s(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];n.update(p,i,1)}function l(c,u,f,h){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)r(c[v],u[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let v=0;for(let x=0;x<f;x++)v+=u[x]*h[x];n.update(v,i,1)}}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Bd(e,t,n,i){let a;function o(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(B){return!(B!==Hn&&i.convert(B)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(B){const $=B===Bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==vi&&i.convert(B)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==hi&&!$)}function l(B){if(B==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=v>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:O,maxSamples:y}}function Gd(e){const t=this;let n=null,i=0,a=!1,o=!1;const r=new ol,s=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||a;return a=h,i=f.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){const v=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=e.get(f);if(!a||v===null||v.length===0||o&&!m)o?u(null):c();else{const w=o?0:i,T=w*4;let M=d.clippingState||null;l.value=M,M=u(v,h,T,p);for(let O=0;O!==T;++O)M[O]=n[O];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,v){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const d=p+x*4,w=h.matrixWorldInverse;s.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,M=p;T!==x;++T,M+=4)r.copy(f[T]).applyMatrix4(w,s),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Hd(e){let t=new WeakMap;function n(r,s){return s===ba?r.mapping=eo:s===Ea&&(r.mapping=Ni),r}function i(r){if(r&&r.isTexture){const s=r.mapping;if(s===ba||s===Ea)if(t.has(r)){const l=t.get(r).texture;return n(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new xl(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",a),n(c.texture,r.mapping)}else return null}}return r}function a(r){const s=r.target;s.removeEventListener("dispose",a);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Ui=4,Dr=[.125,.215,.35,.446,.526,.582],di=20,ia=new R0,Nr=new Ge;let oa=null,aa=0,ra=0,sa=!1;const fi=(1+Math.sqrt(5))/2,Ei=1/fi,Lr=[new ke(-fi,Ei,0),new ke(fi,Ei,0),new ke(-Ei,0,fi),new ke(Ei,0,fi),new ke(0,fi,-Ei),new ke(0,fi,Ei),new ke(-1,1,-1),new ke(1,1,-1),new ke(-1,1,1),new ke(1,1,1)],zd=new ke;class Aa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,a=100,o={}){const{size:r=256,position:s=zd}=o;oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Br(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Or(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,aa,ra),this._renderer.xr.enabled=sa,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===eo||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:Bo,format:Hn,colorSpace:Go,depthBuffer:!1},a=Fr(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fr(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vd(o)),this._blurMaterial=Wd(o,t,n)}return a}_compileMaterial(t){const n=new _t(this._lodPlanes[0],t);this._renderer.compile(n,ia)}_sceneToCubeUV(t,n,i,a,o){const l=new mi(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Nr),f.toneMapping=Zn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null));const x=new Po({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new _t(new to,x);let d=!1;const w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,d=!0):(x.color.copy(Nr),d=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[T],o.y,o.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[T],o.z)):(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[T]));const O=this._cubeSize;_o(a,M*O,T>2?O:0,O,O),f.setRenderTarget(a),d&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=w}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===eo||t.mapping===Ni;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Br()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Or());const o=a?this._cubemapMaterial:this._equirectMaterial,r=new _t(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=t;const l=this._cubeSize;_o(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,ia)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let o=1;o<a;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Lr[(a-o-1)%Lr.length];this._blur(t,o-1,o,r,s)}n.autoClear=i}_blur(t,n,i,a,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,a,"latitudinal",o),this._halfBlur(r,t,i,i,a,"longitudinal",o)}_halfBlur(t,n,i,a,o,r,s){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new _t(this._lodPlanes[a],c),h=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*di-1),x=o/v,m=isFinite(o)?1+Math.floor(u*x):di;m>di&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const d=[];let w=0;for(let B=0;B<di;++B){const $=B/x,b=Math.exp(-$*$/2);d.push(b),B===0?w+=b:B<m&&(w+=2*b)}for(let B=0;B<d.length;B++)d[B]=d[B]/w;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=r==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:T}=this;h.dTheta.value=v,h.mipInt.value=T-i;const M=this._sizeLods[a],O=3*M*(a>T-Ui?a-T+Ui:0),y=4*(this._cubeSize-M);_o(n,O,y,3*M,2*M),l.setRenderTarget(n),l.render(f,ia)}}function Vd(e){const t=[],n=[],i=[];let a=e;const o=e-Ui+1+Dr.length;for(let r=0;r<o;r++){const s=Math.pow(2,a);n.push(s);let l=1/s;r>e-Ui?l=Dr[r-e+Ui-1]:r===0&&(l=0),i.push(l);const c=1/(s-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,x=3,m=2,d=1,w=new Float32Array(x*v*p),T=new Float32Array(m*v*p),M=new Float32Array(d*v*p);for(let y=0;y<p;y++){const B=y%3*2/3-1,$=y>2?0:-1,b=[B,$,0,B+2/3,$,0,B+2/3,$+1,0,B,$,0,B+2/3,$+1,0,B,$+1,0];w.set(b,x*v*y),T.set(h,m*v*y);const S=[y,y,y,y,y,y];M.set(S,d*v*y)}const O=new sn;O.setAttribute("position",new bn(w,x)),O.setAttribute("uv",new bn(T,m)),O.setAttribute("faceIndex",new bn(M,d)),t.push(O),a>Ui&&a--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Fr(e,t,n){const i=new _i(e,t,n);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function Wd(e,t,n){const i=new Float32Array(di),a=new ke(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Da(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Or(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Br(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function kd(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===ba||l===Ea,u=l===eo||l===Ni;if(c||u){let f=t.get(s);const h=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return n===null&&(n=new Aa(e)),f=c?n.fromEquirectangular(s,f):n.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),f.texture;if(f!==void 0)return f.texture;{const p=s.image;return c&&p&&p.height>0||u&&p&&a(p)?(n===null&&(n=new Aa(e)),f=c?n.fromEquirectangular(s):n.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,t.set(s,f),s.addEventListener("dispose",o),f.texture):null}}}return s}function a(s){let l=0;const c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function Xd(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&ha("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Yd(e,t,n,i){const a={},o=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const v in h.attributes)t.remove(h.attributes[v]);h.removeEventListener("dispose",r),delete a[h.id];const p=o.get(h);p&&(t.remove(p),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function s(f,h){return a[h.id]===!0||(h.addEventListener("dispose",r),a[h.id]=!0,n.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)t.update(h[p],e.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,v=f.attributes.position;let x=0;if(p!==null){const w=p.array;x=p.version;for(let T=0,M=w.length;T<M;T+=3){const O=w[T+0],y=w[T+1],B=w[T+2];h.push(O,y,y,B,B,O)}}else if(v!==void 0){const w=v.array;x=v.version;for(let T=0,M=w.length/3-1;T<M;T+=3){const O=T+0,y=T+1,B=T+2;h.push(O,y,y,B,B,O)}}else return;const m=new(El(h)?bl:$s)(h,1);m.version=x;const d=o.get(f);d&&t.remove(d),o.set(f,m)}function u(f){const h=o.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return o.get(f)}return{get:s,update:l,getWireframeAttribute:u}}function qd(e,t,n){let i;function a(h){i=h}let o,r;function s(h){o=h.type,r=h.bytesPerElement}function l(h,p){e.drawElements(i,p,o,h*r),n.update(p,i,1)}function c(h,p,v){v!==0&&(e.drawElementsInstanced(i,p,o,h*r,v),n.update(p,i,v))}function u(h,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,h,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];n.update(m,i,1)}function f(h,p,v,x){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/r,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,h,0,x,0,v);let d=0;for(let w=0;w<v;w++)d+=p[w]*x[w];n.update(d,i,1)}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Kd(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=s*(o/3);break;case e.LINES:n.lines+=s*(o/2);break;case e.LINE_STRIP:n.lines+=s*(o-1);break;case e.LINE_LOOP:n.lines+=s*o;break;case e.POINTS:n.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function $d(e,t,n){const i=new WeakMap,a=new an;function o(r,s,l){const c=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(s);if(h===void 0||h.count!==f){let b=function(){B.dispose(),i.delete(s),s.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();const p=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],w=s.morphAttributes.color||[];let T=0;p===!0&&(T=1),v===!0&&(T=2),x===!0&&(T=3);let M=s.attributes.position.count*T,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*O*4*f),B=new Ys(y,M,O,f);B.type=hi,B.needsUpdate=!0;const $=T*4;for(let S=0;S<f;S++){const N=m[S],I=d[S],W=w[S],V=M*O*4*S;for(let q=0;q<N.count;q++){const K=q*$;p===!0&&(a.fromBufferAttribute(N,q),y[V+K+0]=a.x,y[V+K+1]=a.y,y[V+K+2]=a.z,y[V+K+3]=0),v===!0&&(a.fromBufferAttribute(I,q),y[V+K+4]=a.x,y[V+K+5]=a.y,y[V+K+6]=a.z,y[V+K+7]=0),x===!0&&(a.fromBufferAttribute(W,q),y[V+K+8]=a.x,y[V+K+9]=a.y,y[V+K+10]=a.z,y[V+K+11]=W.itemSize===4?a.w:1)}}h={count:f,texture:B,size:new jt(M,O)},i.set(s,h),s.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const v=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:o}}function Zd(e,t,n,i){let a=new WeakMap;function o(l){const c=i.render.frame,u=l.geometry,f=t.get(l,u);if(a.get(f)!==c&&(t.update(f),a.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;a.get(h)!==c&&(h.update(),a.set(h,c))}return f}function r(){a=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:r}}const i0=new js,Gr=new Os(1,1),o0=new Ys,a0=new Dl,r0=new Ul,Hr=[],zr=[],Vr=new Float32Array(16),Wr=new Float32Array(9),kr=new Float32Array(4);function Bi(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let o=Hr[a];if(o===void 0&&(o=new Float32Array(a),Hr[a]=o),t!==0){i.toArray(o,0);for(let r=1,s=0;r!==t;++r)s+=n,e[r].toArray(o,s)}return o}function Lt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Vo(e,t){let n=zr[t];n===void 0&&(n=new Int32Array(t),zr[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function jd(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qd(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lt(n,t))return;e.uniform2fv(this.addr,t),Ft(n,t)}}function Jd(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Lt(n,t))return;e.uniform3fv(this.addr,t),Ft(n,t)}}function eu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lt(n,t))return;e.uniform4fv(this.addr,t),Ft(n,t)}}function tu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ft(n,t)}else{if(Lt(n,i))return;kr.set(i),e.uniformMatrix2fv(this.addr,!1,kr),Ft(n,i)}}function nu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ft(n,t)}else{if(Lt(n,i))return;Wr.set(i),e.uniformMatrix3fv(this.addr,!1,Wr),Ft(n,i)}}function iu(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ft(n,t)}else{if(Lt(n,i))return;Vr.set(i),e.uniformMatrix4fv(this.addr,!1,Vr),Ft(n,i)}}function ou(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function au(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lt(n,t))return;e.uniform2iv(this.addr,t),Ft(n,t)}}function ru(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lt(n,t))return;e.uniform3iv(this.addr,t),Ft(n,t)}}function su(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lt(n,t))return;e.uniform4iv(this.addr,t),Ft(n,t)}}function lu(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lt(n,t))return;e.uniform2uiv(this.addr,t),Ft(n,t)}}function fu(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lt(n,t))return;e.uniform3uiv(this.addr,t),Ft(n,t)}}function du(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lt(n,t))return;e.uniform4uiv(this.addr,t),Ft(n,t)}}function uu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?(Gr.compareFunction=Bs,o=Gr):o=i0,n.setTexture2D(t||o,a)}function hu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||a0,a)}function pu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||r0,a)}function mu(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||o0,a)}function gu(e){switch(e){case 5126:return jd;case 35664:return Qd;case 35665:return Jd;case 35666:return eu;case 35674:return tu;case 35675:return nu;case 35676:return iu;case 5124:case 35670:return ou;case 35667:case 35671:return au;case 35668:case 35672:return ru;case 35669:case 35673:return su;case 5125:return lu;case 36294:return cu;case 36295:return fu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return hu;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}}function _u(e,t){e.uniform1fv(this.addr,t)}function vu(e,t){const n=Bi(t,this.size,2);e.uniform2fv(this.addr,n)}function xu(e,t){const n=Bi(t,this.size,3);e.uniform3fv(this.addr,n)}function Mu(e,t){const n=Bi(t,this.size,4);e.uniform4fv(this.addr,n)}function Su(e,t){const n=Bi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bu(e,t){const n=Bi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Eu(e,t){const n=Bi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tu(e,t){e.uniform1iv(this.addr,t)}function wu(e,t){e.uniform2iv(this.addr,t)}function Au(e,t){e.uniform3iv(this.addr,t)}function Ru(e,t){e.uniform4iv(this.addr,t)}function yu(e,t){e.uniform1uiv(this.addr,t)}function Cu(e,t){e.uniform2uiv(this.addr,t)}function Pu(e,t){e.uniform3uiv(this.addr,t)}function Iu(e,t){e.uniform4uiv(this.addr,t)}function Uu(e,t,n){const i=this.cache,a=t.length,o=Vo(n,a);Lt(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTexture2D(t[r]||i0,o[r])}function Du(e,t,n){const i=this.cache,a=t.length,o=Vo(n,a);Lt(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||a0,o[r])}function Nu(e,t,n){const i=this.cache,a=t.length,o=Vo(n,a);Lt(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTextureCube(t[r]||r0,o[r])}function Lu(e,t,n){const i=this.cache,a=t.length,o=Vo(n,a);Lt(i,o)||(e.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||o0,o[r])}function Fu(e){switch(e){case 5126:return _u;case 35664:return vu;case 35665:return xu;case 35666:return Mu;case 35674:return Su;case 35675:return bu;case 35676:return Eu;case 5124:case 35670:return Tu;case 35667:case 35671:return wu;case 35668:case 35672:return Au;case 35669:case 35673:return Ru;case 5125:return yu;case 36294:return Cu;case 36295:return Pu;case 36296:return Iu;case 35678:case 36198:case 36298:case 36306:case 35682:return Uu;case 35679:case 36299:case 36307:return Du;case 35680:case 36300:case 36308:case 36293:return Nu;case 36289:case 36303:case 36311:case 36292:return Lu}}class Ou{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=gu(n.type)}}class Bu{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Fu(n.type)}}class Gu{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let o=0,r=a.length;o!==r;++o){const s=a[o];s.setValue(t,n[s.id],i)}}}const la=/(\w+)(\])?(\[|\.)?/g;function Xr(e,t){e.seq.push(t),e.map[t.id]=t}function Hu(e,t,n){const i=e.name,a=i.length;for(la.lastIndex=0;;){const o=la.exec(i),r=la.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&r+2===a){Xr(n,c===void 0?new Ou(s,e,t):new Bu(s,e,t));break}else{let f=n.map[s];f===void 0&&(f=new Gu(s),Xr(n,f)),n=f}}}class Ro{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(n,a),r=t.getUniformLocation(n,o.name);Hu(o,r,this)}}setValue(t,n,i,a){const o=this.map[n];o!==void 0&&o.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let o=0,r=n.length;o!==r;++o){const s=n[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,o=t.length;a!==o;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function Yr(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const zu=37297;let Vu=0;function Wu(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let r=a;r<o;r++){const s=r+1;i.push(`${s===t?">":" "} ${s}: ${n[r]}`)}return i.join(`
`)}const qr=new ot;function ku(e){Ut._getMatrix(qr,Ut.workingColorSpace,e);const t=`mat3( ${qr.elements.map(n=>n.toFixed(4))} )`;switch(Ut.getTransfer(e)){case Ks:return[t,"LinearTransferOETF"];case gt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Kr(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=(e.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const s=parseInt(r[1]);return n.toUpperCase()+`

`+o+`

`+Wu(e.getShaderSource(t),s)}else return o}function Xu(e,t){const n=ku(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Yu(e,t){let n;switch(t){case Il:n="Linear";break;case Pl:n="Reinhard";break;case Cl:n="Cineon";break;case Zs:n="ACESFilmic";break;case yl:n="AgX";break;case Rl:n="Neutral";break;case Al:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const vo=new ke;function qu(){Ut.getLuminanceCoefficients(vo);const e=vo.x.toFixed(4),t=vo.y.toFixed(4),n=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ku(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($i).join(`
`)}function $u(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Zu(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=e.getActiveAttrib(t,a),r=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),n[r]={type:o.type,location:e.getAttribLocation(t,r),locationSize:s}}return n}function $i(e){return e!==""}function $r(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ju=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(e){return e.replace(ju,Ju)}const Qu=new Map;function Ju(e,t){let n=Ye[t];if(n===void 0){const i=Qu.get(t);if(i!==void 0)n=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ra(n)}const eh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jr(e){return e.replace(eh,th)}function th(e,t,n,i){let a="";for(let o=parseInt(t);o<parseInt(n);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Qr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function nh(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Pa?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function ih(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case eo:case Ni:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oh(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ni:t="ENVMAP_MODE_REFRACTION";break}return t}function ah(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Fl:t="ENVMAP_BLENDING_MIX";break;case Ll:t="ENVMAP_BLENDING_ADD";break}return t}function rh(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function sh(e,t,n,i){const a=e.getContext(),o=n.defines;let r=n.vertexShader,s=n.fragmentShader;const l=nh(n),c=ih(n),u=oh(n),f=ah(n),h=rh(n),p=Ku(n),v=$u(o),x=a.createProgram();let m,d,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter($i).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter($i).join(`
`),d.length>0&&(d+=`
`)):(m=[Qr(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($i).join(`
`),d=[Qr(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zn?"#define TONE_MAPPING":"",n.toneMapping!==Zn?Ye.tonemapping_pars_fragment:"",n.toneMapping!==Zn?Yu("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Xu("linearToOutputTexel",n.outputColorSpace),qu(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter($i).join(`
`)),r=Ra(r),r=$r(r,n),r=Zr(r,n),s=Ra(s),s=$r(s,n),s=Zr(s,n),r=jr(r),s=jr(s),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===Ar?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ar?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=w+m+r,M=w+d+s,O=Yr(a,a.VERTEX_SHADER,T),y=Yr(a,a.FRAGMENT_SHADER,M);a.attachShader(x,O),a.attachShader(x,y),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function B(N){if(e.debug.checkShaderErrors){const I=a.getProgramInfoLog(x)||"",W=a.getShaderInfoLog(O)||"",V=a.getShaderInfoLog(y)||"",q=I.trim(),K=W.trim(),Q=V.trim();let z=!0,ge=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,x,O,y);else{const he=Kr(a,O,"vertex"),xe=Kr(a,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+he+`
`+xe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(K===""||Q==="")&&(ge=!1);ge&&(N.diagnostics={runnable:z,programLog:q,vertexShader:{log:K,prefix:m},fragmentShader:{log:Q,prefix:d}})}a.deleteShader(O),a.deleteShader(y),$=new Ro(a,x),b=Zu(a,x)}let $;this.getUniforms=function(){return $===void 0&&B(this),$};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(x,zu)),S},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vu++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=y,this}let lh=0;class ch{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new fh(t),n.set(t,i)),i}}class fh{constructor(t){this.id=lh++,this.code=t,this.usedTimes=0}}function dh(e,t,n,i,a,o,r){const s=new Tl,l=new ch,c=new Set,u=[],f=a.logarithmicDepthBuffer,h=a.vertexTextures;let p=a.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,N,I,W){const V=I.fog,q=W.geometry,K=b.isMeshStandardMaterial?I.environment:null,Q=(b.isMeshStandardMaterial?n:t).get(b.envMap||K),z=Q&&Q.mapping===Ho?Q.image.height:null,ge=v[b.type];b.precision!==null&&(p=a.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=he!==void 0?he.length:0;let qe=0;q.morphAttributes.position!==void 0&&(qe=1),q.morphAttributes.normal!==void 0&&(qe=2),q.morphAttributes.color!==void 0&&(qe=3);let te,pe,D,R;if(ge){const rt=yn[ge];te=rt.vertexShader,pe=rt.fragmentShader}else te=b.vertexShader,pe=b.fragmentShader,l.update(b),D=l.getVertexShaderID(b),R=l.getFragmentShaderID(b);const P=e.getRenderTarget(),J=e.state.buffers.depth.getReversed(),ce=W.isInstancedMesh===!0,le=W.isBatchedMesh===!0,Ie=!!b.map,at=!!b.matcap,A=!!Q,dt=!!b.aoMap,Be=!!b.lightMap,Ne=!!b.bumpMap,Ee=!!b.normalMap,vt=!!b.displacementMap,Ae=!!b.emissiveMap,Xe=!!b.metalnessMap,Ot=!!b.roughnessMap,yt=b.anisotropy>0,E=b.clearcoat>0,g=b.dispersion>0,G=b.iridescence>0,j=b.sheen>0,ie=b.transmission>0,Z=yt&&!!b.anisotropyMap,Pe=E&&!!b.clearcoatMap,fe=E&&!!b.clearcoatNormalMap,Re=E&&!!b.clearcoatRoughnessMap,ye=G&&!!b.iridescenceMap,re=G&&!!b.iridescenceThicknessMap,ve=j&&!!b.sheenColorMap,Fe=j&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,me=!!b.specularColorMap,We=!!b.specularIntensityMap,C=ie&&!!b.transmissionMap,se=ie&&!!b.thicknessMap,de=!!b.gradientMap,be=!!b.alphaMap,oe=b.alphaTest>0,ee=!!b.alphaHash,we=!!b.extensions;let Ve=Zn;b.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=e.toneMapping);const ht={shaderID:ge,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:pe,defines:b.defines,customVertexShaderID:D,customFragmentShaderID:R,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:le,batchingColor:le&&W._colorsTexture!==null,instancing:ce,instancingColor:ce&&W.instanceColor!==null,instancingMorph:ce&&W.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:P===null?e.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Go,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:at,envMap:A,envMapMode:A&&Q.mapping,envMapCubeUVHeight:z,aoMap:dt,lightMap:Be,bumpMap:Ne,normalMap:Ee,displacementMap:h&&vt,emissiveMap:Ae,normalMapObjectSpace:Ee&&b.normalMapType===Sl,normalMapTangentSpace:Ee&&b.normalMapType===Ml,metalnessMap:Xe,roughnessMap:Ot,anisotropy:yt,anisotropyMap:Z,clearcoat:E,clearcoatMap:Pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Re,dispersion:g,iridescence:G,iridescenceMap:ye,iridescenceThicknessMap:re,sheen:j,sheenColorMap:ve,sheenRoughnessMap:Fe,specularMap:Ce,specularColorMap:me,specularIntensityMap:We,transmission:ie,transmissionMap:C,thicknessMap:se,gradientMap:de,opaque:b.transparent===!1&&b.blending===Ao&&b.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:ee,combine:b.combine,mapUv:Ie&&x(b.map.channel),aoMapUv:dt&&x(b.aoMap.channel),lightMapUv:Be&&x(b.lightMap.channel),bumpMapUv:Ne&&x(b.bumpMap.channel),normalMapUv:Ee&&x(b.normalMap.channel),displacementMapUv:vt&&x(b.displacementMap.channel),emissiveMapUv:Ae&&x(b.emissiveMap.channel),metalnessMapUv:Xe&&x(b.metalnessMap.channel),roughnessMapUv:Ot&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:Pe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(b.sheenRoughnessMap.channel),specularMapUv:Ce&&x(b.specularMap.channel),specularColorMapUv:me&&x(b.specularColorMap.channel),specularIntensityMapUv:We&&x(b.specularIntensityMap.channel),transmissionMapUv:C&&x(b.transmissionMap.channel),thicknessMapUv:se&&x(b.thicknessMap.channel),alphaMapUv:be&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ee||yt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!q.attributes.uv&&(Ie||be),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:W.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&Ut.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Ae&&b.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nt,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:we&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&b.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)S.push(N),S.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(w(S,b),T(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function w(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function T(b,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),S.gradientMap&&s.enable(22),b.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),b.push(s.mask)}function M(b){const S=v[b.type];let N;if(S){const I=yn[S];N=Ia.clone(I.uniforms)}else N=b.uniforms;return N}function O(b,S){let N;for(let I=0,W=u.length;I<W;I++){const V=u[I];if(V.cacheKey===S){N=V,++N.usedTimes;break}}return N===void 0&&(N=new sh(e,S,b,o),u.push(N)),N}function y(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function B(b){l.remove(b)}function $(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:O,releaseProgram:y,releaseShaderCache:B,programs:u,dispose:$}}function uh(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let s=e.get(r);return s===void 0&&(s={},e.set(r,s)),s}function i(r){e.delete(r)}function a(r,s,l){e.get(r)[s]=l}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:o}}function hh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Jr(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function es(){const e=[];let t=0;const n=[],i=[],a=[];function o(){t=0,n.length=0,i.length=0,a.length=0}function r(f,h,p,v,x,m){let d=e[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:v,renderOrder:f.renderOrder,z:x,group:m},e[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function s(f,h,p,v,x,m){const d=r(f,h,p,v,x,m);p.transmission>0?i.push(d):p.transparent===!0?a.push(d):n.push(d)}function l(f,h,p,v,x,m){const d=r(f,h,p,v,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?a.unshift(d):n.unshift(d)}function c(f,h){n.length>1&&n.sort(f||hh),i.length>1&&i.sort(h||Jr),a.length>1&&a.sort(h||Jr)}function u(){for(let f=t,h=e.length;f<h;f++){const p=e[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:a,init:o,push:s,unshift:l,finish:u,sort:c}}function ph(){let e=new WeakMap;function t(i,a){const o=e.get(i);let r;return o===void 0?(r=new es,e.set(i,[r])):a>=o.length?(r=new es,o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function mh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new ke,color:new Ge};break;case"SpotLight":n={position:new ke,direction:new ke,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ke,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ke,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[t.id]=n,n}}}function gh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let _h=0;function vh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function xh(e){const t=new mh,n=gh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ke);const a=new ke,o=new Dt,r=new Dt;function s(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,v=0,x=0,m=0,d=0,w=0,T=0,M=0,O=0,y=0,B=0;c.sort(vh);for(let b=0,S=c.length;b<S;b++){const N=c[b],I=N.color,W=N.intensity,V=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=I.r*W,f+=I.g*W,h+=I.b*W;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],W);B++}else if(N.isDirectionalLight){const K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,z=n.get(N);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=N.shadow.matrix,w++}i.directional[p]=K,p++}else if(N.isSpotLight){const K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(I).multiplyScalar(W),K.distance=V,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[x]=K;const Q=N.shadow;if(N.map&&(i.spotLightMap[O]=N.map,O++,Q.updateMatrices(N),N.castShadow&&y++),i.spotLightMatrix[x]=Q.matrix,N.castShadow){const z=n.get(N);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=q,M++}x++}else if(N.isRectAreaLight){const K=t.get(N);K.color.copy(I).multiplyScalar(W),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=K,m++}else if(N.isPointLight){const K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){const Q=N.shadow,z=n.get(N);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,i.pointShadow[v]=z,i.pointShadowMap[v]=q,i.pointShadowMatrix[v]=N.shadow.matrix,T++}i.point[v]=K,v++}else if(N.isHemisphereLight){const K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(W),K.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[d]=K,d++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const $=i.hash;($.directionalLength!==p||$.pointLength!==v||$.spotLength!==x||$.rectAreaLength!==m||$.hemiLength!==d||$.numDirectionalShadows!==w||$.numPointShadows!==T||$.numSpotShadows!==M||$.numSpotMaps!==O||$.numLightProbes!==B)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+O-y,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=B,$.directionalLength=p,$.pointLength=v,$.spotLength=x,$.rectAreaLength=m,$.hemiLength=d,$.numDirectionalShadows=w,$.numPointShadows=T,$.numSpotShadows=M,$.numSpotMaps=O,$.numLightProbes=B,i.version=_h++)}function l(c,u){let f=0,h=0,p=0,v=0,x=0;const m=u.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){const T=c[d];if(T.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),f++}else if(T.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),r.identity(),o.copy(T.matrixWorld),o.premultiply(m),r.extractRotation(o),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(T.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:s,setupView:l,state:i}}function ts(e){const t=new xh(e),n=[],i=[];function a(u){c.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function r(u){i.push(u)}function s(){t.setup(n)}function l(u){t.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:r}}function Mh(e){let t=new WeakMap;function n(a,o=0){const r=t.get(a);let s;return r===void 0?(s=new ts(e),t.set(a,[s])):o>=r.length?(s=new ts(e),r.push(s)):s=r[o],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Sh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bh=`uniform sampler2D shadow_pass;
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
}`;function Eh(e,t,n){let i=new Fs;const a=new jt,o=new jt,r=new an,s=new al({depthPacking:rl}),l=new sl,c={},u=n.maxTextureSize,f={[Ji]:mn,[mn]:Ji,[Nt]:Nt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Sh,fragmentShader:bh}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new sn;v.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _t(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let d=this.type;this.render=function(y,B,$){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const b=e.getRenderTarget(),S=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),I=e.state;I.setBlending(gi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const W=d!==Fn&&this.type===Fn,V=d===Fn&&this.type!==Fn;for(let q=0,K=y.length;q<K;q++){const Q=y[q],z=Q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);const ge=z.getFrameExtents();if(a.multiply(ge),o.copy(z.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(o.x=Math.floor(u/ge.x),a.x=o.x*ge.x,z.mapSize.x=o.x),a.y>u&&(o.y=Math.floor(u/ge.y),a.y=o.y*ge.y,z.mapSize.y=o.y)),z.map===null||W===!0||V===!0){const xe=this.type!==Fn?{minFilter:ji,magFilter:ji}:{};z.map!==null&&z.map.dispose(),z.map=new _i(a.x,a.y,xe),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const he=z.getViewportCount();for(let xe=0;xe<he;xe++){const qe=z.getViewport(xe);r.set(o.x*qe.x,o.y*qe.y,o.x*qe.z,o.y*qe.w),I.viewport(r),z.updateMatrices(Q,xe),i=z.getFrustum(),M(B,$,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Fn&&w(z,$),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(b,S,N)};function w(y,B){const $=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new _i(a.x,a.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,e.setRenderTarget(y.mapPass),e.clear(),e.renderBufferDirect(B,null,$,h,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,e.setRenderTarget(y.map),e.clear(),e.renderBufferDirect(B,null,$,p,x,null)}function T(y,B,$,b){let S=null;const N=$.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)S=N;else if(S=$.isPointLight===!0?l:s,e.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const I=S.uuid,W=B.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let q=V[W];q===void 0&&(q=S.clone(),V[W]=q,B.addEventListener("dispose",O)),S=q}if(S.visible=B.visible,S.wireframe=B.wireframe,b===Fn?S.side=B.shadowSide!==null?B.shadowSide:B.side:S.side=B.shadowSide!==null?B.shadowSide:f[B.side],S.alphaMap=B.alphaMap,S.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,S.map=B.map,S.clipShadows=B.clipShadows,S.clippingPlanes=B.clippingPlanes,S.clipIntersection=B.clipIntersection,S.displacementMap=B.displacementMap,S.displacementScale=B.displacementScale,S.displacementBias=B.displacementBias,S.wireframeLinewidth=B.wireframeLinewidth,S.linewidth=B.linewidth,$.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=e.properties.get(S);I.light=$}return S}function M(y,B,$,b,S){if(y.visible===!1)return;if(y.layers.test(B.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Fn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld);const W=t.update(y),V=y.material;if(Array.isArray(V)){const q=W.groups;for(let K=0,Q=q.length;K<Q;K++){const z=q[K],ge=V[z.materialIndex];if(ge&&ge.visible){const he=T(y,ge,b,S);y.onBeforeShadow(e,y,B,$,W,he,z),e.renderBufferDirect($,null,W,he,y,z),y.onAfterShadow(e,y,B,$,W,he,z)}}}else if(V.visible){const q=T(y,V,b,S);y.onBeforeShadow(e,y,B,$,W,q,null),e.renderBufferDirect($,null,W,q,y,null),y.onAfterShadow(e,y,B,$,W,q,null)}}const I=y.children;for(let W=0,V=I.length;W<V;W++)M(I[W],B,$,b,S)}function O(y){y.target.removeEventListener("dispose",O);for(const $ in c){const b=c[$],S=y.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Th={[Ma]:xa,[va]:ma,[_a]:pa,[Uo]:ga,[xa]:Ma,[ma]:va,[pa]:_a,[ga]:Uo};function wh(e,t){function n(){let C=!1;const se=new an;let de=null;const be=new an(0,0,0,0);return{setMask:function(oe){de!==oe&&!C&&(e.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){C=oe},setClear:function(oe,ee,we,Ve,ht){ht===!0&&(oe*=Ve,ee*=Ve,we*=Ve),se.set(oe,ee,we,Ve),be.equals(se)===!1&&(e.clearColor(oe,ee,we,Ve),be.copy(se))},reset:function(){C=!1,de=null,be.set(-1,0,0,0)}}}function i(){let C=!1,se=!1,de=null,be=null,oe=null;return{setReversed:function(ee){if(se!==ee){const we=t.get("EXT_clip_control");ee?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),se=ee;const Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return se},setTest:function(ee){ee?P(e.DEPTH_TEST):J(e.DEPTH_TEST)},setMask:function(ee){de!==ee&&!C&&(e.depthMask(ee),de=ee)},setFunc:function(ee){if(se&&(ee=Th[ee]),be!==ee){switch(ee){case Ma:e.depthFunc(e.NEVER);break;case xa:e.depthFunc(e.ALWAYS);break;case va:e.depthFunc(e.LESS);break;case Uo:e.depthFunc(e.LEQUAL);break;case _a:e.depthFunc(e.EQUAL);break;case ga:e.depthFunc(e.GEQUAL);break;case ma:e.depthFunc(e.GREATER);break;case pa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=ee}},setLocked:function(ee){C=ee},setClear:function(ee){oe!==ee&&(se&&(ee=1-ee),e.clearDepth(ee),oe=ee)},reset:function(){C=!1,de=null,be=null,oe=null,se=!1}}}function a(){let C=!1,se=null,de=null,be=null,oe=null,ee=null,we=null,Ve=null,ht=null;return{setTest:function(rt){C||(rt?P(e.STENCIL_TEST):J(e.STENCIL_TEST))},setMask:function(rt){se!==rt&&!C&&(e.stencilMask(rt),se=rt)},setFunc:function(rt,Nn,Tn){(de!==rt||be!==Nn||oe!==Tn)&&(e.stencilFunc(rt,Nn,Tn),de=rt,be=Nn,oe=Tn)},setOp:function(rt,Nn,Tn){(ee!==rt||we!==Nn||Ve!==Tn)&&(e.stencilOp(rt,Nn,Tn),ee=rt,we=Nn,Ve=Tn)},setLocked:function(rt){C=rt},setClear:function(rt){ht!==rt&&(e.clearStencil(rt),ht=rt)},reset:function(){C=!1,se=null,de=null,be=null,oe=null,ee=null,we=null,Ve=null,ht=null}}}const o=new n,r=new i,s=new a,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,p=[],v=null,x=!1,m=null,d=null,w=null,T=null,M=null,O=null,y=null,B=new Ge(0,0,0),$=0,b=!1,S=null,N=null,I=null,W=null,V=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Q=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),K=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),K=Q>=2);let ge=null,he={};const xe=e.getParameter(e.SCISSOR_BOX),qe=e.getParameter(e.VIEWPORT),te=new an().fromArray(xe),pe=new an().fromArray(qe);function D(C,se,de,be){const oe=new Uint8Array(4),ee=e.createTexture();e.bindTexture(C,ee),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<de;we++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,oe):e.texImage2D(se+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ee}const R={};R[e.TEXTURE_2D]=D(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=D(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=D(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=D(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),P(e.DEPTH_TEST),r.setFunc(Uo),Ne(!1),Ee(Sr),P(e.CULL_FACE),dt(gi);function P(C){u[C]!==!0&&(e.enable(C),u[C]=!0)}function J(C){u[C]!==!1&&(e.disable(C),u[C]=!1)}function ce(C,se){return f[C]!==se?(e.bindFramebuffer(C,se),f[C]=se,C===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=se),C===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=se),!0):!1}function le(C,se){let de=p,be=!1;if(C){de=h.get(se),de===void 0&&(de=[],h.set(se,de));const oe=C.textures;if(de.length!==oe.length||de[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,we=oe.length;ee<we;ee++)de[ee]=e.COLOR_ATTACHMENT0+ee;de.length=oe.length,be=!0}}else de[0]!==e.BACK&&(de[0]=e.BACK,be=!0);be&&e.drawBuffers(de)}function Ie(C){return v!==C?(e.useProgram(C),v=C,!0):!1}const at={[Vi]:e.FUNC_ADD,[U0]:e.FUNC_SUBTRACT,[I0]:e.FUNC_REVERSE_SUBTRACT};at[Bl]=e.MIN,at[Gl]=e.MAX;const A={[q0]:e.ZERO,[Y0]:e.ONE,[X0]:e.SRC_COLOR,[k0]:e.SRC_ALPHA,[W0]:e.SRC_ALPHA_SATURATE,[V0]:e.DST_COLOR,[z0]:e.DST_ALPHA,[H0]:e.ONE_MINUS_SRC_COLOR,[G0]:e.ONE_MINUS_SRC_ALPHA,[B0]:e.ONE_MINUS_DST_COLOR,[O0]:e.ONE_MINUS_DST_ALPHA,[F0]:e.CONSTANT_COLOR,[L0]:e.ONE_MINUS_CONSTANT_COLOR,[N0]:e.CONSTANT_ALPHA,[D0]:e.ONE_MINUS_CONSTANT_ALPHA};function dt(C,se,de,be,oe,ee,we,Ve,ht,rt){if(C===gi){x===!0&&(J(e.BLEND),x=!1);return}if(x===!1&&(P(e.BLEND),x=!0),C!==vl){if(C!==m||rt!==b){if((d!==Vi||M!==Vi)&&(e.blendEquation(e.FUNC_ADD),d=Vi,M=Vi),rt)switch(C){case Ao:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sa:e.blendFunc(e.ONE,e.ONE);break;case Er:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case br:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ao:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Er:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case br:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}w=null,T=null,O=null,y=null,B.set(0,0,0),$=0,m=C,b=rt}return}oe=oe||se,ee=ee||de,we=we||be,(se!==d||oe!==M)&&(e.blendEquationSeparate(at[se],at[oe]),d=se,M=oe),(de!==w||be!==T||ee!==O||we!==y)&&(e.blendFuncSeparate(A[de],A[be],A[ee],A[we]),w=de,T=be,O=ee,y=we),(Ve.equals(B)===!1||ht!==$)&&(e.blendColor(Ve.r,Ve.g,Ve.b,ht),B.copy(Ve),$=ht),m=C,b=!1}function Be(C,se){C.side===Nt?J(e.CULL_FACE):P(e.CULL_FACE);let de=C.side===mn;se&&(de=!de),Ne(de),C.blending===Ao&&C.transparent===!1?dt(gi):dt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),o.setMask(C.colorWrite);const be=C.stencilWrite;s.setTest(be),be&&(s.setMask(C.stencilWriteMask),s.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),s.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ae(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):J(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(C){S!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),S=C)}function Ee(C){C!==gl?(P(e.CULL_FACE),C!==N&&(C===Sr?e.cullFace(e.BACK):C===_l?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):J(e.CULL_FACE),N=C}function vt(C){C!==I&&(K&&e.lineWidth(C),I=C)}function Ae(C,se,de){C?(P(e.POLYGON_OFFSET_FILL),(W!==se||V!==de)&&(e.polygonOffset(se,de),W=se,V=de)):J(e.POLYGON_OFFSET_FILL)}function Xe(C){C?P(e.SCISSOR_TEST):J(e.SCISSOR_TEST)}function Ot(C){C===void 0&&(C=e.TEXTURE0+q-1),ge!==C&&(e.activeTexture(C),ge=C)}function yt(C,se,de){de===void 0&&(ge===null?de=e.TEXTURE0+q-1:de=ge);let be=he[de];be===void 0&&(be={type:void 0,texture:void 0},he[de]=be),(be.type!==C||be.texture!==se)&&(ge!==de&&(e.activeTexture(de),ge=de),e.bindTexture(C,se||R[C]),be.type=C,be.texture=se)}function E(){const C=he[ge];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function g(){try{e.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{e.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ie(){try{e.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Z(){try{e.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(){try{e.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Re(){try{e.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ye(){try{e.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function re(){try{e.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ve(C){te.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),te.copy(C))}function Fe(C){pe.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),pe.copy(C))}function Ce(C,se){let de=c.get(se);de===void 0&&(de=new WeakMap,c.set(se,de));let be=de.get(C);be===void 0&&(be=e.getUniformBlockIndex(se,C.name),de.set(C,be))}function me(C,se){const be=c.get(se).get(C);l.get(se)!==be&&(e.uniformBlockBinding(se,be,C.__bindingPointIndex),l.set(se,be))}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ge=null,he={},f={},h=new WeakMap,p=[],v=null,x=!1,m=null,d=null,w=null,T=null,M=null,O=null,y=null,B=new Ge(0,0,0),$=0,b=!1,S=null,N=null,I=null,W=null,V=null,te.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:P,disable:J,bindFramebuffer:ce,drawBuffers:le,useProgram:Ie,setBlending:dt,setMaterial:Be,setFlipSided:Ne,setCullFace:Ee,setLineWidth:vt,setPolygonOffset:Ae,setScissorTest:Xe,activeTexture:Ot,bindTexture:yt,unbindTexture:E,compressedTexImage2D:g,compressedTexImage3D:G,texImage2D:ye,texImage3D:re,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Re,texSubImage2D:j,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pe,scissor:ve,viewport:Fe,reset:We}}function Ah(e,t,n,i,a,o,r){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,g){return p?new OffscreenCanvas(E,g):Nl("canvas")}function x(E,g,G){let j=1;const ie=yt(E);if((ie.width>G||ie.height>G)&&(j=G/Math.max(ie.width,ie.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Z=Math.floor(j*ie.width),Pe=Math.floor(j*ie.height);f===void 0&&(f=v(Z,Pe));const fe=g?v(Z,Pe):f;return fe.width=Z,fe.height=Pe,fe.getContext("2d").drawImage(E,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Pe+")."),fe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){e.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(E,g,G,j,ie=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=g;if(g===e.RED&&(G===e.FLOAT&&(Z=e.R32F),G===e.HALF_FLOAT&&(Z=e.R16F),G===e.UNSIGNED_BYTE&&(Z=e.R8)),g===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.R8UI),G===e.UNSIGNED_SHORT&&(Z=e.R16UI),G===e.UNSIGNED_INT&&(Z=e.R32UI),G===e.BYTE&&(Z=e.R8I),G===e.SHORT&&(Z=e.R16I),G===e.INT&&(Z=e.R32I)),g===e.RG&&(G===e.FLOAT&&(Z=e.RG32F),G===e.HALF_FLOAT&&(Z=e.RG16F),G===e.UNSIGNED_BYTE&&(Z=e.RG8)),g===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RG8UI),G===e.UNSIGNED_SHORT&&(Z=e.RG16UI),G===e.UNSIGNED_INT&&(Z=e.RG32UI),G===e.BYTE&&(Z=e.RG8I),G===e.SHORT&&(Z=e.RG16I),G===e.INT&&(Z=e.RG32I)),g===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),G===e.UNSIGNED_INT&&(Z=e.RGB32UI),G===e.BYTE&&(Z=e.RGB8I),G===e.SHORT&&(Z=e.RGB16I),G===e.INT&&(Z=e.RGB32I)),g===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),G===e.UNSIGNED_INT&&(Z=e.RGBA32UI),G===e.BYTE&&(Z=e.RGBA8I),G===e.SHORT&&(Z=e.RGBA16I),G===e.INT&&(Z=e.RGBA32I)),g===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),g===e.RGBA){const Pe=ie?Ks:Ut.getTransfer(j);G===e.FLOAT&&(Z=e.RGBA32F),G===e.HALF_FLOAT&&(Z=e.RGBA16F),G===e.UNSIGNED_BYTE&&(Z=Pe===gt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(E,g){let G;return E?g===null||g===io||g===no?G=e.DEPTH24_STENCIL8:g===hi?G=e.DEPTH32F_STENCIL8:g===Do&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===io||g===no?G=e.DEPTH_COMPONENT24:g===hi?G=e.DEPTH_COMPONENT32F:g===Do&&(G=e.DEPTH_COMPONENT16),G}function O(E,g){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ji&&E.minFilter!==Ii?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function y(E){const g=E.target;g.removeEventListener("dispose",y),$(g),g.isVideoTexture&&u.delete(g)}function B(E){const g=E.target;g.removeEventListener("dispose",B),S(g)}function $(E){const g=i.get(E);if(g.__webglInit===void 0)return;const G=E.source,j=h.get(G);if(j){const ie=j[g.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(E),Object.keys(j).length===0&&h.delete(G)}i.remove(E)}function b(E){const g=i.get(E);e.deleteTexture(g.__webglTexture);const G=E.source,j=h.get(G);delete j[g.__cacheKey],r.memory.textures--}function S(E){const g=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(g.__webglFramebuffer[j]))for(let ie=0;ie<g.__webglFramebuffer[j].length;ie++)e.deleteFramebuffer(g.__webglFramebuffer[j][ie]);else e.deleteFramebuffer(g.__webglFramebuffer[j]);g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer[j])}else{if(Array.isArray(g.__webglFramebuffer))for(let j=0;j<g.__webglFramebuffer.length;j++)e.deleteFramebuffer(g.__webglFramebuffer[j]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&e.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let j=0;j<g.__webglColorRenderbuffer.length;j++)g.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(g.__webglColorRenderbuffer[j]);g.__webglDepthRenderbuffer&&e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const G=E.textures;for(let j=0,ie=G.length;j<ie;j++){const Z=i.get(G[j]);Z.__webglTexture&&(e.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(G[j])}i.remove(E)}let N=0;function I(){N=0}function W(){const E=N;return E>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+a.maxTextures),N+=1,E}function V(E){const g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function q(E,g){const G=i.get(E);if(E.isVideoTexture&&Xe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(G,E,g);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+g)}function K(E,g){const G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){R(G,E,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+g)}function Q(E,g){const G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){R(G,E,g);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+g)}function z(E,g){const G=i.get(E);if(E.version>0&&G.__version!==E.version){P(G,E,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+g)}const ge={[Mi]:e.REPEAT,[$0]:e.CLAMP_TO_EDGE,[K0]:e.MIRRORED_REPEAT},he={[ji]:e.NEAREST,[Z0]:e.NEAREST_MIPMAP_NEAREST,[ho]:e.NEAREST_MIPMAP_LINEAR,[Ii]:e.LINEAR,[Zo]:e.LINEAR_MIPMAP_NEAREST,[Ki]:e.LINEAR_MIPMAP_LINEAR},xe={[il]:e.NEVER,[nl]:e.ALWAYS,[tl]:e.LESS,[Bs]:e.LEQUAL,[el]:e.EQUAL,[J0]:e.GEQUAL,[Q0]:e.GREATER,[j0]:e.NOTEQUAL};function qe(E,g){if(g.type===hi&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ii||g.magFilter===Zo||g.magFilter===ho||g.magFilter===Ki||g.minFilter===Ii||g.minFilter===Zo||g.minFilter===ho||g.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,ge[g.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,ge[g.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,ge[g.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,he[g.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,he[g.minFilter]),g.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,xe[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ji||g.minFilter!==ho&&g.minFilter!==Ki||g.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function te(E,g){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",y));const j=g.source;let ie=h.get(j);ie===void 0&&(ie={},h.set(j,ie));const Z=V(g);if(Z!==E.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ie[Z].usedTimes++;const Pe=ie[E.__cacheKey];Pe!==void 0&&(ie[E.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(g)),E.__cacheKey=Z,E.__webglTexture=ie[Z].texture}return G}function pe(E,g,G){return Math.floor(Math.floor(E/G)/g)}function D(E,g,G,j){const Z=E.updateRanges;if(Z.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,G,j,g.data);else{Z.sort((re,ve)=>re.start-ve.start);let Pe=0;for(let re=1;re<Z.length;re++){const ve=Z[Pe],Fe=Z[re],Ce=ve.start+ve.count,me=pe(Fe.start,g.width,4),We=pe(ve.start,g.width,4);Fe.start<=Ce+1&&me===We&&pe(Fe.start+Fe.count-1,g.width,4)===me?ve.count=Math.max(ve.count,Fe.start+Fe.count-ve.start):(++Pe,Z[Pe]=Fe)}Z.length=Pe+1;const fe=e.getParameter(e.UNPACK_ROW_LENGTH),Re=e.getParameter(e.UNPACK_SKIP_PIXELS),ye=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let re=0,ve=Z.length;re<ve;re++){const Fe=Z[re],Ce=Math.floor(Fe.start/4),me=Math.ceil(Fe.count/4),We=Ce%g.width,C=Math.floor(Ce/g.width),se=me,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,We),e.pixelStorei(e.UNPACK_SKIP_ROWS,C),n.texSubImage2D(e.TEXTURE_2D,0,We,C,se,de,G,j,g.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,fe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),e.pixelStorei(e.UNPACK_SKIP_ROWS,ye)}}function R(E,g,G){let j=e.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),g.isData3DTexture&&(j=e.TEXTURE_3D);const ie=te(E,g),Z=g.source;n.bindTexture(j,E.__webglTexture,e.TEXTURE0+G);const Pe=i.get(Z);if(Z.version!==Pe.__version||ie===!0){n.activeTexture(e.TEXTURE0+G);const fe=Ut.getPrimaries(Ut.workingColorSpace),Re=g.colorSpace===yi?null:Ut.getPrimaries(g.colorSpace),ye=g.colorSpace===yi||fe===Re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let re=x(g.image,!1,a.maxTextureSize);re=Ot(g,re);const ve=o.convert(g.format,g.colorSpace),Fe=o.convert(g.type);let Ce=T(g.internalFormat,ve,Fe,g.colorSpace,g.isVideoTexture);qe(j,g);let me;const We=g.mipmaps,C=g.isVideoTexture!==!0,se=Pe.__version===void 0||ie===!0,de=Z.dataReady,be=O(g,re);if(g.isDepthTexture)Ce=M(g.format===Io,g.type),se&&(C?n.texStorage2D(e.TEXTURE_2D,1,Ce,re.width,re.height):n.texImage2D(e.TEXTURE_2D,0,Ce,re.width,re.height,0,ve,Fe,null));else if(g.isDataTexture)if(We.length>0){C&&se&&n.texStorage2D(e.TEXTURE_2D,be,Ce,We[0].width,We[0].height);for(let oe=0,ee=We.length;oe<ee;oe++)me=We[oe],C?de&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Fe,me.data):n.texImage2D(e.TEXTURE_2D,oe,Ce,me.width,me.height,0,ve,Fe,me.data);g.generateMipmaps=!1}else C?(se&&n.texStorage2D(e.TEXTURE_2D,be,Ce,re.width,re.height),de&&D(g,re,ve,Fe)):n.texImage2D(e.TEXTURE_2D,0,Ce,re.width,re.height,0,ve,Fe,re.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){C&&se&&n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ce,We[0].width,We[0].height,re.depth);for(let oe=0,ee=We.length;oe<ee;oe++)if(me=We[oe],g.format!==Hn)if(ve!==null)if(C){if(de)if(g.layerUpdates.size>0){const we=wr(me.width,me.height,g.format,g.type);for(const Ve of g.layerUpdates){const ht=me.data.subarray(Ve*we/me.data.BYTES_PER_ELEMENT,(Ve+1)*we/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,Ve,me.width,me.height,1,ve,ht)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,re.depth,ve,me.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,Ce,me.width,me.height,re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?de&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,re.depth,ve,Fe,me.data):n.texImage3D(e.TEXTURE_2D_ARRAY,oe,Ce,me.width,me.height,re.depth,0,ve,Fe,me.data)}else{C&&se&&n.texStorage2D(e.TEXTURE_2D,be,Ce,We[0].width,We[0].height);for(let oe=0,ee=We.length;oe<ee;oe++)me=We[oe],g.format!==Hn?ve!==null?C?de&&n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,me.width,me.height,ve,me.data):n.compressedTexImage2D(e.TEXTURE_2D,oe,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?de&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Fe,me.data):n.texImage2D(e.TEXTURE_2D,oe,Ce,me.width,me.height,0,ve,Fe,me.data)}else if(g.isDataArrayTexture)if(C){if(se&&n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ce,re.width,re.height,re.depth),de)if(g.layerUpdates.size>0){const oe=wr(re.width,re.height,g.format,g.type);for(const ee of g.layerUpdates){const we=re.data.subarray(ee*oe/re.data.BYTES_PER_ELEMENT,(ee+1)*oe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,ve,Fe,we)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Fe,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ce,re.width,re.height,re.depth,0,ve,Fe,re.data);else if(g.isData3DTexture)C?(se&&n.texStorage3D(e.TEXTURE_3D,be,Ce,re.width,re.height,re.depth),de&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Fe,re.data)):n.texImage3D(e.TEXTURE_3D,0,Ce,re.width,re.height,re.depth,0,ve,Fe,re.data);else if(g.isFramebufferTexture){if(se)if(C)n.texStorage2D(e.TEXTURE_2D,be,Ce,re.width,re.height);else{let oe=re.width,ee=re.height;for(let we=0;we<be;we++)n.texImage2D(e.TEXTURE_2D,we,Ce,oe,ee,0,ve,Fe,null),oe>>=1,ee>>=1}}else if(We.length>0){if(C&&se){const oe=yt(We[0]);n.texStorage2D(e.TEXTURE_2D,be,Ce,oe.width,oe.height)}for(let oe=0,ee=We.length;oe<ee;oe++)me=We[oe],C?de&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ve,Fe,me):n.texImage2D(e.TEXTURE_2D,oe,Ce,ve,Fe,me);g.generateMipmaps=!1}else if(C){if(se){const oe=yt(re);n.texStorage2D(e.TEXTURE_2D,be,Ce,oe.width,oe.height)}de&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,Fe,re)}else n.texImage2D(e.TEXTURE_2D,0,Ce,ve,Fe,re);m(g)&&d(j),Pe.__version=Z.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function P(E,g,G){if(g.image.length!==6)return;const j=te(E,g),ie=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+G);const Z=i.get(ie);if(ie.version!==Z.__version||j===!0){n.activeTexture(e.TEXTURE0+G);const Pe=Ut.getPrimaries(Ut.workingColorSpace),fe=g.colorSpace===yi?null:Ut.getPrimaries(g.colorSpace),Re=g.colorSpace===yi||Pe===fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ye=g.isCompressedTexture||g.image[0].isCompressedTexture,re=g.image[0]&&g.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!ye&&!re?ve[ee]=x(g.image[ee],!0,a.maxCubemapSize):ve[ee]=re?g.image[ee].image:g.image[ee],ve[ee]=Ot(g,ve[ee]);const Fe=ve[0],Ce=o.convert(g.format,g.colorSpace),me=o.convert(g.type),We=T(g.internalFormat,Ce,me,g.colorSpace),C=g.isVideoTexture!==!0,se=Z.__version===void 0||j===!0,de=ie.dataReady;let be=O(g,Fe);qe(e.TEXTURE_CUBE_MAP,g);let oe;if(ye){C&&se&&n.texStorage2D(e.TEXTURE_CUBE_MAP,be,We,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){oe=ve[ee].mipmaps;for(let we=0;we<oe.length;we++){const Ve=oe[we];g.format!==Hn?Ce!==null?C?de&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ve.width,Ve.height,Ce,Ve.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,We,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ve.width,Ve.height,Ce,me,Ve.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,We,Ve.width,Ve.height,0,Ce,me,Ve.data)}}}else{if(oe=g.mipmaps,C&&se){oe.length>0&&be++;const ee=yt(ve[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,be,We,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){C?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ce,me,ve[ee].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,ve[ee].width,ve[ee].height,0,Ce,me,ve[ee].data);for(let we=0;we<oe.length;we++){const ht=oe[we].image[ee].image;C?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,ht.width,ht.height,Ce,me,ht.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,We,ht.width,ht.height,0,Ce,me,ht.data)}}else{C?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,me,ve[ee]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,Ce,me,ve[ee]);for(let we=0;we<oe.length;we++){const Ve=oe[we];C?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,Ce,me,Ve.image[ee]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,We,Ce,me,Ve.image[ee])}}}m(g)&&d(e.TEXTURE_CUBE_MAP),Z.__version=ie.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function J(E,g,G,j,ie,Z){const Pe=o.convert(G.format,G.colorSpace),fe=o.convert(G.type),Re=T(G.internalFormat,Pe,fe,G.colorSpace),ye=i.get(g),re=i.get(G);if(re.__renderTarget=g,!ye.__hasExternalTextures){const ve=Math.max(1,g.width>>Z),Fe=Math.max(1,g.height>>Z);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?n.texImage3D(ie,Z,Re,ve,Fe,g.depth,0,Pe,fe,null):n.texImage2D(ie,Z,Re,ve,Fe,0,Pe,fe,null)}n.bindFramebuffer(e.FRAMEBUFFER,E),Ae(g)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,ie,re.__webglTexture,0,vt(g)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,ie,re.__webglTexture,Z),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(E,g,G){if(e.bindRenderbuffer(e.RENDERBUFFER,E),g.depthBuffer){const j=g.depthTexture,ie=j&&j.isDepthTexture?j.type:null,Z=M(g.stencilBuffer,ie),Pe=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=vt(g);Ae(g)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe,Z,g.width,g.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe,Z,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,Z,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pe,e.RENDERBUFFER,E)}else{const j=g.textures;for(let ie=0;ie<j.length;ie++){const Z=j[ie],Pe=o.convert(Z.format,Z.colorSpace),fe=o.convert(Z.type),Re=T(Z.internalFormat,Pe,fe,Z.colorSpace),ye=vt(g);G&&Ae(g)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye,Re,g.width,g.height):Ae(g)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye,Re,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,Re,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(E,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(g.depthTexture);j.__renderTarget=g,(!j.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),q(g.depthTexture,0);const ie=j.__webglTexture,Z=vt(g);if(g.depthTexture.format===Ca)Ae(g)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(g.depthTexture.format===Io)Ae(g)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ie(E){const g=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),j){const ie=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,j.removeEventListener("dispose",ie)};j.addEventListener("dispose",ie),g.__depthDisposeCallback=ie}g.__boundDepthTexture=j}if(E.depthTexture&&!g.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const j=E.texture.mipmaps;j&&j.length>0?le(g.__webglFramebuffer[0],E):le(g.__webglFramebuffer,E)}else if(G){g.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[j]),g.__webglDepthbuffer[j]===void 0)g.__webglDepthbuffer[j]=e.createRenderbuffer(),ce(g.__webglDepthbuffer[j],E,!1);else{const ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Z)}}else{const j=E.texture.mipmaps;if(j&&j.length>0?n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),ce(g.__webglDepthbuffer,E,!1);else{const ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Z)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function at(E,g,G){const j=i.get(E);g!==void 0&&J(j.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Ie(E)}function A(E){const g=E.texture,G=i.get(E),j=i.get(g);E.addEventListener("dispose",B);const ie=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=g.version,r.memory.textures++),Z){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(g.mipmaps&&g.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Re=0;Re<g.mipmaps.length;Re++)G.__webglFramebuffer[fe][Re]=e.createFramebuffer()}else G.__webglFramebuffer[fe]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<g.mipmaps.length;fe++)G.__webglFramebuffer[fe]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Pe)for(let fe=0,Re=ie.length;fe<Re;fe++){const ye=i.get(ie[fe]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),r.memory.textures++)}if(E.samples>0&&Ae(E)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Re=ie[fe];G.__webglColorRenderbuffer[fe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);const ye=o.convert(Re.format,Re.colorSpace),re=o.convert(Re.type),ve=T(Re.internalFormat,ye,re,Re.colorSpace,E.isXRRenderTarget===!0),Fe=vt(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,ve,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Z){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),qe(e.TEXTURE_CUBE_MAP,g);for(let fe=0;fe<6;fe++)if(g.mipmaps&&g.mipmaps.length>0)for(let Re=0;Re<g.mipmaps.length;Re++)J(G.__webglFramebuffer[fe][Re],E,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else J(G.__webglFramebuffer[fe],E,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(g)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let fe=0,Re=ie.length;fe<Re;fe++){const ye=ie[fe],re=i.get(ye);let ve=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ve,re.__webglTexture),qe(ve,ye),J(G.__webglFramebuffer,E,ye,e.COLOR_ATTACHMENT0+fe,ve,0),m(ye)&&d(ve)}n.unbindTexture()}else{let fe=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(fe,j.__webglTexture),qe(fe,g),g.mipmaps&&g.mipmaps.length>0)for(let Re=0;Re<g.mipmaps.length;Re++)J(G.__webglFramebuffer[Re],E,g,e.COLOR_ATTACHMENT0,fe,Re);else J(G.__webglFramebuffer,E,g,e.COLOR_ATTACHMENT0,fe,0);m(g)&&d(fe),n.unbindTexture()}E.depthBuffer&&Ie(E)}function dt(E){const g=E.textures;for(let G=0,j=g.length;G<j;G++){const ie=g[G];if(m(ie)){const Z=w(E),Pe=i.get(ie).__webglTexture;n.bindTexture(Z,Pe),d(Z),n.unbindTexture()}}}const Be=[],Ne=[];function Ee(E){if(E.samples>0){if(Ae(E)===!1){const g=E.textures,G=E.width,j=E.height;let ie=e.COLOR_BUFFER_BIT;const Z=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=i.get(E),fe=g.length>1;if(fe)for(let ye=0;ye<g.length;ye++)n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Re=E.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ye=0;ye<g.length;ye++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),fe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[ye]);const re=i.get(g[ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}e.blitFramebuffer(0,0,G,j,0,0,G,j,ie,e.NEAREST),l===!0&&(Be.length=0,Ne.length=0,Be.push(e.COLOR_ATTACHMENT0+ye),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Be.push(Z),Ne.push(Z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ne)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),fe)for(let ye=0;ye<g.length;ye++){n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[ye]);const re=i.get(g[ye]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const g=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function vt(E){return Math.min(a.maxSamples,E.samples)}function Ae(E){const g=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Xe(E){const g=r.render.frame;u.get(E)!==g&&(u.set(E,g),E.update())}function Ot(E,g){const G=E.colorSpace,j=E.format,ie=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Go&&G!==yi&&(Ut.getTransfer(G)===gt?(j!==Hn||ie!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),g}function yt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=z,this.rebindTextures=at,this.setupRenderTarget=A,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ae}function Rh(e,t){function n(i,a=yi){let o;const r=Ut.getTransfer(a);if(i===vi)return e.UNSIGNED_BYTE;if(i===Gs)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Hs)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ll)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===cl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===fl)return e.BYTE;if(i===dl)return e.SHORT;if(i===Do)return e.UNSIGNED_SHORT;if(i===Vs)return e.INT;if(i===io)return e.UNSIGNED_INT;if(i===hi)return e.FLOAT;if(i===Bo)return e.HALF_FLOAT;if(i===ul)return e.ALPHA;if(i===hl)return e.RGB;if(i===Hn)return e.RGBA;if(i===Ca)return e.DEPTH_COMPONENT;if(i===Io)return e.DEPTH_STENCIL;if(i===pl)return e.RED;if(i===Ws)return e.RED_INTEGER;if(i===ml)return e.RG;if(i===ks)return e.RG_INTEGER;if(i===Xs)return e.RGBA_INTEGER;if(i===jo||i===Qo||i===Jo||i===ea)if(r===gt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qa||i===Ka||i===$a||i===Za)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===qa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===Qa||i===Ja)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ja||i===Qa)return r===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ja)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===er||i===tr||i===nr||i===ir||i===or||i===ar||i===rr||i===sr||i===lr||i===cr||i===fr||i===dr||i===ur||i===hr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===er)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ir)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===or)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ar)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ur)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hr)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pr||i===mr||i===gr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===pr)return r===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_r||i===vr||i===xr||i===Mr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===_r)return o.COMPRESSED_RED_RGTC1_EXT;if(i===vr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const yh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ch=`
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

}`;class Ph{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new zs(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new rn({vertexShader:yh,fragmentShader:Ch,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _t(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ih extends y0{constructor(t,n){super();const i=this;let a=null,o=1,r=null,s="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",m=new Ph,d={},w=n.getContextAttributes();let T=null,M=null;const O=[],y=[],B=new jt;let $=null;const b=new mi;b.viewport=new an;const S=new mi;S.viewport=new an;const N=[b,S],I=new C0;let W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let P=O[R];return P===void 0&&(P=new $o,O[R]=P),P.getTargetRaySpace()},this.getControllerGrip=function(R){let P=O[R];return P===void 0&&(P=new $o,O[R]=P),P.getGripSpace()},this.getHand=function(R){let P=O[R];return P===void 0&&(P=new $o,O[R]=P),P.getHandSpace()};function q(R){const P=y.indexOf(R.inputSource);if(P===-1)return;const J=O[P];J!==void 0&&(J.update(R.inputSource,R.frame,c||r),J.dispatchEvent({type:R.type,data:R.inputSource}))}function K(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",K),a.removeEventListener("inputsourceschange",Q);for(let R=0;R<O.length;R++){const P=y[R];P!==null&&(y[R]=null,O[R].disconnect(P))}W=null,V=null,m.reset();for(const R in d)delete d[R];t.setRenderTarget(T),p=null,h=null,f=null,a=null,M=null,D.stop(),i.isPresenting=!1,t.setPixelRatio($),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){o=R,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){s=R,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(a,n)),f},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(R){if(a=R,a!==null){if(T=t.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",K),a.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await n.makeXRCompatible(),$=t.getPixelRatio(),t.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ce=null,le=null;w.depth&&(le=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=w.stencil?Io:Ca,ce=w.stencil?no:io);const Ie={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:o};f=this.getBinding(),h=f.createProjectionLayer(Ie),a.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new _i(h.textureWidth,h.textureHeight,{format:Hn,type:vi,depthTexture:new Os(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(a,n,J),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new _i(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(s),D.setContext(a),D.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(R){for(let P=0;P<R.removed.length;P++){const J=R.removed[P],ce=y.indexOf(J);ce>=0&&(y[ce]=null,O[ce].disconnect(J))}for(let P=0;P<R.added.length;P++){const J=R.added[P];let ce=y.indexOf(J);if(ce===-1){for(let Ie=0;Ie<O.length;Ie++)if(Ie>=y.length){y.push(J),ce=Ie;break}else if(y[Ie]===null){y[Ie]=J,ce=Ie;break}if(ce===-1)break}const le=O[ce];le&&le.connect(J)}}const z=new ke,ge=new ke;function he(R,P,J){z.setFromMatrixPosition(P.matrixWorld),ge.setFromMatrixPosition(J.matrixWorld);const ce=z.distanceTo(ge),le=P.projectionMatrix.elements,Ie=J.projectionMatrix.elements,at=le[14]/(le[10]-1),A=le[14]/(le[10]+1),dt=(le[9]+1)/le[5],Be=(le[9]-1)/le[5],Ne=(le[8]-1)/le[0],Ee=(Ie[8]+1)/Ie[0],vt=at*Ne,Ae=at*Ee,Xe=ce/(-Ne+Ee),Ot=Xe*-Ne;if(P.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Ot),R.translateZ(Xe),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),le[10]===-1)R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{const yt=at+Xe,E=A+Xe,g=vt-Ot,G=Ae+(ce-Ot),j=dt*A/E*yt,ie=Be*A/E*yt;R.projectionMatrix.makePerspective(g,G,j,ie,yt,E),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function xe(R,P){P===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(P.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(a===null)return;let P=R.near,J=R.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(J=m.depthFar)),I.near=S.near=b.near=P,I.far=S.far=b.far=J,(W!==I.near||V!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,V=I.far),I.layers.mask=R.layers.mask|6,b.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const ce=R.parent,le=I.cameras;xe(I,ce);for(let Ie=0;Ie<le.length;Ie++)xe(le[Ie],ce);le.length===2?he(I,b,S):I.projectionMatrix.copy(b.projectionMatrix),qe(R,I,ce)};function qe(R,P,J){J===null?R.matrix.copy(P.matrixWorld):(R.matrix.copy(J.matrixWorld),R.matrix.invert(),R.matrix.multiply(P.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=P0*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(R){l=R,h!==null&&(h.fixedFoveation=R),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=R)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(R){return d[R]};let te=null;function pe(R,P){if(u=P.getViewerPose(c||r),v=P,u!==null){const J=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ce=!1;J.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let A=0;A<J.length;A++){const dt=J[A];let Be=null;if(p!==null)Be=p.getViewport(dt);else{const Ee=f.getViewSubImage(h,dt);Be=Ee.viewport,A===0&&(t.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(M))}let Ne=N[A];Ne===void 0&&(Ne=new mi,Ne.layers.enable(A),Ne.viewport=new an,N[A]=Ne),Ne.matrix.fromArray(dt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(dt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Be.x,Be.y,Be.width,Be.height),A===0&&(I.matrix.copy(Ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(Ne)}const le=a.enabledFeatures;if(le&&le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const A=f.getDepthInformation(J[0]);A&&A.isValid&&A.texture&&m.init(A,a.renderState)}if(le&&le.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let A=0;A<J.length;A++){const dt=J[A].camera;if(dt){let Be=d[dt];Be||(Be=new zs,d[dt]=Be);const Ne=f.getCameraImage(dt);Be.sourceTexture=Ne}}}}for(let J=0;J<O.length;J++){const ce=y[J],le=O[J];ce!==null&&le!==void 0&&le.update(ce,P,c||r)}te&&te(R,P),P.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:P}),v=null}const D=new n0;D.setAnimationLoop(pe),this.setAnimationLoop=function(R){te=R},this.dispose=function(){}}}const ai=new He,Uh=new Dt;function Dh(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,qs(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function a(m,d,w,T,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),f(m,d)):d.isMeshPhongMaterial?(o(m,d),u(m,d)):d.isMeshStandardMaterial?(o(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(o(m,d),v(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),x(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&s(m,d)):d.isPointsMaterial?l(m,d,w,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=t.get(d),T=w.envMap,M=w.envMapRotation;T&&(m.envMap.value=T,ai.copy(M),ai.x*=-1,ai.y*=-1,ai.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Uh.makeRotationFromEuler(ai)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function s(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=T*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Nh(e,t,n,i){let a={},o={},r=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){const M=T.program;i.uniformBlockBinding(w,M)}function c(w,T){let M=a[w.id];M===void 0&&(v(w),M=u(w),a[w.id]=M,w.addEventListener("dispose",m));const O=T.program;i.updateUBOMapping(w,O);const y=t.render.frame;o[w.id]!==y&&(h(w),o[w.id]=y)}function u(w){const T=f();w.__bindingPointIndex=T;const M=e.createBuffer(),O=w.__size,y=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,O,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,M),M}function f(){for(let w=0;w<s;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const T=a[w.id],M=w.uniforms,O=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let y=0,B=M.length;y<B;y++){const $=Array.isArray(M[y])?M[y]:[M[y]];for(let b=0,S=$.length;b<S;b++){const N=$[b];if(p(N,y,b,O)===!0){const I=N.__offset,W=Array.isArray(N.value)?N.value:[N.value];let V=0;for(let q=0;q<W.length;q++){const K=W[q],Q=x(K);typeof K=="number"||typeof K=="boolean"?(N.__data[0]=K,e.bufferSubData(e.UNIFORM_BUFFER,I+V,N.__data)):K.isMatrix3?(N.__data[0]=K.elements[0],N.__data[1]=K.elements[1],N.__data[2]=K.elements[2],N.__data[3]=0,N.__data[4]=K.elements[3],N.__data[5]=K.elements[4],N.__data[6]=K.elements[5],N.__data[7]=0,N.__data[8]=K.elements[6],N.__data[9]=K.elements[7],N.__data[10]=K.elements[8],N.__data[11]=0):(K.toArray(N.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,N.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(w,T,M,O){const y=w.value,B=T+"_"+M;if(O[B]===void 0)return typeof y=="number"||typeof y=="boolean"?O[B]=y:O[B]=y.clone(),!0;{const $=O[B];if(typeof y=="number"||typeof y=="boolean"){if($!==y)return O[B]=y,!0}else if($.equals(y)===!1)return $.copy(y),!0}return!1}function v(w){const T=w.uniforms;let M=0;const O=16;for(let B=0,$=T.length;B<$;B++){const b=Array.isArray(T[B])?T[B]:[T[B]];for(let S=0,N=b.length;S<N;S++){const I=b[S],W=Array.isArray(I.value)?I.value:[I.value];for(let V=0,q=W.length;V<q;V++){const K=W[V],Q=x(K),z=M%O,ge=z%Q.boundary,he=z+ge;M+=ge,he!==0&&O-he<Q.storage&&(M+=O-he),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=Q.storage}}}const y=M%O;return y>0&&(M+=O-y),w.__size=M,w.__cache={},this}function x(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){const T=w.target;T.removeEventListener("dispose",m);const M=r.indexOf(T.__bindingPointIndex);r.splice(M,1),e.deleteBuffer(a[T.id]),delete a[T.id],delete o[T.id]}function d(){for(const w in a)e.deleteBuffer(a[w]);r=[],a={},o={}}return{bind:l,update:c,dispose:d}}class Lh{constructor(t={}){const{canvas:n=T0(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const w=[],T=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let O=!1;this._outputColorSpace=Vn;let y=0,B=0,$=null,b=-1,S=null;const N=new an,I=new an;let W=null;const V=new Ge(0);let q=0,K=n.width,Q=n.height,z=1,ge=null,he=null;const xe=new an(0,0,K,Q),qe=new an(0,0,K,Q);let te=!1;const pe=new Fs;let D=!1,R=!1;const P=new Dt,J=new ke,ce=new an,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function at(){return $===null?z:1}let A=i;function dt(_,L){return n.getContext(_,L)}try{const _={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${w0}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",oe,!1),A===null){const L="webgl2";if(A=dt(L,_),A===null)throw dt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Be,Ne,Ee,vt,Ae,Xe,Ot,yt,E,g,G,j,ie,Z,Pe,fe,Re,ye,re,ve,Fe,Ce,me,We;function C(){Be=new Xd(A),Be.init(),Ce=new Rh(A,Be),Ne=new Bd(A,Be,t,Ce),Ee=new wh(A,Be),Ne.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),vt=new Kd(A),Ae=new uh,Xe=new Ah(A,Be,Ee,Ae,Ne,Ce,vt),Ot=new Hd(M),yt=new kd(M),E=new Jl(A),me=new Fd(A,E),g=new Yd(A,E,vt,me),G=new Zd(A,g,E,vt),re=new $d(A,Ne,Xe),fe=new Gd(Ae),j=new dh(M,Ot,yt,Be,Ne,me,fe),ie=new Dh(M,Ae),Z=new ph,Pe=new Mh(Be),ye=new Ld(M,Ot,yt,Ee,G,p,l),Re=new Eh(M,G,Ne),We=new Nh(A,vt,Ne,Ee),ve=new Od(A,Be,vt),Fe=new qd(A,Be,vt),vt.programs=j.programs,M.capabilities=Ne,M.extensions=Be,M.properties=Ae,M.renderLists=Z,M.shadowMap=Re,M.state=Ee,M.info=vt}C();const se=new Ih(M,A);this.xr=se,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const _=Be.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Be.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(_){_!==void 0&&(z=_,this.setSize(K,Q,!1))},this.getSize=function(_){return _.set(K,Q)},this.setSize=function(_,L,k=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=_,Q=L,n.width=Math.floor(_*z),n.height=Math.floor(L*z),k===!0&&(n.style.width=_+"px",n.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(K*z,Q*z).floor()},this.setDrawingBufferSize=function(_,L,k){K=_,Q=L,z=k,n.width=Math.floor(_*k),n.height=Math.floor(L*k),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(N)},this.getViewport=function(_){return _.copy(xe)},this.setViewport=function(_,L,k,X){_.isVector4?xe.set(_.x,_.y,_.z,_.w):xe.set(_,L,k,X),Ee.viewport(N.copy(xe).multiplyScalar(z).round())},this.getScissor=function(_){return _.copy(qe)},this.setScissor=function(_,L,k,X){_.isVector4?qe.set(_.x,_.y,_.z,_.w):qe.set(_,L,k,X),Ee.scissor(I.copy(qe).multiplyScalar(z).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(_){Ee.setScissorTest(te=_)},this.setOpaqueSort=function(_){ge=_},this.setTransparentSort=function(_){he=_},this.getClearColor=function(_){return _.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,k=!0){let X=0;if(_){let F=!1;if($!==null){const ae=$.texture.format;F=ae===Xs||ae===ks||ae===Ws}if(F){const ae=$.texture.type,_e=ae===vi||ae===io||ae===Do||ae===no||ae===Gs||ae===Hs,Te=ye.getClearColor(),Me=ye.getClearAlpha(),Le=Te.r,Oe=Te.g,Ue=Te.b;_e?(v[0]=Le,v[1]=Oe,v[2]=Ue,v[3]=Me,A.clearBufferuiv(A.COLOR,0,v)):(x[0]=Le,x[1]=Oe,x[2]=Ue,x[3]=Me,A.clearBufferiv(A.COLOR,0,x))}else X|=A.COLOR_BUFFER_BIT}L&&(X|=A.DEPTH_BUFFER_BIT),k&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),ye.dispose(),Z.dispose(),Pe.dispose(),Ae.dispose(),Ot.dispose(),yt.dispose(),G.dispose(),me.dispose(),We.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Tn),se.removeEventListener("sessionend",Ha),ni.stop()};function de(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const _=vt.autoReset,L=Re.enabled,k=Re.autoUpdate,X=Re.needsUpdate,F=Re.type;C(),vt.autoReset=_,Re.enabled=L,Re.autoUpdate=k,Re.needsUpdate=X,Re.type=F}function oe(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ee(_){const L=_.target;L.removeEventListener("dispose",ee),we(L)}function we(_){Ve(_),Ae.remove(_)}function Ve(_){const L=Ae.get(_).programs;L!==void 0&&(L.forEach(function(k){j.releaseProgram(k)}),_.isShaderMaterial&&j.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,k,X,F,ae){L===null&&(L=le);const _e=F.isMesh&&F.matrixWorld.determinant()<0,Te=v0(_,L,k,X,F);Ee.setMaterial(X,_e);let Me=k.index,Le=1;if(X.wireframe===!0){if(Me=g.getWireframeAttribute(k),Me===void 0)return;Le=2}const Oe=k.drawRange,Ue=k.attributes.position;let Ke=Oe.start*Le,ct=(Oe.start+Oe.count)*Le;ae!==null&&(Ke=Math.max(Ke,ae.start*Le),ct=Math.min(ct,(ae.start+ae.count)*Le)),Me!==null?(Ke=Math.max(Ke,0),ct=Math.min(ct,Me.count)):Ue!=null&&(Ke=Math.max(Ke,0),ct=Math.min(ct,Ue.count));const Et=ct-Ke;if(Et<0||Et===1/0)return;me.setup(F,X,Te,k,Me);let pt,ut=ve;if(Me!==null&&(pt=E.get(Me),ut=Fe,ut.setIndex(pt)),F.isMesh)X.wireframe===!0?(Ee.setLineWidth(X.wireframeLinewidth*at()),ut.setMode(A.LINES)):ut.setMode(A.TRIANGLES);else if(F.isLine){let De=X.linewidth;De===void 0&&(De=1),Ee.setLineWidth(De*at()),F.isLineSegments?ut.setMode(A.LINES):F.isLineLoop?ut.setMode(A.LINE_LOOP):ut.setMode(A.LINE_STRIP)}else F.isPoints?ut.setMode(A.POINTS):F.isSprite&&ut.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ha("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ut.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const De=F._multiDrawStarts,xt=F._multiDrawCounts,Je=F._multiDrawCount,ln=Me?E.get(Me).bytesPerElement:1,bi=Ae.get(X).currentProgram.getUniforms();for(let cn=0;cn<Je;cn++)bi.setValue(A,"_gl_DrawID",cn),ut.render(De[cn]/ln,xt[cn])}else if(F.isInstancedMesh)ut.renderInstances(Ke,Et,F.count);else if(k.isInstancedBufferGeometry){const De=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,xt=Math.min(k.instanceCount,De);ut.renderInstances(Ke,Et,xt)}else ut.render(Ke,Et)};function ht(_,L,k){_.transparent===!0&&_.side===Nt&&_.forceSinglePass===!1?(_.side=mn,_.needsUpdate=!0,uo(_,L,k),_.side=Ji,_.needsUpdate=!0,uo(_,L,k),_.side=Nt):uo(_,L,k)}this.compile=function(_,L,k=null){k===null&&(k=_),d=Pe.get(k),d.init(L),T.push(d),k.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),_!==k&&_.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const X=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ae=F.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const Te=ae[_e];ht(Te,k,F),X.add(Te)}else ht(ae,k,F),X.add(ae)}),d=T.pop(),X},this.compileAsync=function(_,L,k=null){const X=this.compile(_,L,k);return new Promise(F=>{function ae(){if(X.forEach(function(_e){Ae.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){F(_);return}setTimeout(ae,10)}Be.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let rt=null;function Nn(_){rt&&rt(_)}function Tn(){ni.stop()}function Ha(){ni.start()}const ni=new n0;ni.setAnimationLoop(Nn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(_){rt=_,se.setAnimationLoop(_),_===null?ni.stop():ni.start()},se.addEventListener("sessionstart",Tn),se.addEventListener("sessionend",Ha),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,L,$),d=Pe.get(_,T.length),d.init(L),T.push(d),P.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),pe.setFromProjectionMatrix(P,Ya,L.reversedDepth),R=this.localClippingEnabled,D=fe.init(this.clippingPlanes,R),m=Z.get(_,w.length),m.init(),w.push(m),se.enabled===!0&&se.isPresenting===!0){const ae=M.xr.getDepthSensingMesh();ae!==null&&qo(ae,L,-1/0,M.sortObjects)}qo(_,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ge,he),Ie=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ie&&ye.addToRenderList(m,_),this.info.render.frame++,D===!0&&fe.beginShadows();const k=d.state.shadowsArray;Re.render(k,_,L),D===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(d.setupLights(),L.isArrayCamera){const ae=L.cameras;if(F.length>0)for(let _e=0,Te=ae.length;_e<Te;_e++){const Me=ae[_e];Va(X,F,_,Me)}Ie&&ye.render(_);for(let _e=0,Te=ae.length;_e<Te;_e++){const Me=ae[_e];za(m,_,Me,Me.viewport)}}else F.length>0&&Va(X,F,_,L),Ie&&ye.render(_),za(m,_,L);$!==null&&B===0&&(Xe.updateMultisampleRenderTarget($),Xe.updateRenderTargetMipmap($)),_.isScene===!0&&_.onAfterRender(M,_,L),me.resetDefaultState(),b=-1,S=null,T.pop(),T.length>0?(d=T[T.length-1],D===!0&&fe.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function qo(_,L,k,X){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||pe.intersectsSprite(_)){X&&ce.setFromMatrixPosition(_.matrixWorld).applyMatrix4(P);const _e=G.update(_),Te=_.material;Te.visible&&m.push(_,_e,Te,k,ce.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||pe.intersectsObject(_))){const _e=G.update(_),Te=_.material;if(X&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ce.copy(_.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ce.copy(_e.boundingSphere.center)),ce.applyMatrix4(_.matrixWorld).applyMatrix4(P)),Array.isArray(Te)){const Me=_e.groups;for(let Le=0,Oe=Me.length;Le<Oe;Le++){const Ue=Me[Le],Ke=Te[Ue.materialIndex];Ke&&Ke.visible&&m.push(_,_e,Ke,k,ce.z,Ue)}}else Te.visible&&m.push(_,_e,Te,k,ce.z,null)}}const ae=_.children;for(let _e=0,Te=ae.length;_e<Te;_e++)qo(ae[_e],L,k,X)}function za(_,L,k,X){const F=_.opaque,ae=_.transmissive,_e=_.transparent;d.setupLightsView(k),D===!0&&fe.setGlobalState(M.clippingPlanes,k),X&&Ee.viewport(N.copy(X)),F.length>0&&fo(F,L,k),ae.length>0&&fo(ae,L,k),_e.length>0&&fo(_e,L,k),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Va(_,L,k,X){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new _i(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Bo:vi,minFilter:Ki,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const ae=d.state.transmissionRenderTarget[X.id],_e=X.viewport||N;ae.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);const Te=M.getRenderTarget(),Me=M.getActiveCubeFace(),Le=M.getActiveMipmapLevel();M.setRenderTarget(ae),M.getClearColor(V),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),Ie&&ye.render(k);const Oe=M.toneMapping;M.toneMapping=Zn;const Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),D===!0&&fe.setGlobalState(M.clippingPlanes,X),fo(_,k,X),Xe.updateMultisampleRenderTarget(ae),Xe.updateRenderTargetMipmap(ae),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ct=0,Et=L.length;ct<Et;ct++){const pt=L[ct],ut=pt.object,De=pt.geometry,xt=pt.material,Je=pt.group;if(xt.side===Nt&&ut.layers.test(X.layers)){const ln=xt.side;xt.side=mn,xt.needsUpdate=!0,Wa(ut,k,X,De,xt,Je),xt.side=ln,xt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Xe.updateMultisampleRenderTarget(ae),Xe.updateRenderTargetMipmap(ae))}M.setRenderTarget(Te,Me,Le),M.setClearColor(V,q),Ue!==void 0&&(X.viewport=Ue),M.toneMapping=Oe}function fo(_,L,k){const X=L.isScene===!0?L.overrideMaterial:null;for(let F=0,ae=_.length;F<ae;F++){const _e=_[F],Te=_e.object,Me=_e.geometry,Le=_e.group;let Oe=_e.material;Oe.allowOverride===!0&&X!==null&&(Oe=X),Te.layers.test(k.layers)&&Wa(Te,L,k,Me,Oe,Le)}}function Wa(_,L,k,X,F,ae){_.onBeforeRender(M,L,k,X,F,ae),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(M,L,k,X,_,ae),F.transparent===!0&&F.side===Nt&&F.forceSinglePass===!1?(F.side=mn,F.needsUpdate=!0,M.renderBufferDirect(k,L,X,F,_,ae),F.side=Ji,F.needsUpdate=!0,M.renderBufferDirect(k,L,X,F,_,ae),F.side=Nt):M.renderBufferDirect(k,L,X,F,_,ae),_.onAfterRender(M,L,k,X,F,ae)}function uo(_,L,k){L.isScene!==!0&&(L=le);const X=Ae.get(_),F=d.state.lights,ae=d.state.shadowsArray,_e=F.state.version,Te=j.getParameters(_,F.state,ae,L,k),Me=j.getProgramCacheKey(Te);let Le=X.programs;X.environment=_.isMeshStandardMaterial?L.environment:null,X.fog=L.fog,X.envMap=(_.isMeshStandardMaterial?yt:Ot).get(_.envMap||X.environment),X.envMapRotation=X.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Le===void 0&&(_.addEventListener("dispose",ee),Le=new Map,X.programs=Le);let Oe=Le.get(Me);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===_e)return Xa(_,Te),Oe}else Te.uniforms=j.getUniforms(_),_.onBeforeCompile(Te,M),Oe=j.acquireProgram(Te,Me),Le.set(Me,Oe),X.uniforms=Te.uniforms;const Ue=X.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ue.clippingPlanes=fe.uniform),Xa(_,Te),X.needsLights=M0(_),X.lightsStateVersion=_e,X.needsLights&&(Ue.ambientLightColor.value=F.state.ambient,Ue.lightProbe.value=F.state.probe,Ue.directionalLights.value=F.state.directional,Ue.directionalLightShadows.value=F.state.directionalShadow,Ue.spotLights.value=F.state.spot,Ue.spotLightShadows.value=F.state.spotShadow,Ue.rectAreaLights.value=F.state.rectArea,Ue.ltc_1.value=F.state.rectAreaLTC1,Ue.ltc_2.value=F.state.rectAreaLTC2,Ue.pointLights.value=F.state.point,Ue.pointLightShadows.value=F.state.pointShadow,Ue.hemisphereLights.value=F.state.hemi,Ue.directionalShadowMap.value=F.state.directionalShadowMap,Ue.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ue.spotShadowMap.value=F.state.spotShadowMap,Ue.spotLightMatrix.value=F.state.spotLightMatrix,Ue.spotLightMap.value=F.state.spotLightMap,Ue.pointShadowMap.value=F.state.pointShadowMap,Ue.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function ka(_){if(_.uniformsList===null){const L=_.currentProgram.getUniforms();_.uniformsList=Ro.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Xa(_,L){const k=Ae.get(_);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function v0(_,L,k,X,F){L.isScene!==!0&&(L=le),Xe.resetTextureUnits();const ae=L.fog,_e=X.isMeshStandardMaterial?L.environment:null,Te=$===null?M.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Go,Me=(X.isMeshStandardMaterial?yt:Ot).get(X.envMap||_e),Le=X.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Oe=!!k.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!k.morphAttributes.position,Ke=!!k.morphAttributes.normal,ct=!!k.morphAttributes.color;let Et=Zn;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Et=M.toneMapping);const pt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=pt!==void 0?pt.length:0,De=Ae.get(X),xt=d.state.lights;if(D===!0&&(R===!0||_!==S)){const Yt=_===S&&X.id===b;fe.setState(X,_,Yt)}let Je=!1;X.version===De.__version?(De.needsLights&&De.lightsStateVersion!==xt.state.version||De.outputColorSpace!==Te||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==Me||X.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==fe.numPlanes||De.numIntersection!==fe.numIntersection)||De.vertexAlphas!==Le||De.vertexTangents!==Oe||De.morphTargets!==Ue||De.morphNormals!==Ke||De.morphColors!==ct||De.toneMapping!==Et||De.morphTargetsCount!==ut)&&(Je=!0):(Je=!0,De.__version=X.version);let ln=De.currentProgram;Je===!0&&(ln=uo(X,L,F));let bi=!1,cn=!1,zi=!1;const Mt=ln.getUniforms(),_n=De.uniforms;if(Ee.useProgram(ln.program)&&(bi=!0,cn=!0,zi=!0),X.id!==b&&(b=X.id,cn=!0),bi||S!==_){Ee.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Mt.setValue(A,"projectionMatrix",_.projectionMatrix),Mt.setValue(A,"viewMatrix",_.matrixWorldInverse);const en=Mt.map.cameraPosition;en!==void 0&&en.setValue(A,J.setFromMatrixPosition(_.matrixWorld)),Ne.logarithmicDepthBuffer&&Mt.setValue(A,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Mt.setValue(A,"isOrthographic",_.isOrthographicCamera===!0),S!==_&&(S=_,cn=!0,zi=!0)}if(F.isSkinnedMesh){Mt.setOptional(A,F,"bindMatrix"),Mt.setOptional(A,F,"bindMatrixInverse");const Yt=F.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Mt.setValue(A,"boneTexture",Yt.boneTexture,Xe))}F.isBatchedMesh&&(Mt.setOptional(A,F,"batchingTexture"),Mt.setValue(A,"batchingTexture",F._matricesTexture,Xe),Mt.setOptional(A,F,"batchingIdTexture"),Mt.setValue(A,"batchingIdTexture",F._indirectTexture,Xe),Mt.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&Mt.setValue(A,"batchingColorTexture",F._colorsTexture,Xe));const vn=k.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&re.update(F,k,ln),(cn||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,Mt.setValue(A,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(_n.envMap.value=Me,_n.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&L.environment!==null&&(_n.envMapIntensity.value=L.environmentIntensity),cn&&(Mt.setValue(A,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&x0(_n,zi),ae&&X.fog===!0&&ie.refreshFogUniforms(_n,ae),ie.refreshMaterialUniforms(_n,X,z,Q,d.state.transmissionRenderTarget[_.id]),Ro.upload(A,ka(De),_n,Xe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ro.upload(A,ka(De),_n,Xe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Mt.setValue(A,"center",F.center),Mt.setValue(A,"modelViewMatrix",F.modelViewMatrix),Mt.setValue(A,"normalMatrix",F.normalMatrix),Mt.setValue(A,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Yt=X.uniformsGroups;for(let en=0,Ko=Yt.length;en<Ko;en++){const ii=Yt[en];We.update(ii,ln),We.bind(ii,ln)}}return ln}function x0(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function M0(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(_,L,k){const X=Ae.get(_);X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ae.get(_.texture).__webglTexture=L,Ae.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:k,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){const k=Ae.get(_);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0};const S0=A.createFramebuffer();this.setRenderTarget=function(_,L=0,k=0){$=_,y=L,B=k;let X=!0,F=null,ae=!1,_e=!1;if(_){const Me=Ae.get(_);if(Me.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)Xe.setupRenderTarget(_);else if(Me.__hasExternalTextures)Xe.rebindTextures(_,Ae.get(_.texture).__webglTexture,Ae.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Ue=_.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&Ae.has(Ue)&&(_.width!==Ue.image.width||_.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(_)}}const Le=_.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);const Oe=Ae.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Oe[L])?F=Oe[L][k]:F=Oe[L],ae=!0):_.samples>0&&Xe.useMultisampledRTT(_)===!1?F=Ae.get(_).__webglMultisampledFramebuffer:Array.isArray(Oe)?F=Oe[k]:F=Oe,N.copy(_.viewport),I.copy(_.scissor),W=_.scissorTest}else N.copy(xe).multiplyScalar(z).floor(),I.copy(qe).multiplyScalar(z).floor(),W=te;if(k!==0&&(F=S0),Ee.bindFramebuffer(A.FRAMEBUFFER,F)&&X&&Ee.drawBuffers(_,F),Ee.viewport(N),Ee.scissor(I),Ee.setScissorTest(W),ae){const Me=Ae.get(_.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,k)}else if(_e){const Me=L;for(let Le=0;Le<_.textures.length;Le++){const Oe=Ae.get(_.textures[Le]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Le,Oe.__webglTexture,k,Me)}}else if(_!==null&&k!==0){const Me=Ae.get(_.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Me.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(_,L,k,X,F,ae,_e,Te=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){Ee.bindFramebuffer(A.FRAMEBUFFER,Me);try{const Le=_.textures[Te],Oe=Le.format,Ue=Le.type;if(!Ne.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-X&&k>=0&&k<=_.height-F&&(_.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Te),A.readPixels(L,k,X,F,Ce.convert(Oe),Ce.convert(Ue),ae))}finally{const Le=$!==null?Ae.get($).__webglFramebuffer:null;Ee.bindFramebuffer(A.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(_,L,k,X,F,ae,_e,Te=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(L>=0&&L<=_.width-X&&k>=0&&k<=_.height-F){Ee.bindFramebuffer(A.FRAMEBUFFER,Me);const Le=_.textures[Te],Oe=Le.format,Ue=Le.type;if(!Ne.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.bufferData(A.PIXEL_PACK_BUFFER,ae.byteLength,A.STREAM_READ),_.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Te),A.readPixels(L,k,X,F,Ce.convert(Oe),Ce.convert(Ue),0);const ct=$!==null?Ae.get($).__webglFramebuffer:null;Ee.bindFramebuffer(A.FRAMEBUFFER,ct);const Et=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await A0(A,Et,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ae),A.deleteBuffer(Ke),A.deleteSync(Et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,k=0){const X=Math.pow(2,-k),F=Math.floor(_.image.width*X),ae=Math.floor(_.image.height*X),_e=L!==null?L.x:0,Te=L!==null?L.y:0;Xe.setTexture2D(_,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,_e,Te,F,ae),Ee.unbindTexture()};const b0=A.createFramebuffer(),E0=A.createFramebuffer();this.copyTextureToTexture=function(_,L,k=null,X=null,F=0,ae=null){ae===null&&(F!==0?(ha("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=F,F=0):ae=0);let _e,Te,Me,Le,Oe,Ue,Ke,ct,Et;const pt=_.isCompressedTexture?_.mipmaps[ae]:_.image;if(k!==null)_e=k.max.x-k.min.x,Te=k.max.y-k.min.y,Me=k.isBox3?k.max.z-k.min.z:1,Le=k.min.x,Oe=k.min.y,Ue=k.isBox3?k.min.z:0;else{const vn=Math.pow(2,-F);_e=Math.floor(pt.width*vn),Te=Math.floor(pt.height*vn),_.isDataArrayTexture?Me=pt.depth:_.isData3DTexture?Me=Math.floor(pt.depth*vn):Me=1,Le=0,Oe=0,Ue=0}X!==null?(Ke=X.x,ct=X.y,Et=X.z):(Ke=0,ct=0,Et=0);const ut=Ce.convert(L.format),De=Ce.convert(L.type);let xt;L.isData3DTexture?(Xe.setTexture3D(L,0),xt=A.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xe.setTexture2DArray(L,0),xt=A.TEXTURE_2D_ARRAY):(Xe.setTexture2D(L,0),xt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,L.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,L.unpackAlignment);const Je=A.getParameter(A.UNPACK_ROW_LENGTH),ln=A.getParameter(A.UNPACK_IMAGE_HEIGHT),bi=A.getParameter(A.UNPACK_SKIP_PIXELS),cn=A.getParameter(A.UNPACK_SKIP_ROWS),zi=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,pt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Le),A.pixelStorei(A.UNPACK_SKIP_ROWS,Oe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ue);const Mt=_.isDataArrayTexture||_.isData3DTexture,_n=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){const vn=Ae.get(_),Yt=Ae.get(L),en=Ae.get(vn.__renderTarget),Ko=Ae.get(Yt.__renderTarget);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,en.__webglFramebuffer),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ko.__webglFramebuffer);for(let ii=0;ii<Me;ii++)Mt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.get(_).__webglTexture,F,Ue+ii),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.get(L).__webglTexture,ae,Et+ii)),A.blitFramebuffer(Le,Oe,_e,Te,Ke,ct,_e,Te,A.DEPTH_BUFFER_BIT,A.NEAREST);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||Ae.has(_)){const vn=Ae.get(_),Yt=Ae.get(L);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,b0),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,E0);for(let en=0;en<Me;en++)Mt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,vn.__webglTexture,F,Ue+en):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,vn.__webglTexture,F),_n?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Yt.__webglTexture,ae,Et+en):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Yt.__webglTexture,ae),F!==0?A.blitFramebuffer(Le,Oe,_e,Te,Ke,ct,_e,Te,A.COLOR_BUFFER_BIT,A.NEAREST):_n?A.copyTexSubImage3D(xt,ae,Ke,ct,Et+en,Le,Oe,_e,Te):A.copyTexSubImage2D(xt,ae,Ke,ct,Le,Oe,_e,Te);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else _n?_.isDataTexture||_.isData3DTexture?A.texSubImage3D(xt,ae,Ke,ct,Et,_e,Te,Me,ut,De,pt.data):L.isCompressedArrayTexture?A.compressedTexSubImage3D(xt,ae,Ke,ct,Et,_e,Te,Me,ut,pt.data):A.texSubImage3D(xt,ae,Ke,ct,Et,_e,Te,Me,ut,De,pt):_.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ae,Ke,ct,_e,Te,ut,De,pt.data):_.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ae,Ke,ct,pt.width,pt.height,ut,pt.data):A.texSubImage2D(A.TEXTURE_2D,ae,Ke,ct,_e,Te,ut,De,pt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Je),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ln),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bi),A.pixelStorei(A.UNPACK_SKIP_ROWS,cn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,zi),ae===0&&L.generateMipmaps&&A.generateMipmap(xt),Ee.unbindTexture()},this.initRenderTarget=function(_){Ae.get(_).__webglFramebuffer===void 0&&Xe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Xe.setTextureCube(_,0):_.isData3DTexture?Xe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Xe.setTexture2DArray(_,0):Xe.setTexture2D(_,0),Ee.unbindTexture()},this.resetState=function(){y=0,B=0,$=null,Ee.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ut._getUnpackColorSpace()}}function Fh(){const e={haze:{value:new Ge(13217422)},zenith:{value:new Ge(7702931)},light:{value:new Ge(16769704)},sunDir:{value:new ke(-.72,.24,-.64)},band:{value:0},cover:{value:.3},night:{value:0},time:{value:0}},t=new rn({side:mn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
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
}`}),n=new _t(new zt(224,32,14),t);return n.renderOrder=-2,{g:n,uniforms:e}}function xo(e,t=1){const n=new Hl().load(e);return n.colorSpace=Vn,n.wrapS=n.wrapT=Mi,n.repeat.set(t,t),n.anisotropy=4,n}function Oh(e,t){const n=e.getAttribute("position"),i=e.getAttribute("normal"),a=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){const r=Math.abs(i.getX(o)),s=Math.abs(i.getY(o)),l=Math.abs(i.getZ(o)),c=n.getX(o),u=n.getY(o),f=n.getZ(o);let h=c,p=u;s>.72?(h=c,p=f):r>l&&(h=f),a[o*2]=h/t,a[o*2+1]=p/t}e.setAttribute("uv",new bn(a,2))}function Bh(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");let n=4611;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);t.lineCap="round";for(let o=0;o<14;o++){const r=o/14*Math.PI*2,s=46+i()*62,l=128+Math.cos(r)*s,c=128+Math.sin(r)*s;t.strokeStyle="#514631",t.lineWidth=2,t.beginPath(),t.moveTo(128,130),t.quadraticCurveTo(120+(l-128)*.44,120+(c-128)*.44,l,c),t.stroke();for(let u=0;u<20;u++){const f=.3+i()*.78,h=128+(l-128)*f+(i()-.5)*38,p=130+(c-130)*f+(i()-.5)*36;t.save(),t.translate(h,p),t.rotate(r+i()*2);const v=2.2+i()*4.6;t.fillStyle=["#b78338","#ba8943","#c79448","#977335","#c9a04e","#8f733b","#a66c36","#b48448"][Math.floor(i()*8)],t.beginPath(),t.moveTo(-v,0),t.quadraticCurveTo(0,-v*.8,v*.9,0),t.quadraticCurveTo(-v*.2,v*.65,-v,0),t.fill(),t.restore()}}const a=new Si(e);return a.colorSpace=Vn,a}function s0(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);return n.addColorStop(0,"rgba(22,28,21,.58)"),n.addColorStop(.58,"rgba(21,27,22,.31)"),n.addColorStop(1,"rgba(20,25,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new Si(e)}function l0(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},r={},s=e[0].morphTargetsRelative,l=new sn;let c=0;for(let u=0;u<e.length;++u){const f=e[u];let h=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p])}if(t){let p;if(n)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(n){let u=0;const f=[];for(let h=0;h<e.length;++h){const p=e[h].index;for(let v=0;v<p.count;++v)f.push(p.getX(v)+u);u+=e[h].attributes.position.count}l.setIndex(f)}for(const u in o){const f=ns(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let x=0;x<r[u].length;++x)p.push(r[u][x][h]);const v=ns(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function ns(e){let t,n,i,a=-1,o=0;for(let c=0;c<e.length;++c){const u=e[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}const r=new t(o),s=new bn(r,n,i);let l=0;for(let c=0;c<e.length;++c){const u=e[c];if(u.isInterleavedBufferAttribute){const f=l/n;for(let h=0,p=u.count;h<p;h++)for(let v=0;v<n;v++){const x=u.getComponent(h,v);s.setComponent(h+f,v,x)}}else r.set(u.array,l);l+=u.count*n}return a!==void 0&&(s.gpuType=a),s}const Y=4798509,At=5783344,Zt=9602677,je=12819542;let yo=3149;function Gh(e=3149){yo=e}function ne(){return yo=Math.imul(yo,1664525)+1013904223>>>0,yo/4294967296}function is(e){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.fillStyle="#ccc4b9",n.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let o=-32;o<256;o+=32){const r=o+(a%32?16:0),s=Math.floor(152+ne()*58);n.fillStyle="rgb("+s+","+(s-4)+","+(s-11)+")",n.beginPath(),n.roundRect(r+1,a+1,30,14,e==="roof"?2:5),n.fill(),n.fillStyle="rgba(255,244,218,.26)",n.fillRect(r+4,a+2,23,1)}for(let a=0;a<6200;a++)n.fillStyle=ne()>.5?"#ffffff10":"#39291f0e",n.fillRect(ne()*256,ne()*256,2,1);const i=new Si(t);return i.wrapS=i.wrapT=Mi,i.colorSpace=Vn,i}const os=48,as={wood:1.45,roof:3.1,plaster:4.7,stone:2.6,slate:2.2,floor:2,flags:3.2};class xn{constructor(t,n=!1,i=!1){this.spatial=n,this.single=i,this.mats=t}group=new dn;batches=new Map;lanterns=[];mats;add(t,n,i,a,o,r=0,s=0,l=0,c="plain"){const u=new Dt().compose(new ke(n,i,a),new Li().setFromEuler(new He(r,s,l)),new ke(1,1,1));t.applyMatrix4(u),c==="plain"&&[Y,At,8675391,8477499,8547148,7753780,9005643,7361080].includes(o)&&(c="wood"),c==="plain"&&o===Zt&&this.mats.stone&&(c="stone"),c==="plain"&&[12819312,11894879,13287584,9597534,12101766,Zt].includes(o)&&(c="plaster"),!this.mats[c]&&!this.single&&(c=c==="stone"?"plaster":c==="slate"?"roof":"plain"),as[c]&&Oh(t,as[c]);let f=new Ge(o);c==="roof"&&f.lerp(new Ge(16777215),.7),c==="slate"&&f.lerp(new Ge(9213078),.5),c==="wood"&&f.lerp(new Ge(16777215),.59),c==="plaster"&&f.lerp(new Ge(16777215),.27),c==="stone"&&f.lerp(new Ge(16777215),.35),c==="floor"&&f.lerp(new Ge(16777215),.4);const h=t.getAttribute("position"),p=[];for(let w=0;w<h.count;w++){const T=.96+.04*Math.sin(h.getY(w)*3+n);p.push(f.r*T,f.g*T,f.b*T)}t.setAttribute("color",new Pt(p,3)),t.getAttribute("uv")||t.setAttribute("uv",new Pt(new Float32Array(h.count*2),2));const v=t.index?t.toNonIndexed():t;v!==t&&t.dispose();const x=this.single?"plain":c,m=this.spatial?x+":"+Math.floor(n/os)+":"+Math.floor(a/os):x,d=this.batches.get(m)||[];d.push(v),this.batches.set(m,d)}box(t,n,i,a,o,r,s,l=0,c=0,u=0,f="plain"){this.add(new to(a,o,r),t,n,i,s,l,c,u,f)}cyl(t,n,i,a,o,r,s,l=10,c=0,u=0){this.add(new bt(a,o,r,l),t,n,i,s,u,0,c)}beam(t,n,i,a=Y){const o=new ke(...t),r=new ke(...n).sub(o),s=new to(i,r.length(),i);s.applyQuaternion(new Li().setFromUnitVectors(new ke(0,1,0),r.clone().normalize())),o.addScaledVector(r,.5),this.add(s,o.x,o.y,o.z,a)}done(){for(const[t,n]of this.batches){const i=new _t(l0(n),this.mats[t.split(":")[0]]);n.forEach(a=>a.dispose()),i.castShadow=t!=="ground"&&t!=="sign",i.receiveShadow=!0,this.group.add(i)}return this.batches.clear(),this.group}}function Xt(e,t,n,i=0){e.cyl(t,i+.58,n,.43,.48,1.05,8477499,11);for(const a of[.22,.88])e.cyl(t,i+a,n,.485,.485,.07,4276800,11)}function gn(e,t,n,i=2,a=1){e.box(t,1,n,i,.16,a,8675391);for(const o of[-1,1])for(const r of[-1,1])e.box(t+o*(i/2-.14),.48,n+r*(a/2-.12),.15,.96,.15,Y)}function Jt(e,t,n,i){e.lanterns.push([t,n,i]),e.box(t,n+.4,i,.51,.12,.48,4144179),e.box(t,n,i,.34,.65,.34,16763761,0,0,0,"light"),e.box(t,n-.36,i,.45,.12,.46,Y);for(const a of[-1,1])for(const o of[-1,1])e.box(t+a*.17,n,i+o*.17,.045,.69,.045,Y)}const Hh=1521728,$t=4354155,It=11289898,rs=16110228,$e=10128504,En=7300956,ss=14208178,Wo=14274488;function Gi(e=256){const t=document.createElement("canvas");return t.width=t.height=e,[t,t.getContext("2d")]}function Hi(e,t=!0){const n=new Si(e);return n.colorSpace=Vn,t&&(n.wrapS=n.wrapT=Mi),n.anisotropy=4,n}function Na(e,t,n){for(let i=0;i<t;i++)e.fillStyle=ne()>.5?"#ffffff0c":"#2a1e140f",e.fillRect(ne()*n,ne()*n,1+ne()*2,1)}function zh(){const[e,t]=Gi();t.fillStyle="#857a6c",t.fillRect(0,0,256,256);let n=0;for(;n<256;){const i=26+Math.floor(ne()*3)*6;let a=-Math.floor(ne()*40);for(;a<256;){const o=34+Math.floor(ne()*40),r=170+ne()*50;t.fillStyle=`rgb(${r},${r-6},${r-16})`,t.beginPath(),t.roundRect(a+2,n+2,o-3,Math.min(i,256-n)-3,3),t.fill(),t.fillStyle="rgba(255,246,226,.18)",t.fillRect(a+4,n+3,o-8,2),t.fillStyle="rgba(40,30,20,.12)",t.fillRect(a+3,n+i-5,o-6,2),a+=o}n+=i}return Na(t,5e3,256),Hi(e)}function Vh(){const[e,t]=Gi();t.fillStyle="#2e3e3d",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)for(let i=-16;i<256;i+=24){const a=i+(n/16%2?12:0),o=120+ne()*70;t.fillStyle=`rgb(${o-10},${o-2},${o+2})`,t.beginPath(),t.roundRect(a+1,n+1,22,15,[0,0,4,4]),t.fill(),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(a+2,n+12,20,2)}return Na(t,3e3,256),Hi(e)}function c0(){const[e,t]=Gi(512);t.fillStyle="#4b453d",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=64)for(let i=0;i<512;i+=64){const a=ne()>.6,o=a?2:1;for(let r=0;r<o;r++){const s=128+ne()*50,l=a?32:64;t.fillStyle=`rgb(${s+8},${s},${s-12})`,t.beginPath(),t.roundRect(i+r*l+3,n+3,l-6,58,6),t.fill(),t.fillStyle="rgba(255,240,210,.1)",t.fillRect(i+r*l+6,n+6,l-14,3)}}for(let n=0;n<9e3;n++)t.fillStyle=ne()>.5?"#ffffff0d":"#1e18100f",t.fillRect(ne()*512,ne()*512,2,2);return Hi(e)}function Wh(){const[e,t]=Gi();t.fillStyle="#6f6551",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=80+ne()*90;t.fillStyle=`rgb(${i+10},${i},${i-16})`,t.beginPath(),t.arc(ne()*256,ne()*256,1+ne()*2.6,0,7),t.fill()}for(let n=0;n<260;n++){t.strokeStyle=["#6d7a4f","#8a8a52","#a07d40"][n%3];const i=ne()*256,a=ne()*256;t.beginPath(),t.moveTo(i,a),t.lineTo(i+(ne()-.5)*6,a-4-ne()*6),t.stroke()}return Hi(e)}function kh(){const[e,t]=Gi();for(let n=0;n<256;n+=32){const i=120+ne()*40;t.fillStyle=`rgb(${i+30},${i+4},${i-24})`,t.fillRect(n,0,32,256),t.fillStyle="rgba(40,26,14,.5)",t.fillRect(n,0,2,256);const a=ne()*256;t.fillRect(n,a,32,2);for(let o=0;o<18;o++)t.fillStyle="rgba(60,36,20,.16)",t.fillRect(n+3+ne()*26,ne()*256,1,30+ne()*60)}return Na(t,2e3,256),Hi(e)}const jn={mortuary:0,mill:1,hall:2,inn:3,lodgings:4,apothecary:5,bath:6,cooper:7,bakery:8,weaver:9,house:10,scribe:11,guild:12,widow:13,ferry:14,carver:15};function Xh(){const[e,t]=Gi(512),n="#2a221b",i="#e9b866",a="#efe1bf",o="#a3412a",r="#2f5f66",s=(u,f,h)=>{const p=u%4*128,v=Math.floor(u/4)*128;t.save(),t.translate(p,v),t.fillStyle=f,t.fillRect(0,0,128,128),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(6,6,116,116),t.translate(64,64),t.lineCap=t.lineJoin="round",h(),t.restore()},l=(u,f)=>{t.fillStyle=u,t.beginPath(),f(),t.fill()},c=(u,f,h)=>{t.strokeStyle=u,t.lineWidth=f,t.beginPath(),h(),t.stroke()};return s(0,"#3d4a4a",()=>{l(a,()=>{t.moveTo(-40,20),t.quadraticCurveTo(0,-46,40,20),t.closePath()}),c(n,4,()=>{t.moveTo(-20,8),t.quadraticCurveTo(0,18,20,8)})}),s(1,r,()=>{c(a,7,()=>t.arc(0,0,36,0,7));for(let u=0;u<8;u++)c(a,4,()=>{t.moveTo(0,0),t.lineTo(Math.cos(u*.785)*36,Math.sin(u*.785)*36)})}),s(2,o,()=>{l(i,()=>t.arc(0,-6,28,0,7)),l(o,()=>t.arc(0,-6,14,0,7)),l(i,()=>{t.moveTo(-14,16),t.lineTo(-22,44),t.lineTo(-6,34),t.lineTo(0,20),t.moveTo(14,16),t.lineTo(22,44),t.lineTo(6,34),t.lineTo(0,20)})}),s(3,"#c69a52",()=>{l(n,()=>t.ellipse(0,14,14,24,0,0,7));for(const u of[-1,1])c(n,6,()=>{t.moveTo(u*8,-6),t.quadraticCurveTo(u*30,-20,u*26,-46)}),c(n,5,()=>{t.moveTo(u*22,-22),t.lineTo(u*40,-30),t.moveTo(u*26,-34),t.lineTo(u*14,-44)})}),s(4,"#3b3732",()=>{l(a,()=>{t.ellipse(-8,-4,22,26,0,0,7)}),l(a,()=>{t.moveTo(8,-10),t.quadraticCurveTo(50,6,42,30),t.quadraticCurveTo(20,16,6,14)}),l(n,()=>t.arc(-6,-8,6,0,7))}),s(5,"#4d5e45",()=>{l(i,()=>{t.moveTo(-34,-4),t.lineTo(34,-4),t.quadraticCurveTo(30,36,0,38),t.quadraticCurveTo(-30,36,-34,-4)}),c(a,9,()=>{t.moveTo(8,-4),t.lineTo(30,-42)})}),s(6,"#6b4a35",()=>{l(i,()=>{t.moveTo(-30,-6),t.lineTo(30,-6),t.lineTo(22,38),t.lineTo(-22,38)}),c(n,4,()=>{t.moveTo(-26,10),t.lineTo(26,10),t.moveTo(-24,24),t.lineTo(24,24)}),c("#7f9a55",6,()=>{for(let u=0;u<6;u++)t.moveTo(0,-8),t.lineTo(-24+u*10,-46)})}),s(7,"#3e4c48",()=>{l(i,()=>t.ellipse(0,0,28,40,0,0,7)),c(n,5,()=>{t.moveTo(-28,-16),t.lineTo(28,-16),t.moveTo(-28,16),t.lineTo(28,16)})}),s(8,"#7a3d2a",()=>{c(i,11,()=>{t.moveTo(-30,26),t.bezierCurveTo(-60,-40,20,-40,16,8),t.moveTo(30,26),t.bezierCurveTo(60,-40,-20,-40,-16,8)})}),s(9,"#5d4062",()=>{l(i,()=>{t.moveTo(-46,0),t.quadraticCurveTo(0,-22,46,0),t.quadraticCurveTo(0,22,-46,0)}),c("#9fc0c8",4,()=>{t.moveTo(-40,30),t.quadraticCurveTo(0,6,40,34)})}),s(10,"#2f3c46",()=>{l(i,()=>t.ellipse(0,22,34,12,0,0,7)),l("#f3cf72",()=>{t.moveTo(-6,8),t.quadraticCurveTo(-10,-24,0,-44),t.quadraticCurveTo(10,-24,6,8)})}),s(11,"#46413b",()=>{l(a,()=>{t.moveTo(-30,40),t.quadraticCurveTo(-10,-20,40,-44),t.quadraticCurveTo(10,0,-24,40)}),l(n,()=>t.ellipse(22,30,16,10,0,0,7))}),s(12,"#6c5a33",()=>{c(a,6,()=>{t.moveTo(0,-40),t.lineTo(0,36),t.moveTo(-40,-26),t.lineTo(40,-26),t.moveTo(-36,-26),t.lineTo(-44,6),t.moveTo(-36,-26),t.lineTo(-28,6),t.moveTo(36,-26),t.lineTo(28,6),t.moveTo(36,-26),t.lineTo(44,6),t.moveTo(-20,36),t.lineTo(20,36)}),l(i,()=>t.ellipse(-36,8,13,5,0,0,7)),l(i,()=>t.ellipse(36,8,13,5,0,0,7))}),s(13,"#3f5a44",()=>{l("#b6a65a",()=>t.ellipse(0,-4,26,36,0,0,7)),c("#3f5a44",3,()=>{t.moveTo(0,-38),t.lineTo(0,44)})}),s(14,r,()=>{c(a,7,()=>{t.moveTo(-40,-40),t.lineTo(24,24)}),l(a,()=>t.ellipse(30,30,10,18,-.78,0,7)),c("#9fc0c8",5,()=>{t.moveTo(-50,34),t.quadraticCurveTo(-30,22,-10,34),t.quadraticCurveTo(10,46,30,34)})}),s(15,"#7c5a3a",()=>{l(a,()=>{t.moveTo(-44,10),t.lineTo(30,-24),t.lineTo(34,-14),t.lineTo(-40,20)}),l(n,()=>t.roundRect(30,-34,16,26,4))}),Hi(e,!1)}class La{constructor(t,n,i,a){this.k=t,this.x=n,this.z=i,this.s=a}X(t){return this.x+this.s*t}add(t,n,i,a,o,r=0,s=0,l=0,c="plain"){if(this.s<0){const u=new Dt().makeRotationFromEuler(new He(r,s,l));t.applyMatrix4(u),Yh(t),this.k.add(t,this.X(n),i,this.z+a,o,0,0,0,c)}else this.k.add(t,this.X(n),i,this.z+a,o,r,s,l,c)}box(t,n,i,a,o,r,s,l=0,c=0,u=0,f="plain"){this.k.box(this.X(t),n,this.z+i,a,o,r,s,l,this.s*c,this.s*u,f)}cyl(t,n,i,a,o,r,s,l=10,c=0,u=0,f="plain"){this.k.add(new bt(a,o,r,l),this.X(t),n,this.z+i,s,u,0,this.s*c,f)}beam(t,n,i,a=Y){this.k.beam([this.X(t[0]),t[1],this.z+t[2]],[this.X(n[0]),n[1],this.z+n[2]],i,a)}}function Yh(e){e.scale(-1,1,1);const t=n=>{const i=n.array,a=n.itemSize;for(let o=0;o<n.count;o+=3)for(let r=0;r<a;r++){const s=i[(o+1)*a+r];i[(o+1)*a+r]=i[(o+2)*a+r],i[(o+2)*a+r]=s}};if(e.index){const n=e.index.array;for(let i=0;i<n.length;i+=3){const a=n[i+1];n[i+1]=n[i+2],n[i+2]=a}}else for(const n of Object.keys(e.attributes))t(e.attributes[n])}function ls(e){const t=new sn;return t.setAttribute("position",new Pt(e.flat(),3)),t.computeVertexNormals(),t}function Wt(e,t){const n=t.over??.55,i=t.col??It,a=t.type??"roof",o=(t.u0+t.u1)/2,r=(t.v0+t.v1)/2;if(t.along==="v"){const s=(t.u1-t.u0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const u of[-1,1])e.box(o+u*(s/2+n/2*Math.cos(l)),t.y+t.rise/2-n/2*Math.sin(l)+.12,r,c,.24,t.v1-t.v0+n*2,i,0,0,-l*u,a);if(e.box(o,t.y+t.rise+.12,r,.34,.26,t.v1-t.v0+n*2,5978668),!t.noGable)for(const u of[t.v0,t.v1])e.add(ls([[t.u0-o,0,0],[t.u1-o,0,0],[0,t.rise,0]]),o,t.y,u,t.wall??ss,0,0,0,t.wallType??"plain")}else{const s=(t.v1-t.v0)/2,l=Math.atan2(t.rise,s),c=Math.hypot(s,t.rise)+n;for(const u of[-1,1])e.box(o,t.y+t.rise/2-n/2*Math.sin(l)+.12,r+u*(s/2+n/2*Math.cos(l)),t.u1-t.u0+n*2,.24,c,i,l*u,0,0,a);if(e.box(o,t.y+t.rise+.12,r,t.u1-t.u0+n*2,.26,.34,5978668),!t.noGable)for(const u of[t.u0,t.u1])e.add(ls([[0,0,t.v0-r],[0,0,t.v1-r],[0,t.rise,0]]),u,t.y,r,t.wall??ss,0,0,0,t.wallType??"plain")}}function Ze(e,t,n,i,a,o,r,s,l,c="plain"){t.axis==="u"?e.box(t.at+t.n*a,i,n,s,r,o,l,0,0,0,c):e.box(n,i,t.at+t.n*a,o,r,s,l,0,0,0,c)}function Ht(e,t,n,i,a=.9,o=1.25,r=!1,s=4354155){if(Ze(e,t,n,i,.02,a+.22,o+.22,.14,At),Ze(e,t,n,i,.07,a,o,.08,r?15249506:3426122,r?"light":"plain"),Ze(e,t,n,i,.12,.07,o,.06,Y),Ze(e,t,n,i+o*.1,.12,a,.07,.06,Y),Ze(e,t,n,i-o/2-.1,.12,a+.36,.1,.22,At),s>=0)for(const l of[-1,1])Ze(e,t,n+l*(a/2+.27),i,.08,.42,o+.1,.06,s)}function In(e,t,n,i=1.3,a=2.35,o=7227953,r=0){Ze(e,t,n,r+a/2+.12,.02,i+.34,a+.25,.16,Y),Ze(e,t,n,r+a/2,.07,i,a,.08,o);for(let s=1;s<4;s++)Ze(e,t,n-i/2+s*i/4,r+a/2,.12,.04,a,.03,3942942);for(const s of[.55,a-.5])Ze(e,t,n,r+s,.13,i*.9,.08,.04,3026476);Ze(e,t,n+i*.32,r+1.15,.16,.1,.1,.08,je)}function Qn(e,t,n,i,a,o,r=1.6,s=!0){const l=Math.max(2,Math.round((i-n)/r)),c=(i-n)/l;for(let u=0;u<=l;u++)Ze(e,t,n+u*c,(a+o)/2,.06,.18,o-a,.12,Y);for(const u of[a+.08,o-.08])Ze(e,t,(n+i)/2,u,.06,i-n+.1,.18,.13,Y);if(s)for(let u=0;u<l;u+=2){const f=(v,x)=>t.axis==="u"?[t.at+t.n*.06,x,v]:[v,x,t.at+t.n*.06],h=n+u*c,p=u/2%2;e.beam(f(p?h+c:h,a+.1),f(p?h:h+c,o-.1),.14)}}function Jn(e,t,n,i,a,o=1.1){const s=(x,m)=>t.axis==="u"?[t.at+t.n*x,m,n]:[n,m,t.at+t.n*x];e.beam(s(0,i+o/2+.12),s(1.15+.2,i+o/2+.12),.11),e.beam(s(0,i-.2),s(1.15*.6,i+o/2+.1),.08);for(const x of[.25,1.15])e.beam(s(x,i+o/2+.12),s(x,i+o/2-.02),.03,3026476);const l=new Qt(o,o),c=l.getAttribute("uv"),u=a%4/4,f=1-(Math.floor(a/4)+1)/4;for(let x=0;x<c.count;x++)c.setXY(x,u+c.getX(x)/4,f+c.getY(x)/4);const h=1.15*.62+.1,p=s(h,i),v=l.clone();t.axis==="u"?(e.add(l,p[0],p[1],p[2]+.04,16777215,0,0,0,"sign"),e.add(v,p[0],p[1],p[2]-.04,16777215,0,Math.PI,0,"sign"),e.box(p[0],p[1],p[2],o+.1,o+.1,.05,3812128)):(e.add(l,p[0]+.04,p[1],p[2],16777215,0,Math.PI/2,0,"sign"),e.add(v,p[0]-.04,p[1],p[2],16777215,0,-Math.PI/2,0,"sign"),e.box(p[0],p[1],p[2],.05,o+.1,o+.1,3812128))}function ti(e,t,n,i,a,o=9398866){e.box(t,i+a/2,n,.9,a,.9,o,0,0,0,"stone"),e.box(t,i+a+.1,n,1.1,.2,1.1,5917246)}function f0(){const e=new lo;return e.moveTo(-.16,-.12),e.lineTo(.06,-.12),e.quadraticCurveTo(.12,-.12,.12,-.06),e.lineTo(.12,-.02),e.lineTo(.36,-.02),e.quadraticCurveTo(.4,.02,.36,.05),e.lineTo(.1,.05),e.lineTo(.1,.08),e.quadraticCurveTo(.04,.2,-.02,.16),e.lineTo(0,.08),e.lineTo(-.16,.08),e.quadraticCurveTo(-.24,.08,-.24,-.02),e.quadraticCurveTo(-.24,-.12,-.16,-.12),new Ua(e,{depth:.015,bevelEnabled:!1})}function qh(e){if(e.stone)return e;const t=n=>new on({vertexColors:!0,...n});return e.stone=t({map:zh(),roughness:.93,side:Nt}),e.slate=t({map:Vh(),roughness:.7}),e.sign=t({map:Xh(),roughness:.8}),e.floor=t({map:kh(),roughness:.82}),e.flags=t({map:c0(),roughness:.88}),e.cloth=t({roughness:1,side:Nt}),e}function Kh(e){const t=new on({vertexColors:!0,roughness:.86,side:Nt}),n=new xn({plain:t},!1,!0);e(n);const i=n.done();return i.userData.own=!0,i}function Un(e,t,n,i,a,o={}){const r={value:0},s={value:0},l={value:i},c={value:new Ge(n)},u=new Ge(n),f=new rn({transparent:!0,depthWrite:!1,blending:Sa,side:Nt,uniforms:{time:r,angle:s,col:c,k:l},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float time,k,angle;uniform vec3 col;
void main(){vec2 p=vUv-.5;float a=1.;
${a==="shaft"?"a=smoothstep(.5,.3,abs(p.x))*smoothstep(0.,.6,vUv.y)*(.75+.25*sin(time*.6+vUv.y*7.));":a==="patch"?"a=smoothstep(.5,.18,abs(p.x))*smoothstep(.5,.18,abs(p.y));":`float r=length(p*vec2(1.,${(t/e).toFixed(3)}));float ang=atan(p.y,p.x)-angle;
float spoke=smoothstep(.12,.3,abs(fract(ang*${((o.spokes??8)/(Math.PI*2)).toFixed(4)})-.5));
float rim=smoothstep(.36,.4,r)*(1.-smoothstep(.43,.47,r));
a=smoothstep(.5,.3,abs(p.x))*smoothstep(.5,.3,abs(p.y))*mix(1.,spoke,smoothstep(.06,.1,r))*(1.-rim*.8);`}
gl_FragColor=vec4(col*a*k,1.);}`}),h=new _t(new Qt(e,t),f);let p=null;return h.onBeforeRender=(v,x)=>{if(r.value=performance.now()/1e3,o.angle&&(s.value=o.angle()),o.sun){p||x.traverse(d=>{!p&&d instanceof Qs&&(p=d)});const m=p?Math.min(1.2,p.intensity/2):1;l.value=i*m,p&&c.value.copy(u).lerp(p.color,.5)}},h.renderOrder=2,h}function hn(e,t,n,i){const a=i instanceof zl?i:Kh(i);return a.position.set(...n.at),a.rotation.y=n.ry??0,a.name=n.id,e.add(a),Vl({id:n.id,name:n.name,place:n.place,inside:n.inside,pos:[t.x+n.at[0],n.at[1],t.z+n.at[2]],reach:n.reach,obj:a}),a}const pn={hand:"Painted hand|Нарисованная рука|Maalitud käsi",estates:"Estates list|Список наследств|Pärandite nimekiri",curtain:"Linen curtain|Льняная занавесь|Linane kardin",slate:"Arrivals slate|Доска поступлений|Saabujate tahvel",tally:"Lead tally|Свинцовая бирка|Pliimärk",basin:"Basin|Таз|Kauss",mark:"Split wheel mark|Расколотый знак колеса|Lõhenenud rattamärk",stone:"Loose stone|Шатающийся камень|Lahtine kivi",shelf:"Public shelf|Общая полка|Avalik riiul",counter:"Public counter|Общая стойка|Avalik lett",graves:"Two family graves|Две семейные могилы|Kaks perekonnahauda"};function $h(e,t){let n="market",i=1/0;for(const a of Js){const o=Ta(a,.2),r=Math.hypot(e-o.x,t-o.z);r<i&&(i=r,n=a.id)}return n}function d0(e){e.box(0,0,0,1.5,1.05,.08,5914672),e.box(0,.58,.02,1.62,.1,.14,Y),e.box(0,-.58,.02,1.62,.1,.14,Y);for(let t=0;t<7;t++){const n=-.52+t%4*.34+(t>3?.17:0),i=t>3?-.22:.2;e.box(n,i,.05,.26,.34,.012,[15326400,14207398,15721676][t%3],0,0,(ne()-.5)*.12);for(let a=0;a<5;a++)e.box(n-.02,i+.11-a*.055,.058,.16-a%2*.05,.012,.004,7168597);e.box(n,i+.15,.062,.03,.03,.01,10699050)}}function Zh(e,t,n=15919055){e.box(0,0,-.03,.62,.42,.05,4010280);const i=f0();i.scale(1.3,1.3,1),e.add(i,.02,-.04,0,n,0,0,Math.PI/2)}function jh(e,t){const n=new lo;n.moveTo(-6.2,0),n.lineTo(-2.1,0),n.lineTo(-2.1,3.7),n.absarc(0,3.7,2.1,Math.PI,0,!0),n.lineTo(2.1,0),n.lineTo(6.2,0),n.lineTo(6.2,9.6),n.lineTo(-6.2,9.6),n.closePath();const i=new Ua(n,{depth:4.8,bevelEnabled:!1,curveSegments:14});e.add(i,0,0,73.6,$e,0,0,0,"stone");for(let r=0;r<=10;r++){const s=Math.PI-r/10*Math.PI;e.box(Math.cos(s)*2.35,3.7+Math.sin(s)*2.35,73.5,.5,.62,.2,11708048,0,0,s-Math.PI/2,"stone")}e.box(0,6.25,73.45,.6,.8,.3,12760734,0,0,0,"stone");for(let r=-3;r<=3;r++)e.box(r*.55,5.2,76,.09,1.7,.09,3813417);for(let r=0;r<3;r++)e.box(0,4.55+r*.55,76,4.1,.09,.09,3813417);for(const r of[-1,1]){e.box(r*1.98,1.9,74.5,.14,3.6,1.9,6177328);for(let s=0;s<4;s++)e.box(r*1.9,.6+s*.95,74.5,.05,.1,1.85,3091754)}for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,73.75,1,1,.5,$e,0,0,0,"stone");for(let r=0;r<7;r++)e.box(-5.6+r*1.86,10.1,78.25,1,1,.5,$e,0,0,0,"stone");e.box(0,9.7,76,12.6,.25,5,8747627,0,0,0,"stone");for(const r of[-1,1]){const s=r*8.4;e.add(new bt(3.1,3.5,13,14),s,6.5,76,$e,0,0,0,"stone"),e.add(new bt(3.45,3.2,.7,14),s,13.2,76,8747627,0,0,0,"stone"),e.add(new bt(.02,3.9,6.2,14),s,16.6,76,$t,0,0,0,"slate"),e.beam([s,19.6,76],[s,21.2,76],.08,je);for(const[l,c]of[[4.5,.5],[8.2,-.4],[11.3,.1]])e.box(s+3.38*Math.sin(c*r),l,76-3.38*Math.cos(c*r),.26,1,.2,2827810,0,-c*r)}for(const r of[-1,1]){e.box(r*36.5,3.6,76,51,7.2,2.6,$e,0,0,0,"stone");for(let s=0;s<26;s++)e.box(r*(12+s*1.96),7.65,75,1,.9,.5,$e,0,0,0,"stone");for(let s=0;s<6;s++)e.box(r*(16+s*9),3,74.4,1.2,6,.9,8747627,0,0,0,"stone")}e.box(0,.015,86,6,.03,16,8022610),Jt(e,-3.2,3.1,73),Jt(e,3.2,3.1,73);const a=2.7,o=57;for(const r of[-.95,.95])e.box(a+r,1.3,o,.16,2.6,.16,Y);e.box(a,2.75,o,2.4,.12,.8,7027240,.25),e.box(a,2.62,o,2.2,.1,.18,Y),hn(t,{x:0,z:0},{id:"gate:board",place:"gate",inside:!1,name:pn.estates,at:[a,1.85,o+.1]},d0),hn(t,{x:0,z:0},{id:"gate:hand",place:"gate",inside:!1,name:pn.hand,at:[a+.95,.95,o+.12]},r=>Zh(r))}function Qh(e){const t=new Set(["gate"]),n=[[6.2,53,0],[6.2,31,0],[6.2,9,0],[6.2,-13,0],[6.2,-35,0],[6.2,-57,-Math.PI/2]];for(const[i,a,o]of n){const r=$h(i,a);t.has(r)||(t.add(r),hn(e,{x:0,z:0},{id:"route:hand",place:r,inside:!1,name:pn.hand,at:[i,1.6,a+.12]},s=>{s.box(0,0,-.03,.5,.36,.05,4010280);const l=f0();l.scale(1.1,1.1,1),s.add(l,0,0,0,15919055,0,0,o?0:Math.PI/2)}))}}function Jh(e,t){const n=Dn(t.id),i=n.d/2,a=n.w/2,o={axis:"u",at:i,n:1},r=9274742;e.box(0,.3,0,n.d+.3,.6,n.w+.3,En,0,0,0,"stone"),e.box(0,n.h/2,0,n.d,n.h,n.w,r,0,0,0,"stone"),Wt(e,{u0:-i,u1:i,v0:-a,v1:a,y:n.h,rise:4.4,along:"v",col:$t,type:"slate",wall:r,wallType:"stone",over:.45});for(const l of[-i,i])for(const c of[-a,a])for(let u=.4;u<n.h;u+=.7)e.box(l,u,c,.5,.32,.5,11774097,0,0,0,"stone");for(const l of[-3.2,3.2]){Ze(e,o,l,2,.03,.7,1.1,.1,10918531,"stone"),Ze(e,o,l,2,.08,.42,.85,.06,2765878);for(const c of[-.1,.1])Ze(e,o,l+c,2,.12,.04,.85,.04,2500132)}for(const l of[-a,a])e.cyl(0,n.h+1.6,l+Math.sign(l)*.04,.45,.45,.1,11774097,14,0,Math.PI/2),e.cyl(0,n.h+1.6,l+Math.sign(l)*.08,.3,.3,.1,2765878,14,0,Math.PI/2);In(e,o,0,1.25,2.3,4863528);const s=i+n.out;for(const l of[-1.4,1.4])e.box(s-.2,1.35,l,.24,2.7,.24,Y),e.box(s-.2,.15,l,.42,.3,.42,En,0,0,0,"stone"),e.box(i+.95,.45,l*1.05,1.6,.12,.42,En,0,0,0,"stone");Wt(e,{u0:i-.2,u1:s+.1,v0:-1.75,v1:1.75,y:2.75,rise:1.25,along:"u",col:$t,type:"slate",wall:Y,over:.25}),e.box(s-.2,2.75,0,.22,.2,3.2,Y),e.box(i+.95,.06,0,n.out+.4,.12,3.1,10589567,0,0,0,"stone"),e.beam([i+.1,2.45,-.95],[i+.7,2.45,-.95],.08,3026476),e.cyl(i+.7,2.25,-.95,.08,.2,.3,je,10),e.beam([i+.7,2.1,-.95],[i+.7,1.05,-.95],.025,11902584),e.box(i+.7,1,-.95,.07,.18,.07,Y),Jt(e.k,e.X(i+.45),2.2,e.z+1),Jn(e,{axis:"v",at:-a,n:-1},2.8,2.5,jn.mortuary,.8),e.box(1.2,.75,-a-.9,2.4,.1,.8,6112822);for(const l of[.2,2.2])e.cyl(l,.4,-a-1.35,.4,.4,.08,Y,12,0,Math.PI/2);e.beam([2.4,.78,-a-.7],[3.6,.3,-a-.7],.07),e.beam([2.4,.78,-a-1.1],[3.6,.3,-a-1.1],.07),e.cyl(-2.5,1.5,a+2.2,.2,.22,3,4930092,7);for(let l=0;l<3;l++)e.cyl(-2.5,2.4+l*1.1,a+2.2,.2,1.4-l*.35,1.7,3623229,9)}function ep(e,t){const n=Dn(t.id),i=n.d/2,a=n.w/2,o=3.4,r={axis:"u",at:i,n:1},s=14203274;e.box(0,o/2,0,n.d,o,n.w,$e,0,0,0,"stone"),e.box(.2,(o+n.h)/2+.1,0,n.d+.4,n.h-o,n.w+.3,s,0,0,0,"plaster"),e.box(.2,o+.1,0,n.d+.7,.22,n.w+.5,Y);for(let v=-a;v<=a;v+=1.4)e.box(i+.35,o-.05,v,.5,.18,.16,Y);Qn(e,{axis:"u",at:i+.4,n:1},-a-.1,a+.1,o+.2,n.h,1.75),Qn(e,{axis:"v",at:a+.15,n:1},-i+.2,i+.6,o+.2,n.h,1.6),Qn(e,{axis:"v",at:-a-.15,n:-1},-i+.2,i+.6,o+.2,n.h,1.6),Wt(e,{u0:-i-.1,u1:i+.5,v0:-a-.15,v1:a+.15,y:n.h+.1,rise:5.4,along:"v",col:It,wall:s,wallType:"plaster"});const l=-1.6;e.box(i+.6,n.h+1.1,l,1.4,2.2,2.2,s,0,0,0,"plaster"),Wt(e,{u0:i-.2,u1:i+1.4,v0:l-1.2,v1:l+1.2,y:n.h+2.2,rise:1.2,along:"u",col:It,wall:s,wallType:"plaster",over:.3}),Ze(e,{axis:"u",at:i+1.3,n:1},l,n.h+1,.01,1.1,1.6,.08,3812129),e.beam([i+1.2,n.h+2,l],[i+2.4,n.h+2,l],.2),e.cyl(i+2.3,n.h+1.8,l,.18,.18,.12,3026476,10,0,Math.PI/2),e.beam([i+2.4,n.h+1.7,l],[i+2.4,3.2,l],.03,11902584),e.add(new zt(.4,8,6).scale(1,1.3,.9),i+2.4,2.8,l,14141606);const c={axis:"u",at:i+.4,n:1};for(const v of[-5.2,1,5.2])Ht(e,c,v,n.h-1.4,.9,1.1,v>4);Ht(e,r,5.4,1.9,.6,.8,!1,-1),In(e,r,n.dz,1.6,2.5,6965811),e.box(i+.9,2.95,n.dz,1.6,.12,2.6,It,0,0,-.35,"roof");for(const v of[-.8,.8])e.beam([i+.05,2.6,n.dz+v],[i+1.5,2.95,n.dz+v],.08);for(let v=0;v<4;v++)e.add(new zt(.34,8,6).scale(1,1.25,.85),i+.6,.42+(v>2?.6:0),n.dz+1.6+v%3*.6,13811866);Jn(e,r,n.dz-1.6,3,jn.mill,.9),ti(e,-2,-a+2,n.h+2.4,4.2);const u=i+.2,f=i+2.6,h=-a-1.2,p=-1.4;e.box((u+f)/2,-.75,(h+p)/2,f-u,.1,p-h,1977128);for(const v of[u,f])e.box(v,-.3,(h+p)/2,.3,.8,p-h,En,0,0,0,"stone");for(const v of[h,p])e.box((u+f)/2,-.3,v,f-u,.8,.3,En,0,0,0,"stone");for(const v of[u+.15,f-.15])e.box(v,1,h+.6,.22,2.6,.22,Y);e.box((u+f)/2,2.25,h+.6,f-u,.2,.25,Y),e.box((u+f)/2,.2,h+.6,f-u-.3,1.2,.1,6243890),e.beam([(u+f)/2,.8,h+.6],[(u+f)/2,2.9,h+.6],.08);for(const[v,x,m]of[[2.95,12103063,.24],[2.75,14735039,.42]]){const d=new Rt(v,.03,4,28,Math.PI*.6);e.add(d,i+.03,2.6-m*.1,-4.6,x,0,Math.PI/2,Math.PI*.2)}}function tp(e){const t=Dn(e.id);return{x:e.x+e.door*(t.d/2+1.4),y:2,z:e.z-4.6}}function np(e,t){const n=Dn(t.id),i=n.d/2,a=n.w/2,o=i+n.out,r=4.4,s=14733224;e.box(0,r/2,0,n.d,r,n.w,$e,0,0,0,"stone"),e.box(n.out/2,(r+n.h)/2,0,n.d+n.out,n.h-r,n.w,s,0,0,0,"plaster"),e.box(n.out/2,r+.05,0,n.d+n.out+.2,.3,n.w+.2,11774097,0,0,0,"stone"),e.box(n.out/2,n.h-.1,0,n.d+n.out+.3,.3,n.w+.3,Y);const l=new lo,c=[-8,-4.8,-1.6,1.6,4.8,8];l.moveTo(-8.4,0);for(let d=0;d<c.length-1;d++){const w=c[d]+.4,T=c[d+1]-.4,M=(T-w)/2;l.lineTo(w,0),l.lineTo(w,2.6),l.absarc(w+M,2.6,M,Math.PI,0,!0),l.lineTo(T,0)}l.lineTo(8.4,0),l.lineTo(8.4,r),l.lineTo(-8.4,r),l.closePath();const u=new Ua(l,{depth:.7,bevelEnabled:!1,curveSegments:8});e.add(u,o,0,0,$e,0,-Math.PI/2,0,"stone"),e.box((i+o)/2,r-.15,0,n.out,.2,n.w,10128504,0,0,0,"stone");for(let d=0;d<3;d++)e.box(o+.35+d*.4,.1+(2-d)*.08,0,.5,.2+(2-d)*.16,9.8-d*.6,10918531,0,0,0,"stone");const f={axis:"u",at:i,n:1};In(e,f,0,2,2.9,5913128);for(const d of[-6.4,-3.2,3.2,6.4])Ht(e,f,d,1.9,1,1.4,!1,-1);const h={axis:"u",at:o,n:1};for(const d of[-6.4,-3.6,3.6,6.4])Ht(e,h,d,r+1.7,1,1.9,d===-3.6,4354155);Ze(e,h,0,r+1.8,.02,1.9,1.9,.12,3100497),e.cyl(o+.12,r+1.8,0,.7,.7,.08,12884562,16,Math.PI/2),e.cyl(o+.16,r+1.8,0,.42,.42,.08,10699050,16,Math.PI/2),e.box(o+.45,r+.4,0,.7,.12,2.6,Y);for(let d=-1.2;d<=1.2;d+=.3)e.box(o+.75,r+.75,d,.06,.7,.06,Y);e.box(o+.75,r+1.1,0,.1,.1,2.6,Y);const p=-i-.2,v=o+.2;Wt(e,{u0:p,u1:v,v0:-a-.2,v1:a+.2,y:n.h,rise:5.8,along:"v",col:It,wall:s,wallType:"plaster"});const x=(p+v)/2,m=n.h+5.6;e.box(x,m+.3,0,1.7,.6,1.7,Y);for(const d of[-.7,.7])for(const w of[-.7,.7])e.box(x+d,m+1.4,w,.16,1.8,.16,Y);e.cyl(x,m+1.3,0,.14,.42,.6,je,12),e.box(x,m+2.35,0,1.95,.16,1.95,Y),e.add(new bt(.02,1.4,1.9,4),x,m+3.35,0,$t,0,Math.PI/4,0,"slate"),e.beam([x,m+4.2,0],[x,m+5,0],.07,je),ti(e,-1.5,-a+1.5,n.h+2,4.6),ti(e,-1.5,a-1.5,n.h+2,4.6),Jn(e,{axis:"u",at:o,n:1},-a+.6,r-.9,jn.hall,.85);for(const d of[-4.8,4.8])Jt(e.k,e.X(o+.35),3.1,e.z+d)}function ip(e,t){const n=Dn(t.id),i=n.d/2,a=n.w/2,o=13209186,r=14861203,s={axis:"u",at:i,n:1},l=.5,c=3.2;e.box(0,c/2,0,n.d,c,n.w,o,0,0,0,"plaster"),e.box(l/2,(c+n.h)/2+.1,0,n.d+l,n.h-c,n.w+.2,r,0,0,0,"plaster"),e.box(l/2,c+.1,0,n.d+l+.2,.24,n.w+.4,Y);for(let d=-a;d<=a;d+=1.2)e.box(i+.3,c-.06,d,.6,.18,.16,Y);Qn(e,s,-a,a,.1,c,2.2,!1),Qn(e,{axis:"u",at:i+l,n:1},-a,a,c+.2,n.h,1.4),Wt(e,{u0:-i,u1:i+l+.1,v0:-a-.1,v1:a+.1,y:n.h+.1,rise:5.2,along:"v",col:It,wall:r,wallType:"plaster"});for(const d of[-3.4,3.4])e.box(i-.4,n.h+1,d,1.6,1.8,1.6,r,0,0,0,"plaster"),Wt(e,{u0:i-1.2,u1:i+.45,v0:d-.95,v1:d+.95,y:n.h+1.9,rise:.95,along:"u",col:It,wall:r,over:.2}),Ht(e,{axis:"u",at:i+.4,n:1},d,n.h+.95,.7,.8,d>0,-1);for(const d of[-5.2,-2,4.4])Ht(e,s,d,1.6,1.1,1.2,!0,8141355);for(const d of[-5.2,-1.8,1.8,5.2])Ht(e,{axis:"u",at:i+l,n:1},d,c+1.5,1,1.15,d<0,8141355);In(e,s,n.dz??0,1.5,2.45,6041378),ti(e,-2,3,n.h+2.6,4.2),ti(e,-2,-4.5,n.h+2.6,4.2);const[u,f,h,p]=n.extra[0],v=(h+p)/2,x=5.4;e.box((u+f)/2-.2,x/2,v,f-u+.4,x,p-h,12089687,0,0,0,"plaster"),Wt(e,{u0:u-.4,u1:f+.2,v0:h,v1:p,y:x,rise:3.2,along:"u",col:It,wall:12089687,wallType:"plaster",over:.35});const m={axis:"u",at:f,n:1};Qn(e,m,h,p,.1,x,1.6),Ht(e,m,v-.9,1.6,.9,1.1,!0,8141355),Ht(e,m,v+.9,3.9,.9,1.1,!1,8141355),e.beam([f,3.3,p],[f+.9,3.3,p+.3],.08,3026476),e.beam([f+.9,3.3,p+.3],[f+.9,3,p+.3],.03,3026476),e.box(f+.9,2.65,p+.3,.5,.7,.5,13647914,0,0,0,"light"),e.box(f+.9,3.05,p+.3,.62,.12,.62,3025446),e.box(f+.9,2.26,p+.3,.56,.1,.56,3025446),Jn(e,{axis:"v",at:p,n:1},f-.9,3.9,jn.inn,1.35),e.box(i+1.8,.55,a-.15,3.6,1.1,.4,$e,0,0,0,"stone"),e.box(i+3.6,1,a-.15,.55,2,.55,$e,0,0,0,"stone"),e.box(i+.5,.45,2.4,.45,.1,2.2,Y);for(const d of[1.5,3.3])e.box(i+.5,.22,d,.35,.44,.12,Y);e.box(i+2.6,.4,5.6,.8,.8,1.9,En,0,0,0,"stone"),e.box(i+2.6,.78,5.6,.6,.05,1.7,2969943,0,0,0,"light"),Xt(e.k,e.X(i+.6),e.z+5.9),Xt(e.k,e.X(i+.6),e.z+4.9),e.beam([i,2.8,-1.4],[i+2.6,2.8,-1.4],.12),e.beam([i,2.8,1.4],[i+2.6,2.8,1.4],.12),e.beam([i+2.6,0,-1.4],[i+2.6,2.8,-1.4],.14),e.beam([i+2.6,0,1.4],[i+2.6,2.8,1.4],.14);for(let d=-1.4;d<=1.4;d+=.47)e.box(i+1.3,2.9,d,2.7,.07,.07,Y);for(let d=0;d<26;d++)e.box(i+ne()*2.6,3,-1.5+ne()*3,.35,.12,.35,[7109182,9206842,10510638][d%3],0,ne()*3);Jt(e.k,e.X(i+.35),2.3,e.z+1.2);for(let d=0;d<3;d++)e.cyl(f+.15,2.05,p+.7+d*.3,.07,.06,.16,9071174,8)}function op(e,t){const n=Dn(t.id),i=n.d/2,a=n.w/2,o={axis:"u",at:i,n:1};e.box(0,n.h/2,0,n.d,n.h,n.w,$e,0,0,0,"stone");for(const s of n.extra??[])e.box((s[0]+s[1])/2,3.6,(s[2]+s[3])/2,s[1]-s[0],7.2,s[3]-s[2],$e,0,0,0,"stone");for(let s=0;s<6;s++)e.box(i-.25,n.h+.45,-a+.6+s*2.35,.5,.9,1.1,$e,0,0,0,"stone"),e.box(-i+.25,n.h+.45,-a+.6+s*2.35,.5,.9,1.1,$e,0,0,0,"stone");e.box(0,n.h+.45,-a+.25,n.d,.9,.5,$e,0,0,0,"stone"),Wt(e,{u0:-i+.6,u1:i-.6,v0:-a+.6,v1:a-.6,y:n.h,rise:2.6,along:"v",col:$t,type:"slate",wall:$e,wallType:"stone",over:.1});for(const s of[-.45,.45])e.box(i-.3,n.h+1.5,-a+1.4+s,.3,1.4,.2,$e,0,0,0,"stone");e.box(i-.3,n.h+2.3,-a+1.4,.5,.25,1.3,$t,0,0,0,"slate"),e.cyl(i-.3,n.h+1.6,-a+1.4,.08,.25,.35,je,10),In(e,o,n.dz,1.2,2.3,4928551),e.add(new Rt(.78,.16,5,12,Math.PI),i+.06,2.3,n.dz,11774097,0,Math.PI/2,0,"stone");const r=-a+.4;e.add(new bt(1.25,1.35,n.h+2.2,12),i-.4,(n.h+2.2)/2,r,$e,0,0,0,"stone"),e.add(new Fi(1.6,2.6,12),i-.4,n.h+3.5,r,$t,0,0,0,"slate");for(const s of[2.2,4.4,6.6])Ze(e,{axis:"u",at:i+.82,n:1},r,s,0,.18,.7,.1,2239019);for(const s of[-4.2,3.4])Ze(e,o,s,2.2,.03,.5,1.2,.1,11774097,"stone"),Ze(e,o,s,2.2,.08,.2,.9,.06,2239019),Ze(e,o,s,4.6,.03,.5,1,.1,11774097,"stone"),Ze(e,o,s,4.6,.08,.2,.7,.06,2239019,s>0?"light":"plain");Jt(e.k,e.X(i+.4),2.8,e.z+n.dz+1.1),e.box(i+.5,.45,n.dz-1.8,.5,.9,1.4,Y)}function ap(e,t){const n=new La(e,t.x,t.z,t.door);if(t.id==="mortuary")Jh(n,t);else if(t.id==="mill")ep(n,t);else if(t.id==="hall")np(n,t);else if(t.id==="inn")ip(n,t);else if(t.id==="keeper")op(n,t);else return!1;return!0}function rp(e){hn(e,{x:0,z:0},{id:"cemetery:graves",place:"cemetery",inside:!1,name:pn.graves,at:[-28,0,-72]},t=>{for(const n of[-.95,.95])t.box(n,.15,.6,1.3,.3,2.3,9077106),t.box(n,.32,.6,1.1,.06,2.1,7040588),t.box(n,.85,-.55,1.15,1.4,.24,10852998),t.add(new bt(.575,.575,.24,14,1,!1,0,Math.PI),n,1.55,-.55,10852998,Math.PI/2,Math.PI/2,0),t.add(new Rt(.2,.03,4,18),n,1.2,-.42,5985612),t.box(n,1.2,-.42,.04,.5,.03,5985612,0,0,.5);t.box(0,.25,1.9,3.3,.5,.12,8221798)})}const u0=10125650,Ti=7166536;function An(e,t,n,i){const a=t.d/2,o=t.w/2,r=t.h/i.storeys,s=i.jetty??0,l=i.wallType??"plaster",c=i.base??0,u=t.dz??0;for(let h=0;h<i.storeys;h++){const p=h*r,v=(h+1)*r,x=a+s*h,m=c>0&&h===0;if(e.box((x-a)/2,(p+v)/2,0,t.d+s*h,r,t.w+(h?.1:0),m?$e:i.wall,0,0,0,m?"stone":l),h>0&&(e.box((x-a)/2,p+.05,0,t.d+s*h+.2,.22,t.w+.3,Y),s>0))for(let T=-o+.3;T<=o;T+=1.1)e.box(x-s/2,p-.06,T,s+.2,.16,.14,Y);const d={axis:"u",at:x,n:1};i.timber&&!m&&Qn(e,d,-o,o,p+.08,v,1.5,h>0);const w=i.cols??[-o*.55,o*.55];for(const T of w)h===0&&Math.abs(T-u)<1.1||Ht(e,d,T,p+r*.55,.85,Math.min(1.3,r*.42),!!i.lit&&(h+Math.round(T))%2===0,i.shutters??5073762);if(i.sideWindows!==!1)for(const T of[-1,1])Ht(e,{axis:"v",at:T*(o+(h?.05:0)),n:T},(x-a)/2+.6*T,p+r*.55,.7,Math.min(1.1,r*.38),!1,i.shutters??5073762)}const f=a+s*(i.storeys-1);if(i.stepped){const p=t.w;for(let v=0;v<5;v++){const x=p*(1-v/5),m=t.h+(v+.5)*(i.rise/5);e.box(f-.2,m,0,.45,i.rise/5,x,i.wall,0,0,0,l),e.box(f-.2,m+i.rise/5/2+.06,0,.55,.12,x+.1,11774097,0,0,0,"stone")}}Wt(e,{u0:-a-.05,u1:f+.05,v0:-o-.05,v1:o+.05,y:t.h,rise:i.rise,along:i.ridge,col:i.roof??It,type:i.roofType??"roof",wall:i.wall,wallType:l,over:i.over});for(const h of i.dormers??[]){const p=f-.9;e.box(p,t.h+.75,h,1.3,1.5,1.3,i.wall,0,0,0,l),Wt(e,{u0:p-.7,u1:p+.75,v0:h-.8,v1:h+.8,y:t.h+1.5,rise:.8,along:"u",col:i.roof??It,type:i.roofType??"roof",wall:i.wall,wallType:l,over:.18}),Ht(e,{axis:"u",at:p+.66,n:1},h,t.h+.75,.6,.7,!!i.lit,-1)}for(const[h,p]of i.chimneys??[])ti(e,h,p,t.h+i.rise*.4,i.rise*.75+.8);In(e,{axis:"u",at:a,n:1},u,i.door?.w??1.2,i.door?.h??2.3,i.door?.col??6965811),e.box(a+.45,.07,u,.9,.14,1.7,10589567,0,0,0,"stone"),i.sign&&Jn(e,{axis:"u",at:i.sign.low?a:f,n:1},i.sign.a,i.sign.y,jn[n]??0,i.sign.size??.95)}function Co(e,t,n,i=26){const a=new Float32Array(i*3),o=new Float32Array(i);for(let u=0;u<i;u++)a.set([(ne()-.5)*.8,0,(ne()-.5)*.8],u*3),o[u]=ne();const r=new sn;r.setAttribute("position",new bn(a,3)),r.setAttribute("seed",new bn(o,1));const s={value:0},l=new rn({transparent:!0,depthWrite:!1,uniforms:{time:s},vertexShader:`attribute float seed;uniform float time;varying float a;
void main(){float t=fract(time*.07+seed);vec3 p=position;p.y+=t*4.5;p.x+=sin(time*.5+seed*9.)*t*1.2+t*1.4;p.z+=cos(time*.4+seed*7.)*t*.6;
a=sin(t*3.1416)*.32;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(90.+t*260.)/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.93,.91,.88),a*smoothstep(.5,.05,d));}"}),c=new e0(r,l);return c.position.set(e,t,n),c.frustumCulled=!1,c.onBeforeRender=()=>{s.value=performance.now()/1e3},c}function cs(e,t,n,i,a,o=!0){for(let r=0;r<a;r++)for(let s=0;s<5-r;s++){const l=(s-(4-r)/2)*.3;o?e.cyl(t+l,.16+r*.27,n,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,0,Math.PI/2):e.cyl(t,.16+r*.27,n+l,.14,.14,i,[9071174,10254928,8018494][(s+r)%3],7,Math.PI/2)}}function ca(e,t,n,i,a,o){const r=Math.hypot(i-t,a-n),s=Math.max(2,Math.round(r/.5));for(let l=0;l<=s;l++){const c=l/s,u=t+(i-t)*c,f=n+(a-n)*c;e.box(u,.55,f,.09,1.1,.09,7229496)}for(const l of[.4,.9])e.beam([t,l,n],[i,l,a],.07)}const sp={cathedral(e,t){const n=t.d/2,i=t.w/2,a=11246976;e.box(0,t.h/2,-1,t.d,t.h,t.w-2,a,0,0,0,"stone"),Wt(e,{u0:-n-.1,u1:n+.1,v0:-i+1,v1:i-3,y:t.h,rise:7.5,along:"v",col:$t,type:"slate",wall:a,wallType:"stone",over:.4}),e.add(new bt(n-.5,n-.5,t.h*.85,16,1,!1,0,Math.PI),0,t.h*.85/2,-i+1,a,0,Math.PI/2,0,"stone"),e.add(new Fi(n-.1,5,16,1,!1,0,Math.PI),0,t.h*.85+2.5,-i+1,$t,0,Math.PI/2,0,"slate");for(const s of[-1,1])for(let l=-i+3;l<i-4;l+=3.2)e.box(s*(n+.45),t.h*.42,l,.9,t.h*.84,.8,$e,0,0,0,"stone"),e.box(s*(n+.75),t.h*.86,l,.4,1.6,.6,$e,s*0,0,s*-.35,"stone"),l+1.6<i-4&&(Ze(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.02,1,5.2,.12,11774097,"stone"),Ze(e,{axis:"u",at:s*n,n:s},l+1.6,t.h*.55,.06,.7,4.8,.06,4149080,"plain"),e.add(new bt(.35,.35,.06,10,1,!1,0,Math.PI),s*(n+.07),t.h*.55+2.4,l+1.6,4149080,Math.PI/2,s>0?Math.PI/2:-Math.PI/2,0));for(const s of[-1,1]){const l=i-2.2,c=s*3.1;e.box(c,10,l,4.4,20,4.4,a,0,0,0,"stone"),e.box(c,20.2,l,4.9,.5,4.9,$e,0,0,0,"stone"),e.add(new Fi(3.3,11,8),c,26,l,$t,0,Math.PI/8,0,"slate"),e.beam([c,31.4,l],[c,33.2,l],.12,je),e.beam([c,32.6,l-.5],[c,32.6,l+.5],.1,je);for(const u of[12,16.5])Ze(e,{axis:"v",at:l+2.2,n:1},c,u,.02,1,2.4,.1,11774097,"stone"),Ze(e,{axis:"v",at:l+2.2,n:1},c,u,.05,.6,2,.06,2501164)}e.box(0,t.h*.7,i-.1,2.2,2.2,.3,11774097,0,0,0,"stone"),e.cyl(0,t.h*.7,i+.06,1.3,1.3,.12,11774097,18,0,Math.PI/2),e.cyl(0,t.h*.7,i+.12,1,1,.1,6965818,18,0,Math.PI/2,"light");for(let s=0;s<8;s++)e.box(0,t.h*.7,i+.18,.06,2,.04,3814188,0,0,s*Math.PI/8);const o=t.dz;e.box(n+1.2,2.5,o,2.4,5,4.2,a,0,0,0,"stone"),Wt(e,{u0:n,u1:n+2.5,v0:o-2.2,v1:o+2.2,y:5,rise:2.4,along:"u",col:$t,type:"slate",wall:a,wallType:"stone",over:.3});const r=new lo;r.moveTo(-1,0),r.lineTo(-1,2.4),r.absarc(0,2.4,1,Math.PI,0,!0),r.lineTo(1,0),r.closePath(),e.add(new wa(r),n+2.42,0,o,2761760,0,Math.PI/2,0),e.add(new wa(r).scale(1.25,1.12,1),n+2.41,0,o,11774097,0,Math.PI/2,0,"stone")},lodgings(e,t,n){An(e,t,n.id,{wall:14468770,storeys:3,jetty:.45,ridge:"u",rise:5.2,timber:!0,cols:[-2.6,1,2.8],lit:!0,chimneys:[[-2,-3]],sign:{a:-3.6,y:2.9},shutters:4086372});const i=t.d/2+.45;e.box(i+.45,3.2,-1.6,.9,1.6,1.8,14468770,0,0,0,"plaster"),e.box(i+.45,2.3,-1.6,1,.2,1.9,Y),e.box(i+.45,4.1,-1.6,1.1,.18,2,It,0,0,0,"roof"),Ht(e,{axis:"u",at:i+.9,n:1},-1.6,3.2,1.2,1,!0,-1),e.box(0,.9,t.w/2+3.2,.15,1.8*1.5,.15,Y),e.beam([t.d/2-1,3.2,t.w/2],[0,2.6,t.w/2+3.2],.02,14209212);for(let a=0;a<4;a++){const o=.2+a*.2;e.box(t.d/2-1-o*(t.d/2-1),2.65-o*.6-.35,t.w/2+o*3.2,.5,.7,.04,[15261900,13226960,14272416][a%3])}},apothecary(e,t,n){An(e,t,n.id,{wall:12174516,base:3.1,storeys:2,ridge:"v",rise:4.6,roof:$t,roofType:"slate",cols:[-2.4,2.4],dormers:[0],timber:!1,chimneys:[[-1.5,2.5]],sign:{a:2.3,y:2.9,size:.8,low:!0},shutters:3497030});const i=t.d/2,a=-2;e.box(i+.45,.45,a,.9,.9,2.2,$e,0,0,0,"stone"),e.box(i+.45,1.65,a,.9,1.5,2.2,14853722,0,0,0,"light");for(const o of[-1.05,0,1.05])e.box(i+.92,1.65,a+o,.1,1.55,.1,Y);e.box(i+.5,2.5,a,1.15,.2,2.4,Y),e.box(i+.55,2.68,a,1.2,.12,2.5,$t,0,0,-.2,"slate");for(let o=0;o<2;o++)for(let r=0;r<6;r++)e.cyl(i+.85,1.12+o*.55+.17,a-.85+r*.34,.1,.13,.34,[9067044,5991994,10250798,4019552][(r+o)%4],8);for(let o=0;o<2;o++)e.box(i+.85,1.1+o*.55,a,.12,.04,2,Y)},bath(e,t,n,i){const a=t.d/2,o=t.w/2,r=6966326;e.box(0,t.h/2,0,t.d,t.h,t.w,r,0,0,0,"wood");for(let c=.25;c<t.h;c+=.42)for(const u of[-1,1])e.cyl(u*(a+.02),c,0,.2,.2,t.w+.6,8018494,7,0,Math.PI/2),e.cyl(0,c+.2,u*(o+.02),.2,.2,t.d+.6,8018494,7,Math.PI/2);e.box(0,.25,0,t.d+.4,.5,t.w+.4,En,0,0,0,"stone"),Wt(e,{u0:-a-.3,u1:a+.3,v0:-o-.3,v1:o+.3,y:t.h,rise:2.6,along:"v",col:Ti,type:"wood",wall:r,wallType:"wood",over:.7});const s=-2.2;e.box(0,t.h+2.7,s,1.6,1,1.8,Y);for(let c=0;c<4;c++)for(const u of[-1,1])e.box(u*.82,t.h+2.35+c*.22,s,.06,.08,1.7,4864044,0,0,u*.5);Wt(e,{u0:-1.1,u1:1.1,v0:s-1.1,v1:s+1.1,y:t.h+3.2,rise:.8,along:"v",col:Ti,type:"wood",wall:Y,over:.2}),i.add(Co(e.X(0),t.h+3.4,e.z+s)),ti(e,-2.5,3.5,t.h+1,2.8,7300956),i.add(Co(e.X(-2.5),t.h+4,e.z+3.5,14));const l={axis:"u",at:a+.2,n:1};In(e,l,t.dz,1.1,2.1,4862756);for(const c of[1.6,4.2])Ht(e,l,c,2,.6,.5,!0,-1);cs(e,0,o+1.2,t.d-1,4,!1),e.box(0,2,o+1.2,t.d,.12,1.6,Ti,-.25,0,0,"wood");for(const c of[-a+.4,a-.4])e.box(c,1,o+1.8,.14,2,.14,Y);e.box(a+.6,.45,-4.4,.45,.1,2.4,Y);for(let c=0;c<3;c++)e.cyl(a+.7,.2,-1.2+c*.55,.2,.16,.38,9071174,10);for(let c=0;c<5;c++)e.cyl(a+.3,2.6,-5.4+c*.35,.12,.03,.55,7305800,6);e.box(a+.35,2.9,-4.7,.05,.05,1.8,Y),Jn(e,l,-3.2,2.9,jn.bath,.85)},cooper(e,t,n){An(e,t,n.id,{wall:13214330,storeys:1,ridge:"v",rise:3.4,roof:It,cols:[2.2],chimneys:[[-1.5,-2]],timber:!0,sign:{a:2.4,y:2.8,size:.8,low:!0}});const i=t.d/2,a=t.w/2;ca(e,i,a,i+3.4,a),ca(e,i+3.4,a,i+3.4,a+3.6);for(const o of[-i+.3,0,i-.3])e.box(o,1.25,a+3.4,.16,2.5,.16,Y);e.box(0,2.75,a+1.7,t.d+.4,.14,3.9,Ti,-.3,0,0,"wood");for(let o=0;o<6;o++)Xt(e.k,e.X(-2.6+o%3*1.05),e.z+a+1.2+Math.floor(o/3)*1.1);Xt(e.k,e.X(-2.1),e.z+a+1.7,1.1);for(let o=0;o<12;o++)e.box(i+.3+ne()*.3,.75,a+.5+o*.22,.05,1.5,.14,10254928,0,0,-.2);for(let o=0;o<4;o++)e.add(new Rt(.5,.03,4,16),i-.05,1.8,-2+o*.12,4012597,0,Math.PI/2,0);e.cyl(i+2,.35,a+2,.35,.25,.7,3814188,8),e.box(i+2,.72,a+2,.4,.06,.4,16751168,0,.6,0,"light"),Xt(e.k,e.X(i+2),e.z+a+2,.75),e.cyl(i+1.6,.45,-1.6,.35,.3,.9,8018494,3)},bakery(e,t,n,i){An(e,t,n.id,{wall:14730394,base:1.6,storeys:1,ridge:"v",rise:4,roof:It,cols:[-2.4,3.2],timber:!0,dormers:[-2],sign:{a:3.6,y:2.6,size:.85,low:!0}});const a=t.d/2,o=t.w/2;e.add(new zt(2.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.9,1),-.6,1,-o-.6,10190948,0,0,0,"stone"),e.box(-.6,.5,-o-.6,4.2,1,4,En,0,0,0,"stone"),ti(e,-1.6,-o-1.4,2.4,4.6,9071186),i.add(Co(e.X(-1.6),7.2,e.z-o-1.4,10));const r={axis:"u",at:a,n:1};Ze(e,r,-1.4,1.2,.25,2,.08,.6,8675391),Ze(e,r,-1.4,1.55,.03,1.8,.8,.06,2759957);for(let s=0;s<5;s++)e.add(new zn(.17,1).scale(1.3,.7,1),a+.32,1.33,-2.2+s*.4,12159564);e.box(a+.6,2.25,-1.4,1.2,.08,2.4,It,0,0,-.3,"roof"),cs(e,a+.8,o+1,1.6,3),e.add(new Rt(.25,.08,6,12),a+.06,2.4,1.2,12159564,0,Math.PI/2,0)},weaver(e,t,n){const i=t.d/2,a=t.w/2;An(e,t,n.id,{wall:13160390,storeys:2,ridge:"v",rise:4.8,roof:$t,roofType:"slate",cols:[-3.2,3.6],chimneys:[[-1.4,3.6]],sign:{a:.5,y:2.9},sideWindows:!1,shutters:5917294});const o={axis:"v",at:-a,n:-1};for(const r of[-1.8,0,1.8])for(const s of[1.9,5.8]){Ze(e,o,r,s,.02,1.15,2.7,.12,At),Ze(e,o,r,s,.06,.9,2.45,.06,3820368);for(const l of[-.6,0,.6])Ze(e,o,r,s+l,.1,.9,.05,.04,Y)}e.box(i+.9,3.4,-1.2,.08,.08,4.6,Y);for(const r of[-3.5,1.1])e.beam([i,3.4,r],[i+.9,3.4,r],.06);for(let r=0;r<3;r++)e.box(i+.92,2.4,-2.8+r*1.3,.03,2,1.05,[3104640,7311270,4017530][r])},house(e,t,n){An(e,t,n.id,{wall:11561548,storeys:2,ridge:"u",rise:5,roof:It,stepped:!0,cols:[-1.9,1.9],sideWindows:!0,sign:{a:2.6,y:2.8,size:.75,low:!0},shutters:3100497});const i=t.d/2;e.box(i+.05,3.3,0,.12,.95,.75,3812130),e.cyl(i+.12,3.1,0,.12,.08,.14,je,8),e.box(i+.15,3.28,0,.06,.16,.06,16765562,0,0,0,"light"),e.add(new bt(.42,.42,.14,12,1,!1,0,Math.PI),i+.08,3.78,0,11774097,Math.PI/2,Math.PI/2,0,"stone"),e.box(i+.55,.4,2.2,.4,.08,1.4,Y)},scribe(e,t,n){const i=t.d/2,a=t.w/2;An(e,t,n.id,{wall:14205082,base:3.4,storeys:2,ridge:"v",rise:4.4,roof:It,cols:[-2.6,2.6],timber:!0,chimneys:[[-1.2,-3]],sign:{a:1.8,y:2.8,size:.75,low:!0}}),e.box(i-.8,t.h+.85,.6,1.6,1.7,3.6,14205082,0,0,0,"plaster"),e.box(i-.5,t.h+1.85,.6,2.4,.16,4,It,0,0,-.18,"roof");for(let r=0;r<4;r++)Ht(e,{axis:"u",at:i,n:1},-.6+r*.8,t.h+.85,.6,.9,r%2===0,-1);const o=12;for(let r=0;r<o;r++)e.box(i+.55,.15+r*.28,a-.5-r*.3,.95,.1,.32,8018494);e.beam([i+1.05,0,a-.5],[i+1.05,3.4,a-.5-o*.3],.12),e.beam([i+1.05,1,a-.5],[i+1.05,4.4,a-.5-o*.3],.06);for(let r=0;r<=o;r+=3)e.box(i+1.05,.5+r*.28,a-.5-r*.3,.06,1,.06,Y);e.box(i+.55,3.38,a-4.3,1.1,.12,1.2,8018494);for(const r of[a-4.8,a-.6])e.box(i+1,1.7,r,.14,3.4,.14,Y);In(e,{axis:"u",at:i,n:1},a-4.3,.95,2,5914672,3.44),e.beam([i+.2,t.h+.4,-.9],[i+.2,t.h+.4,2.1],.015,14209212)},guild(e,t,n){const i=t.d/2,a=t.w/2,o=t.out,r=3.2,s=14271386;e.box(0,r/2,0,t.d,r,t.w,$e,0,0,0,"stone"),e.box(o/2,(r+t.h)/2,0,t.d+o,t.h-r,t.w,s,0,0,0,"plaster"),Qn(e,{axis:"u",at:i+o,n:1},-a,a,r,t.h,1.5);for(let c=-a+.3;c<=a;c+=2.35)e.box(i+o-.2,r/2,c,.3,r,.3,Y),e.beam([i+o-.2,r-.9,c],[i+o-.2-.7,r-.05,c+(c<0?.6:-.6)],.12);e.box(i+o/2,r-.1,0,o+.2,.24,t.w,Y);for(const c of[-3.6,0,3.6])Ht(e,{axis:"u",at:i+o,n:1},c,r+1.5,.95,1.2,c===0,7100979);Wt(e,{u0:-i-.1,u1:i+o+.1,v0:-a-.1,v1:a+.1,y:t.h,rise:5.6,along:"u",col:It,wall:s,wallType:"plaster"});const l=t.h+3;e.box(i+o+.9,l,0,2.6,.26,.26,Y),e.beam([i+o,l-1.4,0],[i+o+1.4,l-.1,0],.16),e.cyl(i+o+2,l-.25,0,.22,.22,.12,3026476,10,0,Math.PI/2),e.beam([i+o+2.15,l-.3,0],[i+o+2.15,2.2,0],.03,11902584),e.add(new zt(.35,8,6).scale(1,1.3,.9),i+o+2.15,1.9,0,13153418),Ze(e,{axis:"u",at:i+o,n:1},0,l-1.3,.02,1.1,1.6,.1,3812129),e.box(i+.3,2.85,1.5,.12,.12,2.4,Y),e.beam([i+.3,2.85,1.5],[i+.3,2.3,1.5],.04,4012597),e.box(i+.3,2.3,1.5,.08,.06,1.8,je);for(const c of[-1,1])e.beam([i+.3,2.3,1.5+c*.85],[i+.3,1.2,1.5+c*.85],.02,4012597),e.cyl(i+.3,1.15,1.5+c*.85,.4,.3,.08,je,12);for(let c=0;c<3;c++)e.add(new zt(.32,8,6).scale(1,1.3,.85),i+.6+c%2*.5,.4,-2.5-c*.6,13153418);In(e,{axis:"u",at:i,n:1},-1.4,1.5,2.6,5913128),Jn(e,{axis:"u",at:i+o,n:1},-a+.8,2.3,jn.guild,.9)},widow(e,t,n){An(e,t,n.id,{wall:15260868,storeys:3,jetty:.35,ridge:"u",rise:5.6,roof:It,timber:!0,cols:[-1.3,1.4],sign:{a:-1.8,y:2.6,size:.7},chimneys:[[-2.8,0]],shutters:7223851,dormers:[]});const i=t.d/2;ca(e,i+.3,-t.w/2+.3,i+.3,-1),e.box(i+.15,.15,-1.9,.3,.3,1.6,4864556);for(let a=0;a<6;a++)e.add(new zn(.18,0),i+.15,.35,-2.5+a*.25,[7305800,9209168,10115690][a%3]);for(const a of[-1.3,1.4]){e.box(i+.5,2.6,a,.3,.2,.9,7229496);for(let o=0;o<4;o++)e.add(new zn(.12,0),i+.5,2.78,a-.3+o*.2,[12077626,7305800][o%2])}},ferry(e,t,n){const i=t.d/2,a=t.w/2,o=1.3,r=7230528;for(const f of[-i+.3,0,i-.3])for(const h of[-a+.3,0,a-.3])e.box(f,o/2,h,.3,o,.3,Y);e.box(0,o,0,t.d+.2,.2,t.w+.2,Y),e.box(0,o+(t.h-o)/2,0,t.d,t.h-o,t.w,r,0,0,0,"wood");for(let f=-a;f<=a;f+=.4)e.box(i+.02,o+(t.h-o)/2,f,.05,t.h-o,.05,4864044);Wt(e,{u0:-i-.2,u1:i+.2,v0:-a-.2,v1:a+.2,y:t.h,rise:4.6,along:"v",col:u0,type:"plain",wall:r,wallType:"wood",over:.8}),e.box(0,t.h+4.55,0,.6,.3,t.w+1.4,7232058);const s={axis:"u",at:i,n:1};In(e,s,0,1.1,2.1,4862756,o),Ht(e,s,-2.6,o+1.6,.8,.8,!0,3104614),Ht(e,s,2.6,o+1.6,.8,.8,!1,3104614);const l=t.out;e.box(i+l/2,o,0,l,.14,3.4,8018494);for(const f of[-1.6,1.6])e.box(i+l-.1,o/2,f,.2,o,.2,Y);for(let f=0;f<4;f++)e.box(i+l+.3+f*.3,o-(f+1)*.3,0,.3,.1,1.2,8018494);const c=i+4.4,u=i+10;e.box((c+u)/2,.25,-3.2,u-c,.12,2,8018494);for(let f=c;f<=u;f+=1.4)for(const h of[-4.1,-2.3])e.box(f,-.5,h,.22,1.8,.22,Y);e.box(u-.3,1,-2.3,.18,1.6,.18,Y),e.cyl(u-.3,1.85,-2.3,.08,.18,.24,je,10);for(let f=0;f<3;f++)e.add(new Rt(.28-f*.05,.05,5,14),c+1,.35+f*.06,-3.4,10718050,Math.PI/2);e.add(new bt(.6,.35,3.4,8,1,!1,0,Math.PI).scale(1,1,.6),u-1.6,-.25,-5,6112822,Math.PI/2,0,Math.PI),e.box(i+.4,t.h-.3,0,.1,.1,2,Y),Jn(e,{axis:"v",at:a,n:1},i-1,o+2.2,jn.ferry,.8)},carver(e,t,n){const i=t.d/2,a=t.w/2;An(e,t,n.id,{wall:12887164,storeys:1,ridge:"u",rise:3.8,roof:Ti,roofType:"wood",cols:[2.4],timber:!0,sign:{a:3,y:2.9,size:.8,low:!0},chimneys:[[-2.2,2.4]]});const o={axis:"u",at:i,n:1};Ze(e,o,-1.6,1.25,.02,2.8,2.5,.08,2234900),Ze(e,o,-1.6,2.6,.06,3.2,.24,.16,Y);for(const r of[-1,1])e.box(i+.75,1.2,-1.6+r*1.5,1.4,2.3,.07,8018494);e.box(i-.6,.85,-1.6,.7,.1,2.4,10254928);for(const r of[-i+.3,i-.3])e.box(r,1.2,a+2.6,.16,2.4,.16,Y);e.box(0,2.5,a+1.4,t.d+.3,.12,2.8,Ti,.28,0,0,"wood");for(let r=0;r<7;r++)e.box(0,.25+Math.floor(r/3)*.22,a+1+r%3*.6,t.d-.8,.18,.4,[10254928,11569754,9071174][r%3]);for(let r=0;r<6;r++)e.box(i-.1,1.3,a+.3+r*.25,.08,2.6,.12,10518618,0,0,-.18);e.box(i+1.6,.65,2.6,1.4,.12,.2,Y);for(const r of[-1,1])e.beam([i+1.6+r*.6,.65,2.3],[i+1.6+r*.7,0,2.1],.07),e.beam([i+1.6+r*.6,.65,2.9],[i+1.6+r*.7,0,3.1],.07);e.cyl(i+1.6,.85,2.6,.22,.22,1.8,9071174,8,Math.PI/2)}};function lp(e,t,n){const i=sp[t.id];return i?(i(new La(e,t.x,t.z,t.door),Dn(t.id),t,n),!0):!1}function cp(e,t,n,i,a){const o=new La(e,t,n,i),r={w:6+a%4*1.6,d:6+a*3%5,h:3.6+a*7%4*.9},s=[14205082,13214330,14733224,12174516,11561548,14468770];An(o,r,"outer",{wall:s[a%s.length],storeys:r.h>5?2:1,jetty:a%3===0?.35:0,ridge:a%2?"u":"v",rise:3+a%3,roof:a%5===0?u0:a%4===0?$t:It,roofType:a%5===0?"plain":a%4===0?"slate":"roof",timber:a%2===0,cols:r.w>8?[-r.w*.3,r.w*.3]:[r.w*.25],sideWindows:!1,chimneys:a%3?[[-1,r.w/4]]:[]})}function fp(e,t,n,i,a){e.cyl(t,n+.14,i,.08,.1,.28,[9067044,5991994,10250798,4019552,11569738][a%5],8),e.cyl(t,n+.31,i,.06,.07,.06,11639918,8)}function Fa(e,t,n,i=0,a=1.6){const o=Math.cos(i),r=Math.sin(i),s=(u,f)=>[t+u*o+f*r,n-u*r+f*o];let[l,c]=s(0,0);e.box(l,.9,c,a+.4,1.8,.8,$e,0,i,0,"stone"),[l,c]=s(0,.2),e.box(l,.5,c,a-.3,.85,.5,1906452,0,i),e.box(l,.2,c,a-.6,.18,.3,16747066,0,i,0,"light"),[l,c]=s(0,.15),e.box(l,1.9,c,a+.6,.12,1,Y,0,i)}function Oa(e,t,n,i=0,a=8141355){e.box(t,.3,n,1,.5,2,Y,0,i),e.box(t,.6,n,.95,.16,1.9,Wo,0,i),e.box(t,.66,n+.3*Math.cos(i),1,.12,1.2,a,0,i)}function dp(e,t,n,i,a,o){e.box(t,.01,n,i,.02,a,o),e.box(t,.012,n,i-.25,.02,a-.25,12884562),e.box(t,.014,n,i-.4,.02,a-.4,o)}function ya(e,t,n,i,a=1){e.add(new zn(.2*a,1).scale(1.3,.65,.9),t,n+.1*a,i,11633737)}function Ba(e,t,n,i=0){e.box(t,.48,n,.45,.06,.45,8018494,0,i);const a=t+Math.sin(i)*.2,o=n+Math.cos(i)*.2;e.box(a,.9,o,.45,.8,.05,7229496,0,i);for(const r of[-.18,.18])for(const s of[-.18,.18])e.box(t+r,.24,n+s,.05,.48,.05,Y)}const up=(e,t,n,i)=>{const a=Vt(e,i,{floor:10130050,floorType:"flags",wall:11774097,wallType:"stone",vault:!0,win:{x:0,y:5.2,w:1.4,h:1.1}});for(const r of[-1,1]){for(let s=-i.z+2;s<i.z-1;s+=3){e.box(r*(i.x-.3),i.h/2,s,.6,i.h,.7,$e,0,0,0,"stone"),e.box(r*(i.x-.02),4.6,s+1.5,.05,3.6,.8,14197850,0,0,0,"light");for(const l of[3.2,4.6,6])e.box(r*(i.x-.04),l,s+1.5,.05,.05,.85,3814188)}for(let s=-3;s<i.z-1.5;s+=1.5){e.box(r*2.4,.45,s,2.6,.08,.45,7229496),e.box(r*2.4,.85,s+.26,2.6,.8,.06,5914672);for(const l of[-1.25,1.25])e.box(r*2.4+l,.45,s,.07,.9,.5,Y)}}e.box(0,.55,-i.z+2.2,2.6,1.1,1,12892316,0,0,0,"stone"),e.box(0,1.12,-i.z+2.2,2.8,.06,1.2,Wo);for(const r of[-1,-.4,.4,1])xi(e,r,1.15,-i.z+2.1);e.box(0,.2,-i.z+3.5,3.6,.4,1.4,10919050,0,0,0,"stone"),e.box(-i.x+.05,1.8,4.5,.1,1.4,.9,13681832,0,0,0,"stone"),e.beam([2,i.h,6.5],[2,1.1,6.5],.05,11902584),e.add(new zt(.12,8,6),2,1.05,6.5,14140570),e.box(i.x-.06,1.25,-4.5,.1,2.5,1.3,4862756);for(const r of[.5,1.2,1.9])e.box(i.x-.12,r,-4.5,.04,.08,1.3,3026476);const o=Un(1.6,7,16769712,.12,"shaft");return o.position.set(-2,3.4,-1),o.rotation.set(.25,.6,.3),t.add(o),a},hp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:14733224,beams:1.1,ceil:5915444,posts:1.8,win:{x:-1.5,y:1.8,w:1.25,h:1}});return dp(e,.2,.3,2.6,1.8,8141355),gn(e,-1.5,-2.7,1.6,.8),e.box(-1.5,.86,-2.35,.9,.12,.05,7229496),e.box(-1.5,.86,-2.32,.08,.04,.03,je),e.box(-1.7,1.1,-2.7,.3,.02,.2,15721676,0,.2),e.cyl(-1,1.12,-2.9,.05,.06,.1,2236962,8),xi(e,-2.1,1.08,-2.9),Ba(e,-1.5,-1.9,Math.PI),Oa(e,i.x-.7,-1.4,0,4086372),Fa(e,-i.x+.4,1.2,-Math.PI/2,1.4),ko(e,i.x-.25,1.6,1.6,2,3,-Math.PI/2),e.box(1,.25,2.8,1,.5,.55,5914672),e.box(1,.52,2.8,1.05,.06,.6,7229496),e.box(-i.x+.1,1.9,-1,.06,.06,.4,Y),e.add(new Fi(.1,.4,8),-i.x+.3,1.65,-1,14208952,0,0,-Math.PI/2.4),e.box(-i.x+.15,1.2,-.5,.1,1.2,.5,2827810),a},pp=(e,t,n,i)=>{const a=Vt(e,i,{floor:12760734,floorType:"flags",wall:14079168,dado:9079414,beams:1,ceil:4864556,win:{x:.9,y:1.85,w:1.1,h:.9}});for(const o of[-1,1]){e.box(o*(i.x-.25),1.4,-.4,.5,2.8,4.6,5914672);for(let r=0;r<5;r++){e.box(o*(i.x-.25),.35+r*.55,-.4,.52,.05,4.6,7229496);for(let s=0;s<9;s++)fp(e,o*(i.x-.35),.38+r*.55,-2.4+s*.5,s+r+(o>0?2:0))}}e.box(0,.5,-1.3,3,1,.6,7229496),e.box(0,1.03,-1.3,3.2,.06,.8,8675391),e.add(new bt(.16,.1,.16,12),-.9,1.14,-1.3,9079414),e.beam([-.85,1.1,-1.3],[-.75,1.42,-1.25],.04,10254928),e.box(.5,1.09,-1.35,.5,.06,.36,3428428),e.box(.52,1.13,-1.35,.46,.02,.34,15326400),e.box(1.2,1.4,-1.3,.04,.7,.04,je),e.box(1.2,1.74,-1.3,.6,.03,.03,je);for(const o of[-1,1])e.cyl(1.2+o*.28,1.45,-1.3,.1,.06,.04,je,10);for(let o=0;o<7;o++)e.cyl(-1.2+o*.4,i.h-.5,.8,.08,.02,.45,[7305800,9209168,10115642][o%3],6);return e.box(0,i.h-.25,.8,3,.04,.04,3814188),a},mp=(e,t,n,i)=>{const a=Vt(e,i,{floor:6113850,floorType:"floor",wall:8018494,wallType:"wood",beams:.9,ceil:3812129,win:{x:-3,y:1.9,w:.9,h:.7}});e.box(-3.8,.5,-2.6,1.3,1,1.3,En,0,0,0,"stone");for(let o=0;o<14;o++)e.add(new zn(.16,0),-3.8+(ne()-.5)*1,1.1,-2.6+(ne()-.5)*1,7037530);e.box(-3.8,1.02,-2.6,.9,.06,.9,16747066,0,0,0,"light"),t.add(Co(-3.8,1.2,-2.6,16));for(let o=0;o<2;o++)e.box(-1,.45+o*.5,-i.z+.5+o*.55,3.6,.08,.6,10254928);e.cyl(-1.2,.5,2.4,.75,.65,1,8018494,16),e.cyl(-1.2,.95,2.4,.66,.66,.02,5205866,16);for(let o=0;o<3;o++)e.cyl(-3.4+o*.5,.18,3.6,.18,.15,.34,9071174,10);for(const o of[-4.4,-2.5,-.6]){e.box(3.5,1,o,3.8,2,.08,9071174);for(let r=1.8;r<5.3;r+=.25)e.box(r,1,o+.05,.05,1.9,.03,7229496)}e.box(1.6,1,-2.5,.08,2,3.8,9071174);for(let o=0;o<6;o++)e.box(1.55,2.25,-4+o*.6,.12,.04,.04,Y),e.box(1.48,1.95,-4+o*.6,.06,.5,.3,[15261900,12108996,14272416][o%3]);for(const o of[-3.5,-1.6])co(e,4.4,o,1.6,Math.PI/2,.45);return Jt(e,.4,2.2,.8),a},gp=(e,t,n,i)=>{const a=Vt(e,i,{floor:7232068,floorType:"plain",wall:13214330,beams:1.5,posts:2,win:{x:1.6,y:1.9,w:1.25,h:1}});for(let o=0;o<60;o++)e.add(new zo(.05+ne()*.07,5),(ne()-.5)*7,.012,(ne()-.5)*6,12884578,-Math.PI/2,0,ne()*6);for(let o=0;o<6;o++)Xt(e,-i.x+.6,-3.2+o*1.05);Xt(e,-i.x+.6,-2.7,1.08),Xt(e,-i.x+.6,-.6,1.08);for(let o=0;o<9;o++)e.box(i.x-.35,1.2,-3.2+o*.24,.1,2.3,.14,10254928,0,0,.15);e.box(.6,.5,-1.2,.35,.1,2,8018494,.15);for(const o of[-2,-.4])e.box(.6,.25,o,.5,.5,.1,Y);e.box(.6,.75,-1.7,.3,.3,.12,Y);for(let o=0;o<5;o++)e.add(new Rt(.45-o*.04,.025,4,16),.5+o*.5,2.3,-i.z+.06,4012597);e.cyl(-.8,.3,1.8,.22,.22,.06,9071174,10);for(let o=0;o<3;o++){const r=o/3*Math.PI*2;e.beam([-.8+Math.cos(r)*.12,.28,1.8+Math.sin(r)*.12],[-.8+Math.cos(r)*.22,0,1.8+Math.sin(r)*.22],.05)}gn(e,1.8,1.4,1.6,.8);for(let o=0;o<4;o++)e.box(1.4+o*.25,1.1,1.4,.05,.05,.5,8225137);return a},_p=(e,t,n,i)=>{const a=Vt(e,i,{floor:10511434,floorType:"flags",wall:15258800,beams:1.2,ceil:4864556,win:{x:1.4,y:1.9,w:1.25,h:1}});e.add(new zt(1.3,16,9,0,Math.PI*2,0,Math.PI/2),-2.2,1.1,-2.6,9859405,0,0,0,"stone"),e.box(-2.2,.55,-2.6,2.8,1.1,2.6,$e,0,0,0,"stone"),e.box(-2.2,1,-1.32,.9,.55,.06,1906452),e.box(-2.2,.85,-1.34,.7,.2,.04,16747066,0,0,0,"light"),e.beam([-1.6,1,-1],[-.2,1.4,.4],.05),e.box(-.2,1.4,.5,.35,.03,.35,10254928,0,.8);for(let o=0;o<4;o++){e.box(i.x-.4,.4+o*.5,-1,.6,.04,2.6,7229496);for(let r=0;r<5;r++)ya(e,i.x-.4,.42+o*.5,-2+r*.5,.85)}for(const o of[-2.3,.3])e.box(i.x-.4,1.05,o,.6,2.1,.06,Y);e.box(.4,.7,1.8,1.8,.5,.7,8018494),e.box(.4,.95,1.8,1.6,.04,.55,14733224);for(const o of[-.7,.7])e.box(.4+o,.25,1.8,.1,.5,.6,Y);for(let o=0;o<4;o++)No(e,-i.x+.5,0,1.2+o*.6,.9);return e.box(.4,1.05,1.8,1.2,.05,.4,14932160),a},vp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:13685960,beams:1.3,ceil:5915444,posts:2.4,win:{x:-.6,y:2.3,w:1,h:2}}),o=-2.6;for(const s of[-1.9,.7])e.box(s,1,o-.6,.12,2,.12,Y),e.box(s,1,o+.6,.12,2,.12,Y),e.box(s,2,o,.12,.12,1.32,Y);e.box(-.6,2,o-.6,2.7,.12,.12,Y),e.box(-.6,.9,o+.6,2.7,.14,.14,Y),e.box(-.6,.95,o-.6,2.4,.2,.2,3104640);for(let s=0;s<22;s++)e.beam([-1.7+s*.105,1,o+.55],[-1.7+s*.105,1.95,o-.55],.012,s%4?10466749:3104640);e.box(-.6,1.15,o+.1,2.3,.04,.5,3104640),e.add(new bt(.03,.03,.5,6),-.6,1.25,o+.1,11569738,0,0,Math.PI/2),co(e,-.6,o+1.15,1.4),e.add(new Rt(.45,.03,4,20),2.2,.95,.5,8018494,0,Math.PI/2),e.box(2.2,.45,.8,.12,.1,1.1,Y);for(const s of[.4,1.2])e.box(2.2,.25,s,.08,.5,.08,Y);for(let s=0;s<3;s++)e.cyl(-2.6+s*.6,.2,2.6,.25,.2,.4,10254928,10),e.add(new zt(.16,8,6),-2.6+s*.6,.42,2.6,[3104640,12077626,14208952][s]);ko(e,i.x-.25,2.8,1.8,2,3,-Math.PI/2,!1);for(let s=0;s<3;s++)for(let l=0;l<3;l++)e.cyl(i.x-.3,.32+s*.6,2.2+l*.4,.15,.15,.36,[3104640,7311270,14208952,10699050][(l+s)%4],10,0,Math.PI/2);const r=Un(1.2,2.6,14674160,.12,"shaft");return r.position.set(-.6,1.4,-3.6),r.rotation.x=-.5,t.add(r),a},xp=(e,t,n,i)=>{const a=Vt(e,i,{floor:9071178,floorType:"floor",wall:14203032,beams:.9,ceil:4864556,win:{x:1.2,y:1.7,w:1.1,h:.88}});gn(e,-.3,-.8,2.6,.9),e.box(-.3,1.1,-.8,.9,.04,.5,10254928);for(let o=0;o<12;o++)e.box(-.65+ne()*.7,1.125,-.95+ne()*.3,.12,.004,.006,5914672,0,ne()*3);ya(e,-.5,1.12,-.8),ya(e,-.05,1.12,-.8,.7);for(const o of[-1.5,-.1])co(e,-.3,o,2.4);Fa(e,i.x-.4,.8,Math.PI/2,1.3),e.box(-i.x+.06,1.8,1.4,.12,.8,.6,3812130),e.cyl(-i.x+.16,1.55,1.4,.1,.07,.12,je,8),e.box(-i.x+.18,1.7,1.4,.05,.14,.05,16765562,0,0,0,"light"),e.box(-1.8,.35,2.2,.6,.35,1,8018494),e.box(-1.8,.55,2.2,.55,.08,.9,Wo);for(const o of[1.7,2.7])e.add(new Rt(.3,.04,4,10,Math.PI),-1.8,.2,o,Y,0,0,Math.PI);return a},Mp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:14997693,beams:.8,ceil:5915444,win:{x:-1,y:1.6,w:1.25,h:1}});for(const o of[-1,1])for(let r=-i.z+.5;r<i.z;r+=.9)e.beam([o*(i.x-.05),1.2,r],[o*.6,i.h-.05,r],.14);for(const o of[-1,1])e.box(o*(i.x-.75),1.95,0,.05,1.8,i.z*2,9071178,0,0,o*.95);e.box(-1,.85,-2.7,1.6,.06,.8,8675391,.25);for(const o of[-1.7,-.3])e.box(o,.4,-2.7,.08,.8,.7,Y);e.box(-1,.9,-2.7,.5,.02,.36,15721676,.25),e.cyl(-.3,.95,-2.95,.05,.06,.1,2236962,8),e.beam([-.28,1,-2.95],[-.2,1.3,-3.05],.012,15721676),Ba(e,-1,-1.9,Math.PI);for(const o of[-.6,.6]){e.beam([-i.x+.3,2.1,o],[i.x-.3,2.1,o],.012,14209212);for(let r=0;r<6;r++)e.box(-1.8+r*.7,1.86,o,.42,.5,.01,[15721676,15063227][r%2],0,0,(ne()-.5)*.1)}return e.box(1.6,.6,2.4,.8,1.2,.6,7229496),e.box(1.6,1.5,2.4,.08,.8,.08,Y),e.add(new bt(.03,.03,.9,6),1.6,1.85,2.4,4012597,0,0,Math.PI/2),ko(e,-i.x+.25,2.2,1.4,1.3,2,Math.PI/2),a},Sp=(e,t,n,i)=>{const a=Vt(e,i,{floor:10130050,floorType:"flags",wall:14271386,dado:$e,beams:1.4,ceil:4864556,posts:2.3,win:{x:2.2,y:2.2,w:1.25,h:1}});e.box(0,2,-1.8,.14,4,.14,Y),e.box(0,3.7,-1.8,3.6,.12,.12,je);for(const o of[-1,1]){for(const r of[-.35,.35])e.beam([o*1.7,3.7,-1.8],[o*1.7+r,1.5,-1.8+r*.5],.02,4012597);e.cyl(o*1.7,1.45,-1.8,.55,.4,.1,je,14)}No(e,-1.7,1.45,-1.8,.8);for(let o=0;o<6;o++)e.cyl(1.4+o*.12,1.5+(.12-o*.015),-1.8,.05+o*.012,.05+o*.012,.22-o*.02,je,10);e.box(-2.8,.85,1.6,2.2,.12,.8,8675391);for(let o=0;o<14;o++)e.box(-3.7+o*.13,.915,1.6,.01,.005,.6,3812129);for(const o of[-3.7,-1.9])e.box(o,.4,1.6,.1,.8,.7,Y);e.box(2.6,i.h-.05,2,1.2,.1,1.2,3812129),e.beam([2.6,i.h,2],[2.6,1,2],.03,11902584);for(let o=0;o<8;o++)No(e,3.6+o%2*.7,Math.floor(o/4)*.62,-3.5+o%4*.7,.95);return gn(e,-3,-2.8,1.4,.8),e.box(-3,1.1,-2.8,.6,.05,.4,7221029),a},bp=(e,t,n,i)=>{const a=Vt(e,i,{floor:9071178,floorType:"floor",wall:15524556,beams:.9,ceil:4864556,posts:1.6,win:{x:.4,y:1.7,w:1.1,h:.88}});Ba(e,.9,-1.6,Math.PI*.85),gn(e,-.4,-1.8,1.2,.7),e.box(-.4,1.1,-1.8,.7,.03,.22,6123146,0,.3);for(let r=0;r<3;r++)e.add(new zt(.06,8,6),-.8+r*.14,1.12,-1.6,[12077626,3104640,12884562][r]);e.cyl(-.95,1.12,-2,.14,.12,.1,10254928,10),Oa(e,-i.x+.7,2.2,0,7223851),Fa(e,i.x-.4,1.4,Math.PI/2,1.2),e.box(1.6,.3,3.4,1,.6,.5,5914672),e.box(-i.x+.06,1.7,-.4,.06,.06,.8,Y);for(let r=0;r<2;r++)e.box(-i.x+.15,1.3,-.6+r*.4,.05,.8,.3,[6123146,9071178][r]);const o=p0(1.2,1.1,15261900,.03);return o.position.set(.4,1.9,-i.z+.08),t.add(o),a},Ep=(e,t,n,i)=>{const a=Vt(e,i,{floor:8018494,floorType:"floor",wall:7230528,wallType:"wood",beams:.8,ceil:3812129,win:{x:.6,y:1.5,w:1.1,h:.88}});e.box(-i.x+.06,1.8,0,.08,.08,2.6,Y);for(let o=0;o<5;o++)e.box(-i.x+.15,1.8,-1+o*.5,.1,.06,.06,Y);e.beam([-i.x+.2,1.8,-1],[-i.x+.25,.4,-.6],.05,2761760),e.beam([-i.x+.2,1.8,1],[-i.x+.25,.5,1.3],.05,2761760);for(let o=0;o<6;o++)e.add(new zt(.07,6,5),-i.x+.22,.6+o*.2,-.7-o*.05,2761760);for(let o=0;o<3;o++)e.add(new Rt(.3-o*.06,.05,5,14),-2.4,.08+o*.07,1.8,2761760,Math.PI/2);for(let o=0;o<2;o++)e.beam([i.x-.2,.1,-1.6+o*.5],[i.x-.35,2.3,-1.4+o*.5],.06,10254928),e.box(i.x-.24,.45,-1.62+o*.5,.06,.7,.18,10254928,0,0,.06);for(let o=0;o<12;o++)e.beam([-1+o*.18,i.h-.1,-i.z+.1],[-1.1+o*.19,1.2+o%3*.1,-i.z+.2],.01,9075290);return Oa(e,2.4,1.8,0,3104614),gn(e,-.4,-.6,1,.7),Jt(e,-.4,1.38,-.6),e.cyl(.5,.2,2.2,.25,.25,.4,5914672,10),a},Tp=(e,t,n,i)=>{const a=Vt(e,i,{floor:7232068,floorType:"plain",wall:12887164,beams:1.4,posts:2.1,win:{x:-2.2,y:1.9,w:1.25,h:1}});for(let o=0;o<70;o++)e.add(new zo(.05+ne()*.08,5),(ne()-.5)*8,.012,(ne()-.5)*7,13674608,-Math.PI/2,0,ne()*6);for(let o=0;o<4;o++){const r=-3.2+o*.9,s=-i.x+.4+o*.05;for(const l of[-.4,.4])e.box(s,1.2,r+l,.12,2.4,.12,9071174,0,0,.12);e.box(s+.14,2.38,r,.12,.12,.92,9071174,0,0,.12);for(const l of[.4+o*.15,1.8-o*.1])e.box(s+.02+l*.12,l,r-.4,.14,.18,.06,3812129)}e.box(1.2,.85,-2.6,3.2,.14,.8,10254928);for(const o of[-.2,2.6])e.box(o,.4,-2.6,.12,.8,.7,Y);e.box(.6,.98,-2.6,.3,.12,.1,7229496),e.box(1.8,.95,-2.5,.7,.05,.12,8225137,0,.3),e.box(i.x-.06,1.8,-1,.06,1,2.4,7229496);for(let o=0;o<5;o++)e.box(i.x-.12,1.8,-1.9+o*.45,.04,.6,.12,o%2?8225137:10254928);e.box(.4,.65,1.2,1.6,.12,.2,Y);for(const o of[-1,1])for(const r of[-.2,.2])e.beam([.4+o*.7,.65,1.2+r],[.4+o*.8,0,1.2+r*1.6],.07);e.cyl(.4,.86,1.2,.2,.2,1.8,9071174,8,Math.PI/2);for(let o=0;o<6;o++)e.box(2.6,.12+o*.12,2.4,2,.1,.3,[10254928,11569754][o%2]);return a},wp={cathedral:up,lodgings:hp,apothecary:pp,bath:mp,cooper:gp,bakery:_p,weaver:vp,house:xp,scribe:Mp,guild:Sp,widow:bp,ferry:Ep,carver:Tp},h0=()=>performance.now()/1e3;function Vt(e,t,n){const i=t.x*2,a=t.z*2;e.box(0,-.06,0,i+.5,.12,a+.5,n.floor,0,0,0,n.floorType);const o=n.wallType??"plaster";for(const s of[-1,1])e.box(s*(t.x+.12),t.h/2,0,.24,t.h+.2,a+.5,n.wall,0,0,0,o),e.box(0,t.h/2,s*(t.z+.12),i+.5,t.h+.2,.24,n.wall,0,0,0,o),n.dado!==void 0&&(e.box(s*(t.x-.02),.45,0,.06,.9,a,n.dado,0,0,0,"stone"),e.box(0,.45,s*(t.z-.02),i,.9,.06,n.dado,0,0,0,"stone"));if(n.vault){const s=new bt(t.x+.2,t.x+.2,a+.4,18,1,!0,-Math.PI/2,Math.PI);e.add(s,0,t.h-.2,0,n.wall,Math.PI/2,0,0,o);for(let l=-t.z+1;l<t.z;l+=2){const c=new Rt(t.x+.1,.12,4,16,Math.PI);e.add(c,0,t.h-.2,l,11774097,0,0,0,"stone")}}else{e.box(0,t.h+.1,0,i+.5,.2,a+.5,n.ceil??7033922,0,0,0,"wood");const s=n.beams??1.6;for(let l=-t.x+s/2;l<t.x;l+=s)e.box(l,t.h-.12,0,.26,.3,a,Y)}if(n.posts)for(const s of[-1,1])for(let l=-t.z+n.posts;l<t.z-.5;l+=n.posts)e.box(s*(t.x-.08),t.h/2,l,.18,t.h,.2,At),e.box(s*(t.x-.08),t.h/2,-l*.98,.18,t.h,.2,At);e.box(0,1.2,t.z-.05,1.3,2.4,.1,6177328),e.box(0,2.5,t.z-.06,1.6,.2,.14,Y);for(const s of[-1,1])e.box(s*.75,1.25,t.z-.06,.16,2.5,.14,Y);e.box(.42,1.1,t.z-.13,.08,.08,.06,je);const r=n.win;e.box(r.x,r.y-r.h/2-.08,-t.z+.1,r.w+.4,.12,.26,At),e.box(r.x,r.y+r.h/2+.06,-t.z+.05,r.w+.3,.12,.12,At);for(const s of[-1,1])e.box(r.x+s*(r.w/2+.06),r.y,-t.z+.05,.12,r.h+.2,.12,At);return e.box(r.x,r.y,-t.z+.04,.06,r.h,.05,Y),e.box(r.x,r.y+r.h*.1,-t.z+.04,r.w,.05,.05,Y),r}function p0(e,t,n,i=.06){const a=new Qt(e,t,30,6),o=a.getAttribute("position");for(let c=0;c<o.count;c++){const u=o.getX(c);o.setZ(c,Math.sin(u*5.3)*.07+Math.sin(u*12.1)*.02)}a.computeVertexNormals();const r={value:0},s=new on({color:n,roughness:1,side:Nt});s.onBeforeCompile=c=>{c.uniforms.time=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = clamp((${(t/2).toFixed(2)} - position.y) / ${t.toFixed(2)}, 0.0, 1.0);
transformed.z += (sin(time * 1.3 + position.x * 2.1) * 0.6 + sin(time * 0.53 + position.x * 0.7) * 0.4) * ${i.toFixed(3)} * lift * lift;`)};const l=new _t(a,s);return l.onBeforeRender=()=>{r.value=h0()},l}function ko(e,t,n,i,a,o,r=0,s=!0){const l=Math.cos(r),c=Math.sin(r),u=(f,h)=>[t+f*l+h*c,n-f*c+h*l];for(const f of[-1,1]){const[h,p]=u(f*i/2,0);e.box(h,a/2,p,.08,a,.4,Y,0,r)}for(let f=0;f<=o;f++){const[h,p]=u(0,0);if(e.box(h,.1+f*(a-.2)/o,p,i,.06,.42,7229496,0,r),s&&f<o){let v=-i/2+.08;for(;v<i/2-.12;){const x=.06+ne()*.07,m=.26+ne()*.12,[d,w]=u(v+x/2,0);e.box(d,.13+f*(a-.2)/o+m/2,w,x,m,.3,[7221029,3428428,8219205,4864816,9202490][Math.floor(ne()*5)],0,r),v+=x+.01}}}}function co(e,t,n,i,a=0,o=.48){e.box(t,o,n,i,.08,.38,8018494,0,a);for(const r of[-1,1]){const s=r*(i/2-.15),l=t+s*Math.cos(a),c=n-s*Math.sin(a);e.box(l,o/2,c,.08,o,.34,Y,0,a)}}function xi(e,t,n,i){e.cyl(t,n+.08,i,.03,.03,.16,15655620,6),e.box(t,n+.2,i,.03,.06,.03,16765562,0,0,0,"light")}function No(e,t,n,i,a=1){e.add(new zt(.32*a,8,6).scale(1,1.3,.85),t,n+.38*a,i,13811866)}function Ap(){const e=new Qt(2.6,1.4,40,18);e.rotateX(-Math.PI/2);const t=e.getAttribute("position"),n=(i,a,o,r,s,l,c)=>{const u=1-((i-o)/s)**2-((a-r)/l)**2;return u>0?c*Math.sqrt(u):0};for(let i=0;i<t.count;i++){const a=t.getX(i),o=t.getZ(i);let r=Math.max(n(a,o,.05,0,.82,.3,.24),n(a,o,-.95,0,.2,.17,.24),n(a,o,.98,.11,.16,.08,.2),n(a,o,.98,-.11,.16,.08,.2),n(a,o,-.55,0,.25,.25,.18));r=r*.92+.03;const s=Math.max(0,Math.abs(o)-.46)+Math.max(0,Math.abs(a)-1.12);r-=s*1.7,t.setY(i,r+Math.sin(a*9+o*4)*.008)}return e.computeVertexNormals(),e}function Rp(e,t,n,i){const a=Vt(e,i,{floor:10130050,floorType:"flags",wall:13880767,dado:9274742,beams:1.3,ceil:4996403,win:{x:1.9,y:1.75,w:1.1,h:.88}});e.box(0,2.72,-1.3,i.x*2,.07,.07,3814188);for(let f=0;f<9;f++)e.add(new Rt(.05,.012,4,8),-3.6+f*.6,2.66,-1.3,je,0,Math.PI/2);const o=p0(3.7,2.55,14866624,.08);hn(t,n,{id:"mortuary:curtain",place:n.id,inside:!0,name:pn.curtain,at:[-2.1,1.42,-1.3]},o);const r=.1,s=-2.8;e.box(r,.4,s,1.8,.8,.7,En,0,0,0,"stone"),e.box(r,.86,s,2.3,.14,.95,10919050,0,0,0,"stone"),e.add(Ap(),r,.93,s,Wo),e.cyl(r-1.5,.6,s+.6,.04,.12,1.2,3814188,8),xi(e,r-1.5,1.2,s+.6);const l=[2.4,0,-3.75];e.cyl(l[0],.45,l[2],.16,.24,.9,$e,10),hn(t,n,{id:"mortuary:basin",place:n.id,inside:!0,name:pn.basin,at:l},f=>{f.add(new bt(.42,.26,.2,20,1,!0),0,1,0,10193514),f.add(new bt(.26,.26,.02,20),0,.9,0,9075292),f.add(new Rt(.42,.025,6,20),0,1.1,0,11902584,Math.PI/2),f.add(new bt(.39,.39,.02,20),0,1.06,0,15912846,0,0,0,"light")});const c=Un(1,2.3,rs,.22,"shaft");c.position.set(a.x+.1,1.05,-3.2),c.rotation.set(-.55,0,0),t.add(c);const u=Un(1.2,.9,rs,.3,"patch");u.position.set(2.3,1.12,-3.7),u.rotation.x=-Math.PI/2,t.add(u),hn(t,n,{id:"mortuary:slate",place:n.id,inside:!0,name:pn.slate,at:[i.x-.06,1.75,1.3],ry:-Math.PI/2},f=>{f.box(0,0,0,1.45,1,.06,6047026),f.box(0,0,.035,1.3,.86,.02,2962740);for(let h=0;h<3;h++)for(let p=0;p<6;p++)f.box(-.42+h*.42+p%2*.03,.32-p*.13,.05,.22+(h+p)%3*.05,.018,.004,14210248);f.box(0,-.53,.07,1.3,.05,.1,6047026),f.box(.3,-.49,.08,.08,.025,.025,15789280)}),e.box(-i.x+.22,1.25,1.2,.42,.06,1.6,7229496);for(const f of[.5,1.9])e.box(-i.x+.22,1.1,f,.36,.25,.05,Y);e.box(-i.x+.24,1.36,1.5,.36,.16,.5,6187120),e.box(-i.x+.24,1.32,.85,.3,.1,.4,8088146),e.box(-i.x+.2,1.4,1.95,.22,.24,.12,3943973),e.box(-i.x+.2,1.4,2.1,.22,.24,.12,3943973),hn(t,n,{id:"mortuary:tally",place:n.id,inside:!0,name:pn.tally,at:[-i.x+.26,1.29,.5],reach:2.4},f=>{f.box(0,0,0,.36,.03,.26,8084028),f.add(new bt(.06,.06,.018,14),0,.025,0,9146513),f.add(new Rt(.018,.006,4,8),.05,.035,0,7041137,Math.PI/2),f.box(.11,.022,.02,.1,.006,.01,11902584,0,.4)}),co(e,-i.x+.45,3.2,1.6,Math.PI/2),e.beam([i.x,2.4,3.6],[i.x-.5,2.4,3.6],.05,3026476),e.cyl(i.x-.5,2.22,3.6,.07,.17,.26,je,10),e.beam([i.x-.5,2.6,3.6],[i.x-.1,2.9,3.6],.02,11902584);for(let f=0;f<5;f++)e.beam([-2+f*.5,2.92,1.9],[-2+f*.5,2.8,1.9],.006,11902584),e.cyl(-2+f*.5,2.66,1.9,.045,.028,.26,[6121024,7236160,6444591][f%3],6);return Jt(e,.6,2.2,3.9),a}function yp(e,t,n,i){const a=Vt(e,i,{floor:9274742,floorType:"flags",wall:$e,wallType:"stone",vault:!0,win:{x:.9,y:1.7,w:.95,h:.76}});e.box(-i.x+.06,1.65,0,.08,1.4,2.6,6047026);for(let o=0;o<4;o++)for(let r=0;r<7;r++){const s=-1.05+r*.35,l=2.15-o*.32;e.box(-i.x+.14,l,s,.08,.03,.03,je),(o*7+r)%5!==3&&(e.add(new Rt(.05,.012,4,10),-i.x+.16,l-.06,s,4012597,0,Math.PI/2),e.box(-i.x+.16,l-.18,s,.02,.16,.02,4012597),e.box(-i.x+.16,l-.25,s+.03,.02,.04,.05,4012597))}e.beam([i.x,2.5,-1.4],[i.x-.55,2.5,-1.4],.06,3026476),e.cyl(i.x-.55,2.28,-1.4,.08,.2,.3,je,12),e.beam([i.x-.55,2.12,-1.4],[i.x-.55,1.1,-1.4],.02,11902584),gn(e,1.4,.6,1.4,.8),e.box(1.3,1.1,.6,.5,.05,.36,7221029),e.box(1.32,1.13,.6,.46,.02,.34,15326400),xi(e,1.85,1.08,.35),e.cyl(1.4,.3,1.5,.2,.2,.6,Y,8),e.box(-2.4,.4,-2,1.9,.3,.9,Y),e.box(-2.4,.6,-2,1.8,.12,.8,8088146),e.cyl(0,.35,-1,.3,.2,.7,3814188,10),e.cyl(0,.72,-1,.26,.26,.06,16751168,10,0,0),e.box(0,.74,-1,.3,.04,.3,16755021,0,.5,0,"light");for(let o=0;o<3;o++)e.beam([i.x-.3,.05,1.6+o*.3],[i.x-.25,2.4,1.5+o*.3],.05);return e.box(i.x-.3,1.6,1.9,.12,.08,1,Y),a}function Cp(e,t,n,i){const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:13350028,dado:$e,beams:1.8,posts:2.4,win:{x:-2.6,y:2.1,w:1.25,h:1}});for(const M of[-1,1])e.box(M*(i.x-.03),.8,0,.06,1.6,i.z*2,$e,0,0,0,"stone"),e.box(0,.8,M*(i.z-.03),i.x*2,1.6,.06,$e,0,0,0,"stone");for(const M of[-1.6,1.6])e.box(M,i.h/2,1.6,.34,i.h,.34,Y);const o=-2.6,r=-1.6;e.cyl(o,.45,r,1.05,1.05,.9,7032631,16),e.cyl(o,.93,r,.95,.95,.08,10195586,16),e.box(o,1.6,r,.12,1.3,.12,Y),e.add(new bt(.75,.12,.85,4),o,2.5,r,8018494,0,Math.PI/4);for(const M of[-1,1])e.box(o+M*.55,1.9,r,.1,1.9,.1,Y);e.beam([o+.9,.9,r],[o+1.5,.3,r+.4],.16,8018494);for(let M=0;M<7;M++)No(e,-4.6+M%4*.75,M>3?.62:0,2.6+M%2*.2,1-M%3*.08);e.add(new Fi(.9,.55,12),-.4,.27,3.4,13149284),e.add(new Fi(.6,.4,12),.6,.2,2.6,14138756),e.box(-.5,i.h-.4,-.4,.4,.5,.4,Y),e.beam([-.5,i.h-.6,-.4],[-.5,1.2,-.4],.03,4012597),e.add(new Rt(.08,.02,4,8),-.5,1.12,-.4,4012597),e.box(.8,2.3,.6,1.4,.06,.06,Y),e.beam([.8,2.3,.6],[.8,i.h-.2,.6],.03,4012597);for(const M of[-1,1])e.beam([.8+M*.65,2.3,.6],[.8+M*.65,1.7,.6],.015,4012597),e.cyl(.8+M*.65,1.68,.6,.22,.15,.08,je,10);const s=1.6,l=.2;e.box(s,i.h/2,(l-i.z)/2,.14,i.h,i.z+l,7229496),e.box((s+i.x)/2+.7,i.h/2,l,i.x-s-1.4,i.h,.14,7229496),e.box(s+.35,i.h/2,l,.7,i.h,.14,7229496),e.box(s+1.2,i.h-1.2,l,1.1,2.4,.14,7229496);for(let M=-i.z+.6;M<l;M+=.9)e.box(s-.08,i.h/2,M,.05,i.h,.05,Y);const c=4.2,u=2.1,f=-2.6;e.box(i.x-.06,u,f,.1,3.4,1.5,1907223);const h=Un(1.4,3.2,16766880,.6,"patch");h.position.set(i.x+.9,u,f),h.rotation.y=-Math.PI/2,t.add(h);const p=new dn,v=new xn(e.mats);v.add(new Rt(1.45,.11,6,28),0,0,0,7229496,0,Math.PI/2);for(let M=0;M<24;M++){const O=M/24*Math.PI*2;v.box(0,Math.cos(O)*1.6,Math.sin(O)*1.6,.14,.18,.12,Y,O)}for(let M=0;M<4;M++)v.box(0,0,0,.14,2.9,.16,Y,M*Math.PI/4);const x=new xn(e.mats);for(let M=0;M<16;M++){const O=M/16*Math.PI*2;x.box(0,2.55*Math.cos(O),2.55*Math.sin(O),1,.5,.12,7361080,O),x.beam([0,0,0],[0,2.5*Math.cos(O),2.5*Math.sin(O)],.1)}const m=v.done();p.add(m);const d=x.done();d.position.set(i.x+1.3-c,0,0),p.add(d),p.position.set(c,u,f),m.children[0].onBeforeRender=()=>{p.rotation.x=h0()*.55},t.add(p),e.cyl((c+i.x)/2,u,f,.2,.2,i.x-c+.6,Y,10,Math.PI/2);const w=Un(4.6,3.4,16764810,.5,"spokes",{angle:()=>p.rotation.x,spokes:16,sun:!0});w.position.set(s+.09,2.3,f+.3),w.rotation.y=Math.PI/2,t.add(w);const T=Un(2.6,1.6,16764810,.4,"spokes",{angle:()=>p.rotation.x,spokes:16,sun:!0});return T.rotation.x=-Math.PI/2,T.position.set(3,.02,f),t.add(T),e.box(i.x-.35,.5,-4.4,.5,1,.5,En,0,0,0,"stone"),e.beam([i.x-.35,.9,-4.4],[i.x-1.3,2,-4.2],.1),e.beam([i.x-1.3,2,-4.2],[i.x-.05,2.6,-4.6],.03,11902584),hn(t,n,{id:"mill:mark",place:n.id,inside:!0,name:pn.mark,at:[i.x-.05,1.35,-.9],ry:-Math.PI/2},M=>{M.box(0,0,0,.9,.9,.02,10392192),M.add(new Rt(.3,.025,4,22,Math.PI),.02,.01,.02,15129803,0,0,Math.PI/2),M.add(new Rt(.3,.025,4,22,Math.PI),-.02,-.03,.02,12563357,0,0,-Math.PI/2);for(let O=0;O<6;O++){const y=O/6*Math.PI*2+.3;M.box(Math.cos(y)*.15+(Math.cos(y)>0?.02:-.02),Math.sin(y)*.15,.02,.3,.02,.01,14208697,0,0,y)}M.box(0,0,.025,.02,.85,.01,4012597,0,0,.08)}),hn(t,n,{id:"mill:stone",place:n.id,inside:!0,name:pn.stone,at:[i.x-.06,.32,-3.4],ry:-Math.PI/2,reach:2.4},M=>{M.box(0,0,0,.66,.4,.04,1907223),M.box(.02,-.01,.06,.58,.34,.12,11774097,0,.05,.03)}),Jt(e,-.2,2.1,4.6),a}function Pp(e,t,n,i){const a=Vt(e,i,{floor:10852996,floorType:"flags",wall:14997693,dado:10128504,beams:2,ceil:5915444,posts:2.8,win:{x:-3.2,y:2.6,w:1.5,h:1.2}});for(let s=-i.x+.5;s<i.x;s+=1)for(let l=-i.z+.5;l<i.z;l+=1)(Math.floor(s+10)+Math.floor(l+10))%2&&e.box(s,.005,l,.98,.012,.98,6248267);const o=4.3,r=3.2;e.box((o+i.x)/2,r,-1.6,i.x-o,.2,i.z*2-3.2,7229496,0,0,0,"wood");for(let s=-i.z+.4;s<2.3;s+=2)e.box(o,r/2,s,.24,r,.24,Y);e.box(o,r+.95,-1.6,.1,.1,i.z*2-3.2,Y);for(let s=-i.z+.4;s<2.3;s+=.3)e.box(o,r+.5,s,.06,.8,.06,At);for(let s=0;s<9;s++)e.box(3.7,.18+s*.36,4.7-s*.28,1,.1,.3,8018494);e.beam([3.2,1,4.9],[3.2,4.2,2.3],.08);for(const[s,l]of[[-4.2,10699050],[-1.8,3104614],[.6,12884562]])e.box(o-.05,r-.8,s,.03,1.4,.8,l);gn(e,5.6,-3.4,1.5,.8),e.box(5.5,1.1,-3.4,.45,.04,.6,15326400),e.cyl(5.9,1.12,-3.7,.05,.06,.1,2236962,8),xi(e,6.1,1.08,-3.1),e.box(4.7,.48,-3.4,.45,.08,.45,8018494),e.box(4.5,.85,-3.4,.06,.8,.45,8018494),hn(t,n,{id:"hall:counter",place:n.id,inside:!0,name:pn.counter,at:[-1.6,0,-1.3]},s=>{s.box(0,.55,0,6,1.1,.55,7229496),s.box(0,1.14,0,6.3,.08,.8,8675391);for(let l=0;l<8;l++)s.box(-2.6+l*.74,.55,.29,.5,.8,.03,5914672);s.cyl(1.9,1.27,0,.04,.12,.16,je,10),s.box(-.6,1.21,-.05,.6,.06,.42,3428428),s.box(-.6,1.25,-.05,.56,.02,.4,15326400),s.beam([.3,1.2,.1],[.45,1.5,.2],.015,15721676)}),e.box(-1,.6,-2.3,.4,.08,.4,8018494);for(let s=0;s<4;s++)e.box(-3.4+s*.85,1.2,-i.z+.25,.8,2.4,.4,5914672);new dn,hn(t,n,{id:"hall:shelf",place:n.id,inside:!0,name:pn.shelf,at:[-i.x+.28,0,1.5],ry:Math.PI/2},s=>ko(s,0,0,2.6,2.4,4)),e.box(-4.4,.5,i.z-.6,1.8,1,.55,8018494),e.box(-4.4,1.03,i.z-.6,2,.06,.7,8675391);for(let s=0;s<3;s++)e.add(new bt(.16,.1,.09,12),-5+s*.5,1.1,i.z-.65,10189394);e.add(new zn(.2,1).scale(1.3,.7,1),-3.6,1.15,i.z-.6,11633737),e.cyl(-4.4,2.4,i.z-.07,.42,.42,.06,12884562,16,0,Math.PI/2),e.cyl(-4.4,2.4,i.z-.1,.24,.16,.06,3104614,12,0,Math.PI/2);for(const s of[1.4,2.8])co(e,-1.2,s,3.4);e.add(new Rt(.8,.04,6,20),0,i.h-1.6,.8,4012597,Math.PI/2);for(let s=0;s<6;s++)xi(e,Math.cos(s)*.8,i.h-1.6,.8+Math.sin(s)*.8);return e.beam([0,i.h-1.6,.8],[0,i.h,.8],.03,4012597),e.cyl(-1.6,3.6,-i.z+.06,.62,.62,.08,12884562,18,0,Math.PI/2),e.cyl(-1.6,3.6,-i.z+.1,.36,.36,.06,10699050,18,0,Math.PI/2),a}function fs(e,t,n){const i=-n.x,a=-3.4,o=(i+a)/2;gn(e,o,t,a-i-.5,.8);for(const l of[-1,1])e.box(o,.48,t+l*.95,a-i,.08,.45,7229496),e.box(o,.9,t+l*1.3,a-i,1.8,.1,5914672),e.box(o,1.82,t+l*1.3,a-i+.1,.08,.16,Y);e.box(a,2.3,t,.05,.05,2.7,3814188);const r=new Qt(1.1,1.9,6,1),s=r.getAttribute("position");for(let l=0;l<s.count;l++)s.setZ(l,Math.sin(s.getX(l)*9)*.05);r.computeVertexNormals(),e.add(r,a,1.35,t-.85,8141355,0,Math.PI/2,0),xi(e,o,1.08,t)}function Ip(e,t,n,i){const a=Vt(e,i,{floor:10123861,floorType:"floor",wall:14204562,beams:1.2,ceil:4864044,posts:2.2,win:{x:-1.2,y:1.8,w:1.25,h:1}});fs(e,-3,i),fs(e,2.9,i),gn(e,1,-1.2,1.5,1.1),e.box(1,1.1,-1.2,.8,.03,.8,3878178);for(let l=0;l<5;l++)e.box(1,1.12,-1.52+l*.16,.66,.006,.012,14272416),e.box(.68+l*.16,1.12,-1.2,.012,.006,.66,14272416);for(let l=0;l<9;l++)e.add(new zt(.045,8,5).scale(1,.5,1),.68+l%5*.16,1.13,-1.52+Math.floor(l*1.7)%5*.16,l%2?1907481:15261900);for(const[l,c]of[[1,0],[1,-2.4],[-.3,-1.2],[2.3,-1.2]])e.cyl(l,.3,c,.2,.18,.6,7229496,8);e.box(i.x-.35,1,-2.2,.7,2,2,$e,0,0,0,"stone"),e.box(i.x-.3,.55,-2.2,.62,.9,1.2,1906452),e.box(i.x-.45,.25,-2.2,.4,.22,.9,16747066,0,0,0,"light"),e.box(i.x-.4,2.1,-2.2,.9,.12,2.2,Y),e.box(i.x-.35,2.8,-2.2,.6,1.4,1.2,$e,0,0,0,"stone");const o=Un(1.6,1.2,16751178,.25,"patch");o.rotation.x=-Math.PI/2,o.position.set(i.x-1,.02,-2.2),t.add(o),e.box(i.x-1.2,.55,2.4,.6,1.1,2.6,7229496),e.box(i.x-1.2,1.12,2.4,.8,.06,2.8,8675391);for(let l=0;l<3;l++)Xt(e,i.x-.45,1.4+l*.95);for(let l=0;l<6;l++)e.box(i.x-.06,2.2,1.2+l*.4,.1,.03,.03,4012597),e.cyl(i.x-.16,2.05,1.2+l*.4,.07,.06,.16,9071174,8);const r=3.9;e.box(r,1.15,-i.z+.06,1.1,2.2,.08,4862756),e.box(r,2.35,-i.z+.07,1.4,.18,.14,Y);for(const l of[-1,1])e.box(r+l*.62,1.2,-i.z+.07,.14,2.4,.14,Y);e.box(r,.025,-i.z+.06,1.05,.035,.09,16760944,0,0,0,"light");const s=Un(1.4,1.1,16756832,.35,"patch");s.rotation.x=-Math.PI/2,s.position.set(r,.015,-i.z+.5),t.add(s),hn(t,n,{id:"inn:board",place:n.id,inside:!0,name:pn.estates,at:[-2.4,1.75,i.z-.08],ry:Math.PI},d0),Jt(e,-1.6,2.75,-2.2),Jt(e,-4.6,2.7,0);for(let l=0;l<8;l++)e.box(2+l*.01,.18+l*.4,4.2-l*.02,1.1,.1,.4,8018494,0,0,0);return a}function Up(e,t){const n=t.group,i=t0(e.id),a=Dp[e.id];return a?a(t,n,e,i):null}const Dp={mortuary:Rp,mill:Cp,hall:Pp,inn:Ip,keeper:yp,...wp};function Np(e,t,n){ap(e,t)||lp(e,t,n)}const ds=[16765066,16760184,16172158,16769188,15771752];function us(e,t,n,i){const a=Math.abs(t)>43;e.cyl(t,i*.34,n,.08,i*.046,i*.68,6705986,7);for(let o=0;o<(a?5:12);o++){const r=o*2.39,s=i*(.12+ne()*.23),l=t+Math.cos(r)*s,c=n+Math.sin(r)*s,u=i*(.57+ne()*.35);e.beam([t,i*.36,n],[l,u,c],a?.09:.12,6705986);for(let f=0;f<(a?3:7);f++){const h=i*(.3+ne()*.23);e.add(new Qt(h,h),l+(ne()-.5)*.8,u+i*.035+(ne()-.5)*.7,c+(ne()-.5)*.8,ds[Math.floor(ne()*ds.length)],(ne()-.5)*1.8,ne()*Math.PI,(ne()-.5)*.7,"foliage")}}}function Lp(e,t,n){const i=new Po({map:s0(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),a=l0(qn.map(o=>{const r=new Qt(19,22);return r.rotateX(-Math.PI/2),r.translate(o.x+.6,.029,o.z+1),r}));t.add(new _t(a,i));for(const o of qn)Np(e,o,t);for(let o=0;o<16;o++){const r=o%2?-1:1,s=r*(71+o*5%7),l=-80+Math.floor(o/2)*19+o*7%5;cp(e,s,l,-r,o)}for(let o=0;o<15;o++){const r=-87+o*12;e.box(r,3,-90,12,6,2.5,Zt);for(let s=0;s<5;s++)e.box(r-5+s*2.4,6.45,-90,1.3,1,2.6,Zt)}jh(e,t),Qh(t),rp(t);for(const o of[-3,44,-58]){for(let r=0;r<22;r++)e.box(-41+r*.55,.26+Math.sin(r/21*Math.PI)*.32,o,.54,.33,5.2,8547148);for(const r of[-1,1]){e.beam([-41,1.3,o+r*2.4],[-29,1.3,o+r*2.4],.15);for(let s=0;s<5;s++)e.box(-41+s*3,.84,o+r*2.4,.18,1.6,.18,Y)}}for(let o=0;o<6;o++){const r=o<3?-8:7,s=-12+o%3*10;e.box(r,.86,s,3.8,.18,2,8873536);for(const l of[-1,1])for(const c of[-1,1])e.box(r+l*1.82,1.55,s+c*.88,.12,3,.12,Y);for(let l=0;l<7;l++)e.box(r-1.72+l*.57,3.1,s,.59,.09,2.8,l%2?11969665:[7889747,9525824,6519665][o%3],.09);for(let l=0;l<8;l++)e.cyl(r-1.45+l*.42,1.12,s,.13,.17,.28,[10714675,9922114,8210488][l%3],8)}for(let o=0;o<12;o++){const r=-68+o*11,s=o%2?6.2:-6.2;e.beam([s,0,r],[s,4.2,r],.17),e.beam([s,4,r],[s+.8,4,r],.14),Jt(e,s+.7,3.5,r)}for(let o=0;o<100;o++){const r=(ne()>.5?1:-1)*(55+ne()*45),s=-93+ne()*168;us(e,r,s,3+ne()*4)}for(let o=0;o<23;o++){const r=-31+ne()*11,s=-82+ne()*11;e.box(r,.53,s,.48,.97,.22,Zt,0,ne()*.4),e.cyl(r,1.04,s,.25,.25,.22,Zt,8,Math.PI/2,Math.PI/2)}for(const[o,r,s]of[[-5.8,58,5.1],[9,52,6],[-8,31,5.8],[11,8,4.7],[-19,-10,6],[9,-44,5.3],[-34,-70,5.7],[29,60,4.8],[-18,56,4.3]])us(e,o,r,s);for(let o=0;o<165;o++){const r=ne()*55-22,s=ne()*135-69;Math.abs(r)<4&&ne()>.22||e.add(new zo(.039+ne()*.061,5),r,.022,s,[12618827,8546621,11497529][o%3],-Math.PI/2,0,ne()*6)}for(const o of[54,33,-26]){gn(e,-5.3,o,1.85,.86);for(let s=0;s<3;s++)e.cyl(-5.3-.6+s*.49,1.21,o,.17,.22,.35,9989189,10);Xt(e,-5.3+1.5,o+.4),e.box(-5.3,.26,o+1.8,2.4,.51,.46,At)}}function Fp(e,t){const n=new xn(t);Wl();const i=Up(e,n);return i?{k:n,win:{...i,z:-t0(e.id).z+.015}}:{k:Op(e,n),win:{x:0,y:2.4,w:2.05,h:1.88,z:-4.731}}}function Op(e,t){for(let a=0;a<15;a++)t.box(-4.75+a*.68,-.08,0,.66,.15,10,9005643);for(const a of[-1,1]){t.box(a*5,2.2,0,.25,4.4,10,e.colour),t.box(0,2.2,a*5,10,4.4,.25,e.colour);for(let o=-4;o<=4;o+=2)t.box(a*4.82,2.2,o,.24,4.4,.18,At),t.box(o,2.2,a*4.82,.18,4.4,.24,At)}t.box(0,4.48,0,10,.2,10,Y);for(let a=-4;a<=4;a+=2)t.box(a,4.25,0,.27,.31,10,Y);gn(t,0,-2.6,3.5,1.4),gn(t,2.9,.8,1.7,.8),t.box(0,2.4,-4.8,2.2,2,.1,12433056,0,0,0,"light");for(const a of[-1,0,1])t.box(a,2.4,-4.7,.12,2.1,.12,At);if(t.box(0,2.4,-4.69,2.15,.12,.1,At),t.box(-3.1,.55,-1,1.7,.16,.58,At),t.box(-3.1,.27,-1,.85,.53,.35,Y),Jt(t,-1.5,1.55,-2.7),Xt(t,3.8,3.5),Xt(t,3.8,2.4),t.box(0,1.43,4.78,1.65,2.8,.17,At),e.kind==="cloth"||e.kind==="bath")t.box(-2.6,1.77,-2.8,.075,2.85,3.1,11971208),t.cyl(.55,1.2,-2.65,.43,.26,.23,10853497,14);else if(["desk","keys","weights"].includes(e.kind)){for(let a=0;a<6;a++)t.box(-.8+a*.27,1.12+a%2*.04,-2.6,.54,.065,.72,a%2?13943190:9136709,0,a*.16);t.cyl(.96,1.23,-2.8,.12,.15,.3,4341297,9)}else if(e.kind==="wheel"||e.kind==="barrels")for(let a=0;a<4;a++)Xt(t,-3.9,-3+a*1.3),t.cyl(.6,1.16,-2.5,.4,.4,.12,Zt,16);else for(let a=0;a<9;a++){const o=.22+a%3*.1;t.cyl(-1.25+a*.31,1.1+o/2,-2.55,.105,.17,o,[8413499,10252360,5467746][a%3],9)}if(e.kind==="oven"){t.add(new zt(1.15,14,9,0,Math.PI*2,0,Math.PI/2),-2.55,1.08,-3.3,9859405),t.box(-2.55,.61,-3.3,2.45,1.2,2.3,Zt),t.box(-2.55,.89,-2.14,.95,.61,.09,5849906);for(let a=0;a<4;a++){const o=new zn(.26,1);o.scale(1.19,.71,.9),t.add(o,-.9+a*.63,1.25,-2.5,11633737)}}if(e.kind==="bell"){t.cyl(-2.8,2.23,-2,.2,.65,.75,9797967,14),t.box(-2.8,2.85,-2,2.1,.2,.24,Y);for(const a of[-1,1])t.box(-2.8+a*.86,1.36,-2,.2,2.72,.2,Y);t.cyl(-1.6,2.1,-2,.03,.03,2.35,9335117,7)}if(e.kind==="jars")for(let a=0;a<3;a++){t.box(3.9,1.3+a*.76,-2,1.4,.12,4.1,Y);for(let o=0;o<6;o++)t.cyl(3.73,1.59+a*.76,-3.45+o*.54,.125,.195,.45,[7831126,9926468,7693133][(o+a)%3],10),t.cyl(3.73,1.84+a*.76,-3.45+o*.54,.1,.11,.08,11639918,8)}if(e.kind==="bath"&&(t.cyl(-2.7,.58,1.2,1.08,.88,1.12,9005643,16),t.cyl(-2.7,1.15,1.2,.95,.95,.02,6850430,16),t.box(-1.2,1.2,1.1,.09,2.4,3.6,12825751)),e.kind==="weights"){t.box(0,1.94,-2.6,.1,1.64,.1,je),t.box(0,2.65,-2.6,2.05,.07,.07,je);for(const a of[-1,1])t.beam([a*.94,2.65,-2.6],[a*.94-.29,1.82,-2.6],.027,je),t.beam([a*.94,2.65,-2.6],[a*.94+.29,1.82,-2.6],.027,je),t.cyl(a*.94,1.8,-2.6,.33,.13,.09,je,12)}if(e.kind==="keys")for(let a=0;a<7;a++){const o=new Rt(.09,.025,5,10);t.add(o,-1.7+a*.44,2.05,-4.76,je),t.box(-1.7+a*.44,1.88,-4.74,.043,.19,.035,je),t.box(-1.66+a*.44,1.8,-4.74,.1,.04,.034,je)}if(e.id==="weaver"){t.box(-2.6,1.24,-1.6,2.45,.12,2.4,Y);for(let a=0;a<20;a++)t.beam([-3.65+a*.11,1.39,-.52],[-3.65+a*.11,2.43,-2.65],.03,a%3?7506567:11770486);t.box(-2.6,2.48,-2.65,2.65,.17,.18,At)}if(e.id==="carver"||e.id==="cooper"){for(let a=0;a<6;a++)t.box(-3.3,1.26,-3.55+a*.27,.17,2.7,.13,9005643,.08,a*.09,.24);for(let a=0;a<4;a++)t.box(-.92+a*.36,1.18,-2.7,.075,.09,.65,8225137)}if((e.id==="lodgings"||e.id==="widow"||e.id==="inn")&&(t.box(-3,.5,1.5,1.64,.8,2.93,Y),t.box(-3,1,1.5,1.6,.25,2.82,11509375),t.box(-3,1.15,2.45,1.45,.21,.56,12958884),t.box(-3,1.16,.93,1.65,.12,1.67,7759962)),e.id==="mortuary"){t.box(.3,.85,-.2,1.1,.15,2.6,Y);const a=new zt(1,14,9);a.scale(.45,.27,1.15),t.add(a,.3,1,-.2,12630173)}return t}const Bp=On;function hs(e){return kl(e.id)}const St=(e,t,n)=>{const i=(o,r)=>o>>r&255,a=o=>Math.round(i(e,o)*(1-n)+i(t,o)*n);return a(16)<<16|a(8)<<8|a(0)},Gp={river:1521728,slate:4354155,tile:11289898,ochre:14915142,flame:16110228},wn=6181446,{river:ri,slate:Wi,tile:Wn,ochre:wi,flame:si}=Gp,Cn={river:St(ri,wn,.15),ink:St(ri,wn,.5),charcoal:St(ri,3025704,.6),slate:St(Wi,wn,.15),sage:St(Wi,si,.33),teal:St(Wi,ri,.45),moss:St(St(Wi,wi,.42),wn,.35),tile:St(Wn,wn,.12),brick:St(Wn,wn,.38),madder:St(Wn,ri,.28),wine:St(Wn,ri,.52),rust:St(Wn,wi,.38),ochre:St(wi,wn,.22),mustard:St(wi,wn,.42),amber:St(wi,Wn,.25),flame:St(si,wi,.18),linen:St(si,12168600,.48),oat:St(si,Wi,.28),peach:St(si,Wn,.32),umber:St(wn,Wn,.22),dun:St(wn,si,.38),ash:St(ri,si,.42),leather:7031346},H=Cn,et=[14857623,14132099,13012331,11893337,15319971,10907470],tt={black:2827553,brown:5126699,chestnut:7226409,blond:13212242,red:11686698,grey:10130827,white:14472907,ashen:8221800},nn={brown:4863014,grey:6122094,blue:5205894,green:5991237},nt=e=>({gap:18,eye:1,brow:0,browW:1,lines:.1,freckles:0,beard:"none",cheeks:.25,mouth:1,smile:0,iris:nn.brown,round:0,...e}),it=e=>({tall:1,wide:1,stoop:0,...e}),ps=[it({body:{mass:.3},sex:"f",age:2,skin:et[1],hair:tt.brown,hairStyle:"short",headwear:"coif",hat:H.linen,garment:"dress",main:H.brick,second:H.linen,legs:H.brick,prop:"linen",work:"fold",tall:1.02,face:nt({gap:17,brow:-.35,browW:1.1,lines:.65,cheeks:.15,mouth:.9,smile:-.3,iris:nn.grey})}),it({apron:H.dun,body:{mass:.7,belly:.5},sex:"f",age:2,skin:et[1],hair:tt.grey,hairStyle:"braid",headwear:"kerchief",hat:H.charcoal,garment:"dress",main:H.umber,second:H.leather,sleeve:H.linen,rolled:!0,legs:H.umber,dust:!0,prop:"sack",work:"scoop",wide:1.12,face:nt({gap:19,brow:-.1,browW:1.2,lines:.55,cheeks:.35,smile:.2,round:.4,iris:nn.grey})}),it({body:{mass:0},sex:"m",age:0,skin:et[0],hair:tt.blond,hairStyle:"curly",headwear:"bare",hat:H.madder,garment:"cloak",main:H.madder,second:H.leather,under:H.umber,cowl:!0,legs:H.ink,prop:"ledger",work:"write",tall:1.04,wide:.94,face:nt({gap:17,brow:.35,lines:.05,beard:"stubble",cheeks:.2,mouth:.9,smile:-.15,iris:nn.blue})}),it({skirt:H.teal,body:{mass:1.5,belly:1,bust:.9},sex:"f",age:3,skin:et[4],hair:tt.white,hairStyle:"curly",headwear:"kerchief",hat:H.mustard,garment:"dress",main:H.umber,second:H.linen,apron:H.linen,legs:H.umber,prop:"jug",work:"wipe",tall:.95,wide:1.18,face:nt({gap:19,eye:.85,brow:.2,lines:.6,cheeks:.85,mouth:1.1,smile:.8,round:1})}),it({body:{mass:.1},sex:"m",age:3,skin:et[2],hair:tt.white,hairStyle:"short",headwear:"hood",hat:H.moss,garment:"coat",main:H.moss,second:H.umber,legs:H.umber,prop:"lantern",work:"lamp",tall:.98,wide:.92,stoop:.6,face:nt({gap:18,eye:.9,brow:.25,lines:.95,beard:"full",cheeks:.3,smile:.35,iris:nn.grey})}),it({body:{mass:.15},sex:"f",age:0,skin:et[4],hair:tt.red,hairStyle:"curly",headwear:"bare",hat:H.teal,garment:"cloak",main:H.teal,second:H.leather,under:H.oat,short:!0,cowl:!0,legs:H.umber,prop:"satchel",work:"carry",face:nt({gap:18,brow:.1,lines:0,freckles:1,cheeks:.35,smile:.7,iris:nn.green})}),it({body:{mass:.25},sex:"f",age:1,skin:et[0],hair:tt.chestnut,hairStyle:"bun",headwear:"cap",hat:H.linen,garment:"dress",main:H.sage,second:H.leather,apron:H.linen,legs:H.sage,prop:"mortar",work:"grind",tall:1.03,wide:.92,face:nt({gap:16,eye:1.05,brow:.05,lines:.15,cheeks:.15,mouth:.85,iris:nn.green})}),it({body:{mass:.3},sex:"f",age:1,skin:et[2],hair:tt.brown,hairStyle:"long",headwear:"kerchief",hat:H.peach,garment:"dress",main:H.slate,second:H.leather,apron:H.oat,rolled:!0,legs:H.slate,prop:"bucket",work:"scrub",wide:1.06,face:nt({gap:19,brow:.1,lines:.2,cheeks:.55,smile:.3,round:.3})}),it({body:{mass:1.1,belly:.6,shoulders:1.18},sex:"m",age:2,skin:et[3],hair:tt.ashen,hairStyle:"short",headwear:"cap",hat:H.umber,garment:"tunic",main:H.brick,second:H.leather,apron:H.leather,rolled:!0,legs:H.umber,prop:"hoop",work:"hammer",tall:.97,wide:1.18,face:nt({gap:19,brow:-.2,browW:1.4,lines:.5,beard:"moustache",cheeks:.4,mouth:1.1,round:.3})}),it({body:{mass:.4},sex:"f",age:1,skin:et[1],hair:tt.chestnut,hairStyle:"bun",headwear:"kerchief",hat:H.linen,garment:"dress",main:H.amber,second:H.leather,apron:H.linen,rolled:!0,legs:H.amber,dust:!0,prop:"peel",work:"peel",wide:1.08,face:nt({gap:18,brow:.15,lines:.2,cheeks:.6,smile:.4,round:.4})}),it({body:{mass:.05},sex:"f",age:0,skin:et[0],hair:tt.brown,hairStyle:"long",headwear:"bare",hat:H.river,garment:"dress",main:H.river,second:H.leather,apron:H.sage,legs:H.river,prop:"shuttle",work:"weave",tall:.98,wide:.9,face:nt({gap:17,eye:1.1,brow:.2,lines:0,cheeks:.3,mouth:.85,iris:nn.blue})}),it({body:{mass:.9,belly:.7},sex:"m",age:2,skin:et[2],hair:tt.brown,hairStyle:"short",headwear:"cap",hat:H.charcoal,garment:"coat",main:H.umber,second:H.leather,legs:H.ink,prop:"loaves",work:"give",tall:1.04,wide:1.06,face:nt({gap:18,brow:-.05,lines:.4,beard:"full",cheeks:.25})}),it({body:{mass:-.25},sex:"m",age:1,skin:et[4],hair:tt.black,hairStyle:"short",headwear:"cap",hat:H.ink,garment:"coat",main:H.charcoal,second:H.ink,legs:H.ink,prop:"board",work:"write",tall:1.05,wide:.86,face:nt({gap:16,eye:.9,brow:.3,lines:.2,cheeks:.1,mouth:.8,smile:.1,iris:nn.grey})}),it({body:{mass:.5},sex:"f",age:2,skin:et[3],hair:tt.black,hairStyle:"bun",headwear:"coif",hat:H.oat,garment:"coat",main:H.slate,second:H.ochre,legs:H.ink,prop:"scales",work:"weigh",tall:1.02,face:nt({gap:17,brow:-.25,lines:.4,cheeks:.2,mouth:.9,smile:-.1})}),it({body:{mass:.35},sex:"f",age:2,skin:et[0],hair:tt.ashen,hairStyle:"bun",headwear:"kerchief",hat:H.sage,garment:"cloak",main:H.wine,under:H.teal,second:H.leather,apron:H.oat,legs:H.wine,prop:"tape",work:"sew",tall:.96,wide:.95,face:nt({gap:17,eye:.95,brow:.3,lines:.5,cheeks:.3,smile:.15,iris:nn.blue})}),it({body:{mass:.7,shoulders:1.12},sex:"m",age:2,skin:et[3],hair:tt.ashen,hairStyle:"long",headwear:"cap",hat:H.ink,garment:"tunic",main:H.river,second:H.leather,legs:H.umber,rolled:!0,prop:"pole",work:"pole",tall:1.06,wide:1.05,face:nt({gap:19,brow:-.1,browW:1.3,lines:.6,beard:"full",cheeks:.45})}),it({body:{mass:.9,shoulders:1.16,belly:.4},sex:"m",age:1,skin:et[2],hair:tt.chestnut,hairStyle:"crop",headwear:"bare",hat:H.ochre,garment:"tunic",main:H.ochre,second:H.leather,apron:H.leather,rolled:!0,legs:H.umber,prop:"saw",work:"saw",tall:1.03,wide:1.1,face:nt({gap:18,brow:0,browW:1.2,lines:.15,beard:"stubble",cheeks:.3})}),it({body:{mass:.25},sex:"f",age:2,skin:et[1],hair:tt.grey,hairStyle:"short",headwear:"hood",hat:H.river,garment:"cloak",main:H.river,second:H.ochre,under:H.slate,legs:H.ink,prop:"keys",work:"keys",tall:1.04,face:nt({gap:18,brow:-.3,lines:.45,cheeks:.35,smile:-.1,iris:nn.grey})}),it({body:{mass:.6,belly:.4},sex:"f",age:3,skin:et[4],hair:tt.white,hairStyle:"bun",headwear:"cap",hat:H.linen,garment:"dress",main:H.madder,second:H.leather,apron:H.oat,legs:H.madder,prop:"broom",work:"sweep",tall:.94,face:nt({gap:17,eye:.85,brow:-.2,lines:.85,cheeks:.4,mouth:.8,smile:-.2})}),it({body:{mass:.15},sex:"m",age:1,skin:et[1],hair:tt.chestnut,hairStyle:"long",headwear:"cap",hat:H.tile,garment:"tunic",main:H.peach,second:H.tile,legs:H.umber,prop:"fiddle",work:"fiddle",wide:.92,face:nt({gap:18,brow:.3,lines:.15,beard:"moustache",cheeks:.35,smile:.5})}),it({body:{mass:.25},sex:"f",age:1,skin:et[2],hair:tt.black,hairStyle:"braid",headwear:"kerchief",hat:H.tile,garment:"dress",main:H.oat,second:H.leather,apron:H.teal,legs:H.oat,prop:"bolt",work:"show",face:nt({gap:18,eye:1.05,brow:.1,lines:.1,cheeks:.45,smile:.4})}),it({body:{mass:1.2,belly:.9},sex:"m",age:2,skin:et[3],hair:tt.brown,hairStyle:"short",headwear:"cap",hat:H.tile,garment:"coat",main:H.umber,second:H.mustard,legs:H.ink,prop:"whip",work:"whip",wide:1.08,face:nt({gap:19,brow:-.15,lines:.45,beard:"stubble",cheeks:.5})}),it({body:{mass:.35},sex:"f",age:1,skin:et[1],hair:tt.black,hairStyle:"bun",headwear:"kerchief",hat:H.flame,garment:"dress",main:H.rust,second:H.leather,apron:H.flame,legs:H.rust,prop:"candles",work:"dip",tall:.99,face:nt({gap:17,eye:1.05,brow:.05,lines:.15,cheeks:.4,smile:.25})}),it({body:{mass:.25},sex:"m",age:0,skin:et[0],hair:tt.blond,hairStyle:"crop",headwear:"bare",hat:H.sage,garment:"tunic",main:H.sage,second:H.leather,legs:H.umber,prop:"rope",work:"twist",tall:1.05,wide:.95,face:nt({gap:18,brow:.15,lines:0,cheeks:.35,smile:.2,iris:nn.blue})}),it({body:{mass:.35},sex:"f",age:2,skin:et[0],hair:tt.chestnut,hairStyle:"bun",headwear:"cap",hat:H.charcoal,garment:"coat",main:H.river,second:H.flame,legs:H.ink,prop:"scroll",work:"write",tall:.98,wide:.95,face:nt({gap:17,brow:.25,lines:.35,cheeks:.25,mouth:.9})}),it({body:{mass:.5},sex:"m",age:2,skin:et[2],hair:tt.black,hairStyle:"short",headwear:"hood",hat:H.charcoal,garment:"tunic",main:H.ink,second:H.leather,legs:H.umber,rolled:!0,prop:"spade",work:"dig",tall:1.07,wide:1.08,face:nt({gap:18,brow:-.25,browW:1.3,lines:.5,beard:"stubble",cheeks:.2,smile:-.2})}),it({body:{mass:.7,belly:.4},sex:"f",age:1,skin:et[3],hair:tt.chestnut,hairStyle:"long",headwear:"kerchief",hat:H.slate,garment:"dress",main:H.oat,second:H.leather,apron:H.ash,rolled:!0,legs:H.oat,prop:"laundry",work:"wring",wide:1.03,face:nt({gap:19,brow:0,lines:.2,cheeks:.55,smile:.3})}),it({body:{mass:-.2},sex:"m",age:0,skin:et[1],hair:tt.red,hairStyle:"short",headwear:"cap",hat:H.rust,garment:"tunic",main:H.mustard,second:H.leather,legs:H.umber,prop:"staves",work:"carry",tall:.88,wide:.88,face:nt({gap:18,eye:1.15,brow:.2,lines:0,freckles:.5,cheeks:.4,smile:.3})}),it({body:{mass:.15},sex:"f",age:0,skin:et[1],hair:tt.chestnut,hairStyle:"braid",headwear:"kerchief",hat:H.amber,garment:"dress",main:H.sage,second:H.leather,apron:H.oat,legs:H.sage,prop:"herbs",work:"scoop",tall:.97,wide:.92,face:nt({gap:18,eye:1.1,brow:.15,lines:0,freckles:.3,cheeks:.45,smile:.35,iris:nn.green})}),it({body:{mass:1.1,belly:.8},sex:"m",age:2,skin:et[4],hair:tt.ashen,hairStyle:"short",headwear:"cap",hat:H.charcoal,garment:"coat",main:H.madder,second:H.ochre,legs:H.umber,prop:"staff",work:"tap",tall:1.07,wide:1.04,face:nt({gap:17,brow:-.4,browW:1.2,lines:.45,beard:"moustache",cheeks:.3,smile:-.25})}),it({body:{mass:.6},sex:"f",age:1,skin:et[3],hair:tt.black,hairStyle:"crop",headwear:"bare",hat:H.charcoal,garment:"tunic",main:H.charcoal,second:H.rust,apron:H.leather,rolled:!0,legs:H.umber,prop:"bell",work:"tap",tall:1.01,wide:1.04,face:nt({gap:18,brow:-.05,lines:.15,cheeks:.3,smile:.1})}),it({body:{mass:.05},sex:"m",age:3,skin:et[0],hair:tt.white,hairStyle:"bald",headwear:"bare",hat:H.ash,cowl:!0,garment:"cloak",main:H.ash,second:H.leather,under:H.wine,legs:H.umber,prop:"book",work:"read",tall:.97,wide:.9,stoop:.45,face:nt({gap:17,eye:.85,brow:.35,lines:.9,cheeks:.25,mouth:.9,smile:.15,iris:nn.grey})})],oo=110,Pn=10,ao=170,ms=256,gs=192,Rn=e=>"#"+e.toString(16).padStart(6,"0");function st(e,t){const n=i=>Math.max(0,Math.min(255,Math.round(t>0?i+(255-i)*t:i*(1+t))));return n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)}function mt(e,t){return"rgba("+(e>>16&255)+","+(e>>8&255)+","+(e&255)+","+t.toFixed(3)+")"}function Ci(e,t,n){const i=a=>Math.round((e>>a&255)*(1-n)+(t>>a&255)*n);return i(16)<<16|i(8)<<8|i(0)}function Hp(e,t,n,i,a){const o=e.canvas.width,r=e.canvas.height,s=o/(2*oo),l=r/(ao-Pn),c=te=>(.5+te/(2*oo))*o,u=te=>(te-Pn)/(ao-Pn)*r,f=t.face,h={...f,gap:f.gap+5},p=t.skin,v=t.age/3;let x=977+n*7919;const m=()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296),d=(te,pe,D,R,P,J=0)=>{e.fillStyle=P,e.beginPath(),e.ellipse(c(te),u(pe),D*s,R*l,J,0,Math.PI*2),e.fill()},w=(te,pe,D,R,P,J=1)=>{e.save(),e.translate(c(te),u(pe)),e.scale(1,J);const ce=e.createRadialGradient(0,0,0,0,0,D*s);ce.addColorStop(0,mt(R,P)),ce.addColorStop(1,mt(R,0)),e.fillStyle=ce,e.fillRect(-D*s,-D*s,2*D*s,2*D*s),e.restore()},T=(te,pe,D,R=!0)=>{if(e.strokeStyle=pe,e.lineWidth=D*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(c(te[0][0]),u(te[0][1])),R&&te.length===3)e.quadraticCurveTo(c(te[1][0]),u(te[1][1]),c(te[2][0]),u(te[2][1]));else for(const P of te.slice(1))e.lineTo(c(P[0]),u(P[1]));e.stroke()};e.fillStyle=Rn(p),e.fillRect(0,0,o,r);const M=e.createLinearGradient(0,0,o,0);M.addColorStop(0,mt(st(p,-.35),.8)),M.addColorStop(.28,mt(st(p,-.08),.25)),M.addColorStop(.5,mt(st(p,.06),.18)),M.addColorStop(.72,mt(st(p,-.1),.3)),M.addColorStop(1,mt(st(p,-.38),.85)),e.fillStyle=M,e.fillRect(0,0,o,r);const O=e.createLinearGradient(0,u(132),0,u(170));O.addColorStop(0,mt(st(p,-.2),0)),O.addColorStop(.55,mt(st(p,-.25),.55)),O.addColorStop(1,mt(st(p,-.35),.9)),e.fillStyle=O,e.fillRect(0,u(132),o,r-u(132)),w(0,70,30,st(p,.14),.35,.8);for(let te=0;te<90;te++){const pe=(m()-.5)*200,D=30+m()*130;w(pe,D,4+m()*9,m()>.5?st(p,.12):Ci(p,11557450,.4),.08+m()*.06)}const y=Ci(p,12603466,.55);for(const te of[-1,1])w(te*30,114,13+h.round*4,y,.18+h.cheeks*.45,.85),h.round>.2&&w(te*30,104,9,st(p,.12),.25*h.round);w(0,110.5,6,st(p,-.25),.3,.5),T([[5,92],[6.5,101],[5.5,107]],mt(st(p,-.28),.22),2.6),T([[-1,92],[-1.5,100],[0,105]],mt(st(p,.2),.3),2.2),d(-3,109.2,1.6,.9,mt(st(p,-.45),.45)),d(3,109.2,1.6,.9,mt(st(p,-.45),.5)),w(0,133,7,st(p,-.25),.3,.6),w(0,140,9,st(p,.1),.25,.7);for(const te of[-1,1])w(te*h.gap,89,15*h.eye,st(p,-.25),.4+v*.15,.7);const B=t.hair,$=Rn(B),b=["hood","coif","kerchief"].includes(t.headwear);if(t.headwear==="hood"||t.headwear==="coif")for(const te of[-1,1])w(te*60,66,14,st(p,-.2),.35);else if(t.hairStyle==="bald"){e.fillStyle=mt(st(p,-.12),.5),e.fillRect(0,0,o,u(40));for(const te of[-1,1])e.fillStyle=$,e.beginPath(),e.moveTo(c(te*110),u(70)),e.quadraticCurveTo(c(te*82),u(72),c(te*74),u(88)),e.quadraticCurveTo(c(te*72),u(100),c(te*80),u(112)),e.lineTo(c(te*110),u(120)),e.fill()}else{const te=t.hairStyle==="crop"?52:b?62:50,pe=t.hairStyle==="curly"?6:2;e.fillStyle=$,e.beginPath(),e.moveTo(0,0),e.lineTo(0,u(130)),e.lineTo(c(-92),u(124)),e.quadraticCurveTo(c(-78),u(100),c(-74),u(80)),e.quadraticCurveTo(c(-58),u(te+10),c(-30),u(te+pe)),e.quadraticCurveTo(c(0),u(te-4),c(30),u(te+pe)),e.quadraticCurveTo(c(58),u(te+10),c(74),u(80)),e.quadraticCurveTo(c(78),u(100),c(92),u(124)),e.lineTo(o,u(130)),e.lineTo(o,0),e.fill();for(let D=0;D<70;D++){const R=(m()-.5)*220,P=Pn+m()*(te-Pn+4);T([[R,P],[R+(m()-.5)*10,P+6+m()*8]],mt(m()>.5?st(B,.25):st(B,-.3),.5),.9,!1)}if(t.hairStyle==="curly")for(let D=0;D<16;D++){const R=(m()-.5)*120;d(R,te+3+m()*5,4+m()*3,3.5,$)}}for(const te of[-1,1])w(te*84,98,8,st(p,-.3),.3);const N=mt(st(p,-.42),.18+h.lines*.35);if(h.lines>.3)for(let te=0;te<3;te++)T([[-18,68+te*4],[0,66.5+te*4-h.brow*2],[18,68+te*4]],N,.7);for(const te of[-1,1])if(T([[te*11,106],[te*19,116],[te*(16+h.mouth*4),128]],mt(st(p,-.35),.12+h.lines*.3+h.smile*.08),1.1),h.lines>.25){for(let pe=-1;pe<=1;pe++)T([[te*(h.gap+11),90+pe*2.5],[te*(h.gap+17),89+pe*4]],N,.55,!1);T([[te*(h.gap-7),97],[te*h.gap,100],[te*(h.gap+7),97]],N,.6)}for(let te=0;te<h.freckles*70;te++){const pe=(m()-.5)*70,D=95+m()*22-Math.abs(pe)*.05;d(pe,D,.55+m()*.5,.5,mt(9062954,.4+m()*.3))}const I=t.hair;if(h.beard==="stubble"||h.beard==="full"){const te=h.beard==="full"?260:220;for(let pe=0;pe<te;pe++){const D=(m()-.5)*140,R=112+m()*52;Math.abs(D)>70-(R-112)*.2||Math.abs(D)<11&&R>117&&R<128||d(D,R,h.beard==="full"?2.4:1.3,h.beard==="full"?3:1.4,mt(I,h.beard==="full"?.55:.2))}}(h.beard==="full"||h.beard==="moustache")&&(e.fillStyle=mt(I,.92),e.beginPath(),e.moveTo(c(0),u(113)),e.quadraticCurveTo(c(-10),u(112),c(-14*h.mouth),u(124)),e.quadraticCurveTo(c(-8),u(118),c(0),u(118.5)),e.quadraticCurveTo(c(8),u(118),c(14*h.mouth),u(124)),e.quadraticCurveTo(c(10),u(112),c(0),u(113)),e.fill());const W=14*h.mouth,V=121.5,q=Ci(p,10107956,.45),K=3808538,Q=h.smile*2.2;if(a===0)e.fillStyle=mt(q,.75),e.beginPath(),e.moveTo(c(-W),u(V-Q)),e.quadraticCurveTo(c(0),u(V-2.2),c(W),u(V-Q)),e.quadraticCurveTo(c(0),u(V+3.6+Q*.3),c(-W),u(V-Q)),e.fill(),T([[-W,V-Q],[0,V+.6+Q*.6],[W,V-Q]],mt(K,.75),.9);else{const te=a===1?2.6:5,pe=a===1?W*.9:W*.62;d(0,V+te*.3,pe+1.2,te+1.4,mt(q,.8)),d(0,V+te*.3,pe,te,Rn(K)),a===1&&d(0,V-te*.35,pe*.7,te*.35,"#d9cbbb")}w(0,V+5,4,st(q,.1),.3,.6);const z=st(p,-.12),ge=Rn(Ci(t.hair,2365974,.6)),he=10*h.eye*(1-v*.1),xe=4.1*h.eye*(1-v*.12);for(const te of[-1,1]){const pe=te*h.gap,D=90;if(i===2){d(pe,D,he+.6,xe+.6,Rn(z)),T([[pe-he,D],[pe,D+xe*.75],[pe+he,D]],ge,1.5);continue}e.save(),e.beginPath(),e.moveTo(c(pe-he),u(D)),e.quadraticCurveTo(c(pe),u(D-xe*1.6),c(pe+he),u(D)),e.quadraticCurveTo(c(pe),u(D+xe*1.3),c(pe-he),u(D)),e.closePath(),e.fillStyle="#e9e0d2",e.fill(),e.clip(),d(pe+te*.4,D+.2,xe*1,xe*1.1,Rn(h.iris)),d(pe+te*.4,D+.2,xe*.48,xe*.52,"#1a1412"),d(pe+te*.4-.8,D-.9,.7,.7,"rgba(255,250,240,.85)"),i===1&&d(pe,D-xe*1.1,he+1,xe*1.4,Rn(z)),e.fillStyle="rgba(40,25,20,.25)",e.fillRect(c(pe-he),u(D-xe*2),he*2*s,xe*1.4*l),e.restore();const R=i===1?D-xe*.2:D-xe*1.6;T([[pe-he-.5,D+.3],[pe,R],[pe+he+.5,D-.2]],ge,1.8),T([[pe-he*.8,D-xe*1.2],[pe,D-xe*2.3],[pe+he*.9,D-xe*1.3]],mt(st(p,-.4),.35),.6)}const qe=Rn(Ci(t.hair,2760728,t.hair>11534336?.45:.2));for(const te of[-1,1]){const pe=te*(h.gap-10.5),D=te*(h.gap+12),R=79;T([[pe,R-h.brow*3],[te*(h.gap+1),R-2.6+h.brow*.5],[D,R+.6+h.brow*1.5]],qe,3.2*h.browW)}}const Mo={EYE_Y:.36,MOUTH_Y:.7,EYE_X:.173},fa=new Map,ki=new Map;function zp(e,t){if(typeof Image>"u")return null;const n=fa.get(e);if(n!==void 0)return n;const i=ki.get(e);if(i)return i.push(t),null;ki.set(e,[t]);const a=new Image;return a.onload=()=>{fa.set(e,a);for(const o of ki.get(e)??[])o();ki.delete(e)},a.onerror=()=>{fa.set(e,null),ki.delete(e)},a.src="/art/faces/face-"+e+".webp",null}const _s=new Map,vs=new Map;function Vp(e,t,n,i,a,o){const r=e.canvas.width,s=e.canvas.height,l=I=>(.5+I/(2*oo))*r,c=I=>(I-Pn)/(ao-Pn)*s,u=(121.5-90)/(Mo.MOUTH_Y-Mo.EYE_Y),f=90-Mo.EYE_Y*u,h=f+u,p=(t.face.gap+5)/(2*Mo.EYE_X),v=l(-p),x=l(p)-v,m=c(f),d=c(h)-m,w=i+":"+r;let T=_s.get(w);if(!T){T=document.createElement("canvas"),T.width=Math.ceil(x),T.height=Math.ceil(d);const I=T.getContext("2d");I.drawImage(n,0,0,T.width,T.height),I.globalCompositeOperation="destination-in";const W=I.createLinearGradient(0,0,T.width,0);W.addColorStop(0,"rgba(0,0,0,0)"),W.addColorStop(.12,"rgba(0,0,0,1)"),W.addColorStop(.88,"rgba(0,0,0,1)"),W.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=W,I.fillRect(0,0,T.width,T.height);const V=I.createLinearGradient(0,0,0,T.height);V.addColorStop(.86,"rgba(0,0,0,1)"),V.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=V,I.fillRect(0,0,T.width,T.height),_s.set(w,T);const q=document.createElement("canvas");q.width=q.height=1;const K=q.getContext("2d");K.drawImage(n,0,0,n.width,n.height*.04,0,0,1,1);const[Q,z,ge]=K.getImageData(0,0,1,1).data;vs.set(i,`rgb(${Q},${z},${ge})`)}const M=vs.get(i);M&&m>0&&(e.fillStyle=M,e.fillRect(v+x*.06,0,x*.88,m+1)),e.drawImage(T,v,m,x,d);const O=r/(2*oo),y=s/(ao-Pn),B=Rn(st(t.skin,-.1)),$=Rn(Ci(t.hair,2365974,.6)),b=t.face.gap+5,S=10*t.face.eye,N=4.4*t.face.eye;if(a)for(const I of[-1,1]){const W=I*b,V=a===2?1:.55;e.fillStyle=B,e.beginPath(),e.ellipse(l(W),c(90-N*(1-V)),(S+1)*O,N*V*1.3*y,0,0,Math.PI*2),e.fill(),e.strokeStyle=$,e.lineWidth=1.5*O,e.beginPath(),e.moveTo(l(W-S),c(90+(a===2?0:-N*.3))),e.quadraticCurveTo(l(W),c(90+N*(a===2?.7:.1)),l(W+S),c(90+(a===2?0:-N*.3))),e.stroke()}if(o){const I=o===1?2.4:4.6,W=14*t.face.mouth*(o===1?.8:.55);e.fillStyle="#3a1d1a",e.beginPath(),e.ellipse(l(0),c(121.5+I*.35),W*O,I*y,0,0,Math.PI*2),e.fill()}}function fn(e,t,n={}){const i=n.round??2,a=n.phiStart??0,o=n.phiLen??Math.PI*2,r=o>=Math.PI*2-1e-6,s=r?t:t+1,l=[],c=[],u=2/i;e.forEach(([p,v,x,m,d],w)=>{const T=e.length>1?w/(e.length-1):0;for(let M=0;M<s;M++){const O=a+o*M/t,y=Math.sin(O),B=Math.cos(O),$=n.wobble?n.wobble(O,T):1;l.push(p+Math.sign(y)*Math.abs(y)**u*m*$,v,x+Math.sign(B)*Math.abs(B)**u*d*$)}});for(let p=0;p<e.length-1;p++)for(let v=0;v<t;v++){const x=p*s+v,m=p*s+(v+1)%s,d=(p+1)*s+v,w=(p+1)*s+(v+1)%s;c.push(x,d,m,m,d,w)}const f=(p,v)=>{const[x,m,d]=e[p],w=l.length/3;l.push(x,m,d);for(let T=0;T<t;T++){const M=p*s+T,O=p*s+(T+1)%s;v?c.push(w,O,M):c.push(w,M,O)}};n.capTop&&f(0,e[0][1]<e[e.length-1][1]),n.capBottom&&f(e.length-1,e[0][1]>e[e.length-1][1]);const h=new sn;if(h.setAttribute("position",new Pt(l,3)),h.setIndex(c),e.length>1&&e[0][1]<e[1][1]){const p=h.index.array;for(let v=0;v<p.length;v+=3)[p[v+1],p[v+2]]=[p[v+2],p[v+1]]}return h.computeVertexNormals(),h}const Oi=1.1;function Xo(e){const t=e.sex==="f",n=e.body?.mass??(e.wide-1)*3.5+.3,i=e.age>=2?.15*(e.age-1):0;return{mass:n,belly:e.body?.belly??Math.max(0,n*.6+i),bust:e.body?.bust??(t?.5+Math.max(0,n)*.3:0),shoulders:e.body?.shoulders??(t?.9:1.04)*(1+n*.06),hips:e.body?.hips??(t?1.08:.96)*(1+n*.08)}}function Yo(e){const t=Xo(e);return{sx:(.168*t.shoulders+.02*t.mass)*Oi,lx:(.082*t.hips+.012*t.mass)*Oi,shoulderY:1.4,elbowY:1.105,wristY:.86,hipY:.93,kneeY:.5,ankleY:.085}}function Zi(e,t=0){const n=Xo(e),i=e.sex==="f",a=Oi*(1+.22*n.mass),o=Oi*(1+.32*n.mass),r=.168*n.hips*a,s=(i?.128:.142)*a*(1+.12*n.belly),l=(i?.152:.165)*n.shoulders*a,c=.175*n.shoulders*a,u=n.belly*.085,f=n.bust*.03;return[[.9,r*.97,.112*o,-.005],[.97,r,.112*o,0],[1.04,s,.098*o+u*.7,u*.4],[1.12,s*1.04+u*.2,.1*o+u,u*.6],[1.2,l*.97,.106*o+u*.5+f*.6,u*.25+f*.5],[1.27,l,.112*o+f,f*.9],[1.335,c,.104*o,0],[1.375,c*.93,.094*o,-.006],[1.405,c*.78,.082*o,-.01],[1.43,c*.56,.07*o,-.012],[1.452,.078,.058,-.008],[1.465,.055,.05,-.004]].map(([p,v,x,m])=>[0,p,m,v+t,x+t])}function xs(e,t,n=0,i=0){const a=Xo(e),o=Yo(e),r=Oi*(1+.24*a.mass),s=t*o.sx;return[[s-t*.006,o.shoulderY-.035,-.004,.05,.052],[s+t*.004,o.shoulderY-.06,0,.05,.052],[s+t*.006,1.24,.004,.046,.047],[s+t*.006,o.elbowY+.02,.006,.039,.04],[s+t*.004,o.elbowY-.03,.01,.038,.039],[s+t*.002,.99,.014,.036,.034],[s,o.wristY+.015,.018,.027+i,.023+i]].map(([c,u,f,h,p])=>[c,u,f,h*r+n,p*r+n])}function Wp(e,t,n=0){const i=Xo(e),a=Yo(e),o=Oi*(1+.26*i.mass),r=t*a.lx;return[[r+t*.004,a.hipY+.02,0,.082,.086],[r,.8,.004,.074,.076],[r-t*.002,.62,.008,.06,.062],[r-t*.004,a.kneeY+.02,.012,.049,.052],[r-t*.004,.4,.006,.052,.058],[r-t*.003,.28,0,.043,.046],[r-t*.002,.16,-.004,.034,.036],[r,a.ankleY+.03,-.004,.032,.034]].map(([l,c,u,f,h])=>[l,c,u,f*o+n,h*o+n])}const Mn=0,ze=1,Qe=2,Lo=3,ro=4,Fo=5,so=6,Bn=7,ui=8,Gn=9,pi=10,U=(e,t,n)=>new ke(e,t,n),Kn=e=>Math.max(0,Math.min(1,e)),Yn=e=>{const t=Kn(e);return t*t*(3-2*t)},un=.126,Tt=1.63,Ms=1.455,kt=U(.86,1.13,.96),Bt=e=>()=>[[e],[1]],Di=(e,t,n,i)=>a=>{const o=Yn((a.y-n)/(i-n));return[[e,t],[1-o,o]]};class kp{constructor(t,n=!1){this.dust=n,this.seed=t}pos=[];uvs=[];nor=[];col=[];idx=[];si=[];sw=[];seed;rnd(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}add(t,n,i,a={}){a.m&&t.applyMatrix4(a.m);const o=t.getAttribute("position"),r=t.getAttribute("normal"),s=this.pos.length/3,l=new Ge(n),c=new ke;for(let u=0;u<o.count;u++){c.fromBufferAttribute(o,u),this.pos.push(c.x,c.y,c.z),this.uvs.push(Math.atan2(c.x,c.z)*.32,c.y*1.25),this.nor.push(r.getX(u),r.getY(u),r.getZ(u));const f=Kn((c.y-.05)/1.45),h=(a.flat??.7+.36*f)*(1+.03*Math.sin(c.x*41+c.y*23+c.z*37)),p=a.folds?1-a.folds*(.5+.5*Math.cos(Math.atan2(c.x,c.z)*7+.6+c.y*2)):1,v=a.flat===void 0?f-.5:0;let x=l.r*h*p*(1+.07*v),m=l.g*h*p,d=l.b*h*p*(1-.09*v);(a.dust??this.dust)&&this.rnd()<.12&&(x=x*.8+.16,m=m*.8+.15,d=d*.8+.13),this.col.push(x,m,d);const[w,T]=i(c),M=T.map((y,B)=>[y,w[B]]).sort((y,B)=>B[0]-y[0]).slice(0,4),O=M.reduce((y,B)=>y+B[0],0)||1;for(let y=0;y<4;y++)this.si.push(M[y]?.[1]??0),this.sw.push((M[y]?.[0]??0)/O)}if(t.index)for(const u of t.index.array)this.idx.push(s+u);else for(let u=0;u<o.count;u++)this.idx.push(s+u);t.dispose()}build(){const t=new sn;return t.setAttribute("position",new Pt(this.pos,3)),t.setAttribute("normal",new Pt(this.nor,3)),t.setAttribute("uv",new Pt(this.uvs,2)),t.setAttribute("color",new Pt(this.col,3)),t.setAttribute("skinIndex",new $s(this.si,4)),t.setAttribute("skinWeight",new Pt(this.sw,4)),t.setIndex(this.idx),t}get triangles(){return this.idx.length/3}}function wt(e,t,n,i,a){const o=e.distanceTo(t),r=new bt(i,n,o,a,1,!0),s=t.clone().sub(e).normalize(),l=new Li().setFromUnitVectors(U(0,1,0),s);return r.applyMatrix4(new Dt().compose(e.clone().add(t).multiplyScalar(.5),l,U(1,1,1))),r}function Ct(e,t,n=8,i=6,a){const o=new zt(1,n,i);return o.applyMatrix4(new Dt().compose(e,new Li().setFromEuler(a??new He),t)),o}function lt(e,t,n){const i=new to(t.x,t.y,t.z);return i.applyMatrix4(new Dt().compose(e,new Li().setFromEuler(n??new He),U(1,1,1))),i}function qt(e,t,n=1,i=1,a=0,o=Math.PI*2){const r=new Kl(e.map(([s,l])=>new jt(s,l)),t,a,o);return r.scale(n,1,i),r}function Kt(e,t,n,i,a=12,o=Math.PI*2,r=U(1,1,1)){const s=new Rt(t,n,4,a,o);return s.applyMatrix4(new Dt().compose(e,new Li().setFromEuler(i),r)),s}function Ss(e,t){const n=t?[-180,-120,-78,-50,-32,-19,-8,0,8,19,32,50,78,120,180]:[-180,-120,-70,-35,-12,0,12,35,70,120,180],i=t?[0,24,46,64,78,89,99,107,115,123,133,146,162,180]:[0,30,60,85,105,125,150,180],a=e.face,o=[],r=[],s=[],l=(f,h)=>Math.exp(-((f/h)**2));for(const f of i)for(const h of n){const p=f*Math.PI/180,v=h*Math.PI/180,x=Math.abs(h);let m=1+.11*l(h,6)*l(f-104,7)+.045*l(h,6)*l(f-94,9)+.04*l(f-80,7)*l(h,38)-.03*l(x-a.gap-3,9)*l(f-90,7)+a.round*.06*l(x-32,15)*l(f-112,13)+.06*l(h,15)*l(f-150,11);const d=1-(.17-a.round*.07)*Yn((f-100)/60)*l(h,90),w=Math.cos(v)<0?1+.07*-Math.cos(v)*Math.sin(p):1;o.push(Math.sin(p)*Math.sin(v)*m*un*kt.x*d,Math.cos(p)*m*un*kt.y+Tt,Math.sin(p)*Math.cos(v)*m*un*kt.z*w),r.push(Kn(.5+h/(2*oo)),Kn(1-(f-Pn)/(ao-Pn)))}const c=n.length;for(let f=0;f<i.length-1;f++)for(let h=0;h<c-1;h++){const p=f*c+h;f>0&&s.push(p,p+c,p+1),f<i.length-2&&s.push(p+1,p+c,p+c+1)}const u=new sn;return u.setAttribute("position",new Pt(o,3)),u.setAttribute("uv",new Pt(r,2)),u.setIndex(s),u.computeVertexNormals(),u}const Oo={front:[-.2,-1.3,.04,.5],pole:[-.12,-1.15,.12,.12],down:[.02,-.12,.12,0],tuck:[-.1,-.9,.05,.35],lamp:[-.35,-.55,.1,0],hip:[.05,-1.55,.45,0],raise:[-.65,-.95,.05,.2],cradle:[-.22,-1.25,.02,.55]},m0={linen:["front","cradle"],ledger:["front","cradle"],jug:[void 0,"down"],lantern:[void 0,"lamp"],mortar:["front","front"],bucket:[void 0,"down"],hoop:["down","down"],peel:[void 0,"pole"],shuttle:[void 0,"front"],loaves:["front","cradle"],board:["front","front"],scales:[void 0,"raise"],tape:["front","cradle"],pole:[void 0,"pole"],saw:[void 0,"down"],keys:[void 0,"tuck"],broom:[void 0,"pole"],fiddle:["down","down"],bolt:["tuck"],whip:[void 0,"pole"],candles:[void 0,"down"],scroll:[void 0,"front"],spade:[void 0,"pole"],laundry:["hip"],herbs:["front","cradle"],staff:[void 0,"pole"],bell:["down","down"],book:["front","pole"]},Ln=8017462,Xi=5192232,li=4868938,Xn=11569733,bs=4141609,Xp=10849118,da=15129803;function Es(e,t,n){const i=new kp(t*131+(n?7:3),!1),a=Zi(e,.008)[5][3]/.19,o=n?10:7,r=n?7:5,s=Yo(e),l=s.sx,c=e.sex==="f",u=e.garment,f=u==="cloak"?e.under??e.main:e.main,h=e.sleeve??f,p=.98,v=u==="coat"?.3:u==="tunic"?.6:u==="dress"||u==="cloak"&&c&&!e.short?.12:.6,x=v<.2,m=x?.3:u==="coat"?.27:.215,d=I=>{const W=Yn((I.y-.98)/.16),V=Math.abs(I.x),q=Yn((V-.1)/.07)*Yn((I.y-1.27)/.1)*.45;return[[Mn,ze,I.x>0?Lo:Fo],[(1-W)*(1-q),W*(1-q),q]]};i.add(fn(Zi(e,.008),n?14:8,{round:2.3,capTop:!0}),f,d);const w=I=>{const W=Kn((p-I.y)/(p-v)),V=Kn(.5+I.x/.4),q=Kn(.5+I.z/.3),K=W*(x?.45+.55*q:.85),Q=x?Kn((W-.5)/.4)*(.25+.75*q):0,z=K*(1-Q);return[[Mn,Bn,Gn,ui,pi],[1-K,z*V,z*(1-V),K*Q*V,K*Q*(1-V)]]},T=Zi(e,.008),M=T[1][3],O=T[1][4],y=(x?.12:u==="coat"?.06:.045)*(1+.25*Math.max(0,e.body?.mass??0)),B=[];for(let I=0;I<=5;I++){const W=I/5,V=p+.02+(v-p-.02)*W,q=W**1.35;B.push([0,V,.006*W,M+.004+y*q,O+.006+y*.8*q])}const $=(I,W)=>1+W*(.055*Math.sin(I*9+.6)+.025*Math.sin(I*4+1.3)),b=u==="dress"?e.skirt??f:f;if(i.add(fn(B,n?20:10,{round:2.1,wobble:$}),b,w,{folds:.12}),n){const[,I,W,V,q]=B[5];i.add(fn([[0,I+.001,W,V*.99,q*.99],[0,I+.05,W,V*.75,q*.75]],20,{wobble:K=>$(K,1)}),b,w,{flat:.5})}if(i.add(Kt(U(0,p+.015,0),.155,.013,new He(Math.PI/2,0,0),o),e.garment==="dress"?e.second:Cn.leather,Bt(Mn),{m:new Dt().makeScale((M+.004)/.155,1,(O+.006)/.155)}),u==="coat"&&(i.add(qt([[.17,1.38],[.193,1.25],[.174,1.02],[.18,.9],[m*.83,.62],[m+.004,v]],2,a*1.03,.73,-.12,.24),e.second,w),i.add(Kt(U(0,1.43,-.005),.12,.035,new He(Math.PI/2+.25,0,0),o),e.second,Bt(ze),{m:new Dt().makeScale(a,1,.8)})),e.apron!==void 0){const I=u==="dress"?.2:.5,W=u==="dress"?1.27:1.33,V={phiStart:-.78,phiLen:1.56},q=B.filter(([,Q])=>Q>=I-.001).map(([Q,z,ge,he,xe])=>[Q,z,ge,he+.01,xe+.012]);if(q[q.length-1][1]>I+.01){const[Q,,z,ge,he]=B.find(([,xe])=>xe<I)??B[5];q.push([Q,I,z,ge+.01,he+.012])}i.add(fn(q,n?8:4,{...V,wobble:(Q,z)=>$(Q,z*.6)}),e.apron,w,{folds:.08});const K=Zi(e,.016).filter(([,Q])=>Q>=.98&&Q<=W+.001);if(i.add(fn(K,n?6:3,{phiStart:-.62,phiLen:1.24}),e.apron,d),n)for(const Q of[-1,1])i.add(wt(U(Q*.075,W,.1),U(Q*.06,1.45,.02),.008,.008,3),e.apron,Bt(ze))}u==="cloak"&&(i.add(qt([[.2,1.42],[.235,1.3],[.27,1],[.3,.62]],n?10:6,a,.85,Math.PI*.55,Math.PI*.9),e.main,Di(Mn,ze,.75,1.15),{folds:.22}),e.cowl?i.add(qt([[.075,1.48],[.13,1.515],[.2,1.49],[.245,1.42],[.26,1.33],[.235,1.25],[.18,1.23]],n?14:8,a,.85),e.main,Bt(ze)):i.add(qt([[.08,1.48],[.2,1.42],[.25,1.3],[.27,1.16]],n?14:8,a,.82),e.main,Bt(ze)),n&&i.add(Ct(U(0,1.42,.16),U(.025,.025,.012)),Xn,Bt(ze))),i.add(fn([[0,1.43,-.006,.056,.052],[0,1.5,0,.05,.048],[0,1.565,.006,.047,.046]],r+1),e.skin,Di(ze,Qe,1.43,1.5));const S=n?8:5,N=n?6:4;for(const I of[1,-1]){const W=I>0?Lo:Fo,V=I>0?ro:so,q=ge=>{const he=Yn((s.elbowY+.035-ge.y)/.07),xe=Yn((ge.y-(s.shoulderY-.03))/.06)*.35;return[[ze,W,V],[xe,(1-he)*(1-xe),he*(1-xe)]]},K=xs(e,I,.012,e.rolled?0:.006),Q=e.rolled?e.skin:h;i.add(Ct(U(I*(s.sx-.006),s.shoulderY-.035,-.004),U(.062,.06,.064),6,4),h,q),i.add(fn(K.slice(0,5),S,{round:2.1}),h,q),i.add(fn(e.rolled?xs(e,I,0).slice(4):K.slice(4),S,{round:2.1,capBottom:!0}),Q,q);const z=K[6][0];e.rolled?i.add(Kt(U(z,1.07,.01),.048,.015,new He(Math.PI/2,0,0),r),h,Bt(V)):n&&u==="coat"&&i.add(fn([[z,.97,.016,.048,.046],[z,s.wristY+.02,.018,.05,.048]],S),e.second,Bt(V)),i.add(Ct(U(z-I*.004,s.wristY-.062,.022),U(.022,.06,.04),N,5),e.skin,Bt(V)),n&&i.add(Ct(U(z-I*.012,s.wristY-.04,.05),U(.012,.03,.013),5,3,new He(.4,0,I*.3)),e.skin,Bt(V))}for(const I of[1,-1]){const W=I>0?Bn:Gn,V=I>0?ui:pi,q=I*s.lx,K=Q=>{const z=Yn((s.kneeY+.04-Q.y)/.08);return[[W,V],[1-z,z]]};i.add(fn(Wp(e,I,.006),r,{round:2.1}),e.legs,K),i.add(fn([[q,.22,-.004,.045,.047],[q,.12,-.004,.042,.045],[q,.05,0,.045,.05]],r+1,{capTop:!1}),bs,Bt(V),{flat:.82}),i.add(Ct(U(q,.045,.05),U(.05,.048,.125),N+2,5),bs,Bt(V),{flat:.8})}return Yp(i,e,n),qp(i,e,n,l),i}function Ts(e,t,n,i){const a=Zi(e,n).filter(([,o])=>o<=1.43&&o>=t-.001).reverse();return[[0,1.545,.01,i*.82,i*.86],[0,1.49,0,i,i*1.02],[0,1.455,-.005,a[0][3]*.82,a[0][4]*1.05],...a]}function ws(e,t,n,i){const a=i?14:9,o=i?8:5,r=[],s=[];for(let c=0;c<=o;c++)for(let u=0;u<=a;u++){const f=-180+360*u/a,h=n*c/o,p=h*Math.PI/180,v=f*Math.PI/180;r.push(Math.sin(p)*Math.sin(v)*un*e.x,Math.cos(p)*un*e.y+Tt,Math.sin(p)*Math.cos(v)*un*e.z)}for(let c=0;c<o;c++)for(let u=0;u<a;u++){const f=-180+360*(u+.5)/a,h=n*(c+.5)/o;if(t(f,h))continue;const p=c*(a+1)+u,v=a+1;s.push(p,p+v,p+1,p+1,p+v,p+v+1)}const l=new sn;return l.setAttribute("position",new Pt(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function Yp(e,t,n){const i=t.headwear,a=t.hair,o=t.hat,r=Bt(Qe);U(0,Tt,0);const s=n?16:8,l=(f,h,p,v,x=0,m=0,d=0)=>{const w=new zt(un*f,s,n?9:5,x?Math.PI/2+x:0,x?Math.PI*2-2*x:Math.PI*2,0,h);w.scale(kt.x,kt.y,kt.z),w.rotateX(p),w.translate(0,Tt+m,d),e.add(w,v,r,{flat:.95})};if(i==="bare"||i==="cap"||i==="hat")for(const f of[-1,1])e.add(Ct(U(f*un*kt.x*.97,Tt-.008,-.008),U(.016,.03,.022),5,4),t.skin,r,{flat:.95});if((i==="bare"||i==="cap"||i==="hat")&&t.hairStyle!=="bald"){if(l(1.07,Math.PI*.6,-.85,a,0,.004,-.004),t.hairStyle==="curly"){const f=new zt(un*1.12,n?16:8,n?10:5,0,Math.PI*2,0,Math.PI*.7),h=f.getAttribute("position"),p=new ke;for(let v=0;v<h.count;v++){p.fromBufferAttribute(h,v);const x=p.clone().normalize(),m=.5+.5*Math.sin(x.x*13+1.3)*Math.sin(x.y*11+.4)*Math.sin(x.z*12+2.1);p.multiplyScalar(.92+.3*m),h.setXYZ(v,p.x,p.y,p.z)}f.computeVertexNormals(),f.scale(kt.x*1.06,kt.y,kt.z),f.rotateX(-.95),f.translate(0,Tt+.008,-.012),e.add(f,a,r,{flat:.95})}t.hairStyle==="long"&&e.add(qt([[un*1.02,Tt+.02],[un*1.08,Tt-.08],[un*1.05,Tt-.17]],n?8:4,1,.95,Math.PI*.62,Math.PI*.76),a,Di(ze,Qe,1.44,1.5),{flat:.9})}if(t.hairStyle==="bald"&&e.add(Kt(U(0,Tt-.005,-.01),un*1,.024,new He(Math.PI/2+.1,0,0),n?12:6,Math.PI),a,r,{m:new Dt().makeRotationY(Math.PI)}),t.hairStyle==="bun"&&i!=="coif"&&i!=="hood"&&e.add(Ct(U(0,Tt+.06,-.12),U(.05,.045,.045),7,5),a,r,{flat:.9}),t.hairStyle==="braid")for(let f=0;f<(n?7:3);f++){const h=f/(n?6:2);e.add(Ct(U(-.1-h*.04,1.52-h*.33,.04+h*.12),U(.03,.045,.03),6,4),a,f<1?r:Bt(ze),{flat:.95})}if(t.face.beard==="full"&&e.add(Ct(U(0,Tt-.11,.045),U(.08,.07,.06),n?9:5,n?6:4),a,r,{flat:.92}),i==="hood"&&(e.add(ws(U(kt.x*1.42,kt.y*1.26,kt.z*1.3),(f,h)=>Math.abs(f)<50&&h>48,150,n),o,r,{flat:.92,m:new Dt().makeTranslation(0,0,-.012)}),e.add(Ct(U(0,Tt+.04,-.17),U(.05,.1,.06),6,4,new He(-1.1,0,0)),o,r),n&&e.add(Kt(U(0,Tt-.01,.085),.105,.026,new He(-.12,0,0),14,Math.PI*2,U(.95,1.25,1)),o,r,{flat:.88}),e.add(fn(Ts(t,1.2,.03,.11),n?16:8,{wobble:(f,h)=>1+.04*h*Math.sin(f*7)}),o,Di(ze,Qe,1.45,1.52),{folds:.1})),i==="coif"&&(e.add(ws(U(kt.x*1.1,kt.y*1.07,kt.z*1.08),(f,h)=>Math.abs(f)<48&&h>52&&h<150,165,n),o,r,{flat:.95}),e.add(fn(Ts(t,1.3,.018,.085),n?16:8,{wobble:(f,h)=>1+.035*h*Math.sin(f*6+1)}),o,Di(ze,Qe,1.44,1.52),{folds:.08})),i==="kerchief"){l(1.11,Math.PI*.55,-.75,o,0,.006,-.006),e.add(Ct(U(0,Tt-.06,-.12),U(.05,.04,.035),6,4),o,r);for(const f of[-1,1])e.add(lt(U(f*.03,Tt-.13,-.135),U(.05,.13,.012),new He(.2,0,f*.25)),o,Di(ze,Qe,1.46,1.5))}if(i==="cap")if(t.sex==="f"){if(l(1.13,Math.PI*.5,-.55,o,0,.006,-.005),n)for(const f of[-1,1])e.add(wt(U(f*.1,Tt-.01,.01),U(f*.05,Tt-.12,.08),.007,.007,4),o,r)}else l(1.12,Math.PI*.36,-.28,o,0,.01,-.006),e.add(wt(U(0,Tt+.075,.005),U(0,Tt+.11,-.01),.128,.12,n?12:6),o,r),e.add(lt(U(0,Tt+.07,.11),U(.15,.012,.07),new He(.25,0,0)),o,r,{flat:.7});if(i==="hat"){const f=t.prop==="staff",h=t.prop==="herbs"||t.prop==="pole",p=h?.25:.19,v=f?.2:.12,x=Tt+.075;e.add(wt(U(0,x,-.01),U(0,x+.016,-.01),p,p*.97,n?16:8),o,r,{flat:.85}),e.add(wt(U(0,x+.01,-.01),U(0,x+v,-.015),.118,f?.1:.098,n?12:6),o,r,{flat:.95}),n&&e.add(wt(U(0,x+.02,-.01),U(0,x+.045,-.011),.121,.117,12),t.prop==="fiddle"?Cn.flame:t.second,r),t.prop==="fiddle"&&e.add(lt(U(.08,x+.1,-.06),U(.015,.18,.04),new He(-.5,0,-.5)),Cn.flame,r)}}function As(e,t,n){const i=U(t*(e+.008),1.11,0),a=new Dt().makeRotationFromEuler(new He(n[0],-t*n[3],t*n[2],"XYZ")).multiply(new Dt().makeRotationX(n[1]));return new Dt().makeTranslation(i.x,i.y-.285,i.z+.01).multiply(a.transpose())}function qp(e,t,n,i){const a=t.prop,o=m0[a]??[],r=o[0]?As(i,1,Oo[o[0]]):null,s=o[1]?As(i,-1,Oo[o[1]]):null,l=Bt(ro),c=Bt(so),u=Bt(ze),f=Bt(Mn),h=n?8:5,p=d=>w=>(d&&w.applyMatrix4(d),w),v=p(r),x=p(s),m=(d,w,T,M)=>e.add(x(wt(U(0,d,.02),U(0,w,.02),T,T*.9,h)),M,c,{flat:.9});switch(a){case"linen":e.add(v(lt(U(0,.02,-.05),U(.17,.03,.2))),da,l,{flat:.95}),e.add(v(lt(U(.095,-.07,-.05),U(.012,.18,.19),new He(0,0,.12))),da,l,{flat:.85});break;case"sack":e.add(Ct(U(-.16,1.47,-.13),U(.13,.18,.11),h,6,new He(.3,0,-.6)),11770480,u,{dust:!0,flat:.9}),e.add(Ct(U(-.05,1.62,-.1),U(.04,.05,.04),6,4),10783330,u);break;case"ledger":e.add(v(lt(U(-.05,.06,.04),U(.22,.3,.05),new He(0,0,.1))),7024162,l,{flat:.9}),e.add(v(lt(U(-.05,.06,.07),U(.2,.28,.012),new He(0,0,.1))),14207396,l,{flat:1});break;case"jug":e.add(x(qt([[0,-.3],[.07,-.29],[.085,-.2],[.06,-.1],[.045,-.06],[.05,-.03]],h)),9395515,c,{flat:.9});break;case"lantern":e.add(x(Kt(U(0,-.03,0),.03,.006,new He(0,0,0),6)),li,c),e.add(x(lt(U(0,-.15,0),U(.11,.16,.11))),16762474,c,{flat:1.35}),e.add(x(lt(U(0,-.06,0),U(.13,.025,.13))),li,c,{flat:.8}),e.add(x(lt(U(0,-.24,0),U(.13,.025,.13))),li,c,{flat:.8});break;case"satchel":e.add(lt(U(.24,.86,.03),U(.07,.24,.28),new He(0,.25,.08)),8148532,f,{flat:.85}),e.add(lt(U(.27,.92,.03),U(.03,.12,.29),new He(0,.25,.08)),6833705,f,{flat:.8}),e.add(lt(U(.02,1.2,.148),U(.045,.62,.015),new He(.04,0,.75)),6833705,u,{flat:.85}),e.add(lt(U(.02,1.2,-.13),U(.045,.62,.015),new He(-.04,0,.75)),6833705,u,{flat:.85});break;case"mortar":e.add(v(qt([[0,0],[.07,.01],[.085,.07],[.078,.075],[.06,.025]],h)),10327172,l,{flat:.95}),e.add(x(wt(U(0,.02,.02),U(0,.17,0),.016,.012,5)),9142642,c);break;case"bucket":e.add(x(qt([[0,-.36],[.1,-.36],[.115,-.15],[.112,-.14]],h)),Ln,c,{flat:.9}),e.add(x(Kt(U(0,-.15,0),.11,.007,new He(0,0,0),8,Math.PI)),li,c);break;case"hoop":e.add(v(Kt(U(0,-.22,.03),.24,.014,new He(0,Math.PI/2,0),n?18:10)),li,l,{flat:.9}),e.add(x(wt(U(0,.03,0),U(0,-.24,.02),.014,.014,5)),Ln,c),e.add(x(wt(U(-.06,-.26,.02),U(.06,-.26,.02),.04,.04,6)),Xi,c);break;case"peel":m(-.55,1.15,.016,Ln),e.add(x(lt(U(0,1.32,.02),U(.3,.36,.016))),10122312,c,{flat:1.05,dust:!0});break;case"shuttle":e.add(x(Ct(U(0,0,.05),U(.025,.025,.11),6,4)),10185275,c),e.add(Kt(U(.15,1.36,.02),.07,.03,new He(.3,.5,0),8),Cn.river,u,{flat:1.05});break;case"loaves":e.add(v(qt([[0,0],[.13,.01],[.17,.1],[.165,.11]],h,1,.8)),10516554,l,{flat:.95});for(let d=0;d<3;d++)e.add(v(Ct(U(-.07+d*.07,.11,d%2*.03),U(.06,.04,.08),6,4)),12750157,l,{flat:1.05});e.add(v(Kt(U(0,.1,0),.15,.008,new He(0,Math.PI/2,0),8,Math.PI)),9071166,l);break;case"board":e.add(v(lt(U(-.06,.02,.06),U(.3,.02,.24),new He(-.45,0,0))),8018490,l,{flat:.9}),e.add(v(lt(U(-.06,.032,.06),U(.24,.01,.2),new He(-.45,0,0))),14734260,l,{flat:1}),e.add(x(wt(U(0,0,0),U(.02,.22,-.02),.005,.004,4)),4208688,c),e.add(x(Ct(U(.02,.2,-.02),U(.012,.06,.006),5,4)),15854816,c,{flat:1.1});break;case"scales":e.add(x(wt(U(-.18,-.03,0),U(.18,-.03,0),.007,.007,4)),Xn,c);for(const d of[-1,1])e.add(x(wt(U(d*.17,-.03,0),U(d*.17,-.2,0),.003,.003,3)),7037004,c),e.add(x(qt([[0,-.22],[.07,-.2],[.075,-.19]],8)),Xn,c,{flat:1});break;case"tape":for(const d of[-1,1])e.add(lt(U(d*.07,1.27,.15),U(.026,.3,.008),new He(.12,0,d*.08)),Cn.flame,u,{flat:1.05});e.add(Kt(U(0,1.44,0),.1,.008,new He(Math.PI/2-.2,0,0),10),Cn.flame,u),e.add(v(lt(U(0,.02,.03),U(.2,.05,.14))),Cn.sage,l,{flat:.95}),e.add(Ct(U(i+.012,.93,.04),U(.03,.022,.03),6,4),Cn.tile,l);break;case"pole":m(-.9,1.9,.022,Xi);break;case"saw":e.add(x(lt(U(0,-.03,.06),U(.03,.1,.11))),Ln,c),e.add(x(lt(U(0,-.07,.38),U(.008,.13,.56),new He(-.08,0,0))),9277838,c,{flat:1.1});break;case"keys":e.add(Kt(U(-.2,.87,.09),.07,.009,new He(0,.6,0),10),Xn,f,{flat:1.1});for(let d=0;d<(n?5:2);d++)e.add(lt(U(-.2-.05+d*.025,.76,.1+d*.012),U(.012,.13,.006),new He(0,.6,(d-2)*.12)),Xn,f,{flat:1.1});e.add(x(lt(U(0,-.02,.07),U(.012,.012,.16))),Xn,c,{flat:1.1}),e.add(x(Kt(U(0,-.02,-.02),.03,.007,new He(0,Math.PI/2,0),6)),Xn,c,{flat:1.1});break;case"broom":m(-.75,.55,.014,Ln),e.add(x(qt([[.02,-.72],[.09,-.95],[0,-.97]],h)),10586706,c,{flat:.95});break;case"fiddle":e.add(v(Ct(U(0,-.27,.03),U(.1,.17,.035),h,6)),9390630,l,{flat:1.05}),e.add(v(lt(U(0,-.06,.03),U(.03,.2,.03))),3811871,l),e.add(x(wt(U(0,.02,.02),U(0,-.58,.06),.006,.005,4)),5913894,c);break;case"bolt":e.add(v(wt(U(0,0,-.28),U(0,0,.32),.075,.075,h)),14996912,l,{flat:1}),e.add(v(lt(U(0,-.17,.25),U(.018,.32,.18),new He(.1,0,0))),Cn.teal,l,{flat:1});break;case"whip":m(-.15,.9,.012,Xi),e.add(x(wt(U(0,.9,.02),U(.15,1.05,-.2),.005,.004,3)),3877920,c),e.add(x(wt(U(.15,1.05,-.2),U(.25,.8,-.35),.004,.003,3)),3877920,c);break;case"candles":e.add(x(wt(U(-.12,-.03,0),U(.12,-.03,0),.008,.008,4)),Ln,c);for(let d=0;d<(n?4:2);d++){const w=-.1+d*(.2/((n?4:2)-1)),T=.26+d%2*.05;e.add(x(wt(U(w,-.04,0),U(w*1.15,-.04-T,.01),.019,.023,6)),15785902,c,{flat:1.1})}break;case"rope":e.add(Kt(U(0,1.17,.02),.2,.035,new He(.15,0,.75),n?14:8),Xp,u,{flat:.95}),e.add(Kt(U(0,1.17,.02),.17,.03,new He(.15,.1,.75),n?14:8),9401936,u,{flat:.95});break;case"scroll":e.add(x(wt(U(-.14,.01,.04),U(.14,.01,.04),.026,.026,h)),14997170,c,{flat:1.05}),e.add(qt([[0,.74],[.025,.76],[.02,.86],[.012,.88]],6),3090981,f,{m:new Dt().makeTranslation(-.19,0,.1)});break;case"spade":m(-.45,.75,.017,Ln),e.add(x(lt(U(0,-.6,.02),U(.19,.27,.02))),7171688,c,{flat:1}),e.add(x(wt(U(-.06,.78,.02),U(.06,.78,.02),.014,.014,4)),Ln,c);break;case"laundry":e.add(qt([[0,0],[.17,.01],[.2,.17],[.19,.18]],h,1,.75),11111001,f,{m:new Dt().makeTranslation(.3,.83,.06),flat:.95}),e.add(Ct(U(.3,1,.06),U(.16,.06,.12),h,5),da,f,{flat:1.05});break;case"staves":for(let d=0;d<(n?6:3);d++)e.add(lt(U(-.05+d*.03,1.25,-.17-d%2*.03),U(.05,.95,.018),new He(.08,0,.55+d*.02)),10253639,u,{flat:.95});e.add(lt(U(.02,1.25,-.2),U(.25,.03,.07),new He(0,0,.55)),li,u);break;case"herbs":e.add(v(qt([[0,0],[.16,.01],[.19,.07],[.18,.08]],h,1,.65)),10189384,l,{flat:.95});for(let d=0;d<(n?5:2);d++)e.add(v(Ct(U(-.1+d*.05,.1,d%2*.03-.01),U(.04,.07,.04),5,4)),[6257214,8227914,9071264][d%3],l,{flat:1});break;case"staff":m(-.95,1,.018,Xi),e.add(x(Ct(U(0,1.03,.02),U(.035,.04,.035),6,5)),Xn,c,{flat:1.1});break;case"bell":e.add(v(qt([[0,-.03],[.03,-.05],[.055,-.12],[.085,-.2],[0,-.2]],h)),10581820,l,{flat:1.1}),e.add(x(wt(U(0,.02,0),U(0,-.2,.02),.012,.012,4)),Ln,c),e.add(x(lt(U(0,-.22,.02),U(.1,.04,.04))),li,c);break;case"book":e.add(v(lt(U(-.04,.05,.04),U(.17,.23,.045),new He(-.2,0,.1))),4017994,l,{flat:.95}),m(-.83,.05,.014,Xi);break}}let ci=null;function Kp(){if(ci)return ci;const e=document.createElement("canvas"),t=128;e.width=e.height=t;const n=e.getContext("2d");n.fillStyle="#ebebeb",n.fillRect(0,0,t,t);let i=9173;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);n.lineCap="round";for(let o=0;o<150;o++){const r=a()*t,s=a()*t,l=14+a()*30,c=Math.PI/2+(a()-.5)*.5,u=a()>.5;n.strokeStyle=u?"rgba(255,250,240,"+(.05+a()*.08)+")":"rgba(60,50,45,"+(.03+a()*.05)+")",n.lineWidth=4+a()*7;for(const f of[-t,0,t])for(const h of[-t,0,t])n.beginPath(),n.moveTo(r+f,s+h),n.lineTo(r+f+Math.cos(c)*l,s+h+Math.sin(c)*l),n.stroke()}return ci=new Si(e),ci.colorSpace=Vn,ci.wrapS=ci.wrapT=Mi,ci}class $p{constructor(t,n){this.look=t,this.id=n,this.canvas.width=ms,this.canvas.height=gs,this.ctx=this.canvas.getContext("2d"),this.tex=new Si(this.canvas),this.tex.colorSpace=Vn,this.tex.anisotropy=4,this.paint()}canvas=document.createElement("canvas");ctx;tex;eyes=0;mouth=0;scale=1;paint(){Hp(this.ctx,this.look,this.id,this.eyes,this.mouth);const t=zp(this.id,()=>this.paint());t&&Vp(this.ctx,this.look,t,this.id,this.eyes,this.mouth),this.tex.needsUpdate=!0}set(t,n){return t===this.eyes&&n===this.mouth?!1:(this.eyes=t,this.mouth=n,this.paint(),!0)}sharpen(){this.scale!==2&&(this.scale=2,this.canvas.width=ms*2,this.canvas.height=gs*2,this.tex.dispose(),this.tex.image=this.canvas,this.paint())}}const Rs=()=>({r:Array.from({length:11},()=>[0,0,0]),hy:0,hx:0}),ys={fold:(e,t)=>{Se(e,1,-.35+.15*Math.sin(t*1.6),-1.35,-.15),Se(e,-1,-.45+.2*Math.sin(t*1.6+1),-1.2+.25*Math.sin(t*1.6),.15),e.r[ze][0]+=.12,e.r[Qe][0]+=.2},scoop:(e,t)=>{const n=Math.sin(t*1.5);Se(e,1,-.5-.35*n,-.7,-.1),Se(e,-1,-.5-.35*n,-.7,.1),e.r[ze][0]+=.3+.15*n,e.r[Qe][0]-=.1},write:(e,t)=>{Se(e,1,-.3,-1.3,-.08),Se(e,-1,-.45+.04*Math.sin(t*7),-1.35+.06*Math.sin(t*5.3),.2),e.r[Qe][0]+=.35},wipe:(e,t)=>{Se(e,1,-.45,-1.2,-.15),Se(e,-1,-.55+.12*Math.cos(t*3),-1.25+.12*Math.sin(t*3),.25),e.r[Qe][0]+=.15},lamp:(e,t)=>{Se(e,-1,-1.2+.08*Math.sin(t*1.2),-.5,.05),e.r[Qe][0]-=.25},carry:(e,t)=>{Se(e,1,-.2,-1.4,.05),Se(e,-1,-.15,-.3,.1),e.r[ze][1]+=.08*Math.sin(t*.6)},grind:(e,t)=>{Se(e,1,-.3,-1.3,-.12),Se(e,-1,-.35+.1*Math.cos(t*3.4),-1.25+.12*Math.sin(t*3.4),.3),e.r[Qe][0]+=.3},scrub:(e,t)=>{const n=Math.sin(t*3.2);Se(e,-1,-.8+.3*n,-.5,.1),Se(e,1,-.5,-.6,.05),e.r[ze][0]+=.45,e.r[ze][1]+=.1*n},hammer:(e,t)=>{const n=Math.max(0,Math.sin(t*3.4));Se(e,-1,-.6-.9*n,-1.2+.4*n,.1),Se(e,1,-.45,-.9,-.1),e.r[ze][0]+=.25,e.r[Qe][0]+=.3},peel:(e,t)=>{const n=Math.sin(t*1.4);Se(e,-1,-.5-.35*n,-1+.3*n,.1),Se(e,1,-.5-.3*n,-.8,-.2),e.r[ze][0]+=.15+.08*n},weave:(e,t)=>{const n=Math.sin(t*2.2);Se(e,-1,-.6,-1+.25*n,-.1+.45*n),Se(e,1,-.6,-1,.1),e.r[Qe][0]+=.25,e.r[Qe][1]+=.2*n},give:(e,t)=>{const n=.5+.5*Math.sin(t*.9);Se(e,1,-.4-.6*n,-1.2+.6*n,-.1),e.r[ze][0]+=.1*n},weigh:(e,t)=>{Se(e,-1,-1.05+.04*Math.sin(t*1.3),-.75,.05),Se(e,1,-.3,-1.2,-.1),e.r[Qe][0]-=.12},sew:(e,t)=>{const n=Math.max(0,Math.sin(t*2.4));Se(e,1,-.35,-1.3,-.12),Se(e,-1,-.45-.35*n,-1.25+.5*n,.25-.4*n),e.r[Qe][0]+=.35},pole:(e,t)=>{const n=Math.sin(t*1.1);Se(e,-1,-.6-.25*n,-.7+.3*n,.1),Se(e,1,-.7-.25*n,-.5,-.25),e.r[ze][0]+=.2+.15*n},saw:(e,t)=>{const n=Math.sin(t*3);Se(e,-1,-.55+.35*n,-.75-.35*n,.05),Se(e,1,-.4,-.6,.05),e.r[ze][0]+=.4,e.r[Qe][0]+=.2},keys:(e,t)=>{Se(e,-1,-.55,-1.25+.15*Math.sin(t*5),.1),e.r[Qe][0]+=.3},sweep:(e,t)=>{const n=Math.sin(t*2.2);Se(e,-1,-.45,-.9,.25+.3*n),Se(e,1,-.6,-.8,-.3+.25*n),e.r[ze][0]+=.3,e.r[ze][1]+=.25*n},fiddle:(e,t)=>{const n=Math.sin(t*2.6);Se(e,1,-1.3,-1.6,.35),Se(e,-1,-.6,-1+.5*n,.25+.3*n),e.r[Qe][2]+=.25,e.r[Qe][1]+=.3,e.r[ze][1]+=.08*n},show:(e,t)=>{const n=.5+.5*Math.sin(t*1.1);Se(e,1,-.5-.5*n,-.6,.05),Se(e,-1,-.6-.4*n,-.6,-.05)},whip:(e,t)=>{const n=Math.max(0,Math.sin(t*1.6));Se(e,-1,-.5-1.2*n,-1+.6*n,.1)},dip:(e,t)=>{const n=Math.sin(t*1.5);Se(e,-1,-.5-.2*n,-.9-.3*n,.05),Se(e,1,-.4,-1.1,-.1),e.r[ze][0]+=.25,e.r[Qe][0]+=.25},twist:(e,t)=>{const n=Math.sin(t*4);Se(e,1,-.55,-1.1+.2*n,-.1),Se(e,-1,-.55,-1.1-.2*n,.1),e.r[ro][1]+=.6*n,e.r[so][1]-=.6*n,e.r[Qe][0]+=.2},dig:(e,t)=>{const n=Math.sin(t*1.3);Se(e,-1,-.7-.35*n,-.6,.05),Se(e,1,-.8-.3*n,-.4,-.3),e.r[ze][0]+=.45+.2*n,e.r[Gn][0]-=.25,e.r[pi][0]+=.3},wring:(e,t)=>{const n=Math.sin(t*2.5);Se(e,1,-.55,-1.05,-.18),Se(e,-1,-.55,-1.05,.18),e.r[ro][1]+=.7*n,e.r[so][1]+=.7*n,e.r[ze][0]+=.15},tap:(e,t)=>{const n=Math.max(0,Math.sin(t*2));Se(e,-1,-.35-.25*n,-1+.2*n,.1),e.r[Qe][0]+=.15},read:(e,t)=>{Se(e,1,-.6,-1.2,-.2),Se(e,-1,-.3,-1,.1),e.r[Qe][0]+=.4+.03*Math.sin(t*.5)}};function Se(e,t,n,i,a,o=0){const r=t>0?Lo:Fo,s=t>0?ro:so;e.r[r][0]=n,e.r[r][1]=-t*o,e.r[r][2]=t*a,e.r[s][0]=i}class Zp{constructor(t){this.id=t;const n=this.look=ps[t%ps.length];this.nextBlink=1+t*.37%3;const i=Es(n,t,!0),a=Es(n,t,!1);this.headFine=Ss(n,!0),this.headCoarse=Ss(n,!1),this.triangles=i.triangles+this.headFine.index.count/3;const o=Yo(n),r=o.sx,s=o.lx,l=[[-1,U(0,.95,0)],[Mn,U(0,.18,0)],[ze,U(0,Ms-1.13,0)],[ze,U(r,o.shoulderY-1.13,0)],[Lo,U(.006,o.elbowY-o.shoulderY,.006)],[ze,U(-r,o.shoulderY-1.13,0)],[Fo,U(-.006,o.elbowY-o.shoulderY,.006)],[Mn,U(s,o.hipY-.95,0)],[Bn,U(0,o.kneeY-o.hipY,.012)],[Mn,U(-s,o.hipY-.95,0)],[Gn,U(0,o.kneeY-o.hipY,.012)]];for(const[u,f]of l){const h=new Xl;h.position.copy(f),u>=0&&this.bones[u].add(h),this.bones.push(h)}this.bones[Qe].rotation.order="YXZ",this.bones[ze].rotation.order="YXZ",this.g.add(this.bones[Mn]),this.g.updateMatrixWorld(!0);const c=new Yl(this.bones);this.material=new on({vertexColors:!0,map:Kp(),roughness:.9,side:Nt}),this.body=new Rr(i.build(),this.material),this.far=new Rr(a.build(),this.material);for(const u of[this.body,this.far])u.bind(c),u.castShadow=!0,u.frustumCulled=!0,u.boundingSphere=new ql(U(0,.9,0),1.6),this.g.add(u);this.far.visible=!1,this.face=new $p(n,t),this.headMaterial=new on({map:this.face.tex,roughness:.85}),this.head=new _t(this.headFine,this.headMaterial),this.head.castShadow=!0,this.head.position.set(0,-Ms,0),this.bones[Qe].add(this.head),this.g.scale.setScalar(n.tall*.98)}g=new dn;bones=[];body;far;head;headFine;headCoarse;face;look;material;headMaterial;triangles;cur=Rs();yaw=0;headYaw=0;headPitch=0;phase=0;nextBlink=2;blinkT=-1;mouthT=0;stand=null;lod=!1;aimed=!1;setLod(t){t!==this.lod&&(this.lod=t,this.body.visible=!t,this.far.visible=t,this.head.geometry=t?this.headCoarse:this.headFine)}setAimed(t){this.aimed=t;for(const n of[this.material,this.headMaterial])n.emissive.set(t?5914918:0),n.emissiveIntensity=t?.55:1}faceTick(t,n,i){this.nextBlink-=t,this.nextBlink<=0&&(this.blinkT=0,this.nextBlink=2.2+(this.id*1.7+performance.now()*.0013)%3.6);let a=0;this.blinkT>=0&&(this.blinkT+=t,a=this.blinkT<.05?1:this.blinkT<.12?2:this.blinkT<.17?1:0,this.blinkT>=.17&&(this.blinkT=-1));let o=0;if(n){this.mouthT+=t;const r=Math.floor(this.mouthT*9);o=[1,2,1,0,2,1,1,0,2,0][(r+this.id)%10]}return i?this.face.set(a,o):!1}animate(t){const n=this.look,i=Rs(),a=t.motion?t.t+this.id*1.37:this.id*1.37,o=m0[n.prop]??[],r=n.stoop;Se(i,1,.07,-.3,.05,.25),Se(i,-1,.07,-.3,.05,.25),i.r[ze][0]=.1*r,i.r[Qe][0]=-.12*r,r>0&&(i.r[Bn][0]=-.05*r,i.r[Gn][0]=-.05*r,i.r[ui][0]=.08*r,i.r[pi][0]=.08*r);const s=(f=!1,h=!1)=>{o[0]&&!h&&Se(i,1,...Oo[o[0]]),o[1]&&!f&&Se(i,-1,...Oo[o[1]])},l=t.mode;if(l==="walk"){const f=t.phase,h=n.garment==="dress"||n.garment==="cloak"&&n.sex==="f"&&!n.short,p=h?.36:.46,v=Math.sin(f),x=Math.cos(f);i.r[Bn][0]=-p*v-.05,i.r[Gn][0]=p*v-.05,i.r[ui][0]=.15+.55*Math.max(0,-Math.sin(f-.9)),i.r[pi][0]=.15+.55*Math.max(0,Math.sin(f-.9)),i.hy=-.025*Math.abs(x)+.01,i.r[Mn][1]=.08*v,i.r[ze][1]=-.1*v,i.r[ze][0]+=.05,Se(i,1,.32*v,-.25-.15*Math.max(0,-v),.08),Se(i,-1,-.32*v,-.25-.15*Math.max(0,v),.08),s(),(n.prop==="satchel"||n.prop==="staves"||n.prop==="sack")&&Se(i,-1,-.2,-1.3,.05)}else if(l==="sit"){const f=t.seat??.48;i.hy=f+.07-.95,i.r[Bn][0]=-1.5,i.r[Gn][0]=-1.5,i.r[ui][0]=1.45,i.r[pi][0]=1.45,i.r[Bn][2]=.06,i.r[Gn][2]=-.06,i.r[ze][0]=.12+.12*r,Se(i,1,-.45,-.95,-.05),Se(i,-1,-.45,-.95,.05),t.motion&&(i.r[ze][0]+=.015*Math.sin(a*1.4)),["read","sew","write","weave","fiddle"].includes(n.work)?ys[n.work](i,a,1):s()}else if(l==="work")s(),ys[n.work](i,a,1),i.hx=.012*Math.sin(a*.7);else if(l==="talk"){s(!1,!1);const f=o[1]?o[0]?0:1:-1;if(f!==0){const h=f;Se(i,h,-.35+.12*Math.sin(a*2.1),-1+.3*Math.sin(a*2.7),h*-.1)}i.r[Qe][0]+=.04*Math.sin(a*2.3),i.hx=.015*Math.sin(a*.6)}else if(l==="listen")Se(i,1,-.12,-.95,.02,.75),Se(i,-1,-.12,-.95,.02,.75),s(),i.r[Qe][2]=.08,i.hx=.02*Math.sin(a*.5);else if(l==="give")s(!0),Se(i,-1,-1.15,-.35,-.1),i.r[ze][0]+=.12;else if(l==="carry")Se(i,1,-.3,-1.4,.05,.4),Se(i,-1,-.3,-1.4,.05,.4),s();else{s();const f=Math.sin(a*.45);i.hx=.028*f,i.r[Mn][2]=-.035*f,i.r[ze][2]=.03*f,i.r[f>0?pi:ui][0]+=.12*Math.abs(f),i.r[f>0?Gn:Bn][0]-=.06*Math.abs(f),i.r[ze][0]+=.012*Math.sin(a*1.6),i.r[Qe][1]+=.18*Math.sin(a*.21)}l==="lean"&&(i.r[ze][0]-=.06,i.r[Bn][0]=-.25,i.r[ui][0]=.35),i.r[Qe][1]+=t.look,i.r[Qe][0]+=t.lookUp,t.speaking&&(i.r[Qe][0]+=.03*Math.sin(t.t*5.1));const c=1-Math.exp(-t.dt*(l==="walk"?18:7)),u=this.cur;for(let f=0;f<11;f++)for(let h=0;h<3;h++)u.r[f][h]+=(i.r[f][h]-u.r[f][h])*c;u.hy+=(i.hy-u.hy)*c,u.hx+=(i.hx-u.hx)*c;for(let f=0;f<11;f++){const h=this.bones[f],p=u.r[f];h.rotation.x=p[0],h.rotation.y=p[1],h.rotation.z=p[2]}this.bones[Mn].position.set(u.hx,.95+u.hy,0)}settle(t){this.animate({...t,dt:10})}}function jp(e){return new Zp(e)}const Gt=Math.PI,Qp=.63,Jp=1.05,Cs=[{name:"at the counter",x:.55,z:-1.35,face:Gt-.55,pose:"work",owner:!0},{name:"by the lantern",x:-1.15,z:-1.15,face:.55,pose:"idle"},{name:"at the side table",x:1.75,z:.75,face:Gt/2,pose:"work",owner:!0},{name:"on the bench",x:-3.1,z:-.98,face:0,pose:"sit",seat:Qp},{name:"near the door",x:1.6,z:2.6,face:-2.6,pose:"listen"}],Ps={cloth:e=>[{name:"at the table",x:1.15,z:-.55,face:-Gt/2,pose:"work",owner:!0},e[1],{name:"by the curtain",x:-2,z:.2,face:.6,pose:"listen"},e[3],e[4]],oven:e=>[{name:"at the oven",x:-1.4,z:-1.6,face:-2.4,pose:"work",owner:!0},e[0],{name:"by the loaves",x:1.2,z:-1.2,face:-.4,pose:"idle"},e[2],e[4]],jars:e=>[{name:"at the shelves",x:2.85,z:-1.8,face:Gt/2,pose:"work",owner:!0},e[0],e[1],e[3],e[4]],bell:e=>[{name:"by the bell frame",x:-1.35,z:-1,face:-.9,pose:"work",owner:!0},e[0],e[2],e[3],e[4]],weaver:e=>[{name:"at the loom",x:-2.6,z:.25,face:Gt,pose:"work",owner:!0},e[0],e[2],{name:"by the window",x:.9,z:-1.1,face:.3,pose:"idle"},e[4]],bed:e=>[e[0],e[1],{name:"on the bed edge",x:-2.15,z:1.5,face:Gt/2,pose:"sit",seat:Jp-.42},e[2],e[4]],wheel:e=>[{name:"by the millstone",x:.6,z:-1.6,face:.2,pose:"work",owner:!0},e[1],e[3],{name:"by the sacks",x:-2.9,z:2.2,face:1.2,pose:"idle"},e[4]],bath:e=>[{name:"by the tub",x:-1.5,z:2.6,face:-2.2,pose:"work",owner:!0},e[0],{name:"at the basin",x:1.3,z:-1.4,face:.4,pose:"idle"},e[2],e[4]]};function e1(e){let t=Cs;const n=e.id==="weaver"?"weaver":["lodgings","widow","inn"].includes(e.id)?"bed":e.kind??"";return Ps[n]&&(t=Ps[n](Cs)),t}function t1(e){const t=e.door??1,n=t>0?Gt/2:-Gt/2;return[{name:"in the doorway",x:e.x+t*5.4,z:e.z+.2,face:n,pose:"idle",owner:!0},{name:"beside the door",x:e.x+t*5.55,z:e.z-2.4,face:n-t*.35,pose:"lean"},{name:"on the step",x:e.x+t*7.1,z:e.z+1.5,face:-n+t*.5,pose:"talk"},{name:"at the corner",x:e.x+t*6.4,z:e.z+4.4,face:n-t*.7,pose:"listen"},{name:"in the lane",x:e.x+t*8.2,z:e.z-1,face:-n-t*.3,pose:"idle"}]}const n1={market:[{name:"behind the stall",x:-8,z:-3.45,face:0,pose:"work",owner:!0},{name:"behind the far stall",x:7,z:-3.45,face:0,pose:"work",owner:!0},{name:"on the bench",x:.3,z:-7.05,face:0,pose:"sit",seat:.62},{name:"at the stall",x:-7.2,z:-.35,face:Gt+.3,pose:"talk"},{name:"by the fountain stones",x:2.6,z:.8,face:-2.4,pose:"listen"}],gate:[{name:"by the gate post",x:2.5,z:63.2,face:Gt,pose:"idle",owner:!0},{name:"under the arch",x:-1.8,z:71.2,face:Gt-.4,pose:"lean"},{name:"on the bench",x:-5.3,z:55.95,face:Gt,pose:"sit",seat:.51},{name:"by the lodge wall",x:-3.2,z:66.5,face:2.4,pose:"talk"}],bridge:[{name:"on the bank",x:-28.4,z:-7.8,face:-Gt/2,pose:"work",owner:!0},{name:"at the bridge rail",x:-33.2,z:-4.95,face:Gt,pose:"lean"},{name:"at the bridge end",x:-28.2,z:-1.2,face:-Gt/2-.4,pose:"idle"},{name:"on the bridge",x:-36.4,z:-2.1,face:.6,pose:"talk"}],cemetery:[{name:"among the graves",x:-25.2,z:-76.3,face:.3,pose:"work",owner:!0},{name:"by the churchyard gate",x:-23.8,z:-68.2,face:Gt-.3,pose:"idle"},{name:"under the yew",x:-32.6,z:-69.3,face:-.7,pose:"lean"},{name:"on the path",x:-20.6,z:-70.4,face:-Gt/2,pose:"listen"}]};function i1(e){return n1[e.id]??t1(e)}function o1(e,t,n){const i=Math.floor(t/4)+1,a=t%4*(Gt/2)+i*.6,o=n?1.1+i*.5:1.3+i*.8;let r=e.x+Math.sin(a)*o,s=e.z+Math.cos(a)*o;return n&&(r=Math.max(-3.4,Math.min(3.4,r)),s=Math.max(-1.2,Math.min(3.4,s))),{name:"nearby",x:r,z:s,face:Math.atan2(e.x-r,e.z-s),pose:t%2?"listen":"talk"}}function a1(e,t,n,i){const a=t?e1(e):i1(e),o=new Map,r=new Set,s=[...n].sort((l,c)=>+(i(c)===e.id)-+(i(l)===e.id)||l-c);for(const l of s){const c=i(l)===e.id;let u=a.findIndex((f,h)=>!r.has(h)&&(c?!0:!f.owner));if(u<0&&(u=a.findIndex((f,h)=>!r.has(h))),u>=0){r.add(u);const f=a[u];o.set(l,{...f,pose:f.pose==="work"&&!c?"idle":f.pose})}else o.set(l,o1(t?{x:0,z:.8}:a[a.length-1],o.size-a.length,t))}return o}const Ga={value:0},ei={fog:{value:new Ge(14136720)},light:1,tickers:[]},r1=(()=>{const e=new Ge(14136720);return e.r*.3+e.g*.59+e.b*.11})(),kn=[{x:0,w:6},{x:-7,w:3.4},{x:9,w:3.4},{x:36,w:3.4},{x:-42,w:2.6}],Yi=[-58,-3,44],qi=3.4,So=-42,bo=36,ft={x0:-11.5,x1:11,z0:-19,z1:11},Qi={x0:-40,x1:-30,water:-.95,bed:-1.8},Ai=-84,Ri=71.5,Eo=(e,t,n=0)=>e>ft.x0-n&&e<ft.x1+n&&t>ft.z0-n&&t<ft.z1+n,To=e=>e>Qi.x0-.6&&e<Qi.x1+.6;function s1(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#3e3a33",t.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){let a=-Math.floor(ne()*40);for(;a<512;){const o=40+Math.floor(ne()*22),r=105+ne()*55,s=ne()*14;t.fillStyle=`rgb(${r+s},${r+s*.4},${r-8})`,t.beginPath(),t.roundRect(a+3,i+3,o-5,27,7),t.fill(),t.fillStyle="rgba(255,244,220,.12)",t.fillRect(a+7,i+5,o-14,4),t.fillStyle="rgba(20,16,10,.18)",t.fillRect(a+6,i+24,o-12,3),a+=o}}for(let i=0;i<7e3;i++)t.fillStyle=ne()>.5?"#ffffff0c":"#1a140c12",t.fillRect(ne()*512,ne()*512,2,2);const n=new Si(e);return n.colorSpace=Vn,n.wrapS=n.wrapT=Mi,n.anisotropy=4,n}function g0(e){return e.onBeforeCompile=t=>{t.uniforms.wet=Ga,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float wet;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= mix(1., .64, wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .34, wet * .85);`)},e.customProgramCacheKey=()=>"wet-ground",e}function _0(e,t,n){const i=[],a=[],o=[],r=[];for(const[l,c,u,f]of e){const h=i.length/3;for(const[p,v]of[[l,c],[l,f],[u,f],[u,c]])i.push(p,t,v),a.push(p/n,-v/n),o.push(0,1,0);r.push(h,h+1,h+2,h,h+2,h+3)}const s=new sn;return s.setAttribute("position",new Pt(i,3)),s.setAttribute("normal",new Pt(o,3)),s.setAttribute("uv",new Pt(a,2)),s.setIndex(r),s}function ua(e,t,n,i,a){const o=g0(new on({map:i,color:a,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),r=new _t(_0(e,t,n),o);return r.receiveShadow=!0,r}const $n={vp:`
#include <fog_pars_vertex>
`,v:`
#include <fog_vertex>
`,fp:`
#include <fog_pars_fragment>
`,f:`
#include <fog_fragment>
`};function Is(e){const t={value:0},n={value:new Ge(14136720)},i={value:new Ge(Hh)};return{m:new rn({fog:!0,transparent:!!e.puddle,depthWrite:!e.puddle,polygonOffset:!!e.puddle,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...Ia.clone(ue.fog),time:t,sky:n,deep:i,wet:Ga,flow:{value:e.flow}},vertexShader:`varying vec3 wp,vp;varying vec2 vUv;${$n.vp}
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;vp=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;${$n.v}}`,fragmentShader:`varying vec3 wp,vp;varying vec2 vUv;uniform float time,wet,flow;uniform vec3 sky,deep;${$n.fp}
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
${$n.f}
#include <colorspace_fragment>
}`}),time:t,sky:n}}function Us(e,t,n){e.onBeforeRender=(i,a)=>{n()||(t.time.value=performance.now()/1e3),a.fog&&t.sky.value.copy(a.fog.color)}}function l1(e){const t=[{r:112,h0:9,amp:9,col:6055504,fade:.3,seed:1.3},{r:142,h0:17,amp:13,col:7043190,fade:.52,seed:4.1},{r:175,h0:26,amp:18,col:9082778,fade:.72,seed:7.7}],n=ei.fog,i=[],a=[],o=[],r=[],s=new Ge,l=(m,d,w,T,M)=>(i.push(m,d,w),a.push(M,T),o.push(s.r,s.g,s.b),i.length/3-1);for(const m of t){s.set(m.col);const d=160;let w=[];for(let T=0;T<=d;T++){const M=T/d*Math.PI*2,O=m.h0+m.amp*(.55*Math.sin(M*3+m.seed)+.3*Math.sin(M*7+m.seed*2.3)+.15*Math.sin(M*17+m.seed*5.1)),y=Math.max(3,O),B=Math.sin(M)*m.r,$=-5-Math.cos(M)*m.r,b=[l(B,-2,$,0,m.fade),l(B,y,$,(y+2)/(m.h0+m.amp+2),m.fade)];T&&r.push(w[0],w[1],b[1],w[0],b[1],b[0]),w=b}}s.set(5659720);const c=96;let u=[];for(let m=0;m<=c;m++){const d=m/c*Math.PI*2,w=Math.sin(d),T=-Math.cos(d),M=[l(w*88,-.35,-5+T*88,1,.3),l(w*114,-.35,-5+T*114,1,.8)];m&&r.push(u[0],M[0],M[1],u[0],M[1],u[1]),u=M}const f=new sn;f.setAttribute("position",new Pt(i,3)),f.setAttribute("uv",new Pt(a,2)),f.setAttribute("tint",new Pt(o,3)),f.setIndex(r);const h={value:1},p=new rn({side:Nt,uniforms:{fogc:n,light:h},vertexShader:"attribute vec3 tint;varying vec2 vUv;varying vec3 vTint;void main(){vUv=uv;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vTint;uniform vec3 fogc;uniform float light;
void main(){float fade=vUv.x;float f=fade+(1.-fade)*.85*(1.-smoothstep(.0,.6,vUv.y));
gl_FragColor=vec4(mix(vTint*light,fogc,f),1.);
#include <colorspace_fragment>
}`}),v=new _t(f,p);v.renderOrder=-1,v.frustumCulled=!1,ei.tickers.push(()=>h.value=Math.min(1.1,ei.light)),e.add(v);const x=new _t(new Qt(240,16),new rn({transparent:!0,depthWrite:!1,uniforms:{fogc:n},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform vec3 fogc;
void main(){float a=pow(1.-smoothstep(.05,1.,vUv.y),1.6)*.82*smoothstep(0.,.25,vUv.x)*smoothstep(1.,.75,vUv.x);
gl_FragColor=vec4(fogc*1.04,a);
#include <colorspace_fragment>
}`}));x.position.set(-3,6.5,-97),x.renderOrder=3,e.add(x)}function c1(e,t){const i=new Float32Array(1280),a=new Float32Array(320*3);for(let h=0;h<320;h++)i.set([ne(),ne(),ne(),.5+ne()],h*4);const o=new sn;o.setAttribute("position",new bn(a,3)),o.setAttribute("seed",new bn(i,4));const r={value:0},s={value:new ke},l={value:400},c={value:1},u=new rn({fog:!0,transparent:!0,depthWrite:!1,uniforms:{...Ia.clone(ue.fog),time:r,centre:s,scale:l,light:c},vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec3 centre;varying float vSpin;varying vec3 vCol;${$n.vp}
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
${$n.v}}`,fragmentShader:`uniform float light;varying float vSpin;varying vec3 vCol;${$n.fp}
void main(){vec2 q=gl_PointCoord-.5;float c=cos(vSpin),s=sin(vSpin);q=mat2(c,-s,s,c)*q;
q.x*=1.+.6*abs(sin(vSpin*.7));
if(length(q*vec2(1.,2.3))>.48)discard;
gl_FragColor=vec4(vCol*light,1.);
${$n.f}
#include <colorspace_fragment>
}`}),f=new e0(o,u);f.frustumCulled=!1,f.onBeforeRender=(h,p,v)=>{t()||(r.value=performance.now()/1e3),s.value.copy(v.position),l.value=h.domElement.height*.5,c.value=Math.min(1.05,ei.light)},e.add(f)}function f1(e,t,n,i,a){const o=qn.find(D=>D.id==="mill"),r=Dn("mill"),s=r.d/2+.2,l=r.d/2+2.6,c=[o.x+o.door*s,o.z-r.w/2-1.2,o.x+o.door*l,o.z-1.4],u=[[Qi.x0,-105,Qi.x1,105],[Math.min(c[0],c[2]),c[1],Math.max(c[0],c[2]),c[3]]],f=[...new Set([-92.5,92.5,...u.flatMap(D=>[D[0],D[2]])])].filter(D=>D>=-92.5&&D<=92.5).sort((D,R)=>D-R),h=[...new Set([-105,105,...u.flatMap(D=>[D[1],D[3]])])].filter(D=>D>=-105&&D<=105).sort((D,R)=>D-R),p=[];for(let D=0;D+1<f.length;D++)for(let R=0;R+1<h.length;R++){const P=(f[D]+f[D+1])/2,J=(h[R]+h[R+1])/2;u.some(([ce,le,Ie,at])=>P>ce&&P<Ie&&J>le&&J<at)||p.push([f[D],h[R],f[D+1],h[R+1]])}const v=n.clone();v.wrapS=v.wrapT=Mi;const x=new _t(_0(p,0,2.25),g0(new on({color:11117460,map:v,roughness:.8})));x.receiveShadow=!0,t.add(x);const m=1.6,d=[],w=[],T=[],M=(D,R)=>kn.some(P=>Math.abs(D-P.x)<P.w/2)&&R>Ai&&R<Ri,O=(D,R)=>Yi.some(P=>Math.abs(R-P)<qi/2)&&D>So-1.3&&D<bo+1.7;for(const D of kn)for(let R=Ai;R<Ri;R+=m){const P=R+m/2;Eo(D.x,P)||On(D.x,P)||d.push([D.x-D.w/2,R,D.x+D.w/2,Math.min(Ri,R+m)])}for(const D of Yi)for(let R=So;R<bo;R+=m){const P=R+m/2;To(P)||Eo(P,D)||On(P,D)||kn.some(J=>Math.abs(P-J.x)<J.w/2)||d.push([R,D-qi/2,R+m,D+qi/2])}for(let D=ft.x0;D<ft.x1;D+=1){const R=Math.min(ft.x1,D+1);for(let P=ft.z0;P<ft.z1;P+=1){const J=Math.min(ft.z1,P+1);On((D+R)/2,(P+J)/2)||w.push([D,P,R,J])}}for(let D=-64;D<64;D+=2)To(D+1)||(T.push([D,-88.75,D+2,-84.2]),Math.abs(D+1)>3&&T.push([D,72,D+2,74.7]));t.add(ua(d,.006,2,s1(),14209732)),t.add(ua(w,.007,6.4,c0(),14735560)),t.add(ua(T,.006,3,Wh(),13682864));const y=(D,R,P,J)=>{let ce=null;for(let le=D;le<=R;le+=.4){const Ie=le<R&&P(le);Ie&&ce===null&&(ce=le),!Ie&&ce!==null&&(le-ce>.8&&J(ce,le),ce=null)}},B=[],$=(D,R,P,J)=>{const ce=R-D,le=(D+R)/2,Ie=(at,A,dt,Be,Ne,Ee)=>J==="z"?e.box(P+at,Be,le,A,dt,ce,Ne,0,0,0,Ee):e.box(le,Be,P+at,ce,dt,A,Ne,0,0,0,Ee);Ie(0,.26,.012,.012,3420202,"plain"),Ie(-.19,.12,.02,.014,6971990,"stone"),Ie(.19,.12,.02,.014,6971990,"stone"),B.push(J==="z"?[P-.13,D,P+.13,R]:[D,P-.13,R,P+.13])},b=(D,R,P,J)=>{let ce=D;for(;ce<R-.3;){const le=Math.min(R-ce,.8+ne()*.6),Ie=.85+ne()*.25,at=new Ge(Zt).multiplyScalar(Ie).getHex(),A=ce+le/2;J==="z"?e.box(P,.055,A,.26,.11,le-.05,at,0,0,0,"stone"):e.box(A,.055,P,le-.05,.11,.26,at,0,0,0,"stone"),ce+=le}};for(const D of kn){const R=P=>J=>!Eo(P,J,.3)&&!On(P,J)&&!O(P,J);y(Ai,Ri,R(D.x),(P,J)=>$(P,J,D.x,"z"));for(const P of[-1,1]){const J=D.x+P*(D.w/2-.13);y(Ai,Ri,R(J),(ce,le)=>b(ce,le,J,"z"))}}for(const D of Yi){const R=P=>J=>!To(J)&&!Eo(J,P,.3)&&!On(J,P)&&!M(J,P);y(So,bo,R(D),(P,J)=>$(P,J,D,"x"));for(const P of[-1,1]){const J=D+P*(qi/2-.13);y(So,bo,R(J),(ce,le)=>b(ce,le,J,"x"))}}for(const D of[ft.z0,ft.z1])y(ft.x0,ft.x1,R=>!kn.some(P=>Math.abs(R-P.x)<P.w/2+.2)&&!On(R,D),(R,P)=>b(R,P,D,"x"));for(const D of[ft.x0,ft.x1])y(ft.z0,ft.z1,R=>!Yi.some(P=>Math.abs(R-P)<qi/2+.2)&&!On(D,R),(R,P)=>b(R,P,D,"z"));for(const D of kn)for(const R of[ft.z0-.5,ft.z1+.5])if(D.x>ft.x0&&D.x<ft.x1){e.box(D.x,.016,R,.7,.02,.5,2367773);for(let P=0;P<4;P++)e.box(D.x-.27+P*.18,.028,R,.05,.02,.48,4867648)}const S=[];let N=0,I=0;for(;I<64&&N++<4e3;){const D=ne()<.3,R=kn[Math.floor(ne()*kn.length)],P=D?ft.x0+ne()*(ft.x1-ft.x0):R.x+(ne()-.5)*(R.w-.8),J=D?ft.z0+ne()*(ft.z1-ft.z0):Ai+ne()*(Ri-Ai);if(On(P,J)||To(P))continue;const ce=.35+ne()*1.1,le=.3+ne()*.8,Ie=new zo(1,18);Ie.rotateX(-Math.PI/2),Ie.scale(ce,1,le),Ie.rotateY(ne()*Math.PI),Ie.translate(P,.031,J),S.push(Ie),I++}for(const[D,R,P,J]of B){const ce=new Qt(P-D,J-R);ce.rotateX(-Math.PI/2),ce.translate((D+P)/2,.024,(R+J)/2);const le=ce.getAttribute("uv"),Ie=P-D<J-R;for(let at=0;at<le.count;at++){const A=Ie?le.getX(at):le.getY(at);le.setXY(at,A,.5)}S.push(ce)}const W=Ds(S),V=Is({flow:.4,puddle:!0}),q=new _t(W,V.m);q.renderOrder=1,Us(q,V,a),t.add(q);let K=null;ei.tickers.push(()=>{const D=i();D!==K&&(Ga.value=D?1:0,K=D)});const{x0:Q,x1:z,water:ge,bed:he}=Qi,xe=Is({flow:1.1}),qe=new Qt(z-Q-.8,210),te=new Qt(Math.abs(c[2]-c[0])-.3,c[3]-c[1]-.3);qe.rotateX(-Math.PI/2),qe.translate((Q+z)/2,ge,0),te.rotateX(-Math.PI/2),te.translate((c[0]+c[2])/2,-.45,(c[1]+c[3])/2);const pe=new _t(Ds([qe,te]),xe.m);Us(pe,xe,a),t.add(pe),e.box((Q+z)/2,he,0,z-Q,.1,210,1977128);for(const[D,R]of[[Q+.2,1],[z-.2,-1]]){e.box(D,(he+.05)/2,0,.4,.05-he,210,Zt,0,0,0,"stone"),e.box(D+R*.21,ge+.12,0,.02,.3,210,3951154);for(let P=-104;P<104;){const J=1+ne()*.7,ce=new Ge(10786948).multiplyScalar(.85+ne()*.25).getHex();Yi.some(le=>Math.abs(P+J/2-le)<2.6)||e.box(D+R*.05,.07,P+J/2,.55,.14,J-.04,ce,0,0,0,"stone"),P+=J}}for(const[D,R]of[[-90,2.5],[76,2.6]]){e.box((Q+z)/2,(he-.2)/2+.05,D,z-Q,-he+.3,R,Zt,0,0,0,"stone");const P=new lo;P.moveTo(-3,0),P.lineTo(3,0),P.lineTo(3,.2),P.absarc(0,.2,3,0,Math.PI,!1),P.lineTo(-3,0);const J=new wa(P,10);J.scale(1,.25,1);for(const ce of[-1,1])e.add(J.clone(),(Q+z)/2,ge-.05,D+ce*(R/2+.02),922900,0,ce<0?Math.PI:0,0)}return l1(t),c1(t,a),d1}function d1(e,t){if(t?.fog){const n=t.fog.color;ei.fog.value.copy(n),ei.light=Math.max(.28,(n.r*.3+n.g*.59+n.b*.11)/r1)}for(const n of ei.tickers)n()}function Ds(e){const t=[],n=[],i=[],a=[];for(const r of e){const s=t.length/3,l=r.getAttribute("position"),c=r.getAttribute("normal"),u=r.getAttribute("uv");for(let h=0;h<l.count;h++)t.push(l.getX(h),l.getY(h),l.getZ(h)),n.push(c.getX(h),c.getY(h),c.getZ(h)),i.push(u.getX(h),u.getY(h));const f=r.getIndex();if(f)for(let h=0;h<f.count;h++)a.push(s+f.getX(h));else for(let h=0;h<l.count;h++)a.push(s+h)}const o=new sn;return o.setAttribute("position",new Pt(t,3)),o.setAttribute("normal",new Pt(n,3)),o.setAttribute("uv",new Pt(i,2)),o.setIndex(a),o}const Sn=(e,t,n,i,a,o,r,s,l,c,u,f,h,p,v)=>({t:e,az:t,el:n,sun:i,sunPower:a,haze:o,top:r,glow:s,fog:l,fogDensity:c,hemiSky:u,hemiGround:f,hemiPower:h,exposure:p,lamps:v}),wo=[Sn(0,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Sn(300,200,18,10466518,.38,2899020,1121322,3820124,2042936,.014,8032179,2764854,1.2,1.1,1),Sn(360,95,2,15902330,.75,13081222,5334911,15970442,9276044,.0125,10135480,4603190,.85,1.1,.5),Sn(480,120,14,16765600,1.7,14073504,8363958,16767406,12562072,.0095,16769988,7040870,1.45,1.12,0),Sn(720,182,30,16773334,2.45,14273973,8366019,16773592,13222061,.007,16773340,8093810,1.7,1.08,0),Sn(960,235,15,16767395,2.15,14467482,8823732,16766364,13152914,.008,16770237,7761758,1.55,1.12,0),Sn(1050,255,5,16756066,1.75,14921092,8229796,16756848,13082240,.0092,16765606,7167824,1.3,1.16,.25),Sn(1125,268,-2,15764058,.55,13142648,5004920,15899242,9403e3,.0115,13215648,4077622,.95,1.18,.75),Sn(1170,280,-9,9412552,.4,5597322,2505306,9074064,4082530,.013,8360890,2961720,1.2,1.15,1),Sn(1320,140,24,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),Sn(1440,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1)];function Pi(e,t,n){const i=(o,r)=>o>>r&255,a=o=>Math.round(i(e,o)+(i(t,o)-i(e,o))*n);return a(16)<<16|a(8)<<8|a(0)}const u1=(e,t,n)=>e+(t-e)*n;function h1(e,t,n){let i=(t-e+540)%360-180;return e+i*n}function p1(e,t){const n=(e%1440+1440)%1440;let i=0;for(;i<wo.length-2&&wo[i+1].t<=n;)i++;const a=wo[i],o=wo[i+1],r=(n-a.t)/(o.t-a.t),s=r*r*(3-2*r),l={t:n};for(const c of Object.keys(a))c!=="t"&&(c==="az"?l.az=h1(a.az,o.az,s):["sun","haze","top","glow","fog","hemiSky","hemiGround"].includes(c)?l[c]=Pi(a[c],o[c],s):l[c]=u1(a[c],o[c],s));return g1(l,t)}const Ns=9279388,m1=6253684;function g1(e,t){if(t==="rain"){const n=Math.max(0,Math.min(1,(e.el+4)/12));return{...e,sunPower:e.sunPower*.45,sun:Pi(e.sun,13161180,.35),haze:Pi(e.haze,Ns,.4*n),top:Pi(e.top,m1,.55*n),fog:Pi(e.fog,Ns,.45*n),fogDensity:e.fogDensity*1.45,hemiSky:Pi(e.hemiSky,12043209,.4),hemiPower:e.hemiPower*.82,exposure:e.exposure*.97}}return t==="dry"?{...e,el:e.el>0?e.el*.85:e.el,sunPower:e.sunPower*1.12,fogDensity:e.fogDensity*.85,exposure:e.exposure*1.02}:{...e,fogDensity:e.fogDensity*.95}}function _1(e){const t=Math.max(e.el,6)*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}function v1(e){const t=e.el*Math.PI/180,n=e.az*Math.PI/180;return[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)]}const Ls=e=>Math.atan2(Math.sin(e),Math.cos(e));class M1{constructor(t,n){this.host=t,this.state=n,Gh(),this.renderer=new Lh({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Vn,this.renderer.toneMapping=Zs,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pa,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,t.append(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-label","Veynholm"),is("roof"),is("stone"),this.floorTex=xo("/art/material-3.webp"),this.mats={plain:new on({vertexColors:!0,roughness:.91,side:Nt}),roof:new on({map:xo("/art/material-2.webp"),vertexColors:!0,roughness:.78}),ground:new on({vertexColors:!0,roughness:.85}),light:new on({vertexColors:!0,emissive:13799739,emissiveIntensity:.42})},this.mats.wood=new on({map:xo("/art/material-1.webp"),vertexColors:!0,roughness:.87}),this.mats.plaster=new on({map:xo("/art/material-0.webp"),vertexColors:!0,roughness:.96,side:Nt}),this.mats.foliage=new on({map:Bh(),vertexColors:!0,side:Nt,alphaTest:.39,roughness:.96}),this.scene.add(this.sky.g),this.pmrem=new Aa(this.renderer);const i=new _t(this.sky.g.geometry,this.sky.g.material);this.envScene.add(i),this.scene.background=new Ge(13675141),this.scene.fog=new $l(12823697,.0085),this.hemi=new Zl(16770758,7439488,1.75),this.scene.add(this.hemi,this.roomLamp);for(let s=0;s<4;s++){const l=new yr(16754768,0,12,1.7);this.lamps.push(l),this.scene.add(l)}this.sun=new Qs(16764816,2.25),this.sun.position.set(-75,47,-48),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-95,right:95,top:98,bottom:-99,near:.5,far:260}),this.sun.shadow.normalBias=.065,this.sun.shadow.bias=-15e-5,this.scene.add(this.sun,this.exterior,this.room),this.makeTown();const a=new xn(this.mats);a.box(0,-.12,0,3.8,.24,22,Zt),a.box(0,3.24,0,4,.34,22,At);for(const s of[-1,1]){a.box(s*1.95,1.56,0,.26,3.2,22,Zt),a.box(0,1.52,s*10.8,3.85,3.1,.2,Zt);for(let l=-9;l<10;l+=3)a.box(s*1.73,1.49,l,.24,3,.26,Y),a.beam([s*1.74,2.4,l],[s*.97,3.1,l],.18,Y),s===1&&a.box(0,3.05,l,3.55,.23,.26,At)}for(const s of[-1,1]){for(let l=0;l<4;l++)a.box(0,.1+l*.105,s*(8.7+l*.44),1.85,.2+l*.21,.48,Zt);a.box(0,1.35,s*10.62,1.78,2.55,.15,Y),Jt(a,-1.69,2.06,s*6.4)}Xt(a,1.2,2.45),Xt(a,1.15,3.52),this.tunnelRoom.add(a.done()),this.scene.add(this.tunnelRoom),this.tunnelRoom.visible=!1;const o=new Float32Array(360*6);for(let s=0;s<o.length;s+=6){let l=(ne()-.5)*38,c=ne()*19,u=(ne()-.5)*38;o.set([l,c,u,l-.045,c+.43,u],s)}const r=new sn;r.setAttribute("position",new bn(o,3)),this.rain=new Cr(r,new jl({color:15326930,transparent:!0,opacity:.26,depthWrite:!1})),this.scene.add(this.rain),this.actors=ta.map(s=>jp(s.id)),this.actors.forEach(s=>{const l=new _t(new Qt(1.05,1.1),new Po({map:s0(),transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.038,s.g.add(l),this.scene.add(s.g)}),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.renderer.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.disposing=!0}),this.renderer.domElement.addEventListener("webglcontextrestored",()=>{this.disposing=!1,this.draw(0)}),this.sync(!0),this.draw(0)}renderer;scene=new Pr;exterior=new dn;room=new dn;camera=new mi(64,1,.08,280);mats;floorTex;sky=Fh();cart=new dn;awning=new dn;dog=new dn;stool=new dn;boat=new dn;actors=[];speaking=-1;clock=0;talkUntil=0;actorPlace="";shadowDue=-1;closeup=null;closeLast=0;closeRunning=!1;wheel=new dn;rain;sun;hemi;lamps=[];roomLamp=new yr(16756838,0,11,1.7);townLanterns=[];roomLanterns=[];lastSun=new ke;pmrem=null;envScene=new Pr;envTarget=null;envKey="";ground=null;last="";lastResident="";state;frame=0;distance=0;move={x:0,z:0};keys=new Set;paused=!0;motion=!0;quality=1;sensitivity=1;onPlace=()=>{};onStep=()=>{};disposing=!1;indoor="";walkPhase=0;windowView=new _i(240,192);windowMaterial=new Po({map:this.windowView.texture});tunnelRoom=new dn;roomAssets=null;ro=null;resize(){const t=this.host.clientWidth||innerWidth,n=this.host.clientHeight||innerHeight;this.renderer.shadowMap.enabled=this.quality!==0,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality===0?.68:1.4)),this.renderer.setSize(t,n,!1),this.camera.far=this.quality===0?135:280,this.camera.aspect=t/n,this.camera.fov=t<n?Math.min(110,2*Math.atan(Math.tan(40*Math.PI/180)/(t/n))*180/Math.PI):64,this.camera.updateProjectionMatrix()}makeTown(){qh(this.mats);const t=new xn(this.mats,!0);this.exterior.add(t.group),Lp(t,this.exterior,this.floorTex),this.townLanterns=t.lanterns.slice(),this.scene.onBeforeRender=f1(t,this.exterior,this.floorTex,()=>this.state.weather==="rain",()=>!this.motion);const n=new xn(this.mats);n.box(0,.82,0,1.48,.21,2.6,At);for(const p of[-1,1])n.box(p*.78,1.18,0,.1,.7,2.6,9005643),n.cyl(p*.91,.59,.22,.57,.57,.14,At,15,Math.PI/2),n.cyl(p*1.01,.59,.22,.4,.4,.055,9337184,12,Math.PI/2),n.beam([p*.53,.72,-1],[p*.63,.9,-3],.13);Xt(n,0,.55,1),n.box(0,1.12,-.55,1,.42,.9,10718313),this.cart.add(n.done()),this.exterior.add(this.cart);const i=new xn(this.mats),a=na[0];i.box(0,(a.top+a.bottom)/2,0,3.8,a.top-a.bottom,.045,9926233);for(let p=0;p<7;p++)i.box(-1.72+p*.57,2.7,0,.58,.055,2.6,p%2?10706501:13085571,.17);i.beam([-1.9,0,-1.1],[-1.9,2.95,-1.1],.1),i.beam([1.9,0,-1.1],[1.9,2.95,-1.1],.1),this.awning.add(i.done()),this.awning.position.set(na[0].x,0,na[0].z),this.exterior.add(this.awning),t.box(1.4,.57,-7.2,3.8,.18,.7,Y);for(const p of[-1,1])t.box(1.4+p*1.4,.3,-7.2,.22,.6,.6,Y);t.cyl(3.9,.35,-6.8,.51,.39,.66,8477499,12);const o=new xn(this.mats);o.box(0,.7,0,.72,.15,.68,8675391);for(const p of[-1,1])for(const v of[-1,1])o.beam([p*.32,.02,v*.3],[p*.25,.69,v*.24],.1);this.stool.add(o.done()),this.stool.position.set(-11.8,0,21),this.exterior.add(this.stool);const r=new xn(this.mats);r.cyl(0,.1,0,.22,.13,.12,10583117,3),r.beam([0,.14,0],[0,.44,0],.022),this.boat.add(r.done()),this.exterior.add(this.boat);const s=new xn(this.mats),l=new zn(.28,1);l.scale(.69,.86,1.55),s.add(l,0,.44,0,8873035),s.add(new zn(.19,1),0,.68,.34,9990222);for(const p of[-1,1])for(const v of[-1,1])s.beam([p*.11,.05,v*.21],[p*.13,.43,v*.21],.08,7361339);s.beam([0,.46,-.36],[0,.7,-.58],.065,7361339),this.dog.add(s.done()),this.exterior.add(this.dog);const c=new xn(this.mats);for(const p of[-.54,.54])for(let v=0;v<20;v++){const x=v*Math.PI/10,m=(v+1)*Math.PI/10;c.beam([p,2.6*Math.cos(x),2.6*Math.sin(x)],[p,2.6*Math.cos(m),2.6*Math.sin(m)],.19),v%2===0&&c.beam([p,0,0],[p,2.6*Math.cos(x),2.6*Math.sin(x)],.13),p>0&&c.box(0,2.65*Math.cos(x),2.65*Math.sin(x),1.5,.42,.18,7361080,x)}this.wheel.add(c.done());const u=qn.find(p=>p.id==="mill"),f=tp(u);this.wheel.position.set(f.x,f.y,f.z);const h=Un(6.6,5.8,16767392,.42,"spokes",{angle:()=>this.wheel.rotation.x,spokes:20,sun:!0});h.position.set(u.x+u.door*(Dn("mill").d/2+.03),f.y+.4,f.z+.3),h.rotation.y=u.door*Math.PI/2,this.exterior.add(h),this.exterior.add(this.wheel),t.done()}makeRoom(t){this.roomAssets&&(this.room.remove(this.roomAssets),this.roomAssets.traverse(c=>{if(c instanceof _t){c.geometry.dispose();const u=c.material;!Object.values(this.mats).includes(u)&&u!==this.windowMaterial&&u.dispose()}}));const{k:n,win:i}=Fp(t,this.mats);this.roomLanterns=n.lanterns.map(([c,u,f])=>[c+t.x,u,f+t.z]);const a=new mi(67,1.25,.1,180);a.position.set(t.x,2.4,t.z-Dn(t.id).w/2-1.4),a.lookAt(t.x-.9,3.8,a.position.z-21);const o=this.renderer.getRenderTarget(),r=this.exterior.visible,s=this.sky.g.visible;this.room.visible=!1,this.exterior.visible=!0,this.sky.g.visible=!0,this.renderer.setRenderTarget(this.windowView),this.renderer.render(this.scene,a),this.renderer.setRenderTarget(o),this.exterior.visible=r,this.sky.g.visible=s,this.room.visible=!0;const l=new _t(new Qt(i.w,i.h),this.windowMaterial);l.position.set(i.x,i.y,i.z??-4.731),this.roomAssets=n.done(),this.roomAssets.add(l),this.room.add(this.roomAssets),this.room.position.set(t.x,0,t.z)}sync(t=!1){const n=this.state,i=n.flags.tunnel?"tunnel":n.inside?n.place:"outside";if(i!==this.last||t){if(n.inside&&!n.flags.tunnel){const o=qn.find(s=>s.id===n.place),r=hs(o);this.makeRoom(o),(Math.abs(n.x-o.x)>r.x||Math.abs(n.z-o.z)>r.z)&&(n.x=o.x,n.z=o.z+r.z-.6,n.yaw=0,n.pitch=0)}this.exterior.visible=!n.inside,this.sky.g.visible=!n.inside,this.room.visible=n.inside&&!n.flags.tunnel,this.tunnelRoom.visible=!!n.flags.tunnel,this.last=i,this.lastResident="",this.renderer.shadowMap.needsUpdate=!0}const a=i+"-"+Math.floor(n.time/2)+"-"+n.flags.fees+"-"+n.flags.leena;if(a!==this.lastResident){const o=t||this.actorPlace!==i;this.actorPlace=i,this.lastResident=a,this.placeActors(o)}}placeActors(t){const n=this.state,i=po(n),a=new Map;for(let o=0;o<ta.length;o++){const r=Ql(n,o),s=this.actors[o];if(s.g.visible=!n.flags.tunnel&&(n.inside?r===n.place:!0),!s.g.visible)continue;const l=!n.inside&&!!Ir(n,o);s.body.castShadow=s.far.castShadow=s.head.castShadow=!l,a.set(r,[...a.get(r)??[],o])}for(const[o,r]of a){const s=Ur(o),l=qn.find(f=>f.id===o),c=!n.inside&&o==="market"?r.filter(f=>[5,19,20].includes(f)):[],u=a1(l??{id:o,x:s.x,z:s.z},n.inside,r.filter(f=>!c.includes(f)),f=>ta[f].home);for(const[f,h]of u)this.actors[f].stand={x:n.inside?s.x+h.x:h.x,z:n.inside?s.z+h.z:h.z,y:0,face:h.face,pose:h.pose,seat:h.seat};for(const f of c){const h=this.actors[f];f===19&&i>=1047&&i<1095?h.stand=n.flags.room?{x:2.45,z:-7.05,y:0,face:-.2,pose:"sit",seat:.62}:{x:4.85,z:-5,y:0,face:-.2,pose:"sit",seat:.93}:f===19&&(h.stand={x:3.4,z:-2.6,y:0,face:-.6,pose:"work"}),f===20&&(h.stand={x:-6.3,z:-10.65,y:0,face:1.4,pose:"work"}),f===5&&(h.stand={x:4.5,z:-4.3,y:0,face:2.6,pose:"listen"})}}for(const o of this.actors){if(!o.g.visible||!o.stand)continue;const r=o.stand,s=Math.hypot(o.g.position.x-r.x,o.g.position.z-r.z)>12;(t||s)&&(o.g.position.set(r.x,r.y,r.z),o.yaw=r.face,o.headYaw=0,o.g.rotation.y=o.yaw,o.settle(this.drive(o,r.pose==="work"&&this.motion?"work":r.pose,0)))}this.renderer.shadowMap.needsUpdate=!0,this.shadowDue=this.clock+5}drive(t,n,i){return{mode:n,seat:t.stand?.seat,t:this.clock,dt:i,phase:t.phase,motion:this.motion,look:t.headYaw,lookUp:t.headPitch,speaking:!1}}setAimed(t,n){(typeof t=="number"?this.actors[t]:t)?.setAimed(n)}isSpeaking(t){return this.speaking===t||t===this.state.dialogue&&performance.now()/1e3<this.talkUntil}animateActor(t,n,i){if(!t.g.visible)return;const a=this.state,o=this.camera.position,r=a.inside?null:Ir(a,n),s=t.stand,l=t.g.position;let c=s?.pose??"idle",u=s?.face??t.yaw;if(r){const x=Math.hypot(r.x-l.x,r.z-l.z);x<2&&(t.phase+=x/1.35*Math.PI*2),l.set(r.x,0,r.z),u=r.yaw,c="walk"}else if(s){const x=s.x-l.x,m=s.z-l.z,d=Math.hypot(x,m);if(d>.04&&i>0){const w=Math.min(d,i*1.3);l.x+=x/d*w,l.z+=m/d*w,l.y=d<.5?s.y:0,t.phase+=w/1.35*Math.PI*2,u=Math.atan2(x,m),c="walk"}else l.y=s.y}{const x=l.x-o.x,m=l.z-o.z,d=Math.hypot(x,m);if(d<.85){const w=d>.01?.85/d:0;l.x=o.x+(w?x*w:.85),l.z=o.z+m*w}}const f=Math.hypot(o.x-l.x,o.z-l.z),h=f<4&&c!=="walk",p=this.isSpeaking(n);if(t.setLod(f>22),h){const x=Math.atan2(o.x-l.x,o.z-l.z);c!=="sit"&&(u=x,c=p?"talk":"listen");const m=Ls(x-t.yaw);t.headYaw+=(mo.clamp(m,-1.2,1.2)-t.headYaw)*(1-Math.exp(-i*14)),t.headPitch+=(mo.clamp((o.y-1.6*t.g.scale.y-l.y)/Math.max(f,.5),-.4,.4)-t.headPitch)*(1-Math.exp(-i*8))}else t.headYaw+=(0-t.headYaw)*(1-Math.exp(-i*4)),t.headPitch+=(0-t.headPitch)*(1-Math.exp(-i*4));t.yaw+=Ls(u-t.yaw)*(1-Math.exp(-i*(c==="walk"?10:5))),t.g.rotation.y=t.yaw,h&&(t.headYaw=mo.clamp(t.headYaw,-1.2,1.2));const v=this.drive(t,c,i);v.speaking=p,t.animate(v),t.faceTick(i,p,f<9)}look(t,n){this.paused||(this.state.yaw-=t*.004*this.sensitivity,this.state.pitch=mo.clamp(this.state.pitch-n*.003*this.sensitivity,-1.13,1.13))}allowed(t,n){if(this.state.flags.tunnel)return Math.abs(t)<1.52&&Math.abs(n)<10.3;if(this.state.inside){const i=Ur(this.state.place),a=hs(qn.find(o=>o.id===this.state.place));return Math.abs(t-i.x)<a.x&&Math.abs(n-i.z)<a.z}return!Bp(t,n)}draw(t){if(this.disposing)return;const n=this.state;this.sync();const i=n.time*.17,a=po(n),o=n.weather==="rain";this.sky.g.visible=!n.inside&&this.quality!==0,this.sky.g.position.set(n.x,0,n.z),this.sky.uniforms.time.value=n.time,this.cart.position.set(a>=1095?-11.6:4.9,0,a>=1095?39:-5),this.cart.rotation.y=a>=1095?.6:.18,this.awning.rotation.x=o&&a>=1059&&a<1095&&!n.flags.pole?.12:0,this.dog.position.set(a>=1059?4.8:-4,0,a>=1059?-6.5:5.4),this.dog.rotation.y=a>=1059?-.8:1,this.stool.rotation.z=Math.floor(n.time/1440)===0?-.08:0,this.boat.visible=Math.floor(n.time/1440)>0,this.boat.position.set(Math.floor(n.time/1440)>1?-34:-11.5,.04,Math.floor(n.time/1440)>1?18:21.3);let r=this.move.x+(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=this.move.z+(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0);if(!this.paused&&!n.chair&&(r||s)){const l=Math.max(1,Math.hypot(r,s)),c=t*2.05/l,u=(Math.cos(n.yaw)*r-Math.sin(n.yaw)*s)*c,f=(-Math.sin(n.yaw)*r-Math.cos(n.yaw)*s)*c;if(this.allowed(n.x+u,n.z)&&(n.x+=u),this.allowed(n.x,n.z+f)&&(n.z+=f),this.distance+=c,this.distance>.95&&(this.distance=0,this.onStep()),!n.inside){const h=this.nearest();h!==n.place&&(n.place=h,n.visited.includes(h)||n.visited.push(h),this.onPlace())}}this.camera.position.set(n.x,n.chair?1.12:1.68,n.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(n.pitch,n.yaw,0,"YXZ"),this.wheel.rotation.x=po(n)<1090?i*3.1:i*.65,this.rain.visible=!n.inside&&n.weather==="rain"&&this.quality!==0&&this.motion,this.rain.visible&&this.rain.position.set(n.x,4-n.time*15%8,n.z),this.closeup=null,this.clock+=t,this.shadowDue>0&&this.clock>this.shadowDue&&(this.shadowDue=-1,this.renderer.shadowMap.needsUpdate=!0),this.actors.forEach((l,c)=>this.animateActor(l,c,t)),this.applyLight(),this.renderer.render(this.scene,this.camera)}applyLight(){const t=this.state,n=po(t),i=p1(n,t.weather),a=_1(i),o=v1(i),r=this.scene.fog,s=this.scene.background,l=this.quality===0,c=this.mats.light;this.renderer.toneMappingExposure=i.exposure,this.sun.color.set(i.sun),this.sun.position.set(a[0]*110,a[1]*110,a[2]*110);const u=new ke(...a);u.dot(this.lastSun)<Math.cos(2*Math.PI/180)&&(this.lastSun.copy(u),this.renderer.shadowMap.needsUpdate=!0),c.emissiveIntensity=.42+1.6*i.lamps;const f=Math.max(0,Math.min(1,(i.el+3)/15));if(t.inside&&!t.flags.tunnel){this.sun.intensity=.25+.35*f*(t.weather==="rain"?.6:1),this.hemi.color.set(14205604),this.hemi.groundColor.set(2760985),this.hemi.intensity=.28+.3*f;const m=this.roomLanterns[0];this.roomLamp.intensity=l?0:9+5*(1-f),m&&this.roomLamp.position.set(m[0],m[1]+.05,m[2]),this.scene.environmentIntensity=.12,s.set(2761241),r.color.set(2761241),r.density=.02,this.renderer.toneMappingExposure=1.12;for(const d of this.lamps)d.intensity=0;return}if(this.roomLamp.intensity=0,this.scene.environmentIntensity=.55,t.flags.tunnel){this.scene.environmentIntensity=.05,this.sun.intensity=.05,this.hemi.intensity=.22;const m=new ke(-1.69,2.06,t.z>0?6.4:-6.4);this.lamps[0].position.copy(m),this.lamps[0].intensity=l?0:10;for(const d of this.lamps.slice(1))d.intensity=0;s.set(1446671),r.color.set(1446671),r.density=.05;return}this.sun.intensity=i.sunPower,this.hemi.color.set(i.hemiSky),this.hemi.groundColor.set(i.hemiGround),this.hemi.intensity=i.hemiPower,s.set(i.fog),r.color.set(i.fog),r.density=i.fogDensity;const h=this.sky.uniforms;h.haze.value.set(i.haze),h.zenith.value.set(i.top),h.light.value.set(i.glow),h.sunDir.value.set(...o);const p=(m,d)=>Math.exp(-(((n-m)/d)**2));if(h.band.value=Math.min(1,.95*p(1080,75)+.55*p(380,55)),h.cover.value=t.weather==="rain"?.95:t.weather==="wind"?.55:.2,h.night.value=Math.max(0,Math.min(1,(-i.el-4)/8)),this.updateEnvironment(n,t.weather),this.ground){const m=this.ground.material,d=t.weather==="rain";m.roughness=d?.36:.74,m.metalness=d?.12:0,m.color.set(d?9341570:12762544)}const x=!l&&i.lamps>.05?this.townLanterns.map(m=>({p:m,d:(m[0]-t.x)**2+(m[2]-t.z)**2})).sort((m,d)=>m.d-d.d).slice(0,4):[];this.lamps.forEach((m,d)=>{const w=x[d];m.intensity=w?26*i.lamps:0,w&&m.position.set(w.p[0],w.p[1]-.1,w.p[2])})}updateEnvironment(t,n){if(!this.pmrem||this.quality===0){this.scene.environment=null;return}const i=n+":"+Math.floor(t/6);if(i===this.envKey)return;this.envKey=i;const a=this.envTarget;this.envTarget=this.pmrem.fromScene(this.envScene,0,.1,400),this.scene.environment=this.envTarget.texture,a?.dispose()}sketch(){this.draw(0);const t=document.createElement("canvas");t.width=300,t.height=160;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(this.renderer.domElement,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data,o=new Float32Array(t.width*t.height);for(let r=0;r<o.length;r++)o[r]=.28*a[r*4]+.55*a[r*4+1]+.17*a[r*4+2];for(let r=0;r<t.height;r++)for(let s=0;s<t.width;s++){const l=r*t.width+s,c=Math.abs(o[l]-o[Math.max(0,l-1)])+Math.abs(o[l]-o[Math.max(0,l-t.width)]),u=Math.min(1,c/65+(o[l]<115&&(s+r)%6===0?.34:0));a[l*4]=229-136*u,a[l*4+1]=211-135*u,a[l*4+2]=170-115*u}return n.putImageData(i,0,0),t.toDataURL("image/webp",.68)}frameResident(t){this.sync();const n=this.actors[t];if(!n?.g.visible)return;const i=this.state,a=n.g.position,o=this.host.clientWidth<700,r=new mi(o?50:42,this.camera.aspect,.08,280);let s=i.x-a.x,l=i.z-a.z;const c=Math.hypot(s,l);c<.2?(s=Math.sin(n.yaw),l=Math.cos(n.yaw)):(s/=c,l/=c),n.yaw=Math.atan2(s,l),n.g.rotation.y=n.yaw,n.headYaw=0,n.headPitch=0,n.setLod(!1),n.face.sharpen(),this.talkUntil=performance.now()/1e3+2.6;const u=n.stand?.pose==="sit"?"sit":"talk";n.settle(this.drive(n,u,0)),n.g.updateMatrixWorld(!0);const f=n.bones[2].getWorldPosition(new ke);f.y+=.16*n.g.scale.y;const h=o?1.45:1.6;r.position.set(f.x+s*h+l*.16,f.y+.02,f.z+l*h-s*.16);const p=o?0:.45;r.lookAt(f.x-l*p,f.y-(o?.34:.12),f.z+s*p),r.updateProjectionMatrix(),this.closeup={id:t,cam:r},this.renderer.render(this.scene,r),this.closeRunning||(this.closeRunning=!0,this.closeLast=performance.now(),requestAnimationFrame(this.closeTick))}closeTick=t=>{const n=this.closeup;if(!n||this.disposing||!this.renderer.domElement.isConnected||!document.querySelector(".conversation")){this.closeRunning=!1;return}const i=(t-this.closeLast)/1e3;if(i>=1/24){this.closeLast=t;const a=this.actors[n.id],o=this.isSpeaking(n.id),r=a.stand?.pose==="sit"?"sit":o?"talk":"listen";this.clock+=Math.min(i,.1);const s=this.drive(a,r,Math.min(i,.1));s.speaking=o;const l=a.faceTick(Math.min(i,.1),o,!0);(this.motion||l||o)&&(a.animate(s),this.renderer.render(this.scene,n.cam))}requestAnimationFrame(this.closeTick)};dispose(){this.disposing=!0,this.ro?.disconnect(),this.windowView.dispose(),this.windowMaterial.dispose();const t=new Set,n=new Set,i=new Set;this.scene.traverse(a=>{if(a instanceof _t||a instanceof Cr){t.add(a.geometry);for(const o of Array.isArray(a.material)?a.material:[a.material]){n.add(o);for(const r of Object.values(o))r instanceof js&&i.add(r)}}});for(const a of t)a.dispose();for(const a of n)a.dispose();for(const a of i)a.dispose();this.sun.shadow.map?.dispose(),this.envTarget?.dispose(),this.pmrem?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}nearest(){let t="market",n=1/0;for(const i of Js){const a=Ta(i,1),o=Math.hypot(this.state.x-a.x,this.state.z-a.z);o<n&&(n=o,t=i.id)}return t}doorRange(){const t=qn.find(i=>i.id===this.state.place);if(!t)return!1;const n=Ta(t,1.2);return Math.hypot(this.state.x-n.x,this.state.z-n.z)<4.6}}export{M1 as World};
