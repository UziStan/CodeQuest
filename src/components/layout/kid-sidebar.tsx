"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { Avatar } from "@/components/ui/avatar";
import { useAuth } from "@/providers/auth-provider";
import {
  Home,
  BookOpen,
  Swords,
  Trophy,
  Medal,
  User,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "@/providers/theme-provider";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/challenges", label: "Challenges", icon: Swords },
  { href: "/achievements", label: "Badges", icon: Medal },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/profile", label: "Profile", icon: User },
];

export function KidSidebar() {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar-bg border-r border-border flex flex-col z-40">
      {/* Logo */}
      <div className="p-5 flex items-center gap-2">
        <span className="text-2xl">🚀</span>
        <span className="text-xl font-display font-bold text-sidebar-foreground">
          CodeQuest
        </span>
      </div>

      {/* User info */}
      {profile && (
        <div className="px-5 pb-4 mb-2 border-b border-border">
          <div className="flex items-center gap-3">
            <Avatar avatarId={profile.avatar_id} size="md" />
            <div className="min-w-0">
              <p className="font-display font-bold text-sm truncate">
                {profile.display_name}
              </p>
              <p className="text-xs text-muted-foreground font-body">
                Level {profile.level} • {profile.xp} XP
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-display font-semibold text-sm transition-colors relative",
                  isActive
                    ? "text-sidebar-active bg-sidebar-active/10"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-muted/50"
                )}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sidebar-active rounded-full"
                    layoutId="sidebar-active"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {item.label}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 space-y-1 border-t border-border">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display font-semibold text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-muted/50 transition-colors w-full"
        >
          {theme === "adventure" ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
          {theme === "adventure" ? "Space Mode" : "Adventure Mode"}
        </button>
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display font-semibold text-destructive/70 hover:text-destructive hover:bg-destructive/10 transition-colors w-full"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
