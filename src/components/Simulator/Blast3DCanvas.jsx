import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { FX, SIM_COL } from '../../data/nuclearData.js';

const ENERGY_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ENERGY_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uCoreColor;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float ndv = max(0.0, dot(viewDir, normalize(vNormal)));
    float fresnel = pow(1.0 - ndv, 2.2);
    float wave = 0.5 + 0.5 * sin(vUv.y * 24.0 - uTime * 2.4 + vUv.x * 6.2831);
    vec3 col = mix(uCoreColor, uColor, fresnel * 0.8 + wave * 0.2);
    float alpha = clamp(0.28 + fresnel * 0.62 + wave * 0.08, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

function useCircleLineGeo() {
  return useMemo(() => {
    const pts = [];
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
}

function ScaleRing({ fraction, label, circleGeo }) {
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 64);
    g.font = 'bold 28px monospace';
    g.fillStyle = '#93A3AF';
    g.textAlign = 'center';
    g.fillText(label, 128, 40);
    const tx = new THREE.CanvasTexture(c);
    tx.needsUpdate = true;
    return tx;
  }, [label]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <group>
      <lineLoop
        geometry={circleGeo}
        scale={[10 * fraction, 1, 10 * fraction]}
        position={[0, 0.005, 0]}
      >
        <lineBasicMaterial color="#5E7385" transparent opacity={0.8} />
      </lineLoop>
      <sprite scale={[2.6, 0.65, 1]} position={[10 * fraction + 0.2, 0.2, 0.9]}>
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}

function ShockwavePulse({ reducedMotion }) {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    [ring1, ring2].forEach((ref, idx) => {
      if (!ref.current) return;
      const phase = (t * 0.28 + idx * 0.5) % 1;
      const s = 0.5 + phase * 10.2;
      ref.current.scale.set(s, s, 1);
      ref.current.material.opacity = (1 - phase) * 0.22;
    });
  });

  return (
    <group>
      <mesh ref={ring1} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[0.96, 1.0, 72]} />
        <meshBasicMaterial color="#3FD8EA" transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh ref={ring2} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, 0]}>
        <ringGeometry args={[0.96, 1.0, 72]} />
        <meshBasicMaterial color="#9AEBFF" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function EffectSet({ side, sideIndex, radii, px, simOn, circleGeo, discGeo, domeGeo, reducedMotion }) {
  const col = SIM_COL[side];
  const refs = useRef({});
  const curRef = useRef({});

  const fireShaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ENERGY_VERT,
        fragmentShader: ENERGY_FRAG,
        uniforms: {
          uColor: { value: new THREE.Color(side === 'a' ? '#3FD8EA' : '#FF8A2A') },
          uCoreColor: { value: new THREE.Color(side === 'a' ? '#E0FBFF' : '#FFF1D6') },
          uTime: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [side]
  );

  useEffect(() => () => fireShaderMat.dispose(), [fireShaderMat]);

  useFrame(({ clock }, delta) => {
    if (!reducedMotion) {
      fireShaderMat.uniforms.uTime.value = clock.getElapsedTime();
    }
    const k = reducedMotion ? 1 : 1 - Math.exp(-9 * Math.min(delta, 0.05));
    FX.forEach((f) => {
      const target = Math.max(px(radii[f.k]) / 18, (f.k === 'fire' ? 2 : 3) / 18);
      const cur = curRef.current[f.k] ?? target;
      const next = cur + (target - cur) * k;
      curRef.current[f.k] = next;
      const entry = refs.current[f.k];
      if (!entry) return;
      if (entry.disc) entry.disc.scale.set(next, 1, next);
      if (entry.edge) entry.edge.scale.set(next, 1, next);
      if (entry.dome) entry.dome.scale.set(next, next, next);
    });
  });

  return (
    <group>
      {FX.map((f, i) => {
        const y = 0.02 + i * 0.015 + sideIndex * 0.007;
        const visible = !!simOn[f.k];
        const edgeColor = f.k === 'fire' ? '#FFB070' : col;
        return (
          <group key={f.k} visible={visible}>
            <mesh
              ref={(el) => {
                refs.current[f.k] = refs.current[f.k] || {};
                refs.current[f.k].disc = el;
              }}
              geometry={discGeo}
              position={[0, y, 0]}
              renderOrder={i}
            >
              <meshBasicMaterial
                color={col}
                transparent
                opacity={Math.min(0.6, f.fo * 2)}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
            <lineLoop
              ref={(el) => {
                refs.current[f.k] = refs.current[f.k] || {};
                refs.current[f.k].edge = el;
              }}
              geometry={circleGeo}
              position={[0, y, 0]}
            >
              <lineBasicMaterial color={edgeColor} transparent opacity={0.95} />
            </lineLoop>
            {f.k === 'fire' && (
              <mesh
                ref={(el) => {
                  refs.current[f.k] = refs.current[f.k] || {};
                  refs.current[f.k].dome = el;
                }}
                geometry={domeGeo}
                material={fireShaderMat}
              />
            )}
            {f.k === 'p20' && (
              <mesh
                ref={(el) => {
                  refs.current[f.k] = refs.current[f.k] || {};
                  refs.current[f.k].dome = el;
                }}
                geometry={domeGeo}
              >
                <meshBasicMaterial
                  color={col}
                  transparent
                  opacity={0.22}
                  wireframe
                  depthWrite={false}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function BlastScene({ rA, rB, px, scaleLabels, hiroRadiusPx, sim, reducedMotion, controlsRef }) {
  const circleGeo = useCircleLineGeo();
  const discGeo = useMemo(() => new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), []);
  const domeGeo = useMemo(
    () => new THREE.SphereGeometry(1, 40, 22, 0, Math.PI * 2, 0, Math.PI / 2),
    []
  );
  const refRingRef = useRef();
  const refCur = useRef(hiroRadiusPx / 18);

  useFrame((_, delta) => {
    if (!refRingRef.current) return;
    const target = hiroRadiusPx / 18;
    const k = reducedMotion ? 1 : 1 - Math.exp(-9 * Math.min(delta, 0.05));
    refCur.current += (target - refCur.current) * k;
    refRingRef.current.scale.set(refCur.current, 1, refCur.current);
  });

  return (
    <>
      <fog attach="fog" args={['#080E16', 22, 52]} />
      <gridHelper args={[28, 28, '#2A4358', '#152230']} />

      <ShockwavePulse reducedMotion={reducedMotion} />

      {[0.25, 0.5, 0.75, 1].map((fr, idx) => (
        <ScaleRing key={fr} fraction={fr} label={scaleLabels[idx]} circleGeo={circleGeo} />
      ))}

      <lineLoop
        ref={refRingRef}
        geometry={circleGeo}
        position={[0, 0.09, 0]}
        visible={sim.ref}
      >
        <lineBasicMaterial color="#93A3AF" transparent opacity={0.7} />
      </lineLoop>

      <EffectSet
        side="a"
        sideIndex={0}
        radii={rA}
        px={px}
        simOn={sim.on}
        circleGeo={circleGeo}
        discGeo={discGeo}
        domeGeo={domeGeo}
        reducedMotion={reducedMotion}
      />
      <EffectSet
        side="b"
        sideIndex={1}
        radii={rB}
        px={px}
        simOn={sim.on}
        circleGeo={circleGeo}
        discGeo={discGeo}
        domeGeo={domeGeo}
        reducedMotion={reducedMotion}
      />

      {/* Luminous energy core at Ground Zero */}
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#7CEBFF" transparent opacity={0.35} depthWrite={false} />
      </mesh>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={10}
        maxDistance={42}
        minPolarAngle={0.12}
        maxPolarAngle={Math.PI / 2 - 0.12}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.45}
      />
    </>
  );
}

export function Blast3DCanvas({ rA, rB, px, scaleLabels, hiroRadiusPx, sim, reducedMotion, ariaLabel }) {
  const controlsRef = useRef();

  const handleResetView = () => {
    if (!controlsRef.current) return;
    const ctrl = controlsRef.current;
    ctrl.object.position.set(10.5, 18.0, 12.5);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  };

  return (
    <div
      className="sim3d-box"
      tabIndex={0}
      role="img"
      aria-label={ariaLabel}
      onDoubleClick={handleResetView}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [10.5, 18.0, 12.5], fov: 40, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: true }}
      >
        <BlastScene
          rA={rA}
          rB={rB}
          px={px}
          scaleLabels={scaleLabels}
          hiroRadiusPx={hiroRadiusPx}
          sim={sim}
          reducedMotion={reducedMotion}
          controlsRef={controlsRef}
        />
      </Canvas>
    </div>
  );
}
