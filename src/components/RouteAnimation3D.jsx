import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Trail, Float, Stars, Cloud } from '@react-three/drei'
import { useRef, useMemo, useState, useEffect } from 'react'
import * as THREE from 'three'

// ─── Vehicles ────────────────────────────────────────────────────────────────

function CarModel() {
  const wheelRef = [useRef(), useRef(), useRef(), useRef()]
  useFrame((_, delta) => {
    wheelRef.forEach(r => { if (r.current) r.current.rotation.x += delta * 8 })
  })
  return (
    <group scale={[0.45, 0.45, 0.45]}>
      {/* Body */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[2.6, 0.7, 1.3]} />
        <meshToonMaterial color="#E8A838" />
      </mesh>
      {/* Roof cabin */}
      <mesh position={[0.15, 0.85, 0]} castShadow>
        <boxGeometry args={[1.5, 0.55, 1.15]} />
        <meshToonMaterial color="#c8881e" />
      </mesh>
      {/* Windshield */}
      <mesh position={[0.72, 0.82, 0]}>
        <boxGeometry args={[0.08, 0.42, 1]} />
        <meshToonMaterial color="#88ccff" transparent opacity={0.8} />
      </mesh>
      {/* Rear window */}
      <mesh position={[-0.66, 0.82, 0]}>
        <boxGeometry args={[0.08, 0.42, 1]} />
        <meshToonMaterial color="#88ccff" transparent opacity={0.8} />
      </mesh>
      {/* Wheels */}
      {[[-0.85, -0.1, 0.72], [-0.85, -0.1, -0.72], [0.85, -0.1, 0.72], [0.85, -0.1, -0.72]].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh ref={wheelRef[i]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.38, 0.38, 0.22, 10]} />
            <meshToonMaterial color="#222" />
          </mesh>
          {/* Hubcap */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.25, 6]} />
            <meshToonMaterial color="#ccc" />
          </mesh>
        </group>
      ))}
      {/* Headlights */}
      <mesh position={[1.31, 0.35, 0.45]}>
        <boxGeometry args={[0.06, 0.18, 0.22]} />
        <meshToonMaterial color="#ffee88" emissive="#ffee88" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[1.31, 0.35, -0.45]}>
        <boxGeometry args={[0.06, 0.18, 0.22]} />
        <meshToonMaterial color="#ffee88" emissive="#ffee88" emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

function TrainModel() {
  const wheelRef = useRef()
  useFrame((_, delta) => {
    if (wheelRef.current) wheelRef.current.rotation.x += delta * 5
  })
  return (
    <group scale={[0.38, 0.38, 0.38]}>
      {/* Engine */}
      <mesh position={[1.8, 0.7, 0]} castShadow>
        <boxGeometry args={[2.2, 1.4, 1.5]} />
        <meshToonMaterial color="#2A9D8F" />
      </mesh>
      {/* Engine front nose */}
      <mesh position={[3.0, 0.55, 0]}>
        <boxGeometry args={[0.6, 1.1, 1.3]} />
        <meshToonMaterial color="#1d6f64" />
      </mesh>
      {/* Engine windows */}
      <mesh position={[2.65, 0.85, 0.66]}>
        <boxGeometry args={[0.8, 0.5, 0.06]} />
        <meshToonMaterial color="#aaddff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[2.65, 0.85, -0.66]}>
        <boxGeometry args={[0.8, 0.5, 0.06]} />
        <meshToonMaterial color="#aaddff" transparent opacity={0.9} />
      </mesh>
      {/* Car 1 */}
      <mesh position={[-0.4, 0.65, 0]} castShadow>
        <boxGeometry args={[2.8, 1.3, 1.4]} />
        <meshToonMaterial color="#3ab9aa" />
      </mesh>
      {/* Car 2 */}
      <mesh position={[-3.2, 0.65, 0]} castShadow>
        <boxGeometry args={[2.8, 1.3, 1.4]} />
        <meshToonMaterial color="#2A9D8F" />
      </mesh>
      {/* Windows car 1 */}
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
        <mesh key={i} position={[x, 0.85, 0.71]}>
          <boxGeometry args={[0.5, 0.45, 0.06]} />
          <meshToonMaterial color="#aaddff" transparent opacity={0.85} />
        </mesh>
      ))}
      {/* Wheels */}
      <group ref={wheelRef}>
        {[[1.8, -0.05, 0.8], [1.8, -0.05, -0.8], [-0.2, -0.05, 0.8], [-0.2, -0.05, -0.8],
          [-3.0, -0.05, 0.8], [-3.0, -0.05, -0.8]].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.2, 8]} />
            <meshToonMaterial color="#222" />
          </mesh>
        ))}
      </group>
      {/* Chimney/exhaust */}
      <mesh position={[1.4, 1.5, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 0.4, 6]} />
        <meshToonMaterial color="#111" />
      </mesh>
    </group>
  )
}

