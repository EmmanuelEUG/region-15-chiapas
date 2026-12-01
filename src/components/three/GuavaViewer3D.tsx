"use client";

import React, { Component, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { GuavaViewerFallback } from "@/components/three/GuavaViewerFallback";

class GuavaErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StylizedGuavaMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const { guavaGeo, leafGeo } = useMemo(() => {
    // Sculpt slightly pear-shaped organic Mexican guava geometry
    const geo = new THREE.SphereGeometry(1.15, 40, 32);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const greenYellow = new THREE.Color("#CFD55F");
    const warmGold = new THREE.Color("#FFE04A");
    const roseBlush = new THREE.Color("#FF9781");
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Gentle organic pear elongation + natural dimple near stem/calyx
      const yNorm = y / 1.15;
      const taper = yNorm > 0 ? 1 - yNorm * 0.14 : 1 + yNorm * 0.05;
      const organicBump =
        1 + 0.025 * Math.sin(x * 5 + y * 4) * Math.cos(z * 5);
      x *= taper * organicBump;
      z *= taper * organicBump;
      y *= 1.09;

      pos.setXYZ(i, x, y, z);

      tmp.copy(greenYellow).lerp(warmGold, (yNorm + 1) * 0.5);
      if (x > 0.2) {
        tmp.lerp(roseBlush, Math.min(0.45, (x - 0.2) * 0.45));
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Sculpted botanical leaf
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.35, 0.25, 0.45, 0.85, 0, 1.25);
    shape.bezierCurveTo(-0.45, 0.85, -0.35, 0.25, 0, 0);
    const lGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });

    return { guavaGeo: geo, leafGeo: lGeo };
  }, []);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.45;
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Main Guava fruit */}
      <mesh geometry={guavaGeo}>
        <meshStandardMaterial
          vertexColors
          roughness={0.42}
          metalness={0.05}
        />
      </mesh>

      {/* Woody stem */}
      <mesh position={[0, 1.32, 0]} rotation={[0.08, 0, -0.1]}>
        <cylinderGeometry args={[0.045, 0.065, 0.36, 12]} />
        <meshStandardMaterial color="#5C4033" roughness={0.85} />
      </mesh>

      {/* Calyx crown at bottom */}
      <mesh position={[0, -1.24, 0]}>
        <coneGeometry args={[0.18, 0.14, 5]} />
        <meshStandardMaterial color="#4A5D23" roughness={0.8} />
      </mesh>

      {/* Two fresh orchard leaves */}
      <mesh
        geometry={leafGeo}
        position={[0.05, 1.35, 0.02]}
        rotation={[0.7, 0.3, -0.85]}
        scale={0.65}
      >
        <meshStandardMaterial color="#1F7A5C" roughness={0.5} />
      </mesh>
      <mesh
        geometry={leafGeo}
        position={[-0.04, 1.32, -0.02]}
        rotation={[-0.55, -0.4, 0.95]}
        scale={0.5}
      >
        <meshStandardMaterial color="#2D9672" roughness={0.55} />
      </mesh>

      {/* Subtle pink-coral inner-pulp aura ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
        <ringGeometry args={[0.85, 0.92, 48]} />
        <meshBasicMaterial
          color="#E95543"
          transparent
          opacity={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function GuavaViewer3D({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) return <GuavaViewerFallback />;

  return (
    <GuavaErrorBoundary fallback={<GuavaViewerFallback />}>
      <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.5, 4.3], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ambientLight intensity={0.82} color="#FFF994" />
          <directionalLight position={[5, 6, 5]} intensity={1.7} color="#FFE04A" />
          <pointLight position={[-4, -2, 3]} intensity={1.1} color="#FF9781" />
          <pointLight position={[3, 2, -4]} intensity={0.9} color="#939947" />
          <StylizedGuavaMesh reducedMotion={reducedMotion} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={!reducedMotion}
            autoRotateSpeed={1.2}
          />
        </Canvas>
        <span className="pointer-events-none font-mono-code absolute right-3 bottom-3 rounded-full border border-white/15 bg-[#050C0B]/75 px-2.5 py-1 text-[10px] text-white/75 backdrop-blur-md">
          Modelo 3D · Arrastra para rotar
        </span>
      </div>
    </GuavaErrorBoundary>
  );
}
