import { Float, Stars } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

const OrbitingCube = ({ position, color, scale = 1 }) => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.8;
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.12;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} metalness={0.4} roughness={0.2} />
      </mesh>
    </Float>
  );
};

const Hero3D = () => {
  const cubes = useMemo(
    () => [
      { position: [-2.2, 1.2, 0], color: '#8b5cf6', scale: 0.8 },
      { position: [2.3, 0.4, 0], color: '#22d3ee', scale: 0.9 },
      { position: [0.2, -1.4, 0], color: '#f43f5e', scale: 0.6 },
    ],
    []
  );

  return (
    <div className="relative h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/50 shadow-2xl shadow-violet-500/20 backdrop-blur-xl">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-3, 2, 2]} intensity={1.4} color="#8b5cf6" />
        <pointLight position={[3, -2, 2]} intensity={1.2} color="#22d3ee" />
        <Stars radius={80} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        {cubes.map((cube) => (
          <OrbitingCube key={`${cube.position[0]}-${cube.position[1]}`} {...cube} />
        ))}
        <mesh position={[0, 0, -1.2]}>
          <planeGeometry args={[8, 6]} />
          <meshBasicMaterial color="#060816" transparent opacity={0.35} />
        </mesh>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.16),_transparent_60%)]" />
    </div>
  );
};

export default Hero3D;
