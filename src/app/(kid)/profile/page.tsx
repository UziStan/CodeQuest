"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useAuth } from "@/providers/auth-provider";
import { useTheme } from "@/providers/theme-provider";
import { useSound } from "@/providers/sound-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { useGamification } from "@/providers/gamification-provider";
import { createClient } from "@/lib/supabase/client";
import { AvatarPicker } from "@/components/auth/avatar-picker";
import { GRADE_MAP } from "@/lib/utils/constants";
import {
  User,
  Flame,
  Star,
  Trophy,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Save,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const { profile, isLoading, refreshProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, setSoundEnabled } = useSound();
  const { getLevelInfo } = useGamification();
  const [editingAvatar, setEditingAvatar] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  if (isLoading || !profile) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-48" />
        <Skeleton className="h-32" />
      </div>
    );
  }

  const levelInfo = getLevelInfo();
  const gradeInfo = GRADE_MAP[profile.grade];

  const handleSaveAvatar = async () => {
    if (!selectedAvatar) return;
    setSaving(true);
    await supabase
      .from("profiles")
      .update({ avatar_id: selectedAvatar })
      .eq("id", profile.id);
    await refreshProfile();
    setEditingAvatar(false);
    setSaving(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold flex items-center gap-3">
          <User className="w-8 h-8 text-primary" />
          Profile
        </h1>
      </motion.div>

      {/* Profile card */}
      <Card className="mb-6">
        <div className="flex items-center gap-5 mb-6">
          <div
            className="cursor-pointer"
            onClick={() => {
              setSelectedAvatar(profile.avatar_id);
              setEditingAvatar(true);
            }}
          >
            <Avatar avatarId={profile.avatar_id} size="xl" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold">{profile.display_name}</h2>
            <p className="text-muted-foreground font-body">
              {gradeInfo?.label} • {gradeInfo?.ageRange} years
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-muted/50 rounded-xl">
            <Star className="w-5 h-5 mx-auto mb-1 text-secondary" />
            <p className="text-2xl font-display font-bold">{profile.xp}</p>
            <p className="text-xs text-muted-foreground font-body">Total XP</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-xl">
            <Flame className="w-5 h-5 mx-auto mb-1 text-streak-flame" />
            <p className="text-2xl font-display font-bold">{profile.streak_count}</p>
            <p className="text-xs text-muted-foreground font-body">Day Streak</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-xl">
            <Trophy className="w-5 h-5 mx-auto mb-1 text-primary" />
            <p className="text-2xl font-display font-bold">{profile.level}</p>
            <p className="text-xs text-muted-foreground font-body">Level</p>
          </div>
        </div>

        {/* Level progress */}
        <ProgressBar
          value={levelInfo.xpInLevel}
          max={levelInfo.xpForNext}
          variant="xp"
          label={`Level ${levelInfo.current} Progress`}
          showLabel
        />
      </Card>

      {/* Avatar editor */}
      {editingAvatar && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <Card className="mb-6">
            <AvatarPicker
              selected={selectedAvatar}
              onSelect={setSelectedAvatar}
            />
            <div className="flex gap-3 mt-4">
              <Button variant="ghost" onClick={() => setEditingAvatar(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveAvatar} isLoading={saving}>
                <Save className="w-4 h-4" />
                Save Avatar
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Settings */}
      <Card>
        <h3 className="font-display font-bold text-lg mb-4">Settings</h3>
        <div className="space-y-3">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-between w-full p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              {theme === "adventure" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
              <span className="font-display font-semibold text-sm">Theme</span>
            </div>
            <span className="text-sm text-muted-foreground font-body capitalize">
              {theme}
            </span>
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="flex items-center justify-between w-full p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              {soundEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
              <span className="font-display font-semibold text-sm">Sound Effects</span>
            </div>
            <span className="text-sm text-muted-foreground font-body">
              {soundEnabled ? "On" : "Off"}
            </span>
          </button>
        </div>
      </Card>
    </div>
  );
}
