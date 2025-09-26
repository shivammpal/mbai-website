import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image, Text } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

// Image URLs from Pexels (free stock photos)
const imageUrls = [
  'https://images.pexels.com/photos/1591060/pexels-photo-1591060.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/355947/pexels-photo-355947.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/2079244/pexels-photo-2079244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/998641/pexels-photo-998641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/1142950/pexels-photo-1142950.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
];

function ProjectImage({ url, ...props }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    // Animate scale on hover
    easing.damp3(ref.current.scale, hovered ? 1.15 : 1, 0.2, delta);
  });

  return (
    <Image
      ref={ref}
      url={url}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      {...props}
    />
  );
}

function Gallery() {
  const groupRef = useRef();
  const targetRotation = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const previousMouseX = useRef(0);

  const radius = 3; // Radius of the carousel circle
  const angleStep = (2 * Math.PI) / imageUrls.length;

  const handlePointerDown = (e) => {
    setIsDragging(true);
    previousMouseX.current = e.clientX;
    e.target.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.target.releasePointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousMouseX.current;
    targetRotation.current += deltaX * 0.01; // Adjust sensitivity
    previousMouseX.current = e.clientX;
  };

  useFrame((state, delta) => {
    // Smoothly interpolate the group's rotation to the target rotation
    easing.damp(groupRef.current.rotation, 'y', targetRotation.current, 0.25, delta);
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerUp} // Also stop dragging if mouse leaves canvas
    >
      {imageUrls.map((url, i) => {
        const angle = angleStep * i;
        const x = radius * Math.sin(angle);
        const z = radius * Math.cos(angle);
        return (
          <ProjectImage
            key={i}
            url={url}
            position={[x, 0, z]}
            rotation-y={-angle}
            scale={[1.5, 1.5, 1.5]}
          />
        );
      })}
    </group>
  );
}

const PortfolioGallery = () => {
  return (
    // Adjust the height to be responsive
    <div className="relative w-full h-[450px] md:h-[600px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={1.5} />
        <Gallery />
      </Canvas>
    </div>
  );
};

export default PortfolioGallery;