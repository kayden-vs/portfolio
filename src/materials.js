import * as T from "three";
const vertex = `
attribute float exposure;
varying vec3 nView,pos,local;
varying vec2 tex;
varying float shade;
void main(){
   nView=normalMatrix*normal;
   vec4 p=modelViewMatrix*vec4(position,1.);
   pos=p.xyz;
   tex=uv;
   local=position;
   shade=exposure;
   gl_Position=projectionMatrix*p;
}`;
const fragment = `
varying vec3 nView,pos,local;
varying vec2 tex;
varying float shade;
uniform vec3 tint;
uniform float shine;
uniform sampler2D art;
float power(float x,float n){return pow(max(x,0.),n);}
float noise(vec3 p){
 p=fract(p*vec3(.1031,.103,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
void main(){
 vec3 v=normalize(-pos), n=normalize(nView);
 vec3 r=reflect(-v,n);
 float grain=noise(floor(local*263.))-.5;
 vec3 k=normalize(vec3(-.55,.82,.57));
 vec3 edge=normalize(vec3(.78,.45,-.63));
 vec3 blue=normalize(vec3(-.83,.33,-.48));
 float light=dot(n,k);
 float nl=max(light,0.);
 float f=1.-max(0.,dot(v,n));
 float ao=smoothstep(-.05,1.2,shade);
 vec3 base=tint;
 #ifdef PRINT
   vec4 img=texture2D(art,tex);
   if(img.a<.4)discard;
   base=img.rgb;
 #endif
 #ifdef FACE
   vec2 p=vec2(abs(local.x),local.y);
   float blush=exp(-dot(pow(abs(p-vec2(.64,-.35)),vec2(2.)),vec2(11.,38.)));
   base=mix(base,vec3(.96,.29,.19),.38*blush);
   float beard=.036*grain-.914+.18*p.x+.8*pow(p.x,4.);
   float beardMask=1.-smoothstep(beard-.07,beard+.12,p.y);
   base=mix(base,vec3(.09,.062,.075)+grain*.088,.96*beardMask);
   float goatee=(1.-smoothstep(.09,.15,p.x+grain*.04))*smoothstep(-.92,-.85,p.y)*(1.-smoothstep(-.84,-.78,p.y));
   base=mix(base,vec3(.19,.115,.068),goatee*.7);
 #endif
 vec3 soft=vec3(.295,.25,.28)+vec3(.81,.85,.84)*smoothstep(-.86,1.,light);
 vec3 bounce=vec3(.176,.15,.135)*power(dot(n,normalize(vec3(.38,-.97,.15))),2.);
 float edgeWhite=power(dot(n,edge),4.);
 float edgeBlue=power(dot(n,blue),4.);
 vec3 rim=vec3(1.,.86,.69)*edgeWhite+vec3(.72,.8,1.)*edgeBlue;
 vec3 color=base*(soft+bounce);
 float highlight=power(dot(r,k),13.)*.33+power(dot(r,k),55.)*.42;
 float strip=smoothstep(.82,.94,dot(r,normalize(vec3(-.65,.81,.06))));
 vec3 spec=(vec3(highlight)+vec3(.8,.89,1.)*strip*.53+rim*.63)*shine;
 #if defined(FACE)||defined(SKIN)
   color+=base*vec3(.069,.012,.0)*(1.-nl);
   color+=vec3(1.,.46,.11)*power(f,2.)*.17;
   color*=mix(vec3(.49,.218,.135),vec3(1.),ao);
   color+=vec3(1.,.7,.58)*(power(dot(r,k),6.)*.104+highlight*.13)*ao;
   color+=rim*vec3(.85,.46,.29)*shade;
 #else
   color*=.2+.8*ao;
   color+=rim*.4*shade;
   color+=spec*ao;
 #endif
 #ifdef HAIR
   color+=vec3(.68,.68,.76)*(.14*power(dot(r,k),3.)+.14*power(dot(r,k),47.))*ao;
   color+=rim*.48*ao+vec3(.26,.28,.34)*power(f,4.)*ao;
 #endif
 #ifdef FABRIC
   color+=vec3(.53,.53,.62)*(.44*power(f,2.)+.054*nl)*ao;
   color+=.067*grain*(.24+.76*ao);
 #endif
 #ifdef METAL
   float m=r.y+.18*r.x;
   float bank=smoothstep(-.12,.01,m)-smoothstep(.02,.42,m);
   float val=.48+.42*smoothstep(-.72,-.1,m)+.47*smoothstep(.12,.64,m)-.68*bank;
   val+=.24*sin(3.*r.x+2.*r.z)+.23*smoothstep(.90,.96,abs(r.x));
   vec3 env=mix(vec3(.85,.75,.66),vec3(.72,.84,1.),smoothstep(.0,.5,m));
   color=mix(color,base*val*env*(.12+.89*ao)+spec*.46,.88);
 #endif
 #ifdef DISPLAY
  color=base+vec3(.17,.16,.16)*power(max(0.,r.y),3.);
 #endif
 #ifdef LED
   color=base;
 #endif
 gl_FragColor=vec4(color+grain*.028,1.);
}`;
export function finish(hex, shine = 0.25, mode = "", map = null) {
  const m = new T.ShaderMaterial({
    defines: mode ? { [mode]: 1 } : {},
    uniforms: {
      tint: { value: new T.Color(hex).convertLinearToSRGB() },
      shine: { value: shine },
      art: { value: map },
    },
    vertexShader: vertex,
    fragmentShader: fragment,
  });
  m.defaultAttributeValues = { ...m.defaultAttributeValues, exposure: [1] };
  return m;
}
export const white = finish(0xfff8ed, 0.54),
  ivory = finish(0xf4ede4, 0.29),
  navy = finish(0x202025, 0.38),
  blue = finish(0x154aff, 0.56),
  rubber = finish(0x17151a, 0.19),
  orange = finish(0xff3814, 0.57),
  gold = finish(0xffab30, 0.9, "METAL"),
  steel = finish(0x777578, 0.75, "METAL"),
  silver = finish(0xe7e5e3, 1, "METAL"),
  light = finish(0xfffbdc, 0, "LED");
