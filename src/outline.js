import * as T from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'

const hulls = new WeakMap()
export function outlineGeometry(parts) {
  if (!hulls.has(parts)) {
    // Weld UV seams only on the hull. Keep the original textures and shading intact.
    const merged = mergeGeometries(parts.filter((p) => !p.material.name.includes('Eye')).map((p) => p.g))
    merged.deleteAttribute('uv')
    merged.deleteAttribute('normal')
    const hull = mergeVertices(merged)
    hull.computeVertexNormals()
    hulls.set(parts, hull)
  }
  return hulls.get(parts)
}

const colors = [0, 0xf037ff, 0xff354c, 0xffed42]
export function outlineMaterial() {
  return new T.ShaderMaterial({
    side: T.BackSide,
    depthTest: true,
    depthWrite: false,
    uniforms: { ink: { value: new T.Color() }, pixel: { value: new T.Vector2() } },
    vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      uniform vec2 pixel;
      void main() {
        vec3 objectNormal = normal;
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        vec3 transformed = position;
        #include <skinning_vertex>
        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
        vec3 n = normalMatrix * objectNormal;
        float distanceToEye = max(-mv.z, 0.035);
        vec2 dir = n.xy + mv.xy * n.z / distanceToEye;
        dir *= inversesqrt(max(dot(dir, dir), 0.001));
        float width = mix(2.1, 1.3, smoothstep(2.0, 13.0, distanceToEye));
        // Move away along the view ray so the face and clothing hide interior edges.
        float bias = mix(0.012, 0.14, smoothstep(0.03, 0.55, position.y));
        mv.xyz *= 1.0 + bias / distanceToEye;
        gl_Position = projectionMatrix * mv;
        gl_Position.xy += dir * pixel * width * gl_Position.w;
      }`,
    fragmentShader: `
      uniform vec3 ink;
      void main() {
        gl_FragColor = vec4(ink, 1.0);
        #include <colorspace_fragment>
      }`,
  })
}

export function updateOutlines(material, rivals, style, width, height) {
  const color = colors[style]
  material.uniforms.pixel.value.set(2 / width, 2 / height)
  material.uniforms.ink.value.setHex(color || 0)
  for (const b of rivals) b.m.outline.visible = !!color && b.hp > 0
}
