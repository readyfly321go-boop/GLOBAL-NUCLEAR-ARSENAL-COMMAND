import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { Atmosphere } from './Atmosphere.jsx';
import { CountryBorders } from './CountryBorders.jsx';
import { COUNTRY_GEO, latLonToArray } from '../../data/countryGeo.js';

const SUN_POS = [5, 2.5, 4];

function EarthMesh({ isMobile }) {
  const [albedo, bump, roughness] = useLoader(THREE.TextureLoader, [
    './textures/earth_albedo.jpg',
    './textures/earth_bump.jpg',
    './textures/earth_roughness.jpg',
  ]);

  useEffect(() => {
    albedo.colorSpace = THREE.SRGBColorSpace;
    albedo.anisotropy = isMobile ? 2 : 8;
    bump.anisotropy = isMobile ? 2 : 4;
    roughness.anisotropy = isMobile ? 2 : 4;
  }, [albedo, bump, roughness, isMobile]);

  return (
    <mesh>
      <sphereGeometry args={[1, isMobile ? 64 : 96, isMobile ? 48 : 72]} />
      <meshStandardMaterial
        map={albedo}
        bumpMap={bump}
        bumpScale={0.022}
        roughnessMap={roughness}
        roughness={0.85}
        metalness={0.08}
      />
    </mesh>
  );
}

function OrbitalRing() {
  return (
    <group rotation={[Math.PI * 0.42, 0.25, 0]}>
      <mesh raycast={() => null}>
        <ringGeometry args={[1.24, 1.243, 128]} />
        <meshBasicMaterial color="#27506B" transparent opacity={0.32} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function CameraController({ selectedCountry, isMobile, reducedMotion }) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const animatingRef = useRef(true);
  const targetDirRef = useRef(new THREE.Vector3(0, 0.3, 1).normalize());
  const targetDistRef = useRef(2.85);

  useEffect(() => {
    const geo = COUNTRY_GEO[selectedCountry];
    if (!geo) return;
    const [lat, lon] = geo.focus;
    const arr = latLonToArray(lat, lon, 1);
    targetDirRef.current.set(arr[0], arr[1], arr[2]).normalize();
    targetDistRef.current = isMobile ? Math.max(geo.zoom + 0.35, 2.85) : geo.zoom;
    animatingRef.current = true;
  }, [selectedCountry, isMobile]);

  useFrame((_, delta) => {
    if (!animatingRef.current) return;
    const currentDist = camera.position.length();
    const currentDir = camera.position.clone().normalize();

    if (reducedMotion) {
      camera.position.copy(targetDirRef.current).multiplyScalar(targetDistRef.current);
      camera.lookAt(0, 0, 0);
      animatingRef.current = false;
      controlsRef.current?.update();
      return;
    }

    const t = 1 - Math.exp(-3.6 * Math.min(delta, 0.05));
    // Smooth spherical interpolation of direction
    const dot = THREE.MathUtils.clamp(currentDir.dot(targetDirRef.current), -1, 1);
    const angle = Math.acos(dot);
    if (angle > 0.002 || Math.abs(currentDist - targetDistRef.current) > 0.005) {
      const q = new THREE.Quaternion().setFromUnitVectors(currentDir, targetDirRef.current);
      const stepQ = new THREE.Quaternion().slerpQuaternions(new THREE.Quaternion(), q, t);
      currentDir.applyQuaternion(stepQ).normalize();
      const nextDist = THREE.MathUtils.lerp(currentDist, targetDistRef.current, t);
      camera.position.copy(currentDir).multiplyScalar(nextDist);
      camera.lookAt(0, 0, 0);
      controlsRef.current?.update();
    } else {
      animatingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      minDistance={1.65}
      maxDistance={4.6}
      onStart={() => {
        animatingRef.current = false;
      }}
    />
  );
}

export function StrategicGlobe({ selectedCountry, onSelectCountry, lang }) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = (e) => setReducedMotion(e.matches);
    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMq);
    };
  }, []);

  return (
    <div className="globe-stage">
      <div className="globe-hud-tl">
        <span className="hud-tag">3D STRATEGIC ATLAS</span>
        <span className="hud-sub">
          {lang === 'en'
            ? 'Drag to orbit · Scroll to zoom · Click marker to inspect'
            : '拖曳旋轉 · 滾輪縮放 · 點擊地球標記切換國家'}
        </span>
      </div>

      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0.6, 1.4, 2.5], fov: 38, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <color attach="background" args={['#050A12']} />
        <ambientLight intensity={0.26} color="#9AC4E0" />
        <hemisphereLight args={['#62A8D4', '#07101B', 0.36]} />
        <directionalLight position={SUN_POS} intensity={2.45} color="#FFF7EC" />
        <directionalLight position={[-4, -2, -3]} intensity={0.42} color="#1F648E" />

        <Stars
          radius={28}
          depth={20}
          count={isMobile ? 900 : 1800}
          factor={2.2}
          saturation={0.1}
          fade
          speed={0}
        />

        <Suspense fallback={null}>
          <EarthMesh isMobile={isMobile} />
        </Suspense>

        <CountryBorders
          selectedCountry={selectedCountry}
          onSelectCountry={onSelectCountry}
          reducedMotion={reducedMotion}
        />
        <Atmosphere sunDirection={SUN_POS} />
        <OrbitalRing />

        <CameraController
          selectedCountry={selectedCountry}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
