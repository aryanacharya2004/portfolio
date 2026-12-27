import React, { useMemo, useRef, useState, useEffect, Component, type ErrorInfo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback without crashing the hero
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface InnerSceneProps {
  isDark: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const ParticleField: React.FC<{ color: string }> = ({ color }) => {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.035;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.025) * 0.08;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.032}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
};

const SculptedCore: React.FC<InnerSceneProps> = ({ isDark, mouseRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = mouseRef.current.y * 0.25;
      const targetY = mouseRef.current.x * 0.32;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.06,
        0.05
      );
    }
    if (wireRef.current) {
      wireRef.current.rotation.z += delta * 0.1;
      wireRef.current.rotation.x -= delta * 0.06;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.22;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -t * 0.18;
    }
  });

  const coreColor = isDark ? '#181b28' : '#e4e7f2';
  const accentPrimary = isDark ? '#7C5CFC' : '#5E3FE0';
  const accentSecondary = isDark ? '#22D3EE' : '#0891B2';

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.28} floatIntensity={0.45}>
        {/* Liquid distorted inner core */}
        <Icosahedron args={[1.28, 5]}>
          <MeshDistortMaterial
            color={coreColor}
            roughness={0.24}
            metalness={0.78}
            distort={0.28}
            speed={1.6}
          />
        </Icosahedron>

        {/* Precision wireframe lattice */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.72, 1]} />
          <meshBasicMaterial
            color={accentPrimary}
            wireframe
            transparent
            opacity={isDark ? 0.32 : 0.28}
          />
        </mesh>

        {/* Orbital precision rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.25, 0.014, 16, 128]} />
          <meshBasicMaterial color={accentSecondary} transparent opacity={0.55} />
        </mesh>
        <mesh ref={ringBRef} rotation={[1.1, -0.5, 0.4]}>
          <torusGeometry args={[2.65, 0.01, 16, 128]} />
          <meshBasicMaterial color={accentPrimary} transparent opacity={0.35} />
        </mesh>
      </Float>

      <ParticleField color={isDark ? '#A1A8B3' : '#4C5565'} />
    </group>
  );
};

interface HeroSceneProps {
  isDark: boolean;
}

const StaticFallback: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden" aria-hidden="true">
    <div
      className="h-64 w-64 rounded-full blur-3xl opacity-35 animate-ambient"
      style={{ background: isDark ? 'radial-gradient(circle, #7C5CFC, transparent 70%)' : 'radial-gradient(circle, #5E3FE0, transparent 70%)' }}
    />
    <div
      className="absolute h-48 w-48 translate-x-12 translate-y-12 rounded-full blur-3xl opacity-25 animate-ambient"
      style={{ background: isDark ? 'radial-gradient(circle, #22D3EE, transparent 70%)' : 'radial-gradient(circle, #0891B2, transparent 70%)' }}
    />
    <svg viewBox="0 0 260 260" className="absolute h-64 w-64 opacity-30">
      <circle cx="130" cy="130" r="96" stroke="currentColor" strokeDasharray="6 6" fill="none" />
      <circle cx="130" cy="130" r="64" stroke="var(--color-accent)" strokeOpacity="0.6" fill="none" />
      <polygon points="130,36 212,178 48,178" stroke="var(--color-accent-secondary)" strokeOpacity="0.5" fill="none" />
    </svg>
  </div>
);

export const HeroScene: React.FC<HeroSceneProps> = ({ isDark }) => {
  const [webglReady, setWebglReady] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setWebglReady(supportsWebGL());
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!webglReady) {
    return <StaticFallback isDark={isDark} />;
  }

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <WebGLErrorBoundary fallback={<StaticFallback isDark={isDark} />}>
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={isDark ? 0.55 : 0.9} />
          <directionalLight position={[5, 5, 5]} intensity={isDark ? 1.5 : 1.2} color="#ffffff" />
          <pointLight position={[-4, -2, 4]} intensity={1.8} color={isDark ? '#7C5CFC' : '#5E3FE0'} />
          <pointLight position={[4, 2, -2]} intensity={1.4} color={isDark ? '#22D3EE' : '#0891B2'} />
          <SculptedCore isDark={isDark} mouseRef={mouseRef} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default HeroScene;
