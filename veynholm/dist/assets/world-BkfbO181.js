import{c as Ta,N as Nt,S as xn,C as Ve,F as Zr,V as Ne,R as Aa,a as mt,w as si,M as sn,W as Ui,b as qt,d as ot,L as pn,H as Hn,U as $t,D as Mt,B as xt,e as gn,f as Vn,p as ba,g as vn,h as cn,i as at,O as Ra,P as on,j as In,k as Rt,E as Ca,l as _t,A as wa,m as Kn,n as It,o as Nn,q as Si,r as En,s as Sn,t as Qr,u as Pa,v as Bt,x as Yt,y as zn,z as Qt,G as Kt,I as rn,J as en,K as On,Q as La,T as Ua,X as dn,Y as Da,Z as ya,_ as Ia,$ as Na,a0 as Oa,a1 as Fa,a2 as Ba,a3 as Ga,a4 as Ha,a5 as Va,a6 as za,a7 as Wa,a8 as ka,a9 as Xa,aa as Ya,ab as Ka,ac as qa,ad as Wn,ae as qn,af as bn,ag as $a,ah as _n,ai as Za,aj as Qa,ak as Ja,al as ja,am as Jr,an as eo,ao as to,ap as no,aq as io,ar as He,as as ro,at as ao,au as oo,av as Mi,aw as Dt,ax as Fn,ay as jr,az as ea,aA as ta,aB as Zt,aC as so,aD as co,aE as lo,aF as fo,aG as na,aH as Xt,aI as uo,aJ as po,aK as ho,aL as ia,aM as mo,aN as ra,aO as aa,aP as $n,aQ as Zn,aR as Qn,aS as Jn,aT as $e,aU as Di,aV as yi,aW as Ii,aX as Ni,aY as Oi,aZ as Fi,a_ as Bi,a$ as Gi,b0 as Hi,b1 as Vi,b2 as zi,b3 as Wi,b4 as ki,b5 as Xi,b6 as Yi,b7 as Ki,b8 as qi,b9 as $i,ba as Zi,bb as Qi,bc as Ji,bd as ji,be as er,bf as tr,bg as nr,bh as ir,bi as rr,bj as ar,bk as ci,bl as li,bm as fi,bn as di,bo as ui,bp as pi,bq as hi,br as _o,bs as or,bt as go,bu as Ln,bv as vo,bw as sr,bx as cr,by as lr,bz as mi,bA as _i,bB as Eo,bC as oa,bD as So,bE as Mo,bF as xo,bG as sa,bH as fr,bI as xi,bJ as dr,bK as ca,bL as To,bM as Ao,bN as bo,bO as ur,bP as ht,bQ as Ro,bR as Co,bS as wo,bT as Po,bU as Lo,bV as la,bW as Uo,bX as Do,bY as yo,bZ as Io,b_ as No,b$ as fa,c0 as Oo,c1 as Fo,c2 as Bo,c3 as Go,c4 as Ho,c5 as Vo,c6 as zo,c7 as Ti,c8 as Bn,c9 as Ot,ca as Ct,cb as Et,cc as pr,cd as tn,ce as Lt,cf as Gn,cg as Wo,ch as ko,ci as Xo,cj as Yo,ck as Ko,cl as hr,cm as qo,cn as mr,co as $o,cp as jn,cq as _r,cr as ei,cs as gr,ct as vr,cu as un,cv as Zo,cw as Qo,cx as Jo}from"./index-BzInpPVY.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function da(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function jo(e){const n=new WeakMap;function t(s,f){const m=s.array,E=s.usage,h=m.byteLength,p=e.createBuffer();e.bindBuffer(f,p),e.bufferData(f,m,E),s.onUploadCallback();let _;if(m instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)_=e.HALF_FLOAT;else if(m instanceof Uint16Array)s.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)_=e.SHORT;else if(m instanceof Uint32Array)_=e.UNSIGNED_INT;else if(m instanceof Int32Array)_=e.INT;else if(m instanceof Int8Array)_=e.BYTE;else if(m instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:p,type:_,bytesPerElement:m.BYTES_PER_ELEMENT,version:s.version,size:h}}function i(s,f,m){const E=f.array,h=f.updateRanges;if(e.bindBuffer(m,s),h.length===0)e.bufferSubData(m,0,E);else{h.sort((_,A)=>_.start-A.start);let p=0;for(let _=1;_<h.length;_++){const A=h[p],P=h[_];P.start<=A.start+A.count+1?A.count=Math.max(A.count,P.start+P.count-A.start):(++p,h[p]=P)}h.length=p+1;for(let _=0,A=h.length;_<A;_++){const P=h[_];e.bufferSubData(m,P.start*E.BYTES_PER_ELEMENT,E,P.start,P.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const f=n.get(s);f&&(e.deleteBuffer(f.buffer),n.delete(s))}function o(s,f){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const E=n.get(s);(!E||E.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const m=n.get(s);if(m===void 0)n.set(s,t(s,f));else if(m.version<s.version){if(m.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,s,f),m.version=s.version}}return{get:a,remove:r,update:o}}var es=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ts=`#ifdef USE_ALPHAHASH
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
#endif`,ns=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,is=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,as=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,os=`#ifdef USE_AOMAP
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
#endif`,ss=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cs=`#ifdef USE_BATCHING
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
#endif`,ls=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ds=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,us=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ps=`#ifdef USE_IRIDESCENCE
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
#endif`,hs=`#ifdef USE_BUMPMAP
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
#endif`,ms=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_s=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Es=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ss=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ms=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xs=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ts=`#define PI 3.141592653589793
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
} // validated`,As=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bs=`vec3 transformedNormal = objectNormal;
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
#endif`,Rs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ws=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ps=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ls="gl_FragColor = linearToOutputTexel( gl_FragColor );",Us=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ds=`#ifdef USE_ENVMAP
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
#endif`,ys=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Is=`#ifdef USE_ENVMAP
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
#endif`,Ns=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Os=`#ifdef USE_ENVMAP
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
#endif`,Fs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vs=`#ifdef USE_GRADIENTMAP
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
}`,zs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ws=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ks=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xs=`uniform bool receiveShadow;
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
#endif`,Ys=`#ifdef USE_ENVMAP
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
#endif`,Ks=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$s=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qs=`PhysicalMaterial material;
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
#endif`,Js=`struct PhysicalMaterial {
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
}`,js=`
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
#endif`,ec=`#if defined( RE_IndirectDiffuse )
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
#endif`,tc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ic=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ac=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lc=`#if defined( USE_POINTS_UV )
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
#endif`,fc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mc=`#ifdef USE_MORPHTARGETS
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
#endif`,_c=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xc=`#ifdef USE_NORMALMAP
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
#endif`,Tc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ac=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ic=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bc=`float getShadowMask() {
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
}`,Gc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hc=`#ifdef USE_SKINNING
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
#endif`,Vc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zc=`#ifdef USE_SKINNING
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
#endif`,Wc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kc=`#ifdef USE_TRANSMISSION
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
#endif`,qc=`#ifdef USE_TRANSMISSION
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
#endif`,$c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,el=`uniform sampler2D t2D;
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
}`,tl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,il=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,al=`#include <common>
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
}`,ol=`#if DEPTH_PACKING == 3200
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
}`,sl=`#define DISTANCE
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
}`,cl=`#define DISTANCE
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
}`,ll=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dl=`uniform float scale;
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
}`,ul=`uniform vec3 diffuse;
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
}`,pl=`#include <common>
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
}`,hl=`uniform vec3 diffuse;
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
}`,ml=`#define LAMBERT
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
}`,_l=`#define LAMBERT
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
}`,gl=`#define MATCAP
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
}`,vl=`#define MATCAP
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
}`,El=`#define NORMAL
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
}`,Sl=`#define NORMAL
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
}`,Ml=`#define PHONG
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
}`,xl=`#define PHONG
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
}`,Tl=`#define STANDARD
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
}`,Al=`#define STANDARD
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
}`,bl=`#define TOON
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
}`,Rl=`#define TOON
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
}`,Cl=`uniform float size;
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
}`,wl=`uniform vec3 diffuse;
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
}`,Pl=`#include <common>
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
}`,Ll=`uniform vec3 color;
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
}`,Ul=`uniform float rotation;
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
}`,Dl=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:es,alphahash_pars_fragment:ts,alphamap_fragment:ns,alphamap_pars_fragment:is,alphatest_fragment:rs,alphatest_pars_fragment:as,aomap_fragment:os,aomap_pars_fragment:ss,batching_pars_vertex:cs,batching_vertex:ls,begin_vertex:fs,beginnormal_vertex:ds,bsdfs:us,iridescence_fragment:ps,bumpmap_pars_fragment:hs,clipping_planes_fragment:ms,clipping_planes_pars_fragment:_s,clipping_planes_pars_vertex:gs,clipping_planes_vertex:vs,color_fragment:Es,color_pars_fragment:Ss,color_pars_vertex:Ms,color_vertex:xs,common:Ts,cube_uv_reflection_fragment:As,defaultnormal_vertex:bs,displacementmap_pars_vertex:Rs,displacementmap_vertex:Cs,emissivemap_fragment:ws,emissivemap_pars_fragment:Ps,colorspace_fragment:Ls,colorspace_pars_fragment:Us,envmap_fragment:Ds,envmap_common_pars_fragment:ys,envmap_pars_fragment:Is,envmap_pars_vertex:Ns,envmap_physical_pars_fragment:Ys,envmap_vertex:Os,fog_vertex:Fs,fog_pars_vertex:Bs,fog_fragment:Gs,fog_pars_fragment:Hs,gradientmap_pars_fragment:Vs,lightmap_pars_fragment:zs,lights_lambert_fragment:Ws,lights_lambert_pars_fragment:ks,lights_pars_begin:Xs,lights_toon_fragment:Ks,lights_toon_pars_fragment:qs,lights_phong_fragment:$s,lights_phong_pars_fragment:Zs,lights_physical_fragment:Qs,lights_physical_pars_fragment:Js,lights_fragment_begin:js,lights_fragment_maps:ec,lights_fragment_end:tc,logdepthbuf_fragment:nc,logdepthbuf_pars_fragment:ic,logdepthbuf_pars_vertex:rc,logdepthbuf_vertex:ac,map_fragment:oc,map_pars_fragment:sc,map_particle_fragment:cc,map_particle_pars_fragment:lc,metalnessmap_fragment:fc,metalnessmap_pars_fragment:dc,morphinstance_vertex:uc,morphcolor_vertex:pc,morphnormal_vertex:hc,morphtarget_pars_vertex:mc,morphtarget_vertex:_c,normal_fragment_begin:gc,normal_fragment_maps:vc,normal_pars_fragment:Ec,normal_pars_vertex:Sc,normal_vertex:Mc,normalmap_pars_fragment:xc,clearcoat_normal_fragment_begin:Tc,clearcoat_normal_fragment_maps:Ac,clearcoat_pars_fragment:bc,iridescence_pars_fragment:Rc,opaque_fragment:Cc,packing:wc,premultiplied_alpha_fragment:Pc,project_vertex:Lc,dithering_fragment:Uc,dithering_pars_fragment:Dc,roughnessmap_fragment:yc,roughnessmap_pars_fragment:Ic,shadowmap_pars_fragment:Nc,shadowmap_pars_vertex:Oc,shadowmap_vertex:Fc,shadowmask_pars_fragment:Bc,skinbase_vertex:Gc,skinning_pars_vertex:Hc,skinning_vertex:Vc,skinnormal_vertex:zc,specularmap_fragment:Wc,specularmap_pars_fragment:kc,tonemapping_fragment:Xc,tonemapping_pars_fragment:Yc,transmission_fragment:Kc,transmission_pars_fragment:qc,uv_pars_fragment:$c,uv_pars_vertex:Zc,uv_vertex:Qc,worldpos_vertex:Jc,background_vert:jc,background_frag:el,backgroundCube_vert:tl,backgroundCube_frag:nl,cube_vert:il,cube_frag:rl,depth_vert:al,depth_frag:ol,distanceRGBA_vert:sl,distanceRGBA_frag:cl,equirect_vert:ll,equirect_frag:fl,linedashed_vert:dl,linedashed_frag:ul,meshbasic_vert:pl,meshbasic_frag:hl,meshlambert_vert:ml,meshlambert_frag:_l,meshmatcap_vert:gl,meshmatcap_frag:vl,meshnormal_vert:El,meshnormal_frag:Sl,meshphong_vert:Ml,meshphong_frag:xl,meshphysical_vert:Tl,meshphysical_frag:Al,meshtoon_vert:bl,meshtoon_frag:Rl,points_vert:Cl,points_frag:wl,shadow_vert:Pl,shadow_frag:Ll,sprite_vert:Ul,sprite_frag:Dl},ie={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Pt={basic:{uniforms:ht([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:ht([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:ht([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:ht([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:ht([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:ht([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:ht([ie.points,ie.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:ht([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:ht([ie.common,ie.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:ht([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:ht([ie.sprite,ie.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:ht([ie.common,ie.displacementmap,{referencePosition:{value:new Ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:ht([ie.lights,ie.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Pt.physical={uniforms:ht([Pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Rn={r:0,b:0,g:0},Vt=new xi,yl=new sn;function Il(e,n,t,i,a,r,o){const s=new Ve(0);let f=r===!0?0:1,m,E,h=null,p=0,_=null;function A(C){let x=C.isScene===!0?C.background:null;return x&&x.isTexture&&(x=(C.backgroundBlurriness>0?t:n).get(x)),x}function P(C){let x=!1;const O=A(C);O===null?c(s,f):O&&O.isColor&&(c(O,1),x=!0);const L=e.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(C,x){const O=A(x);O&&(O.isCubeTexture||O.mapping===zn)?(E===void 0&&(E=new at(new Rt(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:fr(Pt.backgroundCube.uniforms),vertexShader:Pt.backgroundCube.vertexShader,fragmentShader:Pt.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(L,N,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(E)),Vt.copy(x.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),E.material.uniforms.envMap.value=O,E.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,E.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(yl.makeRotationFromEuler(Vt)),E.material.toneMapped=ot.getTransfer(O.colorSpace)!==$e,(h!==O||p!==O.version||_!==e.toneMapping)&&(E.material.needsUpdate=!0,h=O,p=O.version,_=e.toneMapping),E.layers.enableAll(),C.unshift(E,E.geometry,E.material,0,0,null)):O&&O.isTexture&&(m===void 0&&(m=new at(new Zt(2,2),new Bt({name:"BackgroundMaterial",uniforms:fr(Pt.background.uniforms),vertexShader:Pt.background.vertexShader,fragmentShader:Pt.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=O,m.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,m.material.toneMapped=ot.getTransfer(O.colorSpace)!==$e,O.matrixAutoUpdate===!0&&O.updateMatrix(),m.material.uniforms.uvTransform.value.copy(O.matrix),(h!==O||p!==O.version||_!==e.toneMapping)&&(m.material.needsUpdate=!0,h=O,p=O.version,_=e.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function c(C,x){C.getRGB(Rn,sa(e)),i.buffers.color.setClear(Rn.r,Rn.g,Rn.b,x,o)}function U(){E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return s},setClearColor:function(C,x=1){s.set(C),f=x,c(s,f)},getClearAlpha:function(){return f},setClearAlpha:function(C){f=C,c(s,f)},render:P,addToRenderList:d,dispose:U}}function Nl(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null);let r=a,o=!1;function s(g,w,B,X,Y){let $=!1;const k=h(X,B,w);r!==k&&(r=k,m(r.object)),$=_(g,X,B,Y),$&&A(g,X,B,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(g,w,B,X),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function f(){return e.createVertexArray()}function m(g){return e.bindVertexArray(g)}function E(g){return e.deleteVertexArray(g)}function h(g,w,B){const X=B.wireframe===!0;let Y=i[g.id];Y===void 0&&(Y={},i[g.id]=Y);let $=Y[w.id];$===void 0&&($={},Y[w.id]=$);let k=$[X];return k===void 0&&(k=p(f()),$[X]=k),k}function p(g){const w=[],B=[],X=[];for(let Y=0;Y<t;Y++)w[Y]=0,B[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:B,attributeDivisors:X,object:g,attributes:{},index:null}}function _(g,w,B,X){const Y=r.attributes,$=w.attributes;let k=0;const ne=B.getAttributes();for(const H in ne)if(ne[H].location>=0){const xe=Y[H];let Ue=$[H];if(Ue===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(Ue=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(Ue=g.instanceColor)),xe===void 0||xe.attribute!==Ue||Ue&&xe.data!==Ue.data)return!0;k++}return r.attributesNum!==k||r.index!==X}function A(g,w,B,X){const Y={},$=w.attributes;let k=0;const ne=B.getAttributes();for(const H in ne)if(ne[H].location>=0){let xe=$[H];xe===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(xe=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(xe=g.instanceColor));const Ue={};Ue.attribute=xe,xe&&xe.data&&(Ue.data=xe.data),Y[H]=Ue,k++}r.attributes=Y,r.attributesNum=k,r.index=X}function P(){const g=r.newAttributes;for(let w=0,B=g.length;w<B;w++)g[w]=0}function d(g){c(g,0)}function c(g,w){const B=r.newAttributes,X=r.enabledAttributes,Y=r.attributeDivisors;B[g]=1,X[g]===0&&(e.enableVertexAttribArray(g),X[g]=1),Y[g]!==w&&(e.vertexAttribDivisor(g,w),Y[g]=w)}function U(){const g=r.newAttributes,w=r.enabledAttributes;for(let B=0,X=w.length;B<X;B++)w[B]!==g[B]&&(e.disableVertexAttribArray(B),w[B]=0)}function C(g,w,B,X,Y,$,k){k===!0?e.vertexAttribIPointer(g,w,B,Y,$):e.vertexAttribPointer(g,w,B,X,Y,$)}function x(g,w,B,X){P();const Y=X.attributes,$=B.getAttributes(),k=w.defaultAttributeValues;for(const ne in $){const H=$[ne];if(H.location>=0){let ge=Y[ne];if(ge===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(ge=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(ge=g.instanceColor)),ge!==void 0){const xe=ge.normalized,Ue=ge.itemSize,ze=n.get(ge);if(ze===void 0)continue;const nt=ze.buffer,et=ze.type,Xe=ze.bytesPerElement,V=et===e.INT||et===e.UNSIGNED_INT||ge.gpuType===na;if(ge.isInterleavedBufferAttribute){const q=ge.data,le=q.stride,Ce=ge.offset;if(q.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)c(H.location+Ee,q.meshPerAttribute);g.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)d(H.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,nt);for(let Ee=0;Ee<H.locationSize;Ee++)C(H.location+Ee,Ue/H.locationSize,et,xe,le*Xe,(Ce+Ue/H.locationSize*Ee)*Xe,V)}else{if(ge.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)c(H.location+q,ge.meshPerAttribute);g.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let q=0;q<H.locationSize;q++)d(H.location+q);e.bindBuffer(e.ARRAY_BUFFER,nt);for(let q=0;q<H.locationSize;q++)C(H.location+q,Ue/H.locationSize,et,xe,Ue*Xe,Ue/H.locationSize*q*Xe,V)}}else if(k!==void 0){const xe=k[ne];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(H.location,xe);break;case 3:e.vertexAttrib3fv(H.location,xe);break;case 4:e.vertexAttrib4fv(H.location,xe);break;default:e.vertexAttrib1fv(H.location,xe)}}}}U()}function O(){W();for(const g in i){const w=i[g];for(const B in w){const X=w[B];for(const Y in X)E(X[Y].object),delete X[Y];delete w[B]}delete i[g]}}function L(g){if(i[g.id]===void 0)return;const w=i[g.id];for(const B in w){const X=w[B];for(const Y in X)E(X[Y].object),delete X[Y];delete w[B]}delete i[g.id]}function N(g){for(const w in i){const B=i[w];if(B[g.id]===void 0)continue;const X=B[g.id];for(const Y in X)E(X[Y].object),delete X[Y];delete B[g.id]}}function W(){S(),o=!0,r!==a&&(r=a,m(r.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:W,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:N,initAttributes:P,enableAttribute:d,disableUnusedAttributes:U}}function Ol(e,n,t){let i;function a(m){i=m}function r(m,E){e.drawArrays(i,m,E),t.update(E,i,1)}function o(m,E,h){h!==0&&(e.drawArraysInstanced(i,m,E,h),t.update(E,i,h))}function s(m,E,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,E,0,h);let _=0;for(let A=0;A<h;A++)_+=E[A];t.update(_,i,1)}function f(m,E,h,p){if(h===0)return;const _=n.get("WEBGL_multi_draw");if(_===null)for(let A=0;A<m.length;A++)o(m[A],E[A],p[A]);else{_.multiDrawArraysInstancedWEBGL(i,m,0,E,0,p,0,h);let A=0;for(let P=0;P<h;P++)A+=E[P]*p[P];t.update(A,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=f}function Fl(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(N){return!(N!==It&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(N){const W=N===Hn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==$t&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Xt&&!W)}function f(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const E=f(m);E!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",E,"instead."),m=E);const h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),U=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=A>0,L=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:s,precision:m,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:A,maxTextureSize:P,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:U,maxVaryings:C,maxFragmentUniforms:x,vertexTextures:O,maxSamples:L}}function Bl(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new io,s=new He,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const _=h.length!==0||p||i!==0||a;return a=p,i=h.length,_},this.beginShadows=function(){r=!0,E(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=E(h,p,0)},this.setState=function(h,p,_){const A=h.clippingPlanes,P=h.clipIntersection,d=h.clipShadows,c=e.get(h);if(!a||A===null||A.length===0||r&&!d)r?E(null):m();else{const U=r?0:i,C=U*4;let x=c.clippingState||null;f.value=x,x=E(A,p,C,_);for(let O=0;O!==C;++O)x[O]=t[O];c.clippingState=x,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=U}};function m(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function E(h,p,_,A){const P=h!==null?h.length:0;let d=null;if(P!==0){if(d=f.value,A!==!0||d===null){const c=_+P*4,U=p.matrixWorldInverse;s.getNormalMatrix(U),(d===null||d.length<c)&&(d=new Float32Array(c));for(let C=0,x=_;C!==P;++C,x+=4)o.copy(h[C]).applyMatrix4(U,s),o.normal.toArray(d,x),d[x+3]=o.constant}f.value=d,f.needsUpdate=!0}return n.numPlanes=P,n.numIntersection=0,d}}function Gl(e){let n=new WeakMap;function t(o,s){return s===mi?o.mapping=vn:s===_i&&(o.mapping=cn),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===mi||s===_i)if(n.has(o)){const f=n.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const m=new Eo(f.height);return m.fromEquirectangularTexture(e,o),n.set(o,m),o.addEventListener("dispose",a),t(m.texture,o.mapping)}else return null}}return o}function a(o){const s=o.target;s.removeEventListener("dispose",a);const f=n.get(s);f!==void 0&&(n.delete(s),f.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const an=4,Er=[.125,.215,.35,.446,.526,.582],kt=20,ti=new Ra,Sr=new Ve;let ni=null,ii=0,ri=0,ai=!1;const Wt=(1+Math.sqrt(5))/2,jt=1/Wt,Mr=[new Ne(-Wt,jt,0),new Ne(Wt,jt,0),new Ne(-jt,0,Wt),new Ne(jt,0,Wt),new Ne(0,Wt,-jt),new Ne(0,Wt,jt),new Ne(-1,1,-1),new Ne(1,1,-1),new Ne(-1,1,1),new Ne(1,1,1)],Hl=new Ne;class gi{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:s=Hl}=r;ni=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ri=this._renderer.getActiveMipmapLevel(),ai=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,i,a,f,s),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ar(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(ni,ii,ri),this._renderer.xr.enabled=ai,n.scissorTest=!1,Cn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===vn||n.mapping===cn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),ni=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ri=this._renderer.getActiveMipmapLevel(),ai=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Hn,format:It,colorSpace:Vn,depthBuffer:!1},a=xr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xr(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vl(r)),this._blurMaterial=zl(r,n,t)}return a}_compileMaterial(n){const t=new at(this._lodPlanes[0],n);this._renderer.compile(t,ti)}_sceneToCubeUV(n,t,i,a,r){const f=new on(90,1,t,i),m=[1,-1,1,1,1,1],E=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,_=h.toneMapping;h.getClearColor(Sr),h.toneMapping=Nt,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(a),h.clearDepth(),h.setRenderTarget(null));const P=new In({name:"PMREM.Background",side:xt,depthWrite:!1,depthTest:!1}),d=new at(new Rt,P);let c=!1;const U=n.background;U?U.isColor&&(P.color.copy(U),n.background=null,c=!0):(P.color.copy(Sr),c=!0);for(let C=0;C<6;C++){const x=C%3;x===0?(f.up.set(0,m[C],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+E[C],r.y,r.z)):x===1?(f.up.set(0,0,m[C]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+E[C],r.z)):(f.up.set(0,m[C],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+E[C]));const O=this._cubeSize;Cn(a,x*O,C>2?O:0,O,O),h.setRenderTarget(a),c&&h.render(d,f),h.render(n,f)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=_,h.autoClear=p,n.background=U}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===vn||n.mapping===cn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ar()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tr());const r=a?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const f=this._cubeSize;Cn(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,ti)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Mr[(a-r-1)%Mr.length];this._blur(n,r-1,r,o,s)}t.autoClear=i}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,s){const f=this._renderer,m=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const E=3,h=new at(this._lodPlanes[a],m),p=m.uniforms,_=this._sizeLods[i]-1,A=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*kt-1),P=r/A,d=isFinite(r)?1+Math.floor(E*P):kt;d>kt&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${kt}`);const c=[];let U=0;for(let N=0;N<kt;++N){const W=N/P,S=Math.exp(-W*W/2);c.push(S),N===0?U+=S:N<d&&(U+=2*S)}for(let N=0;N<c.length;N++)c[N]=c[N]/U;p.envMap.value=n.texture,p.samples.value=d,p.weights.value=c,p.latitudinal.value=o==="latitudinal",s&&(p.poleAxis.value=s);const{_lodMax:C}=this;p.dTheta.value=A,p.mipInt.value=C-i;const x=this._sizeLods[a],O=3*x*(a>C-an?a-C+an:0),L=4*(this._cubeSize-x);Cn(t,O,L,3*x,2*x),f.setRenderTarget(t),f.render(h,ti)}}function Vl(e){const n=[],t=[],i=[];let a=e;const r=e-an+1+Er.length;for(let o=0;o<r;o++){const s=Math.pow(2,a);t.push(s);let f=1/s;o>e-an?f=Er[o-e+an-1]:o===0&&(f=0),i.push(f);const m=1/(s-2),E=-m,h=1+m,p=[E,E,h,E,h,h,E,E,h,h,E,h],_=6,A=6,P=3,d=2,c=1,U=new Float32Array(P*A*_),C=new Float32Array(d*A*_),x=new Float32Array(c*A*_);for(let L=0;L<_;L++){const N=L%3*2/3-1,W=L>2?0:-1,S=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];U.set(S,P*A*L),C.set(p,d*A*L);const g=[L,L,L,L,L,L];x.set(g,c*A*L)}const O=new Qt;O.setAttribute("position",new Kt(U,P)),O.setAttribute("uv",new Kt(C,d)),O.setAttribute("faceIndex",new Kt(x,c)),n.push(O),a>an&&a--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function xr(e,n,t){const i=new qt(e,n,t);return i.texture.mapping=zn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cn(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function zl(e,n,t){const i=new Float32Array(kt),a=new Ne(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:kt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ai(),fragmentShader:`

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
		`,blending:Yt,depthTest:!1,depthWrite:!1})}function Tr(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ai(),fragmentShader:`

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
		`,blending:Yt,depthTest:!1,depthWrite:!1})}function Ar(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ai(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yt,depthTest:!1,depthWrite:!1})}function Ai(){return`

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
	`}function Wl(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const f=s.mapping,m=f===mi||f===_i,E=f===vn||f===cn;if(m||E){let h=n.get(s);const p=h!==void 0?h.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return t===null&&(t=new gi(e)),h=m?t.fromEquirectangular(s,h):t.fromCubemap(s,h),h.texture.pmremVersion=s.pmremVersion,n.set(s,h),h.texture;if(h!==void 0)return h.texture;{const _=s.image;return m&&_&&_.height>0||E&&_&&a(_)?(t===null&&(t=new gi(e)),h=m?t.fromEquirectangular(s):t.fromCubemap(s),h.texture.pmremVersion=s.pmremVersion,n.set(s,h),s.addEventListener("dispose",r),h.texture):null}}}return s}function a(s){let f=0;const m=6;for(let E=0;E<m;E++)s[E]!==void 0&&f++;return f===m}function r(s){const f=s.target;f.removeEventListener("dispose",r);const m=n.get(f);m!==void 0&&(n.delete(f),m.dispose())}function o(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function kl(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&si("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Xl(e,n,t,i){const a={},r=new WeakMap;function o(h){const p=h.target;p.index!==null&&n.remove(p.index);for(const A in p.attributes)n.remove(p.attributes[A]);p.removeEventListener("dispose",o),delete a[p.id];const _=r.get(p);_&&(n.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function s(h,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function f(h){const p=h.attributes;for(const _ in p)n.update(p[_],e.ARRAY_BUFFER)}function m(h){const p=[],_=h.index,A=h.attributes.position;let P=0;if(_!==null){const U=_.array;P=_.version;for(let C=0,x=U.length;C<x;C+=3){const O=U[C+0],L=U[C+1],N=U[C+2];p.push(O,L,L,N,N,O)}}else if(A!==void 0){const U=A.array;P=A.version;for(let C=0,x=U.length/3-1;C<x;C+=3){const O=C+0,L=C+1,N=C+2;p.push(O,L,L,N,N,O)}}else return;const d=new(bo(p)?To:Ao)(p,1);d.version=P;const c=r.get(h);c&&n.remove(c),r.set(h,d)}function E(h){const p=r.get(h);if(p){const _=h.index;_!==null&&p.version<_.version&&m(h)}else m(h);return r.get(h)}return{get:s,update:f,getWireframeAttribute:E}}function Yl(e,n,t){let i;function a(p){i=p}let r,o;function s(p){r=p.type,o=p.bytesPerElement}function f(p,_){e.drawElements(i,_,r,p*o),t.update(_,i,1)}function m(p,_,A){A!==0&&(e.drawElementsInstanced(i,_,r,p*o,A),t.update(_,i,A))}function E(p,_,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,p,0,A);let d=0;for(let c=0;c<A;c++)d+=_[c];t.update(d,i,1)}function h(p,_,A,P){if(A===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let c=0;c<p.length;c++)m(p[c]/o,_[c],P[c]);else{d.multiDrawElementsInstancedWEBGL(i,_,0,r,p,0,P,0,A);let c=0;for(let U=0;U<A;U++)c+=_[U]*P[U];t.update(c,i,1)}}this.setMode=a,this.setIndex=s,this.render=f,this.renderInstances=m,this.renderMultiDraw=E,this.renderMultiDrawInstances=h}function Kl(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function ql(e,n,t){const i=new WeakMap,a=new mt;function r(o,s,f){const m=o.morphTargetInfluences,E=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=E!==void 0?E.length:0;let p=i.get(s);if(p===void 0||p.count!==h){let S=function(){N.dispose(),i.delete(s),s.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const _=s.morphAttributes.position!==void 0,A=s.morphAttributes.normal!==void 0,P=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],U=s.morphAttributes.color||[];let C=0;_===!0&&(C=1),A===!0&&(C=2),P===!0&&(C=3);let x=s.attributes.position.count*C,O=1;x>n.maxTextureSize&&(O=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const L=new Float32Array(x*O*4*h),N=new oa(L,x,O,h);N.type=Xt,N.needsUpdate=!0;const W=C*4;for(let g=0;g<h;g++){const w=d[g],B=c[g],X=U[g],Y=x*O*4*g;for(let $=0;$<w.count;$++){const k=$*W;_===!0&&(a.fromBufferAttribute(w,$),L[Y+k+0]=a.x,L[Y+k+1]=a.y,L[Y+k+2]=a.z,L[Y+k+3]=0),A===!0&&(a.fromBufferAttribute(B,$),L[Y+k+4]=a.x,L[Y+k+5]=a.y,L[Y+k+6]=a.z,L[Y+k+7]=0),P===!0&&(a.fromBufferAttribute(X,$),L[Y+k+8]=a.x,L[Y+k+9]=a.y,L[Y+k+10]=a.z,L[Y+k+11]=X.itemSize===4?a.w:1)}}p={count:h,texture:N,size:new _t(x,O)},i.set(s,p),s.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let _=0;for(let P=0;P<m.length;P++)_+=m[P];const A=s.morphTargetsRelative?1:1-_;f.getUniforms().setValue(e,"morphTargetBaseInfluence",A),f.getUniforms().setValue(e,"morphTargetInfluences",m)}f.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function $l(e,n,t,i){let a=new WeakMap;function r(f){const m=i.render.frame,E=f.geometry,h=n.get(f,E);if(a.get(h)!==m&&(n.update(h),a.set(h,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",s)===!1&&f.addEventListener("dispose",s),a.get(f)!==m&&(t.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,e.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){const p=f.skeleton;a.get(p)!==m&&(p.update(),a.set(p,m))}return h}function o(){a=new WeakMap}function s(f){const m=f.target;m.removeEventListener("dispose",s),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:r,dispose:o}}const ua=new fa,br=new Qr(1,1),pa=new oa,ha=new No,ma=new Io,Rr=[],Cr=[],wr=new Float32Array(16),Pr=new Float32Array(9),Lr=new Float32Array(4);function ln(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=Rr[a];if(r===void 0&&(r=new Float32Array(a),Rr[a]=r),n!==0){i.toArray(r,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(r,s)}return r}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function kn(e,n){let t=Cr[n];t===void 0&&(t=new Int32Array(n),Cr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Zl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Ql(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function Jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function ef(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Lr.set(i),e.uniformMatrix2fv(this.addr,!1,Lr),ct(t,i)}}function tf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Pr.set(i),e.uniformMatrix3fv(this.addr,!1,Pr),ct(t,i)}}function nf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;wr.set(i),e.uniformMatrix4fv(this.addr,!1,wr),ct(t,i)}}function rf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function af(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function of(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function cf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function ff(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function uf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(br.compareFunction=Jr,r=br):r=ua,t.setTexture2D(n||r,a)}function pf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||ha,a)}function hf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||ma,a)}function mf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||pa,a)}function _f(e){switch(e){case 5126:return Zl;case 35664:return Ql;case 35665:return Jl;case 35666:return jl;case 35674:return ef;case 35675:return tf;case 35676:return nf;case 5124:case 35670:return rf;case 35667:case 35671:return af;case 35668:case 35672:return of;case 35669:case 35673:return sf;case 5125:return cf;case 36294:return lf;case 36295:return ff;case 36296:return df;case 35678:case 36198:case 36298:case 36306:case 35682:return uf;case 35679:case 36299:case 36307:return pf;case 35680:case 36300:case 36308:case 36293:return hf;case 36289:case 36303:case 36311:case 36292:return mf}}function gf(e,n){e.uniform1fv(this.addr,n)}function vf(e,n){const t=ln(n,this.size,2);e.uniform2fv(this.addr,t)}function Ef(e,n){const t=ln(n,this.size,3);e.uniform3fv(this.addr,t)}function Sf(e,n){const t=ln(n,this.size,4);e.uniform4fv(this.addr,t)}function Mf(e,n){const t=ln(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function xf(e,n){const t=ln(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Tf(e,n){const t=ln(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Af(e,n){e.uniform1iv(this.addr,n)}function bf(e,n){e.uniform2iv(this.addr,n)}function Rf(e,n){e.uniform3iv(this.addr,n)}function Cf(e,n){e.uniform4iv(this.addr,n)}function wf(e,n){e.uniform1uiv(this.addr,n)}function Pf(e,n){e.uniform2uiv(this.addr,n)}function Lf(e,n){e.uniform3uiv(this.addr,n)}function Uf(e,n){e.uniform4uiv(this.addr,n)}function Df(e,n,t){const i=this.cache,a=n.length,r=kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture2D(n[o]||ua,r[o])}function yf(e,n,t){const i=this.cache,a=n.length,r=kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||ha,r[o])}function If(e,n,t){const i=this.cache,a=n.length,r=kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||ma,r[o])}function Nf(e,n,t){const i=this.cache,a=n.length,r=kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||pa,r[o])}function Of(e){switch(e){case 5126:return gf;case 35664:return vf;case 35665:return Ef;case 35666:return Sf;case 35674:return Mf;case 35675:return xf;case 35676:return Tf;case 5124:case 35670:return Af;case 35667:case 35671:return bf;case 35668:case 35672:return Rf;case 35669:case 35673:return Cf;case 5125:return wf;case 36294:return Pf;case 36295:return Lf;case 36296:return Uf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Nf}}class Ff{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_f(t.type)}}class Bf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Of(t.type)}}class Gf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const s=a[r];s.setValue(n,t[s.id],i)}}}const oi=/(\w+)(\])?(\[|\.)?/g;function Ur(e,n){e.seq.push(n),e.map[n.id]=n}function Hf(e,n,t){const i=e.name,a=i.length;for(oi.lastIndex=0;;){const r=oi.exec(i),o=oi.lastIndex;let s=r[1];const f=r[2]==="]",m=r[3];if(f&&(s=s|0),m===void 0||m==="["&&o+2===a){Ur(t,m===void 0?new Ff(s,e,n):new Bf(s,e,n));break}else{let h=t.map[s];h===void 0&&(h=new Gf(s),Ur(t,h)),t=h}}}class Un{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=n.getActiveUniform(t,a),o=n.getUniformLocation(t,r.name);Hf(r,o,this)}}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const s=t[r],f=i[s.id];f.needsUpdate!==!1&&s.setValue(n,f.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function Dr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Vf=37297;let zf=0;function Wf(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const yr=new He;function kf(e){ot._getMatrix(yr,ot.workingColorSpace,e);const n=`mat3( ${yr.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(e)){case ca:return[n,"LinearTransferOETF"];case $e:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ir(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wf(e.getShaderSource(n),s)}else return r}function Xf(e,n){const t=kf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yf(e,n){let t;switch(n){case yo:t="Linear";break;case Do:t="Reinhard";break;case Uo:t="Cineon";break;case la:t="ACESFilmic";break;case Lo:t="AgX";break;case Po:t="Neutral";break;case wo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wn=new Ne;function Kf(){ot.getLuminanceCoefficients(wn);const e=wn.x.toFixed(4),n=wn.y.toFixed(4),t=wn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hn).join(`
`)}function $f(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Zf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function hn(e){return e!==""}function Nr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Or(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function vi(e){return e.replace(Qf,jf)}const Jf=new Map;function jf(e,n){let t=ye[n];if(t===void 0){const i=Jf.get(n);if(i!==void 0)t=ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return vi(t)}const ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fr(e){return e.replace(ed,td)}function td(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Br(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function nd(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Mi?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Co?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Dt&&(n="SHADOWMAP_TYPE_VSM"),n}function id(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case vn:case cn:n="ENVMAP_TYPE_CUBE";break;case zn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function rd(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case cn:n="ENVMAP_MODE_REFRACTION";break}return n}function ad(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Go:n="ENVMAP_BLENDING_MULTIPLY";break;case Bo:n="ENVMAP_BLENDING_MIX";break;case Fo:n="ENVMAP_BLENDING_ADD";break}return n}function od(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sd(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,s=t.fragmentShader;const f=nd(t),m=id(t),E=rd(t),h=ad(t),p=od(t),_=qf(t),A=$f(r),P=a.createProgram();let d,c,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(hn).join(`
`),d.length>0&&(d+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(hn).join(`
`),c.length>0&&(c+=`
`)):(d=[Br(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hn).join(`
`),c=[Br(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+E:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nt?"#define TONE_MAPPING":"",t.toneMapping!==Nt?ye.tonemapping_pars_fragment:"",t.toneMapping!==Nt?Yf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Xf("linearToOutputTexel",t.outputColorSpace),Kf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hn).join(`
`)),o=vi(o),o=Nr(o,t),o=Or(o,t),s=vi(s),s=Nr(s,t),s=Or(s,t),o=Fr(o),s=Fr(s),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,d=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,c=["#define varying in",t.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const C=U+d+o,x=U+c+s,O=Dr(a,a.VERTEX_SHADER,C),L=Dr(a,a.FRAGMENT_SHADER,x);a.attachShader(P,O),a.attachShader(P,L),t.index0AttributeName!==void 0?a.bindAttribLocation(P,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(P,0,"position"),a.linkProgram(P);function N(w){if(e.debug.checkShaderErrors){const B=a.getProgramInfoLog(P)||"",X=a.getShaderInfoLog(O)||"",Y=a.getShaderInfoLog(L)||"",$=B.trim(),k=X.trim(),ne=Y.trim();let H=!0,ge=!0;if(a.getProgramParameter(P,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,P,O,L);else{const xe=Ir(a,O,"vertex"),Ue=Ir(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(P,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+$+`
`+xe+`
`+Ue)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(k===""||ne==="")&&(ge=!1);ge&&(w.diagnostics={runnable:H,programLog:$,vertexShader:{log:k,prefix:d},fragmentShader:{log:ne,prefix:c}})}a.deleteShader(O),a.deleteShader(L),W=new Un(a,P),S=Zf(a,P)}let W;this.getUniforms=function(){return W===void 0&&N(this),W};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=a.getProgramParameter(P,Vf)),g},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zf++,this.cacheKey=n,this.usedTimes=1,this.program=P,this.vertexShader=O,this.fragmentShader=L,this}let cd=0;class ld{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new fd(n),t.set(n,i)),i}}class fd{constructor(n){this.id=cd++,this.code=n,this.usedTimes=0}}function dd(e,n,t,i,a,r,o){const s=new Ro,f=new ld,m=new Set,E=[],h=a.logarithmicDepthBuffer,p=a.vertexTextures;let _=a.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(S){return m.add(S),S===0?"uv":`uv${S}`}function d(S,g,w,B,X){const Y=B.fog,$=X.geometry,k=S.isMeshStandardMaterial?B.environment:null,ne=(S.isMeshStandardMaterial?t:n).get(S.envMap||k),H=ne&&ne.mapping===zn?ne.image.height:null,ge=A[S.type];S.precision!==null&&(_=a.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));const xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ue=xe!==void 0?xe.length:0;let ze=0;$.morphAttributes.position!==void 0&&(ze=1),$.morphAttributes.normal!==void 0&&(ze=2),$.morphAttributes.color!==void 0&&(ze=3);let nt,et,Xe,V;if(ge){const We=Pt[ge];nt=We.vertexShader,et=We.fragmentShader}else nt=S.vertexShader,et=S.fragmentShader,f.update(S),Xe=f.getVertexShaderID(S),V=f.getFragmentShaderID(S);const q=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Ce=X.isInstancedMesh===!0,Ee=X.isBatchedMesh===!0,Oe=!!S.map,dt=!!S.matcap,M=!!ne,Ze=!!S.aoMap,Pe=!!S.lightMap,be=!!S.bumpMap,ue=!!S.normalMap,Qe=!!S.displacementMap,pe=!!S.emissiveMap,De=!!S.metalnessMap,lt=!!S.roughnessMap,it=S.anisotropy>0,v=S.clearcoat>0,l=S.dispersion>0,D=S.iridescence>0,G=S.sheen>0,K=S.transmission>0,F=it&&!!S.anisotropyMap,ve=v&&!!S.clearcoatMap,ee=v&&!!S.clearcoatNormalMap,he=v&&!!S.clearcoatRoughnessMap,me=D&&!!S.iridescenceMap,J=D&&!!S.iridescenceThicknessMap,oe=G&&!!S.sheenColorMap,Ae=G&&!!S.sheenRoughnessMap,_e=!!S.specularMap,re=!!S.specularColorMap,Le=!!S.specularIntensityMap,T=K&&!!S.transmissionMap,j=K&&!!S.thicknessMap,te=!!S.gradientMap,ce=!!S.alphaMap,Z=S.alphaTest>0,z=!!S.alphaHash,de=!!S.extensions;let we=Nt;S.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(we=e.toneMapping);const Ke={shaderID:ge,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:et,defines:S.defines,customVertexShaderID:Xe,customFragmentShaderID:V,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:Ee,batchingColor:Ee&&X._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&X.instanceColor!==null,instancingMorph:Ce&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:q===null?e.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Vn,alphaToCoverage:!!S.alphaToCoverage,map:Oe,matcap:dt,envMap:M,envMapMode:M&&ne.mapping,envMapCubeUVHeight:H,aoMap:Ze,lightMap:Pe,bumpMap:be,normalMap:ue,displacementMap:p&&Qe,emissiveMap:pe,normalMapObjectSpace:ue&&S.normalMapType===xo,normalMapTangentSpace:ue&&S.normalMapType===Mo,metalnessMap:De,roughnessMap:lt,anisotropy:it,anisotropyMap:F,clearcoat:v,clearcoatMap:ve,clearcoatNormalMap:ee,clearcoatRoughnessMap:he,dispersion:l,iridescence:D,iridescenceMap:me,iridescenceThicknessMap:J,sheen:G,sheenColorMap:oe,sheenRoughnessMap:Ae,specularMap:_e,specularColorMap:re,specularIntensityMap:Le,transmission:K,transmissionMap:T,thicknessMap:j,gradientMap:te,opaque:S.transparent===!1&&S.blending===Ln&&S.alphaToCoverage===!1,alphaMap:ce,alphaTest:Z,alphaHash:z,combine:S.combine,mapUv:Oe&&P(S.map.channel),aoMapUv:Ze&&P(S.aoMap.channel),lightMapUv:Pe&&P(S.lightMap.channel),bumpMapUv:be&&P(S.bumpMap.channel),normalMapUv:ue&&P(S.normalMap.channel),displacementMapUv:Qe&&P(S.displacementMap.channel),emissiveMapUv:pe&&P(S.emissiveMap.channel),metalnessMapUv:De&&P(S.metalnessMap.channel),roughnessMapUv:lt&&P(S.roughnessMap.channel),anisotropyMapUv:F&&P(S.anisotropyMap.channel),clearcoatMapUv:ve&&P(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&P(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&P(S.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&P(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&P(S.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&P(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&P(S.sheenRoughnessMap.channel),specularMapUv:_e&&P(S.specularMap.channel),specularColorMapUv:re&&P(S.specularColorMap.channel),specularIntensityMapUv:Le&&P(S.specularIntensityMap.channel),transmissionMapUv:T&&P(S.transmissionMap.channel),thicknessMapUv:j&&P(S.thicknessMap.channel),alphaMapUv:ce&&P(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ue||it),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!$.attributes.uv&&(Oe||ce),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:X.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:ze,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:we,decodeVideoTexture:Oe&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===$e,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===$e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mt,flipSided:S.side===xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:de&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&S.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=m.has(1),Ke.vertexUv2s=m.has(2),Ke.vertexUv3s=m.has(3),m.clear(),Ke}function c(S){const g=[];if(S.shaderID?g.push(S.shaderID):(g.push(S.customVertexShaderID),g.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)g.push(w),g.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(U(g,S),C(g,S),g.push(e.outputColorSpace)),g.push(S.customProgramCacheKey),g.join()}function U(S,g){S.push(g.precision),S.push(g.outputColorSpace),S.push(g.envMapMode),S.push(g.envMapCubeUVHeight),S.push(g.mapUv),S.push(g.alphaMapUv),S.push(g.lightMapUv),S.push(g.aoMapUv),S.push(g.bumpMapUv),S.push(g.normalMapUv),S.push(g.displacementMapUv),S.push(g.emissiveMapUv),S.push(g.metalnessMapUv),S.push(g.roughnessMapUv),S.push(g.anisotropyMapUv),S.push(g.clearcoatMapUv),S.push(g.clearcoatNormalMapUv),S.push(g.clearcoatRoughnessMapUv),S.push(g.iridescenceMapUv),S.push(g.iridescenceThicknessMapUv),S.push(g.sheenColorMapUv),S.push(g.sheenRoughnessMapUv),S.push(g.specularMapUv),S.push(g.specularColorMapUv),S.push(g.specularIntensityMapUv),S.push(g.transmissionMapUv),S.push(g.thicknessMapUv),S.push(g.combine),S.push(g.fogExp2),S.push(g.sizeAttenuation),S.push(g.morphTargetsCount),S.push(g.morphAttributeCount),S.push(g.numDirLights),S.push(g.numPointLights),S.push(g.numSpotLights),S.push(g.numSpotLightMaps),S.push(g.numHemiLights),S.push(g.numRectAreaLights),S.push(g.numDirLightShadows),S.push(g.numPointLightShadows),S.push(g.numSpotLightShadows),S.push(g.numSpotLightShadowsWithMaps),S.push(g.numLightProbes),S.push(g.shadowMapType),S.push(g.toneMapping),S.push(g.numClippingPlanes),S.push(g.numClipIntersection),S.push(g.depthPacking)}function C(S,g){s.disableAll(),g.supportsVertexTextures&&s.enable(0),g.instancing&&s.enable(1),g.instancingColor&&s.enable(2),g.instancingMorph&&s.enable(3),g.matcap&&s.enable(4),g.envMap&&s.enable(5),g.normalMapObjectSpace&&s.enable(6),g.normalMapTangentSpace&&s.enable(7),g.clearcoat&&s.enable(8),g.iridescence&&s.enable(9),g.alphaTest&&s.enable(10),g.vertexColors&&s.enable(11),g.vertexAlphas&&s.enable(12),g.vertexUv1s&&s.enable(13),g.vertexUv2s&&s.enable(14),g.vertexUv3s&&s.enable(15),g.vertexTangents&&s.enable(16),g.anisotropy&&s.enable(17),g.alphaHash&&s.enable(18),g.batching&&s.enable(19),g.dispersion&&s.enable(20),g.batchingColor&&s.enable(21),g.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),g.fog&&s.enable(0),g.useFog&&s.enable(1),g.flatShading&&s.enable(2),g.logarithmicDepthBuffer&&s.enable(3),g.reversedDepthBuffer&&s.enable(4),g.skinning&&s.enable(5),g.morphTargets&&s.enable(6),g.morphNormals&&s.enable(7),g.morphColors&&s.enable(8),g.premultipliedAlpha&&s.enable(9),g.shadowMapEnabled&&s.enable(10),g.doubleSided&&s.enable(11),g.flipSided&&s.enable(12),g.useDepthPacking&&s.enable(13),g.dithering&&s.enable(14),g.transmission&&s.enable(15),g.sheen&&s.enable(16),g.opaque&&s.enable(17),g.pointsUvs&&s.enable(18),g.decodeVideoTexture&&s.enable(19),g.decodeVideoTextureEmissive&&s.enable(20),g.alphaToCoverage&&s.enable(21),S.push(s.mask)}function x(S){const g=A[S.type];let w;if(g){const B=Pt[g];w=So.clone(B.uniforms)}else w=S.uniforms;return w}function O(S,g){let w;for(let B=0,X=E.length;B<X;B++){const Y=E[B];if(Y.cacheKey===g){w=Y,++w.usedTimes;break}}return w===void 0&&(w=new sd(e,g,S,r),E.push(w)),w}function L(S){if(--S.usedTimes===0){const g=E.indexOf(S);E[g]=E[E.length-1],E.pop(),S.destroy()}}function N(S){f.remove(S)}function W(){f.dispose()}return{getParameters:d,getProgramCacheKey:c,getUniforms:x,acquireProgram:O,releaseProgram:L,releaseShaderCache:N,programs:E,dispose:W}}function ud(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function a(o,s,f){e.get(o)[s]=f}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function pd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Gr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Hr(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(h,p,_,A,P,d){let c=e[n];return c===void 0?(c={id:h.id,object:h,geometry:p,material:_,groupOrder:A,renderOrder:h.renderOrder,z:P,group:d},e[n]=c):(c.id=h.id,c.object=h,c.geometry=p,c.material=_,c.groupOrder=A,c.renderOrder=h.renderOrder,c.z=P,c.group=d),n++,c}function s(h,p,_,A,P,d){const c=o(h,p,_,A,P,d);_.transmission>0?i.push(c):_.transparent===!0?a.push(c):t.push(c)}function f(h,p,_,A,P,d){const c=o(h,p,_,A,P,d);_.transmission>0?i.unshift(c):_.transparent===!0?a.unshift(c):t.unshift(c)}function m(h,p){t.length>1&&t.sort(h||pd),i.length>1&&i.sort(p||Gr),a.length>1&&a.sort(p||Gr)}function E(){for(let h=n,p=e.length;h<p;h++){const _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:s,unshift:f,finish:E,sort:m}}function hd(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Hr,e.set(i,[o])):a>=r.length?(o=new Hr,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function md(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ne,color:new Ve};break;case"SpotLight":t={position:new Ne,direction:new Ne,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ne,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ne,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new Ne,halfWidth:new Ne,halfHeight:new Ne};break}return e[n.id]=t,t}}}function _d(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let gd=0;function vd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Ed(e){const n=new md,t=_d(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new Ne);const a=new Ne,r=new sn,o=new sn;function s(m){let E=0,h=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let _=0,A=0,P=0,d=0,c=0,U=0,C=0,x=0,O=0,L=0,N=0;m.sort(vd);for(let S=0,g=m.length;S<g;S++){const w=m[S],B=w.color,X=w.intensity,Y=w.distance,$=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)E+=B.r*X,h+=B.g*X,p+=B.b*X;else if(w.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(w.sh.coefficients[k],X);N++}else if(w.isDirectionalLight){const k=n.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ne=w.shadow,H=t.get(w);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,i.directionalShadow[_]=H,i.directionalShadowMap[_]=$,i.directionalShadowMatrix[_]=w.shadow.matrix,U++}i.directional[_]=k,_++}else if(w.isSpotLight){const k=n.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(B).multiplyScalar(X),k.distance=Y,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,i.spot[P]=k;const ne=w.shadow;if(w.map&&(i.spotLightMap[O]=w.map,O++,ne.updateMatrices(w),w.castShadow&&L++),i.spotLightMatrix[P]=ne.matrix,w.castShadow){const H=t.get(w);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,i.spotShadow[P]=H,i.spotShadowMap[P]=$,x++}P++}else if(w.isRectAreaLight){const k=n.get(w);k.color.copy(B).multiplyScalar(X),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),i.rectArea[d]=k,d++}else if(w.isPointLight){const k=n.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){const ne=w.shadow,H=t.get(w);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,H.shadowCameraNear=ne.camera.near,H.shadowCameraFar=ne.camera.far,i.pointShadow[A]=H,i.pointShadowMap[A]=$,i.pointShadowMatrix[A]=w.shadow.matrix,C++}i.point[A]=k,A++}else if(w.isHemisphereLight){const k=n.get(w);k.skyColor.copy(w.color).multiplyScalar(X),k.groundColor.copy(w.groundColor).multiplyScalar(X),i.hemi[c]=k,c++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=E,i.ambient[1]=h,i.ambient[2]=p;const W=i.hash;(W.directionalLength!==_||W.pointLength!==A||W.spotLength!==P||W.rectAreaLength!==d||W.hemiLength!==c||W.numDirectionalShadows!==U||W.numPointShadows!==C||W.numSpotShadows!==x||W.numSpotMaps!==O||W.numLightProbes!==N)&&(i.directional.length=_,i.spot.length=P,i.rectArea.length=d,i.point.length=A,i.hemi.length=c,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=U,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=x+O-L,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=N,W.directionalLength=_,W.pointLength=A,W.spotLength=P,W.rectAreaLength=d,W.hemiLength=c,W.numDirectionalShadows=U,W.numPointShadows=C,W.numSpotShadows=x,W.numSpotMaps=O,W.numLightProbes=N,i.version=gd++)}function f(m,E){let h=0,p=0,_=0,A=0,P=0;const d=E.matrixWorldInverse;for(let c=0,U=m.length;c<U;c++){const C=m[c];if(C.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(d),h++}else if(C.isSpotLight){const x=i.spot[_];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(d),_++}else if(C.isRectAreaLight){const x=i.rectArea[A];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(d),o.identity(),r.copy(C.matrixWorld),r.premultiply(d),o.extractRotation(r),x.halfWidth.set(C.width*.5,0,0),x.halfHeight.set(0,C.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),A++}else if(C.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(d),p++}else if(C.isHemisphereLight){const x=i.hemi[P];x.direction.setFromMatrixPosition(C.matrixWorld),x.direction.transformDirection(d),P++}}}return{setup:s,setupView:f,state:i}}function Vr(e){const n=new Ed(e),t=[],i=[];function a(E){m.camera=E,t.length=0,i.length=0}function r(E){t.push(E)}function o(E){i.push(E)}function s(){n.setup(t)}function f(E){n.setupView(t,E)}const m={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:s,setupLightsView:f,pushLight:r,pushShadow:o}}function Sd(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let s;return o===void 0?(s=new Vr(e),n.set(a,[s])):r>=o.length?(s=new Vr(e),o.push(s)):s=o[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Md=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xd=`uniform sampler2D shadow_pass;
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
}`;function Td(e,n,t){let i=new Zr;const a=new _t,r=new _t,o=new mt,s=new ro({depthPacking:ao}),f=new oo,m={},E=t.maxTextureSize,h={[gn]:xt,[xt]:gn,[Mt]:Mt},p=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Md,fragmentShader:xd}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const A=new Qt;A.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new at(A,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mi;let c=this.type;this.render=function(L,N,W){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||L.length===0)return;const S=e.getRenderTarget(),g=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Yt),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const X=c!==Dt&&this.type===Dt,Y=c===Dt&&this.type!==Dt;for(let $=0,k=L.length;$<k;$++){const ne=L[$],H=ne.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const ge=H.getFrameExtents();if(a.multiply(ge),r.copy(H.mapSize),(a.x>E||a.y>E)&&(a.x>E&&(r.x=Math.floor(E/ge.x),a.x=r.x*ge.x,H.mapSize.x=r.x),a.y>E&&(r.y=Math.floor(E/ge.y),a.y=r.y*ge.y,H.mapSize.y=r.y)),H.map===null||X===!0||Y===!0){const Ue=this.type!==Dt?{minFilter:_n,magFilter:_n}:{};H.map!==null&&H.map.dispose(),H.map=new qt(a.x,a.y,Ue),H.map.texture.name=ne.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const xe=H.getViewportCount();for(let Ue=0;Ue<xe;Ue++){const ze=H.getViewport(Ue);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),B.viewport(o),H.updateMatrices(ne,Ue),i=H.getFrustum(),x(N,W,H.camera,ne,this.type)}H.isPointLightShadow!==!0&&this.type===Dt&&U(H,W),H.needsUpdate=!1}c=this.type,d.needsUpdate=!1,e.setRenderTarget(S,g,w)};function U(L,N){const W=n.update(P);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,_.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new qt(a.x,a.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,e.setRenderTarget(L.mapPass),e.clear(),e.renderBufferDirect(N,null,W,p,P,null),_.uniforms.shadow_pass.value=L.mapPass.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,e.setRenderTarget(L.map),e.clear(),e.renderBufferDirect(N,null,W,_,P,null)}function C(L,N,W,S){let g=null;const w=W.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(w!==void 0)g=w;else if(g=W.isPointLight===!0?f:s,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const B=g.uuid,X=N.uuid;let Y=m[B];Y===void 0&&(Y={},m[B]=Y);let $=Y[X];$===void 0&&($=g.clone(),Y[X]=$,N.addEventListener("dispose",O)),g=$}if(g.visible=N.visible,g.wireframe=N.wireframe,S===Dt?g.side=N.shadowSide!==null?N.shadowSide:N.side:g.side=N.shadowSide!==null?N.shadowSide:h[N.side],g.alphaMap=N.alphaMap,g.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,g.map=N.map,g.clipShadows=N.clipShadows,g.clippingPlanes=N.clippingPlanes,g.clipIntersection=N.clipIntersection,g.displacementMap=N.displacementMap,g.displacementScale=N.displacementScale,g.displacementBias=N.displacementBias,g.wireframeLinewidth=N.wireframeLinewidth,g.linewidth=N.linewidth,W.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const B=e.properties.get(g);B.light=W}return g}function x(L,N,W,S,g){if(L.visible===!1)return;if(L.layers.test(N.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&g===Dt)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,L.matrixWorld);const X=n.update(L),Y=L.material;if(Array.isArray(Y)){const $=X.groups;for(let k=0,ne=$.length;k<ne;k++){const H=$[k],ge=Y[H.materialIndex];if(ge&&ge.visible){const xe=C(L,ge,S,g);L.onBeforeShadow(e,L,N,W,X,xe,H),e.renderBufferDirect(W,null,X,xe,L,H),L.onAfterShadow(e,L,N,W,X,xe,H)}}}else if(Y.visible){const $=C(L,Y,S,g);L.onBeforeShadow(e,L,N,W,X,$,null),e.renderBufferDirect(W,null,X,$,L,null),L.onAfterShadow(e,L,N,W,X,$,null)}}const B=L.children;for(let X=0,Y=B.length;X<Y;X++)x(B[X],N,W,S,g)}function O(L){L.target.removeEventListener("dispose",O);for(const W in m){const S=m[W],g=L.target.uuid;g in S&&(S[g].dispose(),delete S[g])}}}const Ad={[hi]:pi,[ui]:li,[di]:ci,[On]:fi,[pi]:hi,[li]:ui,[ci]:di,[fi]:On};function bd(e,n){function t(){let T=!1;const j=new mt;let te=null;const ce=new mt(0,0,0,0);return{setMask:function(Z){te!==Z&&!T&&(e.colorMask(Z,Z,Z,Z),te=Z)},setLocked:function(Z){T=Z},setClear:function(Z,z,de,we,Ke){Ke===!0&&(Z*=we,z*=we,de*=we),j.set(Z,z,de,we),ce.equals(j)===!1&&(e.clearColor(Z,z,de,we),ce.copy(j))},reset:function(){T=!1,te=null,ce.set(-1,0,0,0)}}}function i(){let T=!1,j=!1,te=null,ce=null,Z=null;return{setReversed:function(z){if(j!==z){const de=n.get("EXT_clip_control");z?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),j=z;const we=Z;Z=null,this.setClear(we)}},getReversed:function(){return j},setTest:function(z){z?q(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(z){te!==z&&!T&&(e.depthMask(z),te=z)},setFunc:function(z){if(j&&(z=Ad[z]),ce!==z){switch(z){case hi:e.depthFunc(e.NEVER);break;case pi:e.depthFunc(e.ALWAYS);break;case ui:e.depthFunc(e.LESS);break;case On:e.depthFunc(e.LEQUAL);break;case di:e.depthFunc(e.EQUAL);break;case fi:e.depthFunc(e.GEQUAL);break;case li:e.depthFunc(e.GREATER);break;case ci:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=z}},setLocked:function(z){T=z},setClear:function(z){Z!==z&&(j&&(z=1-z),e.clearDepth(z),Z=z)},reset:function(){T=!1,te=null,ce=null,Z=null,j=!1}}}function a(){let T=!1,j=null,te=null,ce=null,Z=null,z=null,de=null,we=null,Ke=null;return{setTest:function(We){T||(We?q(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(We){j!==We&&!T&&(e.stencilMask(We),j=We)},setFunc:function(We,Ut,wt){(te!==We||ce!==Ut||Z!==wt)&&(e.stencilFunc(We,Ut,wt),te=We,ce=Ut,Z=wt)},setOp:function(We,Ut,wt){(z!==We||de!==Ut||we!==wt)&&(e.stencilOp(We,Ut,wt),z=We,de=Ut,we=wt)},setLocked:function(We){T=We},setClear:function(We){Ke!==We&&(e.clearStencil(We),Ke=We)},reset:function(){T=!1,j=null,te=null,ce=null,Z=null,z=null,de=null,we=null,Ke=null}}}const r=new t,o=new i,s=new a,f=new WeakMap,m=new WeakMap;let E={},h={},p=new WeakMap,_=[],A=null,P=!1,d=null,c=null,U=null,C=null,x=null,O=null,L=null,N=new Ve(0,0,0),W=0,S=!1,g=null,w=null,B=null,X=null,Y=null;const $=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ne=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=ne>=2);let ge=null,xe={};const Ue=e.getParameter(e.SCISSOR_BOX),ze=e.getParameter(e.VIEWPORT),nt=new mt().fromArray(Ue),et=new mt().fromArray(ze);function Xe(T,j,te,ce){const Z=new Uint8Array(4),z=e.createTexture();e.bindTexture(T,z),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<te;de++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(j+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return z}const V={};V[e.TEXTURE_2D]=Xe(e.TEXTURE_2D,e.TEXTURE_2D,1),V[e.TEXTURE_CUBE_MAP]=Xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[e.TEXTURE_2D_ARRAY]=Xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),V[e.TEXTURE_3D]=Xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),q(e.DEPTH_TEST),o.setFunc(On),be(!1),ue(or),q(e.CULL_FACE),Ze(Yt);function q(T){E[T]!==!0&&(e.enable(T),E[T]=!0)}function le(T){E[T]!==!1&&(e.disable(T),E[T]=!1)}function Ce(T,j){return h[T]!==j?(e.bindFramebuffer(T,j),h[T]=j,T===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=j),T===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=j),!0):!1}function Ee(T,j){let te=_,ce=!1;if(T){te=p.get(j),te===void 0&&(te=[],p.set(j,te));const Z=T.textures;if(te.length!==Z.length||te[0]!==e.COLOR_ATTACHMENT0){for(let z=0,de=Z.length;z<de;z++)te[z]=e.COLOR_ATTACHMENT0+z;te.length=Z.length,ce=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,ce=!0);ce&&e.drawBuffers(te)}function Oe(T){return A!==T?(e.useProgram(T),A=T,!0):!1}const dt={[dn]:e.FUNC_ADD,[Ua]:e.FUNC_SUBTRACT,[La]:e.FUNC_REVERSE_SUBTRACT};dt[Ho]=e.MIN,dt[Vo]=e.MAX;const M={[Ya]:e.ZERO,[Xa]:e.ONE,[ka]:e.SRC_COLOR,[Wa]:e.SRC_ALPHA,[za]:e.SRC_ALPHA_SATURATE,[Va]:e.DST_COLOR,[Ha]:e.DST_ALPHA,[Ga]:e.ONE_MINUS_SRC_COLOR,[Ba]:e.ONE_MINUS_SRC_ALPHA,[Fa]:e.ONE_MINUS_DST_COLOR,[Oa]:e.ONE_MINUS_DST_ALPHA,[Na]:e.CONSTANT_COLOR,[Ia]:e.ONE_MINUS_CONSTANT_COLOR,[ya]:e.CONSTANT_ALPHA,[Da]:e.ONE_MINUS_CONSTANT_ALPHA};function Ze(T,j,te,ce,Z,z,de,we,Ke,We){if(T===Yt){P===!0&&(le(e.BLEND),P=!1);return}if(P===!1&&(q(e.BLEND),P=!0),T!==vo){if(T!==d||We!==S){if((c!==dn||x!==dn)&&(e.blendEquation(e.FUNC_ADD),c=dn,x=dn),We)switch(T){case Ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lr:e.blendFunc(e.ONE,e.ONE);break;case cr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case sr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case cr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}U=null,C=null,O=null,L=null,N.set(0,0,0),W=0,d=T,S=We}return}Z=Z||j,z=z||te,de=de||ce,(j!==c||Z!==x)&&(e.blendEquationSeparate(dt[j],dt[Z]),c=j,x=Z),(te!==U||ce!==C||z!==O||de!==L)&&(e.blendFuncSeparate(M[te],M[ce],M[z],M[de]),U=te,C=ce,O=z,L=de),(we.equals(N)===!1||Ke!==W)&&(e.blendColor(we.r,we.g,we.b,Ke),N.copy(we),W=Ke),d=T,S=!1}function Pe(T,j){T.side===Mt?le(e.CULL_FACE):q(e.CULL_FACE);let te=T.side===xt;j&&(te=!te),be(te),T.blending===Ln&&T.transparent===!1?Ze(Yt):Ze(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);const ce=T.stencilWrite;s.setTest(ce),ce&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),pe(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?q(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(T){g!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),g=T)}function ue(T){T!==_o?(q(e.CULL_FACE),T!==w&&(T===or?e.cullFace(e.BACK):T===go?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),w=T}function Qe(T){T!==B&&(k&&e.lineWidth(T),B=T)}function pe(T,j,te){T?(q(e.POLYGON_OFFSET_FILL),(X!==j||Y!==te)&&(e.polygonOffset(j,te),X=j,Y=te)):le(e.POLYGON_OFFSET_FILL)}function De(T){T?q(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function lt(T){T===void 0&&(T=e.TEXTURE0+$-1),ge!==T&&(e.activeTexture(T),ge=T)}function it(T,j,te){te===void 0&&(ge===null?te=e.TEXTURE0+$-1:te=ge);let ce=xe[te];ce===void 0&&(ce={type:void 0,texture:void 0},xe[te]=ce),(ce.type!==T||ce.texture!==j)&&(ge!==te&&(e.activeTexture(te),ge=te),e.bindTexture(T,j||V[T]),ce.type=T,ce.texture=j)}function v(){const T=xe[ge];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function l(){try{e.compressedTexImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function G(){try{e.texSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function K(){try{e.texSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function F(){try{e.compressedTexSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ee(){try{e.texStorage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function he(){try{e.texStorage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function me(){try{e.texImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function J(){try{e.texImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function oe(T){nt.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),nt.copy(T))}function Ae(T){et.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),et.copy(T))}function _e(T,j){let te=m.get(j);te===void 0&&(te=new WeakMap,m.set(j,te));let ce=te.get(T);ce===void 0&&(ce=e.getUniformBlockIndex(j,T.name),te.set(T,ce))}function re(T,j){const ce=m.get(j).get(T);f.get(j)!==ce&&(e.uniformBlockBinding(j,ce,T.__bindingPointIndex),f.set(j,ce))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),E={},ge=null,xe={},h={},p=new WeakMap,_=[],A=null,P=!1,d=null,c=null,U=null,C=null,x=null,O=null,L=null,N=new Ve(0,0,0),W=0,S=!1,g=null,w=null,B=null,X=null,Y=null,nt.set(0,0,e.canvas.width,e.canvas.height),et.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:q,disable:le,bindFramebuffer:Ce,drawBuffers:Ee,useProgram:Oe,setBlending:Ze,setMaterial:Pe,setFlipSided:be,setCullFace:ue,setLineWidth:Qe,setPolygonOffset:pe,setScissorTest:De,activeTexture:lt,bindTexture:it,unbindTexture:v,compressedTexImage2D:l,compressedTexImage3D:D,texImage2D:me,texImage3D:J,updateUBOMapping:_e,uniformBlockBinding:re,texStorage2D:ee,texStorage3D:he,texSubImage2D:G,texSubImage3D:K,compressedTexSubImage2D:F,compressedTexSubImage3D:ve,scissor:oe,viewport:Ae,reset:Le}}function Rd(e,n,t,i,a,r,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new _t,E=new WeakMap;let h;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(v,l){return _?new OffscreenCanvas(v,l):Oo("canvas")}function P(v,l,D){let G=1;const K=it(v);if((K.width>D||K.height>D)&&(G=D/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const F=Math.floor(G*K.width),ve=Math.floor(G*K.height);h===void 0&&(h=A(F,ve));const ee=l?A(F,ve):h;return ee.width=F,ee.height=ve,ee.getContext("2d").drawImage(v,0,0,F,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+F+"x"+ve+")."),ee}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),v;return v}function d(v){return v.generateMipmaps}function c(v){e.generateMipmap(v)}function U(v){return v.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?e.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(v,l,D,G,K=!1){if(v!==null){if(e[v]!==void 0)return e[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let F=l;if(l===e.RED&&(D===e.FLOAT&&(F=e.R32F),D===e.HALF_FLOAT&&(F=e.R16F),D===e.UNSIGNED_BYTE&&(F=e.R8)),l===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.R8UI),D===e.UNSIGNED_SHORT&&(F=e.R16UI),D===e.UNSIGNED_INT&&(F=e.R32UI),D===e.BYTE&&(F=e.R8I),D===e.SHORT&&(F=e.R16I),D===e.INT&&(F=e.R32I)),l===e.RG&&(D===e.FLOAT&&(F=e.RG32F),D===e.HALF_FLOAT&&(F=e.RG16F),D===e.UNSIGNED_BYTE&&(F=e.RG8)),l===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.RG8UI),D===e.UNSIGNED_SHORT&&(F=e.RG16UI),D===e.UNSIGNED_INT&&(F=e.RG32UI),D===e.BYTE&&(F=e.RG8I),D===e.SHORT&&(F=e.RG16I),D===e.INT&&(F=e.RG32I)),l===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.RGB8UI),D===e.UNSIGNED_SHORT&&(F=e.RGB16UI),D===e.UNSIGNED_INT&&(F=e.RGB32UI),D===e.BYTE&&(F=e.RGB8I),D===e.SHORT&&(F=e.RGB16I),D===e.INT&&(F=e.RGB32I)),l===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(F=e.RGBA16UI),D===e.UNSIGNED_INT&&(F=e.RGBA32UI),D===e.BYTE&&(F=e.RGBA8I),D===e.SHORT&&(F=e.RGBA16I),D===e.INT&&(F=e.RGBA32I)),l===e.RGB&&(D===e.UNSIGNED_INT_5_9_9_9_REV&&(F=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(F=e.R11F_G11F_B10F)),l===e.RGBA){const ve=K?ca:ot.getTransfer(G);D===e.FLOAT&&(F=e.RGBA32F),D===e.HALF_FLOAT&&(F=e.RGBA16F),D===e.UNSIGNED_BYTE&&(F=ve===$e?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(F=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(F=e.RGB5_A1)}return(F===e.R16F||F===e.R32F||F===e.RG16F||F===e.RG32F||F===e.RGBA16F||F===e.RGBA32F)&&n.get("EXT_color_buffer_float"),F}function x(v,l){let D;return v?l===null||l===Sn||l===En?D=e.DEPTH24_STENCIL8:l===Xt?D=e.DEPTH32F_STENCIL8:l===Fn&&(D=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===Sn||l===En?D=e.DEPTH_COMPONENT24:l===Xt?D=e.DEPTH_COMPONENT32F:l===Fn&&(D=e.DEPTH_COMPONENT16),D}function O(v,l){return d(v)===!0||v.isFramebufferTexture&&v.minFilter!==_n&&v.minFilter!==rn?Math.log2(Math.max(l.width,l.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?l.mipmaps.length:1}function L(v){const l=v.target;l.removeEventListener("dispose",L),W(l),l.isVideoTexture&&E.delete(l)}function N(v){const l=v.target;l.removeEventListener("dispose",N),g(l)}function W(v){const l=i.get(v);if(l.__webglInit===void 0)return;const D=v.source,G=p.get(D);if(G){const K=G[l.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(v),Object.keys(G).length===0&&p.delete(D)}i.remove(v)}function S(v){const l=i.get(v);e.deleteTexture(l.__webglTexture);const D=v.source,G=p.get(D);delete G[l.__cacheKey],o.memory.textures--}function g(v){const l=i.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),i.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(l.__webglFramebuffer[G]))for(let K=0;K<l.__webglFramebuffer[G].length;K++)e.deleteFramebuffer(l.__webglFramebuffer[G][K]);else e.deleteFramebuffer(l.__webglFramebuffer[G]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[G])}else{if(Array.isArray(l.__webglFramebuffer))for(let G=0;G<l.__webglFramebuffer.length;G++)e.deleteFramebuffer(l.__webglFramebuffer[G]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let G=0;G<l.__webglColorRenderbuffer.length;G++)l.__webglColorRenderbuffer[G]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[G]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const D=v.textures;for(let G=0,K=D.length;G<K;G++){const F=i.get(D[G]);F.__webglTexture&&(e.deleteTexture(F.__webglTexture),o.memory.textures--),i.remove(D[G])}i.remove(v)}let w=0;function B(){w=0}function X(){const v=w;return v>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+a.maxTextures),w+=1,v}function Y(v){const l=[];return l.push(v.wrapS),l.push(v.wrapT),l.push(v.wrapR||0),l.push(v.magFilter),l.push(v.minFilter),l.push(v.anisotropy),l.push(v.internalFormat),l.push(v.format),l.push(v.type),l.push(v.generateMipmaps),l.push(v.premultiplyAlpha),l.push(v.flipY),l.push(v.unpackAlignment),l.push(v.colorSpace),l.join()}function $(v,l){const D=i.get(v);if(v.isVideoTexture&&De(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&D.__version!==v.version){const G=v.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(D,v,l);return}}else v.isExternalTexture&&(D.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+l)}function k(v,l){const D=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&D.__version!==v.version){V(D,v,l);return}t.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+l)}function ne(v,l){const D=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&D.__version!==v.version){V(D,v,l);return}t.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+l)}function H(v,l){const D=i.get(v);if(v.version>0&&D.__version!==v.version){q(D,v,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+l)}const ge={[Wn]:e.REPEAT,[qa]:e.CLAMP_TO_EDGE,[Ka]:e.MIRRORED_REPEAT},xe={[_n]:e.NEAREST,[$a]:e.NEAREST_MIPMAP_NEAREST,[bn]:e.NEAREST_MIPMAP_LINEAR,[rn]:e.LINEAR,[qn]:e.LINEAR_MIPMAP_NEAREST,[pn]:e.LINEAR_MIPMAP_LINEAR},Ue={[no]:e.NEVER,[to]:e.ALWAYS,[eo]:e.LESS,[Jr]:e.LEQUAL,[ja]:e.EQUAL,[Ja]:e.GEQUAL,[Qa]:e.GREATER,[Za]:e.NOTEQUAL};function ze(v,l){if(l.type===Xt&&n.has("OES_texture_float_linear")===!1&&(l.magFilter===rn||l.magFilter===qn||l.magFilter===bn||l.magFilter===pn||l.minFilter===rn||l.minFilter===qn||l.minFilter===bn||l.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(v,e.TEXTURE_WRAP_S,ge[l.wrapS]),e.texParameteri(v,e.TEXTURE_WRAP_T,ge[l.wrapT]),(v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY)&&e.texParameteri(v,e.TEXTURE_WRAP_R,ge[l.wrapR]),e.texParameteri(v,e.TEXTURE_MAG_FILTER,xe[l.magFilter]),e.texParameteri(v,e.TEXTURE_MIN_FILTER,xe[l.minFilter]),l.compareFunction&&(e.texParameteri(v,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(v,e.TEXTURE_COMPARE_FUNC,Ue[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===_n||l.minFilter!==bn&&l.minFilter!==pn||l.type===Xt&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const D=n.get("EXT_texture_filter_anisotropic");e.texParameterf(v,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,a.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function nt(v,l){let D=!1;v.__webglInit===void 0&&(v.__webglInit=!0,l.addEventListener("dispose",L));const G=l.source;let K=p.get(G);K===void 0&&(K={},p.set(G,K));const F=Y(l);if(F!==v.__cacheKey){K[F]===void 0&&(K[F]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,D=!0),K[F].usedTimes++;const ve=K[v.__cacheKey];ve!==void 0&&(K[v.__cacheKey].usedTimes--,ve.usedTimes===0&&S(l)),v.__cacheKey=F,v.__webglTexture=K[F].texture}return D}function et(v,l,D){return Math.floor(Math.floor(v/D)/l)}function Xe(v,l,D,G){const F=v.updateRanges;if(F.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,D,G,l.data);else{F.sort((J,oe)=>J.start-oe.start);let ve=0;for(let J=1;J<F.length;J++){const oe=F[ve],Ae=F[J],_e=oe.start+oe.count,re=et(Ae.start,l.width,4),Le=et(oe.start,l.width,4);Ae.start<=_e+1&&re===Le&&et(Ae.start+Ae.count-1,l.width,4)===re?oe.count=Math.max(oe.count,Ae.start+Ae.count-oe.start):(++ve,F[ve]=Ae)}F.length=ve+1;const ee=e.getParameter(e.UNPACK_ROW_LENGTH),he=e.getParameter(e.UNPACK_SKIP_PIXELS),me=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let J=0,oe=F.length;J<oe;J++){const Ae=F[J],_e=Math.floor(Ae.start/4),re=Math.ceil(Ae.count/4),Le=_e%l.width,T=Math.floor(_e/l.width),j=re,te=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,T),t.texSubImage2D(e.TEXTURE_2D,0,Le,T,j,te,D,G,l.data)}v.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,he),e.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function V(v,l,D){let G=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(G=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(G=e.TEXTURE_3D);const K=nt(v,l),F=l.source;t.bindTexture(G,v.__webglTexture,e.TEXTURE0+D);const ve=i.get(F);if(F.version!==ve.__version||K===!0){t.activeTexture(e.TEXTURE0+D);const ee=ot.getPrimaries(ot.workingColorSpace),he=l.colorSpace===en?null:ot.getPrimaries(l.colorSpace),me=l.colorSpace===en||ee===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let J=P(l.image,!1,a.maxTextureSize);J=lt(l,J);const oe=r.convert(l.format,l.colorSpace),Ae=r.convert(l.type);let _e=C(l.internalFormat,oe,Ae,l.colorSpace,l.isVideoTexture);ze(G,l);let re;const Le=l.mipmaps,T=l.isVideoTexture!==!0,j=ve.__version===void 0||K===!0,te=F.dataReady,ce=O(l,J);if(l.isDepthTexture)_e=x(l.format===Nn,l.type),j&&(T?t.texStorage2D(e.TEXTURE_2D,1,_e,J.width,J.height):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Ae,null));else if(l.isDataTexture)if(Le.length>0){T&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Le[0].width,Le[0].height);for(let Z=0,z=Le.length;Z<z;Z++)re=Le[Z],T?te&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,oe,Ae,re.data);l.generateMipmaps=!1}else T?(j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height),te&&Xe(l,J,oe,Ae)):t.texImage2D(e.TEXTURE_2D,0,_e,J.width,J.height,0,oe,Ae,J.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){T&&j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,Le[0].width,Le[0].height,J.depth);for(let Z=0,z=Le.length;Z<z;Z++)if(re=Le[Z],l.format!==It)if(oe!==null)if(T){if(te)if(l.layerUpdates.size>0){const de=dr(re.width,re.height,l.format,l.type);for(const we of l.layerUpdates){const Ke=re.data.subarray(we*de/re.data.BYTES_PER_ELEMENT,(we+1)*de/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,we,re.width,re.height,1,oe,Ke)}l.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,J.depth,oe,re.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,_e,re.width,re.height,J.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else T?te&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,J.depth,oe,Ae,re.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,_e,re.width,re.height,J.depth,0,oe,Ae,re.data)}else{T&&j&&t.texStorage2D(e.TEXTURE_2D,ce,_e,Le[0].width,Le[0].height);for(let Z=0,z=Le.length;Z<z;Z++)re=Le[Z],l.format!==It?oe!==null?T?te&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,re.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):T?te&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,_e,re.width,re.height,0,oe,Ae,re.data)}else if(l.isDataArrayTexture)if(T){if(j&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,_e,J.width,J.height,J.depth),te)if(l.layerUpdates.size>0){const Z=dr(J.width,J.height,l.format,l.type);for(const z of l.layerUpdates){const de=J.data.subarray(z*Z/J.data.BYTES_PER_ELEMENT,(z+1)*Z/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,z,J.width,J.height,1,oe,Ae,de)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,Ae,J.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,J.width,J.height,J.depth,0,oe,Ae,J.data);else if(l.isData3DTexture)T?(j&&t.texStorage3D(e.TEXTURE_3D,ce,_e,J.width,J.height,J.depth),te&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,Ae,J.data)):t.texImage3D(e.TEXTURE_3D,0,_e,J.width,J.height,J.depth,0,oe,Ae,J.data);else if(l.isFramebufferTexture){if(j)if(T)t.texStorage2D(e.TEXTURE_2D,ce,_e,J.width,J.height);else{let Z=J.width,z=J.height;for(let de=0;de<ce;de++)t.texImage2D(e.TEXTURE_2D,de,_e,Z,z,0,oe,Ae,null),Z>>=1,z>>=1}}else if(Le.length>0){if(T&&j){const Z=it(Le[0]);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}for(let Z=0,z=Le.length;Z<z;Z++)re=Le[Z],T?te&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe,Ae,re):t.texImage2D(e.TEXTURE_2D,Z,_e,oe,Ae,re);l.generateMipmaps=!1}else if(T){if(j){const Z=it(J);t.texStorage2D(e.TEXTURE_2D,ce,_e,Z.width,Z.height)}te&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Ae,J)}else t.texImage2D(e.TEXTURE_2D,0,_e,oe,Ae,J);d(l)&&c(G),ve.__version=F.version,l.onUpdate&&l.onUpdate(l)}v.__version=l.version}function q(v,l,D){if(l.image.length!==6)return;const G=nt(v,l),K=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,v.__webglTexture,e.TEXTURE0+D);const F=i.get(K);if(K.version!==F.__version||G===!0){t.activeTexture(e.TEXTURE0+D);const ve=ot.getPrimaries(ot.workingColorSpace),ee=l.colorSpace===en?null:ot.getPrimaries(l.colorSpace),he=l.colorSpace===en||ve===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const me=l.isCompressedTexture||l.image[0].isCompressedTexture,J=l.image[0]&&l.image[0].isDataTexture,oe=[];for(let z=0;z<6;z++)!me&&!J?oe[z]=P(l.image[z],!0,a.maxCubemapSize):oe[z]=J?l.image[z].image:l.image[z],oe[z]=lt(l,oe[z]);const Ae=oe[0],_e=r.convert(l.format,l.colorSpace),re=r.convert(l.type),Le=C(l.internalFormat,_e,re,l.colorSpace),T=l.isVideoTexture!==!0,j=F.__version===void 0||G===!0,te=K.dataReady;let ce=O(l,Ae);ze(e.TEXTURE_CUBE_MAP,l);let Z;if(me){T&&j&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Le,Ae.width,Ae.height);for(let z=0;z<6;z++){Z=oe[z].mipmaps;for(let de=0;de<Z.length;de++){const we=Z[de];l.format!==It?_e!==null?T?te&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de,0,0,we.width,we.height,_e,we.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de,Le,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):T?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de,0,0,we.width,we.height,_e,re,we.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de,Le,we.width,we.height,0,_e,re,we.data)}}}else{if(Z=l.mipmaps,T&&j){Z.length>0&&ce++;const z=it(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Le,z.width,z.height)}for(let z=0;z<6;z++)if(J){T?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,oe[z].width,oe[z].height,_e,re,oe[z].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Le,oe[z].width,oe[z].height,0,_e,re,oe[z].data);for(let de=0;de<Z.length;de++){const Ke=Z[de].image[z].image;T?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de+1,0,0,Ke.width,Ke.height,_e,re,Ke.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de+1,Le,Ke.width,Ke.height,0,_e,re,Ke.data)}}else{T?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,_e,re,oe[z]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Le,_e,re,oe[z]);for(let de=0;de<Z.length;de++){const we=Z[de];T?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de+1,0,0,_e,re,we.image[z]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,de+1,Le,_e,re,we.image[z])}}}d(l)&&c(e.TEXTURE_CUBE_MAP),F.__version=K.version,l.onUpdate&&l.onUpdate(l)}v.__version=l.version}function le(v,l,D,G,K,F){const ve=r.convert(D.format,D.colorSpace),ee=r.convert(D.type),he=C(D.internalFormat,ve,ee,D.colorSpace),me=i.get(l),J=i.get(D);if(J.__renderTarget=l,!me.__hasExternalTextures){const oe=Math.max(1,l.width>>F),Ae=Math.max(1,l.height>>F);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,F,he,oe,Ae,l.depth,0,ve,ee,null):t.texImage2D(K,F,he,oe,Ae,0,ve,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,v),pe(l)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,G,K,J.__webglTexture,0,Qe(l)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,G,K,J.__webglTexture,F),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(v,l,D){if(e.bindRenderbuffer(e.RENDERBUFFER,v),l.depthBuffer){const G=l.depthTexture,K=G&&G.isDepthTexture?G.type:null,F=x(l.stencilBuffer,K),ve=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=Qe(l);pe(l)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ee,F,l.width,l.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,F,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,F,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,v)}else{const G=l.textures;for(let K=0;K<G.length;K++){const F=G[K],ve=r.convert(F.format,F.colorSpace),ee=r.convert(F.type),he=C(F.internalFormat,ve,ee,F.colorSpace),me=Qe(l);D&&pe(l)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,me,he,l.width,l.height):pe(l)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,he,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,he,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(v,l){if(l&&l.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,v),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=i.get(l.depthTexture);G.__renderTarget=l,(!G.__webglTexture||l.depthTexture.image.width!==l.width||l.depthTexture.image.height!==l.height)&&(l.depthTexture.image.width=l.width,l.depthTexture.image.height=l.height,l.depthTexture.needsUpdate=!0),$(l.depthTexture,0);const K=G.__webglTexture,F=Qe(l);if(l.depthTexture.format===Si)pe(l)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(l.depthTexture.format===Nn)pe(l)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Oe(v){const l=i.get(v),D=v.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==v.depthTexture){const G=v.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),G){const K=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),l.__depthDisposeCallback=K}l.__boundDepthTexture=G}if(v.depthTexture&&!l.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");const G=v.texture.mipmaps;G&&G.length>0?Ee(l.__webglFramebuffer[0],v):Ee(l.__webglFramebuffer,v)}else if(D){l.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[G]),l.__webglDepthbuffer[G]===void 0)l.__webglDepthbuffer[G]=e.createRenderbuffer(),Ce(l.__webglDepthbuffer[G],v,!1);else{const K=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,F=l.__webglDepthbuffer[G];e.bindRenderbuffer(e.RENDERBUFFER,F),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,F)}}else{const G=v.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),Ce(l.__webglDepthbuffer,v,!1);else{const K=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,F=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,F),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,F)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(v,l,D){const G=i.get(v);l!==void 0&&le(G.__webglFramebuffer,v,v.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&Oe(v)}function M(v){const l=v.texture,D=i.get(v),G=i.get(l);v.addEventListener("dispose",N);const K=v.textures,F=v.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(G.__webglTexture===void 0&&(G.__webglTexture=e.createTexture()),G.__version=l.version,o.memory.textures++),F){D.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(l.mipmaps&&l.mipmaps.length>0){D.__webglFramebuffer[ee]=[];for(let he=0;he<l.mipmaps.length;he++)D.__webglFramebuffer[ee][he]=e.createFramebuffer()}else D.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(l.mipmaps&&l.mipmaps.length>0){D.__webglFramebuffer=[];for(let ee=0;ee<l.mipmaps.length;ee++)D.__webglFramebuffer[ee]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(ve)for(let ee=0,he=K.length;ee<he;ee++){const me=i.get(K[ee]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),o.memory.textures++)}if(v.samples>0&&pe(v)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ee=0;ee<K.length;ee++){const he=K[ee];D.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[ee]);const me=r.convert(he.format,he.colorSpace),J=r.convert(he.type),oe=C(he.internalFormat,me,J,he.colorSpace,v.isXRRenderTarget===!0),Ae=Qe(v);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,oe,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,D.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),v.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(D.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(F){t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture),ze(e.TEXTURE_CUBE_MAP,l);for(let ee=0;ee<6;ee++)if(l.mipmaps&&l.mipmaps.length>0)for(let he=0;he<l.mipmaps.length;he++)le(D.__webglFramebuffer[ee][he],v,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he);else le(D.__webglFramebuffer[ee],v,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);d(l)&&c(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ee=0,he=K.length;ee<he;ee++){const me=K[ee],J=i.get(me);let oe=e.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(oe=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),ze(oe,me),le(D.__webglFramebuffer,v,me,e.COLOR_ATTACHMENT0+ee,oe,0),d(me)&&c(oe)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ee=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,G.__webglTexture),ze(ee,l),l.mipmaps&&l.mipmaps.length>0)for(let he=0;he<l.mipmaps.length;he++)le(D.__webglFramebuffer[he],v,l,e.COLOR_ATTACHMENT0,ee,he);else le(D.__webglFramebuffer,v,l,e.COLOR_ATTACHMENT0,ee,0);d(l)&&c(ee),t.unbindTexture()}v.depthBuffer&&Oe(v)}function Ze(v){const l=v.textures;for(let D=0,G=l.length;D<G;D++){const K=l[D];if(d(K)){const F=U(v),ve=i.get(K).__webglTexture;t.bindTexture(F,ve),c(F),t.unbindTexture()}}}const Pe=[],be=[];function ue(v){if(v.samples>0){if(pe(v)===!1){const l=v.textures,D=v.width,G=v.height;let K=e.COLOR_BUFFER_BIT;const F=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(v),ee=l.length>1;if(ee)for(let me=0;me<l.length;me++)t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const he=v.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<l.length;me++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const J=i.get(l[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,D,G,0,0,D,G,K,e.NEAREST),f===!0&&(Pe.length=0,be.length=0,Pe.push(e.COLOR_ATTACHMENT0+me),v.depthBuffer&&v.resolveDepthBuffer===!1&&(Pe.push(F),be.push(F),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<l.length;me++){t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const J=i.get(l[me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,J,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&f){const l=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function Qe(v){return Math.min(a.maxSamples,v.samples)}function pe(v){const l=i.get(v);return v.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function De(v){const l=o.render.frame;E.get(v)!==l&&(E.set(v,l),v.update())}function lt(v,l){const D=v.colorSpace,G=v.format,K=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||D!==Vn&&D!==en&&(ot.getTransfer(D)===$e?(G!==It||K!==$t)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),l}function it(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(m.width=v.naturalWidth||v.width,m.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(m.width=v.displayWidth,m.height=v.displayHeight):(m.width=v.width,m.height=v.height),m}this.allocateTextureUnit=X,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=ne,this.setTextureCube=H,this.rebindTextures=dt,this.setupRenderTarget=M,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=pe}function Cd(e,n){function t(i,a=en){let r;const o=ot.getTransfer(a);if(i===$t)return e.UNSIGNED_BYTE;if(i===jr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ea)return e.UNSIGNED_SHORT_5_5_5_1;if(i===so)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===co)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lo)return e.BYTE;if(i===fo)return e.SHORT;if(i===Fn)return e.UNSIGNED_SHORT;if(i===na)return e.INT;if(i===Sn)return e.UNSIGNED_INT;if(i===Xt)return e.FLOAT;if(i===Hn)return e.HALF_FLOAT;if(i===uo)return e.ALPHA;if(i===po)return e.RGB;if(i===It)return e.RGBA;if(i===Si)return e.DEPTH_COMPONENT;if(i===Nn)return e.DEPTH_STENCIL;if(i===ho)return e.RED;if(i===ia)return e.RED_INTEGER;if(i===mo)return e.RG;if(i===ra)return e.RG_INTEGER;if(i===aa)return e.RGBA_INTEGER;if(i===$n||i===Zn||i===Qn||i===Jn)if(o===$e)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$n)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$n)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Di||i===yi||i===Ii||i===Ni)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Di)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ii)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ni)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oi||i===Fi||i===Bi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oi||i===Fi)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gi||i===Hi||i===Vi||i===zi||i===Wi||i===ki||i===Xi||i===Yi||i===Ki||i===qi||i===$i||i===Zi||i===Qi||i===Ji)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ki)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ki)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$i)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qi)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ji)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ji||i===er||i===tr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===ji)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===er)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nr||i===ir||i===rr||i===ar)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===nr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ir)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ar)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===En?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const wd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pd=`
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

}`;class Ld{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ta(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Bt({vertexShader:wd,fragmentShader:Pd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ud extends Ca{constructor(n,t){super();const i=this;let a=null,r=1,o=null,s="local-floor",f=1,m=null,E=null,h=null,p=null,_=null,A=null;const P=typeof XRWebGLBinding<"u",d=new Ld,c={},U=t.getContextAttributes();let C=null,x=null;const O=[],L=[],N=new _t;let W=null;const S=new on;S.viewport=new mt;const g=new on;g.viewport=new mt;const w=[S,g],B=new wa;let X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=O[V];return q===void 0&&(q=new Kn,O[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=O[V];return q===void 0&&(q=new Kn,O[V]=q),q.getGripSpace()},this.getHand=function(V){let q=O[V];return q===void 0&&(q=new Kn,O[V]=q),q.getHandSpace()};function $(V){const q=L.indexOf(V.inputSource);if(q===-1)return;const le=O[q];le!==void 0&&(le.update(V.inputSource,V.frame,m||o),le.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){a.removeEventListener("select",$),a.removeEventListener("selectstart",$),a.removeEventListener("selectend",$),a.removeEventListener("squeeze",$),a.removeEventListener("squeezestart",$),a.removeEventListener("squeezeend",$),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",ne);for(let V=0;V<O.length;V++){const q=L[V];q!==null&&(L[V]=null,O[V].disconnect(q))}X=null,Y=null,d.reset();for(const V in c)delete c[V];n.setRenderTarget(C),_=null,p=null,h=null,a=null,x=null,Xe.stop(),i.isPresenting=!1,n.setPixelRatio(W),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||o},this.setReferenceSpace=function(V){m=V},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return h===null&&P&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return A},this.getSession=function(){return a},this.setSession=async function(V){if(a=V,a!==null){if(C=n.getRenderTarget(),a.addEventListener("select",$),a.addEventListener("selectstart",$),a.addEventListener("selectend",$),a.addEventListener("squeeze",$),a.addEventListener("squeezestart",$),a.addEventListener("squeezeend",$),a.addEventListener("end",k),a.addEventListener("inputsourceschange",ne),U.xrCompatible!==!0&&await t.makeXRCompatible(),W=n.getPixelRatio(),n.getSize(N),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,Ee=null;U.depth&&(Ee=U.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=U.stencil?Nn:Si,Ce=U.stencil?En:Sn);const Oe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(Oe),a.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),x=new qt(p.textureWidth,p.textureHeight,{format:It,type:$t,depthTexture:new Qr(p.textureWidth,p.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:U.stencil,colorSpace:n.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const le={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),x=new qt(_.framebufferWidth,_.framebufferHeight,{format:It,type:$t,colorSpace:n.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(f),m=null,o=await a.requestReferenceSpace(s),Xe.setContext(a),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ne(V){for(let q=0;q<V.removed.length;q++){const le=V.removed[q],Ce=L.indexOf(le);Ce>=0&&(L[Ce]=null,O[Ce].disconnect(le))}for(let q=0;q<V.added.length;q++){const le=V.added[q];let Ce=L.indexOf(le);if(Ce===-1){for(let Oe=0;Oe<O.length;Oe++)if(Oe>=L.length){L.push(le),Ce=Oe;break}else if(L[Oe]===null){L[Oe]=le,Ce=Oe;break}if(Ce===-1)break}const Ee=O[Ce];Ee&&Ee.connect(le)}}const H=new Ne,ge=new Ne;function xe(V,q,le){H.setFromMatrixPosition(q.matrixWorld),ge.setFromMatrixPosition(le.matrixWorld);const Ce=H.distanceTo(ge),Ee=q.projectionMatrix.elements,Oe=le.projectionMatrix.elements,dt=Ee[14]/(Ee[10]-1),M=Ee[14]/(Ee[10]+1),Ze=(Ee[9]+1)/Ee[5],Pe=(Ee[9]-1)/Ee[5],be=(Ee[8]-1)/Ee[0],ue=(Oe[8]+1)/Oe[0],Qe=dt*be,pe=dt*ue,De=Ce/(-be+ue),lt=De*-be;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(lt),V.translateZ(De),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ee[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const it=dt+De,v=M+De,l=Qe-lt,D=pe+(Ce-lt),G=Ze*M/v*it,K=Pe*M/v*it;V.projectionMatrix.makePerspective(l,D,G,K,it,v),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Ue(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(a===null)return;let q=V.near,le=V.far;d.texture!==null&&(d.depthNear>0&&(q=d.depthNear),d.depthFar>0&&(le=d.depthFar)),B.near=g.near=S.near=q,B.far=g.far=S.far=le,(X!==B.near||Y!==B.far)&&(a.updateRenderState({depthNear:B.near,depthFar:B.far}),X=B.near,Y=B.far),B.layers.mask=V.layers.mask|6,S.layers.mask=B.layers.mask&3,g.layers.mask=B.layers.mask&5;const Ce=V.parent,Ee=B.cameras;Ue(B,Ce);for(let Oe=0;Oe<Ee.length;Oe++)Ue(Ee[Oe],Ce);Ee.length===2?xe(B,S,g):B.projectionMatrix.copy(S.projectionMatrix),ze(V,B,Ce)};function ze(V,q,le){le===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(le.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Pa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&_===null))return f},this.setFoveation=function(V){f=V,p!==null&&(p.fixedFoveation=V),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(B)},this.getCameraTexture=function(V){return c[V]};let nt=null;function et(V,q){if(E=q.getViewerPose(m||o),A=q,E!==null){const le=E.views;_!==null&&(n.setRenderTargetFramebuffer(x,_.framebuffer),n.setRenderTarget(x));let Ce=!1;le.length!==B.cameras.length&&(B.cameras.length=0,Ce=!0);for(let M=0;M<le.length;M++){const Ze=le[M];let Pe=null;if(_!==null)Pe=_.getViewport(Ze);else{const ue=h.getViewSubImage(p,Ze);Pe=ue.viewport,M===0&&(n.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),n.setRenderTarget(x))}let be=w[M];be===void 0&&(be=new on,be.layers.enable(M),be.viewport=new mt,w[M]=be),be.matrix.fromArray(Ze.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ze.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),M===0&&(B.matrix.copy(be.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ce===!0&&B.cameras.push(be)}const Ee=a.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&P){h=i.getBinding();const M=h.getDepthInformation(le[0]);M&&M.isValid&&M.texture&&d.init(M,a.renderState)}if(Ee&&Ee.includes("camera-access")&&P){n.state.unbindTexture(),h=i.getBinding();for(let M=0;M<le.length;M++){const Ze=le[M].camera;if(Ze){let Pe=c[Ze];Pe||(Pe=new ta,c[Ze]=Pe);const be=h.getCameraImage(Ze);Pe.sourceTexture=be}}}}for(let le=0;le<O.length;le++){const Ce=L[le],Ee=O[le];Ce!==null&&Ee!==void 0&&Ee.update(Ce,q,m||o)}nt&&nt(V,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),A=null}const Xe=new da;Xe.setAnimationLoop(et),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}}const zt=new xi,Dd=new sn;function yd(e,n){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,sa(e)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function a(d,c,U,C,x){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(d,c):c.isMeshToonMaterial?(r(d,c),h(d,c)):c.isMeshPhongMaterial?(r(d,c),E(d,c)):c.isMeshStandardMaterial?(r(d,c),p(d,c),c.isMeshPhysicalMaterial&&_(d,c,x)):c.isMeshMatcapMaterial?(r(d,c),A(d,c)):c.isMeshDepthMaterial?r(d,c):c.isMeshDistanceMaterial?(r(d,c),P(d,c)):c.isMeshNormalMaterial?r(d,c):c.isLineBasicMaterial?(o(d,c),c.isLineDashedMaterial&&s(d,c)):c.isPointsMaterial?f(d,c,U,C):c.isSpriteMaterial?m(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===xt&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===xt&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const U=n.get(c),C=U.envMap,x=U.envMapRotation;C&&(d.envMap.value=C,zt.copy(x),zt.x*=-1,zt.y*=-1,zt.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(zt.y*=-1,zt.z*=-1),d.envMapRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(zt)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function o(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function s(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function f(d,c,U,C){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*U,d.scale.value=C*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function m(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function E(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function h(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function p(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function _(d,c,U){d.ior.value=c.ior,c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===xt&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=U.texture,d.transmissionSamplerSize.value.set(U.width,U.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function A(d,c){c.matcap&&(d.matcap.value=c.matcap)}function P(d,c){const U=n.get(c).light;d.referencePosition.value.setFromMatrixPosition(U.matrixWorld),d.nearDistance.value=U.shadow.camera.near,d.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Id(e,n,t,i){let a={},r={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(U,C){const x=C.program;i.uniformBlockBinding(U,x)}function m(U,C){let x=a[U.id];x===void 0&&(A(U),x=E(U),a[U.id]=x,U.addEventListener("dispose",d));const O=C.program;i.updateUBOMapping(U,O);const L=n.render.frame;r[U.id]!==L&&(p(U),r[U.id]=L)}function E(U){const C=h();U.__bindingPointIndex=C;const x=e.createBuffer(),O=U.__size,L=U.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,O,L),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,x),x}function h(){for(let U=0;U<s;U++)if(o.indexOf(U)===-1)return o.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(U){const C=a[U.id],x=U.uniforms,O=U.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let L=0,N=x.length;L<N;L++){const W=Array.isArray(x[L])?x[L]:[x[L]];for(let S=0,g=W.length;S<g;S++){const w=W[S];if(_(w,L,S,O)===!0){const B=w.__offset,X=Array.isArray(w.value)?w.value:[w.value];let Y=0;for(let $=0;$<X.length;$++){const k=X[$],ne=P(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,B+Y,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,Y),Y+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(U,C,x,O){const L=U.value,N=C+"_"+x;if(O[N]===void 0)return typeof L=="number"||typeof L=="boolean"?O[N]=L:O[N]=L.clone(),!0;{const W=O[N];if(typeof L=="number"||typeof L=="boolean"){if(W!==L)return O[N]=L,!0}else if(W.equals(L)===!1)return W.copy(L),!0}return!1}function A(U){const C=U.uniforms;let x=0;const O=16;for(let N=0,W=C.length;N<W;N++){const S=Array.isArray(C[N])?C[N]:[C[N]];for(let g=0,w=S.length;g<w;g++){const B=S[g],X=Array.isArray(B.value)?B.value:[B.value];for(let Y=0,$=X.length;Y<$;Y++){const k=X[Y],ne=P(k),H=x%O,ge=H%ne.boundary,xe=H+ge;x+=ge,xe!==0&&O-xe<ne.storage&&(x+=O-xe),B.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=ne.storage}}}const L=x%O;return L>0&&(x+=O-L),U.__size=x,U.__cache={},this}function P(U){const C={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(C.boundary=4,C.storage=4):U.isVector2?(C.boundary=8,C.storage=8):U.isVector3||U.isColor?(C.boundary=16,C.storage=12):U.isVector4?(C.boundary=16,C.storage=16):U.isMatrix3?(C.boundary=48,C.storage=48):U.isMatrix4?(C.boundary=64,C.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),C}function d(U){const C=U.target;C.removeEventListener("dispose",d);const x=o.indexOf(C.__bindingPointIndex);o.splice(x,1),e.deleteBuffer(a[C.id]),delete a[C.id],delete r[C.id]}function c(){for(const U in a)e.deleteBuffer(a[U]);o=[],a={},r={}}return{bind:f,update:m,dispose:c}}class Nd{constructor(n={}){const{canvas:t=Ta(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:m=!1,powerPreference:E="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=n;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const A=new Uint32Array(4),P=new Int32Array(4);let d=null,c=null;const U=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let O=!1;this._outputColorSpace=xn;let L=0,N=0,W=null,S=-1,g=null;const w=new mt,B=new mt;let X=null;const Y=new Ve(0);let $=0,k=t.width,ne=t.height,H=1,ge=null,xe=null;const Ue=new mt(0,0,k,ne),ze=new mt(0,0,k,ne);let nt=!1;const et=new Zr;let Xe=!1,V=!1;const q=new sn,le=new Ne,Ce=new mt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function dt(){return W===null?H:1}let M=i;function Ze(u,b){return t.getContext(u,b)}try{const u={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:f,preserveDrawingBuffer:m,powerPreference:E,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Z,!1),M===null){const b="webgl2";if(M=Ze(b,u),M===null)throw Ze(b)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let Pe,be,ue,Qe,pe,De,lt,it,v,l,D,G,K,F,ve,ee,he,me,J,oe,Ae,_e,re,Le;function T(){Pe=new kl(M),Pe.init(),_e=new Cd(M,Pe),be=new Fl(M,Pe,n,_e),ue=new bd(M,Pe),be.reversedDepthBuffer&&p&&ue.buffers.depth.setReversed(!0),Qe=new Kl(M),pe=new ud,De=new Rd(M,Pe,ue,pe,be,_e,Qe),lt=new Gl(x),it=new Wl(x),v=new jo(M),re=new Nl(M,v),l=new Xl(M,v,Qe,re),D=new $l(M,l,v,Qe),J=new ql(M,be,De),ee=new Bl(pe),G=new dd(x,lt,it,Pe,be,re,ee),K=new yd(x,pe),F=new hd,ve=new Sd(Pe),me=new Il(x,lt,it,ue,D,_,f),he=new Td(x,D,be),Le=new Id(M,Qe,be,ue),oe=new Ol(M,Pe,Qe),Ae=new Yl(M,Pe,Qe),Qe.programs=G.programs,x.capabilities=be,x.extensions=Pe,x.properties=pe,x.renderLists=F,x.shadowMap=he,x.state=ue,x.info=Qe}T();const j=new Ud(x,M);this.xr=j,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const u=Pe.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=Pe.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(u){u!==void 0&&(H=u,this.setSize(k,ne,!1))},this.getSize=function(u){return u.set(k,ne)},this.setSize=function(u,b,y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=u,ne=b,t.width=Math.floor(u*H),t.height=Math.floor(b*H),y===!0&&(t.style.width=u+"px",t.style.height=b+"px"),this.setViewport(0,0,u,b)},this.getDrawingBufferSize=function(u){return u.set(k*H,ne*H).floor()},this.setDrawingBufferSize=function(u,b,y){k=u,ne=b,H=y,t.width=Math.floor(u*y),t.height=Math.floor(b*y),this.setViewport(0,0,u,b)},this.getCurrentViewport=function(u){return u.copy(w)},this.getViewport=function(u){return u.copy(Ue)},this.setViewport=function(u,b,y,I){u.isVector4?Ue.set(u.x,u.y,u.z,u.w):Ue.set(u,b,y,I),ue.viewport(w.copy(Ue).multiplyScalar(H).round())},this.getScissor=function(u){return u.copy(ze)},this.setScissor=function(u,b,y,I){u.isVector4?ze.set(u.x,u.y,u.z,u.w):ze.set(u,b,y,I),ue.scissor(B.copy(ze).multiplyScalar(H).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(u){ue.setScissorTest(nt=u)},this.setOpaqueSort=function(u){ge=u},this.setTransparentSort=function(u){xe=u},this.getClearColor=function(u){return u.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(u=!0,b=!0,y=!0){let I=0;if(u){let R=!1;if(W!==null){const Q=W.texture.format;R=Q===aa||Q===ra||Q===ia}if(R){const Q=W.texture.type,ae=Q===$t||Q===Sn||Q===Fn||Q===En||Q===jr||Q===ea,fe=me.getClearColor(),se=me.getClearAlpha(),Te=fe.r,Re=fe.g,Se=fe.b;ae?(A[0]=Te,A[1]=Re,A[2]=Se,A[3]=se,M.clearBufferuiv(M.COLOR,0,A)):(P[0]=Te,P[1]=Re,P[2]=Se,P[3]=se,M.clearBufferiv(M.COLOR,0,P))}else I|=M.COLOR_BUFFER_BIT}b&&(I|=M.DEPTH_BUFFER_BIT),y&&(I|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),me.dispose(),F.dispose(),ve.dispose(),pe.dispose(),lt.dispose(),it.dispose(),D.dispose(),re.dispose(),Le.dispose(),G.dispose(),j.dispose(),j.removeEventListener("sessionstart",wt),j.removeEventListener("sessionend",bi),Gt.stop()};function te(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const u=Qe.autoReset,b=he.enabled,y=he.autoUpdate,I=he.needsUpdate,R=he.type;T(),Qe.autoReset=u,he.enabled=b,he.autoUpdate=y,he.needsUpdate=I,he.type=R}function Z(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function z(u){const b=u.target;b.removeEventListener("dispose",z),de(b)}function de(u){we(u),pe.remove(u)}function we(u){const b=pe.get(u).programs;b!==void 0&&(b.forEach(function(y){G.releaseProgram(y)}),u.isShaderMaterial&&G.releaseShaderCache(u))}this.renderBufferDirect=function(u,b,y,I,R,Q){b===null&&(b=Ee);const ae=R.isMesh&&R.matrixWorld.determinant()<0,fe=ga(u,b,y,I,R);ue.setMaterial(I,ae);let se=y.index,Te=1;if(I.wireframe===!0){if(se=l.getWireframeAttribute(y),se===void 0)return;Te=2}const Re=y.drawRange,Se=y.attributes.position;let Ie=Re.start*Te,ke=(Re.start+Re.count)*Te;Q!==null&&(Ie=Math.max(Ie,Q.start*Te),ke=Math.min(ke,(Q.start+Q.count)*Te)),se!==null?(Ie=Math.max(Ie,0),ke=Math.min(ke,se.count)):Se!=null&&(Ie=Math.max(Ie,0),ke=Math.min(ke,Se.count));const tt=ke-Ie;if(tt<0||tt===1/0)return;re.setup(R,I,fe,y,se);let qe,Ye=oe;if(se!==null&&(qe=v.get(se),Ye=Ae,Ye.setIndex(qe)),R.isMesh)I.wireframe===!0?(ue.setLineWidth(I.wireframeLinewidth*dt()),Ye.setMode(M.LINES)):Ye.setMode(M.TRIANGLES);else if(R.isLine){let Me=I.linewidth;Me===void 0&&(Me=1),ue.setLineWidth(Me*dt()),R.isLineSegments?Ye.setMode(M.LINES):R.isLineLoop?Ye.setMode(M.LINE_LOOP):Ye.setMode(M.LINE_STRIP)}else R.isPoints?Ye.setMode(M.POINTS):R.isSprite&&Ye.setMode(M.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)si("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Ye.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const Me=R._multiDrawStarts,Je=R._multiDrawCounts,Ge=R._multiDrawCount,gt=se?v.get(se).bytesPerElement:1,Jt=pe.get(I).currentProgram.getUniforms();for(let vt=0;vt<Ge;vt++)Jt.setValue(M,"_gl_DrawID",vt),Ye.render(Me[vt]/gt,Je[vt])}else if(R.isInstancedMesh)Ye.renderInstances(Ie,tt,R.count);else if(y.isInstancedBufferGeometry){const Me=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,Je=Math.min(y.instanceCount,Me);Ye.renderInstances(Ie,tt,Je)}else Ye.render(Ie,tt)};function Ke(u,b,y){u.transparent===!0&&u.side===Mt&&u.forceSinglePass===!1?(u.side=xt,u.needsUpdate=!0,An(u,b,y),u.side=gn,u.needsUpdate=!0,An(u,b,y),u.side=Mt):An(u,b,y)}this.compile=function(u,b,y=null){y===null&&(y=u),c=ve.get(y),c.init(b),C.push(c),y.traverseVisible(function(R){R.isLight&&R.layers.test(b.layers)&&(c.pushLight(R),R.castShadow&&c.pushShadow(R))}),u!==y&&u.traverseVisible(function(R){R.isLight&&R.layers.test(b.layers)&&(c.pushLight(R),R.castShadow&&c.pushShadow(R))}),c.setupLights();const I=new Set;return u.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const Q=R.material;if(Q)if(Array.isArray(Q))for(let ae=0;ae<Q.length;ae++){const fe=Q[ae];Ke(fe,y,R),I.add(fe)}else Ke(Q,y,R),I.add(Q)}),c=C.pop(),I},this.compileAsync=function(u,b,y=null){const I=this.compile(u,b,y);return new Promise(R=>{function Q(){if(I.forEach(function(ae){pe.get(ae).currentProgram.isReady()&&I.delete(ae)}),I.size===0){R(u);return}setTimeout(Q,10)}Pe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let We=null;function Ut(u){We&&We(u)}function wt(){Gt.stop()}function bi(){Gt.start()}const Gt=new da;Gt.setAnimationLoop(Ut),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(u){We=u,j.setAnimationLoop(u),u===null?Gt.stop():Gt.start()},j.addEventListener("sessionstart",wt),j.addEventListener("sessionend",bi),this.render=function(u,b){if(b!==void 0&&b.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(b),b=j.getCamera()),u.isScene===!0&&u.onBeforeRender(x,u,b,W),c=ve.get(u,C.length),c.init(b),C.push(c),q.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),et.setFromProjectionMatrix(q,Ui,b.reversedDepth),V=this.localClippingEnabled,Xe=ee.init(this.clippingPlanes,V),d=F.get(u,U.length),d.init(),U.push(d),j.enabled===!0&&j.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&Xn(Q,b,-1/0,x.sortObjects)}Xn(u,b,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(ge,xe),Oe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Oe&&me.addToRenderList(d,u),this.info.render.frame++,Xe===!0&&ee.beginShadows();const y=c.state.shadowsArray;he.render(y,u,b),Xe===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const I=d.opaque,R=d.transmissive;if(c.setupLights(),b.isArrayCamera){const Q=b.cameras;if(R.length>0)for(let ae=0,fe=Q.length;ae<fe;ae++){const se=Q[ae];Ci(I,R,u,se)}Oe&&me.render(u);for(let ae=0,fe=Q.length;ae<fe;ae++){const se=Q[ae];Ri(d,u,se,se.viewport)}}else R.length>0&&Ci(I,R,u,b),Oe&&me.render(u),Ri(d,u,b);W!==null&&N===0&&(De.updateMultisampleRenderTarget(W),De.updateRenderTargetMipmap(W)),u.isScene===!0&&u.onAfterRender(x,u,b),re.resetDefaultState(),S=-1,g=null,C.pop(),C.length>0?(c=C[C.length-1],Xe===!0&&ee.setGlobalState(x.clippingPlanes,c.state.camera)):c=null,U.pop(),U.length>0?d=U[U.length-1]:d=null};function Xn(u,b,y,I){if(u.visible===!1)return;if(u.layers.test(b.layers)){if(u.isGroup)y=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(b);else if(u.isLight)c.pushLight(u),u.castShadow&&c.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||et.intersectsSprite(u)){I&&Ce.setFromMatrixPosition(u.matrixWorld).applyMatrix4(q);const ae=D.update(u),fe=u.material;fe.visible&&d.push(u,ae,fe,y,Ce.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||et.intersectsObject(u))){const ae=D.update(u),fe=u.material;if(I&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),Ce.copy(u.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ce.copy(ae.boundingSphere.center)),Ce.applyMatrix4(u.matrixWorld).applyMatrix4(q)),Array.isArray(fe)){const se=ae.groups;for(let Te=0,Re=se.length;Te<Re;Te++){const Se=se[Te],Ie=fe[Se.materialIndex];Ie&&Ie.visible&&d.push(u,ae,Ie,y,Ce.z,Se)}}else fe.visible&&d.push(u,ae,fe,y,Ce.z,null)}}const Q=u.children;for(let ae=0,fe=Q.length;ae<fe;ae++)Xn(Q[ae],b,y,I)}function Ri(u,b,y,I){const R=u.opaque,Q=u.transmissive,ae=u.transparent;c.setupLightsView(y),Xe===!0&&ee.setGlobalState(x.clippingPlanes,y),I&&ue.viewport(w.copy(I)),R.length>0&&Tn(R,b,y),Q.length>0&&Tn(Q,b,y),ae.length>0&&Tn(ae,b,y),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ci(u,b,y,I){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[I.id]===void 0&&(c.state.transmissionRenderTarget[I.id]=new qt(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Hn:$t,minFilter:pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const Q=c.state.transmissionRenderTarget[I.id],ae=I.viewport||w;Q.setSize(ae.z*x.transmissionResolutionScale,ae.w*x.transmissionResolutionScale);const fe=x.getRenderTarget(),se=x.getActiveCubeFace(),Te=x.getActiveMipmapLevel();x.setRenderTarget(Q),x.getClearColor(Y),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Oe&&me.render(y);const Re=x.toneMapping;x.toneMapping=Nt;const Se=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),c.setupLightsView(I),Xe===!0&&ee.setGlobalState(x.clippingPlanes,I),Tn(u,y,I),De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ke=0,tt=b.length;ke<tt;ke++){const qe=b[ke],Ye=qe.object,Me=qe.geometry,Je=qe.material,Ge=qe.group;if(Je.side===Mt&&Ye.layers.test(I.layers)){const gt=Je.side;Je.side=xt,Je.needsUpdate=!0,wi(Ye,y,I,Me,Je,Ge),Je.side=gt,Je.needsUpdate=!0,Ie=!0}}Ie===!0&&(De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q))}x.setRenderTarget(fe,se,Te),x.setClearColor(Y,$),Se!==void 0&&(I.viewport=Se),x.toneMapping=Re}function Tn(u,b,y){const I=b.isScene===!0?b.overrideMaterial:null;for(let R=0,Q=u.length;R<Q;R++){const ae=u[R],fe=ae.object,se=ae.geometry,Te=ae.group;let Re=ae.material;Re.allowOverride===!0&&I!==null&&(Re=I),fe.layers.test(y.layers)&&wi(fe,b,y,se,Re,Te)}}function wi(u,b,y,I,R,Q){u.onBeforeRender(x,b,y,I,R,Q),u.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),R.onBeforeRender(x,b,y,I,u,Q),R.transparent===!0&&R.side===Mt&&R.forceSinglePass===!1?(R.side=xt,R.needsUpdate=!0,x.renderBufferDirect(y,b,I,R,u,Q),R.side=gn,R.needsUpdate=!0,x.renderBufferDirect(y,b,I,R,u,Q),R.side=Mt):x.renderBufferDirect(y,b,I,R,u,Q),u.onAfterRender(x,b,y,I,R,Q)}function An(u,b,y){b.isScene!==!0&&(b=Ee);const I=pe.get(u),R=c.state.lights,Q=c.state.shadowsArray,ae=R.state.version,fe=G.getParameters(u,R.state,Q,b,y),se=G.getProgramCacheKey(fe);let Te=I.programs;I.environment=u.isMeshStandardMaterial?b.environment:null,I.fog=b.fog,I.envMap=(u.isMeshStandardMaterial?it:lt).get(u.envMap||I.environment),I.envMapRotation=I.environment!==null&&u.envMap===null?b.environmentRotation:u.envMapRotation,Te===void 0&&(u.addEventListener("dispose",z),Te=new Map,I.programs=Te);let Re=Te.get(se);if(Re!==void 0){if(I.currentProgram===Re&&I.lightsStateVersion===ae)return Li(u,fe),Re}else fe.uniforms=G.getUniforms(u),u.onBeforeCompile(fe,x),Re=G.acquireProgram(fe,se),Te.set(se,Re),I.uniforms=fe.uniforms;const Se=I.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Se.clippingPlanes=ee.uniform),Li(u,fe),I.needsLights=Ea(u),I.lightsStateVersion=ae,I.needsLights&&(Se.ambientLightColor.value=R.state.ambient,Se.lightProbe.value=R.state.probe,Se.directionalLights.value=R.state.directional,Se.directionalLightShadows.value=R.state.directionalShadow,Se.spotLights.value=R.state.spot,Se.spotLightShadows.value=R.state.spotShadow,Se.rectAreaLights.value=R.state.rectArea,Se.ltc_1.value=R.state.rectAreaLTC1,Se.ltc_2.value=R.state.rectAreaLTC2,Se.pointLights.value=R.state.point,Se.pointLightShadows.value=R.state.pointShadow,Se.hemisphereLights.value=R.state.hemi,Se.directionalShadowMap.value=R.state.directionalShadowMap,Se.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Se.spotShadowMap.value=R.state.spotShadowMap,Se.spotLightMatrix.value=R.state.spotLightMatrix,Se.spotLightMap.value=R.state.spotLightMap,Se.pointShadowMap.value=R.state.pointShadowMap,Se.pointShadowMatrix.value=R.state.pointShadowMatrix),I.currentProgram=Re,I.uniformsList=null,Re}function Pi(u){if(u.uniformsList===null){const b=u.currentProgram.getUniforms();u.uniformsList=Un.seqWithValue(b.seq,u.uniforms)}return u.uniformsList}function Li(u,b){const y=pe.get(u);y.outputColorSpace=b.outputColorSpace,y.batching=b.batching,y.batchingColor=b.batchingColor,y.instancing=b.instancing,y.instancingColor=b.instancingColor,y.instancingMorph=b.instancingMorph,y.skinning=b.skinning,y.morphTargets=b.morphTargets,y.morphNormals=b.morphNormals,y.morphColors=b.morphColors,y.morphTargetsCount=b.morphTargetsCount,y.numClippingPlanes=b.numClippingPlanes,y.numIntersection=b.numClipIntersection,y.vertexAlphas=b.vertexAlphas,y.vertexTangents=b.vertexTangents,y.toneMapping=b.toneMapping}function ga(u,b,y,I,R){b.isScene!==!0&&(b=Ee),De.resetTextureUnits();const Q=b.fog,ae=I.isMeshStandardMaterial?b.environment:null,fe=W===null?x.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Vn,se=(I.isMeshStandardMaterial?it:lt).get(I.envMap||ae),Te=I.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Re=!!y.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Se=!!y.morphAttributes.position,Ie=!!y.morphAttributes.normal,ke=!!y.morphAttributes.color;let tt=Nt;I.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(tt=x.toneMapping);const qe=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,Ye=qe!==void 0?qe.length:0,Me=pe.get(I),Je=c.state.lights;if(Xe===!0&&(V===!0||u!==g)){const ut=u===g&&I.id===S;ee.setState(I,u,ut)}let Ge=!1;I.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Je.state.version||Me.outputColorSpace!==fe||R.isBatchedMesh&&Me.batching===!1||!R.isBatchedMesh&&Me.batching===!0||R.isBatchedMesh&&Me.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Me.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Me.instancing===!1||!R.isInstancedMesh&&Me.instancing===!0||R.isSkinnedMesh&&Me.skinning===!1||!R.isSkinnedMesh&&Me.skinning===!0||R.isInstancedMesh&&Me.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Me.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Me.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Me.instancingMorph===!1&&R.morphTexture!==null||Me.envMap!==se||I.fog===!0&&Me.fog!==Q||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ee.numPlanes||Me.numIntersection!==ee.numIntersection)||Me.vertexAlphas!==Te||Me.vertexTangents!==Re||Me.morphTargets!==Se||Me.morphNormals!==Ie||Me.morphColors!==ke||Me.toneMapping!==tt||Me.morphTargetsCount!==Ye)&&(Ge=!0):(Ge=!0,Me.__version=I.version);let gt=Me.currentProgram;Ge===!0&&(gt=An(I,b,R));let Jt=!1,vt=!1,fn=!1;const je=gt.getUniforms(),Tt=Me.uniforms;if(ue.useProgram(gt.program)&&(Jt=!0,vt=!0,fn=!0),I.id!==S&&(S=I.id,vt=!0),Jt||g!==u){ue.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),je.setValue(M,"projectionMatrix",u.projectionMatrix),je.setValue(M,"viewMatrix",u.matrixWorldInverse);const pt=je.map.cameraPosition;pt!==void 0&&pt.setValue(M,le.setFromMatrixPosition(u.matrixWorld)),be.logarithmicDepthBuffer&&je.setValue(M,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&je.setValue(M,"isOrthographic",u.isOrthographicCamera===!0),g!==u&&(g=u,vt=!0,fn=!0)}if(R.isSkinnedMesh){je.setOptional(M,R,"bindMatrix"),je.setOptional(M,R,"bindMatrixInverse");const ut=R.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),je.setValue(M,"boneTexture",ut.boneTexture,De))}R.isBatchedMesh&&(je.setOptional(M,R,"batchingTexture"),je.setValue(M,"batchingTexture",R._matricesTexture,De),je.setOptional(M,R,"batchingIdTexture"),je.setValue(M,"batchingIdTexture",R._indirectTexture,De),je.setOptional(M,R,"batchingColorTexture"),R._colorsTexture!==null&&je.setValue(M,"batchingColorTexture",R._colorsTexture,De));const At=y.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&J.update(R,y,gt),(vt||Me.receiveShadow!==R.receiveShadow)&&(Me.receiveShadow=R.receiveShadow,je.setValue(M,"receiveShadow",R.receiveShadow)),I.isMeshGouraudMaterial&&I.envMap!==null&&(Tt.envMap.value=se,Tt.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),I.isMeshStandardMaterial&&I.envMap===null&&b.environment!==null&&(Tt.envMapIntensity.value=b.environmentIntensity),vt&&(je.setValue(M,"toneMappingExposure",x.toneMappingExposure),Me.needsLights&&va(Tt,fn),Q&&I.fog===!0&&K.refreshFogUniforms(Tt,Q),K.refreshMaterialUniforms(Tt,I,H,ne,c.state.transmissionRenderTarget[u.id]),Un.upload(M,Pi(Me),Tt,De)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Un.upload(M,Pi(Me),Tt,De),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&je.setValue(M,"center",R.center),je.setValue(M,"modelViewMatrix",R.modelViewMatrix),je.setValue(M,"normalMatrix",R.normalMatrix),je.setValue(M,"modelMatrix",R.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const ut=I.uniformsGroups;for(let pt=0,Yn=ut.length;pt<Yn;pt++){const Ht=ut[pt];Le.update(Ht,gt),Le.bind(Ht,gt)}}return gt}function va(u,b){u.ambientLightColor.needsUpdate=b,u.lightProbe.needsUpdate=b,u.directionalLights.needsUpdate=b,u.directionalLightShadows.needsUpdate=b,u.pointLights.needsUpdate=b,u.pointLightShadows.needsUpdate=b,u.spotLights.needsUpdate=b,u.spotLightShadows.needsUpdate=b,u.rectAreaLights.needsUpdate=b,u.hemisphereLights.needsUpdate=b}function Ea(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(u,b,y){const I=pe.get(u);I.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),pe.get(u.texture).__webglTexture=b,pe.get(u.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:y,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,b){const y=pe.get(u);y.__webglFramebuffer=b,y.__useDefaultFramebuffer=b===void 0};const Sa=M.createFramebuffer();this.setRenderTarget=function(u,b=0,y=0){W=u,L=b,N=y;let I=!0,R=null,Q=!1,ae=!1;if(u){const se=pe.get(u);if(se.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(M.FRAMEBUFFER,null),I=!1;else if(se.__webglFramebuffer===void 0)De.setupRenderTarget(u);else if(se.__hasExternalTextures)De.rebindTextures(u,pe.get(u.texture).__webglTexture,pe.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Se=u.depthTexture;if(se.__boundDepthTexture!==Se){if(Se!==null&&pe.has(Se)&&(u.width!==Se.image.width||u.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(u)}}const Te=u.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ae=!0);const Re=pe.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(Re[b])?R=Re[b][y]:R=Re[b],Q=!0):u.samples>0&&De.useMultisampledRTT(u)===!1?R=pe.get(u).__webglMultisampledFramebuffer:Array.isArray(Re)?R=Re[y]:R=Re,w.copy(u.viewport),B.copy(u.scissor),X=u.scissorTest}else w.copy(Ue).multiplyScalar(H).floor(),B.copy(ze).multiplyScalar(H).floor(),X=nt;if(y!==0&&(R=Sa),ue.bindFramebuffer(M.FRAMEBUFFER,R)&&I&&ue.drawBuffers(u,R),ue.viewport(w),ue.scissor(B),ue.setScissorTest(X),Q){const se=pe.get(u.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+b,se.__webglTexture,y)}else if(ae){const se=b;for(let Te=0;Te<u.textures.length;Te++){const Re=pe.get(u.textures[Te]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Te,Re.__webglTexture,y,se)}}else if(u!==null&&y!==0){const se=pe.get(u.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,se.__webglTexture,y)}S=-1},this.readRenderTargetPixels=function(u,b,y,I,R,Q,ae,fe=0){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=pe.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&ae!==void 0&&(se=se[ae]),se){ue.bindFramebuffer(M.FRAMEBUFFER,se);try{const Te=u.textures[fe],Re=Te.format,Se=Te.type;if(!be.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=u.width-I&&y>=0&&y<=u.height-R&&(u.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+fe),M.readPixels(b,y,I,R,_e.convert(Re),_e.convert(Se),Q))}finally{const Te=W!==null?pe.get(W).__webglFramebuffer:null;ue.bindFramebuffer(M.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(u,b,y,I,R,Q,ae,fe=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=pe.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&ae!==void 0&&(se=se[ae]),se)if(b>=0&&b<=u.width-I&&y>=0&&y<=u.height-R){ue.bindFramebuffer(M.FRAMEBUFFER,se);const Te=u.textures[fe],Re=Te.format,Se=Te.type;if(!be.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Ie),M.bufferData(M.PIXEL_PACK_BUFFER,Q.byteLength,M.STREAM_READ),u.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+fe),M.readPixels(b,y,I,R,_e.convert(Re),_e.convert(Se),0);const ke=W!==null?pe.get(W).__webglFramebuffer:null;ue.bindFramebuffer(M.FRAMEBUFFER,ke);const tt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await ba(M,tt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ie),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Q),M.deleteBuffer(Ie),M.deleteSync(tt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,b=null,y=0){const I=Math.pow(2,-y),R=Math.floor(u.image.width*I),Q=Math.floor(u.image.height*I),ae=b!==null?b.x:0,fe=b!==null?b.y:0;De.setTexture2D(u,0),M.copyTexSubImage2D(M.TEXTURE_2D,y,0,0,ae,fe,R,Q),ue.unbindTexture()};const Ma=M.createFramebuffer(),xa=M.createFramebuffer();this.copyTextureToTexture=function(u,b,y=null,I=null,R=0,Q=null){Q===null&&(R!==0?(si("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=R,R=0):Q=0);let ae,fe,se,Te,Re,Se,Ie,ke,tt;const qe=u.isCompressedTexture?u.mipmaps[Q]:u.image;if(y!==null)ae=y.max.x-y.min.x,fe=y.max.y-y.min.y,se=y.isBox3?y.max.z-y.min.z:1,Te=y.min.x,Re=y.min.y,Se=y.isBox3?y.min.z:0;else{const At=Math.pow(2,-R);ae=Math.floor(qe.width*At),fe=Math.floor(qe.height*At),u.isDataArrayTexture?se=qe.depth:u.isData3DTexture?se=Math.floor(qe.depth*At):se=1,Te=0,Re=0,Se=0}I!==null?(Ie=I.x,ke=I.y,tt=I.z):(Ie=0,ke=0,tt=0);const Ye=_e.convert(b.format),Me=_e.convert(b.type);let Je;b.isData3DTexture?(De.setTexture3D(b,0),Je=M.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(De.setTexture2DArray(b,0),Je=M.TEXTURE_2D_ARRAY):(De.setTexture2D(b,0),Je=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,b.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,b.unpackAlignment);const Ge=M.getParameter(M.UNPACK_ROW_LENGTH),gt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Jt=M.getParameter(M.UNPACK_SKIP_PIXELS),vt=M.getParameter(M.UNPACK_SKIP_ROWS),fn=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,qe.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,qe.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Te),M.pixelStorei(M.UNPACK_SKIP_ROWS,Re),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Se);const je=u.isDataArrayTexture||u.isData3DTexture,Tt=b.isDataArrayTexture||b.isData3DTexture;if(u.isDepthTexture){const At=pe.get(u),ut=pe.get(b),pt=pe.get(At.__renderTarget),Yn=pe.get(ut.__renderTarget);ue.bindFramebuffer(M.READ_FRAMEBUFFER,pt.__webglFramebuffer),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Ht=0;Ht<se;Ht++)je&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,pe.get(u).__webglTexture,R,Se+Ht),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,pe.get(b).__webglTexture,Q,tt+Ht)),M.blitFramebuffer(Te,Re,ae,fe,Ie,ke,ae,fe,M.DEPTH_BUFFER_BIT,M.NEAREST);ue.bindFramebuffer(M.READ_FRAMEBUFFER,null),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(R!==0||u.isRenderTargetTexture||pe.has(u)){const At=pe.get(u),ut=pe.get(b);ue.bindFramebuffer(M.READ_FRAMEBUFFER,Ma),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,xa);for(let pt=0;pt<se;pt++)je?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,At.__webglTexture,R,Se+pt):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,At.__webglTexture,R),Tt?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ut.__webglTexture,Q,tt+pt):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ut.__webglTexture,Q),R!==0?M.blitFramebuffer(Te,Re,ae,fe,Ie,ke,ae,fe,M.COLOR_BUFFER_BIT,M.NEAREST):Tt?M.copyTexSubImage3D(Je,Q,Ie,ke,tt+pt,Te,Re,ae,fe):M.copyTexSubImage2D(Je,Q,Ie,ke,Te,Re,ae,fe);ue.bindFramebuffer(M.READ_FRAMEBUFFER,null),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Tt?u.isDataTexture||u.isData3DTexture?M.texSubImage3D(Je,Q,Ie,ke,tt,ae,fe,se,Ye,Me,qe.data):b.isCompressedArrayTexture?M.compressedTexSubImage3D(Je,Q,Ie,ke,tt,ae,fe,se,Ye,qe.data):M.texSubImage3D(Je,Q,Ie,ke,tt,ae,fe,se,Ye,Me,qe):u.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Q,Ie,ke,ae,fe,Ye,Me,qe.data):u.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Q,Ie,ke,qe.width,qe.height,Ye,qe.data):M.texSubImage2D(M.TEXTURE_2D,Q,Ie,ke,ae,fe,Ye,Me,qe);M.pixelStorei(M.UNPACK_ROW_LENGTH,Ge),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,gt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Jt),M.pixelStorei(M.UNPACK_SKIP_ROWS,vt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,fn),Q===0&&b.generateMipmaps&&M.generateMipmap(Je),ue.unbindTexture()},this.initRenderTarget=function(u){pe.get(u).__webglFramebuffer===void 0&&De.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?De.setTextureCube(u,0):u.isData3DTexture?De.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?De.setTexture2DArray(u,0):De.setTexture2D(u,0),ue.unbindTexture()},this.resetState=function(){L=0,N=0,W=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(n),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Od(){const e={haze:{value:new Ve(13217422)},zenith:{value:new Ve(7702931)},light:{value:new Ve(16769704)},sunDir:{value:new Ne(-.72,.24,-.64)},band:{value:0},cover:{value:.3},night:{value:0},time:{value:0}},n=new Bt({side:xt,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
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
}`}),t=new at(new Bn(224,32,14),n);return t.renderOrder=-2,{g:t,uniforms:e}}function mn(e,n=1){const t=new zo().load(e);return t.colorSpace=xn,t.wrapS=t.wrapT=Wn,t.repeat.set(n,n),t.anisotropy=4,t}function Fd(e,n){const t=e.getAttribute("position"),i=e.getAttribute("normal"),a=new Float32Array(t.count*2);for(let r=0;r<t.count;r++){const o=Math.abs(i.getX(r)),s=Math.abs(i.getY(r)),f=Math.abs(i.getZ(r)),m=t.getX(r),E=t.getY(r),h=t.getZ(r);let p=m,_=E;s>.72?(p=m,_=h):o>f&&(p=h),a[r*2]=p/n,a[r*2+1]=_/n}e.setAttribute("uv",new Kt(a,2))}function zr(e){const n=e.children.filter(s=>s instanceof at),t=[],i=[],a=[];for(const s of n){s.updateMatrix();const f=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();f.applyMatrix4(s.matrix);const m=f.getAttribute("position"),E=f.getAttribute("normal"),h=s.material.color;for(let p=0;p<m.count;p++)t.push(m.getX(p),m.getY(p),m.getZ(p)),i.push(E.getX(p),E.getY(p),E.getZ(p)),a.push(h.r,h.g,h.b);f.dispose(),s.geometry.dispose(),s.material.dispose(),e.remove(s)}if(!t.length)return;const r=new Qt;r.setAttribute("position",new Ot(t,3)),r.setAttribute("normal",new Ot(i,3)),r.setAttribute("color",new Ot(a,3));const o=new at(r,new Ct({vertexColors:!0,roughness:.93}));o.castShadow=!0,e.add(o)}function Bd(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");let t=4611;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);n.lineCap="round";for(let r=0;r<14;r++){const o=r/14*Math.PI*2,s=46+i()*62,f=128+Math.cos(o)*s,m=128+Math.sin(o)*s;n.strokeStyle="#514631",n.lineWidth=2,n.beginPath(),n.moveTo(128,130),n.quadraticCurveTo(120+(f-128)*.44,120+(m-128)*.44,f,m),n.stroke();for(let E=0;E<20;E++){const h=.3+i()*.78,p=128+(f-128)*h+(i()-.5)*38,_=130+(m-130)*h+(i()-.5)*36;n.save(),n.translate(p,_),n.rotate(o+i()*2);const A=2.2+i()*4.6;n.fillStyle=["#b78338","#ba8943","#c79448","#977335","#c9a04e","#8f733b","#a66c36","#b48448"][Math.floor(i()*8)],n.beginPath(),n.moveTo(-A,0),n.quadraticCurveTo(0,-A*.8,A*.9,0),n.quadraticCurveTo(-A*.2,A*.65,-A,0),n.fill(),n.restore()}}const a=new Ti(e);return a.colorSpace=xn,a}function Gd(e){const n=[[.41,.1,.41,.53],[.34,.1,.44,.53],[.35,.04,.42,.56],[.32,.08,.51,.55],[.29,.07,.45,.6],[.35,.05,.44,.54]],t=n[e],i=[],a=[],r=[];for(let s=0;s<=12;s++){const f=s/12,m=1.425+f*.45,E=Math.pow(Math.max(.003,Math.sin(f*Math.PI)),.38);for(let h=0;h<=12;h++){const p=h/12,_=(p-.5)*2.65,A=Math.sin(_)*.169*E,P=Math.cos(_)*.177*E;if(i.push(A,m,P+.022),a.push(t[0]+p*t[2],1-(t[1]+(1-f)*t[3])),h<12&&s<12){const d=s*13+h;r.push(d,d+1,d+13,d+1,d+14,d+13)}}}const o=new Qt;return o.setAttribute("position",new Ot(i,3)),o.setAttribute("uv",new Ot(a,2)),o.setIndex(r),o.computeVertexNormals(),new at(o,new Ct({map:mn("/art/resident-"+e+".webp"),roughness:1,side:Mt}))}function _a(){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),t=n.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(22,28,21,.58)"),t.addColorStop(.58,"rgba(21,27,22,.31)"),t.addColorStop(1,"rgba(20,25,20,0)"),n.fillStyle=t,n.fillRect(0,0,64,64),new Ti(e)}function Hd(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},o={},s=e[0].morphTargetsRelative,f=new Qt;let m=0;for(let E=0;E<e.length;++E){const h=e[E];let p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in h.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(h.attributes[_]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(s!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in h.morphAttributes){if(!a.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;o[_]===void 0&&(o[_]=[]),o[_].push(h.morphAttributes[_])}if(n){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;f.addGroup(m,_,E),m+=_}}if(t){let E=0;const h=[];for(let p=0;p<e.length;++p){const _=e[p].index;for(let A=0;A<_.count;++A)h.push(_.getX(A)+E);E+=e[p].attributes.position.count}f.setIndex(h)}for(const E in r){const h=Wr(r[E]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;f.setAttribute(E,h)}for(const E in o){const h=o[E][0].length;if(h===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[E]=[];for(let p=0;p<h;++p){const _=[];for(let P=0;P<o[E].length;++P)_.push(o[E][P][p]);const A=Wr(_);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;f.morphAttributes[E].push(A)}}return f}function Wr(e){let n,t,i,a=-1,r=0;for(let m=0;m<e.length;++m){const E=e[m];if(n===void 0&&(n=E.array.constructor),n!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=E.itemSize),t!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=E.normalized),i!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=E.gpuType),a!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=E.count*t}const o=new n(r),s=new Kt(o,t,i);let f=0;for(let m=0;m<e.length;++m){const E=e[m];if(E.isInterleavedBufferAttribute){const h=f/t;for(let p=0,_=E.count;p<_;p++)for(let A=0;A<t;A++){const P=E.getComponent(p,A);s.setComponent(p+h,A,P)}}else o.set(E.array,f);f+=E.count*t}return a!==void 0&&(s.gpuType=a),s}const Vd=[9589052,9455152,8404784,10377021,6964280],Be=4798509,rt=5783344,Dn=4806746,ft=9602677,St=12819542;let yn=3149;function zd(e=3149){yn=e}function Fe(){return yn=Math.imul(yn,1664525)+1013904223>>>0,yn/4294967296}function kr(e){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#ccc4b9",t.fillRect(0,0,256,256);for(let a=0;a<256;a+=16)for(let r=-32;r<256;r+=32){const o=r+(a%32?16:0),s=Math.floor(152+Fe()*58);t.fillStyle="rgb("+s+","+(s-4)+","+(s-11)+")",t.beginPath(),t.roundRect(o+1,a+1,30,14,e==="roof"?2:5),t.fill(),t.fillStyle="rgba(255,244,218,.26)",t.fillRect(o+4,a+2,23,1)}for(let a=0;a<6200;a++)t.fillStyle=Fe()>.5?"#ffffff10":"#39291f0e",t.fillRect(Fe()*256,Fe()*256,2,1);const i=new Ti(n);return i.wrapS=i.wrapT=Wn,i.colorSpace=xn,i}class yt{constructor(n,t=!1){this.spatial=t,this.mats=n}group=new Et;batches=new Map;lanterns=[];mats;add(n,t,i,a,r,o=0,s=0,f=0,m="plain"){const E=new sn().compose(new Ne(t,i,a),new pr().setFromEuler(new xi(o,s,f)),new Ne(1,1,1));n.applyMatrix4(E),m==="plain"&&[Be,rt,8675391,8477499,8547148,7753780,9005643,7361080].includes(r)&&(m="wood"),m==="plain"&&[12819312,11894879,13287584,9597534,12101766,ft].includes(r)&&(m="plaster"),["wood","plaster","roof"].includes(m)&&Fd(n,m==="wood"?1.45:m==="roof"?3.1:4.7);let h=new Ve(r);m==="roof"&&h.lerp(new Ve(16777215),.7),m==="wood"&&h.lerp(new Ve(16777215),.59),m==="plaster"&&h.lerp(new Ve(16777215),.27);const p=n.getAttribute("position"),_=[];for(let c=0;c<p.count;c++){const U=.96+.04*Math.sin(p.getY(c)*3+t);_.push(h.r*U,h.g*U,h.b*U)}n.setAttribute("color",new Ot(_,3)),n.getAttribute("uv")||n.setAttribute("uv",new Ot(new Float32Array(p.count*2),2));const A=n.index?n.toNonIndexed():n;A!==n&&n.dispose();const P=this.spatial?m+":"+Math.floor(t/32)+":"+Math.floor(a/32):m,d=this.batches.get(P)||[];d.push(A),this.batches.set(P,d)}box(n,t,i,a,r,o,s,f=0,m=0,E=0,h="plain"){this.add(new Rt(a,r,o),n,t,i,s,f,m,E,h)}cyl(n,t,i,a,r,o,s,f=10,m=0,E=0){this.add(new tn(a,r,o,f),n,t,i,s,E,0,m)}beam(n,t,i,a=Be){const r=new Ne(...n),o=new Ne(...t).sub(r),s=new Rt(i,o.length(),i);s.applyQuaternion(new pr().setFromUnitVectors(new Ne(0,1,0),o.clone().normalize())),r.addScaledVector(o,.5),this.add(s,r.x,r.y,r.z,a)}done(){for(const[n,t]of this.batches){const i=new at(Hd(t),this.mats[n.split(":")[0]]);t.forEach(a=>a.dispose()),i.castShadow=n!=="ground",i.receiveShadow=!0,this.group.add(i)}return this.batches.clear(),this.group}}function Wd(e,n,t,i,a,r,o,s){const f=new Qt,m=[];function E(C,x,O){m.push(...C,...x,...O)}const h=[-i/2,0,-a/2],p=[i/2,0,-a/2],_=[0,o,-a/2],A=[-i/2,0,a/2],P=[i/2,0,a/2],d=[0,o,a/2];E(h,_,p),E(A,P,d),f.setAttribute("position",new Ot(m,3)),f.computeVertexNormals(),e.add(f,n,r,t,s);const c=Math.atan2(o,i/2),U=Math.hypot(i/2,o);for(const C of[-1,1])e.box(n+C*i/4,r+o/2,t,U+.7,.22,a+1,Vd[Math.floor(Fe()*5)],0,0,-c*C,"roof");e.box(n,r+o+.08,t,.27,.25,a+1,6897456)}function Xr(e,n,t,i,a,r){e.box(n,t,i,.17,1.52,1.1,rt),e.box(n+a*.1,t,i,.12,1.25,.84,r?15182423:4808801,0,0,0,r?"light":"plain"),e.box(n+a*.18,t,i,.09,.11,1.08,Be),e.box(n+a*.18,t,i,.09,1.4,.08,Be),e.box(n+a*.13,t-.78,i,.35,.13,1.32,rt);for(const o of[-1,1])e.box(n,t,i+o*.69,.13,1.4,.25,4743514)}function Ft(e,n,t,i=0){e.cyl(n,i+.58,t,.43,.48,1.05,8477499,11);for(const a of[.22,.88])e.cyl(n,i+a,t,.485,.485,.07,4276800,11)}function Ei(e,n,t,i=2,a=1){e.box(n,1,t,i,.16,a,8675391);for(const r of[-1,1])for(const o of[-1,1])e.box(n+r*(i/2-.14),.48,t+o*(a/2-.12),.15,.96,.15,Be)}function Mn(e,n,t,i){e.lanterns.push([n,t,i]),e.box(n,t+.4,i,.51,.12,.48,4144179),e.box(n,t,i,.34,.65,.34,16763761,0,0,0,"light"),e.box(n,t-.36,i,.45,.12,.46,Be);for(const a of[-1,1])for(const r of[-1,1])e.box(n+a*.17,t,i+r*.17,.045,.69,.045,Be)}function kd(e,n,t,i,a){e.beam([n,t+.75,i],[n,t+.75,i+.92],.14),e.box(n,t,i+.7,.12,1.03,1.06,[4742741,7487025,4281942][a%3]),e.cyl(n+.09,t,i+.7,.29,.29,.08,St,a%2?8:4,Math.PI/2),e.cyl(n-.09,t,i+.7,.21,.21,.08,St,6,Math.PI/2)}function Yr(e,n,t){const{x:i,z:a,door:r}=n,o=9,s=n.id==="cathedral"?18:10+t%3,f=n.id==="cathedral"?13:5.7+t%3,m=n.id==="cathedral"?6:4.2+t%3*.55,E=n.colour;e.box(i,.45,a,o+.25,.9,s+.2,ft),e.box(i,f/2+.5,a,o,f-1,s,E),e.box(i,f*.72,a,o+.35,f*.51,s+.35,E),Wd(e,i,a,o+.3,s+.4,f,m,E);for(const p of[-1,1]){const _=i+p*(o/2+.22);for(let A=-s/2;A<=s/2+.2;A+=s/4)e.box(_,f/2,a+A,.2,f,.17,Be),A<s/2&&e.beam([_,f*.52,a+A],[_,f-.18,a+A+s/4],.17);for(const A of[1,f*.49,f-.2])e.box(_,A,a,.18,.21,s+.4,Be);for(const A of[-s*.3,0,s*.3])Xr(e,_,f*.72,a+A,p,(t+A)%2<1);for(const A of[-s*.32,s*.32])Xr(e,_,2.1,a+A,p,!1)}for(const p of[a-s/2-.18,a+s/2+.18]){for(const _ of[f*.5,f])e.box(i,_,p,o+.3,.2,.17,Be);for(const _ of[-3,-1.5,0,1.5,3]){const A=m*(1-Math.abs(_)/(o/2));e.box(i+_,f+A/2,p,.17,A+.08,.16,Be)}e.box(i,f+1.4,p,.98,1.15,.22,3753028)}const h=i+r*4.78;e.box(h,1.4,a,.22,2.8,1.65,4274479);for(let p=0;p<5;p++)e.box(h+r*.14,1.36,a-.6+p*.3,.13,2.56,.265,7753780);for(const p of[.67,2.03])e.box(h+r*.25,p,a,.08,.105,1.48,3685431);e.box(h+r*.34,1.32,a+.45,.15,.13,.16,St),e.box(h+r*.4,.12,a,1.1,.24,2.3,ft),Mn(e,h+r*.4,2.75,a+1.35),kd(e,h+r*.65,3.8,a-1.6,t),Ft(e,h+r*.72,a+s*.35),e.box(i+2,f+m*.8,a-2,.94,3.6,.89,9924180),e.box(i+2,f+m*.8+1.8,a-2,1.13,.25,1.05,7361859);for(const p of[-1,1]){const _=a+p*(s/2+.24);e.box(i,f+1.4,_+p*.04,.76,1.01,.12,9858880,0,0,0,"light"),e.box(i,f+1.4,_+p*.13,.09,1.14,.11,Be),e.box(i,f+1.36,_+p*.11,.95,.095,.13,Be);for(const A of[-2.45,2.45])e.box(i+A,f*.7,_,1.14,1.4,.15,rt),e.box(i+A,f*.7,_+p*.095,.88,1.13,.09,6781043),e.box(i+A,f*.7,_+p*.17,.08,1.2,.1,Be),e.box(i+A,f*.7,_+p*.17,.9,.09,.1,Be)}if(["inn","hall","guild","apothecary"].includes(n.id)){const p=i+r*6;for(const _ of[-3.6,0,3.6])e.box(p,.18,a+_,.6,.35,.6,ft),e.box(p,1.75,a+_,.24,3.1,.24,rt),e.beam([p,2.65,a+_],[p,3.4,a+_+.65],.13);e.box(p-r*.7,3.55,a,2.5,.18,8.2,n.id==="inn"?9324082:Dn,0,0,-r*.15),e.box(p,3.28,a,.19,.23,8,Be)}if(n.id==="inn")for(const p of[-2.7,2.5])Mn(e,i+r*6.2,2.65,a+p),e.box(i+r*6.2,2.65,a+p,.42,.55,.42,12209970,0,0,0,"light");if((n.id==="bakery"||n.id==="bath")&&(e.cyl(i+2,f+m-.2,a+2,.65,.83,3.6,9990999,9),e.cyl(i+2,f+m+1.6,a+2,.82,.78,.28,rt,9)),["scribe","weaver","lodgings","widow"].includes(n.id)){const p=i+r*4.85;for(const _ of[-2.5,2.5])e.beam([p,3.2,a+_],[p+r*1.1,4.14,a+_],.18);e.box(p+r*.5,4.05,a,1.4,.2,6.1,Be),e.box(p+r*1.14,4.73,a,.12,.14,6,rt);for(let _=-2.8;_<3;_+=.66)e.box(p+r*1.14,4.42,a+_,.095,.65,.095,rt)}if(n.id==="cathedral")for(const p of[-3.6,3.6])e.box(i+p,9,a+8,4.2,18,4.2,11246976),e.box(i+p,17,a+8,4.7,.45,4.7,Dn),e.cyl(i+p,22.4,a+8,.01,3.3,10.7,Dn,4),e.beam([i+p,27,a+8],[i+p,29,a+8],.12,St),e.beam([i+p-.5,28.5,a+8],[i+p+.5,28.5,a+8],.12,St),e.box(i+p,15,a+10.1,.9,2.1,.15,4278081)}function Kr(e,n,t,i){const a=Math.abs(n)>43;e.cyl(n,i*.34,t,.08,i*.046,i*.68,6705986,7);for(let r=0;r<(a?5:12);r++){const o=r*2.39,s=i*(.12+Fe()*.23),f=n+Math.cos(o)*s,m=t+Math.sin(o)*s,E=i*(.57+Fe()*.35);e.beam([n,i*.36,t],[f,E,m],a?.09:.12,6705986);for(let h=0;h<(a?3:7);h++){const p=i*(.3+Fe()*.23);e.add(new Zt(p,p),f+(Fe()-.5)*.8,E+i*.035+(Fe()-.5)*.7,m+(Fe()-.5)*.8,16116682,(Fe()-.5)*1.8,Fe()*Math.PI,(Fe()-.5)*.7,"foliage")}}}function Xd(e,n,t){const i=t.clone();i.wrapS=i.wrapT=Wn,i.repeat.set(82,92);const a=new at(new Zt(185,210),new Ct({color:12762544,map:i,roughness:.72}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a);const r=new In({map:_a(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(const o of Lt){const s=new at(new Zt(19,22),r);s.rotation.x=-Math.PI/2,s.position.set(o.x+.6,.029,o.z+1),n.add(s)}for(let o=0;o<17;o++){const s=-140+o*18,f=6+Fe()*16,m=new Gn(1,2);m.scale(27,f,17),e.add(m,s,0,-103-Fe()*19,8491136)}for(const o of Lt)Yr(e,o,Lt.indexOf(o));for(let o=0;o<26;o++){let s=o%2?-72:70,f=-78+Math.floor(o/2)*13;Yr(e,{...Lt[o%18],x:s,z:f,id:"outer",door:s<0?1:-1},o)}for(let o=0;o<15;o++){const s=-87+o*12;e.box(s,3,-90,12,6,2.5,ft);for(let f=0;f<5;f++)e.box(s-5+f*2.4,6.45,-90,1.3,1,2.6,ft)}for(const o of[-1,1])e.cyl(o*6,5,75,3,3.7,10,ft,10),e.cyl(o*6,12.5,75,.05,4,5.5,Dn,10),e.box(o*35,3.5,76,54,7,2.6,ft);e.box(0,8.2,75,10,2.8,3.4,ft),e.box(-35,-.02,0,9,.07,198,3235170);for(let o=0;o<330;o++)e.box(-39+Fe()*8,.022,-90+Fe()*180,.1+Fe()*2,.014,.035,8886929);for(const o of[-3,44,-58]){for(let s=0;s<22;s++)e.box(-41+s*.55,.26+Math.sin(s/21*Math.PI)*.32,o,.54,.33,5.2,8547148);for(const s of[-1,1]){e.beam([-41,1.3,o+s*2.4],[-29,1.3,o+s*2.4],.15);for(let f=0;f<5;f++)e.box(-41+f*3,.84,o+s*2.4,.18,1.6,.18,Be)}}for(let o=0;o<6;o++){const s=o<3?-8:7,f=-12+o%3*10;e.box(s,.86,f,3.8,.18,2,8873536);for(const m of[-1,1])for(const E of[-1,1])e.box(s+m*1.82,1.55,f+E*.88,.12,3,.12,Be);for(let m=0;m<7;m++)e.box(s-1.72+m*.57,3.1,f,.59,.09,2.8,m%2?11969665:[7889747,9525824,6519665][o%3],.09);for(let m=0;m<8;m++)e.cyl(s-1.45+m*.42,1.12,f,.13,.17,.28,[10714675,9922114,8210488][m%3],8)}for(let o=0;o<12;o++){const s=-68+o*11,f=o%2?6.2:-6.2;e.beam([f,0,s],[f,4.2,s],.17),e.beam([f,4,s],[f+.8,4,s],.14),Mn(e,f+.7,3.5,s)}for(let o=0;o<100;o++){const s=(Fe()>.5?1:-1)*(55+Fe()*45),f=-93+Fe()*168;Kr(e,s,f,3+Fe()*4)}for(let o=0;o<23;o++){const s=-31+Fe()*11,f=-82+Fe()*11;e.box(s,.53,f,.48,.97,.22,ft,0,Fe()*.4),e.cyl(s,1.04,f,.25,.25,.22,ft,8,Math.PI/2,Math.PI/2)}for(const[o,s,f]of[[-5.8,58,5.1],[9,52,6],[-8,31,5.8],[11,8,4.7],[-19,-10,6],[9,-44,5.3],[-34,-70,5.7],[29,60,4.8],[-18,56,4.3]])Kr(e,o,s,f);for(let o=0;o<165;o++){const s=Fe()*55-22,f=Fe()*135-69;Math.abs(s)<4&&Fe()>.22||e.add(new Wo(.039+Fe()*.061,5),s,.022,f,[12618827,8546621,11497529][o%3],-Math.PI/2,0,Fe()*6)}for(const o of[54,33,-26]){Ei(e,-5.3,o,1.85,.86);for(let f=0;f<3;f++)e.cyl(-5.3-.6+f*.49,1.21,o,.17,.22,.35,9989189,10);Ft(e,-5.3+1.5,o+.4),e.box(-5.3,.26,o+1.8,2.4,.51,.46,rt)}}function Yd(e,n){const t=new yt(n),i=5,a=5;for(let r=0;r<15;r++)t.box(-4.75+r*.68,-.08,0,.66,.15,10,9005643);for(const r of[-1,1]){t.box(r*i,2.2,0,.25,4.4,10,e.colour),t.box(0,2.2,r*a,10,4.4,.25,e.colour);for(let o=-4;o<=4;o+=2)t.box(r*4.82,2.2,o,.24,4.4,.18,rt),t.box(o,2.2,r*4.82,.18,4.4,.24,rt)}t.box(0,4.48,0,10,.2,10,Be);for(let r=-4;r<=4;r+=2)t.box(r,4.25,0,.27,.31,10,Be);Ei(t,0,-2.6,3.5,1.4),Ei(t,2.9,.8,1.7,.8),t.box(0,2.4,-4.8,2.2,2,.1,12433056,0,0,0,"light");for(const r of[-1,0,1])t.box(r,2.4,-4.7,.12,2.1,.12,rt);if(t.box(0,2.4,-4.69,2.15,.12,.1,rt),t.box(-3.1,.55,-1,1.7,.16,.58,rt),t.box(-3.1,.27,-1,.85,.53,.35,Be),Mn(t,-1.5,1.55,-2.7),Ft(t,3.8,3.5),Ft(t,3.8,2.4),t.box(0,1.43,4.78,1.65,2.8,.17,rt),e.kind==="cloth"||e.kind==="bath")t.box(-2.6,1.77,-2.8,.075,2.85,3.1,11971208),t.cyl(.55,1.2,-2.65,.43,.26,.23,10853497,14);else if(["desk","keys","weights"].includes(e.kind)){for(let r=0;r<6;r++)t.box(-.8+r*.27,1.12+r%2*.04,-2.6,.54,.065,.72,r%2?13943190:9136709,0,r*.16);t.cyl(.96,1.23,-2.8,.12,.15,.3,4341297,9)}else if(e.kind==="wheel"||e.kind==="barrels")for(let r=0;r<4;r++)Ft(t,-3.9,-3+r*1.3),t.cyl(.6,1.16,-2.5,.4,.4,.12,ft,16);else for(let r=0;r<9;r++){const o=.22+r%3*.1;t.cyl(-1.25+r*.31,1.1+o/2,-2.55,.105,.17,o,[8413499,10252360,5467746][r%3],9)}if(e.kind==="oven"){t.add(new Bn(1.15,14,9,0,Math.PI*2,0,Math.PI/2),-2.55,1.08,-3.3,9859405),t.box(-2.55,.61,-3.3,2.45,1.2,2.3,ft),t.box(-2.55,.89,-2.14,.95,.61,.09,5849906);for(let r=0;r<4;r++){const o=new Gn(.26,1);o.scale(1.19,.71,.9),t.add(o,-.9+r*.63,1.25,-2.5,11633737)}}if(e.kind==="bell"){t.cyl(-2.8,2.23,-2,.2,.65,.75,9797967,14),t.box(-2.8,2.85,-2,2.1,.2,.24,Be);for(const r of[-1,1])t.box(-2.8+r*.86,1.36,-2,.2,2.72,.2,Be);t.cyl(-1.6,2.1,-2,.03,.03,2.35,9335117,7)}if(e.kind==="jars")for(let r=0;r<3;r++){t.box(3.9,1.3+r*.76,-2,1.4,.12,4.1,Be);for(let o=0;o<6;o++)t.cyl(3.73,1.59+r*.76,-3.45+o*.54,.125,.195,.45,[7831126,9926468,7693133][(o+r)%3],10),t.cyl(3.73,1.84+r*.76,-3.45+o*.54,.1,.11,.08,11639918,8)}if(e.kind==="bath"&&(t.cyl(-2.7,.58,1.2,1.08,.88,1.12,9005643,16),t.cyl(-2.7,1.15,1.2,.95,.95,.02,6850430,16),t.box(-1.2,1.2,1.1,.09,2.4,3.6,12825751)),e.kind==="weights"){t.box(0,1.94,-2.6,.1,1.64,.1,St),t.box(0,2.65,-2.6,2.05,.07,.07,St);for(const r of[-1,1])t.beam([r*.94,2.65,-2.6],[r*.94-.29,1.82,-2.6],.027,St),t.beam([r*.94,2.65,-2.6],[r*.94+.29,1.82,-2.6],.027,St),t.cyl(r*.94,1.8,-2.6,.33,.13,.09,St,12)}if(e.kind==="keys")for(let r=0;r<7;r++){const o=new ko(.09,.025,5,10);t.add(o,-1.7+r*.44,2.05,-4.76,St),t.box(-1.7+r*.44,1.88,-4.74,.043,.19,.035,St),t.box(-1.66+r*.44,1.8,-4.74,.1,.04,.034,St)}if(e.id==="weaver"){t.box(-2.6,1.24,-1.6,2.45,.12,2.4,Be);for(let r=0;r<20;r++)t.beam([-3.65+r*.11,1.39,-.52],[-3.65+r*.11,2.43,-2.65],.03,r%3?7506567:11770486);t.box(-2.6,2.48,-2.65,2.65,.17,.18,rt)}if(e.id==="carver"||e.id==="cooper"){for(let r=0;r<6;r++)t.box(-3.3,1.26,-3.55+r*.27,.17,2.7,.13,9005643,.08,r*.09,.24);for(let r=0;r<4;r++)t.box(-.92+r*.36,1.18,-2.7,.075,.09,.65,8225137)}if((e.id==="lodgings"||e.id==="widow"||e.id==="inn")&&(t.box(-3,.5,1.5,1.64,.8,2.93,Be),t.box(-3,1,1.5,1.6,.25,2.82,11509375),t.box(-3,1.15,2.45,1.45,.21,.56,12958884),t.box(-3,1.16,.93,1.65,.12,1.67,7759962)),e.id==="mortuary"){t.box(.3,.85,-.2,1.1,.15,2.6,Be);const r=new Bn(1,14,9);r.scale(.45,.27,1.15),t.add(r,.3,1,-.2,12630173)}return t}function Kd(e,n){return Math.abs(e)>64||n>72||n<-85||e>-40&&e<-30&&[-3,44,-58].every(t=>Math.abs(n-t)>2.35)?!0:Lt.some(t=>Math.abs(t.x-e)<4.98&&Math.abs(t.z-n)<(t.id==="cathedral"?9.5:5.6+Lt.indexOf(t)%3/2))}function qd(e){return{x:4.45,z:4.45}}const qr=[6636607,6648179,7094844,9200954,4545362,5007204,7565386,6837859,7823430];function $d(e){const n=new Et,t=[12091747,13343608,11634028,13870206][e%4],i=qr[e%qr.length],a=[4668210,5785144,9730894,8484198,8813413,10114099][e%6];function r(h,p,_,A,P,d=n){const c=new at(h,new Ct({color:p,roughness:.94,flatShading:!0}));return c.position.set(_,A,P),d.add(c),c}const o=(h,p,_,A,P,d=n)=>r(new Bn(h,9,7),p,_,A,P,d),s=r(new tn(.235,.34,.87,10),i,0,1.01,0);s.scale.z=.72,r(new tn(.25,.24,.065,10),5587761,0,1.08,0).scale.z=.8,o(e<6?.155:.206,t,0,1.66,0).scale.set(.84,1.12,.88),o(.213,e===0||e===3?12035462:a,0,1.76,-.028).scale.set(.86,.74,.92);for(const h of[-1,1]){if(e<6)continue;o(.025,3156517,h*.071,1.68,.145);const p=r(new Rt(.061,.014,.025),a,h*.072,1.709,.151);p.rotation.z=h*.12,o(.043,t,h*.157,1.65,-.01)}e>=6&&(o(.032,t,0,1.637,.161),r(new Rt(.055,.009,.012),9000519,0,1.576,.149)),r(new tn(.16,.27,.22,9),i,0,1.47,-.01);const E=[];for(const h of[-1,1]){const p=new Et;p.position.set(h*.231,1.41,0),n.add(p),r(new tn(.089,.065,.37,7),i,0,-.165,0,p),o(.067,t,0,-.37,.02,p),E.push(p);const _=new Et;_.position.set(h*.115,.63,0),n.add(_),r(new tn(.079,.067,.47,7),4671551,0,-.2,0,_),o(.112,4274225,0,-.47,.048,_).scale.set(.75,.8,1.4),E.push(_)}for(const h of[-1,1]){const p=r(new Rt(.046,.37,.025),9007693,h*.075,1.25,.182);p.rotation.z=-h*.23,o(.088,a,h*.134,1.67,-.034).scale.set(.6,1.43,.93);for(let A=0;A<3;A++)r(new Xo(.013,.035,2,4),t,h*.017+A*.019-.015,-.427,.02,E[h<0?0:2]);r(new Rt(.019,.3,.02),i,h*.15,.78,.2)}if(e===5){const h=r(new Rt(.29,.3,.16),8872764,.2,.88,.17);h.rotation.z=.13;const p=r(new Rt(.049,.77,.033),7755575,0,1.16,.19);p.rotation.z=.57}e===19&&(o(.18,10180914,.21,1.31,.24).scale.set(.65,1.2,.36),r(new Rt(.065,.29,.07),rt,.22,1.53,.24));for(const h of E)zr(h);return zr(n),e<6&&n.add(Gd(e)),n.scale.setScalar(.91+e%7*.035),n.scale.x*=.88+e%4*.09,{g:n,limbs:E}}const bt=(e,n,t,i,a,r,o,s,f,m,E,h,p,_,A)=>({t:e,az:n,el:t,sun:i,sunPower:a,haze:r,top:o,glow:s,fog:f,fogDensity:m,hemiSky:E,hemiGround:h,hemiPower:p,exposure:_,lamps:A}),Pn=[bt(0,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),bt(300,200,18,10466518,.38,2899020,1121322,3820124,2042936,.014,8032179,2764854,1.2,1.1,1),bt(360,95,2,15902330,.75,13081222,5334911,15970442,9276044,.0125,10135480,4603190,.85,1.1,.5),bt(480,120,14,16765600,1.7,14073504,8363958,16767406,12562072,.0095,16769988,7040870,1.45,1.12,0),bt(720,182,30,16773334,2.45,14273973,8366019,16773592,13222061,.007,16773340,8093810,1.7,1.08,0),bt(960,235,15,16767395,2.15,14467482,8823732,16766364,13152914,.008,16770237,7761758,1.55,1.12,0),bt(1050,255,5,16756066,1.75,14921092,8229796,16756848,13082240,.0092,16765606,7167824,1.3,1.16,.25),bt(1125,268,-2,15764058,.55,13142648,5004920,15899242,9403e3,.0115,13215648,4077622,.95,1.18,.75),bt(1170,280,-9,9412552,.4,5597322,2505306,9074064,4082530,.013,8360890,2961720,1.2,1.15,1),bt(1320,140,24,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1),bt(1440,150,26,10466518,.42,2767435,989736,3360090,1911350,.014,8032179,2764854,1.25,1.1,1)];function nn(e,n,t){const i=(r,o)=>r>>o&255,a=r=>Math.round(i(e,r)+(i(n,r)-i(e,r))*t);return a(16)<<16|a(8)<<8|a(0)}const Zd=(e,n,t)=>e+(n-e)*t;function Qd(e,n,t){let i=(n-e+540)%360-180;return e+i*t}function Jd(e,n){const t=(e%1440+1440)%1440;let i=0;for(;i<Pn.length-2&&Pn[i+1].t<=t;)i++;const a=Pn[i],r=Pn[i+1],o=(t-a.t)/(r.t-a.t),s=o*o*(3-2*o),f={t};for(const m of Object.keys(a))m!=="t"&&(m==="az"?f.az=Qd(a.az,r.az,s):["sun","haze","top","glow","fog","hemiSky","hemiGround"].includes(m)?f[m]=nn(a[m],r[m],s):f[m]=Zd(a[m],r[m],s));return eu(f,n)}const $r=9279388,jd=6253684;function eu(e,n){if(n==="rain"){const t=Math.max(0,Math.min(1,(e.el+4)/12));return{...e,sunPower:e.sunPower*.45,sun:nn(e.sun,13161180,.35),haze:nn(e.haze,$r,.4*t),top:nn(e.top,jd,.55*t),fog:nn(e.fog,$r,.45*t),fogDensity:e.fogDensity*1.45,hemiSky:nn(e.hemiSky,12043209,.4),hemiPower:e.hemiPower*.82,exposure:e.exposure*.97}}return n==="dry"?{...e,el:e.el>0?e.el*.85:e.el,sunPower:e.sunPower*1.12,fogDensity:e.fogDensity*.85,exposure:e.exposure*1.02}:{...e,fogDensity:e.fogDensity*.95}}function tu(e){const n=Math.max(e.el,6)*Math.PI/180,t=e.az*Math.PI/180;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}function nu(e){const n=e.el*Math.PI/180,t=e.az*Math.PI/180;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}class ru{constructor(n,t){this.host=n,this.state=t,zd(),this.renderer=new Nd({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=xn,this.renderer.toneMapping=la,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mi,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,n.append(this.renderer.domElement),this.renderer.domElement.setAttribute("aria-label","Veynholm"),kr("roof"),kr("stone"),this.floorTex=mn("/art/material-3.webp"),this.mats={plain:new Ct({vertexColors:!0,roughness:.91,side:Mt}),roof:new Ct({map:mn("/art/material-2.webp"),vertexColors:!0,roughness:.78}),ground:new Ct({vertexColors:!0,roughness:.85}),light:new Ct({vertexColors:!0,emissive:13799739,emissiveIntensity:.42})},this.mats.wood=new Ct({map:mn("/art/material-1.webp"),vertexColors:!0,roughness:.87}),this.mats.plaster=new Ct({map:mn("/art/material-0.webp"),vertexColors:!0,roughness:.96,side:Mt}),this.mats.foliage=new Ct({map:Bd(),vertexColors:!0,side:Mt,alphaTest:.39,roughness:.96}),this.scene.add(this.sky.g),this.pmrem=new gi(this.renderer);const i=new at(this.sky.g.geometry,this.sky.g.material);this.envScene.add(i),this.scene.background=new Ve(13675141),this.scene.fog=new Yo(12823697,.0085),this.hemi=new Ko(16770758,7439488,1.75),this.scene.add(this.hemi,this.roomLamp);for(let s=0;s<4;s++){const f=new hr(16754768,0,12,1.7);this.lamps.push(f),this.scene.add(f)}this.sun=new qo(16764816,2.25),this.sun.position.set(-75,47,-48),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-95,right:95,top:98,bottom:-99,near:.5,far:260}),this.sun.shadow.normalBias=.065,this.sun.shadow.bias=-15e-5,this.scene.add(this.sun,this.exterior,this.room),this.makeTown();const a=new yt(this.mats);a.box(0,-.12,0,3.8,.24,22,ft),a.box(0,3.24,0,4,.34,22,rt);for(const s of[-1,1]){a.box(s*1.95,1.56,0,.26,3.2,22,ft),a.box(0,1.52,s*10.8,3.85,3.1,.2,ft);for(let f=-9;f<10;f+=3)a.box(s*1.73,1.49,f,.24,3,.26,Be),a.beam([s*1.74,2.4,f],[s*.97,3.1,f],.18,Be),s===1&&a.box(0,3.05,f,3.55,.23,.26,rt)}for(const s of[-1,1]){for(let f=0;f<4;f++)a.box(0,.1+f*.105,s*(8.7+f*.44),1.85,.2+f*.21,.48,ft);a.box(0,1.35,s*10.62,1.78,2.55,.15,Be),Mn(a,-1.69,2.06,s*6.4)}Ft(a,1.2,2.45),Ft(a,1.15,3.52),this.tunnelRoom.add(a.done()),this.scene.add(this.tunnelRoom),this.tunnelRoom.visible=!1;const r=new Float32Array(360*6);for(let s=0;s<r.length;s+=6){let f=(Fe()-.5)*38,m=Fe()*19,E=(Fe()-.5)*38;r.set([f,m,E,f-.045,m+.43,E],s)}const o=new Qt;o.setAttribute("position",new Kt(r,3)),this.rain=new mr(o,new $o({color:15326930,transparent:!0,opacity:.26,depthWrite:!1})),this.scene.add(this.rain),this.actors=jn.map(s=>$d(s.id)),this.actors.forEach(s=>{const f=new at(new Zt(1.05,1.1),new In({map:_a(),transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.038,s.g.add(f),this.scene.add(s.g)}),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(n),this.renderer.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.disposing=!0}),this.renderer.domElement.addEventListener("webglcontextrestored",()=>{this.disposing=!1,this.draw(0)}),this.sync(!0),this.draw(0)}renderer;scene=new _r;exterior=new Et;room=new Et;camera=new on(64,1,.08,280);mats;floorTex;sky=Od();cart=new Et;awning=new Et;dog=new Et;stool=new Et;boat=new Et;actors=[];wheel=new Et;rain;sun;hemi;lamps=[];roomLamp=new hr(16756838,0,11,1.7);townLanterns=[];roomLanterns=[];lastSun=new Ne;pmrem=null;envScene=new _r;envTarget=null;envKey="";ground=null;last="";lastResident="";state;frame=0;distance=0;move={x:0,z:0};keys=new Set;paused=!0;motion=!0;quality=1;sensitivity=1;onPlace=()=>{};onStep=()=>{};disposing=!1;indoor="";walkPhase=0;windowView=new qt(240,192);windowMaterial=new In({map:this.windowView.texture});tunnelRoom=new Et;roomAssets=null;ro=null;resize(){const n=this.host.clientWidth||innerWidth,t=this.host.clientHeight||innerHeight;this.renderer.shadowMap.enabled=this.quality!==0,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality===0?.68:1.4)),this.renderer.setSize(n,t,!1),this.camera.far=this.quality===0?135:280,this.camera.aspect=n/t,this.camera.fov=n<t?Math.min(110,2*Math.atan(Math.tan(40*Math.PI/180)/(n/t))*180/Math.PI):64,this.camera.updateProjectionMatrix()}makeTown(){const n=new yt(this.mats,!0);this.exterior.add(n.group),Xd(n,this.exterior,this.floorTex),this.townLanterns=n.lanterns.slice();let t=0;this.exterior.traverse(h=>{const p=h.geometry;p?.parameters?.width&&p.parameters.width*p.parameters.height>t&&(t=p.parameters.width*p.parameters.height,this.ground=h)});const i=new yt(this.mats);i.box(0,.82,0,1.48,.21,2.6,rt);for(const h of[-1,1])i.box(h*.78,1.18,0,.1,.7,2.6,9005643),i.cyl(h*.91,.59,.22,.57,.57,.14,rt,15,Math.PI/2),i.cyl(h*1.01,.59,.22,.4,.4,.055,9337184,12,Math.PI/2),i.beam([h*.53,.72,-1],[h*.63,.9,-3],.13);Ft(i,0,.55,1),i.box(0,1.12,-.55,1,.42,.9,10718313),this.cart.add(i.done()),this.exterior.add(this.cart);const a=new yt(this.mats),r=ei[0];a.box(0,(r.top+r.bottom)/2,0,3.8,r.top-r.bottom,.045,9926233);for(let h=0;h<7;h++)a.box(-1.72+h*.57,2.7,0,.58,.055,2.6,h%2?10706501:13085571,.17);a.beam([-1.9,0,-1.1],[-1.9,2.95,-1.1],.1),a.beam([1.9,0,-1.1],[1.9,2.95,-1.1],.1),this.awning.add(a.done()),this.awning.position.set(ei[0].x,0,ei[0].z),this.exterior.add(this.awning),n.box(1.4,.57,-7.2,3.8,.18,.7,Be);for(const h of[-1,1])n.box(1.4+h*1.4,.3,-7.2,.22,.6,.6,Be);n.cyl(3.9,.35,-6.8,.51,.39,.66,8477499,12);const o=new yt(this.mats);o.box(0,.7,0,.72,.15,.68,8675391);for(const h of[-1,1])for(const p of[-1,1])o.beam([h*.32,.02,p*.3],[h*.25,.69,p*.24],.1);this.stool.add(o.done()),this.stool.position.set(-11.8,0,21),this.exterior.add(this.stool);const s=new yt(this.mats);s.cyl(0,.1,0,.22,.13,.12,10583117,3),s.beam([0,.14,0],[0,.44,0],.022),this.boat.add(s.done()),this.exterior.add(this.boat);const f=new yt(this.mats),m=new Gn(.28,1);m.scale(.69,.86,1.55),f.add(m,0,.44,0,8873035),f.add(new Gn(.19,1),0,.68,.34,9990222);for(const h of[-1,1])for(const p of[-1,1])f.beam([h*.11,.05,p*.21],[h*.13,.43,p*.21],.08,7361339);f.beam([0,.46,-.36],[0,.7,-.58],.065,7361339),this.dog.add(f.done()),this.exterior.add(this.dog);const E=new yt(this.mats);for(const h of[-.54,.54])for(let p=0;p<20;p++){const _=p*Math.PI/10,A=(p+1)*Math.PI/10;E.beam([h,2.6*Math.cos(_),2.6*Math.sin(_)],[h,2.6*Math.cos(A),2.6*Math.sin(A)],.19),p%2===0&&E.beam([h,0,0],[h,2.6*Math.cos(_),2.6*Math.sin(_)],.13),h>0&&E.box(0,2.65*Math.cos(_),2.65*Math.sin(_),1.5,.42,.18,7361080,_)}this.wheel.add(E.done()),this.wheel.position.set(-41.4,2.6,-7.2),this.exterior.add(this.wheel),n.done()}makeRoom(n){this.roomAssets&&(this.room.remove(this.roomAssets),this.roomAssets.traverse(f=>{f instanceof at&&f.geometry.dispose()}));const t=Yd(n,this.mats);this.roomLanterns=t.lanterns.map(([f,m,E])=>[f+n.x,m,E+n.z]);const i=new on(67,1.25,.1,180);i.position.set(n.x,2.4,n.z-(n.id==="cathedral"?10:6.7)),i.lookAt(n.x-.9,3.8,i.position.z-21);const a=this.renderer.getRenderTarget(),r=this.exterior.visible,o=this.sky.g.visible;this.room.visible=!1,this.exterior.visible=!0,this.sky.g.visible=!0,this.renderer.setRenderTarget(this.windowView),this.renderer.render(this.scene,i),this.renderer.setRenderTarget(a),this.exterior.visible=r,this.sky.g.visible=o,this.room.visible=!0;const s=new at(new Zt(2.05,1.88),this.windowMaterial);s.position.set(0,2.4,-4.731),this.roomAssets=t.done(),this.roomAssets.add(s),this.room.add(this.roomAssets),this.room.position.set(n.x,0,n.z)}sync(n=!1){const t=this.state,i=t.flags.tunnel?"tunnel":t.inside?t.place:"outside";if(i!==this.last||n){if(t.inside&&!t.flags.tunnel){const r=Lt.find(o=>o.id===t.place);this.makeRoom(r),(Math.abs(t.x-r.x)>4.4||Math.abs(t.z-r.z)>4.4)&&(t.x=r.x,t.z=r.z+3.4,t.yaw=0,t.pitch=0)}this.exterior.visible=!t.inside,this.sky.g.visible=!t.inside,this.room.visible=t.inside&&!t.flags.tunnel,this.tunnelRoom.visible=!!t.flags.tunnel,this.last=i,this.lastResident="",this.renderer.shadowMap.needsUpdate=!0}const a=i+"-"+Math.floor(t.time/2)+"-"+t.flags.fees+"-"+t.flags.leena;if(a!==this.lastResident){this.lastResident=a;for(let r=0;r<jn.length;r++){const o=gr(t,r),s=vr(o),f=this.actors[r],m=Lt.find(p=>p.id===o);if(f.g.visible=!t.flags.tunnel&&(t.inside?o===t.place:!0),!f.g.visible)continue;const E=jn.filter(p=>gr(t,p.id)===o),h=E.findIndex(p=>p.id===r);t.inside?f.g.position.set(s.x-1.5+h*1.3,0,s.z-.1-h*.5):f.g.position.set(s.x+(m?m.door*6.6:2.5)+h*1.08,0,s.z+(m?2.7:-4.8)-h*.7),f.g.rotation.y=m?m.door*1.1:2.6,!t.inside&&o==="market"&&r===19&&un(t)>=1047&&un(t)<1095&&(f.g.position.set(t.flags.room?2.45:4.85,.29,t.flags.room?-7.15:-5),f.g.rotation.y=-.2),!t.inside&&o==="market"&&r===20&&(f.g.position.set(-6.3,0,-10.65),f.g.rotation.y=1.4),!t.inside&&o==="market"&&r===5&&f.g.position.set(4.5,0,-4.3)}}}look(n,t){this.paused||(this.state.yaw-=n*.004*this.sensitivity,this.state.pitch=Zo.clamp(this.state.pitch-t*.003*this.sensitivity,-1.13,1.13))}allowed(n,t){if(this.state.flags.tunnel)return Math.abs(n)<1.52&&Math.abs(t)<10.3;if(this.state.inside){const i=vr(this.state.place),a=qd(Lt.find(r=>r.id===this.state.place));return Math.abs(n-i.x)<a.x&&Math.abs(t-i.z)<a.z}return!Kd(n,t)}draw(n){if(this.disposing)return;const t=this.state;this.sync();const i=t.time*.17,a=un(t),r=t.weather==="rain";this.sky.g.visible=!t.inside&&this.quality!==0,this.sky.g.position.set(t.x,0,t.z),this.sky.uniforms.time.value=t.time,this.cart.position.set(a>=1095?-11.6:4.9,0,a>=1095?39:-5),this.cart.rotation.y=a>=1095?.6:.18,this.awning.rotation.x=r&&a>=1059&&a<1095&&!t.flags.pole?.12:0,this.dog.position.set(a>=1059?4.8:-4,0,a>=1059?-6.5:5.4),this.dog.rotation.y=a>=1059?-.8:1,this.stool.rotation.z=Math.floor(t.time/1440)===0?-.08:0,this.boat.visible=Math.floor(t.time/1440)>0,this.boat.position.set(Math.floor(t.time/1440)>1?-34:-11.5,.04,Math.floor(t.time/1440)>1?18:21.3);let o=this.move.x+(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=this.move.z+(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0);if(!this.paused&&!t.chair&&(o||s)){const f=Math.max(1,Math.hypot(o,s)),m=n*2.05/f,E=(Math.cos(t.yaw)*o-Math.sin(t.yaw)*s)*m,h=(-Math.sin(t.yaw)*o-Math.cos(t.yaw)*s)*m;if(this.allowed(t.x+E,t.z)&&(t.x+=E),this.allowed(t.x,t.z+h)&&(t.z+=h),this.distance+=m,this.distance>.95&&(this.distance=0,this.onStep()),!t.inside){const p=this.nearest();p!==t.place&&(t.place=p,t.visited.includes(p)||t.visited.push(p),this.onPlace())}}this.camera.position.set(t.x,t.chair?1.12:1.68,t.z),this.camera.rotation.order="YXZ",this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.wheel.rotation.x=un(t)<1090?i*3.1:i*.65,this.rain.visible=!t.inside&&t.weather==="rain"&&this.quality!==0&&this.motion,this.rain.visible&&this.rain.position.set(t.x,4-t.time*15%8,t.z),this.actors.forEach((f,m)=>{if(!f.g.visible)return;const E=t.inside?null:Qo(t,m);E?(f.g.position.set(E.x,0,E.z),f.g.rotation.y=E.yaw,this.motion&&(f.limbs[1].rotation.x=.47*Math.sin(i*90+m),f.limbs[3].rotation.x=-f.limbs[1].rotation.x)):(f.limbs[1].rotation.x=0,f.limbs[3].rotation.x=0),f.g.position.distanceTo(this.camera.position)<4&&(f.g.rotation.y=Math.atan2(t.x-f.g.position.x,t.z-f.g.position.z)),this.motion&&(f.limbs[0].rotation.x=-.42+.32*Math.sin(i*5+m)),this.motion&&(f.limbs[2].rotation.z=.15+.11*Math.cos(i*2+m))}),this.applyLight(),this.renderer.render(this.scene,this.camera)}applyLight(){const n=this.state,t=un(n),i=Jd(t,n.weather),a=tu(i),r=nu(i),o=this.scene.fog,s=this.scene.background,f=this.quality===0,m=this.mats.light;this.renderer.toneMappingExposure=i.exposure,this.sun.color.set(i.sun),this.sun.position.set(a[0]*110,a[1]*110,a[2]*110);const E=new Ne(...a);E.dot(this.lastSun)<Math.cos(2*Math.PI/180)&&(this.lastSun.copy(E),this.renderer.shadowMap.needsUpdate=!0),m.emissiveIntensity=.42+1.6*i.lamps;const h=Math.max(0,Math.min(1,(i.el+3)/15));if(n.inside&&!n.flags.tunnel){this.sun.intensity=.25+.35*h*(n.weather==="rain"?.6:1),this.hemi.color.set(14205604),this.hemi.groundColor.set(2760985),this.hemi.intensity=.28+.3*h;const d=this.roomLanterns[0];this.roomLamp.intensity=f?0:9+5*(1-h),d&&this.roomLamp.position.set(d[0],d[1]+.05,d[2]),this.scene.environmentIntensity=.12,s.set(2761241),o.color.set(2761241),o.density=.02,this.renderer.toneMappingExposure=1.12;for(const c of this.lamps)c.intensity=0;return}if(this.roomLamp.intensity=0,this.scene.environmentIntensity=.55,n.flags.tunnel){this.scene.environmentIntensity=.05,this.sun.intensity=.05,this.hemi.intensity=.22;const d=new Ne(-1.69,2.06,n.z>0?6.4:-6.4);this.lamps[0].position.copy(d),this.lamps[0].intensity=f?0:10;for(const c of this.lamps.slice(1))c.intensity=0;s.set(1446671),o.color.set(1446671),o.density=.05;return}this.sun.intensity=i.sunPower,this.hemi.color.set(i.hemiSky),this.hemi.groundColor.set(i.hemiGround),this.hemi.intensity=i.hemiPower,s.set(i.fog),o.color.set(i.fog),o.density=i.fogDensity;const p=this.sky.uniforms;p.haze.value.set(i.haze),p.zenith.value.set(i.top),p.light.value.set(i.glow),p.sunDir.value.set(...r);const _=(d,c)=>Math.exp(-(((t-d)/c)**2));if(p.band.value=Math.min(1,.95*_(1080,75)+.55*_(380,55)),p.cover.value=n.weather==="rain"?.95:n.weather==="wind"?.55:.2,p.night.value=Math.max(0,Math.min(1,(-i.el-4)/8)),this.updateEnvironment(t,n.weather),this.ground){const d=this.ground.material,c=n.weather==="rain";d.roughness=c?.36:.74,d.metalness=c?.12:0,d.color.set(c?9341570:12762544)}const P=!f&&i.lamps>.05?this.townLanterns.map(d=>({p:d,d:(d[0]-n.x)**2+(d[2]-n.z)**2})).sort((d,c)=>d.d-c.d).slice(0,4):[];this.lamps.forEach((d,c)=>{const U=P[c];d.intensity=U?26*i.lamps:0,U&&d.position.set(U.p[0],U.p[1]-.1,U.p[2])})}updateEnvironment(n,t){if(!this.pmrem||this.quality===0){this.scene.environment=null;return}const i=t+":"+Math.floor(n/6);if(i===this.envKey)return;this.envKey=i;const a=this.envTarget;this.envTarget=this.pmrem.fromScene(this.envScene,0,.1,400),this.scene.environment=this.envTarget.texture,a?.dispose()}sketch(){this.draw(0);const n=document.createElement("canvas");n.width=300,n.height=160;const t=n.getContext("2d",{willReadFrequently:!0});t.drawImage(this.renderer.domElement,0,0,n.width,n.height);const i=t.getImageData(0,0,n.width,n.height),a=i.data,r=new Float32Array(n.width*n.height);for(let o=0;o<r.length;o++)r[o]=.28*a[o*4]+.55*a[o*4+1]+.17*a[o*4+2];for(let o=0;o<n.height;o++)for(let s=0;s<n.width;s++){const f=o*n.width+s,m=Math.abs(r[f]-r[Math.max(0,f-1)])+Math.abs(r[f]-r[Math.max(0,f-n.width)]),E=Math.min(1,m/65+(r[f]<115&&(s+o)%6===0?.34:0));a[f*4]=229-136*E,a[f*4+1]=211-135*E,a[f*4+2]=170-115*E}return t.putImageData(i,0,0),n.toDataURL("image/webp",.68)}frameResident(n){this.sync();const t=this.actors[n];if(!t?.g.visible)return;const i=this.camera.clone(),a=t.g.position,r=this.host.clientWidth<700,o=t.g.scale.y;i.fov=r?54:49,i.aspect=this.camera.aspect,i.position.set(a.x+.26,1.57*o,a.z+(r?2.16:2.43)),t.g.rotation.y=Math.atan2(i.position.x-a.x,i.position.z-a.z),i.lookAt(a.x+(r?0:.65),a.y+(r?1.13:1.41)*o,a.z),i.updateProjectionMatrix(),this.renderer.render(this.scene,i)}dispose(){this.disposing=!0,this.ro?.disconnect(),this.windowView.dispose(),this.windowMaterial.dispose();const n=new Set,t=new Set,i=new Set;this.scene.traverse(a=>{if(a instanceof at||a instanceof mr){n.add(a.geometry);for(const r of Array.isArray(a.material)?a.material:[a.material]){t.add(r);for(const o of Object.values(r))o instanceof fa&&i.add(o)}}});for(const a of n)a.dispose();for(const a of t)a.dispose();for(const a of i)a.dispose();this.sun.shadow.map?.dispose(),this.envTarget?.dispose(),this.pmrem?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}nearest(){let n="market",t=1/0;for(const i of Jo){const a=i.x+("door"in i?i.door*5.5:0),r=Math.hypot(this.state.x-a,this.state.z-i.z);r<t&&(t=r,n=i.id)}return n}doorRange(){const n=Lt.find(t=>t.id===this.state.place);return!!n&&Math.hypot(this.state.x-(n.x+n.door*5.7),this.state.z-n.z)<4.6}}export{ru as World};
