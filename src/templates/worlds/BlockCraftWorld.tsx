"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import { Download, Gem, Gift, Sparkles } from "lucide-react";
import { detectWebGLSupport } from "@/engine/quality";
import { downloadSouvenirPng } from "@/lib/souvenir";
import { OpenWhenDeck } from "@/components/worlds/OpenWhenDeck";
import { MiniQuizCard } from "@/components/worlds/MiniQuizCard";
import { PersonalCouponBook } from "@/components/worlds/PersonalCouponBook";

function VoxelIsland({ cakeCrafted }: { cakeCrafted: boolean }) {
  const islandRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (islandRef.current) {
      islandRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.22;
    }
  });

  const blocks: Array<[number, number, number, string]> = [];
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      blocks.push([x, 0, z, Math.abs(x) === 2 && z === 2 ? "#4FC3F7" : "#56AB56"]);
      blocks.push([x, -1, z, "#795548"]);
    }
  }

  return (
    <group ref={islandRef} position={[0, -0.3, 0]}>
      {blocks.map(([x, y, z, col], i) => (
        <mesh key={i} position={[x * 0.72, y * 0.72, z * 0.72]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 0.7, 0.7]} />
          <meshStandardMaterial color={col} roughness={0.75} />
        </mesh>
      ))}
      {/* Voxel Tree */}
      <mesh position={[-1.4, 0.75, -1.2]} castShadow>
        <boxGeometry args={[0.45, 1.0, 0.45]} />
        <meshStandardMaterial color="#6D4C41" />
      </mesh>
      <mesh position={[-1.4, 1.45, -1.2]} castShadow>
        <boxGeometry args={[1.3, 0.85, 1.3]} />
        <meshStandardMaterial color="#388E3C" />
      </mesh>
      {/* Glowing Crystal */}
      <mesh position={[1.4, 0.85, -1.1]} rotation={[0.2, 0.7, 0.1]}>
        <boxGeometry args={[0.45, 0.9, 0.45]} />
        <meshStandardMaterial color="#80DEEA" emissive="#26C6DA" emissiveIntensity={1.1} />
      </mesh>
      {/* Crafted Voxel Birthday Cake */}
      {cakeCrafted && (
        <group position={[0, 0.6, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.1, 0.55, 1.1]} />
            <meshStandardMaterial color="#FFF3E0" />
          </mesh>
          <mesh position={[0, 0.34, 0]}>
            <boxGeometry args={[1.14, 0.16, 1.14]} />
            <meshStandardMaterial color="#F48FB1" />
          </mesh>
          <mesh position={[0, 0.58, 0]}>
            <boxGeometry args={[0.14, 0.36, 0.14]} />
            <meshStandardMaterial color="#FFD54F" emissive="#FF9800" emissiveIntensity={1.8} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function BlockCraftWorld({
  recipientName = "Aarav",
  senderName = "Maya",
}: {
  recipientName?: string;
  senderName?: string;
}) {
  const [webglOk] = useState(() => detectWebGLSupport());
  const [chests, setChests] = useState<boolean[]>([false, false, false]);
  const [crystals, setCrystals] = useState(0);
  const [cakeCrafted, setCakeCrafted] = useState(false);

  const CHEST_NOTES = [
    "You bring the brightest energy to every server we join.",
    "Thanks for every laugh, late night, and unforgettable adventure.",
    "Best teammate in the whole block world — happy birthday!",
  ];

  return (
    <div className="min-h-screen bg-[#1B3A26] text-[#F1F8E9]">
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#0E2014] pb-6">
          <div>
            <span className="inline-block border-2 border-[#0E2014] bg-[#4C9F56] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-white">
              BlockCraft · Voxel World
            </span>
            <h1 className="mt-3 font-mono text-4xl font-black uppercase tracking-tight sm:text-5xl">
              {recipientName}&apos;s Birthday Village
            </h1>
          </div>
          <div className="flex items-center gap-3 font-mono text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 border-2 border-[#80DEEA] bg-[#0E2014] px-3.5 py-1.5 text-[#80DEEA]">
              <Gem className="h-4 w-4" /> Crystals: {crystals}/3
            </span>
          </div>
        </div>

        {/* 3D Voxel Island */}
        <div className="mt-8 h-[380px] overflow-hidden border-4 border-[#0E2014] bg-[linear-gradient(180deg,#59B4E5,#9EE2F8_65%,#C8F0FA)] shadow-[8px_8px_0_#0E2014]">
          {webglOk ? (
            <Canvas shadows dpr={[1, 1.5]} camera={{ position: [4.2, 3.8, 5.2], fov: 40 }}>
              <ambientLight intensity={0.85} />
              <directionalLight position={[5, 8, 5]} intensity={1.35} castShadow />
              <VoxelIsland cakeCrafted={cakeCrafted} />
              <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI * 0.48} />
            </Canvas>
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-lg font-bold text-[#1B3A26]">
              Voxel Village Ready! Open treasure chests below.
            </div>
          )}
        </div>

        {/* Treasure Chests */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CHEST_NOTES.map((note, idx) => {
            const opened = chests[idx];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!opened) {
                    setChests((prev) => prev.map((v, i) => (i === idx ? true : v)));
                    setCrystals((c) => Math.min(3, c + 1));
                  }
                }}
                className={`border-4 border-[#0E2014] p-6 text-left shadow-[6px_6px_0_#0E2014] transition hover:-translate-y-1 ${
                  opened ? "bg-[#FFF8E1] text-[#3E2723]" : "bg-[#8D6E63] text-white"
                }`}
              >
                <Gift className="h-7 w-7" />
                <p className="mt-3 font-mono text-xs font-bold uppercase tracking-wider">
                  Memory Chest #{idx + 1}
                </p>
                <p className="mt-2 text-sm font-medium">
                  {opened ? note : "Tap to unlock memory crystal + note!"}
                </p>
              </button>
            );
          })}
        </div>

        {/* Cake Crafting Station */}
        <div className="mt-10 border-4 border-[#0E2014] bg-[#2D5A3B] p-8 text-center shadow-[8px_8px_0_#0E2014]">
          <h2 className="font-mono text-2xl font-black uppercase">
            {cakeCrafted ? "Birthday Cake Crafted! 🎉" : "Crafting Station"}
          </h2>
          <p className="mt-2 text-sm text-[#DCEDC8]">
            {cakeCrafted
              ? `Happy Birthday, ${recipientName}! Crafted with love by ${senderName}.`
              : "Collect memories or jump straight in to craft the voxel birthday cake on the island above."}
          </p>
          <button
            type="button"
            onClick={() => setCakeCrafted(true)}
            className="mt-5 inline-flex items-center gap-2 border-4 border-[#0E2014] bg-[#FFD54F] px-7 py-3 font-mono text-sm font-black uppercase text-[#1B3A26] shadow-[4px_4px_0_#0E2014] hover:bg-[#FFE082]"
          >
            <Sparkles className="h-4 w-4" />
            {cakeCrafted ? "Cake Placed on Island!" : "Craft Birthday Cake"}
          </button>
          <div className="mt-4">
            <button
              type="button"
              onClick={() =>
                downloadSouvenirPng({
                  title: "World Explorer Certificate",
                  subtitle: `${recipientName}'s Birthday Village`,
                  recipientName,
                  senderName,
                  badgeText: "BlockCraft · Certified Builder",
                  message: "Unlocked memory chests, collected glowing crystals, and crafted the birthday cake!",
                  bgStart: "#1B3A26",
                  bgEnd: "#388E3C",
                  accent: "#FFD54F",
                  filename: `blockcraft-${recipientName.toLowerCase()}.png`,
                })
              }
              className="inline-flex items-center gap-2 border-2 border-[#FFD54F] bg-[#0E2014] px-5 py-2 font-mono text-xs font-bold uppercase text-[#FFD54F] hover:bg-[#1B3A26]"
            >
              <Download className="h-3.5 w-3.5" /> Download Explorer Certificate
            </button>
          </div>
        </div>

        <div className="mt-12 space-y-10">
          <OpenWhenDeck
            heading="Open When Treasure Notes"
            cardClassName="border-4 border-[#0E2014] bg-[#2D5A3B] text-[#F1F8E9] shadow-[5px_5px_0_#0E2014] hover:bg-[#386E49]"
          />
          <MiniQuizCard className="border-4 border-[#0E2014] bg-[#0E2014] p-6 text-[#F1F8E9]" />
          <PersonalCouponBook
            senderName={senderName}
            className="border-4 border-dashed border-[#FFD54F] bg-[#2D5A3B] p-5 text-left text-[#F1F8E9]"
          />
        </div>
      </section>
    </div>
  );
}
