"use client";

import * as THREE from "three";

export type ModelProps = { color: string; selected: boolean };

const wood = { color: "#5c4636", roughness: 0.72, metalness: 0.05 };
const darkWood = { color: "#3a2f28", roughness: 0.68, metalness: 0.04 };
const fabric = (c: string) => ({ color: c, roughness: 0.88, metalness: 0 });
const metal = { color: "#8a8a8a", roughness: 0.28, metalness: 0.85 };
const chrome = { color: "#c8c8c8", roughness: 0.18, metalness: 0.95 };
const marble = { color: "#e8e2d8", roughness: 0.35, metalness: 0.08 };
const glass = {
  color: "#c5d4e0",
  roughness: 0.05,
  metalness: 0.15,
  transparent: true,
  opacity: 0.35,
};
const linen = { color: "#f3eee6", roughness: 0.92, metalness: 0 };

function Glow() {
  return (
    <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.95, 1.15, 48]} />
      <meshBasicMaterial color="#A68B5B" transparent opacity={0.55} />
    </mesh>
  );
}

function Leg({
  pos,
  h = 0.4,
  r = 0.025,
  kind = "metal",
}: {
  pos: [number, number, number];
  h?: number;
  r?: number;
  kind?: "metal" | "wood";
}) {
  return (
    <mesh position={pos} castShadow>
      <cylinderGeometry args={[r, r * 0.9, h, 10]} />
      <meshStandardMaterial {...(kind === "metal" ? metal : darkWood)} />
    </mesh>
  );
}

export function SofaModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[2.25, 0.14, 0.95]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.32, 0.02]} castShadow>
        <boxGeometry args={[2.15, 0.28, 0.85]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.62, -0.34]} castShadow>
        <boxGeometry args={[2.15, 0.55, 0.18]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[-1.02, 0.48, 0.05]} castShadow>
        <boxGeometry args={[0.16, 0.38, 0.78]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[1.02, 0.48, 0.05]} castShadow>
        <boxGeometry args={[0.16, 0.38, 0.78]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {[-0.52, 0.52].map((x) => (
        <mesh key={x} position={[x, 0.5, 0.06]} castShadow>
          <boxGeometry args={[0.9, 0.14, 0.62]} />
          <meshStandardMaterial {...linen} />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function SectionalModel({ color, selected }: ModelProps) {
  return (
    <group>
      <group position={[-0.55, 0, 0]}>
        <SofaModel color={color} selected={false} />
      </group>
      <mesh position={[0.85, 0.32, 0.55]} castShadow>
        <boxGeometry args={[0.9, 0.28, 1.4]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[1.22, 0.48, 0.55]} castShadow>
        <boxGeometry args={[0.16, 0.38, 1.35]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0.85, 0.62, -0.05]} castShadow>
        <boxGeometry args={[0.9, 0.55, 0.16]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function LoveseatModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[1.45, 0.26, 0.8]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.58, -0.3]} castShadow>
        <boxGeometry args={[1.45, 0.5, 0.16]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.45, 0]} castShadow>
          <boxGeometry args={[0.14, 0.32, 0.72]} />
          <meshStandardMaterial {...fabric(color)} />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function CoffeeTableModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.25, 0.04, 0.7]} />
        <meshStandardMaterial {...glass} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[1.15, 0.03, 0.6]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      {(
        [
          [-0.5, 0.2, -0.26],
          [0.5, 0.2, -0.26],
          [-0.5, 0.2, 0.26],
          [0.5, 0.2, 0.26],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.38} />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function AccentChairModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[0.72, 0.14, 0.7]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.72, -0.26]} castShadow>
        <boxGeometry args={[0.72, 0.58, 0.12]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, 0.52, 0.02]} castShadow>
          <boxGeometry args={[0.08, 0.22, 0.55]} />
          <meshStandardMaterial {...fabric(color)} />
        </mesh>
      ))}
      {(
        [
          [-0.28, 0.16, -0.28],
          [0.28, 0.16, -0.28],
          [-0.28, 0.16, 0.28],
          [0.28, 0.16, 0.28],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.32} r={0.022} />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function TVStandModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[1.7, 0.48, 0.42]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.28, 0.2]}>
          <boxGeometry args={[0.65, 0.32, 0.02]} />
          <meshStandardMaterial color="#2a2420" roughness={0.55} />
        </mesh>
      ))}
      <mesh position={[0, 0.28, 0.22]}>
        <boxGeometry args={[0.12, 0.04, 0.02]} />
        <meshStandardMaterial color={color} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.05, -0.02]} castShadow>
        <boxGeometry args={[1.5, 0.85, 0.05]} />
        <meshStandardMaterial color="#111" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.05, 0.01]}>
        <planeGeometry args={[1.38, 0.75]} />
        <meshStandardMaterial
          color="#1a2330"
          emissive={color}
          emissiveIntensity={0.25}
        />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function BookshelfModel({ color, selected }: ModelProps) {
  const bookColors = [color, "#8B4513", "#2c4a6e", "#6b3a3a", "#4a5c3a"];
  return (
    <group>
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[1.15, 2, 0.32]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {[0.35, 0.8, 1.25, 1.7].map((y) => (
        <mesh key={y} position={[0, y, 0.01]}>
          <boxGeometry args={[1.05, 0.03, 0.28]} />
          <meshStandardMaterial {...darkWood} />
        </mesh>
      ))}
      {[0.5, 0.95, 1.4].flatMap((y, row) =>
        [-0.35, -0.12, 0.12, 0.35].map((x, i) => (
          <mesh key={`${y}-${x}`} position={[x, y, 0.04]} castShadow>
            <boxGeometry args={[0.16, 0.26 + (i % 3) * 0.04, 0.18]} />
            <meshStandardMaterial
              color={bookColors[(row + i) % bookColors.length]}
              roughness={0.75}
            />
          </mesh>
        ))
      )}
      {selected && <Glow />}
    </group>
  );
}

