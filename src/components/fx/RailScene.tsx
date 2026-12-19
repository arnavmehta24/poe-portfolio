import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function RailModel() {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
  });

  const magnets = Array.from({ length: 10 }, (_, i) => -2.25 + i * 0.5);

  return (
    <group ref={group} rotation={[0.18, -0.55, 0]} position={[0, -0.15, 0]}>
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[5.4, 0.12, 1.5]} />
        <meshStandardMaterial color="#2a2a2e" metalness={0.35} roughness={0.55} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[5.1, 0.08, 0.72]} />
        <meshStandardMaterial color="#8d9198" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[5.05, 0.02, 0.08]} />
        <meshStandardMaterial color="#f4f1ea" roughness={0.8} />
      </mesh>
      {magnets.map((x) => (
        <group key={x}>
          <mesh position={[x, 0.02, 0.52]}>
            <boxGeometry args={[0.28, 0.16, 0.22]} />
            <meshStandardMaterial color="#ce1241" metalness={0.4} roughness={0.35} />
          </mesh>
          <mesh position={[x, 0.02, -0.52]}>
            <boxGeometry args={[0.28, 0.16, 0.22]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.45} roughness={0.35} />
          </mesh>
        </group>
      ))}
      <mesh position={[-1.7, 0.16, 0]}>
        <boxGeometry args={[0.7, 0.28, 0.42]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.2} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function RailScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.35, 4.4], fov: 38 }}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <directionalLight position={[-3, 1, -2]} intensity={0.6} />
      <RailModel />
    </Canvas>
  );
}
