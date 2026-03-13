"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/providers/auth-provider";
import { Avatar } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Crown, Medal, Award } from "lucide-react";

interface LeaderboardUser {
  id: string;
  display_name: string;
  avatar_id: string;
  xp: number;
  level: number;
}

const rankIcons = [
  <Crown key="1" className="w-6 h-6 text-yellow-500" />,
  <Medal key="2" className="w-6 h-6 text-gray-400" />,
  <Award key="3" className="w-6 h-6 text-amber-600" />,
];

export default function LeaderboardPage() {
  const { profile } = useAuth();
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase
        .from("profiles")
        .select("id, display_name, avatar_id, xp, level")
        .eq("role", "kid")
        .order("xp", { ascending: false })
        .limit(20);

      if (data) setUsers(data);
      setIsLoading(false);
    }
    fetch();
  }, [supabase]);

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <Skeleton className="h-12 w-48" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-500" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground font-body mt-1">
          Top coders this week
        </p>
      </motion.div>

      <div className="space-y-2">
        {users.map((user, i) => {
          const isMe = user.id === profile?.id;
          return (
            <motion.div
              key={user.id}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                isMe
                  ? "bg-primary/5 border-primary/30 shadow-md"
                  : "bg-card border-border hover:bg-muted/50"
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              {/* Rank */}
              <div className="w-10 text-center flex-shrink-0">
                {i < 3 ? (
                  rankIcons[i]
                ) : (
                  <span className="text-lg font-display font-bold text-muted-foreground">
                    {i + 1}
                  </span>
                )}
              </div>

              {/* Avatar + name */}
              <Avatar avatarId={user.avatar_id} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-sm truncate">
                  {user.display_name}
                  {isMe && (
                    <span className="text-xs text-primary ml-2">(You)</span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  Level {user.level}
                </p>
              </div>

              {/* XP */}
              <span className="font-display font-bold text-secondary">
                {user.xp.toLocaleString()} XP
              </span>
            </motion.div>
          );
        })}

        {users.length === 0 && (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">🏆</span>
            <h2 className="text-xl font-display font-bold">Be the first on the board!</h2>
            <p className="text-muted-foreground font-body mt-1">
              Complete exercises to earn XP and climb the ranks.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
