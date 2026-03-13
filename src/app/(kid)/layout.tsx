"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthProvider, useAuth } from "@/providers/auth-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { SoundProvider } from "@/providers/sound-provider";
import { GamificationProvider } from "@/providers/gamification-provider";
import { KidSidebar } from "@/components/layout/kid-sidebar";
import { TopBar } from "@/components/layout/top-bar";

function KidGuard({ children }: { children: React.ReactNode }) {
  const { profile, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !profile) {
      router.replace("/login");
    } else if (!isLoading && profile?.role === "parent") {
      router.replace("/parent/dashboard");
    }
  }, [isLoading, profile, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile || profile.role === "parent") return null;

  return (
    <div className="min-h-screen bg-background bg-themed">
      <KidSidebar />
      <div className="ml-64">
        <TopBar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}

export default function KidLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SoundProvider>
          <GamificationProvider>
            <KidGuard>{children}</KidGuard>
          </GamificationProvider>
        </SoundProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
