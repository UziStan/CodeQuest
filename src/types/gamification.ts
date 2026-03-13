export interface XPEvent {
  source: "exercise" | "challenge" | "streak" | "badge" | "bonus";
  amount: number;
  multiplier: number;
  hint_penalty: number;
  total: number;
}

export interface LevelInfo {
  current: number;
  xp: number;
  xpForNext: number;
  xpInLevel: number;
  progress: number; // 0-1
}

export interface StreakInfo {
  count: number;
  isActive: boolean;
  lastDate: string | null;
  freezeTokens: number;
}

export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  display_name: string;
  avatar_id: string;
  xp_earned: number;
  level: number;
}