function PlaneModel() {
  const propRef = useRef()
  useFrame((_, delta) => {
    if (propRef.current) propRef.current.rotation.z += delta * 15
  })
  return (
    <group scale={[0.5, 0.5, 0.5]}>
      {/* Fuselage */}
      <mesh castShadow>
        <capsuleGeometry args={[0.45, 3.5, 6, 12]} />
        <meshToonMaterial color="#f0f0f0" />
      </mesh>
      {/* Main wings */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.15, 0.06, 4.5]} />
        <meshToonMaterial color="#e0e0e0" />
      </mesh>
      {/* Wing tips (angled up) */}
      <mesh position={[0, 0.12, 2.1]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.12, 0.06, 0.6]} />
        <meshToonMaterial color="#cccccc" />
      </mesh>
      <mesh position={[0, 0.12, -2.1]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.12, 0.06, 0.6]} />
        <meshToonMaterial color="#cccccc" />
      </mesh>
      {/* Tail fin vertical */}
      <mesh position={[-1.6, 0.4, 0]}>
        <boxGeometry args={[0.8, 0.9, 0.06]} />
        <meshToonMaterial color="#dddddd" />
      </mesh>
      {/* Tail fins horizontal */}
      <mesh position={[-1.5, 0.1, 0]}>
        <boxGeometry args={[0.4, 0.06, 1.8]} />
        <meshToonMaterial color="#e0e0e0" />
      </mesh>
      {/* Engine pods */}
      <mesh position={[0.15, -0.3, 1.2]}>
        <capsuleGeometry args={[0.22, 0.9, 4, 8]} />
        <meshToonMaterial color="#cccccc" />
      </mesh>
      <mesh position={[0.15, -0.3, -1.2]}>
        <capsuleGeometry args={[0.22, 0.9, 4, 8]} />
        <meshToonMaterial color="#cccccc" />
      </mesh>
      {/* Cockpit windows */}
      <mesh position={[1.8, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.35]} />
        <meshToonMaterial color="#88ccff" transparent opacity={0.8} />
      </mesh>
      {/* Propeller/engine glow */}
      <mesh ref={propRef} position={[1.95, 0, 0]}>
        <boxGeometry args={[0.05, 1.4, 0.06]} />
        <meshToonMaterial color="#aaaaaa" transparent opacity={0.6} />
      </mesh>
      {/* Accent stripe */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[3.5, 0.06, 0.06]} />
        <meshToonMaterial color="#E76F51" />
      </mesh>
    </group>
  )
}

// ─── Environment pieces ───────────────────────────────────────────────────────

function Tree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 5]} />
        <meshToonMaterial color="#8B5E3C" />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <coneGeometry args={[0.55, 1.0, 6]} />
        <meshToonMaterial color="#2d7a3a" />
      </mesh>
      <mesh position={[0, 1.65, 0]}>
        <coneGeometry args={[0.38, 0.8, 6]} />
        <meshToonMaterial color="#38924a" />
      </mesh>
    </group>
  )
}

function Mountain({ position, scale = 1, color = '#3d6b3e' }) {
  return (
    <mesh position={position}>
      <coneGeometry args={[scale * 2.5, scale * 4, 5]} />
      <meshToonMaterial color={color} />
    </mesh>
  )
}

function Building({ position, height = 2, color = '#666' }) {
  return (
    <mesh position={[position[0], height / 2, position[2]]}>
      <boxGeometry args={[0.8, height, 0.8]} />
      <meshToonMaterial color={color} />
    </mesh>
  )
}

function StationMarker({ position, label }) {
  return (
    <group position={position}>
      {/* Platform */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[2.5, 0.1, 1.2]} />
        <meshToonMaterial color="#d4a373" />
      </mesh>
      {/* Station building */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.2, 0.8, 0.8]} />
        <meshToonMaterial color="#c9b99a" />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 1.1, 0]}>
        <coneGeometry args={[0.85, 0.5, 4]} />
        <meshToonMaterial color="#E76F51" />
      </mesh>
      {/* Sign pole */}
      <mesh position={[0.9, 0.8, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 6]} />
        <meshToonMaterial color="#555" />
      </mesh>
      {/* Sign board */}
      <mesh position={[0.9, 1.5, 0]}>
        <boxGeometry args={[0.7, 0.3, 0.08]} />
        <meshToonMaterial color="#E8A838" />
      </mesh>
      {/* Pulse ring */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.6, 0.7, 16]} />
        <meshToonMaterial color="#E8A838" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