export function FloorLampModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.06, 20]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.7, 12]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 1.78, 0]} castShadow>
        <coneGeometry args={[0.32, 0.38, 20, 1, true]} />
        <meshStandardMaterial
          color={color}
          side={THREE.DoubleSide}
          roughness={0.85}
        />
      </mesh>
      <pointLight
        position={[0, 1.55, 0]}
        intensity={1.1}
        distance={5.5}
        color="#fff4d6"
      />
      <mesh position={[0, 1.58, 0]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial
          color="#fff8e7"
          emissive="#fff1c1"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function RugModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} receiveShadow>
        <planeGeometry args={[3.2, 2.2]} />
        <meshStandardMaterial color={color} roughness={0.98} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.85, 0.95, 4]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.009, 0]}>
        <planeGeometry args={[2.9, 1.9]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.04} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function PlantModel({ selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.16, 0.36, 18]} />
        <meshStandardMaterial color="#8a6a4a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.06, 18]} />
        <meshStandardMaterial color="#6b5340" />
      </mesh>
      <mesh position={[0, 0.72, 0]} castShadow>
        <sphereGeometry args={[0.32, 18, 18]} />
        <meshStandardMaterial color="#3f6b4a" roughness={0.8} />
      </mesh>
      {[
        [0.18, 0.9, 0.1, 0.2],
        [-0.15, 0.85, -0.12, 0.18],
        [0.05, 1.0, -0.08, 0.16],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <sphereGeometry args={[r, 14, 14]} />
          <meshStandardMaterial
            color={i % 2 ? "#4f8058" : "#355f42"}
            roughness={0.85}
          />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function DiningTableModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.76, 0]} castShadow>
        <boxGeometry args={[2.05, 0.06, 1.15]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[1.9, 0.02, 1.0]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {(
        [
          [-0.88, 0.36, -0.48],
          [0.88, 0.36, -0.48],
          [-0.88, 0.36, 0.48],
          [0.88, 0.36, 0.48],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.72} r={0.035} kind="wood" />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function RoundTableModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.74, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.05, 32]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.02, 32]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.7, 16]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.05, 24]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function DiningChairModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.46, 0]} castShadow>
        <boxGeometry args={[0.46, 0.07, 0.46]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.78, -0.18]} castShadow>
        <boxGeometry args={[0.46, 0.58, 0.05]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {(
        [
          [-0.18, 0.22, -0.18],
          [0.18, 0.22, -0.18],
          [-0.18, 0.22, 0.18],
          [0.18, 0.22, 0.18],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.44} r={0.018} />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function DoubleBedModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[2.05, 0.28, 2.15]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.42, 0.05]} castShadow>
        <boxGeometry args={[1.95, 0.2, 1.95]} />
        <meshStandardMaterial {...linen} />
      </mesh>
      <mesh position={[0, 0.56, 0.08]} castShadow>
        <boxGeometry args={[1.9, 0.08, 1.85]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.68, -0.72]} castShadow>
          <boxGeometry args={[0.72, 0.16, 0.38]} />
          <meshStandardMaterial color="#faf7f2" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.85, -1.0]} castShadow>
        <boxGeometry args={[2.1, 0.85, 0.1]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function KingBedModel({ color, selected }: ModelProps) {
  return (
    <group scale={[1.15, 1, 1.05]}>
      <DoubleBedModel color={color} selected={selected} />
    </group>
  );
}

export function SingleBedModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.15, 0.25, 2.05]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.05, 0.18, 1.9]} />
        <meshStandardMaterial {...linen} />
      </mesh>
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[1.0, 0.07, 1.8]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.65, -0.75]} castShadow>
        <boxGeometry args={[0.85, 0.18, 0.35]} />
        <meshStandardMaterial color="#faf7f2" />
      </mesh>
      <mesh position={[0, 0.75, -0.95]} castShadow>
        <boxGeometry args={[1.15, 0.7, 0.08]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function NightstandModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.52, 0.5, 0.42]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[0.56, 0.04, 0.46]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.3, 0.22]}>
        <boxGeometry args={[0.12, 0.03, 0.02]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function DresserModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.5, 0.9, 0.5]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {[0.2, 0.45, 0.7].map((y) => (
        <mesh key={y} position={[0, y, 0.26]}>
          <boxGeometry args={[1.35, 0.18, 0.02]} />
          <meshStandardMaterial {...darkWood} />
        </mesh>
      ))}
      {[0.2, 0.45, 0.7].map((y) => (
        <mesh key={`k-${y}`} position={[0, y, 0.28]}>
          <boxGeometry args={[0.14, 0.025, 0.02]} />
          <meshStandardMaterial color={color} metalness={0.55} />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function WardrobeModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[1.45, 2.2, 0.55]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      {[-0.36, 0.36].map((x) => (
        <mesh key={x} position={[x, 1.1, 0.28]}>
          <boxGeometry args={[0.68, 2.05, 0.03]} />
          <meshStandardMaterial {...wood} />
        </mesh>
      ))}
      <mesh position={[0, 1.1, 0.3]}>
        <boxGeometry args={[0.03, 2.05, 0.02]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {[-0.2, 0.2].map((x) => (
        <mesh key={`h-${x}`} position={[x, 1.1, 0.31]}>
          <boxGeometry args={[0.02, 0.18, 0.02]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function OfficeDeskModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.74, 0]} castShadow>
        <boxGeometry args={[1.65, 0.05, 0.8]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[1.5, 0.02, 0.68]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 0.35, 0]} castShadow>
          <boxGeometry args={[0.08, 0.7, 0.7]} />
          <meshStandardMaterial color="#1f1d1a" />
        </mesh>
      ))}
      <mesh position={[0.35, 0.78, -0.1]} castShadow>
        <boxGeometry args={[0.45, 0.02, 0.3]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0.35, 0.9, -0.22]} castShadow>
        <boxGeometry args={[0.4, 0.28, 0.02]} />
        <meshStandardMaterial
          color="#1a2330"
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function OfficeChairModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[0.55, 0.08, 0.55]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.78, -0.22]} castShadow>
        <boxGeometry args={[0.55, 0.55, 0.08]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.35, 12]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 5]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function ChaiseModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.85, 0.22, 1.75]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.55, -0.68]} castShadow>
        <boxGeometry args={[0.85, 0.5, 0.22]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[-0.36, 0.42, 0.05]} castShadow>
        <boxGeometry args={[0.12, 0.25, 1.15]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function SideTableModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.04, 28]} />
        <meshStandardMaterial {...marble} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.02, 28]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.42, 12]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function ConsoleTableModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[1.8, 0.05, 0.4]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[1.7, 0.02, 0.34]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {(
        [
          [-0.8, 0.38, -0.14],
          [0.8, 0.38, -0.14],
          [-0.8, 0.38, 0.14],
          [0.8, 0.38, 0.14],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.76} r={0.022} kind="wood" />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function SideboardModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[2.0, 0.8, 0.45]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.4, 0.23]}>
          <boxGeometry args={[0.85, 0.6, 0.02]} />
          <meshStandardMaterial {...darkWood} />
        </mesh>
      ))}
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[2.05, 0.04, 0.48]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function OttomanModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.7, 0.35, 0.7]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[0.72, 0.05, 0.72]} />
        <meshStandardMaterial {...linen} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function BenchModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.45, 0.08, 0.4]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {(
        [
          [-0.55, 0.2, -0.12],
          [0.55, 0.2, -0.12],
          [-0.55, 0.2, 0.12],
          [0.55, 0.2, 0.12],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.4} r={0.025} kind="wood" />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function BarStoolModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.07, 22]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.68, 10]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.35, 0]} castShadow rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.015, 8, 24]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 22]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function KitchenIslandModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[2.2, 0.9, 0.9]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[2.3, 0.07, 1]} />
        <meshStandardMaterial {...marble} />
      </mesh>
      <mesh position={[0.5, 0.96, 0.15]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.08, 16]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.45, 0.46]}>
        <boxGeometry args={[1.8, 0.08, 0.02]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function KitchenCabinetModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[2.4, 0.9, 0.6]} />
        <meshStandardMaterial color="#f0ebe3" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[2.45, 0.05, 0.65]} />
        <meshStandardMaterial {...marble} />
      </mesh>
      {[-0.8, 0, 0.8].map((x) => (
        <mesh key={x} position={[x, 0.45, 0.31]}>
          <boxGeometry args={[0.7, 0.7, 0.02]} />
          <meshStandardMaterial color="#e6e0d6" />
        </mesh>
      ))}
      <mesh position={[0, 0.45, 0.32]}>
        <boxGeometry args={[2.2, 0.04, 0.015]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function FridgeModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[0.75, 1.9, 0.7]} />
        <meshStandardMaterial color="#e8e8e6" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.35, 0.36]}>
        <boxGeometry args={[0.68, 0.85, 0.02]} />
        <meshStandardMaterial color="#dcdcd8" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.5, 0.36]}>
        <boxGeometry args={[0.68, 0.75, 0.02]} />
        <meshStandardMaterial color="#dcdcd8" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0.28, 1.35, 0.38]}>
        <boxGeometry args={[0.03, 0.5, 0.03]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 1.85, 0.1]}>
        <boxGeometry args={[0.5, 0.04, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function SinkModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.8, 0.9, 0.55]} />
        <meshStandardMaterial color="#f2efe9" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[0.85, 0.05, 0.6]} />
        <meshStandardMaterial {...marble} />
      </mesh>
      <mesh position={[0, 0.88, 0.05]}>
        <boxGeometry args={[0.45, 0.12, 0.32]} />
        <meshStandardMaterial color="#dce3ea" metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.05, -0.05]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.25, 10]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 1.15, 0.05]} rotation={[Math.PI / 2.5, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 10]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.5, 0.28]}>
        <boxGeometry args={[0.5, 0.06, 0.02]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function PartitionModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[0.1, 2, 2.2]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {[-0.6, 0, 0.6].map((z) => (
        <mesh key={z} position={[0.03, 1, z]}>
          <boxGeometry args={[0.03, 1.7, 0.06]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function ReceptionDeskModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[2.4, 1.1, 0.7]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 1.12, 0]} castShadow>
        <boxGeometry args={[2.5, 0.05, 0.75]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.7, 0.36]}>
        <boxGeometry args={[2.2, 0.1, 0.03]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function VanityModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.2, 0.8, 0.5]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <boxGeometry args={[1.25, 0.05, 0.55]} />
        <meshStandardMaterial {...marble} />
      </mesh>
      <mesh position={[0, 1.45, -0.18]} castShadow>
        <boxGeometry args={[0.95, 1.05, 0.04]} />
        <meshStandardMaterial {...glass} opacity={0.55} />
      </mesh>
      <mesh position={[0, 0.4, 0.26]}>
        <boxGeometry args={[0.8, 0.06, 0.02]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function BathtubModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.32, 0]} castShadow>
        <boxGeometry args={[1.75, 0.5, 0.8]} />
        <meshStandardMaterial color="#f4f1eb" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.48, 0]}>
        <boxGeometry args={[1.5, 0.22, 0.55]} />
        <meshStandardMaterial
          color="#c5d8e8"
          transparent
          opacity={0.4}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0.65, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.22, 12]} />
        <meshStandardMaterial color={color} metalness={0.7} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function ToiletModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.22, 0.05]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.5]} />
        <meshStandardMaterial color="#f4f1eb" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.45, 0.05]} castShadow>
        <boxGeometry args={[0.38, 0.08, 0.45]} />
        <meshStandardMaterial color="#faf8f4" />
      </mesh>
      <mesh position={[0, 0.55, -0.28]} castShadow>
        <boxGeometry args={[0.42, 0.55, 0.18]} />
        <meshStandardMaterial color="#f4f1eb" />
      </mesh>
      <mesh position={[0, 0.82, -0.28]}>
        <boxGeometry args={[0.2, 0.04, 0.08]} />
        <meshStandardMaterial color={color} metalness={0.4} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function ShowerModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 1.05, -0.45]} castShadow>
        <boxGeometry args={[1.1, 2.1, 0.06]} />
        <meshStandardMaterial {...glass} opacity={0.25} />
      </mesh>
      <mesh position={[-0.52, 1.05, 0]} castShadow>
        <boxGeometry args={[0.06, 2.1, 0.9]} />
        <meshStandardMaterial {...glass} opacity={0.25} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[1.1, 0.04, 0.9]} />
        <meshStandardMaterial color="#e8e4dc" />
      </mesh>
      <mesh position={[0.35, 1.9, -0.3]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0.35, 1.7, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
        <meshStandardMaterial color={color} metalness={0.6} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

/** Fits wall local space: X = through wall, Z = along wall */
export function DoorModel({ color, selected }: ModelProps) {
  return (
    <group>
      {/* Side jambs */}
      <mesh position={[0, 1.05, -0.46]} castShadow>
        <boxGeometry args={[0.14, 2.1, 0.08]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 1.05, 0.46]} castShadow>
        <boxGeometry args={[0.14, 2.1, 0.08]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      {/* Header */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <boxGeometry args={[0.14, 0.1, 1.0]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      {/* Door leaf (slightly open into room) */}
      <mesh position={[0.35, 1.0, -0.2]} castShadow rotation={[0, -0.9, 0]}>
        <boxGeometry args={[0.05, 2.0, 0.85]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0.38, 1.0, 0.05]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color={color} metalness={0.7} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function WindowModel({ color, selected }: ModelProps) {
  return (
    <group>
      {/* Frame in wall plane */}
      <mesh position={[0, 1.45, 0]} castShadow>
        <boxGeometry args={[0.14, 1.25, 1.4]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.04, 1.05, 1.2]} />
        <meshStandardMaterial {...glass} opacity={0.4} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.05, 1.05, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.05, 0.04, 1.2]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function PendantLightModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 2.3, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.8, 8]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 1.8, 0]} castShadow>
        <sphereGeometry args={[0.22, 20, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      <pointLight
        position={[0, 1.75, 0]}
        intensity={1.3}
        distance={5}
        color="#fff2d0"
      />
      {selected && <Glow />}
    </group>
  );
}

export function DeskLampModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.14, 0.04, 16]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow rotation={[0, 0, 0.4]}>
        <cylinderGeometry args={[0.015, 0.015, 0.35, 8]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0.12, 0.38, 0]} castShadow rotation={[0, 0, -0.8]}>
        <cylinderGeometry args={[0.015, 0.015, 0.28, 8]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0.22, 0.42, 0]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.1, 0.14, 16, 1, true]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0.28, 0.4, 0]} intensity={0.7} distance={2.5} />
      {selected && <Glow />}
    </group>
  );
}

