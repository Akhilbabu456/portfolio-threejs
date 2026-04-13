import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
// postprocessing removed due to compatibility issues
import * as THREE from 'three';

const HeroMesh = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const originalPositions = useRef<Float32Array | null>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const mesh = meshRef.current;
    const t = state.clock.elapsedTime;

    mesh.rotation.x = t * 0.12 + state.mouse.y * 0.6;
    mesh.rotation.y = t * 0.18 + state.mouse.x * 0.6;

    // Scroll-based scale/position
    const scrollRatio = Math.min(window.scrollY / (window.innerHeight * 0.8), 1);
    const s = 1 - scrollRatio * 0.7;
    mesh.scale.setScalar(s);
    mesh.position.x = scrollRatio * -3;
    mesh.position.y = scrollRatio * 2;

    // Vertex distortion
    const geo = mesh.geometry as THREE.IcosahedronGeometry;
    const positions = geo.attributes.position;
    if (!originalPositions.current) {
      originalPositions.current = new Float32Array(positions.array);
    }
    for (let i = 0; i < positions.count; i++) {
      const ox = originalPositions.current[i * 3];
      const oy = originalPositions.current[i * 3 + 1];
      const oz = originalPositions.current[i * 3 + 2];
      const noise = Math.sin(t * 0.8 + ox * 2) * 0.05 + Math.cos(t * 0.6 + oy * 2) * 0.05;
      positions.setXYZ(i, ox + ox * noise, oy + oy * noise, oz + oz * noise);
    }
    positions.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2.2, 3]} />
      <meshStandardMaterial
        color="#7B5CF0"
        wireframe
        emissive="#7B5CF0"
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
};

const InteractiveGrid = () => {
  const meshRef = useRef<THREE.Points>(null);
  const size = 30;
  const divisions = 40;
  
  const [positions, initialPositions] = useMemo(() => {
    const pos = [];
    for (let i = 0; i <= divisions; i++) {
      for (let j = 0; j <= divisions; j++) {
        pos.push((i / divisions - 0.5) * size, (j / divisions - 0.5) * size, 0);
      }
    }
    return [new Float32Array(pos), new Float32Array(pos)];
  }, [divisions, size]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const { mouse, clock } = state;
    const posAttr = meshRef.current.geometry.attributes.position;
    const time = clock.elapsedTime;

    for (let i = 0; i < posAttr.count; i++) {
      const x = initialPositions[i * 3];
      const y = initialPositions[i * 3 + 1];
      
      const mx = mouse.x * 10;
      const my = mouse.y * 10;
      
      const dx = x - mx;
      const dy = y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.max(0, 1.5 - dist / 4);
      
      const z = Math.sin(time + dist * 0.5) * 0.15 + force * 1.2;
      posAttr.setZ(i, z);
    }
    posAttr.needsUpdate = true;
    meshRef.current.rotation.x = -Math.PI / 2.2 + mouse.y * 0.05;
    meshRef.current.rotation.z = mouse.x * 0.05;
  });

  return (
    <points ref={meshRef} position={[0, -3, -4]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#7B5CF0" transparent opacity={0.25} />
    </points>
  );
};

const FloatingParticles = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 100 : 200;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 15;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 15;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00D4FF" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
};

const HeroScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#7B5CF0" />
        <pointLight position={[-10, -5, 5]} intensity={0.4} color="#00D4FF" />
        <InteractiveGrid />
        <HeroMesh />
        <FloatingParticles />
        {/* Bloom removed for compatibility */}
      </Canvas>
    </div>
  );
};

export default HeroScene;
