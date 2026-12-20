import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

// Reflect a procedural studio environment so the metal needs no external HDR file.
const vertexShader = `
  varying vec3 vNormal;
  varying vec3 vEye;
  void main() {
    vec4 pos = modelViewMatrix * vec4(position, 1.);
    vNormal = normalMatrix * normal;
    vEye = -pos.xyz;
    gl_Position = projectionMatrix * pos;
  }
`
const fragmentShader = `
  varying vec3 vNormal;
  varying vec3 vEye;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(vEye);
    vec3 r = reflect(-eye, n);
    float rim = pow(1. - max(dot(n,eye),0.), 2.);
    float band = r.y + 0.38 * sin(3. * r.x + r.z);
    vec3 tint = mix(vec3(.15,.055,.46), vec3(.44,.77,1.), .5 + .5*r.x);
    vec3 col = vec3(.009,.006,.022) + tint * (.09 + .82 * smoothstep(-.42,.36,band));
    col *= .16 + .84 * smoothstep(-.5,.8,r.z);
    col += vec3(.91,.85,1.) * exp(-25. * abs(band-.48));
    col += vec3(.58,.36,1.) * exp(-9. * abs(band+.54));
    col += vec3(.96,.88,1.) * pow(abs(r.x),18.);
    col += rim * vec3(.63,.51,1.);
    gl_FragColor = vec4(col,1.);
    #include <colorspace_fragment>
  }
`

export function Sculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const mesh = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (mesh.current && !reducedMotion) mesh.current.rotation.z += Math.min(delta, 0.05) * 0.11
  })

  return (
    <mesh ref={mesh} rotation={[0.32, -0.22, 0.45]}>
      <torusKnotGeometry args={[1.19, 0.46, 384, 64, 2, 3]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  )
}
