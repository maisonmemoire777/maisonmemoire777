import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// Public textures for wood and lace
const WOOD_TEXTURE = "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=500&auto=format&fit=crop";
const LACE_TEXTURE = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=500&auto=format&fit=crop";

function BoxModel({ isOpen, onToggle }) {
  const lidRef = useRef();
  const woodMap = useTexture(WOOD_TEXTURE);
  const laceMap = useTexture(LACE_TEXTURE);

  // Smooth spring-like animation for the lid
  useFrame((state, delta) => {
    const targetRotation = isOpen ? -Math.PI / 1.5 : 0;
    if (lidRef.current) {
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        targetRotation,
        10 * delta
      );
    }
  });

  return (
    <group
      onClick={onToggle}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      {/* --- BASE --- */}
      <RoundedBox args={[3, 1, 2]} radius={0.05} smoothness={4} position={[0, -0.5, 0]} castShadow receiveShadow>
        <meshStandardMaterial map={woodMap} color="#EAE2F6" roughness={0.7} />
      </RoundedBox>

      {/* Lace trim on the base */}
      <RoundedBox args={[3.05, 0.2, 2.05]} radius={0.02} position={[0, -0.2, 0]} castShadow>
        <meshStandardMaterial map={laceMap} color="#FFFFFF" transparent opacity={0.8} />
      </RoundedBox>

      {/* Interior darkness */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 1.8]} />
        <meshStandardMaterial color="#2B1D14" />
      </mesh>

      {/* --- LID (Hinged) --- */}
      <group ref={lidRef} position={[0, 0, -1]}>
        {/* Lid body */}
        <RoundedBox args={[3.05, 0.4, 2.05]} radius={0.05} smoothness={4} position={[0, 0.2, 1]} castShadow>
          <meshStandardMaterial map={woodMap} color="#EAE2F6" roughness={0.7} />
        </RoundedBox>

        {/* Lace frame on top of lid */}
        <mesh position={[0, 0.41, 1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.8, 1.8]} />
          <meshStandardMaterial map={laceMap} color="#FFFFFF" transparent opacity={0.6} />
        </mesh>

        {/* 3D Peach & Coral Roses on Lid */}
        <group position={[0, 0.5, 1]}>
          <mesh position={[0.2, 0, 0]} castShadow>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial color="#FFC48E" roughness={0.5} />
          </mesh>
          <mesh position={[-0.3, -0.1, 0.2]} castShadow>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshStandardMaterial color="#FA9975" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.1, -0.3]} castShadow>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial color="#FFEAD6" roughness={0.5} />
          </mesh>
        </group>

        {/* Copper Latch (Top) */}
        <mesh position={[0, 0, 2.05]} castShadow>
          <boxGeometry args={[0.4, 0.2, 0.1]} />
          <meshStandardMaterial color="#E58B58" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Copper Latch (Bottom) */}
      <mesh position={[0, -0.4, 1.02]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.1]} />
        <meshStandardMaterial color="#E58B58" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function RomanticBox3D({ isOpen, onToggle }) {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: '520px',
        height: '500px',
        position: 'relative',
        margin: '0 auto',
      }}
    >
      <Canvas shadows camera={{ position: [4, 5, 6], fov: 40 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />

          <Environment preset="apartment" />

          <group position={[0, 0.15, 0]}>
            <BoxModel isOpen={isOpen} onToggle={onToggle} />
          </group>

          <ContactShadows position={[0, -1.01, 0]} opacity={0.5} scale={10} blur={2} far={4} />

          <OrbitControls enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2.2} />
        </Suspense>
      </Canvas>
    </div>
  );
}
