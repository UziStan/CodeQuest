"use client";

import { motion } from "motion/react";
import { DailyChallengeCard } from "@/components/dashboard/daily-challenge-card";
import { Card, CardTitle } from "@/components/ui/card";
import { Swords, Calendar, Target, Flame } from "lucide-react";

const weeklyMissions = [
  {
    title: "Puzzle Every Day",
    description: "Complete at least 1 exercise each day this week",
    progress: 3,
    total: 7,
    xp: 200,
    icon: Calendar,
  },
  {
    title: "Pattern Master",
    description: "Complete 5 pattern challenges",
    progress: 2,
    total: 5,
    xp: 150,
    icon: Target,
  },
  {
    title: "Quick Thinker",
    description: "Complete 3 exercises in under 2 minutes each",
    progress: 1,
    total: 3,
    xp: 100,
    icon: Flame,
  },
];

export default function ChallengesPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold flex items-center gap-3">
          <Swords className="w-8 h-8 text-secondary" />
          Challenges
        </h1>
        <p className="text-muted-foreground font-body mt-1">
          Daily challenges and weekly missions for bonus XP!
        </p>
      </motion.div>

      {/* Daily Challenge */}
      <div className="mb-8">
        <h2 className="text-xl font-display font-bold mb-4">Today&apos;s Challenge</h2>
        <DailyChallengeCard bonusXP={50} />
      </div>

      {/* Weekly Missions */}
      <div>
        <h2 className="text-xl font-display font-bold mb-4">Weekly Missions</h2>
        <div className="space-y-3">
          {weeklyMissions.map((mission, i) => (
            <motion.div
              key={mission.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="!p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <mission.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="!text-base !mb-0">{mission.title}</CardTitle>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">
                      {mission.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all"
                          style={{
                            width: `${(mission.progress / mission.total) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs font-display font-bold text-muted-foreground">
                        {mission.progress}/{mission.total}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-display font-bold text-secondary">
                    +{mission.xp} XP
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
