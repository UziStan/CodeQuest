"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Swords, Zap } from "lucide-react";
import Link from "next/link";

interface DailyChallengeCardProps {
  bonusXP?: number;
  isCompleted?: boolean;
}

export function DailyChallengeCard({
  bonusXP = 50,
  isCompleted = false,
}: DailyChallengeCardProps) {
  return (
    <motion.div
      className="rounded-2xl border border-secondary/30 bg-gradient-to-br from-secondary/10 to-secondary/5 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
          <Swords className="w-5 h-5 text-secondary" />
        </div>
        <div>
          <h3 className="font-display font-bold">Daily Challenge</h3>
          <div className="flex items-center gap-1 text-secondary">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs font-display font-bold">+{bonusXP} Bonus XP</span>
          </div>
        </div>
      </div>

      {isCompleted ? (
        <div className="text-center py-3">
          <span className="text-2xl">✅</span>
          <p className="font-display font-bold text-sm mt-1 text-success">
            Challenge Complete!
          </p>
          <p className="text-xs text-muted-foreground font-body">
            Come back tomorrow for a new one
          </p>
        </div>
      ) : (
        <Link href="/courses/logic-lab">
          <Button variant="secondary" className="w-full" size="md">
            Accept Challenge
          </Button>
        </Link>
      )}
    </motion.div>
  );
}
