// Model lấy từ chính dữ liệu game, do tools/dump của ValEngine bóc ra (.glb) rồi
// tools/glb-to-riftline.mjs đổi thành JSON. Vật liệu dùng đúng công thức kFxModel
// trong src/engine/render/model_shader.h, tint/uses như Painter::draw trong model.cpp.
import * as T from 'three'

const dec = (s, Type) => new Type(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer)
const rows = (a) => new T.Matrix4().set(...a)

const VERT = /* glsl */ `
#include <common>
#include <skinning_pars_vertex>
varying vec3 vWorld;
varying vec3 vNormal;
varying vec2 vUv;
void main() {
  vUv = uv;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
  vNormal = normalize(mat3(modelMatrix) * objectNormal);
}
`

// model_shader.h, nguyên công thức.
const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tColor;
uniform sampler2D tNormal;
uniform sampler2D tMra;
uniform sampler2D tEmissive;
uniform vec4 tint;
uniform vec4 uses;
uniform vec3 eye;
uniform vec3 sun;
uniform vec4 light;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec2 vUv;
void main() {
  vec4 t = uses.x > 0.0 ? texture2D(tColor, vUv) : vec4(1.0);
  if (uses.w == 1.0 && t.a < 0.33) discard;
  vec3 n = normalize(vNormal), v = normalize(eye - vWorld);
  if (uses.y > 0.0) {
    vec2 q = texture2D(tNormal, vUv).xy * 2.0 - 1.0;
    vec3 dp1 = dFdx(vWorld), dp2 = dFdy(vWorld);
    vec2 d1 = dFdx(vUv), d2 = dFdy(vUv);
    vec3 a = cross(dp2, n), b = cross(n, dp1), T = a * d1.x + b * d2.x, B = a * d1.y + b * d2.y;
    float k = max(dot(T, T), dot(B, B));
    if (k > 1e-14) n = normalize(T * q.x / sqrt(k) + B * q.y / sqrt(k) + n * sqrt(clamp(1.0 - dot(q, q), 0.0, 1.0)));
  }
  vec3 m = uses.z > 0.0 ? texture2D(tMra, vUv).rgb : vec3(0.0, 0.55, 0.5);
  vec3 color = t.rgb * tint.rgb;
  vec3 aem = tint.a > 0.0 ? texture2D(tEmissive, vUv).rgb : vec3(1.0, 0.0, 0.0);
  vec3 H = normalize(sun + v);
  float a2 = pow(clamp(m.g, 0.15, 1.0), 4.0), nh = clamp(dot(n, H), 0.0, 1.0);
  float D = a2 / (3.14159 * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
  vec3 F0 = mix(vec3(uses.z > 1.0 ? 0.08 * m.b : 0.04), color, m.r);
  vec3 sky = mix(vec3(0.42, 0.36, 0.32), vec3(0.62, 0.68, 0.82), n.z * 0.5 + 0.5);
  vec3 solar = vec3(1.0, 0.72, 0.42) * clamp(dot(n, sun), 0.0, 1.0) * sun.w * light.x * 1.6;
  vec3 ref = reflect(-v, n);
  vec3 amb = mix(vec3(0.20, 0.17, 0.15), vec3(0.75, 0.85, 1.05), smoothstep(-0.35, 0.55, ref.z));
  float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 5.0) * (1.0 - m.g);
  vec3 c = color * (1.0 - m.r) * (sky * light.y * 1.1 * aem.r + solar)
    + F0 * min(D, 8.0) * 0.25 * solar
    + (F0 * 0.65 + (1.0 - F0) * fr * 0.25) * mix(sky, amb, 1.0 - m.g) * light.y * aem.r
    + t.rgb * aem.g * 2.0
    + (tint.a < 0.0 ? tint.rgb * 1.5 : vec3(0.0));
  gl_FragColor = vec4(c * 1.1, 1.0);
}
`

function textureOf(t) {
  if (!t || typeof document === 'undefined') return null
  const tex = new T.TextureLoader().load('data:image/webp;base64,' + t.data)
  tex.flipY = false
  tex.colorSpace = t.srgb ? T.SRGBColorSpace : T.NoColorSpace
  return tex
}

function materialOf(pack, textures, index) {
  const m = pack.materials[index]
  const tex = (i) => (i >= 0 && textures[i] ? textures[i] : null)
  const tint = new T.Vector4(m.tint[0], m.tint[1], m.tint[2], m.options & 64 ? -1 : (m.options & 32) && m.color2 >= 0 ? 1 : 0)
  const uses = new T.Vector4(m.color >= 0 ? 1 : 0, m.normal >= 0 ? 1 : 0, m.mra < 0 ? 0 : m.options & 32 ? 2 : 1, m.mode === 2 ? 1 : 0)
  return new T.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: T.DoubleSide,
    uniforms: {
      tColor: { value: tex(m.color) },
      tNormal: { value: tex(m.normal) },
      tMra: { value: tex(m.mra) },
      tEmissive: { value: tex(m.color2) },
      tint: { value: tint },
      uses: { value: uses },
      eye: { value: new T.Vector3() },
      sun: { value: new T.Vector4(0.3, 0.6, 0.8, 1.2) },
      light: { value: new T.Vector4(1, 1, 1, 1) },
    },
  })
}

// pack: JSON của tools/glb-to-riftline.mjs; name: 'body' | 'hands' | 'magazine'
export function engineModel(pack, name) {
  const data = pack.models[name]
  if (!data) return null
  const textures = Object.fromEntries(Object.entries(pack.textures).map(([i, t]) => [i, textureOf(t)]))
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(dec(data.p, Float32Array), 3))
  geo.setAttribute('normal', new T.BufferAttribute(dec(data.n, Float32Array), 3))
  geo.setAttribute('uv', new T.BufferAttribute(dec(data.uv, Float32Array), 2))
  geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(Array.from(dec(data.joints, Uint8Array)), 4))
  geo.setAttribute('skinWeight', new T.BufferAttribute(dec(data.weights, Float32Array), 4))
  geo.setIndex(new T.BufferAttribute(Uint32Array.from(dec(data.index, Uint32Array)), 1))
  const materials = pack.materials.map((_, i) => materialOf(pack, textures, i))
  for (const s of data.sections) geo.addGroup(s.start, s.total, s.material)
  const bones = data.bones.map((b) => {
    const bone = new T.Bone()
    bone.name = b.name
    return bone
  })
  data.bones.forEach((b, i) => {
    const [x, y, z, qx, qy, qz, qw, sx, sy, sz] = b.base
    bones[i].position.set(x, y, z)
    bones[i].quaternion.set(qx, qy, qz, qw)
    bones[i].scale.set(sx, sy, sz)
    if (b.parent >= 0) bones[b.parent].add(bones[i])
  })
  const mesh = new T.SkinnedMesh(geo, materials)
  mesh.frustumCulled = false
  mesh.add(...bones.filter((_, i) => data.bones[i].parent < 0))
  mesh.bind(new T.Skeleton(bones, data.bones.map((b) => rows(b.inverse))))
  return mesh
}
