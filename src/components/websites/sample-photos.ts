function artDataUri(bg1: string, bg2: string, accent: string, title: string, subtitle: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <radialGradient id="r" cx="68%" cy="28%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    <rect width="800" height="600" fill="url(#r)"/>
    <circle cx="140" cy="480" r="180" fill="#FFF9F5" fill-opacity="0.14"/>
    <circle cx="670" cy="140" r="95" fill="#FFF9F5" fill-opacity="0.18"/>
    <path d="M90 430 Q290 290 500 380 T780 310" fill="none" stroke="#FFF9F5" stroke-opacity="0.35" stroke-width="2.5"/>
    <text x="64" y="492" font-family="Georgia,serif" font-size="44" fill="#FFF9F5" fill-opacity="0.92">${title}</text>
    <text x="64" y="534" font-family="system-ui,sans-serif" font-size="20" fill="#FFF9F5" fill-opacity="0.72" letter-spacing="2">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface EditorialPhoto {
  url: string;
  caption: string;
  dateLabel?: string;
  location?: string;
}

export const BIRTHDAY_DEMO_PHOTOS: EditorialPhoto[] = [
  {
    url: artDataUri("#4a254f", "#c97b9e", "#D4AF67", "Golden Hour", "CAFE LAUGHTER · 2025"),
    caption: "The afternoon we laughed until we forgot the time.",
    dateLabel: "March 14, 2025",
    location: "Quiet Corner Cafe",
  },
  {
    url: artDataUri("#263059", "#8151D0", "#F5A8C5", "Starlight Walk", "EVENING BREEZE · 2025"),
    caption: "Every streetlight felt like it was cheering for us.",
    dateLabel: "July 02, 2025",
    location: "Riverside Promenade",
  },
  {
    url: artDataUri("#5c3a4f", "#d9957a", "#fff1c7", "Sunlit Escape", "WEEKEND AWAY · 2025"),
    caption: "One spontaneous road trip we still replay in our minds.",
    dateLabel: "October 19, 2025",
    location: "Coastal Overlook",
  },
  {
    url: artDataUri("#171126", "#6b3fa0", "#D4AF67", "Celebration Night", "NEW MEMORIES · 2026"),
    caption: "Here is to a hundred more nights just as radiant as this one.",
    dateLabel: "January 01, 2026",
    location: "Rooftop Terrace",
  },
];

export const BIRTHDAY_DEMO_REASONS: string[] = [
  "The way your smile instantly softens the loudest days.",
  "How you remember every tiny story people share with you.",
  "Your quiet courage when stepping into something brand new.",
  "The warmth and honesty you bring into every single room.",
  "How effortlessly you turn ordinary errands into adventures.",
  "Simply being wonderfully, unmistakably yourself.",
];
