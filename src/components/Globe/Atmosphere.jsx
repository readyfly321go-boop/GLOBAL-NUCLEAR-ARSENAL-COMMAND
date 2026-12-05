import { useMemo } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uSunDir;
  uniform float uIntensity;
  uniform float uPower;

  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(0.0, dot(viewDir, normalize(vNormal))), uPower);
    // Modulate slightly by sun direction so day limb is brighter than night limb
    float sunFactor = smoothstep(-0.35, 0.75, dot(normalize(vWorldPos), normalize(uSunDir)));
    float alpha = fresnel * uIntensity * mix(0.32, 1.0, sunFactor);
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.85));
  }
`;

export function Atmosphere({ sunDirection = [5, 2.5, 4] }) {
  const innerMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uColor: { value: new THREE.Color('#3FD8EA') },
          uSunDir: { value: new THREE.Vector3(...sunDirection).normalize() },
          uIntensity: { value: 0.72 },
          uPower: { value: 3.6 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    []
  );

  const outerMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: /* glsl */ `
          varying vec3 vNormal;
          varying vec3 vWorldPos;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          varying vec3 vNormal;
          varying vec3 vWorldPos;
          void main() {
            vec3 viewDir = normalize(cameraPosition - vWorldPos);
            float rim = pow(clamp(0.65 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 2.8);
            gl_FragColor = vec4(uColor, rim * 0.28);
          }
        `,
        uniforms: {
          uColor: { value: new THREE.Color('#1D7FA8') },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.BackSide,
      }),
    []
  );

  return (
    <group>
      <mesh material={innerMat} raycast={() => null}>
        <sphereGeometry args={[1.018, 64, 48]} />
      </mesh>
      <mesh material={outerMat} raycast={() => null}>
        <sphereGeometry args={[1.075, 48, 36]} />
      </mesh>
    </group>
  );
}
