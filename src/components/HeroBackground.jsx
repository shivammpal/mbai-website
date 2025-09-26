import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Grid } from '@react-three/drei';

// Floating Sphere component with subtle floating animation
const FloatingSphere = ({ position }) => {
  const ref = useRef();

  useFrame((state, delta) => {
    ref.current.position.y += Math.sin(state.clock.elapsedTime + position.x) * 0.01;
  });

  return (
    <Sphere ref={ref} args={[0.5, 16, 16]} position={position}>
      <meshStandardMaterial color="#4a7c59" emissive="#4a7c59" emissiveIntensity={0.3} roughness={0.5} metalness={0.5} />
    </Sphere>
  );
};

const HeroBackground = () => {
  const spherePositions = useMemo(() => {
    return Array.from({ length: 10 }, () => 
      [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 15 - 5
      ]
    );
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} color="#d4a574" intensity={1.5} />
      <pointLight position={[-10, -10, 5]} color="#b5895b" intensity={1.5} />

      {/* Floating Spheres */}
      {spherePositions.map((pos, i) => (
        <FloatingSphere key={i} position={pos} />
      ))}

      {/* Glowing Grid */}
      <Grid
        position={[0, -10, 0]}
        args={[100, 100]}
        cellSize={2}
        cellThickness={1}
        cellColor={"#2d5a2a"}
        sectionSize={10}
        sectionThickness={1.5}
        sectionColor={"#d4a574"}
        fadeDistance={50}
        infiniteGrid
      />
    </Canvas>
  );
};

export default HeroBackground;