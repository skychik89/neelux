import{U as wt,c as rr,N as It,S as or,C as Qe,R as sr,e as $e,w as We,V as vt,l as ri,M as Qt,F as lr,a as pa,W as oi,b as Dt,d as et,L as Xt,H as yt,D as Nt,B as St,f as ln,g as Be,p as cr,h as si,i as fr,j as dr,A as nn,O as ur,k as pr,m as hr,n as mr,o as _r,q as gr,r as vr,s as Sr,t as Er,u as Mr,v as xr,x as Tr,y as Ar,z as Rr,Z as br,E as Cr,G as Hn,I as Pr,J as wn,K as bt,P as mn,Q as Lr,T as qt,X as wr,Y as Dr,_ as ha,$ as Ur,a0 as ma,a1 as Nr,a2 as _a,a3 as Ir,a4 as yr,a5 as Fr,a6 as Vt,a7 as ht,a8 as ga,a9 as Or,aa as Ft,ab as vn,ac as Br,ad as $t,ae as on,af as Jt,ag as cn,ah as Gt,ai as fn,aj as va,ak as Yt,al as li,am as Gr,an as Hr,ao as Kt,ap as jt,aq as qe,ar as Vr,as as Sn,at as Wr,au as Dn,av as Ht,aw as kr,ax as zr,ay as Xr,az as Zt,aA as Ie,aB as qr,aC as Sa,aD as Ea,aE as Ma,aF as xn,aG as xa,aH as Ta,aI as Kr,aJ as Yr,aK as Zr,aL as $r,aM as Qr,aN as Jr,aO as jr,aP as eo,aQ as ci,aR as to,aS as En,aT as no,aU as fi,aV as di,aW as ui,aX as io,aY as pi,aZ as ao,a_ as Rn,a$ as Vn,b0 as Aa,b1 as Ra,b2 as ba,b3 as Wn,b4 as Ca,b5 as ro,b6 as oo,b7 as so,b8 as lo,b9 as Pa,ba as co,bb as fo,bc as uo,bd as Un,be as Nn,bf as In,bg as yn,bh as hi,bi as mi,bj as _i,bk as gi,bl as vi,bm as Si,bn as Ei,bo as Mi,bp as xi,bq as kn,br as Ti,bs as Ai,bt as Ri,bu as bi,bv as Ci,bw as Pi,bx as Li,by as wi,bz as Di,bA as Ui,bB as Ni,bC as Ii,bD as yi,bE as Fi,bF as Oi,bG as Bi,bH as Gi,bI as Hi,bJ as Vi,bK as Wi,bL as zn,bM as ki,bN as La,bO as zi,bP as wa,bQ as po,bR as ho,bS as Xi,bT as gt,bU as mo,bV as Da,bW as Ua,bX as Na,bY as Ia,bZ as ya,b_ as Fa,b$ as Oa,c0 as Fn,c1 as On,c2 as Ba,c3 as Tn,c4 as dn,c5 as _o,c6 as go,c7 as vo,c8 as So,c9 as Eo,ca as Mo,cb as xo,cc as To,cd as Ao,ce as Ro,cf as bo,cg as Co,ch as Ga,ci as Ha,cj as Po}from"./geometry-DeA-j1cH.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Va(){let e=null,n=!1,t=null,i=null;function c(s,d){i=e.requestAnimationFrame(c),t(s,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(c),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Lo(e){const n=new WeakMap;function t(p,R){const E=p.array,G=p.usage,I=E.byteLength,S=e.createBuffer();e.bindBuffer(R,S),e.bufferData(R,E,G),p.onUploadCallback();let g;if(E instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)g=e.HALF_FLOAT;else if(E instanceof Uint16Array)p.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)g=e.SHORT;else if(E instanceof Uint32Array)g=e.UNSIGNED_INT;else if(E instanceof Int32Array)g=e.INT;else if(E instanceof Int8Array)g=e.BYTE;else if(E instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:S,type:g,bytesPerElement:E.BYTES_PER_ELEMENT,version:p.version,size:I}}function i(p,R,E){const G=R.array,I=R.updateRanges;if(e.bindBuffer(E,p),I.length===0)e.bufferSubData(E,0,G);else{I.sort((g,b)=>g.start-b.start);let S=0;for(let g=1;g<I.length;g++){const b=I[S],D=I[g];D.start<=b.start+b.count+1?b.count=Math.max(b.count,D.start+D.count-b.start):(++S,I[S]=D)}I.length=S+1;for(let g=0,b=I.length;g<b;g++){const D=I[g];e.bufferSubData(E,D.start*G.BYTES_PER_ELEMENT,G,D.start,D.count)}R.clearUpdateRanges()}R.onUploadCallback()}function c(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);const R=n.get(p);R&&(e.deleteBuffer(R.buffer),n.delete(p))}function d(p,R){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const G=n.get(p);(!G||G.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const E=n.get(p);if(E===void 0)n.set(p,t(p,R));else if(E.version<p.version){if(E.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(E.buffer,p,R),E.version=p.version}}return{get:c,remove:s,update:d}}var wo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Do=`#ifdef USE_ALPHAHASH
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
#endif`,Uo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,No=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Io=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fo=`#ifdef USE_AOMAP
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
#endif`,Oo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bo=`#ifdef USE_BATCHING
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
#endif`,Go=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ho=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ko=`#ifdef USE_IRIDESCENCE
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
#endif`,zo=`#ifdef USE_BUMPMAP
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
#endif`,Xo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$o=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jo=`#define PI 3.141592653589793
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
} // validated`,es=`vec3 transformedNormal = objectNormal;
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
#endif`,ts=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ns=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,is=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,as=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rs="gl_FragColor = linearToOutputTexel( gl_FragColor );",os=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ss=`#ifdef USE_ENVMAP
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
#endif`,ls=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cs=`#ifdef USE_ENVMAP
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
#endif`,fs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ds=`#ifdef USE_ENVMAP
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
#endif`,us=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ps=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ms=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_s=`#ifdef USE_GRADIENTMAP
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
}`,gs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ss=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Es=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ms=`#ifdef USE_ENVMAP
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
#endif`,xs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ts=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,As=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bs=`PhysicalMaterial material;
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
#endif`,Cs=`uniform sampler2D dfgLUT;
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
}`,Ps=`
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
#endif`,Ls=`#if defined( RE_IndirectDiffuse )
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
#endif`,ws=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ds=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Us=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ns=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Is=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ys=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Os=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gs=`#if defined( USE_POINTS_UV )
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
#endif`,Hs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ws=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ks=`#if defined( USE_MORPHCOLORS )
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
#endif`,zs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xs=`#ifdef USE_MORPHTARGETS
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
#endif`,qs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ks=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ys=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$s=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Js=`#ifdef USE_NORMALMAP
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
#endif`,js=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,el=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,il=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,al=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ol=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ll=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ul=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hl=`float getShadowMask() {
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
}`,ml=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_l=`#ifdef USE_SKINNING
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
#endif`,gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vl=`#ifdef USE_SKINNING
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
#endif`,Sl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,El=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ml=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tl=`#ifdef USE_TRANSMISSION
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
#endif`,Al=`#ifdef USE_TRANSMISSION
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
#endif`,Rl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ll=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wl=`uniform sampler2D t2D;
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
}`,Dl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ul=`uniform float backgroundBlurriness;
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
}`,Nl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Il=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yl=`#include <common>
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
}`,Fl=`#if DEPTH_PACKING == 3200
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
}`,Ol=`#define DISTANCE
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
}`,Bl=`#define DISTANCE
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
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vl=`uniform float scale;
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
}`,Wl=`uniform vec3 diffuse;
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
}`,kl=`#include <common>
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
}`,zl=`uniform vec3 diffuse;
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
}`,Xl=`#define LAMBERT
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
}`,ql=`#define LAMBERT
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
}`,Kl=`#define MATCAP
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
}`,Yl=`#define MATCAP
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
}`,Zl=`#define NORMAL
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
}`,$l=`#define NORMAL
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
}`,Ql=`#define PHONG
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
}`,Jl=`#define PHONG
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
}`,jl=`#define STANDARD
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
}`,ec=`#define STANDARD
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
}`,tc=`#define TOON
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
}`,nc=`#define TOON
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
}`,ic=`uniform float size;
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
}`,ac=`uniform vec3 diffuse;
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
}`,rc=`#include <common>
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
}`,oc=`uniform vec3 color;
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
}`,sc=`uniform float rotation;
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
}`,lc=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:wo,alphahash_pars_fragment:Do,alphamap_fragment:Uo,alphamap_pars_fragment:No,alphatest_fragment:Io,alphatest_pars_fragment:yo,aomap_fragment:Fo,aomap_pars_fragment:Oo,batching_pars_vertex:Bo,batching_vertex:Go,begin_vertex:Ho,beginnormal_vertex:Vo,bsdfs:Wo,iridescence_fragment:ko,bumpmap_pars_fragment:zo,clipping_planes_fragment:Xo,clipping_planes_pars_fragment:qo,clipping_planes_pars_vertex:Ko,clipping_planes_vertex:Yo,color_fragment:Zo,color_pars_fragment:$o,color_pars_vertex:Qo,color_vertex:Jo,common:jo,defaultnormal_vertex:es,displacementmap_pars_vertex:ts,displacementmap_vertex:ns,emissivemap_fragment:is,emissivemap_pars_fragment:as,colorspace_fragment:rs,colorspace_pars_fragment:os,envmap_fragment:ss,envmap_common_pars_fragment:ls,envmap_pars_fragment:cs,envmap_pars_vertex:fs,envmap_physical_pars_fragment:Ms,envmap_vertex:ds,fog_vertex:us,fog_pars_vertex:ps,fog_fragment:hs,fog_pars_fragment:ms,gradientmap_pars_fragment:_s,lightmap_pars_fragment:gs,lights_lambert_fragment:vs,lights_lambert_pars_fragment:Ss,lights_pars_begin:Es,lights_toon_fragment:xs,lights_toon_pars_fragment:Ts,lights_phong_fragment:As,lights_phong_pars_fragment:Rs,lights_physical_fragment:bs,lights_physical_pars_fragment:Cs,lights_fragment_begin:Ps,lights_fragment_maps:Ls,lights_fragment_end:ws,lightprobes_pars_fragment:Ds,logdepthbuf_fragment:Us,logdepthbuf_pars_fragment:Ns,logdepthbuf_pars_vertex:Is,logdepthbuf_vertex:ys,map_fragment:Fs,map_pars_fragment:Os,map_particle_fragment:Bs,map_particle_pars_fragment:Gs,metalnessmap_fragment:Hs,metalnessmap_pars_fragment:Vs,morphinstance_vertex:Ws,morphcolor_vertex:ks,morphnormal_vertex:zs,morphtarget_pars_vertex:Xs,morphtarget_vertex:qs,normal_fragment_begin:Ks,normal_fragment_maps:Ys,normal_pars_fragment:Zs,normal_pars_vertex:$s,normal_vertex:Qs,normalmap_pars_fragment:Js,clearcoat_normal_fragment_begin:js,clearcoat_normal_fragment_maps:el,clearcoat_pars_fragment:tl,iridescence_pars_fragment:nl,opaque_fragment:il,packing:al,premultiplied_alpha_fragment:rl,project_vertex:ol,dithering_fragment:sl,dithering_pars_fragment:ll,roughnessmap_fragment:cl,roughnessmap_pars_fragment:fl,shadowmap_pars_fragment:dl,shadowmap_pars_vertex:ul,shadowmap_vertex:pl,shadowmask_pars_fragment:hl,skinbase_vertex:ml,skinning_pars_vertex:_l,skinning_vertex:gl,skinnormal_vertex:vl,specularmap_fragment:Sl,specularmap_pars_fragment:El,tonemapping_fragment:Ml,tonemapping_pars_fragment:xl,transmission_fragment:Tl,transmission_pars_fragment:Al,uv_pars_fragment:Rl,uv_pars_vertex:bl,uv_vertex:Cl,worldpos_vertex:Pl,background_vert:Ll,background_frag:wl,backgroundCube_vert:Dl,backgroundCube_frag:Ul,cube_vert:Nl,cube_frag:Il,depth_vert:yl,depth_frag:Fl,distance_vert:Ol,distance_frag:Bl,equirect_vert:Gl,equirect_frag:Hl,linedashed_vert:Vl,linedashed_frag:Wl,meshbasic_vert:kl,meshbasic_frag:zl,meshlambert_vert:Xl,meshlambert_frag:ql,meshmatcap_vert:Kl,meshmatcap_frag:Yl,meshnormal_vert:Zl,meshnormal_frag:$l,meshphong_vert:Ql,meshphong_frag:Jl,meshphysical_vert:jl,meshphysical_frag:ec,meshtoon_vert:tc,meshtoon_frag:nc,points_vert:ic,points_frag:ac,shadow_vert:rc,shadow_frag:oc,sprite_vert:sc,sprite_frag:lc},ue={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Lt={basic:{uniforms:gt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:gt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:gt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:gt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:gt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:gt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:gt([ue.points,ue.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:gt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:gt([ue.common,ue.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:gt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:gt([ue.sprite,ue.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:gt([ue.common,ue.displacementmap,{referencePosition:{value:new Be},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:gt([ue.lights,ue.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Lt.physical={uniforms:gt([Lt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const _n={r:0,b:0,g:0},cc=new Qt,Wa=new Ie;Wa.set(-1,0,0,0,1,0,0,0,1);function fc(e,n,t,i,c,s){const d=new Qe(0);let p=c===!0?0:1,R,E,G=null,I=0,S=null;function g(_){let U=_.isScene===!0?_.background:null;if(U&&U.isTexture){const M=_.backgroundBlurriness>0;U=n.get(U,M)}return U}function b(_){let U=!1;const M=g(_);M===null?f(d,p):M&&M.isColor&&(f(M,1),U=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||U)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function D(_,U){const M=g(U);M&&M.isCubeTexture?(E===void 0&&(E=new Ft(new Rn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Vn(Lt.backgroundCube.uniforms),vertexShader:Lt.backgroundCube.vertexShader,fragmentShader:Lt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(C,x,o){this.matrixWorld.copyPosition(o.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(E)),E.material.uniforms.envMap.value=M,E.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(cc.makeRotationFromEuler(U.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&E.material.uniforms.backgroundRotation.value.premultiply(Wa),E.material.toneMapped=et.getTransfer(M.colorSpace)!==qe,(G!==M||I!==M.version||S!==e.toneMapping)&&(E.material.needsUpdate=!0,G=M,I=M.version,S=e.toneMapping),E.layers.enableAll(),_.unshift(E,E.geometry,E.material,0,0,null)):M&&M.isTexture&&(R===void 0&&(R=new Ft(new Aa(2,2),new Vt({name:"BackgroundMaterial",uniforms:Vn(Lt.background.uniforms),vertexShader:Lt.background.vertexShader,fragmentShader:Lt.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),R.geometry.deleteAttribute("normal"),Object.defineProperty(R.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(R)),R.material.uniforms.t2D.value=M,R.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,R.material.toneMapped=et.getTransfer(M.colorSpace)!==qe,M.matrixAutoUpdate===!0&&M.updateMatrix(),R.material.uniforms.uvTransform.value.copy(M.matrix),(G!==M||I!==M.version||S!==e.toneMapping)&&(R.material.needsUpdate=!0,G=M,I=M.version,S=e.toneMapping),R.layers.enableAll(),_.unshift(R,R.geometry,R.material,0,0,null))}function f(_,U){_.getRGB(_n,Ra(e)),t.buffers.color.setClear(_n.r,_n.g,_n.b,U,s)}function l(){E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0),R!==void 0&&(R.geometry.dispose(),R.material.dispose(),R=void 0)}return{getClearColor:function(){return d},setClearColor:function(_,U=1){d.set(_),p=U,f(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(_){p=_,f(d,p)},render:b,addToRenderList:D,dispose:l}}function dc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},c=S(null);let s=c,d=!1;function p(y,q,Z,A,$){let H=!1;const O=I(y,A,Z,q);s!==O&&(s=O,E(s.object)),H=g(y,A,Z,$),H&&b(y,A,Z,$),$!==null&&n.update($,e.ELEMENT_ARRAY_BUFFER),(H||d)&&(d=!1,M(y,q,Z,A),$!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get($).buffer))}function R(){return e.createVertexArray()}function E(y){return e.bindVertexArray(y)}function G(y){return e.deleteVertexArray(y)}function I(y,q,Z,A){const $=A.wireframe===!0;let H=i[q.id];H===void 0&&(H={},i[q.id]=H);const O=y.isInstancedMesh===!0?y.id:0;let ne=H[O];ne===void 0&&(ne={},H[O]=ne);let K=ne[Z.id];K===void 0&&(K={},ne[Z.id]=K);let Q=K[$];return Q===void 0&&(Q=S(R()),K[$]=Q),Q}function S(y){const q=[],Z=[],A=[];for(let $=0;$<t;$++)q[$]=0,Z[$]=0,A[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:Z,attributeDivisors:A,object:y,attributes:{},index:null}}function g(y,q,Z,A){const $=s.attributes,H=q.attributes;let O=0;const ne=Z.getAttributes();for(const K in ne)if(ne[K].location>=0){const ee=$[K];let Te=H[K];if(Te===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Te=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Te=y.instanceColor)),ee===void 0||ee.attribute!==Te||Te&&ee.data!==Te.data)return!0;O++}return s.attributesNum!==O||s.index!==A}function b(y,q,Z,A){const $={},H=q.attributes;let O=0;const ne=Z.getAttributes();for(const K in ne)if(ne[K].location>=0){let ee=H[K];ee===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));const Te={};Te.attribute=ee,ee&&ee.data&&(Te.data=ee.data),$[K]=Te,O++}s.attributes=$,s.attributesNum=O,s.index=A}function D(){const y=s.newAttributes;for(let q=0,Z=y.length;q<Z;q++)y[q]=0}function f(y){l(y,0)}function l(y,q){const Z=s.newAttributes,A=s.enabledAttributes,$=s.attributeDivisors;Z[y]=1,A[y]===0&&(e.enableVertexAttribArray(y),A[y]=1),$[y]!==q&&(e.vertexAttribDivisor(y,q),$[y]=q)}function _(){const y=s.newAttributes,q=s.enabledAttributes;for(let Z=0,A=q.length;Z<A;Z++)q[Z]!==y[Z]&&(e.disableVertexAttribArray(Z),q[Z]=0)}function U(y,q,Z,A,$,H,O){O===!0?e.vertexAttribIPointer(y,q,Z,$,H):e.vertexAttribPointer(y,q,Z,A,$,H)}function M(y,q,Z,A){D();const $=A.attributes,H=Z.getAttributes(),O=q.defaultAttributeValues;for(const ne in H){const K=H[ne];if(K.location>=0){let Q=$[ne];if(Q===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const ee=Q.normalized,Te=Q.itemSize,Le=n.get(Q);if(Le===void 0)continue;const z=Le.buffer,he=Le.type,Se=Le.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||Q.gpuType===Pa;if(Q.isInterleavedBufferAttribute){const me=Q.data,Ne=me.isInterleavedBuffer===!0?me.stride:me.itemSize,mt=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)l(K.location+be,me.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<K.locationSize;be++)f(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,z);for(let be=0;be<K.locationSize;be++)U(K.location+be,Te/K.locationSize,he,ee,Ne*Se,(mt+Te/K.locationSize*be)*Se,Re)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)l(K.location+me,Q.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<K.locationSize;me++)f(K.location+me);e.bindBuffer(e.ARRAY_BUFFER,z);for(let me=0;me<K.locationSize;me++)U(K.location+me,Te/K.locationSize,he,ee,Te*Se,Te/K.locationSize*me*Se,Re)}}else if(O!==void 0){const ee=O[ne];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(K.location,ee);break;case 3:e.vertexAttrib3fv(K.location,ee);break;case 4:e.vertexAttrib4fv(K.location,ee);break;default:e.vertexAttrib1fv(K.location,ee)}}}}_()}function C(){Y();for(const y in i){const q=i[y];for(const Z in q){const A=q[Z];for(const $ in A){const H=A[$];for(const O in H)G(H[O].object),delete H[O];delete A[$]}}delete i[y]}}function x(y){if(i[y.id]===void 0)return;const q=i[y.id];for(const Z in q){const A=q[Z];for(const $ in A){const H=A[$];for(const O in H)G(H[O].object),delete H[O];delete A[$]}}delete i[y.id]}function o(y){for(const q in i){const Z=i[q];for(const A in Z){const $=Z[A];if($[y.id]===void 0)continue;const H=$[y.id];for(const O in H)G(H[O].object),delete H[O];delete $[y.id]}}}function h(y){for(const q in i){const Z=i[q],A=y.isInstancedMesh===!0?y.id:0,$=Z[A];if($!==void 0){for(const H in $){const O=$[H];for(const ne in O)G(O[ne].object),delete O[ne];delete $[H]}delete Z[A],Object.keys(Z).length===0&&delete i[q]}}}function Y(){N(),d=!0,s!==c&&(s=c,E(s.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:Y,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfObject:h,releaseStatesOfProgram:o,initAttributes:D,enableAttribute:f,disableUnusedAttributes:_}}function uc(e,n,t){let i;function c(R){i=R}function s(R,E){e.drawArrays(i,R,E),t.update(E,i,1)}function d(R,E,G){G!==0&&(e.drawArraysInstanced(i,R,E,G),t.update(E,i,G))}function p(R,E,G){if(G===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,R,0,E,0,G);let S=0;for(let g=0;g<G;g++)S+=E[g];t.update(S,i,1)}this.setMode=c,this.render=s,this.renderInstances=d,this.renderMultiDraw=p}function pc(e,n,t,i){let c;function s(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");c=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(o){return!(o!==Ht&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(o){const h=o===yt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==wt&&o!==Gt&&!h&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function R(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=t.precision!==void 0?t.precision:"highp";const G=R(E);G!==E&&(We("WebGLRenderer:",E,"not supported, using",G,"instead."),E=G);const I=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=t.logarithmicDepthBuffer===!0&&I===!1;t.reversedDepthBuffer===!0&&I===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&I===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),x=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:R,textureFormatReadable:d,textureTypeReadable:p,precision:E,logarithmicDepthBuffer:S,reversedDepthBuffer:I,maxTextures:g,maxVertexTextures:b,maxTextureSize:D,maxCubemapSize:f,maxAttributes:l,maxVertexUniforms:_,maxVaryings:U,maxFragmentUniforms:M,maxSamples:C,samples:x}}function hc(e){const n=this;let t=null,i=0,c=!1,s=!1;const d=new qr,p=new Ie,R={value:null,needsUpdate:!1};this.uniform=R,this.numPlanes=0,this.numIntersection=0,this.init=function(I,S){const g=I.length!==0||S||i!==0||c;return c=S,i=I.length,g},this.beginShadows=function(){s=!0,G(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(I,S){t=G(I,S,0)},this.setState=function(I,S,g){const b=I.clippingPlanes,D=I.clipIntersection,f=I.clipShadows,l=e.get(I);if(!c||b===null||b.length===0||s&&!f)s?G(null):E();else{const _=s?0:i,U=_*4;let M=l.clippingState||null;R.value=M,M=G(b,S,U,g);for(let C=0;C!==U;++C)M[C]=t[C];l.clippingState=M,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=_}};function E(){R.value!==t&&(R.value=t,R.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function G(I,S,g,b){const D=I!==null?I.length:0;let f=null;if(D!==0){if(f=R.value,b!==!0||f===null){const l=g+D*4,_=S.matrixWorldInverse;p.getNormalMatrix(_),(f===null||f.length<l)&&(f=new Float32Array(l));for(let U=0,M=g;U!==D;++U,M+=4)d.copy(I[U]).applyMatrix4(_,p),d.normal.toArray(f,M),f[M+3]=d.constant}R.value=f,R.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,f}}class qn extends Dt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},c=[i,i,i,i,i,i];this.texture=new ba(c),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new Rn(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:$t});s.uniforms.tEquirect.value=t;const d=new Ft(c,s),p=t.minFilter;return t.minFilter===Xt&&(t.minFilter=bt),new Wn(1,10,this).update(n,d),t.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,c=!0){const s=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,c);n.setRenderTarget(s)}}const qi=256,mc=3,_c=20,ka=256,za=16,gc=3,vc=new Be,Sc=new Qe;class An{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wn(1,10,null),this._boxMesh=new Ft(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,c=100,s={}){const{size:d=256,position:p=vc}=s,R=this._renderer;this._setSize(d);const E=this._allocateTarget(),G=this._getSourceTarget(!0);t>0&&(G.texture.mipmapsAutoUpdate=!1);const I=R.autoClear,S=R.autoClearColor,g=R.autoClearDepth,b=R.autoClearStencil,D=n.background;R.autoClear=!0,R.autoClearColor=!0,R.autoClearDepth=!0,R.autoClearStencil=!0,D===null&&(n.background=R.getClearColor(Sc));const f=new Wn(i,c,G);return f.position.copy(p),f.update(R,n),R.autoClear=I,R.autoClearColor=S,R.autoClearDepth=g,R.autoClearStencil=b,n.background=D,t>0&&(G.texture.mipmapsAutoUpdate=!0,this._blur(E,t)),this._applyPMREM(E),E}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(qi,_o(n))}_fromTexture(n,t){n.mapping===Tn||n.mapping===dn?this._setSize(n.image.length===0?qi:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Ki(n,!1,!1),i=Math.log2(n)-mc;for(let c=0;c<=i;c++)t.texture.mipmaps.push({width:n>>c,height:n>>c});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ki(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const c=this._boxMesh,s=this._cubeCamera;c.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),s.update(this._renderer,c),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Tn||n.mapping===dn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zi()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yi()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Ec(),this._integrationMaterial=Mc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,c=this._ggxMaterial.uniforms;c.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/za);for(let d=0;d<=i;d++){const p=An.lodToRoughness(d,i);if(d>i-gc)s.roughness.value=p,this._renderCube(n,d,this._integrationMaterial);else{const R=p>0?Math.log2(t)+.5*Math.log2(6/(ka*Math.pow(p,4)))+.5:0;c.roughness.value=p,c.lodBias.value=R,this._renderCube(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=xc());const i=this._blurMaterial,c=i.uniforms,s=this._sourceTarget;c.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,c.envMap.value=s.texture,this._renderCube(n,0,i),c.envMap.value=n.texture,this._renderCube(s,0,i)}}function Ki(e,n,t){return new qn(e,{minFilter:Xt,generateMipmaps:n,type:yt,colorSpace:Ba,depthBuffer:t})}function un(e,n,t){return new Vt({name:e,uniforms:n,vertexShader:Ue.cube_vert,fragmentShader:t,side:St,blending:$t,depthTest:!1,depthWrite:!1})}function Ec(){return un("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ka}u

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
	`)}function Mc(){return un("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:za}},`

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
	`)}function xc(){return un("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_c}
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
	`)}function Yi(){return un("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zi(){return un("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tc(e){let n=new WeakMap,t=new WeakMap,i=null;function c(S,g=!1){return S==null?null:g?d(S):s(S)}function s(S){if(S&&S.isTexture){const g=S.mapping;if(g===Fn||g===On)if(n.has(S)){const b=n.get(S).texture;return p(b,S.mapping)}else{const b=S.image;if(b&&b.height>0){const D=new qn(b.height);return D.fromEquirectangularTexture(e,S),n.set(S,D),S.addEventListener("dispose",E),p(D.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const g=S.mapping,b=g===Fn||g===On,D=g===Tn||g===dn;if(b||D){let f=t.get(S);const l=f!==void 0?f.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==l)return i===null&&(i=new An(e)),f=b?i.fromEquirectangular(S,f):i.fromCubemap(S,f),f.texture.pmremVersion=S.pmremVersion,t.set(S,f),f.texture;if(f!==void 0)return f.texture;{const _=S.image;return b&&_&&_.height>0||D&&_&&R(_)?(i===null&&(i=new An(e)),f=b?i.fromEquirectangular(S):i.fromCubemap(S),f.texture.pmremVersion=S.pmremVersion,t.set(S,f),S.addEventListener("dispose",G),f.texture):null}}}return S}function p(S,g){return g===Fn?S.mapping=Tn:g===On&&(S.mapping=dn),S}function R(S){let g=0;const b=6;for(let D=0;D<b;D++)S[D]!==void 0&&g++;return g===b}function E(S){const g=S.target;g.removeEventListener("dispose",E);const b=n.get(g);b!==void 0&&(n.delete(g),b.dispose())}function G(S){const g=S.target;g.removeEventListener("dispose",G);const b=t.get(g);b!==void 0&&(t.delete(g),b.dispose())}function I(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:c,dispose:I}}function Ac(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const c=e.getExtension(i);return n[i]=c,c}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const c=t(i);return c===null&&Xr("WebGLRenderer: "+i+" extension not supported."),c}}}function Rc(e,n,t,i){const c={},s=new WeakMap,d=new FinalizationRegistry(b=>delete c[b]);function p(b){R(b.target)}function R(b){b.index!==null&&n.remove(b.index);for(const f in b.attributes)n.remove(b.attributes[f]);b.removeEventListener("dispose",p),delete c[b.id],d.unregister(b);const D=s.get(b);D&&(n.remove(D),s.delete(b)),i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function E(b,D){return c[D.id]!==void 0||(D.addEventListener("dispose",p),c[D.id]=new WeakRef(D),d.register(D,D.id,D),t.memory.geometries++),D}function G(b){const D=b.attributes;for(const f in D)n.update(D[f],e.ARRAY_BUFFER)}function I(b){const D=b.index,f=b.attributes.position;let l=0;if(f===void 0)return;const _=D!==null?D.array.length:f.array.length/3-1,U=f.count>=65535?po:ho,M=new U(Math.ceil(_/3)*6,1),C=M.array;if(D!==null){const o=D.array;l=D.version;for(let h=0,Y=0;h<_;h+=3){const N=o[h+0],y=o[h+1],q=o[h+2];C[Y++]=N,C[Y++]=y,C[Y++]=y,C[Y++]=q,C[Y++]=q,C[Y++]=N}}else{l=f.version;for(let o=0,h=0;o<_;o+=3){const Y=o+0,N=o+1,y=o+2;C[h++]=Y,C[h++]=N,C[h++]=N,C[h++]=y,C[h++]=y,C[h++]=Y}}M.version=l;const x=s.get(b);x&&n.remove(x),s.set(b,M)}function S(b){const D=s.get(b);if(D){const f=b.index;f!==null&&D.version<f.version&&I(b)}else I(b);return s.get(b)}function g(){for(const b in c){const D=c[b].deref();D!==void 0&&R(D)}}return{get:E,update:G,getWireframeAttribute:S,dispose:g}}function bc(e,n,t){let i;function c(I){i=I}let s,d;function p(I){s=I.type,d=I.bytesPerElement}function R(I,S){e.drawElements(i,S,s,I*d),t.update(S,i,1)}function E(I,S,g){g!==0&&(e.drawElementsInstanced(i,S,s,I*d,g),t.update(S,i,g))}function G(I,S,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,s,I,0,g);let D=0;for(let f=0;f<g;f++)D+=S[f];t.update(D,i,1)}this.setMode=c,this.setIndex=p,this.render=R,this.renderInstances=E,this.renderMultiDraw=G}function Cc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,p){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=p*(s/3);break;case e.LINES:t.lines+=p*(s/2);break;case e.LINE_STRIP:t.lines+=p*(s-1);break;case e.LINE_LOOP:t.lines+=p*s;break;case e.POINTS:t.points+=p*s;break;default:$e("WebGLInfo: Unknown draw mode:",d);break}}function c(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:c,update:i}}function Pc(e,n,t){const i=new WeakMap,c=new vt;function s(d,p,R){const E=d.morphTargetInfluences,G=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,I=G!==void 0?G.length:0;let S=i.get(p);if(S===void 0||S.count!==I){let Y=function(){o.dispose(),i.delete(p),p.removeEventListener("dispose",Y)};S!==void 0&&S.texture.dispose();const g=p.morphAttributes.position!==void 0,b=p.morphAttributes.normal!==void 0,D=p.morphAttributes.color!==void 0,f=p.morphAttributes.position||[],l=p.morphAttributes.normal||[],_=p.morphAttributes.color||[];let U=0;g===!0&&(U=1),b===!0&&(U=2),D===!0&&(U=3);let M=p.attributes.position.count*U,C=1;M>n.maxTextureSize&&(C=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);const x=new Float32Array(M*C*4*I),o=new La(x,M,C,I);o.type=Gt,o.needsUpdate=!0;const h=U*4;for(let N=0;N<I;N++){const y=f[N],q=l[N],Z=_[N],A=M*C*4*N;for(let $=0;$<y.count;$++){const H=$*h;g===!0&&(c.fromBufferAttribute(y,$),x[A+H+0]=c.x,x[A+H+1]=c.y,x[A+H+2]=c.z,x[A+H+3]=0),b===!0&&(c.fromBufferAttribute(q,$),x[A+H+4]=c.x,x[A+H+5]=c.y,x[A+H+6]=c.z,x[A+H+7]=0),D===!0&&(c.fromBufferAttribute(Z,$),x[A+H+8]=c.x,x[A+H+9]=c.y,x[A+H+10]=c.z,x[A+H+11]=Z.itemSize===4?c.w:1)}}S={count:I,texture:o,size:new ht(M,C)},i.set(p,S),p.addEventListener("dispose",Y)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)R.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let g=0;for(let D=0;D<E.length;D++)g+=E[D];const b=p.morphTargetsRelative?1:1-g;R.getUniforms().setValue(e,"morphTargetBaseInfluence",b),R.getUniforms().setValue(e,"morphTargetInfluences",E)}R.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),R.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:s}}function Lc(e,n,t,i,c){let s=new WeakMap;function d(E){const G=c.render.frame,I=E.geometry,S=n.get(E,I);if(s.get(S)!==G&&(n.update(S),s.set(S,G)),E.isInstancedMesh&&(E.hasEventListener("dispose",R)===!1&&E.addEventListener("dispose",R),s.get(E)!==G&&(t.update(E.instanceMatrix,e.ARRAY_BUFFER),E.instanceColor!==null&&t.update(E.instanceColor,e.ARRAY_BUFFER),s.set(E,G))),E.isSkinnedMesh){const g=E.skeleton;s.get(g)!==G&&(g.update(),s.set(g,G))}return S}function p(){s=new WeakMap}function R(E){const G=E.target;G.removeEventListener("dispose",R),i.releaseStatesOfObject(G),t.remove(G.instanceMatrix),G.instanceColor!==null&&t.remove(G.instanceColor)}return{update:d,dispose:p}}const wc={[Oa]:"LINEAR_TONE_MAPPING",[Fa]:"REINHARD_TONE_MAPPING",[ya]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[Na]:"AGX_TONE_MAPPING",[Ua]:"NEUTRAL_TONE_MAPPING",[Da]:"CUSTOM_TONE_MAPPING"};function Dc(e,n,t,i,c,s){const d=new Dt(n,t,{type:e,depthBuffer:c,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,R=null,E=null;const G=new ga;G.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new li([0,2,0,0,2,0],2));const I=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new Ft(G,I),g=new Hr(-1,1,1,-1,0,1);let b=null,D=null,f=!1,l,_=null,U=[],M=!1;this.setSize=function(C,x){d.setSize(C,x),p!==null&&p.setSize(C,x),R!==null&&R.setSize(C,x);for(let o=0;o<U.length;o++){const h=U[o];h.setSize&&h.setSize(C,x)}},this.setEffects=function(C){U=C,M=U.length>0&&U[0].isRenderPass===!0;const x=d.width,o=d.height;U.length>0&&p===null&&(p=new Dt(x,o,{type:yt,depthBuffer:!1,stencilBuffer:!1}),R=new Dt(x,o,{type:yt,depthBuffer:!1,stencilBuffer:!1}));const h=c===!0&&U.some(Y=>Y.needsDepthTexture===!0);h!==(d.depthTexture!==null)&&(h===!0&&E===null&&(E=new cn(x,o),s===!0&&(E.format=Kt,E.type=jt)),d.dispose(),d.depthTexture=h?E:null,d.resolveDepthBuffer=h,d.storeMultisampledDepthBuffer=h);for(let Y=0;Y<U.length;Y++){const N=U[Y];N.setSize&&N.setSize(x,o),h&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(E)}},this.begin=function(C,x){if(f||C.toneMapping===It&&U.length===0)return!1;if(_=x,x!==null){const o=x.width,h=x.height;(d.width!==o||d.height!==h)&&this.setSize(o,h)}return M===!1&&C.setRenderTarget(d),l=C.toneMapping,C.toneMapping=It,!0},this.hasRenderPass=function(){return M},this.end=function(C,x){C.toneMapping=l,f=!0;let o=d,h=p;for(let Y=0;Y<U.length;Y++){const N=U[Y];N.enabled!==!1&&(N.render(C,h,o,x),N.needsSwap!==!1&&(o=h,h=h===p?R:p))}if(b!==C.outputColorSpace||D!==C.toneMapping){b=C.outputColorSpace,D=C.toneMapping,I.defines={},et.getTransfer(b)===qe&&(I.defines.SRGB_TRANSFER="");const Y=wc[D];Y&&(I.defines[Y]=""),I.needsUpdate=!0}I.uniforms.tDiffuse.value=o.texture,C.setRenderTarget(_),C.render(S,g),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){d.dispose(),p!==null&&p.dispose(),R!==null&&R.dispose(),G.dispose(),I.dispose()}}const Xa=new xo,qa=new cn(1,1),Ka=new va(1),Ya=new La,Za=new Mo,$a=new ba,$i=[],Qi=[],Ji=new Float32Array(16),ji=new Float32Array(9),ea=new Float32Array(4);function en(e,n,t){const i=e[0];if(i<=0||i>0)return e;const c=n*t;let s=$i[c];if(s===void 0&&(s=new Float32Array(c),$i[c]=s),n!==0){i.toArray(s,0);for(let d=1,p=0;d!==n;++d)p+=t,e[d].toArray(s,p)}return s}function at(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function rt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function bn(e,n){let t=Qi[n];t===void 0&&(t=new Int32Array(n),Qi[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Uc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Nc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2fv(this.addr,n),rt(t,n)}}function Ic(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(at(t,n))return;e.uniform3fv(this.addr,n),rt(t,n)}}function yc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4fv(this.addr,n),rt(t,n)}}function Fc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),rt(t,n)}else{if(at(t,i))return;ea.set(i),e.uniformMatrix2fv(this.addr,!1,ea),rt(t,i)}}function Oc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),rt(t,n)}else{if(at(t,i))return;ji.set(i),e.uniformMatrix3fv(this.addr,!1,ji),rt(t,i)}}function Bc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),rt(t,n)}else{if(at(t,i))return;Ji.set(i),e.uniformMatrix4fv(this.addr,!1,Ji),rt(t,i)}}function Gc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Hc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2iv(this.addr,n),rt(t,n)}}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3iv(this.addr,n),rt(t,n)}}function Wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4iv(this.addr,n),rt(t,n)}}function kc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2uiv(this.addr,n),rt(t,n)}}function Xc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3uiv(this.addr,n),rt(t,n)}}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4uiv(this.addr,n),rt(t,n)}}function Cn(e){return e.version===0&&(e.compareFunction=_a,e.needsUpdate=!0),e}function Kc(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c);let s;this.type===e.SAMPLER_2D_SHADOW?s=Cn(qa):s=Xa,t.setTexture2D(n||s,c)}function Yc(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture3D(n||Za,c)}function Zc(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Cn(Ka):s=$a,t.setTextureCube(n||s,c)}function $c(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture2DArray(n||Ya,c)}function Qc(e){switch(e){case 5126:return Uc;case 35664:return Nc;case 35665:return Ic;case 35666:return yc;case 35674:return Fc;case 35675:return Oc;case 35676:return Bc;case 5124:case 35670:return Gc;case 35667:case 35671:return Hc;case 35668:case 35672:return Vc;case 35669:case 35673:return Wc;case 5125:return kc;case 36294:return zc;case 36295:return Xc;case 36296:return qc;case 35678:case 36198:case 36298:case 36306:case 35682:return Kc;case 35679:case 36299:case 36307:return Yc;case 35680:case 36300:case 36308:case 36293:return Zc;case 36289:case 36303:case 36311:case 36292:return $c}}function Jc(e,n){e.uniform1fv(this.addr,n)}function jc(e,n){const t=en(n,this.size,2);e.uniform2fv(this.addr,t)}function ef(e,n){const t=en(n,this.size,3);e.uniform3fv(this.addr,t)}function tf(e,n){const t=en(n,this.size,4);e.uniform4fv(this.addr,t)}function nf(e,n){const t=en(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function af(e,n){const t=en(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function rf(e,n){const t=en(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function of(e,n){e.uniform1iv(this.addr,n)}function sf(e,n){e.uniform2iv(this.addr,n)}function lf(e,n){e.uniform3iv(this.addr,n)}function cf(e,n){e.uniform4iv(this.addr,n)}function ff(e,n){e.uniform1uiv(this.addr,n)}function df(e,n){e.uniform2uiv(this.addr,n)}function uf(e,n){e.uniform3uiv(this.addr,n)}function pf(e,n){e.uniform4uiv(this.addr,n)}function hf(e,n,t){const i=this.cache,c=n.length,s=bn(t,c);at(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));let d;this.type===e.SAMPLER_2D_SHADOW?d=Cn(qa):d=Xa;for(let p=0;p!==c;++p)t.setTexture2D(n[p]||d,s[p])}function mf(e,n,t){const i=this.cache,c=n.length,s=bn(t,c);at(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));for(let d=0;d!==c;++d)t.setTexture3D(n[d]||Za,s[d])}function _f(e,n,t){const i=this.cache,c=n.length,s=bn(t,c);at(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=Cn(Ka):d=$a;for(let p=0;p!==c;++p)t.setTextureCube(n[p]||d,s[p])}function gf(e,n,t){const i=this.cache,c=n.length,s=bn(t,c);at(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));for(let d=0;d!==c;++d)t.setTexture2DArray(n[d]||Ya,s[d])}function vf(e){switch(e){case 5126:return Jc;case 35664:return jc;case 35665:return ef;case 35666:return tf;case 35674:return nf;case 35675:return af;case 35676:return rf;case 5124:case 35670:return of;case 35667:case 35671:return sf;case 35668:case 35672:return lf;case 35669:case 35673:return cf;case 5125:return ff;case 36294:return df;case 36295:return uf;case 36296:return pf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return mf;case 35680:case 36300:case 36308:case 36293:return _f;case 36289:case 36303:case 36311:case 36292:return gf}}class Sf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qc(t.type)}}class Ef{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vf(t.type)}}class Mf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const c=this.seq;for(let s=0,d=c.length;s!==d;++s){const p=c[s];p.setValue(n,t[p.id],i)}}}const Bn=/(\w+)(\])?(\[|\.)?/g;function ta(e,n){e.seq.push(n),e.map[n.id]=n}function xf(e,n,t){const i=e.name,c=i.length;for(Bn.lastIndex=0;;){const s=Bn.exec(i),d=Bn.lastIndex;let p=s[1];const R=s[2]==="]",E=s[3];if(R&&(p=p|0),E===void 0||E==="["&&d+2===c){ta(t,E===void 0?new Sf(p,e,n):new Ef(p,e,n));break}else{let I=t.map[p];I===void 0&&(I=new Mf(p),ta(t,I)),t=I}}}class Mn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const p=n.getActiveUniform(t,d),R=n.getUniformLocation(t,p.name);xf(p,R,this)}const c=[],s=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?c.push(d):s.push(d);c.length>0&&(this.seq=c.concat(s))}setValue(n,t,i,c){const s=this.map[t];s!==void 0&&s.setValue(n,i,c)}setOptional(n,t,i){const c=t[i];c!==void 0&&this.setValue(n,i,c)}static upload(n,t,i,c){for(let s=0,d=t.length;s!==d;++s){const p=t[s],R=i[p.id];R.needsUpdate!==!1&&p.setValue(n,R.value,c)}}static seqWithValue(n,t){const i=[];for(let c=0,s=n.length;c!==s;++c){const d=n[c];d.id in t&&i.push(d)}return i}}function na(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Tf=37297;let Af=0;function Rf(e,n){const t=e.split(`
`),i=[],c=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let d=c;d<s;d++){const p=d+1;i.push(`${p===n?">":" "} ${p}: ${t[d]}`)}return i.join(`
`)}const ia=new Ie;function bf(e){et._getMatrix(ia,et.workingColorSpace,e);const n=`mat3( ${ia.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case wa:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function aa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const d=/ERROR: 0:(\d+)/.exec(s);if(d){const p=parseInt(d[1]);return t.toUpperCase()+`

`+s+`

`+Rf(e.getShaderSource(n),p)}else return s}function Cf(e,n){const t=bf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Pf={[Oa]:"Linear",[Fa]:"Reinhard",[ya]:"Cineon",[Ia]:"ACESFilmic",[Na]:"AgX",[Ua]:"Neutral",[Da]:"Custom"};function Lf(e,n){const t=Pf[n];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gn=new Be;function wf(){et.getLuminanceCoefficients(gn);const e=gn.x.toFixed(4),n=gn.y.toFixed(4),t=gn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Df(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sn).join(`
`)}function Uf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Nf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let c=0;c<i;c++){const s=e.getActiveAttrib(n,c),d=s.name;let p=1;s.type===e.FLOAT_MAT2&&(p=2),s.type===e.FLOAT_MAT3&&(p=3),s.type===e.FLOAT_MAT4&&(p=4),t[d]={type:s.type,location:e.getAttribLocation(n,d),locationSize:p}}return t}function sn(e){return e!==""}function ra(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function oa(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const If=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xn(e){return e.replace(If,yf)}function yf(e,n){const t=Ue[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Xn(t)}const Ff=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sa(e){return e.replace(Ff,Of)}function Of(e,n,t,i){let c="";for(let s=parseInt(n);s<parseInt(t);s++)c+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return c}function la(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Bf={[vn]:"SHADOWMAP_TYPE_PCF",[on]:"SHADOWMAP_TYPE_VSM"};function Gf(e){return Bf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hf={[dn]:"ENVMAP_MODE_REFRACTION"};function Vf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Hf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wf={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[So]:"ENVMAP_BLENDING_MIX",[vo]:"ENVMAP_BLENDING_ADD"};function kf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Wf[e.combine]||"ENVMAP_BLENDING_NONE"}function zf(e,n,t,i){const c=e.getContext(),s=t.defines;let d=t.vertexShader,p=t.fragmentShader;const R=Gf(t),E=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=Vf(t),I=kf(t),S=Df(t),g=Uf(s),b=c.createProgram();let D,f,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sn).join(`
`),D.length>0&&(D+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sn).join(`
`),f.length>0&&(f+=`
`)):(D=[la(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+G:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+R:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sn).join(`
`),f=[la(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.envMap?"#define "+G:"",t.envMap?"#define "+I:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+R:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==It?"#define TONE_MAPPING":"",t.toneMapping!==It?Ue.tonemapping_pars_fragment:"",t.toneMapping!==It?Lf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Cf("linearToOutputTexel",t.outputColorSpace),wf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sn).join(`
`)),d=Xn(d),d=ra(d,t),d=oa(d,t),p=Xn(p),p=ra(p,t),p=oa(p,t),d=sa(d),p=sa(p),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,D=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,f=["#define varying in",t.glslVersion===Xi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=l+D+d,U=l+f+p,M=na(c,c.VERTEX_SHADER,_),C=na(c,c.FRAGMENT_SHADER,U);c.attachShader(b,M),c.attachShader(b,C),t.index0AttributeName!==void 0?c.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&c.bindAttribLocation(b,0,"position"),c.linkProgram(b);function x(N){if(e.debug.checkShaderErrors){const y=c.getProgramInfoLog(b)||"",q=c.getShaderInfoLog(M)||"",Z=c.getShaderInfoLog(C)||"",A=y.trim(),$=q.trim(),H=Z.trim();let O=!0,ne=!0;if(c.getProgramParameter(b,c.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,b,M,C);else{const K=aa(c,M,"vertex"),Q=aa(c,C,"fragment");$e("WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(b,c.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+A+`
`+K+`
`+Q)}else A!==""?We("WebGLProgram: Program Info Log:",A):($===""||H==="")&&(ne=!1);ne&&(N.diagnostics={runnable:O,programLog:A,vertexShader:{log:$,prefix:D},fragmentShader:{log:H,prefix:f}})}c.deleteShader(M),c.deleteShader(C),o=new Mn(c,b),h=Nf(c,b)}let o;this.getUniforms=function(){return o===void 0&&x(this),o};let h;this.getAttributes=function(){return h===void 0&&x(this),h};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=c.getProgramParameter(b,Tf)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),c.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Af++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=C,this}let Xf=0;class qf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const c=this._getShaderCacheForMaterial(n);return c.has(t)===!1&&(c.add(t),t.usedTimes++),c.has(i)===!1&&(c.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Kf(n),t.set(n,i)),i}}class Kf{constructor(n){this.id=Xf++,this.code=n,this.usedTimes=0}}function Yf(e){return e===Jt||e===kn||e===zn}function Zf(e,n,t,i,c,s){const d=new mo,p=new qf,R=new Set,E=[],G=new Map,I=i.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(o){return R.add(o),o===0?"uv":`uv${o}`}function b(o,h,Y,N,y,q){const Z=N.fog,A=y.geometry,$=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?N.environment:null,H=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,O=n.get(o.envMap||$,H),ne=S[o.type];let K=i.precision;o.precision!==null&&(K=i.getMaxPrecision(o.precision),K!==o.precision&&We("WebGLProgram.getParameters:",o.precision,"not supported, using",K,"instead."));const Q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ee=Q!==void 0?Q.length:0;let Te=0;A.morphAttributes.position!==void 0&&(Te=1),A.morphAttributes.normal!==void 0&&(Te=2),A.morphAttributes.color!==void 0&&(Te=3);let Le,z,he,Se;if(ne){const de=Lt[ne];Le=de.vertexShader,z=de.fragmentShader}else{Le=o.vertexShader,z=o.fragmentShader;const de=p.getVertexShaderStage(o),Ve=p.getFragmentShaderStage(o);p.update(o,de,Ve),he=de.id,Se=Ve.id}const Re=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),Ne=y.isInstancedMesh===!0,mt=y.isBatchedMesh===!0,be=!!o.map,Ke=!!o.matcap,ke=!!O,ye=ke&&O.isPMREMTexture===!0,ct=!!o.aoMap,nt=!!o.lightMap,_t=!!o.bumpMap&&o.wireframe===!1,Je=!!o.normalMap,Ct=!!o.displacementMap,ot=!!o.emissiveMap,Et=!!o.metalnessMap,Mt=!!o.roughnessMap,xt=o.anisotropy>0,T=o.clearcoat>0,Tt=o.diffuseRoughness>0,Ye=o.dispersion>0,Ze=o.retroreflectivity>0,fe=o.iridescence>0,it=o.sheen>0,Ae=o.transmission>0,Ce=xt&&!!o.anisotropyMap,u=T&&!!o.clearcoatMap,a=T&&!!o.clearcoatNormalMap,L=T&&!!o.clearcoatRoughnessMap,J=Tt&&!!o.diffuseRoughnessMap,X=fe&&!!o.iridescenceMap,ie=fe&&!!o.iridescenceThicknessMap,le=it&&!!o.sheenColorMap,V=it&&!!o.sheenRoughnessMap,W=!!o.specularMap,re=!!o.specularColorMap,m=!!o.specularIntensityMap,k=Ae&&!!o.transmissionMap,B=Ae&&!!o.thicknessMap,oe=!!o.gradientMap,te=!!o.alphaMap,ae=o.alphaTest>0,Me=!!o.alphaHash,De=!!o.extensions;let j=It;o.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(j=e.toneMapping);const xe=ye?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,we={shaderID:ne,shaderType:o.type,shaderName:o.name,vertexShader:Le,fragmentShader:z,defines:o.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:K,batching:mt,batchingColor:mt&&y._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&y.instanceColor!==null,instancingMorph:Ne&&y.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:be,matcap:Ke,envMap:ke,envMapMode:ke&&O.mapping,envMapPMREM:ye,envMapMaxLod:ye?xe.length-1:null,envMapSize:ye?xe[0].width:null,aoMap:ct,lightMap:nt,bumpMap:_t,normalMap:Je,displacementMap:Ct,emissiveMap:ot,normalMapObjectSpace:Je&&o.normalMapType===ao,normalMapTangentSpace:Je&&o.normalMapType===pi,packedNormalMap:Je&&o.normalMapType===pi&&Yf(o.normalMap.format),metalnessMap:Et,roughnessMap:Mt,anisotropy:xt,anisotropyMap:Ce,clearcoat:T,clearcoatMap:u,clearcoatNormalMap:a,clearcoatRoughnessMap:L,diffuseRoughness:Tt,diffuseRoughnessMap:J,dispersion:Ye,retroreflection:Ze,iridescence:fe,iridescenceMap:X,iridescenceThicknessMap:ie,sheen:it,sheenColorMap:le,sheenRoughnessMap:V,specularMap:W,specularColorMap:re,specularIntensityMap:m,transmission:Ae,transmissionMap:k,thicknessMap:B,gradientMap:oe,opaque:o.transparent===!1&&o.blending===En&&o.alphaToCoverage===!1,alphaMap:te,alphaTest:ae,alphaHash:Me,combine:o.combine,mapUv:be&&g(o.map.channel),aoMapUv:ct&&g(o.aoMap.channel),lightMapUv:nt&&g(o.lightMap.channel),bumpMapUv:_t&&g(o.bumpMap.channel),normalMapUv:Je&&g(o.normalMap.channel),displacementMapUv:Ct&&g(o.displacementMap.channel),emissiveMapUv:ot&&g(o.emissiveMap.channel),metalnessMapUv:Et&&g(o.metalnessMap.channel),roughnessMapUv:Mt&&g(o.roughnessMap.channel),anisotropyMapUv:Ce&&g(o.anisotropyMap.channel),clearcoatMapUv:u&&g(o.clearcoatMap.channel),clearcoatNormalMapUv:a&&g(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&g(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&g(o.diffuseRoughnessMap.channel),iridescenceMapUv:X&&g(o.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(o.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(o.sheenColorMap.channel),sheenRoughnessMapUv:V&&g(o.sheenRoughnessMap.channel),specularMapUv:W&&g(o.specularMap.channel),specularColorMapUv:re&&g(o.specularColorMap.channel),specularIntensityMapUv:m&&g(o.specularIntensityMap.channel),transmissionMapUv:k&&g(o.transmissionMap.channel),thicknessMapUv:B&&g(o.thicknessMap.channel),alphaMapUv:te&&g(o.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Je||xt),vertexNormals:!!A.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(be||te),fog:!!Z,useFog:o.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||A.attributes.normal===void 0&&Je===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:I,reversedDepthBuffer:me,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Te,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:q.filter(de=>de.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:o.dithering,shadowMapEnabled:e.shadowMap.enabled&&Y.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:be&&o.map.isVideoTexture===!0&&et.getTransfer(o.map.colorSpace)===qe,decodeVideoTextureEmissive:ot&&o.emissiveMap.isVideoTexture===!0&&et.getTransfer(o.emissiveMap.colorSpace)===qe,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===Nt,flipSided:o.side===St,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:De&&o.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&o.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return we.vertexUv1s=R.has(1),we.vertexUv2s=R.has(2),we.vertexUv3s=R.has(3),R.clear(),we}function D(o){const h=[];if(o.shaderID?h.push(o.shaderID):(h.push(o.customVertexShaderID),h.push(o.customFragmentShaderID)),o.defines!==void 0)for(const Y in o.defines)h.push(Y),h.push(o.defines[Y]);return o.isRawShaderMaterial===!1&&(f(h,o),l(h,o),h.push(e.outputColorSpace)),h.push(o.customProgramCacheKey),h.join()}function f(o,h){o.push(h.precision),o.push(h.outputColorSpace),o.push(h.envMapMode),o.push(h.envMapPMREM),o.push(h.envMapMaxLod),o.push(h.envMapSize),o.push(h.mapUv),o.push(h.alphaMapUv),o.push(h.lightMapUv),o.push(h.aoMapUv),o.push(h.bumpMapUv),o.push(h.normalMapUv),o.push(h.displacementMapUv),o.push(h.emissiveMapUv),o.push(h.metalnessMapUv),o.push(h.roughnessMapUv),o.push(h.anisotropyMapUv),o.push(h.clearcoatMapUv),o.push(h.clearcoatNormalMapUv),o.push(h.clearcoatRoughnessMapUv),o.push(h.diffuseRoughnessMapUv),o.push(h.iridescenceMapUv),o.push(h.iridescenceThicknessMapUv),o.push(h.sheenColorMapUv),o.push(h.sheenRoughnessMapUv),o.push(h.specularMapUv),o.push(h.specularColorMapUv),o.push(h.specularIntensityMapUv),o.push(h.transmissionMapUv),o.push(h.thicknessMapUv),o.push(h.combine),o.push(h.fogExp2),o.push(h.sizeAttenuation),o.push(h.morphTargetsCount),o.push(h.numSunLights),o.push(h.numDirLights),o.push(h.numPointLights),o.push(h.numSpotLights),o.push(h.numSpotLightMaps),o.push(h.numHemiLights),o.push(h.numRectAreaLights),o.push(h.numSunLightShadows),o.push(h.numDirLightShadows),o.push(h.numPointLightShadows),o.push(h.numSpotLightShadows),o.push(h.numSpotLightShadowsWithMaps),o.push(h.numLightProbes),o.push(h.numLightProbeGrids),o.push(h.shadowMapType),o.push(h.toneMapping),o.push(h.numClippingPlanes),o.push(h.numClipIntersection),o.push(h.depthPacking)}function l(o,h){d.disableAll(),h.instancing&&d.enable(0),h.instancingColor&&d.enable(1),h.instancingMorph&&d.enable(2),h.matcap&&d.enable(3),h.envMap&&d.enable(4),h.normalMapObjectSpace&&d.enable(5),h.normalMapTangentSpace&&d.enable(6),h.clearcoat&&d.enable(7),h.iridescence&&d.enable(8),h.alphaTest&&d.enable(9),h.vertexColors&&d.enable(10),h.vertexAlphas&&d.enable(11),h.vertexUv1s&&d.enable(12),h.vertexUv2s&&d.enable(13),h.vertexUv3s&&d.enable(14),h.vertexTangents&&d.enable(15),h.anisotropy&&d.enable(16),h.alphaHash&&d.enable(17),h.batching&&d.enable(18),h.dispersion&&d.enable(19),h.retroreflection&&d.enable(24),h.diffuseRoughness&&d.enable(25),h.batchingColor&&d.enable(20),h.gradientMap&&d.enable(21),h.packedNormalMap&&d.enable(22),h.vertexNormals&&d.enable(23),o.push(d.mask),d.disableAll(),h.fog&&d.enable(0),h.useFog&&d.enable(1),h.flatShading&&d.enable(2),h.logarithmicDepthBuffer&&d.enable(3),h.reversedDepthBuffer&&d.enable(4),h.skinning&&d.enable(5),h.morphTargets&&d.enable(6),h.morphNormals&&d.enable(7),h.morphColors&&d.enable(8),h.premultipliedAlpha&&d.enable(9),h.shadowMapEnabled&&d.enable(10),h.doubleSided&&d.enable(11),h.flipSided&&d.enable(12),h.useDepthPacking&&d.enable(13),h.dithering&&d.enable(14),h.transmission&&d.enable(15),h.sheen&&d.enable(16),h.opaque&&d.enable(17),h.pointsUvs&&d.enable(18),h.decodeVideoTexture&&d.enable(19),h.decodeVideoTextureEmissive&&d.enable(20),h.alphaToCoverage&&d.enable(21),h.numLightProbeGrids>0&&d.enable(22),h.hasPositionAttribute&&d.enable(23),o.push(d.mask)}function _(o){const h=S[o.type];let Y;if(h){const N=Lt[h];Y=io.clone(N.uniforms)}else Y=o.uniforms;return Y}function U(o,h){let Y=G.get(h);return Y!==void 0?++Y.usedTimes:(Y=new zf(e,h,o,c),E.push(Y),G.set(h,Y)),Y}function M(o){if(--o.usedTimes===0){const h=E.indexOf(o);E[h]=E[E.length-1],E.pop(),G.delete(o.cacheKey),o.destroy()}}function C(o){p.remove(o)}function x(){p.dispose()}return{getParameters:b,getProgramCacheKey:D,getUniforms:_,acquireProgram:U,releaseProgram:M,releaseShaderCache:C,programs:E,dispose:x}}function $f(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let p=e.get(d);return p===void 0&&(p={},e.set(d,p)),p}function i(d){e.delete(d)}function c(d,p,R){e.get(d)[p]=R}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:c,dispose:s}}function Qf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ca(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function fa(){const e=[];let n=0;const t=[],i=[],c=[];function s(){n=0,t.length=0,i.length=0,c.length=0}function d(S){let g=0;return S.isInstancedMesh&&(g+=2),S.isSkinnedMesh&&(g+=1),g}function p(S,g,b,D,f,l){let _=e[n];return _===void 0?(_={id:S.id,object:S,geometry:g,material:b,materialVariant:d(S),groupOrder:D,renderOrder:S.renderOrder,z:f,group:l},e[n]=_):(_.id=S.id,_.object=S,_.geometry=g,_.material=b,_.materialVariant=d(S),_.groupOrder=D,_.renderOrder=S.renderOrder,_.z=f,_.group=l),n++,_}function R(S,g,b,D,f,l,_){_.reversedDepth===!0&&(f=-f);const U=p(S,g,b,D,f,l);b.transmission>0?i.push(U):b.transparent===!0?c.push(U):t.push(U)}function E(S,g,b,D,f,l){const _=p(S,g,b,D,f,l);b.transmission>0?i.unshift(_):b.transparent===!0?c.unshift(_):t.unshift(_)}function G(S,g){t.length>1&&t.sort(S||Qf),i.length>1&&i.sort(g||ca),c.length>1&&c.sort(g||ca)}function I(){for(let S=n,g=e.length;S<g;S++){const b=e[S];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:c,init:s,push:R,unshift:E,finish:I,sort:G}}function Jf(){let e=new WeakMap;function n(i,c){const s=e.get(i);let d;return s===void 0?(d=new fa,e.set(i,[d])):c>=s.length?(d=new fa,s.push(d)):d=s[c],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function jf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Be,color:new Qe};break;case"SpotLight":t={position:new Be,direction:new Be,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Be,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Be,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Be,halfWidth:new Be,halfHeight:new Be};break}return e[n.id]=t,t}}}function ed(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let td=0;function nd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function id(e){const n=new jf,t=ed(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)i.probe.push(new Be);const c=new Be,s=new Qt,d=new Qt;function p(E){let G=0,I=0,S=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let g=0,b=0,D=0,f=0,l=0,_=0,U=0,M=0,C=0,x=0,o=0,h=0,Y=0,N=0;E.sort(nd);for(let q=0,Z=E.length;q<Z;q++){const A=E[q],$=A.color,H=A.intensity,O=A.distance;let ne=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Jt?ne=A.shadow.map.texture:ne=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)G+=$.r*H,I+=$.g*H,S+=$.b*H;else if(A.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(A.sh.coefficients[K],H);N++}else if(A.isSunLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Q=A.shadow,ee=t.get(A);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[b]=ee,i.sunShadowMap[b]=ne;const Te=Q.getViewportCount();for(let Le=0;Le<Te;Le++)i.sunShadowMatrix[D+Le]=Q.getMatrix(Le),i.sunShadowCascade[D+Le]=Q._cascadeData[Le];D+=Te,b++}i.sun[g]=K,g++}else if(A.isDirectionalLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Q=A.shadow,ee=t.get(A);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=ne,i.directionalShadowMatrix[f]=A.shadow.matrix,C++}i.directional[f]=K,f++}else if(A.isSpotLight){const K=n.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy($).multiplyScalar(H),K.distance=O,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,i.spot[_]=K;const Q=A.shadow;if(A.map&&(i.spotLightMap[h]=A.map,h++,Q.updateMatrices(A),A.castShadow&&Y++),i.spotLightMatrix[_]=Q.matrix,A.castShadow){const ee=t.get(A);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=ne,o++}_++}else if(A.isRectAreaLight){const K=n.get(A);K.color.copy($).multiplyScalar(H),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),i.rectArea[U]=K,U++}else if(A.isPointLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){const Q=A.shadow,ee=t.get(A);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,i.pointShadow[l]=ee,i.pointShadowMap[l]=ne,i.pointShadowMatrix[l]=A.shadow.matrix,x++}i.point[l]=K,l++}else if(A.isHemisphereLight){const K=n.get(A);K.skyColor.copy(A.color).multiplyScalar(H),K.groundColor.copy(A.groundColor).multiplyScalar(H),i.hemi[M]=K,M++}}U>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=G,i.ambient[1]=I,i.ambient[2]=S;const y=i.hash;(y.sunLength!==g||y.directionalLength!==f||y.pointLength!==l||y.spotLength!==_||y.rectAreaLength!==U||y.hemiLength!==M||y.numSunShadows!==b||y.numDirectionalShadows!==C||y.numPointShadows!==x||y.numSpotShadows!==o||y.numSpotMaps!==h||y.numLightProbes!==N)&&(i.sun.length=g,i.directional.length=f,i.spot.length=_,i.rectArea.length=U,i.point.length=l,i.hemi.length=M,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=o,i.spotShadowMap.length=o,i.spotLightMatrix.length=o+h-Y,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=Y,i.numLightProbes=N,y.sunLength=g,y.directionalLength=f,y.pointLength=l,y.spotLength=_,y.rectAreaLength=U,y.hemiLength=M,y.numSunShadows=b,y.numDirectionalShadows=C,y.numPointShadows=x,y.numSpotShadows=o,y.numSpotMaps=h,y.numLightProbes=N,i.version=td++)}function R(E,G){let I=0,S=0,g=0,b=0,D=0,f=0;const l=G.matrixWorldInverse;for(let _=0,U=E.length;_<U;_++){const M=E[_];if(M.isSunLight){const C=i.sun[I];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(l),I++}else if(M.isDirectionalLight){const C=i.directional[S];C.direction.setFromMatrixPosition(M.matrixWorld),c.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(c),C.direction.transformDirection(l),S++}else if(M.isSpotLight){const C=i.spot[b];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(l),C.direction.setFromMatrixPosition(M.matrixWorld),c.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(c),C.direction.transformDirection(l),b++}else if(M.isRectAreaLight){const C=i.rectArea[D];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(l),d.identity(),s.copy(M.matrixWorld),s.premultiply(l),d.extractRotation(s),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),D++}else if(M.isPointLight){const C=i.point[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(l),g++}else if(M.isHemisphereLight){const C=i.hemi[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(l),f++}}}return{setup:p,setupView:R,state:i}}function da(e){const n=new id(e),t=[],i=[],c=[];function s(I){G.camera=I,t.length=0,i.length=0,c.length=0}function d(I){I.isLightProbeGrid?c.push(I):t.push(I)}function p(I){i.push(I)}function R(){n.setup(t),c.sort((I,S)=>I.priority-S.priority||I.id-S.id)}function E(I){n.setupView(t,I)}const G={lightsArray:t,shadowsArray:i,lightProbeGridArray:c,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:G,setupLights:R,setupLightsView:E,pushLight:d,pushShadow:p}}function ad(e){let n=new WeakMap;function t(c,s=0){const d=n.get(c);let p;return d===void 0?(p=new da(e),n.set(c,[p])):s>=d.length?(p=new da(e),d.push(p)):p=d[s],p}function i(){n=new WeakMap}return{get:t,dispose:i}}const rd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,od=`uniform sampler2D shadow_pass;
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
}`,sd=[new Be(1,0,0),new Be(-1,0,0),new Be(0,1,0),new Be(0,-1,0),new Be(0,0,1),new Be(0,0,-1)],ld=[new Be(0,-1,0),new Be(0,-1,0),new Be(0,0,1),new Be(0,0,-1),new Be(0,-1,0),new Be(0,-1,0)],ua=new Qt,an=new Be,Gn=new Be;function cd(e,n,t){let i=new pa;const c=new ht,s=new ht,d=new vt,p=new yr,R=new Fr,E={},G=t.maxTextureSize,I={[ln]:St,[St]:ln,[Nt]:Nt},S=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:rd,fragmentShader:od}),g=S.clone();g.defines.HORIZONTAL_PASS=1;const b=new ga;b.setAttribute("position",new Or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new Ft(b,S),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vn;let l=this.type;this.render=function(x,o,h){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||x.length===0)return;this.type===Br&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vn);const Y=e.getRenderTarget(),N=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),q=e.state;q.setBlending($t),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const Z=l!==this.type;Z&&o.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach($=>$.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,$=x.length;A<$;A++){const H=x[A],O=H.shadow;if(O===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;c.copy(O.mapSize);const ne=O.getFrameExtents();c.multiply(ne),s.copy(O.mapSize),(c.x>G||c.y>G)&&(c.x>G&&(s.x=Math.floor(G/ne.x),c.x=s.x*ne.x,O.mapSize.x=s.x),c.y>G&&(s.y=Math.floor(G/ne.y),c.y=s.y*ne.y,O.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=K,O.map===null||Z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===on){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dt(c.x,c.y,{format:Jt,type:yt,minFilter:bt,magFilter:bt,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new cn(c.x,c.y,Gt),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=fn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=qt,O.map.depthTexture.magFilter=qt}else H.isPointLight?(O.map=new qn(c.x),O.map.depthTexture=new va(c.x,Yt)):(O.map=new Dt(c.x,c.y),O.map.depthTexture=new cn(c.x,c.y,Yt)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=fn,this.type===vn?(O.map.depthTexture.compareFunction=K?ha:ma,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=qt,O.map.depthTexture.magFilter=qt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==c.x||O.map.height!==c.y)&&O.map.setSize(c.x,c.y);const Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,h);const ee=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:h.layers;for(let Te=0;Te<Q;Te++){const Le=O.getCamera(Te);if(H.isPointLight){const z=O.camera,he=O.matrix,Se=H.distance||z.far;Se!==z.far&&(z.far=Se,z.updateProjectionMatrix()),an.setFromMatrixPosition(H.matrixWorld),z.position.copy(an),Gn.copy(z.position),Gn.add(sd[Te]),z.up.copy(ld[Te]),z.lookAt(Gn),z.updateMatrixWorld(),he.makeTranslation(-an.x,-an.y,-an.z),ua.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ua,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,Te),e.clear();else{Te===0&&(e.setRenderTarget(O.map),e.clear());const z=O.getViewport(Te);d.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),q.viewport(d)}i=O.getFrustum(Te),M(o,h,Le,H,ee,this.type)}O.isPointLightShadow!==!0&&this.type===on&&_(O,h),O.needsUpdate=!1}l=this.type,f.needsUpdate=!1,e.setRenderTarget(Y,N,y)};function _(x,o){const h=n.update(D);S.defines.VSM_SAMPLES!==x.blurSamples&&(S.defines.VSM_SAMPLES=x.blurSamples,g.defines.VSM_SAMPLES=x.blurSamples,S.needsUpdate=!0,g.needsUpdate=!0),x.mapPass===null?x.mapPass=new Dt(c.x,c.y,{format:Jt,type:yt}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),S.uniforms.shadow_pass.value=x.map.depthTexture,S.uniforms.resolution.value.set(x.map.width,x.map.height),S.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(o,null,h,S,D,null),g.uniforms.shadow_pass.value=x.mapPass.texture,g.uniforms.resolution.value.set(x.map.width,x.map.height),g.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(o,null,h,g,D,null)}function U(x,o,h,Y){let N=null;const y=h.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(y!==void 0)N=y;else if(N=h.isPointLight===!0?R:p,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const q=N.uuid,Z=o.uuid;let A=E[q];A===void 0&&(A={},E[q]=A);let $=A[Z];$===void 0&&($=N.clone(),A[Z]=$,o.addEventListener("dispose",C)),N=$}if(N.visible=o.visible,N.wireframe=o.wireframe,Y===on?N.side=o.shadowSide!==null?o.shadowSide:o.side:N.side=o.shadowSide!==null?o.shadowSide:I[o.side],N.alphaMap=o.alphaMap,N.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,N.map=o.map,N.clipShadows=o.clipShadows,N.clippingPlanes=o.clippingPlanes,N.clipIntersection=o.clipIntersection,N.displacementMap=o.displacementMap,N.displacementScale=o.displacementScale,N.displacementBias=o.displacementBias,N.wireframeLinewidth=o.wireframeLinewidth,N.linewidth=o.linewidth,h.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const q=e.properties.get(N);q.light=h}return N}function M(x,o,h,Y,N,y){if(x.visible===!1)return;if(x.layers.test(N)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&y===on)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,x.matrixWorld);const A=n.update(x),$=x.material;if(Array.isArray($)){const H=A.groups;for(let O=0,ne=H.length;O<ne;O++){const K=H[O],Q=$[K.materialIndex];if(Q&&Q.visible){const ee=U(x,Q,Y,y);x.onBeforeShadow(e,x,o,h,A,ee,K),e.renderBufferDirect(h,null,A,ee,x,K),x.onAfterShadow(e,x,o,h,A,ee,K)}}}else if($.visible){const H=U(x,$,Y,y);x.onBeforeShadow(e,x,o,h,A,H,null),e.renderBufferDirect(h,null,A,H,x,null),x.onAfterShadow(e,x,o,h,A,H,null)}}const Z=x.children;for(let A=0,$=Z.length;A<$;A++)M(Z[A],o,h,Y,N,y)}function C(x){x.target.removeEventListener("dispose",C);for(const h in E){const Y=E[h],N=x.target.uuid;N in Y&&(Y[N].dispose(),delete Y[N])}}}function fd(e,n){function t(){let m=!1;const k=new vt;let B=null;const oe=new vt(0,0,0,0);return{setMask:function(te){B!==te&&!m&&(e.colorMask(te,te,te,te),B=te)},setLocked:function(te){m=te},setClear:function(te,ae,Me,De,j){j===!0&&(te*=De,ae*=De,Me*=De),k.set(te,ae,Me,De),oe.equals(k)===!1&&(e.clearColor(te,ae,Me,De),oe.copy(k))},reset:function(){m=!1,B=null,oe.set(-1,0,0,0)}}}function i(){let m=!1,k=!1,B=null,oe=null,te=null;return{setReversed:function(ae){if(k!==ae){const Me=n.get("EXT_clip_control");ae?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),k=ae;const De=te;te=null,this.setClear(De)}},getReversed:function(){return k},setTest:function(ae){ae?me(e.DEPTH_TEST):Ne(e.DEPTH_TEST)},setMask:function(ae){B!==ae&&!m&&(e.depthMask(ae),B=ae)},setFunc:function(ae){if(k&&(ae=To[ae]),oe!==ae){switch(ae){case jr:e.depthFunc(e.NEVER);break;case Jr:e.depthFunc(e.ALWAYS);break;case Qr:e.depthFunc(e.LESS);break;case si:e.depthFunc(e.LEQUAL);break;case $r:e.depthFunc(e.EQUAL);break;case Zr:e.depthFunc(e.GEQUAL);break;case Yr:e.depthFunc(e.GREATER);break;case Kr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=ae}},setLocked:function(ae){m=ae},setClear:function(ae){te!==ae&&(te=ae,k&&(ae=1-ae),e.clearDepth(ae))},reset:function(){m=!1,B=null,oe=null,te=null,k=!1}}}function c(){let m=!1,k=null,B=null,oe=null,te=null,ae=null,Me=null,De=null,j=null;return{setTest:function(xe){m||(xe?me(e.STENCIL_TEST):Ne(e.STENCIL_TEST))},setMask:function(xe){k!==xe&&!m&&(e.stencilMask(xe),k=xe)},setFunc:function(xe,we,de){(B!==xe||oe!==we||te!==de)&&(e.stencilFunc(xe,we,de),B=xe,oe=we,te=de)},setOp:function(xe,we,de){(ae!==xe||Me!==we||De!==de)&&(e.stencilOp(xe,we,de),ae=xe,Me=we,De=de)},setLocked:function(xe){m=xe},setClear:function(xe){j!==xe&&(e.clearStencil(xe),j=xe)},reset:function(){m=!1,k=null,B=null,oe=null,te=null,ae=null,Me=null,De=null,j=null}}}const s=new t,d=new i,p=new c;let R={};const E=new WeakMap;let G={},I={},S={},g=new WeakMap,b=[],D=null,f=!1,l=null,_=null,U=null,M=null,C=null,x=null,o=null,h=new Qe(0,0,0),Y=0,N=!1,y=null,q=null,Z=null,A=null,$=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,ne=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(K)[1]),O=ne>=1):K.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),O=ne>=2);let Q=null,ee={};const Te=e.getParameter(e.SCISSOR_BOX),Le=e.getParameter(e.VIEWPORT),z=new vt().fromArray(Te),he=new vt().fromArray(Le);function Se(m,k,B,oe){const te=new Uint8Array(4),ae=e.createTexture();e.bindTexture(m,ae),e.texParameteri(m,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(m,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Me=0;Me<B;Me++)m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,te):e.texImage2D(k+Me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,te);return ae}const Re={};Re[e.TEXTURE_2D]=Se(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),d.setClear(1),p.setClear(0),me(e.DEPTH_TEST),d.setFunc(si),_t(!1),Je(ci),me(e.CULL_FACE),ct($t);function me(m){G[m]!==!0&&(e.enable(m),G[m]=!0)}function Ne(m){G[m]!==!1&&(e.disable(m),G[m]=!1)}function mt(m,k){return S[m]!==k?(e.bindFramebuffer(m,k),S[m]=k,m===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=k),m===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=k),!0):!1}function be(m,k){let B=b,oe=!1;if(m){B=g.get(k),B===void 0&&(B=[],g.set(k,B));const te=m.textures;if(B.length!==te.length||B[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,Me=te.length;ae<Me;ae++)B[ae]=e.COLOR_ATTACHMENT0+ae;B.length=te.length,oe=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,oe=!0);oe&&e.drawBuffers(B)}function Ke(m){return D!==m?(e.useProgram(m),D=m,!0):!1}const ke={[nn]:e.FUNC_ADD,[dr]:e.FUNC_SUBTRACT,[fr]:e.FUNC_REVERSE_SUBTRACT};ke[Ao]=e.MIN,ke[Ro]=e.MAX;const ye={[br]:e.ZERO,[Rr]:e.ONE,[Ar]:e.SRC_COLOR,[Tr]:e.SRC_ALPHA,[xr]:e.SRC_ALPHA_SATURATE,[Mr]:e.DST_COLOR,[Er]:e.DST_ALPHA,[Sr]:e.ONE_MINUS_SRC_COLOR,[vr]:e.ONE_MINUS_SRC_ALPHA,[gr]:e.ONE_MINUS_DST_COLOR,[_r]:e.ONE_MINUS_DST_ALPHA,[mr]:e.CONSTANT_COLOR,[hr]:e.ONE_MINUS_CONSTANT_COLOR,[pr]:e.CONSTANT_ALPHA,[ur]:e.ONE_MINUS_CONSTANT_ALPHA};function ct(m,k,B,oe,te,ae,Me,De,j,xe){if(m===$t){f===!0&&(Ne(e.BLEND),f=!1);return}if(f===!1&&(me(e.BLEND),f=!0),m!==no){if(m!==l||xe!==N){if((_!==nn||C!==nn)&&(e.blendEquation(e.FUNC_ADD),_=nn,C=nn),xe)switch(m){case En:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ui:e.blendFunc(e.ONE,e.ONE);break;case di:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e("WebGLState: Invalid blending: ",m);break}else switch(m){case En:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ui:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case di:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fi:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",m);break}U=null,M=null,x=null,o=null,h.set(0,0,0),Y=0,l=m,N=xe}return}te=te||k,ae=ae||B,Me=Me||oe,(k!==_||te!==C)&&(e.blendEquationSeparate(ke[k],ke[te]),_=k,C=te),(B!==U||oe!==M||ae!==x||Me!==o)&&(e.blendFuncSeparate(ye[B],ye[oe],ye[ae],ye[Me]),U=B,M=oe,x=ae,o=Me),(De.equals(h)===!1||j!==Y)&&(e.blendColor(De.r,De.g,De.b,j),h.copy(De),Y=j),l=m,N=!1}function nt(m,k){m.side===Nt?Ne(e.CULL_FACE):me(e.CULL_FACE);let B=m.side===St;k&&(B=!B),_t(B),m.blending===En&&m.transparent===!1?ct($t):ct(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),d.setFunc(m.depthFunc),d.setTest(m.depthTest),d.setMask(m.depthWrite),s.setMask(m.colorWrite);const oe=m.stencilWrite;p.setTest(oe),oe&&(p.setMask(m.stencilWriteMask),p.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),p.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),ot(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):Ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function _t(m){y!==m&&(m?e.frontFace(e.CW):e.frontFace(e.CCW),y=m)}function Je(m){m!==eo?(me(e.CULL_FACE),m!==q&&(m===ci?e.cullFace(e.BACK):m===to?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ne(e.CULL_FACE),q=m}function Ct(m){m!==Z&&(O&&e.lineWidth(m),Z=m)}function ot(m,k,B){m?(me(e.POLYGON_OFFSET_FILL),(A!==k||$!==B)&&(A=k,$=B,d.getReversed()&&(k=-k,B=-B),e.polygonOffset(k,B))):Ne(e.POLYGON_OFFSET_FILL)}function Et(m){m?me(e.SCISSOR_TEST):Ne(e.SCISSOR_TEST)}function Mt(m){m===void 0&&(m=e.TEXTURE0+H-1),Q!==m&&(e.activeTexture(m),Q=m)}function xt(m,k,B){B===void 0&&(Q===null?B=e.TEXTURE0+H-1:B=Q);let oe=ee[B];oe===void 0&&(oe={type:void 0,texture:void 0},ee[B]=oe),(oe.type!==m||oe.texture!==k)&&(Q!==B&&(e.activeTexture(B),Q=B),e.bindTexture(m,k||Re[m]),oe.type=m,oe.texture=k)}function T(){const m=ee[Q];m!==void 0&&m.type!==void 0&&(e.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function Tt(){try{e.compressedTexImage2D(...arguments)}catch(m){$e("WebGLState:",m)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(m){$e("WebGLState:",m)}}function Ze(){try{e.texSubImage2D(...arguments)}catch(m){$e("WebGLState:",m)}}function fe(){try{e.texSubImage3D(...arguments)}catch(m){$e("WebGLState:",m)}}function it(){try{e.compressedTexSubImage2D(...arguments)}catch(m){$e("WebGLState:",m)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(m){$e("WebGLState:",m)}}function Ce(){try{e.texStorage2D(...arguments)}catch(m){$e("WebGLState:",m)}}function u(){try{e.texStorage3D(...arguments)}catch(m){$e("WebGLState:",m)}}function a(){try{e.texImage2D(...arguments)}catch(m){$e("WebGLState:",m)}}function L(){try{e.texImage3D(...arguments)}catch(m){$e("WebGLState:",m)}}function J(m){return I[m]!==void 0?I[m]:e.getParameter(m)}function X(m,k){I[m]!==k&&(e.pixelStorei(m,k),I[m]=k)}function ie(m){z.equals(m)===!1&&(e.scissor(m.x,m.y,m.z,m.w),z.copy(m))}function le(m){he.equals(m)===!1&&(e.viewport(m.x,m.y,m.z,m.w),he.copy(m))}function V(m,k){let B=E.get(k);B===void 0&&(B=new WeakMap,E.set(k,B));let oe=B.get(m);oe===void 0&&(oe=e.getUniformBlockIndex(k,m.name),e.uniformBlockBinding(k,oe,oe),B.set(m,oe))}function W(m,k,B){const te=E.get(k).get(m);R[te]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,te,B),R[te]=B)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),G={},I={},Q=null,ee={},S={},R={},g=new WeakMap,b=[],D=null,f=!1,l=null,_=null,U=null,M=null,C=null,x=null,o=null,h=new Qe(0,0,0),Y=0,N=!1,y=null,q=null,Z=null,A=null,$=null,z.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),s.reset(),d.reset(),p.reset()}return{buffers:{color:s,depth:d,stencil:p},enable:me,disable:Ne,bindFramebuffer:mt,drawBuffers:be,useProgram:Ke,setBlending:ct,setMaterial:nt,setFlipSided:_t,setCullFace:Je,setLineWidth:Ct,setPolygonOffset:ot,setScissorTest:Et,activeTexture:Mt,bindTexture:xt,unbindTexture:T,compressedTexImage2D:Tt,compressedTexImage3D:Ye,texImage2D:a,texImage3D:L,pixelStorei:X,getParameter:J,updateUBOMapping:V,uniformBlockBinding:W,texStorage2D:Ce,texStorage3D:u,texSubImage2D:Ze,texSubImage3D:fe,compressedTexSubImage2D:it,compressedTexSubImage3D:Ae,scissor:ie,viewport:le,reset:re}}function dd(e,n,t,i,c,s,d){const p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,R=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new ht,G=new WeakMap,I=new Set;let S;const g=new WeakMap,b=new Set,D=new FinalizationRegistry(u=>b.delete(u));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(u,a){return f?new OffscreenCanvas(u,a):go("canvas")}function _(u,a,L){let J=1;const X=Ce(u);if((X.width>L||X.height>L)&&(J=L/Math.max(X.width,X.height)),J<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const ie=Math.floor(J*X.width),le=Math.floor(J*X.height);S===void 0&&(S=l(ie,le));const V=a?l(ie,le):S;return V.width=ie,V.height=le,V.getContext("2d").drawImage(u,0,0,ie,le),We("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ie+"x"+le+")."),V}else return"data"in u&&We("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),u;return u}function U(u){return u.generateMipmaps}function M(u){e.generateMipmap(u)}function C(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(u,a,L,J,X,ie=!1){if(u!==null){if(e[u]!==void 0)return e[u];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let le;J&&(le=n.get("EXT_texture_norm16"),le||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=a;if(a===e.RED&&(L===e.FLOAT&&(V=e.R32F),L===e.HALF_FLOAT&&(V=e.R16F),L===e.UNSIGNED_BYTE&&(V=e.R8),L===e.UNSIGNED_SHORT&&le&&(V=le.R16_EXT),L===e.SHORT&&le&&(V=le.R16_SNORM_EXT)),a===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(V=e.R8UI),L===e.UNSIGNED_SHORT&&(V=e.R16UI),L===e.UNSIGNED_INT&&(V=e.R32UI),L===e.BYTE&&(V=e.R8I),L===e.SHORT&&(V=e.R16I),L===e.INT&&(V=e.R32I)),a===e.RG&&(L===e.FLOAT&&(V=e.RG32F),L===e.HALF_FLOAT&&(V=e.RG16F),L===e.UNSIGNED_BYTE&&(V=e.RG8),L===e.UNSIGNED_SHORT&&le&&(V=le.RG16_EXT),L===e.SHORT&&le&&(V=le.RG16_SNORM_EXT)),a===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(V=e.RG8UI),L===e.UNSIGNED_SHORT&&(V=e.RG16UI),L===e.UNSIGNED_INT&&(V=e.RG32UI),L===e.BYTE&&(V=e.RG8I),L===e.SHORT&&(V=e.RG16I),L===e.INT&&(V=e.RG32I)),a===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(V=e.RGB8UI),L===e.UNSIGNED_SHORT&&(V=e.RGB16UI),L===e.UNSIGNED_INT&&(V=e.RGB32UI),L===e.BYTE&&(V=e.RGB8I),L===e.SHORT&&(V=e.RGB16I),L===e.INT&&(V=e.RGB32I)),a===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),L===e.UNSIGNED_INT&&(V=e.RGBA32UI),L===e.BYTE&&(V=e.RGBA8I),L===e.SHORT&&(V=e.RGBA16I),L===e.INT&&(V=e.RGBA32I)),a===e.RGB&&(L===e.UNSIGNED_SHORT&&le&&(V=le.RGB16_EXT),L===e.SHORT&&le&&(V=le.RGB16_SNORM_EXT),L===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),L===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),a===e.RGBA){const W=ie?wa:et.getTransfer(X);L===e.FLOAT&&(V=e.RGBA32F),L===e.HALF_FLOAT&&(V=e.RGBA16F),L===e.UNSIGNED_BYTE&&(V=W===qe?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT&&le&&(V=le.RGBA16_EXT),L===e.SHORT&&le&&(V=le.RGBA16_SNORM_EXT),L===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function o(u,a){let L;return u?a===null||a===Yt||a===jt?L=e.DEPTH24_STENCIL8:a===Gt?L=e.DEPTH32F_STENCIL8:a===xn&&(L=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Yt||a===jt?L=e.DEPTH_COMPONENT24:a===Gt?L=e.DEPTH_COMPONENT32F:a===xn&&(L=e.DEPTH_COMPONENT16),L}function h(u,a){return U(u)===!0||u.isFramebufferTexture&&u.minFilter!==qt&&u.minFilter!==bt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function Y(u){const a=new WeakRef(u);i.get(u).__ref=a,b.add(a),D.register(u,a,a)}function N(u){const a=i.get(u).__ref;a!==void 0&&(b.delete(a),D.unregister(a))}function y(u){Z(u.target)}function q(u){A(u.target)}function Z(u){u.removeEventListener("dispose",y),N(u),H(u),u.isVideoTexture&&G.delete(u),u.isHTMLTexture&&I.delete(u)}function A(u){u.removeEventListener("dispose",q),N(u),ne(u)}function $(){for(const u of b){const a=u.deref();a!==void 0&&(a.isRenderTarget===!0?A(a):Z(a))}b.clear(),I.clear()}function H(u){const a=i.get(u);if(a.__webglInit===void 0)return;const L=u.source,J=g.get(L);if(J){const X=J[a.__cacheKey];X.usedTimes--,X.usedTimes===0&&O(u),Object.keys(J).length===0&&g.delete(L)}i.remove(u)}function O(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const L=u.source,J=g.get(L);delete J[a.__cacheKey],d.memory.textures--}function ne(u){const a=i.get(u);a.__depthDisposeCallback&&a.__depthDisposeCallback();const L=u.depthTexture;if(L&&L.renderTarget===u&&Z(L),u.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(a.__webglFramebuffer[X]))for(let ie=0;ie<a.__webglFramebuffer[X].length;ie++)e.deleteFramebuffer(a.__webglFramebuffer[X][ie]);else e.deleteFramebuffer(a.__webglFramebuffer[X]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[X])}else{if(Array.isArray(a.__webglFramebuffer))for(let X=0;X<a.__webglFramebuffer.length;X++)e.deleteFramebuffer(a.__webglFramebuffer[X]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let X=0;X<a.__webglColorRenderbuffer.length;X++)a.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[X]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const J=u.textures;for(let X=0,ie=J.length;X<ie;X++){const le=i.get(J[X]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),d.memory.textures--),i.remove(J[X])}i.remove(u)}let K=0;function Q(){K=0}function ee(){return K}function Te(u){K=u}function Le(){const u=K;return u>=c.maxTextures&&We("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+c.maxTextures),K+=1,u}function z(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.mipmapsAutoUpdate),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function he(u,a){const L=i.get(u);if(u.isVideoTexture&&it(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&L.__version!==u.version){const J=u.image;if(J===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(L,u,a);return}}else u.isExternalTexture&&(L.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+a)}function Se(u,a){const L=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&L.__version!==u.version){nt(L,u,a);return}else u.isExternalTexture&&(L.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+a)}function Re(u,a){const L=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&L.__version!==u.version){nt(L,u,a);return}t.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+a)}function me(u,a){const L=i.get(u);if(u.version>0&&L.__version!==u.version){_t(L,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+a)}const Ne={[Pr]:e.REPEAT,[Hn]:e.CLAMP_TO_EDGE,[Cr]:e.MIRRORED_REPEAT},mt={[qt]:e.NEAREST,[Lr]:e.NEAREST_MIPMAP_NEAREST,[mn]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[wn]:e.LINEAR_MIPMAP_NEAREST,[Xt]:e.LINEAR_MIPMAP_LINEAR},be={[Ir]:e.NEVER,[_a]:e.ALWAYS,[Nr]:e.LESS,[ma]:e.LEQUAL,[Ur]:e.EQUAL,[ha]:e.GEQUAL,[Dr]:e.GREATER,[wr]:e.NOTEQUAL};function Ke(u,a){if(a.type===Gt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===bt||a.magFilter===wn||a.magFilter===mn||a.magFilter===Xt||a.minFilter===bt||a.minFilter===wn||a.minFilter===mn||a.minFilter===Xt)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,Ne[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,Ne[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,Ne[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,mt[a.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,mt[a.minFilter]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,be[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===qt||a.minFilter!==mn&&a.minFilter!==Xt||a.type===Gt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const L=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,c.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function ke(u,a){let L=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",y),Y(a));const J=a.source;let X=g.get(J);X===void 0&&(X={},g.set(J,X));const ie=z(a);if(ie!==u.__cacheKey){X[ie]===void 0&&(X[ie]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,L=!0),X[ie].usedTimes++;const le=X[u.__cacheKey];le!==void 0&&(X[u.__cacheKey].usedTimes--,le.usedTimes===0&&O(a)),u.__cacheKey=ie,u.__webglTexture=X[ie].texture}return L}function ye(u,a,L){return Math.floor(Math.floor(u/L)/a)}function ct(u,a,L,J){const ie=u.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,L,J,a.data);else{ie.sort((m,k)=>m.start-k.start);let le=0;for(let m=1;m<ie.length;m++){const k=ie[le],B=ie[m],oe=k.start+k.count,te=ye(B.start,a.width,4),ae=ye(k.start,a.width,4);B.start<=oe+1&&te===ae&&ye(B.start+B.count-1,a.width,4)===te?k.count=Math.max(k.count,B.start+B.count-k.start):(++le,ie[le]=B)}ie.length=le+1;const V=t.getParameter(e.UNPACK_ROW_LENGTH),W=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let m=0,k=ie.length;m<k;m++){const B=ie[m],oe=Math.floor(B.start/4),te=Math.ceil(B.count/4),ae=oe%a.width,Me=Math.floor(oe/a.width),De=te,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(e.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(e.TEXTURE_2D,0,ae,Me,De,j,L,J,a.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,V),t.pixelStorei(e.UNPACK_SKIP_PIXELS,W),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function nt(u,a,L){let J=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(J=e.TEXTURE_3D);const X=ke(u,a),ie=a.source;t.bindTexture(J,u.__webglTexture,e.TEXTURE0+L);const le=i.get(ie);if(ie.version!==le.__version||X===!0){if(t.activeTexture(e.TEXTURE0+L),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){const j=et.getPrimaries(et.workingColorSpace),xe=a.colorSpace===Zt?null:et.getPrimaries(a.colorSpace),we=a.colorSpace===Zt||j===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let W=_(a.image,!1,c.maxTextureSize);W=Ae(a,W);const re=s.convert(a.format,a.colorSpace),m=s.convert(a.type);let k=x(a.internalFormat,re,m,a.normalized,a.colorSpace,a.isVideoTexture);Ke(J,a);let B;const oe=a.mipmaps,te=a.isVideoTexture!==!0,ae=le.__version===void 0||X===!0,Me=ie.dataReady,De=h(a,W);if(a.isDepthTexture)k=o(a.format===Kt,a.type),ae&&(te?t.texStorage2D(e.TEXTURE_2D,1,k,W.width,W.height):t.texImage2D(e.TEXTURE_2D,0,k,W.width,W.height,0,re,m,null));else if(a.isDataTexture)if(oe.length>0){te&&ae&&t.texStorage2D(e.TEXTURE_2D,De,k,oe[0].width,oe[0].height);for(let j=0,xe=oe.length;j<xe;j++)B=oe[j],te?Me&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,j,k,B.width,B.height,0,re,m,B.data);a.generateMipmaps=!1}else te?(ae&&t.texStorage2D(e.TEXTURE_2D,De,k,W.width,W.height),Me&&ct(a,W,re,m)):t.texImage2D(e.TEXTURE_2D,0,k,W.width,W.height,0,re,m,W.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){te&&ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,De,k,oe[0].width,oe[0].height,W.depth);for(let j=0,xe=oe.length;j<xe;j++)if(B=oe[j],a.format!==Ht)if(re!==null)if(te){if(Me)if(a.layerUpdates.size>0){const we=zi(B.width,B.height,a.format,a.type);for(const de of a.layerUpdates){const Ve=B.data.subarray(de*we/B.data.BYTES_PER_ELEMENT,(de+1)*we/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,de,B.width,B.height,1,re,Ve)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,B.width,B.height,W.depth,re,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,k,B.width,B.height,W.depth,0,B.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Me&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,B.width,B.height,W.depth,re,m,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,k,B.width,B.height,W.depth,0,re,m,B.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{te&&ae&&t.texStorage2D(e.TEXTURE_2D,De,k,oe[0].width,oe[0].height);for(let j=0,xe=oe.length;j<xe;j++)B=oe[j],a.format!==Ht?re!==null?te?Me&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,B.width,B.height,re,B.data):t.compressedTexImage2D(e.TEXTURE_2D,j,k,B.width,B.height,0,B.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Me&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,j,k,B.width,B.height,0,re,m,B.data)}else if(a.isDataArrayTexture)if(te){if(ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,De,k,W.width,W.height,W.depth),Me)if(a.layerUpdates.size>0){const j=zi(W.width,W.height,a.format,a.type);for(const xe of a.layerUpdates){const we=W.data.subarray(xe*j/W.data.BYTES_PER_ELEMENT,(xe+1)*j/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,W.width,W.height,1,re,m,we)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,re,m,W.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,k,W.width,W.height,W.depth,0,re,m,W.data);else if(a.isData3DTexture)te?(ae&&t.texStorage3D(e.TEXTURE_3D,De,k,W.width,W.height,W.depth),Me&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,re,m,W.data)):t.texImage3D(e.TEXTURE_3D,0,k,W.width,W.height,W.depth,0,re,m,W.data);else if(a.isFramebufferTexture){if(ae)if(te)t.texStorage2D(e.TEXTURE_2D,De,k,W.width,W.height);else{let j=W.width,xe=W.height;for(let we=0;we<De;we++)t.texImage2D(e.TEXTURE_2D,we,k,j,xe,0,re,m,null),j>>=1,xe>>=1}}else if(a.isHTMLTexture){if("texElementImage2D"in e){const j=e.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),W.parentNode!==j){j.appendChild(W),I.add(a),j.onpaint=xe=>{const we=xe.changedElements;for(const de of I)we.includes(de.image)&&(de.needsUpdate=!0)},j.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,W);else{const we=e.RGBA,de=e.RGBA,Ve=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,we,de,Ve,W)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(te&&ae){const j=Ce(oe[0]);t.texStorage2D(e.TEXTURE_2D,De,k,j.width,j.height)}for(let j=0,xe=oe.length;j<xe;j++)B=oe[j],te?Me&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,re,m,B):t.texImage2D(e.TEXTURE_2D,j,k,re,m,B);a.generateMipmaps=!1}else if(te){if(ae){const j=Ce(W);t.texStorage2D(e.TEXTURE_2D,De,k,j.width,j.height)}Me&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,m,W)}else t.texImage2D(e.TEXTURE_2D,0,k,re,m,W);U(a)&&a.mipmapsAutoUpdate===!0&&M(J),le.__version=ie.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function _t(u,a,L){if(a.image.length!==6)return;const J=ke(u,a),X=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+L);const ie=i.get(X);if(X.version!==ie.__version||J===!0){t.activeTexture(e.TEXTURE0+L);const le=et.getPrimaries(et.workingColorSpace),V=a.colorSpace===Zt?null:et.getPrimaries(a.colorSpace),W=a.colorSpace===Zt||le===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const re=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,k=[];for(let de=0;de<6;de++)!re&&!m?k[de]=_(a.image[de],!0,c.maxCubemapSize):k[de]=m?a.image[de].image:a.image[de],k[de]=Ae(a,k[de]);const B=k[0],oe=s.convert(a.format,a.colorSpace),te=s.convert(a.type);let ae=x(a.internalFormat,oe,te,a.normalized,a.colorSpace);const Me=a.isVideoTexture!==!0,De=ie.__version===void 0||J===!0,j=X.dataReady;let xe=h(a,B);Ke(e.TEXTURE_CUBE_MAP,a);let we;if(a.isDepthTexture){if(ae=o(a.format===Kt,a.type),De)if(Me)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ae,B.width,B.height);else for(let de=0;de<6;de++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ae,B.width,B.height,0,oe,te,null)}else if(re){Me&&De&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ae,B.width,B.height);for(let de=0;de<6;de++){we=k[de].mipmaps;for(let Ve=0;Ve<we.length;Ve++){const st=we[Ve];a.format!==Ht?oe!==null?Me?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,st.width,st.height,oe,st.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,ae,st.width,st.height,0,st.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,st.width,st.height,oe,te,st.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,ae,st.width,st.height,0,oe,te,st.data)}}}else{if(we=a.mipmaps,Me&&De){we.length>0&&xe++;const de=Ce(k[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ae,de.width,de.height)}for(let de=0;de<6;de++)if(m){Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,k[de].width,k[de].height,oe,te,k[de].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ae,k[de].width,k[de].height,0,oe,te,k[de].data);for(let Ve=0;Ve<we.length;Ve++){const Ot=we[Ve].image[de].image;Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,Ot.width,Ot.height,oe,te,Ot.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,ae,Ot.width,Ot.height,0,oe,te,Ot.data)}}else{Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe,te,k[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ae,oe,te,k[de]);for(let Ve=0;Ve<we.length;Ve++){const st=we[Ve];Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,oe,te,st.image[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,ae,oe,te,st.image[de])}}}U(a)&&a.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),ie.__version=X.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function Je(u,a,L,J,X,ie){const le=s.convert(L.format,L.colorSpace),V=s.convert(L.type),W=x(L.internalFormat,le,V,L.normalized,L.colorSpace),re=i.get(a),m=i.get(L);if(m.__renderTarget=a,!re.__hasExternalTextures){const k=Math.max(1,a.width>>ie),B=Math.max(1,a.height>>ie);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,ie,W,k,B,a.depth,0,le,V,null):t.texImage2D(X,ie,W,k,B,0,le,V,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),fe(a)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,X,m.__webglTexture,0,Ze(a)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,X,m.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(u,a,L){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const J=a.depthTexture,X=J&&J.isDepthTexture?J.type:null,ie=o(a.stencilBuffer,X),le=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(a)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(a),ie,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(a),ie,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,ie,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,u)}else{const J=a.textures;for(let X=0;X<J.length;X++){const ie=J[X],le=s.convert(ie.format,ie.colorSpace),V=s.convert(ie.type),W=x(ie.internalFormat,le,V,ie.normalized,ie.colorSpace);fe(a)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(a),W,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(a),W,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,W,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(u,a,L){const J=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(a.depthTexture);X.__renderTarget=a;const ie=J?a.depthTexture.image[0]:a.depthTexture.image;(!X.__webglTexture||ie.width!==a.width||ie.height!==a.height)&&(ie.width=a.width,ie.height=a.height,a.depthTexture.needsUpdate=!0),J?me(a.depthTexture,0):he(a.depthTexture,0);const le=X.__webglTexture,V=Ze(a),W=J?e.TEXTURE_CUBE_MAP_POSITIVE_X+L:e.TEXTURE_2D,re=a.depthTexture.format===Kt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===fn)fe(a)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,W,le,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,re,W,le,0);else if(a.depthTexture.format===Kt)fe(a)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,W,le,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,re,W,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(u){const a=i.get(u),L=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const J=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),J){const X=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,J.removeEventListener("dispose",X)};J.addEventListener("dispose",X),a.__depthDisposeCallback=X}a.__boundDepthTexture=J}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(L)for(let J=0;J<6;J++)ot(a.__webglFramebuffer[J],u,J);else u.texture.mipmaps.length>0?ot(a.__webglFramebuffer[0],u,0):ot(a.__webglFramebuffer,u,0);else if(L){a.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[J]),a.__webglDepthbuffer[J]===void 0)a.__webglDepthbuffer[J]=e.createRenderbuffer(),Ct(a.__webglDepthbuffer[J],u,!1);else{const X=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=a.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ie)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),Ct(a.__webglDepthbuffer,u,!1);else{const X=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(u,a,L){const J=i.get(u);a!==void 0&&Je(J.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&Et(u)}function xt(u){const a=u.texture,L=i.get(u),J=i.get(a);u.addEventListener("dispose",q),Y(u);const X=u.textures,ie=u.isWebGLCubeRenderTarget===!0,le=X.length>1;if(le||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=a.version,d.memory.textures++),ie){L.__webglFramebuffer=[];for(let V=0;V<6;V++)if(a.mipmaps.length>0){L.__webglFramebuffer[V]=[];for(let W=0;W<a.mipmaps.length;W++)L.__webglFramebuffer[V][W]=e.createFramebuffer()}else L.__webglFramebuffer[V]=e.createFramebuffer()}else{if(a.mipmaps.length>0){L.__webglFramebuffer=[];for(let V=0;V<a.mipmaps.length;V++)L.__webglFramebuffer[V]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(le)for(let V=0,W=X.length;V<W;V++){const re=i.get(X[V]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),d.memory.textures++)}if(u.samples>0&&fe(u)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let V=0;V<X.length;V++){const W=X[V];L.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[V]);const re=s.convert(W.format,W.colorSpace),m=s.convert(W.type),k=x(W.internalFormat,re,m,W.normalized,W.colorSpace,u.isXRRenderTarget===!0),B=Ze(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,k,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,L.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),Ct(L.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,a);for(let V=0;V<6;V++)if(a.mipmaps.length>0)for(let W=0;W<a.mipmaps.length;W++)Je(L.__webglFramebuffer[V][W],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,W);else Je(L.__webglFramebuffer[V],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);U(a)?M(e.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(le){for(let V=0,W=X.length;V<W;V++){const re=X[V],m=i.get(re);let k=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(k=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,m.__webglTexture),Ke(k,re),Je(L.__webglFramebuffer,u,re,e.COLOR_ATTACHMENT0+V,k,0),U(re)&&M(k)}t.unbindTexture()}else{let V=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(V=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,J.__webglTexture),Ke(V,a),a.mipmaps.length>0)for(let W=0;W<a.mipmaps.length;W++)Je(L.__webglFramebuffer[W],u,a,e.COLOR_ATTACHMENT0,V,W);else Je(L.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,V,0);U(a)?M(V):a.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&Et(u)}function T(u){const a=u.textures;for(let L=0,J=a.length;L<J;L++){const X=a[L];if(U(X)&&X.mipmapsAutoUpdate===!0){const ie=C(u),le=i.get(X).__webglTexture;t.bindTexture(ie,le),M(ie),t.unbindTexture()}}}const Tt=[];function Ye(u){if(u.samples>0){if(fe(u)===!1){const a=u.textures,L=u.width,J=u.height;let X=e.COLOR_BUFFER_BIT;const ie=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(u),V=a.length>1;if(V)for(let re=0;re<a.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<a.length;re++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const m=i.get(a[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0)}e.blitFramebuffer(0,0,L,J,0,0,L,J,X,e.NEAREST),R===!0&&(Tt.length=0,Tt.push(e.COLOR_ATTACHMENT0+re),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Tt.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let re=0;re<a.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const m=i.get(a[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,m,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&R){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function Ze(u){return Math.min(c.maxSamples,u.samples)}function fe(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function it(u){const a=d.render.frame;G.get(u)!==a&&(G.set(u,a),u.update())}function Ae(u,a){const L=u.colorSpace,J=u.format,X=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||L!==Ba&&L!==Zt&&(et.getTransfer(L)===qe?(J!==Ht||X!==wt)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",L)),a}function Ce(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(E.width=u.naturalWidth||u.width,E.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(E.width=u.displayWidth,E.height=u.displayHeight):(E.width=u.width,E.height=u.height),E}this.allocateTextureUnit=Le,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=Te,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=Mt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=fe,this.dispose=$}function ud(e,n){function t(i,c=Zt){let s;const d=et.getTransfer(c);if(i===wt)return e.UNSIGNED_BYTE;if(i===xa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ta)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ro)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===oo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===so)return e.BYTE;if(i===lo)return e.SHORT;if(i===xn)return e.UNSIGNED_SHORT;if(i===Pa)return e.INT;if(i===Yt)return e.UNSIGNED_INT;if(i===Gt)return e.FLOAT;if(i===yt)return e.HALF_FLOAT;if(i===co)return e.ALPHA;if(i===fo)return e.RGB;if(i===Ht)return e.RGBA;if(i===fn)return e.DEPTH_COMPONENT;if(i===Kt)return e.DEPTH_STENCIL;if(i===uo)return e.RED;if(i===Ma)return e.RED_INTEGER;if(i===Jt)return e.RG;if(i===Ea)return e.RG_INTEGER;if(i===Sa)return e.RGBA_INTEGER;if(i===Un||i===Nn||i===In||i===yn)if(d===qe)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Un)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Un)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hi||i===mi||i===_i||i===gi)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hi)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_i)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gi)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vi||i===Si||i===Ei||i===Mi||i===xi||i===kn||i===Ti)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vi||i===Si)return d===qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ei)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mi)return s.COMPRESSED_R11_EAC;if(i===xi)return s.COMPRESSED_SIGNED_R11_EAC;if(i===kn)return s.COMPRESSED_RG11_EAC;if(i===Ti)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ai||i===Ri||i===bi||i===Ci||i===Pi||i===Li||i===wi||i===Di||i===Ui||i===Ni||i===Ii||i===yi||i===Fi||i===Oi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ai)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ri)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bi)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ci)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pi)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Li)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wi)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Di)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ui)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ni)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ii)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yi)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fi)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oi)return d===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bi||i===Gi||i===Hi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Bi)return d===qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vi||i===Wi||i===zn||i===ki)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ki)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const pd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hd=`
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

}`;class md{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ca(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Vt({vertexShader:pd,fragmentShader:hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Aa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _d extends Vr{constructor(n,t){super();const i=this;let c=null,s=1,d=null,p="local-floor",R=1,E=null,G=null,I=null,S=null,g=null,b=null;const D=typeof XRWebGLBinding<"u",f=new md,l={},_=t.getContextAttributes();let U=null,M=null;const C=[],x=[],o=new ht;let h=null,Y=null;const N=new Sn;N.viewport=new vt;const y=new Sn;y.viewport=new vt;const q=[N,y],Z=new Wr;let A=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let he=C[z];return he===void 0&&(he=new Dn,C[z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(z){let he=C[z];return he===void 0&&(he=new Dn,C[z]=he),he.getGripSpace()},this.getHand=function(z){let he=C[z];return he===void 0&&(he=new Dn,C[z]=he),he.getHandSpace()};function H(z){const he=x.indexOf(z.inputSource);if(he===-1)return;const Se=C[he];Se!==void 0&&(Se.update(z.inputSource,z.frame,E||d),Se.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){c.removeEventListener("select",H),c.removeEventListener("selectstart",H),c.removeEventListener("selectend",H),c.removeEventListener("squeeze",H),c.removeEventListener("squeezestart",H),c.removeEventListener("squeezeend",H),c.removeEventListener("end",O),c.removeEventListener("inputsourceschange",ne);for(let z=0;z<C.length;z++){const he=x[z];he!==null&&(x[z]=null,C[z].disconnect(he))}A=null,$=null,f.reset();for(const z in l)delete l[z];if(n.setRenderTarget(U),g=null,S=null,I=null,c=null,M=null,Le.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(o.width,o.height,!1),Y!==null){const z=Y.camera;z.fov=Y.fov,z.zoom=Y.zoom,z.updateProjectionMatrix(),Y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){p=z,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||d},this.setReferenceSpace=function(z){E=z},this.getBaseLayer=function(){return S!==null?S:g},this.getBinding=function(){return I===null&&D&&(I=new XRWebGLBinding(c,t)),I},this.getFrame=function(){return b},this.getSession=function(){return c},this.setSession=async function(z){if(c=z,c!==null){if(U=n.getRenderTarget(),c.addEventListener("select",H),c.addEventListener("selectstart",H),c.addEventListener("selectend",H),c.addEventListener("squeeze",H),c.addEventListener("squeezestart",H),c.addEventListener("squeezeend",H),c.addEventListener("end",O),c.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(o),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?Kt:fn,Re=_.stencil?jt:Yt);const Ne={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};I=this.getBinding(),S=I.createProjectionLayer(Ne),c.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),M=new Dt(S.textureWidth,S.textureHeight,{format:Ht,type:wt,depthTexture:new cn(S.textureWidth,S.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:n.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(c,t,Se),c.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Dt(g.framebufferWidth,g.framebufferHeight,{format:Ht,type:wt,colorSpace:n.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(R),E=null,d=await c.requestReferenceSpace(p),Le.setContext(c),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ne(z){for(let he=0;he<z.removed.length;he++){const Se=z.removed[he],Re=x.indexOf(Se);Re>=0&&(x[Re]=null,C[Re].disconnect(Se))}for(let he=0;he<z.added.length;he++){const Se=z.added[he];let Re=x.indexOf(Se);if(Re===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=x.length){x.push(Se),Re=Ne;break}else if(x[Ne]===null){x[Ne]=Se,Re=Ne;break}if(Re===-1)break}const me=C[Re];me&&me.connect(Se)}}function K(z,he){he===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(he.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(c===null)return;let he=z.near,Se=z.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(Se=f.depthFar)),Z.near=y.near=N.near=he,Z.far=y.far=N.far=Se,(A!==Z.near||$!==Z.far)&&(c.updateRenderState({depthNear:Z.near,depthFar:Z.far}),A=Z.near,$=Z.far),Z.layers.mask=z.layers.mask|6,N.layers.mask=Z.layers.mask&-5,y.layers.mask=Z.layers.mask&-3;const Re=z.parent,me=Z.cameras;K(Z,Re);for(let Ne=0;Ne<me.length;Ne++)K(me[Ne],Re);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),Y===null&&z.isPerspectiveCamera&&(Y={camera:z,fov:z.fov,zoom:z.zoom}),Q(z,Z,Re)};function Q(z,he,Se){Se===null?z.matrix.copy(he.matrixWorld):(z.matrix.copy(Se.matrixWorld),z.matrix.invert(),z.matrix.multiply(he.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(he.projectionMatrix),z.projectionMatrixInverse.copy(he.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=kr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(S===null&&g===null))return R},this.setFoveation=function(z){R=z,S!==null&&(S.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function(z){return l[z]};let ee=null;function Te(z,he){if(G=he.getViewerPose(E||d),b=he,G!==null){const Se=G.views;g!==null&&(n.setRenderTargetFramebuffer(M,g.framebuffer),n.setRenderTarget(M));let Re=!1;Se.length!==Z.cameras.length&&(Z.cameras.length=0,Re=!0);for(let be=0;be<Se.length;be++){const Ke=Se[be];let ke=null;if(g!==null)ke=g.getViewport(Ke);else{const ct=I.getViewSubImage(S,Ke);ke=ct.viewport,be===0&&(n.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),n.setRenderTarget(M))}let ye=q[be];ye===void 0&&(ye=new Sn,ye.layers.enable(be),ye.viewport=new vt,q[be]=ye),ye.matrix.fromArray(Ke.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ke.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ke.x,ke.y,ke.width,ke.height),be===0&&(Z.matrix.copy(ye.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Re===!0&&Z.cameras.push(ye)}const me=c.enabledFeatures;if(me&&me.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&D){I=i.getBinding();const be=I.getDepthInformation(Se[0]);be&&be.isValid&&be.texture&&f.init(be,c.renderState)}if(me&&me.includes("camera-access")&&D){n.state.unbindTexture(),I=i.getBinding();for(let be=0;be<Se.length;be++){const Ke=Se[be].camera;if(Ke){let ke=l[Ke];ke||(ke=new Ca,l[Ke]=ke);const ye=I.getCameraImage(Ke);ke.sourceTexture=ye}}}}for(let Se=0;Se<C.length;Se++){const Re=x[Se],me=C[Se];Re!==null&&me!==void 0&&me.update(Re,he,E||d)}ee&&ee(z,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),b=null}const Le=new Va;Le.setAnimationLoop(Te),this.setAnimationLoop=function(z){ee=z},this.dispose=function(){}}}const gd=new Qt,Qa=new Ie;Qa.set(-1,0,0,0,1,0,0,0,1);function vd(e,n){function t(f,l){f.matrixAutoUpdate===!0&&f.updateMatrix(),l.value.copy(f.matrix)}function i(f,l){l.color.getRGB(f.fogColor.value,Ra(e)),l.isFog?(f.fogNear.value=l.near,f.fogFar.value=l.far):l.isFogExp2&&(f.fogDensity.value=l.density)}function c(f,l,_,U,M){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?s(f,l):l.isMeshLambertMaterial?(s(f,l),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(s(f,l),I(f,l)):l.isMeshPhongMaterial?(s(f,l),G(f,l),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(s(f,l),S(f,l),l.isMeshPhysicalMaterial&&g(f,l,M)):l.isMeshMatcapMaterial?(s(f,l),b(f,l)):l.isMeshDepthMaterial?s(f,l):l.isMeshDistanceMaterial?(s(f,l),D(f,l)):l.isMeshNormalMaterial?s(f,l):l.isLineBasicMaterial?(d(f,l),l.isLineDashedMaterial&&p(f,l)):l.isPointsMaterial?R(f,l,_,U):l.isSpriteMaterial?E(f,l):l.isShadowMaterial?(f.color.value.copy(l.color),f.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(f,l){f.opacity.value=l.opacity,l.color&&f.diffuse.value.copy(l.color),l.emissive&&f.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.bumpMap&&(f.bumpMap.value=l.bumpMap,t(l.bumpMap,f.bumpMapTransform),f.bumpScale.value=l.bumpScale,l.side===St&&(f.bumpScale.value*=-1)),l.normalMap&&(f.normalMap.value=l.normalMap,t(l.normalMap,f.normalMapTransform),f.normalScale.value.copy(l.normalScale),l.side===St&&f.normalScale.value.negate()),l.displacementMap&&(f.displacementMap.value=l.displacementMap,t(l.displacementMap,f.displacementMapTransform),f.displacementScale.value=l.displacementScale,f.displacementBias.value=l.displacementBias),l.emissiveMap&&(f.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,f.emissiveMapTransform)),l.specularMap&&(f.specularMap.value=l.specularMap,t(l.specularMap,f.specularMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest);const _=n.get(l),U=_.envMap,M=_.envMapRotation;U&&(f.envMap.value=U,f.envMapRotation.value.setFromMatrix4(gd.makeRotationFromEuler(M)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Qa),f.reflectivity.value=l.reflectivity,f.ior.value=l.ior,f.refractionRatio.value=l.refractionRatio),l.lightMap&&(f.lightMap.value=l.lightMap,f.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,f.lightMapTransform)),l.aoMap&&(f.aoMap.value=l.aoMap,f.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,f.aoMapTransform))}function d(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform))}function p(f,l){f.dashSize.value=l.dashSize,f.totalSize.value=l.dashSize+l.gapSize,f.scale.value=l.scale}function R(f,l,_,U){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.size.value=l.size*_,f.scale.value=U*.5,l.map&&(f.map.value=l.map,t(l.map,f.uvTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function E(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.rotation.value=l.rotation,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function G(f,l){f.specular.value.copy(l.specular),f.shininess.value=Math.max(l.shininess,1e-4)}function I(f,l){l.gradientMap&&(f.gradientMap.value=l.gradientMap)}function S(f,l){f.metalness.value=l.metalness,l.metalnessMap&&(f.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,f.metalnessMapTransform)),f.roughness.value=l.roughness,l.roughnessMap&&(f.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,f.roughnessMapTransform)),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)}function g(f,l,_){f.ior.value=l.ior,l.diffuseRoughness>0&&(f.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),l.sheen>0&&(f.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),f.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(f.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,f.sheenColorMapTransform)),l.sheenRoughnessMap&&(f.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,f.sheenRoughnessMapTransform))),l.clearcoat>0&&(f.clearcoat.value=l.clearcoat,f.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(f.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,f.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(f.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===St&&f.clearcoatNormalScale.value.negate())),l.dispersion>0&&(f.dispersion.value=l.dispersion),l.retroreflectivity>0&&(f.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(f.iridescence.value=l.iridescence,f.iridescenceIOR.value=l.iridescenceIOR,f.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(f.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,f.iridescenceMapTransform)),l.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),l.transmission>0&&(f.transmission.value=l.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),l.transmissionMap&&(f.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,f.transmissionMapTransform)),f.thickness.value=l.thickness,l.thicknessMap&&(f.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=l.attenuationDistance,f.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(f.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(f.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=l.specularIntensity,f.specularColor.value.copy(l.specularColor),l.specularColorMap&&(f.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,f.specularColorMapTransform)),l.specularIntensityMap&&(f.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,f.specularIntensityMapTransform))}function b(f,l){l.matcap&&(f.matcap.value=l.matcap)}function D(f,l){const _=n.get(l).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:c}}function Sd(e,n,t,i){let c={},s={};function d(_,U){const M=U.program;i.uniformBlockBinding(_,M,c[_.id])}function p(_,U){let M=c[_.id];M===void 0&&(b(_),M=R(_),c[_.id]=M,_.addEventListener("dispose",f));const C=U.program;i.updateUBOMapping(_,C);const x=n.render.frame;s[_.id]!==x&&(E(_),s[_.id]=x)}function R(_){const U=e.createBuffer(),M=_.__size,C=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,U),e.bufferData(e.UNIFORM_BUFFER,M,C),e.bindBuffer(e.UNIFORM_BUFFER,null),U}function E(_){const U=c[_.id],M=_.uniforms,C=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,U);for(let x=0,o=M.length;x<o;x++){const h=M[x];if(Array.isArray(h))for(let Y=0,N=h.length;Y<N;Y++)G(h[Y],x,Y,C);else G(h,x,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function G(_,U,M,C){if(S(_,U,M,C)===!0){const x=_.__offset,o=_.value;if(Array.isArray(o)){let h=0;for(let Y=0;Y<o.length;Y++){const N=o[Y],y=D(N,!0);I(N,_.__data,h),h+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else I(o,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,x,_.__data)}}function I(_,U,M){typeof _=="number"||typeof _=="boolean"?U[M]=_:_.isMatrix3?(U[M]=_.elements[0],U[M+1]=_.elements[1],U[M+2]=_.elements[2],U[M+3]=0,U[M+4]=_.elements[3],U[M+5]=_.elements[4],U[M+6]=_.elements[5],U[M+7]=0,U[M+8]=_.elements[6],U[M+9]=_.elements[7],U[M+10]=_.elements[8],U[M+11]=0):ArrayBuffer.isView(_)?U.set(_.subarray(0,U.length-M),M):_.toArray(U,M)}function S(_,U,M,C){const x=_.value,o=U+"_"+M;if(Array.isArray(x)){C[o]===void 0&&(C[o]=[]);const h=C[o];let Y=!1;for(let N=0;N<x.length;N++)g(x[N],h,N)===!0&&(Y=!0);return Y}return g(x,C,o)}function g(_,U,M){if(U[M]===void 0)return typeof _=="number"||typeof _=="boolean"?U[M]=_:ArrayBuffer.isView(_)?U[M]=_.slice():U[M]=_.clone(),!0;{const C=U[M];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return U[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function b(_){const U=_.uniforms;let M=0;const C=16;for(let o=0,h=U.length;o<h;o++){const Y=Array.isArray(U[o])?U[o]:[U[o]];for(let N=0,y=Y.length;N<y;N++){const q=Y[N],Z=Array.isArray(q.value)?q.value:[q.value],A=Array.isArray(U[o])||Array.isArray(q.value);let $=M;for(let O=0,ne=Z.length;O<ne;O++){const K=Z[O],Q=D(K,A),ee=M%C,Te=ee%Q.boundary,Le=ee+Te;M+=Te,Le!==0&&C-Le<Q.storage&&(M+=C-Le),O===0&&($=M),M+=Q.storage}const H=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new H((M-$)/Float32Array.BYTES_PER_ELEMENT),q.__offset=$}}const x=M%C;return x>0&&(M+=C-x),_.__size=M,_.__cache={},this}function D(_,U){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),U===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(_){const U=_.target;U.removeEventListener("dispose",f),e.deleteBuffer(c[U.id]),delete c[U.id],delete s[U.id]}function l(){for(const _ in c)e.deleteBuffer(c[_]);c={},s={}}return{bind:d,update:p,dispose:l}}const Ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pt=null;function Md(){return Pt===null&&(Pt=new zr(Ed,16,16,Jt,yt),Pt.name="DFG_LUT",Pt.minFilter=bt,Pt.magFilter=bt,Pt.wrapS=Hn,Pt.wrapT=Hn,Pt.generateMipmaps=!1,Pt.needsUpdate=!0),Pt}class xd{constructor(n={}){const{canvas:t=rr(),context:i=null,depth:c=!0,stencil:s=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:R=!0,preserveDrawingBuffer:E=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:I=!1,reversedDepthBuffer:S=!1,outputBufferType:g=wt}=n;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=d;const D=g,f=new Set([Sa,Ea,Ma]),l=new Set([wt,Yt,xn,jt,xa,Ta]),_=new Uint32Array(4),U=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let C=null,x=null;const o=[],h=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=It,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let y=!1,q=null,Z=null,A=null,$=null;this._outputColorSpace=or;let H=0,O=0,ne=null,K=-1,Q=null;const ee=new vt,Te=new vt;let Le=null;const z=new Qe(0);let he=0,Se=t.width,Re=t.height,me=1,Ne=null,mt=null;const be=new vt(0,0,Se,Re),Ke=new vt(0,0,Se,Re);let ke=!1;const ye=new pa,ct=new lr;let nt=!1,_t=!1;const Je=new Qt,Ct=new Be,ot=new vt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function xt(){return ne===null?me:1}let T=i;function Tt(r,v){return t.getContext(r,v)}let Ye,Ze,fe,it,Ae,Ce,u,a,L,J,X,ie,le,V,W,re,m,k,B,oe,te,ae,Me;try{const r={alpha:!0,depth:c,stencil:s,antialias:p,premultipliedAlpha:R,preserveDrawingBuffer:E,powerPreference:G,failIfMajorPerformanceCaveat:I};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sr}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",de,!1),T===null){const v="webgl2";if(T=Tt(v,r),T===null)throw Tt(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(r){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",de,!1),$e("WebGLRenderer: "+r.message),r}function De(){Ye=new Ac(T),Ye.init(),te=new ud(T,Ye),Ze=new pc(T,Ye,n,te),fe=new fd(T,Ye),Ze.reversedDepthBuffer&&S&&fe.buffers.depth.setReversed(!0),Z=T.createFramebuffer(),A=T.createFramebuffer(),$=T.createFramebuffer(),it=new Cc(T),Ae=new $f,Ce=new dd(T,Ye,fe,Ae,Ze,te,it),u=new Tc(N),a=new Lo(T),ae=new dc(T,a),L=new Rc(T,a,it,ae),J=new Lc(T,L,a,ae,it),k=new Pc(T,Ze,Ce),W=new hc(Ae),X=new Zf(N,u,Ye,Ze,ae,W),ie=new vd(N,Ae),le=new Jf,V=new ad(Ye),m=new fc(N,u,fe,J,b,R),re=new cd(N,J,Ze),Me=new Sd(T,it,Ze,fe),B=new uc(T,Ye,it),oe=new bc(T,Ye,it),it.programs=X.programs,N.capabilities=Ze,N.extensions=Ye,N.properties=Ae,N.renderLists=le,N.shadowMap=re,N.state=fe,N.info=it}D!==wt&&(Y=new Dc(D,t.width,t.height,p,c,s));const j=new _d(N,T);this.xr=j,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const r=Ye.get("WEBGL_lose_context");r&&r.loseContext()},this.forceContextRestore=function(){const r=Ye.get("WEBGL_lose_context");r&&r.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(r){r!==void 0&&(me=r,this.setSize(Se,Re,!1))},this.getSize=function(r){return r.set(Se,Re)},this.setSize=function(r,v,F=!0){if(j.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=r,Re=v,t.width=Math.floor(r*me),t.height=Math.floor(v*me),F===!0&&(t.style.width=r+"px",t.style.height=v+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,r,v)},this.getDrawingBufferSize=function(r){return r.set(Se*me,Re*me).floor()},this.setDrawingBufferSize=function(r,v,F){Se=r,Re=v,me=F,t.width=Math.floor(r*F),t.height=Math.floor(v*F),this.setViewport(0,0,r,v)},this.setEffects=function(r){if(D===wt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(r){for(let v=0;v<r.length;v++)if(r[v].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(r||[])},this.getCurrentViewport=function(r){return r.copy(ee)},this.getViewport=function(r){return r.copy(be)},this.setViewport=function(r,v,F,P){r.isVector4?be.set(r.x,r.y,r.z,r.w):be.set(r,v,F,P),fe.viewport(ee.copy(be).multiplyScalar(xt()).round())},this.getScissor=function(r){return r.copy(Ke)},this.setScissor=function(r,v,F,P){r.isVector4?Ke.set(r.x,r.y,r.z,r.w):Ke.set(r,v,F,P),fe.scissor(Te.copy(Ke).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(r){fe.setScissorTest(ke=r)},this.setOpaqueSort=function(r){Ne=r},this.setTransparentSort=function(r){mt=r},this.getClearColor=function(r){return r.copy(m.getClearColor())},this.setClearColor=function(){m.setClearColor(...arguments)},this.getClearAlpha=function(){return m.getClearAlpha()},this.setClearAlpha=function(){m.setClearAlpha(...arguments)},this.clear=function(r=!0,v=!0,F=!0){let P=0;if(r){let w=!1;if(ne!==null){const ce=ne.texture.format;w=f.has(ce)}if(w){const ce=ne.texture.type,_e=l.has(ce),se=m.getClearColor(),pe=m.getClearAlpha(),Ee=se.r,Pe=se.g,Fe=se.b;_e?(_[0]=Ee,_[1]=Pe,_[2]=Fe,_[3]=pe,T.clearBufferuiv(T.COLOR,0,_)):(U[0]=Ee,U[1]=Pe,U[2]=Fe,U[3]=pe,T.clearBufferiv(T.COLOR,0,U))}else P|=T.COLOR_BUFFER_BIT}v&&(P|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(P|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&T.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(r){r.setRenderer(this),q=r},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",de,!1),m.dispose(),le.dispose(),V.dispose(),Ce.dispose(),Ae.dispose(),u.dispose(),J.dispose(),L.dispose(),ae.dispose(),Me.dispose(),X.dispose(),j.dispose(),j.removeEventListener("sessionstart",Zn),j.removeEventListener("sessionend",$n),Wt.stop()};function xe(r){r.preventDefault(),ri("WebGLRenderer: Context Lost."),y=!0}function we(){ri("WebGLRenderer: Context Restored."),y=!1;const r=it.autoReset,v=re.enabled,F=re.autoUpdate,P=re.needsUpdate,w=re.type;De(),it.autoReset=r,re.enabled=v,re.autoUpdate=F,re.needsUpdate=P,re.type=w}function de(r){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",r.statusMessage)}function Ve(r){const v=r.target;v.removeEventListener("dispose",Ve),st(v)}function st(r){Ot(r),Ae.remove(r)}function Ot(r){const v=Ae.get(r).programs;v!==void 0&&(v.forEach(function(F){X.releaseProgram(F)}),r.isShaderMaterial&&X.releaseShaderCache(r))}this.renderBufferDirect=function(r,v,F,P,w,ce){v===null&&(v=Et);const _e=w.isMesh&&w.matrixWorld.determinantAffine()<0,se=nr(r,v,F,P,w);fe.setMaterial(P,_e);let pe=F.index,Ee=1;if(P.wireframe===!0){if(pe=L.getWireframeAttribute(F),pe===void 0)return;Ee=2}const Pe=F.drawRange,Fe=F.attributes.position;let ge=Pe.start*Ee,Oe=(Pe.start+Pe.count)*Ee;ce!==null&&(ge=Math.max(ge,ce.start*Ee),Oe=Math.min(Oe,(ce.start+ce.count)*Ee)),pe!==null?(ge=Math.max(ge,0),Oe=Math.min(Oe,pe.count)):Fe!=null&&(ge=Math.max(ge,0),Oe=Math.min(Oe,Fe.count));const tt=Oe-ge;if(tt<0||tt===1/0)return;ae.setup(w,P,se,F,pe);let Xe,ze=B;if(pe!==null&&(Xe=a.get(pe),ze=oe,ze.setIndex(Xe)),w.isMesh)P.wireframe===!0?(fe.setLineWidth(P.wireframeLinewidth*xt()),ze.setMode(T.LINES)):ze.setMode(T.TRIANGLES);else if(w.isLine){let dt=P.linewidth;dt===void 0&&(dt=1),fe.setLineWidth(dt*xt()),w.isLineSegments?ze.setMode(T.LINES):w.isLineLoop?ze.setMode(T.LINE_LOOP):ze.setMode(T.LINE_STRIP)}else w.isPoints?ze.setMode(T.POINTS):w.isSprite&&ze.setMode(T.TRIANGLES);if(w.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))ze.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const dt=w._multiDrawStarts,ve=w._multiDrawCounts,pt=w._multiDrawCount,He=pe?a.get(pe).bytesPerElement:1,kt=Ae.get(P).currentProgram.getUniforms();for(let ut=0;ut<pt;ut++)kt.setValue(T,"_gl_DrawID",ut),ze.render(dt[ut]/He,ve[ut])}else if(w.isInstancedMesh)ze.renderInstances(ge,tt,w.count);else if(F.isInstancedBufferGeometry){const dt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ve=Math.min(F.instanceCount,dt);ze.renderInstances(ge,tt,ve)}else ze.render(ge,tt)};function Yn(r,v,F,P){q!==null&&r.isNodeMaterial&&q.setObject(P,r),nt===!0&&W.setState(r,F,!1),r.transparent===!0&&r.side===Nt&&r.forceSinglePass===!1?(r.side=St,r.needsUpdate=!0,tn(r,v,P),r.side=ln,r.needsUpdate=!0,tn(r,v,P),r.side=Nt):tn(r,v,P)}this.compile=function(r,v,F=null){F===null&&(F=r),q!==null&&q.renderStart(r,v,F),x=V.get(F),x.init(v),h.push(x),F.traverseVisible(function(w){w.isLight&&w.layers.test(v.layers)&&(x.pushLight(w),w.castShadow&&x.pushShadow(w))}),r!==F&&r.traverseVisible(function(w){w.isLight&&w.layers.test(v.layers)&&(x.pushLight(w),w.castShadow&&x.pushShadow(w))}),x.setupLights(),q!==null&&q.updateLights(x.state.lightsArray),_t=this.localClippingEnabled,nt=W.init(this.clippingPlanes,_t),nt===!0&&W.setGlobalState(this.clippingPlanes,v),q!==null&&re.render(x.state.shadowsArray,F,v);const P=new Set;return r.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const ce=w.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){const se=ce[_e];Yn(se,F,v,w),P.add(se)}else Yn(ce,F,v,w),P.add(ce)}),x=h.pop(),q!==null&&q.renderEnd(),P},this.compileAsync=function(r,v,F=null){const P=this.compile(r,v,F);return new Promise(w=>{function ce(){if(P.forEach(function(_e){const pe=Ae.get(_e).currentProgram;(pe===void 0||pe.isReady())&&P.delete(_e)}),P.size===0){w(r);return}setTimeout(ce,10)}Ye.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Pn=null;function er(r){Pn&&Pn(r)}function Zn(){Wt.stop()}function $n(){Wt.start()}const Wt=new Va;Wt.setAnimationLoop(er),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(r){Pn=r,j.setAnimationLoop(r),r===null?Wt.stop():Wt.start()},j.addEventListener("sessionstart",Zn),j.addEventListener("sessionend",$n),this.render=function(r,v){if(v!==void 0&&v.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;q!==null&&q.renderStart(r,v);const F=j.enabled===!0&&j.isPresenting===!0,P=Y!==null&&(ne===null||F)&&Y.begin(N,ne);if(r.matrixWorldAutoUpdate===!0&&r.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(v),v=j.getCamera()),r.isScene===!0&&r.onBeforeRender(N,r,v,ne),x=V.get(r,h.length),x.init(v),x.state.textureUnits=Ce.getTextureUnits(),h.push(x),Je.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?ct.setFromArrayCamera(v):ye.setFromProjectionMatrix(Je,oi,v.reversedDepth),_t=this.localClippingEnabled,nt=W.init(this.clippingPlanes,_t),C=le.get(r,o.length),C.init(),o.push(C),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const _e=N.xr.getDepthSensingMesh();_e!==null&&Ln(_e,v,-1/0,N.sortObjects)}Ln(r,v,0,N.sortObjects),C.finish(),q!==null&&q.updateLights(x.state.lightsArray),N.sortObjects===!0&&C.sort(Ne,mt),Mt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Mt&&m.addToRenderList(C,r),this.info.autoReset===!0&&this.info.reset(),nt===!0&&W.beginShadows();const w=x.state.shadowsArray;if(re.render(w,r,v),nt===!0&&W.endShadows(),(P&&Y.hasRenderPass())===!1){const _e=C.opaque,se=C.transmissive;if(x.setupLights(),v.isArrayCamera){const pe=v.cameras;if(se.length>0)for(let Ee=0,Pe=pe.length;Ee<Pe;Ee++){const Fe=pe[Ee];Jn(_e,se,r,Fe)}Mt&&m.render(r);for(let Ee=0,Pe=pe.length;Ee<Pe;Ee++){const Fe=pe[Ee];Qn(C,r,Fe,Fe.viewport)}}else se.length>0&&Jn(_e,se,r,v),Mt&&m.render(r),Qn(C,r,v)}ne!==null&&O===0&&(Ce.updateMultisampleRenderTarget(ne),Ce.updateRenderTargetMipmap(ne)),P&&Y.end(N),r.isScene===!0&&r.onAfterRender(N,r,v),ae.resetDefaultState(),K=-1,Q=null,h.pop(),h.length>0?(x=h[h.length-1],Ce.setTextureUnits(x.state.textureUnits),nt===!0&&W.setGlobalState(N.clippingPlanes,x.state.camera)):x=null,o.pop(),o.length>0?C=o[o.length-1]:C=null,q!==null&&q.renderEnd()};function Ln(r,v,F,P){if(r.visible===!1)return;if(r.layers.test(v.layers)){if(r.isGroup)F=r.renderOrder;else if(r.isLOD)r.autoUpdate===!0&&r.update(v);else if(r.isLight)x.pushLight(r),r.castShadow&&x.pushShadow(r);else if(r.isSprite){const _e=v.isArrayCamera?ct:ye;if(!r.frustumCulled||r.intersectsFrustum(_e)){P&&ot.setFromMatrixPosition(r.matrixWorld).applyMatrix4(Je);const se=J.update(r),pe=r.material;pe.visible&&C.push(r,se,pe,F,ot.z,null,v)}}else if(r.isMesh||r.isLine||r.isPoints){const _e=v.isArrayCamera?ct:ye;if(!r.frustumCulled||r.intersectsFrustum(_e)){const se=J.update(r),pe=r.material;if(P&&(r.boundingSphere!==void 0?(r.boundingSphere===null&&r.computeBoundingSphere(),ot.copy(r.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ot.copy(se.boundingSphere.center)),ot.applyMatrix4(r.matrixWorld).applyMatrix4(Je)),Array.isArray(pe)){const Ee=se.groups;for(let Pe=0,Fe=Ee.length;Pe<Fe;Pe++){const ge=Ee[Pe],Oe=pe[ge.materialIndex];Oe&&Oe.visible&&C.push(r,se,Oe,F,ot.z,ge,v)}}else pe.visible&&C.push(r,se,pe,F,ot.z,null,v)}}}const ce=r.children;for(let _e=0,se=ce.length;_e<se;_e++)Ln(ce[_e],v,F,P)}function Qn(r,v,F,P){const{opaque:w,transmissive:ce,transparent:_e}=r;x.setupLightsView(F),nt===!0&&W.setGlobalState(N.clippingPlanes,F),P&&fe.viewport(ee.copy(P)),w.length>0&&pn(w,v,F),ce.length>0&&pn(ce,v,F),_e.length>0&&pn(_e,v,F),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Jn(r,v,F,P){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[P.id]===void 0){const ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[P.id]=new Dt(1,1,{generateMipmaps:!0,type:ge?yt:wt,minFilter:Xt,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const ce=x.state.transmissionRenderTarget[P.id],_e=P.viewport||ee;ce.setSize(_e.z*N.transmissionResolutionScale,_e.w*N.transmissionResolutionScale);const se=N.getRenderTarget(),pe=N.getActiveCubeFace(),Ee=N.getActiveMipmapLevel();N.setRenderTarget(ce),N.getClearColor(z),he=N.getClearAlpha(),he<1&&N.setClearColor(16777215,.5),N.clear(),Mt&&m.render(F);const Pe=N.toneMapping;N.toneMapping=It;const Fe=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),x.setupLightsView(P),nt===!0&&W.setGlobalState(N.clippingPlanes,P),pn(r,F,P),Ce.updateMultisampleRenderTarget(ce),Ce.updateRenderTargetMipmap(ce),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Oe=0,tt=v.length;Oe<tt;Oe++){const Xe=v[Oe],{object:ze,geometry:dt,material:ve,group:pt}=Xe;if(ve.side===Nt&&ze.layers.test(P.layers)){const He=ve.side;ve.side=St,ve.needsUpdate=!0,jn(ze,F,P,dt,ve,pt),ve.side=He,ve.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(ce),Ce.updateRenderTargetMipmap(ce))}N.setRenderTarget(se,pe,Ee),N.setClearColor(z,he),Fe!==void 0&&(P.viewport=Fe),N.toneMapping=Pe}function pn(r,v,F){const P=v.isScene===!0?v.overrideMaterial:null;for(let w=0,ce=r.length;w<ce;w++){const _e=r[w],{object:se,geometry:pe,group:Ee}=_e;let Pe=_e.material;Pe.allowOverride===!0&&P!==null&&(Pe=P),se.layers.test(F.layers)&&jn(se,v,F,pe,Pe,Ee)}}function jn(r,v,F,P,w,ce){q!==null&&w.isNodeMaterial&&q.setObject(r,w),r.onBeforeRender(N,v,F,P,w,ce),r.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,r.matrixWorld),r.normalMatrix.getNormalMatrix(r.modelViewMatrix),w.onBeforeRender(N,v,F,P,r,ce),w.transparent===!0&&w.side===Nt&&w.forceSinglePass===!1?(w.side=St,w.needsUpdate=!0,N.renderBufferDirect(F,v,P,w,r,ce),w.side=ln,w.needsUpdate=!0,N.renderBufferDirect(F,v,P,w,r,ce),w.side=Nt):N.renderBufferDirect(F,v,P,w,r,ce),r.onAfterRender(N,v,F,P,w,ce)}function ei(r){let v=0;for(const F of r)F.texture!==null&&v++;return v}function tn(r,v,F){v.isScene!==!0&&(v=Et);const P=Ae.get(r),w=x.state.lights,ce=x.state.shadowsArray,_e=w.state.version,se=X.getParameters(r,w.state,ce,v,F,x.state.lightProbeGridArray),pe=X.getProgramCacheKey(se);let Ee=P.programs;P.environment=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?v.environment:null,P.fog=v.fog;const Pe=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap;P.envMap=u.get(r.envMap||P.environment,Pe),P.envMapRotation=P.environment!==null&&r.envMap===null?v.environmentRotation:r.envMapRotation,Ee===void 0&&(r.addEventListener("dispose",Ve),Ee=new Map,P.programs=Ee,P.programVariants=new Map);let Fe=Ee.get(pe);if(Fe!==void 0){if(P.currentProgram===Fe&&P.lightsStateVersion===_e)return ni(r,se),Fe}else se.uniforms=X.getUniforms(r),q!==null&&r.isNodeMaterial&&q.build(r,F,se),r.onBeforeCompile(se,N),Fe=X.acquireProgram(se,pe),Ee.set(pe,Fe),P.uniforms=se.uniforms;const ge=P.uniforms;return(!r.isShaderMaterial&&!r.isRawShaderMaterial||r.clipping===!0)&&(ge.clippingPlanes=W.uniform),ni(r,se),P.needsLights=ar(r),P.lightsStateVersion=_e,P.needsLights&&(ge.ambientLightColor.value=w.state.ambient,ge.lightProbe.value=w.state.probe,ge.sunLights.value=w.state.sun,ge.sunLightShadows.value=w.state.sunShadow,ge.directionalLights.value=w.state.directional,ge.directionalLightShadows.value=w.state.directionalShadow,ge.spotLights.value=w.state.spot,ge.spotLightShadows.value=w.state.spotShadow,ge.rectAreaLights.value=w.state.rectArea,ge.ltc_1.value=w.state.rectAreaLTC1,ge.ltc_2.value=w.state.rectAreaLTC2,ge.pointLights.value=w.state.point,ge.pointLightShadows.value=w.state.pointShadow,ge.hemisphereLights.value=w.state.hemi,ge.sunShadowMatrix.value=w.state.sunShadowMatrix,ge.sunShadowCascade.value=w.state.sunShadowCascade,ge.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ge.spotLightMatrix.value=w.state.spotLightMatrix,ge.spotLightMap.value=w.state.spotLightMap,ge.pointShadowMatrix.value=w.state.pointShadowMatrix),P.numLightProbeGrids=ei(x.state.lightProbeGridArray),P.currentProgram=Fe,P.uniformsList=null,Fe}function tr(r,v,F,P,w){const ce=Ae.get(r),_e=ce.currentProgram.id+","+P+","+w;let se=ce.programVariants.get(_e);return se===void 0?(se=tn(r,v,F),ce.programVariants.set(_e,se)):(ce.currentProgram=se,ce.uniformsList=null,ce.outputColorSpace=P,ce.toneMapping=w),se}function ti(r){if(r.uniformsList===null){const v=r.currentProgram.getUniforms();r.uniformsList=Mn.seqWithValue(v.seq,r.uniforms)}return r.uniformsList}function ni(r,v){const F=Ae.get(r);F.outputColorSpace=v.outputColorSpace,F.batching=v.batching,F.batchingColor=v.batchingColor,F.instancing=v.instancing,F.instancingColor=v.instancingColor,F.instancingMorph=v.instancingMorph,F.skinning=v.skinning,F.morphTargets=v.morphTargets,F.morphNormals=v.morphNormals,F.morphColors=v.morphColors,F.morphTargetsCount=v.morphTargetsCount,F.numClippingPlanes=v.numClippingPlanes,F.numIntersection=v.numClipIntersection,F.vertexAlphas=v.vertexAlphas,F.vertexTangents=v.vertexTangents,F.toneMapping=v.toneMapping}function nr(r,v,F,P,w){v.isScene!==!0&&(v=Et),Ce.resetTextureUnits();const ce=v.fog,_e=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?v.environment:null,se=ne===null?N.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:et.workingColorSpace,pe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Ee=u.get(P.envMap||_e,pe),Pe=P.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Fe=!!F.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),ge=!!F.morphAttributes.position,Oe=!!F.morphAttributes.normal,tt=!!F.morphAttributes.color;let Xe=It;P.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Xe=N.toneMapping);const ze=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=ze!==void 0?ze.length:0,ve=Ae.get(P),pt=x.state.lights;if(nt===!0&&(_t===!0||r!==Q)){const je=r===Q&&P.id===K;W.setState(P,r,je)}let He=!1,kt=!1;P.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==pt.state.version||w.isBatchedMesh&&ve.batching===!1||!w.isBatchedMesh&&ve.batching===!0||w.isBatchedMesh&&ve.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&ve.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&ve.instancing===!1||!w.isInstancedMesh&&ve.instancing===!0||w.isSkinnedMesh&&ve.skinning===!1||!w.isSkinnedMesh&&ve.skinning===!0||w.isInstancedMesh&&ve.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ve.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ve.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ve.instancingMorph===!1&&w.morphTexture!==null||ve.envMap!==Ee||P.fog===!0&&ve.fog!==ce||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==W.numPlanes||ve.numIntersection!==W.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Fe||ve.morphTargets!==ge||ve.morphNormals!==Oe||ve.morphColors!==tt||ve.morphTargetsCount!==dt||ve.numLightProbeGrids!==ei(x.state.lightProbeGridArray)?He=!0:(ve.outputColorSpace!==se||ve.toneMapping!==Xe)&&(kt=!0):(He=!0,ve.__version=P.version);let ut=ve.currentProgram;(He===!0||kt===!0)&&(ut=kt===!0?tr(P,v,w,se,Xe):tn(P,v,w),q&&P.isNodeMaterial&&q.onUpdateProgram(P,ut,ve));let hn=!1,Bt=!1,zt=!1;const Ge=ut.getUniforms(),ft=ve.uniforms;if(fe.useProgram(ut.program)&&(hn=!0,Bt=!0,zt=!0),P.id!==K&&(K=P.id,Bt=!0),hn||Q!==r){fe.buffers.depth.getReversed()&&r.reversedDepth!==!0&&(r._reversedDepth=!0,r.updateProjectionMatrix()),Ge.setValue(T,"projectionMatrix",r.projectionMatrix),Ge.setValue(T,"viewMatrix",r.matrixWorldInverse);const lt=Ge.map.cameraPosition;lt!==void 0&&lt.setValue(T,Ct.setFromMatrixPosition(r.matrixWorld)),Ze.logarithmicDepthBuffer&&Ge.setValue(T,"logDepthBufFC",2/(Math.log(r.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Ge.setValue(T,"isOrthographic",r.isOrthographicCamera===!0),Q!==r&&(Q=r,Bt=!0,zt=!0)}if(ve.needsLights&&(pt.state.sunShadowMap.length>0&&Ge.setValue(T,"sunShadowMap",pt.state.sunShadowMap,Ce),pt.state.directionalShadowMap.length>0&&Ge.setValue(T,"directionalShadowMap",pt.state.directionalShadowMap,Ce),pt.state.spotShadowMap.length>0&&Ge.setValue(T,"spotShadowMap",pt.state.spotShadowMap,Ce),pt.state.pointShadowMap.length>0&&Ge.setValue(T,"pointShadowMap",pt.state.pointShadowMap,Ce)),w.isSkinnedMesh){Ge.setOptional(T,w,"bindMatrix"),Ge.setOptional(T,w,"bindMatrixInverse");const je=w.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ge.setValue(T,"boneTexture",je.boneTexture,Ce))}w.isBatchedMesh&&(Ge.setOptional(T,w,"batchingTexture"),Ge.setValue(T,"batchingTexture",w._matricesTexture,Ce),Ge.setOptional(T,w,"batchingIdTexture"),Ge.setValue(T,"batchingIdTexture",w._indirectTexture,Ce),Ge.setOptional(T,w,"batchingColorTexture"),w._colorsTexture!==null&&Ge.setValue(T,"batchingColorTexture",w._colorsTexture,Ce));const Rt=F.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&k.update(w,F,ut),(Bt||ve.receiveShadow!==w.receiveShadow)&&(ve.receiveShadow=w.receiveShadow,Ge.setValue(T,"receiveShadow",w.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&v.environment!==null&&(ft.envMapIntensity.value=v.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=Md()),Bt){if(Ge.setValue(T,"toneMappingExposure",N.toneMappingExposure),ve.needsLights&&ir(ft,zt),ce&&P.fog===!0&&ie.refreshFogUniforms(ft,ce),ie.refreshMaterialUniforms(ft,P,me,Re,x.state.transmissionRenderTarget[r.id]),ve.needsLights&&ve.numLightProbeGrids>0){const je=M;let lt=0;for(const Ut of x.state.lightProbeGridArray)Ut.texture!==null&&(je.textures[lt]=Ut.texture,je.min[lt]=Ut.boundingBox.min,je.max[lt]=Ut.boundingBox.max,je.resolution[lt]=Ut.resolution,lt++);for(const Ut in je)je[Ut].length=lt;ft.probesSH.value=je.textures,ft.probesMin.value=je.min,ft.probesMax.value=je.max,ft.probesResolution.value=je.resolution}Mn.upload(T,ti(ve),ft,Ce)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Mn.upload(T,ti(ve),ft,Ce),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Ge.setValue(T,"center",w.center),Ge.setValue(T,"modelViewMatrix",w.modelViewMatrix),Ge.setValue(T,"normalMatrix",w.normalMatrix),Ge.setValue(T,"modelMatrix",w.matrixWorld),P.uniformsGroups!==void 0){const je=P.uniformsGroups;for(let lt=0,Ut=je.length;lt<Ut;lt++){const ai=je[lt];Me.update(ai,ut),Me.bind(ai,ut)}}return ut}function ir(r,v){r.ambientLightColor.needsUpdate=v,r.lightProbe.needsUpdate=v,r.sunLights.needsUpdate=v,r.sunLightShadows.needsUpdate=v,r.directionalLights.needsUpdate=v,r.directionalLightShadows.needsUpdate=v,r.pointLights.needsUpdate=v,r.pointLightShadows.needsUpdate=v,r.spotLights.needsUpdate=v,r.spotLightShadows.needsUpdate=v,r.rectAreaLights.needsUpdate=v,r.hemisphereLights.needsUpdate=v}function ar(r){return r.isMeshLambertMaterial||r.isMeshToonMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isShadowMaterial||r.isShaderMaterial&&r.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(r,v,F){const P=Ae.get(r);P.__autoAllocateDepthBuffer=r.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Ae.get(r.texture).__webglTexture=v,Ae.get(r.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:F,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(r,v){const F=Ae.get(r);F.__webglFramebuffer=v,F.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(r,v=0,F=0){ne=r,H=v,O=F;let P=null,w=!1,ce=!1;if(r){const se=Ae.get(r);if(se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(T.FRAMEBUFFER,se.__webglFramebuffer),ee.copy(r.viewport),Te.copy(r.scissor),Le=r.scissorTest,fe.viewport(ee),fe.scissor(Te),fe.setScissorTest(Le),K=-1;return}else if(se.__webglFramebuffer===void 0)Ce.setupRenderTarget(r);else if(se.__hasExternalTextures)Ce.rebindTextures(r,Ae.get(r.texture).__webglTexture,Ae.get(r.depthTexture).__webglTexture);else if(r.depthBuffer){const Pe=r.depthTexture;if(se.__boundDepthTexture!==Pe){if(Pe!==null&&Ae.has(Pe)&&(r.width!==Pe.image.width||r.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(r)}}const pe=r.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(ce=!0);const Ee=Ae.get(r).__webglFramebuffer;r.isWebGLCubeRenderTarget?(Array.isArray(Ee[v])?P=Ee[v][F]:P=Ee[v],w=!0):r.samples>0&&Ce.useMultisampledRTT(r)===!1?P=Ae.get(r).__webglMultisampledFramebuffer:Array.isArray(Ee)?P=Ee[F]:P=Ee,ee.copy(r.viewport),Te.copy(r.scissor),Le=r.scissorTest}else ee.copy(be).multiplyScalar(me).floor(),Te.copy(Ke).multiplyScalar(me).floor(),Le=ke;if(F!==0&&(P=Z),fe.bindFramebuffer(T.FRAMEBUFFER,P)&&fe.drawBuffers(r,P),fe.viewport(ee),fe.scissor(Te),fe.setScissorTest(Le),w){const se=Ae.get(r.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+v,se.__webglTexture,F)}else if(ce){const se=v;for(let pe=0;pe<r.textures.length;pe++){const Ee=Ae.get(r.textures[pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+pe,Ee.__webglTexture,F,se)}}else if(r!==null&&F!==0){const se=Ae.get(r.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,se.__webglTexture,F)}K=-1};function ii(r){const v=Ae.get(r);return(v.__readFormat!==r.format||v.__readType!==r.type)&&(v.__readFormat=r.format,v.__readType=r.type,v.__formatReadable=Ze.textureFormatReadable(r.format),v.__typeReadable=Ze.textureTypeReadable(r.type)),v}this.readRenderTargetPixels=function(r,v,F,P,w,ce,_e,se=0){if(!(r&&r.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ae.get(r).__webglFramebuffer;if(r.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){fe.bindFramebuffer(T.FRAMEBUFFER,pe);try{const Ee=r.textures[se],Pe=Ee.format,Fe=Ee.type;r.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+se);const ge=ii(Ee);if(ge.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=r.width-P&&F>=0&&F<=r.height-w&&T.readPixels(v,F,P,w,te.convert(Pe),te.convert(Fe),ce)}finally{const Ee=ne!==null?Ae.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(T.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(r,v,F,P,w,ce,_e,se=0){if(!(r&&r.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ae.get(r).__webglFramebuffer;if(r.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(v>=0&&v<=r.width-P&&F>=0&&F<=r.height-w){fe.bindFramebuffer(T.FRAMEBUFFER,pe);const Ee=r.textures[se],Pe=Ee.format,Fe=Ee.type;r.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+se);const ge=ii(Ee);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Oe),T.bufferData(T.PIXEL_PACK_BUFFER,ce.byteLength,T.STREAM_READ),T.readPixels(v,F,P,w,te.convert(Pe),te.convert(Fe),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const tt=ne!==null?Ae.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(T.FRAMEBUFFER,tt);const Xe=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await cr(T,Xe,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Oe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ce),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Oe),T.deleteSync(Xe),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(r,v=null,F=0){const P=Math.pow(2,-F),w=Math.floor(r.image.width*P),ce=Math.floor(r.image.height*P),_e=v!==null?v.x:0,se=v!==null?v.y:0;Ce.setTexture2D(r,0),T.copyTexSubImage2D(T.TEXTURE_2D,F,0,0,_e,se,w,ce),fe.unbindTexture()},this.copyTextureToTexture=function(r,v,F=null,P=null,w=0,ce=0){let _e,se,pe,Ee,Pe,Fe,ge,Oe,tt;const Xe=r.isCompressedTexture?r.mipmaps[ce]:r.image;if(F!==null)_e=F.max.x-F.min.x,se=F.max.y-F.min.y,pe=F.isBox3?F.max.z-F.min.z:1,Ee=F.min.x,Pe=F.min.y,Fe=F.isBox3?F.min.z:0;else{const Ge=Math.pow(2,-w);_e=Math.floor(Xe.width*Ge),se=Math.floor(Xe.height*Ge),r.isDataArrayTexture?pe=Xe.depth:r.isData3DTexture?pe=Math.floor(Xe.depth*Ge):pe=1,Ee=0,Pe=0,Fe=0}P!==null?(ge=P.x,Oe=P.y,tt=P.z):(ge=0,Oe=0,tt=0);const ze=te.convert(v.format),dt=te.convert(v.type);let ve;v.isData3DTexture?(Ce.setTexture3D(v,0),ve=T.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(Ce.setTexture2DArray(v,0),ve=T.TEXTURE_2D_ARRAY):(Ce.setTexture2D(v,0),ve=T.TEXTURE_2D),fe.activeTexture(T.TEXTURE0),fe.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,v.flipY),fe.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),fe.pixelStorei(T.UNPACK_ALIGNMENT,v.unpackAlignment);const pt=fe.getParameter(T.UNPACK_ROW_LENGTH),He=fe.getParameter(T.UNPACK_IMAGE_HEIGHT),kt=fe.getParameter(T.UNPACK_SKIP_PIXELS),ut=fe.getParameter(T.UNPACK_SKIP_ROWS),hn=fe.getParameter(T.UNPACK_SKIP_IMAGES);fe.pixelStorei(T.UNPACK_ROW_LENGTH,Xe.width),fe.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Xe.height),fe.pixelStorei(T.UNPACK_SKIP_PIXELS,Ee),fe.pixelStorei(T.UNPACK_SKIP_ROWS,Pe),fe.pixelStorei(T.UNPACK_SKIP_IMAGES,Fe);const Bt=r.isDataArrayTexture||r.isData3DTexture,zt=v.isDataArrayTexture||v.isData3DTexture;if(r.isDepthTexture){const Ge=Ae.get(r),ft=Ae.get(v),Rt=Ae.get(Ge.__renderTarget),je=Ae.get(ft.__renderTarget);fe.bindFramebuffer(T.READ_FRAMEBUFFER,Rt.__webglFramebuffer),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let lt=0;lt<pe;lt++)Bt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ae.get(r).__webglTexture,w,Fe+lt),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ae.get(v).__webglTexture,ce,tt+lt)),T.blitFramebuffer(Ee,Pe,Ee+_e,Pe+se,ge,Oe,ge+_e,Oe+se,T.DEPTH_BUFFER_BIT,T.NEAREST);fe.bindFramebuffer(T.READ_FRAMEBUFFER,null),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(w!==0||r.isRenderTargetTexture||Ae.has(r)){const Ge=Ae.get(r),ft=Ae.get(v);fe.bindFramebuffer(T.READ_FRAMEBUFFER,A),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,$);for(let Rt=0;Rt<pe;Rt++)Bt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ge.__webglTexture,w,Fe+Rt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ge.__webglTexture,w),zt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ft.__webglTexture,ce,tt+Rt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ft.__webglTexture,ce),w!==0?T.blitFramebuffer(Ee,Pe,Ee+_e,Pe+se,ge,Oe,ge+_e,Oe+se,T.COLOR_BUFFER_BIT,T.NEAREST):zt?T.copyTexSubImage3D(ve,ce,ge,Oe,tt+Rt,Ee,Pe,_e,se):T.copyTexSubImage2D(ve,ce,ge,Oe,Ee,Pe,_e,se);fe.bindFramebuffer(T.READ_FRAMEBUFFER,null),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else zt?r.isDataTexture||r.isData3DTexture?T.texSubImage3D(ve,ce,ge,Oe,tt,_e,se,pe,ze,dt,Xe.data):v.isCompressedArrayTexture?T.compressedTexSubImage3D(ve,ce,ge,Oe,tt,_e,se,pe,ze,Xe.data):T.texSubImage3D(ve,ce,ge,Oe,tt,_e,se,pe,ze,dt,Xe):r.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ce,ge,Oe,_e,se,ze,dt,Xe.data):r.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ce,ge,Oe,Xe.width,Xe.height,ze,Xe.data):T.texSubImage2D(T.TEXTURE_2D,ce,ge,Oe,_e,se,ze,dt,Xe);fe.pixelStorei(T.UNPACK_ROW_LENGTH,pt),fe.pixelStorei(T.UNPACK_IMAGE_HEIGHT,He),fe.pixelStorei(T.UNPACK_SKIP_PIXELS,kt),fe.pixelStorei(T.UNPACK_SKIP_ROWS,ut),fe.pixelStorei(T.UNPACK_SKIP_IMAGES,hn),ce===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&T.generateMipmap(ve),fe.unbindTexture()},this.initRenderTarget=function(r){Ae.get(r).__webglFramebuffer===void 0&&Ce.setupRenderTarget(r)},this.initTexture=function(r){r.isCubeTexture?Ce.setTextureCube(r,0):r.isData3DTexture?Ce.setTexture3D(r,0):r.isDataArrayTexture||r.isCompressedArrayTexture?Ce.setTexture2DArray(r,0):Ce.setTexture2D(r,0),fe.unbindTexture()},this.resetState=function(){H=0,O=0,ne=null,fe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}const rn=new Be;function At(e,n,t,i,c,s){const d=2*Math.PI*c/4,p=Math.max(s-2*c,0),R=Math.PI/4;rn.copy(n),rn[i]=0,rn.normalize();const E=.5*d/(d+p),G=1-rn.angleTo(e)/R;return Math.sign(rn[t])===1?G*E:p/(d+p)+E+E*(1-G)}class Kn extends Rn{constructor(n=1,t=1,i=1,c=2,s=.1){const d=c*2+1;if(s=Math.min(n/2,t/2,i/2,s),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:c,radius:s},d===1)return;const p=this.toNonIndexed();this.index=null,this.attributes.position=p.attributes.position,this.attributes.normal=p.attributes.normal,this.attributes.uv=p.attributes.uv;const R=new Be,E=new Be,G=new Be(n,t,i).divideScalar(2).subScalar(s),I=this.attributes.position.array,S=this.attributes.normal.array,g=this.attributes.uv.array,b=I.length/6,D=new Be,f=.5/d;for(let l=0,_=0;l<I.length;l+=3,_+=2)switch(R.fromArray(I,l),E.copy(R),E.x-=Math.sign(E.x)*f,E.y-=Math.sign(E.y)*f,E.z-=Math.sign(E.z)*f,E.normalize(),I[l+0]=G.x*Math.sign(R.x)+E.x*s,I[l+1]=G.y*Math.sign(R.y)+E.y*s,I[l+2]=G.z*Math.sign(R.z)+E.z*s,S[l+0]=E.x,S[l+1]=E.y,S[l+2]=E.z,Math.floor(l/b)){case 0:D.set(1,0,0),g[_+0]=At(D,E,"z","y",s,i),g[_+1]=1-At(D,E,"y","z",s,t);break;case 1:D.set(-1,0,0),g[_+0]=1-At(D,E,"z","y",s,i),g[_+1]=1-At(D,E,"y","z",s,t);break;case 2:D.set(0,1,0),g[_+0]=1-At(D,E,"x","z",s,n),g[_+1]=At(D,E,"z","x",s,i);break;case 3:D.set(0,-1,0),g[_+0]=1-At(D,E,"x","z",s,n),g[_+1]=1-At(D,E,"z","x",s,i);break;case 4:D.set(0,0,1),g[_+0]=1-At(D,E,"x","y",s,n),g[_+1]=1-At(D,E,"y","x",s,t);break;case 5:D.set(0,0,-1),g[_+0]=At(D,E,"x","y",s,n),g[_+1]=1-At(D,E,"y","x",s,t);break}}static fromJSON(n){return new Kn(n.width,n.height,n.depth,n.segments,n.radius)}}const Ja=`
varying vec3 p;
varying vec3 n;
varying vec3 v;
void main(){
 p=position;
 n=normal;
 vec4 q=modelViewMatrix*vec4(position,1.);
 v=-q.xyz;
 gl_Position=projectionMatrix*q;
}`,ja=`
varying vec3 p;
varying vec3 n;
varying vec3 v;
uniform mat3 toLocal;
uniform mat3 toWorld;
vec3 studio(vec3 d, vec3 point){
 float w=d.x*.81+d.y*.52+point.y*.26+point.x*.12;
 float band=abs(d.y+.3*d.x);
 vec3 colour=mix(vec3(.24,.30,.40),vec3(.98,1.,1.),smoothstep(-.8,.1,d.y));
 colour=mix(colour,vec3(.038,.05,.075),.88*(1.-smoothstep(.04,.18,abs(w+.08))));
 colour+=vec3(.82,.84,1.)*(1.-smoothstep(.02,.13,abs(w-.18)));
 colour+=vec3(1.15)*(1.-smoothstep(.04,.14,abs(w+.48)));
 colour+=vec3(1.)*(1.-smoothstep(.012,.036,abs(band-.55)));
 colour*=.32+.68*smoothstep(.03,.095,abs(abs(d.x)-.66));
 colour=mix(colour,vec3(.63,.98,.003),smoothstep(.05,.4,d.x-d.y-.62)*.93);
 return colour;
}
// Signed distance to three intersecting rectangular rods, folded into a 60-degree wedge.
float sd(vec3 p){
 vec2 a=abs(p.xy);
 if(a.x>.57735027*a.y) a=vec2(abs(.5*a.x-.8660254*a.y),.8660254*a.x+.5*a.y);
 vec3 b=vec3(a,abs(p.z))-vec3(.31,1.34,.245);
 return length(max(b,0.))+min(max(max(b.x,b.y),b.z),0.)-.06;
}
vec3 grad(vec3 a){
 vec2 k=vec2(.003,0.);
 return normalize(vec3(sd(a+k.xyy)-sd(a-k.xyy),sd(a+k.yxy)-sd(a-k.yxy),sd(a+k.yyx)-sd(a-k.yyx)));
}
void main(){
 vec3 N=normalize(n);
 vec3 eye=normalize(toLocal*v);
 vec3 rd=refract(-eye,N,.675);
 vec3 q=p+rd*.034;
 for(int i=0;i<15;i++){
  float t=-sd(q);
  if(t<.001)break;
  q+=rd*t;
 }
 vec3 exitN=grad(q);
 vec3 internal=reflect(rd,exitN);
 vec3 r=toWorld*reflect(-eye,N);
 vec3 ir=toWorld*internal;
 float edge=1.-abs(dot(N,eye));
 float brightness=clamp(dot(normalize(exitN),rd),0.,1.);
 float tir=1.-smoothstep(.67,.8,brightness);
 vec3 light=studio(r,p);
 vec3 transmitted=vec3(.76,.792,.84)+.14*sin(p.y*2.7+p.x*2.4+eye.x*12.);
 float strip=abs(.83*p.x-.52*p.y+eye.y*1.7);
 transmitted+=.42*(1.-smoothstep(0.,.26,abs(strip-.45)));
 vec3 dispersion=vec3(.085,0.,-.085);
 vec3 glint=vec3(studio(ir+dispersion,q).r,studio(ir,q).g,studio(ir-dispersion,q).b);
 vec3 through=mix(transmitted,glint*.93,tir);
 // Slight tint at the back face and a brighter caustic along the cut edge.
 float rim = smoothstep(.001,.08,abs(exitN.x)+abs(exitN.y));
 float streak=abs(p.x*.62+p.y*.85+.13*ir.x+.22);
 through *= 1.-.33*(1.-smoothstep(.0,.19,streak))-.12*rim;
 through += vec3(.32,.33,.32)*(1.-smoothstep(.012,.07,abs(streak-.145)));
 through += rim*vec3(.18,.22,.025)*(1.-smoothstep(.015,.06,abs(p.z+.23)));
 float F=.12+.83*pow(edge,1.8);
 vec3 c=mix(through,light,F);
 c+=.105*light;
 c+=.08*vec3(1.,.98,.93)*pow(1.-edge,14.);
 c*=1.-.33*smoothstep(.015,.14,edge);
 float rimlight=pow(clamp(dot(normalize(vec3(-.72,.22,.59)),N),0.,1.),5.);
 float lime=smoothstep(.22,.85,edge)*(.38+.55*smoothstep(-.8,.5,sin(q.y*4.+q.x*3.+eye.x*7.)));
 c=mix(c,vec3(.72,.975,.005),clamp(lime+rimlight*.26*tir,0.,.86));
 c+=.07*vec3(.8,.96,.04)*exp(-12.*abs(abs(dot(exitN,rd))-.53));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;function Td(e,n){const t=[new Be(.91,.94,1),new Be(.7,1,.022),new Be(.052,.06,.073)].map((p,R)=>new Vt({uniforms:{...n,tint:{value:p},base:{value:R===1?.59:R===2?.06:.14}},vertexShader:Ja,fragmentShader:ja.split("void main(){")[0]+`
   uniform vec3 tint;
   uniform float base;
   void main(){
    vec3 N=normalize(toWorld*n);
    vec3 V=normalize(v);
    vec3 R=reflect(-V,N);
    vec3 c=studio(R,p)*.82+vec3(base);
    c*=.77+.22*N.y;
    float rim=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
    gl_FragColor=vec4(c*tint+vec3(rim*.35),1.);
    #include <colorspace_fragment>
   }`})),i=[e,...Array.from({length:4},()=>new bo)];function c(p,R,E,G=0,I=0,S=0){const g=new Ft(R,t[E]);return g.position.set(G,I,S),i[p].add(g),g}const s=(p,R,E,G,I,S,g,b,D=.065)=>c(p,new Kn(R,E,G,4,D),I,S,g,b);function d(p,R,E,G=.12,I=0,S=.035){const g=new Ga(R.map(([b,D])=>new ht(b,D)));return g.closePath(),c(p,new Ha(g,{depth:G,bevelEnabled:!0,bevelThickness:S,bevelSize:S,bevelSegments:5}),E,0,0,I)}for(let p=0;p<3;p++){const R=.52+p*.42;s(1,.51,R,.51,1,(p-1)*.65,R/2-1.09,0)}d(1,[[-1.21,.04],[-.48,.76],[.04,.42],[.55,.93],[.27,1.15],[1.12,1.18],[1.05,.34],[.79,.65],[.05,-.05],[-.45,.31],[-1.04,-.19]],0,.19,.09),s(2,1.91,1.91,.54,0,0,0,0,.19),s(2,1.6,1.6,.24,1,0,0,.3,.14);for(let p=-2;p<=2;p++)for(let R of[-1,1])s(2,.17,.4,.21,0,p*.34,1.04*R,0),s(2,.4,.17,.21,0,1.04*R,p*.34,0);d(2,[[0,.57],[.14,.15],[.56,0],[.14,-.15],[0,-.57],[-.14,-.15],[-.56,0],[-.14,.15]],0,.1,.43),s(3,2.38,1.88,.35,0,-.1,.12,0,.16),s(3,2.12,1.3,.16,2,-.1,-.03,.15);for(let p=0;p<3;p++)c(3,new Co(.066,18,14),p?2:1,-.98+.21*p,.81,.2);return d(3,[[-.36,.42],[.89,-.06],[.44,-.28],[1,-.93],[.68,-1.16],[.09,-.51],[-.11,-.94]],1,.18,.27),d(4,[[1.24,.99],[-1.27,.13],[-.38,-.24]],0,.15,.14),d(4,[[1.22,.96],[-.38,-.23],[-.19,-1.03]],1,.12,0),d(4,[[1.24,.96],[-.18,-.46],[.82,-1.03]],0,.17,.15),i.forEach((p,R)=>p.visible=!R),{models:i,dispose(){for(const p of i.slice(1))p.children.forEach(R=>R.geometry.dispose());t.forEach(p=>p.dispose())}}}function Rd(e){const n=e.querySelector("canvas"),t=n.getContext("webgl2",{alpha:!0,antialias:!0});if(!t)throw Error("static mode");const i=new xd({canvas:n,context:t,alpha:!0,antialias:!0});i.setPixelRatio(Math.min(window.devicePixelRatio,1.65));const c=new Po,s=new Sn(29,1,.05,30);s.position.z=6.9;const d=new Ga;for(let H=0;H<6;H++){const O=Math.PI/3*H;for(const[ne,K]of[[-.31,1.34],[.31,1.34],[.31,.537]]){const Q=ne*Math.cos(O)+K*Math.sin(O),ee=K*Math.cos(O)-ne*Math.sin(O);!H&&ne<0?d.moveTo(Q,ee):d.lineTo(Q,ee)}}d.closePath();const p=new Ha(d,{depth:.49,bevelSegments:5,bevelSize:.062,bevelThickness:.062,curveSegments:8});p.center();const R={toWorld:{value:new Ie},toLocal:{value:new Ie}},E=new Vt({vertexShader:Ja,fragmentShader:ja,uniforms:R}),G=new Ft(p,E),I=Td(G,R);c.add(...I.models);const S=matchMedia("(prefers-reduced-motion: reduce)");let g=0,b=1,D=.21,f=-.33,l=-.19,_=0,U=0,M=0,C=0,x=!0,o=0;function h(H){if(C=0,!x||Z)return;const O=S.matches||document.documentElement.classList.contains("still"),ne=O?1:1-Math.exp(-Math.min(H-o||16,40)/134);o=H;const K=.225+U,Q=-.4+_+M*.045,ee=-.19+M*.086;D+=(K-D)*ne,f+=(Q-f)*ne,l+=(ee-l)*ne;const Te=O?1:1-Math.pow(1-ne,2.6);g!==M?(b+=(.8-b)*Te,(b<.835||O)&&(I.models[g].visible=!1,g=M,I.models[g].visible=!0,b=O?1:.82,O||(f-=.45))):b+=(1-b)*Te;const Le=I.models[g];Le.scale.setScalar(b),Le.rotation.set(D,f,l),Le.updateMatrix(),R.toWorld.value.setFromMatrix4(Le.matrix).multiplyScalar(1/b),R.toLocal.value.copy(R.toWorld.value).transpose(),i.render(c,s),(g!==M||Math.abs(1-b)>.001||Math.abs(D-K)+Math.abs(f-Q)+Math.abs(l-ee)>5e-4)&&Y()}function Y(){!C&&x&&(C=requestAnimationFrame(h))}function N(H){if(document.documentElement.classList.contains("still")||H.pointerType!=="mouse"||S.matches)return;const O=e.getBoundingClientRect();_=((H.clientX-O.left)/O.width-.5)*.8,U=((H.clientY-O.top)/O.height-.5)*.65,Y()}function y(){_=U=0,Y()}const q=new ResizeObserver(()=>{const H=Math.min(560,Math.max(1,e.clientWidth));i.setSize(H,H,!1),Y()});q.observe(e),S.addEventListener("change",y),window.addEventListener("motion-mode",y),e.addEventListener("pointermove",N),e.addEventListener("pointerleave",y);let Z=!1;function A(H){H.preventDefault(),Z=!0,e.dataset.ready="false"}function $(){Z=!1,e.dataset.ready="true",Y()}return n.addEventListener("webglcontextrestored",$),n.addEventListener("webglcontextlost",A),{aim(H){M=H,Y()},visible(H){x=H,Y()},destroy(){cancelAnimationFrame(C),q.disconnect(),S.removeEventListener("change",y),window.removeEventListener("motion-mode",y),e.removeEventListener("pointermove",N),e.removeEventListener("pointerleave",y),n.removeEventListener("webglcontextlost",A),n.removeEventListener("webglcontextrestored",$),I.dispose(),p.dispose(),E.dispose(),i.dispose()}}}export{Rd as install};
