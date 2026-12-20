import { Sculpture } from './Sculpture'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { Platform } from './Platform'
import { DeveloperCharacter } from './DeveloperCharacter'
import { HolographicBrain } from './HolographicBrain'
import { getGlowSprite } from '../utils/spriteTexture'
import { cn } from '../utils/cn'

/** Neon key/rim lighting rig for the hero scene. */
function Lights() {
  return (
    <>
      <ambientLight intensity={0.55} color="#43548c" />
      <pointLight position={[-4, 3.5, 3]} intensity={70} distance={22} color="#8b2cff" />
      <pointLight position={[4.5, 3, 3.5]} intensity={65} distance={22} color="#00d9ff" />
      <pointLight position={[0, 5, -4]} intensity={55} distance={24} color="#1677ff" />
      <spotLight
        position={[0, 6.5, 3]}
        angle={0.55}
        penumbra={1}
        intensity={110}
        distance={28}
        color="#dbe9ff"
      />
    </>
  )
}

/** Keeps the whole composition framed correctly at every aspect ratio. */
function CameraRig() {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return
    const aspect = size.width / Math.max(1, size.height)
    const distance = aspect < 0.85 ? 9.4 : aspect < 1.25 ? 7.8 : 6.5
    camera.position.set(0, 0.15, distance)
    camera.lookAt(0, 0.15, 0)
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])

  return null
}

/** Damped mouse-parallax wrapper — disabled for reduced-motion users. */
function ParallaxRig({ enabled, angle, children }: { enabled: boolean; angle: number; children: ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return
    if (!enabled) {
      group.rotation.set(0, angle, 0)
      return
    }
    const scroll = Math.min(window.scrollY / window.innerHeight, 1)
    const yaw = angle + state.pointer.x * 0.26 + scroll * 0.65
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, yaw, 5, delta)
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, -state.pointer.y * 0.13, 3, delta)
  })

  return <group ref={groupRef}>{children}</group>
}

/** Sparse drifting motes that give the scene depth. */
function SceneParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const reducedMotion = useReducedMotion() ?? false

  const positions = useMemo(() => {
    const count = 260
    const array = new Float32Array(count * 3)
    for (let index = 0; index < count; index++) {
      const radius = 2.8 + Math.random() * 3.6
      const theta = Math.random() * Math.PI * 2
      array[index * 3] = Math.cos(theta) * radius
      array[index * 3 + 1] = (Math.random() - 0.35) * 5.5
      array[index * 3 + 2] = Math.sin(theta) * radius * 0.7
    }
    return array
  }, [])

  useFrame((state, delta) => {
    const points = pointsRef.current
    if (!points || reducedMotion) return
    points.rotation.y += delta * 0.02
    points.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.18
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#7fe9ff"
        map={getGlowSprite()}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Two luminous strands with pulses travelling along their 3D paths. */
function SignalHelix({ reducedMotion }: { reducedMotion: boolean }) {
  const rig = useRef<THREE.Group>(null)
  const pulses = useRef<THREE.Mesh[]>([])
  const paths = useMemo(() => [0, Math.PI].map(phase =>
    new THREE.CatmullRomCurve3(Array.from({ length: 121 }, (_, i) => {
      const t = i / 120
      const angle = t * Math.PI * 5 + phase
      return new THREE.Vector3(0.38 * Math.cos(angle), 6 * t - 3, 0.38 * Math.sin(angle))
    }))
  ), [])

  useFrame(({ clock }) => {
    if (!rig.current || reducedMotion) return
    rig.current.rotation.y = clock.elapsedTime * 0.42
    pulses.current.forEach((pulse, i) => {
      const t = (clock.elapsedTime * 0.14 + i * 0.5) % 1
      paths[i].getPoint(t, pulse.position)
      pulse.scale.setScalar(Math.sin(Math.PI * t))
    })
  })

  return (
    <group position={[0, 1.85, -1.65]} rotation={[0, 0, -1.05]}>
      <group ref={rig}>
        {paths.map((path, i) => (
          <group key={i}>
            <mesh>
              <tubeGeometry args={[path, 144, 0.012, 6, false]} />
              <meshBasicMaterial color={i ? '#ab70ff' : '#38e6ff'} transparent opacity={0.55} depthWrite={false} />
            </mesh>
            <mesh ref={node => { if (node) pulses.current[i] = node }} position={path.getPoint(0.35 + i * 0.3)}>
              <sphereGeometry args={[0.065, 12, 8]} />
              <meshBasicMaterial color="#e7fcff" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

function SceneContent({ reducedMotion, angle }: { reducedMotion: boolean; angle: number }) {
  return (
    <ParallaxRig enabled={!reducedMotion} angle={angle}>
      <group position={[0, -1.5, 0]}>
        <SignalHelix reducedMotion={reducedMotion} />
        <Platform />
        <DeveloperCharacter position={[-0.55, 0, 0.3]} />
        <HolographicBrain position={[0.95, 2.5, -0.2]} scale={0.68} />
        <SceneParticles />
      </group>
    </ParallaxRig>
  )
}

/**
 * Hero 3D scene: interactive platform, VR developer, holographic brain,
 * orbital rings, particles and pointer parallax.
 *
 * Lazy-loaded by the parent with React.lazy, pauses when scrolled out of view,
 * and shows a loading indicator until the WebGL context is ready.
 */
export function DeveloperScene({ developer, angle }: { developer: boolean; angle: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting))
      },
      { threshold: 0.05 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        className="!absolute inset-0"
        dpr={[1, 1.8]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0.15, 6.5], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => setReady(true)}
      >
        <CameraRig />
        {developer ? (
          <>
            <Lights />
            <SceneContent reducedMotion={reducedMotion} angle={angle} />
          </>
        ) : (
          <ParallaxRig enabled={!reducedMotion} angle={angle}>
            <Sculpture reducedMotion={reducedMotion} />
          </ParallaxRig>
        )}
      </Canvas>

      {/* Loading indicator — fades out once the scene is live */}
      <div
        className={cn(
          'absolute inset-0 grid place-items-center transition-opacity duration-700',
          ready ? 'pointer-events-none opacity-0' : 'opacity-100',
        )}
        aria-hidden={ready}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan/25 border-t-cyan" />
          <p className="font-mono text-[0.65rem] tracking-[0.32em] text-cyan/80">
            INITIALISING 3D SCENE
          </p>
        </div>
      </div>
    </div>
  )
}
