"use client";

import { motion } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import type { Profile } from "@/types/database";

interface KidWelcomeCardProps {
  profile: Profile;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getMascotMessage(streakCount: number): string {
  if (streakCount >= 7) return "You're on fire! Keep that streak going!";
  if (streakCount >= 3) return "Great streak! You're building an awesome habit!";
  if (streakCount >= 1) return "Welcome back! Let's keep the momentum going!";
  return "Ready for a new coding adventure? Let's go!";
}

export function KidWelcomeCard({ profile }: KidWelcomeCardProps) {
  const greeting = getGreeting();
  const mascotMsg = getMascotMessage(profile.streak_count);

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 border border-primary/20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />

      <div className="relative z-10 flex items-center gap-5">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        >
          <Avatar avatarId={profile.avatar_id} size="xl" />
        </motion.div>

        <div>
          <motion.h1
            className="text-3xl font-display font-bold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {greeting}, {profile.display_name}!
          </motion.h1>
          <motion.p
            className="text-muted-foreground font-body mt-1 text-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {mascotMsg}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
