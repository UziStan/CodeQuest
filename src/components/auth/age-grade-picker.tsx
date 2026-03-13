"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { GRADE_MAP } from "@/lib/utils/constants";

interface AgeGradePickerProps {
  selected: number | null;
  onSelect: (grade: number) => void;
}

export function AgeGradePicker({ selected, onSelect }: AgeGradePickerProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-display font-bold text-center">
        What grade are you in? 🎒
      </h2>
      <div className="grid grid-cols-1 gap-3">
        {Object.entries(GRADE_MAP).map(([grade, info], i) => {
          const gradeNum = parseInt(grade);
          const isSelected = selected === gradeNum;
          return (
            <motion.button
              key={grade}
              type="button"
              onClick={() => onSelect(gradeNum)}
              className={cn(
                "flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left",
                isSelected
                  ? "border-primary bg-primary/10 shadow-md"
                  : "border-border bg-background hover:border-primary/30"
              )}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.98 }}
            >
              <div>
                <span className="font-display font-bold text-lg">{info.label}</span>
                <span className="text-muted-foreground font-body text-sm ml-2">
                  (Ages {info.ageRange})
                </span>
              </div>
              <span
                className={cn(
                  "text-xs font-display font-bold px-3 py-1 rounded-full",
                  info.difficulty === "beginner" && "bg-success/10 text-success",
                  info.difficulty === "intermediate" && "bg-warning/10 text-warning",
                  info.difficulty === "advanced" && "bg-purple-500/10 text-purple-500"
                )}
              >
                {info.difficulty}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
