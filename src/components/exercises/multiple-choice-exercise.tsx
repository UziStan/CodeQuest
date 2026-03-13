"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSound } from "@/providers/sound-provider";
import { Check, X } from "lucide-react";
import type { ExerciseComponentProps, MultipleChoiceOption } from "@/types/exercises";

export function MultipleChoiceExercise({
  exercise,
  onComplete,
  isCompleted,
}: ExerciseComponentProps) {
  const { playSound } = useSound();
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);

  const options: MultipleChoiceOption[] = useMemo(
    () =>
      exercise.test_cases_json.map((tc) => ({
        label: tc.input,
        text: tc.expected_output,
      })),
    [exercise.test_cases_json]
  );

  const correctAnswer = exercise.solution_code;

  const handleSelect = (label: string, text: string) => {
    if (answered || isCompleted) return;

    playSound("click");
    setSelected(label);
    setAnswered(true);

    const isCorrect = text === correctAnswer;

    setTimeout(() => {
      playSound(isCorrect ? "success" : "error");
    }, 300);

    if (isCorrect) {
      setTimeout(() => onComplete(true), 1200);
    }
  };

  const getCardState = (label: string, text: string) => {
    const isCorrectOption = text === correctAnswer;
    if (isCompleted) {
      return isCorrectOption ? "correct" : "default";
    }
    if (!answered) return "default";
    if (label === selected && isCorrectOption) return "correct";
    if (label === selected && !isCorrectOption) return "wrong";
    if (isCorrectOption && answered) return "correct";
    return "default";
  };

  const stateStyles: Record<string, string> = {
    default:
      "border-transparent bg-card hover:border-primary/40 hover:shadow-md hover:scale-[1.02]",
    correct:
      "border-success bg-success/10 shadow-lg shadow-success/20",
    wrong:
      "border-destructive bg-destructive/10 shadow-lg shadow-destructive/20",
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AnimatePresence>
          {options.map((option, i) => {
            const state = getCardState(option.label, option.text);
            return (
              <motion.button
                key={option.label}
                type="button"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={
                  state === "wrong"
                    ? {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        x: [0, -8, 8, -6, 6, -3, 3, 0],
                      }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={
                  state === "wrong"
                    ? { x: { duration: 0.5, ease: "easeInOut" } }
                    : { delay: i * 0.1, duration: 0.4, type: "spring", stiffness: 200 }
                }
                whileHover={
                  !answered && !isCompleted
                    ? { scale: 1.03 }
                    : undefined
                }
                whileTap={
                  !answered && !isCompleted
                    ? { scale: 0.97 }
                    : undefined
                }
                onClick={() => handleSelect(option.label, option.text)}
                disabled={answered || isCompleted}
                className={`
                  relative flex items-center gap-4 p-5 rounded-xl border-2
                  font-body text-left transition-colors duration-200
                  cursor-pointer disabled:cursor-default
                  ${stateStyles[state]}
                `}
              >
                {/* Label badge */}
                <span
                  className={`
                    flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center
                    font-display font-bold text-lg
                    ${state === "correct"
                      ? "bg-success text-success-foreground"
                      : state === "wrong"
                      ? "bg-destructive text-white"
                      : "bg-muted text-muted-foreground"}
                  `}
                >
                  {state === "correct" ? (
                    <Check className="w-5 h-5" />
                  ) : state === "wrong" ? (
                    <X className="w-5 h-5" />
                  ) : (
                    option.label
                  )}
                </span>

                {/* Option text */}
                <span className="flex-1 text-base font-medium text-foreground">
                  {option.text}
                </span>

                {/* Success glow */}
                {state === "correct" && (
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.6, 1] }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Feedback message */}
      <AnimatePresence>
        {answered && !isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 text-center"
          >
            {options.find((o) => o.label === selected)?.text === correctAnswer ? (
              <p className="font-display font-bold text-success text-lg">
                Awesome job! That&apos;s correct!
              </p>
            ) : (
              <p className="font-display font-bold text-destructive text-lg">
                Not quite! The correct answer is highlighted above.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
