export type AlchiMood =
  | "happy"
  | "waving"
  | "excited"
  | "thinking"
  | "confused"
  | "celebrating"
  | "heart"
  | "sad"
  | "upside-down";

interface AlchiMascotProps {
  mood?: AlchiMood;
  size?: number;
  className?: string;
}

/**
 * Original WishAlchemy mascot: Alchi, a cheerful living potion bottle
 * with lavender liquid, a glowing floating heart, golden cork, and expressive eyes.
 */
export function AlchiMascot({
  mood = "happy",
  size = 140,
  className = "",
}: AlchiMascotProps) {
  const isUpsideDown = mood === "upside-down";
  const isConcerned = mood === "confused" || mood === "sad" || isUpsideDown;
  const isHappyBig = mood === "excited" || mood === "celebrating" || mood === "waving";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-label={`Alchi the WishAlchemy mascot (${mood})`}
      className={`${isUpsideDown ? "rotate-180" : ""} ${className}`}
    >
      {/* Die-cut sticker halo */}
      <ellipse cx="60" cy="108" rx="28" ry="6" fill="#26232B" fillOpacity="0.14" />

      {/* Confetti sparkles for celebrating / excited */}
      {isHappyBig && (
        <g>
          <path d="M18 28l2.5 5.5L26 36l-5.5 2.5L18 44l-2.5-5.5L10 36l5.5-2.5L18 28Z" fill="#FFE58A" stroke="#26232B" strokeWidth="2" />
          <circle cx="102" cy="30" r="5" fill="#FFB8D1" stroke="#26232B" strokeWidth="2" />
          <path d="M98 15l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#B8F3D4" stroke="#26232B" strokeWidth="1.8" />
        </g>
      )}

      {/* Cartoon legs & little feet */}
      <path d="M46 93v9a4 4 0 0 1-8 0v-6" stroke="#26232B" strokeWidth="3.2" strokeLinecap="round" fill="#FFE58A" />
      <path d="M74 93v9a4 4 0 0 0 8 0v-6" stroke="#26232B" strokeWidth="3.2" strokeLinecap="round" fill="#FFE58A" />

      {/* Arms */}
      <path
        d={
          mood === "waving" || mood === "celebrating"
            ? "M29 66c-10-4-15-14-12-22"
            : "M29 69c-9 1-13 8-11 15"
        }
        stroke="#26232B"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle
        cx={mood === "waving" || mood === "celebrating" ? 17 : 18}
        cy={mood === "waving" || mood === "celebrating" ? 42 : 84}
        r="5.5"
        fill="#FFF9F5"
        stroke="#26232B"
        strokeWidth="2.8"
      />
      <path
        d={
          mood === "celebrating"
            ? "M91 66c10-4 15-14 12-22"
            : "M91 69c9 1 13 8 11 15"
        }
        stroke="#26232B"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle
        cx={mood === "celebrating" ? 103 : 102}
        cy={mood === "celebrating" ? 42 : 84}
        r="5.5"
        fill="#FFF9F5"
        stroke="#26232B"
        strokeWidth="2.8"
      />

      {/* Cork stopper */}
      <rect x="49" y="13" width="22" height="14" rx="5" fill="#FFE58A" stroke="#26232B" strokeWidth="3.2" />

      {/* Bottle neck & glass body */}
      <path
        d="M47 26h26v13l14 17a30 30 0 0 1-23.2 49H56.2A30 30 0 0 1 33 56l14-17V26Z"
        fill="#FFFFFF"
        stroke="#26232B"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      {/* Gold lip collar */}
      <rect x="43" y="25" width="34" height="7" rx="3.5" fill="#D4AF67" stroke="#26232B" strokeWidth="2.8" />

      {/* Lavender potion liquid inside */}
      <path
        d="M34.5 64c8-5 16 4 25.5 0s17.5-5 25.5 0a26.5 26.5 0 0 1-22 37.2h-7A26.5 26.5 0 0 1 34.5 64Z"
        fill="#C9B8FF"
        stroke="#26232B"
        strokeWidth="2.4"
      />

      {/* Floating heart inside the potion */}
      <path
        d="M60 95s-8-4.8-8-9.8c0-2.6 2-4.5 4.4-4.5 1.5 0 2.8.8 3.6 1.8.8-1 2.1-1.8 3.6-1.8 2.4 0 4.4 1.9 4.4 4.5 0 5-8 9.8-8 9.8Z"
        fill="#FFB8D1"
        stroke="#26232B"
        strokeWidth="2.2"
      />

      {/* Rosy cheeks */}
      <ellipse cx="42" cy="71" rx="5.5" ry="3.3" fill="#FFB8D1" />
      <ellipse cx="78" cy="71" rx="5.5" ry="3.3" fill="#FFB8D1" />

      {/* Eyes */}
      {mood === "excited" || mood === "celebrating" ? (
        <>
          <path d="M44 63c1.5-4 6.5-4 8 0" stroke="#26232B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M68 63c1.5-4 6.5-4 8 0" stroke="#26232B" strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="48" cy="63" r="4.6" fill="#26232B" />
          <circle cx="49.5" cy="61.4" r="1.6" fill="#FFFFFF" />
          <circle cx="72" cy="63" r="4.6" fill="#26232B" />
          <circle cx="73.5" cy="61.4" r="1.6" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {isConcerned ? (
        <path d="M54 74c3-3 9-3 12 0" stroke="#26232B" strokeWidth="2.8" strokeLinecap="round" />
      ) : mood === "thinking" ? (
        <path d="M55 72h10" stroke="#26232B" strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M53 69c2.5 5 11.5 5 14 0" stroke="#26232B" strokeWidth="2.8" strokeLinecap="round" fill={isHappyBig ? "#FF887A" : "none"} />
      )}

      {/* Thinking bubble */}
      {mood === "thinking" && (
        <g>
          <circle cx="93" cy="36" r="4" fill="#FFF" stroke="#26232B" strokeWidth="2" />
          <circle cx="101" cy="24" r="8" fill="#FFE58A" stroke="#26232B" strokeWidth="2.2" />
          <text x="98.5" y="28" fontSize="11" fontWeight="700" fill="#26232B">?</text>
        </g>
      )}

      {/* Gloss reflection on glass */}
      <path d="M41 53c-2.5 5-3 10-2 15" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
