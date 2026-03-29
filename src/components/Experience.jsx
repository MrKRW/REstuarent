import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll, MeshTransmissionMaterial, Float, Environment, Stars, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

export default function Experience() {
  const scroll = useScroll()
  const group = useRef()
  const noodleRef = useRef()
  const dumplingRef = useRef()
  const chopsticksRef = useRef()

  useFrame((state, delta) => {
    const offset = scroll.offset // 0 to 1

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, offset * Math.PI * 2, 0.05)
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, offset * 5, 0.05)
    }

    if (noodleRef.current) {
      noodleRef.current.rotation.x += delta * 0.2
      noodleRef.current.rotation.y += delta * 0.3
    }
    
    if (dumplingRef.current) {
      dumplingRef.current.rotation.z += delta * 0.2
    }
    
    if (chopsticksRef.current) {
      chopsticksRef.current.rotation.y += delta * 0.5
    }
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#d4af37" />
      <pointLight position={[-5, 5, 5]} intensity={3} color="#ff3333" />
      
      <Environment preset="city" />
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      <group ref={group}>
        
        {/* Floating Abstract "Noodle" Ring */}
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <group ref={noodleRef} position={[3, 0, -2]}>
            <mesh>
              <torusKnotGeometry args={[1.5, 0.4, 128, 32]} />
              <MeshTransmissionMaterial 
                backside
                color="#ff3333"
                transmission={0.9}
                thickness={0.5}
                roughness={0.1}
                ior={1.5}
                chromaticAberration={0.06}
              />
            </mesh>
            <Sparkles count={50} scale={5} size={2} speed={0.4} opacity={0.5} color="#d4af37" />
          </group>
        </Float>

        {/* Floating "Dumpling" (Deformed Sphere) */}
        <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
          <group ref={dumplingRef} position={[-2, -3, -1]}>
            <mesh>
              <sphereGeometry args={[1.2, 64, 64]} />
              <MeshTransmissionMaterial 
                color="#f5f5f5"
                transmission={0.8}
                thickness={1}
                roughness={0.3}
                ior={1.2}
              />
            </mesh>
            <Sparkles count={30} scale={3} size={1.5} speed={0.2} opacity={0.6} color="#ffffff" />
          </group>
        </Float>

        {/* Abstract Floating Chopsticks */}
        <Float speed={3} rotationIntensity={0.5} floatIntensity={2}>
          <group ref={chopsticksRef} position={[2, -7, 1]}>
            <mesh position={[-0.2, 0, 0]} rotation={[0, 0, 0.2]}>
              <cylinderGeometry args={[0.05, 0.05, 4, 32]} />
              <meshStandardMaterial color="#8B0000" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0.2, 0, 0]} rotation={[0, 0, -0.1]}>
              <cylinderGeometry args={[0.05, 0.05, 4, 32]} />
              <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.1} />
            </mesh>
          </group>
        </Float>

        {/* Glowing Orbs / laterns in background */}
        <Float speed={1} rotationIntensity={0.1} floatIntensity={1.5}>
          <mesh position={[-4, -12, -3]}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color="#ff2a2a" emissive="#ff2a2a" emissiveIntensity={2} />
          </mesh>
        </Float>
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={1}>
          <mesh position={[4, -15, -4]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2} />
          </mesh>
        </Float>
      </group>
    </>
  )
}
