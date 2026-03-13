"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSound } from "@/providers/sound-provider";
import { HelpCircle, Check, X } from "lucide-react";
import type { ExerciseComponentProps } from "@/types/exercises";

export function PatternMatchExercise({
  exercise,
  onComplete,
  isCompleted,
}: ExerciseComponentProps) {
  const { playSound } = useSound();
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);

  const sequence: string[] = useMemo(() => {
    try {
      return JSON.parse(exercise.starter_code);
    } catch {
      return [];
    }
  }, [exercise.starter_code]);

  const correctAnswer = exercise.solution_code;

  const options: string[] = useMemo(
    () => exercise.test_cases_json.map((tc) => tc.expected_output),
    [exercise.test_cases_json]
  );

  const handleSelect = (option: string) => {
    if (answered || isCompleted) return;

    playSound("click");
    setSelected(option);
    setAnswered(true);

    const isCorrect = option === correctAnswer;

    setTimeout(() => {
      playSound(isCorrect ? "success" : "error");
    }, 300);

    if (isCorrect) {
      setTimeout(() => onComplete(true), 1200);
    }
  };

  const getOptionState = (option: string) => {
    if (isCompleted) {
      return option === correctAnswer ? "correct" : "default";
    }
    if (!answered) return "default";
    if (option === selected && option === correctAnswer) return "correct";
    if (option === selected && option !== correctAnswer) return "wrong";
    if (option === correctAnswer && answered) return "reveal";
    return "default";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Sequence display */}
      <div className="flex items-center justify-center gap-3 flex-wrap mb-10">
        {sequence.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              delay: i * 0.15,
              duration: 0.4,
              type: "spring",
              stiffness: 260,
              damping: 15,
            }}
            className="
              w-16 h-16 rounded-2xl bg-primary/15 border-2 border-primary/30
              flex items-center justify-center
              font-display font-bold text-2xl text-primary
              shadow-sm
            "
          >
            {item}
          </motion.div>
        ))}

        {/* Arrow */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: sequence.length * 0.15, duration: 0.3 }}
          className="text-muted-foreground font-bold text-2xl mx-1"
        >
          &rarr;
        </motion.div>

        {/* Mystery slot */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            boxShadow: answered
              ? undefined
              : [
                  "0 0 0 0px rgba(var(--color-primary), 0.2)",
                  "0 0 0 8px rgba(var(--color-primary), 0)",
                ],
          }}
          transition={{
            delay: sequence.length * 0.15 + 0.2,
            duration: 0.4,
            type: "spring",
            boxShadow: { repeat: Infinity, duration: 1.5 },
          }}
          className={`
            w-16 h-16 rounded-2xl border-2 border-dashed
            flex items-center justify-center
            font-display font-bold text-2xl
            ${
              answered && selected === correctAnswer
                ? "border-success bg-success/15 text-success"
                : answered && selected !== correctAnswer
                ? "border-destructive bg-destructive/10 text-destructive"
                : "border-primary/50 bg-muted/50 text-muted-foreground"
            }
          `}
        >
          {answered ? (
            selected === correctAnswer ? (
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {correctAnswer}
              </motion.span>
            ) : (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                {correctAnswer}
              </motion.span>
            )
          ) : (
            <HelpCircle className="w-7 h-7 opacity-50" />
          )}
        </motion.div>
      </div>

      {/* Option buttons */}
      <motion.p
        className="font-body text-sm text-muted-foreground text-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: sequence.length * 0.15 + 0.4 }}
      >
        What comes next?
      </motion.p>

      <div className="flex items-center justify-center gap-3 flex-wrap">
        {options.map((option, i) => {
          const state = getOptionState(option);
          return (
            <motion.button
              key={option}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={
                state === "wrong"
                  ? {
                      opacity: 1,
                      y: 0,
                      x: [0, -6, 6, -4, 4, -2, 2, 0],
                    }
                  : { opacity: 1, y: 0 }
              }
              transition={
                state === "wrong"
                  ? { x: { duration: 0.4 } }
                  : {
                      delay: sequence.length * 0.15 + 0.5 + i * 0.08,
                      duration: 0.3,
                      type: "spring",
                      stiffness: 200,
                    }
              }
              whileHover={
                !answered && !isCompleted ? { scale: 1.08, y: -3 } : undefined
              }
              whileTap={
                !answered && !isCompleted ? { scale: 0.95 } : undefined
              }
              onClick={() => handleSelect(option)}
              disabled={answered || isCompleted}
              className={`
                relative min-w-[4rem] px-6 py-3.5 rounded-xl border-2
                font-display font-bold text-xl
                transition-colors duration-200
                cursor-pointer disabled:cursor-default
                ${
                  state === "correct"
                    ? "border-success bg-success/15 text-success shadow-lg shadow-success/20"
                    : state === "wrong"
                    ? "border-destructive bg-destructive/10 text-destructive"
                    : state === "reveal"
                    ? "border-success/50 bg-success/10 text-success/70"
                    : "border-muted bg-card text-foreground hover:border-primary/40"
                }
              `}
            >
              <span className="flex items-center gap-2">
                {state === "correct" && <Check className="w-5 h-5" />}
                {state === "wrong" && <X className="w-5 h-5" />}
                {option}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {answered && !isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 text-center"
          >
            {selected === correctAnswer ? (
              <p className="font-display font-bold text-success text-lg">
                You spotted the pattern!
              </p>
            ) : (
              <p className="font-display font-bold text-destructive text-lg">
                Not quite &mdash; the answer is{" "}
                <span className="text-success">{correctAnswer}</span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