// ─── Mode scenes ─────────────────────────────────────────────────────────────

function RoadScene({ vehicleRef }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-18, 0.15, 3),
    new THREE.Vector3(-10, 0.15, -1),
    new THREE.Vector3(-4, 0.15, 2),
    new THREE.Vector3(0, 0.15, 0),
    new THREE.Vector3(5, 0.15, -2),
    new THREE.Vector3(12, 0.15, 1),
    new THREE.Vector3(18, 0.15, -1),
  ]), [])

  const roadPoints = curve.getPoints(80)
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current = (t.current + delta * 0.07) % 1
    const pos = curve.getPoint(t.current)
    const tangent = curve.getTangent(t.current)
    if (vehicleRef.current) {
      vehicleRef.current.position.lerp(pos, 0.08)
      const targetQ = new THREE.Quaternion()
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(), tangent, new THREE.Vector3(0, 1, 0))
      targetQ.setFromRotationMatrix(m)
      vehicleRef.current.quaternion.slerp(targetQ, 0.05)
    }
  })

  const treePositions = [
    [-12, 0, 3.5], [-8, 0, 3.5], [-4, 0, -4], [0, 0, 3.5], [5, 0, 3.5], [10, 0, -3.5],
    [-14, 0, -3.5], [-6, 0, 3.5], [2, 0, -4], [8, 0, 3.5], [14, 0, -4], [-10, 0, -4]
  ]

  return (
    <>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 20]} />
        <meshToonMaterial color="#5a9e5a" />
      </mesh>
      {/* Road surface */}
      {roadPoints.slice(0, -1).map((p, i) => {
        const next = roadPoints[i + 1]
        const dir = new THREE.Vector3().subVectors(next, p).normalize()
        const mid = new THREE.Vector3().addVectors(p, next).multiplyScalar(0.5)
        const len = p.distanceTo(next)
        const angle = Math.atan2(dir.z, dir.x)
        return (
          <mesh key={i} position={[mid.x, 0.01, mid.z]} rotation={[0, -angle, 0]}>
            <boxGeometry args={[len + 0.05, 0.02, 1.4]} />
            <meshToonMaterial color="#4a4a4a" />
          </mesh>
        )
      })}
      {/* Road center dashes */}
      {roadPoints.filter((_, i) => i % 6 === 0).map((p, i) => (
        <mesh key={i} position={[p.x, 0.03, p.z]}>
          <boxGeometry args={[0.4, 0.02, 0.1]} />
          <meshToonMaterial color="#fff" />
        </mesh>
      ))}
      {/* Trees */}
      {treePositions.map((pos, i) => <Tree key={i} position={pos} />)}
      {/* Mountains bg */}
      <Mountain position={[-16, 0, -8]} scale={1.2} color="#3d6b3e" />
      <Mountain position={[-8, 0, -9]} scale={0.9} color="#4a7a4a" />
      <Mountain position={[4, 0, -9]} scale={1.1} color="#3d6b3e" />
      <Mountain position={[14, 0, -8]} scale={1.3} color="#336633" />
      <Mountain position={[20, 0, -9]} scale={0.8} color="#4a7a4a" />
      <Mountain position={[-20, 0, -8]} scale={0.9} color="#4a7a4a" />
    </>
  )
}

