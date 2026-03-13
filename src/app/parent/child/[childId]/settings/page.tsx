"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/providers/auth-provider";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock, BarChart3, Save, Trash2 } from "lucide-react";
import type { Profile, ParentChildLink, DifficultyLevel } from "@/types/database";

export default function ChildSettingsPage() {
  const params = useParams();
  const childId = params.childId as string;
  const { profile: parentProfile } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  const [child, setChild] = useState<Profile | null>(null);
  const [link, setLink] = useState<ParentChildLink | null>(null);
  const [timeLimit, setTimeLimit] = useState<number | null>(null);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("beginner");
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetch() {
      if (!parentProfile) return;

      const [childRes, linkRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", childId).single(),
        supabase
          .from("parent_child_links")
          .select("*")
          .eq("parent_id", parentProfile.id)
          .eq("child_id", childId)
          .single(),
      ]);

      if (childRes.data) {
        setChild(childRes.data);
        setDifficulty(childRes.data.difficulty_level);
      }
      if (linkRes.data) {
        setLink(linkRes.data);
        setTimeLimit(linkRes.data.daily_time_limit_minutes);
      }
      setIsLoading(false);
    }
    fetch();
  }, [supabase, childId, parentProfile]);

  const handleSave = async () => {
    setSaving(true);
    await supabase
      .from("profiles")
      .update({ difficulty_level: difficulty })
      .eq("id", childId);

    if (link) {
      await supabase
        .from("parent_child_links")
        .update({ daily_time_limit_minutes: timeLimit })
        .eq("id", link.id);
    }

    setSaving(false);
    router.push(`/parent/child/${childId}`);
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-48" />
      </div>
    );
  }

  if (!child) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        href={`/parent/child/${childId}`}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-display font-semibold mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {child.display_name}
      </Link>

      <motion.h1
        className="text-3xl font-display font-bold mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Settings for {child.display_name}
      </motion.h1>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-primary" />
          <CardTitle className="!mb-0">Daily Time Limit</CardTitle>
        </div>
        <p className="text-sm text-muted-foreground font-body mb-4">
          Set maximum daily screen time. Leave empty for unlimited.
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          {[null, 30, 60, 90, 120].map((minutes) => (
            <button
              key={String(minutes)}
              onClick={() => setTimeLimit(minutes)}
              className={`px-4 py-2 rounded-xl font-display font-semibold text-sm border-2 transition-all ${
                timeLimit === minutes
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/30"
              }`}
            >
              {minutes === null ? "No limit" : `${minutes} min`}
            </button>
          ))}
        </div>
      </Card>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-5 h-5 text-secondary" />
          <CardTitle className="!mb-0">Difficulty Level</CardTitle>
        </div>
        <div className="flex items-center gap-3">
          {(["beginner", "intermediate", "advanced"] as DifficultyLevel[]).map(
            (level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`px-4 py-2 rounded-xl font-display font-semibold text-sm border-2 transition-all capitalize ${
                  difficulty === level
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/30"
                }`}
              >
                {level}
              </button>
            )
          )}
        </div>
      </Card>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Trash2 className="w-5 h-5 text-destructive" />
          <CardTitle className="!mb-0">Data Management (COPPA)</CardTitle>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">Export Data (JSON)</Button>
          <Button variant="destructive" size="sm">Delete All Data</Button>
        </div>
      </Card>

      <Button size="lg" onClick={handleSave} isLoading={saving} className="w-full">
        <Save className="w-5 h-5" />
        Save Settings
      </Button>
    </div>
  );
}
