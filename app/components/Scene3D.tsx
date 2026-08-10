"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Grid, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

const PARTICLE_COUNT = 70;
const CONNECT_DISTANCE = 3.5;

function ParticleNetwork() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10 + 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
      velocities.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.012,
      });
    }

    return { positions, velocities };
  }, []);

  const linePositions = useMemo(
    () => new Float32Array(PARTICLE_COUNT * PARTICLE_COUNT * 6),
    [],
  );

  useFrame(() => {
    const pts = pointsRef.current;
    const lines = linesRef.current;
    if (!pts || !lines) return;

    const pos = pts.geometry.attributes.position.array as Float32Array;
    let lineIndex = 0;

    type Axis = 0 | 1 | 2;
    const AXIS_KEY: readonly ["x", "y", "z"] = ["x", "y", "z"];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] += velocities[i].x;
      pos[i * 3 + 1] += velocities[i].y;
      pos[i * 3 + 2] += velocities[i].z;

      for (const axis of [0, 1, 2] as const) {
        const idx = i * 3 + axis;
        const limit = axis === 1 ? 6 : 9;
        if (Math.abs(pos[idx]) > limit) {
          velocities[i][AXIS_KEY[axis]] *= -1;
        }
      }
    }
    pts.geometry.attributes.position.needsUpdate = true;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < CONNECT_DISTANCE) {
          linePositions[lineIndex++] = pos[i * 3];
          linePositions[lineIndex++] = pos[i * 3 + 1];
          linePositions[lineIndex++] = pos[i * 3 + 2];
          linePositions[lineIndex++] = pos[j * 3];
          linePositions[lineIndex++] = pos[j * 3 + 1];
          linePositions[lineIndex++] = pos[j * 3 + 2];
        }
      }
    }

    lines.geometry.setDrawRange(0, lineIndex / 3);
    lines.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions.slice(), 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#06b6d4"
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            count={linePositions.length / 3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh position={[-4, 1.5, -3]} rotation={[0.4, 0.6, 0]}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.55} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.7} floatIntensity={1}>
        <mesh position={[4.5, 0.8, -4]} rotation={[0.2, 0.8, 0.3]}>
          <torusGeometry args={[0.7, 0.18, 12, 32]} />
          <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.5} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[0, 2.5, -6]} rotation={[0.6, 0.2, 0.5]}>
          <octahedronGeometry args={[0.65]} />
          <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.45} />
        </mesh>
      </Float>
    </>
  );
}

function CameraRig() {
  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.12) * 1.2;
    camera.position.y = 2 + Math.sin(t * 0.08) * 0.3;
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

function Scene() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.position.z = (clock.elapsedTime * 0.4) % 3;
    }
  });

  return (
    <>
      <color attach="background" args={["#06060f"]} />
      <fog attach="fog" args={["#06060f", 8, 35]} />

      <ambientLight intensity={0.25} />
      <pointLight position={[8, 8, 6]} color="#8b5cf6" intensity={1.2} />
      <pointLight position={[-8, 4, -6]} color="#06b6d4" intensity={0.8} />

      <Stars
        radius={60}
        depth={40}
        count={2000}
        factor={3}
        saturation={0.2}
        fade
        speed={0.3}
      />

      <group ref={gridRef}>
        <Grid
          infiniteGrid
          fadeDistance={28}
          fadeStrength={1.5}
          cellSize={0.55}
          sectionSize={3.3}
          cellColor="#8b5cf6"
          sectionColor="#06b6d4"
          position={[0, -2.5, 0]}
          args={[10, 10]}
        />
      </group>

      <ParticleNetwork />
      <FloatingShapes />
      <CameraRig />
    </>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 2, 9], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
      style={{ width: "100%", height: "100%" }}
    >
      <Scene />
    </Canvas>
  );
}