function TrainScene({ vehicleRef }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-20, 0.15, 0),
    new THREE.Vector3(-12, 0.15, -0.5),
    new THREE.Vector3(-5, 0.15, 0),
    new THREE.Vector3(0, 0.15, 0.3),
    new THREE.Vector3(6, 0.15, 0),
    new THREE.Vector3(14, 0.15, -0.3),
    new THREE.Vector3(20, 0.15, 0),
  ]), [])

  const t = useRef(0)

  useFrame((_, delta) => {
    t.current = (t.current + delta * 0.055) % 1
    const pos = curve.getPoint(t.current)
    const tangent = curve.getTangent(t.current)
    if (vehicleRef.current) {
      vehicleRef.current.position.lerp(pos, 0.06)
      const targetQ = new THREE.Quaternion()
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(), tangent, new THREE.Vector3(0, 1, 0))
      targetQ.setFromRotationMatrix(m)
      vehicleRef.current.quaternion.slerp(targetQ, 0.04)
    }
  })

  // Railway track points
  const trackPoints = curve.getPoints(100)

  return (
    <>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 16]} />
        <meshToonMaterial color="#6aaa4a" />
      </mesh>
      {/* Mountains */}
      <Mountain position={[-18, 0, -6]} scale={1.8} color="#4a6b3e" />
      <Mountain position={[-10, 0, -7]} scale={2.2} color="#3d6040" />
      <Mountain position={[-2, 0, -8]} scale={1.5} color="#4a6b3e" />
      <Mountain position={[8, 0, -7]} scale={2.0} color="#336040" />
      <Mountain position={[16, 0, -6]} scale={1.6} color="#4a6b3e" />
      <Mountain position={[22, 0, -8]} scale={1.2} color="#3d6040" />
      {/* Snow caps */}
      <mesh position={[-10, 9, -7]}>
        <coneGeometry args={[0.7, 0.9, 5]} />
        <meshToonMaterial color="#f0f0f0" />
      </mesh>
      <mesh position={[8, 8.5, -7]}>
        <coneGeometry args={[0.6, 0.7, 5]} />
        <meshToonMaterial color="#f0f0f0" />
      </mesh>
      {/* Trees on hills */}
      {[[-15, 0, -3], [-13, 0, -3], [5, 0, -3], [7, 0, -3], [11, 0, -3], [13, 0, -3], [-5, 0, -3], [-3, 0, -3]].map((pos, i) => (
        <Tree key={i} position={pos} />
      ))}
      {/* Tracks: left rail, right rail, ties */}
      {trackPoints.slice(0, -1).map((p, i) => {
        const next = trackPoints[i + 1]
        const dir = new THREE.Vector3().subVectors(next, p).normalize()
        const perp = new THREE.Vector3(-dir.z, 0, dir.x).normalize()
        const mid = new THREE.Vector3().addVectors(p, next).multiplyScalar(0.5)
        const len = p.distanceTo(next)
        const angle = Math.atan2(dir.z, dir.x)
        return (
          <group key={i}>
            {/* Left rail */}
            <mesh position={[mid.x + perp.x * 0.42, 0.06, mid.z + perp.z * 0.42]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[len + 0.02, 0.08, 0.09]} />
              <meshToonMaterial color="#aaa" />
            </mesh>
            {/* Right rail */}
            <mesh position={[mid.x - perp.x * 0.42, 0.06, mid.z - perp.z * 0.42]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[len + 0.02, 0.08, 0.09]} />
              <meshToonMaterial color="#aaa" />
            </mesh>
            {/* Ties every 4th segment */}
            {i % 4 === 0 && (
              <mesh position={[mid.x, 0.02, mid.z]} rotation={[0, -angle, 0]}>
                <boxGeometry args={[0.18, 0.06, 1.2]} />
                <meshToonMaterial color="#8B5E3C" />
              </mesh>
            )}
          </group>
        )
      })}
      {/* Stations */}
      <StationMarker position={[-8, 0, 0]} />
      <StationMarker position={[8, 0, 0]} />
    </>
  )
}

