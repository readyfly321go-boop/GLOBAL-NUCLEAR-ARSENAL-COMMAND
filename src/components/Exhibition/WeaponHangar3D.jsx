import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function IcbmModel({ isSlbm = false }) {
  const accent = isSlbm ? '#3FD8EA' : '#F2A154';
  return (
    <group position={[0, -0.05, 0]}>
      {/* Main booster stage */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 1.05, 24]} />
        <meshStandardMaterial color="#253547" metalness={0.72} roughness={0.28} />
      </mesh>
      {/* Upper stage */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.115, 0.14, 0.42, 24]} />
        <meshStandardMaterial color="#1A2634" metalness={0.75} roughness={0.26} />
      </mesh>
      {/* Telemetry collar */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.146, 0.146, 0.05, 24]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} />
      </mesh>
      {/* Nose fairing */}
      <mesh position={[0, 0.86, 0]}>
        <coneGeometry args={[0.115, 0.42, 24]} />
        <meshStandardMaterial color="#31465C" metalness={0.68} roughness={0.25} />
      </mesh>
      {/* Tip */}
      <mesh position={[0, 1.09, 0]}>
        <coneGeometry args={[0.028, 0.09, 16]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
      </mesh>
      {/* Nozzle */}
      <mesh position={[0, -0.84, 0]}>
        <cylinderGeometry args={[0.09, 0.14, 0.16, 20]} />
        <meshStandardMaterial color="#101822" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Stabilizer fins / launch shroud */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 2) * 0.17,
            -0.66,
            Math.sin((i * Math.PI) / 2) * 0.17,
          ]}
          rotation={[0, (-i * Math.PI) / 2, 0]}
        >
          <boxGeometry args={[0.12, 0.24, 0.018]} />
          <meshStandardMaterial color="#1D2C3C" metalness={0.65} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function MirvModel() {
  const rvPositions = [
    [0, 0.35, 0],
    [0.14, 0.22, 0],
    [-0.14, 0.22, 0],
    [0, 0.22, 0.14],
    [0, 0.22, -0.14],
  ];
  return (
    <group position={[0, -0.1, 0]}>
      {/* Lower stage */}
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.72, 24]} />
        <meshStandardMaterial color="#213042" metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Post-boost bus */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.21, 0.2, 0.18, 24]} />
        <meshStandardMaterial color="#15202C" metalness={0.8} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.014, 10, 32]} />
        <meshStandardMaterial color="#3FD8EA" emissive="#3FD8EA" emissiveIntensity={0.65} />
      </mesh>
      {/* Multiple Reentry Vehicles */}
      {rvPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <coneGeometry args={[0.062, 0.34, 18]} />
          <meshStandardMaterial
            color={idx === 0 ? '#FF7A2B' : '#3C536B'}
            metalness={0.7}
            roughness={0.22}
            emissive={idx === 0 ? '#FF7A2B' : '#3FD8EA'}
            emissiveIntensity={idx === 0 ? 0.35 : 0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

function StealthBomberModel() {
  const wingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.52);
    shape.lineTo(1.05, -0.25);
    shape.lineTo(0.65, -0.45);
    shape.lineTo(0.32, -0.24);
    shape.lineTo(0, -0.42);
    shape.lineTo(-0.32, -0.24);
    shape.lineTo(-0.65, -0.45);
    shape.lineTo(-1.05, -0.25);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);

  return (
    <group position={[0, 0.05, 0]} rotation={[0.18, 0.3, 0]}>
      <mesh geometry={wingGeo}>
        <meshStandardMaterial color="#1A2430" metalness={0.78} roughness={0.26} />
      </mesh>
      {/* Cockpit ridge */}
      <mesh position={[0, 0.075, -0.24]} scale={[1.2, 0.55, 2.2]}>
        <sphereGeometry args={[0.11, 20, 14]} />
        <meshStandardMaterial color="#27394D" metalness={0.82} roughness={0.18} />
      </mesh>
      {/* Subtle leading edge accent */}
      <mesh position={[0, 0.04, -0.48]}>
        <boxGeometry args={[0.18, 0.02, 0.04]} />
        <meshStandardMaterial color="#3FD8EA" emissive="#3FD8EA" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function SupersonicBomberModel() {
  return (
    <group position={[0, 0.05, 0]} rotation={[0.15, 0.35, 0]}>
      {/* Fuselage */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.075, 0.095, 1.55, 20]} />
        <meshStandardMaterial color="#2A3B4D" metalness={0.78} roughness={0.24} />
      </mesh>
      {/* Nose cone */}
      <mesh position={[0, 0, 0.92]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.075, 0.32, 20]} />
        <meshStandardMaterial color="#3B5168" metalness={0.75} roughness={0.22} />
      </mesh>
      {/* Swept wings */}
      <mesh position={[0.42, -0.01, -0.15]} rotation={[0, -0.52, 0]}>
        <boxGeometry args={[0.82, 0.025, 0.24]} />
        <meshStandardMaterial color="#223244" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[-0.42, -0.01, -0.15]} rotation={[0, 0.52, 0]}>
        <boxGeometry args={[0.82, 0.025, 0.24]} />
        <meshStandardMaterial color="#223244" metalness={0.72} roughness={0.28} />
      </mesh>
      {/* Tail fin */}
      <mesh position={[0, 0.16, -0.62]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.025, 0.32, 0.22]} />
        <meshStandardMaterial color="#223244" metalness={0.72} roughness={0.28} />
      </mesh>
      {/* Engine glow */}
      <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        <meshStandardMaterial color="#FF7A2B" emissive="#FF7A2B" emissiveIntensity={1.1} />
      </mesh>
    </group>
  );
}

