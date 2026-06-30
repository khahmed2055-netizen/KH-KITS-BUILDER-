"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function FloatingShapes() {
  const group = useRef<THREE.Group>(null);

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 0), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#00b4ff"),
        emissive: new THREE.Color("#001a33"),
        roughness: 0.3,
        metalness: 0.8,
        wireframe: true,
      }),
    []
  );

  const shapes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 10,
        ] as [number, number, number],
        scale: Math.random() * 0.5 + 0.2,
        speed: (Math.random() - 0.5) * 0.005,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.getElapsedTime() * 0.03;
    group.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.05;
  });

  return (
    <group ref={group}>
      {shapes.map((shape, i) => (
        <mesh
          key={i}
          geometry={geometry}
          material={material}
          position={shape.position}
          scale={shape.scale}
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
        >
          <meshStandardMaterial
            color="#00b4ff"
            emissive="#001a33"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00e5ff" />
        <pointLight position={[-10, -10, -5]} intensity={0.6} color="#0077ff" />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
