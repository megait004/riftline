import * as T from 'three'

// Rigid, object-space finishes. The pattern travels with each independent
// part, including the cylinder, the magazine and the Operator bolt.
const atlas = new Map()
const designs = [
  // Ember — lacquer and gilt arrowhead inlays over black steel.
  `float u=p.z + .59*abs(p.y+.012);
   float fold=fract((u+.033)*4.65);
   float black=step(.67,fold);
   vec3 lacquer=mix(vec3(.42,.012,.054),vec3(1.,.157,.087),smoothstep(-.12,.06,p.y));
   base=mix(lacquer,ink,black);
   base=mix(base,ivory,interval(fold,.47,.62));
   metal=max(interval(fold,.40,.45),interval(fold,.635,.675));
   float edge=interval(p.y,.025,.031)+interval(p.y,-.049,-.046);
   metal=max(metal,edge);
   if(p.z<-.425||p.y<-.078||p.y>.048){
     base=ink;
     metal=max(interval(p.z,-.584,-.578),interval(p.z,-.441,-.425));
     if(p.y<-.075&&p.z<.013){base=mix(base,lacquer,interval(fold,.14,.49));metal=interval(fold,.50,.54);}
   }
   if(p.z>.152)base=mix(ink,lacquer,interval(fold,.38,.91));
   glow=interval(fold,.055,.075)*(1.-step(.047,p.y))*step(-.067,p.y)*step(-.42,p.z);
   light=vec3(1.,.35,.09);`,
  // Solstice — pearl frame, dark blue enamel and a star on the grip.
  `float z=p.z, y=p.y;
   float flute=abs(sin(3.*atan(p.y,p.x)));
   vec3 enamel=vec3(.024,.19,.285);
   base=ivory;
   if(part>.5&&part<1.5){
     base=mix(enamel,vec3(.04,.63,.67),flute*.76);
     metal=max(step(.028,abs(z)),step(.945,flute));
     if(abs(z)>.036&&length(p.xy)<.032){base=ink;metal=0.;}
   }else if(part>1.5){base=enamel;metal=.96;}
   else {
     metal=max(interval(y,.009,.014),interval(y,-.067,-.058));
     if(z<-.12){
       float stripe=fract((z+0.006*sin(p.y*135.))*16.);
       metal=max(metal,max(interval(stripe,.25,.33),interval(stripe,.37,.41)));
       if(p.y<-.009)base=enamel;
       if(z<-.271){metal=1.;if(z<-.304){base=ink;metal=0.;}}
     }
     if(y<-.075&&z>.005){
       vec2 uv=vec2(z-.046+(y+.121)*.45,y+.121);
       float a=atan(uv.y,uv.x);
       float star=length(uv)-.009-.008*pow(abs(cos(a*4.)),5.);
       base=mix(enamel,vec3(.056,.63,.66),.45+.36*sin(uv.x*423.+sin(uv.y*196.)));
       metal=max(1.-smoothstep(.0,.001,star),step(.023,abs(uv.x)));
       glow=1.-smoothstep(.002,.006,length(uv));
     }
     if(p.y>.016)metal=1.;
   }
   light=vec3(.26,1.,.94);`,
  // Aurora — a layered violet/cyan interference pattern between dark bands.
  `float wave=sin(p.z*14.+p.y*29.+sin(p.x*64.+p.y*21.)*1.8);
   float s=fract(p.z*3.2+p.y*1.6+.08*wave);
   vec3 opal=mix(vec3(.28,.073,.71),vec3(.038,.94,.96),.5+.5*wave);
   base=mix(opal,ink,step(.67,s));
   base=mix(base,ivory,interval(s,.59,.66));
   metal=max(interval(s,.07,.09),interval(s,.68,.71));
   glow=interval(s,.49,.52);
   light=vec3(.35,.9,1.);
   if(abs(axisZ)>.92){base=ink;glow=0.;metal=0.;}`,
]
function surface(kind, part) {
  const key = kind * 10 + part
  if (atlas.has(key)) return atlas.get(key)
  const material = new T.ShaderMaterial({
    uniforms: { part: { value: part } },
    vertexShader: `varying vec3 p,n,eye; varying float axisZ;
      void main(){
        p=position;axisZ=normal.z;
        n=normalize(normalMatrix*normal);
        vec4 v=modelViewMatrix*vec4(p,1.);
        eye=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `varying vec3 p,n,eye; varying float axisZ;
      uniform float part;
      float interval(float x,float a,float b){return step(a,x)-step(b,x);}
      void main(){
        vec3 ivory=vec3(.97,.942,.847),ink=vec3(.048,.075,.13);
        float metal=0.,glow=0.;
        vec3 base=ink,light;
        ${designs[kind]}
        vec3 normal=normalize(n),viewDir=normalize(eye);
        vec3 R=reflect(-viewDir,normal);
        float studio=pow(max(0.,1.-abs(R.y-.41)*3.4),3.)+.65*pow(max(0.,1.-abs(R.x+.56)*5.),4.);
        float diffuse=.57+.31*normal.y+.14*normal.z-.13*normal.x;
        float rim=pow(max(0.,1.-abs(dot(viewDir,normal))),3.);
        vec3 brass=mix(vec3(.48,.22,.064),vec3(1.,.79,.324),clamp(.64+normal.y*.63,0.,1.));
        vec3 rgb=mix(base*diffuse,brass,metal)+(.19+.21*metal)*studio+.15*rim;
        gl_FragColor=vec4(mix(rgb,light,glow),1.);
      }`,
  })
  atlas.set(key, material)
  return material
}

export function finishSelector(kind, groups) {
  const surfaces = []
  const seen = new Set()
  groups.forEach((root, part) =>
    root.traverse((obj) => {
      if (!obj.isMesh || obj.isInstancedMesh || obj.material.isMeshBasicMaterial) return
      if (seen.has(obj)) surfaces.find((row) => row.obj === obj).finish = surface(kind, part)
      else {
        seen.add(obj)
        surfaces.push({ obj, original: obj.material, finish: surface(kind, part) })
      }
    }),
  )
  let active = false
  return (enabled) => {
    if (enabled === active) return
    active = enabled
    for (const entry of surfaces) entry.obj.material = enabled ? entry.finish : entry.original
  }
}

export const skinIndex = (n) => (n === 1 || n === 2 ? n : 0)
export const skinName = [
  ['Carbon', 'Gaia', 'Ember'],
  ['Old West', 'Arcane', 'Solstice'],
  ['Prime'],
  ['Carbon', 'Aurora'],
]
