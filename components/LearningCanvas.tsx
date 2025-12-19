/* eslint-disable react/no-unknown-property */
"use client";

import { Suspense, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  Text,
  Html,
  useCursor,
  Points,
  PointMaterial
} from "@react-three/drei";
import type { CurriculumModule } from "@/lib/modules";

type LearningCanvasProps = {
  modules: CurriculumModule[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function LearningCanvas({ modules, selectedId, onSelect }: LearningCanvasProps) {
  return (
    <div className="glass-card panel-gradient h-[620px] w-full overflow-hidden">
      <Canvas
        camera={{ position: [0, 2, 5], fov: 52 }}
        shadows
        className="h-full w-full"
      >
        <color attach="background" args={["#06070C"]} />
        <fog attach="fog" args={["#06070C", 10, 26]} />

        <hemisphereLight intensity={0.7} color="#00D2FF" groundColor="#13162B" />
        <directionalLight
          position={[4, 6, 2]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[0, -2, 0]} intensity={0.9} color="#7D2AE8" />

        <Suspense fallback={<Html center>Yükleniyor...</Html>}>
          <SparkField />
          <ModuleOrbit
            modules={modules}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          maxPolarAngle={Math.PI / 1.9}
          minPolarAngle={Math.PI / 4.5}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}

type ModuleOrbitProps = {
  modules: CurriculumModule[];
  selectedId: string;
  onSelect: (id: string) => void;
};

function ModuleOrbit({ modules, selectedId, onSelect }: ModuleOrbitProps) {
  return (
    <group>
      <CorePulse />
      {modules.map((module) => (
        <ModuleNode
          key={module.id}
          module={module}
          active={module.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

type ModuleNodeProps = {
  module: CurriculumModule;
  active: boolean;
  onSelect: (id: string) => void;
};

function ModuleNode({ module, active, onSelect }: ModuleNodeProps) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const emissive = useMemo(() => (active ? module.color : "#1A1F2F"), [active, module.color]);
  const scale = active ? 1.18 : hovered ? 1.08 : 1;

  return (
    <Float floatIntensity={1.8} rotationIntensity={0.6} speed={2.2}>
      <group
        position={module.coordinates}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onSelect(module.id)}
      >
        <mesh castShadow scale={scale}>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color={module.color}
            emissive={emissive}
            emissiveIntensity={active ? 1.1 : 0.25}
            metalness={0.3}
            roughness={0.3}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.85, 0.03, 16, 64]} />
          <meshStandardMaterial
            color={active ? module.color : "#1B263B"}
            emissive={active ? module.color : "#101421"}
            emissiveIntensity={0.2}
            transparent
            opacity={active ? 0.8 : 0.55}
          />
        </mesh>

        <Text
          position={[0, 1.05, 0]}
          fontSize={0.25}
          color="#E5E7FF"
          anchorX="center"
          anchorY="middle"
        >
          {module.title}
        </Text>

        {hovered && (
          <Html position={[0, -1.2, 0]} center>
            <div className="rounded-xl bg-[#1A2135]/90 px-3 py-2 text-xs shadow-lg">
              <p className="text-primary">{module.focus}</p>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}

function CorePulse() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color="#0EA5E9"
          emissive="#00D2FF"
          emissiveIntensity={0.9}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh scale={1.9}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#111827" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function SparkField() {
  const positions = useMemo(() => {
    const points: Float32Array = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i += 1) {
      const i3 = i * 3;
      points[i3] = (Math.random() - 0.5) * 16;
      points[i3 + 1] = (Math.random() - 0.5) * 12;
      points[i3 + 2] = (Math.random() - 0.5) * 16;
    }
    return points;
  }, []);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#94A3B8"
        size={0.05}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}
