import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mesh as topoMesh, feature as topoFeature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { COUNTRY_GEO, ISO_TO_COUNTRY_ID, latLonToArray } from '../../data/countryGeo.js';
import { NUCLEAR_DATA } from '../../data/nuclearData.js';

function coordsToLineSegments(rings, radius) {
  const positions = [];
  for (const ring of rings) {
    for (let i = 0; i < ring.length - 1; i++) {
      const [lon1, lat1] = ring[i];
      const [lon2, lat2] = ring[i + 1];
      // Skip antimeridian wrap artifacts
      if (Math.abs(lon1 - lon2) > 180) continue;
      const p1 = latLonToArray(lat1, lon1, radius);
      const p2 = latLonToArray(lat2, lon2, radius);
      positions.push(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

function extractRings(geom) {
  const rings = [];
  if (!geom) return rings;
  if (geom.type === 'Polygon') {
    for (const r of geom.coordinates) rings.push(r);
  } else if (geom.type === 'MultiPolygon') {
    for (const poly of geom.coordinates) {
      for (const r of poly) rings.push(r);
    }
  } else if (geom.type === 'MultiLineString') {
    for (const line of geom.coordinates) rings.push(line);
  } else if (geom.type === 'LineString') {
    rings.push(geom.coordinates);
  }
  return rings;
}

function CountryPin({ country, geo, isSelected, onSelect, reducedMotion }) {
  const pulseRef = useRef();
  const pos = useMemo(() => latLonToArray(geo.marker[0], geo.marker[1], 1.012), [geo]);
  const normal = useMemo(() => new THREE.Vector3(...pos).normalize(), [pos]);
  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    return q;
  }, [normal]);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    if (isSelected && !reducedMotion) {
      const t = (clock.getElapsedTime() * 1.1) % 1;
      const s = 1 + t * 2.2;
      pulseRef.current.scale.set(s, s, 1);
      pulseRef.current.material.opacity = (1 - t) * 0.75;
    } else {
      pulseRef.current.scale.set(1, 1, 1);
      pulseRef.current.material.opacity = 0;
    }
  });

  const pinColor = isSelected ? '#3FD8EA' : geo.color || '#F2A154';

  return (
    <group position={pos} quaternion={quaternion}>
      {/* Clickable hit target */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(country.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      >
        <cylinderGeometry args={[0.036, 0.036, 0.04, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Surface base dot */}
      <mesh raycast={() => null}>
        <sphereGeometry args={[isSelected ? 0.015 : 0.01, 12, 12]} />
        <meshBasicMaterial color={pinColor} />
      </mesh>

      {/* Vertical tactical stem */}
      <mesh position={[0, isSelected ? 0.028 : 0.014, 0]} raycast={() => null}>
        <cylinderGeometry args={[0.0018, 0.0018, isSelected ? 0.056 : 0.028, 6]} />
        <meshBasicMaterial color={pinColor} transparent opacity={isSelected ? 0.95 : 0.6} />
      </mesh>

      {/* Pulse ring on surface */}
      <mesh
        ref={pulseRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.002, 0]}
        raycast={() => null}
      >
        <ringGeometry args={[0.016, 0.022, 24]} />
        <meshBasicMaterial color="#3FD8EA" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function SelectedCallout({ selectedCountry }) {
  const country = NUCLEAR_DATA.find((c) => c.id === selectedCountry);
  const geo = COUNTRY_GEO[selectedCountry];

  const texture = useMemo(() => {
    if (!country) return null;
    const c = document.createElement('canvas');
    c.width = 320;
    c.height = 88;
    const g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);

    // Dark glass pill
    g.fillStyle = 'rgba(6, 11, 18, 0.9)';
    g.strokeStyle = 'rgba(63, 216, 234, 0.85)';
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(8, 8, c.width - 16, c.height - 16, 10);
    g.fill();
    g.stroke();

    g.font = '800 32px monospace';
    g.fillStyle = '#3FD8EA';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(country.id, 28, c.height / 2 + 1);

    g.font = '700 30px monospace';
    g.fillStyle = '#E8EEF4';
    g.textAlign = 'right';
    g.fillText(country.stockpile, c.width - 28, c.height / 2 + 1);

    const tx = new THREE.CanvasTexture(c);
    tx.needsUpdate = true;
    return tx;
  }, [country]);

  useEffect(() => () => texture?.dispose(), [texture]);

  if (!country || !geo || !texture) return null;
  const pos = latLonToArray(geo.marker[0], geo.marker[1], 1.11);

  return (
    <sprite position={pos} scale={[0.34, 0.095, 1]} raycast={() => null}>
      <spriteMaterial map={texture} transparent depthWrite={false} depthTest={false} />
    </sprite>
  );
}

export function CountryBorders({ selectedCountry, onSelectCountry, reducedMotion }) {
  const { globalGeo, stateGeos } = useMemo(() => {
    const bordersMesh = topoMesh(worldAtlas, worldAtlas.objects.countries);
    const globalGeo = coordsToLineSegments(extractRings(bordersMesh), 1.002);

    const countriesFeat = topoFeature(worldAtlas, worldAtlas.objects.countries);
    const stateGeos = {};
    for (const feat of countriesFeat.features) {
      const idStr = String(feat.id).padStart(3, '0');
      const cid = ISO_TO_COUNTRY_ID[idStr];
      if (cid) {
        stateGeos[cid] = coordsToLineSegments(extractRings(feat.geometry), 1.004);
      }
    }
    return { globalGeo, stateGeos };
  }, []);

  return (
    <group>
      {/* All world borders */}
      <lineSegments geometry={globalGeo} raycast={() => null}>
        <lineBasicMaterial color="#2C5E7E" transparent opacity={0.44} />
      </lineSegments>

      {/* Nuclear-armed state border highlights */}
      {Object.entries(stateGeos).map(([cid, geo]) => {
        const active = cid === selectedCountry;
        return (
          <lineSegments key={cid} geometry={geo} raycast={() => null}>
            <lineBasicMaterial
              color={active ? '#3FD8EA' : '#588DAE'}
              transparent
              opacity={active ? 0.95 : 0.35}
            />
          </lineSegments>
        );
      })}

      {/* Interactive pins for all 9 nuclear-armed states */}
      {NUCLEAR_DATA.map((c) => {
        const geo = COUNTRY_GEO[c.id];
        if (!geo) return null;
        return (
          <CountryPin
            key={c.id}
            country={c}
            geo={geo}
            isSelected={c.id === selectedCountry}
            onSelect={onSelectCountry}
            reducedMotion={reducedMotion}
          />
        );
      })}

      {/* Single persistent callout avoids R3F Html unmount race */}
      <SelectedCallout selectedCountry={selectedCountry} />
    </group>
  );
}
