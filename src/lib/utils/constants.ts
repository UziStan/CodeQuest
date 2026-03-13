export const APP_NAME = "CodeQuest";
export const APP_DESCRIPTION =
  "Learn to code through epic adventures, fun challenges, and rewarding quests — built for kids ages 8-12.";

export const GRADE_MAP: Record<number, { label: string; ageRange: string; difficulty: string }> = {
  3: { label: "Grade 3", ageRange: "8-9", difficulty: "beginner" },
  4: { label: "Grade 4", ageRange: "9-10", difficulty: "beginner" },
  5: { label: "Grade 5", ageRange: "10-11", difficulty: "intermediate" },
  6: { label: "Grade 6", ageRange: "11-12", difficulty: "intermediate" },
  7: { label: "Grade 7", ageRange: "12+", difficulty: "advanced" },
};

export const AVATAR_OPTIONS = [
  { id: "byte", name: "Byte", description: "The Robot Explorer", color: "#4ECDC4" },
  { id: "pixel", name: "Pixel", description: "The Clever Fox", color: "#FF6B6B" },
  { id: "loop", name: "Loop", description: "The Wise Owl", color: "#A78BFA" },
  { id: "spark", name: "Spark", description: "The Lightning Bug", color: "#FBBF24" },
  { id: "nova", name: "Nova", description: "The Star Voyager", color: "#F472B6" },
  { id: "glitch", name: "Glitch", description: "The Playful Cat", color: "#34D399" },
  { id: "dash", name: "Dash", description: "The Speed Rabbit", color: "#60A5FA" },
  { id: "ember", name: "Ember", description: "The Fire Dragon", color: "#FB923C" },
] as const;

export const XP_PER_LEVEL = [
  0, 100, 250, 500, 850, 1300, 1900, 2600, 3500, 4600, 6000, 7800, 10000,
  13000, 17000, 22000, 28000, 36000, 46000, 60000,
];

export const BADGE_RARITIES = {
  common: { label: "Common", color: "#9CA3AF", glow: "shadow-gray-400/30" },
  rare: { label: "Rare", color: "#3B82F6", glow: "shadow-blue-400/30" },
  epic: { label: "Epic", color: "#A855F7", glow: "shadow-purple-400/30" },
  legendary: { label: "Legendary", color: "#F59E0B", glow: "shadow-amber-400/30" },
} as const;
