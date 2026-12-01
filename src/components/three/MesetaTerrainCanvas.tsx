"use client";

import React, { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MesetaCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

class WebGLErrorBoundary extends Component<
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

function terrainHeight(x: number, z: number): number {
  // Sculpted stepped plateau (Meseta Comiteca) with a central karst lake depression (Montebello)
  const distFromCenter = Math.hypot(x * 0.85, z * 1.15);
  const lakeBasin = -1.65 * Math.exp(-(distFromCenter * distFromCenter) / 14);
  const outerRidges =
    Math.sin(x * 0.45) * Math.cos(z * 0.42) * 1.15 +
    Math.sin(x * 0.92 + z * 0.65) * 0.48 +
    Math.cos(x * 0.22 - z * 0.35) * 1.35;
  const plateauTerrace = Math.tanh((distFromCenter - 3.2) * 0.65) * 0.95;
  const northPeaks = z < -1.5 ? Math.pow(Math.abs(z + 1.5), 1.3) * 0.28 : 0;
  return lakeBasin + outerRidges * 0.68 + plateauTerrace + northPeaks;
}

function MesetaMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);

  const { terrainGeo, wireGeo, particlesGeo } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(26, 20, 88, 72);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const colorLake = new THREE.Color("#0D9488");
    const colorLowland = new THREE.Color("#0B3B33");
    const colorForest = new THREE.Color("#145348");
    const colorPeak = new THREE.Color("#D9A441");
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = terrainHeight(x, z);
      pos.setY(i, y);

      if (y < -0.35) {
        tempColor.copy(colorLake).lerp(colorLowland, Math.max(0, (y + 1.5) / 1.15));
      } else if (y < 1.1) {
        tempColor.copy(colorLowland).lerp(colorForest, (y + 0.35) / 1.45);
      } else {
        tempColor.copy(colorForest).lerp(colorPeak, Math.min(1, (y - 1.1) / 2.2));
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Subtle topographic contour wireframe elevated slightly above terrain
    const wGeo = geo.clone();
    wGeo.translate(0, 0.03, 0);

    // Floating amber firefly / mist motes above the highland lakes
    const count = 90;
    const pPositions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 6;
      const radius = 1.5 + (i % 13) * 0.72;
      pPositions[i * 3] = Math.cos(angle) * radius;
      pPositions[i * 3 + 1] = 0.25 + ((i * 37) % 100) * 0.032;
      pPositions[i * 3 + 2] = Math.sin(angle) * radius * 0.85;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));

    return { terrainGeo: geo, wireGeo: wGeo, particlesGeo: pGeo };
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.position.y = -0.32 + Math.sin(t * 0.9) * 0.04;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.12) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.9, 0]}>
      {/* Sculpted Meseta Comiteca terrain */}
      <mesh geometry={terrainGeo} receiveShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.78}
          metalness={0.14}
          flatShading
        />
      </mesh>

      {/* Subtle glowing topographic mesh lines */}
      <mesh geometry={wireGeo}>
        <meshBasicMaterial
          color="#2DD4BF"
          wireframe
          transparent
          opacity={0.11}
        />
      </mesh>

      {/* Lagunas de Montebello iridescent turquoise surface */}
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]}>
        <circleGeometry args={[6.4, 48]} />
        <meshPhysicalMaterial
          color="#14B8A6"
          emissive="#0B5F58"
          emissiveIntensity={0.45}
          roughness={0.14}
          metalness={0.35}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Atmospheric golden particles */}
      <points geometry={particlesGeo}>
        <pointsMaterial
          color="#F3C969"
          size={0.075}
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function CameraRig({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  useFrame((state) => {
    const scrollP = scrollProgressRef.current;
    const pointerX = reducedMotion ? 0 : state.pointer.x * 1.4;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.65;

    const targetX = pointerX + scrollP * 2.2;
    const targetY = 4.2 + pointerY - scrollP * 1.9;
    const targetZ = 10.6 - scrollP * 5.2;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.06);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06);
    state.camera.lookAt(0, -0.35 - scrollP * 0.4, -1.2);
  });

  return null;
}

export function MesetaTerrainFallback() {
  return (
    <div
      data-testid="hero-3d-fallback"
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[#050C0B]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,rgba(20,184,166,0.28),transparent_60%),radial-gradient(ellipse_at_20%_25%,rgba(217,164,65,0.16),transparent_50%),linear-gradient(180deg,#050C0B_0%,#071A17_55%,#050C0B_100%)]" />
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
      >
        <path
          d="M0 520 Q 260 410 520 480 T 1200 440 L 1200 700 L 0 700 Z"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="1.5"
        />
        <path
          d="M0 560 Q 320 450 640 525 T 1200 490"
          fill="none"
          stroke="#D9A441"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M0 605 Q 380 510 760 570 T 1200 545"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default function MesetaTerrainCanvas({
  scrollProgressRef,
  reducedMotion,
}: MesetaCanvasProps) {
  return (
    <WebGLErrorBoundary fallback={<MesetaTerrainFallback />}>
      <div className="absolute inset-0" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 4.2, 10.6], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
        >
          <color attach="background" args={["#050C0B"]} />
          <fog attach="fog" args={["#050C0B", 8.5, 22]} />
          <ambientLight intensity={0.65} color="#B6F0E6" />
          <directionalLight position={[8, 10, 4]} intensity={1.7} color="#FDE6B8" />
          <pointLight position={[0, 1.5, 1.5]} intensity={2.4} distance={14} color="#14B8A6" />
          <pointLight position={[-6, 3, -4]} intensity={1.2} distance={15} color="#D9A441" />
          <MesetaMesh reducedMotion={reducedMotion} />
          <CameraRig scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