export function WallArtModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[1.2, 0.9, 0.05]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 1.3, 0.03]}>
        <planeGeometry args={[1.05, 0.75]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.3, 0.035]}>
        <planeGeometry args={[0.7, 0.45]} />
        <meshBasicMaterial color="#f5f0e6" transparent opacity={0.25} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function FireplaceModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[1.6, 1.4, 0.45]} />
        <meshStandardMaterial color="#4a4540" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.55, 0.12]}>
        <boxGeometry args={[1.0, 0.7, 0.25]} />
        <meshStandardMaterial color="#1a1512" />
      </mesh>
      <mesh position={[0, 0.4, 0.2]}>
        <boxGeometry args={[0.7, 0.25, 0.1]} />
        <meshStandardMaterial
          color="#e07030"
          emissive="#ff6a20"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow>
        <boxGeometry args={[1.7, 0.12, 0.5]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function MirrorModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 1.2, 0]} castShadow>
        <boxGeometry args={[0.9, 1.5, 0.06]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.2, 0.02]}>
        <planeGeometry args={[0.75, 1.35]} />
        <meshStandardMaterial
          color="#d8e4ee"
          metalness={0.7}
          roughness={0.05}
        />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function AcUnitModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 2.2, 0]} castShadow>
        <boxGeometry args={[1.1, 0.28, 0.25]} />
        <meshStandardMaterial color="#f0f0ee" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 2.15, 0.13]}>
        <boxGeometry args={[0.9, 0.08, 0.02]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[0.4, 2.22, 0.13]}>
        <boxGeometry args={[0.12, 0.04, 0.02]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function KidsBedModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.15, 0.22, 1.75]} />
        <meshStandardMaterial {...darkWood} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[1.05, 0.16, 1.6]} />
        <meshStandardMaterial {...linen} />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.0, 0.07, 1.5]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.68, -0.78]} castShadow>
        <boxGeometry args={[1.15, 0.5, 0.08]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function CribModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[1.3, 0.12, 0.7]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {[-0.6, 0.6].map((x) => (
        <mesh key={`x-${x}`} position={[x, 0.55, 0]} castShadow>
          <boxGeometry args={[0.05, 0.7, 0.7]} />
          <meshStandardMaterial {...wood} />
        </mesh>
      ))}
      {[-0.3, 0.3].map((z) => (
        <mesh key={`z-${z}`} position={[0, 0.55, z]} castShadow>
          <boxGeometry args={[1.25, 0.7, 0.05]} />
          <meshStandardMaterial {...wood} />
        </mesh>
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function PlayTableModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.1, 0.06, 0.7]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {(
        [
          [-0.45, 0.22, -0.25],
          [0.45, 0.22, -0.25],
          [-0.45, 0.22, 0.25],
          [0.45, 0.22, 0.25],
        ] as [number, number, number][]
      ).map((p, i) => (
        <Leg key={i} pos={p} h={0.44} r={0.028} kind="wood" />
      ))}
      {selected && <Glow />}
    </group>
  );
}

export function ToyBoxModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.8, 0.5, 0.55]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.84, 0.06, 0.58]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function BeanBagModel({ color, selected }: ModelProps) {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow scale={[1, 0.72, 1]}>
        <sphereGeometry args={[0.45, 24, 18]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      <mesh position={[0, 0.42, 0.05]} castShadow scale={[0.7, 0.35, 0.7]}>
        <sphereGeometry args={[0.35, 20, 14]} />
        <meshStandardMaterial {...fabric(color)} />
      </mesh>
      {selected && <Glow />}
    </group>
  );
}

