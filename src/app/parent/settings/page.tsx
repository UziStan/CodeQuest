"use client";

import { motion } from "motion/react";
import { useAuth } from "@/providers/auth-provider";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, User, Shield, Bell } from "lucide-react";

export default function ParentSettingsPage() {
  const { profile, signOut } = useAuth();

  return (
    <div className="max-w-2xl mx-auto">
      <motion.h1
        className="text-3xl font-display font-bold flex items-center gap-3 mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Settings className="w-8 h-8 text-primary" />
        Parent Settings
      </motion.h1>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-primary" />
          <CardTitle className="!mb-0">Account</CardTitle>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
            <span className="text-sm font-body text-muted-foreground">Name</span>
            <span className="text-sm font-display font-bold">{profile?.display_name || "—"}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
            <span className="text-sm font-body text-muted-foreground">Role</span>
            <span className="text-sm font-display font-bold capitalize">{profile?.role || "—"}</span>
          </div>
        </div>
      </Card>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-secondary" />
          <CardTitle className="!mb-0">Notifications</CardTitle>
        </div>
        <p className="text-sm text-muted-foreground font-body">
          Email notifications for badges, streaks, and milestones.
        </p>
      </Card>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-5 h-5 text-accent" />
          <CardTitle className="!mb-0">Privacy & COPPA</CardTitle>
        </div>
        <p className="text-sm text-muted-foreground font-body">
          We comply with COPPA. Visit each child&apos;s settings to export or delete their data.
        </p>
      </Card>

      <Button variant="destructive" onClick={signOut} className="w-full">
        Log Out
      </Button>
    </div>
  );
}