function AirScene({ vehicleRef }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-20, -1.5, 2),
    new THREE.Vector3(-12, 1, -1),
    new THREE.Vector3(-4, 2.5, 1.5),
    new THREE.Vector3(0, 3, 0),
    new THREE.Vector3(6, 2, -1.5),
    new THREE.Vector3(14, 0.5, 0.5),
    new THREE.Vector3(20, -1, -1),
  ]), [])

  const t = useRef(0)

  useFrame((_, delta) => {
    t.current = (t.current + delta * 0.065) % 1
    const pos = curve.getPoint(t.current)
    const tangent = curve.getTangent(t.current)
    if (vehicleRef.current) {
      vehicleRef.current.position.lerp(pos, 0.07)
      const targetQ = new THREE.Quaternion()
      const up = new THREE.Vector3(0, 1, 0)
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(), tangent, up)
      targetQ.setFromRotationMatrix(m)
      vehicleRef.current.quaternion.slerp(targetQ, 0.04)
    }
  })

  return (
    <>
      {/* Clouds */}
      <Cloud position={[-8, 4, -4]} speed={0.2} opacity={0.6} color="#ffffff" />
      <Cloud position={[4, 6, 3]} speed={0.15} opacity={0.5} color="#ffffff" />
      <Cloud position={[12, 3, -5]} speed={0.18} opacity={0.55} color="#ffffff" />
      <Cloud position={[-14, 5, 2]} speed={0.12} opacity={0.5} color="#eef5ff" />
      <Cloud position={[0, 7, -3]} speed={0.1} opacity={0.45} color="#eef5ff" />
      {/* Ground far below */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -8, 0]}>
        <planeGeometry args={[80, 40, 8, 8]} />
        <meshToonMaterial color="#5a9e5a" wireframe />
      </mesh>
      {/* Water patches */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, -7.9, 5]}>
        <planeGeometry args={[8, 5]} />
        <meshToonMaterial color="#2a7fbf" transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10, -7.9, -4]}>
        <planeGeometry args={[6, 4]} />
        <meshToonMaterial color="#2a7fbf" transparent opacity={0.7} />
      </mesh>
      {/* Stars */}
      <Stars radius={40} depth={20} count={400} factor={2} fade speed={0.5} />
      {/* City dots on ground */}
      {[[-6, -7.8, 8], [8, -7.8, 6], [-12, -7.8, -4], [14, -7.8, -6]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.3, 6, 6]} />
          <meshToonMaterial color="#ffee88" emissive="#ffee88" emissiveIntensity={0.6} />
        </mesh>
      ))}
      {/* Flight path trail arc */}
      {Array.from({ length: 30 }, (_, i) => {
        const pt = curve.getPoint(i / 30)
        return (
          <mesh key={i} position={[pt.x, pt.y, pt.z]}>
            <sphereGeometry args={[0.04, 4, 4]} />
            <meshToonMaterial color="#E8A838" transparent opacity={0.4 * (i / 30)} />
          </mesh>
        )
      })}
    </>
  )
}

// ─── Camera controller ────────────────────────────────────────────────────────

function CameraController({ mode }) {
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const r = mode === 'air' ? 22 : 18
    const h = mode === 'air' ? 6 : 5
    state.camera.position.x = Math.sin(t * 0.06) * r
    state.camera.position.z = Math.cos(t * 0.06) * r * 0.6
    state.camera.position.y = h + Math.sin(t * 0.1) * 0.5
    state.camera.lookAt(0, mode === 'air' ? 1 : 0.5, 0)
  })
  return null
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function RouteAnimation3D({ mode = 'road' }) {
  const vehicleRef = useRef()

  const bgColor = mode === 'air'
    ? '#0a0e2a'
    : mode === 'train'
    ? '#c8e6fa'
    : '#b8e0f7'

  return (
    <div style={{ width: '100%', height: '100%', background: bgColor }}>
      <Canvas
        shadows
        camera={{ position: [0, 5, 18], fov: 55 }}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Lighting */}
        <ambientLight intensity={mode === 'air' ? 0.3 : 0.5} color={mode === 'air' ? '#334466' : '#ffffff'} />
        <directionalLight
          position={[10, 12, 8]}
          intensity={mode === 'air' ? 0.6 : 1.0}
          color={mode === 'air' ? '#aabbff' : '#fff8e0'}
          castShadow
        />
        <hemisphereLight
          skyColor={mode === 'air' ? '#0a0e2a' : '#87ceeb'}
          groundColor={mode === 'air' ? '#0a0e2a' : '#5a9e5a'}
          intensity={0.4}
        />

        {/* Auto-rotating camera */}
        <CameraController mode={mode} />

        {/* Scene content */}
        {mode === 'road' && <RoadScene vehicleRef={vehicleRef} />}
        {mode === 'train' && <TrainScene vehicleRef={vehicleRef} />}
        {mode === 'air' && <AirScene vehicleRef={vehicleRef} />}

        {/* Vehicle with trail */}
        <group ref={vehicleRef}>
          <Trail
            width={mode === 'air' ? 0.6 : 0.3}
            length={8}
            color={mode === 'air' ? '#88aaff' : mode === 'train' ? '#2A9D8F' : '#E8A838'}
            attenuation={(t) => t * t}
          >
            <mesh>
              <sphereGeometry args={[0.01]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
          </Trail>
          {mode === 'road' && <CarModel />}
          {mode === 'train' && <TrainModel />}
          {mode === 'air' && (
            <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
              <PlaneModel />
            </Float>
          )}
        </group>

        {/* Fog */}
        {mode !== 'air' && <fog attach="fog" args={[bgColor, 28, 55]} />}
      </Canvas>
    </div>
  )
}
