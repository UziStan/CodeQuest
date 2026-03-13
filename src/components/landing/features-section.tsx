"use client";

import { motion } from "motion/react";
import { Code2, Gamepad2, Trophy, Brain, Users, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Real Code, Real Fun",
    description:
      "Write real JavaScript, Python, and HTML/CSS in a kid-friendly editor. No toy languages — actual skills for the future.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Gamepad2,
    title: "Games & Challenges",
    description:
      "Daily coding challenges, puzzle games, typing races, and story-mode adventures that make learning feel like play.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Trophy,
    title: "XP, Badges & Streaks",
    description:
      "Earn XP for every challenge. Level up, collect rare badges, and maintain your coding streak for bonus rewards.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Brain,
    title: "AI-Powered Hints",
    description:
      "Stuck? Our AI tutor gives gentle hints — not answers — so you learn to think like a coder.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: Users,
    title: "Grade-Based Learning",
    description:
      "Content adapts to your age and skill level. Grades 3-7, beginner to advanced — everyone belongs here.",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    icon: BarChart3,
    title: "Parent Dashboard",
    description:
      "Parents see real-time progress charts, lesson history, strengths & weaknesses, and can set daily limits.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-display font-bold text-primary uppercase tracking-widest">
            Why CodeQuest?
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-4">
            Everything a Young Coder Needs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            We built CodeQuest for curious kids who want to create, explore, and
            solve problems — all while having an absolute blast.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="group relative p-7 rounded-2xl border border-border bg-background hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${feature.bg} mb-5 transition-transform group-hover:scale-110 group-hover:rotate-3`}
              >
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-display font-bold mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
