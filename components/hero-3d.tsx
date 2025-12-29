"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Sphere, MeshDistortMaterial, Html } from "@react-three/drei"
import { motion } from "framer-motion"
import { useRef, useMemo } from "react"
import * as THREE from "three"

// Floating Insurance Icon Component with SVG Icons
function InsuranceIcon({ position, icon, label, color }: any) {
  const iconSvgs: any = {
    pet: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="2" />
        <circle cx="8" cy="6" r="1.5" />
        <circle cx="16" cy="6" r="1.5" />
        <circle cx="7" cy="11" r="1.5" />
        <circle cx="17" cy="11" r="1.5" />
        <path d="M12 14c-3 0-5 2-5 4v2h10v-2c0-2-2-4-5-4z" />
      </svg>
    ),
    auto: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 17h14v2H5z" />
        <path d="M3 11l2-6h14l2 6v6H3z" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M5 11h14" />
      </svg>
    ),
    home: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12l9-9 9 9" />
        <path d="M5 10v10h14V10" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
    health: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        <path d="M12 8v8M8 12h8" strokeWidth="1.5" />
      </svg>
    ),
    life: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L4 7v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V7l-8-5z" />
        <path d="M9 12l2 2 4-4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  }

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh position={position}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
        <Html distanceFactor={10} center>
          <div className="pointer-events-none select-none" style={{ color }}>
            {iconSvgs[icon]}
          </div>
        </Html>
      </mesh>
      {/* Outer glow ring */}
      <mesh position={position}>
        <torusGeometry args={[0.5, 0.02, 16, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
    </Float>
  )
}

// Holographic Globe Component
function HolographicGlobe() {
  const globeRef = useRef<THREE.Mesh>(null)

  // Create data stream particles using Points for performance
  const particlesPosition = useMemo(() => {
    const count = 1000
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      const radius = 2.5 + Math.random() * 0.5

      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
    }
    return positions
  }, [])

  return (
    <group>
      {/* Main Globe */}
      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
        <Sphere ref={globeRef} args={[2, 32, 32]}>
          <MeshDistortMaterial
            color="#3E63FF"
            attach="material"
            distort={0.3}
            speed={1.5}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.6}
            wireframe
          />
        </Sphere>
      </Float>

      {/* Inner Glow Sphere */}
      <Sphere args={[1.8, 24, 24]}>
        <meshBasicMaterial color="#6366F1" transparent opacity={0.1} />
      </Sphere>

      {/* Data Stream Particles - Optimized with Points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={1000}
            array={particlesPosition}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#00FFF0"
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Floating Insurance Icons - Positioned away from top */}
      <InsuranceIcon position={[-3.5, 0.5, 0]} icon="pet" label="Pet" color="#A78BFA" />
      <InsuranceIcon position={[3.5, 0, 0]} icon="auto" label="Auto" color="#60A5FA" />
      <InsuranceIcon position={[0, 1.5, 1]} icon="home" label="Home" color="#34D399" />
      <InsuranceIcon position={[-2.5, -2, 1]} icon="health" label="Health" color="#F87171" />
      <InsuranceIcon position={[3, -1.8, -1]} icon="life" label="Life" color="#FBBF24" />

      {/* Holographic UI Panels */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
        <mesh position={[-4, 0, 1]} rotation={[0, 0.3, 0]}>
          <planeGeometry args={[2, 1.5]} />
          <meshPhysicalMaterial
            color="#3E63FF"
            transparent
            opacity={0.15}
            roughness={0.1}
            metalness={0.9}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[4, -1, 0]} rotation={[0, -0.3, 0]}>
          <planeGeometry args={[1.8, 1.2]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            transparent
            opacity={0.15}
            roughness={0.1}
            metalness={0.9}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Ambient Light Effects */}
      <pointLight position={[0, 0, 0]} intensity={2} color="#3E63FF" />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00FFF0" />
      <pointLight position={[-5, -5, 5]} intensity={1} color="#8B5CF6" />
    </group>
  )
}

// Main Hero Component
export default function Hero3D() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#2A2D54] via-[#1a1d3a] to-[#0f1123]">
      {/* 3D Canvas - Constrained to right side on desktop */}
      <div className="absolute inset-0 lg:left-1/2">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.3} />
          <HolographicGlobe />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1123] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#2A2D54]/50 via-transparent to-transparent pointer-events-none" />

      {/* Content - Split Layout */}
      <div className="relative z-10 min-h-screen px-6 pt-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Side - Text Content */}
          <div className="text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-blue-400/30 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-sm font-medium text-cyan-300">AI-Powered Insurance Platform</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              <span className="text-white">The </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                Universal
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500">
                Insurance Standard
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl"
            >
              Unified insurance data schema with{" "}
              <span className="text-cyan-400 font-semibold">AI-powered field mapping</span>. Connect
              provider data, standardize formats, and extract insights in{" "}
              <span className="text-purple-400 font-semibold">minutes</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105">
                <span className="relative z-10">Start for Free</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <button className="px-8 py-4 border-2 border-blue-400/50 text-white rounded-full font-semibold text-lg backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-400 transition-all duration-300 hover:scale-105">
                View Documentation
              </button>
            </motion.div>

            {/* Stats Grid - Compact */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {[
                { label: "Providers", value: "500+" },
                { label: "Forms", value: "10K+" },
                { label: "Accuracy", value: "99.8%" },
              ].map((stat, i) => (
                <div key={i} className="text-left group cursor-pointer">
                  <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-1 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - 3D Globe (visible space) */}
          <div className="hidden lg:block" />
        </div>

        {/* Floating Particles Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
