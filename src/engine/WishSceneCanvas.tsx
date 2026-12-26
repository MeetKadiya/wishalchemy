"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import type { TemplateDefinition } from "@/templates/types";
import type { PhotoItemInput } from "@/lib/validation";
import {
  QUALITY_PRESETS,
  type QualityMode,
  detectWebGLSupport,
  resolveQuality,
} from "@/engine/quality";
import { CameraRig } from "./components/CameraRig";
import { ParticleField } from "./components/ParticleField";
import { PhotoFrame3D } from "./components/PhotoFrame3D";
import {
  BirthdayRoomScene,
  BlowCandlesScene,
  NewYearCountdownScene,
  SurpriseBoxScene,
  TrophyStageScene,
} from "./scenes/CelebrationScenes";
import {
  FloatingEnvelopesScene,
  InterlockingRingsScene,
  LoveUniverseScene,
  MemoryTimelineScene,
  RoseGardenScene,
} from "./scenes/RomanticScenes";
import {
  ChristmasVillageScene,
  DiwaliLightsScene,
  FriendshipStarsScene,
  GratitudeGardenScene,
  HeartRepairScene,
  MemoryUniverseScene,
  MoonlitMissYouScene,
  TeddyApologyScene,
  WaxLetterScene,
} from "./scenes/EmotionAndFestivalScenes";

interface WishSceneCanvasProps {
  template: TemplateDefinition;
  sceneIndex?: number;
  accentOverride?: string;
  photos?: PhotoItemInput[];
  qualityMode?: QualityMode;
  interacted: boolean;
  onInteract: () => void;
  className?: string;
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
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

export function WishSceneCanvas({
  template,
  sceneIndex = 0,
  accentOverride,
  photos = [],
  qualityMode = "auto",
  interacted,
  onInteract,
  className = "h-full w-full",
}: WishSceneCanvasProps) {
  const [webglOk] = useState(() => detectWebGLSupport());
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const resolvedQuality = useMemo(() => resolveQuality(qualityMode), [qualityMode]);
  const preset = QUALITY_PRESETS[resolvedQuality];
  const activeScene = template.scenes[sceneIndex] ?? template.scenes[0];

  const primary = accentOverride || template.palette.primary;
  const secondary = template.palette.secondary;
  const accent = template.palette.accent;

  const fallback = (
    <div
      className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white"
      style={{
        background: `radial-gradient(circle at top, ${template.palette.skyBottom}, ${template.palette.background})`,
      }}
    >
      <p className="text-xs uppercase tracking-[0.2em] text-white/75">{template.categoryName}</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold">{template.name}</h3>
      <p className="mt-3 max-w-md text-sm text-white/80">{template.defaultContent.message}</p>
      <button
        type="button"
        onClick={onInteract}
        className="mt-5 rounded-full bg-white/20 px-5 py-2 text-sm font-medium backdrop-blur hover:bg-white/30"
      >
        {interacted ? "Moment Revealed" : "Tap to Reveal"}
      </button>
    </div>
  );

  const framePositions = useMemo(() => {
    const visiblePhotos = photos.slice(0, 4);
    const anchors: Array<{ pos: [number, number, number]; rot: [number, number, number] }> = [
      { pos: [-2.75, 0.9, -1.6], rot: [0, 0.42, 0] },
      { pos: [2.75, 0.95, -1.6], rot: [0, -0.42, 0] },
      { pos: [-2.1, 1.5, -2.9], rot: [0, 0.25, 0] },
      { pos: [2.1, 1.45, -2.9], rot: [0, -0.25, 0] },
    ];
    return visiblePhotos.map((photo, idx) => ({
      photo,
      pos: anchors[idx].pos,
      rot: anchors[idx].rot,
    }));
  }, [photos]);

  if (!webglOk) return fallback;

  function renderArchetype() {
    const props = { primary, secondary, accent, interacted, onInteract };
    switch (template.archetype) {
      case "birthday-room":
        return <BirthdayRoomScene {...props} />;
      case "blow-candles":
        return <BlowCandlesScene {...props} />;
      case "memory-universe":
        return <MemoryUniverseScene {...props} />;
      case "surprise-box":
        return <SurpriseBoxScene {...props} />;
      case "love-universe":
        return <LoveUniverseScene {...props} />;
      case "proposal-garden":
      case "valentine-garden":
        return <RoseGardenScene {...props} />;
      case "memory-timeline":
        return <MemoryTimelineScene {...props} />;
      case "floating-envelopes":
        return <FloatingEnvelopesScene {...props} />;
      case "teddy-apology":
        return <TeddyApologyScene {...props} />;
      case "heart-repair":
        return <HeartRepairScene {...props} />;
      case "wax-letter":
        return <WaxLetterScene {...props} />;
      case "christmas-village":
        return <ChristmasVillageScene {...props} />;
      case "new-year-countdown":
        return <NewYearCountdownScene {...props} />;
      case "diwali-lights":
        return <DiwaliLightsScene {...props} />;
      case "anniversary-journey":
        return <InterlockingRingsScene {...props} />;
      case "friendship-stars":
        return <FriendshipStarsScene {...props} />;
      case "gratitude-garden":
        return <GratitudeGardenScene {...props} />;
      case "trophy-stage":
        return <TrophyStageScene {...props} />;
      case "moonlit-miss-you":
        return <MoonlitMissYouScene {...props} />;
      default:
        return <SurpriseBoxScene {...props} />;
    }
  }

  return (
    <div
      className={className}
      style={{
        background: `radial-gradient(circle at 50% 25%, ${template.palette.skyTop}, ${template.palette.background})`,
      }}
    >
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          shadows={preset.shadows}
          dpr={preset.dpr}
          frameloop={isVisible ? "always" : "never"}
          gl={{ antialias: preset.antialias, powerPreference: "high-performance" }}
          camera={{ position: activeScene.cameraPosition, fov: 42, near: 0.1, far: 80 }}
        >
          <color attach="background" args={[template.palette.background]} />
          <fog attach="fog" args={[template.palette.background, 9, 24]} />

          <ambientLight intensity={0.75} color={template.palette.lightCool} />
          <directionalLight
            position={[4, 7, 5]}
            intensity={1.55}
            color={template.palette.lightWarm}
            castShadow={preset.shadows}
          />
          <pointLight position={[-4, 2, 3]} intensity={0.9} color={primary} />

          <CameraRig
            position={activeScene.cameraPosition}
            target={activeScene.cameraTarget}
            reducedMotion={resolvedQuality === "low"}
          />

          <Stars radius={32} depth={20} count={resolvedQuality === "low" ? 280 : 650} factor={2.5} fade speed={0.4} />
          <ParticleField
            count={preset.particleCount}
            color={template.palette.particleColor}
            secondaryColor={primary}
            style={template.particleStyle}
            boosted={interacted}
          />

          {renderArchetype()}

          {framePositions.map(({ photo, pos, rot }, idx) => (
            <PhotoFrame3D
              key={`${photo.slotId}-${idx}`}
              position={pos}
              rotation={rot}
              imageUrl={photo.isSample ? undefined : photo.url}
              caption={photo.caption}
              frameColor={accent}
              placeholderColor={primary}
            />
          ))}

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            maxPolarAngle={Math.PI * 0.56}
            minPolarAngle={Math.PI * 0.25}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
