"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mia, Age 10",
    avatar: "🦊",
    text: "I made my first website in one week! The badges make me want to code every single day.",
    stars: 5,
    color: "#FF6B6B",
  },
  {
    name: "James, Age 12",
    avatar: "🤖",
    text: "Way better than other coding apps. The challenges are actually hard enough to be fun, and the hints help without giving away the answer.",
    stars: 5,
    color: "#4ECDC4",
  },
  {
    name: "Sarah (Parent)",
    avatar: "👩",
    text: "I can see exactly what my kids are learning and how they're progressing. The time limits feature is a lifesaver. They'd code all night if I let them!",
    stars: 5,
    color: "#A78BFA",
  },
  {
    name: "Leo, Age 9",
    avatar: "🐉",
    text: "I love the story mode! Helping Byte the robot fix bugs is my favorite. I'm on a 14-day streak!",
    stars: 5,
    color: "#FB923C",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 px-6 bg-background bg-themed">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-display font-bold text-secondary uppercase tracking-widest">
            Happy Coders
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-4">
            Kids Love CodeQuest
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              className="relative p-7 rounded-2xl border border-border bg-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.stars }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-5 h-5 fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground font-body text-lg leading-relaxed mb-5">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-2xl border-2 border-white/20"
                  style={{ backgroundColor: testimonial.color }}
                >
                  {testimonial.avatar}
                </div>
                <span className="font-display font-bold">{testimonial.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
