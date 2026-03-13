"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/providers/auth-provider";
import { ChildOverviewCard } from "@/components/parent/child-overview-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { LayoutDashboard, UserPlus } from "lucide-react";
import Link from "next/link";
import type { Profile } from "@/types/database";

export default function ParentDashboard() {
  const { profile, isLoading: authLoading } = useAuth();
  const [children, setChildren] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchChildren() {
      if (!profile) return;

      const { data: links } = await supabase
        .from("parent_child_links")
        .select("child_id")
        .eq("parent_id", profile.id);

      if (links && links.length > 0) {
        const childIds = links.map((l: { child_id: string }) => l.child_id);
        const { data: childProfiles } = await supabase
          .from("profiles")
          .select("*")
          .in("id", childIds);

        if (childProfiles) setChildren(childProfiles);
      }
      setIsLoading(false);
    }

    if (profile) fetchChildren();
  }, [supabase, profile]);

  if (authLoading || isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-3xl font-display font-bold flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-primary" />
            Parent Dashboard
          </h1>
          <p className="text-muted-foreground font-body mt-1">
            Monitor your children&apos;s coding progress
          </p>
        </div>
        <Link href="/parent/link-child">
          <Button variant="outline">
            <UserPlus className="w-4 h-4" />
            Link Child
          </Button>
        </Link>
      </motion.div>

      {children.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {children.map((child, i) => (
            <ChildOverviewCard key={child.id} child={child} index={i} />
          ))}
        </div>
      ) : (
        <motion.div
          className="text-center py-16 bg-card rounded-3xl border border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-6xl mb-4 block">👨‍👩‍👧‍👦</span>
          <h2 className="text-2xl font-display font-bold mb-2">
            No children linked yet
          </h2>
          <p className="text-muted-foreground font-body mb-6 max-w-md mx-auto">
            Link your child&apos;s account to see their progress, set time limits,
            and track their learning journey.
          </p>
          <Link href="/parent/link-child">
            <Button size="lg">
              <UserPlus className="w-5 h-5" />
              Link a Child Account
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
