import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { SRGBColorSpace, TextureLoader, type Group, type Texture } from "three";
import { asset } from "@/lib/assets";

function LogoMesh({ texture }: { texture: Texture }) {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.55;
  });

  return (
    <group ref={group}>
      <mesh>
        <cylinderGeometry args={[1.28, 1.28, 0.1, 64]} />
        <meshStandardMaterial color="#4c19a6" metalness={0.25} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[2.7, 2.7]} />
        <meshBasicMaterial map={texture} transparent depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, -0.06]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.7, 2.7]} />
        <meshBasicMaterial map={texture} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

export function SchoolLogoScene() {
  const [texture, setTexture] = useState<Texture | null>(null);

  useEffect(() => {
    const loader = new TextureLoader();
    let active = true;
    let loaded: Texture | null = null;

    loader.load(asset("images/avhs-logo.png"), (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = SRGBColorSpace;
      tex.needsUpdate = true;
      loaded = tex;
      setTexture(tex);
    });

    return () => {
      active = false;
      loaded?.dispose();
    };
  }, []);

  return (
    <Canvas camera={{ position: [0, 0, 4.4], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 2, 4]} intensity={2.2} />
      {texture ? <LogoMesh texture={texture} /> : null}
    </Canvas>
  );
}