export function renderFurnitureModel(type: string, props: ModelProps) {
  switch (type) {
    case "Sofa":
      return <SofaModel {...props} />;
    case "Sectional":
      return <SectionalModel {...props} />;
    case "Loveseat":
      return <LoveseatModel {...props} />;
    case "Coffee Table":
      return <CoffeeTableModel {...props} />;
    case "Accent Chair":
      return <AccentChairModel {...props} />;
    case "TV Stand":
      return <TVStandModel {...props} />;
    case "Bookshelf":
      return <BookshelfModel {...props} />;
    case "Floor Lamp":
      return <FloorLampModel {...props} />;
    case "Rug":
      return <RugModel {...props} />;
    case "Plant":
      return <PlantModel {...props} />;
    case "Dining Table":
      return <DiningTableModel {...props} />;
    case "Round Table":
      return <RoundTableModel {...props} />;
    case "Dining Chair":
      return <DiningChairModel {...props} />;
    case "Double Bed":
      return <DoubleBedModel {...props} />;
    case "King Bed":
      return <KingBedModel {...props} />;
    case "Single Bed":
      return <SingleBedModel {...props} />;
    case "Nightstand":
      return <NightstandModel {...props} />;
    case "Dresser":
      return <DresserModel {...props} />;
    case "Wardrobe":
      return <WardrobeModel {...props} />;
    case "Office Desk":
      return <OfficeDeskModel {...props} />;
    case "Office Chair":
      return <OfficeChairModel {...props} />;
    case "Chaise":
      return <ChaiseModel {...props} />;
    case "Side Table":
      return <SideTableModel {...props} />;
    case "Console Table":
      return <ConsoleTableModel {...props} />;
    case "Sideboard":
      return <SideboardModel {...props} />;
    case "Ottoman":
      return <OttomanModel {...props} />;
    case "Bench":
      return <BenchModel {...props} />;
    case "Bar Stool":
      return <BarStoolModel {...props} />;
    case "Kitchen Island":
      return <KitchenIslandModel {...props} />;
    case "Kitchen Cabinet":
      return <KitchenCabinetModel {...props} />;
    case "Fridge":
      return <FridgeModel {...props} />;
    case "Sink":
      return <SinkModel {...props} />;
    case "Partition":
      return <PartitionModel {...props} />;
    case "Reception Desk":
      return <ReceptionDeskModel {...props} />;
    case "Vanity":
      return <VanityModel {...props} />;
    case "Bathtub":
      return <BathtubModel {...props} />;
    case "Toilet":
      return <ToiletModel {...props} />;
    case "Shower":
      return <ShowerModel {...props} />;
    case "Door":
      return <DoorModel {...props} />;
    case "Window":
      return <WindowModel {...props} />;
    case "Pendant Light":
      return <PendantLightModel {...props} />;
    case "Wall Art":
      return <WallArtModel {...props} />;
    case "Fireplace":
      return <FireplaceModel {...props} />;
    case "Mirror":
      return <MirrorModel {...props} />;
    case "AC Unit":
      return <AcUnitModel {...props} />;
    case "Kids Bed":
      return <KidsBedModel {...props} />;
    case "Crib":
      return <CribModel {...props} />;
    case "Play Table":
      return <PlayTableModel {...props} />;
    case "Toy Box":
      return <ToyBoxModel {...props} />;
    case "Bean Bag":
      return <BeanBagModel {...props} />;
    default:
      return (
        <mesh castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={props.color} />
        </mesh>
      );
  }
}
