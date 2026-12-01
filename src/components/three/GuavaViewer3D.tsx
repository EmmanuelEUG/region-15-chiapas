"use client";

import React, { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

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
    const greenYellow = new THREE.Color("#A8C95B");
    const warmGold = new THREE.Color("#E8C44F");
    const roseBlush = new THREE.Color("#E86F68");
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
          color="#E86F68"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function GuavaViewerFallback() {
  return (
    <div
      data-testid="guava-3d-fallback"
      className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#E86F68]/25 bg-[radial-gradient(circle_at_50%_45%,rgba(232,111,104,0.22),rgba(7,26,23,0.95)_70%)] p-6 text-center"
    >
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#D9A441]/40 bg-gradient-to-br from-[#A8C95B] via-[#E8C44F] to-[#E86F68] shadow-[0_0_45px_rgba(232,111,104,0.28)]">
        <div className="h-16 w-16 rounded-full bg-[#E86F68]/85 ring-4 ring-[#F7F3EB]/60" />
      </div>
      <p className="font-mono-code mt-4 text-[11px] uppercase tracking-[0.2em] text-[#5EEAD4]">
        Psidium guajava
      </p>
      <p className="mt-1 text-xs text-white/70">
        Vista botánica estilizada · Fruta elegida
      </p>
    </div>
  );
}

export default function GuavaViewer3D({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <GuavaErrorBoundary fallback={<GuavaViewerFallback />}>
      <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.5, 4.3], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[5, 6, 5]} intensity={1.6} color="#FFF4D8" />
          <pointLight position={[-4, -2, 3]} intensity={1.1} color="#E86F68" />
          <pointLight position={[3, 2, -4]} intensity={0.9} color="#14B8A6" />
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
