"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import {
  LayoutDashboard,
  Settings,
  LogOut,
  Users,
} from "lucide-react";

const navItems = [
  { href: "/parent/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/parent/settings", label: "Settings", icon: Settings },
];

export function ParentSidebar() {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar-bg border-r border-border flex flex-col z-40">
      {/* Logo */}
      <div className="p-5 flex items-center gap-2">
        <span className="text-2xl">🚀</span>
        <span className="text-xl font-display font-bold text-sidebar-foreground">
          CodeQuest
        </span>
        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-display font-bold ml-auto">
          Parent
        </span>
      </div>

      {/* User info */}
      {profile && (
        <div className="px-5 pb-4 mb-2 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-sm">{profile.display_name}</p>
              <p className="text-xs text-muted-foreground font-body">Parent Account</p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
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
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-border">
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
