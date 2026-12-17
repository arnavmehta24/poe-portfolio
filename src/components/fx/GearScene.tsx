import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function Gear() {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.z += delta * 0.45;
    group.current.rotation.x = 0.6;
  });

  const teeth = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);

  return (
    <group ref={group}>
      <mesh>
        <torusGeometry args={[1.15, 0.22, 16, 48]} />
        <meshStandardMaterial color="#ce1241" emissive="#6e0c24" metalness={0.15} roughness={0.45} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.32, 0.32, 0.35, 24]} />
        <meshStandardMaterial color="#f4f4f5" emissive="#222" metalness={0.1} roughness={0.35} />
      </mesh>
      {teeth.map((angle) => (
        <mesh key={angle} position={[Math.cos(angle) * 1.38, Math.sin(angle) * 1.38, 0]} rotation={[0, 0, angle]}>
          <boxGeometry args={[0.28, 0.34, 0.28]} />
          <meshStandardMaterial color="#ce1241" emissive="#6e0c24" metalness={0.1} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export function GearScene() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 40 }} gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 2, 4]} intensity={2.4} />
      <Gear />
    </Canvas>
  );
}
