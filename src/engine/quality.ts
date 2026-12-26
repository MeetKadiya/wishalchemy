export type QualityMode = "auto" | "low" | "medium" | "high";
export type ResolvedQuality = "low" | "medium" | "high";

export interface QualityPreset {
  dpr: [number, number];
  particleCount: number;
  shadows: boolean;
  antialias: boolean;
  geometrySegments: number;
}

export const QUALITY_PRESETS: Record<ResolvedQuality, QualityPreset> = {
  low: {
    dpr: [1, 1],
    particleCount: 40,
    shadows: false,
    antialias: false,
    geometrySegments: 16,
  },
  medium: {
    dpr: [1, 1.5],
    particleCount: 90,
    shadows: true,
    antialias: true,
    geometrySegments: 24,
  },
  high: {
    dpr: [1, 2],
    particleCount: 160,
    shadows: true,
    antialias: true,
    geometrySegments: 32,
  },
};

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function resolveQuality(mode: QualityMode): ResolvedQuality {
  if (mode !== "auto") return mode;
  if (typeof window === "undefined") return "medium";

  const prefersReduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (prefersReduced) return "low";

  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = nav.deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  const isSmallScreen = window.innerWidth < 640;

  if (memory <= 2 || cores <= 2 || isSmallScreen) return "low";
  if (memory >= 8 && cores >= 6) return "high";
  return "medium";
}