function CruiseOrBombModel({ isBomb = false }) {
  const accent = isBomb ? '#F2A154' : '#3FD8EA';
  return (
    <group position={[0, 0.05, 0]} rotation={[0.14, 0.4, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry
          args={[isBomb ? 0.11 : 0.075, isBomb ? 0.13 : 0.075, isBomb ? 1.05 : 1.35, 22]}
        />
        <meshStandardMaterial color="#253648" metalness={0.76} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0, isBomb ? 0.65 : 0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[isBomb ? 0.11 : 0.075, 0.28, 22]} />
        <meshStandardMaterial color="#384F66" metalness={0.72} roughness={0.22} />
      </mesh>
      {!isBomb && (
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.92, 0.02, 0.16]} />
          <meshStandardMaterial color="#1F2E3E" metalness={0.72} roughness={0.3} />
        </mesh>
      )}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 2) * (isBomb ? 0.15 : 0.11),
            Math.sin((i * Math.PI) / 2) * (isBomb ? 0.15 : 0.11),
            isBomb ? -0.45 : -0.6,
          ]}
          rotation={[0, 0, (i * Math.PI) / 2]}
        >
          <boxGeometry args={[0.14, 0.018, 0.18]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function UuvModel() {
  return (
    <group position={[0, 0.05, 0]} rotation={[0.12, 0.35, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 1.45, 24]} />
        <meshStandardMaterial color="#1B2A3A" metalness={0.78} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.72]}>
        <sphereGeometry args={[0.13, 24, 16]} />
        <meshStandardMaterial color="#273B4F" metalness={0.75} roughness={0.22} />
      </mesh>
      {/* Reactor ring */}
      <mesh position={[0, 0, 0.1]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.135, 0.014, 10, 28]} />
        <meshStandardMaterial color="#3FD8EA" emissive="#3FD8EA" emissiveIntensity={0.7} />
      </mesh>
      {/* Shroud */}
      <mesh position={[0, 0, -0.78]}>
        <torusGeometry args={[0.11, 0.025, 12, 24]} />
        <meshStandardMaterial color="#34495E" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function WeaponTurntable({ assetType, reducedMotion }) {
  const groupRef = useRef();
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.42;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.28;
  });

  const renderModel = () => {
    switch (assetType) {
      case 'icbm':
        return <IcbmModel isSlbm={false} />;
      case 'slbm':
        return <IcbmModel isSlbm />;
      case 'mirv':
        return <MirvModel />;
      case 'stealth_bomber':
        return <StealthBomberModel />;
      case 'supersonic_bomber':
        return <SupersonicBomberModel />;
      case 'alcm':
        return <CruiseOrBombModel isBomb={false} />;
      case 'gravity_bomb':
        return <CruiseOrBombModel isBomb />;
      case 'uuv':
        return <UuvModel />;
      default:
        return <IcbmModel isSlbm={false} />;
    }
  };

  return (
    <group>
      {/* Museum Pedestal Base */}
      <mesh position={[0, -1.12, 0]}>
        <cylinderGeometry args={[1.15, 1.32, 0.22, 48]} />
        <meshStandardMaterial color="#0D1622" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.14, 0.015, 10, 64]} />
        <meshBasicMaterial color="#3FD8EA" transparent opacity={0.75} />
      </mesh>

      {/* Rotating Holographic Ring */}
      <mesh ref={ringRef} position={[0, -0.98, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.88, 0.91, 48, 1, 0, Math.PI * 1.4]} />
        <meshBasicMaterial color="#3FD8EA" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>

      {/* Glass Holographic Cylinder */}
      <mesh position={[0, 0.02, 0]} raycast={() => null}>
        <cylinderGeometry args={[1.12, 1.12, 2.05, 48, 1, true]} />
        <meshBasicMaterial
          color="#1E6B8E"
          transparent
          opacity={0.09}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 1.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.12, 0.01, 8, 64]} />
        <meshBasicMaterial color="#3FD8EA" transparent opacity={0.45} />
      </mesh>

      {/* Weapon Miniature */}
      <group ref={groupRef}>{renderModel()}</group>
    </group>
  );
}

export function WeaponHangar3D({ assetType, reducedMotion, ariaLabel }) {
  return (
    <div className="hangar-3d-box" role="img" aria-label={ariaLabel}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [2.2, 1.15, 2.55], fov: 36, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} color="#A6CCE8" />
        <directionalLight position={[4, 5, 4]} intensity={2.1} color="#FFF8EE" />
        <directionalLight position={[-4, 2, -3]} intensity={0.9} color="#3FD8EA" />
        <pointLight position={[0, -0.8, 0]} intensity={1.2} distance={4} color="#3FD8EA" />

        <WeaponTurntable assetType={assetType} reducedMotion={reducedMotion} />

        <OrbitControls
          enablePan={false}
          enableDamping
          dampingFactor={0.07}
          minDistance={1.9}
          maxDistance={4.8}
          minPolarAngle={0.35}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />
      </Canvas>
    </div>
  );
}
