import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// 3D Earth Globe Component (Positioned in the Bottom-Right Corner)
function EarthGlobe() {
  const earthRef = useRef();
  const cloudsRef = useRef();

  // Load high resolution Earth texture maps
  const [dayMap, specularMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    '/images/earth_daymap.jpg',
    '/images/earth_specular.jpg',
    '/images/earth_clouds.png',
  ]);

  // Atmosphere Shader Material for cyan glow along upper curvature
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.4);
          gl_FragColor = vec4(0.0, 0.8, 1.0, 1.0) * intensity;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
  }, []);

  // Frame Loop: Smooth Earth & Clouds rotation
  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.05; // Continuous gentle rotation
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group position={[3.8, -2.4, 0]} rotation={[0.3, -1.2, 0]}>
      {/* Earth Sphere - Positioned in the bottom-right corner */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[4.2, 64, 64]} />
        <meshPhongMaterial
          map={dayMap}
          specularMap={specularMap}
          specular={new THREE.Color('#38bdf8')}
          shininess={38}
          emissive={new THREE.Color('#022444')}
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Outer Clouds Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[4.26, 64, 64]} />
        <meshStandardMaterial
          map={cloudsMap}
          transparent={true}
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Atmospheric Glow Rim */}
      <mesh scale={[1.14, 1.14, 1.14]}>
        <sphereGeometry args={[4.2, 64, 64]} />
        <primitive object={atmosphereMaterial} attach="material" />
      </mesh>
    </group>
  );
}

// 3D Orbiting Satellite Component
function OrbitingSatellite() {
  const satelliteRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime() * 0.35;
    if (satelliteRef.current) {
      // Position satellite orbiting around Earth top-left horizon curve
      satelliteRef.current.position.x = 3.8 + Math.cos(time) * 4.8;
      satelliteRef.current.position.y = -2.4 + Math.sin(time) * 2.2 + 1.6;
      satelliteRef.current.position.z = Math.cos(time * 0.8) * 2.2;
      
      // Orient towards Earth center
      satelliteRef.current.lookAt(3.8, -2.4, 0);
    }
  });

  return (
    <group ref={satelliteRef} scale={[0.14, 0.14, 0.14]}>
      {/* Central Satellite Body */}
      <mesh>
        <boxGeometry args={[1.6, 1.6, 3.2]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.9} roughness={0.1} emissive="#0284c7" emissiveIntensity={0.3} />
      </mesh>

      {/* Solar Panel Wing Left */}
      <group position={[-3.8, 0, 0]}>
        <mesh>
          <boxGeometry args={[5.2, 0.08, 1.8]} />
          <meshStandardMaterial color="#0284c7" metalness={0.9} roughness={0.1} emissive="#0369a1" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Solar Panel Wing Right */}
      <group position={[3.8, 0, 0]}>
        <mesh>
          <boxGeometry args={[5.2, 0.08, 1.8]} />
          <meshStandardMaterial color="#0284c7" metalness={0.9} roughness={0.1} emissive="#0369a1" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Sensor Dish */}
      <mesh position={[0, -1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.2, 0.4, 0.6, 24]} />
        <meshStandardMaterial color="#ffffff" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
}

// Fallback sphere while loading textures
function LoadingSphere() {
  return (
    <mesh position={[3.8, -2.4, 0]}>
      <sphereGeometry args={[4.2, 32, 32]} />
      <meshBasicMaterial color="#0284c7" wireframe />
    </mesh>
  );
}

export default function Rotating3DEarth() {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      {/* Full Canvas with 3D Earth anchored in the bottom-right corner */}
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Ocean & Earth Lighting */}
        <ambientLight intensity={1.4} color="#e0f2fe" />
        
        {/* Primary Sun Light hitting front-left curve */}
        <directionalLight position={[-4, 4, 7]} intensity={3.5} color="#ffffff" />
        
        {/* Cyan Atmosphere Accent Lights */}
        <pointLight position={[-6, 5, 5]} intensity={2.5} color="#00f2ff" />
        <pointLight position={[5, 4, 3]} intensity={1.4} color="#38bdf8" />

        {/* 3D Elements wrapped in Suspense */}
        <Suspense fallback={<LoadingSphere />}>
          <EarthGlobe />
          <OrbitingSatellite />
        </Suspense>

        {/* Space stars background */}
        <Stars radius={100} depth={50} count={1200} factor={4} saturation={0} fade speed={1} />

        {/* Orbit Controls for subtle interaction */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.4}
          autoRotate={false}
          maxPolarAngle={Math.PI * 0.75}
          minPolarAngle={Math.PI * 0.25}
        />
      </Canvas>

      {/* Sun Horizon Lens Flare over upper Earth arc */}
      <div className="absolute top-[32%] right-[16%] w-[300px] h-[300px] bg-cyan-300/25 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[36%] right-[20%] w-[120px] h-[120px] bg-white/50 rounded-full blur-[45px] pointer-events-none" />
    </div>
  );
}
